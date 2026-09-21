# stacks/config-ops.md — Config / ops / infra hunts

The house bug: config IS code — it shapes behavior the diff can't see.
Read it as logic: what does this value *make happen*?

- **YAML**: the Norway problem (`no`/`on`/`yes`/`off` → booleans),
  unquoted `2026-11` → date/octal, anchors merging keys you didn't see,
  multi-doc vs single-doc, `|` vs `>` block folding eating newlines,
  env interpolation `${VAR}` vs `${VAR:-default}`.
- **Reverse proxy path semantics**: `proxy_pass` with vs without trailing
  slash/URI — `location /api/ → upstream/` strips the prefix (is the
  backend expecting it?); `location` matching order (prefix vs regex vs
  `=`), headers not forwarded (`Host`, `X-Forwarded-*`, websocket
  upgrade), buffer/timeout defaults.
- **Health checks**: what exits 0 vs what's actually healthy — `curl`
  without `-f` counts 500s as success; checking `/` when `/health` is
  the real signal; no `start_period`/retries → cold-start kills;
  `depends_on` ordering without condition.
- **Env/secret flow**: vars renamed in one place only, secrets in env
  (leak to logs/`ps`/crash dumps), missing-from-prod vars (present in
  dev → "works locally, no-ops in prod"), typed values from strings
  ("false" is truthy).
- **CI/CD triggers & guards**: `pull_request` + secrets/prod deploys =
  unreviewed code to prod; `if:` guards removed as "simplification";
  `continue-on-error` on gates; cache keys poisoning across branches;
  `permissions:` wider than needed; unpinned actions (`@latest`, `@main`
  vs SHA); concurrency groups missing (two deploys racing).
- **Containers**: `latest` tags (mutable → unreproducible + unrevertable),
  restart policies vs healthchecks, resource limits absent, root user,
  volumes shadowing image content, `privileged`, ports exposed beyond
  need (`0.0.0.0:5432` = database on the internet).
- **Migrations/schema files**: ordering vs app deploys (old code + new
  schema must coexist during rollout), irreversibility, lock ordering,
  `IF NOT EXISTS` masking drift, backfill cost unbounded.
- **IaC (tf/k8s/ansible)**: `-auto-approve`, destroy/recreate on
  in-place-able changes, state-file exposure, missing `lifecycle`
  prevent-destroy, CIDR/ACL widening (`0.0.0.0/0`), replica counts,
  resource requests vs limits skew.
- **Scheduled jobs**: cron timezone assumptions, overlap without locking
  (flock/singleton), missed-run behavior, DST gaps.
