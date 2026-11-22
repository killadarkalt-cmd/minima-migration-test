import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, CreditCard, Lock } from "lucide-react";
import { useState } from "react";

import { Notice } from "@/components/site/Notice";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { DictKey } from "@/lib/dictionary";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout preview — MINIMA CLEAR" },
      { name: "description", content: "A non-live checkout preview for the MINIMA CLEAR concept. Payments are not enabled." },
      { property: "og:title", content: "Checkout preview — MINIMA CLEAR" },
      { property: "og:description", content: "Non-live checkout preview. Payments are not enabled." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

const INCLUDES: DictKey[] = ["feat.everythingStarter", "feat.allThemes", "feat.customGradient", "feat.upload", "feat.layouts", "feat.saved"];

function Checkout() {
  const { t } = useI18n();
  const [cycle, setCycle] = useState("monthly");

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <Link to="/plans" className="nav-link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
          {t("checkout.back")}
        </Link>
        <h1 className="mt-6 text-4xl md:text-5xl">{t("checkout.title")}</h1>
        <Notice title={t("checkout.banner.title")} className="mt-6">
          {t("checkout.banner.body")}
        </Notice>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <form className="card-paper space-y-8 p-6 md:p-8" onSubmit={(e) => e.preventDefault()} aria-describedby="payments-disabled">
            <fieldset disabled className="space-y-4">
              <legend className="mb-2 font-display text-2xl">{t("checkout.details")}</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="co-name">{t("auth.name")}</Label>
                  <Input id="co-name" className="h-11 bg-paper" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="co-email">{t("auth.email")}</Label>
                  <Input id="co-email" type="email" className="h-11 bg-paper" />
                </div>
              </div>
            </fieldset>

            <fieldset disabled className="space-y-4">
              <legend className="mb-2 flex items-center gap-2 font-display text-2xl">
                {t("checkout.payment")}
              </legend>
              <p id="payments-disabled" className="flex items-center gap-2 text-sm text-muted-foreground">
                <Lock className="size-4" aria-hidden="true" />
                {t("checkout.paymentDisabled")}
              </p>
              <div className="space-y-4 rounded-lg border border-dashed border-input bg-muted/50 p-4 opacity-70">
                <div className="space-y-2">
                  <Label htmlFor="co-card">{t("checkout.cardNumber")}</Label>
                  <div className="relative">
                    <CreditCard className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                    <Input id="co-card" placeholder="•••• •••• •••• ••••" className="h-11 ps-9" autoComplete="off" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="co-exp">{t("checkout.expiry")}</Label>
                    <Input id="co-exp" placeholder="MM / YY" className="h-11" autoComplete="off" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="co-cvc">{t("checkout.cvc")}</Label>
                    <Input id="co-cvc" placeholder="•••" className="h-11" autoComplete="off" />
                  </div>
                </div>
              </div>
            </fieldset>

            <Button type="submit" size="xl" className="w-full" disabled>
              <Lock aria-hidden="true" />
              {t("checkout.submit")}
            </Button>
          </form>

          <aside className="space-y-6">
            <div className="card-paper p-6">
              <h2 className="font-display text-2xl">{t("checkout.summary")}</h2>
              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="font-medium" dir="ltr">MINIMA CLEAR</span>
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs text-accent-foreground">{t("plan.clear.badge")}</span>
              </div>
              <div className="mt-5 space-y-2">
                <p className="text-sm text-muted-foreground" id="cycle-label">{t("checkout.cycle")}</p>
                <ToggleGroup
                  type="single"
                  value={cycle}
                  onValueChange={(v) => v && setCycle(v)}
                  aria-labelledby="cycle-label"
                  className="grid grid-cols-2 rounded-lg bg-muted p-1"
                >
                  <ToggleGroupItem value="monthly" className="data-[state=on]:bg-card data-[state=on]:shadow-paper">{t("checkout.monthly")}</ToggleGroupItem>
                  <ToggleGroupItem value="yearly" className="data-[state=on]:bg-card data-[state=on]:shadow-paper">{t("checkout.yearly")}</ToggleGroupItem>
                </ToggleGroup>
              </div>
              <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">{t("checkout.price")}</dt>
                  <dd>{t("checkout.tba")}</dd>
                </div>
                <div className="flex justify-between font-semibold">
                  <dt>{t("checkout.total")}</dt>
                  <dd>{t("checkout.tba")}</dd>
                </div>
              </dl>
            </div>
            <div className="card-paper p-6">
              <h2 className="eyebrow font-sans text-muted-foreground">{t("checkout.includes")}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {INCLUDES.map((k) => (
                  <li key={k} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {t(k)}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
