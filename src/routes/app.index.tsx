import { createFileRoute, Link } from "@tanstack/react-router";
import { addDays, isToday } from "date-fns";
import { ArrowRight, CalendarClock, CheckCircle2, Flame, Sun } from "lucide-react";

import { PageHeader, Panel } from "@/components/app/AppShell";
import { HabitTracker } from "@/components/planner/HabitTracker";
import { TaskAddForm, TaskList } from "@/components/planner/TaskList";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { categoryClass } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import {
  habitStreak,
  parseDate,
  taskCompletion,
  toISODate,
  upcomingDeadlines,
  weekStart,
} from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "Overview — MINIMA Planner" },
      {
        name: "description",
        content: "Your week at a glance: priorities, schedule, deadlines, notes and habits.",
      },
      { property: "og:title", content: "Overview — MINIMA Planner" },
      { property: "og:description", content: "Your week at a glance in the MINIMA demo planner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { t, formatDate } = useI18n();
  const { state } = usePlanner();
  const today = new Date();
  const todayIso = toISODate(today);
  const hour = today.getHours();
  const greeting =
    hour < 12 ? t("dash.morning") : hour < 18 ? t("dash.afternoon") : t("dash.evening");

  const completion = taskCompletion(state.tasks);
  const deadlines = upcomingDeadlines(state.tasks, today);
  const next = deadlines[0];
  const todayEntries = state.entries
    .filter((e) => e.date === todayIso)
    .sort((a, b) => a.start.localeCompare(b.start));
  const bestStreak = Math.max(0, ...state.habits.map((h) => habitStreak(h, today)));
  const priorities = state.tasks.filter((x) => x.priority === "high" && !x.done);
  const week = Array.from({ length: 7 }, (_, i) => addDays(weekStart(today), i));
  const recentNotes = [...state.notes]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 2);

  const stats = [
    {
      icon: CheckCircle2,
      label: t("dash.completed"),
      value: `${completion.done}/${completion.total}`,
      extra: (
        <Progress
          value={completion.percent}
          className="mt-3 h-1.5"
          aria-label={t("tasks.progress", { done: completion.done, total: completion.total })}
        />
      ),
    },
    {
      icon: CalendarClock,
      label: t("dash.nextDeadline"),
      value: next
        ? formatDate(parseDate(next.task.due ?? todayIso), { day: "numeric", month: "short" })
        : t("dash.none"),
      extra: next ? (
        <p className="mt-2 truncate text-xs text-muted-foreground">{next.task.title}</p>
      ) : null,
    },
    { icon: Sun, label: t("dash.todayCount"), value: String(todayEntries.length), extra: null },
    {
      icon: Flame,
      label: t("dash.bestStreak"),
      value: t("dash.days", { n: bestStreak }),
      extra: null,
    },
  ];

  return (
    <>
      <PageHeader
        title={greeting}
        sub={t("dash.sub")}
        actions={
          <Button asChild>
            <Link to="/app/planner">
              {t("dash.openPlanner")} <ArrowRight className="rtl:rotate-180" />
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map(({ icon: Icon, label, value, extra }, i) => (
          <div
            key={label}
            className="card-paper animate-rise min-w-0 p-3 sm:p-5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon className="size-4 text-primary" aria-hidden="true" />
              {label}
            </p>
            <p className="mt-2 break-words font-display text-2xl sm:text-3xl">{value}</p>
            {extra}
          </div>
        ))}
      </div>

      <div className="mt-4 grid items-start gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-3">
        <Panel title={t("dash.today")} className="lg:col-span-1">
          {todayEntries.length === 0 ? (
            <p className="py-3 text-center sm:py-6 text-sm text-muted-foreground">
              {t("dash.noToday")}
            </p>
          ) : (
            <ol className="space-y-2">
              {todayEntries.map((e) => (
                <li key={e.id} className="flex items-stretch gap-3">
                  <span
                    className="w-12 shrink-0 pt-1.5 text-xs tabular-nums text-muted-foreground"
                    dir="ltr"
                  >
                    {e.start}
                  </span>
                  <span
                    className={cn(
                      "min-w-0 flex-1 rounded-lg px-3 py-2 text-sm",
                      categoryClass(e.category),
                    )}
                  >
                    <span className="block font-medium">{e.title}</span>
                    <span className="text-xs opacity-70" dir="ltr">
                      {e.start}–{e.end}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </Panel>

        <Panel
          title={t("dash.priorities")}
          action={
            <Link to="/app/tasks" className="nav-link text-xs">
              {t("dash.viewAll")}
            </Link>
          }
          className="lg:col-span-2"
        >
          {priorities.length === 0 ? (
            <p className="py-3 text-center sm:py-6 text-sm text-muted-foreground">
              {t("dash.noPriorities")}
            </p>
          ) : (
            <TaskList tasks={priorities.slice(0, 4)} />
          )}
          <div className="mt-4 border-t border-border pt-4">
            <TaskAddForm />
          </div>
        </Panel>

        <Panel
          title={t("dash.week")}
          action={
            <Link to="/app/planner" className="nav-link text-xs">
              {t("dash.openPlanner")}
            </Link>
          }
          className="lg:col-span-2"
        >
          <div
            className="overflow-x-auto pb-2"
            tabIndex={0}
            role="region"
            aria-label={t("dash.week")}
          >
            <div className="grid min-w-[560px] grid-cols-7 gap-2">
              {week.map((d) => {
                const iso = toISODate(d);
                const items = state.entries
                  .filter((e) => e.date === iso)
                  .sort((a, b) => a.start.localeCompare(b.start));
                return (
                  <div
                    key={iso}
                    className={cn(
                      "flex min-h-28 min-w-0 flex-col gap-1 rounded-lg border border-border/70 p-1.5 sm:p-2",
                      isToday(d) ? "bg-accent/50" : "bg-background/50",
                    )}
                  >
                    <span className="text-center text-[0.68rem] text-muted-foreground">
                      {formatDate(d, { weekday: "short" })}
                    </span>
                    <span
                      className={cn(
                        "mx-auto grid size-7 place-items-center rounded-full font-display",
                        isToday(d) && "bg-primary text-primary-foreground",
                      )}
                    >
                      {formatDate(d, { day: "numeric" })}
                    </span>
                    {items.slice(0, 3).map((e) => (
                      <span
                        key={e.id}
                        title={e.title}
                        className={cn(
                          "truncate rounded px-1 py-0.5 text-[0.6rem] sm:text-[0.66rem]",
                          categoryClass(e.category),
                        )}
                      >
                        {e.title}
                      </span>
                    ))}
                    {items.length > 3 ? (
                      <span className="text-center text-[0.6rem] text-muted-foreground">
                        {t("planner.more", { n: items.length - 3 })}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </Panel>

        <Panel title={t("dash.deadlines")}>
          {deadlines.length === 0 ? (
            <p className="py-3 text-center sm:py-6 text-sm text-muted-foreground">
              {t("dash.none")}
            </p>
          ) : (
            <ul className="space-y-2 sm:space-y-3">
              {deadlines.slice(0, 5).map(({ task, overdue }) => (
                <li key={task.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate">{task.title}</span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-xs",
                      overdue
                        ? "bg-destructive/10 text-destructive"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {overdue
                      ? t("dash.overdue")
                      : formatDate(parseDate(task.due ?? todayIso), {
                          day: "numeric",
                          month: "short",
                        })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title={t("dash.habitsTitle")}
          action={
            <Link to="/app/habits" className="nav-link text-xs">
              {t("dash.viewAll")}
            </Link>
          }
          className="lg:col-span-2"
        >
          <HabitTracker editable={false} />
        </Panel>

        <Panel
          title={t("dash.notes")}
          action={
            <Link to="/app/notes" className="nav-link text-xs">
              {t("dash.viewAll")}
            </Link>
          }
        >
          {recentNotes.length === 0 ? (
            <p className="py-3 text-center sm:py-6 text-sm text-muted-foreground">
              {t("notes.empty")}
            </p>
          ) : (
            <ul className="space-y-2 sm:space-y-3">
              {recentNotes.map((n) => (
                <li key={n.id} className="rounded-lg border border-border/70 bg-background/50 p-3">
                  <p className="break-words text-sm font-medium">
                    {n.title || t("notes.untitled")}
                  </p>
                  <p className="mt-1 line-clamp-2 whitespace-pre-line text-xs text-muted-foreground">
                    {n.body}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
