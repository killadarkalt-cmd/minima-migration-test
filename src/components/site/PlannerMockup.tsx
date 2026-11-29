import { Check, Leaf } from "lucide-react";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Static illustration of the planner for marketing pages. */
export function PlannerMockup() {
  const { t, formatDate } = useI18n();
  const days = Array.from({ length: 5 }, (_, i) =>
    formatDate(new Date(2026, 0, 5 + i), { weekday: "short" }),
  );
  const blocks: { day: number; top: string; h: string; label: string; cls: string }[] = [
    { day: 0, top: "8%", h: "26%", label: t("mock.entry1"), cls: "bg-cat-class" },
    { day: 1, top: "40%", h: "30%", label: t("mock.entry2"), cls: "bg-cat-study" },
    { day: 2, top: "18%", h: "28%", label: t("mock.entry3"), cls: "bg-cat-class" },
    { day: 3, top: "4%", h: "16%", label: t("mock.entry4"), cls: "bg-cat-health" },
    { day: 4, top: "52%", h: "26%", label: t("mock.entry2"), cls: "bg-cat-personal" },
  ];
  const tasks = [
    { label: t("mock.task1"), done: false },
    { label: t("mock.task2"), done: false },
    { label: t("mock.task3"), done: true },
  ];

  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[2rem] bg-accent/60 blur-2xl" />
      <div className="relative rotate-[-1.2deg] rounded-2xl border border-border bg-paper p-5 shadow-sheet md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="eyebrow text-muted-foreground">{t("mock.week")}</p>
            <p className="font-display text-xl">{t("brand.line")}</p>
          </div>
          <span className="tracking-brand text-[0.65rem] font-semibold text-primary" dir="ltr">
            MINIMA
          </span>
        </div>
        <div className="grid grid-cols-[1fr_9.5rem] gap-4 max-sm:grid-cols-1">
          <div className="grid grid-cols-5 gap-1.5">
            {days.map((d, i) => (
              <div key={d} className="flex flex-col gap-1.5">
                <span className="text-center text-[0.7rem] font-medium text-muted-foreground">
                  {d}
                </span>
                <div className="ruled relative h-44 rounded-md border border-border/70 bg-background/60">
                  {blocks
                    .filter((b) => b.day === i)
                    .map((b) => (
                      <div
                        key={b.label + b.day}
                        className={cn(
                          "absolute inset-x-1 rounded-md px-1.5 py-1 text-[0.62rem] font-medium leading-tight text-foreground",
                          b.cls,
                        )}
                        style={{ top: b.top, height: b.h }}
                      >
                        {b.label}
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-border/70 bg-background/60 p-3">
            <p className="eyebrow mb-2 text-muted-foreground">{t("mock.today")}</p>
            <ul className="space-y-2">
              {tasks.map((task) => (
                <li key={task.label} className="flex items-center gap-2 text-[0.72rem]">
                  <span
                    className={cn(
                      "grid size-3.5 place-items-center rounded-[4px] border",
                      task.done
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input",
                    )}
                  >
                    {task.done ? <Check className="size-2.5" /> : null}
                  </span>
                  <span className={cn(task.done && "text-muted-foreground line-through")}>
                    {task.label}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-2/3 rounded-full bg-primary" />
            </div>
            <p className="mt-1.5 text-[0.65rem] text-muted-foreground">{t("mock.progress")}</p>
          </div>
        </div>
      </div>
      <div className="absolute -top-5 end-6 grid size-16 rotate-12 animate-float place-items-center rounded-full border-4 border-paper bg-sticker-leaf shadow-lift [--r:12deg]">
        <Leaf className="size-7 text-foreground" />
      </div>
      <div className="absolute -bottom-4 start-8 rotate-[-6deg] animate-float rounded-full border-4 border-paper bg-sticker-sun px-4 py-1.5 text-xs font-semibold shadow-lift [--r:-6deg] [animation-delay:1.5s]">
        {t("sticker.text-yougotthis")}
      </div>
    </div>
  );
}
