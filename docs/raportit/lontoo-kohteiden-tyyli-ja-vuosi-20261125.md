# Lontoon kohteiden tyyli ja valmistumisvuosi virallisista lähteistä, osa 1 (SK 25.11.2026)

Työlista [100], KK:n päätös 11.58 gqg, P-261124-17; natiivin 324 kohteen tarkistus, kaupunki 4/36 (Pariisi, Wien ja Rooma tehty). Vain raportti: dataa ei muutettu. **Tämä on osa 1: Lontoon 31 kohteesta yritettiin 15, loput 16 jäivät tästä erästä pois (ks. "Ei yritetty").**

Menetelmä sama kuin aiemmissa: vain `tools/hae-robots.py` (loki: `lontoo/loki.txt`), haut peräkkäin, haettu 25.11.2026, Wikipediaa ja hakukoneita ei käytetty; osoitteet poimittu sivustojen omista linkeistä tai arvattu tunnetuista virallisista sivustoista. Sivut tallennettu kansioon `lontoo/` = `/Users/Shared/Claude/luovutukset/sk-lahteet-20261125/lontoo/` (.html ja .txt). Lainaukset ovat englantia, ≤ 250 merkkiä, tarkistettu `grep -F`:llä tallennetusta .txt-tiedostosta.

Tilan määrittely (KK:N PÄÄTÖS 25.11.2026, B-linjaukset 7): VAHVISTUU = virallinen lähde antaa saman tyylin JA saman valmistumisvuoden; avaus-, vihkimis-, näyttely- ja aloitusvuosi eivät ole valmistumisvuosi (EI VAHVISTU); OSITTAIN = vain toinen kenttä vahvistuu; EROAA = virallinen lähde sanoo toisin kuin json; EI LÄHDETTÄ = virallista lähdettä ei saatu tai se ei sano.

## Yhteenveto

**Vertailupohja:** `docs/kohteet-tyyli/lontoo.json` (main 25.11.2026; 31 kohdetta, kaikki tila luonnos).

**Luvut (31 kohdetta):** yritetty 15, ei yritetty 16. Yritetyistä: VAHVISTUU 0, OSITTAIN 3 (Westminster Abbey tyyli, Queen's House vuosi, Tower Bridge vuosi), EROAA JSONISTA 1 (Buckinghamin palatsi loppu 1847), EI VAHVISTU 2 (Lontoon silmä, Turbiinihalli: avausvuosi), EI LÄHDETTÄ 9 (Lontoon Tower, Kensingtonin palatsi, Royal Observatory, Cutty Sark, Royal Albert Hall, Pyhän Paavalin katedraali, Westminsterin palatsi, British Museum, Natural History Museum). Summa 15.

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

## Ei yritetty tässä erässä (16 kohdetta)

Greenwichin palatsi, Newgaten vankila, Euston Arch, Vanha Westminsterin palatsi, Vanha Pyhän Paavalin katedraali, Crystal Palace 1851, Whitehallin palatsi, Westminster Bridge, Victoria Memorial, Albert Memorial, Old Royal Naval College, Trafalgar Square, Big Ben, Millennium Bridgen portaat, Vanha London Bridge, Dickensin pubi. Syy: virallista osoitetta ei voitu päätellä ilman hakukonetta tai arvaus olisi ollut pelkkää arvausta (kadonneet kohteet, joilla ei ole omaa virallista sivustoa), tai kohde kuuluu sivustoille, joiden sivuja ei saatu auki (Whitehall ja Banqueting House: hrp.org.uk HTTP 403; Old Royal Naval College rmg.co.uk-osoite 404). Nämä jäävät osaan 2, jos KK haluaa.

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

## Mitä ei saatu

- parliament.uk, hrp.org.uk (Tower, Banqueting House, Hampton Court): HTTP 403; ei kierretty.
- britishmuseum.org ja nhm.ac.uk: robots.txt estää polun ClaudeBotille; ei kierretty.
- Hakukoneita ei käytetty, joten osa kohdesivuista jäi löytymättä.

## Ehdotukset jsoniin (vain KK:n sanalla, omana PR:nä)

Ei kirjata nyt. Jos KK sanoo: lontoo.json Buckinghamin palatsi loppu 1847; toinen itsenäinen lähde Westminster Abbey (tyyli), Queen's House (vuosi 1635, ulkorakenne), Tower Bridge (vuosi 1894).
