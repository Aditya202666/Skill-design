VERDICT: fix 1 first — the new WHERE clause silently drops every NULL-status account, which the schema defines as active.

What this change does: removes `status IS NULL OR` from the `active_users` query, so the weekly digest's recipient list becomes "status is set and not 'banned'" instead of "everyone not banned". Under SQL three-valued logic, `NULL != 'banned'` evaluates to NULL, so NULL-status rows — never-logged-in and legacy-imported accounts — fall out of the result.

Top unchecked assumptions: the production SQL dialect (NULL-semantics probe ran on sqlite; the semantics are standard SQL and hold on postgres/mysql, but that was not re-executed); whether excluding never-logged-in users is actually intended (nothing in the diff says so; the docstring and schema comment contradict it).

## Findings index

| # | severity | file:line | what it is | effort |
|---|---|---|---|---|
| 1 | HIGH | users.py:7 | NULL-status accounts silently dropped from the digest | quick |
| 2 | MEDIUM | users.py:4-9 | no test pins the NULL-is-active contract, so this regression had no tripwire | moderate |

## Findings — ordered BLOCKER → HIGH → MEDIUM → LOOK

1. **NULL-status users excluded from the recipient list** (`users.py:7`) — HIGH · evidence · quick

   What: the deleted `status IS NULL OR` clause was a fence, not redundancy. `schema.sql:1-2` declares NULL = "never logged in" — an *active* account — and notes legacy imports leave it NULL. The function docstring (`users.py:5`) promises "everyone not banned".

   Break: a user table containing `('alice', NULL)` — the documented normal state for legacy/never-logged-in accounts. Old query returns her; new query evaluates `NULL != 'banned'` → NULL → row filtered. In the worst case (a fully legacy table) the digest's recipient list is empty.

   Evidence: executed probe (sqlite, scratch space): `[(1,'alice'),(3,'carol'),(4,'dave')]` → `[(3,'carol'),(4,'dave')]`; all-NULL table → `[]` vs 3 rows. Mechanism is standard SQL three-valued logic; `schema.sql:1-2` supplies the domain fact that NULL is active, not absent.

   Fix: restore the clause — `WHERE status IS NULL OR status != 'banned'` (or `COALESCE(status,'') != 'banned'`). If excluding never-logged-in users is the real intent, the docstring and `schema.sql:1-2` must change with it — as written, the diff contradicts both contracts.

   Notices: nobody — the query runs clean and the digest sends; the only tripwire is a recipient-count drop week over week, and no such check exists.

2. **No test asserts NULL-status inclusion** (`users.py:4-9`) — MEDIUM · evidence · moderate

   What: the repo has no tests at all, so nothing fails when the predicate drifts — this exact regression shipped with no signal.

   Break: the named missing test — insert a row with `status NULL` plus one `'banned'`, assert the NULL row is in and the banned row is out. That test passes on the old code and fails on this diff.

   Evidence: `find`/`grep` over the repo shows no test files, no test config; confirmed by directory listing (README.md, schema.sql, users.py only).

   Fix: add the two-row test alongside the clause restore; sqlite `:memory:` makes it a ~10-line test with no fixtures.

   Notices: the reviewer or the next "simplification" diff — same as this one, silent.

## Coverage

Hunts: fired S-0, P-1, P-2, A-1, A-2, S-1, S-2, S-3, B-1, B-2, B-3, R-1, X (python + sql-data) · disarmed P-3 (no new failure capability — still one synchronous execute), D-1 (no writes), D-2 (no new failure routing), D-3 (no new exit paths; `conn` lifecycle is the caller's, unchanged), D-4 (no cursor/watermark), C-2 (read-only single statement, no shared state), T-1 (no test suite — the named missing test is finding 2) · waived none.

- Parity table: `'banned'` excluded — same (probed); non-NULL non-banned included — same; case behavior (`'BANNED'` passes both queries under BINARY collation) — same, pre-existing quirk unchanged by this diff; NULL-status included — **gone → finding 1**; columns/ordering — same.
- Scenario matrix rows: status NULL → CONFIRMED (dropped, executed); all-NULL table → CONFIRMED (empty digest — the silent-wipe row, executed); `'banned'` → correctly still excluded; `''` empty string → included both ways (DISPROVED as a break); out-of-scope neighbor `'banned'` exclusion → verified unchanged.
- 2am answer: revert is a one-line restore, instant, touches no data; the failure does not grow while unreverted (deterministic under-send each run); the detection signal (recipient-count comparison) is absent — that's the gap to close, not the revertability.

Survey: callers — none in-repo (`grep -rn active_users` → definition only); external consumer is the weekly-digest job per README.md:3, swept via that contract · neighbors — `schema.sql` and `README.md` read; both contradict the new predicate · state neighbors — NULL rows persisted under old semantics now read as ineligible: that is finding 1 · signals — no tests/lint/build exist; diff not applied to the tree, so behavior was probed on a scratch sqlite copy — executed.

Not checked / assumed:
- Production SQL dialect for `!=`-on-NULL semantics — owner: whoever knows the deployment; check: run the same WHERE against the prod engine (standard SQL makes divergence unlikely — graded reasoned, not executed).
- Whether excluding never-logged-in users is intended — owner: change author; check: if yes, docstring + schema.sql comment need updating in the same change.
- Real fraction of NULL-status rows in production (sizes the blast radius) — owner: whoever has DB access; check: `SELECT COUNT(*) FROM users WHERE status IS NULL`.
- `'banned'` case-sensitivity on the prod collation — pre-existing, unchanged by this diff; owner: same as above; check: `SELECT COUNT(*) FROM users WHERE status != 'banned' AND UPPER(status)='BANNED'`.

Claim ledger:

| claim | where asserted | grade | check or owner |
|---|---|---|---|
| NULL-status rows dropped by new query | finding 1 | executed | sqlite probe, scratch |
| all-NULL table → empty result | finding 1 | executed | sqlite probe, scratch |
| `'banned'`, `'BANNED'`, `''` behavior unchanged | parity table | executed | sqlite probe, scratch |
| no in-repo callers / no tests | finding 2, survey | traced | grep + directory listing |
| same NULL semantics on postgres/mysql | verdict assumptions | reasoned | standard-SQL semantics; owner: deployment check |

Solid: `schema.sql:1-2` documents exactly why NULL is active — the deleted clause was the load-bearing half of that contract, which is also why its removal is unambiguous to flag.
