import { describe, expect, it } from "vitest";
import { advanceGameByDelta } from "../game/engine";
import { createInitialGameState } from "../game/state";

describe("advanceGameByDelta", () => {
  it("should not produce pieces before completing one second", () => {
    const state = createInitialGameState();

    const nextState = advanceGameByDelta(state, 500);

    expect(nextState.totalProduced).toBe(0);
    expect(nextState.kaizenPoints).toBe(0);
    expect(nextState.elapsedMsBuffer).toBe(500);
  });

  it("should produce one tick after one second", () => {
    const state = createInitialGameState();

    const nextState = advanceGameByDelta(state, 1000);

    expect(nextState.totalProduced).toBe(1);
    expect(nextState.totalDefects).toBeCloseTo(0.3);
    expect(nextState.kaizenPoints).toBeCloseTo(0.7);
    expect(nextState.elapsedMsBuffer).toBe(0);
  });

  it("should accumulate partial elapsed time until it completes a tick", () => {
    const state = createInitialGameState();

    const firstState = advanceGameByDelta(state, 400);
    const secondState = advanceGameByDelta(firstState, 600);

    expect(secondState.totalProduced).toBe(1);
    expect(secondState.kaizenPoints).toBeCloseTo(0.7);
    expect(secondState.elapsedMsBuffer).toBe(0);
  });

  it("should advance many ticks when receiving a large delta", () => {
    const state = createInitialGameState();

    const fiveMinutesInMs = 5 * 60 * 1000;
    const nextState = advanceGameByDelta(state, fiveMinutesInMs);

    expect(nextState.totalProduced).toBe(300);
    expect(nextState.totalDefects).toBeCloseTo(90);
    expect(nextState.kaizenPoints).toBeCloseTo(210);
    expect(nextState.elapsedMsBuffer).toBe(0);
  });
});