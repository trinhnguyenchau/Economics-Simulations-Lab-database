// components/CostTable.jsx
import React from 'react'
import { COST_SCHEDULE } from '../lib/simulationEngine'

export default function CostTable({ selectedQ, optimalQ, revealed }) {
  function rowClass(q) {
    const isOpt  = revealed && q === optimalQ
    const isSel  = q === selectedQ
    if (isOpt && isSel)  return 'row-optimal row-selected'
    if (isOpt)           return 'row-optimal'
    if (isSel)           return 'row-selected'
    return ''
  }

  return (
    <div className="panel">
      <div className="section-label">Cost Schedule</div>
      <table className="cost-table">
        <thead>
          <tr>
            <th className="text-center">Q</th>
            <th>VC</th>
            <th>FC</th>
            <th>TC</th>
            <th>AC</th>
            <th>MC</th>
          </tr>
        </thead>
        <tbody>
          {COST_SCHEDULE.map(row => (
            <tr key={row.Q} className={rowClass(row.Q)}>
              <td className="text-center font-medium">
                {row.Q}
                {revealed && row.Q === optimalQ && (
                  <span className="ml-1 text-emerald-400 text-xs">★</span>
                )}
              </td>
              <td>{row.VC}</td>
              <td>{row.FC}</td>
              <td>{row.TC}</td>
              <td>{Number(row.AC).toFixed(2)}</td>
              <td>{row.MC}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-2 flex gap-3 flex-wrap">
        {revealed && (
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <span className="w-2 h-2 rounded-sm bg-emerald-900 inline-block" />
            Optimal Q*
          </span>
        )}
        <span className="flex items-center gap-1 text-xs text-gray-500">
          <span className="w-2 h-2 rounded-sm bg-amber-900 inline-block" />
          Your Q
        </span>
      </div>
    </div>
  )
}
