import { Funnel, FunnelChart, LabelList, ResponsiveContainer, Tooltip } from 'recharts'
import { BudgetSwitch, Fictive, Kicker, Note, Section } from '../components/ui'
import { dashboardDemo } from '../config/proposal'
import { fmtEur, fmtNum } from '../lib/calc'
import { useProposal } from '../state'

const tools = [
  { g: 'Meten', items: [
    ['Google Tag Manager', 'Centrale plek voor alle metingen op de website.'],
    ['Google Analytics 4', 'Websitebezoek, verkeersbronnen en testverloop.'],
    ['UTM-parameters', 'Laten zien uit welke campagne elke bezoeker komt.'],
  ] },
  { g: 'Privacy', items: [
    ['Complianz Premium', 'Cookiebanner en toestemmingsbeheer in WordPress.'],
    ['Google Consent Mode V2', 'Google-metingen volgen de keuze van de bezoeker.'],
  ] },
  { g: 'Advertentieplatformen', items: [
    ['Meta Pixel en Conversions API', 'Testdeelnames en aanvragen terugkoppelen aan Meta.'],
    ['LinkedIn Insight Tag en Conversions API', 'Testdeelnames en aanvragen terugkoppelen aan LinkedIn.'],
    ['Google Ads-conversietracking', 'Resultaten van zoekadvertenties meten.'],
  ] },
  { g: 'Betrouwbaar en commercieel', items: [
    ['TAGGRS', 'Server-side tracking: betrouwbaarder meten, minder dataverlies.'],
    ['CRM-koppeling', 'Leadstatus (gesprek, offerte, contract) terug naar de campagnes.'],
    ['Rapportageomgeving', 'Alle resultaten overzichtelijk op één plek.'],
  ] },
]

const events = ['Advertentieklik', 'Test gestart', 'Test afgerond', 'Resultaat bekeken', 'Offerteaanvraag', 'Beslisser bevestigd', 'Offerte of gesprek', 'Contract']

const kpis = [
  ['Primair', 'Contracten, gekwalificeerde aanvragen en de kosten per stuk. Aandeel aanvragen van beslissers.', 'bg-blue text-white'],
  ['Conversie', 'Testdeelnames, afgeronde tests, aanvragen, kosten per aanvraag en afhaakmomenten.', 'bg-blue-soft text-ink'],
  ['Ondersteunend', 'Bereik, vertoningen, klikken, klikratio en klikprijs. Handig om bij te sturen, nooit het doel.', 'bg-paper text-ink'],
]

export function Tracking() {
  return (
    <Section id="meten" tone="white" label="Meten en tools">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Kicker no="07">Meten en tools</Kicker>
          <h2 className="h2">Van advertentie tot contract in beeld.</h2>
        </div>
        <p className="lead lg:col-span-5 lg:pt-10">We meten niet alleen klikken, maar volgen elke deelnemer van de leasetest tot het moment dat er een contract ligt.</p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {tools.map((grp) => (
          <div key={grp.g} className="avoid-break rounded-xl2 bg-paper p-6">
            <p className="text-sm font-semibold text-blue">{grp.g}</p>
            <ul className="mt-4 space-y-4">
              {grp.items.map(([t, d]) => (
                <li key={t}>
                  <p className="font-medium">{t}</p>
                  <p className="text-sm text-mute">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <p className="h3">Wat we meten in de leasetest</p>
        <ol className="mt-5 flex flex-wrap items-center gap-2">
          {events.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className={`rounded-full px-4 py-2 text-sm font-medium ${i >= 5 ? 'bg-ink text-white' : i >= 1 && i <= 3 ? 'bg-sun text-ink' : 'bg-paper'}`}>{s}</span>
              {i < events.length - 1 && <span className="text-mute" aria-hidden>›</span>}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-mute">Geel: stappen in de test. Zwart: commerciële stappen uit uw CRM. Zo zien we precies waar deelnemers afhaken en wat te verbeteren is.</p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {kpis.map(([t, d, cls]) => (
          <div key={t} className={`avoid-break rounded-xl2 p-6 ${cls}`}>
            <p className="font-semibold">{t}</p>
            <p className="mt-2 text-[15px] opacity-90">{d}</p>
          </div>
        ))}
      </div>
      <Note className="mt-6">
        We meten alleen met toestemming van de bezoeker. Server-side meting gebruiken we nooit om een geweigerde toestemming te omzeilen, en we delen geen aanvraag- of financiële gegevens met advertentieplatformen. De inrichting laten we technisch en juridisch toetsen. Voor dit voorstel is niets aan uw website of accounts veranderd.
      </Note>
    </Section>
  )
}

export function Quality() {
  const levels = [
    ['Aanvraag', 'Iemand heeft de test gedaan en contact opgenomen of een offerte aangevraagd.'],
    ['Gekwalificeerde aanvraag', 'Een onderneming met een concrete leasebehoefte, en een beslisser of beïnvloeder als contactpersoon.'],
    ['Commercieel resultaat', 'Een adviestraject, offerte of afgesloten contract.'],
  ]
  return (
    <Section tone="ink" label="Leadkwaliteit">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker light>Leadkwaliteit</Kicker>
          <h2 className="h2">Niet hoeveel aanvragen. Wel welke.</h2>
          <p className="mt-6 text-lg text-white/75">
            We beoordelen aanvragen samen met u op drie niveaus. De exacte criteria stellen we in de kick-off vast. Zo leren de campagnes welke deelnemers echt waardevol zijn.
          </p>
        </div>
        <ol className="space-y-3 lg:col-span-7">
          {levels.map(([t, d], i) => (
            <li key={t} className="flex gap-5 rounded-xl2 bg-white/[0.08] p-6" style={{ marginLeft: `${i * 6}%` }}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold ${i === 2 ? 'bg-sun text-ink' : 'bg-white text-ink'}`}>{i + 1}</span>
              <div>
                <p className="text-lg font-medium">{t}</p>
                <p className="mt-1 text-white/75">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export function Reporting() {
  const { budget } = useProposal()
  const d = dashboardDemo[budget]
  const raw = [
    { name: 'Klikken', value: d.clicks, fill: '#3333FF' },
    { name: 'Test gestart', value: d.startedForms, fill: '#30A9FF' },
    { name: 'Test afgerond', value: d.halfwayForms, fill: '#8FCBFF' },
    { name: 'Aanvragen', value: d.leads, fill: '#FFCE59' },
    { name: 'Gekwalificeerd', value: d.qualified, fill: '#2020D8' },
    { name: 'Contracten', value: d.contracts, fill: '#181818' },
  ]
  const funnel = raw.map((r) => ({ ...r, label: `${r.name}: ${fmtNum(r.value)}` }))
  return (
    <Section id="rapportage" tone="paper" label="Rapportage">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <Kicker no="08">Rapportage</Kicker>
          <h2 className="h2">Elke maand helder wat het oplevert.</h2>
          <p className="lead mt-5">Wekelijks controleren en bijsturen we. Elke maand bespreken we de resultaten in een rapportage en een kort gesprek: wat werkte, wat beter kan en wat we gaan doen.</p>
        </div>
        <BudgetSwitch />
      </div>
      <div className="mt-10 rounded-xl2 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-medium">Voorbeeld maandrapportage</p>
          <Fictive />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Advertentiebudget', fmtEur(d.spend)],
              ['Vertoningen', fmtNum(d.impressions)],
              ['Testdeelnames', fmtNum(d.startedForms)],
              ['Aanvragen', fmtNum(d.leads)],
              ['Kosten per aanvraag', fmtEur(d.spend / d.leads)],
              ['Gekwalificeerd', fmtNum(d.qualified)],
              ['Contracten', fmtNum(d.contracts)],
              ['Kosten per contract', fmtEur(d.spend / d.contracts)],
            ].map(([l, v]) => (
              <div key={l} className="rounded-xl2 bg-paper p-4">
                <p className="text-xs text-mute">{l}</p>
                <p className="num mt-1 text-xl font-medium">{v}</p>
              </div>
            ))}
          </div>
          <div className="h-80 rounded-xl2 bg-paper p-4">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip formatter={(v) => fmtNum(Number(v))} contentStyle={{ borderRadius: 12, border: '1px solid #E4E4E4', fontSize: 12 }} />
                <Funnel dataKey="value" data={funnel} isAnimationActive lastShapeType="rectangle">
                  <LabelList position="right" fill="#181818" stroke="none" dataKey="label" fontSize={12} />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>
        <Note className="mt-6">Alle cijfers in dit voorbeeld zijn verzonnen. Het is een voorbeeld van de rapportage, geen bestaand dashboard.</Note>
      </div>
    </Section>
  )
}
