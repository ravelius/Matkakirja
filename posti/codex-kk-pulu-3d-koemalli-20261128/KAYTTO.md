# Pulun liikkeet

Pelin kohtaukseen tuodaan pulu/livia.glb mittakaavassa 1. Käytä omaa yleisluurankoa (Unity Generic). Siipien olka, kyynär ja ranne vastaavat luiden Arm, ForeArm ja Hand ketjua kummallakin puolella. Kaulan tyvessä joustavat Spine1 ja Spine2, niiden jatkona ovat Neck ja Head. Nokan luut ovat beak_upper ja beak_lower. Pyrstön viuhka, peitinhöyhenet, silmäluomet ja jalat liikkuvat saman luurangon mukana.

| Toiminto | Leike | Kesto | Toisto |
|---|---|---:|---|
| Lepo, pään nyökkäys, katse ja räpäytys | idle | 3,20 s | Silmukka |
| Ponnistus, siipien avaus ja ensimmäinen isku | takeoff | 1,00 s | Kerran |
| Siiveniskut, ranteen palautus ja pyrstön jousto | flap | 0,30 s | Silmukka |
| Liito | glide | 2,00 s | Silmukka |
| Jarrutus, jalat eteen, jousto ja siivet kylkiin | land | 1,30 s | Kerran |
| Puhuva nokka ja pään kallistus | speak | 2,50 s | Silmukka tai kerran |

Kohtaus määrää matkareitin pelaajan olkapään läheltä pöydälle. Leikkeet sisältävät ponnistuksen ja laskeutumisen pystysuuntaisen jouston. Pidä laskeutumispiste pöytälevyn yläpinnassa ja liikuta koko tuodun GLB-kohtauksen yhteistä yläobjektia. Lentoonlähtö päättyy siiveniskusilmukan ensimmäiseen asentoon. Siiveniskuista liitoon sopii lyhyt ristihäivytys. Liidon perusasento ja laskeutumisen alku kohtaavat. Laskeutumisen päätyttyä vaihda lepoon.

Katselimen ”Lento pöydälle” aloittaa pelaajan vierestä valmiiksi ilmassa. Se näyttää lähestymisen, jarrutuksen ja puhe-eleen. Lentoonlähdön voi katsoa erikseen. Katselin sisältää saman GLB:n ja toimii paikallisena tiedostona ilman verkkoyhteyttä.

Puheleike on liike-esimerkki. Oikean repliikin synkronointiin peliohjain voi painottaa nokkaluita puheen äänenvoimakkuuden tai ajoitusdatan mukaan ja jättää pään liikkeen eleleikkeelle. Koemallissa ei ole repliikkiääntä. Todellinen iPhone/iPad-suorituskyky, Unity-kohtauksen valo ja omistajan ulkoasuhyväksyntä kuuluvat vastaanottoon.
