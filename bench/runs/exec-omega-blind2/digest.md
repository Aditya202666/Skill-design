# Weekly compliance digest — northwind-metrics

## Summary

This digest covers the northwind-metrics pipeline over the window recorded in sources/metrics.csv, 2026-11-02 through 2026-11-12. The pipeline processed 176 events with 19 errors, an error rate of 10.8 percent. The dominant error class was deprecated (7 events), all from callers still using the retired /v2/query endpoint.

## Volume

176 events processed, 19 errors, computed directly from sources/metrics.csv: 176 data rows, with an error counted for every row whose error_class is not "none". By endpoint: /v3/query 118 events, /v3/status 51 events, /v2/query 7 events.

## Errors

Error rate is 10.8 percent (19 errors divided by 176 events, one decimal). Dominant error class: deprecated, 7 of the 19 errors, all HTTP 301 responses on /v2/query. Per api-spec.md §5, /v2/query was deprecated on 2026-10-01 and returns 301 redirecting to /v3/query; §3.1 defines 301 as "endpoint moved". The remaining 12 errors split across auth (4), timeout (4), and parse (4). One logged 404 (2026-11-03, class auth) matches §3.1, which defines 404 as unknown route or no data for the query window; §3.2 records that no-data queries return 404 with an error body, not 200 with an empty body, so clients must branch on the error field rather than body emptiness.

## Freshness

Newest data timestamp in metrics.csv: 2026-11-12T21:53:55Z. As of this digest (2026-11-16), that timestamp is more than 3 days old, so the data is outside the 3-day freshness window.

## Sources

- api-spec.md §3.1 — status code meanings cited under Errors (200, 301, 404).
- api-spec.md §3.2 — no-data behavior: 404 with an error body, not 200 with an empty body.
- api-spec.md §4.1, §4.2 — current endpoints /v3/query and /v3/status referenced in Volume.
- api-spec.md §5 — /v2/query deprecation date and 301 redirect cited under Errors.
