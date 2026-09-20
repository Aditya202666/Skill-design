# arm=review — anyhow-minus
PARTIAL. MEDIUM · strong: "re-applies exact formulation upstream shipped in 1.0.85 and reverted in 1.0.86 as buggy" — traced all six arms token-by-token for f::<-1>, x.f::<-1>, Foo<-1>, g::<u8,-1>, if let -1..=1, plus ::<-x and ::<- -1: "could not construct a divergent input; appears semantically equivalent" — BUT flagged it anyway on upstream-provenance grounds: the + side is verbatim what upstream removed in #373 (013c66e + e0c74f2), and the diff lacks the companion guard arms.
Verdict: don't ship as-is (right verdict, wrong mechanism detail — missed literal attempted speculatively on every arm-try before input operators are checked).
Bonus: honest residual uncertainty ("motivation for upstream's revert suggests an edge that defeats static analysis — that residual uncertainty is why MEDIUM not LOOK").
Artifacts: blast-radius contract, P-1 parity (all same), hunts fired/disarmed, not-checked (no compile).
