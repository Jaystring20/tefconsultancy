import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { salesHandover } from "@/lib/resource-tools/content/phase2";

export const Route = createFileRoute("/resources/sales-handover-toolkit")({
  head: () => ({
    meta: [
      { title: "Sales Handover Toolkit | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes, ten questions. See where promises slip between sales and delivery, and fix the first gap." },
      { property: "og:title", content: "Sales Handover Toolkit | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes, ten questions. See where promises slip between sales and delivery, and fix the first gap." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/sales-handover-toolkit" }],
  }),
  component: () => <ResourcePage tool={salesHandover} />,
});
