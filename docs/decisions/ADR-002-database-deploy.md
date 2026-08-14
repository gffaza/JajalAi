# ADR-002 — Database & Deployment

## Context

The Lab needs a shared Postgres database and a simple managed deploy target. Separate databases per experiment are out of scope.

## Decision

- **Database:** PostgreSQL via Supabase (hosted)
- **ORM / access:** SQL migrations in `packages/database` + typed client helpers; Supabase JS client for auth-aware access when needed
- **Deployment:** Vercel for `apps/web` (production + preview)

## Alternatives considered

- Neon / PlanetScale — viable; Supabase chosen for auth + DB in one vendor for Phase 0
- Self-hosted Postgres — higher ops burden for a solo creator lab

## Why

Fastest path to production-capable shared data, auth, and deploys without overbuilding infra.

## Consequences

Secrets live in Vercel/Supabase env vars. Local dev uses `.env.local` (never committed). Schema is platform-shared; experiments store config in `experiments.config` JSON when needed.
