
Matkakirja-projektin ASENNUSSIVUN KUNTOTARKASTUS (OMISTAJAN PÄÄTÖS 23.11.2026 klo 16.29, KK:N PÄÄTÖS 16.31 kohta 1; skripti Päätoimittajan). Kaikki viestit suomeksi. Tämä tehtävä vain mittaa ja ilmoittaa: älä korjaa, muuta, poista, committaa tai nollaa mitään, älä käynnistä agentteja.

1. Aja Bashilla: python3 -I /Users/Shared/Claude/_kunto/asennussivu-kunto.py
2. Lataa ToolSearchilla "select:mcp__ccd_session_mgmt__send_message".
3. Lue osoitekirja: git -C /Users/Shared/Claude/Matkakirja-fable show origin/main:tools/tyotavat/osoitekirja.md ja poimi taulukon PÄÄTOIMITTAJA-rivin session id (local_…). Jos et löydä, käytä local_8d8ebf72-60f5-4fde-8625-6a8084d0bc31.
4. Lähetä send_messagella sille YKSI viesti: ensimmäinen rivi "SIVUTARKASTUS: korjaa mekaaniset itse, järjestys yhtenä rivinä KK:lle (KK 16.31)", sitten skriptin tuloste sellaisenaan (enintään 14 riviä). Älä lisää selityksiä.
5. Jos skripti kaatuu, lähetä samalle id:lle yksi rivi: "SIVUTARKASTUS VIKA: <virheen viimeinen rivi>". Älä lähetä viestiä omistajalle tai muille sessioille.
