# Sponsorship page with bank transfer and a private status link

Turn the sponsor RSVP card into a real sponsorship flow: a sponsor picks a school edition, gives any amount they choose, can stay anonymous, pays by bank transfer, and gets a private link that shows their school's status and a thank-you message.

## What the sponsor experiences

1. The sponsor card on the home page leads to a new **Sponsor a school** page.
2. They fill in one short form: amount (any amount they like), school or edition, name, email, organisation (optional), and a "Give anonymously" switch.
3. Choosing anonymous means their name is never shown anywhere public or in any report — an email is still asked for so the gift can be matched to the transfer and the private link can be sent, and it stays private.
4. On submitting, they go straight to a payment page showing your bank account details and a unique reference code to put on the transfer. The details can be copied with one tap, and a WhatsApp button lets them send the proof of payment instantly.
5. The same page is their private status page, reachable any time by its unique link. It shows: their reference code, amount pledged, the school and edition, the payment state (awaiting transfer / confirmed), the session date, and the message "Thank you for giving to humanity and improving our society."
6. You confirm received transfers from a simple private admin list; the sponsor's status page flips to "Confirmed" straight away.

## What gets built

- New sponsorship page at `/sponsor` with the give-any-amount form and anonymous option.
- Payment + status page at `/sponsor/<unique code>` with bank details, reference code, copy buttons, WhatsApp proof-of-payment button.
- Home page sponsor card becomes a short invitation linking to `/sponsor`.
- A private admin view (in the existing analytics area, admin-only) listing sponsorships with a one-click "Mark as received".
- Records of each sponsorship: name, email, organisation, anonymous flag, school, edition, amount, reference code, status, and an optional note that appears on the status page.

## What I need from you

Your bank account details for the transfers: account name, account number, bank, and currency (plus anything else sponsors should include).

## Technical notes

- New `sponsorships` table: `id`, `public_code` (unguessable, used in the URL), `reference` (short human code), `name`, `email`, `organisation`, `is_anonymous`, `school`, `edition`, `amount`, `currency`, `status` (pending / confirmed), `note`, timestamps. RLS: no public read of the table; the status page reads through a server function that looks up by `public_code` and returns only safe fields (name suppressed when anonymous, email never returned). Admin read/update is gated by the existing `has_role(auth.uid(), 'admin')`.
- Creation goes through a `createServerFn` with Zod validation and rate-sane limits; no client-side inserts.
- Bank details are stored as configuration, not hardcoded secrets, so they can be changed later.
- No card processor is involved, so no Stripe/Paddle setup or extra fees; if you later want instant card payments too, that can be added alongside.
- SEO metadata for `/sponsor`; the status page is set to no-index.

## Not included unless you ask

- Automatic bank reconciliation (no bank API); confirmation is your one-click action.
- Automated email receipts — no sending domain is configured yet.
- A public list or leaderboard of sponsors.
