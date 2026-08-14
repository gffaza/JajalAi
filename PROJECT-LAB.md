# PROJECT LAB — Master Blueprint

> **Status:** Draft v1.0 — Ready for Cursor
>
> **Purpose:** Master operating blueprint for building a public-facing ecosystem of small, fun, useful, experimental web apps with AI-assisted development, community-driven ideas, lightweight monetization, and controlled infrastructure costs.
>
> **Core principle:** Build small. Launch small. Learn fast. Let users decide what deserves more investment.

---

## 0. HOW TO USE THIS DOCUMENT

This file is the **source of truth** for the Project Lab.

Cursor must read this document before making architectural or product decisions. Do not replace product intent with assumptions merely because a technically sophisticated approach is possible.

### Execution order

```text
1. Read this document completely
2. Audit repository state
3. Identify missing decisions and risks
4. Propose architecture
5. Implement foundation only
6. Validate foundation
7. Build Experiment #001
8. Instrument analytics
9. Deploy safely
10. Collect feedback
11. Decide: KILL / MAINTAIN / ITERATE / SCALE
12. Repeat
```

### Cursor operating rules

- Do not start by generating a large amount of code.
- Do not invent business requirements that are not specified here.
- Prefer the simplest architecture that can satisfy current requirements.
- Do not introduce microservices, Kubernetes, message brokers, or other infrastructure unless a measured requirement justifies them.
- Reuse existing packages, patterns, and components before creating new ones.
- Every new capability must have a reason, a user-facing outcome, and a cost/complexity consideration.
- Do not rewrite unrelated code.
- Do not change the stack merely because another technology is fashionable.
- Before using a third-party service, evaluate cost, rate limits, data/privacy implications, and vendor lock-in.
- Before implementing an AI-powered feature, define the expected input, output, failure mode, maximum cost exposure, and abuse controls.
- When a requirement is ambiguous, present a recommendation and its trade-offs before making a major irreversible decision.
- Keep the system modular enough to add new experiments quickly without making the platform over-engineered.

---

# 1. PROJECT VISION

## 1.1 What Project Lab is

Project Lab is a **public experiment factory** for turning small ideas into real products quickly.

The creator uses software engineering, UI/UX, and AI tools to build:

- fun experiments
- tiny utilities
- playful AI experiences
- mini games
- generators
- interactive visualizations
- community-driven experiments
- occasionally useful micro-products

The apps do not need to solve major problems.

Some products may intentionally be silly, surprising, unnecessary, or purely entertaining.

The goal is not to make every experiment commercially successful.

The goal is to repeatedly test ideas in the real world.

## 1.2 Core positioning

Working positioning:

> **I turn random ideas into real products.**

Alternative creative framing:

> **I build things that probably didn't need to exist.**

The final public brand name can evolve independently from the internal project name.

## 1.3 What makes this different

Project Lab should combine:

```text
Software Engineering
        +
UI/UX Design
        +
AI-assisted Development
        +
Content Creation
        +
Community Participation
        +
Rapid Product Experimentation
```

The creator should be known less as "someone who uses AI to code" and more as:

> **someone who turns ideas from the internet into working products.**

---

# 2. NORTH STAR

The North Star Metric is not follower count.

Primary long-term objective:

> **Increase the rate at which meaningful ideas become shipped experiments and produce useful learning.**

Supporting metrics:

- experiments shipped
- unique users
- repeat users
- ideas submitted
- ideas selected
- completion rate
- share rate
- contributor participation
- revenue
- API/infrastructure cost
- experiment profit/loss
- number of experiments promoted from experiment → product

---

# 3. OPERATING PRINCIPLES

## RULE-001 — Ship over perfection

A small completed experiment is more valuable than a perfect idea that never ships.

## RULE-002 — Build small first

Prefer the smallest version that lets us learn something.

## RULE-003 — Validate before scaling

Traffic, infrastructure, and engineering effort should scale based on evidence, not anticipation.

## RULE-004 — Simple architecture wins

Use a modular monolith until measurable constraints require something else.

## RULE-005 — AI is a force multiplier, not the product identity

The product should be valuable or entertaining regardless of whether users care which AI tool created it.

## RULE-006 — Monetization should feel optional

Users should generally be able to enjoy the core experience without feeling coerced.

## RULE-007 — Scarcity must be honest

Limited access can be used for experiments, rate protection, or controlled launches. Do not fabricate scarcity to manipulate users.

## RULE-008 — Every experiment needs a kill condition

Do not let weak experiments consume unlimited time or money.

## RULE-009 — Every experiment needs measurement

If we cannot learn from the experiment, we are just building blindly.

## RULE-010 — Do not overbuild infrastructure

Avoid infrastructure that exists primarily because it looks impressive.

## RULE-011 — Preserve user trust

Be transparent about AI usage, privacy, payments, limitations, and data retention when relevant.

## RULE-012 — Build for repeatability

The platform should become faster and easier to use as the experiment count increases.

---

# 4. PRODUCT MODEL

Project Lab has three layers.

## Layer A — Lab Platform

The central website and reusable infrastructure.

Responsibilities:

- browse experiments
- submit ideas
- vote on ideas
- contributor profiles/badges
- experiment pages
- basic account system
- analytics
- feature flags
- optional payments
- rate limiting
- experiment status

## Layer B — Experiments

Independent user-facing experiences running inside the Lab ecosystem.

Examples:

- personality tests
- mini games
- generators
- AI transformations
- utilities
- social/shareable experiences
- interactive experiments

## Layer C — Content Engine

Content distributes experiments and collects new ideas.

Channels may include:

- TikTok
- Instagram Reels
- YouTube Shorts
- YouTube
- Threads/X
- other suitable channels

The exact channel mix is a business decision and may change.

---

# 5. CORE LOOP

```text
CONTENT
   ↓
DISCOVERY
   ↓
TRY EXPERIMENT
   ↓
SHARE / COMMENT
   ↓
NEW IDEA
   ↓
VOTE / SELECT
   ↓
BUILD
   ↓
LAUNCH
   ↓
MEASURE
   ↓
KILL / ITERATE / SCALE
   ↓
CONTENT
```

This loop is the core growth engine.

---

# 6. COMMUNITY LOOP

The community should be able to influence what gets built.

### Idea submission

User submits:

> "Build an app that..."

The system stores:

- idea text
- author
- timestamp
- source
- category
- vote count
- moderation state
- selected status
- linked experiment when built

### Community contribution states

```text
SUBMITTED
   ↓
REVIEWING
   ↓
SHORTLISTED
   ↓
SELECTED
   ↓
BUILDING
   ↓
LIVE
   ↓
ARCHIVED
```

### Recognition

Possible contributor achievements:

- Idea Accepted
- Founder User
- Bug Hunter
- Top Contributor
- Early Tester
- Experiment Sponsor

Recognition should not create a financial obligation unless explicitly designed as a paid product.

---

# 7. CONTENT ENGINE

Project Lab should not depend on one repetitive video format.

## Format A — Build

Example:

> "I built a website that tells you if you'd survive a zombie apocalypse."

Purpose: reach.

## Format B — Comment → Product

Example:

> "Someone commented this, so I built it."

Purpose: community participation.

## Format C — Experiment

Example:

> "Can AI build a game in a weekend?"

Purpose: curiosity.

## Format D — Failure

Example:

> "I spent six hours building this. Seven people used it."

Purpose: authenticity and storytelling.

## Format E — Result

Example:

> "1,200 people tried my stupid website. Here's what I learned."

Purpose: credibility and data storytelling.

## Recommended content structure

```text
HOOK
↓
IDEA
↓
BUILD / STRUGGLE
↓
REVEAL
↓
TRY IT
↓
RESULT
↓
CALL TO ACTION
↓
NEXT IDEA
```

### Content CTA principles

Prefer:

- Try it
- Share your result
- Submit an idea
- Vote for the next experiment
- Find the easter egg
- Report a bug

Avoid making every post a hard sell.

---

# 8. EXPERIMENT CLASSIFICATION

Every experiment must be classified before implementation.

## Tier S — Tiny

Typical build effort: hours to a few days.

Examples:

- generators
- quizzes
- simple calculators
- randomizers
- simple visualizers
- static/low-state interactive experiences

Objective: content velocity.

## Tier M — Medium

Typical build effort: a few days.

Examples:

- AI-powered utilities
- mini games
- image transformation tools
- simple authenticated experiences
- shareable interactive apps

Objective: potential traction.

## Tier L — Large

Typical build effort: up to roughly two weeks for a first validated version.

Examples:

- multiplayer experiments
- recurring-use products
- more advanced AI products
- systems with meaningful persistence or collaboration

Objective: only build when there is evidence supporting the investment.

### Important

Tier L must normally require a reason to exist based on previous user evidence or strong strategic value.

---

# 9. IDEA SCORING FRAMEWORK

Every shortlisted idea receives 1–5 scores.

| Dimension | Question |
|---|---|
| Fun | Is the experience enjoyable? |
| Shareability | Would users want to show it to others? |
| Novelty | Does it feel fresh enough? |
| Simplicity | Can a small MVP be built quickly? |
| Monetization | Is there a natural willingness-to-pay path? |
| Utility | Does it solve a real problem? |
| Cost | How expensive is it to run? |
| Risk | Could it create abuse, privacy, legal, or safety problems? |

Suggested heuristic:

```text
Idea Score =
Fun
+ Shareability
+ Novelty
+ Simplicity
+ Monetization
+ Utility
- Cost
- Risk
```

The score is a prioritization aid, not an objective truth.

---

# 10. DEVELOPMENT TIMEBOXES

## S

Target: ≤ 6 focused hours when practical.

## M

Target: ≤ 3 focused days for first usable release.

## L

Target: ≤ 2 focused weeks for first validated version.

If the experiment repeatedly exceeds its timebox without producing meaningful learning, stop and reassess.

Do not increase scope simply because implementation is interesting.

---

# 11. KILL / MAINTAIN / ITERATE / SCALE / SPIN-OFF

Every experiment should eventually receive a lifecycle decision.

## KILL

Use when:

- very low adoption
- very low completion
- no meaningful feedback
- no organic sharing
- no strategic value
- cost exceeds value

Action:

- archive
- keep historical analytics
- preserve learnings
- remove unnecessary ongoing cost

## MAINTAIN

Use when:

- low maintenance
- some recurring usage
- useful as part of portfolio/community
- no current reason to invest heavily

## ITERATE

Use when:

- evidence of interest exists
- users have clear feedback
- small changes could significantly improve usage

## SCALE

Use when:

- sustained traffic
- good completion/retention
- strong sharing
- positive feedback
- acceptable unit economics

## SPIN-OFF

Use when:

> The experiment has become a meaningful standalone product.

At that point it may deserve:

- dedicated branding
- dedicated domain
- stronger infrastructure
- deeper product roadmap
- subscription/business model

---

# 12. MONETIZATION MODEL

The default philosophy is:

> **Free core experience + optional support + lightweight paid enhancement.**

## Level 0 — Free

The user can experience the main value without payment whenever feasible.

## Level 1 — Support

Optional support:

- small one-time payment
- "buy the project a coffee"
- playful donation messaging

This should not punish non-paying users.

## Level 2 — Microtransaction

Examples:

- additional generations
- premium themes
- extra results
- advanced modes
- HD export
- more history
- special customization

Potential starting price bands in Indonesia may be small enough to feel like an impulse purchase. The exact price must be validated by the product rather than blindly standardized.

## Level 3 — Premium Product

Only when recurring value exists:

- subscription
- recurring credits
- professional features
- team capabilities

Do not introduce subscription by default.

---

# 13. MONETIZATION PRINCIPLES

### Principle 1

Never make the free experience intentionally miserable just to sell the paid tier.

### Principle 2

Charge for convenience, depth, customization, repeat usage, or infrastructure-heavy capabilities rather than basic access when possible.

### Principle 3

Users should understand what they receive before paying.

### Principle 4

No deceptive countdowns, fake scarcity, hidden renewals, or coercive flows.

### Principle 5

A successful experiment should not automatically become a subscription product.

Validate willingness to pay first.

---

# 14. USER ACCESS & ANTI-SPIKE STRATEGY

The platform must be designed to prevent unexpected traffic or API spikes from creating unreasonable cost or downtime.

## Default access layers

```text
Anonymous
↓
Registered
↓
Early Access / Limited
↓
Premium / Supporter
```

## Quotas

Every potentially expensive action should have a quota or rate limit.

Possible controls:

- request rate limit
- daily user quota
- anonymous IP/device protection
- per-user AI generation limit
- global feature kill switch
- global experiment pause
- maximum concurrent jobs where relevant

Use sensible defaults and make them configurable.

## Example

```text
Anonymous:
3 expensive actions/day

Registered:
10/day

Supporter:
Higher quota
```

Do not hardcode limits into individual components.

Centralize quota/rate-limit configuration.

## Traffic control

Potential mechanisms:

- CDN caching
- static rendering where possible
- server-side caching
- request deduplication
- short-lived result caching
- queueing for expensive tasks
- maximum payload sizes
- bot protection
- concurrency limits

Use these only where needed.

---

# 15. AI COST CONTROL

AI is one of the biggest potential sources of unpredictable expense.

## Requirements

Every AI-powered experiment must define:

1. provider/model
2. input constraints
3. output constraints
4. estimated cost per request
5. maximum requests per user
6. maximum global daily/monthly budget target
7. fallback behavior
8. abuse controls

## AI abstraction

Create a platform-level AI interface such as:

```ts
interface AIProvider {
  generateText(input: AITextInput): Promise<AITextOutput>;
}
```

Do not spread provider-specific SDK calls across the entire codebase.

## Required protections

- max input length
- max output tokens where supported
- rate limit
- timeout
- retry limit
- structured output where applicable
- error handling
- logging without leaking sensitive data
- provider fallback only when justified

## Cost dashboard

Track:

- request count
- success count
- failure count
- estimated cost
- cost per user
- cost per completed experiment
- cost by app

If cost exceeds the configured threshold, the system should support disabling or throttling the expensive feature.

---

# 16. TECHNICAL PHILOSOPHY

## 16.1 Default architecture

Use a **modular monolith**.

Prefer:

```text
Web App
│
├── Experiment modules
├── Community module
├── User/auth module
├── Analytics module
├── Payment module
├── AI abstraction
└── Platform configuration
```

Do not introduce microservices unless there is a measured requirement.

## 16.2 Repository strategy

Recommended structure:

```text
project-lab/
├── apps/
│   └── web/
├── experiments/
│   ├── experiment-001/
│   ├── experiment-002/
│   └── ...
├── packages/
│   ├── ui/
│   ├── config/
│   ├── analytics/
│   ├── ai/
│   ├── auth/
│   ├── payments/
│   ├── database/
│   └── rate-limit/
├── docs/
├── scripts/
├── tests/
├── PROJECT-LAB.md
└── README.md
```

The exact monorepo tooling may be selected during implementation based on current stable tooling and project needs.

## 16.3 Frontend

Preferred direction:

- React-based framework with strong server/client separation
- TypeScript
- utility-first CSS
- reusable accessible UI components

A likely default is Next.js + TypeScript + Tailwind + shadcn/ui, but Cursor must verify the currently appropriate stable versions before locking dependencies.

## 16.4 Data layer

Preferred default:

- PostgreSQL
- hosted development-friendly platform such as Supabase if appropriate

Use the database for shared platform data rather than creating a separate database per tiny experiment unless justified.

## 16.5 Deployment

Prefer a simple managed deployment platform.

A likely default is Vercel for the web layer, but the actual choice should consider region, cost, observability, and product requirements.

---

# 17. REUSABLE PLATFORM PACKAGES

## UI

Common components:

- Button
- Modal
- Toast
- Card
- Dialog
- Tabs
- Badge
- Progress
- Loading state
- Empty state
- Error state
- Result card
- Share card

## Analytics

Unified event API:

```ts
track(eventName, properties)
```

## AI

Unified AI service.

## Auth

One account system across the Lab when authentication is required.

## Payments

One payment abstraction when possible.

## Rate limiting

Shared rate limiting/configuration.

## Feature flags

Shared feature flag system.

## Experiment registry

A canonical registry defining:

- experiment ID
- slug
- name
- description
- category
- status
- owner/creator
- launch date
- version
- visibility
- feature flags
- quotas
- monetization state

---

# 18. EXPERIMENT CONTRACT

Every experiment must have a standard metadata definition.

Example conceptual schema:

```ts
type ExperimentStatus =
  | 'draft'
  | 'building'
  | 'limited'
  | 'live'
  | 'maintenance'
  | 'archived';

interface ExperimentDefinition {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  status: ExperimentStatus;
  version: string;
  creatorId?: string;
  requestedByIdeaId?: string;
  launchAt?: Date;
  visibility: 'public' | 'limited' | 'private';
  requiresAuth: boolean;
  usesAI: boolean;
  usesPayments: boolean;
  dailyGlobalLimit?: number;
}
```

The exact schema may evolve.

---

# 19. DATABASE MODEL

Initial conceptual entities:

## users

- id
- username/display name
- email if needed
- created_at
- updated_at

## ideas

- id
- author_user_id nullable
- source
- text
- normalized_text optional
- category
- vote_count
- status
- selected_experiment_id nullable
- created_at
- updated_at

## idea_votes

- id
- idea_id
- user_id or anonymous identity strategy
- created_at

Must prevent unintended duplicate voting according to the chosen identity policy.

## experiments

- id
- slug
- name
- description
- category
- status
- version
- source_idea_id nullable
- creator_user_id nullable
- launched_at
- archived_at nullable
- config JSON/structured config as appropriate

## experiment_runs

Potentially store lightweight records only when needed for product behavior or analytics.

- id
- experiment_id
- user_id nullable
- session_id
- started_at
- completed_at nullable
- outcome metadata as appropriate

Avoid storing unnecessary sensitive inputs.

## contributions

- id
- user_id
- type
- related_idea_id nullable
- related_experiment_id nullable
- metadata
- created_at

## rewards / achievements

- id
- user_id
- type
- reference
- granted_at

## payments

- id
- user_id nullable
- experiment_id nullable
- product_id
- provider_reference
- amount
- currency
- status
- created_at

## experiment_metrics

Use an analytics platform where appropriate instead of duplicating every analytics event in application tables.

---

# 20. ANALYTICS EVENT TAXONOMY

At minimum, support:

### Platform

```text
page_view
session_started
sign_up_started
sign_up_completed
```

### Experiment

```text
experiment_viewed
experiment_started
experiment_completed
experiment_failed
experiment_shared
experiment_result_downloaded
```

### Idea

```text
idea_submitted
idea_viewed
idea_voted
idea_selected
```

### Monetization

```text
pricing_viewed
premium_clicked
checkout_started
payment_completed
payment_failed
support_completed
```

### AI

```text
ai_request_started
ai_request_completed
ai_request_failed
```

Do not log raw sensitive user content unless there is a clear, documented reason.

---

# 21. KPI FRAMEWORK

## Content KPIs

- views
- watch time
- completion rate
- comments
- shares
- saves
- profile visits
- link clicks

## Product KPIs

- unique visitors
- experiment starts
- completion rate
- share rate
- repeat usage
- returning users

## Community KPIs

- ideas submitted
- ideas per active contributor
- votes
- contributor retention
- percentage of experiments originating from community ideas

## Monetization KPIs

- paying users
- conversion rate
- revenue per visitor
- average transaction value
- support conversion
- gross revenue
- direct infrastructure/AI cost
- contribution margin estimate

## Efficiency KPIs

- median hours per experiment
- average AI/API cost per experiment
- average infrastructure cost per experiment
- time from idea selected → live

---

# 22. UNIT ECONOMICS

For each paid experiment, maintain a lightweight model:

```text
Revenue
- Payment processing cost
- AI cost
- Hosting/infrastructure cost
- Other variable costs
= Approximate contribution margin
```

Do not over-optimize before there is meaningful volume.

The purpose is to prevent a "viral" app from becoming an expensive liability.

---

# 23. SECURITY & ABUSE BASELINE

Every public experiment should assume that users can:

- spam requests
- automate endpoints
- manipulate client-side state
- inspect frontend code
- send malformed payloads
- attempt to bypass limits

Therefore:

- validate input server-side
- enforce authorization server-side
- rate limit sensitive endpoints
- never trust client-side quotas
- keep secrets server-side
- validate payment state server-side
- limit payload size
- sanitize rendered user content
- use framework security defaults
- log suspicious spikes

Do not build a security platform larger than the actual product requires.

---

# 24. PRIVACY PRINCIPLES

Collect only what is necessary.

For each experiment ask:

1. What data is collected?
2. Why is it needed?
3. How long is it retained?
4. Is it sent to a third-party AI provider?
5. Is it shown publicly?
6. Can the user delete it?

For AI-powered experiences, clearly communicate when user input is processed by an external provider where applicable.

Avoid unnecessary storage of personal or sensitive information.

---

# 25. DESIGN SYSTEM PRINCIPLES

Project Lab should feel like one ecosystem even when experiments are wildly different.

## Base visual language

- playful but polished
- strong typography
- responsive
- fast
- accessible
- generous spacing
- expressive micro-interactions
- distinct experiment personalities without breaking the platform identity

## UX priorities

1. Understand in seconds
2. Start quickly
3. Get a satisfying result
4. Make sharing easy
5. Make returning easy

Avoid forcing registration before the first meaningful interaction unless there is a legitimate product reason.

---

# 26. EXPERIMENT PAGE TEMPLATE

Every experiment should have a standard shell:

```text
Experiment title
Short explanation

[ START / TRY ]

Main experience

Result
[ Share ] [ Try Again ]

Why this exists

Built in: X hours
Requested by: @user / self-initiated

[ Suggest the next experiment ]
```

Optional:

- leaderboard
- easter egg
- premium enhancement
- experiment stats
- technical breakdown

---

# 27. SHAREABILITY

Every applicable experiment should support easy sharing.

Possible share formats:

- link
- generated image/card
- screenshot-friendly result
- social share copy
- unique result URL

A user should be able to show the result without explaining the entire product.

The result itself should be the marketing asset whenever possible.

---

# 28. LAUNCH MODES

Every experiment can use one of these modes:

## Private

Only the creator/testers.

## Limited

Small controlled audience.

## Public

Open to general traffic within configured limits.

## Archived

No new active usage; preserve historical data where appropriate.

The system should allow switching modes without code changes when practical.

---

# 29. FEATURE FLAGS

Use feature flags for risky or expensive features.

Examples:

```text
experiment.enabled
experiment.public
experiment.ai_enabled
experiment.payments_enabled
experiment.new_ui
experiment.unlimited_mode
```

This allows rapid shutdown or rollback.

---

# 30. OBSERVABILITY

Minimum useful monitoring:

- application errors
- latency
- HTTP failure rates
- database errors
- AI errors
- payment failures
- request spikes
- quota violations
- cost anomalies

The first goal is not enterprise-level observability.

The goal is:

> **Know when something is broken, expensive, or unexpectedly popular.**

---

# 31. COST GUARDRAILS

Create configurable environment values for:

```text
MAX_AI_REQUESTS_PER_USER
MAX_AI_REQUESTS_PER_DAY
MAX_GLOBAL_AI_REQUESTS_PER_DAY
MAX_PAYLOAD_BYTES
MAX_EXPERIMENT_CONCURRENCY
MAX_EXPENSIVE_ACTIONS_PER_SESSION
```

Actual values must be chosen after estimating expected traffic and provider pricing.

Never commit secrets.

Use environment variables for:

- API keys
- database credentials
- payment secrets
- auth secrets
- analytics secrets

---

# 32. DEVELOPMENT WORKFLOW

For every experiment:

## Step 1 — Idea

Define:

- what it is
- why it might be fun/useful
- target audience
- success signal
- estimated cost
- estimated effort

## Step 2 — Scope

Write:

### Must Have
Only the minimum required.

### Nice to Have
Potential later improvements.

### Explicitly Not Building
Prevent scope creep.

## Step 3 — Prototype

Build the core interaction.

## Step 4 — Instrument

Add key analytics.

## Step 5 — Safety/Cost Review

Validate:

- limits
- input validation
- error handling
- API cost
- abuse vectors

## Step 6 — Launch

Choose private/limited/public.

## Step 7 — Content

Create launch content.

## Step 8 — Observe

Gather data and feedback.

## Step 9 — Decide

KILL / MAINTAIN / ITERATE / SCALE / SPIN-OFF.

---

# 33. DEFINITION OF DONE — PLATFORM

The Project Lab foundation is considered ready when:

- the app runs locally
- production deployment works
- database connection works
- authentication works where applicable
- environment variables are documented
- analytics events can be emitted
- rate limiting can be configured
- feature flags can be configured
- errors are observable
- basic SEO metadata exists
- shareable metadata exists
- basic accessibility checks pass
- mobile layout works
- README explains local setup
- no secrets are committed

---

# 34. DEFINITION OF DONE — EXPERIMENT

An experiment is ready to launch when:

- core user journey works
- loading state exists
- error state exists
- mobile layout works
- core analytics exists
- rate limits exist if needed
- AI cost is bounded if applicable
- basic abuse prevention exists
- result sharing works if relevant
- clear CTA exists
- deployment works
- experiment metadata is registered
- kill criteria are written down

---

# 35. EXPERIMENT BRIEF TEMPLATE

Use this template before coding every experiment.

```md
# Experiment #XXX — [Name]

## One-line concept

## User problem / entertainment hook

## Why might someone care?

## Target user

## Core interaction

## Must-have features

## Nice-to-have features

## Explicitly not building

## Monetization hypothesis

## AI usage

## Estimated AI/API cost

## Traffic risk

## Abuse risk

## Privacy considerations

## Analytics events

## Success signal

## Kill condition

## Timebox

## Launch mode

## Content hook

## CTA
```

---

# 36. INITIAL EXPERIMENT PORTFOLIO

The first batch should intentionally cover different categories.

## Experiment #001 — Viral/Fun

A highly shareable personality or survival test.

Goal: test reach and sharing.

## Experiment #002 — AI

A small AI-powered transformation or analysis.

Goal: test AI product economics.

## Experiment #003 — Mini Game

Simple, highly replayable interaction.

Goal: test engagement.

## Experiment #004 — Utility

A genuinely useful tiny tool.

Goal: test repeat usage.

## Experiment #005 — Community Idea

Build an idea selected from public comments/submissions.

Goal: test the community loop.

Do not decide exact concepts until the experiment criteria and audience response are considered.

---

# 37. 90-DAY ROADMAP

## Phase 0 — Foundation (Weeks 1–2)

Build:

- Lab shell
- base design system
- experiment registry
- analytics
- database
- idea submission
- initial moderation capability
- auth where required
- rate limiting foundation
- AI abstraction
- deployment pipeline
- environment configuration
- documentation

Do not build 10 experiments before the foundation is stable.

## Phase 1 — Validation (Weeks 3–6)

Goal:

- 4 experiments
- initial content cadence
- collect ideas
- measure sharing/completion

Primary question:

> Will strangers actually try these things?

## Phase 2 — Community (Weeks 7–10)

Add/improve:

- voting
- contributor recognition
- experiment requests
- public experiment stats
- limited access mechanics
- better sharing

Primary question:

> Will people participate in what gets built?

## Phase 3 — Monetization (Weeks 11–12)

Test:

- optional support
- microtransaction
- premium enhancements

Primary question:

> Will anyone voluntarily pay for additional value?

---

# 38. 90-DAY SUCCESS CRITERIA

A successful first 90 days does NOT require going viral.

Reasonable evidence of success includes:

- 8–12 experiments shipped
- consistent content production
- meaningful user traffic
- ideas submitted by people who are not close friends/family
- at least some repeat users
- at least some organic sharing
- first voluntary payments or strong evidence of willingness to pay
- reusable platform components
- a clear winner or promising direction

Failure is also useful if it teaches us what not to build.

---

# 39. CONTENT CADENCE

Default sustainable cadence:

- 2 major posts per week
- additional short-form clips extracted from build/results when practical

Do not force daily posting if it damages product velocity or personal sustainability.

One experiment should ideally generate multiple content assets.

Possible assets:

- concept video
- build video
- launch video
- result video
- failure story
- user comment response
- technical breakdown
- behind-the-scenes clip

---

# 40. WEEKLY OPERATING RHYTHM

A sustainable weekly cycle:

### Day 1

Idea selection + scope.

### Day 2–3

Build.

### Day 4

Polish + instrument + safety/cost review.

### Day 5

Launch + content.

### Day 6

Observe feedback.

### Day 7

Analyze + decide next move.

This is flexible; output quality and sustainability matter more than rigid calendar adherence.

---

# 41. PERSONAL ANTI-BURNOUT RULES

These rules exist for the creator, not the software.

1. Not every experiment must succeed.
2. Do not spend weeks polishing an unvalidated experiment.
3. One shipped thing beats ten unfinished ideas.
4. Keep a visible backlog so the next idea is never mentally expensive to find.
5. Reuse infrastructure aggressively.
6. Build content from the process rather than creating a separate production workload.
7. Take breaks without treating them as failure.
8. Review outcomes by season, not emotionally after every post.
9. Protect learning time.
10. Do not compare an early experiment to a mature creator/business.

---

# 42. 30-EXPERIMENT STRATEGY

The first 30 experiments should be treated as a portfolio, not as 30 startup commitments.

Suggested distribution:

```text
10 × Fun / Shareable
5 × AI experiments
5 × Mini games
5 × Utilities
5 × Community-driven
```

Some experiments may fit multiple categories.

The portfolio should intentionally test:

- entertainment
- usefulness
- virality
- repeat use
- AI willingness-to-pay
- community participation
- sharing
- low-cost infrastructure

After 30 experiments, identify patterns.

Questions:

- Which categories attracted users?
- Which categories generated sharing?
- Which categories generated repeat usage?
- Which categories created payment intent?
- Which categories were cheap to operate?
- Which experiments were easiest to build?
- Which experiments produced the best content?

---

# 43. BRAND EXPERIENCE

The platform should feel like a laboratory rather than a normal SaaS dashboard.

Possible language:

- Experiment
- Lab
- Test
- Prototype
- Founder user
- Idea accepted
- Bug hunter
- Result
- Run experiment
- Submit experiment

Avoid excessive corporate language.

The interface may use playful microcopy while remaining professional and readable.

---

# 44. HOME PAGE INFORMATION ARCHITECTURE

Suggested structure:

```text
Hero
↓
Featured Experiment
↓
Live Experiments
↓
Recent Experiments
↓
Submit an Idea
↓
Top Contributors
↓
Lab Stats
↓
About the Lab
```

Optional:

- currently trending experiment
- limited experiment counter
- featured community idea
- latest result

---

# 45. IDEA SUBMISSION UX

Primary CTA:

> **Give me your idea.**

Input:

> "Build an app that..."

Optional metadata:

- category
- desired outcome
- name/username

Avoid making submission feel like a formal form.

The user should be able to submit an idea quickly.

Moderation should happen before public display where appropriate.

---

# 46. MODERATION

Because users can submit arbitrary ideas, define a moderation state.

Possible states:

```text
PENDING
APPROVED
REJECTED
FLAGGED
ARCHIVED
```

Do not automatically publish all submitted content without considering:

- abuse
- illegal requests
- privacy issues
- harassment
- unsafe content
- spam
- copyrighted content concerns

The exact moderation system can remain lightweight at first.

---

# 47. ACCESSIBILITY

Every platform component should aim for accessible defaults.

Minimum expectations:

- keyboard navigation
- sensible semantic HTML
- visible focus
- readable contrast
- alt text where meaningful
- labels for form fields
- error messages that users can understand
- reduced-motion consideration

Experiments may have experimental visuals, but accessibility should not be intentionally sacrificed.

---

# 48. PERFORMANCE

Default priorities:

1. Fast initial load
2. Avoid unnecessary client JavaScript
3. Optimize images
4. Cache static content
5. Lazy-load expensive components
6. Avoid blocking the main experience on unnecessary third-party scripts

Do not optimize based on assumptions alone.

Measure before deep performance work.

---

# 49. TESTING STRATEGY

Do not require massive test coverage for tiny experiments.

Prioritize:

### Platform-critical code

High confidence tests:

- auth
- payments
- quota/rate limiting
- data access
- permissions

### Experiment-critical logic

Targeted unit/integration tests for important logic.

### UI

Manual QA + smoke tests for small experiments where appropriate.

The test strategy should match risk.

---

# 50. CI/CD

A minimal pipeline should eventually include:

```text
push / pull request
↓
lint
↓
typecheck
↓
tests
↓
build
↓
preview deployment
↓
production deployment on approved branch/workflow
```

Do not block experimentation with a huge CI system.

---

# 51. VERSIONING & RELEASES

Every experiment should have a version.

Example:

```text
0.1.0 = first public MVP
0.2.0 = meaningful feature update
1.0.0 = stable product if appropriate
```

The exact versioning process may be lightweight.

Keep a changelog for successful/public experiments when useful.

---

# 52. DOCUMENTATION STRUCTURE

As the project grows, maintain:

```text
PROJECT-LAB.md
README.md

/docs
  PRODUCT.md
  BRAND.md
  CONTENT.md
  ARCHITECTURE.md
  SECURITY.md
  MONETIZATION.md
  EXPERIMENTS.md
  CONTRIBUTING.md
  OPERATIONS.md
```

Do not duplicate conflicting requirements.

If detailed docs conflict with this master file, reconcile them and update the master file.

---

# 53. CURSOR EXECUTION PROTOCOL

Cursor should follow these stages.

## Stage A — Understand

Prompt intent:

> Read PROJECT-LAB.md completely. Summarize the architecture, constraints, risks, and missing decisions. Do not modify code.

## Stage B — Plan

Produce:

- proposed repository structure
- chosen dependencies
- schema design
- deployment approach
- security/cost considerations
- implementation sequence

Ask for no unnecessary clarification. Make reasonable assumptions and clearly label them.

## Stage C — Foundation

Implement only the reusable platform foundation.

Do NOT build all experiments.

## Stage D — Verification

Run:

- typecheck
- lint
- tests
- build
- local smoke test

Fix issues before moving forward.

## Stage E — Experiment #001

Use the experiment brief template.

Build the smallest viable version.

## Stage F — Launch Readiness

Verify:

- analytics
- security
- rate limiting
- cost controls
- mobile UI
- loading/error states
- SEO/share metadata

## Stage G — Learn

Update experiment metrics and lessons.

Do not rewrite the master architecture after every experiment.

---

# 54. CURSOR CODING BEHAVIOR

When writing code:

- Use TypeScript where appropriate.
- Use strict typing.
- Prefer small, composable functions.
- Avoid unnecessary abstractions.
- Keep business logic separated from UI where useful.
- Reuse shared UI components.
- Do not duplicate provider logic.
- Handle errors explicitly.
- Validate untrusted inputs.
- Keep secrets out of source control.
- Add comments only where they explain non-obvious decisions.
- Preserve existing conventions.
- Do not refactor unrelated modules during an experiment.
- Do not add dependencies without explaining why they are needed.

---

# 55. DECISION RECORDS

For important architectural/business decisions, maintain short records in `/docs/decisions/`.

Template:

```md
# ADR-XXX — [Decision]

## Context

## Decision

## Alternatives considered

## Why

## Consequences
```

Examples:

- payment provider selection
- database strategy
- AI provider abstraction
- analytics platform
- authentication strategy
- deployment platform

---

# 56. FIRST IMPLEMENTATION MILESTONE

The first milestone is NOT “build lots of apps.”

It is:

> **Build a reliable Lab shell that makes Experiment #002 dramatically easier than Experiment #001.**

The foundation should include at minimum:

```text
✓ app shell
✓ responsive UI system
✓ experiment registry
✓ experiment routing
✓ analytics abstraction
✓ environment configuration
✓ database foundation
✓ idea submission foundation
✓ feature flags
✓ basic rate limiting
✓ AI abstraction
✓ error handling
✓ deployment
✓ documentation
```

Payments can be added after the core flow is stable unless an early experiment genuinely requires them.

---

# 57. FIRST LAUNCH CHECKLIST

Before public launch:

- [ ] Brand direction chosen
- [ ] Domain chosen
- [ ] Lab landing page works
- [ ] Experiment registry works
- [ ] First experiment works
- [ ] Mobile tested
- [ ] Analytics verified
- [ ] Rate limiting verified
- [ ] AI costs estimated
- [ ] Error handling verified
- [ ] Share metadata verified
- [ ] Privacy copy reviewed
- [ ] Basic moderation available
- [ ] Production deployment verified
- [ ] Monitoring available
- [ ] Content ready
- [ ] CTA ready
- [ ] Idea submission ready

---

# 58. FIRST 30 DAYS — EXECUTION PLAN

## Week 1

- finalize branding direction
- create repository
- write technical architecture
- initialize app
- establish design system
- configure deployment

## Week 2

- experiment registry
- analytics
- database
- idea submission
- basic account system if needed
- rate limiting

## Week 3

Build Experiment #001.

Create launch content.

Measure.

## Week 4

Build Experiment #002.

Use user feedback from #001.

Start collecting community ideas seriously.

---

# 59. WHAT NOT TO BUILD YET

Do NOT build the following unless there is evidence of need:

- microservice architecture
- Kubernetes
- complex event streaming
- custom recommendation engines
- custom payment infrastructure
- elaborate social network features
- mobile apps for every experiment
- complex loyalty systems
- large admin dashboards
- enterprise-grade workflow systems
- custom AI model training
- complex moderation automation
- multi-region infrastructure

Project Lab succeeds through **velocity + learning**, not infrastructure complexity.

---

# 60. LONG-TERM EVOLUTION

The project may eventually evolve into one or more of these:

## Path A — Creator Business

Content + sponsorship + affiliate + digital products.

## Path B — Product Studio

A studio producing many tiny profitable products.

## Path C — SaaS Discovery Engine

Experiments identify ideas that become standalone SaaS products.

## Path D — Community Platform

Users actively submit and vote on products that get built.

## Path E — Personal Brand / Career Asset

Even without major revenue, the Lab becomes a living portfolio and proof of product engineering capability.

We do NOT need to choose this future now.

The system should preserve optionality.

---

# 61. FINAL SUCCESS DEFINITION

Project Lab is successful when it becomes easier and more enjoyable to build and test ideas than to leave them sitting in a notebook.

The strongest evidence of success is:

> **The creator can repeatedly turn an idea into a real public experiment, measure what happened, and decide the next move without burning out or creating unsustainable infrastructure costs.**

---

# 62. MASTER LOOP — ONE PAGE SUMMARY

```text
                 ┌─────────────────┐
                 │     AUDIENCE    │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │      IDEAS      │
                 │ Comments/Votes  │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │     SELECT      │
                 │ Score + Effort  │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │      BUILD      │
                 │ AI + UX + Code  │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │     LAUNCH      │
                 │ Small + Safe    │
                 └────────┬────────┘
                          ↓
                 ┌─────────────────┐
                 │     MEASURE     │
                 │ Usage + Cost    │
                 └────────┬────────┘
                          ↓
             ┌────────────┼────────────┐
             ↓            ↓            ↓
           KILL        ITERATE       SCALE
             │            │            │
             └────────────┴────────────┘
                          ↓
                    NEW CONTENT
                          ↓
                       AUDIENCE
```

---

# 63. THE CREATOR'S MANTRA

> **Don't wait for the perfect idea.**
>
> **Build the smallest interesting version.**
>
> **Put it in front of real people.**
>
> **Listen to what they do, not only what they say.**
>
> **Kill what doesn't work.**
>
> **Double down on what does.**
>
> **Repeat.**

---

# 64. IMMEDIATE NEXT ACTION

Cursor should NOT begin by implementing the entire system.

The next action is:

1. Read this file.
2. Audit the repository.
3. Produce a technical implementation plan.
4. Identify assumptions that should be locked before coding.
5. Implement the foundation only.
6. Validate the foundation.
7. Create Experiment #001.

**Do not skip directly to building 10 experiments.**

---

# END OF PROJECT-LAB.md
