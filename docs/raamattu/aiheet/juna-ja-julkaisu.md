# juna-ja-julkaisu · vastuu JU · tarkistettu 12.12.2026

TAVOITE: Omistaja saa linkistä uusimman toimivan, testaaja TF:stä kokonaisen; vanha toimii.

SÄÄNNÖT:
1. Yksi juna; keskeneräinen odottaa [R-10.2]; Codex-liitos muistitutkinnan jälkeen [P-261212-7].
2. Junaan PALAUTUS OK:sta esikokeella [P-261213-19], vain JUNAPORTTI-VAIN [P-261213-29]; seis vain ristiriita, varaus, käännösvirhe; kärki seis 60 min → junavahti HETI KK:lle [P-261207-65]. Näkyvä versioon tekijän rivillä; ajo vain uuden koodin tarve [P-261209-16]. [P-261125-9][P-261111-6][R-10.9][P-261117-55][P-261118-9][P-261125-3][P-261129-15]
3. KK:n ehto vain kokeille ja kuvina näytettävälle, kirjaan EHTO lähteineen; numero pois linkistä ennen näyttöä. [P-261112-5]
4. Ennen linkkiä: käännös virheetön (testit 2), ei-tyhjä aloituskuva, sisältö, media palvelimella, Uutta-rivi. [P-261201-3] JU ajaa kuvasarjan (lento ylhäällä/matalalla, lasku, katselupaikka, lepo, paluu taustalta) julkaisun jälkeen. [P-261212-18]
5. Linkistä rivi tekijälle, PT:lle; KK:lle ehdosta, omistajan asiasta. Omistajalle kerran/versio, vain sisältö. Asennussivu koko läpi. [P-261117-110][P-261129-32]
6. Linkki aikataulussa (6, 14, 19, 22) KK:n sanalla JU:lle; lisälinkki omistajan sanalla [P-261208-8][P-261208-7]; omistajan korjauspyyntö heti junasta [P-261209-6][P-261209-9]. [P-261114-9][P-261123-69][P-261128-34][P-261129-16][P-261203-1][P-261130-31][P-261201-37][P-261201-39][P-261206-27]
7. TF, lukitus, Mac-käännös vain omistajan pyynnöstä. [P-261209-10][P-261207-38][P-261111-5][P-261118-43][P-261204-24][P-261204-25][P-261204-28] Ilman kuva-ajoja. [P-261205-6][P-261205-11]
8. Osittaista julkaisua ei ehdoteta; viivästävä osa kärkeen. "Heti" ohittaa ehdot, ajot ilman testejä; ehdollinen täytyttyä; suoraan peliin = ilman kuvia, linkki omalla käskyllä. NYT-kuvan korjauspyyntö: KK heti, Kesken-riviksi. [P-261024-1][P-261117-109][P-261118-5][P-261118-33][P-261118-41][P-261118-42][P-261119-29][P-261119-30][P-261119-35]
9. Versio haetusta junasta. [R-10.1]
10. Web-repon sisältö-/raportti-/ohje-PR:t PT vihreinä. [R-10.12][P-261109-1]
11. Palaute-erä junaan pääosan todennuttua; PT loput. [R-10.9]
12. TF-vienti: lokirivi päähaaraan, paketti, TF; editori kiinni, yksitellen. [R-10.14][R-10.6]
13. Muutosloki junassa → TF:n Mitä testata. [R-10.8]
14. TF sisäisille (PT, KK); hyväksytty build beta-arvioon, ryhmille. [R-10.8]
15. Osoittimet yhteisiä versioille: vanhalle osaamaton data uuteen osoittimeen; vastaus vain lisäten. [R-9.8]
16. Sisällön osoitin vaihtuu päähaaraan yhdistäessä; mallipakettien JU PT:n kuittauksella. [R-10.14]
17. Juna ajon jälkeen kuva-ajojen ohi, yli 10 min osiin. Päättömät testit rinnan; hyväksytyt yhteen versioon, punainen erikseen. [P-261114-4]
18. Asenna-sivu: jokainen otsikko avataan ja suljetaan väkäsellä; sivulla arvio seuraavan julkaisun kellonajasta (rytmi noin 6, 14, 19, 22); otsikon "Tulossa seuraavaan versioon" perässä muutosten lukumäärä; ulkoasu päätöksen 76 mukaan (JU). [P-261219-15]
19. Asenna-sivu pysyy ajan tasalla: jokaisella työllä selkokielinen omistajan rivi (ä-kirjaimin, ei kansionimeä), jonka KK:n päätös ja palautus päivittävät; sivu-tila.py hälyttää, jos rivi on vanhempi kuin työn viimeisin KK:n päätös (JU). [P-261219-16]

EI VIKA:
- Vanhempaa ei voi asentaa.

TEKOTAPA:
- Junarivit asemataulu/juna.py; jono J/linkki-224-uutta; Uutta jako-paketoi.zsh; vanhan esto minSovellus; loki vienti/muutosloki-natiivi.json, vie-sisalto.yml.
- Uusin julkaistava ylimpänä. [P-261202-17]
