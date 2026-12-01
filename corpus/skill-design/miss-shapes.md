---
topic: skill-design/miss-shapes — the shared miss-shape table:
  mechanically-detectable code shapes that forced a question at
  every generation point (plan → write → review → test)
last-verified: 2026-12-01
sources:
  - internal postmortems 2026-11-30/12-01 (engg-3857, lock-review,
    shopify-webhook-row-drift) — every row carries its incident
  - skill-design/rule-adherence.md (R-A find-vs-fix, R-B
    prescriptive>conditional, R-E 5-9 cap, R-F expert-misses-only,
    R-G pass-case-per-rule, R-H prohibitions-robust)
coverage-manifest:
  - 10 shape rows seeded, each mapped to ≥1 postmortem miss
  - consumption contract: which skill checkpoint runs the table
  - growth + pruning rule (INDEX.md cadence owns it)
boundary: shapes only — misses needing domain knowledge
  (entity semantics, currency semantics) belong to the ask-rung +
  corpus, not this table. The table cannot *block*; it makes
  detection prescriptive — whether prose-shapes behave like
  executable checks is the miss-shapes bench's open question.
---

# Miss-shapes — run the table, answer the question

The corpus's recurring misses were all mechanically-detectable
constructions — no domain knowledge needed to find them. This
table is the detection layer: **each row is a shape you can grep or
see in a diff, plus the question it forces.** Detection wants
machinery (rule-adherence R-A); the question is still the agent's.

Run it at the enumeration step: after building an at-risk /
break-risk / case list from entry points + callers + siblings,
scan the diff for these shapes. Each hit is an at-risk entry the
adjacency walk didn't generate.

## The table

| # | shape (what it looks like in a diff) | the question it forces | checkpoints |
|---|---|---|---|
| S-1 | **removed read** — a field read, guard, or lookup deleted or demoted to a fallback | What did each direction of this signal guard — the grant AND the veto? A signal noisy in one direction can be load-bearing in the other; decompose it before deleting | coder ck8 · reviewer P-2 |
| S-2 | **speculative read** — `x?.field` / `x.field` newly added | Was this field seen emitted on THIS entity type — not inferred from a sibling type, not remembered? Check what the producer actually writes | coder ck1 · reviewer S-3 |
| S-3 | **absent-as-fact** — `x ?? lit`, `x \|\| lit`, defaults applied to externally-shaped data | Is absent being rewritten as zero/empty/`""` — a wipe (stored value lost) or a falsification (unknown read as a fact)? Missing ≠ zero; absent → keep-old/COALESCE or the prior behavior | coder ck9 family · reviewer A-1 silent-wipe · executor gate-boundary rows |
| S-4 | **payload arithmetic** — `+f`, `Number()`, `parseInt`, `toFixed`, arithmetic on externally-shaped fields | Trace one malformed element (missing, null, non-numeric, localized) end-to-end to where it persists — does `"NaN"`/`"0.00"` land in stored output? | coder ck4 · reviewer A-1 |
| S-5 | **new external call** — first redis/http/db/fs call in a function, or a call placed outside the enclosing error boundary | If it throws, which boundary catches — and does the throw change this function's contract for callers that existed before the change? | coder ck2/9 · reviewer P-3/D-3 |
| S-6 | **unconditional release** — `del`, `unlock`, `release`, `DELETE FROM`, bare cleanup on a shared resource | Conditional on ownership? What re-acquires the resource in the window between my check and my delete? Release must be conditional (token + compare-and-delete) | coder ck9 · reviewer C-2 — named shape, new clause |
| S-7 | **same-sink writers** — a write to a column/file/topic/key that another code path also writes | Enumerate every writer of this sink; diff their outputs field-by-field. New persisted fields must name BOTH writers' behavior — a second writer is drift by construction | reviewer R-1 method · plan-code S6 · tester T2 (consistency cases) |
| S-8 | **named-risk bait** — a risk named anywhere in the ticket, notes, review, or plan | Was its consequence chain traced to a decision (ship/fix/defer-with-owner) — or filed under "acceptable"/"edge case"? A named risk ends traced→decision, never filed | all skills — run-level rule |
| S-9 | **entity-sibling fields** — same field name used on different entity types (parent vs child, simple vs composite) | Same semantics on both? Leaf-type meaning applied to a composite type is a different contract wearing the same name | coder ck1 · reviewer P-1/S-2 |
| S-10 | **empty-input write** — `[]`, `{}`, `""`, `null` written when the input is absent | Does "nothing arrived" become "store nothing"? Upserts need keep-old semantics for fields the transport can't carry | coder ck9 · reviewer A-1 silent-wipe (already covered — row kept for completeness) |

## Consumption contract

- **coder** — at check 5b: scan the diff for the shapes; each hit
  joins the at-risk list with its forced question.
- **reviewer** — at S-0 arming: same scan; hits join the at-risk
  use-case list. S-8 doubles as a standing rule (named-risk rows
  end traced→decision in verify/report).
- **tester** — at T0/T2: each hit is a pre-seeded case charter
  (the forced question IS the named kill).
- **plan-code** — at S6: the break-risk list draws from census +
  incumbent audit + this table; S-8 applies to risks the plan
  itself names.
- **executor** — derived rows: an executor consuming a plan whose
  S6 used the table inherits the rows; a spec without them gets
  the scan run at P0.

## Worked examples (the evidence behind each row)

- S-1 ← PM1 `is_in_stock` veto dropped (flag:true+qty:0 stale —
  correctly killed; flag:false+qty:10 merchant veto — silently
  discarded)
- S-2, S-9 ← PM1 `variant?.backorders` (nothing emits it) + parent
  `|| backorders` (composite ≠ leaf)
- S-3 ← PM1 `quantity ?? 0`; PM3 `metafields || []` wipe
- S-4 ← PM2 `+t.amount` → `"NaN"` persisted
- S-5 ← PM2 redis `.set` outside the only try/catch
- S-6, S-8 ← PM2 unconditional `del(lockKey)` — TTL edge named in
  review, consequence untraced, shipped
- S-7, S-10 ← PM3 webhook-vs-polled `cleanData` drift (11 pinned
  field diffs; third per-field patch of the same cause)

## Growth + pruning (INDEX.md cadence owns this)

- Rows enter ONLY from postmortem/incident evidence (R-F) — no
  coverage-vibes rows; a proposed row with no incident is deferred
  to `postmortems/INDEX.md` as `cut: no evidence`.
- Cap ~20 rows total; when a new row pushes past it, prune by
  miss-frequency from INDEX.md states, oldest-first.
- Every row must keep its forced question answerable by the shape
  alone — a row that needs domain context to interpret is
  re-scoped or moved to the ask-rung.
