-- Kiswahili Hub — Supabase Schema (Optional Cloud Persistence)
-- Note: For testing mode without OTP/email verification, disable "Confirm email"
-- in Supabase Dashboard -> Authentication -> Providers -> Email.

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  topic text not null,
  level text not null check (level in ('S3', 'S4', 'S3-S4')),
  summary text not null,
  takeaways jsonb not null default '[]'::jsonb,
  content text not null,
  examples jsonb not null default '[]'::jsonb,
  practice_question jsonb,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  topic text not null,
  level text not null check (level in ('S3', 'S4', 'S3-S4')),
  type text not null check (type in ('cbc_scenario', 'quick_drill')),
  scenario_context text,
  prompt text not null,
  marking_guide text,
  sample_approach text,
  quiz_options jsonb default '[]'::jsonb,
  correct_option_index integer,
  explanation text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.past_papers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  year integer not null,
  term text not null,
  paper_number text not null,
  source text not null,
  resource_url text not null,
  examiner_tips text not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.extras (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Methali', 'Nahau', 'Msamiati', 'Checklist')),
  term_sw text not null,
  meaning text not null,
  usage_example text not null,
  exam_tip text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.lessons enable row level security;
alter table public.questions enable row level security;
alter table public.past_papers enable row level security;
alter table public.extras enable row level security;

-- Public read access for published items
create policy "Public read published lessons" on public.lessons for select using (published = true or auth.role() = 'authenticated');
create policy "Public read published questions" on public.questions for select using (published = true or auth.role() = 'authenticated');
create policy "Public read published past_papers" on public.past_papers for select using (published = true or auth.role() = 'authenticated');
create policy "Public read published extras" on public.extras for select using (published = true or auth.role() = 'authenticated');

-- Authenticated admin write access (tighten with role claim after testing)
create policy "Admin write lessons" on public.lessons for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin write questions" on public.questions for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin write past_papers" on public.past_papers for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Admin write extras" on public.extras for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
