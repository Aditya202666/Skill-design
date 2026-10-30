# research/

All R&D behind the skills — competitive teardowns, failure taxonomies,
readability canon. Design decisions cite these files.

| File | Covers |
|---|---|
| `review-competitive-rnd.md` | Original review-skill research: review failure modes, competing methodologies (greptile/coderabbit/qodo/genral), hunt design |
| `coder-competitive-rnd.md` | iter10 R&D: addyosmani/agent-skills (117k★), obra/superpowers (260k installs), karpathy-guidelines, done-gates, verify-before-done — the proven skeleton we adopted |
| `agent-failure-taxonomy.md` | Trajectory-study data: false premise 30.7% + spec neglect 14.9% = 45.6% of decisive agent errors; silent semantic failure; action bias; issue interference. Why the omega bench planted what it planted |
| `readability-principles.md` | The clean-code canon (Tidy First, Fowler, Google, Zen) — what transfers to agents and what the coder "Shape" block adopted |
| `review-tools-rnd.md` | Production review tools teardown: CodeRabbit's 4-axis findings (effort = the differentiator), Greptile's confidence score, Qodo's counts-by-category, PR-Agent's judgment/rendering split, AWS finding-filter, tidyverse labels — and what ours does that they don't |
| `review-report-design.md` | BLUF/inverted-pyramid/progressive-disclosure canon applied to the report — verdict-first, findings index, effort axis, finding filter |
| `debug-skill-rnd.md` | Debug-skill R&D: Agans' 9 Rules, Zeller's scientific method (hypothesis→predict→test), Debug2Fix (+20% from debuggers), agent-loop canon — converged requirements |
| `executor-skill-rnd.md` | Executor-skill R&D: executing-plans teardown (ledger/rulings/completion contract), spec-kit converge loop, DoD skills, Gawande + DO-178C traceability, long-horizon agent research, non-code evidence canon — converged requirements |
| `real-world-bug-taxonomy.md` | Two production audits distilled (DW Sync 45 issues / Outage 147 findings) → 15 bug classes mapped to skill owners + the 9 new classes added |
| `plan-skill-rnd.md` | Planner-skill R&D, four modes: code (premise-verification canon, plan-approval rules, vertical slicing), ui (Laws of UX/Gestalt/Norman canon, WCAG+USWDS color rules, states matrix, heuristic eval), skill (authoring + eval canon, bench rules), system (ATAM tradeoffs, essential/accidental, measurement discipline, observability, agent-system canon) |
