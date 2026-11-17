# 00 — intake fields (Step 0)

## Sketch (verbatim)

> rin needs the sewers map for tonight's job — without it the crew goes in
> blind and the last blind job cost them two fingers on Tam's left hand. she
> slips into the archive after dark, reaches the map drawer past the sleeping
> junior archivist, and finds it empty — the map was checked out yesterday.
> the archivist stirs.

## Field extraction

| field | value | source |
|---|---|---|
| `POV` | Rin — crew member on the map errand | sketch ("rin … she slips") |
| `WANT` | Get the sewers map out of the archive before tonight's job | sketch, smallest legible chapter-level form |
| `PROMISE` | The chapter answers "does Rin get the map?" — and pivots it: the map is gone before she arrives; the real delivery is what she takes instead (the card, the name) | sketch beats, sharpened |
| `PRICE` | Going in blind costs flesh — Tam's two fingers, left hand, on the last blind job. New failure = the crew pays it again tonight. | sketch, already quotable |
| `OPEN` | Who checked the map out yesterday? Why a day early? Will the archivist catch her? Does the crew still go in? | inferred from beats |
| `OWED` | (1) the crew has a job tonight that runs through the old sewers; (2) the map is the only survey the city keeps; (3) "blind" has a known price — Tam's hand; (4) the archive is guarded after dark by one junior archivist; (5) the checkout mechanism — a borrower's card in the tray — so "checked out yesterday" is *shown*, not told | (1)–(4) sketch; (5) extraction rule — the how goes on-page |
| `HOOK` | threat (the archivist stirs) + a held question (who took it) | sketch ending |
| `PRIOR` | standalone | n/a |

## Load-bearing check

POV / WANT / PROMISE / PRICE all present or directly inferable → **no ask
required**. (Run config forbids asks anyway; remaining gaps take
declared defaults.)

## ASSUMED rows (cosmetic defaults)

- `ASSUMED:` tonight's job runs under the customs house — gives "the job" a
  face; the sketch leaves it unnamed and the chapter only needs its shape.
- `ASSUMED:` the borrower named on the card is **Tam** — the sketch says
  "checked out yesterday" without a name; assigning it to the person who
  paid the blind price manufactures the held loop and the spike.
- `ASSUMED:` the archive's night watch is one junior archivist, asleep at a
  desk in the reading room — sketch gives the sleeper, the desk is furniture.
- `ASSUMED:` third-person limited, past tense — light-novel default.
