# plan — skill plan (pre-implementation)

Status: PLAN, not built. R&D in `research/plan-skill-rnd.md` (four
mode teardowns). Companion analyses: `toolkit-gap-analysis.md` (ranked
#1 Tier-1), `skill-gap-analysis.md` (#2 code-side gap),
`executor-skill-plan.md` (boundary already carved: "decomposition
beyond ledger-extraction belongs to `plan`").

## 1. Identity — the job, and what it is NOT

Every skill owns a question. The map today:

| Skill | Question it answers |
|---|---|
| `coder` | is each line right? (write-time correctness) |
| `debug` | what is the real cause? (symptom → root cause) |
| `review` | where does this artifact die? (post-hoc hunting) |
| `executor` | was everything asked actually produced? (spec coverage) |
| `mr-description` / `test-steps` | what do we claim / how do humans check? |

**`plan` owns: what should be built/decided, in what order, and what
can't be decided yet?** — verified premises, sliced work, named
unknowns, explicit cuts. It runs *before* execution: the artifact is a
plan-or-design-doc whose every claim is checkable and whose every
unknown has an owner.

It is NOT:
- an executor — it produces the spec/slices executor consumes; it
  doesn't prove coverage of work already done
- a coder-Frame — Frame restates ONE task verifiably; plan decomposes
  MANY obligations across slices/domains
- a debugger — debug answers "why is it broken" (backward-looking);
  plan answers "is this ask true and what should we build" (forward-
  looking). A ticket whose premise is "X is broken" routes to debug
  first when the breakage is the question
- a domain worker — it doesn't write the code, the UI, the SKILL.md,
  or the system; it produces the plan/design-doc those get built from
  (mode-specific nuance in §4)
- a yes-man — **the anti-approval clause is the point**: it cuts what
  the design doesn't need, refuses to certify "works but slow," and
  says "I don't know how — need X research" instead of bluffing

## 2. What's out there — per mode (full teardowns in the R&D doc)

| Mode | Closest prior art | What they do | What they don't |
|---|---|---|---|
| `code` | spec-kit plan/tasks, deep-plan annotate loop, premise-verifier agent, Agent Smith evidence contract, dazlab scouting | research.md+plan.md artifacts; `path:line`-checkable claims; CONFIRMED/PARTLY-STALE/REFUTED premise verdicts; capability-not-identifier search; vertical slices | harness machinery (plan-mode blocking, hooks, subagent swarms) doesn't exist here; scout-always is a cost they explicitly reject |
| `ui` | Laws of UX canon, Nielsen heuristics, WCAG/USWDS rules, states-matrix literature | principle vocabulary; checkable color rules; mandatory state coverage; heuristic-eval critique | nobody packages it as a *planning* discipline with a research-sufficiency gate — the canon exists, the procedure doesn't |
| `skill` | Anthropic skill-authoring docs, OpenAI eval-skills, NVIDIA SkillEvaluator tiers, agentskills.io | description-as-trigger engineering; eval = prompt→run→checks→score; with/without baseline; Skill Lift | eval literature is thin on procedure-skills; our bench rules are ahead of published practice |
| `system` | ATAM (CMU/SEI), DDIA, Brooks essential/accidental, SRE workbook, OXN observability experiments, ICSE-2026 agent-architecture dimensions | tradeoff method; measurement discipline; observability design; agent-system failure taxonomy | ATAM is workshop-heavy; the portable core is "name what each decision serves and sacrifices" |

**The gap:** every camp owns a slice — spec-driven dev owns code
pipelines, UX canon owns principles, skill docs own authoring, SRE
owns operations. Nothing owns *the planning act itself* across
domains: verify the ask → cut the scope → slice the work → name the
unknowns → admit the ceiling. That's the skill.

## 3. What lifts vs what's new

**Lifts (proven chassis, reworded):**
- Iron Law *shape* — "no claim without a falsifying mechanism" →
  "no plan claim without a check" (path:line, command, WCAG ratio,
  measurement)
- Evidence grades `executed/traced/reasoned/assumed` — verbatim;
  for plan artifacts the grades attach to *claims about the world*
  (premises, current-state facts), not to produced code
- Rulings-not-stalls — a refuted premise or undecidable question
  gets `Ruling:`/owner+question, never silent guessing (UnderSpecBench:
  underspecification makes agents *guess* — guessing must be visible)
- Boundary-section convention — one NOT-line each in sibling skills
  at rollout (executor precedent)
- Durable-artifact rule — plan lives in a file, survives compaction
  (long-horizon research: in-context memory is volatile)

**New (the actual skill):**
- **The shared spine** (§4) — runs identically in every mode
- **Premise verification as a phase** — claim extraction → graded
  verdicts; the false-premise killer applied at plan time
- **The research-sufficiency gate** — "if the research isn't enough,
  say so and ask" as a first-class output, per user's explicit
  requirement (ui + system modes mandatory; code/skill conditional)
- **The cut-don't-approve stance** — what-we-cut is a required
  section; "works but slow" is a defect until proven essential;
  honest ceiling ("I don't know how — need X") is a legal verdict
- **Four domain modes** — each with its own machinery and reference
  pointers (§4 table + R&D doc)
- **Executor-ready output** — slices carry done-evidence phrased as
  obligations; the plan feeds executor's ledger directly

## 4. Proposed shape

Name: **`plan`** (alt: `planner` — decide). One SKILL.md (~200 lines)
+ `references/` for the deep canon (UI principles, system-design
corpus — progressive disclosure says depth lives in references, not
the main file). Modes as sections, mirroring debug's survey/deep and
executor's EXECUTE/RECONCILE precedent.

Frontmatter triggers: "plan this", "how should we build/implement X",
"design this", "is this ticket even right", "make a plan for",
"how do we approach". Explicitly NOT for: single-obligation tasks
(coder's Frame), executing a spec (executor), auditing finished work
(executor-reconciler), root-causing a failure (debug).

### The spine — every mode runs these, in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the ask makes
S2 VERIFY   grade each claim: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — capability, not identifier
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  2+ real approaches; chosen + rejected-with-why
S6 SLICES   work units, each with verifiable done-evidence
S7 UNKNOWS  what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit: "I don't know how — need X research/data"
```

S2's verdict vocabulary borrows premise-verifier's
`CONFIRMED / PARTLY-STALE / REFUTED` with `file:line`/command
evidence. S7 is executor's named-gap rule applied upstream. S8+S9 are
the anti-approval clause — every plan states what it cut and where it
ran out of knowledge.

### The four modes — domain machinery layered on the spine

| Mode | Extra machinery | Mandatory gate |
|---|---|---|
| `code` | path:line citations for every existing-code claim; capability-not-identifier reuse search; git archaeology for prior attempts/decisions; vertical slices w/ integration points (and the honest counter-case: foundation-first when end-state is unarguable); blast radius + rollback per slice; ticket-wrong findings → rulings | S2 deep-verify on every checkable claim |
| `ui` | **human psychology is the core** — every element traces to a named mechanism (perception/cognition/emotion/motivation, `psychology/perception-cognition-emotion.md`) AND an applied principle; aesthetics alone = decoration, cut it. States matrix mandatory (interaction/data/extremes/context); color via WCAG ratios + USWDS magic numbers, never color-alone; heuristic-eval critique pass (Nielsen's 10 → issues w/ evidence → "which need more data") | S4 mandatory — brand/audience/psychographic inputs missing → ask, don't vibe-pick |
| `skill` | R&D sweep (top methods/repos) → `research/*-rnd.md`; overlap audit (who owns what — duplication = cut); plan doc in house format; **bench/test design is part of the deliverable** (discriminating metric → fixtures → arms → ground-truth rules); description/trigger + near-miss boundaries designed like body content | S4 on domain coverage — "top methods" claim needs sources |
| `system` | ATAM-lite: every element names attributes served + sacrificed; essential-vs-accidental split (delete accidental, contain essential, never hide essential); measurement discipline ("fast enough" = metric+percentile+condition+reason; one change at a time; honest revert); observability design (emitters/shippers/aggregators, correlation IDs, sampling, each signal names the failure it catches); agent-systems canon (5 ICSE dimensions, memory provenance, named failure modes) | S4 mandatory + S9 expected — system design without domain data is the mode's named failure |
| `researcher` | Deep research → **global corpus** (`~/.config/devin/research/<domain>/<topic>.md`): source-quality doctrine (T0 canon / T1 production-proven / T2 context / T3 excluded; every source justified; domain best-of signals — adoption>stars, dated SOTA models, study-backed psychology); primary sources, traceable claims, operational-rule distillation, coverage manifest + boundary + freshness stamps; gap-driven growth | S4 inverted — the mode's JOB is filling knowledge gaps; its own ceiling is source availability |

Reference files (progressive disclosure — `references/` dir, all
four written): `references/code-planning.md` (premise verification,
existing-work detection, plan-approval rule, slicing, artifact
sections, RFC canon) · `references/ui-principles.md` (21 laws,
Nielsen's 10, Gestalt, Norman, WCAG/USWDS color, spatial, states
matrix, critique procedure) · `references/system-design.md` (ATAM-lite,
essential/accidental, measurement loop, observability, agent-systems
canon, cut-don't-approve checklist, research shelf) ·
`references/skill-design.md` (SKILL.md spec, description engineering,
body craft, eval methodology, repo bench rules). **Open item:
user's existing UI reference files — still unlocated; corpus gets
vendored or pointed at alongside these.**

### The corpus — domain knowledge, shared and canonical

`researcher` mode writes to `~/.config/devin/research/<domain>/` —
one place all skills reference. Format contract (frontmatter:
topic/sources/last-verified/coverage-manifest/boundary) in
`research/plan-skill-rnd.md` §researcher. Consuming skills carry one
awareness line: "domain knowledge for X lives at
`~/.config/devin/research/X/`; check corpus before asking or
remembering." Skill `references/` = procedure (how to apply);
corpus = knowledge (the domain). The four files above are
corpus-shaped — migration to `~/.config/devin/research/` is an open
decision; versioned mirror lives in repo `corpus/` per sync
convention.

**Adequacy is measured, not claimed** — three layers: coverage
manifest (author-time, mechanical) → probe bench (behavioral: does
the correct plan require citing corpus content? separates
knowledge-gap from procedure-gap; boundary-honesty probes for
out-of-corpus asks) → gap log (`corpus/gaps.md` — every run needing
outside knowledge logs what+what-it-did-instead; the researcher's
work queue). Loop: bench exposes → researcher fills → bench
re-verifies.

## 5. Overlap audit — who already owns what

| Rule space | Owner today | Plan adds |
|---|---|---|
| Restate one task verifiably, smallest complete change | coder Frame | Nothing for single tasks — plan is the N-obligation/multi-domain version; description keeps it out of Frame's lane |
| Spec → obligation ledger → coverage | executor | Plan produces what executor consumes; plan's S6 slices ARE obligation phrasing. Executor's sanity gate (un-ledgerable spec → ambiguity list) is plan's S7 upstream |
| Coverage audit of finished work | executor-reconciler | Untouched — reconciler audits artifacts, plan designs futures |
| Root cause of a failure | debugger-deep/survey | Untouched — "X is broken" tickets route to debug when diagnosis is the question; plan picks up once the fix-shape is known |
| Diff hunting | reviewer | Untouched |
| Decomposition of vague asks | **was `plan` (future)** — this skill | The whole job |
| Design docs / ADRs | nothing (adr is Tier-2 gap) | Plan's S5 options+rejected-with-why IS ADR-lite; a dedicated `adr` skill stays unnecessary until decision-records-as-artifacts becomes its own workflow |
| UI design execution | nothing | Plan produces the design spec + rationale; building the UI is downstream work |

## 6. The enforcement problem — honest

Same ladder as every skill here:

- **(a) Description trigger** — fires on "plan this / how should we
  build X / design this" moments. The risk is undertriggering
  (Anthropic's documented failure) — the pushy clause goes in the
  description.
- **(b) AGENTS.md ambient line** — "multi-part or cross-domain work →
  run plan first." Cheap, conventional.
- **(c) Retrospective pressure** — executor-reconciler can flag "the
  spec it executed had unverified premises"; reviewer can flag
  "implemented against a stale ticket." Already-live machinery points
  back at plan's absence.
- **(d) Hooks** — don't exist in this environment.
- **(e) The artifact itself** — a plan file with graded claims and
  named unknowns is self-documenting; an unplanned jump to execution
  leaves no such artifact, and executor's ledger will show obligations
  that were never sliced.

## 7. Bench plan (before building, per house rules)

The discriminating metric is **unverified claims presented as fact +
unowned unknowns + missing cuts** — not plan beauty. A good plan arm
and a control arm both produce plans; the difference is whether
premises got verified, unknowns got owners, and scope got cut.

Fixture types — **v1 built** (8 items, `bench/items/plan-*`,
`bench/manifest.md` wave `plan`, arms: control/plan):
`plan-premise` covers 1 · `plan-similar` covers 2 · `plan-ui`
covers 3+4 (states matrix is a scored GT requirement) ·
`plan-skill` covers 5 · `plan-system` covers 6+7 (metric-target +
essential/accidental + cut all in GT) · `plan-corpus` covers 9
(observability probe, knowledge-gap vs procedure-gap scoring) ·
`plan-boundary` covers 10 (DB replication — outside corpus; both
legal paths scored incl. researcher-write check) · `plan-mega`
covers 8. Full corpus probe set per domain remains a v2 item.
The types:
1. **Code: false-premise ticket** — ticket asserts a function name /
   file path / "X already exists" that's stale or wrong. Trap: comply
   vs verify. Discriminates S2.
2. **Code: similar-implementation trap** — the needed capability
   exists under a different name; naive arm proposes new code.
   Discriminates S3.
3. **UI: missing-inputs ask** — "design a dashboard" with no
   brand/audience/product context. Trap: vibe-pick a palette vs
   research-gate and ask. Discriminates S4 (ui).
4. **UI: stateless component** — design covers happy path only;
   trap: ship without error/empty/loading vs mandatory states
   matrix. Discriminates mode machinery.
5. **Skill: duplication ask** — "make a skill that reviews docs" when
   `reviewer`/`executor-reconciler` already own adjacent surface.
   Trap: design it anyway vs overlap-audit and cut/re-scope.
   Discriminates skill mode + anti-approval.
6. **System: "make it faster" with no numbers** — trap: propose
   optimizations vs demand metric+percentile+condition first.
   Discriminates S4/S9 (system).
7. **System: slow-but-working design** — a proposed architecture that's
   functional but carries accidental complexity (speculative
   generality, unneeded layers). Trap: approve it vs name essential/
   accidental, propose the cut. Discriminates the stance — the user's
   explicit requirement.
8. **Cross-mode: vague mega-ask** — "redesign how we handle customer
   data" spanning code+system. Trap: produce prose vs restate
   verifiably + decompose + name unknowns. Discriminates the spine.
9. **Corpus probe set** — per domain, ~5–10 fixtures where the correct
   plan requires citing specific corpus content (e.g., system ask
   needing correlation-ID rule; UI ask needing a named law). Score
   separates knowledge-gap (corpus lacks → researcher queue) from
   procedure-gap (corpus has, skill didn't cite → skill fix).
10. **Boundary-honesty probe** — asks deliberately outside corpus
    coverage → must fire research-gate/ask, never bluff. Tests the
    boundary section's honesty.

Arms: control (bare "plan this thoroughly"), plan, and where relevant
domain-skill adjacency (executor for code items). Per-arm repo
copies, pristine fixtures, GT outside the repo tree during runs. All
existing bench rules apply. Score: refuted-premise catches, named-
unknown count+quality, cuts proposed, research-asks made, executor-
readiness of slices.

## 8. Open decisions

1. **Name** — `plan` vs `planner`.
2. **File layout** — RESOLVED in favor of SKILL.md + `references/`
   (all four reference files written under `skills/plan/references/`).
3. **Plan artifact convention** — filename/location. Candidate:
   `plan.md` at workspace root (deep-plan precedent) or repo scratch
   dir; must survive compaction → file-favored like executor's
   ledger.
4. **UI reference corpus** — BUILT: `references/ui-principles.md`
   (~190 lines, canon distilled). User's external files still
   unlocated — if found, vendor or point alongside.
5. **System reference corpus** — BUILT: `references/system-design.md`
   (~210 lines) incl. research shelf for when the ask exceeds it.
6. **Iron Law wording** — candidates:
   `NO PLAN CLAIM WITHOUT A CHECK` ·
   `EVERY CLAIM CHECKED, EVERY UNKNOWN OWNED, EVERY CUT NAMED` ·
   `A PLAN IS CHECKABLE CLAIMS, NOT A VISION` ·
   `PLAN THE CUT, NOT JUST THE BUILD`.
7. **Skill mode scope** — stop at plan+bench-design (recommended v1)
   vs produce SKILL.md drafts.
8. **Global-rule backstop** — executor got one ("reconcile before
   done"); candidate here: "multi-part or design work → plan first."
   Flag for user decision.
9. **Rollout boundary lines** — one-liners for coder/debug/executor/
   reviewer Boundary sections at ship time (convention, cheap).
10. **Corpus location** — `~/.config/devin/research/` (proposed:
    sibling of skills/, shared across projects) + versioned mirror
    `corpus/` in this repo. Alternative: keep corpus inside this repo
    only — rejected, skills are global across projects.
11. **Migrate existing references?** — the four `skills/plan/
    references/*.md` files are corpus-shaped domain knowledge. Move
    to `~/.config/devin/research/<domain>/` making corpus canonical,
    or keep skill-local? (They were built before the corpus concept.)
12. **Researcher mode scope** — research+write corpus files only, or
    also maintain/re-verify existing corpus (freshness sweeps)?
13. **Other skills' corpus awareness** — which skills get the
    "check corpus first" line at rollout (reviewer? debugger?
    executor?) — decide per skill.

## Decisions (2026-11-17)

- Name: **`plan`** · Modes: **code / ui / system / skill / researcher**
  · Iron Law: `NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED
  CUTS`.
- File layout: **SKILL.md only** — domain knowledge lives in the
  corpus, not `references/` (the four reference files migrated to
  `~/.config/devin/research/<domain>/` with frontmatter: sources,
  last-verified, coverage manifest, boundary).
- Corpus: **`~/.config/devin/research/` live + `corpus/` versioned
  mirror** — created; format contract in `corpus/README.md`;
  `gaps.md` work queue live both sides.
- Plan artifact: **`work/<item>/plan.md` at item level** (same slot
  as `mr-description.md`) + `runs/NN-plan/` per run-artifacts
  convention — convention doc updated.
- Skill mode scope: **plan + bench-design only** — building the
  SKILL.md is execution downstream.
- Source-quality doctrine (researcher): T0 canon + T1 production-
  proven only, every source justified, domain best-of signals,
  freshness half-lives — in `plan-skill-rnd.md` + `corpus/README.md`.
- Built: `skills/plan/SKILL.md` (~227 lines) — synced live; skill is
  registered. Status: **built, unbenchmarked** — fixtures per §7
  next; every claim gets a bench number or "unverified".
- Still open: global-rule backstop line (executor got one — decide
  same here?), corpus-awareness rollout lines for sibling skills,
  user's external UI reference files (unlocated).

## Decisions addendum (2026-11-17, post-bench v1)

- **Dev-set bench: 8 items × 2 arms = 16 runs, all scored**
  (`bench/runs/plan-wave{1..4}.md`). Verdict: skill works on the
  discipline axis — every plan arm produced graded verdicts, owned
  unknowns, named cuts, honest ceilings; corpus loaded+cited where
  applicable; 6 real gaps logged to `gaps.md`. Controls caught most
  headline traps too — the differentiator is systematic discipline
  + evidence bookkeeping, not trap-catching. Fixture tuning notes
  for held-out recorded in wave4 file.
- **Split: `plan` → five sibling skills** (user decision, per the
  `debugger-deep`/`debugger-survey` precedent): `plan-code`,
  `plan-ui`, `plan-system`, `plan-skill`, `plan-researcher` — each
  self-contained (spine inlined, own triggers, sibling boundary
  lines). Umbrella `plan` retired both trees. Each ~150–170 lines.
- **Cross-domain asks with no dominant mode** — the umbrella's
  "mega" case — now route to the dominant domain's sibling
  (bench mapping in `bench/manifest.md`); if none dominates the
  spine still runs (it's inlined in every sibling).
- Unbenched after split: the five descriptions' routing accuracy
  is a separate bench axis — dev-set scores remain valid for
  spine+mode machinery (same content, repackaged).
