import { createFileRoute } from "@tanstack/react-router";
import { addDays, addWeeks, subWeeks } from "date-fns";
import { ChevronLeft, ChevronRight, Printer } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/lib/i18n";
import { toISODate, weekKey, weekStart } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";

export const Route = createFileRoute("/app/print")({
  head: () => ({
    meta: [
      { title: "Printable planner — MINIMA" },
      {
        name: "description",
        content:
          "A print-friendly weekly planner built from the same schedule data as the digital planner.",
      },
      { property: "og:title", content: "Printable planner — MINIMA" },
      {
        property: "og:description",
        content:
          "A print-friendly weekly planner built from the same schedule data as the digital planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrintPage,
});

function PrintPage() {
  const { t, formatDate } = useI18n();
  const { state } = usePlanner();
  const [cursor, setCursor] = useState(() => new Date());
  const [opts, setOpts] = useState({ tasks: true, notes: true, habits: true });
  const start = weekStart(cursor);
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));

  return (
    <>
      <PageHeader
        title={t("print.title")}
        sub={t("print.sub")}
        actions={
          <Button onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            {t("print.button")}
          </Button>
        }
      />
      <div className="mb-6 flex flex-wrap items-center gap-4 print:hidden">
        <Button
          variant="paper"
          size="icon"
          aria-label={t("planner.prev")}
          onClick={() => setCursor((c) => subWeeks(c, 1))}
        >
          <ChevronLeft className="rtl:rotate-180" />
        </Button>
        <Button
          variant="paper"
          size="icon"
          aria-label={t("planner.next")}
          onClick={() => setCursor((c) => addWeeks(c, 1))}
        >
          <ChevronRight className="rtl:rotate-180" />
        </Button>
        {(["tasks", "notes", "habits"] as const).map((k) => (
          <div key={k} className="flex items-center gap-2">
            <Switch
              id={"opt-" + k}
              checked={opts[k]}
              onCheckedChange={(v) => setOpts((o) => ({ ...o, [k]: v }))}
            />
            <Label htmlFor={"opt-" + k}>{t(("print." + k) as "print.tasks")}</Label>
          </div>
        ))}
      </div>
      <p className="mb-4 text-xs text-muted-foreground print:hidden">{t("print.tip")}</p>
      <article className="print-sheet rounded-xl border border-border bg-paper p-8 shadow-sheet print:bg-transparent">
        <header className="flex items-baseline justify-between border-b-2 border-foreground pb-3">
          <span className="tracking-brand text-xs font-semibold" dir="ltr">
            MINIMA
          </span>
          <span className="font-display text-xl">
            {t("print.weekOf", {
              date: formatDate(start, { day: "numeric", month: "long", year: "numeric" }),
            })}
          </span>
          <span className="eyebrow">{t("brand.line")}</span>
        </header>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {days.map((d) => {
            const iso = toISODate(d);
            const items = state.entries
              .filter((e) => e.date === iso)
              .sort((a, b) => a.start.localeCompare(b.start));
            return (
              <div key={iso} className="min-h-48 border-t border-foreground/40 pt-2">
                <p className="text-xs font-semibold">
                  {formatDate(d, { weekday: "short", day: "numeric" })}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {items.length === 0 ? (
                    <li className="text-xs text-muted-foreground">{t("print.free")}</li>
                  ) : null}
                  {items.map((e) => (
                    <li key={e.id} className="text-[0.7rem] leading-tight">
                      <span className="block tabular-nums text-muted-foreground" dir="ltr">
                        {e.start}–{e.end}
                      </span>
                      {e.title}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3 print:grid-cols-3">
          {opts.tasks ? (
            <section>
              <h2 className="border-b border-foreground/40 pb-1 text-lg">{t("print.tasks")}</h2>
              <ul className="mt-2 space-y-1 text-xs">
                {state.tasks.map((x) => (
                  <li key={x.id} className="flex gap-2">
                    <span aria-hidden="true">{x.done ? "☑" : "☐"}</span>
                    {x.title}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {opts.notes ? (
            <section>
              <h2 className="border-b border-foreground/40 pb-1 text-lg">{t("print.notes")}</h2>
              <p dir="auto" className="ruled mt-2 min-h-28 whitespace-pre-line text-xs leading-7">
                {state.weekNotes[weekKey(cursor)] ?? ""}
              </p>
            </section>
          ) : null}
          {opts.habits ? (
            <section>
              <h2 className="border-b border-foreground/40 pb-1 text-lg">{t("print.habits")}</h2>
              <ul className="mt-2 space-y-1.5 text-xs">
                {state.habits.map((h) => (
                  <li key={h.id} className="flex items-center justify-between gap-2">
                    <span className="truncate">{h.name}</span>
                    <span className="flex gap-1">
                      {days.map((d) => (
                        <span
                          key={d.toISOString()}
                          className="size-3 rounded-full border border-foreground/50"
                        />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>
    </>
  );
}
