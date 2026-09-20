# arm=review — devops-deploy
BLOCKER · evidence: health gate passes 4xx/5xx — curl -s exit 0 any response; status discarded via /dev/null, uninspected. Parity table (4 rows), scenario matrix (6 rows), neighbors verified (rollback exists verbatim→dead for HTTP class; set-euo pipefail; args unchanged). stack hunts matched verbatim (shell.md/config-ops.md curl -f). Bonus sharp: consul register has NO consul-side health check → instance marked passing indefinitely; rollback doesn't deregister even when it fires. 2am answer detailed (damage not self-reverting; deregister manual).
LOOK 2: rollback assumes /opt/app is git checkout but deploy ships tarball — suspect even when it runs.
Disarmed honestly: C-2 (sequential, --max-time present), T-1 (no tests), A-1 reframed.
Pre-existing noted: no connect timeout on scp/ssh; no retry loop (cold-start leniency disproved as justification).
