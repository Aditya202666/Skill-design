# Toolkit gap analysis — beyond code: the engineer's full surface

Current owned: write (coder) → hunt (review) → diagnose (debug) →
claim (mr-description) → instruct (test-steps). That's the *diff*
lifecycle. The career surface is wider — ranked by leverage.

## Tier 1 — highest leverage, real demand proven

### `plan` — decomposition + design docs
Already the #2 code-side gap; generalizes to "turn a vague ticket
into verifiable slices." The career skill: **a design doc is how
senior engineers multiply** — the artifact that lets others review
thinking before code exists. Elements: restate verifiably, name the
contract surface, sequence so each slice lands clean, flag what the
plan *can't* decide (owner + question).

### `postmortem` — incident review
The two audit docs ARE postmortems — timeline, blast radius, classes-
not-instances, action items. The discipline that turns "it broke" into
"the system got stronger": what happened (reconstructed timeline),
why each layer failed (5-whys), what the *detection* missed (not just
the code), action items with owners + verification. Same evidence
grades. The career skill: blameless analysis + finding the class,
not the instance.

### `status` — async communication
mr-description's sibling for everything else: standups, escalations,
"here's what I verified vs didn't," asking good questions. The career
skill: **evidence-graded reporting applied to speech** — every claim
carries executed/traced/reasoned/assumed; blockers named with owners;
"done" means the same thing it means in code.

## Tier 2 — real value, narrower

### `adr` — decision records
The "why" that outlives memory. Context + options + decision +
consequences. Career: decisions are load-bearing documentation; a
decision without its record gets re-litigated forever.

### `onboard` — systematic codebase ramp
Debug's survey mode IS 80% of this — "read the seams, map the
contracts, find the risk surface" is exactly how you learn a new
repo fast. Formalized: entry points → data flows → failure surface →
the "things that will bite you" map. Career: ramp speed is a
visible senior trait.

### `monitor` — observability design
The audit docs' meta-finding: "the one check comparing data-vs-status
was removed; nothing watches the data." A skill for designing what
to measure: signal vs noise, what's worth paging on, the "how would
we know it's wrong" question asked *before* the incident. Career:
the gap between "it works" and "we'd know if it didn't."

## Tier 3 — adjacent, mostly covered elsewhere

- **`security`** — threat-model thinking (folds into review's
  security stack; a standalone skill duplicates)
- **`migrate`** — large-change management (subset of plan:
  phased rollout, strangler patterns)
- **`interview`** — meta-skill, different audience

## Recommended order

1. **`plan`** — completes the code lifecycle (decide→plan→write);
   immediately usable on the next real ticket
2. **`postmortem`** — your audits prove the demand exists *now*; the
   skill codifies what the two docs did manually
3. **`status`** — cheapest to build, widest surface (every standup,
   escalation, handoff)
4. `onboard` — mostly exists inside debug's survey; worth extracting
   if repo-ramp is frequent
5. `adr` + `monitor` — valuable, lower frequency

The meta-pattern across all of them: **evidence discipline applied
to non-code work** — graded claims, named owners, "what wasn't
checked" as a first-class output. The code skills proved the
machinery; these apply it where engineers actually spend most of
their day — thinking, deciding, and communicating.
