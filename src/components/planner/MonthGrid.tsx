import {
  addDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  isSameMonth,
  isToday,
  startOfMonth,
} from "date-fns";

import { categoryClass } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { toISODate, weekStart } from "@/lib/planner-logic";
import type { ScheduleEntry, Task } from "@/lib/planner-types";
import { cn } from "@/lib/utils";

export function MonthGrid({
  month,
  entries,
  tasks,
  onSelectDay,
}: {
  month: Date;
  entries: ScheduleEntry[];
  tasks: Task[];
  onSelectDay: (date: Date) => void;
}) {
  const { t, formatDate } = useI18n();
  const first = weekStart(startOfMonth(month));
  const days = eachDayOfInterval({
    start: first,
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
  });
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    formatDate(addDays(first, i), { weekday: "short" }),
  );

  return (
    <div className="card-paper overflow-hidden">
      <div className="grid grid-cols-7 border-b border-border bg-muted/40">
        {weekdays.map((w) => (
          <span key={w} className="py-2.5 text-center text-xs font-medium text-muted-foreground">
            {w}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((d) => {
          const iso = toISODate(d);
          const dayEntries = entries
            .filter((e) => e.date === iso)
            .sort((a, b) => a.start.localeCompare(b.start));
          const dueCount = tasks.filter((x) => x.due === iso && !x.done).length;
          const inMonth = isSameMonth(d, month);
          return (
            <button
              key={iso}
              type="button"
              onClick={() => onSelectDay(d)}
              aria-label={formatDate(d, { weekday: "long", day: "numeric", month: "long" })}
              className={cn(
                "flex min-h-[5.5rem] flex-col gap-1 border-b border-e border-border/60 p-1.5 text-start transition-colors hover:bg-accent/40 md:min-h-[7.5rem] md:p-2 [&:nth-child(7n)]:border-e-0",
                !inMonth && "bg-muted/30 text-muted-foreground",
              )}
            >
              <span className="flex items-center justify-between">
                <span
                  className={cn(
                    "grid size-6 place-items-center rounded-full text-xs tabular-nums",
                    isToday(d) && "bg-primary text-primary-foreground",
                  )}
                >
                  {formatDate(d, { day: "numeric" })}
                </span>
                {dueCount > 0 ? (
                  <span className="size-1.5 rounded-full bg-destructive" aria-hidden="true" />
                ) : null}
              </span>
              <span className="hidden flex-col gap-0.5 md:flex">
                {dayEntries.slice(0, 3).map((e) => (
                  <span
                    key={e.id}
                    className={cn(
                      "truncate rounded px-1.5 py-0.5 text-[0.65rem] text-foreground",
                      categoryClass(e.category),
                    )}
                  >
                    {e.title}
                  </span>
                ))}
                {dayEntries.length > 3 ? (
                  <span className="text-[0.65rem] text-muted-foreground">
                    {t("planner.more", { n: dayEntries.length - 3 })}
                  </span>
                ) : null}
              </span>
              <span className="flex flex-wrap gap-0.5 md:hidden">
                {dayEntries.slice(0, 4).map((e) => (
                  <span
                    key={e.id}
                    className={cn("size-1.5 rounded-full", categoryClass(e.category))}
                  />
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
