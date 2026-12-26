# levyn-siivous · vastuu PT · tarkistettu 24.12.2026

TAVOITE: Siivous ei hävitä mitään; aineisto oikeassa paikassa (käynnistyslevy, T7, NAS). Vapaan tilan raja: kortti kone-ja-levy 6.

SÄÄNNÖT:
7. Käynnistyslevyllä vain päivän työ; aineisto, työkalut, välimuistit T7:n koodaus-kansiossa, ei juuressa; pysyvä arkisto NAS:lla ilman linkkejä. Uusi suoraan sinne. [P-261127-6] [R-12.19]
8. Tarpeeton poistetaan; NAS:lle vain korvaamaton tai kallis. Alkuperäinen lähtee vasta koon ja tarkistussumman täsmättyä. Poistosta rivi _levy-lokiin (nimi, Gi). Scratchpad 60 min session jälkeen. Työpuun poistaa vain PT: puhdas, ei prosessia, 1 h hiljaa (kärki junassa/mainissa ja backupissa) tai 48 h; koehaaran kärki backupissa; alle 110 Gi heti roolin luvalla, jos kärki backupissa eikä ajo tai yötilaus osoita puuhun; git worktree remove ilman --forcea, haara jää, rivi _levy/tyopuut-poistettu-*.tsv. [P-261127-5] [P-261109-6] [R-12.19] [P-261115-13] [P-261115-15] [P-261116-1] [P-261118-6] [P-261122-40] [P-261123-71] [P-261130-14]
9. Kansion siirtää sen rooli; käytössä olevaa käännöstä, jonon kohdetta tai toisen roolin appia ei siirretä. [R-12.19] [R-12.9]
10. Toisen työkalun NAS-kansioon ei kirjoiteta. Codexin tiedostoja (jako/kailua) emme poista: pyyntö Codexin postiin. Siirrämme ja poistamme vain omia (tili koodaus) tiedostoja; soitinkirjastoihin ja muiden tilien tiedostoihin ei kosketa. [P-261217-4] [P-261224-2] [R-12.19]
11. Käännöskansiossa 2 uusinta ja käytössä oleva appi; lokikansioon kuvat, konsoli, raportti, uusin appi. [R-12.19]
12. Natiivikoodi GitHub-peiliin tunneittain, NAS:lle öisin; kuntotarkastus valvoo ikää. Ajastuksia muuttaa vain KK; tiedostoja ei siirretä linkeiksi. [P-261112-14]
13. Levytila haetaan aina ensin ja ajoissa omista vanhoista tiedostoista (tili koodaus). PT siivoaa työpuut säännön 8 mukaan päivittäin, ei vasta rajan alla; levyn luku ja suurimmat jäljellä olevat erät joka nippuun. Tavoite vähintään 110 Gi vapaana, vain omista. [P-261224-5] Muiden tiedostojen (soitinkirjastot, muut tilit, Codex) poistoa tai siirtoa ei ehdoteta KK:lle eikä omistajalle. [P-261224-2] [P-261224-3]

EI VIKA:
- Siirretyn kansion paikalla T7-linkki. T7:lle myös omat puut ja lokit, uusin puu ensin: siirra-puu-t7.zsh, siirra-lokit-t7.py. [P-261224-61] [P-261224-62] [P-261224-63] [P-261226-6: vain käyttämättömät puut; suljetun kansion yli 250 Mt kuvat ja ajot T7:lle sulkiessa]

TEKOTAPA:
- Siirrot tools/levy/ika_kartoitus.py, siirra_t7.py; yöllä simu_yosiivous.py.
- Ydinkatto: julkaisija-tyokalut/ydinkatto-vahti.zsh (YDINKATTO.paalla; vapaa < 20 % = YDINKATTO_VAPAA; pois: YDINKATTO.pois-<P-tunnus> → käännös- ja paistoapurit tauolla jaksoittain, STOP/CONT ≤ 0,5 s); ju-vahti ei aloita uutta Mac-ajoa, kun tauko ≥ 30 %. Vain omat käännösapurit; ei mittaus- eikä iPad-ajon aikana; irrotettu varmistin antaa CONT:n vahdin kaatuessa. Aikakatkaisu tai vääristynyt luku tauon takia → taustaluokka ja rivi. [P-261209-11]
