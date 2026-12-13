import { Check, Mail, Phone, Printer, Star } from 'lucide-react'
import { CircumLogo, JapiLogo } from '../components/Logos'
import { Kicker, Note, Section } from '../components/ui'
import { blogPackageIncludes, blogPackagePeriodDays, blogPackages, budgets, client, competitor, initialPeriodMonths, leadinfo, recommendedBlogPackage, studioJapi, videoOptions } from '../config/proposal'
import { adBudget, competitorSummary, fmtEur, investmentSummary, japiComparable, managementTotal, setupTotal } from '../lib/calc'
import { useProposal } from '../state'

export function Comparison() {
  if (!competitor.enabled) return null
  const h = competitorSummary()
  const j = japiComparable(competitor.adBudget)
  const year = (x: { setup: number; management: number }) => x.setup + x.management * 11
  const stats: [string, string][] = [
    [fmtEur(h.management - j.management), 'lager beheer, elke maand'],
    [fmtEur(h.setup - j.setup), 'lagere opstartkosten'],
    [fmtEur(h.period - j.period), 'voordeliger in de eerste drie maanden'],
    [fmtEur(year(h) - year(j)), 'minder bureaukosten in het eerste jaar'],
  ]
  const costRows: [string, (x: typeof h) => string][] = [
    ['Eenmalige opstart', (x) => fmtEur(x.setup)],
    ['Beheer per maand, vanaf maand 2', (x) => fmtEur(x.management)],
    ['Advertentiebudget per maand', (x) => fmtEur(x.ads)],
    ['Eerste maand', (x) => fmtEur(x.month1)],
    ['Daarna per maand', (x) => fmtEur(x.regular)],
    ['Eerste drie maanden', (x) => fmtEur(x.period)],
  ]
  const scope: [string, string, string][] = [
    ['Advertentiekanalen', 'Meta en LinkedIn, plus retargeting via Meta én LinkedIn', competitor.channels],
    ['Google Search', 'Altijd later toe te voegen', 'Niet opgenomen'],
    ['Advertentiebudget', 'Zelf kiezen: € 2.000 of € 3.000', `Vast ${fmtEur(competitor.adBudget)}`],
    ['Tracking', 'GTM, GA4, Complianz met Consent Mode V2, Meta en LinkedIn Conversions API, TAGGRS en CRM-koppeling', competitor.tracking],
    ['Leadinfo', 'Optioneel, vanaf € 69 per maand', 'Opgenomen in de inrichting'],
    ['SEO, GEO en video', 'Optioneel, met vaste pakketprijzen', competitor.extras],
  ]
  return (
    <Section id="vergelijking" tone="white" label={`Vergelijking met ${competitor.name}`}>
      <Kicker no="11">Vergelijking</Kicker>
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-7">Dezelfde kanalen. <span className="swoosh">Lagere kosten.</span></h2>
        <p className="lead lg:col-span-5">Naast elkaar bij hetzelfde advertentiebudget van {fmtEur(competitor.adBudget)} per maand: het voorstel van {competitor.name} en dat van Studio JAPI.</p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([v, l], i) => (
          <div key={l} className={`rounded-xl2 p-6 ${i === 3 ? 'bg-sun text-ink' : 'bg-blue text-white'}`}>
            <p className="num text-3xl font-medium sm:text-4xl">{v}</p>
            <p className={`mt-1 text-sm ${i === 3 ? 'text-ink/75' : 'text-white/85'}`}>{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {[
          { name: competitor.name, x: h, us: false },
          { name: 'Studio JAPI', x: j, us: true },
        ].map((c) => (
          <div key={c.name} className={`avoid-break rounded-xl2 p-7 ${c.us ? 'bg-ink text-white' : 'bg-paper'}`}>
            <div className="flex items-center justify-between">
              <p className="text-xl font-medium">{c.name}</p>
              {c.us && <span className="rounded-full bg-sun px-3 py-1 text-xs font-semibold text-ink">Voordeliger</span>}
            </div>
            <dl className="mt-5">
              {costRows.map(([l, f], k) => (
                <div key={l} className={`flex justify-between py-2.5 ${k === 3 ? (c.us ? 'border-t border-white/20' : 'border-t border-line') : ''} ${k === 5 ? 'text-lg font-semibold' : ''}`}>
                  <dt className={c.us ? 'text-white/75' : 'text-mute'}>{l}</dt>
                  <dd className="num">{f(c.x)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[680px] text-[15px]">
          <thead>
            <tr className="text-left text-sm">
              <th className="w-1/4 py-3 pr-4 font-semibold text-mute">Wat zit erin</th>
              <th className="py-3 pr-4 font-semibold text-blue">Studio JAPI</th>
              <th className="py-3 font-semibold text-mute">{competitor.name}</th>
            </tr>
          </thead>
          <tbody>
            {scope.map(([l, a, b]) => (
              <tr key={l} className="border-t border-line align-top">
                <td className="py-4 pr-4 font-medium">{l}</td>
                <td className="py-4 pr-4"><span className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />{a}</span></td>
                <td className="py-4 text-ink/70">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 rounded-xl2 bg-blue-soft p-6">
        <p className="font-semibold">Kort gezegd</p>
        <p className="mt-2 text-ink/80">
          Bij hetzelfde advertentiebudget en dezelfde kanalen betaalt Circum bij Studio JAPI minder, met uitgebreidere meting en retargeting op zowel Meta als LinkedIn. Wilt u kleiner beginnen, dan kan dat met Growth ({fmtEur(2000)} advertentiebudget), met exact dezelfde dienstverlening.
        </p>
      </div>
      <Note className="mt-4">
        Bron: {competitor.source}. Beide zonder externe software, omdat {competitor.name} daarvoor geen bedragen noemt. Alle bedragen exclusief btw.
      </Note>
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
      <Kicker no={competitor.enabled ? '13' : '12'}>Samenwerking</Kicker>
      <h2 className="h2 max-w-3xl">Korte lijnen, duidelijke afspraken.</h2>
      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <figure className="relative min-h-[320px] overflow-hidden rounded-xl2 lg:col-span-5">
          <img src={`${import.meta.env.BASE_URL}img/jasper-en-pim.jpg`} alt="Jasper van Rooij en Pim van Workum van Studio JAPI" className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" loading="lazy" width={1120} height={1400} />
        </figure>
        <div className="flex flex-col gap-4 lg:col-span-7">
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
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {why.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />{x}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-2 text-sm text-mute">
        <p>Jasper en Pim, uw vaste aanspreekpunten bij Studio JAPI.</p>
        <p>Maatwerk aan het offerteformulier, de test of uw CRM stemmen we vooraf af, eventueel met uw webdeveloper.</p>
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
              <p className="mt-2 text-xs text-mute">Inclusief {fmtEur(adBudget(budget))} advertentiebudget per maand. Kosten Studio JAPI: {fmtEur(setupTotal())} eenmalig en {fmtEur(managementTotal())} per maand.</p>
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
