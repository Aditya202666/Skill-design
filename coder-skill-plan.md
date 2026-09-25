# Coder skill — plan (pre-implementation)

Status: PLAN, not built. Companion to `coder-skill-design.md` (the v1
sketch) — this adds the competitive R&D, sharpens the boundary, and
lists the decisions to make before writing it.

## 1. The job, and what it is NOT

The review skill hunts where a finished change dies — it runs on a diff.
The coder skill governs the *act of writing* — it runs while code is
being produced, before a diff exists to review. The round-2 case file is
the proof the phases are different: `info`/`message` wasn't a review
miss — the field never existed to review until it was typed; the loss
happened between advice and keystroke.

**It is not a copy of review.** Shared vocabulary (evidence grades),
different object: review asks "where does this die?", coder asks "did I
just verify what I'm about to write?" Every review procedure at write
time is duplication; the coder skill should reference, not repeat.

## 2. What's out there — and the gap that remains

| Camp | Examples | What they do | What they don't |
|---|---|---|---|
| Rules/config files | AGENTS.md, CLAUDE.md, `.cursor/rules`, copilot-instructions | Ambient conventions: commands, limits, "don't copy src/legacy" | Consensus is *keep it short* — they carry facts, not procedures. No failure-mode checks. |
| Process frameworks | Superpowers (obra) — brainstorm → plan → TDD → subagent-exec → review | Full methodology; TDD enforced red-green | Heavyweight; assumes a test suite exists — **these repos have zero tests**. Doesn't address contract-by-memory or capability sweeps. |
| Done-gates (harness) | Proof, Tautline, DoneLatch, Code-Warden | Stop-hooks block "done" without green checks; diff-vs-claim audits | Deterministic and strong — but check *tests/build/lint*, i.e. mechanical signals. `result.info` compiles clean; they can't see it. Also: no hooks exist in this environment — can't port the mechanism. |
| verify-before-done skills | WrongStack, Vigla, principal-engineer | Post-write checklists: re-read request vs diff, run project checks, exercise behavior, state unverified | Run AFTER writing (a mini-review), not during. Generic — none name our classes (contract-by-memory, capability sweep, new-exit cleanup, fix-completeness). |
| Research | ReVeal, COVERA, TDD-Agent, LLMloop | Generation-verification asymmetry is real and measured: generation scales, verification doesn't; execution feedback is the strongest signal; a stronger generator is NOT a better judge | Academic — no artifact to install; but it justifies the design: verification must be *mechanical* (run, read, probe), never *judgmental* (re-read own code, confirm). |

**The gap:** nothing runs *during* writing, at the moment a field is
typed from memory or a function is given the ability to reject. And
nothing owns the specific classes our case file proved: contract-by-memory,
capability-change consumer sweeps, new-exit cleanup parity, check-domain
blind spots, fix-completeness sweeps.

**Consensus findings worth stealing:**
- "Claim = command + output" — every verify-before-done variant: paste
  actual output, never expected output.
- "Distrust green" (principal-engineer) — a green check that can't fail
  is no check; the `info` detector *was* this: a guard that can't fire.
- "Check at each step, not at the end" — error cost grows with distance.
- Contract-first (API R&D): the artifact is ground truth; generated
  code verifies against the contract, never the reverse.

## 3. Overlap audit — who already owns what

| Rule space | Owner today | Coding-checks adds |
|---|---|---|
| Scope/minimality, caller-grep before edits, smallest complete change | ponytail AGENTS.md (loaded global) | Nothing to restate — cite it; coding-checks adds the *verification* half: the change is complete when every site's failure-mode is accounted for, not just edited |
| Post-hoc diff hunting | review | Explicit boundary: coding-checks runs pre-diff; review findings become coder-skill evidence entries (feedback loop) |
| Done-claim verification | verify-before-done family (external, generic) | A compact 3-line done-claim section — not a full skill (that space is covered) |
| MR text claims | mr-description (claim-evidence rule, iter7) | Unchanged |

## 4. Proposed shape

Name: **`coding-checks`** (doc's candidate; alternatives `write-safe`,
`code-diligence` — decide). One file, ~70 lines, frontmatter description
keyed to writing moments ("about to write code that parses an external
shape", "just made a function able to fail", "finishing a fix").

### The checks (refined from the design doc + R&D)

1. **Contract before code.** Any field/shape written against an external
   artifact must come from the artifact — vendored source, `@types`,
   live request, probe. Test: *"did I see this field, or remember it?"*
   (info/message)
2. **New failure path → new cleanup question.** Each added
   throw/return/reject: what does this exit leave behind, and does it
   run the cleanup the happy path ran?
3. **Capability change → sweep every consumer.** Making a shared
   function able to reject/throw/return-undefined changes every call
   site's failure mode — name where failure lands *at the earliest
   moment it can fire*, at every site. (15 push sites)
4. **A check defines a domain — name a passing case.** Every guard
   written splits inputs; name one input that should *pass* and verify
   it does. "Empty" is a set of shapes. ({error:"No orders"})
5. **"Flagged as doubt" is not resolution.** A decision depending on an
   external fact one probe away gets the probe *now* — or it ships as
   `assumed` with an owner + named check. (one curl)
6. **Smallest complete change means *complete*.** A fix for N sibling
   sites names all N — handled or deferred in writing. (TL scoped 2/15)
7. **A guard that can't fire is dead code.** *(new, from "distrust
   green")* After writing any check/detector: name the input that makes
   it fire; if none exists, it verifies nothing — the `info` check was
   green forever and checked nothing.

### Done-claim discipline (3 lines, not a section)

- "Done/fixed/works" = a command that ran + its actual output.
- Green must be able to fail: prove the check fires on the bad input.
- Report tiers honestly: written ≠ verified ≠ deployed.

### Evidence label (shared with review)

`seen` (ran/read the artifact) · `traced` (followed the code end to
end) · `assumed` (unverified — owner + named check required).

## 5. The enforcement problem — honest

A skill only runs when invoked. Options, weakest to strongest:

a. **Description-triggered invocation** — the skill's frontmatter
   catches "writing code" moments. Soft — same failure mode as rule 7.
b. **AGENTS.md ambient line** — one line in the work repos'
   AGENTS.md: "writing or modifying code → run coding-checks". Ambient
   pressure, no mechanism. (doc's own suggestion)
c. **Done-claim hooking into the review skill's claim ledger** — when a
   fix is later reviewed, any `assumed` claim that was one-probe-away is
   a finding — retrospective pressure, already live.
d. **Pre-commit/stop hooks** — doesn't exist in this environment.

Honest recommendation: a + b, and measure misses. The review replays
proved skills DO fire when the procedure is invoked — the enforcement
gap was *nobody invoked it*, not that the procedure fails.

## 6. Open decisions

1. Name: `coding-checks` vs `write-safe` vs `coder`?
2. Scope of check 7 (dead-guard) — new from R&D, adopt or cut?
3. AGENTS.md line — add to the two convertcart repos' AGENTS.md as part
   of rollout?
4. Evidence label naming: `seen` (write-time) vs `executed`
   (review-time) — unify as `executed`? One vocabulary was the design
   doc's goal; two words for one grade breaks it.
5. Failure-catalog file — a small `evidence.md` of the 4 case instances
   as worked examples, or fold into SKILL.md inline (keeps it to one
   file, ~90 lines)?

## Decisions (2026-11-13)

- Name: **coder** · Check 7 (dead-guard): **adopted** · Enforcement:
  description trigger + AGENTS.md line · Vocabulary: unified `executed`.
- Built: `~/.config/devin/skills/coder/SKILL.md` — 7 checks + grades +
  done-claim section + boundary block (~110 lines).
- AGENTS.md added (uncommitted) to dw-adapter-custom + dw-bulk-saver —
  carrying the write-checks line AND "follow-up fix commits are new
  diffs to review" (the re-entry rule lives as repo convention, where
  it can actually fire).
- Feedback loop: review findings that were write-time misses get filed
  here as worked examples (see boundary block).
