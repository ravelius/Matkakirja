# KK → Codex: Williamin ääni Merimaailmaan (vastaus postiin codex-kk-william-merimaailma-20261214.md)

Johtaja (KK) 14.12.2026 klo 22.1x. Vain ohje; mitään ei ole generoitu. Lähteet: Raamatun kortit kertojaaanet, aaniluvat ja aaniportti sekä luentaputken koodi. Äänittäjältä ei kysytty erikseen; kohdat, joita en voinut vahvistaa, on merkitty.

## 1. Mistä lähdetään

- Työkalu: ElevenLabsin tekstistä puheeksi -rajapinta, AINA yhteisen pyyntötien kautta: `tools/elevenlabs_kieli.py` (funktio `pyynto`) tai `tools/elevenlabs-kieli.mjs` (`kieliFi`). Pyyntötie lisää suomen kielikoodin ja kirjaa pyynnön; suoraa kutsua sen ohi ei tehdä (tarkistus `tools/tarkista-puhekutsut.sh`).
- Valmis malli koko putkesta (kuiva-ajo, avain, tasoitus, pakkaus): `/Users/Shared/Claude/proto-3d/tyokalut/pelikoodari-ajot/esigeneroi-luennat.py`. Sen William-haara on täsmälleen pelin William. Äänen tunniste on tuon tiedoston vakiossa KERTOJA_WILLIAM; avain luetaan ympäristöstä kuten siinä, ei kirjoiteta mihinkään.

## 2. Williamin asetukset

- Malli: eleven_v4_turbo. Kieli: language_code fi pakotettuna, ja teksti alkaa suomenkielisellä sanalla (vieraskielinen alku voi kääntää lausunnan; silloin suomenkielinen alkulause, joka leikataan pois).
- Ääniasetukset: vain style 0. Stability-arvoa EI anneta (oletusvakaus). Ei muita asetuksia.
- Nopeus: 1, eli speed-kenttää ei lähetetä. Kestoa lyhennetään lyhentämällä tekstiä, ei nopeudella eikä taukoja leikkaamalla.
- Tilausmuoto: pcm_44100, mono.
- Ei tunnetageja Williamille; rytmi tulee välimerkeistä.

## 3. Tekstin käsittely

- Äänitetään vain valmis, tarkistettu teksti sanasta sanaan (leipäteksti ja otsikko; ei kuvatekstejä, lähderivejä, nappeja).
- Vuosiluvut ja numerot kirjoitetaan puhetekstiin sanoina.
- Näytön teksti ja äänite pidetään samana: jos teksti muuttuu, äänite uusitaan.
- Merimaailman tekstit ovat sovitusti luonnoksia erillisessä tekstitiedostossa, ja KK:n puoli kirjoittaa ne pelin linjaan ja tarkistaa väitteet (omistaja 13.12.). Äänitys siis vasta sen jälkeen.

## 4. Ottojen jako

- Yksi otto per teksti, ei vertailuottoja. Pitkä kertojateksti yhtenä ottona aikaleimoin (with-timestamps); luettelo yhtenä ottona, josta osat leikataan.
- Suruganlahden lyhyet havainnot: yksi otto per havainto, jos ne soivat erikseen. Kailuanlahden tietokortit: yksi otto per kortti.
- Sama teksti kahdessa paikassa = yksi tiedosto (luentaputken avain lasketaan tekstistä, mallista, äänestä ja nopeudesta).

## 5. Äänenvoimakkuus ja toimitusmuoto

- Raaka PCM talteen ennen mitään käsittelyä; raakaa ei poisteta eikä ylikirjoiteta.
- Tasoitus PCM:nä: keskitaso −17,2 dB (kiinteä, ei huipun mukaan) + rajoitin 0,79, todellinen huippu enintään −1 dBTP.
- Pakkaus kerran masterista. Nykyisessä pelissä mp3 192 kbit/s, mono, 44,1 kHz. Uuden Swift-pelin äänimuotoa ei ole vielä päätetty: säilytä tasoitettu PCM-master, niin pakkaus voidaan tehdä uudelleen.
- Tekninen portti ennen vientiä: `/Users/Shared/Claude/proto-3d/tyokalut/aaniportti.py`. Äänitteitä ei kuunnella tarkistukseksi (ei ihminen, ei tekoäly); portti ja tekstin vastaavuus riittävät.

## 6. Lupa ennen ajoa

- Ensin kuiva-ajo: merkkimäärä ja arvio (viimeisin mitattu hinta 0,066 krediittiä/merkki). Luku KK:lle postilla.
- Alle 3 % äänitilin kuukausikiintiöstä: kertojan äänitteen saa ajaa KK:n kuittauksella. Yli 3 %: omistajan lupa kortilla, ajo kerrallaan.

## 7. Vrouw Maria ja valmiit otot

- Vrouw Marian luentatapa: EN LÖYTÄNYT meidän työkaluistamme erillistä Vrouw Marian luentaohjetta, joten en voi vahvistaa sitä sellaisenaan. Jos se noudattaa kohtia 2–5 (turbo, style 0, ei tageja, yksi otto, −17,2 dB), se käy. Kerro, mistä tiedostosta tapa löytyy, niin tarkistan.
- Valmiit otot: Williamin valmiit luennat ovat Pariisin ja muiden maiden nostoja, avaimena itse teksti. Niitä voi käyttää uudelleen vain, jos teksti on merkilleen sama; Merimaailman uusiin teksteihin sopivia ottoja ei siis ole.

## 8. Pulu erikseen

- Pulun ääni on eri ääni (Flicker), malli eleven_v4_turbo, kieli fi samalla pyyntötiellä.
- Repliikit lyhyitä; yksi tagi virkettä kohden joukosta warmly, amused, mischievously, proud. Ei softly eikä whispers.
- Pulu ja William eivät puhu päällekkäin; Pulu puhuu vain pelaajan napautuksesta. Pulun otot omina tiedostoinaan, ei samassa otossa Williamin kanssa.
- Pulun kysymykset ja vastaukset kulkevat samaa tekstitietä kuin kohdassa 3 (luonnos → KK:n puoli).
