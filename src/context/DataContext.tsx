import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Team, Match, PointEntry } from '@/data/mockData'; // Keeping Types

// Types for new entities (matching DB schema roughly)
export interface Announcement {
    id: string;
    title: string;
    message: string;
    type: "info" | "important" | "update";
    timestamp: string;
}

export interface AccommodationType {
    id: number | string;
    name: string;
    address?: string;
    description?: string;
    mapLink?: string;
    image?: string;
    type?: string;
}

export interface FoodSpotType {
    id: number | string;
    name: string;
    address?: string;
    description?: string;
    mapLink?: string;
    image?: string;
    type?: string;
}

export interface TransportType {
    id: number | string;
    mode: string;
    route?: string;
    timing?: string;
    description?: string;
}

export interface ContactType {
    id: number | string;
    name: string;
    role: string;
    phone?: string;
    email?: string;
    category?: string;
}

export interface GalleryItem {
    id: number | string;
    title?: string;
    image: string;
    category?: string;
}

export interface QuickLinkType {
    id: string;
    label: string;
    path: string;
    color?: string;
    iconName?: string;
}

interface DataContextType {
    teams: Team[];
    matches: Match[];
    pointsTable: PointEntry[];
    venues: any[];
    accommodation: AccommodationType[];
    foodSpots: FoodSpotType[];
    transport: TransportType[];
    contacts: ContactType[];
    galleryImages: GalleryItem[];
    rules: string[];
    announcements: Announcement[];
    quickLinks: QuickLinkType[];
    feedback: any[]; // Admin view mostly

    // Actions
    addMatch: (match: Match) => Promise<void>;
    updateMatch: (match: Match) => Promise<void>;
    deleteMatch: (id: string) => Promise<void>;

    addVenue: (venue: any) => Promise<void>;
    updateVenue: (venue: any) => Promise<void>;
    deleteVenue: (id: number | string) => Promise<void>;

    addTeam: (team: Team) => Promise<void>;
    updateTeam: (team: Team) => Promise<void>;
    deleteTeam: (id: string) => Promise<void>;

    addAnnouncement: (ann: Omit<Announcement, "id" | "timestamp">) => Promise<void>;
    deleteAnnouncement: (id: string | number) => Promise<void>;

    addFeedback: (item: any) => Promise<void>;

    // Explicit setters are removed/deprecated in favor of DB sync, 
    // but kept for compatibility if some components strictly need them (though they shouldn't for persisted data).
    // Mapping them to no-ops or simple state updates that won't persist if not using actions.
    setTeams: React.Dispatch<React.SetStateAction<Team[]>>;
    setPointsTable: React.Dispatch<React.SetStateAction<PointEntry[]>>; // Maybe need add/update action for this
    setVenues: React.Dispatch<React.SetStateAction<any[]>>;
    setAccommodation: React.Dispatch<React.SetStateAction<AccommodationType[]>>;
    setFoodSpots: React.Dispatch<React.SetStateAction<FoodSpotType[]>>;
    setTransport: React.Dispatch<React.SetStateAction<TransportType[]>>;
    setContacts: React.Dispatch<React.SetStateAction<ContactType[]>>;
    setGalleryImages: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
    setRules: React.Dispatch<React.SetStateAction<string[]>>;
    setQuickLinks: React.Dispatch<React.SetStateAction<QuickLinkType[]>>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
    // --- State ---
    const [teams, setTeams] = useState<Team[]>([]);
    const [matches, setMatches] = useState<Match[]>([]);
    const [venues, setVenues] = useState<any[]>([]);
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [pointsTable, setPointsTable] = useState<PointEntry[]>([]);
    const [accommodation, setAccommodation] = useState<AccommodationType[]>([]);
    const [foodSpots, setFoodSpots] = useState<FoodSpotType[]>([]);
    const [transport, setTransport] = useState<TransportType[]>([]);
    const [contacts, setContacts] = useState<ContactType[]>([]);
    const [galleryImages, setGalleryImages] = useState<GalleryItem[]>([]);
    const [rules, setRules] = useState<string[]>([]);
    const [quickLinks, setQuickLinks] = useState<QuickLinkType[]>([]);
    const [feedback, setFeedback] = useState<any[]>([]);

    // --- Supabase Fetching ---
    const fetchData = async () => {
        try {
            // Teams
            const { data: teamsData } = await supabase.from('teams').select('*').order('name');
            if (teamsData) {
                setTeams(teamsData.map((t: any) => ({
                    id: t.id.toString(),
                    name: t.name,
                    shortName: t.short_name,
                    logo: t.logo_url,
                    captain: t.captain,
                    players: t.players || [],
                    stats: { played: 0, won: 0, lost: 0, points: 0, nrr: 0 } // Computed from matches or points table later
                })));
            }

            // Venues
            const { data: venuesData } = await supabase.from('venues').select('*').order('name');
            if (venuesData) {
                setVenues(venuesData.map((v: any) => ({
                    id: v.id,
                    name: v.name,
                    address: v.address,
                    description: v.description,
                    mapLink: v.map_link,
                    image: v.image_url
                })));
            }

            // Matches
            const { data: matchesData } = await supabase.from('matches').select('*').order('date').order('time');
            if (matchesData) {
                setMatches(matchesData.map((m: any) => ({
                    id: m.id,
                    matchNumber: 0,
                    date: m.date,
                    time: m.time,
                    teamA: m.team1_id?.toString(),
                    teamB: m.team2_id?.toString(),
                    venue: m.venue_id?.toString(),
                    status: m.status,
                    result: m.result,
                    scores: { teamA: m.score_team1 || '', teamB: m.score_team2 || '' }
                })));
            }

            // Announcements
            const { data: annData } = await supabase.from('announcements').select('*').order('created_at', { ascending: false });
            if (annData) {
                setAnnouncements(annData.map((a: any) => ({
                    id: a.id.toString(),
                    title: a.title,
                    message: a.message,
                    type: a.type,
                    timestamp: a.created_at
                })));
            }

            // Points Table
            const { data: pointsData } = await supabase.from('points_table').select(`*, teams(name, logo_url)`).order('points', { ascending: false });
            if (pointsData) {
                setPointsTable(pointsData.map((p: any) => ({
                    id: p.id,
                    teamId: p.team_id,
                    teamName: p.teams?.name || 'Unknown',
                    played: p.played,
                    won: p.won,
                    lost: p.lost,
                    points: p.points,
                    nrr: p.nrr
                })));
            }

            // Accommodation
            const { data: accData } = await supabase.from('accommodation').select('*');
            if (accData) {
                setAccommodation(accData.map((a: any) => ({
                    id: a.id,
                    name: a.name,
                    address: a.address,
                    description: a.description,
                    mapLink: a.map_link,
                    image: a.image_url,
                    type: a.type
                })));
            }

            // Food
            const { data: foodData } = await supabase.from('food_spots').select('*');
            if (foodData) {
                setFoodSpots(foodData.map((f: any) => ({
                    id: f.id,
                    name: f.name,
                    address: f.address,
                    description: f.description,
                    mapLink: f.map_link,
                    image: f.image_url,
                    type: f.type
                })));
            }

            // Transport
            const { data: transData } = await supabase.from('transport').select('*');
            if (transData) {
                setTransport(transData.map((t: any) => ({
                    id: t.id,
                    mode: t.mode,
                    route: t.route,
                    timing: t.timing,
                    description: t.description
                })));
            }

            // Contacts
            const { data: contData } = await supabase.from('contacts').select('*');
            if (contData) {
                setContacts(contData.map((c: any) => ({
                    id: c.id,
                    name: c.name,
                    role: c.role,
                    phone: c.phone,
                    email: c.email,
                    category: c.category
                })));
            }

            // Gallery
            const { data: gallData } = await supabase.from('gallery').select('*');
            if (gallData) {
                setGalleryImages(gallData.map((g: any) => ({
                    id: g.id,
                    title: g.title,
                    image: g.image_url,
                    category: g.category
                })));
            }

            // Rules
            const { data: rulesData } = await supabase.from('rules').select('content');
            if (rulesData) {
                setRules(rulesData.map((r: any) => r.content));
            }

            // Quick Links
            const { data: qLinkData } = await supabase.from('quick_links').select('*');
            if (qLinkData && qLinkData.length > 0) {
                setQuickLinks(qLinkData.map((q: any) => ({
                    id: q.id.toString(),
                    label: q.label,
                    path: q.path,
                    color: q.color,
                    iconName: q.icon_name
                })));
            }

            // Feedback (Admin only usually, but fetching here)
            const { data: feedData } = await supabase.from('feedback').select('*').order('created_at', { ascending: false });
            if (feedData) {
                setFeedback(feedData);
            }

        } catch (error: any) {
            console.error("Error fetching data:", error);
            toast.error("Failed to load data from server");
        }
    };

    useEffect(() => {
        fetchData();

        // Realtime Subscriptions (Generic for all tables ideally, keeping announcements for now)
        const channel = supabase.channel('public:db_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'announcements' }, () => fetchData())
            .on('postgres_changes', { event: '*', schema: 'public', table: 'matches' }, () => fetchData())
            .on('postgres_changes', { event: '*', schema: 'public', table: 'teams' }, () => fetchData())
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);


    // --- Actions ---

    const addVenue = async (venue: any) => {
        const { error } = await supabase.from('venues').insert([{ name: venue.name, address: venue.address, description: venue.description, map_link: venue.mapLink, image_url: venue.image }]);
        if (error) toast.error(error.message);
        else { toast.success("Venue added"); fetchData(); }
    };
    const updateVenue = async (venue: any) => { /* Impl */ };
    const deleteVenue = async (id: number | string) => {
        const { error } = await supabase.from('venues').delete().eq('id', Number(id));
        if (error) toast.error(error.message);
        else { toast.success("Venue deleted"); fetchData(); }
    };

    const addTeam = async (team: Team) => {
        const { error } = await supabase.from('teams').insert([{ name: team.name, short_name: team.shortName, logo_url: team.logo, captain: team.captain, players: team.players }]);
        if (error) toast.error(error.message);
        else { toast.success("Team added"); fetchData(); }
    };
    const updateTeam = async (team: Team) => {
        const { error } = await supabase.from('teams').update({ name: team.name, short_name: team.shortName, logo_url: team.logo, captain: team.captain, players: team.players }).eq('id', Number(team.id));
        if (error) toast.error(error.message);
        else { toast.success("Team updated"); fetchData(); }
    };
    const deleteTeam = async (id: string) => {
        const { error } = await supabase.from('teams').delete().eq('id', Number(id));
        if (error) toast.error(error.message);
        else { toast.success("Team deleted"); fetchData(); }
    };

    const addMatch = async (match: Match) => {
        const { error } = await supabase.from('matches').insert([{ date: match.date, time: match.time, team1_id: parseInt(match.teamA), team2_id: parseInt(match.teamB), venue_id: 1, status: match.status }]);
        if (error) toast.error(error.message);
        else { toast.success("Match added"); fetchData(); }
    };
    const updateMatch = async (match: Match) => { /* Impl */ };
    const deleteMatch = async (id: string) => {
        const { error } = await supabase.from('matches').delete().eq('id', id);
        if (error) toast.error(error.message);
        else { toast.success("Match deleted"); fetchData(); }
    };

    const addAnnouncement = async (ann: Omit<Announcement, "id" | "timestamp">) => {
        const { error } = await supabase.from('announcements').insert([{ title: ann.title, message: ann.message, type: ann.type }]);
        if (error) toast.error(error.message);
        else { fetchData(); }
    };
    const deleteAnnouncement = async (id: string | number) => {
        const { error } = await supabase.from('announcements').delete().eq('id', Number(id));
        if (error) toast.error(error.message);
        else { toast.success("Announcement deleted"); fetchData(); }
    };

    const addFeedback = async (item: any) => {
        const { error } = await supabase.from('feedback').insert([{ name: item.name, email: item.email, message: item.message }]);
        if (error) toast.error(error.message);
        else { toast.success("Feedback submitted"); fetchData(); }
    };

    return (
        <DataContext.Provider value={{
            teams, matches, pointsTable, venues, accommodation, foodSpots, transport, contacts, galleryImages, rules, quickLinks, feedback, announcements,
            addMatch, updateMatch, deleteMatch,
            addVenue, updateVenue, deleteVenue,
            addTeam, updateTeam, deleteTeam,
            addAnnouncement, deleteAnnouncement,
            addFeedback,
            setTeams, setPointsTable, setVenues, setAccommodation, setFoodSpots, setTransport, setContacts, setGalleryImages, setRules, setQuickLinks
        }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}
