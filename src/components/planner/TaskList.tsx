import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PRIORITIES } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { newId, parseDate, toISODate } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";
import type { Priority, Task } from "@/lib/planner-types";
import { cn } from "@/lib/utils";

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

export function sortTasks(tasks: Task[]) {
  return [...tasks].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) ||
      PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
      (a.due ?? "9999").localeCompare(b.due ?? "9999"),
  );
}

export function PriorityPill({ priority }: { priority: Priority }) {
  const { t } = useI18n();
  const p = PRIORITIES.find((x) => x.id === priority);
  if (!p) return null;
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-[0.65rem] font-medium", p.className)}>
      {t(p.label)}
    </span>
  );
}

export function TaskAddForm({ defaultDue = null }: { defaultDue?: string | null }) {
  const { t } = useI18n();
  const { dispatch } = usePlanner();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [due, setDue] = useState<string>(defaultDue ?? "");

  function add(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch({
      type: "task/save",
      task: { id: newId("t"), title: title.trim(), done: false, priority, due: due || null },
    });
    setTitle("");
  }

  return (
    <form
      onSubmit={add}
      className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-2 sm:flex sm:flex-wrap"
    >
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={t("tasks.addPh")}
        aria-label={t("tasks.addPh")}
        className="col-span-2 h-11 min-w-0 flex-[1_1_12rem] bg-paper sm:h-10"
      />
      <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
        <SelectTrigger
          className="col-span-2 h-11 w-full min-w-0 bg-paper sm:h-10 sm:w-[7.5rem]"
          aria-label={t("tasks.priority")}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PRIORITIES.map((p) => (
            <SelectItem key={p.id} value={p.id}>
              {t(p.label)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input
        type="date"
        value={due}
        onChange={(e) => setDue(e.target.value)}
        aria-label={t("tasks.due")}
        className="h-11 w-full min-w-0 bg-paper sm:h-10 sm:w-[9.5rem]"
      />
      <Button
        type="submit"
        aria-label={t("tasks.add")}
        className="h-11 shrink-0 sm:h-10"
        disabled={!title.trim()}
      >
        <Plus aria-hidden="true" />
        <span className="max-sm:sr-only">{t("tasks.add")}</span>
      </Button>
    </form>
  );
}

export function TaskList({ tasks, compact = false }: { tasks: Task[]; compact?: boolean }) {
  const { t, formatDate } = useI18n();
  const { dispatch } = usePlanner();
  const [editing, setEditing] = useState<Task | null>(null);
  const todayIso = toISODate(new Date());

  if (tasks.length === 0)
    return <p className="py-6 text-center text-sm text-muted-foreground">{t("tasks.empty")}</p>;

  return (
    <>
      <ul className="divide-y divide-border/70">
        {sortTasks(tasks).map((task) => {
          const overdue = !task.done && task.due !== null && task.due < todayIso;
          return (
            <li
              key={task.id}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 py-2.5 sm:flex sm:gap-3"
            >
              <Checkbox
                id={`task-${task.id}`}
                checked={task.done}
                onCheckedChange={() => dispatch({ type: "task/toggle", id: task.id })}
                className="size-[1.1rem] rounded-[5px] transition-transform data-[state=checked]:scale-105"
              />
              <label htmlFor={`task-${task.id}`} className="min-w-0 flex-1 cursor-pointer">
                <span
                  className={cn(
                    "block truncate text-sm transition-colors",
                    task.done && "text-muted-foreground line-through decoration-primary/50",
                  )}
                >
                  {task.title}
                </span>
                {task.due && !compact ? (
                  <span
                    className={cn(
                      "text-[0.7rem]",
                      overdue ? "font-medium text-destructive" : "text-muted-foreground",
                    )}
                  >
                    {formatDate(parseDate(task.due), {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    })}
                  </span>
                ) : null}
              </label>
              <div className="col-start-2 row-start-2 sm:row-auto">
                <PriorityPill priority={task.priority} />
              </div>
              <div className="col-start-3 row-span-2 row-start-1 flex shrink-0 opacity-100 transition-opacity md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  aria-label={`${t("tasks.edit")}: ${task.title}`}
                  onClick={() => setEditing(task)}
                >
                  <Pencil />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 hover:text-destructive"
                  aria-label={`${t("tasks.delete")}: ${task.title}`}
                  onClick={() => {
                    dispatch({ type: "task/delete", id: task.id });
                    toast(t("tasks.deleted"));
                  }}
                >
                  <Trash2 />
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
      <TaskDialog task={editing} onClose={() => setEditing(null)} />
    </>
  );
}

function TaskDialog({ task, onClose }: { task: Task | null; onClose: () => void }) {
  const { t } = useI18n();
  const { dispatch } = usePlanner();
  const [form, setForm] = useState<Task | null>(task);
  useEffect(() => setForm(task), [task]);

  function save(e: FormEvent) {
    e.preventDefault();
    if (!form || !form.title.trim()) return;
    dispatch({ type: "task/save", task: { ...form, title: form.title.trim() } });
    toast.success(t("tasks.saved"));
    onClose();
  }

  return (
    <Dialog open={Boolean(task)} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-paper sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-normal">{t("tasks.edit")}</DialogTitle>
          <DialogDescription className="sr-only">{t("tasks.sub")}</DialogDescription>
        </DialogHeader>
        {form ? (
          <form onSubmit={save} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="task-title">{t("entry.title")}</Label>
              <Input
                id="task-title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>{t("tasks.priority")}</Label>
                <Select
                  value={form.priority}
                  onValueChange={(v) => setForm({ ...form, priority: v as Priority })}
                >
                  <SelectTrigger aria-label={t("tasks.priority")}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITIES.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {t(p.label)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="task-due">{t("tasks.due")}</Label>
                <Input
                  id="task-due"
                  type="date"
                  value={form.due ?? ""}
                  onChange={(e) => setForm({ ...form, due: e.target.value || null })}
                />
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                {t("entry.cancel")}
              </Button>
              <Button type="submit" disabled={!form.title.trim()}>
                {t("entry.save")}
              </Button>
            </DialogFooter>
          </form>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
