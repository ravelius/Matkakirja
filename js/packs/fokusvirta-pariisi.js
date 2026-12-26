/*
 * MAALEHDEN SIVUT NOSTOIKSI (Raamattu, KARTTAUUDISTUKSEN PAATOKSET 13,
 * Ranskan pilotti). Rivit ovat Ranskan maalehden omia nostoja
 * palasteltuna kartalle; teksti ja kuva luetaan lehdestä ajon aikana
 * (js/packs/maalehtinostot-fra.js). Ne liitetään TÄHÄN taulukkoon,
 * koska tämä taulukko ON Ranskan maapooli (js/fokusnosto.js
 * NOSTO_MAAT.FRA osoittaa samaan taulukkoon, ei kopioon) — Marseillessa
 * ei ole omaa poolia, joten sama joukko näkyy molemmissa kaupungeissa
 * ja laattojen ladonta pysyy kaupungista riippumattomana
 * (js/fokusnosto.js nostoKaupunginPooli).
 */
import { MAALEHTINOSTOT_FRA } from './maalehtinostot-fra.js';

/*
 * PARIISIN FOKUSVIRTA — annostelun sisältö dataksi.
 *
 * Sisartiedosto js/packs/fokusvirta-madrid.js:lle ja -wien.js:lle:
 * samat kentät, sama järjestys, sama moottori (js/fokusvirta.js).
 *
 * ── MISTÄ TEKSTIT TULEVAT ──────────────────────────────────────────
 *
 * KAANON (päätoimittaja-Fable 28.8.2026): matkakirjan teksti ja
 * aarremerkinnän teksti ovat SANATARKASTI hänen kirjoittamansa.
 * Luenta on sama teksti tunnetagein; yksikään sana ei vaihdu.
 *
 * ISO AARRE: kruununjalokivien safiiri (aarremerkintä).
 *
 * FAKTAPOHJA täyille: docs/mantereet-tyoaineisto/takyt-pariisi.md,
 * jonka jokainen väite on tarkistettu Wikipedian rajapinnasta
 * artikkeli ja osio kerrallaan (täyt 4, 8 ja 17). Oppitunti käyttää
 * pelin omaa, jo hyväksyttyä Pariisi-aineistoa (js/packs/
 * kulttuuri-kategoriat.js Seine-jakso ja entinen js/packs/maa-kategoriat.js
 * FRA-nosto "Seinen vihreät kirjalaatikot", poistettu 23.11.2026) sekä tarinakaaren omaa
 * faktariviä sanan bouquin merkityksestä (js/tyohuone-kehitys-data.js
 * KAARI_PAKETIT, pariisi) — se on tarkoitus, koska oppitunnin tehtävä
 * on pohjustaa laattakysymys lehden omalla aineistolla.
 *
 * ── KOLME OMISTAJAN KORJAUSTA (28.8.2026) ──────────────────────────
 *
 *   1. Matkakirjaan ei tule kuvaa (kuvat kuuluvat kaupunkilehteen).
 *   2. Pöllön kuva on kaupunkilehden avauskarusellin generoitu hero
 *      (js/packs/kulttuuri-kategoriat.js, pariisi/avauskuvat).
 *   3. Valinta-askelta ei ole: `valinta`-kenttää ei kirjoiteta.
 *
 * ── KUVAT ──────────────────────────────────────────────────────────
 *
 * Jokainen Commons-tiedosto on kysytty imageinfo-rajapinnasta
 * 28.8.2026 (olemassaolo, koko, lisenssi, tekijä, kuvaus,
 * Restrictions) — ei arvattuja nimiä.
 */

/*
 * ---------- LEHDEN NIMETTYJEN TEHTÄVIEN VISAT ----------
 *
 * SISÄLTÖ ON LEHDEN OMAA. Piaf-kysymys on Pariisin lehden sivun 2
 * ("Musiikki") oman noston "Édith Piaf lauloi ensin kadulla" tekstiä
 * ja metrokysymys sivun 1 ("Pariisi") oman noston "Metro 1900
 * koottiin palasista" tekstiä (js/packs/kulttuuri-kategoriat.js).
 * Uusia faktaväitteitä ei ole kummassakaan.
 *
 * MIKSI EI KIRJALAATIKKOKYSYMYSTÄ: Pariisin laattakysymys
 * (kohtaaminen, ks. alempana) kysyy, mistä Seinen kirjakauppiaiden
 * nimi tulee. Jos lehden aarteen avaava tehtävä kysyisi samoista
 * laatikoista, aarrekysymys olisi ratkaistu ennen kuin Colettea on
 * tavattu.
 */
const PIAF_VISA = {
  kysymys: 'Yökerhon omistaja kuuli Édith Piafin laulavan kadulla '
    + 'vuonna 1935 ja antoi hänelle lempinimen la Môme Piaf. Minkä '
    + 'linnun mukaan?',
  vaihtoehdot: [
    'Varpusen',
    'Kyyhkyn',
    'Satakielen',
  ],
  oikea: 0,
  fakta: 'Piaf on pariisilaista puhekieltä ja tarkoittaa varpusta. '
    + 'Laulaja oli alle 150 senttiä pitkä, ja tunnetuimman laulunsa La Vie '
    + 'en rose sanat hän kirjoitti itse.',
};

const GUIMARD_VISA = {
  kysymys: 'Pariisin metron valurautaiset sisäänkäynnit suunnitteli '
    + 'Hector Guimard. Miten hän sai työn?',
  vaihtoehdot: [
    'Hän voitti arkkitehtikilpailun ylivoimaisesti',
    'Hän ei ollut edes osallistunut arkkitehtikilpailuun',
    'Hän oli kaupungin oma arkkitehti',
  ],
  oikea: 1,
  fakta: 'Guimard piirsi vakio-osia, jotka sopivat yhteen kuin '
    + 'rakennussarja: sisäänkäyntejä tehtiin yli 140, ja jäljellä on '
    + 'noin 90.',
};

export const FOKUSVIRTA_PARIISI = {
  kaupunki: 'pariisi',

  /* ---------- 1. Matkakirja (isoisän ääni) ---------- */
  matkakirja: {
    /*
     * Paikkarivi on kirjoittajan oma. Kuukausi on työaineiston
     * mukainen: docs/mantereet-tyoaineisto/takyt-pariisi.md, täky 8
     * ajoittaa isoisän Louvren ohi kulkemisen lokakuulle 1873.
     */
    paikkarivi: 'Pariisi, lokakuussa 1873. Sateen jälkeen kirkasta; puntari '
      + 'nousee.',
    /* KAANON: OMISTAJAN TEKSTI (omistaja 11.11.2026 klo 20.31 "Kyllä kelpaa"; KK:n lopulliset tekstit). Sanasta sanaan. 249 merkkiä. */
    teksti: "Pari vuotta sitten Pariisi oli saarrettu, ja posti kulki kyyhkyillä. Ostin lintutorilta kirjekyyhkyn ja lähetin sillä kirjeen Lontooseen. Lintu kaarsi kerran poltetun palatsin yllä ja lensi takaisin myyjälleen. Kirjekyyhky osaa näköjään vain kotiin.",
    /*
     * Luenta on sama teksti tunnetagein. Äänite generoidaan tästä
     * kentästä työnkulussa .github/workflows/generoi-luennat.yml
     * (tools/generoi-luennat.mjs pariisi), joka kirjoittaa täsmälleen
     * alla nimetyn tiedoston. Nimi on kirjoitettu etukäteen: kenttä on
     * kytkentä, ja ennen ajoa puuttuva mp3 jättää kaiuttimen vaiti
     * kaatamatta mitään (js/luenta.js playDiaryVoice).
     */
    /*
     * TEKSTIN SISÄISET REAKTIOT (omistaja 11.9.2026, Raamattu PULU REAGOI
     * TEKSTIN SISALLA; docs/pulu-reaktiot.md "Luentareaktiot"; Marseillen
     * pilotin laajennus). Ankkuri on katkelma luentatekstistä sanasta
     * sanaan ja osuu tekstiin tasan kerran; hetki lasketaan äänitteen
     * sanakohtaisista aikaleimoista (forced alignment), ei merkkimäärästä.
     * Tarkoitus: myotailee | epailee | torjuu | huvittuu | hammastyy |
     * vakavoituu. siirtyma = ms ankkurin viimeisen sanan lopusta; 0, koska
     * reaktio kuuluu juuri ankkurinsa kohtaan eikä viimeiselle sanalle saa
     * antaa positiivista siirtymää (luonnollinen loppu hoitaa sen).
     * Hiljaiset osuudet: "Paluumatkalla seurasin kaksi korttelia miestä"
     * (kuljetus kohtaukseen).
     */
    /* Reaktiot tyhjennetty 11.11.2026: vanhat ankkurit eivät osu uuteen tekstiin; uudet määritetään vasta, kun äänitteen aikaleimat on kohdistettu. */
    reaktiot: [],
    /* ÄÄNITE: isoisän uusi ääni (kaupunki-intro-v3, 11.11.2026), ämpärin täysi osoite; luennat-kokoelman url on sama. */
    luenta: "[softly] Pari vuotta sitten Pariisi oli saarrettu, ja posti kulki kyyhkyillä. Ostin lintutorilta kirjekyyhkyn ja lähetin sillä kirjeen Lontooseen. Lintu kaarsi kerran poltetun palatsin yllä ja lensi takaisin myyjälleen. [warmly] Kirjekyyhky osaa näköjään vain kotiin.",
    aanite: 'https://media.matkakirja.app/aanet/kaupunki-intro-v3/isoisa-pariisi.mp3',
    /*
     * LUENTAKUVA KARTAN PÄÄLLE. Hyväksytty kuva; kuvatoimitus tarina14 14.9.2026, manifesti posti/kuvatoimitus-tarina14-20260914.json.
     * Kuvatekstit toimituksesta sanasta sanaan: lyhyt kartalle, pitkä
     * suurennokseen. Lähde on pelin oma havainnekuvamerkintä; lahteet on
     * toimituksen tausta-aineisto (ei näy pelaajalle).
     */
    // Isoisän YKSI kuva kortissa tekstin vieressä (omistaja 11.11.2026 klo 20.31). VALOKUVA v2 (omistaja 12.11.2026 09.27:
    // "Tämä on hyvä, toimita Claudelle"; Codex #2224, postilaatikko 3b129bfbe, SHA256 4b356eeb…b445, muuttamaton 1536×1024) korvaa
    // piirroksen 689a190dd. Isoisän kuvat vanhoina valokuvina, hänen ulkonäköään ei näytetä (tässä vain kädet).
    // Uusi avain, koska vanha isoisa-pariisi.png on välimuisteissa muuttumattomana (immutable).
    luentakuva: {
      osoite: 'https://media.matkakirja.app/kuvat/kaupunki-intro-v3/isoisa-pariisi-valokuva-v2.png',
      lyhyt: 'Pariisi, 1873. Kirjekyyhky lähtee Tuileries\'n puutarhasta.',
      selite: 'Isoisä päästää kirjekyyhkyn lentoon poltetun Tuileries\'n palatsin edessä. Palatsi paloi vuonna 1871, ja sen rauniot purettiin 1883.',
      lahde: 'Matkakirjan havainnekuva',
      // Raunioiden esikuva: Alphonse J. Liébert, Tuileries Palace, Burned. General View (Metropolitan Museum, Public Domain).
      lahteet: [
        'https://www.metmuseum.org/art/collection/search/291458',
      ],
    },
  },

  /* ---------- 2. Pöllön nykypäivän huomio (+ lehden herokuva) ------ */
  pollo: {
    /*
     * PULUN SAAPUMISKUVA (KK 11.11.2026 klo 20.5x, omistaja 20.31): kiinnitetty pallo Pariisin yllä nykyään; vanha tuolikuva (p1) pois.
     * KUVA VAIHDETTU 22.11.2026 (omistaja 01.13, P-261122-6 "Kyllä kelpaa"): Codexin havainnekuva (#2235) korvasi Commons-kuvan (Aero4); rajaus koko kuva. Vanha: Commonsin valokuva, tiedostosivulta tarkistettu 11.11.2026: tekijä Aero4 (oma työ), lisenssi CC BY-SA 4.0. KUVAUSPÄIVÄ: Commons ilmoittaa 21.8.2013 (EXIF 20.04), mutta kuvan puut ovat lehdettömät ja valo talvinen (KK 12.11. 00.16), joten päiväys on epäluotettava eikä sitä käytetä missään tekstissä; kirjataan vain 'Commonsin ilmoittama 21.8.2013'. Halkaisija lasketaan LEVEYDESTÄ (0.52 × leveys; korkeudesta laskettuna pallo leikkautuisi),
     * https://commons.wikimedia.org/wiki/File:Ballon_Generali_and_the_Eiffel_Tower.jpg. Kuvaa itseään ei muokata.
     * RAJAUS pyöreään kehykseen (natiivi): pallo ja joki, Eiffel jää pois. `rajaus`: kehyksen keskipiste kuvan leveyden ja korkeuden
     * suhteina [x, y] ja halkaisija kuvan leveyden suhteena (5760×3840 / 1280×853 -esikatselu: keskipiste noin (950, 430) px, halkaisija 660 px).
     * Selitteet ovat SK:n luonnos, KK katsoo (vain kuva on hyväksytty).
     */
    kuvat: [
      {
        osoite: 'https://media.matkakirja.app/matkakirja/pulu-cam/pulu-pariisi-pallo-neli%C3%B6-1.jpg',
        lyhyt: 'Pariisi: pallo kohoaa yhä kaupungin ylle.',
        selite: 'Kiinnitetty ilmapallo kohoaa Seinen rannalta Pariisin ylle. Matkustajat näkevät sieltä koko kaupungin.',
        lahde: 'Matkakirjan havainnekuva',
        rajaus: { keskipiste: [0.5, 0.5], halkaisija: 1.0 },
      },
    ],
    /* KUPLA: KK:n lopullinen teksti 2 (omistaja 11.11.2026 klo 20.31 "Kyllä kelpaa"). Sanasta sanaan. 144 merkkiä. */
    kommentti: ["Voi isoisä! Me kirjekyyhkyt osaamme vain kotiin. Siksi meidät vietiin Pariisista ensin ilmapallolla. Katso ylös: pallo nousee Pariisin ylle yhä."],
    /* Pulun reaktiotagi (docs/pulu-reaktiot.md), ei näy tekstissä. */
    tunne: { tunne: 'ilo', voimakkuus: 0.55 },
    /*
     * Huomio viittaa herokuvan kohteeseen (Eiffel-torni). Faktat:
     * torni rakennettiin vuoden 1889 maailmannäyttelyyn väliaikaiseksi
     * (lehden oma avauskuvan selite), rauniot purettiin helmikuun ja
     * syyskuun välillä 1883 eli kymmenen vuotta isoisän käynnin
     * jälkeen (takyt-pariisi.md, täky 8).
     */
    teksti: 'Tuo torni tuolla nousi vuoden 1889 näyttelyyn ja se oli '
      + 'tarkoitettu väliaikaiseksi. Sitä ei purettu. Ne rauniot, jotka '
      + 'isoisäsi näki, purettiin sen sijaan kymmenen vuotta hänen '
      + 'käyntinsä jälkeen. Katso ensin tonne ylös.',
    kuva: {
      ampari: 'herokoe/hero-pariisi-eiffel.jpg',
      lyhyt: 'Eiffel-torni rakennettiin 1889 maailmannäyttelyyn väliaikaiseksi, maailman korkein vuosikymmeniksi.',
      selite: 'Eiffel-torni rakennettiin vuoden 1889 maailmannäyttelyyn '
        + 'väliaikaiseksi, ja siitä tuli maailman korkein rakennelma '
        + 'neljäksi vuosikymmeneksi.',
      lahde: 'Matkakirjan havainnekuva',
    },
  },

  /* ---------- 3. Täkypolut ---------- */
  takyt: [
    /*
     * Täky `tuileriat` (Tuileries'n rauniot) poistettu 17.11.2026: Tuileries-koe
     * (KK 11.16, suunnitelma 20261117-nostot-tarinoiksi luku 8.5 r5) teki palatsista
     * yhden noston, kohteen `tuileries` jaksot (js/packs/fokuskohteet-fra.js).
     */
    {
      /*
       * ELÄINTÄKY (Raamatun linjaus: täkyihin myös eläinjuttuja) — ja
       * Livian oman suvun ammatti, joten pöllö saa tässä kuivan
       * ylpeyden hetken samaan tapaan kuin Sofian pöllöpatsaalla.
       * Faktat: takyt-pariisi.md, täky 4 (VARMA, en-Wikipedia "René
       * Dagron" ja "Pigeon post"). Aineiston kielto noudatettu: sama
       * lähde kumoaa väitteen haavoittuneiden kuljettamisesta
       * palloilla, eikä sitä sekoiteta tähän.
       */
      id: 'kyyhkyposti',
      kysymykset: [
        'Miksi kirjekyyhky oli piiritetyn Pariisin ainoa toimiva viestitie kaupunkiin?',
        'Miten kyyhkyn tuomat pikkuruiset filmiviestit saatiin luettua?',
      ],
      nappi: 'Kyyhkyt, jotka kantoivat kokonaisen kaupungin postin',
      otsikko: 'Piiritys 1870 — viestit kulkevat kyyhkyillä',
      teksti: 'Pariisin piirityksen viestit kulkivat kyyhkyillä, ja mahdollisuuden siihen oli antanut '
        + 'valokuvaaja René Dagron, joka oli saanut vuonna 1859 patentin mikrovalokuvaukselle.'
        + '\n\n'
        + 'Kun preussilaiset sulkivat Pariisin syyskuussa 1870, lennätinlangat ja Seinen pohjassa '
        + 'kulkenut salakaapeli katkaistiin. Kaupunkiin päin viestit toi enää lähinnä kirjekyyhky, ja '
        + 'kyyhkyt vietiin ulos ilmapalloilla.'
        + '\n\n'
        + 'Sopimus Dagronin kanssa allekirjoitettiin marraskuun alussa. Hän pienensi viestit '
        + 'mikrofilmeiksi, yksi filmi painoi noin viisi sadasosagrammaa, ja yksi kyyhky jaksoi kantaa '
        + 'niitä jopa kahdeksantoista.'
        + '\n\n'
        + 'Perillä filmi asetettiin kahden lasilevyn väliin ja heijastettiin taikalyhdyllä seinälle, '
        + 'josta viestit kirjoitettiin puhtaaksi. Lehtitietojen mukaan saksalaiset kouluttivat haukkoja '
        + 'pysäyttämään kyyhkyjä. Piiritys päättyi tammikuussa 1871.',
      lahde: 'en-Wikipedia "René Dagron". Tarkistettu 1.9.2026.',
      /*
       * Commons 28.8.2026: 5047×8008, CC0, René Dagron, kuvattu
       * 1870–1871, kuvaus "Pellicule montée" — Dagronin oma
       * mikrofilmi piiritysajalta. Restrictions tyhjä.
       */
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/piiritys-1870-kyyhkyset.jpg',
        laji: 'maalaus',
        lyhyt: 'Kyyhkynen lentoon Pariisin kattojen yllä, 1870-71',
        selite: 'Kyyhkynen lentoon Pariisin kattojen yllä, 1870-71',
        lahde: 'Jacques Guiaud ja Jules Didier (maalaus; vedoksen kuvaaja '
          + 'tuntematon), Paris Musées / Musée Carnavalet, Wikimedia '
          + 'Commons (CC0), rajattu',
        tekija: 'Jacques Guiaud ja Jules Didier (maalaus), valokuvavedos tuntematon',
        lisenssi: 'CC0',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/piiritys-1870-ilmapallo.jpg',
          laji: 'maalaus',
          lyhyt: 'Ilmapallot valmiina lähtöön Montmartrella, 1870',
          selite: 'Ilmapallot valmiina lähtöön Montmartrella, 1870',
          lahde: 'Jacques Guiaud ja Jules Didier (maalaus), Paris Musées / Musée Carnavalet, Wikimedia Commons (CC0), rajattu',
          tekija: 'Jacques Guiaud ja Jules Didier',
          lisenssi: 'CC0',
          leveys: 1200,
          korkeus: 800,
        },
        {
          osoite: 'https://media.matkakirja.app/kuvat/piiritys-1870-viestilevy.jpg',
          laji: 'valokuva',
          lyhyt: 'Dagronin valokuvaama viestilevy piirityksen ajalta',
          selite: 'Dagronin valokuvaama viestilevy piirityksen ajalta',
          lahde: 'René Dagron, Paris Musées / Musée Carnavalet, Wikimedia Commons (CC0), rajattu',
          tekija: 'René Dagron',
          lisenssi: 'CC0',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/piiritys-1870-hotel-de-ville.jpg',
        laji: 'valokuva',
        lyhyt: 'Pariisin Hôtel de Ville Seinen yli nykyään',
        selite: 'Pariisin Hôtel de Ville Seinen yli nykyään',
        lahde: 'Marcin Białek, Wikimedia Commons (CC BY-SA 3.0), rajattu',
        tekija: 'Marcin Białek',
        lisenssi: 'CC BY-SA 3.0',
        leveys: 1200,
        korkeus: 800,
      },
      visa: {
        kysymys: 'Miten kokonaisten sanomalehtien verran viestejä '
          + 'saatiin yhden kyyhkyn kannettavaksi?',
        vaihtoehdot: [
          'Ne kirjoitettiin silkkipaperille lyijykynällä',
          'Ne kuvattiin mikrofilmille',
          'Ne lyhennettiin salakielisiksi numeroiksi',
        ],
        oikea: 1,
        fakta: 'Perillä filmi heijastettiin taikalyhdyllä seinälle ja '
          + 'viestit kirjoitettiin puhtaaksi. Saksalaiset yrittivät '
          + 'pysäyttää kyyhkyt koulutetuilla haukoilla.',
      },
    },
    {
      /*
       * Faktat: takyt-pariisi.md, täky 17 (VARMA yhdistyksen
       * perustamisesta ja näyttelystä, en-Wikipedia "Impressionism").
       * Aineiston varaus noudatettu: Nadarin ateljeen KATUOSOITE ei ole
       * lähteessä, joten sitä ei kirjoiteta. Myöskään Nadarin
       * kuumailmapalloja ei yhdistetä tähän, koska sitä yhteyttä ei
       * vahvistettu.
       *
       * MIKSI TÄMÄ TÄKY: isoisän merkintä päättyy Louvren vartijaan, ja
       * juuri Louvren Salon oli se ovi, jonka nämä maalarit kiersivät.
       */
      id: 'impressionistit',
      kysymykset: [
        'Miksi Salonista hylätty maalari jäi näkymättömäksi?',
        'Miten pilkkanimestä tuli kokonaisen taidesuunnan nimi?',
      ],
      nappi: 'Kolmekymmentä taiteilijaa, jotka perustivat oman näyttelynsä',
      otsikko: 'Monet 1874 — impressionistien ensimmäinen näyttely',
      teksti: 'Claude Monet ja hänen ystävänsä olivat nuoria maalareita, joiden töitä Pariisin virallinen vuosinäyttely Salon ei huolinut, ja ilman Salonia maalari jäi näkymättömäksi. Vuonna 1867 Frédéric Bazille laati vetoomuksen hylättyjen uudesta '
        + 'näyttelystä.'
        + '\n\n'
        + 'Joulukuussa 1873 Monet, Renoir, Pissarro, Sisley, Degas ja muut perustivat oman yhdistyksen '
        + 'esittääkseen työnsä itse. Ensimmäinen näyttely pidettiin huhtikuussa 1874 valokuvaaja '
        + 'Nadarin ateljeessa, ja mukana oli kolmekymmentä taiteilijaa.'
        + '\n\n'
        + 'Kriitikko Louis Leroy ivasi Monet’n maalausta Impressio, auringonnousu (Impression, soleil '
        + 'levant) ja otsikoi juttunsa '
        + '”Impressionistien näyttely”. Pilkkanimi jäi ryhmän nimeksi. Heidän viimeinen yhteinen '
        + 'näyttelynsä pidettiin vuonna 1886.'
        + '\n\n'
        + 'Maalaus esittää auringonnousua Le Havren satamassa, ja se kuuluu nykyään Pariisin Musée '
        + 'Marmottan Monet’n kokoelmiin.',
      lahde: 'en-Wikipedia "Impressionism". Tarkistettu 1.9.2026.',
      /*
       * Commons 28.8.2026: 5773×4478, public domain, Claude Monet,
       * päiväys 1872. Restrictions tyhjä. Maalaus on siis tehty ennen
       * isoisän matkaa ja asetettiin näytteille vasta sen jälkeen.
       */
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/monet-1874-bazille.jpg',
        laji: 'maalaus',
        lyhyt: 'Bazillen ateljee Pariisissa, maalaus vuodelta 1870',
        selite: 'Bazillen ateljee Pariisissa, maalaus vuodelta 1870',
        lahde: 'Frédéric Bazille (Musée d’Orsay), Wikimedia Commons (Public domain), rajattu',
        tekija: 'Frédéric Bazille',
        lisenssi: 'Public domain',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/monet-1874-nadar.jpg',
          laji: 'valokuva',
          lyhyt: 'Nadarin ateljeen julkisivu noin vuonna 1860',
          selite: 'Nadarin ateljeen julkisivu noin vuonna 1860',
          lahde: 'Nadar, Wikimedia Commons (Public domain), rajattu',
          tekija: 'Nadar (Gaspard-Félix Tournachon)',
          lisenssi: 'Public domain',
          leveys: 1200,
          korkeus: 800,
        },
        {
          osoite: 'https://media.matkakirja.app/kuvat/monet-1874-impression.jpg',
          laji: 'maalaus',
          lyhyt: 'Claude Monet’n Impressio, auringonnousu (Impression, soleil '
            + 'levant), 1872',
          selite: 'Claude Monet’n Impressio, auringonnousu (Impression, soleil '
            + 'levant), 1872',
          lahde: 'Claude Monet, Wikimedia Commons (Public domain), rajattu',
          tekija: 'Claude Monet',
          lisenssi: 'Public domain',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/monet-1874-marmottan.jpg',
        laji: 'valokuva',
        lyhyt: 'Musée Marmottan Monet Pariisissa nykyään',
        selite: 'Musée Marmottan Monet Pariisissa nykyään',
        lahde: 'Ardfern, Wikimedia Commons (CC BY-SA 3.0), rajattu',
        tekija: 'Ardfern',
        lisenssi: 'CC BY-SA 3.0',
        leveys: 1200,
        korkeus: 800,
      },
      visa: {
        kysymys: 'Mistä impressionistit saivat nimensä?',
        vaihtoehdot: [
          'Nadarin ateljeen kyltistä',
          'Yhdistyksensä virallisesta nimestä',
          'Kriitikon pilkkaavasta otsikosta',
        ],
        oikea: 2,
        fakta: 'Kriitikko Louis Leroy ivasi Monet’n maalausta Impression, '
          + 'soleil levant, ja otsikosta tuli liikkeen nimi. '
          + 'Ensimmäiseen näyttelyyn huhtikuussa 1874 osallistui '
          + 'kolmekymmentä taiteilijaa.',
      },
    },
  ],

  /*
   * ---------- 4. Oppitunti ----------
   * Pohjustaa laattakysymyksen, joka esitetään kohtaamisessa
   * (js/tyohuone-kehitys-data.js KAARI_PAKETIT, pariisi: *"Seinen
   * rannalla kirjoja on myyty laatikoista vuosisatoja. Mistä myyjien
   * nimi bukinisti tulee?"* → vanhaa kirjaa tarkoittavasta sanasta).
   *
   * Visasääntö täyttyy: vastaus löytyy tekstistä, mutta kysymyksen
   * sanamuoto ei toistu siinä sellaisenaan.
   *
   * FAKTAT ovat pelin omasta, jo hyväksytystä aineistosta:
   * ammattikunta 1500-luvulta, parisensataa kauppiasta ja laatikoiden
   * määrä (js/packs/kulttuuri-kategoriat.js, pariisin Seine-jakso),
   * kahdeksan metrin kaidepätkä, neljän laatikon katto, neljä päivää
   * viikossa, vaunuvihreä maali ja vuoden 2024 peruttu purkupäätös
   * (entinen js/packs/maa-kategoriat.js, FRA "Seinen vihreät kirjalaatikot", poistettu 23.11.2026; teksti PR:n kuvauksessa).
   * Sanan bouquin merkitys on tarinakaaren oma faktarivi.
   */
  oppitunti: {
    otsikko: 'Joki, joka virtaa kahden kirjahyllyn välissä',
    teksti: 'Seinen kaiteisiin on pultattu vihreitä peltilaatikoita, ja '
      + 'niistä myydään käytettyjä kirjoja, vanhoja lehtiä ja '
      + 'julisteita. Ammattikunta on ollut rannoilla 1500-luvulta asti. '
      + 'Kauppiaita on runsaat kaksisataa ja laatikoita lähes '
      + 'yhdeksänsataa kolmen kilometrin matkalla, ja kaupunki päättää '
      + 'säännöt: yksi myyjä saa kahdeksan metriä kaidetta ja enintään '
      + 'neljä laatikkoa, ne on avattava vähintään neljänä päivänä '
      + 'viikossa, ja maali on aina sama vaunuvihreä, jota käytettiin jo ensimmäisessä metrossa. Kauppiaiden nimi on vanha ja se kertoo, mitä '
      + 'laatikoissa on: ranskan sana bouquin tarkoittaa vanhaa kirjaa. '
      + 'Kesällä 2024 laatikot piti purkaa olympialaisten avajaisten '
      + 'tieltä, mutta päätös peruttiin ja ne saivat jäädä. '
      + 'Vapautuvat myyntipaikat jakaa kaupunki hakukierroksilla, ja lupa myönnetään viideksi vuodeksi kerrallaan.',
    /*
     * Kuva on pelin omasta Seine-jaksosta (js/packs/
     * kulttuuri-kategoriat.js) eikä uusi tuonti: Commons 28.8.2026
     * 5472×3648, CC BY 2.0, Guilhem Vellut, kuvattu 5.5.2016,
     * Restrictions tyhjä.
     */
    kuva: {
      tiedosto: 'Quai Saint-Michel, Paris 5 May 2016.jpg',
      lyhyt: 'Bukinistien vihreät laatikot Seinen rantamuurilla; ammattikunta joen varrella 1500-luvulta.',
      selite: 'Bukinistien vihreät laatikot Seinen rantamuurilla. '
        + 'Ammattikunta on ollut joen varrella 1500-luvulta asti.',
      lahde: 'Guilhem Vellut, Wikimedia Commons (CC BY 2.0)',
    },
  },

  /*
   * ---------- 5. Kohtaaminen ----------
   * Hahmo, kohtaamiskuva ja laattakysymys ovat tarinakaaren paketissa
   * (js/tyohuone-kehitys-data.js KAARI_PAKETIT, id 'pariisi'):
   * bukinisti Colette myy vanhoja kirjoja Seinen rannalla samasta
   * laatikosta kuin isoisoisänsä, ja game.actionQuiz esittää hänen
   * kysymyksensä laatalla. Tämä kortti ei kertaa Coletten omaa
   * repliikkiä eikä paljasta vastausta.
   */
  kohtaaminen: {
    hahmo: 'Bukinisti Colette',
    nappi: 'Tapaa bukinisti',
    teksti: 'Coletten laatikot ovat samassa kahdeksan metrin pätkässä '
      + 'kaidetta, jossa hänen sukunsa on seissyt neljä sukupolvea. Hän '
      + 'avaa ne säällä kuin säällä ja tuntee ostajan kädestä: '
      + 'selailija painaa peukalon selkämykseen, ostaja avaa kirjan '
      + 'keskeltä. Matkustajaa hän ei kiirehdi. Ennen kuin hän nostaa '
      + 'kannen kokonaan auki, hän haluaa tietää, tietääkö vieras, '
      + 'millaisia kirjoja hänen ammattinsa nimi lupaa.',
  },

  /*
   * ---------- KEVYT KULKU ----------
   *
   * KOHTAAMISPAIKKA: QUAI DE MONTEBELLON KIRJALAATIKOT — Seinen
   * vasemmalla rannalla vastapäätä Île de la Citéä, sama ranta, jonka
   * laatikot ovat pelin omissa kuvissa (js/packs/
   * kulttuuri-kategoriat.js, maa-kategoriat.js).
   *
   * 48,8518329 N / 2,3493746 E — fr-Wikipedia "Quai de Montebello",
   * prop=coordinates (haettu 28.8.2026). Muunnos on sama kaava ja
   * samat vakiot kuin fokuskohteilla: maailmankartalla Millerin lieriö
   * LEVEYS 12000 / LON0 −175 / POHJOINEN 76 (tools/fokuskartta/
   * piirto.js laudanProjektio), Euroopan laudalla x = (lon + 11) × 19,2
   * ja y = (72 − lat) × 26,3.
   *
   * LASKU:
   *   maailmankartta  x = ((2,3493746 − (−175)) mod 360) × (12000/360)
   *                     = 177,3493746 × 33,3333… = 5911,6
   *                   y = (millerY(48,8518329) − millerY(76)) × 12000/2π
   *                     = 1439,8
   *   europe          x = (2,3493746 + 11) × 19,2 = 256,3
   *                   y = (72 − 48,8518329) × 26,3 = 608,8
   *
   * TARKISTUS PARIISIN LAATTAA VASTEN: laatta on Euroopan laudalla
   * 256 / 609, eli piste on sen vieressä. Niin pitääkin — ranta on
   * kaupungin keskellä, ja laudan yksikkö on maailmankartalla noin
   * kolme kilometriä.
   */
  kohtaamispiste: {
    nimi: 'Quai de Montebellon kirjalaatikot',
    laudat: {
      maailmankartta: { x: 5911.6, y: 1439.8 },
      europe: { x: 256.3, y: 608.8 },
    },
  },

  /*
   * NIMETYT MINITEHTÄVÄT KAUPUNKILEHDEN SIVUILLE 2 JA 3.
   *
   * SIVU ON SIVUNUMERO, EI AIHETUNNUS. Pariisin sivupino (js/lehti.js
   * rakennaSivut) on Sofian mittainen: 0 = etusivu, 1 = kaupunkisivu
   * "Pariisi", 2 = Musiikki, 3 = Menovinkit. Sivun 2 oma tehtävä
   * (Djangon asuntovaunun palo) väistyy nimetyn tieltä, joten sivulla
   * on Raamatun vaatima yksi minitehtävä eikä kahta.
   */
  lehtitehtavat: [
    { id: 'aarre', sivu: 2, otsake: 'AARTEEN AVAUS', palkinto: 'piste', visa: PIAF_VISA },
    { id: 'juliste', sivu: 3, otsake: 'JULISTE', palkinto: 'juliste', visa: GUIMARD_VISA },
  ],

  /*
   * ---------- TÄKYNOSTOPOOLI (Ranska) ----------
   *
   * SIIRRETTY TÄNNE v1297:n maapoolista (js/fokusnosto.js NOSTO_MAAT,
   * avain FRA) sanasta sanaan: otsikot, lunastukset, lähteet, kuvat,
   * kysymykset ja koordinaatit ovat bitilleen samat, vain sijainti
   * vaihtui. Kahta kopiota ei ole — js/fokusnosto.js lukee FRA-poolin
   * tästä kentästä, jotta Ranskan muut kaupungit (Marseille) näkevät
   * samat täyt kuin ennenkin.
   *
   * LUSTIG 1925 (`lustig-eiffel`) POISTETTU 17.11.2026: tarina on nyt pääkartan kohteen `eiffel-torni` jaksoissa
   * (js/packs/fokuskohteet-fra.js, yksi paikka = yksi nosto). Poolin kärki on siitä lähtien seuraava täky.
   *
   * MAAN KUPLATÄKY ON POOLIN KÄRKI: Livia huomauttaa tuikkivista
   * pisteistä kerran, ja huomio osuu poolin ensimmäiseen
   * katsomattomaan. Järjestys on siksi säilytetty muuttumattomana.
   *
   * TEKIJÄTARKISTIN HUOMAUTTAA KIRAHVIKUVASTA, EIKÄ SITÄ KORJATA:
   * tools/tarkista-tekijat.mjs vertaa merkintää Commonsin omaan
   * Artist-kenttään, ja siellä lukee "Nicolas Hüet, the Younger" kun
   * paketissa on suomennos "Nicolas Hüet nuorempi". Sama nimi, eri
   * kieli — ja rivi on siirretty maapoolista sanasta sanaan, joten
   * sitä ei muuteta täällä.
   */
  takynostot: [
    {
      /*
       * ELÄINNOSTO. takynostot-ranska.md, ehdokas 3 (VARMA). Aineiston
       * nimikielto noudatettu: nimeä "Zarafa" ei käytetä, koska se
       * annettiin vasta 1985 — aikalaisten nimi kerrotaan sen sijaan.
       *
       * LÄHETYSVUOTTA EI MAINITA. Aineistossa lukee sekä "lähetti 1827"
       * että "saapui Marseilleen 31.10.1826"; tekstiin on otettu vain
       * saapumispäivä 31.10.1826 ja kävelyn lähtö toukokuussa 1827
       * (en-Wikipedia: talvehti Marseillessa, lähti 20.5.1827, 41 päivää;
       * nimiö ja otsikko "Kirahvi 1827", KK 12.11.2026).
       */
      id: 'kirahvin-kavelymatka',
      nimio: 'Kirahvi 1827',
      otsikko: 'Kirahvi 1827 — kävelymatka Pariisiin',
      // KK 13.11.2026 klo 09.57: tarinapaikan symboli seuraa kartan merkkiä (oletus huuto = Skandaalit vain skandaaleille).
      symboli: 'historia',
      visa: {
        kysymys: 'Miksi kirahvi kulki Marseillesta Pariisiin jalkaisin?',
        vaihtoehdot: [
          'Merimatkaa Espanjan ympäri pidettiin liian vaarallisena',
          'Laivassa ei ollut tilaa',
          'Kuningas halusi kansan katsovan eläintä matkan varrella',
        ],
        oikea: 0,
        fakta: 'Matka kesti 41 päivää; kesän aikana kirahvia kävi katsomassa noin 600 000 ihmistä, ja se kuoli Jardin des Plantes\'ssa tammikuussa 1845.',
      },
      lunastus: [
        'Egyptin varakuningas lähetti kirahvin lahjaksi Ranskan kuninkaalle Kaarle X:lle, ja eläin '
          + 'saapui laivalla Marseilleen lokakuussa 1826. Laivan kanteen oli sahattu reikä, josta kaula '
          + 'mahtui ulos. Merimatkaa Espanjan ympäri Atlantin kautta pidettiin eläimelle liian vaarallisena, joten päätettiin, että '
          + 'kirahvi kävelee Pariisiin.',
        'Kirahvi talvehti Marseillessa, ja matkaan lähdettiin toukokuussa 1827. Eläimellä oli yllään '
          + 'vahattu sadetakki, johon oli kirjailtu vaakunat, ja luonnontieteilijä Étienne Geoffroy '
          + 'Saint-Hilaire käveli mukana. Lyonissa vastassa oli noin 30 000 ihmistä.',
        'Matka kesti 41 päivää, ja kirahvi saapui Pariisin Jardin des Plantesiin 30. kesäkuuta 1827. '
          + 'Kuningas tapasi sen Saint-Cloudin linnassa 9. heinäkuuta, ja kesän aikana kirahvia kävi '
          + 'katsomassa noin 600 000 ihmistä. Kampauksiakin tehtiin kirahvin tapaan. Eläin kuoli Jardin '
          + 'des Plantes\'ssa tammikuussa 1845.',
      ],
      lahde: 'en-Wikipedia "Zarafa (giraffe)", osiot matkasta ja vastaanotosta '
        + '(tarkistettu 25.8.2026).',
      /*
       * PÄÄKUVAKSI HAVAINNEKUVA (28.8.2026, sama malli kuin yllä):
       * repon oma generoitu kuva, joten kenttä on `osoite` eikä
       * `tiedosto`.
       *
       * Kuva ei esitä paikkaa vaan MATKAA, josta nosto kertoo:
       * kirahvi takki päällä maantiellä, saattue mukana ja kyläläiset
       * tien vierellä. Lähderivi sanoo sen itse.
       */
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/kirahvi-1827-marseille.jpg',
        laji: 'maalaus',
        lyhyt: 'Marseillen satama noin vuonna 1825',
        selite: 'Marseillen satama noin vuonna 1825',
        lahde: 'Ambroise Louis Garneray, n. 1825, Wikimedia Commons (Public '
          + 'domain), rajattu',
        tekija: 'Ambroise Louis Garneray (kuvauksen mukaan; tiedoston tekijäkenttä McLeod)',
        lisenssi: 'Public domain',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/tarina-kirahvi-1827-2-kavely-1200.jpg',
          laji: 'havainnekuva',
          lyhyt: 'Kirahvi vahatussa sadetakissa kävelee maantiellä saattueensa kanssa',
          selite: 'Kirahvi vahatussa sadetakissa kävelee maantiellä saattueensa kanssa',
          lahde: 'Tekoälyllä tuotettu havainnekuva; Matkakirjan havainnekuva. Maisema, sadetakin vaakunat ja ryhmän asettelu on havainnollistettu; viitteinä Hüetin tutkielma ja Brascassat\'n maalaus (Wikimedia Commons, public domain), MNHN',
          tekija: 'Matkakirja (tekoälyllä tuotettu havainnekuva)',
          lisenssi: 'Matkakirjan oma',
          leveys: 1200,
          korkeus: 800,
        },
        {
          osoite: 'https://media.matkakirja.app/kuvat/kirahvi-1827-viuhka.jpg',
          laji: 'valokuva',
          lyhyt: 'Kirahvia esittävä viuhka vuodelta 1827',
          selite: 'Kirahvia esittävä viuhka vuodelta 1827',
          lahde: 'Tuntematon tekijä, 1827 (Musée Carnavalet / Paris Musées), Wikimedia Commons (CC0), rajattu',
          tekija: 'Tuntematon tekijä (Musée Carnavalet)',
          lisenssi: 'CC0',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/kirahvi-1827-nykyinen.jpg',
        laji: 'valokuva',
        lyhyt: 'Jardin des Plantesin eläintarha nykyään',
        selite: 'Jardin des Plantesin eläintarha nykyään',
        lahde: 'Guilhem Vellut, Wikimedia Commons (CC BY 2.0), rajattu',
        tekija: 'Guilhem Vellut',
        lisenssi: 'CC BY 2.0',
        leveys: 1200,
        korkeus: 800,
      },
      /*
       * KAKKOSKUVA tekstin alle on entinen ainoa kuva. Tiedosto, selite
       * ja lähde ennallaan.
       *
       * Commons 25.8.2026: 4793×6392, public domain, Restrictions tyhjä.
       */
      kysymykset: [
        'Miksi kirahvi käveli Marseillesta Pariisiin eikä matkustanut meritse?',
        'Miten eläin selvisi 900 kilometrin kävelystä?',
        'Mitä muuta Jardin des Plantes\'n eläintarhassa oli 1800-luvulla?',
      ],
      // 48,8447 N / 2,3597 E — en-Wikipedia "Ménagerie du Jardin des
      // plantes" (takyt-pariisi.md, täky 2).
      paikka: {
        nimi: 'Jardin des Plantes',
        laudat: {
          maailmankartta: { x: 5912, y: 1440.1 },
          europe: { x: 256.5, y: 609 },
        },
      },
    },
    {
      /*
       * TARINAPAIKKA "Bukinistit 1859" (KK 20.52, 12.11.2026, vaihtoehto A).
       *
       * Pariisin tarinakaaren aarretehtävän (Colette, bouquin) vihje
       * osoittaa tähän: tarinakaari.pariisi.kysymys.lahde =
       * `nosto-pariisin-bukinistit` (js/tyohuone-kehitys-data.js).
       * Jutun faktat ovat pelin jo hyväksytystä aineistosta: oppitunnin
       * bouquin-selitys ja 1500-luvun ammattikunta (yllä, oppitunti)
       * sekä 1859 kiinteät myyntipaikat ja 1891 laatikoiden jättäminen yöksi
       * (en-Wikipedia "Bouquinistes", tarkistettu uudelleen 12.11.2026, KK 21.11).
       *
       * NIMIÖ/OTSIKKO: "Bukinistit 1859" kuvaa vuoden 1859 tapausta
       * (kiinteä myyntipaikka kaiteen varrella), EI laatikoiden jättämistä yöksi (1891). Otsikko ei
       * paljasta visan eikä Coletten kysymyksen vastausta.
       * Visa on eri kuin Coletten: se kysyy iltarutiinia, ei nimen
       * alkuperää.
       */
      id: 'pariisin-bukinistit',
      nimio: 'Bukinistit 1859',
      otsikko: 'Bukinistit 1859 — oma paikka Seinen kaiteella',
      // KK 13.11.2026 klo 09.57: tarinapaikan symboli seuraa kartan merkkiä (oletus huuto = Skandaalit vain skandaaleille).
      symboli: 'historia',
      visa: {
        kysymys: 'Mitä bukinistien piti kiinteän paikan saatuaankin tehdä laatikoilleen joka ilta?',
        vaihtoehdot: [
          'Kantaa ne pois kaiteelta',
          'Lukita ne kaiteeseen riippulukolla',
          'Peittää ne purjekankaalla',
        ],
        oikea: 0,
        fakta: 'Vasta vuodesta 1891 laatikot sai jättää yöksi kaiteelle.',
      },
      lunastus: [
        'Seinen rantamuurin kirjakauppiaita kutsutaan bukinisteiksi, ja nimi kertoo, mitä laatikoissa '
          + 'on: ranskan sana bouquin tarkoittaa vanhaa kirjaa ja arkikielessä '
          + 'mitä tahansa kirjaa. Kulkukauppiaat myivät kirjoja '
          + 'Pariisin kaduilla jo 1500-luvulta, ja Pont Neufin valmistuttua vuonna 1606 he asettuivat '
          + 'sillalle.',
        'Vuonna 1649 annettiin määräys, joka kielsi kirjojen myynnin sillalla, ja ennen '
          + 'vallankumousta myyjiä oli jo noin 300. Sana bouquiniste kirjattiin ensi kertaa vuoden 1752 '
          + 'sanakirjaan.',
        'Bukinisteja koskeva määräys annettiin 10. lokakuuta 1859: myyjät saivat jäädä rannoille, '
          + 'mutta laatikot piti silti kantaa pois joka ilta. Laatikot sai jättää kaiteeseen vasta vuonna '
          + '1891, ja vuoden 1900 tienoilla niille tuli nykyinen tummanvihreä väri, sama kuin junanvaunuissa.',
        'Nyt yli 200 bukinistia myy vanhoja kirjoja kolmen kilometrin matkalla, ja vuonna 2019 heidän '
          + 'perinteensä lisättiin Ranskan aineettoman kulttuuriperinnön luetteloon.',
      ],
      lahde: 'Pelin hyväksytty Pariisi-aineisto: oppitunti "Joki, joka virtaa '
        + 'kahden kirjahyllyn välissä" (tämä tiedosto) ja 1859/1891-fakta '
        + '(en-Wikipedia "Bouquinistes", tarkistettu 12.11.2026).',
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/bukinistit-1859-pontneuf1665.jpg',
        laji: 'maalaus',
        lyhyt: 'Pont Neuf Pariisissa 1600-luvun maalauksessa',
        selite: 'Pont Neuf Pariisissa 1600-luvun maalauksessa',
        lahde: 'Hendrick Mommers, n. 1665 (Musée Carnavalet / Paris Musées), Wikimedia Commons (CC0), rajattu',
        tekija: 'Hendrick Mommers',
        lisenssi: 'CC0',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/bukinistit-1859-pontneuf1700.jpg',
          laji: 'maalaus',
          lyhyt: 'Pont Neuf 1700-luvun maalauksessa',
          selite: 'Pont Neuf 1700-luvun maalauksessa',
          lahde: 'Nicolas-Jean-Baptiste Raguenet, 1700-luku (Musée Carnavalet), Wikimedia Commons (Public domain), rajattu',
          tekija: 'Nicolas-Jean-Baptiste Raguenet',
          lisenssi: 'Public domain',
          leveys: 1200,
          korkeus: 800,
        },
        {
          osoite: 'https://media.matkakirja.app/kuvat/bukinistit-1859-atget1898.jpg',
          laji: 'valokuva',
          lyhyt: 'Bukinisteja Quai Voltairella 1898',
          selite: 'Bukinisteja Quai Voltairella 1898',
          lahde: 'Eugène Atget, 1898 (Musée Carnavalet / Paris Musées), Wikimedia Commons (CC0), rajattu',
          tekija: 'Eugène Atget',
          lisenssi: 'CC0',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/bukinistit-1859-nykyinen.jpg',
        laji: 'valokuva',
        lyhyt: 'Bukinistien laatikot Seinen rantamuurilla nykyään',
        selite: 'Bukinistien laatikot Seinen rantamuurilla nykyään',
        lahde: 'Chabe01, Wikimedia Commons (CC BY-SA 4.0), rajattu',
        tekija: 'Chabe01',
        lisenssi: 'CC BY-SA 4.0',
        leveys: 1200,
        korkeus: 800,
      },
      kysymykset: [
        'Mitä bukinistien laatikoista myydään?',
        'Kuinka kauan bukinistit ovat olleet Seinen rannoilla?',
        'Mihin bukinistit asettuivat, kun Pont Neuf valmistui?',
      ],
      // Quai de Montebello, 48,8518329 N / 2,3493746 E (sama piste kuin kohtaamispiste; PT 25.12.2026).
      paikka: {
        nimi: 'Bukinistit 1859',
        laudat: {
          maailmankartta: { x: 5911.6, y: 1439.8 },
          europe: { x: 256.3, y: 608.8 },
        },
      },
    },
    {
      /*
       * ── SIIRRETTY ESPANJASTA (1.9.2026, nostojen sisältöaudit) ────
       *
       * Tämä nosto asui 29.8.2026 alkaen Sevillan paketissa
       * (js/packs/fokusvirta-sevilla.js) ja oli auditin ainoa
       * vahvistettu väärän maan tarina: jokainen kortin tapahtuma on
       * Pariisissa, ja Sevilla on vain se kaupunki, johon ooppera
       * sijoittuu. Tunnus, Commons-kuva ja aihe ovat samat; TEKSTI ON
       * KIRJOITETTU UUDELLEEN Ranska-kontekstiin, koska kortin
       * näkökulma vaihtui teoksen tapahtumapaikasta sen ensi-illan
       * taloon. Sevilla mainitaan yhä — siinä roolissa, joka sille
       * kuuluu.
       *
       * KOLMANTENA EIKÄ ENSIMMÄISENÄ: poolin kärki on maan kuplatäky
       * (ks. lohkon alku), eikä sitä siirretä uuden rivin takia.
       *
       * FAKTAT (haettu 1.9.2026 en-Wikipedian rajapinnasta artikkeli
       * ja osio kerrallaan):
       *   - "Carmen (opera)", johdanto: kantaesitys Opéra-Comiquessa
       *     Pariisissa 3.3.1875; sopimusten rikkominen järkytti
       *     ensiyleisöä; Bizet kuoli 33. esityksen jälkeen; Pariisissa
       *     teos otettiin uudelleen ohjelmistoon vasta 1883;
       *   - sama artikkeli, osio "Background": talon kaksi johtajaa
       *     riitautuivat teoksesta, ja Adolphe de Leuven vastusti
       *     jyrkästi *"niin uskaliaan tarinan"* esittämistä talossa,
       *     jota hän piti perheteatterina; hänelle luvattiin, että
       *     Carmenin luonnetta pehmennetään, romanihahmot esitetään
       *     koomisina ja lopun kuolema jää kulkueiden, balettien ja
       *     riemufanfaarien varjoon; de Leuven erosi silti
       *     alkuvuodesta 1874. Sävellystyö alkoi tammikuun tienoilla
       *     1873, ja ensimmäinen näytös oli valmis kesään mennessä;
       *   - osio nimiroolin etsimisestä: Marie Roze kieltäytyi
       *     roolista kuultuaan, että hänen olisi kuoltava lavalla;
       *     rooli meni Célestine Galli-Mariélle;
       *   - osio ensi-illasta ja vastaanotosta: salissa olivat mm.
       *     Massenet, Offenbach, Delibes ja Gounod; ensimmäinen näytös
       *     otettiin hyvin vastaan, toreadorin laulun jälkeen tuli
       *     libretisti Halévyn muistiinpanon mukaan "kylmyys" ja
       *     viimeinen näytös oli "jäinen ensimmäisestä viimeiseen";
       *     seuraavan päivän arviot vaihtelivat pettymyksestä raivoon,
       *     ja yksi kriitikko kutsui Galli-Marién tulkintaa "paheen
       *     ruumiillistumaksi"; taloa ei saatu täyteen edes jakamalla
       *     lippuja ilmaiseksi;
       *   - sama osio: Bizet kuoli 3. kesäkuuta 1875 sydäntautiin
       *     36-vuotiaana, hääpäivänsä vuosipäivänä, ja sen illan
       *     esitys peruttiin;
       *   - osio myöhemmästä esityshistoriasta: Wien 1875, Bryssel
       *     1876, Lontoo 1878, New York 23.10.1878 — maine syntyi
       *     Ranskan ulkopuolella;
       *   - "Salle Favart", osio "Background": ensi-illan talo oli
       *     toinen Salle Favart (avattu 16.5.1840), joka paloi
       *     25.5.1887; nykyinen kolmas talo rakennettiin 1893–1898
       *     samalle paikalle Place Boïeldieun varrelle.
       *
       * IKÄSOPIVUUS (13+): oopperan juonen väkivaltaa ei kuvata, vaan
       * kortti kertoo siitä, mitä lavalla tapahtuvasta kuolemasta
       * SANOTTIIN — se on koko skandaalin ydin.
       */
      id: 'carmenin-ensi-ilta',
      nimio: 'Bizet 1875',
      otsikko: 'Bizet 1875 — Carmen saa kylmän vastaanoton',
      // KK 13.11.2026 klo 09.57: tarinapaikan symboli seuraa kartan merkkiä (oletus huuto = Skandaalit vain skandaaleille).
      symboli: 'kulttuuri',
      lunastus: [
        'Georges Bizet sävelsi Carmenin Pariisin Opéra-Comiquelle, ja Pariisi torjui sen. Talo oli '
          + 'perheteatteri, ja kun työ alkoi vuonna 1873, talon johtaja Adolphe de Leuven vastusti näin '
          + 'uskaliasta tarinaa. Lupaukset pehmennyksestä eivät riittäneet, ja hän erosi vuonna 1874. '
          + 'Nimiroolista kieltäytyi Marie Roze, ja rooli meni Célestine Galli-Mariélle.',
        'Ensi-ilta oli 3. maaliskuuta 1875, ja salissa istui useita aikakauden säveltäjiä. Alku meni '
          + 'hyvin, mutta yleisö kylmeni näytös näytökseltä, ja yksi kriitikko moitti pääosan eleitä '
          + 'paheellisiksi.',
        'Bizet kuoli 3. kesäkuuta 1875, 36-vuotiaana. Maine alkoi nousta muualla, ensin Wienissä, ja '
          + 'Pariisiin ooppera palasi vasta 1883. Ensi-illan sali paloi 1887, ja paikalla seisoo nyt '
          + 'kolmas samanniminen teatteri.',
      ],
      lahde: 'en-Wikipedia "Carmen (opera)" (johdanto sekä osiot '
        + 'taustasta, nimiroolin etsimisestä, ensi-illasta ja '
        + 'vastaanotosta sekä myöhemmästä esityshistoriasta), '
        + '"Georges Bizet" (osiot Carmenista sekä sairaudesta ja '
        + 'kuolemasta) ja "Salle Favart" (osio "Background"); '
        + 'tarkistettu 1.9.2026.',
      /*
       * Commons 29.8.2026: 6536×8944, public domain, Prudent-Louis Leray
       * (1820–1879), restaurointi Adam Cuerden, päiväys 1875, kuvaus
       * "1875 lithographic poster for the première of Georges Bizet's
       * Carmen". Restrictions tyhjä. SILMÄTARKISTUS tehty: litografoitu
       * juliste, ei valokuvattuja ihmisiä. Rivi on siirretty Sevillan
       * paketista sanasta sanaan.
       */
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/bizet-1875-teatteri1840.jpg',
        laji: 'piirros',
        lyhyt: 'Opéra-Comiquen toinen Salle Favart, rakennettu 1840',
        selite: 'Opéra-Comiquen toinen Salle Favart, rakennettu 1840',
        lahde: 'Théodore Charpentier (litografia, kuvana Gourret 1983 '
          + '-kirjassa), Wikimedia Commons (Public domain), rajattu',
        tekija: 'Théodore Charpentier',
        lisenssi: 'Public domain',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/bizet-1875-galli-marie.jpg',
          laji: 'valokuva',
          lyhyt: 'Célestine Galli-Marié Carmenin roolipuvussa',
          selite: 'Célestine Galli-Marié Carmenin roolipuvussa',
          lahde: 'Atelier Nadar (n. 1875), Wikimedia Commons (Public domain), '
            + 'rajattu',
          tekija: 'Atelier Nadar',
          lisenssi: 'Public domain',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/bizet-1875-nykyinen.jpg',
        laji: 'valokuva',
        lyhyt: 'Opéra-Comiquen nykyinen Salle Favart Place Boïeldieulla',
        selite: 'Opéra-Comiquen nykyinen Salle Favart Place Boïeldieulla',
        lahde: 'Chabe01, Wikimedia Commons (CC BY-SA 4.0), rajattu',
        tekija: 'Chabe01',
        lisenssi: 'CC BY-SA 4.0',
        leveys: 1200,
        korkeus: 800,
      },
      /*
       * CARMENIN LINKKI TAKAISIN (Fablen päätös 14.9.2026). Erän 5 jako
       * pudotti tämänkin linkin pelistä, koska nostokortti ei tuntenut
       * mediakenttiä. Osoite on merkki merkiltä sama kuin lehden
       * nostossa "Carmen kaatui ensi-illassaan" ennen erää 5
       * (git show 721efc3 -- js/packs/kulttuuri-kategoriat.js). Yksi
       * linkki riittää, joten kenttä on entisessä merkkijonomuodossaan.
       */
      musiikki: 'https://music.apple.com/fi/search?term=bizet%20carmen',
      musiikkiNimi: 'Bizet\u2019n Carmen Apple Musicissa',
      kysymykset: [
        'Miksi Opéra-Comiquen johto piti Carmenia sopimattomana?',
        'Miten ooppera nousi epäonnistumisesta maailmanmaineeseen?',
        'Millainen oopperatalo Opéra-Comique oli 1870-luvulla?',
      ],
      /*
       * ── MINIKYSYMYS (karttauudistuksen erä 6, 13.9.2026) ──────────
       *
       * PARIISIN POOLIN KOLMAS JA TOISTAISEKSI AINOA: kiintiö on "joka
       * kolmanteen nostoon" (suunnitelma, luku 5.1), ja tässä poolissa
       * on kolme nostoa — lustig-eiffel, kirahvin-kavelymatka ja tämä.
       *
       * VASTAUS ON YLLÄ OLEVASSA TEKSTISSÄ, ei lähteessä eikä
       * kommentissa: *"Marie Roze kieltäytyi kuultuaan, että hänen
       * olisi kuoltava lavalla."* Myös `fakta` pysyy saman kortin
       * sisällä (roolin sai toinen laulajatar; kriitikon sanat ovat
       * toisen kappaleen lopussa) — kysymys ei saa opettaa mitään,
       * mitä pelaaja ei ole juuri lukenut.
       *
       * VÄÄRÄT VAIHTOEHDOT EIVÄT OLE FAKTAVÄITTEITÄ vaan uskottavia
       * arvauksia, samoin kuin lehden visoissa (PIAF_VISA,
       * GUIMARD_VISA tiedoston alussa).
       */
      visa: {
        kysymys: 'Carmen sai Pariisin ensi-illassa viileän vastaanoton. '
          + 'Missä kaupungissa sen maine alkoi ensimmäisenä nousta?',
        vaihtoehdot: [
          'Wienissä',
          'Lontoossa',
          'New Yorkissa',
        ],
        oikea: 0,
        fakta: 'Pariisiin ooppera palasi vasta 1883, kun sen maine oli '
          + 'ehtinyt syntyä muualla. Ensi-illan jälkeen yksi kriitikko '
          + 'kutsui pääosan tulkintaa paheen ruumiillistumaksi.',
      },
      /*
       * OMAT KOORDINAATIT, JOTTA MERKKI ON OIKEASSA MAASSA JA MAAN VOI
       * YHÄ POLTTAA. Espanjassa nostolla ei ollut `paikka`-kenttää
       * lainkaan, joten merkki seurasi pelaajaa kaupungista toiseen
       * (js/fokusnosto.js nostonPaikka) — juuri se vika, jonka audit
       * nosti esiin.
       *
       * 48,8709 N / 2,3378 E — en-Wikipedia "Salle Favart",
       * prop=coordinates (haettu 1.9.2026). Piste on TONTTI eikä
       * rakennus: ensi-illan talo paloi 1887, ja nykyinen kolmas
       * Salle Favart seisoo samalla paikalla, joten koordinaatti on
       * oikea kummallekin. Sama kaava ja samat vakiot kuin muillakin
       * nostoilla (js/fokusnosto.js, PAIKKA LAUDALLA): maailmankartta
       * Millerin lieriönä, europe tasavälinä.
       */
      paikka: {
        nimi: 'Opéra-Comique',
        laudat: {
          maailmankartta: { x: 5911.3, y: 1439 },
          europe: { x: 256.1, y: 608.3 },
        },
      },
    },
    /*
     * ══════════════════════════════════════════════════════════════
     * KARTTAUUDISTUS, ERÄ 5 (13.9.2026): KAUPUNKILEHDEN SIVUT
     * NOSTOIKSI.
     *
     * Suunnitelman luku 4.7 (docs/raportit/karttauudistus-suunnitelma-
     * 20260913.md, omistajan hyväksymä jakotaulukko) siirtää Pariisin
     * kaupunkilehden sivujen nostot kartalle klikattaviksi paloiksi.
     * Kuusi alla olevaa riviä ovat se siirto.
     *
     * TEKSTIÄ EI OLE KIRJOITETTU UUDESTAAN. Jokainen `lunastus`-
     * kappale on lehden oman noston `teksti` SANATARKASTI
     * (js/packs/kulttuuri-kategoriat.js, kaupunki `pariisi`), samoin
     * `otsikko` on lehden oma otsikko ja `kuva` lehden oma kuvarivi
     * kenttineen. Yhtään faktaa ei ole lisätty eikä muotoiltu
     * uudelleen; Fablen sisältöpistokoe (`node tools/
     * vertaa-sisaltodiff.mjs`) vertaa parit VANHA/UUSI.
     *
     * PUDOTETTU AINES ON SOMMITTELUA: osastojen `johdanto`-rivit
     * jäivät pois, koska ne eivät esitä yhtään faktaa, jota alla
     * olevissa korteissa tai näiden omissa kartta­korteissa ei jo
     * olisi (perustelu ja rivikohtainen vertailu erän raportissa).
     *
     * MINIKYSYMYKSET: erän 6 datamalli (`visa`), kiintiö joka kolmas
     * nosto. Pooli on tämän erän jälkeen yhdeksän nostoa, ja visat
     * ovat kolmannessa (`carmenin-ensi-ilta`, erä 6) ja kuudennessa
     * (`notre-damen-kukko`); yhdeksäs (`pariisin-vuosisadat`) poistettiin
     * 17.11.2026 (Vrain-Lucas jää vain skandaalikorttiin).
     * Vastaus on aina SAMAN kortin tekstissä.
     * ══════════════════════════════════════════════════════════════
     */
    {
      /*
       * LEHDEN SIVU 1 ("Pariisi"), nosto 2. Kohdekartalle Abbesses'n
       * metroaseman sisäänkäyntiin: se on yksi jäljellä olevista
       * Guimardin sisäänkäynneistä ja jo pelin omassa kuvapaketissa
       * (js/packs/europe-valokuvat.js, "6 Abbesses.jpg"). Piste on
       * PAIKKATIETO eikä kortin väite — teksti ei mainitse asemaa.
       * 48,8844 N / 2,3382 E.
       */
      id: 'guimardin-metro',
      nimio: 'Metro 1900',
      otsikko: 'Metro 1900 — Guimardin sisäänkäynnit',
      symboli: 'tekniikka',
      lunastus: [
        'Pariisin metro avattiin yleisölle maailmannäyttelyn aikaan 19. heinäkuuta 1900, ja ensimmäinen linja kulki idästä länteen Pariisin halki yhdistäen Porte de Vincennes’in ja Porte Maillot’n. Metron kuuluisista sisäänkäynneistä järjestettiin arkkitehtikilpailu, mutta työ annettiin lopulta Hector Guimardille, joka ei ollut osallistunut siihen.',
        'Guimard piirsi valurautaisia vakio-osia, jotka sopivat yhteen kuin rakennussarja: samoista paloista sai kasattua sopivan sisäänkäynnin mihin tahansa kadunkulmaan. Hänen tyylinsä oli jugendia, ja sisäänkäyntejä tehtiin yli 140.',
        'Sitten tyyli meni pois muodista ja monet sisäänkäynnit purettiin. Jäljellä on noin 90, ja valtaosa niistä suojeltiin vuonna 1978 historiallisina monumentteina.',
      ],
      lahde: 'Pariisin kaupunkilehden sivu "Pariisi", nosto "Metron '
        + 'sisäänkäynti koottiin palasista" (js/packs/kulttuuri-kategoriat.js). '
        + 'Teksti siirretty sanatarkasti karttauudistuksen erässä 5, '
        + '13.9.2026.',
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/metro-1900-chantier.jpg',
        laji: 'valokuva',
        lyhyt: 'Metron työmaa Rue de Rivolilla heinäkuussa 1899',
        selite: 'Metron työmaa Rue de Rivolilla heinäkuussa 1899',
        lahde: 'Charles Maindron, Musée Carnavalet / Paris Musées, Wikimedia Commons (CC0), rajattu',
        tekija: 'Charles Maindron (Musée Carnavalet)',
        lisenssi: 'CC0',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/metro-1900-edicule.jpg',
          laji: 'valokuva',
          lyhyt: 'Guimardin sisäänkäynti heinäkuussa 1900',
          selite: 'Guimardin sisäänkäynti heinäkuussa 1900',
          lahde: 'Charles Maindron, Musée Carnavalet / Paris Musées, Wikimedia Commons (CC0), rajattu',
          tekija: 'Charles Maindron (Musée Carnavalet)',
          lisenssi: 'CC0',
          leveys: 1200,
          korkeus: 800,
        },
        {
          osoite: 'https://media.matkakirja.app/kuvat/metro-1900-rome.jpg',
          laji: 'valokuva',
          lyhyt: 'Guimardin sisäänkäynti Rome-asemalla 1903',
          selite: 'Guimardin sisäänkäynti Rome-asemalla 1903',
          lahde: 'Charles Maindron, Musée Carnavalet / Paris Musées, Wikimedia Commons (CC0), rajattu',
          tekija: 'Charles Maindron (Musée Carnavalet)',
          lisenssi: 'CC0',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/metro-1900-nyt.jpg',
        laji: 'valokuva',
        lyhyt: 'Abbesses\'n asemalla Guimardin sisäänkäynti nykyään',
        selite: 'Abbesses\'n asemalla Guimardin sisäänkäynti nykyään',
        lahde: 'Thomas Geoffray, Wikimedia Commons (CC BY-SA 3.0), rajattu',
        tekija: 'Thomas Geoffray',
        lisenssi: 'CC BY-SA 3.0',
        leveys: 1200,
        korkeus: 800,
      },
      kysymykset: [
        'Mitkä kaksi asemaa ensimmäinen metrolinja yhdisti?',
        'Mitä vakio-osista kasaaminen tarkoitti käytännössä?',
        'Miksi monet sisäänkäynnit purettiin?',
      ],
      /*
       * MINITEHTÄVÄ (SK:n v2, KK 13.15; kysymys vaihdettu KK 14.15; "puolet" → "monet" KK 20.11. 13.40): vastaus on
       * vain noston tekstissä ("Sitten tyyli meni pois muodista ja monet sisäänkäynnit purettiin"). Ei kysytä työn saamista eikä vakio-osia: lehden sivun 3
       * JULISTE-tehtävä (GUIMARD_VISA) kysyy ensimmäistä ja sen fakta paljastaa toisen.
       */
      visa: {
        kysymys: 'Hector Guimardin metrosisäänkäyntejä tehtiin yli 140, mutta monet niistä purettiin. Miksi?',
        vaihtoehdot: [
          'Valurauta ruostui käyttökelvottomaksi',
          'Ne vaurioituivat sodissa',
          'Tyyli meni pois muodista',
        ],
        oikea: 2,
        fakta: 'Jäljellä on noin 90, ja valtaosa niistä suojeltiin vuonna 1978.',
      },
      paikka: {
        nimi: 'Metro 1900',
        laudat: {
          maailmankartta: { x: 5911.3, y: 1438.4 },
          europe: { x: 256.1, y: 607.9 },
        },
      },
    },
    {
      /*
       * LEHDEN SIVU 1 ("Pariisi"), nosto 3. Kohdekartalle Notre-Damen
       * pisteeseen (48,853 N / 2,3499 E, sama koordinaatti kuin kartan
       * omalla Notre-Dame-kohteella).
       *
       * POOLIN KUUDES = MINIKYSYMYS (kiintiö joka kolmas, erä 6).
       * Vastaus on yllä olevassa tekstissä sanatarkasti: *"Ensin sitä
       * luultiin tuhoutuneeksi, mutta se löytyi seuraavana päivänä
       * maasta lommoilla."* Myös `fakta` on saman kortin sisällä
       * (kuusitoista kuparipatsasta oli nostettu katolta neljä päivää
       * ennen paloa). Väärät vaihtoehdot eivät ole faktaväitteitä vaan
       * uskottavia arvauksia — sama kaava kuin PIAF_VISAssa.
       */
      id: 'notre-damen-kukko',
      nimio: 'Notre-Dame 2019',
      otsikko: 'Notre-Dame 2019 — palo, jonka kukko selvisi',
      symboli: 'historia',
      lunastus: [
        'Notre-Damen ullakko syttyi 15. huhtikuuta 2019, ja keskitorni romahti noin kello 19.50. '
          + 'Katon alla paloi tammirungoista tehty kattotuolisto, joka oli pääosin 1200-luvulta.',
        'Tornin huipulla seisoi kukko, jonka sisään oli suljettu pyhäinjäännöksiä, muun muassa pala '
          + 'orjantappurakruunua. Ensin sitä luultiin tuhoutuneeksi, mutta se löytyi seuraavana päivänä '
          + 'raunioista lommoille painuneena. Onnea oli muutenkin: kuusitoista patsasta oli nostettu katolta '
          + 'korjattavaksi vain päiviä ennen paloa.',
        'Ensimmäinen messu palon jälkeen pidettiin kesäkuussa 2019 kypärät päässä. Uusi kullattu '
          + 'kukko asennettiin tornin huipulle 16. joulukuuta 2023, ja sen sisään pantiin samat '
          + 'pyhäinjäännökset sekä lähes 2 000 jälleenrakentajan nimet. Katedraali avattiin uudelleen '
          + 'joulukuussa 2024.',
      ],
      lahde: 'Pariisin kaupunkilehden sivu "Pariisi", nosto "Kukko putosi ja '
        + 'löytyi seuraavana päivänä" (js/packs/kulttuuri-kategoriat.js). '
        + 'Teksti siirretty sanatarkasti karttauudistuksen erässä 5, '
        + '13.9.2026.',
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/notre-dame-2019-palo.jpg',
        laji: 'valokuva',
        lyhyt: 'Notre-Dame palaa 15. huhtikuuta 2019',
        selite: 'Notre-Dame palaa 15. huhtikuuta 2019',
        lahde: 'Emilio Luque, Wikimedia Commons (CC BY-SA 4.0), rajattu',
        tekija: 'Emilio Luque',
        lisenssi: 'CC BY-SA 4.0',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/notre-dame-2019-kukko.jpg',
          laji: 'valokuva',
          lyhyt: 'Tornin kukko ennen paloa, elokuu 2018',
          selite: 'Tornin kukko ennen paloa, elokuu 2018',
          lahde: 'Panageotean Graphics, Wikimedia Commons (CC BY-SA 4.0), rajattu',
          tekija: 'Panageotean Graphics',
          lisenssi: 'CC BY-SA 4.0',
          leveys: 1200,
          korkeus: 800,
        },
        {
          osoite: 'https://media.matkakirja.app/kuvat/notre-dame-2019-uusi.jpg',
          laji: 'valokuva',
          lyhyt: 'Notre-Damen kuoriosa uudelleenavauksen jälkeen 2024',
          selite: 'Notre-Damen kuoriosa uudelleenavauksen jälkeen 2024',
          lahde: 'Ibex73, Wikimedia Commons (CC BY 4.0), rajattu',
          tekija: 'Ibex73',
          lisenssi: 'CC BY 4.0',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/notre-dame-2019-nyt.jpg',
        laji: 'valokuva',
        lyhyt: 'Notre-Damen länsijulkisivu maaliskuussa 2025',
        selite: 'Notre-Damen länsijulkisivu maaliskuussa 2025',
        lahde: 'Chabe01, Wikimedia Commons (CC BY-SA 4.0), rajattu',
        tekija: 'Chabe01',
        lisenssi: 'CC BY-SA 4.0',
        leveys: 1200,
        korkeus: 800,
      },
      kysymykset: [
        'Mitä tornin huipun kukon sisään oli suljettu?',
        'Miksi kuusitoista patsasta oli poissa katolta palon aikaan?',
        'Mitä uuden kukon sisään pantiin?',
      ],
      visa: {
        kysymys: 'Tornin huipulla seisonut kukko luultiin ensin '
          + 'tuhoutuneeksi. Miten sille kävi?',
        vaihtoehdot: [
          'Se löytyi seuraavana päivänä raunioista lommoille painuneena',
          'Se sulaa löydettiin holvin raunioista',
          'Siitä jäi jäljelle vain pyhäinjäännökset',
        ],
        oikea: 0,
        fakta: 'Onnea oli muutenkin: kuusitoista patsasta oli nostettu '
          + 'katolta korjattavaksi vain päiviä ennen paloa.',
      },
      paikka: {
        nimi: 'Notre-Dame',
        laudat: {
          maailmankartta: { x: 5911.7, y: 1439.8 },
          europe: { x: 256.3, y: 608.8 },
        },
      },
    },
    {
      /*
       * LEHDEN SIVU 1 ("Pariisi"), nosto 4.
       *
       * SUUNNITELMA SANOI PÄÄKARTTAA, KONE SANOI EI — ja kone on
       * omistajan oman säännön puolella. Luku 4.7 ehdotti tätä
       * pääkartalle kaupungin viereen, mutta omistajan sääntö
       * 2.9.2026 (*"nuo karttanostot jotka ovat kohdekaupunkien
       * kohdalla piti viedä pois pääkartalta"*) on koneellistettu
       * tests/nostot-kartalla.test.mjs:ään: kaupungin kohdalla
       * pääkartalle jäävien luku saa laskea muttei kasvaa. Nosto on
       * siksi kohdekartalla kuten viisi muutakin tämän erän nostoa.
       * Erän raportissa on täsmällinen yhden rivin muutos siltä
       * varalta, että omistaja haluaa sen sittenkin pääkartalle.
       *
       * PAIKKA ON ÉLYSÉE-PALATSI (48,8703 N / 2,3167 E), ei keksitty
       * leipomo: kortin oma teksti nimeää presidentinpalatsin leivät
       * kilpailun palkinnoksi, ja kilpailu on koko kaupungin eikä
       * yhden liikkeen. Piste on kohdekartan rajauksen sisällä.
       */
      id: 'pariisin-patonki',
      nimio: 'Patonki 1994',
      otsikko: 'Patonki 1994 — kilpailu parhaasta leivästä',
      symboli: 'ruoka',
      visa: {
        kysymys: 'Mikä velvollisuus Pariisin parhaan patongin tekijällä on voittonsa jälkeen?',
        vaihtoehdot: [
          'Hän toimittaa presidentinpalatsin leivät seuraavan vuoden',
          'Hän avaa uuden leipomon kaupungin keskustaan',
          'Hän opettaa leipomoalaa kaupungin kouluissa',
        ],
        oikea: 0,
        fakta: 'Kilpailu on järjestetty vuodesta 1994, leivät arvostellaan anonyymeinä, ja voittaja saa myös rahapalkinnon.',
      },
      lunastus: [
        'Patonki on Pariisin kuuluisin leipä, ja Ranskassa sitä koskevat tiukat säännöt: vuonna 1993 '
          + 'annetun asetuksen mukaan perinteisessä patongissa saa olla käytännössä vain vehnäjauhoa, '
          + 'vettä, suolaa sekä hiivaa tai juurta, eikä taikinaa saa missään vaiheessa pakastaa.',
        'Kaupunki on järjestänyt vuodesta 1994 kilpailun parhaasta perinteisestä patongista. Leivät '
          + 'arvostellaan sokkona, jottei raati tiedä, kenen leipää se maistaa, ja raadissa istuu '
          + 'ammattilaisia, toimittajia ja arvottuja tavallisia pariisilaisia.',
        'Voittaja saa 4 000 euron palkinnon ja yhden velvollisuuden: hän toimittaa '
          + 'presidentinpalatsille leipiä seuraavan vuoden ajan. Vuonna 2022 UNESCO otti patongin '
          + 'leipomotaidon ja -kulttuurin aineettoman kulttuuriperinnön luetteloonsa.',
      ],
      lahde: 'Pariisin kaupunkilehden sivu "Pariisi", nosto "Paras patonki '
        + 'valitaan sokkona" (js/packs/kulttuuri-kategoriat.js). Teksti '
        + 'siirretty sanatarkasti karttauudistuksen erässä 5, 13.9.2026.',
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/patonki-1994-taikina.jpg',
        laji: 'valokuva',
        lyhyt: 'Leipuri lisää vettä jauhoihin taikinakoneessa',
        selite: 'Leipuri lisää vettä jauhoihin taikinakoneessa',
        lahde: 'Pancrat, Wikimedia Commons (CC BY-SA 3.0), rajattu',
        tekija: 'Pancrat',
        lisenssi: 'CC BY-SA 3.0',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/patonki-1994-tori.jpg',
          laji: 'valokuva',
          lyhyt: 'Pino patonkeja markkinatorilla Pariisissa',
          selite: 'Pino patonkeja markkinatorilla Pariisissa',
          lahde: 'Paul Asman and Jill Lenoble, Wikimedia Commons (CC BY 2.0), rajattu',
          tekija: 'Paul Asman and Jill Lenoble',
          lisenssi: 'CC BY 2.0',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/patonki-1994-nykyinen.jpg',
        laji: 'valokuva',
        lyhyt: 'Élysée-palatsi eli presidentinpalatsi puutarhan puolelta',
        selite: 'Élysée-palatsi eli presidentinpalatsi puutarhan puolelta',
        lahde: 'Leurent.t, Wikimedia Commons (CC BY-SA 4.0), rajattu',
        tekija: 'Leurent.t',
        lisenssi: 'CC BY-SA 4.0',
        leveys: 1200,
        korkeus: 800,
      },
      kysymykset: [
        'Miksi leipien tekijöitä ei kerrota raadille?',
        'Mitä patongissa saa asetuksen mukaan olla?',
        'Mikä velvollisuus voittajalle tulee?',
      ],
      paikka: {
        nimi: 'Patonki 1994',
        laudat: {
          maailmankartta: { x: 5910.6, y: 1439.0 },
          europe: { x: 255.7, y: 608.3 },
        },
      },
    },
    {
      /*
       * LEHDEN SIVU 2 ("Musiikki"), KOLME NOSTOA YHDEKSI
       * (suunnitelman luku 4.7: *"Yhdistetään yhdeksi nostoksi
       * 'Piaf ja Django' → kohdekartta (Opéra)"*).
       *
       * KAPPALEITA ON KAKSI EIKÄ KOLME, ja se on sisältöpäätös, ei
       * unohdus: sivun kolmas nosto ("Carmen kaatui ensi-illassaan")
       * on tämän saman poolin nosto `carmenin-ensi-ilta`, jonka kortti
       * kertoo saman asian LAAJEMPANA ja jolla on oma piste
       * kohdekartalla. Sivuversion jokainen faktaväite on tuossa
       * kortissa (vertailu erän 5 raportissa), joten kappale on
       * pudotettu kaksoiskappaleena eikä asiatietona. Samasta syystä
       * osaston `johdanto` jäi pois: se ei esitä yhtään faktaa, jota
       * näissä kolmessa kortissa ei olisi.
       */
      id: 'pariisi-soi',
      wiki: ['Édith Piaf', 'Django Reinhardt'],
      nimio: 'Piaf ja Django',
      otsikko: 'Piaf ja Django — kadulta ja vaunusta maineeseen',
      symboli: 'kulttuuri',
      visa: PIAF_VISA,
      lunastus: [
        'Pariisin kaduilta nousi kaksi tähteä: Édith Piaf syntyi Pariisissa joulukuussa 1915, tarinan '
          + 'mukaan Bellevillessä kadulla talon portaille. Django Reinhardt kasvoi romaniperheen '
          + 'asuntovaunussa Pariisin porttien luona ja soitti banjoa jo lapsena.',
        'Syksyllä 1928 vaunussa syttyi tulipalo, kun kynttilä kaatui selluloidikukkien päälle. Django '
          + 'ei enää voinut käyttää vasemman käden nimetöntä ja pikkurilliä kunnolla, ja lääkärit '
          + 'sanoivat, ettei hän soita enää. Veli toi hänelle kitaran, ja hän opetteli soolot kahdella '
          + 'sormella. Vuonna 1934 hän perusti Pariisissa Quintette du Hot Club de Francen.',
        'Piaf lauloi teininä kaduilla. Yökerhon omistaja Louis Leplée kuuli hänet kadulta vuonna 1935 '
          + 'ja antoi hänelle lempinimen la Môme Piaf: piaf on pariisilaista puhekieltä ja tarkoittaa '
          + 'varpusta. Laulaja oli alle 150 senttiä pitkä. Piaf levytti tunnetuimman laulunsa La Vie en '
          + 'rosen, ja sen sanat hän kirjoitti itse.',
      ],
      lahde: 'Pariisin kaupunkilehden sivu "Musiikki", nostot "Édith Piaf '
        + 'lauloi ensin kadulla" ja "Kaksi sormea riitti" '
        + '(js/packs/kulttuuri-kategoriat.js). Tekstit siirretty sanatarkasti '
        + 'karttauudistuksen erässä 5, 13.9.2026.',
      kuva: {
        osoite: 'https://media.matkakirja.app/kuvat/piaf-django-belleville1910.jpg',
        laji: 'valokuva',
        lyhyt: 'Rue de Belleville helmikuussa 1910',
        selite: 'Rue de Belleville helmikuussa 1910',
        lahde: 'Eugène Gossin, 1910, Paris Musées / Musée Carnavalet, '
          + 'Wikimedia Commons (CC0), rajattu',
        tekija: 'Eugène Gossin (Musée Carnavalet / Paris Musées)',
        lisenssi: 'CC0',
        leveys: 1200,
        korkeus: 800,
      },
      kuvat: [
        {
          osoite: 'https://media.matkakirja.app/kuvat/piaf-django-vaunut1913.jpg',
          laji: 'valokuva',
          lyhyt: 'Asuntovaunut Porte de Choisyn luona, 1913',
          selite: 'Asuntovaunut Porte de Choisyn luona, 1913',
          lahde: 'Eugène Atget, 1913, Paris Musées / Musée Carnavalet, '
            + 'Wikimedia Commons (CC0), rajattu',
          tekija: 'Eugène Atget (Musée Carnavalet / Paris Musées)',
          lisenssi: 'CC0',
          leveys: 1200,
          korkeus: 800,
        },
        {
          osoite: 'https://media.matkakirja.app/kuvat/piaf-anefo-1962-6439-valoisa.jpg',
          laji: 'valokuva',
          lyhyt: 'Édith Piaf Rotterdamissa joulukuussa 1962',
          selite: 'Édith Piaf Rotterdamissa joulukuussa 1962',
          lahde: 'Eric Koch / Anefo, Nationaal Archief, 13.12.1962, Wikimedia Commons (CC0), rajattu',
          tekija: 'Eric Koch / Anefo (Nationaal Archief)',
          lisenssi: 'CC0',
          leveys: 1200,
          korkeus: 800,
        },
      ],
      valokuva: {
        osoite: 'https://media.matkakirja.app/kuvat/piaf-django-belleville-nyt.jpg',
        laji: 'valokuva',
        lyhyt: 'Rue de Belleville 72 nykyään, Piafin muistolaatta',
        selite: 'Rue de Belleville 72 nykyään, Piafin muistolaatta',
        lahde: 'Polymagou, Wikimedia Commons (CC BY-SA 4.0), rajattu',
        tekija: 'Polymagou',
        lisenssi: 'CC BY-SA 4.0',
        leveys: 1200,
        korkeus: 800,
      },
      /*
       * KAKSI APPLE MUSIC -LINKKIÄ, YKSI NOSTO (Fablen päätös 14.9.2026).
       *
       * Erä 5 yhdisti Pariisin Musiikki-sivun kaksi nostoa tähän yhteen
       * korttiin, ja koska nostolla oli vain yksi `musiikki`-kenttä,
       * kumpikin linkki putosi pelistä hiljaa. Kenttä ottaa nyt vastaan
       * myös listan (js/ui.js nostonMusiikkilinkit), joten molemmat
       * palaavat SELLAISENAAN — osoitteet ovat merkki merkiltä samat
       * kuin ennen erää 5 (git show 721efc3 --
       * js/packs/kulttuuri-kategoriat.js).
       *
       * Nimi on jokaisella linkillä näkyvissä: kortilla on kaksi eri
       * muusikkoa, ja ilman nimeä listasta ei erottaisi kumpi on kumpi.
       */
      musiikki: [
        {
          nimi: 'Édith Piaf',
          url: 'https://music.apple.com/fi/search?term=edith%20piaf%20la%20vie%20en%20rose',
          otsake: 'Édith Piaf Apple Musicissa',
        },
        {
          nimi: 'Django Reinhardt',
          url: 'https://music.apple.com/fi/search?term=django%20reinhardt%20minor%20swing',
          otsake: 'Django Reinhardt Apple Musicissa',
        },
      ],
      kysymykset: [
        'Mistä lempinimi la Môme Piaf tuli?',
        'Miten Django Reinhardt opetteli soittamaan uudelleen?',
        'Millaista musiikkia Pariisin kaduilla kuultiin 1930-luvulla?',
      ],
      // Palais Garnier 48,8719 N / 2,3317 E — suunnitelman luku 4.7
      // ("kohdekartta (Opéra)"); sama koordinaatti kuin kartan omalla
      // Palais Garnier -kohteella.
      paikka: {
        nimi: 'Piaf ja Django',
        laudat: {
          maailmankartta: { x: 5911.1, y: 1438.9 },
          europe: { x: 256.0, y: 608.3 },
        },
      },
    },
    // Maalehden sivuilta palastellut nostot (ks. tiedoston yläosan
    // tuontikommentti). Ne ovat listan lopussa, jotta vanhojen
    // rivien järjestys — ja siten laattojen ladonnan tasapelisääntö —
    // ei muutu.
    ...MAALEHTINOSTOT_FRA,
  ],
};
