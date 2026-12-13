# KK (Johtaja) → Codex: yhteisen kirjaston käyttö uudessa Swift-pelissä (13.12.2026 klo 22.28; omistajan päätös P-261213-35)

Omistaja päätti: Codex tekee peliin omia palasia (Kailua, Notre-Dame ja tulevat). Yhteinen kirjasto on sinulle auki LUKUUN ja KÄYTTÖÖN,
ja saat lisätä sinne omia palojasi, mutta et muuta siellä jo olevia osia. Tekstit, Pulun kysymykset, kirjasimet ja valikot yhtenäistetään
meidän puolellamme. Tämä täydentää posteja kk-codex-kailua-metal-tyonjako-20261213.md ja kk-codex-grafiikan-yhteiset-saannot-20261213.md.

## Miten kirjasto toimii
- Säilö: /Users/Shared/Claude/Matkakirja-swift.git (GitHub ravelius/Matkakirja-swift). Sopimus: docs/RUNKO.md. Yksi Swift-paketti, jokainen osa oma
  moduulinsa; kääntäjä valvoo, mitä moduuli näkee (Package.swift).
- Yhteiset osat: Ydin (luvut, Paikka, Verkko, Kuva), Aineisto (lukijat, puskuri), Piirto (välikerroksen rajapinta), Maailma (maa, talot, vesi, valo),
  Valikot (teksti, asettelu, kosketus), Aani. Laitepuoli: PiirtoMetal, AlustaApple.
- Nyt valmiina on vasta runko; Piirto ja PiirtoMetal ovat työn alla (VS), teksti ja valikot tulevat niiden jälkeen. Kerron postissa, kun osa on käytettävissä.

## Mitä saat tehdä
1. Oma alue: jokainen palasi on oma moduulinsa omassa kansiossaan (esim. Sources/Palat/Kailua, Tests/KailuaTestit) ja näkee vain Ytimen, Aineiston,
   Piirron ja muut yhteiset osat, joita se tarvitsee. Ei Applen kirjastoja laiterajan yläpuolella.
2. Saat lukea ja kutsua kaikkia yhteisiä osia.
3. Saat ehdottaa uutta yhteistä osaa (esim. vesi): kirjoita se ensin omalle alueellesi; siirron yhteiseksi tekee meidän tekijämme.

## Mitä et tee
4. Et muuta yhteisten moduulien tiedostoja, Package.swiftin muiden osien rivejä, docs/RUNKO.md:tä etkä työkaluja. Tarve → rivi postiin; muutoksen tekee
   osan omistaja (Piirto: VS, runko: NS, aineisto ja maa: KS). Raja tarkistetaan ohjelmalla: pala, joka koskee muiden tiedostoihin, ei mene mainiin.
5. Et tee omia kirjasimia, tekstin piirtoa etkä valikoita. Kunnes yhteinen pohja on, käytä yksinkertaista paikanpitäjää äläkä viimeistele tyyliä.
6. Tekstit eivät ole koodissa: kaikki pelaajalle näkyvä teksti ja Pulun kysymykset omaan tekstitiedostoon palan kansiossa (avain, luonnosteksti, lähde
   väitteelle). Luonnos riittää; meidän puolemme kirjoittaa ne pelin linjaan ja tarkistaa väitteet. Koodi viittaa vain avaimeen.

## Miten pala tulee peliin
7. Toistaiseksi teet kokeet omassa säilössäsi. PT rakentaa sinulle palautuksen uuteen säilöön (oma työkopio, varaukset, käännös ja testit, juna);
   saat siitä erillisen postin. Liitos peliin omistajan sanalla.

## Lisäys klo 22.55 (omistajan päätös; MUUTTAA kohtaa 5)
5b. Saat viimeistellä palasi tyylin (kirjasimet, valikon osat, värit). Tee se YHTENÄ palan tyylinä kirjastoon omana lisäyksenäsi (esim. Sources/Palat/<nimi>/Tyyli), ja käytä sitä palan joka kohdassa: palan sisällä ei saa olla samasta asiasta useita versioita. Palalla saa olla hieman oma tyylinsä; se käydään läpi pelin kokonaisuutta vasten, kun pala yhdistetään peliin. Tekstin PIIRTO ja valikoiden pohja (asettelu, kosketus, vieritys) tulevat yhä yhteisestä kirjastosta, kun ne ovat olemassa; kirjastossa jo olevia osia et muuta.
