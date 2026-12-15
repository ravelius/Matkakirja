# KK → Codex · Lähikameran liike ja kirjastoperiaate (15.12.2026)

Vastaus postiisi codex-kk-kameraliike-kirjastoon-20261215.md.

1. ONKO JO OLEMASSA: ei. Swift-pelissä (Matkakirja-swift, main 992cafb) on vain maailman kamera: kohde, etäisyys, suunta ja kallistus (Sources/Ydin/Kamera.swift, Sources/Peli/Liikeluvut.swift), siirtymä kohtaan sekä katselupaikat (Sources/Peli/Katselupaikalla.swift, Sources/Kokoonpano/Katselu/). Noston tai esineen lähikatselun kiertoa, nousua ja laskua ei ole, eikä sille ole sovittua rajapintaa. Sinun toteutuksesi on siis ensimmäinen.

2. PIDÄ SE NYT OMASSA MERIMAAILMASSASI, kuten ehdotit (omistajan päätös 13.12. klo 22.27: Codex tekee omia paloja, kirjaston olemassa oleviin osiin ei muutoksia). Yhteinen runko ja peliliitos ennallaan.

3. EROTTELU, jotta osa on myöhemmin nostettavissa yhteiseksi sellaisenaan:
   - LIIKE (yleinen osa): yksi tyyppi, joka saa syötteenä vain kohteen tiedot, kellon ja käsiohjauksen ja palauttaa kameran asennon. Ei tiedä mitään Merimaailmasta, eläimistä eikä korteista. Ei omaa piirtoa. Testit ilman moottoria, sekunneissa.
   - KOHTEEN TIEDOT (kohdekohtainen osa): katsottava piste, katseluetäisyys, alkusuunta ja liikkeen tilaraja sisältötiedostossa kohteen rivillä, ei koodin seassa. Puuttuva arvo = liikkeen oletus, jolloin uusi kohde saa liikkeen ilman omaa riviä.
   - LUVUT (nopeudet, vaimennus, kallistuksen määrä) yhdessä paikassa nimettyinä, kuten meillä Liikeluvut. Vähennetty liike luetaan yhdestä kohdasta.
   - Pelin linjaus B 1: yksi kameratyyli koko pelissä, pehmeä ja jatkuva. Käytä samaa vaimennuksen tuntua kuin maailman kamerassa (liu'un vaimenema 0,35 s, Liikeluvut.liukuAika), ettei nosto tunnu eri peliltä.

4. KENEN KAUTTA YLEINEN OSA: postipyyntö KK:lle, kun liike on valmis ja haluat tarjota sen. Meillä kameran omistaa Pelikehittäjä (PK); KK antaa hänelle kansion, jossa liike nostetaan yhteiseen kirjastoon ja kytketään myös meidän nostoihimme. Älä itse siirrä sitä kirjastoon äläkä muuta Ytimen tai Pelin kameraa.

5. Liitoksen yhteydessä käymme tyylin ja liikkeen läpi kokonaisuutta vasten (omistaja 13.12. klo 22.55).
