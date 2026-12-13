import { useState } from 'react'
import { Chapter, Note, Reveal, Section } from '../components/ui'

const stages = [
  {
    key: 'DISCOVER',
    nl: 'Zichtbaarheid',
    goal: 'Zakelijke eindbeslissers maken kennis met Circum Mobility Lease.',
    activities: ['Herkenbare ondernemerssituaties', 'Sterke creatieve uitingen', 'Relevante zakelijke boodschappen'],
    formats: ['Meta feed- en storyadvertenties', 'LinkedIn Single Image Ads', 'Korte video (optioneel)'],
    measure: ['Bereik en vertoningen', 'Frequentie', 'Klikratio', 'Videoweergaven'],
    optimize: ['Creatieve varianten vergelijken', 'Doelgroepen verfijnen op beslissersrollen'],
  },
  {
    key: 'CONSIDER',
    nl: 'Vertrouwen',
    goal: 'We leggen uit hoe de dienstverlening werkt, welke voordelen onafhankelijk advies kan bieden en wat ondernemers kunnen verwachten.',
    activities: ['Uitleg van de werkwijze in vier stappen', 'De mensen achter Circum zichtbaar maken', 'Retargeting waar toegestaan'],
    formats: ['Carrousels', 'LinkedIn Document Ads', 'Retargetingadvertenties'],
    measure: ['Websitebezoeken', 'Bezoek offertepagina', 'Betrokkenheid', 'Terugkerende bezoekers'],
    optimize: ['Landingspagina’s per segment', 'Boodschap afstemmen op fase in het beslisproces'],
  },
  {
    key: 'CONVERT',
    nl: 'Aanvragen',
    goal: 'We stimuleren geïnteresseerde zakelijke beslissers om een offerteaanvraag te doen of contact op te nemen.',
    activities: ['Google Search op actieve zoekintentie', 'Duidelijke offerte-CTA’s', 'LinkedIn Lead Gen Forms testen'],
    formats: ['Responsive Search Ads', 'Lead Gen Forms', 'Conversiecampagnes'],
    measure: ['Gestarte en afgeronde aanvragen', 'Kosten per aanvraag', 'Conversiepercentage'],
    optimize: ['Uitval in het formulier analyseren', 'Biedstrategie bijsturen op aanvraagkwaliteit'],
  },
  {
    key: 'OPTIMIZE',
    nl: 'Commerciële waarde',
    goal: 'We analyseren aanvragen, leadkwaliteit, campagneprestaties en waar mogelijk afgesloten leasecontracten.',
    activities: ['Leadkwalificatie met Circum', 'CRM-terugkoppeling waar mogelijk', 'Budget verschuiven naar wat werkt'],
    formats: ['Offline conversies', 'Gekwalificeerde-leadsignalen naar platformen (waar toegestaan)'],
    measure: ['Gekwalificeerde aanvragen', 'Aandeel beslissers', 'Afgesloten contracten', 'Kosten per contract'],
    optimize: ['Optimaliseren op commerciële waarde in plaats van volume'],
  },
]

export function Strategy() {
  const [i, setI] = useState(0)
  const s = stages[i]
  return (
    <Section id="strategie" tone="white" label="Marketingstrategie">
      <Chapter no="06" title="Onze marketingstrategie" />
      <div className="grid gap-10 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Een funnel die niet stopt bij een klik of een ingevuld formulier.</h2>
        <p className="text-[17px] leading-relaxed text-ink/75 lg:col-span-5 lg:pt-3">
          Vier fasen, van eerste kennismaking tot commerciële waarde. Iedere fase heeft een eigen doel, eigen formats en eigen meetpunten. Retargeting zetten we aanvullend in wanneer toestemming, platformregels en doelgroepomvang dit toelaten.
        </p>
      </div>

      <div className="no-print mt-14 grid grid-cols-2 gap-2 md:grid-cols-4" role="tablist" aria-label="Funnelfasen">
        {stages.map((st, idx) => (
          <button
            key={st.key}
            role="tab"
            aria-selected={i === idx}
            onClick={() => setI(idx)}
            className={`relative px-5 py-6 text-left transition-colors ${i === idx ? 'bg-blue text-white' : 'bg-paper hover:bg-blue-soft'}`}
            style={{ clipPath: idx < 3 ? 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)' : undefined }}
          >
            <span className="font-display text-sm opacity-70">0{idx + 1}</span>
            <span className="mt-1 block text-lg font-bold tracking-wide">{st.key}</span>
            <span className="text-sm opacity-80">{st.nl}</span>
          </button>
        ))}
      </div>

      <div className="no-print mt-2 border border-line p-6 sm:p-10">
        <StageBody s={s} />
      </div>

      <div className="print-only mt-6">
        {stages.map((st) => (
          <div key={st.key} className="avoid-break border-t border-line py-4">
            <p className="font-bold">
              {st.key} – {st.nl}
            </p>
            <StageBody s={st} />
          </div>
        ))}
      </div>
    </Section>
  )
}

function StageBody({ s }: { s: (typeof stages)[number] }) {
  const cols: [string, string[]][] = [
    ['Marketingactiviteiten', s.activities],
    ['Advertentieformats', s.formats],
    ['Meetbare resultaten', s.measure],
    ['Optimalisatie', s.optimize],
  ]
  return (
    <Reveal>
      <p className="eyebrow text-blue">Doelstelling</p>
      <p className="mt-2 max-w-3xl text-xl font-medium leading-snug sm:text-2xl">{s.goal}</p>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {cols.map(([t, items]) => (
          <div key={t}>
            <p className="eyebrow text-mute">{t}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {items.map((x) => (
                <li key={x} className="border-t border-line pt-2">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

export function StrategyNote() {
  return <Note>Formats en meetpunten worden in de kick-off afgestemd op het daadwerkelijke offerteproces van Circum Mobility Lease.</Note>
}
