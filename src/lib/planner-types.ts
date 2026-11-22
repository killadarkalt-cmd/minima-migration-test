export type Category = "class" | "study" | "personal" | "work" | "health";
export type Priority = "high" | "medium" | "low";
export type PlanTier = "starter" | "clear";
export type PlannerView = "week" | "day" | "month";

export interface ScheduleEntry {
  id: string;
  title: string;
  /** yyyy-MM-dd */
  date: string;
  /** HH:mm */
  start: string;
  /** HH:mm */
  end: string;
  category: Category;
  note: string;
}

export interface Task {
  id: string;
  title: string;
  done: boolean;
  priority: Priority;
  /** yyyy-MM-dd */
  due: string | null;
}

export interface Note {
  id: string;
  title: string;
  body: string;
  updatedAt: string;
}

export interface Habit {
  id: string;
  name: string;
  /** yyyy-MM-dd dates the habit was completed */
  log: string[];
}

export interface PlacedSticker {
  id: string;
  stickerId: string;
  /** percent of board width */
  x: number;
  /** percent of board height */
  y: number;
  scale: number;
  rotation: number;
  /** session-only object URL for prototype uploads; never persisted */
  customSrc?: string;
}

export interface CustomGradient {
  from: string;
  to: string;
}

export interface SavedTheme {
  id: string;
  name: string;
  themeId: string;
  gradientId: string | null;
  customGradient: CustomGradient | null;
}

export interface LayoutPrefs {
  showWeekend: boolean;
  density: "comfortable" | "compact";
}

export interface Personalization {
  themeId: string;
  gradientId: string | null;
  customGradient: CustomGradient | null;
  savedThemes: SavedTheme[];
  layout: LayoutPrefs;
}

export interface PlannerState {
  version: 1;
  entries: ScheduleEntry[];
  tasks: Task[];
  notes: Note[];
  habits: Habit[];
  /** keyed by the week's Monday, yyyy-MM-dd */
  weekNotes: Record<string, string>;
  stickers: PlacedSticker[];
  personalization: Personalization;
  plan: PlanTier;
}
