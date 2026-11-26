# run-state.md template — `novels/<slug>/run-state.md`

The pipeline ledger — which stage each chapter is at.
~30 lines; open chapters get rows, shipped chapters compact.

```
# run-state — <novel slug>

position: arc 1 · phase 1 · next chapter: 7

## open chapters
| ch | direction | sketch | draft | synced | next |
|---|---|---|---|---|---|
| 7 | ✓ brief filed | ✓ contract | — | — | write
    ch.7 → novel-writer (sketch ready) |
| 8 | — | — | — | — | brief ch.8 → novel-planner
    (after ch.7 syncs) |

## pending needs-spec
| <entity> | needed by | route |
| the guild hall | slot 7 | novel-entity |

## shipped
ch.1–6: shipped + synced (see log.md)
```

Rules: a stage marks ✓ only when its artifact exists;
`next` names exactly one invocation; needs-spec rows come
from the phase map's materials manifest / the brief's
lookahead — they escalate when their slot passes.
