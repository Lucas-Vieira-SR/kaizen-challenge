import {
  MAX_UPGRADE_PURCHASES,
  UPGRADE_COST_MULTIPLIER,
  UPGRADES,
} from "./upgrades";
import type { GameState, UpgradeId } from "./types";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function applyUpgradeEffect(state: GameState, upgradeId: UpgradeId): GameState {
  switch (upgradeId) {
    case "fiveS":
      return {
        ...state,
        defectRate: clamp(state.defectRate - 0.05, 0, 1),
        productionPerSecond: state.productionPerSecond * 1.1,
      };

    case "kanban":
      return {
        ...state,
        productionPerSecond: state.productionPerSecond * 1.2,
      };

    case "pokaYoke":
      return {
        ...state,
        defectRate: clamp(state.defectRate - 0.15, 0, 1),
      };

    case "tpm":
      return {
        ...state,
        oee: clamp(state.oee + 0.15, 0, 1),
        defectRate: clamp(state.defectRate - 0.1, 0, 1),
      };

    case "andon":
      return {
        ...state,
        autoRecoveryUnlocked: true,
      };

    case "heijunka":
      return {
        ...state,
        oee: clamp(state.oee + 0.25, 0, 1),
      };
  }
}

export function calculateUpgradeCost(upgradeId: UpgradeId, purchaseCount: number): number {
  const upgrade = UPGRADES[upgradeId];
  const rawCost = upgrade.baseCost * UPGRADE_COST_MULTIPLIER ** purchaseCount;

  return Math.ceil(rawCost);
}

export function canBuyUpgrade(state: GameState, upgradeId: UpgradeId): boolean {
  const currentPurchases = state.upgrades[upgradeId];

  if (currentPurchases >= MAX_UPGRADE_PURCHASES) {
    return false;
  }

  const currentCost = calculateUpgradeCost(upgradeId, currentPurchases);

  return state.kaizenPoints >= currentCost;
}

export function buyUpgrade(state: GameState, upgradeId: UpgradeId): GameState {
  if(!canBuyUpgrade(state, upgradeId)) {
    return state;
  }

  const currentPurchases = state.upgrades[upgradeId];
  const currentCost = calculateUpgradeCost(upgradeId, currentPurchases);

  const purchasedState: GameState = {
  ...state,
  kaizenPoints: state.kaizenPoints - currentCost,
  upgrades: {
    ...state.upgrades,
    [upgradeId]: currentPurchases + 1,
  },
};

return applyUpgradeEffect(purchasedState, upgradeId);
}

const TICK_DURATION_MS = 1000;

export function advanceGameByDelta(state: GameState, deltaMs: number): GameState {
  const totalElapsedMs = state.elapsedMsBuffer + deltaMs;
  const completedTicks = Math.floor(totalElapsedMs / TICK_DURATION_MS);
  const nextElapsedMsBuffer = totalElapsedMs % TICK_DURATION_MS;

  if (completedTicks === 0) {
    return {
      ...state,
      elapsedMsBuffer: nextElapsedMsBuffer,
    };
  }

  const producedPieces = completedTicks * state.productionPerSecond;
  const defectivePieces = producedPieces * state.defectRate;
  const goodPieces = producedPieces - defectivePieces;

  return {
    ...state,
    kaizenPoints: state.kaizenPoints + goodPieces,
    totalProduced: state.totalProduced + producedPieces,
    totalDefects: state.totalDefects + defectivePieces,
    elapsedMsBuffer: nextElapsedMsBuffer,
  };
}