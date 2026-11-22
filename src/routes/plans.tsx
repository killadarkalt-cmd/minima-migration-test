import { createFileRoute } from "@tanstack/react-router";

import { PlanComparison } from "@/components/site/PlanComparison";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Plans — Starter & MINIMA CLEAR" },
      { name: "description", content: "Compare MINIMA Starter (free) with the MINIMA CLEAR concept tier. Pricing to be announced." },
      { property: "og:title", content: "MINIMA Plans — Starter & CLEAR" },
      { property: "og:description", content: "Compare the free Starter planner with the MINIMA CLEAR concept tier." },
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
          <SectionHeading align="center" eyebrow={t("plans.eyebrow")} title={t("plans.title")} sub={t("plans.sub")} className="mb-14 animate-rise" />
          <PlanComparison showTable />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
