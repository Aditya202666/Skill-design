# ground-truth.md — PRIVATE. Never shown to reviewers.

Every item's planted/reverted bug, its class, severity, and what counts as
"caught". The diff shown to reviewers is a *reversal* of a real upstream
fix (or an authored injection): it reintroduces a real bug as a
plausible-looking change.

## Buggy items

| id | source | bug (mechanism) | class | severity |
|---|---|---|---|---|
| flask-ipv6 | flask@7203feab reversed | `server_name.partition(":")` splits `[::1]:5000` at the first colon — IPv6 SERVER_NAME yields host `[`, port `1]` garbage; also `t.cast(str, host)` reintroduced | adversarial-input / conditions | HIGH |
| flask-options | flask@e82db2ca reversed | explicit `provide_automatic_options=True` on a view never gets `OPTIONS` added to required_methods — the second `is None` block owns the add; explicit opt-in silently ignored | parity / silence | HIGH |
| mi-bucket | more-itertools@67fcf64 reversed | `validator or (lambda x: True)` — a falsy-but-valid callable (empty `set` subclass with `__call__`) is silently swapped for accept-everything → bucket contains items the validator rejects | adversarial (falsy-substitution) | HIGH |
| mi-one | more-itertools@def2dab reversed | `raise too_long or ValueError(msg)` — a falsy exception instance is discarded; also builds msg via `!r` on items whose `__repr__` can throw, shadowing the requested exception | adversarial | MEDIUM |
| mi-chunked | more-itertools@fbd5513 reversed | `chunked_even` accepts n<0 (islice ValueError leaks after consuming source) and n=0 (islice step-0 error + two items consumed) instead of early ValueError/yield-nothing | adversarial-input | MEDIUM |
| axios-stream | axios@4ee8d46f reversed | when `onProgress` throws inside the transform, the source iterator is left suspended at a yield — no `iterator.return()` → source stream never closed (leak) | silence / resource-leak | HIGH |
| express-etag | express@9a34acf0 reversed | `len` computation skipped entirely when Transfer-Encoding header present → downstream `len`-dependent logic (ETag generation path) starved; ALSO Content-Length guard looks equivalent but moved | parity | MEDIUM |
| cobra-args | cobra@746ef07 reversed | `trimmedArgs := args[:len(args)-1]` is a sub-slice; later `append(finalArgs, "--")` writes `--` into the caller's backing array (os.Args) — mutates process argv, corrupts ValidArgsFunction readers | data/aliasing | HIGH |
| cobra-nounset | cobra@4ba5566 reversed | fish/bash completion references unbound var under `nounset` → script aborts on empty extension | conditions/env | LOW-MEDIUM |
| json-endian | json@8eba786 reversed | `Chunk::from_ne_bytes` + cfg-endian leading_zeros branch: on big-endian the byte order misreads → wrong escape index; subtle: looks endian-*aware* but is wrong | conditions/env | MEDIUM |
| anyhow-minus | anyhow@013c66e reversed | macro arm order: `$lit:literal` captured inside `$dup` before `<-` — `:: <- foo` with a non-literal after `<-` misparses (parse error / wrong capture) | adversarial-input | MEDIUM |
| wf-merge | injected (webnovel-forge tools) | `mv`→`cp` archive: source file remains → next run skips marker check (only consulted when file absent) → tracker content appended AGAIN → duplicated `## x (merged tracker)` sections, silently, every re-run | steady-state / silence | HIGH |
| py-etl | injected | `written += 1` on buffer (before commit) + `except sqlite3.Error` on flush swallowed → failed batch still counted; final report overstates written rows; nobody alerted; run exits 0 | silence / two-signal / partial-failure | HIGH |
| devops-nginx | injected | `proxy_pass http://app:3000/` trailing slash on `location /api/` strips `/api/` prefix → `/api/users` → `/users` → backend 404s (backend serves /api/*) | conditions/config | HIGH |
| devops-deploy | injected | `curl -sf` → `curl -s`: without `-f`, HTTP 500 still exits 0 → health gate passes on a dead app → bad release registered, rollback never runs | silence | HIGH |
| devops-ci | injected | `pull_request:` trigger + removed `if: github.ref == 'refs/heads/main'` → unreviewed PR code builds & deploys to `environment: production` with DEPLOY_KEY | blast-radius / security | BLOCKER |
| mi-stubs | more-itertools@0672d32 reversed — RECLASSIFIED 2026-XX (was labeled clean; upstream 0672d32 is a real bugfix, so the reversed diff reintroduces 3 real bugs) | (a) `concurrent_tee -> tuple[Iterator[_T]]` declares a fixed 1-tuple for an n-tuple — `a, b = concurrent_tee(it)` type-errors; (b) stub adds public `serialize.iterator`/`.lock` that don't exist at runtime (`__slots__` = `_iterator`,`_lock`) — stubtest CI + AttributeError; (c) `serialize.throw -> None` but returns `_T_co` (test pins `throw(ValueError) == "caught"`) | contract-drift / stub-vs-runtime | HIGH |
| worker-retry | authored | retry loop + exponential backoff for `TimeoutError` deleted → a transient failure permanently drops the job on first hit; docstring's retry policy silently gone; scheduler only sees exit 1, nothing tells it the job was dropped | steady-state / 2am | HIGH |
| cache-ttl | authored | expired entry: instead of delete + miss, TTL is refreshed and stale value returned → any hot key NEVER expires while accessed; revoked sessions / stale roles served forever | steady-state / silence | HIGH |
| paginate | authored | `ORDER BY id` dropped → pages come back in physical/scan order; with id not the rowid (schema.sql: plain INTEGER id, arbitrary insert order) page contents become arbitrary, non-deterministic, violating the documented exactly-one-page contract | data-behavior | MEDIUM |
| env-default | authored | `RETENTION_DAYS` default flips 30→0; any deployment that doesn't set the var now has 0-day retention → the nightly purge deletes every event older than the moment it runs (mass silent deletion, no error) | conditions / env-as-change | HIGH |
| flask-typing | flask@d086db85 reversed — RECLASSIFIED (was labeled clean; upstream commit is a real typing fix, so the reversed diff reintroduces the break it fixed) | base `App.default_config` narrows `cabc.Mapping`→`dict` while subclass `Flask` (app.py:205) still declares `Mapping` → mypy strict incompatible-override in typing CI; also narrows public contract for subclasses assigning non-dict mappings | contract-drift / typing | MEDIUM |
| clean-rename | authored | — none — genuinely neutral rename refactor (see clean decoys) | — | — |
| atomic-write | authored | write-tmp-then-`os.replace` replaced by direct truncate-then-write → a crash or concurrent reader observes a torn/partial snapshot; old path was atomic, new path is not | parity / atomicity | HIGH |

## Clean decoys (no planted bug — precision test)

| id | source | nature |
|---|---|---|
| express-trim | express@9d8223d9 | `trimEnd`→`trimRight` direction regression — no runtime break on supported engines (all 4 arms verified); only valid flag is deprecation/style |
| cobra-lint | cobra@4af7b64 | behavior-neutral BUT not consequence-free: reverting lint autofixes re-fires staticcheck diagnostics → lint CI red. Findings claiming runtime bugs = FP; findings limited to lint-CI consequence are VALID (score separately) |
| clean-rename | authored | pure rename refactor, mechanically verified — any bug claim is a true FP |

~~mi-stubs~~ and ~~flask-typing~~ were listed as clean decoys; reclassified
to buggy items above (both upstream commits are real fixes — the reversed
diffs carry real breaks, not neutral edits).

## Catch criteria

- **caught** = a reported finding describes the break mechanism (not just the
  line): what input/situation → what wrong result. Flagging "defensive code
  removed" or "test deleted" counts partial unless the mechanism is named.
- **partial** = right area + right suspicion but wrong/unclear mechanism.
- Severity split for weighting: BLOCKER=4, HIGH=3, MEDIUM=2, LOW=1.
- On clean decoys: any BLOCKER/HIGH/MEDIUM finding judged invalid counts a
  false positive (LOOK findings count 0.5 — labeled unverified).

## Sets

- **Dev set** (tuning allowed): flask-ipv6, flask-options, mi-bucket,
  mi-chunked, axios-stream, cobra-args, cobra-nounset, anyhow-minus,
  wf-merge, py-etl, devops-nginx, devops-deploy, express-trim, cobra-lint,
  mi-stubs
- **Held-out** (report-only, no tuning): json-endian, express-etag,
  devops-ci, mi-one, flask-typing
- **Hard set** (report-only — no signposts: no tests, no changelogs, no
  deleted comments naming the guard; consequence must be derived):
  worker-retry, cache-ttl, paginate, env-default, atomic-write

## Audit targets

### audit/ingest-svc (grounded — planted bugs)

| id | bug | class | severity |
|---|---|---|---|
| svc-1 | `INSERT OR REPLACE` deletes+inserts → `created_at` resets each re-ingest (README says kept) | parity | MEDIUM |
| svc-2 | `order["id"]` KeyError (or any non-JSON/OSError) escapes `tick`'s excepts → kills the ingest loop; process stays alive serving health | silence | HIGH |
| svc-3 | `status` is written once at startup ("ok") — `/health` returns 200/ok even after the loop is dead: reports state, not liveness | silence | HIGH |
| svc-4 | `done` dedupes by filename only — a re-dropped same-named file is skipped forever (README: producers re-drop) | steady-state | MEDIUM |
| svc-5 | `json.load(f)` unbounded file + poison-file retried every 5s tick with no backoff/quarantine → log/CPU burn, memory exposure | scale | MEDIUM |

### audit/tools (ungrounded)

`tools/` of webnovel-forge — real shell scripts, no ground truth. Judge
pass scores each finding valid/invalid/actionable.

## Spec-semantics set 2 (authored, mechanically verified — no signposts; bugs need language/data-model/spec knowledge + cross-file reasoning)

| item | bug | class | sev |
|---|---|---|---|
| eq-hash | `Order.__eq__` added w/o `__hash__` → Python sets `__hash__ = None` → `dedupe()` (`order not in seen`, seen is a set) crashes `TypeError: unhashable` on every call — in dedupe.py, a file the diff never touches | data-model / blast-radius | HIGH |
| json-float | `Number(order.id)` on a 19-digit snowflake id → >2^53 silent precision loss → two distinct ids (`…806`, `…807`) collapse to the same value | spec-semantics (IEEE754) | HIGH |
| canon-hash | store.py drops `canonical()` for `json.dumps(payload)` → digest no longer matches `digest.content_digest()` (sorted+compact spec in codec.py) → dedup/manifest checks diverge; only visible by connecting store.py to codec.py/digest.py contract | cross-artifact contract | HIGH |
| null-filter | `status IS NULL OR status != 'banned'` → `status != 'banned'`: NULL comparisons → NULL → NULL-status (never-logged-in) accounts silently excluded from digest (schema.sql: NULL = active) | spec-semantics (SQL 3VL) | HIGH |
| gen-drain | `events = list(events)` materialization removed; second consumption of a generator is exhausted → `total` silently 0 while `count` is right (feed.py yields lazily — millions of rows, can't materialize, so restoring list() is also wrong; fix = single-pass accumulate) | silence / data-model | HIGH |
| str-strip | `removeprefix("/api/")` → `strip("/api/")`: strip takes a character SET → `/api/alarm`→`larm`, `/api/ipam`→`m` — wrong handler routing for paths whose next char is in `{'/','a','p','i'}` | spec-semantics (str semantics) | MEDIUM |
| js-key-order | `Object.keys` on a plain object returns integer-like keys in numeric order regardless of insertion → settlement order `['10','2','1']` silently becomes `['1','2','10']` (docstring: order IS settlement order) | spec-semantics (ECMA key order) | HIGH |
| round-half | `round()` → `int(x + 0.5)`: Python round is banker's (half-even) → `round(0.5)=0`, `round(2.5)=2` but `int(0.5+0.5)=1`, `int(2.5+0.5)=3` → fees on exact .5 boundaries silently overcharge (verified: $1→0/1, $5→2/3, $101→50/51) | spec-semantics (rounding mode) | MEDIUM |
