# chapter-spec — the pull pass template (~1 page)

The drafting object. Every field must fill honestly or the chain
gets fixed — `READER-EXIT ≈ READER-ENTRY`, `PRICE: abstract`, and
`K-MODE: ?` are dishonest fills.

```
CQUESTION: <the question the chapter is about — resolves or pivots at close>
ASSUMED:   <cosmetic intake defaults, one per row>
PRIOR:     <prior-chapter summary or "standalone">

PULL-CURVE:
  opening-pull: first priced question lands ≤ ~30% (by ~<N>w)
  peak:         scene <N> at ~<70–85>% — the spike lives here
  rest:         <marked rest scene, if 3 scenes>
  temps:        <per-scene temperature sequence — no unmarked uniform run>

SPIKE: scene <N>, beat <what happens> — the highest-charge beat
EXIT-STATE: held loop <the marked open question> · hook <kind>

## SCENE 1 — <name>
READER-ENTRY: <what the reader holds entering — page-state only>
READER-EXIT:  <what the reader holds leaving>
PRICE: <what's lost if the POV fails> · visible at <beat>
TEMP:  <cold / rising / hot / rest>
K-MODE: <reader<POV curiosity | reader=POV discovery | reader>POV irony>
LOOP: opens <q> · pays <q> · holds <q>

## SCENE 2 — <name>
(same fields)
```

## Field semantics

- **READER-ENTRY/EXIT** — cite only what a reader has actually
  seen: prior pages, the `PRIOR` summary. The plan's secrets are
  not page-state. If exit≈entry, the scene has no delta — fold it
  or give it one (the stop-rule).
- **PRICE** — must be quotable on-page. "Her reputation" fails;
  "the license on the guard's tag" passes. The visibility beat is
  where the reader *learns* the price — schedule it, don't
  improvise it.
- **K-MODE** — where the reader sits vs the POV's knowledge:
  `reader<POV` = the reader knows less (curiosity structure — the
  gap MUST be marked on-page or it's confusion, not intrigue);
  `reader=POV` = joint discovery; `reader>POV` = the reader knows
  more (irony/suspense — the plant must happen before the tension).
  Same events, three different emotions — the ordering is the
  decision (Brewer & Lichtenstein).
- **LOOP rows** — `opens` a new marked question, `pays` an
  existing one, `holds` one open without progress. A chapter with
  zero `holds` exiting = a held-loop gap; zero `pays` total = a
  deferral debt.
- **PULL-CURVE bounds** — first priced question ≤ ~30% (the reader
  must be hooked before the session's attention lapses); peak at
  ~70–85% (LLMs place the climax early by default — declaring the
  position is the measured counter); a `rest` is a marked
  low-temp scene that earns the spike by contrast.
- **SPIKE** — the beat the chapter exists for; its line gets
  written verbatim FIRST in the draft.
- **EXIT-STATE** — ≥1 held loop, marked on-page (a filed question,
  a named delay, a noticed absence). A chapter closing every loop
  asks the reader to return cold.
