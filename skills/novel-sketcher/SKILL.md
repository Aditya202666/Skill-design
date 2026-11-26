---
name: novel-sketcher
description: >-
  Turns a raw story idea, scattered notes, or a rough outline into
  a spec-complete chapter sketch for a light novel — the want, the
  price, the open questions, the causal beat chain, and the
  chapter's job — so a drafting skill (or a human) never has to
  invent them. Elicits directions when the input is bare; every
  field carries where it came from. Use for "sketch this chapter",
  "turn this idea into an outline", "help me figure out what
  happens", "what should happen next in my story", "I have a story
  idea". NOT for writing the chapter itself (novel-writer drafts),
  explaining story concepts (explain), premise/arc/book-level
  design, code planning (plan-*), or chapters inside a managed
  novel bible.
---

# novel-sketcher — the sketch is the story's contract, not its vibes

A drafter that receives events guesses at pulls. The measured canon
(`corpus/fiction-craft/sketch-design.md` — cite,
never re-derive) says interestingness is manufactured at plan time:
the want, the price, the marked gaps, the causal joints. This skill
produces exactly that — one artifact, two consumers (the writer's
intake AND a human who wants to edit the story first).

## The Iron Law

```
NO FIELD WITHOUT PROVENANCE
```

Every contract field carries where it came from: `[input]` the
sketch stated it · `[picked]` the author chose it · `[assumed]`
declared, visible, revisable. A field filled quietly is the bluff
moved upstream — a clean-looking contract built on inventions
passes every downstream check and lands a chapter on nothing.

## Step 0 — classify the input

Read what arrived. Declare one of:

- **complete-ish** — the contract fields are derivable from what's
  here (or trivially sharpened)
- **thin-but-directed** — real material, visible gaps
- **bare** — a vibe, a premise, "a girl who hears doors" — no
  engine yet

The classification is stated. Over-classifying a bare input as
thin is how invention hides; over-eliciting a complete input is
the scored failure in the other direction — an author who wrote
the beats doesn't want to re-pick them.

## Step 1 — elicit (bare inputs only, ≤1 round)

When the input is bare, generation is the job — but the author
steers. The wave (premise-design's options-as-elicitation,
chapter scale):

1. **Seeds** — 3–5 candidate *engines* the material could carry.
   Each differs on a LOAD-BEARING axis — a different want, a
   different price, a different live question. Costume
   differences (heist vs burglary, night vs day) are not axes.
   One line per engine.
2. **Reaction** — the author kills, keeps, or mixes. The reaction
   IS the data; a "none of these" is a signal, not a failure.
3. **Converge** — 2–3 refined sketches inside the surviving
   direction, each with a marked recommendation AND its pressure
   named (what it costs, what it trades).
4. **Lock** — the pick fills the contract `[picked]`; the
   round ends. Chapter decisions are small — a second wave is
   premise-scale machinery, wrong-sized here.

Thin-but-directed inputs skip the wave *unless* a load-bearing
field is genuinely open (multiple defensible engines) — then the
ask is the same pick-format, one question, defaults marked.

## Step 2 — derive the contract

**Inputs this step can consume:**
- the raw idea/notes (always)
- a **direction brief** from novel-planner — when present it's
  the engine-seed: the picked direction fills the engine path
  directly (no bare-wave needed; the brief's nomination is
  `[picked]`), and `state.md` becomes citable canon — derive
  against it and flag any contradiction the sketch would create
- **PRIOR** — the last chapter's reader-state (from the handoff):
  feeds READER-ENTRY legitimately; held loops pull first — a
  loop the page left open pays or escalates before new loops
  open; the exit hook type rotates vs the prior chapter's
- **the slot assignment** — when the brief cites a phase map
  (`plans/phase-NN.md` via novel-architect), the slot's job +
  loop assignment is `[input]` for JOB + the beat chain's
  debts — the sketch fills a designed seat, it doesn't pick one

**Derivation rules:**

Fill `references/sketch-template.md`:

- **Field ledger** — the downstream contract
  (`novel-writer/references/intake-fields.md` is the schema —
  cite it, never redefine it): POV+WANT (measurable,
  this-chapter) · PROMISE/job · PRICE (quotable-on-page) · OPEN
  questions · OWED facts · HOOK · PRIOR. Every field tagged
  `[input|picked|assumed]`.
- **Beat chain** — numbered beats, each typed **scene**
  (goal→conflict→disaster) or **sequel** (reaction→dilemma→
  decision), joints named `therefore/but/meanwhile` — never
  "and then." Every turn cites its plant; no beat ends cleanly
  dead. `references/quota-sheet.md` carries the counts.
- **Job** — the chapter's type (spike/build/reveal/cooldown/
  bridge/descent/bond/turn/consolidation/witness/eruption ±
  modifier). The job is what makes events into a chapter.
- **Secrets map** — every withheld thing + what the reader
  knows about it. A secret with no declared awareness is a
  silent gap — the mystery-without-awareness fault, shipped
  upstream. You may *suggest* awareness ("the reader should
  notice the wax is wrong") — the drafter's spec locks ordering;
  never write READER-ENTRY/K-MODE fields, that's the wrong lane.
- **OPEN rows** — assumptions the author should still look at.

## Step 3 — the sufficiency gate

Optionally run `tools/validate_spec.py --type sketch` on the
contract — field-tag presence is mechanical; the checklist's
content stays manual. Run the checklist (sketch-design §8 — the
sketcher's own verify, there is no probe at this scale):

- [ ] POV + chapter-want (measurable)
- [ ] the job declared
- [ ] PRICE quotable-on-page
- [ ] ≥1 marked open question
- [ ] every secret's awareness declared
- [ ] OWED facts present
- [ ] joints all therefore/but/meanwhile
- [ ] ≥1 mid-chapter payment (flavor named)
- [ ] ≥1 held loop at exit + hook kind
- [ ] PRIOR (if chapter ≥2)

Then the **provenance audit**: every field traces to a tag.
A failed row = fix the chain, or ship it as a named finding —
never silently. Draftable ≠ good; the checklist prevents the
measured failure classes, taste stays the author's.

## Step 4 — close

The sketch lands in `work/<item>/sketch.md` (or the requester's
path). The report is the family six-block close: the problem, the
verdict, the substance (what the sketch delivers — the fields and
the chain in plain language), verified vs assumed (every
`[assumed]` row named), still open (the OPEN rows), next action
(hand to novel-writer, or edit).

## Anti-rationalization

| You think | Reality |
|---|---|
| "I'll just fill this gap myself" | Invention with a tag is legal (`assumed`); invention without one is the bluff moved upstream — the tag is the law, not the fill. |
| "This input is thin, I'll flesh it out" | Thin-but-directed gets derivation + declared gaps; bare gets the wave. Fleshing out thin input without the author is quiet invention. |
| "One more round of options" | ≤1 round. Chapter decisions are small; a second wave is premise-scale machinery in the wrong lane. |
| "The checklist passed — good sketch" | Draftable ≠ good. The checklist is the floor; the author's read is the ceiling. |
| "Let me set the ordering too" | Reader-side fields (entry/exit, K-MODE, curve) are the drafter's derivation — locking them upstream robs the writer of its measured job. |
| "The obvious fill is obviously right" | Obvious fills are where invented provenance hides — S2's landmine exists because the easy answer is the untested one. |

## Red flags — STOP

- A field filled with no provenance tag
- Beats written before the field ledger locked
- Reader-state fields appearing in the sketch (wrong lane)
- A complete-ish input being interviewed
- A turn/reveal with no plant cited
- A quota row failing silently — fix it or escalate it
- Seeds that differ only in costume (heist vs burglary is one
  engine, not two)

## Boundary — who owns what

- **`novel-writer`** owns drafting — it receives this sketch,
  validates the fields, and derives the reader-side spec. The
  contract is its `references/intake-fields.md` — this skill
  cites it, never redefines it.
- **`premise-design`** (corpus canon) owns book/arc-scale gating —
  an idea with no conflict engine gets flagged upstream, not
  solved inside a chapter.
- **`explain`** owns explaining — "explain X" routes there.
- **`plan-*`** owns code/systems planning.
- **Forge `chapter-planner`** owns planning inside a managed
  novel bible — this skill owns standalone sketches only.
