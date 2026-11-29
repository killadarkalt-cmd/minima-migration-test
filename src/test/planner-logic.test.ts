import { describe, expect, it } from "vitest";

import {
  createSeed,
  habitStreak,
  layoutDay,
  parseState,
  plannerReducer,
  serializeState,
  taskCompletion,
  validateEntry,
} from "@/lib/planner-logic";
import { canUse, isGradientAvailable, isThemeAvailable } from "@/lib/plans";

describe("plan tiers", () => {
  it("Starter cannot use CLEAR-only customisation", () => {
    for (const f of ["customGradient", "stickerUpload", "customLayout", "savedThemes"] as const) {
      expect(canUse("starter", f)).toBe(false);
      expect(canUse("clear", f)).toBe(true);
    }
  });

  it("Starter gets a limited set of themes and gradients; CLEAR gets all", () => {
    expect(isThemeAvailable("starter", "forest")).toBe(true);
    expect(isThemeAvailable("starter", "terracotta")).toBe(false);
    expect(isThemeAvailable("clear", "terracotta")).toBe(true);
    expect(isGradientAvailable("starter", "dusk")).toBe(false);
    expect(isGradientAvailable("clear", "dusk")).toBe(true);
  });
});

describe("schedule entries", () => {
  it("rejects an entry that ends before it starts", () => {
    expect(validateEntry({ title: "Lab", date: "2026-01-05", start: "10:00", end: "09:30" })).toBe(
      "endBeforeStart",
    );
  });
  it("requires a title", () => {
    expect(validateEntry({ title: "  ", date: "2026-01-05", start: "09:00", end: "10:00" })).toBe(
      "titleRequired",
    );
  });
  it("accepts a valid entry", () => {
    expect(
      validateEntry({ title: "Lab", date: "2026-01-05", start: "09:00", end: "10:00" }),
    ).toBeNull();
  });
});

describe("tasks and habits", () => {
  it("toggling a task updates completion", () => {
    const seed = createSeed(new Date(2026, 0, 7));
    const before = taskCompletion(seed.tasks).done;
    const next = plannerReducer(seed, { type: "task/toggle", id: "t1" });
    expect(taskCompletion(next.tasks).done).toBe(before + 1);
  });

  it("counts a streak of consecutive days", () => {
    const today = new Date(2026, 0, 10);
    expect(
      habitStreak(
        { id: "h", name: "x", log: ["2026-01-10", "2026-01-09", "2026-01-08", "2026-01-06"] },
        today,
      ),
    ).toBe(3);
  });
});

describe("local persistence", () => {
  it("never saves session-only uploaded stickers", () => {
    const seed = createSeed(new Date(2026, 0, 7));
    const withUpload = plannerReducer(seed, {
      type: "sticker/add",
      sticker: {
        id: "u1",
        stickerId: "custom",
        x: 50,
        y: 50,
        scale: 1,
        rotation: 0,
        customSrc: "blob:abc",
      },
    });
    const restored = parseState(serializeState(withUpload));
    expect(restored?.stickers.some((s) => s.id === "u1")).toBe(false);
    expect(restored?.stickers.length).toBe(seed.stickers.length);
  });
});

describe("day layout", () => {
  it("only splits width for entries that actually overlap", () => {
    const base = { date: "2026-01-05", category: "class" as const, note: "" };
    const placed = layoutDay([
      { ...base, id: "a", title: "A", start: "09:00", end: "10:30" },
      { ...base, id: "b", title: "B", start: "10:00", end: "11:00" },
      { ...base, id: "c", title: "C", start: "14:00", end: "16:00" },
    ]);
    expect(placed.find((p) => p.entry.id === "a")?.lanes).toBe(2);
    expect(placed.find((p) => p.entry.id === "c")?.lanes).toBe(1);
  });
});
