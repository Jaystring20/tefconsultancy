import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { ninetyDayPlan } from "@/lib/resource-tools/content/phase2";

export const Route = createFileRoute("/resources/90-day-plan")({
  head: () => ({
    meta: [
      { title: "90-Day Plan | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes, ten questions. See whether you are ready to start a 90-day plan, and what to settle first." },
      { property: "og:title", content: "90-Day Plan | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes, ten questions. See whether you are ready to start a 90-day plan, and what to settle first." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/90-day-plan" }],
  }),
  component: () => <ResourcePage tool={ninetyDayPlan} />,
});
