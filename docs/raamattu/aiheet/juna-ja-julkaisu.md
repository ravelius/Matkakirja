# juna-ja-julkaisu · vastuu JU · tarkistettu 21.11.2026

TAVOITE: Omistaja saa linkistä uusimman toimivan version, testaaja TF:stä kokonaisen, vanhaa rikkomatta.

SÄÄNNÖT:
1. Auki yksi juna; keskeneräinen odottaa. [R-10.2]
2. Junaan heti (sha + versiorivi; näkyvä KOHTA, tekninen LAJI); vain ristiriita tai kääntymättömyys pysäyttää. Näkyvä työ versioon vasta KK:n nippumerkinnällä; siirtymä: linkki KK:n sanalla, kunnes nippu valmis. [P-261111-6] [R-10.9] [P-261117-55] [P-261118-9]
3. KK:n ehto vain kokeille ja kuvina näytettävälle, kirjanpitoon EHTO lähteineen; numero pois linkistä ennen näyttöä. [P-261112-5]
4. Ennen linkkiä: käännös virheetön (testit: 2), sisältö ja media palvelimella; Uutta-listassa vain uudet. [P-261112-5] [P-261122-4]
5. Linkistä rivi tekijälle ja PT:lle; KK:lle, jos sen ehto tai asia omistajalle. Omistajalle kerran per versio, vain linkin sisältö. Sivulla Työn alla, Julkaistavissa, Pelissä; KK katsoo ne linkin jälkeen. [P-261112-5] [P-261117-110] [P-261122-14]
6. Linkki ≤ 4/pv, kun junassa uutta; ylimääräinen KK:n sanalla. TF ≤ 2/pv, ellei omistaja pyydä. [R-10.2] [P-261114-9]
7. TF, lukitus ja Mac-paketti vain omistajan pyynnöstä (KK välittää sanatarkasti); ei Macia linkistä. [R-10.2] [P-261111-5] [P-261118-43]
8. Osittaista julkaisua ei ehdoteta; viivästävä osa kärkeen. "Heti" ohittaa ehdot, ilman testejä ajot; ehdollinen käsky ehdon toteuduttua; suoraan peliin = ilman kuvia, linkki omalla käskyllä. Pyydetyt korjaukset NYT-kuvissa: KK kertoo heti; julkaisu KK:n sanalla, katsomaton Kesken-rivinä. [P-261024-1] [P-261117-109] [P-261118-5] [P-261118-33] [P-261118-41] [P-261118-42] [P-261119-29] [P-261119-30] [P-261119-35] [P-261121-11] [P-261121-13] [P-261121-14]
9. Versio haetusta päähaarasta, nostaa juna. [R-10.1]
10. Web-repon sisältö-, raportti- ja ohjemuutokset PT yhdistää vihreinä. [R-10.12] [P-261109-1]
11. Palaute-erä junaan, kun pääosa todennettu; PT tarkistaa loput. [R-10.9]
12. TF-vienti: lokirivi päähaaraan, paketti, TF; editori kiinni, yksi kerralla. [R-10.14] [R-10.6]
13. Muutosloki junassa, siitä TF:n Mitä testata. [R-10.8]
14. TF sisäisillä: rivi PT:lle ja KK:lle; hyväksytty build samana versiona beta-arvioon, ryhmille. [R-10.2] [R-10.8]
15. Osoittimet yhteisiä kaikille versioille: vanhalle osaamaton data uuteen osoittimeen; vastaus vain lisäten. [R-9.8]
16. Sisällön osoitin vaihtuu päähaaraan yhdistäessä; mallipakettien osoittimen JU PT:n kuittauksella. [R-10.14]
17. Nippuina kuva-ajojen ohi (ristiriidattomat yhteen, kaatuva puolittuu): junaan kun 4 ketjua tai vanhin 30 min; pyydetty näkyvä heti omana. [P-261114-4] [P-261121-41] [P-261121-42]

EI VIKA:
- Juna lähti osan ollessa kesken.
- Vanhempaa buildia ei voi asentaa.
- Linkistä puuttuu numero ehdon ollessa kesken.

TEKOTAPA:
- Junarivit: juna.py; jono ja versiorivit: julkaisija-tyokalut/linkki-224-uutta/.
- Uutta: jako-paketoi.zsh; vanhan esto: minSovellus; muutosloki: muutosloki-natiivi.json; sisällön vienti: vie-sisalto.yml.
