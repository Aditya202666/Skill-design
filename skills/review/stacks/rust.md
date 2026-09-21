# stacks/rust.md — Rust hunts

- `unwrap()`/`expect()` in library code or paths that see untrusted input;
  `panic!` reachable in normal operation (indexing, slicing, arithmetic).
- Integer: overflow/underflow on release (wraps silently in debug-checked
  builds → `wrapping_*` vs `checked_*` chosen deliberately?), `as usize`/
  `as u32` truncation, `usize` vs `u32/u64` portability (32-bit, wasm).
- Endianness: `from_ne_bytes` where the format/protocol is fixed-endian;
  `to_ne_bytes` crossing a machine boundary.
- `unsafe`: bounds arguments that must hold but aren't proven in the
  comment; aliasing (`&mut` overlap) through raw pointers; `transmute`
  across lifetime/layout.
- Options/Results: `ok()`/`err()` discarding a load-bearing error;
  `unwrap_or` evaluating eagerly vs `unwrap_or_else`; `?` in a function
  whose error type silently converts (`From` doing something lossy).
- `unsafe { slice.get_unchecked }` where bounds drifted from the proof.
- Iterators: `collect` hiding allocation size, `filter_map`+`unwrap`
  resurrecting the unwrap through a side door, `zip` truncating.
- Borrow/lifetime: returning references to locals (compiler catches) —
  the reviewable cases are interior mutability (`RefCell` borrows
  overlapping at runtime → panic), `Mutex`/`RwLock` guard held across
  `.await` or during callback (deadlock/poison), lock poisoning
  unhandled.
- Drop order: fields dropping in declaration order with interdependencies;
  `mem::forget`/`ManuallyDrop` leaking; `Rc`/`Arc` cycles leaking.
- `Send`/`Sync` claimed unsafely; `static mut`; thread-local cleanup.
- Serde: `#[serde(default)]` semantics vs `Option`, `deny_unknown_fields`
  missing where shape is contract, `skip_serializing_if` dropping real
  data, untagged enum order dependence.
- `std::env`/`std::fs` cwd assumptions; `canonicalize` on missing paths.
- Macros: `$lit:literal` vs `$e:expr` fragment greediness, `macro_rules!`
  pattern order (earlier arms shadow later), hygiene of introduced
  identifiers — macro diffs are reviewable: ask which tokens each arm now
  captures differently.
