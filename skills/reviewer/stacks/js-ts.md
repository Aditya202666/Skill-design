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
- got errors and credential leaks: `HTTPError` serializes to
  `{name, code}` — `{err}` logs are safe; `ParseError` (200 +
  non-JSON body) embeds the **full request URL incl. query string**
  in `.message` — `error: error.message` leaks `?consumer_secret=…`
  style params. Version matters: got 9 puts `path`/`url`/`gotOptions`
  as *enumerable* props (whole-error logs leak); got 10 makes them
  non-enumerable. Probe the installed major — don't assume the
  library's shape.
- TypeScript: `as` casts lying, `any` slipping in, non-null `!` on a
  value that can be null, generics widening, `.d.ts` drifted from `.js`
  reality.
- Node: `process.env` strings vs typed values ("false" is truthy),
  cwd-dependent paths, `path.join` vs URL joining, event-emitter `error`
  events unhandled crash the process.

## Lifecycle order & client setup (the outage audit's classes)

- **Singleton stored before `connect()` resolves** — every call lands in
  the client's offline queue forever; the service looks alive, work is
  dead. Order: connect → then store.
- **`'error'` listener must exist before the emitter is used/stored** —
  a failed reconnect emits 'error' on every retry; no listener = throw.
- **Restart-once watchers** — a change-stream/subscription that retries
  once and gives up is dead forever after the first blip; a restart
  loop is only real if it's unbounded or alarmed.
- **Cached failure never expires** — a token/credential fetch cached
  on first failure serves the failure forever; negative results need
  their own TTL or retry path.
- **Message lifecycle** — every consumed message gets exactly one of
  ack/nack/done(); "neither" = a stall, a thrown handler that skips the
  nack branch = a poisoned queue, done() skipped = slot held forever.
- **Outbound calls** — every HTTP/SDK call carries a timeout and an
  answer for "what when it fails": one hung call renews a lock forever,
  blocks the queue, or crashes unhandled on Node ≥15.
- **Process-level handlers** — `unhandledRejection` that logs-and-
  continues leaves zombies `/health` still passes; `don't exit`
  policies convert crashes into silent stalls. Express 4 doesn't
  catch async middleware rejections — each needs `.catch` wiring.
- **The framework's default handler hides it** — Bull's built-in
  dummy error handler swallows every Redis error; a queue that stops
  being picked up with zero logs is this class.

## Node streams & async semantics (probe territory)

- `await stream.write(x)` awaits a **boolean** (backpressure signal), not
  completion or error. Real completion needs the write callback,
  `'drain'`, `stream/promises` `finished`, or `pipeline` — "write errors
  now fail the run" is false until one of those exists.
- A stream with no `'error'` listener turns an I/O error into an
  uncaught exception. Where should the listener live, and does the
  process survive it?
- `Transform._flush` vs `Writable._final`: `_final` can run before
  `_flush`'s async work completes. Never persist state in `_final` when
  `_flush` does async work — that's a crash-consistency hole.
- Partial optional chaining: `arr?.[arr.length - 1].x` breaks the chain
  midway — an empty array gives `arr[-1]` → `undefined` → `undefined.x`
  throws. Each `?.` guards only the link it's on.
- `Promise.all` over non-promises (returns immediately, no error path)
  and over promises already `.catch`-ed into `undefined` (the swallow
  happened upstream — failures arrive as good results).
- `finally` chains are skipped for code after a rethrow — later
  `.finally()` blocks never run once an earlier `await` throws. Check
  every new throw against the resources opened before it.
- Timers, sockets, file handles opened before a new throw/early return —
  each new exit path needs its own cleanup accounting.
