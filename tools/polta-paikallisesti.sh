#!/usr/bin/env bash
#
# LAATTAPYRAMIDIN POLTTO PAIKALLISESTI (Mac Studio) — sama lopputulos
# kuin .github/workflows/generoi-pyramidi.yml, ilman 5,5 tunnin kattoa
# ja neljän vCPU:n rajaa.
#
# Työnkulku jakaa polton shardeihin, koska laatta ei koskaan riipu
# naapuristaan: kaikki lasketaan arkin koordinaateista. Sama jako
# toistetaan tässä, mutta shardit eivät ole ajokoneita vaan rinnakkaisia
# prosesseja tällä koneella (xargs -P). Jokainen shardi
#
#   - piirtää OMAAN kansioonsa (ulos/<shardi>/), joten kaksi shardia ei
#     voi kirjoittaa samaan pyramidi.jsoniin yhtä aikaa,
#   - kirjoittaa oman lokinsa (ulos/lokit/<shardi>.log),
#   - vie oman osansa ämpäriin heti valmistuttuaan (kuten työnkulussa:
#     levyllä ei koskaan ole kuin yhden shardin osuus, jos --siivoa),
#   - merkitään valmiiksi (ulos/lokit/<shardi>.valmis), ja valmis shardi
#     ohitetaan seuraavalla ajolla.
#
# LAATTAKOHTAISTA OHITUSTA EI OLE. tools/generoi-laattapyramidi.mjs
# piirtää aina koko työlistansa eikä katso, onko laatta jo levyllä
# (levyltä luetaan vain luettelon bittikartta). Uusinnan tarkkuus on
# siis SHARDI: keskeytynyt shardi ajetaan kokonaan uudestaan
# (`--vain <shardi>`), valmiit ohitetaan.
#
# === MIKSI z8 ======================================================
#
# Raamattu, "PALLO LEVOSSA YHTA TERAVA KUIN TASOKARTTA": pallon
# lepokerros kootaan litteän pyramidin laatoista, ja pyramidin syvin
# taso on z7 (240 px/aste). Aidosti tarkempi lähikuva vaatii z8:n
# (480 px/aste), jonka lepokerros ottaa käyttöön ilman koodimuutosta
# heti kun se on luettelossa ja ämpärissä.
#
# z8 EI OLE UUSI VERSIO VAAN LISÄ OLEMASSA OLEVAAN. Laattojen polussa
# on versio ja polku on muuttumaton — mutta z8:n polkua ei ole vielä
# kirjoitettu kenellekään, joten sen kirjoittaminen nykyisen version
# alle EI ylikirjoita mitään. Tämä on koko sarjan halvin tie:
#
#   pohja   julisteet/pyramidi/<versio>/z8/…          (uusi, tyhjä polku)
#   viivat  julisteet/pyramidi/<viivaversio>/viivat/z8/…
#   nostot  julisteet/pyramidi/<nostoversio>/nostot/z8/…
#   luettelo julisteet/pyramidi/pyramidi.json          (tasot z0…z8)
#
# ja koska versiot EIVÄT vaihdu, pallon oma Mercator-sarja kelpaa
# entisellään: lepokerroksen versiovahti (js/pallo.js
# lepokerroksenKerrokset) vaatii pallon laatat.json:in versio/viivat/
# nostot = pyramidi.jsonin versio/viivataso/nostotaso. Sarjaa ei siis
# tarvitse polttaa uudestaan eikä js/pallo.js:ää muuttaa.
#
# Jos taas MIKÄ TAHANSA kolmesta versiosta vaihtuu — uusi pohjaversio
# (--sarjat kaikki) tai uusi nosto- tai viivaversio — versiovahti
# sammuttaa lepokerroksen, kunnes pallon sarja on poltettu samoista
# versioista ja js/pallo.js osoittaa siihen kansioon. Silloin `--pallo
# --pallotunniste <kirjain>` on pakollinen ja julkaisussa muuttuu yksi
# koodirivi: PALLO_LAATTATUNNISTE (tai PALLO_LAATTAVERSIO, jos pohjan
# versio vaihtui).
#
# TAMA SAANTO KOSKEE MYOS LUETTELON JULKAISUA YKSINAAN (20.9.2026).
#
# Saanto on ollut tassa yllä alusta asti, mutta se luetaan POLTON
# ohjeena — ja 20.9.2026 klo 09.34 luettelo vietiin ampariin ILMAN
# polttoa: viivataso oli poltettu versioon 2026-09-20c-viivat, uusi
# luettelo vietiin, mutta pallon sarja oli yha poltettu versiosta
# 2026-09-20-viivat. Lepokerros sammui tuotannossa kokonaan
# (js/pallolaatat.js lepokerroksenKerrokset palauttaa null, kun
# laatat.json:in `viivat` ei ole sama kuin luettelon viivataso.versio),
# ja edellinen luettelo jouduttiin palauttamaan.
#
# ELI: pallon sarja ei ole POLTON vaan JULKAISUN ehto. Luetteloa ei saa
# vieda ampariin, ennen kuin sita vastaava pallosarja on amparissa ja
# js/pallo.js osoittaa siihen. Jarjestys on aina: laatat -> pallosarja
# -> VASTA SITTEN luettelo (sama jarjestys kuin polta_nostot_ja_pallo
# tekee automaattisesti).
#
# UUSI NOSTOVERSIO POLTTAA KOKO KERROKSEN, EI VAIN z8:AA. Luettelon
# nostot-taulu (tunnus -> tiiviste) lasketaan nykyisestä reposta, ja
# peli vaientaa elävästä kerroksesta jokaisen merkin, jonka se löytää
# siitä — millä tahansa zoomtasolla. Jos repoon on tullut merkkejä sen
# jälkeen kun nykyiset nostolaatat poltettiin, ne katoaisivat kartalta.
# Skripti vertaa uuden luettelon ämpärin luetteloon ja kaatuu ennen
# vientiä, jos ero on muualla kuin z8:ssa.
#
# === PALLON SARJA SHARDEIHIN =======================================
#
# Jokainen poltto jaetaan shardeihin kaikille ytimille; vienti
# rinnakkain (Raamattu KAIKKI YTIMET JA LOPUTKIN MACILLE, omistaja
# 7.9.2026).
#
# Mitattu uusintapoltossa 7.9.2026 (run 34054242743, 7,5 h): pyramidi
# noin 3 h rinnakkaisina shardeina, pallon Mercator-sarja
# (tee-pallolaatat, 87 381 laattaa) noin 3 h YHDELLÄ ytimellä ja lopun
# vienti 55 min. Kumpikaan jälkimmäinen ei ollut työn määrän vika:
#
#   - Pallon sarja ajettiin yhtenä prosessina. Nyt se jaetaan
#     `--pallo-osia` shardiin (tee-pallolaatat `--osa i/n`), jotka
#     ajetaan samalla xargs-rinnakkaisuudella kuin pyramidin shardit:
#     oma kansio, oma loki (lokit/pallo-NNN.log), oma vienti heti
#     valmistuttua ja `.valmis`-merkki, jonka perusteella valmis osa
#     ohitetaan uusinnassa. Yhden prosessin ajo on KIELLETTY monen
#     ytimen koneella (ks. PALLO_OSIA alempana): juuri se söi
#     seitsemästä ja puolesta tunnista kolme.
#   - Vienti ajettiin CLI:n oletuksella (10 yhtaikaista pyyntöä).
#     Nyt `aws_viritys` nostaa sen (max_concurrent_requests), jokainen
#     kutsu saa `--cli-connect-timeout`, ja koska jokainen shardi vie
#     omansa, vienti kulkee polton rinnalla eikä sen perässä.
#
# Pelkän pallon voi polttaa uudestaan ilman pyramidia:
# `--vain-pallo` (työnkulussa `--sarjat pallo`).
#
# === EDISTYMISRAPORTTI =============================================
#
# Omistaja 7.9.2026 aamu, sanatarkasti: *"Voiko Macin ajokoodia jotenkin
# vielä parantaa, jotta se antaisi väliaikaraportteja, missä mennään?
# Varsinkin pidempien ajojen aikana."* Seitsemän ja puolen tunnin ajossa
# työnkulun loki oli hiljaa alusta loppuun: shardit kirjoittavat omiin
# lokeihinsa eikä kukaan koonnut niistä kuvaa.
#
#   1. Jokainen shardi kirjoittaa tilansa tiedostoon
#      lokit/<shardi>.tila (avain=arvo: tila, tehty, kaikki, alkoi,
#      paivitetty, yritys, loki). Luvut luetaan shardin omasta lokista,
#      jonka piirto- ja pallonoutosilmukat tulostavat joka tapauksessa.
#   2. Taustavahti kokoaa niistä joka RAPORTTIVALI (oletus 300 s)
#      yhteenvedon (tools/poltto-edistyminen.mjs), kirjoittaa sen
#      tiedostoon lokit/edistyminen.json, VIE sen ämpäriin ja tulostaa
#      saman rivin lokiin (::notice:: työnkulussa).
#   3. Ajon lopussa sama raportti valmis-lippuineen menee samaan polkuun
#      nimellä valmis.json (myös silloin kun ajo kaatuu — kirjoitus on
#      EXIT-ansassa).
#
# Fable lukee raportin ilman avaimia:
#
#   curl -s https://media.matkakirja.app/julisteet/poltto/<ajo-id>/edistyminen.json
#   curl -s https://media.matkakirja.app/julisteet/poltto/<ajo-id>/valmis.json
#
# Ajo-id on GITHUB_RUN_ID (työnkulku) tai aikaleima (paikallinen ajo), ja
# skripti tulostaa sen ja koko osoitteen heti alussa. Ämpärissä raportti
# on `no-store`-otsakkeella: se muuttuu joka viisi minuuttia, eikä sitä
# saa tarjoilla välimuistista.
#
# Muoto (kentät): ajo, vaihe, valmis, koodi, alkoi, hetki, kesto_min,
# shardit{kaikki,valmis,ajossa,kaatunut,jonossa}, laattoja{tehty,
# odotettu,osuus}, laattaa_min (viimeisen välin tahti), jaljella_min,
# arvio_valmis, ajossa_nyt[], kaatuneet[{shardi,yritys,loki,rivit}] ja
# valmis-raportissa kesken[] (shardit, jotka jäivät ajamatta).
#
# === UUSINTA JA EHEYSTARKISTUS =====================================
#
# KAATUNUT SHARDI AJETAAN KERRAN UUDESTAAN samalla komennolla omaan
# lokiinsa (lokit/<shardi>.uusinta.log), ja vasta toinen kaatuminen
# merkitsee shardin kaatuneeksi. Muut shardit ajetaan silti loppuun
# (xargs jatkaa), ja loppuraportti kertoo, mitkä jäivät kesken.
#
# ENNEN LUETTELON VIENTIÄ laattojen määrä lasketaan tasoittain ja
# verrataan luettelon lupaukseen (pyramidi.json / pallon laatat.json).
# Jos laattoja puuttuu, LUETTELOA EI VIEDÄ (laatat on jo viety, ja ne
# ovat harmittomia ilman luetteloa, joka lupaisi pelille laattoja joita
# ämpärissä ei ole) ja ajo poistuu virheellä. Jokainen shardi kirjaa
# laskentansa (lokit/<shardi>.laskut) ennen vientiä ja siivousta, joten
# tarkistus toimii myös --siivoa-ajossa.
#
# === AVAIMET =======================================================
#
# R2:n avaimet luetaan VAIN ympäristöstä (AWS_ACCESS_KEY_ID,
# AWS_SECRET_ACCESS_KEY, AMPARI, PAATE). Skripti kieltäytyy, jos avain
# annetaan argumenttina, eikä kirjoita avainta lokiin missään
# tilanteessa.
#
set -euo pipefail

# NICE-OLETUS (omistaja 28.9.2026 klo 11.31, Raamattu #3527): poltto ajaa
# täysillä ytimillä nice 15:llä, jolloin omistajan ja käännösten työ menee
# edelle. Lapset (shardit, node, selain) perivät tason. Kevyt tila
# /tmp/matkakirja-kevyt (omistaja tarvitsee konetta) lisää Darwinin
# taustaprioriteetin (taskpolicy -b). Linuxin CI-ajurilla taskpolicya ei ole.
renice -n 15 -p $$ >/dev/null 2>&1 || true
if [ -f /tmp/matkakirja-kevyt ] && command -v taskpolicy >/dev/null 2>&1; then
  taskpolicy -b -p $$ >/dev/null 2>&1 || true
fi

JUURI="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# Oma absoluuttinen polku: xargs käynnistää tämän saman skriptin
# lapsiprosesseina, eikä suhteellinen $0 kelpaa siihen.
ITSE="$JUURI/tools/$(basename "${BASH_SOURCE[0]}")"
# KOPIOVAHTI (KS 30.11.2026; S-34, P-261130-17): aws()-vahti. Palvelinkopiot (--delta, --pallo-delta-lahde) vaativat
# KOPIOVAHTI_LUPA=P-… (omistajan päätös), muuten ne pysähtyvät ennen ensimmäistä kirjoitusta.
. "$JUURI/tools/kopiovahti.sh"

# --------------------------------------------------------------- ohje
ohje () {
  cat <<'OHJE'
Käyttö: tools/polta-paikallisesti.sh [valitsimet]

  --sarjat z8|kaikki|z0-z7|nostot|syva   mitkä shardit ajetaan (oletus z8)
                             syva    = syvät tasot z9-z10 vain --syva-alue-
                                       alalle, rinnevarjo DEM:stä (--dem);
                                       OLEMASSA OLEVAAN pohjaversioon.
                                       Luetteloa EI viedä (ks. SYVÄT TASOT)
                             nostot  = vain nostotaso z5-z8 uuteen versioon
                             z8      = pohja z8 + viivataso z8 + nostotaso z8
                                       OLEMASSA OLEVIIN versiopolkuihin
                             z0-z7   = työnkulun oma jako (uusi versio)
                             kaikki  = z0-z7 ja z8 (uusi versio)
                             --ilman-rantaviivaa lisää rantataso-shardit
  --versio V                 pohjan versio polussa (oletus: ämpärin luettelosta)
  --viivaversio V            viivatason versio  (oletus: luettelosta)
  --nostoversio V            nostotason versio  (oletus: luettelosta)
  --rantaversio V            rantatason versio  (oletus: luettelosta)
  --ilman-rantaviivaa        polta pohja ILMAN rantaviivaa ja rantaviiva
                             omalle laapinaekyvaelle tasolleen (ranta/z...).
                             Vaatii --sarjat kaikki, uuden --versio,
                             --rantaversio ja --pallo (kaikki versiot
                             vaihtuvat, ks. VERSIOVAHTI).
  --laatu 0.9                webp-laatu         (oletus: luettelosta)
  --patina kevyt             patinataso         (oletus: luettelosta)
  --piirit kylla|ei          erikoispiirit viivatasolle (oletus: luettelosta)
  --korkeus 1|3              syvimmän tason korkeusruudukko (oletus 1)
  --ytimet N                 rinnakkaisia shardeja (oletus: kaikki ytimet)
  --ulos <kansio>            työkansio (oletus <repo>/pyramidi-poltto)
  --koe                      yksi z8-shardi ja aika-arvio, ei vientiä
  --vain <shardi>            aja vain nimetty shardi (uusinta)
  --ei-vie                   pelkkä poltto, ei vientiä ämpäriin
  --siivoa                   poista shardin laatat levyltä onnistuneen
                             viennin jälkeen (levy ei täyty)
  --uudestaan                aja myös valmiiksi merkityt shardit
  --pallo                    polta lopuksi pallon Mercator-sarja
                             (tools/tee-pallolaatat.mjs; pakollinen, jos
                             pohjan, viivatason tai nostotason versio
                             vaihtuu — muuten lepokerroksen versiovahti
                             sammuttaa kerroksen)
  --pallotunniste X          pallon kansion loppuliite (js/pallo.js
                             PALLO_LAATTATUNNISTE); pakollinen --pallon kanssa
  --pallon-ranta             polta rantaviiva MYOES pallon sarjaan
                             (oletus --ilman-rantaviivaa-tilassa: ei —
                             pallolla rantaviiva on vektorina,
                             js/pallovektorit.js)
  --vain-pallo               polta VAIN pallon sarja (ei pyramidia eikä
                             luetteloa); sama kuin --sarjat pallo
  --pallon-nostot            polta pallon sarjaan MYÖS nostotaso (oletus:
                             ei — tuotanto lukee nostot lepokerroksesta,
                             ja poltettuna ne piirtyisivät kahdesti)
  --pallo-ilman-nostoja      sama kuin oletus; jätetty yhteensopivuuden
                             vuoksi (nostot maittain
                             lepokerroksesta; PAATOKSET 34 kohta 17 d)
  --pallo-osia N             pallon sarjan shardeja (oletus: ytimet × 3;
                             yksi osa on kielletty monen ytimen koneella)
  --pallo-tasot 0-8          pallon Mercator-tasot (oletus 0-8; syvä
                             natiivisarja 9-11, oma --pallotunniste)
  --pallo-alue lon0,lat0,lon1,lat1
                             pallon sarja vain alueelle (oletus: koko
                             maailma; syvällä sarjalla --syva-alue)
  --dem <kansio>             Copernicus GLO-30 -ruudut syville tasoille
                             (tools/maasto/dem-ikkuna.mjs; polussa ei
                             välilyöntejä)
  --dem90 <kansio>           Copernicus GLO-90 -ruudut (koko maailman
                             reliefi; valinta kuten tools/maasto/tee-maasto.mjs)
  --resepti 2026-09-25       NIMETTY PERUSKARTAN RESEPTI (tools/polttoresepti.mjs):
                             pohja D2 + C-reliefi (ei rantamustetta, AA-maski,
                             meri sävyliukuna, GLO-30/90-reliefi kaikille
                             tasoille) ja pallon sarja Z0-Z9 laatikko-
                             suodattimella, JPEG 90 4:4:4. Pohjan shardit
                             tasoittain ja DEM-kaistoittain. Vaatii --sarjat
                             kaikki (tai pallo). DEM-oletukset NAS:ilta:
                             …/Matkakirja-arkisto/dem/copernicus-glo30 ja -glo90.
  --syva-laatat <json>       syvän sarjan tarkka z10-laattalista suorakaiteen
                             sijaan (tools/tee-syva-laatat.mjs: kaupungit ±1°
                             + maat); z9 on sen vanhemmat
  --delta meri|maa           DELTA-POLTTO (tools/delta-luokitin.mjs): pohjasta
                             piirretään vain laatat, joissa on vettä (meri) tai
                             maata (maa); loput kopioidaan --delta-lahde-
                             versiosta ämpärin sisällä. Viiva-, ranta-, nosto-
                             ja nimiötasoa ei polteta (versiot luettelosta).
                             Reseptillä, jolla on edeltäjä (polttoresepti.mjs
                             deltaEdelliseen), laji tulee reseptistä.
  --delta-lahde V            pohjan lähdeversio (EI koskaan kirjoiteta)
  --delta-luettelo <polku>   lähdeversion pyramidi.json (oletus: ämpärin
                             luettelo; sen on kuvattava --delta-lahde-versiota)
  --delta-lahde-kansio <k>   lähdeversion laatat levyllä (rakenne kuten
                             julisteet/pyramidi/, esim. edellisen ajon
                             lahde-levylta): pallon lähde kootaan siitä ja
                             delta todennetaan levyllä myös ilman vientiä
  --delta-tarkistus N        tarkistusotos tasoa kohti (oletus 4)
  --pallo-delta-lahde <k>    pallon sarjan edeltäjä (ämpärin kansio
                             julisteet/pallo/laatat/<v>-<t>/ tai levyllä):
                             pallosta piirretään vain muuttuneita pyramidin
                             laattoja lukevat laatat, loput kopioidaan
  --kuiva <vertailuversio>   DELTAN KUIVAHARJOITUS (ei kirjoita ämpäriin):
                             suunnitelma, palvelinkopio --dryrun, delta-lista
                             ja vertailu ämpärissä jo olevaa TÄYTENÄ
                             poltettua versiota vastaan (sama resepti) —
                             kopioitavien on oltava siinä bitilleen lähde
  --delta-aineisto-sama "<peruste>"
                             lähdeluettelossa ei ole aineistotiivistettä
                             (poltettu ennen 26.9.2026): vakuutus, että DEM
                             ja --data eivät ole muuttuneet lähteen poltosta
                             (peruste kirjataan lokiin, esim. ctime-tarkistus)
  --syva-alue lon0,lat0,lon1,lat1
                             syvien tasojen ala (oletus Ranska
                             -5.5,41,9.8,51.5)
  --korvaa                   kirjoita pallon kansioon, jossa on jo valmis
                             laatat.json (oletuksena ajo kieltäytyy —
                             laatat ovat vuoden välimuistissa)
  --noutovali MS             pallon shardin noutotahti ms (oletus:
                             15 × rinnakkaiset prosessit; nosta, jos
                             lokissa on HTTP 429)
  --ei-luetteloa             älä koota äläkä vie pyramidi.jsonia
  --hahmotelmat              polta MYÖS hahmotelmapakkojen nostot
                             laattaan (oletus: ei — ne jäävät eläviksi,
                             muuten merkki piirtyy kahdesti)
  --ei-luettelovientia       KOKOA luettelo mutta ÄLÄ vie sitä ämpäriin
                             (laatat viedään normaalisti). Uuden version
                             laatat eivät näy pelissä ennen kuin luettelo
                             osoittaa niihin, joten tällä ajon voi tehdä
                             valmiiksi ja julkaista luettelon erikseen.
  --pakota-luettelo          vie luettelo, vaikka se eroaisi ämpärin
                             luettelosta muutenkin kuin z8:n osalta
  --ohita-eheys              vie luettelo, vaikka laattoja puuttuisi
                             (vain kun puute on ymmärretty)
  --ajo-id X                 edistymisraportin tunnus ämpärissä
                             (oletus GITHUB_RUN_ID tai aikaleima)
  --raporttivali S           edistymisraportin väli sekunteina
                             (oletus 300; 0 = ei raporttia)
  --nostot-ja-pallo          YKSI AJO: nostotaso + pallon sarja + luettelo
                             VASTA lopuksi (ei välitilaa; vaatii uuden
                             --nostoversio ja --pallotunniste)
  --pallon-lahde <kansio>    pallon shardit lukevat lähdelaatat tästä
                             kansiosta (rakenne = julisteet/pyramidi/…)
  --pallo-luettelo <polku>   pallon shardit lukevat luettelon tästä
                             tiedostosta ämpärin sijaan
  --ei-pallon-lahdetta       älä kokoa paikallista lähdekansiota
                             (--nostot-ja-pallo noutaa lähteet verkosta)
  --lista                    tulosta shardit ja lopeta

  Meriresepti ja tarkka rantaviiva (Karttaseppä 21.9.2026, GSHHG-poltto):
  --data <kansio>            aineistokansio (oletus <ulos>/ne-data; GSHHG-
                             rantaviiva tools/gshhs-meri.mjs:llä samaan
                             muotoon, lahde.json kertoo lähteen)
  --yhteisliput "<liput>"    lisäliput KAIKILLE shardeille ja luettelolle
                             (esim. --rannikon-harvennus 0.004)
  --pohjaliput "<liput>"     lisäliput pohjashardeille ja luettelolle
                             (--joet-pohjaan --vesiviivoitus tumma
                             --syvyysportaat … --resepti-json …)
  --viivaliput "<liput>"     lisäliput viivatason shardeille (--eijoet)
  --rantaliput "<liput>"     lisäliput rantatason shardeille
  --nostoliput "<liput>"     lisäliput nostotason shardeille (--nostotasot <json>)
  --nimioliput "<liput>"     lisäliput nimiöshardille (--nimiot-aika pysyva)
  --nimioversio V            polta MYÖS nimiötaso (z4–z8, yksi shardi) tähän
                             versioon; --nimiot <json> antaa nimistön
  --nimiot <json>            nimiötason nimistö (oletus js/packs/nimisto-1873.js)
  --ilman-nostoja            jätä nostoshardit pois tästä ajosta
  --ilman-nimioita           jätä nimiöshardi pois tästä ajosta
                             (kaksivaiheinen ajo: pohja ensin, nostot ja
                             nimiöt samalla ajotunnuksella perään —
                             valmiit shardit ohitetaan)

Avaimet ympäristöstä (EI argumentteina):
  export AMPARI=<ämpärin nimi>
  export PAATE=https://<tili-id>.r2.cloudflarestorage.com
  export AWS_ACCESS_KEY_ID=… AWS_SECRET_ACCESS_KEY=…
OHJE
}

# ------------------------------------------------- avaimet vain ympäristöstä
#
# Salaisuus komentorivillä päätyy `ps`:ään, näppäinhistoriaan ja tämän
# skriptin omaan lokiin. Siksi se on virhe eikä varoitus.
for a in "$@"; do
  case "$a" in
    AWS_ACCESS_KEY_ID=*|AWS_SECRET_ACCESS_KEY=*|--avain|--avain=*|--salaisuus|--salaisuus=*)
      echo "VIRHE: avaimia ei anneta argumentteina — käytä ympäristömuuttujia" >&2
      exit 2 ;;
  esac
done

# ----------------------------------------------------------- valitsimet
SARJAT=z8
VERSIO=""; VIIVAVERSIO=""; NOSTOVERSIO=""; RANTAVERSIO=""
ILMAN_RANTAVIIVAA=0
LAATU=""; PATINA=""; PIIRIT=""
KORKEUS=1
YTIMET=""
ULOS="$JUURI/pyramidi-poltto"
KOE=0; VAIN=""; VIE=1; SIIVOA=0; UUDESTAAN=0; PALLO=0; PALLOTUNNISTE=""
PALLON_RANTA=0; VAIN_PALLO=0; PALLO_OSIA=""; PALLO_TASOT="0-8"; NOUTOVALI=""
# Pallon sarja ILMAN nostoja (omistaja 18.9.2026, PAATOKSET 34 kohta 17 d):
# nostot piirtyvat maittain lepokerroksesta (js/pallolaatat.js
# nostotMaittain), vedon aikana pallon tekstuurissa ei ole minkaan maan
# nostoja.
#
# OLETUS ON NYT SAMA KUIN TUOTANNOSSA (korjattu 20.9.2026, Fablen
# paatos). Oletus oli "--nostot" eli vanha kaytos, ja 20.9.2026 se poltti
# uuden pallosarjan nostojen kanssa: jokainen nosto olisi piirtynyt
# kahdesti, poltettuna laatassa ja elavana lepokerroksesta. Nostojen
# poltto vaatii nyt lipun --pallon-nostot.
PALLON_NOSTOT=""
# YKSI AJO ILMAN VÄLITILAA (omistaja 18.9.2026, ks. polta_nostot_ja_pallo).
YKSI_AJO=0; PALLO_LUETTELO=""; PALLON_LAHDE=""; EI_LAHDETTA=0
# Ylikirjoitussuoja pallon sarjalle (ks. polta_pallo).
KORVAA=0
# Yhteysaikakatkaisu jokaiselle aws-kutsulle: jumittunut yhteys kaatuu
# nopeasti ja CLI yrittää uudestaan sen sijaan, että shardi jäisi roikkumaan.
AWS_YHTEYSAIKA="${AWS_YHTEYSAIKA:-30}"
LUETTELO=1; PAKOTA_LUETTELO=0; LISTA=0; LAPSI=0; OHITA_EHEYS=0
# Hahmotelmat poltetaan VAIN pyydettäessä (ks. shardit): oletus on, että
# ne jäävät eläviksi.
HAHMOTELMAT=0
# Luettelo kootaan mutta sitä ei viedä (--ei-luettelovientia): julkaisu
# jää erilliseksi teoksi, vaikka laatat ovat jo ämpärissä.
LUETTELON_VIENTI=1
# Edistymisraportti: ajon tunnus ämpärin polussa ja raportointiväli.
# Shardin oman tilatiedoston päivitysväli on tiheämpi (TILAVALI), koska
# se on pelkkä lokin loppupään luku eikä maksa mitään.
AJO_ID="${POLTTO_AJO_ID:-${GITHUB_RUN_ID:-}}"
RAPORTTIVALI="${POLTTO_RAPORTTIVALI:-300}"
TILAVALI="${POLTTO_TILAVALI:-15}"
VAHTI_PID=""; RAPORTOI=0; EDISTYMISVAROITUS=0
# Meriresepti ja tarkka rantaviiva (ks. ohje).
DATA=""; YHTEISLIPUT=""; POHJALIPUT=""; VIIVALIPUT=""; RANTALIPUT=""; NOSTOLIPUT=""; NIMIOLIPUT=""
NIMIOVERSIO=""; NIMIOT=""; ILMAN_NOSTOJA=0; ILMAN_NIMIOITA=0
# SYVÄT TASOT z9-z10 (Karttaseppä 23.9.2026, ks. SYVÄT TASOT alempana).
DEM=""; SYVA_ALUE="-5.5,41,9.8,51.5"; SYVA_LAATAT=""; PALLO_ALUE=""
# NIMETTY RESEPTI (Karttaseppä 25.9.2026, ks. RESEPTI alempana).
RESEPTI=""; DEM90=""; PALLOLIPUT=""; PALLO_TASOT_ANNETTU=0
# DELTA-POLTTO (Karttaseppä 26.9.2026, ks. DELTA alempana).
DELTA=""; DELTA_LAHDE=""; DELTA_LUETTELO=""; DELTA_LAHDE_KANSIO=""; DELTA_TARKISTUS=""
PALLO_DELTA_LAHDE=""; KUIVA=""; DELTA_AINEISTO_SAMA=""
DEM_NAS="/Volumes/NAS-Homes/koodaus/Claude/Matkakirja-arkisto/dem"

while [ $# -gt 0 ]; do
  case "$1" in
    --sarjat) SARJAT="$2"; shift 2 ;;
    --versio) VERSIO="$2"; shift 2 ;;
    --viivaversio) VIIVAVERSIO="$2"; shift 2 ;;
    --nostoversio) NOSTOVERSIO="$2"; shift 2 ;;
    --rantaversio) RANTAVERSIO="$2"; shift 2 ;;
    --ilman-rantaviivaa) ILMAN_RANTAVIIVAA=1; shift ;;
    --laatu) LAATU="$2"; shift 2 ;;
    --patina) PATINA="$2"; shift 2 ;;
    --piirit) PIIRIT="$2"; shift 2 ;;
    --korkeus) KORKEUS="$2"; shift 2 ;;
    --ytimet) YTIMET="$2"; shift 2 ;;
    --ulos) ULOS="$2"; shift 2 ;;
    --koe) KOE=1; shift ;;
    --vain) VAIN="$2"; shift 2 ;;
    --ei-vie) VIE=0; shift ;;
    --siivoa) SIIVOA=1; shift ;;
    --uudestaan) UUDESTAAN=1; shift ;;
    --pallo) PALLO=1; shift ;;
    --pallotunniste) PALLOTUNNISTE="$2"; shift 2 ;;
    --pallon-ranta) PALLON_RANTA=1; shift ;;
    --vain-pallo) VAIN_PALLO=1; PALLO=1; shift ;;
    --pallo-osia) PALLO_OSIA="$2"; shift 2 ;;
    --pallo-ilman-nostoja) PALLON_NOSTOT=""; shift ;;
    --pallon-nostot) PALLON_NOSTOT="--nostot"; shift ;;
    --pallo-tasot) PALLO_TASOT="$2"; PALLO_TASOT_ANNETTU=1; shift 2 ;;
    --pallo-alue) PALLO_ALUE="$2"; shift 2 ;;
    --dem) DEM="$2"; shift 2 ;;
    --dem90) DEM90="$2"; shift 2 ;;
    --resepti) RESEPTI="$2"; shift 2 ;;
    --delta) DELTA="$2"; shift 2 ;;
    --delta-lahde) DELTA_LAHDE="$2"; shift 2 ;;
    --delta-luettelo) DELTA_LUETTELO="$2"; shift 2 ;;
    --delta-lahde-kansio) DELTA_LAHDE_KANSIO="$2"; shift 2 ;;
    --delta-tarkistus) DELTA_TARKISTUS="$2"; shift 2 ;;
    --pallo-delta-lahde) PALLO_DELTA_LAHDE="$2"; shift 2 ;;
    --kuiva) KUIVA="$2"; shift 2 ;;
    --delta-aineisto-sama) DELTA_AINEISTO_SAMA="$2"; shift 2 ;;
    --syva-alue) SYVA_ALUE="$2"; shift 2 ;;
    --syva-laatat) SYVA_LAATAT="$2"; shift 2 ;;
    --nostot-ja-pallo) YKSI_AJO=1; shift ;;
    --pallon-lahde) PALLON_LAHDE="$2"; shift 2 ;;
    --pallo-luettelo) PALLO_LUETTELO="$2"; shift 2 ;;
    --ei-pallon-lahdetta) EI_LAHDETTA=1; shift ;;
    --korvaa) KORVAA=1; shift ;;
    --noutovali) NOUTOVALI="$2"; shift 2 ;;
    --ei-luetteloa) LUETTELO=0; shift ;;
    --ei-luettelovientia) LUETTELON_VIENTI=0; shift ;;
    --hahmotelmat) HAHMOTELMAT=1; shift ;;
    --pakota-luettelo) PAKOTA_LUETTELO=1; shift ;;
    --ohita-eheys) OHITA_EHEYS=1; shift ;;
    --ajo-id) AJO_ID="$2"; shift 2 ;;
    --raporttivali) RAPORTTIVALI="$2"; shift 2 ;;
    --lista) LISTA=1; shift ;;
    --data) DATA="$2"; shift 2 ;;
    --yhteisliput) YHTEISLIPUT="$2"; shift 2 ;;
    --pohjaliput) POHJALIPUT="$2"; shift 2 ;;
    --viivaliput) VIIVALIPUT="$2"; shift 2 ;;
    --rantaliput) RANTALIPUT="$2"; shift 2 ;;
    --nostoliput) NOSTOLIPUT="$2"; shift 2 ;;
    --nimioliput) NIMIOLIPUT="$2"; shift 2 ;;
    --nimioversio) NIMIOVERSIO="$2"; shift 2 ;;
    --nimiot) NIMIOT="$2"; shift 2 ;;
    --ilman-nostoja) ILMAN_NOSTOJA=1; shift ;;
    --ilman-nimioita) ILMAN_NIMIOITA=1; shift ;;
    --lapsi) LAPSI=1; shift ;;
    -h|--help) ohje; exit 0 ;;
    *) echo "Tuntematon valitsin: $1" >&2; ohje >&2; exit 2 ;;
  esac
done

[ "$KOE" -eq 1 ] && VIE=0
case "$KORKEUS" in 1|3) ;; *) echo "VIRHE: --korkeus on 1 tai 3" >&2; exit 2 ;; esac
case "$RAPORTTIVALI" in
  ''|*[!0-9]*) echo "VIRHE: --raporttivali on sekunteina (0 = ei raporttia)" >&2; exit 2 ;;
esac
# TYÖKANSIO ABSOLUUTTISEKSI. Shardin komennot ajetaan repon juuresta
# (`cd "$JUURI"`), ja lokien polut kulkevat tilatiedostoissa prosessista
# toiseen — suhteellinen polku tarkoittaisi eri kansiota eri kohdissa.
mkdir -p "$ULOS"
ULOS="$(cd "$ULOS" && pwd)"
# LAPSELLE SAMAT LIPUT KUIN VANHEMMALLE — YMPÄRISTÖN KAUTTA. Lapsi laskee
# shardin argumentit uudestaan nimestä (shardit) ja kirjoittaa valmis-
# merkin omalla ajon_tunnuksellaan, joten jokaisen shardilistaan tai
# tunnukseen vaikuttavan lipun on kuljettava mukana. Lippujen arvoissa on
# välilyöntejä, joten ne eivät kulje xargs-argumentteina vaan
# POLTTO_*-muuttujina (vanhempi exporttaa ennen xargsia, ks. vie_lapsille).
if [ "$LAPSI" -eq 1 ]; then
  [ -n "$DATA" ] || DATA="${POLTTO_DATA:-}"
  [ -n "$YHTEISLIPUT" ] || YHTEISLIPUT="${POLTTO_YHTEISLIPUT:-}"
  [ -n "$POHJALIPUT" ] || POHJALIPUT="${POLTTO_POHJALIPUT:-}"
  [ -n "$VIIVALIPUT" ] || VIIVALIPUT="${POLTTO_VIIVALIPUT:-}"
  [ -n "$RANTALIPUT" ] || RANTALIPUT="${POLTTO_RANTALIPUT:-}"
  [ -n "$NOSTOLIPUT" ] || NOSTOLIPUT="${POLTTO_NOSTOLIPUT:-}"
  [ -n "$NIMIOLIPUT" ] || NIMIOLIPUT="${POLTTO_NIMIOLIPUT:-}"
  [ -n "$NIMIOVERSIO" ] || NIMIOVERSIO="${POLTTO_NIMIOVERSIO:-}"
  [ -n "$NIMIOT" ] || NIMIOT="${POLTTO_NIMIOT:-}"
  [ -n "$PALLOTUNNISTE" ] || PALLOTUNNISTE="${POLTTO_PALLOTUNNISTE:-}"
  [ "$HAHMOTELMAT" -eq 1 ] || HAHMOTELMAT="${POLTTO_HAHMOTELMAT:-0}"
  [ "$ILMAN_NOSTOJA" -eq 1 ] || ILMAN_NOSTOJA="${POLTTO_ILMAN_NOSTOJA:-0}"
  [ "$ILMAN_NIMIOITA" -eq 1 ] || ILMAN_NIMIOITA="${POLTTO_ILMAN_NIMIOITA:-0}"
  [ -n "$DEM" ] || DEM="${POLTTO_DEM:-}"
  SYVA_ALUE="${POLTTO_SYVA_ALUE:-$SYVA_ALUE}"
  SYVA_LAATAT="${POLTTO_SYVA_LAATAT:-$SYVA_LAATAT}"
  [ -n "$PALLO_ALUE" ] || PALLO_ALUE="${POLTTO_PALLO_ALUE:-}"
  # Resepti on jo purettu lippuihin vanhemmassa (POLTTO_POHJALIPUT ym.);
  # lapsi tarvitsee nimen shardilistaan ja tunnukseen, ei purkua uudestaan.
  [ -n "$RESEPTI" ] || RESEPTI="${POLTTO_RESEPTI:-}"
  [ -n "$DEM90" ] || DEM90="${POLTTO_DEM90:-}"
  [ -n "$PALLOLIPUT" ] || PALLOLIPUT="${POLTTO_PALLOLIPUT:-}"
  [ -n "$DELTA" ] || DELTA="${POLTTO_DELTA:-}"
  [ -n "$DELTA_LAHDE" ] || DELTA_LAHDE="${POLTTO_DELTA_LAHDE:-}"
  [ -n "$DELTA_TARKISTUS" ] || DELTA_TARKISTUS="${POLTTO_DELTA_TARKISTUS:-}"
  [ -n "$PALLO_DELTA_LAHDE" ] || PALLO_DELTA_LAHDE="${POLTTO_PALLO_DELTA_LAHDE:-}"
fi
vie_lapsille () {
  export POLTTO_DATA="$DATA" POLTTO_YHTEISLIPUT="$YHTEISLIPUT" POLTTO_POHJALIPUT="$POHJALIPUT"
  export POLTTO_VIIVALIPUT="$VIIVALIPUT" POLTTO_RANTALIPUT="$RANTALIPUT" POLTTO_NOSTOLIPUT="$NOSTOLIPUT" POLTTO_NIMIOLIPUT="$NIMIOLIPUT"
  export POLTTO_NIMIOVERSIO="$NIMIOVERSIO" POLTTO_NIMIOT="$NIMIOT" POLTTO_PALLOTUNNISTE="$PALLOTUNNISTE"
  export POLTTO_HAHMOTELMAT="$HAHMOTELMAT" POLTTO_ILMAN_NOSTOJA="$ILMAN_NOSTOJA" POLTTO_ILMAN_NIMIOITA="$ILMAN_NIMIOITA"
  export POLTTO_DEM="$DEM" POLTTO_SYVA_ALUE="$SYVA_ALUE" POLTTO_SYVA_LAATAT="$SYVA_LAATAT" POLTTO_PALLO_ALUE="$PALLO_ALUE"
  export POLTTO_RESEPTI="$RESEPTI" POLTTO_DEM90="$DEM90" POLTTO_PALLOLIPUT="$PALLOLIPUT"
  export POLTTO_DELTA="$DELTA" POLTTO_DELTA_LAHDE="$DELTA_LAHDE" POLTTO_DELTA_TARKISTUS="$DELTA_TARKISTUS"
  export POLTTO_PALLO_DELTA_LAHDE="$PALLO_DELTA_LAHDE"
}
# Aineistokansio absoluuttiseksi; oletus on ULOS/ne-data (hae_aineisto).
if [ -n "$DATA" ]; then
  [ -d "$DATA" ] || { echo "VIRHE: --data $DATA ei ole kansio" >&2; exit 2; }
  DATA="$(cd "$DATA" && pwd)"
else
  DATA="$ULOS/ne-data"
fi
case "$AJO_ID" in
  *[!A-Za-z0-9._-]*) echo "VIRHE: --ajo-id saa sisältää vain A-Z a-z 0-9 . _ -" >&2; exit 2 ;;
esac

# `--sarjat pallo` on työnkulun tie samaan kuin --vain-pallo: pyramidi on
# jo ämpärissä ja vain pallon Mercator-sarja poltetaan uudestaan.
if [ "$SARJAT" = "pallo" ]; then VAIN_PALLO=1; PALLO=1; fi
# YKSI AJO: shardilista on nostotason oma (ks. polta_nostot_ja_pallo).
if [ "$YKSI_AJO" -eq 1 ]; then SARJAT=nostot; PALLO=1; fi

# ============================================================ RESEPTI
#
# PERUSKARTAN RESEPTI 2026-09-25 (omistaja 25.9.2026 klo 00, Raamattu):
# koko maailmalle D2 + C-reliefi + natiivin vektorirannat. Liput ja
# pohjan shardijako ovat YHDESSÄ paikassa (tools/polttoresepti.mjs),
# ja tämä purkaa ne skriptin muuttujiin. Ilman --reseptiä mikään alla
# oleva ei tee mitään, ja poltto on tavulleen entinen.
#
#   - pohja ILMAN rantaviivaa (web piirtää rannan rantatasollaan, natiivi
#     vektorina): --ilman-rantaviivaa on reseptin pohjalippu, joten
#     rantatason shardit ja pallon `"ranta": null` seuraavat entisestä
#     säännöstä (ks. RANTATON POHJA ja polta_pallo);
#   - DEM joka tasolle: GLO-30 (vain E28) ja GLO-90 (muu maailma) NAS:ilta
#     tai --dem/--dem90, lähde valitaan kuten natiivin maastolaatoissa;
#   - pallon sarja Z0-Z9 (lähde pyramidin z0-z8) laatikkosuodattimella.
if [ -n "$RESEPTI" ] && [ "$LAPSI" -eq 0 ]; then
  reseptin_liput="$(node "$JUURI/tools/polttoresepti.mjs" liput "$RESEPTI")" \
    || { echo "VIRHE: --resepti $RESEPTI" >&2; exit 2; }
  eval "$reseptin_liput"
  # Syvä sarja (z9-z10, 26.9.2026) saa samat reseptin liput kuin pohja:
  # muuten z10 olisi eri reseptiä kuin sen alla oleva z8.
  if [ "$VAIN_PALLO" -eq 0 ] && [ "$SARJAT" != "kaikki" ] && [ "$SARJAT" != "syva" ]; then
    echo "VIRHE: --resepti $RESEPTI polttaa koko pohjan (--sarjat kaikki), syvän sarjan" >&2
    echo "(--sarjat syva) tai pelkän pallon sarjan (--sarjat pallo / --vain-pallo)." >&2
    exit 2
  fi
  for kielletty in $R_KIELLETYT; do
    case " $POHJALIPUT $YHTEISLIPUT " in
      *" $kielletty "*)
        echo "VIRHE: $kielletty on reseptin $RESEPTI vastainen (meri ilman käyriä ja" >&2
        echo "vesiviivoitusta, ei rantamustetta). Poista se --pohjaliput/--yhteisliput-riviltä." >&2
        exit 2 ;;
    esac
  done
  [ -n "$DEM" ] || DEM="$DEM_NAS/copernicus-glo30"
  [ -n "$DEM90" ] || DEM90="$DEM_NAS/copernicus-glo90"
  if [ "$SARJAT" = "kaikki" ] || [ "$SARJAT" = "syva" ]; then
    for d in "$DEM" "$DEM90"; do
      [ -d "$d" ] || { echo "VIRHE: DEM-kansio $d puuttuu (NAS irti?)" >&2; exit 2; }
      case "$d" in *" "*) echo "VIRHE: DEM-polussa ei saa olla välilyöntejä: $d" >&2; exit 2 ;; esac
    done
  fi
  YHTEISLIPUT="$R_YHTEISLIPUT${YHTEISLIPUT:+ $YHTEISLIPUT}"
  POHJALIPUT="$R_POHJALIPUT --dem $DEM --dem90 $DEM90${POHJALIPUT:+ $POHJALIPUT}"
  PALLOLIPUT="$R_PALLOLIPUT"
  NOSTOLIPUT="$R_NOSTOLIPUT${NOSTOLIPUT:+ $NOSTOLIPUT}"
  [ "$PALLO_TASOT_ANNETTU" -eq 1 ] || PALLO_TASOT="$R_PALLO_TASOT"
  LAATU="${LAATU:-$R_LAATU}"
  PATINA="${PATINA:-$R_PATINA}"
  # Pohjan rantaviiva pois: sama kytkin kuin --ilman-rantaviivaa, jolla
  # skripti päättää rantatason shardeista ja pallon rantavalinnasta.
  [ "$R_ILMAN_RANTAVIIVAA" -eq 1 ] && ILMAN_RANTAVIIVAA=1
fi

# ============================================================== DELTA
#
# DELTA-POLTTO (Karttaseppä 26.9.2026, omistajan pyyntö Fablen kautta).
# Kun reseptin muutos koskee vain merta tai vain maata, pohjasta
# piirretään vain ne laatat, joissa on vettä (`meri`) tai maata (`maa`)
# — luokitus ja marginaali tools/delta-luokitin.mjs — ja loput kopioidaan
# lähdeversiosta UUTEEN versiopolkuun ämpärin sisällä, kuten paikkaus
# (.github/workflows/generoi-pyramidi.yml, tools/paikkaa-pyramidi.mjs).
# Sarja on julkaisussa tavallinen täysi versio: uusi polku, täysi
# luettelo, ja luettelon `delta`-kenttä kertoo miten se koottiin.
#
# JÄRJESTYS (sama kuin paikkauksessa, ja samasta syystä):
#   1. uuden version polun on oltava tyhjä ämpärissä,
#   2. palvelinkopio lähdeversiosta (pohjan z*-tasot) — KERRAN; merkki
#      lokit/delta-kopio.valmis estää uusinnassa kopion piirrettyjen päälle,
#   3. shardit piirtävät piirrettävät + tarkistusotoksen ja vievät ne
#      `cp`:llä (ei `sync`: se voisi ohittaa samankokoisen laatan),
#   4. todennus: listaus kummastakin versiosta ja paikkaa-pyramidi.mjs
#      vertaa — kopioitujen ja TARKISTUSOTOKSEN on oltava bitilleen lähde,
#      tai luetteloa ei viedä,
#   5. pallo (valinnainen delta: --pallo-delta-lahde) ja vasta sitten
#      luettelo, kuten aina.
if [ -n "$DELTA_LAHDE" ] && [ -z "$DELTA" ] && [ -n "$RESEPTI" ] && [ "$LAPSI" -eq 0 ]; then
  eval "$(node "$JUURI/tools/polttoresepti.mjs" delta "$RESEPTI")"
  DELTA="$R_DELTA_LAJI"
  [ -n "$DELTA" ] || { echo "VIRHE: reseptillä $RESEPTI ei ole deltaEdelliseen-lajia: anna --delta meri|maa" >&2; exit 2; }
  echo "· --delta $DELTA reseptistä $RESEPTI (edeltäjä $R_DELTA_RESEPTI)"
fi
if [ -n "$DELTA" ] || [ -n "$PALLO_DELTA_LAHDE" ]; then
  case "$DELTA" in meri|maa) ;; *) echo "VIRHE: --delta on meri tai maa" >&2; exit 2 ;; esac
  case "$DELTA_TARKISTUS" in ''|[0-9]|[0-9][0-9]) ;; *) echo "VIRHE: --delta-tarkistus on 0-99" >&2; exit 2 ;; esac
  if [ "$VAIN_PALLO" -eq 0 ]; then
    [ -n "$DELTA_LAHDE" ] || { echo "VIRHE: --delta vaatii --delta-lahde <lähdeversio>" >&2; exit 2; }
    case "$SARJAT" in
      kaikki|z0-z7) ;;
      *) echo "VIRHE: --delta koskee koko pohjaa (--sarjat kaikki tai z0-z7)" >&2; exit 2 ;;
    esac
    [ -n "$VERSIO" ] && [ "$VERSIO" != "$DELTA_LAHDE" ] || {
      echo "VIRHE: --delta vaatii UUDEN --versio <v> (≠ --delta-lahde $DELTA_LAHDE):" >&2
      echo "lähdeversion polkuun ei koskaan kirjoiteta (ikuinen välimuisti)." >&2
      exit 2 ; }
    [ -z "$NIMIOVERSIO" ] || { echo "VIRHE: --delta polttaa vain pohjan; nimiötaso omana ajonaan" >&2; exit 2; }
  else
    [ -n "$PALLO_DELTA_LAHDE" ] || { echo "VIRHE: pelkän pallon delta vaatii --pallo-delta-lahde" >&2; exit 2; }
  fi
  if [ -n "$DELTA_LAHDE_KANSIO" ]; then
    [ -d "$DELTA_LAHDE_KANSIO/$DELTA_LAHDE" ] || {
      echo "VIRHE: --delta-lahde-kansio: $DELTA_LAHDE_KANSIO/$DELTA_LAHDE puuttuu" >&2; exit 2; }
    DELTA_LAHDE_KANSIO="$(cd "$DELTA_LAHDE_KANSIO" && pwd)"
  fi
fi

PALLO_MIN="${PALLO_TASOT%%-*}"; PALLO_MAX="${PALLO_TASOT##*-}"
for luku in "$PALLO_MIN" "$PALLO_MAX"; do
  case "$luku" in
    ''|*[!0-9]*) echo "VIRHE: --pallo-tasot on muotoa min-max, esim. 0-8" >&2; exit 2 ;;
  esac
done
[ "$PALLO_MIN" -le "$PALLO_MAX" ] || { echo "VIRHE: --pallo-tasot $PALLO_TASOT" >&2; exit 2; }

# SYVÄT TASOT z9-z10 (Karttaseppä 23.9.2026). Natiivipeli lukee pallon
# Web Mercator -sarjan Z9-Z11, jonka lähteet ovat pyramidin z8-z10
# (tee-pallolaatat lahdetaso Z-1). z9 ja z10 poltetaan VAIN syvälle
# alalle (oletus Ranska), ja niiden rinnevarjo tulee 30 metrin
# Copernicus GLO-30:sta (generoi-laattapyramidi --dem, puuttuva ruutu
# = vanha 1'-aineisto). Laatat menevät OLEMASSA OLEVAN pohjaversion
# alle kuten z8 aikanaan: polut z9/ ja z10/ ovat uusia, eikä mitään
# kirjoiteta vanhan päälle.
#
# LUETTELOA EI VIEDÄ AUTOMAATTISESTI. Luettelo, jossa on z9-z10, on
# turvallinen vasta kun pelin tasokatto (js/laattapyramidi.js
# PELIN_SYVIN_TASO) on tuotannossa — muuten tasokartta valitsisi syvässä
# zoomissa alueen laattoja, joita alueen ulkopuolella ei ole. Luettelo
# kootaan ja tarkistetaan (eheys), ja sen vienti on erillinen teko.
#
# PALLON SYVÄ SARJA (--pallo --pallo-tasot 9-11) menee OMAAN kansioonsa
# (--pallotunniste), eikä pelin sarjan laatat.json:iin kosketa: sen
# tasot.max on selaimen pallon katto. Lähteet luetaan ämpäristä (z8 on
# siellä jo koko maailmalle), joten syvä pallosarja vaatii, että z9-z10
# on viety (tai --pallon-lahde <kansio>).
case "$SYVA_ALUE" in
  *[!0-9.,-]*|'') echo "VIRHE: --syva-alue on muotoa lon0,lat0,lon1,lat1" >&2; exit 2 ;;
esac
# SYVÄ LAATTALISTA (--syva-laatat, 26.9.2026): suorakaiteen sijaan tarkka
# z10-laattajoukko (tools/tee-syva-laatat.mjs), esim. kaupungit ±1° + maat.
# SYVA_LIPPU on se, mikä generaattorille annetaan kaikissa kolmessa
# kohdassa (kaistat, shardit, luettelo), ja SYVA_TUNNUS erottaa ajot.
if [ -n "$SYVA_LAATAT" ]; then
  [ -s "$SYVA_LAATAT" ] || { echo "VIRHE: --syva-laatat $SYVA_LAATAT puuttuu" >&2; exit 2; }
  SYVA_LAATAT="$(cd "$(dirname "$SYVA_LAATAT")" && pwd)/$(basename "$SYVA_LAATAT")"
  case "$SYVA_LAATAT" in *" "*) echo "VIRHE: --syva-laatat-polussa ei saa olla välilyöntejä" >&2; exit 2 ;; esac
  SYVA_LIPPU="--syva-laatat $SYVA_LAATAT"
  SYVA_TUNNUS="laatat:$(shasum -a 256 "$SYVA_LAATAT" | cut -c1-16)"
else
  SYVA_LIPPU="--syva-alue $SYVA_ALUE"
  SYVA_TUNNUS="$SYVA_ALUE"
fi
if [ "$SARJAT" = "syva" ]; then
  [ -n "$DEM" ] || { echo "VIRHE: --sarjat syva vaatii --dem <GLO-30-kansio>" >&2; exit 2; }
  [ -d "$DEM" ] || { echo "VIRHE: --dem $DEM ei ole kansio" >&2; exit 2; }
  DEM="$(cd "$DEM" && pwd)"
  case "$DEM" in *" "*) echo "VIRHE: --dem-polussa ei saa olla välilyöntejä" >&2; exit 2 ;; esac
  if [ "$LUETTELON_VIENTI" -eq 1 ] && [ "$LAPSI" -eq 0 ]; then
    echo "· --sarjat syva: luettelo kootaan mutta EI viedä (PELIN_SYVIN_TASO ensin tuotantoon)"
  fi
  LUETTELON_VIENTI=0
fi
# Syvä pallosarja (Z9+) on aina alueen sarja. OLETUSALA ON SYVÄÄ ALAA
# 0,4° KAPEAMPI joka reunalta: tee-pallolaatat ottaa jokaisen alaa
# LEIKKAAVAN Mercator-laatan, ja Z10-laatta (0,35° leveä) ulottuu alan
# reunan yli. Jos sen lähde (z9) puuttuu reunan takana, puuttuva osa
# täytettäisiin merisävyllä — kaistale merta keskellä maata. Kavennus
# takaa, että jokaisen syvän pallolaatan jokainen pikseli on poltetulla
# alalla (z9-laatta ulottuu alan yli 0-0,53°, pallolaatta 0-0,35°).
if [ -z "$PALLO_ALUE" ] && [ -z "$SYVA_LAATAT" ] && { [ "$SARJAT" = "syva" ] || [ "$PALLO_MIN" -ge 9 ]; }; then
  PALLO_ALUE="$(echo "$SYVA_ALUE" | awk -F, '{ printf "%g,%g,%g,%g", $1 + 0.4, $2 + 0.4, $3 - 0.4, $4 - 0.4 }')"
fi

# RANTATON POHJA ON KOKO PYRAMIDIN UUSINTAPOLTTO.
#
# Pohjalaattojen sisältö muuttuu (rantaviiva pois), joten polku on
# uusi: vanhan version alle ei koskaan kirjoiteta eri sisältöä. Ja
# koska pohjan versio vaihtuu, lepokerroksen versiovahti (js/pallo.js
# lepokerroksenKerrokset) sammuttaa kerroksen, kunnes pallon oma sarja
# on poltettu samasta versiosta — siksi --pallo on pakollinen.
# DELTA EI POLTA RANTATASOA (pohja on jo rannaton, rantataso jää luettelon
# versioonsa), joten rantaversiota ei vaadita.
if [ "$ILMAN_RANTAVIIVAA" -eq 1 ] && [ -z "$DELTA" ] && ! { [ -n "$RESEPTI" ] && [ "$VAIN_PALLO" -eq 1 ]; }; then
  case "$SARJAT" in
    # syva: saman rannattoman pohjan z9-z10 omaan versioonsa (26.9.2026).
    kaikki|z0-z7|syva) ;;
    *) echo "VIRHE: --ilman-rantaviivaa vaatii --sarjat kaikki (tai z0-z7, syva):" >&2
       echo "pohjan sisältö muuttuu, joten koko pyramidi on poltettava." >&2
       exit 2 ;;
  esac
  [ -n "$RANTAVERSIO" ] || {
    echo "VIRHE: --ilman-rantaviivaa vaatii --rantaversio <v> — rantaviivan" >&2
    echo "muste menee omaan versiopolkuunsa <rantaversio>/ranta/z..." >&2
    exit 2 ; }
  [ -n "$VERSIO" ] || {
    echo "VIRHE: --ilman-rantaviivaa vaatii uuden --versio <v>: rannaton pohja" >&2
    echo "on eri kuva kuin ämpärissä oleva, eikä sitä kirjoiteta sen päälle." >&2
    exit 2 ; }
fi

# ------------------------------------------------------------- esitarkistus
#
# Ytimet: macOSissa ei ole nprocia. sysctl ensin, nproc varalle, ja
# lopuksi neljä — mieluummin hidas ajo kuin kaatuva.
ytimia () {
  if command -v sysctl >/dev/null 2>&1 && sysctl -n hw.ncpu >/dev/null 2>&1; then
    sysctl -n hw.ncpu
  elif command -v nproc >/dev/null 2>&1; then
    nproc
  else
    echo 4
  fi
}
[ -n "$YTIMET" ] || YTIMET="$(ytimia)"

# PALLON SARJAA EI AJETA YHDELLÄ YTIMELLÄ (omistaja 7.9.2026: "Miksi vain
# yksi ydin?"). Osia on oletuksena kolme kertaa ytimet, jotta kuorma
# tasaantuu: pallon laatat ovat eri hintaisia (napojen täytelaatta on
# nopea, mantereen reunalaatta hidas), ja xargs antaa vapautuvalle
# ytimelle aina seuraavan osan.
[ -n "$PALLO_OSIA" ] || PALLO_OSIA=$((YTIMET * 3))
case "$PALLO_OSIA" in
  ''|*[!0-9]*) echo "VIRHE: --pallo-osia on kokonaisluku" >&2; exit 2 ;;
esac
if [ "$PALLO_OSIA" -lt 2 ] && [ "$YTIMET" -gt 1 ]; then
  echo "VIRHE: pallon sarjaa ei ajeta yhtenä prosessina $YTIMET ytimen koneella." >&2
  echo "Se maksoi 7.9.2026 uusintapoltossa kolme tuntia. Anna --pallo-osia N" >&2
  echo "(oletus ytimet × 3) tai --ytimet 1, jos yksi ydin on tarkoitus." >&2
  exit 2
fi

vaadi () {
  command -v "$1" >/dev/null 2>&1 || {
    echo "VIRHE: $1 puuttuu polusta. $2" >&2; exit 1; }
}

tarkista_node () {
  vaadi node "Asenna: brew install node (vähintään 22)."
  local v
  v="$(node -p 'process.versions.node.split(".")[0]')"
  [ "$v" -ge 22 ] || { echo "VIRHE: node $v — pyramidi vaatii vähintään 22." >&2; exit 1; }
}

esitarkistus () {
  tarkista_node
  vaadi curl "Kuuluu macOSiin."

  # Riippuvuudet: sama kuin työnkulussa (npm install + Playwrightin
  # Chromium). Chromium on piirtomoottorin ja patinapassin kangas.
  if [ ! -d "$JUURI/node_modules/playwright" ]; then
    echo "· npm install (playwright)"
    (cd "$JUURI" && npm install --no-fund --no-audit)
  fi
  if [ -z "${PW_CHROMIUM:-}" ] || [ ! -x "${PW_CHROMIUM:-/ei/ole}" ]; then
    PW_CHROMIUM="$(etsi_chromium)"
    if [ -z "$PW_CHROMIUM" ]; then
      echo "· npx playwright install chromium"
      (cd "$JUURI" && npx playwright install chromium)
      PW_CHROMIUM="$(etsi_chromium)"
    fi
  fi
  [ -n "$PW_CHROMIUM" ] || { echo "VIRHE: Chromiumia ei löydy." >&2; exit 1; }
  export PW_CHROMIUM
  echo "· chromium $PW_CHROMIUM"

  # Korkeusaineisto (3′) tulee reposta, ei verkosta — omistajan päätös
  # 30.8.2026, ks. tools/korkeusaineisto/LUEMINUT.md.
  [ -f "$JUURI/tools/korkeusaineisto/etopo-3kaariminuuttia.bin.gz" ] \
    || { echo "VIRHE: tools/korkeusaineisto/etopo-3kaariminuuttia.bin.gz puuttuu." >&2; exit 1; }

  hae_aineisto
  [ "$KORKEUS" = "3" ] || hae_korkeuspalat
}

etsi_chromium () {
  # macOS: chrome-mac/Chromium.app/Contents/MacOS/Chromium,
  # Linux: chrome-linux/chrome. Funktio palauttaa AINA nollan (tyhjä
  # tuloste = ei löytynyt), koska kutsu on sijoituksen sisällä ja
  # `set -e` kaataisi ajon muuten juuri siinä tilanteessa, jota varten
  # asennusvaihe on olemassa.
  local p f
  for p in "$HOME/Library/Caches/ms-playwright" "$HOME/.cache/ms-playwright" /opt/pw-browsers; do
    [ -d "$p" ] || continue
    # Playwright 1.5x asentaa macOS:lle "Chrome for Testing" -sovelluksen
    # (chromium-NNNN/chrome-mac-arm64/Google Chrome for Testing.app/…) ja
    # erikseen kevyen chrome-headless-shellin; vanhemmat Chromium.app.
    f="$(find "$p" -maxdepth 6 -type f \( -name 'Chromium' -o -name 'Google Chrome for Testing' -o -name 'chrome-headless-shell' -o -name 'chrome' \) 2>/dev/null | grep -v -i 'headless' | head -1)"
    [ -n "$f" ] || f="$(find "$p" -maxdepth 6 -type f -name 'chrome-headless-shell' 2>/dev/null | head -1)"
    if [ -n "$f" ]; then echo "$f"; return 0; fi
  done
  if [ -x /opt/pw-browsers/chromium ]; then echo /opt/pw-browsers/chromium; fi
  return 0
}

# Natural Earth samoista osoitteista kuin työnkulun aineistojobi.
# Välimuisti on ULOS/ne-data, jota ei committoida (.gitignore).
hae_aineisto () {
  # Oma --data-kansio on jo paikallaan (GSHHG-ranta: tools/gshhs-meri.mjs).
  [ "$DATA" = "$ULOS/ne-data" ] || return 0
  mkdir -p "$ULOS/ne-data"
  local f
  for f in ne_10m_ocean ne_10m_lakes; do
    if [ -s "$ULOS/ne-data/$f.geojson" ]; then continue; fi
    echo "· nouda $f.geojson"
    curl -sSL --retry 3 --max-time 600 -o "$ULOS/ne-data/$f.geojson" \
      "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$f.geojson"
    [ -s "$ULOS/ne-data/$f.geojson" ] || { echo "VIRHE: $f.geojson jäi tyhjäksi." >&2; exit 1; }
  done
}

# 1′-KORKEUSPALAT KERRAN, EI SHARDIA KOHTI.
#
# Työnkulussa jokainen shardi kopioi omat palansa ämpäristä, koska
# ajokoneet ovat eri koneita. Täällä on yksi kone ja kymmeniä shardeja,
# joten palat noudetaan KERRAN julkisesta osoitteesta (ei avaimia) ja
# jaetaan kaikille `--korkeuspalat`-kansiona: itse poltossa ei ole
# yhtään verkkopyyntöä, aivan kuten työnkulussa.
hae_korkeuspalat () {
  local kansio="$ULOS/korkeuspalat"
  local lista="$ULOS/palat.txt"
  mkdir -p "$kansio"
  if [ ! -s "$lista" ]; then
    node "$JUURI/tools/generoi-laattapyramidi.mjs" "$ULOS/palalista" \
      --tasoja 9 --tasot 8 --kaariminuutit 1 --vain-palat "$lista" >/dev/null
  fi
  # Puuttuvat (tai tyhjät) palat noudetaan; olemassa olevat ohitetaan,
  # joten keskeytynyt nouto jatkuu siitä mihin jäi.
  local puuttuvat="$ULOS/palat-puuttuu.txt"
  : > "$puuttuvat"
  while read -r nimi; do
    [ -s "$kansio/$nimi.bin.gz" ] || echo "$nimi" >> "$puuttuvat"
  done < "$lista"
  if [ -s "$puuttuvat" ]; then
    echo "· nouda 1′-korkeuspalat ($(wc -l < "$puuttuvat" | tr -d ' ') kpl, ~350 kt/kpl)"
    # `xargs -a` on GNU-laajennos, jota macOSin xargs ei tunne — lista
    # tulee siksi vakiosyötteestä. Sama koskee koko ajon xargsia alempana.
    xargs -P 8 -I{} curl -sSL --retry 3 --max-time 300 \
      -o "$kansio/{}.bin.gz" \
      "https://media.matkakirja.app/julisteet/korkeus/1min/{}.bin.gz" \
      < "$puuttuvat"
  fi
  local vika=0
  while read -r nimi; do
    [ -s "$kansio/$nimi.bin.gz" ] || { echo "VIRHE: pala $nimi puuttuu" >&2; vika=1; }
  done < "$lista"
  [ "$vika" -eq 0 ] || exit 1
}

# ------------------------------------------------------- ämpärin luettelo
#
# Oletusasetukset luetaan ÄMPÄRIN NYKYISESTÄ LUETTELOSTA eikä arvata:
# z8 kirjoitetaan olemassa olevien versioiden alle, ja jos laatu tai
# patina eroaisi, uudet laatat erottuisivat silmällä naapureistaan
# (sama perustelu kuin paikkausajolla, generoi-pyramidi.yml).
# POLTTO_LUETTELO_URL vain testeille (tests/peruskartta-resepti.test.mjs:
# --lista ilman verkkoa ajokansioon kylvetyllä luettelolla).
LUETTELO_URL="${POLTTO_LUETTELO_URL:-https://media.matkakirja.app/julisteet/pyramidi/pyramidi.json}"
lue_ampari () {
  local t="$ULOS/ampari-luettelo.json"
  # VANHENTUNUT VÄLIMUISTI (24.9.2026): ajokansioon jäänyt luettelo on
  # jatkoajon tuki (samat versiot), mutta syvä sarja vei z9-z10:n väärän
  # version polkuun, koska kuiva-ajo oli tallentanut luettelon ennen kuin
  # ämpärin pohja vaihtui. Jos ämpärin versio on eri kuin välimuistin,
  # pysähdytään: uusi ajokansio tai välimuistin poisto on tietoinen valinta.
  if [ -s "$t" ]; then
    local tuore; tuore="$(mktemp)"
    if curl -sSL --retry 3 --max-time 120 -o "$tuore" "$LUETTELO_URL" && [ -s "$tuore" ]; then
      local vanha uusi
      vanha="$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).versio ?? "")' "$t")"
      uusi="$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).versio ?? "")' "$tuore")"
      if [ "$vanha" != "$uusi" ]; then
        echo "VIRHE: ajokansion ämpäriluettelo on vanhentunut ($vanha, ämpärissä nyt $uusi)." >&2
        echo "Poista $t (uusi ajo ämpärin nykyisellä pohjalla) tai jatka vanhaa ajoa tietoisesti uudessa kansiossa." >&2
        rm -f "$tuore"; exit 1
      fi
    fi
    rm -f "$tuore"
  fi
  [ -s "$t" ] || curl -sSL --retry 3 --max-time 120 -o "$t" "$LUETTELO_URL" || true
  [ -s "$t" ] || { echo "VIRHE: ämpärin pyramidi.jsonia ei saatu ($LUETTELO_URL)." >&2; exit 1; }
  node -e '
    const j = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
    const rivit = [
      ["A_VERSIO", j.versio ?? ""],
      ["A_VIIVAVERSIO", j.viivataso?.versio ?? j.versio ?? ""],
      ["A_NOSTOVERSIO", j.nostotaso?.versio ?? j.versio ?? ""],
      // Tyhjä, jos ämpärissä EI ole rantatasoa: silloin rantaviiva on
      // pohjalaatoissa eikä luetteloon saa kirjoittaa rantataso-kenttää,
      // joka lupaisi pelille laattoja joita ei ole.
      ["A_RANTAVERSIO", j.rantataso?.versio ?? ""],
      ["A_LAATU", j.laatu ?? 0.9],
      ["A_PATINA", j.patina ?? "kevyt"],
      ["A_PIIRIT", (j.viivataso?.piirit ?? true) ? "kylla" : "ei"],
      ["A_TASOT", (j.tasot ?? []).map((t) => t.z).join(" ")],
      // Pohjan rantaviiva (syvä sarja jatkaa samaa pohjaa, ks. SYVÄT TASOT).
      ["A_POHJA_RANTA", j.pohja?.rantaviiva === false ? "ei" : "kylla"],
      // Kohdemaan nostotaso ilman nimiöitä (nimiot: false, ks. NOSTOT ILMAN NIMIÖITÄ).
      ["A_NOSTOT_ILMAN_NIMIOITA", Object.values(j.nostotasot ?? {}).some((k) => k?.nimiot === false) ? 1 : 0],
    ];
    for (const [k, v] of rivit) console.log(`${k}=${JSON.stringify(String(v))}`);
  ' "$t"
}

# ----------------------------------------------------------- shardilista
#
# Sama jako kuin työnkulussa, z8:aan laajennettuna. Kaistarajat ovat
# LOHKORAJOILLA (sarake jaollinen neljällä): aluerajaus asteilla
# katkaisisi lohkon keskeltä, jolloin lohko piirretään kokonaan mutta
# puolet heitetään pois (mitattuna 62 % hukkaa).
#
# z8 on 338 saraketta. Kaista on neljä saraketta eli tasan yksi lohko,
# jolloin shardeja on 85 — enemmän kuin kaksi kertaa ytimet vielä
# 42-ytimisellä koneella, ja kuorma tasaantuu itsestään, koska xargs
# antaa vapautuvalle ytimelle aina seuraavan kaistan.
#
# HUOM `--tasoja 9`. Kaista tulkitaan aina SYVIMMÄN tason sarakkeina,
# joten z8-shardi on ajettava yhdeksällä tasolla; muuten kaistan
# viimeinen z8-sarake jäisi jokaisesta shardista piirtämättä. z0-z7-
# shardit ajetaan ilman sitä eli täsmälleen työnkulun argumenteilla.
Z8_SARAKKEITA=338
Z8_KAISTA=4

# SYVIEN TASOJEN KAISTAT (23.9.2026). Syvä ala kattaa vain osan z10:n
# 1350 sarakkeesta, joten kaistat lasketaan alasta eikä koko tasosta:
# generaattorin oma työlista (--vain-lista) kertoo alan z10-sarakkeet,
# jolloin kaista ja luettelon bittikartta tulevat samasta geometriasta.
# Tulos välimuistiin (lapsiprosessit kutsuvat shardit-funktiota joka
# kerta), avaimena ala. Rivi: "<ala> <ensimmäinen> <viimeinen>".
#
# Kaistat alkavat kahdeksalla jaollisesta sarakkeesta: z10-kaista (4)
# on silloin tasan yksi z10-lohko ja z9-kaista (8 z10-saraketta = 4
# z9-saraketta) tasan yksi z9-lohko, eikä yksikään lohko jakaudu kahdelle
# shardille.
SYVA_KAISTA=4
syva_sarakkeet () {
  local valimuisti="$ULOS/syva-sarakkeet.txt" rivi
  if [ -s "$valimuisti" ]; then
    rivi="$(cat "$valimuisti")"
    if [ "${rivi%% *}" = "$SYVA_TUNNUS" ]; then echo "${rivi#* }"; return 0; fi
  fi
  node "$JUURI/tools/generoi-laattapyramidi.mjs" "$ULOS/syva-lista" \
    --tasoja 11 --tasot 10 $SYVA_LIPPU --vain-lista >/dev/null
  rm -f "$ULOS/syva-sarakkeet-lista.txt" # uusi ala = uusi sarakelista (ks. TYHJÄT KAISTAT POIS)
  rivi="$(node -e '
    const j = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
    if (!j.laatat.length) process.exit(1);
    // Silmukka, ei Math.min(...s): maakuntalista (270 000 laattaa) ylitti pinon.
    let a = Infinity, b = -Infinity;
    for (const l of j.laatat) { if (l[1] < a) a = l[1]; if (l[1] > b) b = l[1]; }
    console.log(`${Math.floor(a / 8) * 8} ${b}`);
  ' "$ULOS/syva-lista/laatat.json")" || { echo "VIRHE: syvällä alalla $SYVA_TUNNUS ei ole z10-laattoja" >&2; return 1; }
  echo "$SYVA_TUNNUS $rivi" > "$valimuisti"
  echo "$rivi"
}

# NOSTOTASON SHARDIT MAITTAIN (18.9.2026, Raamattu PAATOKSET 34
# kohta 17 d: "muiden maiden nostot piiloon").
#
# Nostotaso ei ole enää yksi maailmanlaajuinen laatasto vaan
# maakohtainen (<nostoversio>/nostot/<ISO>/z...), koska naapurimaan
# laattaan poltettu muste kuulsi kerman läpi eikä kerros voi piilottaa
# poltettua. Maalista tulee SAMASTA funktiosta, josta merkitkin
# (tools/nostomaat.mjs -> tools/fokuskartta/nostot.mjs keraaNostot) —
# käsin kirjoitettu lista ehtisi eriytyä, ja listalta pudonneen maan
# nostot jäisivät polttamatta.
#
# Yksi maa on pieni ajo (kymmeniä laattoja), ja shardit menevät
# rinnakkain ytimille kuten ennenkin.
NOSTOMAAT_VALIMUISTI=""
nostomaat () {
  if [ -z "$NOSTOMAAT_VALIMUISTI" ]; then
    NOSTOMAAT_VALIMUISTI="$(node "$JUURI/tools/nostomaat.mjs" --rivi)"
  fi
  echo "$NOSTOMAAT_VALIMUISTI"
}

# Emittoi nostoshardit yhdelle tasovälille kaikille maille.
# $1 = shardin nimen etuliite, $2 = tasoargumentit, $3 = nostoarg
nostoshardit () {
  local etuliite="$1" tasot="$2" nostoarg="$3" iso
  for iso in $(nostomaat); do
    echo "$etuliite-$iso|$tasot $nostoarg --nostomaa $iso"
  done
}

# RESEPTIN POHJASHARDIT (nimi|argumentit) tools/polttoresepti.mjs:stä,
# välimuistiin: lapsiprosessit kutsuvat shardit-funktiota joka kerta.
RESEPTIN_SHARDIT=""
reseptin_shardit () {
  if [ -z "$RESEPTIN_SHARDIT" ]; then
    RESEPTIN_SHARDIT="$(node "$JUURI/tools/polttoresepti.mjs" shardit "$RESEPTI" --korkeus "$KORKEUS")" || return 1
  fi
  echo "$RESEPTIN_SHARDIT"
}

shardit () {
  # HAHMOTELMAT JÄÄVÄT ELÄVIKSI (Fablen päätös 20.9.2026; erät L ja M,
  # docs/raportit/viesti-fable-nostotaso-poltto-20260919.md).
  #
  # Hahmotelmapakkojen nostot (EU-maat ym.) EIVÄT kuulu laattaan: jos ne
  # poltetaan, sama merkki piirtyy kahdesti tai kortti ja visa jäävät
  # poltetun musteen alle. Maakohtaiset erät on siksi ajettu käsin
  # lipulla `--ilman-hahmotelmia`, mutta tämä skripti ei maininnut
  # hahmotelmia lainkaan — ja 20.9.2026 klo 02.36 alkanut ajo poltti ne
  # mukaan, jolloin koko nostoversio (2026-09-20-nostot) oli kelvoton.
  # Lippu on nyt OLETUS, ja hahmotelmien poltto vaatii `--hahmotelmat`.
  local nostoarg="--nostotaso --nostoversio $NOSTOVERSIO"
  [ "$HAHMOTELMAT" -eq 0 ] && nostoarg="$nostoarg --ilman-hahmotelmia"
  local viivaarg="--viivataso --viivaversio $VIIVAVERSIO"
  [ "$PIIRIT" = "ei" ] && viivaarg="$viivaarg --eipiirit"
  # RANTATASO (omistaja 6.9.2026 ilta): rantaviiva pois pohjasta omalle
  # laapinaekyvaelle tasolleen, jotta pallon vektoriviiva (V1-V3) on
  # ainoa rantaviiva pallolla. Pohjashardit saavat --ilman-rantaviivaa ja
  # rantataso omat shardinsa; jako on sama kuin viivatasolla, koska
  # laattoja on saman verran (z0-z7 4 992, z8 7 104).
  local rantaarg="--rantataso --rantaversio $RANTAVERSIO"
  local pohjaarg=""
  [ "$ILMAN_RANTAVIIVAA" -eq 1 ] && pohjaarg=" --ilman-rantaviivaa"
  # Meriresepti ja kerroskohtaiset lisäliput (ks. ohje). Yhteiset liput
  # annetaan shardin_yritys-funktiossa, jotta myös luettelo saa ne.
  [ -n "$POHJALIPUT" ] && pohjaarg="$pohjaarg $POHJALIPUT"
  # DELTA: pohjashardit piirtävät vain lajinsa laatat (ks. DELTA).
  if [ -n "$DELTA" ]; then
    pohjaarg="$pohjaarg --delta $DELTA --delta-lahde $DELTA_LAHDE"
    [ -n "$DELTA_TARKISTUS" ] && pohjaarg="$pohjaarg --delta-tarkistus $DELTA_TARKISTUS"
  fi
  [ -n "$VIIVALIPUT" ] && viivaarg="$viivaarg $VIIVALIPUT"
  [ -n "$RANTALIPUT" ] && rantaarg="$rantaarg $RANTALIPUT"
  [ -n "$NOSTOLIPUT" ] && nostoarg="$nostoarg $NOSTOLIPUT"
  # UUSI NOSTO- TAI VIIVAVERSIO POLTTAA KOKO KERROKSEN, EI VAIN z8:AA.
  #
  # Luettelon `nostotaso.nostot` (tunnus -> tiiviste) lasketaan aina
  # NYKYISESTÄ reposta, ja peli vaientaa elävästä kerroksesta jokaisen
  # merkin, jonka se löytää sieltä (js/laattapyramidi.js
  # nostoOnPoltettu) — riippumatta zoomtasosta. Jos repoon on tullut
  # merkkejä sen jälkeen kun nykyiset nostolaatat poltettiin, uusi
  # luettelo lupaisi ne poltetuiksi myös tasoilla z5-z7, joiden
  # laatoissa niitä ei ole: merkit katoaisivat kartalta kokonaan.
  # Siksi uusi nostoversio polttaa z5-z8 yhtenä eränä. Sama koskee
  # viivatasoa (rajat ja reitit).
  case "$SARJAT" in
    z8)
      if [ "$NOSTOVERSIO" != "${A_NOSTOVERSIO:-$NOSTOVERSIO}" ]; then
        nostoshardit "nosto-z5-z7" "--tasot 5-7" "$nostoarg"
      fi
      if [ "$VIIVAVERSIO" != "${A_VIIVAVERSIO:-$VIIVAVERSIO}" ]; then
        echo "viiva-z0-z7|--tasot 0-7 $viivaarg"
      fi
      ;;
  esac
  # PELKKÄ NOSTOTASO (--sarjat nostot / --nostot-ja-pallo): sama jako kuin
  # täyden polton nostoshardeilla, mutta ilman pohjaa ja viivoja. Uusi
  # nostoversio polttaa koko kerroksen z5-z8 (ks. yllä).
  case "$SARJAT" in
    nostot)
      nostoshardit "nosto-z5-z7" "--tasot 5-7" "$nostoarg"
      nostoshardit "nosto-z8" "--tasoja 9 --tasot 8" "$nostoarg"
      ;;
  esac
  case "$SARJAT" in
    z0-z7|kaikki)
      if [ -n "$RESEPTI" ]; then
        # RESEPTIN POHJA z0-z8 TASOITTAIN JA DEM-KAISTOITTAIN (ks.
        # tools/polttoresepti.mjs DEM-KAISTAJAKO): jokainen taso tarvitsee
        # oman DEM-ruudukkonsa, ja z5-z8 jaetaan kaistoiksi, jotta
        # ruudukko pysyy ~330 Mt:ssä shardia kohti. z8 on mukana tässä,
        # joten alempi z8-silmukka ohitetaan reseptillä.
        reseptin_shardit | while IFS='|' read -r n a; do echo "$n|$a$pohjaarg"; done
      else
      echo "z0-z6|--tasot 0-6 --kaariminuutit 3$pohjaarg"
      echo "z7a|--tasot 7 --sarakkeet 0-43 --kaariminuutit $KORKEUS$pohjaarg"
      echo "z7b|--tasot 7 --sarakkeet 44-87 --kaariminuutit $KORKEUS$pohjaarg"
      echo "z7c|--tasot 7 --sarakkeet 88-131 --kaariminuutit $KORKEUS$pohjaarg"
      echo "z7d|--tasot 7 --sarakkeet 132-168 --kaariminuutit $KORKEUS$pohjaarg"
      fi
      # DELTA POLTTAA VAIN POHJAN: viiva-, nosto- ja rantataso jäävät
      # luettelon versioihinsa (niiden laatat eivät riipu pohjasta).
      if [ -z "$DELTA" ]; then
      echo "viiva-z0-z7|--tasot 0-7 $viivaarg"
      [ "$ILMAN_NOSTOJA" -eq 0 ] && nostoshardit "nosto-z5-z7" "--tasot 5-7" "$nostoarg"
      [ "$ILMAN_RANTAVIIVAA" -eq 1 ] && echo "ranta-z0-z7|--tasot 0-7 $rantaarg"
      fi
      # NIMIÖTASO (omistajan vedos 20.9.2026): merten ja maakuntien
      # 1873-nimet, kompassiruusut ja laivat omalle läpinäkyvälle
      # tasolleen z4–z8. Laattoja on vähän (vain nimiölliset), joten
      # yksi shardi riittää; luettelon nimiotaso-kenttä kootaan sen
      # pyramidi.jsonista (kokoa_nimiotaso).
      if [ -n "$NIMIOVERSIO" ] && [ "$ILMAN_NIMIOITA" -eq 0 ]; then
        local nimioarg="--nimiotaso --nimioversio $NIMIOVERSIO"
        [ -n "$NIMIOT" ] && nimioarg="$nimioarg --nimiot $NIMIOT"
        [ -n "$NIMIOLIPUT" ] && nimioarg="$nimioarg $NIMIOLIPUT"
        echo "nimio-$NIMIOVERSIO|--tasoja 9 --tasot 4-8 $nimioarg"
      fi
      ;;
  esac
  case "$SARJAT" in
    syva)
      # z10 lohko kerrallaan, z9 lohko kerrallaan (kaksi z10-lohkoa).
      # Syvä taso on oma piirtoajonsa, koska DEM-ruudukon väli on tason
      # pikseli (generoi-laattapyramidi.mjs DEM_KAYTOSSA).
      local sarakkeet eka vika a b n
      sarakkeet="$(syva_sarakkeet)" || return 1
      eka="${sarakkeet% *}"; vika="${sarakkeet#* }"
      local syvaarg="--tasoja 11 $SYVA_LIPPU --dem $DEM --kaariminuutit $KORKEUS$pohjaarg"
      # TYHJÄT KAISTAT POIS (26.9.2026): laattalistan (--syva-laatat) kaistoista
      # iso osa on tyhjiä, ja tyhjänkin shardin alustus (1′-ruudukko, DEM-ikkuna)
      # vei ~12 min prosessoria. Kaista ajetaan vain, jos siinä on z10-sarake;
      # numerointi pysyy paikan mukaisena, joten valmis-merkit säilyvät.
      local sarakelista="$ULOS/syva-sarakkeet-lista.txt"
      [ -s "$sarakelista" ] || node -e '
        const j = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
        console.log([...new Set(j.laatat.map((l) => l[1]))].sort((x, y) => x - y).join("\n"));
      ' "$ULOS/syva-lista/laatat.json" > "$sarakelista"
      kaistalla () { awk -v a="$1" -v b="$2" '$1 >= a && $1 <= b { l = 1; exit } END { exit !l }' "$sarakelista"; }
      a="$eka"; n=1
      while [ "$a" -le "$vika" ]; do
        b=$((a + SYVA_KAISTA - 1))
        kaistalla "$a" "$b" && printf 'syva-z10-%03d|--tasot 10 --sarakkeet %s-%s %s\n' "$n" "$a" "$b" "$syvaarg"
        a=$((b + 1)); n=$((n + 1))
      done
      a="$eka"; n=1
      while [ "$a" -le "$vika" ]; do
        b=$((a + SYVA_KAISTA * 2 - 1))
        kaistalla "$a" "$b" && printf 'syva-z9-%03d|--tasot 9 --sarakkeet %s-%s %s\n' "$n" "$a" "$b" "$syvaarg"
        a=$((b + 1)); n=$((n + 1))
      done
      ;;
  esac
  case "$SARJAT" in
    z8|kaikki)
      local a=0 b n=1
      while [ -z "$RESEPTI" ] && [ "$a" -lt "$Z8_SARAKKEITA" ]; do
        b=$((a + Z8_KAISTA - 1))
        [ "$b" -ge "$Z8_SARAKKEITA" ] && b=$((Z8_SARAKKEITA - 1))
        printf 'z8-%03d|--tasoja 9 --tasot 8 --sarakkeet %s-%s --kaariminuutit %s%s\n' \
          "$n" "$a" "$b" "$KORKEUS" "$pohjaarg"
        a=$((b + 1)); n=$((n + 1))
      done
      # Viivataso z8 on 8 680 laattaa ja nostotaso z8 2 075 — pelkkää
      # läpinäkyvää mustetta ilman aineistoa, mutta kaistoitettuna nekin
      # jakautuvat ytimille. (Delta: ei kerroksia, ks. yllä.)
      [ -n "$DELTA" ] && return 0
      a=0; n=1
      while [ "$a" -lt "$Z8_SARAKKEITA" ]; do
        b=$((a + Z8_KAISTA * 8 - 1))
        [ "$b" -ge "$Z8_SARAKKEITA" ] && b=$((Z8_SARAKKEITA - 1))
        printf 'viiva-z8-%02d|--tasoja 9 --tasot 8 --sarakkeet %s-%s %s\n' "$n" "$a" "$b" "$viivaarg"
        a=$((b + 1)); n=$((n + 1))
      done
      [ "$ILMAN_NOSTOJA" -eq 0 ] && nostoshardit "nosto-z8" "--tasoja 9 --tasot 8" "$nostoarg"
      if [ "$ILMAN_RANTAVIIVAA" -eq 1 ]; then
        a=0; n=1
        while [ "$a" -lt "$Z8_SARAKKEITA" ]; do
          b=$((a + Z8_KAISTA * 8 - 1))
          [ "$b" -ge "$Z8_SARAKKEITA" ] && b=$((Z8_SARAKKEITA - 1))
          printf 'ranta-z8-%02d|--tasoja 9 --tasot 8 --sarakkeet %s-%s %s\n' "$n" "$a" "$b" "$rantaarg"
          a=$((b + 1)); n=$((n + 1))
        done
      fi
      ;;
  esac
}

# ------------------------------------------------- shardin tilatiedosto
#
# Yksi rivi per kenttä, avain=arvo. Kirjoitus on ATOMINEN (tmp + mv),
# koska taustavahti lukee tiedostoa samalla kun shardi kirjoittaa sitä:
# puolikas tiedosto olisi puolikas raportti.
tila_kirjoita () {
  local nimi="$1" tila="$2" tehty="$3" kaikki="$4" alkoi="$5" yritys="$6" loki="$7"
  local polku="$ULOS/lokit/$nimi.tila"
  printf 'shardi=%s\ntila=%s\ntehty=%s\nkaikki=%s\nalkoi=%s\npaivitetty=%s\nyritys=%s\nloki=%s\n' \
    "$nimi" "$tila" "$tehty" "$kaikki" "$alkoi" "$(date +%s)" "$yritys" "$loki" \
    > "$polku.tmp" && mv "$polku.tmp" "$polku"
}

# EDISTYS SHARDIN OMASTA LOKISTA JA LEVYLTÄ.
#
# Työlistan koon tietää vain piirtoprosessi, ja se tulostaa sen itse:
# pyramidi kirjoittaa "laattoja 123/824" rivinalkuun palaavalla \r:llä
# joka laatan jälkeen, pallo rivin "500/1234 laattaa (…)" viidensadan
# välein ja otsikossaan "… 341 laattaa → <kansio>". Tehtyjen määrä
# otetaan kummasta tahansa suuremmasta, koska pallon loki on karkea:
# levyllä olevat tiedostot kertovat tahdin niiden viidensadan välissä.
# TAVUINA (LC_ALL=C, 27.9.2026): `tail -c` katkaisee lokin usein kesken
# monitavuisen merkin (ä, →), ja UTF-8-lokaalissa tr lopetti siihen
# ("tr: Illegal byte sequence", syvä Z10 -ajo 26.–27.9.) — edistys jäi
# lukematta. Tavuvertailu löytää "laattaa →" -rivin yhtä hyvin.
#
# EI KAADU SULJETTUUN PUTKEEN (koodi 1 ilman kaatunutta shardia, Z10-ketju
# osa 2, 29.9.2026). Kutsuja on aina `$(lue_edistys …)`, ja tila_vahti
# (ks. alla) kutsuu tätä taustalla: kun `kill` osuu juuri tähän kutsuun,
# lukijan puoli (komentosubstituution putki) voi hävitä kesken lopun
# `echo`-rivin kirjoituksen. `set -euo pipefail` + oletusarvoinen SIGPIPE
# tappaisi tämän funktion suorittavan alikuoren HETI (koodi 141) tai —
# jos SIGPIPE on jätetty ohitetuksi perityn asetuksen takia — `echo`
# palauttaisi koodin 1 pelkän EPIPE:n takia. Kumpikaan ei liity yhdenkään
# shardin oikeaan onnistumiseen, joten SIGPIPE ohitetaan TÄSSÄ funktiossa
# (`trap '' PIPE`, koskee vain sen alikuorta) ja lopun echo on suojattu
# `|| true`:lla, jotta pelkkä katkennut putki ei koskaan ole funktion
# paluuarvo. Muut virheet (esim. rikkinäinen loki) eivät muutu: awk/tail
# palauttavat edelleen tyhjän/oletusarvon eivätkä tätä ohitusta käytetä.
lue_edistys () {
  trap '' PIPE
  local loki="$1" kansio="${2:-}" pate="${3:-}"
  local parit="0 0" tehty kaikki n
  if [ -s "$loki" ]; then
    parit="$(tail -c 8000 "$loki" 2>/dev/null | LC_ALL=C tr '\r' '\n' | LC_ALL=C awk '
      /laattoja [0-9]+\/[0-9]+/ {
        for (i = 1; i <= NF; i++) if ($i ~ /^[0-9]+\/[0-9]+$/) { split($i, a, "/"); t = a[1]; k = a[2] }
      }
      /^[0-9]+\/[0-9]+ laattaa/ { split($1, a, "/"); t = a[1]; k = a[2] }
      # Pallon otsikkorivi: "… 341 laattaa → julisteet/pallo/…"
      /laattaa →/ { for (i = 2; i <= NF; i++) if ($i == "laattaa" && $(i + 1) == "→") kk = $(i - 1) + 0 }
      END { if (k + 0 == 0) k = kk; printf "%d %d\n", t + 0, k + 0 }')"
  fi
  tehty="${parit%% *}"; kaikki="${parit##* }"
  if [ -n "$kansio" ] && [ -d "$kansio" ]; then
    n="$(find "$kansio" -name "$pate" 2>/dev/null | wc -l | tr -d ' ')"
    [ "$n" -gt "$tehty" ] && tehty="$n"
  fi
  echo "$tehty $kaikki" || true
}

# Kaatuneen shardin luettavin loki: uusinnan loki, jos uusinta ehti
# ajaa, muuten ensimmäisen yrityksen loki.
kesken_loki () {
  if [ -s "$ULOS/lokit/$1.uusinta.log" ]; then echo "$ULOS/lokit/$1.uusinta.log"
  else echo "$ULOS/lokit/$1.log"; fi
}

# KESKEN JÄÄNEET = listan shardit ilman .valmis-merkkiä (rivi per shardi).
# Merkki kirjoitetaan vasta onnistuneen piirron ja viennin jälkeen, joten
# se ratkaisee eikä xargsin koodi: xargs palauttaa nollasta poikkeavan,
# jos yksikin lapsi päättyi niin, vaikka työ olisi tehty (ks. lapsi).
kesken_jaaneet () {
  local nimi
  while read -r nimi; do
    [ -n "$nimi" ] || continue
    [ -f "$ULOS/lokit/$nimi.valmis" ] || echo "  $nimi (loki $(kesken_loki "$nimi"))"
  done < "$1"
}

# XARGSIN KOODI VS. VALMIS-MERKIT (27.9.2026). Syvä Z10 -ajo 26.–27.9.
# päättyi "yksi tai useampi shardi kaatui" -virheeseen ja koodiin 1,
# vaikka kaikki 507 shardia olivat valmiita — luettelo ja eheystarkistus
# jäivät ajamatta ja tehtiin käsin. Nyt tyhjä kesken-lista on varoitus.
# Palauttaa 0 (jatka) tai 1 (otsikko ja kesken jääneet tulostettu).
tarkista_kesken () {
  local lista="$1" otsikko="$2" kesken
  kesken="$(kesken_jaaneet "$lista")"
  if [ -z "$kesken" ]; then
    echo "VAROITUS: xargs palautti nollasta poikkeavan koodin, mutta kaikki" >&2
    echo "  $(grep -c . "$lista") shardia ovat valmiita — jatketaan (etsi yltä rivi" >&2
    echo "  \"VIRHE: lapsi … päättyi koodilla\")." >&2
    return 0
  fi
  echo "$otsikko" >&2
  echo "$kesken" >&2
  return 1
}

# Taustasilmukka shardin sisällä: päivittää tilatiedoston, kunnes
# piirtoprosessi on ohi ja isäntä tappaa sen.
tila_vahti () {
  local nimi="$1" loki="$2" alkoi="$3" yritys="$4" kansio="$5" pate="$6"
  # Taustatyö perii EXIT-ansan; ilman tätä `kill` ajaisi ansan
  # (valmis.json) kesken polton, kerran jokaista shardia kohti.
  trap - EXIT
  # VAHDIN VIRHEET HILJAA (27.9.2026). Kun shardi valmistuu, `kill` osuu
  # vahtiin usein kesken `$(lue_edistys …)`-kutsun: orvoksi jäänyt
  # alikuori saattoi kirjoittaa suljettuun putkeen ja tulostaa "echo:
  # write error: Broken pipe" (12–13 kertaa syvissä Z10-ajoissa). Tämä
  # `exec 2>/dev/null` vaimensi viestin, muttei itse EPIPE:tä — juurisyy
  # (lue_edistys palautti koodin 1 tai kuoli SIGPIPE:hen) on korjattu
  # lue_edistys-funktiossa 29.9.2026 (trap '' PIPE + `|| true` viimeiseen
  # echoon), joten viestiäkään ei enää pitäisi syntyä. Rivi on jätetty
  # yleiseksi suojaksi muulle vahdin taustakohinalle. Funktio ajetaan
  # aina taustalla (&), joten exec koskee vain vahtia.
  exec 2>/dev/null
  while :; do
    sleep "$TILAVALI"
    # shellcheck disable=SC2046
    tila_kirjoita "$nimi" ajossa $(lue_edistys "$loki" "$kansio" "$pate") \
      "$alkoi" "$yritys" "$loki"
  done
}

# LAATTOJEN LASKENTA TALTEEN ENNEN VIENTIÄ JA SIIVOUSTA. Eheystarkistus
# ajetaan vasta ajon lopussa, jolloin `--siivoa` on jo poistanut laatat
# levyltä — laskenta on siis tehtävä silloin kun laatat ovat olemassa.
# Rivi on "<kerros> <taso> <laattoja>".
kirjaa_laskut () {
  local nimi="$1" kansio="$2" pate="$3"
  local polku="$ULOS/lokit/$nimi.laskut"
  local d kerros z n
  : > "$polku.tmp"
  # Nostotaso on maakohtainen: sen tasokansiot ovat nostot/<ISO>/z*.
  for d in "$kansio"/z* "$kansio"/nostot/z* "$kansio"/nostot/*/z* \
           "$kansio"/viivat/z* "$kansio"/ranta/z* "$kansio"/nimiot/z*; do
    [ -d "$d" ] || continue
    z="$(basename "$d")"; z="${z#z}"
    kerros="$(basename "$(dirname "$d")")"
    case "$d" in *"/nostot/"*) kerros=nostot ;; esac
    case "$kerros" in nostot|viivat|ranta|nimiot) ;; *) kerros=pohja ;; esac
    n="$(find "$d" -name "$pate" | wc -l | tr -d ' ')"
    printf '%s %s %s\n' "$kerros" "$z" "$n" >> "$polku.tmp"
  done
  mv "$polku.tmp" "$polku"
}

# Pallon sarjassa taso on kansion nimi ilman z-etuliitettä
# (<ulos>/<Z>/<X>/<Y>.jpg), joten laskenta on omansa.
kirjaa_pallon_laskut () {
  local nimi="$1" kansio="$2"
  local polku="$ULOS/lokit/$nimi.laskut"
  local d z n
  : > "$polku.tmp"
  for d in "$kansio"/[0-9]*; do
    [ -d "$d" ] || continue
    z="$(basename "$d")"
    n="$(find "$d" -name '*.jpg' | wc -l | tr -d ' ')"
    printf 'pallo %s %s\n' "$z" "$n" >> "$polku.tmp"
  done
  mv "$polku.tmp" "$polku"
}

# ------------------------------------------------- edistymisen kokoaja
#
# Yksi rivi lokiin ja yksi JSON ämpäriin. Raportointi ei koskaan kaada
# ajoa: kaikki virheet niellään (`|| true`), koska raportti on ajon
# apuväline eikä sen tulos.
vie_edistyminen () {
  local polku="$1" nimi="$2"
  if [ "$VIE" -ne 1 ]; then
    if [ "$EDISTYMISVAROITUS" -eq 0 ]; then
      echo "· edistymisraporttia ei viedä ämpäriin (--ei-vie/--koe): $polku"
      EDISTYMISVAROITUS=1
    fi
    return 0
  fi
  if ! command -v aws >/dev/null 2>&1 || [ -z "${AMPARI:-}" ] || [ -z "${PAATE:-}" ]; then
    if [ "$EDISTYMISVAROITUS" -eq 0 ]; then
      echo "· edistymisraporttia ei viedä ämpäriin (aws tai avaimet puuttuvat): $polku"
      EDISTYMISVAROITUS=1
    fi
    return 0
  fi
  # NO-STORE: raportti muuttuu joka viisi minuuttia, eikä sitä saa
  # tarjoilla välimuistista — Fable lukisi tunnin vanhan tilanteen.
  aws s3 cp "$polku" "s3://$AMPARI/julisteet/poltto/$AJO_ID/$nimi" \
    --endpoint-url "$PAATE" --content-type application/json \
    --cache-control 'no-store' \
    --cli-connect-timeout "$AWS_YHTEYSAIKA" --no-progress >/dev/null 2>&1 || true
}

vaihe_nyt () { cat "$ULOS/lokit/vaihe.txt" 2>/dev/null || echo poltto; }

raportoi () {
  local vaihe="${1:-$(vaihe_nyt)}" valmis="${2:-ei}" koodi="${3:-0}"
  local polku="$ULOS/lokit/edistyminen.json" rivi=""
  local lisa=""
  [ "$valmis" = "kylla" ] && lisa="--valmis"
  # shellcheck disable=SC2086
  rivi="$(node "$JUURI/tools/poltto-edistyminen.mjs" kokoa \
    --lokit "$ULOS/lokit" --ajo "$AJO_ID" --vaihe "$vaihe" \
    --koodi "$koodi" $lisa --ulos "$polku" 2>/dev/null)" || return 0
  [ -n "$rivi" ] || return 0
  if [ -n "${GITHUB_ACTIONS:-}" ]; then echo "::notice::$rivi"; else echo "· $rivi"; fi
  vie_edistyminen "$polku" edistyminen.json
  if [ "$valmis" = "kylla" ]; then
    cp "$polku" "$ULOS/lokit/valmis.json" 2>/dev/null || return 0
    vie_edistyminen "$ULOS/lokit/valmis.json" valmis.json
  fi
  return 0
}

# TAUSTAVAHTI. Oma prosessi, jotta poltto ei odota raportin kokoamista
# eikä ämpärin vastausta. Se kirjoittaa samaan tulosteeseen kuin ajo:
# rivi lokissa on koko tämän erän tarkoitus.
kaynnista_vahti () {
  [ "$RAPORTTIVALI" -gt 0 ] || return 0
  ( trap - EXIT; while :; do sleep "$RAPORTTIVALI"; raportoi || true; done ) &
  VAHTI_PID=$!
}

pysayta_vahti () {
  [ -n "$VAHTI_PID" ] || return 0
  kill "$VAHTI_PID" 2>/dev/null || true
  wait "$VAHTI_PID" 2>/dev/null || true
  VAHTI_PID=""
}

# EXIT-ANSA: valmis.json syntyy myös silloin kun ajo kaatuu tai
# keskeytetään — juuri silloin sitä eniten luetaan.
lopetus () {
  local koodi=$?
  trap - EXIT
  pysayta_vahti
  [ "$RAPORTOI" -eq 1 ] && raportoi "$(vaihe_nyt)" kylla "$koodi" || true
  exit "$koodi"
}

# --------------------------------------------------------- yhden ajo
# ══ VALMIS-MERKKI TUNTEE VERSION (korjattu 20.9.2026) ═══════════════
#
# Merkki oli `lokit/<shardi>.valmis` ja shardin nimi on sama versiosta
# riippumatta, joten uusi versio ohitti vanhat shardit "valmiina" — ja
# olisi julistanut vanhat laatat uudeksi versioksi (mitattu 20.9.2026:
# hahmotelmilla poltettu nostotaso olisi mennyt versioon 2026-09-20b).
# Merkkiin kirjoitetaan siksi ajon TUNNUS, ja ohitus vaatii, että se on
# sama; muuten shardi ajetaan uudestaan ja syy sanotaan ääneen.
ajon_tunnus () {
  # Nimiöversio EI ole tunnuksessa: nimiöshardin nimi on versiokohtainen
  # (nimio-<versio>), joten uusi nimiöversio ajaa vain oman shardinsa
  # eikä mitätöi pohjaa, viivoja, rantaa, nostoja tai pallon sarjaa.
  printf '%s/%s/%s/%s/r%s/h%s/p%s/n%s' \
    "${VERSIO:-}" "${VIIVAVERSIO:-}" "${NOSTOVERSIO:-}" "${RANTAVERSIO:-}" \
    "${ILMAN_RANTAVIIVAA:-0}" "${HAHMOTELMAT:-0}" \
    "${PALLOTUNNISTE:-}" "${PALLON_NOSTOT:-}"
  # Syvä sarja: ala ja DEM-kansio kuuluvat tunnukseen (eri ala = eri
  # kaistat, uusi DEM = eri laatat). Muille sarjoille tunnus on entinen.
  if [ "${SARJAT:-}" = "syva" ]; then printf '/s%s/d%s' "$SYVA_TUNNUS" "$DEM"; fi
  if [ -n "${PALLO_ALUE:-}" ]; then printf '/a%s' "$PALLO_ALUE"; fi
  # Nimetty resepti: eri resepti = eri laatat (vanhan ajon valmis-merkit
  # eivät kelpaa). Ilman reseptiä tunnus on entinen.
  if [ -n "${RESEPTI:-}" ]; then printf '/R%s' "$RESEPTI"; fi
  # Delta: eri laji tai lähde = eri laattajoukko. Ilman deltaa entinen.
  if [ -n "${DELTA:-}" ]; then printf '/D%s:%s:%s:%s' "$DELTA" "${DELTA_LAHDE:-}" "${DELTA_TARKISTUS:-}" "${PALLO_DELTA_LAHDE:-}"; fi
}

# Onko shardin valmis-merkki tästä samasta ajosta?
valmis_tasmaa () {
  local nimi="$1" tiedosto="$ULOS/lokit/$1.valmis" merkitty
  [ -f "$tiedosto" ] || return 1
  merkitty="$(awk '{ print $3 }' "$tiedosto")"
  [ -n "$merkitty" ] || { echo "· $nimi: valmis-merkki on vanhasta muodosta — ajetaan uudestaan"; return 1; }
  [ "$merkitty" = "$(ajon_tunnus)" ] && return 0
  echo "· $nimi: valmis-merkki on eri ajosta ($merkitty) — ajetaan uudestaan"
  return 1
}

shardin_yritys () {
  local nimi="$1" kansio="$2" args="$3" loki="$4" yritys="$5" alkoi="$6"
  # TYHJÄ KANSIO JOKAISEEN YRITYKSEEN. Shardi piirtää aina koko
  # työlistansa (laattakohtaista ohitusta ei ole), joten vanhoista
  # laatoista ei ole hyötyä — mutta vahinkoa on: jos sama kansio on
  # ajettu ERI jaolla (--pallo-osia, --sarakkeet), levylle jää laattoja
  # jotka eivät kuulu tähän shardiin, ja eheystarkistus laskisi ne
  # kahteen kertaan.
  poista_varmasti "$kansio" || return 1
  mkdir -p "$kansio" "$ULOS/lokit"
  tila_kirjoita "$nimi" ajossa 0 0 "$alkoi" "$yritys" "$loki"
  # `--korkeuspalat` vain kun se on olemassa: nosto- ja viivatason
  # shardit eivät lue ruudukkoa lainkaan.
  local palat=""
  case "$args" in
    *"--kaariminuutit 1"*) [ -d "$ULOS/korkeuspalat" ] && palat="--korkeuspalat $ULOS/korkeuspalat" ;;
  esac
  tila_vahti "$nimi" "$loki" "$alkoi" "$yritys" "$kansio" '*.webp' &
  local vahti=$!
  local koodi=0
  # shellcheck disable=SC2086
  node "$JUURI/tools/generoi-laattapyramidi.mjs" "$kansio" \
    --data "$DATA" $args $palat $YHTEISLIPUT \
    --laatu "$LAATU" --patina "$PATINA" --versio "$VERSIO" >"$loki" 2>&1 || koodi=$?
  kill "$vahti" 2>/dev/null || true
  wait "$vahti" 2>/dev/null || true
  # MAA ILMAN POLTETTAVIA NOSTOJA EI OLE VIRHE (korjattu 20.9.2026).
  #
  # Kun nostotaso poltetaan oletuksena --ilman-hahmotelmia, on maita
  # joiden KAIKKI nostot ovat hahmotelmia: BEL, LUX, MLT, SVK ja SVN.
  # Generaattori poistuu niilla koodilla 1 ja sanoo sen suoraan, ja
  # skripti luki sen kaatumiseksi - jolloin koko ajo pysahtyi
  # eheysvirheeseen eika luetteloa eika pallon sarjaa ajettu, vaikka
  # mitaan ei ollut vialla. Tyhja maa on tyhja maa.
  if [ "$koodi" -ne 0 ] \
     && grep -q 'maalla ei ole yhtaan poltettavaa nostoa' "$loki" 2>/dev/null; then
    echo "· $nimi: ei poltettavia nostoja (kaikki hahmotelmia) — ohitetaan"
    koodi=0
  fi
  if [ "$koodi" -ne 0 ]; then
    echo "VIRHE shardissa $nimi (yritys $yritys) — loki $loki" >&2
    tail -5 "$loki" >&2 || true
    return 1
  fi
  local kesto laattoja
  kesto=$(( $(date +%s) - alkoi ))
  laattoja="$(find "$kansio" -name "*.webp" | wc -l | tr -d ' ')"
  echo "$nimi valmis: $laattoja laattaa, ${kesto} s"
  # LASKENTA TALTEEN ENNEN VIENTIÄ JA SIIVOUSTA (eheystarkistus).
  kirjaa_laskut "$nimi" "$kansio" '*.webp'
  # Epäonnistunut vienti EI merkitse shardia valmiiksi: seuraava ajo
  # ottaa sen uudestaan eikä ämpäriin jää puolikasta tasoa.
  if [ "$VIE" -eq 1 ]; then
    if ! vie_shardi "$nimi" "$kansio"; then
      echo "VIRHE: shardin $nimi vienti epäonnistui (yritys $yritys)" >&2
      return 1
    fi
    if [ "$SIIVOA" -eq 1 ]; then rm -rf "$kansio"; fi
  fi
  printf '%s %s %s\n' "$laattoja" "$kesto" "$(ajon_tunnus)" > "$ULOS/lokit/$nimi.valmis"
  tila_kirjoita "$nimi" valmis "$laattoja" "$laattoja" "$alkoi" "$yritys" "$loki"
  return 0
}

# UUSINTA KERRAN, SAMA KOMENTO, OMA LOKI (omistaja 7.9.2026). Ohimenevä
# vika — ämpärin 429, Chromiumin kaatuminen, katkennut yhteys — maksoi
# ennen tätä koko shardin ja käsin annetun uusinta-ajon. Uusinta on
# sama komento samoilla argumenteilla, ja se saa oman lokinsa, jotta
# ensimmäisen kaatumisen syy on yhä luettavissa työnkulun artefaktista.
aja_shardi () {
  local nimi="$1"
  local rivi args
  rivi="$(shardit | awk -F'|' -v n="$nimi" '$1 == n { print $2 }')" \
    || { echo "VIRHE: shardilistaa ei saatu ($nimi)" >&2; return 2; }
  [ -n "$rivi" ] || { echo "VIRHE: tuntematon shardi $nimi" >&2; exit 2; }
  args="$rivi"
  local kansio="$ULOS/$nimi"
  local loki="$ULOS/lokit/$nimi.log"
  local uusintaloki="$ULOS/lokit/$nimi.uusinta.log"
  local pate='*.webp'
  local alkoi
  alkoi="$(date +%s)"
  if shardin_yritys "$nimi" "$kansio" "$args" "$loki" 1 "$alkoi"; then return 0; fi
  echo "::warning::shardi $nimi kaatui — uusinta kerran (loki $uusintaloki)"
  if shardin_yritys "$nimi" "$kansio" "$args" "$uusintaloki" 2 "$alkoi"; then return 0; fi
  # shellcheck disable=SC2046
  tila_kirjoita "$nimi" kaatui $(lue_edistys "$uusintaloki" "$kansio" "$pate") "$alkoi" 2 "$uusintaloki"
  echo "VIRHE: shardi $nimi kaatui kahdesti — muut shardit ajetaan silti loppuun" >&2
  return 1
}

# ------------------------------------------------------------- vienti
#
# TÄSMÄLLEEN TYÖNKULUN KOMENTO JA POLUT: laatat ovat muuttumattomia
# (versio on polussa), joten ne saavat ikuisen välimuistin. Nosto- ja
# viivataso menevät OMAN versionsa alipolkuun.
#
# VIENTI RINNAKKAIN (7.9.2026). `aws s3 sync` vie oletuksena kymmenen
# yhtaikaista pyyntöä, ja 170 000 pientä tiedostoa kesti sillä 55 min.
# Asetus annetaan kahdella tavalla, koska CLI:n versiot lukevat sen eri
# paikoista: ympäristömuuttujina JA omaan konfiguraatiotiedostoon (sama
# kuin `aws configure set default.s3.max_concurrent_requests 32`).
# Koneen omaan ~/.aws/configiin ei kosketa — jos ympäristössä on jo
# AWS_PROFILE tai AWS_CONFIG_FILE, sitä kunnioitetaan sellaisenaan.
aws_viritys () {
  export AWS_MAX_CONCURRENT_REQUESTS="${AWS_MAX_CONCURRENT_REQUESTS:-32}"
  export AWS_MAX_QUEUE_SIZE="${AWS_MAX_QUEUE_SIZE:-10000}"
  [ -z "${AWS_PROFILE:-}" ] || return 0
  [ -z "${AWS_CONFIG_FILE:-}" ] || return 0
  local asetukset="$ULOS/aws-asetukset.conf"
  mkdir -p "$ULOS"
  printf '[default]\ns3 =\n  max_concurrent_requests = %s\n  max_queue_size = %s\n' \
    "$AWS_MAX_CONCURRENT_REQUESTS" "$AWS_MAX_QUEUE_SIZE" > "$asetukset"
  export AWS_CONFIG_FILE="$asetukset"
}

vaadi_avaimet () {
  [ -n "${AMPARI:-}" ] || { echo "VIRHE: AMPARI puuttuu ympäristöstä." >&2; exit 1; }
  [ -n "${PAATE:-}" ] || { echo "VIRHE: PAATE puuttuu ympäristöstä." >&2; exit 1; }
  [ -n "${AWS_ACCESS_KEY_ID:-}" ] && [ -n "${AWS_SECRET_ACCESS_KEY:-}" ] \
    || { echo "VIRHE: AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY puuttuu ympäristöstä." >&2; exit 1; }
  vaadi aws "Asenna: brew install awscli."
  aws_viritys
}

vie_shardi () {
  local nimi="$1" kansio="$2" taso z
  local komento=sync pohjakansio="$kansio"
  # DELTA (KS 30.11.2026, S-34): ei palvelinkopiota, joten uuteen versioon
  # viedään vain delta-listan piirretyt (tarkistusotos on perussarjan
  # laattoja: se todennetaan lähteen ETagia vasten eikä lähde).
  if [ -n "$DELTA" ]; then
    komento=cp
    if [ -s "$ULOS/lokit/delta-lahde-listaus.json" ]; then
      node "$JUURI/tools/vie-delta.mjs" otos --listaus "$ULOS/lokit/delta-lahde-listaus.json" \
        --lista "$ULOS/delta-lista/laatat.json" "$kansio" || return 1
    fi
    pohjakansio="$ULOS/lokit/$nimi-lavastus"
    rm -rf "$pohjakansio"
    mkdir -p "$pohjakansio"
    node "$JUURI/tools/vie-delta.mjs" lavasta --luettelo "$ULOS/delta-lista/laatat.json#laatat" --taso-z \
      --lavastus "$pohjakansio" "$kansio" || return 1
  fi
  for taso in "$pohjakansio"/z*; do
    [ -d "$taso" ] || continue
    z="$(basename "$taso")"
    # shellcheck disable=SC2046
    aws s3 "$komento" "$taso" "s3://$AMPARI/julisteet/pyramidi/$VERSIO/$z" \
      $( [ "$komento" = cp ] && echo --recursive ) \
      --endpoint-url "$PAATE" \
      --exclude '*' --include '*.webp' \
      --content-type image/webp \
      --cache-control 'public, max-age=31536000, immutable' \
      --cli-connect-timeout "$AWS_YHTEYSAIKA" \
      --no-progress >/dev/null
  done
  if [ -d "$kansio/nostot" ]; then
    aws s3 sync "$kansio/nostot" "s3://$AMPARI/julisteet/pyramidi/$NOSTOVERSIO/nostot" \
      --endpoint-url "$PAATE" \
      --exclude '*' --include '*.webp' \
      --content-type image/webp \
      --cache-control 'public, max-age=31536000, immutable' \
      --cli-connect-timeout "$AWS_YHTEYSAIKA" \
      --no-progress >/dev/null
  fi
  if [ -d "$kansio/viivat" ]; then
    aws s3 sync "$kansio/viivat" "s3://$AMPARI/julisteet/pyramidi/$VIIVAVERSIO/viivat" \
      --endpoint-url "$PAATE" \
      --exclude '*' --include '*.webp' \
      --content-type image/webp \
      --cache-control 'public, max-age=31536000, immutable' \
      --cli-connect-timeout "$AWS_YHTEYSAIKA" \
      --no-progress >/dev/null
  fi
  if [ -d "$kansio/ranta" ]; then
    aws s3 sync "$kansio/ranta" "s3://$AMPARI/julisteet/pyramidi/$RANTAVERSIO/ranta" \
      --endpoint-url "$PAATE" \
      --exclude '*' --include '*.webp' \
      --content-type image/webp \
      --cache-control 'public, max-age=31536000, immutable' \
      --cli-connect-timeout "$AWS_YHTEYSAIKA" \
      --no-progress >/dev/null
  fi
  if [ -d "$kansio/nimiot" ]; then
    aws s3 sync "$kansio/nimiot" "s3://$AMPARI/julisteet/pyramidi/$NIMIOVERSIO/nimiot" \
      --endpoint-url "$PAATE" \
      --exclude '*' --include '*.webp' \
      --content-type image/webp \
      --cache-control 'public, max-age=31536000, immutable' \
      --cli-connect-timeout "$AWS_YHTEYSAIKA" \
      --no-progress >/dev/null
  fi
  echo "$nimi viety ämpäriin."
}

# ------------------------------------------------------------- delta
#
# DELTA-POLTON VAIHEET (ks. DELTA ylempänä). Kaikki ämpärikutsut vain
# viennillä; ilman vientiä (--ei-vie) delta todennetaan levyllä, jos
# lähdeversio on siellä (--delta-lahde-kansio).

# Pohjan tasot ja tasoja-lippu kuten luettelossa (kokoa_luettelo).
delta_tasot () {
  case "$SARJAT" in
    z0-z7) echo "--tasot 0-7" ;;
    *) echo "--tasoja 9 --tasot 0-8" ;;
  esac
}

# 0. ASETUKSET LÄHTEESTÄ (paikkaa-pyramidi.mjs suunnittele --delta): lähde-
#    luettelon on kuvattava --delta-lahde-versiota, ja laadun, patinan,
#    muodon ja laattakoon on oltava samat — kopioitu ja piirretty laatta
#    ovat vierekkäin samalla kartalla.
# AINEISTOTIIVISTE (26.9.2026, kuivaharjoituksen oppi): delta kopioi
# lähteen laatat, joten lähde on poltettava SAMASTA aineistosta kuin uusi
# versio. Pohja 25 poltettiin ennen kuin 24 791 GLO-30-ruutua saapui
# (25.9. klo 12–23), pohja 26 niiden jälkeen: 1 577 maalaattaa erosi,
# vaikka resepti muutti vain merta. Tiiviste = DEM-kansioiden ja --datan
# tiedostonimet ja koot (ei ._-metatiedostoja; NAS:n mtime on S3:n
# alkuperäinen, joten saapuminen näkyy vain uutena nimenä). Luettelo
# kantaa sen kentässä `aineisto`, ja delta vertaa lähteen kenttää nykyiseen.
aineiston_tiiviste () {
  local tulos="$ULOS/lokit/aineisto.json"
  [ -s "$tulos" ] && { cat "$tulos"; return 0; }
  mkdir -p "$ULOS/lokit"
  local d osat="" rivi
  for d in "$DATA" "${DEM:-}" "${DEM90:-}"; do
    [ -n "$d" ] && [ -d "$d" ] || continue
    rivi="$(find "$d" -maxdepth 1 -type f ! -name '._*' -print0 | xargs -0 stat -f '%N %z' \
      | sed "s#^$d/##" | LC_ALL=C sort | shasum -a 256 | cut -c1-16)"
    osat="$osat$(basename "$d")=$(find "$d" -maxdepth 1 -type f ! -name '._*' | wc -l | tr -d ' '):$rivi "
  done
  node -e 'const o=process.argv[1].trim().split(" ").filter(Boolean);const c=require("crypto").createHash("sha256").update(o.join(" ")).digest("hex").slice(0,16);console.log(JSON.stringify({tiiviste:c,osat:o}))' "$osat" > "$tulos"
  cat "$tulos"
}

# Lähteen aineisto = nykyinen aineisto, tai tiiviste puuttuu ja vakuutus annettu.
tarkista_delta_aineisto () {
  local luettelo="$1" nyt lahde
  nyt="$(aineiston_tiiviste | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).tiiviste))')"
  lahde="$(node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1]));console.log(j.aineisto?.tiiviste ?? "")' "$luettelo")"
  if [ -z "$lahde" ]; then
    if [ -n "$DELTA_AINEISTO_SAMA" ]; then
      echo "::warning::delta: lähteen $DELTA_LAHDE luettelossa ei ole aineistotiivistettä — vakuutus: $DELTA_AINEISTO_SAMA"
      echo "$DELTA_AINEISTO_SAMA" > "$ULOS/lokit/delta-aineisto-vakuutus.txt"
      return 0
    fi
    echo "VIRHE: delta: lähteen $DELTA_LAHDE luettelossa ei ole aineistotiivistettä (poltettu ennen 26.9.2026)." >&2
    echo "  Jos DEM ja --data ovat varmasti samat kuin lähteen poltossa, anna --delta-aineisto-sama \"<peruste>\"." >&2
    return 1
  fi
  [ "$lahde" = "$nyt" ] || {
    echo "VIRHE: delta: aineisto on muuttunut lähteen $DELTA_LAHDE poltosta ($lahde → $nyt) — kopio ja piirto eroaisivat; polta täytenä" >&2
    return 1; }
  echo "· delta: aineisto sama kuin lähteessä ($nyt)"
}

delta_suunnittele () {
  local luettelo="${DELTA_LUETTELO:-$ULOS/ampari-luettelo.json}" ulos="$ULOS/lokit/delta-suunnitelma.env"
  [ -s "$luettelo" ] || { echo "VIRHE: delta: lähdeluettelo $luettelo puuttuu (--delta-luettelo)" >&2; return 1; }
  rm -f "$ulos"
  node "$JUURI/tools/paikkaa-pyramidi.mjs" suunnittele --luettelo "$luettelo" \
    --lahdeversio "$DELTA_LAHDE" --versio "$VERSIO" --delta "$DELTA" --ulos "$ulos" || return 1
  tarkista_delta_aineisto "$luettelo" || return 1
  local l_laatu l_patina l_muoto l_laatta
  l_laatu="$(awk -F= '$1 == "LAATU" { print $2 }' "$ulos")"
  l_patina="$(awk -F= '$1 == "PATINA" { print $2 }' "$ulos")"
  l_muoto="$(awk -F= '$1 == "MUOTO" { print $2 }' "$ulos")"
  l_laatta="$(awk -F= '$1 == "LAATTA" { print $2 }' "$ulos")"
  if [ "$l_laatu" != "$LAATU" ] || [ "$l_patina" != "$PATINA" ] || [ "$l_muoto" != webp ] || [ "$l_laatta" != 512 ]; then
    echo "VIRHE: delta: lähde $DELTA_LAHDE on poltettu asetuksilla laatu $l_laatu, patina $l_patina," >&2
    echo "$l_muoto $l_laatta px — tämä ajo laatu $LAATU, patina $PATINA. Kopio ja piirto eroaisivat." >&2
    return 1
  fi
}

# 1–2. UUSI POLKU TYHJÄ, EI PALVELINKOPIOTA (KS 30.11.2026, S-34, P-261130-17).
#      Luettelon delta.perus/muuttuneet osoittavat muuttumattomat perussarjaan
#      (tools/vie-delta.mjs ketjuDelta); lähteen listaus (vain luku) tarkistus-
#      otosta varten.
delta_pohja_alku () {
  rivit () { aws s3 ls "s3://$AMPARI/julisteet/pyramidi/$1/" --endpoint-url "$PAATE" \
    --cli-connect-timeout "$AWS_YHTEYSAIKA" 2>/dev/null || true; }
  [ "$(rivit "$DELTA_LAHDE" | grep -c ' PRE z')" -gt 0 ] || {
    echo "VIRHE: delta: lähdeversiota $DELTA_LAHDE ei ole ämpärissä" >&2; return 1; }
  [ "$(rivit "$VERSIO" | grep -c ' PRE z')" -eq 0 ] || {
    echo "VIRHE: delta: versiossa $VERSIO on jo pohjalaattoja — delta ei ylikirjoita" >&2; return 1; }
  aws s3api list-objects-v2 --bucket "$AMPARI" --prefix "julisteet/pyramidi/$DELTA_LAHDE/z" \
    --endpoint-url "$PAATE" --cli-connect-timeout "$AWS_YHTEYSAIKA" > "$ULOS/lokit/delta-lahde-listaus.json"
}

# 3b. PERITYT: lähteen muuttuneet, joita ei nyt piirretty (delta-lista `perityt`),
#     haetaan lähteestä (levyltä tai GET) ja viedään uuteen versioon.
vie_pohja_perityt () {
  local lista="$ULOS/delta-lista/laatat.json" lavastus="$ULOS/lokit/pohja-perityt" n zxy
  n="$(node -e 'console.log((JSON.parse(require("fs").readFileSync(process.argv[1])).delta?.perityt ?? []).length)' "$lista")"
  echo "· delta: lähteestä perittyjä $n"
  [ "$n" -gt 0 ] || return 0
  rm -rf "$lavastus"
  node -e 'for (const [z,x,y] of JSON.parse(require("fs").readFileSync(process.argv[1])).delta.perityt) console.log(`z${z}/${x}/${y}`)' "$lista" \
  | while read -r zxy; do
    mkdir -p "$lavastus/$(dirname "$zxy")"
    if [ -n "$DELTA_LAHDE_KANSIO" ]; then
      cp "$DELTA_LAHDE_KANSIO/$DELTA_LAHDE/$zxy.webp" "$lavastus/$zxy.webp" || exit 1
    else
      aws s3 cp "s3://$AMPARI/julisteet/pyramidi/$DELTA_LAHDE/$zxy.webp" "$lavastus/$zxy.webp" \
        --endpoint-url "$PAATE" --cli-connect-timeout "$AWS_YHTEYSAIKA" --no-progress >/dev/null || exit 1
    fi
  done || return 1
  [ "$VIE" -eq 1 ] || return 0
  aws s3 cp "$lavastus" "s3://$AMPARI/julisteet/pyramidi/$VERSIO" --recursive \
    --endpoint-url "$PAATE" --exclude '*' --include '*.webp' --content-type image/webp \
    --cache-control 'public, max-age=31536000, immutable' \
    --cli-connect-timeout "$AWS_YHTEYSAIKA" --no-progress >/dev/null
}

# Delta-lista koko pyramidista (sama työlista kuin shardeilla, samasta koodista).
delta_lista () {
  local kansio="$ULOS/delta-lista"
  mkdir -p "$kansio"
  # shellcheck disable=SC2046,SC2086
  node "$JUURI/tools/generoi-laattapyramidi.mjs" "$kansio" --data "$DATA" \
    $(delta_tasot) --versio "$VERSIO" $YHTEISLIPUT $POHJALIPUT \
    --delta "$DELTA" --delta-lahde "$DELTA_LAHDE" \
    --delta-lahde-luettelo "${DELTA_LUETTELO:-$ULOS/ampari-luettelo.json}" \
    $( [ -n "$DELTA_TARKISTUS" ] && echo --delta-tarkistus "$DELTA_TARKISTUS" ) \
    --vain-lista > "$ULOS/lokit/delta-lista.log" 2>&1 || { tail -5 "$ULOS/lokit/delta-lista.log" >&2; return 1; }
  echo "$kansio/laatat.json"
}

# 4. TODENNUS ENNEN LUETTELOA: ämpärissä listauksilla (ETag = MD5), levyllä
#    kootusta lähdekansiosta. Kopioidun JA tarkistusotoksen on oltava
#    bitilleen lähdeversion laattoja.
todenna_delta () {
  local lista="$ULOS/delta-lista/laatat.json"
  [ -s "$lista" ] || lista="$(delta_lista)" || return 1
  # Ämpärissä: shardit todensivat tarkistusotoksen ennen vientiä (vie_shardi,
  # lähteen ETag). Uudessa versiossa on vain muuttuneet, joten koko sarjan
  # vertailua ei ole; perityt viedään tässä, ennen luetteloa.
  vie_pohja_perityt || return 1
  if [ -n "$DELTA_LAHDE_KANSIO" ]; then
    kokoa_lahde_delta || return 1
    node "$JUURI/tools/paikkaa-pyramidi.mjs" vertaa \
      --lahde "$DELTA_LAHDE_KANSIO/$DELTA_LAHDE" \
      --paikattu "$ULOS/lahde-delta/$VERSIO" --lista "$lista" || return 1
  fi
  if [ "$VIE" -ne 1 ] && [ -z "$DELTA_LAHDE_KANSIO" ]; then
    echo "::warning::delta: ei vientiä eikä --delta-lahde-kansiota — tarkistusotosta ei todennettu"
  fi
}

# PALLON LÄHDE DELTA-AJOSSA LEVYLTÄ: lähdeversion laatat kloonina uuden
# version nimelle (APFS `cp -c`, ei tavuja), piirretyt shardit päälle, ja
# viiva-/rantataso lähdekansiosta sellaisenaan (delta ei polta niitä).
kokoa_lahde_delta () {
  local lahde="$ULOS/lahde-delta" d zn kansio
  [ -d "$lahde/$VERSIO" ] && [ -f "$lahde/.valmis" ] && { PALLON_LAHDE="$lahde"; return 0; }
  poista_varmasti "$lahde" || return 1
  mkdir -p "$lahde/$VERSIO"
  for d in "$DELTA_LAHDE_KANSIO/$DELTA_LAHDE"/z*; do
    [ -d "$d" ] || continue
    zn="$(basename "$d")"
    cp -Rc "$d" "$lahde/$VERSIO/$zn" 2>/dev/null || cp -R "$d" "$lahde/$VERSIO/$zn"
  done
  for kansio in "$ULOS"/z0-z6 "$ULOS"/z7? "$ULOS"/z[0-9] "$ULOS"/z[5-7]-[0-9]* "$ULOS"/z8-*; do
    [ -d "$kansio" ] || continue
    for d in "$kansio"/z*; do
      [ -d "$d" ] || continue
      zn="$(basename "$d")"
      mkdir -p "$lahde/$VERSIO/$zn"
      cp -Rc "$d"/. "$lahde/$VERSIO/$zn/" 2>/dev/null || cp -R "$d"/. "$lahde/$VERSIO/$zn/"
    done
  done
  for kerros in "$VIIVAVERSIO/viivat" "$RANTAVERSIO/ranta"; do
    [ -n "${kerros%%/*}" ] && [ -d "$DELTA_LAHDE_KANSIO/$kerros" ] || continue
    mkdir -p "$lahde/${kerros%%/*}"
    cp -Rc "$DELTA_LAHDE_KANSIO/$kerros" "$lahde/$kerros" 2>/dev/null || cp -R "$DELTA_LAHDE_KANSIO/$kerros" "$lahde/$kerros"
  done
  touch "$lahde/.valmis"
  echo "· delta: lähdekansio $lahde ($(find "$lahde/$VERSIO" -name '*.webp' | wc -l | tr -d ' ') pohjalaattaa)"
  PALLON_LAHDE="$lahde"
}

# DELTAN KUIVAHARJOITUS (--kuiva, Fable 26.9.2026): ämpärivaiheet ilman
# yhtäkään kirjoitusta, jotta seuraava oikea resepti menee suoraan
# valvottuun ajoon. Vertailuversio on ämpärissä jo oleva TÄYSI poltto
# samasta reseptistä (esim. pohja 26 = meri-muutos 25:stä): deltan
# kopioitavien laattojen on oltava siinä bitilleen lähdeversion laattoja,
# eli sama `vertaa`, jonka oikea ajo tekee kopion ja piirron jälkeen.
kuivaharjoitus () {
  local alkoi lahde_z lista
  alkoi="$(date +%s)"
  echo "· KUIVA: delta $DELTA $DELTA_LAHDE -> $VERSIO, vertailu $KUIVA (ei kirjoitusta)"
  vaadi_avaimet || return 1
  delta_suunnittele || return 1
  rivit () { aws s3 ls "s3://$AMPARI/julisteet/pyramidi/$1/" --endpoint-url "$PAATE" \
    --cli-connect-timeout "$AWS_YHTEYSAIKA" 2>/dev/null || true; }
  [ "$(rivit "$DELTA_LAHDE" | grep -c ' PRE z')" -gt 0 ] || { echo "VIRHE: KUIVA: lähdettä $DELTA_LAHDE ei ole ämpärissä" >&2; return 1; }
  [ "$(rivit "$VERSIO" | grep -c ' PRE z')" -eq 0 ] || { echo "VIRHE: KUIVA: versiossa $VERSIO on jo pohjalaattoja" >&2; return 1; }
  [ "$(rivit "$KUIVA" | grep -c ' PRE z')" -gt 0 ] || { echo "VIRHE: KUIVA: vertailuversiota $KUIVA ei ole ämpärissä" >&2; return 1; }
  aws s3api list-objects-v2 --bucket "$AMPARI" --prefix "julisteet/pyramidi/$DELTA_LAHDE/z" \
    --endpoint-url "$PAATE" --cli-connect-timeout "$AWS_YHTEYSAIKA" > "$ULOS/lokit/kuiva-lahde-listaus.json" || return 1
  aws s3api list-objects-v2 --bucket "$AMPARI" --prefix "julisteet/pyramidi/$KUIVA/z" \
    --endpoint-url "$PAATE" --cli-connect-timeout "$AWS_YHTEYSAIKA" > "$ULOS/lokit/kuiva-vertailu-listaus.json" || return 1
  lahde_z="$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1])).Contents?.length ?? 0)' "$ULOS/lokit/kuiva-lahde-listaus.json")"
  # EI PALVELINKOPIOTA (KS 30.11.2026, S-34): kirjoitukset = muuttuneet + 1 luettelo.
  echo "· KUIVA: lähteessä $lahde_z z-objektia; palvelinkopioita 0"
  lista="$(delta_lista)" || return 1
  node -e 'const l=JSON.parse(require("fs").readFileSync(process.argv[1]));console.log(`· KUIVA: delta-lista: piirrettäviä ${l.laatat.length}, tarkistusotos ${(l.tarkistus??[]).length}`)' "$lista"
  node "$JUURI/tools/paikkaa-pyramidi.mjs" vertaa \
    --lahde "$ULOS/lokit/kuiva-lahde-listaus.json" \
    --paikattu "$ULOS/lokit/kuiva-vertailu-listaus.json" --lista "$lista" || return 1
  node "$JUURI/tools/vie-delta.mjs" kuiva --luettelo "$lista" --perityt "$lista" | sed 's/^/· KUIVA: /' || return 1
  echo "· KUIVA valmis $(( $(date +%s) - alkoi )) s — ämpäriin ei kirjoitettu"
}

# Pallon delta-liput (tee-pallolaatat --delta); tyhjä ilman pallon deltaa.
pallon_delta_liput () {
  [ -n "$PALLO_DELTA_LAHDE" ] || return 0
  printf -- '--delta %s --delta-lahde %s --data %s' "$DELTA" "$PALLO_DELTA_LAHDE" "$DATA"
  [ -n "$DELTA_TARKISTUS" ] && printf -- ' --delta-tarkistus %s' "$DELTA_TARKISTUS"
  echo
}

# PALLON PERITYT (KS 30.11.2026, S-34; tools/vie-delta.mjs ketjuDelta): lähteen
# muuttuneet, joita ei nyt piirretty, asuvat vain lähteen kansiossa. Ne haetaan
# (levyltä tai GET ämpäristä) ja viedään uuteen kansioon; palvelinkopiota ei ole.
vie_pallo_perityt () {
  local kansio="$1" lista="$2" lahde="${PALLO_DELTA_LAHDE%/}" lavastus="$ULOS/lokit/pallo-perityt"
  local n
  n="$(node -e 'console.log((JSON.parse(require("fs").readFileSync(process.argv[1])).perityt ?? []).length)' "$lista")"
  echo "· pallon delta: perittyjä $n (perus $(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1])).perus)' "$lista"))"
  [ "$n" -gt 0 ] || return 0
  rm -rf "$lavastus"
  local zxy
  node -e 'for (const [z,x,y] of JSON.parse(require("fs").readFileSync(process.argv[1])).perityt) console.log(`${z}/${x}/${y}`)' "$lista" \
  | while read -r zxy; do
    mkdir -p "$lavastus/$(dirname "$zxy")"
    if [ -d "$lahde" ]; then
      ln "$lahde/$zxy.jpg" "$lavastus/$zxy.jpg" 2>/dev/null || cp "$lahde/$zxy.jpg" "$lavastus/$zxy.jpg" || exit 1
    else
      aws s3 cp "s3://$AMPARI/$lahde/$zxy.jpg" "$lavastus/$zxy.jpg" --endpoint-url "$PAATE" \
        --cli-connect-timeout "$AWS_YHTEYSAIKA" --no-progress >/dev/null || exit 1
    fi
  done || return 1
  [ "$VIE" -eq 1 ] || return 0
  vie_pallo_shardi_suoraan "$lavastus" "$kansio"
}

# Valmiin kansion vienti sellaisenaan (perityt): ei lavastusta uudestaan.
vie_pallo_shardi_suoraan () {
  aws s3 cp "$1" "s3://$AMPARI/$2" --recursive \
    --endpoint-url "$PAATE" --exclude '*' --include '*.jpg' \
    --content-type image/jpeg \
    --cache-control 'public, max-age=31536000, immutable' \
    --cli-connect-timeout "$AWS_YHTEYSAIKA" \
    --no-progress >/dev/null
}

# Pallon delta todennetaan ennen jokaisen shardin vientiä (vain luku): lähteen
# listaus haetaan kerran, ja shardin tarkistusotoksen (piirretty, mutta lähteen
# laatta) MD5:n on oltava lähteen ETag (tools/vie-delta.mjs otos). Levyltä
# lähteen tarkistaa tee-pallolaatat itse tavu tavulta.
pallon_delta_listaus () {
  rm -f "$ULOS/lokit/pallo-delta-lahde-listaus.json"   # ei edellisen ajon listausta
  [ "$VIE" -eq 1 ] && [ ! -d "$PALLO_DELTA_LAHDE" ] || return 0
  aws s3api list-objects-v2 --bucket "$AMPARI" --prefix "${PALLO_DELTA_LAHDE%/}/" \
    --endpoint-url "$PAATE" --cli-connect-timeout "$AWS_YHTEYSAIKA" > "$ULOS/lokit/pallo-delta-lahde-listaus.json"
}

# ------------------------------------------------ luettelo (pyramidi.json)
#
# Luettelo kuvaa KOKO pyramidin eikä yksikään shardi tunne muiden
# tasoja, joten se tehdään erikseen `--vain-luettelo`-ajolla (pelkkä
# geometria, ei selainta eikä aineistoa) vasta kun kaikki shardit ovat
# valmiit — täsmälleen kuten työnkulun oma luettelojobi.
#
# TURVATARKISTUS: uuden luettelon on erottava ämpärin luettelosta VAIN
# z8:n osalta, kun poltetaan z8 olemassa oleviin versioihin. Jos repo on
# muuttunut sen jälkeen kun nykyiset laatat poltettiin, luettelo
# lupaisi muuttuneita nostoja tai rajoja, joita laatoissa ei ole.
kokoa_luettelo () {
  local kansio="$ULOS/luettelo"
  local tasot="0-7" tasoja=""
  case "$SARJAT" in
    z8|kaikki|nostot) tasot="0-8"; tasoja="--tasoja 9" ;;
    # Syvä sarja: luettelo z0-z10; syvien tasojen bittikartta tulee
    # syvästä alasta (generoi-laattapyramidi syvaLaatastoBase64) ja
    # korkeus.syvat kirjaa DEM:n lähdemaininnan.
    syva) tasot="0-10"; tasoja="--tasoja 11 $SYVA_LIPPU --dem $DEM" ;;
  esac
  local lisa=""
  [ "$PIIRIT" = "ei" ] && lisa="--eipiirit"
  # KERROSLIPUT MYÖS LUETTELOON (21.9.2026): viivatason laatasto
  # lasketaan sisällöstä, joten --eijoet on annettava tässäkin — muuten
  # luettelo lupaa jokilaattoja, joita shardit eivät polttaneet
  # (mitattu: viivat z8 7 348 / 8 780, eheystarkistus punainen).
  # RANTATASO LUETTELOON: peite lasketaan rantaviiva-aineistosta, joten
  # luettelojobi tarvitsee --data-kansion (sama Natural Earth kuin
  # shardeilla). Ilman --rantaversiota kenttää ei synny lainkaan, ja
  # vanha peli (ja rantaviivallinen pohja) toimii kuten ennen.
  [ -n "$RANTAVERSIO" ] && lisa="$lisa --rantaversio $RANTAVERSIO"
  [ "$ILMAN_RANTAVIIVAA" -eq 1 ] && lisa="$lisa --ilman-rantaviivaa"
  # DELTA LUETTELOON: `delta`-kenttä (lähde, laji, tasoittain piirretyt)
  # lasketaan samalla luokittimella kuin shardeissa — eheys odottaa sen
  # luvut, ja pallon delta tarkistaa sen tiivisteen.
  if [ -n "$DELTA" ]; then
    lisa="$lisa --delta $DELTA --delta-lahde $DELTA_LAHDE --delta-lahde-luettelo ${DELTA_LUETTELO:-$ULOS/ampari-luettelo.json}"
    [ -n "$DELTA_TARKISTUS" ] && lisa="$lisa --delta-tarkistus $DELTA_TARKISTUS"
  fi
  mkdir -p "$kansio"
  rm -f "$kansio/pyramidi.json"
  # shellcheck disable=SC2086
  node "$JUURI/tools/generoi-laattapyramidi.mjs" "$kansio" \
    --data "$DATA" \
    $tasoja --tasot "$tasot" --versio "$VERSIO" --nostoversio "$NOSTOVERSIO" \
    --viivaversio "$VIIVAVERSIO" --kaariminuutit "$KORKEUS" \
    --laatu "$LAATU" --patina "$PATINA" $lisa $YHTEISLIPUT $POHJALIPUT $VIIVALIPUT $RANTALIPUT --vain-luettelo \
    > "$ULOS/lokit/luettelo.log" 2>&1
  # Aineistotiiviste luetteloon (ks. AINEISTOTIIVISTE): seuraava delta vertaa siihen.
  node -e 'const fs=require("fs");const p=process.argv[1];const j=JSON.parse(fs.readFileSync(p));j.aineisto=JSON.parse(process.argv[2]);fs.writeFileSync(p,JSON.stringify(j))' \
    "$kansio/pyramidi.json" "$(aineiston_tiiviste)" || return 1
  echo "· luettelo koottu: $kansio/pyramidi.json"
  kokoa_nimiotaso "$kansio/pyramidi.json"
}

# NIMIÖTASO LUETTELOON nimiöshardin omasta pyramidi.jsonista: ladonnat
# (laatikot tasoittain) syntyvät vasta piirrossa, joten --vain-luettelo
# ei voi tietää niitä. Kenttä kopioidaan sellaisenaan.
kokoa_nimiotaso () {
  local luettelo="$1" shardi="$ULOS/nimio-$NIMIOVERSIO/pyramidi.json"
  [ -n "$NIMIOVERSIO" ] || return 0
  if [ ! -s "$shardi" ]; then
    echo "VIRHE: nimiöversio $NIMIOVERSIO annettu, mutta $shardi puuttuu" >&2
    return 1
  fi
  node -e '
    const fs = require("fs");
    const luettelo = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
    const shardi = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
    if (!shardi.nimiotaso?.versio) { console.error("nimiöshardin luettelossa ei ole nimiotaso-kenttää"); process.exit(1); }
    luettelo.nimiotaso = shardi.nimiotaso;
    fs.writeFileSync(process.argv[1], JSON.stringify(luettelo, null, 2) + "\n");
    console.log(`· nimiötaso luetteloon: versio ${shardi.nimiotaso.versio}, tasot ${shardi.nimiotaso.tasot.join(" ")}, nimiöitä ${Object.keys(shardi.nimiotaso.nimiot ?? {}).length}`);
  ' "$luettelo" "$shardi"
}

vertaa_luettelo () {
  # Kolmas argumentti: mitkä kerrokset poltettiin kokonaan uudestaan
  # (niiden ero ämpärin luetteloon on odotettu, ei vika).
  local uudet=""
  [ "$NOSTOVERSIO" != "$A_NOSTOVERSIO" ] && uudet="$uudet nosto"
  [ "$VIIVAVERSIO" != "$A_VIIVAVERSIO" ] && uudet="$uudet viiva"
  node -e '
    const fs = require("fs");
    const vanha = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
    const uusi = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
    const uudetKerrokset = (process.argv[3] ?? "").split(" ").filter(Boolean);
    const erot = [];
    const kentat = ["versio", "laatta", "muoto", "laatu", "patina", "nimiot"];
    for (const k of kentat) {
      if (JSON.stringify(vanha[k]) !== JSON.stringify(uusi[k])) erot.push(`${k}: ${vanha[k]} -> ${uusi[k]}`);
    }
    if (JSON.stringify(vanha.arkki) !== JSON.stringify(uusi.arkki)) erot.push("arkki");
    if (JSON.stringify(vanha.projektio) !== JSON.stringify(uusi.projektio)) erot.push("projektio");
    // Tasot z0-z7 mitoiltaan samat; z8 saa olla uusi.
    for (const t of vanha.tasot ?? []) {
      const u = (uusi.tasot ?? []).find((x) => x.z === t.z);
      if (!u) { erot.push(`taso z${t.z} katosi`); continue; }
      if (u.leveys !== t.leveys || u.korkeus !== t.korkeus) erot.push(`taso z${t.z} mitat`);
    }
    // Nostot: sama tunnus->tiiviste-joukko. Ero on VIKA, jos nostotasoa
    // ei poltettu uudestaan: luettelo lupaisi poltetuiksi merkkejä,
    // joita nykyisissä z5-z7-laatoissa ei ole, ja peli vaientaisi ne
    // elävästä kerroksesta (js/laattapyramidi.js nostoOnPoltettu) —
    // merkki katoaisi kartalta kokonaan.
    if (!uudetKerrokset.includes("nosto")) {
      const vn = vanha.nostotaso?.nostot ?? {};
      const un = uusi.nostotaso?.nostot ?? {};
      const lisa = Object.keys(un).filter((k) => !(k in vn));
      const pois = Object.keys(vn).filter((k) => !(k in un));
      const muuttui = Object.keys(vn).filter((k) => k in un && un[k] !== vn[k]);
      if (lisa.length || pois.length || muuttui.length) {
        erot.push(`nostot: +${lisa.length} -${pois.length} ~${muuttui.length}`
          + " (nostotaso on poltettava uudestaan: --nostoversio <uusi>)");
      }
      if ((vanha.nostotaso?.versio ?? null) !== (uusi.nostotaso?.versio ?? null)) erot.push("nostotaso.versio");
    }
    if (!uudetKerrokset.includes("viiva")) {
      if ((vanha.viivataso?.piirit ?? null) !== (uusi.viivataso?.piirit ?? null)) erot.push("viivataso.piirit");
      if ((vanha.viivataso?.versio ?? null) !== (uusi.viivataso?.versio ?? null)) erot.push("viivataso.versio");
      const vr = JSON.stringify(vanha.viivataso?.rajat ?? null);
      const ur = JSON.stringify(uusi.viivataso?.rajat ?? null);
      if (vr !== ur) erot.push("viivataso.rajat (viivataso on poltettava uudestaan: --viivaversio <uusi>)");
    }
    if (erot.length) {
      console.error("Luettelo eroaa ämpärin luettelosta muutenkin kuin z8:n osalta:");
      for (const e of erot) console.error("  - " + e);
      process.exit(1);
    }
    console.log("· luettelo täsmää ämpäriin uusia tasoja (z8, syvät z9-z10) lukuun ottamatta");
  ' "$ULOS/ampari-luettelo.json" "$ULOS/luettelo/pyramidi.json" "$uudet"
}

# EHEYSTARKISTUS ENNEN LUETTELON VIENTIÄ.
#
# Luettelo on pelin ainoa tieto pyramidista: se lupaa laatat, joita peli
# sitten pyytää. Jos yksikin shardi tuotti vähemmän laattoja kuin
# luettelon bittikartta lupaa, luettelo valehtelisi — ja laatat itse
# ovat harmittomia (peli ei pyydä niitä ilman luetteloa), joten
# oikea järjestys on: laatat saa viedä, luetteloa ei.
tarkista_eheys () {
  local lista="$1" avain="$2" tiedosto="$3"
  [ -s "$lista" ] || return 0
  echo "· eheystarkistus ($(wc -l < "$lista" | tr -d ' ') shardia)"
  if node "$JUURI/tools/poltto-edistyminen.mjs" eheys \
      --lokit "$ULOS/lokit" --shardit "$lista" "$avain" "$tiedosto"; then
    return 0
  fi
  if [ "$OHITA_EHEYS" -eq 1 ]; then
    echo "::warning::eheystarkistus ei täsmää, mutta --ohita-eheys annettiin" >&2
    return 0
  fi
  echo "VIRHE: laattoja puuttuu — LUETTELOA EI VIETY ämpäriin." >&2
  echo "Aja puuttuvat shardit uudestaan (--vain <shardi> tai --uudestaan)" >&2
  echo "ja aja sama komento sitten uudestaan; ohitus on --ohita-eheys." >&2
  return 1
}

vie_luettelo () {
  # Vietävä tiedosto voi olla myös yhdistetty luettelo (--nostot-ja-pallo).
  local polku="${1:-$ULOS/luettelo/pyramidi.json}"
  aws s3 cp "$polku" \
    "s3://$AMPARI/julisteet/pyramidi/pyramidi.json" \
    --endpoint-url "$PAATE" \
    --content-type application/json \
    --cache-control 'public, max-age=300' \
    --cli-connect-timeout "$AWS_YHTEYSAIKA" \
    --no-progress
  echo "· luettelo viety: versio $VERSIO, tasot z0…z8"
}

# --------------------------------------------------------------- pallo
#
# PALLON SARJA JA VERSIOVAHTI. js/pallo.js lepokerroksenKerrokset vaatii,
# että pallon laatat.json:in versio/viivat/nostot ovat samat kuin
# pyramidi.jsonin versio/viivataso.versio/nostotaso.versio. z8:n lisäys
# olemassa oleviin versioihin EI muuta yhtäkään niistä, joten pallon
# sarjaa ei tarvitse polttaa uudestaan. Uusi pohjaversio muuttaa, ja
# silloin tämä vaihe on pakollinen — ja js/pallo.js:n PALLO_LAATTAVERSIO
# on vaihdettava julkaisussa.
#
# SHARDIEN NIMET. Sama muoto kuin pyramidilla (pallo-001…), jotta
# työnkulun "Kaatuneiden shardien lokit" -askel ja `.valmis`-ohitus
# toimivat niille sellaisenaan.
pallon_shardit () {
  local i=1
  while [ "$i" -le "$PALLO_OSIA" ]; do
    printf 'pallo-%03d\n' "$i"
    i=$((i + 1))
  done
}

# PALLON SHARDIN VIENTI ON `cp --recursive` EIKÄ `sync`: osat ovat
# pistevieraat, joten jokainen shardi kirjoittaa vain omat avaimensa
# eikä kohteen listaus (87 381 avainta shardia kohti) tuottaisi mitään.
# DELTASARJA (KS 30.11.2026, S-34): vain luettelon muuttuneet laatat
# (tools/vie-delta.mjs lavasta: kovalinkit $ULOS/lokit/<shardi>-lavastus);
# tarkistusotos ja levyltä kopioidut ovat perussarjan laattoja eivätkä lähde.
vie_pallo_shardi () {
  local kansio="$1" ampariKansio="$2" luettelo="$ULOS/pallolaatat/laatat.json"
  # Tyhjä osa (osia enemmän kuin laattoja) ei ole virhe.
  [ -n "$(find "$kansio" -name '*.jpg' -print -quit)" ] || return 0
  if [ -n "$PALLO_DELTA_LAHDE" ]; then
    local lavastus
    lavastus="$ULOS/lokit/$(basename "$kansio")-lavastus"
    rm -rf "$lavastus"
    if [ -s "$ULOS/lokit/pallo-delta-lahde-listaus.json" ]; then
      node "$JUURI/tools/vie-delta.mjs" otos --listaus "$ULOS/lokit/pallo-delta-lahde-listaus.json" \
        --lista "$ULOS/pallolaatat/delta.json" "$kansio" || return 1
    fi
    node "$JUURI/tools/vie-delta.mjs" lavasta --luettelo "$luettelo" --pallo \
      --lavastus "$lavastus" "$kansio" || return 1
    kansio="$lavastus"
    [ -n "$(find "$kansio" -name '*.jpg' -print -quit)" ] || return 0
  fi
  aws s3 cp "$kansio" "s3://$AMPARI/$ampariKansio" --recursive \
    --endpoint-url "$PAATE" --exclude '*' --include '*.jpg' \
    --content-type image/jpeg \
    --cache-control 'public, max-age=31536000, immutable' \
    --cli-connect-timeout "$AWS_YHTEYSAIKA" \
    --no-progress >/dev/null
}

# YKSI PALLON SHARDI: laskee osansa omaan kansioonsa, vie sen ja
# merkitsee itsensä valmiiksi. Ämpärin kansio ja rantavalinta luetaan
# luetteloajon jäljistä ($ULOS/pallolaatat), jotta shardin voi ajaa
# uudestaan yksinään (`--vain pallo-007`).
pallon_yritys () {
  local nimi="$1" kansio="$2" i="$3" rantalippu="$4" ampariKansio="$5"
  local loki="$6" yritys="$7" alkoi="$8" vali="$9"
  # Tyhjä kansio jokaiseen yritykseen, ks. shardin_yritys.
  poista_varmasti "$kansio" || return 1
  mkdir -p "$kansio" "$ULOS/lokit"
  tila_kirjoita "$nimi" ajossa 0 0 "$alkoi" "$yritys" "$loki"
  tila_vahti "$nimi" "$loki" "$alkoi" "$yritys" "$kansio" '*.jpg' &
  local vahti=$!
  local koodi=0
  # shellcheck disable=SC2086
  (cd "$JUURI" && node tools/tee-pallolaatat.mjs \
      --min "$PALLO_MIN" --max "$PALLO_MAX" $PALLON_NOSTOT $rantalippu $PALLOLIPUT \
      $( [ -n "$PALLO_ALUE" ] && echo --alue "$PALLO_ALUE" ) \
      --tunniste "$PALLOTUNNISTE" --osa "$i/$PALLO_OSIA" \
      $( [ -n "$PALLO_LUETTELO" ] && echo --luettelo "$PALLO_LUETTELO" ) \
      $( [ -n "$PALLON_LAHDE" ] && echo --lahde "$PALLON_LAHDE" ) \
      $(pallon_delta_liput) \
      --noutovali "$vali" --ulos "$kansio") >"$loki" 2>&1 || koodi=$?
  kill "$vahti" 2>/dev/null || true
  wait "$vahti" 2>/dev/null || true
  if [ "$koodi" -ne 0 ]; then
    echo "VIRHE shardissa $nimi (yritys $yritys) — loki $loki" >&2
    tail -5 "$loki" >&2 || true
    return 1
  fi
  local kesto laattoja
  kesto=$(( $(date +%s) - alkoi ))
  laattoja="$(find "$kansio" -name '*.jpg' | wc -l | tr -d ' ')"
  echo "$nimi valmis: $laattoja laattaa, ${kesto} s"
  kirjaa_pallon_laskut "$nimi" "$kansio"
  if [ "$VIE" -eq 1 ]; then
    if ! vie_pallo_shardi "$kansio" "$ampariKansio"; then
      echo "VIRHE: shardin $nimi vienti epäonnistui (yritys $yritys)" >&2
      return 1
    fi
    if [ "$SIIVOA" -eq 1 ]; then rm -rf "$kansio"; fi
  fi
  printf '%s %s %s\n' "$laattoja" "$kesto" "$(ajon_tunnus)" > "$ULOS/lokit/$nimi.valmis"
  tila_kirjoita "$nimi" valmis "$laattoja" "$laattoja" "$alkoi" "$yritys" "$loki"
  return 0
}

aja_pallo_shardi () {
  local nimi="$1"
  local i="${nimi#pallo-}"
  case "$i" in ''|*[!0-9]*) echo "VIRHE: tuntematon shardi $nimi" >&2; return 2 ;; esac
  i=$((10#$i))
  [ "$i" -ge 1 ] && [ "$i" -le "$PALLO_OSIA" ] || {
    echo "VIRHE: $nimi ei ole osa 1…$PALLO_OSIA (anna sama --pallo-osia)" >&2; return 2; }
  local luettelokansio="$ULOS/pallolaatat"
  [ -s "$luettelokansio/kansio.txt" ] || {
    echo "VIRHE: $luettelokansio/kansio.txt puuttuu — aja ensin --vain-pallo," >&2
    echo "joka kokoaa luettelon ja kertoo ämpärin kansion." >&2; return 1; }
  local ampariKansio rantalippu=""
  ampariKansio="$(cat "$luettelokansio/kansio.txt")"
  # RANTAVALINTA LUETTELOSTA: shardin on koottava täsmälleen se sarja,
  # jonka luettelo lupaa (laatat.json `ranta`: null = rantaviivaa ei ole
  # laatoissa, koska pallo piirtää sen vektorina).
  if [ -s "$luettelokansio/laatat.json" ]; then
    rantalippu="$(node -e 'const j = JSON.parse(require("node:fs").readFileSync(process.argv[1], "utf8")); process.stdout.write(j.ranta ? "" : "--ilman-rantaa");' "$luettelokansio/laatat.json")" \
      || { echo "VIRHE: $luettelokansio/laatat.json: lukeminen epäonnistui ($nimi)" >&2; return 1; }
  fi
  local kansio="$ULOS/$nimi"
  local loki="$ULOS/lokit/$nimi.log"
  local uusintaloki="$ULOS/lokit/$nimi.uusinta.log"
  local pate='*.jpg'
  # Yksin ajettu shardi (`--vain pallo-007`) on yksi prosessi: sille
  # kelpaa yhden ajon todistetusti turvallinen tahti.
  local vali="${NOUTOVALI:-40}"
  local alkoi
  alkoi="$(date +%s)"
  if pallon_yritys "$nimi" "$kansio" "$i" "$rantalippu" "$ampariKansio" \
      "$loki" 1 "$alkoi" "$vali"; then return 0; fi
  echo "::warning::shardi $nimi kaatui — uusinta kerran (loki $uusintaloki)"
  if pallon_yritys "$nimi" "$kansio" "$i" "$rantalippu" "$ampariKansio" \
      "$uusintaloki" 2 "$alkoi" "$vali"; then return 0; fi
  # shellcheck disable=SC2046
  tila_kirjoita "$nimi" kaatui $(lue_edistys "$uusintaloki" "$kansio" "$pate") "$alkoi" 2 "$uusintaloki"
  echo "VIRHE: shardi $nimi kaatui kahdesti — muut shardit ajetaan silti loppuun" >&2
  return 1
}

# PALLON RANTAVALINTA (ks. polta_pallo): rantataso luettelossa = pohja on
# rannaton ja pallolla ranta on vektori, joten sarjaan ei polteta
# rantatasoa ja laatat.json saa `"ranta": null`. Oma funktio, jotta
# --lista näyttää saman valinnan kuin poltto tekee.
pallon_rantalippu () {
  local rantalippu=""
  if [ "$PALLON_RANTA" -eq 0 ] && [ -n "$RANTAVERSIO" ]; then
    rantalippu="--ilman-rantaa"
  fi
  echo "$rantalippu"
}

polta_pallo () {
  if [ "$VIE" -eq 1 ]; then vaadi_avaimet; fi
  [ -n "$PALLOTUNNISTE" ] || {
    echo "VIRHE: --pallo vaatii --pallotunniste <kirjain>. Pallon laatat ovat" >&2
    echo "vuoden välimuistissa, joten samaan kansioon ei kirjoiteta eri" >&2
    echo "sisältöä: nykyinen tunniste on js/pallo.js PALLO_LAATTATUNNISTE." >&2
    exit 2
  }
  (cd "$JUURI" && npm install --no-save --no-fund --no-audit sharp)
  local rantalippu
  # PALLOLLA RANTAVIIVA ON VEKTORI (js/pallovektorit.js), joten sarjaan ei
  # polteta rantatasoa: poltettu muste jäisi vektorin alle venytettynä
  # usvana ja levossa viiva näkyisi kahtena. `--pallon-ranta` palauttaa
  # sen, jos vektorikerros ei vielä ole julkaistu.
  #
  # PÄÄTÖS ON RANTATASON OLEMASSAOLO, ei tämän ajon lippu: rantataso
  # luettelossa tarkoittaa, että pohja on poltettu ILMAN rantaviivaa
  # (uusintapoltto 7.9.2026). Silloin sama valinta kuuluu myös
  # pelkkään pallon polttoon (`--vain-pallo`) ja z8:n lisäykseen —
  # muuten sarja saisi rantaviivan, jonka vektorikerros piirtää
  # toistamiseen. Ilman rantatasoa (vanha pohja) lippu ei tee mitään.
  rantalippu="$(pallon_rantalippu)"

  # 1. LUETTELO ENSIN, VIENTI VIIMEISENÄ. Luettelo kuvaa koko sarjan,
  #    joten shardit eivät kirjoita sitä (tee-pallolaatat `--osa`);
  #    kansio.txt kertoo vientipolun jo nyt, mutta laatat.json viedään
  #    vasta, kun kaikki osat ovat ämpärissä — peli koettaa sen
  #    olemassaoloa ennen laattojen käyttöä.
  local luettelokansio="$ULOS/pallolaatat"
  mkdir -p "$luettelokansio"
  # shellcheck disable=SC2086
  (cd "$JUURI" && node tools/tee-pallolaatat.mjs --vain-luettelo \
    --min "$PALLO_MIN" --max "$PALLO_MAX" $PALLON_NOSTOT $rantalippu \
    $( [ -n "$PALLO_ALUE" ] && echo --alue "$PALLO_ALUE" ) \
    $( [ -n "$PALLO_LUETTELO" ] && echo --luettelo "$PALLO_LUETTELO" ) \
    $( [ -n "$PALLON_LAHDE" ] && echo --lahde "$PALLON_LAHDE" ) \
    $(pallon_delta_liput) \
    --tunniste "$PALLOTUNNISTE" --ulos "$luettelokansio")
  local kansio
  kansio="$(cat "$luettelokansio/kansio.txt")"

  # 1b. YLIKIRJOITUSSUOJA (sama kaava kuin tools/tee-etusivupallo.mjs).
  #     Pallon laatat ovat vuoden välimuistissa, joten valmiiseen
  #     kansioon ei kirjoiteta eri sisältöä: selaimet ja välipalvelimet
  #     jakaisivat vanhaa ja uutta sekaisin. Kansio on VARATTU, kun sen
  #     laatat.json on ämpärissä — luettelo viedään viimeisenä, joten
  #     kesken jäänyt ajo ei lukitse kansiota eikä suoja estä jatkamista.
  #     Verkkovika ei kaada polttoa, vain varoittaa.
  if [ "$VIE" -eq 1 ] && [ "$KORVAA" -eq 0 ]; then
    local koodi
    koodi="$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 \
      "https://media.matkakirja.app/${kansio}laatat.json" 2>/dev/null || echo 000)"
    case "$koodi" in
      200)
        echo "VIRHE: $kansio on jo ämpärissä (laatat.json)." >&2
        echo "Anna uusi --pallotunniste (tai uusi --versio) tai --korvaa," >&2
        echo "jos vanha sarja saa hävitä." >&2
        exit 2 ;;
      404|403) ;;
      *) echo "::warning::pallon ylikirjoitussuojaa ei voitu tarkistaa (HTTP $koodi)" ;;
    esac
  fi

  # 1c. PALLON DELTA (KS 30.11.2026, S-34): ei palvelinkopiota. Luettelon
  #     delta.perus/muuttuneet osoittavat muuttumattomat perussarjaan; shardit
  #     vievät vain muuttuneet ja perityt viedään luettelon edellä (3).
  if [ -n "$PALLO_DELTA_LAHDE" ]; then
    node "$JUURI/tools/vie-delta.mjs" kuiva --luettelo "$luettelokansio/laatat.json" --pallo \
      --perityt "$luettelokansio/delta.json" | sed 's/^/· pallon delta: /' || return 1
    pallon_delta_listaus || return 1
  fi

  # 2. SHARDIT RINNAKKAIN, sama xargs-logiikka kuin pyramidilla.
  local rinnakkain="$YTIMET"
  if [ "$rinnakkain" -gt "$PALLO_OSIA" ]; then rinnakkain="$PALLO_OSIA"; fi
  # NOUTOTAHTI RINNAKKAISUUDEN MUKAAN (tee-pallolaatat YHTEISTAHTI_MS):
  # 15 ms × rinnakkaiset prosessit on yhteensä noin 66 noutoa sekunnissa.
  # Osia on ytimiä enemmän, joten kerroin on PROSESSIEN eikä osien määrä.
  [ -n "$NOUTOVALI" ] || NOUTOVALI=$((15 * rinnakkain))
  local lista="$ULOS/lokit/pallo-ajossa.txt"
  : > "$lista"
  # Koko sarjan shardilista (myös valmiit) edistymisraportille ja
  # eheystarkistukselle: molemmat kysyvät "mitä tähän ajoon kuuluu",
  # eivät "mitä juuri nyt ajetaan".
  pallon_shardit > "$ULOS/lokit/pallo-shardit.txt"
  echo pallo > "$ULOS/lokit/vaihe.txt"
  local nimi
  for nimi in $(pallon_shardit); do
    if [ "$UUDESTAAN" -eq 0 ] && valmis_tasmaa "$nimi"; then
      echo "· ohitetaan valmis shardi $nimi"
      continue
    fi
    echo "$nimi" >> "$lista"
  done
  local maara
  maara="$(wc -l < "$lista" | tr -d ' ')"
  # Aaltosulkeet ovat pakolliset: Macin bash 3.2 luki ajatusviivan (–)
  # muuttujan nimeen ja kaatui "PALLO_MIN?: unbound variable" (ajo
  # 34187497222, 8.9.2026) juuri ennen pallon shardien polttoa.
  echo "· pallon sarja $kansio (tasot ${PALLO_MIN}–${PALLO_MAX}${PALLO_ALUE:+, alue $PALLO_ALUE})"
  echo "· pallon shardeja ajossa $maara / $PALLO_OSIA (rinnakkain $rinnakkain,"
  echo "  noutovali $NOUTOVALI ms, ranta ${rantalippu:-mukaan})"
  [ -n "$PALLON_LAHDE" ] && echo "  lähteet levyltä: $PALLON_LAHDE (ei verkkonoutoja)"
  [ -n "$PALLO_LUETTELO" ] && echo "  luettelo: $PALLO_LUETTELO (ei viety ämpäriin)"
  local alkoi virhe=0
  alkoi="$(date +%s)"
  vie_lapsille
  xargs -P "$rinnakkain" -I{} "$ITSE" --lapsi --vain {} \
    --pallotunniste "$PALLOTUNNISTE" --pallo-osia "$PALLO_OSIA" \
    --pallo-tasot "$PALLO_MIN-$PALLO_MAX" --noutovali "$NOUTOVALI" \
    --ulos "$ULOS" \
    $( [ -n "$PALLO_LUETTELO" ] && echo --pallo-luettelo "$PALLO_LUETTELO" ) \
    $( [ -n "$PALLON_LAHDE" ] && echo --pallon-lahde "$PALLON_LAHDE" ) \
    $( [ -z "$PALLON_NOSTOT" ] && echo --pallo-ilman-nostoja ) \
    $( [ "$VIE" -eq 1 ] || echo --ei-vie ) \
    $( [ "$SIIVOA" -eq 1 ] && echo --siivoa ) \
    < "$lista" || virhe=1
  local kesto
  kesto=$(( $(date +%s) - alkoi ))
  echo "· pallon laatat: ${kesto} s ($(awk -v k="$kesto" 'BEGIN { printf "%.1f", k / 3600 }') h)"
  if [ "$virhe" -ne 0 ] && ! tarkista_kesken "$lista" \
      "VIRHE: yksi tai useampi pallon shardi kaatui. Kesken jääneet:"; then
    echo "Aja uudestaan: tools/polta-paikallisesti.sh --vain-pallo" >&2
    echo "  --pallotunniste $PALLOTUNNISTE --pallo-osia $PALLO_OSIA" >&2
    return 1
  fi

  # 3. EHEYSTARKISTUS JA LUETTELO VIIMEISENÄ.
  tarkista_eheys "$ULOS/lokit/pallo-shardit.txt" --pallo "$luettelokansio/laatat.json" \
    || return 1
  if [ -n "$PALLO_DELTA_LAHDE" ]; then
    vie_pallo_perityt "$kansio" "$luettelokansio/delta.json" || return 1
  fi
  if [ "$VIE" -eq 1 ]; then
    aws s3 cp "$luettelokansio/laatat.json" "s3://$AMPARI/${kansio}laatat.json" \
      --endpoint-url "$PAATE" --content-type application/json \
      --cache-control 'public, max-age=3600' \
      --cli-connect-timeout "$AWS_YHTEYSAIKA" --no-progress
    echo "· pallon sarja viety: $kansio"
  fi
  echo "  MUISTA: js/pallo.js PALLO_LAATTAVERSIO ja PALLO_LAATTATUNNISTE"
  echo "  osoittamaan tähän kansioon, jos ne eivät jo osoita."
}


# ------------------------------------------- paikallinen lähdekansio
#
# LÄHDELAATAT LEVYLLE KERRAN, EI 87 381 KERTAA VERKOSTA.
#
# Mitattu 18.9.2026: pallon 16 shardia kestivät 20 minuuttia ja CPU jäi
# alle 20 %:n — aika kului lähdelaattojen HTTP-noutoon ämpäristä 240 ms:n
# noutovälillä. Pohja- ja viivataso EIVÄT muutu tässä ajossa, joten ne
# synkronoidaan kerran s3-komennolla (kymmeniä rinnakkaisia pyyntöjä,
# aws_viritys) ja nostotaso otetaan suoraan juuri poltettujen shardien
# työkansioista. Sen jälkeen tee-pallolaatat lukee jokaisen lähdelaatan
# levyltä (--lahde) eikä noutoväli merkitse mitään.
#
# Tulos on kansio, jonka rakenne on sama kuin ämpärin
# `julisteet/pyramidi/` alla: <versio>/z<z>, <viivaversio>/viivat/z<z>,
# <nostoversio>/nostot/z<z>.
kokoa_lahde () {
  local lahde="$ULOS/lahde"
  vaadi_avaimet
  # Pallon taso Z lukee pyramidin tasoa z = max(0, Z-1) (tee-pallolaatat
  # lahdetaso), joten tarvittava kaista on yksi tasoa kapeampi.
  local zmin=$(( PALLO_MIN > 0 ? PALLO_MIN - 1 : 0 ))
  local zmax=$(( PALLO_MAX > 0 ? PALLO_MAX - 1 : 0 ))
  local z
  echo "· lähdelaatat levylle: $lahde (pyramidin tasot z${zmin}–z${zmax})"
  local alkoi
  alkoi="$(date +%s)"
  # DELTASARJA (KS 30.11.2026, S-34): muuttumattomat pohjalaatat asuvat
  # perussarjan versiossa (luettelon delta.perus), joten sekin levylle;
  # tee-pallolaatat valitsee laatan kansion deltanKansio-säännöllä.
  local perus="" pl="${PALLO_LUETTELO:-$ULOS/luettelo/pyramidi.json}" v
  [ -s "$pl" ] && perus="$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1])).delta?.perus ?? "")' "$pl")"
  z="$zmin"
  while [ "$z" -le "$zmax" ]; do
    for v in "$VERSIO" $perus; do
      mkdir -p "$lahde/$v/z$z"
      aws s3 sync "s3://$AMPARI/julisteet/pyramidi/$v/z$z/" "$lahde/$v/z$z/" \
        --endpoint-url "$PAATE" --exclude '*' --include '*.webp' \
        --cli-connect-timeout "$AWS_YHTEYSAIKA" --no-progress >/dev/null
    done
    if [ -n "$VIIVAVERSIO" ]; then
      mkdir -p "$lahde/$VIIVAVERSIO/viivat/z$z"
      aws s3 sync "s3://$AMPARI/julisteet/pyramidi/$VIIVAVERSIO/viivat/z$z/" \
        "$lahde/$VIIVAVERSIO/viivat/z$z/" \
        --endpoint-url "$PAATE" --exclude '*' --include '*.webp' \
        --cli-connect-timeout "$AWS_YHTEYSAIKA" --no-progress >/dev/null
    fi
    # RANTATASO vain jos se tulee sarjaan (oletuksena pallolla on vektori).
    if [ -n "$RANTAVERSIO" ] && [ "$PALLON_RANTA" -eq 1 ]; then
      mkdir -p "$lahde/$RANTAVERSIO/ranta/z$z"
      aws s3 sync "s3://$AMPARI/julisteet/pyramidi/$RANTAVERSIO/ranta/z$z/" \
        "$lahde/$RANTAVERSIO/ranta/z$z/" \
        --endpoint-url "$PAATE" --exclude '*' --include '*.webp' \
        --cli-connect-timeout "$AWS_YHTEYSAIKA" --no-progress >/dev/null
    fi
    z=$((z + 1))
  done
  # NOSTOTASO EI TULE ÄMPÄRISTÄ vaan juuri poltetuista shardeista: se on
  # tämän ajon uusi kerros, ja levyllä se on jo valmiina.
  local d zn
  for d in "$ULOS"/nosto-*/nostot/z*; do
    [ -d "$d" ] || continue
    zn="$(basename "$d")"
    mkdir -p "$lahde/$NOSTOVERSIO/nostot"
    rm -rf "${lahde:?}/$NOSTOVERSIO/nostot/$zn"
    cp -R "$d" "$lahde/$NOSTOVERSIO/nostot/$zn"
  done
  local kesto n
  kesto=$(( $(date +%s) - alkoi ))
  n="$(find "$lahde" -name '*.webp' | wc -l | tr -d ' ')"
  echo "· lähdekansio valmis: $n laattaa, ${kesto} s"
  PALLON_LAHDE="$lahde"
}

# POISTO FINDERIN KILPAILUA VASTEN (25.9.2026): avoin Finder-ikkuna voi
# kirjoittaa .DS_Storen kesken rm -rf:n, jolloin poisto kaatuu "Directory not
# empty" ja set -e katkaisee ajon (pallon lähdekansio) tai kansioon jää
# vanhoja laattoja (shardin uusinta). Yritetään muutaman kerran.
poista_varmasti () {
  local k
  for k in 1 2 3 4 5; do rm -rf "$1" 2>/dev/null && [ ! -e "$1" ] && return 0; sleep 2; done
  echo "VIRHE: $1 ei poistunut" >&2
  return 1
}

# LÄHDELAATAT LEVYN SHARDEISTA (ei ämpäristä): täyden polton shardit
# ovat vielä levyllä (ilman --siivoa), joten pallon sarja kootaan niistä
# kloonaamalla (APFS `cp -c`: ei kopioi tavuja). Rakenne on sama kuin
# ämpärissä: <lahde>/<versio>/z*/…, <lahde>/<viivaversio>/viivat/z*/….
# Rantataso jätetään pois kuten kokoa_lahde tekee oletuksena.
kokoa_lahde_levylta () {
  local lahde="$ULOS/lahde-levylta"
  local alkoi kansio d zn
  alkoi="$(date +%s)"
  poista_varmasti "$lahde" || return 1
  mkdir -p "$lahde/$VERSIO"
  # Reseptin pohjashardit: z0…z4 ja z5-01…z7-NN (ks. reseptin_shardit).
  for kansio in "$ULOS"/z0-z6 "$ULOS"/z7? "$ULOS"/z[0-9] "$ULOS"/z[5-7]-[0-9]* "$ULOS"/z8-*; do
    [ -d "$kansio" ] || continue
    for d in "$kansio"/z*; do
      [ -d "$d" ] || continue
      zn="$(basename "$d")"
      mkdir -p "$lahde/$VERSIO/$zn"
      cp -Rc "$d"/. "$lahde/$VERSIO/$zn/" 2>/dev/null || cp -R "$d"/. "$lahde/$VERSIO/$zn/"
    done
  done
  if [ -n "$VIIVAVERSIO" ]; then
    for kansio in "$ULOS"/viiva-*; do
      [ -d "$kansio/viivat" ] || continue
      for d in "$kansio"/viivat/z*; do
        [ -d "$d" ] || continue
        zn="$(basename "$d")"
        mkdir -p "$lahde/$VIIVAVERSIO/viivat/$zn"
        cp -Rc "$d"/. "$lahde/$VIIVAVERSIO/viivat/$zn/" 2>/dev/null || cp -R "$d"/. "$lahde/$VIIVAVERSIO/viivat/$zn/"
      done
    done
  fi
  if [ -n "$RANTAVERSIO" ] && [ "$PALLON_RANTA" -eq 1 ]; then
    for kansio in "$ULOS"/ranta-*; do
      [ -d "$kansio/ranta" ] || continue
      for d in "$kansio"/ranta/z*; do
        [ -d "$d" ] || continue
        zn="$(basename "$d")"
        mkdir -p "$lahde/$RANTAVERSIO/ranta/$zn"
        cp -Rc "$d"/. "$lahde/$RANTAVERSIO/ranta/$zn/" 2>/dev/null || cp -R "$d"/. "$lahde/$RANTAVERSIO/ranta/$zn/"
      done
    done
  fi
  local n
  n="$(find "$lahde" -name '*.webp' | wc -l | tr -d ' ')"
  echo "· lähdekansio levyn shardeista: $lahde, $n laattaa, $(( $(date +%s) - alkoi )) s"
  PALLON_LAHDE="$lahde"
}

# ----------------------------------- yksi ajo: nostotaso + pallo + luettelo
#
# POLTTO ILMAN VÄLITILAA (omistaja 18.9.2026, Raamattu AGENTIT TARKENNUS 10
# kohta 20). 18.9.2026 nostotaso ja pallon Mercator-sarja poltettiin
# erikseen, ja ämpärin luettelo (julisteet/pyramidi/pyramidi.json) vietiin
# ENNEN pallon sarjaa. Pelin lepokerros vaatii, että pallon laatat.json:in
# `nostot` on sama kuin luettelon nostotaso.versio (js/pallolaatat.js
# lepokerroksenKerrokset), joten pallo oli pelaajille sumea 1 h 15 min.
#
# Tässä tilassa järjestys on:
#   1. nostotason shardit uuteen versiopolkuun ja vienti ämpäriin
#      (uusi polku, jota kukaan ei vielä lue — näkymätön pelille),
#   2. yhdistetty luettelo PAIKALLISESTI (yhdista-nostoluettelo.mjs),
#      ei vientiä,
#   3. pallon shardit, jotka lukevat luettelon levyltä (--luettelo) ja
#      lähdelaatat levyltä (--lahde); pallon laatat.json viedään vasta
#      kun kaikki osat ovat ämpärissä (polta_pallo vaihe 3),
#   4. VASTA NYT luettelo ämpäriin.
#
# Ämpärin tila on siis joka hetki ehjä: vanha luettelo + vanha pallo, tai
# uusi luettelo + uusi pallo. Väliaikaa ei ole.
polta_nostot_ja_pallo () {
  [ -n "$PALLOTUNNISTE" ] || {
    echo "VIRHE: --nostot-ja-pallo vaatii --pallotunniste <kirjain>." >&2; exit 2; }
  [ "$NOSTOVERSIO" != "${A_NOSTOVERSIO:-}" ] || {
    echo "VIRHE: --nostot-ja-pallo vaatii UUDEN --nostoversio <v>. Ämpärissä on" >&2
    echo "$A_NOSTOVERSIO, ja nostolaatat ovat ikuisessa välimuistissa." >&2
    exit 2; }
  if [ "$SIIVOA" -eq 1 ]; then
    echo "::warning::--siivoa ohitetaan: nostolaattoja tarvitaan pallon lähteenä"
    SIIVOA=0
  fi

  # 1. NOSTOTASON SHARDIT.
  local lista="$ULOS/lokit/ajossa.txt"
  shardit | awk -F'|' '{ print $1 }' > "$ULOS/lokit/shardit.txt"
  echo pyramidi > "$ULOS/lokit/vaihe.txt"
  : > "$lista"
  local nimi
  while IFS='|' read -r nimi _; do
    [ -n "$nimi" ] || continue
    if [ "$UUDESTAAN" -eq 0 ] && valmis_tasmaa "$nimi"; then
      echo "· ohitetaan valmis shardi $nimi"
      continue
    fi
    echo "$nimi" >> "$lista"
  done <<EOF
$(shardit)
EOF
  local maara alkoi virhe=0
  maara="$(wc -l < "$lista" | tr -d ' ')"
  echo "· nostotason shardeja ajossa $maara (rinnakkain $YTIMET)"
  alkoi="$(date +%s)"
  vie_lapsille
  xargs -P "$YTIMET" -I{} "$ITSE" --lapsi --vain {} \
    --sarjat nostot --versio "$VERSIO" --viivaversio "$VIIVAVERSIO" \
    --nostoversio "$NOSTOVERSIO" --rantaversio "$RANTAVERSIO" \
    --laatu "$LAATU" --patina "$PATINA" \
    --piirit "$PIIRIT" --korkeus "$KORKEUS" --ulos "$ULOS" \
    $( [ "$VIE" -eq 1 ] || echo --ei-vie ) \
    < "$lista" || virhe=1
  echo "· nostotaso: $(( $(date +%s) - alkoi )) s"
  # XARGSIN KOODI VS. VALMIS-MERKIT: sama vahti kuin muissa xargs-ajoissa
  # (ks. tarkista_kesken) — tämä polku ei käyttänyt sitä ennen 29.9.2026,
  # joten ohimenevä xargs-lapsen virhe (esim. rikkinäinen putki) vietiin
  # tässä aina kaatumiseksi, vaikka kaikki shardit olisivat valmiita.
  if [ "$virhe" -ne 0 ] && ! tarkista_kesken "$lista" \
      "VIRHE: nostotason shardi kaatui — luetteloa EI viety, ämpäri ennallaan. Kesken jääneet:"; then
    return 1
  fi

  # 2. LUETTELO PAIKALLISESTI, EI VIENTIÄ.
  echo luettelo > "$ULOS/lokit/vaihe.txt"
  kokoa_luettelo
  # Maittaiset nostotasot shardeista luetteloon (luettelojobi ei tunne maita).
  node "$JUURI/tools/kokoa-nostotasot.mjs" --ulos "$ULOS" \
    --luettelo "$ULOS/luettelo/pyramidi.json" \
    --ampari "$ULOS/ampari-luettelo.json" --pohja-ennallaan || return 1
  tarkista_eheys "$ULOS/lokit/shardit.txt" --luettelo "$ULOS/luettelo/pyramidi.json" \
    || return 1
  # Nostotasoajo tuntee vain nostotason; muut kentät kannetaan ämpärin
  # luettelosta (tools/yhdista-nostoluettelo.mjs).
  node "$JUURI/tools/yhdista-nostoluettelo.mjs" \
    --ampari "$ULOS/ampari-luettelo.json" \
    --poltto "$ULOS/luettelo/pyramidi.json" \
    --ulos "$ULOS/luettelo/pyramidi-yhdistetty.json"
  PALLO_LUETTELO="$ULOS/luettelo/pyramidi-yhdistetty.json"

  # 3. LÄHDELAATAT LEVYLLE JA PALLON SARJA.
  if [ "$EI_LAHDETTA" -eq 0 ]; then kokoa_lahde; fi
  polta_pallo || return 1

  # 4. LUETTELO VASTA NYT (pallon laatat.json on jo ämpärissä).
  if [ "$VIE" -eq 1 ]; then
    vie_luettelo "$PALLO_LUETTELO"
    echo "· yhdistetty luettelo viety VIIMEISENÄ: nostotaso $NOSTOVERSIO"
  else
    echo "· (--ei-vie: luetteloa ei viety; se on $PALLO_LUETTELO)"
  fi
  echo ""
  echo "  MUISTA: js/pallo.js PALLO_LAATTATUNNISTE = '$PALLOTUNNISTE' ja"
  echo "  versio julkaistava (docs/roolitus.md Julkaisusäännöt)."
}

# ============================================================ pääohjelma

mkdir -p "$ULOS/lokit"

# Oletukset ämpärin luettelosta. Luettelo luetaan AINA (välimuistista
# toisella kerralla), koska shardilista riippuu siitä, vaihtuuko nosto-
# tai viivaversio — vaihtuva versio polttaa koko kerroksen, ei vain z8:aa.
eval "$(lue_ampari)"
VERSIO="${VERSIO:-$A_VERSIO}"
VIIVAVERSIO="${VIIVAVERSIO:-$A_VIIVAVERSIO}"
NOSTOVERSIO="${NOSTOVERSIO:-$A_NOSTOVERSIO}"
RANTAVERSIO="${RANTAVERSIO:-$A_RANTAVERSIO}"
LAATU="${LAATU:-$A_LAATU}"
PATINA="${PATINA:-$A_PATINA}"
PIIRIT="${PIIRIT:-$A_PIIRIT}"

# NOSTOT ILMAN NIMIÖITÄ (25.9.2026, omistajan löydös koepyramidista: nostoja
# ei voinut klikata). Tuotannon nostotaso on poltettu lipulla
# --nostot-ilman-nimioita: laattaan tulee vain merkki, luettelon maakirjaus
# saa `nimiot: false`, ja peli piirtää noston nimen elävänä ja
# napautettavana (js/laattapyramidi.js nostotasonNimetElavina). Ilman lippua
# poltettu nostotaso kantaa nimet, eikä kirjauksessa ole kenttää — peli
# vaientaa silloin elävät nostot EIKÄ latoa kohdemaan nostolaatastoa
# (KOHDEMAAN_NIMIOT_ELAVINA), joten nostot katoavat kartalta ja niitä ei voi
# napauttaa. Uusi nostoversio polttaa siksi samalla tavalla kuin ämpärin.
case " $NOSTOLIPUT " in
  *" --nostot-ilman-nimioita "*) ;;
  *)
    if [ "${A_NOSTOT_ILMAN_NIMIOITA:-0}" = "1" ] && [ "$NOSTOVERSIO" != "${A_NOSTOVERSIO:-}" ] && [ "$ILMAN_NOSTOJA" -eq 0 ] \
      && { [ "$SARJAT" = "nostot" ] || [ "$SARJAT" = "kaikki" ] || [ "$SARJAT" = "z0-z7" ] || [ "$SARJAT" = "z8" ]; }; then
      echo "VIRHE: ämpärin nostotaso on poltettu ilman nimiöitä (nimiot: false), mutta" >&2
      echo "uusi nostoversio $NOSTOVERSIO poltettaisiin nimien kanssa. Anna" >&2
      echo "--nostoliput \"--nostot-ilman-nimioita\" (resepti 2026-09-25 antaa sen itse)." >&2
      exit 2
    fi ;;
esac

# SYVÄ SARJA JATKAA ÄMPÄRIN POHJAA, joten sen on piirryttävä samoilla
# pohjalipuilla kuin versio poltettiin (aja-*.sh: --data, --yhteisliput,
# --pohjaliput). Rantaviiva on ainoa, jonka luettelo kertoo varmasti:
# rannaton pohja + rantaviivallinen z9 olisi eri kartta.
if [ "$SARJAT" = "syva" ] && [ "${A_POHJA_RANTA:-kylla}" = "ei" ] && [ "$ILMAN_RANTAVIIVAA" -ne 1 ]; then
  case " $POHJALIPUT " in
    *" --ilman-rantaviivaa "*) ;;
    *) echo "VIRHE: ämpärin pohja $VERSIO on rannaton; anna syvälle sarjalle" >&2
       echo "--pohjaliput \"--ilman-rantaviivaa …\" (samat pohjaliput kuin version poltossa)." >&2
       exit 2 ;;
  esac
fi

# Rannaton pohja on UUSI versio, ei lisä vanhaan: ämpärin nykyisen
# version alle ei kirjoiteta eri sisältöä (laatat ovat vuoden
# välimuistissa). Ja koska pohjan versio vaihtuu, pallon sarja on
# poltettava samasta versiosta tai lepokerros sammuu.
# SYVÄ SARJA (26.9.2026) ei polta viiva-, nosto- eikä pallotasoa eikä vie
# luetteloa (PELIN_SYVIN_TASO), joten nämä ehdot eivät koske sitä; sen oma
# versio tarkistetaan samoin (ei ämpärin nykyinen).
if [ "$ILMAN_RANTAVIIVAA" -eq 1 ] && [ "$VAIN_PALLO" -eq 0 ] && [ "$SARJAT" = "syva" ]; then
  [ "$VERSIO" != "$A_VERSIO" ] || {
    echo "VIRHE: --versio $VERSIO on ämpärin nykyinen versio; syvä sarja rannattomalle" >&2
    echo "pohjalle menee omaan versioonsa (esim. <pohja>s-pohja, z0-z8 palvelinkopiona)." >&2
    exit 2 ; }
fi
if [ "$ILMAN_RANTAVIIVAA" -eq 1 ] && [ "$VAIN_PALLO" -eq 0 ] && [ "$SARJAT" != "syva" ]; then
  [ "$VERSIO" != "$A_VERSIO" ] || {
    echo "VIRHE: --versio $VERSIO on ämpärin nykyinen versio. Rannaton pohja" >&2
    echo "tarvitsee oman polkunsa; anna uusi --versio." >&2
    exit 2 ; }
  # KAIKKI KOLME MERKKITASOA UUSIIN VERSIOIHIN. Uusintapoltto ajaa myös
  # viiva- ja nostotason, ja ne kirjoittaisivat oletuksena ämpärin
  # NYKYISIIN versiopolkuihin — polkuihin, jotka ovat selaimissa vuoden
  # välimuistissa. Sama polku, eri sisältö on juuri se virhe, jota
  # versiointi estää. DELTA ei polta niitä (versiot pysyvät luettelon).
  for parivi in "viivaversio:$VIIVAVERSIO:$A_VIIVAVERSIO" \
                "nostoversio:$NOSTOVERSIO:$A_NOSTOVERSIO"; do
    [ -z "$DELTA" ] || break
    nimi="${parivi%%:*}"; loput="${parivi#*:}"
    uusi="${loput%%:*}"; vanha="${loput#*:}"
    [ "$uusi" != "$vanha" ] || {
      echo "VIRHE: --ilman-rantaviivaa polttaa myös viiva- ja nostotason;" >&2
      echo "anna niille uudet versiot: --$nimi <uusi> (nyt $uusi = ämpärin)." >&2
      exit 2 ; }
  done
  # Kaksivaiheisen ajon ensimmäinen vaihe (--ei-luetteloa) vie vain
  # laatat uusiin versiopolkuihin; luetteloa ei synny, joten vahti ei
  # voi sammua. Pallo vaaditaan vasta luettelon kokoavalta ajolta.
  if [ "$VIE" -eq 1 ] && [ "$PALLO" -ne 1 ] && [ "$LUETTELO" -eq 1 ] && [ "$LISTA" -eq 0 ] && [ "$LAPSI" -eq 0 ]; then
    echo "VIRHE: --ilman-rantaviivaa vaatii --pallo --pallotunniste <kirjain>:" >&2
    echo "pohjan versio vaihtuu, ja lepokerroksen versiovahti (js/pallo.js" >&2
    echo "lepokerroksenKerrokset) sammuttaa kerroksen, kunnes pallon sarja on" >&2
    echo "poltettu samasta versiosta." >&2
    exit 2
  fi
fi

if [ "$LISTA" -eq 1 ]; then
  # --vain-pallo ei polta yhtään pyramidin shardia, joten niitä ei listata.
  if [ "$VAIN_PALLO" -eq 0 ]; then
    shardit | awk -F'|' '{ printf "%-14s %s\n", $1, $2 }'
  fi
  if [ "$PALLO" -eq 1 ]; then
    pallon_shardit | awk -v n="$PALLO_OSIA" -v a="$PALLO_MIN" -v b="$PALLO_MAX" \
      -v l="$(pallon_rantalippu) $PALLOLIPUT$( [ -n "$PALLO_DELTA_LAHDE" ] && echo " $(pallon_delta_liput)")" \
      '{ printf "%-14s pallon Mercator-sarja z%s-%s, osa %d/%s %s\n", $1, a, b, NR, n, l }'
  fi
  exit 0
fi

# RINNAKKAISUUS TIEDOSTOSTA (Fable 26.9.2026: ytimien vaihto ei saa vaatia
# killiä). Jos POLTTO_YTIMET_TIEDOSTO on asetettu, xargs ajetaan
# ylärajalla ja jokainen lapsi odottaa ennen shardinsa alkua vapaata
# paikkaa. Raja luetaan tiedostosta joka yrityksellä, joten polttovahti
# muuttaa rinnakkaisuutta kirjoittamalla tiedostoon: käynnissä olevat
# shardit ajetaan loppuun, uudet alkavat vasta, kun paikkoja on vapaana.
# Paikat ovat mkdir-lukkoja (atominen); vanhempi tyhjentää ne ajon alussa,
# joten tapetun ajon jäämät eivät vie paikkoja. Ei EXIT-ansaa: shardin
# taustatyöt perisivät sen ja vapauttaisivat paikan kesken.
PAIKKA=""
odota_paikka () {
  local t="${POLTTO_YTIMET_TIEDOSTO:-}" d="$ULOS/lokit/paikat" raja i
  [ -n "$t" ] || return 0
  mkdir -p "$d"
  while :; do
    raja="$(tr -dc 0-9 < "$t" 2>/dev/null)"
    [ -n "$raja" ] && [ "$raja" -ge 1 ] || raja=1
    i=1
    while [ "$i" -le "$raja" ]; do
      if mkdir "$d/$i" 2>/dev/null; then PAIKKA="$d/$i"; return 0; fi
      i=$((i + 1))
    done
    sleep 10
  done
}

# Lapsiprosessi (xargs) ajaa yhden shardin ilman esitarkistuksia.
# KOODI TALTEEN JA PAIKKA AINA VAPAAKSI (27.9.2026). Ennen tätä `set -e`
# lopetti lapsen heti kaatuneen shardin kohdalla, jolloin paikka jäi
# varatuksi, ja epäonnistunut rmdir lopetti lapsen koodilla 1 ilman
# riviäkään lokiin. Syvä Z10 -ajo 26.–27.9. päättyi koodiin 1, vaikka
# kaikki 507 shardia olivat valmiita — mikä lapsi ja miksi, ei näkynyt.
if [ "$LAPSI" -eq 1 ] && [ -n "$VAIN" ]; then
  odota_paikka
  k=0
  case "$VAIN" in
    pallo-*) aja_pallo_shardi "$VAIN" || k=$? ;;
    *) aja_shardi "$VAIN" || k=$? ;;
  esac
  [ -z "$PAIKKA" ] || rmdir "$PAIKKA" 2>/dev/null || true
  [ "$k" -eq 0 ] || echo "VIRHE: lapsi $VAIN päättyi koodilla $k" >&2
  exit "$k"
fi

[ "$VIE" -eq 1 ] && vaadi_avaimet
# PALLON SARJA EI TARVITSE SELAINTA EIKÄ AINEISTOA: se lukee valmiit
# laatat ämpäristä ja piirtää sharpilla. Esitarkistus (Natural Earth,
# Chromium, korkeuspalat) ajetaan vain, kun pyramidia poltetaan.
if [ "$VAIN_PALLO" -eq 1 ] || [ "${VAIN#pallo-}" != "$VAIN" ]; then
  tarkista_node
else
  esitarkistus
fi

# EDISTYMISRAPORTOINTI PÄÄLLE. Tunnus on työnkulun ajo-id tai
# paikallisen ajon aikaleima, ja osoite tulostetaan heti: Fable lukee
# raportin curlilla eikä odota ajon loppumista.
[ -n "$AJO_ID" ] || AJO_ID="$(date +%Y%m%d-%H%M%S)"
RAPORTOI=1
trap lopetus EXIT
# Keskeytys (työnkulun peruutus) ajaa EXIT-ansan vain, jos signaali on
# napattu: muuten valmis.json jäisi kirjoittamatta juuri siitä ajosta,
# jonka kohtalo eniten kiinnostaa.
trap 'exit 130' INT
trap 'exit 143' TERM
# EDELLISEN AJON SHARDILISTAT POIS. Työkansio elää ajojen yli, ja
# vanha lista tekisi raporttiin kymmeniä ikuisesti "jonossa" olevia
# shardeja, jotka eivät kuulu tähän ajoon lainkaan.
rm -f "$ULOS/lokit/shardit.txt" "$ULOS/lokit/pallo-shardit.txt"
rm -rf "$ULOS/lokit/paikat"
echo poltto > "$ULOS/lokit/vaihe.txt"

echo "Paikallinen poltto — sarjat $SARJAT, ytimiä $YTIMET"
echo "  ajo-id  $AJO_ID"
echo "  raportti https://media.matkakirja.app/julisteet/poltto/$AJO_ID/edistyminen.json"
echo "           (valmis.json samassa polussa; väli ${RAPORTTIVALI} s)"
# Vahti päälle KAIKILLE ajoille (koeajo ja yksittäinen shardi mukaan
# lukien): koeajokin on kymmenen minuuttia, ja juuri sen kaltainen ajo
# jäi ennen tätä pimeäksi.
kaynnista_vahti
echo "  pohja   $VERSIO   viivat $VIIVAVERSIO   nostot $NOSTOVERSIO"
[ "$ILMAN_RANTAVIIVAA" -eq 1 ] \
  && echo "  ranta   $RANTAVERSIO (pohja ILMAN rantaviivaa; pallolla vektori)"
echo "  laatu   $LAATU  patina $PATINA  piirit $PIIRIT  korkeus ${KORKEUS}′"
[ -n "$DELTA" ] && echo "  DELTA   $DELTA lähteestä ${DELTA_LAHDE:-(pallo)}${PALLO_DELTA_LAHDE:+, pallo $PALLO_DELTA_LAHDE}"
echo "  ulos    $ULOS"
[ "$VIE" -eq 1 ] && echo "  vienti  s3://$AMPARI/julisteet/pyramidi/ ($PAATE)" \
  || echo "  vienti  EI (--ei-vie tai --koe)"

export PW_CHROMIUM
export NODE_USE_ENV_PROXY="${NODE_USE_ENV_PROXY:-1}"

# ------------------------------------------------------------ yksi shardi
if [ -n "$VAIN" ]; then
  # Yhden shardin ajossa raportti koskee vain sitä yhtä shardia.
  case "$VAIN" in
    pallo-*) echo "$VAIN" > "$ULOS/lokit/pallo-shardit.txt" ;;
    *) echo "$VAIN" > "$ULOS/lokit/shardit.txt" ;;
  esac
  case "$VAIN" in
    pallo-*) aja_pallo_shardi "$VAIN" ;;
    *) aja_shardi "$VAIN" ;;
  esac
  exit $?
fi

# --------------------------------------------------------- pelkkä pallo
#
# `--vain-pallo` (tai `--sarjat pallo`): pyramidi on jo ämpärissä, ja
# vain pallon Mercator-sarja poltetaan uudestaan — esimerkiksi kun sarja
# kaatui kesken tai kun sen piirto muuttuu (uusi --pallotunniste).
if [ "$VAIN_PALLO" -eq 1 ]; then
  polta_pallo
  echo "Valmis."
  exit 0
fi

# --------------------------------- yksi ajo: nostotaso + pallo + luettelo
if [ "$YKSI_AJO" -eq 1 ]; then
  polta_nostot_ja_pallo
  echo "Valmis."
  exit 0
fi

# ------------------------------------------------------------------ koe
#
# YKSI z8-SHARDI JA AIKA-ARVIO. Kaista on 4 saraketta × 206 riviä eli
# 824 laattaa; koko taso on 338 saraketta eli 85 kaistaa. Arvio kertoo
# koko z8:n keston neljällä, kahdellatoista ja kahdellakymmenelläneljällä
# ytimellä — hukkaa ei ole, koska kaistoja on ytimiä paljon enemmän.
if [ "$KOE" -eq 1 ]; then
  koe="$(shardit | awk -F'|' '/^z8-/ { print $1; exit }')"
  [ -n "$koe" ] || { echo "VIRHE: --koe vaatii z8-sarjan" >&2; exit 2; }
  echo "· koeajo: shardi $koe"
  alkoi="$(date +%s)"
  aja_shardi "$koe"
  kesto=$(( $(date +%s) - alkoi ))
  laattoja="$(find "$ULOS/$koe" -name '*.webp' | wc -l | tr -d ' ')"
  kaistoja="$(shardit | grep -c '^z8-')"
  tavuja="$(find "$ULOS/$koe" -name '*.webp' -exec cat {} + | wc -c | tr -d ' ')"
  echo ""
  echo "KOEAJON TULOS"
  echo "  shardi        $koe: $laattoja laattaa, $kesto s"
  # Koko taso skaalataan SARAKKEISTA eikä shardien lukumäärästä:
  # viimeinen kaista on vajaa (338 = 84 x 4 + 2).
  awk -v k="$kesto" -v l="$laattoja" -v n="$kaistoja" -v t="$tavuja" \
      -v sar="$Z8_SARAKKEITA" -v kai="$Z8_KAISTA" 'BEGIN {
    if (l == 0 || k == 0) { print "  laattoja ei syntynyt"; exit }
    suhde = sar / kai;
    printf "  laattaa/s     %.2f (yksi ydin)\n", l / k;
    printf "  s/laatta      %.2f\n", k / l;
    printf "  keskikoko     %.1f kt\n", t / l / 1024;
    kok = k * suhde;
    printf "  z8 yhteensa   %d kaistaa, %.0f laattaa, %.2f Gt\n", n, l * suhde, t * suhde / 1e9;
    printf "  kesto  4 ydinta  %.1f h\n", kok / 4 / 3600;
    printf "  kesto 12 ydinta  %.1f h\n", kok / 12 / 3600;
    printf "  kesto 24 ydinta  %.1f h\n", kok / 24 / 3600;
  }'
  echo ""
  echo "  (arvio olettaa saman kuormituksen joka kaistalle; merikaistat"
  echo "   ovat nopeampia ja mannerkaistat hitaampia, joten koeajo"
  echo "   kannattaa toistaa yhdellä mannerkaistalla:"
  echo "   tools/polta-paikallisesti.sh --vain z8-047 --ei-vie)"
  exit 0
fi

# --------------------------------------------------------- koko ajo
# DELTA: asetukset lähteestä ja palvelinkopio ENNEN shardeja (ks. DELTA).
if [ -n "$DELTA" ]; then
  echo "· delta $DELTA: lähde $DELTA_LAHDE -> $VERSIO${DELTA_LAHDE_KANSIO:+ (levyllä $DELTA_LAHDE_KANSIO)}"
  if [ -n "$KUIVA" ]; then kuivaharjoitus; exit $?; fi
  delta_suunnittele || exit 1
  # Delta-lista ENNEN shardeja: shardit vievät vain sen piirretyt (vie_shardi).
  rm -f "$ULOS/lokit/delta-lahde-listaus.json"   # ei edellisen ajon listausta (vie_shardi)
  delta_lista >/dev/null || exit 1
  node "$JUURI/tools/vie-delta.mjs" kuiva --luettelo "$ULOS/delta-lista/laatat.json" \
    --perityt "$ULOS/delta-lista/laatat.json" | sed 's/^/· delta: /' || exit 1
  if [ "$VIE" -eq 1 ]; then vaadi_avaimet; delta_pohja_alku || exit 1; fi
fi
lista="$ULOS/lokit/ajossa.txt"
: > "$lista"
# Koko sarjan shardilista (myös ohitettavat valmiit): edistymisraportti
# laskee siitä jonossa olevat ja eheystarkistus sen, mitkä shardit
# tämän ajon laattojen pitää yhdessä kattaa.
shardit | awk -F'|' '{ print $1 }' > "$ULOS/lokit/shardit.txt"
echo pyramidi > "$ULOS/lokit/vaihe.txt"
while IFS='|' read -r nimi _; do
  [ -n "$nimi" ] || continue
  if [ "$UUDESTAAN" -eq 0 ] && valmis_tasmaa "$nimi"; then
    echo "· ohitetaan valmis shardi $nimi"
    continue
  fi
  echo "$nimi" >> "$lista"
done <<EOF
$(shardit)
EOF

maara="$(wc -l < "$lista" | tr -d ' ')"
echo "· shardeja ajossa $maara (rinnakkain $YTIMET)"
alkoi="$(date +%s)"
# Jokainen shardi on oma prosessinsa, jotta yhden kaatuminen ei kaada
# muita; xargs palauttaa nollasta poikkeavan koodin, jos yksikin kaatui.
virhe=0
vie_lapsille
  xargs -P "$YTIMET" -I{} "$ITSE" --lapsi --vain {} \
  --sarjat "$SARJAT" --versio "$VERSIO" --viivaversio "$VIIVAVERSIO" \
  --nostoversio "$NOSTOVERSIO" --rantaversio "$RANTAVERSIO" \
  --laatu "$LAATU" --patina "$PATINA" \
  --piirit "$PIIRIT" --korkeus "$KORKEUS" --ulos "$ULOS" \
  $( [ "$ILMAN_RANTAVIIVAA" -eq 1 ] && echo --ilman-rantaviivaa ) \
  $( [ "$VIE" -eq 1 ] || echo --ei-vie ) \
  $( [ "$SIIVOA" -eq 1 ] && echo --siivoa ) \
  < "$lista" || virhe=1

kesto=$(( $(date +%s) - alkoi ))
echo ""
echo "Poltto valmis: ${kesto} s ($(awk -v k="$kesto" 'BEGIN { printf "%.1f", k / 3600 }') h)"
if [ "$virhe" -ne 0 ] && ! tarkista_kesken "$lista" \
    "VIRHE: yksi tai useampi shardi kaatui. Kesken jääneet:"; then
  echo "Aja uudestaan: tools/polta-paikallisesti.sh --vain <shardi>" >&2
  exit 1
fi

if [ "$LUETTELO" -eq 1 ]; then
  echo luettelo > "$ULOS/lokit/vaihe.txt"
  kokoa_luettelo
  # Syvä sarja lisää tasot z9-z10 olemassa olevaan versioon kuten z8
  # aikanaan, joten sama vertailu koskee sitä: z0-z8 ja kerrokset ennallaan.
  if { [ "$SARJAT" = "z8" ] || [ "$SARJAT" = "syva" ]; } && [ "$PAKOTA_LUETTELO" -eq 0 ]; then
    vertaa_luettelo
  fi
  # MAITTAISET NOSTOTASOT SHARDEISTA LUETTELOON — ENNEN EHEYTTÄ.
  #
  # Luettelojobi (--vain-luettelo) ei tunne maita, joten sen
  # `nostotasot` on null; maakohtaiset kirjaukset ovat shardien omissa
  # pyramidi.json-tiedostoissa. Polku --nostot-ja-pallo teki tämän jo
  # (ks. nostot_ja_pallo), mutta tämä yleinen polku EI — ja silloin
  # eheystarkistus laskee rajalaattojen summan yhtä bittikarttaa
  # vasten: mitattu 18.9.2026 *"poltettu 425, luettelo lupaa 251"*.
  # Sama kokoaminen tähän, samaan kohtaan ennen tarkistusta.
  if grep -q '^nosto-' "$ULOS/lokit/shardit.txt" 2>/dev/null; then
    # ÄMPÄRIN LUETTELO MUKAAN: varitasot ja erat kannetaan eteenpäin, ja
    # pelkässä nostoajossa myös pohjan kenttä (ks. kokoa-nostotasot.mjs).
    node "$JUURI/tools/kokoa-nostotasot.mjs" --ulos "$ULOS" \
      --luettelo "$ULOS/luettelo/pyramidi.json" \
      --ampari "$ULOS/ampari-luettelo.json" \
      $( [ "$SARJAT" = "nostot" ] && echo --pohja-ennallaan ) || exit 1
  fi
  # EHEYS ENNEN VIENTIÄ: luettelo lupaa laatat, joten se viedään vasta
  # kun laatat on laskettu ja luvut täsmäävät.
  tarkista_eheys "$ULOS/lokit/shardit.txt" --luettelo "$ULOS/luettelo/pyramidi.json"
  # DELTA TODISTAA ITSENSÄ ENNEN LUETTELOA (kopio + tarkistusotos, ks. DELTA).
  if [ -n "$DELTA" ]; then todenna_delta || exit 1; fi
  # AJO ILMAN NOSTO- TAI NIMIÖSHARDEJA (--ilman-nostoja, --ilman-nimioita;
  # yöpoltto 28.9.2026): kokoa-nostotasot ei käynnisty, joten väritasot,
  # erat, nostotasot ja nimiotaso puuttuivat, ja nostotaso väitti
  # --nostoversion, jota ei poltettu. Kerros, jota ajo ei polttanut, tulee
  # ämpärin luettelosta (tools/kanna-luettelokentat.mjs). Eheyden jälkeen,
  # koska ämpärin kerroksilla ei ole tämän ajon shardeja.
  if [ "$SARJAT" != "nostot" ] && [ -s "$ULOS/ampari-luettelo.json" ]; then
    node "$JUURI/tools/kanna-luettelokentat.mjs" \
      --luettelo "$ULOS/luettelo/pyramidi.json" \
      --ampari "$ULOS/ampari-luettelo.json" \
      $(grep -q '^nosto-' "$ULOS/lokit/shardit.txt" 2>/dev/null || echo --nostot-amparista) \
      $(grep -q '^nimio-' "$ULOS/lokit/shardit.txt" 2>/dev/null || echo --nimiot-amparista) || exit 1
  fi
  # NOSTOTASOAJO TUNTEE VAIN NOSTOTASON (Fable 18.9.2026 klo 20.00):
  # `--sarjat nostot` vei ämpäriin luettelon, jonka `varitasot` oli
  # null ja `erat` puuttui — kerma katosi pelaajilta puoleksi tunniksi
  # (savuke-kerma-reuna 10/16, PR #2588). Polku --nostot-ja-pallo kantoi
  # muut kentät ämpärin luettelosta (yhdista-nostoluettelo.mjs); sama
  # tähän. Vientiä EI tehdä luettelosta, jonka väritasot puuttuvat
  # vaikka ämpärissä ne ovat (vahti työkalun sisällä).
  LUETTELO_VIETAVA="$ULOS/luettelo/pyramidi.json"
  if [ "$SARJAT" = "nostot" ] && [ -s "$ULOS/ampari-luettelo.json" ]; then
    node "$JUURI/tools/yhdista-nostoluettelo.mjs" \
      --ampari "$ULOS/ampari-luettelo.json" \
      --poltto "$ULOS/luettelo/pyramidi.json" \
      --ulos "$ULOS/luettelo/pyramidi-yhdistetty.json" || exit 1
    LUETTELO_VIETAVA="$ULOS/luettelo/pyramidi-yhdistetty.json"
  fi
  node -e '
    const fs = require("fs");
    const [uusi, vanha] = process.argv.slice(1).map((p) => fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null);
    if (!uusi) process.exit(0);
    const vm = Object.keys(vanha?.varitasot ?? {}).length, um = Object.keys(uusi.varitasot ?? {}).length;
    if (vm > 0 && um === 0) { console.error(`VIRHE: luettelon varitasot puuttuvat (ampäri ${vm} maata) — ei vientiä`); process.exit(1); }
  ' "$LUETTELO_VIETAVA" "$ULOS/ampari-luettelo.json" || exit 1
  # LUETTELOA EI VIEDÄ ENNEN PALLON SARJAA (ks. tiedoston alku: laatat →
  # pallosarja → vasta sitten luettelo). `--ei-luettelovientia` jättää
  # viennin erilliseksi teoksi (lippu oli aiemmin luettu muttei
  # käytetty — korjattu 21.9.2026).
  if [ "$VIE" -eq 1 ] && [ "$LUETTELON_VIENTI" -eq 1 ] && [ "$PALLO" -eq 0 ]; then
    vie_luettelo "$LUETTELO_VIETAVA"
  fi
fi

if [ "$PALLO" -eq 1 ]; then
  # TÄYSI POLTTO + PALLO: sarja luetaan TÄMÄN ajon luettelosta ja
  # levyn shardeista, ei ämpärin (vanhasta) luettelosta — muuten pallo
  # poltettaisiin edellisistä versioista (havaittu 21.9.2026 GSHHG-
  # polttoa valmisteltaessa).
  if [ "$LUETTELO" -eq 1 ] && [ -z "$PALLO_LUETTELO" ] && [ -s "${LUETTELO_VIETAVA:-}" ]; then
    PALLO_LUETTELO="$LUETTELO_VIETAVA"
  fi
  if [ "$SARJAT" = "syva" ] && [ -z "$PALLON_LAHDE" ]; then
    # SYVÄ PALLOSARJA LUKEE LÄHTEENSÄ ÄMPÄRISTÄ: Z9:n lähde on koko
    # maailman z8, jota tällä ajolla ei ole levyllä. z9-z10 on siis
    # oltava viety ensin (tämä ajo vei ne shardeittain).
    if [ "$VIE" -ne 1 ]; then
      echo "VIRHE: syvä pallosarja lukee z8-z10 ämpäristä, mutta --ei-vie jätti" >&2
      echo "z9-z10:n viemättä. Anna --pallon-lahde <kansio> tai aja viennillä." >&2
      exit 2
    fi
  elif [ -n "$DELTA" ] && [ -z "$PALLON_LAHDE" ] && [ "$VAIN_PALLO" -eq 0 ]; then
    # DELTA: levyn shardeissa on vain piirretyt laatat. Lähde kootaan
    # lähdeversiosta levyllä + shardeista, tai ämpäristä (kopio + vienti
    # tekivät uudesta versiosta siellä täyden).
    if [ -n "$DELTA_LAHDE_KANSIO" ]; then kokoa_lahde_delta || exit 1
    elif [ "$VIE" -eq 1 ]; then kokoa_lahde
    else
      echo "VIRHE: delta + pallo ilman vientiä tarvitsee --delta-lahde-kansio <k> tai --pallon-lahde" >&2
      exit 2
    fi
  elif [ -z "$PALLON_LAHDE" ] && [ "$EI_LAHDETTA" -eq 0 ] && [ "$VAIN_PALLO" -eq 0 ]; then
    kokoa_lahde_levylta
  fi
  polta_pallo
  if [ "$LUETTELO" -eq 1 ] && [ "$VIE" -eq 1 ] && [ "$LUETTELON_VIENTI" -eq 1 ]; then
    vie_luettelo "$LUETTELO_VIETAVA"
  fi
fi

echo "Valmis."
