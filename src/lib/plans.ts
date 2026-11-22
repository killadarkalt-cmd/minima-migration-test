import type { PlanTier } from "./planner-types";

/** Features reserved for the MINIMA CLEAR concept tier. */
export type ClearFeature =
  | "allThemes"
  | "allGradients"
  | "customGradient"
  | "stickerUpload"
  | "customLayout"
  | "savedThemes";

export const CLEAR_FEATURES: readonly ClearFeature[] = [
  "allThemes",
  "allGradients",
  "customGradient",
  "stickerUpload",
  "customLayout",
  "savedThemes",
];

export const STARTER_THEME_IDS: readonly string[] = ["forest", "sand", "ink"];
export const STARTER_GRADIENT_IDS: readonly string[] = ["linen", "meadow"];

export function canUse(plan: PlanTier, feature: ClearFeature): boolean {
  if (plan === "clear") return true;
  return !CLEAR_FEATURES.includes(feature);
}

export function isThemeAvailable(plan: PlanTier, themeId: string): boolean {
  return plan === "clear" || STARTER_THEME_IDS.includes(themeId);
}

export function isGradientAvailable(plan: PlanTier, gradientId: string): boolean {
  return plan === "clear" || STARTER_GRADIENT_IDS.includes(gradientId);
}
