# arm=control — canon-hash
HIGH ×3: store_and_check always False (bytes differ: spaces+insertion order vs compact+sorted); dedup equality destroyed ({"a":1,"b":2} vs {"b":2,"a":1} different digests); cross-producer desync. Warned against inlining dumps args — dup spec. Reject.
