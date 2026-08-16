# ADR-002 — Database & Deployment

## Context

Shared Postgres is required for platform data. Experiments must not each own a database.

## Decision

- **Database:** PostgreSQL via Supabase
- **Access:** `@supabase/supabase-js` in `@project-lab/database`
- **Persistence policy:** Development may use an explicit memory ideas repository when Supabase is unset. Production **must** configure Supabase and **fails fast** otherwise — never silent in-memory.
- **Deployment:** Vercel for `apps/web`
- **Payments schema:** Deferred; not in foundation migration

## Consequences

Apply `packages/database/migrations/001_initial.sql` manually in Supabase before production traffic that needs persistence.
