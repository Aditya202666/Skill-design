# Phase 2 — Design: the `review` skill

Every element cites the Phase-0 failure (FM-#) / countermeasure (CM-#) rows or
Phase-1 matrix cells (H#) it exists to address. The skill is a **hunting
procedure**, not a checklist artifact: doctrine lives in referenced files,
loaded on demand.

## 0. Shape (Devin skill format)

```
~/.config/devin/skills/review/
  SKILL.md              small entry: doctrine, scope modes, the loop,
                        standing rules, output contract, file pointers
  hunts.md              the universal hunt bank (the core doctrine)
  scenario-matrix.md    how to build the per-diff scenario matrix
  verify.md             the verification pass (evidence re-derivation)
  output.md             the output contract (severity × confidence, caps)
  config.md             optional per-repo config spec (.review.md)
  stacks/
    python.md  js-ts.md  go.md  rust.md  shell.md  config-ops.md  sql-data.md
```

Why this shape: FM-9/FM-4 — context dilution and instruction decay. SKILL.md
carries only the spine (~150 lines, standing rules at top AND the operative
checklist immediately before the output contract — recency position).
Everything else loads on dispatch. (CM-17.)

## 1. Scope modes — auto-detected, never asked

| Signal | Mode | Review unit |
|---|---|---|
| diff file / `git diff` output / PR ref | change review | the diff + the code it touches |
| `HEAD`, `main..branch`, `last N commits`, staged | change review | same |
| folder/repo path, no change named | audit | traced hot paths, declared read-scope |
| named files/functions | targeted | those + their callers/callees |

Graceful degradation (CM-15, FM-1): no git → audit the named set; no tests →
test-hunt disarmed with reason; unknown stack → universal hunts only; huge
tree → hotspot map + written skip-list. Every degradation is *announced* —
"a hunt that can't run is a finding" principle: silent scope-shrinkage is
how reviews lie. (Stolen from chapter-gate's arming rule.)

## 2. The hunting loop — six passes

Procedure spine (Google navigate order: broad → main file → satellites;
showstoppers emitted as found, not batched).

**Pass 0 — Arming.** Detect mode + ecosystem. Read the repo's own law first
(AGENTS.md/README/lint config/.review.md) — the project's conventions outrank
generic style (genral's convention row, generalized). Emit the **armed-hunt
table**: every hunt `FIRE` or `DISARMED: <reason>`. No silent skips. (CM-19,
FM-4, FM-11.)

**Pass 1 — Orient (intent + blast radius).** Re-derive what the change is
*for* — from code shape and callers, not just the description, which is
read-but-untrusted (CM-14, CM-18; FM-5/FM-7). Write the **blast-radius
contract**: in-scope and out-of-scope named in writing, ≥1 excluded neighbor
that must stay unchanged (CM-7; matrix cell H6 — nobody does this).

**Pass 2 — Map (the change surface).** Entry points, callers census of every
touched symbol, data flows in/out, trust-boundary crossings, and the
**conditions list**: configs/env/flags/serialization/defaults the code runs
under — marked for actual reads in Pass 3, never assumed (CM-1, CM-5;
FM-1/FM-9; cells H4/H9).

**Pass 3 — Hunt.** Armed hunts fire per `hunts.md`; the scenario matrix is
built *from the map* (not a fixed checklist — CM-3/FM-4) with a predicted
break per row. Stack hunts load per detected ecosystem. Where subagents are
available, hunts fan out fresh-eyes and parallel; where not, sequential —
same artifacts either way (CM-11/FM-10).

**Pass 4 — Verify.** Separate pass, per `verify.md`: every candidate finding
re-derived against the code (open the cited lines fresh; construct the
failing case end-to-end; evidence/strong/speculative rating; speculative
demoted or dropped). Dedupe across hunts. Hostile self-sample of one
"clean" area (CM-11; FM-3/FM-10).

**Pass 5 — Report.** `output.md` contract: ranked by severity × confidence;
hard caps; mechanism + concrete case + fix direction per finding; the
fired/disarmed hunt table; mandatory `Not checked / assumed:` section;
clean reviews say `Looks good` + what was checked — silence is a valid
verdict (CM-12/CM-13; FM-2).

## 3. The hunt bank (hunts.md) — review-points generalized

| Hunt | Arms when | Produces | Cells |
|---|---|---|---|
| S-0 change-surface map | always | entry/callers/flows/conditions | H9 |
| P-1 parity table | any modified/replaced path | old behaviors: same/different/gone | H1 |
| P-2 fence pass | any deletion/simplification | each removed guard: justified or flagged | H10 |
| A-1 adversarial-input rows | any input-handling logic | matrix rows w/ predicted break | H2 |
| A-2 scale/steady-state rows | writes, loops, caches, retries | scale + stasis rows in matrix | H8, H12 |
| S-1 silence map | catch/log-continue/default/`??`/fallback present | per soft branch: named failure → resulting state → who notices | H3 |
| S-2 conditions read | env/config/flag/serialization on path | actual values read and cited | H4 |
| S-3 data>schema | storage/serialization/limits on path | real shapes vs declared limits | H5 |
| B-1 blast-radius contract | always | in/out-of-scope + neighbor verified | H6 |
| B-2 purpose/second-signal | always | does the real effect still arrive | H7 |
| B-3 2am revert test | deploys, migrations, flags, writes | revertibility + detection + growth | H19 |
| C-1 contract drift | signature/return/error-shape changes | every caller re-checked | H9 |
| C-2 timing/concurrency | shared state, async, retries | interleavings that break | H12 |
| T-1 test-quality | tests present/changed | tests that can't fail flagged | H14 |
| X-stack | detected ecosystem | stack-file hunts armed | per-stack |

Soft-vocabulary ban: "should consider" is never a hunt — a hunt either runs
and produces an artifact, or is disarmed in writing (chapter-gate's
step-discipline, ported). (CM-19.)

## 4. Adaptability layer

- `.review.md` at repo root (spec in `config.md`): `waive:` (hunt class +
  reason + date), `arms:` (project-specific hunts), `context:` (expected
  load/env the reviewer must assume). Waivers are *reported* in the hunt
  table — a quiet waiver is a stealth change (gate-diff doctrine).
- Project conventions read before judging (AGENTS.md, README, lint/test
  config, existing helpers) — reuse beats invention; `shortcut:`-style
  marked decisions are decisions, not findings (ponytail rule, adopted).
- Learning surface = the config file itself: a dismissed finding class
  becomes a `waive:` row with a reason — comment-level learning, honest
  and inspectable (CM-20).

## 5. Fresh-eyes structure

- Same-context by default (any agent can run it); where subagents exist,
  Pass-3 hunts + Pass-4 verify spawn cold — the finder never grades its own
  work, the verifier never sees the finder's confidence (FM-10, CM-11).
- Evidence standard identical either way: file:line + concrete case +
  mechanism; the verify pass re-derives, it doesn't re-ask.

## 6. Output contract (output.md)

- Ranked findings, numbered across groups: `BLOCKER` (wrong result/data
  loss/security at expected conditions) → `HIGH` (breaks on plausible
  input/load, silent failure) → `MEDIUM` (edge/scale, degraded) →
  `LOOK` (speculative — quarantined, ≤3, labeled unverified).
- Per finding: title + `file:line` + What / Break (concrete case → wrong
  result → mechanism) / Evidence (the read that proves it) / Fix (smallest
  direction) / Notices (who finds out — silence class).
- Verdict line; `Hunts:` fired/disarmed table; `Not checked / assumed:`
  mandatory; `Lean:` line only where real deletion is proposed.
- Caps: LOOK ≤3, MEDIUM ≤5 — if more exist, say how many were held back
  (FM-2; Tricorder noise budget).
- No severity-free lists, no "consider", no style taste.

## 7. What "better" must prove (carried to Phase 4)

Bench measures: severity-weighted recall on known-bug diffs, valid-finding
rate, FP rate on clean decoys, actionable share, noise ratio, wall-time.
Whichever cells in the matrix this design claims (H1–H8, H10, H19) get
scored by whether the artifacts (parity table, silence map, blast-radius
contract) actually appear and whether they produced the catch.
