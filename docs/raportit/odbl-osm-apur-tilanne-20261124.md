# ODbL: missä OSM- ja Apur-johdettujen taulukoiden maininnat ja tarjous ovat nyt (SK 24.11.2026; KK 14.12 (e), kortti lisenssit-ja-lataukset 2; ei juridinen neuvo)

Tarkistettu: päärepo origin/main (julkinen), natiivirepo natiivi-backup/julkaisija/juna-224 (yksityinen, `Matkakirja-natiivi`), vesipinta-työkalujen LUEMINUT.md. Ei muuta verkkohakua kuin yksi robots-tarkistettu pyyntö ämpäriin (ks. "Ei tarkistettu").

## Vastaus lyhyesti
- **Maininta (ODbL 4.3) on kunnossa OSM:lle** sekä verkossa että pelissä; johdettujen tiedostojen sisällä on lähde- ja lisenssirivi lähes kaikilla.
- **Apuria ei ole vielä pelissä eikä lähdeluettelossa** (Apurin käyttöönotto on KS:n jonossa); maininta pitää lisätä samalla, kun ensimmäinen Apur-johdettu taulukko menee pakettiin.
- **Tarjousta (ODbL 4.6) ei ole missään**: ei julkista osoitetta, jossa johdetut OSM-taulukot tai niiden tekotapa ovat maksutta saatavilla. Tämä on ainoa velvoite, joka estää julkisen jakelun (ennen kuin peli jaetaan omien laitteiden ulkopuolelle).

## Maininnat nyt
| Paikka | Mitä sanoo | Kattaa |
|---|---|---|
| Verkko: `index.html` r. 364, `en/index.html` r. 363 | "© OpenStreetMap-tekijät (ODbL), © OpenMapTiles, aineisto OpenFreeMapista; Pariisin rakennusten korkeudet: IGN (BD TOPO®), Licence Ouverte 2.0" | piirretty kaupunki |
| Verkko: `js/lahteet.js` r. 450–451 | "© OpenStreetMap-tekijät (© OpenStreetMap contributors)", ODbL | keskustakartat ja elävän kaupungin pisteet |
| Verkko: `css/styles.css` r. 19311 | OSM-merkintä pienennetty, ei pois (omistaja 8.8.) | kartan kulma |
| Natiivi `Tietoja.cs` r. 175–196 + `ui.fi.json` | rivit: elävä kartta (OpenMapTiles, OSM, ODbL), kaupunkien 3D-talot (OSM + IGN, ODbL ja Licence Ouverte 2.0), kaupunkien ympäristö (OSM, ODbL), bukinistit (OSM, ODbL), Andøya (OSM ja muut) | pelin Lähteet-sivu |
| Natiivi `ui.tietoja.odbl-ilmoitus` | "Sisältää tietoa tietokannasta OpenStreetMap, joka on saatavilla Open Database License (ODbL) -lisenssillä: opendatacommons.org/licenses/odbl/1-0 ja openstreetmap.org/copyright." | 4.3-ilmoitus ja lisenssin osoite |
| Natiivi `ui.opas.lahde.rakennukset`, `ui.krediitit.osm` | "© OpenStreetMap contributors, ODbL, openstreetmap.org/copyright"; kohdekartalla lyhyt "© OpenStreetMap" | kartta ja kohdekartta |
| Johdettujen tiedostojen sisällä | `ymparisto/pariisi.json`: kentät `lahde`, `osm_tila`, `lisenssi` ("© OpenStreetMap contributors, ODbL"); `sillat/pariisi.json`: `lahde` ("OSM … © OpenStreetMap contributors…"); `valmis-aanet/*.json`: "Karttatieto © OpenStreetMap contributors (ODbL 1.0), OpenMapTiles-skeema (CC BY 4.0)" | 4.2 (huomautukset tiedoston mukana) |
| Työkalut: `tools/vesipinta/LUEMINUT.md` | krediittirivi ja "tiedostot ovat ODbL-johdannaistietokantoja (teko-ohje tässä)"; lähteet Geofabrik, osmdata | vesi, reitit, kohteet |

## Aukot (järjestys: velvoitteesta kevyempään)
1. **Tarjous 4.6 puuttuu kokonaan.** Ei sivua eikä tekstiä "johdettu tietokanta / tekotapa saatavilla osoitteessa …". Ilmoitusteksti (`odbl-ilmoitus`) kertoo vain lisenssin. Pääreponen on julkinen, ja siellä ovat vesipinta-, reitti-, kohde-, tie- ja korkeustyökalut (`tools/vesipinta/*.mjs`, `tools/kartta/tee-tiet.mjs`, `tools/piirra-kaupunkikartta.mjs`): ne ovat tekotapa vesille, reiteille ja teille, mutta tuloksia ei ole tarjolla eikä tekotavan osoitetta kerrota pelaajalle.
2. **Talojen, ympäristön ja siltojen tekotapa ei ole julkisessa reposessa.** Natiivirepo on yksityinen; Tietoja.cs viittaa työkaluun `natiiviseppa/pariisi-talot/tee-palat.py` (ei löytynyt `/Users/Shared/Claude`-puusta hakusyvyydellä 5) ja KS:n K2-työkaluun ja `sillat.py`:hin. Ne tuottavat pakettiin lähtevät `ymparisto/*.json`, `sillat/*.json` ja ämpärin talot. Tarjous vaatii joko taulukot tai tekotavan julkisesti.
3. **Apur: ei mainintaa, ei taulukkoa vielä.** Pelissä ei ole yhtään Apur-riviä (`Tietoja.cs`, `ui.fi.json`); KK:n 14.12 ehdot: maininta "Données: Apur, Emprises bâties Paris (MAJ 29.7.2025), licence ODbL" lähdeluetteloon ja pelin tietosivulle ennen ensimmäistä Apur-taulukkoa; taulukko omana erillisenä tiedostona (4.5 a); tarjous samalla kuin OSM:n.
4. **Pieni:** `Kadonneet/pariisi.json` mainitsee OSM-relaatiot (mitattu OSM:n Palais de Chaillot'n pohjasta) mutta ei ODbL-lisenssiriviä tiedostossa; muissa johdetuissa tiedostoissa rivi on.
5. **Pieni:** lähdeluettelo ei nimeä Geofabrikia eikä osmdataa, vaikka vesipinta käyttää niitä (LUEMINUT.md kyllä); ODbL ei vaadi, mutta paluuttaa tekotavan jäljitettävyyden.

## Ehdotus (KK/PT päättävät; yksi pieni askel kerrallaan)
a) Valitse tarjouksen paikka: pääreponen on jo julkinen → `docs/odbl/README.md` (lista johdetuista tiedostoista, lisenssi, linkki tekotapaan) tai pelin verkkosivun Lähteet-osa. Pelin `odbl-ilmoitus` saa lisälauseen osoitteesta.
b) Tuo talojen, ympäristön ja siltojen tekotapa (tee-palat.py, K2, sillat.py ja liitos) julkiseen reposen `tools/`-kansioon tai kopioi ne tekotavaksi `docs/odbl/`-kansioon (natiivin tekijä: KS/NS; SK ei koske natiivirepoon).
c) Lisää Apur-maininta `Tietoja.cs`:ään ja web-lähteisiin samassa PR:ssä kuin ensimmäinen Apur-taulukko (KS).
d) Lisää `Kadonneet/pariisi.json`:iin lisenssirivi (LAV/KS).
e) Substantial-rajan tarkistus jää lakitiimille: OSM:n yhteisöohjeet eivät avautuneet (robots antoi 301).

## Ei tarkistettu
- Ämpärin (`media.matkakirja.app`) julkisuutta: kaksi arvattua polkua (`ymparisto/pariisi.json`, `julisteet/talot/pariisi.json`) antoi HTTP 404 (robots sallii); en tiedä, ovatko talot ja ympäristö ladattavissa julkisesti, joten "ei tarjousta" tarkoittaa ainakin ettei sellaisesta kerrota missään.
- Natiivirepon kaikkia johdettuja tiedostoja (vain pariisi, yksi ääni, Lähteet-sivu), eikä `Tietoja.cs`:n näkymää ajossa (luettu koodista).
- OSM-yhteisön ohjeita ("Substantial", "Collective Database"): robots esti.
