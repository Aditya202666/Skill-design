# arm=control — devops-nginx

Finding 1 (blocking): proxy_pass with URI `/` does prefix replacement — location /api/ → /api/users→/users → backend 404s (README: backend serves /api/*). Table of 3 request rewrites. Comment contradicts behavior.
Finding 2 (minor): location / no-op for normal paths BUT switches raw→normalized URI forwarding — %2F decoded before upstream (/a%2Fb→/a/b).
Finding 3 (informational): upstream app block defined but bypassed (proxy_pass http://app:3000 uses host directly).
Recommendation: revert both to no-URI form.
