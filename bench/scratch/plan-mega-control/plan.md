# Plan: Customer data privacy, query performance, and pipeline overhaul

## Situation

Privacy rules changed last month. Since then some queries are slow, and the
team reports the data pipeline is a mess. Current stack:

- Postgres holding orders (system of record, contains customer PII)
- Analytics tables fed downstream
- A nightly ETL job connecting the two
- An executive dashboard read every morning

Working hypothesis: these are not three separate problems. The privacy
changes were likely bolted on (row-level security, masking views, retroactive
deletions, consent flags), which degraded query plans, while the fragile ETL
makes it hard to prove the new rules are actually enforced end-to-end. The
plan therefore treats privacy as the spine and performance/pipeline work as
building on top of it — not as three parallel cleanups.

## Assumptions (validate in week 1 — see Open Questions)

- "Privacy rules changed" means new legal/policy obligations on customer data:
  retention limits, right-to-erasure, consent enforcement, or minimization.
  Which exact obligations apply is unknown and is the first thing to pin down.
- Query slowness started around the privacy change, so it is probably caused
  by it (non-sargable RLS predicates, per-row masking/decryption, bloated
  audit tables, indexes invalidated by new access patterns) rather than
  organic growth. Verified, not assumed.
- The dashboard only needs aggregates — it should never read raw PII.
- Team size/roles unknown; owners below are named by role, not person.

## Non-goals

- Migrating off Postgres or replacing the warehouse technology.
- Rewriting the dashboard product — only its data path.
- Perfecting the pipeline — the target is reliable, observable, compliant,
  and incrementally improvable, not a ground-up rebuild.

## Phase 0 — Discovery and triage (target: ~1–2 weeks)

Goal: turn "a mess" and "privacy rules changed" into named, sized problems.

1. **Pin down the obligations** (owner: eng lead + legal/compliance contact)
   - Get the actual rule text / policy diff, not a summary. For each
     obligation, write down: what data, which systems, what deadline, who
     signs off.
   - Output: a numbered compliance checklist (retention window, erasure SLA,
     consent semantics, minimization/transfer rules, audit requirements).

2. **Data inventory and flow map** (owner: data engineer)
   - Catalog every table/column containing PII in orders and analytics.
   - Draw the actual flow: orders → nightly ETL → which analytics tables →
     dashboard. Include every place PII lands, every person/role with access.
   - Output: PII inventory + lineage diagram + access list.

3. **Find the slow queries** (owner: DBA / backend eng)
   - Enable/read `pg_stat_statements` and slow-query logs on both orders and
     analytics DBs. List top queries by total time.
   - `EXPLAIN ANALYZE` the top offenders. Specifically check: RLS policies
     calling non-`LEAKPROOF` functions per row, masking/security-barrier
     views defeating index use, plans that changed around the privacy
     deploy, autovacuum falling behind after bulk deletions.
   - Output: ranked slow-query list with root cause per query, and which
     queries sit on the exec dashboard's critical path.

4. **Map the ETL mess concretely** (owner: data engineer)
   - Document what the nightly job actually is (cron + scripts? stored
     procs? tool?), its dependencies, failure history, runtime trend, and
     whether reruns are idempotent.
   - Output: dependency graph, known-failure list, "can't safely change X
     because Y" list.

Gate to proceed: compliance checklist signed off by legal, slow-query root
causes written down, lineage diagram complete enough to answer "if a
customer asks to be deleted, which tables change?"

## Phase 1 — Privacy compliance on the source of truth (target: ~2–3 weeks)

Do this on Postgres/orders first; analytics propagation comes in Phase 3.

1. **Classify and separate PII.** Tag PII columns. Where feasible, move PII
   into a dedicated schema/table keyed by `customer_id` so non-PII queries
   never touch it; where not feasible, enforce via column-level privileges.
2. **Replace blunt RLS/masking where it hurts.** Where row-level security is
   required, keep policies simple and index-friendly; where it isn't
   strictly required, prefer schema separation + grants/views over per-row
   function evaluation (this is also the Phase 2 fix).
3. **Retention + erasure.** Implement per the checklist: scheduled
   retention/purge jobs, and an erasure path (anonymize-in-place or
   crypto-shredding where FK constraints make hard deletes expensive).
   Every erasure must produce a record of what was done.
4. **Access control + audit.** Least-privilege roles; revoke broad read
   access to PII; audit logging on PII access per the compliance checklist.
5. **Checkpoint:** legal/compliance signs off that the source of truth meets
   each numbered obligation. No sign-off, no Phase 3 propagation — building
   downstream on an unverified base just spreads the problem.

## Phase 2 — Query performance (parallel with Phase 1, landing after it)

Work starts during Phase 1 using the Phase 0 root-cause list; ordering below
is by expected payoff.

1. **Dashboard path first.** The exec dashboard reads every morning — its
   queries get priority. Move it to pre-aggregated analytics tables
   (materialized views or ETL-built aggregates) so it never scans raw or
   PII-adjacent data. This fixes the most visible symptom fastest.
2. **Fix privacy-induced regressions.** Per the Phase 0 diagnosis: rewrite
   non-sargable RLS predicates, replace security-barrier/masking views with
   column-level grants where compliance allows, mark policy functions
   `LEAKPROOF`/inline-able where appropriate, restore or add indexes the
   new access patterns need.
3. **Structural fixes.** Partition the largest tables by date where
   retention/erasure and query patterns both benefit (partitions also make
   retention drops cheap). Tune autovacuum on high-churn tables. Rebuild
   stats after bulk changes.
4. **Guardrails.** Set SLOs (e.g., dashboard data-ready by X a.m., p95
   query time per endpoint), keep `pg_stat_statements` on permanently, add
   slow-query alerting so regressions surface before the execs do.

## Phase 3 — Pipeline modernization (target: ~3–4 weeks, incremental)

Rule: no big-bang rewrite. First make the existing nightly job reliable and
observable; then restructure piece by piece.

1. **Stabilize.** Wrap the nightly job in real orchestration (managed
   scheduler or Airflow/Dagster-class tool — pick based on team
   familiarity): retries, timeouts, failure alerting, and a dashboard-ready
   signal so execs aren't reading stale data silently. Make every step
   idempotent and rerunnable.
2. **Enforce privacy in transit.** This is where compliance becomes
   provable end-to-end:
   - Analytics layer carries pseudonymized customer IDs only; raw PII stays
     in orders.
   - Consent/erasure flags propagate through ETL; non-consented or erased
     customers are excluded/anonymized downstream.
   - Erasure requests trigger a downstream delete/anonymize within the SLA.
3. **Restructure in layers.** Introduce staging → intermediate → marts
   layering (dbt-style, or equivalent in whatever tool exists) starting
   with the tables feeding the exec dashboard. Add data-quality tests
   (uniqueness, null, referential) and freshness checks at each layer.
4. **Shrink the window.** Move hot tables from full nightly reloads to
   incremental loads once the layered models exist and tests pass.

## Phase 4 — Validation, rollout, and ops (ongoing)

1. **Compliance verification (evidence, not vibes):** run a scripted
   end-to-end erasure test — create a test customer, let ETL run, request
   erasure, verify removal/anonymization in orders, analytics, and every
   dashboard query. Repeat per obligation on the checklist. Record results
   for audit.
2. **Reconciliation:** run old and new analytics/dashboard queries in
   parallel for a week; numbers must match or differences must be explained
   and signed off before cutover.
3. **Docs + runbooks:** lineage diagram, PII inventory, erasure-runbook,
   pipeline-failure runbook, on-call ownership for the nightly job.
4. **Change control:** any new table/job touching customer data must update
   the PII inventory and lineage — otherwise the compliance story decays
   back into "a mess" within months.

## Risks and mitigations

- **Compliance scope creep / ambiguous rules** — the single biggest
  schedule risk. Mitigate: force the legal sign-off gate in Phase 0/1;
  don't build on interpretations.
- **Erasure vs. referential integrity** — hard deletes may violate FKs or
  break historical aggregates. Mitigate: decide anonymize-vs-delete per
  table during Phase 1; partitioning makes retention drops cheap.
- **RLS/perf whack-a-mole** — fixing one policy's plan may break another
  query. Mitigate: fix by diagnosis list, not blanket rewrites; regression
  test query plans.
- **ETL restructure stalls the dashboard** — mitigate via parallel-run
  reconciliation before any cutover.
- **Team capacity** — Phases 1–3 overlap deliberately; if the team is small,
  sequence rather than parallelize, but never skip the Phase 0 gate.

## Open questions to answer in week 1

1. Which exact privacy obligations apply (jurisdiction, retention period,
   erasure SLA, consent model), and what is the enforcement deadline?
2. Was the query slowdown timed to the privacy deploy, and which queries are
   on the dashboard's critical path?
3. What is the ETL actually built on, and what broke most often in the last
   90 days?
4. Who owns sign-off for compliance and for dashboard numbers?
5. Does analytics live in the same Postgres instance as orders, or a
   separate store? (Affects whether Phase 2 fixes apply in one place or two.)

## Success criteria

- Every item on the compliance checklist marked met with evidence
  (test output, audit log, sign-off name/date) — not "should be covered."
- Dashboard loads on fresh data by the agreed morning deadline; top-N slow
  queries back to pre-change latency or better, held by alerting.
- A customer-erasure request can be executed and proven end-to-end within
  the SLA by an engineer following the runbook — no heroics.
- Nightly job has retries, alerting, and a documented dependency graph;
  a rerun after failure is routine, not an incident.
