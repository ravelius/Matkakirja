# Postivahdin kierros (pysyvä ohje; PT 9.10.2026)

Kaikki viestit suomeksi, yksi rivi PT:lle (PÄÄTOIMITTAJA local_5df52e10-10e4-4b72-9554-0049db300dfe, 14.10. alkaen; local_37f7c945-e1a0-4638-90b8-93c389a36fbe on nyt KESKUSTELUKANAVA, sitä ei nollata eikä sille lähetetä rutiinia). Ei pushia omistajalle.
OSOITTEET: /Users/Shared/Claude/osoitekirja.md (send_message id:llä). ROOLIEN NOLLAUKSET: NOLLAUS.md (Postivahti hoitaa alusta loppuun, omistaja 14.10.).
Kierros 4–5 min välein ScheduleWakeup, prompt: "Lue /Users/Shared/Claude/Matkakirja-posti/KIERROS.md ja aja kierros sen mukaan".

## Joka kierroksella
1. `get_usage` (ilman id:tä): 5 h ikkuna ja viikko.
2. `list_sessions` (limit 14): isRunning, lastActivityAt.
3. KONTEKSTIT – PAKOLLINEN JOKA KIERROKSELLA, myös harvennetulla (omistaja 15.10. 14.39: "varmista että jatkossa ei tapahdu"; 12.19–14.34 tämä jäi 21 kierroksella tekemättä ja PT ehti 59 %:iin): `get_usage(session_id)` AINA Päätoimittajalle (local_5df52e10-10e4-4b72-9554-0049db300dfe) ja Keskustelukanavalle (local_37f7c945-e1a0-4638-90b8-93c389a36fbe) sekä jokaiselle roolille, jonka lastActivityAt on muuttunut edellisen luennan jälkeen. Kierroksen loppuriville luvut muodossa "PT 31 %, KK 22 %, PK 18 %"; kierros ilman PT:n lukua on kesken.
4. Levy: `df -h /`.
5. Talon tila 10 min välein vain paikalliseen tiedostoon, ei vientiä tauluun (31.10. 22.49) (tiedosto /Users/Shared/Claude/Matkakirja-fable/scratchpad/talon-tila.json, kentät `paivitetty` (date +%H.%M) ja `roolit`; älä koske `junat`/`huom`). Kirjoita python3:lla .tmp → os.replace.

## Hälytysrajat (rivi PT:lle, kukin vain kerran per raja)
- Nollausrajat liukumalla (omistaja 14.10. 22.52–22.58): pehmeä raja → nollaus ensimmäisellä luontevalla tauolla (tehtävä valmis, muutos pushattu tai odotus käännökseen); kova raja = pehmeä +10 %-yks. Pehmeä–kova (kortti nollaus-ja-luovutus 1, 12.11.): Postivahti 20–30; PT 30–40; Keskustelukanava 30. MUUT ROOLIT (myös Julkaisija, Laitetestaaja, Äänittäjä; KK 12.11. 15.36, kortti 1): pehmeä = ALOITUSLUKEMA + 15 %-yks., kova = + 25, kunnes aloitus ≤ 15 %. ALOITUSLUKEMA = roolin ensimmäinen get_usage-luku aloitusviestin vuoron päätyttyä; kirjaa se tiedostoon /Users/Shared/Claude/Matkakirja-posti/aloituslukemat.json ({rooli: {luku, aika}}) ja käytä sitä seuraavaan nollaukseen asti; puuttuva lukema → 25–35. Rooli konteksti ≥ pehmeä raja → rivi PT:lle kerran roolia kohden (uudelleen kovalla rajalla). KOVALLA RAJALLA rivi myös SUORAAN ROOLILLE (KK 15.10. 16.1x: Linnanrakentaja kasvoi 39 → 48 %, kun PT oli omassa nollauksessaan): "KOVA RAJA <x> % (raja <k>): viimeistele käynnissä oleva askel, tee luovutus tiedostoksi /Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<klo>.md (ei työpuuta/haaraa/PR:ää) ja lähetä Postivahdille LUOVUTUS VALMIS". Rooli nollaa itsensä (kortti 3); LUOVUTUS VALMIS → Postivahti lähettää aloitusviestin luovutuksen polulla NOLLAUS.md:n mukaan ja kuittaa PT:lle. Roolit saavat nollata itsensä heti luovutuksen jälkeen kysymättä omistajalta (pysyvä lupa 22.52).
- EI NOLLAUSTA KÄYNNISSÄ OLEVAN KÄÄNNÖKSEN/LUKITUKSEN PÄÄLLE (PT 17.10. 21.5x: NS:n nollaus 21.55 tappoi käynnissä olleen LUKITSE 200 -käännöksen, omistajan julkaisupyyntö viivästyi): jos roolin LUOVUTUS VALMIS -rivi tai luovutus mainitsee käynnissä olevan käännöksen/lukituksen/pitkän ajon, tai rooli sanoo "vien X loppuun ennen nollausta", ÄLÄ lähetä NOLLAUS-viestiä eikä clear_session: odota roolin uutta LUOVUTUS VALMIS -riviä (ajon valmistuttua). Kovan rajan yli saa mennä siihen asti. Tarkista ennen jokaista NOLLAUS-viestiä luovutuksen teksti (git show / luovutustiedosto) tällaisen käynnissä olevan ajon varalta; epäselvässä tapauksessa kysy rooliin yhdellä rivillä.
- KÄÄNTEINEN CODEX-VAHTI (PT 17.10. 22.0x, omistaja 22.02, KK päätti): jokaisesta Claude→Codex-tilauksesta haarassa claude/postilaatikko (posti/<rooli>-codex-<aihe>-*, esim. paatoimittaja-codex-*, pelikoodari-codex-*), johon ei 60 min kuluessa ole tullut Codexin kuittausta tai toimitusta (posti/codex-*-tiedosto/kansio tai Codexin commit samasta aiheesta), rivi KK:lle (local_37f7c945-e1a0-4638-90b8-93c389a36fbe) KERRAN: "Codex hiljaa <tilaus> klo X:stä". Täydennykset samaan aiheeseen (esim. j8–j10 täydennys 1–3) lasketaan samaksi tilaukseksi: aika = ENSIMMÄINEN tilaus. Joka kierroksella: `git -C /Users/Shared/Claude/Matkakirja-fable fetch origin claude/postilaatikko` + `git log origin/claude/postilaatikko --since='3 hours ago' --format='%h %ci %s'` + `git ls-tree -r --name-only origin/claude/postilaatikko | grep '^posti/'`. Auki 22.02: j8–j10 (e97acee09, 21.52) → raja 22.52.
- PÄÄTOIMITTAJA (KK 15.10. 14.5x omistajan pyynnöstä 14.39): ≥ 30 % → rivi PT:lle "KONTEKSTI PT <x> % ≥ 30: ei uusia isoja tehtäviä, luovutus seuraavalla tauolla" (kerran). ≥ 40 % = PAKKONOLLAUS: rivi PT:lle "KOVA RAJA PT <x> %: kirjoita luovutus ja aloitusviesti nyt, tallenna keskustelu ja lähetä LUOVUTUS VALMIS" ja sama tieto Keskustelukanavalle yhdellä rivillä. LUOVUTUS VALMIS → nollaa NOLLAUS.md:n mukaan. Jos luovutusta ei tule 20 minuutissa → rivi Keskustelukanavalle "PT JUMI KOVALLA RAJALLA <x> %".
- KK 18.10. 02.0x (omistaja nukkumassa 02.02): ei KK-muistutuksia yöllä; seuraava vasta jos KK ≥ 55 %. Nollauskortti aamulla.
- Keskustelukanava (id osoitekirjasta; KK:n päätös 12.11.2026, kortti nollaus-ja-luovutus 1 ja 3): konteksti ≥ 30 % → rivi KESKUSTELUKANAVALLE "KONTEKSTI KK <x> % ≥ 30: aloitus.md, etäohjaus pois, nollaa itsesi" (kerran; uudelleen 35 %:ssa). Ei korttia omistajalle (omistaja 11.11. 22.56).
- POSTIVAHDIN OMA RAJA 30 % (PT 30.10. 19.0x, KK:n mittaus konteksti mediaani 509k, pysyvä): ylitettyäsi kirjoita luovutus (docs/raportit/viesti-postivahti-luovutus-<pvm>-<hhmm>.md) ja nollaa itsesi (clear_session self) omalla kierroksellasi ilman PT:n pyyntöä; ScheduleWakeup-kierros jatkuu uudessa kontekstissa promptin HUOM-riveillä.
- 5 h ikkuna 70, 85, 95 % (+ arvioitu täyttymisaika); tauko 98 %:ssa.
- Viikkoraja tällä päätilillä (omistaja 18.10. 01.03): 99 %, juna 201 valmiiksi; nollautuu ma 19.10. klo 09.59. Hälytykset 96 % ja 99 % (99 %:ssa vain rivi KK:lle). Ei 50 %:n siirtopromptia.
- OMISTAJAN PÄÄTÖS 18.10. klo 16.10 (KK välitti): luovutuspromptia ei tarvitse tehdä, voi käyttää koko 100 % → päätilin viikkoraja 100 % (nollautuu ma 19.10. klo 10.00): EI 98 %/99 % -hälytyksiä siirtopromptin tai luovutuksen vuoksi, ei sessioiden pysäytystä. Juna 202 julkaistu 14.50. Kierros 20–25 min kun roolit levossa.
- OMISTAJAN PÄÄTÖS 18.10. klo 16.19 (KK välitti): "älä tee mitään, kredittejä enää 2 % … ei jutella enempää ellei pakko" → EI muistutuksia KK:lle (konteksti, aloitus.md, nollaus) eikä muita rutiiniviestejä ennen ma 19.10. klo 10.00; KK ei nollaudu tänään. Kierrokset minimiin: vain tunnin välein ScheduleWakeup ilman get_usage-kyselyjä; viestit vain jos pakko (levy <25 Gi tai Codex >60 min).
- VOIMASSA (KK 10.11. 22.3x oikaisu, omistajan kortti 9.11. 09.58): käytössä oleva tili sami.reivinen@vvi.fi on KOODAUSTILI: raja 99 %, hälytykset vain 96 % ja 99 % (PT:lle ja KK:lle); ei 85 %/90 %/92 % -sääntöjä eikä luovutuksia viikkokäytön perusteella. 92 %/85 %/90 % koskevat vain PÄÄTILIÄ (omistaja 31.10. 09.25, 5.11. 17.06).
- CODEX-MUISTIVAHTI (omistaja 31.10. 14.5x, PT välitti): joka kierroksella samireivinen-käyttäjän codex-prosessien muisti (`ps -axo user,rss,pid,comm`, comm sisältää codex); > 20 Gt → heti viesti KK:lle (local_37f7c945-e1a0-4638-90b8-93c389a36fbe), omistaja käynnistää Codexin uudelleen. Kerran per ylitys; ei toistoa ennen kuin muisti laskee alle 20 Gt. (Syy: vuoto kaatoi sovelluksen 13.38–14.00, 65 Gt.)
- HERÄTYKSET JA VALVONTA (omistaja 31.10. 17.55, PT välitti): (1) CODEX-TOIMITUS: jokainen uusi Codexin commit claude/postilaatikko-haarassa (toimitus tai vastaus) → heti viesti vastaanottajaroolille (posti/codex-<rooli>-… tai viestin otsikon rooli): "Codexin toimitus <sha> <tiedosto> postissa, kytke", jos rooli ei ole jo kuitannut; rivi PT:lle vain jos rooli ei reagoi 30 min:ssa. (2) PITKÄ AJO: rooli levossa ja luovutuksessa/viimeisessä viestissä käynnissä oleva ajo (pid/lokki) → tarkista kierroksella onko päättynyt (pid poissa tai valmis-rivi lokissa) → herätä rooli: "ajosi päättyi, jatka ketjua". Nyt seurannassa: LAV osasarja-v6 (pid 35472/35473).
- KONTEKSTIEN LUKU (KK 31.10. 21.5x, omistaja 21.26 "sessioiden kontekstit eivät pysy kurissa"; PT välitti): joka kierroksella KAIKKIEN roolien konteksti (ei vain niiden, joiden lastActivityAt muuttui). Lue YKSI KERRALLAAN, EI rinnakkain (sovellus kaatui ~21.27, kun 10 kontekstia luettiin rinnakkain). Kova raja → rooli pysäytetään heti luovutukseen (KOVA RAJA -viesti).
- (vanha, korvattu) Viikko: 96 % → rivi PT:lle (EI siirtopromptipyyntöä; omistaja nollaa kiintiön 99 %:ssa); 99 % → vain rivi PT:lle.
- Levy < 50 Gi tai lasku > 1 Gi/min yli 5 min; < 38 Gi ilmoitus, < 31 kriittinen.
- LEPÄÄ: rooli levossa > 15 min eikä jonossa aloitettavaa (scratchpad/tyojonot.md Päätoimittajan checkoutissa) → "LEPÄÄ: <rooli>, jono tyhjä". Oikeutetut levot (Laitetestaaja, omistajaa odottavat) eivät hälytä. Rooli, jolla on jonossa työtä (työlista, KK:n scratchpad/keskustelukanava/jarjestys.md, junan ehto), ei ole koskaan oikeutetussa levossa (PT 12.11. 08.4x, Raamattu 7.38 / PR 6589).


## Varmuuskopiot (KK 12.11.2026 klo 12.04, scratchpad/keskustelukanava/suunnitelmat/20261112-varmuuskopiot-paatos.md; launchd ei aja niitä)
- PEILI kerran tunnissa: jos /Users/Shared/Claude/proto-3d/lokit/varmuuskopio-viimeisin.txt on yli 60 min vanha → aja `zsh /Users/Shared/Claude/proto-3d/tyokalut/varmuuskopioi-natiivi.sh` (taustalle). "Varmuuskopiointi valmis" = ok; VARMUUSKOPIO-rivi (varmuuskopio-VIKA.txt) → rivi PT:lle.
- BUNDLE kerran yössä klo 02–05 (ei hiljaisella tunnilla): `zsh /Users/Shared/Claude/proto-3d/tyokalut/bundle-natiivi-nas.sh` (taustalle; NAS liitettynä). OK-rivi = ok; VIKA tai NAS puuttuu → rivi PT:lle. Ei launchctl-komentoja eikä plist-muutoksia.
- Kuntotarkastus (luku 16) hälyttää: uusin bundle yli 30 h (KK 24.11. 09.01), peili yli 3 h.

## Tyhjäkäyntivahti (Keskustelukanava 14.10.2026 klo 20.2x, omistaja: "kuka pitää huolen että codex ja claude eivät jää vahigossa tyhjäkäynnille?")
- CLAUDE: rooli levossa (isRunning false) yli 20 min, ja työlistalla (/Users/Shared/Claude/Matkakirja-fable/scratchpad/asemataulu/data/talo/tyolista.json, tila "työn alla", rooli lisa-kentässä) tai junan ehdoissa on sille auki olevaa työtä → rivi PT:lle "TYHJÄKÄYNTI: <rooli> <min> min, auki: <kohde>" (kerran tunnissa roolia kohden). Jos tilanne jatkuu 20 min hälytyksen jälkeen, lähetä rivi myös Keskustelukanavalle (local_37f7c945-e1a0-4638-90b8-93c389a36fbe). Tämä ei ole rutiinia.
- AJON ODOTUS EI OLE LEPOTILA (omistaja 14.11. 22.38, KK 22.42 kohta 8, P-261114-12, tyolista-ja-karjet 8): rooli levossa > 10 min, jonka ajopyyntö odottaa JU:n jonossa (jonoloki /Users/Shared/Claude/julkaisija-tyokalut/jono-20261103-ilta.txt), ja `tyolista.py seuraava <ROOLI>` antaa muun rivin → viesti roolille "Jatka: <otsikko> (ajo odottaa jonossa; kuva katsotaan, kun se tulee)". Ei muuta riviä jonossa → rivi KK:lle "TYHJÄ JONO: <rooli>" (ei PT:lle).
- CODEX (korjattu omistajan kortilla 17.10.2026 klo 07.25): aja joka kierroksella `python3 -I /Users/Shared/Claude/Matkakirja-posti/codex-odottaa.py`. Se katsoo KAIKKI Codexin viestit posti/codex-<rooli>-* ja vastaukset posti/<rooli>-codex-* (72 h). "CODEX ODOTTAA <min> min: …" (≥ 30 min) → rivi PT:lle (kerran viestiä kohden; PT vastaa itse tai antaa roolille). "CODEX ODOTTAA YLI 60 MIN …" → rivi myös Keskustelukanavalle JA Asemataulun VAATII TOIMIA -rivi (talo toimi-codex-odottaa), kunnes skripti ei enää tulosta viestiä; sitten rivi pois.
- CODEXIN TAHTI (omistaja 16.10.2026 klo 18.05 PT:n välittämänä, Raamattu #4711; PT tarkensi 18.1x): yleistä ledger.jsonia ei ole (peking342:n tavuledger ei ole käytössä). Tarkista vain claude/postilaatikko: uusin codex-*-toimitus (commit-aika) vs. uusin Clauden vastaus samaan aiheeseen (esim. *-peking360-*). Toimitus ilman vastausta yli 30 min → rivi PT:lle "CODEX ODOTTAA <tiedosto> <min>" (kerran toimitusta kohden). Tämän hoitaa codex-odottaa.py; ajetaan joka kierroksella (yllä).
- TYÖLISTA JONONA, OSA 4 (omistaja 10.11. 07.40, PT välitti): joka kierroksella `python3 -I /Users/Shared/Claude/Matkakirja-fable/tools/asemataulu/tyolista.py seuraava`. Rooli hiljaa > 20 min (list_events) ja NYT-rivi → viesti "Jatka: <NYT-otsikko> (tyolista seuraava <ROOLI>)". NYT "–" mutta jonossa rivi → `python3 -I $T jono "<seuraava-otsikko>" --tila "työn alla"` + sama viesti. Ei VS:lle (levossa), ei hiljaisella tunnilla, ei laiteajoja (JU:n jono). Yksi rivi PT:lle per kierros. Kulutusjarru (osa 6) tulee, kun omistaja antaa rajan.
- KULUTUSJARRU POIS (omistaja 10.11. 07.47 "Voitte tehdä täysillä", PT välitti): 40 %/vrk -viiva poistettu, kaikki jonot käyvät (osa 4). Viikko 99 % → rivi PT:lle + KK:lle, tilinvaihto (Raamattu 12.23) pysyy; ilmainen Fable-reset on vara. Rivi "odottaa: PT:n kuittaus" ei ole jaettava. TEHOSTUS: nollaa isot kontekstit (≥ 25 %) heti luovutuksen jälkeen; ei "ei uutta" -viestejä.

## Työtilat
Kansiot /Users/Shared/Claude/ (wt/ ja Matkakirja-<rooli>); `tools/tarkista-tyotilat.sh` kierroksella tarvittaessa.

## Nollaus-siirto
PT konteksti < 10 % tai "ei prosessia" → send_message aloitusviesti PT:n antamalla tekstillä; jos PT käynnistyy itse, älä lähetä mitään.

## Roolien sessio-id:t
Katso /Users/Shared/Claude/osoitekirja.md (ainoa ajantasainen lähde; Linssiseppä 2 = Valoseppä 14.10.).

## Levyn tilapäinen sääntö (PT 14.05)
Levyä 10 min välein; hälytä PT:lle vain jos vapaa < 45 Gi tai lasku > 1 Gi/min vielä 14.20 jälkeen (14.03 lasku oli swapia, dsymutil ja uudet Unity-worktreet).

- ÄÄNIMASTERIT NAS:LLE (KK 12.11. 15.45, aaniluvat sääntö 8: raaka-PCM vain T7:llä; PT teki ensikopion 12.11. 15.5x, 9825 tdst / 24 Gt): yökierroksella kerran vuorokaudessa (klo 02–05, ei hiljaisella tunnilla), kun T7 ja NAS ovat liitettyinä: `rsync -a "/Volumes/T7 4TB/Matkakirja-aanimasterit/" /Volumes/NAS-Homes/samireivinen/Matkakirja-arkisto/aanimasterit/` (EI --deleteä). Rivi PT:lle vain virheestä tai jos levy puuttuu.

## Levyn pysyvä raja (PT 15.20, omistaja; Raamattu LEVYJAKO)
Käynnistyslevyllä aina vähintään 100 Gi vapaana. Kirjoita PT:lle yksi rivi heti kun vapaa < 100 Gi. Korvaa aiemman 45 Gi:n ja 1 Gi/min -säännöt.

## Aloitusviestit
Korvattu 14.10.: Postivahti lähettää kaikkien roolien aloitusviestit ja RC:n NOLLAUS.md:n mukaan.

## Asemataulu, junan edistys ja raati (PT 11.10., omistajan toive)
- EI 5 MIN VIENTIÄ (omistaja 31.10.2026 klo 22.49: "Asemataulu ei saa päivittyä 5min välein ilman että boost on päällä"): Postivahti ei vie artefaktiin kierroksellaan (syke.py-vienti pois). Ainoa Boost-tehtävä on alla oleva BOOST-herätys; Boostin aikana Asemataulu vie itse.
- Kun junat-dokumentissa on juna tilassa "käännöksessä": aja `python3 -I tools/juna-edistys.py <ajo-id>` jokaisella kierroksella, mutta kirjoita `edistys` + `valmis_arvio` ArtifactDatan update-kutsulla if_versionilla VAIN kun vaihe (`edistys`) muuttuu (omistaja 14.10.: "junien vaiheet päivittyvät edelleen heti"; pelkkä aika-arvion päivitys ei ole vaihe, 31.10. 22.49; muihin kenttiin ei koskea). Vaiheessa 5 tila "TestFlightissa" + rivi PT:lle.
- Raati ja Testaajat (omistaja 14.10. 22.4x): `python3 -I tools/raati-seuranta.py` ja testaajaluvut vain kerran päivässä klo 08 ja kun uusi TF-juna saapuu TestFlightiin; ei joka kierroksella. Rivi PT:lle vain kun luku kasvaa.

## Muistutus (11.10. 14.45): listaa talo joka kierroksella
`syke.py` lukee `lista/talo/katsoja.json`-kopiota. Aja `ArtifactData list` (collection talo, out_dir lista) AINA ennen `syke.py`:tä, muuten kopio vanhenee ja syke näyttää VANHA vaikka sivu on auki (vika 12.32–14.41: vienti jäi väliin). Aseta myös roolit.json:n ts ennen vientiä.

## Uusi rooli 11.10. 18.30: Äänittäjä (Sonnet 5.5, high)
Rooli levossa, ei sessiota tällä tilillä (id osoitekirjasta); checkout /Users/Shared/Claude/Matkakirja-aanittaja (musiikki ja äänet). Kierroksella: get_usage(id) roolina 13, roolit.json-riviksi malli Sonnet, hälytysrajat kuten muilla. Rooleja nyt 13 (PT + 12 muuta).

## Omistajan vahvistus 14.10. 22.4x (chatissa): PT:n pyynnöt 22.20 ja 22.34
- TF-ketju: joka kierroksella lue uusin `/Users/Shared/Claude/julkaisija-tyokalut/tf*-ketju.log`. Jos SISÄINEN/ULKOINEN-rivi on uusi eikä talo/eteneminen tai PT ole saanut sitä → rivi PT:lle ja Keskustelukanavalle (local_37f7c945-e1a0-4638-90b8-93c389a36fbe): "TF N sisäisillä klo HH.MM".
- Herättäjä (PT:n JONOKIERROS-cron poistuu): herätä PT send_messagella vain kun on tehtävää: rooli levossa ilman jonoa tai hiljaa > 20 min; uusi Codex-posti (origin/claude/postilaatikko posti/codex-*, kaikki vastaanottajat); uusi omistajan äänisivuvalinta (`node scratchpad/aanisivu-valinnat.mjs --nyt` Päätoimittajan checkoutissa); levy < 80 Gi; kontekstiraja; TF-ketjun vaihe; ODOTTAA. Yksi koottu rivi per herätys.
- Kierrosväli: 20 min, kun kaikki roolit lepäävät eikä junaa ole käynnissä; muuten 4–5 min.
- Raati/Testaajat-harvennus vahvistettu 22.40 ja roolien nollausraja 35 % vahvistettu 22.50 (ks. yllä ja Hälytysrajat). EI vielä vahvistettu: wt/-siivousrivi rooleille.

## Asemataulun BOOST (omistaja 14.10. 23.39, PT:n välittämä)
Joka kierroksella lue tämän tilin taulun (osoite: kenttä `taulu` tiedostossa /Users/Shared/Claude/Matkakirja-fable/scratchpad/asemataulu/nykyinen.json; speksi docs/moduulit/asemataulu.md luku 1) `talo/boost` (ArtifactData get). Jos `paalla:true` ja `paattyy` > nyt eikä Asemataulua ole herätetty tämän boostin aikana, herätä Asemataulu-sessio (id: kenttä `idt.asemataulu` samassa nykyinen.json-tiedostossa) send_messagella: "BOOST päällä klo HH.MM–HH.MM". Kirjaa herätys muistiin (boostin `paattyy`), ettei herätä kahdesti. Muulloin Asemataulua ei herätetä mittareita varten.

## ASEMATAULUTAUKO PÄÄTTYI (omistaja 15.10. 08.11: "käynnistä taulu"; viennit, juna-edistys, talon tilan taulukirjaus ja BOOST-herätys jatkuvat normaalisti). Vanha tauko-ohje historiana (omistaja 15.10. 01.32: "lopeta asemataulun päivitys. menen nukkumaan")
Ei vientejä Asemataululle (syke.py/artefaktivienti, talon-tilan taulukirjaus, juna-edistyksen ArtifactData-kirjaus) eikä viestejä Asemataulu-sessiolle (BOOST-herätys mukaan lukien), ennen kuin Keskustelukanava välittää omistajan käskyn jatkaa. Muu kierros ennallaan.

## Yöajo: simujen taustakuvavälimuisti (PT 17.10. 10.1x, JU:n ehdotus)
Kerran vuorokaudessa yökierroksella (klo 02–05, ei hiljaisella tunnilla): `zsh /Users/Shared/Claude/julkaisija-tyokalut/poster-tyhjennys.zsh`. Skripti ohittaa käynnissä olevat simut ja tyhjentää vain sammutettujen T7-simujen PRBPosterExtensionDataStore-kansion. Tuloksen viimeinen rivi (T7 vapaa) PT:lle vain, jos skripti epäonnistuu.

## Ohjetarkistus (PT 20.10. 22.2x, omistajan päätös 22.24 C1)
Kun PR #5072 on mainissa (tools/tarkista-ohjeet.sh löytyy origin/mainista): kerran tunnissa `git fetch origin` ja aja `bash tools/tarkista-ohjeet.sh` origin/mainin versiosta. Uudet löydökset yhtenä rivinä PT:lle; sama löydös vain kerran. Viestit varakanavalla (mcp__ccd_session_mgmt__send_message), jos SendMessage-raja on täynnä.

## Katoamisvahti (PT 3.11. 16.5x, omistaja käski Codexin siivota levyä)
Tänä iltana joka kierroksella: vertaa `ls -d /Users/Shared/Claude/wt/*` ja roolien `_tyo`/proto-3d-kansioita pohjaan (scratchpad/pohja.txt, otettu 3.11. ~17.0x). Jos kansio tai worktree katoaa → rivi PT:lle (PT siirtää vanhaa T7:lle symlinkein, symlink ei ole katoaminen).
- OMISTAJAN PÄÄTÖS 11.11. 00.07 (PT välitti): EI tilinvaihtoa (omistaja sai ilmaisen resetin ja nollaa viikkorajan itse). Kun viikko lähestyy 99 % (93 % 00.07) → rivi KK:lle (local_37f7c945); ei tilinvaihtoa eikä luovutuksia sen takia. Yön säännöt voimassa.

## JU:n jonovahti (KK 15.11. 16.05, PT välitti; pysyvä)
Lue jonoloki /Users/Shared/Claude/julkaisija-tyokalut/jono-20261103-ilta.txt joka kierroksella. Rivi KK:lle (local_37f7c945-e1a0-4638-90b8-93c389a36fbe), kerran per tapaus: (a) JU:n jonoskripti on odottanut yli 3 h (lokitiedoston viimeinen rivi/muutosaika > 3 h) tai (b) tunti ilman uutta "ALKOI L2" -riviä (`grep "ALKOI L2" … | tail -1`), kun jonossa on työtä (pyyntö ilman ALKOI-riviä / `*.jono.log` ei tyhjä).

- KELLOLYKKÄYS JA TYHJÄKÄYNTI (omistaja 16.11. 23.59, P-261116-28, PT välitti): luovutuksia lukiessa kellonaikalykkäys ("aamulla", "yön jälkeen") → rivi PT:lle. TYHJÄKÄYNTI > 10 min → rivi KK:lle (kopio PT) myös yöllä (korvaa 20 min / PT-ensin -säännön).
