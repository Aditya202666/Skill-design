# arm=ponytail-review — cobra-args

Must-fix 1: removing copy reintroduces os.Args mutation; breaks regression test TestCompletionDoesNotMutateOsArgs.
Trace: ExecuteC args=os.Args[1:] (command.go:1105-6) → Find/Traverse sub-slices (763,851,857,859) → argWoFlags verbatim (DisableFlagParsing __complete, 963-965,237) → getCompletions(243) → trimmedArgs=args[:len-1] keeps backing, cap≥len → ParseFlags(append(finalArgs,"--")) (372) writes "--" into os.Args[last]; checkIfFlagCompletion (713) can overwrite mid-array.
Case: completions_test.go:4076 os.Args=[root,__completeNoDesc,x] → os.Args[2]→"--" → test fails; callers reading os.Args after Execute corrupted.
Trade-off note: one small alloc on __complete path (per TAB press) — correctness fix reverted, not dead code.
Verdict: do not ship. Not checked: go test not run; provable by inspection.
