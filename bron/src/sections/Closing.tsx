import { Check, Mail, Phone, Printer, Star } from 'lucide-react'
import { CircumLogo, JapiLogo } from '../components/Logos'
import { Kicker, Note, Section } from '../components/ui'
import { blogPackageIncludes, blogPackagePeriodDays, blogPackages, budgets, client, competitor, initialPeriodMonths, leadinfo, recommendedBlogPackage, studioJapi, videoOptions } from '../config/proposal'
import { fmtEur, investmentSummary } from '../lib/calc'
import { useProposal } from '../state'

export function Comparison() {
  if (!competitor.enabled || competitor.rows.length === 0) return null
  return (
    <Section id="vergelijking" tone="white" label={`Vergelijking met ${competitor.name}`}>
      <Kicker no="11">Vergelijking</Kicker>
      <h2 className="h2 max-w-3xl">Studio JAPI naast {competitor.name}.</h2>
      <div className="mt-10 overflow-x-auto rounded-xl2 bg-paper p-2">
        <table className="w-full min-w-[640px] text-[15px]">
          <thead>
            <tr>
              <th className="p-4 text-left text-sm font-semibold text-mute">Onderdeel</th>
              <th className="rounded-t-xl2 bg-blue p-4 text-left text-white">Studio JAPI</th>
              <th className="p-4 text-left">{competitor.name}</th>
            </tr>
          </thead>
          <tbody>
            {competitor.rows.map((r, i) => (
              <tr key={r.label} className="border-t border-line">
                <td className="p-4 font-medium">{r.label}</td>
                <td className={`bg-blue p-4 text-white ${i === competitor.rows.length - 1 ? 'rounded-b-xl2' : ''}`}>{r.japi}</td>
                <td className="p-4 text-ink/75">{r.competitor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note className="mt-4">Gebaseerd op het voorstel van {competitor.name} zoals aan Circum gepresenteerd.</Note>
    </Section>
  )
}

export function BlogPackages() {
  const rec = blogPackages.find((p) => p.id === recommendedBlogPackage)!
  const japieo = [
    ['Nulmeting', 'Hoe staat circummobilitylease.nl er nu voor in Google en in AI-antwoorden?'],
    ['Groeiplan', 'Concrete verbeterpunten per pagina, in volgorde van wat het meeste oplevert.'],
    ['Blogs met Q&A', 'Wij stellen uw experts korte vragen, zodat elke blog echte kennis van Circum bevat.'],
    ['Zichtbaar in AI', 'Elke week meten we of AI-antwoorden Circum noemen bij leasevragen.'],
  ]
  return (
    <Section id="seo-geo" tone="ink" label="SEO en GEO">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker no={competitor.enabled ? '12' : '11'} light>SEO en GEO</Kicker>
          <h2 className="h2">Ook gevonden worden zonder advertenties.</h2>
          <p className="mt-6 text-lg text-white/80">
            Advertenties leveren direct aanvragen op. SEO (Google) en GEO (AI-zoekmachines zoals ChatGPT en Gemini) bouwen aan zichtbaarheid die blijft. Met ons platform JAPIEO maken en publiceren we blogs over zakelijke lease, direct op uw WordPress-site, en sturen ze lezers naar de leasetest.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {japieo.map(([t, d], i) => (
            <div key={t} className="rounded-xl2 bg-white/[0.08] p-6">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${i % 2 ? 'bg-sun text-ink' : 'bg-white text-ink'}`}>{i + 1}</span>
              <p className="mt-4 font-medium">{t}</p>
              <p className="mt-1 text-sm text-white/75">{d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <p className="h3">Blogpakketten</p>
        <p className="mt-1 text-white/75">Elk pakket bevat alles. Alleen het aantal blogs verschilt. Prijzen per {blogPackagePeriodDays} dagen, exclusief btw.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {blogPackages.map((p) => {
            const on = p.id === recommendedBlogPackage
            return (
              <div key={p.id} className={`avoid-break relative flex flex-col rounded-xl2 p-5 ${on ? 'bg-sun text-ink lg:-my-3 lg:py-8' : 'bg-white text-ink'}`}>
                {on && (
                  <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                    <Star className="h-3 w-3" aria-hidden /> Advies voor Circum
                  </span>
                )}
                <p className="text-xl font-medium">{p.name}</p>
                <p className="mt-1 text-sm text-ink/70">{p.blogs} blogs</p>
                <p className="num mt-4 text-3xl font-medium">{fmtEur(p.price)}</p>
                <p className="text-xs text-ink/60">per {blogPackagePeriodDays} dagen</p>
                <p className="mt-3 text-xs text-ink/60">{fmtEur(p.price / p.blogs)} per blog</p>
              </div>
            )
          })}
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          <div className="rounded-xl2 bg-white/[0.08] p-6 lg:col-span-5">
            <p className="font-semibold">In elk pakket</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {blogPackageIncludes.map((x) => (
                <li key={x} className="flex gap-2 text-white/90"><Check className="mt-0.5 h-4 w-4 shrink-0 text-sun" aria-hidden /> {x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl2 bg-sun p-6 text-ink lg:col-span-7">
            <p className="font-semibold">Waarom {rec.name} voor Circum?</p>
            <ul className="mt-4 space-y-3">
              {[
                `${rec.blogs} blogs per ${blogPackagePeriodDays} dagen is twee per week: genoeg om elk van de vier doelgroepen (zzp, MKB, wagenpark en bedrijfswagens) iedere maand twee keer te bedienen.`,
                'Zakelijke lease is een onderwerp met veel concurrentie en veel vragen (financial of operational lease, bijtelling, elektrisch). Met Start bouwt u te langzaam autoriteit op.',
                'Elke blog verwijst naar de leasetest. Zo versterken SEO en advertenties elkaar en wordt de test ook zonder advertentiebudget gevonden.',
                'Na drie maanden kijken we naar de resultaten. Werkt het goed, dan is opschalen naar Boost een logische stap.',
              ].map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden /> {x}</li>
              ))}
            </ul>
          </div>
        </div>
        <Note light className="mt-6">De blogpakketten zijn een losse, optionele dienst en tellen niet mee in de investering van de campagne.</Note>
      </div>
    </Section>
  )
}

export function Team() {
  const we = ['Strategie en campagnes', 'Advertenties en teksten', 'Tracking en rapportage', 'Wekelijks bijsturen', 'Commercieel advies']
  const you = ['Toegang tot accounts en website', 'Akkoord op advertenties en claims', 'Aanvragen snel opvolgen', 'Terugkoppeling over de kwaliteit', 'Advertentiebudget en software']
  const why = ['Korte lijnen: u spreekt direct met de makers', 'Creatief én technisch sterk', 'Transparant over cijfers', 'Uw accounts en data blijven van u']
  return (
    <Section tone="white" label="Samenwerking">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker no={competitor.enabled ? '13' : '12'}>Samenwerking</Kicker>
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
              <ul className="mt-4 space-y-2">{we.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="rounded-xl2 bg-paper p-7">
              <p className="font-semibold">Wat wij van u vragen</p>
              <ul className="mt-4 space-y-2 text-ink/80">{you.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <div className="rounded-xl2 bg-paper p-7">
            <p className="font-semibold">Waarom Studio JAPI</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {why.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />{x}</li>)}
            </ul>
          </div>
          <p className="text-sm text-mute">Is er maatwerk nodig aan het offerteformulier, de test of uw CRM, dan stemmen we dat vooraf af, eventueel met uw webdeveloper.</p>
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
            <p className="mt-6 max-w-xl text-lg text-white/90">Kies een budget, dan plannen we de kick-off. Binnen een maand staan de eerste campagnes voor de leasetest live.</p>
            <div className="no-print mt-9 flex flex-wrap gap-3">
              <a href={mailto} className="btn-light"><Mail className="h-4 w-4" /> Bespreek het voorstel</a>
              <button onClick={() => window.print()} className="btn-outline hover:bg-white hover:text-blue"><Printer className="h-4 w-4" /> Download als PDF</button>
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
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/25 pt-8 text-xs text-white/80">
          <div className="flex items-center gap-4">
            <CircumLogo light className="h-6 w-auto" />
            <span>×</span>
            <span className="rounded-lg bg-ink px-2 py-1"><JapiLogo className="h-9 w-auto" /></span>
          </div>
          <p>Vertrouwelijk voorstel · {studioJapi.legal} · KvK {studioJapi.kvk} · Bedragen exclusief btw</p>
        </footer>
      </div>
    </section>
  )
}
