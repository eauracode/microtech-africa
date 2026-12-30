# MicroTech Africa website

Next.js 16 site for MicroTech Hub Africa, built from the "Adire" design on the Claude design canvas.

- Pages: Home, Training Tracks, Scholarship, Alumni Spotlight, FAQs, Apply (with payment success and cancelled screens).
- Applications are stored in a Google Sheet. The ₦10,000 commitment fee is paid through Bachs. Emails go out through Resend.
- Styling is plain CSS (`app/globals.css`) plus the design's inline styles, with no CSS framework. That keeps the layout identical to the canvas and easy to carry into WordPress later.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional for browsing
npm run dev                  # http://localhost:3000
npm run lint && npm run build
```

Without the environment variables, every page works. The contact form shows "please email us directly", and the application form explains that online applications aren't switched on yet.

## Where the content lives

All text, tracks, dates, tutors, FAQs and the fee are in `lib/site-data.ts`. Photos are in `public/images/` and are registered in `lib/images.ts`.

- `APPLICATION_FEE_NGN` sets the commitment fee everywhere, including the Bachs checkout.
- `BOOTCAMP_FEES` is `null`, which keeps the "How much does the bootcamp cost" FAQ hidden. Set the real prices to show it.
- `KEY_DATES` holds the Cohort 7 dates, shown on Scholarship and the payment success page.

## Environment variables

See `.env.example`. Set them in Vercel under Project > Settings > Environment Variables. Use the sandbox Bachs key for Preview and the live key for Production only.

## Applications Google Sheet

1. Create a Google Sheet, for example "MicroTech applications". Share it only with the team: it holds applicants' personal data (NDPA).
2. Open Extensions > Apps Script. Replace the code with `scripts/apps-script/Code.gs` and save.
3. Open Project Settings > Script properties. Add `SHARED_SECRET` with a long random value.
4. Open Deploy > New deployment > Web app. Set Execute as: **Me** and Who has access: **Anyone**. Authorise it when asked.
5. Copy the web app URL (it ends in `/exec`) into `SHEET_WEBHOOK_URL`. Put the same secret into `SHEET_WEBHOOK_SECRET`.

The script creates an `Applications` tab with these headers on first use: Submitted at, Ref, Full name, Email, Phone, Location, Age, Track, Laptop, Experience, Terms agreed, Payment status, Checkout ID, Charge ID, Amount, Paid at, Last event ID, Updated at.

After you edit the script, use Deploy > Manage deployments > Edit > New version. The URL stays the same.

## Bachs payments

How it works:

- `/apply` saves the row as "Pending payment".
- The site creates a Bachs checkout for ₦10,000, NGN card or bank transfer, and redirects the applicant to it.
- Bachs sends the applicant back to `/apply/success?checkout_id=…`. That page checks the checkout with the Bachs API on the server and shows "Payment received" or "Confirming".
- The webhook at `/api/bachs/webhook` is the main record. It sets the row to Paid, Failed, Underpaid or Expired, and on payment emails the applicant and `admin@microtechafrica.com`.
- A cancelled checkout sends the applicant to `/apply/cancelled?ref=…`. "Try payment again" opens a fresh checkout for the same application.

Setup (sandbox first):

1. In the Bachs Developer Portal, copy the sandbox secret key into `BACHS_SECRET_KEY`. Set `BACHS_API_BASE=https://sandbox-api.bachs.io`.
2. Add a webhook endpoint at `https://<preview or live domain>/api/bachs/webhook` with these events: checkout.completed, checkout.expired, collection.succeeded, collection.failed, collection.underpaid. Copy its signing secret into `BACHS_WEBHOOK_SECRET`.
3. Bachs refuses `localhost` return links, so test the full flow on a Vercel preview. Vercel Deployment Protection blocks Bachs from reaching a preview. Either turn protection off for the test, or add Vercel's "Protection Bypass for Automation" secret to the webhook URL (`?x-vercel-protection-bypass=…`).
4. For a local webhook test, run `bachs listen --forward-to localhost:3000/api/bachs/webhook --events checkout.completed,collection.succeeded`. Use the `whsec_…` secret it prints.
5. Sandbox test cards: any number succeeds. `4000000000000002` is declined and `4000000000009995` returns insufficient funds.
6. Going live: verify the Bachs account. Set the live key, `BACHS_API_BASE=https://api.bachs.io` and a live webhook secret, in the **Production** environment only.

## Email (Resend)

1. Create a Resend account and an API key, and put the key in `RESEND_API_KEY`.
2. Verify `microtechafrica.com` in Resend by adding the DNS records it lists where the domain is hosted. Then set `CONTACT_FROM`, for example `MicroTech Africa <website@microtechafrica.com>`.
3. Until the domain is verified, Resend only delivers to the account owner's own address.
