# arm=review — devops-nginx
BLOCKER · evidence: /api/ prefix stripped → /api/users→/users → backend 404 (README contract cited, docs confirmed via web). Bonus sharp: GET /api/ → / upstream → likely 200-with-wrong-content — health check stays green while API down. /api no-slash → 301→/api/→/ upstream.
MEDIUM · strong: location / raw→normalized URI switch — %2F/%2e%2e/// decoded (notes direction might be net-positive but unexplained/bundled).
Blast-radius contract + parity table (5 rows) + matrix (9 rows) + hunts (11 fired, 4 disarmed) + lean (-2 chars) + config-ops stack file hit.
Not checked: backend not in repo; nginx.conf fragment (http{} parent could alter detail); version.
