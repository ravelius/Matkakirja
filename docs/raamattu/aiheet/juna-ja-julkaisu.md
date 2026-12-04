# juna-ja-julkaisu · vastuu JU · tarkistettu 2.12.2026

TAVOITE: Omistaja saa linkistä uusimman toimivan version, testaaja TF:stä kokonaisen; vanha asennus ehjä.

SÄÄNNÖT:
1. Yksi juna; keskeneräinen odottaa. [R-10.2]
2. Junaan heti PALAUTUS OK -riviltä (junaportti); vain ristiriita, varaus tai käännösvirhe pysäyttää. Näkyvä versioon tekijän rivillä; KK merkitsee erän vain iPad-ajosta; merkitsemätön pysäyttää linkin. [P-261125-9] [P-261111-6] [R-10.9] [P-261117-55] [P-261118-9] [P-261125-3] [P-261129-15]
3. KK:n ehto vain kokeille ja kuvina näytettävälle, kirjanpitoon EHTO lähteineen; numero pois linkistä ennen näyttöä. [P-261112-5]
4. Ennen linkkiä: käännös virheetön (testit: 2), laitteen aloitusruudusta ei-tyhjä kuva, sisältö, media palvelimella, selkeä Uutta-rivi. [P-261112-5] [P-261201-3]
5. Linkistä rivi tekijälle, PT:lle; KK:lle, jos sen ehto tai omistajan asia. Omistajalle kerran/versio, vain sisältö. Asennussivu kokonaan läpi. [P-261112-5] [P-261117-110] [P-261129-32]
6. Linkki KK:n sanalla 6, 14, 19, 22 (omistaja siirtää: korjaukset tai punaiset pois ensin); korjauslinkki vain omistajan sanalla. TF ≤ 2/pv ellei omistaja pyydä. [R-10.2] [P-261114-9] [P-261123-69] [P-261128-34] [P-261129-16] [P-261203-1] [P-261130-31] [P-261201-37] [P-261201-39]
7. TF, lukitus, Mac-paketti vain omistajan pyynnöstä, ei linkistä. [R-10.2] [P-261111-5] [P-261118-43] [P-261204-24] [P-261204-25] [P-261204-28]
8. Osittaista julkaisua ei ehdoteta; viivästävä osa kärkeen. "Heti" ohittaa ehdot, ilman testejä ajot; ehdollinen käsky ehdon toteuduttua; suoraan peliin = ilman kuvia, linkki omalla käskyllä. Pyydetyt korjaukset NYT-kuvissa: KK kertoo heti; korjattavaksi merkitty Kesken-rivinä. [P-261024-1] [P-261117-109] [P-261118-5] [P-261118-33] [P-261118-41] [P-261118-42] [P-261119-29] [P-261119-30] [P-261119-35]
9. Versio haetusta päähaarasta, nostaa juna. [R-10.1]
10. Web-repon sisältö-, raportti-, ohje-PR:t PT vihreinä. [R-10.12] [P-261109-1]
11. Palaute-erä junaan pääosan todennuttua; PT loput. [R-10.9]
12. TF-vienti: lokirivi päähaaraan, paketti, TF; editori kiinni, yksitellen. [R-10.14] [R-10.6]
13. Muutosloki junan mukana; siitä TF:n Mitä testata. [R-10.8]
14. TF sisäisillä: PT, KK; hyväksytty build samana versiona beta-arvioon, ryhmille. [R-10.2] [R-10.8]
15. Osoittimet yhteisiä versioille: vanhalle osaamaton data uuteen osoittimeen; vastaus vain lisäten. [R-9.8]
16. Sisällön osoitin vaihtuu päähaaraan yhdistäessä; mallipakettien osoittimen JU PT:n kuittauksella. [R-10.14]
17. Juna nykyisen ajon jälkeen kuva-ajojen ohi, yli 10 min osiin. Päättömät testit rinnan; erän hyväksytyt yhteen versioon, punainen erikseen. [P-261114-4]

EI VIKA:
- Vanhempaa ei voi asentaa.

TEKOTAPA:
- Junarivit tools/asemataulu/juna.py; jono julkaisija-tyokalut/linkki-224-uutta/.
- Uutta: jako-paketoi.zsh; vanhan esto: minSovellus.
- Loki: tools/vienti/muutosloki-natiivi.json; vienti vie-sisalto.yml.
- Uusin julkaistava ylimpänä (tyo-osio-testi). [P-261202-17]
