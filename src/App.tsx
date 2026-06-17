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
import type { UpgradeId } from "./game/types";

function App() {
  const [gameState, setGameState] = useState(() => createInitialGameState());
  const lastUpdateRef = useRef<number | null>(null);
  const upgradeIds = Object.keys(UPGRADES) as UpgradeId[];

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