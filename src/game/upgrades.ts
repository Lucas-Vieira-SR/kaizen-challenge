import type { UpgradeId } from './types'

export type UpgradeDefinition = {
    id: UpgradeId
    name: string
    baseCost: number
    description: string
};

export const MAX_UPGRADE_PURCHASES = 5;
export const UPGRADE_COST_MULTIPLIER = 1.5;

export const UPGRADES: Record<UpgradeId, UpgradeDefinition> = {
  fiveS: {
    id: "fiveS",
    name: "5S",
    baseCost: 50,
    description: "-5% defeito, +10% velocidade",
  },
  kanban: {
    id: "kanban",
    name: "Kanban",
    baseCost: 200,
    description: "+20% velocidade",
  },
  pokaYoke: {
    id: "pokaYoke",
    name: "Poka-Yoke",
    baseCost: 500,
    description: "-15% defeito",
  },
  tpm: {
    id: "tpm",
    name: "TPM",
    baseCost: 1500,
    description: "+15% OEE, -10% defeito",
  },
  andon: {
    id: "andon",
    name: "Andon",
    baseCost: 4000,
    description: "Desbloqueia auto-recovery em paradas",
  },
  heijunka: {
    id: "heijunka",
    name: "Heijunka",
    baseCost: 10000,
    description: "Nivela produção, +25% OEE",
  },
};