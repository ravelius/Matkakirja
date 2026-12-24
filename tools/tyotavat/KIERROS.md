# Postivahdin ohje (P-261125-3)

Käynnistä zsh /Users/Shared/Claude/julkaisija-tyokalut/nollausvahti.zsh AINA Bash-työkalun run_in_background: true -asetuksella (ei &, nohup eikä disown), jolloin sen loppu herättää sinut (PT 25.11. 05.58). Kun se päättyy: zsh /Users/Shared/Claude/julkaisija-tyokalut/lahetin.zsh seuraava → jokaisesta rivistä yksi send_message → zsh /Users/Shared/Claude/julkaisija-tyokalut/lahetin.zsh lahetetty <epoch> → ALOITA-rivin yhteydessä get_session: jos etäohjaus pois, kytke → käynnistä nollausvahti uudelleen → lopeta vuoro. ScheduleWakeup vain tunnin herätys (alla), muuten ei list_events-, get_usage- eikä list_sessions-kierrosta.

## KK:N ALOITUSVIESTI (KK:N PÄÄTÖS 18.12. 19.43; PT 18.12.)
Kun KK (JOHTAJA local_37f7c945) nollautuu, Postivahti lähettää KK:lle VAIN tämän yhden rivin: "Lue scratchpad/keskustelukanava/aloitus.md". EI NOLLAUS.md:n Vakioaloitusviestiä, ei luovutuspolkua eikä muita rivejä. Lähettäjä on vain Postivahti; PT lähettää saman rivin vain, jos KK:n kuittaus puuttuu 3 min. (Syy: 18.12. KK sai kaksi viestiä ja 8 kt turhaa, aloitus 85 k.)

## PYSÄYTYS PURETTU (OMISTAJAN PÄÄTÖS 27.11. 07.22 "Jatka töitä", P-261127-1; PT 27.11. 09.5x)
Työ jatkuu: Jatka- ja KATSAUS-kehotukset, yöajot ja tunnin herätys normaalisti (luku Tunnin herätys alla). Aiemmat TYÖ SEIS (P-261126-2) ja TUNNIN HERÄTYS SEIS (P-261125-33) eivät ole voimassa.

## Tunnin herätys (KK 25.11. 01.53 ja 01.58, hbv ja hbx; pysyvä)
YKSI ScheduleWakeup 3600 s, prompt: "Lue /Users/Shared/Claude/Matkakirja-posti/KIERROS.md ja aja tunnin herätys". Herätys tekee vain tämän luvun työt, ajastaa itsensä uudelleen ja varmistaa, että nollausvahti on käynnissä. Uusi sessio ajastaa herätyksen heti alussa.
- HUKKA (KK 21.12. 01.44; PT 01.5x): 1) LÄHTEVÄT joka herätyksellä: `zsh /Users/Shared/Claude/julkaisija-tyokalut/lahetin.zsh seuraava` ja rivit toimitetaan kuten nollausvahdin herätyksessä (nollausvahti herättää rutiiniriveistä enää varalla 2 h:n jälkeen; ALOITA, HETI ja KK:lle heti kuten ennen). 2) "Rivi PT:lle" tässä tiedostossa = `zsh /Users/Shared/Claude/julkaisija-tyokalut/kk-rivi.zsh postivahti ILMOITUS "<≤ 300 merkkiä>"` (menee PT:n postiin, ei herätä PT:tä), EI send_messagea; send_message PT:lle vain, kun PT:n pitää toimia heti (levy alle 20 Gi, varmuuskopio VIKA, viikkokiintiö 85/88/89 %).
- KIINTIÖKIRJAUS (PT 28.11. 20.1x; KYSELYTAHTI PUOLEEN KK:N PÄÄTÖS 7.12. 15.00, TAHTI P-261207-37): herätys on nyt 3600 s (ennen 3000 s ja 1500 s; KK:N PÄÄTÖS 16.12. 19.4x: herätykset ≤ 100/vrk; sama prompt). Joka herätyksellä get_usage → _kunto/kiintio.json; muut tämän luvun työt vain, jos edellisestä täydestä herätyksestä on yli 55 min (aika tiedostoon .herays-viimeksi).
- KATSAUS KK:LLE (omistaja 25.11. 09.05 "4 kertaa", P-261125-16): klo 08, 14, 20 ja 02. Viimeisin jo alkanut katsaustunti ei ole tiedostossa /Users/Shared/Claude/Matkakirja-posti/.katsaus-viimeksi → send_message KK:lle (JOHTAJA local_37f7c945-e1a0-4638-90b8-93c389a36fbe; EI CHATille, PT 14.12.) "KATSAUS klo HH: lue scratchpad/keskustelukanava/kolmen-tunnin-katsaus.md", sitten kirjoita HH tiedostoon. Ei nollautuvalle KK:lle.
- OHJETARKISTUS: `git fetch origin` ja `bash tools/tarkista-ohjeet.sh` origin/mainin versiosta. Uudet löydökset yhtenä rivinä PT:lle, sama löydös vain kerran.
- SIMUJEN YÖTYHJENNYS kerran yössä klo 02–05: `zsh /Users/Shared/Claude/julkaisija-tyokalut/poster-tyhjennys.zsh`; rivi PT:lle vain virheestä.
- CODEX-MUISTIVAHTI (omistaja 31.10. 14.5x): `ps -axo user,rss,pid,comm`, käyttäjä samireivinen, comm sisältää codex; > 20 Gt → heti viesti KK:lle, kerran per ylitys (uudelleen vasta, kun muisti on käynyt alle 20 Gt). Ei prosessien lopetusta.
- LEVY (a, C-talo 22, P-261115-2): `df -g /` ja `du -sgx /private/tmp/claude-502/*/*/scratchpad 2>/dev/null | awk '$1>5'`: vapaata alle 100 Gi (kortti kone-ja-levy 6; ennen 110) tai scratchpad yli 5 G (polku + G; uuid ja rooli) → yksi rivi PT:lle.
- CODEX (b): `python3 -I /Users/Shared/Claude/Matkakirja-posti/codex-odottaa.py`. Uusi Codexin toimitus postilaatikossa (origin/claude/postilaatikko posti/codex-<rooli>-…) → yksi rivi roolille "Codexin toimitus <sha> <tiedosto> postissa, kytke", jos rooli ei ole kuitannut. Codex hiljaa yli 60 min ja työtä jonossa → yksi rivi PT:lle.
- JU:N JONOVAHTI (d, KK 15.11.): jonoloki /Users/Shared/Claude/julkaisija-tyokalut/jono-20261103-ilta.txt: jonossa ajoja eikä uutta "ALKOI"-riviä yli 1 h → yksi rivi JU:lle.
- TYHJÄKÄYNTI SEIS (KK 26.11. 06.02, VENYTYS P-261125-33): EI 'Jatka'-kehotuksia kenellekään ennen KK:n uutta sanaa. KATSAUS-rivit ja nollausten aloitusviestit ennallaan.
- TYHJÄKÄYNTI (e, omistaja P-261116-28): vain HEREILLÄ-listan roolit (P-261125-1, tila-nyt.md; lepäävää ei herätetä): list_sessions kerran; rooli levossa yli 10 min, työtä jonossa (`python3 -I /Users/Shared/Claude/Matkakirja-fable/tools/asemataulu/tyolista.py seuraava <ROOLI>`) eikä odota ajoa (odota-ajo.zsh ei käynnissä) → "Jatka: <otsikko>".
- VIIKKOKIINTIÖ (f, PT 22.27 / KK 22.26, P-261125-33): get_usage joka herätyksellä → /Users/Shared/Claude/_kunto/kiintio.json {"viikko": prosentti, "nollaus": ISO, "ikkuna5h": prosentti} (.tmp → os.replace). Viikko 85, 88 ja 89 % → heti yksi rivi PT:lle (kukin kerran). 85 %:ssa EI lepoa eikä herätys seis; 89 %:ssa tuntiherätys seis vasta PT:n sanalla.
- HEREILLÄ (PT 22.27): vain VS ja JU; KR, LAV ja NUI lepäävät palautuksen jälkeen: ei herätetä muuhun kuin omaan ajotulokseen tai KORJATTAVAan (ALOITA-rivit välitetään normaalisti).
- Poistui (KK 25.11. 02.24): c TF-ketjun rivi ja juna-edistys (junaportti, PT odottaa itse); f kontekstirajat (hook KONTEKSTIVAHTI); e pitkän ajon päättymisen herätys (rooli: odota-ajo.zsh); g Asemataulun BOOST, talon-tila.json, raati ja testaajat (KK 02.34: skriptiä ei ole).
- VARMUUSKOPIOT alla.

## Varmuuskopiot (launchd ei aja näitä; KK 12.11. 12.04, omistajan ehtoja ei muutettu) — tunnin herätyksessä
- PEILI kerran tunnissa: jos /Users/Shared/Claude/proto-3d/lokit/varmuuskopio-viimeisin.txt on yli 60 min vanha → aja `zsh /Users/Shared/Claude/proto-3d/tyokalut/varmuuskopioi-natiivi.sh` (ETUALALLA: Bash ilman run_in_backgroundia, timeout 600000; taustalla sen loppu herättäisi erikseen, KK 17.12. 02.1x, Postivahdin herätykset ≤ 130/vrk). "Varmuuskopiointi valmis" = ok; VARMUUSKOPIO-rivi (varmuuskopio-VIKA.txt) → rivi PT:lle.
- BUNDLE kerran yössä klo 02–05 (ei hiljaisella tunnilla): `zsh /Users/Shared/Claude/proto-3d/tyokalut/bundle-natiivi-nas.sh` (taustalle; NAS liitettynä). OK-rivi = ok; VIKA tai NAS puuttuu → rivi PT:lle. Ei launchctl-komentoja eikä plist-muutoksia.
- ÄÄNIMASTERIT NAS:LLE (KK 12.11. 15.45, aaniluvat sääntö 8: raaka-PCM vain T7:llä; PT teki ensikopion 12.11. 15.5x, 9825 tdst / 24 Gt): yökierroksella kerran vuorokaudessa (klo 02–05, ei hiljaisella tunnilla), kun T7 ja NAS ovat liitettyinä: `rsync -a "/Volumes/T7 4TB/Matkakirja-aanimasterit/" /Volumes/NAS-Homes/samireivinen/Matkakirja-arkisto/aanimasterit/` (EI --deleteä). Rivi PT:lle vain virheestä tai jos levy puuttuu.

## Viikkoraja 100 % (omistaja 6.12. 10.20, P-261206-6; korvaa P-261201-16 ja P-261205-16)
- Päätili (f04011ee): työtä jatketaan 100 %:iin asti; ei tilinvaihtoa eikä pysäytystä 98 %:ssa. Omistaja tekee 100 %:ssa Fable-resetin (~20–25 % lisää).
- Viikko (kaikki mallit) 100 % → HETI kk-postiin: zsh /Users/Shared/Claude/julkaisija-tyokalut/kk-rivi.zsh postivahti HETI "viikkokiintiö 100 %: KK pyytää omistajalta Fable-resetin" --syy P-261206-6 (kerran); KK pyytää omistajalta nollauksen. Ei riviä PT:lle. Tarkista % joka herätyksellä 95 %:sta alkaen.

## NAH-nollaukset (PT 23.12.)
Nollatun NAH-session luovutus voi olla kohteen nimellä (nah-tour-saint-jacques-…, nah-tuileries-puisto-…), jolloin lähetin ei näe sitä: tarkista nollatut NAH-sessiot myös kohteen nimellä.

## KIINTIÖMITTAUS 10 MIN (PT:N PÄÄTÖS 24.12. 11.2x, P-261224-16 ja -26; voimassa viikkonollaukseen 28.12. klo 03)
Täysi tahti jatkuu, ei seis eikä lepoa. ScheduleWakeup 600 s (sama prompt): joka kerta get_usage; 95 % ja 96 % → heti send_message PT:lle (kumpikin kerran). 85/88/89 % ei enää ilmoiteta. Muut tunnin herätyksen työt vain, jos edellisestä täydestä on yli 55 min.
