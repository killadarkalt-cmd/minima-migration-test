import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarRange,
  Gem,
  LayoutDashboard,
  ListChecks,
  Menu,
  NotebookPen,
  Palette,
  Printer,
  Repeat,
  RotateCcw,
  Sticker,
} from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { toast } from "sonner";

import { LanguageToggle } from "@/components/site/LanguageToggle";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { DictKey } from "@/lib/dictionary";
import { useI18n } from "@/lib/i18n";
import { createSeed } from "@/lib/planner-logic";
import { canUse, isGradientAvailable, isThemeAvailable } from "@/lib/plans";
import { usePlanner } from "@/lib/planner-store";
import { cn } from "@/lib/utils";

type AppPath = "/app" | "/app/planner" | "/app/tasks" | "/app/notes" | "/app/habits" | "/app/personalize" | "/app/stickers" | "/app/print";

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

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useI18n();
  const { state, dispatch } = usePlanner();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  function resetDemo() {
    if (!window.confirm(t("app.resetConfirm"))) return;
    dispatch({ type: "reset", state: { ...createSeed(new Date()), personalization: state.personalization, plan: state.plan } });
    toast.success(t("app.resetDone"));
  }

  return (
    <div className="flex h-full flex-col gap-6">
      <Logo to="/app" className="px-2" />
      <nav aria-label={t("app.nav")} className="flex flex-col gap-0.5">
        {NAV.map(({ to, label, icon: Icon }) => {
          const active = to === "/app" ? pathname === "/app" || pathname === "/app/" : pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active ? "bg-card font-medium text-foreground shadow-paper" : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
              )}
            >
              <Icon className={cn("size-4 transition-colors", active ? "text-primary" : "group-hover:text-primary")} aria-hidden="true" />
              {t(label)}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="rounded-xl border border-border bg-card/70 p-3.5">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground" id="plan-preview-label">
            <Gem className="size-3.5" aria-hidden="true" />
            {t("app.previewAs")}
          </p>
          <ToggleGroup
            type="single"
            value={state.plan}
            onValueChange={(v) => (v === "starter" || v === "clear") && dispatch({ type: "plan/set", plan: v })}
            aria-labelledby="plan-preview-label"
            className="grid grid-cols-2 rounded-lg bg-muted p-0.5"
          >
            <ToggleGroupItem value="starter" size="sm" className="text-xs data-[state=on]:bg-card data-[state=on]:shadow-paper">
              {t("plan.starter.name")}
            </ToggleGroupItem>
            <ToggleGroupItem value="clear" size="sm" className="text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
              CLEAR
            </ToggleGroupItem>
          </ToggleGroup>
          <p className="mt-2 text-[0.7rem] leading-snug text-muted-foreground">{t("app.previewNote")}</p>
        </div>
        <div className="space-y-1 px-1">
          <p className="text-xs font-medium">{t("app.demoTitle")}</p>
          <p className="text-[0.7rem] leading-snug text-muted-foreground">{t("app.demoBody")}</p>
        </div>
        <div className="flex flex-col gap-1">
          <Button variant="ghost" size="sm" className="justify-start text-muted-foreground" onClick={resetDemo}>
            <RotateCcw aria-hidden="true" />
            {t("app.reset")}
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

export function AppShell({ children }: { children: ReactNode }) {
  const { t, dir } = useI18n();
  const { state } = usePlanner();
  const [open, setOpen] = useState(false);
  // Only apply looks the current plan preview allows (e.g. CLEAR themes fall back on Starter).
  const p = state.personalization;
  const themeId = isThemeAvailable(state.plan, p.themeId) ? p.themeId : "forest";
  const gradientId = p.gradientId && isGradientAvailable(state.plan, p.gradientId) ? p.gradientId : null;
  const customGradient = canUse(state.plan, "customGradient") ? p.customGradient : null;
  const surfaceStyle = customGradient
    ? ({ "--app-surface": `linear-gradient(160deg, ${customGradient.from}, ${customGradient.to})` } as CSSProperties)
    : undefined;

  return (
    <div data-theme={themeId} data-gradient={customGradient ? undefined : (gradientId ?? undefined)} style={surfaceStyle} className="bg-app-surface min-h-screen print:bg-none">
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 border-e border-sidebar-border bg-sidebar/80 p-4 backdrop-blur-md lg:block print:hidden">
        <SidebarContent />
      </aside>

      <div className="lg:ps-64 print:ps-0">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border/70 bg-background/75 px-4 backdrop-blur-md md:px-8 print:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("nav.menu")}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-72 bg-sidebar p-4">
              <SheetTitle className="sr-only">{t("app.nav")}</SheetTitle>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <span className="lg:hidden">
            <Logo to="/app" />
          </span>
          <div className="ms-auto flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-notice-foreground/20 bg-notice px-3 py-1 text-xs text-notice-foreground sm:inline-flex">
              <span className="size-1.5 rounded-full bg-notice-foreground" aria-hidden="true" />
              {t("demo.badge")} · {t("demo.local")}
            </span>
            <LanguageToggle />
            <span className="grid size-9 place-items-center rounded-full bg-accent font-display text-sm text-accent-foreground" title={t("app.student")} aria-label={t("app.student")}>
              {t("app.student").charAt(0)}
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10 print:max-w-none print:p-0">{children}</main>
      </div>
    </div>
  );
}

export function PageHeader({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 print:hidden">
      <div className="animate-rise">
        <h1 className="text-4xl md:text-[2.75rem]">{title}</h1>
        {sub ? <p className="mt-1.5 text-muted-foreground">{sub}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("card-paper p-5 md:p-6", className)}>
      {title || action ? (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title ? <h2 className="font-display text-xl">{title}</h2> : <span />}
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}
