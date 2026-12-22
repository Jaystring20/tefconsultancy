import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage } from "@/components/resource-page";
import { teacherRetention } from "@/lib/resource-tools/content/teacher-retention";

export const Route = createFileRoute("/resources/teacher-retention-checklist")({
  head: () => ({
    meta: [
      { title: "Teacher Retention Checklist | The Esther Festus Consultancy" },
      { name: "description", content: "Three minutes, ten questions. See what keeps teachers and what pushes them out, and what to fix first." },
      { property: "og:title", content: "Teacher Retention Checklist | The Esther Festus Consultancy" },
      { property: "og:description", content: "Three minutes, ten questions. See what keeps teachers and what pushes them out, and what to fix first." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/teacher-retention-checklist" }],
  }),
  component: () => <ResourcePage tool={teacherRetention} />,
});
