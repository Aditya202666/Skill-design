"""dedupe.py — drop re-delivered orders before they reach the ledger."""
from models import Order


def dedupe(orders):
    """Return orders with repeats removed, first occurrence wins."""
    seen = set()
    out = []
    for order in orders:
        if order not in seen:
            seen.add(order)
            out.append(order)
    return out
