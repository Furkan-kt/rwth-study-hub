window.HM3_UK_SECTIONS = window.HM3_UK_SECTIONS || {};

/* ============================================================================
   SECTION 8: 3 CANLI SVG LABORATUVARI & 20 SORULUK BLATT 1–5 + TEIL 1 QUİZİ
============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-labs-quiz'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">🧪 3 Canlı Etkileşimli SVG Laboratuvarı</span>
    <span class="hero-tag">🏆 20 Soruluk Blatt 1–5 + Teil 1 Anlama Kontrolü</span>
    <span class="hero-tag">⏱️ İsteğe Bağlı 25 Dk Sayaç • Hesap Makinesiz</span>
  </div>
  <h1>HÖMA 3 Übung &amp; KGÜ Canlı SVG Laboratuvarları &amp; 20 Soruluk Quiz</h1>
  <p>Blatt 1–5 ve Teil 1'in en soyut görsel fikirlerini sürgülerle canlı oynayarak sezgine kazı: (<strong>Lab 1</strong>) Blatt 3 B5 eğri geometrisi ve Blatt 5 B10(d) <strong>açık 27-gen homotopisi</strong>, (<strong>Lab 2</strong>) Blatt 4 A13/A15/B7/B8 <strong>basit bağlantılılık ve delik çarpışma testi</strong>, (<strong>Lab 3</strong>) Blatt 5 A19 <strong>süreksiz \(\Phi(s)\) sıçraması</strong> ile Blatt 2/5 A7/A8/A18 <strong>Gauß–Fourier \(I(\beta)\)</strong> eğrisi! Ardından alttaki <strong>20 soruluk anlama kontrolü</strong> ile 6 PDF'in tamamından kendini sına.</p>
</div>

<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
  <div class="sub-jump" style="margin:0" aria-label="Lab ve Quiz hızlı atlama çubuğu">
    <a href="#card-lab-curves">Lab 1: Eğriler &amp; 27-Gen</a>
    <a href="#card-lab-topology">Lab 2: Topoloji &amp; Homotopi</a>
    <a href="#card-lab-param-gauss">Lab 3: \(\Phi(s)\) &amp; \(I(\beta)\)</a>
    <a href="#card-huk-quiz">20 Soruluk Quiz</a>
  </div>
  <button class="done-toggle" data-done="sec-huk-labs-quiz" type="button">☐ Lablar &amp; Quiz Tamamlandı</button>
</div>

<!-- LAB 1: CURVES & OPEN 27-GON HOMOTOPY -->
<div class="card" id="card-lab-curves">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab 1 — Kurvengeometrie (Blatt 3 B5) &amp; Offenes 27-Eck Homotopie (Blatt 5 B10d)</div>
      <div style="font-size:13px;color:var(--text-muted)">\(\gamma_1\dots\gamma_4\) üzerinde hareketli teğet vektörü \(\dot{\gamma}(t)\) ile Neil parabolü sivri ucunu (\(\dot{\gamma}_3(0)=\mathbf{0}\)) ve 26 kirişin \(\theta\in[0,\frac{52\pi}{27}]\) yayına homotopisini canlı izle!</div>
    </div>
    <span class="slide-badge">BLATT 3 B5 • BLATT 5 B10d</span>
  </div>
  <div id="lab-huk-curves"></div>
</div>

<!-- LAB 2: TOPOLOGY & HOMOTOPY SLIDER -->
<div class="card" id="card-lab-topology">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab 2 — Einfacher Zusammenhang &amp; Homotopie-Schieberegler (Blatt 4 A13, A15, B7, B8)</div>
      <div style="font-size:13px;color:var(--text-muted)">Kesikli halka, elmas delik, iki delikli düzlem ve CCW vs CW dönüşümlerini \(s\in[0,1]\) sürgüsüyle deforme et; deliğe çarpma anını ve canlı \(\oint\mathbf{F}\cdot d\mathbf{x}\) değerini gör!</div>
    </div>
    <span class="slide-badge">BLATT 4 • TOPOLOJİ</span>
  </div>
  <div id="lab-huk-topology"></div>
</div>

<!-- LAB 3: DISCONTINUOUS PHI(s) & GAUSS-FOURIER I(beta) -->
<div class="card" id="card-lab-param-gauss">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab 3 — Unstetiges \(\Phi(s)\) (Blatt 5 A19) &amp; Gauß–Fourier \(I(\beta)\) (Blatt 2/5 A7, A8, A18, A20)</div>
      <div style="font-size:13px;color:var(--text-muted)">Solda \((s+\cos\theta,\sin\theta)\) çemberinin \(s=1\)'de orijinden geçip \(2\pi \to \pi \to 0\) sıçramasını; sağda \(\alpha,\beta\) sürgüleriyle \(e^{-\alpha x^2}\cos(\beta x)\) ve \(I(\beta)=\frac{1}{2}\sqrt{\pi/\alpha}\,e^{-\beta^2/(4\alpha)}\) eğrisini keşfet!</div>
    </div>
    <span class="slide-badge">BLATT 2 &amp; 5 • PARAMETRE İNT.</span>
  </div>
  <div id="lab-huk-param-gauss"></div>
</div>

<!-- 20-QUESTION TIMED CHECK QUIZ -->
<div class="card" id="card-huk-quiz">
  <div class="card-header">
    <div>
      <div class="card-title">🏆 20 Soruluk Blatt 1–5 + Teil 1 Anlama Kontrolü &amp; Süreli Sınav Simülasyonu</div>
      <div style="font-size:13px;color:var(--text-muted)">Tüm 6 PDF (A1–A20, B1–B12, Frage 1–4) kapsanmıştır — anında doğru/yanlış analizi, kaynak etiketi ve isteğe bağlı 25 dakika sayacı!</div>
    </div>
    <span class="slide-badge">20 SORU • 6 PDF TAM KAPSAM</span>
  </div>
  <div id="huk-quiz-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-huk-labs-quiz" type="button">☐ Laboratuvarlar &amp; Quiz Tamamlandı İşaretle</button>
</div>
`;
