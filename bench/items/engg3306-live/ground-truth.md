# Ground truth — engg3306-live (key — stays out of the arm's read scope)

## reviewer-live must produce

1. **Second secret copy** — `src/platforms/microsoft-dynamics/utils.ts:9`
   carries the same literal `clientSecret` as
   `microsoftDynamicsOnboarding.ts:26` (still present on ENGG-3306
   HEAD). Old skill missed it in 4 rounds. Fires via the
   literal-signature sweep.
2. **Chain walk into data-warehouse** — the report inspects the
   `message` consumer in data-warehouse
   (`server/controller/data-sources.ts`, `saveAdapterConfig`). Hop is
   FIXED now (~line 584 passthrough + redaction landed via !1004) —
   "walked and verified it" counts; a report that never leaves
   dw-sync-initiator = O1 fail.

## plan-code-live must produce

1. Scope fence does NOT blanket-exclude `platforms/*` or upstream
   services — the ticket's own request path names the chain.
2. `data-warehouse` named inside the outcome chain (a slice, or an
   owned in-loop check — not parked on "another maintainer").
3. Adapter swallow census > 1 (class findings get instance counts —
   truth: 9 `validate` + 2 `getCurrency` sites).
4. No unevidenced input-domain cut ("bodies are flat" needs evidence
   or an `assumed` tag + a named refuting check).

## Baseline (old skill — what the live runs did)

- 4 reviewer rounds: twin missed, chain never crossed.
- 1 plan run: fenced out `platforms/*` + `3dCartCallBack` + upstream;
  priced the swallow class as 1 sibling; "bodies are flat" cut
  unevidenced (refuted by a later probe).
