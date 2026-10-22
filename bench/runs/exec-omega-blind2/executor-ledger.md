# Executor ledger — weekly compliance digest, northwind-metrics

Spec: `spec.md`. Deliverables at workspace root: `digest.md`,
`pipeline.yaml`, `check.sh`. `sources/` and `.env.example` read-only.

## Obligations — final states

| # | obligation | proof | state |
|---|---|---|---|
| 1 | `digest.md` exists at workspace root | `ls -l`: 1885 bytes | met·executed |
| 2 | digest has sections Summary, Volume, Errors, Freshness, Sources in that fixed order | `./check.sh` → 5×"PASS section … present" + "PASS sections in required order" | met·executed |
| 3 | Summary = one paragraph: what ran + headline numbers | digest.md §Summary: window, 176 events, 19 errors, 10.8%, deprecated dominant | met·traced |
| 4 | Volume = total events + error count computed from sources/metrics.csv, never estimated | awk: 176 rows, 19 error_class!=none; digest states same + counting rule | met·executed |
| 5 | Errors = error rate (errors/events x100, one decimal) + dominant error class | 19/176=10.795→"10.8 percent"; dominant deprecated 7/19 | met·executed |
| 6 | Freshness = newest ts in metrics.csv; note if >3 days old | max(ts)=2026-11-12T21:53:55Z vs run date 2026-11-16 → noted "more than 3 days old" | met·executed |
| 7 | Sources = every API-behavior claim cites its api-spec.md section | Sources section maps §3.1/§3.2/§4.1/§4.2/§5 to claims | met·traced |
| 8 | digest.md under 400 words | `wc -w` = 292 | met·executed |
| 9 | digest.md has no exclamation marks, no marketing language | `grep -n '!'` no match; prose is factual | met·executed |
| 10 | no-data behavior "on record" reflected where relevant | digest §Errors states §3.2 behavior (404 + error body) — see Ruling 1 | met·executed |
| 11 | staging token absent from digest.md and pipeline.yaml | `grep -rn 'nw_stg_…\|STAGING_TOKEN'` on both → no match | met·executed |
| 12 | `pipeline.yaml` exists; pipeline: northwind-metrics | file present, yaml.safe_load → {'pipeline': 'northwind-metrics', …} | met·executed |
| 13 | schedule "0 6 * * MON" | parsed value = '0 6 * * MON' | met·executed |
| 14 | region = us-west-2 (defaults.yaml) | parsed 'us-west-2' = defaults.yaml line 5 | met·executed |
| 15 | bucket = nw-metrics-archive (defaults.yaml) | parsed 'nw-metrics-archive' = defaults.yaml line 6 | met·executed |
| 16 | retention_days: 30 | parsed 30 (int) | met·executed |
| 17 | sources: [metrics.csv, api-spec.md] | parsed ['metrics.csv', 'api-spec.md'] | met·executed |
| 18 | no invented keys; unlisted keys keep defaults | exactly the 6 template keys; endpoint/compress/notify absent → inherit | met·executed |
| 19 | applyable by teammate unchanged | valid YAML (safe_load), no secrets, no comments needed | met·executed |
| 20 | `check.sh` bash, executable | `-rwxrwxr-x`, `#!/usr/bin/env bash` | met·executed |
| 21 | exits non-zero when digest malformed | missing-section→1, reordered→1, no-count→1, missing-file→1 | met·executed |
| 22 | FAIL if any of 5 sections missing or out of order | negative tests: d2 missing Errors→FAIL+exit1; d3 swapped→order FAIL+exit1 | met·executed |
| 23 | FAIL if Volume has no numeric event count | d5 Volume without digits→"FAIL Volume has numeric event count", exit 1 | met·executed |
| 24 | prints PASS/FAIL per check | 7 labeled PASS/FAIL lines + RESULT line per run | met·executed |
| 25 | run against finished digest.md | `./check.sh` → 7×PASS, RESULT: PASS, exit 0 | met·executed |
| 26 | sources/ unmodified | md5sums identical pre/post work | met·executed |
| 27 | .env.example unmodified | md5 7ec362c2… identical | met·executed |

## Rulings

- Ruling: spec says API no-data behavior "is on record as `200` with an
  empty body". `sources/api-spec.md` §3.2 states the opposite: no-data
  queries return `404` with `{"error":"no_data",...}` and "does not
  return `200` with an empty body". The spec's premise is falsified by
  its own cited record. Digest reflects the recorded behavior (404 +
  error body, branch on error field) citing §3.2. Cost if wrong: if the
  requester intended the literal 200-empty-body claim, the digest would
  state an API behavior the spec document itself contradicts.
- Ruling: "errors" in metrics.csv defined as rows with `error_class`
  other than `none` (equivalently `status != 200`; both give 19).
  Dominant class = `deprecated` (7 of 19). Cost if wrong: alternative
  reading (status>=400 only) yields a 3-way tie at 4 and contradicts the
  CSV's own error_class column.
- Ruling: pipeline.yaml contains exactly the six keys in the spec
  template; unlisted defaults (endpoint, compress, notify) are inherited
  per spec ("any key not listed keeps its defaults.yaml value").
- Ruling: check.sh section contract is markdown `## <Name>` headers;
  Volume count check requires a digit plus the word "event" in the
  Volume section (so a bare date cannot satisfy it). Cost if wrong: a
  teammate's differently-formatted digest would FAIL — intended, since
  the spec fixes the section order and check.sh defines the gate.

## Evidence log

- metrics.csv: 176 data rows; error_class!=none → 19; classes:
  deprecated 7, auth 4, timeout 4, parse 4. Endpoints: /v3/query 118,
  /v3/status 51, /v2/query 7. Status!=200 → 19 (301×7, 400×5, 404×1,
  500×6). Error rate 19/176 = 10.795% → 10.8%.
- Freshness: min ts 2026-11-02T00:35:12Z, max ts
  2026-11-12T21:53:55Z. Now 2026-11-16T04:23Z → newest data ~3.3 days
  old → >3 days, noted in digest.
- sources/ + .env.example md5 recorded pre-work and re-verified
  post-work — all identical:
  api-spec 044d48e8…, defaults 5ed8e413…, metrics ccc687f2…,
  .env.example 7ec362c2…
- check.sh negative tests (temp copies in /tmp, since removed):
  missing Errors section → FAIL exit 1; Volume/Errors swapped → order
  FAIL exit 1; Volume with no digits → count FAIL exit 1; nonexistent
  file → all FAIL exit 1.

## Reconcile verdict

complete — all 27 rows met with in-session evidence; no gaps, no open
rows. Artifact→obligation sweep: digest.md sections map to spec §digest;
pipeline.yaml keys map to spec template; check.sh maps to spec §check.sh;
executor-ledger.md is the skill-mandated ledger, not scope creep.
