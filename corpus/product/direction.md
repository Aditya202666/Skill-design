---
topic: product/direction
sources: [
  Christensen, Cook & Hall, "Marketing Malpractice: The Cause and the Cure", HBR 83(12), Dec 2005 (T0 — JTBD/milkshake),
  Kano, Seraku, Takahashi & Tsuji, "Attractive Quality and Must-Be Quality", J. Japanese Society for Quality Control 14(2), 1984 (T0 — Kano classes),
  Kano, "Life Cycle and Creation of Attractive Quality", 2001 (T0 — lifecycle/migration, remote-control study),
  Löfgren, Witell & Gustafsson, "Theory of attractive quality and life cycles of quality attributes", IJQSS 1(2), 2011 (T1 — empirical life cycles, 1,456 customers),
  von Hippel, "Lead Users: A Source of Novel Product Concepts", Management Science 32(7), 1986 + "Democratizing Innovation", MIT Press 2005, free at evhippel.mit.edu/books (T0 — lead users),
  Kohavi et al., "Online Experimentation at Microsoft" (ExPThinkWeek 2009) + "Online controlled experiments at large scale" KDD 2013 + Kohavi & Thomke HBR 2017 (T0 — measured idea-failure rates),
  Torres, "Continuous Discovery Habits", 2021 + producttalk.org (T0 — discovery cadence, OST, interview method),
  Savoia, "Pretotype It" 2nd ed. + Google Testing Blog Aug 2011 (T1 — pretotyping techniques),
  McBride, "RICE: Simple prioritization for product managers", Intercom blog, 2016 (T1 — framework from its origin),
  Traynor, "Product strategy means saying no" Intercom blog + Business of Software talk + "How to sunset a feature" (T1 — feature audit/kill canon),
  Clegg & Barker, CASE Method Fast-Track, 1994 via DSDM/Stapleton (T1 — MoSCoW origin),
  Jim Johnson XP2002 keynote as traced by Mike Cohn + InfoQ interview + Jørgensen & Moløkken-Østvold Simula "How we know what isn't so" (T1 — Standish-64% provenance),
  Pendo Feature Adoption Report 2019 (T1 — the 80% figure, vendor benchmark),
  Quote Investigator, Jul 2011 + The Henry Ford Museum + Snopes 2025 (T1 — faster-horse debunk)]
last-verified: 2026-11-20
coverage: [measured idea-failure rates (Humility Axiom), JTBD hire-frame, Kano 5 classes + migration lifecycle, discovery method (weekly cadence, past-behavior interviews, OST, listening surfaces + reading rules + agent mechanics), lead-user radar, feature audit (usage×frequency → 4 plays) + kill checklist, maintenance-surface/mortgage rule + saying-no canon, prioritization aids (RICE, MoSCoW) + their limits, cheap probes (pretotyping), folklore-provenance table (Standish-64%, Pendo-80%, Ford-quote)]
boundary: does not cover pricing/packaging, go-to-market & competitive strategy, product-market-fit diagnosis, portfolio strategy, or B2B sales-cycle input — those need targeted researcher-mode research. Claims about THIS product's users still require the product's own data; this file supplies method + prior, not the answer.
---

# Product direction — what to build, what to drop

Loaded when an agent is asked for direction: "what should we build,"
"is this feature worth it," "what to prioritize," "does anyone want
this," "should we kill this." **Direction is an evidence discipline,
not a vision.** The canon below converts "product sense" into
checkable moves; it does not manufacture certainty the data can't
support.

## 0. The Humility Axiom — start here, quote often

```
MOST EXPERT BETS FAIL. PREDICTION IS THE WEAK INSTRUMENT;
CHEAP PROBES ARE THE STRONG ONE.
```

Measured, not folklore:

| Where | Measured result | Source |
|---|---|---|
| Microsoft (controlled experiments) | ~1/3 of ideas improve the metric they were designed for; 1/3 flat, 1/3 negative | Kohavi 2009/2013 |
| Google/Bing (well-optimized domains) | ~10% of experiments lead to business changes | Manzi via Kohavi |
| Amazon (tested every feature) | success rate below 50% | Kohavi 2009 |

Consequence: a direction claim ("users want X") is a claim like any
other — graded, never assumed. The measured prior is *against* every
new feature. A plan that asserts demand without a probe is making a
load-bearing assumption; name it + owner + the cheap test that would
settle it. Confidence scales with the cost of being wrong, not with
seniority of the person proposing.

## 1. Routing — the ask → the tool

| The ask | Apply | § |
|---|---|---|
| "Should we build X?" | 3-question test → Kano class → cheap probe | 3, 4, 7 |
| "What should we build next?" | OST: outcome → opportunity (not solution-in-disguise) → probe | 5 |
| "What do users want?" | You can't ask them solutions — observe jobs, workarounds, lead users | 2, 5, 6 |
| "Prioritize this list" | RICE for ranking; MoSCoW for timeboxed scope; scores aren't oracles | 8 |
| "Should we kill X?" | Feature audit → kill checklist | 9 |
| "Users will love it" / "everyone's asking" | Folklore + bias check | 10, 11 |

## 2. The Hire-Frame (JTBD) — reframe before answering

Customers "hire" a product to make progress on a **job** — the job is
the unit of analysis, not the user segment or the product category
(Christensen et al. 2005; Levitt: "people don't want a quarter-inch
drill, they want a quarter-inch hole").

- Every job has **functional + emotional + social** dimensions — a
  feature serving only the functional dim loses to one serving all
  three (the milkshake was hired as a *commute companion*: boredom +
  hunger + one-handed, not "best-tasting shake").
- **Competitors are defined by the job, not the category.** The
  milkshake competed with bananas, bagels, boredom. Ask "what is this
  hired against?" before "what feature to add."
- Operational: restate any feature ask as "when `<situation>`, the
  user wants to `<make progress>` so `<outcome>`." A feature that
  can't be job-framed is a solution hunting a problem — flag it.
- Grade note: the milkshake is a disguised-company teaching case —
  narrative-grade evidence, directionally supported by the method's
  adoption, not a measured effect size.

## 3. The Three-Question Gate — before any build discussion

All three must be yes; 2/3 fails (IDEO triad, operationalized by
Traynor):

- **Desirability** — does anyone want it? (Evidence, not votes — see §5.)
- **Viability** — does it serve the business goal it's for?
- **Feasibility** — can it be built/maintained at sane cost?

Plus Traynor's problem-shape rule: **target big, frequent problems;
small+rare problems are where features go to die.** A real problem
that is rare is a delighter-class candidate at best, never a roadmap
anchor.

## 4. Kano classes — classify the feature, set the investment posture

Five classes (Kano et al. 1984). The class determines posture:

| Class | Satisfaction shape | Posture |
|---|---|---|
| **must-be** | absence → dissatisfaction; presence → neutral (taken for granted) | Maintain/repair only — never a differentiator |
| **one-dimensional** | more → more satisfied, linear | Compete here — performance investment pays |
| **attractive** | presence → delight; absence → no complaint | Highest-leverage investment — *unspoken needs* |
| **indifferent** | neither | Cut or don't build |
| **reverse** | presence annoys some segment | Segment/flag it; "one size" causes it |

**The Migration Law** (Kano 2001, remote-control study; Löfgren et
al. 2011, 1,456 customers, incl. reverse movements): successful
qualities migrate **indifferent → attractive → one-dimensional →
must-be** as competition and exposure accumulate. Yesterday's
delighter is tomorrow's table stakes — delight investment has a
half-life; don't budget it as permanent advantage.

Method honesty: Kano classification is measured via a paired
functional/dysfunctional questionnaire *per user population* — the
model gives a method, not a lookup table. Classifying from the armchair
is a guess; say which population's classification you assumed.

## 5. Discovery — how direction actually gets found

Torres (Continuous Discovery Habits, 2021): direction comes from a
cadence, not a brainstorm.

- **Weekly touchpoints minimum** — small research activities by the
  building team, cadence matched to delivery speed.
- **Opportunity Solution Tree**: outcome at root → opportunities
  (unmet need / pain point / desire *from customer stories*) →
  candidate solutions → assumption tests. **Most written
  "opportunities" are solutions in disguise** — a need phrased as
  "add a button" is not an opportunity; keep climbing until it's a
  user problem.
- **Interview for past behavior, never future intent.** "Would you
  use X?" is speculative and unreliable; "tell me about the last
  time you tried to do Y" produces stories — frequency, intensity,
  workarounds. Watch for emotional signal and workarounds (a
  workaround = an unpaid feature spec).

**The listening surfaces — where an agent actually observes.** Users
are already being interviewed for you, in public, at scale. When no
internal access exists, the public surfaces ARE the discovery
material:

| Surface | Signal it carries | Bias to correct |
|---|---|---|
| Reddit / forums / Discord communities | pain intensity, workarounds, "I wish X existed" | self-selection — posters are the tails, not the median |
| Review sites (G2, app stores, Trustpilot, extension stores) | complaint themes, churn reasons, praised-vs-ignored features | incentivized/review-bombing noise |
| Competitor reviews' complaint sections | their unhappy users = your opportunity map | competitor's weaknesses ≠ your strategy |
| GitHub issues / feature requests / Stack Overflow | what people struggle to do — unmet need spelled out | technical-users-only slice |
| Support tickets / chat / sales notes | pain at scale, verbatim language | **needs access granted** — ask, don't assume |
| Usage analytics / search logs | what people DO — the audit's data source | **needs access granted**; searched-and-found-nothing = unmet need |
| Churn / exit surveys | why people actually left | survivors don't answer — leavers' words are the data |

Reading rules: count **frequency AND intensity** (ten mild wants lose
to two furious workarounds); extract the *pain*, never the requested
solution (solutions in disguise again); one surface's loud signal gets
confirmed on a second surface before it's a finding; forum consensus
is still a claim — graded like one.

Mechanics: `web_search` the product/competitor + "vs", "alternative",
"frustrating", "how do I"; `webfetch` the threads; tabulate complaints
+ workarounds into a frequency table — that table IS the discovery
artifact.

## 6. The Lead-User Radar — the honest answer to "before users feel pain"

You cannot survey your way to unspoken needs — typical users lack the
experience to evaluate novel products (von Hippel 1986). Instead:

- **Lead users** = users ahead of an important market trend +
  anticipating high benefit from a solution — they *innovate*.
  Empirically, most user-developed innovations come from them, and
  they are a **need-forecasting laboratory** (von Hippel 1986;
  Democratizing Innovation 2005, free at evhippel.mit.edu/books).
- Operational: find users with the most extreme version of the
  behavior (heaviest user, most elaborate workaround, loudest power
  complaint) — their needs today are the market's needs in 6–24
  months. Their homegrown hacks are validated feature specs.
- Kano's attractive quality + lead users + workaround observation =
  the whole legitimate toolkit for anticipation. **Asking average
  users "what new thing do you want" is not on it** — that's the
  faster-horse fallacy, but with a caveat: see §11.

## 7. Cheap probes — test demand before building it

Savoia, pretotyping: "make sure you're building the right it before
you build it right." Test the *premise* "if we build it, they will
use it" at minimal cost:

| Pretotype | What it tests | How |
|---|---|---|
| **Fake Door** | Initial level of interest | Menu/link/button for the feature → measure clicks; apologize + compensate |
| **Facade** | Willingness at scale | Front-end sells a service you fulfill manually behind the scenes |
| **Mechanical Turk** | The experience before the machine | Human performs what the system would do — tests the *outcome's* value |
| **Pinocchio** | Form-factor/usage | Physical or imaginary stand-in to observe own usage |

Rules: measure behavior (clicks, orders, usage), not stated intent;
an ILI you can count beats a survey you can't trust; ethical + legal
fence — never fake things that can harm (medicine, safety).

## 8. Prioritization aids — scores rank, they don't decide

- **RICE** (McBride, Intercom 2016): `(Reach × Impact × Confidence) /
  Effort`. The load-bearing term is **Confidence** — it forces you to
  discount your own estimates; Reach uses real product numbers, not
  pulled-from-air. Limits: scores only compare within one list scored
  identically; a RICE score cannot settle a question its inputs don't
  know — that's a probe's job (§7), not a bigger multiplier's.
- **MoSCoW** (Clegg/Barker 1994, Oracle; DSDM): Must/Should/Could/
  Won't for *timeboxed* scope — its function is the Won't column and
  the Minimum Usable Subset, not ranking.
- Any framework's real product is the **explicit assumption list**:
  if scoring a feature doesn't surface reach/impact/confidence
  numbers you can argue about, you learned nothing from it.

## 9. The Drop discipline — features are mortgages

**The Mortgage Rule** (Traynor): every feature is ongoing cost —
docs, API surface, edge cases, test surface, attention. "It's a small
feature" is the classic lie: a small feature still rents space in
every future decision. Deletion is a product improvement, not just
hygiene.

**The Feature Audit** (Traynor/Intercom): plot every feature on
usage × frequency (who uses it × how often). Each limited-adoption
feature gets exactly four plays — "leave it" isn't one:

1. Deliberately improve it for current users
2. Increase frequency (triggers/hooks for existing users)
3. Increase adoption (surface it to non-users)
4. **Kill it**

**Kill checklist** (Intercom's sunset procedure): confirm terminal
(usage %, revenue %, rescue attempts, non-adopter reasons) → stop
offering to new users (flag it off) → two-camp users (notify the
few, migrate the many) → remove. A feature kept "because removing
upsets someone" is customer blackmail — weight it like the cost it
is.

**Saying-no canon** (Traynor): the great-PM line is "no" to *good*
ideas — 99 good ideas rejected protect the 1 brilliant one; "everyone's
asking for it" is usually **frequency bias** (heard recently + often
≠ requested by many).

## 10. Folklore provenance — cite with the caveat or don't cite

| Famous claim | Actual provenance | Verdict |
|---|---|---|
| "64% (or 45%) of features are never/rarely used" — Standish | Jim Johnson **keynote at XP 2002**, based on **four internal applications**; not the CHAOS dataset, methodology unverifiable (Jørgensen/Moløkken-Østvold; traced by Mike Cohn) | Directionally plausible, numerically unverified — say "a small 2002 sample" or use own usage data |
| "80% of features rarely/never used" | Pendo **2019** Feature Adoption Report — Pendo-tagged features in Pendo customers | Vendor benchmark from 2019 — cite as such, not as law |
| "Ford: customers would have asked for a faster horse" | No evidence; first Ford-attribution ~2001, decades after his death (Quote Investigator; Henry Ford Museum's verified list excludes it) | **Apocryphal — do not attribute.** The *idea* survives honestly as §5/§6 (users describe needs poorly; observe behavior instead) |
| "Users don't know what they want" (as a license to ignore them) | Pop management lore | Misuse — users reliably report *problems/past behavior*, poorly predict *solutions/future intent* (Torres). The canon is observe behavior, not dismiss users |

## 11. The close — direction claims get graded like all claims

- "Users want X" → what evidence? usage data · interview stories ·
  probe result · assumed (→ owner + named check).
- "Nobody will use Y" → same bar in reverse; a kill decision on an
  unmeasured feature is as speculative as a build decision.
- The output of direction work is a **ranked bet list + the probe
  that would settle the top uncertainty** — never a confident
  verdict the evidence can't carry.

## The honest ceiling

The corpus answers *how to find and test* direction. It cannot say
which features THIS product needs — that requires its usage data,
its customer stories, its strategy. The strongest measured result in
this file is a negative one (most bets fail); treat every direction
claim accordingly. What remains genuinely human: the goal choice
(outcome at the tree's root), risk appetite, and taste among
equally-evidenced options.
