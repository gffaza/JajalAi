# ADR-001 — Application Stack

## Context

PROJECT-LAB.md recommends a React framework with strong server/client separation, TypeScript, utility-first CSS, and reusable accessible UI. Stable versions must be verified before locking.

## Decision

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **UI primitives:** shadcn/ui-compatible components in `@project-lab/ui`
- **Monorepo:** pnpm workspaces + Turborepo

## Alternatives considered

- Remix / Astro — weaker fit for server actions + experiment routing in one modular monolith
- CSS Modules only — slower shared design-system velocity

## Why

Matches the blueprint defaults, Vercel deployment path, and RSC-first philosophy for a modular monolith.

## Consequences

All Lab shell and experiment routes live in `apps/web`. Shared UI ships from `packages/ui`. Dependency upgrades should be coordinated at the workspace root.
