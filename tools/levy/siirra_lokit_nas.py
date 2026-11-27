"""Vanhat T7:n lokit NAS:lle (PT 7.11.2026). Oletus on kuiva-ajo: ei kirjoita mitään. Oikea siirto vain --aja:lla, ja se vaatii PT:n sanan.
Käyttö: python3 -I siirra_lokit_nas.py [--aja] [--raja-vrk 7] [--enintaan N] [--vain nimi ...]

Yhdelle kansiolle: kopio piilonimelle -> täsmäys (tiedostot, kansiot, linkit, koot, suurimman tiedoston sha256) -> nimi oikeaksi -> vanha lokit-kansion linkki pois -> T7-kopion poisto.
NAS:lle ei tule uutta linkkiä (Raamattu 12.19, PT 7.11. 18.5x), joten siirretyn lokin vanha polku lakkaa toimimasta; arkistopolku on Matkakirja-arkisto/lokit/<nimi>. Olemassa oleviin NAS-linkkeihin ei kosketa.
Tila luetaan levyltä: uusi ajo jatkaa siitä, mihin edellinen jäi, ja lukko estää kaksi yhtäaikaista ajoa. Aja vain Julkaisijan vuorolla: T7:n kuorma hidastaa esikatselua.
Ei koske: alle rajan muokattuihin, auki oleviin, appikopioihin, kansioihin ilman täsmälleen T7:lle osoittavaa linkkiä, eikä kansioihin, joihin docs/raportit tai tools viittaa (listataan). NAS lisää tiedostoille ._-kylkitiedostot; ne eivät kuulu täsmäykseen."""
import argparse, fcntl, hashlib, os, re, shutil, subprocess, sys, time

APP_MERKIT = ('-app', 'app-', 'juna-', '-mac-tf-', '.app')
KESKEN, POISTOON = '.kesken-', '.poistettava-'
NAS_VARA = 500 * 2**30
LSOF_VALI = 300


def uusin(p):
    m = os.lstat(p).st_mtime
    for d, ks, ts in os.walk(p):
        for n in ks + ts:
            if not n.startswith('._'): m = max(m, os.lstat(os.path.join(d, n)).st_mtime)
    return m


def koko(p):
    z = 0
    for d, _, ts in os.walk(p):
        for n in ts: z += os.lstat(os.path.join(d, n)).st_size
    return z


def sormenjalki(p):
    """Tiedostot, kansiot, linkit, tavut ja suurin tiedosto ilman ._-kylkitiedostoja."""
    t = k = l = z = 0; suurin = (-1, '')
    for d, ks, ts in os.walk(p):
        for n in ks:
            if n.startswith('._'): continue
            if os.path.islink(os.path.join(d, n)): l += 1
            else: k += 1
        for n in ts:
            if n.startswith('._'): continue
            q = os.path.join(d, n); st = os.lstat(q)
            if os.path.islink(q): l += 1; continue
            t += 1; z += st.st_size
            if (st.st_size, os.path.relpath(q, p)) > suurin: suurin = (st.st_size, os.path.relpath(q, p))
    return dict(tiedostot=t, kansiot=k, linkit=l, tavut=z, suurin=suurin[1])


def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for lohko in iter(lambda: f.read(2**20), b''): h.update(lohko)
    return h.hexdigest()


def tasmaa(a, b):
    x, y = sormenjalki(a), sormenjalki(b)
    if x != y: return f'{x} != {y}'
    if x['suurin'] and sha(os.path.join(a, x['suurin'])) != sha(os.path.join(b, x['suurin'])): return f"sha256 eroaa: {x['suurin']}"
    return None


def auki_olevat(juuri):
    """Polut juuren alla, joita jokin prosessi pitää auki tai työkansionaan. None, jos selvitys ei onnistu."""
    try: p = subprocess.run(['/usr/sbin/lsof', '-n', '-w', '-Fn'], capture_output=True, text=True, errors='replace', timeout=180)
    except (OSError, subprocess.SubprocessError): return None
    if not p.stdout: return None
    pit = len(juuri) + 1
    return {r[1 + pit:].split('/')[0] for r in p.stdout.splitlines() if r.startswith('n' + juuri + '/')}


def viittaukset(repo, ref, nimet):
    """{nimi: ensimmäinen viittaava tiedosto} docs/raportit- ja tools-kansioista. Nimi pitää olla kokonainen sana polkumerkkien välissä. None, jos haku ei onnistu."""
    osa = re.compile(r'[A-Za-z0-9._+-]+')
    ohita = {n: '(nimessä merkki, jota haku ei tunne: ei siirretä)' for n in nimet if not osa.fullmatch(n)}   # PT 27.11.: ä/ö-nimi ei kaada koko ajoa
    p = subprocess.Popen(['git', '-C', repo, 'grep', '-I', '-o', '-E', '[A-Za-z0-9._+-]+', ref, '--', 'docs/raportit', 'tools'], stdout=subprocess.PIPE, env={**os.environ, 'LC_ALL': 'C'})
    tulos = dict(ohita); etsi = set(nimet) - set(ohita)
    for r in p.stdout:
        _, tiedosto, sana = r.decode('utf-8', 'replace').rstrip('\n').split(':', 2)
        if sana in etsi and sana not in tulos: tulos[sana] = tiedosto
    return tulos if p.wait() in (0, 1) else None


def poista_t7(a, juuri):
    """Vain oikea kansio arkiston suoraan alla; ei koskaan linkin läpi."""
    if os.path.dirname(a) != juuri or os.path.islink(a) or not os.path.isdir(a): raise RuntimeError(f'poisto estetty: {a}')
    shutil.rmtree(a)


def syy_ohittaa(n, a, lk, valmis_nas, raja, auki):
    if n.startswith(('.', '_')) or '/' in n: return 'piilo tai polku'
    if os.path.islink(a): return 'linkki'
    if not os.path.isdir(a): return 'ei kansio'
    if any(m in n for m in APP_MERKIT): return 'appikopio'
    if not os.path.lexists(lk):
        if not valmis_nas: return 'ei linkkiä lokit-kansiossa'
    elif not os.path.islink(lk): return 'lokit-kansiossa oikea kansio'
    elif os.readlink(lk) != a: return 'linkki osoittaa muualle'
    if auki is None: return 'auki-tieto puuttuu'
    if n in auki: return 'auki'
    if uusin(a) >= raja: return 'muokattu rajan sisällä'
    return None


def merkki_vain(b):
    """NAS-kansio, jossa on vain SIIRRETTY.txt (ja ._-kylkitiedostot), on vanha siirtomerkki eikä kopio."""
    if not os.path.isdir(b) or os.path.islink(b): return False
    nimet = [x for x in os.listdir(b) if not x.startswith('._')]
    return nimet == ['SIIRRETTY.txt']


def main():
    o = argparse.ArgumentParser()
    o.add_argument('--aja', action='store_true'); o.add_argument('--raja-vrk', type=float, default=7.0); o.add_argument('--enintaan', type=int); o.add_argument('--vain', nargs='*')
    o.add_argument('--t7', default='/Volumes/T7 4TB/koodaus/proto-lokit-arkisto'); o.add_argument('--nas', default='/Volumes/NAS-Homes/samireivinen/Matkakirja-arkisto/lokit')
    o.add_argument('--lokit', default='/Users/Shared/Claude/proto-3d/lokit'); o.add_argument('--lukko', default='/Users/Shared/Claude/_levy/siirra_lokit_nas.lukko')
    o.add_argument('--repo', default=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); o.add_argument('--ref', default='origin/main')
    a = o.parse_args()
    for p in (a.t7, a.nas, a.lokit):
        if not os.path.isdir(p): sys.exit(f'puuttuu: {p}')
    if a.aja:
        lf = open(a.lukko, 'w')
        try: fcntl.flock(lf, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError: sys.exit('toinen ajo käynnissä')
        vapaa = shutil.disk_usage(a.nas).free
        if vapaa < NAS_VARA and a.nas.startswith('/Volumes/'): sys.exit(f'NAS:lla vapaana vain {vapaa / 2**30:.0f} Gi')
    raja = time.time() - a.raja_vrk * 86400
    # Kesken jäänyt poisto: linkki on jo NAS:lla, joten loppuun.
    for n in sorted(os.listdir(a.t7)):
        if not n.startswith(POISTOON): continue
        nimi = n[len(POISTOON):]; b = os.path.join(a.nas, nimi); lk = os.path.join(a.lokit, nimi)
        if not os.path.isdir(b) or os.path.lexists(lk): print('JUMI', n, 'NAS-kopio puuttuu tai linkki yhä paikallaan; ei poisteta'); continue
        print(('JATKAN POISTOA ' if a.aja else 'JATKAISI POISTOA ') + nimi, flush=True)
        if a.aja: poista_t7(os.path.join(a.t7, n), a.t7)
    nimet = [n for n in os.listdir(a.t7) if not n.startswith(('.', '_')) and os.path.isdir(os.path.join(a.t7, n))]
    viitatut = viittaukset(a.repo, a.ref, nimet)
    if viitatut is None: sys.exit('viittaushaku epäonnistui: ei ajeta')
    aika = time.time(); auki = auki_olevat(a.t7)
    tehty = virheita = 0; tavut = 0; ohi = {}; t0 = time.time()
    for n in sorted(a.vain if a.vain else os.listdir(a.t7)):
        s = os.path.join(a.t7, n); lk = os.path.join(a.lokit, n); b = os.path.join(a.nas, n); k = os.path.join(a.nas, KESKEN + n)
        if a.enintaan is not None and tehty >= a.enintaan: break
        if not os.path.lexists(s): ohi['ei T7:lla'] = ohi.get('ei T7:lla', 0) + 1; continue
        if a.aja and time.time() - aika > LSOF_VALI: aika = time.time(); auki = auki_olevat(a.t7)
        syy = syy_ohittaa(n, s, lk, os.path.isdir(b), raja, auki)
        if syy: ohi[syy] = ohi.get(syy, 0) + 1; continue
        if n in viitatut: print('VIITATTU', n, viitatut[n]); ohi['viitattu'] = ohi.get('viitattu', 0) + 1; continue
        z = koko(s)
        if not a.aja:
            print('SIIRTYISI', n, f'{z / 2**30:.2f} Gi' + ((', NAS:lla vanha siirtomerkki' if merkki_vain(b) else ', NAS-kopio jo olemassa') if os.path.lexists(b) else '')); tehty += 1; tavut += z; continue
        try:
            if merkki_vain(b):
                # 4.11.:n T7-siirron jättämä merkkikansio (vain SIIRRETTY.txt): siirretään piiloon, ei poisteta.
                os.rename(b, os.path.join(a.nas, '.merkki-' + n))
            if not os.path.isdir(b):
                os.makedirs(k, exist_ok=True)
                p = subprocess.run(['/usr/bin/rsync', '-rlt', s + '/', k + '/'], capture_output=True, text=True)
                if p.returncode: raise RuntimeError(f'rsync {p.returncode}: {p.stderr[:300]}')
                ero = tasmaa(s, k)
                if ero: raise RuntimeError('täsmäys: ' + ero)
                os.rename(k, b)
            else:
                ero = tasmaa(s, b)
                if ero: raise RuntimeError('NAS-kopio ei täsmää: ' + ero)
            if os.path.islink(lk): os.unlink(lk)
            t = os.path.join(a.t7, POISTOON + n); os.rename(s, t); poista_t7(t, a.t7)
            tehty += 1; tavut += z
            print('SIIRRETTY', n, f'{z / 2**30:.2f} Gi', flush=True)
        except (OSError, RuntimeError) as e:
            virheita += 1; print('VIRHE', n, e, flush=True); print('pysähdyn ensimmäiseen virheeseen: T7-kopio ja linkki ennallaan', flush=True)
            break
    print(f"{'siirretty' if a.aja else 'siirtyisi'} {tehty} kansiota, {tavut / 2**30:.1f} Gi, {time.time() - t0:.0f} s; ohitettu {ohi}; virheitä {virheita}")
    if virheita: sys.exit(1)


main()
