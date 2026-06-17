import { describe, expect, it } from "vitest";
import { createInitialGameState } from "../game/state";

describe("createInitialGameState", () => {
  it("should create the factory with the required initial values", () => {
    const state = createInitialGameState();

    expect(state.kaizenPoints).toBe(0);
    expect(state.totalProduced).toBe(0);
    expect(state.totalDefects).toBe(0);
    expect(state.productionPerSecond).toBe(1);
    expect(state.defectRate).toBe(0.3);
    expect(state.oee).toBe(0.4);
    expect(state.autoRecoveryUnlocked).toBe(false);
    expect(state.elapsedMsBuffer).toBe(0);
  });

  it("should start with zero purchases for all upgrades", () => {
    const state = createInitialGameState();

    expect(state.upgrades).toEqual({
      fiveS: 0,
      kanban: 0,
      pokaYoke: 0,
      tpm: 0,
      andon: 0,
      heijunka: 0,
    });
  });
});