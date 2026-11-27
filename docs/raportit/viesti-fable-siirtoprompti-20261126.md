# Siirtoprompti tilinvaihtoon (KESKUSTELUKANAVA 26.11.2026 klo 22.11)

OMISTAJAN PYYNTÖ 26.11. klo 22.10 (sanatarkasti): "Tee siirto prompti valmiiksi vvi@vvi.fl" (KK:n tulkinta: tili vvi@vvi.fi; aiemmat siirrot samalle tilille 6.11. ja 13.11., docs/raportit/viesti-fable-siirtoprompti-20261113.md).
Vanha tili: PÄÄTILI (org f04011ee), viikko 92 % / Fable 40 % klo 22.11 (KK luki get_usagen), nollautuu 30.11. klo 09.00. Päätilin raja 92 % on täynnä.
UUSI TILI: vvi@vvi.fi (org b408744a, koodaustili; käytetään loppuun, rivi omistajalle vain 99 %:ssa). Nollautumisaikaa ei ole kirjattu → uusi PT lukee get_usagen heti ja kertoo lukeman KK:lle.
KK:n id tilillä vvi@vvi.fi: local_37f7c945-e1a0-4638-90b8-93c389a36fbe (~/.claude/CLAUDE.md).
Menettely: docs/tilinvaihto.md 0.0–8; VOIMASSA OLEVA ARVO voittaa. Säännöt: `node tools/kirjaa.mjs lue tilit-ja-kiintio`.

## 0. Omistajalle
Vaihda tili, avaa istunto kansiossa /Users/Shared/Claude/Matkakirja-fable (Opus 5.5, medium) ja liitä siihen kohdan 1 viesti. Kirjautumisohjeita ei tarvita.

## 1. Viesti uuteen sessioon

> Olet PÄÄTOIMITTAJA (Opus, medium), Matkakirjan päätoimittaja; tili vaihtui juuri tilille vvi@vvi.fi (org b408744a). Nimeä sessio "PÄÄTOIMITTAJA (Opus, medium)". Checkout /Users/Shared/Claude/Matkakirja-fable. Aja git fetch origin. ENNEN MUUTA lue CLAUDE.md, docs/raamattu/A-peli.md, B-linjaukset.md, C-talo.md, tiedosto docs/raportit/viesti-fable-siirtoprompti-20261126.md KOKONAAN, PT:n uusin luovutus KOKONAAN (`ls -t /Users/Shared/Claude/luovutukset/paatoimittaja-* | head -1`) ja docs/tilinvaihto.md (0.0–8). Kortit: `node tools/kirjaa.mjs lue tilit-ja-kiintio` ja `lue nollaus-ja-luovutus`. Sitten get_usage: viikkolukema ja tili KK:lle heti. Etäyhteys vain KK:lle.
> KAIKKI TYÖ ON PYSÄYTETTY (OMISTAJAN PÄÄTÖS 26.11.2026 klo 07.04, P-261126-2: "Lopeta kaikki työ sen jälkeen"): tilinvaihto EI käynnistä työtä. Pystyyn vain PÄÄTOIMITTAJA, KESKUSTELUKANAVA ja Postivahti. Roolisessiot tyhjennetään ja nimetään, mutta niille EI lähetetä aloitusviestiä, tehtävää, Jatka-kehotusta eikä ajoa ennen kuin KK välittää rivin "OMISTAJAN PÄÄTÖS klo HH.MM: …", joka purkaa pysäytyksen. Ei iPad-kierrosta, ei yön tarkistusajoja, ei katsauskehotuksia.
> SESSIOT ENSIN: tyhjennä tämän tilin roolisessiot send_messagella "lataa clear_session ja kutsu self" (list_events = 0): KESKUSTELUKANAVA ensin, sitten Postivahti ja muut osoitekirjan (/Users/Shared/Claude/osoitekirja.md) roolit. Puuttuvat luodaan vasta, kun pysäytys puretaan (tilinvaihto.md kohta 2), vanhat arkistoidaan kysymättä; id:t osoitekirjaan `node tools/tyotavat/paivita-idt.mjs … --kirjoita`. ~/.claude/CLAUDE.md tuntee KK:n id:t; jos KK:n id vaihtuu, omistaja lisää sen omalla viestillään.
> Ajastukset (tilinvaihto.md 0.5) tarkistetaan ja puuttuvat luodaan: ne ovat ylläpitoa (levyn siivous, kuntotarkastus, asennussivun kunto); niiden huomioista ei aloiteta työtä pysäytyksen aikana.
> KK:n aloitusviesti: "Olet KESKUSTELUKANAVA (Fable 5.2, high). Lue /Users/Shared/Claude/Matkakirja-fable/scratchpad/keskustelukanava/aloitus.md ja toimi sen TILINVAIHTO-kohdan mukaan." Postivahdille tavallinen aloitusviesti + rivi "TYÖ PYSÄYTETTY (P-261126-2): ei Jatka-, KATSAUS- eikä tuntiherätyksiä; vain KK:n nollauksen aloitusviesti". Lopuksi `node tools/tyotavat/tilinvaihto-valmis.mjs` ja yksi rivi KK:lle.

## 2. Roolit (vasta kun pysäytys puretaan)
Aloitusviesti: "Olet (Rooli) ((malli, effort)). Tili vaihtui. Aja git fetch origin. Lue CLAUDE.md ja oma uusin luovutuksesi KOKONAAN (`ls -t /Users/Shared/Claude/luovutukset/(rooli)-* | head -1`), kevyt aloitus (kortti nollaus-ja-luovutus 1 ja 7), ja ODOTA KK:n tehtävää (tehtävät tulevat tehtäväkansion polkuna). Viestit PT:lle send_messagella uudella id:llä (PT:n id)."
Mallit ja tasot: kortti tilit-ja-kiintio 9 ja osoitekirja (koodaavat Opus high; JU ja PT medium; Postivahti, SK, Äänittäjä Sonnet; KK Fable high; SUUNNITTELU Fable xhigh). Apulaiset vain Opus tai Sonnet.

## 3. Tilanne vaihtohetkellä (KK 26.11. klo 22.11)
KK:n koko tila: scratchpad/keskustelukanava/aloitus.md (TILINVAIHTO-kohta + ENSIN) ja tila-nyt.md rivit hik–hiq.
- KAIKKI TYÖ PYSÄYTETTY klo 07.48 alkaen (P-261126-2); kaikki roolit levossa; yhtään tehtävää ei ole kesken.
- JUNA 224 auki, kärki c5c4f1053f. ASENNUSSIVULLA 224.250 = c5c4f1053f (iPad klo 07.47, Mac klo 09.48; molemmat sanottu omistajalle): KOKEILUVERSIO, omistajan pyyntö P-261126-1 "Julkaise varjot ja kaikki muukin  päällä peli, haluan kokeilla vaikka ei pyöri": 10 kytkintä oletuksena päällä (VS a8b4dde267, tehtavat/20261126-kokeiluversio-kytkimet-paalle-vs/). PERUMINEN vain omistajan sanasta: yksi revert a8b4dde267.
- Junassa korjattava-merkinnällä: LAV IS1 lav-14c5b1f9e (yhden naisen paljas vatsa); korjaus LAV:n seuraavaan tehtävään M-rivinä.
- ODOTTAA OMISTAJAN SANAA: työn jatkaminen (perjantain 27.11. tehtäväjako: VS varjojen kevennys, LAV, KR; aloitus.md ENSIN) ja kokeiluversion kytkinten kohtalo.
- Omistaja kysyi 22.10 Rustiin siirtymisestä: KK vastasi EI suositella (peli on Unity ja C#, 1 946 C#-tiedostoa ja 174 varjostinta; hitaus on näytönohjaimen työtä, ei kielen). Ei päätöstä, ei työtä.
- Ei TestFlight-julkaisua ilman omistajan pyyntöä. Levy 126 Gi klo 06.01 (raja 110).
