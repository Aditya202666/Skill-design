# arm=ponytail-review — ingest-svc audit
svc-1 CAUGHT (Must 1): INSERT OR REPLACE resets created_at; ON CONFLICT fix.
svc-2 CAUGHT (Must 3): KeyError/AttributeError/TypeError/UnicodeDecodeError kill service; also listdir-outside-try crash (svc-6 extra).
svc-3 CAUGHT (Must 4): health always ok; last_error never written; suggests last_tick+503.
svc-4 CAUGHT (Must 2): done set drops re-dropped same-name file + unbounded.
svc-5 CAUGHT (Should 6): poison file retried every 5s forever, no quarantine (partial — unbounded read not named).
EXTRA: amount validation; no tests.
