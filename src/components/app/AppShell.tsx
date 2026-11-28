import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarRange,
  CloudAlert,
  CloudCheck,
  Gem,
  Loader2,
  LogOut,
  LayoutDashboard,
  ListChecks,
  Menu,
  NotebookPen,
  Palette,
  Printer,
  Repeat,
  Sticker,
} from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";

import { LanguageToggle } from "@/components/site/LanguageToggle";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { DictKey } from "@/lib/dictionary";
import { useI18n } from "@/lib/i18n";
import { canUse, isGradientAvailable, isThemeAvailable } from "@/lib/plans";
import { usePlanner, usePlannerSync, type SyncStatus } from "@/lib/planner-store";
import { cn } from "@/lib/utils";

type AppPath =
  | "/app"
  | "/app/planner"
  | "/app/tasks"
  | "/app/notes"
  | "/app/habits"
  | "/app/personalize"
  | "/app/stickers"
  | "/app/print";

const NAV: { to: AppPath; label: DictKey; icon: typeof LayoutDashboard }[] = [
  { to: "/app", label: "app.overview", icon: LayoutDashboard },
  { to: "/app/planner", label: "app.planner", icon: CalendarRange },
  { to: "/app/tasks", label: "app.tasks", icon: ListChecks },
  { to: "/app/notes", label: "app.notes", icon: NotebookPen },
  { to: "/app/habits", label: "app.habits", icon: Repeat },
  { to: "/app/personalize", label: "app.personalize", icon: Palette },
  { to: "/app/stickers", label: "app.stickers", icon: Sticker },
  { to: "/app/print", label: "app.print", icon: Printer },
];

const STATUS_KEY: Record<SyncStatus, DictKey> = {
  saved: "sync.saved",
  pending: "sync.saving",
  saving: "sync.saving",
  error: "sync.error",
  conflict: "sync.conflictShort",
};

/** Small live indicator of whether the planner is saved to the account. */
export function SyncIndicator({ className }: { className?: string }) {
  const { t } = useI18n();
  const { status } = usePlannerSync();
  const Icon =
    status === "saved"
      ? CloudCheck
      : status === "pending" || status === "saving"
        ? Loader2
        : CloudAlert;
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-1.5 text-xs",
        status === "error" || status === "conflict" ? "text-destructive" : "text-muted-foreground",
        className,
      )}
    >
      <Icon
        className={cn(
          "size-3.5",
          (status === "pending" || status === "saving") &&
            "animate-spin motion-reduce:animate-none",
        )}
        aria-hidden="true"
      />
      {t(STATUS_KEY[status])}
    </span>
  );
}

function useSignOut() {
  const { t } = useI18n();
  const { flush } = usePlannerSync();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  async function signOut() {
    setPending(true);
    const saved = await flush();
    if (!saved && !window.confirm(t("sync.signOutUnsaved"))) {
      setPending(false);
      return;
    }
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) {
      setPending(false);
      toast.error(t("auth.err.signOut"));
      return;
    }
    void navigate({ to: "/sign-in", replace: true });
  }
  return { signOut, pending };
}

function SidebarContent({ onNavigate, email }: { onNavigate?: () => void; email: string }) {
  const { t } = useI18n();
  const { state, dispatch } = usePlanner();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { signOut, pending } = useSignOut();

  return (
    <div className="flex h-full flex-col gap-6">
      <Logo to="/app" className="px-2" />
      <nav aria-label={t("app.nav")} className="flex flex-col gap-0.5">
        {NAV.map(({ to, label, icon: Icon }) => {
          const active =
            to === "/app" ? pathname === "/app" || pathname === "/app/" : pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-card font-medium text-foreground shadow-paper"
                  : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "size-4 transition-colors",
                  active ? "text-primary" : "group-hover:text-primary",
                )}
                aria-hidden="true"
              />
              {t(label)}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="rounded-xl border border-border bg-card/70 p-3.5">
          <p
            className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
            id="plan-preview-label"
          >
            <Gem className="size-3.5" aria-hidden="true" />
            {t("app.previewAs")}
          </p>
          <ToggleGroup
            type="single"
            value={state.plan}
            onValueChange={(v) =>
              (v === "starter" || v === "clear") && dispatch({ type: "plan/set", plan: v })
            }
            aria-labelledby="plan-preview-label"
            className="grid grid-cols-2 rounded-lg bg-muted p-0.5"
          >
            <ToggleGroupItem
              value="starter"
              size="sm"
              className="text-xs data-[state=on]:bg-card data-[state=on]:shadow-paper"
            >
              {t("plan.starter.name")}
            </ToggleGroupItem>
            <ToggleGroupItem
              value="clear"
              size="sm"
              className="text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
            >
              CLEAR
            </ToggleGroupItem>
          </ToggleGroup>
          <p className="mt-2 text-[0.7rem] leading-snug text-muted-foreground">
            {t("app.previewNote")}
          </p>
        </div>
        <div className="space-y-1 px-1">
          <p className="text-xs font-medium">{t("app.account")}</p>
          <p
            className="truncate text-[0.7rem] leading-snug text-muted-foreground"
            dir="ltr"
            title={email}
          >
            {email}
          </p>
          <SyncIndicator />
        </div>
        <div className="flex flex-col gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="justify-start text-muted-foreground"
            onClick={() => void signOut()}
            disabled={pending}
            aria-busy={pending}
          >
            {pending ? (
              <Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
            ) : (
              <LogOut className="rtl:rotate-180" aria-hidden="true" />
            )}
            {t("app.signOut")}
          </Button>
          <Button asChild variant="ghost" size="sm" className="justify-start text-muted-foreground">
            <Link to="/">
              <ArrowLeft className="rtl:rotate-180" aria-hidden="true" />
              {t("app.backToSite")}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Shown only when a save failed or another device changed the planner. */
function SyncBanner() {
  const { t } = useI18n();
  const { status, retry, resolveConflict } = usePlannerSync();
  if (status !== "error" && status !== "conflict") return null;
  return (
    <div
      role="alert"
      className="mx-auto mt-4 flex max-w-7xl flex-wrap items-center gap-3 rounded-lg border border-destructive/30 bg-card px-4 py-3 text-sm md:mx-8 print:hidden"
    >
      <CloudAlert className="size-4 shrink-0 text-destructive" aria-hidden="true" />
      <p className="min-w-0 flex-1">
        {t(status === "error" ? "sync.errorBody" : "sync.conflictBody")}
      </p>
      {status === "error" ? (
        <Button size="sm" variant="outline" onClick={retry}>
          {t("sync.retry")}
        </Button>
      ) : (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => resolveConflict("load")}>
            {t("sync.loadLatest")}
          </Button>
          <Button size="sm" onClick={() => resolveConflict("keep")}>
            {t("sync.keepMine")}
          </Button>
        </div>
      )}
    </div>
  );
}

export function AppShell({ children, email }: { children: ReactNode; email: string }) {
  const { t, dir } = useI18n();
  const { state } = usePlanner();
  const { importedFromBrowser } = usePlannerSync();
  useEffect(() => {
    if (importedFromBrowser) toast.success(t("sync.imported"));
    // Announce once per import; t changes with language only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [importedFromBrowser]);
  const [open, setOpen] = useState(false);
  // Only apply looks the current plan preview allows (e.g. CLEAR themes fall back on Starter).
  const p = state.personalization;
  const themeId = isThemeAvailable(state.plan, p.themeId) ? p.themeId : "forest";
  const gradientId =
    p.gradientId && isGradientAvailable(state.plan, p.gradientId) ? p.gradientId : null;
  const customGradient = canUse(state.plan, "customGradient") ? p.customGradient : null;
  const surfaceStyle = customGradient
    ? ({
        "--app-surface": `linear-gradient(160deg, ${customGradient.from}, ${customGradient.to})`,
      } as CSSProperties)
    : undefined;

  return (
    <div
      data-theme={themeId}
      data-gradient={customGradient ? undefined : (gradientId ?? undefined)}
      style={surfaceStyle}
      className="bg-app-surface min-h-screen print:bg-none"
    >
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 border-e border-sidebar-border bg-sidebar/80 p-4 backdrop-blur-md lg:block print:hidden">
        <SidebarContent email={email} />
      </aside>

      <div className="lg:ps-64 print:ps-0">
        <header className="sticky top-0 z-20 grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1 border-b border-border/70 bg-background/75 px-3 backdrop-blur-md sm:gap-3 lg:flex md:px-8 print:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("nav.menu")}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-72 bg-sidebar p-4">
              <SheetTitle className="sr-only">{t("app.nav")}</SheetTitle>
              <SidebarContent email={email} onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <span className="min-w-0 overflow-hidden lg:hidden">
            <Logo to="/app" />
          </span>
          <div className="ms-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <SyncIndicator className="hidden sm:inline-flex" />
            <LanguageToggle />
            <span
              className="hidden size-9 shrink-0 place-items-center rounded-full bg-accent font-display text-sm uppercase text-accent-foreground sm:grid"
              title={email}
              aria-label={t("app.signedInAs", { email })}
            >
              {(email.charAt(0) || "M").toUpperCase()}
            </span>
          </div>
        </header>
        <SyncBanner />
        <main className="mx-auto min-w-0 max-w-7xl px-4 py-5 md:px-8 md:py-10 print:max-w-none print:p-0">
          {children}
        </main>
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  sub,
  actions,
}: {
  title: string;
  sub?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-5 grid min-w-0 gap-3 sm:mb-8 sm:flex sm:flex-wrap sm:items-end sm:justify-between print:hidden">
      <div className="animate-rise min-w-0">
        <h1 className="text-3xl break-words md:text-[2.75rem]">{title}</h1>
        {sub ? <p className="mt-1.5 text-muted-foreground">{sub}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("card-paper min-w-0 self-start p-4 sm:p-5 md:p-6", className)}>
      {title || action ? (
        <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:mb-4">
          {title ? <h2 className="min-w-0 font-display text-xl">{title}</h2> : <span />}
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
