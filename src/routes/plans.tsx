import { createFileRoute } from "@tanstack/react-router";

import { PlanComparison } from "@/components/site/PlanComparison";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Five plans and preview pricing — MINIMA" },
      {
        name: "description",
        content:
          "Starter free; CLEAR 49 EGP concept preview; PLUS 99, PRO 199 and MAX 299 EGP coming soon. Annual prices: CLEAR 490, PLUS 990, PRO 1990, MAX promotional 2500 EGP (regular reference 3588). Informational only; no paid purchases.",
      },
      { property: "og:title", content: "Five plans and preview pricing — MINIMA" },
      {
        property: "og:description",
        content:
          "Compare Starter, CLEAR concept preview, and coming-soon PLUS, PRO and MAX. No paid subscriptions are launched.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PlansPage,
});

function PlansPage() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="paper-grain">
        <section className="mx-auto max-w-5xl px-5 py-20 md:py-28">
          <SectionHeading
            align="center"
            eyebrow={t("plans.eyebrow")}
            title={t("plans.title")}
            sub={t("plans.sub")}
            className="mb-14 animate-rise"
          />
          <PlanComparison showTable />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
