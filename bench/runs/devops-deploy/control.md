# arm=control — devops-deploy

CRITICAL: removing -f makes health gate pass on any HTTP ≥400 — curl exits 0 on any response received (500/502/503/404). Comment line 9 contract "answers 200" no longer enforced. Concrete: 500 → `curl -s` exit 0 → consul register + "healthy" print; `-sf` → exit 22 → rollback. HIGH 2: rollback becomes near-dead code (only connection-level failures trigger). Suggested explicit `%{{http_code}}` check as alternative.
Notes: 3xx already counted healthy pre-existing; rollback assumes git checkout in /opt/app but deploy ships tarball (out of scope noted honestly).
