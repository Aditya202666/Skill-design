# sketch-template — the output artifact

One file, two consumers: `novel-writer`'s intake parses the field
ledger; a human edits the story directly. Every field carries its
provenance tag — `[input]` · `[picked]` · `[assumed]`.

```
# Chapter sketch — <slug>

CLASSIFIED: <complete-ish | thin-but-directed | bare>
JOB: <type ± modifier>   # spike/build/reveal/cooldown/bridge/
                         # descent/bond/turn/consolidation/
                         # witness/eruption

## Field ledger
POV+WANT:  <who · what they want this chapter, measurable>  [input]
PROMISE:   <the outcome/pressure the chapter delivers on>   [picked]
PRICE:     <what failure costs — quotable on-page>          [assumed]
OPEN:      <marked questions the sketch carries>            [input]
OWED:      <facts the reader needs ≤~500w in, ordered>      [input]
HOOK:      <exit pull: question / threat / decision /
            emotional>                                    [assumed]
PRIOR:     <prior-chapter summary | standalone>             [input]

## Beat chain
1. <beat> — scene: goal <g> / conflict <c, ≥2 escalations> /
   disaster <yes-but | no-and>
   joint: therefore
   job: <what this beat does to the question-set>
   pays: <payment flavor, if a payment beat>
2. <beat> — sequel: reaction <r> / dilemma <d> / decision <dc>
   joint: but
   ...

## Secrets map
<withheld thing> → reader knows: <what / nothing / suspects>
  suggested awareness: <optional — the drafter locks ordering>

## Held loop at exit
<the question the chapter leaves open, marked on-page>

## OPEN rows
<assumptions the author should still look at — one per line>

## Findings
<rows the sufficiency gate couldn't fix — named, never silent>
```

## Fill rules

- **Field ledger first, beats second.** Writing beats against an
  unlocked ledger is composing on sand — the chain inherits
  whatever the fields got wrong.
- **`[assumed]` is legal; untagged is not.** A thin row declared
  is a finding to revisit; a thin row silent is a fabrication.
- **PRICE must be a thing the page can show** — "her license on
  the guard's tag," not "her reputation."
- **Every turn cites its plant** in the beat's `job:` line or the
  secrets map. An unplanted turn is a gimmick the drafter can't
  fix downstream.
- **A beat that ends cleanly is a dead end** — every scene-beat
  exits on yes-but or no-and.
- **Contract version:** this template tracks
  `novel-writer/references/intake-fields.md` — when that schema
  changes, this template follows.
