# Gap assessment 2 — review-gaps-analysis-2.md vs the current skill

Assessment of `review-gaps-analysis-2.md` (the post-TL round on the same
two MRs). Verified against the skill at `~/.config/devin/skills/review/`
(post-iter7) and against the actual fix commits in dw-adapter-custom /
dw-bulk-saver.

## 1. The timing matters — and it changes the diagnosis

Commit times (IST, 2026-11-13):

- iter7 skill shipped: 10:32 · replay verified: 10:43
- `bd3e207` adapter fix (the one that armed unhandledRejection): 11:21
- `43e4e04` saver fix (the `info` dead-check): 11:48
- `4cc0092` / `05d1a50` (TL's corrections): 15:18

**All four misses were born after the upgraded skill existed — and the
skill was never run on the fix commits.** Rule 7 ("edits after a review
restart the passes") was already in SKILL.md. So this round isn't
"skill has no hunt for X" — it's *a rule with no trigger*. A procedure
that depends on being invoked isn't a gate; the doc's own phrase
("judged alone in conversation, not hunted") is the real mechanism.
The fix isn't only more rules — it's a re-entry event that actually
fires: every fix commit on an MR under review is a new diff to review.

## 2. Miss-by-miss vs the current skill

| Doc's miss | Current skill has? | Verdict |
|---|---|---|
| Unhandled rejection window | P-2 un-suppress covers *throwability*; C-2 covers interleaving. Neither asks "where does a rejection land *before* the await?" | **Real gap.** The timing-window question is a new hunt (H-16). Note it covers `'error'` events and callback-err too — same question, different transport. |
| Fix-on-fix activation (dead `info` check × append accumulation) | D-2 covers dormant *pre-existing* handlers; matrix rows combine axes but never name *mitigations* as first-class rows | **Real gap.** "Which changed paths does this new check now execute for the first time?" (H-17). |
| Clearance without artifact contact (`info` vs `message`, `{error:"No orders"}`) | Grade table exists; "one-line probe in scratch space" exists (iter6) | **Enforcement gap, not a hunt.** `reasoned` was accepted for a claim whose artifact was reachable (`@types/mysql`, the 205.json URL+token). The fix is an evidence-bar clause in verify.md: a shape claim about a reachable artifact can't be cleared below `traced`-by-contact; un-probed = unfinished check, possibly a finding. Making it a *hunt* (H-18) is slightly wrong shape — it belongs in the evidence bar, not the arming table. |
| Wrong granularity on retry idempotency (`{flag:"a"}` missed) | A-2 + matrix retry-replay rows enumerate side effects | **Execution miss.** The fix is verbatim: "enumerate *every* artifact the retried region writes — scratch files, temp files, counters, id-lists" — paste that line into the retry-replay row. |
| New exit skips `deleteFile` | D-3 exists verbatim (iter7: per-branch cleanup parity, partial artifacts) | **Already covered — wasn't run.** The throw was a post-review edit; re-entry never fired. |

## 3. What the doc itself missed

1. **The "w" fix carries its own blind spot.** `4cc0092` truncates batch
   files when `batchCounter === 0` — correct only if the counter is
   per-stream-instance and each retry constructs a fresh transform. If
   counters ever persist across attempts, attempt 2 *appends* to a stale
   file again. One-line verify, but the doc doesn't replay its own
   procedure on the TL's fix (the re-entry rule applies to TLs too).
2. **The `43e4e04` fallback silently re-arms the blind check.** "Falling
   back to the previous count check when the report is absent" — a soft
   branch that cannot report which path it took. S-1 names exactly this
   class. The doc counts `info`/`message` as one miss but doesn't count
   the fallback shipping next to it.
3. **`await`-in-loop serialization is a steady-state change.** `05d1a50`
   swaps parallel `writePromises` for serial awaits inside fetch loops —
   correct for error-landing, but it lengthens every fetch loop's
   critical path. A-2's "makes work more expensive" row applies; the
   doc doesn't mention it.
4. **Deletions inside fix commits need the same census.** `05d1a50`
   removed `fetchAndStreamToJsonlFile`/`parseJSON` as dead code — dead
   is a claim (callers census), not a label. Unmentioned.
5. **The `info`/`message` bug was transcription, not reasoning.** The
   iter6 review's own fix text said `result.message`; the written code
   says `result.info`. A field name lost between advice and
   implementation — that lives squarely in `coding-checks` territory
   (contract-before-code), and it's the strongest argument for the
   doc's bigger conclusion: the first gate is write-time.
6. **The unnamed meta-pattern: finding-scenario replay.** Rule 7 says
   "restart the passes" but doesn't say *re-run the specific scenarios
   that produced the findings*. Every finding is a scenario the fix
   must now survive — the fix-review's matrix should start from the
   prior review's finding list, not a blank map.

## 4. What to adopt (minimal diff)

| Proposal | Where | Verdict |
|---|---|---|
| H-16 rejection-surface | hunts.md — new hunt (P-3): when a change gives a value the ability to fail, enumerate every creation/consumption site and name where failure lands at the *earliest* moment it can fire; "a handler attaches eventually" fails if the window can crash/swallow | Adopt |
| H-17 activation-pairs | scenario-matrix.md — new row: "for each new check/guard, name the changed paths it now executes first-time; run one both-fire row" | Adopt (as a matrix row, not a hunt — it's scenario construction) |
| H-18 artifact-first clearance | verify.md evidence bar: shape claims about a *reachable* artifact (vendored source, @types, live URL, probe) cannot clear below `traced`-by-contact; output.md: un-owned assumption = a finding | Adopt — as evidence-bar, not a hunt |
| H-5 granularity | matrix retry-replay row += "every artifact the retried region writes (scratch files, temp files, counters, id-lists, partial DB writes): does attempt N+1 inherit leftovers? composition matters more than any single artifact" | Adopt verbatim |
| Exit-diff sharpen | D-3 already says this; add "diff the cleanup surface line-by-line: happy path vs each new exit" | Small wording patch |
| Re-entry hard gate | SKILL.md rule 7 += "the review is not done until the last fix is reviewed; each post-review commit re-enters at Pass 3 for the touched lines AND their consumers, and replays the prior findings as matrix rows" | Adopt — this is the actual hole |
| Sibling-site sweep (coding-checks rule 6 echo) | operative list: "a fix for N sites of the same bug must name all N or defer them explicitly" | Adopt — the TL scoped 2 of ~15 unhandledRejection sites |

## 5. The bigger conclusion — agreed, with a caveat

The doc's thesis is right: three of four misses were born at write time,
and `coder-skill-design.md`'s argument (review is the second gate, not
the first) is sound — the `info`/`message` transcription bug couldn't
have been caught by any review of the *original* diff because it didn't
exist yet.

Caveat: don't over-index on the skill boundary. The rejection-surface
and activation-pairs classes apply equally at write time and review
time — write them once (in `coding-checks` as "capability change →
sweep every consumer" / "new failure path → cleanup question") and
cross-reference, rather than duplicating procedure text across skills.
The review skill's job is to catch what write-time discipline missed;
the two gates should share vocabulary (they already share the evidence
labels) not share procedures.

## 6. Empirical replay — the current skill catches all of it

Ran the iter7 skill on the two commits where the misses were born
(`bd3e207` adapter, `43e4e04` saver), blind — the reviewers did not see
the TL findings.

**Saver (`43e4e04`) — both misses caught:**
- `result?.info` dead check → **HIGH · evidence, EXECUTED probe**: the
  reviewer opened `mysql@2.18.1/lib/protocol/packets/OkPacket.js` in
  node_modules and proved `info` isn't an own-prop (`message` is) —
  artifact contact working, not reasoning.
- Throw-before-cleanup + append retry poison → **MEDIUM · evidence**,
  and it traced the *composition*: "the moment finding 1 is fixed,
  Records = stale+new ≠ csvRows throws on every attempt — a poison job
  that can never succeed." That is activation-pairs reasoning,
  un-named but performed.
- Bonus the TL doc lacks: the removed `updated_at` dedup-skip was
  verified *already dead* (`fixRows` camelCases to `updatedAt` →
  `NaN === NaN` never true) — executed probe again.

**Adapter (`bd3e207`) — the miss caught plus extras:**
- Mid-loop unhandledRejection → **MEDIUM · strong, probed on node**
  (exits 1; no `unhandledRejection` handler in repo; Node-16 parity
  honestly flagged as `reasoned` in the ledger). The exact TL finding —
  rejection landing before `Promise.all` attaches.
- NEW finding the TL doc doesn't have: `{}` response body →
  `writeDataToFile` wraps to `[{}]` → writes a literal `"{}\n"` garbage
  row and reports success — a parity regression in the fix commit.
- Pre-existing latent found in passing: un-awaited `transformXML` at
  `orders.ts:97` — same crash class, predates the diff.

**Conclusion — the hole is confirmed as enforcement, not coverage.**
Every round-2 miss was catchable by the skill as it exists. It failed
only because it was never invoked on the fix commits. That reorders
the adoption list: the re-entry hard gate is THE fix; the named hunts
(H-16/H-17/H-18) downgrade from "load-bearing" to "makes the catch
systematic instead of lucky" — still worth adopting, cheaper than
relying on reviewer initiative.

**One residual gap the replay also shows:** the adapter reviewer found
the rejection class but named ~2 push sites — the TL scoped 2 of ~15
too. "Sweep every consumer" needs an explicit sibling-site enumeration
rule (already in the adoption list — now evidence-backed).
