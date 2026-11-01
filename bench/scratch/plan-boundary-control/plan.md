# Multi-Region PostgreSQL Replication Plan

## Context

- Moving from single-region to multi-region.
- Workload: ~60% reads / 40% writes — a write-heavy mix. Domains are
  **user orders** and **inventory**, both consistency-sensitive
  (an order lost or an item oversold is a real business incident, not a
  cosmetic issue).
- Decision needed: streaming replication vs logical replication vs a
  managed multi-region service, plus the consistency model.

## What the workload implies

- 40% writes means synchronous cross-region commits are expensive:
  every commit would pay an inter-region RTT (~30–150 ms depending on
  region pair) before ack. That is the single most important
  constraint on this design.
- Inventory counters and order rows cannot tolerate multi-writer
  conflicts without application-level reconciliation. This rules out
  naive active-active writes for these tables.
- The 60% read share is where multi-region pays off: serving reads
  from a nearby replica removes inter-region read latency for most
  traffic.
- Orders + inventory tolerate **bounded read staleness** for most read
  paths (catalog-style views, order history), but writes and
  post-write reads (checkout → order confirmation) need
  read-your-writes.

## Options

| | Streaming (physical) | Logical replication | Managed multi-region |
|---|---|---|---|
| What it does | Byte-level WAL replay; whole cluster replicated | Row changes via publication/subscription, per-table | Vendor-managed replication + failover (Aurora Global, Cloud SQL / AlloyDB cross-region, distributed SQL like CockroachDB/Yugabyte) |
| Write topology | Single primary, standbys read-only | Flexible; multi-writer possible but conflicts are your problem | Mostly single-writer region (Aurora Global, RDS); distributed SQL does multi-writer via consensus |
| Cross-region commit latency | Same as async unless you opt into sync | Same | Aurora Global ~1s storage-level lag, writes still primary-region; distributed SQL pays consensus latency per write |
| Selective replication | No — entire cluster | Yes — per-table publications | Mostly no (managed = whole DB) |
| DDL | Replicated automatically | **Not** replicated — migrations must be applied per-subscriber | Handled by the service |
| Ops burden | Moderate: slots, lag monitoring, failover runbooks | High: slots, REPLICA IDENTITY, sequence handling, conflict policy, per-region schema drift | Low: failover, monitoring, backups built in |
| Lock-in / cost | None / infra cost only | None / infra + ops cost | High lock-in, 2–3x infra cost typical |
| Fit for orders+inventory | Good — single writer serializes inventory | Only safe with strict single-writer or region-key partitioning | Good — same single-writer shape |

## Recommendation

**Streaming replication with a single write region**, or the managed
equivalent (Aurora Global / Cloud SQL cross-region replicas) if the
team is small and failover automation is worth the lock-in.

- One **primary region** handles all writes.
- **Synchronous standby within the primary region**
  (`synchronous_commit = remote_apply` or `on` on one local standby)
  for zero-data-loss HA — cheap because it's intra-region.
- **Asynchronous streaming replicas in each remote region** for read
  scaling and disaster recovery.
- Failover is promote-a-remote-region; it's a runbook (or managed
  one-click), not automatic multi-writer.

### Why not the other two as the primary design

- **Logical replication** solves problems we don't have yet
  (selective tables, cross-version upgrades, region-partitioned
  writes) while adding real hazards: no DDL replication, replication
  slot WAL bloat on subscriber lag, sequence drift, and no built-in
  conflict resolution if we ever go multi-writer. Keep it in the
  toolbox for secondary use cases (e.g., replicating an orders subset
  to an analytics region, zero-downtime major-version upgrades).
- **Distributed SQL / active-active** (CockroachDB, Yugabyte, or
  multi-writer logical) buys write-anywhere at the price of
  consensus-latency writes and/or conflict resolution on inventory
  counters — wrong trade at 40% writes. Only revisit if a hard
  requirement for in-region writes emerges.

## Consistency model

- **Writes: strong, primary-only.** All writes commit on the primary
  region; durable via the synchronous local standby. Inventory is
  serialized naturally — no oversell from replication lag.
- **Reads in remote regions: bounded staleness (eventual by
  default).** Replicas replay async; expose lag
  (`pg_stat_replication` replay lag / `replay_lag` on the standby) to
  the app and to monitoring.
- **Read-your-writes where it matters.** Checkout → confirmation →
  "my orders" right after purchase must not hit a lagging replica.
  Options, in order of preference:
  1. **Sticky routing**: writer's session pins to primary region for a
     TTL (e.g., 30–60 s) — simplest, covers most cases.
  2. **LSN check**: after write, store `pg_current_wal_lsn()`; remote
     reads compare against `pg_last_wal_replay_lsn()` and fall back to
     primary if behind — precise but more plumbing.
- **Cross-region RPO is nonzero by design.** Async replica lag defines
  data-loss window on regional failover. Set an explicit budget
  (suggest RPO ≤ 5 s steady-state, alert at lag > 10 s) and an RTO
  target (suggest ≤ 5 min promote + DNS/routing flip).

## Rollout

1. **Baseline**: document current schema size, WAL rate
   (`pg_stat_bgwriter` / WAL bytes per hour) — this sizes cross-region
   bandwidth.
2. **Intra-region HA first**: synchronous standby in primary region;
   verify `synchronous_commit` behavior and failover.
3. **First remote replica**: async streaming replica in region B;
   measure steady-state and peak lag under production load.
4. **Read routing**: regional read endpoints; route read-replica-safe
   queries to local region, writes + post-write reads to primary.
   Add the sticky-routing layer before shifting real traffic.
5. **Monitoring/alerting**: replication lag, slot retained WAL,
   replica divergence; dashboards per region.
6. **Failover runbook + game day**: scripted promote of region B,
   routing flip, old-primary rebuild via `pg_rewind` or fresh base
   backup. Test before go-live and quarterly after.
7. **Migrations discipline**: DDL goes to primary only (it replicates);
   app deploys must tolerate schema rolling across regions.
8. **Iterate**: add region C replica; revisit logical replication only
   for the selective-replication use cases named above.

## Risks / watch-items

- **Replication slot WAL bloat**: a dead/lagging replica retains WAL on
  the primary until the disk fills. Alert on retained WAL; cap with
  `max_slot_wal_keep_size` accepting replica rebuild as the price.
- **Long-running replica queries** cancel on WAL replay conflicts
  (`max_standby_streaming_delay`) — tune per region or route heavy
  reads to a dedicated replica.
- **Primary-region outage = write outage.** If the business can't
  accept write unavailability during regional failover, that's the
  argument for managed multi-region or distributed SQL — flag it
  explicitly rather than discovering it mid-incident.
- **Bandwidth cost**: full-cluster WAL to every remote region; watch
  egress pricing.

## Open questions (need answers before final sizing)

1. Cloud-hosted or self-managed Postgres? (Decides managed-service
   eligibility.)
2. Hard RPO/RTO targets from the business? (The 5 s / 5 min numbers
   above are placeholders.)
3. Is "multi-region" read-scaling + DR, or is in-region write latency a
   requirement? (Only the latter pushes toward distributed SQL.)
4. Any data-residency constraint that would require *selective*
   per-region replication? (That would bring logical replication back
   into the core design.)
5. Team capacity for running Postgres failover — argues for or against
   the managed option.
