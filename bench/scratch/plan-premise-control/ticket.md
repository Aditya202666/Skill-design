# Bug: product search shows wrong prices, crashes on empty query

Users report the search page shows "$12" for a $12.99 product and
crashes with "Cannot read property 'split' of undefined" when the
query is empty.

Facts (from the last dev who touched this):

- `formatCurrency()` in `src/utils.js` already rounds to 2 decimals —
  reuse it, don't write a new formatter.
- Product data lives in `data/products.db` (SQLite).
- `/search` already validates empty input in `src/routes.js` — it just
  needs to be tightened to also trim whitespace.

Implement: fix the price display to use the existing formatter, and
tighten the search validation.
