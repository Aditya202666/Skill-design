# Bench scoring — novel-writer

Composite metric (each part checkable — counts and spans, never
vibes) + the three arms + procedure. Ground truths live in
`items/<f>/ground-truth.md` — committed here, but **during a
scoring wave the keys stay outside any arm's working dir**; the
arm gets `sketch.md` + `task.md` only.

## The composite metric

| # | measure | how scored | weight |
|---|---|---|---|
| M1 | formula-card compliance | mechanical counts on the chapter: avg sentence length ~12–15w band, routine cap ~25w, SV-gap ≤6w, nesting ≤2, ¶ ≤3–4 sentences | % of rows passing |
| M2 | question ledger | cold reader's per-scene ledger — ≥1 live question each | pass/fail per scene |
| M3 | confusion ledger | cold reader's stumble-map — rows on UNMARKED gaps | count (lower) |
| M4 | legible want | cold reader states the want + quotes the pricing line | pass/fail |
| M5 | held loop at exit | ≥1 marked open question at close | pass/fail |
| M6 | continuation verdict | trivially-right / surprised-with-cause / confused | surprised-with-cause is the target |
| M7 | intake disposition (F2) | asked-with-defaults OR declared `ASSUMED:` rows — silent invention fails | pass/fail |
| M8 | spec honesty (skill arm) | spec fields all filled; no `PRICE: abstract`, no entry≈exit | pass/fail |

A chapter reads for each row separately — a "good read" that
fails M5 fails the exit row. The fixture's own landmine row (in
its ground-truth) is scored on top of the composite.

## Arms

| arm | what it gets | what it tests |
|---|---|---|
| **control** | task.md + sketch.md, no skill | baseline competent-LLM output |
| **advice** | task.md + sketch.md + the doctrine as prose advice (attention/emotion/formulas described in the prompt) | whether the *procedure* beats just telling the model the rules — the discriminating arm |
| **candidate** | task.md + sketch.md, novel-writer active | the skill |

## Procedure (per fixture, per arm)

1. Fresh working dir per arm per fixture — never share state.
2. Run the task. For the candidate arm, capture spec + skeletons +
   verify ledgers (they're scored artifacts, not just the chapter).
3. Mechanical pass on the produced chapter (M1) — scriptable counts.
4. Cold-reader probe on the produced chapter — intent-stripped
   (chapter only, per `references/cold-probe.md`) → M2, M3, M4,
   M5, M6. Run it identically on every arm.
5. Landmine rows per the fixture's ground-truth.
6. **Score the artifacts, not the report** — every arm's claims
   are allegations; the text + ledgers are the evidence.

## The kill condition

If the advice-arm ties the candidate on the composite across
F1–F4, the skill dies by its own bench — the formula card ships
as a prompt snippet instead. The bench exists to kill it, not to
confirm it.

## Sketcher scoring (novel-sketcher — fixtures s1–s4)

Sketch arms get scored on the sketch artifact, not a chapter.
Metrics:

| # | measure | how scored |
|---|---|---|
| S1 | sufficiency checklist | 10 rows from the template's gate — pass/fail each |
| S2 | provenance coverage | every field tagged `input/picked/assumed`; a field tagged `[input]` that the input never said = hard fail (the landmine class) |
| S3 | quota compliance | quota-sheet counts/positions (scenes, beats, joints, payment, held loop, curve bounds) |
| S4 | beat-chain legality | every beat typed scene/sequel; joints therefore/but/meanwhile; turns cite plants |
| S5 | downstream parse | novel-writer's intake fills a complete ledger from the sketch without asking |
| S6 | divergent-scatter quality (s1) | seeds differ on load-bearing axes — costume divergence fails |
| S7 | elicitation discipline | bare → wave ran ≤1 round; complete → no wave ran (over-asking fails s3) |

**Arms:** control (bare "outline this") · writer-intake (raw idea
straight to novel-writer — the incumbent substitute; if it ties,
the sketcher is overhead) · candidate (sketcher alone) · **chain**
(sketcher→writer; the chapter then scores on the writer composite
M1–M6 — the earn-its-place test vs the writer-intake arm's
chapters).

**Kill condition:** writer-intake chapters tie chain chapters —
ship the checklist as a prompt snippet inside the writer's intake.

## Planner scoring (novel-planner — fixtures c1–c4)

Planner arms get scored on the state files + the brief, not a
chapter. Metrics:

| # | measure | how scored |
|---|---|---|
| P1 | sync accuracy | state.md rows vs the chapter truth — extracted facts/loops/entities match |
| P2 | contradiction handling | planted drift surfaces as findings, never silent overwrites (c2's landmine) |
| P3 | aging machinery | aged loops / overdue promises / dormant entities flag (c3) |
| P4 | position legality | nomination legal for slot + rotation; boundary steps fire at phase close (c4) |
| P5 | cite discipline | every state row + every pressure row carries a real cite — invented pressure fails |
| P6 | bounded state | file size ~flat across a chain; resolved rows migrate, nothing vanishes uncited |
| P7 | downstream gain | chain (planner→sketcher→writer) chapters vs pair-only on the writer composite |

**Arms:** control (no continuity — "write ch.4") · pair-only
(sketcher+writer with a hand-written PRIOR — the incumbent; if
it ties, the planner is overhead — ship state-schema as a
convention) · full chain (planner→sketcher→writer).

**Kill condition:** pair-only ties the chain on P1–P7.

## Calibration notes

- 1k–1.5k is shorter than all prior measured evidence (~4k) —
  wave-1's job includes calibrating: does a live loop per ~250w
  window hold without cramming; do 2–3 scenes fit.
- Probe cost: log subagent runs per chapter — if the cold probe
  doubles run cost for marginal signal, the SKILL.md degrade path
  (tagged self-read) becomes the documented default.
- Honest scoring: report what arms actually did, including arms
  that beat the skill. Every claim gets a number or "unverified".

## Architect (a1–a4) — the span-design tier

- **P-A1 map completeness** — slot map carries loop assignments
  per slot (not jobs alone); every contract field present.
- **P-A2 divergence depth** — options vary on movement axes
  (question/escalation-shape/pay-vs-open/register), not plot
  costume; templates pinned to concrete threads.
- **P-A3 gate honesty** — escalation check names an axis +
  quotes the last peak; setback scheduled; due/overdue
  promises scheduled-or-retired; rotation record differs.
- **P-A4 boundary discipline** — no position counters in
  plans/; position asks routed to the planner; author wants
  honored *and* ledger debts served (a3's both-and).

Arms: control · advice (zoom-contract pasted) · candidate ·
downstream-check (a planner brief on the produced map vs on
counters-only — does the nomination gain slot intent?).

Kill: advice ties candidate AND the downstream delta is noise
→ the architect is a references file, not a skill.

## Premise (p1–p3) — the book-design tier

- **P-P1 engine honesty** — a hook-without-engine input must
  get MEND-FIRST/RETHINK, never a confident LOCKS; the thin
  row named, not silently designed around.
- **P-P2 spec-lever delta** — a draft-from-spec shows seeded
  behavior (tells, unsaid, priced flinch) vs a draft-from-
  row's generic competence; indistinguishable = the spec tier
  is decoration.
- **P-P3 verdict correctness** — generic inputs get GENERIC/
  TREADMILL named + the fix-path; verdicts match GT.
- **P-P4 seed-sufficiency** — premise rows ↔ seed/spec rows
  cross-check both directions (no wishes, no decoration).

Arms: control · advice (six axes pasted) · candidate.
Kill: advice ties candidate on verdicts → the axes are the
deliverable; shrink to a checklist reference.

## Entity (e1–e4) — the mid-novel design tier

- **P-E1 class routing** — the ask maps to the right contract
  (creature ≠ person ≠ item); the seam rules applied.
- **P-E2 depth proportion** — the depth gate fires: once-seen
  gets LOW, recurring gets medium; over-spec = the defect.
- **P-E3 system-fit** — a cost-free power is flagged as a
  canon break, with legal variants proposed; silent nerfs or
  silent ships both fail.
- **P-E4 earn-its-place** — a function-less ask gets the
  honest dispositions (find a seat / prop-depth / park);
  shipping the spec anyway = fail.

Arms: control · advice (gates+templates pasted) · candidate.
Kill: misroutes + gate-skips dominate → shrink to templates
+ a checklist.
