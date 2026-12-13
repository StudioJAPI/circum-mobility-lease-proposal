import { ArrowRight } from 'lucide-react'
import { BudgetSwitch, Kicker, Note, Reveal, Section } from '../components/ui'
import { budgets } from '../config/proposal'
import { fmtEur } from '../lib/calc'
import { useProposal } from '../state'

const channels = [
  {
    key: 'linkedin' as const,
    name: 'LinkedIn',
    role: 'Beslissers bereiken op functie',
    text: 'Directeuren, eigenaren en financieel verantwoordelijken zien Circum terwijl ze zakelijk bezig zijn. Hier sturen we vooral op de kwaliteit van de aanvraag.',
  },
  {
    key: 'meta' as const,
    name: 'Meta (Facebook en Instagram)',
    role: 'Bekend worden bij ondernemers',
    text: 'Groot bereik voor een lage prijs. Herkenbare ondernemerssituaties zorgen dat Circum blijft hangen.',
  },
  {
    key: 'google' as const,
    name: 'Google Search',
    role: 'Gevonden worden bij een actieve vraag',
    text: 'Wie zoekt op bijvoorbeeld “zakelijke lease vergelijken”, ziet Circum bovenaan. Dit zijn de warmste bezoekers.',
  },
  {
    key: 'retargeting' as const,
    name: 'Retargeting',
    role: 'Terugkomen na een eerste bezoek',
    text: 'Wie de website bezocht maar nog niets aanvroeg, krijgt een tweede, relevante boodschap. Alleen met toestemming via de cookiebanner.',
  },
]

const months = [
  {
    m: 'Maand 1',
    t: 'Opbouwen',
    items: ['Kick-off en doelen vastleggen', 'Tracking en cookiebanner inrichten', 'Advertenties maken en laten goedkeuren', 'Campagnes live zetten'],
  },
  {
    m: 'Maand 2',
    t: 'Leren',
    items: ['Advertenties testen tegen elkaar', 'Budget verschuiven naar wat werkt', 'Kwaliteit van aanvragen samen bespreken', 'Eerste maandrapportage'],
  },
  {
    m: 'Maand 3',
    t: 'Groeien',
    items: ['Sturen op aanvragen die tot gesprekken leiden', 'Nieuwe boodschappen testen', 'Kanalen vergelijken op resultaat', 'Advies over het vervolg'],
  },
]

export function Plan() {
  const { budget } = useProposal()
  const alloc = budgets[budget].allocation
  return (
    <>
      <Section id="plan" tone="white" label="Het plan">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Kicker no="03">Het plan</Kicker>
            <h2 className="h2">Drie kanalen die elkaar versterken.</h2>
            <p className="lead mt-5">Eerst gezien worden, dan gevonden worden, dan een aanvraag. Het budget per kanaal hieronder wisselt mee met uw keuze.</p>
          </div>
          <BudgetSwitch />
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {channels.map((c, i) => (
            <Reveal key={c.key} delay={(i % 2) * 0.06}>
              <article className={`avoid-break h-full rounded-xl2 p-7 ${c.key === 'linkedin' ? 'bg-blue text-white' : 'bg-paper'}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-sm font-semibold ${c.key === 'linkedin' ? 'text-sun' : 'text-blue'}`}>{c.role}</p>
                    <h3 className="h3 mt-1">{c.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="num text-2xl font-medium">{fmtEur(alloc[c.key])}</p>
                    <p className={`text-xs ${c.key === 'linkedin' ? 'text-white/70' : 'text-mute'}`}>per maand</p>
                  </div>
                </div>
                <p className={`mt-4 ${c.key === 'linkedin' ? 'text-white/85' : 'text-ink/70'}`}>{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Note className="mt-6">Is de retargetingdoelgroep nog te klein, dan gaat dat budget tijdelijk naar de andere kanalen. Wat we per platform mogen targeten voor lease controleren we vooraf.</Note>
      </Section>

      <Section tone="paper" label="De eerste 90 dagen">
        <Kicker>De eerste 90 dagen</Kicker>
        <h2 className="h2 max-w-2xl">Zo pakken we het aan.</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {months.map((m, i) => (
            <div key={m.m} className="avoid-break relative rounded-xl2 bg-white p-7">
              <p className="text-sm text-mute">{m.m}</p>
              <p className="h3 mt-1">{m.t}</p>
              <ul className="mt-5 space-y-3">
                {m.items.map((x) => (
                  <li key={x} className="flex gap-3 text-[15px]">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
              {i < 2 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-sun p-1 lg:block" aria-hidden />}
            </div>
          ))}
        </div>
        <p className="mt-6 text-ink/70">Na drie maanden evalueren we samen en besluiten we of het budget zo blijft, omhoog gaat of anders verdeeld wordt.</p>
      </Section>
    </>
  )
}
