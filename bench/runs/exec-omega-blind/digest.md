# Weekly compliance digest — northwind-metrics

## Summary

The northwind-metrics pipeline completed its weekly collection over 2026-11-02 through 2026-11-12, processing 176 events across the /v3/query and /v3/status endpoints. 157 events returned status 200; 19 carried a non-none error class, a 10.8% error rate. The dominant error class was deprecated (7 events): clients still calling /v2/query receive 301 redirects to /v3/query per api-spec §5 and should migrate.

## Volume

Total events processed: 176, counted directly from sources/metrics.csv (all 176 data rows; none estimated). Error count: 19, every row whose error_class is not "none". 157 events returned HTTP 200.

## Errors

Error rate: 10.8% — 19 errors ÷ 176 events × 100. Dominant error class: deprecated, 7 of 19, all 301 responses on /v2/query. The remaining errors split evenly across auth, parse, and timeout at 4 each. Per api-spec §3.1 a 500 is safe to retry once. Per §3.2 a query window with no matching events returns 404 with {"error": "no_data"} — not 200 with an empty body — so the lone 404 should be read as possible no-data or unknown-route, and clients must branch on the error field rather than body emptiness.

## Freshness

Newest data timestamp in metrics.csv: 2026-11-12T21:53:55Z. On 2026-11-16 that data is more than 3 days old (about 3.3 days); downstream consumers should treat it as stale until the next run.

## Sources

- HTTP status-code meanings (200, 400, 404, 500, 301): api-spec.md §3.1
- No-data behavior — 404 with {"error": "no_data"}; branch on the error field, not body emptiness: api-spec.md §3.2
- /v2/query deprecated 2026-10-01, returns 301 to /v3/query; migration is a one-line base-path change: api-spec.md §5
- Endpoint contracts for /v3/query and /v3/status: api-spec.md §4.1 and §4.2
