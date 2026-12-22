# Talon vahdit (Raamattu 7.41; KK 12.11.2026: kuntotarkastus vertaa tätä ajossa oleviin)

Kuntotarkastus (päiväajon luku 14 ja pikatarkistuksen K5) lukee rivit, joiden muoto on `- tyyppi | tunniste | omistaja | kuvaus`:
- `launchagent`: tunniste on launchctl-nimike; pitää olla ladattuna (`launchctl list`).
- `prosessi`: tunniste on komentorivin osa; pitää olla käynnissä (`pgrep -f`).
- `tiedosto`: tunniste on polku; pitää olla olemassa.
Sessiokohtaiset ajastukset (CronCreate, ScheduleWakeup) eivät näy ulospäin, eikä niitä mitata.
Uusi tai poistuva vahti päivitetään tähän samassa PR:ssä kuin itse vahti.

## LaunchAgentit (~/Library/LaunchAgents)
- launchagent | fi.matkakirja.naytto-auki | omistaja | näyttö auki etäyhteyttä varten (ei poisteta eikä pysäytetä)
- launchagent | fi.matkakirja.siivous | PT | yösiivous 03
- launchagent | fi.matkakirja.jako-palvelin | JU | jako-palvelin.py (julkaisija-tyokalut)
- launchagent | fi.matkakirja.jumi-vahti | JU | jumi-vahti.zsh (julkaisija-tyokalut)
- launchagent | actions.runner.ravelius-Matkakirja.SamiMacStudio2 | JU | Actions-runner
- launchagent | actions.runner.ravelius-Matkakirja.SamiMacStudio2-testit | JU | Actions-runner (testit)
- launchagent | fi.matkakirja.tyo-osio | JU | asennussivun Työn alla ja Menossa ajoihin (ajot-nyt.py, vain lukee) 60 s
- launchagent | fi.matkakirja.pehmeys-aamu | JU | pehmeysvahdin aamuraportti 07.00 (pehmeys-aamu.zsh → raportti-pehmeys-<pvm>.md + jonolokin rivi KK:lle; ei junan ehto, PT 22.11. 22.4x)
- launchagent | fi.matkakirja.kunto | PT | kuntotarkastus.py --pika 10 min: _kunto/kunto-nyt.json, viat.tsv, kooste.tsv (PT-3; tools/kunto/fi.matkakirja.kunto.plist)
- launchagent | fi.matkakirja.kunto-paiva | PT | kuntotarkastus.py --kirjaa klo 06.30: päivän luvut historia.csv:hen (PT-3; tools/kunto/fi.matkakirja.kunto-paiva.plist)
- launchagent | fi.matkakirja.cf-vahti | PT | cf-vahti-paiva.sh --kerran 60 min (hooks; loki _kunto/cf-vahti-launchd.log)
- launchagent | fi.matkakirja.paivasiivous | PT | simu_yosiivous.py --paiva --aja 60 min (_levy)
- launchagent | fi.matkakirja.kulutusvahti | PT | kulutusvahti.py: raportti rooleittain, herätykset ≤ 130/vrk (koe kulutusvahti-testi.py)
- launchagent | fi.matkakirja.kuva-ajot | PT | ajomittari.py --posti klo 08 ja 20: kuva-ajot/kansio rooleittain kk-postiin (KK:N PÄÄTÖS 23.12.2026 00.52)
- launchagent | fi.matkakirja.sivu-tarkistus | JU | sivu-tarkistus-tunti.zsh 60 min (julkaisija-tyokalut)
- launchagent | fi.matkakirja.jonovahti | JU | jonovahti.py 15 min (julkaisija-tyokalut)
- launchagent | fi.matkakirja.testivuoro-valitys | JU | testivuoro-valitys.zsh (julkaisija-tyokalut)

## Julkaisijan vahdit (/Users/Shared/Claude/julkaisija-tyokalut/)
- prosessi | lukkovahti.zsh | JU | Macin ajolukko
- prosessi | ajoportti-vahti.zsh | JU | ajoportti; jono odottanut > 60 min → rivi PT:lle (korvasi jono-ika-vahdin 16.11.)
- prosessi | jumi-vahti.zsh | JU | jumittuneet ajot (launchagent fi.matkakirja.jumi-vahti)

## PT:n vahdit (pt-herate.zsh käynnistää)
- prosessi | codex-posti-vahti.sh | PT | Codex-posti 30 min

## Postivahdin vahdit
- prosessi | nollausvahti.zsh | Postivahti | nollaukset ja lähetin (uk.py nollausvahti; KIERROS.md)
- launchagent | fi.matkakirja.tyhjavahti | PT | 120 s: roolin sessio tyhjä yli 5 min tai Postivahti nollautunut → HETI-rivi KK:lle (uk.py tyhjavahti --kk; KK 2.12. 16.02); seisovat(): NYT-työ ja idle yli 20 min tai sessio poissa yli 3 min → JATKA roolille (kerran 30 min) + ILMOITUS KK:lle, pois: T/SEISOVAT.pois (KK:N PÄÄTÖS 8.12.); julkaisun käännöksen aikana (linkkijonon LUKITUS → versio sivulla, LOPPU-rivi) ei idle-herätyksiä, poissa-herätys toimii (P-261208-11); ALLE KAKSI ja JOUTILAS (myös jonovahti, jonotaulu tyolista-nyt.py jonot) vain T/TYOSSA.txt:n rooleille, muut hereillä ilman hälytystä (merkki HEREILLÄ); tiedosto puuttuu = kaikki (P-261208-15)
- prosessi | pt-herate.zsh | PT | PT:n yhteinen odottaja (P-261216-2): tyhjävahti, codex-posti, kirjaus-automerge, PT-posti (PT käynnistää aloituksessa)
- prosessi | uk.py tyhjavahti | PT | pt-herate.zsh:n lapsi: tyhjä sessio PT:lle; Postivahdin oma ALOITA 60 s:ssa, PT lähettää
- tiedosto | /Users/Shared/Claude/luovutukset/tarkastaja-tyokalut/vahti.zsh | TARKASTAJA | Tarkastajan odotus (luovutukset/tarkastaja-tyokalut)

## Hookit
- tiedosto | /Users/Shared/Claude/hooks/pt-taulu-muistutus.py | PT | kontekstivahti ja työlistamuistutus (asennettu kopio tools/hooks/:sta)
- tiedosto | /Users/Shared/Claude/hooks/kontekstivahti.py | PT | roolien kontekstivahti (asennettu kopio tools/hooks/:sta)
- tiedosto | /Users/Shared/Claude/hooks/viestiraja-muistutus.sh | PT | viestirajan varakanava (Raamattu 12.20)

## Ohjeet
- tiedosto | /Users/Shared/Claude/Matkakirja-posti/KIERROS.md | Postivahti | Postivahdin kierros
- tiedosto | /Users/Shared/Claude/Matkakirja-posti/NOLLAUS.md | Postivahti | aloitusviestit
- tiedosto | /Users/Shared/Claude/osoitekirja.md | PT | session-id:t
- tiedosto | /Users/Shared/Claude/luovutukset | kaikki | luovutuskansio (KK 12.11. 11.40)


## Pois listalta (Unity-juna seis P-261214-1; KK 16.12. 06.31 kuntotarkastus)
  launchagent | fi.matkakirja.juna | JU | juna (pysyvällä tauolla, launchd ladattuna; JU 24.11.)
  launchagent | fi.matkakirja.junaportti | JU | Tarkastajan tulos → juna 60 s (junaportti.zsh; P-261125-3)
  launchagent | fi.matkakirja.juna-vahti | JU | junan vahti (tauolla junan mukana; JU 24.11.)
  prosessi | ipad-tarkistus-vahti.zsh | JU | iPad-tarkistus linkin 224.N jälkeen (KK:N PÄÄTÖS 16.43, P-261124-23)
  prosessi | unity-cpu-vahti.zsh | JU | jumittunut Unity-käännös (sammutettu tarkoituksella; KK 17.12. 06.32 kuntotarkastus)
