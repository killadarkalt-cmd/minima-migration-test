import { addDays, isToday } from "date-fns";
import { Check, Flame, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";
import { habitStreak, newId, toISODate, weekStart } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";
import { cn } from "@/lib/utils";

export function HabitTracker({ editable = true }: { editable?: boolean }) {
  const { t, formatDate } = useI18n();
  const { state, dispatch } = usePlanner();
  const [name, setName] = useState("");
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart(today), i));

  function add(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch({ type: "habit/save", habit: { id: newId("h"), name: name.trim(), log: [] } });
    setName("");
  }

  return (
    <div className="space-y-4">
      {state.habits.length === 0 ? (
        <p className="py-4 text-center text-sm text-muted-foreground">{t("habits.empty")}</p>
      ) : (
        <div
          className="overflow-x-auto pb-1"
          tabIndex={0}
          role="region"
          aria-label={t("habits.title")}
        >
          <table className="w-full min-w-[400px] border-separate border-spacing-y-1 text-sm">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="pb-2 text-start text-xs font-medium text-muted-foreground"
                >
                  {t("habits.name")}
                </th>
                {days.map((d) => (
                  <th
                    key={d.toISOString()}
                    scope="col"
                    className={cn(
                      "pb-2 text-center text-xs font-medium",
                      isToday(d) ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {formatDate(d, { weekday: "narrow" })}
                  </th>
                ))}
                {editable ? <th className="w-8" aria-hidden="true" /> : null}
              </tr>
            </thead>
            <tbody>
              {state.habits.map((habit) => {
                const streak = habitStreak(habit, today);
                return (
                  <tr key={habit.id} className="group">
                    <th scope="row" className="py-1 pe-3 text-start font-normal">
                      <span className="block max-w-36 truncate">{habit.name}</span>
                      <span className="inline-flex items-center gap-1 text-[0.7rem] text-muted-foreground">
                        <Flame
                          className={cn("size-3", streak > 0 && "text-primary")}
                          aria-hidden="true"
                        />
                        {t("habits.streak", { n: streak })}
                      </span>
                    </th>
                    {days.map((d) => {
                      const iso = toISODate(d);
                      const done = habit.log.includes(iso);
                      const future = d > today && !isToday(d);
                      return (
                        <td key={iso} className="text-center">
                          <button
                            type="button"
                            disabled={future}
                            aria-pressed={done}
                            aria-label={`${habit.name} — ${formatDate(d, { weekday: "long" })}`}
                            onClick={() =>
                              dispatch({ type: "habit/toggle", id: habit.id, date: iso })
                            }
                            className={cn(
                              "mx-auto grid size-8 place-items-center rounded-full border transition-all duration-200",
                              done
                                ? "scale-100 border-primary bg-primary text-primary-foreground"
                                : "border-dashed border-input hover:border-primary hover:bg-accent/60",
                              future && "cursor-not-allowed opacity-40",
                              isToday(d) && !done && "border-solid border-primary/60",
                            )}
                          >
                            {done ? <Check className="size-4" aria-hidden="true" /> : null}
                          </button>
                        </td>
                      );
                    })}
                    {editable ? (
                      <td>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 opacity-100 hover:text-destructive md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100"
                          aria-label={`${t("habits.delete")}: ${habit.name}`}
                          onClick={() => {
                            dispatch({ type: "habit/delete", id: habit.id });
                            toast(t("habits.delete"));
                          }}
                        >
                          <Trash2 />
                        </Button>
                      </td>
                    ) : null}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {editable ? (
        <form onSubmit={add} className="flex gap-2">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("habits.addPh")}
            aria-label={t("habits.addPh")}
            className="h-10 bg-paper"
          />
          <Button type="submit" className="h-10" disabled={!name.trim()}>
            <Plus aria-hidden="true" />
            <span className="max-sm:sr-only">{t("habits.add")}</span>
          </Button>
        </form>
      ) : null}
    </div>
  );
}
