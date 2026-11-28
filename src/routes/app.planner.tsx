import { createFileRoute } from "@tanstack/react-router";
import {
  addDays,
  addMonths,
  addWeeks,
  endOfWeek,
  isSameMonth,
  subDays,
  subMonths,
  subWeeks,
} from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useState } from "react";

import { PageHeader, Panel } from "@/components/app/AppShell";
import { EntryDialog, type EntryDraft } from "@/components/planner/EntryDialog";
import { MonthGrid } from "@/components/planner/MonthGrid";
import { TaskAddForm, TaskList } from "@/components/planner/TaskList";
import { TimeGrid } from "@/components/planner/TimeGrid";
import { WeekNote } from "@/components/planner/WeekNote";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIES } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { canUse } from "@/lib/plans";
import { toISODate, weekKey, weekStart } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";
import type { PlannerView } from "@/lib/planner-types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/planner")({
  head: () => ({
    meta: [
      { title: "Planner — MINIMA" },
      {
        name: "description",
        content:
          "Weekly, daily and monthly planner views with editable schedule entries and tasks.",
      },
      { property: "og:title", content: "Planner — MINIMA" },
      {
        property: "og:description",
        content: "Weekly, daily and monthly views in the MINIMA demo planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PlannerPage,
});

function PlannerPage() {
  const { t, formatDate } = useI18n();
  const { state } = usePlanner();
  const [view, setView] = useState<PlannerView>("week");
  const [cursor, setCursor] = useState(() => new Date());
  const [draft, setDraft] = useState<EntryDraft | null>(null);

  const layout = canUse(state.plan, "customLayout")
    ? state.personalization.layout
    : { showWeekend: true, density: "comfortable" as const };
  const start = weekStart(cursor);
  const weekDays = Array.from({ length: layout.showWeekend ? 7 : 5 }, (_, i) => addDays(start, i));

  const step = (dir: 1 | -1) => {
    if (view === "week") setCursor((c) => (dir === 1 ? addWeeks(c, 1) : subWeeks(c, 1)));
    else if (view === "day") setCursor((c) => (dir === 1 ? addDays(c, 1) : subDays(c, 1)));
    else setCursor((c) => (dir === 1 ? addMonths(c, 1) : subMonths(c, 1)));
  };

  const rangeLabel =
    view === "day"
      ? formatDate(cursor, { weekday: "long", day: "numeric", month: "long", year: "numeric" })
      : view === "month"
        ? formatDate(cursor, { month: "long", year: "numeric" })
        : (() => {
            const end = endOfWeek(cursor, { weekStartsOn: 1 });
            const sameMonth = isSameMonth(start, end);
            return `${formatDate(start, sameMonth ? { day: "numeric" } : { day: "numeric", month: "short" })} – ${formatDate(end, { day: "numeric", month: "short", year: "numeric" })}`;
          })();

  const cursorIso = toISODate(cursor);
  const sideTasks =
    view === "day"
      ? state.tasks.filter((x) => x.due === cursorIso)
      : state.tasks.filter((x) => !x.done);

  return (
    <>
      <PageHeader
        title={t("planner.title")}
        sub={t("planner.sub")}
        actions={
          <Button onClick={() => setDraft({ date: cursorIso, start: "09:00" })}>
            <Plus aria-hidden="true" />
            {t("planner.addEntry")}
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Tabs value={view} onValueChange={(v) => setView(v as PlannerView)}>
          <TabsList aria-label={t("planner.views")} className="h-10 bg-card/80 shadow-paper">
            <TabsTrigger value="week" className="px-4">
              {t("planner.week")}
            </TabsTrigger>
            <TabsTrigger value="day" className="px-4">
              {t("planner.day")}
            </TabsTrigger>
            <TabsTrigger value="month" className="px-4">
              {t("planner.month")}
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="grid w-full min-w-0 grid-cols-[auto_auto_auto_minmax(0,1fr)] items-center gap-2 sm:w-auto">
          <Button
            variant="paper"
            size="icon"
            onClick={() => step(-1)}
            aria-label={t("planner.prev")}
          >
            <ChevronLeft className="rtl:rotate-180" />
          </Button>
          <Button variant="paper" onClick={() => setCursor(new Date())}>
            {t("planner.today")}
          </Button>
          <Button
            variant="paper"
            size="icon"
            onClick={() => step(1)}
            aria-label={t("planner.next")}
          >
            <ChevronRight className="rtl:rotate-180" />
          </Button>
          <p
            className="col-span-4 min-w-0 font-display text-lg sm:col-span-1 sm:ms-2 md:text-xl"
            aria-live="polite"
          >
            {rangeLabel}
          </p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
        {CATEGORIES.map((c) => (
          <span key={c.id} className="inline-flex items-center gap-1.5">
            <span className={cn("size-2.5 rounded-full", c.className)} aria-hidden="true" />
            {t(c.label)}
          </span>
        ))}
      </div>

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div key={view} className="animate-fade min-w-0">
          {view === "month" ? (
            <MonthGrid
              month={cursor}
              entries={state.entries}
              tasks={state.tasks}
              onSelectDay={(d) => {
                setCursor(d);
                setView("day");
              }}
            />
          ) : (
            <TimeGrid
              days={view === "week" ? weekDays : [cursor]}
              entries={state.entries}
              density={layout.density}
              onSlot={(date, time) => setDraft({ date, start: time })}
              onEntry={(entry) => setDraft(entry)}
            />
          )}
        </div>

        <aside className="grid content-start gap-6 md:grid-cols-2 2xl:grid-cols-1">
          <Panel title={view === "day" ? t("planner.dueToday") : t("app.tasks")}>
            <TaskList tasks={sideTasks} compact />
            <div className="mt-4 border-t border-border pt-4">
              <TaskAddForm key={cursorIso} defaultDue={view === "day" ? cursorIso : null} />
            </div>
          </Panel>
          <Panel>
            <WeekNote week={weekKey(cursor)} />
          </Panel>
        </aside>
      </div>

      <EntryDialog draft={draft} onClose={() => setDraft(null)} />
    </>
  );
}
