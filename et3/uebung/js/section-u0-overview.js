window.UEBUNG_SECTIONS = window.UEBUNG_SECTIONS || {};

window.UEBUNG_SECTIONS['sec-u-overview'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📝 ET3 Übung • Ausgabe 2025 (IENT)</span>
    <span class="hero-tag">🎯 Aufgabe 1.1 – 4.27 (66 Tam Çözüm)</span>
    <span class="hero-tag">✍️ 25 Soru Tipi • 25 Özgün Pratik</span>
    <span class="hero-tag">🚀 Sıfırdan z-Transformation Köprüsü</span>
  </div>
  <h1>ET3 Übung Master Rehberi — Aufgabe 1.1’den 4.27’ye Sıfır Ön Bilgiyle Adım Adım Çözümler</h1>
  <p>Bu portal, <strong>Prof. Dr.-Ing. Alexander Raake</strong> ve <strong>Prof. Dr.-Ing. Jens-Rainer Ohm</strong> (<strong>IENT</strong> — <em>Institut für Nachrichtentechnik / İletişim Tekniği Enstitüsü</em>) tarafından hazırlanan <em>Aufgaben und Lösungen zu Grundgebiete der Elektrotechnik 3 (Ausgabe 2025)</em> kitabının <strong>Kapitel 1–4</strong> arasındaki <strong>66 sorusunun tamamını</strong> hiçbir cebirsel adım atlamadan, her kısaltmayı açarak ve 25 farklı soru tipi için 1’e 1 özgün pratik sorularla öğretir.</p>
</div>

<div class="intuition-box">
  <div class="intuition-title">🧠 Bu Portalı Nasıl Kullanmalısın? (ders-anlatim-neon Çalışma Akışı)</div>
  <p>Her bölümde önce <strong>Çözüm Tarifi (Rezept)</strong> kutusunu oku — bu kutu sana sınavda o soru tipini hangi kelimeden/sembollerden tanıyacağını ve hangi sırayla çözeceğini verir. Sonra her <strong>Aufgabe</strong> kartındaki <strong>Sonraki Adım ▶</strong> butonuyla tek tek ilerle; her satırın altındaki <em>“Bu adımda ne yaptık ve neden?”</em> açıklamasını gör. Her soru tipinin sonundaki mor <strong>Sana Özel Özgün Alıştırma</strong> kartında önce kendi başına dene, takılırsan <strong>İpucu 1 → 2 → 3</strong> butonlarını aç!</p>
</div>

<!-- VISUAL MIND MAP -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🗺️ ET3 Übung (Kapitel 1–4) Görsel Zihin Haritası</div>
      <div style="font-size:13px;color:var(--text-muted)">Tüm 66 sorunun büyük resimdeki yeri ve dönüşüm alanları arasındaki bağlantılar</div>
    </div>
    <span class="slide-badge">4 BÖLÜM • 66 AUFGABE</span>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 860 250" width="860" height="250" aria-label="ET3 Übung Kapitel 1-4 Görsel Zihin Haritası">
      <defs>
        <marker id="u0-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
      </defs>
      <!-- Kap 1 -->
      <rect x="14" y="26" width="152" height="104" rx="12" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="90" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Kapitel 1 (1.1–1.13)</text>
      <text x="90" y="70" text-anchor="middle" font-size="11" fill="var(--text)">Zaman Alanı &amp; LTI</text>
      <text x="90" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">H(F), rect/ε, Faltung</text>
      <text x="90" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Kausalität &amp; BIBO</text>
      <text x="90" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">Soru Tipleri 1–5</text>

      <!-- Arrow 1->2 -->
      <line x1="166" y1="78" x2="188" y2="78" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u0-arr)" />

      <!-- Kap 2 -->
      <rect x="190" y="26" width="152" height="104" rx="12" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="266" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">Kapitel 2 (2.1–2.11)</text>
      <text x="266" y="70" text-anchor="middle" font-size="11" fill="var(--text)">Laplace p = σ+j2πf</text>
      <text x="266" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">2.4 (16 PN-ROC!), PBZ</text>
      <text x="266" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">RLC, 6 OpAmp &amp; MFB</text>
      <text x="266" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">Soru Tipleri 6–11</text>

      <!-- Arrow 2->3 -->
      <line x1="342" y1="78" x2="364" y2="78" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u0-arr)" />

      <!-- Kap 3 -->
      <rect x="366" y="26" width="152" height="104" rx="12" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="442" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-amber)">Kapitel 3 (3.1–3.15)</text>
      <text x="442" y="70" text-anchor="middle" font-size="11" fill="var(--text)">Fourier &amp; Hilbert</text>
      <text x="442" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">FR Simetri, Parseval</text>
      <text x="442" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">FT, Ortogonalite, 1/πt</text>
      <text x="442" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-amber)">Soru Tipleri 12–16</text>

      <!-- Arrow 3->4A -->
      <line x1="518" y1="78" x2="540" y2="78" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u0-arr)" />

      <!-- Kap 4A -->
      <rect x="542" y="26" width="148" height="104" rx="12" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2" />
      <text x="616" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-green)">Kap. 4A (4.1–4.13)</text>
      <text x="616" y="70" text-anchor="middle" font-size="11" fill="var(--text)">Abtastung &amp; DTFT</text>
      <text x="616" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Aliasing, ZOH, 4.6(a-j)</text>
      <text x="616" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">LSI, FIR/IIR, 9 DTFT</text>
      <text x="616" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">Soru Tipleri 17–20</text>

      <!-- Arrow 4A->4B -->
      <line x1="690" y1="78" x2="708" y2="78" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u0-arr)" />

      <!-- Kap 4B -->
      <rect x="710" y="26" width="138" height="104" rx="12" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="2" />
      <text x="779" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">Kap. 4B (4.14–4.27)</text>
      <text x="779" y="70" text-anchor="middle" font-size="11" fill="var(--text)">z-Transf. &amp; DFT</text>
      <text x="779" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">|z|=1, PBZ, Ters Filtre</text>
      <text x="779" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">BP Örnekleme, 5 DFT</text>
      <text x="779" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-purple)">Soru Tipleri 21–25</text>

      <!-- Bottom bridge bar -->
      <rect x="75" y="164" width="710" height="66" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="430" y="188" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Altın Bağlantı: Sürekli Alan ↔ Ayrık Alan Paralelliği</text>
      <text x="430" y="208" text-anchor="middle" font-size="11.2" fill="var(--text)">Laplace (p = σ + j2πf, imajiner eksen σ=0 = FT)  ⟷  z-Transformation (z = r·e^(j2πf), birim çember |z|=1 = DTFT)</text>
      <text x="430" y="223" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Kausal &amp; Stabil: p-düzleminde Re{p_P} &lt; 0 (Sol Yarı Düzlem)  ⟷  z-düzleminde |z_P| &lt; 1 (Birim Çember İçi)</text>
    </svg>
  </div>
</div>

<!-- OFFICIAL PDF ERRATA & KLAUSUR-TIPP -->
<div class="trap-box">
  <div class="trap-title">⚠️ Resmi IENT Çözüm Föyünde (Ausgabe 2025) Yakaladığımız 5 Kritik Yazım Hatası &amp; Sınav Tuzağı</div>
  <p>Çözümleri satır satır doğrularken resmi çözüm kitapçığındaki şu 5 küçük baskı/yazım hatasını tespit ettik ve ilgili çözümlerde 100% doğru cebirle gösterdik:</p>
  <ul>
    <li><strong>Aufgabe 2.11 (PDF s.53, denklem 11 → 1 geçişi):</strong> Kitapçık sol tarafta yanlışlıkla \(U_1(p)\) yazmış (doğrusu \(U_0(p)\)); ayrıca (8)’de \(pC_2(p)\) yerine \(pC_2\) olmalı. Nihai \(H(p)\) sonucu doğrudur.</li>
    <li><strong>Aufgabe 3.8(d) (PDF s.17 vs s.57):</strong> Soru metni parantez içinde “(Wechselanteil-)Effektivwert” dese de resmi çözüm \(S_p(0)^2 = \frac{1}{9}\) DC bileşenini de katarak <strong>toplam</strong> efektif değer \(S_{\text{eff}} = \frac{1}{\sqrt{5}}\) bulmuştur. Biz iki değeri de netçe ayırdık!</li>
    <li><strong>Aufgabe 3.15(b) (PDF s.60):</strong> İkinci integral satırında \(-j\) katsayısı düşmüş ama son satırda doğru işaretli \(\frac{1}{\pi t}(1 - \cos(\pi t))\) yazılmış. Adım adım \(-j\) çarpımını eksiksiz gösterdik.</li>
    <li><strong>Aufgabe 4.22(a) (PDF s.69):</strong> Sol tarafta \(h_1(z)\) yazılmış, doğrusu zaman dizisi \(h_1(n)\)’dir.</li>
    <li><strong>Aufgabe 4.27(b) (PDF s.71 en alt satır vs s.72 tablo):</strong> s.71 sonunda \(\sin(\frac{\pi k}{3}) + \sin(\frac{2\pi k}{3})\) yanlışlıkla \(\sin(\frac{\pi k}{3})[1 + \cos(\frac{\pi k}{3})]\) yazılmış; oysa \(\sin(2x)=2\sin x\cos x\) olduğundan doğrusu <strong>\(1 + 2\cos(\frac{\pi k}{3})\)</strong>’tür (s.72’deki tablo doğru olan \(1+2\cos\) formülünü kullanıyor!).</li>
  </ul>
</div>

<!-- 25 QUESTION TYPES MASTER INDEX -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧭 25 Soru Tipi (Aufgabentypen) Hızlı Atlama Rehberi</div>
      <div style="font-size:13px;color:var(--text-muted)">Herhangi bir soru tipine tıkla — doğrudan ilgili Übung çözümlerine ve 1’e 1 özgün pratiğine zıpla</div>
    </div>
    <span class="slide-badge">66 AUFGABE → 25 TİP</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>ST</th>
          <th>Bölüm &amp; Aufgaben</th>
          <th>Soru Tipi Başlığı</th>
          <th>Sınavda Tanıma İpucu</th>
          <th>Git</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>1</strong></td><td>Kap. 1 • 1.1, 1.2</td><td>RL/RC Transfer Fonksiyonu &amp; Kosinüs Yanıtı</td><td>Devrede \(R,L,C\) + \(H(F)\), \(|H|\), \(\varphi\), \(\hat{u}_1\cos\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap1','a1-1')">Aç →</button></td></tr>
        <tr><td><strong>2</strong></td><td>Kap. 1 • 1.3 (a–f)</td><td>Temel Sinyal Çizimi &amp; Zaman Dönüşümleri</td><td>\(\varepsilon(\cdot)\), \(\operatorname{rect}(\frac{t+b}{a})\), rampa \(r(t)\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap1','a1-3')">Aç →</button></td></tr>
        <tr><td><strong>3</strong></td><td>Kap. 1 • 1.4, 1.7</td><td>LTI Testleri (8 Sistem) &amp; Süperpozisyon</td><td>“linear / zeitinvariant?” veya LTI giriş-çıkış çizimi</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap1','a1-4')">Aç →</button></td></tr>
        <tr><td><strong>4</strong></td><td>Kap. 1 • 1.5, 1.6, 1.8–1.10</td><td>Faltung (Konvolüsyon), Cebir, Türev &amp; Alan</td><td>\(s(t)*h(t)\), çarpma sırası, diferansiyelleyici/integralleyici</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap1','a1-5')">Aç →</button></td></tr>
        <tr><td><strong>5</strong></td><td>Kap. 1 • 1.11–1.13</td><td>Ters \(h(t)\), Kausalität, BIBO &amp; Darbe Yanıtı</td><td>\(\Lambda\to\operatorname{rect}\), \(\int|h|<\infty\), \(h_\varepsilon(t)\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap1','a1-11')">Aç →</button></td></tr>
        <tr><td><strong>6</strong></td><td>Kap. 2 • 2.1–2.3</td><td>İntegralden Laplace, KB/ROC &amp; Kutup İptali</td><td>\(\int s(t)e^{-pt}dt\), toplamda KB genişlemesi</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap2','a2-1')">Aç →</button></td></tr>
        <tr><td><strong>7</strong></td><td>Kap. 2 • 2.4 (a–p)</td><td>16 PN-Diyagramı &amp; KB Geçerlilik / Stabilite</td><td>Gri taralı \(p\)-düzlemi + “richtig/falsch, stabil?”</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap2','a2-4')">Aç →</button></td></tr>
        <tr><td><strong>8</strong></td><td>Kap. 2 • 2.5, 2.6</td><td>Basit &amp; 3. Derece Çoklu Kutuplu PBZ</td><td>\((p+1)^3(p+4)\) payda, inverse Laplace</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap2','a2-5')">Aç →</button></td></tr>
        <tr><td><strong>9</strong></td><td>Kap. 2 • 2.7, 2.8</td><td>Anahtarlanmış RL &amp; RLC / Butterworth Tasarımı</td><td>\(t=0\) sinüs anahtarlama, \(p^2+\sqrt{2}\omega_g p+\omega_g^2\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap2','a2-7')">Aç →</button></td></tr>
        <tr><td><strong>10</strong></td><td>Kap. 2 • 2.9 (a–c)</td><td>Blok Diyagram Cebiri &amp; Geri Besleme</td><td>Paralel, kaskad, \(+\) geri besleme \(H_1/(1-H_1H_2)\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap2','a2-9')">Aç →</button></td></tr>
        <tr><td><strong>11</strong></td><td>Kap. 2 • 2.10 (a–f), 2.11</td><td>İdeal OpAmp Aktif Filtreleri (1. &amp; 2. Mertebe)</td><td>İdeal OV (\(R_i\to\infty, v_0\to\infty\)), \(-Z_2/Z_1\) ve MFB</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap2','a2-10')">Aç →</button></td></tr>
        <tr><td><strong>12</strong></td><td>Kap. 3 • 3.1, 3.2</td><td>Çok Frekanslı Yanıt &amp; Çift/Tek (Kompleks) Ayrım</td><td>\(1 + \cos(2\pi Ft) - 0.3\cos(6\pi Ft)\), \(s_g / s_u\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap3','a3-1')">Aç →</button></td></tr>
        <tr><td><strong>13</strong></td><td>Kap. 3 • 3.3–3.7</td><td>Fourier Serisi, Simetri İspatları &amp; Kaydırma</td><td>Kare/testere/üçgen FR, \(t-T/2\), \(t-T/4\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap3','a3-3')">Aç →</button></td></tr>
        <tr><td><strong>14</strong></td><td>Kap. 3 • 3.8, 3.9</td><td>Parabol İkamesi, Parseval &amp; Periyodik RL Yanıtı</td><td>\(\sum 1/n^4=\pi^4/90\), \(S_{\text{eff}}\), \(S_p(k)H(kF)\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap3','a3-8')">Aç →</button></td></tr>
        <tr><td><strong>15</strong></td><td>Kap. 3 • 3.10–3.14</td><td>Fourier Dönüşümü, FT→FR, Enerji &amp; Ortogonalite</td><td>\(\Lambda\to\operatorname{si}^2\), \(\operatorname{rect}\to\operatorname{si}\), \(\int\varphi_m\varphi_n^*\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap3','a3-10')">Aç →</button></td></tr>
        <tr><td><strong>16</strong></td><td>Kap. 3 • 3.15 (a–d)</td><td>Hilbert-Transformation (<code>rect</code>, <code>si</code>, <code>cos</code>, <code>exp</code>)</td><td>\(s(t)*\frac{1}{\pi t}\) veya \(S(f)\cdot[-j\operatorname{sgn}(f)]\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap3','a3-15')">Aç →</button></td></tr>
        <tr><td><strong>17</strong></td><td>Kap. 4A • 4.1–4.5</td><td>Örnekleme, Aliasing, Sonlu Eğim &amp; ZOH Basamak</td><td>\(r_1,r_2,r_3\), \(H_{\text{Rek}}(f)\), \(s_{\text{Tre}}(t)\) &amp; \(1/\operatorname{si}\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4a','a4-1')">Aç →</button></td></tr>
        <tr><td><strong>18</strong></td><td>Kap. 4A • 4.6, 4.7, 4.9</td><td>Ayrık Sinyal Dönüşümleri (10 Şık) &amp; Ayrık Faltung</td><td>\(s(2n)\), \(s(1-n)\), akümülatör, \(M_1=2, M_2=5\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4a','a4-6')">Aç →</button></td></tr>
        <tr><td><strong>19</strong></td><td>Kap. 4A • 4.8, 4.10–4.12</td><td>Fark Denklemleri, FIR/IIR Blokları &amp; Ters Filtre</td><td>\(g(n)-2g(n-1)\), \(h*h_1=\delta(n)\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4a','a4-8')">Aç →</button></td></tr>
        <tr><td><strong>20</strong></td><td>Kap. 4A • 4.13 (a–i)</td><td>DTFT (9 Şık: Kaydırma, \(a^{|n|}\), \(n\cdot s(n)\))</td><td>\(S_a(f)=\sum s(n)e^{-j2\pi fn}\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4a','a4-13')">Aç →</button></td></tr>
        <tr><td><strong>21</strong></td><td>Kap. 4B • 4.14–4.16, 4.18</td><td>z-Transformation, Kutup-Sıfır, Dairesel KB &amp; DTFT</td><td>\(S(z)\), birim çember \(|z|=1\), Laurent polinomu</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4b','z-bridge')">Aç →</button></td></tr>
        <tr><td><strong>22</strong></td><td>Kap. 4B • 4.17, 4.19–4.21</td><td>z-PBZ (3 KB) &amp; Fark Denklemi / Fibonacci IIR</td><td>\(|z|>1/3\) vs \(1/4<|z|<1/3\), \(z^{-1}\) blokları</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4b','a4-17')">Aç →</button></td></tr>
        <tr><td><strong>23</strong></td><td>Kap. 4B • 4.22–4.24</td><td>z-Dekonvolüsyon, Basamak→Dürtü &amp; Kausal Ters</td><td>\(H_3/H_1\), \(g_\varepsilon\to H_1\), min gecikme \(n_0\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4b','a4-22')">Aç →</button></td></tr>
        <tr><td><strong>24</strong></td><td>Kap. 4B • 4.25, 4.26</td><td>İdeal Ayrık Türevleyici &amp; Bandpass Örnekleme</td><td>\(h(n)=(-1)^n/n\), \(f_0<|f|<2f_0\) ve \(r=2f_0\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4b','a4-25')">Aç →</button></td></tr>
        <tr><td><strong>25</strong></td><td>Kap. 4B • 4.27 (a–d)</td><td>DFT Katsayıları (5 Periyodik Ayrık Sinyal)</td><td>\(S_d(k)=\sum_{n=0}^{M-1}s(n)e^{-j\frac{2\pi}{M}nk}\)</td><td><button type="button" class="btn-mini" onclick="goUebungSec('sec-u-kap4b','a4-27')">Aç →</button></td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- PERMANENT ABBREVIATION & TERM GLOSSARY PANEL -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📖 Sabit Kısaltma &amp; Teknik Terim Sözlüğü (ders-anlatim-neon Kuralı)</div>
      <div style="font-size:13px;color:var(--text-muted)">Übung boyunca geçen her kısaltmanın orijinal açılımı ve sıfırdan Türkçe anlamı</div>
    </div>
    <span class="slide-badge">28 KISALTMA • ANLIK ARAMA</span>
  </div>
  <input type="search" id="abbrFilter" class="sidebar-search" placeholder="🔎 Kısaltma veya terim filtrele (örn. PBZ, ZOH, BIBO, DTFT, MFB)..." />
  <div class="abbr-grid" id="abbrGrid">
    <div class="abbr-chip"><strong>ET3</strong> — <em>Grundgebiete der Elektrotechnik 3</em> (Elektrik Mühendisliğinin Temelleri 3: Sinyaller ve Sistemler).</div>
    <div class="abbr-chip"><strong>IENT</strong> — <em>Institut für Nachrichtentechnik</em> (RWTH Aachen İletişim Tekniği Enstitüsü).</div>
    <div class="abbr-chip"><strong>LSK</strong> — <em>Lernstandskontrolle</em> (Ara Öğrenme Düzeyi Kontrol Sınavı / Bonus Sınavı).</div>
    <div class="abbr-chip"><strong>LTI</strong> — <em>Linear Time-Invariant / Linear Zeitinvariant</em> (Doğrusal ve Zamanla Değişmeyen sürekli sistem).</div>
    <div class="abbr-chip"><strong>LSI</strong> — <em>Linear Shift-Invariant / Linear Verschiebungsinvariant</em> (Doğrusal ve Kaydırmayla Değişmeyen ayrık sistem).</div>
    <div class="abbr-chip"><strong>DGL</strong> — <em>Differentialgleichung</em> (Diferansiyel Denklem — sürekli sistemlerde türev ilişkisi).</div>
    <div class="abbr-chip"><strong>Diff.-Gl.</strong> — <em>Differenzengleichung</em> (Fark Denklemi — ayrık sistemlerde gecikmeli değer ilişkisi).</div>
    <div class="abbr-chip"><strong>KVL / Maschenregel</strong> — <em>Kirchhoff's Voltage Law</em> (Kirchhoff Gerilim Yasası: kapalı gözde gerilimler toplamı 0).</div>
    <div class="abbr-chip"><strong>KCL / Knotenregel</strong> — <em>Kirchhoff's Current Law</em> (Kirchhoff Akım Yasası: düğüme giren = çıkan akım).</div>
    <div class="abbr-chip"><strong>KB / ROC</strong> — <em>Konvergenzbereich / Region of Convergence</em> (Laplace veya z-dönüşümünün yakınsadığı bölge).</div>
    <div class="abbr-chip"><strong>PN-Diagramm</strong> — <em>Pol-Nullstellen-Diagramm</em> (Kutup-Sıfır Diyagramı: × kutup, ○ sıfır).</div>
    <div class="abbr-chip"><strong>PBZ</strong> — <em>Partialbruchzerlegung</em> (Basit Kesirlere Ayırma — ters Laplace ve ters z-dönüşümü ana aracı).</div>
    <div class="abbr-chip"><strong>OV / OpAmp</strong> — <em>Operationsverstärker / Operational Amplifier</em> (İşlemsel Yükselteç — aktif filtre yapı taşı).</div>
    <div class="abbr-chip"><strong>MFB</strong> — <em>Multiple Feedback / Mehrfachgegenkopplung</em> (Çoklu Geri Beslemeli 2. mertebe aktif filtre — Aufgabe 2.11).</div>
    <div class="abbr-chip"><strong>BIBO</strong> — <em>Bounded-Input Bounded-Output / Amplitudenstabilität</em> (Sınırlı girişe sınırlı çıkış: \(\int|h|<\infty\) veya \(\sum|h|<\infty\)).</div>
    <div class="abbr-chip"><strong>TP / HP / BP</strong> — <em>Tiefpass / Hochpass / Bandpass</em> (Alçak Geçiren / Yüksek Geçiren / Bant Geçiren filtre).</div>
    <div class="abbr-chip"><strong>FR / FS</strong> — <em>Fourier-Reihe / Fourier Series</em> (Periyodik sürekli sinyallerin ayrık harmonik açılımı).</div>
    <div class="abbr-chip"><strong>FT</strong> — <em>Fourier-Transformation</em> (Aperiyodik sürekli sinyallerin sürekli frekans spektrumu).</div>
    <div class="abbr-chip"><strong>DTFT</strong> — <em>Discrete-Time Fourier Transform / Zeitdiskrete FT</em> (Ayrık zaman dizisinin 1-periyotlu sürekli spektrumu \(S_a(f)\)).</div>
    <div class="abbr-chip"><strong>DFT / IDFT</strong> — <em>Diskrete Fourier-Transformation / Inverse DFT</em> (Sonlu \(M\) noktalı periyodik ayrık spektrum \(S_d(k)\)).</div>
    <div class="abbr-chip"><strong>FFT</strong> — <em>Fast Fourier Transform</em> (DFT’yi \(M^2\) yerine \(M\operatorname{lb}M\) işlemde hesaplayan hızlı algoritma).</div>
    <div class="abbr-chip"><strong>FIR</strong> — <em>Finite Impulse Response / Nicht-rekursiv</em> (Sonlu dürtü yanıtlı, geri beslemesiz ayrık filtre).</div>
    <div class="abbr-chip"><strong>IIR</strong> — <em>Infinite Impulse Response / Rekursiv</em> (Sonsuz dürtü yanıtlı, çıkış geri beslemeli ayrık filtre).</div>
    <div class="abbr-chip"><strong>ZOH</strong> — <em>Zero-Order Hold / Treppenkurve</em> (Sıfırıncı Derece Tutucu — örneği bir periyot sabit tutan basamak devresi, Aufgabe 4.5).</div>
    <div class="abbr-chip"><strong>PV</strong> — <em>Cauchy Principal Value / Cauchyscher Hauptwert</em> (Tekillik etrafında simetrik limit integral — Hilbert Aufgabe 3.15a).</div>
    <div class="abbr-chip"><strong>SI</strong> — <em>Système International d'Unités</em> (Uluslararası Birim Sistemi: s, Hz, Ω, F, H, V, A).</div>
    <div class="abbr-chip"><strong>AC / DC</strong> — <em>Alternating / Direct Current (Wechsel- / Gleichanteil)</em> (Alternatif / Doğru akım veya salınım / ortalama bileşen).</div>
    <div class="abbr-chip"><strong>KGÜ</strong> — <em>Kleingruppenübung</em> (RWTH Küçük Grup Alıştırması — bir sonraki aşamada eklenecek kardeş portal!).</div>
  </div>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end">
  <button type="button" class="done-toggle" data-done="sec-u-overview">✓ Yol Haritası &amp; Sözlük İncelendi</button>
</div>
`;
