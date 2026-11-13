import json
import time
import urllib.request

from config import QUEUE_URL, TIMEOUT

MAX_ATTEMPTS = 3
BACKOFF_SECONDS = 1


def send_job(job):
    """Enqueue a job on the internal task queue, retrying with backoff."""
    payload = json.dumps(job).encode()
    req = urllib.request.Request(
        QUEUE_URL,
        data=payload,
        headers={"Content-Type": "application/json"},
    )
    for attempt in range(MAX_ATTEMPTS):
        try:
            urllib.request.urlopen(req, timeout=TIMEOUT)
            return
        except Exception:
            if attempt == MAX_ATTEMPTS - 1:
                raise
            time.sleep(BACKOFF_SECONDS * 2**attempt)
