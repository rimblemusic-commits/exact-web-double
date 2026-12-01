import { describe, expect, it } from "vitest";
import { tiers } from "./pricing";

describe("pricing rules", () => {
  it("keeps the self-study tariff at 20 000 ₽", () => {
    expect(tiers[0]?.price).toBe(20000);
  });

  it("keeps mentoring at 75 000 ₽", () => {
    expect(tiers[1]?.price).toBe(75000);
  });

  it("keeps VIP at 150 000 ₽ with enrolment closed", () => {
    expect(tiers[2]?.price).toBe(150000);
    expect(tiers[2]?.closed).toBe(true);
  });
});
