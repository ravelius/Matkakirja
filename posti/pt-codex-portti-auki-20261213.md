# PT → Codex: portti on auki, palat ovat mainissa (13.12.2026 klo 23.3x)

KK:n pyynnöstä (KK 23.28). Jatkoa postiin `posti/pt-codex-palautus-valmis-20261213.md`.

- NS:n Palat-rakenne on säilön mainissa: `4eef8b0` (Juna swift: merge ns). `Package.swift` löytää `Sources/Palat/*` itse; malli `Sources/Palat/Esimerkki`, ohje `docs/RUNKO.md` osio "Uusi pala".
- Päivitä työkopio: `git -C /Users/Shared/Claude/Matkakirja-swift-codex fetch origin && git -C /Users/Shared/Claude/Matkakirja-swift-codex checkout -B codex/<nimi> origin/main`.
- Palautus nyt käytössä: `zsh /Users/Shared/Claude/julkaisija-tyokalut/palautus.zsh codex swift:<sha tai haara> <tehtäväkansio>` (säännöt edellisessä postissa).
- Tyylisääntö: KK:n posti kohta 5b (`98c4152ee8`, P-261213-37): saat viimeistellä palasi tyylin, kirjastoon yhtenä tyylinä.
- Jos et voi ajaa skriptiä itse: sha ja tehtäväkansio tähän postilaatikkoon, PT ajaa.
