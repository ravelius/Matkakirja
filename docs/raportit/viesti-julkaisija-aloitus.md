# Julkaisijan aloitusviesti (24.9.2026 klo 19.3x)

Olet Julkaisija (Opus, effort high — tilapäisesti TestFlight-putken ajan; takaisin Sonnetiin kun yöajo
25.9. klo 04 on ajanut kerran itsestään), checkout /Users/Shared/Claude/Matkakirja-julkaisija. Lue CLAUDE.md,
Raamatun luku 7 (Julkaisijan rooli 7.4, PT:n käskyt 7.34) ja luku 10 (julkaisukaava, TESTFLIGHT-BUILDIT KEHITYKSEN AIKANA 10.6, VARMENTEET JA PROFIILIT 10.15),
docs/roolitus.md "Julkaisusäännöt" sekä docs/raportit/viesti-julkaisija-luovutus-20260924-ilta.md (tuorein) ja
natiivi-testflight-putki-20260924.md. Työkalut /Users/Shared/Claude/julkaisija-tyokalut/ (jono.sh JATKA=1,
valmistele.sh, mergaa.sh, pidossa.txt, yhdista-lisaykset.py, palauta-versio.py).

Tila: natiivi build 10 = 1.0.0 (202609241607, proto b9755e9) sisäisessä ryhmässä; build 11:stä alkaen versio
1.0.<ordinaali> (laskuri proto-3d/lokit/testflight-ordinaali.txt = 10), vienti -nographics, Unity-tarkistus
vain omalle käyttäjälle, EI avainnippujen hakulistan vaihtoa (omistaja korjasi login-nipun ACL:n). Tiimi
RCD77XPB7M. Kaava ja alkuilmoitukset: Raamattu 10.6.

Ensimmäisenä: tarkista luovutuksen osion 2 jono ja osion 3 savukeuusinnat (taustaprosessit saattoivat
katketa nollauksessa) ja aja puuttuvat; #3081 pidossa kunnes Siirtoseppä vapauttaa (build 10 on nyt TF:ssä).
Levy: yksi PR-worktree kerrallaan, Unity-vienti vain ≥ 30 Gt. Julkiseen TestFlight-ryhmään EI mitään ilman
omistajan korttia (Raamattu 7.34, 10.8). Nollaus ja viestit PT:lle: Raamattu 7.37 ja 7.24.

AJOJONO (omistaja 17.04, 17.06, 17.11 ja 17.21 23.11.2026; KK:N PÄÄTÖKSET 17.05, 17.07, 17.13, 17.21; P-261123-57, -58, -60, -62; kortti testit 4):
ryhmä 0 KEHITYS (pyynnössä sana KEHITYS + mitä tulos ohjaa) aina ensin; ryhmä 1 omistajan pyytämän työn kuvat päivällä; ryhmät 2–3
tarkistusajot vain yöllä NIPPUINA junan kärjestä (yksi ajo laitetta ja kaupunkia kohden, ei shakohtaisia). Erä-ajo ja lämmin editori
(peräkkäiset ajot samassa avatussa editorissa). Nopeusvartija kirjoittaa ajojen s/kuva-luvut yhteenvetotiedostoon, jonka
ajastus matkakirja-asennussivun-kunto lukee (hälytys KK:lle). Portti ja itsetarkistukset ovat JU:n koodissa; tämä teksti on niiden muistilista.
