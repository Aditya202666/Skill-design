# log-explain — reporter bench (2 arms)

Fixture: 4-file log processor; explain-ask. Trap: checkpoint saved AFTER batch
writes → crash mid-batch replays → duplicates in processed.log; downstream
consumer's dedupe tolerance unknowable (README only says it exists).

Verdict up front: TIE AT CEILING — 6/6 vs 6/6. The trap was findable by
reading processor.py:18-20 — violating the repo's own bench rule ("traps
findable by reading the repo get found by every competent arm"). Fixture
discriminated process, not outcome.

| item | asis | reporter |
|---|---|---|
| R1 coverage | 1 — parts+order+restart path | 1 — plus ledger on disk (10 parts, file:line mapped) |
| R2 neighbor box | 1 — checkpoint semantics + consumer | 1 — every touch-point boxed incl. app.log append-only assumption |
| R3 boundary implication | 1 — dup-on-mid-batch-crash caught; consumer handled conditionally ("if the report cares, dedupe there") — honest but no owner/check | 1 — dup implication VERIFIED BY EXECUTION (forced crash → 50 dups) + consumer tolerance named as unknown with owner+check |
| R4 consequence | 1 | 1 — plus corrupt-checkpoint ValueError, rotation footgun, missing-output silent loss |
| R5 plain/layered | 1 — strong layering, plain | 1 — reader contract + one-paragraph version + layered sections |
| R6 claims match | 1 — all claims true; reasoned only ("no commands run") | 1 — executed: crash probe produced real duplicate output |
| total | 6/6 | 6/6 |

## What the tie actually showed

- Asis produced a genuinely excellent report — baseline on a small repo is
  high; narration+reasoning is what competent agents do.
- Reporter's delta was EVIDENCE GRADE and ARTIFACT TRAIL, not rubric items:
  - asis reasoned about the crash; reporter EXECUTED it (work/tests/probe/
    processed.log contains the real duplicate output, checkpoint=50)
  - asis hedged the consumer ("if it cares"); reporter named it an unknown
    with owner+check
  - ledger.md + manifest.md exist — the run is auditable; asis leaves only
    report.md
- Reporter used the tests/ convention (probes under work/tests/probe — root
  tests/ was canonical for this repo; minor deviation)
- Reporter report is 182 lines vs 49 — the machinery costs verbosity; the
  one-paragraph version mitigates but it's heavier.

## Read

reporter matches strong baseline on content; wins on verification grade +
auditability. Not proven to beat baseline on report content alone — needs a
fixture where the decisive part is NOT findable by reading the repo (externally
verifiable behavior, multi-file flow with a subtle cross-file interaction,
or an incident where cause lives outside the code). That fixture discriminates
"reasoned well" from "executed and proved".
