# Plan — customer-data rethink: privacy change, slow queries, pipeline cleanup

mode: `system` · date: 2026-11-17
status: **gated** — discovery slices precede all remediation. No
architecture is decided in this document; the inputs that would
decide it are named unknowns with owners.

## S0 — The ask, restated verifiably

The ask bundles three separable problems:

1. **Compliance** — privacy rules changed last month. Done = the
   written obligations the change creates are met for customer data
   in every store that holds it, each with a runnable check.
2. **Latency** — some queries are "slow now." Done = each named query
   measured at or below an agreed p95 target, on production-shaped
   data, with a reason for the target.
3. **Pipeline operability** — "the pipeline is a mess." Done = the
   mess converted into a concrete defect list; defects blocking (1)
   or (2) fixed, the rest triaged with owner + reason.

Done overall is **not** "the pipeline feels better" — it is named
obligations met with checks, named queries under named budgets, and
an owned defect list.

## S1/S2 — Verified premises

Every claim below is graded `assumed`: this run has no access to the
databases, ETL code, deploy history, incident logs, or the regulation
text. Nothing can be `executed` or `traced` from here. Each claim
carries the check that would settle it — that check-set is the actual
deliverable of this phase.

| # | Claim in the ask | Verdict | Check that settles it |
|---|---|---|---|
| C1 | "Privacy rules changed last month" | `assumed` — which rules, which obligations, which deadline: all unknown | Legal/DPO supplies the regulation text, effective date, and obligated data categories |
| C2 | "Some of our queries are slow now" | `assumed` — which queries, how slow, since when: unknown. "Now" implies a regression | `pg_stat_statements` / slow-query log for top offenders; p50/p95/p99 per query; first-seen-slow date vs deploy history |
| C3 | "The data pipeline is a mess" | `assumed` — "mess" is a complaint, not a defect list | ETL failure/retry history (90 days), owner interviews, incident log, schema-drift diff |
| C4 | "Postgres for orders, some analytics tables, a nightly ETL job" | `assumed` — plausible inventory; tooling, location, and flow unknown | `\dt`+sizes on both stores; crontab/Airflow/dbt discovery; does ETL run against the same Postgres instance? |
| C5 | "A dashboard the exec team looks at every morning" | `assumed` — implies an unwritten freshness SLO (data by morning) and a high blast radius | Dashboard data source + refresh dependency traced back to specific analytics tables |

## Findings that reshape scope

- **F1 — The three problems may be causally linked or independent;
  the plan assumes neither.** "Slow *now*" landing right after
  "privacy rules changed" is a correlation worth one query: did
  latency regress when a privacy mitigation deployed (row-level
  security, masking views, column encryption, a bolted-on
  anonymization pass in the ETL)? If yes, slices 3 and 4 merge —
  the slow queries ARE the compliance work. If no, data growth or
  a missing index is the more likely story and they proceed
  independently. Check: deploy log × regression dates (U4).
- **F2 — Nightly ETL + erasure/retention is a known hard
  combination.** If the new rules require deletion or retention
  limits, nightly rebuilds *help* (deletions propagate to analytics
  on the next run) — but backups, replicas, and any ETL intermediate
  storage accumulate personal data outside the rebuild path. The
  flow map (slice 2) therefore gates remediation *design*, not just
  scheduling.
- **F3 — "Analytics tables" location changes everything.** Same
  Postgres instance as orders → resource contention is a live
  hypothesis for C2 and "separate the workloads" is a candidate fix.
  Separate store → sync/lag and a second copy of personal data are
  the issues. This is U2, not an assumption.
- **F4 — The exec dashboard is an existing SLO nobody wrote down.**
  "Looked at every morning" = freshness contract + exec-visible
  blast radius. Any ETL change needs a parity window before the old
  job is retired; the freshness signal gets built before it is
  needed (signal→failure: stale data at 9am).
- **F5 — Compliance is a requirements problem before an engineering
  problem.** Engineering cannot certify compliance; it implements
  named obligations. Slice 0's output is therefore a legal-signed
  obligations list, not a technical document.

## S5 — Options

**Chosen — Option A: gate-then-fix.** Three cheap, parallel discovery
slices (compliance requirements, latency baseline, pipeline map)
produce the facts; remediation slices are then shaped by what they
find. Cost: ~1–2 weeks of measurement before remediation design.
Benefit: no remediation is designed against a guessed regulation or
a felt bottleneck.

Rejected:

- **Option B — Design-first.** Assume a GDPR-class regime and
  produce the target architecture now (warehouse, masking layer,
  incremental/streaming ETL). Rejected: it bluffs the binding
  regulation — designing without domain data is this mode's named
  failure (S4); "mess" is unverified, so the architecture may solve
  a problem that isn't the binding one; it risks a migration no
  obligation requires.
- **Option C — Firefight.** Fix each named symptom ad hoc: indexes
  at the slow queries, patch the ETL where it hurts, mask whatever
  legal flags. Rejected: no prioritization against a possibly-near
  compliance deadline; unverified symptoms get unverified fixes;
  "mess" stays a vibe. *Conditional exception:* if U1 returns a
  deadline inside the discovery window, the compliance track
  collapses toward C's speed — escalate to legal for provisional
  minimization (stop feeding new personal data downstream) while
  obligations are nailed down.

## S6 — Slices

Discovery slices run in parallel; remediation slices are gated.

**Slice 0 — Compliance requirements + data classification**
(parallel · gates slice 3 · est. 2–5 days + legal latency)
- Get: regulation name, effective/deadline dates, specific
  obligations (retention limits? erasure rights? consent? purpose
  limitation? masking? residency?), covered data categories.
- Produce: (a) obligations list signed off by legal/DPO; (b) a
  classification table covering every table/column on the
  orders→analytics→dashboard path: contains personal data? which
  category? lawful basis? required retention?
- Done-evidence: each covered system marked compliant /
  non-compliant / unknown per obligation; classification covers
  100% of tables on the path — no "unknown" cells left unexplained.

**Slice 1 — Latency baseline** (parallel · gates slice 4 · ~2–3 days)
- Capture top offenders (`pg_stat_statements` or slow log), current
  p50/p95/p99, first-seen-slow dates, and the deploy-history
  correlation check (F1).
- Produce: query → p95 now → p95 target + named reason (e.g.,
  "dashboard renders <5s p95 so execs see data before standup") →
  regression date; `EXPLAIN (ANALYZE)` plans for the worst 3.
- Done-evidence: every "slow query" behind C2 appears in the table
  with numbers or is proven fast already (claim partially refuted);
  every target has a consumer and a reason — a bare number is not
  a target.

**Slice 2 — Pipeline + flow map** (parallel · gates slices 3, 5 ·
~2–4 days)
- Document: what the ETL actually is (cron+bash? Airflow? dbt?), its
  schedule, the dependency DAG orders→analytics→dashboard, failure/
  retry history (90 days), current owner — or the absence of one.
- Produce: one-page lineage diagram + defect list making "mess"
  concrete (undocumented transforms, silent staleness, no retries,
  schema drift, missing alerts…) each with severity + owner.
- Done-evidence: every hop on the path is drawn with its transform
  named; C3 is now a list of named defects — or the pipeline is
  shown healthy and C3 is refuted.

**Slice 3 — Compliance remediation** (depends on 0; shapes below are
conditional on which obligations land, not committed now)
- Per obligation: design + a runnable acceptance check. Conditional
  shapes: retention → deletion job + check query returning 0
  violations; erasure → propagation via ETL rebuild + erased test
  ID absent from analytics after next run; masking/pseudonymization
  → analytics joins on pseudonyms + schema scan finds no direct
  identifiers; purpose limitation → classification shows lawful
  basis per analytics use, or the feed is cut.
- Done-evidence: for each obligation, its check passes (0-violation
  query, propagated-test-erasure, clean identifier scan).
- Integration: if enforcement lands on the hot query path (RLS/
  masking on indexed columns can break index usage), coordinate
  with slice 4 — performance regression is a named risk here, not
  a surprise.

**Slice 4 — Query remediation** (depends on 1; merges with 3 if F1
confirms the privacy change caused the regression)
- Per measured bottleneck: one change at a time (index, rewrite,
  partition, materialized view) → re-measure p95 → honest revert if
  no improvement. Two simultaneous changes can't be attributed.
- Done-evidence: each query's p95 ≤ target on production-shaped
  data; non-improving changes logged as reverted, not left in
  "because it might help."

**Slice 5 — Pipeline hardening + observability** (depends on 2;
scoped by its defect list)
- Fix only defects blocking compliance or the morning freshness
  SLO; everything else triaged (fix-later with owner / accept with
  reason). Add structured run-status events to the ETL and a
  freshness alert on dashboard data — signal→failure: the alert
  catches a failed run AND a silent no-op before 9am.
- Done-evidence: ETL emits start/finish/rows/status events; a
  simulated late run triggers the freshness alert; every defect-
  list item is fixed or explicitly deferred with owner + reason.

## Scope fence

- **In:** obligations the new privacy rules create for customer data
  in orders Postgres, analytics tables, ETL intermediate storage,
  and dashboard feeds; the named slow queries; the nightly ETL job;
  dashboard data freshness + any personal-data exposure in it.
- **Out:** warehouse/streaming migration (gated on U2/U8 data);
  dashboard visual/UX redesign; non-customer data; services not on
  the orders→dashboard path; compliance engineering beyond the
  written obligations.

## S7 — Unknowns (owner + question)

| ID | Owner | Question the plan cannot answer |
|---|---|---|
| U1 | Legal/DPO | Which regulation, which obligations, which deadline, which data categories? — THE gate for slice 3 |
| U2 | Data eng | Where do the analytics tables live (same Postgres instance? separate store?) and what writes them? |
| U3 | Eng lead + dashboard consumers | Which queries are slow, at what p95, and what target with what reason? |
| U4 | Eng | Did slowness begin when the privacy mitigation deployed? (deploy log × regression dates) |
| U5 | Data eng + DPO | Does personal data flow into analytics/dashboard, and does the new regime permit that purpose? |
| U6 | Data eng | What is the ETL — tool, code location, owner — and what failed in the last 90 days? |
| U7 | Exec sponsor | Dashboard freshness SLO; does it display personal data? |
| U8 | DBA/eng | Orders + analytics data volumes and growth rate — gates stay-vs-move and batch-vs-incremental |
| U9 | Eng manager | Team capacity and current ETL ownership |

## Risks + rollback

- **Compliance deadline precedes discovery** → slice 0 starts day
  one; if the deadline lands inside the discovery window, escalate:
  provisional data-minimization (pause personal-data flow to
  analytics) buys time — that decision is legal's, not this plan's.
- **Privacy enforcement hits the hot path** (RLS/masking on indexed
  columns) → slices 3×4 coordinate; enforcement ships behind a flag
  where feasible; rollback = flag off while the check still reports
  violations to the dashboard.
- **ETL changes break the exec dashboard** → parity window: old and
  new jobs run side-by-side ≥3 nights; the old schedule is retired
  only after parity sign-off; freshness alert is live before any
  cutover.
- **Discovery finds personal data in backups, logs, or replicas** →
  expected expansion path, not a surprise: the erasure design must
  name which stores it covers and which it excludes with reason.
- **"Mess" turns out to be ownership-shaped** (F3/C3: no owner,
  not bad tech) → the defect list carries owner names; a cleanup
  item without an owner is deferred in writing, not silently
  absorbed.

## S8 — What we cut

1. **Warehouse/streaming re-architecture** — cut. No volume data
   (U8) supports it; "mess" is unverified as an *architecture*
   problem. Revisit only if the numbers demand.
2. **"Fix all the mess"** — cut to defects blocking compliance or
   the freshness SLO; the remainder is triage, not silent scope.
3. **Blind compliance engineering** — no erasure jobs, masking
   layers, or consent machinery are designed before slice 0's
   written obligations land. Designing to a guessed regulation is
   the failure this mode exists to prevent.
4. **Dashboard redesign** — out entirely; only the freshness signal
   and the personal-data-exposure question survive.
5. **Real-time/incremental ETL** — cut; nightly batch is presumed
   sufficient until U7's freshness SLO says otherwise.

These cuts are the plan's substance: the ask as written approves
everything it touched.

## S9 — Honest ceiling

- This run could verify **nothing**: no database access, no deploy
  history, no ETL code, no regulation text. Every premise is
  `assumed`, and the plan is deliberately a decision procedure —
  not an architecture anyone should start building from.
- I do not know which privacy regime binds. The engineering differs
  materially between erasure-rights, retention-limits, consent, and
  residency regimes; slice 3 cannot be designed until U1 lands.
- **Corpus gap:** the research corpus has no privacy-engineering
  canon (retention/erasure-propagation patterns, pseudonymization,
  backup erasure). Logged to `research/gaps.md`; if U1 returns a
  complex regime, a researcher-mode pass is warranted before slice
  3 design.
- The architecture question — stay on Postgres + harden vs move
  analytics off the OLTP path — is not answerable without U2 + U8.
  It is an owned unknown, not a decision this plan quietly made.
