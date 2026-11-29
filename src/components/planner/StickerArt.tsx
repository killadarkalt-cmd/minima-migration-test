import { TONE_CLASS, type StickerDef } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Die-cut sticker visual: built-in icon, text label, or a session-only custom image. */
export function StickerArt({
  def,
  customSrc,
  className,
}: {
  def?: StickerDef | undefined;
  customSrc?: string | undefined;
  className?: string;
}) {
  const { t } = useI18n();
  if (customSrc) {
    return (
      <span
        className={cn(
          "block size-[72px] overflow-hidden rounded-2xl border-4 border-paper bg-paper shadow-lift",
          className,
        )}
      >
        <img
          src={customSrc}
          alt={t("st.custom")}
          className="size-full object-cover"
          draggable={false}
        />
      </span>
    );
  }
  if (!def) return null;
  const Icon = def.icon;
  if (Icon) {
    return (
      <span
        className={cn(
          "grid size-[72px] place-items-center rounded-full border-4 border-paper shadow-lift",
          TONE_CLASS[def.tone],
          className,
        )}
      >
        <Icon className="size-8" aria-hidden="true" strokeWidth={1.8} />
      </span>
    );
  }
  return (
    <span
      className={cn(
        "block whitespace-nowrap rounded-full border-4 border-paper px-4 py-2 font-display text-lg leading-none shadow-lift",
        TONE_CLASS[def.tone],
        className,
      )}
    >
      {t(def.label)}
    </span>
  );
}
