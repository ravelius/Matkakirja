# Siirto Claude-projektin alle YHDEKSI PÄIVÄKSI ja paluu (KK 28.11.2026 klo 16.3x, oikaistu 16.31)

LÄHDE: OMISTAJAN PÄÄTÖS 28.11.2026 klo 16.29 (P-261128-23): "vaihdon jälkeen voitaisiin kokeilla heti siirtymistä 9 päiväksi
projektin alle. Voisit lisätä myös ne ohjeet sitten lopuksi. Mutta tarkoitus on tehdä kaikki niin, että mahdollista on myös
palata tähän nykyiseen systeemiin sen päivän kokeilun jälkeen, jos se ei olekaan toimiva."
OMISTAJAN OIKAISU 28.11.2026 klo 16.31: "Tuohon tuli kirjoitusvirhe. Tarkoitus oli kokeilla yhden päivän ajan projektia." → KOKEILU KESTÄÄ YHDEN PÄIVÄN tilinvaihdosta; katselmus vuorokauden kuluttua vaihdosta (KK:n aiempi tulkinta 9 päivää oli väärä).
Aiemmat: P-261128-19, -20, -22; opit docs/suunnitelmat/projektikokeilu-20261128.md (PR 7706).
Koordinaattorin ohje: scratchpad/keskustelukanava/suunnitelmat/20261128-koordinaattorin-ohje.md (luku 9 korvautuu tällä).

## 1. Periaate: projekti käyttää vanhan systeemin tiedostoja, ei korvaa niitä

Kokeilun ajan muuttuu vain SE, KUKA TEKEE: KK:n tilalla koordinaattori, pysyvien roolisessioiden tilalla tehtäväkohtaiset
säikeet. Tiedostot, työkalut, juna ja säännöt pysyvät samoina. Siksi paluu on yksi viesti, ei siirtotyö.

## 2. Mitä kokeilussa EI muuteta (paluun ehdot; koordinaattoria ja säikeitä sitovat)

P1. Ei poisteta eikä nimetä uudelleen: T-työkalut (/Users/Shared/Claude/julkaisija-tyokalut), K-kansio
    (scratchpad/keskustelukanava), Raamattu, CLAUDE.md-tiedostot, hookit, lupa-asetukset, roolien kotikansiot ja haarat,
    osoitekirja, luovutukset. Työkaluun saa lisätä; vanha komento toimii aina kuten ennen.
P2. Tehtävät kirjoitetaan yhä K/tehtavat/<pvm>-<aihe>-<rooli>/TEHTAVA.md pohjalle ja palautetaan palautus.zsh:lla. Juna,
    junaportti, Tarkastaja, varaukset, niput, erät ja linkki toimivat kuten nyt (aloitus.md luku Kulku).
P3. Säie tekee roolin työn roolin omassa kotikansiossa ja haaranimillä (osoitekirja), ei uusissa paikoissa.
P4. Tila pidetään samassa paikassa: koordinaattori kirjaa jokaisen päätöksen K/tila-nyt.md:hen (python3 K/kirjaa-rivi.py)
    ja pitää K/aloitus.md:n Tila-osan ajan tasalla vähintään kerran päivässä ja aina ennen omaa katkoaan.
P5. Omistajan päätökset kirjataan yhä: node tools/kirjaa.mjs paatos … --kuka KK (koordinaattori toimii KK:n nimissä).
P6. Säie, joka lopettaa roolin työn kesken, kirjoittaa roolin luovutuksen /Users/Shared/Claude/luovutukset/<rooli>-<pvm>-<klo>.md
    samalla pohjalla kuin roolit nyt (kortti nollaus-ja-luovutus).
P7. Omistajalla pysyvät ostot, TestFlight, avaimet, luvat ja CLAUDE.md. Ristiriidassa Raamattu voittaa; jos projektin ohje
    ja Raamattu eroavat, kysytään omistajalta.
P8. Projektin omat lisäykset (ajastetut tehtävät, apurisäie Mac-skripteille) ovat lisäyksiä: niitä ei tarvita paluussa,
    ja ne sammutetaan paluussa.

## 3. Tilinvaihto ennen kokeilua (muutos siirtopromptiin)

- Uudella tilillä luodaan VAIN PÄÄTOIMITTAJA (kansio /Users/Shared/Claude/Matkakirja-fable, Opus 5.5, medium).
- PT tekee tilin asetukset (sallinnat, hookit, lisäosat, käyttöraja) ja tarkistaa ne. PT EI luo roolisessioita, KK:ta,
  Postivahtia eikä ajastuksia. PT jää lepoon varamieheksi ja herää vain omistajan viestistä.
- Vanhan tilin roolit kirjoittavat luovutuksen ennen vaihtoa kuten aina: ne ovat paluun ja säikeiden lähtötieto.

## 4. Kokeilun aloitus (koordinaattori)

1. Koordinaattori saa ohjeekseen koordinaattorin ohjeen ja tämän tiedoston (PT vie molemmat ja aloitus.md:n tilannekuvan
   repoon ennen vaihtoa: docs/suunnitelmat/).
2. Ensimmäinen säie Macilla (apuri): lukee K/aloitus.md:n, K/tila-nyt.md:n 6 ylintä riviä, kk-postin, katsottavat ja
   era-tilan ja palauttaa tilannekuvan koordinaattorille.
3. Ajastetut tehtävät: kk-postin luku (20 min välein) ja katsaukset klo 08, 14, 20 ja 02 (K/kolmen-tunnin-katsaus.md).
4. Säikeiden sääntö (kokeilun oppi): jonoa odottava säie odottaa taustalla eikä päätä vuoroaan.
5. Kuvat katsoo tarkistussäie Macilla (nippu-merkitse, era-merkitse); koordinaattori päättää sen raportista.
6. Työ jatkuu aloitus.md:n Tila-osasta: SUUNTA Pariisin 3D, kesken olevat tehtävät K/tehtavat (palautumattomat), jono
   KIRJOITTAMATTA-rivillä.

## 5. Mittarit katselmukseen vuorokauden kuluttua vaihdosta (koordinaattori kokoaa, luvut lähteineen)

- Palautuksia ja julkaistuja näkyviä muutoksia päivässä (kuittaukset, 224.N-koottu.txt) vs. 28.11.
- Omistajan toimet ja kysymykset päivässä.
- Viikkorajan kulutus prosentteina vuorokaudessa vs. 28.11. (get_usage, tila-nyt).
- Koneen ajot ja hukka: python3 -I T/apu/ajo-luvut.py.
- Virheet: väärä tieto omistajalle, kadonnut työ, rikkoutunut juna (kpl, rivit).

## 6. Paluu vanhaan systeemiin (milloin tahansa, myös kesken kokeilun)

1. Koordinaattori: aloitus.md:n Tila-osa ajan tasalle, säikeiltä luovutukset (P6), ajastetut tehtävät pois.
2. Omistaja kirjoittaa lepäävälle PÄÄTOIMITTAJALLE: "Palataan vanhaan systeemiin: luo roolit ja KK siirtopromptin
   mukaan." Jos PT:n istuntoa ei ole, uusi istunto kansioon /Users/Shared/Claude/Matkakirja-fable (Opus 5.5, medium) ja
   siirtopromptin kohdan 1 viesti.
3. PT luo roolit luovutuksista, KK:n ("Lue scratchpad/keskustelukanava/aloitus.md ja toimi sen mukaan"), Postivahdin ja
   ajastukset; omistaja lisää KK:n uuden id:n ~/.claude/CLAUDE.md:hen omalla viestillään.
4. Tarkistus: node tools/tyotavat/tilinvaihto-valmis.mjs; KK:n rivi omistajalle "✅ VALMIS, VOIT KIRJOITTAA".

## 7. Avoimet (koordinaattori selvittää ensimmäisenä päivänä, ei omistajalta)

- $100 projektikrediitin luonne; projektin kulutus suhteessa viikkorajaan.
- Kontekstivahti vaati luovutusta 35 %:ssa: raja säikeille.
- Koordinaattorin id ja CLAUDE.md:n rivi "OMISTAJAN PÄÄTÖS": säikeet saavat käskynsä projektin sisällä, joten riviä ei
  tarvita; jos jokin vanha sessio jää eloon, se ei tottele koordinaattoria ennen omistajan CLAUDE.md-muutosta.
