import { Fragment, type ReactNode } from "react";

import { BUSINESS } from "@/lib/business-config";
import { useI18n, type Lang } from "@/lib/i18n";
import type { Bi, LegalDoc } from "@/lib/legal-content";

import { Notice } from "./Notice";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Missing-value marker used everywhere an owner-supplied business detail is absent. */
export function OwnerMissing() {
  const { t } = useI18n();
  return (
    <mark className="rounded bg-notice px-1.5 py-0.5 text-notice-foreground">
      [{t("owner.missing")}]
    </mark>
  );
}

function field(key: string, lang: Lang): string | null {
  const b = BUSINESS;
  switch (key) {
    case "legalName":
      return b.legalName;
    case "registrationNumber":
      return b.registrationNumber;
    case "supportEmail":
      return b.supportEmail;
    case "supportPhone":
      return b.supportPhone;
    case "country":
      return b.country?.[lang] ?? null;
    case "refundWindowDays":
      return b.refundWindowDays === null ? null : String(b.refundWindowDays);
    default:
      return null;
  }
}

/** Renders text, replacing {field} tokens with config values or a visible missing marker. */
export function Filled({ text }: { text: Bi }) {
  const { lang } = useI18n();
  const parts = text[lang].split(/(\{\w+\})/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\{(\w+)\}$/.exec(part);
        if (!m?.[1]) return <Fragment key={i}>{part}</Fragment>;
        const v = field(m[1], lang);
        return v ? <bdi key={i}>{v}</bdi> : <OwnerMissing key={i} />;
      })}
    </>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="paper-grain">
        <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function LegalDocument({ doc, isPolicy = false }: { doc: LegalDoc; isPolicy?: boolean }) {
  const { t, lang } = useI18n();
  return (
    <PageShell>
      <article className="space-y-10">
        <header className="space-y-4">
          <h1 className="text-balance text-4xl leading-tight md:text-5xl">{doc.title[lang]}</h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            <Filled text={doc.intro} />
          </p>
          {isPolicy ? (
            <p className="text-sm text-muted-foreground">
              {t("legal.updated")}:{" "}
              {BUSINESS.policiesEffectiveDate ? (
                <bdi>{BUSINESS.policiesEffectiveDate}</bdi>
              ) : (
                <OwnerMissing />
              )}
            </p>
          ) : null}
          {isPolicy ? <Notice title={t("legal.draft")}>{t("owner.missingNote")}</Notice> : null}
        </header>
        {doc.sections.length > 2 ? (
          <nav aria-label={t("legal.toc")} className="card-paper p-5">
            <p className="eyebrow mb-3 text-muted-foreground">{t("legal.toc")}</p>
            <ol className="grid gap-2 text-sm sm:grid-cols-2">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="nav-link inline-flex min-h-10 items-center">
                    {s.title[lang]}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {doc.sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-h`}
            className="scroll-mt-24 space-y-4"
          >
            <h2 id={`${s.id}-h`} className="text-2xl md:text-3xl">
              {s.title[lang]}
            </h2>
            {s.blocks.map((b, i) =>
              "p" in b ? (
                <p key={i} className="leading-relaxed text-foreground/85">
                  <Filled text={b.p} />
                </p>
              ) : (
                <ul key={i} className="list-disc space-y-2 ps-6 leading-relaxed text-foreground/85">
                  {b.list.map((item, j) => (
                    <li key={j}>
                      <Filled text={item} />
                    </li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </article>
    </PageShell>
  );
}
