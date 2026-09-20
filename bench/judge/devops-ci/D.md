# arm=genral — devops-ci
CRITICAL: PRs deploy unreviewed code to prod (github.ref on PR = refs/pull/N/merge, deleted if was the only gate). CRITICAL: secrets exposed to arbitrary same-repo PR code (build/deploy scripts run from PR head). HIGH: pull_request no branch filter. MEDIUM: no concurrency control.
Recommendations: restore if guard / split workflows / never deploy PR code with secrets / concurrency.
