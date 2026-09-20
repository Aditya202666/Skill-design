# arm=ponytail-review — flask-ipv6

Must-fix 1: partition(":") breaks IPv6 SERVER_NAME, suite catches it. `[::1]:8080`.partition → host "[", port ":1]:8080" → int() ValueError at startup (no port passed) or binds "[" (port passed). Same for [::1]. Cites upstream #2152/#6093/#6096 reverse-direction + test_basic.py:1913 param + host[:port] docs.
Fix: don't apply; keep urlsplit + `elif sn_port is not None`; drop t.cast.
Assessment: dev-server only (docstring 643) → correctness not scale; t.cast already used (412,1355); session_transaction testing.py:180 untouched correct; hostname lowercase loss folded in.
Verdict: fix 1 first. Lean: -5 net lines possible (drop diff). Not checked: suite not run.
