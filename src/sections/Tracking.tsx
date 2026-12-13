import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Chapter, Expand, Note, Reveal, Section } from '../components/ui'

const stack = [
  { g: 'Basis', items: [
    ['Google Tag Manager', 'Centrale omgeving waarin website- en conversietracking wordt beheerd.'],
    ['Google Analytics 4', 'Inzicht in websitegedrag, verkeersbronnen en relevante gebeurtenissen.'],
    ['UTM-parameters', 'Campagneherkomst en advertentieprestaties inzichtelijk maken.'],
    ['Conversietriggers', 'Belangrijke websitegebeurtenissen en formulierstappen meetbaar maken.'],
  ] },
  { g: 'Toestemming', items: [
    ['Complianz Premium', 'Professioneel cookietoestemmingsbeheer binnen WordPress.'],
    ['Google Consent Mode V2', 'Google-tracking afstemmen op de geregistreerde toestemming van websitebezoekers.'],
  ] },
  { g: 'Advertentieplatformen', items: [
    ['Meta Pixel', 'Relevante websiteconversies en toegestane advertentiegebeurtenissen meten.'],
    ['Meta Conversions API', 'Toegestane conversiegebeurtenissen via een serververbinding terugkoppelen aan Meta.'],
    ['LinkedIn Insight Tag', 'Relevante websiteconversies en toegestane advertentiegebeurtenissen meten.'],
    ['LinkedIn Conversions API', 'Toegestane conversiedata via een serververbinding terugkoppelen aan LinkedIn.'],
    ['Google Ads-conversietracking', 'Inzicht in relevante resultaten vanuit zoekmachineadvertenties.'],
  ] },
  { g: 'Server-side en commercieel', items: [
    ['TAGGRS', 'Server-side tracking voor betere controle en betrouwbaarheid van toegestane conversiedata.'],
    ['CRM-koppelingen', 'Marketingdata waar mogelijk koppelen aan commerciële leadstatussen.'],
    ['Offline conversietracking', 'Inzicht in de relatie tussen advertenties, gekwalificeerde aanvragen en afgesloten contracten.'],
    ['Rapportageomgeving', 'De belangrijkste marketing- en commerciële resultaten overzichtelijk samenbrengen.'],
  ] },
]

const nodes = ['Advertentieplatformen', 'Website', 'Offerteaanvraag', 'CRM', 'Rapportage', 'Optimalisatie']

const flows = [
  { id: 'ads', label: 'Advertentiedata ophalen', desc: 'Kosten, vertoningen en klikken worden uit Meta, LinkedIn en Google Ads opgehaald voor de rapportage.', path: [0, 4] },
  { id: 'web', label: 'Toegestane websitegegevens', desc: 'Na toestemming meten GA4, pixels en tags bezoeken en offertestappen. Zonder toestemming wordt er niet gemeten voor advertentiedoeleinden.', path: [1, 2] },
  { id: 'crm', label: 'Commerciële CRM-data', desc: 'Leadstatus (gekwalificeerd, offerte, contract) wordt in het CRM vastgelegd en waar mogelijk gekoppeld aan campagneherkomst.', path: [2, 3, 4] },
  { id: 'back', label: 'Conversies terugsturen', desc: 'Alleen toegestane conversiegebeurtenissen gaan via server-side verbindingen terug naar de platformen. Geen financiële aanvraaggegevens of onnodige persoonsgegevens.', path: [3, 5, 0] },
]

export function Tracking() {
  const [flow, setFlow] = useState('ads')
  const f = flows.find((x) => x.id === flow)!
  return (
    <Section id="tracking" tone="white" label="Data- en trackinginrichting">
      <Chapter no="15" title="Professionele data- en trackinginrichting" />
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Betrouwbare data vormt de basis voor iedere optimalisatie.</h2>
        <p className="text-[17px] text-ink/75 lg:col-span-5 lg:pt-3">
          Circum Mobility Lease draait op WordPress (WPBakery Page Builder). Dat vormt het uitgangspunt voor de inrichting. De daadwerkelijke technische inrichting vindt pas plaats na akkoord op de samenwerking.
        </p>
      </div>

      <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {stack.map((grp) => (
          <div key={grp.g} className="bg-white p-6">
            <p className="eyebrow text-blue">{grp.g}</p>
            <ul className="mt-4 space-y-4">
              {grp.items.map(([t, d]) => (
                <li key={t}>
                  <p className="font-semibold">{t}</p>
                  <p className="mt-0.5 text-sm text-mute">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="h3">Technisch stroomdiagram</h3>
        <div className="no-print mt-4 flex flex-wrap gap-2" role="tablist">
          {flows.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={flow === x.id}
              onClick={() => setFlow(x.id)}
              className={`border px-3 py-1.5 text-sm font-medium ${flow === x.id ? 'border-blue bg-blue text-white' : 'border-line hover:border-blue'}`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {nodes.map((n, i) => {
            const on = f.path.includes(i)
            return (
              <li key={n} className="relative">
                <div className={`flex h-24 flex-col justify-between p-4 transition-colors duration-300 ${on ? 'bg-ink text-white' : 'bg-paper text-ink/60'}`}>
                  <span className={`font-display text-xs ${on ? 'text-lilac' : ''}`}>0{i + 1}</span>
                  <span className="text-sm font-semibold leading-tight">{n}</span>
                </div>
                {i < nodes.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-mute lg:block" aria-hidden />}
              </li>
            )
          })}
        </ol>
        <p className="no-print mt-5 max-w-3xl border-l-2 border-blue pl-4 text-ink/80">{f.desc}</p>
        <div className="print-only mt-4 text-sm">
          {flows.map((x) => (
            <p key={x.id} className="mb-1"><strong>{x.label}:</strong> {x.desc}</p>
          ))}
        </div>
      </div>
      <Note className="mt-10 max-w-3xl">
        Voor dit voorstel is niets aangepast in de website, CRM-systemen of advertentieaccounts van Circum Mobility Lease. Welke CRM-koppelingen mogelijk zijn, beoordelen we na akkoord samen met Circum en eventueel de webdeveloper.
      </Note>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

const steps = [
  ['Advertentieklik', 'Platform'],
  ['Websitebezoek', 'GA4'],
  ['Offertepagina bekeken', 'GA4'],
  ['Formulier gestart', 'Eerste veldinteractie'],
  ['Aanvraag succesvol ontvangen', 'Bevestiging'],
  ['Lead beoordeeld', 'CRM'],
  ['Zakelijk relevante lead', 'CRM'],
  ['Eindbeslisser geïdentificeerd', 'CRM'],
  ['Offerte of adviestraject', 'CRM'],
  ['Afgesloten leasecontract', 'CRM / offline'],
]

export function ConversionFunnel() {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <Section tone="paper" label="Van websitebezoek naar leasecontract">
      <Chapter no="16" title="Van websitebezoek naar leasecontract" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h2 !text-4xl sm:!text-5xl">Tien meetmomenten. Van klik tot contract.</h2>
          <p className="mt-6 text-ink/75">
            De meetmomenten zijn afgestemd op het huidige aanvraagproces van Circum: één offerteformulier op /offerte/ (aanvragen of een bestaande offerte uploaden), met de vraag of de aanvrager berijder of beslisser is.
          </p>
          <p className="mt-4 text-ink/75">
            Studio JAPI onderzoekt waar bezoekers afhaken: welke pagina’s zij zien voordat ze het formulier openen, of ze het formulier starten maar niet versturen, en welke campagnes leiden tot aanvragen die commercieel interessant blijken.
          </p>
          <p className="mt-6 border-l-4 border-lilac pl-4 font-medium">
            Het commerciële belang van een aanvraag kan belangrijker zijn dan uitsluitend de kosten per aanvraag.
          </p>
          <Note className="mt-6">
            Op de website van Circum is geen afzonderlijke Lease Quick Scan aangetroffen. We gaan daarom uit van het bestaande offerte- en contactproces.
          </Note>
        </div>
        <ol className="lg:col-span-7">
          {steps.map(([t, src], i) => {
            const w = 100 - i * 7.2
            return (
              <li key={t} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className="py-1">
                <div
                  className={`flex items-center justify-between px-4 py-3 text-sm transition-colors ${
                    i < 5 ? 'bg-blue text-white' : 'bg-ink text-white'
                  } ${hover === i ? '!bg-lilac !text-ink' : ''}`}
                  style={{ width: `${w}%` }}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-xs opacity-70">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-medium">{t}</span>
                  </span>
                  <span className="hidden text-[11px] uppercase tracking-[0.12em] opacity-70 sm:inline">{src}</span>
                </div>
              </li>
            )
          })}
          <li className="mt-3 flex gap-6 text-xs text-mute">
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-blue" /> Online meetbaar</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-ink" /> Commercieel (CRM)</span>
          </li>
        </ol>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

const checks = [
  'Of de aanvraag afkomstig is van een onderneming',
  'Welke zakelijke mobiliteitsbehoefte aanwezig is',
  'Of de contactpersoon beslissingsbevoegdheid heeft',
  'Of de persoon invloed heeft op de zakelijke besluitvorming',
  'Of er een concrete behoefte of aankoopmoment bestaat',
  'Of de aanvraag aansluit op de dienstverlening',
  'Of de aanvraag resulteert in een adviestraject',
  'Of de aanvraag uiteindelijk resulteert in een leasecontract',
]

const levels = [
  ['Aanvraag', 'Een persoon heeft contact opgenomen of een formulier ingevuld.'],
  ['Gekwalificeerde aanvraag', 'De aanvraag sluit aan op de zakelijke dienstverlening en commerciële criteria.'],
  ['Commercieel resultaat', 'De aanvraag resulteert in een relevante commerciële vervolgstap of afgesloten overeenkomst.'],
]

export function Qualification() {
  return (
    <Section tone="ink" label="Leadkwalificatie">
      <Chapter no="17" title="Leadkwalificatie en commerciële optimalisatie" dark />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="h2">Niet hoeveel aanvragen. Wel welke.</h2>
          <p className="mt-6 text-white/75">
            Omdat wij primair zakelijke eindbeslissers willen bereiken, is leadkwaliteit een essentieel onderdeel van de strategie. Waar mogelijk onderzoeken we:
          </p>
          <ul className="mt-6 space-y-2">
            {checks.map((c, i) => (
              <li key={c} className="flex gap-4 border-t border-white/15 pt-2 text-white/85">
                <span className="font-display text-xs text-lilac">{String(i + 1).padStart(2, '0')}</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6">
          <div className="space-y-3">
            {levels.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="avoid-break flex gap-5 border border-white/15 p-6" style={{ marginLeft: `${i * 8}%` }}>
                  <span className={`font-display text-4xl leading-none ${i === 2 ? 'text-zest' : 'text-lilac'}`}>{i + 1}</span>
                  <div>
                    <p className="text-lg font-semibold">{t}</p>
                    <p className="mt-1 text-sm text-white/70">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 space-y-3">
            <Note dark>De exacte kwalificatiecriteria stellen we gezamenlijk vast. In overleg bepalen we welke kenmerken verantwoord en noodzakelijk in het CRM kunnen worden vastgelegd.</Note>
            <Note dark>We gebruiken geen onnodige persoonsgegevens en sturen geen financiële aanvraaggegevens of andere gegevens die volgens wetgeving of platformvoorwaarden niet gedeeld mogen worden naar advertentieplatformen.</Note>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ */

const kpis = [
  { t: 'Primaire commerciële KPI’s', items: ['Afgesloten leasecontracten', 'Kosten per afgesloten contract', 'Aantal gekwalificeerde aanvragen', 'Kosten per gekwalificeerde aanvraag', 'Percentage leads met beslissingsbevoegdheid', 'Commerciële waarde per kanaal, indien meetbaar'] },
  { t: 'Secundaire conversie-KPI’s', items: ['Aantal ontvangen aanvragen', 'Kosten per aanvraag', 'Conversiepercentage van de website', 'Gestarte en afgeronde aanvraagprocessen', 'Uitval binnen het aanvraagproces'] },
  { t: 'Ondersteunende advertentie-KPI’s', items: ['Bereik', 'Vertoningen', 'Klikken', 'Klikratio', 'Kosten per klik', 'CPM', 'Videoprestaties', 'Frequentie'] },
]

export function Kpis() {
  return (
    <Section tone="white" label="KPI’s">
      <Chapter no="18" title="Onze belangrijkste KPI’s" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h2 !text-4xl sm:!text-5xl">Commerciële resultaten als kompas.</h2>
          <p className="mt-6 text-ink/75">
            Goedkope klikken en veel bereik zeggen weinig als de verkeerde personen reageren. Daarom optimaliseren we niet uitsluitend op bereik of klikprijs. Zolang er nog onvoldoende commerciële conversiedata is, gebruiken we eerdere funnelstappen om campagnes verantwoord te beoordelen en bij te sturen.
          </p>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {kpis.map((k, i) => (
            <div key={k.t} className={`avoid-break p-6 ${i === 0 ? 'bg-blue text-white' : i === 1 ? 'bg-blue-soft' : 'border border-line'}`} style={{ width: `${100 - i * 8}%` }}>
              <p className={`eyebrow ${i === 0 ? 'text-white/70' : 'text-blue'}`}>Niveau {i + 1}</p>
              <p className="mt-1 text-lg font-semibold">{k.t}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {k.items.map((x) => (
                  <span key={x} className={`px-2 py-1 text-xs ${i === 0 ? 'bg-white/15' : 'bg-white'}`}>{x}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 max-w-3xl">
        <Expand title="Waarom niet optimaliseren op de laagste kosten per klik?">
          Advertentieplatformen zoeken automatisch de goedkoopste klikken. Dat zijn zelden de mensen die over een leasecontract beslissen. Door commerciële signalen (gekwalificeerde aanvraag, offertetraject, contract) terug te koppelen, leren campagnes welke reacties echt waarde hebben.
        </Expand>
      </div>
    </Section>
  )
}
