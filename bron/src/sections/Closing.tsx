import { Mail, Phone, Printer } from 'lucide-react'
import { CircumLogo, JapiLogo } from '../components/Logos'
import { Kicker, Section } from '../components/ui'
import { budgets, client, initialPeriodMonths, japieo, leadinfo, studioJapi, videoOptions } from '../config/proposal'
import { fmtEur, investmentSummary } from '../lib/calc'
import { useProposal } from '../state'

export function Japieo() {
  const points = [
    ['Nulmeting', 'We meten hoe circummobilitylease.nl er nu voor staat in Google en in AI-antwoorden.'],
    ['Groeiplan', 'Concrete verbeterpunten per pagina, in volgorde van wat het meeste oplevert.'],
    ['Blogs die gevonden worden', 'Artikelen over zakelijke lease in uw huisstijl, direct op uw eigen WordPress-site.'],
    ['Zichtbaar in AI', 'Elke week testen we of AI-antwoorden, zoals die van Gemini, Circum noemen bij leasevragen.'],
  ]
  return (
    <Section id="seo-geo" tone="ink" label="SEO en GEO met JAPIEO">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker no="07" light>Extra mogelijkheid</Kicker>
          <h2 className="h2">Ook gevonden worden zonder advertenties.</h2>
          <p className="mt-6 text-lg text-white/75">
            Met ons eigen platform <strong className="text-white">{japieo.name}</strong> werken we doorlopend aan SEO (Google) en GEO (AI-zoekmachines). Advertenties leveren direct aanvragen op; {japieo.name} bouwt aan zichtbaarheid die blijft.
          </p>
          <p className="mt-6 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm">{japieo.priceNote}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {points.map(([t, d], i) => (
            <div key={t} className="rounded-xl2 bg-white/[0.07] p-6">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${i % 2 ? 'bg-sun text-ink' : 'bg-blue text-white'}`}>{i + 1}</span>
              <p className="mt-4 font-medium">{t}</p>
              <p className="mt-1 text-sm text-white/70">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Team() {
  const we = ['Strategie en campagnes', 'Advertenties en teksten', 'Tracking en rapportage', 'Wekelijks bijsturen']
  const you = ['Toegang tot accounts en website', 'Akkoord op advertenties', 'Aanvragen snel opvolgen', 'Terugkoppeling over de kwaliteit']
  return (
    <Section tone="white" label="Samenwerking">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker no="08">Samenwerking</Kicker>
          <h2 className="h2">Korte lijnen, duidelijke afspraken.</h2>
          <figure className="mt-8">
            <img src={`${import.meta.env.BASE_URL}img/jasper-en-pim.jpg`} alt="Jasper van Rooij en Pim van Workum van Studio JAPI" className="aspect-[4/3] w-full rounded-xl2 object-cover object-top" loading="lazy" width={1120} height={1400} />
            <figcaption className="mt-3 text-sm text-mute">Jasper en Pim, uw vaste aanspreekpunten bij Studio JAPI.</figcaption>
          </figure>
        </div>
        <div className="space-y-4 lg:col-span-7 lg:pt-12">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl2 bg-blue p-7 text-white">
              <p className="font-semibold">Wat wij doen</p>
              <ul className="mt-4 space-y-2 text-white/90">{we.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="rounded-xl2 bg-paper p-7">
              <p className="font-semibold">Wat wij van u vragen</p>
              <ul className="mt-4 space-y-2 text-ink/80">{you.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <div className="rounded-xl2 bg-paper p-7">
            <p className="font-semibold">Uw accounts, uw data</p>
            <p className="mt-2 text-ink/75">
              Advertentieaccounts en gegevens blijven van Circum. We meten alleen met toestemming van bezoekers en delen geen aanvraaggegevens met advertentieplatformen. De technische inrichting laten we vooraf toetsen.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Cta() {
  const { budget, ext } = useProposal()
  const s = investmentSummary(budget, ext)
  const lines = [
    'Hallo Pim en Jasper,',
    '',
    `Graag bespreken we het marketingvoorstel voor ${client.name}.`,
    '',
    `Gekozen budget: ${budgets[budget].name}`,
    `Video: ${ext.video === 'none' ? 'geen' : videoOptions[ext.video].label}`,
    `Leadinfo: ${ext.leadinfo ? `ja (vanaf ${fmtEur(leadinfo.amount)} per maand)` : 'nee'}`,
    '',
    `Eerste maand: ${fmtEur(s.month1)}`,
    `Daarna per maand: ${fmtEur(s.regular)}`,
    `Eerste ${initialPeriodMonths} maanden: ${fmtEur(s.period)}`,
    '(exclusief btw)',
    '',
    'Met vriendelijke groet,',
  ]
  const mailto = `mailto:${studioJapi.email}?subject=${encodeURIComponent(`Marketingvoorstel ${client.name}`)}&body=${encodeURIComponent(lines.join('\n'))}`
  return (
    <section id="contact" className="bg-blue py-24 text-white" aria-label="Volgende stap">
      <div className="page">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h-display">Zullen we <span className="swoosh">beginnen?</span></h2>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              Kies een budget, dan plannen we de kick-off. Binnen een maand staan de eerste campagnes live.
            </p>
            <div className="no-print mt-9 flex flex-wrap gap-3">
              <a href={mailto} className="btn-light"><Mail className="h-4 w-4" /> Bespreek het voorstel</a>
              <button onClick={() => window.print()} className="btn-outline"><Printer className="h-4 w-4" /> Download als PDF</button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl2 bg-white p-7 text-ink">
              <p className="text-sm text-mute">Uw keuze</p>
              <p className="text-xl font-medium">{budgets[budget].name}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-mute">Eerste maand</dt><dd className="num">{fmtEur(s.month1)}</dd></div>
                <div className="flex justify-between"><dt className="text-mute">Daarna per maand</dt><dd className="num">{fmtEur(s.regular)}</dd></div>
              </dl>
              <div className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
                <a href={`mailto:${studioJapi.email}`} className="flex items-center gap-3 hover:text-blue"><Mail className="h-4 w-4" /> {studioJapi.email}</a>
                <a href={`tel:${studioJapi.phoneHref}`} className="flex items-center gap-3 hover:text-blue"><Phone className="h-4 w-4" /> {studioJapi.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-8 text-xs text-white/70">
          <div className="flex items-center gap-4">
            <CircumLogo light className="h-6 w-auto" />
            <span>×</span>
            <JapiLogo className="h-10 w-auto" />
          </div>
          <p>Vertrouwelijk voorstel · {studioJapi.legal} · KvK {studioJapi.kvk} · Bedragen exclusief btw</p>
        </footer>
      </div>
    </section>
  )
}
