#!/bin/zsh
# Kotikansion (Matkakirja-fable, main) pikakelaus origin/mainiin (työlistan PT-rivi "Matkakirja-fablen työkalut ajetaan
# aina mainin versiosta", KK:N PÄÄTÖS 22.11. 23.50: kirjaa.mjs ajettiin 243 committia vanhasta checkoutista).
# Turvallinen: muokattu seurattu tiedosto, joka on eri kuin origin/mainissa → ei kelausta, rivi PT:n ketjulokiin.
# Seuraamaton tiedosto, joka estää kelauksen ja on tavulleen sama kuin origin/mainissa → siirretään _siirretyt/-kansioon.
# Kutsu: tools/main-ajan-tasalle.sh [--hiljaa] [--vali <min>]  (kirjaa.mjs kutsuu --hiljaa --vali 5).
# Paluu: 0 ajan tasalla tai kelattu, 1 este (rivi lokiin ja stderriin), 3 ei mainilla / ei kotikansio.
K=${MAIN_KOTI:-/Users/Shared/Claude/Matkakirja-fable}
L=${MAIN_LOKI:-/Users/Shared/Claude/julkaisija-tyokalut/pt-ketju-20261120.log}
S=${MAIN_SIIRTO:-/Users/Shared/Claude/julkaisija-tyokalut/_siirretyt}
hiljaa=0; vali=0
while (( $# )); do case $1 in --hiljaa) hiljaa=1;; --vali) vali=$2; shift;; esac; shift; done
say() { (( hiljaa )) || print -r -- "$*"; }
este() { print -r -- "$(date +%H.%M) PT-nippu MAIN-FF virhe: $*" >> $L; print -u2 -r -- "main-ajan-tasalle: ESTE: $*"; exit 1; }
[[ $(git -C $K rev-parse --abbrev-ref HEAD 2>/dev/null) == main ]] || exit 3
fh=$K/.git/FETCH_HEAD
if (( vali > 0 )) && [[ -f $fh ]] && (( $(date +%s) - $(stat -f %m $fh) < vali * 60 )); then :; else
  git -C $K fetch -q origin main 2>/dev/null || { say "fetch epäonnistui (verkko?)"; exit 0; }
fi
n=$(git -C $K rev-list --count HEAD..origin/main)
(( n == 0 )) && { say "ajan tasalla"; exit 0; }
git -C $K merge-base --is-ancestor HEAD origin/main || este "main on erkaantunut origin/mainista ($n committia)"
for f in ${(f)"$(git -C $K diff --name-only HEAD)"}; do
  git -C $K diff --quiet origin/main -- $f || este "muokattu $f eroaa origin/mainista"
done
for f in ${(f)"$(git -C $K diff --name-only HEAD)"}; do git -C $K restore -- $f; done
for f in ${(f)"$(git -C $K diff --name-only --diff-filter=A HEAD origin/main)"}; do
  [[ -e $K/$f ]] || continue
  git -C $K ls-files --error-unmatch -- $f >/dev/null 2>&1 && continue
  cmp -s $K/$f <(git -C $K show origin/main:$f) || este "seuraamaton $f eroaa origin/mainista"
  mkdir -p $S/${f:h}; mv $K/$f $S/$f
done
git -C $K merge -q --ff-only origin/main 2>/dev/null || este "merge --ff-only epäonnistui ($n committia)"
say "kelattu $n committia → $(git -C $K rev-parse --short HEAD)"
exit 0
