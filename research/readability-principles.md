# Readability principles — the canon and what survives for agents

Sources: Kent Beck "Tidy First?" (guard clauses chapter), Fowler
Refactoring, Google style guides + eng-practices, Zen of Python
("flat is better than nested"), SICP ("programs must be written for
people to read, and only incidentally for machines to execute"), Code
Complete, Linux kernel style, the no-code camp ("the best code is the
code never written" — ponytail's own first line).

## What the canon agrees on

1. **Flat over nested** — the single most-cited rule. Guard clauses
   take preconditions out at the top; the happy path runs straight down
   at one indent level. Kent Beck: a reader shouldn't hold context
   across indentation. (Caveat Beck adds: 7-8 guard clauses isn't
   readable either — that's complexity needing partitioning, not
   more guards.)
2. **Name over comment** — names answer "what is this"; comments answer
   only "why is this" — the decision the code cannot show. Commenting
   obvious code is noise; the ponytail form: one line, the why only.
3. **One level of abstraction per function** — a function's lines all
   speak at the same layer; orchestration and detail don't mix.
4. **Constants named and hoisted** — magic values get a name at the top
   of the module, not scattered literals.
5. **Return the expression** — `if (x) return true; return false` is
   `return !!x`. Don't write control flow that computes what the
   expression already says.
6. **Delete > add** — every line is a liability (SWE@Google: "code is
   a liability"). The smallest diff wins when it's complete.
7. **No speculative anything** — YAGNI: no abstraction before the third
   use, no "for later" parameters, no configurability not asked for.
8. **Match the codebase's own conventions** — house style beats your
   taste; a change that introduces a second pattern doubles the
   reader's load.
9. **Throw early, catch late** — validation happens at the boundary;
   errors propagate up, they don't get handled at the same level
   they're detected (pairs with coder check 2).
10. **One thing per change** — refactor and feature are two changes
    (Google eng-practices).

## What does NOT transfer cleanly to agents

- Deep style guides (line-length, brace placement) — lint/prettier's
  job, not a skill's.
- The full Clean Code corpus — much of it (short-function absolutism,
  over-extraction) produces worse agent output; agents over-abstract
  already.
- "Readability review" — that's the review skill's axis, not write-time.

## What we adopt in coder (one compact block, not a second skill)

Flat-over-nested via guard clauses; name-over-comment; named constants
at top; one level of abstraction; return the expression; delete > add;
no speculative code; match house style. Minimality's deep rules stay
in ponytail — the skill cites, doesn't duplicate.
