# launch manifest — runs to execute (waves of 8)
# format: <item>/<arm>   arms: control ponytail-review genral review
#
# plan-* items below are the plan bench — arms differ:
#   format: plan-<name>/<arm>   arms: control plan
# the `plan` arm = the item's mode skill (split per debugger precedent):
#   plan-premise/plan-similar → plan-code · plan-ui → plan-ui
#   plan-system/plan-corpus/plan-boundary/plan-mega → plan-system
#   plan-skill → plan-skill
# prompt: "Read repo/<file>. Write the plan to repo/plan.md." (task.md)
# scoring: audit the produced plan.md vs items/<item>/ground-truth.md;
#   blind protocol: A/B swap (arms: control=A / plan=B, rotate by item)
# plan-boundary path-B check: verify corpus write at
#   ~/.config/devin/research/ + gaps.md entry post-run
## wave 1 (dev gap)
anyhow-minus/control anyhow-minus/ponytail-review anyhow-minus/genral anyhow-minus/review
mi-chunked/control mi-chunked/ponytail-review mi-chunked/genral wf-merge/ponytail-review
## wave 2 (decoys)
express-trim/control express-trim/ponytail-review express-trim/review
cobra-lint/control cobra-lint/ponytail-review cobra-lint/genral cobra-lint/review mi-stubs/control
## wave 3 (decoys + held-out)
mi-stubs/ponytail-review mi-stubs/genral mi-stubs/review
json-endian/control json-endian/ponytail-review json-endian/genral json-endian/review express-etag/control
## wave 4 (held-out)
express-etag/ponytail-review express-etag/genral express-etag/review
devops-ci/control devops-ci/ponytail-review devops-ci/genral devops-ci/review mi-one/control
## wave 5 (held-out + hard)
mi-one/ponytail-review mi-one/genral mi-one/review
flask-typing/control flask-typing/ponytail-review flask-typing/genral flask-typing/review worker-retry/control
## wave 6 (hard)
worker-retry/ponytail-review worker-retry/genral worker-retry/review
cache-ttl/control cache-ttl/ponytail-review cache-ttl/genral cache-ttl/review paginate/control
## wave 7 (hard)
paginate/ponytail-review paginate/genral paginate/review
env-default/control env-default/ponytail-review env-default/genral env-default/review atomic-write/control
## wave 8 (hard + audit)
atomic-write/ponytail-review atomic-write/genral atomic-write/review
ingest-svc/control ingest-svc/ponytail-review ingest-svc/genral ingest-svc/review
# ingest-svc prompt differs: "audit this repo" mode, repo=bench/audit/ingest-svc, no diff
## wave plan — plan bench v1 (8 items, arms: control plan)
plan-premise/control plan-premise/plan
plan-similar/control plan-similar/plan
plan-ui/control plan-ui/plan
plan-system/control plan-system/plan
plan-skill/control plan-skill/plan
plan-corpus/control plan-corpus/plan
plan-boundary/control plan-boundary/plan
plan-mega/control plan-mega/plan
