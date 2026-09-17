# Prompt — build & prove the `review` skill

Paste the block below into your agent. Assumes the agent runs on this machine.

---

# Mission

Design, build, and **prove** a global skill named `review` — an advanced,
systematic code-review skill that works on any repository, folder, diff, or
change-set, in any language — and benchmark it against the best review
skills/plugins currently available until it demonstrably outperforms them.

The skill's philosophical core is `/home/convertcart/aditya/Projects/skills
design/review-points.md`: a hunter's doctrine — parity, adversarial input,
silence, environment-as-part-of-the-change, data-over-schema, scenario
matrices with hypotheses, blast radius as contract, two-signal expectations,
purpose-checks, steady-state. **Read the full file before anything else.**
Generalize it: the hunts are universal, the examples are MySQL/ETL-flavored —
the doctrine file must keep the hunts and lose the stack accent.

# Working rules

- Read referenced files fully. Do not skim.
- Honest over impressive. "Proven better" means *measured* better on a fair
  benchmark — never asserted. Where competitors win, report it.
- Follow the target platform's skill format exactly (Devin: `SKILL.md` +
  supporting files, progressive disclosure — small entry file, doctrine
  loaded on demand).
- Reviews are read-only. Never modify repos under test.
- No AI attribution in any generated artifact.
- Work in `/home/convertcart/aditya/Projects/skills design/` for all R&D,
  design, and benchmark artifacts.

# Phase 0 — R&D: how review agents actually fail

Before writing a line of the skill, research and write `rd-findings.md`:

- Skill design mechanics: context discipline, progressive disclosure,
  subagent fan-out / fresh-eyes patterns, instruction decay over long
  context, when checklists help vs. when they cause rubber-stamping.
- Known LLM code-review failure modes — and the countermeasure the design
  must carry for each: diff-only blindness (not reading surrounding code and
  callers), severity flattening (nitpick noise burying real findings),
  hallucinated faults, checklist drift, reviewing mechanism instead of
  purpose, missing the change's intent.
- Review doctrine worth stealing: Google's eng review practices,
  attack-surface/STRIDE thinking adapted to correctness, and the
  parity/regression-hunt doctrine in review-points.md.

The output is a failure-mode → countermeasure table. Every later design
decision must trace back to a row in it.

# Phase 1 — Competitive teardown

Analyze every review skill/tool reachable locally, plus the notable market
ones via docs/web:

- **Local:** `ponytail-review`, `ponytail-audit`, `ponytail` (lazy-senior
  doctrine) under the ponytail plugin cache; `genral` at
  `~/.config/devin/skills/genral`; any other review-ish skills in
  `~/.config/devin/skills/` and `.devin/skills/`.
- **Market:** CodeRabbit, Greptile, Copilot code review, Claude Code review
  patterns, reviewdog/Danger-style linters-as-reviewers, semgrep-assisted
  review.

For each: read its actual instructions, extract the doctrine, list what it
hunts, what it *structurally cannot see*, output format, and its
adaptability mechanism. Produce `competitive-matrix.md`: rows = hunt
classes (Phase 0 + review-points), columns = competitors. The empty cells
are the differentiation targets. End with a verdict defining what "better"
concretely means for this skill.

# Phase 2 — Design

Write `design.md` before writing the skill:

1. **Scope modes** (auto-detected, never asked): change review
   (uncommitted / staged / last-N-commits / PR-diff), repo-or-folder audit,
   targeted file review. Graceful degradation: no git, no tests, unknown
   stack → reduce scope, say so, keep hunting.
2. **The hunting loop** — how review-points.md becomes procedure: parity
   table (old path's behaviors: same/different/gone), adversarial-input
   scenarios *with predicted-break hypotheses*, silence map (every
   catch/log-and-continue gets named failure + resulting state + who
   notices), conditions read (framework config, runtime flags,
   serialization, defaults — read actual, never assume), data>schema,
   blast-radius contract with out-of-scope named in writing, two-signal
   expectations, purpose check, steady-state, "what would make me revert
   this at 2am".
3. **Adaptability layer** — ecosystem detection; read the project's own
   conventions (AGENTS.md, README, lint/test config) before judging;
   universal hunts vs stack-specific hunts kept in separate files.
4. **Fresh-eyes structure** — where a single pass suffices vs. where
   subagent fan-out pays; findings must carry evidence (file:line) — no
   vibe-findings.
5. **Output contract** — ranked findings (severity × confidence), each
   with evidence, the mechanism of the break, plain-English explanation,
   and fix direction; an explicit "not checked / assumptions" section; no
   severity-free laundry lists.
6. **Repo config** — a small optional per-repo config for
   project-specific arms/waivers.

Every design element cites either a Phase-0 failure row or a Phase-1
empty matrix cell.

# Phase 3 — Build

Implement `~/.config/devin/skills/review/` (SKILL.md + supporting files).
SKILL.md stays small; doctrine/checklists live in referenced files.
Port review-points.md into generalized doctrine. Ship v1; Phase 4 iterates.

# Phase 4 — Benchmark: prove it

Build the harness *before* claiming anything:

1. **Corpus** — ≥8 diverse targets: ≥4 languages/stacks, mixed shapes
   (service, library, scripts, config-heavy), ≥2 with real git history.
2. **Known-bug diffs** — the measurable set: take real bug-fixing commits
   (or injected plausible bugs), present the diff without fix context,
   record whether each reviewer catches it. Ground truth known → real
   precision/recall numbers. Keep a held-out set the skill is never tuned on.
3. **Open audits** — repos with no ground truth: collect all findings,
   blind them (strip skill names), judge validity/severity/actionability
   with a separate fresh judge pass.
4. **Baselines** — `ponytail-review`, `ponytail-audit`, `genral`, and a
   no-skill raw-agent control — identical conditions: same diff, same
   tools, same model.
5. **Metrics** — severity-weighted recall on known bugs, valid-finding
   rate, false-positive rate, actionable share, findings-to-noise,
   tokens + wall-time. One table, per-run rows.
6. **Iterate** — attribute every miss to a skill gap, fix the skill,
   re-run. ≥2 rounds, until it beats the best baseline on
   severity-weighted recall without losing precision. Log every change
   and the miss it targeted.

Honesty rules: same model and tool access for all reviewers; never tune
on test items; report losses next to wins.

Deliverables: `bench/` harness + `benchmark-report.md`.

# Phase 5 — Report

`REPORT.md`: architecture, the matrix, benchmark numbers, where `review`
wins, where it still loses, what's next. If it doesn't beat baselines on
an axis, say so with evidence.

# Definition of done

- `~/.config/devin/skills/review/` invocable on a diff, a git-less folder,
  and a full-repo audit — demonstrated on ≥2 stacks.
- `benchmark-report.md` with severity-weighted recall above every baseline
  and precision not worse — or an honest statement of where it stands.
- Zero unverified claims in the report.
