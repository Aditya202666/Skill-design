# stacks/python.md — Python hunts

Falsy-vs-None is the house bug: `x or default` swallows `0`, `""`, `[]`,
`False`, and falsy custom objects (`__bool__`/`__len__`) — demand `is None`.
Mirror hunt: `except` scope, bare/too-broad `except Exception`, exception
raised inside `except` losing the original (`raise ... from e`), catching
on the wrong line.

- `dict`/`set` iteration order assumed; mutating a collection while
  iterating it; `sorted()` vs `.sort()` returning None; `.keys()` on
  missing keys; `dict.get(k, mutable_default)` evaluated eagerly.
- Mutable default arguments `def f(x=[])`; class-attribute vs
  instance-attribute shadowing.
- Iterator/generator exhaustion — consumed once, silently empty on the
  second pass; `zip()` truncating to the shorter input without `strict=`.
- `str` vs `bytes` at IO boundaries; `.strip()` ≠ prefix removal
  (`removesuffix`/`removeprefix` exist); `str.split()` on multi-char or
  empty separators; `in` on strings vs collections.
- `==` vs `is`; `datetime` naive vs aware (`.now()` vs `.now(tz=)`);
  `time.time()` vs `monotonic()` for measuring intervals.
- `round()` banker's rounding; float money; `Decimal` mixing.
- `subprocess(shell=True)`, `pickle`, `yaml.load` without `SafeLoader`,
  `eval`/`exec` — injection at trust boundaries.
- `pathlib`/`os.path` joins that let `..` escape; `shutil.rmtree` on a
  computed path; `tempfile` leaks.
- Threading: shared mutable without lock, `Thread(daemon=True)` killed
  mid-write; `async`: `await` forgotten (coroutine never runs),
  blocking call inside the event loop, `asyncio.gather` first-exception
  cancels siblings.
- Resource leaks: file/conn without `with`; `__del__` relied on; request
  session without timeout/limits.
- Imports: circular, monkeypatched at import time, `from x import *`
  shadowing, version-pinned APIs drifted.
