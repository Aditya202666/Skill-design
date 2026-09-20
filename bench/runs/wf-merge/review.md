# Review: wf-merge (arm=review, round 1 smoke)

# Review: `bible-merge.sh` — `mv` → `cp` on the archive step

**What this change does:** Replaces `mv "$sp" "$arc"` with `cp "$sp" "$arc"` at `bible-merge.sh:69`. After a source tracker is appended into its canonical ledger, the source file is now *copied* to `story-bible/archive/pre-merge/` instead of moved — so it stays in `story-bible/`.

## Change-surface map (S-0)

- **Entry point:** `bash tools/bible-merge.sh <novel-root> [--dry-run]` — a human-run migration utility over a novel's `story-bible/`.
- **Touched symbol:** the archive step inside `merge_into` (line 69). Callers: the five `merge_into` invocations at lines 74–78 (~28 source files).
- **Conditions actually read:** `--dry-run` flag (line 60, skips merge *and* archive); git-repo + clean-tree gate (lines 33–40, skipped for dry-run); `set -u` only — **no `set -e`, no `pipefail`** (line 26). Nothing else deletes `$sp` anywhere in the file.
- **Load assumption:** single user, but re-runs are a *supported, documented* mode — "Idempotent: a source already merged is skipped by marker" (lines 19–20, 95).

## Parity table (P-1): `mv` vs `cp` at line 69

| old behavior (`mv`) | same / different / gone | verdict |
|---|---|---|
| Source absent after merge → `[ ! -f "$sp" ]` marker-skip fires on re-run | **gone** — `$sp` now persists | **Finding 1** |
| `story-bible/` holds only ledgers + un-merged files post-merge | **gone** — all ~28 sources remain beside ledgers containing their text | **Finding 2** |
| Archive file keeps source's mtime/mode (rename preserves) | different — `cp` without `-p` stamps copy time, applies umask | Finding 3 (LOOK) |
| Same-filesystem archive is an atomic rename | different — `cp` is a real copy, can be interrupted mid-write | Finding 3 (LOOK) |
| `mv`/`cp` failure leaves source in place | same | pre-existing |
| Git-revertibility | same-enough (revert still restores pre-merge state) | — |

## Scenario matrix (key rows)

| # | scenario | axis | predicted break | verdict |
|---|---|---|---|---|
| 1 | Second run after successful merge | steady-state | `-f "$sp"` true → marker-skip path unreachable → all 28 sources re-appended, duplicated `##` sections | **CONFIRMED → Finding 1** |
| 2 | Any consumer reads `story-bible/calendar.md` directly post-merge | state | reads frozen pre-merge copy; drifts from ledger | **CONFIRMED (contract) → Finding 2** |
| 3 | Source absent + marker present | state | skipped correctly | DISPROVED — unchanged |
| 4 | Source absent + no marker | state | `"? absent"` warning | DISPROVED — unchanged |
| 5 | `--dry-run` | env | prints plan, touches nothing | DISPROVED — unchanged (also: dry-run can't exercise this change) |
| 6 | `cp` interrupted (disk full) | timing | truncated archive looks like a valid backup; no `set -e`, run still reports success | CONFIRMED mechanism, needs a failure → LOOK |
| 7 | `characters/habits-and-tells.md` (nested path) | input | `mkdir -p` handles dirname under both | DISPROVED — unchanged |
| 8 | Invariant: each source merged exactly once | invariant | violated on every re-run | CONFIRMED → Finding 1 |

## Findings

**1. Re-running the script duplicates every merged source — idempotence is gone** (`bible-merge.sh:69`, guard at `:53`) — **BLOCKER · evidence**

- **What:** The already-merged check only runs when the source file is *absent*: `if [ ! -f "$sp" ]; then ... grep -q "## ${base} (merged tracker" ...` (lines 53–58). The append path (61–66) has no merged check of its own. `mv` was the mechanism that made sources absent; `cp` removes it.
- **Break:** Run the script twice (a documented mode — the header and the success banner both promise idempotence). Second run: every `-f "$sp"` is true, the skip-by-marker branch is unreachable, and all ~28 sources are appended to the ledgers a second time — duplicate `## <base> (merged tracker` sections, doubled content. Output still prints `"(idempotent)"` with `merged=28`.
- **Evidence:** Lines 53–54 wrap the marker grep inside `[ ! -f "$sp" ]`; lines 61–66 append unconditionally when the file exists; line 69 no longer removes it. Under `mv`, a duplicated re-append could only happen if `mv` failed; `cp` makes the exceptional failure the steady-state behavior.
- **Fix:** Revert to `mv "$sp" "$arc"` — the archive copy already *is* the safety net this change may have wanted. If keeping sources live is intentional, the diff is half a change: the merged-marker grep must move above the append (gate on the marker, not on absence), and the header/echo claims need updating.
- **Notices:** Nobody, promptly. Exit 0 plus an "(idempotent)" banner — the corruption (duplicated, later divergent canon) surfaces only when a gate or writer extracts repeated sections.

**2. Sources are never removed — the merge's stated purpose isn't achieved, and two live copies of canon now exist** (`bible-merge.sh:69`; contract at `:2–4`, `:17–20`) — **HIGH · strong**

- **What:** After a "successful" run, all ~28 source trackers still sit in `story-bible/` next to the 5 ledgers that now contain their full text — plus the archive copies. Three copies of everything, two of them live.
- **Break:** The script exists because "every tracker is load cost, sync cost, and a drift surface" (lines 3–4) and declares "the source file moves to story-bible/archive/pre-merge/" (lines 17–18). With `cp`, nothing moves — the drift surface doubles instead of shrinking. `work/tools/TRACKER_MAP` (lines 83–93) maps `calendar.md → time.md` — a question that no longer has a unique answer, because the literal file `story-bible/calendar.md` also exists and will diverge from the ledger on the next edit.
- **Evidence:** Line 69 was the only removal of `$sp` (full read: nothing else deletes sources). In-repo contract ("moves", "five canonical ledgers") is demonstrably violated. Downstream harm depends on one named assumption: whether `resolve_tracker` in `_forge-lib.sh` (referenced at line 86, **not in this repo**) prefers a physically present file over the map. If it checks existence first, the leftover sources shadow the map entirely and gates read frozen pre-merge canon forever.
- **Fix:** Same revert. If sources must stay for compatibility, that needs the missing other half — TRACKER_MAP semantics, consumer read-order, and the header comment all change together.
- **Notices:** Silent drift. The copies agree at merge time and diverge with every later edit; nothing compares them.

**3. Archive copy is no longer atomic or metadata-preserving** (`bible-merge.sh:69`) — **LOOK · speculative**

- `mv` within `story-bible/` was a rename: atomic, preserving mtime/mode. `cp` without `-p` can be interrupted mid-write, leaving a *truncated* file that looks like a valid pre-merge backup — and with no `set -e` (line 26) the run still prints the success banner. Also loses the source's original mtime, which is the archive's forensic value. Needs a mid-copy failure to matter; if `cp` stays, use `cp -p` and check its exit.

## Verdict

**Fix 1 and 2 first — do not ship as-is.** The one-line change breaks the script's two documented contracts (idempotence; sources move to archive) while all comments, the skip logic, and the success banner still claim them. Smallest fix is deleting the change: `mv` already provides the archive copy. If the intent was "keep sources readable," this diff is missing its second half (presence-independent merged check, TRACKER_MAP/docs updates) — and that intent should be verified against the out-of-repo `resolve_tracker` read-order before choosing it.

**Hunts:** fired — S-0, P-1, P-2 (mv-as-removal-guard), A-1, A-2 (steady-state re-run → Finding 1), S-1 ("(idempotent)" banner now masks duplication), S-2 (flags/git-gate/`set -u` read), B-1 (neighbors verified unchanged: dry-run, absent-source warn, TRACKER_MAP write, awk demotion), B-2 (purpose check → Finding 2), B-3 (still git-revertible; duplicates committed between runs make revert messier), C-1, X-shell. Disarmed — S-3 (no schema/limits; archive overwrite is same-bytes benign), C-2 (single-shot CLI; the clean-tree gate is the only concurrency control, unchanged), T-1 (no tests exist in repo).

**Not checked / assumed:** Out-of-repo consumers — `_forge-lib.sh`/`resolve_tracker` read-preference (real file vs map), gates/skills that may glob `story-bible/*.md`, `novel-git-init.sh` — all named in comments, none in this repo; Finding 2's downstream harm assumes at least one consumer can reach the leftover files. Whether re-runs occur in practice (the code is built and documented for them). `cp` alias/wrapper behavior on the runner's machine. No tests exist to pin either contract.

**2am-revert answer:** The diff itself is trivially revertible, and a single merge run under `cp` still git-reverts cleanly (sources never left, revert drops the appended sections). The dangerous state is a *second* run committed on top — duplicated sections that a revert of the latest commit fixes but nobody will have noticed needing it, since the banner claims success.
