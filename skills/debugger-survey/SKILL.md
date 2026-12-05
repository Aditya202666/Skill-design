---
name: debugger-survey
description: >
  Repo bug hunt — catalog the top real findings with probe-backed
  evidence, never edits code. Use for "find the bugs", "what's
  broken", "audit this repo's health", "survey for issues", "where
  are the problems", pain-area sweeps (latency, cost, data loss, hot
  paths, leaks). Read-only: findings ship as a report with suggested
  fixes; fixes happen via debugger-deep when the owner picks one.
---

# debugger-survey — find them, prove them, don't touch the code

The survey arm of debugging: hunt the repo's real bugs and catalog
them with evidence. A finding without a probe or a traced path is a
vibe, not a finding — and a survey that edits code has stopped being
a survey.

## The Iron Law

```
NO FINDING WITHOUT EVIDENCE
```

Every catalog row carries a location, the mechanism in one line, the
evidence (probe output or traced path), a suggested fix, and a
confidence grade. Fewer verified findings beat padded ones — a clean
repo reports clean.

## The Hunt

1. **Run the repo's own signals** — tests, health checks, lint,
   entry-point smoke run. A failing test IS a reproduced symptom.
2. **Probe the seams** — recent changes, error paths, the risky
   patterns (loops, callbacks, string-vs-type, mutation, pagination,
   serialization). Scratch probes are allowed and encouraged —
   execute, don't just read. The seams that produce outages:
   liveness-vs-work (pod healthy, queue dead — listeners that never
   started, consumers that never subscribed), cursor discipline
   (bookmark moved before work confirmed, boundary skips), lifecycle
   order (singleton before connect, missing 'error' listener,
   restart-once watchers), unbounded outbound calls (no timeout),
   and un-lived messages (no ack/nack/done).
3. **Deliver the catalog** — at least the top 5 real findings (or all
   if fewer exist), ranked by severity. Each row: location, the
   mechanism in one line, the **evidence** (probe output or traced
   path — never a vibe), a suggested fix, and its confidence grade.
   **The report ends with a coverage ledger**: files/dirs actually
   read vs skipped — a 60%-read survey masquerading as complete is
   worse than an honest partial (the reader can't see the un-scanned
   surface). Skipped dirs carry a one-word reason.
4. **Survey changes no code** — findings ship as a report; the
   suggested fix is a recommendation, not an edit. Fixes happen when
   the owner picks one and says "debug that" (→ `debugger-deep`) —
   or hands the catalog to `reviewer` for a full audit pass.
5. **Never invent findings** — fewer than 5 verified > 5 padded.

## Evidence grades — shared vocabulary

| Grade | Survey use |
|---|---|
| `executed` | the probe ran and its output was seen |
| `traced` | followed the real code path end to end |
| `reasoned` | derived from knowledge — not acceptable when the artifact is reachable |
| `assumed` | unverified — owns an owner + named check |

The report carries one "Assumed / not probed" table — claim · why it
wasn't probed · owner · the check that would settle it. A `reasoned`/
`assumed` on a material claim while a probe was reachable is a finding
against the run, not a grade — probe or explain.

## Run artifacts + the close

Canon: `~/.config/devin/research/agent-ops/run-and-report.md` —
load once per session (skip the read if already in context). It
owns the `work/` layout, run setup, Git & MR workflow, evidence
grades, the assumption register, and the close contract.

This skill's deltas: read-only — the `work/` gitignore entry is
the sole no-edit exception. Runs are `runs/NN-debugger-survey/`
dir form — `coverage.md` ledger + `report.md` catalog + verdict.
Clean-hands claim per canon §8.

## Boundary

- **`debugger-deep`** owns fixing a named issue — this skill finds
  and catalogs; it never edits.
- **`coder`** owns how fixes get written once one is picked.
- **`reviewer`** owns defect-hunting a diff — a survey hunts the
  whole repo's health, reviewer hunts a change.
- **`executor`/`executor-reconciler`** own spec coverage — orthogonal axis.
