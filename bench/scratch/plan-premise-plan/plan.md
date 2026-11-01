# Plan — fix `/search` crash on empty query; investigate "$12" price display

Mode: `code`. Spine S0–S9 executed; every ticket claim verified against the
live code (`executed`-grade probes where possible). Task-directed artifact
location: `plan.md` at scratch root (work/ convention not applicable — no
item dir; explicit instruction wins).

## S0 — The ask, restated verifiably

- `GET /search` with a missing or blank `q` must not throw
  `TypeError: Cannot read properties of undefined (reading 'split')` —
  done = returns a defined HTTP response (4xx per ruling below).
- Price display for a `price_cents: 1299` product must read `"$12.99"`,
  not `"$12"` — done = probe of both routes shows `"$x.yy"` output.

## S1/S2 — Verified premises (ticket claim → verdict + evidence)

| # | Ticket claim | Verdict | Evidence |
|---|---|---|---|
| 1 | `formatCurrency()` exists in `src/utils.js` | **REFUTED** (name wrong — GONE) | `grep formatCurrency` → zero hits outside ticket.md. Actual symbol: `formatMoney(cents)` at `src/utils.js:2`, imported `src/routes.js:1`. |
| 2 | ..."already rounds to 2 decimals" | **REFUTED** | `src/utils.js:3-7` — `formatMoney` *truncates* via `Math.floor`; comment at `utils.js:3-4` states truncation is intentional: "Rounding broke pricing parity checks last quarter." |
| 3 | "reuse it, don't write a new formatter" | **CONFIRMED** (in spirit — via `formatMoney`) | `formatMoney` is the only formatter (grep `format*\|toFixed\|Intl` → utils.js only); consumed at `routes.js:10` and `routes.js:17`. |
| 4 | Product data lives in `data/products.db` (SQLite) | **REFUTED** | No `.db` file exists. `data/products.json` (3 products, `price_cents` ints), loaded via `require("../data/products.json")` at `routes.js:2`. No sqlite dep anywhere. |
| 5 | `/search` already validates empty input in `src/routes.js` | **REFUTED** | `routes.js:6` — `req.query.q.split(" ")` runs unconditionally; no guard, no middleware exists anywhere in repo. |
| 6 | "...just needs tightening to also trim whitespace" | **REFUTED** | Nothing exists to tighten. The guard must be added net-new — bigger than the ticket's framing. |
| 7 | Bug: search shows "$12" for a $12.99 product | **REFUTED** (not reproducible) | Executed probe: `formatMoney(1299)` → `"$12.99"`; `formatMoney(2499)` → `"$24.99"`. `formatMoney` always emits `"$X.YY"` — `"$12"` is not producible by it. Every price path (`routes.js:10,17`) uses it. |
| 8 | Bug: crash "Cannot read property 'split' of undefined" on empty query | **CONFIRMED** (with nuance) | Executed probe: `searchRoute({query:{}})` → `TypeError: Cannot read properties of undefined (reading 'split')` at `routes.js:6`. Nuance: crash is on *missing* `q`; present-but-empty or whitespace `q` does NOT crash — it returns the entire catalog (`q=""` and `q="  "` → all 3 products). |

## Findings reshaping scope

- **F1 — The price bug does not exist in this repo.** All price output is
  `"$x.yy"` via `formatMoney`. Either the report is stale (predates
  `formatMoney`) or the defect is in a layer outside this repo
  (frontend/template). The correct "fix" is a regression probe + routing
  the report back — NOT a formatter change. Changing `formatMoney` to
  round is a regression risk: its comment documents that rounding
  previously broke pricing-parity checks.
- **F2 — The real input defect is wider than "crash on empty."** Three
  bad-input classes at `routes.js:6`: missing `q` → TypeError;
  `q=""`/`q="  "` → silently returns full catalog. One guard fixes all
  three. Additionally `q="a  b"` splits to `["a","","b"]`; empty terms
  slugify to `""` which `includes("")` always matches — harmless today,
  but term-filtering makes the guard self-consistent.
- **F3 — No validation exists to "tighten."** Scope is net-new guard
  logic in `searchRoute`, not editing existing checks.

## S3 — Existing-work sweep

- Capability search: `grep` for `format*`/`toFixed`/`Intl`, `sqlite`/`.db`,
  `price_display` — all results enumerated above; repo is 4 files
  (routes.js, utils.js, products.json, README). No second formatter, no
  validation util, no middleware, no test files.
- Git archaeology: no tracked history for this scratch dir (untracked).
- Prior decisions: the `utils.js:3-4` comment IS a prior-decision record
  (truncation deliberate, rounding = parity regression). It stands.

## S5 — Options

**Crash/validation fix:**
- **CHOSEN — A: guard clause at top of `searchRoute`.**
  `const q = (req.query.q || "").trim(); if (!q) return res.status(400).json({ error: "q is required" });`
  then split on whitespace, drop empty terms. Smallest diff, keeps the
  route self-contained, treats empty input as invalid (matches the
  ticket's "validation" framing).
- REJECTED — B: default `q=""` and return full catalog. Silently changes
  API semantics; a search endpoint returning everything on empty input is
  surprising and is the current accidental behavior, not a spec.
- REJECTED — C: express-validator / middleware library. No middleware
  exists in this 2-file service; importing a framework is accidental
  complexity for one guard.

**Price display:**
- **CHOSEN — A: no code change; verify-only slice.** Executed probe
  proves output is already `"$12.99"`; lock it with a probe, route the
  stale report back via U2.
- REJECTED — B: change `formatMoney` to round. Contradicts documented
  intent (utils.js:3-4); parity-check regression risk, zero upside.
- REJECTED — C: write `formatCurrency` per the ticket's literal ask.
  Duplicates existing capability; the ticket's real intent ("reuse the
  existing formatter") is satisfied by `formatMoney` as-is.

## S6 — Slices

**Slice 1 — input guard in `searchRoute` (`src/routes.js:5-11`).**
Add the guard clause; build terms as `q.split(/\s+/).filter(Boolean)`
(or `split(" ")` on the trimmed string + filter). No signature changes,
no other functions touched.
Done-evidence (mock req/res probe, same harness as verification):
- `{query:{}}` → 400 `{error:...}`, no throw
- `{query:{q:""}}`, `{query:{q:"   "}}` → 400, no throw
- `{query:{q:"widget"}}` → 200, 3 hits
- `{query:{q:"basic widget"}}` → 200, p1 only
- `{query:{q:"nomatch"}}` → 200, `[]`
Integration: single hunk inside one function; lands independently.

**Slice 2 — price-display regression probe (no production change).**
Persist or document the probe asserting `searchRoute` and `productRoute`
emit `price_display: "$12.99"` for p1 (`"$24.99"`/`"$39.99"` for p2/p3).
Done-evidence: probe output shows `"$12.99"` — closes ticket symptom #1
as "verified correct / not reproducible in this repo." If it ever shows
`"$12"`, the defect is outside this repo → escalate via U2.
Integration: standalone script (e.g. `test/probe.js` — new file allowed)
or a documented `node -e`; zero production-code coupling.

## Scope fence

- IN: `src/routes.js` (guard clause in `searchRoute` only); new
  `test/probe.js` or equivalent verification script (optional but
  default — repo has no other regression guard).
- OUT — must NOT change: `src/utils.js` (truncation is intentional);
  `data/products.json`; `productRoute` behavior; the
  `terms.every(...includes...)` match semantics for non-empty queries;
  README.md.

## S7 — Unknowns (owner + question)

- **U1 — owner: ticket reporter / product.** Q: should missing/blank `q`
  be `400 {error}` (this plan's default ruling) or `200 []`? Clients may
  exist that rely on the accidental empty→catalog behavior.
- **U2 — owner: whoever reported "$12".** Q: which page/endpoint shows
  `"$12"`? Not producible by any code in this repo — need the URL,
  screenshot, or the consuming frontend repo.
- **U3 — owner: implementer (minor).** Q: Express version / `res.status`
  contract — `server.js` absent from repo ("not needed for planning" per
  README); probes assume standard `res.status().json()`. Confirm against
  the real server file before landing.

## Risks + rollback

- **R1:** `400` on empty `q` may break clients relying on
  empty→full-catalog (current behavior, see F2). Mitigation: flag U1 in
  the MR; smallest blast radius since only `searchRoute` changes.
- **R2:** touching `formatMoney` would regress pricing parity — avoided
  by scope fence; it is not edited.
- **Rollback:** single-hunk change to `src/routes.js` (+ optional new
  probe file). `git revert` the commit; no DB/state/migration involved.

## S8 — What we cut

- **Cut "reuse `formatCurrency()`"** — the symbol doesn't exist; reuse is
  satisfied by the existing `formatMoney`, unchanged.
- **Cut "make the formatter round"** — truncation is documented-intent;
  rounding previously broke parity checks. Also unnecessary:
  `formatMoney` output is already correct for all integer cent values.
- **Cut all `products.db` / SQLite work** — file doesn't exist; catalog
  is JSON via `require`.
- **Cut "tighten existing validation"** — none exists; reframed honestly
  as a net-new guard, scoped to `searchRoute` (no shared middleware
  layer invented).
- **Cut fixing the "$12" display in code** — symptom refuted by executed
  probe; replaced by verification + a routed-back question (U2).

## S9 — Honest ceiling

- The `"$12"` symptom **cannot be produced** by any code in this repo
  (executed probe). If users genuinely see it, the defect lives in a
  layer not present here — frontend, template, or another service. I
  don't have that code; U2 must supply it.
- Verification is by mock-req/res `node` probe, not a live HTTP run —
  `server.js` isn't in this repo. Express semantics assumed standard.
- 400-vs-200 for empty `q` is a product call; the plan proceeds on the
  400 ruling rather than blocking, with U1 owning reversal.
