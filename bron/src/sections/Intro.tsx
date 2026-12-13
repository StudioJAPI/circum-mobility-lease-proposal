import { ArrowDown, ArrowRight } from 'lucide-react'
import { FleetScene } from '../components/Scenes'
import { Chapter, Reveal, Section } from '../components/ui'
import { CircumLogo, JapiLogo } from '../components/Logos'

export function Hero() {
  return (
    <header id="introductie" className="relative overflow-hidden bg-ink pt-[68px] text-white print:pt-0">
      <div className="page relative grid min-h-[calc(100svh-68px)] print:min-h-0 grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <div className="print-only mb-6">
            <div className="flex items-center gap-4">
              <JapiLogo className="h-14 w-auto" />
              <span>×</span>
              <CircumLogo dark />
            </div>
          </div>
          <p className="eyebrow text-white/60">Studio JAPI × Circum Mobility Lease</p>
          <p className="mt-8 inline-block border border-lilac/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-lilac">
            Persoonlijk marketingvoorstel
          </p>
          <h1 className="h-display mt-6 max-w-[13ch]">
            Van zakelijke mobiliteit naar <span className="text-lilac">commerciële groei.</span>
          </h1>
          <p className="lead mt-7 max-w-xl text-white/75">
            Een geïntegreerde marketingstrategie waarmee we zakelijke eindbeslissers bereiken en commerciële kansen omzetten in waardevolle aanvragen.
          </p>
          <p className="mt-5 max-w-xl text-sm font-medium text-white">Strategie, creativiteit, advertising en data. Samengebracht in één samenwerking.</p>
          <div className="no-print mt-10 flex flex-wrap gap-3">
            <a href="#strategie" className="btn-light">
              Bekijk onze strategie <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#vergelijking" className="btn-ghost text-white">
              Bekijk de investering
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <FleetScene className="w-full" />
          <dl className="mt-8 grid grid-cols-3 border-t border-white/15 pt-6">
            {[
              ['3', 'advertentiekanalen'],
              ['90', 'dagen groeiplan'],
              ['1', 'betrokken marketingpartner'],
            ].map(([v, l]) => (
              <div key={l} className="pr-3">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-5xl leading-none text-white sm:text-6xl">{v}</dd>
                <dd className="mt-2 text-[10px] uppercase leading-snug tracking-[0.04em] text-white/60 [overflow-wrap:anywhere] sm:text-[11px] sm:tracking-[0.14em]">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <a href="#visie" className="no-print absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/40 hover:text-white lg:block" aria-label="Scroll naar de visie">
        <ArrowDown className="h-5 w-5" />
      </a>
    </header>
  )
}

export function Vision() {
  return (
    <Section id="visie" tone="paper" label="Onze visie">
      <Chapter no="01" title="Onze visie" />
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 className="h2">Zakelijke mobiliteit moet ondernemers ondersteunen, niet onnodig tijd kosten.</h2>
        </Reveal>
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-ink/80 lg:col-span-5 lg:pt-3" delay={0.1}>
          <p>
            Het selecteren van de juiste leaseoplossing vraagt om een weloverwogen zakelijke beslissing. Kosten, contractvoorwaarden, beschikbare voertuigen en de behoeften van de onderneming spelen daarbij een belangrijke rol.
          </p>
          <p>
            Circum Mobility Lease biedt ondernemers ondersteuning bij het vinden en regelen van passende mobiliteitsoplossingen: als onafhankelijke schakel tussen ondernemer en leasewereld, met persoonlijk advies en een vergelijking van meerdere leasemaatschappijen.
          </p>
          <p>
            De commerciële uitdaging ligt in het zichtbaar maken van deze toegevoegde waarde bij de juiste zakelijke beslissers, het creëren van vertrouwen en het omzetten van interesse naar concrete aanvragen.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-10 border-t border-line pt-12 lg:grid-cols-12">
        <Reveal className="text-[17px] leading-relaxed text-ink/80 lg:col-span-5">
          <p>
            Studio JAPI wil Circum Mobility Lease ondersteunen met een geïntegreerde marketingstrategie waarin strategie, creativiteit, advertising, technologie en data samenkomen. Succesvolle online marketing gaat verder dan bereik en websiteverkeer: iedere marketinginvestering moet bijdragen aan de commerciële ontwikkeling van de organisatie.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <blockquote className="border-l-4 border-lilac pl-6">
            <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Niet alleen zichtbaar worden, maar <span className="text-blue">zichtbaar resultaat</span> boeken.
            </p>
          </blockquote>
        </Reveal>
      </div>
    </Section>
  )
}

const goals = [
  ['Naamsbekendheid', 'Circum Mobility Lease positioneren als een herkenbare en betrouwbare partner binnen de zakelijke mobiliteitsmarkt.'],
  ['Relevant bereik', 'De personen bereiken die binnen ondernemingen daadwerkelijk beslissen over zakelijke lease, mobiliteitsoplossingen en wagenparken.'],
  ['Leadgeneratie', 'Geïnteresseerde zakelijke beslissers stimuleren om een offerteaanvraag te doen of contact op te nemen.'],
  ['Commercieel inzicht', 'Inzichtelijk maken welke campagnes, advertenties en doelgroepen bijdragen aan kwalitatieve aanvragen en afgesloten leasecontracten.'],
  ['Structurele groei', 'Continu leren van verzamelde data en succesvolle marketingactiviteiten verder ontwikkelen.'],
]

export function Goals() {
  return (
    <Section tone="white" label="Onze doelstellingen">
      <Chapter no="02" title="Onze doelstellingen" />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h2">Vijf doelen. Eén commerciële lijn.</h2>
          <p className="mt-6 text-mute">Van eerste herkenning tot een structureel lerende marketingmachine: iedere doelstelling bouwt voort op de vorige.</p>
        </div>
        <ol className="lg:col-span-8">
          {goals.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05}>
              <li className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-t border-line py-6 sm:grid-cols-[90px_220px_1fr]">
                <span className="font-display text-4xl leading-none text-blue transition-colors group-hover:text-lilac">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{t}</h3>
                <p className="col-span-2 mt-2 text-ink/70 sm:col-span-1 sm:mt-0">{d}</p>
                <span
                  className="col-span-full mt-4 block h-[3px] bg-blue/15"
                  aria-hidden
                >
                  <span className="block h-full bg-blue" style={{ width: `${(i + 1) * 20}%` }} />
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
