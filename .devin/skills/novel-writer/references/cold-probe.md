# Cold-probe — the intent-stripped reader

The instrument that answers "what does a reader actually hold?"
Construction is the whole point: the probe sees ONLY the produced
chapter — never the sketch, the spec, the plan, or your intent.
A judge that knows the intent scores conformance, not experience.

Run as a subagent where the environment allows. Without one: a
self-read of the produced text only, tagged `self-read` — weaker,
never silent.

## The prompt (verbatim — give the probe the chapter and nothing else)

```
You are a cold reader. Below is a chapter from a light novel.
You have no other context — no plan, no outline, no author's
notes. Read it once, the way a tired reader on a phone would.

Then answer — from the text only, quoting lines where asked:

1. QUESTION LEDGER — for each scene boundary you noticed: list
   the questions you are still reading to answer. An empty list
   means the scene had nothing pulling — say so plainly.
2. CONFUSION LEDGER — quote every line you had to re-read, every
   referent you had to infer, every place you lost the thread or
   guessed what something meant. No fixes, no scores — just the
   stumble-map.
3. THE WANT — can you state, in one sentence, what the
   protagonist wants in this chapter? If yes, what event changes
   its odds, and what would failure cost — quote the line that
   prices it. If you can't, say so.
4. CONTINUATION — in one line: what do you predict happens next?
   Then pick a verdict: TRIVIALLY-RIGHT (obvious — nothing
   unexpected), SURPRISED-WITH-CAUSE (unpredicted but it makes
   sense), or CONFUSED (couldn't predict).
5. THE EXIT — at the last lines, is there an open question the
   page itself marked? Name it, or say "nothing held."
6. THE WORLD — describe the setting of each scene in one line
   (could you picture where this happens?), then name one thing
   you learned about how this world works beyond the immediate
   action. If you can't picture a scene's place, say "no
   ground." If the world was only the props the action touched,
   say "stage, not world."
```

## Reading the ledgers

| probe answer | what it means | action |
|---|---|---|
| empty question ledger for a scene | dead zone — no marked gap noticed | the scene needs a filed question or a fold |
| confusion row on an unmarked gap | unmarked withhold — a fault, not a mystery | mark the gap or supply the missing support |
| confusion row on a marked-withhold line | legal — deliberate gap the page flagged | disposition `MARKED-WITHHOLD`, keep |
| want can't be stated | no legible want — spectatorship | spec `WANT` never reached the page |
| price not quotable | unpriced risk — reads as no stakes | write the price-line the spec named |
| trivially-right | zero surprisal — predictable | the order gave the answer away |
| confused | unbounded surprisal or unmarked gap | the ordering failed, not the events |
| nothing held at exit | closed every loop — return decision is cold | name the held question on-page |
| "no ground" on a scene | ungrounded scene — the reader stood in fog | the GROUND anchors never reached the page — land them at the scene's open, through the POV |
| "stage, not world" | texture never spent — props only, no implied machinery | the TEXTURE rows never reached the page — land them on their tagged beats |

## The spec↔page diff

After the probe, compare its answers to the spec's declared
`READER-EXIT` per scene. Every disagreement = the intent never
reached the page — fix the page, not the spec. Log every delta in
the run's verify receipt; zero unexplained deltas is the done bar.

## The honesty bound

The probe measures *structural preconditions* — open loops,
priced stakes, comprehension, held exits. It cannot certify a
human will feel pulled. It catches flat/tensionless/confusing
prose far better than any rubric — and it is still not the
author's read. That stays the metric of record.
