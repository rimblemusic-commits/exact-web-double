import { describe, expect, it } from "vitest";
import { partnerOffers } from "@/config/offers";
import { sumSelectedOffers } from "./calculator";

describe("offer calculator", () => {
  it("shows 19 000 ₽ for Альфа alone", () => {
    expect(sumSelectedOffers(partnerOffers, new Set(["alfa"]))).toBe(19000);
  });
  it("shows 29 000 ₽ for Альфа + Т-Банк", () => {
    expect(sumSelectedOffers(partnerOffers, new Set(["alfa", "tbank"]))).toBe(29000);
  });
  it("shows 103 877 ₽ for all ten offers", () => {
    expect(sumSelectedOffers(partnerOffers, new Set(partnerOffers.map((o) => o.id)))).toBe(103877);
  });
});
