import { createFileRoute } from "@tanstack/react-router";

import { LegalDocument } from "@/components/site/LegalDocument";
import { ABOUT } from "@/lib/legal-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About MINIMA — Student Planner" },
      {
        name: "description",
        content:
          "Who makes MINIMA, the calm bilingual digital planner for students, and what we offer.",
      },
      { property: "og:title", content: "About MINIMA — Student Planner" },
      {
        property: "og:description",
        content:
          "Who makes MINIMA, the calm bilingual digital planner for students, and what we offer.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: () => <LegalDocument doc={ABOUT} />,
});
