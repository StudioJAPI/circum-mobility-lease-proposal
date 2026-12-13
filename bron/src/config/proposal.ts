/**
 * CENTRALE CONFIGURATIE VAN HET VOORSTEL
 * --------------------------------------
 * Alle bedragen, advertentiebudgetten, prognoseaannames en softwarekosten staan hier.
 * Wijzigingen werken automatisch door in prijsoverzichten, grafieken, prognoses,
 * calculators, het dashboard en de investeringsvergelijking.
 *
 * Alle bedragen zijn in euro's, exclusief btw.
 * Dit bestand bevat uitsluitend klantgerichte prijzen. Interne uurberekeningen
 * horen NIET in deze repository thuis.
 */

export type BudgetId = 'growth' | 'accelerate'
export type ChannelId = 'meta' | 'linkedin' | 'google' | 'retargeting'

export const channels: Record<ChannelId, { label: string; short: string }> = {
  meta: { label: 'Meta Advertising', short: 'Meta' },
  linkedin: { label: 'LinkedIn Advertising', short: 'LinkedIn' },
  google: { label: 'Google Search', short: 'Google Search' },
  retargeting: { label: 'Retargeting', short: 'Retargeting' },
}

export const channelOrder: ChannelId[] = ['meta', 'linkedin', 'google', 'retargeting']

export interface BudgetOption {
  id: BudgetId
  name: string
  tagline: string
  description: string
  allocation: Record<ChannelId, number>
}

export const budgets: Record<BudgetId, BudgetOption> = {
  growth: {
    id: 'growth',
    name: 'Growth',
    tagline: 'Gecontroleerd groeien.',
    description:
      'Een geschikte mogelijkheid om gecontroleerd te starten, eerste campagnedata te verzamelen en kansrijke proposities te identificeren.',
    allocation: { meta: 800, linkedin: 650, google: 350, retargeting: 200 },
  },
  accelerate: {
    id: 'accelerate',
    name: 'Accelerate',
    tagline: 'Versneld groeien.',
    description:
      'Een uitgebreidere investering waarmee meer zichtbaarheid, dataverzameling en creatieve experimenten mogelijk zijn.',
    allocation: { meta: 1200, linkedin: 1000, google: 500, retargeting: 300 },
  },
}

export const budgetOrder: BudgetId[] = ['growth', 'accelerate']

/** Eenmalige opstart (inclusief eerste campagne-inrichting en eerste campagnebeheer). */
export const setupItems = [
  { label: 'Strategie en doelgroepanalyse', amount: 300 },
  { label: 'Tracking en server-side inrichting', amount: 750 },
  { label: 'Meta-campagne-inrichting', amount: 275 },
  { label: 'LinkedIn-campagne-inrichting', amount: 275 },
  { label: 'Google Search-campagne-inrichting', amount: 175 },
  { label: 'Rapportageomgeving', amount: 220 },
]

/** Maandelijkse dienstverlening, gerekend vanaf maand 2. */
export const managementItems = [
  { label: 'Meta Advertising', amount: 399 },
  { label: 'LinkedIn Advertising', amount: 399 },
  { label: 'Google Search Advertising', amount: 199 },
  { label: 'Trackingbeheer en datacontrole', amount: 99 },
  { label: 'Strategie, rapportage en projectmanagement', amount: 199 },
]

/** Maand waarin de reguliere beheervergoeding start. */
export const managementStartMonth = 2

/** Initiële samenwerkingsperiode in maanden. */
export const initialPeriodMonths = 3

/** Externe basissoftware (indicatief, voor rekening van Circum Mobility Lease). */
export const softwareItems = [
  { label: 'Google Tag Manager', amount: 0, note: '€0' },
  { label: 'Google Analytics 4', amount: 0, note: '€0' },
  { label: 'Google Consent Mode V2', amount: 0, note: '€0' },
  { label: 'Google Ads-conversietracking', amount: 0, note: '€0 aan afzonderlijke licenties' },
  { label: 'Meta Pixel en Conversions API', amount: 0, note: '€0 aan afzonderlijke licenties' },
  { label: 'LinkedIn Insight Tag en Conversions API', amount: 0, note: '€0 aan afzonderlijke licenties' },
  { label: 'Complianz Premium', amount: 6, note: 'Circa €6' },
  { label: 'TAGGRS Basic', amount: 22, note: 'Vanaf €22' },
]

export const softwareSources = [
  { label: 'Complianz', url: 'https://complianz.io/' },
  { label: 'TAGGRS', url: 'https://taggrs.io/' },
  { label: 'Leadinfo', url: 'https://www.leadinfo.com/' },
]

/** Optionele uitbreidingen. Videopakketten sluiten elkaar uit. */
export type VideoOptionId = 'none' | 'video4' | 'video8'

export const videoOptions: Record<
  VideoOptionId,
  { id: VideoOptionId; label: string; amount: number; includes: string[] }
> = {
  none: { id: 'none', label: 'Geen aanvullende videoproductie', amount: 0, includes: [] },
  video4: {
    id: 'video4',
    label: 'Vier professionele video’s per maand',
    amount: 600,
    includes: ['Conceptontwikkeling', 'Eén gebundeld opnamemoment', 'Professionele montage', 'Korte socialvideo’s'],
  },
  video8: {
    id: 'video8',
    label: 'Acht professionele video’s per maand',
    amount: 900,
    includes: ['Uitgebreidere creatieve planning', 'Gebundelde productie', 'Professionele montage', 'Korte socialvideo’s'],
  },
}

export const videoOrder: VideoOptionId[] = ['none', 'video4', 'video8']

export const leadinfo = { label: 'Leadinfo', amount: 69, note: 'Vanaf €69 per maand' }

/* ------------------------------------------------------------------ */
/* ILLUSTRATIEVE PLANNINGSAANNAMES (geen gemeten resultaten)           */
/* ------------------------------------------------------------------ */

/** Indicatieve CPM-bandbreedtes (kosten per 1.000 vertoningen). */
export const cpmAssumptions: Record<ChannelId, { min: number; max: number; note: string }> = {
  meta: { min: 10, max: 20, note: 'Meta CPM €10–€20' },
  linkedin: { min: 40, max: 80, note: 'LinkedIn CPM €40–€80' },
  // Google Search wordt op klikken ingekocht. Deze bandbreedte is een illustratieve
  // vertoningsbandbreedte (equivalent van €125–€500 per 1.000 vertoningen).
  google: { min: 125, max: 500, note: 'Illustratieve vertoningsbandbreedte' },
  retargeting: { min: 10, max: 20, note: 'Retargeting CPM €10–€20' },
}

/** Indicatieve klikprijzen (CPC). */
export const cpcAssumptions: Record<ChannelId, { min: number; max: number }> = {
  meta: { min: 0.8, max: 2 },
  linkedin: { min: 6, max: 15 },
  google: { min: 3, max: 8 },
  retargeting: { min: 0.8, max: 2 },
}

/** Drie illustratieve leadscenario's. */
export const leadScenarios = [
  { id: 'voorzichtig', label: 'Voorzichtig', clicks: { growth: 600, accelerate: 900 }, conversion: 0.01 },
  { id: 'midden', label: 'Midden', clicks: { growth: 1000, accelerate: 1500 }, conversion: 0.02 },
  { id: 'gunstig', label: 'Gunstig', clicks: { growth: 1475, accelerate: 2210 }, conversion: 0.03 },
] as const

/** Standaardwaarden rendementscalculator (fictief en aanpasbaar). */
export const calculatorDefaults = {
  cpc: 2,
  clickToLead: 0.02,
  qualifiedRate: 0.6,
  closeRate: 0.3333,
  marginPerContract: 1000,
}

/** Fictieve voorbeelddata voor de dashboarddemonstratie. */
export const dashboardDemo: Record<
  BudgetId,
  {
    spend: number
    impressions: number
    clicks: number
    leads: number
    startedForms: number
    halfwayForms: number
    qualified: number
    contracts: number
  }
> = {
  growth: { spend: 2000, impressions: 89000, clicks: 1000, leads: 20, startedForms: 150, halfwayForms: 80, qualified: 12, contracts: 4 },
  accelerate: { spend: 3000, impressions: 134000, clicks: 1500, leads: 30, startedForms: 225, halfwayForms: 120, qualified: 18, contracts: 6 },
}

/** Geverifieerde contactgegevens Studio JAPI (bron: studiojapi.nl). */
export const studioJapi = {
  name: 'Studio JAPI',
  legal: 'Studio JAPI V.O.F.',
  email: 'info@studiojapi.nl',
  phoneDisplay: '+31 6 58 84 71 57',
  phoneHref: '+31658847157',
  city: 'Eindhoven',
  kvk: '97233854',
  website: 'https://studiojapi.nl/',
}

export const client = {
  name: 'Circum Mobility Lease',
  /** Zet op true zodra public/brand/circum-logo.png en circum-logo-wit.png zijn toegevoegd. */
  logoAvailable: true,
  shortName: 'Circum',
  website: 'https://circummobilitylease.nl/',
}

/**
 * JAPIEO: SEO- en GEO-platform van Studio JAPI.
 * Losse, optionele dienst. Wordt NIET meegerekend in de investering van dit voorstel.
 * price: null = prijs in overleg (nog niet vastgesteld).
 */
export const japieo = {
  name: 'JAPIEO',
  price: null as number | null,
  priceNote: 'Prijs in overleg, los van dit voorstel',
}

/**
 * De nieuwe leasetest op circummobilitylease.nl: de centrale actie van de campagne.
 * Vul name en url in zodra de test live staat; tot die tijd wordt een neutrale omschrijving gebruikt.
 */
export const leaseTest = {
  name: null as string | null,
  url: null as string | null,
  label: 'de nieuwe leasetest',
}

/** SEO/GEO-blogpakketten van Studio JAPI (via JAPIEO). Per 28 dagen, exclusief btw. Niet meegeteld in de investering. */
export const blogPackages = [
  { id: 'start', name: 'Start', blogs: 4, price: 199 },
  { id: 'grow', name: 'Grow', blogs: 8, price: 349 },
  { id: 'boost', name: 'Boost', blogs: 12, price: 499 },
  { id: 'pro', name: 'Pro', blogs: 16, price: 649 },
  { id: 'lead', name: 'Lead', blogs: 20, price: 799 },
] as const

export const blogPackagePeriodDays = 28
export const recommendedBlogPackage = 'grow'
export const blogPackageIncludes = [
  'Volledige SEO- en GEO-optimalisatie',
  'Zoekwoordonderzoek',
  'Contentstrategie',
  'Q&A met uw experts',
  'Automatische blogproductie',
  'Publicatieplanning',
  'Rapportages',
]

/**
 * Vergelijking met het voorstel van Hey Marketing (Voorstel Online Marketing, versie 1.0, 30-10-2026).
 * Alleen bedragen en onderdelen die letterlijk in hun voorstel staan. Exclusief btw.
 * Hun voorstel noemt geen bedragen voor externe software; daarom vergelijken we beide zonder software.
 */
export const competitor = {
  enabled: true,
  name: 'Hey Marketing',
  source: 'Voorstel Online Marketing van Hey Marketing, versie 1.0, 30 oktober 2026',
  setup: [
    { label: 'Data en tracking', amount: 660 },
    { label: 'Meta Advertising', amount: 880 },
    { label: 'LinkedIn Advertising', amount: 880 },
  ],
  management: [
    { label: 'Meta Advertising', amount: 660 },
    { label: 'LinkedIn Advertising', amount: 660 },
    { label: 'Strategie en projectmanagement', amount: 440 },
  ],
  adBudget: 3000,
  channels: 'Meta en LinkedIn, plus retargeting via Meta',
  tracking: 'Google Tag Manager, cookiebanner, server-side tracking via Taggrs, Leadinfo en offline conversietracking',
  extras: 'Niet opgenomen',
}
