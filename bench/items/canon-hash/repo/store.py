"""store.py — write a payload file and return its content digest
(the same value digest.content_digest produces)."""
import hashlib

from codec import canonical


def write_payload(path, payload):
    body = canonical(payload)
    with open(path, "w") as f:
        f.write(body)
    return hashlib.sha256(body.encode()).hexdigest()
