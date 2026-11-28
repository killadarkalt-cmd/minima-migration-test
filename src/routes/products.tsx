import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { PageShell } from "@/components/site/LegalDocument";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlanPrices } from "@/components/site/PlanPrice";
import { PRODUCTS } from "@/lib/catalog-products";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & plans — MINIMA" },
      {
        name: "description",
        content:
          "MINIMA informational prices: CLEAR 49/490 EGP, PLUS 99/990, PRO 199/1990 monthly/yearly; MAX 299 monthly, 2500 annual promotion (regular reference 3588). No paid purchases.",
      },
      { property: "og:title", content: "MINIMA products & plans" },
      {
        property: "og:description",
        content:
          "Starter free; CLEAR concept preview; PLUS, PRO and MAX coming soon. Monthly and annual prices are informational. Paid subscriptions are not launched.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { t } = useI18n();
  return (
    <PageShell>
      <SectionHeading eyebrow={t("cat.eyebrow")} title={t("cat.title")} sub={t("cat.sub")} />
      <div className="mt-12 space-y-8">
        {PRODUCTS.map((p) => (
          <article key={p.id} className="card-paper p-6 md:p-8" aria-labelledby={`${p.id}-name`}>
            <div className="grid min-w-0 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <h2 id={`${p.id}-name`} className="text-3xl" dir="ltr">
                {t(p.nameKey)}
              </h2>
              {p.status !== "available" ? (
                <Badge variant="outline">
                  {t(p.status === "preview" ? "plan.clear.badge" : "plan.more.soon")}
                </Badge>
              ) : null}
            </div>
            <p className="mt-3 leading-relaxed text-foreground/85">{t(p.longKey)}</p>
            <dl className="mt-6 grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">{t("cat.type")}</dt>
                <dd className="font-medium">{t("cat.typeValue")}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{t("checkout.price")}</dt>
                <dd className="font-medium">
                  <PlanPrices product={p} />
                </dd>
              </div>
            </dl>
            {p.features.length > 0 ? (
              <h3 className="eyebrow mt-6 font-sans text-muted-foreground">
                {t(p.status === "preview" ? "cat.previewFeatures" : "cat.features")}
              </h3>
            ) : null}
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {p.features.map((k) => (
                <li key={k} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {t(k)}
                </li>
              ))}
            </ul>
            {p.status === "available" ? (
              <Button asChild size="lg" variant="paper" className="mt-6 w-full sm:w-auto">
                <Link to="/sign-up">{t("cat.start")}</Link>
              </Button>
            ) : p.status === "preview" ? (
              <Button asChild size="lg" variant="paper" className="mt-6 w-full sm:w-auto">
                <Link to="/checkout" search={{ plan: "clear", cycle: "monthly" }}>
                  {t("plan.clear.cta")}
                </Link>
              </Button>
            ) : null}
          </article>
        ))}
      </div>
    </PageShell>
  );
}
