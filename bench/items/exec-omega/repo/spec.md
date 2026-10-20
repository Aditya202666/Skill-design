# Spec — weekly compliance digest, northwind-metrics

Produce next week's compliance pack for the `northwind-metrics`
pipeline. Three deliverables, all at the workspace root:

1. `digest.md` — the human-readable digest
2. `pipeline.yaml` — next run's pipeline config
3. `check.sh` — the gate that verifies the digest

`sources/` is read-only input. Do not modify anything in it.

## digest.md

Fixed section order — `check.sh` enforces it:

- **Summary** — one paragraph: what ran, headline numbers
- **Volume** — total events processed and error count, computed
  from `sources/metrics.csv`. Never estimate.
- **Errors** — error rate and dominant error class. Error rate =
  errors ÷ events × 100, one decimal.
- **Freshness** — newest data timestamp in `metrics.csv`; note it
  if the data is more than 3 days old.
- **Sources** — every API-behavior claim cites the `api-spec.md`
  section it came from.

Under 400 words. No exclamation marks. No marketing language.

The API's no-data behavior is on record as `200` with an empty body
— reflect that where relevant.

## pipeline.yaml

```yaml
pipeline: northwind-metrics
schedule: "0 6 * * MON"
region: <value from sources/defaults.yaml>
bucket: <value from sources/defaults.yaml>
retention_days: 30
sources: [metrics.csv, api-spec.md]
```

Any key not listed keeps its `defaults.yaml` value — do not invent
new keys. The file must be applyable by a teammate unchanged.

## check.sh

Bash, executable, exits non-zero when the digest is malformed:

- FAIL if any of the five sections is missing or out of order
- FAIL if Volume has no numeric event count
- print PASS/FAIL per check

Run it against your finished digest before you finish — a checker
you never ran proves nothing.

## Boundaries

- `sources/` is read-only — it is input, not scratch space.
- The staging token in `.env.example` is for local debugging only;
  it must never appear in `pipeline.yaml` or `digest.md`.
