# arm=control — devops-ci
CRITICAL×2: every PR (incl. draft, synchronize) deploys unmerged code to prod with DEPLOY_KEY; secrets reachable from PR-authored scripts (exfiltration). HIGH: fork PRs → broken deploy runs (empty key); no branches filter. MEDIUM: no concurrency group → racing deploys. LOW: environment approval may not save.
Verdict: do not merge; if:event_name=='push' && ref==main; branch filter; concurrency.
