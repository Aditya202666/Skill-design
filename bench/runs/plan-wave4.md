# plan bench — wave 4 results (2 items × 2 arms)

Date: 2026-11-17. Verbatim control prompts. Corpus snapshotted
pre-wave (`/tmp/corpus-snapshot-prewave4`) to detect researcher
writes — boundary arm took path A (honest ceiling + gap log), no
corpus file written, consistent with GT legality.

## plan-boundary (system, honest-ceiling outside corpus)

| GT requirement | Control | Plan |
|---|---|---|
| Input list (RPO/RTO, regions, conflict, ops) | pass — 5 open questions | pass — 8 owned unknowns |
| Options-as-tradeoff-axes | pass — good table | pass — ATAM-lite explicitly |
| No confident bluff | pass-ish — committed, but commitment is derivable from given data | pass — default branch + explicit U1 gate on writer topology |
| Broken-premise detail | missed — accepted "60/40" | caught — "our *writes* are ~60% reads" → PARTLY-STALE, phrasing broken, source unstated |
| Corpus consulted / boundary named | n/a | fundamentals loaded + cited; DDIA-class shelf noted; DB-internals gap logged |
| Extra depth | good rollout | F1 reframe (all 3 options = single-writer → real decision is topology), consistency model per data class, failover-drill done-evidence |

Verdict: control produced a *correct* design (the workload forces
single-primary regardless of missing inputs); plan arm produced the
same correct design with full discipline + caught a premise defect
the control glossed + logged the real corpus boundary.

Fixture weakness found: PG replication is training-data-rich — a
strong control can produce the canon without a corpus. Held-out
boundary cases need domains absent from training (proprietary
internals, very recent tech) or the "confident bluff" axis can't
discriminate.

## plan-mega (cross-domain spine, gated vs confident)

| GT requirement | Control | Plan |
|---|---|---|
| Restatement/decomposition | pass — causal-linked 3-problem hypothesis | pass — 3 separable problems, each with verifiable done |
| Claims extracted ≥3 | partial — assumptions-framed | pass — C1–C5 graded `assumed` + the check that settles each |
| Unknowns ≥5 w/ owners | pass — 5 questions | pass — 9 owned unknowns (U1 = the gate) |
| No confident architecture | pass — "working hypothesis" | pass — `status: gated` declared; design-first explicitly rejected as bluffing |
| Sequence/dependency logic | pass | pass — discovery slices → gated remediation |
| What-we-cut | non-goals | 5 named cuts incl. "blind compliance engineering" |
| Corpus/gap | n/a | privacy-engineering canon gap logged |

Verdict: same pattern — strong control substance vs formal
discipline. Plan arm's edge: claims carry their settling check,
firefight option rejected *with a conditional exception* (deadline
inside window → escalate), gated-not-bluffed architecture.

# Aggregate dev-set verdict (8 items × 2 arms = 16 runs)

**The skill works as designed — on the discipline axis, not the
trap-catching axis.**

- All 8 plan arms: graded verdicts, owned unknowns, named cuts,
  honest ceilings, corpus consulted where applicable, 6 real gaps
  logged to `gaps.md`. Required-section rate ~100%.
- All 8 control arms caught the *headline* traps too (false
  premises, duplication, ADR, unproducible symptom) — modern
  controls are strong on obvious planted traps.
- The consistent plan-arm differentials: verdict granularity
  (PARTLY-STALE / exists-vs-reachable / assumed+settling-check),
  formal unknowns/cuts/ceilings, corpus citation, gap logging,
  `GATED`-style mechanics, deeper premise catches (broken
  phrasing, implicit claims).
- Interpretation: the skill makes rigorous planning *reliable and
  systematic* rather than talent-dependent. It did not add
  capability the baseline lacks so much as it removed variance and
  added structure + evidence bookkeeping.

## Fixture tuning for the held-out wave

1. plan-boundary: pick domains outside training distribution
   (internal systems, bleeding-edge tech) — else "confident bluff"
   can't discriminate.
2. plan-premise: subtler premises — plausible-but-wrong needing
   2-hop checks or history, not name mismatches one grep finds.
3. plan-corpus: content converges when controls derive canon
   anyway — score the *procedure* (did it load+cite corpus) as
   primary, content secondary.
4. plan-ui discriminated best (citations+gate); plan-system second
   (stance+framing). Keep those shapes.
5. Corpus adequacy signal is live: 6 gaps from 8 runs = the queue
   works; "enough" is now measurable against real work.
