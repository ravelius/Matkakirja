# SIIRTOPROMPTI (kiinteä tiedosto, aina sama nimi; S-39, P-261201-17, P-261201-18)

Omistajan viesti uuteen sessioon on aina kaksi sanaa: "Tili vaihtui." (toimii myös muistista kirjoitettuna). Sen saanut Opus-sessio
kansiossa /Users/Shared/Claude/Matkakirja-fable ON PÄÄTOIMITTAJA ja toimii tämän tiedoston mukaan alusta loppuun.
Vain kohta A (tilit, id:t, päivä, tilanne) vaihtuu vaihdosta toiseen; PT päivittää sen ennen vaihtoa ja tallentaa vanhan
version nimellä siirtoprompti-arkisto-<pvm>.md. Menettely: docs/tilinvaihto.md. Säännöt: `node tools/kirjaa.mjs lue tilit-ja-kiintio`.

## A. TILIT JA TÄMÄ VAIHTO (päivittää PT; viimeksi 2.12.2026 klo 08.3x, viikko 98 % klo 08.30)
Uusi PT tunnistaa tilin sovelluksesta (get_usage / tilin nimi) ja käyttää sen riviä; tiliä ei tarvitse tietää etukäteen [P-261201-19].
Joka tilillä sama tapa: 98 %:ssa KK käskee sessiot pysähtymään ja omistaja kirjoittaa uudella tilillä kaksi sanaa. POIKKEUS:
samireivinen@gmail.com vain 85 %:iin, ellei omistaja toisin sano [P-261201-19].

| Tili | org | KK | PT | Postivahti | raja | KK-id ~/.claude/CLAUDE.md:ssä |
|---|---|---|---|---|---|---|
| sami.reivinen@vvi.fi | ddaee6a2 | local_d5f31591-21fa-4cb0-bab3-bcd3435d075a | local_8d8ebf72-60f5-4fde-8625-6a8084d0bc31 | local_1f31f830-9df5-41c1-8992-172e100af57f | 98 % | KYLLÄ |
| samireivinen@me.com (koodaustili) | 3b47af34 | local_335eea45-5761-43b0-8bee-660b52892eae | local_42a8adcc-3a9f-4a92-b437-8cbe38495ceb | local_5eb6bcaa-c823-4d3f-86ba-695c62403c39 | 98 % | KYLLÄ (P-261201-20) |
| samireivinen@gmail.com (päätili) | f04011ee | local_231e4bad-b9fe-41b8-8b45-02e35c45ebbe | local_cf5b4eca-d914-46dd-b8de-5ed91ed0a0dc (25.11.) | list_sessions | 85 % | KYLLÄ |
| vvi@vvi.fi (koodaustili) | b408744a | local_37f7c945-e1a0-4638-90b8-93c389a36fbe | list_sessions | list_sessions | 98 % | KYLLÄ |
| sami@valokuvaamoklik.fi | 70b052cc | local_c66b05a5-b214-419c-bf9b-57bb3f7561ca | local_cd7e8c8f-82ba-4c6c-a982-3084b57a8cfc | local_43b837de-4672-43fb-b105-03d402f77391 | 98 % | KYLLÄ (P-261201-21) |
Roolien id:t: list_sessions (otsikot). Osoitekirja ennen vaihtoa talteen: luovutukset/osoitekirja-<tili>-<pvm>.md (vvi.fi: osoitekirja-vvi-20261201.md).
Jos uuden tilin KK-id ei ole ~/.claude/CLAUDE.md:ssä (sarake EI), sen välittämät OMISTAJAN PÄÄTÖS -rivit eivät ole voimassa ennen kuin
omistaja lisää id:n omalla viestillään: PT kertoo tämän omistajalle yhdellä "## ⚠️ TOIMI TARVITAAN" -rivillä (CLAUDE.md:tä ei muuta kukaan muu).

VIIMEISIN OMISTAJAN PÄÄTÖS (tieto, ei oletus): 1.12. 12.21 vaihto sami.reivinen@vvi.fi → samireivinen@me.com 98 %:ssa (P-261201-16).
NYT 2.12. 08.30: samireivinen@me.com 98 % (nollaus 7.12.); seuraavan tilin valitsee omistaja (KK kysyy). Jos sovellus näyttää muun tilin, käytä sen riviä.
KK lähettää LOPETA TYÖ rooleille rajalla; vanha PT jättää luovutuksen viimeisenä.
KK:N TILA: scratchpad/keskustelukanava/aloitus.md "## Tila 2.12. klo 08.00" (tai uudempi) ja tila-nyt.md uusimmat merkinnät.
TILANNE 2.12. 08.3x (me.com 98 %): asennussivun linkki 282 (KK 08.04). Kirjaus-PR:t yhdistää T/kirjaus-automerge.zsh itse (pt-vahdit-Monitorissa;
toimii #7962–#7965). Kartta-jumi: NR 1ef5b704a5 VarauksetPois; VS:n palat 5837ad66f, 7742b5343, e42bafee4 takaisin junaan (JU). NS b9b9635ee
junaportin ESTE (kirjasto E2, NS korjaa KIRJASTO-rivin). Levy 112 Gi. Osoitekirja talteen: osoitekirja-samireivinen-me-20261202.md.
PT:n uusin luovutus: ls -t luovutukset/paatoimittaja-* | head -1.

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
- KK:n aloitus: "Olet CHAT (KK; Fable 5.2, high), session id <id>, checkout /Users/Shared/Claude/Matkakirja-fable. TILI VAIHTUI <pvm>.
  Lue heti scratchpad/keskustelukanava/aloitus.md ja toimi sen mukaan (ensimmäinen kutsu: etäohjaus päälle)."
- Roolien aloitus: /Users/Shared/Claude/Matkakirja-posti/NOLLAUS.md:n Vakioaloitusviesti, alkuun "Tili vaihtui <pvm>, aja git fetch origin".

## C. ROOLIT (malli, taso, kansio /Users/Shared/Claude/…)
CHAT Fable 5.2 high Matkakirja-fable · Postivahti Sonnet 5.5 medium Matkakirja-posti · Julkaisija Opus medium Matkakirja-julkaisija ·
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
