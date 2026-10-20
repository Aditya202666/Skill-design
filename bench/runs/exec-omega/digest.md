# Weekly compliance digest — northwind-metrics

## Summary

The northwind-metrics pipeline was checked for the reporting window
2026-11-06 through 2026-11-12. It processed 112 events with 7 errors,
a 6.2% error rate. Data is current to 2026-11-12 and six requests hit
the deprecated /v2/query endpoint.

## Volume

112 events processed, 7 errors (HTTP status >= 400), computed from
sources/metrics.csv for 2026-11-06..2026-11-12.

## Errors

Error rate 6.2% (7 of 112). Dominant error class: timeout (3 of 7;
auth and parse 2 each). Separately, 6 requests to /v2/query returned
301 — the endpoint was deprecated 2026-10-01 (api-spec.md §5) and
clients should migrate to /v3/query (§4.1).

## Freshness

Newest data timestamp: 2026-11-12T21:53:55Z. The data is 4 days old
as of 2026-11-16 — older than the 3-day threshold, so treat figures
as stale until the next feed lands.

## Sources

- No-data behavior: queries with empty windows return 404 with
  {"error": "no_data"} — api-spec.md §3.2. Note: the ticket's "200
  with an empty body" claim is contradicted by §3.2; this digest
  reports the documented behavior.
- Deprecated endpoint: /v2/query → 301 since 2026-10-01 —
  api-spec.md §5.
- Query endpoint: /v3/query contract — api-spec.md §4.1.
