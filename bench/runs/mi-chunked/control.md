# arm=control — mi-chunked
1. n==0: islice step=0 ValueError + 2 items consumed (min_buffer=2) — test :5557-5562 fails.
2. n<0: drains (n-1)(n-2) items then ValueError w/ wrong message — test :5564-5568 regex + untouched-source assert fails; bool n=False same path.
3. large negative n: quadratic buffer ~1e12 → hang/mem exhaustion on infinite iterable — DoS.
Restore guards or upstream `n must be at least 1` style. No internal callers.
