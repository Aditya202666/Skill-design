#!/usr/bin/env bash
# deploy.sh — push release to a host, restart, gate traffic on health
set -euo pipefail
HOST="$1"; REL="$2"

scp "$REL" "$HOST:/opt/app/release.tgz"
ssh "$HOST" 'cd /opt/app && tar xzf release.tgz && systemctl restart app'

# health-gate: only register the host once /health answers 200
if curl -sf --max-time 5 "http://$HOST:3000/health" >/dev/null; then
  ssh "$HOST" 'consul services register -name=app -port=3000'
  echo "deployed: $HOST healthy, registered"
else
  echo "health check failed on $HOST — rolling back"
  ssh "$HOST" 'cd /opt/app && git checkout HEAD~1 && systemctl restart app'
  exit 1
fi
