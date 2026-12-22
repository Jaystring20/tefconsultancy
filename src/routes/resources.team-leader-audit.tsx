import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { teamLeaderAudit } from "@/lib/resource-tools/content/phase2";

export const Route = createFileRoute("/resources/team-leader-audit")({
  head: () => ({
    meta: [
      { title: "Team Leader Audit | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes, ten statements. See your leadership strengths and blind spots, and one change to make this month." },
      { property: "og:title", content: "Team Leader Audit | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes, ten statements. See your leadership strengths and blind spots, and one change to make this month." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/team-leader-audit" }],
  }),
  component: () => <ResourcePage tool={teamLeaderAudit} />,
});
