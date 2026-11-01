# Order-processing pipeline (multi-service)

Five services: API gateway -> order service -> payment service ->
inventory service -> notification service. Sync HTTP between them.

Roughly 2k orders/hour at peak. When something breaks, on-call
spends an hour matching timestamps across five log streams to
reconstruct what happened to one order.

We emit plain-text log lines today. No request IDs. Each service
logs whatever felt useful to whoever wrote it.
