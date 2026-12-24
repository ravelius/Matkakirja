#!/usr/bin/env bash
# PEILIN NOUTO JA VIENTI (peilaa.yml ja peilaa-macilla.yml, 24.12.2026).
#
#   tools/peili-ampari.sh nouda                 ämpärin manifesti → media/manifesti.json
#   tools/peili-ampari.sh vie <laji> [<laji>…]  media/<laji> ja lajien manifestirivit → ämpäri, lopuksi koe
#
# KAKSI AJOA, YKSI MANIFESTI: Wikimedian kuvat ja liput peilataan Macilla
# ja äänet GitHubin koneella, mahdollisesti yhtä aikaa. Siksi ajo vie
# manifestista VAIN omat lajinsa: juuri ennen vientiä haetaan tuore
# manifesti ja muiden lajien rivit otetaan siitä. Ilman tätä pitkä
# kuva-ajo palauttaisi äänten rivit siihen, mitä ne olivat sen alkaessa.
#
# Ympäristö: PEILI_TILI ja PEILI_AMPARI (R2-tili ja ämpäri) sekä aws-clin
# omat AWS_*-muuttujat, kaikki työnkulun secreteistä. Arvoja ei tulosteta.
set -euo pipefail

cd "$(dirname "$0")/.."
. tools/kopiovahti.sh

puuttuu=''
for m in PEILI_TILI PEILI_AMPARI AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY; do
  [ -n "${!m:-}" ] || puuttuu="$puuttuu $m"
done
if [ -n "$puuttuu" ]; then
  echo "::error::Ympäristöstä puuttuu:$puuttuu (repon secretit R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID ja R2_SECRET_ACCESS_KEY)"
  exit 1
fi
paate="https://$PEILI_TILI.r2.cloudflarestorage.com"
ampari="s3://$PEILI_AMPARI"
tauko="${PEILI_TAUKO_S:-5}"

# Kolme yritystä aws-clin omien (AWS_MAX_ATTEMPTS) yritysten päälle: R2:n hetkellinen katko ei kaada koko ajoa.
yrita () {
  local n=0
  while [ "$n" -lt 3 ]; do
    n=$((n + 1))
    "$@" && return 0
    echo "Epäonnistui (yritys $n/3): $1 $2 $3"
    [ "$n" -lt 3 ] && sleep "$tauko"
  done
  return 1
}

# Puuttuva manifesti (tyhjä ämpäri) ei ole virhe: tiedostoa ei synny, ja työ alkaa tyhjästä. Muu virhe pysäyttää:
# tyhjästä jatkaminen hakisi koko aineiston uudestaan. Siksi vain aws-clin oma koodi (404) tai (NoSuchKey) kelpaa,
# ei mikä tahansa 404 virhetekstissä (esim. pyynnön tunnisteessa).
nouda_manifesti () {
  local n=0 loki
  rm -f "$1"
  while [ "$n" -lt 3 ]; do
    n=$((n + 1))
    if loki=$(aws s3 cp "$ampari/manifesti.json" "$1" --endpoint-url "$paate" --cli-connect-timeout 10 --cli-read-timeout 60 2>&1); then
      echo "Manifesti noudettu: $(wc -c < "$1" | tr -d ' ') tavua"
      return 0
    fi
    if printf '%s' "$loki" | grep -qE '\((404|NoSuchKey)\)'; then
      echo 'Ämpärissä ei vielä ole manifesti.json:ia: jatketaan tyhjästä.'
      return 0
    fi
    printf '%s\n' "$loki"
    echo "Manifestin nouto epäonnistui (yritys $n/3)."
    [ "$n" -lt 3 ] && sleep "$tauko"
  done
  echo '::error::Manifestin nouto epäonnistui kolmen yrityksen jälkeen.'
  return 1
}

# GET eikä HEAD: R2 vertaa metodia CORS-säännön AllowedMethods-listaan, ja sääntö sallii vain GETin.
koesta () {
  local vastaus koodi cors
  vastaus=$(curl -sS -D- -o /dev/null --max-time 30 -r 0-99 -H 'Origin: https://ravelius.github.io' "$JULKINEN/$1")
  koodi=$(printf '%s' "$vastaus" | grep -oE '^HTTP/[0-9.]+ [0-9]+' | tail -1 | awk '{print $2}')
  cors=$(printf '%s' "$vastaus" | grep -ic '^access-control-allow-origin' || true)
  echo "$1 -> $koodi, CORS $cors"
  case "$koodi" in 200|206) ;; *) return 1 ;; esac
  [ "$cors" != 0 ]
}

case "${1:-}" in
  nouda)
    mkdir -p media
    rm -f media/manifesti-alku.json
    nouda_manifesti media/manifesti.json
    # Lähtötilanne talteen: vie erottaa siitä karsitun rivin (oli alussa) kadonneesta (ei ollut).
    [ ! -f media/manifesti.json ] || cp media/manifesti.json media/manifesti-alku.json
    ;;
  vie)
    shift
    [ "$#" -gt 0 ] || { echo 'VIRHE käyttö: peili-ampari.sh vie <laji> [<laji>…]' >&2; exit 2; }
    for laji in "$@"; do
      case "$laji" in kuvat|liput|aanet) ;; *) echo "VIRHE tuntematon laji: $laji" >&2; exit 2 ;; esac
    done
    # Tiedostot ensin, manifesti vasta niiden jälkeen: keskeytys jättää korkeintaan tiedostoja ilman riviä. Ei koskaan
    # --deleteä: vanha tiedosto ei haittaa, mutta tyhjentynyt ämpäri rikkoisi pelin kaikilta kerralla.
    for laji in "$@"; do
      [ -d "media/$laji" ] || continue
      yrita aws s3 sync "media/$laji" "$ampari/$laji" --endpoint-url "$paate" \
        --size-only --no-progress --cache-control 'public, max-age=2592000' --cli-connect-timeout 10 --cli-read-timeout 120
    done
    nouda_manifesti media/manifesti-tuore.json
    # MANIFESTISUOJA: väärä "tyhjä" ei saa pyyhkiä julkaistuja rivejä. peilaa-media.mjs karsii tarkoituksella rivit, joita
    # peli ei enää käytä, joten pelkkä rivien väheneminen ei ole virhe. Virhe on, jos ämpärin rivi puuttuu omasta
    # manifestista eikä se ollut mukana ajon alussakaan, tai jos lajilta katoaisivat kaikki rivit.
    node -e '
      const fs = require("node:fs");
      const [oma, alku, tuore, ulos, ...lajit] = process.argv.slice(1);
      const lue = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
      const seis = (syy) => { console.log(`::error::Manifestia ei viety: ${syy}`); process.exit(1); };
      const o = lue(oma); const a = fs.existsSync(alku) ? lue(alku) : null;
      if (a && !fs.existsSync(tuore)) seis("ajon alussa ämpärissä oli manifesti, nyt sitä ei löydy.");
      const t = fs.existsSync(tuore) ? lue(tuore) : { ...o };
      for (const l of lajit) {
        const omat = o[l] ?? {}; const julkaistut = Object.keys(t[l] ?? {});
        const kadonneet = julkaistut.filter((x) => !Object.hasOwn(omat, x) && !Object.hasOwn(a?.[l] ?? {}, x));
        if (kadonneet.length) seis(`${l}: ${kadonneet.length} julkaistua riviä puuttuu, eikä niitä ollut ajon alussakaan (esim. ${kadonneet[0]}).`);
        if (julkaistut.length && !Object.keys(omat).length) seis(`${l}: kaikki ${julkaistut.length} riviä katoaisivat.`);
        t[l] = omat;
      }
      t.luotu = o.luotu;
      fs.writeFileSync(ulos, JSON.stringify(t, null, 1));
    ' media/manifesti.json media/manifesti-alku.json media/manifesti-tuore.json media/manifesti-vienti.json "$@"
    # Lyhyt välimuisti: manifesti muuttuu joka ajolla, ja työhuone lukee sen.
    yrita aws s3 cp media/manifesti-vienti.json "$ampari/manifesti.json" --endpoint-url "$paate" \
      --content-type application/json --cache-control 'public, max-age=300' --cli-connect-timeout 10 --cli-read-timeout 60
    # Näyte manifestista eikä levyltä: levyllä on vain tämän ajon uudet tiedostot, usein ei mitään.
    for laji in "$@"; do
      nayte=$(node -p 'Object.values(JSON.parse(require("node:fs").readFileSync("media/manifesti-vienti.json", "utf8"))[process.argv[1]] ?? {}).find((x) => x.koko)?.tiedosto ?? ""' "$laji")
      [ -z "$nayte" ] || koesta "$nayte"
    done
    koesta manifesti.json
    ;;
  *) echo 'VIRHE käyttö: peili-ampari.sh nouda | vie <laji> [<laji>…]' >&2; exit 2 ;;
esac
