import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { ownersDelegation } from "@/lib/resource-tools/content/phase2";

export const Route = createFileRoute("/resources/owners-delegation-toolkit")({
  head: () => ({
    meta: [
      { title: "Owner's Delegation Toolkit | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes, ten questions. See how much depends on you, and the one task to hand off this week." },
      { property: "og:title", content: "Owner's Delegation Toolkit | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes, ten questions. See how much depends on you, and the one task to hand off this week." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/owners-delegation-toolkit" }],
  }),
  component: () => <ResourcePage tool={ownersDelegation} />,
});
