TÄMÄ VAIHTO 15.12.2026 klo 21.5x [OMISTAJAN PÄÄTÖS 15.12. 21.44, P-261215-8: "Vaihdetaan tili samireivinen@me.com. Ei näytä tulevan resetiä tänään"]: seuraavan rivin 03.01-odotus EI koske tätä vaihtoa; aloita heti.
ENNEN KUIN LUET MITÄÄN MUUTA [omistaja 13.12. 23.29, KK 23.29]: jos kello on alle 03.01 (myös illalla klo 12.00–24.00: odotetaan seuraavaan 03.01:een, jolloin tili nollautuu), aja YKSI komento taustalle (Bash, run_in_background: true), joka nukkuu klo 03.01 asti, ja lopeta vuoro heti; älä lue tiedostoja, älä lähetä viestejä. Jatka tätä aloitusta vasta, kun komento herättää. Komento (laskee sekunnit itse): `t=$(date -j -f "%Y-%m-%d %H:%M:%S" "$(date +%Y-%m-%d) 03:01:00" +%s); n=$(date +%s); [ $n -ge $t ] && [ $(date +%H) -ge 12 ] && t=$((t+86400)); [ $t -gt $n ] && sleep $((t-n)); echo "HERÄTYS $(date +%H.%M): jatka aloitusta"`

# SIIRTOPROMPTI (kiinteä tiedosto, aina sama nimi; S-39, P-261201-17, P-261201-18)

Omistajan viesti uuteen sessioon on aina kaksi sanaa: "Tili vaihtui." (toimii myös muistista kirjoitettuna). Sen saanut Opus-sessio
kansiossa /Users/Shared/Claude/Matkakirja-fable ON PÄÄTOIMITTAJA ja toimii tämän tiedoston mukaan alusta loppuun.
Vain kohta A (tilit, id:t, päivä, tilanne) vaihtuu vaihdosta toiseen; PT päivittää sen ennen vaihtoa ja tallentaa vanhan
version nimellä siirtoprompti-arkisto-<pvm>.md. Menettely: docs/tilinvaihto.md. Säännöt: `node tools/kirjaa.mjs lue tilit-ja-kiintio`.

## A. TILIT JA TÄMÄ VAIHTO (päivittää PT; viimeksi 15.12.2026 klo 21.5x, vaihto tililtä sami.reivinen@vvi.fi ddaee6a2 (98 %, SEIS 21.44) tilille samireivinen@me.com 3b47af34 [OMISTAJAN PÄÄTÖS 15.12. 21.44, P-261215-8], EI päätili f04011ee; KK = local_335eea45-5761-43b0-8bee-660b52892eae, roolien id:t osoitekirja-me-20261209.md (tarkista list_sessions); vvi.fi nollautuu ma 21.12. klo 03.00)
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

VIIMEISIN OMISTAJAN PÄÄTÖS: 15.12. 21.44 (P-261215-8) "Vaihdetaan tili samireivinen@me.com. Ei näytä tulevan resetiä tänään". SITÄ ENNEN: 15.12. 20.02 (P-261215-7) puut uudestaan kerralla kunnolla, laji paikan mukaan, piirtotapa tutkitaan ensin (ProcThreeTree); 15.12. 18.07 Pariisin korkeuskerroin 2 → 1 ja "Sillä ei väliä" (seuraava tili). 14.12. 00.15 (P-261214-2) uusi Swift-peli omana rivinään asennussivulle; JU tekee app.matkakirja.uusi:lle ad hoc -jakeluprofiilin (ei ASC, TF, maksuja). SITÄ ENNEN: 14.12. 00.10 (P-261214-1) "Kannattaako vanhaa versiota enää kehittää tai mitata? Tehdään vain uutta nyt" → Unity-peli SEIS. 13.12. 23.33 tunniste app.matkakirja.uusi (JU rekisteröi). 13.12. 23.29 tauko klo 03.01:een (rivi 1). 13.12. 23.24 (P-261213-39) "Sinun piti käyttää tili loppuun ensin": tili 99 %:iin, vasta sitten SEIS ja siirtoprompti (oikaisi P-261213-38:n tulkinnan, 23.02 "Vaihdan tilin…"). 12.12. 20.26 (P-261212-15) "voitte jatkaa 99% asti".
CHAT-SESSIO [P-261206-37, omistaja 6.12. 23.23 "Sinun sessiota ei ole muilla tileillä. Ne voisivat itse luoda sen käyttäen kone ohjausta."]: uudella tilillä PT luo CHAT-session itse aloituksessa (start_session: Opus, medium, cwd /Users/Shared/Claude/Matkakirja-chat, aloitusviesti "Lue /Users/Shared/Claude/luovutukset/chat-aloitus.md"), id osoitekirjaan ja roolit.tsv:hen (paivita-idt.mjs). ~/.claude/CLAUDE.md:n CHAT-id-rivin muuttaa VAIN omistaja: PT kertoo rivin hänelle CHAT:n kautta päivällä (ei yöllä, S-44).
NOLLAUSAJAT [KK 13.12. 22.40]: päätili f04011ee nollautuu ma 14.12. klo 09.00; sami.reivinen@vvi.fi ddaee6a2 nollautuu ma klo 03.00 (21.12.; PT 14.12. 03.1x); samireivinen@me.com 3b47af34 nollautuu ma klo 17.00 (21.12.; PT 15.12. 21.5x); muiden tilien ajat kirjaamatta → uusi PT kirjaa kohdetilin nollausajan (get_usage) docs/tilinvaihto.md:hen ja tähän riviin.
UUSI PELI SWIFTILLÄ (P-261213-28…38; KK:n aloitus.md PÄÄTÖKSET 63–68): peli tehdään alusta Swiftillä + välikerroksella (P-30/-31), valikot ja teksti omalla piirrolla (P-33), 60 fps alaraja (P-34), Codex tekee omia palasia (P-35, kohta 66 ja 68), CHAT kysyy suoraan sessioilta (P-36). Säilö /Users/Shared/Claude/Matkakirja-swift.git (paljas) + työkopiot Matkakirja-swift-NS/-VS/-KS/-codex; GitHub ravelius/Matkakirja-swift PRIVATE (main peilataan). Portti: `palautus.zsh <rooli> swift:<sha> <kansio>` → palautus-swift.zsh (build+test --manifest-cache none, juna mainiin, peilaus). CODEXIN PORTTI: rooli codex, vain Sources/Palat/<Nimi>/ + Tests/<Nimi>Testit/, muu HYLÄTTY; jos Codex ei voi ajaa palautus.zsh:ta, sha postiin → PT ajaa. Varjostinketju Slang, varalla DXC + spirv-cross /Users/Shared/Claude/tyokalut/bin. Yksityiskohdat: luovutukset/pt-swift-kaista-20261213.md.
TILANNE 15.12. 21.5x (vvi.fi 98 %; SEIS kaikille 21.4x [P-261215-8]: KS, NS, PK, JU, Tarkastaja, Postivahti, SUUNNITTELU, VS, LAV, NUI, CHAT; PT:n Monitorit pysäytetty 21.4x, uusi PT käynnistää ne aloituksessa; Swift-portti ei käynnissä; T7-siirto ei käynnissä): uusin pelin versio 0.123 asennussivulla (KK 20.05: Pariisin korkeudet todellisiksi, maa terävämpi, suojatiet). Puuselvitys P-261215-7 tehty 20.55; KK:N PÄÄTÖKSET 20.52 scratchpad/keskustelukanava/suunnitelmat/vastaus-20261215-puut-uudestaan.md lopussa (koe 0 VS:lle ensin, kansio SUUNNITTELULTA tilinvaihdon jälkeen). T7-siivous: poistettu 273 Gi, NAS:lle 38 + 105 Gi (openfreemap 18.20), 6 siirtoa aloittamatta (PT:n luovutus). Main (Swift) 0e870ccda+ (NS eb3ca6126).
Osoitekirja talteen: osoitekirja-vvi-20261215.md (+ -2150). Edellinen versio tästä tiedostosta: siirtoprompti-arkisto-20261215-2150.md.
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
