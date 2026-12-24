# Osoitekirja — Clauden roolisessiot (Matkakirja)

Ylläpitäjä: Päätoimittaja. Päivitetään jokaisessa muutoksessa (uusi sessio, nimi, malli, kansio).
Omistajan päätös 14.10.2026 klo 10.4x: viestit lähetetään AINA session id:llä tästä kirjasta
(`mcp__ccd_session_mgmt__send_message`, `session_id` = alla oleva id), EI nimellä.
Viestit Päätoimittajalle enintään 3 riviä (mitä, sha, kuvien polku); yksityiskohdat tiedostoon.

Päivitetty: 24.12.2026 klo 23.3x (PT local_42a8adcc): TILINVAIHTO me-tilille (org 3b47af34; omistajan viesti "Tili vaihtui" 24.12. n. 23.20, P-261224-56 ja -59); vanhat roolisessiot tyhjennettyinä, id:t alla; 23 lisäsessiota luotu, id:t julkaisija-tyokalut/roolit.tsv; edellinen kirja luovutukset/osoitekirja-vvi-20261224.md. Aiemmin: vvi-tili 24.12. klo 12.37–23.2x.

| Rooli | Session id | Kansio (checkout) | Malli | Alue lyhyesti |
|---|---|---|---|---|
| PÄÄTOIMITTAJA | local_42a8adcc-3a9f-4a92-b437-8cbe38495ceb | /Users/Shared/Claude/Matkakirja-fable | Opus, medium | orkestrointi, kuittaukset, junat, Raamattu/loki |
| JOHTAJA (= KK, ent. CHAT ja KESKUSTELUKANAVA; P-261206-20; omistaja 17.11. 23.03, P-261117-115) | local_335eea45-5761-43b0-8bee-660b52892eae | /Users/Shared/Claude/Matkakirja-fable | Fable 5.2 (omistaja 9.11. 22.09); effort MEDIUM (P-261207-73, omistaja 7.12. 23.14; high vain isoon päätökseen); aiemmin HIGH (omistaja 17.11. 00.4x "Muutetaan sinun effort high tasoon", PT asetti; medium-koe 16.11.–17.11. päättyi); aiemmin xhigh (omistaja 11.11. 10.26) | omistajan keskustelu, ideointi, kysymyskortit (roolit eivät viesti tänne) |
| CHAT (P-261206-20; omistaja avasi 6.12. 15.33; ei anna käskyjä, varmistaa omistajalta ennen kuin vie mitään Johtajalle, P-261206-21) | local_84d5961a-b9ae-4463-8bd3-cf14557b011d | /Users/Shared/Claude/Matkakirja-chat | Opus, medium | omistajan keskustelu; nollausraja 150 k; aloitus /Users/Shared/Claude/luovutukset/chat-aloitus.md, luovutus luovutukset/chat-*.md |
| LUKIJA (P-261207-49; omistajan viesti "luo LUKIJA" 7.12.; vain lukee ja tiivistää Johtajalle, ei apulaisia) | local_90690ffd-909b-40c0-b85f-6e4fdec13eaa | /Users/Shared/Claude/Matkakirja-fable (ei työpuuta) | Sonnet 5.6, medium | Johtajan laaja luku ja kuva-arkit; aloitus /Users/Shared/Claude/Matkakirja-fable/scratchpad/keskustelukanava/lukija/aloitus.md |
| LUKIJA-TARKASTAJA (P-261207-62; omistajan viesti 7.12. 20.29; vain lukee Tarkastajalle) | local_e78d2237-97f1-448e-b76b-dbbd958597c4 | /Users/Shared/Claude/Matkakirja-fable (ei työpuuta) | Sonnet 5.6, medium | Tarkastajan laaja luku ja kuva-arkit; aloitus /Users/Shared/Claude/Matkakirja-fable/scratchpad/keskustelukanava/lukija-tarkastaja/aloitus.md |
| LUKIJA-SUUNNITTELU (P-261207-62; omistajan viesti 7.12. 20.29; vain lukee SUUNNITTELULLE) | local_1f69becb-d8a3-414a-b951-1fa5e6a310cc | /Users/Shared/Claude/Matkakirja-fable (ei työpuuta) | Sonnet 5.6, medium | SUUNNITTELUN laaja luku ja kuva-arkit; aloitus /Users/Shared/Claude/Matkakirja-fable/scratchpad/keskustelukanava/lukija-suunnittelu/aloitus.md |
| Julkaisija | local_231c52f0-95d1-4365-80d7-77e2fef919a7 | /Users/Shared/Claude/Matkakirja-julkaisija | Opus, medium (high vain CI-vian ajaksi, omistaja 14.10. 22.4x) | merget, web-julkaisu, TF-vienti, Codex-haku |
| Natiiviseppä | local_a388dfd7-76c2-4fbe-8b33-4b0deac8c9d4 | /Users/Shared/Claude/Matkakirja-3d-selvittaja | Opus, xhigh (25.12. loppuun, P-261224-34; sitten medium) | natiivijunat, käännökset, muistiajot, Unity |
| Natiivi-UI | local_c34e1b19-3a0c-402c-acef-83838e3d9c2e | /Users/Shared/Claude/Matkakirja-natiivi-ui | Opus, xhigh (25.12. loppuun, P-261224-34; sitten high) | natiivin käyttöliittymä pohjilla |
| Pelikoodari | local_d373fbb1-66cc-4ad4-9460-633761f6e31a | /Users/Shared/Claude/Matkakirja-pelikoodari | Opus, xhigh (25.12. loppuun, P-261224-34; sitten high) | pelilogiikka, ISS, kytkennät |
| Linssiseppä | – (levossa: ei sessiota tällä tilillä; PT luo tarvittaessa) | /Users/Shared/Claude/Matkakirja-linssiseppa | Opus, high | museot ja opas |
| Valoseppä (ent. Linssiseppä 2) | local_11dbf8f7-9182-4eea-bbf6-b751c5beaf5c | /Users/Shared/Claude/Matkakirja-linssiseppa-2 | Opus, xhigh (25.12. loppuun, P-261224-34; sitten high) | valo, ilmakehä, materiaalit, avaruuskohtaukset |
| Karttaseppä | local_0f644684-c080-48f5-9fdb-23be3b78f117 | /Users/Shared/Claude/Matkakirja-karttaseppa | Opus, xhigh (25.12. loppuun, P-261224-34; sitten high) | kartat, maasto, pallokierrosten kaupungit |
| KS-2 (Karttasepän rinnakkaistekijä; omistaja avasi 18.12. ~20.0x, KK; P-261218-8) | local_fb9255ac-4935-4b1d-9bf2-861226d7e49b (käynnissä 24.12. 13.1x, P-261224-34) | /Users/Shared/Claude/Matkakirja-fable (use_worktree false) | Opus, high | kattokysely koko kaupunkiin (TK/20261218-talojen-kattokysely-koko-kaupunkiin-maailmaan-ks); luovutus ks2-20261218-1950.md |
| KS3 (Karttasepän rinnakkaistekijä; omistaja avasi 21.12. "avaa KS3 ja NS2"; PT) | – (ei sessiota vielä: avataan, P-261224-34; työt PT:n apulaisella) | /Users/Shared/Claude/Matkakirja-fable (use_worktree false; oma Swift-työpuu _tyopuut/ks3-*) | Opus, high | Rantamuurin kaukotason kansi, Tunnelien suut, Rinnelammet |
| NS2 (Natiivisepän rinnakkaistekijä; omistaja avasi 21.12. "avaa KS3 ja NS2"; PT) | – (ei sessiota vielä: avataan, P-261224-34; työt PT:n apulaisella) | /Users/Shared/Claude/Matkakirja-fable (use_worktree false; oma Swift-työpuu _tyopuut/ns2-*) | Opus, high | Kehätien kansien hypyt, Ylempi rantakatu |
| Lavastaja (ent. Linnanrakentaja) | local_785edb1a-ecea-4453-b0d5-5048fc637fb9 | /Users/Shared/Claude/Matkakirja-linnanrakentaja | Opus, xhigh (25.12. loppuun, P-261224-34; sitten high) | Codexin mallien kokoaminen kohtauksiksi (Louvre, linnan huoneet), museon kehysten pinnat |
| Projektiseppä (ent. Siirtoseppä) | – (levossa: ei sessiota tällä tilillä; PT luo tarvittaessa) | /Users/Shared/Claude/Matkakirja-siirtoseppa | Opus, high | yksi projekti alusta loppuun: nyt Olavinlinna (logiikka, botti, Tripo-pilotin kokoaminen) |
| Työkaluseppä | – (levossa: ei sessiota tällä tilillä; PT luo tarvittaessa) | /Users/Shared/Claude/Matkakirja-tyokaluseppa | Opus, high | tuotantoputken tarkistukset: Codex-tuontitarkistus, kameratesti, nykäysvahti, botin putki |
| Sisältökirjuri | local_38896b88-8b73-48f1-8f32-713e0582f8b7 | /Users/Shared/Claude/Matkakirja-sisaltokirjuri | Sonnet 5.6, high | tekstit, esittelyt, kerronta |
| Äänittäjä | local_aa7b9c09-5023-4878-9b5b-56c7eb90d17e | /Users/Shared/Claude/Matkakirja-aanittaja | Sonnet 5.6, high | musiikki ja äänet (auto-tila) |
| Laitetestaaja | – (levossa: ei sessiota tällä tilillä; PT luo tarvittaessa) | /Users/Shared/Claude/Matkakirja-laitetestaaja | Sonnet 5.6, high | laitetestit |
| TARKASTAJA (omistaja 20.11. 20.52, P-261120-23) | local_4b5e2512-ad5f-40c3-bcfe-7b2c1153ee05 (omistaja loi 20.11. 22.1x, KK; vanha b64d4189 arkistoitu; aloitusviesti /Users/Shared/Claude/luovutukset/tarkastaja-aloitus.md) | /Users/Shared/Claude/Matkakirja-fable (vain luku) | Opus, high | roolien palautusten tarkistus KK:lle (kelpaa / korjattava) |
| Postivahti | local_5eb6bcaa-c823-4d3f-86ba-695c62403c39 | /Users/Shared/Claude/Matkakirja-posti | Sonnet 5.6, medium | mittarit, hälytykset, roolien nollaukset |
| KIRJURI | – (levossa: ei sessiota tällä tilillä me-tili; vanha local_0b61fbd6 toisella tilillä; PT luo tarvittaessa) | /Users/Shared/Claude/Matkakirja-kirjuri | Sonnet 5.6, medium | LEVOSSA 25.11. 02.53 (uusi kulku, P-261125-3): ei uusia viestejä; KK:lle zsh /Users/Shared/Claude/julkaisija-tyokalut/kk-rivi.zsh. Aiemmin: KK:n posti: roolien, JU:n, Tarkastajan, PT:n ja Postivahdin viestit KK:lle kulkevat Kirjurin kautta (KK:N PÄÄTÖS 21.11. 22.15/22.18, P-261121-40); Kirjurin ollessa jumissa > 5 min suoraan KK:lle |
| Korttelirakentaja (KR, kokeilu P-261124-2) | – (levossa: ei sessiota tällä tilillä me-tili; vanha local_2f0c1b0f toisella tilillä; PT luo tarvittaessa) | /Users/Shared/Claude/Matkakirja-korttelirakentaja | Opus, high | Saint-Germainin katuosuus (natiivihaara korttelirakentaja/saint-germain) |
| Nähtävyysrakentaja (NR, kokeilu P-261124-2) | local_238a54fe-bf9f-4467-8fe4-86c0fcde7391 (omistaja loi 4.12. 14.3x; vanha local_238a54fe katosi tilinvaihdossa 3.12.) | /Users/Shared/Claude/Matkakirja-nahtavyysrakentaja | Opus, high (KK 1.12. 21.25) | Carrouselin riemukaari (natiivihaara nahtavyysrakentaja/carrousel) |
| Asemataulu | – (jäädytetty 9.11.; ikkuna local_2a6521f6 annettu Näyttämösepälle 13.11. 02.34; uusi luodaan, jos omistaja avaa taulun) | /Users/Shared/Claude/Matkakirja-asemataulu | – | Asemataulun vienti |
| SUUNNITTELU (omistaja 16.11. 14.04, KK 14.05; entinen Näyttämöseppä) | local_2a6521f6-bd95-43f3-b308-bcd46c942dd1 (reivinen-tili; tyhjennetään ennen jokaista työtä) | /Users/Shared/Claude/Matkakirja-fable | Fable 5.2, xhigh | uuden asian suunnittelu: työ VAIN KK:lta; poikkeus: CHAT vie SUUNNITTELUN kirjoittamien pelitekstien palautteen suoraan (viesti + luovutukset/tekstipalaute-suunnittelulle.md; P-261223-61), hyväksynnät yhä KK:lle; tulos suunnitelmatiedosto scratchpad/keskustelukanava/suunnitelmat/ ja pysähtyy; ei toteutusta eikä ajoja; koodin luku Opus-apulaisilla; raportoi vain KK:lle |

Asemataulu (tämän tilin taulu): https://claude.ai/artifact/R6VQFTUNq629zSzah719Uy (reivinen-tili; jäädytetty 9.11.)

Vastuualueet tarkemmin: docs/vastuukartta.md (repossa).

## Tilien lyhyet nimet (P-261224-25: varastoon kirjoitetaan vain lyhyt nimi, osoite vain tässä tiedostossa)

| Lyhyt nimi | Osoite | Org |
|---|---|---|
| päätili | päätili | f04011ee |
| vvi-tili | vvi-tili | b408744a |
| reivinen-tili | reivinen-tili | ddaee6a2 |
| me-tili | me-tili | 3b47af34 |
| klik-tili | klik-tili | 70b052cc |
