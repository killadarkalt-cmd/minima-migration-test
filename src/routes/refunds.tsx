import { createFileRoute } from "@tanstack/react-router";

import { LegalDocument } from "@/components/site/LegalDocument";
import { REFUNDS } from "@/lib/legal-content";

export const Route = createFileRoute("/refunds")({
  head: () => ({
    meta: [
      { title: "Refund & Cancellation Policy — MINIMA" },
      {
        name: "description",
        content: "How cancelling and refunds work for paid MINIMA CLEAR subscriptions.",
      },
      { property: "og:title", content: "Refund & Cancellation Policy — MINIMA" },
      {
        property: "og:description",
        content: "How cancelling and refunds work for paid MINIMA CLEAR subscriptions.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/refunds" }],
  }),
  component: () => <LegalDocument doc={REFUNDS} isPolicy />,
});
