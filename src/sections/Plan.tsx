import { useState } from 'react'
import { Chapter, Section } from '../components/ui'

const months = [
  {
    code: 'BUILD',
    m: 'Maand 1',
    sub: 'Het neerzetten van de strategische en technische basis.',
    items: ['Strategische kick-off', 'Eigen marktverkenning', 'Doelgroepanalyse', 'Vaststellen van commerciële doelstellingen', 'Websitecontrole', 'Technische trackinginrichting', 'Advertentieaccounts controleren', 'Creatieve conceptontwikkeling', 'Campagne-inrichting', 'Conversies testen', 'Campagnes lanceren na goedkeuring', 'Eerste campagnecontroles'],
  },
  {
    code: 'LEARN',
    m: 'Maand 2',
    sub: 'Leren van de eerste resultaten.',
    items: ['Campagneresultaten analyseren', 'Advertentievarianten testen', 'Budgetten optimaliseren', 'Leadkwaliteit onderzoeken', 'Aanvraagproces analyseren', 'Retargeting inzetten waar haalbaar', 'Campagneverbeteringen doorvoeren', 'Eerste uitgebreide rapportage'],
  },
  {
    code: 'GROW',
    m: 'Maand 3',
    sub: 'Succesvolle campagnes verder ontwikkelen.',
    items: ['Beter presterende campagnes verder optimaliseren', 'Optimaliseren op commercieel relevante aanvragen', 'Leadkwaliteit per kanaal vergelijken', 'Commerciële resultaten evalueren', 'Nieuwe creatieve concepten testen', 'Aanvullende groeikansen onderzoeken', 'Adviseren over toekomstige budgetverdeling'],
  },
]

export function Plan() {
  const [i, setI] = useState(0)
  return (
    <Section id="groeiplan" tone="ink" label="Groeiplan 90 dagen">
      <Chapter no="21" title="Het groeiplan voor de eerste 90 dagen" dark />
      <h2 className="h2 max-w-4xl">Bouwen. Leren. Groeien.</h2>
      <div className="no-print relative mt-14">
        <div className="absolute left-0 right-0 top-[22px] h-px bg-white/20" aria-hidden />
        <div className="absolute left-0 top-[21px] h-[3px] bg-lilac transition-all duration-500" style={{ width: `${((i + 1) / 3) * 100}%` }} aria-hidden />
        <div className="relative grid grid-cols-3" role="tablist">
          {months.map((m, idx) => (
            <button key={m.code} role="tab" aria-selected={i === idx} onClick={() => setI(idx)} className="text-left">
              <span className={`flex h-11 w-11 items-center justify-center font-display text-sm ${idx <= i ? 'bg-lilac text-ink' : 'bg-ink text-white ring-1 ring-white/30'}`}>{idx + 1}</span>
              <span className={`mt-4 block text-2xl font-bold tracking-wide sm:text-4xl ${i === idx ? 'text-white' : 'text-white/40'}`}>{m.code}</span>
              <span className="text-sm text-white/60">{m.m}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="no-print mt-10 grid gap-8 border-t border-white/15 pt-8 lg:grid-cols-12">
        <p className="text-2xl font-medium leading-snug lg:col-span-4">{months[i].sub}</p>
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
          {months[i].items.map((x, k) => (
            <li key={x} className="flex gap-3 border-b border-white/10 py-2.5 text-white/85">
              <span className="font-display text-xs text-lilac">{String(k + 1).padStart(2, '0')}</span>
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div className="print-only mt-6 space-y-4">
        {months.map((m) => (
          <div key={m.code} className="avoid-break">
            <p className="font-bold">{m.m} – {m.code}: {m.sub}</p>
            <p className="text-sm">{m.items.join(' · ')}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 border border-lilac/40 p-6 sm:p-8">
        <p className="eyebrow text-lilac">Na 90 dagen</p>
        <p className="mt-2 text-lg">
          Gezamenlijke evaluatie: we bepalen of de huidige investering passend is of dat verdere opschaling interessant wordt.
        </p>
      </div>
    </Section>
  )
}
