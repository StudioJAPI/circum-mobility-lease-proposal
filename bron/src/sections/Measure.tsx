import { Funnel, FunnelChart, LabelList, ResponsiveContainer, Tooltip } from 'recharts'
import { BudgetSwitch, Fictive, Kicker, Note, Section } from '../components/ui'
import { dashboardDemo } from '../config/proposal'
import { fmtEur, fmtNum } from '../lib/calc'
import { useProposal } from '../state'

const steps = ['Advertentie', 'Websitebezoek', 'Offerteaanvraag', 'Gesprek of offerte', 'Contract']
const kpis = [
  ['Belangrijkst', 'Contracten en gekwalificeerde aanvragen, en wat die per stuk kosten.'],
  ['Daarna', 'Aantal aanvragen, kosten per aanvraag en waar bezoekers afhaken.'],
  ['Ondersteunend', 'Bereik, klikken en klikprijs. Handig om bij te sturen, maar nooit het doel.'],
]

export function Measure() {
  const { budget } = useProposal()
  const d = dashboardDemo[budget]
  const funnel = [
    { name: 'Klikken', value: d.clicks, fill: '#3333FF' },
    { name: 'Formulier gestart', value: d.startedForms, fill: '#30A9FF' },
    { name: 'Aanvragen', value: d.leads, fill: '#FFCE59' },
    { name: 'Gekwalificeerd', value: d.qualified, fill: '#2020D8' },
    { name: 'Contracten', value: d.contracts, fill: '#181818' },
  ]
  return (
    <Section id="meten" tone="white" label="Meten">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker no="04">Meten wat telt</Kicker>
          <h2 className="h2">Van advertentie tot contract in beeld.</h2>
          <p className="lead mt-6">
            We meten niet alleen klikken, maar volgen een aanvraag tot het moment dat er een contract ligt. Zo weet u welk kanaal echt iets oplevert.
          </p>
        </div>
        <div className="lg:col-span-7">
          <ol className="flex flex-wrap items-center gap-2">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className={`rounded-full px-4 py-2 text-sm font-medium ${i === steps.length - 1 ? 'bg-blue text-white' : 'bg-paper'}`}>{s}</span>
                {i < steps.length - 1 && <span className="text-mute" aria-hidden>›</span>}
              </li>
            ))}
          </ol>
          <div className="mt-8 space-y-3">
            {kpis.map(([t, d2], i) => (
              <div key={t} className="flex gap-4 rounded-xl2 bg-paper p-5">
                <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${i === 0 ? 'bg-blue' : i === 1 ? 'bg-blue-sky' : 'bg-sun'}`} aria-hidden />
                <p><strong className="font-semibold">{t}:</strong> <span className="text-ink/75">{d2}</span></p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-mute">
            Techniek: Google Tag Manager, GA4, Complianz met Consent Mode V2, Meta Pixel en LinkedIn Insight Tag met server-side koppeling via TAGGRS, en waar mogelijk een koppeling met uw CRM. Alleen met toestemming van de bezoeker en zonder persoonsgegevens naar de platformen.
          </p>
        </div>
      </div>

      <div className="mt-16 rounded-xl2 bg-paper p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="h3">Zo ziet uw maandrapportage eruit</p>
            <div className="mt-2"><Fictive /></div>
          </div>
          <BudgetSwitch />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Advertentiebudget', fmtEur(d.spend)],
              ['Aanvragen', fmtNum(d.leads)],
              ['Kosten per aanvraag', fmtEur(d.spend / d.leads)],
              ['Gekwalificeerd', fmtNum(d.qualified)],
              ['Contracten', fmtNum(d.contracts)],
              ['Kosten per contract', fmtEur(d.spend / d.contracts)],
            ].map(([l, v]) => (
              <div key={l} className="rounded-xl2 bg-white p-5">
                <p className="text-xs text-mute">{l}</p>
                <p className="num mt-1 text-2xl font-medium">{v}</p>
              </div>
            ))}
          </div>
          <div className="h-72 rounded-xl2 bg-white p-4">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip formatter={(v) => fmtNum(Number(v))} contentStyle={{ borderRadius: 12, border: '1px solid #E4E4E4', fontSize: 12 }} />
                <Funnel dataKey="value" data={funnel} isAnimationActive lastShapeType="rectangle">
                  <LabelList position="right" fill="#181818" stroke="none" dataKey="name" fontSize={12} />
                  <LabelList position="center" fill="#fff" stroke="none" dataKey="value" fontSize={12} />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>
        <Note className="mt-6">Alle cijfers in dit voorbeeld zijn verzonnen. Elke maand bespreken we wat werkte, wat beter kan en wat we de volgende maand doen.</Note>
      </div>
    </Section>
  )
}
