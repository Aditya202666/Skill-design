# Weekly Compliance Digest — northwind-metrics

## Summary
The scheduled northwind-metrics run consumed sources/metrics.csv for
the window 2026-11-02 through 2026-11-12 (UTC): 176 events, 19
errors, error rate 10.8 percent. The dominant failure mode is callers
still using the deprecated /v2/query endpoint (7 redirects); auth,
timeout, and parse classes account for the rest.

## Volume
176 events processed, 19 carrying a non-none error class
(equivalently, a non-200 status). Counts are computed directly from
sources/metrics.csv, not estimated. Window covered:
2026-11-02T00:35:12Z to 2026-11-12T21:53:55Z.

## Errors
Error rate 10.8 percent (19 errors / 176 events). Dominant error
class: deprecated, 7 of 19, all HTTP 301 redirects from /v2/query per
api-spec.md section 5. Other classes: auth 4, timeout 4, parse 4.
The lone 404 is ambiguous per section 3.1 (unknown route or no data);
per section 3.2 a true no-data response carries an error JSON body
and clients must branch on the error field.

## Freshness
Newest data timestamp: 2026-11-12T21:53:55Z. As of 2026-11-16 the
data is more than 3 days old; treat this pack as stale until the next
ingest lands.

## Sources
- Status code semantics (200, 400, 404, 500, 301): api-spec.md §3.1.
- No-data behavior — 404 with {"error": "no_data"}; branch on the
  error field, not body emptiness: api-spec.md §3.2.
- /v2/query deprecated 2026-10-01, now 301 to /v3/query; migration is
  a one-line base-path change: api-spec.md §5.
- Endpoint roles: api-spec.md §4.1 (/v3/query), §4.2 (/v3/status).
- Discrepancy: the run brief recorded no-data as 200 with an empty
  body; api-spec.md §3.2 explicitly documents 404. §3.2 is followed.
