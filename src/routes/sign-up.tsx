import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AuthField, AuthShell, isEmail, NotConnectedResult } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/sign-up")({
  head: () => ({
    meta: [
      { title: "Create account — MINIMA" },
      { name: "description", content: "Create a MINIMA student planner account (design preview — accounts not connected yet)." },
      { property: "og:title", content: "Create account — MINIMA" },
      { property: "og:description", content: "Create your MINIMA student planner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignUp,
});

type Errors = Partial<Record<"name" | "email" | "password" | "confirm", string>>;

function SignUp() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = t("auth.err.name");
    if (!isEmail(form.email)) next.email = t("auth.err.email");
    if (form.password.length < 8) next.password = t("auth.err.password");
    if (form.confirm !== form.password) next.confirm = t("auth.err.match");
    setErrors(next);
    setSubmitted(Object.keys(next).length === 0);
  }

  return (
    <AuthShell
      title={t("auth.signUp.title")}
      sub={t("auth.signUp.sub")}
      footer={
        <>
          {t("auth.haveAccount")}{" "}
          <Link to="/sign-in" className="font-medium text-primary underline-offset-4 hover:underline">
            {t("auth.signInLink")}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <AuthField id="name" label={t("auth.name")} autoComplete="name" value={form.name} onChange={set("name")} error={errors.name} />
        <AuthField id="email" label={t("auth.email")} type="email" autoComplete="email" value={form.email} onChange={set("email")} error={errors.email} />
        <AuthField id="password" label={t("auth.password")} type="password" autoComplete="new-password" value={form.password} onChange={set("password")} error={errors.password} />
        <AuthField id="confirm" label={t("auth.confirm")} type="password" autoComplete="new-password" value={form.confirm} onChange={set("confirm")} error={errors.confirm} />
        <Button type="submit" size="xl" className="w-full">
          {t("auth.signUp.submit")}
        </Button>
      </form>
      {submitted ? <NotConnectedResult message={t("auth.result.signUp")} /> : null}
    </AuthShell>
  );
}
