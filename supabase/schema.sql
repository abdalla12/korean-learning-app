-- Supabase Schema for Korean Learning App
-- Run this in your Supabase SQL editor

create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  language_pref text default 'en' check (language_pref in ('en', 'ar')),
  subscription_tier text default 'free' check (subscription_tier in ('free', 'pro', 'premium')),
  subscription_expires_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists user_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  lesson_id text not null,
  completed boolean default false,
  completed_at timestamptz,
  quiz_scores integer[] default '{}',
  best_score integer default 0,
  unique(user_id, lesson_id)
);

create table if not exists srs_cards (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  card_id text not null,
  ease_factor real default 2.5,
  interval integer default 0,
  repetitions integer default 0,
  next_review date default current_date,
  last_review date,
  unique(user_id, card_id)
);

create table if not exists study_stats (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  study_date date default current_date,
  minutes integer default 0,
  quizzes_taken integer default 0,
  correct_answers integer default 0,
  total_answers integer default 0,
  unique(user_id, study_date)
);

create table if not exists streaks (
  user_id uuid references profiles(id) on delete cascade primary key,
  current_streak integer default 0,
  longest_streak integer default 0,
  last_study_date date,
  total_study_days integer default 0
);

-- Row Level Security
alter table profiles enable row level security;
alter table user_progress enable row level security;
alter table srs_cards enable row level security;
alter table study_stats enable row level security;
alter table streaks enable row level security;

create policy "Users can read own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Users can read own progress" on user_progress for select using (auth.uid() = user_id);
create policy "Users can write own progress" on user_progress for all using (auth.uid() = user_id);
create policy "Users can manage own cards" on srs_cards for all using (auth.uid() = user_id);
create policy "Users can manage own stats" on study_stats for all using (auth.uid() = user_id);
create policy "Users can manage own streaks" on streaks for all using (auth.uid() = user_id);
