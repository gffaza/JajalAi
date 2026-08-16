# Operations

## Local

```bash
pnpm install
cp .env.example apps/web/.env.local
pnpm dev
```

Development without Supabase uses an **explicit memory ideas repository** (logged warning). Production requires Supabase.

## Production deploy (Vercel)

1. Import the repo; Root Directory `apps/web` (or monorepo root with filter build)
2. Set env vars from `.env.example` — **must** include Supabase URL + anon key
3. Apply `packages/database/migrations/001_initial.sql` in Supabase
4. Deploy

## Kill switches

Set `KILL_SWITCHES=ai,ideas,experiments,analytics` (comma-separated) to disable capabilities globally.
