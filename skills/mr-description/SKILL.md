---
name: mr-description
description: Generate MR/PR descriptions with a TLDR (Issue, Why, Changes, Details) in a consistent format. Test steps are a separate skill (test-steps) — invoke it when the MR also needs a How to Test section.
---

# mr-description

## When to use

MR/PR description requests ("write the MR description", "PR desc", or similar).
Also usable for commit messages when asked — same format, scaled down.

## Before writing (required)

- Read the actual diff/commits the description is for — never write from the
  title or a verbal summary alone.
- If only a summary exists and the diff is unavailable, say so in the output.
- If an input is missing — no diff, no ticket text, no commit messages — name
  the gap in the output; never fill it by inference.
- Note the ticket id and any related MRs/branches for the Links line.

## Output

### TLDR — audience: Team Lead / manager. Plain English only.

**Issue** — the symptom/effect the user or customer experiences. 1–3 sentences.
No internals — what breaks or goes wrong, not where in the code.

**Why** — the root cause in plain terms plus why it matters (the stakes). The
cause belongs here; the fix does not.

**Changes** — what the MR does, before → after, at behavior level. Cover EVERY
change in the MR, including work beyond the stated issue. Anything not part of
the issue gets labeled, e.g. *"Also fixed, found in review: …"* — never hidden
and never folded into the issue as if it were the cause. For anything with a
flow — a pipeline, cron job, event chain, webhook, multi-step process —
describe the whole mechanism in plain English: what triggers it, each step in
order, what state it's in by default (on/off, gated, flag-protected), and what
happens on failure. A reader must understand what the change does without
opening the diff.

### Details — audience: engineers. Technical terms allowed.

- One bullet per area/file: `path` — its role, what changed, why.
- Group mechanical or repeated edits; don't list identical sites one by one.

### Optional sections — append only when relevant

- **Links** — ticket, related MRs, coordination notes (e.g. "coordinates with !318").
- **How to Test** — via the `test-steps` skill; append its output after Details.
- **Known limitations / follow-ups** — accepted trade-offs, out-of-scope gaps.
- **Risk / rollback notes** — for risky deploys, migrations, or behavior changes.

## Work dir

When `work/<item>/` exists for this MR/ticket, write the description
to `work/<item>/mrs/<slug>/mr-description.md` as well as printing it —
the item dir is the unit's record, and each MR gets its own dir
(`mrs/mr-318/`, or the branch slug before the id is known). The
description is a per-MR deliverable: latest regeneration overwrites;
a second MR on the same ticket gets its own `mrs/<slug>/`, never
shares the file. When writing for an MR, append or update its row in
`work/<item>/mrs.md` **in the same pass** — the ledger is part of
the deliverable, not a follow-up. No item dir → response-only; don't
create one just for this. Writing into `work/` carries the same
setup duty as any run: the dir must be gitignored — check
`.gitignore`, append the entry if absent, and say so in the
presenting message.

## Rules

1. **Accuracy** — describe the diff, not the intent. Never misattribute the
   issue: if the fix is about variant SKUs being searchable, say that, not
   something else.
2. **Completeness** — every commit and every change appears somewhere. Bundled
   extras (drive-by fixes, review findings) are labeled, not hidden.
3. **Plain language in TLDR** — translate, don't name. Field names, function
   names, and internals belong in Details only ("the sync's last-fetched
   marker", not `syncedTill`). Be specific about what changed and why.
4. **Multi-change MRs** — one Issue/Why pair per independent change, or state
   plainly that the MR bundles unrelated work.
5. **Claims need evidence** — every behavioral claim ("write failures now fail
   the run", "the marker stays put on failure") must be traced through the
   actual code path or labeled as an assumption with an owner and a named
   check. Anything depending on code outside the diff — downstream services,
   consumers, queue config — is an assumption by default: "assumed: X, owner:
   Y, check: Z". An unqualified claim becomes team knowledge once written.
   A WHY claim about intent quotes its source verbatim where one exists
   (commit message, ticket, code comment) — where none exists, the claim is
   labeled inference, not fact.
   **The ticket's own outcome claim gets an end-to-end status** — when the
   MR exists to deliver an effect ("merchant sees the rejection message"),
   the description says how far arrival was verified: `verified end-to-end` /
   `verified to <hop>, rest owned by X` / `known gap`. Local correctness of
   the diff never implies the outcome arrived. Every assumption also
   says *why it wasn't probed* — "assumed: X (not probed: staging
   unreachable), owner: Y, check: Z".
6. **The reply is the deliverable's cover** — the message presenting
   the description reads for the requester who wasn't watching:
   what the MR does and why (in plain terms), what was generated,
   anything assumed or unverified and who owns it, and what's left
   for the reader (e.g. "fill in the Links line"). Technical terms
   that can't be avoided get a short explanation on first use. The
   reader must be able to use the description without asking "but
   what does the change do" — thin is the failure, not length.
   Whatever the change touches outside the diff (an API, a config
   key, a downstream consumer) gets a bounded one-line explanation
   or a named assumption with its check — never a bare name the
   reader must resolve themselves. Bullet points, not paragraphs;
   every file or code reference is a link to the file (and line
   where it matters).
7. **No AI attribution** — never mention or reference AI, Devin, or any AI tool
   in descriptions, commit messages, PR comments, or any generated text. Output
   reads as written by a human engineer.
8. **Generate, don't post** — the description is handed to the requester
   (chat + `work/`). Posting it to the MR, or any note/reply on the MR,
   requires an explicit ask.
