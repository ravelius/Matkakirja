# Nostokuvien kirkkausmittaus 24.11.2026 (SK; omistaja 07.54, P-261124-5; KK 07.55)

Mittari: kuvan harmaasävy 0–255 (pienennös 400 px); **keskiarvo** ja **tummien pikselien osuus** (harmaasävy < 40). Raja "tumma": keskiarvo < 60 TAI tummia > 50 %.
Kalibrointi: omistajan kuva (Grand Châtelet, yökuva) keskiarvo 28,3 ja tummia 79,0 %.
Aineisto: kaikki `https://media.matkakirja.app/kuvat/…`-osoitteet pelin datassa (js/packs/*.js ja js/lehtinostot.js), 141 eri kuvaa (Grand Châteletin uusi kuva laskettuna, vanha yökuva ei). Täysi lista: luovutukset/nostokuvat-tummat-20261124/mittaus.csv. Mediaani 125,2.

## Luvut
- Kuvia yhteensä: **141**. Tummia (raja yllä): **7** (5 %). Heistä 1 (Grand Châtelet) korjattu PR 7530:ssa, 6 jäljellä.
- Reunatapaukset (keskiarvo < 80 tai tummia ≥ 30 %, mutta sisältö valoisaa: kirkkaita ikkunoita, taivas, mustavalkoinen valokuva): 11, kaikki kelpaavat (arkki-reunat.jpg).

## Tummat ja ehdotettu valoisa korvaaja (arkki: arkki-tummat.jpg)
| # | Nosto | Kuva | ka / tummia | Ehdotus |
|---|---|---|---|---|
| 1 | curie-1898 | tarina-curie-1898-4-hohto-1200 (havainnekuva, hohtava radium pimeässä) | 14,5 / 96,6 % | Nostetaan valotusta (sama kuva, varjot auki) TAI uusi valoisampi Codex-havainnekuva (tilattava; KK päättää, generointilupa). Valokuvavaihtoehto: Curien vajan ulkokuva (referenssit CC0 Carnavalet/Commons) |
| 2 | pasteur-1862 | pasteur-1862-pullo (joutsenkaulapullo mustalla taustalla) | 22,6 / 94,5 % | Sama Wellcomen pullo (CC BY 4.0) vaalealle taustalle: Commons "Swan-necked flask used by Pasteur. Wellcome M0012521.jpg" (CC BY 4.0, 4040 × 2904) tai "Microbe Hunters p081 Pasteur flask.png" (PD) |
| 3 | sainte-chapelle | tarina-sainte-chapelle-2-kaulanauha-1200 (havainnekuva, yöllinen Bosquet de la Reine) | 34,0 / 68,3 % | Päiväasu: uusi Codex-havainnekuva samasta kujasta päivänvalossa TAI Commons-valokuva "Bosquet de la Reine - Versailles - P1610993.jpg" (CC BY-SA 3.0, päivä) kuvana + havainnekuva pois |
| 4 | trocadero (hahmotelma) | trocadero-nykyinen (urut tummalla lavalla) | 35,5 / 75,5 % | Vaihda urkujen valoisaan kuvaan (Lyonin Auditorium, päiväkuva Commonsista, CC BY / BY-SA) tai Trocadéron vanha päiväkuva "The Trocadero, Exposition Universal, 1900" (PD, 3303 × 2433) |
| 5 | pariisi-soi (Piaf & Django) | piaf-django-piaf1962 (Piaf mustaa taustaa vasten) | 36,4 / 84,2 % | Valoisa Belleville: "Plaque Édith Piaf, 72 rue de Belleville" (CC BY-SA 4.0, päivä) tai "72 rue de Belleville"; sama kuva myös nahtavyysjutut.js:ssä |
| 6 | tuileries | tuileries-palo (havainnekuva, palava palatsi) | 53,9 / 34,2 % | Rajatapaus: liekit valaisevat, ei mustaa taustaa. Jos KK haluaa kokonaan pois: Commons CC0 "Ruines de la Commune de Paris, 1871. Le palais des Tuileries, galerie de la Paix" (5999 × 4558, päivä) |
| 7 | trocadero (hahmotelma) | trocadero-purku (yötyötä purkutyömaalla 1936, Meurisse) | 73,6 / 53,6 % | Päiväkuva samasta purusta Gallica/Meurisse-sarjasta (PD) tai Trocadéron valmis päiväkuva |

Huom. kohdat 1 ja 3 ovat tekoälykuvia (Codex): niissä on helpoin ja nopein korjaus valotuksen nosto ilman uutta generointia; uusi generointi vaatii KK:n/omistajan luvan. Valokuvakorvaajat (2, 4, 5, 7) vaativat uuden Commons-haun ja kuvan katsomisen ennen valintaa (tässä ehdotuksessa vain Commons-hakutulos ja lisenssi tarkistettu, kuvia ei vielä katsottu paitsi Grand Châtelet).

## Jo korjattu
Grand Châtelet, jakso 5 (nykyinen): yökuva → päivä (besopha, CC BY-SA 2.0), ka 95,3 / tummia 21,2 %; PR 7530, vientipaketti grand-chatelet-nykyinen-valoisa-vienti-20261124 (kuiva ok).

Korjaus: Grand Châtelet uusi avain grand-chatelet-nykyinen-valoisa-2.jpg (PR 7532, KK 08.13; vanha pakettiautokuva korvattu).

## Korvaajaerä (KK 09.00, P-261124-5): PR sk/korvaajaera-nostokuvat
Pasteurin pullo (Microbe Hunters -piirros, PD, ka 246), Trocadéron urut (Lyon Auditorium, CC0, ka 105), Piaf (Studio Harcourt 1950, PD, ka 142), Sainte-Chapellen kaulanauha (valotuksen nosto gamma 0,5, ka 87, VÄLIAIKAINEN; uusi kuva myöhemmin). Curie: ei valotuksen nostoa, KK tilaa Codexilta.

## POIKKEUKSET (mittari ei nosta uudelleen; KK 24.11.2026 09.00)
| Nosto | Kuva | Syy |
|---|---|---|
| trocadero (hahmotelma) | trocadero-purku (yötyötä purkutyömaalla 1936, Meurisse, ka 73,6 / tummia 53,6 %) | ainoa kuva itse purusta, selite sanoo "yötyötä"; Commonsissa vain yökuvia (päiväkuvaa ei ole); palatsista on jo 1878 kaiverrus |
| tuileries | tuileries-palo (havainnekuva, palava palatsi, ka 53,9 / tummia 34,2 %) | liekit valaisevat, ei mustaa taustaa; palo on yö |
