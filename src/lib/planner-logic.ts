import { addDays, format, parseISO, startOfWeek, subDays } from "date-fns";

import type {
  Habit,
  Note,
  PlacedSticker,
  Personalization,
  PlannerState,
  ScheduleEntry,
  Task,
  PlanTier,
} from "./planner-types";

export const STORAGE_KEY = "minima-planner-v1";
export const DAY_START_HOUR = 7;
export const DAY_END_HOUR = 22;

export const toISODate = (d: Date) => format(d, "yyyy-MM-dd");
export const weekStart = (d: Date) => startOfWeek(d, { weekStartsOn: 1 });
export const weekKey = (d: Date) => toISODate(weekStart(d));

export function timeToMinutes(time: string): number {
  const [h = "0", m = "0"] = time.split(":");
  return Number(h) * 60 + Number(m);
}

export function newId(prefix: string): string {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}_${rand}`;
}

export type EntryError = "titleRequired" | "endBeforeStart" | "dateRequired";

export function validateEntry(
  entry: Pick<ScheduleEntry, "title" | "date" | "start" | "end">,
): EntryError | null {
  if (!entry.title.trim()) return "titleRequired";
  if (!entry.date) return "dateRequired";
  if (timeToMinutes(entry.end) <= timeToMinutes(entry.start)) return "endBeforeStart";
  return null;
}

export function taskCompletion(tasks: Task[]) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

/** Consecutive completed days ending today (or yesterday, if today isn't logged yet). */
export function habitStreak(habit: Habit, today: Date): number {
  const logged = new Set(habit.log);
  let cursor = logged.has(toISODate(today)) ? today : subDays(today, 1);
  let streak = 0;
  while (logged.has(toISODate(cursor))) {
    streak += 1;
    cursor = subDays(cursor, 1);
  }
  return streak;
}

/** Lay out overlapping entries of one day into side-by-side lanes (lanes counted per overlap cluster). */
export function layoutDay(entries: ScheduleEntry[]) {
  const sorted = [...entries].sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));
  const result: { entry: ScheduleEntry; lane: number; lanes: number }[] = [];
  let cluster: { entry: ScheduleEntry; lane: number }[] = [];
  let laneEnds: number[] = [];
  let clusterEnd = -1;
  const flush = () => {
    const lanes = Math.max(1, laneEnds.length);
    for (const c of cluster) result.push({ ...c, lanes });
    cluster = [];
    laneEnds = [];
  };
  for (const entry of sorted) {
    const start = timeToMinutes(entry.start);
    const end = timeToMinutes(entry.end);
    if (start >= clusterEnd) flush();
    let lane = laneEnds.findIndex((e) => e <= start);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(0);
    }
    laneEnds[lane] = end;
    clusterEnd = Math.max(clusterEnd, end);
    cluster.push({ entry, lane });
  }
  flush();
  return result;
}

export function upcomingDeadlines(tasks: Task[], today: Date, limit = 5) {
  const todayIso = toISODate(today);
  return tasks
    .filter((t) => !t.done && t.due)
    .sort((a, b) => (a.due ?? "").localeCompare(b.due ?? ""))
    .slice(0, limit)
    .map((t) => ({ task: t, overdue: (t.due ?? "") < todayIso }));
}

export const defaultPersonalization = (): Personalization => ({
  themeId: "forest",
  gradientId: null,
  customGradient: null,
  savedThemes: [],
  layout: { showWeekend: true, density: "comfortable" },
});

export function createSeed(today: Date): PlannerState {
  const mon = weekStart(today);
  const d = (offset: number) => toISODate(addDays(mon, offset));
  const t = (offset: number) => toISODate(addDays(today, offset));
  const entries: ScheduleEntry[] = [
    {
      id: "e1",
      title: "Calculus lecture",
      date: d(0),
      start: "09:00",
      end: "10:30",
      category: "class",
      note: "Room B12 — bring problem set 3",
    },
    {
      id: "e2",
      title: "Deep study: chemistry",
      date: d(0),
      start: "14:00",
      end: "16:00",
      category: "study",
      note: "",
    },
    {
      id: "e3",
      title: "Study group",
      date: d(1),
      start: "13:00",
      end: "15:00",
      category: "study",
      note: "Library, 2nd floor",
    },
    {
      id: "e4",
      title: "Chemistry lab",
      date: d(2),
      start: "10:00",
      end: "12:00",
      category: "class",
      note: "",
    },
    {
      id: "e5",
      title: "Café shift",
      date: d(2),
      start: "17:00",
      end: "20:00",
      category: "work",
      note: "",
    },
    {
      id: "e6",
      title: "Yoga",
      date: d(3),
      start: "07:30",
      end: "08:30",
      category: "health",
      note: "",
    },
    {
      id: "e7",
      title: "Literature seminar",
      date: d(3),
      start: "11:00",
      end: "12:30",
      category: "class",
      note: "",
    },
    {
      id: "e8",
      title: "Essay writing",
      date: d(4),
      start: "15:00",
      end: "17:00",
      category: "study",
      note: "Draft intro + outline",
    },
    {
      id: "e9",
      title: "Family lunch",
      date: d(5),
      start: "12:30",
      end: "14:00",
      category: "personal",
      note: "",
    },
    {
      id: "e10",
      title: "Weekly review",
      date: d(6),
      start: "18:00",
      end: "18:45",
      category: "personal",
      note: "Plan next week",
    },
  ];
  const tasks: Task[] = [
    { id: "t1", title: "Finish chemistry lab report", done: false, priority: "high", due: t(2) },
    { id: "t2", title: "Read chapter 4 — Literature", done: false, priority: "medium", due: t(3) },
    { id: "t3", title: "Calculus problem set 3", done: false, priority: "high", due: t(1) },
    { id: "t4", title: "Email academic advisor", done: true, priority: "low", due: t(-1) },
    { id: "t5", title: "Buy printer paper", done: false, priority: "low", due: null },
    { id: "t6", title: "Outline essay argument", done: true, priority: "medium", due: t(4) },
  ];
  const notes: Note[] = [
    {
      id: "n1",
      title: "Exam prep ideas",
      body: "• Flashcards for organic reactions\n• Past papers 2023–2024\n• Ask Sara about the study room booking",
      updatedAt: today.toISOString(),
    },
    {
      id: "n2",
      title: "Weekly reflection",
      body: "What went well: mornings were calm.\nWhat to change: start essays earlier.",
      updatedAt: subDays(today, 2).toISOString(),
    },
  ];
  const past = (n: number[]) => n.map((o) => toISODate(subDays(today, o)));
  const habits: Habit[] = [
    { id: "h1", name: "Drink water", log: past([1, 2, 3, 4]) },
    { id: "h2", name: "Read 20 minutes", log: past([0, 1, 3]) },
    { id: "h3", name: "Sleep before 23:00", log: past([2, 5]) },
  ];
  const stickers: PlacedSticker[] = [
    { id: "s1", stickerId: "leaf", x: 22, y: 30, scale: 1.1, rotation: -8 },
    { id: "s2", stickerId: "text-focus", x: 62, y: 46, scale: 1, rotation: 4 },
    { id: "s3", stickerId: "sun", x: 40, y: 72, scale: 0.9, rotation: 10 },
  ];
  return {
    version: 1,
    entries,
    tasks,
    notes,
    habits,
    weekNotes: { [toISODate(mon)]: "Focus this week: lab report first, then essay outline." },
    stickers,
    personalization: defaultPersonalization(),
    plan: "starter",
  };
}

export type PlannerAction =
  | { type: "entry/save"; entry: ScheduleEntry }
  | { type: "entry/delete"; id: string }
  | { type: "task/save"; task: Task }
  | { type: "task/toggle"; id: string }
  | { type: "task/delete"; id: string }
  | { type: "note/save"; note: Note }
  | { type: "note/delete"; id: string }
  | { type: "weekNote/set"; week: string; text: string }
  | { type: "habit/save"; habit: Habit }
  | { type: "habit/toggle"; id: string; date: string }
  | { type: "habit/delete"; id: string }
  | { type: "sticker/add"; sticker: PlacedSticker }
  | { type: "sticker/update"; id: string; patch: Partial<PlacedSticker> }
  | { type: "sticker/delete"; id: string }
  | { type: "sticker/clear" }
  | { type: "personalize/set"; patch: Partial<Personalization> }
  | { type: "plan/set"; plan: PlanTier }
  | { type: "reset"; state: PlannerState };

function upsert<T extends { id: string }>(list: T[], item: T): T[] {
  return list.some((x) => x.id === item.id)
    ? list.map((x) => (x.id === item.id ? item : x))
    : [...list, item];
}

export function plannerReducer(state: PlannerState, action: PlannerAction): PlannerState {
  switch (action.type) {
    case "entry/save":
      return { ...state, entries: upsert(state.entries, action.entry) };
    case "entry/delete":
      return { ...state, entries: state.entries.filter((e) => e.id !== action.id) };
    case "task/save":
      return { ...state, tasks: upsert(state.tasks, action.task) };
    case "task/toggle":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)),
      };
    case "task/delete":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) };
    case "note/save":
      return { ...state, notes: upsert(state.notes, action.note) };
    case "note/delete":
      return { ...state, notes: state.notes.filter((n) => n.id !== action.id) };
    case "weekNote/set":
      return { ...state, weekNotes: { ...state.weekNotes, [action.week]: action.text } };
    case "habit/save":
      return { ...state, habits: upsert(state.habits, action.habit) };
    case "habit/toggle":
      return {
        ...state,
        habits: state.habits.map((h) =>
          h.id !== action.id
            ? h
            : {
                ...h,
                log: h.log.includes(action.date)
                  ? h.log.filter((x) => x !== action.date)
                  : [...h.log, action.date],
              },
        ),
      };
    case "habit/delete":
      return { ...state, habits: state.habits.filter((h) => h.id !== action.id) };
    case "sticker/add":
      return { ...state, stickers: [...state.stickers, action.sticker] };
    case "sticker/update":
      return {
        ...state,
        stickers: state.stickers.map((s) => (s.id === action.id ? { ...s, ...action.patch } : s)),
      };
    case "sticker/delete":
      return { ...state, stickers: state.stickers.filter((s) => s.id !== action.id) };
    case "sticker/clear":
      return { ...state, stickers: [] };
    case "personalize/set":
      return { ...state, personalization: { ...state.personalization, ...action.patch } };
    case "plan/set":
      return { ...state, plan: action.plan };
    case "reset":
      return action.state;
  }
}

/** Strip anything that must not be persisted (session-only prototype uploads). */
export function serializeState(state: PlannerState): string {
  return JSON.stringify({ ...state, stickers: state.stickers.filter((s) => !s.customSrc) });
}

export function parseState(raw: string | null): PlannerState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<PlannerState>;
    if (
      data.version !== 1 ||
      !Array.isArray(data.entries) ||
      !Array.isArray(data.tasks) ||
      !Array.isArray(data.notes) ||
      !Array.isArray(data.habits) ||
      !Array.isArray(data.stickers) ||
      typeof data.personalization !== "object"
    ) {
      return null;
    }
    return {
      ...(data as PlannerState),
      weekNotes: data.weekNotes ?? {},
      personalization: { ...defaultPersonalization(), ...data.personalization },
      plan: data.plan === "clear" ? "clear" : "starter",
    };
  } catch {
    return null;
  }
}

export const parseDate = (iso: string) => parseISO(iso);
