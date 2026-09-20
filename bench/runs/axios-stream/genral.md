# arm=genral — axios-stream
Finding 1: source stream never closed on pull() throw mid-stream (3 throw sites; WHATWG errored-cancel unreachable; GC nondeterministic).
Finding 2: regresses maxBodyLength/maxContentLength enforcement — fetch.js:385-390 + 576-589 throw sites; download continues; upload stream never destroyed (fd leak for fs streams); unsubscribe only clears signals/timeout (composeSignals.js:36-49) — doesn't compensate.
Finding 3: 9 existing tests fail (5 trackStream + 4 fetchStreamCleanup) — asserts cancel ×1 via vi.waitFor → timeouts; "deliberate prior fix, not dead code".
Minor pre-existing: onFinish throw order in cancel() hook; _onFinish can throw replacing error; non-byte chunks dropped.
Recommendation: revert; why non-await/catch pattern is intentional (delay/mask original error).
