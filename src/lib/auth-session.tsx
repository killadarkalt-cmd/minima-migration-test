import type { Session } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { supabase } from "@/integrations/supabase/client";

interface AuthSessionValue {
  /** false until the browser session has been read (always false during SSR). */
  ready: boolean;
  session: Session | null;
  /** true after the single auth listener observes PASSWORD_RECOVERY. */
  recovery: boolean;
}

const AuthSessionContext = createContext<AuthSessionValue>({
  ready: false,
  session: null,
  recovery: false,
});

/** The app's single auth listener: keeps the session for header/auth pages and re-runs route gates on identity changes. */
export function AuthSessionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [value, setValue] = useState<AuthSessionValue>({
    ready: false,
    session: null,
    recovery: false,
  });

  useEffect(() => {
    let active = true;
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      setValue((current) => ({
        ready: true,
        session,
        recovery:
          event === "PASSWORD_RECOVERY"
            ? true
            : event === "SIGNED_OUT"
              ? false
              : current.recovery,
      }));
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      void router.invalidate(); // signed-out users on /app are redirected by its gate
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
    });
    void supabase.auth.getSession().then(({ data: d }) => {
      if (active)
        setValue((current) => ({ ready: true, session: d.session, recovery: current.recovery }));
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [router, queryClient]);

  return <AuthSessionContext.Provider value={value}>{children}</AuthSessionContext.Provider>;
}

export function useAuthSession(): AuthSessionValue {
  return useContext(AuthSessionContext);
}
