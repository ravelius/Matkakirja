# KORTIN-LAHTEET: Pont Royal (pariisi/silta-royal)

Tarkistettu 28.11.2026 (SK). Kortti: tyyliperheet/sillat/pariisi.json, natiivi julkaisija/juna-224 (2016f98c9f), `lahteet`-lista, rivit `royal.*` (6 kpl). Kortin kaikki royal-rivit olivat "ei SK:ta: LAV haki itse" ja lähteenä vain Wikipedia tai Commons-kuva; tämä tiedosto kertoo, mikä rivi kestää toisen lähteen. SK ei muuta natiivin korttia; KS vie rivit ja sk-kenttien tekstit korttiin palassa PS2 (O14).

Lähteet (haettu 28.11.2026, verkko vain tools/hae-robots.py:n kautta, loki ja sivut /Users/Shared/Claude/luovutukset/sk-lahteet-20261128/royal/):
- FR = https://fr.wikipedia.org/wiki/Pont_Royal_(Paris) (wikitext: fr-wp-wikitext.json). Wikipedian kieliversiot ovat yksi lähde.
- POP = Mérimée-tietue PA00086000 https://pop.culture.gouv.fr/notice/merimee/PA00086000 (pop-merimee-PA00086000.html; Ranskan kulttuuriministeriö; DATE 1685, 1689; DPRO "1939/05/01 : classé MH"; PPRO "Pont-Royal, y compris les parapets … classement par arrêté du 1er mai 1939"; DESC ja DIMS tyhjiä).
- k1–k5 = taulun Commons-valokuvat (lisenssi CC0, CC BY tai CC BY-SA), lahdesivut taulu.json:ssa ja LAHTEET.tsv:ssä.

| kentta | kortin väite | tarkistettu väite | lähde 1 | lähde 2 | tila |
|---|---|---|---|---|---|
| royal.tyyppi | kivikaarisilta, korikaari (anse de panier) -holvit ("l'architecte a imposé une voûte en anse de panier à 3 centres") | Kivinen kaarisilta pitää paikkansa (POP: pont, 17. vuosisata; kuvat k1–k5 näyttävät kivikaaret). Korikaari 3 keskipisteellä on vain fr.wikipedian väite; en.wikipedia sanoo "elliptical … en plein cintre" (ristiriita), POP ei kerro muotoa | https://fr.wikipedia.org/wiki/Pont_Royal_(Paris) | kivikaarisilta: POP https://pop.culture.gouv.fr/notice/merimee/PA00086000 ja kuva k2 https://commons.wikimedia.org/wiki/File:Pont_Royal,_Paris_2_August_2015.jpg; korikaari: ei löytynyt | EI VAHVISTETTU |
| royal.vuosi | nykyinen rakenne 1685-1689 ("infobox: dates = 1685-1689; inauguration = 1689") | 1685–1689 pitää: POP DATE 1685 ja 1689 sekä SCLE "4e quart 17e siècle"; vihkiäisvuosi 1689 vain fr.wp:ssä (POP ei sano) | https://fr.wikipedia.org/wiki/Pont_Royal_(Paris) | https://pop.culture.gouv.fr/notice/merimee/PA00086000 | OK |
| royal.aukot | aukkoja 5; pituus 110 m ("5 travées avec une arche centrale de 72 pieds (23.40 m)") | Aukkoja 5 (fr.wp "5 travées"); jänteet 20,80 / 22,42 / 23,40 / 22,42 / 20,80 m. Lainaus koskee kaarten jänteitä, ei pituutta: 110 m on infoboxin luku (longueur = 110) ja vastaa aukkojen summaa 109,84 m (SK:n lasku); koko silta aukot ja neljä pilaria 4,55 m mukaan on 128,04 m ilman maatukia | https://fr.wikipedia.org/wiki/Pont_Royal_(Paris) | ei löytynyt (POP: DIMS tyhjä; Structurae estää robots.txt:llä, Gallica 403, Persée estää, monumentum 503) | KORJAA |
| royal.aine | kivi (Bagneux'n kovakivi, Vergelet'n kivi holveissa) ("pierres dures de Bagneux pour les piles jusqu'à la naissance des voûtes") | Lainaus on vuoden 1685 urakkaohjelmasta (devis), eli suunniteltu aine, ei toteutuneen rakenteen tarkistus; POP ei kerro ainetta. Kuvat k2 ja k4 näyttävät vaaleaa kalkkikiveä ja harmaamman hatun, mikä ei tunnista kivilajia | https://fr.wikipedia.org/wiki/Pont_Royal_(Paris) | ei löytynyt | EI VAHVISTETTU |
| royal.kaide | Commons-kuvassa matala umpinainen kiviparapetti; fr.wikipedia/paris.fr: "aux cordons de couronnement, parapets et bordures de trottoirs" | Kiviparapetti pitää (POP PPRO: suojelu "y compris les parapets"; fr.wp: parapets Bagneux'n kovakivestä). Umpinainen näkyy kuvissa k2 ja k3 (yhtenäinen parapetti, leveä laki). "Matala" ei ole mitta, kaiteen korkeus ei_tiedeta. paris.fr:n kaksi sillasivua eivät mainitse Pont Royalia, joten paris.fr-viite ei kantanut | https://pop.culture.gouv.fr/notice/merimee/PA00086000 | https://commons.wikimedia.org/wiki/File:Pont_Royal_(48219613531).jpg (k3) ja https://commons.wikimedia.org/wiki/File:Pont_Royal,_Paris_2_August_2015.jpg (k2); fr.wp lisäksi | OK |
| royal.lyhty | Commons-kuvassa valaisinpylväät parapetin päällä | Pylväslyhty kannen puolella kaiteen linjalla pitää (k2: tumma pylväs ja lasilyhty kruunatulla päällä; k1: pieniä pylväitä jonossa). Lyhdyn malli, väli ja määrä eivät ole missään lähteessä (ei_tiedeta); LAV:n mainitsemaa kuvaa File:Promenade_Seine_Pont_Royal.jpg ei ladattu | https://commons.wikimedia.org/wiki/File:Pont_Royal,_Paris_2_August_2015.jpg (k2) | https://commons.wikimedia.org/wiki/File:Pont_Royal_at_dawn.jpg (k1) | OK |

## Tilat

OK 3 (vuosi, kaide, lyhty), KORJAA 1 (aukot), EI VAHVISTETTU 2 (tyyppi, aine). Rivejä 6 = kortin royal.*-rivit 6.

## Ehdotetut sk-kentän tekstit (KS vie PS2:ssa)

- royal.tyyppi: "SK 28.11.2026: kivikaarisilta tarkistettu (POP/Mérimée PA00086000 ja valokuvat); kaaren muoto 'korikaari' vain fr.wikipedia (1 lähde), en.wikipedia ristiriitainen; taulu pariisi/silta-royal"
- royal.vuosi: "SK 28.11.2026: 1685–1689 vahvistettu kahdesta lähteestä (fr.wikipedia ja POP/Mérimée PA00086000)"
- royal.aukot: "SK 28.11.2026: 5 aukkoa ja jänteet 20,80 / 22,42 / 23,40 m vain fr.wikipedia (1 lähde, devis 1685); pituus 110 m = aukkojen summa 109,84 m, ei koko silta (128,04 m ilman maatukia); lähdelainaus koskee jänteitä"
- royal.aine: "SK 28.11.2026: Bagneux ja Vergelet vain fr.wikipedian urakkaohjelmasta 1685 (1 lähde, suunniteltu aine); ei vahvistettu"
- royal.kaide: "SK 28.11.2026: kiviparapetti (POP: suojelu 'y compris les parapets'); umpinainen kuvista k2 ja k3 (Commons); korkeus ei_tiedeta"
- royal.lyhty: "SK 28.11.2026: pylväslyhty kuvista k1 ja k2 (Commons); malli, väli ja määrä ei_tiedeta"

## Vaakuna keskikaaren laessa (SK 28.11.2026, KK:n haku; NR PS4)

Ei uutta kortin riviä: kortissa ei ole vaakunasta royal-riviä.

- **Vaakunaa ei näy.** Keskikaaren laessa on pyöreä medaljonki (halkaisija noin 1 m, A-arvio), kapea kehäura ja sileä kiekko, ei erotettavaa kuviota. Kuvat: k5 https://commons.wikimedia.org/wiki/File:Pont_Royal_and_Mus%C3%A9e_d%27Orsay,_Paris_10_July_2020.jpg (ylävirta, Pierre Blaché, CC0; keltainen vesiliikennemerkki peittää yläreunan) ja k6 https://commons.wikimedia.org/wiki/File:Musee_d%27Orsay_and_Pont_Royal,_North-West_view_140402_1.jpg (alavirta, DXR, CC BY-SA 3.0; pieni ja epätarkka).
- Rajaukset (ei gittiin): /Users/Shared/Claude/referenssit/pariisi/silta-royal/vaakuna-rajaukset.jpg, vaakuna-k5-rajaus.jpg (k5:n alkuperäisestä, ruutu 4560,1850,240,180) ja vaakuna-k6-rajaus.jpg (k6:n alkuperäisestä, ruutu 2779,1884,120,90; rajattu ja suurennettu, sama lisenssi CC BY-SA 3.0).
- Poistoa ei väitetä: FR sanoo vain, että vaakuna veistettiin 1687; FR ja POP eivät kerro sen myöhemmistä vaiheista.
- Aiempi "ei näy kuvissa k1–k5" oli virhe: medaljonki näkyy k5:n alkuperäiskoossa, ei 1600 px:n taulukuvassa.
- Haku: Commons-luokka ja haut (rajapinta), POP-tietue (ei mainintaa), Gallica ei uutta yritystä (403 aiemmin), Paris Muséesin haku kielletty (robots.txt), upload.wikimedia.org 429 klo 19.00 → lataukset lopetettu. Loki: /Users/Shared/Claude/luovutukset/sk-lahteet-20261128/royal-vaakuna/loki.txt.

