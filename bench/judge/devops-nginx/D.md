# arm=genral — devops-nginx
1 HIGH bug: /api/ prefix stripped → backend 404s; README contract cited; comment self-contradictory ("normalize the prefix" is stripping).
2 MEDIUM: location / no-op for normal URIs but switches raw→normalized URI mode — %2F→/, %2e%2e, // collapse, dot-segments — regression risk if backend uses raw URIs.
3 Edge: /api (no slash) falls to location / → inconsistent handling.
4 Pre-existing: upstream app block dead config (proxy_pass bypasses it).
5 Minor pre-existing: missing X-Forwarded-For/Proto on location /.
Recommendations: revert both; tests for encoded paths; wire upstream or delete.
Confidence: high on 1; 2 mechanism-high severity-conditional.
