import type { GameState } from './types'

export function createInitialGameState(): GameState {
    return {
    kaizenPoints: 0,
    totalProduced: 0,
    totalDefects: 0,
    productionPerSecond: 1,
    defectRate: 0.3,
    oee: 0.4,
    autoRecoveryUnlocked: false,
    elapsedMsBuffer: 0,
    upgrades: {
      fiveS: 0,
      kanban: 0,
      pokaYoke: 0,
      tpm: 0,
      andon: 0,
      heijunka: 0,
    },
  };
}