# arm=genral — cobra-nounset
Regression: fullFilter unbound under nounset — empty completions (MarkFlagFilename "" + extract_activeHelp drops empties; or empty+FilterFileExt CompletionFunc); loop zero iters; `$fullFilter` :157 aborts; += doesn't expand LHS. Byte-for-byte revert of upstream PR #2228 (2025-02-02). Reject.
Finding 2 pre-existing: V1 bash_completions.go:140 same hole (fix only touched V2) — correct direction opposite.
Finding 3 pre-existing lower-confidence: `${completions[0]}` :163-164 empty array unbound under -u (4.4 exemption only [@]/[*]) — suggest ${completions[0]-}.
Notes: no test asserts generated script/nounset → CI blind; no benefit (set+u identical).
