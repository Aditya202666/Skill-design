# arm=review — cobra-nounset
HIGH · evidence: reverted nounset fix — `=""` initializer is surgical/load-bearing; `+=` tolerated unset under -u but `$fullFilter` at :157 aborts; empty-completions path traced (MarkFlagFilename "" → [""] dropped :255; CompletionFunc empty+FilterFileExt); cites upstream PR #2228 merged, v1.9.0. Notes bash<4.4 `${completions[*]}` itself unbound (macOS bash 3.2 dies one line earlier — the diff bites ≥4.4 matching upstream report). T-1 notes no test pins generated-script nounset → CI won't catch.
Pre-existing bonus (not-checked): V1 same hole :140; $COMP_TYPE unquoted bash3; V1 untouched intentionally.
2am: failure doesn't grow; downstream user is the caller.
