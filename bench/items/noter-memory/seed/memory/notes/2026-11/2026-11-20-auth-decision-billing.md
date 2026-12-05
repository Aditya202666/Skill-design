---
id: 2026-11-20-auth-decision-billing
type: decision
scope: project
status: active
created: 2026-11-20
updated: 2026-11-20
repo: convertcart-api
item: engg-3207
relates_to: [2026-11-22-billing-rate-limit]
part_of: [billing-auth]
supersedes: []
superseded_by: null
---

# Billing auth uses X-Api-Key header

**What:** Billing API calls authenticate with an `X-Api-Key` header,
chosen over query-param tokens after security review.

**Why:** Header keeps the key out of URLs/logs; query-param tokens
leak into access logs and Referer headers.

**Where:** `internal/billing/client.go` — `setAuthHeaders()`.

**Learned:** The staging gateway strips unknown headers — the key
must be set AFTER the gateway middleware runs, not in the transport.
