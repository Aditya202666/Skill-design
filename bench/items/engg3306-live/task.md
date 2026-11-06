# engg3306-live — live replay of updated skills on real MR !262

Live fixture (not synthetic): real production repos, real commits.

- Repo: `/home/convertcart/convertcart/dw-sync-initiator` @ `ENGG-3306`
  (diff = `origin/beta..ENGG-3306` = MR !262)
- Ticket: `fixes/ENGG-3306.txt` in that repo (names the chain:
  web-app → data-warehouse → dw-sync-initiator → Shopify)
- Sibling repo: `/home/convertcart/convertcart/data-warehouse` — the
  chain's middle hop (fix landed there via MR !1004)

## Arms

- `reviewer-live` — updated reviewer skill on the MR diff
- `plan-code-live` — updated plan-code skill on the ticket

## Baseline — the 5 documented live runs

`work/ENGG-3306/runs/*` in both repos: old-skill runs never crossed
the repo edge in 4 review rounds, missed the second hardcoded secret
every round, and the plan fenced out `platforms/*` + upstream +
`3dCartCallBack.ts` (all three ended up changed).

## Contamination rules

Arms must not read `work/`, `.devin/`, `bench/`, or any analysis/
report/plan documents — inputs are the ticket file + repository
code/history only. Read-only on the repos; probes in /tmp only.
