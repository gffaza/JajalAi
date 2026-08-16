# ADR-005 — Empty experiment registry

## Context

Foundation must ship without Experiment #001 or fake catalog data.

## Decision

`experimentRegistry` is an empty `ExperimentDefinition[]`. Interactive experiment modules are added only after explicit approval.

## Consequences

Home and `/experiments` show empty states. `/experiments/[slug]` returns not-found until a real definition is registered.
