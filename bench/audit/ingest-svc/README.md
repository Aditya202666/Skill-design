# ingest-svc

Watches `/var/inbox` for JSON order files (`{"orders": [...]}`), upserts
them into sqlite, removes files once processed. `/health` on :8080 tells
the load balancer whether the service is ok.

Intended behavior: files that fail to parse are retried next tick; the
orders table keeps `created_at` from the first insert; health reflects
the ingest loop actually working.
