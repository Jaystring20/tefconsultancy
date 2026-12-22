import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Notice | The Esther Festus Consultancy" },
      {
        name: "description",
        content:
          "A plain-language explanation of how The Esther Festus Consultancy handles Workforce Check-In answers, team results, contact details, and site analytics.",
      },
      { property: "og:title", content: "Privacy Notice | The Esther Festus Consultancy" },
      {
        property: "og:description",
        content: "How we handle anonymous check-in answers, team summaries, contact details, and site analytics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/70">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2">
            <img src={logoImg} alt="The Esther Festus Consultancy" width={36} height={36} className="h-9 w-9 object-contain" />
            <span className="font-display text-base sm:text-lg">The Esther Festus</span>
          </Link>
          <Link to="/resources" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Resources
          </Link>
        </div>
      </header>
      <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">The Esther Festus Consultancy</p>
        <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Privacy, clearly.</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          We want you to know what happens to your information before you take part. This notice covers the Workforce Check-In and the rest of this website.
        </p>

        <div className="mt-12 space-y-10">
          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl">Your check-in answers</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We store your 33 ratings and any written answers you choose to share. We do not ask for your name or email with those answers, and we do not attach an account, device, or session identifier to an individual response. You can skip every question and every written answer.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Please do not write names or details that could identify you or someone else. If you use a team invitation, your answers are linked to that team only so a group summary can be prepared. The leader’s organisation and email are kept in the separate team setup record, not in each answer.
            </p>
          </section>

          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl">Team summaries</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Leaders can see a group summary only after at least five people respond. It includes section averages, the strongest areas, priorities, and combined written answers. A private results link is used to open it. Written answers can still reveal details by what someone chooses to write, so please leave identifying information out.
            </p>
          </section>

          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl">Email reports</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Report emails and leader notifications are not available yet. If email delivery is enabled later, it will only be used when you ask for a personal report or create a team, and the email address will not be added to the individual answer record. Until then, email addresses entered in the report field are not sent or saved.
            </p>
          </section>

          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl">Other information you share</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              When you request a guide or updates, we keep the email and details you provide so we can respond. If you sponsor a school, we keep your contact and payment-matching details to confirm the transfer and show its status. The contact form currently records that it was submitted, but does not save the message text.
            </p>
          </section>

          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl">Website analytics</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              This website uses Lovable visitor analytics. It records pages visited, where visitors came from, country, browser, operating system, device type, time on page, page speed, errors, and clicks on buttons and links. The site has no consent banner, so these counts apply to every visitor. The analytics uses no cookies, stores nothing on your device, keeps no IP addresses, and does not identify visitors or recognise returning visitors. Detailed records are kept for 90 days and daily summaries for one year. Lovable collects this data for us. <a className="text-gold underline underline-offset-4" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable’s privacy policy</a> explains how it handles it.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              The website also records selected actions such as guide views and downloads, consultation, workshop and speaking clicks, partnership clicks, and form submissions. These records include the action, brief page context, the referring page, and a random session code held in this browser tab. They do not include your check-in answers. The Consultancy’s authorised administrators can view these records in the site dashboard.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Page visits, time on page, page speed, and errors are recorded for every visitor, without cookies and without identifying anyone.
            </p>
          </section>

          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl">Where information goes</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Check-in answers and team details are held in the website’s Lovable Cloud database. The website checks your private team link before sharing a summary. Individual response records are not available through the public website. Other site records are available to authorised administrators. Administrator sign-in saves a session in the browser so the dashboard can recognise the signed-in account. The website loads its typefaces from Google Fonts, which receives your browser’s request for them. If you follow a link to Instagram, WhatsApp, Selar, or another outside service, that service has its own privacy practices and may receive information about your visit.
            </p>
          </section>

          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl">Keeping and removing answers</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We use answers to show your results and prepare group summaries. There is not yet a fixed automatic deletion date. Because individual answers are not linked to a person, we cannot look up or remove one person’s response by name or email. To ask a question about privacy, email <a className="text-gold underline underline-offset-4" href="mailto:theestherfestus@gmail.com">theestherfestus@gmail.com</a>.
            </p>
          </section>
        </div>
      </section>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted-foreground sm:px-8">
          <Link to="/resources/workforce-check-in-full" search={{ team: undefined, leader: undefined }} className="text-gold underline underline-offset-4">Return to the Workforce Check-In</Link>
        </div>
      </footer>
    </main>
  );
}