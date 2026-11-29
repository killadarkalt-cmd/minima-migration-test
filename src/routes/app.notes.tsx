import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n";
import { newId } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/notes")({
  head: () => ({
    meta: [
      { title: "Notes — MINIMA" },
      { name: "description", content: "Write and organise notes in the MINIMA demo planner." },
      { property: "og:title", content: "Notes — MINIMA" },
      {
        property: "og:description",
        content: "Write and organise notes in the MINIMA demo planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: NotesPage,
});

function NotesPage() {
  const { t } = useI18n();
  const { state, dispatch } = usePlanner();
  const notes = [...state.notes].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const [selectedId, setSelectedId] = useState<string | null>(notes[0]?.id ?? null);
  const note = state.notes.find((n) => n.id === selectedId) ?? null;

  function create() {
    const id = newId("n");
    dispatch({
      type: "note/save",
      note: { id, title: "", body: "", updatedAt: new Date().toISOString() },
    });
    setSelectedId(id);
  }

  return (
    <>
      <PageHeader
        title={t("notes.title")}
        sub={t("notes.sub")}
        actions={
          <Button onClick={create}>
            <Plus aria-hidden="true" />
            {t("notes.new")}
          </Button>
        }
      />
      <div className="grid gap-6 md:grid-cols-[16rem_1fr]">
        <nav aria-label={t("notes.list")} className="card-paper p-2">
          {notes.length === 0 ? (
            <p className="p-4 text-sm text-muted-foreground">{t("notes.empty")}</p>
          ) : null}
          {notes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setSelectedId(n.id)}
              aria-current={n.id === selectedId ? "true" : undefined}
              className={cn(
                "block w-full rounded-lg px-3 py-2.5 text-start transition-colors",
                n.id === selectedId ? "bg-accent" : "hover:bg-muted",
              )}
            >
              <span className="block truncate text-sm font-medium">
                {n.title || t("notes.untitled")}
              </span>
              <span className="block truncate text-xs text-muted-foreground">{n.body}</span>
            </button>
          ))}
        </nav>
        <section className="card-paper min-h-[24rem] p-6">
          {note ? (
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={note.title}
                  placeholder={t("notes.titlePh")}
                  aria-label={t("notes.titlePh")}
                  onChange={(e) =>
                    dispatch({
                      type: "note/save",
                      note: { ...note, title: e.target.value, updatedAt: new Date().toISOString() },
                    })
                  }
                  className="h-11 border-0 bg-transparent px-0 font-display text-2xl shadow-none focus-visible:ring-0"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t("notes.delete")}
                  className="hover:text-destructive"
                  onClick={() => {
                    dispatch({ type: "note/delete", id: note.id });
                    setSelectedId(null);
                    toast(t("notes.deleted"));
                  }}
                >
                  <Trash2 />
                </Button>
              </div>
              <Textarea
                value={note.body}
                placeholder={t("notes.bodyPh")}
                aria-label={t("notes.bodyPh")}
                rows={14}
                onChange={(e) =>
                  dispatch({
                    type: "note/save",
                    note: { ...note, body: e.target.value, updatedAt: new Date().toISOString() },
                  })
                }
                className="ruled resize-none border-0 bg-transparent px-0 leading-7 shadow-none focus-visible:ring-0"
              />
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-muted-foreground">{t("notes.select")}</p>
          )}
        </section>
      </div>
    </>
  );
}
