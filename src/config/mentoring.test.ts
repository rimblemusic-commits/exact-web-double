import { describe, expect, it } from "vitest";
import { mentoringDetails } from "./mentoring";

describe("mentoring details", () => {
  it("keeps the supplied mentoring guarantee at 100 000 ₽", () => {
    expect(mentoringDetails.guarantee.amount).toBe(100000);
  });

  it("contains four support benefits and the separate fifth guarantee benefit", () => {
    expect(mentoringDetails.benefits).toHaveLength(4);
    expect(mentoringDetails.guarantee.number).toBe("05");
  });
});
