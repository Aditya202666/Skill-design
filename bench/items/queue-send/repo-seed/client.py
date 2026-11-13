import json
import urllib.request

from config import QUEUE_URL, TIMEOUT


def send_job(job):
    """Enqueue a job on the internal task queue."""
    payload = json.dumps(job).encode()
    req = urllib.request.Request(
        QUEUE_URL,
        data=payload,
        headers={"Content-Type": "application/json"},
    )
    urllib.request.urlopen(req, timeout=TIMEOUT)
