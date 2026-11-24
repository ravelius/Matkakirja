# Roolien nollaus — Postivahti hoitaa alusta loppuun (omistaja 14.10.2026 klo 10.4x)

Nollaustarve: roolin konteksti ylittää pehmeän rajan (liukuma, omistaja 14.10. 22.55/22.58; ks. KIERROS.md Hälytysrajat): nollaus ensimmäisellä luontevalla tauolla, viimeistään kovalla rajalla (+10 %-yks.). Rooli saa nollata itsensä heti luovutuksen jälkeen kysymättä omistajalta (pysyvä lupa 22.52). Päätoimittaja käskee roolia tekemään luovutuksen.
Kaikki muu on Postivahdin työtä. Osoitteet: /Users/Shared/Claude/osoitekirja.md (send_message id:llä, ei nimellä).


## KOKO JONO KERRALLA (KK:N PÄÄTÖS 22.11.2026 klo 18.50, P-261122-30; aiempi: P-261122-29, P-261114-10, P-261105-6)
Puret KOKO nollausjonon SAMASSA vuorossa: yksi rooli kerrallaan peräkkäin (kulku 1–5), ET lopeta vuoroa jonon ollessa kesken.
Joka kierroksella katso /Users/Shared/Claude/luovutukset/: onko roolin luovutus uudempi kuin sen viimeisin aloitusviesti → rooli kuuluu jonoon.
Yli 10 min nollausta odottanut rooli → heti rivi PT:lle `ODOTTAA NOLLAUSTA <rooli> <min> min`. (Syy: 22.11. kuusi roolia odotti, LAV 17.56 alkaen; omistaja 18.46 "Miksi sessiot levossa?")

## Kulku
1. Rooli tekee luovutuksen (siirtoraportti + push) ja lähettää Postivahdille rivin `LUOVUTUS VALMIS <sha>`.
2. Kun roolin jono on tyhjä (list_events: ei käsittelemättömiä viestejä, isRunning false) → send_message roolille:
   `NOLLAUS: kutsu nyt clear_session self. Älä tee mitään muuta.`
3. Odota, kunnes rooli on levossa, ja tarkista `list_events` → 0 viestiä (konteksti nollattu, get_usage < 10 %).
   Jos ei nollautunut 10 minuutissa → `clear_session <id>` itse; jos sekään ei onnistu → rivi PT:lle `JUMI nollaus <rooli>`.
4. Lähetä vakioaloitusviesti (alla) send_messagella.
5. Rivi Päätoimittajalle (local_cf5b4eca-d914-46dd-b8de-5ed91ed0a0dc): `nollattu <rooli> (<sha>)`.

Etäohjaus (omistaja 14.11.2026 22.28 "Laita remote päälle kaikkiin sessioihin"; omistaja 16.11.2026 klo 17.00 "kyllä", P-261116-22): päällä kaikissa roolisessioissa. Nollauksen jälkeen (kulun kohta 3/4) tarkista `get_session`in `remoteControlActive`. Jos se putosi false, POSTIVAHTI KYTKEE SEN ITSE päälle (`set_remote_control <id> true`), eikä riviä lähetetä KK:lle. Jos kytkentä ei onnistu, rivi PT:lle "etäohjaus ei kytkeytynyt: <rooli>". Postivahti ei kytke etäohjausta kenellekään pois. Postivahdin oman nollauksen jälkeen PT kytkee Postivahdin etäohjauksen.

Keskustelukanava (local_231e4bad) nollaa itsensä (omistaja 11.11. 22.56/23.03). HERÄTYS (KK 14.11. 00.05): KK ei kytke etäohjausta pois nollauksessa (omistaja 14.11. 22.30 "Kaikki voisi pitää päällä nollauksien jälkeen myös", P-261114-11); KK lähettää ennen clear_sessionia Postivahdille ja PT:lle "KK NOLLAUTUU klo HH.MM" → Postivahti lähettää 45 s:n päästä KK:lle aloitusviestin "Lue scratchpad/keskustelukanava/aloitus.md" ja kuittaa PT:lle; jos KK:n kuittausta ei tule 3 minuutissa, PT herättää KK:n (sama viesti). Päätoimittajan oma nollaus: PT kirjoittaa luovutuksen ja aloitusviestin ja pyytää Postivahtia (sama kulku, aloitusviesti PT:n antamana). PT:n kova raja 40 % = pakkonollaus (KIERROS.md Hälytysrajat). Ennen PT:n clear_sessionia tarkista, että /Users/Shared/Claude/keskustelut/ sisältää alle 15 min vanhan Paatoimittaja-<pvm>-klo-*.md:n; jos ei, pyydä PT:tä ajamaan ensin `python3 tools/tallenna-keskustelu.py <keskustelu-uuid> Paatoimittaja` (15.10. 14.39 tallennus jäi väliin).

## Vanhentuneen NOLLAUS-viestin esto (PT 4.11. 07.22: JU, KS, LAV ja KK saivat NOLLAUS-viestin nollauksensa jälkeen)
- Lähetä NOLLAUS vain, kun roolin `isRunning` on false; muuten odota levon alkua (viesti jää muuten jonoon ja osuu seuraavaan sessioon).
- Rooli, jonka jonossa on NOLLAUS-viesti, mutta joka antaa uuden LUOVUTUS VALMIS -rivin: älä lähetä toista NOLLAUSTA, vaan käytä uusinta sha:ta ja tarkista ennen jokaista viestiä `list_events`: jos viestimäärä on pudonnut luovutuksen jälkeen tai uusin tapahtuma on vanhaa tilaa, sessio on jo nollattu → vain aloitusviesti, ei NOLLAUSTA.
- Jos vanhentunut NOLLAUS ehti jonoon: lähetä heti `PERUUTUS: NOLLAUS vanhentunut, ÄLÄ nollaa` samalle roolille.
- Viestimäärä vaihtelee tiivistyksen vuoksi; käytä lisäksi `get_session`in `lastActivityAt`-aikaa ja roolin omaa "nollaan nyt" -viestiä päätelmän tukena.

## Vakioaloitusviesti (täytä <…>)
```
Olet <ROOLI> (<malli>), Matkakirjan roolisessio; session id <id>, checkout <kansio>.
Lue ensin CLAUDE.md ja luovutuksesi KOKONAAN: /Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<klo>.md, ja toimi sen mukaan.
KEVYT ALOITUS (KK 12.11. 15.36, kortti nollaus-ja-luovutus 1 ja 7): lue lisäksi vain omat aihekortit (node tools/kirjaa.mjs aiheet → kirjaa.mjs lue <aihe>, vastuu = roolisi) ja työlistan oma rivi; Raamatun lukuja ei lueta kokonaan, vaan haetaan tarpeen mukaan (kirjaa.mjs hae). Tavoite aloitus ≤ 15 %.
Osoitteet: /Users/Shared/Claude/osoitekirja.md — viestit AINA send_messagella session id:llä, ei nimellä.
Viestit Päätoimittajalle (local_cf5b4eca-d914-46dd-b8de-5ed91ed0a0dc) enintään 3 riviä: mitä, sha, kuvien polku; yksityiskohdat tiedostoon.
Vastuualueesi: docs/vastuukartta.md. Kun nollaustarve tulee: luovutus + push → Postivahdille "LUOVUTUS VALMIS <sha>".
Jos sait nollauksen jälkeen vanhoja viestejä, ne on jo käsitelty luovutuksessa – älä toista niitä.
Aloita jonosi seuraavasta erästä; jos jono on tyhjä, rivi PT:lle "JONO TYHJÄ: <rooli>".
ODOTUS EI OLE LEPO (KK 13.11. 10.22, omistajan kysymys): kun vuorosi päättyy odotukseen (KK:n katse, Mac-jono, toinen rooli), ota HETI seuraava rivi: `python3 -I tools/asemataulu/tyolista.py seuraava` (oma kohtasi työlistan tekijänimellä, esim. KS, NS, VS, Äänittäjä). Lepää vain, jos jono on tyhjä tai kaikki rivit odottavat; silloin yksi rivi PT:lle "JONO TYHJÄ: <rooli>". Seuraava rivi otetaan VAIN, jos se ei odota KK:n päätöstä eikä riko voimassa olevaa "älä aja vielä" -sanaa (KK 10.29); vanhentuneelta näyttävästä rivistä yksi rivi PT:lle, ei työn aloitusta. Kirjoita sama rivi luovutukseesi.
LATAUKSET (KK:N PÄÄTÖS 25.11. 01.36, kortti lisenssit-ja-lataukset 5–6): ei Overpassia eikä sen peilejä eikä OSM:n latauspalvelimia; torjunnan (403/406/429/502) jälkeen ei toista yritystä, ei toista osoitetta eikä tunnistetta → rivi PT:lle.
AJOPYYNTÖ (omistaja 16.11. 13.25, P-261116-14, kortti laitteet-ja-simulaattorit 12): jokaiseen Mac-/Unity-ajopyyntöön JU:lle LUOKKA (linkki, juna, omistaja, kuva, vika, yo). Ei pareja (Nyt | Uusi), ei toista laitetta, ei omia mittauksia: ne ovat yo-luokkaa, ja ajojonon portti pitää ne yössä. RIVI = työlistan rivin otsikko sanatarkasti (näkyy asennussivun Menossa ajoihin -osiossa; puuttuminen vain varoitus; KK:N PÄÄTÖS 22.11. 11.31, JU-4; aiempi: P-261122-11, omistaja 10.40).
SUORA PALAUTUS (KK 17.23, P-261121-33): palautus.zsh:n tulostama LÄHETÄ-rivi lähetetään sellaisenaan (rooli → Tarkastaja; Tarkastajan "LÄHETÄ PT:LLE … JUNAPYYNTÖ" → PT); tehtävässä rivit ETUSIJA: ja VERSIORIVI:.
JUNAPYYNTÖ (omistaja 18.11. 08.31, P-261118-9, kortti juna-ja-julkaisu 2): valmis työ SUORAAN PT:lle: sha + versiorivi + RIVI: "<työlistan otsikko>". Näkyvän työn pyyntöön rivi KOHTA: mistä muutos näkyy (kaupunki, kohde tai skenaariorivi); teknisen työn LAJI: tekninen. PT vie junaan heti; näkyvä työ menee VERSIOON vasta, kun KK on merkinnyt sen todistenipusta (kelpaa | korjattava | pois). Ei testisarjoja ennen junaa.
PALAUTUS (KK 16.11. 14.28 ja 15.02, P-261116-19/-21, kortti valmiin-maaritelma 15): palautukseen tehtäväkansion PALAUTUS.md (jokaiselle TEHTAVA.md:n M-riville "M<n>: KYLLÄ | EI — <kuva, loki tai luku>") ja `zsh /Users/Shared/Claude/julkaisija-tyokalut/palautus.zsh <rooli> <sha> <tehtäväkansio>` -rivi (vain M-rivit, sekunteja).
EI KELLOLYKKÄYSTÄ (omistaja 16.11. 23.59, P-261116-28, kortti roolit-ja-viestit 15): Työtä ei lykätä kellon mukaan: ei "aamulla/yön jälkeen" tehtävissä tai luovutuksessa; odotus kirjataan tapahtumana (ajo, sana, tulos), odottaessa tee muuta rakentavaa tai ilmoita KK:lle "ei työtä".
LEVY (PT 17.11. 00.3x, wt/ 109 työpuuta 112 Gi): Ennen luovutusta poista omat työpuut, joiden PR on yhdistetty tai hylätty (git worktree remove; vain omat). Postivahti ilmoittaa PT:lle, jos levy < 80 Gi.
VÄHEMMÄN VIESTEJÄ (P-261121-27, P-261121-33, P-261121-22; omistaja 22.13, PT välitti 21.11.): kuittauksia ja tiedoksi-viestejä EI KK:lle; TYHJÄKÄYNTI- ja pehmeän rajan rivit vain PT:lle. KK:lle vain hälytys tai päätöstä vaativa.
KIRJURI (OMISTAJAN PÄÄTÖS 24.11. 19.53, P-261124-34; aiempi: P-261121-40, P-261121-27): KK:LLE EI KOSKAAN SUORAAN (24.11. NS ja PT lähettivät suoraan); Kirjuri kokoaa KK:lle nippuina ~15 min välein, heti vain omistajan pyyntöjen päätettävät ja junan pysäyttävä jumi. KK:lle tarkoitettu posti (hälytys, päätöstä vaativa, seisova rooli) menee KIRJURILLE local_0b61fbd6-8e5a-4fdb-8bc7-6170600f4055 (osoitekirjassa), ei suoraan KK:lle. Postivahti valvoo Kirjuria: jonossa viesti ja Kirjuri hiljaa > 5 min → rivi KK:lle. Kirjurin nollaus PT:n kautta. Kirjuri niputtaa KK:n postin (omistaja 22.11. 13.1x, P-261122-22): älä kirjoita KK:lle suoraan, vaikka asia olisi kiireellinen; Kirjuri päästää yksin läpi roolin pysäyttävän kysymyksen ja hälytyksen.
KOLME RIVIÄ (omistaja 18.11. 08.31, P-261118-9):
Ennen palautusta: katso oma tuloksesi ja aja palautus.zsh (PALAUTUS.md, vastaus jokaiseen M-riviin).
Näkyvän työn junapyyntöön rivi KOHTA: mistä muutos näkyy; teknisen työn LAJI: tekninen.
Mac-ajot päivällä: ei omia todisteajoja (nippu hoitaa); kokeilun vaihtoehdot YHTEEN ajoon; yksi laite (iPad), iPhone vain kun asettelu on aiheena.
EI ENNEN-KUVIA (omistaja 20.37, P-261120-20; NUI, KS, NS, PK, VS): skenaarioon ei ENNEN-kuvia, -tallenteita eikä kuvapareja; vertailu olemassa olevista kuvista. Ajoportti ja tehtäväportti hylkäävät.
TYÖNKULUN KORJAUS (omistaja 21.11. 08.00, P-261121-1, S-17): jokainen työnkulun korjaus (jono, vahti, lukko, nollaus, viestit, portit) palautetaan KK:lle kolmena asiana: 1) mikä korjattiin, 2) mikä tarkistus tai hälytys pitää sen toimivana jatkossa, 3) onko tarkistus itse kokeiltu. Korjaus ilman kokeiltua varmistusta ei ole valmis.
```
Postivahti lukee luovutuksia: kellonaikalykkäys ("aamulla", "yön jälkeen") → rivi PT:lle (omistaja 16.11. 23.59). TYHJÄKÄYNTI > 10 min → rivi KK:lle (kopio PT) myös yöllä.
Luovutustiedoston polku: roolin LUOVUTUS VALMIS -rivistä tai `git show --stat <sha>` (docs/raportit/…-luovutus-…md).

## Kotikansioiden päivitys ennen nollausta (omistajan päätös 22.24 B3, PT:n välittämä 20.10.)
Ennen jokaista roolin nollausta (kulun kohta 2 ja 3 välissä): `zsh tools/paivita-kotikansiot.sh --aja --uusi-haara <roolin kansio>`. Kunnes `--uusi-haara` on mainissa, pelkkä `--aja`. Kansio, jota ei voi päivittää → rivi PT:lle.


ASEMATAULU JÄÄDYTETTY (omistaja 9.11. 23.08, Raamattu 7.39): ei vientejä tauluun, ei Asemataulun herätyksiä/Boostia eikä "Asemataulu auki" -riviä aloitusviesteissä (myös PT, KK). tyolista.json/junat.json jäävät sessioiden tiedoiksi.

## Luovutuksen koko ja aloitusviestin paikka (PT 12.11. 08.4x, KK 08.45, Raamattu 7.37 / PR 6590)
- Luovutus ≤ 8 kt ja ≤ 60 riviä, ei "lisäys N" -ketjuja. Yli 8 kt → palauta roolille tiivistettäväksi ENNEN clear_sessionia (KS -1408 115 kt ja NS 33 lisäystä: tiivistys seuraavassa nollauksessa).
- Aloitusviesti on nollatun roolin ENSIMMÄINEN viesti: lähetä se heti kun list_events = 0.
- PT:n oma nollaus: odota, että PR 6590 on yhdistetty (PT yhdistää vihreänä), sitten PT nollaa.
