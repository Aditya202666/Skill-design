---
topic: code/implementation-planning
sources: [spec-kit docs, deep-plan/Boris Tane workflow, premise-verifier agent (claudecode.directory), Agent Smith methodology, dazlab SDD scouting, vernonmcintosh recon-before-build, Pre-IMPL Forensic Discipline, vertical-slicing canon (INVEST/dojo), RFC canon (Google/Uber/Sourcegraph/Graph Protocol/luketurner)]
last-verified: 2026-11-16
coverage: [premise-verification verdicts CONFIRMED/PARTLY-STALE/REFUTED + 5 verification rules (file:line EXACT/MOVED/GONE, re-derive numbers w/ command, capability-not-identifier, exists-vs-reachable, derive-sets-from-consumers), conditional-scout cost rule, existing-work detection (capability search, git archaeology, prior decisions, unfalsifiable-checked ban), 5-part plan approval rule + interrogation questions, vertical slicing + INVEST + dependency math + honest counter-case, 8 required plan sections, RFC/design-doc structures (Google/Uber/Sourcegraph/GraphProtocol), anti-patterns]
boundary: does not cover UI/UX design, system architecture, or skill authoring — see ui/, system-design/, skill-design/ domains; does not cover executing the plan (the doing skills — coder et al.) or writing code (coder); premise-check depth is conditional on claim uncertainty
---

# Code planning — reference for `plan` mode `code`

Load this when the ask is a ticket/requirement → implementation plan.
The job: verify the ticket against the live code, find what already
exists, choose the approach with reasons, slice the work. The plan is
a file artifact — durable, checkable, annotatable.

Sources: spec-kit, deep-plan/Boris Tane workflow, premise-verifier
agent, Agent Smith, dazlab scouting, vernonmcintosh recon,
Pre-IMPL forensic discipline, vertical-slicing canon, RFC/design-doc
canon (Google/Uber/Sourcegraph/Graph Protocol).

## 1. Pipeline shape

Research → premise-check → plan → (human annotate) → tasks →
implement. Artifacts at each stage; the plan is a file, not a chat
message. Never let implementation start from an unverified premise —
building against a false premise is the #1 decisive agent error
(30.7% of trajectory-study failures).

## 2. Premise verification — "is the ticket even true?"

Extract EVERY factual claim the ticket makes, then grade each:

`CONFIRMED / PARTLY-STALE / REFUTED` + evidence (`file:line` or the
command that produced the answer).

Claim types to extract: function/class names · file paths · "X is
broken because Y" causal claims · counts/metrics · "already exists /
doesn't exist / already decided / already wired" · quoted code or
config · version/deprecation claims · "the API does Z" behavior claims.

Verification rules (premise-verifier method):

- **Resolve every `file:line`** — report `EXACT / MOVED` (symbol
  exists elsewhere — give new location) / `GONE`. Never infer from
  the file existing.
- **Re-derive every number** with the command that produces it —
  give the command, not the recollection.
- **Search the capability, not the identifier** — work ships under
  different names than the thing asking for it. Grep the behavior,
  the domain concept, the data shape.
- **Exists ≠ reachable** — find a production call site, not just a
  definition. Built+tested+wired-to-nothing is a real state.
- **Derive sets from consumers** — check code that USES a symbol, not
  only where it's declared. One grep is not an inventory.
- **Check comments/docs as claims too** — a code comment vouching for
  an invariant is a claim to verify, not a fact.

Verdicts reshape the plan: `REFUTED` premise → finding + ruling +
corrected scope (never silent compliance). `PARTLY-STALE` → plan
against current reality, note the drift. `CONFIRMED` → cite the
evidence in the plan.

**Conditional, not universal** (dazlab's cost note): deep premise-
check earns its budget when the ticket makes specific factual claims
the build relies on, or the premise is genuinely uncertain. A
mechanical edit with an unambiguous spec gets the claim-extraction
pass but skips the deep verify — "recon on a rename is a slower grep."

## 3. Existing-work detection — "is this already done?"

Before proposing new code, name the search you ran:

- **Capability search** — grep the behavior/domain concept, not the
  proposed name. Check consumers of adjacent functionality.
- **Git archaeology** — `git log`, `git log -S`, blame: prior attempts,
  reverts, "we tried this" commits.
- **Prior decisions** — docs, ADRs, issues, comments: "already
  decided" is a real verdict that can make the ticket moot.
- **Structural similarity** — if tooling exists (nonna/dupehound-class),
  use it; otherwise the grep+consumer sweep above is the portable
  floor.
- An unfalsifiable "I checked" is an `assumed` claim — name queries
  and locations.

## 4. Plan approval rule — every claim tool-checkable

A plan earns approval when:

1. Acceptance criteria each map to a named check (test/probe) —
   written to fail before implementation where possible.
2. `path:line` citations for every claim about existing code —
   grep-verifiable.
3. Files in scope AND out of scope — what must NOT change is explicit.
4. Verification commands exactly as CI/environment runs them.
5. Rollback — how the change reverts or switches off.

Plus the human-interrogation questions the plan must survive:
*what could this break · which step is riskiest · what options were
rejected and why.*

## 5. Slicing — vertical, independently landable

- **Vertical slices**: each slice = complete value, independently
  deployable/demonstrable. Never slice by layer (UI/API/DB) or
  activity (code/test/review) — those are horizontal.
- **INVEST per slice**: Independent · Negotiable · Valuable ·
  Estimable · Small · Testable.
- **Dependency math**: P(on-time) ≈ 1/2ⁿ where n = hard dependencies —
  minimize n; sequence so each slice lands clean.
- **Integration points explicit** — what can be integrated early;
  phases with estimates; per Graph Protocol: "extremely high
  confidence the plan will work" is the approval bar.
- **Honest counter-case**: when end-state is unarguable or delivery is
  all-or-nothing, foundation-first (horizontal groundwork) can be
  correct — say so rather than forcing vertical slices that buy no
  feedback.

## 6. Plan artifact — required sections

| Section | Content | Standard |
|---|---|---|
| Verified premises | every ticket claim → verdict + evidence | grep/command-checkable |
| Findings reshaping scope | refuted premises, already-done, prior decisions | each with evidence |
| Options considered | ≥2 real approaches; chosen + rejected-with-why | tradeoffs named |
| Slices | vertical, each with done-evidence + integration point | independently verifiable |
| Scope fence | files in / files out (must-NOT-change) | explicit |
| Unknowns | what the plan can't decide → owner + question | never silently guessed |
| Risks + rollback | blast radius per slice; how each reverts | named |
| What we cut | scope removed + why | required — see stance |

Output feeds the doing skill: slice done-evidence = checkable
outcome phrasing;
verified-premises section = spec sanity gate input.

## 7. RFC/design-doc canon (when the plan needs depth)

- **Google design doc**: context/scope · goals/non-goals · the design
  · alternatives considered · cross-cutting concerns.
- **Uber RFC**: SLAs · load/perf testing · security · rollout ·
  metrics/monitoring · support impact.
- **Sourcegraph**: summary · background · problem · proposal ·
  definition of success.
- **Graph Protocol eng plan**: summary · implementation · tests ·
  migration · docs · phased plan w/ estimates + integration points ·
  open questions.
- Organize by the reader's needs (luketurner) — don't blindly follow
  a template; a plan doc is read by the human approving it and the
  agent executing it.

## 8. Anti-patterns — cut on sight

- Plan-as-vibe: prose architecture with no checkable claims
- Horizontal-by-default slicing ("first all the DB, then all the
  API") — delays risk discovery to the least-feedback moment
- Scout-always: deep premise-check on mechanical edits = slower grep
- Approving stale premises silently — a refuted claim that doesn't
  reshape the plan is a finding ignored
- "I checked" without naming the search — unfalsifiable claims
- Plans that can't survive "an engineer who never saw this
  conversation could implement from it alone"
