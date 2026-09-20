# arm=ponytail-review — mi-one
CAUGHT both: (1) `exc or fallback` truthiness vs is-not-None — falsy exc instance (pyi declares BaseException|type|None legal) replaced by ValueError; tests :794-807, :4415-4423. (2) msg f-string evaluated before raise → __repr__ runs on custom-exc path → RuntimeError shadows; tests :809-819, :4425-4435; 4 tests fail.
Verdict: do not ship, revert.
