# Phase 1 — Competitive teardown

Rows = hunt classes (from `rd-findings.md` + `review-points.md`). Columns =
competitors. Marks: **●** systematic hunt (named procedure exists),
**◐** partial / implied / bolt-on, **○** absent or structurally impossible.

Local skills read in full; market tools from docs/blogs/benchmarks (sources in
`rd-findings.md` and the Phase-1 research brief; vendor numbers treated as
marketing unless independently corroborated).

## The matrix

| Hunt class | ponytail-review | ponytail-audit | genral | raw agent | CodeRabbit | Greptile | Copilot CR | Claude CR | PR-Agent | reviewdog/Danger | Semgrep+AI | Diamond | Cubic | Bugbot |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| H1 Parity table (old-behavior same/diff/gone) | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ◐¹ | ○ | ○ | ○ | ○ | ○ | ○ |
| H2 Scenario matrix w/ break hypotheses | ◐ | ◐ | ◐ | ◐ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| H3 Silence map (soft branches named) | ◐ | ◐ | ◐ | ○ | ○ | ○ | ○ | ◐ | ○ | ○ | ○ | ○ | ○ | ○ |
| H4 Conditions read (env/config/defaults actual) | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| H5 Data>schema (real data shapes vs limits) | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| H6 Blast-radius contract + neighbor verified | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| H7 Purpose/second-signal check | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ◐² | ○ | ○ | ○ | ○ | ○ |
| H8 Steady-state / stasis rows | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| H9 Change-surface / callers census | ● | ◐ | ◐ | ◐ | ● | ●³ | ◐ | ●⁴ | ◐ | ○ | ○⁵ | ◐ | ◐ | ◐ |
| H10 Deletion/fence audit (removed guards justified) | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ◐¹ | ○ | ○ | ○ | ○ | ○ | ○ |
| H11 Intent reconstruction + untrusted metadata | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ◐ | ◐² | ○ | ○ | ○ | ○ | ◐ |
| H12 Scale/load hunt | ● | ● | ◐ | ◐ | ◐ | ◐ | ○ | ◐ | ○ | ○ | ○ | ◐ | ◐ | ○ |
| H13 Security/injection boundary | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ◐ | ○ | ●⁶ | ◐ | ◐ | ○ |
| H14 Test-quality audit (tests that can't fail) | ● | ● | ○ | ○ | ◐ | ○ | ○ | ◐ | ◐ | ◐⁷ | ○ | ○ | ○ | ○ |
| H15 Lean/deletion hunts (YAGNI, dead code) | ● | ● | ○ | ○ | ○ | ○ | ○ | ◐ | ◐ | ○ | ○ | ◐ | ◐ | ○ |
| H16 Evidence bar + separate verify pass | ◐ | ◐ | ◐ | ○ | ◐ | ◐ | ◐ | ●⁸ | ●⁹ | ●¹⁰ | ●¹¹ | ●¹² | ●¹³ | ◐ |
| H17 Severity ranking + cap + silence allowed | ◐ | ◐ | ○ | ○ | ◐ | ◐ | ●¹⁴ | ● | ● | ◐ | ● | ● | ◐ | ○ |
| H18 Execution / repro verification | ○ | ○ | ○ | ○ | ◐ | ◐¹⁵ | ◐¹⁶ | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| H19 Ops-readiness (deploy, observability, 2am) | ◐¹⁷ | ◐¹⁷ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ◐⁷ | ○ | ○ | ○ | ○ |
| H20 Adaptability (repo config/learned rules) | ◐¹⁸ | ◐¹⁸ | ○ | ○ | ●¹⁹ | ● | ● | ◐ | ● | ◐ | ● | ◐ | ◐ | ●²⁰ |

¹ Claude's OSS plugin runs a "removed-behavior auditor" finder angle + a
git-blame/history agent — closest to parity hunting in the market, but it's a
diff-hunk audit, not an enumerated same/different/gone table.
² PR-Agent's ticket-compliance check is the shallow version.
³ Greptile's repo graph is the strongest context story; still static (no
history, no env, no data).
⁴ Parallel finder agents + cross-file tracer + git-history agent.
⁵ Interfile taint exists but paid-tier; CE is single-file.
⁶ Its entire job — deterministic rule+dataflow hunting; strongest on this cell.
⁷ Danger can encode policy/process rules — mechanical only.
⁸ Find→Verify→Rank→Post; ≥80 confidence gate; <1% incorrect-mark rate claimed.
⁹ Second-pass self-reflection scoring with publish threshold.
¹⁰ Deterministic by construction — zero hallucination by *blindness*, not skill.
¹¹ Assistant layer suppresses likely-FPs (>95% claimed), Memories tune triage.
¹² Voting + self-critique validation layers before posting.
¹³ Dedicated Filtering agent; `{reasoning, finding, confidence}` structure.
¹⁴ Posts nothing on ~29% of reviews — "silence is better than noise" as shipped
behavior; effort tiers Lite/Balanced/Max.
¹⁵ TREX sandboxed E2E agent — only tool that *runs* the app; bolt-on tier.
¹⁶ New shell-tool capability on Actions runners; limited rollout.
¹⁷ Declares assumed load — partial blast-radius honesty, no neighbor checks.
¹⁸ No config; honors `shortcut:` comments as author decisions.
¹⁹ `.coderabbit.yaml` + Learnings + path_instructions — strongest shipped config.
²⁰ Learned-rules pipeline from triage outcomes — best learning loop shipped.

## Structural blind spots worth stating plainly

- **reviewdog/Danger**: catch exactly what's encodable; cannot judge
  correctness, intent, or anything not written as a rule. Value = determinism.
- **Semgrep**: rules without context → forced into the same AI-suppression
  arms race as everyone else; can't weigh business risk or read intent.
- **All SaaS tools**: repo-boundary blindness — no deploy config, no prod data
  distribution, no incident history, no services outside the index.
- **Copilot CR / CodeRabbit**: pricing caps depth (per-seat flat fee, <30s
  default reviews) → shallow-by-design default pass; depth is opt-in.

## The empty cells — differentiation targets

Across **every** competitor, these rows are empty or nearly empty:

- **H1 parity table** — nobody enumerates old behaviors as same/different/gone.
- **H4 conditions read** — nobody opens the actual config/env/defaults as
  review evidence.
- **H5 data>schema** — nobody asks what real input looks like vs declared
  limits.
- **H6 blast-radius contract** — nobody names out-of-scope in writing and
  verifies an excluded neighbor.
- **H7 purpose/second-signal** — nobody asks "does the real effect still
  arrive downstream" as a first-class hunt.
- **H8 steady-state** — nobody tests stasis, only transitions.
- **H10 deletion audit** — nobody systematically justifies removed guards
  (Claude's removed-behavior angle is the closest, still diff-scoped).
- **H19 ops-readiness** — nobody asks "what would make me revert this at 2am."

These map almost 1:1 onto `review-points.md`'s core hunts — the doctrine file
is already pointed at the industry's empty cells.

## Verdict — what "better" concretely means

`review` beats the field on this benchmark iff ALL of:

1. **Severity-weighted recall above every baseline** on the known-bug corpus
   (real reverted fix-commits + injected bugs), including the hard classes
   (deletion/parity, silence, conditions) where tools score ~0 today.
2. **Precision not worse**: valid-finding rate ≥ best baseline's; on clean
   decoy diffs it emits no fabricated must-fix findings (silence allowed).
3. **Whitespace coverage**: the matrix hunts H1/H3/H4/H6/H7/H8/H10/H19 are
   *executed and evidenced* (tables/maps produced), not gestured at.
4. **Evidence discipline**: every reported finding carries file:line +
   concrete failing case + mechanism — judge-verified, not self-claimed.
5. **Cost honesty**: declared read-scope per review; wall-time/token cost
   reported next to results — "better" that costs 10× for 2% recall isn't.
