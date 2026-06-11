-- CDM 2026 – Run this in the Supabase SQL editor (https://supabase.com/dashboard)

-- Users (custom auth, no Supabase Auth)
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  password text not null,
  created_at timestamptz default now()
);

-- Match bets per user
create table if not exists match_bets (
  id bigserial primary key,
  user_id uuid not null references users(id) on delete cascade,
  match_id text not null,
  home int not null,
  away int not null,
  updated_at timestamptz default now(),
  unique(user_id, match_id)
);

-- Special bets per user
create table if not exists special_bets (
  id bigserial primary key,
  user_id uuid not null references users(id) on delete cascade,
  bet_id text not null,
  value text not null,
  updated_at timestamptz default now(),
  unique(user_id, bet_id)
);

-- Match results (locked once set)
create table if not exists match_results (
  match_id text primary key,
  home int not null,
  away int not null,
  created_at timestamptz default now()
);

-- Special results (locked once set)
create table if not exists special_results (
  bet_id text primary key,
  value text not null,
  created_at timestamptz default now()
);

-- Allow anon access (friends app, no auth middleware)
alter table users enable row level security;
alter table match_bets enable row level security;
alter table special_bets enable row level security;
alter table match_results enable row level security;
alter table special_results enable row level security;

create policy "anon_all" on users for all using (true) with check (true);
create policy "anon_all" on match_bets for all using (true) with check (true);
create policy "anon_all" on special_bets for all using (true) with check (true);
create policy "anon_all" on match_results for all using (true) with check (true);
create policy "anon_all" on special_results for all using (true) with check (true);
