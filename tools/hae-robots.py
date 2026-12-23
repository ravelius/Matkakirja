#!/usr/bin/env python3
# hae-robots.py: YKSI haku-ovi verkkoon (PT 23.11.2026, KK:N PÄÄTÖS 12.12; kortti lahteet-ja-tarkistus). Lukee robots.txt:n ENNEN ensimmäistä
# pyyntöä ja kieltäytyy itse kielletystä polusta; kaikki verkkohaut (sivut, kuvat, tiedostot) kulkevat tämän kautta.
# Käyttö: python3 -I tools/hae-robots.py <url> <tulostiedosto> [--loki <tiedosto>] [--wikimedia-rajapinta]
#         python3 -I tools/hae-robots.py --kuiva <url>          (vain robots-tarkistus, ei haeta sivua)
# Tulostus: OK <tavut> | KIELLETTY <syy> | VIRHE <syy>; paluukoodi 0 OK, 1 kielletty tai virhe, 2 käyttövirhe.
# Säännöt: robots.txt haetaan ja tulkitaan (Allow/Disallow, * ja $) KOLMELLE agenttinimelle: oma, ClaudeBot ja *;
# jos yksikin kieltää polun, kieltäydytään. robots.txt 404 = ei rajoituksia; muu virhe (403, yhteys) = kieltäydytään.
# robots.txt:n 3xx-ohjaus seurataan ≤ 5 hyppyä; ohjauksen jälkeen kelpaa vain 200 + robots-muotoinen (KK 27.11. 13.35). Sivun ohjausta ei seurata.
# Väli samalle palvelimelle vähintään 8 s (tai Crawl-delay, jos suurempi). Enintään 200 Mt. Ei kiertoa: ei muuta UA:ta.
# Ainoa nimetty poikkeus: Wikimedian rajapinta /w/api.php vain lipulla --wikimedia-rajapinta (kortti lisenssit-ja-lataukset: EI VIKA,
# säännöt 5–6); lippu kirjataan tulokseen ja lokiin. Mikään muu kielletty polku ei avaudu millään lipulla.
# Toinen nimetty poikkeus (OMISTAJAN PÄÄTÖS 7.12.2026 klo 09.13, P-261207-17): Panoramaxin kuvapalvelin PANORAMAX_S3, jonka robots.txt
# antaa 403 (kuvat Panoramaxin IGN-rajapinnan ohjaamina). VAIN kun robots.txt ei aukea: luettu robots.txt, joka kieltää, pätee yhä.
# Väli 8 s ja muut varmistukset ennallaan; poikkeus kirjataan tulokseen ja lokiin.
# Kolmas nimetty poikkeus (OMISTAJAN PÄÄTÖS 23.12.2026 klo 08.38, P-261223-10): Wikimedia Commonsin kuvat vertailukuviksi palvelimelta
# upload.wikimedia.org robots.txt:stä huolimatta, VAIN lipulla --commons-kuva ja kaikki pakollisina: --loki <tiedosto>,
# --lahde https://commons.wikimedia.org/wiki/File:<nimi> (sama tiedosto kuin osoitteessa) ja --lisenssi <vapaa lisenssi: CC0, PD, CC BY, CC BY-SA>.
# Vain kuvatiedosto polusta /wikipedia/commons/, vastauksen tyyppi image/*, yksi haku kerrallaan (lukko) ja väli vähintään 8 s.
# Vanhat versiot (/archive/) pysyvät kiellettyinä. 23.12.2026 robots.txt kieltää palvelimella vain ne, joten poikkeus on varalla.
# Palvelimen torjunta (403, 429) pysäyttää kuten muutkin. Lisenssin tarkistaa kutsuja tiedoston sivulta; ovi ei lue sitä itse.
import sys, os, re, time, json, fcntl, urllib.request, urllib.error, urllib.parse
UA = "lisenssitarkistus-tyokalu/1.0"
NIMET = [UA.split('/')[0], "ClaudeBot", "*"]
# KK:N PÄÄTÖS 28.11.2026 klo 02.37 (kortti lisenssit-ja-lataukset 6 [R-2.183]: kuvaava tunniste ilman omistajan sähköpostia; kortti
# voittaa 23.11. 20.48): sama tunniste KAIKILLE palvelimille, ei osoitetta, ei projektin URL:ää eikä nimeä. Hylkäys → rivi KK:lle.
UA_WIKIMEDIA = UA
PANORAMAX_S3 = "panoramax-storage-public-fast.s3.gra.perf.cloud.ovh.net"
COMMONS_KUVAT = "upload.wikimedia.org"
COMMONS_PAATE = re.compile(r'\.(jpe?g|png|gif|webp|tiff?)$', re.I)
VAPAA_LISENSSI = re.compile(r'(CC0([ -]1\.0)?|PD(-[A-Za-z0-9-]+)?|Public domain|CC[ -]BY(-SA)?([ -][1-4]\.[05])?([ -][a-z]{2})?)', re.I)
def ua_hostille(url):
    return UA
import tempfile
def commons_este(url, lahde, lisenssi, lokip):
    """Syy, miksi Commons-kuvan poikkeus ei kelpaa; None = kelpaa (P-261223-10)."""
    u = urllib.parse.urlsplit(url)
    osat = u.path.split('/')
    if u.scheme != 'https' or u.netloc.lower() != COMMONS_KUVAT: return f"vain https://{COMMONS_KUVAT}"
    if not u.path.startswith('/wikipedia/commons/') or '..' in urllib.parse.unquote(u.path).split('/') or u.query: return "vain polku /wikipedia/commons/ ilman kyselyä"
    if u.path.startswith('/wikipedia/commons/archive/'): return "vanhat versiot (archive) pysyvät kiellettyinä"
    if not COMMONS_PAATE.search(u.path): return "vain kuvatiedosto (jpg, png, gif, webp, tif)"
    if not lokip: return "--loki puuttuu"
    if not lisenssi or not VAPAA_LISENSSI.fullmatch(lisenssi.strip()): return f"--lisenssi puuttuu tai ei ole vapaa ({lisenssi})"
    l = urllib.parse.urlsplit(lahde or '')
    if l.scheme != 'https' or l.netloc.lower() != 'commons.wikimedia.org' or not l.path.startswith('/wiki/File:'):
        return "--lahde puuttuu tai ei ole https://commons.wikimedia.org/wiki/File:<nimi>"
    nimi = osat[-2] if osat[3:4] == ['thumb'] else osat[-1]   # pienennös: /thumb/a/ab/<nimi>/<leveys>px-<nimi>
    puhdas = lambda s: urllib.parse.unquote(s).replace(' ', '_')
    if puhdas(l.path[len('/wiki/File:'):]) != puhdas(nimi): return "--lahde on eri tiedosto kuin osoite"
    return None

TILA = os.environ.get("HAE_TILA") or os.path.join(tempfile.gettempdir(), "hae-robots-tila.json")
MAX = 200 * 1024 * 1024

def lue_tila():
    try: return json.load(open(TILA))
    except Exception: return {}

def talleta(t):
    json.dump(t, open(TILA, "w"))

def odota(host, viive):
    t = lue_tila(); viim = t.get(host, 0)
    vaite = 0 if host.split(':')[0] in ('127.0.0.1', 'localhost') and os.environ.get('HAE_VALI_S') == '0' else max(8, viive)  # väli 0 vain paikallisessa testissä
    d = viim + vaite - time.time()
    if d > 0: time.sleep(d)
    t[host] = time.time(); talleta(t)

class _EiOhjausta(urllib.request.HTTPRedirectHandler):
    # uudelleenohjausta ei seurata: kohde on toinen palvelin ja polku, jonka robots.txt pitää lukea erikseen (uusi kutsu tämän oven kautta)
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise urllib.error.HTTPError(req.full_url, code, f"uudelleenohjaus -> {newurl}; hae kohde erikseen", headers, fp)

_AVAA = urllib.request.build_opener(_EiOhjausta)

def uri(url):
    # PT 24.11. (KK 11.58 gqg sivuhavainto): ü- ja muut ei-ASCII-merkit prosenttikoodataan (polku, kysely, ankkuri; host IDNA),
    # muuten http.client kaatuu UnicodeEncodeErroriin. Valmiiksi koodattu %XX säilyy.
    u = urllib.parse.urlsplit(url)
    netloc = u.netloc
    if not netloc.isascii():
        h = u.hostname or ''
        netloc = netloc.replace(h, h.encode('idna').decode('ascii'))
    q = lambda s, safe: urllib.parse.quote(s, safe=safe)
    return urllib.parse.urlunsplit((u.scheme, netloc, q(u.path, "/%:@!$&'()*+,;=-._~"),
                                    q(u.query, "=&%:@!$'()*+,;/?-._~"), q(u.fragment, "%:@!$&'()*+,;=/?-._~")))

def pyyda(url, host, viive=8):
    odota(host, viive)
    url = uri(url)
    req = urllib.request.Request(url, headers={"User-Agent": ua_hostille(url), "Accept": "*/*"})
    return _AVAA.open(req, timeout=60)

ROBOTS_RIVI = re.compile(r'(?im)^\s*(user-agent|allow|disallow|sitemap|crawl-delay)\s*:')

def robots_muotoinen(teksti):
    t = teksti.lstrip('\ufeff \t\r\n')
    return not t.startswith('<') and bool(ROBOTS_RIVI.search(t))

def hae_robots(osoite):
    # KK:N PÄÄTÖS 27.11.2026 klo 13.35 (LAV:n ESTO, PN7 osa 2): robots.txt:n 3xx-ohjaus seurataan (enintään 5 hyppyä, vain http/https);
    # ohjauksen jälkeen päätös VAIN lopullisesta 200-vastauksesta, joka on robots-muotoinen. 5xx, 404 ohjauksen jälkeen ja kaikki muu = KIELLETTY.
    # Suora 404 (ei ohjausta) = ei rajoituksia kuten ennen. Palauttaa (teksti, None) tai (None, KIELLETTY-syy).
    hypyt = 0
    while True:
        h = urllib.parse.urlsplit(osoite).netloc
        try:
            with pyyda(osoite, h) as r:
                teksti, koodi = r.read(2_000_000).decode('utf-8', 'replace'), r.status
        except urllib.error.HTTPError as e:
            kohde = e.headers.get('Location') if e.headers else None
            if 300 <= e.code < 400 and kohde:
                if hypyt >= 5: return None, "KIELLETTY robots.txt: yli 5 uudelleenohjausta; ei kierretä"
                uusi = urllib.parse.urljoin(osoite, kohde)
                if urllib.parse.urlsplit(uusi).scheme not in ('http', 'https'):
                    return None, f"KIELLETTY robots.txt ohjautui muuhun kuin http(s)-osoitteeseen ({uusi}); ei kierretä"
                osoite, hypyt = uusi, hypyt + 1; continue
            if e.code == 404 and hypyt == 0: return '', None
            return None, f"KIELLETTY robots.txt antoi HTTP {e.code}{f' {hypyt} ohjauksen jälkeen' if hypyt else ''}; ei kierretä"
        except Exception as e:
            return None, f"KIELLETTY robots.txt ei auennut ({type(e).__name__}); ei kierretä"
        if hypyt and (koodi != 200 or not robots_muotoinen(teksti)):
            return None, f"KIELLETTY robots.txt {hypyt} ohjauksen jälkeen ei ole robots-muotoinen 200-vastaus ({osoite}); ei kierretä"
        return teksti, None

def ryhmat(teksti):
    ryh, nyk, viive = {}, [], {}
    uusi = True
    for rivi in teksti.splitlines():
        rivi = rivi.split('#')[0].strip()
        if ':' not in rivi: continue
        k, v = [x.strip() for x in rivi.split(':', 1)]
        kl = k.lower()
        if kl == 'user-agent':
            if not uusi: nyk = []
            nyk.append(v.lower()); uusi = True
            for n in nyk: ryh.setdefault(n, [])
        else:
            uusi = False
            if kl in ('allow', 'disallow'):
                for n in nyk: ryh.setdefault(n, []).append((kl, v))
            elif kl == 'crawl-delay':
                try:
                    for n in nyk: viive[n] = float(v)
                except ValueError: pass
    return ryh, viive

def sovita(kuvio, polku):
    if kuvio == '': return -1
    re_ = re.escape(kuvio).replace(r'\*', '.*')
    if re_.endswith(r'\$'): re_ = re_[:-2] + '$'
    return len(kuvio) if re.match(re_, polku) else -1

def sallittu(ryh, nimi, polku):
    saannot = ryh.get(nimi.lower())
    if saannot is None: return None
    paras, tulos = -1, True
    for tyyppi, kuvio in saannot:
        p = sovita(kuvio, polku)
        if p > paras or (p == paras and tyyppi == 'allow'):
            if p >= 0: paras, tulos = p, (tyyppi == 'allow')
    return tulos

def loki(rivi, polku):
    if polku:
        with open(polku, 'a', encoding='utf-8') as f: f.write(time.strftime('%H.%M') + ' ' + rivi + '\n')

def main():
    arg = sys.argv[1:]
    wmf = '--wikimedia-rajapinta' in arg
    if wmf: arg.remove('--wikimedia-rajapinta')
    lokip = None
    if '--loki' in arg:
        i = arg.index('--loki')
        if i + 1 >= len(arg): print("VIRHE käyttö: --loki <tiedosto>"); return 2
        lokip = arg[i + 1]; del arg[i:i + 2]
    commons = '--commons-kuva' in arg
    if commons: arg.remove('--commons-kuva')
    tiedot = {}
    for n in ('--lahde', '--lisenssi'):
        if n in arg:
            i = arg.index(n)
            if i + 1 >= len(arg): print(f"VIRHE käyttö: {n} <arvo>"); return 2
            tiedot[n] = ' '.join(arg[i + 1].split()); del arg[i:i + 2]
    kuiva = '--kuiva' in arg
    if kuiva: arg.remove('--kuiva')
    if (kuiva and len(arg) != 1) or (not kuiva and len(arg) != 2):
        print("VIRHE käyttö: hae-robots.py <url> <tulostiedosto> [--loki f] [--wikimedia-rajapinta] [--commons-kuva --lahde <File-sivu> --lisenssi <vapaa>] | --kuiva <url>"); return 2
    url = arg[0]; ulos = None if kuiva else arg[1]
    if commons:
        este = commons_este(uri(url), tiedot.get('--lahde'), tiedot.get('--lisenssi'), lokip)
        if este: r = (1, f"KIELLETTY --commons-kuva: {este}")
        else:
            with open(TILA + '.commons.lukko', 'w') as lukko:   # yksi kerrallaan
                fcntl.flock(lukko, fcntl.LOCK_EX)
                r = _aja(url, ulos, kuiva, wmf, True)
            r = (r[0], f"{r[1]}; lähde {tiedot['--lahde']}; lisenssi {tiedot['--lisenssi']} (P-261223-10)")
    else: r = _aja(url, ulos, kuiva, wmf)
    loki(f"{url} :: {r[1]}", lokip)
    print(r[1]); return r[0]

def talleta_429(e, ulos):
    # KK:N PÄÄTÖS 30.11.2026 klo 00.22: 429-vastauksen runko (palvelimen ilmoittama syy) talteen, ei uutta pyyntöä.
    try:
        runko = e.read(65536)
        polku = os.path.abspath(ulos) + '.429.txt'
        os.makedirs(os.path.dirname(polku), exist_ok=True)
        with open(polku, 'wb') as f: f.write(runko)
        teksti = re.sub(r'(?is)<(style|script)\b.*?</\1>|<[^>]+>', ' ', runko.decode('utf-8', 'replace'))
        return f"; runko {polku}: {' '.join(teksti.split())[:600]}"
    except Exception as x:
        return f"; runkoa ei saatu ({type(x).__name__})"

def _aja(url, ulos, kuiva, wmf, commons=False):
    url = uri(url)  # robots-polku ja haku samassa koodatussa muodossa
    u = urllib.parse.urlsplit(url)
    host = u.netloc
    polku = u.path or '/'
    if u.query: polku += '?' + u.query
    robots = f"{u.scheme}://{host}/robots.txt"
    teksti, syy = hae_robots(robots)
    poikkeus = ''
    if syy and u.scheme == 'https' and host.lower() == PANORAMAX_S3:
        teksti, poikkeus = '', f' POIKKEUS: Panoramax-kuvapalvelin, robots.txt ei auennut ({syy}) (P-261207-17)'
    elif syy: return 1, syy
    ryh, viive = ryhmat(teksti)
    for nimi in NIMET:
        # erityisnimi voittaa *:n vain jos se on listattu; muuten tarkistetaan *
        s = sallittu(ryh, nimi, polku)
        if s is False:
            if wmf and re.search(r'(^|\.)(wikimedia|wikipedia)\.org$', host.split(':')[0]) and polku.startswith('/w/api.php'):
                poikkeus = ' POIKKEUS: Wikimedian rajapinta (kortti lisenssit-ja-lataukset, EI VIKA)'; continue
            if commons:   # osoite, lähde ja lisenssi tarkistettu: commons_este
                poikkeus = ' POIKKEUS: Commons-kuva vertailuun (P-261223-10)'; continue
            return 1, f"KIELLETTY robots.txt estää polun nimelle {nimi}: {polku}"
    if kuiva: return 0, f"OK kuiva: robots sallii {polku}{poikkeus}"
    d = max([viive.get(n.lower(), 0) for n in NIMET] + [8])  # pyyda() pienentää välin 0:ksi vain paikallisessa testissä
    try:
        with pyyda(url, host, d) as r:
            if commons and not (r.headers.get('Content-Type') or '').lower().startswith('image/'):
                return 1, f"KIELLETTY vastaus ei ole kuva ({r.headers.get('Content-Type')})"
            os.makedirs(os.path.dirname(os.path.abspath(ulos)), exist_ok=True)
            koko = 0
            with open(ulos, 'wb') as f:
                while True:
                    osa = r.read(1 << 20)
                    if not osa: break
                    koko += len(osa)
                    if koko > MAX:
                        f.close(); os.remove(ulos); return 1, "VIRHE yli 200 Mt, keskeytetty"
                    f.write(osa)
        return 0, f"OK {koko} tavua; robots={'ei robots.txt' if not teksti else 'sallii'}{poikkeus}"
    except urllib.error.HTTPError as e:
        ra = e.headers.get('Retry-After') if e.headers else None
        runko = talleta_429(e, ulos) if e.code == 429 else ''
        return 1, f"VIRHE HTTP {e.code}{' uudelleenohjaus: ' + str(e.msg) if 300 <= e.code < 400 else ''}{'; Retry-After ' + str(ra).strip() if ra else ''}{'; otsakkeet: ' + ' | '.join(k + '=' + str(v)[:80] for k, v in e.headers.items()) if e.code == 429 and e.headers else ''}; ei kierretä" + runko
    except Exception as e:
        return 1, f"VIRHE {type(e).__name__}: {e}"

if __name__ == '__main__': sys.exit(main())
