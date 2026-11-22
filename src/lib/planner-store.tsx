import { createContext, useContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";

import { createSeed, parseState, plannerReducer, serializeState, STORAGE_KEY, type PlannerAction } from "./planner-logic";
import type { PlannerState } from "./planner-types";

interface PlannerContextValue {
  state: PlannerState;
  dispatch: Dispatch<PlannerAction>;
}

const PlannerContext = createContext<PlannerContextValue | null>(null);

function loadInitial(): PlannerState {
  if (typeof window === "undefined") return createSeed(new Date());
  return parseState(window.localStorage.getItem(STORAGE_KEY)) ?? createSeed(new Date());
}

/** Local demo state for the planner. Persists to localStorage — no backend is connected. */
export function PlannerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(plannerReducer, undefined, loadInitial);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeState(state));
    } catch {
      // Storage full or disabled: the demo keeps working in memory.
    }
  }, [state]);

  return <PlannerContext.Provider value={{ state, dispatch }}>{children}</PlannerContext.Provider>;
}

export function usePlanner(): PlannerContextValue {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error("usePlanner must be used inside PlannerProvider");
  return ctx;
}
