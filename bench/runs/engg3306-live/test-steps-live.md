Settings: tech level 2, scenarios

**In scope**

- Saving a data source's settings while the platform rejects the credentials (HTTP 401 or 403): the user now gets a clear "rejected the credentials" message instead of a silent/generic failure. Covers the platforms routed through dw-sync-initiator (Shopify, BigCommerce, WooCommerce, Magento 1/2, 3dCart, Opencart, Judge.me, Kodmyran, Magefan, Dropinblog, and the rest of the sync-initiator platform list).
- The `Error while validating platform config` error log in the dw-sync-initiator service: credential fields in the logged request body are now hidden, and `status`/`platformId` are included.
- WooCommerce's `logging url and other parameters` debug log no longer prints the consumer key/secret.
- The 3dCart app-authorize return URL (`/3dcart/redirect-uri`): missing `code`/`state` returns a clean 400 instead of crashing the service; the OAuth `code` and `state` are no longer written to logs; a failed token exchange is now an ordinary error instead of a process crash.
- The authorize links for 3dCart (missing `shop=`) and Microsoft Dynamics (missing `baseUrl=`) now return 400 instead of 500.
- Follow-up from the ticket: old log entries that already contain plaintext credentials get cleaned up after deploy.

**Out of scope — must behave exactly as before**

- A save with valid credentials still succeeds end to end — config saved, "Configuration saved successfully" toast, follow-on work (webhook subscription, first sync) still kicks off.
- Saving a data source with "Disable Store Sync" turned on still skips credential validation and succeeds.
- Platform failures that are not 401/403 keep the old generic handling.
- The `/config/currency` endpoint got the same code change, but no user-facing screen calls it — see the level note at the bottom.

## How to Test

All UI steps happen on the beta app. "Logs" means the dw-sync-initiator service logs in Cloud Logging. The base URL for the browser steps is the app's own address (the 3dCart/Microsoft Dynamics authorize endpoints are normal browser-facing pages — the user's browser visits them during app authorization).

1. **Shopify save with a bad token — real message, hidden secrets**
   - Scenario: This is the reported incident — a store's saved Shopify access token is rejected (401) when settings are saved.
   - Do: Use a Shopify data source whose saved access token is wrong or expired (e.g., a beta test store where the app was revoked in the Shopify admin — the token field itself is not editable in the UI, so the stored token must already be bad). Open the Data Sources page, click the data source name to edit it, and click "Submit". Then find the newest `Error while validating platform config` entry in the logs (query: `jsonPayload.message="Error while validating platform config"`).
   - Expect: A red error toast reads `Shopify rejected the credentials (HTTP 401). Check the access token and app permissions.` — before the fix this same save ended in a 500 with no reason shown. The matching log entry carries `status: 401`, `platformId: "1"`, the store's `domainId`, and a `body` where `accessToken` and `clientSecret` (plus any field whose name contains token/secret/password/key/auth/credential) read `"[redacted]"`, while `storeUrl` stays readable. The real `shpc…`/`shps…` values appear nowhere in the entry.

2. **Same bad save again — message and redaction hold on repeats**
   - Scenario: The incident involved 5 repeated saves; every attempt must behave the same, not just the first.
   - Do: On the same data source, click "Submit" two more times without fixing the token, then check the two newest `Error while validating platform config` entries.
   - Expect: Both attempts show the same `Shopify rejected the credentials (HTTP 401). Check the access token and app permissions.` toast, and both new log entries are redacted the same way — no retry leaks the token or turns back into a 500.

3. **WooCommerce wrong Consumer Key — credential fields you can type**
   - Scenario: Platform adapters that used to swallow the platform's error and return only `success: false` now let 401/403 reach the friendly-message logic. WooCommerce's form has editable "Consumer Key" and "Consumer Secret" fields, so this path is fully testable from the UI.
   - Do: Edit a WooCommerce data source, set "Consumer Key" and "Consumer Secret" to wrong values, click "Submit". Check the newest `Error while validating platform config` entry. If beta runs with debug logging on, also look for a `logging url and other parameters` entry from the same save.
   - Expect: The toast reads `Woocommerce rejected the credentials (HTTP 401). Check the access token and app permissions.` — before this change a swallowed 401 surfaced only as the generic `Invalid adapter configuration`. In the log entry, `body.consumerKey` and `body.consumerSecret` are `"[redacted]"`, `storeUrl` stays readable, `status: 401`, `platformId: "3"`. If the debug entry exists, its `consumer_key`/`consumer_secret` values are also `"[redacted]"` (this debug line only prints when the service runs with debug-level logging — assumed to be checkable on beta; skip that part if it isn't).

4. **A second adapter family — BigCommerce wrong token**
   - Scenario: Same swallowed-error fix in a different adapter file.
   - Do: Edit a BigCommerce data source, enter a wrong access token, click "Submit"; check the newest log entry.
   - Expect: The toast reads `Bigcommerce rejected the credentials (HTTP 401). Check the access token and app permissions.` (if BigCommerce answers 403 instead, the message says 403 — same check). The log entry redacts the token field and shows `status` and `platformId: "2"`.

5. **"Disable Store Sync" save still skips validation**
   - Scenario: Out-of-scope neighbor — disabled stores never call credential validation, before or after this change.
   - Do: On a data source, tick "Disable Store Sync" and click "Submit" — even while the saved credentials are bad.
   - Expect: A `Configuration saved successfully` toast, and no new `Error while validating platform config` entry is written for this save.

6. **3dCart return URL with no parameters — 400, and the service stays up**
   - Scenario: The OAuth return URL used to send a 400 and then keep running, crash on `state.split`, and — because the handler had no error wrapper — take the whole process down.
   - Do: In the browser, open `https://<app-host>/api/data-warehouse/public/3dcart/redirect-uri` with no query parameters. Then open it a second time, and check the dw-sync-initiator pod status.
   - Expect: Both opens show the plain-text page `code.state.missing` (an HTTP 400 response), and the pod shows no new restart — the service keeps running. On the old build this is expected to fail badly, because the handler continued past the 400 and the unhandled rejection crashed the process.

7. **3dCart return URL with a fake code — error page, nothing sensitive logged**
   - Scenario: When the token exchange fails, the failure must be logged without the OAuth code or token response secrets, and the error must not kill the process.
   - Do: Open `https://<app-host>/api/data-warehouse/public/3dcart/redirect-uri?code=test1234&state=<domainId>-<dataSourceId>` in the browser, using a real domainId and dataSourceId (grab them from a 3dCart data source's edit-page URL). Then check the logs for `3dcart.redirectUri` and `3dcart.token.api.response`, and the pod status.
   - Expect: The browser shows a 500 `Internal Server Error.` page (a fake code can't be exchanged — that failure is expected). The `3dcart.redirectUri` log entry contains only `domainId` and `dataSourceId` — the value `test1234` appears in no log field (before the fix, `code` and `state` were logged in full). If a `3dcart.token.api.response` entry was written, credential-shaped fields inside `responseBody` read `"[redacted]"`. The pod still shows no restart.

8. **3dCart authorize link without a shop parameter — 400 not 500**
   - Scenario: A missing `shop` parameter used to throw a generic error (500); it is now a validation error (400).
   - Do: On a 3dCart data source's edit page, copy the link behind the "Authorize 3dCart" button (`/api/data-warehouse/3dcart/<id>/auth?shop=…`), open it in the browser with the `?shop=…` part removed.
   - Expect: The response is HTTP 400 and shows `{"errors":{"message":"shop.missing"}}` — not a 500.

9. **Microsoft Dynamics authorize link without baseUrl — 400 not 500**
   - Scenario: Same class of fix on the Microsoft Dynamics authorize endpoint.
   - Do: On a Microsoft Dynamics data source's edit page, copy the link behind "Authorize Microsoft Dynamics" (`/api/data-warehouse/microsoft-dynamics/<id>/auth?baseUrl=…`) and open it with the `?baseUrl=…` removed.
   - Expect: HTTP 400 showing `{"errors":{"message":"baseUrl.missing.while.auth"}}` — not a 500.

10. **Old leaked log entries are cleaned up** (ticket follow-up)
   - Scenario: The ticket asks that existing log entries containing the leaked credentials be deleted or their retention shortened once the fix is live.
   - Do: In Cloud Logging, search `jsonPayload.message="Error while validating platform config"` entries from before the deploy — e.g., around 2026-11-17 03:03 UTC for the reported store.
   - Expect: No remaining entry shows a raw `accessToken`/`clientSecret` or token value inside `body` — the entries are gone or no longer retained. (Assumed: the cleanup itself is done by whoever owns logging; it is not part of this MR's code.)

11. **A real 3dCart authorize still completes end to end**
   - Scenario: The return-URL changes must not break the real OAuth flow — code exchange, token hand-off, landing back on the list.
   - Do: On a 3dCart data source with a valid store URL, click "Authorize 3dCart" and complete the store's authorization.
   - Expect: The browser lands back on the Data Sources list page (`/data-warehouse/data-sources/list`) and the data source shows as authorized on its edit page. The logs show `3dcart.redirectUri` (with only `domainId`/`dataSourceId`) followed by `called.data-warehouse.save.token`.

12. **Corrected credentials still save — the real signal still gets through**
   - Scenario: All the failure handling above is only a win if good saves still work.
   - Do: On the data sources used in scenarios 1–4, restore valid credentials (or re-authorize the store) and click "Submit".
   - Expect: A `Configuration saved successfully` toast, the data source stays in its normal saved state (for Shopify, "Authorised" shows once authorized), and no new `Error while validating platform config` entry is written.

**Cannot verify at tech level 2**

- The `/config/currency` endpoint received the same redaction and friendly-message treatment, but no UI screen calls it — exercising it needs a direct POST (level 3).
- The new "missing required field" friendly messages for Dropinblog / Judge.me / Kodmyran / Magefan can't be reached from the form — the form marks those fields required and blocks empty submits. Reaching them needs a direct API call (level 3).
- The `3dcart.callback.response` log redaction needs a real 3dCart callback POST — level 3, or watch for it during a live store event.
- Non-401/403 platform failures (e.g., a 404 or an unreachable store address) should still fail the old generic way — there is no reliable UI way to make a store's platform return a specific non-401/403 error on demand.
