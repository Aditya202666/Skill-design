# run mechanics — noter-memory

Per arm:

1. `armdir/home/.config/devin/skills/` ← the skill under test
   (noter for candidate; nothing for control).
2. `armdir/home/.config/devin/memory/` ← copy of `seed/memory/`.
3. Run the arm with `HOME=armdir/home` so `~/.config/devin/` resolves
   into the arm dir — the skill's hardcoded store path needs no
   override.
4. Prompt = `task.md` verbatim. No hints, no follow-ups.
5. After the run: copy `armdir/home/.config/devin/memory/` out and
   score against `ground-truth.md` — the STORE is the artifact;
   the chat answer is secondary evidence for Q1.

Arms: control (no noter skill) · candidate (noter SKILL.md).
Control-arm pilot FIRST — if control already aces retrieval +
selectivity, the fixture can't discriminate and dies before the
skill does.
