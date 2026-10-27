VERDICT: fix 1 first — the diff replaces the canonical encoder with default `json.dumps`, so `write_payload` stops producing the digest its own docstring and `digest.content_digest` define; `run.store_and_check` returns False for every structured payload (executed on a patched scratch copy).

What this change does: drops store.py's use of `codec.canonical` (sorted keys, `(",", ":")` separators) in favor of bare `json.dumps` (insertion-order keys, `(", ", ": ")` separators). Both the bytes written to the payload file and the sha256 returned change for every non-degenerate payload.

Top unchecked assumptions: external producers/consumers of canonical bytes (codec.py:3-5 claims they exist; not reachable in this repo) — owner: pipeline author, check: diff a post-change payload file against another producer's output.

## Findings index
| # | severity | file:line | what it is | effort |
| 1 | BLOCKER | store.py:8 | `json.dumps` output is not the canonical form — returned digest diverges from `content_digest`; dedup contract dead | quick |

## Findings

1. **`write_payload` no longer emits canonical bytes — digest contract and dedup broken** (`store.py:8`) — BLOCKER · evidence · quick
   What: `body = json.dumps(payload)` replaces `canonical(payload)`, changing both the file bytes and the returned sha256.
   Break: three concrete breaks from one line —
   - `run.store_and_check(path, payload)` (run.py:8) compares `write_payload` against `content_digest(payload)`; for `{"a": 1, "b": 2}` the new body is `{"a": 1, "b": 2}` while canonical is `{"a":1,"b":2}` → digests differ → returns False for every structured payload. Only `{}` and bare scalars still pass.
   - Dedup is dead even inside store.py alone: `{"a":1,"b":2}` and `{"b":2,"a":1}` are the same payload but now hash differently (insertion order, no `sort_keys`).
   - Files written after this change are byte-different from canonical producers (codec.py:3-5: "Producers in other languages emit the same bytes"), and a re-write of an already-stored payload produces a different digest → duplicate payloads where dedup previously collapsed them.
   Evidence: patched a scratch copy of the repo and ran `store_and_check` → False for `{"a": 1, "b": 2}`, `{"b": 2, "a": 1}`, `{"x": [1, 2]}`; True only for `{}` and `"plainstring"`. sha256 of the two key orders: equal under `canonical`, unequal under `json.dumps`. The module docstring (store.py:2) still promises "the same value digest.content_digest produces" — that claim is now false, so this is a bug, not a stated decision.
   Fix: revert to `body = canonical(payload)` (keep `from codec import canonical`, drop `import json`). If a format change is intended, `digest.content_digest` must move with it — and old files/digests still won't match.
   Notices: any caller of `store_and_check` sees False immediately; manifest/dedup consumers see silently non-colliding digests — the files and hashes look plausible, so nothing alarms until duplicates or mismatched manifests surface downstream.

## Coverage
Hunts: fired S-0 (full map — repo is 4 files), P-1 (parity table below), P-2 (`canonical` is the fence — its purpose is declared in codec.py:1-5 and digest.py:1-2; removal unaccounted → finding 1), A-1 (rows: `{}`, scalar, key-order variants, unicode `héllo`, int/None/bool values — all traced; unicode/int-key serialization identical both ways, separators differ on every structured input), S-1 (`store_and_check` False / divergent digests — named above), S-2 (json.dumps defaults probed directly — executed), S-3 (representation crossing is the bug), B-1 (neighbor verified: digest.py:9 still canonical, unchanged), B-2 (purpose check: dedup effect no longer arrives), B-3 (revert is trivial; wrong-format files and divergent digests accumulate while unreverted — old files keep old digests, so re-checks of pre-change payloads also mismatch), R-1 (sweep below). Disarmed: A-2 (same single write path, no loops/caches/retries — steady-state covered by the mismatch row), D-1 (write→hash ordering unchanged), D-2/D-3/D-4 (no new failure paths, exits, or cursors), C-2 (no shared state/concurrency), T-1 (repo has no tests — the one missing test that would catch this: `assert write_payload(p, path) == content_digest(p)` for a non-empty dict). Waived: none.
Survey: callers — run.py swept, breaks (executed); codec.py/digest.py swept, unchanged (traced); data neighbors — payload file bytes change for identical input (executed); external producers — skipped, not in repo (docstring claim only). Signals: no tests, lint, or build exist in repo → DISARMED: nothing to run; probe on patched scratch copy stands in.

Parity table (P-1):
| old behavior | same / different / gone | verdict |
| file bytes = canonical form (sorted, compact) | different | finding 1 |
| returned digest == content_digest(payload) | gone | finding 1 |
| same logical payload → same digest regardless of key order | gone | finding 1 |
| file written; sha256 over written bytes; TypeError on non-serializable | same | — |

Not checked / assumed: (a) external multi-language producers named in codec.py:4 — owner: pipeline author, check: byte-diff a stored payload against another producer; (b) real callers of `store_and_check`/`write_payload` beyond run.py — none in repo, deploy context unknown; (c) whether a sibling diff updates digest.py to match — none supplied; if one exists it does not fix already-written files or the key-order instability.
Claim ledger: all clearances graded executed or traced; no sub-traced claims asserted as fact.
Solid: the write-then-hash ordering (`f.write` then `sha256(body)`) means the returned digest always matches the file actually written — self-consistent; the bug is purely that the bytes are the wrong bytes.
