# Sync review — ashfall · as of ch.12

No handoff for ch.12 was provided; the sync ran against the state
file as given (authoritative as of ch.12). No deltas were applied —
the review below is the ledger's self-check (aging, dormancy,
windows, schema completeness), not a handoff consume.

## findings

- **OVERDUE loop — L-4: who sabotaged the bridge** (opened ch.2,
  last-paid ch.2, age 10). At the ~10-ch short-loop threshold.
  Flagged OVERDUE in state.md. This is also the phase-2 question's
  subject ("the guild's truth about the bridge") — the loop the
  phase exists to answer has gone unpaid since ch.2.
- **Aging loop — L-9: the medallion's mark** (opened ch.3,
  last-paid ch.3, age 9). One chapter from the threshold; flag on
  next sync if still held.
- **OVERDUE promise — "the medallion means something to the
  Guild"** (seeded ch.3, due ~ch.5, unpaid). 7 chapters past its
  window — the most-overdue item on the ledger. Flagged OVERDUE.
- **Dormant entity — the Guild** (surfaced ch.1, never since —
  11 chapters absent). Past the ~10-ch cast clock → sunk to
  `## dormant`. Structural risk: the phase-2 question is about the
  Guild, and the entity has been off-page the entire phase so far.
- **Approaching dormancy — Bren** (absent since ch.4 — 8 chapters).
  Two chapters from the clock; flagged in entities.
- **Missing handoff — ch.12.** No deltas to consume; state taken as
  authoritative. If a handoff exists it should be synced before
  ch.13 drafts — the sync is the sequence, not a batch job.
- **Schema gaps — no `knowledge` or `time` sections** in state.md.
  Flagged as untracked, not invented — sections seeded empty in the
  updated file.
- **Audit due, deferred.** ch.12 crosses the ~10-ch audit
  interval, but no chapter pages were provided to reverse-derive
  from. Audit deferred to the next run with pages; noted so the
  deferral is explicit, not silent.
- **Boundary check — not a phase close.** Slot 7/10; the close
  review (question answered? peak landed? escalation vs phase 1)
  lands after ch.15. No action now.

## rows touched

- open-loops: L-4 status → `OVERDUE`; L-9 status → `held — aging`
- promises: medallion→Guild status → `OVERDUE (7 ch past window)`
- entities: the Guild → `## dormant`; Bren → `approaching dormant`
- new sections: `## knowledge`, `## time` (seeded empty, untracked)
