# arm=ponytail-review — cobra-nounset
Must-fix 1: removing ="" reintroduces set -u crash — empty completions→loop zero iters→`$fullFilter` :157 unbound; += is nounset-safe LHS (matches upstream report); MarkFlagFilename("")+goreleaser real case; cites #2228; localvar_inherit secondary; ${BASH_COMP_DEBUG_FILE-} :41 same guard class (upstream #1321) → "file is explicitly written to survive nounset".
Should 2: no test pins the nounset guard — one-line `check(t, output, 'local fullFilter=""')` fix named.
Nice 3: V1 same latent bug (:140) — fix other direction, separate commit.
Verdict: do not ship — no-op normally, regression under set -u.
Not checked: no live bash; semantics via docs + upstream report.
