import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";

import { useI18n } from "@/lib/i18n";

export function ClearBadge() {
  const { t } = useI18n();
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[0.65rem] font-semibold text-primary-foreground"
      dir="ltr"
    >
      <Lock className="size-3" aria-hidden="true" />
      {t("pers.locked")}
    </span>
  );
}

export function LockedHint() {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-dashed border-input bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
      <Lock className="size-4 shrink-0" aria-hidden="true" />
      <span className="flex-1">{t("pers.lockedHint")}</span>
      <Link to="/plans" className="font-medium text-primary underline-offset-4 hover:underline">
        {t("pers.seePlans")}
      </Link>
    </div>
  );
}
