# ADR-004 — Analytics, AI, Flags (payments deferred)

## Context

Need unified abstractions for analytics and AI without shipping payments or a cost dashboard.

## Decision

- **Analytics:** PostHog behind `track()`; console no-op when unset
- **AI:** `AIProvider` interface + OpenAI-compatible adapter; Noop when unset
- **AI cost:** `recordAiCost({ experimentId, provider, model, estimatedCostUsd })` in-memory log + optional recorder hook — **no dashboard**
- **Payments:** Deferred entirely (no package, no table) until a paid experiment brief exists
- **Flags / kill switches:** `FEATURE_FLAGS` and `KILL_SWITCHES` via `@project-lab/config`

## Consequences

Experiments must call through platform AI to get cost attribution. Enabling monetization later requires a new ADR + migration.
