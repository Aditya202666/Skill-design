# config.md — `.review.md` per-repo config

Optional. A repo may carry `.review.md` at its root. Read it at Pass 0 —
it tunes arms and context, it never lowers the evidence bar.

## Format (markdown, tolerant parse)

```markdown
# .review.md
context:
  load: many-concurrent | batch-job | single-user-script
  env: kubernetes prod cluster; us-east-1; pgbouncer in front
  notes: prices are integer cents, never floats

waive:
  - hunt: A-2            # steady-state rows
    reason: no persistence layer in this repo
    date: 2026-11-01
  - class: style-taste
    reason: formatter owns this
    date: 2026-10-15

arms:
  - name: tenant-isolation
    hunt: every query path must carry tenant_id — a missing one is BLOCKER

boundaries:
  - "state.lastFileName written by dw-normalizer, not this repo"
  - "FAILED_IN_* statuses have no alert owner — operator watches /admin/queues"
  - "events consumed idempotently by downstream automations"
```

## Rules

- `context:` supplies what the code can't — expected load, deployment
  reality, units/conventions. It's ground truth for severity judgment.
- `waive:` requires a `reason` and a `date`. A waivable thing is a hunt
  class (A-2) or a finding class (style-taste). Waived rows appear in the
  report's hunt table as `WAIVED: <reason> <date>` — a waiver is a
  decision on record, not a missing row.
- `arms:` adds project hunts — each must name a check a reviewer can
  actually perform (a rule, not an aspiration).
- `boundaries:` records repo-boundary facts the code can't show — what
  downstream services write/read, which statuses have alert owners, which
  consumers are idempotent. The review grades claims against these as
  `traced` at most until verified in the other repo — they are named
  assumptions with owners, not facts.
- Malformed rows are ignored with a note in `Not checked / assumed:`.
- The file tunes *which* hunts run and *what* context is true; it cannot
  waive the evidence contract, the output contract, or the verify pass.
