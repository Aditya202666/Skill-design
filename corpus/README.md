# corpus/ — versioned mirror of the shared research corpus

Live location: `~/.config/devin/research/` — sibling of `skills/`,
shared across all skills and projects. This directory mirrors it per
the live/versioned sync convention (copy whole dirs after edits,
never edit only one side).

## What it is

Domain knowledge, canonical and shared. Skills carry *procedure* in
their own `references/`; the corpus carries *knowledge* any skill can
consume. Written by `plan` mode `researcher`; consumed by every skill
that declares corpus awareness.

## Structure

```
<domain>/<topic>.md        e.g. ui/visual-principles.md,
                           system-design/observability.md,
                           skill-design/evals.md
gaps.md                    the researcher's work queue — every run
                           that needed knowledge outside the corpus
                           logs: what was needed, what the skill
                           did instead (asked / degraded / bluffed)
```

## File format (the contract)

```markdown
---
topic: <domain>/<name>
sources: [<url-or-citation>, ...]   # primary sources, with dates
last-verified: <YYYY-MM-DD>
coverage: [<enumerated canon items>]  # the manifest — checkable
boundary: <what this file does NOT cover → who/what to consult>
---

<operational rules: tables, checklists, named principles, thresholds>
```

Rules for writers (researcher mode):

- **Source tiers** — canon comes from T0 (canonical books, official
  specs, seminal peer-reviewed/empirical work) and T1 (production-
  proven: adopted repos, postmortems, case studies, evals, serious-
  venue papers). T2 (reputable secondary) is context only. T3
  (tutorials, listicles, viral, unmaintained) is excluded from canon.
- **Justify every source** — each citation says why it earned the
  place (canonical / production-proven / empirical). Unjustified
  citation = T3 claim in T0 clothing.
- **Domain best-of signals** — repos: adoption+maintenance > stars ·
  models: SOTA per current evals + official docs, always dated ·
  psychology: peer-reviewed/empirical > pop-psych (every "law" traces
  to a study or is labeled heuristic) · methods: survived decade+.
- **Material-type matching** — how-it-works→docs/source ·
  does-it-work→evals · why-it-fails→postmortems · best-practice→
  canon+case studies · what's-current→dated recent sources.
- **Distill to operational rules** — the consumer is an agent
  mid-task: checklists, tables, named principles. Not essays.
- **Write for consumer cognition** — principles get canonical names
  (citable or they don't change decisions); rules chunk into
  tables/lists (recognition over recall); critical content early or
  late, never buried mid-file; frontmatter is the retrieval index.
- **Researcher psychology** — hunt disconfirming sources (confirmation
  bias), don't let recency/virality/authority/familiarity pick the
  canon (availability/authority/fluency biases), deliberately seek
  failures and negative results (survivorship), never grade your own
  coverage (overconfidence — the probe bench does that).
- **Coverage manifest** — enumerate what the canon contains; check
  each item is represented. Catches omissions at authoring time.
- **Boundary section** — what the file does NOT cover, explicitly.
  Consumers' research-gate fires at this edge.
- **Freshness** — `last-verified` stamp; half-life by domain: AI/
  models ~quarterly · agent patterns ~6mo · code methods ~annual ·
  psychology/UI canon ~years (spec versions still rev). Stale canon
  produces confident wrongness.
- **Gap-driven growth** — expand from `gaps.md` observed needs, not
  speculative completeness.

## Adequacy — measured, not claimed

1. Coverage manifest — mechanical, author-time.
2. Probe bench — fixtures where correct output requires citing
   corpus content; separates knowledge-gap (file lacks → queue) from
   procedure-gap (file has, skill didn't cite → skill fix).
   Boundary-honesty probes for out-of-corpus asks.
3. Gap log — recurring gaps on real work = the adequacy signal.
