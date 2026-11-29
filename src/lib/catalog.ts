import {
  BookOpen,
  Check,
  Cloud,
  Coffee,
  Flower2,
  Heart,
  Leaf,
  Moon,
  PencilLine,
  Sparkles,
  Star,
  Sun,
  type LucideIcon,
} from "lucide-react";

import type { DictKey } from "./dictionary";
import type { Category, Priority } from "./planner-types";

export const THEMES: { id: string; label: DictKey }[] = [
  { id: "forest", label: "theme.forest" },
  { id: "sand", label: "theme.sand" },
  { id: "ink", label: "theme.ink" },
  { id: "sage", label: "theme.sage" },
  { id: "terracotta", label: "theme.terracotta" },
  { id: "ocean", label: "theme.ocean" },
  { id: "rose", label: "theme.rose" },
];

export const GRADIENTS: { id: string; label: DictKey }[] = [
  { id: "linen", label: "grad.linen" },
  { id: "meadow", label: "grad.meadow" },
  { id: "dawn", label: "grad.dawn" },
  { id: "mist", label: "grad.mist" },
  { id: "dusk", label: "grad.dusk" },
];

export const CATEGORIES: { id: Category; label: DictKey; className: string }[] = [
  { id: "class", label: "cat.class", className: "bg-cat-class" },
  { id: "study", label: "cat.study", className: "bg-cat-study" },
  { id: "personal", label: "cat.personal", className: "bg-cat-personal" },
  { id: "work", label: "cat.work", className: "bg-cat-work" },
  { id: "health", label: "cat.health", className: "bg-cat-health" },
];

export const categoryClass = (c: Category) =>
  CATEGORIES.find((x) => x.id === c)?.className ?? "bg-cat-class";

export const PRIORITIES: { id: Priority; label: DictKey; className: string }[] = [
  { id: "high", label: "prio.high", className: "bg-cat-personal text-foreground" },
  { id: "medium", label: "prio.medium", className: "bg-cat-work text-foreground" },
  { id: "low", label: "prio.low", className: "bg-muted text-muted-foreground" },
];

export type StickerTone = "leaf" | "sun" | "clay" | "sky" | "blush" | "ink";

export const TONE_CLASS: Record<StickerTone, string> = {
  leaf: "bg-sticker-leaf text-foreground",
  sun: "bg-sticker-sun text-foreground",
  clay: "bg-sticker-clay text-foreground",
  sky: "bg-sticker-sky text-foreground",
  blush: "bg-sticker-blush text-foreground",
  ink: "bg-sticker-ink text-primary-foreground",
};

export interface StickerDef {
  id: string;
  label: DictKey;
  tone: StickerTone;
  icon?: LucideIcon;
}

export const STICKERS: StickerDef[] = [
  { id: "leaf", label: "sticker.leaf", tone: "leaf", icon: Leaf },
  { id: "sun", label: "sticker.sun", tone: "sun", icon: Sun },
  { id: "star", label: "sticker.star", tone: "sun", icon: Star },
  { id: "coffee", label: "sticker.coffee", tone: "clay", icon: Coffee },
  { id: "book", label: "sticker.book", tone: "sky", icon: BookOpen },
  { id: "heart", label: "sticker.heart", tone: "blush", icon: Heart },
  { id: "moon", label: "sticker.moon", tone: "ink", icon: Moon },
  { id: "check", label: "sticker.check", tone: "leaf", icon: Check },
  { id: "sparkles", label: "sticker.sparkles", tone: "sun", icon: Sparkles },
  { id: "pencil", label: "sticker.pencil", tone: "clay", icon: PencilLine },
  { id: "cloud", label: "sticker.cloud", tone: "sky", icon: Cloud },
  { id: "flower", label: "sticker.flower", tone: "blush", icon: Flower2 },
  { id: "text-focus", label: "sticker.text-focus", tone: "ink" },
  { id: "text-yougotthis", label: "sticker.text-yougotthis", tone: "sun" },
  { id: "text-exam", label: "sticker.text-exam", tone: "clay" },
  { id: "text-rest", label: "sticker.text-rest", tone: "sky" },
  { id: "text-goodluck", label: "sticker.text-goodluck", tone: "leaf" },
];

export const findSticker = (id: string) => STICKERS.find((s) => s.id === id);
