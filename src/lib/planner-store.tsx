import { Loader2 } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

import { useI18n } from "./i18n";
import { plannerReducer, type PlannerAction } from "./planner-logic";
import {
  chooseInitialPlanner,
  createEmptyPlanner,
  markLocalDemoImported,
  parseCloudDocument,
  readLocalDemo,
  toCloudDocument,
} from "./planner-sync";
import type { PlannerState } from "./planner-types";

interface PlannerContextValue {
  state: PlannerState;
  dispatch: Dispatch<PlannerAction>;
}

/** saved: cloud matches screen · pending/saving: change on its way · error: save failed · conflict: changed on another device */
export type SyncStatus = "saved" | "pending" | "saving" | "error" | "conflict";

interface SyncContextValue {
  status: SyncStatus;
  importedFromBrowser: boolean;
  retry: () => void;
  /** Save any pending change now; resolves true when the cloud is up to date. */
  flush: () => Promise<boolean>;
  resolveConflict: (choice: "load" | "keep") => void;
}

const PlannerContext = createContext<PlannerContextValue | null>(null);
const SyncContext = createContext<SyncContextValue | null>(null);

const SAVE_DELAY_MS = 800;
type Phase = "loading" | "error" | "invalid" | "ready";
type Row = { data: Json; updated_at: string };

/**
 * The signed-in user's planner: one private cloud document per account (row-level security
 * limits every read and write to the owner). Edits apply instantly on screen and are saved
 * shortly after; a revision check stops a stale device from silently overwriting newer changes.
 */
export function PlannerProvider({ userId, children }: { userId: string; children: ReactNode }) {
  const { t } = useI18n();
  const [phase, setPhase] = useState<Phase>("loading");
  const [state, rawDispatch] = useReducer(plannerReducer, undefined, createEmptyPlanner);
  const [status, setStatus] = useState<SyncStatus>("saved");
  const [importedFromBrowser, setImported] = useState(false);

  const stateRef = useRef(state);
  const revision = useRef<string | null>(null);
  const dirty = useRef(false);
  const conflict = useRef(false);
  const inFlight = useRef<Promise<boolean> | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadId = useRef(0);

  const applyRow = useCallback((row: Row): boolean => {
    const parsed = parseCloudDocument(row.data);
    if (!parsed) return false;
    revision.current = row.updated_at;
    dirty.current = false;
    conflict.current = false;
    stateRef.current = parsed;
    rawDispatch({ type: "reset", state: parsed });
    setStatus("saved");
    return true;
  }, []);

  const fetchRow = useCallback(
    () =>
      supabase.from("planner_data").select("data, updated_at").eq("user_id", userId).maybeSingle(),
    [userId],
  );

  const load = useCallback(async () => {
    const id = ++loadId.current;
    setPhase("loading");
    const first = await fetchRow();
    if (id !== loadId.current) return;
    if (first.error) return setPhase("error");

    let row: Row | null = first.data;
    if (!row) {
      // No cloud planner yet: create it from this browser's demo data (once) or empty.
      const local = readLocalDemo();
      const choice = chooseInitialPlanner(null, local.raw, local.imported);
      if (choice.source === "invalid") return setPhase("invalid");
      const created = await supabase
        .from("planner_data")
        .upsert(
          { user_id: userId, data: toCloudDocument(choice.state) as Json, schema_version: 1 },
          { onConflict: "user_id", ignoreDuplicates: true },
        )
        .select("data, updated_at");
      if (id !== loadId.current) return;
      if (created.error) return setPhase("error");
      if (created.data.length > 0) {
        row = created.data[0] ?? null;
        if (choice.source === "local") {
          markLocalDemoImported();
          setImported(true);
        }
      } else {
        // Another tab or device created it first: use theirs, never overwrite.
        const again = await fetchRow();
        if (id !== loadId.current) return;
        if (again.error || !again.data) return setPhase("error");
        row = again.data;
      }
    }
    if (!row || !applyRow(row)) return setPhase("invalid");
    setPhase("ready");
  }, [applyRow, fetchRow, userId]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = useCallback(
    async (force = false): Promise<boolean> => {
      if (inFlight.current) await inFlight.current;
      if (!dirty.current) return true;
      if (conflict.current && !force) return false;
      const snapshot = stateRef.current;
      dirty.current = false;
      setStatus("saving");
      const run = (async () => {
        let query = supabase
          .from("planner_data")
          .update({ data: toCloudDocument(snapshot) as Json, schema_version: 1 })
          .eq("user_id", userId);
        if (!force && revision.current) query = query.eq("updated_at", revision.current);
        const { data, error } = await query.select("updated_at");
        if (error) {
          dirty.current = true;
          setStatus("error");
          return false;
        }
        const saved = data[0];
        if (!saved) {
          // Revision moved on: another device saved first.
          dirty.current = true;
          conflict.current = true;
          setStatus("conflict");
          return false;
        }
        revision.current = saved.updated_at;
        conflict.current = false;
        setStatus(dirty.current ? "pending" : "saved");
        return true;
      })();
      inFlight.current = run;
      try {
        return await run;
      } finally {
        inFlight.current = null;
      }
    },
    [userId],
  );

  // Debounced save after every local edit.
  useEffect(() => {
    stateRef.current = state;
    if (phase !== "ready" || !dirty.current || conflict.current) return;
    setStatus((s) => (s === "saving" ? s : "pending"));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      timer.current = null;
      void save().then((ok) => {
        if (ok && dirty.current) setStatus("pending");
      });
    }, SAVE_DELAY_MS);
  }, [state, phase, save]);

  // Keep re-saving while edits keep arriving during a save.
  useEffect(() => {
    if (
      status === "pending" &&
      !timer.current &&
      !inFlight.current &&
      dirty.current &&
      phase === "ready"
    ) {
      timer.current = setTimeout(() => {
        timer.current = null;
        void save();
      }, SAVE_DELAY_MS);
    }
  }, [status, phase, save]);

  const flush = useCallback(async () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    return save();
  }, [save]);

  // Save when the tab is hidden; pick up other devices' changes when it comes back.
  useEffect(() => {
    if (phase !== "ready") return;
    const onVisibility = async () => {
      if (document.visibilityState === "hidden") {
        void flush();
        return;
      }
      if (dirty.current || inFlight.current || conflict.current) return;
      const { data } = await fetchRow();
      if (data && data.updated_at !== revision.current && !dirty.current) applyRow(data);
    };
    const onOnline = () => {
      if (dirty.current && !conflict.current) void flush();
    };
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty.current || inFlight.current) e.preventDefault();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("online", onOnline);
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [phase, flush, fetchRow, applyRow]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const dispatch = useCallback<Dispatch<PlannerAction>>((action) => {
    dirty.current = true;
    rawDispatch(action);
  }, []);

  const resolveConflict = useCallback(
    (choice: "load" | "keep") => {
      if (choice === "load") {
        void load();
      } else {
        dirty.current = true;
        void save(true);
      }
    },
    [load, save],
  );

  const plannerValue = useMemo(() => ({ state, dispatch }), [state, dispatch]);
  const syncValue = useMemo<SyncContextValue>(
    () => ({ status, importedFromBrowser, retry: () => void flush(), flush, resolveConflict }),
    [status, importedFromBrowser, flush, resolveConflict],
  );

  if (phase !== "ready") {
    return (
      <div className="grid min-h-screen place-items-center bg-background px-6">
        {phase === "loading" ? (
          <p role="status" className="flex items-center gap-3 text-muted-foreground">
            <Loader2
              className="size-5 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
            {t("sync.loading")}
          </p>
        ) : (
          <div role="alert" className="card-paper max-w-sm space-y-4 p-6 text-center">
            <p className="font-display text-2xl">{t("sync.loadErrorTitle")}</p>
            <p className="text-sm text-muted-foreground">
              {t(phase === "invalid" ? "sync.invalid" : "sync.loadError")}
            </p>
            <Button onClick={() => void load()} className="w-full">
              {t("sync.retry")}
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <SyncContext.Provider value={syncValue}>
      <PlannerContext.Provider value={plannerValue}>{children}</PlannerContext.Provider>
    </SyncContext.Provider>
  );
}

export function usePlanner(): PlannerContextValue {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error("usePlanner must be used inside PlannerProvider");
  return ctx;
}

export function usePlannerSync(): SyncContextValue {
  const ctx = useContext(SyncContext);
  if (!ctx) throw new Error("usePlannerSync must be used inside PlannerProvider");
  return ctx;
}
