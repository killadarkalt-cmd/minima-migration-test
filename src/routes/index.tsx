import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarRange,
  Feather,
  ListChecks,
  NotebookPen,
  Palette,
  Printer,
  Repeat,
  Sparkle,
  Target,
  Layers,
} from "lucide-react";

import { Faq } from "@/components/site/Faq";
import { PlanComparison } from "@/components/site/PlanComparison";
import { PlannerMockup } from "@/components/site/PlannerMockup";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import type { DictKey } from "@/lib/dictionary";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MINIMA — Plan better. Live better. | Student Planner" },
      {
        name: "description",
        content:
          "A calm, paper-inspired bilingual student planner: weekly schedules, tasks, notes, habits and printable pages.",
      },
      { property: "og:title", content: "MINIMA — Plan better. Live better." },
      {
        property: "og:description",
        content: "A calm, paper-inspired bilingual student planner with printable pages.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const BENEFITS: { icon: typeof Feather; title: DictKey; body: DictKey }[] = [
  { icon: Feather, title: "benefits.b1.title", body: "benefits.b1.body" },
  { icon: Target, title: "benefits.b2.title", body: "benefits.b2.body" },
  { icon: Layers, title: "benefits.b3.title", body: "benefits.b3.body" },
];

const FEATURES: { icon: typeof Feather; title: DictKey; body: DictKey }[] = [
  { icon: CalendarRange, title: "f.week.title", body: "f.week.body" },
  { icon: ListChecks, title: "f.tasks.title", body: "f.tasks.body" },
  { icon: NotebookPen, title: "f.notes.title", body: "f.notes.body" },
  { icon: Repeat, title: "f.habits.title", body: "f.habits.body" },
  { icon: Printer, title: "f.print.title", body: "f.print.body" },
  { icon: Palette, title: "f.personal.title", body: "f.personal.body" },
];

function Landing() {
  const { t, formatDate } = useI18n();
  const printDays = Array.from({ length: 7 }, (_, i) =>
    formatDate(new Date(2026, 0, 5 + i), { weekday: "short" }),
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="paper-grain relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 md:pt-24 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
            <div className="space-y-8">
              <p className="eyebrow animate-rise text-primary">{t("hero.eyebrow")}</p>
              <h1 className="animate-rise text-balance text-[3.4rem] leading-[0.98] text-foreground [animation-delay:80ms] sm:text-7xl lg:text-[5.5rem]">
                {t("hero.title1")}
                <br />
                <em className="text-primary not-italic [font-style:italic] rtl:[font-style:normal]">
                  {t("hero.title2")}
                </em>
              </h1>
              <p className="max-w-lg animate-rise text-pretty text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
                {t("hero.sub")}
              </p>
              <div className="flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
                <Button asChild size="xl" className="group">
                  <Link to="/app">
                    {t("hero.ctaPrimary")}
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild size="xl" variant="paper">
                  <Link to="/plans">{t("hero.ctaSecondary")}</Link>
                </Button>
              </div>
              <p className="animate-rise text-sm text-muted-foreground [animation-delay:320ms]">
                {t("hero.note")}
              </p>
            </div>
            <div className="animate-rise px-2 [animation-delay:200ms] sm:px-6">
              <PlannerMockup />
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-y border-border bg-paper">
          <div className="mx-auto grid max-w-6xl gap-px px-5 md:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4 py-10 md:px-6 md:first:ps-0">
                <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h2 className="font-sans text-base font-semibold">{t(title)}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(body)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 md:py-32">
          <SectionHeading eyebrow={t("features.eyebrow")} title={t("features.title")} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="card-paper group p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:rotate-[-6deg]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl">{t(title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(body)}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Printable split */}
        <section className="bg-paper-deep/60">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <div
                className="rounded-xl border border-border bg-paper p-6 shadow-sheet"
                aria-hidden="true"
              >
                <div className="flex items-baseline justify-between border-b border-foreground/80 pb-2">
                  <span className="tracking-brand text-[0.6rem] font-semibold" dir="ltr">
                    MINIMA
                  </span>
                  <span className="font-display text-sm">{t("brand.line")}</span>
                </div>
                <div className="mt-3 grid grid-cols-7 gap-1">
                  {printDays.map((d, i) => (
                    <div key={d} className="space-y-1">
                      <p className="border-b border-border pb-1 text-[0.6rem] font-semibold">{d}</p>
                      <div className="ruled h-28">
                        {i % 2 === 0 ? (
                          <div className="mt-1 h-2 w-4/5 rounded-sm bg-cat-class" />
                        ) : null}
                        {i % 3 === 1 ? (
                          <div className="mt-3 h-2 w-3/5 rounded-sm bg-cat-study" />
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="order-1 space-y-6 md:order-2">
              <SectionHeading
                eyebrow={t("split.eyebrow")}
                title={t("split.title")}
                sub={t("split.body")}
              />
              <Button asChild variant="link" className="px-0 text-base">
                <Link to="/app/print">
                  {t("split.cta")} <ArrowRight className="rtl:rotate-180" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Plans */}
        <section id="plans" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-24 md:py-32">
          <SectionHeading
            align="center"
            eyebrow={t("plans.eyebrow")}
            title={t("plans.title")}
            sub={t("plans.sub")}
            className="mb-14"
          />
          <PlanComparison />
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-24">
          <SectionHeading
            align="center"
            eyebrow={t("faq.eyebrow")}
            title={t("faq.title")}
            className="mb-10"
          />
          <Faq />
        </section>

        {/* CTA */}
        <section className="px-5 pb-24">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground md:py-20">
            <div
              className="paper-grain pointer-events-none absolute inset-0 opacity-30"
              aria-hidden="true"
            />
            <Sparkle className="relative mx-auto size-6 opacity-70" aria-hidden="true" />
            <h2 className="relative mx-auto mt-5 max-w-xl text-balance text-4xl md:text-5xl">
              {t("cta.title")}
            </h2>
            <Button asChild variant="paper" size="xl" className="relative mt-8">
              <Link to="/app">{t("cta.button")}</Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
