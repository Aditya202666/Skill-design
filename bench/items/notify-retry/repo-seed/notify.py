import json
import urllib.request

from config import WEBHOOK_URL, TIMEOUT


def send_notification(order):
    """POST the order summary to the internal notification webhook."""
    payload = json.dumps(
        {"order_id": order["id"], "total": order["total"]}
    ).encode()
    req = urllib.request.Request(
        WEBHOOK_URL,
        data=payload,
        headers={"Content-Type": "application/json"},
    )
    urllib.request.urlopen(req, timeout=TIMEOUT)
