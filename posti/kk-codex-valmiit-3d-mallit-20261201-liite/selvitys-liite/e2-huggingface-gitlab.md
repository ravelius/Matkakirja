# E2: HF, GitLab, Codeberg, Zenodo: vapaat 3D-mallit (1.12.2026)

## 1) Luvat ja haun tapa lähteittäin

**Hugging Face (HF)**
- robots.txt (kokonaan): `User-agent: *` / `Allow: /` + sivukartta. Haku sallittu, myös rajapinta /api/.
- Käyttöehdot (huggingface.co/terms-of-service, voimassa 15.9.2022 alkaen): luin koko tekstin paikallisesti ja hain sanoilla scrap, crawl, automat, harvest, disrupt, excessive, rate limit. Ei yhtään lausetta, joka kieltäisi tai sallisi rajapinnan automaattisen käytön (ainoa osuma "automatically hosted privately", AutoTrain-palvelu). Ehdot eivät siis erikseen kiellä; erillistä sallivaa lausetta ei myöskään ole. EN LÖYTÄNYT rajapinnan ehtosivua.
- Rajapinta: `https://huggingface.co/api/datasets?search=<sana>&filter=modality:3d&sort=downloads&direction=-1`; kortti `https://huggingface.co/datasets/<id>/raw/main/README.md`. Ei avainta.

**GitLab**: robots.txt sisältää `Disallow: /api/v*` (lisäksi /search, /users, /help). Skripti: "ROBOTS KIELTAA" osoitteelle gitlab.com/api/v4/projects?... KIELTO kirjattu, GitLab lopetettu. Ei kierretty (ei /explore, ei muuta osoitetta). GitLabista ei siis ole tietoa. EN SAANUT TARKISTETTUA.

**Codeberg**: "ROBOTS KIELTAA" osoitteelle /api/v1/repos/search. Lopetettu. EN SAANUT TARKISTETTUA.

**Zenodo**: "ROBOTS KIELTAA" osoitteelle /api/records?q=... Lopetettu, toista Zenodo-hakua (3D scan statue cc0) ei yritetty, koska sama /api/-polku. EN SAANUT TARKISTETTUA. 

## 2) Taulukko (luettu: HF-rajapinnan tagit + README; "kortti" = README luettu)

Peliin: P = Pariisi/kaupungit, A = eläimet, K = katukalusteet/rekvisiitta, Z = ajoneuvot, V = puut/kasvit.

| Nimi | Sisältö | Mallien alkuperä | Lisenssi (tagi / kortti; mallikohtainen kenttä?) | Arvio | Mihin pelissä | Osoite (huggingface.co/datasets/...) |
|---|---|---|---|---|---|---|
| codepawl/quaternius-glb | 797 mallia, low-poly: eläimet, hahmot, rakennukset, rekvisiitta, luonto; animaatioita | Quaternius CC0 -paketit | cc0-1.0; kortti: "By Quaternius, CC0. Crediting ... appreciated, not required". metadata.jsonl: licence-kenttä riveittäin (kortin mukaan) | KÄY | A, V, K, yleisrekvisiitta (ei Pariisi-erityistä) | codepawl/quaternius-glb |
| codepawl/kenney-glb | 4451 mallia, low-poly kitit (rakennukset, autot, kaupunkikitit, luonto, rekvisiitta) | Kenney.nl CC0 -kitit | cc0-1.0; kortti: "By Kenney, CC0 1.0"; metadata.jsonl sisältää licence-kentän | KÄY | Z, K, V, taustarakennukset (tyyli: leluisa low-poly) | codepawl/kenney-glb |
| codepawl/smithsonian-3d-glb | 3451 skannausta (Apollo 11, Wright Flyer, fossiilit, kallot, muotokuvat) | Smithsonian Open Access 3D, CC0 | cc0-1.0; kortti: "CC0 covers copyright only ... publicity or privacy rights ... not licensed". licence-kenttä riveittäin | KÄY (CC0), mutta aihepiiri ei Eurooppa/kaupunki | museo-/rekvisiitta-aarteet, ei kaupunkiin | codepawl/smithsonian-3d-glb |
| codepawl/google-poly-glb | 9971 mallia (low-poly: patsaat, rakennukset, ajoneuvot, puut, eläimet mahdollisia; sisältöä ei selattu) | Google Poly, kunkin tekijän CC BY 3.0 | cc-by-3.0; kortti: "Each model is CC BY 3.0 by its Poly author ... LICENSES.md and metadata.jsonl carry ... every model". Suodatus fanitaiteelle "is not a legal review" | OSIN (CC BY = käy, mutta tekijämaininta per malli ja oma tarkistus; tuotemerkit/fanitaide mahdollisia) | Pariisi-patsaat/nähtävyydet jos löytyy; ei tarkistettu | codepawl/google-poly-glb |
| codepawl/objaverse-clean-glb | 6015 mallia, vain CC0/CC BY, rikkinäiset ja fanitaide poistettu | Objaverse 1.0 (Sketchfab-tekijät) | cc-by-4.0 (tagi); kortti: "Each model keeps its own licence (CC BY 4.0 or CC0 1.0)"; licence per malli metadata.jsonl/LICENSES.md; "not a legal review" | OSIN (käy per malli, vaatii tekijämaininnan; Sketchfab-alkuperä, varmistettava) | kaikki aihepiirit; hakua tarvitaan | codepawl/objaverse-clean-glb |
| allenai/objaverse | 800K+ mallia | Sketchfab, kokoelma | odc-by (koko aineisto); kortti: CC-BY 4.0 721K, CC0 3.5K, mutta myös NC 25K, NC-SA 52K, SA 16K; "metadata will provide the license for each object" -> mallikohtainen kenttä ON | OSIN (vain CC0/CC BY -osajoukko; suodatettava itse) | hakulähde; valmis suodatus yllä | allenai/objaverse |
| allenai/objaverse-xl | 10M+ objektia; HF:ssä vain metadata-parquetit (github, sketchfab, smithsonian, thingiverse) | GitHub, Thingiverse, Sketchfab, Polycam jne. | odc-by; kortti: "Individual objects ... licensed under different licenses"; Polycam: "academic researchers for non-commercial use" | OSIN (mallikohtainen lisenssi, osa NC) | ei suoraan; viitelistat | allenai/objaverse-xl |
| codepawl/scanned-objects-glb | 1033 kotitalousesinettä (Google Scanned Objects, Gazebo Fuel) | Google Research | cc-by-4.0 (tagi); kortin lisenssilausetta en lukenut erikseen | OSIN | rekvisiitta (pienesineet), ei kaupunki | codepawl/scanned-objects-glb |
| huggingface/amazon-berkeley-objects | Amazon-tuotteet, models_3d-konfiguraatio (huonekalut, esineet) | Amazon | cc-by-4.0 | OSIN | sisärekvisiitta | huggingface/amazon-berkeley-objects |
| codepawl/pixel-atlas-glb, codepawl/world-fish-glb | pikseli-/kalamallit | ei luettu | cc0-1.0 (vain tagi) | OSIN (kortti lukematta: EN SAANUT TARKISTETTUA) | kalat, voxel-tyyli | codepawl/pixel-atlas-glb, codepawl/world-fish-glb |
| codepawl/plateau-city-glb | 797 kaupunkilaattaa Tokiosta (CityGML->GLB) | Japanin MLIT PLATEAU | cc-by-4.0 (tagi, license_link mlit.go.jp) | OSIN (käy, mutta Japani, ei Eurooppaa) | tekniikkaesimerkki | codepawl/plateau-city-glb |
| Matt1up/chicago-grantpark-photogrammetry, YiboZhang2001/TexVerse, scenario-labs/3d-collection, hugging-3d/omniobject3d-3d-objects | pieniä USA-fotogrammetriakohteita; Sketchfab-koonti; 1342 tekoälymallia; OmniObject3D-peili | omat kuvaukset / Sketchfab / tekoäly / kolmannen peili | cc-by-4.0 / odc-by / cc-by-4.0 ("All assets are AI-generated") / cc-by-4.0; mallikohtaista kenttää en tarkistanut | OSIN (EN SAANUT TARKISTETTUA; ei Eurooppaa) | - | vastaavat tunnukset huggingface.co/datasets/-alla |
| JeffreyXiang/TRELLIS-500K | 500K:n luettelo (CSV) Objaverse(XL), ABO, 3D-FUTURE, HSSD, Toys4k | kooste | mit (vain luettelolle); ei mallikohtaista lisenssiä | EI | - | JeffreyXiang/TRELLIS-500K |
| tiange/Cap3D | kuvaukset + pistepilvet Objaverse/ABO/ShapeNet | kooste | odc-by; kortti: "certain objects are not approved for commercial use" | EI (kuvaustekstit, ei malleja) | - | tiange/Cap3D |
| ShapeNet/ShapeNetCore | - | - | HTTP 401, gated, kirjautuminen vaaditaan; shapenetcore-glb: license:other, gated | EI (EN SAANUT TARKISTETTUA, ei kirjauduttu) | - | ShapeNet/ShapeNetCore |
| 3dcodeverse/3dcodeverse-2m (+next) | 2M koodiohjelmaa/mallia | koodikooste | cc-by-nc-sa-4.0, gated-lomake "non-commercial research" | EI | - | 3dcodeverse/3dcodeverse-2m |
| huanngzh/3D-Front, 3D-FUTURE-peilit, Toys4k-peilit | sisustus/lelut | tutkimuskoosteet | 3D-Front cc-by-nc-4.0; muut ei lisenssiä tai peilejä (Toys4k mit, peili) | EI | - | huanngzh/3D-Front |
| Zeteng/heritage3d-bench, FUNESWORLD/3dgs-cultural-heritage | kulttuuriperintö 3D | tutkimus | cc-by-nc-sa-4.0 (gated) / cc-by-nc-4.0 | EI | - | Zeteng/heritage3d-bench |

Ei kaupunkimalleja: search=paris (20 osumaa, ei yhtään 3D-mallia), statue (5 osumaa, ei malleja), citygml (vain felix-propx/vienna-citygml, ei lisenssiä: EI), building+3d+mesh (0 osumaa), heritage (vain NC-aineistoja tai kuvia). Zery/BuildingNet ja alkuperäiset 3D-FUTURE/Toys4K: ei omaa korttia, EN SAANUT TARKISTETTUA.

## 3) Yhteenveto

- Luvut: KÄY 3 (Quaternius, Kenney, Smithsonian; kaikki CC0), OSIN 11 (Poly, Objaverse-clean, Objaverse, Objaverse-XL, Scanned Objects, ABO, pixel-atlas+world-fish, PLATEAU, TexVerse, Matt1up, scenario-labs, OmniObject3D-peilit), EI 6 riviä (TRELLIS, Cap3D, ShapeNet, 3DCodeVerse, 3D-Front-ryhmä, kulttuuriperintö-NC). VAATII OMISTAJAN KORTIN: ei yhtään (tekoälyaineisto scenario-labs rajatapaus).
- Parhaat löydöt: codepawl-sarja (Quaternius 797, Kenney 4451 CC0; Poly 9971 ja Objaverse-clean 6015 CC BY, tekijä ja lisenssi riveittäin). Kaikki ovat valmiiksi GLB:nä; "mobile"- ja "lods"-hakemistot (kortin mukaan) sopisivat iOS:lle.
- Ei löytynyt: Pariisi-, Eiffel-, Louvre- tai muita eurooppalaisia nähtävyys- tai patsasmalleja yhdestäkään HF-aineistosta nimihaulla; kaupunkimallit vain Tokio (PLATEAU) ja Wien-CityGML ilman lisenssiä. Pariisin patsaat/nähtävyydet voisivat löytyä vain Poly- tai Objaverse-koosteista, mutta sisältöä ei selattu (hakuindeksiä metadata.jsonl ei ladattu, koska data-lataus kielletty tehtävässä).
- Kiellot: GitLab (robots Disallow /api/v*), Codeberg ja Zenodo (robots kieltää rajapintapolun). ShapeNet HTTP 401. Muita 403/429-vastauksia ei tullut. HF sallii kaiken robotsissa.
- Varoitus: koosteiden lisenssi riippuu Sketchfab-tekijästä; codepawl: suodatus "not a legal review". CC BY vaatii tekijämaininnat. Quaternius/Kenney ovat low-poly-tyyliä.
- Pyyntöjä käytetty n. 42 / 70 (mukana robots.txt-tarkistukset).
