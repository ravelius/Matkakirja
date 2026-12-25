# Lontoon kohteiden tyyli ja valmistumisvuosi virallisista lähteistä, osat 1 ja 2 (SK 25.11.2026)

Työlista [100], KK:n päätös 11.58 gqg, P-261124-17; natiivin 324 kohteen tarkistus, kaupunki 4/36 (Pariisi, Wien ja Rooma tehty). Vain raportti: dataa ei muutettu. **Osa 1 käsitteli 15 kohdetta, osa 2 (25.11. klo 18.4x) loput 16 (ks. "Osa 2"). Kaikki 31 kohdetta ovat nyt raportissa.**

Menetelmä sama kuin aiemmissa: vain `tools/hae-robots.py` (loki: `lontoo/loki.txt`), haut peräkkäin, haettu 25.11.2026, Wikipediaa ja hakukoneita ei käytetty; osoitteet poimittu sivustojen omista linkeistä tai arvattu tunnetuista virallisista sivustoista. Sivut tallennettu kansioon `lontoo/` = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/lontoo/` (.html ja .txt). Lainaukset ovat englantia, ≤ 250 merkkiä, tarkistettu `grep -F`:llä tallennetusta .txt-tiedostosta.

Tilan määrittely (KK:N PÄÄTÖS 25.11.2026, B-linjaukset 7): VAHVISTUU = virallinen lähde antaa saman tyylin JA saman valmistumisvuoden; avaus-, vihkimis-, näyttely- ja aloitusvuosi eivät ole valmistumisvuosi (EI VAHVISTU); OSITTAIN = vain toinen kenttä vahvistuu; EROAA = virallinen lähde sanoo toisin kuin json; EI LÄHDETTÄ = virallista lähdettä ei saatu tai se ei sano.

## Yhteenveto

**Vertailupohja:** `docs/kohteet-tyyli/lontoo.json` (main 25.11.2026; 31 kohdetta, kaikki tila luonnos).

**Luvut, osa 1 (15 kohdetta):** VAHVISTUU 0, OSITTAIN 3 (Westminster Abbey tyyli, Queen's House vuosi, Tower Bridge vuosi), EROAA JSONISTA 1 (Buckinghamin palatsi loppu 1847), EI VAHVISTU 2 (Lontoon silmä, Turbiinihalli: avausvuosi), EI LÄHDETTÄ 9 (Lontoon Tower, Kensingtonin palatsi, Royal Observatory, Cutty Sark, Royal Albert Hall, Pyhän Paavalin katedraali, Westminsterin palatsi, British Museum, Natural History Museum). Summa 15.

**Luvut, osa 2 (16 kohdetta):** VAHVISTUU 0, OSITTAIN 2 (Vanha London Bridge vuosi, Albert Memorial tyyli), EROAA JSONISTA 1 (Old Royal Naval College: tyyli baroque, jsonissa null), EI VAHVISTU 2 (Crystal Palace 1851: avausvuosi; Dickensin pubi: 1676 on palovuosi), EI LÄHDETTÄ 11 (Greenwichin palatsi, Millennium Bridgen portaat, Trafalgar Square, Whitehallin palatsi, Vanha Pyhän Paavalin katedraali, Big Ben, Vanha Westminsterin palatsi, Victoria Memorial, Newgaten vankila, Euston Arch, Westminster Bridge). Summa 16.

**Luvut yhteensä (31 kohdetta):** VAHVISTUU 0, OSITTAIN 5, EROAA JSONISTA 2, EI VAHVISTU 4, EI LÄHDETTÄ 20. Summa 31.

| kohde | nykyinen tyyli (json) | nykyinen vuosi (json) | tulos tyyli | tulos vuosi | tila | muutos jsoniin (ehdotus) |
|---|---|---|---|---|---|---|
| Westminster Abbey | gotiikka, tyyli2 pystygotiikka | 1245–1509 (väli) | gotiikka vahvistuu ("Gothic style"); pystygotiikka ei lähdettä | 1509 ei lähteessä; vihkiminen 1269, Lady Chapel vihitty 1516, länsitornit valmiit 1745 | OSITTAIN: vain tyyli vahvistuu; vuosi EI VAHVISTU | ei muutosta (tyyli vahvistuu) |
| Queen's House | palladiolaisuus | 1616–1635 (väli) | ei lähdettä (sivu ei sano palladiolaista) | 1635 ulkorakenne valmis, sisätilat noin 1638 | OSITTAIN: loppu 1635 vahvistuu (ulkorakenne); tyyli ei | ei muutosta (huom. sisätilat 1638) |
| Buckinghamin palatsi | uusklassismi | 1703–1850 (väli) | ei lähdettä (sivu ei nimeä tyyliä) | Blore: työ valmistui 1847; julkisivun uusi kivipinta 1913 | EROAA JSONISTA (loppu 1847, jsonissa 1850) | loppu 1850 → 1847 (KK päättää) |
| Tower Bridge | viktoriaaninen-gotiikka | 1886–1894 (vuosi) | ei lähdettä ("Victorian engineering" on aikakausi, ei gotiikka) | valmistunut 1894 | OSITTAIN: vuosi 1894 vahvistuu; tyyli ei | toinen itsenäinen lähde kentälle: vuosi |
| Turbiinihalli (Bankside) | null | 1947–1963 (väli) | ei lähdettä | rakennus avattiin 7.3.1962 | EI VAHVISTU (1962 on avausvuosi; jsonin 1963 ei lähteessä) | ei muutosta |
| Lontoon silmä | null | loppu 2000 (väli) | ei lähdettä | "grand opening in 2000" | EI VAHVISTU (2000 on avausvuosi) | ei muutosta |
| Pyhän Paavalin katedraali | barokki | 1675–1710 (väli) | ei lähdettä (sivu ei nimeä tyyliä) | ei lähdettä (sivulla vain Wrenin nimi) | EI LÄHDETTÄ | ei muutosta |
| Lontoon Tower | null | 1078–1100 (väli) | ei haettu | ei haettu | EI LÄHDETTÄ (hrp.org.uk kohdesivut antoivat HTTP 403; ei kierretty) | ei muutosta |
| Kensingtonin palatsi | null | 1605–1689 (väli) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (hrp.org.uk history-and-stories -sivu ei anna rakennustietoja) | ei muutosta |
| Royal Observatory | null | 1675–1676 (vuosi) | ei lähdettä | ei lähdettä (sivu mainitsee vain Wrenin suunnitteleman huoneen) | EI LÄHDETTÄ | ei muutosta |
| Cutty Sark | null | 1869 (vuosi) | ei lähdettä | ei lähdettä (rmg.co.uk-sivu ei anna vuosia) | EI LÄHDETTÄ | ei muutosta |
| Royal Albert Hall | italianate | 1867–1871 (väli) | ei lähdettä | ei lähdettä (historiasivu tyhjä) | EI LÄHDETTÄ | ei muutosta |
| Westminsterin palatsi | uusgotiikka, tyyli2 pystygotiikka | 1840–1870 (väli) | ei haettu | ei haettu | EI LÄHDETTÄ (parliament.uk: robots.txt antoi HTTP 403; ei kierretty) | ei muutosta |
| British Museum | uusklassismi, tyyli2 uuskreikkalainen | 1823–1847 (väli) | ei haettu | ei haettu | EI LÄHDETTÄ (KIELLETTY: britishmuseum.org robots.txt estää polun ClaudeBotille) | ei muutosta |
| Natural History Museum | romaaninen | 1873–1880 (vuosi) | ei haettu | ei haettu | EI LÄHDETTÄ (KIELLETTY: nhm.ac.uk robots.txt estää polun ClaudeBotille) | ei muutosta |

## Osa 2: taulukko (16 kohdetta)

| kohde | nykyinen tyyli (json) | nykyinen vuosi (json) | tulos tyyli | tulos vuosi | tila | muutos jsoniin (ehdotus) |
|---|---|---|---|---|---|---|
| Old Royal Naval College | null | 1696–1712 (vuosi) | baroque ("magnificent baroque buildings"); "four classical buildings" | ei lähdettä (sivuilla Wren ja Hawksmoor, ei rakennusvuosia) | EROAA JSONISTA (tyyli: lähde nimeää barokin, jsonissa null); vuosi ei lähdettä | tyyli null → barokki (yksi lähde; KK päättää) |
| Vanha London Bridge | null | 1176–1209 (vuosi); purettu 1832 | ei lähdettä | kivisilta aloitettu 1176, valmistui 1209; korvattu 1823–1831 | OSITTAIN: vuosi 1209 vahvistuu (myös alku 1176); tyyli ei | toinen itsenäinen lähde kentälle: vuosi |
| Albert Memorial | uusgotiikka | loppu 1872 (väli) | "a grand, gothic extravaganza" (sivu ei sano revival) | ei lähdettä | OSITTAIN: tyyli vahvistuu sanalla gothic (KK päättää, riittääkö uusgotiikalle); vuosi ei | ei muutosta |
| Crystal Palace 1851 | viktoriaaninen | 1850–1851 (väli) | ei lähdettä ("glass and cast iron" on materiaali) | avattiin Hyde Parkissa 1.5.1851 | EI VAHVISTU (1851 on avausvuosi) | ei muutosta |
| Dickensin pubi | null | loppu 1676 (väli) | ei lähdettä ("galleried inn" on rakennustyyppi) | "Dating from the 17th century"; alkuperäinen tuhoutui tulipalossa 1676 | EI VAHVISTU (1676 on palovuosi, ei valmistuminen) | ei muutosta |
| Greenwichin palatsi | tudor | 1443–1504 (väli); purettu 1660 | ei lähdettä ("Tudor England" on aikakausi) | sivun aikaväli 1498–1694; uusi palatsi "from around 1500"; Bella Court 1430-luvulla | EI LÄHDETTÄ (loppu 1504 ja purettu 1660 eivät ole sivulla) | ei muutosta |
| Millennium Bridgen portaat | null | null | ei lähdettä | silta avattiin 10.6.2000 (portaista ei mainintaa) | EI LÄHDETTÄ (portaat); 2000 olisi sillan avausvuosi | ei muutosta |
| Trafalgar Square | null | 1840–1844 (väli) | ei lähdettä | Barryn suunnitelma 1838, Nelsonin pylväs 1843, suihkulähteet 1845 | EI LÄHDETTÄ (sivu ei sano aukion valmistumista; 1840 ja 1844 eivät ole sivulla) | ei muutosta |
| Whitehallin palatsi | null | alku 1530; purettu 1698 | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (tyyli, vuosi); tuhovuosi 1698 saatu (tulipalo) | purettu 1698 vahvistuu (tulipalo) |
| Vanha Pyhän Paavalin katedraali | normanni-romaaninen, tyyli2 varhaisenglantilainen-gotiikka | 1087–1314 (väli); purettu 1666 | ei lähdettä | ei lähdettä (sivu: Lontoon suuri palo tuhosi rakennuksen, ei vuotta) | EI LÄHDETTÄ | ei muutosta |
| Big Ben | pystygotiikka, tyyli2 uusgotiikka | 1843–1859 (vuosi) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (parliament.uk-sivu haettiin, mutta tallennetussa tekstissä ei sisältöä: 1859 = 0 osumaa) | ei muutosta |
| Vanha Westminsterin palatsi | null | 1045–1050 (väli); purettu 1834 | ei haettu | ei haettu | EI LÄHDETTÄ (parliament.uk robots.txt antoi toisella haulla HTTP 403; ei kierretty) | ei muutosta |
| Victoria Memorial | beaux-arts, tyyli2 edwardiaaninen-barokki | 1901–1924 (väli) | ei lähdettä | ei lähdettä | EI LÄHDETTÄ (royal.uk:n sivustokartta, 3 sivua, ja Royal Parksin puistohistoriat: ei sivua) | ei muutosta |
| Newgaten vankila | null | 1769–1782 (väli); purettu 1903 | ei haettu | ei haettu | EI LÄHDETTÄ (kadonnut kohde, ei virallista omistajasivustoa ilman hakukonetta; Historic England estää list-entry-polun ClaudeBotilta) | ei muutosta |
| Euston Arch | null | 1837 (vuosi); purettu 1962 | ei haettu | ei haettu | EI LÄHDETTÄ (kuten Newgate) | ei muutosta |
| Westminster Bridge | null | 1862 (vuosi) | ei haettu | ei haettu | EI LÄHDETTÄ (omistajan virallista historiasivua ei löydetty ilman hakukonetta) | ei muutosta |

## Kohteittain

### Westminster Abbey (OSITTAIN: tyyli vahvistuu; vuosi ei)

- Lähde: Westminster Abbey, virallinen sivusto, "History of Westminster Abbey". Haettu 25.11.2026.
- URL: https://www.westminster-abbey.org/history/history-of-westminster-abbey (`lontoo/abbey-hh.txt`)
- Lainaus (tyyli): "King Henry III decided to rebuild it in the new Gothic style of architecture"
- Lainaus (vihkiminen): "This church was consecrated on 13th October 1269."
- Lainaus (Lady Chapel): "The chapel was consecrated on 19th February 1516."
- Lainaus (länsitornit): "the western towers (left unfinished from medieval times) were completed in 1745"
- Huomio: sivu ei sano pystygotiikkaa (jsonin tyyli2) eikä 1509; vihkimisvuodet 1269 ja 1516 ovat vihkimisiä eivätkä valmistumisvuosia.

### Queen's House (OSITTAIN: vuosi vahvistuu)

- Lähde: Royal Museums Greenwich, virallinen sivusto. Haettu 25.11.2026.
- URL: https://www.rmg.co.uk/stories/royal-history/history-queens-house (`lontoo/qh-hist.txt`)
- Lainaus (aloitus): "1616: Anne of Denmark commissions Inigo Jones to design and build the Queen’s House"
- Lainaus (valmistuminen): "1635: Queen’s House exterior structure is completed, with the interior finished by about 1638."
- Huomio: loppu 1635 vahvistuu ulkorakenteelle; sisätilat noin 1638. Sivu ei nimeä palladiolaisuutta.

### Buckinghamin palatsi (EROAA JSONISTA: loppu 1847)

- Lähde: The Royal Household, royal.uk, "Royal Residences: Buckingham Palace". Haettu 25.11.2026.
- URL: https://www.royal.uk/royal-residences-buckingham-palace (`lontoo/rr-bp.txt`)
- Lainaus (vuosi): "The work was completed in 1847."
- Lainaus (julkisivu): "In 1913, the decision was taken to reface the façade."
- Huomio: json loppu 1850; lähde sanoo Blore-työn valmistuneen 1847. Tyyliä sivu ei nimeä. Json alku 1703 ei ole sivulla (sivu alkaa George III:n ostosta 1761).

### Tower Bridge (OSITTAIN: vuosi vahvistuu)

- Lähde: Tower Bridge, virallinen sivusto. Haettu 25.11.2026.
- URL: https://www.towerbridge.org.uk/ (`lontoo/tb-etu.txt`)
- Lainaus (vuosi): "since it was completed in 1894"
- Huomio: "Victorian Engine Rooms" ja "Victorian engineering" ovat aikakausi, eivät nimeä viktoriaanista gotiikkaa.

### Turbiinihalli (EI VAHVISTU: avausvuosi)

- Lähde: Tate, virallinen sivusto, "History of Tate Modern". Haettu 25.11.2026.
- URL: https://www.tate.org.uk/about-us/history-tate/history-of-tate-modern (`lontoo/tate-mod.txt`)
- Lainaus (avaus): "The building opens on 7 March 1962."
- Huomio: voimalaitoksen avaus 1962; jsonin loppu 1963 ei ole sivulla. Turbiinihalli ei erillistä vuotta.

### Lontoon silmä (EI VAHVISTU: avausvuosi)

- Lähde: London Eye, virallinen sivusto. Haettu 25.11.2026.
- URL: https://www.londoneye.com/ (`lontoo/eye-etu.txt`)
- Lainaus (avaus): "Since its grand opening in 2000, the London Eye has been one of the city’s most popular attractions."
- Huomio: sivu sanoo avauksen, ei valmistumista.

### Muut yritetyt (EI LÄHDETTÄ)

- Pyhän Paavalin katedraali: stpauls.co.uk (`history-and-collections`) haettu, sivulla vain "The ingenious architecture of Christopher Wren" ilman vuosia tai tyyliä (`lontoo/ssp-hist3.txt`).
- Kensingtonin palatsi: hrp.org.uk history-and-stories haettu, ei rakennustietoja (`lontoo/kp-hist.txt`).
- Royal Observatory ja Cutty Sark: rmg.co.uk-sivut haettu, ei rakennusvuosia (`lontoo/ruk-ro.txt`, `lontoo/ruk-cs.txt`).
- Royal Albert Hall: royalalberthall.com historiasivu tyhjä (`lontoo/rah-hist.txt`, 617 tavua).
- Lontoon Tower, Westminsterin palatsi, British Museum, Natural History Museum: ks. taulukko (HTTP 403 tai KIELLETTY).

## Kohteittain, osa 2

### Old Royal Naval College (EROAA JSONISTA: tyyli)

- Lähde: Old Royal Naval College (The Greenwich Foundation), virallinen sivusto, "Our history" ja "Foundation of the Royal Hospital". Haettu 25.11.2026.
- URL: https://ornc.org/our-history/ (`lontoo/ornc-hist.txt`), https://ornc.org/our-history/royal-hospital/foundation-of-the-royal-hospital/ (`lontoo/ornc-found.txt`)
- Lainaus (tyyli): "conserved the magnificent baroque buildings and grounds of the Old Royal Naval College"
- Lainaus (tyyli): "The four classical buildings that make up the Old Royal Naval College today"
- Huomio: jsonissa tyyli null ("sivu ei nimeä"); virallinen sivu sanoo baroque. Rakennusvuosia 1696–1712 sivuilla ei ole (Painted Hall -sivun maalausvuodet eivät ole rakennuksen vuosia).

### Vanha London Bridge (OSITTAIN: vuosi vahvistuu)

- Lähde: City Bridge Foundation (Bridge House Estates, sillan omistaja), virallinen sivusto, "Bridges" ja "History". Haettu 25.11.2026. Kaksi saman talon sivua = yksi lähde.
- URL: https://www.citybridgefoundation.org.uk/what-we-do/bridges (`lontoo/cbf-br.txt`), https://www.citybridgefoundation.org.uk/about/history (`lontoo/cbf-hist.txt`)
- Lainaus (alku): "In 1176, during the reign of Henry II, Peter de Colechurch"
- Lainaus (valmistuminen): "It was completed in 1209 and stood for more than six centuries"
- Lainaus (aikajana): "London Bridge begun in stone, completed 33 years later."
- Huomio: sivun mukaan silta korvattiin 1823–1831; jsonin purettu 1832 ei ole sivulla.

### Albert Memorial (OSITTAIN: tyyli)

- Lähde: The Royal Parks, virallinen sivusto, "Kensington Gardens: History". Haettu 25.11.2026.
- URL: https://www.royalparks.org.uk/visit/parks/kensington-gardens/history (`lontoo/rp-kg-hist.txt`)
- Lainaus (tyyli): "This was the towering Albert Memorial, a grand, gothic extravaganza designed by architect Sir George Gilbert Scott."
- Huomio: sivu sanoo gothic, ei Gothic Revival; valmistumisvuotta ei ole. Royal Parksin oma Albert Memorial -sivu (`lontoo/rp-albert.txt`) on pelkkä linkkisivu.

### Crystal Palace 1851 (EI VAHVISTU: avausvuosi)

- Lähde: The Royal Parks, tiedote 1.5.2020. Haettu 25.11.2026.
- URL: https://www.royalparks.org.uk/get-in-touch/media-centre/news-press-releases/take-360-virtual-tour-around-hyde-parks-crystal-palace-1851-your-sofa (`lontoo/rp-cp.txt`)
- Lainaus (avaus): "The Crystal Palace was a marvel of its time when it opened in Hyde Park on May 1st 1851."
- Lainaus (rakenne): "It was an enormous structure constructed from glass and cast iron"
- Huomio: 1851 on avausvuosi; tyyliä ei nimetä.

### Dickensin pubi (EI VAHVISTU: palovuosi)

- Lähde: National Trust (omistaja), virallinen sivusto, "The George Inn". Haettu 25.11.2026.
- URL: https://www.nationaltrust.org.uk/visit/london/george-inn (`lontoo/nt-george.txt`)
- Lainaus (aika): "Dating from the 17th century, this public house (leased to a private company) is London's last remaining galleried inn."
- Lainaus (palo): "The original George Inn was destroyed by fire in 1676"
- Huomio: 1676 on tulipalon vuosi; uudelleenrakentamisen vuotta sivu ei sano.

### Greenwichin palatsi (EI LÄHDETTÄ)

- Lähde: Old Royal Naval College, "Greenwich Palace". Haettu 25.11.2026.
- URL: https://ornc.org/our-history/greenwich-palace/ (`lontoo/ornc-gp.txt`)
- Lainaus (aikaväli): "Welcome to Greenwich Palace (1498 – 1694) one of the great royal houses of Tudor England."
- Lainaus (rakentaminen): "From around 1500, King Henry VII demolished the old Palace of Placentia and built a magnificent new riverside palace."
- Lainaus (alku): "In the 1430s, Humphrey, Duke of Gloucester, built a residence at Greenwich called Bella Court."
- Huomio: "Tudor England" on aikakausi, ei tyyli. Jsonin loppu 1504 ja purettu 1660 eivät ole sivulla; sivun aikavälin loppu 1694 on vuosi, jolloin paikka annettiin sairaalalle.

### Trafalgar Square (EI LÄHDETTÄ: valmistumisvuosi)

- Lähde: Greater London Authority (aukion hoitaja), london.gov.uk, "Trafalgar Square", osio History of Trafalgar Square. Haettu 25.11.2026.
- URL: https://www.london.gov.uk/who-we-are/city-halls-buildings-and-squares/trafalgar-square (`lontoo/lgov-ts.txt`, rivit 740–753)
- Lainaus (1838): "Sir Charles Barry presented a plan to develop Trafalgar Square."
- Lainaus (1843): "Nelson’s Column, designed by William Railton, was erected"
- Lainaus (1845): "The fountains were added in 1845."
- Huomio: aikajanan vuodet ovat omilla riveillään (1838 rivi 748, 1843 rivi 750). Sivu ei sano aukion valmistumisvuotta; jsonin 1840 ja 1844 eivät ole sivulla.

### Whitehallin palatsi (EI LÄHDETTÄ; tuhovuosi saatu)

- Lähde: Historic Royal Palaces, "Banqueting House: History and stories" (linkkikuvaus). Haettu 25.11.2026.
- URL: https://www.hrp.org.uk/banqueting-house/history-and-stories/ (`lontoo/hrp-bh.txt`)
- Lainaus (tuho): "Discover the dramatic story of the 1698 Whitehall Palace fire, a catastrophic blaze that destroyed Europe's largest royal palace in a single day"
- Huomio: varsinainen palosivu antoi HTTP 403 (ei kierretty). Tyyliä ja rakennusvuosia ei saatu.

### Vanha Pyhän Paavalin katedraali (EI LÄHDETTÄ)

- Lähde: St Paul's Cathedral, "William Dugdale's history of St Paul's". Haettu 25.11.2026.
- URL: https://www.stpauls.co.uk/william-dugdales-history-of-st-pauls (`lontoo/stp-dug.txt`)
- Lainaus: "just 10 years before the Great Fire of London destroyed the building"
- Huomio: sivu kertoo tuhon, mutta ei vuotta, tyyliä eikä rakennusvuosia.

### Muut osan 2 kohteet (EI LÄHDETTÄ)

- Big Ben: https://www.parliament.uk/about/living-heritage/building/palace/big-ben/ haettiin (OK 114047 tavua), mutta tallennettu teksti on pelkkää valikkoa (`lontoo/parl-bb.txt`; 1859 ja Gothic 0 osumaa).
- Vanha Westminsterin palatsi: parliament.uk:n robots.txt antoi seuraavalla haulla HTTP 403; ei kierretty.
- Millennium Bridgen portaat: City Bridge Foundation sanoo sillasta "It opened on 10 June 2000, and was transferred to City Bridge Foundation" (`lontoo/cbf-br.txt`); portaista ei mainintaa.
- Victoria Memorial: royal.uk:n sivustokartta (3 sivua, `lontoo/roy-sm1…3.html`) ja Royal Parksin St James's Parkin ja Green Parkin historiasivut eivät mainitse muistomerkkiä.
- Newgaten vankila, Euston Arch, Westminster Bridge: ei haettu; virallista omistajan sivua ei löydetty ilman hakukonetta, ja Historic Englandin luettelosivut (list-entry) ovat robots.txt:llä kiellettyjä ClaudeBotilta.

## Mitä ei saatu

- parliament.uk, hrp.org.uk (Tower, Banqueting House, Hampton Court): HTTP 403; ei kierretty.
- britishmuseum.org ja nhm.ac.uk: robots.txt estää polun ClaudeBotille; ei kierretty.
- Osa 2: historicengland.org.uk list-entry ja crystalpalaceparktrust.org: robots.txt estää ClaudeBotin; parliament.uk robots.txt HTTP 403 toisella haulla; hrp.org.uk Whitehallin palosivu HTTP 403; ornc.org www-osoitteen robots.txt 301 (haettu ilman www:tä).
- Hakukoneita ei käytetty, joten osa kohdesivuista jäi löytymättä.

## Ehdotukset jsoniin (vain KK:n sanalla, omana PR:nä)

Ei kirjata nyt. Jos KK sanoo: lontoo.json Buckinghamin palatsi loppu 1847; toinen itsenäinen lähde Westminster Abbey (tyyli), Queen's House (vuosi 1635, ulkorakenne), Tower Bridge (vuosi 1894). Osa 2: Old Royal Naval College tyyli null → barokki (yksi lähde); toinen itsenäinen lähde Vanha London Bridge (vuosi 1209) ja Albert Memorial (tyyli, jos KK hyväksyy sanan gothic uusgotiikaksi); Whitehallin palatsi purettu 1698 vahvistuu (tulipalo).
