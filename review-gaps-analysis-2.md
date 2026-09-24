# Review gaps — round 2 (post-TL comments on MR !318 / !149)

Second-cycle analysis. Round 1 (`review-gaps-analysis.md`) documented the
misses the hunts didn't have names for. This round is different in kind:
**three of four misses were born while writing the fixes, not while
reviewing them** — and one was an armed hunt answered at the wrong
granularity. TL caught all four. Verdict at the end: the review skill needs
three additions; the bigger hole is writing-time discipline (see
`coder-skill-design.md`).

## The misses

### 1. Rejection-surface — the async variant of un-suppress (adapter)

Making `writeDataToFile` reject *for real* armed an unhandledRejection
window at **every** `writePromises.push(...)` site (~15 branches): push,
then the loop awaits the next fetch — a rejection landing in that window
has no handler attached → `uncaughtException` → process exit (TL simulated
EBADF on node 16).

The round-1 "un-suppress" hunt (H-1) covers `try/catch` removal — errors
that *become throwable*. It does not name the async version: a promise that
can newly reject needs a handler **at creation time**, not eventually. I
ran the callers census answering "is it awaited?" (swallow question) and
never asked "does a rejection have anywhere to land before the await?"
(timing question).

**New hunt — H-16 rejection-surface:** when a change gives a value the
ability to fail (throw, reject, `error` event, callback-with-err),
enumerate every creation/consumption site and name where the failure lands
at the earliest moment it can fire. "Eventually a handler attaches" is a
fail if the window can crash or swallow.

### 2. Fix-on-fix interaction inside one MR (saver)

`result?.info` was always undefined → the exact-count check was **dead
code**. The append-accumulation bug (`{flag:"a"}` + deterministic names +
same pod + delete-only-on-success) was therefore invisible — it only fires
when the exact check *works*. Two correct-looking changes compose into a
deterministic failure.

Round-1 covered dormant-path activation for *other repos/paths*. The gap:
**fixes inside the same diff can activate each other.** Nobody simulated
"fix A live + fix B live" — each was judged alone.

**New hunt — H-17 activation-pairs:** for every new throw/guard/check,
name the other changed or new code paths it now actually executes for the
first time, and run one scenario where both fire.

### 3. Contract clearance without artifact contact (both MRs)

`info` vs `message` (mysqljs vs mysql2 field name) and `{error:"No orders
found"}` were both cleared by *reasoning* — while the real artifacts sat
reachable: `node_modules/@types/mysql` had the field name, and
`authentication-files/15194519/205.json` had the live URL+token for a
one-curl probe. The TL's "send one request" took 30 seconds and found a
regression that would have shipped.

The clearance-evidence rule ("executed / traced / reasoned / assumed")
existed — the gap is that "reasoned" was accepted for claims that are
**one probe away from verified**. A flagged "open doubt" that costs one
curl is not an assumption to note — it is an unfinished check.

**New hunt — H-18 artifact-first clearance:** any claim about an external
artifact's shape (driver packet field, API response shape, config/env key,
enum value, queue payload) must be graded by *contact with the artifact
itself* — docs, vendored source, live request, or a running probe.
"Reasoned" is not a passing grade for shape claims; "assumed" must carry
an owner and a named check.

### 4. Armed hunt, wrong granularity (saver)

The retry-idempotency hunt was *armed and run* — and still missed
`{flag:"a"}` on per-batch scratch files, because it reasoned about the
downloaded file ("recreated per attempt") instead of **every artifact the
retried region touches**. The failure required the composition: append
flag + deterministic filename + same pod + delete-only-on-success +
delayed-retry skipping the sweeper.

**Fix to H-5 (retry idempotency):** enumerate *all* state the retried
region writes — scratch files, temp files, counters, flags, id-lists,
partial DB writes — then ask for each: does attempt N+1 start clean, or
does it inherit attempt N's leftovers? The composition matters more than
any single artifact.

### 5. New exit-path cleanup parity (saver)

The new `throw` after the row-count check created an exit path that skips
`FileSystem.deleteFile(filePath)` — a file that was always deleted on the
happy path now survives on the new failure path (and poisons the retry,
see miss 2). The "cleanup parity" hunt existed conceptually; it wasn't run
for the new exit.

**Fix:** fold into H-4/H-5 explicitly — for every added `throw`, `return`,
or `continue`, diff the cleanup surface: happy-path cleanup vs
new-exit-path cleanup, line by line.

## What this round says about the review skill

| Miss | Skill had a hunt? | Failed because |
|---|---|---|
| Unhandled rejection | Partially (H-1 un-suppress) | async variant unnamed — **skill gap** |
| `{error:"No orders"}` | Yes (check blind spots, H-2) | flagged-doubt shipped un-probed — **enforcement gap** |
| `info`/`message` | Partially (S-2 read actual values) | reasoning graded as clearance — **skill gap** |
| Append accumulation | Yes (H-5 retry idempotency) | scoped to wrong artifact — **execution miss** |
| Exit-path delete skip | Conceptually | never enumerated exits — **execution gap** |

**Net:** one execution miss, two skill gaps, two enforcement gaps — and all
four were *introduced* during fix-writing, i.e., born after the review had
already "ended." The review skill's bigger weakness this round isn't the
hunt bank — it's that **fix-on-fix re-entry (post-review changes re-enter
Pass 3) wasn't enforced as a hard gate**: each incremental fix got
judged alone in conversation, not hunted.

## Proposed skill updates (minimal diff)

1. `hunts.md`: add H-16 rejection-surface, H-17 activation-pairs, H-18
   artifact-first clearance; amend H-5 to enumerate all retried-region
   artifacts.
2. `verify.md`: add "shape claims need artifact contact" to the evidence
   bar; add "exit-diff: for each new throw/return, diff cleanup vs happy
   path".
3. `SKILL.md` operative list: add a hard gate — *"any post-review edit
   re-enters at Pass 3 for the touched lines AND their consumers; the
   review is not done until the last fix is reviewed."*
4. Output: the `Not checked / assumed` section must list each assumption
   with owner + named check; an un-owned assumption is a finding.

## The bigger conclusion

The review skill can catch these in principle — but they should never have
reached review. The errors were born at write time, where nothing was
watching. That's the argument for the coder skill in
`coder-skill-design.md`: review is the second gate, not the first.
