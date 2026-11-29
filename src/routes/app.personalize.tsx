import { createFileRoute } from "@tanstack/react-router";
import { Check, Lock, Trash2 } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { PageHeader, Panel } from "@/components/app/AppShell";
import { ClearBadge, LockedHint } from "@/components/app/LockedHint";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { GRADIENTS, THEMES } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { newId } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";
import type { Personalization } from "@/lib/planner-types";
import { canUse, isGradientAvailable, isThemeAvailable } from "@/lib/plans";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/personalize")({
  head: () => ({
    meta: [
      { title: "Personalize — MINIMA" },
      {
        name: "description",
        content:
          "Choose solid colour themes, gradient presets, custom gradients, saved themes and layout options.",
      },
      { property: "og:title", content: "Personalize — MINIMA" },
      {
        property: "og:description",
        content: "Themes, gradients and layout options for the MINIMA planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PersonalizePage,
});

function Swatch({
  label,
  selected,
  locked,
  onSelect,
  children,
}: {
  label: string;
  selected: boolean;
  locked: boolean;
  onSelect: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={locked}
      aria-pressed={selected}
      className={cn(
        "group flex flex-col items-center gap-2 rounded-xl p-2 text-xs transition-colors",
        locked ? "cursor-not-allowed opacity-55" : "hover:bg-muted/60",
      )}
    >
      <span
        className={cn(
          "relative grid size-14 place-items-center overflow-hidden rounded-full border border-border shadow-paper transition-transform duration-200",
          !locked && "group-hover:scale-105",
          selected && "ring-2 ring-foreground/70 ring-offset-2 ring-offset-card",
        )}
      >
        {children}
        {selected ? (
          <span className="absolute grid size-6 place-items-center rounded-full bg-card text-foreground shadow-paper">
            <Check className="size-3.5" aria-hidden="true" />
          </span>
        ) : null}
        {locked ? <Lock className="absolute size-4 text-foreground/70" aria-hidden="true" /> : null}
      </span>
      <span>{label}</span>
    </button>
  );
}

function PersonalizePage() {
  const { t } = useI18n();
  const { state, dispatch } = usePlanner();
  const p = state.personalization;
  const plan = state.plan;
  const [from, setFrom] = useState(p.customGradient?.from ?? "#f4ead7");
  const [to, setTo] = useState(p.customGradient?.to ?? "#cfe0cf");
  const [saveName, setSaveName] = useState("");

  const set = (patch: Partial<Personalization>) => {
    dispatch({ type: "personalize/set", patch });
    toast.success(t("pers.applied"));
  };

  function saveTheme(e: FormEvent) {
    e.preventDefault();
    if (!saveName.trim()) return;
    set({
      savedThemes: [
        ...p.savedThemes,
        {
          id: newId("st"),
          name: saveName.trim(),
          themeId: p.themeId,
          gradientId: p.gradientId,
          customGradient: p.customGradient,
        },
      ],
    });
    setSaveName("");
  }

  const customOk = canUse(plan, "customGradient");
  const savedOk = canUse(plan, "savedThemes");
  const layoutOk = canUse(plan, "customLayout");

  return (
    <>
      <PageHeader title={t("pers.title")} sub={t("pers.sub")} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title={t("pers.themes")}>
          <div className="grid grid-cols-4 gap-1 sm:grid-cols-7 lg:grid-cols-4 xl:grid-cols-7">
            {THEMES.map((theme) => (
              <Swatch
                key={theme.id}
                label={t(theme.label)}
                selected={p.themeId === theme.id}
                locked={!isThemeAvailable(plan, theme.id)}
                onSelect={() => set({ themeId: theme.id })}
              >
                <span data-theme={theme.id} className="absolute inset-0 bg-primary" />
              </Swatch>
            ))}
          </div>
        </Panel>

        <Panel title={t("pers.gradients")}>
          <div className="grid grid-cols-3 gap-1 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
            <Swatch
              label={t("pers.none")}
              selected={!p.gradientId && !p.customGradient}
              locked={false}
              onSelect={() => set({ gradientId: null, customGradient: null })}
            >
              <span className="paper-grain absolute inset-0 bg-background" />
            </Swatch>
            {GRADIENTS.map((g) => (
              <Swatch
                key={g.id}
                label={t(g.label)}
                selected={p.gradientId === g.id && !p.customGradient}
                locked={!isGradientAvailable(plan, g.id)}
                onSelect={() => set({ gradientId: g.id, customGradient: null })}
              >
                <span data-gradient={g.id} className="bg-surface-swatch absolute inset-0" />
              </Swatch>
            ))}
          </div>
        </Panel>

        <Panel title={t("pers.custom")} action={<ClearBadge />}>
          {customOk ? (
            <div className="space-y-4">
              <div
                className="h-24 rounded-xl border border-border shadow-paper"
                style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-end gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="grad-from">{t("pers.from")}</Label>
                  <input
                    id="grad-from"
                    type="color"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="block h-10 w-16 cursor-pointer rounded-md border border-input bg-card p-1"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="grad-to">{t("pers.to")}</Label>
                  <input
                    id="grad-to"
                    type="color"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="block h-10 w-16 cursor-pointer rounded-md border border-input bg-card p-1"
                  />
                </div>
                <Button onClick={() => set({ customGradient: { from, to }, gradientId: null })}>
                  {t("pers.apply")}
                </Button>
              </div>
            </div>
          ) : (
            <LockedHint />
          )}
        </Panel>

        <Panel title={t("pers.saved")} action={<ClearBadge />}>
          {savedOk ? (
            <div className="space-y-4">
              <form onSubmit={saveTheme} className="flex gap-2">
                <Input
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  placeholder={t("pers.savePh")}
                  aria-label={t("pers.savePh")}
                  className="h-10 bg-paper"
                />
                <Button type="submit" className="h-10" disabled={!saveName.trim()}>
                  {t("pers.saveCurrent")}
                </Button>
              </form>
              {p.savedThemes.length === 0 ? (
                <p className="py-3 text-center text-sm text-muted-foreground">
                  {t("pers.savedEmpty")}
                </p>
              ) : (
                <ul className="divide-y divide-border/70">
                  {p.savedThemes.map((s) => (
                    <li key={s.id} className="flex items-center gap-3 py-2.5">
                      <span
                        data-theme={s.themeId}
                        className="size-6 shrink-0 rounded-full border border-border bg-primary"
                        aria-hidden="true"
                      />
                      <span className="flex-1 truncate text-sm">{s.name}</span>
                      <Button
                        variant="soft"
                        size="sm"
                        onClick={() =>
                          set({
                            themeId: s.themeId,
                            gradientId: s.gradientId,
                            customGradient: s.customGradient,
                          })
                        }
                      >
                        {t("pers.apply.saved")}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 hover:text-destructive"
                        aria-label={`${t("pers.deleteSaved")}: ${s.name}`}
                        onClick={() =>
                          dispatch({
                            type: "personalize/set",
                            patch: { savedThemes: p.savedThemes.filter((x) => x.id !== s.id) },
                          })
                        }
                      >
                        <Trash2 />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <LockedHint />
          )}
        </Panel>

        <Panel title={t("pers.layout")} action={<ClearBadge />} className="lg:col-span-2">
          {layoutOk ? (
            <div className="flex flex-wrap gap-x-10 gap-y-4">
              <div className="flex items-center gap-3">
                <Switch
                  id="show-weekend"
                  checked={p.layout.showWeekend}
                  onCheckedChange={(v) => set({ layout: { ...p.layout, showWeekend: v } })}
                />
                <Label htmlFor="show-weekend">{t("pers.showWeekend")}</Label>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="compact"
                  checked={p.layout.density === "compact"}
                  onCheckedChange={(v) =>
                    set({ layout: { ...p.layout, density: v ? "compact" : "comfortable" } })
                  }
                />
                <Label htmlFor="compact">{t("pers.compact")}</Label>
              </div>
            </div>
          ) : (
            <LockedHint />
          )}
        </Panel>
      </div>
    </>
  );
}
