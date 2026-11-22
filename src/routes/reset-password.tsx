import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AuthField, AuthShell, isEmail, NotConnectedResult } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset password — MINIMA" },
      { name: "description", content: "Reset your MINIMA password (design preview — email and accounts not connected yet)." },
      { property: "og:title", content: "Reset password — MINIMA" },
      { property: "og:description", content: "Reset your MINIMA planner password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const err = isEmail(email) ? undefined : t("auth.err.email");
    setError(err);
    setSubmitted(!err);
  }

  return (
    <AuthShell
      title={t("auth.reset.title")}
      sub={t("auth.reset.sub")}
      footer={
        <Link to="/sign-in" className="font-medium text-primary underline-offset-4 hover:underline">
          {t("auth.backToSignIn")}
        </Link>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <AuthField id="email" label={t("auth.email")} type="email" autoComplete="email" value={email} onChange={setEmail} error={error} />
        <Button type="submit" size="xl" className="w-full">
          {t("auth.reset.submit")}
        </Button>
      </form>
      {submitted ? <NotConnectedResult message={t("auth.result.reset")} /> : null}
    </AuthShell>
  );
}
