import { defaultPersonalization, parseState, serializeState, STORAGE_KEY } from "./planner-logic";
import type { PlannerState } from "./planner-types";

/** Set once this browser's demo planner has been copied into an account, so it is never imported twice. */
export const IMPORT_FLAG_KEY = "minima-planner-imported";

/** A fresh account planner: no sample data, default looks, Starter plan. */
export function createEmptyPlanner(): PlannerState {
  return {
    version: 1,
    entries: [],
    tasks: [],
    notes: [],
    habits: [],
    weekNotes: {},
    stickers: [],
    personalization: defaultPersonalization(),
    plan: "starter",
  };
}

/** Plain JSON copy for the cloud document (session-only uploads stripped). */
export function toCloudDocument(state: PlannerState): Record<string, unknown> {
  return JSON.parse(serializeState(state)) as Record<string, unknown>;
}

/** Validate a cloud document; returns null when it isn't a planner we understand (never overwrite it then). */
export function parseCloudDocument(doc: unknown): PlannerState | null {
  if (doc === null || typeof doc !== "object" || Array.isArray(doc)) return null;
  return parseState(JSON.stringify(doc));
}

export type InitialChoice =
  | { source: "cloud"; state: PlannerState }
  | { source: "invalid" }
  | { source: "local"; state: PlannerState }
  | { source: "empty"; state: PlannerState };

/**
 * Decide what a signed-in user's planner starts from.
 * - An existing cloud planner always wins and is never replaced.
 * - With no cloud planner, this browser's demo data is imported once (if valid and not imported before).
 * - Otherwise the account starts empty.
 */
export function chooseInitialPlanner(
  cloudDoc: unknown | null,
  localRaw: string | null,
  alreadyImported: boolean,
): InitialChoice {
  if (cloudDoc !== null && cloudDoc !== undefined) {
    const state = parseCloudDocument(cloudDoc);
    return state ? { source: "cloud", state } : { source: "invalid" };
  }
  if (!alreadyImported) {
    const local = parseState(localRaw);
    if (local) return { source: "local", state: local };
  }
  return { source: "empty", state: createEmptyPlanner() };
}

export function readLocalDemo(): { raw: string | null; imported: boolean } {
  try {
    return {
      raw: window.localStorage.getItem(STORAGE_KEY),
      imported: window.localStorage.getItem(IMPORT_FLAG_KEY) !== null,
    };
  } catch {
    return { raw: null, imported: true };
  }
}

/** Remember the import; the demo copy itself stays in this browser untouched as a backup. */
export function markLocalDemoImported() {
  try {
    window.localStorage.setItem(IMPORT_FLAG_KEY, new Date().toISOString());
  } catch {
    // Storage disabled: worst case the (identical) demo data is offered again to a planner-less account.
  }
}

/** Only allow redirects back into the planner on this site. */
export function safeRedirect(target: unknown): string {
  if (typeof target !== "string") return "/app";
  if (!target.startsWith("/app") || target.startsWith("//") || target.includes("\\")) return "/app";
  const rest = target.slice(4);
  if (rest !== "" && !rest.startsWith("/") && !rest.startsWith("?") && !rest.startsWith("#"))
    return "/app";
  return target;
}
