# handoff.md — the sync digest (producer: novel-writer ·
# consumer: novel-planner)

At close, when the chapter belongs to a serialized novel (a
`novels/<slug>/` state exists or the author says the story
continues), emit `handoff.md` next to the chapter. One block —
the planner syncs `state.md`/`log.md` from it verbatim. Fields
the writer knows; guesses get `[assumed]`, never silence.

```markdown
# handoff — <slug> ch.N

## log-row (appends verbatim to log.md)
| ch | plot | reveals | arc | setups | cliffhanger | deltas |
| N | <one-line what happened> | <what the reader learned> |
  <job> | <plants/seeds> | <the exit hook> | <+loops/-loops/
  +canon/+entities> |

## loop-deltas
- opened: <new live questions — one per line>
- paid: <loops resolved — the page's word, not the spec's hope>
- held: <loops still open at exit — probe-verified where a
  probe ran>

## canon
- <new established facts/terms — one per line, page-cited>

## entities
- <name> — <what changed: location · condition · carrying ·
  knows · last-seen> · new entities get `+`
- orgs/places/items that surfaced: same rows

## knowledge
- <who learned/acted-on what — especially secrets: <fact> ·
  <who now knows> · <who must not> · <shown where>>

## time
- <date/time markers, elapsed, travel, deadlines touched>

## reader-state
- held loops (probe-verified): <the probe's held list>
- secrets awareness: <each withheld → reader-knows /
  suspects / knows-nothing — as the page marked it>
```

## Rules

- **The page's word, not the spec's hope.** Paid/held loops
  come from the probe's ledger when a probe ran — the spec's
  declared loops are intent; the page is what shipped.
- **One line per delta.** The handoff is an index, not prose —
  a reader should be able to apply it to state.md blind.
- **Missing row = declared.** A section with nothing to add
  writes `none` — silence looks like a skipped sync.
- **No interpretation.** The planner reconciles; the handoff
  reports. "The loop is probably dead anyway" belongs in a
  comment to the author, not a delta.
