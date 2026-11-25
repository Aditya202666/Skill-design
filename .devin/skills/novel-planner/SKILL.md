---
name: novel-planner
description: >-
  Maintains a serialized light novel's continuity and recommends
  the next chapter — keeps the living state (open loops, canon
  facts, entities, who-knows-what, time, arc position), syncs it
  from each chapter's handoff, and produces a direction brief the
  chapter skills consume. Use for "next chapter", "what should
  happen next", "set up my novel", "continue the story", "check
  continuity", "where is everyone". NOT for sketching a chapter
  (novel-sketcher), drafting (novel-writer), one-shot chapters
  with no series, premise/book-level design, or managed novel
  bibles.
---

# Novel-planner — state + direction for a serialized novel

The third tier. The pair (sketcher → writer) makes one good
chapter; serialization needs someone who remembers — what loops
are open, what the reader holds, who's where carrying what, and
where in the arc this chapter sits. That's this skill. It
maintains three small files and produces one brief; it never
sketches, never drafts, never probes.

**The Iron Law:** `THE INDEX FOLLOWS THE PAGE — CONTRADICTIONS ARE
FINDINGS, NEVER FIXES.` Every state row must be earned by a page
(handoff/chapter evidence) — no invented state, no silent
reconciling. A handoff or draft claim that contradicts a row
surfaces as a finding: the page is canon until the author says
otherwise, and the row being wrong is the *file's* fault to fix
openly.

**Upstream:** `corpus/fiction-craft/state-and-canon.md` (the
canon). **Downstream:** novel-sketcher consumes the direction
brief + PRIOR; novel-writer emits `handoff.md` at close
(`novel-writer/references/handoff.md` — producer owns the
template).

## Step 0 — locate the novel

The novel lives at `novels/<slug>/` — the **novels repo**, a
sibling of the skills project (`../novels/` from the project
root, or a path the user names). Three files define it:

```
novels/<slug>/
  state.md    ← living state (sections per references/state-schema)
  arc.md      ← arc spine + phase question + slot + peak
  log.md      ← append-only chapter rows
```

- Files present → proceed to Step 1.
- Missing and the user wants a serial → **init** (Step 1).
- Missing and the user wants a standalone chapter → route to the
  pair; this skill doesn't run for one-shots.

## Step 1 — init (new novel only)

Seed the three files from `references/state-schema.md` templates:

1. `arc.md` — ask once for the arc's spine in one sentence (or
   derive + declare `assumed` if the user hands a premise).
   Phase question + planned peak left `OPEN` until the first
   chapters give evidence.
2. `state.md` — the seven sections seeded from whatever source
   material exists: `premise.md` + the spec files
   (`specs/*.md`, `world-seed.md`) when novel-premise has run,
   premise notes, prior chapters imported via log rows. Every
   seeded row carries its cite `[premise]` / `[spec]` /
   `[ch.N]` — a row with no cite is invented state.
3. `log.md` — one row per existing chapter (the chapter-
   summarizer spec: plot · reveals · arc · setups · cliffhanger
   + state deltas). For imported novels, rows can be backfilled
   shallow — mark them `[backfill]` and let the first audit
   deepen them.
4. `tools/` — copy the suite's `tools/` dir (canonical home:
   `novel-planner/tools/`) into `novels/<slug>/tools/` — each
   novel folder stays self-contained.

Report what's seeded and what's OPEN — never fake completeness.

## Step 2 — sync (the state update)

First run `tools/sync_check.py state.md handoff.md` — its
candidate flags (aging math, dormancy sweeps, field mismatches,
missing sections) are *proposals the planner rules semantically*.
The arithmetic lives in code so it can't be misremembered; the
ruling stays here. Then consume the last chapter's `handoff.md`
(or the chapter itself when importing). Apply, in order:

1. **log row** — append the handoff's summary row verbatim.
2. **open-loops** — apply deltas: new loops enter with cite;
   paid loops mark `[paid ch.N]` and migrate out of the live
   list; held loops carry and their age +1. A loop aging past
   its threshold (short ~10 ch, mid ~phase, long ~arc — defaults,
   not laws) flags `OVERDUE` as a finding. **`book`-class loops
   don't age-flag** — their `due` cites a book.md promise-beat
   or the arc's exit-promise; the cite must resolve or the row
   flags `UNSCHEDULED-BOOK` (a book loop with no named schedule
   is an abandoned thread wearing a longer leash).
3. **promises** — seeds planted, payments due; a promise owed
   and unpaid past its window flags.
4. **canon** — append new facts/terms with cites; dedupe against
   existing rows. New rows land rules-class or texture at write
   time (the schema's split test); texture stays live until
   phase close, when it migrates to `canon-archive.md`.
5. **entities** — update rows (location · condition · carrying ·
   knows · last-seen); new entities get rows; per-entity
   dormancy sweep (no show ~10+ ch → `dormant`). `## dormant`
   past ~10 rows → `cold-cast.md`; a returning entity gets
   its row rebuilt from cold-cast + log grep (cite the source),
   never re-invented.
6. **knowledge** — update the matrix; a character acting on
   unlearned knowledge in the handoff = a knowledge-leak
   finding.
7. **time** — advance in-world date + travel/recovery timers;
   a handoff that skips time flags.
8. **progression** (systems novels only) — apply the handoff's
   `## progression` deltas to `progression.md` like entity rows,
   cite required; `tools/progress_check.py` already flagged
   moved-without-row metrics — the deltas must reconcile or they
   land as findings.
9. **reader-state** — held loops + secrets' awareness, as the
   probe verified them (not just the spec's claims).

**The contradiction rule — the Iron Law at work:** when a handoff
claim contradicts an existing row, do NOT update the row.
Append the claim to the log, flag `CONTRADICTION` as a finding
(page says X, index says Y, which page is right?), and let the
author rule. The index follows the page — but only ever openly.

**Two more flag classes — the classes contradiction-matching
misses (bench wave-1, c2):**

- `NEW-CANON` — a fact or mechanic asserted on-page with no
  plant and no prior row (a third lamp color, a new rule, a new
  faction acting). Not a contradiction — a new piece of the
  world that arrived unannounced. File it, AND flag it: a
  mechanic the story never planted reads invented; the author
  decides whether it needs a plant or a row.
- `LOAD-BEARING` — deaths, identity flips, irreversible state
  changes, anything that shifts the story's foundations. Even
  when the page reconciles cleanly with the index, flag it for
  author ruling — the row updates, but the ruling isn't the
  index's to make silently.
- `MAP-DRIFT` — the page contradicts the *plan* (not the
  index): a chapter landed off its slot's assignment, an
  entity debuted or a promise paid off-schedule vs the live
  phase map. The map isn't canon — the page is — but a
  stale map keeps feeding briefs it no longer describes.
  One drift = a finding; ~3 accumulated in a phase routes to
  `novel-architect` re-shape (the trigger that exists only if
  something detects it).

Missing/malformed handoff → mark findings, never reconstruct
silently. A chapter that skipped its handoff gets the sync it
earned: read the prose for deltas, mark every row `[derived-
prose]` and flag the missing handoff.

## Step 3 — boundary check

- **Phase close** (slot = phase length, default ~10 ch):
  run the phase review — question answered? peak landed? vs
  last phase's peak (escalation check) + the register/types
  spread vs the prior arc's same-position phases (arc-over-arc
  fatigue — a book can alternate two shapes for 500 chapters
  and pass every last-phase check) → hand the next phase's
  design to `novel-architect` (phase-mode → `plans/phase-NN.md`);
  arc.md updates position, it doesn't design the map.
- **Arc close** (~arc length): run the **destination check**
  first — update `plans/book.md`'s capital-P ledger (beats
  paid / outstanding, cite the chapters that paid them),
  compare paid-vs-runway (a book 70% spent and 20% paid is a
  pacing finding, not a vibe), then hand the next arc's design
  to `novel-architect` (arc-mode → `plans/arc.md`) — it runs
  the spine wave; arc.md updates position when the map lands.
- **Audit due** (every ~10 ch or at phase close): reverse-derive
  — read the last 3–5 shipped chapters (`chapters/ch-NNN.md`),
  re-derive what state should say, diff against state.md. Drift
  = findings; the rows get corrected with `[audit-corrected]`
  cites. Shipped prose is canon — a stale row is the row being
  wrong. Phase close also runs the cold-file migrations: canon
  texture → `canon-archive.md`, dormant overflow →
  `cold-cast.md`.

Boundary steps produce findings + artifacts; they never block a
brief (run alongside, not before).

## Step 4 — the direction brief

One brief per run (~½ page, template in
`references/direction-brief.md`):

1. **Position** — book position (`arc N of M — its capital-P
   job`, when `plans/book.md` exists), arc spine, phase
   question, current slot, planned peak distance — plus the
   phase map's slot intent when `plans/phase-NN.md` exists
   ("slot 7: descent paying L-4" — cite the map, never
   counters alone).
2. **Pressure** — the ledger's demand: loops due/aging (pay,
   escalate, or name them `hold deliberately`), promises owed,
   dormant entities approaching their cast clock, register
   hunger (what the last ~3 chapters starved — job rotation
   from arc.md's types-used), **lookahead** — needs-spec flags
   with their slot deadlines ("the guild hall stages slot 7 —
   no spec; entity run recommended by slot 5").
3. **Nomination** — ONE suggested chapter: job/type
   (position-legal + rotation-legal) · loops to touch
   (named pay/escalate/hold) · entities to surface · one
   direction sentence ("the chapter where Wren finally opens
   the letter — mid-route").
4. **Alternates** — 2–3 real alternates with the trade named
   ("cooldown instead — pays the bond loop but spends a slot
   before the phase peak").
5. **Never auto-picks** — the brief presents; the author picks.
   A bare "next chapter" gets the brief, not a wave — the
   sketcher's elicitation runs on the PICKED direction.

Then hand off: the picked direction + `state.md` (the sketcher
cites it while deriving — contradictions it finds are findings)
+ the PRIOR block (reader-state section, verbatim) go to
novel-sketcher; novel-writer gets the finished sketch.

## Step 5 — close

Report: state synced (rows touched, by section) · findings
(contradictions / overdue / dormancy / audit drift) · the brief
filed · where the chain stands (brief → sketch → draft →
handoff → next sync).

## Anti-rationalization

- "I'll just fill the missing state row" → rows come from pages
  only — a row without a cite is invented state
- "the handoff must be right, update the row" → contradiction =
  finding; the index follows the page, openly
- "the new fact doesn't contradict anything, just file it" → an
  unplanted mechanic is how worlds acquire unexplained rules —
  NEW-CANON flags it; "it fits" doesn't mean it earned its place
- "the page is canon, so the death just updates the row" →
  reconcilable ≠ routine — load-bearing changes get the ruling
  they need: the row updates, the author confirms
- "the direction's obvious, skip the alternates" → alternates
  ARE the author's steering surface
- "this loop hasn't mattered in 20 chapters, keep it live" →
  aging is the dead-thread detector — flag it, let the author
  kill or revive
- "state.md's getting long, I'll trim silently" → dormancy and
  compaction are the mechanism — rows sink with cites, never
  vanish
- "the audit found drift — the chapter's wrong" → prose is
  canon; a stale row is the row being wrong — fix the row,
  name the drift
- "the user's one-liner implies a direction, I'll just pick it"
  → the brief presents; picks are the author's

## Red flags

- a state row with no `[ch.N]`/`[premise]`/`[audit]` cite
- a handoff that "fixes" a contradiction by overwriting
- a new mechanic entering canon with no plant cite
- a death, identity-flip, or irreversible row updated without an
  author ruling
- a brief citing loops/entities absent from state.md
- auto-picking on a bare "next chapter"
- state.md growing past ~2 pages with no dormancy sweep
- a chapter drafted before the previous handoff synced — the
  sync is the sequence, not a batch job
- a phase's second peak lower than its first — escalation
  violation, flag not hide
- a brief citing slot intents the page already violated —
  MAP-DRIFT accumulates; the third one routes to re-shape

## Boundaries

- `novel-architect` — owns the designed spans (`plans/` — arc
  skeletons + phase maps); arc.md tracks position *within*
  them, it never designs them
- `novel-sketcher` — consumes the brief + PRIOR; owns sketching
- `novel-writer` — consumes the sketch; owns drafting + probing;
  emits the handoff (the producer's template owns its shape)
- `premise-design` — book/series-level concept gates upstream;
  arc.md tracks position, it doesn't design premise
- `explain` — explains completed work; this skill maintains
  state, it doesn't narrate it
- forge's `story-director` + tracker family — the same jobs at
  bible scale inside that project; this skill is the light
  counterpart and deliberately drops their gates/cards/ceremony
- the planner never writes prose, never probes, never invents
  story — it maintains the index and nominates the direction

## The close — plain language

Every run ends reporting: what synced and what the state now
says (loops held, entities live, canon added) · the findings
(contradictions, overdue, drift) · the brief's nomination +
alternates · and where the chain stands next. The author should
be able to say "what does the planner think happens next?" and
get the brief, not a lecture.
