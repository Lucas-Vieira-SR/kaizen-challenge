import { useEffect, useRef, useState } from "react";
import "./App.css";
import {
  advanceGameByDelta,
  buyUpgrade,
  calculateUpgradeCost,
  canBuyUpgrade,
} from "./game/engine";
import { createInitialGameState } from "./game/state";
import { UPGRADES } from "./game/upgrades";
import type { RankingEntry, UpgradeId } from "./game/types";
import { updateRanking } from "./game/ranking";
import {
  loadRankingFromStorage,
  saveRankingToStorage,
} from "./game/storage";

function App() {
  const [gameState, setGameState] = useState(() => createInitialGameState());
  const [ranking, setRanking] = useState<RankingEntry[]>(() =>
    loadRankingFromStorage(),
);
  const [playerName, setPlayerName] = useState("");
  const lastUpdateRef = useRef<number | null>(null);
  const upgradeIds = Object.keys(UPGRADES) as UpgradeId[];

  const oeePercent = Math.round(gameState.oee * 100);
  const defectPercent = Math.round(gameState.defectRate * 100);
  const estimatedDefectsPerMinute = Math.round(
    gameState.productionPerSecond * 60 * gameState.defectRate,
  );

  useEffect(() => {
    lastUpdateRef.current = Date.now();

    const intervalId = window.setInterval(() => {
      const now = Date.now();

      if (lastUpdateRef.current === null) {
        lastUpdateRef.current = now;
        return;
      }

      const deltaMs = now - lastUpdateRef.current;

      lastUpdateRef.current = now;

      setGameState((currentState) => advanceGameByDelta(currentState, deltaMs));
    }, 250);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  function handleBuyUpgrade(upgradeId: UpgradeId): void {
    setGameState((currentState) => buyUpgrade(currentState, upgradeId));
  }

  function handleSaveScore(event: Parameters<React.FormEventHandler<HTMLFormElement>>[0]): void {
  event.preventDefault();

  const trimmedPlayerName = playerName.trim();

  if (trimmedPlayerName.length === 0) return;

  const nextRankingEntry: RankingEntry = {
    playerName: trimmedPlayerName,
    score: Math.floor(gameState.kaizenPoints),
    savedAt: new Date().toISOString(),
  };

  setRanking((currentRanking: RankingEntry[]) => {
    const nextRanking = updateRanking(currentRanking, nextRankingEntry);

    saveRankingToStorage(nextRanking);

    return nextRanking;
});

  setPlayerName("");
}

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">eKaizen · Front-end Challenge</p>
        <h1>Kaizen Clicker</h1>
        <p className="subtitle">
          Otimize uma fábrica ineficiente comprando melhorias contínuas.
        </p>
      </section>

      <section className="dashboard-grid">
        <article className="metric-card">
          <span className="metric-label">Pontos Kaizen</span>
          <strong className="metric-value">
            {Math.floor(gameState.kaizenPoints)}
          </strong>
        </article>

        <article className="metric-card">
          <span className="metric-label">Produção acumulada</span>
          <strong className="metric-value">
            {Math.floor(gameState.totalProduced)}
          </strong>
        </article>

        <article className="metric-card">
          <span className="metric-label">Defeitos acumulados</span>
          <strong className="metric-value">
            {Math.floor(gameState.totalDefects)}
          </strong>
        </article>

        <article className="metric-card">
          <span className="metric-label">Produção / segundo</span>
          <strong className="metric-value">
            {gameState.productionPerSecond.toFixed(1)}
          </strong>
        </article>

        <article className="metric-card">
          <span className="metric-label">Taxa de defeito</span>
          <strong className="metric-value">
            {(gameState.defectRate * 100).toFixed(0)}%
          </strong>
        </article>

        <article className="metric-card">
          <span className="metric-label">OEE</span>
          <strong className="metric-value">
            {(gameState.oee * 100).toFixed(0)}%
          </strong>
        </article>
      </section>

      <section className="factory-panel">
        <div className="section-heading">
          <p className="eyebrow">Linha de produção</p>
          <h2>Fábrica em operação</h2>
        </div>

        <div className="factory-line" aria-label="Linha de produção animada">
          <div className="machine machine-input">Entrada</div>
          <div className="conveyor">
            <span className="product-piece" />
          </div>
          <div className="machine machine-output">Qualidade</div>
        </div>
      </section>

      <section className="realtime-dashboard">
        <div className="section-heading">
          <p className="eyebrow">Dashboard</p>
          <h2>Indicadores em tempo real</h2>
        </div>

        <div className="chart-grid">
          <article className="chart-card">
            <div className="chart-header">
              <span>Produção acumulada</span>
              <strong>{Math.floor(gameState.totalProduced)}</strong>
            </div>

        <div className="line-chart" aria-label="Gráfico de linha de produção acumulada">
            <span
              className="line-chart-fill"
              style={{
                width: `${Math.min(Math.floor(gameState.totalProduced), 100)}%`,
              }}
            />
        </div>
    </article>

    <article className="chart-card">
            <div className="chart-header">
              <span>Defeitos por minuto</span>
              <strong>{estimatedDefectsPerMinute}</strong>
            </div>

            <div className="bar-chart" aria-label="Gráfico de defeitos por minuto">
              <span
                className="bar-chart-fill"
                style={{
                  height: `${Math.min(estimatedDefectsPerMinute * 3, 100)}%`,
                }}
              />
            </div>
          </article>

          <article className="chart-card">
            <div className="chart-header">
              <span>OEE</span>
              <strong>{oeePercent}%</strong>
            </div>

            <div className="gauge" aria-label="Indicador de OEE">
              <span
                className="gauge-fill"
                style={{
                  width: `${oeePercent}%`,
                }}
              />
            </div>

            <p className="chart-note">Defeito atual: {defectPercent}%</p>
          </article>
        </div>
    </section>

    <section className="ranking-panel">
  <div className="section-heading">
    <p className="eyebrow">Ranking</p>
    <h2>Salvar pontuação</h2>
  </div>

  <form className="score-form" onSubmit={handleSaveScore}>
    <label htmlFor="playerName">Nome do jogador</label>

    <div className="score-form-row">
      <input
        id="playerName"
        type="text"
        value={playerName}
        onChange={(event) => setPlayerName(event.target.value)}
        placeholder="Digite seu nome"
      />

      <button type="submit" className="buy-button">
        Salvar pontuação
      </button>
    </div>
  </form>

  <div className="ranking-list">
    {ranking.length === 0 ? (
      <p className="empty-ranking">Nenhuma pontuação salva ainda.</p>
    ) : (
      ranking.map((entry, index) => (
        <div className="ranking-entry" key={entry.playerName}>
          <span>#{index + 1}</span>
          <strong>{entry.playerName}</strong>
          <span>{Math.floor(entry.score)} pts</span>
        </div>
      ))
    )}
  </div>
</section>

      <section className="upgrades-panel">
        <div className="section-heading">
          <p className="eyebrow">Melhorias contínuas</p>
          <h2>Compre upgrades para otimizar a fábrica</h2>
        </div>

        <div className="upgrades-grid">
          {upgradeIds.map((upgradeId) => {
            const upgrade = UPGRADES[upgradeId];
            const purchaseCount = gameState.upgrades[upgradeId];
            const currentCost = calculateUpgradeCost(upgradeId, purchaseCount);
            const canBuy = canBuyUpgrade(gameState, upgradeId);

            return (
              <article className="upgrade-card" key={upgrade.id}>
                <div>
                  <h3>{upgrade.name}</h3>
                  <p>{upgrade.description}</p>
                </div>

                <div className="upgrade-meta">
                  <span>Custo: {currentCost} pts</span>
                  <span>Compras: {purchaseCount}/5</span>
                </div>

                <button
                  type="button"
                  className="buy-button"
                  disabled={!canBuy}
                  onClick={() => handleBuyUpgrade(upgradeId)}
                >
                  Comprar
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default App;