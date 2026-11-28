"""Siirtää yli 12 h koskemattomat kansiot T7:lle ja jättää linkin vanhaan paikkaan.
Omistajan kortti KK:ssa 19.10.2026 klo 18.5x: "Kyllä, nyt ja joka yö (Suositus)".
Käyttö: python3 -I siirra_t7.py --koe | --aja
Ei koske linkkeihin (rmtree ei koskaan linkin läpi), muiden käyttäjien kansioihin, venveihin,
käännöspalveluun, työkaluihin, Unity-projekteihin eikä testien lukemiin _tyo-polkuihin. Appikopiot siirretään ilman linkkiä."""
import os, sys, json, time, shutil, subprocess

TAALLA = '/Users/Shared/Claude/_levy'; os.makedirs(TAALLA, exist_ok=True)
KARTOITUS = '/Users/Shared/Claude/_levy/ika_kartoitus.json'
T7 = '/Volumes/T7 4TB/koodaus'
P = '/Users/Shared/Claude/proto-3d'
RAJA_S = 12 * 3600
BOTTI_RAJA_S = 2 * 3600          # linnan botin ajot (linna tauolla 17.05): koskematon 2 h
MIN_TAVUT = 5 * 2**20            # alle 5 Mt jää paikalleen
EI_KOSKAAN = ('venv-', 'kaannospalvelu', '/tyokalut', 'Matkakirja-proto', 'natiiviseppa-tyokalut',
              'SIIRRETTY.txt', 'ALA-POISTA', '.DS_Store', 'unity-b')
APP_MERKIT = ('-app', 'app-', 'juna-', '-mac-tf-', '.app')
nyt = time.time()


def kohde(polku, ryhma):
    if ryhma == 'lokit':
        return T7 + '/proto-lokit-arkisto/' + os.path.basename(polku)
    if ryhma in ('tyo', 'valmiit'):
        return T7 + '/proto-arkisto/' + os.path.relpath(polku, P)
    return T7 + '/arkisto-checkoutit/' + os.path.basename(polku)


def muuttunut(polku, raja_s):
    raja = nyt - raja_s
    if os.lstat(polku).st_mtime > raja:
        return True
    if os.path.isdir(polku):
        for juuri, kansiot, tiedostot in os.walk(polku):
            if '/.git' in juuri:
                continue
            for n in tiedostot + kansiot:
                if n in ('.DS_Store', '.git'):
                    continue
                try:
                    if os.lstat(os.path.join(juuri, n)).st_mtime > raja:
                        return True
                except OSError:
                    pass
    return False


def laske(polku):
    if not os.path.isdir(polku):
        return 1, os.lstat(polku).st_size
    n, koko = 0, 0
    for juuri, kansiot, tiedostot in os.walk(polku):
        for t in tiedostot:
            st = os.lstat(os.path.join(juuri, t))
            n += 1
            koko += st.st_size
    return n, koko


# PT 28.11. 14.34: unity-b11 siirtyi T7:lle ja juna 224 punaiseksi (CS0006): kääntäjä ei lue T7:ää. Kansiota, johon
# /Users/Shared/Claude/unity/-kansion linkki osoittaa (Unity-kirjastot, editorit), ei siirretä.
def suojatut(kansio='/Users/Shared/Claude/unity'):
    s = []
    for n in os.listdir(kansio) if os.path.isdir(kansio) else []:
        l = os.path.join(kansio, n)
        if os.path.islink(l):
            s.append(os.path.normpath(os.path.join(kansio, os.readlink(l))))
    return s


# PT 28.11. 15.52: puut-20261010 siirtyi T7:lle ja Linssit-testit ohittivat sen (UnauthorizedAccessException; testit eivät lue
# T7:ää, TCC). Testien ja pelikoodin lähteissä kirjaimellisesti mainittua proto-3d/_tyo/<rooli>/<kansio>-polkua ei siirretä.
LUETTAVAT_LAHTEET = tuple(P + '/Matkakirja-proto/' + k for k in
                          ('Linssit-testit', 'Kartta-testit', 'Peli-testit', 'UI-testit', 'Assets/Matkakirja'))
# PT 28.11. 16.28: Kartta-testit ohitti _tyo/aineet-tekstuurit (polku kootaan koodissa, ei kirjaimellisesti; T7:llä 24.11. alkaen).
TESTIEN_KANSIOT = [P + '/_tyo/aineet']


def testien_polut(lahteet=LUETTAVAT_LAHTEET):
    import re
    malli = re.compile(r'_tyo/[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+')
    s = set()
    for juuri in lahteet:
        for kansio, _, tiedostot in os.walk(juuri):
            for t in tiedostot:
                if t.endswith(('.cs', '.json', '.sh', '.py')):
                    try:
                        with open(os.path.join(kansio, t), encoding='utf-8', errors='ignore') as f:
                            s.update(P + '/' + m for m in malli.findall(f.read()))
                    except OSError:
                        pass
    return sorted(s)


def valitse():
    suoja = suojatut() + testien_polut() + TESTIEN_KANSIOT
    for x in json.load(open(KARTOITUS)):
        p, r, botti = x['polku'], x['ryhma'], 'botti-pelaa' in x['polku']
        if x['linkki'] or any(e in p for e in EI_KOSKAAN) or x['gt'] * 2**30 < MIN_TAVUT:
            continue
        if any(t == p or t.startswith(p.rstrip('/') + '/') or p.startswith(t.rstrip('/') + '/') for t in suoja):
            continue
        if r == 'checkout' and not p.endswith('Matkakirja-mallinseppa'):
            continue
        if not botti and (x['ika_h'] or 0) <= RAJA_S / 3600:
            continue
        yield p, r, botti


def main(aja):
    tulos, yht = [], 0
    for p, r, botti in valitse():
        rivi = {'polku': p, 'kohde': kohde(p, r)}
        try:
            if not os.path.lexists(p) or os.path.islink(p):
                rivi['tila'] = 'OHITETTU: ei olemassa tai linkki'
            elif os.lstat(p).st_uid != os.getuid():
                rivi['tila'] = 'OHITETTU: toisen käyttäjän'
            elif muuttunut(p, BOTTI_RAJA_S if botti else RAJA_S):
                rivi['tila'] = 'OHITETTU: muuttunut äskettäin'
            elif os.path.lexists(rivi['kohde']):
                rivi['tila'] = 'OHITETTU: kohde jo T7:llä'
            else:
                n, koko = laske(p)
                rivi['gt'] = round(koko / 2**30, 3)
                if not aja:
                    rivi['tila'] = 'SIIRRETTÄISIIN'
                else:
                    os.makedirs(os.path.dirname(rivi['kohde']), exist_ok=True)
                    subprocess.run(['ditto', p, rivi['kohde']], check=True)
                    if laske(rivi['kohde']) != (n, koko):
                        rivi['tila'] = 'EPÄONNISTUI: kopio ei täsmää, lähde jäi'
                    else:
                        if os.path.isdir(p):
                            shutil.rmtree(p)
                        else:
                            os.unlink(p)
                        app = any(m in os.path.basename(p) for m in APP_MERKIT)
                        if not app:
                            os.symlink(rivi['kohde'], p)
                        rivi['tila'] = 'SIIRRETTY' + (' (appikopio, ei linkkiä)' if app else ' + linkki')
                if rivi['tila'].startswith('SIIRR'):
                    yht += koko
        except Exception as e:
            rivi['tila'] = 'EPÄONNISTUI: ' + repr(e)[:200]
        tulos.append(rivi)
        if aja:
            print(rivi['tila'], rivi.get('gt', ''), p, flush=True)
    nimi = 'tulos-' + ('aja' if aja else 'koe') + time.strftime('-%Y%m%d-%H%M') + '.json'
    json.dump(tulos, open(os.path.join(TAALLA, nimi), 'w'), ensure_ascii=False, indent=1)
    if aja:
        for kansio in (P + '/lokit', P + '/_tyo', P + '/_valmiit'):
            rivit = [t for t in tulos if t['tila'].startswith('SIIRRETTY') and t['polku'].startswith(kansio + '/')]
            if rivit:
                with open(kansio + '/SIIRRETTY.txt', 'a') as f:
                    for t in rivit:
                        f.write(os.path.relpath(t['polku'], kansio) + ' → ' + t['kohde'] + '\n')
    laskuri = {}
    for t in tulos:
        k = t['tila'].split(':')[0]
        laskuri[k] = laskuri.get(k, 0) + 1
    print('YHTEENVETO', laskuri, 'yhteensä %.1f G' % (yht / 2**30), nimi)


if __name__ == '__main__':
    if sys.argv[1:] not in (['--koe'], ['--aja']):
        sys.exit('käyttö: --koe | --aja')
    main(sys.argv[1] == '--aja')
