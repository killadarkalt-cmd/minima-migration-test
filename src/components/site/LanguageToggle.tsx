import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { t, toggleLang, lang } = useI18n();
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={toggleLang}
      aria-label={t("lang.label")}
      lang={lang === "en" ? "ar" : "en"}
      className={cn("gap-1.5 rounded-full px-3", className)}
    >
      <Languages aria-hidden="true" />
      <span>{t("lang.switch")}</span>
    </Button>
  );
}
