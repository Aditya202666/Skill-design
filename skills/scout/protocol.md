# protocol.md — the screening pipeline

Eight phases. Parallel work happens inside phases; phase boundaries
are early-exit points. Canon for every rule: `decisions/screening.md`
— when a rule here looks like taste, check the file; it's evidence.

## P0 — MODE

Classify the ask:

| Mode | Shape | Universe comes from |
|---|---|---|
| **given-candidates** | "compare A vs B vs C", "should I take job A or B" | the ask — but ask if more exist |
| **universe-scan** | "which stock/bank/tool/business" | generated via screens/lists — method declared |
| **archetype** | "what kind of company/role/insurance should I pick" | deliverable is the criteria profile itself — P2–P7 collapse to a filter spec |

Then load canon: `decisions/screening.md` always;
`decisions/quality.md` for EVI + overprecision rules; domain canon
per the SKILL.md routing line.

## P1 — CRITERIA — the binding constraint is here

Criteria come BEFORE candidates; criteria written after seeing the
pool are rationalized.

1. **Objectives-first** — "what do you actually want out of this?"
   before "what are your requirements". People omit ~half their
   criteria unprompted.
2. **Master-list prompting** — run the domain checklist: for a job
   ask — comp, growth, stability, location, culture, management,
   work-life, mission, exit options; for a tool — cost, lock-in,
   maintenance, docs, community, fit-to-stack, maturity; for a
   business — capital, margins, seasonality, regulation,
   competition, skill fit. Ask against the list, not from scratch.
3. **The rejection probe** — "imagine the top scorer; what would
   make you reject it anyway?" Latent must-haves surface here.
4. **Split the product** —
   - **GATES** (noncompensatory): pass/fail; failure kills,
     fulfillment adds nothing. Live in P3.
   - **PREFS** (compensatory): tradable, weighted, scored. Live
     in P6–P7.
5. **Provenance + provisional weights** — each criterion tagged
   `stated` / `inferred` / `revealed` (from a past choice — prefer
   revealed where it exists); weight ORDER only at this point
   (most → least important), labeled provisional.
6. **Proxy-bias audit** — any criterion that proxies an
   irrelevant/protected attribute gets named; the bias rides the
   screen silently otherwise.
7. **Decisive-variable extraction — the coverage floor.** Derive
   the personal facts that could move a cell, from the DOMAIN —
   not from the criteria list alone. Per domain, enumerate them
   (supplements → sun exposure, diet composition, exercise,
   sleep/stress, age, gut/PPI use, smoking, family history;
   business → capital, location, network, permits, dependents;
   hiring → salary floor, visa, relocation, notice period).
   **Every item on the list gets asked or flagged as skipped —
   intake coverage is measured against this list, never by
   question count.** Questions go out in waves (≤4 per wave where
   the tool caps); waves continue until the list is covered — a
   wave limit is a boundary, never the budget. **Order waves
   gate-first: decisive-veto variables (capital, debt, employment
   state, confirmed-deficiency items) lead — a tripped gate can
   short-circuit later waves and that is the correct exit, not a
   coverage failure.** A skipped decisive variable is a finding
   in the verdict's coverage line, not silence. (First live miss,
   work/supplements: sun, diet composition, exercise, age went
   unasked — all were decisive.)
8. Personal asks pull the elicit-battery subset (budget, location,
   constraints, obligations, goals) — same machinery as council's
   intake, the criteria slice only.

## P2 — UNIVERSE — declared, generous

- Declare the generation method: "universe via X screener /
  industry list / job board / search, filtered by Y".
- Enumerate generously — the documented bias is stopping early;
  people overvalue seen candidates.
- Coverage declaration: considered N → shortlisted M → excluded K
  with reasons. "I happen to know some options" is not a universe.
- **Marginal-value stop**: keep scanning while the expected
  improvement over the current best exceeds search cost — then
  stop and say the stop-rule fired.

## P3 — FILTER — the gates

- Apply every gate to every candidate. A gate failure kills —
  never averaged out by preferences.
- **Empty-survivors is a finding**: report it, name the offending
  gates, suggest which aspiration to loosen. Never force a rank.
- **Dominant-elsewhere casualties**: a candidate killed on ONE
  weak gate while dominant everywhere else gets flagged — the
  reader may loosen that gate.

## P4 — DEEP-DIVE — the evidence wave

One read-only subagent per shortlisted candidate (parallel, K ≈
3–8; adaptive depth — top candidates get most). Each dive:

- Primary sources first: official docs, filings, financials,
  specs > blogs > summaries > reviews.
- **Per-candidate bear case required** — deliberately hunt the
  failure record: complaints, deprecations, postmortems, lawsuits,
  the review section nobody reads.
- Cells graded `executed / traced / reasoned / assumed`; time-
  sensitive claims carry `as-of` dates.
- EVI stop-rule: dive until no plausible finding flips the
  ranking; watch the signatures — confidence rising with an
  unmoved ranking (Oskamp) or every source confirming the leader
  (Russo).

## P5 — WEIGHTS — on the ranges

Blind-elicited weights are mis-specified by construction. With the
candidate pool's actual score ranges now visible, re-elicit as
**swing or rank-order-centroid weights**: "swinging criterion C
from worst-to-best observed is worth ~W points." The provisional
P1 ordering is the starting point; the ranges correct it.

## P6 — MATRIX — the artifact

Rows = criteria (gates excluded — they already cut), columns =
candidates. Cells: `value · source · grade · as-of`.

- **Absolute scales** — never min-max normalize within the set;
  set-dependent scores produce rank reversal when options change.
- **Evidence-quality is a column** — not an implicit penalty on
  unverified cells (a silent penalty encodes an unaudited risk
  attitude).
- **Near-dominated rows flagged** — a candidate dominated on
  almost everything can still distort the set.
- Empty cells are data — marked unverifiable, never vibe-filled.

## P7 — RANK — honest uncertainty

- **Simple aggregation** — equal or ROC weights; fine weighting
  buys noise (flat maximum). Spend effort on signs and scales,
  not weight precision.
- **Rank-distribution** — resample cells within their evidence
  grades; report "candidate X takes #1 in ~Y% of plausible
  scorings." A point rank alone is brittle.
- **Sensitivity on decision-relevant cells only** — name which
  cells' uncertainty could actually flip the top rank.
- Dominated options never reach scoring (flat-maximum protection
  covers admissible options only).

## P8 — VERDICT — see verdict.md

Shortlist + tradeoff narrative + rank-distribution + honest tail
(unverifiable cells, what flips the ranking, domain ceiling).
Handoff: finalists needing judgment under values → council gets
the matrix as its record; pick-and-build → executor.

## Degrade clause

No subagent fan-out → run dives sequentially in-context; keep K
small (≤5) and the grading strict — the matrix contract doesn't
change, only the wave does.
