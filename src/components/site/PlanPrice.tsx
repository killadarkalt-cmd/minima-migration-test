import { BUSINESS } from "@/lib/business-config";
import type { BillingCycle, Product } from "@/lib/catalog-products";
import { useI18n } from "@/lib/i18n";

export function PriceText({ product, cycle }: { product: Product; cycle: BillingCycle }) {
  const { t, locale } = useI18n();
  const value = product.prices[cycle];
  if (value === 0) return <>{t("cat.free")}</>;
  if (value === null || !BUSINESS.currency) return <>{t("cat.priceMissing")}</>;
  return (
    <bdi>
      {new Intl.NumberFormat(locale, {
        style: "currency",
        currency: BUSINESS.currency,
        maximumFractionDigits: 0,
      }).format(value / 100)}
    </bdi>
  );
}

export function PlanPrices({ product }: { product: Product }) {
  const { t, locale } = useI18n();
  return (
    <div className="space-y-2">
      <p>
        <PriceText product={product} cycle="monthly" />
        {product.prices.monthly !== 0 ? <> / {t("checkout.monthly")}</> : null}
      </p>
      {product.prices.yearly !== null ? (
        <p className="text-sm">
          <PriceText product={product} cycle="yearly" /> / {t("checkout.yearly")}
        </p>
      ) : null}
      {product.regularYearlyPrice !== undefined ? (
        <div className="text-xs font-sans leading-relaxed">
          <p>{t("cat.promo")}</p>
          <p>
            {t("cat.regularAnnual")}:{" "}
            <bdi>
              {new Intl.NumberFormat(locale, {
                style: "currency",
                currency: "EGP",
                maximumFractionDigits: 0,
              }).format(product.regularYearlyPrice / 100)}
            </bdi>
          </p>
        </div>
      ) : null}
    </div>
  );
}
