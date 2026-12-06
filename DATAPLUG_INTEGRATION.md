# DataPlug webhook integration (legacy integration branch)

## Scope

This branch now contains the first receiver-side integration for DataPlug/JustBuy signed webhooks. It does not yet submit purchases to DataPlug because the API purchase endpoint, required request fields, product identifiers, and response schema have not been supplied in the available documentation.

## Endpoint

`POST /api/webhooks/dataplug`

Configured dashboard URL:

`https://unique-y6sr.onrender.com/api/webhooks/dataplug`

The endpoint must be served directly over HTTPS with no redirect.

## Required server secret

Configure `DATAPLUG_WEBHOOK_SECRET` in the server's private environment settings. Never commit the secret, put it in browser code, or send it in chat. Rotate any secret that has been exposed.

## Verification

The server captures the original request bytes in the JSON parser's `verify` callback. The webhook receiver:

- verifies `X-Webhook-Timestamp` as Unix seconds and rejects timestamps outside 5 minutes;
- verifies HMAC-SHA256 over the exact string `timestamp + "." + raw body`;
- uses constant-time signature comparison;
- checks that `X-Webhook-Id`, `X-Webhook-Event`, and payload fields agree;
- accepts `webhook.test` after successful signature verification;
- records unique event IDs inside a write transaction and safely acknowledges valid duplicates;
- compares the supplier-provided `data.updated_at` (falling back to the event creation time) so older out-of-order events are recorded but ignored;
- maps supplier states to UADS delivery states;
- never overwrites a supplier final state (delivered, failed, refunded).

A static regression test (`dataplug-webhook-static-test.js`) is included in `npm run test:static`. It checks the receiver's security and ordering safeguards; it is not a substitute for runtime or signed-request integration tests.

## Important mapping

DataPlug's `refunded` status means the supplier returned funds to the **DataPlug API wallet**. It does not mean UADS has refunded the customer's Paystack payment. UADS must handle the customer refund separately and only mark it completed after the payment provider confirms it.

## Required next work before live fulfilment

1. Obtain the documented `/purchase` request and response contract.
2. Obtain product/package codes and confirm network naming.
3. Store the DataPlug order ID against the UADS order immediately after purchase submission.
4. Verify that Paystack payment is independently confirmed before any supplier purchase.
5. Add purchase idempotency and uncertain-timeout reconciliation.
6. Test signed webhook success, bad signature, stale timestamp, duplicate ID, unknown order, intermediate status, out-of-order event, and final-state protection.
7. Run the webhook test from the supplier dashboard against the deployed endpoint.

## Current limitations

- No DataPlug purchase request is implemented yet.
- No live DataPlug API call has been made.
- The receiver can only correlate events after a supplier order ID is stored in `orders.supplier_order_id`.
- The existing Render Free SQLite storage is ephemeral and is not suitable for dependable production order persistence.
- This code is on the legacy repository's `uads-legacy-feature-review` branch. It is not the live Render repository and has not been deployed.
