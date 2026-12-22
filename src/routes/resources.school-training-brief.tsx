import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { schoolTrainingBrief } from "@/lib/resource-tools/content/school-training-brief";

export const Route = createFileRoute("/resources/school-training-brief")({
  head: () => ({
    meta: [
      { title: "School Training Brief | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes, ten questions. See whether your school is ready to get real value from staff training." },
      { property: "og:title", content: "School Training Brief | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes, ten questions. See whether your school is ready to get real value from staff training." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/school-training-brief" }],
  }),
  component: () => <ResourcePage tool={schoolTrainingBrief} />,
});
