import type { RankingEntry } from "./types";

const RANKING_STORAGE_KEY = "kaizen-clicker-ranking";

export function saveRankingToStorage(ranking: RankingEntry[]): void {
  localStorage.setItem(RANKING_STORAGE_KEY, JSON.stringify(ranking));
}

export function loadRankingFromStorage(): RankingEntry[] {
  const storedRanking = localStorage.getItem(RANKING_STORAGE_KEY);

  if (!storedRanking) {
    return [];
  }

  const parsedRanking: unknown = JSON.parse(storedRanking);

  if (!Array.isArray(parsedRanking)) {
    return [];
  }

  return parsedRanking.filter(isRankingEntry);
}

function isRankingEntry(value: unknown): value is RankingEntry {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const entry = value as Record<string, unknown>;

  return (
    typeof entry.playerName === "string" &&
    typeof entry.score === "number" &&
    typeof entry.savedAt === "string"
  );
}