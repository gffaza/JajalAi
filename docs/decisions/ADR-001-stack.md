# ADR-001 — Application Stack

## Context

PROJECT-LAB.md recommends a React framework with strong server/client separation, TypeScript, utility-first CSS, and reusable accessible UI.

## Decision

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **UI primitives:** shadcn/ui in `apps/web` only (no separate UI package)
- **Monorepo:** pnpm workspaces + Turborepo

## Alternatives considered

- Shared `@project-lab/ui` package — removed; no proven cross-app need yet
- Remix / Astro — weaker fit for this monolith

## Why

Matches blueprint defaults and keeps one UI system.

## Consequences

Add shadcn components under `apps/web/src/components/ui`. Shared packages stay logic-only.
