import { createFileRoute } from "@tanstack/react-router";
import { AtSign, Building2, Clock, Mail, MapPin, Phone, ReceiptText } from "lucide-react";
import type { ReactNode } from "react";

import { OwnerMissing, PageShell } from "@/components/site/LegalDocument";
import { Notice } from "@/components/site/Notice";
import { BUSINESS } from "@/lib/business-config";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact MINIMA — Support" },
      {
        name: "description",
        content: "Contact details for MINIMA support: email, phone, business address and hours.",
      },
      { property: "og:title", content: "Contact MINIMA" },
      { property: "og:description", content: "How to reach MINIMA support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 py-4">
      <span
        className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="mt-0.5 break-words font-medium">{children}</dd>
      </div>
    </div>
  );
}

function ContactPage() {
  const { t, lang } = useI18n();
  const b = BUSINESS;
  return (
    <PageShell>
      <h1 className="text-4xl md:text-5xl">{t("contact.title")}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t("contact.sub")}</p>
      <dl className="card-paper mt-10 divide-y divide-border px-6">
        <Row icon={<Mail className="size-4" />} label={t("contact.email")}>
          {b.supportEmail ? (
            <a className="nav-link" href={`mailto:${b.supportEmail}`} dir="ltr">
              {b.supportEmail}
            </a>
          ) : (
            <OwnerMissing />
          )}
        </Row>
        <Row icon={<Phone className="size-4" />} label={t("contact.phone")}>
          {b.supportPhones.length ? (
            <span className="flex flex-wrap gap-x-4 gap-y-1">
              {b.supportPhones.map((n) => (
                <a key={n} className="nav-link" href={`tel:${n}`} dir="ltr">
                  {n}
                </a>
              ))}
            </span>
          ) : (
            <OwnerMissing />
          )}
        </Row>
        <Row icon={<AtSign className="size-4" />} label="Instagram · TikTok">
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            {b.social.map((x) => (
              <a
                key={x.label}
                className="nav-link"
                href={x.href}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
              >
                {x.label}
              </a>
            ))}
          </span>
        </Row>
        <Row icon={<Clock className="size-4" />} label={t("contact.hours")}>
          {b.supportHours?.[lang] ?? <OwnerMissing />}
        </Row>
        <Row icon={<MapPin className="size-4" />} label={t("contact.address")}>
          {b.address?.[lang] ?? <OwnerMissing />}
        </Row>
        <Row icon={<Building2 className="size-4" />} label={t("contact.legalName")}>
          {b.legalName ?? <OwnerMissing />}
        </Row>
        <Row
          icon={<ReceiptText className="size-4" />}
          label={`${t("contact.reg")} · ${t("contact.tax")}`}
        >
          {b.registrationNumber ?? <OwnerMissing />} · {b.taxNumber ?? <OwnerMissing />}
        </Row>
      </dl>
      <Notice className="mt-6">{t("contact.formNote")}</Notice>
      <Notice className="mt-3">{t("owner.missingNote")}</Notice>
    </PageShell>
  );
}
