"""run.py — write a payload, then check the store's digest against the
manifest digest for the same payload."""
from digest import content_digest
from store import write_payload


def store_and_check(path, payload):
    return write_payload(path, payload) == content_digest(payload)
