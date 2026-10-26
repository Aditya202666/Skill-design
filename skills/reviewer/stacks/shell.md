# stacks/shell.md — Shell / bash hunts

The house bug: **quoting** — unquoted `$var` word-splits and glob-expands.
Every expansion is suspect until quoted; `$@`/`"$@"` distinctions matter.

- `set -e` holes: it does NOT trigger inside `if` conditions, `&&`/`||`
  lists, `while`/`until` conditions, command substitutions, or pipeline
  heads — a failing command inside those is swallowed silently. `set -u`
  catches unbound vars; missing `set -o pipefail` means `cmd | tee` hides
  the real failure.
- `cmd || { handle; }` where `handle` doesn't `exit`/`return` — the
  script continues after the handled failure.
- `local var=$(cmd)` masks `cmd`'s exit code (local returns 0).
- `cd` without `|| exit` — every subsequent path resolves wrong.
- Globs: unmatched glob passes through literally (`*.log` → the string
  "*.log") without `nullglob`; `.`* vs `*.*` — hidden files missed.
- `rm -rf` on a computed/empty var (`rm -rf "$dir/"` with `$dir` unset);
  `>` vs `>>` (truncate vs append); writes before validation.
- `mv` vs `cp` vs `rsync` semantics — what survives a re-run? Idempotence:
  does a second run duplicate, skip, or re-fire effects?
- `read` without `-r` eats backslashes; `IFS=` missing splits fields;
  `while read` in a pipe runs in a subshell — mutations to outer vars lost.
- `exit` vs `return` vs subshell exits; `trap` on EXIT vs INT/TERM;
  cleanup ordering.
- `$(cmd)` strips trailing newlines; `echo` vs `printf` portability;
  `[ ]` vs `[[ ]]` — `-z`/`-n` on unquoted vars, `=~` regex rules.
- Timeouts absent on `curl`/`ssh`/network calls — hangs forever in CI;
  `curl` without `-f` exits 0 on HTTP 4xx/5xx (a dead service "passes"
  health checks); `--retry` on non-idempotent calls.
- `mktemp` leaks (no trap); `/tmp` race on predictable names.
- `xargs` without `-0`/`-d` on filenames with spaces/newlines;
  `find -exec +` vs `\;`.
- Arithmetic: `$(( ))` vs `expr`; leading-zero octal surprise (`08`,`09`);
  string-vs-numeric `=` vs `-eq`.
- Portability: `#!/usr/bin/env bash` vs `sh` features used; GNU-vs-BSD
  `sed -i`, `date`, `stat`, `readlink -f` differences.
