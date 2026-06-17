import {
  MAX_UPGRADE_PURCHASES,
  UPGRADE_COST_MULTIPLIER,
  UPGRADES,
} from "./upgrades";
import type { GameState, UpgradeId } from "./types";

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

  return {
    ...state,
    kaizenPoints: state.kaizenPoints - currentCost,
    upgrades: {
      ...state.upgrades,
      [upgradeId]: currentPurchases + 1,
    },
  };
}