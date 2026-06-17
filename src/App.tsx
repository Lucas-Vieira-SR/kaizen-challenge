import { useState } from "react";
import "./App.css";
import { createInitialGameState } from "./game/state";

function App() {
  const [gameState] = useState(() => createInitialGameState());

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
          <strong className="metric-value">{gameState.kaizenPoints}</strong>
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
    </main>
  );
}

export default App;