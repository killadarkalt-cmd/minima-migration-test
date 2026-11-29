import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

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
import { useAuthSession } from "@/lib/auth-session";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/sign-up")({
  head: () => ({
    meta: [
      { title: "Create account — MINIMA" },
      {
        name: "description",
        content:
          "Create a free MINIMA Starter account and keep your student planner private and saved.",
      },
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
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const { ready, session } = useAuthSession();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<DictKey | null>(null);
  const [pending, setPending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    if (ready && session) void navigate({ to: "/app", replace: true });
  }, [ready, session, navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length > 60) next.name = t("auth.err.nameLong");
    if (!isEmail(form.email)) next.email = t("auth.err.email");
    if (form.password.length < 8) next.password = t("auth.err.password");
    if (form.confirm !== form.password) next.confirm = t("auth.err.match");
    setErrors(next);
    setFormError(null);
    if (Object.keys(next).length > 0) return;
    setPending(true);
    const email = form.email.trim();
    const { data, error } = await supabase.auth.signUp({
      email,
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}/sign-in`,
        data: { display_name: form.name.trim() || null, preferred_language: lang },
      },
    });
    setPending(false);
    if (error) {
      setFormError(authErrorKey(error));
      return;
    }
    if (data.session) {
      void navigate({ to: "/app", replace: true });
      return;
    }
    setSentTo(email);
  }

  return (
    <AuthShell
      title={t("auth.signUp.title")}
      sub={t("auth.signUp.sub")}
      footer={
        <>
          {t("auth.haveAccount")}{" "}
          <Link
            to="/sign-in"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("auth.signInLink")}
          </Link>
        </>
      }
    >
      {sentTo ? (
        <AuthStatus tone="success" title={t("auth.signUp.checkTitle")}>
          <p>{t("auth.signUp.checkBody", { email: sentTo })}</p>
        </AuthStatus>
      ) : (
        <>
          <form onSubmit={onSubmit} noValidate className="space-y-5">
            <AuthField
              id="name"
              label={t("auth.displayName")}
              autoComplete="nickname"
              value={form.name}
              onChange={set("name")}
              error={errors.name}
            />
            <AuthField
              id="email"
              label={t("auth.email")}
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={set("email")}
              error={errors.email}
            />
            <AuthField
              id="password"
              label={t("auth.password")}
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={set("password")}
              error={errors.password}
            />
            <AuthField
              id="confirm"
              label={t("auth.confirm")}
              type="password"
              autoComplete="new-password"
              value={form.confirm}
              onChange={set("confirm")}
              error={errors.confirm}
            />
            <SubmitButton pending={pending} pendingLabel={t("auth.signUp.pending")}>
              {t("auth.signUp.submit")}
            </SubmitButton>
          </form>
          {formError ? (
            <AuthStatus tone="error" className="mt-6" title={t("auth.signUp.failed")}>
              <p>{t(formError)}</p>
            </AuthStatus>
          ) : null}
        </>
      )}
    </AuthShell>
  );
}
