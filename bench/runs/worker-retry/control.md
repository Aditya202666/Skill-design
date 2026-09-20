# arm=control — worker-retry
CAUGHT High: transient TimeoutError now immediately failed vs documented retry contract (docstring :4-6); transient remote-busy → job skipped, run exits 1 → scheduler paged for blips. Extras: dead `import time`, redundant except branches, latent bug removed (non-timeout exc during retry escaped uncaught — noted as incidental improvement).
Verdict: confirm intent/revert; update docstring if deliberate.
