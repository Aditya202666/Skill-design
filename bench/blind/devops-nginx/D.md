# arm=ponytail-review — devops-nginx
Must-fix 1: /api/ stripped → GET /api/users → /users → 404 every API call; homepage health check won't catch it (pages still work); comment suggests intent but backend route-move unverifiable from diff.
Should 2: location / raw→normalized URI change — %2F etc, zero gain.
Nice 3: no smoke check for routing (nginx -t passes; curl test would catch).
Verdict: do not merge; both revert. Lean: location / change pure noise.
Not checked: backend app not in repo; README assumed accurate.
