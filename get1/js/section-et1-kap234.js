window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET1 KAPITEL 02: SI-EINHEITEN, RECHNEN MIT EINHEITEN, TERMINI (AUFGABEN 1–3)
============================================================================ */
window.SECTIONS['sec-et-kap2'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">⚡ ET1 • Kapitel 02 (Sayfa 2–7)</span>
    <span class="hero-tag">📏 Aufgaben 1, 2, 3 Eksiksiz</span>
    <span class="hero-tag">🗣️ Termini Technici & Boyut Analizi</span>
  </div>
  <h1>ET1 — Kapitel 02: SI-Einheiten, Birim Hesabı & Termini Technici</h1>
  <p>Elektroteknikte tüm hesapların temeli: SI birim sistemi, birim önekleri (f'den G'ye), boyut analizi tuzakları, hesap makinesiz sadeleştirme teknikleri ve RWTH elektroteknik dili.</p>
</div>

<!-- KONU ANLATIMI -->
<div class="card">
  <div class="card-header">
    <div><div class="card-title">📚 Konu Anlatımı — SI Sistemi, Önekler & Boyut Analizi</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">Teori • Kap. 02</span>
      <button class="done-toggle" data-done="sec-et-kap2">☐ Tamamlandı</button>
    </div>
  </div>
  <p><strong>SI (Système international d’unités)</strong> dünya çapında standartlaştırılmış, <strong>7 temel büyüklük</strong> üzerine kurulu tutarlı (kohärent — fazladan dönüştürme katsayısı olmadan) metrik birim sistemidir. Tüm elektriksel birimler (V, Ω, F, W, C, H, Wb, T) yalnızca bu 7 temel birimin çarpım/bölümüyle yazılabilir!</p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Önek</th><th>Atto (a)</th><th>Femto (f)</th><th>Piko (p)</th><th>Nano (n)</th><th>Mikro (µ)</th><th>Milli (m)</th><th>Kilo (k)</th><th>Mega (M)</th><th>Giga (G)</th><th>Tera (T)</th></tr></thead>
      <tbody><tr><td><strong>Kuvvet</strong></td><td>\(10^{-18}\)</td><td>\(10^{-15}\)</td><td>\(10^{-12}\)</td><td>\(10^{-9}\)</td><td>\(10^{-6}\)</td><td>\(10^{-3}\)</td><td>\(10^{3}\)</td><td>\(10^{6}\)</td><td>\(10^{9}\)</td><td>\(10^{12}\)</td></tr></tbody>
    </table>
  </div>
  <div class="callout warn">
    <div class="callout-title">⚠️ Birim Hesabında 4 Altın Kural</div>
    <ol style="margin-bottom:0">
      <li><strong>Önek birimin parçasıdır ve üs alırken o da üssü alır!</strong> \((125\,\text{kA})^2 = 125^2 \cdot (10^3)^2\,\text{A}^2 = 15625\cdot 10^6\,\text{A}^2\).</li>
      <li><strong>Toplama/çıkarma yalnız AYNI boyuttaki birimlerde yapılır!</strong> Farklı birimleri toplayamazsın; aynı boyutta ama farklı önekteyse önce aynı öneke çevir!</li>
      <li><strong>\(\text{kg}\) zaten \(10^3\,\text{g}\) içerir!</strong> Dolayısıyla \(1\,\text{Mg} = 10^6\,\text{g} = 10^3\,\text{kg}\) (asla \(10^6\,\text{kg}\) değil!).</li>
      <li><strong>Ters hacim dönüşümü:</strong> \(1\,\text{m}^3 = (10^2\,\text{cm})^3 = 10^6\,\text{cm}^3 \;\Longrightarrow\; 1\,\text{m}^{-3} = \mathbf{10^{-6}\,\text{cm}^{-3}}\).</li>
    </ol>
  </div>
</div>

<!-- AUFGABE 1 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 1: SI-Einheiten (Sayfa 2–3)</div>
    <span class="slide-badge">A. 1.1 – 1.3</span>
  </div>
  <p><strong>1.1. SI nedir?</strong> Uluslararası Birimler Sistemi (<em>Système international d’unités</em>); fiziksel büyüklüklerin ölçülmesi için 7 temel birim ve doğa sabitlerine dayanan, bilimde ve mühendislikte evrensel olarak kabul edilen tutarlı birim sistemidir.</p>
  <p><strong>1.2. 7 Temel Büyüklük (Basisgrößen) ve Temel Birimleri (Basiseinheiten):</strong></p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>#</th><th>Basisgröße (Temel Büyüklük)</th><th>Sembol</th><th>Basiseinheit (Temel Birim)</th><th>Kısaltma</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Länge (Uzunluk)</td><td>\(l\)</td><td>Meter</td><td>\(\text{m}\)</td></tr>
        <tr><td>2</td><td>Masse (Kütle)</td><td>\(m\)</td><td>Kilogramm</td><td>\(\text{kg}\)</td></tr>
        <tr><td>3</td><td>Zeit (Zaman)</td><td>\(t\)</td><td>Sekunde</td><td>\(\text{s}\)</td></tr>
        <tr><td>4</td><td>Elektrische Stromstärke (Elektrik Akımı)</td><td>\(I\)</td><td>Ampere</td><td>\(\text{A}\)</td></tr>
        <tr><td>5</td><td>Thermodynamische Temperatur (Sıcaklık)</td><td>\(T\)</td><td>Kelvin</td><td>\(\text{K}\)</td></tr>
        <tr><td>6</td><td>Stoffmenge (Madde Miktarı)</td><td>\(n\)</td><td>Mol</td><td>\(\text{mol}\)</td></tr>
        <tr><td>7</td><td>Lichtstärke (Işık Şiddeti)</td><td>\(I_v\)</td><td>Candela</td><td>\(\text{cd}\)</td></tr>
      </tbody>
    </table>
  </div>

  <p><strong>1.3. Eksiksiz SI-Einheiten Tablosu (Sayfa 3 — Tüm Boşluklar Dolduruldu & Türetme Mantığıyla!):</strong></p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Größe</th><th>Sembol</th><th>SI-Einheit</th><th>SI-Basiseinheiten (Temel Birimlerle)</th><th>Diğer SI Birimleri (Pratik Merkhilfe!)</th></tr></thead>
      <tbody>
        <tr><td><strong>Kraft (Kuvvet)</strong></td><td>\(F\)</td><td>Newton, \(\text{N}\)</td><td>\(1\,\text{N} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}\)</td><td>(\(F = m\cdot a\))</td></tr>
        <tr><td><strong>Energie / Arbeit</strong></td><td>\(W\)</td><td>Joule, \(\text{J}\)</td><td>\(1\,\text{J} = 1\,\frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}\)</td><td>\(= 1\,\text{N}\cdot\text{m} = 1\,\text{W}\cdot\text{s} = 1\,\text{V}\cdot\text{A}\cdot\text{s}\)</td></tr>
        <tr><td><strong>Leistung (Güç)</strong></td><td>\(P\)</td><td>Watt, \(\text{W}\)</td><td>\(1\,\text{W} = 1\,\frac{\text{kg}\cdot\text{m}^2}{\text{s}^3}\)</td><td>\(= 1\,\frac{\text{J}}{\text{s}} = 1\,\frac{\text{N}\cdot\text{m}}{\text{s}} = 1\,\text{V}\cdot\text{A}\)</td></tr>
        <tr><td><strong>Druck (Basınç)</strong></td><td>\(p\)</td><td>Pascal, \(\text{Pa}\)</td><td>\(1\,\text{Pa} = 1\,\frac{\text{kg}}{\text{m}\cdot\text{s}^2}\)</td><td>\(= 1\,\frac{\text{N}}{\text{m}^2}\)</td></tr>
        <tr><td><strong>Ladung (Yük)</strong></td><td>\(Q\)</td><td>Coulomb, \(\text{C}\)</td><td>\(1\,\text{C} = 1\,\text{A}\cdot\text{s}\)</td><td>(\(Q = I\cdot t\))</td></tr>
        <tr><td><strong>Spannung (Gerilim)</strong></td><td>\(U\)</td><td>Volt, \(\text{V}\)</td><td>\(1\,\text{V} = 1\,\frac{\text{kg}\cdot\text{m}^2}{\text{s}^3\cdot\text{A}}\)</td><td>\(= 1\,\frac{\text{W}}{\text{A}} = 1\,\frac{\text{J}}{\text{C}}\)</td></tr>
        <tr><td><strong>Widerstand (Direnç)</strong></td><td>\(R\)</td><td>Ohm, \(\Omega\)</td><td>\(1\,\Omega = 1\,\frac{\text{kg}\cdot\text{m}^2}{\text{s}^3\cdot\text{A}^2}\)</td><td>\(= 1\,\frac{\text{V}}{\text{A}}\)</td></tr>
        <tr><td><strong>Kapazität (Sığa)</strong></td><td>\(C\)</td><td>Farad, \(\text{F}\)</td><td>\(1\,\text{F} = 1\,\frac{\text{A}^2\cdot\text{s}^4}{\text{kg}\cdot\text{m}^2}\)</td><td>\(= 1\,\frac{\text{C}}{\text{V}} = 1\,\frac{\text{A}\cdot\text{s}}{\text{V}}\)</td></tr>
        <tr><td><strong>Induktivität</strong></td><td>\(L\)</td><td>Henry, \(\text{H}\)</td><td>\(1\,\text{H} = 1\,\frac{\text{kg}\cdot\text{m}^2}{\text{s}^2\cdot\text{A}^2}\)</td><td>\(= 1\,\frac{\text{V}\cdot\text{s}}{\text{A}} = 1\,\frac{\text{Wb}}{\text{A}}\)</td></tr>
        <tr><td><strong>magn. Fluss</strong></td><td>\(\Phi\)</td><td>Weber, \(\text{Wb}\)</td><td>\(1\,\text{Wb} = 1\,\frac{\text{kg}\cdot\text{m}^2}{\text{s}^2\cdot\text{A}}\)</td><td>\(= 1\,\text{V}\cdot\text{s}\)</td></tr>
        <tr><td><strong>magn. Induktion</strong></td><td>\(B\)</td><td>Tesla, \(\text{T}\)</td><td>\(1\,\text{T} = 1\,\frac{\text{kg}}{\text{s}^2\cdot\text{A}}\)</td><td>\(= 1\,\frac{\text{V}\cdot\text{s}}{\text{m}^2} = 1\,\frac{\text{Wb}}{\text{m}^2}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- AUFGABE 2 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 2: Rechnen mit Einheiten (Sayfa 4–5 — Tüm 9 Soru Eksiksiz!)</div>
    <span class="slide-badge">A. 2.1 – 2.9</span>
  </div>

  <div class="formula-box">
    <p><strong>2.1.</strong> \(\displaystyle \frac{1\,\text{kV}}{5\,\text{nV}} = \frac{1\cdot 10^{3}\,\cancel{\text{V}}}{5\cdot 10^{-9}\,\cancel{\text{V}}} = \frac{1}{5}\cdot 10^{3-(-9)} = 0{,}2\cdot 10^{12} = \mathbf{2\cdot 10^{11}}\)<br>
    <em>⚠️ DİKKAT:</em> Volt birimi sadeleşti! Sonuç <strong>boyutsuz</strong> bir sayıdır; asla "200 G" yazma (birim olmadan önek yazılmaz!).</p>

    <p><strong>2.2.</strong> \(\displaystyle \frac{99\,\text{mV}}{33\,\text{nA}} = \frac{99\cdot 10^{-3}\,\text{V}}{33\cdot 10^{-9}\,\text{A}} = 3\cdot 10^{-3-(-9)}\,\frac{\text{V}}{\text{A}} = 3\cdot 10^{6}\,\Omega = \mathbf{3\,\text{M}\Omega}\)</p>

    <p><strong>2.3.</strong> \(\displaystyle 300\,\text{fF}\cdot 200\,\mu\text{V} = (300\cdot 10^{-15}\,\tfrac{\text{C}}{\text{V}})\cdot(200\cdot 10^{-6}\,\text{V}) = 60\,000\cdot 10^{-21}\,\text{C} = 60\cdot 10^{-18}\,\text{C} = \mathbf{60\,\text{aC}}\) (veya \(0{,}06\,\text{fC}\))<br>
    <em>(Hatırla: \(Q = C\cdot U \Rightarrow 1\,\text{F}\cdot 1\,\text{V} = 1\,\text{C}\)!)</em></p>

    <p><strong>2.4.</strong> \(\displaystyle (125\,\text{kA})^2 \cdot 25\,\text{m}\Omega = (125\cdot 10^3\,\text{A})^2 \cdot (25\cdot 10^{-3}\,\tfrac{\text{V}}{\text{A}}) = 15\,625\cdot 10^6\,\text{A}^2 \cdot 25\cdot 10^{-3}\,\frac{\text{V}}{\text{A}} = 390\,625\cdot 10^3\,\text{V}\cdot\text{A} = \mathbf{390{,}625\,\text{MW}}\)</p>

    <p><strong>2.5.</strong> \(\displaystyle P = 33\,\text{kW} + 17\,\text{mW} = 33\,000\,\text{W} + 0{,}017\,\text{W} = \mathbf{33\,000{,}017\,\text{W}} = \mathbf{33{,}000017\,\text{kW}}\)</p>

    <p><strong>2.6.</strong> \(\displaystyle 1\,\text{N}\cdot 1\,\text{C} + 1\,\text{Wb}\cdot 3\,\text{s}\)<br>
    Önce her terimi SI temel birimlerine açalım:<br>
    • 1. Terim: \(1\,\text{N}\cdot 1\,\text{C} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}\cdot 1\,\text{A}\cdot\text{s} = 1\,\frac{\text{kg}\cdot\text{m}\cdot\text{A}}{\text{s}}\)<br>
    • 2. Terim: \(1\,\text{Wb}\cdot 3\,\text{s} = 3\,\frac{\text{kg}\cdot\text{m}^2}{\text{s}^2\cdot\text{A}}\cdot\text{s} = 3\,\frac{\text{kg}\cdot\text{m}^2}{\text{s}\cdot\text{A}}\)<br>
    <strong>🚨 SONUÇ: TOPLANAMAZ (Nicht addierbar)!</strong> İki terimin fiziksel birimleri tamamen farklıdır (elma ile armut toplanmaz!). Klasik Prof. Sauer tuzağı!</p>

    <p><strong>2.7.</strong> Verilenler: \(s = 23{,}809\,\text{mm} = 23{,}809\cdot 10^{-3}\,\text{m}\), \(B = 1414\,\text{mT} = 1{,}414\,\text{T}\), \(F = 1\,\text{N}\), \(\alpha = 45^\circ\).<br>
    \(F = I\cdot s\cdot B\cdot \sin(\alpha) \;\Longrightarrow\; I = \dfrac{F}{s\cdot B\cdot \sin(\alpha)}\)<br>
    Birim kontrolü: \(\dfrac{\text{N}}{\text{m}\cdot\text{T}} = \dfrac{\text{kg}\cdot\text{m}/\text{s}^2}{\text{m}\cdot(\text{kg}/(\text{s}^2\cdot\text{A}))} = \text{A}\) ✓!<br>
    \[ I = \frac{1\,\text{N}}{23{,}809\cdot 10^{-3}\,\text{m}\cdot 1{,}414\,\text{T}\cdot \sin(45^\circ)} = \frac{1}{0{,}023809 \cdot \underbrace{1{,}414\cdot 0{,}7071}_{\approx 1{,}000}} \approx \mathbf{42{,}01\,\text{A} \approx 42\,\text{A}} \]
    <em>(İpucu: \(1{,}414 \approx \sqrt{2}\) ve \(\sin(45^\circ)=\frac{\sqrt{2}}{2}\) olduğu için \(B\cdot\sin(45^\circ)\approx 1\,\text{T}\) olur!)</em></p>
  </div>

  <div class="formula-box">
    <p><strong>2.8. Hesap Makinesiz Hesaplama (Sayfa 5 — Efsanevi Tuzak Soru!):</strong></p>
    \[ P = \underbrace{0{,}03\,\text{kV}\cdot 33\,333\,\mu\text{A}}_{P_1} + \underbrace{(250\,\text{mA})^2 \cdot 16\cdot 10^{-3}\,\text{Mg}\,\text{m}^2\,\text{s}^{-3}\,\text{A}^{-2}}_{P_2} + \underbrace{(20\cdot 10^4\,\text{mV})^2 / (0{,}4\cdot 10^{-5}\,\text{G}\Omega)}_{P_3} \]
    <ul>
      <li><strong>\(P_1\):</strong> \(0{,}03\cdot 10^3\,\text{V} = 30\,\text{V}\). \(33\,333\cdot 10^{-6}\,\text{A} = 0{,}033333\,\text{A} \approx \frac{1}{30}\,\text{A}\).<br>
      \(\Rightarrow P_1 = 30\,\text{V}\cdot 0{,}033333\,\text{A} = 0{,}99999\,\text{W} \approx \mathbf{1\,\text{W}}\).</li>
      <li><strong>\(P_2\) (BÜYÜK <code>Mg</code> TUZAĞI!):</strong> \(1\,\text{Mg} = 10^6\,\text{g} = 10^3\,\text{kg}\)!<br>
      Öyleyse \(16\cdot 10^{-3}\,\text{Mg} = 16\cdot 10^{-3}\cdot 10^3\,\text{kg} = \mathbf{16\,\text{kg}}\)!<br>
      Birim: \(\text{kg}\cdot\text{m}^2\cdot\text{s}^{-3}\cdot\text{A}^{-2} = \mathbf{\Omega}\) (Tablo 1.3'ten!). Yani direnç \(R = 16\,\Omega\)!<br>
      Akım: \(250\,\text{mA} = 0{,}25\,\text{A} = \frac{1}{4}\,\text{A} \Rightarrow (250\,\text{mA})^2 = \frac{1}{16}\,\text{A}^2\).<br>
      \(\Rightarrow P_2 = \frac{1}{16}\,\text{A}^2 \cdot 16\,\Omega = \mathbf{1\,\text{W}}\)!</li>
      <li><strong>\(P_3\):</strong> Gerilim \(U = 20\cdot 10^4\cdot 10^{-3}\,\text{V} = 200\,\text{V} \Rightarrow U^2 = 40\,000\,\text{V}^2 = 4\cdot 10^4\,\text{V}^2\).<br>
      Direnç \(R = 0{,}4\cdot 10^{-5}\cdot 10^9\,\Omega = 0{,}4\cdot 10^4\,\Omega = 4\cdot 10^3\,\Omega\).<br>
      \(\Rightarrow P_3 = \dfrac{4\cdot 10^4\,\text{V}^2}{4\cdot 10^3\,\Omega} = \mathbf{10\,\text{W}}\)!</li>
      <li><strong>TOPLAM:</strong> \(P = 1\,\text{W} + 1\,\text{W} + 10\,\text{W} = \mathbf{12\,\text{W}}\) (Kesin: \(11{,}99999\,\text{W}\))!</li>
    </ul>
  </div>

  <div class="formula-box">
    <p><strong>2.9. Silizium pn-Übergang — Raumladungszone \(l_n\) (Sayfa 5 — Birim Uyumlama Şaheseri!):</strong></p>
    <p><strong>1. Adım — TÜM BİRİMLERİ \(\text{cm}\) SİSTEMİNE ÇEVİR!</strong> (Çünkü \(n_i, N_A, \varepsilon_0\) zaten \(\text{cm}\) cinsinden, sadece \(N_D\) \(\text{m}^{-3}\) verilmiş!)</p>
    \[ N_D = 1\cdot 10^{22}\,\text{m}^{-3} = 1\cdot 10^{22}\cdot (10^2\,\text{cm})^{-3} = 1\cdot 10^{22}\cdot 10^{-6}\,\text{cm}^{-3} = \mathbf{1\cdot 10^{16}\,\text{cm}^{-3}} \]
    <em>(Not: \(N_A = 1\cdot 10^{18}\,\text{cm}^{-3}\), \(n_i = 1\cdot 10^{10}\,\text{cm}^{-3}\), \(\varepsilon_0 = 8{,}854\cdot 10^{-14}\,\frac{\text{A}\cdot\text{s}}{\text{V}\cdot\text{cm}}\), \(\varepsilon_{\text{Si}} = \varepsilon_r = 11{,}7\), \(q = 1{,}602\cdot 10^{-19}\,\text{A}\cdot\text{s}\), \(U_T = 25\cdot 10^{-3}\,\text{V}\), \(U = 0\,\text{V}\).)</em>

    <p><strong>2. Adım — Diffusionsspannung \(U_D\):</strong></p>
    \[ U_D = U_T \ln\!\left(\frac{N_A N_D}{n_i^2}\right) = 25\cdot 10^{-3}\,\text{V} \cdot \ln\!\left(\frac{10^{18}\,\text{cm}^{-3}\cdot 10^{16}\,\text{cm}^{-3}}{(10^{10}\,\text{cm}^{-3})^2}\right) = 0{,}025\,\text{V}\cdot \ln(10^{14}) \]
    \[ U_D = 0{,}025\,\text{V}\cdot (14\cdot\ln 10) = 0{,}025\cdot 32{,}23619\,\text{V} \approx \mathbf{0{,}8059\,\text{V}} \]

    <p><strong>3. Adım — RLZ Uzunluğu \(l_n\) (Birim kontrolü dahil!):</strong></p>
    Önce parantez içi: \(\frac{1}{N_A} + \frac{1}{N_D} = \frac{1}{10^{18}} + \frac{1}{10^{16}} = 1{,}01\cdot 10^{-16}\,\text{cm}^3\).<br>
    Pay: \(2\cdot 8{,}854\cdot 10^{-14}\,\frac{\text{As}}{\text{V}\cdot\text{cm}} \cdot 11{,}7 \cdot 0{,}805905\,\text{V} = 1{,}66970\cdot 10^{-12}\,\frac{\text{As}}{\text{cm}}\).<br>
    Payda: \(1{,}602\cdot 10^{-19}\,\text{As}\cdot 1{,}01\cdot 10^{-16}\,\text{cm}^3 = 1{,}61802\cdot 10^{-35}\,\text{As}\cdot\text{cm}^3\).<br>
    Bölümün birimi: \(\dfrac{\text{As}/\text{cm}}{\text{As}\cdot\text{cm}^3} = \text{cm}^{-4} \xrightarrow{\text{karekök}} \text{cm}^{-2} \xrightarrow{\cdot \frac{1}{N_D} = \text{cm}^3} \mathbf{\text{cm}}\) ✓!<br>
    \[ l_n = \frac{1}{10^{16}\,\text{cm}^{-3}}\left[\frac{1{,}66970\cdot 10^{-12}}{1{,}61802\cdot 10^{-35}}\right]^{1/2} = 10^{-16}\cdot\sqrt{1{,}03194\cdot 10^{23}}\,\text{cm} = 10^{-16}\cdot 3{,}2124\cdot 10^{11}\,\text{cm} \]
    \[ l_n = \mathbf{3{,}212\cdot 10^{-5}\,\text{cm} = 0{,}3212\,\mu\text{m} = 321{,}2\,\text{nm}} \]
  </div>
</div>

<!-- AUFGABE 3 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 3: Termini Technici — Elektroteknik Dili (Sayfa 6–7 Eksiksiz!)</div>
    <span class="slide-badge">A. 3.1 – 3.6</span>
  </div>
  <div class="grid-2">
    <div class="step-card">
      <h4 style="margin-top:0">3.1. Elektrischer Strom</h4>
      <ul style="list-style:none;margin-left:0">
        <li>✅ <strong>Doğru:</strong> André-Marie Ampère Fransız fizikçi ve matematikçiydi.</li>
        <li>✅ <strong>Doğru:</strong> Akımın SI birimi onun adıyla anılır.</li>
        <li>❌ <strong>Yanlış:</strong> SI birimi Almanca/SI'da aksansız <strong>Ampere</strong> yazılır!</li>
        <li>❌ <strong>Yanlış:</strong> <em>"Stromabfall"</em> YANLIŞTIR! Akım düşmez, akar!</li>
        <li>✅ <strong>Doğru:</strong> <em>"Stromfluss durch ein Bauteil"</em> kısaca "Strom" denir.</li>
      </ul>
      <h4>3.2. Elektrische Spannung</h4>
      <ul style="list-style:none;margin-left:0">
        <li>✅ <strong>Doğru:</strong> Alessandro Volta İtalyan fizikçiydi.</li>
        <li>✅ <strong>Doğru:</strong> Gerilimin SI birimi Volt onun adıyla anılır.</li>
        <li>❌ <strong>Yanlış:</strong> \(U\) tam da <em>Unterschied</em> (iki potansiyel arasındaki fark!) olarak yorumlanır!</li>
        <li>✅ <strong>Doğru:</strong> İngilizcedeki \(V\) sembolü Volt biriminden gelir.</li>
        <li>❌ <strong>Yanlış:</strong> <em>"Spannungsfluss"</em> YANLIŞTIR! Gerilim akmaz, düşer / uygulanır!</li>
      </ul>
      <h4>3.3. Widerstand und Leitwert</h4>
      <ul style="list-style:none;margin-left:0">
        <li>✅ <strong>Doğru:</strong> Georg Simon Ohm Alman fizikçi ve matematikçiydi.</li>
        <li>✅ <strong>Doğru:</strong> Direncin birimi Ohm onun adıyla anılır.</li>
        <li>✅ <strong>Doğru:</strong> Siemens, Ernst Werner Siemens'ten gelir.</li>
        <li>❌ <strong>Yanlış:</strong> Siemens direnç (\(R\)) için değil, <strong>iletkenlik (Leitwert \(G = 1/R\))</strong> içindir!</li>
        <li>✅ <strong>Doğru:</strong> Mho (\(\mho\)), "Ohm"un tersten yazılışıdır ve iletkenliğin eski birimidir.</li>
      </ul>
    </div>
    <div class="step-card">
      <h4 style="margin-top:0">3.4. Elektrische Leistung</h4>
      <ul style="list-style:none;margin-left:0">
        <li>✅ <strong>Doğru:</strong> James Watt İskoç mucit ve makine mühendisiydi.</li>
        <li>✅ <strong>Doğru:</strong> Gücün SI birimi Watt onun adıyla anılır.</li>
        <li>❌ <strong>Yanlış:</strong> Pozitif güç <em>veren (abgibt)</em> iki uçlu tüketici (Verbraucher) değil, <strong>üreteçtir (Erzeuger)</strong>!</li>
        <li>✅ <strong>Doğru:</strong> Akım ve gerilim aynı fazdaysa (VZS'de aynı işaretli) elektrik gücü harcanır (ısıya dönüşür).</li>
      </ul>
      <h4>3.5. Ladung</h4>
      <ul style="list-style:none;margin-left:0">
        <li>❌ <strong>Yanlış:</strong> <em>"Fällt ... ein Strom ab"</em> ifadesi YANLIŞTIR (akım düşmez, akar!).</li>
        <li>✅ <strong>Doğru:</strong> Sabit \(I\) akımı \(t\) süresince akarsa \(Q = I\cdot t\) yük taşınır.</li>
        <li>✅ <strong>Doğru:</strong> \(1\,\text{C} = 1\,\text{A}\cdot\text{s}\).</li>
        <li>❌ <strong>Yanlış:</strong> \(\text{C} \leftrightarrow \text{Ah}\) dönüşümü <strong>mümkündür</strong>: \(1\,\text{Ah} = 3600\,\text{A}\cdot\text{s} = 3600\,\text{C}\)!</li>
        <li>❌ <strong>Yanlış:</strong> E-Bike akülerindeki \(\text{Wh}\) (enerji!) gerilimden bağımsız enerji kıyaslaması sağladığı için <strong>çok yararlıdır</strong>!</li>
      </ul>
      <h4>3.6. Strom oder Spannung?</h4>
      <ul style="list-style:none;margin-left:0">
        <li>✅ <strong>Doğru:</strong> Avukatlar ve tur acenteleri sıkça "Stromspannung" der.</li>
        <li>✅ <strong>Doğru:</strong> Bununla gittikleri ülkedeki şebeke gerilimini kastederler.</li>
        <li>✅ <strong>Doğru:</strong> <strong>Elektroteknikçiler bu kelimeyi ASLA KULLANMAZ!</strong></li>
      </ul>
    </div>
  </div>
</div>
`;

/* ============================================================================
   ET1 KAPITEL 03: ELEKTRISCHES FELD, POTENTIAL & SPANNUNGSTEILER (AUFGABEN 4–7)
============================================================================ */
window.SECTIONS['sec-et-kap3'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">⚡ ET1 • Kapitel 03 (Sayfa 8–12)</span>
    <span class="hero-tag">🔋 Aufgaben 4, 5, 6, 7 Eksiksiz</span>
    <span class="hero-tag">📐 Alan/Eşpotansiyel Çizimleri & Gerilim Bölücü</span>
  </div>
  <h1>ET1 — Kapitel 03: Elektrisches Feld, Potential & Spannungsteiler</h1>
  <p>Elektrik alanı \(\vec{E}\), potansiyel \(\Phi\), gerilim oku kuralı, 3 alan/eşpotansiyel çiziminin detaylı fiziksel analizi, düğüm potansiyeli hesapları ve yüksüz/yüklü gerilim bölücü türetmeleri.</p>
</div>

<!-- KONU ANLATIMI -->
<div class="card">
  <div class="card-header">
    <div><div class="card-title">📚 Konu Anlatımı — Elektrik Alanı, Potansiyel & Gerilim Oku Kuralı</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">Teori • Kap. 03</span>
      <button class="done-toggle" data-done="sec-et-kap3">☐ Tamamlandı</button>
    </div>
  </div>
  <div class="grid-2">
    <div class="formula-box">
      <strong>Elektrik Alanı, Kuvvet ve İş:</strong><br>
      • Kuvvet: \(\vec{F} = Q\cdot\vec{E}\) (Mekanikte \(\vec{F}=m\vec{a}\))<br>
      • Potansiyel: \(\Phi(P) = \dfrac{W_{\text{pot}}(P)}{Q}\) (birim pozitif yükün enerjisi, birimi \(\text{V} = \text{J/C}\))<br>
      • Gerilim = Potansiyel Farkı:
      \[ U_{P_1,P_2} = \Phi_{P_1} - \Phi_{P_2} = \int_{P_1}^{P_2} \vec{E}\cdot d\vec{s} \]
      • Homojen alanda: \(U = E\cdot d \iff E = \dfrac{U}{d}\)
    </div>
    <div class="formula-box">
      <strong>RWTH / DIN Gerilim Oku Kuralı (Hayati!):</strong><br>
      Bir gerilim oku \(U_{AB}\) daima <strong>yüksek potansiyelden (\(+\), kuyruk) düşük potansiyele (\(-\), uç)</strong> bakar:<br>
      \[ U_{AB} = \Phi_{\text{kuyruk}} - \Phi_{\text{uç}} = \Phi_A - \Phi_B \]
      • Ok yönünde (kuyruktan uca) ilerlersen: \(\Phi_{\text{yeni}} = \Phi_{\text{eski}} - U\)<br>
      • Oka ters (uçtan kuyruğa) ilerlersen: \(\Phi_{\text{yeni}} = \Phi_{\text{eski}} + U\)<br>
      • <strong>Eşpotansiyel çizgiler</strong> daima alan çizgilerine <strong>DİK (\(90^\circ\))</strong> olur!
    </div>
  </div>
</div>

<!-- AUFGABE 4 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 4: Einführung Potential und Spannung (Sayfa 8–9)</div>
    <span class="slide-badge">A. 4.1 – 4.8</span>
  </div>
  <ol>
    <li><strong>4.1.</strong> Mekanikte Newton'un 2. yasası: \(\vec{F} = m\cdot\vec{a}\) (yerçekiminde \(F = m\cdot g\)). Elektrik alanındaki analog bağıntı: \(\mathbf{\vec{F} = Q\cdot\vec{E}}\).</li>
    <li><strong>4.2.</strong> Mekanikte iş: \(W = \vec{F}\cdot\vec{s}\) (genel: \(W = \int \vec{F}\cdot d\vec{s}\)). Homojen elektrik alanında bir \(Q\) yükünün potansiyel enerjisi: \(\mathbf{W_a = Q\cdot E\cdot s}\) (genel: \(W_a(P) = -\int_{P_0}^{P} Q\vec{E}\cdot d\vec{s}\)).</li>
    <li><strong>4.3. Elektrisches Potential \(\Phi(P)\):</strong> Bir \(Q\) deneme yükünün bir \(P\) noktasında (referans noktası \(P_0\)'a göre) sahip olduğu potansiyel enerjinin yük miktarına oranıdır (yükten bağımsız skaler alan!):
      \[ \Phi(P) = \frac{W_{\text{pot}}(P)}{Q} = -\int_{P_0}^{P} \vec{E}\cdot d\vec{s}, \qquad [\Phi] = \frac{\text{J}}{\text{C}} = \text{V} \]
    </li>
    <li><strong>4.4.</strong> Pozitif \(Q\) yükü yüksek potansiyel \(P_1\)'den düşük potansiyel \(P_2\)'ye (alan yönünde) giderse alan iş yapar ve şu enerji serbest kalır:
      \[ W_{\text{frei}} = Q\cdot(\Phi_{P_1} - \Phi_{P_2}) = Q\cdot U_{P_1,P_2} > 0 \]
    </li>
    <li><strong>4.5.</strong> Pozitif \(Q\) yükünü elektrik alan kuvvetine <strong>karşı</strong> \(P_1\)'den \(P_2\)'ye taşımak için harcanması gereken dış iş:
      \[ W_{1\to 2} = -\int_{P_1}^{P_2} \vec{F}\cdot d\vec{s} = -Q\int_{P_1}^{P_2} \vec{E}\cdot d\vec{s} = Q\cdot(\Phi_{P_2} - \Phi_{P_1}) \]
    </li>
    <li><strong>4.6.</strong> Bir \(Q_E\) nokta yükünün alanı \(E(r) = \dfrac{Q_E}{4\pi\varepsilon_0 r^2}\)'dir. \(Q_1\) yükünü \(r_1\)'den \(r_2\)'ye taşımak için gereken iş (adım adım integral!):
      \[ W_{1\to 2} = -\int_{r_1}^{r_2} \frac{Q_1 Q_E}{4\pi\varepsilon_0 r^2}\,dr = -\frac{Q_1 Q_E}{4\pi\varepsilon_0}\left[-\frac{1}{r}\right]_{r_1}^{r_2} = \frac{Q_1 Q_E}{4\pi\varepsilon_0}\left(\frac{1}{r_2} - \frac{1}{r_1}\right) \]
    </li>
    <li><strong>4.7.</strong> Gerilim, potansiyel ve elektrik alanı bağıntısı:
      \[ U_{P_1,P_2} = \Phi_{P_1} - \Phi_{P_2} = \int_{P_1}^{P_2} \vec{E}\cdot d\vec{s} \qquad (\text{1D'de: } E_x = -\frac{d\Phi}{dx}) \]
    </li>
  </ol>

  <h3>4.8. Alan Çizgileri (Mavi) ve Eşpotansiyel Çizgileri (Turuncu Kesikli) — Sayfa 9 (3 Şekil Tam Analiz!)</h3>
  <div class="diagram-box">
    <svg viewBox="0 0 720 265" width="690" height="254" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="eArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#00549f"/></marker>
      </defs>

      <!-- FIG 1: Point Charge +Q -->
      <rect x="6" y="8" width="215" height="248" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="113" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#152238">1) Nokta Yük +Q</text>
      <!-- Equipotential circles (spacing grows with r since Φ ~ 1/r!) -->
      <circle cx="113" cy="138" r="24" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3"/>
      <circle cx="113" cy="138" r="46" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3"/>
      <circle cx="113" cy="138" r="78" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3"/>
      <!-- Radial field lines -->
      <g stroke="#00549f" stroke-width="1.7" marker-end="url(#eArr)">
        <line x1="113" y1="138" x2="113" y2="52"/><line x1="113" y1="138" x2="113" y2="224"/>
        <line x1="113" y1="138" x2="27" y2="138"/><line x1="113" y1="138" x2="199" y2="138"/>
        <line x1="113" y1="138" x2="53" y2="78"/><line x1="113" y1="138" x2="173" y2="78"/>
        <line x1="113" y1="138" x2="53" y2="198"/><line x1="113" y1="138" x2="173" y2="198"/>
      </g>
      <circle cx="113" cy="138" r="8" fill="#dc2626"/>
      <text x="113" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">+</text>
      <text x="130" y="132" font-size="11.5" font-weight="800" fill="#152238">Q</text>
      <text x="113" y="246" text-anchor="middle" font-size="10" fill="#4b5d78">Eşpotansiyel halkaları dışa doğru seyrekleşir!</text>

      <!-- FIG 2: Parallel Plate Capacitor -->
      <rect x="232" y="8" width="215" height="248" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="339" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#152238">2) Plaka Kondansatör</text>
      <!-- Top & bottom plates -->
      <rect x="264" y="64" width="150" height="16" fill="#fee2e2" stroke="#152238" stroke-width="2"/>
      <text x="339" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">+ + + + + + +</text>
      <rect x="264" y="192" width="150" height="16" fill="#dbeafe" stroke="#152238" stroke-width="2"/>
      <text x="339" y="204" text-anchor="middle" font-size="12" font-weight="800" fill="#00549f">− − − − − − −</text>
      <!-- Uniform field lines + edge fringing -->
      <g stroke="#00549f" stroke-width="1.7" fill="none" marker-end="url(#eArr)">
        <line x1="284" y1="80" x2="284" y2="188"/>
        <line x1="312" y1="80" x2="312" y2="188"/>
        <line x1="340" y1="80" x2="340" y2="188"/>
        <line x1="368" y1="80" x2="368" y2="188"/>
        <line x1="396" y1="80" x2="396" y2="188"/>
        <path d="M266,80 C248,118 248,154 266,188"/>
        <path d="M412,80 C430,118 430,154 412,188"/>
      </g>
      <!-- Equipotential lines (equally spaced inside!) -->
      <g stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3" fill="none">
        <path d="M248,108 Q339,108 430,108"/>
        <path d="M244,136 Q339,136 434,136"/>
        <path d="M248,164 Q339,164 430,164"/>
      </g>
      <text x="339" y="246" text-anchor="middle" font-size="10" fill="#4b5d78">İçte homojen (eşit aralıklı), kenarda dışbükey!</text>

      <!-- FIG 3: 3-Plate 5V / -5V setup -->
      <rect x="458" y="8" width="256" height="248" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="586" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#152238">3) Orta Plaka (0V) & Dış Plakalar (−5V)</text>
      <!-- Plates -->
      <rect x="476" y="64" width="160" height="9" fill="#94a3b8" stroke="#152238" stroke-width="1.6"/>
      <rect x="572" y="132" width="64" height="7" fill="#fca5a5" stroke="#dc2626" stroke-width="1.6"/>
      <rect x="476" y="200" width="160" height="9" fill="#94a3b8" stroke="#152238" stroke-width="1.6"/>
      <!-- Labels -->
      <text x="480" y="58" font-size="10" font-weight="700" fill="#00549f">Φ = −5 V</text>
      <text x="598" y="128" font-size="10" font-weight="800" fill="#dc2626">0 V (+)</text>
      <text x="480" y="222" font-size="10" font-weight="700" fill="#00549f">Φ = −5 V</text>
      <!-- Sources on right -->
      <line x1="636" y1="68" x2="668" y2="68" stroke="#152238" stroke-width="1.5"/>
      <line x1="668" y1="68" x2="668" y2="204" stroke="#152238" stroke-width="1.5"/>
      <line x1="636" y1="135" x2="668" y2="135" stroke="#152238" stroke-width="1.5"/>
      <line x1="636" y1="204" x2="668" y2="204" stroke="#152238" stroke-width="1.5"/>
      <circle cx="668" cy="102" r="12" fill="#fff" stroke="#152238" stroke-width="1.5"/>
      <line x1="668" y1="90" x2="668" y2="114" stroke="#152238" stroke-width="1.5"/>
      <circle cx="668" cy="170" r="12" fill="#fff" stroke="#152238" stroke-width="1.5"/>
      <line x1="668" y1="158" x2="668" y2="182" stroke="#152238" stroke-width="1.5"/>
      <text x="684" y="106" font-size="10" font-weight="700" fill="#152238">↑5V</text>
      <text x="684" y="174" font-size="10" font-weight="700" fill="#152238">↑−5V</text>
      <!-- Field lines FROM middle plate (0V) TO top & bottom (-5V) -->
      <g stroke="#00549f" stroke-width="1.6" fill="none" marker-end="url(#eArr)">
        <line x1="620" y1="132" x2="620" y2="76"/>
        <line x1="598" y1="132" x2="598" y2="76"/>
        <path d="M578,132 C568,108 564,90 562,76"/>
        <path d="M572,135 C538,125 524,100 520,76"/>
        <line x1="620" y1="139" x2="620" y2="196"/>
        <line x1="598" y1="139" x2="598" y2="196"/>
        <path d="M578,139 C568,164 564,182 562,196"/>
        <path d="M572,136 C538,146 524,172 520,196"/>
      </g>
      <!-- Equipotential wraps around middle plate -->
      <g stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,3" fill="none">
        <path d="M636,112 L572,112 C545,112 545,158 572,158 L636,158"/>
        <path d="M636,92 L565,92 C515,92 515,178 565,178 L636,178"/>
      </g>
      <text x="586" y="246" text-anchor="middle" font-size="10" fill="#4b5d78">Sol uçta E ≈ 0! Alan orta plakadan yukarı & aşağı gider!</text>
    </svg>
    <div class="diagram-caption">Aufgabe 4.8 Şekil 3 Kritik Analiz: Orta düğümü Φ=0 V seçersek, üst kaynak oku YUKARI 5 V ⇒ Φ_üst = 0 − 5 = −5 V; alt kaynak oku YUKARI −5 V ⇒ Φ_alt = 0 + (−5) = −5 V! Yani üst ve alt plaka AYNI potansiyeldedir (−5 V), orta plaka (+0 V) daha yüksektir! Sol bölgede ΔΦ = 0 olduğu için alan yoktur; alan çizgileri orta plakadan üst ve alt plakaya çıkar!</div>
  </div>
</div>

<!-- AUFGABE 5 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 5: Potential 2 — Gerilim & Akım Kaynaklı Ağlarda Potansiyel (Sayfa 10)</div>
    <span class="slide-badge">A. 5.1 – 5.2</span>
  </div>

  <div class="grid-2">
    <div class="step-card">
      <h4 style="margin-top:0">5.1. Sadece Gerilim Kaynakları (\(\Phi_0 = 0\,\text{V}\) üst telde!)</h4>
      <div class="diagram-box" style="padding:10px">
        <svg viewBox="0 0 310 215" width="290" height="200" xmlns="http://www.w3.org/2000/svg">
          <rect x="65" y="25" width="180" height="165" fill="none" stroke="#152238" stroke-width="2"/>
          <!-- Ground top -->
          <line x1="155" y1="25" x2="155" y2="38" stroke="#152238" stroke-width="2"/>
          <polygon points="148,38 162,38 155,47" fill="none" stroke="#152238" stroke-width="1.8"/>
          <text x="155" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#00549f">Φ₀ = 0 V</text>
          <!-- Left sources U5(up), U2(down), U1(up) -->
          <circle cx="65" cy="56" r="13" fill="#fff" stroke="#152238" stroke-width="1.8"/><line x1="65" y1="43" x2="65" y2="69" stroke="#152238" stroke-width="1.8"/>
          <text x="84" y="60" font-size="10.5" font-weight="700">↑ U₅=1V</text>
          <circle cx="65" cy="108" r="13" fill="#fff" stroke="#152238" stroke-width="1.8"/><line x1="65" y1="95" x2="65" y2="121" stroke="#152238" stroke-width="1.8"/>
          <text x="84" y="112" font-size="10.5" font-weight="700" fill="#dc2626">↓ U₂=2V</text>
          <circle cx="65" cy="160" r="13" fill="#fff" stroke="#152238" stroke-width="1.8"/><line x1="65" y1="147" x2="65" y2="173" stroke="#152238" stroke-width="1.8"/>
          <text x="84" y="164" font-size="10.5" font-weight="700">↑ U₁=5V</text>
          <!-- Right sources U3(up), U4(up) -->
          <circle cx="245" cy="75" r="13" fill="#fff" stroke="#152238" stroke-width="1.8"/><line x1="245" y1="62" x2="245" y2="88" stroke="#152238" stroke-width="1.8"/>
          <text x="190" y="79" font-size="10.5" font-weight="700">↑ U₃=3V</text>
          <circle cx="245" cy="142" r="13" fill="#fff" stroke="#152238" stroke-width="1.8"/><line x1="245" y1="129" x2="245" y2="155" stroke="#152238" stroke-width="1.8"/>
          <text x="190" y="146" font-size="10.5" font-weight="700">↑ U₄=1V</text>
          <!-- Gray result boxes -->
          <rect x="6" y="14" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="29" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">0 V</text>
          <rect x="6" y="71" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="29" y="86" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">+1 V</text>
          <rect x="6" y="123" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="29" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">−1 V</text>
          <rect x="258" y="14" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="281" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">0 V</text>
          <rect x="258" y="98" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="281" y="113" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">+3 V</text>
          <rect x="258" y="178" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="281" y="193" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">+4 V</text>
        </svg>
      </div>
      <ol style="font-size:13.5px">
        <li>Üst tel (sol-üst & sağ-üst kutu): \(\mathbf{0\,\text{V}}\).</li>
        <li>Sol-orta (\(U_5=1\,\text{V}\) oku YUKARI \(\Rightarrow\) altı üstünden \(+1\,\text{V}\) büyük): \(\Phi = 0 + 1 = \mathbf{+1\,\text{V}}\).</li>
        <li>Sol-alt (\(U_2=2\,\text{V}\) oku AŞAĞI \(\Rightarrow\) altı üstünden \(2\,\text{V}\) küçük): \(\Phi = 1 - 2 = \mathbf{-1\,\text{V}}\).</li>
        <li>Alt tel (\(U_1=5\,\text{V}\) oku YUKARI): \(\Phi_{\text{alt}} = -1 + 5 = \mathbf{+4\,\text{V}}\).</li>
        <li>Sağ-orta (\(U_3=3\,\text{V}\) oku YUKARI): \(\Phi = 0 + 3 = \mathbf{+3\,\text{V}}\).</li>
        <li><strong>KVL Sağlama (Sağ-alt):</strong> \(U_4=1\,\text{V}\) oku YUKARI \(\Rightarrow \Phi_{\text{alt}} = 3 + 1 = \mathbf{+4\,\text{V}}\) ✓! Sol ve sağ koldan gelen alt potansiyel BİREBİR EŞİT!</li>
      </ol>
    </div>

    <div class="step-card">
      <h4 style="margin-top:0">5.2. Akım Kaynağı \(I_1\) ve Direnç \(R_1\) ile (\(\Phi_0=0\,\text{V}\) sol-ortada!)</h4>
      <div class="diagram-box" style="padding:10px">
        <svg viewBox="0 0 320 215" width="300" height="200" xmlns="http://www.w3.org/2000/svg">
          <rect x="65" y="34" width="185" height="156" fill="none" stroke="#152238" stroke-width="2"/>
          <!-- Ground middle-left -->
          <line x1="65" y1="84" x2="40" y2="84" stroke="#152238" stroke-width="2"/>
          <line x1="40" y1="84" x2="40" y2="96" stroke="#152238" stroke-width="2"/>
          <polygon points="34,96 46,96 40,104" fill="none" stroke="#152238" stroke-width="1.8"/>
          <text x="32" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00549f">Φ₀=0V</text>
          <!-- Top I1 and R1 -->
          <circle cx="112" cy="34" r="12" fill="#fff" stroke="#152238" stroke-width="1.8"/><line x1="112" y1="22" x2="112" y2="46" stroke="#152238" stroke-width="1.8"/>
          <text x="112" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">→ I₁=1mA</text>
          <rect x="180" y="27" width="38" height="14" fill="#fff" stroke="#152238" stroke-width="1.8"/>
          <text x="199" y="54" text-anchor="middle" font-size="10" font-weight="700">R₁=1kΩ</text>
          <!-- Left sources -->
          <circle cx="65" cy="59" r="11" fill="#fff" stroke="#152238" stroke-width="1.6"/><line x1="65" y1="48" x2="65" y2="70" stroke="#152238" stroke-width="1.6"/>
          <text x="81" y="63" font-size="9.5" font-weight="700">↑U₅=1V</text>
          <circle cx="65" cy="112" r="11" fill="#fff" stroke="#152238" stroke-width="1.6"/><line x1="65" y1="101" x2="65" y2="123" stroke="#152238" stroke-width="1.6"/>
          <text x="81" y="116" font-size="9.5" font-weight="700" fill="#dc2626">↓U₂=2V</text>
          <circle cx="65" cy="164" r="11" fill="#fff" stroke="#152238" stroke-width="1.6"/><line x1="65" y1="153" x2="65" y2="175" stroke="#152238" stroke-width="1.6"/>
          <text x="81" y="168" font-size="9.5" font-weight="700">↑U₁=5V</text>
          <!-- Right sources -->
          <circle cx="250" cy="84" r="11" fill="#fff" stroke="#152238" stroke-width="1.6"/><line x1="250" y1="73" x2="250" y2="95" stroke="#152238" stroke-width="1.6"/>
          <text x="197" y="88" font-size="9.5" font-weight="700">↑U₃=3V</text>
          <circle cx="250" cy="144" r="11" fill="#fff" stroke="#152238" stroke-width="1.6"/><line x1="250" y1="133" x2="250" y2="155" stroke="#152238" stroke-width="1.6"/>
          <text x="191" y="148" font-size="9.5" font-weight="700" fill="#dc2626">↑U₄=-4V</text>
          <!-- Boxes -->
          <rect x="6" y="23" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="29" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">−1 V</text>
          <rect x="6" y="128" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="29" y="143" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">−2 V</text>
          <rect x="134" y="2" width="44" height="20" rx="4" fill="#fef08a" stroke="#ca8a04"/><text x="156" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#713f12">+5 V</text>
          <rect x="266" y="23" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="289" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">+4 V</text>
          <rect x="266" y="102" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="289" y="117" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">+7 V</text>
          <rect x="266" y="178" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="289" y="193" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">+3 V</text>
        </svg>
      </div>
      <ol style="font-size:13.5px">
        <li><strong>Önce tüm gerilim kaynakları (İpucu!):</strong> \(\Phi_0=0\,\text{V}\)'dan yukarı \(U_5=1\,\text{V}\) (ok YUKARI) \(\Rightarrow \Phi_{\text{sol-üst}} = 0 - 1 = \mathbf{-1\,\text{V}}\).</li>
        <li>Aşağı \(U_2=2\,\text{V}\) (ok AŞAĞI) \(\Rightarrow \Phi_{\text{sol-alt}} = 0 - 2 = \mathbf{-2\,\text{V}}\).</li>
        <li>Aşağı \(U_1=5\,\text{V}\) (ok YUKARI) \(\Rightarrow \Phi_{\text{alt}} = -2 + 5 = \mathbf{+3\,\text{V}}\).</li>
        <li>Sağ koldan yukarı \(U_4=-4\,\text{V}\) (ok YUKARI): \(\Phi_{\text{alt}} - \Phi_{\text{sağ-orta}} = U_4 = -4\,\text{V} \Rightarrow \Phi_{\text{sağ-orta}} = 3 - (-4) = \mathbf{+7\,\text{V}}\)!</li>
        <li>Yukarı \(U_3=3\,\text{V}\) (ok YUKARI): \(\Phi_{\text{sağ-üst}} = 7 - 3 = \mathbf{+4\,\text{V}}\).</li>
        <li><strong>Son adım (\(I_1\) ile \(R_1\) arası kutu!):</strong> \(I_1 = 1\,\text{mA}\) sağa doğru \(R_1 = 1\,\text{k}\Omega\)'dan akıyor \(\Rightarrow U_{R_1} = 1\,\text{k}\Omega\cdot 1\,\text{mA} = 1\,\text{V}\) soldan sağa düşer! Öyleyse \(\Phi_{\text{orta}} = \Phi_{\text{sağ-üst}} + U_{R_1} = 4 + 1 = \mathbf{+5\,\text{V}}\)! <em>(İdeal akım kaynağının uçlarında \(+5 - (-1) = 6\,\text{V}\) gerilim oluşur — akım kaynağı gerilimini devreye göre otomatik ayarlar!)</em></li>
      </ol>
    </div>
  </div>
</div>

<!-- AUFGABE 6 & 7 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 6 (Spannungsteiler — S.11) & Aufgabe 7 (Potential 4 — S.12)</div>
    <span class="slide-badge">A. 6.1–6.5 & 7.1–7.2</span>
  </div>

  <h3>Aufgabe 6: Yüksüz & Yüklü Gerilim Bölücü (\(U_0=36\,\text{V},\; R_1=3\,\text{k}\Omega,\; R_2=9\,\text{k}\Omega\))</h3>
  <div class="formula-box">
    <ul>
      <li><strong>6.1.</strong> \(I_A=I_B=I_C=0\,\text{A} \implies\) Tek seri çevre! \(R_{\text{ges}} = R_1+R_2 = 3+9 = 12\,\text{k}\Omega\).
        \[ I_0 = I_1 = I_2 = \frac{U_0}{R_1+R_2} = \frac{36\,\text{V}}{12\,\text{k}\Omega} = \mathbf{3\,\text{mA}} \]
      </li>
      <li><strong>6.2.</strong> \(U_1 = I_1 R_1 = 3\,\text{mA}\cdot 3\,\text{k}\Omega = \mathbf{9\,\text{V}}\); \(U_2 = I_2 R_2 = 3\,\text{mA}\cdot 9\,\text{k}\Omega = \mathbf{27\,\text{V}}\).<br>
        <strong>Yüksüz Gerilim Bölücü (Unbelasteter Spannungsteiler) Türetmesi:</strong> \(I_1 = I_2 = \frac{U_0}{R_1+R_2}\) yerine konursa:
        \[ \mathbf{U_1 = U_0\cdot\frac{R_1}{R_1+R_2}}, \qquad \mathbf{U_2 = U_0\cdot\frac{R_2}{R_1+R_2}} \]
      </li>
      <li><strong>6.3.</strong> \(\phi_B = -3\,\text{V}\) verilmiş! \(U_1 = \phi_A - \phi_B \Rightarrow \mathbf{\phi_A} = \phi_B + U_1 = -3 + 9 = \mathbf{+6\,\text{V}}\).<br>
        \(U_2 = \phi_B - \phi_C \Rightarrow \mathbf{\phi_C} = \phi_B - U_2 = -3 - 27 = \mathbf{-30\,\text{V}}\). <em>(Kontrol: \(\phi_A - \phi_C = 6-(-30)=36\,\text{V}=U_0\) ✓!)</em></li>
      <li><strong>6.4. 🚨 KLASİK TUZAK — \(R_3=18\,\text{k}\Omega\) A ile C arasına bağlanırsa:</strong><br>
        A ve C uçları doğrudan <strong>ideal gerilim kaynağı \(U_0\)</strong>'a bağlıdır! \(R_3\) kaynağa paraleldir, bu yüzden \(U_{AC} = U_0 = 36\,\text{V}\) sabit kalır! Dolayısıyla \(R_1\) ve \(R_2\) kolundaki hiçbir gerilim/potansiyel <strong>DEĞİŞMEZ:</strong><br>
        \(\mathbf{U_1 = 9\,\text{V},\;\; U_2 = 27\,\text{V},\;\; \phi_A = +6\,\text{V},\;\; \phi_C = -30\,\text{V}}\)! <em>(Sadece kaynak akımı \(I_0 = 3\,\text{mA} + \frac{36\,\text{V}}{18\,\text{k}\Omega} = 5\,\text{mA}\) olur.)</em></li>
      <li><strong>6.5. Yüklü Gerilim Bölücü (Belasteter Spannungsteiler) — \(R_3=18\,\text{k}\Omega\) B ile C arasına bağlanırsa:</strong><br>
        Şimdi \(R_3 \parallel R_2\): \(R_{23} = \dfrac{R_2\cdot R_3}{R_2+R_3} = \dfrac{9\cdot 18}{9+18}\,\text{k}\Omega = \dfrac{162}{27}\,\text{k}\Omega = \mathbf{6\,\text{k}\Omega}\).<br>
        Yeni gerilim bölücü (\(R_1=3\,\text{k}\Omega\) ve \(R_{23}=6\,\text{k}\Omega\)):
        \[ U_1 = 36\,\text{V}\cdot\frac{3}{3+6} = \mathbf{12\,\text{V}}, \qquad U_2 = 36\,\text{V}\cdot\frac{6}{3+6} = \mathbf{24\,\text{V}} \]
        <em>(Görüyorsun: yük bağlanınca çıkış gerilimi \(27\,\text{V}\)'tan \(24\,\text{V}\)'a düştü!)</em><br>
        Potansiyeller (\(\phi_B=-3\,\text{V}\)): \(\mathbf{\phi_A} = -3 + 12 = \mathbf{+9\,\text{V}}\), \(\mathbf{\phi_C} = -3 - 24 = \mathbf{-27\,\text{V}}\)!</li>
    </ul>
  </div>

  <h3>Aufgabe 7: Potential 4 — Anahtar \(S_1\) ile Düğüm Analizi (Sayfa 12)</h3>
  <p>Verilenler: \(U_{01}=7\,\text{V}\) (ok <strong>YUKARI</strong>: \(0\to 1\)), \(U_{20}=3\,\text{V}\) (ok <strong>AŞAĞI</strong>: \(2\to 0\)), \(R_1=5\,\text{k}\Omega,\; R_2=20\,\text{k}\Omega,\; R_3=6\,\text{k}\Omega\).</p>
  <div class="callout danger">
    <div class="callout-title">⚠️ Düğüm 1 ve Düğüm 2 Potansiyellerine Dikkat!</div>
    • \(U_{01} = \Phi_0 - \Phi_1 = 0 - \Phi_1 = 7\,\text{V} \;\Longrightarrow\; \mathbf{\Phi_1 = -7\,\text{V}}\)! (Ok yukarı baktığı için düğüm 1 toprağın ALTINDADIR!)<br>
    • \(U_{20} = \Phi_2 - \Phi_0 = \Phi_2 - 0 = 3\,\text{V} \;\Longrightarrow\; \mathbf{\Phi_2 = +3\,\text{V}}\)!
  </div>
  <div class="formula-box">
    <p><strong>7.1. Anahtar \(S_1\) AÇIK:</strong> \(I_3 = 0\,\text{A} \;\Longrightarrow\; \mathbf{U_{R_3} = R_3\cdot I_3 = 0\,\text{V}}\)!</p>
    Düğüm A'da Kirchhoff Akım Yasası (KCL): \(I_1 + I_2 + I_3 = 0 \implies I_1 + I_2 = 0\).
    \[ \frac{\Phi_A - \Phi_1}{R_1} + \frac{\Phi_A - \Phi_2}{R_2} = 0 \;\Longrightarrow\; \frac{\Phi_A - (-7\,\text{V})}{5\,\text{k}\Omega} + \frac{\Phi_A - 3\,\text{V}}{20\,\text{k}\Omega} = 0 \]
    Her iki tarafı \(20\,\text{k}\Omega\) ile çarp:
    \[ 4(\Phi_A + 7) + (\Phi_A - 3) = 0 \;\Longrightarrow\; 4\Phi_A + 28 + \Phi_A - 3 = 0 \;\Longrightarrow\; 5\Phi_A = -25 \;\Longrightarrow\; \mathbf{\Phi_A = -5\,\text{V}} \]
    <p><strong>7.2. Anahtar \(S_1\) KAPALI:</strong> Artık 3. kol \(R_3=6\,\text{k}\Omega\) üzerinden toprağa (\(\Phi_0=0\)) bağlı, \(I_3 = \dfrac{\Phi_A - 0}{R_3}\)!</p>
    \[ \frac{\Phi_A + 7}{5\,\text{k}\Omega} + \frac{\Phi_A - 3}{20\,\text{k}\Omega} + \frac{\Phi_A}{6\,\text{k}\Omega} = 0 \]
    Tüm denklemi \(\operatorname{EKOK}(5,20,6) = 60\,\text{k}\Omega\) ile çarp:
    \[ 12(\Phi_A + 7) + 3(\Phi_A - 3) + 10\Phi_A = 0 \;\Longrightarrow\; 12\Phi_A + 84 + 3\Phi_A - 9 + 10\Phi_A = 0 \;\Longrightarrow\; 25\Phi_A = -75 \;\Longrightarrow\; \mathbf{\Phi_A = -3\,\text{V}} \]
  </div>
</div>
`;

/* ============================================================================
   ET1 KAPITEL 04: KONDENSATOREN (AUFGABEN 8–9, SAYFA 13–16)
============================================================================ */
window.SECTIONS['sec-et-kap4'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">⚡ ET1 • Kapitel 04 (Sayfa 13–16)</span>
    <span class="hero-tag">🔋 Aufgaben 8 & 9 Eksiksiz</span>
    <span class="hero-tag">📈 RC Şarj/Deşarj & Sabit Akım Grafikleri</span>
  </div>
  <h1>ET1 — Kapitel 04: Kondensatoren (Kondansatörler & RC Dinamiği)</h1>
  <p>Elektrik alanı, plaka kondansatör, depolanan enerji, kondansatör ağlarında zihinden tahmin tekniği, CR2032 RC şarj/deşarj eğrileri (Aufgabe 9.5) ve sabit akım kaynağı ile doğrusal şarj (Aufgabe 9.6).</p>
</div>

<!-- KONU ANLATIMI -->
<div class="card">
  <div class="card-header">
    <div><div class="card-title">📚 Konu Anlatımı — Kondansatör Formülleri & Davranış Yasaları</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">Teori • Kap. 04</span>
      <button class="done-toggle" data-done="sec-et-kap4">☐ Tamamlandı</button>
    </div>
  </div>
  <div class="grid-3">
    <div class="formula-box">
      <strong>Temel Bağıntılar:</strong><br>
      \(Q = C\cdot U\) (\([C] = 1\,\text{F} = 1\,\frac{\text{C}}{\text{V}}\))<br>
      Plaka: \(C = \varepsilon_0 \varepsilon_r \dfrac{A}{d}\)<br>
      (\(\varepsilon_0 = 8{,}854\cdot 10^{-12}\,\frac{\text{F}}{\text{m}}\))<br>
      Enerji: \(W_C = \dfrac{1}{2} C U^2 = \dfrac{Q^2}{2C}\)
    </div>
    <div class="formula-box">
      <strong>Seri / Paralel (DİRENCİN TERSİ!):</strong><br>
      • <strong>Paralel:</strong> \(C_{\text{par}} = C_1 + C_2 + \dots\) (en büyük baskın!)<br>
      • <strong>Seri:</strong> \(\dfrac{1}{C_{\text{ser}}} = \dfrac{1}{C_1} + \dfrac{1}{C_2}\)<br>
      2 tane seri: \(C_{\text{ser}} = \dfrac{C_1 C_2}{C_1 + C_2}\) (en küçük baskın!)
    </div>
    <div class="formula-box">
      <strong>Zaman Davranışı (Dinamik):</strong><br>
      \(i_C(t) = C\dfrac{du_C(t)}{dt} \iff u_C(t) = u_C(0) + \dfrac{1}{C}\int_0^t i_C\,d\tau\)<br>
      • <strong>Gerilim sıçrayamaz!</strong> (\(u_C(0^+)=u_C(0^-)\))<br>
      • Boş \(C\) \(t=0^+\)'da <strong>kısa devre</strong>, DC'de \(t\to\infty\)'da <strong>açık devre</strong>!<br>
      • RC zaman sabiti: \(\tau = R_{\text{ers}}\cdot C\) (\(5\tau\)'da \(\%99{,}3\) dolu!)
    </div>
  </div>
</div>

<!-- AUFGABE 8 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 8: Kondensator 1 — Alan, MOSFET, Priz & Potansiyel Grafiği (S.13–14)</div>
    <span class="slide-badge">A. 8.1 – 8.5</span>
  </div>
  <div class="formula-box">
    <ul>
      <li><strong>8.1.</strong> \(\vec{F} = Q\cdot\vec{E}\) (büyüklük: \(F = Q\cdot E\)).</li>
      <li><strong>8.2.</strong> \([Q] = \text{C} = \text{A}\cdot\text{s}\); \([F] = \text{N} = \frac{\text{kg}\cdot\text{m}}{\text{s}^2}\); \([E] = \frac{\text{N}}{\text{C}} = \frac{\text{V}}{\text{m}} = \frac{\text{kg}\cdot\text{m}}{\text{A}\cdot\text{s}^3}\).</li>
      <li><strong>8.3. MOSFET Gate-Bulk Oksit Alanı (\(t_{ox}=3{,}3\,\text{nm},\; U=1\,\text{V}\)):</strong>
        \[ E = \frac{U}{t_{ox}} = \frac{1\,\text{V}}{3{,}3\cdot 10^{-9}\,\text{m}} = 3{,}0303\cdot 10^8\,\frac{\text{V}}{\text{m}} = \mathbf{303\,\text{MV/m}} \quad (= 3{,}03\,\text{MV/cm}) \]
      </li>
      <li><strong>8.4. Prizdeki Maksimum Alan (\(d=17{,}5\,\text{mm},\; \hat{U}=\sqrt{2}\cdot 230\,\text{V}\)):</strong>
        \[ E_{\max} = \frac{\hat{U}}{d} = \frac{\sqrt{2}\cdot 230\,\text{V}}{17{,}5\cdot 10^{-3}\,\text{m}} = \frac{325{,}269\,\text{V}}{0{,}0175\,\text{m}} \approx \mathbf{18{,}59\,\text{kV/m}} \]
        <em>(Kuru havanın delinme alanı \(\approx 3\,\text{MV/m} \gg 18{,}59\,\text{kV/m}\) olduğu için kıvılcım atlamaz!)</em>
      </li>
      <li><strong>8.5. Plaka Kondansatör (\(U=1\,\text{V},\; d=1\,\text{mm},\; q=1{,}602\cdot 10^{-19}\,\text{C}\)):</strong><br>
        • Alan şiddeti: \(E = \dfrac{U}{d} = \dfrac{1\,\text{V}}{1\cdot 10^{-3}\,\text{m}} = \mathbf{1000\,\text{V/m} = 1\,\text{kV/m}}\) (\(+x\) yönünde, soldan sağa).<br>
        • Potansiyel fonksiyonu: \(\Phi(x) = U\left(1 - \dfrac{x}{d}\right) = 1\,\text{V} - 1000\,\frac{\text{V}}{\text{m}}\cdot x\) (\(0\le x\le d\)).<br>
        • <strong>Elektrona Etkiyen Kuvvet:</strong> \(|F| = q\cdot E = 1{,}602\cdot 10^{-19}\,\text{C}\cdot 1000\,\frac{\text{V}}{\text{m}} = \mathbf{1{,}602\cdot 10^{-16}\,\text{N} = 0{,}1602\,\text{fN}}\).<br>
        <strong>🚨 YÖN TUZAĞI:</strong> Elektron <strong>negatif</strong> yüklü (\(q_e = -q\)) olduğundan \(\vec{F} = -q\vec{E}\) <strong>\(-x\) yönünde</strong> (sola, \(+U\) plakasına doğru!) etkir!
      </li>
    </ul>
  </div>

  <!-- 8.5 SVG Graph -->
  <div class="diagram-box">
    <svg viewBox="0 0 420 170" width="390" height="158" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="ax8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#152238"/></marker>
        <marker id="f8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/></marker>
      </defs>
      <line x1="60" y1="140" x2="360" y2="140" stroke="#152238" stroke-width="2" marker-end="url(#ax8)"/>
      <line x1="60" y1="140" x2="60" y2="20" stroke="#152238" stroke-width="2" marker-end="url(#ax8)"/>
      <text x="48" y="25" font-size="13" font-weight="800" fill="#152238">Φ</text>
      <text x="366" y="144" font-size="13" font-weight="800" fill="#152238">x</text>
      <!-- Linear drop -->
      <line x1="60" y1="45" x2="290" y2="140" stroke="#00549f" stroke-width="3"/>
      <circle cx="60" cy="45" r="4.5" fill="#00549f"/><circle cx="290" cy="140" r="4.5" fill="#00549f"/>
      <text x="52" y="49" text-anchor="end" font-size="12" font-weight="700" fill="#00549f">+U (1V)</text>
      <text x="60" y="158" text-anchor="middle" font-size="12" font-weight="700">0</text>
      <text x="290" y="158" text-anchor="middle" font-size="12" font-weight="700">d (1 mm)</text>
      <text x="195" y="75" font-size="11.5" font-weight="700" fill="#00549f">Φ(x) = U·(1 − x/d)  (Eğim = −E)</text>
      <!-- Electron force note -->
      <circle cx="220" cy="110" r="6" fill="#dc2626"/><text x="220" y="114" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">e⁻</text>
      <line x1="212" y1="110" x2="165" y2="110" stroke="#dc2626" stroke-width="2.2" marker-end="url(#f8)"/>
      <text x="160" y="102" font-size="10.5" font-weight="800" fill="#dc2626">F_e (−x yönü!)</text>
    </svg>
    <div class="diagram-caption">Aufgabe 8.5 Potansiyel Grafiği: Homojen E alanında potansiyel x=0'daki +U'dan x=d'deki 0V'a doğrusal azalır. Eğim dΦ/dx = −E = −1 kV/m'dir.</div>
  </div>
</div>

<!-- AUFGABE 9 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 9: Kondensator 2 — Kapasitans Ağı, CR2032 RC Eğrileri & Sabit Akım (S.15–16)</div>
    <span class="slide-badge">A. 9.1 – 9.6</span>
  </div>

  <div class="formula-box">
    <ul>
      <li><strong>9.1.</strong> \(Q = C\cdot U \iff C = \dfrac{Q}{U}\); Birimi: Farad, \(1\,\text{F} = 1\,\dfrac{\text{C}}{\text{V}} = 1\,\dfrac{\text{A}\cdot\text{s}}{\text{V}}\).</li>
      <li><strong>9.2.</strong> Plaka kondansatör: \(\mathbf{C = \varepsilon_0 \cdot \varepsilon_r \cdot \dfrac{A}{d}}\).</li>
      <li><strong>9.3.</strong> Depolanan enerji (\(C=22\,\mu\text{F},\; U=5\,\text{V}\)):
        \[ W_C = \frac{1}{2} C U^2 = \frac{1}{2}\cdot 22\cdot 10^{-6}\,\text{F}\cdot (5\,\text{V})^2 = 11\cdot 25\cdot 10^{-6}\,\text{J} = \mathbf{275\,\mu\text{J}} \]
      </li>
    </ul>
  </div>

  <h3>9.4. Kapasitans Ağı Formülü & Hesap Makinesiz Zihinden Tahmin (a–d)</h3>
  <p>Topoloji: \(C_3\) ile \(C_4\) <strong>seri</strong> (\(C_{34}\)), bu blok \(C_2\)'ye <strong>paralel</strong> (\(C_{234}\)), tümü \(C_1\)'e <strong>seri</strong> (\(C_{AB}\))!</p>
  <div class="formula-box">
    \[ C_{34} = \frac{C_3 C_4}{C_3+C_4}, \qquad C_{234} = C_2 + \frac{C_3 C_4}{C_3+C_4} \]
    \[ C_{AB} = \frac{C_1 \cdot C_{234}}{C_1 + C_{234}} = \frac{C_1\left(C_2 + \dfrac{C_3 C_4}{C_3+C_4}\right)}{C_1 + C_2 + \dfrac{C_3 C_4}{C_3+C_4}} = \mathbf{\frac{C_1(C_2 C_3 + C_2 C_4 + C_3 C_4)}{C_1 C_3 + C_1 C_4 + C_2 C_3 + C_2 C_4 + C_3 C_4}} \]
    <div class="table-wrap">
      <table>
        <thead><tr><th>Şık</th><th>Verilenler</th><th>Zihinden Tahmin Stratejisi (Überschlägig!)</th><th>Tahmin</th><th>Kesin Değer</th></tr></thead>
        <tbody>
          <tr><td><strong>a)</strong></td><td>\(1\text{ pF},\,1\text{ pF},\,2\text{ pF},\,2\text{ pF}\)</td><td>\(C_{34}=2/2=1\text{ pF}\); \(C_{234}=1+1=2\text{ pF}\); \(C_{AB}=\frac{1\cdot 2}{1+2}\)</td><td><strong>\(\frac{2}{3}\text{ pF} \approx 0{,}67\text{ pF}\)</strong></td><td>\(0{,}6667\text{ pF}\)</td></tr>
          <tr><td><strong>b)</strong></td><td>\(0{,}22\,\mu\text{F},\,0{,}22\,\mu\text{F},\,4{,}7\,\mu\text{F},\,2\,\text{nF}\)</td><td>Seride küçük baskın: \(C_{34}\approx 2\text{ nF}\). Paralelde büyük baskın: \(220\text{ nF}+2\text{ nF}\approx 0{,}22\,\mu\text{F}\). İki eşit seri: \(0{,}22/2\)</td><td><strong>\(\approx 0{,}11\,\mu\text{F}\)</strong></td><td>\(0{,}1105\,\mu\text{F}\)</td></tr>
          <tr><td><strong>c)</strong></td><td>\(0{,}82\text{ pF},\,68\,\mu\text{F},\,270\,\mu\text{F},\,680\,\mu\text{F}\)</td><td>\(C_{234}>68\,\mu\text{F} \gg C_1=0{,}82\text{ pF}\) (\(10^8\) kat fark!). Seride en küçük tamamen baskın!</td><td><strong>\(\approx 0{,}82\text{ pF}\)</strong></td><td>\(0{,}8200\text{ pF}\)</td></tr>
          <tr><td><strong>d)</strong></td><td>\(16\,\mu\text{F},\,22\text{ nF},\,33\text{ nF},\,33\text{ nF}\)</td><td>\(C_{34}=33/2=16{,}5\text{ nF}\); \(C_{234}=22+16{,}5=38{,}5\text{ nF}\). \(C_1=16000\text{ nF}\gg 38{,}5\text{ nF}\Rightarrow\) seri küçük baskın!</td><td><strong>\(\approx 38{,}5\text{ nF}\)</strong></td><td>\(38{,}41\text{ nF}\)</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <h3>9.5. CR2032 Düğme Pil ile RC Şarj & Deşarj Analizi (S.15–16 — Çok Kritik Sınav Sorusu!)</h3>
  <p>Verilenler: \(U_i = 3\,\text{V},\; R_i = 15\,\Omega,\; C_k = 47\,\mu\text{F},\; R_{\text{Last}} = 3\,\text{M}\Omega\).</p>
  <div class="formula-box">
    <ol>
      <li><strong>Şarj Fazı (Anahtar \(t_0=0\)'da kapatılır, \(U_k(0)=0\)):</strong><br>
        • \(t=0^+\) anında boş kondansatör <strong>kısa devre</strong> gibi davranır \(\Rightarrow U_k(0^+)=0\,\text{V}\), \(I_{\text{Last}}(0^+)=0\), tüm akım kondansatöre gider:
        \[ I_k(0^+) = \frac{U_i}{R_i} = \frac{3\,\text{V}}{15\,\Omega} = \mathbf{200\,\text{mA}} \]
        • Kondansatörün gördüğü eşdeğer gerilim (kararlı hal \(t\to\infty\)):
        \[ U_{\text{end}} = U_i \cdot \frac{R_{\text{Last}}}{R_i + R_{\text{Last}}} = 3\,\text{V}\cdot\frac{3\cdot 10^6}{3\cdot 10^6 + 15} = \mathbf{2{,}999985\,\text{V} \approx 3\,\text{V}} \]
        • Eşdeğer şarj direnci: \(R_{\text{ers}} = R_i \parallel R_{\text{Last}} = \frac{15\cdot 3\cdot 10^6}{15 + 3\cdot 10^6} \approx \mathbf{15\,\Omega}\).<br>
        • <strong>Şarj Zaman Sabiti:</strong> \(\mathbf{\tau_{\text{lade}} = R_{\text{ers}}\cdot C_k \approx 15\,\Omega\cdot 47\,\mu\text{F} = 705\,\mu\text{s} = 0{,}705\,\text{ms}}\) (\(5\tau \approx 3{,}53\,\text{ms}\)'de tam dolar!).<br>
        • Denklemler: \(U_k(t) = U_{\text{end}}\left(1 - e^{-t/\tau_{\text{lade}}}\right)\), \(\;\; I_k(t) = 200\,\text{mA}\cdot e^{-t/\tau_{\text{lade}}}\).
      </li>
      <li><strong>Kararlı Son Durum (Anahtar kapalı, \(t\to\infty\)):</strong><br>
        • Kondansatör gerilimi: \(\mathbf{U_k(\infty) \approx 3\,\text{V}}\) (kesin \(2{,}999985\,\text{V}\)).<br>
        • Kondansatör akımı: \(\mathbf{I_k(\infty) = 0\,\text{A}}\) (DC'de dolu kondansatör açık devredir! Yükten sadece \(I_{\text{Last}} = \frac{3\,\text{V}}{3\,\text{M}\Omega} = 1\,\mu\text{A}\) akar).
      </li>
      <li><strong>Deşarj Fazı (\(t_1\)'de anahtar açılır!):</strong><br>
        • Pil devreden çıkar! \(C_k\) sadece \(R_{\text{Last}} = 3\,\text{M}\Omega\) üzerinden boşalır.<br>
        • <strong>Deşarj Zaman Sabiti:</strong> \(\mathbf{\tau_{\text{entlade}} = R_{\text{Last}}\cdot C_k = 3\cdot 10^6\,\Omega\cdot 47\cdot 10^{-6}\,\text{F} = 141\,\text{s}}\) (\(5\tau = 705\,\text{s} \approx 11{,}75\,\text{dk}\) — şarjdan 200.000 kat YAVAŞ!).<br>
        • Yük akımı: \(I_{\text{Last}}(t) = \dfrac{U_{\text{end}}}{R_{\text{Last}}}\cdot e^{-(t-t_1)/\tau_{\text{entlade}}} \approx \mathbf{1\,\mu\text{A}\cdot e^{-(t-t_1)/141\,\text{s}}}\).<br>
        • Tüketiciye aktarılabilecek toplam enerji (= kondansatörde depolanan tüm enerji!):
        \[ W_{\text{Last}} = \frac{1}{2} C_k U_{\text{end}}^2 \approx \frac{1}{2}\cdot 47\cdot 10^{-6}\,\text{F}\cdot (3\,\text{V})^2 = \mathbf{211{,}5\,\mu\text{J}} \]
      </li>
    </ol>
  </div>

  <!-- SVG Graphs for 9.5 & 9.6 -->
  <div class="diagram-box">
    <svg viewBox="0 0 720 225" width="690" height="215" xmlns="http://www.w3.org/2000/svg">
      <!-- Plot 1: 9.5 Charging Uk(t) & Ik(t) -->
      <rect x="6" y="6" width="228" height="212" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="120" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#152238">9.5 Şarj: Uk(t) & Ik(t)</text>
      <line x1="36" y1="185" x2="218" y2="185" stroke="#334155" stroke-width="1.6"/>
      <line x1="36" y1="185" x2="36" y2="40" stroke="#334155" stroke-width="1.6"/>
      <line x1="36" y1="58" x2="212" y2="58" stroke="#94a3b8" stroke-dasharray="3,3"/>
      <!-- Uk(t) = 1 - exp(-t/tau) -->
      <path d="M36,185 C50,115 76,68 120,61 C155,58.5 185,58 212,58" fill="none" stroke="#00549f" stroke-width="2.6"/>
      <!-- Ik(t) = exp(-t/tau) -->
      <path d="M36,58 C50,128 76,175 120,182 C155,184.5 185,185 212,185" fill="none" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="68" y1="185" x2="68" y2="105" stroke="#0098a1" stroke-dasharray="3,3"/>
      <text x="68" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0098a1">τ=0,705ms</text>
      <text x="195" y="200" text-anchor="middle" font-size="10" fill="#4b5d78">5τ≈3,5ms</text>
      <text x="42" y="53" font-size="10" font-weight="700" fill="#00549f">3V / 200mA</text>
      <text x="135" y="74" font-size="10.5" font-weight="800" fill="#00549f">Uk(t) ↑ 3V</text>
      <text x="128" y="172" font-size="10.5" font-weight="800" fill="#dc2626">Ik(t) ↓ 0A</text>

      <!-- Plot 2: 9.5 Discharging I_Last(t) -->
      <rect x="246" y="6" width="228" height="212" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="360" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#152238">9.5 Deşarj (t ≥ t₁): I_Last(t)</text>
      <line x1="276" y1="185" x2="458" y2="185" stroke="#334155" stroke-width="1.6"/>
      <line x1="276" y1="185" x2="276" y2="40" stroke="#334155" stroke-width="1.6"/>
      <line x1="276" y1="62" x2="310" y2="62" stroke="#15803d" stroke-width="2.5"/>
      <path d="M310,62 C328,125 358,170 400,181 C425,184 442,185 455,185" fill="none" stroke="#15803d" stroke-width="2.6"/>
      <line x1="310" y1="45" x2="310" y2="185" stroke="#d97706" stroke-dasharray="4,3"/>
      <text x="310" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">t₁ (Açıldı)</text>
      <text x="348" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">+τ (141s)</text>
      <text x="280" y="54" font-size="10" font-weight="700" fill="#15803d">1 µA</text>
      <text x="348" y="116" font-size="10.5" font-weight="700" fill="#15803d">e⁻⁽ᵗ⁻ᵗ¹⁾/¹⁴¹ˢ</text>

      <!-- Plot 3: 9.6 Constant Current Linear Ramp -->
      <rect x="486" y="6" width="228" height="212" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="600" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#152238">9.6 Sabit Akım (1mA): uC(t)</text>
      <line x1="516" y1="185" x2="698" y2="185" stroke="#334155" stroke-width="1.6"/>
      <line x1="516" y1="185" x2="516" y2="40" stroke="#334155" stroke-width="1.6"/>
      <!-- Straight line from (516,185) to (676,58) -->
      <line x1="516" y1="185" x2="676" y2="58" stroke="#7c3aed" stroke-width="3"/>
      <circle cx="676" cy="58" r="4.5" fill="#7c3aed"/>
      <line x1="676" y1="58" x2="676" y2="185" stroke="#94a3b8" stroke-dasharray="3,3"/>
      <line x1="516" y1="58" x2="676" y2="58" stroke="#94a3b8" stroke-dasharray="3,3"/>
      <text x="512" y="62" text-anchor="end" font-size="10.5" font-weight="800" fill="#7c3aed">10V</text>
      <text x="516" y="200" text-anchor="middle" font-size="10">0 s</text>
      <text x="676" y="200" text-anchor="middle" font-size="10" font-weight="800" fill="#7c3aed">1 s</text>
      <text x="556" y="102" font-size="10.5" font-weight="800" fill="#7c3aed">uC(t) = (I/C)·t</text>
      <text x="562" y="118" font-size="10" fill="#4b5d78">Eğim = 10 V/s</text>
    </svg>
    <div class="diagram-caption">Aufgabe 9.5 & 9.6 Karşılaştırma: Gerilim kaynağı + direnç ile şarj EXPONENSİYELDIR (1−e⁻ᵗ/τ); ideal SABİT AKIM kaynağı ile şarj DOĞRUSALDIR (rampa)!</div>
  </div>

  <h3>9.6. İdeal Akım Kaynağı ile Şarj (Sayfa 16)</h3>
  <div class="formula-box">
    Verilenler: \(C = 100\,\mu\text{F} = 10^{-4}\,\text{F}\), sabit akım \(I = 1\,\text{mA} = 10^{-3}\,\text{A}\), \(u_C(0) = 0\,\text{V}\), aralık \(t \in [0\,\text{s},\; 1\,\text{s}]\).
    \[ i_C(t) = C\frac{du_C(t)}{dt} \;\Longrightarrow\; u_C(t) = u_C(0) + \frac{1}{C}\int_0^t I\,d\tau = 0 + \frac{I}{C}\cdot t \]
    \[ \frac{I}{C} = \frac{10^{-3}\,\text{A}}{100\cdot 10^{-6}\,\text{F}} = \mathbf{10\,\frac{\text{V}}{\text{s}}} \;\Longrightarrow\; u_C(t) = 10\,\frac{\text{V}}{\text{s}}\cdot t \;\Longrightarrow\; \mathbf{u_C(1\,\text{s}) = 10\,\text{V}} \]
  </div>
</div>
`;
