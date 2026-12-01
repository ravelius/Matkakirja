# KOPIOVAHTI KUOREEN (KS 30.11.2026; S-34, P-261130-17; tools/kopiovahti.mjs). Lähteenä: . tools/kopiovahti.sh (bash, zsh).
# aws()-funktio kysyy vahdilta ennen jokaista aws … sync|cp|mv -kutsua: ämpärin sisäinen sarjakopio, epäselvä rekursiivinen
# kutsu tai yli 50 000 tiedoston vienti ämpäriin pysähtyy (rc 1, aws jää ajamatta) ilman omistajan lupaa. Lupa: kutsun sanoissa
# --omistajan-lupa P-… (aws() poistaa sen ennen oikeaa aws:ia) tai KOPIOVAHTI_LUPA=P-…; kummankin on oltava päätöslokissa.
# GitHubin työnkulussa työnkulun env: BASH_ENV: ${{ github.workspace }}/tools/kopiovahti.sh → jokainen bash-askel saa funktion.
# Tiedosto ei saa kaatua itse (BASH_ENV luetaan ennen askeleen -e:tä myös ennen checkoutia).
#
# VAHDIN POLKU EI TULE YMPÄRISTÖSTÄ (Tarkastaja ks-71fbf14f8 K2): polku johdetaan aina tämän tiedoston sijainnista kuoren
# omalla ominaisuudella (bash: BASH_SOURCE-taulukko, zsh: %x), ja kuori tunnistetaan ominaisuuskokeella eikä
# ympäristömuuttujasta; node ajetaan command-sanalla (ympäristöstä tuotu node-funktio ei ohita).
# Muussa kuoressa (sh) polkua ei tunneta, ja aws() estää jokaisen sync|cp|mv-kutsun (fail closed).
__kopiovahti_mjs=''
if (eval 'builtin test "${#BASH_VERSINFO[@]}" -gt 1') 2>/dev/null; then
  # Bash 3.2 tuo BASH_SOURCE-nimisen ympäristömuuttujan sellaisenaan (declare -x): kelpaa vain kuoren oma taulukko.
  case "$(builtin declare -p BASH_SOURCE 2>/dev/null)" in
    'declare -a'*)
      eval '__kopiovahti_mjs="$(builtin cd "$(command dirname "${BASH_SOURCE[0]}")" 2>/dev/null && builtin pwd -P)/kopiovahti.mjs"' ;;
  esac
elif (eval '[[ -n ${ZSH_VERSION} && -n ${(%):-%x} ]]') 2>/dev/null; then
  eval '__kopiovahti_mjs="${${(%):-%x}:A:h}/kopiovahti.mjs"'
fi
aws () {
  local __kv_lupa='' __kv_kopio='' __kv_n=$# __kv_s=''
  # Erotetaan --omistajan-lupa P-… sanoista (oikea aws ei tunne sitä) ja katsotaan, onko kutsu sync|cp|mv.
  while [ "$__kv_n" -gt 0 ]; do
    __kv_s=$1; shift; __kv_n=$((__kv_n - 1))
    case $__kv_s in
      --omistajan-lupa)
        if [ "$__kv_n" -gt 0 ]; then __kv_lupa=$1; shift; __kv_n=$((__kv_n - 1)); fi
        continue ;;
      --omistajan-lupa=*) __kv_lupa=${__kv_s#--omistajan-lupa=}; continue ;;
      sync|cp|mv) __kv_kopio=1 ;;
    esac
    set -- "$@" "$__kv_s"
  done
  if [ -n "$__kv_kopio" ]; then
    if [ -z "${__kopiovahti_mjs:-}" ] || [ ! -f "$__kopiovahti_mjs" ]; then
      echo "KOPIOVAHTI ESTI: vahdin polkua ei tunneta (lähde tools/kopiovahti.sh bashilla tai zsh:lla); aws $* jäi ajamatta" >&2
      return 1
    fi
    if [ -n "$__kv_lupa" ]; then
      command node "$__kopiovahti_mjs" aws "$@" --omistajan-lupa "$__kv_lupa" || return $?
    else
      command node "$__kopiovahti_mjs" aws "$@" || return $?
    fi
  fi
  command aws "$@"
}
