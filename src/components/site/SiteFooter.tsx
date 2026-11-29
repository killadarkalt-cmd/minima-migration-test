import { Link } from "@tanstack/react-router";

import { useAuthSession } from "@/lib/auth-session";
import { useI18n } from "@/lib/i18n";

import { Logo } from "./Logo";

export function SiteFooter() {
  const { t } = useI18n();
  const { ready, session } = useAuthSession();
  const signedIn = ready && session !== null;
  return (
    <footer className="border-t border-border bg-paper-deep/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="font-display text-2xl text-foreground">{t("brand.line")}</p>
          <p className="max-w-xs text-sm text-muted-foreground">{t("footer.tagline")}</p>
        </div>
        <div>
          <h2 className="eyebrow mb-4 font-sans text-muted-foreground">{t("footer.product")}</h2>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/app/planner" className="nav-link">
                {t("footer.planner")}
              </Link>
            </li>
            <li>
              <Link to="/app/print" className="nav-link">
                {t("footer.print")}
              </Link>
            </li>
            <li>
              <Link to="/app/personalize" className="nav-link">
                {t("footer.personalize")}
              </Link>
            </li>
            <li>
              <Link to="/plans" className="nav-link">
                {t("nav.plans")}
              </Link>
            </li>
            <li>
              <Link
                to="/checkout"
                search={{ plan: "clear", cycle: "monthly" }}
                className="nav-link"
              >
                {t("footer.checkout")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4 font-sans text-muted-foreground">{t("footer.account")}</h2>
          <ul className="space-y-2.5 text-sm">
            {signedIn ? (
              <li>
                <Link to="/app" className="nav-link">
                  {t("nav.openPlanner")}
                </Link>
              </li>
            ) : (
              <>
                <li>
                  <Link to="/sign-in" className="nav-link">
                    {t("nav.signIn")}
                  </Link>
                </li>
                <li>
                  <Link to="/sign-up" className="nav-link">
                    {t("footer.signUp")}
                  </Link>
                </li>
              </>
            )}
            <li>
              <Link to="/products" className="nav-link">
                {t("footer.products")}
              </Link>
            </li>
            <li>
              <Link to="/about" className="nav-link">
                {t("footer.about")}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="nav-link">
                {t("footer.contact")}
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="nav-link">
                {t("footer.privacy")}
              </Link>
            </li>
            <li>
              <Link to="/refunds" className="nav-link">
                {t("footer.refunds")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground">
          {t("footer.note")}
        </p>
      </div>
    </footer>
  );
}
