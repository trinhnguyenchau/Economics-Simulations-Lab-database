// components/CurveChart.jsx
import React from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ReferenceLine, ResponsiveContainer,
} from 'recharts'
import {
  COST_SCHEDULE, demandPrice, totalRevenue, marginalRevenue,
} from '../lib/simulationEngine'

function buildChartData() {
  return COST_SCHEDULE.map(row => ({
    Q:   row.Q,
    P:   demandPrice(row.Q),
    MR:  Math.round(marginalRevenue(row.Q)),
    MC:  row.MC,
  }))
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#1a1a2e', border: '0.5px solid #333',
      borderRadius: 8, padding: '8px 12px', fontSize: 11, fontFamily: 'Courier New',
    }}>
      <p style={{ marginBottom: 4, color: '#999' }}>Q = {label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color, margin: '2px 0' }}>
          {p.name}: ${p.value}
        </p>
      ))}
    </div>
  )
}

export default function CurveChart({ selectedQ, revealed, optimalQ }) {
  const data = buildChartData()

  return (
    <div className="panel">
      <div className="section-label">Demand · MR · MC Curves</div>
      <div style={{ width: '100%', height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="Q"
              tick={{ fontSize: 10, fill: '#666' }}
              label={{ value: 'Q', position: 'insideRight', offset: -2, fill: '#555', fontSize: 10 }}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#666' }}
              tickFormatter={v => `$${v}`}
              domain={[-200, 800]}
              width={48}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 10, paddingTop: 4 }}
              formatter={(value) => (
                <span style={{ color: '#aaa', fontSize: 10 }}>{value}</span>
              )}
            />

            {revealed && (
              <ReferenceLine
                x={optimalQ}
                stroke="#534AB7"
                strokeDasharray="3 3"
                label={{ value: `Q*=${optimalQ}`, fill: '#7F77DD', fontSize: 10, position: 'top' }}
              />
            )}
            {selectedQ && (
              <ReferenceLine
                x={selectedQ}
                stroke="#BA7517"
                strokeDasharray="2 2"
                label={{ value: `Q=${selectedQ}`, fill: '#BA7517', fontSize: 10, position: 'insideTopLeft' }}
              />
            )}

            <Line
              type="monotone"
              dataKey="P"
              stroke="#3266ad"
              strokeWidth={1.5}
              dot={{ r: 2, fill: '#3266ad' }}
              name="Demand (P)"
            />
            <Line
              type="monotone"
              dataKey="MR"
              stroke="#1D9E75"
              strokeWidth={1.5}
              strokeDasharray="4 3"
              dot={{ r: 2, fill: '#1D9E75' }}
              name="MR"
            />
            <Line
              type="monotone"
              dataKey="MC"
              stroke="#D85A30"
              strokeWidth={1.5}
              strokeDasharray="2 2"
              dot={{ r: 2, fill: '#D85A30' }}
              name="MC"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
