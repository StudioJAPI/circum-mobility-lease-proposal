# Vastgestelde huisstijlkenmerken

Analyse uitgevoerd op 13 december 2026. Designrichting: circa 65% Circum Mobility Lease, 35% Studio JAPI, met Studio JAPI als afzender.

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

### Toegepast in het voorstel (voorlopig)

| Token | HEX | Toelichting |
| --- | --- | --- |
| `blue` | `#2453D6` | Voorlopig Circum-blauw, **te vervangen** door de officiële waarde |
| `ink` | `#0B1426` | Donkere zakelijke basis |
| `navy` | `#13254A` | Secundaire donkere tint |
| `paper` | `#F4F2ED` | Lichte achtergrond met warme ondertoon |

Het officiële Circum-logo wordt automatisch getoond zodra `public/brand/circum-logo.png` is geplaatst. Tot dan toont de site een neutrale woordweergave van de bedrijfsnaam (geen nagemaakt logo).

## Studio JAPI

| Kenmerk | Bevinding | Bron |
| --- | --- | --- |
| Logo | `assets/img/studio-japi-45c6d6.png` (“STUDIO” geel boven “JAPI” lila) | Repository studiojapi-website |
| Kleuren | `#0A0A0A` (basis), `#A489FD` (lila), `#F8FF63` (geel), `#B5A1F9` / `#E0D7FB` (lila tinten), `#6B4EBF` (diep paars) | CSS in repository |
| Lettertypen | BlackMango (display), DM Sans (tekst), Syne (fallback) | CSS in repository |
| Fotografie | Oprichters Jasper van Rooij en Pim van Workum | `assets/img/` in repository |
| Tone of voice | Informeel, direct, een beetje stout; korte lijnen | studiojapi.nl |

### Toegepast in het voorstel

- **Lila `#A489FD`** als accent op donkere secties, **geel `#F8FF63`** uitsluitend voor labels zoals “Advertentieconcept” en “Demonstratie”.
- **BlackMango** voor hoofdstuknummers en grote cijfers; **DM Sans** voor alle tekst.
- Echte foto van Jasper en Pim in “Waarom Studio JAPI?”.
- Tone of voice van het voorstel: zakelijk “u”, passend bij Circum.
