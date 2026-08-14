# Project Lab

Public experiment factory — turn small ideas into real web experiments, measure what happens, then kill / maintain / iterate / scale.

Source of truth: [PROJECT-LAB.md](./PROJECT-LAB.md)

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind
- pnpm workspaces + Turborepo
- Supabase Postgres (when configured)
- Vercel deploy target

## Quick start

```bash
corepack enable
pnpm install
cp .env.example apps/web/.env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Lab web app |
| `pnpm build` | Build all packages/apps |
| `pnpm typecheck` | Typecheck workspace |
| `pnpm lint` | Lint |
| `pnpm test` | Package unit tests |

## Structure

```text
apps/web                 Lab shell
experiments/             Experiment modules
packages/                Platform packages (ui, ai, auth, …)
docs/decisions/          ADRs
```

## First experiment

[Zombie Survival Odds](./docs/EXPERIMENT-001.md) — `/experiments/zombie-survival-odds`

## Environment

See [.env.example](./.env.example). Never commit secrets.
