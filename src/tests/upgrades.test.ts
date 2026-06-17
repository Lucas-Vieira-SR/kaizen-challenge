import { describe, expect, it } from "vitest";
import { calculateUpgradeCost } from "../game/engine";

describe("calculateUpgradeCost", () => {
  it("should calculate the base cost when the upgrade has no purchases", () => {
    expect(calculateUpgradeCost("fiveS", 0)).toBe(50);
    expect(calculateUpgradeCost("kanban", 0)).toBe(200);
    expect(calculateUpgradeCost("pokaYoke", 0)).toBe(500);
  });

  it("should increase the cost using geometric scaling", () => {
    expect(calculateUpgradeCost("fiveS", 1)).toBe(75);
    expect(calculateUpgradeCost("fiveS", 2)).toBe(113);
    expect(calculateUpgradeCost("kanban", 2)).toBe(450);
  });
});