import { describe, expect, it } from "vitest";
import { PRODUCTS, getProduct } from "../lib/catalog-products";

describe("approved informational catalogue", () => {
  it.each([["starter", 0], ["clear", 4900], ["plus", 9900], ["pro", 19900], ["max", 29900]] as const)("sets %s monthly minor units to %i", (id, price) => {
    expect(getProduct(id).prices.monthly).toBe(price);
  });
  it("contains exactly five tiers", () => expect(PRODUCTS).toHaveLength(5));
  it("does not offer annual plans or purchases", () => {
    for (const product of PRODUCTS) {
      expect(product.prices.yearly).toBeNull();
      expect(product.canPurchase).toBe(false);
    }
  });
  it("keeps CLEAR a preview", () => expect(getProduct("clear").status).toBe("preview"));
  it.each(["plus", "pro", "max"])("keeps %s coming soon without invented features", (id) => {
    expect(getProduct(id).status).toBe("comingSoon");
    expect(getProduct(id).features).toEqual([]);
  });
});
