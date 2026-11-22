import { createFileRoute, Outlet } from "@tanstack/react-router";

import { AppShell } from "@/components/app/AppShell";
import { PlannerProvider } from "@/lib/planner-store";

// Client-only: the demo planner reads its data from this browser's local storage.
export const Route = createFileRoute("/app")({
  ssr: false,
  head: () => ({
    meta: [{ name: "robots", content: "noindex" }],
  }),
  component: AppLayout,
});

function AppLayout() {
  return (
    <PlannerProvider>
      <AppShell>
        <Outlet />
      </AppShell>
    </PlannerProvider>
  );
}
