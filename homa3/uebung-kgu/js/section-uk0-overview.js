window.HM3_UK_SECTIONS = window.HM3_UK_SECTIONS || {};

/* ============================================================================
   SECTION 1 (OVERVIEW): YOL HARİTASI, 65 GÖREV DİZİNİ & KISALTMALAR
============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-overview'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">HÖMA 3 Birleşik Übung &amp; KGÜ Portalı (WiSe 2026/27)</span>
    <span class="hero-tag">Blatt 1–9 + Teil 1 Fragenkatalog (65 Tam Çözüm)</span>
    <span class="hero-tag">Hesap Makinesiz • Sıfır Atlanan Adım</span>
    <span class="hero-tag">5 Canlı SVG Lab • 36 Soruluk Quiz</span>
  </div>
  <h1>HÖMA 3 Birleşik Übung &amp; KGÜ Master Rehberi — Blatt 1–9 + Teil 1 (65 Görev)</h1>
  <p>RWTH Aachen <span class="de-term" data-tr="Uygulamalı Analiz Kürsüsü (HÖMA 3 dersi)">Lehrstuhl für Angewandte Analysis</span> (<strong>Prof. Dr. C. Melcher &amp; Priv. Doz. O. Wittich</strong>, WiSe 2026/27) tarafından yayınlanan <strong>Übungsblatt 1–9</strong> (<strong>Teil A Globalübung: A1–A36</strong> + <strong>Teil B KGÜ: B1–B24 &amp; ★ Ziegenproblem</strong>) ve <strong>Teil 1 Fragenkatalog (Frage 1–4)</strong> föylerindeki <strong>65 görevin tamamı</strong>, sıfır ön bilgi varsayımıyla, tek bir cebirsel adım dahi atlanmadan ve her soru tipine 1'e 1 özgün pratik sorularla burada bir araya getirildi.</p>
</div>

<div class="callout">
  <div class="callout-title">Neden Tek Bir Birleşik Übung &amp; KGÜ Portalı? (+ Modüler Genişleme Garantisi)</div>
  HÖMA 3'te her hafta yayınlanan <span class="de-term" data-tr="Haftalık Alıştırma Föyü">Übungsblatt</span> iki parçadan oluşur: <strong><span class="teil-badge teil-a">Teil A · Globalübung</span></strong> (büyük amfide çözülen ana teorik/hesaplama soruları: <strong>A1–A36</strong>) ve <strong><span class="teil-badge teil-b">Teil B · KGÜ</span></strong> (<span class="de-term" data-tr="Küçük Grup Alıştırması">Kleingruppenübung</span> dersinde birlikte işlenen pekiştirme/kanıt soruları: <strong>B1–B24 + ★ Ziegenproblem</strong>). Ayrıca <strong><span class="teil-badge teil-f">Teil 1 · Fragenkatalog</span></strong> (<strong>Frage 1–4</strong>) vektör analizi ve eğri integrallerini sentezler. Her Blatt doğrudan ilgili <strong>Skript</strong>, <strong>İzlenecekler (Video)</strong> ve <strong>Soru Reçeteleri</strong> modülleriyle çapraz bağlıdır!
  <div style="margin-top:8px"><span class="future-pill">Modüler Mimari: Blatt 10+ &amp; Teil 2+ eklendiğinde mevcut Blatt 1–9 dosyalarına dokunulmadan doğrudan tak-çalıştır olarak bağlanacaktır.</span></div>
</div>

<div class="intuition-box">
  <strong>Bu Portalı Nasıl Kullanmalısın? (Adım Adım Çalışma Akışı):</strong>
  Her görev kartında (<span class="de-term" data-tr="Soru Kartı">Aufgabe</span>) önce Almanca–Türkçe soru metnini ve sembol tablosunu incele, ardından <strong>Sonraki Adım ▶</strong> düğmesiyle adım adım cebirsel çözümü aç ve her satırın altındaki <em>"Bu adımda ne yaptık ve neden?"</em> notunu oku. Çözümün sonundaki <strong>El İle Sağlama (<span class="de-term" data-tr="Mantık ve Sınır Doğrulaması">Plausibilitätsprüfung</span>)</strong> kutusunu kontrol et, mor <strong>Sana Özel Özgün Alıştırma</strong> kartında önce kendin dene (takılırsan <strong>İpucu 1 → 2 → 3 → Tam Çözüm</strong> aç!), ve sonunda <strong>5 Canlı SVG Lab + 36 Soruluk Quiz</strong> ile kendini sına!
</div>

<!-- VISUAL MIND MAP -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Blatt 1–9 + Teil 1 ↔ Skript (Kap. 1–4, 8–9) Görsel Zihin Haritası</div>
      <div style="font-size:13px;color:var(--text-muted)">65 görevin Skript konularına, videolara ve soru reçetelerine nasıl bağlandığını tek bakışta gör</div>
    </div>
    <span class="slide-badge">65 GÖREV • KAP. 1–4, 8–9</span>
  </div>
  <div class="diagram-box">
    <svg viewBox="0 0 920 278" width="920" height="278" role="img" aria-label="HÖMA 3 Blatt 1-9 ve Teil 1 Görsel Zihin Haritası">
      <defs>
        <marker id="huk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
      </defs>

      <!-- Block 1: Kap. 1-2 (Blatt 1-5) -->
      <rect x="10" y="16" width="212" height="148" rx="12" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="116" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">1. Vektör &amp; Eğri (Kap. 1–2)</text>
      <text x="116" y="57" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text)">Blatt 1–5 · Teil 1 (36 Görev)</text>
      <text x="116" y="77" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Df, ∇, div, rot, Δ, ε_ijk</text>
      <text x="116" y="94" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Topoloji, Homotopi, Poincaré</text>
      <text x="116" y="111" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Leibniz, Gauß, Φ(s), Coulomb</text>
      <text x="116" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">A1–A20 · B1–B12 · F1–F4</text>
      <text x="116" y="148" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">Lab 1, 2, 3 • Video K01–K03</text>

      <line x1="222" y1="90" x2="238" y2="90" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#huk-arr)" />

      <!-- Block 2: Kap. 3-4 (Blatt 6-7) -->
      <rect x="242" y="16" width="212" height="148" rx="12" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="2" />
      <text x="348" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">2. İntegral &amp; 2B Stokes (3–4)</text>
      <text x="348" y="57" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text)">Blatt 6 + Blatt 7 İlk Yarı</text>
      <text x="348" y="77" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Fubini sınırları (A21, B13)</text>
      <text x="348" y="94" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Cavalieri, 2B/3B Normalb.</text>
      <text x="348" y="111" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Schwerpunkt, Kreisring, 2 Delik</text>
      <text x="348" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">A21–A26 · B13–B17</text>
      <text x="348" y="148" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--accent-purple)">HM3-09, 10, 17 • Video K03–K04</text>

      <line x1="454" y1="90" x2="470" y2="90" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#huk-arr)" />

      <!-- Block 3: Kap. 8 Fourier (Blatt 7-8) -->
      <rect x="474" y="16" width="212" height="148" rx="12" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="580" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-amber)">3. Fourierreihen (Kap. 8)</text>
      <text x="580" y="57" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text)">Blatt 7 Sonu + Blatt 8 Tamamı</text>
      <text x="580" y="77" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Simetri, |sin x|, Dirichlet D_N</text>
      <text x="580" y="94" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">x sin x, Faltung (|x|), 2L (eᵗ)</text>
      <text x="580" y="111" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Türev (x²→x→Sägez.), Gibbs!</text>
      <text x="580" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-amber)">A27–A32 · B18–B21</text>
      <text x="580" y="148" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--accent-amber)">Lab 4 • HM3-13, 14, 18 • K08</text>

      <line x1="686" y1="90" x2="702" y2="90" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#huk-arr)" />

      <!-- Block 4: Kap. 9 Stochastik (Blatt 9) -->
      <rect x="706" y="16" width="204" height="148" rx="12" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2" />
      <text x="808" y="38" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">4. Stochastik (Kap. 9)</text>
      <text x="808" y="57" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text)">Blatt 9 Tamamı (8 Görev)</text>
      <text x="808" y="77" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Union Bound &amp; Borel–Cantelli</text>
      <text x="808" y="94" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Çarpım Kuralı, Pólya, Bayes</text>
      <text x="808" y="111" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Min |Ω|, 2 vs 4 Motor, ★ Monty</text>
      <text x="808" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">A33–A36 · B22–B24 · ★</text>
      <text x="808" y="148" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--accent-green)">Lab 5 • HM3-15, 19 • K09</text>

      <!-- Bottom synthesis bridge -->
      <rect x="28" y="186" width="864" height="76" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="460" y="210" text-anchor="middle" font-size="12.4" font-weight="800" fill="var(--rwth-blue)">Tam Müfredat Senkronizasyonu: Skript ↔ Übung/KGÜ (65 Görev) ↔ Videolar ↔ 19 Soru Reçetesi</text>
      <text x="460" y="231" text-anchor="middle" font-size="11" fill="var(--text)">Blatt 1–5: Vektör, Topoloji, Parametre • Blatt 6–7: Fubini, 2B/3B Normalb., 2B Stokes/Green • Blatt 7–8: Fourier, Faltung, Gibbs</text>
      <text x="460" y="250" text-anchor="middle" font-size="11" fill="var(--text-muted)">Blatt 9: σ-Alttoplamsallık, Borel–Cantelli, Pólya, Bayes, Güvenilirlik &amp; ★ Ziegenproblem (1/(1+q) ∈ [1/2, 1])</text>
    </svg>
  </div>
</div>

<!-- 65-TASK MASTER INDEX & JUMP TABLE -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">65 Görevlik Eksiksiz Dizin &amp; Soru Tipi Hızlı Atlama Tablosu</div>
      <div style="font-size:13px;color:var(--text-muted)">Blatt 1–9 (Teil A: A1–A36, Teil B KGÜ: B1–B24 + ★) ve Teil 1 Fragenkatalog (Frage 1–4) — tek tıkla doğrudan göreve atla!</div>
    </div>
    <span class="slide-badge">65 GÖREV • TAM DİZİN</span>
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
        <tr><td><strong>B 7</strong></td><td>Blatt 4 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Einfacher Zusammenhang (\(G_1,\dots,G_3,\; H_1,\dots,H_3\))</td><td>Elmas delik (✗), sağ yarı düzlem\(-\overline{B_1}\) (✓), \(B_1\setminus\{0\}\) (✓)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b4','auf-b7')">Aç →</button></td></tr>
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

        <!-- BLATT 6 -->
        <tr><td><strong>A 21</strong></td><td>Blatt 6 · <span class="teil-badge teil-a">Teil A</span></td><td>Grenzen des Satzes von Fubini</td><td>\((2-xy)xye^{-xy}\): \(\int_0^1\int_0^\infty = 0 \neq 1 = \int_0^\infty\int_0^1\) (\(\iint |f|=\infty\))</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b6','auf-a21')">Aç →</button></td></tr>
        <tr><td><strong>A 22</strong></td><td>Blatt 6 · <span class="teil-badge teil-a">Teil A</span></td><td>Cavalieri: Kegel mit beliebiger Grundfläche</td><td>\(S(z_0)=(1-z_0/h)A\), \(\operatorname{Area}\propto\lambda^2 \implies \operatorname{vol}=\frac{1}{3}\operatorname{Area}(A)h\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b6','auf-a22')">Aç →</button></td></tr>
        <tr><td><strong>A 23</strong></td><td>Blatt 6 · <span class="teil-badge teil-a">Teil A</span></td><td>Integration über Normalbereiche</td><td>\(G=G_1\cup G_2\) (\(x=1\) kırılımı), \(\int_G x^2 y = \frac{67}{120}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b6','auf-a23')">Aç →</button></td></tr>
        <tr><td><strong>A 24</strong></td><td>Blatt 6 · <span class="teil-badge teil-a">Teil A</span></td><td>Satz von Stokes in der Ebene (Dreieck)</td><td>\(\mathbf{F}=(-y^2,x^2)^\top\), 3 kenar = \(\iint_D (2x+2y) = 2\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b6','auf-a24')">Aç →</button></td></tr>
        <tr><td><strong>B 13</strong></td><td>Blatt 6 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Satz von Fubini (Sıra Değişimi)</td><td>\(\int_0^1\int_1^3 \ln(y)y^x = 2\); \(\int_0^1\int_0^1 x e^{xy} = e - 2\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b6','auf-b13')">Aç →</button></td></tr>
        <tr><td><strong>B 14</strong></td><td>Blatt 6 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Schwerpunkt ebener Fläche \(x^2\le y\le 2\)</td><td>Simetriden \(x_S = 0\), \(y_S = \frac{16\sqrt{2}/5}{8\sqrt{2}/3} = \frac{6}{5}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b6','auf-b14')">Aç →</button></td></tr>
        <tr><td><strong>B 15</strong></td><td>Blatt 6 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Kreisring \(1\le r^2\le 4\) (Kutupsalsız!)</td><td>4 kartezyen Normalbereich \(R_1\dots R_4\), \(\int_R x^2 = \frac{15\pi}{4}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b6','auf-b15')">Aç →</button></td></tr>

        <!-- BLATT 7 -->
        <tr><td><strong>A 25</strong></td><td>Blatt 7 · <span class="teil-badge teil-a">Teil A</span></td><td>3D Normalbereich &amp; Oktaeder-Volumen</td><td>Yarım kesik koni \(\int_G xz = \frac{62}{15}\); \(|x|+|y|+|z|\le 1\): \(\operatorname{vol}=\frac{4}{3}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b7','auf-a25')">Aç →</button></td></tr>
        <tr><td><strong>A 26</strong></td><td>Blatt 7 · <span class="teil-badge teil-a">Teil A</span></td><td>Volumen schräger Zylinder (\(-1-x\le z\le 1+x\))</td><td>\(\iint_{B_1}(2+2x)\,d(x,y) = 2\pi + 0 = 2\pi\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b7','auf-a26')">Aç →</button></td></tr>
        <tr><td><strong>A 27</strong></td><td>Blatt 7 · <span class="teil-badge teil-a">Teil A</span></td><td>Fourierkoeffizienten: Verschiebung &amp; Symmetrie</td><td>\(\int_z^{z+2\pi}=\int_0^{2\pi}\); çift \(\Rightarrow b_k=0\), tek \(\Rightarrow a_k=0\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b7','auf-a27')">Aç →</button></td></tr>
        <tr><td><strong>A 28</strong></td><td>Blatt 7 · <span class="teil-badge teil-a">Teil A</span></td><td>Fourierpolynome \(|\sin x|\) &amp; \(\|T_N-T_M\|_2^2\)</td><td>\(a_0=\frac{4}{\pi}, a_{2m}=\frac{-4}{\pi(4m^2-1)}\); \(\|T_N-T_M\|_2^2 = \frac{1}{2}\sum_{M+1}^N a_k^2\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b7','auf-a28')">Aç →</button></td></tr>
        <tr><td><strong>B 16</strong></td><td>Blatt 7 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Viertelkugel: 3D Normalbereich &amp; Cavalieri</td><td>\(\int_G yz = \frac{2}{15}\); Cavalieri \(\operatorname{vol}(G) = \frac{\pi}{3}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b7','auf-b16')">Aç →</button></td></tr>
        <tr><td><strong>B 17</strong></td><td>Blatt 7 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Randorientierung bei zwei Löchern</td><td>Dış CCW (\(+9\pi\)) + 2 delik CW (\(-\frac{\pi}{4}-\frac{\pi}{4}\)) = Green \(\frac{17\pi}{2}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b7','auf-b17')">Aç →</button></td></tr>
        <tr><td><strong>B 18</strong></td><td>Blatt 7 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Dirichlet-Kern \(D_N(t)\) &amp; \(T_N^2 = T_N\)</td><td>\(T_N f = D_N\ast f\), \(D_N(t) = \frac{\sin((N+1/2)t)}{\sin(t/2)}\) (\(2N+1\))</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b7','auf-b18')">Aç →</button></td></tr>

        <!-- BLATT 8 -->
        <tr><td><strong>A 29</strong></td><td>Blatt 8 · <span class="teil-badge teil-a">Teil A</span></td><td>Fourier-Reihe von \(x\sin x\) &amp; \(T_N f(0)\to 0\)</td><td>\(a_0=-2, a_1=-\frac{1}{2}, b_1=\pi, a_k=\frac{2}{k^2-1}\); \(T_N(0)=-\frac{1}{N}-\frac{1}{N+1}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b8','auf-a29')">Aç →</button></td></tr>
        <tr><td><strong>A 30</strong></td><td>Blatt 8 · <span class="teil-badge teil-a">Teil A</span></td><td>Periodische Faltung &amp; \(|x|\) aus \(\chi\ast\chi\)</td><td>\(c_k(f\ast g)=c_k(f)c_k(g)\), \(\chi\ast\chi=\frac{|x|}{2\pi} \implies c_{2m+1}(|x|)=\frac{-2}{\pi(2m+1)^2}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b8','auf-a30')">Aç →</button></td></tr>
        <tr><td><strong>A 31</strong></td><td>Blatt 8 · <span class="teil-badge teil-a">Teil A</span></td><td>\(2L\)-Periodische Fourierreihe (\(f(t)=e^t\))</td><td>\(g(x)=f(\frac{L}{\pi}x)\), \(c_k=\frac{(-1)^k\sinh(1)}{1-i\pi k}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b8','auf-a31')">Aç →</button></td></tr>
        <tr><td><strong>A 32</strong></td><td>Blatt 8 · <span class="teil-badge teil-a">Teil A</span></td><td>Einweggleichrichtung (\(\sin x\) auf \([0,\pi)\))</td><td>\(c_{\pm 1}=\mp\frac{i}{4}, c_{2m}=\frac{1}{\pi(1-4m^2)}\); \(\frac{1}{2}(\sin x+|\sin x|)\) + A28</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b8','auf-a32')">Aç →</button></td></tr>
        <tr><td><strong>B 19</strong></td><td>Blatt 8 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Halber Sägezahn &amp; Gerade/Ungerade Zerlegung</td><td>\(c_0=\frac{\pi}{4}\), \(f = \frac{|x|}{2}\text{ (çift: }a_k) + \frac{x}{2}\text{ (tek: }b_k)\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b8','auf-b19')">Aç →</button></td></tr>
        <tr><td><strong>B 20</strong></td><td>Blatt 8 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Verschiebung, stückweise \(C^1\) Ableitung &amp; Sägezahn</td><td>\(c_k(f_\tau)=e^{ik\tau}c_k\), \(c_k(f')=ikc_k\); \(x^2\to x\to\frac{\pi-x}{2}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b8','auf-b20')">Aç →</button></td></tr>
        <tr><td><strong>B 21</strong></td><td>Blatt 8 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Gibbssches Phänomen (Rechteckschwingung)</td><td>Riemann toplamı \(\to\frac{1}{\pi}\int_0^\pi\frac{\sin t}{t}dt > \frac{1}{2}\) (\([0,\sqrt{6}]\) böl!)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b8','auf-b21')">Aç →</button></td></tr>

        <!-- BLATT 9 -->
        <tr><td><strong>A 33</strong></td><td>Blatt 9 · <span class="teil-badge teil-a">Teil A</span></td><td>Vereinigungsabschätzung &amp; Borel–Cantelli</td><td>\(\sigma\)-alttoplamsallık, \(\mathbb{P}(\bigcap A_i)\ge 1-\sum\varepsilon_i\), \(\mathbb{P}(\limsup A_i)=0\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b9','auf-a33')">Aç →</button></td></tr>
        <tr><td><strong>A 34</strong></td><td>Blatt 9 · <span class="teil-badge teil-a">Teil A</span></td><td>Multiplikationsregel &amp; Unabhängigkeit</td><td>Tümevarımla zincir kuralı; ortak bağımsızlık \(\Rightarrow \mathbb{P}(C\mid A\cap B)=\mathbb{P}(C)\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b9','auf-a34')">Aç →</button></td></tr>
        <tr><td><strong>A 35</strong></td><td>Blatt 9 · <span class="teil-badge teil-a">Teil A</span></td><td>Pólyas Urne</td><td>\(\mathbb{P}(R_n)=\frac{r}{r+b}\) (1. adıma koşullama!), \(\mathbb{P}(R_1\mid R_2)=\frac{r+c}{r+b+c}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b9','auf-a35')">Aç →</button></td></tr>
        <tr><td><strong>A 36</strong></td><td>Blatt 9 · <span class="teil-badge teil-a">Teil A</span></td><td>Radarkontrolle (GTW &amp; Bayes)</td><td>\(\mathbb{P}(W\cup B)=0{,}5\), \(\mathbb{P}(Z)=0{,}12\), \(\mathbb{P}(R\mid Z)=0{,}25\) (bağımlı)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b9','auf-a36')">Aç →</button></td></tr>
        <tr><td><strong>B 22</strong></td><td>Blatt 9 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Scharfe Schranken &amp; Minimales \(|\Omega|\)</td><td>\(0{,}1\le\mathbb{P}(A\cap B)\le 0{,}4\); \(\mathbb{P}=0{,}3 \implies\) 4 pozitif atom \(\Rightarrow |\Omega|_{\min}=4\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b9','auf-b22')">Aç →</button></td></tr>
        <tr><td><strong>B 23</strong></td><td>Blatt 9 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Zwei oder vier Triebwerke</td><td>\(p_4-p_2 = \vartheta^2(\vartheta-1)(3\vartheta-1)\): \(\vartheta < \frac{1}{3}\) ise 4 motor!</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b9','auf-b23')">Aç →</button></td></tr>
        <tr><td><strong>B 24</strong></td><td>Blatt 9 · <span class="teil-badge teil-b">Teil B · KGÜ</span></td><td>Zusammensetzung einer Gruppe (Diabetes)</td><td>\(\mathbb{P}(D)=0{,}026\), bağımsız değil, \(\mathbb{P}(M\mid D)=\frac{10}{13}\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b9','auf-b24')">Aç →</button></td></tr>
        <tr><td><strong>★</strong></td><td>Blatt 9 · <span class="teil-badge teil-f">★ Bonus KGÜ</span></td><td>Das Ziegenproblem (Monty Hall)</td><td>Kal \(\frac{1}{3}\) vs Değiştir \(\frac{2}{3}\); \(\mathbb{P}(A_3\mid M_2)=\frac{1}{1+q} \in [\frac{1}{2}, 1]\)</td><td><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b9','auf-star9')">Aç →</button></td></tr>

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
      <div class="card-title">Sabit Kısaltma &amp; Sembol Sözlüğü (Canlı Filtreli)</div>
      <div style="font-size:13px;color:var(--text-muted)">Blatt 1–9 ve Teil 1 Fragenkatalog boyunca geçen her kısaltmanın ve operatör sembolünün eksiksiz açılımı</div>
    </div>
    <span class="slide-badge">28 KISALTMA &amp; SEMBOL</span>
  </div>
  <input type="search" id="abbrFilter" class="sidebar-search" placeholder="Kısaltma veya sembol filtrele (örn. KGÜ, GTW, Fubini, Dirichlet, Gibbs, Pólya, rot, Levi-Civita)..." />
  <div class="abbr-grid" id="abbrGrid">
    <div class="abbr-chip"><strong>HM3 / HÖMA 3</strong> — <em>Höhere Mathematik III</em> (RWTH Aachen Yüksek Matematik III dersi).</div>
    <div class="abbr-chip"><strong>GÜ (Teil A)</strong> — <em>Globalübung</em> (Büyük amfi alıştırma dersi; föylerdeki A1–A36 soruları).</div>
    <div class="abbr-chip"><strong>KGÜ (Teil B)</strong> — <em>Kleingruppenübung</em> (Küçük grup alıştırması; föylerdeki B1–B24 ve ★ soruları).</div>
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
    <div class="abbr-chip"><strong>\(\operatorname{Area} / \operatorname{vol}\)</strong> — <em>Flächeninhalt / Volumen</em> (2B alan ve 3B hacim: Cavalieri \(\operatorname{vol}=\int A(z)\,dz\)).</div>
    <div class="abbr-chip"><strong>\(D_N(t)\)</strong> — <em>Dirichlet-Kern</em> (\(\sum_{k=-N}^N e^{ikt} = \frac{\sin((N+1/2)t)}{\sin(t/2)}\); \(T_N f = D_N \ast f\)).</div>
    <div class="abbr-chip"><strong>\(f \ast g\)</strong> — <em>Periodische Faltung</em> (\(\frac{1}{2\pi}\int_0^{2\pi} f(x-y)g(y)\,dy\); Fourier'de \(c_k(f\ast g)=c_k(f)c_k(g)\)).</div>
    <div class="abbr-chip"><strong>\(\operatorname{Si}(\pi)\)</strong> — <em>Integralsinus</em> (\(\int_0^\pi \frac{\sin t}{t}\,dt \approx 1{,}8519\); Gibbs tepesi \(\frac{1}{\pi}\operatorname{Si}(\pi) \approx 0{,}5895\)).</div>
    <div class="abbr-chip"><strong>\((\Omega, \mathcal{E}, \mathbb{P})\)</strong> — <em>Wahrscheinlichkeitsraum</em> (Örneklem uzayı \(\Omega\), olay \(\sigma\)-cebiri \(\mathcal{E}\), olasılık ölçüsü \(\mathbb{P}\)).</div>
    <div class="abbr-chip"><strong>GTW</strong> — <em>Gesetz der totalen Wahrscheinlichkeit</em> (Toplam Olasılık Yasası: \(\mathbb{P}(B)=\sum \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)\)).</div>
    <div class="abbr-chip"><strong>\(\limsup A_i\)</strong> — <em>Unendlich oft</em> (\(\bigcap_{k=1}^\infty\bigcup_{i=k}^\infty A_i\): sonsuz sayıda \(A_i\)'nin gerçekleşmesi; Borel–Cantelli).</div>
    <div class="abbr-chip"><strong>\(\vartheta,\; q\)</strong> — <em>Modellparameter</em> (B23 motor arıza olasılığı \(\vartheta\in(0,1)\); ★ Ziegenproblem sunucu parametresi \(q\in[0,1]\)).</div>
  </div>
</div>

<div style="text-align:right;margin-top:18px">
  <button class="done-toggle" data-done="sec-huk-overview" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
