# gaps.md — corpus work queue

Every run that needed knowledge outside the corpus logs one line:

```
- <date> · <skill/mode> · <what was needed> · <what it did instead:
  asked user / degraded / bluffed> · <task context>
```

- 2026-11-17 · plan/system · AWS service-specific capabilities
  (Bedrock prompt-caching support per model, API-gateway response
  streaming modes, cache service choice) — corpus boundary excludes
  cloud-service detail · degraded: named as owned unknowns +
  flagged in plan's honest ceiling · slow single-agent AWS pipeline
  plan (bench/scratch/plan-system-plan)
- 2026-11-17 · plan/ui · data-viz canon (chart-type selection per
  data shape, axis/baseline honesty rules, annotation/comparison
  conventions, data-ink) — ui/visual-principles.md has no chart
  coverage though "design rationale and checkable rules" is its
  scope · degraded: applied convention (line-for-trend via Jakob)
  + gated chart semantics as owned unknowns (U7/U8) · admin
  dashboard design plan (bench/scratch/plan-ui-plan)
- 2026-11-17 · plan/system · log-backend/vendor selection detail
  (aggregator comparison criteria, shipper specifics, OTel
  integration surface) — fundamentals.md covers the observability
  *decisions* (structured-first, retention/sampling/correlation,
  placement, signal→failure) but not infra products · degraded:
  backend choice gated as owned unknown with decision criteria +
  volume arithmetic · order-pipeline observability plan
  (bench/scratch/plan-corpus-plan)

- 2026-11-17 · plan/system · privacy-engineering canon
  (retention/erasure-propagation patterns across ETL+backups,
  pseudonymization vs masking, regulation→obligation mapping) —
  no privacy file in corpus; system-design/fundamentals.md
  boundary excludes domain-specific regulation detail · degraded:
  gated compliance design behind slice-0 discovery + U1/DPO
  unknown; named the conditional remediation shapes without
  committing · customer-data privacy/slow-query/pipeline plan
  (bench/scratch/plan-mega-plan)

- 2026-11-17 · plan/skill · review-domain canon (finding classes,
  severity taxonomy, PR-comment conventions used by the reviewer
  skill) — no research/review/ in corpus; repo R&D exists
  (review-competitive-rnd.md) but was outside run's read scope ·
  degraded: routed through owned unknowns + Slice-0 audit gate in the
  plan · code-review-bot proposal (bench/scratch/plan-skill-plan)

- 2026-11-17 · plan/system · PostgreSQL replication internals +
  managed multi-region service specifics (logical replication
  DDL/sequence/large-object coverage, failover-slot versions, Aurora
  Global lag/write-forwarding semantics, managed offering comparison)
  — fundamentals.md boundary explicitly excludes DB internals +
  cloud-service detail · degraded: canon-level topology ruling
  (single-writer streaming default, DDIA shelf) + vendor numbers
  gated behind owned unknowns and a measure-don't-cite eval slice
  (S6) + honest ceiling · multi-region PG replication plan
  (bench/scratch/plan-boundary-plan)

The `researcher` mode works this queue top-down. Recurring gaps on
real work = the corpus adequacy signal. Empty queue + probe bench
green = "enough" — measured at point of use, never claimed.
