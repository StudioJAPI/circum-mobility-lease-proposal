import { Check, Printer } from 'lucide-react'
import { BudgetSwitch, Chapter, Note, Reveal, Section } from '../components/ui'
import {
  budgetOrder,
  budgets,
  initialPeriodMonths,
  leadinfo,
  managementItems,
  setupItems,
  softwareItems,
  softwareSources,
  videoOptions,
  videoOrder,
  type BudgetId,
} from '../config/proposal'
import {
  adBudget,
  baseSoftwareTotal,
  fmtEur,
  fmtRange,
  fmtClickRange,
  investmentSummary,
  managementTotal,
  monthInvestment,
  noExtensions,
  scenarioResults,
  setupTotal,
  softwareTotal,
  totalClicks,
  totalImpressions,
} from '../lib/calc'
import { useProposal } from '../state'

function PriceTable({ rows, totalLabel, total, suffix }: { rows: { label: string; amount: number }[]; totalLabel: string; total: number; suffix?: string }) {
  return (
    <table className="tbl w-full text-sm">
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <td>{r.label}</td>
            <td className="num whitespace-nowrap text-right">{fmtEur(r.amount)}</td>
          </tr>
        ))}
        <tr className="font-semibold">
          <td className="!border-b-0">{totalLabel}</td>
          <td className="num !border-b-0 whitespace-nowrap text-right text-lg">
            {fmtEur(total)}
            {suffix && <span className="ml-1 text-xs font-normal text-mute">{suffix}</span>}
          </td>
        </tr>
      </tbody>
    </table>
  )
}

const included = [
  'Beheer van drie advertentiekanalen',
  'Wekelijkse campagnecontroles',
  'Budgetbewaking',
  'Campagneoptimalisatie',
  'Advertentieteksten',
  'Maximaal zes nieuwe statische advertentievarianten per maand',
  'A/B-tests wanneer voldoende data beschikbaar is',
  'Retargeting waar haalbaar',
  'Trackingcontroles',
  'Analyse van leadkwaliteit bij beschikbare CRM-data',
  'Maandelijkse rapportage',
  'Maandelijks evaluatiegesprek',
  'Strategisch advies',
]

export function Fees() {
  return (
    <Section id="investering" tone="white" label="Investering">
      <Chapter no="22" title="Investering" />
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Een transparante investering, opgebouwd uit drie delen.</h2>
        <p className="text-[17px] text-ink/75 lg:col-span-5 lg:pt-3">
          Eenmalige opstart, maandelijkse dienstverlening en advertentiebudget. Externe software staat apart vermeld. Alle bedragen zijn exclusief btw.
        </p>
      </div>
      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="avoid-break">
            <p className="font-display text-blue">A · Eenmalig</p>
            <h3 className="h3 mt-1">Opstart</h3>
            <p className="mt-2 text-sm text-mute">
              Het opzetten van een professionele marketingomgeving vraagt een eenmalige investering die niet afhankelijk is van het gekozen advertentiebudget. Inclusief de volledige strategische en technische opstart, de eerste campagne-inrichting en het eerste campagnebeheer.
            </p>
            <div className="mt-6">
              <PriceTable rows={setupItems} totalLabel="Totale eenmalige investering" total={setupTotal()} />
            </div>
            <div className="mt-4 h-2 w-full bg-paper" aria-hidden>
              <div className="flex h-full">
                {setupItems.map((s, i) => (
                  <span key={s.label} style={{ width: `${(s.amount / setupTotal()) * 100}%`, background: i % 2 ? '#13254A' : '#2453D6' }} />
                ))}
              </div>
            </div>
            <Note className="mt-6">
              Reguliere technische inrichting binnen de bestaande website is inbegrepen. Omvangrijk maatwerk aan de website, offerteformulieren, CRM-systemen of eigen software stemmen we vooraf afzonderlijk af.
            </Note>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="avoid-break">
            <p className="font-display text-blue">B · Maandelijks vanaf maand 2</p>
            <h3 className="h3 mt-1">Dienstverlening</h3>
            <p className="mt-2 text-sm text-mute">
              De eerste maand omvat de opstart en het eerste campagnebeheer. De reguliere beheervergoeding rekenen we daarom vanaf maand 2. De vergoeding is bij beide advertentiebudgetten gelijk: een lager budget betekent geen lagere kwaliteit.
            </p>
            <div className="mt-6">
              <PriceTable rows={managementItems} totalLabel="Totale maandelijkse dienstverlening" total={managementTotal()} suffix="p/m" />
            </div>
            <ul className="mt-6 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
              {included.map((x) => (
                <li key={x} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="avoid-break mt-16 grid gap-10 border-t border-line pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-display text-blue">C · Extern</p>
          <h3 className="h3 mt-1">Externe softwarekosten</h3>
          <p className="mt-2 text-sm text-mute">
            Deze kosten komen voor rekening van Circum Mobility Lease en vallen niet binnen de vergoeding van Studio JAPI. Externe software wordt afzonderlijk doorberekend of rechtstreeks door Circum aangeschaft. Eventuele aanvullende externe kosten stemmen we vooraf af.
          </p>
          <div className="mt-6 border border-lilac/50 bg-lilac-soft/50 p-5">
            <p className="font-semibold">Optioneel: Leadinfo · {leadinfo.note.toLowerCase()}</p>
            <p className="mt-1 text-sm text-ink/75">
              Zakelijke bezoekersherkenning: inzicht in een deel van de bedrijven die de website bezoeken zonder direct een aanvraag te doen. Niet noodzakelijk voor advertentietracking, wel een aanvullende mogelijkheid voor salesactiviteiten.
            </p>
            <p className="mt-3 text-sm font-semibold">Totaal inclusief Leadinfo: circa {fmtEur(softwareTotal({ leadinfo: true }))} per maand</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <table className="tbl w-full text-sm">
            <thead><tr><th>Software</th><th className="!text-right">Kosten per maand</th></tr></thead>
            <tbody>
              {softwareItems.map((s) => (
                <tr key={s.label}><td>{s.label}</td><td className="text-right text-ink/80">{s.note}</td></tr>
              ))}
              <tr className="font-semibold"><td>Totale externe basissoftware</td><td className="num text-right">Circa {fmtEur(baseSoftwareTotal())}</td></tr>
            </tbody>
          </table>
          <Note className="mt-4">
            Alle tarieven zijn indicatief en afhankelijk van actuele softwaretarieven, gekozen pakketten, facturatieperiode, jaarlijkse of maandelijkse betaling, wisselkoersen, gebruik en eventuele connectoren of hostingkosten. Controleer vóór aanschaf:{' '}
            {softwareSources.map((s, i) => (
              <span key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{s.label}</a>
                {i < softwareSources.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </Note>
        </div>
      </div>
    </Section>
  )
}

function PricingCard({ id }: { id: BudgetId }) {
  const { budget, setBudget } = useProposal()
  const b = budgets[id]
  const s = investmentSummary(id, noExtensions)
  const active = budget === id
  const dark = id === 'accelerate'
  return (
    <div className={`avoid-break flex h-full flex-col p-7 sm:p-9 ${dark ? 'bg-ink text-white' : 'bg-white text-ink'} ${active ? 'ring-2 ring-blue ring-offset-4 ring-offset-paper' : ''}`}>
      <div className="flex items-center justify-between">
        <p className={`font-display text-3xl ${dark ? 'text-lilac' : 'text-blue'}`}>{b.name.toUpperCase()}</p>
        {active && <span className={`chip ${dark ? 'text-lilac' : 'text-blue'}`}>Geselecteerd</span>}
      </div>
      <p className="mt-1 text-lg">{b.tagline}</p>
      <table className="mt-6 w-full text-sm">
        <tbody>
          {[
            ['Eenmalige opstart', fmtEur(setupTotal())],
            ['Maandelijks beheer vanaf maand 2', fmtEur(managementTotal())],
            ['Maandelijks advertentiebudget', fmtEur(adBudget(id))],
            ['Externe basissoftware', `Circa ${fmtEur(baseSoftwareTotal())}`],
          ].map(([l, v]) => (
            <tr key={l} className={`border-b ${dark ? 'border-white/15' : 'border-line'}`}>
              <td className="py-2.5 pr-2">{l}</td>
              <td className="num py-2.5 text-right">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-8 space-y-6">
        <div>
          <p className={`eyebrow ${dark ? 'text-white/60' : 'text-mute'}`}>Totale investering maand 1</p>
          <p className="num mt-1 font-display text-5xl" data-testid={`${id}-month1`}>{fmtEur(s.month1)}</p>
          <p className={`text-xs ${dark ? 'text-white/60' : 'text-mute'}`}>{fmtEur(setupTotal())} opstart + {fmtEur(adBudget(id))} advertentiebudget + {fmtEur(baseSoftwareTotal())} software</p>
        </div>
        <div>
          <p className={`eyebrow ${dark ? 'text-white/60' : 'text-mute'}`}>Reguliere maandelijkse investering vanaf maand 2</p>
          <p className="num mt-1 font-display text-4xl" data-testid={`${id}-regular`}>{fmtEur(s.regular)}</p>
          <p className={`text-xs ${dark ? 'text-white/60' : 'text-mute'}`}>{fmtEur(managementTotal())} beheer + {fmtEur(adBudget(id))} advertentiebudget + {fmtEur(baseSoftwareTotal())} software</p>
        </div>
        <div className={`border-t pt-5 ${dark ? 'border-white/15' : 'border-line'}`}>
          <p className={`eyebrow ${dark ? 'text-white/60' : 'text-mute'}`}>Totale investering eerste drie maanden</p>
          <p className="num mt-1 font-display text-4xl" data-testid={`${id}-period`}>{fmtEur(s.period)}</p>
          <ul className={`mt-2 space-y-0.5 text-xs ${dark ? 'text-white/60' : 'text-mute'}`}>
            <li>Eenmalige opstart: {fmtEur(setupTotal())}</li>
            <li>Twee maanden regulier beheer: {fmtEur(managementTotal() * (initialPeriodMonths - 1))}</li>
            <li>Drie maanden advertentiebudget: {fmtEur(adBudget(id) * initialPeriodMonths)}</li>
            <li>Drie maanden basissoftware: {fmtEur(baseSoftwareTotal() * initialPeriodMonths)}</li>
          </ul>
        </div>
      </div>
      <p className={`mt-6 text-xs ${dark ? 'text-white/50' : 'text-mute'}`}>Alle bedragen exclusief btw. Optionele uitbreidingen niet inbegrepen.</p>
      <button onClick={() => setBudget(id)} className={`no-print mt-6 ${dark ? 'btn-light' : 'btn-primary'} justify-center`} aria-pressed={active}>
        {active ? `${b.name} is geselecteerd` : `Selecteer ${b.name}`}
      </button>
    </div>
  )
}

export function Comparison() {
  const { budget, setBudget } = useProposal()
  const rows: [string, (id: BudgetId) => string][] = [
    ['Eenmalige opstart', () => fmtEur(setupTotal())],
    ['Maandelijks beheer', () => fmtEur(managementTotal())],
    ['Advertentiebudget', (id) => fmtEur(adBudget(id))],
    ['Externe basissoftware', () => fmtEur(baseSoftwareTotal())],
    ['Totale investering maand 1', (id) => fmtEur(investmentSummary(id).month1)],
    ['Reguliere maandelijkse investering', (id) => fmtEur(investmentSummary(id).regular)],
    ['Eerste drie maanden', (id) => fmtEur(investmentSummary(id).period)],
    ['Indicatieve maandelijkse vertoningen', (id) => fmtRange(totalImpressions(id), 1000)],
    ['Indicatieve maandelijkse klikken', (id) => fmtClickRange(totalClicks(id))],
    ['Aanvragen in middenscenario', (id) => String(scenarioResults(id)[1].roundedLeads)],
  ]
  return (
    <Section id="vergelijking" tone="paper" label="Investeringsvergelijking">
      <Chapter no="23" title="Totale investering en vergelijking" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="h2 max-w-3xl">Growth of Accelerate. Dezelfde Studio JAPI.</h2>
        <BudgetSwitch />
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {budgetOrder.map((id) => (
          <PricingCard key={id} id={id} />
        ))}
      </div>

      <div className="mt-16 overflow-x-auto">
        <table className="tbl w-full min-w-[620px] text-sm">
          <thead>
            <tr>
              <th>Onderdeel</th>
              {budgetOrder.map((id) => (
                <th key={id} className="!text-right">
                  <button onClick={() => setBudget(id)} className={`no-print underline-offset-4 ${budget === id ? 'text-blue underline' : ''}`}>{budgets[id].name}</button>
                  <span className="print-only">{budgets[id].name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([l, f], i) => (
              <tr key={l} className={i === 6 ? 'font-semibold' : ''}>
                <td>{l}</td>
                {budgetOrder.map((id) => (
                  <td key={id} className={`num text-right ${budget === id ? 'bg-blue-soft/60' : ''}`}>{f(id)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Note>De dienstverlening van Studio JAPI is bij beide mogelijkheden gelijk. Alleen het advertentiebudget verschilt.</Note>
        <Note>Berekeningen gaan uit van drie volledige advertentiemaanden. Starten campagnes later, dan kan de werkelijke mediabesteding in de eerste periode afwijken.</Note>
        <Note>De voorgestelde initiële samenwerkingsperiode bedraagt drie maanden. Dit overzicht is geen juridisch bindende overeenkomst.</Note>
      </div>
    </Section>
  )
}

export function Configurator() {
  const { budget, ext, setExt } = useProposal()
  const s = investmentSummary(budget, ext)
  const m1 = monthInvestment(budget, 1, ext)
  const m2 = monthInvestment(budget, 2, ext)
  const lines: [string, number, number][] = [
    ['Eenmalige opstart', m1.setup, m2.setup],
    ['Maandelijkse dienstverlening', m1.management, m2.management],
    [`Advertentiebudget (${budgets[budget].name})`, m1.ads, m2.ads],
    ['Externe basissoftware (circa)', m1.software, m2.software],
    ...(ext.video !== 'none' ? ([[videoOptions[ext.video].label, m1.video, m2.video]] as [string, number, number][]) : []),
    ...(ext.leadinfo ? ([['Leadinfo (vanaf)', m1.leadinfo, m2.leadinfo]] as [string, number, number][]) : []),
  ]

  return (
    <Section id="overzicht" tone="white" label="Optionele uitbreidingen en persoonlijk investeringsoverzicht">
      <Chapter no="24" title="Optionele uitbreidingen" />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="no-print lg:col-span-6">
          <h2 className="h2 !text-4xl sm:!text-5xl">Stel uw eigen investering samen.</h2>
          <p className="mt-4 text-ink/75">Uitbreidingen zijn niet standaard inbegrepen in de basisprijs. Uw keuze werkt direct door in het overzicht en in de rendementscalculator.</p>

          <div className="mt-8">
            <p className="eyebrow text-mute">1 · Advertentiebudget</p>
            <BudgetSwitch className="mt-3" />
          </div>

          <fieldset className="mt-8">
            <legend className="eyebrow text-mute">2 · Videoproductie (één keuze)</legend>
            <div className="mt-3 space-y-2">
              {videoOrder.map((v) => {
                const o = videoOptions[v]
                const on = ext.video === v
                return (
                  <label key={v} className={`flex cursor-pointer gap-4 border p-4 transition-colors ${on ? 'border-blue bg-blue-soft/50' : 'border-line hover:border-ink/40'}`}>
                    <input type="radio" name="video" checked={on} onChange={() => setExt({ ...ext, video: v })} className="mt-1 h-4 w-4 accent-[#2453D6]" />
                    <span className="flex-1">
                      <span className="flex flex-wrap justify-between gap-2 font-semibold">
                        {o.label}
                        <span className="num">{o.amount ? `+${fmtEur(o.amount)} p/m` : '€0 aanvullend'}</span>
                      </span>
                      {o.includes.length > 0 && <span className="mt-1 block text-sm text-mute">{o.includes.join(' · ')}</span>}
                    </span>
                  </label>
                )
              })}
            </div>
            <p className="mt-2 text-xs text-mute">Uitgaande van reguliere korte socialvideo’s en efficiënte gebundelde opnames op één locatie. Omvangrijkere producties worden afzonderlijk begroot.</p>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="eyebrow text-mute">3 · Software</legend>
            <label className={`mt-3 flex cursor-pointer gap-4 border p-4 ${ext.leadinfo ? 'border-blue bg-blue-soft/50' : 'border-line hover:border-ink/40'}`}>
              <input type="checkbox" checked={ext.leadinfo} onChange={(e) => setExt({ ...ext, leadinfo: e.target.checked })} className="mt-1 h-4 w-4 accent-[#2453D6]" />
              <span className="flex-1">
                <span className="flex justify-between gap-2 font-semibold">Leadinfo <span className="num">+{fmtEur(leadinfo.amount)} p/m (vanaf)</span></span>
                <span className="mt-1 block text-sm text-mute">Optionele zakelijke bezoekersherkenning.</span>
              </span>
            </label>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="eyebrow text-mute">4 · Startmaand uitbreidingen</legend>
            <div className="mt-3 flex gap-2">
              {([1, 2] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setExt({ ...ext, extensionsStartMonth: m })}
                  aria-pressed={ext.extensionsStartMonth === m}
                  className={`border px-4 py-2 text-sm font-medium ${ext.extensionsStartMonth === m ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}
                >
                  Vanaf maand {m}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="lg:col-span-6">
          <div className="sticky top-24 bg-ink p-6 text-white sm:p-8" aria-live="polite">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-lilac">Persoonlijk investeringsoverzicht</p>
              <button onClick={() => window.print()} className="no-print text-white/60 hover:text-white" aria-label="Print of download als PDF">
                <Printer className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-2xl font-semibold">{budgets[budget].name} · {budgets[budget].tagline}</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[360px] text-sm">
                <thead>
                  <tr className="border-b border-white/20 text-left text-[11px] uppercase tracking-[0.12em] text-white/55">
                    <th className="py-2 font-semibold">Onderdeel</th>
                    <th className="py-2 text-right font-semibold">Maand 1</th>
                    <th className="py-2 text-right font-semibold">Vanaf maand 2</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map(([l, a, b]) => (
                    <tr key={l} className="border-b border-white/10">
                      <td className="py-2.5 pr-3">{l}</td>
                      <td className="num py-2.5 text-right">{fmtEur(a)}</td>
                      <td className="num py-2.5 text-right">{fmtEur(b)}</td>
                    </tr>
                  ))}
                  <tr className="font-semibold">
                    <td className="pt-4">Totaal per maand</td>
                    <td className="num pt-4 text-right text-lg" data-testid="cfg-month1">{fmtEur(s.month1)}</td>
                    <td className="num pt-4 text-right text-lg" data-testid="cfg-regular">{fmtEur(s.regular)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-8 bg-blue p-5">
              <p className="text-xs uppercase tracking-[0.12em] text-white/75">Totale investering eerste {initialPeriodMonths} maanden</p>
              <p className="num mt-1 font-display text-5xl" data-testid="cfg-period">{fmtEur(s.period)}</p>
            </div>
            <ul className="mt-6 space-y-1 text-xs text-white/60">
              <li>Facturatieaanname: opstart in maand 1, beheer vanaf maand 2, advertentiebudget en software vanaf maand 1.</li>
              <li>Geselecteerde uitbreidingen vanaf maand {ext.extensionsStartMonth}.</li>
              <li>Alle bedragen exclusief btw. Softwarebedragen zijn indicatief.</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
