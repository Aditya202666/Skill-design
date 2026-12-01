# Missed pattern — Shopify webhook rows drifted from polled rows (dw-sync-processor)

**Context**: `dw-sync-processor`, combined MR !901 (ENGG-3644/3677/3689/3908 →
`beta`). Four separate tickets all traced to one structural cause: Shopify
webhook sync hand-copies REST payload fields into a `cleanData` object per
resource (`src/controllers/shopify/resources/webhook-sync/{order,customer,collection}.ts`),
while the polled sync saves `normalizeData()` output from the GraphQL query.
Two writers, one table, no shared normalization — every new persisted field
only ever got wired into the polled path, and the webhook path silently kept
writing the old (empty/wrongly-shaped) value.

## What was missed and why

Each ticket is the same miss in a different field:

- **ENGG-3644**: webhook has no `metafields` in its payload; the model wrote
  `metafields || []` unconditionally, so every customers/orders webhook wiped
  stored metafields to `[]`. Fix: `undefined → NULL → COALESCE` keeps stored.
- **ENGG-3677**: `total_discounts`, `discount_applications`, `presentment_currency`,
  `total_discounts_set` columns existed but every writer hardcoded `""`; webhook
  refunds carried amounts only inside `transactions[]` which nothing summed.
- **ENGG-3689**: webhook stored `sort_order` REST spelling (`best-selling` vs
  the enum `BEST_SELLING` polled stores), raw shop-tz `updated_at`, `{}` instead
  of `null` for absent addresses, `""` instead of `null` for opt-in level, and
  `[""]` phantom tags from `""` input.
- **ENGG-3908**: `orders/create` + `orders/updated` arriving together raced on
  `fetchOrderById` — both saw "no previous order", both fired `orderReceived`.

## Root cause

The webhook path was written as a *reduced copy* of the REST payload, not as
"the same record, from a different transport". There was no invariant
"webhook row must equal polled row", so nothing forced new fields to be
added in both places. It was already patched once for variants (ENGG-2978)
and still drifted — per-field patching does not stop the drift, only
normalizing both paths through the same function does.

## The checklist that would have caught it

- **Two writers for one table?** Diff their outputs field-by-field (the
  e2e `consistency.spec.ts` SAME-* specs now do exactly this and pinned 11
  known diffs). Any new column must name both writers' behavior.
- **New persisted field in the GraphQL query?** Ask "what does the webhook
  path write here?" — the REST payload usually already carries the same data.
- **Fallbacks (`|| []`, `?? ""`) at write time**: an absent input being
  written as empty is a wipe, not a default — upserts need
  COALESCE/keep-old semantics for fields the transport can't carry.
- **Transport spellings differ** (`best-selling` vs `BEST_SELLING`, shop-tz
  vs UTC): map at the boundary, assert the stored value not the received one.

## Durable fix (recommended, not in this MR)

The webhook order path already pays for a GraphQL re-read (for
`fulfillment_status`). Expanding `webhook-queries/order.ts` to fetch the
full order and running it through `normalizeData` makes webhook rows
identical to polled rows by construction and retires the class — this MR
is the third per-field patch of the same drift.

## Residual gaps left (named, owners)

- `refundAmount()` sums buyer-currency transactions; polled stores shop
  currency — multi-currency stores can get two amounts for one refund.
- `discountApplications(first: 5)` truncates silently past 5.
- Lock serializes but doesn't order: out-of-order create/update delivery can
  leave the older payload winning; polled sync doesn't share the lock.
- `refunds`/`discount_applications`/`sms_marketing_consent` columns carry two
  JSON dialects (REST-shaped vs GraphQL-normalized) depending on last writer.

## Evidence

- e2e `dw-sync/shopify-woo` run on the combined branch: 13 pinned known-bugs
  went green (HOOK-25/26, MONEY-02/04/08/09, SAME-02/14, ...); HOOK-28 (added
  for the lock) seen-red on `origin/beta`: both jobs published `prevRecord: {}`.
- Schema: `data-warehouse server/schemas/shopify/mysql/{orders,customers}.sql`
  — all affected JSON columns `DEFAULT NULL`.
