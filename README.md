# Circum Mobility Lease × Studio JAPI – marketingvoorstel

Vertrouwelijke, interactieve proposal website waarin Studio JAPI haar marketingvoorstel aan Circum Mobility Lease presenteert: visie, doelgroepen (zakelijke eindbeslissers), strategie, advertentieconcepten, prognoses, rendementscalculator, tracking, dashboarddemonstratie, groeiplan en investering.

> **Vertrouwelijk.** Niet publiceren zonder toegangsbeveiliging (Cloudflare Access). De site staat op `noindex, nofollow` en heeft geen analytics of tracking van ontvangers.

## Technische stack

- React 19 + TypeScript + Vite
- Tailwind CSS 3
- Framer Motion (scroll reveal en overgangen, respecteert `prefers-reduced-motion`)
- Recharts (donut-, staaf- en funnelgrafieken)
- Lucide Icons
- Vitest (rekenlogica) en Playwright Core (browser- en printcontrole)
- Lettertypen lokaal gehost: DM Sans (`@fontsource/dm-sans`) en BlackMango (`public/fonts`). Geen externe font-CDN, dus geen IP-doorgifte aan derden.

## Installatie en lokale ontwikkeling

```bash
cd bron
npm install
npm run dev        # ontwikkelserver op http://localhost:5173
```

## Build, tests en controle

```bash
npm run build      # typecheck (tsc -b) + productiebuild naar dist/
npm run test       # Vitest: alle bedragen, budgetverdelingen, prognoses en calculator
npm run lint       # oxlint
npm run preview    # serveer dist/ op http://localhost:4173
npm run qa         # Playwright: console-errors, overflow, kapotte afbeeldingen, bedragen, PDF (vereist draaiende preview)
```

`npm run qa` gebruikt de lokaal geïnstalleerde Chrome (`/usr/bin/google-chrome`); pas `CHROME_PATH` aan indien nodig.

## Financiële configuratie

Alle bedragen, budgetten, aannames en softwarekosten staan centraal in:

```
bron/src/config/proposal.ts
```

Alle berekeningen staan in `bron/src/lib/calc.ts`. Wijzig je een bedrag in de config, dan werkt dit automatisch door in prijsoverzichten, budgetgrafieken, prognoses, calculators, het dashboard, de investeringsvergelijking, het persoonlijke overzicht, de mailto-tekst en de printversie. Draai daarna `npm run test`: de tests controleren de afgesproken eindbedragen (bijvoorbeeld Growth €4.023 / €3.323 / €10.669) en falen bewust als een bedrag afwijkt, zodat je de tests bewust bijwerkt.

| Wat | Waar |
| --- | --- |
| Advertentiebudgetten per kanaal | `budgets` |
| Eenmalige opstart | `setupItems` |
| Maandelijkse dienstverlening | `managementItems`, `managementStartMonth` |
| Externe software | `softwareItems`, `leadinfo` |
| Videopakketten | `videoOptions` |
| CPM- en CPC-aannames | `cpmAssumptions`, `cpcAssumptions` |
| Leadscenario’s | `leadScenarios` |
| Standaardwaarden calculator | `calculatorDefaults` |
| Fictieve dashboarddata | `dashboardDemo` |
| Contactgegevens Studio JAPI | `studioJapi` |

**Interne uurberekeningen, kostprijzen en uurtarieven horen niet in deze repository.** Deze zijn afzonderlijk aan Studio JAPI geleverd.

## Toekomstige aanpassingen

- **Logo Circum:** plaats het officiële logo als `bron/public/brand/circum-logo.png` (en een witte variant als `bron/public/brand/circum-logo-wit.png`). Zet daarna `logoAvailable: true` in `bron/src/config/proposal.ts`. Zolang dat niet zo is, toont de site een neutrale woordweergave van de bedrijfsnaam.
- **Huisstijlkleuren Circum:** de exacte HEX-codes konden niet worden vastgesteld (zie `bron/docs/HUISSTIJL.md`). Pas `blue`, `ink` en `navy` aan in `bron/tailwind.config.js` zodra de officiële waarden bekend zijn.
- **Fotografie:** de beeldcomposities zijn lijnillustraties (`bron/src/components/Scenes.tsx`). Vervang ze door professionele fotografie of eigen beeldmateriaal van Circum.
- **Teksten:** iedere sectie staat in `bron/src/sections/`.

## Mappenstructuur en publicatie via GitHub Pages

- **Root van de repository:** de gebouwde, werkende website (`index.html`, `assets/`, `brand/`, `img/`). GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
- **`bron/`:** de volledige broncode. Alle commando’s hieronder voer je uit in `bron/`.

Na een wijziging opnieuw publiceren:

```bash
cd bron
npm install
npm run publish   # bouwt de site en zet de bestanden in de root
cd ..
git add -A && git commit -m "Voorstel bijgewerkt" && git push
```

Een GitHub Pages-site is openbaar voor iedereen met de link, ook bij een private repository. Zoekmachines worden geweerd via `noindex`.

## Deployment (Cloudflare Pages, optioneel)

1. Maak in Cloudflare een nieuw, afzonderlijk Pages-project `circum-mobility-lease-proposal` en koppel uitsluitend deze repository.
2. Build-instellingen: framework preset **Vite**, build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION=22`.
3. **Zet vóór de eerste deploy Cloudflare Access aan** op het project (Settings → General → Access policy, of Zero Trust → Access → Applications) voor zowel de productie- als de preview-URL’s, met een allow-policy op de e-mailadressen van Studio JAPI en, na goedkeuring, de contactpersonen van Circum.
4. Optioneel: koppel een subdomein zoals `circum.studiojapi.nl` als custom domain, uitsluitend na toestemming van Studio JAPI voor de DNS-wijziging.

`public/_headers` zet `X-Robots-Tag: noindex`, `no-referrer` en `no-store` op de HTML. `public/robots.txt` blokkeert alle crawlers. Er is geen sitemap.

## Privacy en toegangsbeveiliging

- Geen analytics, geen cookies, geen tracking van ontvangers, geen externe scripts of fonts.
- Geen API-sleutels of geheimen in de code.
- De CTA “Bespreek het voorstel” opent alleen het e-mailprogramma van de bezoeker (mailto); er wordt niets automatisch verzonden en er is geen bindende akkoordverklaring.
- Een moeilijk te raden URL of een frontendwachtwoord is geen beveiliging: gebruik Cloudflare Access.

## Documentatie

- `bron/docs/HUISSTIJL.md` – vastgestelde huisstijlkenmerken en wat niet kon worden vastgesteld
- `bron/docs/BRONNEN.md` – bronnen van gebruikte bedrijfsinformatie
