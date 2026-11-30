# media-ja-ampari · vastuu JU · tarkistettu 30.11.2026

TAVOITE: Pelaaja saa kuvat, äänet, laatat ja mallit pelin omalta palvelimelta; uusi vienti ei riko asennettua versiota. Selainversio pysyy pelattavana, peli tehdään sovellukseen.

SÄÄNNÖT:
1. Pelin lataama media tulee omasta ämpäristä; alkuperäinen osoite on vain varareitti. Uusi kuva- tai äänilähde peliin vasta, kun peilaus kattaa osoitteet. [R-11.2]
2. Uusi media, myös itse tehty, viedään ämpäriin alkuperäisessä laadussa eikä repoon; pelin repossa ei ole äänitiedostoja, ja sovelluksen mukana kulkevat tehosteäänet ovat Unity-projektissa. Sovelluksen pikkutiedostot (miniatyyrit, liput) saavat olla repossa. [R-11.3] [R-5.14]
3. Ämpäriin ei kirjoiteta suoraan. Vienti on paketti, jossa on ämpäripolut, tarkistussummat ja lähdeluettelo lisenssirivein; tekijä ajaa kuivan tarkistuksen ennen pyyntöä. [R-11.26]
4. Julkaisija vie paketin omistajan pysyvällä luvalla, kun vie-paketti.sh:n tarkistukset menevät läpi myös kuivana ja paketti on se, jonka tekijä ilmoitti. [R-11.26] [P-261025-1]
5. Ämpärin polkua tai ilmoitettua pakettia ei muuteta, koska laitteet ja välimuisti pitävät vanhan: muutos saa uuden polun tai versiokansion ja uuden paketin. Ylikirjoitus on vain omistajan käsiajo. [R-11.26] [P-261101-4]
6. Vienti muuttaa julkaistua peliä heti, koska osoittimet (uusin.json) ovat yhteisiä kaikille versioille. Vanhalle sovellukselle osaamaton data sidotaan tiivisteeseen tai uuteen versioituun osoittimeen; oleellisesti kasvavasta aineistosta paketin tekijä pyytää Natiivisepän vahvistuksen, että julkaistu versio kestää sen. [R-9.8] [P-261031-2]
7. Ämpäristä ei poisteta sarjaa, johon käytössä oleva tai julkaistu sisältö viittaa. Poistettava kuva ensin NAS:lle tarkistussummineen. [R-11.10] [P-261103-2]
8. Selainversio on ylläpidossa: pelaajalle näkyvät viat korjataan, muut web-muutokset odottavat web-jonossa yhteistä erää. Webiin ei tehdä pariteettityötä eikä luonnoksia. [R-6.2]
9. Natiiviin siirretään vain voimassa oleva sääntö, ei webin koodia. Alustojen ero ei yksin ole syy muutokseen: ero PT:lle rivinä, ja KK päättää. [R-6.4] [R-6.2] [P-261111-5]
10. Selainversio: ES-moduuleja ilman käännösvaihetta; yhden tiedoston versio syntyy julkaisussa, ei repoon. [R-6.19]
11. Puuttuva iso/*.json-viite ämpärissä estää junan (ÄMPÄRIPORTTI). [P-261121-2]
12. Vienti kirjoittaa ämpäriin vain muuttuneet tiedostot, myös uusi karttaversio; koko sarjan kopio vain omistajan sanalla. [P-261130-17]

EI VIKA:
- Tarkan osoitteen tietävä voi ladata tiedoston ämpäristä.
- Juuri viety tiedosto voi hetken näkyä puuttuvana.
- Selainversiosta puuttuu sovelluksen uusia näkymiä.

TEKOTAPA:
- Vienti: Julkaisijan vie-paketti.sh, ensin kuivana (portit myös), sitten julkinen osoite (200, CORS, tarkistussumma).
- Peilaus: tools/peilaa-media.mjs.
- Olemassaolo ämpäriluettelosta (amparin-luettelo.tsv), ei suorilla pyynnöillä.
- Selainversio: pages.yml; odottavat muutokset docs/web-jono.md.
