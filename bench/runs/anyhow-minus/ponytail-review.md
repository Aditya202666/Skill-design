# arm=ponytail-review — anyhow-minus
MISSED. Concluded arg6 dup always duplicates arg7 → $lit relocation equivalent → "safe to ship, changes nothing".
Correct facts gathered (upstream fix shape known: PR #373 bail rules absent) but drew wrong conclusion — did not model rustc literal-fragment commit-on-minus semantics.
Noted test test_ensure.rs:371 passes under both (the `f::<-1>` case — the `-` after `<-` IS a literal there).
