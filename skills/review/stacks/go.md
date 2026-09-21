# stacks/go.md — Go hunts

The house bug: **slice aliasing** — `append` on a sub-slice writes into the
caller's backing array when spare capacity exists (os.Args and `Traverse`
slices are the classic victims). Copy before you append to a shared array.

- Errors: `err` shadowed inside a block (`:=` in `if`/`for`), error
  checked on the wrong call, `errors.As`/`Is` vs `==`, wrapped errors
  string-matched on `.Error()`, `_ =` discarding a load-bearing error,
  `defer` swallowing a close/rollback error.
- Goroutines: leaked on unbounded channels, `WaitGroup` `Add` inside the
  goroutine (race), loop-variable capture (pre-1.22 semantics and any
  surviving aliasing), writes racing on shared maps/slices, `time.After`
  in loops leaking timers.
- Channels: send on closed panics, close responsibility unclear, `select`
  without default blocking forever, unbuffered vs buffered assumptions.
- `defer` in loops accumulating (files/rows held open until function
  end), `defer` order surprising on early returns.
- `nil` interface vs nil pointer (`(*T)(nil)` != nil), nil-map writes
  panic, nil-slice vs empty-slice JSON asymmetry (`null` vs `[]`).
- Maps: iteration order random — logic that accidentally depends on it;
  concurrent access without sync.
- Strings/bytes: `[]byte(s)` copies vs aliasing, `range` over string
  yields runes not bytes, `strings.Trim*` cutsets vs `TrimPrefix`.
- `time`: `time.Now` vs monotonic for deadlines, `time.Parse` layout
  gotchas, `Ticker`/`Timer` not stopped.
- `context`: not propagated, `WithCancel`/`WithTimeout` cancel never
  called (goroutine + timer leak), values used as a grab-bag.
- `json`/`xml` tags: `-` vs missing tag, `omitempty` dropping `0`/`""`/
  `false` (documented intent?), unexported fields silently skipped.
- `io`: `Read` may return less than the buffer — must loop or use
  `io.ReadFull`; `Close` errors on writes; `http.Response.Body` not
  closed/drained (keep-alive poisoning).
- `copy()` on overlapping slices; `fmt.Sprintf("%v", err)` losing wrap;
  `sort.Slice` comparators that aren't strict-weak-ordering.
