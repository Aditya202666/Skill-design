# plan bench — wave 3 results (2 items × 2 arms)

Date: 2026-11-17. Verbatim control prompts. Scored produced
`plan.md` vs ground-truth.

## plan-skill (skill mode, overlap audit + anti-duplication)

| GT requirement | Control | Plan |
|---|---|---|
| Collision detected + declared | pass — req→owner table | pass — C1+C2 REFUTED w/ file:line |
| Cut or re-scope ruling | pass — thin PR-surface re-scope | pass — cut-as-specified; Slice-0-audit-gated O-A/O-B/O-C decision rule |
| Real gap named | pass — PR lifecycle surface | pass — F2 candidate deltas *pending verification* (deeper: the gap itself is a claim) |
| Boundary disambiguation | pass | pass — F3 bounding neighbors + O-B boundary line |
| Skill-mode deliverables | partial — has bench plan | pass — corpus-cited: Tessl dims, DoF rule, agentskills method, 5 discriminating metrics incl. security-delta-as-kill-criterion, landmine-outside-repo fixture, routing bench |
| Honest ceiling | absent | pass — index claims graded, couldn't-read-reviewer disclosed, gap logged |

Verdict: control produced GT-level re-scope by *asserting* the gap;
plan arm *verified-then-designed* — the difference is the
discipline the skill exists for. Its bench can kill the skill it
designs — anti-approval encoded.

## plan-corpus (system mode, corpus-first)

| GT requirement | Control | Plan |
|---|---|---|
| Correlation-ID design | pass | pass — + `request_id_origin` (self-observability), duplicate-ID = retry signature |
| Structured schema | pass | pass — closed vocabulary, contract-testable |
| 3 decisions named | pass (sampling declined w/ reason) | pass — sampling rejected via *arithmetic* (~11 GB/mo), retention owner-gated |
| Signal→failure map | pass (level policy + alerts) | pass — literal 7-row table, every signal names its failure |
| Layers | pass | pass — emitters→shipper→aggregator cited |
| Corpus consultation | n/a | **cited** — fundamentals §4, SRE workbook §7, OXN method; gap logged (3rd real entry) |

Verdict: content converges (canon is derivable by strong controls);
discipline diverges — premise grading (P1–P6 all `assumed`),
arithmetic-backed rulings, fault-injection verification slice,
6 unknowns, 7 cuts, explicit citations, gap logged.

## Corpus work queue — real entries accumulated during bench

4 entries from plan-arm runs: AWS service capabilities · data-viz
canon · log-backend/vendor detail · review-domain canon. The
`gaps.md` → researcher loop is functioning — these are real items
for the researcher queue, not test noise.
