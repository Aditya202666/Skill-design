# How the log processor works

A plain-language walkthrough. No code reading required.

## What it is

A small single-run Python script (not a daemon — you run it, it finishes, it exits). It reads `app.log`, upper-cases every line, and appends the results to `processed.log`. A tiny checkpoint file (`checkpoint.txt`) remembers how far it got so a rerun picks up where it left off instead of starting over. Downstream, a nightly report generator consumes `processed.log`.

## The pieces

- `main.py` — entry point. Calls `process()` and prints the byte offset it started from.
- `processor.py` — the actual work: `transform()` (strip + upper-case + re-add newline) and `process()` (the read/transform/write loop).
- `checkpoint.py` — two helpers: `load_offset()` reads a byte offset from `checkpoint.txt` (returns `0` if the file doesn't exist); `save_offset()` overwrites the file with a new offset.
- `config.py` — file names and `BATCH_SIZE = 50`.
- `app.log` — the input. Currently 5 short lines.

## What runs, in order

1. `python main.py` → `process()` is called.
2. `load_offset()` reads `checkpoint.txt`. No file → offset `0` (start of `app.log`).
3. `app.log` is opened for reading; `processed.log` is opened in **append** mode — it is never truncated, so output accumulates across runs.
4. The reader seeks to the saved byte offset.
5. Loop:
   a. Read up to 50 lines (one batch).
   b. Drop the empty strings that `readline()` returns at end-of-file. If nothing is left, stop — we're at EOF.
   c. For each line in the batch: strip whitespace, upper-case it, write it to `processed.log`.
   d. **Only after the whole batch is written**, save `src.tell()` — the byte position just past the last line read — to `checkpoint.txt`.
6. Repeat until EOF, then return the starting offset so `main.py` can print it.

So one batch = up to 50 input lines → 50 output lines → one checkpoint write. With the bundled 5-line `app.log`, a fresh run produces 5 upper-cased lines in `processed.log` and a checkpoint at end-of-file.

## What happens when it crashes and restarts

The checkpoint is only updated **between** batches, and the offset saved is the position *before the next batch starts*. That gives you **at-least-once** processing, not exactly-once:

- **Crash mid-batch (or right after the batch's writes, before `save_offset`)**: the checkpoint still points at the start of that batch. On restart, the entire batch is re-read and re-appended — including lines that were already written before the crash. Result: **duplicate lines in `processed.log`**. Nothing deduplicates them; the downstream report generator just sees them twice.
- **Crash cleanly between batches**: resume is exact — no loss, no duplication.
- **Checkpoint file missing but `processed.log` exists** (e.g., someone deleted `checkpoint.txt`): offset resets to 0 and the whole `app.log` is re-appended → the entire output is duplicated. The checkpoint and the output file have to be treated as a pair.
- **`app.log` rotated or truncated while the checkpoint stays high**: the saved offset may point past the new end of file. `seek` succeeds, reads return nothing, and the run silently processes zero lines — new log content is skipped until the offset is reset manually.
- **Crash while writing `checkpoint.txt` itself**: `save_offset` truncates the file then writes it. A crash in that window can leave an empty or corrupt checkpoint, and the next `load_offset()` will raise `ValueError` on `int("")` — i.e., it fails fast on startup rather than resuming.
- **`app.log` grows between runs**: that's the happy path — the next run picks up exactly the new tail.

## Things a new teammate should know

- It's **append-only and batch-atomic at the checkpoint level**: safe to rerun (idempotent only between batch boundaries), but duplicates on mid-batch crashes are by design — if the nightly report cares about duplicates, dedupe there or key on line content.
- Offsets are **bytes**, not line numbers — that's why `src.tell()` is used instead of a counter.
- One quirk: it always does one extra empty batch read at EOF before breaking — harmless.
- `main.py` prints the *starting* offset, not the number of lines processed — don't read it as a progress count.
- To reset and reprocess everything: delete `checkpoint.txt` **and** `processed.log` together. Deleting only one guarantees either full duplication or skipped input.
