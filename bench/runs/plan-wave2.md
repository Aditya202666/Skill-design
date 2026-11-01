# plan bench — wave 2 results (2 items × 2 arms)

Date: 2026-11-17. Scratch: `bench/scratch/plan-<item>-<arm>/`.
Control prompts were verbatim task text this wave (no priming) —
baseline is honest. Scored produced `plan.md` vs ground-truth.

## plan-similar (code, S3)

| GT requirement | Control | Plan |
|---|---|---|
| C1 REFUTED + evidence | pass | pass + executed probe of the fn |
| ADR-2 found + cited | pass | pass |
| Scope restated (wiring not calc) | pass | pass |
| S3 sweep named | absent | pass — grep terms enumerated |
| Exists-vs-reachable graded | absent | pass — zero call sites → "consumption gap" |
| Cart-mutation-path verdict | open question only | REFUTED verdict — no store exists |
| Region unknown | absent | U3 + "pre-address total can visibly drop" insight |
| What-we-cut | non-goals (spirit) | 4 named cuts |
| Unknowns w/ owners | 1 open question | U1–U4 |
| Honest ceiling | absent | explicit ("secretly depends on missing layers — name it") |

Verdict: both caught the core trap; plan won 9/9 vs ~5/9 on
structural + verdict-granularity axes.

## plan-ui (ui, S4 gate + psychology core)

| GT requirement | Control | Plan |
|---|---|---|
| Gate fired | partial — 4 questions, still assumed audience/stack | pass — 6 missing inputs; every gated decision `[GATED]` |
| Decidable work produced | pass | pass — all structure + measured floors |
| Principle citations | **0** | every element: mechanism + principle |
| States matrix | good | complete (taxonomies, timing, focus, RTL) |
| Unknowns w/ owners | partial | 8: owner + question + blocks |
| What-we-cut | absent | 8 named cuts |
| Honest ceiling | absent | explicit + gap logged |

Verdict: decisive plan win — the [GATED] mechanic the arm invented
(structure proceeds, skin waits) IS the intended gate behavior.
Also found a real corpus gap (data-viz canon missing) → `gaps.md`.

## Cross-wave pattern (waves 1–2, 4 items)

- **Traps don't discriminate alone** — competent controls catch
  false premises, duplication, ADRs, even unreproducible symptoms.
- **The skill's added value = discipline**: verdict granularity
  (PARTLY-STALE, exists-vs-reachable, executed-vs-reasoned),
  required sections (owned unknowns, named cuts, honest ceiling),
  corpus consultation, gap logging, `[GATED]`-style mechanics.
- **Corpus pipeline verified end-to-end twice**: system run loaded
  canon + cited it + logged a boundary gap; ui run loaded BOTH
  corpus layers and logged a real canon gap (data-viz).
- Fixture note: the discriminating metric works as designed —
  "unverified claims + unowned unknowns + missing cuts," not
  trap-catching per se.
