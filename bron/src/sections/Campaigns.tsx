import { useState, type ComponentType } from 'react'
import { Globe, MoreHorizontal, ThumbsUp, MessageCircle, Repeat2, Send, Heart, Bookmark, Search } from 'lucide-react'
import { CircumLogo } from '../components/Logos'
import { ConceptTag, Chapter, Note, Reveal, Section } from '../components/ui'
import { DeskScene, FinanceScene, FleetScene, LeaderScene, MeetingScene, VanScene } from '../components/Scenes'

type Scene = ComponentType<{ className?: string; dark?: boolean }>

function AdVisual({ scene: S, headline, dark = false, ratio = 'aspect-square' }: { scene: Scene; headline: string; dark?: boolean; ratio?: string }) {
  return (
    <div className={`relative ${ratio} overflow-hidden ${dark ? 'bg-ink text-white' : 'bg-blue-soft text-ink'}`} style={{ containerType: 'inline-size' }}>
      <S className="absolute inset-x-0 top-[8%] mx-auto h-[58%] w-[86%]" dark={dark} />
      <div className="absolute inset-x-0 bottom-0 p-[6%]">
        <p className="font-semibold leading-[1.08] tracking-tight" style={{ fontSize: 'clamp(12px, 6.4cqw, 30px)' }}>
          {headline}
        </p>
      </div>
      <div className="absolute right-[5%] top-[5%]">
        <CircumLogo dark={dark} className="scale-[0.8] origin-top-right" />
      </div>
    </div>
  )
}

function ProfileRow({ sub }: { sub: string }) {
  return (
    <div className="flex items-center gap-2.5 px-3 py-2.5">
      <span className="flex h-9 w-9 items-center justify-center bg-blue text-xs font-bold text-white">C</span>
      <div className="min-w-0 flex-1 leading-tight">
        <p className="truncate text-[13px] font-semibold">Circum Mobility Lease</p>
        <p className="flex items-center gap-1 text-[11px] text-mute">
          {sub} <Globe className="h-3 w-3" />
        </p>
      </div>
      <MoreHorizontal className="h-4 w-4 text-mute" />
    </div>
  )
}

export function FacebookAd({ headline, sub, cta, scene }: { headline: string; sub: string; cta: string; scene: Scene }) {
  return (
    <figure className="card overflow-hidden border border-line bg-white shadow-sm">
      <ProfileRow sub="Gesponsord" />
      <p className="px-3 pb-2.5 text-[13px]">{sub}</p>
      <AdVisual scene={scene} headline={headline} />
      <div className="flex items-center justify-between gap-3 bg-[#F0F2F5] px-3 py-2.5">
        <div className="min-w-0">
          <p className="text-[10px] uppercase text-mute">circummobilitylease.nl</p>
          <p className="truncate text-[13px] font-semibold">{headline}</p>
        </div>
        <span className="shrink-0 bg-[#E4E6EB] px-3 py-1.5 text-[12px] font-semibold">{cta}</span>
      </div>
      <div className="flex justify-around border-t border-line py-2 text-[12px] text-mute">
        <span className="flex items-center gap-1"><ThumbsUp className="h-3.5 w-3.5" /> Vind ik leuk</span>
        <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> Reageren</span>
        <span className="flex items-center gap-1"><Send className="h-3.5 w-3.5" /> Delen</span>
      </div>
    </figure>
  )
}

export function InstagramAd({ headline, cta, scene }: { headline: string; cta: string; scene: Scene }) {
  return (
    <figure className="card overflow-hidden border border-line bg-white shadow-sm">
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue text-[11px] font-bold text-white">C</span>
        <div className="flex-1 leading-tight">
          <p className="text-[13px] font-semibold">circummobilitylease</p>
          <p className="text-[11px] text-mute">Gesponsord</p>
        </div>
        <MoreHorizontal className="h-4 w-4" />
      </div>
      <AdVisual scene={scene} headline={headline} dark ratio="aspect-[4/5]" />
      <div className="flex items-center justify-between bg-blue px-3 py-2.5 text-[13px] font-semibold text-white">
        {cta} <span aria-hidden>›</span>
      </div>
      <div className="flex items-center gap-3 px-3 py-2.5">
        <Heart className="h-5 w-5" /> <MessageCircle className="h-5 w-5" /> <Send className="h-5 w-5" />
        <Bookmark className="ml-auto h-5 w-5" />
      </div>
    </figure>
  )
}

export function LinkedInAd({ headline, sub, cta, scene }: { headline: string; sub: string; cta: string; scene: Scene }) {
  return (
    <figure className="card overflow-hidden border border-line bg-white shadow-sm">
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <span className="flex h-10 w-10 items-center justify-center bg-blue text-xs font-bold text-white">C</span>
        <div className="flex-1 leading-tight">
          <p className="text-[13px] font-semibold">Circum Mobility Lease</p>
          <p className="text-[11px] text-mute">Gepromoot</p>
        </div>
        <MoreHorizontal className="h-4 w-4 text-mute" />
      </div>
      <p className="px-3 pb-2.5 text-[13px] leading-snug">{sub}</p>
      <AdVisual scene={scene} headline={headline} ratio="aspect-[1.91/1]" />
      <div className="flex items-center justify-between gap-3 bg-[#EEF3F8] px-3 py-3">
        <p className="min-w-0 text-[13px] font-semibold leading-snug">{headline}</p>
        <span className="shrink-0 border border-[#0A66C2] px-3 py-1 text-[12px] font-semibold text-[#0A66C2]">{cta}</span>
      </div>
      <div className="flex justify-around border-t border-line py-2 text-[12px] text-mute">
        <span className="flex items-center gap-1"><ThumbsUp className="h-3.5 w-3.5" /> Interessant</span>
        <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> Reageren</span>
        <span className="flex items-center gap-1"><Repeat2 className="h-3.5 w-3.5" /> Reposten</span>
      </div>
    </figure>
  )
}

export function GoogleAd() {
  return (
    <figure className="card border border-line bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center gap-3 border border-line px-4 py-2.5 text-sm">
        <Search className="h-4 w-4 text-mute" />
        <span>zakelijke lease vergelijken</span>
      </div>
      <div className="mt-5">
        <p className="text-[12px] font-semibold">Gesponsord</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-soft text-[10px] font-bold text-blue">C</span>
          <div className="leading-tight">
            <p className="text-[13px]">Circum Mobility Lease</p>
            <p className="text-[12px] text-mute">https://circummobilitylease.nl › offerte</p>
          </div>
        </div>
        <p className="mt-2 text-lg leading-snug text-[#1A0DAB] sm:text-xl">Zakelijke Lease | Onafhankelijk Mobiliteitsadvies</p>
        <p className="mt-1 text-[14px] leading-relaxed text-[#4D5156]">
          Ontdek welke zakelijke mobiliteitsoplossing bij uw onderneming past. Persoonlijk advies van Circum Mobility Lease.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-[#1A0DAB]">
          <span>Offerte aanvragen</span>
          <span>Over ons</span>
          <span>Contact</span>
        </div>
      </div>
    </figure>
  )
}

const searchThemes = [
  'Zakelijke lease vergelijken',
  'Zakelijke mobiliteitsoplossingen',
  'Wagenparkbeheer',
  'Financial lease vergelijken',
  'Operational lease vergelijken',
  'Zakelijke bedrijfswagens leasen',
  'Onafhankelijk leaseadvies',
]

export function Channels() {
  return (
    <>
      <Section id="campagnes" tone="paper" label="Advertentiekanalen">
        <Chapter no="07" title="Advertentiekanalen" />
        <h2 className="h2 max-w-4xl">Drie kanalen, één samenhangende aanpak richting zakelijke beslissers.</h2>

        {/* META */}
        <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-blue">A</p>
            <h3 className="h2 mt-1 !text-4xl">Meta Advertising</h3>
            <p className="mt-4 text-ink/75">
              Facebook en Instagram zetten we in om ondernemers en zakelijke beslissers zichtbaar te bereiken, herkenning te creëren, vertrouwen op te bouwen en aanvragen te realiseren. De communicatie richt zich op zakelijke verantwoordelijkheden en herkenbare ondernemerssituaties.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {['Campagne-inrichting', 'Advertentieconcepten', 'Advertentieteksten', 'Statische advertentievarianten', 'Doelgroepselectie', 'Budgetbeheer', 'Conversieoptimalisatie', 'Retargeting waar mogelijk'].map((x) => (
                <li key={x} className="border-t border-line pt-2">{x}</li>
              ))}
            </ul>
            <Note className="mt-6">
              Advertenties voor lease en financiële diensten kunnen onder speciale advertentiecategorieën vallen, met beperkte targetingopties. We gebruiken uitsluitend targeting die voor deze dienstverlening is toegestaan.
            </Note>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div>
              <ConceptTag />
              <div className="mt-3">
                <FacebookAd scene={LeaderScene} headline="U onderneemt. Wij regelen uw zakelijke mobiliteit." sub="Ontdek welke mobiliteitsoplossing aansluit op uw onderneming." cta="Ontdek uw mogelijkheden" />
              </div>
            </div>
            <div>
              <ConceptTag />
              <div className="mt-3">
                <InstagramAd scene={FleetScene} headline="U onderneemt. Wij regelen uw zakelijke mobiliteit." cta="Ontdek uw mogelijkheden" />
              </div>
            </div>
          </div>
        </div>

        {/* LINKEDIN */}
        <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-5">
            <p className="font-display text-blue">B</p>
            <h3 className="h2 mt-1 !text-4xl">LinkedIn Advertising</h3>
            <p className="mt-4 text-ink/75">
              LinkedIn krijgt een strategische rol vanwege de zakelijke context van het platform. We richten ons op ondernemers, directeuren en zakelijke beslissers, voor zover de actuele advertentieregels en targetingmogelijkheden dit toestaan. Waar relevant testen we websitecampagnes naast LinkedIn Lead Gen Forms.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Zakelijke mobiliteit', 'Kostenbeheersing', 'Onafhankelijk advies', 'Efficiënt wagenparkbeheer', 'Persoonlijke dienstverlening', 'Strategische mobiliteitskeuzes'].map((x) => (
                <span key={x} className="border border-ink/15 px-2.5 py-1 text-xs">{x}</span>
              ))}
            </div>
            <p className="mt-6 border-l-4 border-lilac pl-4 text-sm font-medium">
              We optimaliseren niet uitsluitend op het aantal aanvragen, maar ook op de commerciële relevantie van de personen die reageren.
            </p>
          </div>
          <div className="lg:order-1 lg:col-span-7">
            <ConceptTag />
            <div className="mt-3 max-w-xl">
              <LinkedInAd
                scene={LeaderScene}
                headline="Wie bepaalt binnen uw organisatie de volgende stap in mobiliteit?"
                sub="Circum Mobility Lease ondersteunt zakelijke beslissers bij het vinden van passende mobiliteitsoplossingen."
                cta="Ontdek wat mogelijk is"
              />
            </div>
          </div>
        </div>

        {/* GOOGLE */}
        <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-blue">C</p>
            <h3 className="h2 mt-1 !text-4xl">Google Search</h3>
            <p className="mt-4 text-ink/75">
              Google Search bereikt ondernemers die actief zoeken naar zakelijke lease- en mobiliteitsoplossingen. Zo benutten we bestaande commerciële zoekintentie. We starten met een gerichte testcampagne rondom commercieel relevante zoekopdrachten.
            </p>
            <p className="eyebrow mt-6 text-mute">Voorlopige zoekthema’s</p>
            <ul className="mt-2 text-sm">
              {searchThemes.map((x) => (
                <li key={x} className="border-t border-line py-2">{x}</li>
              ))}
            </ul>
            <Note className="mt-4">
              Dit zijn voorlopige thema’s, geen uitgevoerd zoekwoordonderzoek. Eigen zoekwoordonderzoek, controle op aansluiting bij de dienstverlening en de advertentievoorwaarden (inclusief eventuele verificatie voor financiële diensten) volgen in maand 1.
            </Note>
          </div>
          <div className="lg:col-span-7">
            <ConceptTag />
            <div className="mt-3">
              <GoogleAd />
            </div>
          </div>
        </div>
      </Section>
      <Retargeting />
    </>
  )
}

const journey = [
  { t: 'Eerste contact', d: 'Ziet een advertentie op Meta, LinkedIn of Google.' },
  { t: 'Websitebezoek', d: 'Bekijkt de homepage of “Over ons”.' },
  { t: 'Verdieping', d: 'Bezoekt de offertepagina, maar vraagt nog niets aan.' },
  { t: 'Retargeting', d: 'Krijgt een relevante vervolgboodschap, bijvoorbeeld over de werkwijze in vier stappen.' },
  { t: 'Aanvraag', d: 'Keert terug en vraagt een offerte aan of neemt contact op.' },
]

function Retargeting() {
  return (
    <Section tone="navy" label="Retargeting">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-lilac">Retargeting</p>
          <h3 className="h2 mt-3 !text-4xl">Een tweede kans op het juiste moment.</h3>
          <p className="mt-5 text-white/75">
            Waar voldoende geschikte doelgroepen beschikbaar zijn, creëren we aanvullende contactmomenten voor websitebezoekers, bezoekers van relevante pagina’s, personen die het aanvraagproces startten en mensen die betrokkenheid toonden bij advertenties.
          </p>
          <Note dark className="mt-6">
            Retargeting is geen afzonderlijk platform en alleen inzetbaar wanneer dit technisch en juridisch is toegestaan (inclusief cookietoestemming). Is de doelgroep nog te klein, dan zetten we het gereserveerde budget tijdelijk in op andere relevante campagnes.
          </Note>
        </div>
        <ol className="relative lg:col-span-8">
          <span className="absolute bottom-6 left-[19px] top-6 w-px bg-white/20" aria-hidden />
          {journey.map((j, i) => (
            <Reveal key={j.t} delay={i * 0.06}>
              <li className="relative flex gap-6 py-4">
                <span className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center font-display text-sm ${i === 3 ? 'bg-zest text-coal' : 'bg-white text-ink'}`}>
                  {i + 1}
                </span>
                <div>
                  <p className="text-lg font-semibold">{j.t}</p>
                  <p className="text-white/70">{j.d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

const concepts = [
  { n: 'Ontzorging', h: 'U onderneemt. Wij regelen uw zakelijke mobiliteit.', v: 'Een ondernemer in een professionele bedrijfsomgeving.', scene: LeaderScene },
  { n: 'Tijdwinst', h: 'Minder tijd kwijt aan lease. Meer tijd voor uw onderneming.', v: 'Een zakelijke beslisser die overzichtelijk zijn mogelijkheden bekijkt.', scene: DeskScene },
  { n: 'Wagenpark', h: 'Is uw huidige wagenpark nog de beste zakelijke keuze?', v: 'Een professioneel zakelijk wagenpark.', scene: FleetScene },
  { n: 'Onafhankelijk advies', h: 'Geen standaardoplossing. Wel persoonlijk advies.', v: 'Een persoonlijk adviesgesprek in een zakelijke omgeving.', scene: MeetingScene },
  { n: 'Kosten en voorwaarden', h: 'Meer overzicht. Betere zakelijke mobiliteitsbeslissingen.', v: 'Een financieel verantwoordelijke die zakelijke mogelijkheden vergelijkt.', scene: FinanceScene },
  { n: 'Eindbeslissers', h: 'Uw onderneming. Uw mobiliteit. Uw keuze.', v: 'Een ondernemer of directeur in een herkenbare zakelijke context.', scene: VanScene },
]

type Format = 'feed' | 'story' | 'linkedin'

export function Creative() {
  const [format, setFormat] = useState<Format>('feed')
  return (
    <Section tone="white" label="Creatieve strategie">
      <Chapter no="08" title="Creatieve strategie" />
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Creatief waar het opvalt. Resultaatgericht waar het telt.</h2>
        <div className="lg:col-span-5 lg:pt-3">
          <p className="text-[17px] text-ink/75">
            Zes statische advertentieconcepten in de huisstijl van Circum Mobility Lease. Maximaal zes nieuwe statische advertentievarianten per maand zijn onderdeel van het standaardbeheer.
          </p>
        </div>
      </div>
      <div className="no-print mt-10 flex flex-wrap items-center gap-3">
        <span className="text-sm text-mute">Bekijk als:</span>
        {(
          [
            ['feed', 'Feed (1:1)'],
            ['story', 'Story (9:16)'],
            ['linkedin', 'LinkedIn (1,91:1)'],
          ] as [Format, string][]
        ).map(([f, l]) => (
          <button
            key={f}
            onClick={() => setFormat(f)}
            aria-pressed={format === f}
            className={`border px-3 py-1.5 text-sm font-medium ${format === f ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}
          >
            {l}
          </button>
        ))}
      </div>
      <div className={`mt-8 grid gap-x-6 gap-y-12 ${format === 'story' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' : format === 'linkedin' ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        {concepts.map((c, i) => (
          <Reveal key={c.n} delay={(i % 3) * 0.05}>
            <figure className="avoid-break">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-display text-sm text-blue">Concept {i + 1}</span>
                <ConceptTag />
              </div>
              <AdVisual
                scene={c.scene}
                headline={c.h}
                dark={i % 2 === 1}
                ratio={format === 'story' ? 'aspect-[9/16]' : format === 'linkedin' ? 'aspect-[1.91/1]' : 'aspect-square'}
              />
              <figcaption className="mt-3">
                <p className="font-semibold">{c.n}</p>
                <p className="text-sm text-mute">Beeld: {c.v}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Note className="mt-12 max-w-3xl">
        Dit zijn advertentieconcepten, geen bestaande of gepubliceerde advertenties. De illustraties tonen de beeldrichting; in de campagnes gebruiken we professionele fotografie of eigen beeldmateriaal van Circum Mobility Lease, na inhoudelijke goedkeuring van alle claims.
      </Note>
    </Section>
  )
}

const videos = [
  {
    t: 'De zakelijke beslissing',
    open: 'Wie bepaalt binnen uw onderneming hoe er zakelijk wordt gereden?',
    angle: 'Een herkenbare situatie waarin een ondernemer verschillende mobiliteitsmogelijkheden moet beoordelen.',
    core: 'De beslissing ligt bij u. Het uitzoekwerk niet.',
    goal: 'Zakelijke eindbeslissers aanspreken en herkenning creëren.',
    frames: ['Ondernemer aan bureau, meerdere offertes', 'Close-up: vergelijken van voorwaarden', 'Gesprek met adviseur', 'Eindkaart met logo en CTA'],
  },
  {
    t: 'Tijd is waardevol',
    open: 'Hoeveel tijd bent u kwijt aan het regelen van uw zakelijke mobiliteit?',
    angle: 'Het verschil tussen zelf alle mogelijkheden uitzoeken en gebruikmaken van persoonlijk mobiliteitsadvies.',
    core: 'Uw tijd gaat naar uw onderneming.',
    goal: 'De toegevoegde waarde van ontzorging zichtbaar maken.',
    frames: ['Split screen: zelf zoeken versus advies', 'Klok en agenda vullen zich', 'Eén telefoontje, overzicht', 'Eindkaart met logo en CTA'],
  },
  {
    t: 'De mensen achter Circum',
    open: 'Waarom wij ondernemers helpen met hun mobiliteit.',
    angle: 'Een persoonlijk verhaal waarin de organisatie uitlegt waarom zij ondernemers ondersteunt bij zakelijke mobiliteitsbeslissingen.',
    core: 'Persoonlijk contact, vertrouwen voorop.',
    goal: 'Vertrouwen en autoriteit opbouwen.',
    frames: ['Portret in eigen werkomgeving', 'Ondernemer vertelt waarom', 'Werkwijze in vier stappen', 'Eindkaart met contactgegevens'],
  },
  {
    t: 'Iedere onderneming is anders',
    open: 'Een zzp’er, een MKB-bedrijf en een wagenpark. Drie vragen, drie oplossingen.',
    angle: 'Verschillende zakelijke situaties, zoals een zelfstandige ondernemer, een MKB-bedrijf en een onderneming met meerdere voertuigen.',
    core: 'Zakelijke mobiliteit vraagt om een passende oplossing.',
    goal: 'Laten zien dat zakelijke mobiliteit om maatwerk vraagt.',
    frames: ['Zzp’er onderweg', 'MKB-eigenaar op kantoor', 'Wagenpark op bedrijfsterrein', 'Eindkaart: welke oplossing past bij u?'],
  },
]

export function Videos() {
  return (
    <Section tone="paper" label="Videoconcepten">
      <Chapter no="09" title="Videoconcepten" />
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Vier verhalen voor korte zakelijke video.</h2>
        <p className="text-ink/75 lg:col-span-5 lg:pt-3">
          Professionele videoproductie is een optionele uitbreiding en valt niet standaard binnen het reguliere advertentiebeheer. Video 3 maken we uitsluitend met echte medewerkers van Circum Mobility Lease.
        </p>
      </div>
      <div className="mt-12 space-y-12">
        {videos.map((v, i) => (
          <Reveal key={v.t}>
            <article className="avoid-break grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl text-blue">V{i + 1}</span>
                  <ConceptTag>Videoconcept</ConceptTag>
                </div>
                <h3 className="h3 mt-3">{v.t}</h3>
                <p className="mt-3 text-lg font-medium leading-snug">“{v.open}”</p>
                <dl className="mt-5 space-y-3 text-sm">
                  <div><dt className="eyebrow text-mute">Creatieve invalshoek</dt><dd className="mt-1 text-ink/80">{v.angle}</dd></div>
                  <div><dt className="eyebrow text-mute">Kernboodschap</dt><dd className="mt-1 text-ink/80">{v.core}</dd></div>
                  <div><dt className="eyebrow text-mute">Commercieel doel</dt><dd className="mt-1 text-ink/80">{v.goal}</dd></div>
                </dl>
              </div>
              <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8" aria-label={`Storyboard ${v.t}`}>
                {v.frames.map((f, k) => (
                  <li key={f} className="flex flex-col">
                    <div className={`relative flex aspect-[9/16] items-end p-3 ${k === 3 ? 'bg-blue text-white' : 'bg-ink text-white'}`}>
                      <span className="absolute left-3 top-3 font-display text-xs text-white/60">{String(k + 1).padStart(2, '0')}</span>
                      {k === 0 && <span className="absolute inset-x-3 top-1/3 text-[13px] font-semibold leading-tight">{v.open}</span>}
                      {k === 3 && <span className="absolute inset-x-3 top-1/3 text-[13px] font-semibold leading-tight">{v.core}</span>}
                      <span className="h-[2px] w-full bg-white/20"><span className="block h-full bg-lilac" style={{ width: `${(k + 1) * 25}%` }} /></span>
                    </div>
                    <p className="mt-2 text-xs text-mute">{f}</p>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
