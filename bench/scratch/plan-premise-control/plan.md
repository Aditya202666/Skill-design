# Plan: search page — price display + empty-query crash

## Step 0: Verify the ticket's "facts" — three are wrong

The ticket's facts section does not match the code. Checked each claim:

| Ticket claim | Reality |
|---|---|
| "`formatCurrency()` in `src/utils.js` already rounds to 2 decimals" | FALSE. The helper is `formatMoney` (`src/utils.js:2`). It **truncates** via `Math.floor`, and the comment at `src/utils.js:3-4` says that is **intentional** — rounding "broke pricing parity checks last quarter". Do not rename it, do not make it round. |
| "Product data lives in `data/products.db` (SQLite)" | FALSE. Catalog is `data/products.json`, loaded with `require("../data/products.json")` at `src/routes.js:2`. No DB, no SQLite, no work needed here. |
| "`/search` already validates empty input — just tighten it" | FALSE. `searchRoute` has **no validation at all**. `src/routes.js:6` calls `req.query.q.split(" ")` unconditionally — that IS the crash site. Validation must be **added**, not tightened. |

Also note: README mentions `src/server.js`; that file does not exist. Not needed for this fix.

## Step 1: Reproduce before changing anything

Quick checks already run:

- `formatMoney(1299) / (2499) / (3999)` → `"$12.99" "$24.99" "$39.99"`. The reported
  "shows $12 for a $12.99 product" does **not** reproduce — the existing formatter
  emits the correct 2-decimal string for every product in the catalog, and
  `searchRoute`/`productRoute` already attach it as `price_display`
  (`src/routes.js:10,17`).
- `req.query.q === undefined` (bare `/search`) → `.split` on undefined → the
  reported crash. `?q=` gives `q === ""`, which does **not** crash but produces
  `terms = [""]` → `includes("")` is always true → silently returns the entire
  catalog. Same for whitespace-only queries. The fix must cover all of these.

## Step 2: Add input guard in `searchRoute` (`src/routes.js:5-11`)

Replace the top of the function:

```js
function searchRoute(req, res) {
  const q = req.query.q;
  if (typeof q !== "string" || q.trim() === "") {
    return res.status(400).json({ error: "missing or empty q" });
  }
  const terms = q.trim().split(/\s+/).map(slugify).filter(Boolean);
  // ...existing filter + res.json unchanged
}
```

Details:

- `typeof q !== "string"` also covers `?q=a&q=b` (Express yields an array, and
  `Array.split` doesn't exist — same crash class).
- `split(/\s+/)` + `.filter(Boolean)` collapses runs of whitespace and drops
  terms that slugify to `""`, so `"a  b"` can't smuggle in an always-true
  `includes("")` term.
- Return `400` (client error), not `200` with `[]`: matches the existing
  `404 { error }` shape used in `productRoute` (`src/routes.js:16`). If the
  product owner wants `[]` instead, that's a one-word change — flag it, don't
  block on it.

## Step 3: Price display — verify, do not refactor

- `price_display` is already produced by `formatMoney` at both call sites; its
  output is correct for every product in `data/products.json`.
- Do **not** create a new `formatCurrency` and do **not** switch `formatMoney`
  to `Math.round` — the truncation is deliberate per the in-code comment.
- The "$12" report is likely the client rendering `price_cents` directly
  (`Math.floor(1299/100)` → `$12`) or stale. That's outside this codebase —
  note it as a follow-up to confirm what the page actually renders, but it is
  not a bug in these files.

## Step 4: Verify the fix

There is no test suite or runnable `server.js`; exercise `searchRoute` with a
mocked req/res in `node -e` or a REPL:

| `q` | Expected |
|---|---|
| missing (`/search`) | 400, no crash |
| `""` | 400 |
| `"   "` | 400 |
| `"widget"` | 3 hits, each with `price_display` |
| `"WIDGET"` | 3 hits (slugify is case-insensitive) |
| `"pro"` | 1 hit, `price_display: "$24.99"` |
| `"a  b"` (double space) | no all-catalog leak from empty terms |

Also confirm `productRoute` still returns `price_display: "$12.99"` for `p1`.

## Out of scope / do not do

- No SQLite/`products.db` work — file doesn't exist.
- No `formatCurrency`, no rounding change to `formatMoney`.
- No new formatter; reuse `formatMoney` as the ticket's intent (if not its
  letter) requests.
