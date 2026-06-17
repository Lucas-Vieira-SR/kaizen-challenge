export type UpgradeId = "fiveS" | "kanban" | "pokaYoke" | "tpm" | "andon" | "heijunka";

export type UpgradePurchaseMap = Record<UpgradeId, number>;

export type GameState = {
    kaizenPoints: number;
    totalProduced: number;
    totalDefects: number;
    productionPerSecond: number;
    defectRate: number;
    oee: number;
    autoRecoveryUnlocked: boolean;
    upgrades: UpgradePurchaseMap;
    elapsedMsBuffer: number;
};

export type RankingEntry = {
  playerName: string;
  score: number;
  savedAt: string;
};

