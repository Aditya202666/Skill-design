---
domain: fiction-craft
topic: state-and-canon — minimal viable continuity tracking for
  serialized fiction: what actually drifts at scale, the
  living-state vs log split, the six load-bearing ledgers, the
  pins pattern (big state, small load), sync/compaction/audit
  discipline, and the violation classes worth preventing
last-verified: 2026-11-24
sources:
  - ConStory-Bench (arXiv 2603.05890) — T0: consistency-error
    taxonomy for LLM long-form — 5 categories / 19 subtypes;
    Factual&Detail + Timeline&Plot are the dominant failure
    modes; generation > continuation for errors
  - NstAgent (arXiv 2609.35759) — T0: structured narrative state
    (characters, past events, future requirements) held
    consistency + quality flat to ~100K words — the measured
    case FOR explicit state tracking
  - ConWriter (EMNLP 2026 findings) — T0: static memory
    (premises/rules/attributes/style) + dynamic memory (events,
    entity states, relations, temporal, questions); check new
    scenes against state BEFORE errors propagate — control
    during generation, not repair after
  - Remember Me (ICCC'26) — T0: knowledge-graph character
    persistence improves continuity metrics vs naive prompting
  - forge `_shared/load-index.md` — T0-internal: the full
    tracker spec — five merged ledgers (time/state/people/plot/
    canon) holding ~25 logical trackers; the pins mechanism;
    the demotion law; load-depth tiers
  - forge `state-tracker/SKILL.md` — T0-internal: the state-board
    schema (location/condition/carrying/elsewhere/knows/
    doesn't-know/believes-wrongly/last-seen/traveling) + the
    knowledge matrix + injury windows + six violation flags
  - forge `chapter-summarizer` — T0-internal: the per-chapter log
    row spec (plot, reveals, emotional arc, setups, cliffhanger)
  - forge post-chapter sync + bible-audit — T0-internal: writer
    emits dispositions; trackers update; 30-ch compaction with
    audit precondition; shipped prose is canon (the reverse
    audit re-derives trackers from pages)
  - Zwaan & Radvansky situation models — T0, in corpus (what a
    reader's continuity actually tracks: time/space/cause/
    intent/protagonist — the error classes that break the model)
  - engagement-rnd 06 — T0-internal (transported readers overlook
    small faults — immersion forgives small faults, not big
    ones: prioritize the breaking classes)
coverage-manifest: [what drifts at scale (ConStory taxonomy +
  dominant modes), the static/dynamic memory split mapped to
  our living-state/log design, the six load-bearing ledgers
  (distilled from 25), the knowledge matrix as the core error
  surface, the pins distillation pattern + demotion law, the
  sync/compaction/reverse-audit discipline, the violation
  flags taxonomy, the minimal 3-file design for the light
  pipeline, entity-as-row granularity rule]
boundary: the FULL forge bible is out of scope by design — this
  file distills the minimum, not the maximum. Character-card
  depth (personality specs, dyads, backstories), style
  fingerprinting, hostile-gate machinery, publishing mechanics,
  and genre-specific ledgers (LitRPG progression) are named as
  upgrade paths, not covered. Doesn't cover premise/arc content
  decisions (sketch-design / premise-design own those) — only
  the state layer.
---

# State & canon — the minimal viable continuity layer

Long-form generation doesn't fail by forgetting a fact here and
there — it drifts *systematically*. ConStory-Bench's measured
taxonomy says where: Factual&Detail (names, numbers, appearances)
and Timeline&Plot (dates, durations, simultaneity, abandoned
elements) dominate, then Characterization (memory/knowledge/
skills), World rules, and Style/POV. NstAgent measured the fix:
an explicit structured narrative state (characters + events +
requirements) held consistency flat to ~100K words. ConWriter
adds the placement rule: check each new scene against the state
BEFORE errors propagate — consistency control during generation,
not repair after.

## 1. The split: living state vs log

ConWriter's memory model is the architecture:

- **Static/living state** — what must stay true *now*: open
  loops, canon facts, entity states, secrets, positions, timers.
  Bounded size — resolved things drop out (compact, don't
  accumulate).
- **Dynamic/log** — what *happened*: the event chain, revealed
  facts, arc history. Unbounded — append-only, rarely read as a
  whole. The log is the audit trail; the living state is the
  working set.

The forge's five merged ledgers are the same split at scale —
`state.md`/`people.md`/`canon.md` are living (current truth),
`plot.md`/`time.md` carry the ledger history. Our minimal design
collapses it to: `state.md` (living) + `arc.md` (position) +
`log.md` (append-only).

## 2. The six load-bearing ledgers (distilled from ~25)

The forge tracks ~25 logical trackers; for a light pipeline,
these six carry ~everything that breaks when missing:

| ledger | holds | what breaks without it |
|---|---|---|
| **open-loops** | live questions: opened / aged / paid / held | dead threads sour invisibly; a loop silent 20+ ch is abandoned — ConStory's "abandoned plot elements" |
| **canon-facts** | established on-page truths + terms + names | nomenclature drift, rule contradictions — the dominant measured error class |
| **entities** | one row per surfaced thing: characters (location · condition · carrying · knows · doesn't-know · last-seen) + orgs/places/items when they act | teleportation, phantom items, ghost characters, knowledge leaks |
| **time** | in-world date + travel/recovery timers | duration contradictions, instant healing, simultaneity errors |
| **arc-position** | phase slot + arc spine + peak position | flat sequencing, unearned turns, cooldown-at-90% placements |
| **promises/owed** | hooks fired, payments owed, seeded-not-paid | toll-booth reading, callback debt, unarmed plants |

## 3. The knowledge matrix — the core error surface

"Knowledge leaks are where most continuity errors live" (state-
tracker canon). One table — for every significant secret/fact:
who knows, who doesn't, who must NOT know yet, when learned,
shown on-page where. ConStory's knowledge-contradiction subtype
is exactly this table failing. Rules:

- a character acts only on their Knows list — suspicion needs
  shown evidence
- reader-knows ≠ character-knows — the dramatic-irony inventory
  is where suspense lives
- learning must be shown or logged-with-source (no off-screen
  knowledge teleports)

## 4. The pins pattern — big state, small load

The load-index's key mechanism: `canon-pins.md` distills ONLY
what the chapter touches — names, dates, mechanics-rows,
pending-due, inherited state, texture for touched entities.
Trackers move to RESOLVE (open on trigger: sync-write or
pin-thin). The demotion law: a row unused 3 runs demotes a
depth; a demoted row's first miss re-arms it.

Our version: the sketcher's derivation IS the pin step — it
pulls the rows matching this chapter's entities/loops/facts
into the contract. State.md stays ~1–2 pages (the working set
fits); anything beyond gets resolved from the log, never
pre-loaded.

## 5. Sync, compaction, audit — the discipline

- **Writer emits deltas, never state.** The chapter's close
  files dispositions (what opened/paid/held, new facts, state
  changes) — the ledger owner reconciles at next plan, not a
  post-chapter ceremony. Prose is the event; the ledger is the
  index.
- **Compaction is audit-gated.** Rows compact only after a
  reverse check — the forge's bible-audit: shipped prose is
  canon; a stale tracker is the tracker being wrong, not the
  chapter. Periodic re-derive (per ~10 chapters or phase-close):
  does the state file still describe the pages?
- **The prior-render rule.** Rendered prose is canon even where
  trackers are silent — a detail that shipped binds the next
  chapter whether or not a row exists. Log lookups before
  inventing details on recurring entities.

## 6. The violation flags — what the ledger catches

The six hard breaks (state-tracker) + their ConStory mapping:

| flag | signature | ConStory class |
|---|---|---|
| teleportation | character where they couldn't be | simultaneity/duration |
| instant healing | injury ignored inside its window | timeline |
| phantom item | used but never acquired/lost | factual |
| knowledge leak | acting on unlearned info | knowledge contradiction |
| orphaned item | significant thing unmentioned 20+ ch | abandoned plot element |
| ghost character | absent 15+ ch unexplained | abandoned element |

Plus the drift classes ConStory adds worth a ledger row:
nomenclature confusion (name/term drift), appearance mismatch,
skill fluctuation (forgotten abilities), rule violations
(world mechanics contradicted), style/POV shifts.

## 7. The minimal file design (the light pipeline)

```
novels/<slug>/
  state.md   ← living, ~1–2 pages:
               ## open-loops   (question · opened · last-paid · age)
               ## promises     (owed · seeded · due-ish)
               ## canon        (facts + terms + mechanics)
               ## entities     (rows — see below)
               ## knowledge    (the matrix, secrets only)
               ## time         (in-world date + timers)
               ## reader-state (what the reader holds — the held
                              loops, secrets' awareness)
  arc.md     ← ~½ page: arc spine + phase question + slot +
               planned peak + phase types used (rotation)
  log.md     ← append-only: one row per chapter — the chapter-
               summarizer spec (plot · reveals · emotional arc ·
               setups planted · cliffhanger) + state deltas
```

**Entity rows — the granularity rule:** one line when it acts;
depth when it recurs. `Torren — senior courier, Wren's teacher ·
unexposed · knows the filing · last-seen ch.1`. Orgs/places/
items take the same row when they surface on-page. Rows dormant
~10+ chapters sink to a `## dormant` section (or the log) —
the working set stays the cast the story is actually using.

**What this drops vs. the forge (deliberately):** character
cards, dyads, per-file trackers, hostile gates, register config,
sync ceremony, the full load-index. Cost: advisory state — drift
accumulates without a canon-diff gate; the mitigation is the
sketcher citing state rows while deriving (contradictions
surface as findings) + periodic reverse-audit.

**Upgrade paths (when a row outgrows its line):** a character
that needs real depth graduates to a card; a LitRPG progression
ledger joins when the genre demands it; the full tracker suite
is the forge's territory — this design is the floor, not the
ceiling.

## 8. Honest limits

- The forge's tracker design is battle-tested at ~50 chapters of
  one novel; its categories are proven, but "which six are
  minimal" is our distillation, not a measured subset.
- NstAgent/ConWriter validate explicit state at ~100K words —
  ~60-100 light-novel chapters. 500-1000 ch is beyond every
  measured bound; the design should hold structurally
  (state/log split scales), but compaction + audit discipline
  carry more load the longer it runs.
- Error taxonomy is LLM-generation-specific; human-authored
  drift classes may weight differently (but the flags cover the
  same surface).
