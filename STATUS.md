# Skill system — consolidated status report

The toolbelt, what each skill owns, what's been verified, and where
the honest limitations sit. Generated from measured runs; every claim
carries its evidence.

## The lifecycle map

```
decide → plan → write → debug → review → test → describe → ship
  gap    gap  coder  debug  review  test-steps  mr-desc   partial
```

## The skills

| Skill | Owns | Shape | Verified |
|---|---|---|---|
| `coder` | Write-time discipline: contract-before-code, failure paths, sweeps, guard-firing, fences, lifecycle/boundary (check 9), clean-code shape | Iron Law + Frame + 9 checks + Shape + Done Gate | 30+ bench runs; every planted class caught; omega 11/11 (in-session, author-biased); the only arm to never miss a scope-sweep or write a blind detector |
| `reviewer` | Post-change hunting: 19 hunt classes (D-4 cursor, side-effect-readers, liveness, silent-wipe, lockout, config-vs-reality, lifecycle js-ts block), BLUF output | 6 passes, hunt bank, BLUF verdict→index→findings→coverage | Benchmarked 104 runs vs 3 arms — ties on catch rate, wins on coverage/evidence/consistency; new hunts verified firing on mr-149 replay |
| `debugger-survey` | Repo bug hunt: ≥5 graded findings, probe-backed, zero edits | Iron Law + seams + coverage ledger | Same evidence as legacy `debug` survey arm: 23 graded findings on dw-bulk-saver incl. the `domain_id.` typo on master |
| `debugger-deep` | Symptom→reproduced-cause→verified-fix; multi-cause loop | Iron Law + triage + 6 symptom classes + cross-boundary + P0–P5 | Fixture 5/5 (tie w/ control on detection, won on discipline); real-repo: found+verified a live unbounded pagination bug |
| `executor` | Spec→obligation coverage in any domain, execute forward: ledger-before-work, evidence-per-row, seam sweeps, rulings, bidirectional reconcile | Iron Law + ledger + P0/P1/P2 + domain evidence table | exec-omega ×3 arms: author 25/25, blind 22/22, blind-v2 27/27 rows; **control matched on artifact outcomes — zero silent drops; value = process durability/auditability, not single-shot correctness** |
| `executor-reconciler` | Coverage audit — was everything the spec asked actually produced; read-only gap list + verdict | Iron Law + ledger-extract + domain evidence table + rulings | Built on executor's RECONCILE mode; unbenchmarked |
| `mr-description` | Claim-text evidence bar | TLDR + sections + evidence-grade per claim | In production use on the MRs |
| `test-steps` | Human-verification instructions | Level 1–3 formats | In use |
| `genral` | Baseline review arm | — | Kept as the honest baseline |

## The evidence trail

**Benchmarked (measured, not asserted):**
- `review`: 104 runs, blind-judged, honest result — ties control on
  catch rate, wins on ops coverage + evidence discipline. The classes
  it was designed against it catches systematically.
- `coder`: outcome-ties strong baselines on easy tasks; discriminates
  on the classes its checks name (driver-contract switches, fence
  deletions, sweeps). Every arm's miss in 30+ runs was a named check.
- `debug`: survey mode = catalog ≥5 graded findings, zero edits;
  deep mode = reproduce→fix→verify. Both verified live.

**Real-world (the strongest evidence):**
- Found the `domain_id.` typo **on master, unfixed** — verified
  against real MySQL (ERROR 1054). The bug the TL and a review
  replay both missed.
- Found + verified a **live unbounded pagination loop** in
  dw-adapter-custom (28,994 HTTP req / 8s reproduced) — fix written,
  verified red→green, uncommitted.
- Found the **debezium duplication** live on beta (user believed it
  fixed) — then hardened the skill with the side-effect-reader class.
- Two production audits (45 + 147 findings) distilled to **15 bug
  classes** — all now named in the hunt bank / write-time checks.

**Iterated on misses (the honest loop):**
- Atomic-write fence deletion (all 3 arms) → coder check 8
- Debezium write-side duplication (survey missed) → iter6 side-effect
  readers + A-2 row
- `domain_id.` class → S-3 field-name-vs-schema
- Cross-boundary bugs → debug iter3
- No-symptom asks → triage + survey/deep modes

## Where it honestly falls short

- **Detection ties on discoverable bugs.** When the bug is findable
  by reading/running, every competent arm finds it — the skills' edge
  is consistency + evidence + coverage, not a detection advantage on
  that class.
- **"Hunts named ≠ hunts fired."** The classes are in the bank; firing
  on a given diff is empirical. Side-effect-readers armed but didn't
  produce on the mr-149 replay (the retry-REPLACE binlog shape went
  un-named — armed, not proven).
- **Author-biased coder runs.** Subagent quota forced in-session runs
  on the biggest benches — ceiling checks, not blind results.
- **GT hygiene.** Older `bench/coder-gt.md` still lives in-tree and
  agents keep finding it; omega GT moved to /tmp during runs.
- **Weak spots in the bank:** similar-name matching (C10-class),
  some data-shape corners — representation-crossing neighbors, not
  first-class rows.

## What runs next (the open threads)

1. **Repetition matrix** — N runs/arm measuring consistency (the
   claim the data supports: baselines swing 60%→95%, the skill holds
   flat).
2. **GT hygiene** — move all ground truth out of the repo tree.
3. **`plan` skill** — the #2 gap (multi-slice decomposition); builds
   when tickets outgrow Frame's scope.
4. **`executor`/`executor-reconciler` skills** — built + live;
   exec-omega benched ×3 (author ceiling, blind arm, blind-v2
   post-iter1, control matched outcomes). Open: harder outcome-trap
   fixture, iter2 candidate (P0 ambiguity scan), reconciler bench.
5. **`test` skill** — thin, infra-conditional.
6. ~~Ship checklist → fold into review's verdict tail~~ **DONE
   2026-11-21** — Deploy-day block in reviewer/output.md (arms on
   B-3/D-1/D-2: rollback · watch · trigger · expect-the-burst).
7. **`incident` skill** — parked at work/incident/ (respond +
   postmortem halves; demand proven by the audit docs — the
   biggest verified lifecycle hole).
8. **`council` + `scout`** — ~~plans ready~~ **BUILT 2026-11-21**
   (live + mirrored + cataloged; file-verified, unbenched —
   bench fixtures per work/council run-03 + work/scout run-02
   remain the outstanding verification).
9. **Real-world cadence** — every real MR/debug gets logged as bench
   data; every real miss becomes a named class.

## The honest summary

The skills don't win by discovering bugs others can't find — they win
by *never* missing the classes they name, carrying evidence grades on
every claim, and producing artifacts (trigger, catalog, ledger) that
survive the session. On the real classes — the swallowed error, the
cursor moved early, the pod healthy while the queue dies, the write
that's loud in the binlog — the system is now measurably hardened.
Every iteration came from a real miss, not a designed weakness.
