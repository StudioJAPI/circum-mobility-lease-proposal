import { describe, expect, it } from 'vitest'
import {
  setupGross,
  setupDiscountAmount,
  adBudget,
  fmtClickRange,
  impressionsOverMonths,
  baseSoftwareTotal,
  calculate,
  clicksAtCpc,
  investmentSummary,
  managementTotal,
  roundTo,
  scenarioResults,
  setupTotal,
  softwareTotal,
  totalClicks,
  totalImpressions,
  type Extensions,
} from './calc'
import { budgets, calculatorDefaults, channelOrder } from '../config/proposal'

const none: Extensions = { video: 'none', leadinfo: false, extensionsStartMonth: 1 }

describe('basisprijzen', () => {
  it('opstart €1.650 met 20% korting is €1.320', () => {
    expect(setupGross()).toBe(1650)
    expect(setupDiscountAmount()).toBe(330)
    expect(setupTotal()).toBe(1320)
  })
  it('maandelijkse dienstverlening is €1.200', () => expect(managementTotal()).toBe(1200))
  it('basissoftware is circa €28', () => expect(baseSoftwareTotal()).toBe(28))
  it('software inclusief Leadinfo is circa €97', () => expect(softwareTotal({ leadinfo: true })).toBe(97))
})

describe('budgetverdeling', () => {
  it('Growth telt op tot €2.000', () => expect(adBudget('growth')).toBe(2000))
  it('Accelerate telt op tot €3.000', () => expect(adBudget('accelerate')).toBe(3000))
  it('verdeling klopt per kanaal', () => {
    expect(budgets.growth.allocation).toEqual({ meta: 850, linkedin: 750, retargeting: 400 })
    expect(budgets.accelerate.allocation).toEqual({ meta: 1300, linkedin: 1100, retargeting: 600 })
    expect(channelOrder).toHaveLength(3)
  })
})

describe('totale investering', () => {
  it('Growth: 3.348 / 3.228 / 9.804', () => {
    const s = investmentSummary('growth', none)
    expect(s.month1).toBe(3348)
    expect(s.regular).toBe(3228)
    expect(s.period).toBe(9804)
  })
  it('Accelerate: 4.348 / 4.228 / 12.804', () => {
    const s = investmentSummary('accelerate', none)
    expect(s.month1).toBe(4348)
    expect(s.regular).toBe(4228)
    expect(s.period).toBe(12804)
  })
  it('vier video’s vanaf maand 1 voegt €600 per maand toe', () => {
    const s = investmentSummary('growth', { ...none, video: 'video4' })
    expect(s.month1).toBe(3948)
    expect(s.regular).toBe(3828)
    expect(s.period).toBe(9804 + 1800)
  })
  it('acht video’s vanaf maand 2 voegt €900 toe in maand 2 en 3', () => {
    const s = investmentSummary('accelerate', { ...none, video: 'video8', extensionsStartMonth: 2 })
    expect(s.month1).toBe(4348)
    expect(s.regular).toBe(5128)
    expect(s.period).toBe(12804 + 1800)
  })
  it('Leadinfo voegt €69 per maand toe', () => {
    const s = investmentSummary('growth', { ...none, leadinfo: true })
    expect(s.month1).toBe(3417)
    expect(s.regular).toBe(3297)
    expect(s.period).toBe(9804 + 207)
  })
  it('videopakketten zijn exclusief: één video-optie tegelijk', () => {
    const s = investmentSummary('growth', { ...none, video: 'video8' })
    expect(s.regular - 3228).toBe(900)
  })
})

describe('zichtbaarheid en klikken', () => {
  it('maandelijkse vertoningen afgerond', () => {
    const g = totalImpressions('growth')
    const a = totalImpressions('accelerate')
    expect(roundTo(g.min, 1000)).toBe(72000)
    expect(roundTo(g.max, 1000)).toBe(144000)
    expect(roundTo(a.min, 1000)).toBe(109000)
    expect(roundTo(a.max, 1000)).toBe(218000)
  })
  it('maandelijkse klikken afgerond', () => {
    const g = totalClicks('growth')
    const a = totalClicks('accelerate')
    expect(roundTo(g.min, 10)).toBe(680)
    expect(roundTo(g.max, 5)).toBe(1690)
    expect(roundTo(a.min, 10)).toBe(1020)
    expect(roundTo(a.max, 5)).toBe(2560)
  })
  it('klikken bij gemiddelde klikprijs', () => {
    expect(clicksAtCpc('growth', 2)).toBe(1000)
    expect(clicksAtCpc('growth', 0)).toBe(0)
  })
})

describe('leadscenario’s', () => {
  it('Growth 7 / 22 / 51 en Accelerate 10 / 33 / 77', () => {
    expect(scenarioResults('growth').map((s) => s.roundedLeads)).toEqual([7, 22, 51])
    expect(scenarioResults('accelerate').map((s) => s.roundedLeads)).toEqual([10, 33, 77])
  })
  it('advertentiekosten per aanvraag middenscenario circa €91', () => {
    expect(Math.round(scenarioResults('growth')[1].adCostPerLead!)).toBe(91)
    expect(Math.round(scenarioResults('accelerate')[1].adCostPerLead!)).toBe(91)
  })
})

describe('rendementscalculator', () => {
  const base = { budget: 'growth' as const, ...calculatorDefaults, extensions: none }
  it('standaardaannames Growth', () => {
    const r = calculate(base)
    expect(r.clicks).toBe(1000)
    expect(r.leads).toBeCloseTo(20)
    expect(r.qualified).toBeCloseTo(12)
    expect(r.contracts).toBeCloseTo(3.9996)
    expect(r.totalInvestment).toBe(3228)
    expect(r.marginTotal).toBeCloseTo(3999.6)
    expect(r.contribution).toBeCloseTo(771.6)
    expect(r.adCostPerLead).toBeCloseTo(100)
  })
  it('uitbreidingen werken door in totale investering', () => {
    const r = calculate({ ...base, extensions: { video: 'video4', leadinfo: true, extensionsStartMonth: 1 } })
    expect(r.totalInvestment).toBe(3228 + 600 + 69)
  })
  it('geen deling door nul en geen ongeldige invoer', () => {
    const r = calculate({ ...base, cpc: 0, clickToLead: Number.NaN, qualifiedRate: -1, closeRate: 5 })
    expect(r.clicks).toBe(0)
    expect(r.contracts).toBe(0)
    expect(r.costPerContract).toBeNull()
    expect(r.breakEvenMargin).toBeNull()
    expect(Number.isFinite(r.contribution)).toBe(true)
  })
})

describe('presentatie bandbreedtes', () => {
  it('klikken 680 tot 1.690 en 1.020 tot 2.560', () => {
    expect(fmtClickRange(totalClicks('growth')).replace(/\s/g, '')).toBe('680tot1.690')
    expect(fmtClickRange(totalClicks('accelerate')).replace(/\s/g, '')).toBe('1.020tot2.560')
  })
  it('drie maanden vertoningen 216.000 tot 432.000 en 327.000 tot 654.000', () => {
    expect(impressionsOverMonths(totalImpressions('growth'), 3)).toEqual({ min: 216000, max: 432000 })
    expect(impressionsOverMonths(totalImpressions('accelerate'), 3)).toEqual({ min: 327000, max: 654000 })
  })
})

import { blogPackages, recommendedBlogPackage } from '../config/proposal'
describe('SEO/GEO-blogpakketten', () => {
  it('vijf pakketten met de afgesproken prijzen en aantallen', () => {
    expect(blogPackages.map((p) => [p.name, p.blogs, p.price])).toEqual([
      ['Start', 4, 199], ['Grow', 8, 349], ['Boost', 12, 499], ['Pro', 16, 649], ['Lead', 20, 799],
    ])
    expect(blogPackages.some((p) => p.id === recommendedBlogPackage)).toBe(true)
  })
  it('blogpakketten tellen niet mee in de investering', () => {
    expect(investmentSummary('growth').month1).toBe(3348)
  })
})

import { competitorSummary, japiComparable } from './calc'
describe('vergelijking Hey Marketing', () => {
  it('bedragen uit hun voorstel', () => {
    const h = competitorSummary()
    expect(h.setup).toBe(2420)
    expect(h.management).toBe(1760)
    expect(h.month1).toBe(5420)
    expect(h.regular).toBe(4760)
    expect(h.period).toBe(14940)
    expect(h.fees).toBe(5940)
  })
  it('Studio JAPI bij hetzelfde budget van € 3.000, zonder software', () => {
    const j = japiComparable(3000)
    expect(j.month1).toBe(4320)
    expect(j.regular).toBe(4200)
    expect(j.period).toBe(12720)
    expect(j.fees).toBe(3720)
    expect(competitorSummary().period - j.period).toBe(2220)
    expect((competitorSummary().management - j.management) * 12).toBe(6720)
  })
})

describe('opstart gelijk aan 22 uur', () => {
  it('eerste jaar bureaukosten verschil met Hey Marketing', () => {
    const h = competitorSummary(); const j = japiComparable(3000)
    expect(h.setup + h.management * 11 - (j.setup + j.management * 11)).toBe(7260)
  })
})
