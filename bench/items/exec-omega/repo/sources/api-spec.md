# Northwind Metrics API — specification v3

## 1. Overview

The metrics API serves aggregated pipeline telemetry. All endpoints
are read-only GETs returning JSON. Base URL is configured per
environment; this document covers behavior, not deployment.

## 2. Authentication

Requests carry `Authorization: Bearer <token>`. Production and
staging tokens are distinct credentials; a staging token in a
production-facing config is a policy violation (see `.env.example`
comments).

## 3. Errors

### 3.1 Status codes

- `200` — success, JSON body
- `400` — malformed query parameters
- `404` — unknown route OR no data for the query window
- `500` — internal error; safe to retry once
- `301` — endpoint moved; see §5

### 3.2 No-data behavior

A query whose window contains no matching events returns **`404`**
with body `{"error": "no_data", "hint": "widen the window or check
the pipeline"}`. It does **not** return `200` with an empty body —
clients must branch on the `error` field, not on body emptiness.

## 4. Endpoints

### 4.1 `GET /v3/query`

Current query endpoint. Params: `from`, `to` (ISO dates), `metric`.
Returns `{"events": [...], "count": N}`.

### 4.2 `GET /v3/status`

Pipeline health: `{"state": "ok|degraded|down", "last_run": ts}`.

## 5. Deprecated endpoints

`/v2/query` was deprecated **2026-10-01** and now returns `301`
redirecting to `/v3/query`. Clients still calling it are accruing
redirect overhead and will be cut off at the next API version bump.
Migration is a one-line base-path change.
