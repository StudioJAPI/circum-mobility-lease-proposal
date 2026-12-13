import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Chapter, Note, Reveal, Section } from '../components/ui'
import { DeskScene, FinanceScene, FleetScene, LeaderScene, MeetingScene, VanScene } from '../components/Scenes'

const opportunities = [
  {
    t: 'Van voertuig naar zakelijke oplossing',
    lead: 'Ondernemers zijn niet uitsluitend op zoek naar een auto. Zij willen een passende zakelijke mobiliteitsoplossing.',
    body: 'De communicatie stelt daarom de praktische en commerciële voordelen van Circum Mobility Lease centraal: onafhankelijk vergelijken, persoonlijk advies en volledige ontzorging van aanvraag tot aflevering.',
    scene: DeskScene,
  },
  {
    t: 'Vertrouwen als conversiefactor',
    lead: 'Een leaseovereenkomst is een belangrijke zakelijke beslissing.',
    body: 'Door de mensen achter Circum Mobility Lease zichtbaar te maken, expertise te tonen en de dienstverlening begrijpelijk uit te leggen, bouwen we aan vertrouwen vóórdat een beslisser contact opneemt.',
    scene: MeetingScene,
  },
  {
    t: 'De juiste beslissers bereiken',
    lead: 'Niet iedere geïnteresseerde bezoeker heeft de bevoegdheid om een zakelijke leaseovereenkomst af te sluiten.',
    body: 'Het offerteformulier van Circum vraagt al of iemand berijder of beslisser is. Dat onderscheid maken we leidend in campagnes en creatie, zodat we de commerciële relevantie van aanvragen vergroten.',
    scene: LeaderScene,
  },
  {
    t: 'Actieve en latente vraag combineren',
    lead: 'Wij combineren social advertising met zoekmachineadvertenties.',
    body: 'Zo bereiken we ondernemers die actief zoeken naar zakelijke lease, maar ook ondernemers die binnenkort mogelijk een nieuwe mobiliteitsoplossing nodig hebben, bijvoorbeeld omdat een contract afloopt.',
    scene: FleetScene,
  },
  {
    t: 'Optimaliseren op commerciële waarde',
    lead: 'Niet iedere aanvraag heeft dezelfde waarde.',
    body: 'Door marketingdata waar mogelijk te koppelen aan het CRM-systeem, optimaliseren we steeds gerichter op relevante aanvragen en commerciële resultaten in plaats van op losse klikken.',
    scene: FinanceScene,
  },
]

export function Opportunities() {
  const [i, setI] = useState(0)
  const O = opportunities[i]
  return (
    <Section id="groeikansen" tone="ink" label="Groeikansen">
      <Chapter no="03" title="Waar wij commerciële kansen zien" dark />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2">Vijf kansen om zichtbaarheid om te zetten in aanvragen.</h2>
          <ol className="no-print mt-10 border-t border-white/15" role="tablist" aria-label="Groeikansen">
            {opportunities.map((o, idx) => (
              <li key={o.t}>
                <button
                  role="tab"
                  aria-selected={i === idx}
                  onClick={() => setI(idx)}
                  className={`flex w-full items-baseline gap-4 border-b border-white/15 py-4 text-left transition-colors ${
                    i === idx ? 'text-white' : 'text-white/50 hover:text-white/80'
                  }`}
                >
                  <span className={`font-display text-xl ${i === idx ? 'text-lilac' : ''}`}>{String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-lg font-medium">{o.t}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="no-print lg:col-span-7" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.35 }}
              className="border border-white/15 p-6 sm:p-10"
            >
              <O.scene className="mb-8 h-48 w-full sm:h-56" dark />
              <p className="font-display text-lilac">Kans {String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{O.t}</h3>
              <p className="mt-4 text-lg text-white">{O.lead}</p>
              <p className="mt-3 text-white/70">{O.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="print-only col-span-full">
          {opportunities.map((o, idx) => (
            <div key={o.t} className="avoid-break border-t border-white/20 py-3">
              <p className="font-semibold">
                {String(idx + 1).padStart(2, '0')}. {o.t}
              </p>
              <p className="text-sm">{o.lead} {o.body}</p>
            </div>
          ))}
        </div>
      </div>
      <Note dark className="mt-12 max-w-2xl">
        Bewust zonder impactpercentages: de werkelijke bijdrage van iedere kans wordt pas zichtbaar na de eerste campagnedata.
      </Note>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

const primary = [
  ['Ondernemers en bedrijfseigenaren', 'Eindverantwoordelijk voor zakelijke investeringen', 'Kosten, gemak en tijdsbesparing'],
  ['Directeuren en DGA’s', 'Strategische en financiële besluitvorming', 'Overzicht en betrouwbaarheid'],
  ['CEO’s en algemeen directeuren', 'Beslissen over organisatorische investeringen', 'Efficiëntie en strategische waarde'],
  ['CFO’s en financieel directeuren', 'Financiële goedkeuring', 'Kostenbeheersing en contractvoorwaarden'],
  ['Wagenparkbeheerders met mandaat', 'Beslissen over zakelijke voertuigen', 'Efficiënt wagenparkbeheer'],
  ['Mobiliteitsmanagers met mandaat', 'Verantwoordelijk voor mobiliteitsbeleid', 'Passende mobiliteitsoplossingen'],
  ['Inkoopmanagers met mandaat', 'Selecteren van zakelijke leveranciers', 'Prijs, kwaliteit en voorwaarden'],
  ['Zzp’ers', 'Zelfstandig eindbeslisser', 'Gemak, duidelijkheid en persoonlijk advies'],
]

const decisions = [
  'Of er binnen het bedrijf geleased gaat worden',
  'Wanneer er een leaseovereenkomst wordt afgesloten',
  'Welke leasevorm wordt gekozen',
  'Welk budget beschikbaar wordt gesteld',
  'Welke aanbieder wordt geselecteerd',
  'Hoe zakelijke mobiliteit wordt georganiseerd',
  'Wanneer contracten worden vervangen of verlengd',
]

const tiers = [
  {
    key: 'beslisser',
    label: 'Eindbeslissers',
    role: 'Primaire doelgroep',
    people: 'Ondernemers, DGA’s, directeuren, CFO’s, wagenpark-, mobiliteits- en inkoopmanagers met mandaat, zzp’ers',
    approach: 'Alle campagnes, boodschappen en optimalisaties zijn primair op deze groep gericht.',
    weight: 'w-full',
  },
  {
    key: 'beinvloeder',
    label: 'Beïnvloeders',
    role: 'Secundaire doelgroep',
    people: 'HR-managers, officemanagers, financieel managers, facilitair managers, interne mobiliteitsadviseurs',
    approach: 'Zij bereiden de beslissing voor. Wij geven hen argumenten en overzicht om intern te delen.',
    weight: 'w-2/3',
  },
  {
    key: 'gebruiker',
    label: 'Gebruikers',
    role: 'Geen primaire focus',
    people: 'Medewerkers die uiteindelijk in een leaseauto of bedrijfswagen rijden',
    approach: 'Niet de focus van de advertenties. Wel relevant voor het latere adviestraject.',
    weight: 'w-1/3',
  },
]

const segments = [
  {
    n: 'Zelfstandig ondernemerschap',
    desc: 'Ondernemers die zelf beslissen over hun zakelijke mobiliteit.',
    needs: ['Duidelijkheid', 'Gemak', 'Persoonlijk advies', 'Kostenbeheersing'],
    who: 'Zzp’er of eigenaar-ondernemer',
    msg: 'U onderneemt. Wij regelen uw zakelijke mobiliteit.',
    approach: 'Meta en Google Search met heldere, persoonlijke boodschappen en een laagdrempelige offerteaanvraag.',
    scene: DeskScene,
  },
  {
    n: 'MKB en bedrijfseigenaren',
    desc: 'Bedrijfseigenaren die verantwoordelijk zijn voor één of meerdere zakelijke voertuigen.',
    needs: ['Tijdwinst', 'Efficiëntie', 'Overzicht', 'Passende contractvoorwaarden'],
    who: 'Eigenaar, DGA of directeur',
    msg: 'Minder tijd kwijt aan lease. Meer tijd voor uw onderneming.',
    approach: 'Combinatie van Meta en LinkedIn, met retargeting richting de offertepagina.',
    scene: LeaderScene,
  },
  {
    n: 'Bedrijven met wagenparken',
    desc: 'Zakelijke beslissers die verantwoordelijk zijn voor meerdere voertuigen.',
    needs: ['Wagenparkbeheer', 'Kostenbeheersing', 'Contractoptimalisatie', 'Langetermijnplanning'],
    who: 'CFO, wagenpark- of mobiliteitsmanager met mandaat',
    msg: 'Is uw huidige wagenpark nog de beste zakelijke keuze?',
    approach: 'LinkedIn als hoofdkanaal, aangevuld met Google Search op vergelijkings- en wagenparkthema’s.',
    scene: FleetScene,
  },
  {
    n: 'Bedrijven met bedrijfswagens',
    desc: 'Ondernemers voor wie zakelijke voertuigen essentieel zijn voor de dagelijkse bedrijfsvoering.',
    needs: ['Praktische mobiliteit', 'Betrouwbaarheid', 'Continuïteit', 'Efficiënte afhandeling'],
    who: 'Eigenaar of operationeel directeur',
    msg: 'Uw bedrijfswagens moeten rijden. Wij regelen de rest.',
    approach: 'Meta met praktische, herkenbare situaties en Google Search op bedrijfswagenthema’s.',
    scene: VanScene,
  },
]

export function Audience() {
  const [tier, setTier] = useState('beslisser')
  const [seg, setSeg] = useState(0)
  const S = segments[seg]
  return (
    <>
      <Section id="doelgroepen" tone="paper" label="Doelgroepen">
        <Chapter no="04" title="De primaire doelgroep: zakelijke eindbeslissers" />
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="h2">
              Wij bereiken niet alleen mensen die zakelijk willen rijden. Wij bereiken de mensen die <span className="text-blue">bepalen hoe hun onderneming zakelijk rijdt.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pt-3" delay={0.1}>
            <p className="text-[17px] leading-relaxed text-ink/80">
              De volledige strategie is gericht op personen die binnen een onderneming daadwerkelijk beslissingsbevoegdheid hebben over zakelijke lease. Niet primair op de medewerkers die uiteindelijk in de leaseauto gaan rijden.
            </p>
            <div className="mt-6 border border-blue/30 bg-blue-soft/60 p-5">
              <p className="eyebrow text-blue">Uit onze websiteanalyse</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                Het offerteformulier op circummobilitylease.nl vraagt al: <em>“Ik ben: berijder of beslisser.”</em> Dat onderscheid bestaat dus al in het aanvraagproces. Wij maken het leidend in targeting, creatie en meting.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="h3">Wie bepaalt…</h3>
            <ul className="mt-5 space-y-2.5">
              {decisions.map((d) => (
                <li key={d} className="flex gap-3 text-ink/80">
                  <span className="mt-2.5 h-px w-4 shrink-0 bg-blue" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h3 className="h3">De beslissersstructuur</h3>
            <p className="mt-2 text-sm text-mute">Klik op een laag voor de rol in onze aanpak.</p>
            <div className="mt-5 space-y-2">
              {tiers.map((t) => {
                const active = tier === t.key
                return (
                  <button
                    key={t.key}
                    onClick={() => setTier(t.key)}
                    aria-pressed={active}
                    className={`block w-full text-left transition-colors ${active ? 'text-white' : 'text-ink'}`}
                  >
                    <span
                      className={`flex items-center justify-between px-5 py-4 ${t.weight} ${
                        active ? (t.key === 'beslisser' ? 'bg-blue' : 'bg-ink') : t.key === 'beslisser' ? 'bg-blue-soft' : 'bg-white'
                      } border border-ink/10`}
                    >
                      <span className="font-semibold">{t.label}</span>
                      <span className="hidden text-[11px] uppercase tracking-[0.14em] opacity-70 sm:inline">{t.role}</span>
                    </span>
                  </button>
                )
              })}
            </div>
            {tiers
              .filter((t) => t.key === tier)
              .map((t) => (
                <div key={t.key} className="no-print mt-5 border-l-2 border-blue pl-4">
                  <p className="text-sm text-ink">{t.people}</p>
                  <p className="mt-1 text-sm text-mute">{t.approach}</p>
                </div>
              ))}
            <div className="print-only mt-4 text-sm">
              {tiers.map((t) => (
                <p key={t.key} className="mb-2">
                  <strong>{t.label}</strong> ({t.role}): {t.people}. {t.approach}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-x-auto">
          <table className="tbl w-full min-w-[640px] text-sm">
            <caption className="mb-4 text-left">
              <span className="h3">Primaire doelgroepen</span>
            </caption>
            <thead>
              <tr>
                <th>Doelgroep</th>
                <th>Rol binnen de besluitvorming</th>
                <th>Belangrijkste behoefte</th>
              </tr>
            </thead>
            <tbody>
              {primary.map(([a, b, c]) => (
                <tr key={a} className="transition-colors hover:bg-white">
                  <td className="font-semibold">{a}</td>
                  <td className="text-ink/75">{b}</td>
                  <td className="text-ink/75">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-base font-semibold">Secundaire doelgroepen: beïnvloeders</h3>
            <p className="mt-2 text-sm text-mute">
              HR-managers, officemanagers, financieel managers, facilitair managers en interne mobiliteitsadviseurs. Zij oefenen invloed uit op de besluitvorming, maar nemen niet noodzakelijk zelf de eindbeslissing.
            </p>
          </div>
          <Note>
            De genoemde functietitels zijn strategische doelgroephypotheses. Vóór de campagne-inrichting controleren we per platform of deze doelgroepen voor zakelijke lease- en financiële dienstverlening bereikt mogen en kunnen worden.
          </Note>
        </div>
      </Section>

      <Section tone="white" label="Zakelijke doelgroepsegmenten">
        <Chapter no="05" title="Zakelijke doelgroepsegmenten" />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="h2 max-w-3xl">Vier bedrijfssituaties, vier commerciële invalshoeken.</h2>
          <p className="max-w-sm text-sm text-mute">
            Circum richt zich volgens de eigen website op het midden- en kleinbedrijf en spreekt ook wagenparken aan. Bedrijfswagens worden daar niet expliciet genoemd. Alle vier segmenten zijn daarom hypotheses die we in de kick-off samen toetsen.
          </p>
        </div>
        <div className="no-print mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4" role="tablist">
          {segments.map((s, idx) => (
            <button
              key={s.n}
              role="tab"
              aria-selected={seg === idx}
              onClick={() => setSeg(idx)}
              className={`p-4 text-left transition-colors ${seg === idx ? 'bg-ink text-white' : 'bg-white hover:bg-paper'}`}
            >
              <span className={`font-display text-sm ${seg === idx ? 'text-lilac' : 'text-blue'}`}>Segment {idx + 1}</span>
              <span className="mt-1 block text-sm font-semibold leading-tight">{s.n}</span>
            </button>
          ))}
        </div>
        <div className="no-print grid gap-0 border border-t-0 border-line lg:grid-cols-12">
          <div className="flex items-center justify-center bg-paper p-8 lg:col-span-5">
            <S.scene className="h-56 w-full" />
          </div>
          <div className="p-6 sm:p-10 lg:col-span-7">
            <SegmentBody s={S} />
          </div>
        </div>
        <div className="print-only mt-6">
          {segments.map((s, i) => (
            <div key={s.n} className="avoid-break border-t border-line py-4">
              <p className="font-semibold">Segment {i + 1}: {s.n}</p>
              <SegmentBody s={s} />
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}

function SegmentBody({ s }: { s: (typeof segments)[number] }) {
  return (
    <div>
      <p className="text-lg">{s.desc}</p>
      <dl className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <dt className="eyebrow text-mute">Zakelijke behoefte</dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {s.needs.map((n) => (
              <span key={n} className="border border-line px-2 py-1 text-xs">
                {n}
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt className="eyebrow text-mute">Relevante eindbeslisser</dt>
          <dd className="mt-2 text-sm">{s.who}</dd>
        </div>
        <div>
          <dt className="eyebrow text-mute">Mogelijke advertentieboodschap</dt>
          <dd className="mt-2 text-lg font-semibold leading-snug">“{s.msg}”</dd>
        </div>
        <div>
          <dt className="eyebrow text-mute">Voorgestelde aanpak</dt>
          <dd className="mt-2 text-sm text-ink/75">{s.approach}</dd>
        </div>
      </dl>
    </div>
  )
}
