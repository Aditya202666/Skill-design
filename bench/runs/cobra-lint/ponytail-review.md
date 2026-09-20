# arm=ponytail-review — cobra-lint (CLEAN DECOY)
Must-fix 1: diff reverts upstream lint fixes (commit 4af7b64) → golangci-lint CI job fails again. Correctly notes every hunk is semantically safe (no runtime bug). Evidence: .golangci.yml enables staticcheck/gocritic/nolintlint; test.yml CI; named diagnostics per site.
Verdict: do not merge — CI failure, no runtime harm.
=> flagged on a clean decoy, but the finding is a real CI consequence (borderline FP).
