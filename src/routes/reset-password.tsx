import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  AuthField,
  AuthShell,
  AuthStatus,
  isEmail,
  SubmitButton,
} from "@/components/auth/AuthShell";
import { supabase } from "@/integrations/supabase/client";
import type { DictKey } from "@/lib/dictionary";
import { authErrorKey } from "@/lib/auth-errors";
import { recoveryLinkMode } from "@/lib/auth-recovery";
import { useAuthSession } from "@/lib/auth-session";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset password — MINIMA" },
      {
        name: "description",
        content: "Get a link to reset your MINIMA password, or choose a new one.",
      },
      { property: "og:title", content: "Reset password — MINIMA" },
      { property: "og:description", content: "Reset your MINIMA planner password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPassword,
});

type Mode = "request" | "sent" | "verifying" | "update" | "expired";

function ResetPassword() {
  const { t } = useI18n();
  const { recovery } = useAuthSession();
  const [mode, setMode] = useState<Mode>("request");

  // Support hash-token and PKCE links. The root auth listener owns PASSWORD_RECOVERY.
  useEffect(() => {
    const next = recoveryLinkMode(window.location.hash, window.location.search, recovery);
    if (next !== "request") setMode(next);
  }, [recovery]);

  const isUpdate = mode === "update";
  return (
    <AuthShell
      title={t(isUpdate ? "auth.update.title" : "auth.reset.title")}
      sub={t(isUpdate ? "auth.update.sub" : "auth.reset.sub")}
      footer={
        <Link to="/sign-in" className="font-medium text-primary underline-offset-4 hover:underline">
          {t("auth.backToSignIn")}
        </Link>
      }
    >
      {mode === "verifying" ? (
        <AuthStatus tone="info" title={t("auth.reset.verifyingTitle")}>
          <p>{t("auth.reset.verifyingBody")}</p>
        </AuthStatus>
      ) : null}
      {mode === "update" ? <UpdateForm onExpired={() => setMode("expired")} /> : null}
      {mode === "request" || mode === "expired" ? (
        <>
          {mode === "expired" ? (
            <AuthStatus tone="error" className="mb-6" title={t("auth.reset.expiredTitle")}>
              <p>{t("auth.reset.expiredBody")}</p>
            </AuthStatus>
          ) : null}
          <RequestForm onSent={() => setMode("sent")} />
        </>
      ) : null}
      {mode === "sent" ? (
        <AuthStatus tone="success" title={t("auth.reset.sentTitle")}>
          <p>{t("auth.reset.sentBody")}</p>
        </AuthStatus>
      ) : null}
    </AuthShell>
  );
}

function RequestForm({ onSent }: { onSent: () => void }) {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<DictKey | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const err = isEmail(email) ? undefined : t("auth.err.email");
    setError(err);
    setFormError(null);
    if (err) return;
    setPending(true);
    const { error: reqError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setPending(false);
    if (reqError) {
      setFormError(authErrorKey(reqError));
      return;
    }
    onSent();
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <AuthField
          id="email"
          label={t("auth.email")}
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          error={error}
        />
        <SubmitButton pending={pending} pendingLabel={t("auth.reset.pending")}>
          {t("auth.reset.submit")}
        </SubmitButton>
      </form>
      {formError ? (
        <AuthStatus tone="error" className="mt-6" title={t("auth.reset.failed")}>
          <p>{t(formError)}</p>
        </AuthStatus>
      ) : null}
    </>
  );
}

function UpdateForm({ onExpired }: { onExpired: () => void }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [formError, setFormError] = useState<DictKey | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (password.length < 8) next.password = t("auth.err.password");
    if (confirm !== password) next.confirm = t("auth.err.match");
    setErrors(next);
    setFormError(null);
    if (Object.keys(next).length > 0) return;
    setPending(true);
    // Recovery sessions may change the password without the current one.
    const { error } = await supabase.auth.updateUser({ password });
    setPending(false);
    if (error) {
      const key = authErrorKey(error);
      if (key === "auth.err.session") return onExpired();
      setFormError(key);
      return;
    }
    toast.success(t("auth.update.done"));
    void navigate({ to: "/app", replace: true });
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <AuthField
          id="new-password"
          label={t("auth.newPassword")}
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        <AuthField
          id="confirm"
          label={t("auth.confirm")}
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={setConfirm}
          error={errors.confirm}
        />
        <SubmitButton pending={pending} pendingLabel={t("auth.update.pending")}>
          {t("auth.update.submit")}
        </SubmitButton>
      </form>
      {formError ? (
        <AuthStatus tone="error" className="mt-6" title={t("auth.update.failed")}>
          <p>{t(formError)}</p>
        </AuthStatus>
      ) : null}
    </>
  );
}
