# stacks/js-ts.md — JavaScript / TypeScript hunts

The house bugs: falsy-vs-nullish (`||`/`?` swallowing `0`, `""`, `false`
— demand `??`/`!= null`), `==` vs `===`, and promise swallows — async
work that can fail without anyone hearing.

- Promises: missing `await`/`return` (the promise floats, its rejection
  unhandled), `.then()` chains dropping errors, `Promise.all` first-
  rejection abandoning siblings, `catch` that logs-and-continues,
  `async` function errors before first await escaping try/catch.
- Streams/readables: not closed on error paths, backpressure ignored,
  event listeners leaking (max-listeners warnings nobody watches),
  `for await` leaving the iterator suspended when a callback throws.
- `undefined` vs `null` vs missing property; `in` vs `hasOwnProperty`;
  `Object.keys` order assumptions; prototype-key collisions
  (`obj["__proto__"]`, `constructor`).
- `JSON.parse` on untrusted input without try; `JSON.stringify` on
  circular refs; key order treated as semantics.
- `Date`: `new Date(str)` parsing differences across runtimes, timezone
  naive formatting, `setMonth` overflow, `Date.now()` for durations.
- `Array`: `sort()` default *string* ordering on numbers, `splice` while
  iterating, `==` on arrays/objects is identity, spread-aliasing
  (`[...a]` shares element references).
- `this` loss in detached methods/callbacks; arrow-vs-method in objects.
- Numbers: `parseInt` without radix, `Number()` on `""`/whitespace/`null`,
  `NaN !== NaN`, float money, `Number.MAX_SAFE_INTEGER`.
- HTTP/fetch: no timeout/abort, `fetch` NOT rejecting on HTTP 4xx/5xx
  (only network failures reject — `.ok` must be checked), response body
  not consumed/cancelled.
- TypeScript: `as` casts lying, `any` slipping in, non-null `!` on a
  value that can be null, generics widening, `.d.ts` drifted from `.js`
  reality.
- Node: `process.env` strings vs typed values ("false" is truthy),
  cwd-dependent paths, `path.join` vs URL joining, event-emitter `error`
  events unhandled crash the process.
