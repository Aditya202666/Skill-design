---
topic: psychology/judgment-and-decision
sources: [Kahneman Thinking Fast and Slow + Tversky/Kahneman heuristics-and-biases papers, Klein premortem (HBR), Bezos one-way/two-way doors (1997 shareholder letter + interviews), Flyvbjerg planning-fallacy research, NN/g applied UX research]
last-verified: 2026-11-16
coverage: [biases that corrupt research/planning/decisions (confirmation, availability, anchoring, sunk-cost, planning-fallacy, optimism, Dunning-Kruger, survivorship, halo, fundamental-attribution), counter-measures per bias, decision frameworks (reversibility doors, premortem, expected value, what-would-change-my-mind), agent-failure mapping (false premise/spec neglect/premature action as psychological failures)]
boundary: does not cover clinical/therapeutic psychology, personality typologies (MBTI etc. — not evidence-based), or persuasion/influence tactics — this file serves judgment quality in technical work; UI-specific perception laws live in ui/visual-principles.md
---

# Judgment & decision psychology — for research, planning, deciding

The biases below corrupt exactly the work `plan` modes do: research
(cherry-picking sources), planning (optimistic estimates, hidden
assumptions), and deciding (reversibility-blindness). Each entry:
the bias → how it shows up → the counter.

## The biases that corrupt technical judgment

| Bias | How it corrupts | Counter |
|---|---|---|
| **Confirmation** | Research finds only agreeing sources; plans confirm the preferred approach | For every claim, fetch the strongest DISconfirming source. A corpus/plan citing only agreement is T3 in T0 clothing. |
| **Availability** | Recent/viral/salient options feel most likely/best | Recency ≠ frequency ≠ quality. Check base rates and production adoption, not what's loud. |
| **Anchoring** | First number/name seen (ticket estimate, first search hit, first architecture) drags everything toward it | Generate independent estimates BEFORE seeing others'; re-derive numbers with commands, not memory. |
| **Sunk cost** | "We've already built X" keeps X alive past its usefulness | Evaluate the next dollar/hour, not the spent one. "Already decided" gets verified — and can be un-decided with a ruling. |
| **Planning fallacy** | Estimates assume best-case; nothing goes wrong | Flyvbjerg: reference-class forecasting — how long did SIMILAR work actually take? Add explicit failure-margin, name the risky slice. |
| **Optimism** | "This will be easy / won't break" | Premortem: "it's shipped and it failed — why?" Write the failure story before committing. |
| **Dunning-Kruger** | Least knowledge → most confident claims | Grade every claim (executed/traced/reasoned/assumed). Confidence without evidence is the disease this whole toolkit treats. |
| **Survivorship** | Only successful approaches are visible; failures vanish | Hunt postmortems, abandoned repos, negative results deliberately. The failure data holds the real rules. |
| **Halo effect** | One good trait (famous author, big repo, polished demo) → assumed competence everywhere | Judge per-claim, per-source — citations justify individually. |
| **Fundamental attribution** | Blaming people/systems' character instead of situation/incentives | When something failed, ask "what did the situation reward?" before "who screwed up." |

## Decision frameworks — when the ask is "should we / which one"

- **Reversibility first** (Bezos one-way/two-way doors): classify the
  decision BEFORE analyzing it. Two-way door → decide fast, live with
  it, don't over-research. One-way door → slow down, gather the
  disconfirming evidence, maybe escalate. Most technical decisions
  are two-way doors dressed as one-way.
- **Premortem** (Klein): "Assume it's 6 months later and this failed.
  Write the failure story." Surfaces risks optimism hides; cheap,
  high-yield, runs before commitment not after.
- **Expected value over vibes**: outcome × probability, honestly
  graded. When probabilities can't be estimated, say so — don't
  fake precision.
- **"What would change my mind"**: every recommendation carries its
  falsifier. A plan with no stated reversal condition is a belief,
  not a decision.
- **The honest ceiling applies here too**: "I don't have enough
  information to choose between X and Y — need Z" is a legal,
  first-class output. Picking anyway to look decisive is the failure.

## How these map to agent failure modes (our taxonomy)

| Agent failure | Psychological root |
|---|---|
| False premise (30.7%) | Availability + confirmation — unverified claims feel true because they're fluent |
| Spec neglect (14.9%) | Working-memory limits — unwritten requirements literally get forgotten; the ledger is the external memory |
| Premature action | Optimism + planning fallacy — act before the cheap check exists |
| Silent semantic failure | Fluency — a confident wrong interpretation repeated because it never got falsified |
| Action bias (fixing what's not broken) | Sunk cost adjacent — "there's a bug report" feels like a reason to act regardless of evidence |

The countermeasure is always the same shape: **externalize the
judgment** — write the claims, grade the evidence, name the unknowns,
log the gaps. Psychology explains WHY agents (and humans) fail;
the skills' machinery is the WHAT-to-do-about-it.
