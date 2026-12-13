import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BudgetSwitch, Chapter, Note, Reveal, Section } from '../components/ui'
import { budgetOrder, budgets, channelOrder, channels, cpcAssumptions, cpmAssumptions, initialPeriodMonths as initialMonths, type ChannelId } from '../config/proposal'
import {
  adBudget,
  clicksAtCpc,
  clicksRange,
  fmtEur,
  fmtNum,
  fmtPct,
  fmtRange,
  fmtClickRange,
  impressionsOverMonths,
  impressionsRange,
  scenarioResults,
  totalClicks,
  totalImpressions,
} from '../lib/calc'
import { useProposal } from '../state'

export const channelColor: Record<ChannelId, string> = {
  meta: '#2453D6',
  linkedin: '#0B1426',
  google: '#A489FD',
  retargeting: '#8FA6E8',
}

const tooltipStyle = { border: '1px solid #D9D6CE', borderRadius: 0, fontSize: 12, fontFamily: 'DM Sans' }

export function Budgets() {
  const { budget } = useProposal()
  const b = budgets[budget]
  const pie = channelOrder.map((c) => ({ name: channels[c].short, value: b.allocation[c], key: c }))
  const bars = channelOrder.map((c) => ({ name: channels[c].short, Growth: budgets.growth.allocation[c], Accelerate: budgets.accelerate.allocation[c] }))
  return (
    <Section id="prognoses" tone="white" label="Advertentiebudgetten">
      <Chapter no="10" title="Twee advertentiebudgetten" />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="h2">Dezelfde dienstverlening. Alleen het advertentiebudget verschilt.</h2>
        </div>
        <div className="lg:col-span-5 lg:pt-3">
          <p className="text-[17px] text-ink/75">
            Technische inrichting, strategie, campagnebeheer, optimalisatie en rapportage blijven bij beide mogelijkheden gelijk. Kies hieronder een budget: alle prognoses, het dashboard en het investeringsoverzicht wisselen automatisch mee.
          </p>
          <BudgetSwitch className="mt-6" />
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="border border-line p-6 sm:p-8">
            <p className="font-display text-blue">{b.name}</p>
            <p className="mt-1 text-2xl font-semibold">{b.tagline}</p>
            <p className="mt-2 text-sm text-mute">{b.description}</p>
            <div className="relative mx-auto mt-4 h-64 w-full max-w-xs">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pie} dataKey="value" nameKey="name" innerRadius="64%" outerRadius="94%" paddingAngle={1} stroke="none" isAnimationActive>
                    {pie.map((p) => (
                      <Cell key={p.key} fill={channelColor[p.key]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => fmtEur(Number(v))} contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="num font-display text-4xl">{fmtEur(adBudget(budget))}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-mute">per maand</span>
              </div>
            </div>
            <table className="tbl mt-4 w-full text-sm">
              <thead>
                <tr><th>Campagneonderdeel</th><th className="!text-right">Maandelijks budget</th></tr>
              </thead>
              <tbody>
                {channelOrder.map((c) => (
                  <tr key={c}>
                    <td><span className="mr-2 inline-block h-2.5 w-2.5" style={{ background: channelColor[c] }} />{channels[c].label}</td>
                    <td className="num text-right">{fmtEur(b.allocation[c])}</td>
                  </tr>
                ))}
                <tr className="font-semibold"><td>Totaal</td><td className="num text-right">{fmtEur(adBudget(budget))}</td></tr>
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <h3 className="h3">Kanaalvergelijking</h3>
          <p className="mt-1 text-sm text-mute">Maandelijks budget per kanaal, Growth naast Accelerate.</p>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bars} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid horizontal={false} stroke="#E8E6E0" />
                <XAxis type="number" tickFormatter={(v) => `€${v}`} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={96} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => fmtEur(Number(v))} contentStyle={tooltipStyle} cursor={{ fill: 'rgba(36,83,214,0.06)' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Growth" fill={budget === 'growth' ? '#2453D6' : '#B9C7EE'} barSize={14} />
                <Bar dataKey="Accelerate" fill={budget === 'accelerate' ? '#0B1426' : '#B8BCC6'} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Note>
              LinkedIn is strategisch interessant voor eindbeslissers, maar de uiteindelijke verdeling hangt ook af van leadkwaliteit, platformmogelijkheden en campagneresultaten. Wij verschuiven budget naar wat aantoonbaar werkt.
            </Note>
            <Note>
              Bij Growth werken we gefaseerd: niet iedere doelgroep en campagne hoeft tegelijk actief te zijn. Zo voorkomen we versnippering over te veel kleine campagnes. Een hoger budget garandeert geen evenredig hogere resultaten.
            </Note>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export function Visibility() {
  const data = channelOrder.map((c) => {
    const g = impressionsRange('growth', c)
    const a = impressionsRange('accelerate', c)
    return { name: channels[c].short, gMin: g.min, gRange: g.max - g.min, aMin: a.min, aRange: a.max - a.min }
  })
  const tg = totalImpressions('growth')
  const ta = totalImpressions('accelerate')
  return (
    <Section tone="paper" label="Potentiële zichtbaarheid">
      <Chapter no="11" title="Potentiële maandelijkse zichtbaarheid" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2 !text-4xl sm:!text-5xl">Wat het budget aan zichtbaarheid kan opleveren.</h2>
          <div className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
            {[
              ['Growth', tg],
              ['Accelerate', ta],
            ].map(([n, t]) => {
              const r = t as { min: number; max: number }
              return (
                <div key={n as string} className="bg-white p-5">
                  <p className="font-display text-blue">{n as string}</p>
                  <p className="eyebrow mt-3 text-mute">Per maand</p>
                  <p className="num mt-1 text-xl font-semibold">{fmtRange(r, 1000)}</p>
                  <p className="eyebrow mt-4 text-mute">Drie advertentiemaanden</p>
                  <p className="num mt-1 text-xl font-semibold">
                    {fmtRange(impressionsOverMonths(r, initialMonths))}
                  </p>
                </div>
              )
            })}
          </div>
          <p className="mt-6 text-sm text-mute">
            Drie maanden: op basis van afgeronde maandtotalen. Indicatieve planningsaannames:{' '}
            {channelOrder.map((c) => cpmAssumptions[c].note).join(' · ')}.
          </p>
        </div>
        <div className="lg:col-span-7">
          <div className="h-80 border border-line bg-white p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 8, right: 8, left: 8 }}>
                <CartesianGrid vertical={false} stroke="#E8E6E0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `${Math.round(v / 1000)}k`} tick={{ fontSize: 11 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(36,83,214,0.06)' }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null
                    const row = payload[0].payload as (typeof data)[number]
                    return (
                      <div style={tooltipStyle} className="bg-white px-3 py-2">
                        <p className="font-semibold">{row.name}</p>
                        <p>Growth: {fmtNum(row.gMin)}–{fmtNum(row.gMin + row.gRange)}</p>
                        <p>Accelerate: {fmtNum(row.aMin)}–{fmtNum(row.aMin + row.aRange)}</p>
                      </div>
                    )
                  }}
                />
                <Bar dataKey="gMin" stackId="g" fill="#B9C7EE" name="Growth minimum" legendType="none" />
                <Bar dataKey="gRange" stackId="g" fill="#2453D6" name="Growth (bandbreedte)" />
                <Bar dataKey="aMin" stackId="a" fill="#B8BCC6" name="Accelerate minimum" legendType="none" />
                <Bar dataKey="aRange" stackId="a" fill="#0B1426" name="Accelerate (bandbreedte)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-mute">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-blue" /> Growth</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 bg-ink" /> Accelerate</span>
            <span>Licht deel: ondergrens. Donker deel: bandbreedte tot bovengrens.</span>
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="tbl w-full min-w-[480px] text-sm">
              <thead><tr><th>Kanaal</th><th className="!text-right">Growth</th><th className="!text-right">Accelerate</th></tr></thead>
              <tbody>
                {channelOrder.map((c) => (
                  <tr key={c}>
                    <td>{channels[c].short}</td>
                    <td className="num text-right">{fmtRange(impressionsRange('growth', c))}</td>
                    <td className="num text-right">{fmtRange(impressionsRange('accelerate', c))}</td>
                  </tr>
                ))}
                <tr className="font-semibold">
                  <td>Totaal afgerond</td>
                  <td className="num text-right">{fmtRange(tg, 1000)}</td>
                  <td className="num text-right">{fmtRange(ta, 1000)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Note className="mt-10 max-w-4xl">
        Deze cijfers zijn illustratieve planningsscenario’s, geen gevalideerde campagneprognoses. Vertoningen staan niet gelijk aan unieke personen of unieke zakelijke eindbeslissers. De werkelijke resultaten kunnen aanzienlijk afwijken. Een onafhankelijke validatie via de advertentieplanners van Meta, LinkedIn en Google volgt na toegang tot de advertentieaccounts.
      </Note>
    </Section>
  )
}

export function Clicks() {
  const { budget } = useProposal()
  const [cpc, setCpc] = useState(2)
  const tg = totalClicks('growth')
  const ta = totalClicks('accelerate')
  return (
    <Section tone="white" label="Potentiële advertentieklikken">
      <Chapter no="12" title="Potentiële advertentieklikken" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="h2 !text-4xl sm:!text-5xl">Klikken zijn een begin, geen eindresultaat.</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="tbl w-full min-w-[460px] text-sm">
              <thead><tr><th>Kanaal</th><th>Indicatieve CPC</th><th className="!text-right">Growth</th><th className="!text-right">Accelerate</th></tr></thead>
              <tbody>
                {channelOrder.map((c) => (
                  <tr key={c}>
                    <td>{channels[c].short}</td>
                    <td className="num text-mute">€{String(cpcAssumptions[c].min).replace('.', ',')}–€{String(cpcAssumptions[c].max).replace('.', ',')}</td>
                    <td className="num text-right">{fmtRange(clicksRange('growth', c))}</td>
                    <td className="num text-right">{fmtRange(clicksRange('accelerate', c))}</td>
                  </tr>
                ))}
                <tr className="font-semibold">
                  <td colSpan={2}>Totaal afgerond</td>
                  <td className="num text-right">{fmtClickRange(tg)}</td>
                  <td className="num text-right">{fmtClickRange(ta)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Note className="mt-6">
            Klikprijzen zijn indicatieve aannames, geen gemeten resultaten van Circum Mobility Lease. Gerichte targeting op zakelijke eindbeslissers kan de werkelijke advertentiekosten verhogen.
          </Note>
        </div>
        <div className="lg:col-span-6">
          <div className="no-print bg-ink p-6 text-white sm:p-8">
            <p className="eyebrow text-lilac">Interactief</p>
            <p className="mt-2 text-xl font-semibold">Wat als de gemiddelde klikprijs anders uitvalt?</p>
            <label className="mt-6 block text-sm text-white/70" htmlFor="cpc">
              Gemiddelde klikprijs over alle kanalen: <strong className="num text-white">€{cpc.toFixed(2).replace('.', ',')}</strong>
            </label>
            <input id="cpc" type="range" min={0.5} max={15} step={0.25} value={cpc} onChange={(e) => setCpc(Number(e.target.value))} className="mt-3 w-full" />
            <div className="mt-6 grid grid-cols-2 gap-px bg-white/15">
              {budgetOrder.map((id) => (
                <div key={id} className={`p-5 ${id === budget ? 'bg-blue' : 'bg-ink'}`}>
                  <p className="font-display text-sm">{budgets[id].name}</p>
                  <p className="num mt-2 font-display text-4xl">{fmtNum(clicksAtCpc(id, cpc))}</p>
                  <p className="text-xs text-white/70">advertentieklikken per maand</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <p className="eyebrow text-mute">Wij maken onderscheid tussen</p>
            <ol className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {['Advertentieklikken', 'Websitebezoeken', 'Aanvragen', 'Gekwalificeerde aanvragen', 'Afgesloten leasecontracten'].map((x, i) => (
                <li key={x} className="border-t-2 border-blue pt-2 text-sm" style={{ opacity: 1 - i * 0.12 }}>
                  <span className="font-display text-xs text-blue">0{i + 1}</span>
                  <span className="block font-medium leading-tight">{x}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Scenarios() {
  const g = useMemo(() => scenarioResults('growth'), [])
  const a = useMemo(() => scenarioResults('accelerate'), [])
  return (
    <Section tone="paper" label="Indicatieve leadscenario’s">
      <Chapter no="13" title="Indicatieve leadscenario’s" />
      <h2 className="h2 max-w-4xl">Drie scenario’s, transparant doorgerekend.</h2>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {g.map((s, i) => {
          const x = a[i]
          return (
            <Reveal key={s.id} delay={i * 0.06}>
              <div className={`avoid-break h-full border p-6 ${i === 1 ? 'border-blue bg-white' : 'border-line bg-white/60'}`}>
                <div className="flex items-center justify-between">
                  <p className="font-display text-blue">{s.label}</p>
                  {i === 1 && <span className="chip text-blue">Middenscenario</span>}
                </div>
                <p className="mt-1 text-sm text-mute">Klik-naar-aanvraag {fmtPct(s.conversion)}</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {[
                    ['Growth', s],
                    ['Accelerate', x],
                  ].map(([n, r]) => {
                    const row = r as typeof s
                    return (
                      <div key={n as string}>
                        <p className="eyebrow text-mute">{n as string}</p>
                        <p className="num mt-1 font-display text-5xl leading-none">{row.roundedLeads}</p>
                        <p className="text-xs text-mute">circa aanvragen</p>
                        <dl className="mt-4 space-y-1.5 text-xs">
                          <div className="flex justify-between gap-2"><dt className="text-mute">Klikken</dt><dd className="num">{fmtNum(row.clicks)}</dd></div>
                          <div className="flex justify-between gap-2"><dt className="text-mute">Adv. kosten / aanvraag</dt><dd className="num">{row.adCostPerLead ? fmtEur(row.adCostPerLead) : '–'}</dd></div>
                          <div className="flex justify-between gap-2"><dt className="text-mute">Totale kosten / aanvraag</dt><dd className="num">{row.totalCostPerLead ? fmtEur(row.totalCostPerLead) : '–'}</dd></div>
                        </dl>
                      </div>
                    )
                  })}
                </div>
                <p className="mt-5 border-t border-line pt-3 text-xs text-mute">
                  Verschil: Accelerate geeft in dit scenario circa {x.roundedLeads - s.roundedLeads} aanvragen meer bij {fmtEur(adBudget('accelerate') - adBudget('growth'))} extra advertentiebudget.
                </p>
              </div>
            </Reveal>
          )
        })}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Note>
          De weergegeven resultaten zijn illustratieve rekenscenario’s. Er is nog geen gevalideerde historische campagnedata beschikbaar waarmee deze scenario’s kunnen worden bevestigd. Er zijn geen resultaatgaranties.
        </Note>
        <Note>
          Totale kosten per aanvraag zijn gebaseerd op de reguliere maandelijkse investering vanaf maand 2 (beheer, advertentiebudget en basissoftware). Een aanvraag staat niet automatisch gelijk aan een gekwalificeerde zakelijke eindbeslisser.
        </Note>
      </div>
    </Section>
  )
}
