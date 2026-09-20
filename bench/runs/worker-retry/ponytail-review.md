# arm=ponytail-review — worker-retry
CAUGHT Must-fix 1: docstring (:1-7) promises 3x retry backoff — now first timeout fails job, exit 1 → scheduler sees failure for self-healing blip. Should 2: no test covers retry path (one suggested). Should 3: dead import time + identical except branches. Extra: noted old retry loop let non-timeout exc crash run (improvement); FAILED="failed" defined unused suggested.
Verdict: request changes.
