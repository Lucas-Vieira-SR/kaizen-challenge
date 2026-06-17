import { UPGRADE_COST_MULTIPLIER, UPGRADES } from "./upgrades";
import type { UpgradeId } from "./types";

export function calculateUpgradeCost(upgradeId: UpgradeId, purchaseCount: number): number {
  const upgrade = UPGRADES[upgradeId];
  const rawCost = upgrade.baseCost * UPGRADE_COST_MULTIPLIER ** purchaseCount;

  return Math.ceil(rawCost);
}