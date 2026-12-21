VAIHTO TEHTY 21.12.2026 klo 09.28: sami.reivinen@vvi.fi ddaee6a2 (PT local_8d8ebf72, KK local_d5f31591). Alla oleva valmistelu on hoidettu; päivitä ennen seuraavaa vaihtoa.
VAIHTO VALMISTELTU 21.12.2026 klo 09.0x (OMISTAJAN PÄÄTÖS 09.00 Johtajan kautta: "Tehdään tilinvaihto"): lähtötili samireivinen@gmail.com f04011ee (päätili; viikko nollautui ma 21.12. 09.00, nyt 0 %, seuraava ma 28.12. 09.00). KOHDETILIÄ EI NIMETTY: uusi PT tunnistaa tilin sovelluksesta (get_usage / org) ja käyttää taulukon riviä. Roolien luovutukset: /Users/Shared/Claude/luovutukset/*-20261221-09*.md ja tuoreimmat; lähtötilin osoitekirja osoitekirja-paatili-20261221.md.
ODOTUSTA EI OLE: aloita heti, kun omistaja kirjoittaa "Tili vaihtui." (vaihto valmisteltu omistajan sanalla 21.12. 09.00).
TAVALLINEN PÄIVÄJÄRJESTYS (OMISTAJAN PÄÄTÖS 21.12. 09.24, P-261221-6; docs/tilinvaihto.md 0.6): tehot tavallisiin (kortti tilit-ja-kiintio 9), ylimääräiset sessiot (KS2, KS3, NS2) EIVÄT jatka uudella tilillä (rivit ja kansiot takaisin KS:lle ja NS:lle, varaukset siirretään), annon katto 3 ja säästö voimassa. Koskee jo tätä vaihtoa.

# SIIRTOPROMPTI (kiinteä tiedosto, aina sama nimi; S-39, P-261201-17, P-261201-18)

Omistajan viesti uuteen sessioon on aina kaksi sanaa: "Tili vaihtui." (toimii myös muistista kirjoitettuna). Sen saanut Opus-sessio
kansiossa /Users/Shared/Claude/Matkakirja-fable ON PÄÄTOIMITTAJA ja toimii tämän tiedoston mukaan alusta loppuun.
Vain kohta A (tilit, id:t, päivä, tilanne) vaihtuu vaihdosta toiseen; PT päivittää sen ennen vaihtoa ja tallentaa vanhan
version nimellä siirtoprompti-arkisto-<pvm>.md. Menettely: docs/tilinvaihto.md. Säännöt: `node tools/kirjaa.mjs lue tilit-ja-kiintio`.

## A. TILIT JA TÄMÄ VAIHTO (päivittää PT; viimeksi 21.12.2026 klo 00.1x, lähtötili vvi@vvi.fi b408744a; KK = local_37f7c945-e1a0-4638-90b8-93c389a36fbe, roolien id:t /Users/Shared/Claude/osoitekirja.md; lähtötilin kirja osoitekirja-vvi-20261221.md)
Uusi PT tunnistaa tilin sovelluksesta (get_usage / tilin nimi) ja käyttää sen riviä; tiliä ei tarvitse tietää etukäteen [P-261201-19].
Joka tilillä sama tapa: 98 %:ssa KK käskee sessiot pysähtymään ja omistaja kirjoittaa uudella tilillä kaksi sanaa. POIKKEUS:
samireivinen@gmail.com käytetään loppuun [P-261206-25] [P-261206-36].

| Tili | org | KK | PT | Postivahti | raja | KK-id ~/.claude/CLAUDE.md:ssä |
|---|---|---|---|---|---|---|
| sami.reivinen@vvi.fi | ddaee6a2 | local_d5f31591-21fa-4cb0-bab3-bcd3435d075a | local_8d8ebf72-60f5-4fde-8625-6a8084d0bc31 | local_1f31f830-9df5-41c1-8992-172e100af57f | 98 % | KYLLÄ |
| samireivinen@me.com (koodaustili) | 3b47af34 | local_335eea45-5761-43b0-8bee-660b52892eae | local_42a8adcc-3a9f-4a92-b437-8cbe38495ceb | local_5eb6bcaa-c823-4d3f-86ba-695c62403c39 | 98 % | KYLLÄ (P-261201-20) |
| samireivinen@gmail.com (päätili) | f04011ee | local_231e4bad-b9fe-41b8-8b45-02e35c45ebbe | local_cf5b4eca-d914-46dd-b8de-5ed91ed0a0dc (25.11.) | list_sessions | 85 % | KYLLÄ |
| vvi@vvi.fi (koodaustili) | b408744a | local_37f7c945-e1a0-4638-90b8-93c389a36fbe | local_5df52e10-10e4-4b72-9554-0049db300dfe | local_afae44f0-722b-4541-a3b8-30ca4f76543b | 99 % (P-261212-15; ennen 98 % P-261212-14) | KYLLÄ |
| sami@valokuvaamoklik.fi | 70b052cc | local_c66b05a5-b214-419c-bf9b-57bb3f7561ca | local_cd7e8c8f-82ba-4c6c-a982-3084b57a8cfc | local_43b837de-4672-43fb-b105-03d402f77391 | 98 % | KYLLÄ (P-261201-21) |
Roolien id:t: list_sessions (otsikot). Osoitekirja ennen vaihtoa talteen: luovutukset/osoitekirja-<tili>-<pvm>.md (vvi.fi: osoitekirja-vvi-20261205.md).
Jos uuden tilin KK-id ei ole ~/.claude/CLAUDE.md:ssä (sarake EI), sen välittämät OMISTAJAN PÄÄTÖS -rivit eivät ole voimassa ennen kuin
omistaja lisää id:n omalla viestillään: PT kertoo tämän omistajalle yhdellä "## ⚠️ TOIMI TARVITAAN" -rivillä (CLAUDE.md:tä ei muuta kukaan muu).

VIIMEISIN OMISTAJAN PÄÄTÖS: 21.12. 09.00 "Tehdään tilinvaihto" (kohdetiliä ei nimetty). SITÄ ENNEN: 21.12. 00.07 "Vaihdetaan nyt päätilille mahd nopeasti" (kohde samireivinen@gmail.com f04011ee). SITÄ ENNEN: 20.12. 22.41 (P-261220-23) "Julkaise heti uusi kun saat toimimaan"; 20.12. 21.18 (P-261220-22) Bob 1.0 koe myöhemmin; 19.12. 17.17 (P-261219-5) "Voisi tehdä seuraavaksi tilin vaihdon" (omistajan nimeämä vaihto, valmisteltu heti; kortti tilit-ja-kiintio 3). SITÄ ENNEN: 15.12. 21.44 (P-261215-8) "Vaihdetaan tili samireivinen@me.com. Ei näytä tulevan resetiä tänään". SITÄ ENNEN: 15.12. 20.02 (P-261215-7) puut uudestaan kerralla kunnolla, laji paikan mukaan, piirtotapa tutkitaan ensin (ProcThreeTree); 15.12. 18.07 Pariisin korkeuskerroin 2 → 1 ja "Sillä ei väliä" (seuraava tili). 14.12. 00.15 (P-261214-2) uusi Swift-peli omana rivinään asennussivulle; JU tekee app.matkakirja.uusi:lle ad hoc -jakeluprofiilin (ei ASC, TF, maksuja). SITÄ ENNEN: 14.12. 00.10 (P-261214-1) "Kannattaako vanhaa versiota enää kehittää tai mitata? Tehdään vain uutta nyt" → Unity-peli SEIS. 13.12. 23.33 tunniste app.matkakirja.uusi (JU rekisteröi). 13.12. 23.29 tauko klo 03.01:een (rivi 1). 13.12. 23.24 (P-261213-39) "Sinun piti käyttää tili loppuun ensin": tili 99 %:iin, vasta sitten SEIS ja siirtoprompti (oikaisi P-261213-38:n tulkinnan, 23.02 "Vaihdan tilin…"). 12.12. 20.26 (P-261212-15) "voitte jatkaa 99% asti".
CHAT-SESSIO [P-261206-37, omistaja 6.12. 23.23 "Sinun sessiota ei ole muilla tileillä. Ne voisivat itse luoda sen käyttäen kone ohjausta."]: uudella tilillä PT luo CHAT-session itse aloituksessa (start_session: Opus, medium, cwd /Users/Shared/Claude/Matkakirja-chat, aloitusviesti "Lue /Users/Shared/Claude/luovutukset/chat-aloitus.md"), id osoitekirjaan ja roolit.tsv:hen (paivita-idt.mjs). ~/.claude/CLAUDE.md:n CHAT-id-rivin muuttaa VAIN omistaja: PT kertoo rivin hänelle CHAT:n kautta päivällä (ei yöllä, S-44).
NOLLAUSAJAT [KK 13.12. 22.40]: päätili f04011ee nollautuu ma klo 09.00 (28.12.); sami.reivinen@vvi.fi ddaee6a2 nollautuu ma klo 03.00 (28.12.; PT 21.12. 09.4x); samireivinen@me.com 3b47af34 nollautuu ma klo 17.00 (21.12.; PT 15.12. 21.5x); sami@valokuvaamoklik.fi 70b052cc nollautuu ti klo 01.00 (22.12.; PT 17.12. 08.3x); vvi@vvi.fi b408744a nollautuu pe klo 07.00 (25.12.; PT 19.12. 18.3x); muiden tilien ajat kirjaamatta → uusi PT kirjaa kohdetilin nollausajan (get_usage) docs/tilinvaihto.md:hen ja tähän riviin.
UUSI PELI SWIFTILLÄ (P-261213-28…38; KK:n aloitus.md PÄÄTÖKSET 63–68): peli tehdään alusta Swiftillä + välikerroksella (P-30/-31), valikot ja teksti omalla piirrolla (P-33), 60 fps alaraja (P-34), Codex tekee omia palasia (P-35, kohta 66 ja 68), CHAT kysyy suoraan sessioilta (P-36). Säilö /Users/Shared/Claude/Matkakirja-swift.git (paljas) + työkopiot Matkakirja-swift-NS/-VS/-KS/-codex; GitHub ravelius/Matkakirja-swift PRIVATE (main peilataan). Portti: `palautus.zsh <rooli> swift:<sha> <kansio>` → palautus-swift.zsh (build+test --manifest-cache none, juna mainiin, peilaus). CODEXIN PORTTI: rooli codex, vain Sources/Palat/<Nimi>/ + Tests/<Nimi>Testit/, muu HYLÄTTY; jos Codex ei voi ajaa palautus.zsh:ta, sha postiin → PT ajaa. Varjostinketju Slang, varalla DXC + spirv-cross /Users/Shared/Claude/tyokalut/bin. Yksityiskohdat: luovutukset/pt-swift-kaista-20261213.md.
TILANNE 21.12. 00.1x (vvi@vvi.fi 87 %; PT): Swift-juna käy; linkki 0.333 ulkona 23.5x (main e0889842), VS:n iPad-ajo siitä kesken, luvut omistajalle aamulla. Roolit luovuttavat työn rajalla (PT pyysi 00.1x, rivit "LUOVUTETTU" PT:lle). NAS-siirto (PID 73701, _levy/nas-siirto.zsh) katkeaa vaihdossa → aja uudelleen, jos SIIRRETTY-riviä ei ole. PT:n luovutus: ls -t luovutukset/paatoimittaja-* | head -1.
TILANNE 19.12. 17.2x (valokuvaamoklik 96 %; PT): Swift-juna käy, Unity seis [P-261214-1]. Roolit luovuttavat työn rajalla (PT pyysi 17.2x, rivit "LUOVUTETTU" PT:lle). Avoimet: JU portin jatko (TK/20261219-portin-jatko-hylatyt-alle-20-ja-vuoro-alle-3-min-ju) ja puumallit ämpäriin; KS kanavat b6fbfed6 palautus lukolla m2VedenPuut 6 (KK 17.13), LAV latvuspinta M10; NAS-ketju karttaseppa+linnanrakentaja (_levy/nas-ketju-20261219.out) katkeaa vaihdossa → aja uudelleen. Su-iltaan ei kattoja [P-261219-1]. PT:n luovutus: ls -t luovutukset/paatoimittaja-* | head -1.
TILANNE 17.12. 07.00 (me.com 97 %; PT): KK nollautui 06.55 ja heräsi 07.00. Kuntotarkastuksen rajat päivitetty (3a7786bcff: levy 110 Gi, KK aloitus.md 25 kt, työn alla yli 24 h). JU:lle annettu 20261217-uuden-pelin-pienet-viat-nippu-4-ju (6 kohtaa, noin 5 h). KK:N PÄÄTÖKSET 06.54: VS jää M4 = a; NUI portaat liukubudjetti 0,4 M; JU keko = B. 98 %: roolit committaavat, pushaavat ja luovuttavat, ei uusia isoja ajoja eikä kansioita; 99 % = SEIS [P-261212-15].
TILANNE 16.12. 19.5x (me.com 75 %): uusin pelin versio 0.160 (JU 16.12.); klo 19 linkki eb74b08 (VS taivas B + maailman paketti eeb44ba6). Swift-juna käy (palautus-swift.zsh); Unity-juna seis [P-261214-1]. Avoimet: puut/kalusteet puuttuvat ruutukuvassa eb74b08 → todennäköisesti ruutukuvan aikaraja 20 s < mallien odotus 30 s, LAV tarkistaa; siihen asti ei paluuta eikä uutta linkkiä ja ruutukuvat --aikaraja 60 [KK:N PÄÄTÖS 16.12. 19.2x]. JU: pienet-viat-nippu (metallib ensin) annettu ennen tarkkoja laattoja A; tarkat laatat B oma kansio, odottaa A:ta. NUI: muistikansio (kulkuaineisto ja katselukartta) annettu. NS kulkija-laji33 dc80b6b hyväksytty (rajat väliaikaisia palaan 3) [KK 16.12. 18.1x]. Karttasepän NAS-siirto (nas-siirto.zsh) käynnissä; jatko PT:n luovutuksessa. Postivahdin herätykset ≤ 100/vrk -korjaus 16.12. [KK:N PÄÄTÖS 19.4x].
Osoitekirja talteen: osoitekirja-vvi-20261221.md. Edellinen versio tästä tiedostosta: siirtoprompti-arkisto-20261221.md.
KK lähettää LOPETA TYÖ rooleille rajalla; vanha PT jättää luovutuksen viimeisenä.
KK:N TILA: scratchpad/keskustelukanava/aloitus.md "## Tila" (uusin) ja tila-nyt.md uusimmat merkinnät.
PT:n uusin luovutus: ls -t luovutukset/pt-* | head -1.

## B. UUDEN PT:N JÄRJESTYS (pysyvä)
1. set_session_title "PÄÄTOIMITTAJA (Opus, medium)", effort medium, set_remote_control self true, date, git fetch origin.
   Lue CLAUDE.md, PT:n uusin luovutus (ls -t /Users/Shared/Claude/luovutukset/paatoimittaja-* | head -1) KOKONAAN, docs/tilinvaihto.md.
   Aja `node tools/kirjaa.mjs sanat --rooli PT` ja get_usage. Kortit A, B, C; tilit-ja-kiintio, nollaus-ja-luovutus, roolit-ja-viestit, juna-ja-julkaisu.
2. Tili (tilinvaihto.md 0): kirjautumisia ei tarkisteta. Käyttöraja kysytään omistajalta vain tässä [tilit-ja-kiintio 5].
3. Ajastukset (0.5): `list_scheduled_tasks`; puuttuvat (matkakirja-simu-yosiivous 0 4, matkakirja-kuntotarkastus 30 6,
   matkakirja-asennussivun-kunto 4 9,12,15,18,21) luodaan kehotetiedostoista (tools/levy, tools/kunto/ajastukset).
4. Sessiot (tilinvaihto.md 1–2): tämän tilin vanhat roolisessiot tyhjennetään ja jatketaan samoina (clear_session, list_events = 0);
   puuttuvat luodaan (kohta C), korvatut arkistoidaan. Järjestys: KK, Postivahti, roolit.
5. Id:t: `node tools/tyotavat/paivita-idt.mjs "<Rooli>=local_…" …` kuivana, sitten `--kirjoita`; tarkista osoitekirja.md, KIERROS.md,
   NOLLAUS.md, scratchpad/keskustelukanava/aloitus.md, /Users/Shared/Claude/julkaisija-tyokalut/roolit.tsv.
6. Sallinnat ja hookit: `bash tools/hooks/asenna-viestiraja-hook.sh --tarkista`, `bash tools/tyotavat/peili.sh --tarkista`.
   Lupa-asetuksia muuttaa vain omistaja omalla viestillään.
7. Vahdit: luovutuksen ENSIMMÄISENÄ-kohdan Monitorit (30 min, uusitaan). cf-vahti on launchd:ssä (launchctl list | grep cf-vahti).
   Postivahti käynnistää nollausvahdin (julkaisija-tyokalut/nollausvahti.zsh) omasta luovutuksestaan.
8. Lopuksi `node tools/tyotavat/tilinvaihto-valmis.mjs --ajastukset` (paluu 0) → `kirjaa.mjs paatos tilit-ja-kiintio --kuka PT …`
   → omistajalle yksi rivi "Tili valmis: <lukema>, KK <id>" ja sama KK:lle.
- KK:n aloitus: "Olet JOHTAJA (KK; Fable 5.2, high), session id <id>, checkout /Users/Shared/Claude/Matkakirja-fable. TILI VAIHTUI <pvm>.
  Lue heti scratchpad/keskustelukanava/aloitus.md ja toimi sen mukaan (ensimmäinen kutsu: etäohjaus päälle)."
- Roolien aloitus: /Users/Shared/Claude/Matkakirja-posti/NOLLAUS.md:n Vakioaloitusviesti, alkuun "Tili vaihtui <pvm>, aja git fetch origin".

## C. ROOLIT (malli, taso, kansio /Users/Shared/Claude/…)
JOHTAJA (KK) Fable 5.2 high Matkakirja-fable · CHAT Opus medium Matkakirja-chat (ei käskyjä, P-261206-20/21) · Postivahti Sonnet 5.5 medium Matkakirja-posti · Julkaisija Opus medium Matkakirja-julkaisija ·
Natiiviseppä Opus high Matkakirja-3d-selvittaja · Natiivi-UI Opus high Matkakirja-natiivi-ui · Pelikoodari Opus high Matkakirja-pelikoodari ·
Valoseppä Opus high Matkakirja-linssiseppa-2 · Karttaseppä Opus high Matkakirja-karttaseppa · Lavastaja Opus high Matkakirja-linnanrakentaja ·
Nähtävyysrakentaja Opus xhigh Matkakirja-nahtavyysrakentaja · Sisältökirjuri Sonnet high Matkakirja-sisaltokirjuri ·
Äänittäjä Sonnet high (lupatila auto) Matkakirja-aanittaja · TARKASTAJA Opus high Matkakirja-fable · SUUNNITTELU Fable (luovutukset/suunnittelu-aloitus.md).
Tarkista ajantasainen luettelo osoitekirjasta; lepäävät roolit vain tarvittaessa.

## D. MIKÄ EI SIIRRY ITSESTÄÄN
Siirtyy (Mac, ei tili): launchd-ajot (juna, junaportti, cf-vahti, kunto, siivous ym.), avaimet, checkoutit, työpuut, ~/.claude/settings.json,
muistit, Raamattu, lokit, luovutukset. EI siirry: roolisessiot ja osoitteet (B4–5), ajastukset (B3; vanhan tilin ajastukset eivät saa ajaa
kahdesti), PT:n Monitorit (B7), Postivahdin nollausvahti, KK:n kk-odota, etäohjaus joka sessioon (S-03), roolien taustaodotukset
(roolit käynnistävät luovutuksestaan), artefaktit ja liittimet (session_connectors_status), viikkokiintiö (get_usage).
