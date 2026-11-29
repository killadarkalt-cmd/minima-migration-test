import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageHeader, Panel } from "@/components/app/AppShell";
import { TaskAddForm, TaskList } from "@/components/planner/TaskList";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useI18n } from "@/lib/i18n";
import { taskCompletion } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";

export const Route = createFileRoute("/app/tasks")({
  head: () => ({
    meta: [
      { title: "Tasks — MINIMA" },
      {
        name: "description",
        content: "Add, prioritise, date and complete tasks in the MINIMA demo planner.",
      },
      { property: "og:title", content: "Tasks — MINIMA" },
      {
        property: "og:description",
        content: "Add, prioritise, date and complete tasks in the MINIMA demo planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TasksPage,
});

function TasksPage() {
  const { t } = useI18n();
  const { state } = usePlanner();
  const [filter, setFilter] = useState("all");
  const c = taskCompletion(state.tasks);
  const tasks = state.tasks.filter((x) =>
    filter === "active" ? !x.done : filter === "done" ? x.done : true,
  );
  return (
    <>
      <PageHeader title={t("tasks.title")} sub={t("tasks.sub")} />
      <Panel>
        <p className="text-sm text-muted-foreground">
          {t("tasks.progress", { done: c.done, total: c.total })}
        </p>
        <Progress
          value={c.percent}
          className="mt-2 h-1.5"
          aria-label={t("tasks.progress", { done: c.done, total: c.total })}
        />
        <div className="mt-6">
          <TaskAddForm />
        </div>
        <Tabs value={filter} onValueChange={setFilter} className="mt-6">
          <TabsList>
            <TabsTrigger value="all">{t("tasks.all")}</TabsTrigger>
            <TabsTrigger value="active">{t("tasks.active")}</TabsTrigger>
            <TabsTrigger value="done">{t("tasks.done")}</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="mt-4">
          <TaskList tasks={tasks} />
        </div>
      </Panel>
    </>
  );
}
