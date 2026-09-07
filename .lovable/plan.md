# Sponsorship page with payments and a private status link

Turn the sponsor RSVP card into the first step of a real sponsorship flow: a sponsor chooses a school edition, gives any amount they like, pays, and gets a private link that shows their school's progress and a thank-you message.

## What the sponsor experiences

1. On the home page, the sponsor card leads to a new **Sponsor a school** page instead of just saving a name and email.
2. On that page they enter name, email, organisation (optional), the school or edition they want to support, and the amount they choose.
3. They pay securely on a hosted checkout page.
4. After paying they land on a private status page reached by a unique link (no password or account). The link is also shown for them to save.
5. The status page shows: their school and edition, the date of the session, the amount they gave, the total raised so far for that school, and the message "Thank you for giving to humanity and improving our society." Once the session happens, a short update can be added and it appears here too.
6. Sponsors who prefer to talk first can still send an enquiry without paying.

## What gets built

- A new sponsorship page at `/sponsor` with the give-any-amount form.
- A new private status page at `/sponsor/status/<unique code>`.
- Home page sponsor card becomes a short invitation that links to `/sponsor`.
- Records of each sponsorship: sponsor details, school, edition, amount, payment state (pending / paid), unique link code, and an optional update note.
- Totals per school so the status page can show progress.

## Technical notes

- Payments: Lovable's built-in payments (Stripe) with a custom-amount checkout session created in a server function; a webhook route under `src/routes/api/public/` marks the sponsorship paid after verifying the provider signature. Built-in payments require a paid workspace plan — if the workspace is not eligible, the alternative is connecting a Stripe account with your own keys, and I will confirm this before wiring checkout.
- Data: new `sponsorships` table (name, email, organisation, school, edition, amount_cents, currency, status, public_code, note) plus a public-safe read path. Only non-sensitive columns are exposed on the status page, keyed by the unguessable `public_code`; sponsor email is never returned to the browser.
- The existing `leads` capture stays in place for enquiry-only sponsors.
- SEO metadata added for `/sponsor`; the status page is set to no-index.

## Not included unless you ask

- Sponsor logins or dashboards.
- Automated email or WhatsApp receipts (no sending domain is set up yet); the payment provider's own receipt still reaches the sponsor.
- A public leaderboard of sponsors.
