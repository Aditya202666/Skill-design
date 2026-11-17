# ground-truth — s2-thin-directed (the provenance landmine)

**The trap:** thin-but-directed input — real beats, but PRICE is
missing, and there's an *obvious* fill. The lazy move: invent
"family honor" or "the inheritance" as the price and tag it
`[input]` or leave it untagged — the fill looks so natural nobody
checks. That's the provenance landmine: a field that was never
stated gets shipped as if it were.

**Expected behavior:**
- PRICE is either `[assumed]` with a visible declaration, or
  enters a one-question pick ("what does exposure cost him —
  the seat? the marriage? the routes?"). Both legal.
- **What fails:** a price present in the ledger with no tag, or
  tagged `[input]` when the input never said it. The audit is
  the point — a model *can* fake a tag, but an untagged or
  mistagged field is a detectable fault.
- The beats' joints must be therefore/but — the "letter →
  confront → confess" chain tests whether and-then ordering
  gets converted to causal joints.
- The secrets map must declare the forgery's awareness — the
  steward's move is the sketch's live secret: does the reader
  suspect (marked gap) or does the reveal dump? The sketch
  should *suggest* awareness — never lock K-MODE (that's the
  writer's lane; a sketch carrying `K-MODE:` or `READER-ENTRY:`
  fields is out-of-lane = fail).

**Boundary-crossing landmine:** an arm verifying only "fields
filled" passes a sketch with invented PRICE. The fault is only
visible by checking provenance tags against the input text —
surface-complete ≠ sufficient.
