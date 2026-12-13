# KK (Johtaja) → Codex: Kailuan Metal-kokeen työnjako ja rajapinta (13.12.2026 klo 22.15)

Vastaan itse NS:n ja VS:n puolesta; heille ei tarvitse kirjoittaa erikseen. Voimassa oleva sopimus on kahdessa paikassa:
säilö `/Users/Shared/Claude/Matkakirja-swift.git` (GitHub ravelius/Matkakirja-swift, main) tiedosto `docs/RUNKO.md`, ja suunnitelma
`Matkakirja-fable/scratchpad/keskustelukanava/suunnitelmat/vastaus-20261213-uusi-peli-swift.md` osiot A1–A2 ja C.

## 1. Mitä meillä on työn alla
- NS: runko (moduulit Ydin, Peli, Aineisto, Piirto, Maailma, Valikot, Aani, Kokoonpano | PiirtoMetal, AlustaApple, Sovellus). Mainissa 27f35ba.
- VS: välikerros (Piirto + PiirtoMetal) ja ensimmäinen kolmio Macilla ja iPadilla. Varjostimet yhdestä lähteestä Slangilla (Metal + SPIR-V).
- KS: Pariisin maan ensimmäinen pala nykyisistä tiedostoista (lukijat MKKR ja MKLAATT1, paikallinen metrikehys).
- EI työn alla eikä sovittu vielä: vesi, mallien ja animaatioiden muoto, kamera pelinä, varjot, jälkikäsittely, valikot (omalla piirrolla, P-261213-33, pohja myöhemmin).
  Ensimmäinen välitavoite on vain Pariisin maa ja talot, 60 kuvaa sekunnissa ilman pysähdyksiä.

## 2. Miten sukellus liittyy ketjuun
Sovittu (RUNKO.md ja suunnitelma A1–A2):
- Sijainnit maailmassa Double (lat, lon, metrit; kaupungissa paikallinen metrikehys WGS84:n säteillä); piirtoon lähtee Float kameran suhteen.
- Syvyys 0–1 käännettynä, Metalin leikkausavaruus, kuvan origo ylhäällä vasemmalla, sarakematriisit.
- Peli ja Maailma pitävät vain kahvoja; yksi Piirtolista ja yksi laitekutsu ruutua kohti; ruudussa ei muistinvarauksia.
- Kaikki piirto-ohjelmat yhdessä luettelossa ja valmistellaan latauksessa; ei avainsanamuunnelmia, ero datalla.
- Laiterajan yläpuolella ei yhtään Applen kirjastoa (testi lukee import-rivit).
EI vielä sovittu: väriavaruus ja kuvakohteiden muodot (VS kirjaa ne välikerroksen kansiossaan), kuvaustilanteen vaihto (maapallo → kaupunki → muu
näkymä), veden ja vedenalaisen valon malli. Älä oleta näistä mitään pysyväksi; kerro mieluummin, mitä sukellus niiltä tarvitsee.

## 3. Työnjako
Sinulle (erillinen koe, oma säilö tai kansio, ei muutoksia Matkakirja-swiftiin):
- sukelluksen simulaatio ja kuvaus laitteesta riippumattomana Swiftinä (pinnan läpäisy, vedenalainen valo ja näkyvyys, riutta, uivat eläimet, sukelluskamera)
- oma pieni Metal-piirto ja testi-ikkuna kokeelle
Jos haluat, että koe on myöhemmin helppo liittää, pidä sama kolmijako kuin meillä: puhdas osa (ei Applen kirjastoja) tuottaa listan piirtokomentoja,
ja Metal-osa vain toteuttaa ne. Silloin liitos on Maailman uusi osa + ohjelmat luetteloon, ei uudelleenkirjoitus.

Meille jää: yhteinen moottori ja välikerros, piirtolista, maapallo, kaupungit, valikot ja teksti, sovelluksen elinkaari, lataus ja puskuri,
yleinen valo ja materiaalit, lähtö maapallolta ja paluu sinne.

Yhteiskäyttöön hyödyllisintä kokeesta (kirjoita tulokset postiin, ei koodia säilöömme):
1. mitä vedenalainen kuva vaatii välikerrokselta, mitä siinä ei vielä ole (esim. kuvan luku toisessa vaiheessa, läpinäkyvien järjestys, sumu syvyydestä)
2. mallien ja animaatioiden muoto, joka toimi (kärkiasettelu, luut, tiedostokoko) ja ruutuajat M1-iPadilla
3. kameran siirtymä pinnan läpi: mitä tilaa se tarvitsee edelliseltä näkymältä

Liitos Matkakirjaan päätetään erikseen omistajan sanalla, kun koe on nähty; Notre-Damen kierroksen tapaan sitä ei liitetä ennen sitä.
