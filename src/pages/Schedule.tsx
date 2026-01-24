import { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import MatchCard from "@/components/matches/MatchCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useData } from "@/context/DataContext";
import { Card, CardContent } from "@/components/ui/card";
import FixturesView from "@/components/schedule/FixturesView";
import MatchTimeView from "@/components/schedule/MatchTimeView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Edit2, Trash2, Save, X, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

// Extracted matches from user provided images
import { MATCHES as upcomingMatches } from "@/data/scheduleData";
import { TEAM_POOLS } from "@/data/teamsData";

const Schedule = () => {
  // Data State
  const { matches, teams } = useData();

  // Map Backend Matches to View Format
  const scheduleMatches = matches.map(match => {
    const team1Data = teams.find(t => t.id === match.teamA);
    const team2Data = teams.find(t => t.id === match.teamB);

    return {
      id: match.id,
      matchNumber: match.matchNumber,
      date: match.date, // Format date if needed, assuming ISO or consistent string
      venue: match.venue,
      team1: team1Data ? team1Data.name : "Unknown Team",
      team2: team2Data ? team2Data.name : "Unknown Team",
      session: "Morning", // Default or drive from time
      time: match.time,
      winner: match.result ? (match.result.includes(team1Data?.name || "") ? team1Data?.name : team2Data?.name) : null // logical guess
    };
  });

  // Check admin status
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  return (
    <AppLayout>
      <div className="p-4 space-y-4 pb-20">
        <div className="flex justify-between items-center gap-2">
          <h1 className="text-2xl font-bold text-foreground">Match Schedule</h1>
          <div className="flex gap-2 items-center">

          </div>
        </div>

        <Tabs defaultValue="match-time" className="w-full">
          <TabsList className="w-full grid grid-cols-3 mb-6 h-auto p-1 bg-secondary/5 border border-border/40 backdrop-blur-sm rounded-xl">
            <TabsTrigger value="upcoming" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2.5 rounded-lg font-semibold transition-all">Upcoming</TabsTrigger>
            <TabsTrigger value="match-time" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2.5 rounded-lg font-semibold transition-all">Match Time</TabsTrigger>
            <TabsTrigger value="pools" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2.5 rounded-lg font-semibold transition-all">Pools</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {scheduleMatches.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground bg-muted/30 rounded-lg">
                <FileText className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p>No upcoming matches scheduled.</p>
              </div>
            ) : (
              scheduleMatches.map((match) => (
                <div key={match.id} className="relative overflow-hidden rounded-xl glass-card border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary" />

                  {/* Admin Actions Removed */}

                  <div className="p-4 flex flex-col gap-4">
                    <div className="flex justify-between items-center text-xs text-muted-foreground pr-16">
                      <span className="font-bold text-primary">MATCH {match.matchNumber || match.id}</span>
                      <div className="flex items-center gap-2">
                        <span>{match.date}</span>
                        <span>•</span>
                        <span>{match.venue}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-lg shadow-inner">🏏</div>
                          <span className="font-bold text-foreground">
                            {match.team1}
                            {TEAM_POOLS[match.team1] && <span className="text-muted-foreground font-normal text-xs ml-1">({TEAM_POOLS[match.team1]})</span>}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-muted-foreground">-</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-lg shadow-inner">🏏</div>
                          <span className="font-bold text-foreground">
                            {match.team2}
                            {TEAM_POOLS[match.team2] && <span className="text-muted-foreground font-normal text-xs ml-1">({TEAM_POOLS[match.team2]})</span>}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-muted-foreground">-</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </TabsContent>

          <TabsContent value="match-time" className="space-y-3">
            <MatchTimeView scheduleMatches={scheduleMatches} />
          </TabsContent>

          <TabsContent value="pools">
            <FixturesView />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout >
  );
};

export default Schedule;
