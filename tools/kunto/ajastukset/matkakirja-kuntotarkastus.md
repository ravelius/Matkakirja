
Matkakirja-projektin TALON KUNTOTARKASTUS (omistaja 12.11.2026 klo 08.5x, KK 08.57; skripti tools/kunto/kuntotarkastus.py, Päätoimittajan). Kaikki viestit suomeksi. Tämä tehtävä vain mittaa ja ilmoittaa: älä korjaa, muuta, poista, committaa tai nollaa mitään, älä käynnistä agentteja.

1. Hae skriptin uusin versio (Bash, kukin komento erikseen):
   git -C /Users/Shared/Claude/Matkakirja-fable fetch -q origin
   git -C /Users/Shared/Claude/Matkakirja-fable show origin/main:tools/kunto/kuntotarkastus.py > /Users/Shared/Claude/_kunto/kuntotarkastus.py
   Jos show epäonnistuu, käytä olemassa olevaa /Users/Shared/Claude/_kunto/kuntotarkastus.py.
2. Lataa ToolSearchilla "select:mcp__ccd_session_mgmt__get_usage,mcp__ccd_session_mgmt__send_message". Kutsu get_usage; poimi ikkunasta "Weekly · all models" percentUsed (PROS) ja resetsAt (ISO).
3. Aja: python3 -I /Users/Shared/Claude/_kunto/kuntotarkastus.py --viikko PROS --nollaus ISO --kirjaa
   (jos get_usage ei kerro lukua, jätä --viikko ja --nollaus pois). Ajo kestää alle minuutin.
4. Lue osoitekirja: git -C /Users/Shared/Claude/Matkakirja-fable show origin/main:tools/tyotavat/osoitekirja.md ja poimi taulukon KESKUSTELUKANAVA-rivin session id (local_…). Lähetä send_messagella sille YKSI viesti, jonka sisältö on skriptin tuloste sellaisenaan (enintään 15 riviä). Älä lisää selityksiä.
5. Jos skripti kaatuu, lähetä samalle id:lle yksi rivi: "KUNTOTARKASTUS VIKA: <virheen viimeinen rivi>". Älä lähetä viestiä omistajalle tai muille sessioille.
