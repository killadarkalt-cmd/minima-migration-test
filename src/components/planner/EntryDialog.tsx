import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { newId, validateEntry, type EntryError } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";
import type { Category, ScheduleEntry } from "@/lib/planner-types";
import { cn } from "@/lib/utils";

export type EntryDraft = Partial<ScheduleEntry> & { date: string };

export function EntryDialog({ draft, onClose }: { draft: EntryDraft | null; onClose: () => void }) {
  const { t } = useI18n();
  const { dispatch } = usePlanner();
  const [form, setForm] = useState<ScheduleEntry | null>(null);
  const [error, setError] = useState<EntryError | null>(null);

  useEffect(() => {
    if (!draft) return;
    setError(null);
    setForm({
      id: draft.id ?? "",
      title: draft.title ?? "",
      date: draft.date,
      start: draft.start ?? "09:00",
      end: draft.end ?? addHour(draft.start ?? "09:00"),
      category: draft.category ?? "class",
      note: draft.note ?? "",
    });
  }, [draft]);

  const isEdit = Boolean(draft?.id);

  function save(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    const err = validateEntry(form);
    setError(err);
    if (err) return;
    dispatch({
      type: "entry/save",
      entry: { ...form, title: form.title.trim(), id: form.id || newId("e") },
    });
    toast.success(t("entry.saved"));
    onClose();
  }

  function remove() {
    if (!form?.id) return;
    dispatch({ type: "entry/delete", id: form.id });
    toast(t("entry.deleted"));
    onClose();
  }

  const set = <K extends keyof ScheduleEntry>(k: K, v: ScheduleEntry[K]) =>
    setForm((f) => (f ? { ...f, [k]: v } : f));

  return (
    <Dialog open={Boolean(draft)} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-paper sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-normal">
            {isEdit ? t("entry.edit") : t("entry.new")}
          </DialogTitle>
          <DialogDescription className="sr-only">{t("planner.sub")}</DialogDescription>
        </DialogHeader>
        {form ? (
          <form onSubmit={save} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="entry-title">{t("entry.title")}</Label>
              <Input
                id="entry-title"
                autoFocus
                value={form.title}
                placeholder={t("entry.titlePh")}
                onChange={(e) => set("title", e.target.value)}
                aria-invalid={error === "titleRequired" || undefined}
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="col-span-2 space-y-2 sm:col-span-1">
                <Label htmlFor="entry-date">{t("entry.date")}</Label>
                <Input
                  id="entry-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => set("date", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="entry-start">{t("entry.start")}</Label>
                <Input
                  id="entry-start"
                  type="time"
                  step={900}
                  value={form.start}
                  onChange={(e) => set("start", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="entry-end">{t("entry.end")}</Label>
                <Input
                  id="entry-end"
                  type="time"
                  step={900}
                  value={form.end}
                  onChange={(e) => set("end", e.target.value)}
                  aria-invalid={error === "endBeforeStart" || undefined}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t("entry.category")}</Label>
              <div
                className="flex flex-wrap gap-2"
                role="radiogroup"
                aria-label={t("entry.category")}
              >
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={form.category === c.id}
                    onClick={() => set("category", c.id as Category)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs transition-all",
                      c.className,
                      form.category === c.id
                        ? "border-foreground/60 shadow-paper"
                        : "border-transparent opacity-70 hover:opacity-100",
                    )}
                  >
                    {t(c.label)}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="entry-note">{t("entry.note")}</Label>
              <Textarea
                id="entry-note"
                rows={3}
                value={form.note}
                placeholder={t("entry.notePh")}
                onChange={(e) => set("note", e.target.value)}
              />
            </div>
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {t(`err.${error}`)}
              </p>
            ) : null}
            <DialogFooter className="gap-2 sm:justify-between">
              {isEdit ? (
                <Button
                  type="button"
                  variant="ghost"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={remove}
                >
                  {t("entry.delete")}
                </Button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={onClose}>
                  {t("entry.cancel")}
                </Button>
                <Button type="submit">{t("entry.save")}</Button>
              </div>
            </DialogFooter>
          </form>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function addHour(time: string) {
  const [h = "9", m = "00"] = time.split(":");
  const next = Math.min(23, Number(h) + 1);
  return `${String(next).padStart(2, "0")}:${m}`;
}
