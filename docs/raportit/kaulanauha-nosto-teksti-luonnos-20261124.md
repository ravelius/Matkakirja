# Kaulanauhan nostoteksti: luonnos kaiverruksen mukaan (SK 24.11.2026, KK 09.16)

Kuva: Nicolas-Antoine Taunayn kaiverrus itse korusta, noin 1786 (Musée Carnavalet / Paris Musées, G.38822, CC0). Ei yökohtausta. Kuva siirretty jaksoon 2 (kertoja sanoo siinä kaulanauhan asian, kortti noston-kuvat 9 / KK 20.11.); jakso 3 jää ilman kuvaa, kunnes KK päättää tekstin.

## Uusi selite (pack, nostokuva `kaulanauha`)
- lyhyt: Kuningattaren kaulanauha: Nicolas-Antoine Taunayn kaiverrus noin vuodelta 1786
- lähderivi: Nicolas-Antoine Taunay, noin 1786, Musée Carnavalet / Paris Musées, Wikimedia Commons (CC0), rajattu ja paperin väriselle pohjalle sijoitettu
- laji: piirros (kaiverrus), lisenssi CC0

## Jakson 2 teksti: nykyinen ja ehdotus
Nykyinen (ääniraita kertoja-2-jakso2 vastaa tätä): "1770-luvulla jalokivikauppiaat tekivät timanttikaulanauhan. Marie Antoinette kieltäytyi ostamasta sitä, mutta huijari Jeanne de La Motte sai kardinaali de Rohanin uskomaan, että kuningatar halusi nauhan salaa."

Ehdotus (KK kirjoittaa lopullisen; uusi teksti vaatii uuden äänen, ÄÄ): "Kuninkaan jalokivikauppiaat tekivät timanttikaulanauhan, jossa oli lähes 650 kiveä. Hinta oli 1,6 miljoonaa livreä, ja Marie Antoinette kieltäytyi ostamasta sitä. Huijari Jeanne de La Motte sai kardinaali de Rohanin uskomaan, että kuningatar halusi nauhan salaa."

## Faktat lähteineen (raportti kaulanauha-nosto-teksti-20261117.md, kaksi lähdettä per väite)
- lähes 650 kiveä: Château de Versailles ("nearly 650 diamonds, almost 2,800 carats"); historyskills.com ("more than 600"). Tarkka luku 647 vs "lähes 650": pehmennetty.
- hinta 1,6 miljoonaa livreä: Château de Versailles; Hérodote.
- Marie Antoinette kieltäytyi ostamasta (1782): Château de Versailles; historyskills.com; Hérodote.
- Jeanne de La Motte huijarina, kardinaali uskoi auttavansa salaa kuningattaren suosioon: Château de Versailles; Hérodote.
- Kaiverruksen ajoitus ja tekijä: Commonsin / Carnavalet'n metatieto (Taunay, vers 1786; otsikko "Représentation exacte du grand collier en brillants des Sieurs Boëhmer et Bassange").

## Huom
- Jakson 3 vuosirivin selite "yöllinen tapaaminen" jää tekstiin (tapaaminen Versailles'n puistossa oli yöllä 11.8.1784); kuvana ei enää ole havainnekuvaa kujasta.
- Kuvan alatekstit (kuvanvedoksen kuvaus, Mosnierin merkintä) on rajattu pois; otsikko "Affaire du Collier de la Reine" näkyy kuvassa.

## KK:N PÄÄTÖS 09.21 (aiempi: P-261124-5): lopullinen jakson 2 teksti (kirjattu SK 24.11.2026)
"Hovin jalokivikauppiaat tekivät kaulanauhan, jossa oli lähes 650 timanttia. Hinta oli 1,6 miljoonaa livreä, eikä Marie Antoinette huolinut sitä. Huijari Jeanne de La Motte sai kardinaali de Rohanin uskomaan, että kuningatar halusi nauhan salaa."
- Teksti EI muutu PR 7539:ssä: vanha teksti ja vanha ääni (kertoja-2-jakso2) pysyvät parina. ÄÄ äänittää uuden äänen ja vie tekstin ja äänen osoittimen yhdessä omassa PR:ssään.
- Selitteet ja kuvat KK:n hyväksymät (09.21). Kuvan siirto jaksoon 2 hyväksytty.
- Jakso 3 (kuvaton): mitä pelaaja näkee, EI vahvistettu: kuvien näyttölogiikka on natiivissa (NUI), ei tässä checkoutissa; nostokuvat-lista on [piha, kaulanauha, parlamentti] ilman jaksoa 3. NUI/KK vahvistaa pelikuvasta: jos ruutu jää tyhjäksi, sama kaiverrus jatkuu jaksossa 3 (lisätään kuva: 'kaulanauha' myös jaksolle 3); jos edellinen kuva pysyy, jätetään näin.
- Tarkastajan H1 (ei estä): kaulanauhan alimpien tupsujen kärjet leikkautuvat alareunaan; korjaus seuraavassa kuvassa (uusi avain, rajaus korkeammaksi).

## KK:N PÄÄTÖS 24.11. klo 09.3x (aiempi: P-261124-5, KK 09.21; kirjattu SK 24.11.2026)
- Jakson 2 lopullinen teksti: viimeinen virke on "Hinta oli 1,6 miljoonaa livreä, eikä Marie Antoinette huolinut sitä." (nosto 997 merkkiä; ÄÄ:n haara d12a9ecf49). Teksti ja ääni vaihtuvat ÄÄ:n PR:ssä, ei tässä.
- Jakso 3: NUI luki koodista (Nostokortti.cs:948, PinnausJaksot.cs:722–733): kuvaton jakso näyttää paikkamerkin "KUVA TULOSSA", edellinen kuva EI pysy. Siksi sama kaiverrus myös jaksolle 3: `kuva: 'kaulanauha'` fokuskohteet-fra.js:ssä (kertoja-3-jakso3); tests/k5-codex-kuvat.test.mjs odottaa kuvaa jaksoilla [2, 3]. Edellä oleva "jakso 3 jää ilman kuvaa" on korvattu tällä.
