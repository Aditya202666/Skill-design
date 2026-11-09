# ~/.config/devin/research/ — shared domain-knowledge corpus

Canonical store for domain knowledge consumed by ALL skills. Skills
carry procedure in their own `references/`; this corpus carries
knowledge. Written by `plan` mode `researcher`; versioned mirror in
`skills design/corpus/`.

## Structure

```
<domain>/<topic>.md        e.g. ui/visual-principles.md
gaps.md                    work queue — knowledge gaps observed in
                           real runs (what was needed, what the skill
                           did instead: asked / degraded / bluffed)
```

## File format

```markdown
---
topic: <domain>/<name>
sources: [<citations with dates>]
last-verified: <YYYY-MM-DD>
coverage: [<enumerated canon items>]
boundary: <what this file does NOT cover → who/what to consult>
---
<operational rules: tables, checklists, named principles>
```

Skill awareness line (in consuming skills): "domain knowledge for X
lives at `~/.config/devin/research/X/`; check the corpus before
asking the user or relying on memory."

Writer rules (researcher mode) — canon comes from T0 (canonical
books, official specs, seminal/empirical work) + T1 (production-
proven: adopted repos, postmortems, evals); T2 context only; T3
excluded. Every source justified in writing. Write for consumer
cognition (citable names, chunked rules, critical content not buried).
Researcher is built ON psychology: hunt disconfirming sources,
recency/virality/authority ≠ quality, seek failures deliberately,
never self-grade coverage. Freshness half-life by domain: AI/models
~quarterly, agent patterns ~6mo, methods ~annual, psychology/UI canon
~years. Full spec: repo `corpus/README.md`.
