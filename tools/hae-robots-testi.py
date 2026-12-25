#!/usr/bin/env python3
# hae-robots-testi.py: oven testit VAIN paikallista palvelinta vastaan (ei verkkoa, ei yhteistä tilatiedostoa).
# Käyttö: python3 -I tools/hae-robots-testi.py [hae-robots.py:n polku]
import sys, os, io, json, socket, tempfile, threading, contextlib, importlib.util, http.server

OVI = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hae-robots.py')
TMP = tempfile.mkdtemp(prefix='hae-robots-testi-')
os.environ.update(HAE_TILA=os.path.join(TMP, 'tila.json'), HAE_VALI_S='0')
for n in [n for n in os.environ if n.lower().endswith('_proxy')]: del os.environ[n]
os.environ['no_proxy'] = '*'
_yhdista = socket.create_connection
def vain_paikallinen(osoite, *a, **k):
    if osoite[0] != '127.0.0.1': raise AssertionError(f'testi yritti verkkoon: {osoite}')
    return _yhdista(osoite, *a, **k)
socket.create_connection = vain_paikallinen
spec = importlib.util.spec_from_file_location('ovi', OVI); ovi = importlib.util.module_from_spec(spec); spec.loader.exec_module(ovi)
ovi.TILA = os.environ['HAE_TILA']

ROBOTS = (200, b'User-agent: *\nDisallow: /kielletty\n')
virheet = []

def aja(nimi, robots, sivu, koodi, alku, polku='/sivu', wikimedia=False):
    """Yksi haku omaa palvelinta (oma portti = oma tila) vastaan. Palauttaa (tulosrivi, pyydetyt polut)."""
    pyydetyt = []
    class K(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            pyydetyt.append(self.path)
            s, runko, *ots = robots if self.path == '/robots.txt' else sivu
            self.send_response(s)
            ots = dict(ots[0]) if ots else {}
            pituus = ots.pop('PITUUS', True)   # False = vastaus ilman Content-Lengthiä
            for k, v in ots.items(): self.send_header(k, v)
            if pituus: self.send_header('Content-Length', str(len(runko)))
            self.end_headers(); self.wfile.write(runko)
        def log_message(self, *a): pass
    p = http.server.ThreadingHTTPServer(('127.0.0.1', 0), K)
    threading.Thread(target=p.serve_forever, daemon=True).start()
    ulos = os.path.join(TMP, f'{len(os.listdir(TMP))}-{p.server_port}.ulos')
    with open(ulos + '.vanha', 'wb') as f: f.write(b'vanha')
    avain, ovi.avain = ovi.avain, (lambda h: 'wikimedia') if wikimedia else ovi.avain
    tulokset = []
    try:
        for kohde in (ulos, ulos + '.vanha'):   # uusi tiedosto ja ennestään oleva
            sys.argv = ['hae-robots.py', f'http://127.0.0.1:{p.server_port}{polku}', kohde]
            with contextlib.redirect_stdout(io.StringIO()) as o: k = ovi.main()
            tulokset.append((k, o.getvalue().strip()))
            if wikimedia: break
    finally:
        ovi.avain = avain; p.shutdown(); p.server_close()
    for k, rivi in tulokset:
        if k != koodi or not rivi.startswith(alku): virheet.append(f'{nimi}: koodi {k}, rivi {rivi!r}')
    if koodi:
        if os.path.exists(ulos): virheet.append(f'{nimi}: tulostiedosto jäi')
        with open(ulos + '.vanha', 'rb') as f:
            if f.read() != b'vanha': virheet.append(f'{nimi}: ennestään olevaan tiedostoon koskettiin')
    elif not os.path.exists(ulos) or open(ulos, 'rb').read() != sivu[1]: virheet.append(f'{nimi}: tulostiedosto puuttuu tai on väärä')
    print(f'{nimi}: {tulokset[0][1][:150]}')
    return tulokset[0][1], pyydetyt

EI = 'VIRHE EI HAETTU'
aja('tavallinen 200', ROBOTS, (200, b'sisalto'), 0, 'OK 7 tavua; robots=sallii')
aja('robots 200 aidosti tyhjä', (200, b''), (200, b'sisalto'), 0, 'OK 7 tavua')
aja('robots 404', (404, b'ei ole'), (200, b'sisalto'), 0, 'OK 7 tavua; robots=ei robots.txt')
aja('tyhjä 200', ROBOTS, (200, b''), 1, EI)
aja('tyhjä 204', ROBOTS, (204, b''), 1, EI)
aja('202 rungolla', ROBOTS, (202, b'odota'), 1, EI)
aja('202 tyhjänä', ROBOTS, (202, b''), 1, EI)
for nimi, robots in (('robots 202 rungolla', (202, b'User-agent: *\nDisallow:\n')), ('robots 202 tyhjä', (202, b'')),
                     ('robots 200 tyhjä ilman pituutta', (200, b'', {'PITUUS': False})), ('robots 204 tyhjä', (204, b'')), ('robots 503', (503, b''))):
    alku = 'KIELLETTY ' if robots[0] == 503 else 'KIELLETTY robots.txt ei saatu'   # 503: toinen ajo osuu seis-aikaan
    _, pyydetyt = aja(nimi, robots, (200, b'sisalto'), 1, alku)
    if set(pyydetyt) - {'/robots.txt'}: virheet.append(f'{nimi}: sivua pyydettiin {pyydetyt}')
aja('kielletty polku', ROBOTS, (200, b'x'), 1, 'KIELLETTY robots.txt estää', polku='/kielletty')
# rajapinnan ruuhkavirhe kirjaa seis-ajan myös 202:sta ja tyhjästä vastauksesta
for s, runko, ots in ((200, b'{"error":{"code":"maxlag"}}', {}), (202, b'{"error":{"code":"maxlag"}}', {}), (200, b'', {'MediaWiki-API-Error': 'ratelimited'})):
    ovi.TILA = os.environ['HAE_TILA'] = os.path.join(TMP, f'tila-{s}-{len(runko)}.json')   # oma tila: edellisen seis ei estä
    aja(f'rajapinta {s}, {len(runko)} tavua', ROBOTS, (s, runko, ots), 1, 'VIRHE rajapinnan ruuhka', polku='/w/api.php', wikimedia=True)
    with open(ovi.TILA) as f:
        if 'wikimedia' not in json.load(f).get('_seis', {}): virheet.append(f'rajapinta {s}: seis-aikaa ei kirjattu')

print('\n'.join('VIRHE ' + v for v in virheet) if virheet else 'KAIKKI OK')
print(f'väliaikaiskansio: {TMP}')
sys.exit(1 if virheet else 0)
