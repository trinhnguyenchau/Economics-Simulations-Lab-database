# Monopoly Lab — Economic Decision Simulation

An interactive economics education app where students act as monopoly firm managers,
choosing quantity to maximise profit under MR = MC optimisation logic.

## Features

- Full cost schedule (Q 1–9) always visible
- Demand curve: P = 740 − 80Q
- Optimal Q* computed via MR = MC rule
- Post-submission: MR vs MC full analysis table
- Feedback and economic intuition explanations
- Recharts-powered demand / MR / MC curve graph
- Retry and Restart without page reload

## Tech Stack

- React 18 + Vite
- Recharts
- Tailwind CSS
- Fully client-side, no backend

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output goes to `dist/`.

## Netlify Deploy

1. Push to GitHub
2. Connect repo in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

Or drag-drop the `dist/` folder into Netlify's drop zone.

`netlify.toml` is pre-configured for SPA routing.

## Project Structure

```
monopoly-lab/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── netlify.toml
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── lib/
    │   └── simulationEngine.js   ← all economic logic
    └── components/
        ├── CostTable.jsx         ← full cost schedule display
        ├── CurveChart.jsx        ← Recharts demand/MR/MC chart
        ├── DecisionPanel.jsx     ← Q slider, submit, MR-MC table
        └── ResultsPanel.jsx      ← results, optimal, feedback
```

## Economic Model

**Demand:** P = 740 − 80Q (student picks Q, market sets P)

**Cost schedule:** Fixed at FC = $200; variable costs rise convexly (see table in-app)

**Optimal rule:** Produce where MR = MC (discrete approximation)

**Profit:** π = TR − TC = P·Q − TC(Q)
