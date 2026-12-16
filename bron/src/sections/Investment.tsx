import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { Kicker, Note, Section } from '../components/ui'
import { budgetOrder, budgets, googleSearchOption, leadinfo, managementItems, setupItems, softwareItems, softwareSources, videoOptions, videoOrder, type BudgetId } from '../config/proposal'
import { adBudget, baseSoftwareTotal, fmtEur, investmentSummary, managementTotal, noExtensions, setupDiscountAmount, setupGross, setupTotal } from '../lib/calc'
import { useProposal } from '../state'

function Card({ id }: { id: BudgetId }) {
  const { budget, setBudget } = useProposal()
  const s = investmentSummary(id, noExtensions)
  const active = budget === id
  const sub = active ? 'text-white/75' : 'text-mute'
  const line = active ? 'border-white/20' : 'border-line'
  return (
    <div className={`avoid-break flex h-full flex-col rounded-xl2 p-8 ${active ? 'bg-blue text-white shadow-xl' : 'bg-white'}`}>
      <div className="flex items-center justify-between">
        <p className="text-2xl font-medium">{budgets[id].name}</p>
        {active && <span className="rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">Gekozen</span>}
      </div>
      <p className={sub}>{budgets[id].tagline}</p>

      <div className={`mt-6 rounded-xl2 p-5 ${active ? 'bg-white text-ink' : 'bg-paper'}`}>
        <p className="text-sm font-semibold text-blue">Kosten Studio JAPI</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <p><span className="num text-4xl font-medium">{fmtEur(managementTotal())}</span> <span className="text-sm text-mute">per maand, vanaf maand 2</span></p>
        </div>
        <p className="mt-1 text-sm text-mute">Plus <span className="line-through">{fmtEur(setupGross())}</span> <strong className="font-semibold text-ink">{fmtEur(setupTotal())}</strong> eenmalig voor de opstart in maand 1.</p>
        <span className="mt-2 inline-flex rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">20% korting op de opstart</span>
      </div>

      <div className={`mt-3 rounded-xl2 border-2 border-dashed p-5 ${active ? 'border-white/40' : 'border-line'}`}>
        <p className={`text-sm font-semibold ${active ? 'text-sun' : 'text-ink'}`}>Advertentiebudget</p>
        <p className="mt-2"><span className="num text-3xl font-medium">{fmtEur(adBudget(id))}</span> <span className={`text-sm ${sub}`}>per maand</span></p>
        <p className={`mt-1 text-sm ${sub}`}>Betaalt u rechtstreeks aan Meta en LinkedIn. Hier verdienen wij niets aan.</p>
      </div>

      <p className={`mt-3 text-sm ${sub}`}>Externe software: circa {fmtEur(baseSoftwareTotal())} per maand.</p>

      <dl className={`mt-6 border-t pt-5 text-sm ${line}`}>
        <p className={`mb-2 font-semibold ${active ? 'text-white' : 'text-ink'}`}>Totaal, inclusief advertentiebudget en software</p>
        <div className="flex justify-between py-1"><dt className={sub}>Eerste maand</dt><dd className="num" data-testid={`${id}-month1`}>{fmtEur(s.month1)}</dd></div>
        <div className="flex justify-between py-1"><dt className={sub}>Daarna per maand</dt><dd className="num" data-testid={`${id}-regular`}>{fmtEur(s.regular)}</dd></div>
        <div className="flex justify-between py-1 font-semibold"><dt>Eerste drie maanden</dt><dd className="num" data-testid={`${id}-period`}>{fmtEur(s.period)}</dd></div>
      </dl>
      <p className={`mt-4 text-xs ${sub}`}>Alle bedragen exclusief btw.</p>
      <button onClick={() => setBudget(id)} aria-pressed={active} className={`no-print mt-6 ${active ? 'btn-light' : 'btn-primary'}`}>
        {active ? `${budgets[id].name} is gekozen` : `Kies ${budgets[id].name}`}
      </button>
    </div>
  )
}

function Details() {
  const [open, setOpen] = useState(false)
  const rows = (items: { label: string; amount: number }[]) =>
    items.map((r) => (
      <tr key={r.label}><td>{r.label}</td><td className="num text-right">{fmtEur(r.amount)}</td></tr>
    ))
  return (
    <div className="mt-6 rounded-xl2 bg-white">
      <button className="no-print flex w-full items-center justify-between p-6 text-left font-medium" aria-expanded={open} onClick={() => setOpen(!open)}>
        Waaruit bestaat de investering?
        <ChevronDown className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <div className={`${open ? 'block' : 'hidden'} print:block px-6 pb-6`}>
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <p className="font-semibold">Eenmalige opstart</p>
            <table className="tbl mt-2 w-full text-sm"><tbody>{rows(setupItems)}<tr><td>Subtotaal</td><td className="num text-right">{fmtEur(setupGross())}</td></tr><tr className="text-blue"><td>Korting 20%</td><td className="num text-right">- {fmtEur(setupDiscountAmount())}</td></tr><tr className="font-semibold"><td>Totaal</td><td className="num text-right">{fmtEur(setupTotal())}</td></tr></tbody></table>
            <p className="mt-2 text-xs text-mute">Inclusief het campagnebeheer in maand 1. Gelijk bij beide budgetten.</p>
          </div>
          <div>
            <p className="font-semibold">Beheer per maand, vanaf maand 2</p>
            <table className="tbl mt-2 w-full text-sm"><tbody>{rows(managementItems)}<tr className="font-semibold"><td>Totaal</td><td className="num text-right">{fmtEur(managementTotal())}</td></tr></tbody></table>
            <ul className="mt-3 space-y-1 text-xs text-mute">
              {['Wekelijkse controle en bijsturing', 'Tot zes nieuwe advertenties per maand', 'Maandrapportage en evaluatiegesprek'].map((x) => (
                <li key={x} className="flex gap-1.5"><Check className="h-3.5 w-3.5 text-blue" aria-hidden />{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold">Externe software, per maand</p>
            <table className="tbl mt-2 w-full text-sm">
              <tbody>
                {softwareItems.filter((s) => s.amount > 0).map((s) => (
                  <tr key={s.label}><td>{s.label}</td><td className="text-right">{s.note}</td></tr>
                ))}
                <tr><td>Google- en Meta-tools</td><td className="text-right">€ 0</td></tr>
                <tr className="font-semibold"><td>Totaal</td><td className="num text-right">circa {fmtEur(baseSoftwareTotal())}</td></tr>
              </tbody>
            </table>
            <p className="mt-2 text-xs text-mute">
              Indicatieve tarieven van{' '}
              {softwareSources.slice(0, 2).map((s, i) => (
                <span key={s.url}><a className="underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>{i === 0 ? ' en ' : ''}</span>
              ))}
              . Rechtstreeks voor rekening van Circum.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const videoIdeas = ['Wie beslist er over uw mobiliteit?', 'Hoeveel tijd kost lease regelen?', 'De mensen achter Circum', 'Iedere onderneming is anders']

function Options() {
  const { budget, ext, setExt } = useProposal()
  const s = investmentSummary(budget, ext)
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-12">
      <div className="no-print lg:col-span-7">
        <p className="h3">Optioneel erbij</p>
        <p className="mt-1 text-mute">Niet nodig om te starten. Uw keuze telt direct mee in het overzicht.</p>
        <fieldset className="mt-5">
          <legend className="sr-only">Videoproductie</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {videoOrder.map((v) => {
              const on = ext.video === v
              return (
                <label key={v} className={`cursor-pointer rounded-xl2 border-2 p-4 transition-colors ${on ? 'border-blue bg-white' : 'border-transparent bg-white/60 hover:bg-white'}`}>
                  <input type="radio" name="video" className="sr-only" checked={on} onChange={() => setExt({ ...ext, video: v })} />
                  <span className="block font-medium">{v === 'none' ? 'Geen video' : v === 'video4' ? '4 video’s per maand' : '8 video’s per maand'}</span>
                  <span className="num text-sm text-mute">{v === 'none' ? '€ 0' : `+ ${fmtEur(videoOptions[v].amount)} per maand`}</span>
                </label>
              )
            })}
          </div>
          <p className="mt-2 text-sm text-mute">Korte socialvideo’s, opgenomen op één dag. Mogelijke onderwerpen: {videoIdeas.map((x) => `“${x}”`).join(', ')}.</p>
        </fieldset>
        <label className={`mt-4 flex cursor-pointer items-start gap-4 rounded-xl2 border-2 p-4 ${ext.leadinfo ? 'border-blue bg-white' : 'border-transparent bg-white/60 hover:bg-white'}`}>
          <input type="checkbox" checked={ext.leadinfo} onChange={(e) => setExt({ ...ext, leadinfo: e.target.checked })} className="mt-1 h-4 w-4 accent-[#3333FF]" />
          <span>
            <span className="block font-medium">Leadinfo <span className="num font-normal text-mute">vanaf + {fmtEur(leadinfo.amount)} per maand</span></span>
            <span className="text-sm text-mute">Laat zien welke bedrijven uw website bezochten zonder iets aan te vragen. Handig voor uw eigen opvolging.</span>
          </span>
        </label>
      </div>
      <div className="lg:col-span-5">
        <div className="rounded-xl2 bg-ink p-7 text-white" aria-live="polite">
          <p className="text-sm font-semibold text-sun">Uw overzicht</p>
          <p className="mt-1 text-xl font-medium">{budgets[budget].name}{ext.video !== 'none' ? ` + ${ext.video === 'video4' ? '4' : '8'} video’s` : ''}{ext.leadinfo ? ' + Leadinfo' : ''}</p>
          <dl className="mt-6 space-y-2 border-b border-white/20 pb-4 text-sm">
            <div className="flex justify-between"><dt className="text-white/70">Studio JAPI, eenmalig (20% korting)</dt><dd className="num">{fmtEur(setupTotal())}</dd></div>
            <div className="flex justify-between"><dt className="text-white/70">Studio JAPI, per maand{ext.video !== 'none' ? ' incl. video' : ''}</dt><dd className="num">{fmtEur(managementTotal() + videoOptions[ext.video].amount)}</dd></div>
            <div className="flex justify-between"><dt className="text-white/70">Advertentiebudget, per maand</dt><dd className="num">{fmtEur(adBudget(budget))}</dd></div>
            <div className="flex justify-between"><dt className="text-white/70">Software, per maand</dt><dd className="num">circa {fmtEur(baseSoftwareTotal() + (ext.leadinfo ? leadinfo.amount : 0))}</dd></div>
          </dl>
          <p className="mt-4 text-xs font-semibold text-sun">Totaal, alles bij elkaar</p>
          <dl className="mt-2 space-y-3">
            <div className="flex justify-between"><dt className="text-white/70">Eerste maand</dt><dd className="num font-medium" data-testid="cfg-month1">{fmtEur(s.month1)}</dd></div>
            <div className="flex justify-between"><dt className="text-white/70">Daarna per maand</dt><dd className="num font-medium" data-testid="cfg-regular">{fmtEur(s.regular)}</dd></div>
            <div className="flex justify-between border-t border-white/20 pt-3 text-lg"><dt>Eerste drie maanden</dt><dd className="num font-semibold" data-testid="cfg-period">{fmtEur(s.period)}</dd></div>
          </dl>
          <p className="mt-4 text-xs text-white/60">Exclusief btw. Opties lopen vanaf maand 1.</p>
        </div>
      </div>
    </div>
  )
}

export function Investment() {
  return (
    <Section id="investering" tone="paper" label="Investering">
      <Kicker no="10">Investering</Kicker>
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Onze kosten en uw advertentiebudget, apart in beeld.</h2>
        <p className="lead lg:col-span-5">Onze vergoeding is bij beide opties gelijk: {fmtEur(setupTotal())} eenmalig (met 20% korting op de opstart) en {fmtEur(managementTotal())} per maand. U kiest alleen hoeveel advertentiebudget u rechtstreeks aan Meta en LinkedIn betaalt.</p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {budgetOrder.map((id) => <Card key={id} id={id} />)}
      </div>
      <Details />
      <Options />
      <div className="mt-6 flex flex-col gap-2 rounded-xl2 border-2 border-dashed border-line p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium">Later uitbreiden met {googleSearchOption.name}</p>
          <p className="mt-1 max-w-3xl text-sm text-mute">{googleSearchOption.text}</p>
        </div>
        <span className="shrink-0 rounded-full bg-paper px-4 py-2 text-sm">Altijd mogelijk, in overleg</span>
      </div>
      <Note className="mt-8">Voorgestelde startperiode: drie maanden. Dit overzicht is een voorstel, geen overeenkomst.</Note>
    </Section>
  )
}
