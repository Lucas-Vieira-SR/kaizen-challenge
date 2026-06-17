import { describe, expect, it } from "vitest";
import { buyUpgrade, calculateUpgradeCost, canBuyUpgrade } from "../game/engine";
import { createInitialGameState } from "../game/state";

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

describe("canBuyUpgrade", () => {
  it("should return false when the player does not have enough points", () => {
    const state = createInitialGameState();

    expect(canBuyUpgrade(state, "fiveS")).toBe(false);
  });

  it("should return true when the player has enough points", () => {
    const state = {
      ...createInitialGameState(),
      kaizenPoints: 50,
    };

    expect(canBuyUpgrade(state, "fiveS")).toBe(true);
  });

  it("should return false when the upgrade reached the purchase limit", () => {
    const state = {
      ...createInitialGameState(),
      kaizenPoints: 999999,
      upgrades: {
        ...createInitialGameState().upgrades,
        fiveS: 5,
      },
    };

    expect(canBuyUpgrade(state, "fiveS")).toBe(false);
  });
});

describe("buyUpgrade", () => {
  it("should discount the upgrade cost and increase purchase count", () => {
    const state = {
      ...createInitialGameState(),
      kaizenPoints: 50,
    };

    const nextState = buyUpgrade(state, "fiveS");

    expect(nextState.kaizenPoints).toBe(0);
    expect(nextState.upgrades.fiveS).toBe(1);
  });

  it("should not change state when the player cannot buy the upgrade", () => {
    const state = createInitialGameState();

    const nextState = buyUpgrade(state, "fiveS");

    expect(nextState).toBe(state);
  });

  it("should use the scaled cost after previous purchases", () => {
    const state = {
      ...createInitialGameState(),
      kaizenPoints: 75,
      upgrades: {
        ...createInitialGameState().upgrades,
        fiveS: 1,
      },
    };

    const nextState = buyUpgrade(state, "fiveS");

    expect(nextState.kaizenPoints).toBe(0);
    expect(nextState.upgrades.fiveS).toBe(2);
  });
});