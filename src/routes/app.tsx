import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { AppShell } from "@/components/app/AppShell";
import { supabase } from "@/integrations/supabase/client";
import { PlannerProvider } from "@/lib/planner-store";

// Client-only: the session lives in browser storage, so the gate runs in the browser.
// The gate only hides the UI; row-level security protects the planner data itself.
export const Route = createFileRoute("/app")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    if (!user) throw redirect({ to: "/sign-in", search: { redirect: location.href } });
    return { user: { id: user.id, email: user.email ?? "" } };
  },
  head: () => ({
    meta: [{ name: "robots", content: "noindex" }],
  }),
  component: AppLayout,
});

function AppLayout() {
  const { user } = Route.useRouteContext();
  return (
    <PlannerProvider key={user.id} userId={user.id}>
      <AppShell email={user.email}>
        <Outlet />
      </AppShell>
    </PlannerProvider>
  );
}
