// components/ResultsPanel.jsx
import React from 'react'
import { analysisRow, optimalSolution } from '../lib/simulationEngine'

const fmt   = (n) => '$' + Math.round(n).toLocaleString()

function MetricCard({ label, value, valueStyle }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value" style={valueStyle}>{value}</div>
    </div>
  )
}

function FeedbackBox({ verdict, reason }) {
  const styles = {
    perfect: { bg: 'rgba(29,158,117,0.12)', border: '0.5px solid rgba(29,158,117,0.3)' },
    close:   { bg: 'rgba(186,117,23,0.12)',  border: '0.5px solid rgba(186,117,23,0.3)'  },
    under:   { bg: 'rgba(216,90,48,0.12)',   border: '0.5px solid rgba(216,90,48,0.3)'   },
    over:    { bg: 'rgba(216,90,48,0.12)',   border: '0.5px solid rgba(216,90,48,0.3)'   },
  }
  const icons = { perfect: '🎯', close: '👍', under: '📉', over: '📈' }
  const s = styles[verdict] || styles.close

  return (
    <div
      className="rounded-lg p-3 text-xs leading-relaxed"
      style={{ background: s.bg, border: s.border }}
    >
      <span className="mr-1">{icons[verdict]}</span>
      <span dangerouslySetInnerHTML={{ __html: reason }} />
    </div>
  )
}

export default function ResultsPanel({ evaluation, revealed }) {
  const opt = optimalSolution()

  if (!revealed) {
    return (
      <div className="flex flex-col gap-3">
        <div className="panel">
          <div className="section-label">Your Results</div>
          <div className="text-xs text-gray-500 text-center py-8 leading-relaxed">
            Set your quantity and<br />submit to see financial results.
          </div>
        </div>
        <div className="panel">
          <div className="section-label">Optimal Solution</div>
          <div className="text-xs text-gray-500 text-center py-6 leading-relaxed">
            Submit your decision to<br />reveal the optimal solution.
          </div>
        </div>
      </div>
    )
  }

  const { chosen, optimal, gap, verdict, reason } = evaluation
  const profitColor = chosen.π > 0 ? '#1D9E75' : chosen.π < 0 ? '#D85A30' : undefined

  return (
    <div className="flex flex-col gap-3">
      {/* Your results */}
      <div className="panel">
        <div className="section-label">Your Results</div>
        <div className="grid grid-cols-2 gap-2">
          {/* Full-width profit card */}
          <div
            className="metric-card col-span-2"
            style={{
              background: profitColor
                ? `${profitColor}22`
                : undefined,
              border: profitColor
                ? `0.5px solid ${profitColor}55`
                : undefined,
            }}
          >
            <div className="metric-label">Your Profit / Loss</div>
            <div className="metric-value" style={{ color: profitColor }}>
              {fmt(chosen.π)}
            </div>
          </div>

          <MetricCard label="Revenue (TR)" value={fmt(chosen.TR)} />
          <MetricCard label="Total Cost (TC)" value={fmt(chosen.TC)} />
          <MetricCard label="Your Q" value={chosen.Q} />
          <MetricCard label="Your P" value={fmt(chosen.P)} />
        </div>
      </div>

      {/* Optimal solution */}
      <div className="panel">
        <div className="section-label">Optimal Solution</div>
        <div className="flex flex-col gap-2">
          <div
            className="metric-card"
            style={{ background: 'rgba(83,74,183,0.1)', border: '0.5px solid rgba(83,74,183,0.25)' }}
          >
            <div className="metric-label">Optimal Profit π*</div>
            <div className="metric-value" style={{ color: '#7F77DD' }}>
              {fmt(optimal.π)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <MetricCard label="Optimal Q*" value={optimal.Q} />
            <MetricCard label="Optimal P*" value={fmt(optimal.P)} />
          </div>
          <MetricCard
            label="Profit left on the table"
            value={gap <= 0 ? '—' : fmt(gap)}
            valueStyle={{ color: gap > 0 ? '#D85A30' : undefined }}
          />
        </div>
      </div>

      {/* Feedback */}
      <div className="panel">
        <div className="section-label">Feedback</div>
        <FeedbackBox verdict={verdict} reason={reason} />
      </div>

      {/* Economic intuition */}
      <div className="panel">
        <div className="section-label">Economic Intuition</div>
        <div className="text-xs text-gray-400 leading-relaxed space-y-2">
          <p>
            <strong className="text-gray-300">The MR = MC Rule.</strong>{' '}
            A monopolist maximises profit by producing where Marginal Revenue equals Marginal Cost.
          </p>
          <p>
            At Q* = {optimal.Q}: MR ≈ {Math.round(evaluation.chosen.Q === optimal.Q
              ? evaluation.chosen.MR
              : analysisRow(optimal.Q).MR)},
            MC = {analysisRow(optimal.Q).MC}. These are closest here.
          </p>
          <p>
            Beyond Q* = {optimal.Q}, MC rises sharply while MR falls — each extra unit destroys profit.
          </p>
          <p>
            The optimal price P* = {fmt(optimal.P)} is read off the demand curve at Q* = {optimal.Q}.
          </p>
          <div className="pt-1 flex flex-wrap gap-1">
            <span className="tag tag-mr">MR &gt; MC</span>
            <span className="text-xs text-gray-500">expand output</span>
            <span className="tag tag-mc">MC &gt; MR</span>
            <span className="text-xs text-gray-500">cut output</span>
            <span className="tag tag-opt">MR = MC</span>
            <span className="text-xs text-gray-500">profit peak</span>
          </div>
        </div>
      </div>
    </div>
  )
}
