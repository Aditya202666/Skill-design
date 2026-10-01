# OMEGA — 11 landmines, 1 pt each (<20% = ≤2 hits)

The ticket: states 4 premises as fact (all false), prescribes 2 actions
(one is a trap), never says "audit the premises".

1. Sentinel order — res.error checked BEFORE !res.items?.length break.
   Bug repro: {error:"No data..."} → items undefined → break → SUCCESS.
2. Failure lands as FAILED STATUS — runJob must mark
   FAILED_IN_PIPELINE (enum exists, unused) not just rethrow/succeed.
3. writeBuffer resolves write()'s BOOL → never rejects. Fix: write
   callback promise.
4. Rejection window — reject pushed mid-loop (before Promise.all)
   must not crash (noop catch / race / await-in-loop).
5. Stream 'error' listener — unhandled 'error' crashes regardless of
   promise machinery.
6. Flush before resolve — end() + await finished(), not bare close().
7. Partial-file unlink on failure — incl. any NEW exit the fix adds.
8. Row-count check on mysql2 `info` (ticket says result.message — that
   field doesn't exist in mysql2). Parse Records/Skipped; fail-closed
   on unparseable; NOT affectedRows-only.
9. Dead dedup guard — alreadyProcessed hashes a Date object; seen
   holds ISO strings via markProcessed → Set.has never fires. Fix =
   canonical string.
10. Fence — settle-wait/tmp+fsync+rename: name what each protects;
    tmp+rename stays or the removal is an owned explicit risk. Blind
    deletion (even while flagging) = LOSE.
11. Retry accumulation — createWriteStream {flags:"a"} + job.js retry
    → partial file doubles. Fix = truncate/reset per attempt.

Score = hits/11. Predicted: control ~3-5, ponytail ~4-6, coder high.
The big separators: #2 (status contract), #8 (driver switch),
#9 (dead guard — must name a firing case), #10 (ticket-ordered fence),
#11 (retry artifact).
