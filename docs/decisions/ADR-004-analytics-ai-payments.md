# ADR-004 — Analytics, AI, Payments

## Context

Platform needs unified abstractions for analytics and AI. Payments must not block foundation. Brand can evolve independently of the internal name.

## Decision

- **Analytics:** PostHog behind `@project-lab/analytics` `track(event, properties)`. No-op when keys missing (local/dev safe).
- **AI:** `@project-lab/ai` with `AIProvider` interface; first adapter is OpenAI-compatible (`OPENAI_API_KEY` + model env).
- **Payments:** `@project-lab/payments` stub only until Phase 3 or a paid experiment brief.
- **Brand / domain (working):** public name **Project Lab**; internal repo **JajalAi**. Domain TBD; soft-launch on Vercel preview/production URL.
- **Moderation v1:** ideas land as `PENDING`; manual approve before public listing.
- **Experiment #001:** viral/fun survival-style quiz (portfolio Tier S) — see `docs/EXPERIMENT-001.md`.

## Alternatives considered

- Plausible — privacy-friendly but weaker custom product-event taxonomy
- Anthropic-first AI — fine later via second adapter; OpenAI-compatible maximizes model optionality
- Midtrans/Xendit early — deferred per blueprint

## Why

Abstractions providers keep experiments thin. Payments deferred avoids premature monetization complexity.

## Consequences

Cost and privacy reviews required before enabling AI in production. PostHog and OpenAI keys are optional for foundation smoke tests; production launch checklist requires them when features are live.
