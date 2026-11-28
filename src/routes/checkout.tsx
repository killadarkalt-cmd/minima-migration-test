import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";

import { Notice } from "@/components/site/Notice";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { checkoutSelection, PRODUCTS, getProduct } from "@/lib/catalog-products";
import { PlanPrices, PriceText } from "@/components/site/PlanPrice";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/checkout")({
  validateSearch: checkoutSelection,
  head: () => ({
    meta: [
      { title: "Informational plan preview — MINIMA" },
      {
        name: "description",
        content:
          "View selected MINIMA monthly or annual informational pricing. No personal or payment data collected; no orders or payments can be submitted.",
      },
      { property: "og:title", content: "Informational plan preview — MINIMA" },
      {
        property: "og:description",
        content:
          "Paid plans are not for sale. Public informational preview only; no orders or payments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { t } = useI18n();
  const { plan, cycle } = Route.useSearch();
  const navigate = Route.useNavigate();
  const product = getProduct(plan);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <Button asChild variant="ghost">
          <Link to="/plans">
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
            {t("checkout.back")}
          </Link>
        </Button>
        <h1 className="mt-6 text-4xl md:text-5xl">{t("checkout.title")}</h1>
        <Notice title={t("checkout.banner.title")} className="mt-6">
          {t("checkout.banner.body")}
        </Notice>
        <section className="card-paper mt-8 p-6 md:p-8" aria-labelledby="preview-summary">
          <h2 id="preview-summary" className="text-2xl">
            {t("checkout.summary")}
          </h2>
          <div className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2">
            <Select
              value={plan}
              onValueChange={(value) =>
                void navigate({ search: checkoutSelection({ plan: value, cycle }), replace: true })
              }
            >
              <SelectTrigger className="w-full" aria-label={t("checkout.selected")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PRODUCTS.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {t(p.nameKey)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <ToggleGroup
              type="single"
              value={cycle}
              onValueChange={(value) => {
                if (value)
                  void navigate({
                    search: { plan, cycle: value === "yearly" ? "yearly" : "monthly" },
                    replace: true,
                  });
              }}
              aria-label={t("checkout.cycle")}
              className="grid grid-cols-2 rounded-lg bg-muted p-1"
            >
              <ToggleGroupItem value="monthly" className="data-[state=on]:bg-card">
                {t("checkout.monthly")}
              </ToggleGroupItem>
              <ToggleGroupItem value="yearly" className="data-[state=on]:bg-card">
                {t("checkout.yearly")}
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <dl className="mt-5 space-y-4 text-sm" aria-live="polite">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
              <dt>{t("checkout.selected")}</dt>
              <dd>
                <bdi>{t(product.nameKey)}</bdi>
              </dd>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
              <dt>{t("checkout.cycle")}</dt>
              <dd>{t(cycle === "yearly" ? "checkout.yearly" : "checkout.monthly")}</dd>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
              <dt>{t("checkout.price")}</dt>
              <dd>
                <PriceText product={product} cycle={cycle} />
              </dd>
            </div>
          </dl>
          {cycle === "yearly" && product.regularYearlyPrice !== undefined ? (
            <div className="mt-4 text-sm">
              <PlanPrices product={product} />
            </div>
          ) : null}
          <p className="mt-5 text-sm font-medium text-muted-foreground">
            {t(
              product.status === "preview"
                ? "plan.clear.badge"
                : product.status === "comingSoon"
                  ? "plan.more.soon"
                  : "cat.free",
            )}
          </p>
          {product.status === "comingSoon" ? (
            <p className="mt-3 text-sm text-muted-foreground">{t(product.longKey)}</p>
          ) : (
            <h3 className="eyebrow mt-8 text-muted-foreground">
              {t(product.status === "preview" ? "checkout.includes" : "cat.features")}
            </h3>
          )}
          <ul className="mt-4 space-y-3 text-sm">
            {product.features.map((k) => (
              <li key={k} className="flex gap-3">
                <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {t(k)}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
