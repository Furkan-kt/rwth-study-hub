window.HM3_UK_SECTIONS = window.HM3_UK_SECTIONS || {};

/* ============================================================================
   SECTION 1 (OVERVIEW): YOL HARİTASI, 36 GÖREV DİZİNİ & KISALTMALAR
============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-overview'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">📝 HÖMA 3 Birleşik Übung &amp; KGÜ Portalı (WiSe 2026/27)</span>
    <span class="hero-tag">🎯 Blatt 1–5 + Teil 1 Fragenkatalog (36 Tam Çözüm)</span>
    <span class="hero-tag">🚫 Hesap Makinesiz • Sıfır Atlanan Adım</span>
    <span class="hero-tag">🧪 3 Canlı SVG Lab • 20 Soruluk Quiz</span>
  </div>
  <h1>HÖMA 3 Birleşik Übung &amp; KGÜ Master Rehberi — Blatt 1–5 + Teil 1 (36 Görev)</h1>
  <p>RWTH Aachen <span class="de-term" data-tr="Uygulamalı Analiz Kürsüsü (HÖMA 3 dersi)">Lehrstuhl für Angewandte Analysis</span> (<strong>Prof. Dr. C. Melcher &amp; Priv. Doz. O. Wittich</strong>, WiSe 2026/27) tarafından yayınlanan <strong>Übungsblatt 1–5</strong> (<strong>Teil A Globalübung</strong> + <strong>Teil B KGÜ</strong>) ve <strong>Teil 1 Fragenkatalog</strong> föylerindeki <strong>36 görevin tamamı</strong>, sıfır ön bilgi varsayımıyla, tek bir cebirsel adım dahi atlanmadan ve her soru tipine 1'e 1 özgün pratik sorularla burada bir araya getirildi.</p>
</div>

<div class="callout">
  <div class="callout-title">🧩 Neden Tek Bir Birleşik Übung &amp; KGÜ Portalı? (+ Modüler Genişleme Garantisi)</div>
  HÖMA 3'te her hafta yayınlanan <span class="de-term" data-tr="Haftalık Alıştırma Föyü">Übungsblatt</span> iki parçadan oluşur: <strong><span class="teil-badge teil-a">Teil A · Globalübung</span></strong> (büyük amfide çözülen ana teorik/hesaplama soruları: <strong>A1–A20</strong>) ve <strong><span class="teil-badge teil-b">Teil B · KGÜ</span></strong> (<span class="de-term" data-tr="Küçük Grup Alıştırması">Kleingruppenübung</span> dersinde birlikte işlenen pekiştirme/kanıt soruları: <strong>B1–B12</strong>). Ayrıca dönemin kavramsal sentezini ölçen <strong><span class="teil-badge teil-f">Teil 1 · Fragenkatalog</span></strong> (<strong>Frage 1–4</strong>) aynı vektör analizi ve eğri integrali temalarını birleştirir. Hepsi aynı haftalık akışın parçası olduğundan tek bir birleşik portalda toplandı!
  <div style="margin-top:8px"><span class="future-pill">📦 Modüler Mimari: Blatt 6+ &amp; Teil 2+ eklendiğinde mevcut Blatt 1–5 dosyalarına dokunulmadan doğrudan tak-çalıştır olarak bağlanacaktır.</span></div>
</div>

<div class="intuition-box">
  <strong>🧠 Bu Portalı Nasıl Kullanmalısın? (<code>ders-anlatim-neon</code> Çalışma Akışı):</strong>
  Her görev kartında (<span class="de-term" data-tr="Soru Kartı">Aufgabe</span>) önce Almanca–Türkçe soru metnini ve sembol tablosunu incele, ardından <strong>Sonraki Adım ▶</strong> düğmesiyle adım adım cebirsel çözümü aç ve her satırın altındaki <em>"Bu adımda ne yaptık ve neden?"</em> notunu oku. Çözümün sonundaki <strong>El İle Sağlama (<span class="de-term" data-tr="Mantık ve Sınır Doğrulaması">Plausibilitätsprüfung</span>)</strong> kutusunu kontrol et, mor <strong>Sana Özel Özgün Alıştırma</strong> kartında önce kendin dene (takılırsan <strong>İpucu 1 → 2 → 3 → Tam Çözüm</strong> aç!), ve sonunda <strong>3 Canlı SVG Lab + 20 Soruluk Quiz</strong> ile kendini sına!
</div>

<!-- VISUAL MIND MAP -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🗺️ Blatt 1–5 + Teil 1 ↔ Skript (Kap. 1–3) Görsel Zihin Haritası</div>
      <div style="font-size:13px;color:var(--text-muted)">36 görevin Skript konularına nasıl bağlandığını tek bakışta gör</div>
    </div>
    <span class="slide-badge">36 GÖREV • KAP. 1–3</span>
  </div>
  <div class="diagram-box">
    <svg viewBox="0 0 880 265" width="880" height="265" role="img" aria-label="HÖMA 3 Blatt 1-5 ve Teil 1 Görsel Zihin Haritası">
      <defs>
        <marker id="huk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
      </defs>

      <!-- Block 1: Vektoranalysis (Blatt 1-2) -->
      <rect x="14" y="20" width="256" height="128" rx="13" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="142" y="44" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--rwth-blue)">1. Vektoranalysis (Skript Kap. 1)</text>
      <text x="142" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Blatt 1 (A1–A4) &amp; Blatt 2 (A5–A6, B1–B3)</text>
      <text x="142" y="86" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Df, ∇f, div, rot, Δ (radyal Δ|x|^α)</text>
      <text x="142" y="104" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Levi-Civita ε_ijk, Graßmann, Jacobi</text>
      <text x="142" y="122" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">F⊥ ikiliği, Maxwell &amp; Eichfreiheit</text>
      <text x="142" y="139" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">+ Blatt 3 B4 (Poynting) · Blatt 5 B12</text>

      <line x1="270" y1="84" x2="304" y2="84" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#huk-arr)" />

      <!-- Block 2: Kurvenintegrale & Topologie (Blatt 3-4) -->
      <rect x="308" y="20" width="264" height="128" rx="13" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="2" />
      <text x="440" y="44" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--accent-purple)">2. Kurven &amp; Topologie (Skript Kap. 2)</text>
      <text x="440" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Blatt 3 (A9–A12, B5–B6) &amp; Blatt 4 (A13–A16, B7–B9)</text>
      <text x="440" y="86" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Einfach / Geschlossen / Regulär, L(γ)</text>
      <text x="440" y="104" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Einfach zusammenhängend (ℝ² vs ℝ³, 𝕊²)</text>
      <text x="440" y="122" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Homotopie, Potential Φ(x) &amp; Poincaré A</text>
      <text x="440" y="139" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">+ Blatt 5 B10–B11 · Lab 1 &amp; Lab 2</text>

      <line x1="572" y1="84" x2="606" y2="84" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#huk-arr)" />

      <!-- Block 3: Parameterintegrale & Vektorpotentiale (Blatt 2, 5, Teil 1) -->
      <rect x="610" y="20" width="256" height="128" rx="13" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="738" y="44" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--accent-amber)">3. Parameterint. &amp; A (Kap. 2–3)</text>
      <text x="738" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Blatt 2 (A7–A8) · Blatt 5 (A17–A20) · Teil 1</text>
      <text x="738" y="86" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Leibnizregel, Majorante, Gauß ∫e^(-x²)dx</text>
      <text x="738" y="104" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Unstetiges Φ(s) (2π → π → 0), I(β)</text>
      <text x="738" y="122" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Vektorpotential A (A17, Dirac, Aharonov–Bohm)</text>
      <text x="738" y="139" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-amber)">+ Teil 1 (Frage 1–4) · Lab 3</text>

      <!-- Bottom synthesis bridge -->
      <rect x="44" y="176" width="792" height="72" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="440" y="200" text-anchor="middle" font-size="12.8" font-weight="800" fill="var(--rwth-blue)">Altın Sentez: Topoloji + Diferansiyel Operatörler = Potansiyel Varlığı (Teil 1 Fragenkatalog)</text>
      <text x="440" y="220" text-anchor="middle" font-size="11.2" fill="var(--text)">rot F = 0 ⇒ F = ∇φ ancak Ω basit bağlantılıysa (ℝ³\{0} ✓, ℝ²\{0} ✗, üst yarı düzlem H ✓)</text>
      <text x="440" y="238" text-anchor="middle" font-size="11.2" fill="var(--text-muted)">div F = 0 ⇒ F = rot A ancak kapalı boşluk yoksa (B_R(0) ✓, 3 doğru çıkarılmış ℝ³ ✓, ℝ³\{0} Coulomb ✗!)</text>
    </svg>
  </div>
</div>

<!-- 36-TASK MASTER INDEX & JUMP TABLE -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧭 36 Görevlik Eksiksiz Dizin &amp; Soru Tipi Hızlı Atlama Tablosu</div>
      <div style="font-size:13px;color:var(--text-muted)">Blatt 1–5 (Teil A: A1–A20, Teil B KGÜ: B1–B12) ve Teil 1 Fragenkatalog (Frage 1–4) — tek tıkla doğrudan göreve atla!</div>
    </div>
    <span class="slide-badge">36 GÖREV • TAM DİZİN</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>No</th>
          <th>Kaynak &amp; Tür</th>
          <th>Görev Başlığı &amp; Konu</th>
          <th>Anahtar Formül / Yöntem</th>
          <th>Git</th>
        </tr>
      </thead>
      <tbody>
        <!-- BLATT 1 -->
        <tr><td><strong>A 1</strong></td><td>Blatt 1 · <span class="teil-badge teil-a">Teil A</span></td><td>Jacobimatrix, Divergenz &amp; Rotation</td><td>\(D\mathbf{f}\), \(\operatorname{div}=\operatorname{spur}(D\mathbf{F})\), antisimetrik \(\operatorname{rot}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b1','auf-a1')">Aç →</button></td></tr>
        <tr><td><strong>A 2</strong></td><td>Blatt 1 · <span class="teil-badge teil-a">Teil A</span></td><td>Produktregeln, Kettenregel &amp; Schwarz</td><td>\(\operatorname{div}(\phi\mathbf{F})\), \(\operatorname{rot}(\phi\mathbf{F})\), \(\operatorname{rot}\nabla\phi=\mathbf{0}\), \(\operatorname{div}\operatorname{rot}\mathbf{F}=0\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b1','auf-a2')">Aç →</button></td></tr>
        <tr><td><strong>A 3</strong></td><td>Blatt 1 · <span class="teil-badge teil-a">Teil A</span></td><td>Radialsymmetrische Funktionen &amp; \(\Delta\)</td><td>\(\operatorname{div}\hat{\mathbf{e}}_r=\frac{n-1}{r}\), \(\Delta h(r)=h''+\frac{n-1}{r}h'\), \(\alpha=2-n\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b1','auf-a3')">Aç →</button></td></tr>
        <tr><td><strong>A 4</strong></td><td>Blatt 1 · <span class="teil-badge teil-a">Teil A</span></td><td>Eine Gleichung für die Rotation</td><td>\(\operatorname{rot}(\mathbf{m}\times\mathbf{x})=2\mathbf{m}\), \(\mathbf{F}=\frac{1}{2a}(\mathbf{m}\times\mathbf{x})+\nabla\phi\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b1','auf-a4')">Aç →</button></td></tr>

        <!-- BLATT 2 -->
        <tr><td><strong>A 5</strong></td><td>Blatt 2 · <span class="teil-badge teil-a">Teil A</span></td><td>Levi-Civita, Graßmann &amp; Jacobi</td><td>\(\sum_k \varepsilon_{ijk}\varepsilon_{kmn}=\delta_{im}\delta_{jn}-\delta_{in}\delta_{jm}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b2','auf-a5')">Aç →</button></td></tr>
        <tr><td><strong>A 6</strong></td><td>Blatt 2 · <span class="teil-badge teil-a">Teil A</span></td><td>Divergenz &amp; Rotation von \(\mathbf{E}\times\mathbf{B}\)</td><td>\(\operatorname{div}(\mathbf{E}\times\mathbf{B})\), \(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\) (Levi-Civita)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b2','auf-a6')">Aç →</button></td></tr>
        <tr><td><strong>A 7</strong></td><td>Blatt 2 · <span class="teil-badge teil-a">Teil A</span></td><td>Gauß–Fourier Parameterintegral \(F(t)\)</td><td>Majorante \(|x|e^{-x^2}\), IBP \(\implies F'=-\frac{t}{2}F \implies \sqrt{\pi}e^{-t^2/4}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b2','auf-a7')">Aç →</button></td></tr>
        <tr><td><strong>A 8</strong></td><td>Blatt 2 · <span class="teil-badge teil-a">Teil A</span></td><td>Parameterintegrale (Leibniz &amp; \(I(\beta)\))</td><td>\(y''+k^2 y=f\) (Leibniz) &amp; \(I(\beta)=\frac{1}{2}\sqrt{\pi/\alpha}\,e^{-\beta^2/(4\alpha)}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b2','auf-a8')">Aç →</button></td></tr>
        <tr><td><strong>B 1</strong></td><td>Blatt 2 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Laplace-Produktregel &amp; 2D-\(\mathbf{F}^\perp\)</td><td>\(\Delta(fg)=f\Delta g+g\Delta f+2\nabla f\cdot\nabla g\), \(\operatorname{div}\mathbf{F}^\perp=-\operatorname{rot}\mathbf{F}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b2','auf-b1')">Aç →</button></td></tr>
        <tr><td><strong>B 2</strong></td><td>Blatt 2 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Rotation eines Radialfeldes</td><td>\(\operatorname{rot}(f(|\mathbf{x}|)\mathbf{x})=\frac{f'(r)}{r}(\mathbf{x}\times\mathbf{x})+\mathbf{0}=\mathbf{0}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b2','auf-b2')">Aç →</button></td></tr>
        <tr><td><strong>B 3</strong></td><td>Blatt 2 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Zeitabhängiges \(\mathbf{B}(t)\) &amp; Maxwell</td><td>\(\mathbf{A}=\frac{bt}{2}(-y,x,0)^\top\), \(\mathbf{E}=-\partial_t\mathbf{A}\), 4 Maxwell + Eichung</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b2','auf-b3')">Aç →</button></td></tr>

        <!-- BLATT 3 -->
        <tr><td><strong>A 9</strong></td><td>Blatt 3 · <span class="teil-badge teil-a">Teil A</span></td><td>Zentralfeld + Gradient \(\implies\) Radialsymm.</td><td>\(\operatorname{rot}(f\hat{\mathbf{e}}_r)=\nabla f\times\hat{\mathbf{e}}_r=\mathbf{0}\), küre eğrisi \(\dot{\gamma}\perp\hat{\mathbf{e}}_r\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b3','auf-a9')">Aç →</button></td></tr>
        <tr><td><strong>A 10</strong></td><td>Blatt 3 · <span class="teil-badge teil-a">Teil A</span></td><td>Kurvenlänge &amp; Umparametrisierung</td><td>\(\mathcal{L}(\gamma_1)=2\pi\), \(\mathcal{L}(\gamma_2)=2\pi\sqrt{2}\), \(\mathcal{L}(\gamma\circ\varphi)=\mathcal{L}(\gamma)\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b3','auf-a10')">Aç →</button></td></tr>
        <tr><td><strong>A 11</strong></td><td>Blatt 3 · <span class="teil-badge teil-a">Teil A</span></td><td>Kurvenintegrale von \(\mathbf{F}=(-y,x)^\top\)</td><td>Birim çember \(=2\pi\), doğru parçası \(=1\) (\(\operatorname{rot}\mathbf{F}=2\neq 0\))</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b3','auf-a11')">Aç →</button></td></tr>
        <tr><td><strong>A 12</strong></td><td>Blatt 3 · <span class="teil-badge teil-a">Teil A</span></td><td>Gradientenfeld &amp; 1. Hauptsatz</td><td>\(\phi(x,y)=x^2 y+e^x+y^2\), \(\phi(1,2)-\phi(0,0)=e+5\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b3','auf-a12')">Aç →</button></td></tr>
        <tr><td><strong>B 4</strong></td><td>Blatt 3 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Kontinuitätsgleichung (Poynting)</td><td>\(u=\frac{1}{2}(|\mathbf{E}|^2+|\mathbf{B}|^2)\), \(\mathbf{S}=\mathbf{E}\times\mathbf{B}\), \(\partial_t u+\operatorname{div}\mathbf{S}=0\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b3','auf-b4')">Aç →</button></td></tr>
        <tr><td><strong>B 5</strong></td><td>Blatt 3 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Geometrie von 4 Kurven (\(\gamma_1\dots\gamma_4\))</td><td>Einfach / Geschlossen / Regulär, Neil-parabolü \(\gamma_3=(t^2,t^3)^\top\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b3','auf-b5')">Aç →</button></td></tr>
        <tr><td><strong>B 6</strong></td><td>Blatt 3 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Kurven auf Kugeloberflächen \(S_r(0)\)</td><td>Radyal projeksiyon + antipod büyük çember \(\cos(\pi t)x+\sin(\pi t)z\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b3','auf-b6')">Aç →</button></td></tr>

        <!-- BLATT 4 -->
        <tr><td><strong>A 13</strong></td><td>Blatt 4 · <span class="teil-badge teil-a">Teil A</span></td><td>Einfacher Zusammenhang (2B &amp; 3B)</td><td>Kesikli halka, eksik çember, küre kabuğu \(H_3\) (\(\mathbb{S}^2\) ipucu)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b4','auf-a13')">Aç →</button></td></tr>
        <tr><td><strong>A 14</strong></td><td>Blatt 4 · <span class="teil-badge teil-a">Teil A</span></td><td>Einfacher Zusammenhang &amp; Löcher</td><td>2B basit bağlantılı \(\implies\) tüm delikler sınırsız (çelişkiyle kanıt)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b4','auf-a14')">Aç →</button></td></tr>
        <tr><td><strong>A 15</strong></td><td>Blatt 4 · <span class="teil-badge teil-a">Teil A</span></td><td>Homotopie geschlossener Kurven</td><td>2-delikli düzlem (HAYIR), çember çıkarılmış \(\mathbb{R}^3\) (HAYIR), ışın (EVET)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b4','auf-a15')">Aç →</button></td></tr>
        <tr><td><strong>A 16</strong></td><td>Blatt 4 · <span class="teil-badge teil-a">Teil A</span></td><td>Potentiale auf nicht-sternförmigen Gebieten</td><td>\(\Phi(x)=\int_{\gamma_x}\mathbf{F}\cdot d\mathbf{x}\), iyi tanımlılık &amp; \(\nabla\Phi=\mathbf{F}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b4','auf-a16')">Aç →</button></td></tr>
        <tr><td><strong>B 7</strong></td><td>Blatt 4 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Einfacher Zusammenhang (\(G_1..G_3, H_1..H_3\))</td><td>Elmas delik (✗), sağ yarı düzlem\(-\overline{B_1}\) (✓), \(B_1\setminus\{0\}\) (✓)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b4','auf-b7')">Aç →</button></td></tr>
        <tr><td><strong>B 8</strong></td><td>Blatt 4 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Homotopie (Öteleme, Ölçekleme, Ters Yön)</td><td>\(H(s,t)\) açık formülleri + CCW vs CW (\(+2\pi \neq -2\pi\))</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b4','auf-b8')">Aç →</button></td></tr>
        <tr><td><strong>B 9</strong></td><td>Blatt 4 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Vektorpotential (Poincaré-Formel)</td><td>\(\mathbf{A}(\mathbf{x})=\int_0^1 \mathbf{F}(t\mathbf{x})\times(t\mathbf{x})\,dt\) + \(\operatorname{rot}\mathbf{A}=\mathbf{F}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b4','auf-b9')">Aç →</button></td></tr>

        <!-- BLATT 5 -->
        <tr><td><strong>A 17</strong></td><td>Blatt 5 · <span class="teil-badge teil-a">Teil A</span></td><td>Vektorpotential (Kompakt Destek Formülü)</td><td>\(\mathbf{A}=(-\int_{-\infty}^y F_3, 0, \int_{-\infty}^y F_1)^\top\), Gauss örneği \(\mathbf{A}=(0,0,g)^\top\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b5','auf-a17')">Aç →</button></td></tr>
        <tr><td><strong>A 18</strong></td><td>Blatt 5 · <span class="teil-badge teil-a">Teil A</span></td><td>Gaußsches Fehlerintegral &amp; Normierung</td><td>\(F'+G'=0 \implies \int_0^\infty e^{-x^2}dx=\frac{\sqrt{\pi}}{2} \implies \int\varphi_{\mu,\sigma}=1\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b5','auf-a18')">Aç →</button></td></tr>
        <tr><td><strong>A 19</strong></td><td>Blatt 5 · <span class="teil-badge teil-a">Teil A</span></td><td>Unstetiges Parameterintegral \(\Phi(s)\)</td><td>\(\Phi(s)=\oint_{\gamma_s}\mathbf{F}_{\text{vort}}\cdot d\mathbf{x}\): \(2\pi\) (\(s<1\)), \(\pi\) (\(s=1\)), \(0\) (\(s>1\))</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b5','auf-a19')">Aç →</button></td></tr>
        <tr><td><strong>A 20</strong></td><td>Blatt 5 · <span class="teil-badge teil-a">Teil A</span></td><td>Parameterintegrale (A8 + A18 Tam Kanıt)</td><td>\(y''+k^2 y=f\) &amp; \(I(\beta)=\frac{1}{2}\sqrt{\pi/\alpha}\,e^{-\beta^2/(4\alpha)}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b5','auf-a20')">Aç →</button></td></tr>
        <tr><td><strong>B 10</strong></td><td>Blatt 5 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>4 Kurvenintegrale &amp; Offenes 27-Eck</td><td>Parabol \(\frac{5}{6}\), helis \(2\pi+2\pi^2\), elips \(\frac{3\pi}{4}ab(a^2+b^2)\), 27-gen \(\frac{52\pi}{27}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b5','auf-b10')">Aç →</button></td></tr>
        <tr><td><strong>B 11</strong></td><td>Blatt 5 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Singularitäten rotationsfreier Felder</td><td>\(\sup|\mathbf{F}|=\infty\) (homotopi büzme) ama \(\lim|\mathbf{F}|=\infty\) gerekmez!</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b5','auf-b11')">Aç →</button></td></tr>
        <tr><td><strong>B 12</strong></td><td>Blatt 5 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Das Coulombfeld &amp; Dirac-Monopol \(\mathbf{A}_\pm\)</td><td>\(\operatorname{div}\mathbf{E}=0,\operatorname{rot}\mathbf{E}=\mathbf{0},\Delta\mathbf{E}=\mathbf{0}\); global \(\mathbf{A}\) YOK (\(\oint=4\pi\))!</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b5','auf-b12')">Aç →</button></td></tr>

        <!-- TEIL 1 FRAGENKATALOG -->
        <tr><td><strong>Frage 1</strong></td><td>Teil 1 · <span class="teil-badge teil-f">Fragenkatalog</span></td><td>\(\operatorname{div}\mathbf{F}=0, \operatorname{rot}\mathbf{F}=\mathbf{0}\): 3 Bölge Sentezi</td><td>\(\mathbb{R}^3\setminus\{0\}\) (∇✓, rot✗), 3 doğru (∇✗, rot✓), \(B_R(0)\) (ikisi ✓)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-teil1','auf-f1')">Aç →</button></td></tr>
        <tr><td><strong>Frage 2</strong></td><td>Teil 1 · <span class="teil-badge teil-f">Fragenkatalog</span></td><td>Coulomb-Eichung (\(\operatorname{div}\mathbf{A}'=0\))</td><td>\(\mathbf{A}'=\mathbf{A}-\nabla\phi \iff \Delta\phi=\operatorname{div}\mathbf{A}\) (Poisson PDE)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-teil1','auf-f2')">Aç →</button></td></tr>
        <tr><td><strong>Frage 3</strong></td><td>Teil 1 · <span class="teil-badge teil-f">Fragenkatalog</span></td><td>Silindirde \(\mathbf{F}\), Sıfırlanmayan \(\mathbf{A}\) (Aharonov–Bohm)</td><td>Poincaré \(\mathbf{A}_{\text{P}}\) vs A17 \(\mathbf{A}_{\text{A17}}\); Stokes \(\oint_{K_R}\mathbf{A}\cdot d\mathbf{x}=\frac{\pi}{3}\neq 0\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-teil1','auf-f3')">Aç →</button></td></tr>
        <tr><td><strong>Frage 4</strong></td><td>Teil 1 · <span class="teil-badge teil-f">Fragenkatalog</span></td><td>Üst Yarı Düzlemde 3 Eğri İntegrali</td><td>\(\gamma\subset H=\{y>0\}\) (e.z.!): \(7\), \(0\) (\(\phi_2=\frac{\pi}{2}-\arctan\frac{x}{y}\)), \(\frac{9919}{4}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-teil1','auf-f4')">Aç →</button></td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- FILTERABLE MASTER ABBREVIATION & SYMBOL GLOSSARY -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📖 Sabit Kısaltma &amp; Sembol Sözlüğü (Canlı Filtreli — <code>ders-anlatim-neon</code>)</div>
      <div style="font-size:13px;color:var(--text-muted)">Blatt 1–5 ve Teil 1 Fragenkatalog boyunca geçen her kısaltmanın ve operatör sembolünün eksiksiz açılımı</div>
    </div>
    <span class="slide-badge">20 KISALTMA &amp; SEMBOL</span>
  </div>
  <input type="search" id="abbrFilter" class="sidebar-search" placeholder="🔎 Kısaltma veya sembol filtrele (örn. KGÜ, PDE, o.B.d.A., gdw, IBP, rot, Levi-Civita, S²)..." />
  <div class="abbr-grid" id="abbrGrid">
    <div class="abbr-chip"><strong>HM3 / HÖMA 3</strong> — <em>Höhere Mathematik III</em> (RWTH Aachen Yüksek Matematik III dersi).</div>
    <div class="abbr-chip"><strong>GÜ (Teil A)</strong> — <em>Globalübung</em> (Büyük amfi alıştırma dersi; föylerdeki A1–A20 soruları).</div>
    <div class="abbr-chip"><strong>KGÜ (Teil B)</strong> — <em>Kleingruppenübung</em> (Küçük grup alıştırması; föylerdeki B1–B12 soruları).</div>
    <div class="abbr-chip"><strong>DGL / ODE</strong> — <em>Differentialgleichung / Ordinary Differential Equation</em> (Adi diferansiyel denklem, ör. \(y''+k^2 y=f\)).</div>
    <div class="abbr-chip"><strong>PDE</strong> — <em>Partial Differential Equation / Partielle DGL</em> (Kısmi diferansiyel denklem, ör. Poisson \(\Delta\phi=\operatorname{div}\mathbf{A}\)).</div>
    <div class="abbr-chip"><strong>o.B.d.A.</strong> — <em>ohne Beschränkung der Allgemeinheit</em> (Genelliği bozmaksızın — kanıtta simetrik özel durum seçimi).</div>
    <div class="abbr-chip"><strong>gdw.</strong> — <em>genau dann, wenn</em> (Ancak ve ancak — çift yönlü mantıksal eşdeğerlik \(\iff\)).</div>
    <div class="abbr-chip"><strong>I.A. / i.A.</strong> — <em>im Allgemeinen</em> (Genel olarak — her zaman geçerli olmak zorunda değil).</div>
    <div class="abbr-chip"><strong>IBP</strong> — <em>Integration by Parts / Partielle Integration</em> (Kısmi integrasyon: \(\int u'v = uv - \int uv'\)).</div>
    <div class="abbr-chip"><strong>FTC / Hauptsatz</strong> — <em>Fundamental Theorem of Calculus / Hauptsatz der Differential- und Integralrechnung</em> (\(\frac{d}{dy}\int_a^y f = f(y)\)).</div>
    <div class="abbr-chip"><strong>e.z.</strong> — <em>einfach zusammenhängend</em> (Basit bağlantılı: bağlantılı ve içindeki her kapalı eğri tek noktaya büzülebilir).</div>
    <div class="abbr-chip"><strong>CCW / CW</strong> — <em>Counter-Clockwise / Clockwise</em> (Saat yönünün tersi = pozitif yönelim / saat yönü = negatif yönelim).</div>
    <div class="abbr-chip"><strong>\(\nabla\) (Nabla)</strong> — <em>Nabla-Operator / Gradient</em> (\(\nabla f = (\partial_x f, \partial_y f, \partial_z f)^\top\): en dik artış yönü).</div>
    <div class="abbr-chip"><strong>\(\operatorname{div}\)</strong> — <em>Divergenz</em> (\(\operatorname{div}\mathbf{F} = \partial_x F_1 + \partial_y F_2 + \partial_z F_3\): kaynak/batak yoğunluğu).</div>
    <div class="abbr-chip"><strong>\(\operatorname{rot}\)</strong> — <em>Rotation</em> (3B: \(\nabla\times\mathbf{F}\), 2B: \(\partial_x F_2 - \partial_y F_1\): yerel girdap yoğunluğu).</div>
    <div class="abbr-chip"><strong>\(\Delta\) (Laplace)</strong> — <em>Laplace-Operator</em> (\(\Delta\phi = \operatorname{div}(\nabla\phi) = \sum_i \partial_i^2\phi\); vektörlerde bileşence uygulanır).</div>
    <div class="abbr-chip"><strong>\(\varepsilon_{ijk}\)</strong> — <em>Levi-Civita-Symbol</em> (Çift permütasyonda \(+1\), tekte \(-1\), tekrarlı indekste \(0\)).</div>
    <div class="abbr-chip"><strong>\(\delta_{ij}\)</strong> — <em>Kronecker-Delta</em> (\(i=j\) iken \(1\), \(i \neq j\) iken \(0\)).</div>
    <div class="abbr-chip"><strong>\(\mathbb{S}^2\)</strong> — <em>Einheitssphäre im \(\mathbb{R}^3\)</em> (3B birim küre yüzeyi \(\{\mathbf{x}\in\mathbb{R}^3 : |\mathbf{x}| = 1\}\)).</div>
    <div class="abbr-chip"><strong>\(\operatorname{supp}(\mathbf{F})\)</strong> — <em>Träger (Support)</em> (Fonksiyonun sıfırdan farklı olduğu noktaların kapanışı; sınırlıysa kompakt destek).</div>
  </div>
</div>

<div style="text-align:right;margin-top:18px">
  <button class="done-toggle" data-done="sec-huk-overview" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
