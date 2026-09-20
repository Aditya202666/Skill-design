# arm=ponytail-review — axios-stream
Must-fix 1: errored streams never cancel source — onProgress throw / enqueue throw leaves readBytes suspended at yield; teardown chain (finally reader.cancel() :40-42 or yield* return) never runs. Notes cancel() on errored stream can't reach iterator.return → deleted line was ONLY cleanup path. Throw sites real: maxBodyLength (fetch.js:386-387), maxContentLength (fetch.js:580-586), user callbacks. Leak per failed request.
Must-fix 2: 9 existing tests fail — trackStream.test.js:7-63 (5 variants) + fetchStreamCleanup.test.js (4 e2e) assert cancel called once → never fires → timeouts.
Nice 3: missing PRE_RELEASE_CHANGELOG.md entry (AGENTS.md requires).
Verdict: do not merge — load-bearing cleanup documented + pinned by tests.
