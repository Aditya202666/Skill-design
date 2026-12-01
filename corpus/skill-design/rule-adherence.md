---
topic: skill-design/rule-adherence — why rules written into agent
  skills/context-files fire or get skipped, and what the
  enforcement-vs-prose evidence says
last-verified: 2026-12-01
sources:
  - Liu et al., "Lost in the Middle", TACL 2024 (T0)
  - Huang et al., "LLMs Cannot Self-Correct Reasoning Yet", ICLR
    2024 (T0)
  - Tyen et al., "LLMs Cannot Find Reasoning Errors, But Can
    Correct Them Given the Error Location", ACL Findings 2024 (T0)
  - "Did You Forget What I Asked? Prospective Memory Failures in
    LLMs", TrustNLP 2026, aclanthology 2026.trustnlp-main.33 (T0)
  - Heddad, "Beyond Prompts: Runtime Contracts for Coding Agents",
    arXiv 2611.19549, Nov 2026 (T1 — single-study, preprint)
  - Tsuchida et al., "Do Coding Agents Follow AGENTS.md?", arXiv
    2611.04367, Nov 2026 (T1 — preprint under review)
  - "Do They Do as They Are Told? ACF instruction-level
    adherence", arXiv 2611.13709, Nov 2026 (T1 — preprint)
  - "Guardrails Beat Guidance", arXiv 2604.11088, 2026 (T1 —
    preprint; counter-finding included)
  - Zoro (ACM DOI 10.1145/3830398.3830629), ContextCov (in
    2611.19549 related work), AgentSpec, NOMOS (T1 — cited via
    primary's related-work section)
  - Kamoi et al. critical survey of self-correction, arXiv
    2406.01297; counter-paper arXiv 2406.15673; "Self-Correction
    Illusion" arXiv 2606.05976 (T1 — triangulation)
  - Gawande, Checklist Manifesto ch.5-6 via Boorman (T1 book);
    EASA/Degani cockpit checklist design study, Final Study Report
    1-2012 (T1 primary)
  - Google SRE Book, "Postmortem Culture" ch.15 (T1)
  - Internal: postmortems 2026-11-30/12-01 corpus (3 files) +
    cross-skill audit of ~/.config/devin/skills (2026-12-01)
coverage-manifest:
  - find-vs-fix asymmetry: models correct located errors, rarely
    find their own — and the fix is the easy half
  - intrinsic self-correction degrades without external feedback
    (with the fair-prompt counter-study noted)
  - instruction decay evidence: position (U-curve), accumulation
    (joint compliance declines), terminal-constraint fragility
    (−50%), salience recovery (90-100%)
  - wording style: conditional < prescriptive/explanatory
  - adherence is bimodal per instruction: consistently-followed vs
    never-respected, varying by category and agent
  - enforcement studies: in-loop > post-hoc > prose; ContextCov
    numbers; NOMOS over-blocking as the symmetric failure
  - mid-run invisibility: ~half of violations occur in intermediate
    steps an end-of-run check cannot see
  - checklist canon: pause points, DO-CONFIRM, 5-9 items,
    experts-miss-only rule, Degani/EASA
  - rules-as-priming counter-finding (content-independence result)
  - SRE action-item tracking
  - internal cross-skill audit: the adjacency-generation exposure
    map (which skills share it, which are exempt)
boundary: does NOT measure OUR skills' compliance — all numbers are
  other harnesses/models; our miss-shapes bench is the local check.
  Does not cover human-team checklists beyond the design rules
  cited, fiction/novel-domain procedure adherence, or hook/lint
  implementation detail (plan-system scope). The 2026 preprints are
  single studies — treat magnitudes as directional, not settled.
---

# Rule adherence — why written rules miss, and what fires instead

The question: skills carry hundreds of lines of rules and still
miss shape-detectable defects (3 postmortems, Nov-Dec 2026). This
file is the external canon for *why* and the design rules the
fix must obey.

## 1. The find-vs-fix asymmetry — detection needs machinery, fixing doesn't

Tyen et al. (ACL Findings 2024): LLMs **cannot find** reasoning
errors but **correct them robustly when given the error location** —
and a small classifier trained on out-of-domain data beat the large
model's own mistake-finding. Huang et al. (ICLR 2024): intrinsic
self-correction without external feedback fails or *degrades*
accuracy across benchmarks. Kamoi et al.'s critical survey (2024):
many reported self-correction gains used oracle labels — real
self-detection is much weaker. Counter-study (arXiv 2406.15673):
intrinsic self-correction does appear under zero temperature +
fair prompts — the failure is context-conditioned, not absolute.

**Operational consequence:** our skills conflate *find* and *fix*
into the same judgment step ("hunt where it dies"). The literature
says find is the hard half — it wants machinery (a grep-able
shape, a classifier, a constructed failing input), and fix is the
cheap half. A clause that says "hunt for X" relies on the weakest
measured capability; a clause that says "run grep `pattern`; each
hit forces question Y" outsources the finding to machinery.

## 2. Instruction decay — position, accumulation, terminality

- **Position (Lost in the Middle, TACL 2024):** U-shaped
  attention — rules at the beginning and end of context get
  followed; middle-buried rules degrade. Our ~30-checkbox
  operative lists and mid-file clauses sit in the dead zone.
- **Accumulation + terminal constraints (TrustNLP 2026, 8,000
  prompts, programmatic checkers):** formatting-constraint
  compliance drops 2–21% under concurrent task load and declines
  sharply as constraints accumulate. **Terminal constraints —
  rules requiring action at the response boundary — degrade most,
  up to −50%**; *avoidance* constraints stay robust.
  Salience-enhanced format (explicit framing + a trailing
  reminder) recovers compliance to 90–100%. Our done-gates and
  "before you ship" clauses are all terminal constraints — the
  measured-weakest type; the "red flags" restatement blocks are
  the already-invented salience fix.
- **Bimodality (arXiv 2611.13709):** instruction-level adherence
  splits sharply between consistently-followed and
  never-respected instructions, varying by category and agent.
  Presence of a rule ≈ a coin flip decided by the rule's *type*,
  not its quality.
- **Priming (Guardrails Beat Guidance, 2604.11088):** all rule
  conditions beat no-rules (+6.9–13.8pp), but curated vs random vs
  wrong-domain rules were statistically indistinguishable —
  context files work partly by *priming attention*, not just by
  content. Counter-read: content isn't free — polarity
  (prohibitions vs prescriptions) cleanly separated beneficial
  from harmful rules.

## 3. Wording style — the clause's own syntax decides firing

Tsuchida et al. (2611.04367, 86 tasks, mechanically-scored):
**conditional phrasing ("if/when X, do Y") is followed less than
prescriptive ("do Y") or explanatory ("do Y because Z")** phrasing;
the better of prescriptive-vs-explanatory varied by harness.

Consequence for our misses: the clauses that failed were written
as judgment-conditions ("code you can't explain", "a value
gaining the ability to fail"). A conditional trigger requires the
agent to first evaluate whether it holds — the miss arrives
exactly when the agent evaluates wrong. Shape-triggers are
prescriptive in disguise: "the diff removes a field read → ask
what it guarded" fires on syntax, not suspicion.

## 4. Enforcement > post-hoc > prose — the delivery-point ladder

Heddad (2611.19549, three studies, two model families):

- Baseline: agents violate **43.1%** of applicable repo-policy
  rules without any rules; **~half of violations occur in
  intermediate steps** an end-of-run check cannot see.
- **Enforcement during execution: 0 oracle-detected violations in
  104 paired runs** (vs 21–55% without rules); no functional cost.
- Prompted rules removed some violation types but not others
  (recursive deletes survived prose).
- Checks *after* generation repaired file edits but could not undo
  commands already run — **post-hoc review is structurally blind
  to the action half**.
- ContextCov (related work): executable checks → 88.3% compliance
  vs 67.0% prompt-only vs 50.3% LLM-reflection.
- **NOMOS counter-case:** a tool-call gate refused 95.9% of
  *task-passing* calls — over-blocking is the symmetric failure.
  Every enforced rule needs a measured pass-case, not just a
  fire-case (our bench's clean-decoy fixture is exactly this).

## 5. The checklist canon — the human-factors twin

Gawande/Boorman (Checklist Manifesto ch.5–6) + EASA/Degani
cockpit-checklist study (2012):

- **Pause points are designed, not discovered** — a checklist
  needs an explicit "stop here and run it" moment (anesthesia,
  incision, wheels-up). Our skills have them (done-gate, Pass 4,
  Frame); the failure is the list's *content*, not the pause.
- **DO-CONFIRM, not READ-DO** — work from memory, then confirm at
  the pause point; a recipe-style list turns brains off. Our
  skills are DO-CONFIRM by design — correct mode.
- **5–9 items** — the working-memory bound. Reviewer's ~30-line
  operative list is 4× over; a checklist over the bound gets
  skipped, not executed.
- **Only what experts actually miss** — "a checklist cannot fly a
  plane"; good lists hold only the steps skilled professionals
  demonstrably forget. This is exactly the miss-shapes concept:
  rows earned by real misses, not coverage-completeness.

## 6. The harvest loop — action items tracked or write-only

Google SRE Book, "Postmortem Culture" (ch.15): action items are
assigned to owners and tracked to closure; an untracked action
item makes the postmortem ritual write-only. Our corpus proves it:
ENGG-3489's harvested clause candidates sat "pending" ~7 days
while the same miss class produced two more postmortems.

## 7. Internal audit — who else shares the exposure (2026-12-01)

The three postmortems implicated coder/reviewer/tester, but the
generation method — *enumerate risk by adjacency to the change*
(entry points + callers + siblings) — is shared across the
family. The audit:

| skill | shares the exposure? | note |
|---|---|---|
| **plan-code** | **YES — upstream source.** S6 break-risk list is drawn "from the callers census and the incumbent audit" — same adjacency method; a thin list propagates downstream | executor's `derived:` rows inherit the gap |
| **executor** | **partly — best-armed in family.** Gate-relaxation `derived:` rows already generate non-adjacent categories (each still-rejected variant: absent vs null vs empty vs malformed) — proof the family *can* generate categories when a named shape prompts it. But other derived rows only exist if the spec/plan names them | its gate-relaxation clause is the template the miss-shapes table generalizes |
| **executor-reconciler** | yes — grades `met` on break-attempts against the same spec-derived ledger; can't audit what the ledger never contained | inherits, doesn't originate |
| **reviewer** | yes — S-0/2c at-risk list = same enumeration; audited in run-01 | miss-classes A4/A5/A8 unowned |
| **coder** | yes — 5b same enumeration; audited in run-01 | absent-as-value write-side unowned |
| **tester** | yes — T0 borrows reviewer S-0 verbatim | inherits |
| **debugger-survey** | mild — repo hunts could consume the shapes as catalog rows | consumer, not victim |
| **debugger-deep** | low — symptom-driven bisect; shapes could seed hypotheses | consumer |
| **mr-description / test-steps** | no — different failure surface (claim accuracy, real-surface grounding); test-steps already has the analog of contract-before-code | exempt |
| **explain** | no — different domain (coverage ledger); structurally same enumeration-bet but on subjects, not diffs | exempt |
| **genral / scout / council / novel-*** | no — baseline arm or non-code domains | exempt |

**The propagation shape:** plan-code generates thin → executor
derives thin → coder/reviewer verify thin → tester tests thin.
One generation method, four inherited blind spots — which is why
the fix is a shared table cited at each generation point, not
four parallel clause sets.

## 8. The rules this canon implies (numbered for citation)

- **R-A** Detection wants machinery: every check is stated as
  shape→question, never judgment→vigilance. (Tyen, Huang)
- **R-B** Prefer prescriptive/explanatory phrasing; a conditional
  trigger must name a mechanical condition (a grep, a diff shape),
  not an evaluation. (Tsuchida)
- **R-C** Terminal rules are the weakest — mid-flow checks beat
  end-of-run review; ~half of violations are invisible to
  post-hoc. (TrustNLP 2026, Heddad)
- **R-D** Critical rules at the edges (start/end of body or a
  re-stated block), never buried mid-file; salience framing +
  trailing reminder recovers compliance. (Liu, TrustNLP)
- **R-E** Cap the per-pause checklist near the 5–9 bound; split
  across pause points rather than grow one list. (Gawande/Degani)
- **R-F** Only expert-misses earn a checklist row — new rows come
  from postmortems with incident evidence, not coverage vibes.
  (Gawande; our harvest rule)
- **R-G** Every enforced rule carries a pass-case — over-blocking
  is real and measured (95.9% false-refusal in NOMOS).
  (Heddad related work)
- **R-H** Prohibitions outlive prescriptions — avoidance
  constraints are the robust instruction type; prefer "never X"
  over "do X when Y" where the same protection works.
  (TrustNLP, Guardrails)
- **R-I** Postmortem action items get owner + state or the loop
  is write-only. (SRE ch.15)

## What the sources don't settle (the ceiling)

- Whether a *prose shape-table* (our planned fix) behaves like an
  executable check or like another paragraph — it fires on syntax
  but still runs inside the model's attention. The bench's
  +table-vs-as-is arm is the load-bearing experiment; the papers
  say the mechanism that *blocks* is strongest, and a table
  doesn't block.
- All enforcement numbers are other harnesses + cheaper models;
  magnitudes are directional for our setup.
- No source measures skill-file compliance specifically (vs
  AGENTS.md context files) — the ACF studies are the nearest
  analog.
- Whether adherence bimodality (consistently-followed vs
  never-respected) is stable per-instruction across sessions —
  single-study finding.
