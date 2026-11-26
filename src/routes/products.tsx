import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { OwnerMissing, PageShell } from "@/components/site/LegalDocument";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/business-config";
import { PRODUCTS, type Product } from "@/lib/catalog-products";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & plans — MINIMA" },
      { name: "description", content: "The MINIMA product catalogue: the free Starter planner and the MINIMA CLEAR subscription." },
      { property: "og:title", content: "MINIMA products & plans" },
      { property: "og:description", content: "Starter (free) and MINIMA CLEAR digital planner plans." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

export function PriceText({ product, cycle }: { product: Product; cycle: "monthly" | "yearly" }) {
  const { t, locale } = useI18n();
  const v = product.prices[cycle];
  if (v === 0) return <>{t("cat.free")}</>;
  if (v === null || !BUSINESS.currency) return <OwnerMissing />;
  return <bdi>{new Intl.NumberFormat(locale, { style: "currency", currency: BUSINESS.currency }).format(v / 100)}</bdi>;
}

function ProductsPage() {
  const { t } = useI18n();
  return (
    <PageShell>
      <SectionHeading eyebrow={t("cat.eyebrow")} title={t("cat.title")} sub={t("cat.sub")} />
      <div className="mt-12 space-y-8">
        {PRODUCTS.map((p) => (
          <article key={p.id} className="card-paper p-6 md:p-8" aria-labelledby={`${p.id}-name`}>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id={`${p.id}-name`} className="text-3xl" dir="ltr">{t(p.nameKey)}</h2>
              {p.paid ? <Badge variant="outline">{t("plan.clear.badge")}</Badge> : null}
            </div>
            <p className="mt-3 leading-relaxed text-foreground/85">{t(p.longKey)}</p>
            <dl className="mt-6 grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-2">
              <div><dt className="text-muted-foreground">{t("cat.type")}</dt><dd className="font-medium">{t("cat.typeValue")}</dd></div>
              <div><dt className="text-muted-foreground">{t("cat.delivery")}</dt><dd className="font-medium">{t("cat.deliveryValue")}</dd></div>
              <div><dt className="text-muted-foreground">{t("cat.priceMonthly")}</dt><dd className="font-medium"><PriceText product={p} cycle="monthly" /></dd></div>
              <div><dt className="text-muted-foreground">{t("cat.priceYearly")}</dt><dd className="font-medium"><PriceText product={p} cycle="yearly" /></dd></div>
            </dl>
            <h3 className="eyebrow mt-6 font-sans text-muted-foreground">{t("cat.features")}</h3>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {p.features.map((k) => (
                <li key={k} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{t(k)}</li>
              ))}
            </ul>
            <Button asChild size="lg" variant={p.paid ? "default" : "paper"} className="mt-6 w-full sm:w-auto">
              {p.paid ? <Link to="/checkout">{t("cat.choose")} {t(p.nameKey)}</Link> : <Link to="/sign-up">{t("cat.start")}</Link>}
            </Button>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
