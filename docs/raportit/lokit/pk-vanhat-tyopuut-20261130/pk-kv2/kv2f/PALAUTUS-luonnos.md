# PALAUTUS KV2 jatkopala: seinän etäisyys ja haun rajat (PK 24.11.2026 klo XX.XX) — sha e01d04bca5 (natiivi-backup pelikoodari/kv2-jatkopala, a42c105ae:n päällä)

Tiedostot: Linssit/Ydin/Kavely/Kavelija.cs, Linssit/Ydin/Kavely/KavelyReitinhaku.cs, Linssit-testit/Testit/KavelyReitinhakuTestit.cs (MaassaKavely ja PalloKierto ennallaan).
Ajo: PKKV2F e01d04bca5 iPhone pysty, skenaario julkaisija-tyokalut/sk-taysi/pk-kv2f-e01d04bca-iphone-pysty.txt, loki /Users/Shared/Claude/proto-3d/lokit/pk-kv2f-e01d04bca5-iphone-pysty/unity.log.
ENNEN-luvut testeissä: a42c105ae:n koodi (git archive) samoilla testialueilla, ei kuva-ajoa.

SÄÄNTÖ (pala A, yhdellä rivillä): pysähdys seinän normaalin suuntaan d = (H + √(H² + 4 tan²2a · S(H−S))) / (2 tan 2a) = 8,47 m (H = 8 m katutaso + ensimmäinen kerros,
S = silmä 1,70 m, a = FovPerus/2 − 5° = 24°), katse −normaali ja nousu, joka keskittää 0…8 m (8,5 m:llä 12,6°: näkyy −0,8…9,2 m); kapealla kadulla vastapäinen
seinä − VaraM − 0,25, ja jos 0…8 m ei mahdu, maan raja 1° ruudun alareunan yläpuolelle. Katse kääntyy viimeisellä 6 m:llä (nopeuskatto kasvaa Kaari-käyrällä 2 m:n
matkalla, enintään 45 °/s suunta, 31,5 °/s nousu) ja päättyy perillä paikallaan alle 0,1°:een.

M1: (ajosta) aukio Louvren pohjoissiipi PKKV2E:n M1b-paikalta: kuvat/pk-kv2f-aukio-julkisivu.png; kapea Rue Saint-Honoré: kuvat/pk-kv2f-kapea-*.png;
tallenne kuvat/pk-kv2f-aukio-seina.mp4. Vertailu kv2-perilla-seinan-edessa.png (vain seinä, ikkunan alareuna ja sokkeli).
M2: ENNEN 0,73 m napautuksen kohdasta (PKKV2E; seinästä noin 0,9 m) | NYT aukio (ajosta) m, kapea (ajosta) m. Testit: aukio suora 8,45 m (näkyy −0,79…9,20 m),
vino napautus 8,43 m normaalin suuntaan, kapea 7 m:n katu 6,19 m (nousu 12,5°, näkyy −0,13…7,18 m: katutaso kokonaan, ensimmäinen kerros 7,2 m:iin; AVOIN 1).
M3: ENNEN 20,0 ms pisin ruutu haun aikana (PKKV2E, M1a 140,8 m; kiristys ja kokoaminen samassa ruudussa budjetin päälle) | NYT (ajosta) ms, kiristys N ruudussa.
Testi siksak 108 m, 27 välipistettä: kiristys yhdellä kertaa 11,4 ms (kylmä välimuisti) | budjetilla 20 000 / 3 ms pisin osa 3,18 ms, kiristys 1 ruudussa 2,28 ms;
budjetilla 400 kiristys 4 ruudussa, sama reitti pisteittäin.
M4: eristetty kohde (sisäpiha, kehä 150 m, 360 000 ruutua): ENNEN 278 408 solmua, 14 ruutua à 20 000, roska 0,13 Mt | NYT 20 133 solmua, 2 ruutua, roska 0,00 Mt
(tulvitus 324 ruutua, korvaava kohde talon edessä (−0,3, 9,3), sama lopputulos: lähin saavutettava ja syy "kohde eristetyllä alueella" lokissa).
Kertavaraus 7,92 Mt ENNEN = NYT (600² ruutua × 22 t; laiska vapaus tarvitsee koko ruudukon indeksit; hajautustaulu hitaampi ja roskaa tuottava → jätetty).
Avoin lista (kasa) ja tulvituksen joukko käytetään uudelleen (ei uutta listaa per haku). Viimeinen raja 250 000 solmua (testi 30 000:lla: "haku rajattu").
M5: (b) kehän yli 170 m: ENNEN 2,80…2,80 m/s (1,0 ×) | NYT 4,67…4,76 m/s (1,7 ×; katto koko matkasta, kehän siirrot pitävät sen); testi alarajalle ≥ 1,6 ×.
(a) uusi kohde 1,5 m ennen kulmaa, haku 35 ruutua (testin budjetti 60): osumia 0, pienin väli 1,50 m, perillä uudessa kohteessa; vanha reitti jatkuu haun ajan,
ilman vanhaa reittiä haluttu nopeus 0 (kavely-jousi hiipuu kuten tapin päästössä). ENNEN: vakiobudjetilla (20 000) haku ei kestänyt ruutuja tässä testissä
(0 ruutua), joten ENNEN-osumaa ei synny testissä; koodissa ENNEN haluttu nopeus jatkui sokkona (Kavelija.cs a42c105ae :425).
M6: KavelyReitinhakuTestit 15/15 (11 + JulkisivuNakyyAukiollaJaKapeallaKadulla, KiristysViipaloituBudjettiin, EristettyKohdeEiKayKokoRuudukkoa,
UusiKohdeHaunAikanaEiOsuSeinaan; SeinanNapautusKohdeSeinanEdessa ja SeinanNapautusYlhaaltaVieSeinanEteen päivitetty uuteen sääntöön, KehanUlkopuolelle…
sai alarajan), JalanTestit 8/8, KavelyTestit 11/11, MuseoKavelyTestit 8/8; Linssit (koko) N/N; unity-tarkistus 0 virhettä, liikevahti ok; kaupunkien nimiä koodissa 0.
ÄLÄ RIKO: tappi-, veto- ja näppäinkävely ennallaan (ohjausluvut koskematta), museo ei käytä Kavelijaa, vanhat testit vihreinä.
AVOIMET: (1) kapea katu (7 m): 8 m julkisivu ei mahdu 58°:een 6,2 m:stä (tarvitsisi 61°); nyt katutaso etusijalla (0…7,2 m). Ehdotus KK:lle: hyväksy, tai
perillä kiikari 58 → 62° hetkeksi. (2) H3 b: katto nostettu (ei pyydetä päätöstä).
