# PALAUTUS KV2 napautuskävely reittiä pitkin (PK, LUONNOS 24.11.2026; M1b/M1c odottavat PKKV2E:tä) — sha a42c105ae

Haara natiivi-backup pelikoodari/kv2-napautuskavely (työpuu /Users/Shared/Claude/wt/pk-kv2). Commitit: 10fedbf1c3 (reitinhaku, tapin vauhti,
uusi kohde, säde seinään), e3bc8963af (komento), d41ea69a25 (väljyys 2,5 m), 2bb66d6f05 (juna 224 + kehän ulkopuolelle), a42c105ae (seinän
napautus horisontin yläpuolelle, reittiriville pienin väli esteisiin).

## M1 silmin (KK 12.42 jako M1a–M1d)
- M1a reitti rakennuksen takaa: PKKV2C (2bb66d6f0, iPhone pysty): reitti 157,9 m (suora 69,6 m), 8 välipistettä, perillä 0,09 m reitin päästä,
  ei seinän läpi. Lokit proto-3d/lokit/pk-kv2c-2bb66d6f0-iphone-pysty.
- M1b seinän napautus → seinän eteen: PKKV2E [TÄYTÄ: tallenne, loki "säde pysähtyi"/"seinään", perillä X m seinästä].
- M1c uusi kohde kesken kävelyn: PKKV2D loki "uusi kohde kesken kävelyn (9,9 m kuljettu, vauhti 2,80 m/s säilyy)"; tallenne PKKV2E [TÄYTÄ].
- M1d veto keskeyttää: PKKV2D (KK katsoi), pk-kv2d-m1d-veto.mp4.

## M2 luvuin
| napautus | reitti / suora m | välipisteitä | haku ms | estettyjä | perillä m | kesto s | keskivauhti m/s |
|---|---|---|---|---|---|---|---|
| M1a (PKKV2C) | 157,9 / 69,6 | 8 | 78,4 (25 ruudussa, pisin osa 4,8) | 0 | 0,09 | 38,2 | 4,13 |
| M1c (PKKV2D) | 64,5 / 44,4 → 35,7 / 35,7 | 6 → 0 | 81,1 → 0,2 | 0 | [TÄYTÄ] | | 2,80 |
| M1b, M1c (PKKV2E) | [TÄYTÄ] | | | | | | |
Pisin ruutu haun hetkellä 20,0 ms (raja 20). ENNEN | NYT suurin keskivauhti 100 m:n napautuksella ~17 | 2,8 m/s (yli 100 m enintään 2×: PKKV2C 158 m 4,13 m/s).
HUOM: kehän yli (napautus kehän ulkopuolelle) vauhti pysyy 2,8 m/s, joten KK:n "pitkällä enintään 2×" ei toteudu kehän yli kuljettaessa.
Pienin väli esteisiin (a42c105ae, reittirivi) PKKV2E [TÄYTÄ].

## M3 testit (wt/pk-kv2/lokit/pk-kv2e)
KavelyReitinhakuTestit 11/11: ReittiKiertaaLmuotoisenTalon, EiReittiaLahinSaavutettavaJaSyy, UusiNapautusVaihtaaKohteenIlmanPysahdysta,
VetoJaTappiKeskeyttavat, SeinanNapautusKohdeSeinanEdessa, SeinanNapautusYlhaaltaVieSeinanEteen, KehanReunanKohde, KehanUlkopuolelleKehaSeuraaJaPerille,
ReittiPysyyValjanaJaKapeastaPaasee, KeskivauhtiTapinVauhdilla, HakuRuuduittainEiPysaytaRuutua (reitillä 0 estettyä ruutua testeissä).
Linssit 2957/2958 (ainoa FAIL KatuNauhatTestit.KsKy2KatupisteetEivatOleOsia = vanha data, ei KV2), Peli 1161/1161, unity-tarkistus 0 virhettä.
Kaupungin nimiä koodissa 0 (Louvre vain kommentissa, KavelyReitinhaku.cs:14).

## M4 ÄLÄ RIKO
JalanTestit 8/8 (NapautusKavelyEnintaanKuusiSekuntia → NapautusKavelyTapinVauhdilla: tehtävän mukainen muutos), KavelyTestit 11/11,
MuseoOsoitusTestit 23/23, MuseoKavelyTestit 8/8. Liike- ja kameravahdin lähtötaso: PKKV2E pehmeysvahti [TÄYTÄ].
Altaan/pyramidin reunan läpikulku (PKKV2B) = NS:n KulkuKartta.Rasteri, ei KV2. Huntu = talolaatikko + lähimalli päällekkäin (NS/KS).
