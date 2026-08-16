# Project Lab Architecture

Modular monolith. See [PROJECT-LAB.md](../PROJECT-LAB.md) and [docs/decisions/](./decisions/).

## Runtime

- `apps/web` — Lab shell, shadcn/ui, ideas flow, empty experiment registry
- `packages/*` — shared platform capabilities
- `experiments/` — placeholder until foundation approval

## Persistence

- Production: Supabase required (`assertProductionPersistenceReady`)
- Development without Supabase: explicit `MemoryIdeasRepository` (warned in logs)

## Guardrails

Centralized in `@project-lab/config` + `@project-lab/rate-limit` + AI cost recording in `@project-lab/ai`.
