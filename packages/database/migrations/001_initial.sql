-- Project Lab initial schema (Supabase / PostgreSQL)
-- Apply via Supabase SQL editor or `supabase db push` when project is linked.

create extension if not exists "pgcrypto";

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  username text unique,
  display_name text,
  email text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists experiments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  category text not null default 'fun',
  status text not null default 'draft'
    check (status in ('draft','building','limited','live','maintenance','archived')),
  version text not null default '0.1.0',
  source_idea_id uuid,
  creator_user_id uuid references users(id) on delete set null,
  visibility text not null default 'private'
    check (visibility in ('public','limited','private')),
  requires_auth boolean not null default false,
  uses_ai boolean not null default false,
  uses_payments boolean not null default false,
  daily_global_limit integer,
  launched_at timestamptz,
  archived_at timestamptz,
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists ideas (
  id uuid primary key default gen_random_uuid(),
  author_user_id uuid references users(id) on delete set null,
  anonymous_id text,
  source text not null default 'web',
  text text not null,
  normalized_text text,
  category text,
  vote_count integer not null default 0,
  status text not null default 'PENDING'
    check (status in ('PENDING','APPROVED','REJECTED','FLAGGED','ARCHIVED')),
  selected_experiment_id uuid references experiments(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table experiments
  drop constraint if exists experiments_source_idea_id_fkey;

alter table experiments
  add constraint experiments_source_idea_id_fkey
  foreign key (source_idea_id) references ideas(id) on delete set null;

create table if not exists idea_votes (
  id uuid primary key default gen_random_uuid(),
  idea_id uuid not null references ideas(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  anonymous_id text,
  created_at timestamptz not null default now(),
  constraint idea_votes_identity_check check (
    user_id is not null or anonymous_id is not null
  )
);

create unique index if not exists idea_votes_user_unique
  on idea_votes (idea_id, user_id)
  where user_id is not null;

create unique index if not exists idea_votes_anon_unique
  on idea_votes (idea_id, anonymous_id)
  where anonymous_id is not null;

create table if not exists experiment_runs (
  id uuid primary key default gen_random_uuid(),
  experiment_id uuid not null references experiments(id) on delete cascade,
  user_id uuid references users(id) on delete set null,
  session_id text not null,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  outcome jsonb
);

create table if not exists contributions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  type text not null,
  related_idea_id uuid references ideas(id) on delete set null,
  related_experiment_id uuid references experiments(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists rewards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  type text not null,
  reference text,
  granted_at timestamptz not null default now()
);

create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  experiment_id uuid references experiments(id) on delete set null,
  product_id text not null,
  provider_reference text,
  amount numeric(12, 2) not null,
  currency text not null default 'IDR',
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists ideas_status_created_idx on ideas (status, created_at desc);
create index if not exists experiments_status_slug_idx on experiments (status, slug);
