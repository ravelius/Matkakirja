# agentit-ja-komennot · vastuu PT · tarkistettu 21.12.2026

TAVOITE: Työ etenee rinnakkain ilman lupaikkunoita, kadonneita muutoksia ja kaatuneita ajoja.

SÄÄNNÖT:
1. Rajattu tehtävä delegoidaan, kun se säästää kokonaiskäyttöä; aivan pientä ei. Vaativa harkinta, työnjako ja tarkistus jäävät roolille. [R-7.11]
2. Apulaisen haku- ja lukutyö aina Sonnetilla; Opus vain koodin kirjoitukseen ja tarkastukseen. Versio 5.6. [P-261221-19] Johtajan, Tarkastajan ja SUUNNITTELUN laaja luku ja kuva-arkit omille LUKIJA-sessioille (Sonnet), ei apulaisille. [R-1.1] [R-7.12] [P-261202-18] [P-261207-49] [P-261207-62]
3. Roolilla ≤ 3 apulaista rinnakkain (selain tai käännös ≤ 2, CI:n aikana ei selaimia); selvärajaisen erän parvessa ≤ 8. [R-7.12] [R-12.14] [R-7.10]
4. Tehtävänannossa ovat komentosäännöt, polut ja tuloksen muoto (≤ 20 riviä ja polut; tulosteet tiedostoon, komentoihin aina cut -c 1-300 ja head); palaa ennen 200 k:n kontekstia. Ensimmäinen kirjoitus ≤ 150 riviä, loput osina. [R-7.12] [R-13.46]
5. Apulainen ei käytä simulaattoreita, käännöspalvelua eikä tuotannon workeria, ei poista eikä avaa PR:ää. Rooli todentaa ja julkaisee. [R-7.12] [R-12.1]
6. Mikä onnistuu Macilla, ajetaan Macilla; GitHubin työnkulut vain PR:n porttiin ja Macille mahdottomaan. [R-12.4]
7. Ei cd:tä eikä komentoketjuja, haut rajattuun kansioon. Lupakysely on jumi: viesti PT:lle, ei kiertoa. [R-12.9] [R-7.25]
8. Yli 10 minuutin ajo käynnistetään omaan prosessiryhmäänsä lukolla ja pid tallennetaan. Lopetus vain kill <oma pid>; pkill ja killall kielletty. [R-12.9] [R-12.4]
9. Toisen ohjelman lukema tiedosto kirjoitetaan väliaikaisena ja vaihdetaan paikalleen; suoritusoikeus säilyy, committiin ei oikeusmuutoksia. [R-7.40] [R-12.9] [P-261104-7]
10. Työkansiot ovat vain yhteisessä Claude-kansiossa. PT:n checkoutiin ei kosketa; roolin checkout pysyy omassa työhaarassaan, jota ei yhdistetä. [R-7.7]
11. Erä = oma haara. Roolilla ≤ 2 worktreetä: uusi tehtävä samaan puuhun uutena haarana junan kärjestä; uusi vain ajon tai keskeneräisen takia. Yhteensä ≤ 19 (wt/, .claude/). [R-7.7] [R-10.13]
12. Worktree poistetaan heti yhdistämisen jälkeen, kun se on puhdas, yli tunnin vanha eikä mikään skripti viittaa sen polkuun. PR yhdistetään ilman --delete-branch-valitsinta; toisten työpuihin ei kosketa. Jaettua tai Codex-puuta ei poisteta. [R-10.13] [P-261112-22]
13. Tuloste rajattuna: sed -n ≤ 60 riviä, grep -m tai head, git diff --stat ensin; ei kokonaista .cs-tiedostoa tai diffiä. [P-261202-18]
14. Uusi roolisessio aina ylätasolle: käynnistäjä heti detach_session <id>, tai uusi sessio ensimmäisessä vuorossaan detach_session self. [P-261220-14] [S-57]

EI VIKA:
- Roolin checkout ei ole päähaarassa.
- Yhdistetyn PR:n haara jää palvelimelle.

TEKOTAPA:
- Worktreet: tools/uusi-worktree.sh (luonti, --poista); siivouslista tools/tarkista-tyotilat.sh.
- Macin ajot: tools/aja-macilla.mjs.
- Muut: roolit-ja-viestit, avaimet-ja-luvat, kone-ja-levy, tilit-ja-kiintio (mallit).

