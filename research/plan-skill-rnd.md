# plan skill — competitive R&D (per-mode)

Prior art for "turn a vague ask into a verified, sliced plan." Four
modes: `code` (ticket → implementation plan), `ui` (design grounded in
principle), `skill` (meta-design), `system` (architecture). This file
accumulates per-mode teardowns; the skill plan lives in
`../planner-skill-plan.md` (TBD).

## Mode `code` — ticket → verified implementation plan

The user's workflow: a ticket lands → dig into the real code → check
whether what the ticket says is *true* → find the best implementation →
check whether something similar already exists → produce slices that
each land clean.

### The pipeline everyone converges on

Research → premise-check → plan → (human annotate/clarify) → tasks →
implement. Durable artifacts at each stage; the plan is a file, not a
chat message.

- **deep-plan / Boris Tane workflow** (agentcookbook, theclaymethod):
  agent deep-reads the codebase → writes `research.md` (findings the
  human can verify) → writes `plan.md` (code snippets, file paths,
  trade-offs) → human annotates inline 1–6× ("don't implement yet") →
  todo list appended → one standing "implement it all" prompt.
  Core principle: *never let the agent write code until a written plan
  has been reviewed.* Approval rule: revert with git and narrow scope
  rather than patch a bad plan.
- **Claude Academy playbook**: session starts in plan mode (edits
  blocked until plan accepted); the plan names files that change,
  order of work, and the tests that prove it; the human *interrogates*
  the plan — "what could this break, which step is riskiest, what
  options did you reject"; iterate until "an engineer who has never
  seen the conversation could implement from the plan alone"; commit
  `plan.md` so the PR review checks the diff against it.
- **developertoolkit five-part approval rule** — a plan earns approval
  when every claim is checkable *by a tool, not by memory*:
  1. acceptance criteria each map to a named test (written to fail
     before implementation)
  2. `path:line` citations for every claim about existing code — a
     `grep` can confirm them
  3. files in scope AND out of scope (tests/migrations the agent must
     not edit belong in out-of-scope)
  4. verification commands exactly as CI runs them
  5. rollback: how the change is reverted or switched off
- **Alex Kurkin framework**: research phase spawns parallel specialist
  reads — locator (find files without reading), analyzer (read and
  understand), pattern-finder (conventions to follow). Portable version:
  the same three questions asked sequentially.
- **netspective/spec-kit**: the plan phase asks the agent to
  *recommend and justify* a technical approach under stated constraints
  — "record what you rejected, and why." Handing the agent a finished
  design produces artifacts that inherit "a decision nobody ever
  justified." Spec-kit golden rule: **specs are user-focused and
  technology-agnostic; plans are technical and opinionated.** `/plan`
  generates `plan.md`, `/checklist` validates it, `/analyze` checks
  cross-artifact consistency.

### Premise verification — "is the ticket even true?" (the core ask)

This is the mode's reason to exist: false premise is 30.7% of decisive
agent errors, and a ticket is a hypothesis, not a spec. Four independent
implementations of the same idea:

- **dazlab "scouting"**: a read-only scout goes first *only when the
  premise is genuinely uncertain* — pulls latest code, reads what
  actually runs (not the function that looks like it might), treats
  "already built" and "already decided" as real verdicts. Returns
  ready / already-done / blocked / not-what-ticket-says. Explicit
  cost note: "running it on everything would just be a slower way to
  do the same work" — premise-check is conditional, not a tax on every
  ticket.
- **vernonmcintosh recon-before-build**: a recon pass earns its budget
  when the brief makes *specific factual claims the build will rely
  on* — function names, file paths, behavior assumptions, "this is
  already wired up." Two case studies: brief said `InvalidateCache`,
  actual was `ReloadCache` (semantics similar, call sites differ →
  failing patch); brief said a seam "would require refactoring,"
  actual test file already used the pattern (brief was stale — the
  refactor had already shipped). Recon on mechanical edits = "a slower
  grep."
- **premise-verifier agent** (claudecode.directory) — the sharpest
  method list found. Read-only; verdicts `CONFIRMED / PARTLY STALE /
  REFUTED` with `file:line` evidence. Rules:
  - resolve every `file:line` — report `EXACT / MOVED / GONE`, never
    infer from the file existing
  - re-derive every number *with the command that produces it*
  - test the central claim by searching for the **capability**, not
    the identifier the claim uses — "work often ships under a
    different name than the thing asking for it"
  - distinguish **exists from reachable** — find a production call
    site, not just a definition ("several subsystems are built, tested,
    and wired to nothing")
  - derive sets from **consumers**, not declarations — an inventory
    from one grep is not an inventory
- **Agent Smith evidence contract**: every claim is a typed observation
  — `AnalyzedFromSource` (file+line actually read) vs `Potential`
  (unverified thinking-out-loud). "Speculation surfaces; it doesn't get
  to pass as fact." Its `DeriveSpec` cuts the ticket into ordered specs
  (goal / steps / done-when) and *separates facts — each backed by a
  look taken — from assumptions stated without one*. Fresh reviewers
  object to the cut; verdicts are `BUILD / BUILD WITH CUTS / REFUSE`.
- **Pre-IMPL Forensic Discipline** (moranbickel): pickup checklist —
  open the current file named in the task, reproduce the claimed
  problem where possible, check history and integration points, verify
  cited sources support the premise; wrong premise → record the finding
  and *correct the scope* before work.

**Portable synthesis for our skill** (no subagents needed): premise
check is a *phase*, not a role. Extract every factual claim the ticket
makes — function names, paths, "X is broken because Y", counts,
"already exists / doesn't exist / already decided" — verify each
against the live code with `file:line` or a command, and mark
`REFUTED / PARTLY-STALE` claims as **findings that reshape the plan**.
A refuted premise is a ruling, not a compliance target — same boundary
executor drew for false-premise specs.

### Existing-work detection — "is this already done somewhere?"

- **Structural-similarity tooling exists but is harness-level**:
  nonna (rename-invariant control/data-flow fingerprints,
  reuse-before-write loop), dupehound/pelicode (tree-sitter
  fingerprints, CI gating), gemini/drift (semantic similar-code
  search). None portable — no hooks, no index daemons here.
- **The portable half**: search by *capability and behavior*, not by
  the identifier in the ticket (premise-verifier's rule, restated);
  `git log`/`git log -S` archaeology for prior attempts and reverts;
  check *consumers* of adjacent functionality — the thing you need may
  already be called by three call sites under another name; grep the
  domain concept, not just the proposed name. "Already decided" counts
  too — check docs/ADRs/issues for a prior decision that makes the
  ticket moot.
- Cheapest sufficient version: before proposing new code, name the
  search you ran (queries + where you looked) — an unfalsifiable "I
  checked" is an `assumed` claim.

### Slice decomposition

- **Vertical slicing canon** (INVEST): each slice = complete value,
  independently deployable/demonstrable; never slice by layer
  (UI/API/DB) or activity (code/review/test — those are horizontal).
  Dependency math: P(on-time) ≈ 1/2ⁿ where n = hard dependencies —
  minimize n.
- **Why vertical wins** (gregpark, tomdalling): horizontal slices
  delay risk discovery to the integration end — the riskiest moment
  arrives with the least feedback runway; each vertical slice buys
  early feedback that can steer the plan.
- **The honest counter-case** (niksilver): when the end state is
  unarguable or the delivery is all-or-nothing, vertical's feedback
  advantage doesn't pay — foundation-first (horizontal groundwork) can
  be correct. The planner must be able to say *"this one needs
  horizontal groundwork first"* — that's the cut-don't-approve stance
  applied to slicing, not just features.
- **Graph Protocol eng-plan template**: phases with per-step estimates;
  **explicit integration points** — "what can be integrated early";
  Open Questions section; approval bar = "extremely high confidence
  the plan will work."

### Plan artifact — what the doc must contain (synthesis)

| Section | Content | Evidence standard |
|---|---|---|
| Verified premises | every ticket claim → `CONFIRMED / PARTLY-STALE / REFUTED` + `file:line` or command | grep-verifiable |
| Findings that reshape scope | refuted premises, already-done discoveries, prior decisions | each with evidence |
| Options considered | 2+ real approaches; chosen + **rejected-with-why** (ADR-lite) | tradeoffs named |
| Slices | vertically-cut, each with done-evidence + integration point | independently verifiable |
| Scope fence | files in / files out (what must NOT change) | explicit |
| Unknowns | what the plan can't decide → owner + question | never silently guessed |
| Risks + rollback | blast radius per slice; how each reverts | named, not vibes |

Feeds `executor` directly: slice done-evidence = obligation phrasing;
verified-premises section = the spec sanity gate's input.

### What we deliberately don't take

- **Harness machinery** — plan-mode permission blocking, stop hooks,
  research subagent swarms. Doesn't exist here. Portable half: the
  plan is a durable file; implementation gets reconciled against it
  (executor's job, not ours).
- **The annotate loop needs a human** — our skill produces the plan;
  human review is the external gate. We make the plan *annotatable*
  (checkable claims, explicit unknowns) rather than simulating review.
- **Scout-always** — premise-check is conditional on genuine
  uncertainty (dazlab's cost note). Every ticket gets the *claim
  extraction*; only uncertain claims get the deep verify.

## Mode `ui` — design planning grounded in principle

The user's workflow: design/plan UI where every choice is grounded in
human psychology, color theory, shape/affordance — "the core of UI
design." Hard requirement: **if the research isn't enough, say so and
ask for it** — never bluff a rationale. User reports an existing
reference corpus (location TBD — open item for the skill plan).

### The canon — what "grounded in theory" actually means

The vocabulary the mode must cite by name (a decision without a named
principle is a vibe):

- **Laws of UX** (Yablonski — the 21-law canon, 4 families):
  heuristics (Nielsen's 10), Gestalt principles, cognitive biases,
  and named laws — Fitts (target size/distance; edge-of-screen is the
  fastest target on touch), Hick (decision time grows with options —
  the Google-homepage argument for radical simplicity), Miller
  (7±2 is really *chunking* — group to fit working memory), Jakob
  (users spend most time on OTHER sites — convention beats novelty;
  every departure costs effort), Doherty threshold (<400ms preserves
  flow), Von Restorff (the isolated element is the noticed element),
  peak-end (remembered by peak + ending, not average), Tesler's law
  (every app has irreducible complexity — decide who carries it),
  goal-gradient + endowed progress.
- **Nielsen's 10 heuristics** — the critique instrument, not just
  vocabulary: visibility of system status · match system↔real world ·
  user control & freedom (emergency exit, undo) · consistency &
  standards · error prevention · recognition over recall ·
  flexibility/efficiency · aesthetic & minimalist · error recovery ·
  help & documentation.
- **Gestalt grouping** — proximity *can overpower* similarity: grouping
  is done with whitespace before any other tool; similarity (color/
  shape/size), continuity (alignment leads the eye), closure, common
  fate, figure-ground, Prägnanz (prefer simple regular forms). Known
  conflict: similarity-via-color-alone fails colorblind users → pair
  with shape/icon/text.
- **Norman's canon** — the 2013 correction matters: *affordance* is
  the relationship; **signifier** is the perceivable signal, and
  "signifiers are of far more importance to designers than
  affordances." Flat design weakened signifiers → NN/g measured users
  taking longer to find clickable elements. Plus: **mapping**
  (control↔effect spatial/cultural analogy — cooktop knobs),
  **constraints** (physical/semantic/logical/cultural — prevent errors
  before they happen), **feedback** (<100ms for direct manipulation;
  too little → repeated clicks, too much → signal drowned).
- **Spatial system** — 8pt grid with 4pt half-step; 4pt type
  baseline; 12-column grid. A spatial system exists to *reduce
  decisions* — every spacing choice shouldn't be re-argued.

### Color — the checkable rules, not taste

- **WCAG floors**: 4.5:1 text · 3:1 large text (≥24px or ≥18.66px bold)
  · 3:1 non-text UI components/states (borders, focus rings, icons).
- **Never color alone** (WCAG 1.4.1): state = color + icon/shape/text.
  Validation uses red AND an error icon AND descriptive text.
- **USWDS "magic numbers"** — the portable palette rule: on a
  regularized 0–100 lightness grade, a grade-difference of 40+ gives
  AA-large, 50+ gives AA, 70+ gives AAA. Pick pairs by grade-diff,
  not by eyeballing hex.
- **Material dynamic color**: tonal palettes built on *luminance*, not
  hue — 13 tones per palette so any scheme stays accessible by
  construction.
- **Opacity trap**: low-opacity text fails nearsighted users at
  distance — never under suggested guidelines; opacity is not a
  color-lightness substitute.

### The states matrix — the mode's coverage instrument

Every component/screen gets designed across **four state groups**
("don't hand it to engineering until every state has a design"):

| Group | States |
|---|---|
| Interaction | default · hover · pressed · focus · selected · disabled · read-only |
| Data | empty · loading · partly-loaded · error · success |
| Content extremes | very long · very short · many items · other languages/RTL |
| Context | phone · narrow panel · wide screen · 200% zoom · larger text |

State specifics worth encoding:

- **Empty-state taxonomy** — three different empties, don't mix:
  zero-state (never used → onboarding + primary CTA) · no-results
  (echo the query + clear action) · cleared (finished everything).
  Empty is "the most skipped state and the most valuable" — every
  empty state is a call to onboard.
- **Loading timing**: <300ms show nothing (flash looks broken) ·
  300ms–1s spinner · >1s skeleton matching final layout (prevents
  CLS) · cap ~5s then escalate to progress/timeout+retry. Button
  loading: keep the label, disable don't hide, spinner inside.
- **Error taxonomy**: network (retry + last-updated) · validation
  (inline, input kept) · server · permission-denied (who can, not a
  blank page) · not-found · session-expired (return to same place) ·
  destructive-confirm (name what's lost). "Error is the one most
  often missing from designs, and the one users remember."
- **Model states as a discriminated union**, not booleans — makes
  "loading and error at once" unrepresentable.

### Critique pass — heuristic evaluation, agent-portable

Independent pass over the design against Nielsen's 10 → each issue
gets evidence (which heuristic, which state, which principle
violated) → severity-ranked → and explicitly: **which issues need
more data** (feeds the research-sufficiency gate — a critique that
can't resolve something says so, it doesn't guess). The
**aesthetic-usability caveat** is the anti-approval clause for this
mode: beauty creates tolerance for flaws AND *masks usability problems
during testing* — "looks good" is not evidence of "works."

### Mode requirements (synthesis)

1. Every design decision names its principle — the UI equivalent of
   code mode's `path:line` citations. "Primary CTA here because Hick's
   law + Fitts's law + visual hierarchy" is checkable; "looks right"
   is not.
2. States matrix is mandatory per component — a design missing its
   error/empty/loading states is incomplete, not minimal.
3. **Research-sufficiency gate**: palette/voice/density decisions need
   inputs the skill may not have — brand, audience, psychographic
   target, existing design system. Missing input → named gap + the
   question to ask, never a vibe-picked value. (User's explicit
   requirement.)
4. Reuse before invent: check the existing design system/components
   first (same existing-work sweep as code mode — component libraries,
   established patterns beat novel solutions; Jakob's law argues for
   convention).
5. Reference corpus: Laws of UX (Yablonski), Refactoring UI
   (Wathan/Schoger — the practical craft companion), Don't Make Me
   Think (Krug), NN/g heuristics/articles, Material/USWDS docs.
   User reports local reference files — location is an open item;
   the skill points at them rather than inlining the canon.

## Mode `skill` — meta-design: research → plan → bench

The user's workflow: "research and check the top methods and repos
out there, write down files and also design the tests." This mode
codifies what this repo already does by hand — `research/*.md` →
`*-skill-plan.md` → `skills/*/SKILL.md` → `bench/`. It is the most
self-referential mode: the planner's own design will be produced by
this mode.

### Skill-authoring canon (external)

- **Anthropic official best practices**: the context window is a
  public good — `name`+`description` are the only always-loaded parts;
  `SKILL.md` loads on activation; `references/`/`scripts/` load on
  demand (progressive disclosure: catalog → instructions → resources).
  Description must be **third person**, say what AND when, and carry
  the "pushy" clause — Claude *undertriggers* skills, so the
  description must make it consider the skill across phrasings users
  actually say ("even if they don't explicitly ask for X").
- **Description scoring** (Tessl `descriptionJudge`, 4 dimensions):
  specificity (concrete actions, not "helps with X") · trigger-term
  quality (natural phrasing users say) · completeness (what + when) ·
  **distinctiveness/conflict risk** (won't fight sibling skills for
  activation). Formula: `[third-person capability]. Use this skill
  when [triggers]. Do not use when/for [near misses].`
- **Near-miss boundaries are load-bearing** — every skill in this
  repo already carries "NOT for X" lines; they exist because
  descriptions compete. skill-creator workflow: record realistic
  tasks AND strong near-misses *before* writing; inspect neighboring
  skills to reuse boundaries instead of duplicating policy.
- **Leanness rules**: SKILL.md ~<150–500 lines; the token test per
  paragraph — "would the agent get this wrong without it?" If no,
  cut or move to `references/` with a hard when-to-load condition.
  Depth lives in reference files, not the main file.
- **jagreehal skill-authoring**: Critical rules → Workflow →
  Resources → Validation → Constraints body shape; cross-skill
  references by name only; validators before finalizing.

### Skill evaluation canon

- **OpenAI eval-skills**: an eval = prompt → captured run (trace +
  artifacts) → checks → score. Four check categories: **outcome**
  (did the task complete), **process** (did it invoke the skill /
  follow intended tools+steps), **style** (output conventions),
  **efficiency** (no thrashing, no wasted commands/tokens). 10–20
  prompts suffice for one skill; start small, grow from real failures.
- **agentskills.io**: test case = realistic prompt + expected output +
  optional input files; **run twice — with skill vs without** for a
  baseline; assertions are added *after* seeing first outputs (you
  don't know what "good" looks like until it runs). Good assertions
  are verifiable ("output is valid JSON", "report has ≥3
  recommendations"); "the output is good" is not.
- **NVIDIA SkillEvaluator — three tiers**: T1 static checks (schema,
  frontmatter, security/prompt-injection, secrets/PII, license, lint)
  · T2 distinctiveness (embedding similarity — duplication inside the
  skill AND overlap across the catalog) · T3 live eval (with vs
  without skill in isolated sandboxes, repeated across harnesses,
  reported as **Skill Lift** in points).
- **EMNLP 2026 findings — the honest gaps**: no benchmark evaluates
  skill *evolution* longitudinally; metrics are mostly binary
  pass/fail, missing token cost/latency/error-type; utility and
  safety benchmarks cover 11 domains while generation benchmarks
  cover only ~15 subdomains/20 tasks. Implication for us: our bench
  discipline (landmines, ground truth outside repo, score the
  artifact) is *ahead* of published practice on the axes that matter
  for procedure-skills.
- **arXiv eval framework**: skills → executable eval tasks with
  hidden rubrics; human-in-the-loop task generation produces the
  highest-quality tasks — matches our ground-truth workflow.

### What this mode produces (synthesis)

The deliverable is the repo's own pipeline, compressed:

1. **R&D sweep** — find top methods/repos/skills in the domain
   (claudecode.directory, agentskills.io, GitHub awesome-lists,
   competitor teardowns). Output: `research/<name>-rnd.md` — camps,
   teardowns, convergent requirements. This repo's format IS the
   standard.
2. **Gap/overlap analysis** — who owns what already (the §5 overlap
   audit table pattern); the new skill must name what it does NOT
   own. Anti-duplication is the cut-don't-approve clause here: a skill
   that duplicates `reviewer`'s surface gets cut, not shipped.
3. **Skill plan doc** — house format: identity + NOT-list → what's
   out there → lifts vs new → proposed shape → overlap audit →
   enforcement problem (honest) → bench plan → open decisions.
4. **Bench/test design** — the discriminating metric first, then
   fixtures. Portable bench rules (already proven here): ground truth
   NEVER inside `repo-$arm` dirs; per-arm pristine copies; terse
   tickets no hints; landmines outside the repo discriminate; score
   the produced artifact not the report; watch rate limits.
   Eval-design canon to add: with/without-skill baseline, verifiable
   assertions only, process+outcome+style+efficiency check categories.
5. **Open decisions** — explicit list for the human; the mode ends
   with decisions needed, not a built skill (building = execution).

### Mode-specific cautions

- **Skills are prose-procedures** — evidence standard differs from
  code: the claim isn't "command+output," it's "the procedure produced
  the behavior." Bench numbers or "unverified" tags — the repo's own
  evidence bar applies to skill claims.
- **The trigger is part of the design** — a skill that never fires is
  dead regardless of body quality; description + near-miss boundaries
  get designed and benched like everything else.
- **Scope question to resolve at build time**: does `skill` mode stop
  at plan+bench-design (recommended v1 — building the skill is
  execution, arguably this mode's own downstream), or produce
  SKILL.md drafts too?

## Mode `system` — architecture for agent/coding systems

The user's workflow: design systems (agent systems, coding systems,
anything), decide where logs go, how to increase efficiency,
placements. Explicit requirements: **deep research + reference files
required**; **ability to ask for more data/research**; and the
anti-approval stance — *don't certify a slow-but-working design; cut
what should be cut; if you can't improve it, say so and name the
research needed.* This is the mode where the stance matters most.

### The tradeoff method — ATAM (CMU/SEI)

Architecture Tradeoff Analysis Method is the formal version of
"don't approve": quality attributes **interact** — improving
performance often worsens modifiability/security/cost. The method:
elicit scenarios+requirements → propose candidate architectures →
evaluate each quality attribute *in isolation* → critique finds
**tradeoff points** (elements affecting multiple attributes) →
refine or change requirements. Portable core for the skill: **every
design decision names which attributes it serves and which it
sacrifices.** A sacrifice that isn't named isn't a tradeoff — it's an
unexamined defect. "Works but slow" is only acceptable when slowness
is *essential* complexity, named as such, with the cheaper alternatives
already rejected in writing.

### Essential vs accidental complexity — the cutting instrument

Brooks's split is the mode's scalpel:

- **Essential** = irreducible domain complexity (the rules, states,
  interactions the problem actually requires). Can't be removed —
  only *contained* (isolated behind a thin interface, made legible).
- **Accidental** = everything we added: speculative generality,
  scaffolding for imagined futures, glue, ceremony. Hunt and delete.
- The canonical case (AI-First SE handbook): a config DSL + plugin
  loader wrapped around a matching engine existed for "customer-defined
  rules" that didn't exist. Deleted → replaced by three named
  functions behind one interface. Line count barely changed; complexity
  collapsed — one-line vendor change now touches one function.
- **The two guards**: (a) never "simplify" by dropping essential
  cases — that's hiding complexity, it resurfaces as bugs; (b) Fowler's
  YAGNI nuance — YAGNI applies to *capabilities for presumptive
  futures*, not to refactoring/enabling work; it only works on malleable
  code.
- Ousterhout's deep-module principle rides along: simple interface
  hiding real work beats shallow intertwined frameworks.

### Efficiency — the measurement discipline (anti-vibes)

"Increase efficiency" without measurement is guessing. The canon:

- **Measure before optimize** — "the bottleneck is almost never where
  you guess" (ESR); profile first (flame graphs: widest boxes, not
  deepest stacks).
- **"Fast enough" is a number**: metric + percentile (p95/p99 —
  averages lie; the tail is what users feel) + condition (peak traffic,
  production-shaped data) + reason (SLO, upstream timeout headroom).
  No number → no verdict, only `assumed`.
- **The loop**: goal → baseline → profile → arithmetic decides what's
  worth attacking → **one change at a time** (two changes can't be
  attributed) → re-measure → **honest revert if no improvement** —
  "an optimisation that did not help is not neutral: it is complexity
  added for nothing, maintained for years by people who assume it was
  necessary."
- **Algorithmic wins beat micro-tuning** — a better complexity class
  outruns constant-factor cleverness. Latency and throughput are
  different goals; improving one can worsen the other — name which
  you're buying.
- **Knuth's warning, both directions**: premature optimization of what
  doesn't matter costs clarity; but "it works, it's just slow" is not
  a defense either — slowness that traces to accidental complexity is
  a defect to cut, not a tradeoff to accept.
- Where no profiler exists (agent systems!): the equivalent is
  instrumentation — trace/token counts/step counts per stage. "How
  would we know it's slow" must be answerable before "make it faster"
  is plannable.

### Observability — where logs go and why

- **Structured first**: unstructured text logs are human-readable but
  machine-intractable; JSON/key-value events with consistent schemas
  are the foundational upgrade. Layers: emitters → shippers (enrich
  with host/env/version) → aggregators → dashboards.
- **The three design decisions**: retention policy (cost + compliance),
  sampling strategy (full-fidelity for a fraction + summary stats for
  all — logging everything at full fidelity is cost-prohibitive),
  **correlation-ID propagation** (every event across every service in
  a request's path shares the ID — without it, cross-service
  correlation is manual archaeology).
- **Log placement rule**: logs go where the *decision* happened and
  where the *state changed* — boundary crossings (tool calls, model
  calls, retrieval hits, writes) get events; interior computation
  doesn't. For agent systems specifically: every action needs its
  inputs, outputs, and the reasoning-references it depended on.
- **Observability experiments** (OXN, arXiv): observability design is
  "tool-dependent, tied to costs, relying on professional intuition" —
  the formal fix is fault-injection experiments: inject a fault,
  check whether the instrumentation detects it, measure the cost.
  Portable version for planning: for each proposed log/metric/alert,
  name the failure it would catch — a signal that catches nothing is
  cost without coverage.
- **"How would we know it's wrong" is asked BEFORE the incident** —
  the monitor skill's question, folded in here as a design-time gate.

### Agent systems specifically — the emerging canon

When the system is an agent/coding system, additional structure:

- **ICSE 2026 — five architectural dimensions** ("we must architect
  the behavior space"): control structures (who decides what happens
  next) · knowledge structures (memory organization + write/access
  policy) · **responsibility structures** (who bears consequences —
  "models select actions, but organizations bear consequences";
  oversight/logging/intervention placement is architectural, not
  policy) · constraint structures (permitted behaviors — tool
  registries, sandboxing, permissioned execution) · evolution
  structures (how the system changes over time).
- **AWS enterprise-agent reference (5 layers)**: API gateway
  (identity/policy) → agent runtime (Understand/Plan/Retrieve/
  Reason/Act-Observe) → knowledge & state tier → platform services →
  **trust & control framework running across all layers**.
- **Memory taxonomy**: short-term (conversation buffer) · long-term
  (preferences/facts) · episodic (how past tasks turned out). Every
  memory item carries **provenance** — source ID, content hash,
  timestamp, retrieval policy/version; plans cite the memory elements
  they depend on (replayable audit trail).
- **Named agent failure modes** (Harvard CS2680 + arXiv): retrieval
  miss · context pollution (too much irrelevant memory) · memory
  hallucination (inference stored as fact — "studying at Harvard"
  becomes "visiting student") · staleness (old fact overrides new) ·
  **isolation failure (memory crosses a user boundary — a security
  bug)** · overgeneralization (one event → durable preference) ·
  persistent prompt injection (untrusted content returns later as
  instructions) · unbounded growth (retrieval cost+quality degrade).
- **Context-limit design rule** (Idyllic Labs): context size shapes
  architecture — division of labor creates an information-distribution
  problem; retrieval preserves exact wording, compression preserves
  interpretation; when debugging, check "did the program save the
  decision and include it in the next call" — most agent failures are
  lost-in-context, not lost-in-reasoning.

### Mode requirements (synthesis)

1. **Research gate is mandatory, not optional** — system design without
   domain research is guessing. The mode starts by naming what it
   needs to know (existing architecture, constraints, scale, SLOs,
   what "slow" means in numbers) and **asks for what's missing** —
   user's explicit requirement. Reference corpus to be assembled
   (open item: location/format).
2. **Every claim graded** — performance/behavior claims without
   measurement are `assumed` with owner + named check. "It's fast
   enough" requires the number (metric+percentile+condition+reason).
3. **Tradeoffs named, sacrifices explicit** — ATAM-lite: each design
   element lists which attributes it serves and which it costs.
   Undeclared sacrifice = finding.
4. **Cut-don't-approve is the default stance**: accidental complexity
   gets deleted (name it first); essential complexity gets contained
   and labeled; "works but slow" is a defect until proven essential.
   The plan must include a **what-we-cut** section — scope removed is
   as much a deliverable as scope added.
5. **Honest ceiling**: if the design can't be improved with current
   knowledge, the output says so + names the research/data needed
   ("need profiling data for X", "need the upstream timeout budget",
   "need to know whether requirement Y is real"). "I don't know how"
   is a legal, first-class output — never papered over.
6. **Observability is designed, not hoped for** — every component
   gets: what it emits, at what boundaries, sampled how, correlated
   by what, and which failure each signal catches.
7. **Reference corpus needed** (deep research per user): ATAM/SEI
   tradeoff method · DDIA (Kleppmann) · Brooks essential/accidental ·
   Google SRE workbook (observation/alerting chapters) · Ousterhout
   deep modules · agent-systems canon (AWS reference arch, ICSE 2026
   dimensions, memory/provenance rules). Assemble into
   `references/` files the skill points at — TBD location.

## Mode `researcher` — deep research → global corpus

User requirement: a mode that does the research and writes files
"globally in one place" that skills know to reference. This turns
reference files from per-skill artifacts into a **shared corpus** —
domain knowledge canonical, skills point at it.

### What "thorough research" means operationally

The repo's own R&D loop IS the method — codified:

- **Primary sources over summaries** — fetch the actual doc/paper/
  spec, not the blog post about it. NN/g article > UX newsletter;
  SEI paper > conference recap; platform docs > tutorials.
- **Every claim traceable** — source + date per section; no orphan
  assertions. A reference file is a citation graph, not an essay.
- **Distill to operational rules** — the consumer is an agent
  mid-task: checklists, tables, named principles, thresholds. Not
  prose summaries. "Every decision cites a named principle" only
  works if the principles are enumerable.
- **Coverage manifest** — enumerate what the canon contains (all 10
  heuristics, all WCAG floors, all 5 ATAM steps) and check each is
  represented. This is the authoring-time adequacy check.
- **Boundary section** — what the file does NOT cover, explicitly.
  Insufficiency must be designed-visible so consumers' research-gate
  fires at the right edge instead of bluffing past it.
- **Freshness stamps** — sources + dates; domains shift (WCAG revs,
  model capabilities, agent patterns). Stale canon is worse than
  none — it produces confident wrongness.
- **Gap-driven growth** — corpus expands from *observed* needs (runs
  that hit the boundary), not speculative completeness. The gap log
  (§bench) is the work queue.

### Source-quality doctrine — what "best" means, operationalized

User requirement: researcher is "the best and always knows the right
kind of materials — best repos, best working models, psychology in
everything." "Best" without a doctrine is a vibe; here it isn't:

**Source tiers** (a corpus file's canon must come from T0–T1; T2 is
context, T3 is excluded):

| Tier | What qualifies | Examples |
|---|---|---|
| **T0 Canon** — survived scrutiny | canonical books, official specs/docs, seminal peer-reviewed work, empirical research from orgs that run real studies | DDIA, SRE workbook, Laws of UX, WCAG spec, SKILL.md spec, Fitts/Miller originals, NN/g usability studies (they run actual user tests) |
| **T1 Production-proven** | things running in real systems: adopted repos, engineering postmortems, case studies, eval/benchmark results, serious-venue papers | AWS agent-arch post + Druva/Cox case studies, repo with production adoption, SWE-bench-style evals, ICSE/EMNLP papers |
| **T2 Reputable secondary** — context + currency only | known-org eng blogs, conference talks, maintained community resources | never the sole basis for a "best practice" claim |
| **T3 Excluded from canon** | tutorials, listicles, viral threads, unmaintained repos, SEO content | may inform gap-hunting, never cited as authority |

**Domain-specific "best of" signals:**

- **Repos**: production adoption > stars; active maintenance (recent
  commits, responsive issues); documented real-world usage; maintainer
  quality. Stars measure popularity, not correctness — a 50k★ repo
  abandoned 2 years beats nothing; a 2k★ repo running in production
  at a known org beats both for canon.
- **Models** (AI/agent topics): SOTA per *current* evals/leaderboards
  + official model docs + the model's own behavioral guidance.
  Always dated — model knowledge has a months-scale half-life; a
  corpus file citing "the best model" without a date is stale on
  arrival.
- **Psychology** (UI, decision-making, motivation, communication —
  "psychology in everything"): peer-reviewed classics + empirical
  studies > pop-psychology retellings. Every UX "law" must trace to
  a study or be labeled a heuristic, not a law. NN/g counts because
  they *test*; a blogger's "10 UX laws" listicle doesn't.
- **Methods**: texts/frameworks that survived a decade+ > trendy
  frameworks of the quarter.

**Material-type matching** — the right KIND of material per question:

| Question shape | Right material |
|---|---|
| "how does X work" | docs/specs/source of canonical impl |
| "does X work" | evals/benchmarks/empirical studies |
| "why does X fail" | postmortems, incident reports, failure taxonomies |
| "what's best practice" | canonical books + production case studies + official guidance |
| "what's current" | recent papers, changelogs, release notes — dated |

**Justification requirement**: corpus files don't just cite — each
source earns its place in writing ("canonical: only longitudinal
study of its kind" / "production-proven: runs at N orgs" /
"empirical: NN/g tested with N users"). An unjustified citation is a
T3 claim wearing a T0 label.

**Freshness tiers** (drives re-verify scheduling via `last-verified`):
AI/model content ~quarterly · agent patterns ~6mo · code methods
~annual · psychology/UI canon ~years (stable — but spec versions
like WCAG still rev).

### Researcher psychology — the mode is built ON it (user requirement)

Two levels, both load-bearing:

**Research psychology** — the biases that corrupt research itself:

- **Confirmation** — seeking sources that agree. Counter: for every
  claim, look for the strongest disconfirming source; a corpus file
  that only cites agreeing sources is T3 wearing a T0 label.
- **Availability** — recent/viral/salient ≠ best. Counter: the
  source tiers exist precisely because the easy-to-find is usually
  the T2/T3 layer.
- **Authority** — famous author/institution ≠ correct for THIS claim.
  Counter: citations justify per-claim, not per-author.
- **Survivorship** — visible successes hide invisible failures.
  Counter: deliberately hunt postmortems, abandoned approaches,
  negative results — the failure data is where the real rules live
  (this repo's own bug taxonomies prove it).
- **Fluency** — easy-to-find ≠ true. Counter: primary-source fetch
  is mandatory; a claim that only exists as a retelling doesn't
  enter the corpus.
- **Coverage overconfidence** — "the manifest says covered" ≠
  covered well. Counter: probe bench verifies at point of use;
  the author never grades their own coverage.

**Consumer psychology** — the corpus is read by an agent mid-task;
write for its cognition:

- **Citable names** — principles get canonical names ("Fitts's law",
  "WCAG 1.4.1") so consumers can cite them; a principle that can't
  be named can't be cited, and uncitable principles don't change
  decisions.
- **Recognition over recall** — rules chunk into tables/lists/
  checklists; prose paragraphs are for reasoning the consumer must
  do, not facts it must retrieve.
- **Attention placement** — critical rules early or late in the file,
  never buried mid-file (mid-context attention decays — the same
  lost-in-the-middle effect the long-horizon research documents).
- **Frontmatter as retrieval index** — topic/sources/coverage/
  boundary let a consumer decide "is this file relevant" WITHOUT
  reading it — the metadata does the routing.
- **Human-facing domains are psychological domains** — "psychology
  in everything": decisions, motivation, learning, communication,
  perception. `research/psychology/` is the cross-cutting domain
  every mode may consult; every UX "law" must trace to a study or
  be labeled a heuristic, not a law.

### Corpus architecture

- **Location**: `~/.config/devin/research/` — sibling of `skills/`,
  shared across all skills and projects. Versioned mirror in this
  repo (`corpus/`) per the live/versioned sync convention.
- **Structure**: `research/<domain>/<topic>.md` — e.g.
  `research/ui/visual-principles.md`, `research/system-design/
  observability.md`, `research/skill-design/evals.md`.
- **Standard file format**:
  ```
  ---
  topic: <domain>/<name>
  sources: [<url-or-citation>, ...]   # with access date
  last-verified: <date>
  coverage: [<enumerated canon items>]  # the manifest
  boundary: <what this file does NOT cover → who/what to consult>
  ---
  <operational rules: tables, checklists, named principles>
  ```
- **Skill awareness**: consuming skills carry one line — "domain
  knowledge for X lives at `~/.config/devin/research/X/`; check the
  corpus before asking the user or relying on memory." Skill-local
  `references/` keeps *procedure* (how this skill applies the domain);
  corpus keeps *knowledge* (the domain itself). Any skill can consume
  any corpus file — the format is the contract.
- **Relationship to existing references/**: the four files built
  under `skills/plan/references/` are corpus-shaped domain knowledge
  — migration to the corpus is a decision (they're already written
  and tailored; moving them makes corpus canonical).

### Adequacy benchmark — "how do we know the data is enough"

Three layers, weakest to strongest:

1. **Coverage manifest (author-time, mechanical)** — the enumerated
   canon items in frontmatter; checkable by inspection. Catches
   omissions at write time. Necessary, not sufficient.
2. **Probe bench (behavioral, the real test)** — fixtures per mode
   where the correct plan REQUIRES citing specific corpus content.
   Score separates two failure modes: **knowledge-gap** (file lacks
   it → researcher queue) vs **procedure-gap** (file has it, skill
   didn't load/cite it → skill fix). Plus **boundary-honesty probes**:
   asks deliberately outside corpus → must fire research-gate/ask,
   not bluff. ~5–10 probes per domain.
3. **Gap log (continuous)** — every run that needed knowledge outside
   the corpus logs: what was needed, what the skill did instead
   (asked user / degraded / bluffed). `corpus/gaps.md` is the
   researcher's work queue. "Enough" = no recurring gaps on real
   work — adequacy is measured at point of use, never claimed at
   authoring time.

The loop: bench exposes gap → gap log queues it → researcher mode
researches + writes corpus file → probe bench re-verifies. Corpus
quality compounds; staleness decays it — freshness stamps + periodic
re-verify close the other direction.
