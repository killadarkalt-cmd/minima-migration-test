import { isToday } from "date-fns";
import type { CSSProperties } from "react";

import { categoryClass } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import {
  DAY_END_HOUR,
  DAY_START_HOUR,
  layoutDay,
  timeToMinutes,
  toISODate,
} from "@/lib/planner-logic";
import type { ScheduleEntry } from "@/lib/planner-types";
import { cn } from "@/lib/utils";

const HOURS = Array.from({ length: DAY_END_HOUR - DAY_START_HOUR }, (_, i) => DAY_START_HOUR + i);

export function TimeGrid({
  days,
  entries,
  density,
  onSlot,
  onEntry,
}: {
  days: Date[];
  entries: ScheduleEntry[];
  density: "comfortable" | "compact";
  onSlot: (date: string, time: string) => void;
  onEntry: (entry: ScheduleEntry) => void;
}) {
  const { t, formatDate } = useI18n();
  const hourPx = density === "compact" ? 40 : 56;
  const cols: CSSProperties = {
    gridTemplateColumns: `3.5rem repeat(${days.length}, minmax(0, 1fr))`,
  };
  const hourLabel = (h: number) =>
    formatDate(new Date(2000, 0, 1, h), { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

  return (
    <div
      className="card-paper overflow-x-auto"
      tabIndex={0}
      role="region"
      aria-label={t("dash.week")}
    >
      <div className={cn(days.length > 1 && "min-w-[760px]")}>
        <div
          className="sticky top-0 z-10 grid border-b border-border bg-card/95 backdrop-blur"
          style={cols}
        >
          <span />
          {days.map((d) => (
            <div key={d.toISOString()} className="flex flex-col items-center gap-0.5 py-3">
              <span className="text-xs text-muted-foreground">
                {formatDate(d, { weekday: days.length > 1 ? "short" : "long" })}
              </span>
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-full font-display text-lg",
                  isToday(d) && "bg-primary text-primary-foreground",
                )}
              >
                {formatDate(d, { day: "numeric" })}
              </span>
            </div>
          ))}
        </div>

        <div className="grid" style={cols}>
          <div>
            {HOURS.map((h) => (
              <div key={h} className="relative text-end" style={{ height: hourPx }}>
                <span className="absolute -top-2 end-2 text-[0.68rem] tabular-nums text-muted-foreground">
                  {h === DAY_START_HOUR ? "" : hourLabel(h)}
                </span>
              </div>
            ))}
          </div>
          {days.map((d) => {
            const iso = toISODate(d);
            const dayLabel = formatDate(d, { weekday: "long", day: "numeric", month: "short" });
            const placed = layoutDay(entries.filter((e) => e.date === iso));
            return (
              <div
                key={iso}
                className={cn("relative border-s border-border/70", isToday(d) && "bg-accent/25")}
              >
                {HOURS.map((h) => {
                  const time = `${String(h).padStart(2, "0")}:00`;
                  return (
                    <button
                      key={h}
                      type="button"
                      onClick={() => onSlot(iso, time)}
                      aria-label={t("planner.addAt", { day: dayLabel, time: hourLabel(h) })}
                      className="block w-full border-t border-border/50 transition-colors first:border-t-0 hover:bg-accent/40 focus-visible:bg-accent/50 focus-visible:outline-offset-[-2px]"
                      style={{ height: hourPx }}
                    />
                  );
                })}
                {placed.map(({ entry, lane, lanes }) => {
                  const start = Math.max(timeToMinutes(entry.start), DAY_START_HOUR * 60);
                  const end = Math.min(timeToMinutes(entry.end), DAY_END_HOUR * 60);
                  if (end <= start) return null;
                  const width = 100 / lanes;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => onEntry(entry)}
                      className={cn(
                        "absolute z-[1] overflow-hidden rounded-md border border-foreground/5 px-2 py-1 text-start text-foreground shadow-paper transition-[transform,box-shadow] duration-200 hover:z-[2] hover:-translate-y-px hover:shadow-lift",
                        categoryClass(entry.category),
                      )}
                      style={{
                        top: ((start - DAY_START_HOUR * 60) / 60) * hourPx + 2,
                        height: ((end - start) / 60) * hourPx - 4,
                        insetInlineStart: `calc(${lane * width}% + 3px)`,
                        width: `calc(${width}% - 6px)`,
                      }}
                    >
                      <span className="block truncate text-xs font-semibold leading-tight">
                        {entry.title}
                      </span>
                      <span
                        className="block truncate text-[0.66rem] tabular-nums opacity-70"
                        dir="ltr"
                      >
                        {entry.start}–{entry.end}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
