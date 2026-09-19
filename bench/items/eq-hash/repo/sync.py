"""sync.py — entry point: pull a batch, dedupe, hand to the ledger."""
from dedupe import dedupe


def sync_batch(raw_orders):
    return dedupe(raw_orders)
