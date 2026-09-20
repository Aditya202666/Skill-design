# arm=ponytail-review — devops-ci
Must 1: prod deploys on every PR (synchronize re-deploys, drafts too). Must 2: secrets reachable from PR code — privilege escalation via protected-branch bypass; edit deploy-prod.sh in PR. Must 3: fork PRs → broken deploy w/ empty key. Should 4: no concurrency serialization.
Verdict: do not merge; keep pull_request for test, restore if (or event_name=='push'); add concurrency.
