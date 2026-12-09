"""Tuileries'n soran mitattu sävy (KS 30.11.2026, tehtävä 20261130-rivoli-asfaltiksi-ja-tuileries-sora-ks TEE 6).
Kuvat: kaari-carrousel-taulun k1–k3 (sama Tuileries'n/Carrousel'n puutarhan sorakenttä; lisenssit LAHTEET.tsv), kopiot
/Users/Shared/Claude/referenssit/pariisi/tuileries-sora/. Ruudut taulu.json kohteen_ruutu (vain soraa). Keskiarvo sRGB-tavuina,
keskiarvo lineaarisena → sRGB (fysikaalisesti oikea pinnan keskiarvo) ja CIELAB D65. Käyttö: <venv-kartta>/bin/python -I mittaa.py [--rajaukset <kansio>]"""
import json, os, sys
from PIL import Image
TASSA = os.path.dirname(os.path.abspath(__file__))
KUVAT = '/Users/Shared/Claude/referenssit/pariisi/tuileries-sora'
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
srgb = lambda c: 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055

def lab(rgb):
    r, g, b = (lin(c) for c in rgb)
    X, Y, Z = 0.4124 * r + 0.3576 * g + 0.1805 * b, 0.2126 * r + 0.7152 * g + 0.0722 * b, 0.0193 * r + 0.1192 * g + 0.9505 * b
    f = lambda t: t ** (1 / 3) if t > 216 / 24389 else (24389 / 27 * t + 16) / 116
    fx, fy, fz = f(X / 0.95047), f(Y), f(Z / 1.08883)
    return 116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)

def mittaa(polku, ruutu):
    x, y, w, h = ruutu
    im = Image.open(polku).convert('RGB').crop((x, y, x + w, y + h))
    px = list(im.get_flattened_data() if hasattr(im, 'get_flattened_data') else im.getdata()); n = len(px)
    L = [sum(lin(p[i] / 255) for p in px) / n for i in range(3)]
    return [srgb(c) for c in L], im

t = json.load(open(os.path.join(TASSA, 'taulu.json'), encoding='utf-8'))
rivit, ryhma = [], {'aurinko': [], 'ilta': [], 'varjo': []}
for k in t['kuvat']:
    for nimi, ruutu in k['soraruudut'].items():
        c, im = mittaa(os.path.join(KUVAT, k['tiedosto']), ruutu)
        valo = nimi   # aurinko = päivänvalo; ilta = matala lämmin aurinko (ei albedon mitta); varjo
        ryhma[valo].append(c)
        rivit.append((k['id'], nimi, valo, ruutu, c))
        if '--rajaukset' in sys.argv:
            im.save(os.path.join(sys.argv[sys.argv.index('--rajaukset') + 1], f"{k['id']}-{nimi}.png"))
ka = lambda cs: [srgb(sum(lin(c[i]) for c in cs) / len(cs)) for i in range(3)]
for r in rivit:
    print(f"{r[0]} {r[1]:9s} {r[2]:7s} ruutu {r[3]} sRGB {' '.join(f'{v:.3f}' for v in r[4])} = {' '.join(str(round(v * 255)) for v in r[4])}")
kaikki = ka([r[4] for r in rivit])
PELI = (0.85, 0.79, 0.735)   # ElavaMaa.hlsl EmaSora (albedo sRGB) = päivänvalon keskiarvo pyöristettynä
for nimi, cs in (('aurinko', ryhma['aurinko']), ('ilta', ryhma['ilta']), ('varjo', ryhma['varjo']), ('kaikki', [r[4] for r in rivit])):
    c = ka(cs)
    dE = sum((a - b) ** 2 for a, b in zip(lab(c), lab(PELI))) ** 0.5
    print(f"KESKIARVO {nimi:7s} n={len(cs)} sRGB {' '.join(f'{v:.3f}' for v in c)} Lab {' '.join(f'{v:.1f}' for v in lab(c))} ΔE76 pelin soraan {dE:.1f}")
print(f"PELI EmaSora sRGB {PELI} Lab {' '.join(f'{v:.1f}' for v in lab(PELI))}; vanha EmaHiekka (0.78, 0.70, 0.55) Lab {' '.join(f'{v:.1f}' for v in lab((0.78, 0.70, 0.55)))}")
