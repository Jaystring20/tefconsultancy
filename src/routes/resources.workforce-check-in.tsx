import { createFileRoute } from "@tanstack/react-router";
import { redirect } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { workforceCheckIn } from "@/lib/resource-tools/content/workforce-check-in";

export const Route = createFileRoute("/resources/workforce-check-in")({
  head: () => ({
    meta: [
      { title: "Workforce Check-In | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes, ten questions. See where your workforce is strong, where it is quietly struggling, and what to do first." },
      { property: "og:title", content: "Workforce Check-In | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes, ten questions. See where your workforce is strong, where it is quietly struggling, and what to do first." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/workforce-check-in" }],
  }),
  validateSearch: (raw: Record<string, unknown>) => ({
    team: typeof raw.team === "string" ? raw.team : undefined,
    leader: typeof raw.leader === "string" ? raw.leader : undefined,
  }),
  beforeLoad: ({ search }) => {
    // Old team and leader links from the full check keep working at the full check's new address.
    if (search.team || search.leader) {
      throw redirect({ to: "/resources/workforce-check-in-full", search });
    }
  },
  component: () => <ResourcePage tool={workforceCheckIn} />,
});
