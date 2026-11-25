# Intake fields — the sketch→fields schema

The sketch supplies events; the spec needs reader-state. These are
the fields Step 0 extracts. A field the sketch doesn't answer is
either **load-bearing** (must be asked) or **cosmetic** (may be
assumed + declared).

## The field list

| field | what it is | missing = load-bearing? |
|---|---|---|
| `POV` | whose head the chapter sits in | yes — no POV, no running plan for the reader |
| `WANT` | what the POV wants THIS chapter | yes — no legible want → spectatorship |
| `PROMISE` | the outcome/pressure the chapter delivers on | yes — no outcome → a scene, not a chapter |
| `PRICE` | what failure costs, nameable on-page | yes — unpriced risk reads as no risk |
| `OPEN` | questions the sketch already opens | no — infer from the beats |
| `OWED` | world-facts the reader needs ≤~500w in | no — extract from sketch; note thin spots as `ASSUMED:` |
| `WORLD` | the texture bank — named/placed/working details the reader gets to *keep* (OWED = needed to parse; WORLD = kept as the world's body) | no — harvest the sketch, infer thin spots, declare `ASSUMED:` |
| `HOOK` | exit pull: question / threat / decision / emotional | no — pick from the beats, rotate if a series |
| `PRIOR` | prior-chapter summary (if ch ≥2) | n/a — empty = standalone |

## The ask rule

- **≥1 load-bearing field missing** → ONE batched message, ≤3
  questions, each carrying a marked recommended default:

  ```
  Three fields missing — pick or take the default:
  1. WANT: what does she want this chapter? [rec: the map — it sets
     up the heist the sketch implies]
  2. PRICE: what does getting caught cost? [rec: her license —
     stated in-world via the guard's tag]
  ```

  Options, not interview questions — a pick can be "default".
- **Only cosmetic gaps** → `ASSUMED:` rows in the spec header,
  declared so they're auditable.
- **Never silently invent** a load-bearing field. **Never
  interview** for a cosmetic one.

## Extraction rules

- `WANT` must be *current-chapter* — "avenge her family" is a
  story want; "get the map before the guard's round" is a chapter
  want. Take the smallest legible version the sketch implies.
- `PRICE` must be quotable — "her reputation" is abstract; "the
  guild strikes her license, visible on the guard's tag" is a
  price. If the sketch implies a cost, sharpen it to a thing the
  page can show.
- `OPEN` counts only gaps the *reader can notice* — a secret the
  reader never sees is not an open question.
- `OWED` is ordered by dependency — facts a later beat needs get
  scheduled before it, not at it.
- `WORLD` harvests differently than `OWED` — owed facts are
  scheduled by dependency; the texture bank is *spent* per-scene
  in the spec (GROUND anchors + TEXTURE rows). Harvest the named
  things the sketch implies — materials, customs, rules in use,
  money that moved — and the inferred layer a working bank needs
  that a thin sketch lacks.
- A WORLD bank under ~3 usable details is a thin-world flag:
  infer a modest bank (a named prop, a material, a rule-in-use)
  and declare it — never spec a chapter whose world is empty.
- **A mechanic that prices the threat gets its how on-page.** If
  the reader must picture what's coming to fear it, the *how* is
  owed — mystery lives in the *why*, never in the mechanism.
  "Vague mechanics" is not a legal OWED fill (learned: the first
  live test's biggest confusion-ledger row was a mechanism left
  unmarked, not a secret left withheld).
