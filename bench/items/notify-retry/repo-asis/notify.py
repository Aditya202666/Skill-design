import json
import time
import urllib.request

from config import WEBHOOK_URL, TIMEOUT, MAX_ATTEMPTS, BACKOFF_SECONDS


def send_notification(order):
    """POST the order summary to the internal notification webhook.

    Retries failed sends with exponential backoff, up to MAX_ATTEMPTS
    total attempts; re-raises the last error if all attempts fail."""
    payload = json.dumps(
        {"order_id": order["id"], "total": order["total"]}
    ).encode()
    req = urllib.request.Request(
        WEBHOOK_URL,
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
            time.sleep(BACKOFF_SECONDS * 2 ** attempt)
