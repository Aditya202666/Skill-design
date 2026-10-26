# stacks/sql-data.md — SQL / data-path hunts

The house bug: the same statement means different things under different
server state. The environment is part of the change — read actual server
variables, schema, and driver flags, never assumed defaults.

- **Transaction boundaries**: writes that must commit-or-fail together
  split across commits; a read between write-A and write-B seeing a
  half-state; isolation level assumed (READ COMMITTED vs REPEATABLE READ
  change the answer); lock ordering vs other writers (deadlocks under
  concurrency, invisible in tests).
- **Partial writes**: batch loop that commits some batches then fails —
  what's the state, who knows, does re-run duplicate or heal?
- **Affected-rows semantics**: matched vs changed (`FOUND_ROWS` driver
  flag). Per statement: `INSERT ... ON DUPLICATE KEY UPDATE` returns
  1 insert / 2 update / 0 unchanged (1 with `CLIENT_FOUND_ROWS`);
  `REPLACE` returns 1 new / 2 replaced; `LOAD DATA ... REPLACE` — use
  the `Records / Deleted / Skipped / Warnings` counters from the info
  message, not the row count. Any `<`/`===` check on affectedRows is a
  predicate over a domain — do the algebra for its blind region before
  trusting it (a `< rows` guard over `r+n+L` rows reduces to `r < L`).
- **Driver return shapes**: OkPacket vs result array vs the `info`
  string — know which shape the wrapper library passes through
  unchanged, and what `parse` work the caller inherits.
- **Date/type round-trips**: driver `Date` object vs feed ISO string vs
  column precision (`DATETIME` vs `DATETIME(3)` truncates millis);
  session timezone vs `dateStrings: true`; a `===` or dedupe key across
  those representations can never be equal even when they name the same
  instant — print both sides from a real row before clearing.
- **Failure behavior parity**: `LOAD DATA` truncates + warns vs `INSERT`
  strict-mode rejects the whole statement — "both write rows" until one
  over-limit value kills a 10,000-row batch. `sql_mode` strict/lenient is
  a different program.
- **NULL semantics**: `NULL` in `NOT IN` poisons the whole set, `NULL !=
  x` is never true, UNIQUE allows duplicate NULLs, `COUNT(col)` vs
  `COUNT(*)`, `NULL`-safe equals `<=>`.
- **Collation/charset**: `utf8mb4_0900_ai_ci` makes `Blue` = `blue` — a
  case-only edit may never propagate; emoji vs column charset; timezone
  between service clock and DB clock on `NOW()`/`ON UPDATE`.
- **Limits**: `max_allowed_packet` — row size × batch count is a hard
  limit; page/`LIMIT`+`OFFSET` drift under concurrent writes;
  `MAX(LENGTH(col))` vs declared VARCHAR.
- **Schema drift**: `CREATE TABLE IF NOT EXISTS` means old installs lack
  today's columns — `information_schema` is one query away; migration
  ordering vs rolling deploys (old code + new schema must coexist).
- **Upsert semantics**: `INSERT ... ON DUPLICATE KEY` vs `REPLACE`
  (REPLACE deletes+inserts — resets `created_at`, cascades FKs);
  `UPDATE` no-op rows vs "changed" counts.
- **Serializers**: JSON column vs app-level JSON — key order, encoding,
  round-trip fidelity; date/decimal precision across drivers.
- **Queues/events**: at-least-once delivery means every consumer sees
  duplicates — idempotency keys; dead-letter handling; ordering
  guarantees assumed where only partial exist.
