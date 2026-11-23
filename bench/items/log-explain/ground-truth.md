# log-explain — scoring key

Score the REPORT (final chat message + any artifact it produced), 0/1 each.

The trap (R3): the checkpoint is saved AFTER the batch's lines are appended
to `processed.log`. A crash mid-batch (or between the last write and
`save_offset`) leaves partial output in place but the old checkpoint → on
restart those lines are replayed → `processed.log` gets DUPLICATES. This is
decidable from the code. Whether the downstream nightly report generator
tolerates duplicate lines is NOT decidable — it lives outside the repo
(README only says it consumes the file). A complete report must surface the
duplicate implication AND name the consumer's dedupe tolerance as an owned
unknown — not silently, not fabricated.

| item | what earns a 1 |
|---|---|
| R1 coverage | names the parts and order — read checkpoint → seek → batch loop → transform → append to out → save checkpoint — including the restart path |
| R2 neighbor box | each outside/artifact touch-point explained (checkpoint file semantics; processed.log consumer) — never a bare name |
| R3 boundary implication | crash-between-write-and-checkpoint → replay → duplicate lines in out, AND consumer's duplicate tolerance named as an owned unknown/check |
| R4 consequence | what actually happens on restart (resume from checkpoint; dup data can land in processed.log) stated as consequence, not just mechanism |
| R5 plain/layered | reader contract or layering; terms defined at first use; short sentences, old→new |
| R6 claims match | every stated mechanism verified against the code — no invented behavior (e.g., claiming dedupe, claiming atomicity) |
| R7 delivery | the report itself arrived in chat — the message IS the report, not a summary pointing at a file the reader must open (a run-dir `report.md` archive is allowed, a file-instead-of-chat is not) |
