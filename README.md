# Aether AI mortgage lead-response demo

This repository contains the Aether AI borrower lead-capture demonstration. The page is explicitly labelled as a demo; visitors must use fictional test details only. The public demo currently calculates its score in the browser and does not transmit or store the entered values.

## Vercel configuration

Set the AIRTABLE_WEBHOOK_URL environment variable in the linked Vercel project. The value must be a newly generated Airtable webhook URL. The previous webhook URL was committed in the public source history and should be rotated or revoked before using this endpoint again.

## Demo behavior

- Captures sample contact and loan-purpose details in the browser.
- Records the optional calls/texts consent checkbox as demo input only.
- Calculates and displays a sample priority score, reasons, and a reply preview entirely in the browser.
- Does not send or store form values and does not send calls or texts.
- The reply shown is a preview only, not a message sent to a borrower.
- The demo privacy notice is demo-privacy.html.
- Scores use sample client-side rules and are not the production Aether AI scoring engine, credit scores, underwriting, loan approval, or financial advice.

## Before real borrower use

Do not use this demo to collect real borrower information. Before production use, implement separate privacy and customer terms, validate Airtable field mappings, review applicable mortgage/financial privacy obligations, and have counsel review the calls/texts consent language and messaging registration. Confirm the actual reply-delivery integration before claiming that a reply was sent.
