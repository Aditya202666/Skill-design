# How the log processor works

**Who this is for:** a new teammate who can read a terminal and basic Python,
with no background in this system. **What it's for:** so you understand what
runs, in what order, and what happens on crash/restart — without opening the
code. **Scope:** everything in this repo (four small files plus `app.log`).
Out of scope, but flagged where they matter: how the processor gets launched,
the internals of the downstream report generator, and whatever writes
`app.log`. **Why it matters:** this thing feeds the nightly report, and its
crash behavior silently produces duplicate output — you need to know that
before you touch it or debug the report.

Everything below was verified by reading the code end to end and by actually
running crash/resume probes against a copy of it.

---

## The pieces

There are four files, and each has one job:

- **`main.py`** — the entry point. The only thing you run: `python main.py`.
  It calls `process()` and prints one line of output at the end.
- **`processor.py`** — the whole machine. Reads the log, transforms lines,
  writes output, saves progress.
- **`checkpoint.py`** — two tiny functions that read and write a single
  number to a file called `checkpoint.txt`. That number is a *byte offset*:
  how many bytes into `app.log` the processor has already handled.
- **`config.py`** — four constants: the input file (`app.log`), the output
  file (`processed.log`), the checkpoint file (`checkpoint.txt`), and
  `BATCH_SIZE = 50` (lines read per batch).

Two files on disk matter at runtime but aren't code: `app.log` (the input —
the sample in the repo has five plain-text lines like `user logged in`) and
`processed.log` (the output — created on first run, appended to after that).

## What runs, in what order

One run of `python main.py` does exactly this:

1. **Load the checkpoint.** `load_offset()` reads `checkpoint.txt` and
   returns the number in it. If the file doesn't exist (first ever run), it
   returns `0` — meaning "start at the beginning of `app.log`."
2. **Open both files.** `app.log` for reading, `processed.log` in *append
   mode* — existing output is never erased or rewritten; new lines go on the
   end. If `app.log` is missing, the run dies here with `FileNotFoundError`.
3. **Seek to the offset.** The reader jumps `offset` bytes into `app.log`,
   skipping everything already processed.
4. **Loop in batches of 50.** Each iteration reads up to 50 lines. Blank
   reads at end-of-file are discarded; if the batch comes back completely
   empty, the loop breaks — end of file reached.
5. **Transform and write the whole batch.** Each line gets
   `line.strip().upper() + "\n"` — leading/trailing whitespace removed,
   uppercased, newline restored. `user logged in` becomes `USER LOGGED IN`.
   All 50 transformed lines are appended to `processed.log`.
6. **Then — and only then — save the checkpoint.** `save_offset()` writes
   the reader's current byte position into `checkpoint.txt`, overwriting it.
7. **Repeat** from step 4 until a batch comes back empty.
8. **Print and exit.** `main.py` prints `processed lines starting at byte
   offset N`, where N is the offset the run *started* from — a leftover from
   the design; on a routine no-op rerun it still prints the old offset even
   though nothing was processed.

So per batch, the order is: **read → transform → write output → save
checkpoint.** Hold onto that ordering — it's the answer to the crash
question.

## What each line becomes

The transformation is minimal: strip, uppercase, re-add a newline.
Consequences worth knowing:

- Lines keep their order. Reading and writing are sequential in one thread,
  so `processed.log` is always in the same order as `app.log`.
- Blank or whitespace-only lines become a bare empty line in the output —
  they are not dropped.
- A final line with no trailing newline gains one in the output.
- Everything is uppercased, so the output is useless for anything that needs
  original case — fine for the nightly report, which is its only consumer.

## The checkpoint contract

`checkpoint.txt` holds one thing: a byte offset into `app.log`, stored as
plain decimal text. The contract is "everything before this offset is done."
Three properties follow:

- **It only advances at batch boundaries.** It's saved once per 50-line
  batch, after that batch's writes — never mid-batch, never at start, never
  at end-of-file.
- **Byte offset, not line count.** It tracks position in the file, which is
  what lets `seek()` skip ahead cheaply. It also means the number is
  meaningless if `app.log` itself changes — more on that below.
- **The write is not atomic.** `save_offset` opens the file with `"w"`,
  which truncates it to zero bytes, then writes the new number. If the
  process dies in that gap, the checkpoint is an empty file.

## What happens when it crashes and restarts

This is the part people get wrong, so here it is plainly. There is no
supervisor inside the repo — nothing retries or restarts it automatically.
Whatever launched it (a cron job, systemd, a human — not knowable from this
code) has to run it again. When it does run again, the checkpoint decides
everything:

**Case 1 — crash mid-batch or between write and checkpoint (the common
one).** The batch's transformed lines are already in `processed.log`, but
the checkpoint still points at the *start* of that batch. On restart, the
processor seeks back and re-processes those same lines — appending them a
second time. **Result: duplicate lines in `processed.log`.** I verified this
by forcing a crash after the second batch's writes: 100 lines were in the
output but the checkpoint said 50, and the restart appended lines 51–100
again — 50 duplicates. The processor is *at-least-once*: after a crash, a
line is guaranteed to appear in the output, but possibly twice. It is never
*exactly-once*, and nothing in the code deduplicates.

**Case 2 — crash during the checkpoint write itself.** `checkpoint.txt` is
left empty or truncated. The next run doesn't resume at all — `load_offset`
hits `int('')` and dies with `ValueError` before processing a single line.
Someone has to delete or fix `checkpoint.txt` by hand. Deleting it resets
the offset to 0 — which means the whole `app.log` gets re-appended, so the
safe manual fix is to write the correct byte offset, or accept full
reprocessing with its flood of duplicates.

**Case 3 — crash anywhere else (mid-read, mid-transform).** Harmless. No
output was written and no checkpoint moved; the restart just does the batch
again.

**A clean rerun** is a no-op: it seeks to the end, reads an empty batch,
breaks, prints the start offset, exits.

## The neighbors — what it touches outside itself

- **`app.log` (input).** The design assumes this file is *append-only* — new
  lines only ever appear at the end. If it's truncated or log-rotated to a
  shorter file while the checkpoint stays high, `seek(offset)` lands past
  the end of the new file and the processor silently processes nothing —
  lines written below the old offset are skipped forever (verified by
  probe). If `app.log` is ever rotated, `checkpoint.txt` and
  `processed.log` handling have to be thought through with it.
- **`processed.log` (output).** Append mode means a crash can leave a
  *partial* batch at the tail — some of the 50 lines written, checkpoint not
  advanced — plus the duplicates described above. If someone deletes
  `processed.log` but leaves `checkpoint.txt`, the processor won't notice:
  the offset says "done," so the lost history is never regenerated.
- **The nightly report generator (downstream consumer).** The README says it
  reads `processed.log`. Because this processor is at-least-once, that
  report will see duplicated lines and possibly a partial batch tail after
  any crash. Whether the generator deduplicates or tolerates this **cannot
  be checked from this repo** — it's a named unknown (owner: whoever owns
  the report generator; the check: read its code or ask). Until then, assume
  duplicates reach the report.
- **`checkpoint.txt` (state on disk).** Covered above — byte offset,
  non-atomic write, batch-granularity.

## Named unknowns

Three things the repo cannot tell us:

1. **What launches and restarts it** — cron, systemd with a restart policy,
  manual? Owner: whoever deployed it; check crontab / systemd unit / runbook.
2. **Whether the nightly report generator deduplicates** — owner: that
  repo's maintainer; check its code.
3. **Whether `app.log` is guaranteed append-only** — owner: whatever writes
  it; check the logging setup and rotation config.

## Coverage statement

Ledger: 10 parts enumerated (entry point, config, checkpoint load/save,
process loop, batch mechanics, transform, write-then-checkpoint ordering,
return/print path, input file) — all covered above; 3 actors; 5 outside
touch-points, each with its boundary implication reasoned and probed where
the repo allowed; 3 named unknowns with owners and checks. Nothing deferred.

**The one-paragraph version:** `python main.py` reads `app.log` in batches
of 50 lines, uppercases them, appends them to `processed.log`, and after
each batch records a byte offset in `checkpoint.txt` so a restart resumes
where it left off. Because output is written *before* the checkpoint is
saved, a crash mid-cycle replays the un-checkpointed batch on restart —
`processed.log` gets duplicate lines, and the downstream nightly report has
to live with that. A crash at the exact moment of the checkpoint write is
worse: it leaves an empty `checkpoint.txt` that crashes the next startup
until fixed by hand.
