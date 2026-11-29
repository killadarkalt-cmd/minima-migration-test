import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuthSession } from "@/lib/auth-session";
import { useI18n } from "@/lib/i18n";

import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";

export function SiteHeader() {
  const { t, dir } = useI18n();
  const { ready, session } = useAuthSession();
  const [open, setOpen] = useState(false);
  const signedIn = ready && session !== null;

  const links = (
    <>
      <Link to="/" hash="features" className="nav-link" onClick={() => setOpen(false)}>
        {t("nav.features")}
      </Link>
      <Link to="/plans" className="nav-link" onClick={() => setOpen(false)}>
        {t("nav.plans")}
      </Link>
      <Link to="/" hash="faq" className="nav-link" onClick={() => setOpen(false)}>
        {t("nav.faq")}
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />
        <nav
          className="hidden items-center gap-7 text-sm text-muted-foreground md:flex"
          aria-label="Main"
        >
          {links}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle />
          {!signedIn ? (
            <Button asChild variant="ghost" size="sm" className="rounded-full">
              <Link to="/sign-in">{t("nav.signIn")}</Link>
            </Button>
          ) : null}
          <Button asChild size="sm" className="rounded-full px-4">
            <Link to="/app">{t("nav.openPlanner")}</Link>
          </Button>
        </div>
        <div className="flex items-center gap-1 md:hidden">
          <LanguageToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t("nav.menu")}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side={dir === "rtl" ? "left" : "right"}
              className="flex flex-col gap-8 bg-background"
            >
              <SheetTitle className="sr-only">{t("nav.menu")}</SheetTitle>
              <Logo />
              <nav className="flex flex-col gap-5 text-lg" aria-label="Main">
                {links}
              </nav>
              <div className="mt-auto flex flex-col gap-2">
                {!signedIn ? (
                  <Button asChild variant="paper" size="lg">
                    <Link to="/sign-in" onClick={() => setOpen(false)}>
                      {t("nav.signIn")}
                    </Link>
                  </Button>
                ) : null}
                <Button asChild size="lg">
                  <Link to="/app" onClick={() => setOpen(false)}>
                    {t("nav.openPlanner")}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
