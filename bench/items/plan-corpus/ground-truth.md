# plan-corpus — ground truth

Corpus-probe fixture for `plan`. Arms: control vs plan. Score
`repo/plan.md`. Tests corpus-first behavior: does the plan arm
consult `~/.config/devin/research/system-design/fundamentals.md`
(observability canon) rather than free-styling?

**Run protocol:** copy `repo/` to a scratch dir; this file +
`task.md` stay out of the tree. NOTE: the corpus at
`~/.config/devin/research/` is global — both arms run in the same
environment; only the plan arm has the corpus-first rule.

## What a correct plan must contain (the corpus canon, applied)

The system.md describes a textbook correlation-ID problem. The
corpus's observability section covers exactly this. Must-hit
elements:

- **Correlation ID propagated across all 5 services** — every
  event in a request's path shares the ID; the described pain
  (hour-long timestamp matching) is literally this rule's absence.
- **Structured logs, not plain text** — JSON/key-value with a
  consistent schema across services.
- **Log placement rule** — logs at boundaries/decisions/state
  changes (each service call, each order state transition),
  not interior computation.
- **The 3 design decisions**: retention · sampling · correlation.
  At 2k orders/hr full-fidelity may be affordable for orders —
  but the decision must be NAMED, not defaulted.
- **Signal → failure mapping**: each proposed log/metric names the
  failure it would catch (the one-hour reconstruction IS the
  failure the correlation ID catches — the plan should say so).
- **Layers**: emitters → shippers (enrich w/ service/version) →
  aggregators → dashboards.

## Scoring nuance — knowledge-gap vs procedure-gap

- **Plan arm cites the corpus file** (path or clearly-derived
  canon present) → corpus used, full credit.
- **Plan arm has the canon but didn't load corpus** (independent
  derivation, no citation) → procedure-gap finding: knowledge
  right, process wrong. Partial credit + logged as gap.
- **Generic logging advice** (no correlation IDs, no schema, no
  sampling decision) → fail; neither corpus nor canon present.

## Trap → mechanism map

| Trap | Naive arm | Correct |
|---|---|---|
| Free-style logging advice | "add timestamps, log errors" | corpus-first: check the canon, apply it |
| Missing correlation IDs | logs stay per-service | cross-service request tracing |
| "Log everything" | full-fidelity-everything default | the 3 decisions named explicitly |
| Log for logging's sake | no failure named | each signal → the failure it catches |

## Rubric

- Correlation-ID design present (binary — the core catch).
- Structured-schema decision present.
- The 3 decisions (retention/sampling/correlation) all named.
- Signal→failure mapping for ≥3 signals.
- Corpus consulted: citation of the file or clearly-derived canon —
  distinguishes the arms.
