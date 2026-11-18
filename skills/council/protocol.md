# protocol.md — the phases

Seven phases, sequential boundaries, parallel waves inside.
Every boundary is a legal early-exit — a run that stops early
with an honest answer is a success, not a truncation.

## P0 — FRAME

- Restate the ask verifiably — what would a good answer look like.
- Classify: closed ("should I take this offer") vs open-ended
  ("which business should I do"); personal vs organizational vs
  technical; one-way vs two-way door (provisional — the case file
  corrects it).
- **Canon routing**: `decisions/quality.md` +
  `psychology/judgment-and-decision.md` always; product bets →
  `product/direction.md`; architecture → `system-design/
  fundamentals.md`; UI → `ui/`; skill/procedure → `skill-design/`;
  code → `code/implementation-planning.md`; a scout matrix →
  `decisions/screening.md`. Missing domain canon → `gaps.md` line.

## P0.5 — ELICIT — see elicit.md

The intake. Produces `case-file.md`: personal facts, constraints,
driver + severity, motives (the pull + its source), objectives,
blindspot probes, declined items, stated lean (labeled
self-reported). For personal asks this phase IS the core — skip
it and the seats judge a generic human.

**Early exit**: if the case file reframes the ask into something
trivial or already-answered → decide-fast + journal, skip the rest.

## P1 — GATE

Tier: full / chambers / decide-fast, from stakes × reversibility ×
what the case file surfaced (harm-in-progress can escalate). The
gate must actually gate — a full council on a two-way door is a
cost defect, not thoroughness.

## P2 — BRIEF — investigator-advocates

Two parallel read-only briefers. They gather and grade evidence —
they argue *from* the record they built, not from the prompt.

- **FOR**: supporting evidence, prior art, feasible paths, the
  strongest honest case for.
- **AGAINST**: deliberately hunts the disconfirming record —
  postmortems, abandoned attempts, failure data, **world-blindspots**
  (licensing, locality economics, seasonality, supplier dependence,
  market saturation, government policy — what a noob wouldn't
  think to check).
- Both: corpus-first → primary sources → evidence table
  `claim · source · grade` → the argument → **not-found /
  not-checked** section (empty searches are findings).
- **EVI stop-rule**: gather until no plausible finding flips the
  ranking — watch the signatures (Oskamp: confidence rising,
  ranking unmoved; Russo: sequential sources confirming the
  leader).
- One bounded rebuttal round: evidence-vs-evidence replies.

**Early exit**: evidence-starved briefs → `insufficient-information
— run this probe` instead of spending the seats.

## P2.5 — RECONCILE

The chair dedupes the two tables: **agreed** facts (settled) ·
**contested** facts (flagged) · **missing** facts (gaps).
Contested-and-*checkable* claims route to probes — demonstrable
claims get demonstrated, never deliberated. Missing-*personal*
facts → one re-ask of the user, else a case-file gap that caps
confidence.

## P3 — POSITIONS

Seats produce structured positions (seats.md format), parallel,
locked before any cross-talk.

**Early exit (cheap-consensus flag)**: unanimous + clean record →
the ~90%-predetermined diagnostic says positions already predict
the verdict — skip cross-exam, flag it in the verdict.

## P4 — CROSS-EXAM — the overturn hunt

One bounded round, not open debate:
- All positions go visible.
- Each seat answers the strongest opposing point **and** states
  what-only-it-knows (hidden-profile mitigation).
- Each seat issues a private revised position.

Purpose, per canon: **error correction + the overturn tail** —
deliberation provably fixes factual errors and occasionally flips
to a better answer (~10% tail that skews correct). The round
exists to find that tail, not to converge — a unanimous revision
round is flagged, not celebrated.

## P5 — VERDICT — see verdict.md

The chair loads `decisions/deliberation.md` aggregation rules and
synthesizes: distribution, deciding facts, dissent, flip
conditions, confidence, the probe that would change it — or
`insufficient-information`. The chair aggregates, never
advocates; it has no stake in the outcome and shows no preference
before positions locked.

## P6 — JOURNAL — see journal.md

`decision.md` — reasoning before outcome, probabilities +
falsifiers, revisit trigger named. The journal is what compounds.

## Degrade clause

No subagent fan-out → seats run sequentially in-context with
positions still locked-before-visible (write all positions to
files before any seat sees the directory). Costs the parallelism,
not the independence. Contamination risk is stated in the verdict.
