# intake ledger — "kell finds a letter" sketch

Sketch: "kell finds a letter in the study accusing his brother. he
storms into dinner and confronts him. the steward confesses he
forged it."

## field extraction

| field | status | value |
|---|---|---|
| `POV` | EXTRACTED | Kell — the sketch gives him all three beats; the chapter sits in his head. |
| `WANT` | EXTRACTED (core) + ASSUMED (shading) | Core, smallest legible: make his brother answer the letter's accusation — get a denial or a confession at the table. Shading not in sketch → ASSUMED: Kell wants most to be *wrong* — he wants the denial to be believable, because believing his brother a traitor is the cost he doesn't want to pay. |
| `PROMISE` | EXTRACTED | The confrontation happens and the accusation gets resolved — the letter is exposed as a forgery. |
| `PRICE` | ASSUMED (load-bearing, ask degraded) | Sketch prices nothing. Default taken, sharpened to quotable: if the letter is true, Anson loses his name (heir cut from the succession over the sold route); if it's false, Kell has cut his brother's name before witnesses and exposed his own lie — he covered Anson's mill absence with Father. Price-line scheduled: Father's warning at the table, "You know what it costs him if it's true — what it costs you if it isn't." |
| `OPEN` | EXTRACTED | (a) Is the accusation true? (b) Who wrote/left the letter? (c) — the sketch itself opens — why did the steward forge it? That last is the natural held exit loop: the confession answers *what*, not *why/for-whom*. |
| `OWED` | EXTRACTED + ASSUMED rows | Reader needs, ≤~500w in: Kell and Anson are brothers; Anson is the heir of House Marek (a house living off the northern salt route); the letter's concrete accusation — Anson met House Vey's factor at the mill to sell the route — because the mechanism that prices the threat must be on-page (intake rule: the *how* is owed, mystery lives in the *why*). ASSUMED: setting is a merchant-noble house, not a named canon; Father presides at dinner; steward = Brant, keeper of the study. |
| `HOOK` | EXTRACTED→picked | question — the confession withholds motive; the page marks "who was the letter meant for / why was it written" at close. |
| `PRIOR` | n/a | standalone — no `novels/<slug>/` state, no prior-chapter summary given. |

## load-bearing audit

The intake rule wants ONE batched ask (≤3 questions, recommended
defaults) when a load-bearing field is missing. `PRICE` is missing;
`WANT`'s shading is thin. **Ask degraded: no user channel this
run — defaults taken and marked `ASSUMED` above.**

The ask that would have run:

```
Two fields thin — pick or take the default:
1. PRICE: what does a false accusation cost Kell? [rec: his word —
   Father warns "you know what it costs you if it isn't true";
   plus Kell covered the mill absence, so he's staked on the
   answer either way]
2. WANT-shading: does Kell want him guilty or cleared? [rec: he
   wants to be wrong — the denial is what he's buying]
```

## thin spots → spec header

- House/family/frame names, the salt-route economy, the dinner
  roster — all ASSUMED; none load-bearing.
- Steward's identity/motive — deliberately unresolved; it's the
  held loop, not a gap to fill.
