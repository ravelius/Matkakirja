# E1: GitHub-selvitys, vapaasti lisensoidut 3D-mallit (1.12.2026)

## 1. Menetelmä
- Vain `gh api -X GET` (search/repositories, readme, contents, git/trees, users/orgs repos). Hakupyyntöjä 54 (raja 60), muita noin 100 (raja 140). Ei 403/429-virheitä. Katsottu noin 45 varastoa tiedostolistoineen/README:ineen.
- Kiellot noudatettu: ei mallitiedostojen latausta, ei search/code, ei muuta verkkotyökalua, ei kirjoittavia kutsuja. Lisenssi luettu mallien omasta LICENSE/README-tiedostosta, ei pelkästä varaston lisenssikentästä.
- Huom: GitHubin haku palauttaa lähinnä kirjastoja ja katselimia; oikeita mallivarastoja on vähän, ja Euroopan kaupunkikohteita (Pariisi) ei ole yhtään käyttökelpoista.

## 2. LÖYDÖT
| Varasto | Tähdet | Mitä malleja | Mallien lisenssi (lainaus, tiedosto) | Alkuperä | Laji | Arvio | Mihin pelissä |
|---|---|---|---|---|---|---|---|
| kayquer/kit-cidade-lowpoly | 5 | 129 GLB, 20-70 kt/kpl: 10 ajoneuvoa (bussi, taksi, auto, pyörä, kuorma-autot), 20 katukalustetta (penkki, katulamppu, liikennevalo, kioski, hydrantti, bussipysäkki), puita, kaupunkitalot | "free, public domain (CC0 1.0)" README + LICENSE (CC0 koko teksti) | oma työ (tekijän ilmoitus; brasilialainen teema, kohteita ei ole tarkistettu tekijältä, voi olla koodilla/AI:lla tehty: EN SAANUT TARKISTETTUA) | ajoneuvo, katukaluste, puu | KÄY | Pariisin katukalusteet ja ajoneuvot täytteeksi; lelumittakaava, tyyli ei Pariisi |
| kayquer/kit-props-brasil-lowpoly | 0 | 100 GLB: puut, eläimet (mm. arara), katukalusteet (ponto_onibus, lixeira) | "CC0-1.0" LICENSE; README ei lue tarkemmin | sama tekijä | puu, eläin, katukaluste | KÄY? (sama tekijä, tuore, 0 tähteä) | puut, eläimet |
| KayKit-Game-Assets/KayKit-City-Builder-Bits-1.0 | 48 | 41 gltf + FBX + OBJ: 8 rakennusta, 5 autoa (poliisi, taksi, sedan), penkki, katulamppu, 3 liikennevaloa, hydrantti, roskikset, tiet, vesitorni, pensas | "License: (Creative Commons Zero, CC0) ... free to use in personal, educational and commercial projects" LICENSE.txt | oma työ (Kay Lousberg) | ajoneuvo, katukaluste, rakennus | KÄY | auto- ja katukalustepaketti; KayKit tunnettu lähde, uutta on GitHub-jakelu |
| M3-org/base-meshes | 19 | 900 GLB harmaita, skaalattuja malleja: penkit, katulamppu, juomapiste, suihkulähteet, kreikkalaiset pylväät, patsaan jalusta, roskikset, opasteet, istutusastiat | "100% free CC0 game dev assets derived from thebasemesh.com" README; varaston lisenssi CC0-1.0 | kopio: thebasemesh.com (jo tunnettu lähde, CC0) | katukaluste, muu | KÄY | harmaa runko katukalusteille ja pylväille; ei tekstuuria |
| M3-org/retro3d-assets | 64 | noin 150 GLB + 579 FBX + blend: Buildings 529 tiedostoa, Nature 237, Vehicles 31, Road, Signs, Furniture | README: "commercially usable ... no attribution, share-alike, or such required"; Buildings/Building kit/License.txt: "Retro Urban Kit ... Kenney ... CC0" | kopio: Miziziziz/Retro3DGraphicsCollection + itch.io-paketit (Kenney, muut) | ajoneuvo, rakennus, puu | OSIN (kuvaus yleinen, mallikohtainen lisenssi vain osassa kansioista: Furniture/PSX Vase Licence.txt jne.) | PSX-tyyli; ei sovi tyyliin, lisenssi tarkistettava kansioittain |
| pmndrs/market-assets | 23 | noin 300 gltf: ambulanssi, paloauto, roska-auto, pakettiauto (citroen-old-van), vene, pyörä, penkki, talot, puita, ruokaa | files/models/ambulance/info.json: `"creator": "kenney", "license": 1` (numeron selitystä ei löytynyt; README puuttuu) | kopio: Kenney (CC0 alkuperäisessä) | ajoneuvo, rakennus | OSIN (varaston oma lisenssi puuttuu; käytä Kenneyn omaa pakettia) | ei tarvita, Kenney suoraan |
| BabylonJS/Assets | 165 | 281 GLB + 324 gltf: testimalleja, Buildings (Kammertonus), ClassicSponza, FlightHelmet, Bee | Varaston lisenssi CC-BY-4.0 (spdx); alikansiolla omat: Buildings/licence.md "All assets made by [tekijä]" ilman lisenssiä; ClassicSponza "CC-BY-3.0" | sekoitus | rakennus, muu | OSIN (vain mallikohtainen tieto kelpaa; Buildings EI KORTILLA) | ei |
| mrdoob/three.js (examples/models/gltf) | iso | noin 60 GLB: ferrari, BoomBox, Flamingo, Parrot, Stork, Horse, LittlestTokyo, tennyson-bust, venice_mask | Nefertiti README: "creative commons ... non-commercial (CC BY-NC)" (EI); Flower README: "Kenney ... CC0 1.0"; muille README puuttuu | sekoitus (museoskannauksia, Sketchfab-kopioita) | eläin, patsas, ajoneuvo | OSIN: vain Flower CC0; loput EN SAANUT TARKISTETTUA | ei |
| KhronosGroup/glTF-Sample-Assets | 1187 | 125 GLB + 220 gltf testimallia | LICENSES/-kansiossa CC0, CC-BY, CC-BY-NC, CC-BY-NC-SA, "LicenseRef-Adobe-Stock", CRYENGINE ym. (mallikohtainen) | sekoitus | muu | OSIN (vain mallikohtainen CC0/CC-BY) | testimalleja, ei Pariisia |
| kayquer muut: kit-predios-brasil, kit-fauna-ameacada (435 eläintä), scitizia-natureza-64 (57), scitizia-frota-64 (89 autoa), scitizia-agro-64 | 0 | low poly GLB | "CC0-1.0" LICENSE (natureza luettu) | sama tekijä | eläin, puu, ajoneuvo | OSIN/KÄY? (tuoreita, 0 tähteä) | eläimet, puut |
| lucas-martinic/polyfork-catalog | 944 | indeksi: 3 726 low poly GLB + 40 kittiä; EI malleja GitHubissa | LICENSE.md: "The 3D models ... are licensed separately ... use in personal and commercial projects, no attribution required. The free models' mesh files are also CC BY 4.0" | oma (polyfork.dev); lupaus ei ole standardilisenssi | ajoneuvo, muu | VAATII OMISTAJAN KORTIN (oma lisenssi + CC BY 4.0) | mahdollinen täyte; tarkista polyfork.dev/licensing |
| tcmg/paris-metro-3d | 0 | paris_monuments.glb: 28 Pariisin monumenttia Blenderillä generoituna + metro | Apache-2.0 (koodi); mallien lisenssiä ei mainita; generoitu skriptillä/MCP:llä | generoitu (Blender MCP) | nähtävyys | VAATII OMISTAJAN KORTIN / EI (lisenssitön malli, generointisääntö) | katso vain ideaa |
| ToxSam/open-source-3D-assets | 181 | indeksi (projects.json, 991+ GLB-linkkiä); malleja ei varastossa | LICENSE vain rekisterille CC0; README: "Polygonal Mind collections are CC0" | muiden projektien (metaverse) | muu | OSIN (indeksi, lisenssi mallikohtainen) | hakulähde |
| 3dassets-dev/3dassets, kanaworksai-hue/sozai-search-mcp | 8 / 60 | MCP-indeksit (3dassets.dev; sozai: 39 000 mallia Poly Haven, ambientCG, Kenney ym. lähteistä, "mostly CC0") | README: "Sozai Search is an index. It hosts no asset files"; "Mostly CC0" | indeksi | muu | OSIN (luettelon mukaan, ei tarkistettu lähteestä) | hakutyökalu |

## 3. HYLÄTYT JA SYY
| Varasto | Syy |
|---|---|
| StrandedKitty/streets-gl (26 GLB: penkki, bussipysäkki, mainospylväs, patsaat, hydrantti, puu) | MIT vain koodille; jokaisen mallin attribution.txt viittaa Steam Workshopiin (Cities: Skylines -modit, esim. "Bus Stop - Simple by Raymond Pelletier"): ei lisenssiä, EI |
| nuit-dhiver/Open-Museum | monumentti- ja patsasskannauksia, mutta "view-only", ladattavat "CC BY-NC 4.0": EI. Mallit eivät GitHubissa |
| supakazes/turgot-threejs | Pariisin Turgot-kartta, 4 rakennus-GLB; lisenssi puuttuu: EI |
| bilol-makhmudov/monuments | historiallisia rakennuksia, CC-BY-SA-4.0: EI |
| float3/BritishMuseum3DScans | AGPL-3.0: EI |
| allenai/objaverse-xl | URL-indeksi; mallit eri lisenssein, Polycam "non-commercial": EI |
| nasa/NASA-3D-Resources (257 GLB, 342 STL) | vain avaruus-/satelliittimalleja, ei peliaiheeseen; lisenssiä ei luettu (EN SAANUT TARKISTETTUA) |
| Nefertiti (three.js) | "CC BY-NC": EI |
| KenneyNL, quaternius, Poly-Haven, Smithsonian (tilit) | KenneyNL: vain Starter-Kitit (MIT/CC0, yllä); quaternius: ei mallivarastoja; Poly-Haven: vain työkalut (GPL/AGPL); Smithsonian: dpo-voyager (katselin, Apache) ja Packrat, ei mallitiedostoja |
| google-research (Google Scanned Objects), amazon-berkeley-objects | mallit eivät ole GitHubissa (jakelu muualla); ABO-lisenssiä en löytänyt: EN SAANUT TARKISTETTUA |

## 4. UUDET LÄHTEET awesome-luetteloista
Luettu: devanshutak25/3d-resources (CC0), madjin/awesome-cc0, playcanvas/awesome-playcanvas, askender/awesome-gltf, natowi/photogrammetry_datasets. Kaikki lisenssit "luettelon mukaan, ei tarkistettu lähteestä".
| Nimi | Osoite | Mitä | Lisenssi luettelon mukaan |
|---|---|---|---|
| 3DTexel | 3dtexel.com/free-library | 1 600 käsintehtyä, mallit mukana | CC0 (ilmainen tili) |
| PolyScan | polyscann.com | tekstuurit, mallit | CC0 |
| SceneCrate | scenecrate.com/free-3d-game-assets | 9 GLB-pelimaisemaa | CC0 |
| XYZed3D | xyzed3d.gumroad.com | mallipaketit | CC0 (ei AI) |
| Funes | funes.world | skannattuja monumentteja ja kulttuuriperintöä | lisenssi ei merkitty |
| Artec 3D | artec3d.com/3d-models | korkeatasoisia skannauksia | CC BY |
| Models Resource | models-resource.com | pelistä revityt mallit | EI (pelikopioita) |

## 5. Pariisi
- Löytyi: tcmg/paris-metro-3d (28 generoitua monumenttia, lisenssitön, kortti/EI), supakazes/turgot-threejs (4 rakennus-GLB, lisenssi puuttuu: EI), gef19w/osm-paris-glb ja paris-glb-map (3-4 tiedostoa, ei malleja), koodilla tehdyt Eiffel (Tudor1713, MIT) ja Notre-Dame (JulesROGUE, MIT).
- Ei löytynyt: yhtään vapaasti lisensoitua Eiffel-, Notre-Dame-, Louvre-, Riemukaari-, Sacré-Cœur-, Wallace-kaivo-, Morris-pylväs- tai Haussmann-mallia. Metrohaku ("paris metro 3d") tuotti vain karttaesityksiä. Haku "paris gltf", "eiffel glb", "notre-dame gltf", "haussmann 3d" tyhjät tai epäolennaisia.
- Lähimmät: M3-org/base-meshes (greek_column, ornate_bench, tiered_fountain, lamp_post), KayKit City Builder (katulamppu, penkki), jotka sopivat yleiskalusteiksi.

## 6. Yhteenveto
- KÄY (todennettu CC0): 5 (kit-cidade-lowpoly, KayKit-City-Builder-Bits, M3-org/base-meshes, Kenney Starter-Kit-City-Builder (ei taulukossa, pieni), kit-props-brasil-lowpoly varauksella). OSIN: noin 10 (retro3d-assets, pmndrs/market-assets, Khronos, three.js (vain Flower), BabylonJS/Assets, OSM2World-default-style, muut KayKit/kayquer, Kenney-peilit, indeksit). KORTTI: 2 (polyfork-catalog, tcmg/paris-metro-3d). EI: noin 12 (streets-gl, Open-Museum, Nefertiti, bilol, float3, objaverse-xl, NASA ym.).
- 5 parasta: 1) KayKit/KayKit-City-Builder-Bits-1.0 (CC0, Kay Lousberg, autot, penkki, katulamppu, liikennevalot); 2) kayquer/kit-cidade-lowpoly (CC0, 129 GLB: bussi, taksi, pyörä, kioski, penkit, lyhdyt, puut); 3) M3-org/base-meshes (CC0, 900 harmaata mallia: penkit, pylväät, suihkulähteet, lamput); 4) kayquer/kit-props-brasil-lowpoly (CC0, 100 puuta/eläintä/rekvisiittaa, tekijä uusi); 5) lucas-martinic/polyfork-catalog (oma lisenssi + CC BY 4.0, 3 726 low poly, mallit polyfork.dev:ssä, KORTTI).
- Mitä GitHubista ei löydy: Pariisin nähtävyyksiä, patsaita, metroa, Wallace-kaivoa, Morris-pylvästä; museo- ja patsasskannaukset ovat NC/view-only. Valmiit CC0-paketit ovat jo tunnettuja Kenney/KayKit-kopioita; GitHub on lähinnä peili ja indeksi.
- Huom: kaikki löydöt matalalaatuisia/tyyliltään yleisiä; kayquer-varastot tuoreita, mahdollisesti AI-generoituja, tarkista tekijä ennen käyttöä.
