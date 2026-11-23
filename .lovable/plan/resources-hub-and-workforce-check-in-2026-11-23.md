# Resources Hub and Workforce Check-In

## What will change
- Rework `/resources` into the requested free-tools hub, with a data-driven card list, the Workforce Check-In, two “Coming soon” cards, and a contact-page CTA. Keep the existing Selar resources on the page, and retain the Resources navigation link already present on the home page.
- Add `/resources/workforce-check-in` with the six requested information sections and an accessible, phone-friendly seven-section questionnaire. Include the consent and privacy link, skippable answers, progress and navigation, results, section tips, outlook scores, wellbeing guidance, and the optional report-email request.
- Add leader mode for creating a team invitation and a separate private results link. Show only the response count until five replies; then show group averages, strengths, priorities, and combined written answers.
- Add `/privacy` with editable plain-language wording about anonymous answers, optional email requests, team summaries, and the five-response minimum.

## Privacy and data
- Store answers without names, emails, or session identifiers. Team answers carry only the team grouping needed for a summary; leader contact details remain separate from answer rows. Keep invitation tokens hashed at rest and expose summaries only after the five-response threshold.
- Validate all submissions on the server and keep table access behind server functions. Add focused tests for scoring and the minimum-answer rules.
- Leader notifications and emailed personal reports require the project’s sender domain to be configured first; email setup is currently absent, so sending remains dependent on that setup and your domain choice.

## Technical approach
- Use TanStack Start routes and server functions, the existing Supabase client, and a migration with explicit grants, RLS, and narrow server-only access.
- Keep the current Playfair Display/Inter fonts, charcoal/warm-white/gold tokens, and TEF logo. Reuse the existing `/` contact anchor for the free-conversation buttons.