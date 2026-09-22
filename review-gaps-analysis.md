# Review Gaps Analysis — why a clean-looking review missed what the TL found

Case: MR !318 (dw-adapter-custom, ENGG-3248) and MR !149 (dw-bulk-saver,
ENGG-3246). The review reported no blocking issues. The TL then found two
blockers and several important notes in the same diffs.

This document is not a bug list. The bugs are the symptoms. It records the
**patterns** that let them through, so the `review` skill can catch the whole
family — including members nobody has hit yet.

Companion to `review-points.md`. That file says where bugs live. This one says
where the *reviewer* goes blind.

Honesty note: where this document says "the review did X", the evidence is the
outcome (what the TL found that the review did not). Items marked HYPOTHESIS
were not verified against production.

---

## 1. Case file

| # | TL finding | Hunt that already existed | Verdict |
|---|---|---|---|
| 1 | Fastenere page reader throws on an empty response (`resBody?.[len-1].updatedAt`, unchanged line). Quiet hours and a page of exactly 500 now fail the whole run | P-2 (error swallowing removed), A-1 (empty / boundary +-1), A-2 (steady state) | Execution miss + skill gap (no procedure for un-swallowing) |
| 2 | "Write failures now fail the run" is false: `await stream.write()` awaits a boolean, `writePromises` never reject | js-ts stack: promise swallows (but not await-on-non-promise) | Skill gap + unverified claim shipped in MR text |
| 3 | Saver `affectedRows < rows` check misses most losses (REPLACE counts 2 per replaced row; fires only when r < L) | B-2 names `affectedRows` as a number that lies | Execution miss (the semantic fact was known and written down) + skill gap (no hunt for checks the change adds) |
| 4 | Retry cannot recover events that failed to publish: the dedup guard skips already-saved rows on retry | B-3 (failure mode grows), A-2 (retries) | Skill gap: fix-on-fix and snapshot-staleness not covered |
| 5 | Date (driver) vs ISO string (feed) comparison may never be equal, so the dedup silently does nothing | S-2 (read actual values) | Execution miss (reasoned about NaN, never observed the types) |
| 6 | One bad row now blocks the whole file, retries 3x, rolls back, and the store is stuck; no alert on `FAILED_IN_BULK_SAVER` | S-1 (silence), B-3 | Skill gap: silent-to-loud conversion not covered |
| 7 | Partial file left in `downloads/` on the new failure path | none | Skill gap: cleanup parity on new exit paths |
| 8 | "Marker stays put on failure" depends on a downstream service nobody traced | C-1 (callers census) | Execution miss + assumption stated as fact |

Count: of 8 findings, 3 were pure execution misses (hunt existed, not run),
3 were pure gaps, 2 were both. A skill that only gets *louder* about existing
hunts fixes less than half of this.

---

## 2. The underlying patterns

Each pattern: what it is, why reviews miss it, the tell, the question that
catches it, where else it hides.

### Pattern 1 — Direction blindness: hunts are keyed to what a change adds

The existing hunts mostly ask "what does the new code do wrong?". Several of
the findings live in what the change **removes, exposes, converts, or
activates**:

| Change direction | What breaks | Instance here |
|---|---|---|
| Removing a suppressor | Every latent failure under it surfaces at once | Empty-page crash, previously swallowed, now fails runs |
| Silent to loud | New operational states: stuck loops, alert gaps, accumulation | Poison row stalls a store; no alert; partial files pile up |
| Making retry real | Everything before the failure point is re-executed | Events re-published, or (with the dedup) lost |
| Adding a guard | The guard has a region where it does not fire | `affectedRows` check blind when r >= L |
| Adding a mitigation | The mitigation has its own failure mode | Dedup skips rows whose publish never happened |
| Routing to a failure handler | Dormant code runs in prod for the first time | `rollbackState`, `FAILED_IN_*` handling, Bull retry |

Why missed: P-2 lists "error swallowing being removed" as a *suspicious shape*
but gives no procedure. A shape with no procedure is a footnote.

Tell: the diff deletes or rethrows in a catch, adds a guard/assert, or turns a
log into a throw.

Questions:
- What else lands in this catch today? Enumerate every statement in the old
  `try` and find a normal-operation input that makes each one throw.
- Which failure handlers does this change newly route into? When did each last
  run in production? Treat them as new, unproven code.
- For each guard I add: write its predicate with variables and compute where it
  is false-negative (see Pattern 4).

### Pattern 2 — Context shift on unchanged lines

Finding 1 sits on a line that is not in the diff. The line did not change. Its
**execution context** did: an exception there used to be absorbed and now
propagates.

Why missed: diff-bound reading treats unchanged lines as out of scope. But when
a change alters error handling, return shape, ordering, or lifecycle, the
behavior of everything inside the affected scope changed, whether or not its
text did.

Tell: the diff changes how failures, results, or ordering flow *out* of a
region. Everything inside that region is now in scope.

Rule: **touching a try/catch, a return contract, or a lifecycle hook puts the
entire enclosing function, loop, and callee chain in scope.** Read the whole
block, not the hunk.

Where else it hides: changing a default, changing what a helper returns on
failure, changing a stream/transaction boundary, changing a log into a throw,
changing a timeout.

### Pattern 3 — The swallow had a reason (benign noise behind a catch-all)

Catch-alls often exist because something benign and recurring was throwing, and
someone silenced it. Un-swallowing without finding the benign source converts
noise into an outage.

Here the dominant swallowed error was plausibly not an API failure at all but
the empty-page crash. The ticket diagnosed "API errors are swallowed". The ticket
was a claim, and it was incomplete.

Questions:
- Why was this catch added? (blame/history, per P-2: this was the Chesterton
  step that was not executed.)
- Which errors reach it in a normal week? If telemetry exists, ask for the
  count. If not, say the check is unavailable and list it under "Not checked".
- Fix the benign source first, then un-suppress. State the order in the MR.

Deploy-day surfacing (HYPOTHESIS, check in prod logs): every store that was
silently failing will start failing loudly on the same day. Expect an alert and
retry burst. This belongs in the 2am revert answer.

### Pattern 4 — Detectors are claims over a domain; nobody computes their blind spots

A check, assert, guard, or comparison is a predicate over a domain of cases. A
review that confirms the predicate fires on the *example* case has not reviewed
it.

Worked example (finding 3). Input rows = r + n + L (replaced, new, lost). MySQL
reports affectedRows = 2r + n for REPLACE. The check `affectedRows < rows`
reduces to `r < L`. Incremental syncs (mostly replacements, r large) are almost
never caught. The author knew "REPLACE counts 2" and wrote it in the Details,
and still did not do the three-line algebra.

Procedure for any check the change adds or relies on:
1. Name the variables of the domain (counts by category).
2. Write the predicate in those variables.
3. Find the regions where the bad event happens and the predicate is false.
4. If any exist, it is a finding, or the check must be replaced by one with a
   second independent signal (B-2), such as the exact `Records / Skipped /
   Warnings` counters in the LOAD DATA message.

Where else it hides: row-count reconciliation, checksum/hash compares, "did the
file have content" checks, `length > 0` guards, version/timestamp equality,
health checks, idempotency keys, any `if (a === b) skip`.

### Pattern 5 — Same value, different representation at each layer

A logical value (an updated-at time, a decimal price, an id, a boolean) has a
different representation in the feed (ISO string, maybe with offset or millis),
in the driver (Date object, session timezone), and in the DB (column precision,
possibly truncating). Equality across layers is a claim that must be observed,
not assumed.

Finding 5 is this. The skill's S-2 says "read actual values" but it is phrased
about server variables, so it was not applied to *data types crossing layers*.

Tell: any `===`, `Date` comparison, `JSON.stringify` compare, hash compare,
`IN (...)` match, or dedupe key built from values that crossed a boundary.

Question: what is the runtime type and exact rendering of each side? Print
both from a real row.

Where else it hides: timezone drift, decimal vs float, int vs string ids,
collation (`Blue` = `blue`), key order in JSON, trailing whitespace,
null vs empty string vs missing.

### Pattern 6 — Mechanism assumed from reading, not from running (await-on-non-thenable)

`await writeStream.write(x)` reads like "wait for the write". `write()` returns a
boolean. The claim "write errors now fail the run" was built on that reading and
repeated in the MR description. No reasoning step can substitute for a 10-line
probe here.

General form: **API semantics assumed from names.** Streams, pipelines,
`Promise.all` with non-promises, event emitters with no `'error'` listener,
callback-vs-promise APIs, `_final` vs `_flush` ordering (this one was caught
only because a probe was run).

Rule: for every API whose async/error semantics a claim depends on, run a
probe or cite the docs. If neither, the claim goes under "assumed".

### Pattern 7 — Asymmetric evidence bar (findings need proof; clearances do not)

`review/SKILL.md` rule 1 is "No case, no finding". Nothing says "no run, no
clearance". So the review could write "fine" for the write path, the date
comparison, and the downstream marker based on reasoning alone, while any
*finding* would have required a constructed case.

Consequence: the reported residual risk is systematically understated. Every
unrun clearance is a silent finding that stayed in the maybe pile.

Fix: give clearances an evidence grade, the same way findings have one:

| Grade | Meaning | May appear in MR text as fact? |
|---|---|---|
| executed | A probe or test ran and the output was seen | Yes |
| traced | Read through the real code path end to end, including callees | Yes, with the path cited |
| reasoned | Derived from knowledge of the API or semantics | No |
| assumed | Stated without checking | No. Goes under "Not checked / assumed" |

Pairing rule: any "looks fine / handled / disarmed" statement carries a grade.
Below `traced`, it is listed under "Not checked / assumed", never in the
verdict line.

### Pattern 8 — The reviewer is the author (shared-context confirmation bias)

Standing rule 2 says "titles, commit messages, and the author's framing are
untrusted". When reviewer and author are the same agent in the same context,
the framing is the reviewer's own memory. There is nothing to distrust.

Observed effects: the review confirmed the ticket's diagnosis instead of
challenging it, spent effort where the ticket pointed (empty-file bookmark in
the saver) and not where the TL looked (the fetcher's own loop), and described
results more confidently than the evidence allowed ("no issues", "compiles
clean").

Countermeasures:
- Run a fresh-eyes pass with only the diff and the repo, no ticket text and no
  author summary. Compare its findings to the main pass; differences are the
  signal.
- Persona pass: "I am the TL, I have prod logs and the alert dashboard, what is
  the first thing I ask?" The TL's own questions in this case were
  (a) how often does this error fire in prod, (b) who is alerted, (c) did you
  trace the downstream service. All three were answerable by process, none by
  the diff.
- Verification theatre check: typecheck/compile/lint passing is evidence of
  syntax, not behavior. It may not appear as a reason to say "verified".

### Pattern 9 — Post-review edits are the least reviewed code

The dedup guard and the write-catch removal were added after the review, to fix
review findings. Each was checked only against the scenario that prompted it
(the no-`updated_at` client). Neither was run through the full matrix. The
dedup in particular introduced a new failure (partial publish then retry skips
rows, so events are lost).

Rule: **any edit made after a review pass restarts the passes for that edit.**
The review is a statement about a specific commit. Mitigations are new code and
get the full matrix, especially "Partial failure: second iteration fails".

Related: snapshot staleness. A value read before a mutation (existing records
read before the load) and used after it (to decide what to skip on retry) is a
stale snapshot. Ask of every read-before-write: what does this read mean on the
second execution?

### Pattern 10 — Failure is a state, not an event

The review treated "now it fails loudly" as the end of the story. A loud failure
is the start of a lifecycle:

| Question | Instance here |
|---|---|
| Who is told? | `FAILED_IN_BULK_SAVER`: no alert verified |
| Does it retry, and is retry sensible? | Bull `attempts: 3` re-runs a deterministic bad row three times |
| What is the exit condition? | A poison row fails every run; the store is stuck until a human notices |
| What accumulates? | Partial files in `downloads/` |
| Failure granularity? | One bad row fails a 10,000-row file |
| Who else is affected? | Queue head-of-line blocking, DB load multiplied by retries |

Rule (extends S-1): every silent-to-loud conversion lists, for each new loud
failure: alert owner, retry policy fit (transient vs permanent), exit
condition, accumulating artifacts, and failure granularity. A fail-closed
decision without an exit condition is unfinished (this mirrors the existing
fail-open rule in S-1).

### Pattern 11 — Assumptions at repo boundaries are written as facts

"The marker stays put on failure" is true only if a downstream service in
another repo does not advance it on `FAILED_IN_ADAPTER`. It went into the MR
description unqualified. The same shape: "events are consumed idempotently",
"the alert fires", "the queue retries", "the status string means X everywhere".

Rule: a statement about behavior outside the diff is either traced into the
other repo (grade `traced`), or written as an assumption with an owner and a
named check. The `mr-description` skill must carry the same rule, because that
is where unqualified assumptions become team knowledge.

### Pattern 12 — Sibling changes reviewed in isolation

The two MRs share one policy (a zero-row run must not advance the marker) and
interlock: the adapter now fails more, the saver now fails more, and each
assumes the other behaves in a specific way. They were reviewed one at a time.
No one checked the combined behavior or the deploy order.

Questions: if only A ships, what is the state? If only B? Which order is safe?
Do they double-handle or contradict each other? Is any shared status vocabulary
used differently on each side?

### Pattern 13 — Anchoring on the ticket's framing

The ticket described a failure mode. The review hunted that failure mode
deeply (zero rows in the saver, bookmark) and shallowly everywhere else
(the fetcher's pagination loop, the saver's retry semantics). The TL hunted
from the system's point of view, not the ticket's.

Rule: the ticket sets the *purpose*. The hunt scope is the **behavior of every
region the change makes executable in a new way**, not the symptom list.

---

## 3. Areas the skill does not currently cover (new hunt candidates)

These are the "similar areas". Each is a family a reviewer would walk past.

### H-1 — Un-suppress hunt (new, P-3)
Arms on: a catch removed or rethrown, a log turned into a throw, a default
removed, an error code started being returned.
Fires: enumerate throw sites inside the formerly protected region; produce a
normal-operation input for each; estimate frequency; decide fix-source-first
or accept. Output: "what else lands here" table.

### H-2 — Check blind-spot hunt (new, extends B-2)
Arms on: any added or relied-upon assertion, reconciliation, guard, equality
skip, health check.
Fires: variables, predicate, false-negative region (Pattern 4). Prefer a check
with a second independent signal.

### H-3 — Loop and pagination termination (new, universal)
Arms on: any loop whose exit depends on data: `do..while (count === pageSize)`,
cursor loops, retry loops, `while (hasMore)`.
Rows to run: empty first page; exact multiple of page size (last page full, next
empty); short page; repeated page (cursor not advancing, infinite loop); error
body returned with HTTP 200; max-iteration/timeout absent; rate-limit 429
mid-loop; page-size change by the provider.
Why: a sentinel-equality exit (`=== 500`) has a built-in boundary at the exact
multiple, and it was the second of the two TL triggers here.

### H-4 — Failure-lifecycle hunt (new, extends S-1)
Arms on: silent-to-loud conversion, new throw, new rollback, new retry.
Fires: the Pattern 10 table, completed per new failure.

### H-5 — Retry-region idempotency census (new, extends A-2/B-3)
Arms on: making a retry effective or adding a retry.
Fires: list every side effect inside the re-executed region and mark each
idempotent or not: DB writes, events, counters/metrics, files, emails/webhooks,
cursor/marker writes, external API calls, ordering assumptions. Also check the
inverse: a skip-on-retry guard that can drop a side effect that never happened
(Pattern 9).

### H-6 — Crash-consistency / ordering of state writes (new)
Arms on: any change to when state, markers, or statuses are written relative to
data writes.
Fires: for each adjacent pair of steps (data write, state write, status write,
publish), what is the persisted state if the process dies between them? Is the
resulting state recoverable by the existing retry? The `_final`-vs-`_flush`
race was this class and was found only by probing.

### H-7 — Cleanup parity on new exit paths (new, extends P-1)
Arms on: a new throw, early return, or failure branch.
Fires: every resource opened before the new exit (streams, temp files, locks,
connections, timers) must be closed or removed on it, and the old `finally`
coverage must be checked per branch, not per function. Include "partial
artifacts accumulate on disk".

### H-8 — Dormant-path activation (new)
Arms on: a change that routes failures into pre-existing handlers.
Fires: for each handler (rollback, FAILED_* status, DLQ, alert), find evidence
it has run under real conditions (tests, prod logs). No evidence means treat as
new code and review its body. Cheap check: does a test or a logged run exist?

### H-9 — Cross-boundary representation (new, extends S-2)
Pattern 5 as a hunt. Arms on any equality, dedupe, or hashing over values that
crossed feed/driver/DB.

### H-10 — Error fidelity and contract
Arms on any new throw or rethrow. Check: error carries cause and context (store
id, batch index, resource) so the alert is actionable; message text is not
matched by callers or alert rules; status vocabulary is consumed identically
downstream (C-1 across repos).

### H-11 — Retry policy fit and amplification
Arms on retry settings or newly effective retries. Deterministic failure
retried N times is wasted load; transient failure not retried is wasted
reliability. Multiply load: retries x concurrency x tenants on an already
unhealthy dependency. Backoff, jitter, and a cap are part of the review.

### H-12 — Multi-tenant blast radius of failure
Arms on fail-closed changes in shared pipelines. One tenant's poison input:
does it stall only that tenant? Does it block the queue for others
(head-of-line)? Can an operator skip it safely?

### H-13 — Sibling-change interaction and rollout order
Arms when two or more related MRs/branches exist. Matrix of
ships-A-only / ships-B-only / both / reverse order.

### H-14 — Telemetry priors
Arms on any swallowed-error removal or new alert. Name the log query or
dashboard that would give the base rate, run it if access exists, otherwise
record the exact query under "Not checked".

### H-15 — Claim ledger (new, output-side)
Every behavioral claim made in the review verdict or in the MR text appears in a
ledger with its evidence grade (Pattern 7). Claims below `traced` are
rewritten as assumptions or removed from the description.

---

## 4. Stack-level additions (js-ts and Node specifics seen in this case)

For `stacks/js-ts.md` (or a new `stacks/node-streams.md`):

- `await stream.write(x)` awaits a boolean. Real completion needs the write
  callback, `'drain'`, `stream/promises` `finished`, or `pipeline`.
- A stream with no `'error'` listener turns an I/O error into an uncaught
  exception. Check where the listener should live and whether the process
  survives.
- `Transform._flush` vs `Writable._final`: `_final` can run before `_flush`
  completes work. Never save state in `_final` when `_flush` does async work.
- `arr?.[arr.length - 1].x` breaks the optional chain midway; empty arrays give
  `arr[-1]` = `undefined`. Partial optional chaining is a recurring crash.
- `Promise.all` over non-promises and over promises created with an attached
  `.catch` that swallows.
- `finally` blocks are skipped for code after a rethrow: later `.finally()`
  chains do not run once an earlier `await` throws.
- Timers, sockets, and file handles opened before a new throw.

For `stacks/sql-data.md`:
- `affectedRows` semantics per statement: `INSERT ... ON DUPLICATE KEY UPDATE`
  (1 insert, 2 update, 0 unchanged, 1 with CLIENT_FOUND_ROWS), `REPLACE`
  (1 new, 2 replaced), `LOAD DATA ... REPLACE` (use `Records / Deleted /
  Skipped / Warnings` from the info message).
- Driver return shapes: OkPacket vs array, `info` string parsing, what the
  wrapper library passes through unchanged.
- `Date` vs string round trip through the driver, session timezone,
  `dateStrings` option, column precision (DATETIME vs DATETIME(3)).

---

## 5. Process-level additions

1. **Probe budget.** Every candidate clearance gets one probe, written in the
   report with its output. Examples: node one-liner on the empty array;
   `SELECT`/`REPLACE` against a scratch table to read real `affectedRows`; print
   the runtime type of both sides of a comparison; a scratch script that makes a
   stream emit `'error'`. Probes run in scratch space, never in the repo under
   review, which keeps the read-only rule intact. State this explicitly so
   "read-only" stops being a reason not to run anything.
2. **Evidence grades on clearances** (Pattern 7), and the grade appears in the
   hunts table next to FIRE / DISARMED.
3. **Fresh-eyes pass** with diff-only context where subagents exist; the
   persona pass otherwise (Pattern 8).
4. **Re-entry rule**: edits after a review pass restart the passes for those
   edits (Pattern 9). The report names the commit it covers.
5. **Whole-scope reading rule** for error handling, return contracts, ordering,
   and lifecycle changes (Pattern 2).
6. **Headline honesty.** The first lines of the report summary list the top
   unchecked assumptions and the highest-risk unrun clearance. "Compiles" and
   "typechecks" cannot be offered as evidence of behavior.
7. **MR text is reviewed output.** The `mr-description` skill gets a rule:
   behavioral claims require `traced` or better evidence; cross-repo behavior
   and anything below `traced` is labeled as an assumption with an owner.

---

## 6. Replay test — would the new skill have caught these?

The acceptance test for the revised skill: run it on the MR 318 and MR 149 diffs
as they were before the TL's review. Each finding must be surfaced by a named
hunt. If a finding is still missed, the skill is not done.

| Finding | Surfaced by |
|---|---|
| 1 Empty page throws | H-1 (throw-site enumeration), H-3 (empty page, exact-500), Pattern 2 (whole-block reading) |
| 2 Write promise is a boolean | Pattern 6 probe + stack note + Claim ledger |
| 3 affectedRows blind spot | H-2 (algebra: fires only when r < L), sql-data stack note |
| 4 Retry loses events | H-5 (skip-on-retry guard drops un-performed side effect), Pattern 9 re-entry |
| 5 Date vs ISO compare | H-9 + probe printing both runtime types |
| 6 Poison row, no alert | H-4, H-11, H-12 |
| 7 Partial file left behind | H-7 |
| 8 Marker depends on downstream | Pattern 11 + Claim ledger (grade: assumed, owner named) |
| (not found by TL) Alert flood on deploy day | H-14 + Pattern 3 deploy-day surfacing |
| (not found by TL) Combined behavior of the two MRs | H-13 |

Also replay on one previous review (the ENGG-3223 custom-upsert case) to confirm
the new hunts do not manufacture findings on a clean change. Standing rule 3
("silence is a valid verdict") stays.

---

## 7. Cost control — avoiding review bloat

Fifteen new hunts is too many to run on every diff. Arming conditions keep it
cheap:

- Most hunts arm only on a trigger (a removed catch, an added guard, a retry, a
  loop with a data-dependent exit). A diff with none of those arms none of them.
- The always-on additions are three: evidence grades on clearances, the claim
  ledger, and the re-entry rule. They cost lines in the report, not extra reads.
- Probes are one-liners. If a probe cannot run, the clearance is downgraded
  and listed. That is cheaper than a wrong "fine".
- Findings stay capped by `output.md`. These hunts raise the quality bar, not
  the count.

---

## 8. Updated question bank (the two-minute version, extended)

When the diff looks clean and you are tempted to approve:

1. What does this change *stop hiding*, and what was that thing really?
2. What does it newly *route into* that has never run in prod?
3. What can each check I added fail to catch? Write the algebra.
4. What happens on the second execution of everything before the failure?
5. Which of my "fine" statements did I actually run? Which did I only read?
6. What is the exact runtime type on each side of this comparison?
7. Who is told when it fails, what do they do, and how does it end?
8. Which statement in my description depends on code I did not read?
9. If a TL with prod logs reads this, what is their first question, and can I
   answer it now?
10. Did I change anything after I stopped reviewing?

---

## 9. Open questions

- Do we have a standard way to give the review read access to prod log counts?
  If not, H-14 can only produce a query, not a number.
- Should evidence grades appear in `output.md`'s findings table as a column?
  Proposal: yes for clearances, optional for findings.
- Should the fresh-eyes pass be mandatory when reviewer == author? Proposal:
  yes for any change touching error handling, retries, or state writes.
- Where do repo-specific facts live (for example "`FAILED_IN_*` has no alert")?
  Proposal: `.review.md` (`config.md`) so the skill reads it at arming.

---

## 10. Files to change when this is adopted

| File | Change |
|---|---|
| `SKILL.md` | Add standing rules: clearances need evidence; edits after review restart the passes; whole-scope reading for contract changes. Add three items to the operative list. |
| `hunts.md` | Add H-1 to H-15 with arming conditions. Rewrite P-2's "error swallowing removed" shape to point at H-1. |
| `verify.md` | Evidence grades apply to clearances as well as findings. Add the claim ledger. |
| `output.md` | Hunts table gets an evidence-grade column. Headline lists top unrun clearances and assumptions. |
| `scenario-matrix.md` | Add the loop/pagination rows (H-3), the retry-replay rows (H-5), and "mid-iteration side-effect failure". |
| `stacks/js-ts.md`, `stacks/sql-data.md` | Section 4 additions. |
| `mr-description/SKILL.md` | Rule: behavioral claims need `traced` evidence or an assumption label with an owner. |
| `review-points.md` | Add a short cross-reference to this document and the extended question bank. |

None of these have been applied. This document is the design.
