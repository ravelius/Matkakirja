# B1: 3D-mallien lähteet, lisenssit ja ehdot (luettu 1.12.2026)

Merkinnät: "ESTT" = EN SAANUT TARKISTETTUA. "muisti" = muistitieto, ei lähteen omalta sivulta. Robots-sarake: skriptin tulos (tunniste Claude-User/ClaudeBot).

## A. Yleiset mallikirjastot

| Lähde | Sisältö | Lisenssit / suodatin | Haun tapa | robots | Ehdot automaattihausta | Arvio | Luettu |
|---|---|---|---|---|---|---|---|
| Sketchfab | Kaikkea (määrä ESTT) | Rajapinnan luettelo: CC BY, BY-SA, BY-ND, BY-NC, BY-NC-SA, BY-NC-ND, CC0, Free Standard, Standard, Editorial. Suodatin `license=cc0` toimii hakurajapinnassa | api.sketchfab.com/v3/search?type=models&q=..&downloadable=true&license=cc0 toimi ilman avainta (haku). Lataus: muisti: vaatii kirjautumisen/tunnuksen, ESTT | api sallii (200) | ESTT (sivuja ei avata) | OSIN (vain CC0 ja CC BY; "Free Standard"/"Standard" = oma lisenssi, kortti) | api.sketchfab.com/v3/licenses, /v3/search |
| Fab | - | - | - | haku kielletty (ohjeen mukaan, ei haettu) | - | EI (haku) | ei haettu |
| Poly Pizza | Matalapolygoni: 10 700+ mallia (etusivu) | CC0 ja CC BY (muisti; ESTT sivulta, ToS sanoo vain "Creative Commons license that applies at the time of download") | Sivuhaku /search/Tree, /explore/Buildings. API-sivu (/docs/api/v1.1) on JS-sivu: ESTT, avain muisti: tarvitaan | 200 (sallii) | "scrape the Services ... or use automated means, including spiders, robots, crawlers, data mining tools ... to download data" ja "No, you can't scrape the site to feed your shitty AI" | OSIN, mutta ToS kieltää automaattihaun: vain käsin | poly.pizza/, /docs/tos |
| BlenderKit | Mallit, materiaalit, HDRI, skenet (määrä ESTT) | Vain kaksi: Royalty Free ja CC0. Ei BY-lisenssiä | Verkkosivuhaku; rajapinnan robots kieltää (ohje) | sivusto 200 | FAQ: "Can I sell games made with Blendkit models? Yes, if these can't be extracted by the users in an easy way." | OSIN (vain CC0); Royalty Free = oma EULA, kortti. Ilmaisen/maksullisen tason ero ESTT | blenderkit.com/docs/licenses/ ja /licensing-faq/ |
| Blend Swap | - | - | - | kieltää tekoälyagentit (ohje) | - | EI (ei haettu) | ei haettu |
| OpenGameArt | - | - | - | kieltää Claude-agentit (ohje) | - | EI (ei haettu) | ei haettu |
| itch.io | Pelipaketit; tagi 3D: 11 338 tulosta (kaikki hinnat, kaikki tyypit) | Ei yhtenäistä lisenssikenttä: tekijä kirjoittaa kuvaukseen (esim. "CC0 / Free"). Hintasuodatin (Free) on, lisenssisuodatinta ei | Sivuhaku /game-assets/free/tag-3d. Rajapinta vaatii API-avaimen (palvelinpuoli) tai OAuth; RSS: lisää .xml selainhaun osoitteeseen | 200 (sallii) | ToS: automaattisesta haustakaan ei mainintaa (haku "crawl/robot/automated" ei löytynyt) | OSIN: lisenssi luettava paketti kerrallaan | itch.io/game-assets/free/tag-3d, /docs/api/overview, /docs/legal/terms |
| Free3D | - | - | - | KIELTO (HTTP 403) | - | EI (lukittu) | free3d.com |
| TurboSquid | - | - | - | KIELTO (HTTP 403) | - | EI (lukittu); muisti: ilmaisissa oma "royalty free"-lisenssi = kortti | turbosquid.com |
| CGTrader | Valtavasti, myös ilmaisia | Oma Royalty Free (21A), Editorial (22); CC-suodatin ei näkynyt; haussa `licenses[]=...`-suodattimia | Sivuhaku. Avain ESTT | 200 | Sivusto "free of charge for your personal, non-commercial internal use only". RF 21A.3: "you must take all commercially reasonable measures to prevent the end user from gaining access to the Product"; peli sallittu "if the Product is contained inside a proprietary format". Tekoälykäyttö RF-lisenssissä: "No AI" | VAATII OMISTAJAN KORTIN | cgtrader.com/pages/terms-and-conditions |
| 3D Warehouse | SketchUp-mallit (rakennuksia ym., määrä ESTT) | ESTT (sivu JS-sovellus, ehtosivua ei löytynyt) | ESTT | 200 | ESTT (muisti: General Model License, tekijän oikeudet säilyvät) | ESTT, oletus VAATII OMISTAJAN KORTIN | 3dwarehouse.sketchup.com (tyhjä kuori) |
| BIMobject, GrabCAD, TraceParts | - | - | - | - | - | ESTT (ei luettu, pyyntöraja) | ei luettu |
| Unity Asset Store | Maksullisia ja ilmaisia | Oma EULA. Sallii upotuksen peliin ("Licensed Product ... an embedded component ... such that the Asset does not comprise a substantial portion") ja muokkauksen; ei vaadi Unitya tekstin mukaan | Sivuhaku | 200 | "You specifically agree not to access (or attempt to access) the Unity Asset Store through any automated means (including use of scripts, crawlers...)". Tekoälykoulutus kielletty | VAATII OMISTAJAN KORTIN (EULA; automaattihaku kielletty) | unity.com/legal/as-terms |
| 3DMR (OSM:n 3D-mallirekisteri) | Rakennukset ja monumentit, tallennettu paikkatiedolla. ~101 mallia (viimeisin id 101; 17 sivua). Pariisia: Panthéon, Sainte-Chapelle, Fontaine de la Rotonde ym. (lisätty 30.11.2026) | Lisenssi mallikohtainen; näkemissäni CC0 (Panthéon: "made available under the Creative Commons CC0 1.0"). Suodatinta ei nähty | Avoin REST, ei avainta: /api/search/<lat>/<lon>/<range>, /api/search/title/<nimi>, /api/search/full (POST), /api/model/<id> (glb). Dokumentti /docs | robots.txt 404 (ei rajoitusta) | Ei kieltoa ehdoissa, joita luin | KÄY (CC0 tarkistettava jokaisesta mallista) | 3dmr.eu/, /docs, /model/97 |

## B. CC0-kirjastot ja pelipaketit

| Lähde | Sisältö | Lisenssit | Haun tapa | robots | Ehdot | Arvio | Luettu |
|---|---|---|---|---|---|---|---|
| Poly Haven | 522 mallia: props 176, nature 110, industrial 98, furniture 85, trees 20, buildings 13 (osia: portti, ovi, julkisivumoduulit), ships 4 | Kaikki CC0 | api.polyhaven.com/assets?type=models&category=buildings; ei avainta; User-Agent pakollinen. Opas tekoälyille polyhaven.com/llms.txt | API 404 (ei rajoitusta); sivusto 200 | Verkkosivu: "Web scraping or data mining without express permission" kielletty; API vapaa: "Free for any purpose, including commercial use" | KÄY (API; ei sivuskreippausta) | polyhaven.com/license, llms.txt, api.polyhaven.com |
| ambientCG | 3D-mallit (määrä ESTT: tyyppisuodatin ei toiminut, numberOfResults 2943 = kaikki tyypit); pääosin materiaaleja | CC0 | api/v2/full_json?type=3DModel (ei avainta) | 200 | CC0 | KÄY (mallimäärä pieni, ESTT) | docs.ambientcg.com/license/ |
| Kenney | - | muisti: CC0 | - | ROBOTS KIELTAA (Claude-User) | - | ESTT | ei luettu |
| Quaternius | Paketit: Downtown City MegaKit (315 mallia, Boston/NYC), Medieval Village, Stylized Nature, Cyberpunk, eläimet, ajoneuvot | Vanhat paketit: sivulla "CC0" (City MegaKit). UUSI Quaternius Asset License v1.0 (28.8.2026): kaupallinen käyttö, muokkaus, ei krediittiä, ei uudelleenmyyntiä paketteina | Sivuhaku, ei avainta | 404 (ei rajoitusta) | Lisenssi: "Resell or redistribute the Assets themselves" kielletty | OSIN: CC0-paketit KÄY; QAL-paketit = oma lisenssi, KORTTI | quaternius.com/, /license.html, /packs/downtowncitymegakit.html |
| KayKit | City Builder Bits (32+ mallia), Furniture, Restaurant, Forest, Halloween, Dungeon ym. | CC0 ("CC0 Licensed", ilmaisversio) | itch.io-sivut (ei avainta) | 200 | "don't resell unmodified copies" | KÄY (ilmaisversiot) | kaylousberg.itch.io/city-builder-bits |
| Polygonal Mind | - | - | - | tyhjä sivu: robottitarkistus, ei luettu | - | ESTT | polygonalmind.com |
| The Base Mesh | 1250+ perusmeshiä (esineitä, ei kuvia/tekstuureja) | CC0 | Sivuhaku | 200 | FAQ: "no restrictions in how you use the Assets"; pyyntö: ei paywallin taakse muokkaamatta | KÄY | thebasemesh.com/faq |
| ShareTextures | "CC0 Textures & Models"; mallit: luonto, ovenkahvat, ruoka | CC0 (sivun otsikko); ehtosivua en lukenut | Sivuhaku; 56 mallia 3dassets.onen tuoreimmassa 500:ssa | 200 | ESTT | KÄY (CC0 vahvistettava) | sharetextures.com |
| 3dassets.one | Hakemisto: ambientCG 2943, Poly Haven 2395, ShareTextures 2240, CGMood ym. | Suodatin: Any / Open / Public Domain Only | /api/v2/assets?type[]=3d-model&limit=500; ei avainta; lisenssi EI tule rajapinnan vastauksessa | 404 | "link back to the site"; ei uptime-takuuta | KÄY (hakemisto) | 3dassets.one/about-site, /api/v2/types |

Mallimäärä: viimeisimmässä 500 3D-mallin listassa CGMood 296, Poly Haven 113, ShareTextures 56, PBR-PX 35.

## C. Tulostusyhteisöt

| Lähde | Sisältö | Lisenssit | Haun tapa | robots | Ehdot | Arvio | Luettu |
|---|---|---|---|---|---|---|---|
| Thingiverse | Tulostusmalleja | ESTT (muisti: CC-valinta tekijällä, suodatin on) | Sivu JS-kuori, ESTT; rajapinta api.thingiverse.com, muisti: vaatii tunnuksen | 200 | ESTT | ESTT | thingiverse.com/developers |
| Printables | - | - | - | KIELTO (HTTP 403) | - | EI (lukittu) | printables.com |
| MyMiniFactory / Scan the World | Patsasskannauksia | ESTT | - | ROBOTS KIELTAA (ClaudeBot) | - | EI (ei haettu) | ei luettu |
| Cults | - | - | - | KIELTO (HTTP 403) | - | EI (lukittu) | cults3d.com |

## D. Esittelykohtaukset ja aineistot

| Lähde | Sisältö | Lisenssit | Haun tapa | robots | Ehdot | Arvio | Luettu |
|---|---|---|---|---|---|---|---|
| NVIDIA ORCA | Bistro 2,8 milj. kolmiota (ulko), 1,0 milj. (sisä); FBX | Bistro: CC-BY 4.0. Beeple Zero-Day: CC-BY 4.0 (2 skeneä, 1,3 milj. kolmiota, elokuvakohtaus). Emerald Square: CC BY-NC-SA 3.0. Sun Temple ja SpeedTree: BY-NC-SA | Sivu, yksi lataus/kohtaus | 200 | "legacy SDK ... no longer supported" | OSIN: vain Bistro ja Zero-Day (CC BY) | developer.nvidia.com/orca, /orca/amazon-lumberyard-bistro |
| McGuire archive | Tutkimusmeshejä (OBJ+PNG) | Mallikohtaiset; lista latautuu JS:llä, ESTT | - | 404 | Viittausvaatimus | ESTT | casual-effects.com/data (iframe: g3d/data10) |
| Khronos glTF Sample Assets | 153 mallia | 82 CC0, 59 CC BY 4.0, 5 CC0+BY, 1 BY+BY-NC, 1 BY-NC-SA, 1 SCEA Shared Source, 1 Adobe Stock, 1 Cryengine Limited, 2 ilman | Models.md | 404 | - | OSIN: pieniä esittelymalleja; "Virtual City", Sponza, Car Concept: lisenssi tarkistettava malleittain | raw.githubusercontent.com/.../Models.md |
| Blenderin demotiedostot | - | - | - | ROBOTS KIELTAA (Claude-User) | - | ESTT | ei luettu |

## Havainnot
1. 3DMR on valmis, avoin rekisteri ilman avainta ja robotti-rajoituksia, ja siinä on jo Pariisin patsaita ja rakennuksia CC0:lla (Panthéon ym.); malleja vain noin 100.
2. Quaternius on vaihtanut: uudet paketit (28.8.2026 alkaen) ovat oma QAL v1.0, ei CC0; vanhat paketit sivulla CC0. Tarkista paketti kerrallaan.
3. Poly Haven API on helpoin CC0-lähde (ei avainta), mutta rakennuksia vain 13 moduulia ja kaupunkikalusteita ei erikseen; sivuskreippaus kielletty.
4. Kielloissa: Free3D, TurboSquid, Printables, Cults (403), Kenney, MyMiniFactory, Blender (robots), Polygonal Mind (tyhjä). Poly Pizzan ja Unity Asset Storen ehdot kieltävät automaattihaun itse.
5. Pelikäyttö sallittu mutta oma EULA: CGTrader (malli oltava suojattu muodossa), BlenderKit Royalty Free, Unity Asset Store.
6. ORCA Bistro (Pariisin tyyli, CC-BY) on raskas (2,8 milj. kolmiota) ja Emerald Square on NC-SA.
7. Ei luettu: BIMobject, GrabCAD, TraceParts, 3D Warehousen ehdot, Thingiversen API.
