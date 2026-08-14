# Project Lab Architecture

Modular monolith. See [PROJECT-LAB.md](../PROJECT-LAB.md) and [docs/decisions/](./decisions/).

## Runtime shape

- `apps/web` — Next.js App Router Lab shell + experiment routes
- `experiments/*` — experiment logic + `ExperimentDefinition`
- `packages/*` — shared platform capabilities

## Data

PostgreSQL schema: `packages/database/migrations/001_initial.sql`.

Local foundation uses an in-memory ideas store until Supabase env vars are set.

## Guardrails

Centralized in `@project-lab/config` + `@project-lab/rate-limit`.
