import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AuthField, AuthShell, isEmail, NotConnectedResult } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [
      { title: "Sign in — MINIMA" },
      { name: "description", content: "Sign in to your MINIMA student planner (design preview — accounts not connected yet)." },
      { property: "og:title", content: "Sign in — MINIMA" },
      { property: "og:description", content: "Sign in to the MINIMA student planner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!isEmail(email)) next.email = t("auth.err.email");
    if (password.length < 8) next.password = t("auth.err.password");
    setErrors(next);
    setSubmitted(Object.keys(next).length === 0);
  }

  return (
    <AuthShell
      title={t("auth.signIn.title")}
      sub={t("auth.signIn.sub")}
      footer={
        <>
          {t("auth.noAccount")}{" "}
          <Link to="/sign-up" className="font-medium text-primary underline-offset-4 hover:underline">
            {t("auth.createOne")}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <AuthField id="email" label={t("auth.email")} type="email" autoComplete="email" value={email} onChange={setEmail} error={errors.email} />
        <AuthField
          id="password"
          label={t("auth.password")}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          extra={
            <Link to="/reset-password" className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
              {t("auth.forgot")}
            </Link>
          }
        />
        <Button type="submit" size="xl" className="w-full">
          {t("auth.signIn.submit")}
        </Button>
      </form>
      {submitted ? <NotConnectedResult message={t("auth.result.signIn")} /> : null}
    </AuthShell>
  );
}
