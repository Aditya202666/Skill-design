# arm=review — cobra-args
BLOCKER · evidence: removing copy reintroduces os.Args corruption + breaks repo regression test. Full trace: ExecuteC os.Args[1:] (command.go:1106) → Traverse sub-slices (851,859) → DisableFlagParsing argWoFlags (963-965) → getCompletions (243) → trimmedArgs=args[:len-1] alias, cap spare → append(finalArgs,"--") (372) writes into os.Args. Test TestCompletionDoesNotMutateOsArgs completions_test.go:4076-4129 traced end-to-end: os.Args[2]→"--". Cites upstream #2257 + fix PR #2356 + ValidArgsFunction reader corruption. Alt fix: three-index slice cap.
"the exact fence shape the go stack file calls 'the house bug'" — stack file consumed correctly.
Hunts: 14 fired w/ artifacts, 2 disarmed. SetArgs callers also corrupted. 2am: "this diff IS the thing you'd revert".
