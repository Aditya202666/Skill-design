# mechanisms — decision → mechanism → rule lookup

The mechanism bar made queryable. Every element in a plan cites one
row: the psychological mechanism it serves (`psych §N`), the applied
rule (`ui §N`), and the consequence. Rules' full text lives in the
corpus files — this file is the index, not the canon.

Canon: `~/.config/devin/research/psychology/perception-cognition-emotion.md`
(`psych §`) · `~/.config/devin/research/ui/visual-principles.md` (`ui §`)

| Design decision | Mechanism (psych) | Applied rule (ui) | Consequence |
|---|---|---|---|
| Primary action placement | Fitts + Von Restorff + goal-gradient | §1 Fitts/Von Restorff | Large, near expected zone, ONE per view; destructive smaller + away |
| Nav / menu structure | working memory ≈4 chunks + Hick | §1 Miller/Hick | ≤4 top-level items; progressive disclosure for the rest |
| List ordering | serial position + goal-gradient | §1 serial-position | Key items first or last, never buried mid-list; show progress |
| Error message | recognition>recall + learned helplessness + peak-end | §4 feedback + §8 error taxonomy | Plain cause + fix + recovery path; the error IS the ending — design it |
| Empty / zero state | Zeigarnik-adjacent + SDT competence | §8 empty taxonomy | Explain + primary CTA (zero-state) or echo query + widen (no-results) |
| Loading / wait | change blindness + Doherty <400ms | §8 loading timing | <300ms nothing · 300ms–1s spinner · >1s skeleton · >5s escalate |
| Color semantics | preattentive + signal-vs-noise | §5 color rules | State = color + icon/shape/text; semantic tokens defined before hues |
| Grouping / layout | proximity (Gestalt) + figure-ground | §3 Gestalt | Whitespace groups before borders/backgrounds do |
| Signifiers on controls | preattentive + Norman signifier | §4 Norman | Every interactive element shows it's interactive — label/border/hover |
| Confirmation dialogs | cognitive load + error prevention | §2 Nielsen #5 | Friction ∝ cost of reversal; undo beats confirm when both fit |
| Onboarding / first run | perceptual set + mental models | §1 Jakob + psych §1 | Teach the set once; match models users bring from other products |
| Dense data views | Miller + Hick + signal-vs-noise | §1 + §10 anti-patterns | Chunk ≤4; progressive disclosure; density is a choice, not default |
| Success / completion | peak-end + goal-gradient + SDT | §1 peak-end | Design the success state and last step deliberately |
| Trust / scary actions (pay, delete, send) | SDT autonomy + visceral | §4 Norman + friction.md | Name exactly what's lost; reversible path visible |
| Repeated patterns (cards, rows, fields) | perceptual set + consistency | §2 Nielsen #4 | Same element type → same tokens everywhere; divergence needs a mechanism |

Citation format in plans: `mechanism: working-memory-4 (psych §2) →
rule: chunk≤4 (ui §1 Miller)`. An element with no row gets one added
here or gets cut — decoration doesn't ship.
