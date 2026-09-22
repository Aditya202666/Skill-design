# Gap assessment — review-gaps-analysis.md vs the current skill

Assessment of `review-gaps-analysis.md` (the MR !318 / !149 case file)
against the skill at `~/.config/devin/skills/review/`, plus the benchmark
evidence from `bench/`. Verdict: the diagnosis is sound, the proposed
fixes are mostly right, and the sequencing needs an opinion — 15 new
hunts adopted at once re-creates the failure mode the skill already
warns about (checklist pattern-matching).

## 1. Where the document is verified against the skill files

| Claim in the doc | Checked against | Verdict |
|---|---|---|
| P-2 lists "error swallowing being removed" only as a *shape*, no procedure | hunts.md:62-64 — a bullet under "Suspicious shapes", no method | Confirmed. A shape with no procedure is a footnote. |
| S-2 is phrased about server variables/config, not data types crossing layers | hunts.md:108-115 — "server variables, config files, env vars, feature flags, serialization settings, driver/ORM defaults" | Confirmed. Driver `Date` vs feed ISO string falls between S-2 and the stack file. |
| "No case, no finding" but nothing says "no run, no clearance" | SKILL.md:22-24 vs verify.md:5-25 — evidence grades exist only for findings | Confirmed — the asymmetry is real and is arguably the core miss. |
| B-2 names `affectedRows` as a lying number | hunts.md:141-142 — literally the example | Confirmed — knowledge existed, procedure didn't fire. This is an execution gap, not a knowledge gap. |
| Edits after review are the least-reviewed code | Nothing in SKILL.md/verify.md requires re-entry | Confirmed — gap. |
| Probe budget ("read-only" used to excuse no execution) | SKILL.md:31 "Never modify the thing under review" | Partially a misread: read-only bans *modifying the repo*, not running code in scratch space — but the skill never says that, so the excuse is manufactured by ambiguity. Fix = one sentence, not a subsystem. |

## 2. The honest split: execution misses vs skill gaps

The doc's own tally: 3 pure execution misses, 3 pure gaps, 2 both.
**Fifteen new hunts fix less than half of this.** The three execution
misses (findings 3, 5, 1-in-part) happened because the armed hunt was
pattern-matched to its trigger shape rather than its purpose — S-2
"read actual values" was read as "read server variables", B-2's
affectedRows example stayed an example. More hunts don't fix hunts
that don't fire. What fires hunts is arming precision (trigger shapes
in the diff) and the clearance-evidence rule (below).

The single highest-leverage change is **Pattern 7 — evidence grades on
clearances.** It is cheap (a grade column, not a new read), it attacks
the mechanism common to findings 2, 5, and 8 (claims shipped on
reasoning alone), and it converts "looks fine" from a verdict into a
graded statement that can be audited. It also matches the benchmark's
worst observed failure — genral's fabricated "verified upstream" on
flask-typing — which was a clearance-grade claim masquerading as
`executed` evidence.

## 3. Pattern-by-pattern assessment

**Adopt as written:**
- Pattern 2 (whole-scope reading on contract/error/lifecycle changes) —
  one line in SKILL.md arming, highest yield per token in the document.
- Pattern 4 (detector blind-spot algebra) — the affectedRows worked
  example is the strongest single procedure proposed. Land it inside
  B-2 rather than as a separate hunt; it is B-2's missing method.
- Pattern 7 + claim ledger (H-15) — see above.
- Pattern 9 (re-entry rule) — one standing rule; also covers "fix-on-fix"
  review, which the benchmark never tested and which is genuinely new.
- Pattern 10 (failure lifecycle) — extends S-1 correctly; the
  fail-closed-without-exit-condition rule mirrors the existing
  fail-open rule exactly. Take it as an S-1 extension, not a new hunt.

**Adopt folded into existing hunts (avoid new IDs):**
- H-1 un-suppress → this is what P-2's "error swallowing removed" bullet
  *was supposed to be*. Rewrite the bullet into a procedure (throw-site
  enumeration + benign-source question) inside P-2 instead of a new ID.
- H-3 loop/pagination rows → scenario-matrix row inventory, not a hunt.
- H-5 retry-region census → the inverse case (skip-guard drops an
  un-performed side effect) is genuinely new and worth a named row;
  the enumeration part is A-2/B-3 already.
- H-9 representation crossing → S-2 broadened from "server variables"
  to "values and types at every layer boundary" — one-line widening.
- H-11 retry fit → fold into A-2's retry bullet.
- H-12 multi-tenant blast → fold into B-1/H-4.

**New hunts justified (keep as IDs):**
- H-6 crash-consistency (what's persisted if we die *between* two
  writes) — no existing hunt owns it; the benchmark's atomic-write item
  is exactly this class and every arm caught it, which suggests it's
  recallable — keep it anyway, cheap when armed.
- H-7 cleanup parity on new exit paths — genuinely uncovered; P-1
  covers behavior parity, not resource parity per-branch.
- H-8 dormant-path activation — the "failure handler that has never
  run" is a real class; arms narrowly (new routing into old handlers).

**Process-level (all five, cheap):**
probe budget in scratch space, clearance grades, fresh-eyes/persona
pass when reviewer==author, re-entry rule, headline honesty.

**Deprioritize / caveat:**
- H-13 sibling-MR matrix — right idea but the skill can't conjure the
  sibling diff; arm it only when multiple diffs are supplied. Write it
  as a scope-mode note, not a hunt that usually can't run.
- H-14 telemetry priors — without log access it emits a query, not a
  number. Keep as an S-1 note ("name the query even when you can't run
  it") rather than a hunt.
- Pattern 8 reviewer-is-author — real, and the forge's fresh-eyes
  pattern is the fix, but make it conditional: mandatory only on
  error-handling/retry/state-write diffs (the doc's own proposal).

## 4. What the document gets slightly wrong

1. **Severity of the probe-budget claim.** "Read-only" is not a reason
   probes were skipped — the skill simply never grants scratch
   execution. One line fixes it; don't build a section around it.
2. **15 new hunts is over-budget for the stated cost model.** §7's
   cost-control argument (arming conditions keep it cheap) is correct
   only if the hunt table stays scannable — at ~30 hunts it won't.
   Folding (per §3) nets ~6 new rows in hunts.md, not 15.
3. **Finding 8's fix isn't only a grade.** "Depends on downstream" needs
   the claim ledger AND a named repo-boundary rule — the doc has both
   (Pattern 11) but files them apart; they should ship together.
4. **Deploy-day surfacing (HYPOTHESIS) is the sharpest insight in the
   doc** and it's buried mid-§3 of Pattern 3 — it deserves the B-3
   (2am) slot: "the day the suppressor comes off is the worst day",
   which is a revertability property, not a hunt.

## 5. Proposed sequencing (adoption order)

**Round 1 (do now — highest yield, lowest noise):**
- Pattern 2 whole-scope rule → SKILL.md arming + operative list.
- Pattern 7 clearance grades + claim ledger → verify.md + output.md.
- P-2 rewrite: "error swallowing removed" gets the H-1 procedure.
- B-2 gets the detector algebra (Pattern 4 / H-2).
- S-2 widened to layer-boundary types (H-9).
- Standing rules += re-entry (Pattern 9) + "claims need grades too".
- Scenario-matrix += pagination rows, retry-replay rows, mid-iteration
  side-effect failure.
- Stacks: the §4 js-ts + sql-data additions — verbatim, they're good.

**Round 2 (new hunts, after Round 1 is exercised):**
- H-6 crash-consistency, H-7 cleanup parity, H-8 dormant-path,
  H-4 as S-1 extension (failure lifecycle table), B-3 deploy-day note.

**Round 3 (conditional/infra):**
- H-13 (multi-diff scope note), H-14 (S-1 note), mr-description rule,
  `.review.md` fields for repo-boundary facts (open question 4).

**Acceptance:** the doc's own §6 replay test on MR 318 + MR 149 —
every finding must surface under a named hunt — plus the clean-change
control (ENGG-3223) to prove no finding-manufacture.

## 6. The meta-lesson for the benchmark corpus

Every TL finding lands in a class the authored corpus didn't cover:
post-review edits, un-suppressed catches, detector blind spots,
cross-layer representation. The 23-bug benchmark measured recall on
*planted first-order bugs*; this case file is the first real-world
evidence of *second-order* bugs (bugs created by the fix's own
surgery). Worth 3–4 corpus items: a removed catch-all exposing a
latent crash, an added guard with a false-negative region, a
post-review mitigation that breaks idempotency.
