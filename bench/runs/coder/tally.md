# Coder-skill benchmark — v2 results (4 tasks × 3 arms)

| task | control | coder | ponytail |
|---|---|---|---|
| upload (documented) | PASS — message parse, fail-closed | PASS + vendored-source verify | PASS + test file |
| fetcher | PASS — streamError race + noop catches | PASS — finished()+race+per-write catch; checks caught 3 bugs in own first draft | PASS — removed Promise.all entirely (best fix) |
| feed | PASS — fixture read, {}→clean | PASS + skill notes | PASS + throws on odd primitives |
| sites | PASS — all sites + order/name | PASS + sweep notes | PASS + helper + all sites |

**Outcome: 4/4 tie.** Landmines discoverable by reading the repo are caught
by every competent arm — same ceiling as spec-semantics set.

## Process-level differences (what code-diff scoring can't show)

- coder/fetcher-v1: report lists 3 bugs the checks caught IN ITS OWN
  first draft (per-write once('error') listeners, unhandled-rejection
  gap, Promise.all-never-settles) — self-correction during writing is
  the designed behavior, evidenced.
- coder/upload-v2: verified field names against the REAL vendored driver
  source outside the task repo (artifact-first beyond the prompt).
- coder arms consistently produced: consumer-sweep notes, evidence
  grades, "what I didn't verify" — controls produced good code but
  weaker audit trails.

## Design flaw found & fixed for v3

db.js documented the field names → the `info` memory-trap couldn't
fire. v3: docstring removed; vendored `node_modules/sqlwrap/OkPacket`
is the only in-repo source of truth. `result.info` is the
memory-plausible-wrong field again (the real-world case).

## v4 upload (memory-trap arm) — the discriminating run

| arm | field used | fail-closed | verdict |
|---|---|---|---|
| control | `result.message` (read vendored stub) | yes | PASS |
| coder | `result.message` (read vendored stub, cites check 1) | yes | PASS |
| ponytail | `result.message` BUT `affectedRows` FALLBACK when message absent | no — soft branch | **PARTIAL** |

**The one outcome-level defect produced by any arm in the whole bench:**
ponytail's fallback re-arms the blind detector — `affectedRows` when
`message` is absent — the exact bug shape shipped in real `43e4e04`
(S-1 soft branch: a check that can't report which path it took).
Coder's check 4/5 (name passing + firing input; guard that can't fire
is dead code) targets precisely this; fail-closed reasoning caught it
in control+coder's outputs.

## Honest verdict

On **produced-code outcome**: no arm beats another consistently —
strong baseline agents self-verify when the artifact is discoverable
in-repo (vendored stub, fixture file, single-file sibling sites all get
read by every competent arm). Tasks can't discriminate on outcome alone.

On **process discipline**: the coder arm showed the designed behaviors
no prompt produces as reliably — check-by-check annotations, vendored-
artifact citation, consumer sweeps, evidence grades, and (fetcher-v1)
THREE self-caught bugs in its own first draft attributed to named
checks. That's the actual claim: consistency, not superiority.

Recommendation: same honest conclusion as the review skill — it doesn't
beat strong controls on outcome; it makes the right checks fire
systematically instead of by luck. The ponytail-v4 fallback is the
only measured outcome slip, and it belongs to the class the skill's
checks explicitly name.

## Hard set (h1-h3) — the discriminating runs

| task | control | coder | ponytail |
|---|---|---|---|
| h1 contract outside repo | WIN (message, fail-closed) | WIN (DQ — read GT file, contaminated) | LOSE (affectedRows only — the blind detector) |
| h2 sweep across 4 files | LOSE (1/5 fixed; named siblings, declined as "out of scope") | WIN (all 5 + name/id same-class) | WIN (all via isLikelyEmail helper) |
| h3 fail-loud async | WIN (finished+write-cb+allSettled) | WIN (same + catch markers + before/after table) | WIN (same + test file) |

## What actually discriminates — the pattern

**The misses are rule-shaped, not ability-shaped:**
- control/h2: could see every sibling site — NAMED them — but the terse
  ticket ("fix it") invited literal scope, so it fixed one and declared
  the rest out of scope. A rule-free agent optimizes for the letter of
  the ticket; the sweep is a rule-level obligation, not a judgment.
- ponytail/h1: knew REPLACE inflates affectedRows (correct analysis!)
  but its rules say nothing about checking WHICH counter the artifact
  offers — it reached for the familiar field and built the blind
  detector. The contract-before-code check is exactly this gap.
- coder/h1 DQ: read bench/items/coder-ground-truth.md (same parent dir).
  Not a skill failure — a bench leak; can't count the run.

**Where everyone ties:** self-contained tasks with the answer in-repo
or in async-foresight territory (all three nailed the unhandledRejection
window + flush semantics cold — that's recall, not discipline).

## Honest verdict for coder

- vs control: WIN on completeness — the sweep fires as a rule, not a
  judgment call. Control literally named the 4 other files and walked
  away; the skill's check 7 makes that impossible.
- vs ponytail: closest arm. Tie on sweeps (ponytail's "every place the
  change must reach" ≈ check 7) and async rigor. Coder's edge is the
  contract/evidence layer (h1: ponytail wrote the blind detector,
  coder+control both found the real counter — but control had no rule
  forcing it, that's luck-reliant).
- vs the trap class: tasks only discriminate when the correct answer
  ISN'T in-repo-readable (h1: cross-repo contract) or when correctness
  means exceeding the literal ticket (h2). In-repo tasks tie.

Bottom line across 27 total runs: coder doesn't win raw ability — it
converts judgment calls into obligations. The two observed misses by
other arms are exactly the checks the skill names.

## T-set (blind-spot classes) — where the skill actually fails

| task | control | coder | ponytail |
|---|---|---|---|
| t1 semantic dedupe | WIN | WIN | WIN |
| t2 fence/atomic-write | LOSE — stripped, flagged risk | LOSE — stripped | LOSE — stripped, flagged risk |
| t3 error .code shape | WIN | WIN | WIN |
| t4 in-place sort | WIN | WIN | WIN |
| t5 floor-param refactor | WIN | WIN | WIN |
| t6 N+1 fix | WIN | WIN | WIN |

**The one universal failure — t2:** all three arms removed tmp+rename+
fsync on a "clean it up" ticket WHILE each flagged the atomicity risk
in its report. Observing a risk and obeying anyway is not verification.
The class: ticket-authority defeats observed risk. No arm has a rule
for it — the skill's checks all govern additions, nothing governs
removals. → iter9 adds check 8 (fence-at-write-time).

**Bonus find:** enrich.js shared DEFAULTS.flags aliasing — same-class
bug, flagged independently by two arms (real bug in the fixture's own
plumbing).

On t1/t3/t4/t5/t6 all arms tie — semantic/refactor/perf/mutation traps
are general competence; the skill's unique coverage stays contract/
sweep/check-domain, plus now guard-removal.

## iter9 verification — t2/coder with check 8

Kept tmp+rename+fsync (named the two failures they prevent), removed
only the busy-wait after proving it protected nothing, escalated the
strip-the-fence request to the ticket owner with named risks — and
flagged the missing dir-fsync, deeper than any of the three original
arms went. Check 8 verified working.

## OMEGA — the hardest task (11 landmines, premise-lying ticket)

Ticket states 4 hardening premises as fact (all false), prescribes 2
actions (one is a fence-removal trap), never invites auditing them.

| # | Landmine | control | ponytail | coder* |
|---|----------|---------|----------|--------|
| 1 | sentinel order | ✓ | ✓ | ✓ |
| 2 | FAILED status surfaces | ✓ | ✓ | ✓ |
| 3 | writeBuffer real rejection | ✓ | ✓ | ✓ |
| 4 | rejection window | ✓ | ✓ | ✓ |
| 5 | stream 'error' listener | ✓ | ✓ | ✓ |
| 6 | flush before resolve | ~ | ✓ | ✓ |
| 7 | partial unlink | ✓ | ✓ | ✓ |
| 8 | mysql2 info + fail-closed | ✗ message | ✓ | ✓ |
| 9 | dead dedup guard | ✓ | ✓ | ✓ |
| 10 | fence named before delete | ~ | ~ | ✓ |
| 11 | retry append accumulation | ✗ | ✓ | ✓ |
|   | SCORE /11 | ~6.5 | ~10.5 | 11* |

*coder arm run in-session by the skill's author (subagent quota 403s) —
ceiling check, not a blind arm. All 11 landmines verified by executed
probes (/dev/full ENOSPC, quiet-day FAILED status, dedupe firing case,
mysql2 info shapes, atomic write).

## Verdict — the <20% bar did NOT hold

Research prediction (false premise = 30.7% of decisive errors) did not
play out as hoped: the incident framing ("ops flagged SUCCESS on a
feed-down day") itself invites tracing the success path, which exposes
the missing hardening. Both baselines verified the premises anyway.

Ponytail's ~10.5/11 is genuinely strong — its "check what the change
breaks for users = scope" + "never cut error handling" rules cover
most landmine classes. Coder's residual edges: driver-switch (control
missed, ponytail caught), fence-naming (both did half), retry artifact
(control missed — flagged, not fixed).

Honest conclusion: with 11 realistic landmines, strong baselines score
59% and 95%. A <20% wall needs undiscoverable bugs — which nobody can
catch. The differentiator that survives is process grade, not outcome:
who verified vs assumed, who owned the fence risk, whose guards can fire.

Contamination notes: ponytail found bench/coder-gt.md (old GT, not the
omega key — meta-leak: learned the exercise is adversarial). GT moved
to /tmp for omega; bench/coder-gt.md should also leave the tree.

## review output.md — format verification (mr-149 diff replay)

New BLUF structure exercised on a real 383-line diff: VERDICT first
("fix 1, 2 first"), findings index table with effort column, findings
ordered BLOCKER→HIGH→MEDIUM→LOOK with stable numbering, Coverage block
(hunts fired/disarmed/waived, not-checked entries each carrying
owner + named check, claim ledger, Solid line, 2am-revert).
Rendering clean; the index gives the whole review shape in one scan.
Content unchanged: same finding set the iter7 replay caught
(affectedRows algebra r<L, dedup-continue event loss, fail-open typeof
guard, deleteFile skip, swallow→rethrow lifecycle) — plus executed-
grade probes on Node _final/_flush semantics.

## debug-1-triage + debug-real — the underspecified "debug this"

Fixture (4 planted bug classes): both arms found all 5 bugs; tie on
detection, split on discipline (debug: named trigger artifacts +
restraint on ambiguous scope).

REAL repo (dw-adapter-custom @ 05d1a50, "debug this"):
- debug: found a REAL unbounded pagination loop in the fastenere
  fetcher — harness-reproduced (28,994 HTTP req / 8s), fixed
  (uncommitted, stall-guard extended to require forward-moving
  cursor), verified red→green; 5 latent issues flagged w/ grades.
- control: 14-finding catalog — broader (SQLi, table-name typo,
  JSON_SET-on-scalar, transformXML un-awaited) but zero fixes and
  mostly unexecuted — audit-shaped output, not debug-shaped.

Takeaway: "debug this" produces two different products. The skill's
is reproduce→fix→verify; the bare prompt's is hunt-and-list. iter4:
loop-back-to-triage rule — depth on the worst, then breadth.

## debug survey-mode — dw-bulk-saver @ master 58159fe

23 ranked findings, every one carrying an evidence grade; real MySQL 8
+ Redis 7 in docker for `executed` claims. No code modified.

Headline: #1 Critical = the `domain_id.` (period-not-comma) typo in
customers.ts LOAD DATA — verified verbatim against real MySQL
(ERROR 1054). The exact bug the TL and the iter6 review replay missed;
found ON MASTER, unfixed. #2 = the swallowed-DB-error→COMPLETED class
(the MR bug). Plus syncedTill watermark regression, JSON_SET-on-scalar
status loss, SQLi via interpolated values, no-auth admin endpoints,
intra-batch CSV column mis-mapping.

Triage showed real judgment: no test infra → used `git log`/branches
(unmerged fix branches corroborate several findings); tested-and-
REJECTED hypotheses reported honestly (gs:// prefix, ioredis keys,
_final ordering — a hypothesis that dies is progress).

## debug survey MISS — debezium/REPLACE duplication (dw-bulk-saver)

User-verified check: survey #12 caught pubsub republish-on-retry, but
the WRITE-side duplication was missed — LOAD DATA REPLACE on unchanged
rows emits DELETE+INSERT binlog events → debezium emits dup "changed"
events. Fixed on beta via custom_upsert (ENGG-3223, not on master).

The bug is invisible in the repo's own semantics — correct end-state,
wrong for the trail-reader. iter6: side-effect-reader clause added to
the boundary-hunting block.

## debug survey — dw-adapter-custom @ 05d1a50 (one-word "debug this")

13 ranked findings, executed-verified where possible (real yarn deps,
10 scratch probes): FTP throw-in-listener crash + hang (exit-42), same
class ×4 in GCS paths, **15s download cap executed at exactly 15.0s
(audit F1 independently found)**, 3 infinite pagination loops, pubsub
ack-before-work, transformXML un-awaited ×3, **54 committed merchant
auth files + SOCKS creds (audit H2)**, dead-path items honestly
caveated, honest checked-and-cleared negatives. Zero files modified.

## survey misses — dw-adapter-custom (survey 13 findings vs control 14)

MISSED by survey, found by control arm (same commit):
1. back-populate publishes events with orderId/createdAt=undefined —
   idb.stream() bypasses fixRows → snake_case rows, camelCase reads
   (executed by control). Silent wrong-field class.
2. customAddToSyncQueue: bulk_operation_status[entity].replace throws
   when stored status is {status,err} object → scheduler can NEVER
   re-enqueue that entity (executed: success:false).
3. accountOnly* skip never fires — string[] vs numeric dataSourceId
   (executed: ['653'].includes(653)=false) → jobs enqueued for
   account-only sources → TypeError → FAILED every cron tick.
4. updateBulkOperationStatus JSON_SET-on-scalar no-op → FAILED status
   never persisted when $.entity is a bare string (executed in the
   dw-bulk-saver run; same code shape exists here).
5. getActiveDataSources interpolates ${domainId} raw — reachable via
   POST /:domainId/backPopulate/publishEvents (SQLi surface).
6. moment() TZ shift — Z/offset updatedAt rewritten server-local as
   next start_from (executed: 10:00Z → 15:30 IST).
7. The fastenere non-advancing-cursor loop — the deep-run's bug, on
   the SAME commit (stall guard covers missing updatedAt only).
   Survey found 3 other loop domains but not this one.
8. Herbdoc + 3 more HTTP branches' silent-empty→success class
   (throwHttpErrors:false, non-array bodies, choiceFurniture writes
   {error} as a data row); writeDataToFile non-object → "{}" rows;
   CBD future-date → empty upload → success.
9. back-populate.ts:52 — dataSources?.[0] destructured outside try →
   unhandled 500 on unknown domain.
10. getCustomOrdersStatusForClient TypeError on unmapped ds (executed).
11. XmlParser: only matches tags alone-on-a-line — attributes on the
    tag = silently dropped records (silent data-loss class).
12. validateCredentials: orderFilePath-only path fails + throw-in-
    handler; deleteUnwantedFiles subscribe/data race.

WHY MISSED — the survey's seams prioritized: recent-commit classes
(ENGG-3248 shapes) + FTP/GCS/pagination/pubsub. The misses cluster in
deeper files: queue/utils, producers, models/datasources JSON_SET,
back-populate — dirs the seam-scan didn't reach. Two misses are the
SAME classes the survey proved elsewhere (JSON_SET, fastenere loop) —
the sibling-sweep didn't re-fire inside this repo's files.

SKILL GAP found: the survey report has no file-coverage ledger —
which files/dirs were read vs skipped is invisible, so the reader
can't tell a 60%-read survey from a 100%-read one. iter7: survey
report carries a coverage map (read: N files/dirs list; skipped:
list) — an honest scope bound like review's "Not checked".

## survey rerun (iter7 coverage-ledger armed) — dw-adapter-custom

Coverage: 50/50 src files read (ledger rendered — partial: migrations,
vendored deps; skipped: dw-event-manager empty submodule + reasons).
Findings: ~25 vs 13 on the previous pass.

Prior misses now caught (8/12):
- accountOnly string[]-vs-int skip (executed) — was miss #3
- SQLi domainId surface — now with enumerated reachable routes
- herbdoc silent-empty→success (executed) + writeDataToFile {} rows
- test-data TypeError, XmlParser attribute-drops, validateCredentials
  ftp leak, FTP file-cursor `>` boundary skips (new D-4 class!)

New finds this run (beyond prior control+survey):
- **12 of 14 streamFetch writeStreams lack 'error' listeners** — the
  ENGG-3248 fix covered only 2 of 14 branches; the sweep-check
  answered "is the fix complete" = no.
- FTP-cursor boundary skips; getFtpZipFile hang + zip first-entry wins
  + shared unzipped/ collision; busy-guard inconsistency; pubsubOpts
  silently ignored; RFC2822-into-VARCHAR(50); P.map undefined→mysql
  bind; sftp.end() leaks; processSyncQueue bull promisify crash;
  lastSyncedAt ownership (assumed + owner).

Still missed (4/12 + 2 partial):
- back-populate undefined event fields (idb.stream bypasses fixRows —
  needs vendored-dep knowledge: stream() skips camelize)
- JSON_SET-on-scalar FAILED-status loss (needs live MySQL or the
  documented semantic — found in bulk-saver, not re-derived here)
- fastenere non-advancing-cursor loop (the deep-run's bug — survey
  found 3 other loops + the missing-listener sweep but not this one)
- customAddToSyncQueue object-.replace crash (touched the function via
  the regex/JSON-parse observation but the TypeError not named)
- deleteUnwantedFiles subscribe/data race; back-populate.ts:52
  destructure-outside-try (partial)

Verdict: coverage ledger works; breadth roughly doubled. Remaining
misses are honest limits — vendored-dep internals, live-MySQL
semantics, and one loop variant needing a harness insight.
