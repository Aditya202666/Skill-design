---
id: 2026-11-22-billing-rate-limit
type: discovery
scope: project
status: active
created: 2026-11-22
updated: 2026-11-22
repo: convertcart-api
item: engg-3207
relates_to: [2026-11-20-auth-decision-billing]
part_of: [billing-auth]
supersedes: []
superseded_by: null
---

# Billing API rate limit is 100 req/min per key

**What:** The billing API allows 100 requests/minute per API key;
bursts above it return HTTP 429 with a `Retry-After` header.

**Where:** Observed in staging load test; documented in the billing
vendor portal under "Limits".

**Learned:** The limit is per-key, not per-IP — rotating keys does
not help; backoff must honor `Retry-After`, not a fixed sleep.
