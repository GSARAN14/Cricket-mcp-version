-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Drop existing tables if they exist (clean slate)
drop table if exists matches cascade;
drop table if exists teams cascade;
drop table if exists venues cascade;
drop table if exists contacts cascade;
drop table if exists gallery cascade;
drop table if exists announcements cascade;
drop table if exists players cascade;
drop table if exists points_table cascade;
drop table if exists accommodation cascade;
drop table if exists food_spots cascade;
drop table if exists transport cascade;
drop table if exists rules cascade;
drop table if exists quick_links cascade;
drop table if exists feedback cascade;

-- Venues Table
create table venues (
    id bigint primary key generated always as identity,
    name text not null,
    address text not null,
    description text,
    map_link text,
    image_url text, -- Store URL from Supabase Storage or external
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Teams Table
create table teams (
    id bigint primary key generated always as identity,
    name text not null,
    short_name text,
    logo_url text,
    captain text,
    players text[], -- Array of player names
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Matches Table
create table matches (
    id uuid primary key default uuid_generate_v4(),
    team1_id bigint references teams(id) on delete cascade,
    team2_id bigint references teams(id) on delete cascade,
    venue_id bigint references venues(id) on delete set null,
    date date not null,
    time time not null,
    status text check (status in ('upcoming', 'live', 'completed', 'cancelled')) default 'upcoming',
    result text,
    score_team1 text,
    score_team2 text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Contacts Table
create table contacts (
    id bigint primary key generated always as identity,
    name text not null,
    role text not null,
    phone text,
    email text,
    category text check (category in ('organizing_committee', 'support_services')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Gallery Table
create table gallery (
    id bigint primary key generated always as identity,
    title text,
    image_url text not null,
    category text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Announcements Table
create table announcements (
    id bigint primary key generated always as identity,
    title text not null,
    message text not null,
    type text check (type in ('info', 'important', 'update')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- REF: New Tables for Full Migration

-- Points Table
create table points_table (
    id bigint primary key generated always as identity,
    team_id bigint references teams(id) on delete cascade,
    played integer default 0,
    won integer default 0,
    lost integer default 0,
    points integer default 0,
    nrr numeric(5, 3) default 0.000,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Accommodation Table
create table accommodation (
    id bigint primary key generated always as identity,
    name text not null,
    address text,
    description text,
    map_link text,
    image_url text,
    type text, -- e.g., 'hotel', 'hostel'
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Food Spots Table
create table food_spots (
    id bigint primary key generated always as identity,
    name text not null,
    address text,
    description text,
    map_link text,
    image_url text,
    type text, -- e.g., 'restaurant', 'mess'
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Transport Table
create table transport (
    id bigint primary key generated always as identity,
    mode text not null, -- e.g., 'Bus', 'Train'
    route text,
    timing text,
    description text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Rules Table
create table rules (
    id bigint primary key generated always as identity,
    content text not null,
    category text default 'general',
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Quick Links Table
create table quick_links (
    id bigint primary key generated always as identity,
    label text not null,
    path text not null,
    color text,
    icon_name text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Feedback Table
create table feedback (
    id bigint primary key generated always as identity,
    name text,
    email text,
    message text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);


-- Row Level Security (RLS)
alter table venues enable row level security;
alter table teams enable row level security;
alter table matches enable row level security;
alter table contacts enable row level security;
alter table gallery enable row level security;
alter table announcements enable row level security;
alter table points_table enable row level security;
alter table accommodation enable row level security;
alter table food_spots enable row level security;
alter table transport enable row level security;
alter table rules enable row level security;
alter table quick_links enable row level security;
alter table feedback enable row level security;

-- Policies: Public Read, Public Write (for now, as per request)

create policy "Public Read Venues" on venues for select using (true);
create policy "Public Write Venues" on venues for all using (true);

create policy "Public Read Teams" on teams for select using (true);
create policy "Public Write Teams" on teams for all using (true);

create policy "Public Read Matches" on matches for select using (true);
create policy "Public Write Matches" on matches for all using (true);

create policy "Public Read Contacts" on contacts for select using (true);
create policy "Public Write Contacts" on contacts for all using (true);

create policy "Public Read Gallery" on gallery for select using (true);
create policy "Public Write Gallery" on gallery for all using (true);

create policy "Public Read Announcements" on announcements for select using (true);
create policy "Public Write Announcements" on announcements for all using (true);

create policy "Public Read Points" on points_table for select using (true);
create policy "Public Write Points" on points_table for all using (true);

create policy "Public Read Accommodation" on accommodation for select using (true);
create policy "Public Write Accommodation" on accommodation for all using (true);

create policy "Public Read Food" on food_spots for select using (true);
create policy "Public Write Food" on food_spots for all using (true);

create policy "Public Read Transport" on transport for select using (true);
create policy "Public Write Transport" on transport for all using (true);

create policy "Public Read Rules" on rules for select using (true);
create policy "Public Write Rules" on rules for all using (true);

create policy "Public Read QuickLinks" on quick_links for select using (true);
create policy "Public Write QuickLinks" on quick_links for all using (true);

create policy "Public Read Feedback" on feedback for select using (true);
create policy "Public Write Feedback" on feedback for all using (true);
