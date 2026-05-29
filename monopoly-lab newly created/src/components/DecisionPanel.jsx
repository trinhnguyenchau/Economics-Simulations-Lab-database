// components/DecisionPanel.jsx
import React from 'react'
import { demandPrice, fullAnalysisTable, optimalSolution } from '../lib/simulationEngine'

const fmt = (n) => '$' + Math.round(n).toLocaleString()
const fmtDec = (n) => Number(n).toFixed(2)

function MrMcTable({ chosenQ }) {
  const rows = fullAnalysisTable()
  const opt  = optimalSolution()

  return (
    <div className="panel">
      <div className="section-label">MR vs MC — Full Analysis</div>
      <div style={{ overflowX: 'auto' }}>
        <table className="cost-table w-full">
          <thead>
            <tr>
              <th className="text-center">Q</th>
              <th>P</th>
              <th>TR</th>
              <th>MR</th>
              <th>TC</th>
              <th>MC</th>
              <th>Profit π</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(row => {
              const isOpt = row.Q === opt.Q
              const isSel = row.Q === chosenQ
              const bg = isOpt
                ? 'rgba(83,74,183,0.12)'
                : isSel
                ? 'rgba(186,117,23,0.1)'
                : undefined

              const mrColor = row.MR > row.MC ? '#1D9E75' : '#D85A30'
              const mcColor = row.MC > row.MR ? '#D85A30' : '#1D9E75'
              const profColor = row.π > 0 ? '#1D9E75' : row.π < 0 ? '#D85A30' : undefined

              return (
                <tr key={row.Q} style={bg ? { background: bg } : undefined}>
                  <td className="text-center font-medium">
                    {row.Q}
                    {isOpt && <span className="ml-1 text-indigo-400">★</span>}
                    {!isOpt && isSel && <span className="ml-1 text-amber-400">●</span>}
                  </td>
                  <td>{Math.round(row.P)}</td>
                  <td>{Math.round(row.TR)}</td>
                  <td style={{ color: mrColor }}>{Math.round(row.MR)}</td>
                  <td>{Math.round(row.TC)}</td>
                  <td style={{ color: mcColor }}>{row.MC}</td>
                  <td style={{ color: profColor, fontWeight: 500 }}>
                    {Math.round(row.π)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex gap-2 flex-wrap">
        <span className="tag tag-mr">MR</span>
        <span className="text-xs text-gray-500">Marginal Revenue</span>
        <span className="tag tag-mc">MC</span>
        <span className="text-xs text-gray-500">Marginal Cost</span>
        <span className="tag tag-opt">★</span>
        <span className="text-xs text-gray-500">Optimal Q*</span>
      </div>
    </div>
  )
}

export default function DecisionPanel({
  scenario,
  selectedQ,
  onQChange,
  onSubmit,
  onRetry,
  onRestart,
  revealed,
}) {
  const impliedP = demandPrice(selectedQ)

  return (
    <div className="flex flex-col gap-3">
      {/* Scenario card */}
      <div className="panel">
        {/* Step dots */}
        <div className="flex gap-1.5 mb-4">
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${i === 1 ? 'bg-white' : 'bg-gray-600'}`}
            />
          ))}
        </div>

        <div className="text-lg font-medium mb-1" style={{ fontFamily: 'Georgia, serif' }}>
          {scenario.subtitle} — {scenario.title}
        </div>

        <div
          className="story-box"
          dangerouslySetInnerHTML={{ __html: scenario.story }}
        />

        <hr className="border-t border-gray-700 my-4" />

        <div className="section-label">Your Decision</div>

        {/* Q Slider */}
        <div className="mb-4">
          <div className="flex justify-between items-baseline mb-1.5">
            <span className="text-xs text-gray-500">Quantity (Q)</span>
            <span
              className="font-mono font-medium"
              style={{ fontSize: 22 }}
            >
              {selectedQ}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600">1</span>
            <input
              type="range"
              min="1"
              max="9"
              step="1"
              value={selectedQ}
              onChange={e => onQChange(Number(e.target.value))}
              disabled={revealed}
              className="flex-1"
            />
            <span className="text-xs text-gray-600">9</span>
          </div>
        </div>

        {/* Implied price display */}
        <div className="mb-5">
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-xs text-gray-500">
              Implied Price (from demand curve)
            </span>
          </div>
          <div className="bg-gray-800 rounded-lg px-3 py-2 flex justify-between items-center">
            <span className="text-xs text-gray-500">P = 740 − 80 × {selectedQ}</span>
            <span className="font-mono font-medium text-base">{fmt(impliedP)}</span>
          </div>
          <p className="text-xs text-gray-600 mt-1">
            Price is determined by the demand curve — you cannot set it freely.
          </p>
        </div>

        {/* Action buttons */}
        {!revealed && (
          <button className="btn-primary" onClick={onSubmit}>
            Submit Decision →
          </button>
        )}
        {revealed && (
          <>
            <button className="btn-secondary" onClick={onRetry}>
              ↺  Try Another Quantity
            </button>
            <button className="btn-secondary" onClick={onRestart}>
              ⟳  Restart Simulation
            </button>
          </>
        )}
      </div>

      {/* MR vs MC table — post-submission */}
      {revealed && <MrMcTable chosenQ={selectedQ} />}
    </div>
  )
}
