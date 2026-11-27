window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION 3: ALMANCA-TÜRKÇE ET3 SÖZLÜK (165+ TERİM) & FLASHCARDLAR
============================================================================ */
window.SECTIONS['sec-et3-glossary'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">📖 165+ Almanca ↔ Türkçe ET3 Terimi (V01–V12)</span>
    <span class="hero-tag">🃏 3D Çevirmeli Flashcard (Bildim / Tekrar Et)</span>
    <span class="hero-tag">🔍 9 Konu Kategorisi &amp; Canlı Arama</span>
  </div>
  <h1>Almanca–Türkçe ET3 Sözlük &amp; İnteraktif Ezber Kartları</h1>
  <p>Almanca mühendislik sorusunu anladığın an yarısını zaten çözmüş sayılırsın! RWTH IENT sunumlarında (<span class="de-term" data-tr="1–12. Ders Sunumları">V01–V12</span>) geçen tüm teknik terimlerin — Hilbert, STFT, PN-Bode, Örnekleme/Aliasing, zaman ayrık LSI/FIR/IIR, DTFT, DFT ve FFT kavramları dahil — Türkçe karşılığı burada.</p>
</div>

<div class="intuition-box">
  <strong>🧠 Çalışma İpucu:</strong> Özellikle <span class="de-term" data-tr="Zamanla Değişmezlik">Zeitinvarianz</span>, <span class="de-term" data-tr="Yakınsama Bölgesi">Konvergenzbereich</span>, <span class="de-term" data-tr="Analitik Sinyal">Analytisches Signal</span>, <span class="de-term" data-tr="Örnekleme Hızı / Nyquist">Abtastrate</span>, <span class="de-term" data-tr="Spektral Örtüşme">Aliasing</span>, <span class="de-term" data-tr="Öteleme Değişmezliği">Verschiebungsinvarianz</span>, <span class="de-term" data-tr="Özyinelemeli IIR">Rekursiv (IIR)</span> ve <span class="de-term" data-tr="Çok Fazlı Ayrışım">Polyphasen-Zerlegung</span> kelimeleri sınav sorularının tam göbeğinde geçer!
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🃏 İnteraktif 3D Flashcard Eğitmeni</div>
      <div style="font-size:13px;color:var(--text-muted)">Karta tıkla (veya Space tuşuna bas), 3D olarak çevir! Bildiklerini işaretle, zorlandıklarını tekrar et.</div>
    </div>
    <span class="slide-badge">3D FLASHCARD</span>
  </div>
  <div id="flashcard-mount"></div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📚 Eksiksiz ET3 Terimler &amp; Kısaltmalar Sözlüğü (165+ Terim)</div>
      <div style="font-size:13px;color:var(--text-muted)">Kategori sekmeleriyle veya kelime yazarak anında filtrele (V01–V12 Tam Kapsam)</div>
    </div>
    <span class="slide-badge">V01–V12 SÖZLÜK</span>
  </div>
  <div id="glossary-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-et3-glossary" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 4: 24 ZIT KAVRAM & KARAR MATRİSİ (V01–V12)
============================================================================ */
window.SECTIONS['sec-et3-compare'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">⚖️ 24 Kritik Karşılaştırma Matrisi</span>
    <span class="hero-tag">🧠 Zıtlarıyla Öğren, Asla Karıştırma</span>
    <span class="hero-tag">📐 V01–V12 (Kap. 1–4) Tam Kapsam</span>
  </div>
  <h1>Zıt Kavramlar &amp; 24 ET3 Karar Matrisi</h1>
  <p>ET3'te hata yapılmasının %80 sebebi birbirine benzeyen iki kavramı karıştırmaktır (örneğin \(s(1-t)\) vs \(s(t-t_0)\), Allpass vs Tiefpass, <span class="de-term" data-tr="Aşırı Örnekleme">Überabtastung</span> vs <span class="de-term" data-tr="Eksik Örnekleme">Unterabtastung</span>, <code>FIR</code> vs <code>IIR</code>, <code>FT</code> vs <code>FS</code> vs <code>DTFT</code> vs <code>DFT</code>). Aşağıdaki <strong>24 matris</strong> tüm karar sınırlarını tek bakışta netleştirir.</p>
</div>

<!-- MATRİS 1 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">1. Zaman Dönüşümleri: \(s(t-t_0)\) vs \(s(t+t_0)\) vs \(s(-t)\) vs \(s(1-t)\)</div>
    <span class="slide-badge">V01 F.19–21</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>İfade</th>
          <th>Almanca Terim &amp; Türkçe Anlam</th>
          <th>\(\tau = a t + b\) Yerine Koyma</th>
          <th>Görsel Etkisi (Örnek \(s_2(t)\) için)</th>
          <th>Sınav Tuzağı</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>\(s(t - t_0)\)</strong> (\(t_0 > 0\))</td>
          <td><span class="de-term" data-tr="Sağa zaman ötelemesi (gecikme)">Zeitverschiebung nach rechts</span></td>
          <td>\(\tau = t - t_0 \Rightarrow t = \tau + t_0\)</td>
          <td>Şekil değişmeden <strong>\(t_0\) kadar SAĞA</strong> (gecikme)</td>
          <td>Eksi işareti sola değil <strong>sağa</strong> kaydırır!</td>
        </tr>
        <tr>
          <td><strong>\(s(t + t_0)\)</strong> (\(t_0 > 0\))</td>
          <td><span class="de-term" data-tr="Sola zaman ötelemesi (öne alma)">Zeitverschiebung nach links</span></td>
          <td>\(\tau = t + t_0 \Rightarrow t = \tau - t_0\)</td>
          <td>Şekil değişmeden <strong>\(t_0\) kadar SOLA</strong> (erken)</td>
          <td>\(s_2(t+1)\): \([0,2] \to [-1,1]\), eğik taraf sağda kalır.</td>
        </tr>
        <tr>
          <td><strong>\(s(-t)\)</strong></td>
          <td><span class="de-term" data-tr="Zaman ekseni etrafında yansıtma">Zeitspiegelung</span></td>
          <td>\(\tau = -t \Rightarrow t = -\tau\)</td>
          <td>\(t=0\) eksenine göre <strong>ayna yansıması</strong></td>
          <td>Eğik rampa \(t>0\)'dan \(t<0\)'a geçer.</td>
        </tr>
        <tr>
          <td><strong>\(s(1 - t) = s(-t+1)\)</strong></td>
          <td><span class="de-term" data-tr="Yansıtma + Öteleme bileşimi">Spiegelung mit Verschiebung</span></td>
          <td>\(\tau = 1 - t \Rightarrow t = 1 - \tau\)</td>
          <td>\([0,1] \to [0,1]\) düz; \([1,2] \to [-1,0]\) <strong>rampası sola ve yukarı</strong>!</td>
          <td>Önce yansıtıp sonra \(+1\) sola kaydırmak YANLIŞ! Daima \(\tau=1-t\) çöz!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 2 & 3 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">2. <span class="de-term" data-tr="Doğrusallık">Linearität</span> vs Nicht-linear &amp; 3. <span class="de-term" data-tr="Zamanla Değişmezlik">Zeitinvarianz</span> vs Zeitvariant</div>
    <span class="slide-badge">V01 F.35–37</span>
  </div>
  <h3>2. Linear vs Nicht-linear (Tüm V01 F.37 Örnekleriyle)</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kriter / Sistem</th>
          <th><span class="de-term" data-tr="Lineer (Doğrusal) Sistem">Linear</span></th>
          <th><span class="de-term" data-tr="Lineer Olmayan Sistem">Nicht-linear</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Matematiksel Tanım (1.29)</strong></td>
          <td>\(\operatorname{Tr}\{\sum_i a_i s_i(t)\} = \sum_i a_i \operatorname{Tr}\{s_i(t)\} = \sum_i a_i g_i(t)\)</td>
          <td>Toplamsallık (<span class="de-term" data-tr="Süperpozisyon">Superposition</span>) veya ölçekleme (<span class="de-term" data-tr="Homojenlik">Homogenität</span>) bozulur!</td>
        </tr>
        <tr>
          <td><strong>Sıfır Giriş Testi</strong></td>
          <td>\(s(t) = 0 \implies g(t) = 0\) <strong>ZORUNLUDUR!</strong></td>
          <td>\(s(t)=0\) iken \(g(t) \neq 0\) çıkarsa ANINDA nicht-linear'dir!</td>
        </tr>
        <tr>
          <td><strong>V01 F.37 Sınav Örnekleri</strong></td>
          <td>\(3s(t)\), \(\frac{ds}{dt}\), \(\int_{-\infty}^t s(\tau)d\tau\), RC-Tiefpass, hatta \(s(2t)\), \(t\cdot s(t)\)</td>
          <td>\(s^2(t)\), \(\log s(t)\), \(|s(t)|\), <strong>\(s(t)+5\)</strong>, \(\max\{s(t),15\}\), \(\min\{s(t),s(t-1)\}\)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3>3. Zeitinvariant vs Zeitvariant (Tüm V01 F.37 Örnekleriyle)</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kriter / Sistem</th>
          <th><span class="de-term" data-tr="Zamanla Değişmeyen">Zeitinvariant (TI)</span></th>
          <th><span class="de-term" data-tr="Zamanla Değişen">Zeitvariant (TV)</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Matematiksel Tanım (1.30)</strong></td>
          <td>Girişi ötele = çıkışı ötele: \(\operatorname{Tr}\{s(t-t_0)\} = g(t-t_0)\)</td>
          <td>\(\operatorname{Tr}\{s(t-t_0)\} \neq g(t-t_0)\) (zaman çarpanı veya eksen sıkıştırma var)</td>
        </tr>
        <tr>
          <td><strong>Hızlı Göz Testi</strong></td>
          <td>\(s\)'nin dışında çıplak \(t\) YOKTUR; \(s(\dots)\)'nin içinde sadece \(t - \text{sabit}\) vardır!</td>
          <td>Çıplak \(t\) çarpanı (\(t\cdot s(t)\), \(\cos(2\pi Ft)\)) veya \(t\) katsayısı \(\neq 1\) (\(2t, -t\)) vardır!</td>
        </tr>
        <tr>
          <td><strong>V01 F.37 Sınav Örnekleri</strong></td>
          <td>\(s^2(t)\), \(|s(t)|\), \(s(t)+5\), \(\min\{s(t),s(t-1)\}\), RC devresi (sabit \(R, C\))</td>
          <td><strong>\(s(2t)\)</strong>, <strong>\(s(-t)\)</strong>, <strong>\(t\cdot s(t)\)</strong>, <strong>\(s(t)\cos(2\pi Ft)\)</strong> (hepsi lineer ama TV!)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 4 & 5 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">4. \(h(t)\) vs \(h_\varepsilon(t)\) &amp; 5. Integrator vs Differentiator vs Totzeitglied</div>
    <span class="slide-badge">V02–V03</span>
  </div>
  <h3>4. <span class="de-term" data-tr="Dürtü (İmpuls) Yanıtı">Impulsantwort</span> \(h(t)\) vs <span class="de-term" data-tr="Basamak Yanıtı">Sprungantwort</span> \(h_\varepsilon(t)\)</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>\(h(t)\) — Impulsantwort</th>
          <th>\(h_\varepsilon(t)\) — Sprungantwort</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Giriş Sinyali</strong></td>
          <td>Dirac darbesi \(s(t) = \delta(t)\)</td>
          <td>Birim basamak \(s(t) = \varepsilon(t)\) (anahtar kapatma / Schaltvorgang)</td>
        </tr>
        <tr>
          <td><strong>Aralarındaki İlişki (V03 F.11)</strong></td>
          <td>\(h(t) = \dfrac{d}{dt}h_\varepsilon(t)\) (çarpım türevi + Siebeigenschaft!)</td>
          <td>\(h_\varepsilon(t) = \varepsilon(t)*h(t) = \displaystyle\int_{-\infty}^t h(\tau)\,d\tau\)</td>
        </tr>
        <tr>
          <td><strong>RC-Tiefpass Örneği</strong></td>
          <td>\(h(t) = \dfrac{1}{RC}e^{-t/(RC)}\varepsilon(t)\)</td>
          <td>\(h_\varepsilon(t) = \left(1 - e^{-t/(RC)}\right)\varepsilon(t)\)</td>
        </tr>
        <tr>
          <td><strong>Laplace Karşılığı</strong></td>
          <td>\(H(p)\) (doğrudan sistem transfer fonksiyonu)</td>
          <td>\(H_\varepsilon(p) = \dfrac{1}{p}H(p)\)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3>5. Temel LTI Blokları: Integrator vs Differentiator vs Totzeitglied</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th><span class="de-term" data-tr="İntegral Alıcı">Integrator</span></th>
          <th><span class="de-term" data-tr="Türev Alıcı">Differentiator</span></th>
          <th><span class="de-term" data-tr="İdeal Gecikme / Ölü Zaman Elemanı">Totzeitglied / Laufzeitglied</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Dürtü Yanıtı \(h(t)\)</strong></td>
          <td>\(\varepsilon(t)\)</td>
          <td>\(\delta'(t)\) (çift darbe / <span class="de-term" data-tr="Çift Dürtü">Doppelimpuls</span>)</td>
          <td>\(\delta(t - t_0)\) (\(t_0 \ge 0\))</td>
        </tr>
        <tr>
          <td><strong>Çıkış \(g(t)\)</strong></td>
          <td>\(\displaystyle\int_{-\infty}^t s(\tau)\,d\tau\)</td>
          <td>\(s'(t) = \dfrac{d}{dt}s(t)\)</td>
          <td>\(s(t - t_0)\) (bozulmasız gecikme)</td>
        </tr>
        <tr>
          <td><strong>Laplace \(H(p)\)</strong></td>
          <td>\(\dfrac{1}{p}\) (\(\operatorname{Re}\{p\} > 0\))</td>
          <td>\(p\) (tüm \(p\)-düzlemi, \(\infty\)'da kutup)</td>
          <td>\(e^{-pt_0}\)</td>
        </tr>
        <tr>
          <td><strong>Kausal / BIBO-Stabil?</strong></td>
          <td>Kausal ✓ / <strong>BIBO-Instabil ✗</strong> (\(\int_0^\infty 1\,d\tau = \infty\))</td>
          <td>Kausal ✓ / <strong>BIBO-Instabil ✗</strong> (\(\varepsilon(t)\to\delta(t)\))</td>
          <td>Kausal (\(t_0\ge 0\)) ✓ / <strong>BIBO-Stabil ✓</strong> (\(\int |\delta| = 1\))</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 6 & 7 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">6. Kausal vs Antikausal vs Zweiseitig &amp; 7. BIBO-Stabil vs Instabil</div>
    <span class="slide-badge">V03 F.16–18 • V04 F.5–17</span>
  </div>
  <h3>6. Zaman Desteğine Göre Sinyal / Sistem Tipleri</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th><span class="de-term" data-tr="Nedensel / Sağ Taraflı">Kausal (Rechtsseitig)</span></th>
          <th><span class="de-term" data-tr="Antinedensel / Sol Taraflı">Antikausal (Linksseitig)</span></th>
          <th><span class="de-term" data-tr="İki Taraflı">Zweiseitig</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Zaman Koşulu</strong></td>
          <td>\(h(t) = 0\) tüm \(t < 0\) için (\(\cdot\,\varepsilon(t)\))</td>
          <td>\(h(t) = 0\) tüm \(t > 0\) için (\(\cdot\,\varepsilon(-t)\))</td>
          <td>Hem \(t<0\) hem \(t>0\)'da sıfırdan farklı (ör. \(e^{-b|t|}\))</td>
        </tr>
        <tr>
          <td><strong>KB (ROC) Şekli</strong></td>
          <td><strong>Sağ yarı düzlem:</strong> \(\operatorname{Re}\{p\} > \sigma_{P,\max}\)</td>
          <td><strong>Sol yarı düzlem:</strong> \(\operatorname{Re}\{p\} < \sigma_{P,\min}\)</td>
          <td><strong>Dikey şerit:</strong> \(\sigma_{P,1} < \operatorname{Re}\{p\} < \sigma_{P,2}\)</td>
        </tr>
        <tr>
          <td><strong>Fiziksel Gerçeklenebilirlik</strong></td>
          <td>Evet (gelecekten veri gerekmez)</td>
          <td>Hayır (gerçek zamanda gelecekteki girişe tepki gerekir)</td>
          <td>Hayır (gerçek zaman değil, offline/görüntü filtreleme)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3>7. <span class="de-term" data-tr="Sınırlı Giriş Sınırlı Çıkış Kararlılığı">BIBO-Stabilität</span>: Stabil vs Instabil (Zaman + \(p\)-Düzlemi)</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Görünüm Alanı</th>
          <th>BIBO-Stabil (Kararlı)</th>
          <th>BIBO-Instabil (Kararsız)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Zaman Alanı (1.62)</strong></td>
          <td>\(\displaystyle\int_{-\infty}^{\infty} |h(\tau)|\,d\tau < \infty\) (mutlak integrallenebilir!)</td>
          <td>\(\displaystyle\int_{-\infty}^{\infty} |h(\tau)|\,d\tau = \infty\) veya \(\delta'(t)\) içerir</td>
        </tr>
        <tr>
          <td><strong>Laplace \(p\)-Düzlemi (V04 F.17, V05 F.34)</strong></td>
          <td><strong>KB sanal ekseni (\(\sigma = 0\)) İÇERİR!</strong><br>(Kausal ise tüm kutuplar \(\operatorname{Re}\{p_{P,r}\} < 0\))</td>
          <td>KB sanal ekseni <strong>İÇERMEZ</strong> veya kutup tam \(\sigma = 0\) üzerindedir!</td>
        </tr>
        <tr>
          <td><strong>Klasik Örnekler</strong></td>
          <td>RC-Tiefpass (\(\int = 1\)), Sönümlü RLC (\(R>0\)), Kurzzeit-Integrator</td>
          <td>Integrator (\(\frac{1}{p}\)), Differentiator (\(p\)), Kayıpsız Oszillator (\(R=0\)), \(e^{2t}\varepsilon(t)\)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 8 & 9 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">8. \(\mathcal{L}_1\) vs \(\mathcal{L}_2\) &amp; 9. Fourier \(H(F)\) vs Laplace \(H(p)\)</div>
    <span class="slide-badge">V03 F.19–22 • V04 F.2–4</span>
  </div>
  <div class="grid-2">
    <div class="table-wrap" style="margin:0">
      <table class="compare-table">
        <thead>
          <tr><th>Özellik</th><th>\(\mathcal{L}_1\) (Einseitig / Tek Taraflı)</th><th>\(\mathcal{L}_2\) (Zweiseitig / İki Taraflı)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>İntegral Sınırı</strong></td><td>\(\displaystyle\int_0^\infty s(t)e^{-pt}dt\)</td><td>\(\displaystyle\int_{-\infty}^\infty s(t)e^{-pt}dt\)</td></tr>
          <tr><td><strong>Hangi Sinyaller?</strong></td><td>Sadece <strong>kausal</strong> (\(t\ge 0\)) sinyaller</td><td>Kausal, antikausal ve <strong>iki taraflı</strong> tüm sinyaller</td></tr>
          <tr><td><strong>KB Gereksinimi</strong></td><td>Otomatik sağ yarı düzlem (KB belirtilmeden de tek!)</td><td><strong>KB şarttır!</strong> KB yoksa ters dönüşüm tekil değildir!</td></tr>
        </tbody>
      </table>
    </div>
    <div class="table-wrap" style="margin:0">
      <table class="compare-table">
        <thead>
          <tr><th>Özellik</th><th>Fourier \(H(f)\) / \(H(F)\)</th><th>Laplace \(H(p)\)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Özfonksiyon</strong></td><td>\(e^{j2\pi ft}\) (\(\sigma = 0\), periyodik)</td><td>\(e^{pt} = e^{\sigma t}e^{j2\pi ft}\) (büyüyen/sönümlenen)</td></tr>
          <tr><td><strong>Bağlantı</strong></td><td>\(H(f) = \left.H(p)\right|_{p=j2\pi f}\) <strong>yalnızca</strong> \(\sigma=0 \in \text{KB}\) ise!</td><td>Hem kararlı hem kararsız/artan sinyalleri çözer</td></tr>
          <tr><td><strong>Analiz Gücü</strong></td><td>Kararlı hal frekans yanıtı (\(|H(f)|, \varphi(f)\))</td><td>Geçici rejim + DGL + kutup/sıfır geometrisi</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- MATRİS 10 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">10. Eindeutigkeit: \(S(p) = \frac{1}{(p+1)(p+2)} = \frac{1}{p+1} - \frac{1}{p+2}\) İçin 4 KB Durumu</div>
    <span class="slide-badge">V04 F.19–22</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Durum</th>
          <th>Kesişen KB (<span class="de-term" data-tr="Yakınsama Bölgesi">Konvergenzbereich</span>)</th>
          <th>Zaman Alanı Sinyali \(s(t)\)</th>
          <th>Sinyal Tipi</th>
          <th>\(\sigma=0 \in \text{KB}\)? (BIBO?)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. R/R</strong> (Sağ / Sağ)</td>
          <td>\(\sigma > -1 \;\cap\; \sigma > -2 \implies \mathbf{\sigma > -1}\)</td>
          <td>\((e^{-t} - e^{-2t})\,\varepsilon(t)\)</td>
          <td>Kausal (Rechtsseitig)</td>
          <td><strong>Evet ✓</strong> (\(-1 < 0\): Stabil!)</td>
        </tr>
        <tr>
          <td><strong>2. L/L</strong> (Sol / Sol)</td>
          <td>\(\sigma < -1 \;\cap\; \sigma < -2 \implies \mathbf{\sigma < -2}\)</td>
          <td>\((-e^{-t} + e^{-2t})\,\varepsilon(-t)\)</td>
          <td>Antikausal (Linksseitig)</td>
          <td><strong>Hayır ✗</strong> (Instabil)</td>
        </tr>
        <tr>
          <td><strong>3. L/R</strong> (Sol / Sağ)</td>
          <td>\(\sigma < -1 \;\cap\; \sigma > -2 \implies \mathbf{-2 < \sigma < -1}\)</td>
          <td>\(-e^{-t}\varepsilon(-t) - e^{-2t}\varepsilon(t)\)</td>
          <td>Zweiseitig (Şerit)</td>
          <td><strong>Hayır ✗</strong> (Instabil)</td>
        </tr>
        <tr>
          <td><strong>4. R/L</strong> (Sağ / Sol)</td>
          <td>\(\sigma > -1 \;\cap\; \sigma < -2 \implies \mathbf{\emptyset}\)</td>
          <td><strong>Signal existiert nicht!</strong> (Sinyal YOK!)</td>
          <td>Tanımsız / Geçersiz</td>
          <td>Yok!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 11 & 12 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">11. RLC 4 Sönüm Rejimi &amp; 12. <span class="de-term" data-tr="Kutup Noktaları">Polstellen</span> vs <span class="de-term" data-tr="Sıfır Noktaları">Nullstellen</span></div>
    <span class="slide-badge">V04 F.15–44 • V05 F.28–39</span>
  </div>
  <h3>11. RLC Seri Devresi: Fall I vs Fall II vs Fall III vs \(R = 0\)</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Rejim</th>
          <th>Parametre Koşulu (\(\xi = a/\omega_0\))</th>
          <th>Kutuplar \(p_{P,1/2}\)</th>
          <th>İmpuls Yanıtı \(h(t)\) (\(t \ge 0\))</th>
          <th>Fiziksel Davranış</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Fall I: Kriechfall</strong></td>
          <td>\(\xi > 1 \;\;(\frac{R^2}{4L^2} > \frac{1}{LC})\), \(b > 0\) reel</td>
          <td>2 farklı negatif reel kutup: \(-a \pm b\)</td>
          <td>\(\dfrac{e^{-at}}{bLC}\sinh(bt)\varepsilon(t)\)</td>
          <td>Aşım (<span class="de-term" data-tr="Aşım">Überschwingen</span>) yok, ağır/yavaş sürünerek oturur</td>
        </tr>
        <tr>
          <td><strong>Fall II: Grenzfall</strong></td>
          <td>\(\xi = 1 \;\;(\frac{R^2}{4L^2} = \frac{1}{LC})\), \(b = 0\)</td>
          <td>Çakışık çift kutup: \(p_{P,1/2} = -a\)</td>
          <td>\(\dfrac{1}{LC}\,t\,e^{-at}\varepsilon(t)\)</td>
          <td>Aşım olmadan <strong>en hızlı</strong> yerleşme!</td>
        </tr>
        <tr>
          <td><strong>Fall III: Schwingfall</strong></td>
          <td>\(0 < \xi < 1 \;\;(\frac{R^2}{4L^2} < \frac{1}{LC})\), \(b = j\beta\)</td>
          <td>Eşlenik kompleks: \(-a \pm j\beta\) (Polkreis \(\omega_0\))</td>
          <td>\(\dfrac{1}{\beta LC}e^{-at}\sin(\beta t)\varepsilon(t)\)</td>
          <td>Sönümlü salınım; \(u_2(t)\) \(B\)'nin üstüne taşar</td>
        </tr>
        <tr>
          <td><strong>Sonderfall \(R=0\)</strong></td>
          <td>\(\xi = 0 \;\;(a=0,\; \beta = \omega_0 = \frac{1}{\sqrt{LC}})\)</td>
          <td>Sanal eksende: \(\pm j\omega_0\)</td>
          <td>\(\dfrac{1}{\sqrt{LC}}\sin\!\left(\frac{t}{\sqrt{LC}}\right)\varepsilon(t)\)</td>
          <td>Kayıpsız osilatör (BIBO-instabil!)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3>12. Polstellen (\(p_{P,r}\)) vs Nullstellen (\(p_{N,q}\))</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th><span class="de-term" data-tr="Kutup Noktaları (Payda Kökleri)">Polstellen</span> \(p_{P,r}\) (Grafikte <strong>×</strong>)</th>
          <th><span class="de-term" data-tr="Sıfır Noktaları (Pay Kökleri)">Nullstellen</span> \(p_{N,q}\) (Grafikte <strong>○</strong>)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Cebirsel Tanım (2.15)</strong></td>
          <td>Payda \(= 0 \implies |H(p_{P,r})| \to \infty\)</td>
          <td>Pay \(= 0 \implies H(p_{N,q}) = 0\)</td>
        </tr>
        <tr>
          <td><strong>Sistem / Sinyalde Rolü</strong></td>
          <td>Özfonksiyon modlarını belirler: \(e^{p_{P,r}t} = e^{\sigma_{P,r}t}e^{j2\pi f_{P,r}t}\) (salınım &amp; sönüm hızı!)</td>
          <td>Sadece ağırlıkları (\(A_i\)) ve faz/zaman kaymalarını etkiler; \(e^{p_{N,q}t}\) sinyalini <strong>yutar/engeller!</strong></td>
        </tr>
        <tr>
          <td><strong>KB ile İlişkisi</strong></td>
          <td>Kutuplar <strong>ASLA KB içinde olamaz!</strong> KB sınırlarını belirler.</td>
          <td>KB içinde olabilirler; KB sınırlarını belirlemezler.</td>
        </tr>
        <tr>
          <td><strong>Sonsuzda (\(\infty\)) Durumu</strong></td>
          <td>Pay derecesi > Payda derecesi (\(Q>P\)): \(\infty\)'da kutup! (Differentiator, \(A_0\to\infty\))</td>
          <td>Payda derecesi > Pay derecesi (\(P>Q\)): \(\infty\)'da sıfır! (Alçak geçiren)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 13: DİREKT vs KASKADEN vs PARALLELFORM -->
<div class="card">
  <div class="card-header">
    <div class="card-title">13. Sistem Gerçekleme Formları: Direktform vs Kaskadenform vs Parallelform</div>
    <span class="slide-badge">V05 F.43–45 • V06 F.12–19</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th><span class="de-term" data-tr="Doğrudan Form">Direktform (Polynomform)</span></th>
          <th><span class="de-term" data-tr="Kaskat (Seri) Form">Kaskadenform (Produktform)</span></th>
          <th><span class="de-term" data-tr="Paralel Form">Parallelform (PBZ)</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Matematiksel Form (2.55)</strong></td>
          <td>\(\dfrac{a_2 p^2 + a_1 p + a_0}{p^2 + b_1 p + b_0}\)</td>
          <td>\(H_1(p)\cdot H_2(p) = \dfrac{1}{p+a}\cdot\dfrac{1}{p+b}\)</td>
          <td>\(\dfrac{1}{b-a}\left(\dfrac{1}{p+a}-\dfrac{1}{p+b}\right)\)</td>
        </tr>
        <tr>
          <td><strong>Blok Yapısı</strong></td>
          <td>Tek zincirde \(1/p\) integratörleri + çoklu geri besleme; pay katsayıları çıkışa toplanır!</td>
          <td>1. veya 2. dereceden basit alt blokların <strong>arka arkaya (seri)</strong> bağlanması</td>
          <td>1. dereceden basit alt blokların <strong>paralel</strong> bağlanıp çıkışta toplanması</td>
        </tr>
        <tr>
          <td><strong>Ne Zaman Tercih Edilir?</strong></td>
          <td>Doğrudan DGL verilmişse (\(Q\le P\) iken tüm türev alıcılar elenir!)</td>
          <td>Kutuplar &amp; sıfırlar biliniyorsa; yüksek mertebe Butterworth filtre tasarımında</td>
          <td>Basit kesirler (<span class="de-term" data-tr="Basit Kesirlere Ayırma">PBZ</span>) zaten yapılmışsa; ters Laplace en kolay buradan!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 14: OPAMP DEVRELERİ -->
<div class="card">
  <div class="card-header">
    <div class="card-title">14. OpAmp Devreleri: Invertierend vs Nicht-invertierend vs Integrator vs Differentiator</div>
    <span class="slide-badge">V06 F.22–29</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Devre Tipi</th>
          <th>Giriş / Geri Besleme Elemanları</th>
          <th>Transfer Fonksiyonu \(H(p) = U_2(p)/U_0(p)\)</th>
          <th>İmpuls Yanıtı \(h(t)\)</th>
          <th>Kritik Özellik</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong><span class="de-term" data-tr="Eviren Yükselteç">Invertierender Verstärker</span></strong></td>
          <td>Giriş: \(R_1\) (<code>-</code> uçta), Geri besleme: \(R_2\)</td>
          <td>\(-\dfrac{R_2}{R_1}\)</td>
          <td>\(-\dfrac{R_2}{R_1}\delta(t)\)</td>
          <td>Fazı \(180^\circ\) ters çevirir (\(-\)); kazanç \(< 1\) bile olabilir!</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Evirmeyen Yükselteç">Nicht-invertierender Verstärker</span></strong></td>
          <td>\(U_0\) doğrudan <code>+</code> uçta; \(R_1\) şaseye, \(R_2\) geri beslemede</td>
          <td>\(1 + \dfrac{R_2}{R_1}\)</td>
          <td>\(\left(1+\dfrac{R_2}{R_1}\right)\delta(t)\)</td>
          <td>Fazı korur (\(+\)); kazanç daima \(\ge 1\)!</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="OpAmp İntegral Alıcı">OpAmp-Integrator</span></strong></td>
          <td>Giriş: \(R\), Geri besleme: \(\vec{Z}_C = \frac{1}{pC}\)</td>
          <td>\(-\dfrac{\vec{Z}_C}{R} = -\dfrac{1}{pRC}\)</td>
          <td>\(-\dfrac{1}{RC}\varepsilon(t)\)</td>
          <td>Endüktans (\(L\)) kullanmadan integrasyon yapar; çıkış ters işaretlidir!</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="OpAmp Türev Alıcı">OpAmp-Differentiator</span></strong></td>
          <td>Giriş: \(\vec{Z}_C = \frac{1}{pC}\), Geri besleme: \(R\)</td>
          <td>\(-\dfrac{R}{\vec{Z}_C} = -pRC\)</td>
          <td>\(-RC\,\delta'(t)\)</td>
          <td>Yüksek frekans gürültüsünü büyütür; pratikte doyuma (<span class="de-term" data-tr="Doyum">Sättigung</span> \(\pm U_B\)) girebilir!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 15 & 16 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">15. Fourier Simetrileri (V07 F.34–42) &amp; 16. Fourier-Reihe vs Fourier-Transf. vs Laplace</div>
    <span class="slide-badge">V06–V08</span>
  </div>
  <h3>15. Zaman Sinyali Simetrisi ↔ Frekans Spektrumu \(S(f)\) Simetrisi</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Zaman Sinyali \(s(t)\)</th>
          <th>Frekans Spektrumu \(S(f) = \mathcal{F}\{s(t)\}\)</th>
          <th>Klasik Sınav Örneği</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Reel &amp; Çift</strong> (\(\operatorname{Im}s=0\), \(s(t)=s(-t)\))</td>
          <td><strong>Reel &amp; Çift</strong> (\(\operatorname{Im}S=0\), \(S(f)=S(-f)\))</td>
          <td>\(\operatorname{rect}(t) \fcorr \operatorname{si}(\pi f)\), \(\frac{1}{2}e^{-|t|} \fcorr \frac{1}{1+(2\pi f)^2}\)</td>
        </tr>
        <tr>
          <td><strong>Reel &amp; Tek</strong> (\(\operatorname{Im}s=0\), \(s(t)=-s(-t)\))</td>
          <td><strong>Tamamen Sanal &amp; Tek</strong> (\(\operatorname{Re}S=0\), \(S(f)=-S(-f)\))</td>
          <td>\(\sin(2\pi Ft) \fcorr \frac{j}{2}[\delta(f+F)-\delta(f-F)]\)</td>
        </tr>
        <tr>
          <td><strong>Genel Reel</strong> (\(\operatorname{Im}\{s(t)\}=0\))</td>
          <td><strong>Hermitik (Eşlenik Çift):</strong> \(S(-f) = S^*(f)\) (\(|S|\) çift, \(\varphi\) tek!)</td>
          <td>\(e^{-at}\varepsilon(t) \fcorr \frac{1}{a+j2\pi f}\)</td>
        </tr>
        <tr>
          <td><strong>Kompleks Hermitik ("Çift")</strong> (\(s(t)=s^*(-t)\))</td>
          <td><strong>Tamamen Reel:</strong> \(\operatorname{Im}\{S(f)\} = 0\)</td>
          <td>\(\operatorname{Re}s\) çift, \(\operatorname{Im}s\) tek! (V07 F.38–42)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3>16. Üç Büyük Dönüşümün Karşılaştırılması</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th><span class="de-term" data-tr="Fourier Serisi">Fourier-Reihe</span></th>
          <th><span class="de-term" data-tr="Fourier Dönüşümü">Fourier-Transformation</span></th>
          <th><span class="de-term" data-tr="Laplace Dönüşümü">Laplace-Transformation</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Uygun Sinyal Türü</strong></td>
          <td><strong>Periyodik</strong> güç sinyalleri (\(s_p(t)=s_p(t+T)\))</td>
          <td><strong>Aperiodik</strong> enerji sinyalleri (\(\int|s|dt<\infty\)) &amp; tekiller (\(\delta\)-türeviyle)</td>
          <td>Geçici rejim, büyüyen/kararsız sinyaller &amp; DGL'ler</td>
        </tr>
        <tr>
          <td><strong>Spektrum / Değişken</strong></td>
          <td>Ayrık çizgiler \(S_p(k)\) (\(f_k = kF = k/T\))</td>
          <td>Sürekli tayf \(S(f)\) (\(p = j2\pi f\), \(\sigma=0\))</td>
          <td>2B yüzey \(S(p)\) (\(p = \sigma + j2\pi f\)) + <strong>KB (ROC)</strong></td>
        </tr>
        <tr>
          <td><strong>Aralarındaki Köprü</strong></td>
          <td>\(S_p(k) = \frac{1}{T} S(kF)\) (tek periyot için)</td>
          <td>\(S_p(f) = \sum_k S_p(k)\delta(f-kF)\) (V08 F.32)</td>
          <td>\(S(f) = \left.S(p)\right|_{p=j2\pi f}\) (sadece \(\sigma=0 \in \text{KB}\) ise!)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 17 & 18 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">17. Zaman Ölçekleme / Öteleme / Modülasyon &amp; 18. <code>rect ↔ si</code> Dualitesi</div>
    <span class="slide-badge">V07 F.43–51 • V08 F.24–26</span>
  </div>
  <h3>17. Zaman-Frekans Dönüşüm Teoremleri: Benzerlik vs Öteleme vs Modülasyon</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Teorem</th>
          <th>Zaman İşlemi</th>
          <th>Frekans Etkisi</th>
          <th>Fiziksel Anlam &amp; Tuzak</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong><span class="de-term" data-tr="Benzerlik / Ölçekleme Teoremi">Ähnlichkeitstheorem</span> (3.62)</strong></td>
          <td>\(s(bt)\) veya \(s(t/T)\)</td>
          <td>\(\dfrac{1}{|b|}S\!\left(\dfrac{f}{b}\right)\) veya \(|T|S(Tf)\)</td>
          <td>Zamanda <strong>daralan</strong> darbe frekansta <strong>genişler</strong> (bant genişliği \(\propto 1/T\))!</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Zaman Ötelemesi">Zeitverschiebung</span> (3.64)</strong></td>
          <td>\(s(t - t_0)\)</td>
          <td>\(e^{-j2\pi f t_0}\,S(f)\)</td>
          <td>Genlik \(|S(f)|\) <strong>hiç değişmez</strong>; faza doğrusal eğim \(-2\pi f t_0\) eklenir!</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Modülasyon / Frekans Kaydırma">Modulation</span> (3.73)</strong></td>
          <td>\(s(t)\cdot e^{j2\pi f_0 t}\)</td>
          <td>\(S(f - f_0)\)</td>
          <td>Tayf \(f_0\) frekansına taşınır; \(\cos(2\pi f_0 t)\) ile çarpınca \(\frac{1}{2}[S(f-f_0)+S(f+f_0)]\)!</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3>18. Kutsal Çift: <code>rect</code> (Zaman) ↔ <code>si</code> (Frekans) vs <code>si</code> (Zaman) ↔ <code>rect</code> (Frekans)</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>Zaman Darbesi: \(\operatorname{rect}(t/T) \fcorr |T|\operatorname{si}(\pi T f)\)</th>
          <th>İdeal Alçak Geçiren: \(\frac{1}{|T|}\operatorname{si}(\pi t/T) \fcorr \operatorname{rect}(Tf)\)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Zaman Alanı</strong></td>
          <td>Sonlu destekli (sadece \([-T/2, T/2]\)), kausal yapılabilir (ötelenerek)</td>
          <td>Sonsuza dek iki yönde salınır (\(t<0\) dolu → <strong>Kausal DEĞİL!</strong>)</td>
        </tr>
        <tr>
          <td><strong>Frekans Alanı</strong></td>
          <td>Sonsuz bant genişliği; ilk sıfır noktaları \(f = \pm \frac{1}{|T|}\), tepe \(|T|\)</td>
          <td>Tam bant sınırlı (<span class="de-term" data-tr="İdeal Alçak Geçiren">Idealer Tiefpass</span>): \(|f| \le \frac{1}{2|T|}\)'de \(1\), dışında \(0\)</td>
        </tr>
        <tr>
          <td><strong>Sınav Notu (V08 F.24–26)</strong></td>
          <td>\(\operatorname{rect}(t/(2T_1)) \fcorr 2T_1\operatorname{si}(2\pi T_1 f)\) (örneklenip \(S_p(k)\) çıkar!)</td>
          <td>\(\operatorname{si}(\pi t/T) \fcorr |T|\operatorname{rect}(Tf)\) (Eq. 3.79–3.80)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 19: TAB. 3.4 — 4 SİNYAL AYRIŞIMI (V09 F.37 / V10 F.3) -->
<div class="card">
  <div class="card-header">
    <div class="card-title">19. Tablo 3.4: Sinyal ve Spektrumun 4 Temel Ayrışım Biçimi</div>
    <span class="slide-badge">V09 F.37 • V10 F.3</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Ayrışım Tipi</th>
          <th>Zaman Alanı \(s(t)\)</th>
          <th>Frekans Alanı \(S(f)\)</th>
          <th>Hilbert / Özel Not</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. Çift / Tek</strong></td>
          <td>\(s(t) = s_g(t) + s_u(t)\)</td>
          <td>\(S(f) = \operatorname{Re}\{S(f)\} + j\operatorname{Im}\{S(f)\}\)</td>
          <td>Reel \(s(t)\) için \(s_g \fcorr \operatorname{Re}\{S\}\), \(s_u \fcorr j\operatorname{Im}\{S\}\)</td>
        </tr>
        <tr>
          <td><strong>2. Reel / Sanal</strong></td>
          <td>\(s(t) = \operatorname{Re}\{s(t)\} + j\operatorname{Im}\{s(t)\}\)</td>
          <td>\(S(f) = S_{\text{„g“}}(f) + S_{\text{„u“}}(f)\)</td>
          <td>\(\operatorname{Re}\{s\} \fcorr S_{\text{„g“}}\) (hermitik çift: \(S(-f)=S^*(f)\)), \(j\operatorname{Im}\{s\} \fcorr S_{\text{„u“}}\)</td>
        </tr>
        <tr>
          <td><strong>3. Analitik (\(\pm\) Frekans)</strong></td>
          <td>\(s(t) = s_+(t) + s_-(t)\)</td>
          <td>\(S_+(f) = S(f)\varepsilon(f)\), &nbsp;\(S_-(f) = S(f)\varepsilon(-f)\)</td>
          <td>\(s_\pm(t) = \frac{1}{2}s(t) \pm \frac{j}{2}s(t)*\frac{1}{\pi t}\) (reel ise \(s_- = s_+^*\))</td>
        </tr>
        <tr>
          <td><strong>4. Nedensel / Antinedensel</strong></td>
          <td>\(s_{k+}(t) = s(t)\varepsilon(t)\), &nbsp;\(s_{k-}(t) = s(t)\varepsilon(-t)\)</td>
          <td>\(S_{k\pm}(f) = \frac{1}{2}S(f) \mp \frac{j}{2}S(f)*\frac{1}{\pi f}\)</td>
          <td>Genel (kausal olmayan) \(s(t)\) için geçerlidir! (Kausalsa \(\operatorname{Re}S \leftrightarrow \operatorname{Im}S\) Hilbert!)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 20: STFT PENCERELERİ (V09 F.38-45) -->
<div class="card">
  <div class="card-header">
    <div class="card-title">20. <span class="de-term" data-tr="Kısa Zamanlı Fourier Dönüşümü">STFT</span> Pencere Fonksiyonları: Rechteck vs Raised Cosine (Hann) vs Gauß (Gabor)</div>
    <span class="slide-badge">V09 F.38–45</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>Rechteckfenster</th>
          <th>Raised Cosine (Hann) (3.115)</th>
          <th>Gauß-Fenster (Gabor)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Zaman Penceresi \(w(\tau)\)</strong></td>
          <td>\(\operatorname{rect}(\tau/T_0)\) (sonlu uzunluk \(T_0\))</td>
          <td>\(\frac{1}{2}\!\left(1+\cos\frac{2\pi\tau}{T_0}\right)\operatorname{rect}\!\left(\frac{\tau}{T_0}\right)\)</td>
          <td>\(e^{-\pi(\tau/T_0)^2}\) (sonsuz destekli!)</td>
        </tr>
        <tr>
          <td><strong>Frekans Çekirdeği \(W(f)\)</strong></td>
          <td>\(T_0\operatorname{si}(\pi T_0 f)\) (yavaş sönüm \(1/f\), büyük yan lob!)</td>
          <td>\(\frac{1}{4}\delta(f+\tfrac{1}{T_0})+\frac{1}{2}\delta(f)+\frac{1}{4}\delta(f-\tfrac{1}{T_0}) * T_0\operatorname{si}(\pi T_0 f)\)</td>
          <td>\(\frac{1}{T_0}e^{-\pi(T_0 f)^2}\) (sıfır geçmez, yan lob &amp; eksi değer YOK!)</td>
        </tr>
        <tr>
          <td><strong>Sürekli Geri Çatma (\(\sum w = c\))</strong></td>
          <td>Evet ✓ (\(T \le T_0\) tam bölünürse)</td>
          <td>Evet ✓ (\(T = T_0/2\) %50 örtüşme ile tam sabit \(c=1\)!)</td>
          <td><strong>Hayır ✗ (Gauß penceresi tam geri çatılamaz!)</strong></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 21: PN-DİYAGRAMINDAN BODE & FAZ (V10 F.15-21) -->
<div class="card">
  <div class="card-header">
    <div class="card-title">21. PN-Diyagramından Bode Genlik &amp; Faz: RC (1. Ord.) vs RLC (2. Ord.) vs Allpass</div>
    <span class="slide-badge">V10 F.15–21</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>RC-Tiefpass (1. Ord.)</th>
          <th>RLC-Tiefpass (2. Ord.)</th>
          <th><span class="de-term" data-tr="Tüm Geçiren Sistem">Allpass-System</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Transfer \(H(p)\)</strong></td>
          <td>\(\dfrac{1/(RC)}{p + 1/(RC)}\) (1 sol kutup)</td>
          <td>\(\dfrac{\omega_0^2}{p^2 + 2\xi\omega_0 p + \omega_0^2}\) (2 kutup, \(|p_P|=\omega_0\))</td>
          <td>\(\dfrac{p - a}{p + a}\) (\(a = p_N = -p_P > 0\): ayna sıfır &amp; kutup!)</td>
        </tr>
        <tr>
          <td><strong>Genlik \(|H(f)|\) &amp; Bode Eğim</strong></td>
          <td>\(\omega_c=\frac{1}{RC}\)'de \(-3{,}01\,\text{dB}\), sonra <strong>\(-20\,\text{dB/Dek}\)</strong></td>
          <td>Küçük \(\xi\)'de \(\omega_r=\omega_0\sqrt{1-2\xi^2}\) rezonans tepesi; sonra <strong>\(-40\,\text{dB/Dek}\)</strong></td>
          <td><strong>Tüm frekanslarda \(|H(f)| \equiv 1\) (\(0\,\text{dB}\))!</strong></td>
        </tr>
        <tr>
          <td><strong>Faz \(\varphi(f)\) (\(f > 0\))</strong></td>
          <td>\(0 \to -\frac{\pi}{4} \to -\frac{\pi}{2}\) (\(\theta = -\arctan(2\pi fRC)\))</td>
          <td>\(0 \to -\frac{\pi}{2}\) (\(\omega_0\)'da) \(\to -\pi\)</td>
          <td>\(\theta_1-\theta_2\): \(+\pi\) (\(0^+\)) \(\to +\frac{\pi}{2}\) (\(2\pi f=a\)) \(\to 0\) (\(\infty\))</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 22: ÖRNEKLEME DURUMLARI (V10 F.27-43) -->
<div class="card">
  <div class="card-header">
    <div class="card-title">22. Örnekleme Rejimleri: Überabtastung vs Kritisch vs Aliasing vs \(F_1 = R/2\) Tuzağı</div>
    <span class="slide-badge">V10 F.27–43</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Durum</th>
          <th>Frekans Koşulu (\(R = 1/T\))</th>
          <th>Tekrarlanan Tayf \(S_a(f)\)</th>
          <th>Geri Çatma &amp; Davranış</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong><span class="de-term" data-tr="Aşırı Örnekleme">Überabtastung</span></strong></td>
          <td>\(R > 2f_g\) (boşluk var)</td>
          <td>Kopyalar ayrık, arada güvenli koruma bandı vardır</td>
          <td>İdeal TP (hatta pratik yumuşak filtre) ile <strong>hatasız geri çatma ✓</strong></td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Kritik (Nyquist) Örnekleme">Kritische Abtastung</span></strong></td>
          <td>\(R = 2f_g\) (Nyquist-Rate)</td>
          <td>Kopyalar tam \(\pm f_g = \pm R/2\) sınırında birbirine değer</td>
          <td>Yalnızca ideal tuğla duvar \(\operatorname{si}(\pi(t-nT)/T)\) toplamıyla geri çatılır</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Eksik Örnekleme">Unterabtastung (Aliasing)</span></strong></td>
          <td>\(R < 2f_g\) (\(F_1 > R/2\))</td>
          <td>Kopyalar üst üste biner! Sahte frekans \(\tilde{F}_1 = |kR - F_1| \le R/2\) doğar</td>
          <td>Geri çatılamaz! LTI zinciri bozulur (<span class="de-term" data-tr="Doğrusal Olmayan Bozulma">nichtlineare Verzerrung</span>) ✗</td>
        </tr>
        <tr>
          <td><strong>Tuzak: Tam \(F_1 = R/2\)</strong></td>
          <td>\(s(t) = \cos(\pi t/T + \varphi)\)</td>
          <td>\(+F_1\) ve \(-F_1\) kopyaları \(\pm R/2\)'de çakışıp toplanır</td>
          <td>Örnekler \((-1)^n \cos\varphi\) olur: genlik \(\cos\varphi\) bozulur (\(\sin\frac{\pi t}{T}\) ise hep 0!) ✗</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 23: FIR vs IIR (V11 F.40-45) -->
<div class="card">
  <div class="card-header">
    <div class="card-title">23. Zaman Ayrık LSI Sistemler: FIR (Nicht-rekursiv) vs IIR (Rekursiv)</div>
    <span class="slide-badge">V11 F.40–45 • V12</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kriter</th>
          <th><span class="de-term" data-tr="Sonlu Dürtü Yanıtlı Filtre">FIR (Finite Impulse Response)</span></th>
          <th><span class="de-term" data-tr="Sonsuz Dürtü Yanıtlı Filtre">IIR (Infinite Impulse Response)</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Fark Denklemi (4.30–4.31)</strong></td>
          <td>\(g(n) = \sum_{q=0}^Q a_q s(n-q)\) (\(P = 0\), geri besleme yok!)</td>
          <td>\(g(n) = \sum_{q=0}^Q a_q s(n-q) + \sum_{p=1}^P b_p g(n-p)\) (ör. \(g(n)=s(n)+bg(n-1)\))</td>
        </tr>
        <tr>
          <td><strong>Dürtü Yanıtı \(h(n)\)</strong></td>
          <td>Sonlu uzunluk: \(Q+1\) örnek (\(h(q) = a_q\))</td>
          <td>Sonsuz uzunluk: ör. \(h(n) = b^n \varepsilon(n)\) (hesaplayıcıda sonsuz doğrudan toplam ✗)</td>
        </tr>
        <tr>
          <td><strong>BIBO Kararlılık &amp; Yapı</strong></td>
          <td><strong>Daima BIBO-stabil ✓</strong>; yalnızca \(Q\) adet giriş belleği</td>
          <td>\(P=1\)'de yalnızca <strong>\(|b| < 1\) ise BIBO-stabil</strong> (\(0<b<1\): TP, \(-1<b<0\): HP)!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 24: 4 BÜYÜK FOURIER DÖNÜŞÜMÜ MASTER MATRİSİ (V06-V12) -->
<div class="card">
  <div class="card-header">
    <div class="card-title">24. 4 Büyük Fourier Analiz Ailesi: FT vs FS vs DTFT vs DFT / FFT Master Matrisi</div>
    <span class="slide-badge">V06–V12 BÜTÜN ÖZET</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Dönüşüm</th>
          <th>Zaman Alanı Özelliği</th>
          <th>Frekans Alanı Özelliği</th>
          <th>Analiz Denklemi &amp; Hızlı Not</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. Sürekli FT (\(\mathcal{F}\))</strong></td>
          <td>Sürekli &amp; <strong>Aperiodik</strong> (\(s(t)\))</td>
          <td>Sürekli &amp; <strong>Aperiodik</strong> (\(S(f)\))</td>
          <td>\(S(f) = \int_{-\infty}^\infty s(t)e^{-j2\pi ft}dt\) (V07–V09)</td>
        </tr>
        <tr>
          <td><strong>2. Fourier Serisi (FS)</strong></td>
          <td>Sürekli &amp; <strong>Periyodik</strong> (\(T\))</td>
          <td><strong>Ayrık</strong> (\(kF = k/T\)) &amp; Aperiodik</td>
          <td>\(S_p(k) = \frac{1}{T}\int_0^T s_p(t)e^{-j2\pi kFt}dt\) (V06–V07, Parseval \(L_s\))</td>
        </tr>
        <tr>
          <td><strong>3. DTFT (\(T=1\))</strong></td>
          <td><strong>Ayrık</strong> (\(s(n)\)) &amp; Aperiodik</td>
          <td>Sürekli &amp; <strong>Periyodik</strong> (periyot \(1\) veya \(R\))</td>
          <td>\(S_a(f) = \sum_{n=-\infty}^\infty s(n)e^{-j2\pi fn}\), ters: \(\int_{-1/2}^{1/2}(\cdot)df\) (V12)</td>
        </tr>
        <tr>
          <td><strong>4. DFT / Radix-2 FFT</strong></td>
          <td><strong>Ayrık &amp; Periyodik</strong> (\(M\) örnek)</td>
          <td><strong>Ayrık &amp; Periyodik</strong> (\(M\) bileşen)</td>
          <td>\(S_d(k) = \sum_{n=0}^{M-1} s_d(n)W_M^{nk}\); doğrudan \(M^2\) yerine FFT: \(M\operatorname{lb}M\) (V12)!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-et3-compare" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
