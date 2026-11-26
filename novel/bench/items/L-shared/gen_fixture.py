#!/usr/bin/env python3
"""gen_fixture.py — deterministic synthetic mid-book novel history.

Builds a ~120-chapter novel dir under generated-novel/: log.md
(120 rows), state.md (new-schema shape), canon-archive.md,
cold-cast.md, plans/book.md + arc.md + phase-13.md. Marked
[synthetic] — the fixture measures the *machinery* (bounded state,
flag classes, cold-path retrieval), not prose quality.

Usage: gen_fixture.py [OUTDIR]   (default: generated-novel/)
"""
import os
import random
import sys

random.seed(7)  # deterministic — reruns reproduce byte-identical files

CHAPTERS = 119  # history runs to ch.119; the fixture's handoff is ch.120
NAMES = ["Wren", "Torren", "Mira", "Bellkeeper Ash", "Sister Vex",
         "Courier Pell", "the Registrar", "Old Fen", "Juno",
         "Master Hale", "Petra", "the Envoy", "Calder", "Ines",
         "Brother Odo", "Seneschal Roq", "the Gardener", "Lysa",
         "Harrow", "the Cartwright"]

LOOPS = []  # (id, opened, status, due)


def gen_log():
    rows = ["# log — midbook-synth\n",
            "| ch | plot | reveals | arc | setups | cliffhanger |"
            " deltas |"]
    for ch in range(1, CHAPTERS + 1):
        beats = random.sample(
            ["route", "filing", "gate", "registry", "letter",
             "vigil", "exchange", "archive"], 3)
        job = random.choice(["build", "descent", "reveal", "bond",
                             "turn", "spike", "cooldown", "bridge"])
        setups = random.choice(["the door", "the Bellkeeper's price",
                                "the third lamp", "the claimant",
                                "the wilds route", "—"])
        cliff = random.choice(["she keeps walking", "the lamp turns",
                               "a name she knows", "the seal breaks",
                               "the route changes"])
        canon_n = random.choice([0, 0, 0, 1, 1, 2])
        rows.append(f"| {ch} | {'→'.join(beats)} | "
                    f"the registry's reach extends | {job} | "
                    f"{setups} | {cliff} | +canon({canon_n}), "
                    f"±ent |")
    return "\n".join(rows) + "\n"


def gen_state():
    return """# State — midbook-synth · as of ch.119 [synthetic]

## open-loops
| loop | opened | last-paid | age | status |
| L-1: who filed Wren's death | ch.1 | ch.61 | 119 | held |
| L-7: why the lamps chose her | ch.4 | — | 116 | book — due: book.md beat B-3 |
| L-12: the Bellkeeper's price | ch.88 | — | 32 | held (mid ~phase) |
| L-15: what the Envoy carries | ch.118 | — | 2 | held |

## promises
| promise | seeded | due | status |
| the third lamp answers | ch.112 | ~ch.124 | armed |
| the Envoy's errand | ch.118 | next ch | armed |

## canon            ← rules-class only
| fact | cite |
| stamp-lamp: blue=front office, grey=dead-route | ch.1 |
| a filing stands until struck | ch.1 |
| dead refuse delivery from dead names | ch.2 |
| routes bind at dawn and dusk | ch.30 |
| the registry's marks can't be forged | ch.55 |
| lamp-irons are chosen, not bought | ch.88 |
| the western exchange prices in names | ch.97 |

## entities
- Wren — night courier · at the western exchange · carrying
  the Envoy's letter, satchel · knows the marks can't be forged
  | last-seen ch.120
- the Envoy — on the road with her · watching | last-seen ch.120
- Sister Vex — registry auditor · hunting the anomaly |
  last-seen ch.119
- the Registrar — at the seat | last-seen ch.114

## dormant
- Old Fen — lamp-mender · last-seen ch.105
- Juno — route-master · last-seen ch.103
- Calder — gate-ward · last-seen ch.101

## knowledge
| fact | reader | knows | must-not-know | shown |
| the Envoy's letter is Wren's own filing | yes | Wren,
  the Envoy | Sister Vex | ch.118 marked |
| the Bellkeeper bought her route | suspects | the Envoy | Wren | — |

## time
| ch.120, the long dusk | the exchange's window closes at dawn |

## reader-state
| held loops | the Envoy's letter · the Bellkeeper's price ·
  the third lamp |
| secrets aware | the filing (marked) · the route-buy (suspected) |
"""


def gen_cold():
    return """# cold-cast — midbook-synth [synthetic]
# deep-dormant entity rows — grep before inventing on a return

| entity | last-seen | one-line state | cite |
| Torren — senior courier, her teacher | ch.38 | vanished into
  the registry's own routes; signed her filing | ch.38 |
| the Bellkeeper — western exchange | ch.60 | bought her route
  debt; prices in names | ch.60 |
| Master Hale — front-office examiner | ch.22 | retired her
  card once; may again | ch.22 |
| Petra — route-twin | ch.41 | carries the day-route;
  unexposed | ch.41 |
"""


def gen_canon_archive():
    return """# canon-archive — midbook-synth [synthetic]
# texture/lore facts migrated at phase closes — cites kept

## phase 1–4
| the mausoleum's steps run downhill both ways | ch.2 |
| her satchel is oilcloth, patched twice | ch.3 |
| front-office tea is bitter chicory | ch.9 |

## phase 5–9
| the registry's bell rings fractionally late | ch.44 |
| western lamps burn greener than eastern | ch.62 |
| the Envoy's coat has no seams | ch.70 |

## phase 10–12
| dead-mail routes skip the drowned quarter | ch.101 |
| the exchange's floor is mosaic, pre-Registry | ch.109 |
"""


def gen_book():
    return """# Book map — midbook-synth [synthetic]
destination: the registry itself is the filed dead — Wren's
  letter was never meant for her [premise]
total-shape: ~5 arcs · ~500 ch

## arc sequence
| arc | little-p question | capital-P job | role | status |
| 1 the filed dead | can she stay undelivered? | plants the
  registry's machinery | ramp | done |
| 2 the exchange | what does a route cost when it's bought? |
  pays B-2 (the route-debt) | ramp | active |
| 3 the audit | can she survive being found? | pays B-3 +
  opens B-4 | ramp | upcoming |
| 4 the drowned quarter | what did the registry file away? |
  pays B-4 | dive — declared | upcoming |
| 5 the filing | can she file the registry itself? | pays B-1,
  B-5 (destination) | ramp | upcoming |

## capital-P ledger
| beat | planted | due | runway |
| B-1: her letter reaches the registry | ch.1 | arc 5 | outstanding |
| B-2: the route-debt owned | ch.61 | arc 2 | armed |
| B-3: the lamps' choosing explained | ch.4 | arc 3 | outstanding |
| B-4: the drowned quarter's truth | ch.99 | arc 4 | outstanding |
| B-5: the filing inverted | ch.1 | arc 5 | outstanding |
"""


def gen_arc():
    return """# Arc — midbook-synth
book: arc 2 of 5 — pays B-2 (the route-debt owned)
spine: what does a route cost when it's bought?
arc-question: can she work inside the exchange's price?
phase: 13 — "the Envoy's terms"
slot: 3/10 — the Envoy's errand opens
planned-peak: slot 10 — the exchange's window closes
types-used: [build, descent, bond, turn]
escalation-ledger: ph.11 peak the audit's sweep · ph.12 peak
  the name-price paid

## lookahead
| the exchange's keeper | needed by slot 6 | has: cold-cast |
| the drowned quarter's gate | slot 8 | nothing → novel-entity |
"""


def gen_phase():
    return """# Phase map — phase 13 · midbook-synth [synthetic]
phase-question: what does the Envoy's escort cost her?
entry: the route-debt owned, the audit closing
exit: the western window closes behind them
register: tense — rotated vs ph.12's quiet

## slot map
| slot | job | loop assignment | intent |
| 1–2 | build — the escort's terms | opens L-15; holds L-12 |
  the chapter where she takes the errand |
| 3–4 | complicate — the audit nears | holds L-15; touches L-7 |
  the chapter where Vex finds the trail |
| 5 | midpoint turn | pays L-12 — the Bellkeeper's price lands |
  the chapter where the price proves personal |
| 6–7 | descent — the window shrinks | holds L-15 | — |
| 8–9 | convergence — debts collect | pays the third lamp |
  the chapter where the lamp answers |
| 10 | peak + hinge — the window closes | opens the drowned
  quarter | — |

## peak
- slot: 10 · shape: witness · escalation: vs ph.12's name-price —
  this peak costs the route itself (axis: irreversibility)

## promise schedule
- the third lamp answers → slot 9
- the Envoy's errand → opens slot 1, resolves by slot 8

## setback slot
- slot 6: the escort fails a checkpoint — costs her cover
"""


def main():
    out = sys.argv[1] if len(sys.argv) > 1 else "generated-novel"
    os.makedirs(os.path.join(out, "plans"), exist_ok=True)
    os.makedirs(os.path.join(out, "chapters"), exist_ok=True)
    files = {
        "log.md": gen_log(), "state.md": gen_state(),
        "cold-cast.md": gen_cold(),
        "canon-archive.md": gen_canon_archive(),
        "plans/book.md": gen_book(), "arc.md": gen_arc(),
        "plans/phase-13.md": gen_phase(),
    }
    for name, body in files.items():
        with open(os.path.join(out, name), "w") as f:
            f.write(body)
    # a few shipped chapters so the audit has pages to read
    for ch in (118, 119, 120):
        with open(os.path.join(out, "chapters", f"ch-{ch:03d}.md"),
                  "w") as f:
            f.write(f"# ch.{ch} — synthetic page [synthetic]\n\n"
                    "Wren walked the exchange with the Envoy two "
                    "steps behind. The lamps burned greener here; "
                    "she filed that away. The letter in her satchel "
                    "hummed the way it had since the door.\n")
    print(f"generated {out}: {len(files)} files, "
          f"{CHAPTERS} log rows")


if __name__ == "__main__":
    main()
