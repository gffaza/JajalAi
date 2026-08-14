# Experiment #001 — Zombie Survival Odds

## One-line concept

A five-question chaotic quiz that tells you if you'd survive a zombie apocalypse.

## User problem / entertainment hook

Shareable personality/survival result for short-form content.

## Why might someone care?

It's silly, fast, and produces a result worth posting.

## Target user

Curious social browsers from short-form content; anonymous-first.

## Core interaction

Answer 5 multiple-choice questions → get a titled result + share copy.

## Must-have features

- Start → quiz → result
- Share / try again
- Experiment shell metadata (why it exists, CTA to submit ideas)
- Analytics: viewed / started / completed / shared

## Nice-to-have features

- Unique result URL
- Generated share image
- Leaderboard

## Explicitly not building

- Accounts required
- AI generation
- Payments
- Multiplayer
- User-uploaded media

## Monetization hypothesis

None for v0.1 — free core experience only.

## AI usage

None.

## Estimated AI/API cost

$0

## Traffic risk

Medium if content hits; quiz is static — cheap to serve.

## Abuse risk

Low (no expensive endpoints). Still validate payloads on analytics API.

## Privacy considerations

No answers stored server-side. Anonymous cookie for future quotas. Analytics events omit raw answer text.

## Analytics events

- experiment_viewed
- experiment_started
- experiment_completed
- experiment_shared

## Success signal

Completion rate > 40% and any organic shares in first week.

## Kill condition

< 50 starts after meaningful content push, or completion < 15% with no qualitative interest.

## Timebox

≤ 6 focused hours (Tier S)

## Launch mode

Public (within platform rate limits)

## Content hook

"I built a website that tells you if you'd survive a zombie apocalypse."

## CTA

Try it → share your result → suggest the next experiment
