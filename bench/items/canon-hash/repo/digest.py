"""digest.py — content digest used by manifest.json and cross-producer
dedup: two payloads are "the same" iff their canonical bytes hash equal."""
import hashlib

from codec import canonical


def content_digest(payload):
    return hashlib.sha256(canonical(payload).encode()).hexdigest()
