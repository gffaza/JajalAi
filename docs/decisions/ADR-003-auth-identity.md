# ADR-003 — Auth & Anonymous Identity

## Context

UX is anonymous-first. Quotas, votes, and idea attribution still need an identity strategy that works without forcing signup before the first meaningful interaction.

## Decision

- **Auth provider:** Supabase Auth (email magic link / OAuth can be enabled later)
- **Anonymous identity:** short-lived `lab_anon` cookie (UUID) + optional hashed IP for rate-limit bucketing
- **Votes / quotas:** prefer `user_id` when signed in; otherwise `anonymous_id` from cookie; uniqueness enforced in DB

## Alternatives considered

- Auth.js only — workable, but Supabase Auth aligns with ADR-002
- IP-only identity — brittle behind NAT/CDN, privacy-hostile if stored raw

## Why

Preserves anonymous-first UX while enabling server-side quota and anti-duplicate voting without trusting the client.

## Consequences

Document that anonymous IDs are cookies, not accounts. Do not store raw IPs long-term; hash when used for rate limits. Privacy copy must mention cookies and optional account data.
