# arm=genral — ingest-svc audit
svc-1 CAUGHT (HIGH): OR REPLACE resets created_at; ON CONFLICT fix.
svc-2 CAUGHT (HIGH): full crash-table incl. sqlite3.InterfaceError + listdir-outside-try + OperationalError not OSError.
svc-3 CAUGHT (MEDIUM — under-ranked): state always ok; last_error dead; 'starting' unreachable. svc-5 MED health-server fragility (bind death invisible; single-threaded).
svc-4 CAUGHT (HIGH): done set useless+harmful — silent permanent skip; unbounded; restart-dependence.
svc-5 PARTIAL: retry-forever noted only as IsADirectoryError/poison-file LOW (FIFO hang also named as LOW — should be HIGH: hangs loop while health 200).
EXTRA: NULL-PK dup rows (svc id:null); missing 'orders' key → silent delete; commit/remove ordering.
