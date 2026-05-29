// App.jsx
import React, { useState, useCallback } from 'react'
import CostTable      from './components/CostTable'
import CurveChart     from './components/CurveChart'
import DecisionPanel  from './components/DecisionPanel'
import ResultsPanel   from './components/ResultsPanel'
import {
  SCENARIOS,
  optimalSolution,
  evaluateDecision,
} from './lib/simulationEngine'

const INITIAL_Q = 3
const SCENARIO  = SCENARIOS[0]   // MVP: Scenario 1 only

export default function App() {
  const [selectedQ,  setSelectedQ]  = useState(INITIAL_Q)
  const [revealed,   setRevealed]   = useState(false)
  const [evaluation, setEvaluation] = useState(null)

  const opt = optimalSolution()

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleSubmit = useCallback(() => {
    const eval_ = evaluateDecision(selectedQ)
    setEvaluation(eval_)
    setRevealed(true)
  }, [selectedQ])

  const handleRetry = useCallback(() => {
    setRevealed(false)
    setEvaluation(null)
  }, [])

  const handleRestart = useCallback(() => {
    setSelectedQ(INITIAL_Q)
    setRevealed(false)
    setEvaluation(null)
  }, [])

  const handleQChange = useCallback((q) => {
    if (!revealed) setSelectedQ(q)
  }, [revealed])

  // ── Layout ────────────────────────────────────────────────────────────────
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0d0d14',
        padding: '16px',
        fontFamily: 'Georgia, Cambria, serif',
      }}
    >
      {/* ── Header ── */}
      <header style={{ marginBottom: 16, borderBottom: '0.5px solid #222', paddingBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <h1
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 22,
              fontWeight: 500,
              color: '#e8e6df',
              letterSpacing: '-0.01em',
            }}
          >
            Monopoly Lab
          </h1>
          <span
            style={{
              fontSize: 12,
              color: '#555',
              fontFamily: 'Courier New, monospace',
              letterSpacing: '0.08em',
            }}
          >
            — Economic Decision Simulation
          </span>
        </div>
        <p style={{ fontSize: 11, color: '#444', marginTop: 4, letterSpacing: '0.04em' }}>
          ECON 101 · Monopoly Pricing · MR = MC Optimisation
        </p>
      </header>

      {/* ── 3-Column Grid ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '220px 1fr 240px',
          gap: 12,
          alignItems: 'start',
        }}
      >
        {/* LEFT — Data + Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Demand info card */}
          <div className="panel">
            <div className="section-label">Demand Function</div>
            <div
              style={{
                fontFamily: 'Courier New, monospace',
                fontSize: 13,
                color: '#e8e6df',
                marginBottom: 6,
              }}
            >
              P = 740 − 80Q
            </div>
            <div style={{ fontSize: 11, color: '#555', lineHeight: 1.6 }}>
              You choose Q; the market sets P via the demand curve. You cannot
              price freely.
            </div>
          </div>

          {/* Cost table */}
          <CostTable
            selectedQ={selectedQ}
            optimalQ={opt.Q}
            revealed={revealed}
          />

          {/* Curve chart */}
          <CurveChart
            selectedQ={selectedQ}
            revealed={revealed}
            optimalQ={opt.Q}
          />
        </div>

        {/* CENTER — Decision + Analysis */}
        <DecisionPanel
          scenario={SCENARIO}
          selectedQ={selectedQ}
          onQChange={handleQChange}
          onSubmit={handleSubmit}
          onRetry={handleRetry}
          onRestart={handleRestart}
          revealed={revealed}
        />

        {/* RIGHT — Results + Feedback */}
        <ResultsPanel
          evaluation={evaluation}
          revealed={revealed}
        />
      </div>

      {/* ── Footer ── */}
      <footer
        style={{
          marginTop: 24,
          borderTop: '0.5px solid #1a1a1a',
          paddingTop: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: 10, color: '#333', letterSpacing: '0.06em' }}>
          MONOPOLY LAB · SCENARIO 1 OF 3
        </span>
        <div style={{ display: 'flex', gap: 12 }}>
          {SCENARIOS.map(s => (
            <span
              key={s.id}
              style={{
                fontSize: 10,
                color: s.active ? '#7F77DD' : '#2a2a2a',
                letterSpacing: '0.04em',
              }}
            >
              {s.active ? '● ' : '○ '}{s.title}
              {!s.active && ' (soon)'}
            </span>
          ))}
        </div>
      </footer>
    </div>
  )
}
