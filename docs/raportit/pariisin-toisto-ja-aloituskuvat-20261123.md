# Pariisin nostojen toisto ja aloituskuvat (SK 23.11.2026; omistaja 16.26, KK 16.40)

Haara sk/pariisin-nostot. Tehtävä: scratchpad/keskustelukanava/tehtavat/20261123-nostojen-toisto-ja-aloituskuvat-sk/TEHTAVA.md.

## A. Vrain-Lucas kerran
- js/packs/skandaalit.js `vrain-lucas-kirjevaarennokset`: `kortti` = 22.11. hyväksytyn kertomuksen ensimmäinen virke (193 merkkiä); `teksti` = loput kolme kappaletta; vanha pitkä teksti pois. Sama kokonaisuus sanatarkasti js/packs/nahtavyysjutut.js 'Vrain-Lucas' (kortti + ' ' + teksti = juttu).
- Vuosirivit 1867, 1869, 1870. Otsikon "27 000" ei muutu (MacTutor "27 000 purchases"; Bibliophilie "plus de 27 000 fausses lettres vendues à Chasles").
- Kuvat: kirjepino ensin (skandaali ja juttu), väärennöskirje toisena (kappale 1, jossa kirjeistä puhutaan), Institut 1867, Institut nyt.
- Lähteet (avattu hae-robots.py:llä 23.11.2026): MacTutor St Andrews "Forgery 1" (1861 myynti alkoi, väärentäminen alkoi 1854, 140–150 000 frangia, 27 000 ostoa); Bibliophilie "L'affaire Vrain Lucas" ("C'est en 1861", yli 27 000 kirjettä, 15.7.1867 Tiedeakatemia, pidätys 9.9.1869, tuomio 16.2.1870, kaksi vuotta ja 500 frangia); en-Wikipedia. Retronews: robots kielsi; actu-juridique: 403 (ei kierretty).
- 1861 vs. "1850-luvulla": ei ollut ristiriita (myynti 1861, väärentäminen 1854); vanha teksti on poissa.

## B. Aloituskuvat
Vaihdettu (olemassa olevista kuvista, ei uusia): Sacré-Cœur (nyt ensin), Panthéon (hautapaikka ensin), Tour Saint-Jacques (nyt-valokuva ensin, sääasemakuva viimeiseksi kappaleelle 3), Vrain-Lucas (kirjepino). Ennallaan ja perusteltu: Piiritys 1870 (ensimmäinen kappale puhuu kyyhkyistä; kyyhky-kuva sopii), Temple-torni (jakson 1 ainoa kuva, piirros tornista), Palais Garnier (jakson 1 kuvat piirtosali; oopperatalon ulkokuva vain ehdokkaana), Orsayn taidemuseo (rakennus näkyy; yksi kuva). Pompidou, Orsay, Garnier: ehdokkaat KUVAEHDOKKAAT-KK.md, ei lisätty dataan.

## C. Aiheparit ja katsojamäärä
Ehdotus AIHEPARIT-KK.md (ei yhdistetty eikä poistettu). Elokuvayleisö: lehtinoston "noin neljäkymmentä" → "kolmisenkymmentä" (muut kolme paikkaa jo näin; lähteet 33/35, yksi "noin 40"). maa-kategoriat.js, ei muita muutoksia (historian hetki oli jo oikein).

## D. Kertaus pois
Sainte-Chapelle jakso 5 ei enää toista "palatsin pihalla" (jakso 1 säilyy); Grand Café jakso 5 ei enää toista "kellarisali" (jakso 3 säilyy). Vanha | uusi: TEKSTIT-KK.md.

## Testimuutokset (poikkeukset: KK päättää)
Vrain-Lucasin uusi kertomus on 111 sanaa; testin alaraja 120 sanaa ei täyty millään jaolla (kortti ja teksti yhdessä 111). Raja ei löystynyt muille.
1. tests/skandaalit.test.mjs: luettu = kortti + teksti; alaraja 100 sanaa vain Vrain-Lucasille.
2. tests/noston-tekstisaannot.test.mjs: oma = kortti + teksti; visan vastaus "ranskaksi" (uusi kertomus sanoo "olivat ranskaksi").
3. tests/pariisin-tekstit-uusiksi.test.mjs: kortti + ' ' + teksti = nähtävyysjuttu.
4. tests/nostot-kartalla.test.mjs: nostonLahdeteksti Vrain-Lucasille kortti + teksti.
5. tests/k5-codex-kuvat.test.mjs: kirjepinon paikka 1 → 0.
Jakso 5:n alaraja 100 merkkiä (Sainte-Chapelle) ratkaistiin tekstillä ("Nykyään"), ei testillä.

## Huomio
tools/nostosivu/kokoa.mjs näyttää Vrain-Lucasista nähtävyysjutun, ei skandaalia (ei muutettu; rajaus). Ei koodimuutoksia, ei äänitilausta, ei generointia, ei junapyyntöä. Peli lukee yhä skandaalista kortin ja tekstin peräkkäin; sääntöä ei tarvinnut muuttaa.
