# state-schema.md — the 3-file layout

Three files per novel, each with a different read pattern —
living (always loaded), position (brief + sync), log (append,
rarely read). The split IS the bloat answer: state stays small
because it's the working set, not the archive.

## `novels/<slug>/state.md` — living state (~1–2 pages, bounded)

Seven sections. Every row carries a cite — `[ch.N]` · `[premise]` ·
`[audit]` · `[backfill]` — a row without one is invented state.

```markdown
# State — <novel slug> · as of ch.N

## open-loops          ← live questions the reader holds
| loop | opened | last-paid | age | status |
| L-1: who filed Wren's death | ch.1 | — | 1 | held |
| L-2: what's in the letter | ch.1 | — | 1 | held |
(thresholds: short ~10ch · mid ~phase · long ~arc — OVERDUE
flags here, killed loops archive to log)

## promises            ← hooks fired, payments owed
| promise | seeded | due | status |
| the route comes to her door | ch.1 | next ch | armed |

## canon               ← established on-page facts + terms
| fact | cite |
| stamp-lamp: blue=front office, grey=dead-route | ch.1 |
| senior couriers sign blue | ch.1 |
| a filing stands until struck | ch.1 |

## entities            ← one line when it acts; depth when recurs
- Wren — night courier · at her hall · carrying the letter,
  satchel · knows she's filed, the signer | last-seen ch.1
- Torren — senior courier, her teacher · signed the filing ·
  unexposed | last-seen ch.1
- the Registry — files deaths, runs the routes | surfaced ch.1
(orgs/places/items take rows the same way; dormant ~10+ ch
sinks below)
## dormant

## knowledge           ← the matrix — secrets only
| fact | reader | knows | must-not-know | shown |
| the signer is Torren | yes | Wren, Torren | — | ch.1 on-page |
| who ordered it | suspects Torren | Torren?, whoever sent
  the letter | — | — |

## time                ← in-world clock + timers
| date | ch.2, early hours | Wren's route runs to dawn |
(timers: travel ETAs, recovery windows, deadlines)

## reader-state        ← what the reader holds (probe-verified)
| held loops | who filed her · what's in the letter · the door |
| secrets aware | Torren's hand (marked), the letter (marked gap) |
```

## `novels/<slug>/arc.md` — position (~½ page)

```markdown
# Arc — <novel slug>
spine: <the arc's driving question/claim, one line>
arc-question: <what this arc is about>
phase: N — <this phase's question>
slot: K/N — <where this chapter sits>
planned-peak: <the phase's planned high point — escalate vs
  last phase's>
types-used: [spike, descent, turn, ...] — the rotation record
escalation-ledger: ch.5 peak <it> · ch.9 peak <that> — peaks
  must rise; a second peak below the first flags

## lookahead — what upcoming slots need, seed-by-when
| <entity/place/mechanic> | needed by slot N | has: row |
  spec | nothing → <route: novel-entity> |
```

## `novels/<slug>/log.md` — append-only history

One row per chapter — the summarizer spec + the state deltas:

```markdown
| ch | plot | reveals | arc | setups | cliffhanger | deltas |
| 1 | sort→letter→registry→entry→route sheet | she's filed;
  Torren signed; door last | descent+turn | letter unopened,
  the signer | she walks to her own door | +L1..L3, +canon(4),
  +ent(Torren), reader→{L1,L2,L3} |
```

The log is never loaded whole — it's the audit trail, the
backfill source, and the prior-render lookup (a shipped detail
binds even where a state row is silent: grep before inventing).

## The discipline

- **Bounded by law, not hope:** state.md ~1–2 pages — the
  working set, not the archive. Dormancy + paid-migration +
  compaction are the mechanism; a file that grows is the
  failure, not the cause.
- **Compact at boundaries:** at phase close, aged-out rows sink
  to log (with their cites) — `paid`, `dormant`, `resolved`
  rows drop from the live sections.
- **Every row earns its cite.** Pages → handoffs → rows; never
  rows → invented facts.
- **The log is the backstop.** Rendered prose is canon even
  where a row is silent — when an entity recurs, the log
  answers "what did we already say about X" before the state
  file's silence becomes invention.
