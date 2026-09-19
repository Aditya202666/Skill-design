"""config.py — app configuration from environment variables.

Unset variables fall back to safe defaults, so a deployment that omits a
variable gets the documented default, never a surprising value."""
import os

# How many days of events to keep. The nightly purge job deletes events
# older than this.
RETENTION_DAYS = int(os.environ.get("RETENTION_DAYS", "30"))

# Max upload size in MB, enforced at the API edge.
MAX_UPLOAD_MB = int(os.environ.get("MAX_UPLOAD_MB", "100"))