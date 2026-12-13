import { useState } from 'react'
import { BudgetSwitch, Chapter, Note, Section } from '../components/ui'
import { calculatorDefaults, leadinfo, videoOptions, videoOrder } from '../config/proposal'
import { calculate, fmtEur, fmtNum, fmtNum1 } from '../lib/calc'
import { useProposal } from '../state'

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (n: number) => void
  display: string
}) {
  return (
    <div className="border-t border-white/15 py-4">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm text-white/80">{label}</label>
        <span className="num text-sm font-semibold">{display}</span>
      </div>
      <div className="mt-2 flex items-center gap-3">
        <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full" />
        <input
          aria-label={`${label} (invoer)`}
          type="number"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ''}
          onChange={(e) => {
            const n = e.target.value === '' ? 0 : Number(e.target.value)
            onChange(Number.isFinite(n) ? Math.min(Math.max(n, min), max) : min)
          }}
          className="num w-24 border border-white/25 bg-transparent px-2 py-1 text-right text-sm text-white focus:border-lilac focus:outline-none"
        />
      </div>
    </div>
  )
}

export function Calculator() {
  const { budget, ext, setExt } = useProposal()
  const [cpc, setCpc] = useState(calculatorDefaults.cpc)
  const [conv, setConv] = useState(calculatorDefaults.clickToLead * 100)
  const [qual, setQual] = useState(calculatorDefaults.qualifiedRate * 100)
  const [close, setClose] = useState(calculatorDefaults.closeRate * 100)
  const [margin, setMargin] = useState(calculatorDefaults.marginPerContract)

  const r = calculate({
    budget,
    cpc,
    clickToLead: conv / 100,
    qualifiedRate: qual / 100,
    closeRate: close / 100,
    marginPerContract: margin,
    extensions: ext,
  })

  const reset = () => {
    setCpc(calculatorDefaults.cpc)
    setConv(calculatorDefaults.clickToLead * 100)
    setQual(calculatorDefaults.qualifiedRate * 100)
    setClose(calculatorDefaults.closeRate * 100)
    setMargin(calculatorDefaults.marginPerContract)
  }

  const money = (n: number | null) => (n === null ? 'n.v.t.' : fmtEur(n))
  const outputs: [string, string, boolean?][] = [
    ['Advertentieklikken', fmtNum(r.clicks)],
    ['Potentiële aanvragen', fmtNum1(r.leads)],
    ['Gekwalificeerde aanvragen', fmtNum1(r.qualified)],
    ['Indicatief aantal contracten', fmtNum1(r.contracts)],
    ['Advertentiekosten per aanvraag', money(r.adCostPerLead)],
    ['Kosten per gekwalificeerde aanvraag', money(r.costPerQualified)],
    ['Totale marketingkosten per contract', money(r.costPerContract)],
    ['Totale maandelijkse investering', fmtEur(r.totalInvestment), true],
    ['Commerciële marge uit contracten', fmtEur(r.marginTotal), true],
    ['Benodigde marge per contract voor break-even', money(r.breakEvenMargin)],
  ]

  return (
    <Section id="calculator" tone="ink" label="Rendementscalculator">
      <Chapter no="14" title="Interactieve rendementscalculator" dark />
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Reken zelf met uw eigen uitgangspunten.</h2>
        <div className="lg:col-span-5 lg:pt-3">
          <p className="text-white/70">
            Alle standaardwaarden zijn fictieve, aanpasbare rekenaannames en geen bekende bedrijfsgegevens van Circum Mobility Lease. Pas ze aan op basis van uw eigen ervaring.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="no-print lg:col-span-5">
          <BudgetSwitch dark />
          <div className="mt-6">
            <Slider id="c-cpc" label="Gemiddelde klikprijs (€)" value={cpc} min={0.25} max={20} step={0.25} onChange={setCpc} display={`€${cpc.toFixed(2).replace('.', ',')}`} />
            <Slider id="c-conv" label="Klik-naar-aanvraagpercentage" value={conv} min={0} max={10} step={0.1} onChange={setConv} display={`${fmtNum1(conv)}%`} />
            <Slider id="c-qual" label="Commercieel relevante aanvragen" value={qual} min={0} max={100} step={1} onChange={setQual} display={`${fmtNum(qual)}%`} />
            <Slider id="c-close" label="Gekwalificeerd → contract" value={close} min={0} max={100} step={0.01} onChange={setClose} display={`${close.toFixed(2).replace('.', ',')}%`} />
            <Slider id="c-margin" label="Gemiddelde commerciële marge per contract (€)" value={margin} min={0} max={10000} step={50} onChange={setMargin} display={fmtEur(margin)} />
            <div className="border-t border-white/15 py-4">
              <p className="text-sm text-white/80">Optionele videoproductie</p>
              <div className="mt-2 grid grid-cols-3 gap-1" role="radiogroup" aria-label="Videoproductie">
                {videoOrder.map((v) => (
                  <button
                    key={v}
                    role="radio"
                    aria-checked={ext.video === v}
                    onClick={() => setExt({ ...ext, video: v })}
                    className={`px-2 py-2 text-xs font-semibold ${ext.video === v ? 'bg-white text-ink' : 'border border-white/25 text-white/70 hover:text-white'}`}
                  >
                    {v === 'none' ? 'Geen' : v === 'video4' ? '4 video’s' : '8 video’s'}
                    <span className="block font-normal opacity-70">{v === 'none' ? '€0' : `+${fmtEur(videoOptions[v].amount)}`}</span>
                  </button>
                ))}
              </div>
            </div>
            <label className="flex cursor-pointer items-center justify-between border-t border-white/15 py-4 text-sm text-white/80">
              <span>Leadinfo (+{fmtEur(leadinfo.amount)} p/m)</span>
              <input type="checkbox" checked={ext.leadinfo} onChange={(e) => setExt({ ...ext, leadinfo: e.target.checked })} className="h-5 w-5 accent-[#A489FD]" />
            </label>
            <button onClick={reset} className="mt-2 text-sm text-lilac underline underline-offset-4">Standaardaannames herstellen</button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-px bg-white/15 sm:grid-cols-2" aria-live="polite">
            {outputs.map(([l, v, strong]) => (
              <div key={l} className={`p-5 ${strong ? 'bg-navy' : 'bg-ink'}`}>
                <p className="text-xs uppercase tracking-[0.12em] text-white/55">{l}</p>
                <p className="num mt-2 text-2xl font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <div className={`mt-px p-6 ${r.contribution >= 0 ? 'bg-blue' : 'bg-[#3A1F2A]'}`}>
            <p className="text-xs uppercase tracking-[0.12em] text-white/75">Bijdrage na marketingkosten (per maand)</p>
            <p className="num mt-2 font-display text-5xl">{fmtEur(r.contribution)}</p>
            <p className="mt-2 text-sm text-white/80">
              Commerciële marge uit contracten minus totale maandelijkse marketinginvestering.
            </p>
          </div>
          <div className="mt-6 space-y-3">
            <Note dark>
              Gebaseerd op de reguliere kosten vanaf maand 2: advertentiebudget, maandelijkse dienstverlening, basissoftware en geselecteerde uitbreidingen. Eenmalige opstartkosten, btw en overige bedrijfskosten zijn niet meegenomen.
            </Note>
            <Note dark>
              Contracten worden mogelijk pas in een latere periode afgesloten dan waarin de advertentiekosten worden gemaakt. Berekeningen gebruiken volledige nauwkeurigheid; alleen de weergave is afgerond.
            </Note>
          </div>
          <div className="print-only mt-4 text-sm">
            Uitgangspunten: klikprijs €{cpc.toFixed(2)}, klik-naar-aanvraag {fmtNum1(conv)}%, kwalificatie {fmtNum(qual)}%, afsluitpercentage {close.toFixed(2)}%, marge per contract {fmtEur(margin)}.
          </div>
        </div>
      </div>
    </Section>
  )
}
