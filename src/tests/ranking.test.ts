import { describe, expect, it, beforeEach } from "vitest";
import { sortRankingByScore, updateRanking } from "../game/ranking";
import { loadRankingFromStorage, saveRankingToStorage } from "../game/storage";
import type { RankingEntry } from "../game/types";

beforeEach(() => {
  localStorage.clear();
});

describe("sortRankingByScore", () => {
  it("should sort ranking entries from highest score to lowest score", () => {
    const ranking: RankingEntry[] = [
      {
        playerName: "Lucas",
        score: 100,
        savedAt: "2026-06-16T20:00:00.000Z",
      },
      {
        playerName: "Ana",
        score: 300,
        savedAt: "2026-06-16T20:01:00.000Z",
      },
      {
        playerName: "Bruno",
        score: 200,
        savedAt: "2026-06-16T20:02:00.000Z",
      },
    ];

    const sortedRanking = sortRankingByScore(ranking);

    expect(sortedRanking.map((entry) => entry.playerName)).toEqual([
      "Ana",
      "Bruno",
      "Lucas",
    ]);
  });

  it("should not mutate the original ranking array", () => {
    const ranking: RankingEntry[] = [
      {
        playerName: "Lucas",
        score: 100,
        savedAt: "2026-06-16T20:00:00.000Z",
      },
      {
        playerName: "Ana",
        score: 300,
        savedAt: "2026-06-16T20:01:00.000Z",
      },
    ];

    sortRankingByScore(ranking);

    expect(ranking.map((entry) => entry.playerName)).toEqual(["Lucas", "Ana"]);
  });
});

describe("updateRanking", () => {
  it("should add a new player to the ranking", () => {
    const ranking: RankingEntry[] = [];

    const nextRanking = updateRanking(ranking, {
      playerName: "Lucas",
      score: 100,
      savedAt: "2026-06-16T20:00:00.000Z",
    });

    expect(nextRanking).toHaveLength(1);
    expect(nextRanking[0]).toEqual({
      playerName: "Lucas",
      score: 100,
      savedAt: "2026-06-16T20:00:00.000Z",
    });
  });

  it("should update an existing player only when the new score is higher", () => {
    const ranking: RankingEntry[] = [
      {
        playerName: "Lucas",
        score: 100,
        savedAt: "2026-06-16T20:00:00.000Z",
      },
    ];

    const nextRanking = updateRanking(ranking, {
      playerName: "Lucas",
      score: 300,
      savedAt: "2026-06-16T20:10:00.000Z",
    });

    expect(nextRanking).toHaveLength(1);
    expect(nextRanking[0].score).toBe(300);
    expect(nextRanking[0].savedAt).toBe("2026-06-16T20:10:00.000Z");
  });

  it("should keep the previous score when the new score is lower", () => {
    const ranking: RankingEntry[] = [
      {
        playerName: "Lucas",
        score: 300,
        savedAt: "2026-06-16T20:00:00.000Z",
      },
    ];

    const nextRanking = updateRanking(ranking, {
      playerName: "Lucas",
      score: 100,
      savedAt: "2026-06-16T20:10:00.000Z",
    });

    expect(nextRanking).toHaveLength(1);
    expect(nextRanking[0].score).toBe(300);
    expect(nextRanking[0].savedAt).toBe("2026-06-16T20:00:00.000Z");
  });

  it("should treat player names as unique ignoring case", () => {
    const ranking: RankingEntry[] = [
      {
        playerName: "Lucas",
        score: 100,
        savedAt: "2026-06-16T20:00:00.000Z",
      },
    ];

    const nextRanking = updateRanking(ranking, {
      playerName: "lucas",
      score: 200,
      savedAt: "2026-06-16T20:10:00.000Z",
    });

    expect(nextRanking).toHaveLength(1);
    expect(nextRanking[0].playerName).toBe("lucas");
    expect(nextRanking[0].score).toBe(200);
  });

  it("should keep only the top 10 scores", () => {
    const ranking: RankingEntry[] = Array.from({ length: 10 }, (_, index) => ({
      playerName: `Player ${index + 1}`,
      score: 1000 - index * 10,
      savedAt: "2026-06-16T20:00:00.000Z",
    }));

    const nextRanking = updateRanking(ranking, {
      playerName: "New Champion",
      score: 2000,
      savedAt: "2026-06-16T20:10:00.000Z",
    });

    expect(nextRanking).toHaveLength(10);
    expect(nextRanking[0].playerName).toBe("New Champion");
    expect(nextRanking.some((entry) => entry.playerName === "Player 10")).toBe(false);
  });
});

describe("ranking storage", () => {
  it("should return an empty ranking when storage is empty", () => {
    expect(loadRankingFromStorage()).toEqual([]);
  });

  it("should save and load ranking from localStorage", () => {
    const ranking: RankingEntry[] = [
      {
        playerName: "Lucas",
        score: 500,
        savedAt: "2026-06-16T20:00:00.000Z",
      },
    ];

    saveRankingToStorage(ranking);

    expect(loadRankingFromStorage()).toEqual(ranking);
  });

  it("should ignore invalid stored values", () => {
    localStorage.setItem("kaizen-clicker-ranking", JSON.stringify({ invalid: true }));

    expect(loadRankingFromStorage()).toEqual([]);
  });

  it("should filter invalid entries from stored ranking", () => {
    localStorage.setItem(
      "kaizen-clicker-ranking",
      JSON.stringify([
        {
          playerName: "Lucas",
          score: 500,
          savedAt: "2026-06-16T20:00:00.000Z",
        },
        {
          playerName: "Invalid Player",
          score: "not-a-number",
          savedAt: "2026-06-16T20:00:00.000Z",
        },
      ]),
    );

    expect(loadRankingFromStorage()).toEqual([
      {
        playerName: "Lucas",
        score: 500,
        savedAt: "2026-06-16T20:00:00.000Z",
      },
    ]);
  });
  it("should filter null values from stored ranking", () => {
  localStorage.setItem(
    "kaizen-clicker-ranking",
    JSON.stringify([
      null,
      {
        playerName: "Lucas",
        score: 500,
        savedAt: "2026-06-16T20:00:00.000Z",
      },
    ]),
  );

  expect(loadRankingFromStorage()).toEqual([
    {
      playerName: "Lucas",
      score: 500,
      savedAt: "2026-06-16T20:00:00.000Z",
    },
  ]);
});
});