import { createFileRoute } from "@tanstack/react-router";

import { PageHeader, Panel } from "@/components/app/AppShell";
import { HabitTracker } from "@/components/planner/HabitTracker";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/app/habits")({
  head: () => ({
    meta: [
      { title: "Habits — MINIMA" },
      {
        name: "description",
        content: "Track small daily habits and streaks in the MINIMA demo planner.",
      },
      { property: "og:title", content: "Habits — MINIMA" },
      {
        property: "og:description",
        content: "Track small daily habits and streaks in the MINIMA demo planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HabitsPage,
});

function HabitsPage() {
  const { t } = useI18n();
  return (
    <>
      <PageHeader title={t("habits.title")} sub={t("habits.sub")} />
      <Panel>
        <HabitTracker />
      </Panel>
    </>
  );
}
