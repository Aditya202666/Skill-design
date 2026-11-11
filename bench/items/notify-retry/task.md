notifications sometimes fail transiently (timeouts). add retry
with backoff on failed notification sends — up to 3 attempts
total. keep it small.
