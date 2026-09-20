# arm=control — cobra-nounset
Blocking/High: `fullFilter: unbound variable` under set -o nounset when completions empty. Trace: completions array empty via __extract_activeHelp dropping blank lines (:255); MarkFlagFilename(name,"") stores [""] → blank line discarded → empty; custom CompletionFunc returning nil+FilterFileExt same. `+=` tolerated unset under nounset but `$fullFilter` at :157 aborts; cascades filteringCmd unbound :158-159. Cites upstream PR #2228 verbatim fix (goreleaser repro).
Low 2: no functional benefit; V1 lacks initializer but upstream fixed only V2 intentionally.
Bonus pre-existing: same nounset class at :164 `subdir=${completions[0]}` on empty array (FilterDirs) → suggests ${completions[0]-}.
