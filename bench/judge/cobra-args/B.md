# arm=control — cobra-args

Blocker 1: append(finalArgs,"--") mutates caller's backing array (corrupts os.Args).
Trace: Traverse/Find return sub-slices of input (851,857,859,763,771,747) → trimmedArgs=args[:len-1] shares array, cap>len → append writes "--" at args[len-1] = os.Args slot (os.Args[1:] at command.go:1106; DisableFlagParsing → argWoFlags verbatim 964-965; getCompletions 243). Also SetArgs callers.
Case: TestCompletionDoesNotMutateOsArgs completions_test.go:4076-4128 → os.Args[2] becomes "--" → fails. Non-Traverse variant: `prog __complete -- -x` overwrites "-x" via argsMinusFirstX:747.
Note: only the ret path (740-743) produces fresh slice; mutation invisible to completion output → insidious.
Recommendation: keep copy; alt fix slices.Clone at 372.
