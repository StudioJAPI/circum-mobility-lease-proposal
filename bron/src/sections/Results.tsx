import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BudgetSwitch, Kicker, Note, Section } from '../components/ui'
import { budgets, calculatorDefaults, channelOrder, channels, type ChannelId } from '../config/proposal'
import { adBudget, calculate, clicksRange, fmtClickRange, fmtEur, fmtNum, fmtNum1, fmtRange, impressionsRange, scenarioResults, totalClicks, totalImpressions } from '../lib/calc'
import { useProposal } from '../state'

const color: Record<ChannelId, string> = { linkedin: '#181818', meta: '#3333FF', google: '#30A9FF', retargeting: '#FFCE59' }
const tt = { borderRadius: 12, border: '1px solid #E4E4E4', fontSize: 12 }

export function Forecast() {
  const { budget } = useProposal()
  const b = budgets[budget]
  const pie = channelOrder.map((c) => ({ name: channels[c].short, value: b.allocation[c], key: c }))
  const bars = channelOrder.map((c) => ({ name: channels[c].short, Growth: budgets.growth.allocation[c], Accelerate: budgets.accelerate.allocation[c] }))
  const sc = scenarioResults(budget)
  return (
    <Section id="resultaat" tone="white" label="Budget en prognose">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <Kicker no="09">Budget en prognose</Kicker>
          <h2 className="h2">Wat het budget kan opleveren.</h2>
          <p className="lead mt-5">Rekenvoorbeelden op basis van gangbare advertentieprijzen. Na de eerste maand werken we met uw echte cijfers.</p>
        </div>
        <BudgetSwitch />
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <div className="avoid-break rounded-xl2 bg-paper p-6 lg:col-span-5">
          <p className="font-medium">Verdeling {b.name}</p>
          <div className="relative mx-auto mt-2 h-56 max-w-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pie} dataKey="value" nameKey="name" innerRadius="64%" outerRadius="96%" paddingAngle={2} stroke="none">
                  {pie.map((p) => <Cell key={p.key} fill={color[p.key]} />)}
                </Pie>
                <Tooltip formatter={(v) => fmtEur(Number(v))} contentStyle={tt} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="num text-2xl font-medium">{fmtEur(adBudget(budget))}</span>
              <span className="text-xs text-mute">per maand</span>
            </div>
          </div>
          <ul className="mt-3 space-y-1.5 text-sm">
            {channelOrder.map((c) => (
              <li key={c} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: color[c] }} />{channels[c].label}</span>
                <span className="num">{fmtEur(b.allocation[c])}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="avoid-break rounded-xl2 bg-paper p-6 lg:col-span-7">
          <p className="font-medium">Growth en Accelerate per kanaal</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bars} layout="vertical" margin={{ left: 8, right: 12 }}>
                <CartesianGrid horizontal={false} stroke="#E4E4E4" />
                <XAxis type="number" tickFormatter={(v) => `€${v}`} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={92} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => fmtEur(Number(v))} contentStyle={tt} cursor={{ fill: 'rgba(51,51,255,0.06)' }} />
                <Bar dataKey="Growth" fill={budget === 'growth' ? '#3333FF' : '#B9BAFF'} barSize={12} radius={[0, 6, 6, 0]} />
                <Bar dataKey="Accelerate" fill={budget === 'accelerate' ? '#181818' : '#BDBDBD'} barSize={12} radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 flex gap-5 text-xs text-mute">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-blue" /> Growth</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-ink" /> Accelerate</span>
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl2 bg-paper p-6">
          <p className="text-sm text-mute">Vertoningen per maand</p>
          <p className="num mt-2 text-3xl font-medium">{fmtRange(totalImpressions(budget), 1000)}</p>
        </div>
        <div className="rounded-xl2 bg-paper p-6">
          <p className="text-sm text-mute">Klikken naar de leasetest</p>
          <p className="num mt-2 text-3xl font-medium">{fmtClickRange(totalClicks(budget))}</p>
        </div>
        <div className="rounded-xl2 bg-blue p-6 text-white">
          <p className="text-sm text-white/85">Aanvragen per maand</p>
          <p className="num mt-2 text-3xl font-medium">{sc[0].roundedLeads} tot {sc[2].roundedLeads}</p>
          <p className="mt-1 text-sm text-white/85">Middenscenario: circa {sc[1].roundedLeads}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="overflow-x-auto">
          <p className="font-medium">Per kanaal ({b.name})</p>
          <table className="tbl mt-3 w-full min-w-[420px] text-sm">
            <thead><tr><th>Kanaal</th><th className="!text-right">Vertoningen</th><th className="!text-right">Klikken</th></tr></thead>
            <tbody>
              {channelOrder.map((c) => (
                <tr key={c}>
                  <td>{channels[c].short}</td>
                  <td className="num text-right">{fmtRange(impressionsRange(budget, c))}</td>
                  <td className="num text-right">{fmtRange(clicksRange(budget, c))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto">
          <p className="font-medium">Drie scenario’s ({b.name})</p>
          <table className="tbl mt-3 w-full min-w-[420px] text-sm">
            <thead><tr><th>Scenario</th><th className="!text-right">Klikken</th><th className="!text-right">Aanvragen</th><th className="!text-right">Advertentiekosten per aanvraag</th></tr></thead>
            <tbody>
              {sc.map((s) => (
                <tr key={s.id} className={s.id === 'midden' ? 'font-semibold' : ''}>
                  <td>{s.label} ({fmtNum(s.conversion * 100)}%)</td>
                  <td className="num text-right">{fmtNum(s.clicks)}</td>
                  <td className="num text-right">{s.roundedLeads}</td>
                  <td className="num text-right">{s.adCostPerLead ? fmtEur(s.adCostPerLead) : 'n.v.t.'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Note className="mt-6">
        Illustratieve rekenvoorbeelden, geen garantie. Aannames: CPM Meta en retargeting € 10 tot € 20, LinkedIn € 40 tot € 80; klikprijs Meta € 0,80 tot € 2, LinkedIn € 6 tot € 15, Google € 3 tot € 8; 1 tot 3 procent van de klikken doet een aanvraag. Vertoningen zijn geen unieke personen en niet iedere aanvraag komt van een beslisser. Een hoger budget geeft meer ruimte, maar geen evenredig hoger resultaat.
      </Note>
    </Section>
  )
}

function Slider({ id, label, value, min, max, step, onChange, display }: { id: string; label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; display: string }) {
  return (
    <div className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm text-white/85">{label}</label>
        <span className="num text-sm font-semibold">{display}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[#FFCE59]" />
    </div>
  )
}

export function Calculator() {
  const { budget, ext } = useProposal()
  const [cpc, setCpc] = useState(calculatorDefaults.cpc)
  const [conv, setConv] = useState(calculatorDefaults.clickToLead * 100)
  const [close, setClose] = useState(20)
  const [margin, setMargin] = useState(calculatorDefaults.marginPerContract)
  const r = calculate({ budget, cpc, clickToLead: conv / 100, qualifiedRate: 1, closeRate: close / 100, marginPerContract: margin, extensions: ext })
  return (
    <Section tone="blue" label="Rekenvoorbeeld">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker light>Reken zelf</Kicker>
          <h2 className="h2">Wanneer verdient het zich terug?</h2>
          <p className="mt-5 text-white/85">Vul uw eigen inschatting in. Alle startwaarden zijn voorbeelden, geen gegevens van Circum.</p>
          <div className="no-print mt-6">
            <BudgetSwitch light />
            <div className="mt-4">
              <Slider id="c-cpc" label="Gemiddelde klikprijs" value={cpc} min={0.5} max={15} step={0.25} onChange={setCpc} display={`€ ${cpc.toFixed(2).replace('.', ',')}`} />
              <Slider id="c-conv" label="Klikken die een aanvraag worden" value={conv} min={0.5} max={6} step={0.1} onChange={setConv} display={`${fmtNum1(conv)}%`} />
              <Slider id="c-close" label="Aanvragen die een contract worden" value={close} min={0} max={60} step={1} onChange={setClose} display={`${fmtNum(close)}%`} />
              <Slider id="c-margin" label="Uw marge per contract" value={margin} min={0} max={5000} step={50} onChange={setMargin} display={fmtEur(margin)} />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Aanvragen per maand', fmtNum1(r.leads)],
              ['Contracten per maand', fmtNum1(r.contracts)],
              ['Totale kosten per maand', fmtEur(r.totalInvestment)],
              ['Marge uit contracten', fmtEur(r.marginTotal)],
            ].map(([l, v]) => (
              <div key={l} className="rounded-xl2 bg-white p-5 text-ink">
                <p className="text-xs text-mute">{l}</p>
                <p className="num mt-1 text-2xl font-medium">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-xl2 bg-ink p-6 text-white">
            <p className="text-sm text-white/70">Resultaat na marketingkosten, per maand</p>
            <p className={`num mt-1 text-4xl font-medium ${r.contribution >= 0 ? 'text-sun' : 'text-white'}`}>{fmtEur(r.contribution)}</p>
            <p className="mt-2 text-sm text-white/70">
              {margin > 0 ? `Break-even bij circa ${fmtNum1(r.totalInvestment / margin)} contracten per maand (${budgets[budget].name}).` : 'Vul een marge in om het break-evenpunt te zien.'}
            </p>
          </div>
          <p className="mt-4 text-xs text-white/80">Totale kosten = advertentiebudget, beheer en software vanaf maand 2, plus gekozen extra’s. Zonder opstartkosten en btw. Een contract kan later volgen dan de advertentie.</p>
        </div>
      </div>
    </Section>
  )
}
