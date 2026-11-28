import { Link } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";

import { PlanPrices } from "@/components/site/PlanPrice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DictKey } from "@/lib/dictionary";
import { PRODUCTS, getProduct } from "@/lib/catalog-products";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const STARTER = getProduct("starter").features;
const CLEAR = getProduct("clear").features;

const TABLE: { key: DictKey; starter: boolean }[] = [
  { key: "feat.core", starter: true },
  { key: "feat.views", starter: true },
  { key: "feat.tasks", starter: true },
  { key: "feat.notes", starter: true },
  { key: "feat.habits", starter: true },
  { key: "feat.print", starter: true },
  { key: "feat.themes", starter: true },
  { key: "feat.stickers", starter: true },
  { key: "feat.allThemes", starter: false },
  { key: "feat.customGradient", starter: false },
  { key: "feat.upload", starter: false },
  { key: "feat.layouts", starter: false },
  { key: "feat.saved", starter: false },
];

export function PlanComparison({ showTable = false }: { showTable?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="space-y-10">
      <div className="grid gap-6 md:grid-cols-2">
        <article className="card-paper flex flex-col p-8">
          <h3 className="text-3xl">{t("plan.starter.name")}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{t("plan.starter.desc")}</p>
          <div className="mt-6 font-display text-4xl text-foreground">
            <PlanPrices product={getProduct("starter")} />
          </div>
          <ul className="mt-8 flex-1 space-y-3 text-sm">
            {STARTER.map((k) => (
              <li key={k} className="flex items-start gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {t(k)}
              </li>
            ))}
          </ul>
          <Button asChild variant="paper" size="xl" className="mt-8">
            <Link to="/app">{t("plan.starter.cta")}</Link>
          </Button>
        </article>

        <article className="relative flex flex-col overflow-hidden rounded-xl bg-primary p-8 text-primary-foreground shadow-lift">
          <div
            className="paper-grain pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
          />
          <div className="relative grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <h3 className="text-3xl" dir="ltr">
              {t("plan.clear.name")}
            </h3>
            <Badge
              variant="outline"
              className="border-primary-foreground/40 text-primary-foreground"
            >
              {t("plan.clear.badge")}
            </Badge>
          </div>
          <p className="relative mt-2 text-sm text-primary-foreground/75">{t("plan.clear.desc")}</p>
          <div className="relative mt-6 font-display text-2xl leading-[2.5rem]">
            <PlanPrices product={getProduct("clear")} />
          </div>
          <ul className="relative mt-8 flex-1 space-y-3 text-sm">
            {CLEAR.map((k) => (
              <li key={k} className="flex items-start gap-3">
                <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t(k)}
              </li>
            ))}
          </ul>
          <Button asChild variant="paper" size="xl" className="relative mt-8">
            <Link to="/checkout" search={{ plan: "clear", cycle: "monthly" }}>
              {t("plan.clear.cta")}
            </Link>
          </Button>
        </article>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {PRODUCTS.filter((p) => p.status === "comingSoon").map((p) => (
          <article key={p.id} className="card-paper p-6 opacity-90">
            <h3 className="text-2xl" dir="ltr">
              {t(p.nameKey)}
            </h3>
            <div className="mt-3 font-display text-xl">
              <PlanPrices product={p} />
            </div>
            <Badge variant="outline" className="mt-4">
              {t("plan.more.soon")}
            </Badge>
            <p className="mt-3 text-sm text-muted-foreground">{t(p.longKey)}</p>
          </article>
        ))}
      </div>
      <p className="text-center text-sm text-muted-foreground">{t("plans.noPricing")}</p>

      {showTable ? (
        <div className="card-paper overflow-x-auto">
          <table className="w-full min-w-[850px] text-sm">
            <caption className="sr-only">{t("plans.compare")}</caption>
            <thead>
              <tr className="border-b border-border text-start">
                <th scope="col" className="p-4 text-start font-medium text-muted-foreground">
                  {t("plans.tableFeature")}
                </th>
                <th scope="col" className="p-4 text-center font-semibold">
                  {t("plan.starter.name")}
                  <div className="mt-1 font-normal">
                    <PlanPrices product={getProduct("starter")} />
                  </div>
                </th>
                <th scope="col" className="p-4 text-center font-semibold">
                  <bdi>{t("plan.clear.name")}</bdi>
                  <div className="mt-1 font-normal">
                    <PlanPrices product={getProduct("clear")} />
                  </div>
                  <p className="mt-1 text-xs font-normal">{t("plan.clear.badge")}</p>
                </th>
                {PRODUCTS.filter((p) => p.status === "comingSoon").map((p) => (
                  <th key={p.id} scope="col" className="p-4 text-center font-semibold">
                    <bdi>{t(p.nameKey)}</bdi>
                    <div className="mt-1 font-normal">
                      <PlanPrices product={p} />
                    </div>
                    <p className="mt-1 text-xs font-normal">{t("plan.more.soon")}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TABLE.map((row) => (
                <tr key={row.key} className="border-b border-border/60 last:border-0">
                  <th scope="row" className="p-4 text-start font-normal">
                    {t(row.key)}
                  </th>
                  <td className="p-4 text-center">
                    <Mark on={row.starter} />
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-xs">{t("cat.previewFeatures")}</span>
                  </td>
                  {PRODUCTS.filter((p) => p.status === "comingSoon").map((p) => (
                    <td key={p.id} className="p-4 text-center">
                      <span className="text-xs text-muted-foreground">{t("plan.more.soon")}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );

  function Mark({ on }: { on: boolean }) {
    return on ? (
      <Check className={cn("mx-auto size-4 text-primary")} aria-label={t("plans.included")} />
    ) : (
      <Minus
        className="mx-auto size-4 text-muted-foreground/60"
        aria-label={t("plans.notIncluded")}
      />
    );
  }
}
