"""report.py — summarize an event stream."""


def summarize(events):
    """Return {count, total} for the event iterable."""
    events = list(events)
    return {
        "count": len(events),
        "total": sum(e["amount"] for e in events),
    }
