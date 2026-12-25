// Matkakirjan omat artikkelit Oseanian kaupungeista.
//
// Tiedosto perustettiin 23.8.2026 Sydneyn kaupunkilehden yhteydessä
// (Oseanian laudan pilottikaupunki). Malli on
// js/packs/northamerica-artikkelit.js, joka puolestaan seuraa
// africa-artikkelit.js:ää ja asia-artikkelit.js:ää. Rakenne on sama:
//
//   intro   — lehden ETUSIVUN LEIPÄTEKSTI (Raamattu, "TEKSTIEN
//             PAINOPISTE" 20.8.2026): 7–10 virkkeen johdatus siihen,
//             millainen kaupunki on ja mikä sen merkitys ja historia
//             ovat. Noin 700–1100 merkkiä, 2–3 kappaletta '\n\n'-rajalla
//             ja 1–3 maltillista **lihavointia**. Renderöijä tekee
//             kappaleet ja boldit — ei HTML:ää tänne.
//   teksti  — kolme kappaletta, yhteensä 600–1100 merkkiä. Ensimmäinen
//             kertoo missä ollaan, toinen mitä täällä on tapahtunut,
//             kolmas millaista täällä on nyt. Tämä on Lue lisää
//             -dialogin teksti.
//
// Avaimena on wiki-otsikko, sama jolla cachedSummary hakee: Sydneyn
// kohdalla js/packs/oceania.js antaa sekä wiki-nimeksi että
// näyttönimeksi 'Sydney'. Taulu yhdistetään muiden lautojen tauluihin
// js/sisaltotaulut.js:ssä.
//
// Ei ylisanoja eikä huutomerkkejä: nuoren Foggin innostus kuuluu
// saapumistekstissä, ja tämä on se rauhallinen ääni, joka kertoo
// taustan.
//
// SYDNEY (23.8.2026): jokainen väite tulee samasta erästä kuin lehden
// tekstit (js/packs/kulttuuri-kategoriat.js, avain sydney), ja ne on
// luettu en-Wikipedian raakateksteistä 23.8.2026 (artikkelit "Sydney",
// "Sydney Cove", "Gadigal", "History of Sydney", "Port Jackson",
// "Sydney Mint", "Sydney Observatory"). Sisältölinjaus on
// spec-mantereet.md:n Oseania-kohta: gadigalit ja eora nimetään omilla
// nimillään ennen siirtomaanimiä ja kansa näytetään elävänä.
// ANAKRONISMI: satamansilta (1932) ja oopperatalo (1973) mainitaan
// vain siksi, että ne sanotaan ääneen isoisän ajan ulkopuolisiksi.
//
// MELBOURNE (23.8.2026): jokainen väite tulee samasta erästä kuin lehden
// tekstit (js/packs/kulttuuri-kategoriat.js, avain melbourne), ja ne on
// luettu en-Wikipedian raakateksteistä 23.8.2026 (artikkelit "Melbourne",
// "History of Melbourne", "Hoddle Grid", "Yarra River", "Wurundjeri",
// "Victorian gold rush", "Parliament House, Melbourne",
// "Old Treasury Building, Melbourne", "National Gallery of Victoria" ja
// "William Guilfoyle"). Sisältölinjaus on spec-mantereet.md:n Oseania-osio:
// wurundjerit ja boonwurrungit nimetään omilla nimillään ennen
// siirtomaanimiä. Työaineistoa (faktapohja-melbourne.md,
// tarkistus-melbourne.md) EI ollut kirjoittajan worktreessä, mikä on
// kirjattu kulttuuri-kategoriat.js:n melbourne-lohkon kommenttiin.
// KAKSI VISAVUOTOA KORJATTU 23.8.2026 (tarkistus-melbourne-lehti.md,
// osio D): intron viimeisestä kappaleesta poistettiin "Melbourne oli
// Australian pääkaupunki 1901–1927" (visan kysymykset 1 ja 3 — fakta
// on nyt vain kulttuurilehden nostossa H2), ja teksti-osiosta
// superlatiivi "maailman laajin toiminnassa oleva kaupunkiraitiotie"
// (visan kysymys 4). Molempien tilalla on saman asian toinen puoli:
// vuoden 1873 katukuva ilman kiskovaunuja ja raitiotien aikajana
// 1884 → köysi → sähkö.
export const OCEANIA_ARTIKKELIT = {
  Sydney: {
    intro: 'Sydney on Australian vanhin ja väkirikkain kaupunki, ja se '
      + 'on rakennettu jättimäisen luonnonsataman ympärille. Port '
      + 'Jackson haarautuu kymmeniksi lahdenpoukamiksi, ja kaupunki '
      + 'ulottuu Tyyneltämereltä Sinisille vuorille asti. Sataman '
      + 'eteläreunan '
      + 'poukama tunnettiin eoran kansojen kielellä nimellä '
      + '**Warrane**, ja gadigalit olivat eläneet sen rannoilla kauan '
      + 'ennen eurooppalaisia.'
      + '\n\n'
      + 'James Cook purjehti sataman suun ohi 1770 ja merkitsi sen '
      + 'kartalle Port Jacksoniksi purjehtimatta sisään. Arthur '
      + 'Phillipin ensimmäinen laivasto saapui Botany Bayhin '
      + 'tammikuussa 1788, totesi sen sopimattomaksi ja siirtyi '
      + 'pohjoiseen: rangaistussiirtokunta perustettiin Sydney Coveen '
      + '26. tammikuuta 1788. Vankikuljetukset päättyivät 1840, ja '
      + '1842 Sydney julistettiin kaupungiksi.'
      + '\n\n'
      + 'Isoisän matkavuonna 1873 kaupunki oli keskellä '
      + 'muodonmuutosta. **Kullan tuoma raha rakensi hiekkakivestä '
      + 'kaupungintaloa ja pääpostia yhtä aikaa**, rahapaja löi '
      + 'sovereigneja Macquarie Streetillä ja observatorion aikapallo '
      + 'putosi joka päivä kello yhdeltä. Satamansiltaa ja '
      + 'oopperataloa ei ollut olemassa: ne valmistuivat vasta 1932 '
      + 'ja 1973.',
    teksti: 'Sydney on Australian kaakkoisrannikolla New South Walesin '
      + 'pääkaupunkina. Kaupunki kiertää Port Jacksonin satamaa, jonka '
      + 'lahdenpoukamat ja niemekkeet pilkkovat sen rannat pieniksi '
      + 'kaupunginosiksi. Idässä ovat avomeren hiekkarannat, lännessä '
      + 'Sinisten vuorten hiekkakiviylänkö.'
      + '\n\n'
      + 'Britit perustivat paikalle rangaistussiirtokunnan 1788. '
      + 'Vankikuljetukset päättyivät 1840, ja kullan löytyminen 1851 '
      + 'moninkertaisti väkiluvun: Sydneyssä ja sen esikaupungeissa '
      + 'asui 95 600 ihmistä vuonna 1861 ja lähes 387 000 vuonna 1891. '
      + 'Samalla nousivat ne hiekkakivirakennukset, jotka olivat isoisän '
      + 'lähtövuonna 1873 vielä keskeneräisiä.'
      + '\n\n'
      + 'Nykyään Suur-Sydneyssä asuu noin 5,6 miljoonaa ihmistä, ja '
      + 'yli neljäkymmentä prosenttia heistä on syntynyt ulkomailla. '
      + 'Lautat lähtevät yhä Circular Quaystä kymmenelle reitille, ja '
      + 'kaupungin tunnetuimmat maamerkit — satamansilta ja '
      + 'oopperatalo — ovat molemmat isoisän matkaa myöhempiä.',
  },
  Melbourne: {
    intro: 'Melbourne on Victorian pääkaupunki ja Australian toiseksi '
      + 'väkirikkain kaupunki, ja se on rakennettu Port Phillipin lahden '
      + 'pohjukkaan joen mutkaan. Kulinin kansat, wurundjerit ja '
      + 'boonwurrungit, kokoontuivat joen varrelle kauan ennen brittejä; '
      + 'heidän kielissään seutu on **Naarm** ja joki Birrarung.'
      + '\n\n'
      + 'Britit perustivat kylän 1835, kuvernööri Bourke nimesi sen '
      + '10. huhtikuuta 1837 Britannian pääministerin mukaan, ja Robert '
      + 'Hoddle merkitsi samana vuonna ruudukon, jonka mukaan keskusta '
      + 'yhä kulkee. Kullan löytyminen Victoriasta 1851 muutti kaiken: '
      + 'väkiluku kaksinkertaistui kuukausissa, ja 1865 Melbourne ohitti '
      + 'Sydneyn maan väkirikkaimpana kaupunkina.'
      + '\n\n'
      + 'Isoisän matkavuonna 1873 kaupunki rakensi julkisia talojaan '
      + 'moneen suuntaan. **Parlamenttitalo oli kesken, rahastotalon '
      + 'kultaholvit jäivät tyhjiksi ja taidekokoelma asui kirjaston '
      + 'siivessä**, ja kasvitieteellinen puutarha sai heinäkuussa '
      + 'johtajan, joka muotoili sen nykyiseen asuunsa. Kaduilla kulki '
      + 'hevosomnibusseja; kiskovaunuja ei ollut vielä yhtäkään. '
      + 'Kaupungin rikkain vuosikymmen oli vasta tulossa, ja sen '
      + 'jälkeen tuli lama.',
    teksti: 'Melbourne on Australian kaakkoiskulmassa Port Phillipin '
      + 'lahden pohjois- ja itärannalla. Keskusta on joen mutkassa, ja '
      + 'kaupunki jatkuu pohjoiseen jokilaakson kukkuloille ja kaakkoon '
      + 'Dandenongin suuntaan; lahden rannalla on rivi uimarantoja '
      + 'Port Melbournesta Frankstoniin.'
      + '\n\n'
      + 'Kylä perustettiin 1835 ja sai nimensä 1837. Kullan löytyminen '
      + '1851 kasvatti Melbournen väkiluvun 123 000:een vuoteen 1854 '
      + 'mennessä, ja 1880-luvun tonttibuumin aikaan kaupunkia sanottiin '
      + 'maailman rikkaimmaksi ja Britannian imperiumin toiseksi '
      + 'suurimmaksi Lontoon jälkeen. Vuoden 1888 huipun jälkeen '
      + 'kupla puhkesi, ja lama pysäytti rakentamisen vuosikymmeneksi.'
      + '\n\n'
      + 'Nykyään kaupungissa asuu 5,435 miljoonaa ihmistä eli 19 '
      + 'prosenttia koko Australian väestöstä, ja se on maailman '
      + 'eteläisin yli miljoonan asukkaan kaupunki. Nimi tarkoittaa '
      + 'yleensä lähes 10 000 neliökilometrin aluetta, jolla on 31 '
      + 'kuntaa. Kiskoilla kulkevat vaunut ovat kuuluneet katukuvaan '
      + 'vuodesta 1884, ensin hevosten ja köyden vetäminä ja 1900-luvun '
      + 'alusta sähköllä.',
  },
  /* Aucklandin ja Uuden-Seelannin lohkot liitetty fragmenteista
   * 23.8.2026 (docs/mantereet-tyoaineisto/*-intro-fragmentti.js) —
   * kolme kirjoittajaa tyoskenteli rinnakkain ja Sydneyn agentti loi
   * taman tiedoston. */
  Auckland: {
    intro: 'Auckland on Uuden-Seelannin suurin kaupunki, ja siinä asuu noin '
      + 'kolmasosa koko maan väestöstä. Se on rakennettu kapealle '
      + 'kannakselle kahden sataman väliin: pohjoisessa Waitematā avautuu '
      + 'Hauraki-lahdelle ja Tyynellemerelle, etelässä Manukau '
      + 'Tasmaninmerelle. Kannaksen alla on **Aucklandin '
      + 'tulivuorikenttä, jolla on purkautunut ainakin 53 tulivuorta** '
      + 'viimeisten 193 000 vuoden aikana.'
      + '\n\n'
      + 'Maorit asettuivat kannakselle noin 1350, ja sen maorinimi on '
      + 'Tāmaki Makaurau, ”Tāmaki jota moni halusi”. Linnoitettuja pā-kyliä '
      + 'nousi tulivuorenhuipuille. Ngāti Whātua Ōrākein ylipäällikkö '
      + 'Āpihai Te Kawau allekirjoitti Waitangin sopimuksen maaliskuussa '
      + '1840 ja lahjoitti pian sen jälkeen maata Waitematān rannalta '
      + 'kuvernööri William Hobsonille uuden pääkaupungin paikaksi. '
      + 'Kaupunki perustettiin 18. syyskuuta 1840.'
      + '\n\n'
      + 'Auckland oli Uuden-Seelannin pääkaupunki 1841–1865, kunnes '
      + 'hallinto siirtyi Eteläsaarta lähemmäksi Wellingtoniin. **Isoisän '
      + 'lähtövuonna 1873 menetyksestä oli kulunut kahdeksan vuotta**, mutta '
      + 'kaupunki kasvoi yhä satamansa varassa: kauri-pihka oli sen '
      + 'tärkein vientitavara vuosisadan jälkipuoliskon.',
    teksti: 'Auckland sijaitsee Uuden-Seelannin Pohjoissaaren yläosassa '
      + 'kapealla kannaksella, joka on Māngere Inletin ja Tāmaki-joen '
      + 'kohdalla alle kahden kilometrin levyinen. Kaupunkia ympäröivät '
      + 'sademetsän peittämät kukkulat, lännessä Waitākeren ja kaakossa '
      + 'Hunuan vuoret, ja idässä ovat Hauraki-lahden saaret.'
      + '\n\n'
      + 'Kannaksesta käytiin kauan kamppailua sen hyvän maan takia: '
      + '1700-luvun alussa aluetta hallitsi Te Waiohua -heimoliitto ja '
      + '1740-luvulta lähtien Ngāti Whātua Ōrākei. Britit perustivat '
      + 'kaupungin 1840 ja tekivät siitä pääkaupungin 1841. 1860-luvun '
      + 'alussa kaupunkiin sijoitettiin 12 000 imperiumin sotilasta ja '
      + 'etelään rakennettiin Great South Road; väkiluku kasvoi 1 500:sta '
      + 'vuonna 1841 yli 12 000:een vuonna 1864.'
      + '\n\n'
      + 'Nykyään Auckland on maan talouden keskus, ja sen satama käsitteli '
      + 'vuonna 2015 kolmanneksen koko maan konttiliikenteestä. Kaupunkia '
      + 'sanotaan purjeiden kaupungiksi: veneitä on rekisteröity 135 000 ja '
      + 'noin joka kolmas kotitalous omistaa sellaisen. Ilmasto on lauhkea '
      + 'ja merellinen, ja Auckland on Uuden-Seelannin lämpimin suuri '
      + 'keskus.',
  },
  /* WELLINGTON (Opus 23.8.2026). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain wellington): väitteet on
   * luettu en-Wikipedian raakateksteistä 23.8.2026, ja pohjana ovat
   * faktapohja-wellington.md ja tarkistus-wellington.md.
   * Tarkistusraportin vaatimat kohdat näkyvät myös täällä:
   * pääkaupunkiasema kerrotaan tarkenteella "itsenäisen valtion", ja
   * māorit näkyvät nykyisenä kansana (mana whenua, Taranaki Whānui).
   * Tuulisuuden lukuja, Cookinsalmen leveyttä eikä elokuva-alaa ei
   * mainita, koska ne ovat laudan visan omia vastausfaktoja. */
  Wellington: {
    intro: 'Wellington on Uuden-Seelannin pääkaupunki ja maailman '
      + 'eteläisin itsenäisen valtion pääkaupunki, ahtautunut Pohjoissaaren '
      + 'lounaiskärjessä sataman ja jyrkkien mäkien väliin. Sataman māorinkielinen nimi on '
      + '**Te Whanganui-a-Tara**, Taran suuri satama, ja alueen mana '
      + 'whenua ovat Taranakin iwit, jotka muuttivat tänne 1820- ja '
      + '1830-luvulla.'
      + '\n\n'
      + 'Pääkaupungiksi kaupunki tuli 1865, kun hallituksen istuinpaikka '
      + 'siirrettiin Aucklandista lähemmäs Eteläsaarta: parlamentti '
      + 'kokoontui täällä ensimmäisen kerran heinäkuussa 1865, kun '
      + 'asukkaita oli vasta 4 900. Vuoden 1855 maanjäristys oli sitä ennen '
      + 'nostanut maata kahdesta kolmeen metriä ja tehnyt keskustalle uutta '
      + 'maata sinne, missä oli ollut satamaa. **Isoisän lähtövuonna 1873 '
      + 'pääkaupunki oli vasta kahdeksan vuoden ikäinen**, ja talot '
      + 'rakennettiin puusta, joka joustaa järistyksessä kiveä paremmin.'
      + '\n\n'
      + 'Nykyään kaupunki tunnetaan hallinnostaan, museoistaan ja '
      + 'kahviloistaan, ja köysirata nousee keskustasta Kelburnin '
      + 'kasvitieteelliselle puutarhalle. Aidattu Zealandia on tuonut '
      + 'esikaupunkeihin takaisin lintuja, jotka ihmisen tuomat pedot '
      + 'olivat karkottaneet.',
    teksti: 'Wellington sijaitsee Pohjoissaaren lounaiskärjessä '
      + 'Cookinsalmen rannalla, Remutaka-vuoriston ja sataman välissä. '
      + 'Liikekeskusta on Lambtonin sataman rannassa aktiivisen '
      + 'murroslinjan vieressä, ja heti sen länsipuolella maa kohoaa '
      + 'jyrkästi, joten esikaupungit ovat rinteillä keskustan yläpuolella. '
      + 'Idässä on Miramarin niemimaa, joka liittyy muuhun kaupunkiin '
      + 'Rongotain matalalla kannaksella.'
      + '\n\n'
      + 'Waitangin tribunaali on todennut, että sopimuksen '
      + 'allekirjoitusaikaan 1840 alueen mana whenua -asema oli viidellä '
      + 'iwillä, ja Uuden-Seelannin komppania osti maat 1839 ja 1844. '
      + 'Hallituksen istuinpaikka siirtyi tänne 1865, ja vuoden 1855 '
      + 'järistyksen jälkeen kaupunki rakennettiin vuosikymmeniksi lähes '
      + 'kokonaan puusta.'
      + '\n\n'
      + 'Nykyään keskusta on tiivis ja kävelykelpoinen: rantaraitti kulkee '
      + 'museoiden ohi Oriental Bayn rannalle, ja kaupungissa on enemmän '
      + 'kahviloita asukasta kohden kuin New Yorkissa. Kolmasosa '
      + 'asukkaista on syntynyt ulkomailla. Maa muistuttaa itsestään yhä: '
      + 'asukkaat huomaavat useita järistyksiä vuodessa, ja uudet '
      + 'suurrakennukset tehdään tukieristyksellä.',
  },
  'Uusi-Seelanti': {
    intro: 'Uusi-Seelanti on kaksi pitkää, vuorista saarta eteläisellä '
      + 'Tyynellämerellä. Polynesialaiset '
      + 'purjehtijat löysivät ne avomeren yli satoja vuosia ennen '
      + 'eurooppalaisia ja antoivat maalle nimen Aotearoa, pitkän '
      + 'valkoisen pilven maa. Eristys teki luonnosta ainutlaatuisen: '
      + 'maanisäkkäitä ei ollut lepakoita lukuun ottamatta, ja linnut '
      + 'ottivat niiden paikat.'
      + '\n\n'
      + 'Vuonna 1840 kruunu ja yli viisisataa päällikköä allekirjoittivat '
      + 'Waitangin sopimuksen, jonka englannin- ja māorinkielinen teksti '
      + 'lupasivat eri asiat — ja juuri siitä syntyivät Uuden-Seelannin '
      + 'sodat, jotka päättyivät vasta vuonna 1872. Vuonna 1873 rauha on '
      + 'siis vuoden vanha ja maakysymys yhä auki. **Māorikulttuuri elää '
      + 'vahvana**: kaiverretut kanootit, kokoontumispaikat ja kasvojen '
      + 'kuviot ovat arkea, eivät museotavaraa.'
      + '\n\n'
      + 'Etelässä Otagon kultaryntäys muutti maakunnan vuosikymmenessä, '
      + 'pohjoisessa Rotoruan geysirit ja Vaaleanpunaiset ja Valkoiset '
      + 'Terassit vetävät matkailijoita, ja lampaat kantavat taloutta. '
      + 'Isoisän matka osuu tähän hetkeen tarkasti: tulivuori vie '
      + 'terassit kolmentoista vuoden päästä, ja yhdeksän vuoden päästä '
      + 'laiva nimeltä Dunedin vie ensimmäisen jäähdytetyn lihalastin '
      + 'Lontooseen.',
  },
  /* Australian maaintro liitetty fragmentista 23.8.2026. */
  Australia: {
    intro: 'Australia ei ole vuonna 1873 vielä yksi maa vaan kuusi '
      + 'erillistä brittisiirtokuntaa, joilla on omat parlamenttinsa, '
      + 'lakinsa ja jopa raideleveytensä; liittovaltio syntyy vasta '
      + '1901. Aboriginaalikansat ovat asuttaneet mannerta 50 000–65 000 '
      + 'vuotta ja muodostaneet jopa viisisataa kieli- ja alueryhmää, '
      + 'joiden tähtitieto ja maanhoito ovat yhä käytössä. Viimeinen '
      + 'vankilaiva saapui Fremantleen 1868, joten rangaistussiirtolan '
      + 'aika on vasta juuri päättynyt. Kultaryntäykset kasvattivat '
      + 'väkiluvun 430 000:sta yli miljoonaan kymmenessä vuodessa ja '
      + 'tekivät Melbournesta suurimman kaupungin, ja hienovillaiset '
      + 'merinolampaat, joita tuotiin ensimmäisen kerran 1797, olivat jo '
      + '1844 puolet siirtokunnan viennistä. Mantereen eläimistö on niin '
      + 'omanlaisensa, että ensimmäiset tutkijat pitivät nokkasiippaa '
      + 'vuonna 1799 huijauksena. Edellisenä vuonna valmistunut '
      + 'mannertenvälinen lennätinlinja on juuri lopettanut Australian '
      + 'eristyneisyyden: viesti Eurooppaan kulkee nyt tunneissa eikä '
      + 'kuukausissa. Isoisän matkapäiväkirja saapuu mantereelle '
      + 'hetkellä, jolloin sen kuusi osaa ovat vasta löytämässä '
      + 'toisiaan.',
  },
  /* Brisbanen kaksi väkilukua eivät ole lehden omasta erästä, joten ne
   * on tarkistettu erikseen en-Wikipedian artikkelista Brisbane
   * 23.8.2026: Australian tilastokeskuksen arvio Greater Brisbanen
   * väestöstä on 2 833 524 (kesäkuu 2025) ja Kaakkois-Queenslandin
   * 4,1 miljoonaa (2024). Siksi tässä sanotaan kaupunkiseutu eikä
   * kaupunki — kaupungin oma luku on selvästi pienempi. */
  Brisbane: {
    intro: 'Brisbane on Queenslandin pääkaupunki ja Australian '
      + 'kolmanneksi väkirikkain kaupunki, ja se on rakennettu joen '
      + 'mutkien varaan noin viidentoista kilometrin päähän Moreton Bayn '
      + 'suulta. Keskusta seisoo niemekkeellä, jonka ympäri joki kaartaa '
      + 'lähes umpeen; turrbalin ja yagaran kielissä paikan nimi on '
      + '**Meanjin, myös Magandjin**. Seudulla on asuttu yli 22 000 '
      + 'vuotta.'
      + '\n\n'
      + 'Britit perustivat paikalle rangaistussiirtolan, ensin '
      + 'Redcliffeen 1824 ja jo seuraavana vuonna joen mutkaan. Siirtola '
      + 'suljettiin 1842, alue avattiin vapaalle asutukselle, ja '
      + 'kesäkuussa 1859 kuningatar Viktoria erotti Queenslandin omaksi '
      + 'siirtokunnaksi. Brisbanesta tuli sen pääkaupunki.'
      + '\n\n'
      + 'Isoisän matkavuonna 1873 kaupunki rakensi itselleen julkiset '
      + 'talonsa. **Parlamenttitalon julkisivu oli avattu 1868, mutta '
      + 'pylväiköt valmistuivat vasta 1878**, pääposti oli ollut auki '
      + 'vuoden ja sen tiloissa asui Queenslandin museo, ja Wickham '
      + 'Terracen tuulimylly oli jo puolen vuosisadan ikäinen '
      + 'signaaliasema. Story Bridgeä ja South Bankin puistoja ei ollut: '
      + 'ne ovat vuosilta 1940 ja 1992.',
    teksti: 'Brisbane sijaitsee Australian itärannikolla Queenslandin '
      + 'kaakkoiskulmassa. Keskusta on Brisbane-joen niemekkeellä, ja '
      + 'kaupunki leviää joen tulvatasangolle Tyynenmeren ja Taylorin ja '
      + 'D’Aguilarin vuorijonojen väliin. Rannikko jatkuu etelään Gold '
      + 'Coastin ja pohjoiseen Sunshine Coastin hiekkarantoina.'
      + '\n\n'
      + 'Kaupunki alkoi rangaistussiirtolana 1824 ja tuli Queenslandin '
      + 'pääkaupungiksi 1859. Vuosisadan loppu oli satamakaupungin aikaa: '
      + 'joki oli tie Ipswichiin siihen asti kun rautatie valmistui 1875, '
      + 'ja laivat toivat saksalaisia, skotlantilaisia ja irlantilaisia '
      + 'siirtolaisia. Helmikuun 1893 suurtulva peitti kaupungin alavat '
      + 'osat ja vei mukanaan ensimmäisen Victoria Bridgen.'
      + '\n\n'
      + 'Nykyään Brisbanen kaupunkiseudulla asuu noin 2,8 miljoonaa '
      + 'ihmistä ja koko Kaakkois-Queenslandissa 4,1 miljoonaa. Joki on yhä kulkuväylä: '
      + 'CityCat-katamaraanit kuuluvat samaan lippujärjestelmään kuin '
      + 'bussit ja junat. Kaupungin esikaupungit tunnistaa tolppien '
      + 'päälle nostetuista puutaloista, joiden verannat tehtiin '
      + 'subtrooppista ilmastoa varten.',
  },
  /* PERTH (23.8.2026). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain perth): väitteet on luettu
   * en-Wikipedian raakateksteistä 23.8.2026, ja pohjana ovat
   * faktapohja-perth.md ja tarkistus-perth.md. AVAIN ON WIKI-OTSIKKO
   * 'Perth (Länsi-Australia)', koska js/packs/oceania.js antaa Perthille
   * juuri sen wiki-nimen (suomeksi pelkkä Perth on täsmennyssivu) ja
   * ui.js hakee taulusta arvolla city.wiki ?? city.name — pelkällä
   * nimellä 'Perth' merkintä ei löytyisi lainkaan. Tarkistusraportin
   * korjaus näkyy myös täällä: kuvernöörintalon paikkaa ei väitetä
   * samaksi kuin Stirlingin telttaleirin. Eristyneisyyttä, Jakarta-
   * vertailua eikä Fremantle Doctorin viilennystä ei mainita, koska ne
   * ovat laudan OCEANIA_FACTS-kohdan omia faktoja. */
  'Perth (Länsi-Australia)': {
    intro: 'Perth on Länsi-Australian pääkaupunki ja Australian '
      + 'neljänneksi väkirikkain kaupunki. Se on rakennettu Swan-joen '
      + 'pohjoisrannalle sinne, missä Mount Elizan juurella pulppusi '
      + 'seudun ainoa ympärivuotinen makean veden lähde. '
      + 'Whadjuk-noongarit tunsivat lähteen nimellä **Goonininup** ja '
      + 'kaupungin paikan nimellä Boorloo kauan ennen kuin siirtokunta '
      + 'perustettiin 1829.'
      + '\n\n'
      + 'Kaupunki kasvoi hitaasti. Kun muu Australia oli lopettamassa '
      + 'rangaistusvankien tuontia, Länsi-Australia pyysi 1850 '
      + 'itselleen vankeja työvoimapulan takia: kahdeksassatoista '
      + 'vuodessa saapui 9 721 vankia, enemmän kuin siirtokunnassa oli '
      + 'vapaita uudisasukkaita. Heidän työnsä jälki on yhä keskustassa, '
      + 'kaupungintalossa ja kuvernöörintalossa.'
      + '\n\n'
      + '**Isoisän lähtövuonna 1873 järjestelmä oli juuri purettu**: '
      + 'viimeinen vankilaiva oli tullut 1868 ja vankien pääjohtajan '
      + 'virka lakkautettu 1872. Perth oli silloin kolmentuhannen '
      + 'asukkaan pikkukaupunki, jonka sivukadut olivat paljasta '
      + 'hiekkaa. Kultaryntäys tuli vasta kahdenkymmenen vuoden päästä '
      + 'ja muutti kaiken.',
    teksti: 'Perth on Australian lounaiskulmassa, ja suurin osa '
      + 'kaupungista on Swanin rannikkotasangolla Intian valtameren ja '
      + 'Darling-jyrkänteen välissä. Keskusta on Swan-joen '
      + 'pohjoisrannalla siinä kohdassa, jossa joki levenee Perth '
      + 'Wateriksi, ja satamakaupunki Fremantle on joen suulla '
      + 'lounaassa.'
      + '\n\n'
      + 'Siirtokunta perustettiin 1829, ja se otti vastaan '
      + 'rangaistusvankeja 1850–1868. Kaupungintalo valmistui 1870 ja '
      + 'Mount Elizan rinne rauhoitettiin puistoksi 1871. Kultalöydöt '
      + 'Coolgardiessa, Kalgoorliessa ja Murchisonissa kasvattivat '
      + 'siirtokunnan väkiluvun 23 000:sta 180 000:een vuosisadan '
      + 'vaihteeseen mennessä, ja rahapaja avattiin 1899.'
      + '\n\n'
      + 'Nykyään Suur-Perthissä asuu yli 2,3 miljoonaa ihmistä. Kings '
      + 'Park on Länsi-Australian suosituin yksittäinen käyntikohde, ja '
      + 'whadjuk-noongarien maankäyttösopimus Perthin alueesta '
      + 'vahvistettiin liittovaltion tuomioistuimessa joulukuussa 2021.',
  },
  /* ADELAIDE (24.8.2026). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain adelaide): väitteet on luettu
   * en-Wikipedian raakateksteistä 24.8.2026, ja pohjana ovat
   * faktapohja-adelaide.md sekä tarkistus-adelaide.md (jälkimmäinen ei ole
   * työpuussa vaan committissa 5536e097). AVAIN ON WIKI-OTSIKKO 'Adelaide',
   * koska js/packs/oceania.js antaa kaupungille juuri sen wiki-nimen ja
   * ui.js hakee taulusta arvolla city.wiki ?? city.name. Tarkistusraportin
   * pakolliset korjaukset eivät kosketa tätä merkintää, mutta sen linja on
   * sama: kaurnat nimetään omalla nimellään ennen siirtomaanimiä ja
   * näytetään elävänä kansana. Rundle Mallia, Barossaa ja puistovyöhykettä
   * käsitellään lyhyesti, koska ne ovat laudan OCEANIA_FACTS- ja
   * kulttuurivisan omia aiheita — intro ei toista niiden sanamuotoja.
   * Ivaritjin kohdalla käytetään "Kaurna"-artikkelin varovaista muotoilua:
   * hän oli todennäköisesti viimeinen täysin kaurnalaista syntyperää ollut
   * ihminen ja kielen viimeinen tunnettu puhuja ennen sen elvytystä. */
  Adelaide: {
    intro: 'Adelaide on Etelä-Australian pääkaupunki ja Australian '
      + 'viidenneksi väkirikkain kaupunki. Se sijaitsee Adelaiden tasangolla '
      + 'Saint Vincentin lahden ja Mount Lofty Rangesin välissä, mantereen '
      + 'etelärannikolla. Kaurnat ovat tasangon perinteinen kansa, ja '
      + 'kaupungin keskustan kaurnankielinen nimi on **Tarndanya**, punaisen '
      + 'kengurun kallio.'
      + '\n\n'
      + 'Kaupunki suunniteltiin ennen kuin sitä oli. Siirtokunta perustettiin '
      + 'Edward Gibbon Wakefieldin teorian varaan vapaiden siirtolaisten '
      + 'maaksi, hallinto julistettiin alkaneeksi 28. joulukuuta 1836, ja '
      + 'eversti William Light piirsi seuraavana vuonna ruutukaavan viisine '
      + 'aukioineen ja sitä kiertävine puistorenkaineen. '
      + '**Vankisiirtolan menneisyyttä Adelaidella ei ole** — toisin kuin '
      + 'Sydneyllä, Brisbanella ja Hobartilla.'
      + '\n\n'
      + 'Isoisän lähtövuonna kaupunki oli vasta kolmenkymmenenseitsemän '
      + 'vuoden ikäinen, ja sen uusi krikettikenttä Adelaide Oval avattiin '
      + 'lauantaina 13. joulukuuta 1873. Ympäristöön oli jo asettunut '
      + 'saksalaisia luterilaisia, jotka olivat tuoneet mukanaan '
      + 'viiniköynnökset.',
    teksti: 'Adelaide on kapea kaupunkinauha Etelä-Australian rannikolla: '
      + 'rannalta Mount Lofty Rangesin juurelle on parikymmentä kilometriä, '
      + 'mutta pohjoisesta etelään nauha venyy Gawlerista Sellicks Beachille '
      + 'lähes sata kilometriä. Keskusta on Torrens-joen eteläpuolella ja '
      + 'North Adelaide sen pohjoispuolella; molempia kiertää sama '
      + 'puistovyöhyke.'
      + '\n\n'
      + 'Siirtokunta julistettiin 1836 ja kaupunki kaavoitettiin 1837. '
      + 'Krikettikenttä avattiin 1873, Torrens padottiin altaaksi 1881, ja '
      + '1890-luvun lamasta selvittiin viinin ja kuparin varassa. '
      + 'Ensimmäisen maailmansodan aikana seudun saksalaiset paikannimet '
      + 'vaihdettiin, ja vanhat nimet palautettiin vasta 1935.'
      + '\n\n'
      + 'Nykyään suuralueella asuu noin 1,47 miljoonaa ihmistä. Maaliskuussa '
      + '2018 kaurnat tunnustettiin koko Adelaiden alueen perinteisiksi '
      + 'omistajiksi, ja joulukuussa 2021 kaupunki sai maailman toisena '
      + 'National Park City -nimityksen.',
  },
  /* HOBART (24.8.2026). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain hobart): väitteet on luettu
   * en-Wikipedian raakateksteistä 24.8.2026, ja pohjana ovat
   * faktapohja-hobart.md sekä riippumaton tarkistus-hobart.md (ei tässä
   * työpuussa, luettu commitista 0b8a3a1b). AVAIN ON WIKI-OTSIKKO
   * 'Hobart', koska js/packs/oceania.js antaa Hobartille juuri sen
   * wiki-nimen ja ui.js hakee taulusta arvolla city.wiki ?? city.name.
   * Tarkistuksen korjaus näkyy myös täällä: perustamiskuukausi on
   * HELMIKUU 1804 (infolaatikko 20.2., Sullivans Cove -artikkeli 21.2.),
   * ei elokuu. Kulttuurivisan vastausta "rangaistussiirtola ja satama"
   * ei toisteta sanamuotona: introssa sanotaan, että Britannia perusti
   * paikan ottaakseen vastaan kotimaassa tuomittuja. Port Arthuria ei
   * mainita täällä lainkaan — se on eri paikkakunta 97 km:n päässä ja
   * kerrotaan lehden historia-sivulla. */
  Hobart: {
    intro: 'Hobart on Tasmanian pääkaupunki ja Australian eteläisin '
      + 'osavaltiopääkaupunki. Se on rakennettu Derwentin suistoon, ja sen '
      + 'satama on maailman toiseksi syvin luonnonsatama. Kaupungin yllä '
      + 'kohoaa 1 271 metrin korkuinen **kunanyi eli Wellingtoninvuori**, '
      + 'ja maa, jolla kaupunki seisoo, tunnetaan muwinina-kansan nimellä '
      + 'nipaluna.'
      + '\n\n'
      + 'Britannia perusti paikan helmikuussa 1804 ottaakseen vastaan '
      + 'kotimaassa tuomittuja, ja Sydneyn jälkeen se on Australian vanhin '
      + 'pääkaupunki. Valaanpyynti nousi nopeasti pääelinkeinoksi: jonkin '
      + 'aikaa Hobart oli eteläisen valtameren tärkein valaanpyyntisatama. '
      + 'Vankikuljetusten päätyttyä 1850-luvulla kaupunki vuorotteli kasvun '
      + 'ja hiljaisten vuosikymmenten välillä.'
      + '\n\n'
      + '**Isoisän lähtövuonna 1873** Hobart oli jo mannermaan '
      + 'kultakaupunkien varjossa, mutta satamassa varustettiin yhä '
      + 'valaanpyytäjiä ja Derwentissä kävi Venäjän laivasto. Nykyään '
      + 'Suur-Hobartissa asuu noin 255 000 ihmistä, kaupunki on Australian '
      + 'ja Ranskan Etelämanner-ohjelmien kotisatama ja sen tunnetuin '
      + 'käyntikohde on kallioon louhittu MONA-taidemuseo.',
    teksti: 'Hobart on Tasmanian kaakkoiskulmassa Derwentin suistossa. '
      + 'Läntinen ranta kantaa vanhan keskustan, Salamanca Placen '
      + 'hiekkakivimakasiinit ja Battery Pointin, ja sen takaa maa nousee '
      + 'jyrkästi kunanyin rinteille; itäiselle rannalle mennään Tasman '
      + 'Bridgen yli.'
      + '\n\n'
      + 'Siirtokunta aloitti 1803 Risdon Covessa ja siirtyi helmikuussa 1804 '
      + 'vastarannalle Sullivans Coveen. Valaanpyynti alkoi Derwentissä 1805 '
      + 'ja oli huipussaan 1830-luvulla; viimeinen siirtomaakauden '
      + 'pyyntialus lähti kaupungista 1898. Theatre Royal avattiin 1837 ja '
      + 'kaupungintalo 1866, ja molemmat ovat yhä käytössä.'
      + '\n\n'
      + 'Tasmanian alkuperäiskansaa pidettiin pitkään virheellisesti '
      + 'sukupuuttoon kuolleena; Unesco poisti sitä väittäneen asiakirjan '
      + 'sivuiltaan huhtikuussa 2023. Kaupungin halki virtaavassa purossa '
      + 'elää villejä vesinokkaeläimiä, ja eteläiset sileävalaat ovat '
      + 'alkaneet palata jokisuistoon.',
  },
  'Darwin (Australia)': {
    intro: 'Darwin on Pohjoisterritorion pääkaupunki ja Australian '
      + 'pohjoisin, pienin ja sateisin osavaltiotason pääkaupunki. Se '
      + 'on rakennettu matalalle törmälle Darwin Harbourin yllä, ja '
      + 'larrakia-kansa on tuntenut paikan nimellä **Garramilla**, '
      + '”valkoinen kivi”, kauan ennen eurooppalaisia. Nimen Port '
      + 'Darwin antoi 1839 HMS Beaglen päällikkö John Clements Wickham '
      + 'luonnontieteilijä Charles Darwinin mukaan.'
      + '\n\n'
      + 'Asutus syntyi vasta 1869, kun Etelä-Australian maanmittari '
      + 'George Goyder pystytti Fort Hillin juurelle 135 hengen leirin '
      + 'ja nimesi sen Palmerstoniksi. **Vuosi ennen isoisän matkaa, '
      + 'elokuussa 1872, valmistui ylimaalinnettu lennätinlinja**, joka '
      + 'yhdisti Adelaiden Darwiniin; Jaavan merikaapeli oli tuotu '
      + 'rantaan jo edellisenä marraskuuna, ja viestin matka Eurooppaan '
      + 'lyheni kuukausista tunteihin. Kaupunki sai nimekseen Darwin '
      + 'vasta 1911.'
      + '\n\n'
      + 'Darwin on rakennettu lähes kokonaan uudelleen neljä kertaa: '
      + 'kahden hirmumyrskyn, sodanaikaisten pommitusten ja hirmumyrsky '
      + 'Tracyn jäljiltä. Nykyinen kaupunki on siksi nuori, ja siinä '
      + 'asuu vajaat 140 000 ihmistä eli lähes kaksi kolmasosaa koko '
      + 'territorion väestöstä.',
    teksti: 'Darwin on Australian pohjoisrannikolla kapealla niemellä '
      + 'sataman ja avomeren välissä. Ilmasto on trooppista savannia: '
      + 'päivän ylin lämpötila on lähes sama ympäri vuoden, ja vuoden '
      + 'jakaa kahtia sade. Stuart Highway alkaa täältä ja jatkuu halki '
      + 'mantereen Port Augustaan asti, ja Kaakkois-Aasia on lähempänä '
      + 'kuin Australian eteläiset suurkaupungit.'
      + '\n\n'
      + 'Kultakentät ja Palmerstonista Pine Creekiin rakennettu rautatie '
      + 'toivat 1870-luvulla suuren joukon kiinalaisia työläisiä, ja '
      + 'kaupungin sydämeen syntyi 1874 Chinatown. Se hävitettiin maan '
      + 'tasalle 1942, kun japanilaiset pommittivat satamaa ja '
      + 'kaupunkia; jouluna 1974 hirmumyrsky Tracy kaatoi lopun. '
      + 'Kaupunki rakennettiin joka kerta uudelleen samalle paikalle.'
      + '\n\n'
      + 'Nykyään Mindil Beachin auringonlaskumarkkinat kokoontuvat '
      + 'kuivan kauden iltoina, ja laksa-nuudelikeitto on kaupungin '
      + 'suosikkiruoka. Vuonna 1997 perustettu Larrakia Nation '
      + 'Aboriginal Corporation edustaa seudun alkuperäisiä asukkaita, '
      + 'ja maaliskuussa 2021 yksi kaupungin rannoista sai takaisin '
      + 'larrakia-nimensä Bundilla Beach.',
  },
  /* PORT MORESBY (24.8.2026). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain portmoresby): väitteet on
   * luettu en-Wikipedian raakateksteistä 24.8.2026, ja pohjana ovat
   * faktapohja-portmoresby.md sekä sen riippumaton tarkistus
   * tarkistus-portmoresby.md (commit 1fa359ae), joka voittaa
   * ristiriidoissa. AVAIN ON WIKI-OTSIKKO 'Port Moresby', jonka
   * js/packs/oceania.js antaa kaupungille sekä wiki- että
   * näyttönimeksi; ui.js hakee taulusta arvolla city.wiki ?? city.name.
   *
   * Vuosi 1873 on nostettu heti toiseen kappaleeseen, koska se on
   * isoisän matkan vuosi: kapteeni John Moresby purjehti tänne HMS
   * Basiliskilla HELMIKUUSSA 1873 ja nimesi ankkuripaikan. Aiempi
   * asutus sanotaan ENNEN sitä — motut ja koitabut omistavat paikan
   * maat yhä — jottei nimeäminen näytä paikan syntyhetkeltä. Sama
   * ratkaisu kuin lehden nostossa K1.
   *
   * Kulttuurivisan (js/packs/oceania-questions.js) vastauksista maa ja
   * saari löytyvät tästä introsta; kielten määrä, vuoristosyy ja tok
   * pisin ovat lehden matkaoppaan jaksossa 3. */
  'Port Moresby': {
    intro: 'Port Moresby on Papua-Uuden-Guinean pääkaupunki ja maan '
      + 'suurin kaupunki. Se on Uuden-Guinean saaren eteläisellä '
      + 'rannikolla Korallimeren rannalla, kukkuloiden ja lahtien väliin '
      + 'levinneenä. Paikka, jolle kaupunki nousi, on ollut motu- ja '
      + 'koitabu-kansojen asuinseutua vuosisatoja, ja he omistavat sen '
      + 'maat yhä.'
      + '\n\n'
      + '**Helmikuussa 1873 — isoisän lähtövuonna — kuningattaren '
      + 'laivaston kapteeni John Moresby purjehti tänne HMS '
      + 'Basiliskilla** kartoittamaan saaren etelärannikkoa. Hän nimesi '
      + 'lahden isänsä Fairfax Moresbyn mukaan ja merkitsi Paga-kukkulan '
      + 'edustan ankkuripaikan kartoilleen nimellä Port Moresby. '
      + 'Marraskuussa 1873 saapuivat ensimmäiset lähetysseuran '
      + 'opettajat, ja 1885 erikoiskomissaari valitsi paikan siirtomaan '
      + 'hallintopaikaksi.'
      + '\n\n'
      + 'Itsenäisyys tuli syyskuussa 1975, ja Waiganin uudelle '
      + 'hallintoalueelle rakennettiin parlamentti, kansallismuseo ja '
      + 'kirjasto. **Vuoden 2024 väestönlaskennassa kaupungissa asui '
      + '756 754 ihmistä** — yli kaksinkertaisesti enemmän kuin vuonna '
      + '2011.',
    teksti: 'Port Moresby on Uuden-Guinean saaren kaakkoisniemellä, '
      + 'Korallimeren rannalla. Kaupunki levittäytyy kukkuloiden ja '
      + 'lahtien väliin: vanha keskusta on Paga- ja Touaguba-kukkuloiden '
      + 'välisellä kannaksella sataman äärellä, uusi hallintoalue '
      + 'Waigani noin seitsemän kilometrin päässä koilliseen. Ilmasto on '
      + 'trooppista savannia ja kuivempi kuin missään muualla '
      + 'Uudella-Guinealla.'
      + '\n\n'
      + 'Motu- ja koitabu-kansat asuivat rannikolla ja sisämaan '
      + 'kukkuloilla jo ennen eurooppalaisia. Kapteeni John Moresby '
      + 'kartoitti sataman 1873, Britannia julisti alueen '
      + 'suojelualueekseen 1884 ja Australia hallitsi Papuaa vuodesta '
      + '1906. Toisessa maailmansodassa kaupunki oli liittoutuneiden '
      + 'viimeinen tukikohta saarella.'
      + '\n\n'
      + 'Nykyään Port Moresby on lounaisen Tyynenmeren suurimpia '
      + 'kaupunkeja Australian ja Uuden-Seelannin ulkopuolella. '
      + 'Kaupungin alkuperäisiä maanomistajia edustaa Motu Koita '
      + 'Assembly, joka hallinnoi kymmentä tunnustettua kylää — ainoa '
      + 'laatuaan koko maassa.',
  },
  /* CHRISTCHURCH (24.8.2026). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain christchurch): väitteet on
   * luettu en-Wikipedian raakateksteistä 24.8.2026, ja pohjana ovat
   * faktapohja-christchurch.md sekä sen riippumaton tarkistus
   * tarkistus-christchurch.md, joka voittaa ristiriidoissa. AVAIN ON
   * WIKI-OTSIKKO 'Christchurch', jonka js/packs/oceania.js antaa
   * kaupungille sekä wiki- että näyttönimeksi.
   *
   * Vuosi 1873 on nostettu toisen kappaleen loppuun, koska se on
   * isoisän matkan vuosi: ChristChurch-katedraalin rakennustyö
   * käynnistyi uudelleen juuri silloin, kun Benjamin Mountfort otti
   * hankkeen johtoonsa kahdeksan vuoden rahapulakatkon jälkeen.
   * Waitaha, kāti māmoe ja kāi tahu sanotaan ENNEN Canterbury-
   * yhdistystä, jottei siirtokunnan perustaminen näytä seudun
   * alkuhetkeltä.
   *
   * VISASÄÄNTÖ (js/packs/oceania-questions.js, kohta christchurch):
   * kysymyksen 1 vastaus "Eteläsaari" on tässä introssa, ja se
   * sanotaan koko lehdessä vain kahdesti — tässä ja lehden
   * Matkailijalle-kappaleessa. Muut neljä vastausta ovat lehden
   * puolella (Eteläiset Alpit ja Canterburyn tasanko oppaan jaksossa
   * 2, vuoden 2011 järistys nostoissa H2–H4, puutarhakaupunki
   * nostossa L1). Visan fact-kenttien sanamuotoja ei toisteta.
   *
   * 15.3.2019 moskeija-isku on jätetty kokonaan pois tehtävänannon
   * mukaisesti, ja maanjäristykset kerrotaan toteavasti lukuina ilman
   * uhrien kärsimyksen kuvailua. */
  Christchurch: {
    intro: 'Christchurch — māoriksi Ōtautahi — on Uuden-Seelannin '
      + 'Eteläsaaren suurin kaupunki. Se lepää lähes tasaisena '
      + 'Canterburyn tasangolla meren ja Port Hillsin kukkuloiden '
      + 'välissä, ja lännessä horisontin sulkevat Eteläiset Alpit. '
      + 'Keskustan halki mutkittelee Avon-joki, jonka kāi tahun nimi on '
      + 'Ōtākaro. Seutu oli waitahan, kāti māmoen ja kāi tahun maata '
      + 'vuosisatoja ennen ensimmäistäkään purjetta.'
      + '\n\n'
      + 'Canterbury-yhdistys perustettiin Lontoossa 1848 pystyttämään '
      + 'Uuteen-Seelantiin anglikaanista ihannesiirtokuntaa, jonka '
      + 'keskiöön nousisi katedraali ja korkeakoulu. Ensimmäiset neljä '
      + 'laivaa toivat siirtolaiset Lyttelton Harbouriin joulukuussa '
      + '1850, ja **kuninkaallinen patenttikirje teki Christchurchistä '
      + 'kaupungin 31. heinäkuuta 1856, maan ensimmäisen**. Isoisän '
      + 'lähtövuonna 1873 katedraalin rakennustyö käynnistyi '
      + 'uudelleen kahdeksan vuoden rahapulatauon jälkeen.'
      + '\n\n'
      + '**Vuosien 2010 ja 2011 maanjäristykset veivät keskustasta '
      + 'tornitalot ja katedraalin tornin**, ja kaupunki on rakentanut '
      + 'ytimensä sen jälkeen uusiksi. Nyt siellä on pahviputkista '
      + 'tehty kirkko, katettu stadion ja satoja kilometrejä '
      + 'pyöräteitä.',
    teksti: 'Christchurch on Canterburyn tasangolla, jonka jäätiköiden '
      + 'kuljettama sora ulottuu Port Hillsin kukkuloilta Eteläisten '
      + 'Alppien juurelle. Tasangon joet juoksevat leveissä punoksissa '
      + 'kivikkoisissa uomissaan, ja kaupungin läpi kulkeva Avon River '
      + '/ Ōtākaro on niistä hitain.'
      + '\n\n'
      + 'Waitaha asutti seutua 1200-luvun puolivälistä, kāti māmoe '
      + '1500-luvulta ja kāi tahu sata vuotta myöhemmin. '
      + 'Canterbury-yhdistyksen siirtolaiset saapuivat 1850, ja '
      + 'kaupunki teollistui 1900-luvun alussa niin nopeasti, että '
      + 'asukasluku ylitti 100 000 vuonna 1919.'
      + '\n\n'
      + 'Nykyinen Christchurch on jälleenrakennuksen kaupunki. '
      + 'Keskustan tyhjille tonteille on noussut kirjasto Tūranga, '
      + 'kongressikortteli ja katettu stadion, ja tyhjiksi jääneistä '
      + 'jokivarsilähiöistä kaavaillaan yhtenäistä puistoa. Vanha '
      + 'raitiovaunu kiertää yhä silmukkaansa aidatun katedraalin ohi, '
      + 'jonka korjaustyön ensimmäisen vaiheen on määrä valmistua '
      + 'vuoteen 2030 mennessä.',
  },
  /* DUNEDIN (Opus 6.9.2026, paketti O9). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain dunedin): väitteet on
   * luettu en-Wikipedian raakateksteistä 6.9.2026, ja pohjana ovat
   * docs/mantereet-tyoaineisto/faktapohja-dunedin.md ja
   * tarkistus-dunedin.md. Avain on kaupungin wiki-nimi
   * (js/packs/oceania.js: 'Dunedin (Uusi-Seelanti)'), ei näyttönimi —
   * ARTIKKELIT haetaan city.wiki ?? city.name -avaimella. Kāi tahun
   * eteläinen murre näkyy nimissä (Ōtākou), ja kansa on kuvattu
   * nykyisenä. Kultaryntäyksen tarkkoja väestölukuja 1 700 -> 15 000 EI
   * toisteta täällä, koska ne ovat laudan OCEANIA_FACTS-rivillä. */
  'Dunedin (Uusi-Seelanti)': {
    intro: 'Dunedin on Uuden-Seelannin Eteläsaaren kaakkoiskulmassa, '
      + '23 kilometriä pitkän Otago Harbour -lahden perukassa. '
      + 'Skotlannin vapaakirkon maallikkojärjestö perusti kaupungin '
      + '1848, ja nimi on gaelia: **Dùn Èideann on Edinburgh**. '
      + 'Kaupunginmittaaja Charles Kettle sai ohjeekseen jäljitellä '
      + 'emokaupunkia, ja hänen komea katuverkkonsa piirrettiin '
      + 'mäkiseen maastoon, joka pani rakentajat koville.'
      + '\n\n'
      + 'Kultaa löytyi Gabriel’s Gullystä 1861, ja väki tulvi Otagoon. '
      + 'Dunedinista tuli 1865 maan väkirikkain kaupunki, ja rahalla '
      + 'rakennettiin pysyvää: Otagon yliopisto perustettiin 1869 ja se '
      + 'on maan vanhin. **Isoisän lähtövuonna 1873 kolme hanketta '
      + 'valmistui yhtä aikaa** — First Church vihittiin käyttöön, '
      + 'kaupungin oma pankki sulautui uuteen National Bankiin ja '
      + 'ensimmäinen rautatie myytiin maakunnalle.'
      + '\n\n'
      + 'Vuosisadan vaihteessa kasvu siirtyi pohjoisemmas, ja Dunedin '
      + 'jäi neljänneksi pääkeskukseksi. Se säilytti kuitenkin sen, '
      + 'minkä kulta oli maksanut: viktoriaanisen kivikeskustan, joka '
      + '1990-luvulla kunnostettiin ja josta tuli kaupungin uusi '
      + 'käyntikortti.',
    teksti: 'Dunedin lepää sammuneen tulivuoren päällä. Kilpitulivuori '
      + 'purkautui 16–10 miljoonaa vuotta sitten, ja Otago Harbour '
      + 'täyttää nyt sen vanhimman ja eniten kuluneen osan; Mount '
      + 'Cargill, Flagstaff, Saddle Hill, Signal Hill ja koko Otagon '
      + 'niemimaa ovat saman purkauskentän jäänteitä.'
      + '\n\n'
      + 'Kaupunki syntyi 1848 skotlantilaisena siirtokuntana ja kasvoi '
      + 'kultaryntäyksen varassa. 1850-luvun loppuun mennessä tänne oli '
      + 'muuttanut noin 12 000 skottia, ja 1874 Dunedin lähiöineen oli '
      + 'väkiluvultaan maan suurin: 29 832 asukasta Aucklandin 27 840:tä '
      + 'vastaan. Vuonna 1875 täällä perustettiin Union-laivayhtiö, '
      + 'josta kasvoi eteläisen pallonpuoliskon suurin varustamo.'
      + '\n\n'
      + 'Nykyään joka viides dunedinilainen on 15–24-vuotias, ja '
      + 'opiskelijaelämä värittää katukuvaa. UNESCO nimesi kaupungin '
      + '2014 kirjallisuuden luovaksi kaupungiksi, ensimmäisenä '
      + 'Uudessa-Seelannissa. Kaupungin kupeessa Otagon niemimaa on '
      + 'kuninkaanalbatrossien ja keltasilmäpingviinien pesimäaluetta.',
  },
  /* SUVA (Opus 6.9.2026, paketti O9). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain suva); pohjana
   * docs/mantereet-tyoaineisto/faktapohja-suva.md ja tarkistus-suva.md.
   * 1873-KEHYS ON KIRJOITETTU TARKISTUKSEN MUKAAN: Suva oli 1873 pieni
   * kylä, ei tyhjä maapala — lähteen oma sanamuoto on "in 1868, when
   * Suva was still a small village". Vallankaappauksia ei mainita
   * (ei nykypolitiikkaa). Päivämäärän vaihtumislinjaa ja Viti Levun
   * kokoa EI toisteta, koska ne ovat laudan visan omia vastausfaktoja. */
  Suva: {
    intro: 'Suva on Fidžin pääkaupunki ja Etelä-Tyynenmeren suurimpia '
      + 'kaupunkeja. Se on rakennettu kukkulaiselle niemelle Laucala '
      + 'Bayn ja Suva Harbourin väliin. **Vuonna 1873 Suva oli vielä '
      + 'pieni kylä**: pääkaupunki oli Levuka, saaria hallitsi '
      + 'Cakobaun kolmivuotias kuningaskunta, eikä luovutusta '
      + 'Britannialle ollut vielä tehty.'
      + '\n\n'
      + 'Sen jälkeen kaikki tapahtui nopeasti. Fidži luovutettiin '
      + 'Britannialle 10. lokakuuta 1874, ja jo 1877 siirtomaa'
      + 'viranomaiset siirsivät pääkaupungin Levukasta Suvaan, koska '
      + 'vanha satamakaupunki ei mahtunut kasvamaan vuoren ja meren '
      + 'väliin. Hallinto muutti virallisesti 1882, kunnallisstatus tuli '
      + '1910 ja kaupunkioikeudet vasta lokakuussa 1952.'
      + '\n\n'
      + 'Suvaa kutsutaan joskus **Tyynenmeren New Yorkiksi**. '
      + 'Kaupungissa asuvat rinnakkain alkuperäiset fidžiläiset eli '
      + 'iTaukei ja indofidžiläiset, joiden esivanhemmat saapuivat '
      + 'sopimustyöläisinä 1879 alkaen, ja se isännöi enemmän '
      + 'kansainvälisiä ja alueellisia järjestöjä kuin mikään muu '
      + 'Tyynenmeren saaripääkaupunki.',
    teksti: 'Suva sijaitsee Viti Levun kaakkoiskulmassa Rewan '
      + 'provinssissa. Niemi on lähes meren ympäröimä, mutta sen rantaa '
      + 'reunustavat mangrovemetsät eikä hiekka: lähin hiekkaranta on 40 '
      + 'kilometrin päässä Pacific Harbourissa. Merkittävä osa '
      + 'keskustasta, parlamenttirakennukset mukaan lukien, seisoo '
      + 'täytetyllä mangrovesuolla.'
      + '\n\n'
      + 'Kaupungin alku oli maakauppa. Cakobau lahjoitti 1868 '
      + 'australialaiselle Polynesia-yhtiölle 5 000 neliökilometriä '
      + 'maata maksuksi Yhdysvalloille velatuista korvauksista, ja yli '
      + '575 neliökilometriä siitä oli Suvan lähellä; puuvillaviljelmä '
      + 'ei menestynyt. Kuninkaallisten insinöörien eversti F. E. Pratt '
      + 'nimitettiin ylikartoittajaksi 1875, ja hän piirsi uuden '
      + 'pääkaupungin.'
      + '\n\n'
      + 'Nykyään Suva on Fidžin kauppa- ja hallintokeskus ja '
      + 'Etelä-Tyynenmeren yliopiston kotikaupunki. Sade kuuluu arkeen: '
      + 'yksikään kuukausi ei jää alle kuudenkymmenen millimetrin, ja '
      + 'vuosikertymä on lähes kolme tuhatta millimetriä.',
  },
  /* CAIRNS (Opus 6.9.2026, paketti O9). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain cairns); pohjana
   * docs/mantereet-tyoaineisto/faktapohja-cairns.md ja
   * tarkistus-cairns.md. Avain on kaupungin wiki-nimi (js/packs/
   * oceania.js: 'Cairns'), joka on tässä sama kuin näyttönimi.
   * Väitteet on luettu en-Wikipedian raakateksteistä 6.9.2026
   * ("Cairns", "George Elphinstone Dalrymple", "Kuranda Scenic
   * Railway").
   *
   * TARKISTUKSEN KORJAUKSET ON TEHTY: Dalrymplen leiri on "syksyllä
   * 1873" eikä syyskuun lopulla (29.9. oli lähtöpäivä Cardwellista,
   * ja Trinity Bayhin päästiin vasta Johnstone-joen jälkeen), ja
   * alukset olivat kuttereita eivätkä kaljaaseja.
   *
   * PILARI 1: gimuy-walubarra-yidinjit ja seudun oma nimi Gimuy
   * tulevat ennen siirtomaanimiä, ja neljä perinteisten omistajien
   * ryhmää mainitaan nykyisinä. Dalrymplen oman matkakertomuksen
   * rasistista kieltä ja väkivaltakuvauksia EI toisteta (pilari 4,
   * spec-mantereet.md Oseania-linjaus 2).
   *
   * RIUTAN MITTOJA (2 300 km, lähes 3 000 riuttaa) EI toisteta
   * täällä: ne ovat laudan visan ja saapumiskortin omia faktoja
   * (js/packs/oceania-questions.js ja oceania-saapumiset.js). */
  Cairns: {
    intro: 'Cairns on Australian trooppisen pohjoisen suurin kaupunki. '
      + 'Se on rakennettu kapealle rantakaistaleelle Korallimeren ja '
      + 'Suuren vedenjakajavuoriston väliin, ja sen keskustan edusta on '
      + 'laajaa liejuista vuorovesitasankoa. Ennen brittejä seutu oli '
      + 'gimuy-walubarra-yidinjien maata, ja yidinyn kielellä paikka on '
      + 'yhä **Gimuy**.'
      + '\n\n'
      + 'Isoisän lähtövuonna 1873 kaupunkia ei ollut olemassa. Silloin '
      + 'tutkimusretkeilijä George Elphinstone Dalrymple leiriytyi '
      + 'retkikuntineen Trinity Bayn rannalle — juuri sille paikalle, '
      + 'josta kolmen vuoden kuluttua tuli Cairnsin kaupunki. Kaupunki '
      + 'perustettiin 1876 satamaksi Hodgkinsonin kultakentille ja '
      + 'nimettiin Queenslandin silloisen kuvernöörin William Cairnsin '
      + 'mukaan. Paikka oli mangrovesuota ja hiekkaharjuja.'
      + '\n\n'
      + 'Kulta ehtyi, mutta rautatie Athertonin ylängölle ja '
      + 'kiinalaisten siirtolaisten aloittama trooppinen maatalous '
      + 'pitivät kaupungin pystyssä. Nykyään Cairns elää matkailusta ja '
      + 'on ulkomaisille kävijöille Australian neljänneksi suosituin '
      + 'kohde. Syy on **kaksi maailmanperintökohdetta samalla '
      + 'rannalla** — riutta merellä ja sademetsä maalla.',
    teksti: 'Cairns sijaitsee Kap Yorkin niemimaan itärannikolla '
      + 'Korallimeren ja Suuren vedenjakajavuoriston välissä. Kaupungin '
      + 'pohjoisosa on Trinity Bayn rannalla ja keskusta Trinity '
      + 'Inletin varrella; osa lähiöistä on tulvatasangolla, ja Barron- '
      + 'ja Mulgravejoki virtaavat kaupunkialueella mutta eivät '
      + 'keskustan läpi.'
      + '\n\n'
      + 'Britit tunsivat rannikon nimellä Trinity Bay vuodesta 1770, '
      + 'mutta ensimmäiset eurooppalaiset asettuivat sinne vasta '
      + '1860-luvun lopulla merikurkkua pyytävinä kalastajina. Kaupunki '
      + 'perustettiin 1876, ja pian sen jälkeen kiinalaiset siirtolaiset '
      + 'aloittivat puuvillan, tupakan, kahvin, riisin, sokerin ja '
      + 'banaanin viljelyn; vuonna 1886 heitä oli 60 prosenttia seudun '
      + 'viljelijöistä. Rautatie Kurandaan valmistui 1891.'
      + '\n\n'
      + 'Toisen maailmansodan aikana Cairns oli liittoutuneiden '
      + 'tukikohta Tyynenmeren operaatioille, ja sodan jälkeen '
      + 'kaupungista kehittyi vähitellen matkailukeskus. Kansainvälinen '
      + 'lentokenttä avattiin 1984. Vuoden 2021 väestönlaskennassa '
      + 'alkuperäiskansojen osuus asukkaista oli 9,7 prosenttia, ja '
      + 'seudulla toimii neljä tunnustettua perinteisten omistajien '
      + 'ryhmää.',
  },
  /* HONIARA (Opus 6.9.2026, paketti O9). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain honiara); pohjana
   * docs/mantereet-tyoaineisto/faktapohja-honiara.md ja
   * tarkistus-honiara.md. Avain on kaupungin wiki-nimi
   * (js/packs/oceania.js: 'Honiara').
   *
   * TARKISTUKSEN KORJAUKSET NÄKYVÄT TÄSSÄKIN: Saksan protektoraattia
   * ei mainita (1884 vs. 1886 -ristiriita), Guadalcanalin pinta-alaa
   * ei anneta lukuna, lentokentän etäisyys on Honiara-artikkelin
   * "runsaat kymmenen kilometriä", ja blackbirding-luku on
   * Pijin-artikkelin täsmällinen 13 000 Queenslandiin.
   *
   * EI NYKYPOLITIIKKAA: vuosien 1998–2003, 2006 ja 2021 levottomuudet
   * jätetty pois. Ironbottom Sound ja Guadalcanalin taistelut ovat
   * laudan visan omia vastausfaktoja, joten niitä ei toisteta tässä
   * enempää kuin kehyksen verran. */
  Honiara: {
    intro: 'Honiara on Salomonsaarten pääkaupunki Guadalcanalin '
      + 'luoteisrannikolla. **Vuonna 1873 sitä ei ollut olemassa**: '
      + 'saarilla ei ollut siihen aikaan minkäänlaista '
      + 'siirtomaahallintoa, ja Britannian protektoraatti julistettiin '
      + 'vasta 1893. Kaupunki syntyi vasta toisen maailmansodan '
      + 'jälkeen sotilastukikohdan paikalle.'
      + '\n\n'
      + 'Nimi tulee sanoista *nagho ni ara*, jotka tarkoittavat '
      + 'suunnilleen itätuulen paikkaa. Sama nimi on niemellä, jonka '
      + 'ympärille kaupunki rakennettiin: Point Cruzin ghari-kielinen '
      + 'nimi on naho-ni-ara. Honiarasta tuli protektoraatin '
      + 'pääkaupunki 1952, koska amerikkalaiset olivat rakentaneet '
      + 'sodan aikana tiet, laiturit ja lentokentän valmiiksi, ja '
      + 'heinäkuussa 1978 itsenäisten Salomonsaarten pääkaupunki.'
      + '\n\n'
      + 'Kaupunki on **maan nopeimmin kasvava väestökeskus**: '
      + 'asukkaita oli 1979 vielä 18 346 ja 2019 jo 129 569, ja noin '
      + 'puolet heistä on alle kolmekymmenvuotiaita. Honiaran kautta '
      + 'levisi myös pijin, joka on nykyään koko maan pääkieli.',
    teksti: 'Honiara on Guadalcanalin luoteisrannikolla ohuena '
      + 'nauhana meren ja jyrkkien kukkuloiden välissä. Matanikaujoki '
      + 'virtaa kaupungin läpi, ja Kukum Highway vie runsaat kymmenen '
      + 'kilometriä itään lentokentälle, joka oli sota-aikana '
      + 'Henderson Field. Kaupungin edustalla oleva vesialue on '
      + 'Ironbottom Sound eli Rautapohja.'
      + '\n\n'
      + 'Ennen kaupunkia seudulla oli kyliä, valaanpyytäjiä ja '
      + 'lähetyssaarnaajia. Anglikaaninen Melanesian-lähetys '
      + 'perustettiin 1849, ja 1870-luvun alussa australialaiset '
      + 'istuttajat siirsivät työvoimanvärväyksensä näille vesille; '
      + 'Queenslandin viljelmille vietiin kaikkiaan noin 13 000 '
      + 'salomonsaarelaista. Toisen maailmansodan taistelut '
      + 'lentokentästä käytiin 7.8.1942–9.2.1943.'
      + '\n\n'
      + 'Nykyään Honiara on maan hallinto- ja kauppakeskus. '
      + 'Keskustori on maan suurin kauppapaikka, ja sen venerampilta '
      + 'kalastajat kantavat saaliinsa suoraan pöydälle. '
      + 'Parlamenttitalon kartiokatto yhdistää Temotun ja '
      + 'Guadalcanalin perinteiset kattomuodot.',
  },
  /* PORT VILA (Opus 6.9.2026, paketti O9). Sama erä kuin lehden
   * tekstit (js/packs/kulttuuri-kategoriat.js, avain portvila);
   * pohjana docs/mantereet-tyoaineisto/faktapohja-portvila.md ja
   * tarkistus-portvila.md. Avain on kaupungin wiki-nimi
   * (js/packs/oceania.js: 'Port Vila').
   *
   * 1873-KEHYS ON KIRJOITETTU TARKISTUKSEN MUKAAN: Franceville on
   * 1889, ei 1873, eikä Efatella ollut isoisän aikaan kuntaa eikä
   * hallintoa. Chevillard saapui 1880. Kielten määrä on "yli sata",
   * koska lähteet antavat 138, 113 ja 100+. Yasuria ja Pentecostin
   * maahyppyä ei mainita: ne ovat laudan visan omia vastausfaktoja ja
   * muiden saarten aiheita. */
  'Port Vila': {
    intro: 'Port Vila on Vanuatun pääkaupunki ja maan tärkein satama. '
      + 'Se on rakennettu Efaten rannalle suojaisan luonnonsataman '
      + 'ympärille, ja sataman suulla makaa Iririkin saari. Alueen '
      + 'oma nimi on eteläefaten kielellä *Efil* ja mele-filan '
      + 'kielellä *Ifira*; Vila on niiden muunnos.'
      + '\n\n'
      + '**Vuonna 1873 kaupunkia ei ollut** — ei kuntaa eikä '
      + 'hallintoa. Santelipuu oli hakattu loppuun 1860-luvun '
      + 'puoliväliin mennessä, mutta valaanpyyntialuksia kävi yhä ja '
      + 'työvoimaa hakevat alukset veivät saarelaisia Queenslandin, '
      + 'Fidžin ja Uuden-Kaledonian viljelmille. Britannia ja Ranska '
      + 'julistivat Uudet Hebridit puolueettomaksi alueeksi 1878, ja '
      + 'ensimmäinen ranskalainen istuttaja saapui Efatelle 1880.'
      + '\n\n'
      + 'Sitten tuli poikkeuksellinen välivuosi. Franceville '
      + 'julistautui itsenäiseksi kunnaksi 9. elokuuta 1889 ja '
      + 'toteutti **yleisen äänioikeuden sukupuoleen ja rotuun '
      + 'katsomatta** — yhtenä ensimmäisistä tunnetun historian '
      + 'itsehallinnollisista yhteisöistä. Kunta hajosi jo '
      + 'seuraavana kesänä.',
    teksti: 'Port Vila sijaitsee Efaten rannalla Shefan provinssissa. '
      + 'Väkiluku oli vuoden 2020 väestönlaskennassa 49 034 ja '
      + 'pinta-ala 23,6 neliökilometriä. Kaupunki on niin pieni, että '
      + 'kauppahalli, kulttuurikeskus, kaupungintalo ja katedraali '
      + 'ovat kaikki saman kävelyn varrella.'
      + '\n\n'
      + 'Vuoden 1887 jälkeen saaria hallitsivat Ranska ja Britannia '
      + 'yhdessä, ja 1906 järjestely virallistettiin kondominioksi: '
      + 'kaksi erillistä hallinto-, laki-, tuomioistuin- ja '
      + 'finanssijärjestelmää, jotka kohtasivat vain yhteisessä '
      + 'tuomioistuimessa. Ni-vanuatulaisilta oli suljettu kummankin '
      + 'vallan kansalaisuus. Vanuatu itsenäistyi 1980.'
      + '\n\n'
      + 'Nykyään arjen kieli on bislama, mutta englanti ja ranska ovat '
      + 'molemmat virallisia. Kaupungissa on Vanuatun kulttuurikeskus, '
      + 'jonka kokoelmista osa on tabu, ja sen kenttätyöntekijät ovat '
      + 'tallentaneet suullista perinnettä vuodesta 1976.',
  },
  /* Fidžin, Papua-Uuden-Guinean ja Salomonsaarten maaintrot
   * kirjoitettiin 6.9.2026 maalehtien (MAA_KATEGORIAT.FJI, .PNG ja
   * .SLB) yhteydessä samasta en-Wikipedian aineistosta kuin lehdet.
   * Vain intro-kenttä, kuten Australialla ja Uudella-Seelannilla.
   * Avain on maan nimi js/packs/oceania-countries.js:ssä, koska
   * mailla ei ole erillistä wiki-kenttää. Suvan ja Port Moresbyn
   * kaupunkilehtien aiheet (Cakobau, luovutus 1874, hiri-purjehdukset,
   * kansallismuseo) on jätetty pois, koska ne ovat kaupunkilehtien
   * nostoja. */
  Fidži: {
    intro: 'Fidži on 330 saaren ja yli viidensadan luodon ryhmä '
      + 'eteläisellä Tyynellämerellä, ja saarista noin 110 on pysyvästi '
      + 'asuttuja. Kaksi suurta '
      + 'saarta, Viti Levu ja Vanua Levu, ovat vuoristoisia ja '
      + 'tuuliylärinteiltään sateisia; muut ovat pieniä ja monet '
      + 'korallin ympäröimiä. **Ensimmäiset asukkaat olivat '
      + 'lapitalaisia, jotka saapuivat noin vuosina 1100–1000 eaa. ja '
      + 'jättivät jälkeensä hammasleimasimella koristeltua '
      + 'keramiikkaa.** Moturikin saarelta löytyi 2002 lapitanaisen '
      + 'luuranko, joka on vanhempi kuin vuosi 800 eaa.'
      + '\n\n'
      + 'Isoisän matkavuonna 1873 Fidži ei ole vielä Britannian '
      + 'siirtomaa vaan lyhytikäinen kuningaskunta, ja saaret ovat olleet '
      + 'seitsemänkymmentä vuotta kauppalaivojen kohde: ensin '
      + 'santelipuun, sitten kuivatun merimakkaran takia. Itäisillä '
      + 'Lau-saarilla valtaa pitää tongalainen prinssi Enele Ma’afu. '
      + 'Luonto on saariluontoa parhaimmillaan: kruunuleguaani vaihtaa '
      + 'värinsä mustaksi suuttuessaan, tagimoucia-kukka kasvaa vain '
      + 'yhden saaren ylängöllä, ja punaisen kula-papukaijan höyheniä '
      + 'kuljetettiin aikoinaan Samoaan ja Tongaan asti.',
  },
  'Papua-Uusi-Guinea': {
    intro: 'Papua-Uusi-Guinea käsittää maailman toiseksi suurimman '
      + 'saaren itäisen puoliskon sekä satoja pienempiä saaria. Maa on '
      + 'vuoristoinen, tiheän sademetsän peittämä ja poikkeuksellisen '
      + 'vaikeakulkuinen, ja juuri siksi sen laaksot ovat säilyneet '
      + 'erillisinä maailmoina. **Kieliä puhutaan noin 840 — enemmän kuin '
      + 'missään muualla maailmassa — ja yhteiseksi kieleksi on '
      + 'kasvanut englannin pohjalta syntynyt kreoli tok pisin.**'
      + '\n\n'
      + 'Ylängöillä maanviljely keksittiin itsenäisesti: Kukin suon '
      + 'turpeesta on kaivettu yhdeksäntuhatta vuotta vanhoja ojia, '
      + 'joilla kuivattiin maata taarolle. Ulkomaailma sai tietää '
      + 'ylängöillä asuvista sadoistatuhansista ihmisistä vasta '
      + '1930-luvulla, kun australialaiset kullanetsijät kävelivät ja '
      + 'lensivät saaren sisäosiin. Isoisän matkavuonna 1873 saaren '
      + 'rannikko on vasta kartoitettavana eikä siirtomaavaltoja ole '
      + 'vielä tullut.'
      + '\n\n'
      + 'Luonto on omanlaisensa: paratiisilinnut tanssivat '
      + 'soidinaukioilla, maailman suurin perhonen elää yhden maakunnan '
      + 'sademetsässä, kengurut kiipeävät puihin ja maailman suurin '
      + 'kyyhky kävelee metsänpohjalla. Sing-sing-juhlassa kymmenet '
      + 'ryhmät esittävät toisilleen oman tanssinsa ja koristelunsa.',
  },
  Salomonsaaret: {
    intro: 'Salomonsaariin kuuluu kuusi suurta saarta ja 992 pienempää, '
      + 'ja ne ovat Papua-Uuden-Guinean kaakkoispuolella. Suuret saaret '
      + 'ovat vuoristoisia ja sademetsän peittämiä. Nimi syntyi '
      + 'väärinkäsityksestä: kun espanjalainen Álvaro de Mendaña palasi '
      + '1568 ensimmäiseltä matkaltaan, kertomukset sekoittuivat '
      + 'tarinoihin kuningas Salomon rikkauksista, ja saaret ristittiin '
      + 'Islas Salomóniksi. **Kultaa ei ollut.**'
      + '\n\n'
      + 'Asutus on vanhaa: Bukan saaren luolasta on löydetty jälkiä noin '
      + '30 000 vuoden takaa, ja austronesialaiset lapitalaiset saapuivat '
      + 'noin 1200–800 eaa. Isoisän matkavuonna 1873 saaret eivät ole '
      + 'vielä minkään vallan alaisia — Britannia julistaa eteläiset '
      + 'saaret protektoraatikseen vasta 1893 — mutta valaanpyytäjät ja '
      + 'kauppiaat käyvät jo säännöllisesti, ja Malaitalta lähdetään '
      + 'sopimustyöhön Queenslandin ja Fidžin viljelmille.'
      + '\n\n'
      + 'Meri on täällä samaan aikaan ruokakomero ja tulivuori: Marovon '
      + 'laguuni on maailman suurin kaksoisvalliriutan sulkema laguuni, '
      + 'Kavachi purkautuu merenpinnan alla ja Langa Langan laguunissa '
      + 'ihmiset ovat kasanneet itselleen saaria hiekkasärkkien päälle. '
      + 'Raha on tehty käsin simpukasta ja punaisista sulista.',
  },
  'Itä-Timor': {
    // Muita pidempi tarkoituksella: maalehden maaosasto (MAA_KATEGORIAT
    // TLS) nojaa tähän introon yksin, sama malli kuin Egyptillä ja
    // Kenialla. Faktat en-Wikipedian artikkeleista "Timor-Leste",
    // "Timor", "Tatamailau" ja "Oecusse" (luettu 6.9.2026).
    intro: 'Itä-Timor on Timorin saaren itäinen puolisko, ja siihen '
      + 'kuuluvat myös Oecussen eksklaavi Länsi-Timorin sisällä sekä '
      + 'Ataúron ja Jacon saaret. Saaren nimi tulee malaijin sanasta '
      + 'timur, itä, joten portugalinkielinen **Timor-Leste tarkoittaa '
      + 'kirjaimellisesti Itä-itää**. Sisämaa on vuoristoa: korkein '
      + 'kohta on 2 963 metrin Tatamailau, jonka nimi tarkoittaa '
      + 'mambain kielellä kaikkien isoisää. Rannikolta vietiin '
      + 'santelipuuta kiinalaisiin, jaavalaisiin ja intialaisiin '
      + 'kauppaverkkoihin jo 1300-luvulla, ja juuri santelipuu toi '
      + 'paikalle 1500-luvulla ensimmäiset eurooppalaiset. Portugali '
      + 'ja Alankomaat jakoivat saaren 1859, ja jaon jäljiltä maalla on '
      + 'yhä pala maata keskellä naapurivaltiota. Nykyään Itä-Timor on '
      + 'Aasian ainoa suvereeni valtio, jossa portugali on virallinen '
      + 'kieli tetumin rinnalla, ja sen tärkein vientikasvi on '
      + 'ylängöillä kasvava kahvi.',
  },
  /* Vanuatun maaintro kirjoitettiin 6.9.2026 maalehden
   * (MAA_KATEGORIAT.VUT) yhteydessä samasta en-Wikipedian aineistosta
   * kuin lehti. Vain intro-kenttä, kuten Fidžillä ja
   * Salomonsaarilla — maalehden maaosasto nojaa tähän introon yksin.
   * Avain on maan nimi js/packs/oceania-countries.js:ssä. Port Vilan
   * kaupunkilehden aiheet (Franceville, kondominio, bislama,
   * kulttuurikeskus) on jätetty pois, koska ne ovat kaupunkilehden
   * nostoja. */
  Vanuatu: {
    intro: 'Vanuatu on vulkaanista alkuperää oleva saariketju '
      + 'Melanesiassa, 1 750 kilometriä Pohjois-Australiasta itään ja '
      + 'Fidžistä länteen. Ensimmäiset asukkaat saapuivat noin '
      + '3 000 vuotta sitten, ja he olivat lapita-kulttuurin väkeä: '
      + 'Efaten Teoumasta on kaivettu Tyynenmeren vanhin tunnettu '
      + 'hautausmaa, jonka vainajilta oli irrotettu kallo ja tilalle '
      + 'asetettu kartiokotilorenkaita. **Maailman tihein kielikartta '
      + 'on täällä: alle 300 000 asukasta ja 138 alkuperäistä kieltä, '
      + 'keskimäärin vajaat kaksituhatta puhujaa kutakin kohti.**'
      + '\n\n'
      + 'Ensimmäisenä eurooppalaisena saarille tuli 1606 portugalilainen '
      + 'Pedro Fernandes de Queirós Espanjan kruunun palveluksessa; hän '
      + 'luuli löytäneensä eteläisen mantereen ja nimesi suurimman '
      + 'saaren Espíritu Santoksi. Isoisän matkavuonna 1873 saarilla ei '
      + 'ole hallintoa: Britannia ja Ranska sopivat yhteishallinnosta '
      + 'vasta 1887 ja kondominiosta 1906. Nimi Vanuatu valittiin vasta '
      + 'itsenäistymisen alla helmikuussa 1980 — vanua tarkoittaa maata '
      + 'tai kotia ja tu seisomista.'
      + '\n\n'
      + 'Kulttuuri on tehty katoavista aineista ja kestävistä merkeistä: '
      + 'hiekkapiirros syntyy yhtenä viivana yhdellä sormella, Ambrymin '
      + 'lohkorummut nostetaan pystyyn kylän aukiolle, ja namelen lehti '
      + 'maahan pistettynä kertoo, että paikka on tabu. Ruoka kypsyy '
      + 'maakuopassa kuumilla kivillä, ja illan kava juodaan yhteisessä '
      + 'nakamalissa, jonka ovessa ei ole lukkoa.',
  },
  /* DILI (Opus 7.9.2026). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain dili); pohjana
   * docs/mantereet-tyoaineisto/faktapohja-dili.md ja
   * tarkistus-dili.md. Avain on kaupungin wiki-nimi
   * (js/packs/oceania.js: 'Dili'). Väitteet on luettu en-Wikipedian
   * raakateksteistä 7.9.2026 ("Dili", "Casa Europa", "Port of Dili",
   * "Tetun language").
   *
   * EI NYKYPOLITIIKKAA EIKÄ NYKYVÄKIVALTAA (Myanmar-linja):
   * miehitysajan väkivalta, Santa Cruz 1991 sekä vuosien 1999 ja
   * 2006 kriisit on jätetty pois. Miehitys ja itsenäistyminen
   * esiintyvät vain päivämäärinä.
   *
   * VUOSILUKUA 1866 EI KÄYTETÄ (tarkistus-dili.md, kohta A): lähde
   * antaa vain suhteellisen ajan "viisi vuotta ennen vuotta 1871".
   * Maan intro ('Itä-Timor') kertoo santelipuusta ja Oecussesta,
   * joten niitä ei toisteta täällä. */
  Dili: {
    intro: 'Dili on Itä-Timorin pääkaupunki ja suurin kaupunki '
      + 'Timorin saaren pohjoisrannikolla. Se on rakennettu pienelle '
      + 'tasaisen maan alueelle, jota vuoret ympäröivät, ja se on '
      + 'ollut maan talouden keskus ja pääsatama siitä asti, kun '
      + 'siitä tehtiin Portugalin Timorin pääkaupunki 1769.'
      + '\n\n'
      + 'Kuvernööri António José Teles de Meneses siirsi silloin '
      + 'hallinnon ja 1 200 ihmistä itään. Paikka kuului Motaelin '
      + 'kuningaskuntaan, jonka johtaja oli portugalilaisten ystävä, '
      + 'ja ympärillä oli riisinviljelyyn sopivaa kosteikkoa. '
      + 'Kaupunki rakennettiin uudelleen ruutukaavaan 1830-luvulta '
      + 'alkaen, ja isoisän matkan aikaan se oli **rakennustyömaa**: '
      + 'tulipalo oli tuhonnut linnoituksen, ja sen raunioille '
      + 'nostettiin uutta kasarmia vuodesta 1871.'
      + '\n\n'
      + 'Nykyään Dili on nuoren maan pääkaupunki. Väestö on '
      + 'poikkeuksellisen nuorta ja kasvaa muuttajista: joka muusta '
      + 'kunnasta muutetaan pois, ja Diliin muutetaan. Kaupungin oma '
      + 'kieli on tetum, ja sen Dilissä syntynyt muoto **Tetun Prasa '
      + 'eli torin tetum** on koko maan yleiskieli.',
    teksti: 'Dili sijaitsee Timorin pohjoisrannikolla kapealla '
      + 'rantatasangolla. Kaupungin ydin on alle sadan metrin '
      + 'korkeudessa, ja vain noin 37 prosenttia kaupunkialueesta on '
      + 'riittävän tasaista rakentamiseen. Comoro-joki virtaa '
      + 'länsiosan läpi, ja sen valuma-alue ulottuu yhdeksän '
      + 'kilometrin päähän sisämaahan, missä vuoret ovat jo '
      + 'yhdeksänsataa metriä korkeita.'
      + '\n\n'
      + 'Paikalla on ollut satama ainakin vuodesta 1726. Vuonna 1769 '
      + 'siitä tuli Portugalin Timorin pääkaupunki, ja kuvernööri '
      + 'José Maria Marques rakensi asutuksen uudelleen ruutukaavaan '
      + '1834 alkaen, kun vanhan kaupungin ja Lahanen välinen '
      + 'kosteikko kuivattiin. Toisessa maailmansodassa kaupunki '
      + 'joutui kahden sotajoukon väliin, ja syyskuuhun 1945 mennessä '
      + 'sen keskusta oli raunioina. Portugalin hallinto päättyi '
      + '1975, ja maa itsenäistyi lopullisesti 2002.'
      + '\n\n'
      + 'Ilmasto on trooppinen savanni-ilmasto, jossa on kaksi '
      + 'vuodenaikaa: sadekausi marraskuusta huhtikuuhun ja kuiva '
      + 'kausi toukokuusta lokakuuhun. Kaupungissa on maan ainoa '
      + 'toimiva kansainvälinen lentokenttä ja maan yliopistot, ja '
      + 'kolme neljäsosaa maan yliopisto-opiskelijoista opiskelee '
      + 'täällä.',
  },
  /* ALICE SPRINGS (Opus 7.9.2026). Sama erä kuin lehden tekstit
   * (js/packs/kulttuuri-kategoriat.js, avain alicesprings); pohjana
   * faktapohja-alicesprings.md ja tarkistus-alicesprings.md. Avain
   * on kaupungin wiki-nimi (js/packs/oceania.js: 'Alice Springs').
   * Väitteet on luettu en-Wikipedian raakateksteistä 7.9.2026
   * ("Alice Springs", "Alice Springs railway station").
   *
   * PILARI 1: arrernte-kansa ja paikan oma nimi Mparntwe tulevat
   * ennen siirtomaanimiä, ja kansa näytetään nykypäivän toimijana
   * (vuoden 2000 maaoikeuspäätös).
   *
   * ASUKASLUKUA EI ANNETA (tarkistus-alicesprings.md, kohta B):
   * infobox ja leipäteksti ovat 34 prosentin päässä toisistaan.
   * Stuart Town Gaol on 1907 eikä 1909 (kohta A). AUS-maalehden
   * lennätinnosto kertoo linjan rakentamisen, joten sitä ei toisteta
   * täällä. */
  'Alice Springs': {
    intro: 'Alice Springs on kaupunki Pohjoisterritoriossa '
      + 'suunnilleen Australian maantieteellisessä keskipisteessä, '
      + 'lähes yhtä kaukana Adelaidesta ja Darwinista. Seudun '
      + 'alkuperäiset asukkaat, **arrernte-kansa**, ovat asuneet '
      + 'Keski-Australian aavikolla kymmeniätuhansia vuosia, ja '
      + 'taajaman alueen perinteinen nimi on Mparntwe eli '
      + 'vedenottopaikka.'
      + '\n\n'
      + 'Isoisän matkan aikaan kaupunkia ei ollut. Yleislennätinlinja '
      + 'Adelaidesta Darwiniin oli valmistunut 1872, ja sen '
      + 'toistinasema oli pystytetty tavallisesti kuivan Todd-joen '
      + 'vesikuopan viereen. W. W. Mills nimesi paikan Alice '
      + 'Springsiksi lennätinylitarkastajan sir Charles Toddin vaimon '
      + 'mukaan — mutta viereinen asutus sai nimen Stuart, ja **se '
      + 'nimettiin uudelleen Alice Springsiksi vasta 31. elokuuta '
      + '1933**.'
      + '\n\n'
      + 'Kaupunki kasvoi vasta radan myötä 1929. Nykyään se on seudun '
      + 'palvelukeskus ja matkailukaupunki, jossa asuu noin '
      + 'kymmenesosa koko Pohjoisterritorion väestöstä, ja se on '
      + 'Keski-Australian aboriginaalitaiteen kauppa- ja '
      + 'näyttelykeskus.',
    teksti: 'Alice Springs on 545 metrin korkeudessa '
      + 'MacDonnell-vuorten pohjoispuolella, tavallisesti kuivan '
      + 'Todd-joen molemmin puolin. Ympäröivä seutu tunnetaan nimellä '
      + 'Keski-Australia tai Punainen keskusta, ja se on kuivaa '
      + 'aavikkoa. Merelle on noin kaksitoistasataa kilometriä ja '
      + 'lähimpiin suuriin kaupunkeihin noin puolitoista tuhatta.'
      + '\n\n'
      + 'Merkittävä eurooppalainen asutus alkoi vasta, kun '
      + 'Arltungasta löytyi kultaa 1887. Kaupungin ensimmäinen '
      + 'kunnollinen rakennus, Stuart Town Gaol, rakennettiin 1907–1909, '
      + 'jolloin eurooppalaisia asukkaita oli alle kaksikymmentä. '
      + 'Keski-Australian ensimmäinen sairaala Adelaide House avattiin '
      + '1926, rata tuli 1929, ja maailman ensimmäinen radiokoulu '
      + 'School of the Air aloitti täältä 1951. Toukokuussa 2000 '
      + 'liittovaltion tuomioistuin tunnusti arrernte-kansan '
      + 'kaupungin perinteisiksi omistajiksi — se oli Australian '
      + 'ensimmäinen onnistunut kaupunkialueen maaoikeusvaade.'
      + '\n\n'
      + 'Kaupunki palvelee aluetta, joka on Suomea suurempi. Se on '
      + 'Adelaide–Darwin-radan puolivälissä, ja sitä palvelee '
      + 'matkailujuna Ghan. Ilmasto on subtrooppinen kuuma '
      + 'aavikkoilmasto: kesän ylin keskilämpötila on 35,6 astetta ja '
      + 'talvella pakkasöitä on keskimäärin kaksitoista vuodessa.',
  },
  /*
   * TOWNSVILLE (Opus 7.9.2026, Fablen parvi). Avain on 'Townsville',
   * koska js/packs/maailmankartta.js antaa kaupungille wiki-nimeksi
   * 'Townsville' — ui.js hakee introa kentällä `city.wiki ?? city.name`.
   * Sama erä kuin lehden tekstit (js/packs/kulttuuri-kategoriat.js,
   * avain townsville): väitteet on luettu en-Wikipedian raakatekstistä
   * 7.9.2026, lähdeaineistona
   * docs/mantereet-tyoaineisto/faktapohja-townsville.md ja sen
   * riippumaton tarkistus tarkistus-townsville.md, joka voittaa
   * ristiriidassa.
   *
   * VUODEN 1873 KULMA: isoisän matkavuonna Townsville oli yhdeksän
   * vuoden ikäinen satamakaupunki ilman rautatietä. Kultaa oli
   * löytynyt Cape Riveriltä 1867, Ravenswoodista 1869 ja Charters
   * Towersista jouluaattona 1871, ja kaikki se kulki Townsvillen
   * laitureille maanteitse. Rata Charters Towersista valmistui vasta
   * joulukuussa 1882. Tullilla ja oikeusistuimella oli tuolloin yhä
   * yhteinen ahdas puurakennus.
   *
   * PERUSTAMISLEIRIN KUUKAUTTA EI ANNETA (tarkistus, kohta A):
   * "Townsville" sanoo huhtikuu 1864, "Townsville Customs House"
   * marraskuu 1864. Teksti sanoo vain vuoden.
   */
  Townsville: {
    intro: 'Townsville on Pohjois-Queenslandin suurin kaupunki, '
      + 'satama Cleveland Bayn rannalla 1 350 kilometriä Brisbanesta '
      + 'pohjoiseen ja 350 kilometriä Cairnsista etelään. Asukkaita on '
      + 'kaupungin oman ilmoituksen mukaan 204 541, ja keskustaa '
      + 'hallitsee 286 metriä korkea graniittikallio Castle Hill.'
      + '\n\n'
      + 'Kaupunki syntyi tulvan takia. Burdekin-joki katkaisi joka '
      + 'sadekausi karjatilojen tien etelän satamiin, joten **satama '
      + 'oli pakko perustaa joen pohjoispuolelle** — ja niin Woodstock '
      + 'Stationin John Melton Black lähetti 1864 miehiä etsimään '
      + 'paikkaa. Leiri pystytettiin Ross Creekin rantaan Melton '
      + 'Hillin alle. Nimi tuli sydneyläiseltä liikemieheltä Robert '
      + 'Townsilta, joka rahoitti asutuksen mutta kävi paikalla vain '
      + 'kerran, kolmen päivän ajan.'
      + '\n\n'
      + 'Kulta teki lopun. Cape River 1867, Ravenswood 1869 ja '
      + 'Charters Towers jouluaattona 1871 — viisi kultakenttää lähetti '
      + 'saaliinsa Townsvillen laitureille. **Isoisän matkavuonna 1873 '
      + 'kaupungissa ei vielä ollut rautatietä, ja kulta tuli alas '
      + 'maanteitse.** Rautateiden rakentaminen alkoi 1879, ja rata '
      + 'Charters Towersiin valmistui joulukuussa 1882. Väkiluku oli '
      + 'silloin 4 000; yhdeksän vuotta myöhemmin 13 000.',
    teksti: 'Townsville on trooppisessa Queenslandissa mutta kuivalla '
      + 'kaistaleella. Rannikko kääntyy juuri tässä itä—länsisuuntaan, '
      + 'eikä kaakkoispasaati enää nouse rinnettä ylös — siksi talvet '
      + 'ovat sinitaivaisia ja sade kertyy marras—huhtikuun kuudelle '
      + 'kuukaudelle. Kaupungin keskellä on Castle Hill, edustalla '
      + 'kahdeksan kilometrin päässä Magnetic Island, ja lävitse '
      + 'virtaa Ross River.'
      + '\n\n'
      + 'Kaupunki on ollut aina jonkin toisen paikan satama: ensin '
      + 'karjatilojen, sitten kultakenttien, sitten sokerin. Vuonna '
      + '1896 Japani avasi tänne ensimmäisen australialaisen '
      + 'konsulaattinsa, koska seudulla oli noin neljätuhatta '
      + 'japanilaista työntekijää. Toisen maailmansodan aikana '
      + 'kaupungissa oli yli 50 000 sotilasta. Vuonna 1992 Australian '
      + 'korkein oikeus tunnusti alkuperäisen maaoikeuden jutussa, '
      + 'jonka aloitti täkäläinen puutarhuri Eddie Mabo.'
      + '\n\n'
      + 'Nykyään Townsville on hallinnon ja raskaan teollisuuden '
      + 'keskus: se on ainoa kaupunki maailmassa, joka jalostaa '
      + 'kolmea perusmetallia — sinkkiä, kuparia ja nikkeliä. Täällä '
      + 'ovat James Cook -yliopiston suurin kampus ja Australian '
      + 'meritieteen instituutin päämaja. Flinders Street on yhä '
      + 'vanhin katu.',
  },
};
