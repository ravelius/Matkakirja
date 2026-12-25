#!/usr/bin/env python3
# hae-robots.py: YKSI haku-ovi verkkoon (PT 23.11.2026, KK:N PÄÄTÖS 12.12; kortti lahteet-ja-tarkistus). Lukee robots.txt:n ENNEN ensimmäistä
# pyyntöä ja kieltäytyy itse kielletystä polusta; kaikki verkkohaut (sivut, kuvat, tiedostot) kulkevat tämän kautta.
# Käyttö: python3 -I tools/hae-robots.py <url> <tulostiedosto> [--loki <tiedosto>] [--otsakkeet <tiedosto>] [--wikimedia-rajapinta]
#         python3 -I tools/hae-robots.py --kuiva <url>          (vain robots-tarkistus, ei haeta sivua)
# Tulostus: OK <tavut> | KIELLETTY <syy> | VIRHE <syy>; paluukoodi 0 OK, 1 kielletty tai virhe, 2 käyttövirhe.
# Säännöt: robots.txt haetaan ja tulkitaan (Allow/Disallow, * ja $) KOLMELLE agenttinimelle: oma, ClaudeBot ja *;
# jos yksikin kieltää polun, kieltäydytään. robots.txt 404 = ei rajoituksia; muu HTTP-virhe (403, 5xx) = kieltäydytään.
# TYHJÄ TAI 202 EI OLE HAKU (PT 25.12.2026): 202 tai 2xx ja 0 tavua = "VIRHE EI HAETTU", koodi 1, tulostiedostoon ei kosketa. Sama robots.txt:stä:
# se on silloin "ei saatu" (kieltäydytään kuten 5xx:stä, ei Panoramax-poikkeusta), ei "ei robots.txt". Poikkeus (KK 25.12.2026 n. 02.4x): suora 200
# ilman ohjausta, 0 tavua ja otsake Content-Length: 0 = aidosti tyhjä robots.txt, ei rajoituksia.
# KIELTO JA YHTEYSVIRHE ERIKSEEN (PT 24.12.2026, KK 19.42): KIELLETTY = sivuston oma kielto, ei koskaan uudelleen. Jos yhteys katkeaa robots.txt:ää
# luettaessa (URLError, RemoteDisconnected, aikakatkaisu), tulos on VIRHE eikä sivulta haeta mitään. Palvelin saa YHDEN uuden yrityksen, aikaisintaan
# SEIS_S:n päästä; ennen sitä ja toisen virheen jälkeen ovi kieltäytyy ilman verkkoa. Luettu vastaus nollaa laskurin; toisen virheen jälkeen
# palvelimen avaa PT (--avaa-pysyva-seis). Viallinen osoite (lainausmerkit, ei http(s), huono portti) = VIRHE käyttö, koodi 2, ennen verkkoa.
# robots.txt:n 3xx-ohjaus seurataan ≤ 5 hyppyä; ohjauksen jälkeen kelpaa vain 200 + robots-muotoinen (KK 27.11. 13.35). Sivun ohjausta ei seurata.
# Väli samalle palvelimelle vähintään 8 s (tai Crawl-delay, jos suurempi). Enintään 200 Mt. Ei kiertoa: ei muuta UA:ta.
# Ainoa nimetty poikkeus: Wikimedian rajapinta /w/api.php (wikimedia.org, wikipedia.org ja KK 24.12.2026 wikidata.org) vain lipulla
# --wikimedia-rajapinta (kortti lisenssit-ja-lataukset: EI VIKA, säännöt 5–6); lippu kirjataan tulokseen ja lokiin. Mikään muu kielletty polku ei avaudu millään lipulla.
# Toinen nimetty poikkeus (OMISTAJAN PÄÄTÖS 7.12.2026 klo 09.13, P-261207-17): Panoramaxin kuvapalvelin PANORAMAX_S3, jonka robots.txt
# antaa 403 (kuvat Panoramaxin IGN-rajapinnan ohjaamina). VAIN kun robots.txt ei aukea: luettu robots.txt, joka kieltää, pätee yhä.
# Väli 8 s ja muut varmistukset ennallaan; poikkeus kirjataan tulokseen ja lokiin.
# Kolmas nimetty poikkeus (OMISTAJAN PÄÄTÖS 23.12.2026 klo 08.38, P-261223-10): Wikimedia Commonsin kuvat vertailukuviksi palvelimelta
# upload.wikimedia.org robots.txt:stä huolimatta, VAIN lipulla --commons-kuva ja kaikki pakollisina: --loki <tiedosto>,
# --lahde https://commons.wikimedia.org/wiki/File:<nimi> (sama tiedosto kuin osoitteessa) ja --lisenssi <vapaa lisenssi: CC0, PD, CC BY, CC BY-SA>.
# Vain kuvatiedosto polusta /wikipedia/commons/, vastauksen tyyppi image/*, yksi haku kerrallaan (Wikimedian yhteinen lukko) ja väli vähintään 8 s.
# Vanhat versiot (/archive/) pysyvät kiellettyinä. 23.12.2026 robots.txt kieltää palvelimella vain ne, joten poikkeus on varalla.
# Palvelimen torjunta (403, 429) pysäyttää kuten muutkin. Lisenssin tarkistaa kutsuja tiedoston sivulta; ovi ei lue sitä itse.
# YHTEINEN TILA (KK 24.12.2026 klo 8.3x): väli ja seis-ajat ovat kaikille sessioille samassa tiedostossa TILA (HAE_TILA kelpaa vain
# paikalliselle palvelimelle). Wikimedian kaikki palvelimet ovat YKSI palvelin: yksi lukko (yksi pyyntö kerrallaan koko koneella, myös
# robots.txt ja vastauksen luku) ja yksi 8 s:n väli edellisen vastauksen alusta. 429 tai 503 → seis-aika tilaan (Retry-After, puuttuu → 15 min; 429:n jälkeen AINA
# vähintään 15 min, PT 24.12.: kuvapalvelin pyysi 10 s, mutta torjui yhä tunnin päästä), ja ovi kieltäytyy
# siltä palvelimelta kaikilta, kunnes aika on kulunut. Tila ei aukea → ei haeta. --otsakkeet <tiedosto> tallettaa jokaisen vastauksen otsakkeet.
# PYSYVÄ SEIS (PT 24.12.2026): sivun 403 on torjunta. Sivusto suljetaan kaikilta sessioilta, kunnes PT avaa sen (24.12. Britannica vastasi 403,
# ja ovi haki silti 5 sivua lisää, koska vain 429 ja 503 kirjasivat seis-ajan). www.x ja x ovat sama sivusto, Wikimedia yksi. robots.txt:n 403 on
# kieltäytyminen kuten ennenkin eikä merkitse sivustoa. PANORAMAX_S3 ei sulkeudu: S3 vastaa 403 myös puuttuvasta tiedostosta.
# VAIN PT avaa: hae-robots.py --avaa-pysyva-seis <palvelin> --lupa "<kuka, milloin, miksi>"; avaus jää tilatiedostoon.
# WIKIMEDIAN YHTEYSOSOITE (OMISTAJAN PÄÄTÖS 24.12.2026 klo 10.22, P-261224-17): omistajan antama osoite vain Wikimedia-hakujen
# User-Agentiin, ei muualle eikä gitiin. Se luetaan tiedostosta YHTEYS (ei komentoriviltä eikä ympäristöstä: ne näkyvät prosessilistassa).
# Tiedosto puuttuu tai ei kelpaa → Wikimediasta ei haeta mitään, ei edes robots.txt:tä. Osoite peitetään kaikesta tulosteesta (peita).
import sys, os, re, time, json, fcntl, contextlib, email.utils, http.client, urllib.request, urllib.error, urllib.parse
UA = "lisenssitarkistus-tyokalu/1.0"
NIMET = [UA.split('/')[0], "ClaudeBot", "*"]
# Tunniste on sama KAIKILLE palvelimille: ei osoitetta, ei projektin URL:ää eikä nimeä (KK:N PÄÄTÖS 28.11.2026 klo 02.37, kortti
# lisenssit-ja-lataukset 6 [R-2.183]). AINOA POIKKEUS on Wikimedia: YHTEYS_PALVELIMET saa lisäksi yhteysosoitteen (P-261224-17, alku yllä).
# Hylkäys → rivi KK:lle.
YHTEYS = "/Users/Shared/Claude/hakuovi/wikimedia-yhteys.txt"   # kiinteä, 0600, gitin ulkopuolella; sisältöä ei tulosteta
YHTEYS_PALVELIMET = re.compile(r'([a-z0-9-]+\.)*(wikimedia|wikipedia|wikidata)\.org')
# vain ASCII ilman välejä: rivinvaihto otsakkeessa kaataisi haun virheeseen, jossa osoite näkyy
YHTEYS_MUOTO = re.compile(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+')
_peite = None                  # osoitteen kaikki kirjoitusasut, kun osoite on luettu
PANORAMAX_S3 = "panoramax-storage-public-fast.s3.gra.perf.cloud.ovh.net"
COMMONS_KUVAT = "upload.wikimedia.org"
COMMONS_PAATE = re.compile(r'\.(jpe?g|png|gif|webp|tiff?)$', re.I)
VAPAA_LISENSSI = re.compile(r'(CC0([ -]1\.0)?|PD(-[A-Za-z0-9-]+)?|Public domain|CC[ -]BY(-SA)?([ -][1-4]\.[05])?([ -][a-z]{2})?)', re.I)
def yhteysosoite():
    """Osoite tiedostosta YHTEYS; None = puuttuu tai ei kelpaa. Luettu osoite peitetään tästä eteenpäin kaikesta tulosteesta."""
    global _peite
    try:
        with open(YHTEYS, encoding='ascii') as f: osoite = f.read(1000).strip()
    except (OSError, ValueError): return None
    if not YHTEYS_MUOTO.fullmatch(osoite): return None
    # palvelin voi toistaa tunnisteen vastauksessaan myös koodattuna: joka merkki sellaisenaan, %40, &#64;, &#x40; tai \u0040
    _peite = re.compile(''.join(f'(?:{re.escape(m)}|%{ord(m):02x}|&#0*{ord(m)};|&#x0*{ord(m):x};|\\\\u00{ord(m):02x})' for m in osoite), re.I)
    return osoite
def peita(teksti):
    return _peite.sub('[yhteysosoite]', teksti) if _peite else teksti
def ua_hostille(url):
    """User-Agent yhdelle pyynnölle, osoitteen oman palvelimen mukaan (myös robots.txt:n ohjauksen jokainen hyppy erikseen)."""
    u = urllib.parse.urlsplit(url)
    if not YHTEYS_PALVELIMET.fullmatch((u.hostname or '').rstrip('.')): return UA
    if u.scheme != 'https': raise OvenEste("KIELLETTY Wikimediasta haetaan vain https-osoitteesta")
    osoite = yhteysosoite()
    if not osoite: raise OvenEste(f"VIRHE yhteysosoite puuttuu; ei haeta (Wikimedia, {YHTEYS})")
    return f"{UA} ({osoite})"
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

TILA = "/Users/Shared/Claude/hakuovi/tila.json"   # kiinteä: sama kaikille sessioille ja työpuille
VALI_S = 8
SEIS_S = 15 * 60               # 429 vähintään; 503 ilman kelvollista Retry-Afteria
SEIS_ENINT_S = 30 * 86400      # virheellinen jättiarvo ei sulje ovea pysyvästi
MAX = 200 * 1024 * 1024
WIKIMEDIA = re.compile(r'(^|\.)(wikimedia|wikipedia|wikidata|mediawiki|wikisource|wiktionary|wikivoyage|wikibooks|wikiquote|wikinews|wikiversity|wikifunctions)\.org$')
OTSAKKEET = None               # --otsakkeet <tiedosto>
_wm_lukko = None               # Wikimedian lukko: pidetään ensimmäisestä pyynnöstä haun loppuun

class OvenEste(Exception):
    """Ovi ei tee pyyntöä (seis-aika tai tila ei aukea); teksti on tulosrivi."""

def koneen_nimi(host):
    return (urllib.parse.urlsplit('//' + host).hostname or '').rstrip('.')

def avain(host):
    return 'wikimedia' if WIKIMEDIA.search(koneen_nimi(host)) else host

def paikallinen(host):
    return koneen_nimi(host) in ('127.0.0.1', 'localhost')

def tilan_polku(host):
    return (paikallinen(host) and os.environ.get('HAE_TILA')) or TILA

def lukitse(polku):
    # ryhmän kirjoitusoikeus: tila on yhteinen myös koneen toiselle käyttäjälle
    os.makedirs(os.path.dirname(polku), exist_ok=True)
    f = os.fdopen(os.open(polku, os.O_RDWR | os.O_CREAT, 0o664), 'r+')
    with contextlib.suppress(OSError): os.fchmod(f.fileno(), 0o664)
    fcntl.flock(f, fcntl.LOCK_EX)
    return f

@contextlib.contextmanager
def tila(host):
    """Yhteinen tila lukon alla: luettu sanakirja, muutokset talteen lopuksi. Lyhyt: ei odotusta eikä verkkoa tämän sisällä."""
    polku = tilan_polku(host)
    try:
        with lukitse(polku + '.lukko'):
            try:
                with open(polku, encoding='utf-8') as f: t = json.load(f)
            except FileNotFoundError: t = {}
            ennen = json.dumps(t)
            yield t
            if json.dumps(t) == ennen: return   # pelkkä luku ei kirjoita
            osa = f'{polku}.{os.getpid()}.osa'
            with open(osa, 'w', encoding='utf-8') as f: json.dump(t, f)
            with contextlib.suppress(OSError): os.chmod(osa, 0o664)
            os.replace(osa, polku)
    except (OSError, ValueError) as e:
        raise OvenEste(f"VIRHE oven yhteinen tila ei aukea ({polku}: {type(e).__name__}); ei haeta")

def kello(s):
    return time.strftime('%d.%m. klo %H.%M.%S', time.localtime(s))

def sivusto(host):
    """Pysyvän seisin avain: portti pois, www.x = x, Wikimedian palvelimet yhdessä."""
    return host if paikallinen(host) else avain(koneen_nimi(host)).removeprefix('www.')

def tarkista_seis(host):
    with tila(host) as t:
        s = t.get('_seis', {}).get(avain(host))
        p = t.get('_pysyva', {}).get(sivusto(host))
    if p: raise OvenEste(f"KIELLETTY pysyvä seis: {p['host']} vastasi {p['koodi']} {kello(p['klo'])}; koskee kaikkia sessioita, vain PT avaa, ei kierretä")
    if s and s['asti'] > time.time():
        raise OvenEste(f"KIELLETTY seis-aika {kello(s['asti'])} asti: {s['host']} vastasi {s['koodi']} {kello(s['klo'])}; koskee kaikkia sessioita, ei kierretä")

def tarkista_yhteys(host):
    """Pyyntö robots.txt:ään vain, jos sen edellinen yhteysvirhe sallii yhden uuden yrityksen."""
    with tila(host) as t: y = t.get('_yhteys', {}).get(host.lower())
    if y and y['n'] >= 2: raise OvenEste(f"VIRHE robots.txt ei auennut kahdella yrityksellä ({y['laji']}, {kello(y['klo'])}); sivulta ei haeta, ei uutta yritystä, vain PT avaa")
    if y and y['asti'] > time.time(): raise OvenEste(f"VIRHE robots.txt ei auennut ({y['laji']}, {kello(y['klo'])}); sivulta ei haeta, yksi uusi yritys {kello(y['asti'])} jälkeen")

def kirjaa_yhteysvirhe(host, laji):
    nyt = time.time()
    with tila(host) as t:
        k = t.setdefault('_yhteys', {}); y = k.get(host.lower())
        # rinnakkaisen session virhe ennen uusintahetkeä on samaa ensimmäistä yritystä
        if not y or nyt >= y['asti']: y = k[host.lower()] = {'n': (y['n'] if y else 0) + 1, 'klo': nyt, 'asti': nyt + SEIS_S, 'laji': laji}
    return f"yksi uusi yritys {kello(y['asti'])} jälkeen" if y['n'] < 2 else 'toinen kerta, ei uutta yritystä, vain PT avaa'

def nollaa_yhteys(host):
    with tila(host) as t: t.get('_yhteys', {}).pop(host.lower(), None)

def seis_sekunnit(ra):
    ra = str(ra or '').strip()
    if re.fullmatch(r'[0-9]{1,18}', ra): return min(int(ra), SEIS_ENINT_S)
    try: s = email.utils.parsedate_to_datetime(ra).timestamp() - time.time()
    except (ValueError, TypeError, OverflowError): return SEIS_S
    return min(s, SEIS_ENINT_S) if s > 0 else SEIS_S

def kirjaa_seis(host, koodi, otsakkeet, ruuhka=False):
    ra = otsakkeet.get('Retry-After') if otsakkeet else None
    nyt, kesto = time.time(), seis_sekunnit(ra)
    if koodi == 429 or ruuhka: kesto = max(kesto, SEIS_S)
    with tila(host) as t:
        s = t.setdefault('_seis', {})
        asti = max(nyt + kesto, s.get(avain(host), {}).get('asti', 0))
        s[avain(host)] = {'asti': asti, 'koodi': koodi, 'host': host, 'klo': nyt}
    return f"; seis {kello(asti)} asti kaikilta sessioilta"

def kirjaa_pysyva(host, koodi):
    if koneen_nimi(host) == PANORAMAX_S3: return ''
    with tila(host) as t:
        t.setdefault('_pysyva', {}).setdefault(sivusto(host), {'koodi': koodi, 'host': host, 'klo': time.time()})
    return '; pysyvä seis kaikilta sessioilta, vain PT avaa'

def avaa_pysyva(host, lupa):
    with tila(host) as t:
        vanha = t.get('_pysyva', {}).pop(sivusto(host), None)
        for h in [h for h, y in t.get('_yhteys', {}).items() if y['n'] >= 2 and sivusto(h) == sivusto(host)]:
            y = {**t['_yhteys'].pop(h), 'host': h, 'koodi': 'robots.txt ei auennut'}
            if vanha: t.setdefault('_avatut', []).append({**y, 'avattu': time.time(), 'lupa': lupa})
            else: vanha = y
        if vanha: t.setdefault('_avatut', []).append({**vanha, 'avattu': time.time(), 'lupa': lupa})
    return (0, f"OK pysyvä seis avattu: {sivusto(host)}; lupa: {lupa}") if vanha else (1, f"VIRHE ei pysyvää seisiä: {sivusto(host)}")

def odota(host, viive):
    global _wm_lukko
    vali = 0 if paikallinen(host) and os.environ.get('HAE_VALI_S') == '0' else max(VALI_S, viive)  # väli 0 vain paikallisessa testissä
    tarkista_seis(host)
    if avain(host) == 'wikimedia' and not _wm_lukko:
        _wm_lukko = lukitse(tilan_polku(host) + '.wikimedia.lukko')
    with tila(host) as t:   # vuoro varataan lukon alla: kaksi sessiota ei saa samaa hetkeä
        nyt = time.time()
        vuoro = t[avain(host)] = max(nyt, t.get(avain(host), 0) + vali)
    if vuoro > nyt: time.sleep(vuoro - nyt)
    tarkista_seis(host)     # toinen sessio on voinut saada 429:n odotuksen aikana

def leimaa(host):
    # väli alkaa vastauksesta, ei varatusta vuorosta: kuormassa pyyntö lähtee vuoronsa jälkeen myöhässä, ja seuraava tuli liian pian
    # (24.12. mitattu 740 ms, kun väli oli 1 s). Toisen session myöhempi varaus säilyy (max).
    with tila(host) as t: t[avain(host)] = max(t.get(avain(host), 0), time.time())

def vapauta():
    global _wm_lukko
    if _wm_lukko: _wm_lukko.close()
    _wm_lukko = None

def talleta_otsakkeet(url, koodi, otsakkeet):
    if not OTSAKKEET: return
    os.makedirs(os.path.dirname(os.path.abspath(OTSAKKEET)), exist_ok=True)
    with open(OTSAKKEET, 'a', encoding='utf-8') as f:
        f.write(peita(f"{kello(time.time())} {url}\nHTTP {koodi}\n" + ''.join(f"{k}: {x}\n" for k, x in (otsakkeet.items() if otsakkeet else ())) + '\n'))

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

def osoitevirhe(url):
    """Syy, jos osoite on viallinen; muuten None. Ei verkkoa."""
    if re.match(r'''[\s"'`<“”„‘’«»]''', url) or re.search(r'[\s"`>“”»]$', url): return 'lainausmerkki tai väli osoitteen alussa tai lopussa'
    if re.search(r'[\x00-\x1f\x7f]', url): return 'ohjausmerkki osoitteessa'
    try:
        u = urllib.parse.urlsplit(uri(url)); u.port
    except ValueError as e: return f'{type(e).__name__}: {e}'
    if u.scheme not in ('http', 'https'): return 'alussa pitää olla http:// tai https://'
    if not re.fullmatch(r'[A-Za-z0-9._-]+|[0-9A-Fa-f:.]+', u.hostname or ''): return 'palvelimen nimi puuttuu tai on viallinen'
    return None

def pyyda(url, host, viive=0):   # odota() pitää vähintään VALI_S:n
    url = uri(url)
    ua = ua_hostille(url)   # ennen odotusta ja lukkoa: ilman yhteysosoitetta Wikimediaan ei lähde yhtään pyyntöä
    odota(host, viive)
    req = urllib.request.Request(url, headers={"User-Agent": ua, "Accept": "*/*"})
    try: r = _AVAA.open(req, timeout=60)
    except urllib.error.HTTPError as e:
        e.seis = kirjaa_seis(host, e.code, e.headers) if e.code in (429, 503) else ''
        talleta_otsakkeet(url, e.code, e.headers)
        raise
    finally: leimaa(host)
    talleta_otsakkeet(url, r.status, r.headers)
    return r

def virheen_tiedot(e):
    """Retry-After ja seis-aika tulosriville."""
    ra = e.headers.get('Retry-After') if e.headers else None
    return (f'; Retry-After {str(ra).strip()}' if ra else '') + getattr(e, 'seis', '')

# RAJAPINNAN VIRHE KOODILLA 200 (PT 24.12.2026): MediaWiki vastaa virheenkin HTTP 200:lla (esim. cirrussearch-too-busy-error), ja ovi näytti
# sen OK:na. Virhe = otsake MediaWiki-API-Error tai JSON-vastauksen kenttä error tai errors. Ruuhkavirhe on torjunta: sama seis-aika kuin 429:llä.
RUUHKA = re.compile(r'too-busy|ratelimited|maxlag', re.I)

def rajapintavirhe(runko, otsakkeet):
    """(koodi, selitys), jos rajapintavastaus (tavut) on virhe; muuten None."""
    koodi, info = (otsakkeet.get('MediaWiki-API-Error') or '').strip(), ''
    try: d = json.loads(runko.decode('utf-8'))
    except ValueError: d = None   # muu kuin JSON: vain otsake kertoo
    e = (d.get('error') or d.get('errors')) if isinstance(d, dict) else None
    if isinstance(e, list): e = e[0]
    if isinstance(e, dict):
        koodi = koodi or str(e.get('code') or 'tuntematon')
        info = str(e.get('info') or e.get('text') or e.get('html') or e.get('*') or '')
    elif e: koodi, info = koodi or 'tuntematon', str(e)
    return (koodi[:80], ' '.join(info.split())[:200]) if koodi else None

ROBOTS_RIVI = re.compile(r'(?im)^\s*(user-agent|allow|disallow|sitemap|crawl-delay)\s*:')

def robots_muotoinen(teksti):
    t = teksti.lstrip('\ufeff \t\r\n')
    return not t.startswith('<') and bool(ROBOTS_RIVI.search(t))

def hae_robots(osoite, ulos=None):
    # KK:N PÄÄTÖS 27.11.2026 klo 13.35 (LAV:n ESTO, PN7 osa 2): robots.txt:n 3xx-ohjaus seurataan (enintään 5 hyppyä, vain http/https);
    # ohjauksen jälkeen päätös VAIN lopullisesta 200-vastauksesta, joka on robots-muotoinen. 5xx, 404 ohjauksen jälkeen ja kaikki muu = KIELLETTY.
    # Suora 404 (ei ohjausta) = ei rajoituksia kuten ennen. Palauttaa (teksti, None) tai (None, KIELLETTY-syy tai yhteysvirheen VIRHE-syy).
    hypyt, alku = 0, urllib.parse.urlsplit(osoite).netloc
    tarkista_yhteys(alku)
    while True:
        h = urllib.parse.urlsplit(osoite).netloc
        try:
            with pyyda(osoite, h) as r:
                data, koodi = r.read(2_000_000), r.status
                aidosti_tyhja = koodi == 200 and not hypyt and not data and (r.headers.get('Content-Length') or '').strip() == '0'
                # read(n) ei itse huomaa kesken katkennutta vastausta; vajaa robots.txt voisi näyttää sallivalta
                if len(data) < 2_000_000 and getattr(r, 'length', None): raise http.client.IncompleteRead(data, r.length)
                teksti = data.decode('utf-8', 'replace')
        except OvenEste: raise
        except urllib.error.HTTPError as e:
            kohde = e.headers.get('Location') if e.headers else None
            if 300 <= e.code < 400 and kohde:
                if hypyt >= 5: return None, "KIELLETTY robots.txt: yli 5 uudelleenohjausta; ei kierretä"
                uusi = urllib.parse.urljoin(osoite, kohde)
                if urllib.parse.urlsplit(uusi).scheme not in ('http', 'https'):
                    return None, f"KIELLETTY robots.txt ohjautui muuhun kuin http(s)-osoitteeseen ({uusi}); ei kierretä"
                if osoitevirhe(uusi): return None, f"KIELLETTY robots.txt ohjautui vialliseen osoitteeseen ({uusi}); ei kierretä"
                osoite, hypyt = uusi, hypyt + 1; continue
            nollaa_yhteys(alku)   # palvelin vastasi (ohjauksen välivastaus ei nollaa: kohde voi yhä katketa)
            if e.code == 404 and hypyt == 0: return '', None
            return None, f"KIELLETTY robots.txt antoi HTTP {e.code}{f' {hypyt} ohjauksen jälkeen' if hypyt else ''}{virheen_tiedot(e)}; ei kierretä" + (talleta_runko(e, ulos) if ulos and e.code in (429, 503) else '')
        except (OSError, http.client.HTTPException) as e:   # yhteys, ei sivuston kielto
            syy = getattr(e, 'reason', None)
            laji = type(e).__name__ + (f': {type(syy).__name__}' if isinstance(syy, Exception) else '')
            return None, f"VIRHE robots.txt ei auennut ({laji}); sivulta ei haettu mitään, {kirjaa_yhteysvirhe(alku, laji)}"
        except Exception as e:
            return None, f"KIELLETTY robots.txt ei auennut ({type(e).__name__}); ei kierretä"
        nollaa_yhteys(alku)
        if aidosti_tyhja: return '', None
        if koodi == 202 or not data:
            return None, f"KIELLETTY robots.txt ei saatu: HTTP {koodi}, {len(data)} tavua{f' {hypyt} ohjauksen jälkeen' if hypyt else ''}; sivulta ei haettu mitään; ei kierretä"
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
        with open(polku, 'a', encoding='utf-8') as f: f.write(time.strftime('%H.%M') + ' ' + peita(rivi) + '\n')

def main():
    arg = sys.argv[1:]
    wmf = '--wikimedia-rajapinta' in arg
    if wmf: arg.remove('--wikimedia-rajapinta')
    global OTSAKKEET
    if '--avaa-pysyva-seis' in arg:
        if len(arg) != 4 or arg[0] != '--avaa-pysyva-seis' or arg[2] != '--lupa' or not arg[3].strip() or '/' in arg[1]:
            print('VIRHE käyttö: --avaa-pysyva-seis <palvelin> --lupa "<kuka, milloin, miksi>"'); return 2
        try: r = avaa_pysyva(arg[1], ' '.join(arg[3].split()))
        except OvenEste as e: r = (1, str(e))
        print(peita(r[1])); return r[0]
    lokip = None
    for n in ('--loki', '--otsakkeet'):
        if n in arg:
            i = arg.index(n)
            if i + 1 >= len(arg): print(f"VIRHE käyttö: {n} <tiedosto>"); return 2
            if n == '--loki': lokip = arg[i + 1]
            else: OTSAKKEET = arg[i + 1]
            del arg[i:i + 2]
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
        print("VIRHE käyttö: hae-robots.py <url> <tulostiedosto> [--loki f] [--otsakkeet f] [--wikimedia-rajapinta] [--commons-kuva --lahde <File-sivu> --lisenssi <vapaa>] | --kuiva <url>"); return 2
    url = arg[0]; ulos = None if kuiva else arg[1]
    vika = osoitevirhe(url)
    if vika:
        rivi = f"VIRHE käyttö: viallinen osoite, ei haettu mitään ({vika}): {url!r}"
        loki(rivi, lokip); print(peita(rivi)); return 2
    if commons:
        este = commons_este(uri(url), tiedot.get('--lahde'), tiedot.get('--lisenssi'), lokip)
        if este: r = (1, f"KIELLETTY --commons-kuva: {este}")
        else:
            r = _aja(url, ulos, kuiva, wmf, True)
            r = (r[0], f"{r[1]}; lähde {tiedot['--lahde']}; lisenssi {tiedot['--lisenssi']} (P-261223-10)")
    else: r = _aja(url, ulos, kuiva, wmf)
    loki(f"{url} :: {r[1]}", lokip)
    print(peita(r[1])); return r[0]

def talleta_runko(e, ulos):
    # KK:N PÄÄTÖS 30.11.2026 klo 00.22: 429-vastauksen (24.12. myös 503) runko (palvelimen ilmoittama syy) talteen, ei uutta pyyntöä.
    try:
        runko = peita(e.read(65536).decode('latin-1')).encode('latin-1')   # latin-1: tavut säilyvät ennallaan
        polku = f'{os.path.abspath(ulos)}.{e.code}.txt'
        os.makedirs(os.path.dirname(polku), exist_ok=True)
        with open(polku, 'wb') as f: f.write(runko)
        teksti = re.sub(r'(?is)<(style|script)\b.*?</\1>|<[^>]+>', ' ', runko.decode('utf-8', 'replace'))
        return f"; runko {polku}: {' '.join(teksti.split())[:600]}"
    except Exception as x:
        return f"; runkoa ei saatu ({type(x).__name__})"

def _aja(*a):
    try: return _hae(*a)
    except OvenEste as e: return 1, str(e)
    finally: vapauta()

def _hae(url, ulos, kuiva, wmf, commons=False):
    url = uri(url)  # robots-polku ja haku samassa koodatussa muodossa
    u = urllib.parse.urlsplit(url)
    host = u.netloc
    polku = u.path or '/'
    if u.query: polku += '?' + u.query
    robots = f"{u.scheme}://{host}/robots.txt"
    teksti, syy = hae_robots(robots, ulos)
    poikkeus = ''
    # "ei saatu" (202 tai tyhjä) ei avaa poikkeusta: 202:n runko voisi kieltää
    if syy and syy.startswith('KIELLETTY') and not syy.startswith('KIELLETTY robots.txt ei saatu') and u.scheme == 'https' and host.lower() == PANORAMAX_S3:
        teksti, poikkeus = '', f' POIKKEUS: Panoramax-kuvapalvelin, robots.txt ei auennut ({syy}) (P-261207-17)'
    elif syy: return 1, syy
    ryh, viive = ryhmat(teksti)
    for nimi in NIMET:
        # erityisnimi voittaa *:n vain jos se on listattu; muuten tarkistetaan *
        s = sallittu(ryh, nimi, polku)
        if s is False:
            if wmf and re.search(r'(^|\.)(wikimedia|wikipedia|wikidata)\.org$', host.split(':')[0]) and polku.startswith('/w/api.php'):
                poikkeus = ' POIKKEUS: Wikimedian rajapinta (kortti lisenssit-ja-lataukset, EI VIKA)'; continue
            if commons:   # osoite, lähde ja lisenssi tarkistettu: commons_este
                poikkeus = ' POIKKEUS: Commons-kuva vertailuun (P-261223-10)'; continue
            return 1, f"KIELLETTY robots.txt estää polun nimelle {nimi}: {polku}"
    if kuiva: return 0, f"OK kuiva: robots sallii {polku}{poikkeus}"
    d = max([viive.get(n.lower(), 0) for n in NIMET] + [VALI_S])  # odota() pienentää välin 0:ksi vain paikallisessa testissä
    try:
        with pyyda(url, host, d) as r:
            if commons and not (r.headers.get('Content-Type') or '').lower().startswith('image/'):
                return 1, f"KIELLETTY vastaus ei ole kuva ({r.headers.get('Content-Type')})"
            api = avain(host) == 'wikimedia' and u.path == '/w/api.php'
            def rajapinnan_virherivi(virhe):
                selitys = f"{virhe[0]}: {virhe[1]}" if virhe[1] else virhe[0]
                if not RUUHKA.search(virhe[0]): return 1, f"VIRHE rajapinta: {selitys}"
                # sanat "HTTP 429": kutsujat (hae-viitekuvat.mjs, peilaa-media.mjs) lopettavat haut niistä
                return 1, f"VIRHE rajapinnan ruuhka, sama kuin HTTP 429: {selitys}{kirjaa_seis(host, virhe[0], r.headers, ruuhka=True)}; ei kierretä"
            osa = r.read(1 << 20)   # ennen tulostiedoston avaamista: epäonnistunut haku ei luo eikä tyhjennä sitä
            if r.status == 202 or not osa:
                virhe = rajapintavirhe(osa, r.headers) if api else None
                if virhe: return rajapinnan_virherivi(virhe)   # ruuhkan seis-aika kirjataan myös näistä
                return 1, f"VIRHE EI HAETTU: {'HTTP 202 (vastaus ei ole valmis)' if r.status == 202 else f'tyhjä vastaus (HTTP {r.status}, 0 tavua)'}{virheen_tiedot(r)}; ei tallennettu"
            os.makedirs(os.path.dirname(os.path.abspath(ulos)), exist_ok=True)
            koko = 0
            with open(ulos, 'wb') as f:
                while osa:
                    koko += len(osa)
                    if koko > MAX:
                        f.close(); os.remove(ulos); return 1, "VIRHE yli 200 Mt, keskeytetty"
                    f.write(osa)
                    osa = r.read(1 << 20)
            virhe = None
            if api:
                with open(ulos, 'rb') as f: virhe = rajapintavirhe(f.read(), r.headers)
            if virhe:
                os.remove(ulos)   # virhe ei saa näyttää valmiilta vastaukselta seuraavalle ajolle
                return rajapinnan_virherivi(virhe)
        return 0, f"OK {koko} tavua; robots={'ei robots.txt' if not teksti else 'sallii'}{poikkeus}"
    except OvenEste: raise
    except urllib.error.HTTPError as e:
        runko = talleta_runko(e, ulos) if e.code in (429, 503) else ''
        if e.code == 403: e.seis = kirjaa_pysyva(host, 403)
        return 1, f"VIRHE HTTP {e.code}{' uudelleenohjaus: ' + str(e.msg) if 300 <= e.code < 400 else ''}{virheen_tiedot(e)}{'; otsakkeet: ' + ' | '.join(k + '=' + peita(str(v))[:80] for k, v in e.headers.items()) if e.code in (429, 503) and e.headers else ''}; ei kierretä" + runko
    except Exception as e:
        return 1, f"VIRHE {type(e).__name__}: {e}"

if __name__ == '__main__': sys.exit(main())
