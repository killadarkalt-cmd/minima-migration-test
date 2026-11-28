import type { DictKey } from "./dictionary";

export type BillingCycle = "monthly" | "yearly";
export interface Product {
  id: "starter" | "clear" | "plus" | "pro" | "max";
  nameKey: DictKey;
  descKey: DictKey;
  longKey: DictKey;
  features: DictKey[];
  prices: Record<BillingCycle, number | null>;
  status: "available" | "preview" | "comingSoon";
  canPurchase: false;
  regularYearlyPrice?: number;
}

export const PRODUCTS: readonly Product[] = [
  {
    id: "starter",
    nameKey: "plan.starter.name",
    descKey: "plan.starter.desc",
    longKey: "cat.starter.long",
    features: [
      "feat.core",
      "feat.views",
      "feat.tasks",
      "feat.notes",
      "feat.habits",
      "feat.print",
      "feat.themes",
      "feat.stickers",
    ],
    prices: { monthly: 0, yearly: null },
    status: "available",
    canPurchase: false,
  },
  {
    id: "clear",
    nameKey: "plan.clear.name",
    descKey: "plan.clear.desc",
    longKey: "cat.clear.long",
    features: [
      "feat.everythingStarter",
      "feat.allThemes",
      "feat.customGradient",
      "feat.upload",
      "feat.layouts",
      "feat.saved",
    ],
    prices: { monthly: 4900, yearly: 49000 },
    status: "preview",
    canPurchase: false,
  },
  {
    id: "plus",
    nameKey: "plan.plus.name",
    descKey: "plan.more.soon",
    longKey: "cat.soon.long",
    features: [],
    prices: { monthly: 9900, yearly: 99000 },
    status: "comingSoon",
    canPurchase: false,
  },
  {
    id: "pro",
    nameKey: "plan.pro.name",
    descKey: "plan.more.soon",
    longKey: "cat.soon.long",
    features: [],
    prices: { monthly: 19900, yearly: 199000 },
    status: "comingSoon",
    canPurchase: false,
  },
  {
    id: "max",
    nameKey: "plan.max.name",
    descKey: "plan.more.soon",
    longKey: "cat.soon.long",
    features: [],
    prices: { monthly: 29900, yearly: 250000 },
    status: "comingSoon",
    canPurchase: false,
    regularYearlyPrice: 358800,
  },
];

export function getProduct(id: string | undefined): Product {
  const product = PRODUCTS.find((p) => p.id === id) ?? PRODUCTS.find((p) => p.id === "clear");
  if (!product) throw new Error("Missing CLEAR catalogue entry");
  return product;
}

export function checkoutSelection(search: Record<string, unknown>): {
  plan: Product["id"];
  cycle: BillingCycle;
} {
  return {
    plan: getProduct(typeof search["plan"] === "string" ? search["plan"] : undefined).id,
    cycle: search["cycle"] === "yearly" ? "yearly" : "monthly",
  };
}
