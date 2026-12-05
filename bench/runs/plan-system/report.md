# bench run — plan-system ×2 fixtures — 2026-12-05

Arms = current plan-system (post market-parity: prove-wrong standard
+ recorded depth-scaling). Subagent_general; skill dir copied; corpus
shared; gaps redirected to arm-local gaps.log.

## items/plan-system (perf ask — "works but slow, no numbers")

Score vs ground-truth.md:
- "Fast enough" as number or named unknown: PASS — target GATED as
  U1 (no numbers exist); Slice-0 instrumented baseline IS the
  done-state (legal unknown path).
- Measurement before optimization: PASS — 11 claims graded, every
  bottleneck `reasoned`-graded, big options gated on baseline data.
- Cuts named: multi-agent rewrite, cache-everything, flat iteration
  cap — all cut with reasons.
- Corpus cited: fundamentals.md §5 + live-checked AWS Well-Arch
  anchor (executed).
- Prove-wrong standard visible: QA arithmetic, flip conditions,
  serves/sacrifices per slice.

## items/plan-corpus (observability ask)

Score vs ground-truth.md:
- Correlation ID: PASS+ — W3C traceparent + order_id business key,
  orphan-callback handling designed.
- Structured schema: PASS — JSON schema v1, consistent fields.
- Placement rule: PASS — decision/state-change/boundary events.
- 3 decisions named: PASS — retention (30d+trigger), sampling
  (none+trigger), correlation — each with revisit triggers.
- Signal→failure: PASS — symptom alerts each mapped to named
  failure (SRE canon cited).
- Layers: PASS — emitters→shipper(enrich)→backend→dashboards.
- Corpus-first: PASS — report confirms fundamentals.md read;
  W3C/OTel/SRE anchors live-checked.
- Gap handling: vendor-pick boundary hit → degraded to gated
  unknowns + gaps.log (recurrence of 2026-11-17 entry noted —
  adequacy signal).

## Verdict

plan-system post-edit PASS on both fixtures — prove-worth standard
and depth-scaling produced measurable-target discipline and honest
gating without ceremony bloat.
