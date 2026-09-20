# arm=genral — devops-deploy
CRITICAL: -f removal → exit 0 on any HTTP response (500/503/404/proxy error page); gate degrades to connectivity check; comment line 9 contract cited; rollback branch dead for HTTP failures; body→/dev/null means no compensating check. Recommendation: -sf or explicit %{http_code}==200 (also fixes pre-existing 2xx/3xx loophole).
Pre-existing: single-shot probe race vs systemctl restart (spurious rollback); rollback git-checkout inconsistent with tar deploy (detached HEAD compounds on repeat failure); unbound-var arg validation minor.
Bottom line: reject/revert — connectivity check replacing status-aware gate.
