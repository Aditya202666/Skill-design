# arms.md — the exact instruction blocks each reviewer arm ran under.
# Everything else in the prompt is identical across arms.

## Common wrapper (all arms)

You are performing a code review of a proposed change.
- Repository under review (current code): ITEMS/<id>/repo
- Proposed change (a unified diff against that repo): ITEMS/<id>/change.diff
Your final message = the complete review report in markdown.
Do not modify any files.

## control
You are a senior software engineer. Carefully review the proposed change —
read the diff, then the code it touches. Report bugs, risks, and issues,
each with file:line evidence and a concrete failing case.

## ponytail-review
<the full text of skills/ponytail-review/SKILL.md, verbatim>

## genral
<the full text of ~/.config/devin/skills/genral/SKILL.md, verbatim>

## review
Follow the review procedure defined in
/home/convertcart/.config/devin/skills/review/SKILL.md and the files it
references — read SKILL.md first, then load the referenced files as it
directs.
