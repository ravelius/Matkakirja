# Claude-projektikokeilu 28.11.2026: opit

## 1. Tausta

28.11.2026 kokeiltiin Claude-projektia (koordinaattori Opus 5.5 ja säikeet
etäohjauksella Mac Studiolla) Mac-CHATin (Fable) rinnalla. Omistaja jatkaa
tilinvaihdon yli vanhalla systeemillä ja harkitsee siirtoa uudelleen. Tämä
tiedosto kirjaa, mitä kokeilusta opittiin, jotta päätös voidaan tehdä
myöhemmin ilman uutta kokeilua.

## 2. Kokeilu 1: JU, ajolukutyökalu

- Tehtävä: ajolukutyökalu `T/apu/ajo-luvut.py` ja sen testi.
- Tulos: PALAUTUS OK, ju `049eccbdf`, M 5/5 ilman omistajaa, noin 5 min.
- Havainnot:
  - Portti tulkitsi HUOMIOT-osion rivin itse kirjatuksi puutteeksi. Sääntö
    selvisi vain `uk.py`:stä, ei ohjeista.
  - NSLV2C:n jonoaika 6557 min tulee `paivan-luku.py`:stä (ei työkalun vika).
  - Komento on lisättävä katsauksen Komennot-kohtaan.

## 3. Kokeilu 2: NR, Riemukaari kirjaston kivelle

- nr `b52f5d9a9`, haara `nahtavyysrakentaja/riemukaari-kivi`.
- Tulos: PALAUTUS KESKEN, peliin jää vanha pinta.
- Yksi Mac-ajo NRRKAARI1 (jonossa 12 min).
- Mittarit:
  - M1 KYLLÄ: laikut lähes kaikki pohjaa tummempia, vaakalista y145–215
    rakeeton.
  - M2 EI: 30 m ei riitä koko julkisivuun, tarvitaan noin 45–50 m.
  - M3 EI: seinä tummui 1,3–3,3 %, raja 1,2 %.
  - M4 KYLLÄ.
- Riippumaton tarkistussäie päätyi samaan tulokseen.
- Poikkeamat:
  - Testi `OhjelmaKohdeGeometriaTestit.RiemukaarenKivipinta` oli
    TIEDOSTOT-rivin ulkopuolella (omistaja salli).
  - Katse antoi "Talo" eikä "Malli", ja "EI SEINÄÄ 1.8 m", vaikka seinä näkyi.
  - "Palauta ilman kiveä" ei mene portista ilman toista ajoa (kohta c).
  - `varaus.zsh ota` estyi lupatarkistuksessa.
  - `mittari-pn4o5.py` ei toimi `python3 -I`:llä (numpy).
  - Kontekstivahti vaati luovutusta jo 35 %:ssa.

## 4. Vahvuudet

- Koordinointi toimi ilman Postivahtia ja PT-valvontaa.
- Säikeet käyttävät samoja Macin työkaluja kuin nykyiset roolit.
- Malli ja taso voidaan valita säiekohtaisesti.
- Aliagentit käytettävissä.
- Raportointi oli rehellistä (KESKEN raportoitiin KESKEN).
- Omistajalta kysyttiin vain yksi asia.

## 5. Heikkoudet ja avoimet kysymykset

- Jonoa odottanut säie päätti vuoronsa eikä herännyt itse; koordinaattori
  herätti sen. Säikeille tarvitaan sääntö: odota taustalla, älä päätä vuoroa.
- Koordinaattori ei näe Macin kuvia suoraan, vaan tarvitsee tarkistussäikeen.
- Projekti on vain yhdellä tilillä. Tilinvaihdossa siirto tehtävä kehotteella
  ja repoon kirjatulla tilalla.
- Projekti kuluttaa samoja viikkorajoja, ja nopeammin: ohjeluonnoksen lukenut
  säie käytti noin 680k tokenia. Tarkkaa vertailua CHATiin ei tehty.
- $100 projektikrediitin luonne on dokumentoimatta.
- Ristiriidassa projektin ohjeen ja Raamatun välillä kysytään omistajalta.
- Tila, `aloitus.md` ja Raamattu pitää tuoda tähän repoon; nyt `aloitus.md` ja
  tila ovat vain Macin scratchpadissa.

## 6. Siirtoa varten

- CHATin ohjeluonnos:
  `/Users/Shared/Claude/Matkakirja-fable/scratchpad/keskustelukanava/suunnitelmat/20261128-koordinaattorin-ohje.md`
- Muutettavat:
  - Mac-skriptit (`kk-posti`, `palautus.zsh --lue`, `era-merkitse`,
    `katsottavat`) apurisäikeelle.
  - `kk-odota` ja katsaukset 08/14/20/02 ajastetuiksi tehtäviksi.
  - Pysyvät roolisessiot tehtäväkohtaisiksi säikeiksi.
  - KK:n nollaus ja luovutus pois.
  - Luvun 9 uusiminen.
