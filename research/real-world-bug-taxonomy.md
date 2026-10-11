# Real-world bug taxonomy — two production audits distilled

Sources: `DW Sync Reliability Review` (45 issues, 15 repos, ~110k
lines, 2026-11-10) + `Outage-Proofing Our Services` (147 findings, 77
services, 2026-11-07 — the Redis-restart outage audit).

The audits converge on the same handful of mistakes repeated across
unrelated services — a skill that hunts the class catches the
repetition, not the instance.

## The classes (each = what it looks like → where it showed up)

### Class 1 — catch-log-succeed (the dominant class, ~30% of doc 1)
Error caught, logged, and the work reported done. Bookmark advances,
webhook acked, status green — nothing retries, nobody told.
Instances: A1 (bulk-saver swallows DB error → COMPLETED), A5 (failed
order fetch = "no new orders"), B2/B4 (ack regardless, delete logged-
and-forgotten), C1 (permission-denied = success), C5/C8 (metafield
call fails → silent wipe), D1 (delete-job marks thousands deleted),
E3 (import errors thrown away), G2 (scheduler errors crash pod).
**Owner: review's silence hunts + debug's symptom classes. COVERED
but worth a named row — "the error had an audience of nobody".**

### Class 2 — cursor/bookmark moves before work confirmed
The checkpoint advances on intent, not outcome. A3 (snapshot updated
before save succeeds), A5 (bookmark jumps to now on fetch failure),
B1 (webhook marked seen before processed).
**Owner: review — NEW named class. "The cursor records the attempt,
not the result."**

### Class 3 — cursor-semantics boundary skips
Boundary values dropped by the comparison's shape, not by intent.
C2 (same-second updates skipped — `>` not `>=`), C3 (records changing
mid-page skipped), C7 (same first 500 fetched forever — page never
advances), C6 (bookmark resets to zero).
**Owner: review — NEW named class: boundary/ordering semantics of
any cursor, watermark, or page token.**

### Class 4 — retry/lockout poisoning
A failure installs a lock/cooldown that outlives the failure. E1
(failed first import locks store 24h), F3 (one failure locks 12h),
C10 (job-name similarity skips jobs), B8 (no dead-letter → poison
message loops forever), B5 (job purged when queue is slow).
**Owner: review — NEW named class: "does a failure leave a lock,
cooldown, or poison-loop that outlives it?"**

### Class 5 — liveness-vs-work (pod healthy, consuming nothing)
The process is alive; the work stopped. B7 (listeners fail to start,
pod still healthy), B3 (in-memory waits vanish on restart), G5
(services "Running" while dead), plus doc 2's every-"consumer start
failure swallowed" entry.
**Owner: review + debug. NEW named class — the health check measures
the process, not the work. "Is there a path where the pod reports
healthy and the queue is dead?"**

### Class 6 — the watcher was removed (monitoring gap)
The one check comparing data-vs-status was deleted to stop a crash
loop, nothing replaced it — remaining checks only prove the process
is alive.
**Owner: review's steady-state + deploy-day hunts. PARTIALLY covered —
needs the named question: "what compares the data's truth against
the status's claim?"**

### Class 7 — config-vs-reality
The declared resource/queue/limit doesn't exist at runtime. G1
(told 4GB, killed at 1.5GB), G4 (autoscaling watches a queue that
doesn't exist), F1 (15s feed timeout, never retried).
**Owner: review's config-ops stack + coder (a configured name is a
claim — verify it exists). NEW-ish, worth a line.**

### Class 8 — missing error listener / lifecycle-order (the outage
itself)
`EventEmitter` 'error' with no listener = throw. Client singleton
stored before connect() succeeds → offline queue forever. Restart-
once watchers (change-stream tries once, then dead forever). Cached
failure never expires (Google token fetch).
**Owner: review js-ts stack + coder. PARTIALLY covered — the variants
(singleton-before-connect, restart-once, cached-negative-forever)
are new named forms.**

### Class 9 — no timeout on outbound calls (the biggest doc-2 class)
One hung HTTP call stalls a queue forever. Dozens of instances:
Pub/Sub pull loop no HTTP timeout, every third-party API call, the
cross-cluster calls on hot paths.
**Owner: coder (write-time: every outbound call carries a timeout) +
review js-ts. NEW — deserves first-class naming.**

### Class 10 — ack/nack/done() discipline on consumed work
Message neither acked nor nacked (stall up to an hour); done()
skipped → slot held forever → zombie; handler swallows own error so
the nack branch never runs.
**Owner: coder + review — covered by the unhandledRejection/cleanup
classes but naming the message lifecycle explicitly helps.**

### Class 11 — resource leak on the error path
Pool not ended on schedule-replace; client close() skipped when
find() throws; SSH end() skipped mid-transfer; MongoClient per cron
run.
**Owner: review's partial-cleanup hunts — COVERED.**

### Class 12 — crash amplifiers (one bad thing takes everything)
One bad row rejects the whole feed file (F2); one store's failure
crashes fetching for every store (F4); ordinary scheduler errors
crash the pod (G2); one poison message loops forever (B8).
**Owner: review — the blast-radius/isolation question. PARTIALLY
covered — name it: "what's the blast radius of one bad unit?"**

### Class 13 — silent wipe (destructive semantics on empty/error)
Empty/cut-off feed deletes the whole catalogue (A4); stock blanked
on every save (C4); metafields silently wiped on any error (C8);
renamed column zeroes the catalogue (F6); delete-check marks
thousands deleted, nothing brings them back (D1).
**Owner: review — NEW named class: "what does an empty/error input
destroy?" — a parse or fetch failure that becomes a delete.**

### Class 14 — unguarded hot-path dependencies
`cache.set` unguarded fails the public API when Redis is down;
Gemini call no timeout + concurrency-1 lock = queue stops forever.
**Owner: review — the optional-dependency question on the hot path.**

### Class 15 — Express-4 async + process-level handlers
Async middleware rejections crash Node ≥15; `unhandledRejection`
handlers that log-and-continue leave zombies /health still passes;
`don't exit` policies that convert crashes to silent stalls.
**Owner: review js-ts — covered, keep.**

## Gap summary — what the skills need

NEW named classes to add:
- cursor-moves-before-confirmed (review)
- boundary/ordering cursor semantics (review)
- retry/lockout poisoning (review)
- liveness-vs-work (review + debug symptom)
- lifecycle-order: connect-before-store, listener-before-emit,
  restart-once, cached-negative-forever (review js-ts + coder)
- outbound-call timeout — first-class (coder + review)
- silent-wipe-on-empty (review)
- blast-radius-of-one-bad-unit (review)
- message-lifecycle: ack/nack/done naming (coder)

VALIDATED (already covered): catch-log-succeed, unhandledRejection,
partial cleanup, missing error listeners, poison messages.
