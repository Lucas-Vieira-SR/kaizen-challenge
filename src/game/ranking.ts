import type { RankingEntry } from "./types";

export const MAX_RANKING_ENTRIES = 10;

export function sortRankingByScore(ranking: RankingEntry[]): RankingEntry[] {
  return [...ranking].sort((a, b) => b.score - a.score);
}

export function updateRanking(
  ranking: RankingEntry[],
  newEntry: RankingEntry,
): RankingEntry[] {
  const existingEntry = ranking.find(
    (entry) => entry.playerName.toLowerCase() === newEntry.playerName.toLowerCase(),
  );

  if (existingEntry && existingEntry.score >= newEntry.score) {
    return sortRankingByScore(ranking).slice(0, MAX_RANKING_ENTRIES);
  }

  const rankingWithoutSamePlayer = ranking.filter(
    (entry) => entry.playerName.toLowerCase() !== newEntry.playerName.toLowerCase(),
  );

  return sortRankingByScore([...rankingWithoutSamePlayer, newEntry]).slice(
    0,
    MAX_RANKING_ENTRIES,
  );
}