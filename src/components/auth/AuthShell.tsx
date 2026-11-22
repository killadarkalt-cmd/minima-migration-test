import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { LanguageToggle } from "@/components/site/LanguageToggle";
import { Logo } from "@/components/site/Logo";
import { Notice } from "@/components/site/Notice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/lib/i18n";

export function AuthShell({ title, sub, children, footer }: { title: string; sub: string; children: ReactNode; footer: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1fr_1.1fr]">
      <aside className="paper-grain relative hidden flex-col justify-between overflow-hidden border-e border-border bg-paper-deep/60 p-12 lg:flex">
        <Logo />
        <div className="space-y-6">
          <p className="max-w-md font-display text-5xl leading-[1.05] text-foreground">“{t("auth.side.quote")}”</p>
          <p className="eyebrow text-primary">{t("brand.line")}</p>
        </div>
        <div className="absolute -bottom-24 -end-24 size-80 rounded-full bg-accent/70 blur-3xl" aria-hidden="true" />
      </aside>
      <main className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <span className="lg:hidden"><Logo /></span>
          <span className="hidden lg:block" />
          <LanguageToggle />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="animate-rise text-4xl">{title}</h1>
          <p className="mt-2 animate-rise text-muted-foreground [animation-delay:60ms]">{sub}</p>
          <Notice className="mt-6">{t("auth.notice")}</Notice>
          <div className="mt-8 animate-rise [animation-delay:120ms]">{children}</div>
          <div className="mt-8 text-center text-sm text-muted-foreground">{footer}</div>
        </div>
      </main>
    </div>
  );
}

export function AuthField({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  autoComplete,
  extra,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | undefined;
  autoComplete?: string;
  extra?: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>{label}</Label>
        {extra}
      </div>
      <Input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-11 bg-paper"
      />
      {error ? (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Shown after submit: states plainly that nothing happened, because no auth is configured. */
export function NotConnectedResult({ message }: { message: string }) {
  const { t } = useI18n();
  return (
    <div role="status" aria-live="polite" className="card-paper mt-6 space-y-4 p-5">
      <p className="font-semibold">{t("auth.result.title")}</p>
      <p className="text-sm leading-relaxed text-muted-foreground">{message}</p>
      <Button asChild variant="soft" className="w-full">
        <Link to="/app">{t("auth.result.demo")}</Link>
      </Button>
    </div>
  );
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
