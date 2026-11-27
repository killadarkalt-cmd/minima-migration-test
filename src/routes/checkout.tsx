import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";

import { Notice } from "@/components/site/Notice";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { getProduct } from "@/lib/catalog-products";
import { PriceText } from "./products";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Informational plan preview — MINIMA CLEAR" },
      { name: "description", content: "Informational CLEAR concept preview at 49 EGP monthly. No personal or payment data collected; no orders or payments can be submitted." },
      { property: "og:title", content: "Informational plan preview — MINIMA CLEAR" },
      { property: "og:description", content: "CLEAR is not for sale. Informational preview only; no orders or payments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { t } = useI18n();
  const product = getProduct("clear");
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <Button asChild variant="ghost"><Link to="/plans"><ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />{t("checkout.back")}</Link></Button>
        <h1 className="mt-6 text-4xl md:text-5xl">{t("checkout.title")}</h1>
        <Notice title={t("checkout.banner.title")} className="mt-6">{t("checkout.banner.body")}</Notice>
        <section className="card-paper mt-8 p-6 md:p-8" aria-labelledby="preview-summary">
          <h2 id="preview-summary" className="text-2xl">{t("checkout.summary")}</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex flex-wrap justify-between gap-3"><dt>{t("checkout.selected")}</dt><dd><bdi>{t(product.nameKey)}</bdi></dd></div>
            <div className="flex flex-wrap justify-between gap-3"><dt>{t("checkout.price")}</dt><dd><PriceText product={product} cycle="monthly" /></dd></div>
            <div className="flex flex-wrap justify-between gap-3"><dt>{t("cat.priceYearly")}</dt><dd>{t("cat.priceMissing")}</dd></div>
          </dl>
          <p className="mt-5 text-sm font-medium text-muted-foreground">{t("plan.clear.badge")}</p>
          <h3 className="eyebrow mt-8 text-muted-foreground">{t("checkout.includes")}</h3>
          <ul className="mt-4 space-y-3 text-sm">{product.features.map((k) => <li key={k} className="flex gap-3"><Check className="size-4 shrink-0 text-primary" aria-hidden="true" />{t(k)}</li>)}</ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
