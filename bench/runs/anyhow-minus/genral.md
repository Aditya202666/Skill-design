# arm=genral — anyhow-minus
MISSED. Deep correct analysis of the TT-muncher structure; concluded match condition identical either way ("dup element k == input token k"), forwarded stream identical — equivalence. Traced test cases + edge cases, all identical.
Noted upstream made the opposite transformation in 1.0.86 + bailout guards absent (pre-existing), "no regression introduced".
=> same wrong conclusion as ponytail; did not model literal-fragment commit-on-minus fatal semantics.
