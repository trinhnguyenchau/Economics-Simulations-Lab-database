// simulationEngine.js
// Core economic model for Monopoly Lab

// ─── Cost Schedule ───────────────────────────────────────────────────────────
export const COST_SCHEDULE = [
  { Q: 1, VC: 0,   FC: 200, TC: 200,  AC: 200,    MC: 0   },
  { Q: 2, VC: 6,   FC: 200, TC: 206,  AC: 103,    MC: 6   },
  { Q: 3, VC: 27,  FC: 200, TC: 227,  AC: 75.66,  MC: 21  },
  { Q: 4, VC: 72,  FC: 200, TC: 272,  AC: 68,     MC: 45  },
  { Q: 5, VC: 150, FC: 200, TC: 350,  AC: 70,     MC: 78  },
  { Q: 6, VC: 270, FC: 200, TC: 470,  AC: 78.33,  MC: 120 },
  { Q: 7, VC: 441, FC: 200, TC: 641,  AC: 91.57,  MC: 171 },
  { Q: 8, VC: 672, FC: 200, TC: 872,  AC: 109,    MC: 231 },
  { Q: 9, VC: 972, FC: 200, TC: 1172, AC: 130.22, MC: 300 },
]

// ─── Demand Function ─────────────────────────────────────────────────────────
// P = 740 - 80Q (inverse demand)
export function demandPrice(Q) {
  return 740 - 80 * Q
}

// ─── Revenue ─────────────────────────────────────────────────────────────────
export function totalRevenue(Q) {
  return demandPrice(Q) * Q
}

// ─── Marginal Revenue ────────────────────────────────────────────────────────
// MR = dTR/dQ approximated discretely
// For Q=1, MR = TR(1) (no prior unit)
export function marginalRevenue(Q) {
  if (Q === 1) return totalRevenue(1)
  return totalRevenue(Q) - totalRevenue(Q - 1)
}

// ─── Profit ──────────────────────────────────────────────────────────────────
export function profitAt(Q) {
  const row = COST_SCHEDULE.find(r => r.Q === Q)
  if (!row) return null
  return totalRevenue(Q) - row.TC
}

// ─── Full Analysis Row ───────────────────────────────────────────────────────
export function analysisRow(Q) {
  const cost = COST_SCHEDULE.find(r => r.Q === Q)
  const P  = demandPrice(Q)
  const TR = totalRevenue(Q)
  const MR = marginalRevenue(Q)
  const TC = cost.TC
  const MC = cost.MC
  const π  = TR - TC
  return { Q, P, TR, MR, TC, MC, π }
}

export function fullAnalysisTable() {
  return COST_SCHEDULE.map(r => analysisRow(r.Q))
}

// ─── Optimal Solution (MR = MC) ──────────────────────────────────────────────
// Find Q* where MR is closest to MC from above (profit-maximising condition)
export function findOptimalQ() {
  let bestQ    = 1
  let bestProfit = profitAt(1)

  for (let Q = 2; Q <= 9; Q++) {
    const π = profitAt(Q)
    if (π > bestProfit) {
      bestProfit = π
      bestQ = Q
    }
  }
  return bestQ
}

export function optimalSolution() {
  const Q  = findOptimalQ()
  const P  = demandPrice(Q)
  const TR = totalRevenue(Q)
  const TC = COST_SCHEDULE.find(r => r.Q === Q).TC
  const π  = TR - TC
  return { Q, P, TR, TC, π }
}

// ─── Decision Evaluation ─────────────────────────────────────────────────────
export function evaluateDecision(chosenQ) {
  const opt   = optimalSolution()
  const row   = analysisRow(chosenQ)
  const gap   = opt.π - row.π
  const mrVmc = row.MR - row.MC

  let verdict, reason
  if (chosenQ === opt.Q) {
    verdict = 'perfect'
    reason  = `You found the profit-maximising quantity! At Q = ${chosenQ}, MR ≈ MC, and no additional unit can increase profit.`
  } else if (gap < 50) {
    verdict = 'close'
    reason  = `Very close! Q = ${chosenQ} earns profit of $${Math.round(row.π)}, just $${Math.round(gap)} short of optimal. The optimal is Q* = ${opt.Q} where MR ≈ MC.`
  } else if (chosenQ < opt.Q) {
    verdict = 'under'
    reason  = `Under-producing. At Q = ${chosenQ}, MR = $${Math.round(row.MR)} exceeds MC = $${row.MC}. Each extra unit adds more revenue than cost — you should have produced more, up to Q* = ${opt.Q}.`
  } else {
    verdict = 'over'
    reason  = `Over-producing. At Q = ${chosenQ}, MC = $${row.MC} exceeds MR = $${Math.round(row.MR)}. Beyond Q* = ${opt.Q}, each unit costs more than it earns. You gave away $${Math.round(gap)} in forgone profit.`
  }

  return {
    chosenQ,
    chosen: row,
    optimal: opt,
    gap,
    mrVmc,
    verdict,
    reason,
  }
}

// ─── Scenarios ───────────────────────────────────────────────────────────────
export const SCENARIOS = [
  {
    id: 1,
    title: 'Business as Usual',
    subtitle: 'Scenario 1',
    story: `You manage <strong>Monopoly Corp</strong>, the sole supplier of a premium widget. You face a downward-sloping demand curve — P = 740 − 80Q — and fixed costs locked in at $200. As manager, your mission is to find the profit-maximising quantity. Choose wisely; the market will set your price.`,
    demandFn: demandPrice,
    costs: COST_SCHEDULE,
    active: true,
  },
  {
    id: 2,
    title: 'Cost Shock',
    subtitle: 'Scenario 2 — Coming Soon',
    story: 'A supply-chain disruption doubles your variable costs. How does this change your optimal output?',
    demandFn: null,
    costs: null,
    active: false,
  },
  {
    id: 3,
    title: 'Demand Surge',
    subtitle: 'Scenario 3 — Coming Soon',
    story: 'A viral marketing campaign shifts demand outward. Find the new profit-maximising price and quantity.',
    demandFn: null,
    costs: null,
    active: false,
  },
]
