import { createFileRoute } from "@tanstack/react-router";
import { DearLeader } from "@/components/dear-leader";

export const Route = createFileRoute("/resources/dear-leader")({
  head: () => ({
    meta: [
      { title: "Dear Leader: a daily leadership lesson | The Esther Festus Consultancy" },
      { name: "description", content: "A daily leadership lesson to start your day. Two minutes. One action." },
      { property: "og:title", content: "Dear Leader: a daily leadership lesson | The Esther Festus Consultancy" },
      { property: "og:description", content: "A daily leadership lesson to start your day. Two minutes. One action." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://tefconsultancy.vercel.app/resources/dear-leader" }],
  }),
  component: DearLeader,
});
