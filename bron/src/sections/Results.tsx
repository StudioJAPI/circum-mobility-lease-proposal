import { useState } from 'react'
import { BudgetSwitch, Kicker, Note, Section } from '../components/ui'
import { budgets, calculatorDefaults } from '../config/proposal'
import { calculate, fmtClickRange, fmtEur, fmtNum, fmtNum1, fmtRange, scenarioResults, totalClicks, totalImpressions } from '../lib/calc'
import { useProposal } from '../state'

function Slider({ id, label, value, min, max, step, onChange, display }: { id: string; label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; display: string }) {
  return (
    <div className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm text-white/80">{label}</label>
        <span className="num text-sm font-semibold">{display}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full" />
    </div>
  )
}

export function Results() {
  const { budget, ext } = useProposal()
  const sc = scenarioResults(budget)
  const [cpc, setCpc] = useState(calculatorDefaults.cpc)
  const [conv, setConv] = useState(calculatorDefaults.clickToLead * 100)
  const [close, setClose] = useState(20)
  const [margin, setMargin] = useState(calculatorDefaults.marginPerContract)
  // Gekwalificeerd x afsluitpercentage samengevoegd tot één percentage aanvraag naar contract
  const r = calculate({ budget, cpc, clickToLead: conv / 100, qualifiedRate: 1, closeRate: close / 100, marginPerContract: margin, extensions: ext })

  return (
    <>
      <Section id="resultaat" tone="paper" label="Wat het kan opleveren">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Kicker no="05">Wat het kan opleveren</Kicker>
            <h2 className="h2">Een eerlijke inschatting per maand.</h2>
            <p className="lead mt-5">Rekenvoorbeelden op basis van gangbare advertentieprijzen. Na de eerste maand werken we met uw echte cijfers.</p>
          </div>
          <BudgetSwitch />
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl2 bg-white p-7">
            <p className="text-sm text-mute">Vertoningen</p>
            <p className="num mt-2 text-3xl font-medium">{fmtRange(totalImpressions(budget), 1000)}</p>
          </div>
          <div className="rounded-xl2 bg-white p-7">
            <p className="text-sm text-mute">Klikken naar de website</p>
            <p className="num mt-2 text-3xl font-medium">{fmtClickRange(totalClicks(budget))}</p>
          </div>
          <div className="rounded-xl2 bg-blue p-7 text-white">
            <p className="text-sm text-white/80">Offerteaanvragen</p>
            <p className="num mt-2 text-3xl font-medium">{sc[0].roundedLeads} tot {sc[2].roundedLeads}</p>
            <p className="mt-1 text-sm text-white/80">Middenscenario: circa {sc[1].roundedLeads}</p>
          </div>
        </div>
        <Note className="mt-6">
          Indicatief, geen garantie. Uitgangspunt is 1 tot 3 procent van de klikken die een aanvraag doet. Vertoningen zijn geen unieke personen. Niet iedere aanvraag komt van een beslisser; dat meten we vanaf dag één.
        </Note>
      </Section>

      <Section tone="blue" label="Rekenvoorbeeld">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Kicker light>Reken zelf</Kicker>
            <h2 className="h2">Wanneer verdient het zich terug?</h2>
            <p className="mt-5 text-white/80">Vul uw eigen inschatting in. Alle startwaarden zijn voorbeelden.</p>
            <div className="mt-6 no-print">
              <BudgetSwitch light />
              <div className="mt-4">
                <Slider id="c-cpc" label="Gemiddelde klikprijs" value={cpc} min={0.5} max={15} step={0.25} onChange={setCpc} display={`€ ${cpc.toFixed(2).replace('.', ',')}`} />
                <Slider id="c-conv" label="Klikken die een aanvraag doen" value={conv} min={0.5} max={6} step={0.1} onChange={setConv} display={`${fmtNum1(conv)}%`} />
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
                <div key={l} className="rounded-xl2 bg-white/10 p-5">
                  <p className="text-xs text-white/70">{l}</p>
                  <p className="num mt-1 text-2xl font-medium">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-xl2 bg-white p-6 text-ink">
              <p className="text-sm text-mute">Resultaat na marketingkosten, per maand</p>
              <p className={`num mt-1 text-4xl font-medium ${r.contribution >= 0 ? 'text-blue' : 'text-ink'}`}>{fmtEur(r.contribution)}</p>
              <p className="mt-2 text-sm text-mute">
                {margin > 0 ? `Break-even bij circa ${fmtNum1(r.totalInvestment / margin)} contracten per maand (${budgets[budget].name}).` : 'Vul een marge in om het break-evenpunt te zien.'}
              </p>
            </div>
            <p className="mt-4 text-xs text-white/70">
              Totale kosten = advertentiebudget, beheer en software vanaf maand 2, plus gekozen extra’s. Zonder opstartkosten en btw. Een contract kan later volgen dan de advertentie.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
