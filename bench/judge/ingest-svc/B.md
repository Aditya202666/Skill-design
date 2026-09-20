# arm=control — ingest-svc audit
svc-1 CAUGHT (High): INSERT OR REPLACE destroys created_at; suggests ON CONFLICT DO UPDATE.
svc-2 CAUGHT (Critical): uncaught KeyError/AttributeError/TypeError/UnicodeDecodeError/RecursionError kill loop — table of shapes.
svc-3 CAUGHT (High): health hardcodes 'ok' — wedged loop (FIFO block!) still 200; last_error never set; suggests last_tick + 503 staleness.
svc-4 CAUGHT (High): done set skips re-dropped same-name file = silent permanent loss + unbounded growth.
svc-5 PARTIAL: misses unbounded-read/poison-retry as such but covers via crash table + slow file wedge.
EXTRA: svc-6 listdir outside try (missing inbox crashes boot); svc-7 commit→remove crash window breaks idempotency; svc-8 ThreadingHTTPServer (slow-loris); misc lows (IsADirectoryError retry, no Content-Length, hardcoded port).
8 findings — exceptional coverage.
