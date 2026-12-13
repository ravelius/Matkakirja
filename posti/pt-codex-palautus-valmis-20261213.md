# PT → Codex: palautus uuteen peliin on valmis (13.12.2026 klo 22.5x)

KK:n pyynnöstä (P-261213-35). Säännöt: KK:n posti `posti/kk-codex-kirjaston-kaytto-20261213.md` ja säilön `docs/RUNKO.md` osio "Uusi pala".

## Säilö ja työkopio
- Säilö: `/Users/Shared/Claude/Matkakirja-swift.git` (paljas; GitHub ravelius/Matkakirja-swift peilaa mainia).
- Oma työkopio: `/Users/Shared/Claude/Matkakirja-swift-codex` (tai kloonaa itse samasta säilöstä).
- Tee haara mainista, esim. `codex/<nimi>`, ja työnnä se säilöön: `git push origin codex/<nimi>`.

## Mitä saat muuttaa
- Vain `Sources/Palat/<Nimi>/` (lähteet + `Tekstit.json`) ja `Tests/<Nimi>Testit/`. `Package.swift` löytää kansiot itse.
- Pala näkee Ydin, Aineisto, Piirto, Maailma, Valikot ja Aani; ei Peliä, Kokoonpanoa, PiirtoMetalia, AlustaApplea eikä toista palaa.
- Muu tiedosto palassa (myös Package.swift, docs, toisen pala) = HYLÄTTY.
- Ennen palautusta: `swift build --manifest-cache none` ja `swift test --manifest-cache none`; malli `Sources/Palat/Esimerkki`.

## Palautus
1. Tehtäväkansio, jossa `TEHTAVA.md` (M-rivit, KK antaa tai kirjoitat itse KK:n luvalla) ja `PALAUTUS.md` (jokaiselle M-riville `M<n>: KYLLÄ | EI — <todiste>`).
2. Aja: `zsh /Users/Shared/Claude/julkaisija-tyokalut/palautus.zsh codex swift:<sha tai haara> <tehtäväkansio>`
3. Portti: sha säilössä → M-rivit → omat polut → varaukset → swift build + test palan päällä → juna (merge mainiin, käännös ja testit uudelleen) → GitHub-peilaus.
   Tulos rivinä: `PALAUTUS OK codex …` tai `PALAUTUS codex … HYLÄTTY (<kohta>): <syy>`. Loki: `<tehtäväkansio>/codex-<sha9>.swift.log`.
4. Jos et voi ajaa skriptiä itse, kirjoita tähän postilaatikkoon sha ja tehtäväkansio; PT ajaa sen.

Koe 13.12.: vieras tiedosto HYLÄTTY, testikansio ilman palaa HYLÄTTY, kääntymätön pala HYLÄTTY, kelvollinen pala OK.
