import { describe, expect, it } from "vitest";
import { PRODUCTS, checkoutSelection, getProduct } from "../lib/catalog-products";

describe("approved informational catalogue", () => {
  it.each([
    ["starter", 0],
    ["clear", 4900],
    ["plus", 9900],
    ["pro", 19900],
    ["max", 29900],
  ] as const)("sets %s monthly minor units to %i", (id, price) => {
    expect(getProduct(id).prices.monthly).toBe(price);
  });
  it("contains exactly five tiers", () => expect(PRODUCTS).toHaveLength(5));
  it.each([
    ["clear", 49000],
    ["plus", 99000],
    ["pro", 199000],
    ["max", 250000],
  ] as const)("sets %s annual minor units to %i", (id, price) => {
    expect(getProduct(id).prices.yearly).toBe(price);
  });
  it("uses MAX regular annual reference without an invented deadline", () => {
    expect(getProduct("max").regularYearlyPrice).toBe(358800);
  });
  it("never enables purchases", () => {
    for (const product of PRODUCTS) {
      expect(product.canPurchase).toBe(false);
    }
  });
  it("preserves selected plan and annual cycle in public preview", () => {
    expect(checkoutSelection({ plan: "max", cycle: "yearly" })).toEqual({
      plan: "max",
      cycle: "yearly",
    });
  });
  it("defaults invalid preview selection safely", () => {
    expect(checkoutSelection({ plan: "invalid", cycle: "invalid" })).toEqual({
      plan: "clear",
      cycle: "monthly",
    });
  });
  it("keeps Starter free with no annual subscription", () =>
    expect(getProduct("starter").prices.yearly).toBeNull());
  it("keeps CLEAR a preview", () => expect(getProduct("clear").status).toBe("preview"));
  it.each(["plus", "pro", "max"])("keeps %s coming soon without invented features", (id) => {
    expect(getProduct(id).status).toBe("comingSoon");
    expect(getProduct(id).features).toEqual([]);
  });
});
