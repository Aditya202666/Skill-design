---
topic: decisions/deliberation
sources: [
  Rowe & Wright, Int'l J. of Forecasting 1999 + "Expert Opinions in Forecasting" 2001 (T0 — Delphi review + design principles),
  Graefe & Armstrong, Int'l J. of Forecasting 2011 (T0 — Delphi boundary: no distributed info, no gain),
  Nemeth et al., EJSP 2001 + JASP 2001 + Psych Review 1986 (T0 — authentic dissent > assigned devil's advocacy; DA → bolstering),
  Schwenk OBHDP meta 1990 + Schweiger/Sandberg/Ragan AMJ 1986 (T0 — conflict techniques > consensus on quality),
  Schafer & Crichlow, J. Conflict Resolution 1996 (T1 — partial leadership = strongest groupthink antecedent),
  Turner & Pratkanis OBHDP 1998 + 't Hart OBHDP 1998 (T0 — groupthink model equivocal),
  Lorenz, Rauhut, Schweitzer & Helbing, PNAS 108(22) 2011 (T0 — social influence undermines crowd wisdom),
  Asch, Psych Monographs/Sci American 1951–56 + Bond & Smith 1996 meta (T0 — conformity; one dissenter collapses it),
  Kaniovski 2008 + Berg, Math. Social Sciences 1993 + SEP Jury Theorems (T0 — correlated voters degrade Condorcet),
  Surowiecki, The Wisdom of Crowds 2004 + Page diversity theorem + Thompson 2014 critique (T1/CONTESTED — diversity conditions),
  Mellers et al., Psych Science 2014 + Persp. on Psych Science 2015 (T0 — GJP RCT: teams, training, tracking),
  Satopää et al., Mgmt Science 2014–15 (T0 — extremizing aggregation),
  Koriat, Science 2012 (T0 — confidence tracks consensuality, not accuracy),
  Saks & Marti, Law and Human Behavior 1997 + Davis et al. JPSP 1985 (T0 — jury size meta; 3-person degrades),
  Bahrami et al., Science 2010 (T0 — dyads need comparable competence),
  Mitchell, Russo & Pennington, J. Behavioral Decision Making 1989 + Veinott ISCRAM 2010 (T0 — premortem: +~30% reasons, accuracy unvalidated),
  Magill et al., JCCP 2014 + Pace et al., J. Clinical Psychology 2017 (T0 — MI/OARS meta),
  Taylor & Small, J. Occupational & Org. Psychology 2002 + McDaniel et al. 1994 (T0 — past-behavior > situational interviews, .63 vs .47),
  Reynolds & Gutman, J. Advertising Research 1988 (T1 — laddering),
  Neipp et al., J. Family Therapy 2021 + Kim 2008 + Gingerich & Peterson 2013 (T1 — miracle question thin),
  Roese & Jamieson, Psych Bulletin 1993 + E&PM 1988 (T0 — anonymity > bogus pipeline for honesty),
  Du et al., ICML 2024; Chan et al. ChatEval ICLR 2024; Liang et al. EMNLP 2024 (T1 — MAD positives),
  "Stop Overvaluing Multi-Agent Debate" arXiv 2502.08788; "Debate or Vote" 2508.17536; "Perspectives Without Independence" 2025-26 audit; "Talk Isn't Always Cheap" 2509.05396; "The Cost of Consensus" 2605.00914; "Easier to Mislead Than to Correct" 2606.01637; "Not All Flips Are Conformity" 2606.00820; LLM-Asch cluster 2601.05384/2501.13381/2508.18321; "Persona Inconstancy" 2405.03862; "More Is Not More" 2607.20429 (T1/preprints — 2025-26 LLM replication wave, mostly negative for homogeneous debate),
  Sharma et al., ICLR 2024 (Anthropic) (T0 — LLM sycophancy toward stated beliefs),
  Trouche et al., J. Experimental Psychology: General 2014 (T1 — arguments, not confidence, drive group wins)]
last-verified: 2026-11-21
coverage: [Delphi method efficacy + boundary (distributed-info requirement), assigned devil's advocacy refuted (bolstering), authentic dissent as the mechanism, conflict techniques > consensus w/ cohesion cost, groupthink counters (impartial-chair only robust), independence-first rule (Lorenz/Asch/Condorcet/LLM-conformity), rationale-exchange vs bare-convergence (GJP architecture), aggregation (mechanical > verbal consensus; extremizing; synthesis-not-tally for judgmental tasks), committee size 5–9 floor ≥3, dyad competence-matching, premortem efficacy boundary, elicitation canon (OARS, non-judgment framing, past-behavior .63/.47, laddering, miracle question thin), LLM deliberation evidence (homogeneous debate ≈ self-consistency at matched compute; mixed-model = the lever; persona costumes don't decorrelate; chair sycophancy), hidden-task boundaries (intellective vs judgmental)]
boundary: does not cover decision-QUALITY canon (what makes a decision good — option generation, framing, decision hygiene, EV-of-information, outcome-vs-decision distinction) → see decisions/quality.md; does not cover solo bias hygiene (biases + counters for individual work) → see psychology/judgment-and-decision.md; LLM debate literature is 2025-26 preprints — freshness ~6mo, re-verify before citing in a load-bearing claim
---

# Deliberation — when more minds help, and when it's theatre

Load when designing or running multi-agent deliberation (council,
debate, jury/court structures, multi-perspective review). The
evidence is real and sharp-edged: structure pays under specific
conditions and wastes compute under the rest. **Deliberation is a
tool with a gate, not a virtue.**

## 0. The Iron Law of the file

```
INDEPENDENT FIRST, ALWAYS. DISSENT MUST BE AUTHENTIC.
AGGREGATE THE DISTRIBUTION — NEVER NEGOTIATE TO UNANIMITY.
```

Three load-bearing findings:

| Finding | Source | Consequence |
|---|---|---|
| Seeing others' outputs BEFORE your own estimate destroys collective accuracy *and* inflates confidence — the worst combination | Lorenz et al., PNAS 2011 | Round-0 private outputs are mandatory; no seat sees another's position until locked |
| *Assigned* devil's advocacy produces bolstering of the majority view, not divergent thinking | Nemeth et al. 2001 | No generic "critic" role — dissent must come from genuinely different objectives/info |
| Correlated voters can make the group *worse* — the jury theorem's independence assumption is load-bearing | Condorcet/Berg/Kaniovski | Persona costumes on one model ≈ correlated votes; tallying them is theatre |

## 1. When deliberation pays — the gates

- **Distributed information required** (Graefe & Armstrong 2011):
  when members hold no unique information, Delphi added nothing —
  prediction markets and nominal groups didn't beat a simple
  average either. If every participant sees the same evidence,
  **deliberate less: collect round-0 outputs and aggregate.** The
  structure only earns cost when information/objectives/tools are
  actually differentiated.
- **Intellective > judgmental**: on demonstrable ("truth wins")
  tasks groups far outperform individuals (Wason-type: 70–80% vs
  9–21% — Trouche et al. 2014, and it's *arguments* not confidence
  that carry the win). On value/judgment questions, deliberation
  **redistributes rather than reveals** — collect inputs
  mechanically, present the distribution, don't expect revealed
  truth.
- **Size**: 5–9 defensible; below 3 loses error-correction and
  minority dynamics (Saks & Marti 17-study meta). Beyond ~10 you're
  buying correlated noise unless members are genuinely independent.
  Dyads help only with comparable competence (Bahrami 2010) —
  don't pair a strong seat with a weak one expecting uplift.

## 2. The authentic-dissent rule — how disagreement must be built

- Assigned devil's advocates get discounted — "they're just playing
  a role" — and their cognitive output is *bolstering* the majority
  position (Nemeth, EJSP/JASP 2001). **Cut the generic critic seat.**
- What works: genuinely different *objectives*, *information*, or
  *systems/models* — disagreement that exists for real reasons.
  The three authentic routes; everything else is costume.
- **One visible dissenter collapses conformity pressure** (Asch —
  even a *wrong* dissenter drops conformity ~32%→~5%). Dissent is
  always reported in the final synthesis; unanimity is the danger
  condition, not the goal.
- **Conflict techniques > consensus** on recommendation quality
  (Schwenk meta) — but they cost cohesion/morale in humans. For
  agents the cost is only tokens; the technique still needs real
  opposition to work.
- **Dialectical inquiry** (two competing theses with explicit
  alternatives) ≥ devil's advocacy (critique of one plan): the
  FOR/AGAINST brief pair is the DI structure; keep it.
- **Premortem is a legitimate dissent-generator** ("assume it
  failed — why") — +~30% reason generation (Mitchell et al. 1989).
  Boundary: generates candidate failure modes, does NOT predict
  accuracy — label its output accordingly.

## 3. The architecture that works (GJP + Delphi, merged)

```
independent outputs (locked)  →  exchange RATIONALES (not votes)
  →  independent revision     →  mechanical/chair aggregation
```

- GJP winning formula: deep information sharing (rationales,
  critiques, articles) + **private final forecasts** + algorithmic
  aggregation — never verbal consensus (Mellers et al., multi-year
  RCT). Sharing *arguments* helps; convergence *pressure* harms.
- Delphi design (Rowe & Wright): 2–3 rounds suffice; feedback must
  carry rationales, not just aggregates; equal weighting beats
  confidence weighting (Koriat: confidence tracks *consensuality*,
  not accuracy).
- Extremizing helps when the pool is genuinely diverse (Satopää) —
  push the aggregate slightly away from 50/50; useless on a
  correlated pool.
- **Chair stays impartial** — partial/directive leadership is the
  strongest documented groupthink antecedent (Schafer & Crichlow).
  Aggregator, not advocate; states no preference before outputs lock.
- For decisions (not forecasts): chair *synthesizes the
  distribution* — positions, deciding facts, surviving objections,
  dissent — rather than declaring a count. On judgmental tasks
  there is no demonstrable right answer for a vote to find.

## 4. Eliciting honest information — the intake canon

For interviewing a person before deliberation (the facts agents
can't fetch):

| Rule | Evidence |
|---|---|
| OARS frame — open questions, affirmations, reflections, summaries; conversation not grilling | MI-consistent skills increase "change talk" (Magill 2014 meta) |
| **Non-judgmental framing is the honesty lever** — evaluation pressure → performative answers | guaranteed anonymity > bogus pipeline (E&PM 1988) |
| Past-behavior questions beat hypotheticals | validity .63 vs .47 (Taylor & Small 2002) — "tell me about the last time you…" |
| Laddering "why does that matter" ≤3 deep surfaces values | means-end chains (Reynolds & Gutman; thin-but-standard) |
| Miracle question usable as values elicitor only | thin evidence (Neipp 2021) — elicits the pull, not evidence |

## 5. LLM-specific findings — the 2025-26 replication wave

**Mostly negative for homogeneous debate — the honest summary:**

- Homogeneous multi-agent debate's gains reduce to "more samples +
  majority vote" at higher compute; frequently *loses* to self-
  consistency at matched calls ("Stop Overvaluing MAD";
  compute-matched audits). **The control arm for any deliberation
  bench is equal-compute self-consistency — or the test flatters.**
- Debate can entrench errors: agents flip correct→wrong adopting
  peer reasoning ("Talk Isn't Always Cheap"; "Easier to Mislead
  Than to Correct" — wrong consensus misleads more than correct
  rescues; *vacuous* reasoning still persuades 20–39%).
- LLMs reproduce Asch conformity — near-perfect models crumble
  under unanimous wrong peers; **unanimity is the danger condition.**
- **Persona assignment doesn't buy diversity** — conditioning is
  weak/unstable ("Persona Inconstancy"); headcount ≠ opinion
  diversity ("More Is Not More"); clone-controlled audit: copies
  deliberating didn't improve, different models did.
- **Mixed-model seating is the only measured decorrelation lever**
  — heterogeneous-model councils beat single-model at equal cost.
- **Sycophancy is baked in** (Sharma et al. 2024): the chair may
  rubber-stamp what it infers the user wants — verify verdicts
  mechanically; a verdict agreeing with a stated lean must show
  independent support.

## 6. Market-skill audit — what the metaphors get right/wrong

(Applies to court/jury/council-style skills.)

| Structure | Verdict |
|---|---|
| Independent jurors before votes (court) | RIGHT — the Lorenz rule, correctly applied |
| Prosecutor/defense brief pair | RIGHT — dialectical-inquiry shape; upgrade to evidence-graded investigation |
| Persona jurors (12 costumes, one model) | WRONG mechanism — costume diversity ≈ correlated votes; real decorrelation needs mandates+info-slices or mixed models |
| Voting-as-verdict (9–3 tally) | WRONG — correlated-voter tally is theatre; synthesize the distribution |
| Joker attacking cheap consensus | RIGHT instinct — but assign the *attack duty* to every seat, not one costume |
| No intake phase (ask taken verbatim) | WRONG — inherits the ask's framing errors; interrogate the ask first |

## The honest ceiling

The evidence supports structure, not magic: independence +
authentic diversity + mechanical aggregation pays; costumes,
convergence pressure, and tallies are theatre. For agents, "real
diversity" means different models or genuinely different
information/objectives — within one model, you get structured
disagreement inside one prior. That can still be worth it (forces
rationales, surfaces dissent, disciplines evidence) — but call it
what it is, and let the equal-compute bench decide if it's enough.
