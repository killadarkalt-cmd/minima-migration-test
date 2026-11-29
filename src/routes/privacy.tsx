import { createFileRoute } from "@tanstack/react-router";

import { LegalDocument } from "@/components/site/LegalDocument";
import { PRIVACY } from "@/lib/legal-content";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — MINIMA" },
      {
        name: "description",
        content:
          "How MINIMA handles your account, planner data, device storage and visitor analytics.",
      },
      { property: "og:title", content: "Privacy Policy — MINIMA" },
      {
        property: "og:description",
        content:
          "How MINIMA handles your account, planner data, device storage and visitor analytics.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: () => <LegalDocument doc={PRIVACY} isPolicy />,
});
