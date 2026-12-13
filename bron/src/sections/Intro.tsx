import { ArrowRight, Check, X as Cross } from 'lucide-react'
import { CircumLogo, CircumMark, JapiLogo } from '../components/Logos'
import { Kicker, Reveal, Section } from '../components/ui'
import { fmtEur, investmentSummary } from '../lib/calc'

export function Hero() {
  const from = investmentSummary('growth').regular
  return (
    <header id="top" className="relative overflow-hidden bg-paper pt-[72px]">
      <div className="page grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <div className="print-only mb-6 flex items-center gap-4">
            <CircumLogo className="h-8 w-auto" /> <span>×</span> <JapiLogo className="h-12 w-auto" />
          </div>
          <p className="kicker">Marketingvoorstel van Studio JAPI voor Circum</p>
          <h1 className="h-display mt-5">
            Meer aanvragen van de mensen die <span className="swoosh">beslissen.</span>
          </h1>
          <p className="lead mt-7 max-w-lg">
            Wij zorgen dat ondernemers en directeuren Circum leren kennen, vertrouwen en een offerte aanvragen. Met advertenties op LinkedIn, Meta en Google, en met meting tot en met het contract.
          </p>
          <div className="no-print mt-9 flex flex-wrap items-center gap-4">
            <a href="#plan" className="btn-primary">Bekijk het plan <ArrowRight className="h-4 w-4" /></a>
            <a href="#investering" className="font-medium underline decoration-2 underline-offset-[6px] hover:text-blue">Wat kost het?</a>
          </div>
        </div>
        <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px]" aria-hidden>
          <div className="absolute inset-0 overflow-hidden rounded-xl2 bg-sun">
            <div className="absolute inset-y-0 right-0 w-[62%] bg-blue-sky" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)' }} />
            <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-r from-blue to-blue-sky" />
          </div>
          <div className="absolute left-[4%] top-[18%] sm:left-[-6%] flex aspect-square w-[42%] items-center justify-center rounded-xl2 bg-blue shadow-2xl">
            <CircumMark className="w-[58%]" />
          </div>
          <div className="absolute bottom-[10%] right-[6%] w-[54%] rounded-xl2 bg-white p-5 shadow-xl">
            <p className="text-xs font-semibold text-mute">Het plan in drie cijfers</p>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                ['3', 'kanalen'],
                ['90', 'dagen'],
                ['1', 'vast team'],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-3xl font-medium text-blue">{v}</dd>
                  <dd className="text-xs text-mute">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="page pb-16">
        <div className="grid gap-px overflow-hidden rounded-xl2 bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Het doel', 'Meer offerteaanvragen van zakelijke beslissers.'],
            ['Voor wie', 'Ondernemers, directeuren en wagenparkbeheerders die over lease beslissen.'],
            ['Hoe', 'LinkedIn, Meta en Google Search, gestart en bijgestuurd in 90 dagen.'],
            ['Investering', `Vanaf ${fmtEur(from)} per maand, inclusief advertentiebudget.`],
          ].map(([t, d]) => (
            <div key={t} className="bg-white p-6">
              <p className="text-sm font-semibold text-blue">{t}</p>
              <p className="mt-2 text-[15px] leading-snug">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

export function Goal() {
  const goals = [
    ['Gezien worden', 'Circum herkenbaar maken bij ondernemers die nu of binnenkort over lease beslissen.'],
    ['Aanvragen krijgen', 'Meer offerteaanvragen en contactverzoeken via de website.'],
    ['Weten wat werkt', 'Per campagne zien welke aanvragen echt tot een gesprek of contract leiden.'],
  ]
  return (
    <Section id="doel" tone="white" label="Het doel">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker no="01">Het doel</Kicker>
          <h2 className="h2">
            Niet zoveel mogelijk klikken. Wel <span className="swoosh swoosh-blue">de juiste aanvragen.</span>
          </h2>
          <p className="lead mt-6">
            Circum helpt ondernemers onafhankelijk aan de juiste leaseoplossing. Die waarde moet zichtbaar worden bij de mensen die de keuze maken.
          </p>
        </div>
        <ol className="grid gap-4 lg:col-span-7">
          {goals.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06}>
              <li className="flex gap-5 rounded-xl2 bg-paper p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue text-lg font-medium text-white">{i + 1}</span>
                <div>
                  <p className="h3">{t}</p>
                  <p className="mt-1 text-ink/70">{d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export function Audience() {
  const yes = ['Ondernemers en DGA’s', 'Directeuren en CFO’s', 'Wagenpark- en mobiliteitsmanagers met mandaat', 'Zzp’ers die zelf beslissen']
  const no = ['Medewerkers die alleen in de leaseauto rijden', 'Particulieren op zoek naar private lease']
  const segments = [
    ['Zzp’ers', 'Willen duidelijkheid en persoonlijk advies.'],
    ['MKB-eigenaren', 'Willen tijd besparen en overzicht.'],
    ['Bedrijven met een wagenpark', 'Willen grip op kosten en contracten.'],
    ['Bedrijven met bedrijfswagens', 'Willen dat het gewoon rijdt en geregeld is.'],
  ]
  return (
    <Section id="doelgroep" tone="paper" label="Doelgroep">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker no="02">Wie we bereiken</Kicker>
          <h2 className="h2">De beslisser, niet alleen de berijder.</h2>
          <p className="lead mt-6">
            Uw eigen offerteformulier vraagt al: <em>“Ik ben berijder of beslisser.”</em> Dat onderscheid maken wij leidend in alle campagnes.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-xl2 bg-blue p-7 text-white">
            <p className="font-semibold">Hier richten we ons op</p>
            <ul className="mt-4 space-y-3">
              {yes.map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-sun" aria-hidden /> {x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl2 bg-white p-7">
            <p className="font-semibold">Niet de focus</p>
            <ul className="mt-4 space-y-3 text-ink/70">
              {no.map((x) => (
                <li key={x} className="flex gap-3"><Cross className="mt-0.5 h-5 w-5 shrink-0 text-mute" aria-hidden /> {x}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-mute">HR-, office- en financieel managers zien we als beïnvloeders: zij bereiden de keuze vaak voor.</p>
          </div>
        </div>
      </div>
      <div className="mt-12">
        <p className="font-semibold">Vier typische situaties</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {segments.map(([t, d]) => (
            <div key={t} className="rounded-xl2 bg-white p-5">
              <p className="font-medium">{t}</p>
              <p className="mt-1 text-sm text-mute">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-mute">Deze situaties toetsen we in de kick-off aan uw eigen klantenbestand.</p>
      </div>
    </Section>
  )
}
