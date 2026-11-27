import type { DictKey } from "./dictionary";

export type BillingCycle = "monthly" | "yearly";

export interface Product {
  id: "starter" | "clear";
  nameKey: DictKey;
  descKey: DictKey;
  longKey: DictKey;
  features: DictKey[];
  /** Price in minor units per cycle. null = not set by the owner yet. Starter is free (0). */
  prices: Record<BillingCycle, number | null>;
  /** Paid digital subscription vs free tier. */
  paid: boolean;
}

export const PRODUCTS: readonly Product[] = [
  {
    id: "starter",
    nameKey: "plan.starter.name",
    descKey: "plan.starter.desc",
    longKey: "cat.starter.long",
    features: ["feat.core", "feat.views", "feat.tasks", "feat.notes", "feat.habits", "feat.print", "feat.themes", "feat.stickers"],
    prices: { monthly: 0, yearly: 0 },
    paid: false,
  },
  {
    id: "clear",
    nameKey: "plan.clear.name",
    descKey: "plan.clear.desc",
    longKey: "cat.clear.long",
    features: ["feat.everythingStarter", "feat.allThemes", "feat.customGradient", "feat.upload", "feat.layouts", "feat.saved"],
    // Owner must set these before Paymob review; never invent them.
    prices: { monthly: 4900, yearly: null },
    paid: true,
  },
];

export function getProduct(id: string | undefined): Product {
  return PRODUCTS.find((p) => p.id === id) ?? (PRODUCTS[1] as Product);
}
