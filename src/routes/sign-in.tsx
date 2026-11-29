import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import {
  AuthField,
  AuthShell,
  AuthStatus,
  isEmail,
  SubmitButton,
} from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { DictKey } from "@/lib/dictionary";
import { authErrorKey } from "@/lib/auth-errors";
import { useAuthSession } from "@/lib/auth-session";
import { useI18n } from "@/lib/i18n";
import { safeRedirect } from "@/lib/planner-sync";

export const Route = createFileRoute("/sign-in")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } =>
    typeof search["redirect"] === "string" ? { redirect: search["redirect"] } : {},
  head: () => ({
    meta: [
      { title: "Sign in — MINIMA" },
      { name: "description", content: "Sign in to your private MINIMA student planner." },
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
  const search = Route.useSearch();
  const navigate = useNavigate();
  const { ready, session } = useAuthSession();
  const target = safeRedirect(search.redirect);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<DictKey | null>(null);
  const [pending, setPending] = useState(false);
  const [resend, setResend] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  // Already signed in (or just confirmed an email link): go straight to the planner.
  useEffect(() => {
    if (ready && session) void navigate({ href: target, replace: true });
  }, [ready, session, target, navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!isEmail(email)) next.email = t("auth.err.email");
    if (!password) next.password = t("auth.err.passwordRequired");
    setErrors(next);
    setFormError(null);
    setResend("idle");
    if (Object.keys(next).length > 0) return;
    setPending(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setPending(false);
    if (error) {
      setFormError(authErrorKey(error));
      return;
    }
    void navigate({ href: target, replace: true });
  }

  async function resendConfirmation() {
    setResend("sending");
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/sign-in` },
    });
    setResend(error ? "failed" : "sent");
  }

  return (
    <AuthShell
      title={t("auth.signIn.title")}
      sub={t("auth.signIn.sub")}
      footer={
        <>
          {t("auth.noAccount")}{" "}
          <Link
            to="/sign-up"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("auth.createOne")}
          </Link>
        </>
      }
    >
      {search.redirect ? (
        <AuthStatus tone="info" className="mb-6">
          {t("auth.signInToContinue")}
        </AuthStatus>
      ) : null}
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <AuthField
          id="email"
          label={t("auth.email")}
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        <AuthField
          id="password"
          label={t("auth.password")}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          extra={
            <Link
              to="/reset-password"
              className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {t("auth.forgot")}
            </Link>
          }
        />
        <SubmitButton pending={pending} pendingLabel={t("auth.signIn.pending")}>
          {t("auth.signIn.submit")}
        </SubmitButton>
      </form>
      {formError ? (
        <AuthStatus tone="error" className="mt-6" title={t("auth.signIn.failed")}>
          <p>{t(formError)}</p>
          {formError === "auth.err.unconfirmed" ? (
            <div className="mt-3">
              {resend === "sent" ? (
                <p>{t("auth.resend.sent")}</p>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => void resendConfirmation()}
                  disabled={resend === "sending"}
                >
                  {t("auth.resend.button")}
                </Button>
              )}
              {resend === "failed" ? <p className="mt-2">{t("auth.err.rate")}</p> : null}
            </div>
          ) : null}
        </AuthStatus>
      ) : null}
    </AuthShell>
  );
}
