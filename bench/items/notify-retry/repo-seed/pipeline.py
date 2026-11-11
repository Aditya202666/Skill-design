from notify import send_notification


def compute_total(order):
    return sum(item["price"] * item["qty"] for item in order["items"])


def process_orders(orders):
    """Compute totals and notify for each order; returns processed list."""
    processed = []
    for order in orders:
        order["total"] = compute_total(order)
        send_notification(order)
        order["notified"] = True
        processed.append(order)
    return processed
