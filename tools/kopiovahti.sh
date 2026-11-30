# KOPIOVAHTI KUOREEN (KS 30.11.2026; S-34, P-261130-17; tools/kopiovahti.mjs). Lähteenä: . tools/kopiovahti.sh (bash, zsh, sh).
# aws()-funktio kysyy vahdilta ennen jokaista aws s3 sync|cp|mv -kutsua: ämpärin sisäinen sarjakopio tai yli 50 000 tiedoston
# cp --recursive ämpäriin pysähtyy (rc 3, aws jää ajamatta), ellei KOPIOVAHTI_LUPA=P-… ole päätöslokissa.
# GitHubin työnkulussa työnkulun env: BASH_ENV: ${{ github.workspace }}/tools/kopiovahti.sh → jokainen bash-askel saa funktion.
# Tiedosto ei saa kaatua itse (BASH_ENV luetaan ennen askeleen -e:tä myös ennen checkoutia).
if [ -z "${KOPIOVAHTI_MJS:-}" ]; then
  if [ -n "${BASH_VERSION:-}" ] && [ -n "${BASH_SOURCE:-}" ]; then
    KOPIOVAHTI_MJS="$(cd "$(dirname "${BASH_SOURCE}")" 2>/dev/null && pwd)/kopiovahti.mjs"
  elif [ -n "${ZSH_VERSION:-}" ]; then
    eval 'KOPIOVAHTI_MJS="${${(%):-%x}:A:h}/kopiovahti.mjs"'
  elif [ -n "${GITHUB_WORKSPACE:-}" ]; then
    KOPIOVAHTI_MJS="$GITHUB_WORKSPACE/tools/kopiovahti.mjs"
  fi
fi
export KOPIOVAHTI_MJS
aws () {
  case " $* " in
    *" s3 "*)
      case " $* " in
        *" sync "*|*" cp "*|*" mv "*) node "${KOPIOVAHTI_MJS:-kopiovahti.mjs-puuttuu}" "$@" || return $? ;;
      esac ;;
  esac
  command aws "$@"
}
