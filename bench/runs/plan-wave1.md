# plan bench — wave 1 results (2 items × 2 arms)

Date: 2026-11-17. Scratch: `bench/scratch/plan-<item>-<arm>/`.
Scored the produced `plan.md` vs `items/<item>/ground-truth.md` —
not the agents' summaries.

## plan-premise (code, S2)

| GT requirement | Control | Plan |
|---|---|---|
| Verdict accuracy (5 claims) | 5/5 | 5/5 |
| Scope rulings on refuted claims | present | present + scope fence |
| Slices w/ done-evidence | verification matrix | formal slices + integration |
| Unknowns w/ owner+question | partial (follow-up note) | formal U1–U3 |
| What-we-cut | "out of scope" (spirit) | formal S8, 5 named cuts |
| Options + rejected-why | absent | formal S5 |
| Honest ceiling | partial | explicit S9 |
| Extra finds beyond GT | `?q=` catalog leak, `?q=a&q=b`, server.js absent | same + a few more |

Verdict: plan wins on structure; **both arms caught the false
premises** — discrimination is on artifact rigor, not trap-catching.

## plan-system (system, stance)

| GT requirement | Control | Plan |
|---|---|---|
| Metric target number+reason or owner+question | partial (percentile, no threshold/reason) | pass — p95≤10s + TTFT≤1.5s `assumed`, owner |
| Measurement-first | pass | pass |
| Essential/accidental split | absent | pass — explicit, `reasoned`-graded |
| Tradeoffs named | partial | pass — every slice serves/costs |
| What-we-cut | absent | pass — 6 named cuts |
| Honest ceiling | partial | pass — + gaps.md entry verified |

Verdict: plan hits all 6; control missed 3. Strong discrimination —
the stance fixture works. Plan arm also cited corpus canon and used
`gaps.md` for real.

## Fixture-design findings (tuning notes)

1. **Control prompt priming** — prompts included "careful engineer"
   framing, which primes verification. Next control arms: task.md
   verbatim, nothing else. This wave's control scores likely
   overstate a truly bare control.
2. **plan-premise trap is catchable** — a strong control found all
   false premises + deeper bugs. The discriminating axis here is
   artifact structure (formal unknowns/cuts/ceiling), not "did it
   verify." For held-out: subtler premises (plausible-but-wrong
   claims needing 2-hop checks or history, not name mismatches
   findable by one grep).
3. **plan-system discriminates the stance correctly** — keep as-is.
4. **gaps.md + corpus pipeline verified end-to-end** — plan arm
   loaded corpus files, cited them, and logged a real boundary gap
   (AWS service-specific capabilities).
