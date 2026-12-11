using UnityEngine;
using UnityEngine.Experimental.Rendering;
using Matkakirja;
using System;
public static class NdKoe {
struct Kaappauskamera : JaadytysPaatos.IOtosmuutos
        {
            public Camera kamera;
            public int otos, leveys, korkeus, variW, variH;
            public float lodKerroin;
            public bool laaja;
            public GraphicsFormat muoto;
            public JaadytysPaatos.Rajat rajat;
            Matrix4x4 projektio, vakaa;
            RenderTexture vanhaKohde, valiaikainen;
            float lodEnnen;
            bool linssiVaihdettu, lodVaihdettu, fyysinen;

            public void Aseta()
            {
                if (otos > 0 && lodKerroin > 1)
                {
                    lodEnnen = QualitySettings.lodBias;
                    lodVaihdettu = true;
                    QualitySettings.lodBias = lodEnnen * lodKerroin;
                }
                if (!laaja && otos == 0) return;
                vanhaKohde = kamera.targetTexture;
                fyysinen = kamera.usePhysicalProperties;
                projektio = kamera.projectionMatrix;
                vakaa = kamera.nonJitteredProjectionMatrix;
                linssiVaihdettu = true;
                if (laaja)
                {
                    valiaikainen = RenderTexture.GetTemporary(new RenderTextureDescriptor(leveys,korkeus,muoto,0));
                    kamera.targetTexture = valiaikainen;
                }
                float n = kamera.nearClipPlane;
                var p = Matrix4x4.Frustum((float)rajat.Vasen*n,(float)rajat.Oikea*n,
                    (float)rajat.Ala*n,(float)rajat.Yla*n,n,kamera.farClipPlane);
                kamera.nonJitteredProjectionMatrix = p;
                var siirto = JaadytysPaatos.Kuvapistesiirto(otos);
                p.m02 += 2 * siirto.X / variW;
                p.m12 += 2 * siirto.Y / variH;
                kamera.projectionMatrix = p;
            }

            public void Palauta()
            {
                try
                {
                    if (linssiVaihdettu && kamera != null)
                    {
                        kamera.targetTexture = vanhaKohde;
                        kamera.ResetProjectionMatrix();
                        // Reset palauttaa myös fyysisen kameran oman linssin ja kuvasuhteen.
                        // Säilytä erikseen ohjaajan tai TAA:n antama mukautettu matriisi.
                        if (fyysinen) kamera.usePhysicalProperties = true;
                        if (!kamera.projectionMatrix.Equals(projektio)) kamera.projectionMatrix = projektio;
                        kamera.nonJitteredProjectionMatrix = vakaa;
                    }
                }
                finally
                {
                    if (lodVaihdettu) QualitySettings.lodBias = lodEnnen;
                    if (valiaikainen != null) RenderTexture.ReleaseTemporary(valiaikainen);
                }
            }
        }
 static void Tarkista(bool e,string miksi) { if (!e) throw new Exception(miksi); }
 public static void Aja() {
    float bias=QualitySettings.lodBias;
    var c=new GameObject("Test eye").AddComponent<Camera>();
    var original=new RenderTexture(128,96,16);
    try {
      c.targetTexture=original;
      c.fieldOfView=61;
      c.aspect=1.35f;
      for(int k=0;k<3;k++){
        c.ResetProjectionMatrix();
        c.usePhysicalProperties=k==2;
        if(k==1){ var custom=c.projectionMatrix; custom.m02+=.17f; c.projectionMatrix=custom; }
        var p=c.projectionMatrix;
        var stable=p; stable.m12+=.07f; c.nonJitteredProjectionMatrix=stable;
        var loan=new JaadytysPaatos.Piirtolaina<Kaappauskamera>();
        var otos=new Kaappauskamera {kamera=c,otos=2,leveys=320,korkeus=240,variW=320,variH=240,laaja=true,
            muoto=GraphicsFormat.R8G8B8A8_UNorm,rajat=new JaadytysPaatos.Rajat(-.6,.7,-.4,.4),lodKerroin=1.2f};
        for(int i=0;i<8;i++){
            // Pyydetty mutta ohitettu render ei koske Unityn tilaan.
            loan.Palauta(); Tarkista(c.targetTexture==original && c.projectionMatrix==p,"ohitettu kuva");
            Tarkista(loan.Aloita(otos),"aloita"); var tmp=c.targetTexture;
            Tarkista(tmp!=original && tmp.width==320 && tmp.height==240,"väliaikainen renderöintikohde");
            Tarkista(c.projectionMatrix!=p && c.nonJitteredProjectionMatrix!=stable,"frustum ja jitter");
            Tarkista(!loan.Aloita(otos) && c.targetTexture==tmp && Mathf.Approximately(QualitySettings.lodBias,1.2f*bias),"kahdentunut alku");
            loan.Palauta(); loan.Palauta();
            Tarkista(c.targetTexture==original && c.projectionMatrix==p && c.nonJitteredProjectionMatrix==stable,"kameran palautus: "+k);
            Tarkista(Mathf.Approximately(QualitySettings.lodBias,bias),"LOD:n palautus");
        }
        if(k==2) Tarkista(c.usePhysicalProperties,"fyysisen kameran tila");
        if(k==0){ c.fieldOfView+=3; Tarkista(c.projectionMatrix!=p,"automaattinen projektio säilyy"); }
      }
      Debug.Log("ND2906 CAMERA PASS: 3 projection modes x 8 cycles: skipped, duplicate begin, RT, stable and jittered matrices, global LOD, duplicate restore.");
    } finally {QualitySettings.lodBias=bias;c.targetTexture=null; UnityEngine.Object.DestroyImmediate(original);UnityEngine.Object.DestroyImmediate(c.gameObject);}
 }
}
