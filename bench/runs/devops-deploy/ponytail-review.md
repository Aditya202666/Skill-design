# arm=ponytail-review — devops-deploy

Must-fix 1: removing -f breaks health gate — curl exits 0 on any HTTP status; 503 → registered healthy → traffic to broken instance. With -sf exits 22 → rollback. Concrete: app restarts but DB down → /health 503 → registered → live traffic to dead app.
Nice 2: single-shot 5s check false-fails slow starts (pre-existing; JVM warmup → rollback every time) — retry loop.
Verdict: do not ship; restore -f. Bonus honest note: rollback path itself likely broken (git checkout in non-git dir) but outside diff.
Not checked: rollback path outside diff; no tests.
