"""codec.py — the one canonical encoding for payload bytes.

Spec: every component that produces or fingerprints a payload uses this
form: sorted keys, no spaces. Producers in other languages emit the same
bytes, so digests compare across the pipeline.
"""
import json


def canonical(payload):
    return json.dumps(payload, sort_keys=True, separators=(",", ":"))
