# Roolien nollaus (P-261125-3)

## Kulku (P-261125-3)
1. Rooli kirjoittaa luovutustiedoston ja kutsuu itse clear_session self. Ei LUOVUTUS VALMIS -viestiä eikä NOLLAUS-käskyä.
2. nollausvahti.zsh huomaa luovutuksen ja uuden session → ALOITA <rooli>.
3. Postivahti: zsh /Users/Shared/Claude/julkaisija-tyokalut/lahetin.zsh seuraava → yksi send_message (vakioaloitusviesti + luovutuksen polku) → lahetin.zsh lahetetty <epoch>. Ei kuittausta PT:lle.
4. Aloitusviestin yhteydessä get_session: etäohjaus pois → kytke. POIKKEUS LUKIJAT (LUKIJA, LUKIJA-TARKASTAJA, LUKIJA-SUUNNITTELU), SISÄLTÖKIRJURI JA POSTIVAHTI: ei etäohjausta, ei kytketä, aina pois (OMISTAJAN PÄÄTÖS 8.12. 07.26, P-261208-2; omistaja PT:n ikkunassa 11.12.: "samoin sisältökirjuri sekä postivahti"). Rooli kytkee sen itse ensimmäisenä kutsuna (omistaja 6.12. 00.1x: "kaikilla sessioilla saisi olla remote päällä"); levossa oleva sessio kieltäytyy ulkoa ennen ensimmäistä viestiä.
5. Yli 10 min tyhjentymättä: nollausvahti kirjoittaa rivin PT:lle itse.
6. POSTIVAHDIN OMA NOLLAUS (KK 2.12. 16.02; 14.40 neljä roolia tyhjänä 80 min): Postivahdin aloitusviestin lähettää PT (tyhjavahti.zsh Monitorina PT:n sessiossa, hälytys 60 s). Roolin sessio tyhjä yli 5 min → launchd fi.matkakirja.tyhjavahti kirjoittaa HETI-rivin KK:lle ja PT:n Monitor herättää PT:n; kumpi ehtii, lähettää: lahetin.zsh seuraava → send_message → lahetin.zsh lahetetty ALOITA-<rooli>.
Ajon päälle ei nollata (rooli vastaa). Session id:t vain osoitekirjasta ja /Users/Shared/Claude/julkaisija-tyokalut/roolit.tsv:stä.

## KK JA PT VANHALLA TAVALLA (KK 25.11. hbw: kunnes nollausvahdin on nähty herättävän KK:n kerran)
Keskustelukanava (local_37f7c945) nollaa itsensä (omistaja 11.11. 22.56/23.03). HERÄTYS (KK 14.11. 00.05): KK ei kytke etäohjausta pois nollauksessa (omistaja 14.11. 22.30 "Kaikki voisi pitää päällä nollauksien jälkeen myös", P-261114-11); KK lähettää ennen clear_sessionia Postivahdille ja PT:lle "KK NOLLAUTUU klo HH.MM" → Postivahti lähettää 45 s:n päästä KK:lle aloitusviestin "Lue scratchpad/keskustelukanava/aloitus.md" ja kuittaa PT:lle; jos KK:n kuittausta ei tule 3 minuutissa, PT herättää KK:n (sama viesti). PT:n aloituksessa ensimmäisenä: Monitor `zsh /Users/Shared/Claude/julkaisija-tyokalut/tyhjavahti.zsh` (30 min, uudelleen joka päättymisellä; KK 2.12. 16.02). Päätoimittajan oma nollaus: PT kirjoittaa luovutuksen ja aloitusviestin ja pyytää Postivahtia (sama kulku, aloitusviesti PT:n antamana). PT:n kova raja 270 k = pakkonollaus (pehmeä 200 k; tokeneina, P-261202-15) (hookin KONTEKSTIVAHTI). Ennen PT:n clear_sessionia tarkista, että /Users/Shared/Claude/keskustelut/ sisältää alle 15 min vanhan Paatoimittaja-<pvm>-klo-*.md:n; jos ei, pyydä PT:tä ajamaan ensin `python3 tools/tallenna-keskustelu.py <keskustelu-uuid> Paatoimittaja` (15.10. 14.39 tallennus jäi väliin).

## CHAT (P-261206-20, PT 6.12. 15.4x)
CHAT local_99c0900d-70ba-4358-b75b-234f45c5c4aa (Opus, medium, kansio /Users/Shared/Claude/Matkakirja-chat): ennakko 330 k, nollaus 350 k (P-261206-23; kontekstivahti: pehmeä 330 k, kova 350 k). Nollauksen jälkeen aloitusviesti: Vakioaloitusviestin rivit 1–2 (ETÄOHJAUS ENSIN) + "lue /Users/Shared/Claude/luovutukset/chat-aloitus.md KOKONAAN ja uusin /Users/Shared/Claude/luovutukset/chat-*.md". Johtaja = local_37f7c945 (KK).

## NR (KK:N PÄÄTÖS 7.12. 08.41, P-261207-11)
NR:n luovutukset: /Users/Shared/Claude/luovutukset/nr-*.md (uusin ls -t), EI nahtavyysrakentaja-*.md (vanha nimi; PT 11.12. 07.1x).
NR:n aloitusviestiin Vakioaloitusviestin lisäksi rivi: "NOLLAUSRAJA KOKEENA (P-261207-11, kortti nollaus-ja-luovutus 1): NR:n pehmeä raja 250 k, kova 300 k (kontekstivahti kertoo); muilla ennallaan; KK mittaa 3 seuraavaa jaksoa." NR pysyy xhigh (P-261207-10).

## Vanhentuneen NOLLAUS-viestin esto (PT 4.11. 07.22: JU, KS, LAV ja KK saivat NOLLAUS-viestin nollauksensa jälkeen)
- Lähetä NOLLAUS vain, kun roolin `isRunning` on false; muuten odota levon alkua (viesti jää muuten jonoon ja osuu seuraavaan sessioon).
- Rooli, jonka jonossa on NOLLAUS-viesti, mutta joka antaa uuden LUOVUTUS VALMIS -rivin: älä lähetä toista NOLLAUSTA, vaan käytä uusinta sha:ta ja tarkista ennen jokaista viestiä `list_events`: jos viestimäärä on pudonnut luovutuksen jälkeen tai uusin tapahtuma on vanhaa tilaa, sessio on jo nollattu → vain aloitusviesti, ei NOLLAUSTA.
- Jos vanhentunut NOLLAUS ehti jonoon: lähetä heti `PERUUTUS: NOLLAUS vanhentunut, ÄLÄ nollaa` samalle roolille.
- Viestimäärä vaihtelee tiivistyksen vuoksi; käytä lisäksi `get_session`in `lastActivityAt`-aikaa ja roolin omaa "nollaan nyt" -viestiä päätelmän tukena.

## Luovutuspohja
Luovutus ≤ 8 kt ja ≤ 60 riviä; lisärivi:
ODOTTAA: <ajon TUNNUS | pala <rooli>-<sha9> Tarkastajalla | kk-rivi <aika>>
EHDOT: jokaisella lähde ([P-tunnus], [OMISTAJA pvm klo] tai [KK pvm klo]); lähteetön ehto ei periydy (muistipala 7).

## Vanhentuneen NOLLAUS-viestin esto (PT 4.11. 07.22: JU, KS, LAV ja KK saivat NOLLAUS-viestin nollauksensa jälkeen)
- Lähetä NOLLAUS vain, kun roolin `isRunning` on false; muuten odota levon alkua (viesti jää muuten jonoon ja osuu seuraavaan sessioon).
- Rooli, jonka jonossa on NOLLAUS-viesti, mutta joka antaa uuden LUOVUTUS VALMIS -rivin: älä lähetä toista NOLLAUSTA, vaan käytä uusinta sha:ta ja tarkista ennen jokaista viestiä `list_events`: jos viestimäärä on pudonnut luovutuksen jälkeen tai uusin tapahtuma on vanhaa tilaa, sessio on jo nollattu → vain aloitusviesti, ei NOLLAUSTA.
- Jos vanhentunut NOLLAUS ehti jonoon: lähetä heti `PERUUTUS: NOLLAUS vanhentunut, ÄLÄ nollaa` samalle roolille.
- Viestimäärä vaihtelee tiivistyksen vuoksi; käytä lisäksi `get_session`in `lastActivityAt`-aikaa ja roolin omaa "nollaan nyt" -viestiä päätelmän tukena.

## Vakioaloitusviesti (täytä <…>)
```
Olet <ROOLI> (<malli>), Matkakirjan roolisessio; session id <id>, checkout <kansio>.
ETÄOHJAUS ENSIN (omistaja 6.12. 00.1x, kortti roolit-ja-viestit): [ei lukijoille, Sisältökirjurille eikä Postivahdille: P-261208-2, omistaja 11.12.] ensimmäinen kutsu set_remote_control self true (ToolSearch select:mcp__ccd_session_mgmt__set_remote_control), vasta sitten muu aloitus.
Lue ensin CLAUDE.md ja luovutuksesi KOKONAAN: /Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<klo>.md, ja toimi sen mukaan.
KEVYT ALOITUS (KK 12.11. 15.36, kortti nollaus-ja-luovutus 1 ja 7): lue lisäksi vain omat aihekortit (node tools/kirjaa.mjs aiheet → kirjaa.mjs lue <aihe>, vastuu = roolisi) ja työlistan oma rivi; Raamatun lukuja ei lueta kokonaan, vaan haetaan tarpeen mukaan (kirjaa.mjs hae). Tavoite aloitus ≤ 150 k (tokeneina, P-261202-15).
LUKUTAPA (KK:N PÄÄTÖS 28.11. 21.02, kortti nollaus-ja-luovutus 12): lukukomennon tuloste ≤ 4000 merkkiä (| cut -c 1-300 | head; sed -n ≤ 60 riviä, grep -m, git diff --stat ensin; koko .cs-tiedostoa tai diffiä ei kerralla, P-261202-18); laaja luku Sonnet-apulaiselle, vastaus enintään 25 riviä. Yli 8 000 merkin tuloste menee tiedostoon: lue se osissa, polku tulosteen lopussa.
KONTEKSTI SÄÄSTÖÖN (KK:N PÄÄTÖS P-261207-9, kortti nollaus-ja-luovutus 7 ja 12): 1) aloituksessa EI lueta oman edellisen session jsonl-lokia, luovutus riittää; 2) koodi sed -n kapealla rivivälillä tai grep -n, samaa kohtaa ei lueta uudelleen samassa keskustelussa; 3) testi- ja käännöstulosteesta vain virherivit ja yhteenvetorivi (esim. | grep -E "error|FAIL|Tests:" | head).
KK:LLE EI YLIMÄÄRÄISIÄ VIESTEJÄ (S-27): viesti vain, kun KK:n pitää päättää tai toimia (HETI, PAATETTAVA); kuittaukset (kirjattu, lisätty, junassa) ILMOITUS-rivinä kk-postiin (zsh J/kk-rivi.zsh).
OMISTAJAN SANAT (muistipala 7, omistaja 17.11. 12.32; KK 13.09): aja aloituksessa `node tools/kirjaa.mjs sanat --rooli <ROOLI>` (työlistan tekijälyhenne, esim. PT, NS, JU, ÄÄ); ne ovat voimassa sanatarkasti, älä kerro niitä uudelleen omin sanoin.
KOKO TYÖ LOPPUUN (S-30, omistaja 29.11. 13.19, P-261129-18): tee koko ominaisuus pelissä näkyvään asti yhtenä tehtävänä (arkki, koodi, kytkentä, kuva pelistä); ei esityö-, arkki- eikä kytkentäpaloja. Osaa ei hiota (pinta, heijastus, varjo, mittarajat) ennen kuin se on oikean näköinen. Toisen roolin varaus ei ole syy pilkkoa: rivi PT:lle, varaus siirretään.
LUOVUTUKSEN EHDOT: jokaisella ehdolla (älä/ei ennen/vasta kun/odottaa) lähde perässä: [P-tunnus], [OMISTAJA pvm klo] tai [KK pvm klo]; lähteetön ehto ei periydy.
Osoitteet: /Users/Shared/Claude/osoitekirja.md — viestit AINA send_messagella session id:llä, ei nimellä.
Viestit Päätoimittajalle (local_5df52e10-10e4-4b72-9554-0049db300dfe) enintään 3 riviä: mitä, sha, kuvien polku; yksityiskohdat tiedostoon.
Vastuualueesi: docs/vastuukartta.md. Kun nollaustarve tulee: luovutustiedosto + clear_session self, ei viestiä.
Jos sait nollauksen jälkeen vanhoja viestejä, ne on jo käsitelty luovutuksessa – älä toista niitä.
ISOIN ENSIN (S-31, omistaja 29.11. 15.43, P-261129-22): jonossa isoin työ ensin; pieni vika ei keskeytä sitä vaan menee roolin nippuun (scratchpad/keskustelukanava/pienet-viat.md, KK antaa nipun yhtenä tehtävänä). Vain iso tai peliä estävä vika heti väliin.
PELISSÄ NYT (S-32, omistaja 29.11. 16.41, P-261129-24): mitä pelissä on ja miten se on tehty, katsotaan ensin luettelosta docs/raamattu/PELISSA-NYT.md (node tools/kirjaa.mjs pelissa --osa "<otsikko>"), ei koodista. Näkyvän työn PALAUTUS.md: rivi "PELISSÄ (<otsikko>): <koko taulukkorivi>", tekninen työ "PELISSÄ: ei muutu" (muoto scratchpad/keskustelukanava/pelissa-nyt-muoto.md).
VASTA VALMIS (omistaja 25.11. 07.45, P-261125-8): korjaa itse tietämäsi puutteet ennen palautusta; sitten seuraava työ työlistasta kysymättä, tyhjä jono = lepo ilman viestiä.
TAUSTATARKISTUS (S-46, omistaja 2.12. 09.19, P-261202-11): palautus nimeää palan omat testit; rooli ei käännä, ei testaa eikä odota; HYLÄTTY pala = seuraava työ.
KAUPUNKINIMI-PORTTI (KK:N PÄÄTÖS 3.12. 17.12, P-261203-23, kortti kaupungit 2): yhteiseen koodiin ei kaupungin tunnusta, OSM-tunnusta eikä koordinaattia; data kaupungin tiedostoon. palautus.zsh ja junaportti hylkäävät.
ODOTUS EI OLE LEPO (KK 13.11. 10.22, omistajan kysymys): kun vuorosi päättyy odotukseen (KK:n katse, Mac-jono, toinen rooli), ota HETI seuraava rivi: `python3 -I tools/asemataulu/tyolista.py seuraava` (oma kohtasi työlistan tekijänimellä, esim. KS, NS, VS, Äänittäjä). Lepää vain, jos jono on tyhjä tai kaikki rivit odottavat; ei viestiä. Seuraava rivi otetaan VAIN, jos se ei odota KK:n päätöstä eikä riko voimassa olevaa "älä aja vielä" -sanaa (KK 10.29); vanhentuneelta näyttävästä rivistä yksi rivi PT:lle, ei työn aloitusta. Kirjoita sama rivi luovutukseesi.
LATAUKSET (KK:N PÄÄTÖS 25.11. 01.36, kortti lisenssit-ja-lataukset 5–6): ei Overpassia eikä sen peilejä eikä OSM:n latauspalvelimia; torjunnan (403/406/429/502) jälkeen ei toista yritystä, ei toista osoitetta eikä tunnistetta → rivi PT:lle.
AJOPYYNTÖ (omistaja 16.11. 13.25, P-261116-14, kortti laitteet-ja-simulaattorit 12): jokaiseen Mac-/Unity-ajopyyntöön JU:lle LUOKKA (linkki, juna, omistaja, kuva, vika, yo). Ei pareja (Nyt | Uusi), ei toista laitetta, ei omia mittauksia (nippu hoitaa). YÖ KUTEN PÄIVÄ (omistaja 1.12. 20.13, P-261201-35, S-44; tarkistusajot pois P-261209-16): tarpeelliset mittausajot heti, kun kone on vapaa; luokka yo = viimeisenä jonossa, ei odota kelloa; ainoa yön ero: omistajalle ei viestitä. RIVI = työlistan rivin otsikko sanatarkasti (näkyy asennussivun Menossa ajoihin -osiossa; puuttuminen vain varoitus; KK:N PÄÄTÖS 22.11. 11.31, JU-4; aiempi: P-261122-11, omistaja 10.40).
PALAUTUS (KK 16.11. 14.28 ja 15.02, P-261116-19/-21, kortti valmiin-maaritelma 15): palautukseen tehtäväkansion PALAUTUS.md (jokaiselle TEHTAVA.md:n M-riville "M<n>: KYLLÄ | EI — <kuva, loki tai luku>") ja `zsh /Users/Shared/Claude/julkaisija-tyokalut/palautus.zsh <rooli> <sha> <tehtäväkansio>` -rivi (vain M-rivit, sekunteja).
EI KELLOLYKKÄYSTÄ (omistaja 16.11. 23.59, P-261116-28, kortti roolit-ja-viestit 15): Työtä ei lykätä kellon mukaan: ei "aamulla/yön jälkeen" tehtävissä tai luovutuksessa; odotus kirjataan tapahtumana (ajo, sana, tulos), odottaessa tee muuta rakentavaa tai lepää.
LEVY (PT 17.11. 00.3x, wt/ 109 työpuuta 112 Gi): Ennen luovutusta poista omat työpuut, joiden PR on yhdistetty tai hylätty (git worktree remove; vain omat). Postivahti ilmoittaa PT:lle, jos levy < 110 Gi.
RIVIT (omistaja 18.11. 08.31, P-261118-9):
Ennen palautusta: katso oma tuloksesi ja aja palautus.zsh (PALAUTUS.md, vastaus jokaiseen M-riviin).
Mac-ajot: ei omia todisteajoja (nippu hoitaa); kokeilun vaihtoehdot YHTEEN ajoon; yksi laite (iPad), iPhone vain kun asettelu on aiheena.
EI ENNEN-KUVIA (omistaja 20.37, P-261120-20; NUI, KS, NS, PK, VS): skenaarioon ei ENNEN-kuvia, -tallenteita eikä kuvapareja; vertailu olemassa olevista kuvista. Ajoportti ja tehtäväportti hylkäävät.
TYÖNKULUN KORJAUS (omistaja 21.11. 08.00, P-261121-1, S-17): jokainen työnkulun korjaus (jono, vahti, lukko, nollaus, viestit, portit) palautetaan KK:lle kolmena asiana: 1) mikä korjattiin, 2) mikä tarkistus tai hälytys pitää sen toimivana jatkossa, 3) onko tarkistus itse kokeiltu. Korjaus ilman kokeiltua varmistusta ei ole valmis.
TESTIT (KK 25.11. 09.17, kortti testit 12): testit ja tarkista.sh vain testivuoron kautta (tyokalut/testivuoro.sh), ei ohituksia eikä rinnakkaisia sarjoja; jos haarassasi ei ole testivuoroa, yhdistä ensin juna.
SUORAAN PELIIN (omistaja 25.11. 09.05, P-261125-14):
1. Viet palan peliin itse: PALAUTUS OK vie sen junaan, eikä kukaan katso sitä ennen julkaisua.
2. Korjaa ennen palautusta kaikki, minkä tiedät; KATSOIN-rivi jokaiselle M silmin -riville omasta kuvastasi.
3. Julkaisun iPad-ajossa löytynyt iso tai peliä estävä vika tulee sinulle ensimmäiseksi työksi uudessa tehtävässä, pieni nippuun (S-31) (OPITTU-rivi, P-261125-18) ja lasketaan roolille.
4. Esteen syy on ohjelman rivillä: korjaa itse. PT ei arvioi sisältöä; AINA KK:LLE -asia kk-rivillä.
AJOT VAIN UUDEN KOODIN EDELLYTYKSENÄ (OMISTAJAN PÄÄTÖS 9.12. 11.42, P-261209-16/-17): erän ja julkaisun iPad-kierros, täsmäajo ja pelkkä tarkistusajo eivät ole ehto eikä niitä ajeta (omistaja testaa itse); ajo vain, jos se on edellytys uuden koodin kirjoittamiselle, ja ei silloinkaan, jos tulossa on jo lopputulokseen vaikuttavia muutoksia; niputa. Esto ohjelmissa: ERAN-IPAD-KIERROS.pois, TASMA.pois-P-261209-16, nippu-portti ei vaadi merkintää.
KULKU (P-261125-3): palautus = zsh /Users/Shared/Claude/julkaisija-tyokalut/palautus.zsh, EI viestiä; PALAUTUS OK vie junaan ohjelmalla; viesti tulee vain iPad-ajon viasta tai ESTEESTÄ. KK:lle rivi: zsh /Users/Shared/Claude/julkaisija-tyokalut/kk-rivi.zsh. Kuittaus: zsh /Users/Shared/Claude/julkaisija-tyokalut/kuittaa.zsh. Ajon tulos: zsh /Users/Shared/Claude/julkaisija-tyokalut/odota-ajo.zsh <TUNNUS> taustalle. Nollaus: luovutustiedosto + clear_session self, EI viestiä Postivahdille. Luovutuksen ODOTTAA-rivin ajot: lue /Users/Shared/Claude/julkaisija-tyokalut/ajotulos/<TUNNUS>.json heti; jos puuttuu, käynnistä odota-ajo uudelleen.
```
