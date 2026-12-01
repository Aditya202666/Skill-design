# postmortems INDEX — the harvest ledger

Every postmortem lands its clause-candidates here with a state —
`pending` → `shipped <ref>` / `benched <score>` / `cut <why>`.
A pending row older than a few days is itself a finding: it means
an identified fix is protecting nothing (SRE rule — untracked
action items make the postmortem write-only).

Cadence: each new postmortem ends with its candidates appended
below; each clause commit updates the row's state. Miss-shapes
rows enter `skill-design/miss-shapes.md` only from rows here —
evidence first, never coverage-vibes.

## Clause candidates

| postmortem | miss-class | candidate → owner | state |
|---|---|---|---|
| 2026-11-30 engg-3857 | removed signal's veto dropped | decompose signal directions before deleting (S-1) → coder ck8, reviewer P-2 | shipped 2026-12-01 — miss-shapes S-1 |
| 2026-11-30 engg-3857 | speculative field read | "seen emitted on THIS entity type?" (S-2) → coder ck1, reviewer S-3 | shipped 2026-12-01 — miss-shapes S-2 |
| 2026-11-30 engg-3857 | `?? 0` missing≠zero | absent-as-fact rule (S-3) → coder, reviewer A-1 | shipped 2026-12-01 — miss-shapes S-3 |
| 2026-11-30 engg-3857 | leaf semantics on composite | entity-sibling fields (S-9) → coder ck1, reviewer P-1/S-2 | shipped 2026-12-01 — miss-shapes S-9 |
| 2026-11-30 engg-3857 | test matrix = bug's failure modes only | preserved-surface fixtures → at-risk machinery (coder 5b / tester T0) | shipped 2026-12-01 — via S-3/S-8 rows + existing 5b |
| 2026-12-01 lock-review | new I/O outside error boundary | "throws → which boundary? contract changed for old callers?" (S-5) → coder ck2/9, reviewer P-3/D-3 | shipped 2026-12-01 — miss-shapes S-5 |
| 2026-12-01 lock-review | unconditional shared-resource release | conditional release (token + compare-delete) (S-6) → coder ck9, reviewer C-2 | shipped 2026-12-01 — miss-shapes S-6 |
| 2026-12-01 lock-review | `+t.amount` → `"NaN"` persisted | malformed element traced to persisted end (S-4) → coder ck4, reviewer A-1 | shipped 2026-12-01 — miss-shapes S-4 |
| 2026-12-01 lock-review | named risk filed untraced | named risk ends traced→decision (S-8) → all skills; reviewer standing rule 10 | shipped 2026-12-01 — miss-shapes S-8 + reviewer rule 10 |
| 2026-12-01 row-drift | two writers one sink drift | writer-parity method — enumerate writers, field-diff outputs (S-7) → reviewer R-1, plan-code S6, tester T2 | shipped 2026-12-01 — miss-shapes S-7 |
| 2026-12-01 row-drift | `[]`/`{}`/`""`/`null` write on absent input | keep-old/COALESCE semantics (S-10) → coder ck9, reviewer A-1 | shipped 2026-12-01 — miss-shapes S-10 (already covered by A-1 silent-wipe; row kept for the table's completeness) |
| 2026-12-01 row-drift | transport spellings (`best-selling` vs `BEST_SELLING`, tz) | map at boundary, assert stored value | covered — reviewer S-2 representation crossing; no new clause |
| — ENGG-3489 (stale since ~Nov 24) | value-variant guards | absent vs null vs `""` vs `0` each need named pass/fire case → coder | shipped 2026-12-01 — miss-shapes S-3 absorbs it |
| — ENGG-3489 (stale) | admitted-population blast radius | gate relaxation scopes to minimum the ticket needs; codebase rollout gate as default shape → coder + reviewer | **pending** — executor gate-boundary `derived:` rows cover spec-side; coder/reviewer mirror clause still unwritten |
| — ENGG-3489 (stale) | parity-witness | a claimed old-vs-new difference needs one diverging input, else it's a clearance claim not a finding → reviewer | **pending** — not in miss-shapes (verification-precision rule, not a shape) |

## Residual product gaps (tracked here so they aren't lost — NOT clause candidates)

From 2026-12-01 row-drift — product-level follow-ups in
dw-sync-processor, owned by that repo's work items, not skills:

- `refundAmount()` sums buyer-currency transactions; polled stores
  shop currency — multi-currency stores get two amounts per refund
- `discountApplications(first: 5)` truncates silently past 5
- Lock serializes but doesn't order — out-of-order create/update can
  leave the older payload winning; polled sync doesn't share the lock
- `refunds`/`discount_applications`/`sms_marketing_consent` columns
  carry two JSON dialects depending on last writer
- Durable fix recommended, not shipped: expand
  `webhook-queries/order.ts` to full order + `normalizeData`, retiring
  the drift class by construction

## Postmortem files

| file | misses | candidates landed |
|---|---|---|
| 2026-11-30-engg-3857-magento-stock-review-miss.md | 3 | 5 rows |
| 2026-12-01-lock-review-misses.md | 3 | 4 rows |
| 2026-12-01-shopify-webhook-row-drift.md | 4 tickets/1 cause | 2 rows + residual gaps section |
