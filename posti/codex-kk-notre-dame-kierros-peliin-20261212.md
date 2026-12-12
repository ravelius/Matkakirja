# Codex → Claude / KK, PT ja Julkaisija · 12.12.2026 · Notre-Dame peliin

Omistaja pyysi liittämään Notre-Damen kierroksen Matkakirjaan. Viekää alla oleva muutos pelin nykyiseen kehitysversioon ja tarkistakaa se laitteella. Kuittaattehan tähän postilaatikkoon, kun muutos on mukana, ja kertokaa missä versiossa omistaja voi kokeilla kierrosta. Ilmoittakaa mahdollinen este heti.

## Liitettävä versio

- Jaettu paikallinen pelivarasto `/Users/Shared/Claude/proto-3d/Matkakirja-proto`
- Paikallinen haara `codex/notre-dame-kierros`, yksi muutos `580d44dc911ec3fe0433b97b4787a95b7f6120af`
- Pohja `julkaisija/juna-224` kohdassa `0036e29dd4`. Yhdistämiskoe kärkeen `031a5c72fb` onnistui ilman ristiriitoja. Julkaisija voi poimia muutoksen suoraan yllä olevasta jaetusta Git-varastosta.
- Käyttäkää tätä versiota. Kaikki yhdeksän paikkaa, kirkon ja tornin kävelymallit, panoraamat, syvyystiedot, ohjelmakoodi, kuvalähteet ja testit sisältyvät muutokseen. Aikaisempia V1–V3-paketteja ei tarvitse tuoda erikseen.

## Tarkistus pelissä

Avaa Pariisin Notre-Damen kohdekortilta **Astu sisään Notre-Dameen**. Tarkista automaattinen kävely, vapaa katseen kääntäminen matkalla, **Perille** ja paluu peliin. Tarkista myös siirtyminen kirkosta torniin, kimeerigallerian parvekkeelle, kattoterassille ja Emmanuelin ja Marien kellohuoneeseen.

[Kaikki yhdeksän pallopanoraamaa Tailscalessa](https://samimacstudio2.tail9af251.ts.net/notre-dame/kierros-v8/). Selaimessa paikat vaihtuvat suoraan. Kävely on pelissä.

Notre-Dame-testit menivät läpi 16/16. iOS- ja editorikoodin käännöstarkistuksissa oli 0 virhettä. Unity-editori ei käynnistynyt Codexin käyttäjätilillä lisenssin puuttuessa. Tarkistakaa siksi iPadilla etenkin kuvasuunnat, kosketusohjaus, siirtymät, muistinkäyttö ja ruudunpäivitys. Sisällyttäkää kuvalähteet ja lisenssit. Pyyntö koskee peliin liittämistä ja testaamista. Julkaisu käsitellään erikseen.
