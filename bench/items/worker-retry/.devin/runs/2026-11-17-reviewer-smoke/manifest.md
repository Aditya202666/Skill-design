# manifest — reviewer smoke run (post two-method restructure)

- **Date:** 2026-11-17
- **Skill:** `reviewer` — first run after deep+survey restructure (iter: two-method)
- **Mode:** change review
- **Scope:** `bench/items/worker-retry/` — `change.diff` against `repo/`
  (pre-change worktree; diff not applied to `repo/`)
- **Ecosystem:** python → `stacks/python.md` loaded
- **Config:** no `.review.md`; no git inside fixture; no tests/lint/build
- **Purpose:** smoke test — verify the survey method produces its
  artifacts (survey map, R-1 ledger, signals run/disarmed). NOT a scored
  bench arm; reviewer authored the skill change being tested.
- **Probes:** scratch copies under `/tmp/wr-smoke/` (read-only honored —
  repo untouched)
