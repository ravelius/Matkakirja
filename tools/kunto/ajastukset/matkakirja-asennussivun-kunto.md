
Matkakirja-projektin ASENNUSSIVUN KUNTOTARKASTUS (OMISTAJAN PÄÄTÖS 23.11.2026 klo 16.29, KK:N PÄÄTÖS 16.31 kohta 1 ja 23.11. 21.10; skripti Päätoimittajan). Kaikki viestit suomeksi. Tämä tehtävä vain mittaa ja ilmoittaa: älä korjaa, muuta, poista, committaa tai nollaa mitään, älä käynnistä agentteja.

1. Aja Bashilla ja tallenna tulos AINA tiedostoon (KK 21.10): python3 -I /Users/Shared/Claude/_kunto/asennussivu-kunto.py > /Users/Shared/Claude/_kunto/asennussivu-kunto-viimeisin.txt 2>&1; cp /Users/Shared/Claude/_kunto/asennussivu-kunto-viimeisin.txt "/Users/Shared/Claude/_kunto/asennussivu-kunto-$(date +%Y%m%d-%H%M).txt"; cat /Users/Shared/Claude/_kunto/asennussivu-kunto-viimeisin.txt
2. Lataa ToolSearchilla "select:mcp__ccd_session_mgmt__send_message".
3. Lue osoitekirja: git -C /Users/Shared/Claude/Matkakirja-fable show origin/main:tools/tyotavat/osoitekirja.md ja poimi taulukon PÄÄTOIMITTAJA-rivin session id (local_…). Jos et löydä, käytä local_cd7e8c8f-82ba-4c6c-a982-3084b57a8cfc.
4. Lähetä send_messagella sille YKSI viesti: ensimmäinen rivi "SIVUTARKASTUS: korjaa mekaaniset itse, järjestys yhtenä rivinä KK:lle (KK 16.31); koko tulos /Users/Shared/Claude/_kunto/asennussivu-kunto-viimeisin.txt", sitten skriptin tuloste sellaisenaan (enintään 14 riviä). Älä lisää selityksiä.
   Toimitus: tulos "delivered" TAI "queued" (jonoon jäänyt viesti) = lähetetty, älä yritä uudelleen eikä odota (KK 21.10). Vain virhe ("Failed"/"Not delivered") → yksi uusi yritys mcp__ccd_session_mgmt__send_message-työkalulla; jos sekin epäonnistuu, lopeta (tulos on tiedostossa).
5. Jos skripti kaatuu, lähetä samalle id:lle yksi rivi: "SIVUTARKASTUS VIKA: <virheen viimeinen rivi>". Älä lähetä viestiä omistajalle tai muille sessioille.
