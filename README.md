# Project Lab

Public experiment factory — turn small ideas into real web experiments, measure what happens, then kill / maintain / iterate / scale.

Source of truth: [PROJECT-LAB.md](./PROJECT-LAB.md)

## Architecture

Modular monolith:

```text
apps/web                 Next.js Lab shell (shadcn/ui)
packages/config          Env validation, flags, kill switches, ExperimentDefinition
packages/database        Supabase client + SQL migrations
packages/analytics       track(event, props)
packages/ai              AIProvider + lightweight cost recording
packages/auth            Anonymous-first identity helpers
packages/rate-limit      Centralized quotas
experiments/             Empty until an experiment is approved
```

## Quick start

```bash
corepack enable
pnpm install
cp .env.example apps/web/.env.local
pnpm dev
```

Without Supabase credentials, **development** uses an explicit in-memory ideas repository (logged as a warning). **Production** requires Supabase and fails fast if it is missing.

## Scripts

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Lab web app |
| `pnpm build` | Production build |
| `pnpm typecheck` | Typecheck workspace |
| `pnpm lint` | Lint |
| `pnpm test` | Unit tests |

## Database

Apply [`packages/database/migrations/001_initial.sql`](packages/database/migrations/001_initial.sql) in the Supabase SQL editor. Foundation tables: users, experiments, ideas, idea_votes, experiment_runs, contributions, rewards. **No payments table.**

## Environment

See [`.env.example`](.env.example). Never commit secrets.

## Experiments

The experiment registry starts **empty**. Do not add Experiment #001 until the foundation is explicitly approved.
