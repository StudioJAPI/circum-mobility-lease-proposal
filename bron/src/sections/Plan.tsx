import { ArrowRight } from 'lucide-react'
import { BudgetSwitch, Kicker, Note, Reveal, Section } from '../components/ui'
import { budgets } from '../config/proposal'
import { fmtEur } from '../lib/calc'
import { useProposal } from '../state'

const stages = [
  {
    k: 'Zien',
    goal: 'Beslissers maken kennis met Circum en de leasetest.',
    how: 'Herkenbare ondernemerssituaties op LinkedIn en Meta: “Weet u zeker dat uw lease nog de beste keuze is? Doe de test.”',
    measure: 'Bereik, klikratio, kosten per klik',
  },
  {
    k: 'Test doen',
    goal: 'Zoveel mogelijk relevante bezoekers starten en voltooien de test.',
    how: 'Google Search vangt actieve zoekers op. Advertenties linken direct naar de test, niet naar de homepage.',
    measure: 'Test gestart, test afgerond, afhaakmoment',
  },
  {
    k: 'Aanvragen',
    goal: 'Na het testresultaat volgt een offerteaanvraag of gesprek.',
    how: 'Retargeting voor wie de test niet afrondde of na het resultaat niets aanvroeg. Duidelijke vervolgstap op de resultaatpagina.',
    measure: 'Aanvragen, kosten per aanvraag, aandeel beslissers',
  },
  {
    k: 'Optimaliseren',
    goal: 'Sturen op aanvragen die tot gesprekken en contracten leiden.',
    how: 'Met uw terugkoppeling uit het CRM verschuiven we budget naar de campagnes met de beste aanvragen.',
    measure: 'Gekwalificeerde aanvragen, contracten, kosten per contract',
  },
]

const channels = [
  {
    key: 'linkedin' as const,
    name: 'LinkedIn Advertising',
    role: 'Beslissers bereiken op functie',
    text: 'Directeuren, eigenaren en financieel verantwoordelijken zien Circum terwijl ze zakelijk bezig zijn. We testen advertenties naar de leasetest en LinkedIn Lead Gen Forms.',
    formats: 'Single Image Ads, Document Ads, Lead Gen Forms',
    dark: true,
  },
  {
    key: 'meta' as const,
    name: 'Meta Advertising',
    role: 'Bekendheid bij ondernemers',
    text: 'Facebook en Instagram geven groot bereik tegen lage kosten. Ideaal om ondernemers die nog niet zoeken te laten kennismaken met de test.',
    formats: 'Feed, Stories en Reels, carrousels',
    dark: false,
  },
  {
    key: 'google' as const,
    name: 'Google Search',
    role: 'Gevonden worden bij een actieve vraag',
    text: 'Wie zoekt op bijvoorbeeld “zakelijke lease vergelijken” of “financial lease of operational lease”, ziet Circum bovenaan met de test als eerste stap.',
    formats: 'Responsive Search Ads met sitelinks naar de test',
    dark: false,
  },
  {
    key: 'retargeting' as const,
    name: 'Retargeting',
    role: 'Terugkomen na een eerste bezoek',
    text: 'Wie de test startte maar niet afrondde, of het resultaat zag maar niets aanvroeg, krijgt een tweede, relevante boodschap. Alleen met toestemming via de cookiebanner.',
    formats: 'Meta en LinkedIn, op basis van websitebezoek',
    dark: false,
  },
]

const months = [
  { m: 'Maand 1', t: 'Opbouwen', items: ['Kick-off en doelen vastleggen', 'Leasetest en offerteformulier meetbaar maken', 'Tracking, cookiebanner en server-side meting inrichten', 'Advertenties maken en laten goedkeuren', 'Campagnes live zetten en eerste controles'] },
  { m: 'Maand 2', t: 'Leren', items: ['Advertenties en boodschappen tegen elkaar testen', 'Afhaakmomenten in de test analyseren', 'Budget verschuiven naar wat werkt', 'Retargeting starten waar mogelijk', 'Eerste uitgebreide maandrapportage'] },
  { m: 'Maand 3', t: 'Groeien', items: ['Sturen op aanvragen die tot gesprekken leiden', 'Kanalen vergelijken op kwaliteit', 'Nieuwe creatieve invalshoeken testen', 'Commerciële resultaten evalueren', 'Advies over budget en vervolg'] },
]

export function Campaign() {
  return (
    <Section id="campagne" tone="paper" label="De campagne">
      <Kicker no="04">De campagne</Kicker>
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Alles leidt naar de leasetest.</h2>
        <p className="lead lg:col-span-5">Elke advertentie heeft één doel: de juiste ondernemer de test laten doen. Daarna zorgen we dat het resultaat uitmondt in een aanvraag.</p>
      </div>
      <ol className="mt-12 grid gap-4 lg:grid-cols-4">
        {stages.map((s, i) => (
          <Reveal key={s.k} delay={i * 0.05}>
            <li className={`avoid-break relative h-full rounded-xl2 p-6 ${i === 1 ? 'bg-blue text-white' : 'bg-white'}`}>
              <span className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${i === 1 ? 'bg-sun text-ink' : 'bg-blue text-white'}`}>{i + 1}</span>
              <p className="mt-4 text-xl font-medium">{s.k}</p>
              <p className={`mt-2 font-medium ${i === 1 ? 'text-white' : 'text-ink'}`}>{s.goal}</p>
              <p className={`mt-3 text-sm ${i === 1 ? 'text-white/85' : 'text-ink/70'}`}>{s.how}</p>
              <p className={`mt-4 border-t pt-3 text-xs ${i === 1 ? 'border-white/25 text-white/80' : 'border-line text-mute'}`}>We meten: {s.measure}</p>
              {i < 3 && <ArrowRight className="absolute -right-3 top-10 z-10 hidden h-6 w-6 rounded-full bg-sun p-1 text-ink lg:block" aria-hidden />}
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

export function Channels() {
  const { budget } = useProposal()
  const alloc = budgets[budget].allocation
  return (
    <Section id="kanalen" tone="white" label="Kanalen">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <Kicker no="05">Kanalen</Kicker>
          <h2 className="h2">Drie kanalen plus retargeting.</h2>
          <p className="lead mt-5">Het maandbudget per kanaal wisselt mee met uw keuze.</p>
        </div>
        <BudgetSwitch />
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {channels.map((c, i) => (
          <Reveal key={c.key} delay={(i % 2) * 0.05}>
            <article className={`avoid-break flex h-full flex-col rounded-xl2 p-7 ${c.dark ? 'bg-ink text-white' : 'bg-paper'}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`text-sm font-semibold ${c.dark ? 'text-sun' : 'text-blue'}`}>{c.role}</p>
                  <h3 className="h3 mt-1">{c.name}</h3>
                </div>
                <div className="text-right">
                  <p className="num text-2xl font-medium">{fmtEur(alloc[c.key])}</p>
                  <p className={`text-xs ${c.dark ? 'text-white/70' : 'text-mute'}`}>per maand</p>
                </div>
              </div>
              <p className={`mt-4 ${c.dark ? 'text-white/85' : 'text-ink/75'}`}>{c.text}</p>
              <p className={`mt-auto pt-5 text-sm ${c.dark ? 'text-white/70' : 'text-mute'}`}>Formats: {c.formats}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Note className="mt-6">Is de retargetingdoelgroep nog te klein, dan gaat dat budget tijdelijk naar de andere kanalen. Advertenties voor lease kunnen onder speciale categorieën vallen; we gebruiken alleen targeting die is toegestaan.</Note>
      <p className="mt-6 text-ink/75">Ons beheer omvat per maand tot zes nieuwe statische advertenties, teksten, A/B-tests, budgetbewaking en wekelijkse bijsturing.</p>
    </Section>
  )
}

export function Roadmap() {
  return (
    <Section id="plan" tone="paper" label="De eerste 90 dagen">
      <Kicker no="06">Groeiplan</Kicker>
      <h2 className="h2 max-w-2xl">De eerste 90 dagen.</h2>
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
            {i < 2 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-sun p-1 text-ink lg:block" aria-hidden />}
          </div>
        ))}
      </div>
      <p className="mt-6 text-ink/75">Na drie maanden evalueren we samen en besluiten we of het budget zo blijft, omhoog gaat of anders verdeeld wordt.</p>
    </Section>
  )
}
