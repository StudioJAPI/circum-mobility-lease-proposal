import { Bar, BarChart, CartesianGrid, Cell, Funnel, FunnelChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BudgetSwitch, Chapter, Note, Section } from '../components/ui'
import { budgets, channelOrder, channels, dashboardDemo } from '../config/proposal'
import { fmtEur, fmtNum } from '../lib/calc'
import { useProposal } from '../state'
import { channelColor } from './Forecast'

const tt = { border: '1px solid #D9D6CE', borderRadius: 0, fontSize: 12 }

function DemoBadge() {
  return (
    <span className="inline-flex items-center gap-2 bg-zest px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-coal">
      Demonstratie – fictieve voorbeelddata
    </span>
  )
}

export function Dashboard() {
  const { budget } = useProposal()
  const d = dashboardDemo[budget]
  const share = budgets[budget].allocation
  const total = d.spend
  const kpi: [string, string][] = [
    ['Advertentie-uitgaven', fmtEur(d.spend)],
    ['Vertoningen', fmtNum(d.impressions)],
    ['Advertentieklikken', fmtNum(d.clicks)],
    ['Gemiddelde klikprijs', fmtEur(d.spend / d.clicks)],
    ['Aanvragen', fmtNum(d.leads)],
    ['Advertentiekosten per aanvraag', fmtEur(d.spend / d.leads)],
    ['Kosten per gekwalificeerde aanvraag', fmtEur(d.spend / d.qualified)],
    ['Kosten per contract', fmtEur(d.spend / d.contracts)],
  ]
  const funnel = [
    { name: 'Advertentieklikken', value: d.clicks, fill: '#2453D6' },
    { name: 'Gestarte aanvraagprocessen', value: d.startedForms, fill: '#3E68DC' },
    { name: 'Aanvraagprocessen halverwege', value: d.halfwayForms, fill: '#6A8BE4' },
    { name: 'Aanvragen', value: d.leads, fill: '#A489FD' },
    { name: 'Gekwalificeerde leads', value: d.qualified, fill: '#13254A' },
    { name: 'Afgesloten contracten', value: d.contracts, fill: '#0B1426' },
  ]
  // Fictieve verdeling van uitgaven en aanvragen per kanaal voor de demonstratie (naar rato van budget)
  const perChannel = channelOrder.map((c) => ({
    name: channels[c].short,
    key: c,
    uitgaven: share[c],
    aandeel: share[c] / total,
  }))
  return (
    <Section tone="paper" label="Demonstratie rapportagedashboard">
      <Chapter no="19" title="Demonstratie van het rapportagedashboard" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="h2 max-w-3xl">Zo kan uw maandelijkse inzicht eruitzien.</h2>
        <BudgetSwitch />
      </div>

      <div className="mt-10 border border-ink/15 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 bg-blue" />
            <span className="text-sm font-semibold">Rapportage · voorbeeldmaand · {budgets[budget].name}</span>
          </div>
          <DemoBadge />
        </div>
        <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
          {kpi.map(([l, v]) => (
            <div key={l} className="bg-white p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.12em] text-mute">{l}</p>
              <p className="num mt-2 text-2xl font-semibold">{v}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-px bg-line lg:grid-cols-2">
          <div className="bg-white p-5">
            <p className="text-sm font-semibold">Funnel: van klik naar contract</p>
            <div className="mt-3 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <FunnelChart>
                  <Tooltip contentStyle={tt} formatter={(v) => fmtNum(Number(v))} />
                  <Funnel dataKey="value" data={funnel} isAnimationActive lastShapeType="rectangle">
                    <LabelList position="right" fill="#0B1426" stroke="none" dataKey="name" fontSize={11} />
                    <LabelList position="center" fill="#fff" stroke="none" dataKey="value" fontSize={12} />
                  </Funnel>
                </FunnelChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 text-xs text-mute">Funnelvorm is niet proportioneel; waarden staan in de balken.</p>
          </div>
          <div className="bg-white p-5">
            <p className="text-sm font-semibold">Uitgaven per kanaal</p>
            <div className="mt-3 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={perChannel} margin={{ left: 4, right: 8 }}>
                  <CartesianGrid vertical={false} stroke="#E8E6E0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={(v) => `€${v}`} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={tt} formatter={(v) => fmtEur(Number(v))} cursor={{ fill: 'rgba(36,83,214,0.06)' }} />
                  <Bar dataKey="uitgaven" name="Uitgaven">
                    {perChannel.map((p) => (
                      <Cell key={p.key} fill={channelColor[p.key]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="grid gap-px bg-line md:grid-cols-3">
          {[
            ['Klik → aanvraag', `${((d.leads / d.clicks) * 100).toFixed(1).replace('.', ',')}%`],
            ['Aanvraag → gekwalificeerd', `${Math.round((d.qualified / d.leads) * 100)}%`],
            ['Gekwalificeerd → contract', `${Math.round((d.contracts / d.qualified) * 100)}%`],
          ].map(([l, v]) => (
            <div key={l} className="bg-white p-5">
              <p className="text-[11px] uppercase tracking-[0.12em] text-mute">{l}</p>
              <p className="num mt-1 font-display text-3xl">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Note>
          Dit is uitsluitend een demonstratie van de beoogde rapportagemogelijkheden met fictieve voorbeelddata. Het is geen bestaand live klantdashboard en er zijn geen API-koppelingen actief.
        </Note>
        <Note>
          Kosten in deze demonstratie zijn op advertentie-uitgaven gebaseerd. Een eigen rapportageomgeving kan later worden uitgebreid met directe API-koppelingen, afhankelijk van technische mogelijkheden en toegangsrechten.
        </Note>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

export function Reporting() {
  const { budget } = useProposal()
  const d = dashboardDemo[budget]
  return (
    <Section tone="white" label="Rapportage en optimalisatie">
      <Chapter no="20" title="Rapportage en doorlopende optimalisatie" />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2 !text-4xl sm:!text-5xl">Geen automatisch gegenereerde cijfers. Wel interpretatie en verbetering.</h2>
          <div className="mt-8 grid grid-cols-2 gap-8">
            <div>
              <p className="font-display text-blue">Wekelijks</p>
              <p className="mt-1 font-semibold">Campagnecontrole</p>
              <ul className="mt-3 space-y-1 text-sm text-ink/75">
                {['Advertentieprestaties', 'Budgetbesteding', 'Creatieve prestaties', 'Kosten per klik en per aanvraag', 'Leadkwaliteit', 'Conversiemetingen', 'Aansluiting op eindbeslissers', 'Verbeteringen in het aanvraagproces'].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display text-blue">Maandelijks</p>
              <p className="mt-1 font-semibold">Rapportage en evaluatie</p>
              <ul className="mt-3 space-y-1 text-sm text-ink/75">
                {['Wat de activiteiten opleverden', 'Best presterende campagnes', 'Campagnes die verbetering nodig hebben', 'Uitgevoerde optimalisaties', 'Kansen voor de volgende periode'].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <article className="avoid-break border border-ink/15 bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(11,20,38,0.35)] sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow text-mute">Voorbeeldrapportage · maand 2</p>
              <DemoBadge />
            </div>
            <h3 className="mt-5 text-2xl font-semibold">Samenvatting voor Circum Mobility Lease</h3>
            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-line py-5">
              <div><p className="num font-display text-3xl">{d.leads}</p><p className="text-xs text-mute">aanvragen</p></div>
              <div><p className="num font-display text-3xl">{d.qualified}</p><p className="text-xs text-mute">gekwalificeerd</p></div>
              <div><p className="num font-display text-3xl">{d.contracts}</p><p className="text-xs text-mute">contracten</p></div>
            </div>
            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <p className="font-semibold">Wat werkte</p>
                <p className="text-ink/75">Het LinkedIn-concept “Wie bepaalt binnen uw organisatie…” leverde relatief veel aanvragen op van personen die zich als beslisser identificeerden.</p>
              </div>
              <div>
                <p className="font-semibold">Wat verbetering nodig heeft</p>
                <p className="text-ink/75">Een deel van de Meta-aanvragen kwam van berijders zonder mandaat. We passen de boodschap aan richting ondernemers en directeuren.</p>
              </div>
              <div>
                <p className="font-semibold">Uitgevoerde optimalisaties</p>
                <p className="text-ink/75">Twee zwakke advertentievarianten gepauzeerd, Google Search uitgesloten op privélease-zoekopdrachten, budget verschoven naar best presterende campagne.</p>
              </div>
              <div>
                <p className="font-semibold">Volgende maand</p>
                <p className="text-ink/75">Test met een wagenparkboodschap gericht op CFO’s en een retargetingcampagne voor bezoekers van de offertepagina.</p>
              </div>
            </div>
          </article>
          <Note className="mt-4">Alle inhoud van deze voorbeeldrapportage is fictief en dient uitsluitend ter illustratie.</Note>
        </div>
      </div>
    </Section>
  )
}
