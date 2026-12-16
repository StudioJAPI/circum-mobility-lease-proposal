import {
  competitor,
  budgets,
  channelOrder,
  cpcAssumptions,
  cpmAssumptions,
  initialPeriodMonths,
  leadScenarios,
  leadinfo,
  managementItems,
  managementStartMonth,
  setupDiscount,
  setupItems,
  softwareItems,
  videoOptions,
  type BudgetId,
  type ChannelId,
  type VideoOptionId,
} from '../config/proposal'

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)

/** Opstart volgens de prijslijst, vóór korting. */
export const setupGross = () => sum(setupItems.map((i) => i.amount))
export const setupDiscountAmount = () => setupGross() * setupDiscount
/** Opstart die Circum betaalt, ná korting. */
export const setupTotal = () => setupGross() - setupDiscountAmount()
export const managementTotal = () => sum(managementItems.map((i) => i.amount))
export const baseSoftwareTotal = () => sum(softwareItems.map((i) => i.amount))
export const adBudget = (id: BudgetId) => sum(channelOrder.map((c) => budgets[id].allocation[c]))

export interface Extensions {
  video: VideoOptionId
  leadinfo: boolean
  /** Maand waarin de geselecteerde uitbreidingen starten (1 of 2). */
  extensionsStartMonth: 1 | 2
}

export const noExtensions: Extensions = { video: 'none', leadinfo: false, extensionsStartMonth: 1 }

export const softwareTotal = (ext: Pick<Extensions, 'leadinfo'>) =>
  baseSoftwareTotal() + (ext.leadinfo ? leadinfo.amount : 0)

export const videoAmount = (ext: Pick<Extensions, 'video'>) => videoOptions[ext.video].amount

/** Investering in een specifieke maand (1-gebaseerd). */
export function monthInvestment(id: BudgetId, month: number, ext: Extensions = noExtensions) {
  const setup = month === 1 ? setupTotal() : 0
  const management = month >= managementStartMonth ? managementTotal() : 0
  const ads = adBudget(id)
  const software = baseSoftwareTotal()
  const extActive = month >= ext.extensionsStartMonth
  const video = extActive ? videoAmount(ext) : 0
  const lead = extActive && ext.leadinfo ? leadinfo.amount : 0
  return { setup, management, ads, software, video, leadinfo: lead, total: setup + management + ads + software + video + lead }
}

export function investmentSummary(id: BudgetId, ext: Extensions = noExtensions, months = initialPeriodMonths) {
  const perMonth = Array.from({ length: months }, (_, i) => monthInvestment(id, i + 1, ext))
  return {
    month1: perMonth[0].total,
    regular: monthInvestment(id, Math.max(managementStartMonth, 2), ext).total,
    period: sum(perMonth.map((m) => m.total)),
    perMonth,
  }
}

/* ---------------- Zichtbaarheid en klikken ---------------- */

export function impressionsRange(id: BudgetId, channel: ChannelId) {
  const b = budgets[id].allocation[channel]
  const cpm = cpmAssumptions[channel]
  return { min: (b / cpm.max) * 1000, max: (b / cpm.min) * 1000 }
}

export function totalImpressions(id: BudgetId) {
  const r = channelOrder.map((c) => impressionsRange(id, c))
  return { min: sum(r.map((x) => x.min)), max: sum(r.map((x) => x.max)) }
}

export function clicksRange(id: BudgetId, channel: ChannelId, cpcOverride?: { min: number; max: number }) {
  const b = budgets[id].allocation[channel]
  const cpc = cpcOverride ?? cpcAssumptions[channel]
  return { min: b / cpc.max, max: b / cpc.min }
}

export function totalClicks(id: BudgetId) {
  const r = channelOrder.map((c) => clicksRange(id, c))
  return { min: sum(r.map((x) => x.min)), max: sum(r.map((x) => x.max)) }
}

/** Klikken bij één gemiddelde klikprijs over het volledige budget. */
export const clicksAtCpc = (id: BudgetId, cpc: number) => (cpc > 0 ? adBudget(id) / cpc : 0)

/* ---------------- Leadscenario's ---------------- */

export function scenarioResults(id: BudgetId) {
  const regular = investmentSummary(id).regular
  return leadScenarios.map((s) => {
    const clicks = s.clicks[id]
    const leads = clicks * s.conversion
    const roundedLeads = Math.round(leads)
    return {
      id: s.id,
      label: s.label,
      clicks,
      conversion: s.conversion,
      leads,
      roundedLeads,
      adCostPerLead: roundedLeads > 0 ? adBudget(id) / roundedLeads : null,
      totalCostPerLead: roundedLeads > 0 ? regular / roundedLeads : null,
    }
  })
}

/* ---------------- Rendementscalculator ---------------- */

export interface CalculatorInput {
  budget: BudgetId
  cpc: number
  clickToLead: number // 0..1
  qualifiedRate: number // 0..1
  closeRate: number // 0..1
  marginPerContract: number
  extensions: Extensions
}

const clean = (n: number, min = 0, max = Number.POSITIVE_INFINITY) =>
  Number.isFinite(n) ? Math.min(Math.max(n, min), max) : min

const safeDiv = (a: number, b: number) => (b > 0 && Number.isFinite(a) ? a / b : null)

export function calculate(input: CalculatorInput) {
  const cpc = clean(input.cpc)
  const conv = clean(input.clickToLead, 0, 1)
  const qual = clean(input.qualifiedRate, 0, 1)
  const close = clean(input.closeRate, 0, 1)
  const margin = clean(input.marginPerContract)

  const budget = adBudget(input.budget)
  const clicks = cpc > 0 ? budget / cpc : 0
  const leads = clicks * conv
  const qualified = leads * qual
  const contracts = qualified * close

  // Reguliere maandelijkse kosten vanaf maand 2 (inclusief geselecteerde uitbreidingen)
  const extras = videoAmount(input.extensions) + (input.extensions.leadinfo ? leadinfo.amount : 0)
  const totalInvestment = budget + managementTotal() + baseSoftwareTotal() + extras
  const marginTotal = contracts * margin

  return {
    budget,
    clicks,
    leads,
    qualified,
    contracts,
    adCostPerLead: safeDiv(budget, leads),
    costPerQualified: safeDiv(totalInvestment, qualified),
    costPerContract: safeDiv(totalInvestment, contracts),
    totalInvestment,
    marginTotal,
    contribution: marginTotal - totalInvestment,
    breakEvenMargin: safeDiv(totalInvestment, contracts),
  }
}

/* ---------------- Opmaak ---------------- */

const eur0 = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, minimumFractionDigits: 0 })
const eur2 = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const num0 = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 0 })
const num1 = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1, minimumFractionDigits: 1 })

export const fmtEur = (n: number) => eur0.format(Math.round(n))
export const fmtEurCents = (n: number) => eur2.format(n)
export const fmtNum = (n: number) => num0.format(Math.round(n))
export const fmtNum1 = (n: number) => num1.format(n)
export const fmtPct = (r: number, digits = 0) =>
  `${new Intl.NumberFormat('nl-NL', { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(r * 100)}%`

/** Rond af op een veelvoud (bijv. 1.000 of 10). */
export const roundTo = (n: number, step: number) => Math.round(n / step) * step
export const fmtRange = (r: { min: number; max: number }, step = 1) =>
  `${fmtNum(roundTo(r.min, step))} tot ${fmtNum(roundTo(r.max, step))}`

/** Klikbandbreedte zoals gepresenteerd: ondergrens op tientallen, bovengrens op vijftallen. */
export const fmtClickRange = (r: { min: number; max: number }) => `${fmtNum(roundTo(r.min, 10))} tot ${fmtNum(roundTo(r.max, 5))}`

/** Indicatieve vertoningen over meerdere maanden, op basis van de afgeronde maandtotalen. */
export const impressionsOverMonths = (r: { min: number; max: number }, months: number) => ({
  min: roundTo(r.min, 1000) * months,
  max: roundTo(r.max, 1000) * months,
})

/* ---------------- Vergelijking (zonder externe software, bij gelijk advertentiebudget) ---------------- */

export function competitorSummary(months = initialPeriodMonths) {
  const setup = sum(competitor.setup.map((i) => i.amount))
  const management = sum(competitor.management.map((i) => i.amount))
  const ads = competitor.adBudget
  return {
    setup,
    management,
    ads,
    month1: setup + ads,
    regular: management + ads,
    period: setup + management * (months - 1) + ads * months,
    fees: setup + management * (months - 1),
  }
}

export function japiComparable(adBudgetAmount: number, months = initialPeriodMonths) {
  const setup = setupTotal()
  const management = managementTotal()
  return {
    setup,
    management,
    ads: adBudgetAmount,
    month1: setup + adBudgetAmount,
    regular: management + adBudgetAmount,
    period: setup + management * (months - 1) + adBudgetAmount * months,
    fees: setup + management * (months - 1),
  }
}
