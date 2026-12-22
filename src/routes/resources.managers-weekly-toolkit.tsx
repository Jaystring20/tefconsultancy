import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { managersWeekly } from "@/lib/resource-tools/content/phase2";

export const Route = createFileRoute("/resources/managers-weekly-toolkit")({
  head: () => ({
    meta: [
      { title: "Manager's Weekly Toolkit | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes, ten questions. See how steady your weekly management rhythm is, and get a simple week to follow." },
      { property: "og:title", content: "Manager's Weekly Toolkit | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes, ten questions. See how steady your weekly management rhythm is, and get a simple week to follow." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/managers-weekly-toolkit" }],
  }),
  component: () => <ResourcePage tool={managersWeekly} />,
});
