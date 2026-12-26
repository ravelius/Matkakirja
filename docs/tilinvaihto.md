# Tilinvaihto – käytännön ohje (Päätoimittaja 14.10.2026; kylmäkäynnistystestin korjaus)

**Tili vaihtui: olet PÄÄTOIMITTAJA; lue /Users/Shared/Claude/luovutukset/siirtoprompti.md kokonaan ja toimi sen mukaan.**
(Omistajan viesti uuteen sessioon on aina kaksi sanaa "Tili vaihtui."; S-39, P-261201-17, P-261201-18.)

Kenelle: Päätoimittaja (PT), joka aloittaa omistajan uudella Claude-tilillä samalla Mac Studiolla. Raamatun luku 12,
TILINVAIHDON TARKISTUSLISTA viittaa tänne; tämä on se lista järjestyksessä. Tilinvaihto ei vaikuta Macin käyttäjän asioihin
(avaimet, LaunchAgentit, checkoutit, hookien tiedostot, GitHub), vaan Claude-tilin asioihin (sessiot, cronit, artefaktit, sallinnat).

Lyhenteet: S = /Users/Shared/Claude, F = S/Matkakirja-fable/scratchpad. "Vain Mac" = ei gitissä; peili tools/tyotavat/ (LUEMINUT.md).

## 0.0 Käynnistys ilman PT:tä ja KK:ta (kylmäkäynnistystesti 2, 14.10.2026)
- Ensimmäinen sessio, jonka omistaja avaa uudella tilillä kansiossa S/Matkakirja-fable, ON PÄÄTOIMITTAJA: nimeä se heti
  "PÄÄTOIMITTAJA (Opus, medium)" (set_session_title, set_session_effort medium) ja lue tämä tiedosto loppuun ennen muuta työtä.
- Niin kauan kuin Keskustelukanavaa ja Asemataulua ei ole, omistajan toimet annetaan POIKKEUKSENA suoraan tähän chattiin
  (sama muoto: "## ⚠️ TOIMI TARVITAAN", lihavoitu ohje, kopioitava rivi). Kun KK ja Asemataulu ovat pystyssä (kohdat 2 ja 4),
  palataan tavalliseen: kortit KK:ssa ja VAATII TOIMIA (Asemataulun toimi-<rooli>).
- Sallinnat ja hookit yhdellä omistajan rivillä (tiedosto, ei käsin kirjoitettua lohkoa):
  `bash /Users/Shared/Claude/Matkakirja-fable/tools/tyotavat/palauta-sallinnat.sh`
  (jos tiedostoa ei vielä ole PT:n checkoutissa: `git -C /Users/Shared/Claude/Matkakirja-fable fetch origin main` ja
  `git -C /Users/Shared/Claude/Matkakirja-fable checkout origin/main -- tools/tyotavat/`).
- Chrome kirjautuu uudelle tilille (claude.ai, omistaja): artefaktit ovat oletuksena yksityisiä, joten Asemataulu ei aukea
  läppärin Chromessa vanhalla kirjautumisella (avauskomento kohdassa 4).

## 0. Tili ensin (ennen yhtään roolisessiota)
1. Komentorivin (`claude auth`) kirjautumista EI tarkisteta eikä pyydetä omistajalta (omistaja 26.10.2026 klo 16.41: "ei ole
   tarpeellista"); mikään työkalu ei käytä komentorivin tiliä. Tili tunnistetaan sovelluksesta (ympäristön CLAUDE_CODE_ORGANIZATION_UUID).
2. OMISTAJAN TOIMET (yksi "## ⚠️ TOIMI TARVITAAN" -viesti, kaikki kerralla; ennen KK:n luontia suoraan PT:n chattiin, kohta 0.0):
   - Chrome kirjautuu claude.ai:hin uudella tilillä (Asemataulun avaus);
   - puhelimen Claude-sovellus kirjautuu uudelle tilille (muuten Remote Control -ilmoitukset eivät tule);
   - claude.ai → Code → ympäristö Default: Network access = Full ja GitHub-yhteys (muuten Wikimedia/WebFetch 403, pilvi ei näe repoa);
   - tilin lisäosat: web-artifacts-builder, Unity, unity-perf (Raamattu, UUSI TILI TARKISTAA);
   - tilaustaso (Max, Opus 1M) ja push-ilmoitukset pois tilin asetuksista (EI PUSH-ILMOITUKSIA 14.10.);
   - jos sallinnat puuttuvat (kohta 6): `bash /Users/Shared/Claude/Matkakirja-fable/tools/tyotavat/palauta-sallinnat.sh`.
2b. LIITTIMET PÄÄTILILLÄ (omistaja 26.12.2026 klo 10.3x, P-261226-12: "Kytke kaikki pois ja laita takaisin tilin vaihdon alkaessa";
   klo 10.41, P-261226-13: "Tuon voisi tehdä aina tällä tilillä." → pysyvä käytäntö päätilillä f04011ee). Lista ja id:t:
   /Users/Shared/Claude/luovutukset/liittimet-pois-20261226.md (15 kpl). Työkalu mcp__ccd_connectors__set_session_connector_enabled (koko tilin kytkin, id:llä).
   - Vaihto PÄÄTILILTÄ pois: vaihdon ALKAESSA PT tai KK kytkee jokaisen listan liittimen päälle (enabled true).
   - Vaihto PÄÄTILILLE: käyttöönotossa (ennen roolisessioita) PT tai KK kytkee jokaisen listan liittimen pois (enabled false). Säästö ~18–19 k/aloitus.
3. Kirjaa tili: raja 98 % joka tilillä, päätili 80 % (omistaja 25.12.2026, P-261225-17; aiemmin 85 %, S-40, P-261201-19; tilitaulukko siirtoprompti.md). Kirjaus lokiin
   (`node tools/raamattu-kirjaa.mjs "TILINVAIHTO …"`) ja F/asemataulu/osoitteet.md:n taulukkoon; Postivahdille, kun se on luotu.
4. NOLLAUSAJAT [KK 13.12.2026 22.40]: kirjaa joka tilinvaihdossa kohdetilin viikkokiintiön nollausaika (get_usage) tähän listaan ja siirtoprompti.md:n A-osaan.
   - päätili (f04011ee): ma klo 09.00; raja 80 % (P-261225-17); luku mittaamatta 25.12., seuraava käyttöön (P-261225-14).
   - reivinen-tili (ddaee6a2): ma klo 03.00 (seuraava 28.12.2026; kirjattu 21.12. 09.3x, 0 %; luku mittaamatta 25.12.).
   - me-tili (3b47af34): ma klo 17.00 (seuraava 28.12.2026; KK mittasi 25.12. klo 11.26: 87 %; PT local_42a8adcc).
   - vvi-tili (b408744a): pe klo 07.00 (nollautui 25.12.2026, seuraava 1.1.2027; luku mittaamatta).
   - klik-tili (70b052cc): LOPETETTU (omistaja 25.12.2026, P-261225-17): ei kierrossa.
   - Osoitteet vain osoitekirjassa (/Users/Shared/Claude/osoitekirja.md, P-261224-25). Käyttösuunnitelma: scratchpad/keskustelukanava/suunnitelmat/20261225-tilien-kaytto.md. Joulutarjous: kaksinkertainen käyttö 3.1.2027 asti, kertanollaukset umpeutuivat 25.12. klo 9.59.

## 0.5 Ajastukset ensin (omistaja 7.11.2026 klo 17.48; omistaja 23.11.2026 klo 17.21, KK:N PÄÄTÖS 17.21, P-261123-62)
Ennen roolisessioita uudella tilillä: `mcp__scheduled-tasks__list_scheduled_tasks`. Kaikki KOLME ajastusta tarkistetaan ja puuttuva
luodaan heti (`create_scheduled_task`, kehote sanatarkasti tiedostosta):
| tehtävä | cron | kehote |
|---|---|---|
| `matkakirja-simu-yosiivous` (tunnus voi olla -2, -3 …) | `0 4 * * *` | `tools/levy/simu-yosiivous-ajastus.md` |
| `matkakirja-kuntotarkastus` | `30 6 * * *` | `tools/kunto/ajastukset/matkakirja-kuntotarkastus.md` |
| `matkakirja-asennussivun-kunto` | `4 9,12,15,18,21 * * *` | `tools/kunto/ajastukset/matkakirja-asennussivun-kunto.md` |
Ilman yösiivousta iPad- ja poster-välimuisti jäävät tyhjentämättä (lokit puuttuivat 4.–6.11.); ilman kahta muuta talon kunto ja
asennussivu jäävät tarkistamatta ja ajojen hälytykset KK:lle pois. Kehotteen muutos: PT päivittää sekä ajastuksen että tämän tiedoston.
Kohdan 5 kielto koskee cron-silmukoiden korvaamista, ei näitä ajastuksia.

## 0.6 Uusi tili jatkaa TÄYTTÄ KÄYTTÖÄ 25.12.2026 loppuun (omistaja 24.12.2026 klo 13.04, P-261224-34, ja klo 12.56, P-261224-33; omistaja Johtajan ikkunassa 24.12. noin klo 13.27: "laita nämä ohjeet lisäsessioiden käytöstä myös tilinvaihtoon jotta seuraava tili osaa jatkaa täyttä käyttöä sekä katsoa että ajot on optimoitu niin että koneesta ei tule jarrua")
Omistaja 13.04: "Tarkoitus tehdä maksimi määrä töitä … pitää käyttää huomiseen iltaan mennessä" (kortti "Sääntö pois kokonaan": entinen 0.6, P-261221-6 "tavallinen päiväjärjestys, ei ylimääräisiä sessioita", on POISTETTU).
- LISÄSESSIOT JATKAVAT uudella tilillä: KS-2, KS3, NS2, Nähtävyysrakentaja, lukijat sekä Johtajan käynnistämät pala-, nähtävyys- ja kirjurisessiot luodaan uudelleen samassa vuorossa kuin pääroolit, samoihin kansioihin ja työpuihin (/Users/Shared/Claude/wt/…), ja ne jatkavat omista luovutuksistaan. Rivejä ja kansioita EI palauteta päärooleille.
- TEHOT [OMISTAJA 25.12. klo 11.36, P-261225-19; korvaa "tekijät xhigh"]: Opus-sessiot enintään high, medium-sessiot ennallaan, Johtaja medium [P-261225-21]. LISÄSESSIOT [P-261225-18]: ei uusia eriä, kukin suljetaan palautuksen jälkeen; uudella tilillä lisäsessio luodaan vain keskeneräiselle erälle. Muiden kaupunkien rakennustyöt seis nykyisen erän jälkeen. Hillitty kokoonpano voimassa heti 25.12. klo 11.49 alkaen [P-261225-21]. Kulutusvahti raportoi yhä, sitä ei sammuteta.
- Töiden loputtua varatyö: Amsterdam, Wien, Rooma, Lontoo (P-261224-31).
- KONE EI SAA OLLA JARRU (omistaja 12.56: "Maksimi käyttö mutta optimointi jotta koneesta ei tule jarru"): raskaat ajot (käännös, testisarjat, koko Pariisi, kuva-ajot, leivonta, vienti) VAIN Julkaisijan yhteisestä ajojonosta, ei yhtään ajoa sen ohi. Raja 3 rinnan; 2, jos `top -l 2`:n idle on alle 15 % 10 minuutin ajan; 4, jos idle on yli 40 % ja jono odottaa. Kaatuminen kolmannen rinnalla → 2 heti. Tämä väistää kohdan 2 luvun "kaksi rinnan" 25.12. loppuun.
- ILLAN 24.12. TARKENNUKSET (Johtaja 22.2x; omistaja klo 22.20, P-261224-58: "En tarvitse itse konetta ollenkaan"): konetta ei varata omistajan omaan käyttöön, raja määräytyy vain töiden läpimenosta. Portaat Julkaisijan jonossa (22.07): porras ylös (2 → 3, 3 → 4) vasta, kun idle on yli 40 %; alas, kun alle 15 % 10 min. Levy: alle 50 Gi:llä yksi kylmä käännöspuu kerrallaan, ensikäännös ilman valmista paikkaa odottaa alle 45 Gi:llä, lattia 40 Gi. Uuden pelin jonon tila: `python3 -I /Users/Shared/Claude/julkaisija-tyokalut/kaannosvuoro.py tila` (ajojono.py on vanhan laitejonon). Ei laajoja kuvasarjoja ennen palautusta (P-261224-49), jonon kuva-ajot enintään 4 kuvaa.
- MUUT ILLAN PYSYVÄT (Johtajan tilarivit 24.12. klo 20–22, K/tila-nyt.md): Päätoimittaja päättää itse mallintajan kohteen Commons-haun (enintään 7 kuvaa/kohde, yksi hakija, 429 → seis, lisenssi rajapinnasta); asennussivun Nyt ja seuraavaksi: roolin käsin kirjoitettu rivi vanhenee 3 h:ssa, mallintajien ja isojen töiden rivit päivitetään joka koosteessa; neljän kaupungin maan korkeus korjataan ennen kuin niiden nähtävyydet viedään peliin.
- PT:N LISÄYKSET 24.12. klo 22.3x: (1) PORTTI: tekijä ajaa itse vain käännöksen ja tarvitsemansa yksittäisen testin, koko sarja vain portissa (Johtaja 18.03). Ajo, joka päättyy koodiin 75 ja lokiriviin "LEVYPORTTI: VIRHE", pysähtyi levytilaan tai toisen puun ensikäännökseen, ei koodin vikaan: sama ajo uudelleen jonoon. (2) MITTARIT: poiston hyöty mitataan ohjelmalla /Users/Shared/Claude/_levy/yksityinen.py, ei du:lla (du laskee APFS-kloonit täysinä); jono kaannosvuoro.py tila; tilanne julkaisija-tyokalut/pt-tilanne.zsh. (3) MALLINTAJIEN KOHTEET: järjestys on tiedoston scratchpad/keskustelukanava/suunnitelmat/20261224-uudet-kohteet-jaljella.md viimeisellä rivillä "PT:N VALINTA, PARIISI", tekijät PT:n uusimmassa luovutuksessa; oma palautettu kohde aina ennen uutta. (4) Nähtävyysmalli viedään peliin vasta täyden rakotarkistuksen ja TARKASTAJAN KELPAA-tuomion jälkeen; rakotarkistuksia yksi kerrallaan per sessio.
- TARKISTA ENSIMMÄISESSÄ KATSAUKSESSA uudella tilillä ja sen jälkeen joka katsauksessa: (1) idle-luku ja ajojonon pituus, raja säädetään yllä olevan mukaan; (2) kukaan ei aja jonon ohi; (3) jonossa odottava sessio tekee sillä välin muuta (koodin luku, apulaiset, seuraava erä), ei odota tyhjänä; (4) samaa käännöstä ei ajeta kahdesti: liittyvät muutokset yhteen erään (kohta 95, P-261221-21).
- VOIMASSA 25.12.2026 loppuun. 26.12. Johtaja medium ja sessioiden määrä alas: luvut KYSYTÄÄN omistajalta silloin (P-261224-26); tämä kohta kirjoitetaan sen vastauksen mukaan uusiksi.

## 0.7 Ajot ja mittaukset säästäen (OMISTAJAN PÄÄTÖS 26.12.2026 klo 23.19, P-261226-30: "kirjaa tuo käytäntö ylös jotta säilyy tilinvaihdossa")
1. Saman kysymyksen mittaukset yhteen käännökseen (epäillyt käynnistysargumentteina) ja yhteen iPad-istuntoon; puolituksen käännökset yhtenä eränä.
2. --skip-build-testit lyhyinä 3. paikalle; lähdesäännöt ohi raskaan jonon; raskaita ajoja enintään 2. Tarkennus (OMISTAJAN PÄÄTÖS 26.12.2026 klo 23.22): "siis tämä: Hyväksyin korjauksen: nämä lyhyet ajot pääsevät omalle kolmannelle paikalleen, ja raskaita ajoja on edelleen enintään kaksi rinnan." Toteutus: julkaisija-tyokalut/kaannosvuoro.py.
3. Pilviajot vain omistajan valinnalla.
4. Codexin paikka (OMISTAJAN PÄÄTÖS 26.12.2026 klo 23.32, P-261226-31: "codexille pitää varata toinen raskas käännöspaikka jos sillä on jonossa asioita"): kahdesta raskaasta paikasta toinen on Codexin aina, kun Codexilla on ajoja jonossa; muuten molemmat talon. Katto 2 ja lyhyiden 3. paikka ennallaan.
Sama JU:n ajojono-ohjeessa (uusi JU ei pura). Kortti juna-ja-julkaisu 13.

## 1. Kaikki sessiot nollataan heti aluksi (omistaja 30.10.2026 klo 19.22; Raamattu 7.37)
SIIRTOPROMPTI (omistaja 3.11.2026 klo 16.31, pysyvä): "kirjautumisohjeita ei tarvitse, riittää pelkkä siirtoprompti. tärkeää että seuraava tili tyhjentää clear komennolla sessiot ja käyttää niitä samoja mikäli mahdollista tai jos luo uudet niin sitten arkistoi ne vanhat automaattisesti. puhdista itse alussa aina päätoimittajan mille välitän siirtopromptin" – omistajalle ei anneta kirjautumisohjeita; PT tyhjentää itsensä KK:n pyynnöstä ennen siirtopromptin antamista (sovellus ei salli KK:n tyhjentää PT:tä: clear_session vain oma tai itse käynnistetty; PT: RC pois → clear_session self, KK tarkistaa list_events = 0; KK 3.11.), ja uuden tilin PT tyhjentää ensin kaikki sessiot ja käyttää samoja id:itä, tai luo uudet ja arkistoi vanhat kysymättä. TOTEUTUS (PT 3.11.2026 16.4x): toisen tilin sessiot eivät näy uudella tilillä, mutta uuden tilin omat aiemmat roolisessiot näkyvät; ne tyhjenevät send_messagella "lataa clear_session ja kutsu self" (list_events = 0), ja niiden id:t viedään osoitekirjaan paivita-idt.mjs:llä; arkistoitavaa ei jää.
Omistaja: "tilinvaihdossa pitää nollata heti aluksi kaikki sessiot". Tämä on vaihdon ENSIMMÄINEN ASKEL heti tilin jälkeen
(kohta 0) ja ennen sessioiden luontia: jokainen sessio, myös KK, PT ja Postivahti, aloittaa uudella tilillä puhtaalta pöydältä
luovutuksensa ja ajantasaisten asetusten varassa (idleCompaction false, kohta 6). KK:n nollaukseen ei kysytä korttia (omistajan
pysyvä lupa tilinvaihdossa). Järjestys: luovutukset ja tallenteet (alla 1–2), sitten nollaus (3).
1. Jokainen rooli, jolla on keskeneräistä: luovutus + push (docs/moduulit/siirtoraportti.md). Lue roolien uusimmat luovutukset.
   Uusin luovutus löytyy aikajärjestyksessä (tiedostonimet -aamu/-ilta2/-yo eivät lajittele): `git fetch origin` ja
   `git log --remotes=origin --since=3.days --format='%ci %h %D' --name-only -- 'docs/raportit/viesti-<rooli>-luovutus-*' | head`.
2. PT:n ja Keskustelukanavan keskustelut: `python3 tools/tallenna-keskustelu.py <session-uuid> Päätoimittaja` ja
   `… <session-uuid> Keskustelukanava` (kirjoittaa S/keskustelut/). Muut roolit: luovutus riittää.
3. Vanhat sessiot (omistaja 31.10.2026 klo 14.55): ENSISIJAISESTI samat sessiot jatkavat uudella tilillä nollattuina
   (`clear_session`, tarkistus `list_events` = 0; id:t pysyvät, osoitekirja ennallaan), jos se on teknisesti mahdollista.
   Muuten vanhat sessiot ARKISTOIDAAN automaattisesti vaihdon lopuksi (`archive_session`, kysymättä omistajalta), kun
   uudet roolisessiot on luotu ja osoitekirja päivitetty.

## 1.5 Kotikansiot mainiin ENNEN sessioiden luontia (Raamattu 12.23 kohta 17 ja 7.47; KK 26.10.2026)
Sovellus lataa CLAUDE.md:n session kansiosta vain käynnistyessään, joten jäljessä oleva kotikansio antaa uudelle sessiolle vanhat
ohjeet koko sen eliniäksi. Siksi kotikansiot päivitetään vanhan tilin roolien luovutusten jälkeen ja ennen kohtaa 2:
1. `zsh tools/paivita-kotikansiot.sh` (kuiva-ajo): JÄLJESSÄ-rivit näyttävät, mitkä kansiot tarvitsevat --uusi-haaran tai siivouksen.
2. Likainen työpuu (muutoksia seuratuissa tiedostoissa): kansion oma rooli committaa tai siirtää muutoksensa ennen luovutusta;
   PT ei poista eikä palauta toisen roolin tiedostoja. Lepäävän roolin likainen kansio ohitetaan (`--ohita kansio`) ja kirjataan.
3. `zsh tools/paivita-kotikansiot.sh --aja --uusi-haara` vasta, kun kansion sessio on pysähtynyt (haara vaihtuu koti/<kansio>:ksi;
   vanha haara säilyy, mitään ei poisteta). Kuiva-ajo uudelleen: kaikki AJAN TASALLA tai kirjattu ohitus.
   POIKKEUS Matkakirja-posti (26.10.; työkalu ohittaa sen itse 6.11. alkaen): KIERROS.md ja NOLLAUS.md ovat vain haarassa postivahti, joten sitä ei vaihdeta koti-haaraan:
   Postivahti mergeää origin/mainin omaan haaraansa ja pushaa; ajossa `--ohita Matkakirja-posti`.
4. Jokaisen uuden roolin aloitusviestissä ensimmäinen työ: tuotannonohjauksen osio 0 ja oma LUE ALOITTAESSA -rivi
   (`node tools/raamattu-luku.mjs 7.47`) ennen muuta työtä.

## 2. Sessioiden luonti (roolitaulukko)
Kaava (15.10.2026 alkaen ensisijainen): `start_session` (initiation user_asked, context fresh, cwd roolikansio, use_worktree false, model, effort enintään PT:n oma, permission_mode) ja heti `detach_session <id>`; RC kytkeytyy itsestään. UUSI SESSIO AINA YLÄTASOLLE (OMISTAJAN PÄÄTÖS 20.12. 15.39, P-261220-14, S-57, pysyy tilinvaihdon yli): yksikään roolisessio ei jää käynnistäjänsä alle; jos irrotus jäi tekemättä, uusi sessio kutsuu ensimmäisessä vuorossaan `detach_session self` (kortti agentit-ja-komennot 14). RASKAAT AJOT KAKSI RINNAN (OMISTAJAN PÄÄTÖS 20.12. 16.25, P-261220-16, S-58, pysyvä myös tilinvaihdon yli): viikon 'ei rajoiteta sessioita' -luvat koskevat sessioita ja apulaisia, eivät ajoja; raskaita ajoja (käännös, testisarjat, KOKO_PARIISI, kuva-ajot, leivonta, vienti) koneella enintään 2 yhtä aikaa (kortti kone-ja-levy 2). Tilin vanhat sessiot tyhjenevät send_message-pyynnöllä "lataa clear_session ja kutsu self" (list_events = 0), sitten aloitusviesti. PT:n oma effort on uusien sessioiden yläraja, joten luo Opus-max-sessiot ennen kuin PT:n effort lasketaan. Varalla: Raamattu SESSIOIDEN LUONTI ILMAN OMISTAJAA (osascript + screencapture, valikot suomeksi: Tiedosto › Uusi istunto / Avaa kansio…,
2560×1440-koordinaatit). Edellytys: sallinnat Bash(osascript:*), Bash(screencapture:*), Bash(sleep:*) PT:n .claude/settings.local.json:ssa;
jos osascript ei saa ohjata appia, omistaja sallii Järjestelmäasetukset › Tietosuoja ja suojaus › Käyttöapu (Claude/Pääte).
Osascriptissä valikkojen nimet suomeksi (`click menu item "Uusi istunto" of menu "Tiedosto"`); malli valitaan luonnoksessa ennen
ensimmäistä viestiä. Järjestys per sessio: luonti → `set_session_model` (jos väärä) → `set_session_effort` → `set_session_title`
"Rooli (malli, effort)" (PT ja KK isoin kirjaimin) → `set_session_permission_mode` → aloitusviesti (etäyhteys KK:lle ja PT:lle, Raamattu 7.9).
Lupatila: ohitustila (bypassPermissions) kaikille paitsi Äänittäjä auto (sessiotiedostot 14.10.). Roolien aloitusviestin
lähettää PT tilinvaihdossa (nollauksissa Postivahti, NOLLAUS.md).

| Rooli | Malli, effort | Checkout (S/…) | Aloitusviesti | Silmukat, jotka rooli käynnistää |
|---|---|---|---|---|
| PÄÄTOIMITTAJA | Opus, medium | Matkakirja-fable | docs/raportit/viesti-fable-aloitus.md + uusin luovutus | ei jonokierros-cronia (omistaja 14.10. klo 22.34: PT herää Postivahdin herätteestä); Monitor ODOTTAJAVAHTI `python3 -u S/hooks/odottajat-vahti.py` (timeout 1800000, uusi joka vanhenemisella) |
| KESKUSTELUKANAVA | Opus, max | Matkakirja-fable | docs/aloitusviestit/keskustelukanava.md | ei |
| Postivahti | Sonnet 5.5, medium | Matkakirja-posti | docs/aloitusviestit/postivahti.md | ScheduleWakeup 4–5 min, 20 min kun kaikki roolit lepäävät eikä junaa ole (KIERROS.md) |
| Asemataulu | Sonnet 5.5, low | Matkakirja-asemataulu | docs/aloitusviestit/asemataulu.md | ei pysyvää cronia (omistaja 31.10. klo 22.49): A "*/5" vain Boostin ajaksi Postivahdin herätyksestä, täysi tarkistus heti ja 5 min välein (sammuu 1 h); ilman Boostia ei ajastusta; ei B-cronia; kulutus "7" (klo 08 ja 20); speksi docs/moduulit/asemataulu.md luku 8 |
| Julkaisija | Opus, medium (high vain CI-vian ajaksi) | Matkakirja-julkaisija | docs/raportit/viesti-julkaisija-aloitus.md + luovutus | vahdit `zsh S/julkaisija-tyokalut/valoseppa-vahti-kaynnista.zsh`, lukkovahti.zsh (olavinlinna-vahti ei, linna tauolla) |
| Natiiviseppä | Opus, high | Matkakirja-3d-selvittaja | docs/raportit/viesti-natiiviseppa-aloitus.md + luovutus | cron "4 9 * * *" `python3 S/proto-3d/tyokalut/natiiviseppa-skriptit/unity-julkaisut.py` |
| Natiivi-UI | Opus, high | Matkakirja-natiivi-ui | docs/raportit/viesti-natiivi-ui-aloitus.md + luovutus | ei |
| Pelikoodari | Opus, high | Matkakirja-pelikoodari | docs/raportit/viesti-pelikoodari-aloitus.md + luovutus | ei |
| Linssiseppä | Opus, high | Matkakirja-linssiseppa | docs/raportit/viesti-linssiseppa-aloitus.md + luovutus | ei |
| Valoseppä | Opus, high | Matkakirja-linssiseppa-2 | docs/aloitusviestit/valoseppa.md | ei (Julkaisijan vahti) |
| Karttaseppä | Opus, high | Matkakirja-karttaseppa | docs/raportit/viesti-karttaseppa-aloitus.md + luovutus | ei |
| Lavastaja | Opus, medium | Matkakirja-linnanrakentaja | docs/aloitusviestit/linnanrakentaja.md | ei |
| Projektiseppä | Opus, high | Matkakirja-siirtoseppa | docs/raportit/viesti-siirtoseppa-aloitus.md + luovutus | ei |
| Työkaluseppä | Opus, high | Matkakirja-tyokaluseppa | docs/aloitusviestit/tyokaluseppa.md | ei |
| Sisältökirjuri | Sonnet 5.5, high | Matkakirja-sisaltokirjuri | docs/raportit/viesti-sisaltokirjuri-aloitus.md + luovutus | ei |
| Äänittäjä | Sonnet 5.5, high (lupatila auto) | Matkakirja-aanittaja | docs/aloitusviestit/aanittaja.md | ei |
| Laitetestaaja | Sonnet 5.5, high | Matkakirja-laitetestaaja | docs/raportit/viesti-laitetestaaja-aloitus.md + luovutus | ei |

Aktiivisuus: luo vain roolit, joilla on jonoa (F/tyojonot.md) tai keskeneräinen luovutus; tauolla olevat (esim. Olavinlinna) odottavat.
Vanhat docs/raportit/viesti-*-aloitus.md -tiedostot ovat roolien haaroissa usein uudempia kuin mainissa: lue roolin oma haara.

## 3. Uudet session id:t (kaikki samassa vuorossa)
S/osoitekirja.md (taulukko: rooli, id, kansio, malli, alue) on ainoa id-lähde. Päivitä sen jälkeen id:t, joita tiedostot toistavat:
S/Matkakirja-posti/KIERROS.md (PT ja KK otsikossa), NOLLAUS.md (PT), F/keskustelukanava/aloitus.md,
F/jonokierros-teksti.md (KK, Asemataulu), F/asemataulu/roolit.json ja data/talo/roolit.json sekä aloitusviestit. Skripti tekee kaiken:
`node tools/tyotavat/paivita-idt.mjs "Julkaisija=local_<uusi>" "PÄÄTOIMITTAJA=local_<uusi>" …` (kuiva-ajo; sitten sama `--kirjoita`).
Lopuksi `bash tools/tyotavat/peili.sh` ja commit PT:n työhaaraan (worktree `tools/uusi-worktree.sh fable <aihe>`, ks. VOIMASSA OLEVA ARVO).

## 4. Asemataulu (tilikohtainen kopio)
Junarivit kirjoitetaan vain `python3 -I tools/asemataulu/juna.py …` -komennolla (käsin ei), ja `python3 -I tools/asemataulu/tarkista-junat.py --kansio <data/talo>` valvoo muodon (docs/moduulit/asemataulu.md luvut 4 ja 10); säännöt ovat repossa, eivät session muistissa.
Tee docs/moduulit/asemataulu.md:n luku 9 (ainoa speksi): osoite osoitekirjaan ("Asemataulu (tämän tilin taulu): …") ja
F/asemataulu/osoitteet.md:hen (KÄYTÖSSÄ), `python3 -I tools/asemataulu/asemataulu.py`, julkaisu ja tyhjälle taululle batch komennon
tulosteen mukaan; osoite jonokierroksen kohtaan 7, F/keskustelukanava/aloitus.md:n kohtaan 2, Postivahdille ja omistajalle yhdellä
rivillä. ASEMATAULU-ROOLI.md:hen ei kirjoiteta osoitetta eikä id:itä (ne ovat TAULU/nykyinen.json:ssa). KK avaa taulun aina omaan keskustelunsa sivupaneeliin Artifact-työkalun open-toiminnolla (ei lukua eikä uudelleenjulkaisua) heti luonnin ja jokaisen nollauksensa jälkeen (omistaja 15.10.2026 klo 14.39); ulkoista Chrome-ikkunaa ei käytetä eikä ehdoteta (omistaja 15.10.2026 klo 12.27).
Vanhan tilin artefakteja (taulu, äänisivu) ei voi muokata uudelta tililtä. Asemataulun HTML:n luku ja julkaisu sekä muut raskaat lukemat (list_sessions include_archived, kokonaiset muistikansiot) tehdään Sonnet-ali-agentilla, joka palauttaa tiivistelmän; PT ei lue niitä omaan kontekstiinsa.

## 5. Silmukat ja vahdit
Työkalut ovat lykättyjä: lataa ne ENNEN käyttöä yhdellä ToolSearchilla
(`select:CronCreate,ScheduleWakeup,Monitor,Artifact,ArtifactData` ja ccd_session_mgmt-työkalut `+ccd_session_mgmt`). Jos jokin
puuttuu, se ei ole tällä tilillä/versiolla: JUMI-rivi omistajalle (kohta 0.0), ei korvata scheduled-tasks-MCP:llä (eri semantiikka:
pysyvä, tuore konteksti). Ennen roolien luontia testicron: CronCreate "*/2 * * * *" kehotteella "TESTICRON: vastaa –", odota yksi
laukaisu, poista (CronDelete) ja jatka.
Taulukon viimeinen sarake. Cronit ovat session-only (CronCreate): ne kuolevat session mukana ja vanhenevat 7 vrk:ssa – rooli uusii ne
aloitusviestissään. Tarkistus: PT `list_events` jokaiselle silmukkaroolille tunnin sisällä.

## 6. Sallinnat, Remote Control, hookit
- LUKIJAT (LUKIJA, LUKIJA-TARKASTAJA, LUKIJA-SUUNNITTELU) KAIKILLA TILEILLÄ: Remote Control AINA POIS. PT tarkistaa tilinvaihdon ja jokaisen aloituksensa jälkeen `get_session`/`list_sessions` ja kytkee lukijoilta `set_remote_control <id> false`; PT:n oma pysyy päällä (OMISTAJAN PÄÄTÖS 13.12.2026 klo 01.28, P-261213-6; aiempi P-261208-2).
- `set_remote_control self true` KK:lle ja PT:lle (molemmat itse heti tilinvaihdon, nollauksen ja aloituksen ensimmäisenä askeleena; omistaja 6.11.2026 klo 21.32 ja 9.11.2026 klo 10.45 "laita myös päätoimittajan remote päälle", Raamattu 7.9); muille ei. Sovellus kytkee etäyhteyden itse nollatun session käynnistyessä (todettu 6.11.2026): aloitusviestien jälkeen PT lukee `list_sessions` ja kytkee sen pois roolilta (`set_remote_control <id> false`), KK:lle ja PT:lle se jää.
- Sallinnat: projektin .claude/settings.json (gitissä) + PT:n .claude/settings.local.json. Gitissä oleva settings.local.json on vanha
  (vain aws/source/python3 -); Macin versiossa lisäksi Bash(osascript:*), Bash(screencapture:*), Bash(sleep:*),
  mcp__ccd_session_mgmt__set_session_effort sekä PostToolUse- ja UserPromptSubmit-hookit pt-taulu-muistutus.py:lle. Älä checkouttaa
  gitin versiota Macin päälle. Macin versio on peilissä tools/tyotavat/settings.local.json.malli (peili.sh pitää ajan tasalla);
  palautus: `bash tools/tyotavat/palauta-sallinnat.sh` (vanha talteen .ennen-<pvm>, sitten PT:n session uudelleenkäynnistys).
  Gitin seurattua .claude/settings.local.json:ia ei committata.
- KONTEKSTIVAHTI kaikille rooleille (omistaja 31.10.2026 klo 22.17): OMISTAJA ajaa itse `bash tools/hooks/asenna-kontekstivahti-hook.sh`
  (käyttäjätaso, rajat 7.37 kansion mukaan; tarkistus `--tarkista`). Sessiot eivät muuta asetuksia.
- Hookit: `bash tools/hooks/asenna-viestiraja-hook.sh --tarkista`; pt-taulu-muistutus.py: totuus S/hooks/ (peili tools/hooks/).
- Automaattinen tiivistys pois (omistaja 30.10.2026 klo 19.22; Raamattu 7.37): "idleCompaction": false käyttäjän
  /Users/koodaus/.claude/settings.json:ssa; Postivahti nollaa itsensä 30 %:ssa; ensimmäisen päivän iltana tarkista, ettei
  yhdenkään roolin tallenteessa ole tiivistystä.

## 7. Macin tarkistukset (eivät riipu tilistä)
- `launchctl list | grep -i -E 'matkakirja|runner'`: fi.matkakirja.juna, juna-vahti, naytto-auki, siivous, app.matkakirja.natiivi-bundle,
  kaksi actions.runner-agenttia (plistit ~/Library/LaunchAgents).
- `pgrep -fl vahti.zsh`: Julkaisijan vahdit (käynnistys yllä).
- `bash tools/tyotavat/peili.sh --tarkista`: Mac-ohjeet ja peili samat.
- `python3 -I /Users/Shared/Claude/julkaisija-tyokalut/kulutusvahti.py --tila` → paluuarvo 0; `launchctl list | grep fi.matkakirja.kulutusvahti` (ajot 01.40, 07.40, 13.40, 19.40). Kulutusvahti säilyy tilinvaihdon yli [OMISTAJAN PÄÄTÖS 16.12. 08.28, P-261216-2].
- `bash tools/tarkista-tyotilat.sh`.

## 7.5 Tarkistus ennen kuin työ jatkuu (omistaja 31.10.2026 klo 22.06, kortti "Kyllä")
Heti vaihdon jälkeen ja ennen kuin yksikään rooli jatkaa työtä PT ajaa `node tools/tyotavat/tilinvaihto-valmis.mjs` ja korjaa
jokaisen PUUTE-rivin. Samat sessiot jatkavat (14.55) → tarkistus vahvistaa, ettei mikään osoite muuttunut.
1. Osoitteet: vanhat id:t (täysi ja lyhyt muoto local_<8>) id:itä toistavista tiedostoista, kotikansioiden juuren .md:istä
   (esim. Matkakirja-posti/NOLLAUS.md) ja ~/.claude/CLAUDE.md:stä → osoitekirjan id:t (`paivita-idt.mjs --kirjoita`; kansion oma
   rooli korjaa omat tiedostonsa; CLAUDE.md:t korjaa KK omistajan luvalla).
2. Asemataulu: uusi taulu auki, työlista, junat, roolit ja mittarit samat kuin vanhassa (kohta 4; työkalun osa 5).
3. Asetukset: jokaisen session malli, effort, lupatila, vastaustyyli, nimi ja RC roolitaulukon mukaan (työkalun osa 1;
   korjaus ccd_session_mgmt-työkaluilla).
Tulos KK:lle yhdellä rivillä ("Tilinvaihdon tarkistus: N puutetta korjattu, 0 jäljellä"). Työ jatkuu vasta, kun paluu on 0.
4. Vaihtoa varten asetetut rajat puretaan vaihdon jälkeen SAMASSA vuorossa (KK:N PÄÄTÖS 25.12.2026 n. klo 17.55: pitka-raja.txt "11.15 30" oli jäänyt voimaan vaihdon 15.37 jälkeen, ja VS:n nippu7 seisoi): ajojonon pitkän ajon raja (julkaisija-tyokalut/pitka-raja.txt) ja muut pysäytystä varten asetetut rajat pois heti, kun uusi tili on käytössä.

## 8. Lopuksi
`node tools/tyotavat/tilinvaihto-valmis.mjs --ajastukset <asennussivun-kunto-id>,<kuntotarkastus-id>,<simu-yosiivous-id>` (tunnukset `list_scheduled_tasks`ista, kohta 0.5; KK:N PÄÄTÖS 24.11.2026 08.59: kuittaus pakollinen, puuttuva ajastus = paluu 1) (paluu 0 = valmis): osoitekirjan id:t elossa sovelluksen sessiotiedostoista (tili,
ei arkistoitu, malli ja effort kuten osoitekirjassa, lupatila ja RC tiedoksi), peili ajan tasalla, aloitusviestit olemassa, vanhoja
id:itä ei jäljellä. OHJEIDEN KOE (Raamattu 7.47 ja 12.23 kohta 18): PT ajaa
kokeen tuoreella Sonnet-ali-agentilla, joka lukee vain CLAUDE.md:n ja PT:n 7.47-rivin ja vastaa PT:n kysymyslistaan
(scratchpad/paatoimittaja/ohjeiden-koe/); väärä vastaus = lähde korjataan ja koe uusitaan. Tilinvaihto ei ole valmis ennen kuin
koe on läpi JA tilinvaihto-valmis.mjs palauttaa 0. Sitten rivi Keskustelukanavalle: "Tilinvaihto valmis: N roolia, taulu <osoite>". Kirjaa tilinvaihto lokiin (`node tools/raamattu-kirjaa.mjs`).
VIIMEINEN VAIHE (omistaja 15.10.2026 klo 14.39): PT luovuttaa ja nollautuu heti, kun sessiot ja Asemataulu ovat valmiit (luovutus + tallenna-keskustelu.py + LUOVUTUS VALMIS Postivahdille); 15.10. tilinvaihto nosti PT:n kontekstin 8 %:sta 50 %:iin puolessa tunnissa.

## VOIMASSA OLEVA ARVO (ristiriitojen ratkaisu 14.10.2026; uusin päätös voittaa)

| Asia | Voimassa | Kumotut / huom |
|---|---|---|
| Postivahdin kierros | ScheduleWakeup 4–5 min (20 min, kun kaikki roolit lepäävät eikä junaa ole käynnissä; omistaja 14.10. klo 22.34), kehote "Lue S/Matkakirja-posti/KIERROS.md ja aja kierros sen mukaan"; KIERROS.md on sitova sisältö | 10 min (9.10.), Raamatun vanha sanatarkka kehote (loki TIIVISTYS 14.10.) |
| Mittareiden vienti Asemataululle | Asemataulu-sessio: Boostin aikana täysi tarkistus (mittarit, roolit, laitteet, junat TF-lokeja vasten, työlista, tehtävät) heti ja 5 min välein (talo/boost, sammuu 1 h; omistaja 20.10. klo 09.56); ilman Boostia ei ajastusta, sessiot kirjoittavat itse (omistaja 31.10. klo 22.49); Raati ja Testaajat klo 08 ja TF:n saapuessa (omistaja 14.10. klo 22.34 ja 22.40); Postivahti vie junan edistyksen ja lukee talo/boostin | Postivahti 5 min syke-ehdolla (11.10.); "5 min aina" (13.10.); Raati ja Testaajat Postivahdin kierroksella |
| Asemataulun osoite | osoitekirjan rivi "Asemataulu (tämän tilin taulu): …" (sama TAULU/nykyinen.json:ssa ja osoitteet.md:n KÄYTÖSSÄ-rivillä; docs/moduulit/asemataulu.md luku 9); muut tilit F/asemataulu/osoitteet.md | EekZDPMuAcsjT3awvn4jPb on VVI-tilin taulu (13.10.), Rq5ajPU4SraE2XKd7BYAix päätilin (10.10.) |
| Kontekstirajat | liukumat pehmeä–kova (omistaja 14.10. klo 22.55 ja 22.57): Postivahti 20–30 %; koodi-, kartta- ja sisältöroolit, Julkaisija ja Asemataulu 25–35 %; PT (oma nollaus), Laitetestaaja ja Äänittäjä 30–40 %; KK 40–50 % kortilla "Nollaanko nyt?" (vain KK:n nollaus kysytään omistajalta). Pehmeän rajan yli nollaus ensimmäisellä luontevalla tauolla, uusi iso tehtävä → nollaus ensin; luovutus → Postivahti nollaa ilman omistajan vahvistusta. VALVONTA (omistaja 15.10. klo 14.39): KONTEKSTIVAHTI-koukku muistuttaa 30/35/40 % (muistutus on käsky), Postivahti lukee PT:n ja KK:n kontekstin joka kierroksella, PT ≥ 40 % = pakkonollaus; PT lukee get_usage selfin jokaisen pyynnön alussa (Raamattu VALVONTA JA PAKKONOLLAUS) | roolit 50 % (10.10.), 35 % (14.10. 22.4x); PT 65 %; KK 55/65 %; Postivahti ei nollaa KK:ta |
| Viikkokiintiö | Joka tili 98 %:iin, päätili 80 %:iin (P-261225-17; aiemmin 85 %, S-40, P-261201-19); Postivahti hälyttää 96 % ja 98 %; 98 %:ssa KK käskee sessiot pysähtymään, omistaja kirjoittaa uudella tilillä kaksi sanaa (S-39); ei keventämistä | päätili 92 % ja koodaustilien 99 % (5.11.) korvattu 1.12. |
| TF-juna | lähtee vain omistajan pyynnöstä ("OMISTAJA PYYSI JULKAISUA", PT:n välittämä riittää), kaikki kuitattu samaan junaan, TF enintään 2/pv | "heti kun valmista" (6.10.); launchd fi.matkakirja.juna (2 h välein 08–22) ja juna-vahti (10 min) ovat simulaattorikäännöksiä, eivät TF-junia |
| Session id:t | vain S/osoitekirja.md | Raamatun ja vanhojen ohjeiden kovakoodatut id:t |
| PT:n malli | Opus, medium | "Opus max" (28.9.) |
| Roolien määrä | osoitekirjan taulukko (14.10.: PT + KK + 14 roolia) | CLAUDE.md "kuusi roolisessiota", roolitus.md "kolme sessiota" |
| Asemataulun malli ja effort | Sonnet 5.5, low (osoitekirja 14.10. ja sessiotiedosto; Raamattu korjattu 14.10.) | "Sonnet 5.5, high" (13.10. luonti), "low (auto)" |
| Julkaisijan effort | Opus, medium, high vain CI-vian ajaksi (omistaja 14.10. klo 22.4x, kortti "Säästöt 2") | Opus, high (29.9.) |
| PT:n jonokierros | ei cronia; PT herää Postivahdin herätteestä (rooli levossa/hiljaa > 20 min, Codex-posti, äänisivuvalinta, levy < 80 Gi, kontekstiraja, TF-vaihe, ODOTTAA; omistaja 14.10. klo 22.34) | cron JONOKIERROS "7,27,47 * * * *" |
| Roolin aloitus | lukulista aloitusviestissä (LUE ALUSSA ≤ 5, ÄLÄ LUE), roolitaulukko docs/vastuukartta.md, luovutus ≤ 60 riviä, tavoite ≤ 8 % kontekstista (omistaja 14.10. klo 22.4x) | koko aloitusviesti + Raamattu kohdennetusti |
| Session nimi | "Rooli (malli, effort)" kaikille, PT ja KK isoin kirjaimin (omistaja 29.9. ja 6.10.; Raamattu SESSION NIMI) | EFFORT NIMESSÄ (26.9.: effort nimessä vain yli highin) |
| Valikkokieli | suomi 14.10. alkaen: Tiedosto › Uusi istunto / Avaa kansio… (myös osascriptissä; Raamattu korjattu 14.10.) | File > New Session / Open Folder… |
| Uusien sessioiden lupatila | ohitustila (bypassPermissions) kaikille, Äänittäjä auto (omistajan lupa 11.10., tila 13.10.); sessiotiedostot 14.10. | osoitekirjan "Asemataulu auto-tila" (sessio on ohitustilassa) |
| Uusin luovutus | roolin haaran docs/raportit/viesti-<rooli>-luovutus-*.md commit-ajan mukaan (komento kohdassa 1.1) + muistin tilaraportti (MEMORY.md "Rooli-tilaraportit") | tiedostonimen aakkosjärjestys |
| PT:n haara | checkout S/Matkakirja-fable haarassa claude/bold-ride-vow4ki (sovelluksen nimi); PT:n muutokset worktreissa S/wt/fable-<aihe> omina PR:inä; nimenvaihto vasta, kun sovellus luo PT:n uudelle tilille uuden haaran | – |
| KK:n aloitusviesti | elävä F/keskustelukanava/aloitus.md (Tila-osio, peili tools/tyotavat/keskustelukanava-aloitus.md); pysyvä osa docs/aloitusviestit/keskustelukanava.md | – |
| KK:n nollaus | vain omistajan kortin Kyllä-vastauksella; heti sen jälkeen set_remote_control self true ja Artifact open Asemataulu (omistaja 14.10. klo 20.48) | Postivahdin nollaus |
| PT:n nollaus | Postivahti nollaa; uusi PT ensimmäisenä set_remote_control self true (omistaja 9.11.2026 klo 10.45), sitten Asemataulu | RC vain KK:lle |
