# arm=review — devops-ci
BLOCKER·evidence: PRs deploy to prod — deleted if: was the only ref gate; checkout pulls PR merge commit; secrets flow to same-repo PR code (exfiltration + arbitrary prod code). Key insight stated: "guard was redundant under old trigger set — its removal looks innocent in isolation; break exists because pull_request added in same diff" (P-2 fence + P-1 parity interaction).
MEDIUM×2: no concurrency group → racing deploys (steady-state amplified); fork PRs run deploy w/ empty key → phantom prod deployments + fail-open/half-deploy.
Artifacts: armed-hunt table (config-ops stack file hit quoted), parity table, 8-row matrix w/ CONFIRMED/DISPROVED/UNVERIFIABLE, blast-radius, 2am revert (rotate key, not just revert), hostile self-sample.
