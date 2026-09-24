# Replay results — iter6 verification (MR !318 + !149 diffs, post-review commits)

Ground truth = the 8 TL findings in review-gaps-analysis.md. Runs: review
skill on the real diffs against pre-change worktrees.

## TL-finding scoreboard

| TL finding | Surfaced? | Where |
|---|---|---|
| 1 Fastenere empty-page `resBody?.[len-1].updatedAt` throws | **YES — HIGH** | mr-318 F1: exact line 1482, mechanism, `?.` fix, "repair benign source first" sequencing, quiet-hours = steady state |
| 2 `await stream.write()` returns boolean; "write failures fail the run" is false | PARTIAL | noted in js-ts hunt line ("await write()-boolean semantics"); correctly NOT elevated (no reachable rejection path in that code — write() throws sync or stream 'error' is unhandled anyway) |
| 3 `affectedRows < rows` blind region `r < L` | **YES — MEDIUM** | mr-149 F3: algebra executed, `warningCount`/`message` fix proposed |
| 4 Dedup guard skips already-saved rows on retry → events lost | **YES — HIGH** | mr-149 F2: exact ordering save→publish→retry, stale snapshot named, fix = delete the guard (at-least-once by design) |
| 5 `Date` (driver) vs ISO string never equal → dedup dead | **YES — LOOK** | mr-149 LOOK 1: honestly speculative, "one logged print settles it" |
| 6 Poison row stalls file; no alert on FAILED_IN_BULK_SAVER | PARTIAL | mr-318 F2: per-date stall traced, `Queue_Err` named tripwire; alert-owner gap in assumptions. mr-149: Bull attempts×3 + head-of-line noted |
| 7 Partial file left in downloads/ | **YES (both)** | mr-318: found, DISPROVED as unbounded (2h cron covers it — honest negative). mr-149 F4: found + worse: append-flag doubles file on retry, `temp/` dir has NO cron |
| 8 Marker depends on downstream nobody traced | **YES (graded)** | both runs: claim ledger + "Not checked" carries it as `assumed` with owner |

**Score: 6 full + 2 partial of 8.** Plus findings the TL never found:
- mr-149 F1 (HIGH): `fetchExistingRecords` returns `undefined` for
  woocommerce/magento2 → un-suppressed TypeError → EVERY such job fails
  on deploy day — bigger than anything in the TL list (deploy-day
  surfacing working as designed).
- mr-149 F5: literal `"null"` written into `state.lastFileName`.
- mr-149 LOOK 2: same-timestamp changed row skipped forever.
- mr-318: per-date stall + `err?.message` log fidelity loss.
- mr-149: `_final`/`_flush` race verified against Node internals —
  the diff's structural fix confirmed correct.

## Clean control (ENGG-3223 stay-deleted, mr-clean)

Ship verdict; zero manufactured findings; one honest LOOK (sparse-key
edge) with named checks. Claim ledger produced and used correctly.

## Verdict on iter6

Acceptance criteria met: every TL finding surfaced under a named hunt,
clean change produced no invented findings. The three new artifacts all
fired: claim ledger (11 graded claims in mr-149), top-unchecked-
assumptions block, graded disarms. Round 2 hunts (H-6/H-7/H-8) partially
covered already — H-7 cleanup parity produced mr-149 F4.

## iter7 verification replay (D-1/D-2/D-3 + lifecycle + ledger)

mr-149 v2: everything iter6 caught PLUS a new HIGH the TL and iter6 both
missed — `domain_id.` typo in customers.ts column lists (dormant-path
activation found it: silent corruption becomes loud on deploy day).
D-3 produced the append-accumulate file finding; D-1 verified the
_final/_flush fix; B-3 deploy-day burst explicitly staffed.
Controls: clean-rename → ship, 0 findings · str-strip → caught, honest
disarms. No manufactured findings; no artifact bloat.
Verdict: iter7 hunts verified — adopt. Remaining open items are the
conditional/infra notes (telemetry priors need access; sibling-MR needs
multi-diff supply).
