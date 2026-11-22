/*
 * FOKUSKOHTEET — ISO-BRITANNIA. Nostot, joissa huomio kääntyy pois
 * pelikaupungista.
 *
 * Sisartiedosto js/packs/fokuskohteet-grc.js:lle ja js/packs/
 * fokuskohteet-fra.js:lle. Kentät ja niiden perustelut on selitetty
 * Kreikan tiedoston alussa; tässä on vain se, mikä Britanniassa on
 * toisin.
 *
 * ── MIKSI TÄMÄ TIEDOSTO ON OLEMASSA ────────────────────────────────
 *
 * Matkakirjan ihmeiden EUROOPAN ERÄ (27.8.2026). Britannialla ei ollut
 * vielä yhtään fokuskohdetta, mutta maan fokuslehti on jo olemassa
 * (js/packs/fokus-grc.js FOKUS_POHJAT.GBR, tiedosto GBR.webp), joten
 * merkillä on lehti, jonka päälle asettua — sama ainoa tekninen ehto
 * kuin Egyptillä, Irakilla ja Ranskalla. Tiedosto on tarkoituksella
 * yhden kohteen mittainen ja odottaa ensimmäistä varsinaista
 * Britannia-erää.
 *
 * MAAILMAN ERÄ (27.8.2026, neljätoista uutta ihmettä) toi listalle
 * kaksi kadonnutta lisää: Crystal Palacen ja vanhan London Bridgen.
 * Lista on siis kolmen mittainen, mutta yhä pelkkä ihme-erien jalusta
 * — varsinainen Britannia-erä on tekemättä.
 *
 * ── TÄMÄ ON ERÄN AINOA "KOE IHME" -KOHDE, JA SE ON TIETOINEN VALINTA ─
 *
 * Raamatun kaksi esitystapaa: kokonaan kadonnut kohde saa kartalle
 * tähden ja kortin kuva aukeaa suoraan ihmekuvaan; YHÄ OLEMASSA OLEVA
 * kohde pitää oman merkkinsä, ja pääkuvana on nykytilan valokuva,
 * jonka ALLE tulee "Koe ihme" -nappi.
 *
 * Ludgate Hillin kirkko on olemassa — mutta se ei ole sama kirkko.
 * Nykyinen on Christopher Wrenin kupolikirkko (valmis 1710); ihmekuva
 * näyttää sen EDELTÄJÄN, keskiaikaisen St Paulin, joka tuhoutui
 * Lontoon suuressa palossa 1666. Kohde on siis `kadonnut: false`,
 * koska katedraali on paikallaan ja siitä on valokuva, mutta sekä
 * kortin teksti että ihmeen selite sanovat SUORAAN, että ihmekuvan
 * kirkko on edeltäjä eikä se, mitä Ludgate Hillillä tänään näkee.
 * Ilman tuota lausetta kuva väittäisi valehtelematta väärin — ja se on
 * ainoa asia, jota Matkakirjan ihme ei saa tehdä.
 *
 * ── KOORDINAATIT: MOLEMMAT LAUDAT ──────────────────────────────────
 *
 * Lontoo on Euroopan laudan kaavan sisällä (kaava kattaa −11°…41°,
 * js/packs/europe.js), joten rivillä on molemmat laudat:
 *
 *   maailmankartta — Millerin lieriö, LEVEYS 12000 / LON0 −175 /
 *     POHJOINEN 76 (tools/tee-fokuskartta.mjs laudanProjektio).
 *   europe — tasaväli, x = (lon + 11) × 19,2 ja y = (72 − lat) × 26,3.
 *
 * Kaavat validoitiin ennen käyttöä jo kirjatulla kohteella (Ateena:
 * laskettu 6624,2 / 1881,9 ja 666,7 / 894,9 vastasi kirjattuja 0,1
 * yksikön tarkkuudella). Piste osuu GBR-lehden rajaukseen
 * (x 5484–5955, y 782–1479).
 *
 * ── FAKTAPOHJA ─────────────────────────────────────────────────────
 *
 * en-Wikipedia raakatekstinä (index.php?action=raw) artikkelit "Old St
 * Paul's Cathedral", "St Paul's Cathedral", "The Crystal Palace" ja
 * "London Bridge" 27.8.2026 — ei työaineistoa, joten lähderivit
 * osoittavat suoraan artikkeleihin.
 *
 * MITÄ TEKSTI EI VÄITÄ: artikkeli merkitsee itse, että keskiaikaisen
 * huipun korkeus (perinteinen luku 489 jalkaa eli noin 149 metriä) ja
 * sen vertailu muihin keskiajan huippuihin on asiantuntijoiden kesken
 * kiistanalainen. Teksti kertoo luvun juuri niin kuin artikkeli sen
 * kertoo — perinteisenä mittana — eikä esitä sitä mitattuna faktana.
 */
export const FOKUSKOHTEET_GBR = [
  {
    /*
     * ST PAULIN KATEDRAALI, Ludgate Hill. −0,0983 E / 51,5138 N —
     * en-Wikipedia "St Paul's Cathedral". Sama kukkula ja sama tontti
     * kuin edeltäjällä: Old St Paul's -artikkelin oma koordinaatti
     * (51°30′49″N 0°5′54″W) osuu samaan pisteeseen kolmen desimaalin
     * tarkkuudella, joten kartalle riittää yksi merkki.
     */
    id: 'st-paulin-katedraali',
    nimi: 'Pyhän Paavalin katedraali',
    // Kartalle lyhyt asu (js/fokuskohteet.js kohteenKarttanimi):
    // koko nimi ei mahdu nimiöön, ja lyhennys jättäisi siitä määritteen.
    nimio: 'Paavalin kirkko',
    tyyppi: 'historia',
    symboli: 'historia',
    kysymykset: [
      'Miksi kirjakauppiaat veivät kirjansa kryptaan?',
      'Mitä kirkon sisällä tehtiin muuta kuin rukoiltiin?',
      // Kolmas kysymys uusi (nostolla tasan kolme; SK 17.11.2026): syy lähteessä (Leicesterin erikoiskokoelmat: rakennustelineet levittivät tulen).
      'Miten Lontoon suuri palo levisi vanhaan Pyhän Paavalin katedraaliin?',
    ],
    korostukset: ['Ludgate Hill|Ludgate Hillillä',
      'John Evelyn|John Evelynin',
      'Christopher Wren|Christopher Wrenin'],
    // Nappi ei paljasta tehtävän vastausta (St Paulin nosto uudella tavalla, SK 17.11.2026).
    nappi: 'Kirkko, jossa kirjat paloivat',
    laudat: {
      maailmankartta: { x: 5830.1, y: 1323.7 },
      europe: { x: 209.3, y: 538.8 },
    },
    // teksti lasketaan jaksoista tiedoston lopussa.
    lahde: 'Matkakirjan oma teksti · lähteinä St Paulin katedraalin oma aikajana, Leicesterin yliopiston ja Cambridgen yliopiston '
      + 'erikoiskokoelmat, All Souls Collegen kirjasto (Oxford) ja Britannica (avatut sivut, tarkistettu 22.11.2026).',
    /*
     * ST PAUL, NOSTO UUDELLA TAVALLA (SK 17.11.2026; P-261117-96; malli Tuileries ja Eiffel-torni). Luonnos ja lähdetaulukko:
     * docs/raportit/trevi-stpauls-tarinaluonnos-20261117.md (luku 2; KK 15.36 korjaukset: torninhuippu, "vain raunion").
     * Koukku on kertojan (ei isoisän lausetta: kaanonissa ei ole St Paulin hetkeä). Vuosi 1710 ei ole vuosirivillä (KK 15.36).
     * Kohdekartan piste (maakartat.js, `nosto: 'st-paulin-katedraali'`) avaa tämän. Vanha St Paul (kadonnut ihme, L5) on erikseen.
     */
    // PYHÄN PAAVALIN KATEDRAALI 1666 (SK 22.11.2026; KK 07.11 ja 07.17: käänne "kirjakauppiaat kryptassa"; teksti ja lähteet
    // docs/raportit/st-paul-nosto-teksti-20261122.md). Entinen 1561-nosto jäi koukun yhdeksi lauseeksi.
    otsikko: 'Pyhän Paavalin katedraali 1873 — kirjat, jotka paloivat kryptassa',
    jaksot: [
      {
        osa: 'tapahtuma',
        teksti: 'Elokuussa 1666 kirkossa pidettiin kokous arkkitehti Christopher Wrenin suunnitelmasta: '
          + 'vanhan kirkon keskelle tulisi kupoli. Viikon kuluttua Lontoo paloi.',
        kuva: 'suunnitelma',
        vuodet: [{ vuosi: '1666', selite: 'Lontoon suuri palo', kohta: 'Elokuussa 1666' }],
      },
      {
        osa: 'tapahtuma',
        teksti: 'Kun tuli lähestyi, kirjakauppiaat kantoivat kirjavarastonsa kirkon kryptaan. Kivikirkon uskottiin kestävän.',
        kuva: 'krypta',
      },
      {
        osa: 'kaanne',
        teksti: 'Illalla tuli otti kirkon katon ja korjaustelineet. Lyijy suli ja valui kadulle, '
          + 'ja kryptan kirjat paloivat silminnäkijä John Evelynin mukaan viikon.',
        kuva: 'palo',
      },
      {
        // Viimeisen jakson pääkuvan pitää olla valokuva (tests/noston-jaksot.test.mjs).
        osa: 'tanaan',
        teksti: 'Palosta jäi raunio. Wren sai sittenkin rakentaa kupolinsa: työ alkoi vuonna 1675 ja kesti '
          + 'yli kolmekymmentä vuotta. Kupoli seisoo Ludgate Hillillä yhä.',
        kuva: 'kupoli',
        vuodet: [{ vuosi: '1675', selite: 'Wrenin kirkko alkaa', kohta: 'vuonna 1675' }],
      },
    ],
    jaksokuvat: {
      huipulla: {
        tiedosto: 'Wenceslas Hollar Old St Paul\'s Cathedral with spire.jpg',
        laji: 'piirros',
        lyhyt: 'Vanha Pyhän Paavalin katedraali torninhuippuineen',
        lahde: 'Wenceslaus Hollar (jälkikäsittely Bob Castle), Wikimedia Commons (PD); kaiverrus 1600-luvulta',
      },
      suunnitelma: {
        tiedosto: 'Scale Drawing of pre-Fire St Paul’s Showing Proposed Dome.jpg',
        laji: 'piirros',
        lyhyt: 'Wrenin piirros vanhasta Pyhän Paavalin katedraalista ja ehdotetusta kupolista, 1666',
        lahde: 'Christopher Wren, Wikimedia Commons (PD)',
      },
      krypta: {
        tiedosto: 'Wenceslas Hollar - Interior of the crypt of St Paul\'s (St. Faith) (State 1).jpg',
        laji: 'piirros',
        lyhyt: 'Pyhän Paavalin kirkon krypta ennen tuhoa',
        lahde: 'Wenceslaus Hollar, Wikimedia Commons (PD)',
      },
      palo: {
        tiedosto: 'Wenceslas Hollar - St Paul\'s burning (Lex ignea) (State 4).jpg',
        laji: 'piirros',
        lyhyt: 'Palava vanha Pyhän Paavalin katedraali Hollarin kaiverruksessa',
        lahde: 'Wenceslaus Hollar, Wikimedia Commons (PD)',
      },
      kupoli: {
        tiedosto: 'St Paul\'s Cathedral Dome 2020 Exterior Ground.jpg',
        laji: 'valokuva',
        lyhyt: 'Wrenin kupolikirkko Ludgate Hillillä',
        lahde: 'Julian Herzog, Wikimedia Commons (CC BY 4.0)',
      },
    },
    // Yksi kysymys: vastaus on jaksossa 3, eikä kuvateksti tai vuosirivi paljasta sitä.
    visa: {
      kysymys: 'Minne kirjakauppiaat veivät kirjansa suuren palon aikana 1666?',
      vaihtoehdot: [
        'Kirkon kryptaan',
        'Thamesin proomuille',
        'Leipomon kellariin',
      ],
      oikea: 0,
      fakta: 'Kirjakauppiaat kantoivat varastonsa Pyhän Paavalin katedraalin kryptaan, koska kivikirkon uskottiin kestävän, mutta kirjat paloivat.',
    },
    /*
     * NYKYTILAN VALOKUVA (omistajan täsmennys 27.8.2026 ilta):
     * olemassa olevan kohteen pääkuva on Commons-valokuva siitä, mitä
     * paikalla NYT on — generoitu ihmekuva aukeaa vasta "Koe ihme"
     * -napista tämän alta. Tiedosto tarkistettu Commonsin
     * imageinfo-rajapinnalla 27.8.2026 (5539×3978, CC BY 4.0, Julian
     * Herzog); sama kuva on jo käytössä nähtävyysjutuissa.
     */
    kuva: {
      tiedosto: 'St Paul\'s Cathedral Dome 2020 Exterior Ground.jpg',
      lyhyt: 'Christopher Wrenin kupolikirkko Ludgate Hillillä nousi palaneen edeltäjänsä paikalle.',
      selite: 'Christopher Wrenin kupolikirkko Ludgate Hillillä. Se '
        + 'nousi palaneen keskiaikaisen edeltäjänsä paikalle.',
      lahde: 'Julian Herzog, Wikimedia Commons (CC BY 4.0)',
      lahdeUrl: 'https://commons.wikimedia.org/wiki/File:St_Paul\'s_Cathedral_Dome_2020_Exterior_Ground.jpg',
      lisenssi: 'CC BY 4.0',
      lisenssiUrl: 'https://creativecommons.org/licenses/by/4.0',
    },
    /*
     * MATKAKIRJAN IHME (yhä olemassa) — säännöt js/packs/
     * fokuskohteet-grc.js:n samannimisessä lohkossa. `kadonnut: false`:
     * kartalla säilyy historian pylväs ja valokuvan alle tulee "Koe
     * ihme" -nappi.
     *
     * KUVATEKSTIN VIERESSÄ SANOTAAN, ETTÄ KUVAN KIRKKO ON EDELTÄJÄ.
     * Tämä on erän ainoa ihme, jossa kuvan rakennus ja pääkuvan
     * rakennus ovat eri rakennuksia, joten pelaajalle on kerrottava se
     * ennen kuin hän ehtii luulla muuta. 4.9.2026 selite vaihtui
     * kuvaputken sanatarkkaan kuvatekstiin, joka ei sano sitä — siksi
     * edeltäjämaininta on nyt LÄHDERIVILLÄ, jonka kortti piirtää heti
     * selitteen perään (js/fokuskohteet.js piirraKohdeKuva). Vartio
     * lukee molemmat (tests/fokusvirta.test.mjs).
     */
    ihme: {
      osoite: 'assets/kartat/ihmeet/ihme-vanha-st-paul.webp',
      kadonnut: false,
      lyhyt: 'Kirjapainon oppipoika kuiskaa uutisen toritytölle; sana kulkee nopeammin kuin painokone.',
      selite: 'Kirjapainon oppipoika kuiskaa tuoreen uutisarkin sisällön '
        + 'toritytölle, joka ei osaa lukea mutta tietää heti, kenelle '
        + 'tieto kannattaa myydä. Katedraalin varjossa uutinen kulkee '
        + 'suusta suuhun nopeammin kuin painokone ehtii tehdä seuraavan '
        + 'arkin.',
      lahde: 'Matkakirjan havainnekuva: kohde loistoaikansa asussa '
        + 'omana aikanaan. Kuvan kirkko on nykyisen katedraalin '
        + 'EDELTÄJÄ: keskiaikainen St Paul, joka tuhoutui Lontoon '
        + 'suuressa palossa 1666. Faktat: St Paul’s Cathedral — Our '
        + 'timeline.',
    },
  },
  /*
   * ── MATKAKIRJAN IHMEIDEN MAAILMAN ERÄ (27.8.2026) ────────────────
   *
   * Kaksi kadonnutta lontoolaista St Paulin perässä. Kumpikin on
   * NIMETTY PAIKKA LONTOON SISÄLLÄ eikä toinen Lontoo — sama
   * pelilaattasääntö ja sama ratkaisu kuin Forum Romanumilla Roomassa
   * (js/packs/fokuskohteet-ita.js). Sillan ja St Paulin merkit osuvat
   * lähes päällekkäin kaupunkimerkin kanssa, ja niputuspassi
   * (js/fokusniput.js) kasaa ne siistiksi sarakkeeksi kaupungin
   * oikealle puolelle katkoviivoineen — juuri sitä varten se on.
   *
   * KUMPIKIN ON `kadonnut: true` ERI SYYSTÄ, JA SE ON KIRJOITETTU AUKI
   * SELITTEISIIN:
   *
   *   Crystal Palace paloi maan tasalle 30.11.1936. Puisto ja sen
   *   pengerrykset ovat yhä paikallaan, mutta rakennusta ei ole.
   *
   *   Vanha London Bridge purettiin 1831, kun Rennien uusi silta
   *   avattiin sen vierestä. Thamesin yli menee yhä silta samassa
   *   kohdassa — mutta se ei ole tämä silta, ja selite sanoo sen
   *   suoraan samasta syystä kuin vanhan St Paulin selite yllä.
   */
  {
    /*
     * CRYSTAL PALACE. −0,0756 E / 51,4226 N — en-Wikipedia "The Crystal
     * Palace" (tietolaatikon coordinates). Piste on Sydenham Hillin
     * paikka, jonne rakennus siirrettiin 1854 — ei Hyde Park, jossa se
     * seisoi vain vuoden 1851 näyttelyn ajan. Ihmekuva katsoo samaa
     * mäkeä nykyisestä Crystal Palace Parkista.
     */
    id: 'crystal-palace',
    nimi: 'Crystal Palace',
    tyyppi: 'tekniikka',
    symboli: 'tekniikka',
    kysymykset: [
        'Miten näin suuri lasirakennus saatiin pystyyn?',
        'Miksi rakennusta ei koskaan rakennettu uudelleen?',
        'Miksi rakennus siirrettiin Hyde Parkista?',
    ],
    korostukset: ['maailmannäyttely|maailmannäyttelyä', 'Joseph Paxton|Joseph Paxton'],
    nappi: 'Lasipalatsi, joka nousi muutamassa kuukaudessa',
    laudat: {
      maailmankartta: { x: 5830.8, y: 1327.8 },
      europe: { x: 209.7, y: 541.2 },
    },
    // teksti lasketaan jaksoista tiedoston lopussa. Lähdeaineisto: docs/raportit/lontoo-era2-nostot-teksti-20261122.md.
    otsikko: 'Lasipalatsi, jonka alla toimi televisiostudio',
    jaksot: [
      {
        osa: 'tapahtuma',
        teksti: 'Crystal Palace oli lasista ja valuraudasta tehty halli, jonka puutarhuri Joseph Paxton '
          + 'suunnitteli Hyde Parkiin vuoden 1851 maailmannäyttelyä varten. Rakennus pystytettiin '
          + 'muutamassa kuukaudessa.',
        kuva: 'sisatila',
        vuodet: [{ vuosi: '1851', selite: 'maailmannäyttely', kohta: '1851' }],
      },
      {
        osa: 'tapahtuma',
        teksti: 'Näyttelyn jälkeen halli ostettiin 70 000 punnalla, purettiin ja koottiin uudelleen Sydenham '
          + 'Hillille Etelä-Lontooseen. Kuningatar Victoria avasi sen kesäkuussa 1854.',
        kuva: 'sydenham',
        vuodet: [{ vuosi: '1854', selite: 'avattiin uudelleen', kohta: '1854' }],
      },
      {
        osa: 'kaanne',
        teksti: 'Sydenhamissa halli seisoi yli 80 vuotta, kunnes se paloi 30. marraskuuta 1936. Sen alla '
          + 'toimi silloin John Logie Bairdin televisiostudio, jonka laitteet tuhoutuivat tulessa.',
        kuva: 'lasi',
        vuodet: [{ vuosi: '1936', selite: 'palatsi paloi', kohta: '1936' }],
      },
      {
        osa: 'tanaan',
        teksti: 'Palatsia ei koskaan rakennettu uudelleen. Sen paikalla on Crystal Palace Park, jossa on yhä '
          + 'sfinksejä, terasseja ja viktoriaanisia dinosaurusveistoksia.',
        kuva: 'terassit',
      },
    ],
    jaksokuvat: {
      sisatila: {
        tiedosto: 'Crystal Palace - interior.jpg',
        laji: 'piirros',
        lyhyt: 'Crystal Palacen sisätila Hyde Parkissa 1851',
        lahde: 'J. McNeven, Victoria and Albert Museum, Wikimedia Commons (Public domain)',
      },
      sydenham: {
        tiedosto: 'Progress of the Crystal Palace at Sydenham MET DP109624.jpg',
        laji: 'valokuva',
        lyhyt: 'Crystal Palacen rakennustyö Sydenhamissa',
        lahde: 'Philip Henry Delamotte, Metropolitan Museum of Art, Wikimedia Commons (CC0 1.0)',
      },
      lasi: {
        tiedosto: 'Melted glass from the Crystal Palace.jpg',
        laji: 'valokuva',
        lyhyt: 'Crystal Palacen palossa sulanutta lasia',
        lahde: 'Matt Brown, Wikimedia Commons (CC BY 2.0)',
      },
      terassit: {
        tiedosto: 'Italian terraces, Crystal Palace Park (2) - geograph.org.uk - 2329765.jpg',
        laji: 'valokuva',
        lyhyt: 'Italialaiset terassit Crystal Palace Parkissa',
        lahde: 'Jim Osley, Wikimedia Commons (CC BY-SA 2.0)',
      },
    },
    visa: {
      kysymys: 'Mitä Crystal Palacen alla toimi, kun se paloi 1936?',
      vaihtoehdot: ['Televisiostudio', 'Sairaala', 'Postikonttori'],
      oikea: 0,
      fakta: 'Palatsin alla toimi John Logie Bairdin televisiostudio, jonka laitteet tuhoutuivat palossa.',
    },
    lahde: 'Matkakirjan oma teksti · lähteinä Science and Media Museum, Parks & Gardens (Historic '
            + 'England), Crystal Palace Foundation, Historic England ja bairdtelevision.com (avatut sivut, '
            + 'tarkistettu 22.11.2026).',
    /*
     * MATKAKIRJAN IHME (kadonnut) — säännöt js/packs/fokuskohteet-grc.js:n
     * samannimisessä lohkossa. Rakennus paloi 1936, joten
     * `kadonnut: true` ja kortissa on vain tämä kuva.
     *
     * TÄMÄ KOHDE OSUU PÄIVÄKIRJAN AIKAAN SUORAAN, ja toisin kuin
     * Tuileries se osuu siihen ONNEKKAASTI: Sydenhamin lasipalatsi
     * seisoi 1854–1936, joten isoisä olisi vuonna 1873 voinut kävellä
     * sen sisään. Selite sanoo sen ääneen.
     *
     * Loistoaika-v2 (kuvaputki, omistaja hyväksynyt 5.9.2026): kohde
     * omana aikanaan, ei nykyajan elementtejä.
     */
    ihme: {
      osoite: 'https://media.matkakirja.app/kohtaamiset/ihmeet/ihme-crystal-palace-loistoaika-v2.jpg',
      kadonnut: true,
      lyhyt: 'Lapsi näkee Crystal Palacen valosta tehtynä rakennuksena, jonka sisällä on koko maailmannäyttely.',
      selite: 'Kuvan perheen nuorin näkee mäen laelta rakennuksen, joka '
        + 'näyttää olevan tehty lähes kokonaan valosta. Vanhemmille päivä '
        + 'Crystal Palacessa maksaa aikaa ja rahaa, mutta sisällä odottavat '
        + 'Egypti, Alhambra ja kokonainen maailmannäyttely samojen '
        + 'lasiseinien alla.',
      lahde: 'Matkakirjan havainnekuva: kohde loistoaikansa asussa omana '
        + 'aikanaan. Faktat: Victoria and Albert Museum — Philip Henry '
        + 'Delamotte and Crystal Palace, tarkistettu 5.9.2026.',
      url: 'https://www.vam.ac.uk/info/collection-selection-boxes-photography-processes-and-techniques',
    },
  },
  {
    /*
     * VANHA LONDON BRIDGE. −0,08702 E / 51,50808 N — keskiaikaisen sillan
     * keskikohta (siirretty 15.11.2026: en-Wikipedian tietolaatikon piste
     * −0,08778 / 51,50806 on nykyisen sillan paikka). Vanha silta seisoi
     * keskiviivalta mitaten 43 m nykyisestä alavirtaan (itään); piste on sama
     * kuin hologrammin kehyksen origo. Laudan mittakaavassa ero on alle
     * sadasosa yksiköstä, joten laudan x/y ei muutu. Yksi merkki riittää.
     */
    id: 'vanha-london-bridge',
    nimi: 'Vanha London Bridge',
    // Kartalle lyhyt asu (js/fokuskohteet.js kohteenKarttanimi):
    // koko nimi ei mahdu nimiöön, ja lyhennys jättäisi siitä määritteen.
    nimio: 'London Bridge',
    tyyppi: 'tekniikka',
    symboli: 'tekniikka',
    kysymykset: [
        'Millaista oli asua sillalla?',
        'Miksi sillan alitse oli vaarallista soutaa?',
        'Mikä pysäytti Lontoon suuren palon sillalla?',
    ],
    korostukset: ['Lake Havasu|Lake Havasu', 'London Bridge|London Bridge'],
    nappi: 'Silta, jonka päällä oli noin 140 taloa',
    laudat: {
      maailmankartta: { x: 5830.4, y: 1324.0 },
      europe: { x: 209.5, y: 538.9 },
    },
    // teksti lasketaan jaksoista tiedoston lopussa. Lähdeaineisto: docs/raportit/lontoo-era2-nostot-teksti-20261122.md.
    otsikko: 'Silta, jonka päällä asuttiin',
    jaksot: [
      {
        osa: 'tapahtuma',
        teksti: 'Vanha London Bridge oli kivinen silta Thamesin yli, ja sen päällä oli taloja ja kauppoja. '
          + 'Sillan rakentaminen alkoi 1176, ja se valmistui 1209.',
        kuva: 'maalaus',
        vuodet: [{ vuosi: '1176', selite: 'rakentaminen alkoi', kohta: '1176' }, { vuosi: '1209', selite: 'silta valmistui', kohta: '1209' }],
      },
      {
        osa: 'tapahtuma',
        teksti: 'Taloja oli noin 140, ja jotkin niistä olivat viisikerroksisia ja riippuivat joen yllä. '
          + 'Vuokrat maksoivat sillan kunnossapidon.',
        kuva: 'talot',
      },
      {
        osa: 'kaanne',
        teksti: 'Vuonna 1633 palvelija jätti kuumaa tuhkaa portaiden alle, ja sillan pohjoisosan talot '
          + 'paloivat. Aukko jäi pitkäksi aikaa rakentamatta, ja sen uskotaan pysäyttäneen Lontoon suuren '
          + 'palon 1666 ennen etelärantaa.',
        kuva: 'palo',
        vuodet: [{ vuosi: '1633', selite: 'sillan palo', kohta: '1633' }, { vuosi: '1666', selite: 'Lontoon suuri palo', kohta: '1666' }],
      },
      {
        osa: 'tanaan',
        teksti: 'Kun uusi silta avattiin 1831, vanhan sillan purku alkoi. Uusi silta myytiin 1968 '
          + 'Yhdysvaltoihin, ja Arizonan Lake Havasu Cityssä seisoo yhä sen graniittikuori.',
        kuva: 'havasu',
        vuodet: [{ vuosi: '1831', selite: 'uusi silta avattiin', kohta: '1831' }, { vuosi: '1968', selite: 'uusi silta myytiin', kohta: '1968' }],
      },
    ],
    jaksokuvat: {
      maalaus: {
        tiedosto: 'Claude de Jongh - View of London Bridge - Google Art Project.jpg',
        laji: 'maalaus',
        lyhyt: 'Vanha London Bridge maalauksessa noin 1632',
        lahde: 'Claude de Jongh, Yale Center for British Art, Wikimedia Commons (Public domain)',
      },
      talot: {
        tiedosto: 'London Bridge (1616) by Claes Van Visscher.jpg',
        laji: 'piirros',
        lyhyt: 'Vanha London Bridge talojen peittämänä 1616',
        lahde: 'Claes Jansz. Visscher, Wikimedia Commons (Public domain)',
      },
      palo: {
        tiedosto: 'London Bridge Fire of 1632.jpg',
        laji: 'piirros',
        lyhyt: 'Sillan palo 1600-luvun kuvassa',
        lahde: 'Englantilainen koulu, Wikimedia Commons (Public domain)',
      },
      havasu: {
        tiedosto: 'Lake Havasu City-London Bridge-1831-2.jpg',
        laji: 'valokuva',
        lyhyt: 'Lontoon silta Lake Havasu Cityssä',
        lahde: 'Marine 69-71, Wikimedia Commons (CC BY-SA 4.0)',
      },
    },
    visa: {
      kysymys: 'Mihin Yhdysvaltain osavaltioon vuonna 1831 avattu London Bridge siirrettiin?',
      vaihtoehdot: ['Arizonaan', 'Texasiin', 'Floridaan'],
      oikea: 0,
      fakta: 'Vuonna 1831 avattu London Bridge myytiin 1968, ja sen graniittikuori seisoo Arizonan Lake '
          + 'Havasu Cityssä.',
    },
    lahde: 'Matkakirjan oma teksti · lähteinä Institution of Civil Engineers, Country Life, The Gazette, '
            + 'Londonist, Royal Collection, Go Lake Havasu ja AARP (avatut sivut, tarkistettu 22.11.2026).',
    /*
     * MATKAKIRJAN IHME (kadonnut) — säännöt fokuskohteet-grc.js:ssä.
     * `kadonnut: true`, ja selite tekee saman työn kuin vanhan St
     * Paulin selite: samassa kohdassa jokea on yhä silta, joten
     * pelaajalle on sanottava suoraan, ettei se ole tämä silta.
     *
     * ISOISÄN AIKA: keskiaikainen silta purettiin 1831, joten 1873
     * hänen alleen jäi Rennien graniittisilta — ja sekin on nyt
     * muualla, Arizonassa. Selite kertoo ketjun loppuun asti.
     */
    ihme: {
      osoite: 'assets/kartat/ihmeet/ihme-vanha-london-bridge.webp',
      kadonnut: true,
      lyhyt: 'Vesimiehen oppipoika ohjaa venettä sillan alitse, jonka päällä ihmiset asuvat ja käyvät kauppaa.',
      selite: 'Vesimiehen oppipoika huomaa virran vetävän venettä kohti '
        + 'liian kapeaa kaarta ja yrittää jäljitellä mestarinsa '
        + 'airoliikettä puoli tahtia myöhässä. Heidän yläpuolellaan '
        + 'ihmiset asuvat, käyvät kauppaa ja syövät päivällistä '
        + 'keskellä siltaa — mutta joella yksi väärä veto voi päättää '
        + 'työpäivän.',
      lahde: 'Matkakirjan havainnekuva: kohde loistoaikansa asussa '
        + 'omana aikanaan. Faktat: London Museum — London Bridge.',
    },
  },
  {
    /*
     * TRAFALGAR SQUARE JA NELJÄS JALUSTA (Lontoon nostot uudella tavalla, L4; omistaja 22.11.2026, P-261122-1).
     * Yksi paikka = yksi nosto: vanha täkynosto `neljas-jalusta` (fokusvirta-lontoo.js) ja nähtävyysjutut
     * Trafalgar Square ja Neljäs jalusta on yhdistetty tähän.
     * Lähdeaineisto: docs/raportit/trafalgar-nosto-teksti-20261122.md (ei pelaajalle näkyvään tekstiin).
     */
    id: 'trafalgar-square',
    nimi: 'Trafalgar Square',
    tyyppi: 'historia',
    symboli: 'historia',
    // Pulun kysymykset kolme: vanhan kortin kolme, sanottu uudelleen (vastauksia ei kirjoiteta).
    kysymykset: [
      'Miksi neljäs jalusta jäi tyhjäksi?',
      'Mitä ihmiset tekivät jalustalla vuonna 2009?',
      'Kuka valitsee jalustan teokset?',
    ],
    korostukset: ['Antony Gormley'],
    nappi: 'Jalusta, jolle nousi 2 400 tavallista ihmistä',
    laudat: {
      maailmankartta: { x: 5829.1, y: 1324 },
      europe: { x: 208.7, y: 538.9 },
    },
    // teksti lasketaan jaksoista tiedoston lopussa.
    lahde: 'Matkakirjan oma teksti · lähteinä Lontoon pormestarin toimisto (london.gov.uk), Artichoke, Londonist, '
      + 'Guide London, Vernissage TV ja Museums Association (avatut sivut, tarkistettu 22.11.2026).',
    otsikko: 'Trafalgar Square 1873 — jalusta, jonka rahat loppuivat',
    jaksot: [
      {
        osa: 'tapahtuma',
        teksti: 'Neljäs jalusta rakennettiin 1840-luvulla kuningas Vilhelm IV:n patsaalle. '
          + 'Rahat loppuivat, eikä patsasta koskaan tehty. Jalusta pysyi tyhjänä yli 150 vuotta.',
        kuva: 'pylvas',
      },
      {
        osa: 'tapahtuma',
        teksti: 'Jalustalle on sittemmin valittu nykytaideteoksia. Taiteilija Antony Gormley täytti sen kesällä 2009 '
          + 'ihmisillä: jokainen sai seistä jalustalla tunnin.',
        kuva: 'gormley',
        vuodet: [{ vuosi: '2009', selite: 'One & Other', kohta: 'kesällä 2009' }],
      },
      {
        osa: 'kaanne',
        teksti: 'Noin 35 000 hakijan joukosta valittiin 2 400 tavallista ihmistä. '
          + 'Sadan päivän ajan jalustalla oli yötä päivää joku: yksi tanssi, toinen osoitti mieltä, kolmas ei tehnyt mitään.',
        kuva: 'osallistuja',
      },
      {
        osa: 'tanaan',
        teksti: 'Nykyään Lontoon pormestari valitsee toimikunnan ehdotuksesta jalustalle uuden teoksen parin vuoden välein. '
          + 'Pysyvää patsasta sille ei ole tullut vieläkään.',
        kuva: 'tyhja',
      },
    ],
    jaksokuvat: {
      pylvas: {
        tiedosto: 'William Henry Fox Talbot - The Nelson Column in Trafalgar Sqaure under Construction - Google Art Project.jpg',
        laji: 'valokuva',
        lyhyt: 'Nelsonin pylväs rakenteilla Trafalgar Squarella 1840-luvun alussa',
        lahde: 'William Henry Fox Talbot, Museum of Fine Arts, Houston, Wikimedia Commons (Public domain)',
      },
      gormley: {
        tiedosto: 'Gormley-OneandOther-4thPlinth-TrafalgarSq-20090706.jpg',
        laji: 'valokuva',
        lyhyt: 'Antony Gormley One & Other -teoksen avajaisissa 6.7.2009',
        lahde: 'Simon Lee, Wikimedia Commons (CC BY 2.0)',
      },
      osallistuja: {
        tiedosto: 'One and Other - the fourth plinth - geograph.org.uk - 1451737.jpg',
        laji: 'valokuva',
        lyhyt: 'Osallistuja jalustalla elokuussa 2009',
        lahde: 'Keith Edkins, Wikimedia Commons (CC BY-SA 2.0)',
      },
      tyhja: {
        tiedosto: 'Empty Fourth Plinth.jpg',
        laji: 'valokuva',
        lyhyt: 'Neljäs jalusta ilman teosta',
        lahde: 'Matt Brown, Wikimedia Commons (CC BY 2.0)',
      },
    },
    visa: {
      kysymys: 'Miksi Trafalgar Squaren luoteiskulman jalusta jäi tyhjäksi?',
      vaihtoehdot: [
        'Rahat loppuivat kesken',
        'Patsas putosi rakennusvaiheessa',
        'Kuningatar kielsi patsaan',
      ],
      oikea: 0,
      fakta: 'Jalusta rakennettiin kuningas Vilhelm IV:n patsaalle, mutta rahat loppuivat, ja jalusta pysyi tyhjänä yli 150 vuotta.',
    },
  },
];

/*
 * ST PAUL (nosto uudella tavalla): kohteen `teksti` = jaksot kappaleina ilman nimiosaa, kuten fokuskohteet-fra.js:ssä.
 * Vanha esitys, lehti ja Pulun konteksti lukevat saman tekstin kuin jaksoesitys.
 */
for (const kohde of FOKUSKOHTEET_GBR) {
  if (Array.isArray(kohde.jaksot) && kohde.teksti == null) {
    kohde.teksti = kohde.jaksot.filter((j) => j.osa !== 'nimi' && j.osa !== 'esittely' && j.aani !== 'isoisa').map((j) => j.teksti).join('\n\n');
  }
}
