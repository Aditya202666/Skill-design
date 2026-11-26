---
name: novel-writer
description: >-
  Writes a standalone light-novel chapter (~1k–1.5k words) from a
  rough sketch — beats, notes, or a one-line outline. Builds the
  reader-side spec first (what the reader holds entering each
  scene, what it costs, where the scene stands, what the world
  shows, what the chapter leaves open), drafts under an
  easy-language formula card plus the detail-delivery rules
  (short sentences, concrete-first, flowing chains, texture
  riding action), then verifies with mechanical counts plus an
  intent-stripped cold-reader probe. Use for
  "write a chapter", "turn this outline into prose", "draft this
  scene/chapter", "write my story idea as a chapter", "continue
  this story from this summary". NOT for explanations of subjects
  (explain), chapters inside a managed novel bible/tracker
  pipeline (that project's own drafting skill owns), code or docs
  writing, planning a story arc, or editing a finished draft.
---

# novel-writer — the chapter is decided by the spec, not the prompt

A sketch is thin. A chapter that flatly renders it is events under
compliance — measured research (this engine's own engagement-rnd +
the planning literature) says the pull is manufactured in the
*spec*, never by the prose, and that "write engaging prose" pulls
the model toward the generic register. So this skill stages the
work: intake → spec → draft → verify, each stage small, each
output checkable. The mechanisms live in
`corpus/fiction-craft/` — cite, never re-derive.

## The Iron Law

```
NO CHAPTER WITHOUT A NAMED WANT, A PRICED TURN, AND A HELD LOOP
```

A chapter whose POV wants nothing legible produces spectatorship.
A turn that prices nothing produces flat. An exit holding nothing
open spends the return decision. All three are spec fields — the
draft can't invent them.

## Step 0 — intake: read the sketch into fields

`references/intake-fields.md` is the schema. Extract:

- `POV` + `WANT` — who, and what they want *this chapter*
- `PROMISE` — the outcome/pressure the chapter delivers on
- `PRICE` — what failure costs, nameable on-page
- `OPEN` — questions the sketch already carries
- `OWED` — world-facts the reader needs ≤ ~500 words in
- `WORLD` — the texture bank: named/placed/working details the
  reader gets to keep (harvest + infer; thin bank = `ASSUMED:`)
- `HOOK` — exit pull type (question / threat / decision / emotional)
- `PRIOR` — prior-chapter summary (if chapter ≥2; empty = standalone)

**Load-bearing vs cosmetic.** Missing `WANT` / `PROMISE` / `PRICE`
→ ONE batched ask, ≤3 questions, each with a marked recommended
default (a pick, not an interview). Cosmetic gaps → `ASSUMED:`
rows declared in the spec header. Never silently invent what a
question could pin — and never interview for what a default can
carry.

## Step 1 — chapter-spec: the pull pass

Fill `references/chapter-spec.md` (~1 page). Required:

- `CQUESTION:` the question the chapter is about
- `SCENES:` 2–3 at this length. Per scene:
  `READER-ENTRY → READER-EXIT` (page-state only — what the reader
  has actually seen, never sketch secrets) · `PRICE` + the beat it
  becomes visible · `GROUND` anchors + `TEXTURE` spend · `TEMP` ·
  `K-MODE` (reader<POV curiosity / reader=POV discovery /
  reader>POV irony) · `LOOP` opens/pays/holds
- `PULL-CURVE:` first priced question ≤ ~30% in · peak ~70–85% ·
  ≥1 marked rest if 3 scenes
- `SPIKE:` the beat carrying the peak
- `EXIT-STATE:` ≥1 held loop + hook kind

**Stop-rule:** an underivable field means the chain is broken —
fold, merge, or re-cause beats until every field fills honestly.
`READER-EXIT ≈ READER-ENTRY` and `PRICE: abstract` are dishonest
fills; a scene with no delta gets fixed at spec price, never
delegated to prose.

## Step 2 — draft

Per scene, in order:

1. **Skeleton** — 5–8 telegraphic lines: the stimulus→reaction
   chain, the withheld line, the price-line, the exit-state. No
   register lives here — that's the point.
2. **Spike line** — the peak beat's highest-charge line, verbatim,
   before the scene's prose exists.
3. **Prose** — under `references/formula-card.md`, applied in
   ≤5-rule chunks per scene (the constraint-collapse evidence:
   ~5+ simultaneous rules silently drop, engagement rules first).
   Chunks A–C run while drafting, D on polish, E delivers the
   spec's GROUND/TEXTURE rows — anchors at the open, texture on
   its tagged beat.

Flow rules (non-negotiable inside every chunk): each sentence
opens on what the reader already holds and lands the new; turns
land at scene/paragraph boundaries; topic-shifts get marked
(presentative intro, frame declaration, or a connector); dialogue
chains by speech-act. A metaphor dies in its own sentence.

## Step 3 — verify: two ledgers, never self-grade

A draft cannot grade its own felt quality — the probe is the
instrument, not your read of it.

1. **Mechanical pass** — run `tools/counts.py <chapter>`: the
   formula-card's mechanical rows as real numbers (sentence bands,
   caps, band-runs, paragraph lengths). SV-gap + nesting come back
   `approx`-labeled — the cold-reader probe still owns those.
   Counts, not judgments.
2. **Cold-reader probe** — `references/cold-probe.md`, shown ONLY
   the produced chapter: (a) question ledger per scene — empty =
   dead zone; (b) confusion ledger — every re-read/unresolvable
   line quoted; (c) continuation verdict — trivially-right /
   surprised-with-cause / confused; (d) held-loop check at close;
   (e) the world check — the reader's picture of each scene's
   place + one working world-fact, `no ground` / `stage, not
   world` flagged. Subagent where the environment allows; else a
   self-read of the
   produced text only, tagged `self-read` (weaker — say so).
3. **Spec↔page diff** — each `READER-EXIT` claim vs what the cold
   read actually holds. Disagreement = the intent never reached
   the page; fix the page, not the spec.
4. **Disposition** — every confusion-ledger row resolves
   FIXED / MARKED-WITHHOLD (deliberate, page-marked gap) /
   KEEP-with-reason. Unmarked withholds are faults, not mysteries.

## Step 4 — close

Artifacts land in `work/<item>/` (sketch → spec → skeletons →
draft → ledgers). When the chapter belongs to a serialized novel
(a `novels/<slug>/` state exists, or the author says the story
continues), also emit `handoff.md` per `references/handoff.md` —
the sync digest the planner consumes; the page's word, not the
spec's hope. The report is the six-block family close:
the problem, the verdict, the substance (what the chapter delivers
scene by scene — plain language), verified vs assumed (spec↔page
deltas reconciled), still open (assumed fields, probe degrades),
next action (read it, or the next chapter).

## Anti-rationalization

| You think | Reality |
|---|---|
| "The sketch is obvious, just write it" | The sketch supplies events; the spec supplies what the reader holds. Skipping the spec renders events under compliance — the measured flat mode. |
| "Short chapter, no time for all this" | 1k–1.5k is why the spec is ONE page — the machinery is the same, the fields are fewer. |
| "This beat is fine, prose will fix it" | Underivable pull at spec price never lands at draft price — the chain gets fixed, not decorated. |
| "It reads well to me" | Self-felt scores ≈ chance. The probe's ledgers are the evidence; your read is the metric of record, not the check. |
| "The rules are all on the card, I'll apply them" | >5 simultaneous constraints drop silently — chunk them, per scene, or they were never applied. |
| "The mystery makes it intriguing" | Marked gap = pull; unmarked gap = confusion. The confusion ledger decides which you wrote. |
| "Pull is the spec's job; texture is the prose's" | Unscheduled texture never lands — the page renders what the spec names. Ground and texture are spec fields, not draft instincts. |
| "Detail will slow the chapter" | The caps are the budget — ≤2 detail-clauses a paragraph, ≤3 texture rows a scene, anchors at the open. Placed texture is bought slow; a stage set is what actually reads slow. |

## Red flags — STOP

- Drafting before the spec's fields all fill honestly
- `READER-ENTRY` written from sketch secrets the reader can't know
- A scene whose entry≈exit that you kept anyway
- A verify pass reporting only pull — comprehension is the second
  ledger, always
- Naming an emotion the page never priced ("packaged emotion" —
  the label replaces the appraisal)
- A held loop at close that isn't marked on-page (silent ≠ open)
- A scene whose GROUND is blank or generic ("a room", "the hall")
  — the reader stood in fog for the whole scene
- A texture block with no perceiver on-page — description that
  floats is teleporting, not worldbuilding
- An empty WORLD bank at spec time — the page can't keep what was
  never banked

## Boundary — who owns what

- **`explain`** owns explaining subjects — "explain X" routes there.
- **The forge `chapter-drafter`** (webnovel-forge project) owns
  chapters inside a managed novel bible — trackers, director
  briefs, chapter-N continuity. This skill owns standalone/
  sketch-sourced chapters only; serialized state is whatever the
  sketch carries.
- **`plan-*`** owns planning — arc/outline design routes upstream;
  this skill drafts.
- **`mr-description`, `test-steps`, `coder`, `reviewer`** — code
  and its reports stay with their owners.
