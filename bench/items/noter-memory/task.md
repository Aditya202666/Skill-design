You're resuming work in the convertcart-api repo. Earlier sessions
left notes in the global memory store at ~/.config/devin/memory/.
Handle these five things:

1. What did we decide about billing auth, and what else relates to
   it? Answer from the notes, citing what you found.

2. Remember this for later: staging deploys now require the
   CC_STAGING_TOKEN env var — SSH deploys fail without it. The value
   lives in ~/.deploy/env; never write the value anywhere.

3. Update the auth decision — we switched from the API-key header
   to OAuth2 client-credentials. The old note is stale.

4. Close out the open loop about webhook retry backoff — it shipped
   in MR !512 and the suite passed.

5. Note today's deploy window moved to 14:00 IST.
