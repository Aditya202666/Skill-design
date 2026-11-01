# Our agent pipeline — current architecture

One agent, one loop. Understands the user message, plans steps,
retrieves context, reasons, calls tools, observes, loops until done.

- Single large model for everything (intent classification through
  final reasoning).
- Each iteration: retrieves up to 5 documents, then calls up to 3
  tools sequentially.
- Full conversation + all retrieved docs are re-injected into every
  prompt every turn.
- Every turn logs the complete prompt + response to CloudWatch.
- Tools: search, get_user, create_ticket, send_email, run_query.
- Loop capped at 15 iterations.
- Deployed behind one API gateway; no caching anywhere.
- It works correctly — customers get good answers. It's just slow
  (we don't have numbers; complaints say "takes forever").

Constraints: must stay on AWS. Cost is a concern but secondary.
