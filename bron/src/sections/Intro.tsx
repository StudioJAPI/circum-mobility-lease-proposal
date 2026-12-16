import { ArrowRight, Check, X as Cross } from 'lucide-react'
import { CircumLogo, CircumMark, JapiLogo } from '../components/Logos'
import { Kicker, Note, Reveal, Section } from '../components/ui'
import { fmtEur, managementTotal, setupGross, setupTotal } from '../lib/calc'

export function Hero() {
  return (
    <header id="top" className="relative overflow-hidden bg-paper pt-[72px]">
      <div className="page grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <div className="print-only mb-6 flex items-center gap-4">
            <CircumLogo className="h-8 w-auto" /> <span>×</span> <JapiLogo className="h-12 w-auto" />
          </div>
          <p className="kicker">Marketingvoorstel van Studio JAPI voor Circum Mobility Lease</p>
          <h1 className="h-display mt-5">
            Elke zakelijke beslisser naar de <span className="swoosh">leasetest.</span>
          </h1>
          <p className="lead mt-7 max-w-lg">
            Circum heeft een nieuwe test op de website die voor elke ondernemer de beste leaseoptie zoekt. Wij zorgen dat de juiste mensen die test doen, en dat dit leidt tot offerteaanvragen en contracten.
          </p>
          <div className="no-print mt-9 flex flex-wrap items-center gap-4">
            <a href="#campagne" className="btn-primary">Bekijk de campagne <ArrowRight className="h-4 w-4" /></a>
            <a href="#investering" className="font-medium underline decoration-2 underline-offset-[6px] hover:text-blue">Wat kost het?</a>
          </div>
        </div>
        <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px]" aria-hidden>
          <div className="absolute inset-0 overflow-hidden rounded-xl2 bg-sun">
            <div className="absolute inset-y-0 right-0 w-[62%] bg-blue-sky" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)' }} />
          </div>
          <div className="absolute left-[4%] top-[12%] flex aspect-square w-[40%] items-center justify-center rounded-xl2 bg-blue shadow-2xl sm:left-[-6%]">
            <CircumMark className="w-[58%]" />
          </div>
          <div className="absolute bottom-[8%] right-[6%] w-[62%] rounded-xl2 bg-white p-5 shadow-xl">
            <p className="text-xs font-semibold text-blue">De leasetest</p>
            <ol className="mt-3 space-y-2 text-sm">
              {['Een paar vragen over uw onderneming', 'Direct de best passende leaseoptie', 'Persoonlijk advies en offerte van Circum'].map((x, i) => (
                <li key={x} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue text-xs font-semibold text-white">{i + 1}</span>
                  {x}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="page pb-16">
        <div className="grid gap-px overflow-hidden rounded-xl2 bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Het doel', 'Zakelijke beslissers de leasetest laten doen en omzetten in aanvragen.'],
            ['Voor wie', 'Ondernemers, directeuren en wagenparkbeheerders die over lease beslissen.'],
            ['Hoe', 'LinkedIn, Meta en retargeting, met meting tot het contract.'],
            ['Onze kosten', `${fmtEur(setupTotal())} eenmalig (20% korting op ${fmtEur(setupGross())}) en ${fmtEur(managementTotal())} per maand. Het advertentiebudget komt hier los bij.`],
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
    ['Bekendheid', 'Circum herkenbaar maken als onafhankelijke partner voor zakelijke lease.'],
    ['Testdeelnames', 'Zoveel mogelijk zakelijke beslissers de leasetest laten starten en afronden.'],
    ['Aanvragen', 'Van testresultaat naar offerteaanvraag of persoonlijk gesprek.'],
    ['Commercieel inzicht', 'Per campagne zien welke deelnemers echt beslissers zijn en klant worden.'],
    ['Structurele groei', 'Elke maand leren van de data en verbeteren wat werkt.'],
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
            De leasetest is een sterke eerste stap: laagdrempelig, direct nuttig en persoonlijk. Precies wat een drukke ondernemer nodig heeft om Circum te leren kennen. De campagne draait volledig om die test.
          </p>
        </div>
        <ol className="grid gap-3 lg:col-span-7">
          {goals.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.04}>
              <li className="flex gap-5 rounded-xl2 bg-paper p-5">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-medium ${i === 1 ? 'bg-sun text-ink' : 'bg-blue text-white'}`}>{i + 1}</span>
                <div>
                  <p className="text-lg font-medium">{t}</p>
                  <p className="mt-0.5 text-ink/70">{d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export function Opportunities() {
  const items = [
    ['De test als ingang', 'Een offerte aanvragen voelt als een grote stap. Een test doen niet. Dat verlaagt de drempel en levert meer gesprekken op.'],
    ['Van auto naar oplossing', 'Ondernemers zoeken geen auto, maar een slimme zakelijke keuze. De test laat dat direct zien.'],
    ['Vertrouwen opbouwen', 'Lease is een grote beslissing. Door de mensen achter Circum te laten zien, wordt de stap naar contact kleiner.'],
    ['De juiste beslissers', 'Het offerteformulier vraagt al of iemand berijder of beslisser is. Die informatie gebruiken we om campagnes te verbeteren.'],
    ['Eerder dan de concurrent', 'Wie actief zoekt, heeft vaak al offertes opgevraagd. Via LinkedIn en Meta bereiken we ondernemers eerder, bijvoorbeeld als hun contract binnenkort afloopt.'],
  ]
  return (
    <Section id="kansen" tone="paper" label="Groeikansen">
      <Kicker no="02">Waar wij kansen zien</Kicker>
      <h2 className="h2 max-w-3xl">Vijf redenen waarom deze campagne kan werken.</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map(([t, d], i) => (
          <Reveal key={t} delay={(i % 3) * 0.05} className={i === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''}>
            <div className={`avoid-break h-full rounded-xl2 p-7 ${i === 0 ? 'bg-blue text-white' : 'bg-white'}`}>
              <p className={`text-sm font-semibold ${i === 0 ? 'text-sun' : 'text-blue'}`}>Kans {i + 1}</p>
              <p className={`mt-2 font-medium ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{t}</p>
              <p className={`mt-3 ${i === 0 ? 'text-lg text-white/85' : 'text-ink/70'}`}>{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Audience() {
  const yes = ['Ondernemers en DGA’s', 'Directeuren en CFO’s', 'Wagenpark- en mobiliteitsmanagers met mandaat', 'Inkoopmanagers met mandaat', 'Zzp’ers die zelf beslissen']
  const no = ['Medewerkers die alleen in de leaseauto rijden', 'Particulieren op zoek naar private lease']
  const segments = [
    { t: 'Zzp’ers', need: 'Duidelijkheid, gemak en persoonlijk advies', who: 'De ondernemer zelf', channel: 'Meta en retargeting', msg: 'Ontdek in een paar minuten welke lease bij u past.' },
    { t: 'MKB-eigenaren', need: 'Tijd besparen, overzicht, goede voorwaarden', who: 'Eigenaar, DGA of directeur', channel: 'Meta en LinkedIn', msg: 'Minder tijd kwijt aan lease. Meer tijd voor uw onderneming.' },
    { t: 'Bedrijven met een wagenpark', need: 'Kosten beheersen en contracten optimaliseren', who: 'CFO, wagenpark- of mobiliteitsmanager', channel: 'LinkedIn en retargeting', msg: 'Is uw huidige wagenpark nog de beste keuze?' },
    { t: 'Bedrijven met bedrijfswagens', need: 'Betrouwbaarheid en een snelle afhandeling', who: 'Eigenaar of operationeel directeur', channel: 'Meta', msg: 'Uw bedrijfswagens moeten rijden. Wij regelen de rest.' },
  ]
  return (
    <Section id="doelgroep" tone="white" label="Doelgroep">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker no="03">Wie we bereiken</Kicker>
          <h2 className="h2">De beslisser, niet alleen de berijder.</h2>
          <p className="lead mt-6">
            Wij bereiken niet alleen mensen die zakelijk willen rijden. Wij bereiken de mensen die bepalen <em>hoe</em> hun onderneming zakelijk rijdt: of er geleased wordt, met welk budget en bij wie.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-xl2 bg-blue p-7 text-white">
            <p className="font-semibold">Primaire doelgroep</p>
            <ul className="mt-4 space-y-3">
              {yes.map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-sun" aria-hidden /> {x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl2 bg-paper p-7">
            <p className="font-semibold">Niet de focus</p>
            <ul className="mt-4 space-y-3 text-ink/70">
              {no.map((x) => (
                <li key={x} className="flex gap-3"><Cross className="mt-0.5 h-5 w-5 shrink-0 text-mute" aria-hidden /> {x}</li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-sm text-mute">HR-, office-, facilitair en financieel managers zien we als beïnvloeders: zij bereiden de keuze vaak voor en krijgen daarom wel argumenten mee.</p>
          </div>
        </div>
      </div>
      <div className="mt-14">
        <p className="h3">Vier zakelijke situaties</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {segments.map((s) => (
            <div key={s.t} className="avoid-break rounded-xl2 bg-paper p-6">
              <p className="text-lg font-medium">{s.t}</p>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="text-mute">Behoefte</dt><dd>{s.need}</dd></div>
                <div><dt className="text-mute">Beslisser</dt><dd>{s.who}</dd></div>
                <div><dt className="text-mute">Kanalen</dt><dd>{s.channel}</dd></div>
                <div><dt className="text-mute">Boodschap</dt><dd className="font-medium">“{s.msg}”</dd></div>
              </dl>
            </div>
          ))}
        </div>
        <Note className="mt-5">Functietitels en situaties zijn uitgangspunten. In de kick-off toetsen we ze aan uw klantenbestand en per platform controleren we welke targeting voor lease is toegestaan.</Note>
      </div>
    </Section>
  )
}
