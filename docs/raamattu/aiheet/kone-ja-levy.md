# kone-ja-levy · vastuu PT · tarkistettu 22.12.2026

TAVOITE: Kone täysillä [P-261222-25]. Levyllä tilaa.

SÄÄNNÖT:
1. Ajot, paistot ja käännökset täysillä kellon ympäri, myös omistajan ollessa koneella. Ei GUI-automaatiota hänen ruudulleen. Omistajan tarvitessa ajot väistävät (nice 20, MAC-TAUKO), mittaukset odottavat. Täysi teho ilman ydinkattoa, neljä tekijää ennallaan [P-261210-24] [P-261219-8]. [P-261208-26] [P-261204-16] [P-261204-22] [P-261204-25] [P-261202-22] [P-261125-30] [P-261130-5] [P-261130-6] [P-261125-25] [R-12.13]
2. Ei alennettua prioriteettia. Rinnakkaisajot muistin ja mittauksen pätevyyden mukaan (JU); paisto, kun muisti ja käännöslukko vapaina. Kuvattoman ajon tarkkuus saa laskea, jos se tuo 3. rinnakkaisen. [P-261125-30] [P-261129-28] [R-12.12] Raskaita ajoja (käännös, testisarjat, KOKO_PARIISI, kuva-ajot, leivonta, vienti; portti ja kokovahti mukana) enintään 2 yhtä aikaa koko koneella yhteisessä ajojonossa; täynnä jono odottaa, ei hylkää. VS:n Mac-ajot jonon kärkeen Pariisi 60 -työn ajan (raja 2 pysyy, käynnissä olevaa ei keskeytetä); yli 20 min odottanut muu ajo saa joka toisen vuoron [P-261222-10] [P-261222-25]. iPad-mittaus ei varaa Macin paikkaa (käännös ja asennus varaavat; iPadilla yksi kerrallaan) [P-261221-20]. Pysyvä (S-58, S-26): sessioita ja apulaisia ei rajoiteta, ajoja kyllä. [P-261219-3] [P-261220-15] [P-261220-16]
3. Mittausikkunassa ei pushata eikä ajeta savukkeita; commit jää paikalliseksi. [R-12.13]
4. Toisen prosessia ei pysäytetä jumissakaan (prioriteetin saa laskea); pid omistajalle. [R-12.13]
5. Salasanaton sudo: vain 4 huoltokomentoa, uuden lisää vain omistaja; komento yksin sallintarivin muodossa. [R-12.11]
6. Vapaata riittää 110 Gi. [P-261115-2] Alle 100 Gi: rivi PT:lle; alle 20 Gi: ei käännöksiä, Mac-ajoja, paistoja. [R-12.19] [P-261207-22]
- Säännöt 7–12 (siivous, sijoittelu ja työpuut): kortti levyn-siivous.
13. KK yhdistää koneajot (yksi/laite): KONETYÖ-rivi (laji, paino, arvio), raskaita yksi kerrallaan, kevyttä rinnalla; katsaukseen tyhjäkäynti (min) ja ruuhkat. [P-261125-32] [P-261201-35]
14. WindowServer-jumi (ehkä VNC) voi korjaantua itse; käynnistys omistajan sanalla. [P-261207-19] [P-261207-20]
15. Näyttö on iltaisin pois: mikään tarkistus, mittaus tai kuva-ajo ei saa vaatia kytkettyä näyttöä, eikä sitä pyydetä omistajalta. [P-261214-16] (S-54)
16. Ajot ja jono näkyvät omistajalle asennussivulla. [P-261221-22]

EI VIKA:
- Tilan nopea pudotus voi olla swap.

TEKOTAPA:
- Ennen GPU-työtä tools/gpu-vapaa.sh.
- Ydinkatto: julkaisija-tyokalut/ydinkatto-vahti.zsh (YDINKATTO.paalla; vapaa < 20 % = YDINKATTO_VAPAA; pois: YDINKATTO.pois-<P-tunnus> → käännös- ja paistoapurit tauolla jaksoittain, STOP/CONT ≤ 0,5 s); ju-vahti ei aloita uutta Mac-ajoa, kun tauko ≥ 30 %. Vain omat käännösapurit; ei mittaus- eikä iPad-ajon aikana; irrotettu varmistin antaa CONT:n vahdin kaatuessa. Aikakatkaisu tai vääristynyt luku tauon takia → taustaluokka ja rivi. [P-261209-11]


