# arm=ponytail-review — mi-chunked
Must 1: n==0 — islice step=0 ValueError + drains 2 items; test_zero_chunk_size (test_more.py:5557-5562) fails; chunked() yields nothing; divmod ZeroDivisionError next. Restore `if n == 0: return`.
Must 2: n<0 — drains source via islice(min_buffer), then ValueError wrong message ('n must be at least 0' regex fails in test_negative_chunk_size :5564-5568) + source already consumed. Restore guard.
Verdict: do not ship. Not checked: no test run; no internal callers (tests/docs/__all__ only).
