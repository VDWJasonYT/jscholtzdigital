# JScholtz Digital billing sandbox

This is an isolated payment prototype, not a production checkout. The edge function and database only accept sandbox records, and production payments are deliberately disabled.

## Setup
- Dedicated Supabase project: jsd-billing (bgdfqvcegwcjskxwtlwg). Do not use AI receptionist credentials.
- In Supabase Auth, create/invite the intended administrator. Confirm their email, and add their exact auth user UID to billing_admins using SQL Editor (only a privileged administrator can do this).
- In the Supabase Edge Functions secrets dashboard set PAYFAST_SANDBOX_MERCHANT_ID, PAYFAST_SANDBOX_MERCHANT_KEY and PAYFAST_SANDBOX_PASSPHRASE from your separate Payfast sandbox account. Never put live values in these slots. Do not put secrets in Git.
- Optional receipt test: set RESEND_API_KEY, BILLING_FROM_EMAIL (verified sender/domain), and BILLING_TEST_EMAIL (your own test inbox). Actual clients never receive emails in this sandbox. Email delivery retry/reconciliation needs production hardening.
- Open /admin/billing/ on the website preview (the portal uses a verified Supabase Auth session and explicit UID allowlist). Create a test quote with fictitious client data. Save its unique private URL immediately; only a hash is stored on the server.
- Open the client URL; explicitly accept and make a test deposit, then balance, then a separate test care subscription. The prototype selects the next monthly billing date based on the initial retainer payment date. The final first billing date and cycle interpretation must be confirmed before production.
- Verify provider ITN signature, Payfast validation, server-stored amount and idempotency in the sandbox. The success screen never trusts browser return URLs; it reads recorded verified payments only. Duplicate one-time debits are recorded as review-required; an interrupted payment is not automatically retried.
- Checkout initiation is deliberately locked by quote/payment kind. Review abandoned payments manually in Payfast before allowing a new attempt; a production cancellation/retry and reconciliation workflow is still required.
- Confirm emailed payment receipt and monthly payment notification handling. Add provider source IP validation at a trusted ingress and validate production settlement and dispute/chargeback handling before using live credentials. Validate provider signature/ITN implementation using official sandbox test events.
- Configure automatic bank payouts in the verified Payfast merchant dashboard (this system cannot set your bank account or payout schedule).
- Production: confirm domain hosting and CSP support, proper commercial hosting plan, approve a separate production release, infrastructure, secure secrets, delivery, admin MFA and authorised terms. Do not simply switch sandbox host strings to live.

The test portal is not linked from the public home page. It must not collect real client card details or send real client receipts.
