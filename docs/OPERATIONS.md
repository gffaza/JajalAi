# Operations

## Local

```bash
pnpm install
cp .env.example apps/web/.env.local
pnpm dev
```

## Production deploy (Vercel)

1. Import the GitHub repo in Vercel
2. Set root to repository root (not `apps/web`)
3. Build command: `pnpm turbo run build --filter=@project-lab/web`
4. Output: Next.js auto-detected from `apps/web` — set **Root Directory** to `apps/web` *or* keep monorepo root and configure:

   - Install: `pnpm install`
   - Build: `pnpm turbo run build --filter=@project-lab/web`
   - Framework preset: Next.js
   - Root Directory: `apps/web`

5. Copy env vars from `.env.example` into Vercel project settings
6. Apply `packages/database/migrations/001_initial.sql` in Supabase when ready

Preview deployments are created automatically on PRs when the GitHub integration is connected.

## Monitoring

Start with Vercel logs + optional `SENTRY_DSN`. Cost anomalies: watch AI request counts via analytics events `ai_request_*`.
