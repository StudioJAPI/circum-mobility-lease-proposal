import { ArrowRight, Mail, Phone, Printer } from 'lucide-react'
import { Chapter, Note, Reveal, Section } from '../components/ui'
import { JapiLogo, CircumLogo } from '../components/Logos'
import { budgets, client, initialPeriodMonths, leadinfo, studioJapi, videoOptions } from '../config/proposal'
import { fmtEur, investmentSummary } from '../lib/calc'
import { useProposal } from '../state'

const extras = [
  ['SEO', 'Structurele zichtbaarheid opbouwen binnen zoekmachines rondom relevante zakelijke lease- en mobiliteitsthema’s.'],
  ['GEO', 'Onderzoeken hoe Circum Mobility Lease beter zichtbaar wordt binnen AI-zoekmachines en AI-gegenereerde antwoorden.'],
  ['Organische socialmediacontent', 'Doorlopend werken aan herkenning, expertise en vertrouwen.'],
  ['Conversieoptimalisatie', 'Onderzoeken hoe meer relevante websitebezoekers kunnen worden omgezet in aanvragen.'],
  ['Doelgroepspecifieke landingspagina’s', 'Pagina’s die beter aansluiten op specifieke zakelijke mobiliteitsbehoeften.'],
  ['Klantverhalen en videoproductie', 'De expertise en toegevoegde waarde van Circum Mobility Lease zichtbaar maken.'],
  ['Geautomatiseerde leadopvolging', 'Onderzoeken hoe aanvragen efficiënt en persoonlijk opgevolgd kunnen worden.'],
]

export function Extras() {
  return (
    <Section tone="paper" label="Aanvullende groeimogelijkheden">
      <Chapter no="25" title="Aanvullende groeimogelijkheden" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h2 !text-4xl sm:!text-5xl">Waar we daarna samen naartoe kunnen groeien.</h2>
          <Note className="mt-6">
            Deze mogelijkheden zijn geen onderdeel van het standaardpakket. Voor deze diensten zijn nog geen vaste prijzen vastgesteld, met uitzondering van de videopakketten.
          </Note>
        </div>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-8">
          {extras.map(([t, d], i) => (
            <li key={t} className={`bg-paper p-6 ${i === extras.length - 1 ? 'sm:col-span-2' : ''}`}>
              <p className="font-semibold">{t}</p>
              <p className="mt-1 text-sm text-mute">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Roles() {
  const cols = [
    { t: 'Studio JAPI', items: ['Strategie', 'Advertentie-inrichting', 'Creatieve concepten', 'Advertentieteksten', 'Trackingconfiguratie', 'Campagnebeheer', 'Data-analyse', 'Rapportage', 'Optimalisatie', 'Commercieel marketingadvies'] },
    { t: 'Circum Mobility Lease', items: ['Noodzakelijke toegangsrechten beschikbaar stellen', 'Inhoudelijke goedkeuring van commerciële claims', 'Relevant beeldmateriaal indien aanwezig', 'Goedkeuring van campagnes', 'Opvolging van ontvangen aanvragen', 'Terugkoppeling over leadkwaliteit', 'Relevante CRM-mogelijkheden beschikbaar stellen', 'Betaling van advertentiebudgetten', 'Betaling van externe softwarekosten'] },
    { t: 'Eventuele webdeveloper', items: ['Alleen bij aanvullende technische werkzaamheden', 'Maatwerk in het offerteproces', 'DataLayer-aanpassingen', 'CRM-API’s of webhooks', 'DNS-aanpassingen', 'Omvangrijke websiteontwikkeling'] },
  ]
  return (
    <Section tone="white" label="Samenwerking en verantwoordelijkheden">
      <Chapter no="26" title="Samenwerking en verantwoordelijkheden" />
      <h2 className="h2 max-w-3xl">Duidelijke afspraken. Wie doet wat.</h2>
      <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
        {cols.map((c, i) => (
          <div key={c.t} className={`p-6 sm:p-8 ${i === 0 ? 'bg-ink text-white' : i === 1 ? 'bg-blue-soft' : 'bg-white'}`}>
            <p className={`font-display text-sm ${i === 0 ? 'text-lilac' : 'text-blue'}`}>0{i + 1}</p>
            <p className="mt-1 text-xl font-semibold">{c.t}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {c.items.map((x) => (
                <li key={x} className={`border-t pt-2 ${i === 0 ? 'border-white/15' : 'border-ink/10'}`}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Note className="mt-6 max-w-3xl">
        We onderzoeken eerst wat Studio JAPI binnen de bestaande WordPress-omgeving zelfstandig kan realiseren. Over maatwerkintegraties doen we pas een definitieve toezegging nadat de technische mogelijkheden zijn gecontroleerd.
      </Note>
    </Section>
  )
}

export function Privacy() {
  const items = ['Professioneel toestemmingsbeheer', 'Dataminimalisatie', 'Veilige verwerking van marketingdata', 'Toegangsbeheer', 'Respecteren van cookievoorkeuren', 'Relevante privacyverplichtingen', 'Geldende advertentieplatformvoorwaarden']
  return (
    <Section tone="navy" label="Privacy en gegevensbescherming">
      <Chapter no="27" title="Privacy en gegevensbescherming" dark />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="h2 !text-4xl sm:!text-5xl">Meten met respect voor toestemming.</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {items.map((x) => (
              <li key={x} className="border border-white/25 px-3 py-1.5 text-sm">{x}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-4 lg:col-span-6">
          <p className="text-white/80">Server-side tracking gebruiken we nooit om geweigerde toestemming te omzeilen. Onnodige persoonsgegevens en financiële aanvraaggegevens delen we niet met advertentieplatformen.</p>
          <p className="text-white/80">Vóór de campagne-inrichting controleren we de actuele regels voor advertenties rond zakelijke lease en financiële dienstverlening, en of targetingopties, retargeting en conversiegegevens voor deze dienstverlening zijn toegestaan.</p>
          <Note dark>
            Wij claimen niet dat tracking automatisch volledig AVG-conform is. De definitieve inrichting moet technisch en juridisch worden beoordeeld.
          </Note>
        </div>
      </div>
    </Section>
  )
}

export function WhyJapi() {
  const beliefs = ['Korte communicatielijnen', 'Persoonlijke samenwerking', 'Transparante resultaten', 'Creatieve expertise', 'Technische kennis', 'Datagedreven optimalisatie', 'Structureel meedenken', 'Duidelijke afspraken']
  return (
    <Section tone="paper" label="Waarom Studio JAPI">
      <Chapter no="28" title="Waarom Studio JAPI?" />
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <figure className="relative">
            <img src={`${import.meta.env.BASE_URL}img/jasper-en-pim.jpg`} alt="Jasper van Rooij en Pim van Workum, oprichters van Studio JAPI" className="aspect-[4/5] w-full object-cover" loading="lazy" width={1120} height={1400} />
            <figcaption className="mt-3 text-sm text-mute">Jasper van Rooij en Pim van Workum, oprichters van Studio JAPI</figcaption>
          </figure>
        </Reveal>
        <div className="lg:col-span-7">
          <h2 className="h2">Creatieve marketing met een technische en datagedreven aanpak.</h2>
          <p className="mt-6 text-[17px] text-ink/75">
            Studio JAPI is een creatief marketingbureau uit Eindhoven, opgericht door twee vrienden. U werkt direct met de mensen die uw campagnes bedenken, bouwen en optimaliseren.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 sm:grid-cols-4">
            {beliefs.map((b, i) => (
              <li key={b} className="border-t border-line py-3 text-sm font-medium">
                <span className="block font-display text-xs text-blue">{String(i + 1).padStart(2, '0')}</span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 border-l-4 border-blue bg-white p-5 text-sm">
            <strong>Uw accounts, uw data.</strong> Circum Mobility Lease blijft eigenaar van de eigen marketingaccounts en data.
          </div>
          <blockquote className="mt-10">
            <p className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              Wij willen niet uitsluitend advertenties beheren. Wij willen samen bouwen aan een marketingstrategie die steeds slimmer, relevanter en effectiever wordt.
            </p>
            <p className="mt-4 text-lg text-blue">Samen bouwen aan zichtbaarheid, vertrouwen en commerciële groei.</p>
          </blockquote>
        </div>
      </div>
    </Section>
  )
}

export function Cta() {
  const { budget, ext } = useProposal()
  const s = investmentSummary(budget, ext)
  const lines = [
    `Hallo Pim en Jasper,`,
    ``,
    `Graag bespreken wij het marketingvoorstel voor ${client.name}.`,
    ``,
    `Gekozen advertentiebudget: ${budgets[budget].name}`,
    `Videoproductie: ${videoOptions[ext.video].label}${ext.video !== 'none' ? ` (+${fmtEur(videoOptions[ext.video].amount)} p/m)` : ''}`,
    `Leadinfo: ${ext.leadinfo ? `ja (vanaf ${fmtEur(leadinfo.amount)} p/m)` : 'nee'}`,
    `Uitbreidingen vanaf maand: ${ext.extensionsStartMonth}`,
    ``,
    `Investering maand 1: ${fmtEur(s.month1)}`,
    `Reguliere maandelijkse investering vanaf maand 2: ${fmtEur(s.regular)}`,
    `Totale investering eerste ${initialPeriodMonths} maanden: ${fmtEur(s.period)}`,
    `(alle bedragen exclusief btw, indicatief overzicht, niet bindend)`,
    ``,
    `Met vriendelijke groet,`,
  ]
  const mailto = `mailto:${studioJapi.email}?subject=${encodeURIComponent(`Marketingvoorstel ${client.name} – ${budgets[budget].name}`)}&body=${encodeURIComponent(lines.join('\n'))}`

  return (
    <section id="contact" className="bg-ink py-24 text-white sm:py-32" aria-label="Volgende stap">
      <div className="page">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lilac">De volgende stap</p>
            <h2 className="h-display mt-5">Klaar voor de volgende stap?</h2>
            <p className="lead mt-6 max-w-xl text-white/75">
              Samen bepalen we welk advertentiebudget aansluit op uw ambities en bouwen we aan een marketingstrategie die de juiste zakelijke beslissers bereikt.
            </p>
            <div className="no-print mt-10 flex flex-wrap gap-3">
              <a href={mailto} className="btn-light">
                <Mail className="h-4 w-4" /> Bespreek het voorstel
              </a>
              <a href="#overzicht" className="btn-ghost">Bekijk mijn gekozen investering</a>
              <a href="#vergelijking" className="btn-ghost">Vergelijk beide budgetten</a>
              <button onClick={() => window.print()} className="btn-ghost">
                <Printer className="h-4 w-4" /> Print of download als PDF
              </button>
            </div>
            <p className="no-print mt-4 text-xs text-white/50">De knop “Bespreek het voorstel” opent uw e-mailprogramma met uw keuze in de berichttekst. Er wordt niets automatisch verzonden.</p>
          </div>
          <div className="lg:col-span-5">
            <div className="border border-white/15 p-6 sm:p-8">
              <p className="eyebrow text-white/60">Uw keuze</p>
              <p className="mt-2 text-2xl font-semibold">{budgets[budget].name}</p>
              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-white/60">Maand 1</dt><dd className="num">{fmtEur(s.month1)}</dd></div>
                <div className="flex justify-between"><dt className="text-white/60">Vanaf maand 2</dt><dd className="num">{fmtEur(s.regular)}</dd></div>
                <div className="flex justify-between border-t border-white/15 pt-2 font-semibold"><dt>Eerste {initialPeriodMonths} maanden</dt><dd className="num">{fmtEur(s.period)}</dd></div>
              </dl>
              <a href="#overzicht" className="no-print mt-5 inline-flex items-center gap-1 text-sm text-lilac">Aanpassen <ArrowRight className="h-3.5 w-3.5" /></a>
            </div>
            <div className="mt-6 space-y-2 text-sm">
              <a href={`mailto:${studioJapi.email}`} className="flex items-center gap-3 hover:text-lilac"><Mail className="h-4 w-4" /> {studioJapi.email}</a>
              <a href={`tel:${studioJapi.phoneHref}`} className="flex items-center gap-3 hover:text-lilac"><Phone className="h-4 w-4" /> {studioJapi.phoneDisplay}</a>
            </div>
          </div>
        </div>
        <footer className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8 text-xs text-white/50">
          <div className="flex items-center gap-4">
            <JapiLogo className="h-12 w-auto" />
            <span>×</span>
            <CircumLogo dark />
          </div>
          <p>
            Vertrouwelijk marketingvoorstel · {studioJapi.legal} · {studioJapi.city} · KvK {studioJapi.kvk} · Alle bedragen exclusief btw
          </p>
        </footer>
      </div>
    </section>
  )
}
