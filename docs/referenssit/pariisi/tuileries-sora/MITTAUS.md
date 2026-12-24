# Tuileries'n sora: mitattu sävy (KS 30.11.2026, tehtävä 20261130-rivoli-asfaltiksi-ja-tuileries-sora-ks TEE 6, M5)

Kuvat: taulun `pariisi/kaari-carrousel` k1–k3 (sama Tuileries'n ja Carrousel'n puutarhan sorakenttä; lisenssit `LAHTEET.tsv`). Uusia verkkopyyntöjä ei tehty:
Wikimedia torjui 30.11. 17.1x apulaisen haun (429, 3 yritystä), joten sääntö (kortti lisenssit-ja-lataukset 5–6) kielsi uuden yrityksen.
Menetelmä: ruutu vain soran päältä (taulu.json `soraruudut`), pikselien keskiarvo lineaarisena → sRGB; CIELAB D65. Ajo: `<venv-kartta>/bin/python -I mittaa.py`.
Albedon mitta = päivänvalon kuvat (k2 keskipäivä, k3 iltapäivä). k1 on matalassa illan auringossa (lämmin valo, ei albedon mitta) ja antaa varjon näytteen.

| kuva | valo | ruutu (x, y, w, h) | sRGB 0–255 |
|---|---|---|---|
| k1 | ilta | 80, 1000, 320, 60 | 180 157 117 |
| k1 | varjo | 500, 1012, 300, 50 | 83 76 66 |
| k2 | aurinko | 100, 880, 560, 300 | 232 222 213 |
| k3 | aurinko | 480, 900, 200, 70 | 201 180 161 |

Keskiarvot (sRGB 0–1; Lab; ΔE76 pelin soraan):
- aurinko (päivänvalo, n = 2): 0,851 0,793 0,741; Lab 82,3 3,0 8,4; ΔE76 0,6
- ilta (n = 1): 0,704 0,615 0,461; Lab 65,7 2,5 23,6
- varjo (n = 1): 0,326 0,297 0,259; Lab 32,7 1,3 6,9
- kaikki (n = 4): 0,723 0,664 0,595; Lab 70,2 2,6 11,0

Pelin vakio: `ElavaMaa.hlsl EmaSora = (0.85, 0.79, 0.735)` ja `SavyRealismi.hlsl SR_SORA` samat (Lab 82,0 3,0 8,9). Vanha `EmaHiekka (0.78, 0.70, 0.55)`
(Lab 73,6 1,5 22,2; okrankeltainen) jää hiekalle ja rantahiekalle tavulleen ennallaan.
HEIKKOUS: varjonäytteitä 1 ja päivänvalon kuvia 2 (vaatimus ≥ 3 kuvaa täyttyy k1–k3:lla); lisäkuvat, kun Wikimedia päästää.
