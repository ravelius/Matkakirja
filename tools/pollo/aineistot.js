/*
 * OPPAAN STAATTISTEN AINEISTOJEN INDEKSI (6.10.2026; Linssiseppä ja Siirtoseppä): GET /opas/aineistot kertoo, minkä
 * kaupunkien tiedostot ovat jo ämpärissä. Ämpärin objektit ovat muuttumattomia ja CDN välimuistittaa myös 404:n,
 * joten natiivi hakee tiedoston vain listatuille id:ille.
 *   tiet:       media.matkakirja.app/kartta/tiet-v1/<id>.json tai tiet_polut[id] (yövalot, Linssiseppä)
 *   esittely:   media.matkakirja.app/opas/esittely-v1/<id>.json tai esittely_polut[id] (esigeneroitu kerronta; worker tarjoaa
 *               valmiin, natiivi lukee avauksen)
 *   historia:   historia_polut[id] (historia- ja arkiosiot lentojen ajaksi, kehityskaupungit 9.10.)
 *   aanikartta: media.matkakirja.app/aanet/aanikartta-v1/<id>.json (kaupunkiäänimaisema, Siirtoseppä; lisätään vasta,
 *               kun kaupungin silmukat ovat ämpärissä)
 * Id: kaupungin nimi pienaakkosin, ä/å → a, ö/ø → o, é → e, välit ja muut merkit → "-" (pariisi, koopenhamina).
 * Lista päivitetään tähän jokaisen viennin jälkeen (Pelikoodari).
 */
export const OPAS_AINEISTOT = Object.freeze({
  tiet: [
    'pariisi', 'venetsia', 'koopenhamina', 'ateena', 'rooma', 'lontoo', 'amsterdam',   // vienti 6.10. (kartta-tiet-vienti-20261006)
    'barcelona', 'bergen', 'berliini', 'bryssel', 'budapest', 'bukarest', 'dublin', 'edinburgh', 'firenze', 'granada',
    'helsinki', 'islanti', 'kosice', 'krakova', 'kreeta', 'lissabon', 'ljubljana', 'luxemburg', 'madrid', 'marseille',
    'oslo', 'praha', 'sevilla', 'sisilia', 'sofia', 'tampere', 'tukholma', 'valletta', 'varsova', 'vilna',
    'wien',   // 7.10. 05.29: sallitut 3D-kaupungit (kartta-tiet-vienti-20261007)
  ],
  // Poikkeavat polut (ämpäri on muuttumaton): 6 km:n säde isoille kaupungeille (Linssiseppä 6.10.), paketti
  // kartta-tiet-vienti-20261006b. Natiivi käyttää tätä polkua, jos id on tässä, muuten kartta/tiet-v1/<id>.json.
  tiet_polut: { pariisi: 'kartta/tiet-v2/pariisi.json', lontoo: 'kartta/tiet-v2/lontoo.json', rooma: 'kartta/tiet-v2/rooma.json' },
  aanikartta: ['pariisi', 'venetsia', 'koopenhamina',   // pariisi 7.10. 00.30 (-20261006); venetsia + koopenhamina 03.30 (-20261007b); silmukat aanimaisema-v1
    'lontoo', 'praha', 'ateena'],   // 18.10. 09.16 (aanikartta-lontoo-praha-ateena-vienti-20261018, Pelikoodari; natiivissa katu/vanhakaupunki korvaavat liikenteen, juna 202)
  // Esigeneroitu oppaan esittely (opas/esittely-v1/<id>.json, worker lukee itse; opas-esittely.js). 7.10.: pilotti; erä 2 (Rooma, Lontoo, Kööpenhamina) omistajan kuuntelun jälkeen.
  esittely: [
    'pariisi', 'praha', 'wien', 'rooma', 'lontoo', 'koopenhamina',
    // Äänettömät testattavaksi (omistaja 7.10. 18.2x; aaneton: true → ei generointia). v3 8.10.: avaukseen pallovirke (pallosanasto, fysiikka korjattu).
    'amsterdam', 'ateena', 'barcelona', 'bergen', 'berliini', 'bryssel', 'budapest', 'bukarest', 'dublin',
    'edinburgh', 'firenze', 'granada', 'helsinki', 'islanti', 'kosice', 'krakova', 'kreeta', 'lissabon',
    'ljubljana', 'luxemburg', 'madrid', 'marseille', 'oslo', 'sevilla', 'sisilia', 'sofia', 'tampere', 'tukholma',
    'valletta', 'venetsia', 'vilna',
    // 16.10. (PT, Sisältökirjuri): 7 sallittua pääkaupunkia, äänettömät, opas/esittely-v2 (vienti opas-esittely-v2-paakaupungit-7-vienti-20261016)
    'monaco', 'bern', 'belgrad', 'zagreb', 'bratislava', 'tirana', 'podgorica',
  ],
  // Poikkeavat esittelypolut (ämpäri muuttumaton): Praha ja Wien avauksen ja kierros-kentän kanssa 7.10. (-20261007c).
  // Worker ja natiivi käyttävät tätä polkua, jos id on tässä, muuten opas/esittely-v1/<id>.json.
  // 9.10. (omistaja 8.10. 22.49 + 9.10. 08.2x "Käyttöön + Edinburgh"): 30 entistä äänetöntä kertojan äänin, opas/esittely-v2 (avaus.aani; aaneton: true pysyy → vain R2:n ääni).
  esittely_polut: {
    pariisi: 'opas/esittely-v1h/pariisi.json',   // v1h 11.10.: + kipin aukiot Vendôme, Bastille, République, Saint-Michel (katse, Karttaseppä; tekstit Sisältökirjuri; juna 183). v1g 11.10.: Notre-Dame (Q2981) katse_suunta 117, katse_loppu true, lasku_osuus 0.5 (LS1/PT, omistaja TF 180, juna 181). v1f 10.10.: Louvre (Q19675) pyramidin kohdalle lat 48.86098 lon 2.33585, koko_m 25, korkeus_m 22, katse_suunta 112, katse_kaari 0 (LS1/PT, omistaja juna 180: lasipyramidi ei näkynyt). v1e 9.10.: + katse_kaari 12 Concordelle ja Champs-Élysées'lle (LS1/PT juna 174). v1d 9.10.: Concorden aukio ja Champs-Élysées katse_suunta 295 (LS1/PT kulma-arkki); v1c Concorden 5. kysymys "… kesällä 2024?" (Sisältökirjuri, PT), muuten v1
    praha: 'opas/esittely-v1b/praha.json', wien: 'opas/esittely-v1b/wien.json',
    amsterdam: 'opas/esittely-v2/amsterdam.json',
    ateena: 'opas/esittely-v2/ateena.json',
    barcelona: 'opas/esittely-v2/barcelona.json',
    bergen: 'opas/esittely-v2/bergen.json',
    berliini: 'opas/esittely-v2/berliini.json',
    bryssel: 'opas/esittely-v2a/bryssel.json',
    budapest: 'opas/esittely-v2/budapest.json',
    bukarest: 'opas/esittely-v2/bukarest.json',
    dublin: 'opas/esittely-v2/dublin.json',
    edinburgh: 'opas/esittely-v2/edinburgh.json',
    firenze: 'opas/esittely-v2a/firenze.json',
    granada: 'opas/esittely-v2/granada.json',
    helsinki: 'opas/esittely-v2/helsinki.json',
    islanti: 'opas/esittely-v2/islanti.json',
    kosice: 'opas/esittely-v2/kosice.json',
    krakova: 'opas/esittely-v2/krakova.json',
    kreeta: 'opas/esittely-v2/kreeta.json',
    lissabon: 'opas/esittely-v2/lissabon.json',
    ljubljana: 'opas/esittely-v2/ljubljana.json',
    luxemburg: 'opas/esittely-v2/luxemburg.json',
    madrid: 'opas/esittely-v2/madrid.json',
    marseille: 'opas/esittely-v2/marseille.json',
    oslo: 'opas/esittely-v2/oslo.json',
    sevilla: 'opas/esittely-v2/sevilla.json',
    sisilia: 'opas/esittely-v2/sisilia.json',
    sofia: 'opas/esittely-v2/sofia.json',
    tampere: 'opas/esittely-v2/tampere.json',
    tukholma: 'opas/esittely-v3c/tukholma.json',   // v3c 11.10.: Stortorget katse_suunta 270 / katse_kaari 20 ja tarkka sijainti, Sergels torg pois (suojattu teos; Karttaseppä/PT, juna 183). v3b 9.10.: Vasa-museo katse_suunta 40 (veden puolelta, LS1/PT, juna 174). v3 9.10. omistaja: kohteita lähempää; v2 + 5 lähikohdetta, kierros 14 kohdetta lyhimpänä reittinä (v2: avaus + 14 kohdetta), aaneton: true pysyy (vain R2:n ääni)
    valletta: 'opas/esittely-v2/valletta.json',
    venetsia: 'opas/esittely-v2/venetsia.json',
    vilna: 'opas/esittely-v2/vilna.json',
    monaco: 'opas/esittely-v2a/monaco.json',   // v2a 16.10. (PT:n tarkistuksen korjaukset)
    bern: 'opas/esittely-v2a/bern.json',   // v2a 16.10. (PT:n tarkistuksen korjaukset)
    belgrad: 'opas/esittely-v2a/belgrad.json',   // v2a 16.10. (PT:n tarkistuksen korjaukset)
    zagreb: 'opas/esittely-v2a/zagreb.json',   // v2a 16.10. (PT:n tarkistuksen korjaukset)
    bratislava: 'opas/esittely-v2a/bratislava.json',   // v2a 16.10. (PT:n tarkistuksen korjaukset)
    tirana: 'opas/esittely-v2a/tirana.json',   // v2a 16.10. (PT:n tarkistuksen korjaukset)
    podgorica: 'opas/esittely-v2a/podgorica.json',   // v2a 16.10. (PT:n tarkistuksen korjaukset)
  },
  // Yksityiskohtakuvat (Sisältökirjuri 7.10.; natiivi lentää kuvan sivuun ankkurisanan kohdalla): luettelo media-juuresta.
  // 10.10. (Päätoimittajan kuittaus 09.3x): 63 uutta Codex-havainnekuvaa 20 kaupunkiin (paketit opas-havainnekuvat-vienti-20261010 ja opas-havainnekuvat-7okt-vienti-20261010: + Pariisi 5, Praha 1, Wien 1, Kööpenhamina 1 kuvaa 7.10. toimituksista; Sevilla perässä, kun Codex toimittaa).
  yksityiskohdat_polut: {
    pariisi: 'esittely/pariisi-v4/pariisi-yksityiskohdat.json',   // v4 11.10. (PT, suojatarkastus): Orsayn Aulenti-sisätila → tulvakuva 1910 (PD)
    praha: 'esittely/praha-v2/praha-yksityiskohdat.json', wien: 'esittely/wien-v2/wien-yksityiskohdat.json',
    rooma: 'esittely/rooma-v5/rooma-yksityiskohdat.json', lontoo: 'esittely/lontoo-v3/lontoo-yksityiskohdat.json',
    koopenhamina: 'esittely/koopenhamina-v10/koopenhamina-yksityiskohdat.json',   // v10 17.10. (LR, omistaja 12.20 + KK:n korjaukset; 1843-litografia vain esittelytekstiin; v6–v9 eivät käytössä): Tivolin kierrostekstin kuvat (järvi 2026, Carstensen 1844, Pierrot)
    // 31 äänetöntä (Sisältökirjuri 8.10., erät 1–2; ankkurit tarkistettu esittely-aaneton-v3:sta).
    venetsia: 'esittely/venetsia-v2/venetsia-yksityiskohdat.json', barcelona: 'esittely/barcelona-v2/barcelona-yksityiskohdat.json',
    berliini: 'esittely/berliini-v3/berliini-yksityiskohdat.json', amsterdam: 'esittely/amsterdam-v2/amsterdam-yksityiskohdat.json',
    madrid: 'esittely/madrid-v2/madrid-yksityiskohdat.json', ateena: 'esittely/ateena-v2/ateena-yksityiskohdat.json',
    firenze: 'esittely/firenze-v3/firenze-yksityiskohdat.json',
    // erät 3–4 (8.10.)
    lissabon: 'esittely/lissabon-v2/lissabon-yksityiskohdat.json', tukholma: 'esittely/tukholma-v7/tukholma-yksityiskohdat.json',   // v7 11.10. (PT, suojatarkastus): Sergels torgin obeliski- ja Plattan-kuva pois. v5 9.10.: + Kuninkaanlinnan aarrekammio ja Erik XIV:n kruunu
    helsinki: 'esittely/helsinki-v3/helsinki-yksityiskohdat.json', budapest: 'esittely/budapest-v2/budapest-yksityiskohdat.json',
    // erät 5–6 (8.10.)
    edinburgh: 'esittely/edinburgh-v2/edinburgh-yksityiskohdat.json', dublin: 'esittely/dublin-v2/dublin-yksityiskohdat.json',
    krakova: 'esittely/krakova-v2/krakova-yksityiskohdat.json', sevilla: 'esittely/sevilla-v1/sevilla-yksityiskohdat.json',
    oslo: 'esittely/oslo-v2/oslo-yksityiskohdat.json',
    // erät 7–8 (8.10.)
    bryssel: 'esittely/bryssel-v2/bryssel-yksityiskohdat.json', marseille: 'esittely/marseille-v2/marseille-yksityiskohdat.json',
    bergen: 'esittely/bergen-v2/bergen-yksityiskohdat.json', granada: 'esittely/granada-v2/granada-yksityiskohdat.json',
    // erät 9–10 (8.10.)
    tampere: 'esittely/tampere-v3/tampere-yksityiskohdat.json', vilna: 'esittely/vilna-v3/vilna-yksityiskohdat.json',
    ljubljana: 'esittely/ljubljana-v2/ljubljana-yksityiskohdat.json', valletta: 'esittely/valletta-v2/valletta-yksityiskohdat.json',
    // erät 11–13 (8.10.): kaikki 31 äänetöntä valmiina
    sofia: 'esittely/sofia-v2/sofia-yksityiskohdat.json', bukarest: 'esittely/bukarest-v2/bukarest-yksityiskohdat.json',
    luxemburg: 'esittely/luxemburg-v2/luxemburg-yksityiskohdat.json', kosice: 'esittely/kosice-v2/kosice-yksityiskohdat.json',
    islanti: 'esittely/islanti-v3/islanti-yksityiskohdat.json', kreeta: 'esittely/kreeta-v2/kreeta-yksityiskohdat.json',
    sisilia: 'esittely/sisilia-v4/sisilia-yksityiskohdat.json',
  },
  // Klikattavat lisäkuvat ilman ankkuria (Sisältökirjuri 9.10.; NUI näyttää lisäkuvina):
  // [{ kohde_id, nimi, kuvat: [{ kuvateksti, url, lisenssi, tekija, media_url, paketti_leveys, paketti_korkeus, jarjestys }] }].
  lisakuvat_polut: {
    tukholma: 'esittely/tukholma-lisakuvat-v2/tukholma-lisakuvat.json',
  },
  // Historia- ja arkiosiot lentojen ajaksi (omistaja 9.10.: vähemmän taukoja ja pelkkiä siirtymiä; kehityskaupungit):
  // { kaupunki, versio, osiot: [{ tunnus, otsikko, teksti, sha, kesto_s, lahteet }] }, ääni R2 opas/<sha>.mp3|pcm|ajat.json.
  historia_polut: {
    // Pariisi historia-v2: Lutetia-osio lyhyemmäksi, ääni leikattu entisestä otosta (SK 23.11., omistaja 15.07, KK 15.18; ämpäriä ei ylikirjoiteta)
    tukholma: 'opas/historia-v1/tukholma.json', pariisi: 'opas/historia-v2/pariisi.json',
  },
  // Historiaosioiden yksityiskohtakuvat (Sisältökirjuri 9.10.): kohde_id = osion tunnus, ankkuri osion tekstissä.
  historia_yksityiskohdat_polut: {
    tukholma: 'esittely/tukholma-historia-v1/tukholma-historia-yksityiskohdat.json',
    pariisi: 'esittely/pariisi-historia-v2/pariisi-historia-yksityiskohdat.json',   // v2: Lutetian nimikuvat (areena, Cluny) pois (SK 23.11.)
    // Sisältökirjuri 15.10. (#4635, juna 195): kehityskaupungit Praha, Ateena, Kööpenhamina
    praha: 'esittely/praha-historia-v1/praha-historia-yksityiskohdat.json',
    ateena: 'esittely/ateena-historia-v1/ateena-historia-yksityiskohdat.json',
    // Sisältökirjuri 19.10. (omistaja 15.36, CC BY-SA sallittu): Lontoo ja Kööpenhamina v2 (Harrison H4, Absalonin patsas; ämpäriä ei ylikirjoiteta)
    koopenhamina: 'esittely/koopenhamina-historia-v2/koopenhamina-historia-yksityiskohdat.json',
    // Sisältökirjuri 15.10. (#4638, juna 195): Lontoo
    lontoo: 'esittely/lontoo-historia-v2/lontoo-historia-yksityiskohdat.json',
  },
});
