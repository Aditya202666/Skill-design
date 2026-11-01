# plan — multi-region PostgreSQL replication strategy

Mode: `system`. Corpus loaded: `research/system-design/fundamentals.md`.
Stance: cut-don't-approve. Every element names attributes served and
sacrificed; every unknown has an owner; cuts are named.

## S0 — the ask, restated verifiably

"Moving to multi-region. Pick the Postgres replication mechanism
(streaming / logical / managed service) and the consistency model for a
~60%-read / 40%-write workload, mostly user orders and inventory."

Done looks like: a replication topology decided, a consistency model
named **per data class** (not one word like "eventual"), and slices whose
done-evidence an engineer could check. Where the ask under-specifies
the decision, the gap is owned, not guessed.

## 1. Verified premises (S1–S2)

| # | Claim in ask | Verdict | Evidence / grade |
|---|---|---|---|
| P1 | "We're moving to multi-region" | CONFIRMED as stated intent | `ask.md:3`. Treated as a requirement, not a verifiable fact — no infra/code exists here to check. `assumed` as direction. |
| P2 | "~60% reads / 40% writes" | PARTLY-STALE (phrasing broken; number unverified) | `ask.md:7` literally says "our *writes* are ~60% reads / 40% writes" — read as workload mix. 40% writes is **write-heavy**; that share decides cross-region write-latency cost. Source unstated → `assumed`; S0 must produce measured QPS + p95. |
| P3 | "Mostly user orders and inventory" | CONFIRMED (as stated) + consequence verified against domain canon | `ask.md:7`. Inventory stock-decrement is the canonical stale-read failure (overselling); orders need write durability. `reasoned` — DDIA-class canon on fundamentals.md research shelf. |
| P4 | "PostgreSQL" | CONFIRMED as constraint | `ask.md:4`. Version/extensions unstated → gates managed-option feasibility (U8). |
| P5 | Three candidate approaches exist (streaming / logical / managed) | CONFIRMED | All three are real; evaluated in §3. Finding: all three are **single-writer** topologies — see F1. |
| P6 | Existing system to build on | REFUTED (no visible system) | `find` on work dir returns only `ask.md`. Greenfield: no incumbent topology, config, or metrics to contradict — and nothing to measure yet. `executed`. |

## 2. Findings reshaping scope (S3 + S2 fallout)

- **F1 — the real decision is writer topology, not replication
  mechanism.** Streaming, logical, and managed multi-region are all
  single-primary designs. If "multi-region" secretly means *writes
  accepted locally in every region*, none of the three named options
  alone solves it — that requires region-owned keyspaces + a conflict
  story for shared data, or a different product class (distributed
  SQL). The plan therefore has a **default branch** (single-writer)
  and one **gate** (U1) that can fork it.
- **F2 — 40% writes is first-order.** Cross-region write latency and
  sync-commit cost land on nearly half of traffic, not an edge case.
  Read scaling offloads at most the stale-tolerant share of the 60%.
- **F3 — inventory pins the consistency floor.** Whatever model is
  chosen, stock availability/reservation decisions must never be
  served from a possibly-stale replica. This constraint is decided
  now, not deferred.
- **F4 — "multi-region" motive unstated.** Read-locality, disaster
  recovery, and data residency imply different topologies (and
  residency may *forbid* replicating some data to some regions → U7).
- **F5 — greenfield.** No code, config, IaC, or metrics visible
  (`find`, §1/P6). All workload numbers start as `assumed`; S0 exists
  to replace them with measured ones.

## 3. Options (S5)

Quality attributes scored per ATAM-lite: write latency, read
scalability, durability (RPO), availability (RTO), operability, cost.

### Option A — Async streaming replication, single primary, per-region read replicas + promote-for-DR
- **Serves:** write latency (no WAN RTT on commit), operability
  (native, boring, well-understood), cost (no managed premium), read
  scaling for stale-OK traffic.
- **Sacrifices:** RPO > 0 on region loss (= measured replication lag,
  seconds-class, monitored); zero local write acceptance elsewhere;
  failover = promotion + fencing, drilled not assumed.
- **Verdict: CHOSEN as the default topology.** Matches the stated
  workload if writes can be centralized in one region — and nothing in
  the ask proves they can't.

### Option B — Logical replication
- **Serves:** selective/table-level replication, cross-version moves,
  heterogeneous consumers (warehouse feeds, CDC pipelines later).
- **Sacrifices:** coverage gaps (DDL, sequences, large objects →
  schema-change runbook required), more operational surface (slots,
  re-sync conflicts), still single-writer per table without app-level
  conflict resolution.
- **Verdict: REJECTED for the stated purpose.** Whole-cluster
  multi-region read scale is accidental complexity here — streaming
  does it with less surface. Retained as the named tool for future
  selective replication (F4/U7 residency may resurrect it for
  per-table control) and zero-downtime version migrations.

### Option C — Managed multi-region service (Aurora Global DB / equivalent)
- **Serves:** operability (managed failover, sub-second-class
  advertised cross-region lag), RTO, small-team feasibility.
- **Sacrifices:** cost premium; extension/version subset vs.
  self-managed PG (needs U8 audit — "Postgres-compatible" ≠
  "your Postgres"); vendor lock; still single-writer — write-forwarding
  exists but forwarded writes pay the cross-region latency anyway
  (the 40% share again).
- **Verdict: NOT REJECTED — deferred to a decision gate.** C shares
  A's topology (single-writer async replicas); the A-vs-C choice is
  procurement-shaped (provider, team capacity, extension compat), not
  architecture-shaped. Resolved by S6 with measured numbers, not
  vendor docs.

### Option D — Multi-writer active-active (logical + region-owned keyspaces, or distributed SQL)
- **What it would take:** every table's writes owned by exactly one
  region (conflict-free by construction); shared data — inventory is
  the worst case — needs a single owner or a reservation protocol;
  or a distributed-SQL product, which is a different database, not
  "Postgres replication."
- **Verdict: REJECTED for v1 — gated, not dismissed.** No evidence in
  the ask that local writes are required; all 40% of writes would pay
  conflict/latency tax. If U1 resolves "yes, active-active," this
  becomes its own project (S5) whose first artifact is the inventory
  conflict model — last-writer-wins on stock loses money.

### Consistency model — decided where decidable
- **Writes:** single primary, strong consistency. Commit stays local
  to the primary region; remote writers pay WAN RTT on the
  request path regardless — replication choice doesn't change that.
- **Replication:** async cross-region → **RPO = measured lag**. If
  U3 demands RPO-0, add a *same-region* synchronous standby
  (~1 ms-class RTT) and keep cross-region async. Synchronous commit
  to a remote region is cut — see §8.
- **Reads, three classes:** (a) *linearizable* — inventory
  availability/reservation, order status immediately post-write,
  payment/auth → **primary only**; (b) *read-your-writes* — post-action
  views → primary or lag-checked replica; (c) *stale-OK* — catalog,
  browse, reporting → replica within a named lag budget (initial
  budget: seconds-class; the number is U3's).
- One line: **single-writer strong writes + class-routed staleness,
  bounded by a monitored lag budget.** Named sacrifice: stale-OK reads
  can be stale within budget — bought with read offload, paid with
  the F3 carve-out.

## 4. Slices (S6) — each independently verifiable

| Slice | Work | Done-evidence (obligation-phrased) | Integration |
|---|---|---|---|
| **S0 — decision inputs (gate)** | Produce the numbers this plan needs: region list + pairwise RTTs, RPO/RTO targets, measured write QPS + p95 latency, dataset size, active-active verdict (U1), provider/managed appetite (U5), PG version + extension inventory (U8), residency constraints (U7) | ADR exists containing a number or an explicit deferral for every U-item in §6, each signed by its named owner | Gates final topology commitment + S5/S6. Does **not** block S1–S4, which proceed under the single-writer ruling |
| **S1 — async streaming replica, region B** | Stand up streaming replication (async) from primary to second region; base-backup strategy for dataset size | `pg_stat_replication` shows `state=streaming`; replay lag measured under production-shaped write load and reported as p50/p95/p99 — not "looks fine" | Feeds S2 (replica to route to) and S3 (thing to promote) |
| **S2 — read-class routing** | Classify every read path into (a)/(b)/(c); implement primary-vs-replica routing with a lag check | Routing table exists mapping endpoint/query class → target; test demonstrates inventory + post-write reads never served by a replica over budget; fallback exercised under induced lag (pause replay) → reads shift to primary | App data-access layer; consumes S1 + S4 lag signals |
| **S3 — failover/promotion + fencing runbook** | Promotion procedure, fencing (old writer cannot take writes), rejoin via `pg_rewind` or rebuild | Game-day drill executed: primary killed → replica promoted → app writes resume with measured RTO vs. U3 target; insert against fenced old primary demonstrably refused; rejoin runbook executed once end-to-end | S1 topology; S4 timeline/promotion alerts fire during drill |
| **S4 — replication observability** | Signals, each mapped to the failure it catches: replay/send lag (sec) → stale reads + RPO breach; slot inactive / retained-WAL growth → silent replication stall + primary disk fill; promotion/timeline events → split-brain window; replica identity + region labels + correlation IDs on every lag metric | Fault injection: pause replay → lag alert fires inside a named N minutes; kill replica → retained-WAL alert; promotion test → timeline alert + dashboard reflects new topology | Consumed by S2 (lag-budget check) and S3 (drill verification) |
| **S5 — active-active investigation (CONDITIONAL, fires iff U1 = yes)** | Data-ownership model: which keys each region owns; the inventory story (single-owner vs. reservation protocol); forwarded-write latency spike; distributed-SQL scorecard if ownership can't be made conflict-free | Decision doc resolving U1 with data; if proceeding: ownership map + inventory conflict model + measured cross-region write latency under both designs | May supersede S1 topology; its own project, not a config change |
| **S6 — managed-service evaluation (CONDITIONAL, fires on U5 + U8)** | Extension/version compat audit vs. current PG; staging migration + measured replication lag; cost delta | Compat audit lists every in-use extension as supported / replaced / blocker; lag measured on the managed service under prod-shaped load; cost delta + decision recorded | Replaces S1's mechanism only — topology (single-writer async) unchanged |

## 5. Scope fence

- **In:** replication topology, consistency classes + read routing,
  failover/fencing, replication observability, the decision gates
  (S0/S5/S6).
- **Out:** schema/query changes beyond routing; backup/PITR strategy
  (adjacent, separate item); app caching/CDN; WAN/network engineering
  detail; the distributed-SQL build itself (S5 is a spike + decision);
  the legal residency determination (an *input* via U7, not a
  deliverable).

## 6. Unknowns (S7) — owner + question each

| # | Owner | Question |
|---|---|---|
| U1 | Architecture + product lead | Must writes be *accepted locally* in every region (true active-active), or is this read-locality + DR? **The gate.** |
| U2 | Infra/SRE | Which regions, what pairwise RTTs, where does write traffic originate? (Puts the number on remote-write cost.) |
| U3 | Product + SRE | RPO and RTO targets in seconds/minutes; stale-read lag budget for class (c). |
| U4 | Whoever owns DB metrics | Measured write QPS, p95/p99 write latency, dataset size — and the source of the 60/40 figure. |
| U5 | Eng lead | Cloud provider, managed-service appetite, on-call capacity to run self-managed streaming + failover. |
| U6 | Product | Inventory oversell tolerance in money — what does one stale-read oversell cost? (Sets how hard class (a) is enforced.) |
| U7 | Compliance/legal | May all data replicate to all candidate regions? If not, which tables → selective replication (resurrects Option B for those tables). |
| U8 | DBA/infra | Current Postgres version + full extension list (gates Option C feasibility). |

## 7. Risks + rollback

- **Split-brain during failover** → fencing-first runbook: old primary
  forced read-only/stopped *before* new writer accepts writes;
  verified in the S3 drill, not assumed.
- **Stale-read oversell** → class-(a) reads pinned to primary (F3);
  lag-budget fallback in S2; alert in S4.
- **Lag spike → read stampede to primary** → connection limits on the
  primary read path + documented shed order (class (c) degrades
  first).
- **Long initial sync on a large dataset** → `pg_basebackup -R` or
  storage snapshot + WAL archive; actual catchup time measured in S1.
- **Managed-service extension/version gap discovered late** → S6
  audit runs on a staging copy *before* commitment; IaC kept
  path-agnostic until the drill passes.
- **Rollback:** the primary region is the sole writer throughout
  build-out — nothing destructive happens until S3's drill passes.
  Read routing is config-level revertible; a promoted region can be
  cut back by re-point + rebuild of the old primary as replica.

## 8. What we cut (S8)

- **Synchronous cross-region commit** — every write pays a WAN RTT;
  on a 40%-write workload that's a tax on nearly half of traffic for
  RPO-0-across-region-loss. Same-region sync standby covers the common
  crash case at ~1 ms cost. If U3 truly requires cross-region RPO-0,
  that's a requirement-level tradeoff to re-open explicitly — not a
  default.
- **Multi-master / bidirectional logical replication (BDR-class)** —
  conflicts on inventory are unsolved at config level; DDL coverage
  gaps; operational cost unearned by the stated need. (Independently
  gated by U1.)
- **Logical replication as the read-scaling mechanism** — streaming
  covers whole-cluster reads with less operational surface. Logical
  kept only where selection is the point: U7 residency subsets,
  migrations, future CDC.
- **Write-forwarding marketed as "active-active"** (Option C
  features) — forwarded writes pay cross-region latency anyway;
  it's single-writer with extra steps. If S6 evaluates it, it must
  be named as such.
- **Pinning all post-write reads to primary forever** — session- or
  time-boxed read-your-writes stickiness suffices; permanent pinning
  defeats the read offload that justifies replicas.
- **Replicate-everything-everywhere** — cut pending U7: residency may
  forbid it; replication scope follows the legal answer, not the
  default.

## 9. Honest ceiling (S9)

- **Corpus boundary is real here.** `fundamentals.md` states it does
  not cover DB internals or cloud-service specifics. The topology
  rulings above rest on stable canon (replication/consistency,
  DDIA shelf), but **vendor numbers are approximate and unverified** —
  Aurora Global's advertised lag, write-forwarding semantics, managed
  cross-region behaviors. They must be re-verified against current
  vendor docs inside S6, which is why S6 measures rather than cites.
  Logged to `research/gaps.md`.
- **All workload numbers are `assumed`.** No system access exists;
  the 60/40 mix, QPS, latencies, and dataset size arrive via S0 as
  measurements or stay marked.
- **The consistency model cannot be fully finalized from this ask.**
  It reduces to U1 (writer topology) and U3 (RPO/RTO/staleness
  budgets) — answers only the org can give. This plan supplies the
  decision rule and the default branch, not a bluff.
- **If U1 = true active-active with shared inventory,** the ceiling
  is hard: conflict-free shared-stock design (reservation protocols;
  CRDT counters don't fit decrement-with-floor) is its own research
  item — S5 names the artifacts, but the plan does not pretend the
  answer is config.
