# Vastgestelde huisstijlkenmerken

Analyse uitgevoerd op 13 december 2026. Designrichting: circa 65% Circum Mobility Lease, 35% Studio JAPI, met Studio JAPI als afzender. Versie 2 volgt de stijl van Circum sterker.

## Werkwijze en beperkingen

- Beide websites zijn inhoudelijk uitgelezen (homepage en relevante subpagina’s).
- Een visuele inspectie in een browser was in deze sessie **niet mogelijk**: de browserextensie was niet verbonden en de ontwikkelomgeving had geen netwerktoegang tot circummobilitylease.nl. Het logobestand van Circum kon daardoor niet worden gedownload en de CSS kon niet worden geïnspecteerd.
- De huisstijlbestanden van Studio JAPI zijn rechtstreeks uit de eigen repository (`StudioJAPI/studiojapi-website`) gehaald.

## Circum Mobility Lease

| Kenmerk | Bevinding | Status |
| --- | --- | --- |
| CMS | WordPress met WPBakery Page Builder (meta generator). Geen Elementor aangetroffen. Website gebouwd door “Afgerond”. | Vastgesteld |
| Logo | `wp-content/uploads/2025/05/Circum_weblogo_blauw-scaled.png` (blauwe variant) en beeldmerk `cropped-beeldmerk_circum`. | Bestandsnamen vastgesteld, bestand niet gedownload |
| Merkkleuren | Bestandsnaam van het logo wijst op een blauw logo. Exacte HEX-codes niet vastgesteld. | **Niet vastgesteld** |
| Lettertypen | Niet vastgesteld. | **Niet vastgesteld** |
| Headline-stijl | Gemengde accenten in koppen, bijvoorbeeld “All & everything about *mobility.*” en “uw *onafhankelijke* schakel”. | Vastgesteld |
| Tone of voice | Persoonlijk en warm (“verrassend menselijk, betrokken, vertrouwd, dichtbij…”). Lopende tekst vooral “u”, procesblokken soms “je/jij”. | Vastgesteld |
| Positionering | Onafhankelijke schakel tussen ondernemer en leasewereld; MKB; vergelijkt meerdere leasemaatschappijen; persoonlijk advies; volledig ontzorgd. | Vastgesteld |
| Navigatie | Over ons, Contact, Offerte. | Vastgesteld |
| Aanvraagproces | Eén offertepagina (/offerte/) met twee formulieren: “Offerte aanvragen” en “Offerte uploaden”. Velden o.a. “Ik ben: berijder / beslisser”, kilometers, looptijd 24–60 maanden, all-risk, vervangend vervoer, winterbanden, brandstofpas. Geen meerstapsformulier. | Vastgesteld |

### Toegepast in het voorstel (versie 2, op basis van aangeleverde logo's en screenshots)

| Token | HEX | Bron |
| --- | --- | --- |
| `blue` | `#3333FF` | Logo en beeldmerk (gemeten in de aangeleverde bestanden) |
| `blue-sky` | `#30A9FF` | Hero-afbeelding website |
| `sun` | `#FFCE59` | Hero-afbeelding website, ook voor de handgetekende onderstreping |
| `paper` | `#F8F8F8` | Achtergrond website |
| `ink` | `#181818` | Tekst |

- Lettertype: Plus Jakarta Sans (lokaal gehost), in regular gewicht voor grote koppen met krappe letterafstand. Gekozen als benadering van het lettertype op de screenshots; het exacte lettertype van circummobilitylease.nl is niet bevestigd.
- Vormtaal: afgeronde vlakken, ronde knoppen, handgetekende onderstreping onder een kernwoord, blauw beeldmerk op een geel en lichtblauw vlak.
- Logo's: `public/brand/circum-logo.png` (blauw), `circum-logo-wit.png` (afgeleid, wit), `circum-beeldmerk.png` en `circum-tegel.png` (aangeleverd door Studio JAPI).

## Studio JAPI

| Kenmerk | Bevinding | Bron |
| --- | --- | --- |
| Logo | `assets/img/studio-japi-45c6d6.png` (“STUDIO” geel boven “JAPI” lila) | Repository studiojapi-website |
| Kleuren | `#0A0A0A` (basis), `#A489FD` (lila), `#F8FF63` (geel), `#B5A1F9` / `#E0D7FB` (lila tinten), `#6B4EBF` (diep paars) | CSS in repository |
| Lettertypen | BlackMango (display), DM Sans (tekst), Syne (fallback) | CSS in repository |
| Fotografie | Oprichters Jasper van Rooij en Pim van Workum | `assets/img/` in repository |
| Tone of voice | Informeel, direct, een beetje stout; korte lijnen | studiojapi.nl |

### Toegepast in het voorstel

- Logo van Studio JAPI in navigatie en footer, foto van Jasper en Pim bij Samenwerking. Verder volgt het voorstel de stijl van Circum.
- Echte foto van Jasper en Pim in “Waarom Studio JAPI?”.
- Tone of voice van het voorstel: zakelijk “u”, passend bij Circum.
