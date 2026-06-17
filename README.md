# Kaizen Clicker

Mini-game web no estilo idle/clicker com tema de otimização de fábrica, desenvolvido para o desafio técnico da eKaizen para a vaga de Desenvolvedor Front-end Júnior.

O jogador acumula pontos Kaizen conforme a fábrica produz peças boas e usa esses pontos para comprar melhorias inspiradas em melhoria contínua, como 5S, Kanban, Poka-Yoke, TPM, Andon e Heijunka.

---

## Tecnologias

- React
- Vite
- TypeScript com `strict: true`
- Vitest
- localStorage
- CSS

---

Deploy

A aplicação está disponível em produção pela Vercel:

https://kaizen-challenge.vercel.app/

## Como rodar

Instale as dependências:

```bash
npm install

Rode o projeto:

npm run dev

Acesse:

http://localhost:5173/
Scripts
npm run dev

Roda o projeto em desenvolvimento.

npm run build

Gera o build de produção.

npm run typecheck

Executa a verificação de TypeScript.

npm run test

Executa os testes com Vitest.

npm run test:coverage

Executa os testes com relatório de cobertura.

Funcionalidades
Jogo idle/clicker funcional.
Loop automático de produção.
Contador de pontos Kaizen.
Melhorias compráveis com limite de 5 compras.
Custo das melhorias com escala geométrica.
Botão de compra desabilitado sem pontos suficientes.
Indicadores da fábrica atualizados em tempo real.
Linha de produção com animação visual.
Dashboard com produção acumulada, defeitos por minuto e OEE.
Formulário para salvar pontuação.
Ranking top 10.
Nome único no ranking.
Ranking persistido em localStorage.
Mecânica do jogo

Estado inicial da fábrica:

Produção: 1 peça por segundo.
Taxa de defeito: 30%.
OEE: 40%.
Pontos Kaizen: 0.

Cada peça boa produzida gera pontos Kaizen. Esses pontos são usados para comprar melhorias.

Melhoria	Custo base	Efeito
5S	50 pts	-5% defeito, +10% velocidade
Kanban	200 pts	+20% velocidade
Poka-Yoke	500 pts	-15% defeito
TPM	1.500 pts	+15% OEE, -10% defeito
Andon	4.000 pts	desbloqueia auto-recovery
Heijunka	10.000 pts	+25% OEE

O custo cresce usando a fórmula:

custo_n = custo_base × 1.5 ^ n_compras

No projeto, o custo é arredondado para cima com Math.ceil.

Regras de negócio
Game loop

O jogo usa timestamp e delta de tempo para calcular a produção.

O setInterval no React é usado apenas como gatilho de atualização. A engine calcula quantos ticks passaram usando deltaMs.

Isso permite que a produção continue corretamente mesmo quando a aba fica em background.

Ranking

O ranking segue estas regras:

mantém apenas o top 10;
o nome do jogador é único;
nomes são comparados ignorando maiúsculas e minúsculas;
se o jogador já existe, o score só é atualizado se a nova pontuação for maior;
os dados são salvos em localStorage.
Decisões técnicas

A lógica principal do jogo foi separada da interface React dentro da pasta src/game.

Essa separação facilita os testes e evita regras de negócio misturadas nos componentes visuais.

Principais arquivos:

src/game/
├─ engine.ts
├─ ranking.ts
├─ state.ts
├─ storage.ts
├─ types.ts
└─ upgrades.ts

A interface React consome a engine e renderiza o estado do jogo.

Testes

Os testes foram feitos com Vitest e cobrem principalmente a lógica do jogo:

estado inicial;
cálculo de custo geométrico;
validação de compra;
compra de upgrades;
efeitos das melhorias;
avanço por delta de tempo;
simulação de 5 minutos em background;
ordenação do ranking;
regra de nome único;
persistência no localStorage.

Resultado atual:

Test Files  5 passed
Tests       35 passed

Cobertura atual:

All files    | 100 | 100 | 100 | 100
engine.ts    | 100 | 100 | 100 | 100
ranking.ts   | 100 | 100 | 100 | 100
state.ts     | 100 | 100 | 100 | 100
storage.ts   | 100 | 100 | 100 | 100
upgrades.ts  | 100 | 100 | 100 | 100
Estrutura principal
src/
├─ game/
│  ├─ engine.ts
│  ├─ ranking.ts
│  ├─ state.ts
│  ├─ storage.ts
│  ├─ types.ts
│  └─ upgrades.ts
├─ tests/
│  ├─ engine.test.ts
│  ├─ ranking.test.ts
│  ├─ smoke.test.ts
│  ├─ state.test.ts
│  └─ upgrades.test.ts
├─ App.tsx
├─ App.css
└─ main.tsx
Checklist técnico

Comandos executados localmente:

npm run typecheck
npm run test
npm run test:coverage
npm run build

Resultado:

TypeScript passou.
35 testes passaram.
Cobertura 100%.
Build passou.
Status

O projeto implementa os principais requisitos do desafio:

jogo funcional;
loop de produção;
upgrades;
dashboard;
animação visual;
ranking;
persistência;
testes unitários;
cobertura acima do mínimo exigido.
