import { describe, expect, it } from "vitest";
import { calculatePotential, clientsForGoal } from "./calculator";

 describe("calculator rules", () => {
  it("calculates 300 000 ₽ for 5 clients at 60 000 ₽ each", () => {
    expect(calculatePotential(5, 60000)).toBe(300000);
  });

  it("rounds the required client count up", () => {
    expect(clientsForGoal(100000, 60000)).toBe(2);
  });

  it("does not invent a client count when the reward is zero", () => {
    expect(clientsForGoal(300000, 0)).toBeNull();
  });
});
