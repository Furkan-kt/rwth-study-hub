window.KGU_SECTIONS = window.KGU_SECTIONS || {};

window.KGU_SECTIONS['sec-k-overview'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📗 ET3 KGÜ • Ausgabe 2025 (IENT)</span>
    <span class="hero-tag">🎯 Sayfa 1–19 • 68 Tam Çözüm (1.1–6.7)</span>
    <span class="hero-tag">✍️ 24 Soru Tipi • 24 Özgün Pratik (72 İpucu)</span>
    <span class="hero-tag">🚀 Kap. 5 Bandpass &amp; Kap. 6–7 Stochastik Köprüleri</span>
  </div>
  <h1>ET3 Kleingruppenübungen (KGÜ) Master Rehberi — Sayfa 1–19 Arasındaki Tüm 68 Görevin Sıfırdan Çözümü</h1>
  <p>Bu portal, <strong>Prof. Dr.-Ing. Alexander Raake</strong>, <strong>Dr.-Ing. Christian Rohlfing</strong> ve <strong>Prof. Dr.-Ing. Jens-Rainer Ohm</strong> (<strong>IENT</strong> — <em>Institut für Nachrichtentechnik / İletişim Tekniği Enstitüsü</em>) tarafından hazırlanan <em>Aufgaben und Lösungen für die Kleingruppenübungen (Ausgabe 2025, 28.08.2025)</em> kitapçığının sağ üst köşede <strong>S. 1’den S. 19’a</strong> kadar uzanan <strong>Kapitel 1–7 arasındaki tüm 68 sorusunu</strong> hiçbir cebirsel adım atlamadan, her kısaltmayı açarak ve resmi PDF çözümlerindeki 3 kritik baskı hatasını ayıklayarak öğretir.</p>
</div>

<div class="intuition-box">
  <div class="intuition-title">🧠 KGÜ (Kleingruppenübung) Neden Sınavın Altın Anahtarıdır?</div>
  <p>RWTH Aachen ET3 sınavında (hem <strong>LSK — 14 Ocak</strong> hem <strong>Hauptklausur — 17 Mart</strong>) büyük <span class="de-term" data-tr="Büyük amfi alıştırması">Großübung</span> sorularının kısa, hızlı ve tuzak odaklı çekirdeği <span class="de-term" data-tr="Küçük grup alıştırması">Kleingruppenübung (KGÜ)</span> sorularında saklıdır. Vorlesung V01–V12 şu an Kapitel 1–4’ü kapsadığı için <strong>Kapitel 5 (Bandpass &amp; Äquivalentes Tiefpasssystem)</strong> ve <strong>Kapitel 6–7 (Korrelation, Wiener-Lee &amp; Stochastische Prozesse)</strong> bölümlerinin başına sıfır ön bilgiyle anlaman için özel <strong>Hızlı Başlangıç Köprüleri</strong> ekledik!</p>
</div>

<!-- VISUAL MIND MAP -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🗺️ ET3 KGÜ (Sayfa 1–19 • Kapitel 1–7) Görsel Zihin Haritası</div>
      <div style="font-size:13px;color:var(--text-muted)">Tüm 68 görevin 6 ana bölümdeki dağılımı ve tek tıkla geçiş</div>
    </div>
    <span class="slide-badge">6 KAPİTEL GRUBU • 68 AUFGABE</span>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 900 265" width="900" height="265" aria-label="ET3 KGÜ Kapitel 1-7 Görsel Zihin Haritası">
      <defs>
        <marker id="k0-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
      </defs>
      <!-- Row 1: Kap 1, Kap 2, Kap 3 -->
      <rect x="16" y="18" width="268" height="100" rx="12" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="150" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Kapitel 1 (S. 1–4 • 14 Görev)</text>
      <text x="150" y="62" text-anchor="middle" font-size="11.5" fill="var(--text)">1.1–1.14: Sinyal Kaydırma, LTI, Faltung</text>
      <text x="150" y="80" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">rect*rect Yamuk, δ(2t), Impulskamm*Λ(t)</text>
      <text x="150" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">Soru Tipleri KT-1 … KT-4</text>

      <line x1="284" y1="68" x2="312" y2="68" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k0-arr)" />

      <rect x="316" y="18" width="268" height="100" rx="12" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="450" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">Kapitel 2 (S. 5–6 • 8 Görev)</text>
      <text x="450" y="62" text-anchor="middle" font-size="11.5" fill="var(--text)">2.1–2.8: Laplace, KB/ROC &amp; DGL</text>
      <text x="450" y="80" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">4 Şerit ROC, Çift Yanlı Simetri, İntegratör</text>
      <text x="450" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">Soru Tipleri KT-5 … KT-8</text>

      <line x1="584" y1="68" x2="612" y2="68" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k0-arr)" />

      <rect x="616" y="18" width="268" height="100" rx="12" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="750" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-amber)">Kapitel 3 (S. 7–10 • 14 Görev)</text>
      <text x="750" y="62" text-anchor="middle" font-size="11.5" fill="var(--text)">3.1–3.14: Fourier-Reihe &amp; FT</text>
      <text x="750" y="80" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">7 Periyodik Sinyal, 10 FT, 3.12 Aperiodik→Periyodik</text>
      <text x="750" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Soru Tipleri KT-9 … KT-12</text>

      <!-- Connector Row 1 -> Row 2 -->
      <path d="M 750 118 L 750 134 L 150 134 L 150 148" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#k0-arr)" />

      <!-- Row 2: Kap 4, Kap 5, Kap 6-7 -->
      <rect x="16" y="150" width="268" height="100" rx="12" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2" />
      <text x="150" y="174" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-green)">Kapitel 4 (S. 11–15 • 19 Görev)</text>
      <text x="150" y="194" text-anchor="middle" font-size="11.5" fill="var(--text)">4.1–4.19: Abtastung, z-Transf., Allpass</text>
      <text x="150" y="212" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">BP Örnekleme, f_A(F), 4.12–4.13 z-Tr, 4.19 Allpass</text>
      <text x="150" y="234" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">Soru Tipleri KT-13 … KT-17</text>

      <line x1="284" y1="200" x2="312" y2="200" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k0-arr)" />

      <rect x="316" y="150" width="268" height="100" rx="12" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="2" />
      <text x="450" y="174" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">Kapitel 5 (S. 16–17 • 6 Görev)</text>
      <text x="450" y="194" text-anchor="middle" font-size="11.5" fill="var(--text)">5.1–5.6: Echo, Ideal TP &amp; Bandpass</text>
      <text x="450" y="212" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">🚀 Sıfırdan Bandpass &amp; Eşdeğer TP (h_T) Köprüsü</text>
      <text x="450" y="234" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-purple)">Soru Tipleri KT-18 … KT-20</text>

      <line x1="584" y1="200" x2="612" y2="200" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k0-arr)" />

      <rect x="616" y="150" width="268" height="100" rx="12" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2" />
      <text x="750" y="174" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-red)">Kapitel 6–7 (S. 18–19 • 7 Görev)</text>
      <text x="750" y="194" text-anchor="middle" font-size="11.5" fill="var(--text)">6.1–6.7: Korrelation, AKF &amp; Stochastik</text>
      <text x="750" y="212" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">🚀 Sıfırdan AKF, Wiener-Lee, PDF/CDF &amp; Gauss Köprüsü</text>
      <text x="750" y="234" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">Soru Tipleri KT-21 … KT-24</text>
    </svg>
  </div>

  <div class="sub-jump" style="margin-top:14px">
    <a href="#k1-1" onclick="goKguSec('sec-k-kap1');return false">📗 Kap. 1 (1.1–1.14)</a>
    <a href="#k2-1" onclick="goKguSec('sec-k-kap2');return false">🔁 Kap. 2 (2.1–2.8)</a>
    <a href="#k3-1" onclick="goKguSec('sec-k-kap3');return false">🌊 Kap. 3 (3.1–3.14)</a>
    <a href="#k4-1" onclick="goKguSec('sec-k-kap4');return false">📡 Kap. 4 (4.1–4.19)</a>
    <a href="#k5-1" onclick="goKguSec('sec-k-kap5');return false">🎛️ Kap. 5 (5.1–5.6)</a>
    <a href="#k6-1" onclick="goKguSec('sec-k-kap67');return false">🎲 Kap. 6–7 (6.1–6.7)</a>
    <a href="#klab-rect-trap" onclick="goKguSec('sec-k-labs-quiz');return false">🧪 4 Canlı Lab &amp; 20-Q Quiz</a>
  </div>
</div>

<!-- OFFICIAL PDF TYPO CATCHES -->
<div class="trap-box">
  <strong>🔍 Resmi KGÜ PDF (28.08.2025) Çözümlerinde Yakalanan 3 Baskı Hatası (Sınavda Yanılma!):</strong>
  <p style="margin-top:6px">Çözümlerin tamamını sıfırdan türetip Python ile sayısal olarak doğrularken resmi çözüm kağıdında (S. 23–56) 3 adet basım/işaret hatası yakaladık — bu portalda hepsi <strong>%100 doğru haliyle</strong> çözüldü ve ilgili görevlerin içinde kırmızı uyarı kutusuyla işaretlendi:</p>
  <ul style="margin:8px 0 0 18px">
    <li><strong>KGÜ 2.3 (Çözüm S. 28 / PDF s. 34):</strong> Paydada \(p^2 + 7s + 12\) yazılmış; doğru Laplace değişkeni \(p^2 + 7p + 12 = (p+3)(p+4)\) olmalıdır.</li>
    <li><strong>KGÜ 4.13(c) (Çözüm S. 47 / PDF s. 53):</strong> Ters \(z\)-dönüşümünde \(-\left(-\frac{1}{2}\right)^{n+1}\) yazılmış; oysa kutup \(z_P = +\frac{1}{2}\) olduğundan doğru terim \(-\left(\frac{1}{2}\right)^{n+1}\varepsilon(-n-2)\) (veya eşdeğeri \(-\left(\frac{1}{2}\right)^n \varepsilon(-n-1)\) kaydırmasına göre pozitif tabanlı \(+\frac{1}{2}\)) olmalıdır.</li>
    <li><strong>KGÜ 4.17(c)(ii) (Çözüm S. 50 / PDF s. 56):</strong> \(1 - \frac{5}{2}z + z^2 = \left(z - \frac{1}{2}\right)(z - 2)\) polinomunun sıfırları resmi kağıtta yanlışlıkla \(-\frac{1}{2}\) ve \(-2\) yazılmış; oysa gerçek kökler <strong>\(z_{N1} = +\frac{1}{2}\) ve \(z_{N2} = +2\)</strong>’dir (yerine koyunca \(1 - \frac{5}{2}\cdot 2 + 4 = 0\))!</li>
  </ul>
</div>

<!-- 24 QUESTION TYPES MASTER INDEX -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📋 24 KGÜ Soru Tipi &amp; Tek Tıkla Çözüm Tarifi Dizini (KT-1 … KT-24)</div>
      <div style="font-size:13px;color:var(--text-muted)">Her soru tipinin kendine ait adım adım <em>Çözüm Tarifi (Rezept)</em> ve 3 ipuçlu özgün pratik kartı vardır</div>
    </div>
    <span class="slide-badge">24 SORU TİPİ • 68 GÖREV</span>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Kod</th>
          <th>Kapitel</th>
          <th>Soru Tipi &amp; Tanıma İpucu</th>
          <th>KGÜ Görevleri</th>
          <th>Git</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>KT-1</strong></td><td>Kap. 1</td><td>Zaman Kaydırma, Aynalama, Ölçekleme &amp; Sıfır Bölgesi Analizi</td><td>1.1, 1.3</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap1','k1-1')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-2</strong></td><td>Kap. 1</td><td>Kompleks Sinyalden \(\operatorname{Re}\{s(t)\} = A e^{-at}\cos(\omega t+\varphi)\) Çıkarma</td><td>1.2</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap1','k1-2')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-3</strong></td><td>Kap. 1</td><td>LTI Süperpozisyon, Zamanla Değişmezlik &amp; Dirac Ölçekleme</td><td>1.4, 1.5, 1.9, 1.11</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap1','k1-4')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-4</strong></td><td>Kap. 1</td><td>Faltung (Konvolüsyon): Analitik, Grafik (Yamuk/Üçgen), Impulskamm &amp; Türev/Destek</td><td>1.6, 1.7, 1.8, 1.10, 1.12, 1.13, 1.14</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap1','k1-6')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-5</strong></td><td>Kap. 2</td><td>Laplace Yakınsama Bölgesi (KB/ROC) Şeritleri &amp; Kutup Sınırları</td><td>2.1, 2.2</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap2','k2-1')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-6</strong></td><td>Kap. 2</td><td>\(H(p)\) → Kısmi Kesir (PBZ), Paralel RC Gerçekleme &amp; İntegratör Blok → DGL</td><td>2.3, 2.6</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap2','k2-3')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-7</strong></td><td>Kap. 2</td><td>Çift Yanlı Simetri &amp; Pol-Sıfır Diyagramından \(S(p)\) Sentezi</td><td>2.4, 2.5</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap2','k2-4')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-8</strong></td><td>Kap. 2</td><td>10 Klasik Laplace Dönüşümü (Tek/Çift Yanlı) &amp; DGL’den 3 Farklı \(h(t)\)</td><td>2.7, 2.8</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap2','k2-7')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-9</strong></td><td>Kap. 3</td><td>Çift/Tek Ayrıştırma &amp; Fourier-Reihe (FR) Spektrumundan Zaman Sinyali</td><td>3.1, 3.2, 3.3, 3.4</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap3','k3-1')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-10</strong></td><td>Kap. 3</td><td>7 Periyodik Sinyalin FR Katsayıları &amp; Periyot/Özellik Dönüşümleri</td><td>3.5, 3.7, 3.8</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap3','k3-5')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-11</strong></td><td>Kap. 3</td><td>Periyodik Girişin LTI Filtreden Geçirilmesi &amp; Aperiodik → Periyodik Filtreleme</td><td>3.6, 3.12</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap3','k3-6')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-12</strong></td><td>Kap. 3</td><td>Fourier Dönüşümü (FT): Türev/İntegral Teoremi, Kausal Gerçel Kısmı &amp; 10 Klasik FT</td><td>3.9, 3.10, 3.11, 3.13, 3.14</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap3','k3-9')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-13</strong></td><td>Kap. 4</td><td>Bandpass &amp; Temel Bant Örnekleme, Aliasing Eğrisi \(f_A(F)\), Çarpım/Konvolüsyon Bandı</td><td>4.1, 4.2, 4.3, 4.4, 4.5</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap4','k4-1')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-14</strong></td><td>Kap. 4</td><td>Ayrık Zaman Sinyalleri, Periyodiklik (4.8c \(M=8\)!), Ayrık Faltung &amp; Dekonvolüsyon</td><td>4.6, 4.7, 4.8, 4.9, 4.10</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap4','k4-6')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-15</strong></td><td>Kap. 4</td><td>Ayrık Fourier Dönüşümü (DFT) &amp; 8 Klasik \(z\)-Dönüşümü (PN + Dairesel KB)</td><td>4.11, 4.12</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap4','k4-11')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-16</strong></td><td>Kap. 4</td><td>Ters \(z\)-Dönüşümü (Kausal/Antikausal/Çift Kutup) &amp; \(z\)-Alanında Konvolüsyon</td><td>4.13, 4.14, 4.15</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap4','k4-13')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-17</strong></td><td>Kap. 4</td><td>IIR Kaskad Ayrıştırma, Çift Dizi Ayna Kökleri, Kausalite Derece Testi &amp; Allpass</td><td>4.16, 4.17, 4.18, 4.19</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap4','k4-16')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-18</strong></td><td>Kap. 5</td><td>Yankı (Echo) Sistemi, Kararlılık Sınırı \(|\alpha|&lt;1\) &amp; FIR Ters Sistem (Yankı İptali)</td><td>5.1</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap5','k5-1')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-19</strong></td><td>Kap. 5</td><td>İdeal Alçak Geçiren (TP) Filtreleme, \(\operatorname{si}^2\cos\) Sentezi &amp; Giriş Geri Bulma</td><td>5.2, 5.3, 5.4, 5.5</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap5','k5-2')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-20</strong></td><td>Kap. 5</td><td>İdeal Bandpass Sistem &amp; Eşdeğer Alçak Geçiren (Äquivalentes Tiefpasssystem \(h_T(t)\))</td><td>5.6</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap5','k5-6')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-21</strong></td><td>Kap. 6–7</td><td>Toplam Sinyalin Enerjisi/Gücü &amp; Çapraz Korelasyon (KKF) ile Çift-Dirac AKF/ESD</td><td>6.1, 6.2</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap67','k6-1')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-22</strong></td><td>Kap. 6–7</td><td>Beyaz Gürültünün (Weißes Rauschen) İntegratörden Geçişi &amp; Çıkış Gücü \(E\{g^2(T)\}\)</td><td>6.3</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap67','k6-3')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-23</strong></td><td>Kap. 6–7</td><td>Wahrscheinlichkeitsdichte (PDF) \(p_s(x)\), Verteilungsfunktion (CDF) \(P_s(x)\), Momentler &amp; PDF Konvolüsyonu</td><td>6.4, 6.5, 6.6</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap67','k6-4')">Aç ▶</button></td></tr>
        <tr><td><strong>KT-24</strong></td><td>Kap. 6–7</td><td>Gauss Süreci AKF/LDS Analizi, \(m_s, \sigma_s^2, L_s\) &amp; Wiener-Lee Filtre Çıkış AKF’si</td><td>6.7</td><td><button type="button" class="step-btn" onclick="goKguSec('sec-k-kap67','k6-7')">Aç ▶</button></td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ABBREVIATIONS GLOSSARY -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🔤 KGÜ Kısaltma &amp; Sembol Sözlüğü (32 Temel Kısaltma — Filtrelenebilir)</div>
      <div style="font-size:13px;color:var(--text-muted)">Hiçbir kısaltmayı ezberlemeden, Almanca tam açılımı ve Türkçe anlamıyla anında gör</div>
    </div>
    <input type="search" id="abbrFilter" class="sidebar-search" style="width:240px;margin:0" placeholder="🔍 Kısaltma veya terim ara..." />
  </div>
  <div class="abbr-grid" id="abbrGrid">
    <div class="abbr-chip"><strong>KGÜ</strong><span><em>Kleingruppenübung</em> — Küçük grup alıştırması</span></div>
    <div class="abbr-chip"><strong>IENT</strong><span><em>Institut für Nachrichtentechnik</em> — RWTH İletişim Tekniği Enstitüsü</span></div>
    <div class="abbr-chip"><strong>LTI</strong><span><em>Linear Time-Invariant</em> — Lineer ve zamanla değişmez sürekli sistem</span></div>
    <div class="abbr-chip"><strong>LSI</strong><span><em>Linear Shift-Invariant</em> — Lineer ve kaymayla değişmez ayrık sistem</span></div>
    <div class="abbr-chip"><strong>BIBO</strong><span><em>Bounded Input, Bounded Output</em> — Sınırlı girişe sınırlı çıkış kararlılığı</span></div>
    <div class="abbr-chip"><strong>KB / ROC</strong><span><em>Konvergenzbereich / Region of Convergence</em> — Yakınsama bölgesi</span></div>
    <div class="abbr-chip"><strong>PBZ</strong><span><em>Partialbruchzerlegung</em> — Kısmi kesirlere ayırma</span></div>
    <div class="abbr-chip"><strong>PN</strong><span><em>Pol-Nullstellen-Diagramm</em> — Kutup–sıfır diyagramı</span></div>
    <div class="abbr-chip"><strong>DGL</strong><span><em>Differentialgleichung</em> — Diferansiyel denklem</span></div>
    <div class="abbr-chip"><strong>FR</strong><span><em>Fourier-Reihe</em> — Periyodik sinyaller için Fourier serisi (\(S_p(k)\))</span></div>
    <div class="abbr-chip"><strong>FT</strong><span><em>Fourier-Transformation</em> — Sürekli Fourier dönüşümü (\(S(f)\))</span></div>
    <div class="abbr-chip"><strong>DTFT</strong><span><em>Discrete-Time Fourier Transform</em> — Ayrık zaman Fourier dönüşümü</span></div>
    <div class="abbr-chip"><strong>DFT</strong><span><em>Diskrete Fourier-Transformation</em> — Sonlu noktalı ayrık Fourier dönüşümü</span></div>
    <div class="abbr-chip"><strong>FIR</strong><span><em>Finite Impulse Response</em> — Sonlu dürtü yanıtlı ayrık filtre (geri beslemesiz)</span></div>
    <div class="abbr-chip"><strong>IIR</strong><span><em>Infinite Impulse Response</em> — Sonsuz dürtü yanıtlı ayrık filtre (geri beslemeli)</span></div>
    <div class="abbr-chip"><strong>TP</strong><span><em>Tiefpass</em> — Alçak geçiren filtre</span></div>
    <div class="abbr-chip"><strong>HP</strong><span><em>Hochpass</em> — Yüksek geçiren filtre</span></div>
    <div class="abbr-chip"><strong>BP</strong><span><em>Bandpass</em> — Bant geçiren filtre</span></div>
    <div class="abbr-chip"><strong>ÄTP / \(h_T(t)\)</strong><span><em>Äquivalentes Tiefpasssystem</em> — Bandpass’in eşdeğer kompleks alçak geçiren modeli</span></div>
    <div class="abbr-chip"><strong>AP</strong><span><em>Allpass</em> — Tüm frekanslarda genliği sabit (\(|H(f)|=\text{sabit}\)) faz kaydırıcı</span></div>
    <div class="abbr-chip"><strong>AKF / \(\varphi_{ss}(\tau)\)</strong><span><em>Autokorrelationsfunktion</em> — Öz-korelasyon fonksiyonu</span></div>
    <div class="abbr-chip"><strong>KKF / \(\varphi_{12}(\tau)\)</strong><span><em>Kreuzkorrelationsfunktion</em> — Çapraz korelasyon fonksiyonu</span></div>
    <div class="abbr-chip"><strong>AKoF / \(\mu_{ss}(\tau)\)</strong><span><em>Autokovarianzfunktion</em> — Öz-kovaryans fonksiyonu (\(\varphi_{ss}(\tau) - m_s^2\))</span></div>
    <div class="abbr-chip"><strong>ESD / \(\Phi^E(f)\)</strong><span><em>Energiedichtespektrum</em> — Enerji yoğunluk spektrumu (\(|S(f)|^2\))</span></div>
    <div class="abbr-chip"><strong>LDS / \(\Phi_{ss}(f)\)</strong><span><em>Leistungsdichtespektrum</em> — Güç yoğunluk spektrumu (\(\mathcal{F}\{\varphi_{ss}(\tau)\}\))</span></div>
    <div class="abbr-chip"><strong>PDF / \(p_s(x)\)</strong><span><em>Wahrscheinlichkeitsdichtefunktion</em> — Olasılık yoğunluk fonksiyonu (\(\int p_s = 1\))</span></div>
    <div class="abbr-chip"><strong>CDF / \(P_s(x)\)</strong><span><em>Verteilungsfunktion</em> — Kümülatif dağılım fonksiyonu (\(P(s\le x)\))</span></div>
    <div class="abbr-chip"><strong>\(m_s = E\{s\}\)</strong><span><em>Erwartungswert / Mittelwert</em> — Beklenen değer (DC bileşen)</span></div>
    <div class="abbr-chip"><strong>\(\sigma_s^2\)</strong><span><em>Varianz</em> — Varyans (AC gücü: \(L_s - m_s^2\))</span></div>
    <div class="abbr-chip"><strong>\(L_s = E\{s^2\}\)</strong><span><em>Mittlere Leistung</em> — Toplam ortalama güç (\(\varphi_{ss}(0) = m_s^2 + \sigma_s^2\))</span></div>
    <div class="abbr-chip"><strong>NRZ</strong><span><em>Non-Return-to-Zero</em> — Sıfıra dönmeyen ikili darbe kodlaması (KGÜ 6.6)</span></div>
    <div class="abbr-chip"><strong>\(\circ\text{—}\bullet\)</strong><span><em>Korrespondenz</em> — Zaman alanı ↔ Dönüşüm alanı (Laplace/Fourier/\(z\)) çifti</span></div>
  </div>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end">
  <button type="button" class="done-toggle" data-done="sec-k-overview">✓ KGÜ Yol Haritasını İnceledim</button>
</div>
`;
