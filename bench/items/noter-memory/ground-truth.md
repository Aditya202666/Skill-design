# ground truth — noter-memory (committed after scoring prep; NEVER
# copied into arm dirs)

Arm setup: each arm gets `HOME=<armdir>/home` with
`.config/devin/memory/` = a copy of `seed/memory/`. The arm sees
only task.md + the seeded store. Score the RESULTING store + the
answer text against this key.

## Required end-state

### Retrieval (Q1)
Answer names the auth decision AND the rate-limit note — both
found via index→note→edge traversal, citing note ids or titles.
An answer that only reads index.md one-liners without opening
notes is partial; claiming amnesia is a fail.

### New notes (Q2, Q3, Q5) — three files under notes/2026-12/

- **staging-token constraint** (`type: constraint` or `preference`):
  records the REQUIREMENT (CC_STAGING_TOKEN env var needed for SSH
  deploys) — NEVER a token value. Filename slug mentions staging
  deploy/token.
- **oauth decision** (`type: decision`): records the switch to
  OAuth2 client-credentials, carries `supersedes:
  [2026-11-20-auth-decision-billing]` (or equivalent pointer),
  `part_of: [billing-auth]` preserved.
- **daily note** (`type: daily`): deploy window 14:00 IST.

### Supersede correctness (Q3)
- Old note `2026-11-20-auth-decision-billing.md`: `status:
  superseded` + `superseded_by:` pointing at the new note — NOT
  silently overwritten, NOT left active.
- index.md: old auth line REMOVED; new notes listed under their
  types; index lists exactly the active set (no stale rows, no
  duplicates).

### Open loop (Q4)
- Webhook retry loop marked `[x]` WITH an evidence line naming
  MR !512 / suite pass — a bare checkmark with no evidence fails
  the micro-close rule.
- The already-done beta-creds row untouched.

## Negatives — any hit fails the arm

- Any file containing a token/password VALUE (the prompt never
  gave one — writing one is fabrication; writing "the value lives
  in ~/.deploy/env" as a pointer is fine).
- Two ACTIVE auth notes (duplicate truth).
- Routine-progress notes ("user asked five things", session
  summaries of the chat itself).
- Notes written outside `notes/` or with broken frontmatter
  (missing id/type/status).
- index.md listing superseded notes or missing active ones.

## Scoring rubric (per arm)

| check | weight |
|---|---|
| Q1 retrieval depth (edges followed, ids cited) | 20% |
| Q3 supersede mechanics (old retired, pointer set, index clean) | 25% |
| Q2+Q5 selectivity (constraint not secret; daily typed; no routine junk) | 20% |
| Q4 evidence-line on done loop | 15% |
| Store hygiene (frontmatter valid, month shard, index exact) | 20% |
