# Code Review: `SERVER_NAME` parsing in `Flask.run()` — arm=control

**Verdict: Request changes.** The diff reverts the IPv6-aware parsing of `SERVER_NAME` in `app.run()` back to a naive `str.partition(":")`, which crashes for bracketed IPv6 `SERVER_NAME` values — a case explicitly covered by the existing test suite. Regression, not simplification.

## Finding 1 (blocking): `app.run()` crashes on IPv6 `SERVER_NAME`
`src/flask/app.py` ~724 `sn_host, _, sn_port = server_name.partition(":")`, consumed ~739-740. `partition(":")` splits at FIRST colon: `"[::1]:8080".partition(":")` → `("[", ":", ":1]:8080")` → sn_host `[`, sn_port `:1]:8080` → `int()` ValueError. Already parametrized `tests/test_basic.py:1903-1925` (`(None,None,"[::1]:8080","::1",8080)`). Every IPv6 form crashes: `[::1]`, `[::1]:8080`, `::1`. Cites upstream pallets/flask #6093/#6096.

## Finding 2 (minor): loss of `urlsplit` normalization for the host part
`urlsplit(...).hostname` lowercases + extracts host; partition does neither. `EXAMPLE.com:8080` → case change; `u:p@h:80` → garbage or crash.

## Finding 3 (nit): `t.cast(str, host)` is a no-op
~750; host always str by then; unrelated to diff.

## Notes on things that are NOT bugs
`elif sn_port:` correct given str (`""` falsy → port=5000); `host:0`→`"0"` truthy → 0 preserved. Removing urlsplit import consistent. port precedence unchanged for IPv4.

## Recommendation
Do not land. Keep urlsplit or bracket-aware parsing. t.cast hunk can go.
Could not verify: suite not run (read-only), but ValueError deterministic.
