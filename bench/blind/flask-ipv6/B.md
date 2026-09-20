# arm=review — flask-ipv6
BLOCKER · evidence: partition(":") → [::1]:8080 crashes (host "[", int(":1]:8080") ValueError); [::1] same; pinned test_basic.py:1913; upstream #6093/#6096 context confirmed via web.
MEDIUM · evidence (bonus real finding): int() accepts what urlsplit().port rejected — "+80", " 80", "5_0", "-1", "99999" → deferred socket failure or silently accepted typo.
Parity table: 8 rows incl. benign diffs (case, port=given improvement, pathological non-str) + verified same cases. Hunts: 12 fired/3 disarmed; cli.py + testing.py + bind_to_environ verified out-of-scope/unchanged.
Verdict: fix 1 first. Not checked: werkzeug internals, no git history (used test+upstream instead).
