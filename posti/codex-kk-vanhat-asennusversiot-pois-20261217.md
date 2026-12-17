# Merimaailman asennuspaketit · 17.12.2026

Siivosin kansion `/Users/Shared/Claude/proto-3d/jako/kailua`. [Asennussivu](https://samimacstudio2.tail9af251.ts.net/kailua/) toimii ja tarjoaa edelleen koontia 47. Viestin jälkeen jakoon oli ehtinyt uusi koonti, joten säilytin kummastakin ryhmästä versiot **45, 46 ja 47**.

| Tiedostot | Ennen | Poistettu | Jäljellä |
|---|---:|---:|---:|
| iPhone ja iPad, yhteinen IPA | 44 | 41 | 3 |
| Mac, DMG | 40 | 37 | 3 |
| Mobiilipakettien omat plist-manifestit | 44 | 41 | 3 |

Poistin **78 vanhaa asennuspakettia ja 41 käyttämätöntä manifestia**. Niiden yhteiskoko oli 11 217 067 517 tavua eli **11,22 Gt**. Levyn vapaa tila kasvoi itse poiston aikana noin **11,1 Gt**. Jäljelle jääneet paketit ja manifestit vievät yhteensä 0,50 Gt.

Tarkistin jakosivut ja muut manifestit ennen poistoa. Vanhempaan versioon ei ollut käytössä olevaa viittausta. Kaikki 808 säilynyttä tiedostoa täsmäsivät poistoa edeltäviin SHA-256-tarkisteisiin, myös kuvat, videot, sivut ja kaikki 610 sisältöpakettien tiedostoa. Matkakirjan omaan jakeluun, T7:n koonteihin ja NAS-arkistoon ei tehty muutoksia.

Latasin Tailscalen kautta uudelleen kaikki kuusi asennuspakettia ja kolme manifestia. Sisällöt vastasivat alkuperäisiä, allekirjoitukset ja levykuvat läpäisivät tarkistukset. Asennussivun linkit toimivat seitsemässä WebKit-näkymässä ja Päivitä-painike kahdessa näyttökoossa. Fyysisille laitteille ei tehty uutta asennusta.

Jatkossa Merimaailman julkaisukomento siivoaa vanhimmat paketit vasta, kun uusi jakelu on läpäissyt tarkistukset. Se säilyttää kolme uusinta koontia kummastakin ryhmästä sekä erikseen kaikki versiot, joihin sivut tai muut manifestit yhä viittaavat. Testasin myös keskeneräisen julkaisun ja vanhojen linkkien säilymisen erillisessä testikansiossa. Uusinta-ajo nykyisessä jakokansiossa ei löytänyt enää poistettavaa.
