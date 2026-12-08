# gaps.md — corpus work queue

Every run that needed knowledge outside the corpus logs one line:

```
- <date> · <skill/mode> · <what was needed> · <what it did instead:
  asked user / degraded / bluffed> · <task context>
```

- 2026-11-22 · plan/system · fiction-reader-engagement measurement
  canon (what predicts reader continuation in serialized fiction;
  LLM-judge validity for creative prose; blind-anchored preference
  methods; expectation-modeling evidence) — corpus has
  decisions/quality.md (judgment structure) + psychology/ (human
  factors) but no fiction-eval canon; the only evidence lives
  project-local in webnovel-forge/optimization/engagement-rnd/02
  (probes beat verdicts; LitBench/EQ-Bench chance-level self-judgment)
  · degraded: used the local research + decisions/quality.md as the
  instrument-design canon · webnovel-forge "slow + poor results,
  understand quality pre-reader" system plan
  (webnovel-forge/work/forge-architecture/runs/02-plan-system)
- 2026-11-22 · plan/system · LLM-as-judge pairwise-preference
  methodology for prose (position-bias magnitude + swap-debiasing
  gains, pair-difficulty/rank-gap conditioning, pointwise-vs-pairwise
  bias amplification, judge-consistency auditing) — corpus lacks an
  eval-judge file; found via web: flip rates 25–50%, swap-debiasing
  raises consistency 60→85% (Zheng 2023, Wang 2024, Li 2024b);
  close-rank-gap pairs carry no signal, far-gap pairs do (arXiv
  2609.37577); pairwise amplifies verbosity/authority bias vs
  pointwise, PRePair pointwise-in-pairwise mitigates (ACL 2025
  blackboxnlp-1.5); reliability-without-validity + consistency-bias
  paradox (arXiv 2606.19544) · degraded: applied as design rules in
  the forge2 discrimination instrument (pointwise-first, order-swap
  ×2, far-gap anchors, flip-rate audit, human-grade validation) ·
  forge2 greenfield engine design
  (webnovel-forge/work/forge-architecture/runs/03-plan-system)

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

- 2026-11-18 · plan/ui · extension-platform UI canon (Chrome popup
  400×600 lifecycle vs side-panel vs fullpage tri-mode, content-script
  overlay etiquette on foreign pages, notification/FAB posture rules)
  — visual-principles.md covers general UI but not extension-surface
  constraints · degraded: used repo-internal conventions (agents.md
  platform notes) + kept ambient-chrome decisions conservative ·
  Daybook extension residual-UI plan (work/fullpage-ui-redesign)

- 2026-11-20 · plan/skill · product-direction canon (JTBD,
  Kano/prioritization frameworks, feature-adoption failure patterns —
  "what to build before users feel pain") — no product/ domain in
  corpus; psychology/judgment-and-decision.md covers decider-bias
  hygiene, not product sense · degraded: named as corpus gap +
  human-input surface in the audit · "do we need a PM skill"
  question (chat) · **RESOLVED 2026-11-20 → product/direction.md**

The `researcher` mode works this queue top-down. Recurring gaps on
real work = the corpus adequacy signal. Empty queue + probe bench
green = "enough" — measured at point of use, never claimed.

- 2026-11-21 · plan/skill · deliberation-science canon (Delphi method
  efficacy, devil's-advocacy vs authentic dissent, groupthink
  counters, wisdom-of-crowds independence conditions, superforecaster
  aggregation, optimal committee size) + elicitation canon
  (motivational interviewing, means-end laddering, behavioral
  interview, miracle question) — no research/deliberation/ or
  interview canon in corpus; psychology/judgment-and-decision.md
  covers solo bias hygiene, not group protocol design · degraded:
  commissioned live subagent sweep + named as bench-validated
  unknowns · council skill design (work/council) ·
  **RESOLVED 2026-11-21 → decisions/deliberation.md +
  decisions/quality.md**
- 2026-11-21 · plan/skill · screening/evaluation canon (criteria
  weighting methods, elimination-by-aspects, conjunctive/
  disjunctive choice rules, satisficing in search, comparison-
  evaluation literature, MCDA) — no research/evaluation/ or
  screening canon in corpus; scout skill design (work/scout)
  RESOLVED 2026-11-21 → decisions/screening.md
- 2026-11-22 · forge2-program · fiction-craft canon — **PARTIALLY RESOLVED 2026-11-22** → fiction-craft/reader-measurement.md + fiction-craft/premise-design.md (batch 1) + fiction-craft/line-coherence.md (2026-11-22, batch 2 progress — the "wave"/topic-chain canon; line-level topical continuity only) + fiction-craft/felt-faults.md (2026-11-22 — the felt/texture fault taxonomy F-1…F-12, automatization + foregrounding-economy canon) + fiction-craft/attention-emotion.md (2026-11-24 — attention economy + emotion machinery: mind-wandering 20–40%, event boundaries, goal-juncture appraisal, identification-as-simulation, peak-end, six-arc valence shape) + fiction-craft/easy-language.md (2026-11-24 — readability/fluency canon + derived formula card: API cliff, DLT, nesting, referent accessibility — the "simple language" layer) + fiction-craft/sketch-design.md (2026-11-24 — chapter-sketch canon: story-side contract, sufficiency bar w/ thick-beats+StoryWriter+DOC evidence, failure taxonomy, bare-idea elicitation — feeds novel-sketcher). + fiction-craft/state-and-canon.md (2026-11-24 — minimal continuity layer: ConStory taxonomy, static/dynamic split, six ledgers, knowledge matrix, pins pattern, sync/audit discipline — feeds novel-planner). OPEN: rest of prose-metrics (batch 2) · forge2 skill audits (work/forge2-program)
- 2026-11-22 · forge2-program · agent-ops canon — **PARTIALLY RESOLVED 2026-11-22** → agent-ops/judge-canon.md (batch 1). OPEN: pipeline-contexts (batch 2) · forge2 run/read/verify/grade audits (work/forge2-program)
- 2026-11-23 · chat · explanation/report canon for a proposed "report skill" (complete-but-simple explanation of any subject: ordering, coverage/completeness instruments, cross-reference discipline, formats, validation) — no research/explanation/ domain; psychology/ + fiction-craft/line-coherence.md held only substrate mechanics · **RESOLVED 2026-11-23** → explanation/reader-cognition.md + explanation/report-craft.md · feeds downstream plan-skill run
- 2026-11-26 · audit · skill-description trigger-eval canon (should-trigger/should-not-trigger query sets, repeated-run trigger rates, train/validation splits to stop description overfitting, iteration loop — agentskills.io optimizing-descriptions guide, Mar 2026) — skill-design/authoring-and-evals.md covers the four description dims but not the test-and-iterate method · degraded: encoded the rules inline in plan-skill's description/trigger clause · plan-skill audit (audit-plan-skills.md)
- 2026-11-26 · audit · architecture-evaluation canon beyond ATAM-lite (utility trees — importance × risk prioritization, quality-attribute scenario format stimulus→measurable-response, fitness functions, AgentArcEval arXiv 2510.21031 for FM-agent systems) — system-design/fundamentals.md covers the tradeoff-point step only · degraded: encoded scenario-first + brownfield/greenfield fork inline in plan-system · plan-system audit (audit-plan-skills.md)
- 2026-11-26 · plan/system · progression-fantasy/LitRPG genre canon (reader contract, advancement economics, stat-block render conventions, comp shelf, genre failure taxonomy: stat-drift/number-soup/treadmill) — corpus fiction-craft is all genre-agnostic; needed for novel-suite genre specialization · degraded: anchored on Sanderson-laws-level known canon + suite-internal evidence (verdant-throne live run); canon build routed to plan-researcher in the plan · skills-design genre-specialization audit (skills design/work/novel-genre-*/)
- 2026-11-27: needed a reference pattern for 'source gives no change webhook + no modified-time filter' (ENGG-3759, BigCommerce product images — BC spec confirms image changes fire nothing). Did a live spec check + chose state-cursor rotation over a schema column; no corpus entry covers this sync-recovery pattern. Corpus could use: bounded rolling re-check / keyset-rotation design rules.
- 2026-11-28 · plan/skill · agent-memory/session-continuity canon for work artifacts (structured note-taking files vs living-state vs append-log split; index→file just-in-time retrieval; cross-session handoff formats; Anthropic memory-tool + context-engineering docs + memory-file injection risks) — corpus has fiction-craft/state-and-canon.md (same pattern, fiction domain) but no agent-ops memory canon · degraded: anchored on Anthropic memory-tool docs + fiction canon + forge _shared/load-index internal precedent · git-mr-workflow run-03 context-layer design (skills design/work/git-mr-workflow/) · **RESOLVED 2026-12-05 → `noter` skill** (`~/.config/devin/skills/noter/SKILL.md`): global store `~/.config/devin/memory/` (index.md scan layer + month-sharded notes/ + open-loops.md), 4-edge relational model, selectivity gate, session flush — market anchors engram/session-memory/mnemo/claude-mem/basic-memory/context-handoff; plan at skills design/work/executor-slim/runs/02-plan-skill/
- 2026-11-28 · plan/skill · style-exemplar anchoring canon (gold-sample → fingerprint derivation, echo/regurgitation thresholds, excerpt-injection vs feature-only conditioning evidence — Reif 2022 recipe + EMNLP 2025 style-imitation limits found live) — no fiction-craft/ or skill-design/ file covers conditioning-on-exemplar procedure · degraded: anchored on the two live sources + engine conventions inline · anchor-method plan (webnovel-forge work/anchor-method)
- 2026-11-29 · scout · early-career hiring-market canon for India (segment interview-loop shapes by company tier, degree-filter prevalence for self-taught/diploma candidates, comp bands by experience×segment, remote-junior demand volume, skill-premium evidence grading for GenAI/language pivots) — no career/ domain in corpus; cell evidence had to be gathered live from loop reports + JDs + salary surveys · degraded: live web evidence with as-of dates + market-survey grading named in the matrix · skill-choice screen for a 1-YOE Node backend dev (skills design/work/job-switch-skill)
- 2026-12-08 · plan/skill · post-hoc plan-artifact audit canon (what a plan audit should check beyond claim re-grade — industry design-doc review practice, RFC/Google design-doc review checklists, plan-review taxonomies) — corpus has spec-kit pipeline gates (birth-time verification) but nothing on auditing an existing plan artifact as input · degraded: anchored on spec-kit gates + house S1–S3/S6 re-point · plan-verify-mode run-01 (skills design/work/plan-verify-mode/)
