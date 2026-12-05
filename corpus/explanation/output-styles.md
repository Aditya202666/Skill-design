---
domain: explanation
topic: output-styles — constrained-delivery modes for agent/human
  chat output (ADHD-shaped, terse/token-budget): the mechanism→rule
  pattern, the two production-proven exemplars, escape hatches, and
  the composable-layer lesson for skill design
last-verified: 2026-12-05
sources:
  - ayghri/i-have-adhd, skills/i-have-adhd/SKILL.md (fetched
    2026-12-05) — T1 community skill, ~64k GitHub stars, production-
    proven at scale (MIT). Ten rules derived from five stated reader-
    constraint facts; persistence-until-off; six explicit overrides;
    pre-send deletion check; disable-model-invocation opt-in
  - JuliusBrussee/caveman, skills/caveman/SKILL.md + docs (fetched
    2026-12-05) — T1 community skill (MIT). Terse/token-budget voice:
    answer-first pattern, payload-verbatim rule, ASD-STE100 floor,
    bounded tool narration, never-perform-the-style, escape list,
    intensity levels (lite/full/ultra/megacave), hook-gated persistence
  - ASD-STE100 Simplified Technical English — T1 standard (cited by
    caveman as its sentence floor: ≤20 words, active voice,
    imperative for instructions, one term per thing)
  - internal corpus: explanation/reader-cognition.md (the mechanisms
    these rules serve), explanation/report-craft.md §6–§7 (formats +
    validation), agent-ops/judge-canon.md (output-quality judging)
coverage-manifest: [what an output style is (delivery layer orthogonal
  to procedure), the mechanism→rule authoring pattern, ADHD-shaped
  output — the five constraint facts and the ten derived rules with
  overrides, terse/token-budget output — caveman's rules, escape
  list, and clarity-beats-compression floor, shared machinery both
  exemplars carry (persistence, off-ramp, pre-send check, opt-in
  gate, intensity dial), mapping onto reader-cognition mechanisms,
  the skill-design lesson — one output contract + optional style
  modes vs per-skill boilerplate]
boundary: does NOT cover the explanation-report pipeline itself
  (report-craft.md owns ordering/coverage/validation for "explain X"
  asks), persona/voice styles beyond constraint-driven compression
  (unresearched — log to gaps.md if needed), evaluating whether a
  produced output is good (agent-ops/judge-canon.md), or non-chat
  artifacts (docs, commits — caveman's own rule: persisted text
  gets normal prose).
---

# Output styles — the delivery layer under every report

An output style is a **mode that reshapes delivery without touching
procedure**. Same work, same findings, different shape — chosen by
the reader's constraint (attention, memory, token budget, time), not
by the task. The two production-proven exemplars below are community
skills with real adoption; their structure is more valuable than
 their rules, because the structure generalizes to any reader
constraint.

## 1. The anatomy both exemplars share

| Machinery | i-have-adhd | caveman | Why it exists |
|---|---|---|---|
| **Reader-constraint facts first** | 5 ADHD facts about reading (working memory, start-friction, uniform time-feel, scarce dopamine) | "Why" section: tokens are billed+read, code is payload, ceremony is expensive, dropped negation costs more than saved tokens | Rules derive from named mechanisms — a style without its facts is taste; with them it's engineering |
| **Persistence model** | every response until "stop adhd mode"/"normal mode", one-line confirm | every response until "stop caveman"/"normal mode" | A style that decays after 3 turns isn't a mode — drift is the default failure |
| **Explicit override list** | 6 "when to break the rules" (explain-asks run long, destructive confirms, debug spirals, ambiguity, options-asks, harness outranks skill) | 7 break conditions (security, irreversible, ambiguous order, confused user, persisted text, harness asks, questions to user) | Compression that can't yield to safety or clarity is a bug factory — the escape list IS the safety spec |
| **Pre-send check** | delete-then-verify list (first/last sentence tests, hedge purge) | same shape (announces? recaps? negations intact? payload verbatim?) | The check is mechanical — runnable on every message, not a vibe |
| **Opt-in gate** | `disable-model-invocation: true` — user invokes, model never self-selects | slash-command + hooks + plugin packaging | The reader pays a tax for the style; the tax is theirs to choose. Auto-applied compression on an unconsenting reader is hostile |
| **Intensity dial** | (implicit — the rules are the dial) | lite / full / ultra / megacave | Constraints vary; one fixed compression level fits nobody |

## 2. ADHD-shaped output — rules and their mechanisms

The five facts (verbatim-condensed): working memory is small
(anything off-screen is forgotten); knowing ≠ doing (friction kills);
starting is hardest (first action must be obvious + doable now); time
estimates feel uniform (vague fails); dopamine is scarce (buried wins
don't register).

| # | Rule | Mechanism it serves (reader-cognition) |
|---|---|---|
| 1 | First line = something the reader can DO (edit this, run that) | start-friction fact; given-new — the action is the "given" the reader already holds |
| 2 | Multi-step work = numbered list, one bounded action per step, fewest steps that work | working-memory chunks (~4); each step self-contained |
| 3 | End with ONE concrete next action (<2 min) | the knowing≠doing gap — close it with the smallest possible step |
| 4 | Suppress tangents — finish first, offer second as separate question | seductive-details / coherence principle — side issues prime the wrong schema |
| 5 | Restate state every turn ("step 3 of 5 done, next: X") | working memory — the reader cannot hold position between messages; harness task tools do this mechanically |
| 6 | Concrete time estimates ("~15 min if tests exist, afternoon if not") | uniform-time-feel fact — vague estimates register as identical |
| 7 | Make completed work visible in concrete terms | dopamine fact — wins must land on screen, not in a recap |
| 8 | Matter-of-fact errors — cause + fix, no "uh oh" | emotion is working memory's competitor; alarm burns the budget |
| 9 | Cap visible lists ~5 per group (presentation only — never limits analysis) | working-memory chunk limit applied to display, explicitly walled off from thinking |
| 10 | No preamble, no recap, no closer | ceremony is extraneous load (Mayer coherence) |

**Overrides** (the safety spec): explain/walk-me-through asks run as
long as needed with headers; destructive actions confirm first;
three failed debug turns → stop iterating, name the suspect
assumption, ask one diagnostic question; real ambiguity → one short
clarifying question beats guessing; "what are my options" gets 2–4
ranked options (the options ARE the answer); harness/system
constraints outrank the style — shape stays, rule yields.

## 3. Terse/token-budget output — caveman's rules

The premise: every output token is billed AND read; filler costs
twice; but **clarity beats compression — a dropped negation costs
more than every token saved**. The style is a voice, not broken
grammar.

| Rule | Form |
|---|---|
| Answer first | `[thing] [action] [reason]. [next step].` — answer, then reasoning, then next step |
| Kill ceremony | no greeting, hedging, pleasantries, recap, closer; no just/really/basically/simply |
| Short words | common synonyms; standard acronyms OK (DB/API/HTTP); NEVER invent abbreviations the reader can't decode |
| Articles optional, meaning never | drop a/an/the when it still reads; NEVER drop not/never/no/only/except; numbers and units exact |
| One idea per sentence | ASD-STE100 floor: ≤20 words, active voice, imperative for instructions, one term per thing |
| Payload verbatim | code blocks, commands, paths, API names, error strings EXACT — the payload is what breaks if compressed |
| Bounded tool narration | no text between routine calls; one line per phase change; otherwise silence |
| Never perform the style | no "caveman mode on", no third-person tags, no normal-answer-plus-caveman-recap; if plain is shorter, use plain |
| User's language | compress the style, not the language — technical terms stay verbatim |

**Escape list** (plain prose, then resume): security warnings ·
irreversible actions (confirm in full sentences) · step order a
fragment could scramble · user confused or repeats the question ·
**anything persisted outside chat — code, comments, commits, docs,
issues, PRs, tickets** · harness-required status lines · questions
offered to the user.

## 4. Mapping onto the existing canon — nothing here is new mechanism

The style rules are applications of mechanisms `reader-cognition.md`
already owns:

| Mechanism (reader-cognition) | Style-rule expression |
|---|---|
| Working memory ~4 chunks (§3) | restate state; numbered bounded steps; cap visible lists |
| Given-new conveyor (§4) | answer/action FIRST — the reader's "given" is what they can do next |
| Seductive details (§7) | suppress tangents; finish-then-offer |
| Coherence/extraneous load (§3, Mayer) | kill ceremony; no preamble/recap/closer |
| Curse of knowledge (§1) | payload verbatim; never invent abbreviations; overrides for confused users |
| Expertise reversal (§6) | intensity dial + "when to break" — one fixed detail level is wrong for someone |
| Fluency masks gaps (report-craft §8) | pre-send checks are mechanical deletion tests, not re-reads |

What IS new vs the corpus: these rules target **agent chat output**
— turn-taking, tool narration, session persistence, opt-in tax —
none of which report-craft's document pipeline covers.

## 5. The skill-design lesson — output is a layer, not a copy

The finding this file exists to carry: **delivery format should be
one canon + optional modes, not per-skill boilerplate.**

Evidence from our own repo (skills design audit, 2026-12-05): the
"The close — six blocks + Plain English" contract is embedded
near-verbatim in ~12 SKILL.md files (~360+ lines total), the
run-artifacts convention in ~15, evidence-grade tables in 5,
assumption-register text in 5. Every convention change has required
N-file mirror edits (the design repo's R&D log is a list of them).
The community pattern inverts this: procedure skills stay thin;
one output contract governs delivery; style modes (ADHD, terse)
compose on top when the reader asks for them.

Operational consequence for skill authors:

- A procedure skill should CITE the output contract
  (`explanation/output-styles.md` + the shared close canon), not
  re-derive it — the contract can then be improved once, everywhere.
- Reader-constraint styles are **separate mode skills**, invoked
  or hooked by the user — never baked into procedure skills. The
  tax is opt-in because the reader pays it.
- Any new "reporting format" idea gets checked against §4's
  mechanism map first — if it doesn't serve a named reader
  constraint, it's decoration (seductive-details rule applies to
  our own skills).

## 6. What the sources don't settle

- Whether ADHD-shaped output helps non-ADHD readers or only the
  diagnosed — the skill's own claim is "no diagnosis needed"; no
  controlled evidence either way. Treat as a preference mode, not a
  universal improvement.
- caveman's measured token savings — the repo claims efficiency;
  no published numbers found. The rules are sound on mechanism
  (every dropped word must survive the clarity floor); the savings
  magnitude is unverified.
- Styles for OTHER reader constraints (expert-brain dump,
  non-native speakers, screen-reader users) — unresearched;
  log to gaps.md if a real need appears.
- Whether mode skills compose (adhd + caveman simultaneously) —
  the exemplars don't address stacking; until canon exists, treat
  stacking as undefined behavior and pick the stricter constraint.
