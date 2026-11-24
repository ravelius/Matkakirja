#!/usr/bin/env python3
"""PT:n yöajo: poistaa /Users/Shared/Claude/wt/-työkopiot, joiden PR on yhdistetty tai suljettu.

Raamattu 12.19 (omistaja 11.11.2026 klo 23.34, KK 23.40), kortti agentit-ja-komennot 12. Ehdot jokaiselle kopiolle:
- se on git-worktree (ei päächeckout) ja sen haaralla on GitHubissa PR, jonka tila on MERGED tai CLOSED;
- puu on puhdas (git status --porcelain tyhjä) eikä haaralla ole pushaamattomia committeja;
- poisto tehdään `git worktree remove` ilman --force-lippua (git itse kieltäytyy, jos jotain on kesken).
Ilman --aja tulostaa vain listan. Haaroja ei poisteta.
"""
import argparse, json, os, subprocess, sys, time

WT = '/Users/Shared/Claude/wt'
PROTO = '/Users/Shared/Claude/proto-3d/Matkakirja-proto'
JUNA_REF = 'refs/remotes/natiivi-backup/julkaisija/juna-224'


def git(cwd, *a):
    r = subprocess.run(['git', '-C', cwd, *a], capture_output=True, text=True)
    return r.returncode, r.stdout.strip(), r.stderr.strip()


def pr_tila(cwd, haara):
    r = subprocess.run(['gh', 'pr', 'list', '--head', haara, '--state', 'all', '--json', 'state,number',
                        '--limit', '5'], cwd=cwd, capture_output=True, text=True)
    if r.returncode != 0:
        return None, None
    lista = json.loads(r.stdout or '[]')
    if not lista:
        return None, None
    tilat = {p['state'] for p in lista}
    if 'OPEN' in tilat:
        return 'OPEN', lista[0]['number']
    return lista[0]['state'], lista[0]['number']


def koko_mt(polku):
    r = subprocess.run(['du', '-sm', polku], capture_output=True, text=True)
    try:
        return int(r.stdout.split()[0])
    except Exception:
        return 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--aja', action='store_true')
    ap.add_argument('--kansio', default=WT)
    ap.add_argument('--ohita', nargs='*', default=[])
    a = ap.parse_args()
    poistettu = 0
    # Junan kärki tuoreena natiivi-backupista; prosessien työhakemistot ja komentorivit (käytössä olevaa puuta ei poisteta).
    subprocess.run(['git', '-C', PROTO, 'fetch', '-q', 'natiivi-backup',
                    f'julkaisija/juna-224:{JUNA_REF}'], capture_output=True)
    lsof = subprocess.run(['lsof', '-a', '-d', 'cwd', '-Fn'], capture_output=True, text=True).stdout
    kaytossa_polut = [os.path.realpath(r[1:]) for r in lsof.splitlines() if r.startswith('n')]
    kaytossa_polut += [r[1:] for r in lsof.splitlines() if r.startswith('n')]
    komennot = subprocess.run(['ps', '-axo', 'command'], capture_output=True, text=True).stdout.splitlines()
    komennot = [k for k in komennot if 'wt_yosiivous' not in k]
    globals().update(kaytossa_polut=kaytossa_polut, komennot=komennot)
    for nimi in sorted(os.listdir(a.kansio)):
        p = os.path.join(a.kansio, nimi)
        if nimi in a.ohita:
            print(f'JÄÄ {nimi}: --ohita'); continue
        if nimi.startswith('julkaisija-'):
            print(f'JÄÄ {nimi}: JU:n ajopuu (JU 24.11. 23.3x)'); continue
        if not os.path.isdir(p) or not os.path.isfile(os.path.join(p, '.git')):
            continue  # päächeckoutit (.git-kansio) ja tavalliset tiedostot jäävät
        rc, haara, _ = git(p, 'rev-parse', '--abbrev-ref', 'HEAD')
        if rc != 0 or haara == 'HEAD':
            print(f'JÄÄ {nimi}: ei haaraa'); continue
        _, st, _ = git(p, 'status', '--porcelain')
        if st:
            print(f'JÄÄ {nimi}: puu ei puhdas'); continue
        rc, ahead, _ = git(p, 'rev-list', '--count', '@{u}..HEAD')
        pushattu = rc == 0 and ahead == '0'
        # Yhdistetty oletushaaraan ilman PR:ää (proto-3d:n paikalliset yhdistämiset) = sama kuin yhdistetty PR.
        rc2, _, _ = git(p, 'merge-base', '--is-ancestor', 'HEAD', 'origin/main')
        # KK:N PÄÄTÖS 24.11. 23.28 (kortti kone-ja-levy 8): kärki junassa (natiivi-backupin juna-224) → 1 h hiljaisuus riittää.
        rc3, _, _ = git(p, 'merge-base', '--is-ancestor', 'HEAD', JUNA_REF)
        kaytossa = any(c == p or c.startswith(p + '/') for c in kaytossa_polut) or any(p in k for k in komennot)
        if kaytossa:
            print(f'JÄÄ {nimi}: prosessi käyttää ({haara})'); continue
        if rc2 == 0:
            tila, nro = 'MERGED', 'main'
        elif rc3 == 0:
            tila, nro = 'JUNASSA', 'juna-224'
        elif not pushattu:
            # Ilman ylävirtaa: kelpaa, jos HEAD on jossain etähaarassa ja kopioon ei ole koskettu 48 h:iin.
            _, etä, _ = git(p, 'branch', '-r', '--contains', 'HEAD')
            if not etä:
                print(f'JÄÄ {nimi}: pushaamatta ({haara})'); continue
            _, ct, _ = git(p, 'log', '-1', '--format=%ct')
            tuore = subprocess.run(['find', p, '-newermt', '-48 hours', '-not', '-name', '.git', '-print', '-quit'],
                                   capture_output=True, text=True).stdout.strip()
            ika = 0 if tuore else time.time() - int(ct or 0)
            if ika < 48 * 3600:
                print(f'JÄÄ {nimi}: käytetty alle 48 h sitten ({haara})'); continue
            tila, nro = 'ETÄHAARASSA', etä.split()[0]
        elif 'luovutus' in haara:
            # luovutuskopio: sisältö on originissa; alle 1 h vanha jää (kortti agentit-ja-komennot 12)
            _, ts, _ = git(p, 'log', '-1', '--format=%ct')
            if time.time() - int(ts or 0) < 3600:
                print(f'JÄÄ {nimi}: tuore luovutus ({haara})'); continue
            tila, nro = 'LUOVUTUS', 'pushattu'
        else:
            tila, nro = pr_tila(p, haara)
        if tila not in ('MERGED', 'CLOSED', 'LUOVUTUS', 'ETÄHAARASSA', 'JUNASSA'):
            print(f'JÄÄ {nimi}: PR {tila or "ei"} ({haara})'); continue
        # Kortti agentit-ja-komennot 12 (12.11.2026): yhdistetty puu poistetaan, kun se on yli tunnin vanha.
        if subprocess.run(['find', p, '-newermt', '-1 hours', '-not', '-path', '*/.git*', '-print', '-quit'],
                          capture_output=True, text=True).stdout.strip():
            print(f'JÄÄ {nimi}: muokattu alle 1 h sitten ({haara})'); continue
        mt = koko_mt(p)
        if not a.aja:
            print(f'POISTUISI {nimi}: PR {nro} {tila}, {mt} Mt'); continue
        _, juuri, _ = git(p, 'rev-parse', '--path-format=absolute', '--git-common-dir')
        rc, _, err = git(os.path.dirname(juuri), 'worktree', 'remove', p)
        if rc == 0:
            poistettu += mt
            print(f'POISTETTU {nimi}: PR {nro} {tila}, {mt} Mt')
        else:
            print(f'JÄÄ {nimi}: git kieltäytyi: {err}')
    # Kortti agentit-ja-komennot 11 (KK 24.11. 23.28): roolilla enintään 2 työpuuta; ylitykset raporttiin.
    laskuri = {}
    for nimi in os.listdir(a.kansio):
        if os.path.isfile(os.path.join(a.kansio, nimi, '.git')):
            rooli = nimi.split('-')[0]
            laskuri[rooli] = laskuri.get(rooli, 0) + 1
    for rooli, n in sorted(laskuri.items(), key=lambda x: -x[1]):
        if n > 2:
            print(f'YLITYS {rooli}: {n} työpuuta (raja 2, kortti agentit-ja-komennot 11)')
    print(f'Yhteensä vapautettu {poistettu / 1024:.1f} Gi' if a.aja else 'Kuivaharjoitus (lisää --aja)')


if __name__ == '__main__':
    sys.exit(main())
