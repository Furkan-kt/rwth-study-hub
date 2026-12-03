window.HM3_UK_SECTIONS = window.HM3_UK_SECTIONS || {};

/* ============================================================================
   HÖMA 3 ÜBUNG & KGÜ — ÜBUNGSBLATT 1 (WS 2026, 12.10.2026)
   Teil A (Globalübung): Aufgabe A 1, A 2, A 3, A 4
   ============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b1'] = String.raw`
<div class="section-hero section-header">
  <div class="tag-row">
    <span class="hero-tag">Übungsblatt 1 • 12.10.2026</span>
    <span class="teil-badge teil-a">Teil A · Globalübung (A1–A4)</span>
    <span class="hero-tag">Vektoranalysis Temelleri</span>
    <span class="hero-tag">4 Görev + 4 Özgün Pratik + 2 Mini-Quiz</span>
  </div>
  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap">
    <div>
      <h1>Übungsblatt 1 — Jacobimatrix, Divergenz, Rotation &amp; Radial-Laplace</h1>
      <p>Prof. Dr. C. Melcher &amp; Priv. Doz. O. Wittich (Lehrstuhl für Angewandte Analysis, RWTH Aachen) — 1. alıştırma föyündeki <strong>A 1, A 2, A 3 ve A 4</strong> sorularının tamamı, sıfır ön bilgi varsayımıyla, tek bir cebirsel adım atlanmadan ve 1'e 1 paralel alıştırmalarla.</p>
    </div>
    <button class="done-toggle" data-done="sec-huk-b1" type="button">☐ Blatt 1 Tamamlandı</button>
  </div>
</div>

<div class="sub-jump" aria-label="Übungsblatt 1 hızlı atlama çubuğu">
  <a href="#auf-a1">A 1 · Jacobimatrix</a>
  <a href="#prac-b1-1">Pratik 1</a>
  <a href="#auf-a2">A 2 · Produkt/Kettenregel</a>
  <a href="#prac-b1-2">Pratik 2</a>
  <a href="#auf-a3">A 3 · Radial-Laplace</a>
  <a href="#prac-b1-3">Pratik 3</a>
  <a href="#auf-a4">A 4 · a rot F = m</a>
  <a href="#prac-b1-4">Pratik 4</a>
  <a href="#mq-b1">Mini Quiz</a>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">Blatt 1 Kısaltmalar &amp; Operatör Özeti (Sıfırdan Başlangıç)</div>
    <span class="badge cyan">Tüm Kısaltmalar Açık</span>
  </div>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>HM3</strong> — <em>Höhere Mathematik III</em> (Yüksek Matematik III)</div>
    <div class="abbr-chip"><strong>WS</strong> — <em>Wintersemester</em> (Kış Dönemi, WS 2026/27)</div>
    <div class="abbr-chip"><strong>Teil A</strong> — <em>Globalübung</em> (Büyük amfide anlatılan ana alıştırma görevleri)</div>
    <div class="abbr-chip"><strong>\(C^1 / C^2\)</strong> — <em>1-mal / 2-mal stetig differenzierbar</em> (1 / 2 kez sürekli türevlenebilir)</div>
    <div class="abbr-chip"><strong>\(D\mathbf{f}\)</strong> — <em>Jacobimatrix</em> (Tüm 1. mertebe kısmi türevlerin matrisi)</div>
    <div class="abbr-chip"><strong>\(\operatorname{spur}(M)\)</strong> — <em>Spur / Trace</em> (Kare matrisin ana köşegen elemanlarının toplamı)</div>
    <div class="abbr-chip"><strong>\(\operatorname{div} / \operatorname{rot} / \Delta\)</strong> — <em>Divergenz / Rotation / Laplace-Operator</em></div>
    <div class="abbr-chip"><strong>\(\hat{\mathbf{e}}_r = \mathbf{x}/|\mathbf{x}|\)</strong> — <em>Radialer Einheitsvektor</em> (Orijinden dışa bakan birim vektör)</div>
  </div>
</div>

<!-- ==================== AUFGABE A 1 ==================== -->
<div class="aufgabe-card" id="auf-a1">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge">Aufgabe A 1</span>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Jacobimatrix, Divergenz und Rotation</div>
    </div>
    <span class="page-ref">Blatt 1 · S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>(a) Sei \(U \subset \mathbb{R}^n\) offen und \(\mathbf{f} = (f_1, \dots, f_m)^T : U \to \mathbb{R}^m\) stetig differenzierbar. Begründen Sie, dass \(D\mathbf{f}(\mathbf{x}) = \bigl((\nabla f_1(\mathbf{x}))^T;\; \dots;\; (\nabla f_m(\mathbf{x}))^T\bigr)\) (satırlar hâlinde), und folgern Sie für \(\mathbf{v} \in \mathbb{R}^n\), dass \(D\mathbf{f}(\mathbf{x})\mathbf{v} = (\nabla f_1(\mathbf{x}) \cdot \mathbf{v},\; \dots,\; \nabla f_m(\mathbf{x}) \cdot \mathbf{v})^T\).</em><br />
    <em>(b) Berechnen Sie die Jacobimatrix, die Divergenz und die Rotation des Vektorfeldes \(\mathbf{F} : \mathbb{R}^3 \to \mathbb{R}^3\), \(\mathbf{F}(x_1, x_2, x_3) = (x_1,\; x_2 x_3,\; 2x_3^2)^T\). Wie lassen sich die Divergenz und die Rotation aus der Jacobimatrix ablesen?</em></p>
    <p><strong>Türkçe:</strong><br />
    (a) Açık \(U \subset \mathbb{R}^n\) üzerinde sürekli türevlenebilir (\(C^1\)) \(\mathbf{f} = (f_1,\dots,f_m)^T\) için Jacobi matrisi \(D\mathbf{f}(\mathbf{x})\)'in satırlarının \((\nabla f_i(\mathbf{x}))^T\) olduğunu gerekçelendiriniz ve her \(\mathbf{v}\in\mathbb{R}^n\) için \(D\mathbf{f}(\mathbf{x})\mathbf{v}\) çarpımının bileşenlerinin \(\nabla f_i(\mathbf{x})\cdot\mathbf{v}\) olduğunu gösteriniz.<br />
    (b) \(\mathbf{F}(x_1, x_2, x_3) = (x_1,\; x_2 x_3,\; 2x_3^2)^T\) alanının Jacobi matrisini, diverjansını ve rotasyonelini hesaplayınız. Diverjans ve rotasyonel doğrudan Jacobi matrisinden nasıl okunur?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p><span class="de-term" data-tr="Jacobi matrisi: m çıktılı, n girdili bir dönüşümün tüm 1. mertebe kısmi türevlerini satır=çıktı, sütun=girdi kuralıyla toplayan m×n matrisi.">Jacobimatrix</span> \(D\mathbf{F}\), bir vektör alanının tüm yerel türev bilgisini taşıyan ana kontrol panelidir! Bu \(3\times 3\) tablonun <strong>ana köşegen elemanlarını toplarsan</strong> sana doğrudan <span class="de-term" data-tr="Iraksama (Diverjans): yerel kaynak yoğunluğu, Jacobi matrisinin izi (köşegen toplamı).">Divergenz</span>'i verir; <strong>köşegen dışındaki simetrik çiftleri birbirinden çıkarırsan</strong> sana doğrudan <span class="de-term" data-tr="Rotasyonel: yerel girdap yoğunluğu, Jacobi matrisinin köşegen dışı ters simetrik farklarından okunur.">Rotation</span>'u verir!</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Boyut / Tür</th></tr>
      </thead>
      <tbody>
        <tr><td>\(D\mathbf{f}(\mathbf{x})\)</td><td>Jacobimatrix an der Stelle \(\mathbf{x}\)</td><td>\((i,j)\) elemanı \(\frac{\partial f_i}{\partial x_j}(\mathbf{x})\) olan türev matrisi</td><td>\(m \times n\) matris</td></tr>
        <tr><td>\(\nabla f_i(\mathbf{x})\)</td><td>Gradient der \(i\)-ten Komponente</td><td>\(f_i\)'nin tüm kısmi türevlerinden oluşan sütun vektörü</td><td>\(n \times 1\) sütun vektörü</td></tr>
        <tr><td>\(J_{ij}\)</td><td>Matrixeintrag \(\partial_j F_i\)</td><td>Jacobi matrisinin \(i\). satır, \(j\). sütun elemanı</td><td>Skaler fonksiyon</td></tr>
        <tr><td>\(\operatorname{spur}(D\mathbf{F})\)</td><td>Spur (Trace)</td><td>Köşegen elemanları toplamı \(J_{11} + J_{22} + J_{33}\)</td><td>Skaler (\(= \operatorname{div}\mathbf{F}\))</td></tr>
      </tbody>
    </table>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 200" width="680" height="200" role="img" aria-label="3x3 Jacobi matrisinden Divergenz (köşegen toplamı) ve Rotation (köşegen dışı farklar) okuma şeması">
      <!-- Matrix brackets -->
      <text x="155" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Jacobi Matrisi J = DF (3×3)</text>
      <path d="M 52 38 L 40 38 L 40 176 L 52 176" fill="none" stroke="var(--text)" stroke-width="2.4" />
      <path d="M 258 38 L 270 38 L 270 176 L 258 176" fill="none" stroke="var(--text)" stroke-width="2.4" />
      <!-- Diagonal cells (div) -->
      <rect x="56" y="44" width="62" height="38" rx="6" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.8" />
      <rect x="124" y="88" width="62" height="38" rx="6" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.8" />
      <rect x="192" y="132" width="62" height="38" rx="6" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.8" />
      <!-- Off-diagonal cells (rot pairs) -->
      <rect x="124" y="44" width="62" height="38" rx="6" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.4" />
      <rect x="56" y="88" width="62" height="38" rx="6" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.4" />
      <rect x="192" y="44" width="62" height="38" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.4" />
      <rect x="56" y="132" width="62" height="38" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.4" />
      <rect x="192" y="88" width="62" height="38" rx="6" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="1.4" />
      <rect x="124" y="132" width="62" height="38" rx="6" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="1.4" />
      <!-- Entries -->
      <text x="87" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">J₁₁ = 1</text>
      <text x="155" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-cyan)">J₁₂ = 0</text>
      <text x="223" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-amber)">J₁₃ = 0</text>
      <text x="87" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-cyan)">J₂₁ = 0</text>
      <text x="155" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">J₂₂ = x₃</text>
      <text x="223" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-purple)">J₂₃ = x₂</text>
      <text x="87" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-amber)">J₃₁ = 0</text>
      <text x="155" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-purple)">J₃₂ = 0</text>
      <text x="223" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">J₃₃ = 4x₃</text>

      <!-- Right readout boxes -->
      <rect x="305" y="34" width="355" height="58" rx="10" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.8" />
      <text x="320" y="56" font-size="12.5" font-weight="800" fill="var(--accent-green)">Yeşil Köşegen → div F = spur(DF)</text>
      <text x="320" y="78" font-size="12" font-weight="700" fill="var(--text)">J₁₁ + J₂₂ + J₃₃ = 1 + x₃ + 4x₃ = 1 + 5x₃</text>

      <rect x="305" y="106" width="355" height="78" rx="10" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="320" y="127" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Simetrik Çift Farkları → rot F</text>
      <text x="320" y="146" font-size="11.5" font-weight="700" fill="var(--accent-purple)">• 1. bileşen: J₃₂ − J₂₃ = 0 − x₂ = −x₂</text>
      <text x="320" y="162" font-size="11.5" font-weight="700" fill="var(--accent-amber)">• 2. bileşen: J₁₃ − J₃₁ = 0 − 0 = 0</text>
      <text x="320" y="178" font-size="11.5" font-weight="700" fill="var(--accent-cyan)">• 3. bileşen: J₂₁ − J₁₂ = 0 − 0 = 0</text>
    </svg>
    <div class="diagram-caption">A 1(b): \(D\mathbf{F}\) matrisinin köşegeni doğrudan \(\operatorname{div}\mathbf{F}\)'yi, köşegen dışındaki üç renkli çiftin farkları ise doğrudan \(\operatorname{rot}\mathbf{F}\)'nin 3 bileşenini verir!</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe A 1</span>
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a) Satır Yapısının Gerekçesi">
      <p>\(\mathbf{f} = (f_1, \dots, f_m)^T : U \to \mathbb{R}^m\) dönüşümünün Jacobi matrisi \(D\mathbf{f}(\mathbf{x}) \in \mathbb{R}^{m\times n}\), \(i\)-inci satır ve \(j\)-inci sütun elemanı \((D\mathbf{f}(\mathbf{x}))_{ij} := \frac{\partial f_i}{\partial x_j}(\mathbf{x})\) olacak şekilde tanımlanır. Sabit bir \(i \in \{1, \dots, m\}\) için \(i\)-inci satırı yazalım:</p>
      \[ i\text{-inci satır} = \left(\frac{\partial f_i}{\partial x_1}(\mathbf{x}),\;\; \frac{\partial f_i}{\partial x_2}(\mathbf{x}),\;\; \dots,\;\; \frac{\partial f_i}{\partial x_n}(\mathbf{x})\right) \in \mathbb{R}^{1 \times n} \]
      <p>Öte yandan \(f_i\) skaler fonksiyonunun gradienti \(\nabla f_i(\mathbf{x}) = \left(\frac{\partial f_i}{\partial x_1}(\mathbf{x}), \dots, \frac{\partial f_i}{\partial x_n}(\mathbf{x})\right)^T \in \mathbb{R}^n\) bir sütun vektörüdür. Bu sütun vektörünün transpozesini (devriğini) aldığımızda tam olarak yukarıdaki satır vektörünü elde ederiz: \((\nabla f_i(\mathbf{x}))^T\). Dolayısıyla tüm \(m\) satır alt alta dizildiğinde:</p>
      \[ D\mathbf{f}(\mathbf{x}) = \begin{pmatrix} (\nabla f_1(\mathbf{x}))^T \\ \vdots \\ (\nabla f_m(\mathbf{x}))^T \end{pmatrix} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Jacobi matrisinin tanımındaki \((i,j)\) indeks düzenini gradient sütun vektörünün transpozesiyle eşleştirerek satır-gradient bağını eksiksiz gerekçelendirdik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (a) Matris-Vektör Çarpımı Df(x)v">
      <p>Herhangi bir \(\mathbf{v} = (v_1, \dots, v_n)^T \in \mathbb{R}^n\) alalım. Matris-vektör çarpımının tanımına göre \(D\mathbf{f}(\mathbf{x})\mathbf{v} \in \mathbb{R}^m\) sütun vektörünün \(i\)-inci bileşeni, \(D\mathbf{f}(\mathbf{x})\)'in \(i\)-inci satırı ile \(\mathbf{v}\) sütununun çarpımıdır:</p>
      \[ \bigl(D\mathbf{f}(\mathbf{x})\mathbf{v}\bigr)_i = \sum_{j=1}^n (D\mathbf{f}(\mathbf{x}))_{ij}\,v_j = \sum_{j=1}^n \frac{\partial f_i}{\partial x_j}(\mathbf{x})\,v_j = \nabla f_i(\mathbf{x}) \cdot \mathbf{v} \]
      <p>Tüm \(i = 1, \dots, m\) bileşenlerini sütun vektöründe toplarsak istenen sonuç elde edilir:</p>
      \[ \boxed{D\mathbf{f}(\mathbf{x})\mathbf{v} = \begin{pmatrix} \nabla f_1(\mathbf{x}) \cdot \mathbf{v} \\ \vdots \\ \nabla f_m(\mathbf{x}) \cdot \mathbf{v} \end{pmatrix}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu eşitlik, çok boyutlu yönlü türev (<span class="de-term" data-tr="Yönlü türev: v yönünde fonksiyonun anlık değişim hızı, Df(x)v.">Richtungsableitung</span>) hesabının her bileşende ayrı ayrı gradient iç çarpımına denk olduğunu gösterir.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (b) F(x₁, x₂, x₃) = (x₁, x₂x₃, 2x₃²)ᵀ İçin Jacobimatrix">
      <p>Her bileşenin üç değişkene göre kısmi türevini tek tek alalım (\(F_1 = x_1,\; F_2 = x_2 x_3,\; F_3 = 2x_3^2\)):</p>
      <ul>
        <li><strong>1. satır (\((\nabla F_1)^T\)):</strong> \(\frac{\partial(x_1)}{\partial x_1} = 1\), \(\frac{\partial(x_1)}{\partial x_2} = 0\), \(\frac{\partial(x_1)}{\partial x_3} = 0\).</li>
        <li><strong>2. satır (\((\nabla F_2)^T\)):</strong> \(\frac{\partial(x_2 x_3)}{\partial x_1} = 0\), \(\frac{\partial(x_2 x_3)}{\partial x_2} = x_3\), \(\frac{\partial(x_2 x_3)}{\partial x_3} = x_2\).</li>
        <li><strong>3. satır (\((\nabla F_3)^T\)):</strong> \(\frac{\partial(2x_3^2)}{\partial x_1} = 0\), \(\frac{\partial(2x_3^2)}{\partial x_2} = 0\), \(\frac{\partial(2x_3^2)}{\partial x_3} = 4x_3\).</li>
      </ul>
      \[ D\mathbf{F}(\mathbf{x}) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & x_3 & x_2 \\ 0 & 0 & 4x_3 \end{pmatrix} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> (a) şıkkında kanıtladığımız satır-gradient yapısını kullanarak 9 kısmi türevin tamamını düzenli bir \(3\times 3\) matrise yerleştirdik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 — (b) div F, rot F ve Matristen Doğrudan Okuma">
      <p>\(J := D\mathbf{F}(\mathbf{x})\) olmak üzere \(J_{ij} = \frac{\partial F_i}{\partial x_j}\) notasyonuyla:</p>
      <ul>
        <li><strong>Divergenz:</strong> \(\operatorname{div}\mathbf{F}(\mathbf{x}) = \frac{\partial F_1}{\partial x_1} + \frac{\partial F_2}{\partial x_2} + \frac{\partial F_3}{\partial x_3} = J_{11} + J_{22} + J_{33} = 1 + x_3 + 4x_3 = \boxed{1 + 5x_3}\).<br />
        <strong>Matristen okuma:</strong> \(\operatorname{div}\mathbf{F}\) tam olarak Jacobi matrisinin <strong>izi</strong> (<span class="de-term" data-tr="Matris izi (trace): bir kare matrisin ana köşegenindeki elemanların toplamı.">Spur</span>, \(\operatorname{spur}(D\mathbf{F})\)) yani ana köşegen toplamıdır!</li>
        <li><strong>Rotation:</strong>
          \[ \operatorname{rot}\mathbf{F}(\mathbf{x}) = \begin{pmatrix} \partial_2 F_3 - \partial_3 F_2 \\ \partial_3 F_1 - \partial_1 F_3 \\ \partial_1 F_2 - \partial_2 F_1 \end{pmatrix} = \begin{pmatrix} J_{32} - J_{23} \\ J_{13} - J_{31} \\ J_{21} - J_{12} \end{pmatrix} = \begin{pmatrix} 0 - x_2 \\ 0 - 0 \\ 0 - 0 \end{pmatrix} = \boxed{\begin{pmatrix} -x_2 \\ 0 \\ 0 \end{pmatrix}} \]
          <strong>Matristen okuma:</strong> \(\operatorname{rot}\mathbf{F}\)'nin bileşenleri, Jacobi matrisinin köşegen dışındaki elemanlarının <strong>ters simetrik farklarıdır</strong> (\(D\mathbf{F}^T - D\mathbf{F}\) matrisinin elemanları: \(J_{32}-J_{23},\; J_{13}-J_{31},\; J_{21}-J_{12}\))! Özel olarak \(D\mathbf{F}\) simetrik bir matris ise (\(J_{ij}=J_{ji}\)) tüm farklar sıfır olur ve \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) çıkar!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem istenen açık formülleri hesapladık hem de Skript Bem. 1.19'daki (her boyutta (\(n\ge 2\)) integrabilite koşulu: \((\operatorname{Rot}\mathbf{F})_{jk} = \partial_k F_j - \partial_j F_k = 0\)) \(\operatorname{rot}\mathbf{F}=\mathbf{0} \iff D\mathbf{F} = D\mathbf{F}^T\) bağıntısının somut matris mekanizmasını gördük.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (Elle Sağlama)</div>
    <p>\(\operatorname{div}(\operatorname{rot}\mathbf{F}) = \frac{\partial(-x_2)}{\partial x_1} + \frac{\partial(0)}{\partial x_2} + \frac{\partial(0)}{\partial x_3} = 0 + 0 + 0 = 0\) ✓ (A 2(c) özdeşliğini anında sağladı!). Ayrıca \(D\mathbf{F}\) üst üçgen bir matris olup tek sıfır dışı köşegen-dışı elemanı \(J_{23} = x_2\)'dir; bu yüzden sadece \((3,2)-(2,3)\) farkını içeren 1. bileşenin sıfırdan farklı (\(-x_2\)) çıkması tamamen mantıklıdır!</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Jacobimatrix'ten Tek Hamlede div &amp; rot Okuma</div>
    <ol>
      <li>Her bileşen \(F_i\)'nin gradientini satır olarak yazıp \(J = D\mathbf{F}\) matrisini kur (satır = bileşen \(F_i\), sütun = türev değişkeni \(x_j\)).</li>
      <li><strong>Divergenz:</strong> Köşegeni topla: \(J_{11} + J_{22} + J_{33}\).</li>
      <li><strong>Rotation:</strong> Sırayla \((J_{32} - J_{23},\;\; J_{13} - J_{31},\;\; J_{21} - J_{12})^T\) yaz (1. bileşende indeksler 2 ve 3; 2. bileşende 3 ve 1; 3. bileşende 1 ve 2 — hep döngüsel!).</li>
      <li>Hemen zihinden \(\operatorname{div}(\operatorname{rot}\mathbf{F}) = 0\) kontrolü yap!</li>
    </ol>
  </div>
</div>

<!-- PRATİK 1 (A 1) -->
<div class="practice-card" id="prac-b1-1">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 1 (A 1 Paraleli — Jacobimatrix, div &amp; rot)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>\(\mathbf{G} : \mathbb{R}^3 \to \mathbb{R}^3\), \(\mathbf{G}(x_1, x_2, x_3) = (x_1 x_2,\;\; 3x_2^2,\;\; x_1 + x_2 x_3)^T\) vektör alanının Jacobi matrisi \(D\mathbf{G}(\mathbf{x})\)'i hesaplayınız ve bu matristen doğrudan \(\operatorname{div}\mathbf{G}(\mathbf{x})\) ile \(\operatorname{rot}\mathbf{G}(\mathbf{x})\)'i okuyunuz.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>Üç satırı sırayla hesapla: 1. satır \(\nabla(x_1 x_2)^T\), 2. satır \(\nabla(3x_2^2)^T\), 3. satır \(\nabla(x_1 + x_2 x_3)^T\).</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>Köşegenden \(\operatorname{div}\mathbf{G} = J_{11}+J_{22}+J_{33}\) ve köşegen dışı farklardan \(\operatorname{rot}\mathbf{G} = (J_{32}-J_{23},\; J_{13}-J_{31},\; J_{21}-J_{12})^T\) değerlerini oku.</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: Köşegen elemanları \((x_2,\; 6x_2,\; x_2)\) olup \(\operatorname{div}\mathbf{G} = 8x_2\) ve \(\operatorname{rot}\mathbf{G} = (x_3,\; -1,\; -x_1)^T\) çıkmalıdır!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>1. Kısmi Türevler ve Jacobi Matrisi \(J = D\mathbf{G}(\mathbf{x})\):</strong> Bileşenler \(G_1 = x_1 x_2\), \(G_2 = 3x_2^2\), \(G_3 = x_1 + x_2 x_3\) için her satırı ayrı ayrı türetelim:</p>
    <ul>
      <li><strong>1. satır (\((\nabla G_1)^T\)):</strong> \(\partial_1(x_1 x_2) = x_2\), \(\partial_2(x_1 x_2) = x_1\), \(\partial_3(x_1 x_2) = 0\).</li>
      <li><strong>2. satır (\((\nabla G_2)^T\)):</strong> \(\partial_1(3x_2^2) = 0\), \(\partial_2(3x_2^2) = 6x_2\), \(\partial_3(3x_2^2) = 0\).</li>
      <li><strong>3. satır (\((\nabla G_3)^T\)):</strong> \(\partial_1(x_1 + x_2 x_3) = 1\), \(\partial_2(x_1 + x_2 x_3) = x_3\), \(\partial_3(x_1 + x_2 x_3) = x_2\).</li>
    </ul>
    \[ D\mathbf{G}(\mathbf{x}) = \begin{pmatrix} x_2 & x_1 & 0 \\ 0 & 6x_2 & 0 \\ 1 & x_3 & x_2 \end{pmatrix} \]
    <p><strong>2. Divergenz (İz):</strong> \(\operatorname{div}\mathbf{G}(\mathbf{x}) = J_{11} + J_{22} + J_{33} = x_2 + 6x_2 + x_2 = \boxed{8x_2}\).</p>
    <p><strong>3. Rotation (Köşegen Dışı Farklar):</strong></p>
    \[ \operatorname{rot}\mathbf{G}(\mathbf{x}) = \begin{pmatrix} J_{32} - J_{23} \\ J_{13} - J_{31} \\ J_{21} - J_{12} \end{pmatrix} = \begin{pmatrix} x_3 - 0 \\ 0 - 1 \\ 0 - x_1 \end{pmatrix} = \boxed{\begin{pmatrix} x_3 \\ -1 \\ -x_1 \end{pmatrix}} \]
    <p><strong>Sağlama:</strong> \(\operatorname{div}(\operatorname{rot}\mathbf{G}) = \partial_1(x_3) + \partial_2(-1) + \partial_3(-x_1) = 0 + 0 + 0 = 0\) ✓.</p>
  </div>
</div>

<!-- ==================== AUFGABE A 2 ==================== -->
<div class="aufgabe-card" id="auf-a2">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge">Aufgabe A 2</span>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Produktregeln, Kettenregel &amp; Null-Identitäten</div>
    </div>
    <span class="page-ref">Blatt 1 · S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>(a) Seien \(\phi : \mathbb{R}^3 \to \mathbb{R}\) und \(\mathbf{F} : \mathbb{R}^3 \to \mathbb{R}^3\) stetig differenzierbar. Zeigen Sie \(\operatorname{div}(\phi\mathbf{F}) = \nabla\phi \cdot \mathbf{F} + \phi\operatorname{div}\mathbf{F}\) und \(\operatorname{rot}(\phi\mathbf{F}) = \nabla\phi \times \mathbf{F} + \phi\operatorname{rot}\mathbf{F}\).</em><br />
    <em>(b) Seien \(\mathbf{c}, \mathbf{d} \in \mathbb{R}^3\) konstant und \(h : \mathbb{R} \to \mathbb{R}\) stetig differenzierbar. Berechnen Sie \(\nabla\bigl(h(\mathbf{c}\cdot\mathbf{x})\bigr)\), \(\operatorname{div}\bigl(h(\mathbf{c}\cdot\mathbf{x})\mathbf{d}\bigr)\) ve \(\operatorname{rot}\bigl(h(\mathbf{c}\cdot\mathbf{x})\mathbf{d}\bigr)\).</em><br />
    <em>(c) Zeigen Sie für zweimal stetig differenzierbare Funktionen \(\phi : \mathbb{R}^3 \to \mathbb{R}\) und Vektorfelder \(\mathbf{F} : \mathbb{R}^3 \to \mathbb{R}^3\): \(\operatorname{rot}(\nabla\phi) = \mathbf{0}\) und \(\operatorname{div}(\operatorname{rot}\mathbf{F}) = 0\).</em></p>
    <p><strong>Türkçe:</strong><br />
    (a) \(C^1\) skaler \(\phi\) ve vektör alanı \(\mathbf{F}\) için \(\operatorname{div}(\phi\mathbf{F})\) ve \(\operatorname{rot}(\phi\mathbf{F})\) çarpım kurallarını bileşen bileşen kanıtlayınız.<br />
    (b) Sabit \(\mathbf{c}, \mathbf{d}\in\mathbb{R}^3\) ve \(h \in C^1(\mathbb{R})\) için düzlem dalga biçimli fonksiyonun gradientini, \(\mathbf{d}\) ile çarpımının diverjansını ve rotasyonelini hesaplayınız.<br />
    (c) \(C^2\) düzenli \(\phi\) ve \(\mathbf{F}\) için \(\operatorname{rot}(\nabla\phi) = \mathbf{0}\) ve \(\operatorname{div}(\operatorname{rot}\mathbf{F}) = 0\) özdeşliklerini Schwarz teoremiyle açıkça kanıtlayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Tür</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\phi\mathbf{F}\)</td><td>Skalarmultiplikation</td><td>Her bileşeni \(\phi(\mathbf{x})F_i(\mathbf{x})\) olan vektör alanı</td><td>\(\mathbb{R}^3 \to \mathbb{R}^3\)</td></tr>
        <tr><td>\(h(\mathbf{c}\cdot\mathbf{x})\)</td><td>Ebene Welle / Verkettung</td><td>Tek değişkenli \(h\)'nin \(\mathbf{c}\cdot\mathbf{x}\) iç çarpımıyla bileşkesi</td><td>Skaler fonksiyon</td></tr>
        <tr><td>\(\partial_i \partial_j\)</td><td>Gemischte 2. partielle Ableitung</td><td>Önce \(x_j\), sonra \(x_i\)'ye göre kısmi türev</td><td>2. mertebe operatör</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe A 2</span>
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a1) div(φF) Bileşen Bazında İspatı">
      <p>Tek değişkenli çarpım türevini \(\partial_i(\phi F_i) = (\partial_i\phi)F_i + \phi(\partial_i F_i)\) her \(i \in \{1, 2, 3\}\) bileşenine uygulayıp toplamı iki ayrı toplama ayıralım:</p>
      \[ \begin{aligned} \operatorname{div}(\phi\mathbf{F}) &= \sum_{i=1}^3 \frac{\partial}{\partial x_i}\bigl(\phi(\mathbf{x})\,F_i(\mathbf{x})\bigr) \\ &= \sum_{i=1}^3 \left(\frac{\partial\phi}{\partial x_i}F_i + \phi\frac{\partial F_i}{\partial x_i}\right) \\ &= \sum_{i=1}^3 \frac{\partial\phi}{\partial x_i}F_i + \phi\sum_{i=1}^3 \frac{\partial F_i}{\partial x_i} \\ &= \boxed{\nabla\phi \cdot \mathbf{F} + \phi\,\operatorname{div}\mathbf{F}} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Toplamın doğrusallığıyla iki ayrı toplam elde ettik ve \(\phi(\mathbf{x})\) toplam indisi \(i\)'ye bağlı olmadığı için ikinci toplamın dışına aldık: birincisi tam olarak \(\nabla\phi\cdot\mathbf{F}\) iç çarpımı, ikincisi \(\phi\operatorname{div}\mathbf{F}\)'dir.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (a2) rot(φF) Tüm 3 Bileşenin Açık İspatı">
      <p>Şimdi \(\operatorname{rot}(\phi\mathbf{F})\)'nin her üç bileşenini tek tek çarpım kuralıyla açalım (eksi işaretini ikinci parantezin her iki terimine dikkatle dağıtarak), ardından \(\partial\phi\) içeren terimleri sola, \(\phi\) içeren terimleri sağa gruplayalım:</p>
      <ul>
        <li><strong>1. bileşen:</strong>
          \[ \begin{aligned} \partial_2(\phi F_3) - \partial_3(\phi F_2) &= \bigl[(\partial_2\phi)F_3 + \phi(\partial_2 F_3)\bigr] - \bigl[(\partial_3\phi)F_2 + \phi(\partial_3 F_2)\bigr] \\ &= (\partial_2\phi)F_3 + \phi\partial_2 F_3 - (\partial_3\phi)F_2 - \phi\partial_3 F_2 \\ &= \underbrace{\bigl((\partial_2\phi)F_3 - (\partial_3\phi)F_2\bigr)}_{(\nabla\phi \times \mathbf{F})_1} + \phi\underbrace{(\partial_2 F_3 - \partial_3 F_2)}_{(\operatorname{rot}\mathbf{F})_1} \end{aligned} \]
        </li>
        <li><strong>2. bileşen:</strong>
          \[ \begin{aligned} \partial_3(\phi F_1) - \partial_1(\phi F_3) &= \bigl[(\partial_3\phi)F_1 + \phi(\partial_3 F_1)\bigr] - \bigl[(\partial_1\phi)F_3 + \phi(\partial_1 F_3)\bigr] \\ &= (\partial_3\phi)F_1 + \phi\partial_3 F_1 - (\partial_1\phi)F_3 - \phi\partial_1 F_3 \\ &= \underbrace{\bigl((\partial_3\phi)F_1 - (\partial_1\phi)F_3\bigr)}_{(\nabla\phi \times \mathbf{F})_2} + \phi\underbrace{(\partial_3 F_1 - \partial_1 F_3)}_{(\operatorname{rot}\mathbf{F})_2} \end{aligned} \]
        </li>
        <li><strong>3. bileşen:</strong>
          \[ \begin{aligned} \partial_1(\phi F_2) - \partial_2(\phi F_1) &= \bigl[(\partial_1\phi)F_2 + \phi(\partial_1 F_2)\bigr] - \bigl[(\partial_2\phi)F_1 + \phi(\partial_2 F_1)\bigr] \\ &= (\partial_1\phi)F_2 + \phi\partial_1 F_2 - (\partial_2\phi)F_1 - \phi\partial_2 F_1 \\ &= \underbrace{\bigl((\partial_1\phi)F_2 - (\partial_2\phi)F_1\bigr)}_{(\nabla\phi \times \mathbf{F})_3} + \phi\underbrace{(\partial_1 F_2 - \partial_2 F_1)}_{(\operatorname{rot}\mathbf{F})_3} \end{aligned} \]
        </li>
      </ul>
      <p>Üç bileşeni tek vektörde birleştirirsek \(\boxed{\operatorname{rot}(\phi\mathbf{F}) = \nabla\phi \times \mathbf{F} + \phi\,\operatorname{rot}\mathbf{F}}\) kanıtlanmış olur!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çapraz çarpım bileşenlerinin \((\mathbf{u}\times\mathbf{v})_1 = u_2 v_3 - u_3 v_2\) vb. yapısıyla birebir eşleştiğini üç bileşende de eksiksiz gösterdik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (b) Zincir Kuralı ve Ürün Kurallarıyla Düzlem Dalga Hesabı">
      <p>\(u(\mathbf{x}) := \mathbf{c}\cdot\mathbf{x} = c_1 x_1 + c_2 x_2 + c_3 x_3\) diyelim. Her \(j \in \{1, 2, 3\}\) için \(\frac{\partial u}{\partial x_j} = c_j\) olduğundan, zincir kuralıyla:</p>
      \[ \frac{\partial}{\partial x_j}\bigl(h(\mathbf{c}\cdot\mathbf{x})\bigr) = h'(\mathbf{c}\cdot\mathbf{x})\,\frac{\partial(\mathbf{c}\cdot\mathbf{x})}{\partial x_j} = h'(\mathbf{c}\cdot\mathbf{x})\,c_j \implies \boxed{\nabla\bigl(h(\mathbf{c}\cdot\mathbf{x})\bigr) = h'(\mathbf{c}\cdot\mathbf{x})\,\mathbf{c}} \]
      <p>Şimdi \(\phi(\mathbf{x}) := h(\mathbf{c}\cdot\mathbf{x})\) ve sabit vektör alanı \(\mathbf{F}(\mathbf{x}) := \mathbf{d}\) seçelim. \(\mathbf{d}\) sabit olduğu için tüm kısmi türevleri sıfırdır: \(\operatorname{div}\mathbf{d} = 0\) ve \(\operatorname{rot}\mathbf{d} = \mathbf{0}\). (a) şıkkını doğrudan uygulayalım:</p>
      \[ \operatorname{div}\bigl(h(\mathbf{c}\cdot\mathbf{x})\mathbf{d}\bigr) = \nabla\bigl(h(\mathbf{c}\cdot\mathbf{x})\bigr)\cdot\mathbf{d} + h(\mathbf{c}\cdot\mathbf{x})\underbrace{\operatorname{div}\mathbf{d}}_{=0} = \boxed{h'(\mathbf{c}\cdot\mathbf{x})\,(\mathbf{c}\cdot\mathbf{d})} \]
      \[ \operatorname{rot}\bigl(h(\mathbf{c}\cdot\mathbf{x})\mathbf{d}\bigr) = \nabla\bigl(h(\mathbf{c}\cdot\mathbf{x})\bigr)\times\mathbf{d} + h(\mathbf{c}\cdot\mathbf{x})\underbrace{\operatorname{rot}\mathbf{d}}_{=\mathbf{0}} = \boxed{h'(\mathbf{c}\cdot\mathbf{x})\,(\mathbf{c}\times\mathbf{d})} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Fizikte elektromanyetik düzlem dalgalarda (\(\mathbf{E} = \mathbf{d}\cos(\mathbf{k}\cdot\mathbf{x}-\omega t)\)), \(\operatorname{div}\mathbf{E}=0 \iff \mathbf{k}\perp\mathbf{d}\) (enine dalga!) olmasının matematiksel kaynağı tam olarak bu formüldür!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 — (c1) Schwarz Teoremiyle rot(∇φ) = 0">
      <p>\(\phi \in C^2(\mathbb{R}^3)\) olduğundan <span class="de-term" data-tr="Schwarz Teoremi: C² fonksiyonlarda karışık ikinci kısmi türevler sıra değiştirilebilir: ∂_i ∂_j φ = ∂_j ∂_i φ.">Satz von Schwarz</span> gereği tüm \(i, j \in \{1,2,3\}\) için \(\partial_i \partial_j \phi = \partial_j \partial_i \phi\) geçerlidir. \(\nabla\phi = (\partial_1\phi,\; \partial_2\phi,\; \partial_3\phi)^T\)'nin rotasyonelini açıkça yazalım:</p>
      \[ \operatorname{rot}(\nabla\phi) = \begin{pmatrix} \partial_2(\partial_3\phi) - \partial_3(\partial_2\phi) \\ \partial_3(\partial_1\phi) - \partial_1(\partial_3\phi) \\ \partial_1(\partial_2\phi) - \partial_2(\partial_1\phi) \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \mathbf{0} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her üç bileşende de bir karışık ikinci türev ile aynı iki değişkenin ters sıradaki türevi birbirinden çıkarıldığı için Schwarz teoremi hepsini sıfırlar.</div>
    </div>
    <div class="step-item" data-step-title="Adım 5 — (c2) Schwarz Teoremiyle div(rot F) = 0">
      <p>\(\mathbf{F} = (F_1, F_2, F_3)^T \in C^2(\mathbb{R}^3; \mathbb{R}^3)\) için \(\operatorname{rot}\mathbf{F}\)'nin diverjansını önce 6 ikinci kısmi türeve açıkça dağıtalım, sonra aynı \(F_k\) bileşenine ait çiftleri bir araya toplayalım:</p>
      \[ \begin{aligned} \operatorname{div}(\operatorname{rot}\mathbf{F}) &= \partial_1(\partial_2 F_3 - \partial_3 F_2) + \partial_2(\partial_3 F_1 - \partial_1 F_3) + \partial_3(\partial_1 F_2 - \partial_2 F_1) \\ &= \partial_1\partial_2 F_3 - \partial_1\partial_3 F_2 + \partial_2\partial_3 F_1 - \partial_2\partial_1 F_3 + \partial_3\partial_1 F_2 - \partial_3\partial_2 F_1 \\ &= \underbrace{(\partial_1\partial_2 F_3 - \partial_2\partial_1 F_3)}_{=\,0\text{ (Schwarz)}} + \underbrace{(\partial_2\partial_3 F_1 - \partial_3\partial_2 F_1)}_{=\,0\text{ (Schwarz)}} + \underbrace{(\partial_3\partial_1 F_2 - \partial_1\partial_3 F_2)}_{=\,0\text{ (Schwarz)}} \\ &= \mathbf{0} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 6 terimin \(F_1, F_2, F_3\) çiftleri hâlinde tam olarak nasıl zıt işaretlerle eşleşip sıfırlandığını şeffaf biçimde gösterdik!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (Özel Durum Kontrolü)</div>
    <p>(b) şıkkında \(\mathbf{c} = \mathbf{d}\) seçersek \(\mathbf{c}\times\mathbf{c} = \mathbf{0}\) olduğundan \(\operatorname{rot}(h(\mathbf{c}\cdot\mathbf{x})\mathbf{c}) = \mathbf{0}\) çıkar! Bu beklenen sonuçtur; çünkü \(H'(s) = h(s)\) ilkel fonksiyonuyla \(h(\mathbf{c}\cdot\mathbf{x})\mathbf{c} = \nabla(H(\mathbf{c}\cdot\mathbf{x}))\) tam bir gradient alanıdır ve (c) gereği rotasyonu sıfır olmak zorundadır!</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Çarpım &amp; Düzlem Dalga Operatörleri</div>
    <ol>
      <li>\(\phi\mathbf{F}\) çarpımı gördüğünde önce (a) çarpım kurallarıyla ayır; sabit vektör \(\mathbf{d}\) varsa \(\operatorname{div}\mathbf{d}=0\), \(\operatorname{rot}\mathbf{d}=\mathbf{0}\) anında düşer!</li>
      <li>\(h(\mathbf{c}\cdot\mathbf{x})\) yapısında \(\nabla\) sadece \(h'\) türevi alıp yanına \(\mathbf{c}\) vektörünü düşürür; sonra \(\mathbf{d}\) ile iç çarpım (\(\operatorname{div}\)) veya çapraz çarpım (\(\operatorname{rot}\)) yapılır.</li>
      <li>\(C^2\) varsayımını (c) gibi ispatlarda mutlaka açıkça an: <em>"nach dem Satz von Schwarz"</em>!</li>
    </ol>
  </div>
</div>

<!-- PRATİK 2 (A 2) -->
<div class="practice-card" id="prac-b1-2">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 2 (A 2b Paraleli — Düzlem Dalga Üstel Alan)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>Sabit vektörler \(\mathbf{c} = (1, -2, 2)^T\), \(\mathbf{d} = (3, 1, 0)^T\) ve \(h(s) = e^{2s}\) veriliyor. \(\nabla\bigl(e^{2\mathbf{c}\cdot\mathbf{x}}\bigr)\), \(\operatorname{div}\bigl(e^{2\mathbf{c}\cdot\mathbf{x}}\mathbf{d}\bigr)\) ve \(\operatorname{rot}\bigl(e^{2\mathbf{c}\cdot\mathbf{x}}\mathbf{d}\bigr)\) ifadelerini hesaplayınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>Önce \(h'(s) = 2e^{2s}\) türevini, \(\mathbf{c}\cdot\mathbf{d}\) iç çarpımını ve \(\mathbf{c}\times\mathbf{d}\) çapraz çarpımını ayrı ayrı hesapla.</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>A 2(b) formüllerini doğrudan uygula: \(\nabla = h'\mathbf{c}\), \(\operatorname{div} = h'(\mathbf{c}\cdot\mathbf{d})\), \(\operatorname{rot} = h'(\mathbf{c}\times\mathbf{d})\).</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: \(\mathbf{c}\cdot\mathbf{d} = 1\) ve \(\mathbf{c}\times\mathbf{d} = (-2,\; 6,\; 7)^T\) çıkmalıdır!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>1. Dış türev ve iç çarpım \(\mathbf{c}\cdot\mathbf{x}\):</strong> \(h(s) = e^{2s} \implies h'(s) = 2e^{2s}\) (zincir kuralı) ve \(\mathbf{c}\cdot\mathbf{x} = x_1 - 2x_2 + 2x_3\).</p>
    <p><strong>2. Gradient (A 2b):</strong></p>
    \[ \nabla\bigl(e^{2\mathbf{c}\cdot\mathbf{x}}\bigr) = h'(\mathbf{c}\cdot\mathbf{x})\,\mathbf{c} = \boxed{2e^{2(x_1 - 2x_2 + 2x_3)}\begin{pmatrix} 1 \\ -2 \\ 2 \end{pmatrix}} \]
    <p><strong>3. Divergenz (A 2b):</strong> Önce iç çarpım \(\mathbf{c}\cdot\mathbf{d} = 1\cdot 3 + (-2)\cdot 1 + 2\cdot 0 = 3 - 2 + 0 = 1\):</p>
    \[ \operatorname{div}\bigl(e^{2\mathbf{c}\cdot\mathbf{x}}\mathbf{d}\bigr) = h'(\mathbf{c}\cdot\mathbf{x})\,(\mathbf{c}\cdot\mathbf{d}) = 2e^{2(x_1 - 2x_2 + 2x_3)}\cdot 1 = \boxed{2e^{2(x_1 - 2x_2 + 2x_3)}} \]
    <p><strong>4. Rotation (A 2b):</strong> Önce çapraz çarpım \(\mathbf{c}\times\mathbf{d}\):</p>
    \[ \mathbf{c}\times\mathbf{d} = \begin{pmatrix} 1 \\ -2 \\ 2 \end{pmatrix} \times \begin{pmatrix} 3 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} (-2)\cdot 0 - 2\cdot 1 \\ 2\cdot 3 - 1\cdot 0 \\ 1\cdot 1 - (-2)\cdot 3 \end{pmatrix} = \begin{pmatrix} 0 - 2 \\ 6 - 0 \\ 1 + 6 \end{pmatrix} = \begin{pmatrix} -2 \\ 6 \\ 7 \end{pmatrix} \]
    \[ \operatorname{rot}\bigl(e^{2\mathbf{c}\cdot\mathbf{x}}\mathbf{d}\bigr) = h'(\mathbf{c}\cdot\mathbf{x})\,(\mathbf{c}\times\mathbf{d}) = \boxed{2e^{2(x_1 - 2x_2 + 2x_3)}\begin{pmatrix} -2 \\ 6 \\ 7 \end{pmatrix}} \]
    <p><strong>Sağlama:</strong> Çapraz çarpım her iki vektöre dik olmalı: \(\mathbf{c}\cdot(\mathbf{c}\times\mathbf{d}) = 1(-2)+(-2)(6)+2(7) = -2-12+14 = 0\) ✓, \(\mathbf{d}\cdot(\mathbf{c}\times\mathbf{d}) = 3(-2)+1(6)+0(7) = 0\) ✓.</p>
  </div>
</div>

<!-- ==================== AUFGABE A 3 ==================== -->
<div class="aufgabe-card" id="auf-a3">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge">Aufgabe A 3</span>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Radialsymmetrische Funktionen und Laplaceoperator</div>
    </div>
    <span class="page-ref">Blatt 1 · S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>Sei \(n \ge 2\) und \(\Omega = \mathbb{R}^n \setminus \{\mathbf{0}\}\). Wir setzen \(r(\mathbf{x}) = |\mathbf{x}|\), \(\hat{\mathbf{e}}_r(\mathbf{x}) = \mathbf{x}/|\mathbf{x}|\). Die Identität \(\nabla r = \hat{\mathbf{e}}_r\) ist gegeben.</em><br />
    <em>(a) Berechnen Sie \(\operatorname{div}\hat{\mathbf{e}}_r\).</em><br />
    <em>(b) Sei \(h : (0,\infty) \to \mathbb{R}\) zweimal stetig differenzierbar und \(f(\mathbf{x}) = h(|\mathbf{x}|)\). Verwenden Sie \(\nabla f(\mathbf{x}) = h'(r)\hat{\mathbf{e}}_r(\mathbf{x})\), um zu zeigen, dass \(\Delta f(\mathbf{x}) = h''(r) + \frac{n-1}{r}h'(r)\).</em><br />
    <em>(c) Berechnen Sie \(\Delta|\mathbf{x}|^\alpha\) für \(\alpha \in \mathbb{R}\). Für welche Werte von \(\alpha\) ist diese Funktion auf \(\Omega\) harmonisch (\(\Delta|\mathbf{x}|^\alpha = 0\))?</em></p>
    <p><strong>Türkçe:</strong><br />
    \(n \ge 2\) ve \(\Omega = \mathbb{R}^n \setminus \{\mathbf{0}\}\) üzerinde \(r(\mathbf{x}) = |\mathbf{x}|\), \(\hat{\mathbf{e}}_r = \mathbf{x}/|\mathbf{x}|\) ve \(\nabla r = \hat{\mathbf{e}}_r\) veriliyor.<br />
    (a) \(\operatorname{div}\hat{\mathbf{e}}_r\) ifadesini hesaplayınız.<br />
    (b) \(h \in C^2((0,\infty))\) ve \(f(\mathbf{x}) = h(|\mathbf{x}|)\) için \(\nabla f = h'(r)\hat{\mathbf{e}}_r\) formülünden hareketle radyal Laplace formülü \(\Delta f(\mathbf{x}) = h''(r) + \frac{n-1}{r}h'(r)\)'yi kanıtlayınız.<br />
    (c) Her \(\alpha \in \mathbb{R}\) için \(\Delta|\mathbf{x}|^\alpha\)'yı hesaplayınız ve hangi \(\alpha\) değerleri için fonksiyonun \(\Omega\)'da harmonik (\(\Delta|\mathbf{x}|^\alpha = 0\)) olduğunu bulunuz.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Not</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\Omega = \mathbb{R}^n \setminus \{\mathbf{0}\}\)</td><td>Punktierter Raum</td><td>Orijini çıkarılmış \(n\)-boyutlu uzay</td><td>\(r(\mathbf{x}) > 0\) her yerde!</td></tr>
        <tr><td>\(\Delta f = \operatorname{div}(\nabla f)\)</td><td>Laplace-Operator</td><td>Skaler fonksiyonun 2. mertebe saf türev toplamı</td><td>\(\sum_{j=1}^n \partial_j^2 f\)</td></tr>
        <tr><td>\(\text{harmonisch}\)</td><td>Harmonische Funktion</td><td>Laplace denklemini (\(\Delta f = 0\)) sağlayan fonksiyon</td><td>Ör. 3D Coulomb \(1/r\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe A 3</span>
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a) Bölüm Türeviyle ∂_j(x_j / r) ve div êᵣ">
      <p>\(\hat{\mathbf{e}}_r(\mathbf{x}) = \left(\frac{x_1}{r}, \dots, \frac{x_n}{r}\right)^T\) vektörünün \(j\)-inci bileşeninin \(x_j\)'ye göre kısmi türevini bölüm türevi (<span class="de-term" data-tr="Bölüm türevi kuralı: (u/v)' = (u'v − uv')/v².">Quotientenregel</span>) ile alalım. Verilen \(\nabla r = \hat{\mathbf{e}}_r\) eşitliğinin \(j\)-inci bileşeni \(\frac{\partial r}{\partial x_j} = \frac{x_j}{r}\)'dir:</p>
      \[ \begin{aligned} \frac{\partial}{\partial x_j}\left(\frac{x_j}{r}\right) &= \frac{\frac{\partial x_j}{\partial x_j}\cdot r - x_j \cdot \frac{\partial r}{\partial x_j}}{r^2} \\ &= \frac{1\cdot r - x_j \cdot \frac{x_j}{r}}{r^2} \\ &= \frac{\frac{r^2}{r} - \frac{x_j^2}{r}}{r^2} = \frac{r^2 - x_j^2}{r^3} \end{aligned} \]
      <p>Şimdi \(j = 1\)'den \(n\)'ye kadar toplayalım. Ortak payda \(r^3\)'ü dışarı alıp \(\sum_{j=1}^n r^2 = n r^2\) (sabit \(r^2\) tam \(n\) kez toplanır) ve \(\sum_{j=1}^n x_j^2 = |\mathbf{x}|^2 = r^2\) eşitliklerini kullanalım:</p>
      \[ \begin{aligned} \operatorname{div}\hat{\mathbf{e}}_r &= \sum_{j=1}^n \frac{r^2 - x_j^2}{r^3} \\ &= \frac{1}{r^3}\left(\sum_{j=1}^n r^2 - \sum_{j=1}^n x_j^2\right) \\ &= \frac{n r^2 - r^2}{r^3} = \frac{(n - 1)r^2}{r^3} = \boxed{\frac{n - 1}{r}} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her bileşendeki \(r^2 - x_j^2\) payını toplarken \(r^2\)'nin \(n\) kez toplandığını, \(x_j^2\)'lerin toplamının ise tek bir \(r^2\) verdiğini açıkça gösterdik; böylece \(n - 1\) katsayısı kendiliğinden doğdu!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (b) Radyal Laplace Formülü Δf = h''(r) + ((n−1)/r)h'(r)">
      <p>\(\Delta f = \operatorname{div}(\nabla f)\) tanımına verilen \(\nabla f(\mathbf{x}) = h'(r)\,\hat{\mathbf{e}}_r(\mathbf{x})\) ifadesini yerleştirelim ve A 2(a)'nın \(n\)-boyutlu diverjans çarpım kuralını (\(\phi(\mathbf{x}) = h'(r)\), \(\mathbf{F} = \hat{\mathbf{e}}_r\)) uygulayalım:</p>
      \[ \Delta f(\mathbf{x}) = \operatorname{div}\bigl(h'(r)\,\hat{\mathbf{e}}_r\bigr) = \nabla\bigl(h'(r)\bigr) \cdot \hat{\mathbf{e}}_r + h'(r)\,\operatorname{div}\hat{\mathbf{e}}_r \]
      <p>İlk terimdeki \(\nabla(h'(r))\) için her \(j \in \{1,\dots,n\}\) bileşeninde zincir kuralını kullanalım: \(\partial_j(h'(r)) = h''(r)\,\partial_j r = h''(r)\,\frac{x_j}{r}\), yani \(\nabla(h'(r)) = h''(r)\,\nabla r = h''(r)\,\hat{\mathbf{e}}_r\). Ayrıca \(\hat{\mathbf{e}}_r\) birim vektör olduğundan \(\hat{\mathbf{e}}_r \cdot \hat{\mathbf{e}}_r = |\hat{\mathbf{e}}_r|^2 = 1\)'dir. (a) şıkkından \(\operatorname{div}\hat{\mathbf{e}}_r = \frac{n-1}{r}\) yerine konunca:</p>
      \[ \begin{aligned} \Delta f(\mathbf{x}) &= \bigl(h''(r)\,\hat{\mathbf{e}}_r\bigr)\cdot\hat{\mathbf{e}}_r + h'(r)\,\frac{n - 1}{r} \\ &= h''(r)\,(\underbrace{\hat{\mathbf{e}}_r \cdot \hat{\mathbf{e}}_r}_{=1}) + \frac{n - 1}{r}\,h'(r) \\ &= \boxed{h''(r) + \frac{n - 1}{r}\,h'(r)} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(n\) ayrı ikinci kısmi türev almak yerine, A 2(a) + A 3(a) ikilisiyle radyal fonksiyonların Laplace operatörünü tek bir 1D diferansiyel ifadeye indirgedik!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (c) Δ|x|^α Hesabı">
      <p>\(h(r) = r^\alpha\) seçelim (\(\alpha \in \mathbb{R}\)). Tek değişkenli üs türevleri:</p>
      \[ h'(r) = \alpha\,r^{\alpha - 1}, \qquad h''(r) = \alpha(\alpha - 1)\,r^{\alpha - 2} \]
      <p>(b) formülünde yerine yazalım; ikinci terimde \(\frac{1}{r}\cdot r^{\alpha-1} = r^{-1}\cdot r^{\alpha-1} = r^{\alpha-2}\) oluşur, sonra ortak çarpan \(\alpha r^{\alpha - 2}\) parantezine alalım:</p>
      \[ \begin{aligned} \Delta|\mathbf{x}|^\alpha &= \alpha(\alpha - 1)r^{\alpha - 2} + \frac{n - 1}{r}\,\alpha r^{\alpha - 1} \\ &= \alpha(\alpha - 1)r^{\alpha - 2} + \alpha(n - 1)r^{\alpha - 2} \\ &= \alpha\bigl[(\alpha - 1) + (n - 1)\bigr]r^{\alpha - 2} \\ &= \boxed{\alpha(\alpha + n - 2)\,|\mathbf{x}|^{\alpha - 2}} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((\alpha - 1) + (n - 1) = \alpha + n - 2\) toplamasını adım adım yazarak işaret hatası riskini sıfırladık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 — (c) Harmoniklik Koşulu (Δ|x|^α = 0) ve Boyut Yorumu">
      <p>\(\Omega = \mathbb{R}^n \setminus \{\mathbf{0}\}\) üzerinde \(|\mathbf{x}| > 0 \implies |\mathbf{x}|^{\alpha - 2} > 0\) olduğundan:</p>
      \[ \Delta|\mathbf{x}|^\alpha = 0 \iff \alpha(\alpha + n - 2) = 0 \iff \boxed{\alpha = 0 \quad \text{veya} \quad \alpha = 2 - n} \]
      <ul>
        <li><strong>\(\alpha = 0\):</strong> \(|\mathbf{x}|^0 = 1\) (sabit fonksiyon, her boyutta triviyal harmonik).</li>
        <li><strong>\(\alpha = 2 - n\) (Temel Çözüm!):</strong>
          <ul>
            <li>\(n = 3\) boyutunda \(\alpha = 2 - 3 = -1 \implies |\mathbf{x}|^{-1} = \frac{1}{r}\) — tam olarak <strong>3D Coulomb potansiyeli!</strong></li>
            <li>\(n = 2\) boyutunda \(\alpha = 2 - 2 = 0\) değeri \(\alpha = 0\) ile çakışır! Bu yüzden 2D'de kuvvet fonksiyonları arasında sabit olmayan harmonik çözüm yoktur; bunun yerine radyal Laplace denkleminde \(r\) ile çarpıp çarpım türevini geriye okuyarak <strong>logaritmik potansiyel \(\ln|\mathbf{x}|\)</strong> bulunur:
              \[ h''(r) + \frac{1}{r}h'(r) = 0 \iff r h''(r) + h'(r) = 0 \iff \bigl(r h'(r)\bigr)' = 0 \implies r h'(r) = c_1 \implies h'(r) = \frac{c_1}{r} \implies h(r) = c_1\ln r + c_2. \]
            </li>
          </ul>
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(n = 2\) (\(\ln r\)) ve \(n = 3\) (\(1/r\)) temel potansiyellerinin neden farklı biçimde olduğunu Laplace denkleminden doğrudan gördük!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (\(\alpha = 2\) Kontrolü)</div>
    <p>\(\alpha = 2\) için \(|\mathbf{x}|^2 = x_1^2 + \dots + x_n^2\). Doğrudan kısmi türevlerle \(\partial_j^2(x_j^2) = 2 \implies \Delta|\mathbf{x}|^2 = 2n\). Formülümüz: \(\alpha(\alpha + n - 2)|\mathbf{x}|^0 = 2(2 + n - 2)\cdot 1 = 2n\) — birebir tuttu! ✓</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Radyal Fonksiyonların Laplace'ı</div>
    <ol>
      <li>Fonksiyon sadece \(r = |\mathbf{x}|\) içeriyorsa asla \(n\) adet kartezyen ikinci türevle uğraşma!</li>
      <li>Hemen A 3(b) formülünü yaz: \(\Delta h(r) = h''(r) + \frac{n-1}{r}h'(r)\) (boyut \(n\)'yi sorudan mutlaka kontrol et!).</li>
      <li>\(|\mathbf{x}|^\alpha\) için kısa kontrol: \(\alpha(\alpha + n - 2)|\mathbf{x}|^{\alpha-2}\); harmonik üsler \(0\) ve \(2 - n\).</li>
    </ol>
  </div>
</div>

<!-- PRATİK 3 (A 3) -->
<div class="practice-card" id="prac-b1-3">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 3 (A 3 Paraleli — 2D Logaritma &amp; 3D Üstel Radyal Laplace)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>A 3(b) radyal Laplace formülünü kullanarak: (1) \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\) üzerinde \(f(\mathbf{x}) = \ln(|\mathbf{x}|)\) fonksiyonunun harmonik (\(\Delta f = 0\)) olduğunu gösteriniz; (2) \(\mathbb{R}^3 \setminus \{\mathbf{0}\}\) üzerinde \(g(\mathbf{x}) = e^{-|\mathbf{x}|}\) için \(\Delta g(\mathbf{x})\)'i hesaplayınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>(1) için \(n = 2,\; h(r) = \ln r\); (2) için \(n = 3,\; h(r) = e^{-r}\) seç ve \(h'(r), h''(r)\) türevlerini al.</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>A 3(b): \(\Delta h(r) = h''(r) + \frac{n-1}{r}h'(r)\) formülünde \(n=2\) için \(\frac{1}{r}\), \(n=3\) için \(\frac{2}{r}\) katsayısını koy.</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: (1) sonucu tam \(0\), (2) sonucu \(\left(1 - \frac{2}{r}\right)e^{-r}\) çıkmalıdır!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>(1) 2D Logaritmik Potansiyel (\(n = 2,\; h(r) = \ln r\)):</strong></p>
    <p>\(h'(r) = \frac{1}{r} = r^{-1}\), \(h''(r) = -r^{-2} = -\frac{1}{r^2}\). A 3(b) formülünde \(n = 2\) koyalım:</p>
    \[ \Delta(\ln|\mathbf{x}|) = h''(r) + \frac{2 - 1}{r}\,h'(r) = -\frac{1}{r^2} + \frac{1}{r}\cdot\frac{1}{r} = -\frac{1}{r^2} + \frac{1}{r^2} = \boxed{0} \]
    <p><strong>(2) 3D Üstel Fonksiyon (\(n = 3,\; h(r) = e^{-r}\)):</strong></p>
    <p>Zincir kuralıyla \(h'(r) = (-1)e^{-r} = -e^{-r}\) ve \(h''(r) = (-1)(-e^{-r}) = +e^{-r}\). A 3(b) formülünde \(n = 3\) koyup \(e^{-r}\) parantezine alalım:</p>
    \[ \begin{aligned} \Delta(e^{-|\mathbf{x}|}) &= h''(r) + \frac{3 - 1}{r}\,h'(r) \\ &= e^{-r} + \frac{2}{r}(-e^{-r}) = \left(1 - \frac{2}{r}\right)e^{-r} = \boxed{\left(1 - \frac{2}{|\mathbf{x}|}\right)e^{-|\mathbf{x}|}} \end{aligned} \]
  </div>
</div>

<!-- ==================== AUFGABE A 4 ==================== -->
<div class="aufgabe-card" id="auf-a4">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge">Aufgabe A 4</span>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Eine Gleichung für die Rotation (\(a\operatorname{rot}\mathbf{F} = \mathbf{m}\))</div>
    </div>
    <span class="page-ref">Blatt 1 · S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>Seien \(a \in \mathbb{R} \setminus \{0\}\) und \(\mathbf{m} \in \mathbb{R}^3\) konstant.</em><br />
    <em>(a) Zeigen Sie, dass das Vektorfeld \(\mathbf{F} : \mathbb{R}^3 \to \mathbb{R}^3\), \(\mathbf{F}(\mathbf{x}) = \frac{1}{2a}(\mathbf{m} \times \mathbf{x})\) die Gleichung \(a\operatorname{rot}\mathbf{F} = \mathbf{m}\) auf \(\mathbb{R}^3\) löst.</em><br />
    <em>(b) Ist diese Lösung eindeutig? Begründen Sie Ihre Antwort.</em></p>
    <p><strong>Türkçe:</strong><br />
    \(a \in \mathbb{R}\setminus\{0\}\) ve \(\mathbf{m} \in \mathbb{R}^3\) sabit olsun.<br />
    (a) \(\mathbf{F}(\mathbf{x}) = \frac{1}{2a}(\mathbf{m} \times \mathbf{x})\) vektör alanının \(\mathbb{R}^3\) üzerinde \(a\operatorname{rot}\mathbf{F} = \mathbf{m}\) denklemini çözdüğünü gösteriniz.<br />
    (b) Bu çözüm tek midir? Cevabınızı gerekçelendiriniz.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Tür</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\mathbf{m} = (m_1, m_2, m_3)^T\)</td><td>Konstanter Vektor</td><td>Konumdan bağımsız sabit hedef vektörü</td><td>\(\mathbb{R}^3\) sabiti</td></tr>
        <tr><td>\(\mathbf{m}\times\mathbf{x}\)</td><td>Kreuzprodukt</td><td>Sabit \(\mathbf{m}\) etrafında katı cisim dönme alanı</td><td>\(\mathbb{R}^3 \to \mathbb{R}^3\)</td></tr>
        <tr><td>\(a \in \mathbb{R}\setminus\{0\}\)</td><td>Skalarer Vorfaktor</td><td>Sıfırdan farklı sabit ölçek çarpanı</td><td>Gerçel sayı</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe A 4</span>
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a) m × x Çapraz Çarpımını Bileşen Bileşen Yaz">
      <p>\(\mathbf{m} = (m_1, m_2, m_3)^T\) ve \(\mathbf{x} = (x_1, x_2, x_3)^T\) için çapraz çarpım:</p>
      \[ \mathbf{G}(\mathbf{x}) := \mathbf{m} \times \mathbf{x} = \begin{pmatrix} m_2 x_3 - m_3 x_2 \\ m_3 x_1 - m_1 x_3 \\ m_1 x_2 - m_2 x_1 \end{pmatrix} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce \(\frac{1}{2a}\) sabit çarpanını bir kenarda tutup \(\operatorname{rot}(\mathbf{m}\times\mathbf{x})\)'i temizce hesaplayacağız; çünkü \(\operatorname{rot}\) doğrusal bir operatördür!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (a) rot(m × x) = 2m Hesabı ve a rot F = m Sonucu">
      <p>\(m_1, m_2, m_3\) sabit olduğu için \(x_1, x_2, x_3\)'e göre kısmi türevlerde sadece ilgili değişkenin katsayısı kalır, diğer terimlerin türevi \(0\)'dır. Üç bileşeni açıkça hesaplayalım:</p>
      \[ \begin{aligned} (\operatorname{rot}\mathbf{G})_1 &= \partial_2 G_3 - \partial_3 G_2 = \partial_2(m_1 x_2 - m_2 x_1) - \partial_3(m_3 x_1 - m_1 x_3) \\ &= (m_1 - 0) - (0 - m_1) = m_1 + m_1 = 2m_1, \\ (\operatorname{rot}\mathbf{G})_2 &= \partial_3 G_1 - \partial_1 G_3 = \partial_3(m_2 x_3 - m_3 x_2) - \partial_1(m_1 x_2 - m_2 x_1) \\ &= (m_2 - 0) - (0 - m_2) = m_2 + m_2 = 2m_2, \\ (\operatorname{rot}\mathbf{G})_3 &= \partial_1 G_2 - \partial_2 G_1 = \partial_1(m_3 x_1 - m_1 x_3) - \partial_2(m_2 x_3 - m_3 x_2) \\ &= (m_3 - 0) - (0 - m_3) = m_3 + m_3 = 2m_3. \end{aligned} \]
      <p>Dolayısıyla \(\operatorname{rot}(\mathbf{m} \times \mathbf{x}) = (2m_1, 2m_2, 2m_3)^T = 2\mathbf{m}\) çıkar! Şimdi \(\operatorname{rot}\) operatörünün doğrusallığıyla sabit \(\frac{1}{2a}\) çarpanını dışarı alalım:</p>
      \[ a\,\operatorname{rot}\mathbf{F}(\mathbf{x}) = a\,\operatorname{rot}\left(\frac{1}{2a}(\mathbf{m}\times\mathbf{x})\right) = \frac{a}{2a}\,\operatorname{rot}(\mathbf{m}\times\mathbf{x}) = \frac{1}{2}\cdot (2\mathbf{m}) = \boxed{\mathbf{m}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu sonuç fizikte de ünlüdür: açısal hızı \(\mathbf{m}\) olan katı cismin hız alanı \(\mathbf{v} = \mathbf{m}\times\mathbf{x}\)'in rotasyoneli daima \(2\mathbf{m}\)'dir (Blatt 2 B 3'te manyetik vektör potansiyeli için bunu doğrudan kullanacağız!).</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (b) Çözüm Tek midir? (HAYIR — Eichfreiheit!)">
      <p><strong>Cevap: HAYIR, çözüm tek değildir!</strong> Herhangi bir \(\phi \in C^2(\mathbb{R}^3; \mathbb{R})\) skaler fonksiyonu seçip \(\tilde{\mathbf{F}} := \mathbf{F} + \nabla\phi\) tanımlayalım. Doğrusallık ve A 2(c) (\(\operatorname{rot}(\nabla\phi) = \mathbf{0}\)) gereği:</p>
      \[ a\,\operatorname{rot}\tilde{\mathbf{F}} = a\,\operatorname{rot}(\mathbf{F} + \nabla\phi) = a\,\operatorname{rot}\mathbf{F} + a\underbrace{\operatorname{rot}(\nabla\phi)}_{=\mathbf{0}} = \mathbf{m} \]
      <p>Örneğin \(\phi(\mathbf{x}) = x_1^2\) alırsak \(\nabla\phi(\mathbf{x}) = (2x_1, 0, 0)^T \neq \mathbf{0}\) olup \(\tilde{\mathbf{F}} = \mathbf{F} + (2x_1, 0, 0)^T\) farklı bir çözümdür. (Dahası, \(\mathbb{R}^3\) yıldız bölge / basit bağlantılı olduğundan, herhangi iki çözümün farkı \(\operatorname{rot}(\mathbf{F}_1 - \mathbf{F}_2) = \mathbf{0}\) sağlar; Poincaré Lemması gereği <strong>tüm</strong> \(C^1\) çözümler tam olarak \(\mathbf{F} + \nabla\phi\) biçimindedir!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Teklik yokluğunu hem soyut olarak (\(\mathbf{F}+\nabla\phi\)) hem de somut bir karşı-örnekle (\(\phi = x_1^2\)) kanıtladık; böylece tam puan garanti!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (Özel Durum \(\mathbf{m} = \hat{\mathbf{e}}_3, a = 1\))</div>
    <p>\(\mathbf{m} = (0,0,1)^T, a = 1\) için \(\mathbf{F} = \frac{1}{2}(-x_2, x_1, 0)^T\). 2D girdap formülü \(\partial_1 F_2 - \partial_2 F_1 = \frac{1}{2} - (-\frac{1}{2}) = 1\), yani \(\operatorname{rot}\mathbf{F} = (0,0,1)^T = \mathbf{m}\) ✓! Önündeki \(\frac{1}{2}\) çarpanı olmasaydı \(2\mathbf{m}\) çıkardı.</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Sabit Rotasyonlu Vektör Potansiyeli Kurma</div>
    <ol>
      <li>Sabit (veya sadece \(t\)'ye bağlı!) bir \(\mathbf{B}\) alanına \(\operatorname{rot}\mathbf{A} = \mathbf{B}\) sağlayan vektör potansiyeli istendiğinde hemen A 4'ü hatırla: \(\mathbf{A}(\mathbf{x}) = \frac{1}{2}(\mathbf{B} \times \mathbf{x})\)!</li>
      <li>"Eindeutig?" (Tek mi?) sorusuna <strong>HAYIR</strong> de, A 2(c)'den \(\mathbf{F} + \nabla\phi\) yaz ve somut bir \(\nabla\phi \neq \mathbf{0}\) (ör. sabit vektör \(\mathbf{c} = \nabla(\mathbf{c}\cdot\mathbf{x})\)!) ekle!</li>
    </ol>
  </div>
</div>

<!-- PRATİK 4 (A 4) -->
<div class="practice-card" id="prac-b1-4">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 4 (A 4 Paraleli — 3 rot F = (0, 6, −12)ᵀ)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>\(\mathbb{R}^3\) üzerinde \(3\operatorname{rot}\mathbf{F} = (0,\; 6,\; -12)^T\) denkleminin A 4 formülüyle bir özel çözümünü \(\mathbf{F}(x_1, x_2, x_3)\) açıkça yazınız, rotasyonelini alarak doğrulayınız ve bundan farklı ikinci bir çözüm \(\tilde{\mathbf{F}}\) veriniz.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>\(a = 3\) ve \(\mathbf{m} = (0, 6, -12)^T\) belirle; \(\frac{1}{2a}\mathbf{m} = \frac{1}{6}(0, 6, -12)^T = (0, 1, -2)^T\) olur.</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>\(\mathbf{F}(\mathbf{x}) = (0, 1, -2)^T \times (x_1, x_2, x_3)^T\) çapraz çarpımını aç; ikinci çözüm için herhangi bir \(\nabla\phi\) (ör. \(\nabla(x_1 x_2) = (x_2, x_1, 0)^T\)) ekle.</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: \(\mathbf{F}(\mathbf{x}) = (x_3 + 2x_2,\;\; -2x_1,\;\; -x_1)^T\) ve \(\operatorname{rot}\mathbf{F} = (0,\; 2,\; -4)^T\) çıkmalıdır!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>1. Özel Çözüm:</strong> \(\frac{1}{2a}\mathbf{m} = \frac{1}{6}(0, 6, -12)^T = (0, 1, -2)^T\).</p>
    \[ \mathbf{F}(\mathbf{x}) = \begin{pmatrix} 0 \\ 1 \\ -2 \end{pmatrix} \times \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} 1\cdot x_3 - (-2)\cdot x_2 \\ (-2)\cdot x_1 - 0\cdot x_3 \\ 0\cdot x_2 - 1\cdot x_1 \end{pmatrix} = \boxed{\begin{pmatrix} x_3 + 2x_2 \\ -2x_1 \\ -x_1 \end{pmatrix}} \]
    <p><strong>2. Doğrulama (\(\operatorname{rot}\mathbf{F}\) bileşen bileşen):</strong></p>
    \[ \operatorname{rot}\mathbf{F}(\mathbf{x}) = \begin{pmatrix} \partial_2(-x_1) - \partial_3(-2x_1) \\ \partial_3(x_3 + 2x_2) - \partial_1(-x_1) \\ \partial_1(-2x_1) - \partial_2(x_3 + 2x_2) \end{pmatrix} = \begin{pmatrix} 0 - 0 \\ 1 - (-1) \\ -2 - 2 \end{pmatrix} = \begin{pmatrix} 0 \\ 2 \\ -4 \end{pmatrix} \]
    <p>\(3\operatorname{rot}\mathbf{F} = 3(0, 2, -4)^T = (0, 6, -12)^T\) ✓.</p>
    <p><strong>3. Farklı Çözüm:</strong> \(\phi(\mathbf{x}) = x_1 x_2 \implies \nabla\phi = (x_2, x_1, 0)^T\) eklersek \(\tilde{\mathbf{F}}(\mathbf{x}) = \mathbf{F}(\mathbf{x}) + \nabla\phi(\mathbf{x}) = (x_3 + 3x_2,\; -x_1,\; -x_1)^T\) de aynı denklemi çözer (\(\operatorname{rot}(\nabla\phi) = \mathbf{0}\))!</p>
  </div>
</div>

<!-- BLATT 1 MINI QUIZ -->
<div class="card" id="mq-b1">
  <div class="card-header">
    <div class="card-title">✓ Anlama Kontrolü — Übungsblatt 1 Mini Quiz</div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q"><strong>Soru 1 (A 3c):</strong> \(\Omega = \mathbb{R}^5 \setminus \{\mathbf{0}\}\) (5 boyutlu uzay!) üzerinde \(f(\mathbf{x}) = |\mathbf{x}|^\alpha\) fonksiyonu hangi sıfır dışı \(\alpha\) değeri için harmoniktir (\(\Delta f = 0\))?</div>
    <div class="mq-opts">
      <button type="button" class="mq-opt" data-idx="0" data-correct="false">A) \(\alpha = -5\)</button>
      <button type="button" class="mq-opt" data-idx="1" data-correct="true">B) \(\alpha = -3\)</button>
      <button type="button" class="mq-opt" data-idx="2" data-correct="false">C) \(\alpha = -2\)</button>
      <button type="button" class="mq-opt" data-idx="3" data-correct="false">D) \(\alpha = -1\)</button>
    </div>
    <div class="mq-fb" data-fb-correct="✓ Doğru! A 3(c) formülüne göre Δ|x|^α = α(α + n − 2)|x|^(α−2) = 0 ⇔ α = 0 veya α = 2 − n. n = 5 için α = 2 − 5 = −3 olur!" data-fb-wrong="✗ Dikkat! Harmonik üs α = −n değil, α = 2 − n şeklindedir (n=3'te −1, n=5'te 2−5 = −3)."></div>
  </div>

  <div class="mini-quiz" data-ans="2">
    <div class="mq-q"><strong>Soru 2 (A 1 &amp; A 4):</strong> Bir \(\mathbf{F} \in C^1(\mathbb{R}^3; \mathbb{R}^3)\) alanının Jacobi matrisi \(D\mathbf{F}(\mathbf{x})\) her \(\mathbf{x}\) noktasında simetrik (\(D\mathbf{F}^T = D\mathbf{F}\)) ve köşegen elemanları \((2, -5, 3)\) ise aşağıdakilerden hangisi doğrudur?</div>
    <div class="mq-opts">
      <button type="button" class="mq-opt" data-idx="0" data-correct="false">A) \(\operatorname{div}\mathbf{F} = 10\) ve \(\operatorname{rot}\mathbf{F} \neq \mathbf{0}\)</button>
      <button type="button" class="mq-opt" data-idx="1" data-correct="false">B) \(\operatorname{div}\mathbf{F} = 0\) ama \(\operatorname{rot}\mathbf{F}\) belirlenemez</button>
      <button type="button" class="mq-opt" data-idx="2" data-correct="true">C) \(\operatorname{div}\mathbf{F} = 0\) ve \(\operatorname{rot}\mathbf{F} = \mathbf{0}\)</button>
      <button type="button" class="mq-opt" data-idx="3" data-correct="false">D) \(\operatorname{div}\mathbf{F} = 2\) ve \(\operatorname{rot}\mathbf{F} = (2, -5, 3)^T\)</button>
    </div>
    <div class="mq-fb" data-fb-correct="✓ Tam isabet! İz: div F = 2 + (−5) + 3 = 0. Matris simetrik (J_ij = J_ji) olduğu için tüm köşegen dışı farklar J₃₂−J₂₃ = 0 vb. sıfırdır → rot F = 0!" data-fb-wrong="✗ A 1(b) kuralını hatırla: div F = köşegen toplamı = 2−5+3 = 0; matris simetrik olduğundan tüm köşegen dışı farklar sıfırdır → rot F = 0!"></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-huk-b1" type="button">☐ Blatt 1 Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   HÖMA 3 ÜBUNG & KGÜ — ÜBUNGSBLATT 2 (WS 2026/27, 16.10.2026)
   Teil A (Globalübung): Aufgabe A 5, A 6, A 7, A 8
   Teil B (KGÜ): Aufgabe B 1, B 2, B 3
   ============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b2'] = String.raw`
<div class="section-hero section-header">
  <div class="tag-row">
    <span class="hero-tag">Übungsblatt 2 • 16.10.2026</span>
    <span class="teil-badge teil-a">Teil A · Globalübung (A5–A8)</span>
    <span class="teil-badge teil-b">Teil B · KGÜ (B1–B3)</span>
    <span class="hero-tag">7 Görev + 5 Özgün Pratik + 2 Mini-Quiz</span>
  </div>
  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap">
    <div>
      <h1>Übungsblatt 2 — Levi-Civita, Parameterintegrale &amp; Maxwell (Teil A + Teil B)</h1>
      <p>Birleşik Übung &amp; KGÜ çözüm rehberi (Bearbeitungszeitraum 19.10.–23.10.2026): <strong>Teil A</strong> (A 5 Levi-Civita/Graßmann/Jacobi, A 6 \(\mathbf{E}\times\mathbf{B}\), A 7–A 8 Gauß-Fourier ve Leibniz parametre integralleri) ve <strong>Teil B KGÜ</strong> (B 1 Laplace çarpım + \(\mathbf{F}^\perp\), B 2 radyal rotasyon, B 3 zamanla değişen manyetik alan &amp; 4 Maxwell denklemi) eksiksiz!</p>
    </div>
    <button class="done-toggle" data-done="sec-huk-b2" type="button">☐ Blatt 2 Tamamlandı</button>
  </div>
</div>

<div class="sub-jump" aria-label="Übungsblatt 2 hızlı atlama çubuğu">
  <a href="#auf-a5">A 5 · Levi-Civita</a>
  <a href="#auf-a6">A 6 · E×B Kuralları</a>
  <a href="#prac-b2-5">Pratik 5</a>
  <a href="#auf-a7">A 7 · Gauß-Fourier</a>
  <a href="#auf-a8">A 8 · Parameterint.</a>
  <a href="#prac-b2-6">Pratik 6–7</a>
  <a href="#auf-b1">B 1 · Δ(fg) &amp; F⊥</a>
  <a href="#auf-b2">B 2 · rot(f(r)x)</a>
  <a href="#prac-b2-8">Pratik 8</a>
  <a href="#auf-b3">B 3 · Maxwell &amp; Eichung</a>
  <a href="#prac-b2-9">Pratik 9</a>
  <a href="#mq-b2">Mini Quiz</a>
</div>

<div class="blatt-divider"><span class="teil-badge teil-a">Teil A · Globalübung</span> <strong>Aufgaben A 5 – A 8 (S. 1–2)</strong></div>

<!-- ==================== AUFGABE A 5 ==================== -->
<div class="aufgabe-card" id="auf-a5">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge">Aufgabe A 5</span>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Levi-Civita Symbole, Graßmann-Identität &amp; Jacobi-Identität</div>
    </div>
    <span class="page-ref">Blatt 2 · S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>Laut Vorlesung sind die Levi-Civita Symbole gegeben durch \(\varepsilon_{ijk} := \det(\mathbf{e}_i \mid \mathbf{e}_j \mid \mathbf{e}_k)\) und das Kronecker-Symbol durch \(\delta_{ij} = 1\) (\(i=j\)), \(0\) (\(i\neq j\)). Zeigen Sie:</em><br />
    <em>(a) \(\sum_{k=1}^3 \varepsilon_{ijk}\varepsilon_{kmn} = \delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}\).</em><br />
    <em>(b) Die Graßmann-Identität \(\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \mathbf{b}(\mathbf{a}\cdot\mathbf{c}) - \mathbf{c}(\mathbf{a}\cdot\mathbf{b})\).</em><br />
    <em>(c) Folgern Sie die Jacobi-Identität (Ersatz für das Assoziativgesetz) für \(\mathbf{a},\mathbf{b},\mathbf{c}\in\mathbb{R}^3\): \(\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) + \mathbf{c}\times(\mathbf{a}\times\mathbf{b}) + \mathbf{b}\times(\mathbf{c}\times\mathbf{a}) = \mathbf{0}\).</em></p>
    <p><strong>Türkçe:</strong><br />
    (a) Levi-Civita büzülme özdeşliğini \(\sum_{k=1}^3 \varepsilon_{ijk}\varepsilon_{kmn} = \delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}\) eksiksiz durum analiziyle kanıtlayınız.<br />
    (b) (a)'yı kullanarak Graßmann (BAC − CAB) özdeşliğini kanıtlayınız.<br />
    (c) (b)'den yararlanarak çapraz çarpımda birleşme özelliğinin yerini tutan Jacobi özdeşliğini çıkarınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Değer Kümesi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\varepsilon_{ijk}\)</td><td>Levi-Civita-Symbol</td><td>\(\det(\mathbf{e}_i\mid\mathbf{e}_j\mid\mathbf{e}_k)\): döngüsel \(+1\), ters \(-1\), tekrar \(0\)</td><td>\(\{-1, 0, +1\}\)</td></tr>
        <tr><td>\(\delta_{ij}\)</td><td>Kronecker-Delta</td><td>\(i=j\) ise \(1\), \(i\neq j\) ise \(0\) (simetrik: \(\delta_{ij}=\delta_{ji}\))</td><td>\(\{0, 1\}\)</td></tr>
        <tr><td>\((\mathbf{u}\times\mathbf{v})_i\)</td><td>Komponente des Kreuzprodukts</td><td>\(\sum_{j,k=1}^3 \varepsilon_{ijk} u_j v_k\)</td><td>\(\mathbb{R}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe A 5</span>
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a) Döngüsel Simetri ve Durum 1 (i = j)">
      <p>Önce determinantın sütun değiştirme kuralıyla (her sütun takası \(-1\) çarpanı verir) iki takas yaparak \(k\)'yi sona kaydıralım:</p>
      \[ \varepsilon_{kmn} = \det(\mathbf{e}_k \mid \mathbf{e}_m \mid \mathbf{e}_n) = -\det(\mathbf{e}_m \mid \mathbf{e}_k \mid \mathbf{e}_n) = +\det(\mathbf{e}_m \mid \mathbf{e}_n \mid \mathbf{e}_k) = \varepsilon_{mnk} \]
      <p>Yani göstermemiz gereken eşitlik: \(\text{Sol} := \sum_{k=1}^3 \varepsilon_{ijk}\varepsilon_{mnk} \stackrel{?}{=} \delta_{im}\delta_{jn} - \delta_{in}\delta_{jm} =: \text{Sağ}\).</p>
      <p><strong>Durum 1 (\(i = j\)):</strong> İki sütun aynı olduğundan her \(k \in \{1,2,3\}\) için \(\varepsilon_{iik} = 0 \implies \text{Sol} = 0\). Sağ tarafta \(j = i\) koyarsak \(\text{Sağ} = \delta_{im}\delta_{in} - \delta_{in}\delta_{im} = 0\). Eşitlik sağlandı!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce ortak toplam indisi \(k\)'yi her iki \(\varepsilon\)'de aynı 3. konuma getirdik ve \(i = j\) durumunu tek satırda kapattık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (a) Durum 2 (i ≠ j): Tüm 3 Alt Durum">
      <p>\(i \neq j\) iken \(\{1, 2, 3\} \setminus \{i, j\}\) kümesinde tam olarak <strong>tek bir</strong> üçüncü indeks \(k^*\) kalır! \(k \neq k^*\) değerlerinde \(\varepsilon_{ijk} = 0\) olduğu için toplam tek bir terime düşer: \(\text{Sol} = \varepsilon_{ijk^*}\,\varepsilon_{mnk^*}\).</p>
      <ul>
        <li><strong>Alt Durum 2a — \((m, n) = (i, j)\):</strong> \(\text{Sol} = \varepsilon_{ijk^*}\varepsilon_{ijk^*} = (\pm 1)^2 = +1\). Sağda \(i\neq j\) olduğundan \(\delta_{ij} = \delta_{ji} = 0\) ve \(\delta_{ii} = \delta_{jj} = 1 \implies \text{Sağ} = 1\cdot 1 - 0\cdot 0 = +1\). ✓</li>
        <li><strong>Alt Durum 2b — \((m, n) = (j, i)\):</strong> İki sütunun yeri değiştiğinden \(\varepsilon_{jik^*} = -\varepsilon_{ijk^*} \implies \text{Sol} = -(\varepsilon_{ijk^*})^2 = -1\). Sağda \(\text{Sağ} = \delta_{ij}\delta_{ji} - \delta_{ii}\delta_{jj} = 0\cdot 0 - 1\cdot 1 = -1\). ✓</li>
        <li><strong>Alt Durum 2c — \(\{m, n\} \neq \{i, j\}\):</strong> Bu durumda ya \(m = n\) olur ya da \(m, n\)'den en az biri \(k^*\) ile çakışır; her iki hâlde de \(\varepsilon_{mnk^*} = 0 \implies \text{Sol} = 0\). Sağda da \((m,n) \neq (i,j)\) olduğu için \(\delta_{im}\delta_{jn} = 0\) ve \((m,n) \neq (j,i)\) olduğu için \(\delta_{in}\delta_{jm} = 0 \implies \text{Sağ} = 0\). ✓</li>
      </ul>
      <p>Böylece tüm \((i, j, m, n) \in \{1,2,3\}^4\) için \(\boxed{\sum_{k=1}^3 \varepsilon_{ijk}\varepsilon_{kmn} = \delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}}\) kanıtlandı!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 81 kombinasyonu tek tek denemek yerine \(i=j\) ve \(i\neq j\)'nin 3 mantıksal alt durumuyla tüm uzayı %100 kapsayan sıkı bir matematiksel ispat kurduk.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (b) Graßmann-Identität (BAC − CAB) İspatı">
      <p>Çapraz çarpımın indis formülü \((\mathbf{u}\times\mathbf{v})_i = \sum_{j,k=1}^3 \varepsilon_{ijk}u_j v_k\)'yi iki kez uygulayalım, toplam sıralarını değiştirip (a) şıkkındaki büzülmeyi yerleştirelim:</p>
      \[ \begin{aligned} \bigl(\mathbf{a} \times (\mathbf{b} \times \mathbf{c})\bigr)_i &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,a_j\,(\mathbf{b}\times\mathbf{c})_k \\ &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,a_j \left(\sum_{m,n=1}^3 \varepsilon_{kmn}\,b_m c_n\right) \\ &= \sum_{j,m,n=1}^3 \underbrace{\left(\sum_{k=1}^3 \varepsilon_{ijk}\varepsilon_{kmn}\right)}_{=\,\delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}} a_j b_m c_n \\ &= \sum_{j,m,n=1}^3 \delta_{im}\delta_{jn}\,a_j b_m c_n - \sum_{j,m,n=1}^3 \delta_{in}\delta_{jm}\,a_j b_m c_n \end{aligned} \]
      <p>Şimdi Kronecker-Delta eleme kuralını uygulayalım: 1. toplamda yalnızca \(m = i\) ve \(n = j\) olan terim sıfırdan farklıdır (\(\delta_{im}\delta_{jn}=1\)); 2. toplamda ise yalnızca \(n = i\) ve \(m = j\) kalır (\(\delta_{in}\delta_{jm}=1\)). Ardından \(j\) indisine bağlı olmayan \(b_i\) ve \(c_i\) çarpanlarını toplam dışına alalım:</p>
      \[ \begin{aligned} \bigl(\mathbf{a} \times (\mathbf{b} \times \mathbf{c})\bigr)_i &= \sum_{j=1}^3 a_j b_i c_j - \sum_{j=1}^3 a_j b_j c_i \\ &= b_i\left(\sum_{j=1}^3 a_j c_j\right) - c_i\left(\sum_{j=1}^3 a_j b_j\right) \\ &= b_i(\mathbf{a}\cdot\mathbf{c}) - c_i(\mathbf{a}\cdot\mathbf{b}) \end{aligned} \]
      <p>Bu eşitlik her \(i \in \{1,2,3\}\) bileşeni için geçerli olduğundan: \(\boxed{\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \mathbf{b}(\mathbf{a}\cdot\mathbf{c}) - \mathbf{c}(\mathbf{a}\cdot\mathbf{b})}\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\delta_{im}\)'nin \(m\) toplamını tek terime (\(m=i\)) düşürmesiyle, karmaşık 4 katlı toplam 2 satırda tertemiz iki iç çarpıma dönüştü!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 — (c) Jacobi-Identität İspatı">
      <p>(b) şıkkını üç terimin her birine uygulayalım:</p>
      \[ \begin{aligned} \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) &= \mathbf{b}(\mathbf{a}\cdot\mathbf{c}) - \mathbf{c}(\mathbf{a}\cdot\mathbf{b}) \\ \mathbf{c}\times(\mathbf{a}\times\mathbf{b}) &= \mathbf{a}(\mathbf{c}\cdot\mathbf{b}) - \mathbf{b}(\mathbf{c}\cdot\mathbf{a}) \\ \mathbf{b}\times(\mathbf{c}\times\mathbf{a}) &= \mathbf{c}(\mathbf{b}\cdot\mathbf{a}) - \mathbf{a}(\mathbf{b}\cdot\mathbf{c}) \end{aligned} \]
      <p>İç çarpım değişmeli (\(\mathbf{a}\cdot\mathbf{c} = \mathbf{c}\cdot\mathbf{a}\), \(\mathbf{a}\cdot\mathbf{b} = \mathbf{b}\cdot\mathbf{a}\), \(\mathbf{b}\cdot\mathbf{c} = \mathbf{c}\cdot\mathbf{b}\)) olduğundan üç satırı taraf tarafa toplayınca 6 terim çiftler hâlinde birbirini götürür:</p>
      \[ \underbrace{\bigl[\mathbf{b}(\mathbf{a}\cdot\mathbf{c}) - \mathbf{b}(\mathbf{c}\cdot\mathbf{a})\bigr]}_{=\mathbf{0}} + \underbrace{\bigl[-\mathbf{c}(\mathbf{a}\cdot\mathbf{b}) + \mathbf{c}(\mathbf{b}\cdot\mathbf{a})\bigr]}_{=\mathbf{0}} + \underbrace{\bigl[\mathbf{a}(\mathbf{c}\cdot\mathbf{b}) - \mathbf{a}(\mathbf{b}\cdot\mathbf{c})\bigr]}_{=\mathbf{0}} = \boxed{\mathbf{0}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çapraz çarpım birleşmeli değildir (\(\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) \neq (\mathbf{a}\times\mathbf{b})\times\mathbf{c}\)), ancak üç döngüsel terimin toplamı daima \(\mathbf{0}\)'dır (Lie cebiri aksiyomu!).</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (Birim Vektör Testi)</div>
    <p>\(\mathbf{a} = \mathbf{e}_1,\; \mathbf{b} = \mathbf{e}_1,\; \mathbf{c} = \mathbf{e}_2\) alalım: Sol \(\mathbf{e}_1\times(\mathbf{e}_1\times\mathbf{e}_2) = \mathbf{e}_1\times\mathbf{e}_3 = -\mathbf{e}_2\). Graßmann sağ tarafı: \(\mathbf{e}_1(\mathbf{e}_1\cdot\mathbf{e}_2) - \mathbf{e}_2(\mathbf{e}_1\cdot\mathbf{e}_1) = \mathbf{0} - \mathbf{e}_2(1) = -\mathbf{e}_2\) ✓! (Ayrıca \((\mathbf{e}_1\times\mathbf{e}_1)\times\mathbf{e}_2 = \mathbf{0} \neq -\mathbf{e}_2\) olduğundan birleşme özelliğinin gerçekten bozulduğunu da görmüş olduk!)</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Levi-Civita Hesap Tekniği</div>
    <ol>
      <li>Her \(\mathbf{u}\times\mathbf{v}\) gördüğünde \(i\)-inci bileşeni \(\sum_{j,k}\varepsilon_{ijk}u_j v_k\) yaz.</li>
      <li>İki \(\varepsilon\) çarpımında ortak indisi aynı pozisyona (ör. ikisinde de 1. veya 3. sıraya) döngüsel kaydırmayla getir: \(\varepsilon_{ijk}=\varepsilon_{jki}=\varepsilon_{kij}\) (işaret değişmez!).</li>
      <li>A 5(a) büzülme kuralını uygula: <strong>"İlkler çarpı İkinciler EKSI Çaprazlar"</strong> (\(\delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}\)).</li>
    </ol>
  </div>
</div>

<!-- ==================== AUFGABE A 6 ==================== -->
<div class="aufgabe-card" id="auf-a6">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge">Aufgabe A 6</span>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Divergenz und Rotation des Kreuzprodukts \(\mathbf{E}\times\mathbf{B}\)</div>
    </div>
    <span class="page-ref">Blatt 2 · S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>Seien \(\mathbf{E}, \mathbf{B} : \mathbb{R}^3 \to \mathbb{R}^3\) stetig differenzierbar.</em><br />
    <em>(a) Zeigen Sie \(\operatorname{div}(\mathbf{E} \times \mathbf{F}) = \mathbf{F} \cdot \operatorname{rot}(\mathbf{E}) - \mathbf{E} \cdot \operatorname{rot}(\mathbf{F})\). (Not: Orijinal PDF'in (a) şıkkında \(\mathbf{B}\) yerine sehven \(\mathbf{F}\) harfi basılmıştır; matematiksel olarak birebir aynı özdeşliktir!)</em><br />
    <em>(b) Zeigen Sie \(\operatorname{rot}(\mathbf{E} \times \mathbf{B}) = \mathbf{E}\operatorname{div}\mathbf{B} - \mathbf{B}\operatorname{div}\mathbf{E} + (\mathbf{B}\cdot\nabla)\mathbf{E} - (\mathbf{E}\cdot\nabla)\mathbf{B}\).</em></p>
    <p><strong>Türkçe:</strong><br />
    \(C^1\) düzenli \(\mathbf{E}, \mathbf{B} : \mathbb{R}^3 \to \mathbb{R}^3\) vektör alanları için (a) \(\operatorname{div}(\mathbf{E}\times\mathbf{B})\) (PDF'te \(\mathbf{F}\) harfiyle) ve (b) \(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\) özdeşliklerini Levi-Civita sembolleri ve A 5(a) ile kanıtlayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Açık Bileşeni</th></tr>
      </thead>
      <tbody>
        <tr><td>\((\mathbf{B}\cdot\nabla)\mathbf{E}\)</td><td>Richtungsableitung eines Feldes</td><td>\(\mathbf{E}\) alanının \(\mathbf{B}\) yönündeki türevi</td><td>\(i\). bileşen: \(\sum_{j=1}^3 B_j \partial_j E_i\)</td></tr>
        <tr><td>\((\operatorname{rot}\mathbf{E})_i\)</td><td>Levi-Civita Rotation</td><td>Rotasyonelin \(i\)-inci bileşeni</td><td>\(\sum_{j,k=1}^3 \varepsilon_{ijk}\partial_j E_k\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe A 6</span>
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a) div(E × F) Levi-Civita ve Çarpım Türevi">
      <p>(\(\mathbf{F} = \mathbf{B}\) alarak PDF gösterimini koruyalım.) \((\mathbf{E}\times\mathbf{F})_i = \sum_{j,k=1}^3 \varepsilon_{ijk} E_j F_k\) yazıp diverjans ve çarpım türevi uygulayalım:</p>
      \[ \operatorname{div}(\mathbf{E}\times\mathbf{F}) = \sum_{i=1}^3 \partial_i\left(\sum_{j,k=1}^3 \varepsilon_{ijk} E_j F_k\right) = \sum_{i,j,k=1}^3 \varepsilon_{ijk}\bigl((\partial_i E_j) F_k + E_j (\partial_i F_k)\bigr) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\varepsilon_{ijk}\) sabit olduğundan türev doğrudan \(E_j F_k\) çarpımının içine girdi.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (a) İndis Permütasyonlarıyla rot E ve rot F'yi Ortaya Çıkar">
      <p>Adım 1'deki toplamı iki ayrı üçlü toplama ayıralım. 1. toplamda \(\varepsilon_{ijk} = +\varepsilon_{kij}\) (çift döngüsel kaydırma \(\to\) işaret \(+\)) ve 2. toplamda \(\varepsilon_{ijk} = -\varepsilon_{jik}\) (tek takas \(i \leftrightarrow j \to\) işaret \(-\)!) kullanalım:</p>
      \[ \begin{aligned} \operatorname{div}(\mathbf{E}\times\mathbf{F}) &= \sum_{i,j,k=1}^3 \varepsilon_{ijk}(\partial_i E_j)F_k + \sum_{i,j,k=1}^3 \varepsilon_{ijk} E_j(\partial_i F_k) \\ &= \sum_{i,j,k=1}^3 \varepsilon_{kij}(\partial_i E_j)F_k - \sum_{i,j,k=1}^3 \varepsilon_{jik} E_j(\partial_i F_k) \\ &= \sum_{k=1}^3 F_k \underbrace{\left(\sum_{i,j=1}^3 \varepsilon_{kij}\partial_i E_j\right)}_{=\,(\operatorname{rot}\mathbf{E})_k} - \sum_{j=1}^3 E_j \underbrace{\left(\sum_{i,k=1}^3 \varepsilon_{jik}\partial_i F_k\right)}_{=\,(\operatorname{rot}\mathbf{F})_j} \\ &= \boxed{\mathbf{F}\cdot\operatorname{rot}\mathbf{E} - \mathbf{E}\cdot\operatorname{rot}\mathbf{F}} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 2. terimde \((\operatorname{rot}\mathbf{F})_j\) oluşturmak için türev indisi \(i\)'yi ortaya, alan indisi \(k\)'yi sona koyduk (\(\varepsilon_{jik}\)); işte ortadaki eksi işareti buradan gelir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (b) rot(E × B) İçin A 5(a) Büzülmesini Uygula">
      <p>Şimdi \(i\)-inci bileşeni yazıp içteki çapraz çarpımı açalım ve A 5(a) özdeşliğini (\(\sum_k \varepsilon_{ijk}\varepsilon_{kmn} = \delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}\)) kullanalım:</p>
      \[ \begin{aligned} \bigl(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\bigr)_i &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,\partial_j(\mathbf{E}\times\mathbf{B})_k \\ &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,\partial_j\left(\sum_{m,n=1}^3 \varepsilon_{kmn} E_m B_n\right) \\ &= \sum_{j,m,n=1}^3 \underbrace{\left(\sum_{k=1}^3 \varepsilon_{ijk}\varepsilon_{kmn}\right)}_{=\,\delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}} \partial_j(E_m B_n) \\ &= \sum_{j,m,n=1}^3 \delta_{im}\delta_{jn}\,\partial_j(E_m B_n) - \sum_{j,m,n=1}^3 \delta_{in}\delta_{jm}\,\partial_j(E_m B_n) \\ &= \sum_{j=1}^3 \partial_j(E_i B_j) - \sum_{j=1}^3 \partial_j(E_j B_i) \end{aligned} \]
      <p>(Son adımda Kronecker-Delta elemesiyle 1. toplamda \(m = i,\; n = j\), 2. toplamda ise \(n = i,\; m = j\) kaldı.)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çok kritik: \(\partial_j\) türevi hâlâ parantez içindeki <strong>hem \(E\) hem \(B\)</strong> çarpanlarının ikisine birden etki ediyor! Henüz çarpım türevi uygulamadık, önce Kronecker-Deltaları sadeleştirdik!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 — (b) Çarpım Türevini Aç ve 4 Terimi Grupla">
      <p>Her iki terime de çarpım türevini \(\partial_j(u v) = (\partial_j u)v + u(\partial_j v)\) uygulayalım:</p>
      \[ \begin{aligned} \bigl(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\bigr)_i &= \sum_{j=1}^3 \bigl((\partial_j E_i) B_j + E_i (\partial_j B_j)\bigr) - \sum_{j=1}^3 \bigl((\partial_j E_j) B_i + E_j (\partial_j B_i)\bigr) \\ &= E_i\underbrace{\left(\sum_{j=1}^3 \partial_j B_j\right)}_{=\,\operatorname{div}\mathbf{B}} - B_i\underbrace{\left(\sum_{j=1}^3 \partial_j E_j\right)}_{=\,\operatorname{div}\mathbf{E}} + \underbrace{\sum_{j=1}^3 B_j \partial_j E_i}_{=\,((\mathbf{B}\cdot\nabla)\mathbf{E})_i} - \underbrace{\sum_{j=1}^3 E_j \partial_j B_i}_{=\,((\mathbf{E}\cdot\nabla)\mathbf{B})_i} \end{aligned} \]
      <p>Tüm \(i \in \{1,2,3\}\) bileşenlerini vektör biçiminde topladığımızda:</p>
      \[ \boxed{\operatorname{rot}(\mathbf{E}\times\mathbf{B}) = \mathbf{E}\,\operatorname{div}\mathbf{B} - \mathbf{B}\,\operatorname{div}\mathbf{E} + (\mathbf{B}\cdot\nabla)\mathbf{E} - (\mathbf{E}\cdot\nabla)\mathbf{B}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 2 terimden 4 terime çıkıp işaretlerin tamamını eksiksiz koruduk; bu ispat Klausur'da sorulabilecek en temiz Levi-Civita ispatıdır!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (Antisimetri Testi: \(\mathbf{E} \leftrightarrow \mathbf{B}\))</div>
    <p>\(\mathbf{E}\times\mathbf{B} = -(\mathbf{B}\times\mathbf{E})\) olduğundan, hem (a) hem (b) formülünde \(\mathbf{E}\) ile \(\mathbf{B}\)'yi yer değiştirdiğimizde tüm sağ tarafın işareti tersine dönmelidir! Kontrol edelim: (a)'da \(\mathbf{E}\cdot\operatorname{rot}\mathbf{B} - \mathbf{B}\cdot\operatorname{rot}\mathbf{E} = -(\text{orijinal})\) ✓; (b)'de \(\mathbf{B}\operatorname{div}\mathbf{E} - \mathbf{E}\operatorname{div}\mathbf{B} + (\mathbf{E}\cdot\nabla)\mathbf{B} - (\mathbf{B}\cdot\nabla)\mathbf{E} = -(\text{orijinal})\) ✓!</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Çapraz Çarpım Türev Kuralları</div>
    <ol>
      <li>\(\operatorname{div}(\mathbf{E}\times\mathbf{B})\) veya \(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\) kanıtında asla 3×3 determinant açmaya çalışma — doğrudan Levi-Civita \(\varepsilon_{ijk}\) ile başla!</li>
      <li>Önce sabit \(\varepsilon_{ijk}\)'ları A 5(a) ile \(\delta\)'lara çevir, <strong>EN SON</strong> çarpım türevini \(\partial_j(E_m B_n)\) aç!</li>
      <li>Sonucun \(\mathbf{E} \leftrightarrow \mathbf{B}\) değişiminde eksi işaret aldığını kontrol et!</li>
    </ol>
  </div>
</div>

<!-- PRATİK 5 (A 5 & A 6) -->
<div class="practice-card" id="prac-b2-5">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 5 (A 6 Uygulaması — \(\mathbf{x}\times\mathbf{c}\) İçin div ve rot)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>Sabit bir \(\mathbf{c} \in \mathbb{R}^3\) vektörü için A 6(a) ve A 6(b) formüllerini kullanarak \(\operatorname{div}(\mathbf{x}\times\mathbf{c})\) ve \(\operatorname{rot}(\mathbf{x}\times\mathbf{c})\) değerlerini bileşen açmadan hesaplayınız ve sonucu A 4 ile karşılaştırınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>\(\mathbf{E}(\mathbf{x}) = \mathbf{x}\) ve \(\mathbf{B}(\mathbf{x}) = \mathbf{c}\) (sabit!) koy. \(\operatorname{div}\mathbf{x} = 3\), \(\operatorname{rot}\mathbf{x} = \mathbf{0}\), \(\operatorname{div}\mathbf{c} = 0\), \(\operatorname{rot}\mathbf{c} = \mathbf{0}\).</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>A 6(b)'deki \((\mathbf{c}\cdot\nabla)\mathbf{x}\) teriminin \(i\)-inci bileşeni \(\sum_{j=1}^3 c_j \partial_j x_i = \sum_j c_j \delta_{ij} = c_i\), yani \((\mathbf{c}\cdot\nabla)\mathbf{x} = \mathbf{c}\)!</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: \(\operatorname{div}(\mathbf{x}\times\mathbf{c}) = 0\) ve \(\operatorname{rot}(\mathbf{x}\times\mathbf{c}) = -3\mathbf{c} + \mathbf{c} = -2\mathbf{c}\) çıkmalıdır!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>Ön hesaplar (\(\mathbf{E}=\mathbf{x}\), \(\mathbf{B}=\mathbf{c}\) sabit):</strong></p>
    <ul>
      <li>\(\operatorname{div}\mathbf{x} = \partial_1 x_1 + \partial_2 x_2 + \partial_3 x_3 = 1 + 1 + 1 = 3\) ve \(\operatorname{rot}\mathbf{x} = (0, 0, 0)^T = \mathbf{0}\).</li>
      <li>\(\mathbf{c}\) sabit olduğundan \(\operatorname{div}\mathbf{c} = 0\), \(\operatorname{rot}\mathbf{c} = \mathbf{0}\) ve \((\mathbf{x}\cdot\nabla)\mathbf{c} = \mathbf{0}\).</li>
      <li>\((\mathbf{c}\cdot\nabla)\mathbf{x}\)'in \(i\)-inci bileşeni: \(\sum_{j=1}^3 c_j\,\partial_j x_i = \sum_{j=1}^3 c_j\,\delta_{ij} = c_i \implies (\mathbf{c}\cdot\nabla)\mathbf{x} = \mathbf{c}\).</li>
    </ul>
    <ul>
      <li><strong>Divergenz (A 6a):</strong> \(\operatorname{div}(\mathbf{x}\times\mathbf{c}) = \mathbf{c}\cdot\underbrace{\operatorname{rot}\mathbf{x}}_{=\mathbf{0}} - \mathbf{x}\cdot\underbrace{\operatorname{rot}\mathbf{c}}_{=\mathbf{0}} = \boxed{0}\).</li>
      <li><strong>Rotation (A 6b):</strong> \(\operatorname{rot}(\mathbf{x}\times\mathbf{c}) = \mathbf{x}\underbrace{\operatorname{div}\mathbf{c}}_{=0} - \mathbf{c}\underbrace{\operatorname{div}\mathbf{x}}_{=3} + \underbrace{(\mathbf{c}\cdot\nabla)\mathbf{x}}_{=\mathbf{c}} - \underbrace{(\mathbf{x}\cdot\nabla)\mathbf{c}}_{=\mathbf{0}} = -3\mathbf{c} + \mathbf{c} = \boxed{-2\mathbf{c}}\).</li>
    </ul>
    <p><strong>A 4 Karşılaştırması:</strong> \(\mathbf{x}\times\mathbf{c} = -(\mathbf{c}\times\mathbf{x})\) olduğundan \(\operatorname{rot}(\mathbf{c}\times\mathbf{x}) = +2\mathbf{c}\) — A 4(a)'daki sonuçla birebir örtüşür! ✓</p>
  </div>
</div>

<!-- ==================== AUFGABE A 7 ==================== -->
<div class="aufgabe-card" id="auf-a7">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge">Aufgabe A 7</span>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Gauß-Fourier Parameterintegral \(F(t) = \int_{-\infty}^\infty e^{-x^2}\cos(xt)\,dx\)</div>
    </div>
    <span class="page-ref">Blatt 2 · S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>Zeigen Sie, dass für \(F\) und \(G\), gegeben durch \(F(t) := \int_{-\infty}^\infty e^{-x^2}\cos(xt)\,dx\) und \(G(t) := \int_{-\infty}^\infty e^{-x^2} x\sin(xt)\,dx\), die Beziehung \(F'(t) = -G(t)\) richtig ist. Nutzen Sie diese Identität, um eine integralfreie Darstellung für \(F\) herzuleiten.</em></p>
    <p><strong>Türkçe:</strong><br />
    \(F(t) := \int_{-\infty}^\infty e^{-x^2}\cos(xt)\,dx\) ve \(G(t) := \int_{-\infty}^\infty e^{-x^2} x\sin(xt)\,dx\) fonksiyonları için \(F'(t) = -G(t)\) bağıntısının geçerli olduğunu (türev-integral takasını gerekçelendirerek) gösteriniz ve bu özdeşliği kullanarak \(F(t)\) için integral içermeyen kapalı bir ifade türetiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>\(e^{-x^2}\cos(xt)\)'nin temel fonksiyonlarla belirsiz integrali yoktur — ama \(t\) parametresine göre türev alıp sonra kısmi integral (<span class="de-term" data-tr="Kısmi integral: ∫ u' v dx = [u v] − ∫ u v' dx.">partielle Integration</span>) yaptığımızda sihir gerçekleşir: \(F'(t)\) tekrar \(F(t)\)'nin kendisinin katına dönüşür! Yani \(F(t)\) basit bir 1. mertebe diferansiyel denklem (\(F' = -\frac{t}{2}F\)) çözer ve cevabı integrali hiç hesaplamadan buluruz!</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Rolü</th></tr>
      </thead>
      <tbody>
        <tr><td>\(g(x) = |x|e^{-x^2}\)</td><td>Integrierbare Majorante</td><td>\(t\)'den bağımsız entegre edilebilir üst sınır fonksiyonu</td><td>Türevi integrale sokma izni</td></tr>
        <tr><td>\(\int_{-\infty}^\infty e^{-x^2}dx = \sqrt{\pi}\)</td><td>Gaußsches Fehlerintegral</td><td>Standart Gauss integrali</td><td>Başlangıç sabiti \(C = F(0)\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe A 7</span>
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: Majorantenkriterium ile F'(t) = −G(t) İspatı">
      <p>İntegrand \(f(t, x) := e^{-x^2}\cos(xt)\) her \((t, x) \in \mathbb{R}^2\)'de süreklidir ve \(|f(t,x)| \le e^{-x^2} \in L^1(\mathbb{R})\) olduğundan \(F(t)\) tüm \(t \in \mathbb{R}\) için yakınsaktır. Şimdi \(t\)'ye göre kısmi türevi alalım:</p>
      \[ \frac{\partial f}{\partial t}(t, x) = e^{-x^2}\bigl(-\sin(xt)\cdot x\bigr) = -e^{-x^2} x\sin(xt) \]
      <p>Bu türevin mutlak değerini <strong>\(t\)'den bağımsız</strong> bir fonksiyonla üstten sınırlayalım (\(|\sin(xt)| \le 1\)):</p>
      \[ \left|\frac{\partial f}{\partial t}(t, x)\right| = |x| e^{-x^2} |\sin(xt)| \le |x| e^{-x^2} =: g(x) \qquad \forall t, x \in \mathbb{R} \]
      <p>\(g(x)\)'in \(\mathbb{R}\) üzerinde integrali sonlu mu? \(g(-x) = |-x|e^{-(-x)^2} = g(x)\) çift fonksiyon olduğu için \(2\int_0^\infty\) yazıp \(u = x^2 \implies du = 2x\,dx\) dönüşümünü (sınırlar: \(x = 0 \mapsto u = 0\), \(x \to \infty \mapsto u \to \infty\)) uygulayalım:</p>
      \[ \begin{aligned} \int_{-\infty}^\infty |x| e^{-x^2}\,dx &= 2\int_0^\infty x e^{-x^2}\,dx = \int_0^\infty e^{-u}\,du \\ &= \lim_{R\to\infty}\Bigl[-e^{-u}\Bigr]_{u=0}^{u=R} = \lim_{R\to\infty}\bigl(-e^{-R} - (-e^0)\bigr) = 0 - (-1) = 1 < \infty \end{aligned} \]
      <p>Dolayısıyla <span class="de-term" data-tr="Majorant ölçütü (Satz 3.5): |∂_t f(t,x)| ≤ g(x) olacak şekilde t'den bağımsız integrallenebilir bir g varsa, türev sonsuz integralin içine alınabilir.">Majorantenkriterium</span> gereği türev ile integral yer değiştirebilir:</p>
      \[ \boxed{F'(t) = \int_{-\infty}^\infty \frac{\partial}{\partial t}\bigl(e^{-x^2}\cos(xt)\bigr)\,dx = -\int_{-\infty}^\infty e^{-x^2} x\sin(xt)\,dx = -G(t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonsuz aralıklı (\(-\infty\) ile \(\infty\)) bir integralde türevi kafamıza göre içeri alamayız! \(t\)'den bağımsız majorant \(g(x)=|x|e^{-x^2}\)'nin integralinin \(1 < \infty\) olduğunu kanıtlamak Klausur'un ana puan kriteridir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: G(t) Üzerinde Kısmi İntegral ile DGL Elde Et">
      <p>\(G(t) = \int_{-\infty}^\infty (x e^{-x^2})\sin(xt)\,dx\) integralinde zincir kuralıyla \(\frac{d}{dx}\left(-\frac{1}{2}e^{-x^2}\right) = -\frac{1}{2}\cdot(-2x)e^{-x^2} = x e^{-x^2}\) olduğunu fark edelim! Kısmi integral parçaları:</p>
      <ul>
        <li>\(u'(x) = x e^{-x^2} \implies u(x) = -\frac{1}{2}e^{-x^2}\)</li>
        <li>\(v(x) = \sin(xt) \implies v'(x) = t\cos(xt)\) (\(t\) sabit, \(x\)'e göre türev)</li>
      </ul>
      <p>\(\int_{-\infty}^\infty u' v\,dx = [uv]_{-\infty}^\infty - \int_{-\infty}^\infty u v'\,dx\) uygulayıp işaretleri tek tek sadeleştirelim:</p>
      \[ \begin{aligned} G(t) &= \left[-\frac{1}{2}e^{-x^2}\sin(xt)\right]_{x \to -\infty}^{x \to +\infty} - \int_{-\infty}^\infty \left(-\frac{1}{2}e^{-x^2}\right)\cdot t\cos(xt)\,dx \\ &= \underbrace{\bigl(0 - 0\bigr)}_{=\,0} + \frac{t}{2}\int_{-\infty}^\infty e^{-x^2}\cos(xt)\,dx \\ &= \frac{t}{2}\,F(t) \end{aligned} \]
      <p>(Sınır terimi sıfırdır çünkü her \(x\in\mathbb{R}\) için \(|\sin(xt)| \le 1 \implies \left|-\frac{1}{2}e^{-x^2}\sin(xt)\right| \le \frac{1}{2}e^{-x^2} \xrightarrow{|x|\to\infty} 0\)!) Bunu Adım 1'deki \(F'(t) = -G(t)\) denklemine yazarsak:</p>
      \[ \boxed{F'(t) = -\frac{t}{2}\,F(t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kısmi integral sayesinde sinüs tekrar kosinüse döndü ve \(F(t)\) kendi kendisinin türev denklemine bağlandı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Diferansiyel Denklemi İntegrasyon Çarpanıyla Çöz">
      <p>\(F(t)\)'nin sıfır olup olmadığını bilmeden bölme yapmamak için (en temiz ve hatasız yöntem!) \(e^{t^2/4} > 0\) çarpanını kullanalım. Çarpım türeviyle:</p>
      \[ \frac{d}{dt}\left(e^{t^2/4}\,F(t)\right) = e^{t^2/4}\cdot\frac{2t}{4}\,F(t) + e^{t^2/4}\,F'(t) = e^{t^2/4}\underbrace{\left(F'(t) + \frac{t}{2}F(t)\right)}_{=\,0} = 0 \]
      <p>Türevi her yerde \(0\) olan bir fonksiyon sabittir (\(= C \in \mathbb{R}\)):</p>
      \[ e^{t^2/4}\,F(t) = C \implies F(t) = C\,e^{-t^2/4} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Değişkenlere ayırmada \(F(t)\)'ye bölerken "\(F(t)=0\) olabilir mi?" uyarısıyla uğraşmak yerine, integrasyon çarpanı \(e^{t^2/4}\) her durumda tek satırda kesin ispat verir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: Başlangıç Değerinden C Sabitini Bul">
      <p>\(t = 0\) yerleştirelim (\(\cos(0) = 1\) ve \(e^0 = 1\)):</p>
      \[ C = C\,e^0 = F(0) = \int_{-\infty}^\infty e^{-x^2}\cos(0)\,dx = \int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi} \]
      <p>Sonuç olarak \(F(t)\)'nin integral içermeyen kapalı gösterimi:</p>
      \[ \boxed{F(t) = \sqrt{\pi}\,e^{-t^2/4} \qquad \forall t \in \mathbb{R}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Gauss çan eğrisinin Fourier dönüşümünün yine bir Gauss çan eğrisi olduğunu (sinyal işlemenin en ünlü özdeşliği!) sıfırdan kanıtlamış olduk!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (Çiftlik, Azalma &amp; \(t=0\) Kontrolü)</div>
    <ul>
      <li><strong>Çift fonksiyon:</strong> \(\cos(-xt) = \cos(xt) \implies F(-t) = F(t)\). Sonucumuz \(\sqrt{\pi}e^{-(-t)^2/4} = F(t)\) çift! ✓</li>
      <li><strong>Üst sınır:</strong> \(|F(t)| \le \int_{-\infty}^\infty e^{-x^2}dx = \sqrt{\pi}\). Sonucumuz \(\sqrt{\pi}e^{-t^2/4} \le \sqrt{\pi}\) (maksimum \(t=0\)'da)! ✓</li>
      <li><strong>Riemann-Lebesgue sezgi:</strong> \(|t| \to \infty\) iken \(\cos(xt)\) çok hızlı salınır ve artı/eksi alanlar birbirini söndürür \(\implies F(t) \to 0\). Gerçekten \(e^{-t^2/4} \to 0\)! ✓</li>
    </ul>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — "Türev Al → Kısmi İntegral → DGL Çöz"Yöntemi</div>
    <ol>
      <li>Parametreye göre türev almadan önce <strong>mutlaka \(t\)'den bağımsız bir \(g \in L^1\) majorantı</strong> yaz ve integralinin sonlu olduğunu göster!</li>
      <li>Kısmi integralde \(x e^{-\alpha x^2}\)'yi \(u'\) olarak seç (\(u = -\frac{1}{2\alpha}e^{-\alpha x^2}\)), sınır terimlerinin \(0\)'a gittiğini açıkça belirt.</li>
      <li>Çıkan \(F' = -a t F\) denklemini \(\frac{d}{dt}(e^{at^2/2}F(t)) = 0\) ile çözüp \(t = 0\)'dan \(C\)'yi belirle!</li>
    </ol>
  </div>
</div>

<!-- ==================== AUFGABE A 8 ==================== -->
<div class="aufgabe-card" id="auf-a8">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge">Aufgabe A 8</span>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Parameterintegrale — Leibniz-Regel (DGL) &amp; Allgemeines Gauß-Integral \(I(\beta)\)</div>
    </div>
    <span class="page-ref">Blatt 2 · S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>(a) Sei \(f : \mathbb{R} \to \mathbb{R}\) stetig differenzierbar. Zeigen Sie, dass \(y : [0, \infty) \to \mathbb{R}\) mit \(y(t) = \frac{1}{k}\int_0^t f(s)\sin\bigl(k(t - s)\bigr)\,ds\) (\(k \neq 0\)) die Differentialgleichung \(y'' + k^2 y = f\) unter den Anfangsbedingungen \(y(0) = y'(0) = 0\) löst.</em><br />
    <em>(b) Sei \(\alpha > 0\) fest und \(I(\beta) = \int_0^\infty e^{-\alpha x^2}\cos(\beta x)\,dx\). Berechnen Sie \(I(\beta)\): (1) Zeigen Sie \(I'(\beta) = -\frac{\beta}{2\alpha}I(\beta)\) und folgern Sie \(I(\beta) = C e^{-\beta^2/(4\alpha)}\); (2) Bestimmen Sie \(C\) mit \(\int_0^\infty e^{-\alpha x^2}dx = \frac{1}{2}\sqrt{\pi/\alpha}\).</em></p>
    <p><strong>Türkçe:</strong><br />
    (a) \(f \in C^1(\mathbb{R})\) ve \(k \neq 0\) için \(y(t) = \frac{1}{k}\int_0^t f(s)\sin(k(t-s))\,ds\) fonksiyonunun \(y(0) = y'(0) = 0\) başlangıç koşullarıyla \(y'' + k^2 y = f\) diferansiyel denklemini çözdüğünü gösteriniz.<br />
    (b) Sabit \(\alpha > 0\) için \(I(\beta) = \int_0^\infty e^{-\alpha x^2}\cos(\beta x)\,dx\) integralini (1) \(I'(\beta) = -\frac{\beta}{2\alpha}I(\beta)\) denklemini kurarak ve (2) \(I(0) = \frac{1}{2}\sqrt{\pi/\alpha}\) değerini kullanarak hesaplayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Not</th></tr>
      </thead>
      <tbody>
        <tr><td>Leibniz-Regel</td><td>Ableitung nach Parameter mit variablen Grenzen</td><td>\(\frac{d}{dt}\int_{a(t)}^{b(t)} \Phi(t,s)\,ds = \Phi(t,b(t))b'(t) - \Phi(t,a(t))a'(t) + \int_{a(t)}^{b(t)}\partial_t\Phi(t,s)\,ds\)</td><td>Skript Satz 3.3 (Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\))</td></tr>
        <tr><td>\(\alpha > 0,\; \beta \in \mathbb{R}\)</td><td>Parameter</td><td>Gauss genişlik parametresi ve frekans parametresi</td><td>\(I(\beta)\)'da \(\beta\) değişken</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe A 8</span>
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a) Başlangıç Koşulu y(0) = 0 ve İlk Türev y'(t)">
      <p>Üst ve alt sınır \(t = 0\)'da çakıştığından \(y(0) = \frac{1}{k}\int_0^0 f(s)\sin(-ks)\,ds = \mathbf{0}\) hemen sağlanır.</p>
      <p>Şimdi \(a(t) = 0\) (\(a'(t)=0\)), \(b(t) = t\) (\(b'(t)=1\)) ve \(\Phi(t, s) := \frac{1}{k}f(s)\sin(k(t-s))\) için Leibniz kuralını uygulayalım. İç kısmi türev:</p>
      \[ \frac{\partial\Phi}{\partial t}(t, s) = \frac{1}{k}f(s)\cdot k\cos\bigl(k(t-s)\bigr) = f(s)\cos\bigl(k(t-s)\bigr) \]
      <p>Üst sınır terimi \(s = t\)'de \(\Phi(t, t) = \frac{1}{k}f(t)\sin(k(t-t)) = \frac{1}{k}f(t)\sin(0) = 0\) olur! Dolayısıyla:</p>
      \[ y'(t) = \underbrace{\Phi(t, t)\cdot 1}_{=\,0} - 0 + \int_0^t f(s)\cos\bigl(k(t-s)\bigr)\,ds = \int_0^t f(s)\cos\bigl(k(t-s)\bigr)\,ds \]
      <p>Buradan ikinci başlangıç koşulu da hemen çıkar: \(y'(0) = \int_0^0 f(s)\cos(-ks)\,ds = \mathbf{0}\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üst sınır \(t\)'ye bağlı olduğu için Leibniz kuralının sınır terimini asla unutmadık; burada \(\sin(0) = 0\) olduğu için sınır terimi şans eseri sıfırlandı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (a) İkinci Türev y''(t) ve y'' + k²y = f">
      <p>Şimdi \(\Psi(t, s) := f(s)\cos(k(t-s))\) için Leibniz kuralını <strong>ikinci kez</strong> uygulayalım. İç kısmi türev: \(\partial_t\Psi(t, s) = -k f(s)\sin(k(t-s))\). Bu kez üst sınır \(s = t\)'de \(\cos(0) = 1 \neq 0\) olduğundan sınır terimi <strong>hayatta kalır</strong>:</p>
      \[ \begin{aligned} y''(t) &= \Psi(t, t)\cdot 1 + \int_0^t \frac{\partial\Psi}{\partial t}(t, s)\,ds \\ &= f(t)\underbrace{\cos(k(t-t))}_{=\,\cos 0 = 1} + \int_0^t \bigl(-k f(s)\sin(k(t-s))\bigr)\,ds \\ &= f(t) - k^2 \underbrace{\left(\frac{1}{k}\int_0^t f(s)\sin(k(t-s))\,ds\right)}_{=\,y(t)} = f(t) - k^2 y(t) \end{aligned} \]
      <p>\(-k^2 y(t)\)'yi sola alırsak: \(\boxed{y''(t) + k^2 y(t) = f(t)}\) ve \(y(0) = y'(0) = 0\) kanıtlandı!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegralin içindeki \(-k\)'yi \(-k^2 \cdot \frac{1}{k}\) biçiminde ayırarak \(y(t)\)'nin tam tanımını geri yakaladık!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (b1) Majorant ve Kısmi İntegralle I'(β) = −(β/(2α))I(β)">
      <p>\(\alpha > 0\) sabitken \(\frac{\partial}{\partial\beta}\bigl(e^{-\alpha x^2}\cos(\beta x)\bigr) = -x e^{-\alpha x^2}\sin(\beta x)\) süreklidir ve \(\beta\)'dan bağımsız majorant (\(|\sin(\beta x)| \le 1\)):</p>
      \[ \left|-x e^{-\alpha x^2}\sin(\beta x)\right| \le x e^{-\alpha x^2} =: g(x) \quad (x \ge 0) \]
      <p>\(g(x)\)'in integralini \(w = \alpha x^2 \implies dw = 2\alpha x\,dx \implies x\,dx = \frac{dw}{2\alpha}\) (sınırlar: \(x=0 \mapsto w=0\), \(x\to\infty \mapsto w\to\infty\)) dönüşümüyle hesaplayalım:</p>
      \[ \begin{aligned} \int_0^\infty x e^{-\alpha x^2}\,dx &= \frac{1}{2\alpha}\int_0^\infty e^{-w}\,dw = \lim_{R\to\infty}\left[-\frac{1}{2\alpha}e^{-w}\right]_{w=0}^{w=R} \\ &= \lim_{R\to\infty}\left(-\frac{1}{2\alpha}e^{-R} - \left(-\frac{1}{2\alpha}e^0\right)\right) = 0 + \frac{1}{2\alpha} = \frac{1}{2\alpha} < \infty \end{aligned} \]
      <p>Majorantenkriterium ile türevi integralin içine alıp kısmi integral uygulayalım. Burada zincir kuralıyla \(\frac{d}{dx}\left(\frac{1}{2\alpha}e^{-\alpha x^2}\right) = \frac{1}{2\alpha}(-2\alpha x)e^{-\alpha x^2} = -x e^{-\alpha x^2}\) olduğundan:</p>
      <ul>
        <li>\(u'(x) = -x e^{-\alpha x^2} \implies u(x) = \frac{1}{2\alpha}e^{-\alpha x^2}\)</li>
        <li>\(v(x) = \sin(\beta x) \implies v'(x) = \beta\cos(\beta x)\)</li>
      </ul>
      \[ \begin{aligned} I'(\beta) &= \int_0^\infty (-x e^{-\alpha x^2})\sin(\beta x)\,dx \\ &= \left[\frac{1}{2\alpha}e^{-\alpha x^2}\sin(\beta x)\right]_{x=0}^{x\to\infty} - \int_0^\infty \left(\frac{1}{2\alpha}e^{-\alpha x^2}\right)\cdot\beta\cos(\beta x)\,dx \\ &= \underbrace{\bigl(0 - 0\bigr)}_{=\,0} - \frac{\beta}{2\alpha}\int_0^\infty e^{-\alpha x^2}\cos(\beta x)\,dx \\ &= \boxed{-\frac{\beta}{2\alpha}\,I(\beta)} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Alt sınır \(x = 0\)'da \(\sin(0) = 0\), üst sınır \(x \to \infty\)'da \(e^{-\alpha x^2} \to 0\) (ve \(|\sin(\beta x)| \le 1\)) olduğundan her iki sınır terimi de kesinlikle sıfırdır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 — (b1) DGL Çözümü I(β) = C exp(−β²/(4α))">
      <p>İntegrasyon çarpanı \(e^{\beta^2/(4\alpha)}\) ile çarpıp türev alalım (\(\frac{d}{d\beta}(\frac{\beta^2}{4\alpha}) = \frac{2\beta}{4\alpha} = \frac{\beta}{2\alpha}\)):</p>
      \[ \frac{d}{d\beta}\left(e^{\beta^2/(4\alpha)}\,I(\beta)\right) = e^{\beta^2/(4\alpha)}\underbrace{\left(I'(\beta) + \frac{\beta}{2\alpha}I(\beta)\right)}_{=\,0} = 0 \implies I(\beta) = C\,e^{-\beta^2/(4\alpha)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(C\) sabiti \(\beta\)'dan bağımsızdır (yalnızca sabit \(\alpha\)'ya bağlı olabilir).</div>
    </div>
    <div class="step-item" data-step-title="Adım 5 — (b2) Başlangıç Değeri I(0) ile C'yi Belirle">
      <p>\(\beta = 0\) yerleştirelim ve soruda verilen \(\int_0^\infty e^{-\alpha x^2}dx = \frac{1}{2}\sqrt{\frac{\pi}{\alpha}}\) değerini kullanalım:</p>
      \[ C = C\,e^0 = I(0) = \int_0^\infty e^{-\alpha x^2}\cos(0)\,dx = \frac{1}{2}\sqrt{\frac{\pi}{\alpha}} \implies \boxed{I(\beta) = \frac{1}{2}\sqrt{\frac{\pi}{\alpha}}\,e^{-\beta^2/(4\alpha)}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> A 7'deki \(F(t)\) ile tutarlılık kontrolü: \(\alpha = 1,\; \beta = t\) ve çift integrandin iki katı \(\int_{-\infty}^\infty = 2\int_0^\infty\) olduğundan \(F(t) = 2\cdot\frac{1}{2}\sqrt{\pi}e^{-t^2/4} = \sqrt{\pi}e^{-t^2/4}\) — tam tuttu!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (A 8a Somut Fonksiyon Testi: \(f(s) = 1\))</div>
    <p>\(f(s) \equiv 1\) seçelim: \(y(t) = \frac{1}{k}\int_0^t \sin(k(t-s))\,ds = \frac{1}{k}\left[\frac{1}{k}\cos(k(t-s))\right]_{s=0}^{s=t} = \frac{1 - \cos(kt)}{k^2}\). Türevleri: \(y(0) = 0\), \(y'(t) = \frac{\sin(kt)}{k}\) (\(y'(0)=0\)), \(y''(t) = \cos(kt)\). O hâlde \(y'' + k^2 y = \cos(kt) + (1 - \cos(kt)) = 1 = f(t)\) ✓!</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Değişken Sınırlı Leibniz Kuralı (A 8a Tipi)</div>
    <ol>
      <li>\(\int_{a(t)}^{b(t)} \Phi(t, s)\,ds\) türevinde her zaman <strong>3 parça</strong> yaz: \(+\Phi(t, b(t))b'(t) - \Phi(t, a(t))a'(t) + \int_{a(t)}^{b(t)}\partial_t\Phi(t,s)\,ds\).</li>
      <li>\(y(0), y'(0)\) değerlerini integral sınırları çakıştığı için \(\int_0^0 = 0\) kuralıyla anında doğrula.</li>
      <li>2. türevde genelde sınır terimi zorlayıcı fonksiyonu \(f(t)\) verir, integral terimi ise \(-k^2 y(t)\)'yi geri üretir!</li>
    </ol>
  </div>
</div>

<!-- PRATİK 6 & 7 (A 8a ve A 7/A 8b) -->
<div class="practice-card" id="prac-b2-6">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 6 (A 8a Paraleli — 1. Mertebe Leibniz DGL)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>\(g : \mathbb{R} \to \mathbb{R}\) sürekli ve \(\lambda > 0\) sabit olsun. \(z(t) := \int_0^t e^{-\lambda(t - s)}\,g(s)\,ds\) (\(t \ge 0\)) fonksiyonunun \(z(0) = 0\) başlangıç koşuluyla \(z'(t) + \lambda z(t) = g(t)\) denklemini çözdüğünü Leibniz kuralıyla kanıtlayınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>\(\Phi(t, s) = e^{-\lambda(t-s)}g(s)\) tanımla; üst sınır \(s = t\)'de \(e^{-\lambda(t-t)} = e^0 = 1\) olur.</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>Leibniz kuralı: \(z'(t) = \Phi(t, t)\cdot 1 + \int_0^t \partial_t\Phi(t, s)\,ds\). Burada \(\partial_t\Phi = -\lambda e^{-\lambda(t-s)}g(s) = -\lambda\Phi(t, s)\).</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: \(z'(t) = g(t) - \lambda z(t)\) hemen çıkar!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <ul>
      <li><strong>Başlangıç koşulu:</strong> \(z(0) = \int_0^0 e^{\lambda s}g(s)\,ds = 0\).</li>
      <li><strong>Leibniz kuralı:</strong> \(\Phi(t, s) = e^{-\lambda(t-s)}g(s)\) için \(\Phi(t, t) = e^0 g(t) = g(t)\) ve \(\partial_t\Phi(t, s) = -\lambda e^{-\lambda(t-s)}g(s)\).
        \[ z'(t) = g(t)\cdot 1 + \int_0^t \bigl(-\lambda e^{-\lambda(t-s)}g(s)\bigr)\,ds = g(t) - \lambda z(t) \implies \boxed{z'(t) + \lambda z(t) = g(t)} \]
      </li>
      <li><strong>Elle sağlama (\(g \equiv 1, \lambda = 1\)):</strong> \(z(t) = 1 - e^{-t} \implies z(0)=0,\; z'(t)+z(t) = e^{-t} + (1 - e^{-t}) = 1\) ✓!</li>
    </ul>
  </div>
</div>

<div class="practice-card" id="prac-b2-7">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 7 (A 7 / A 8b Paraleli — Parametreye Göre Türev Hilesi)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>(1) A 8(b) sonucunu kullanarak \(J(t) = \int_0^\infty e^{-2x^2}\cos(4tx)\,dx\) integralini hesaplayınız. (2) \(K(\alpha) := \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\frac{\pi}{\alpha}}\) (\(\alpha > 0\)) özdeşliğinin \(\alpha\)'ya göre türevini alarak \(\int_{-\infty}^\infty x^2 e^{-x^2}\,dx\) değerini bulunuz.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>(1)'de \(\alpha = 2\) ve \(\beta = 4t\) yerleştir. (2)'de \(\partial_\alpha(e^{-\alpha x^2}) = -x^2 e^{-\alpha x^2}\) olduğunu gör!</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>(2)'de \(\alpha \ge \frac{1}{2}\) aralığında majorant \(x^2 e^{-x^2/2} \in L^1(\mathbb{R})\) ile \(K'(\alpha) = -\int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx\) yaz ve sağ tarafın \((\sqrt{\pi}\alpha^{-1/2})'\) türevine eşitle!</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: (1) \(J(t) = \frac{1}{2}\sqrt{\frac{\pi}{2}}\,e^{-2t^2}\); (2) \(\int_{-\infty}^\infty x^2 e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}\) çıkmalıdır!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>(1) \(J(t)\) Hesabı:</strong> A 8(b) formülünde \(\alpha = 2\) ve \(\beta = 4t\) koyalım:</p>
    \[ J(t) = \frac{1}{2}\sqrt{\frac{\pi}{2}}\,e^{-(4t)^2/(4\cdot 2)} = \frac{1}{2}\sqrt{\frac{\pi}{2}}\,e^{-16t^2 / 8} = \boxed{\frac{1}{2}\sqrt{\frac{\pi}{2}}\,e^{-2t^2}} \]
    <p><strong>(2) \(\int_{-\infty}^\infty x^2 e^{-x^2}\,dx\) Hesabı:</strong> \(\alpha \in [\frac{1}{2}, \infty)\) aralığında \(\partial_\alpha(e^{-\alpha x^2}) = -x^2 e^{-\alpha x^2}\) için \(\alpha\)-bağımsız majorant: \(|-x^2 e^{-\alpha x^2}| = x^2 e^{-\alpha x^2} \le x^2 e^{-x^2/2} \in L^1(\mathbb{R})\). Şimdi \(K(\alpha) = \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\pi}\,\alpha^{-1/2}\) eşitliğinin iki tarafının \(\alpha\)'ya göre türevini alalım:</p>
    \[ \begin{aligned} K'(\alpha) &= \int_{-\infty}^\infty \frac{\partial}{\partial\alpha}\bigl(e^{-\alpha x^2}\bigr)\,dx = -\int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx, \\ \frac{d}{d\alpha}\left(\sqrt{\pi}\,\alpha^{-1/2}\right) &= \sqrt{\pi}\cdot\left(-\frac{1}{2}\right)\alpha^{-\frac{1}{2}-1} = -\frac{1}{2}\sqrt{\pi}\,\alpha^{-3/2}. \end{aligned} \]
    <p>İki ifadeyi eşitleyip her iki tarafı \(-1\) ile çarpalım, sonra \(\alpha = 1\) yerleştirelim:</p>
    \[ \int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx = \frac{\sqrt{\pi}}{2}\,\alpha^{-3/2} \;\xrightarrow{\alpha = 1}\; \boxed{\int_{-\infty}^\infty x^2 e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}} \]
  </div>
</div>

<!-- TEIL B DIVIDER -->
<div class="blatt-divider"><span class="teil-badge teil-b">Teil B · KGÜ (Kleingruppenübung)</span> <strong>Aufgaben B 1 – B 3 (S. 3–4)</strong></div>

<!-- ==================== AUFGABE B 1 ==================== -->
<div class="aufgabe-card" id="auf-b1">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge purple">Aufgabe B 1</span>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Laplace-Produktregel \(\Delta(fg)\) &amp; 2D-Senkrechtfeld \(\mathbf{F}^\perp\)</div>
    </div>
    <span class="page-ref">Blatt 2 · S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>(a) Zeigen Sie \(\Delta(fg) = f\Delta g + g\Delta f + 2\nabla f \cdot \nabla g\) für zweimal differenzierbare Funktionen \(f, g : \mathbb{R}^3 \to \mathbb{R}\).</em><br />
    <em>(b) Zeigen Sie \(\operatorname{div}(\mathbf{F}^\perp) = -\operatorname{rot}(\mathbf{F})\) und \(\operatorname{rot}(\mathbf{F}^\perp) = \operatorname{div}(\mathbf{F})\), wobei \(\mathbf{F} = (F_1, F_2)^T : \mathbb{R}^2 \to \mathbb{R}^2\) differenzierbar und \(\mathbf{F}^\perp = (-F_2, F_1)^T\) ist.</em></p>
    <p><strong>Türkçe:</strong><br />
    (a) İki kez türevlenebilir \(f, g : \mathbb{R}^3 \to \mathbb{R}\) için Laplace çarpım kuralı \(\Delta(fg) = f\Delta g + g\Delta f + 2\nabla f\cdot\nabla g\)'yi kanıtlayınız.<br />
    (b) 2D'de saat yönünün tersine \(90^\circ\) döndürülmüş \(\mathbf{F}^\perp = (-F_2, F_1)^T\) alanı için \(\operatorname{div}(\mathbf{F}^\perp) = -\operatorname{rot}\mathbf{F}\) ve \(\operatorname{rot}(\mathbf{F}^\perp) = \operatorname{div}\mathbf{F}\) bağıntılarını kanıtlayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Uyarı</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\Delta(fg)\)</td><td>Laplace eines Produkts</td><td>İki skaler fonksiyonun çarpımının Laplace'ı</td><td>Ortadaki \(+2\nabla f\cdot\nabla g\) terimini asla unutma!</td></tr>
        <tr><td>\(\mathbf{F}^\perp = (-F_2, F_1)^T\)</td><td>Um \(\pi/2\) gedrehtes Feld</td><td>2D'de \(+90^\circ\) (CCW) döndürülmüş alan</td><td>\(\mathbf{F}\cdot\mathbf{F}^\perp = -F_1 F_2 + F_2 F_1 = 0\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe B 1</span>
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a) Yöntem 1: Vektör Kurallarıyla Δ(fg) = div(∇(fg))">
      <p>Önce gradientin çarpım kuralı: her \(i\) için \(\partial_i(fg) = (\partial_i f)g + f(\partial_i g) \implies \nabla(fg) = g\nabla f + f\nabla g\). Şimdi iki tarafın diverjansını alıp A 2(a)'yı (\(\operatorname{div}(\phi\mathbf{F}) = \nabla\phi\cdot\mathbf{F} + \phi\operatorname{div}\mathbf{F}\)) her iki terime uygulayalım:</p>
      \[ \begin{aligned} \Delta(fg) = \operatorname{div}\bigl(\nabla(fg)\bigr) &= \operatorname{div}(g\nabla f) + \operatorname{div}(f\nabla g) \\ &= \bigl(\nabla g\cdot\nabla f + g\,\operatorname{div}(\nabla f)\bigr) + \bigl(\nabla f\cdot\nabla g + f\,\operatorname{div}(\nabla g)\bigr) \\ &= g\Delta f + f\Delta g + \nabla g\cdot\nabla f + \nabla f\cdot\nabla g \\ &= \boxed{f\Delta g + g\Delta f + 2\nabla f \cdot \nabla g} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İç çarpım değişmeli olduğundan \(\nabla g\cdot\nabla f + \nabla f\cdot\nabla g = 2\nabla f\cdot\nabla g\) çıktı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (a) Yöntem 2: Doğrudan Bileşen Bazında Doğrulama">
      <p>Her \(i \in \{1, 2, 3\}\) için önce 1. kısmi türevi, sonra her iki terime tekrar çarpım kuralı uygulayarak 2. kısmi türevi alalım:</p>
      \[ \begin{aligned} \partial_i(fg) &= (\partial_i f)g + f(\partial_i g), \\ \partial_i^2(fg) &= \partial_i\bigl((\partial_i f)g\bigr) + \partial_i\bigl(f(\partial_i g)\bigr) \\ &= \bigl[(\partial_i^2 f)g + (\partial_i f)(\partial_i g)\bigr] + \bigl[(\partial_i f)(\partial_i g) + f(\partial_i^2 g)\bigr] \\ &= (\partial_i^2 f)g + 2(\partial_i f)(\partial_i g) + f(\partial_i^2 g). \end{aligned} \]
      <p>\(i = 1, 2, 3\) üzerinden topladığımızda (\(g\) ve \(f\) toplam indisi \(i\)'ye bağlı olmadığından dışarı çıkar):</p>
      \[ \Delta(fg) = \sum_{i=1}^3 \partial_i^2(fg) = g\sum_{i=1}^3 \partial_i^2 f + 2\sum_{i=1}^3 (\partial_i f)(\partial_i g) + f\sum_{i=1}^3 \partial_i^2 g = g\Delta f + 2\nabla f\cdot\nabla g + f\Delta g \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu yöntem doğrudan 1D \((fg)''\) kuralının 3 boyutlu versiyonu olduğunu gösterir — üstelik herhangi bir \(n\) boyutunda da geçerlidir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (b) 2D Senkrechtfeld F⊥ İçin div ve rot">
      <p>\(\mathbf{F}^\perp = (G_1, G_2)^T\) ile \(G_1 := -F_2\) ve \(G_2 := F_1\) koyup 2D tanımlarını (Def. 1.11 — diverjans tanımı: \(\operatorname{div}\mathbf{E} = \nabla\cdot\mathbf{E} = \sum_{j=1}^n \frac{\partial E_j}{\partial x_j}\) ve Def. 1.17 — 2B skaler rotasyon tanımı: \(\operatorname{rot}\mathbf{E} = \frac{\partial E_2}{\partial x_1} - \frac{\partial E_1}{\partial x_2}\)) doğrudan yazalım:</p>
      \[ \operatorname{div}(\mathbf{F}^\perp) = \frac{\partial G_1}{\partial x_1} + \frac{\partial G_2}{\partial x_2} = \frac{\partial(-F_2)}{\partial x_1} + \frac{\partial F_1}{\partial x_2} = -\left(\frac{\partial F_2}{\partial x_1} - \frac{\partial F_1}{\partial x_2}\right) = \boxed{-\operatorname{rot}(\mathbf{F})} \]
      \[ \operatorname{rot}(\mathbf{F}^\perp) = \frac{\partial G_2}{\partial x_1} - \frac{\partial G_1}{\partial x_2} = \frac{\partial F_1}{\partial x_1} - \frac{\partial(-F_2)}{\partial x_2} = \frac{\partial F_1}{\partial x_1} + \frac{\partial F_2}{\partial x_2} = \boxed{\operatorname{div}(\mathbf{F})} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 2D Gauß teoremi ile 2D Stokes (Green) teoreminin birbirine tek satırda dönüşmesini sağlayan temel köprü (Skript Lemma 1.18 — 2B 90° döndürme köprüsü: \(\mathbf{F}^\perp = (-F_2, F_1)^T\) için \(\operatorname{div}\mathbf{F} = \operatorname{rot}\mathbf{F}^\perp\) ve \(\operatorname{div}\mathbf{F}^\perp = -\operatorname{rot}\mathbf{F}\)) tam olarak budur!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (B 1a İçin \(f = g = x_1\) Testi)</div>
    <p>\(f = g = x_1\) ise \(fg = x_1^2 \implies \Delta(fg) = 2\). Formülümüz: \(x_1(0) + x_1(0) + 2(1,0,0)^T\cdot(1,0,0)^T = 0 + 0 + 2 = 2\) ✓! (Dikkat: \(2\nabla f\cdot\nabla g\) terimini unutsaydın \(0\) bulup yanılırdın — iki harmonik fonksiyonun çarpımı genelde harmonik DEĞİLDİR!)</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Çarpımların Laplace'ı &amp; 2D Döndürme</div>
    <ol>
      <li>\(\Delta(fg)\) istendiğinde tek boyuttaki \((fg)'' = f''g + 2f'g' + fg''\) kalıbını hatırla ve \(2f'g'\) yerine \(2\nabla f\cdot\nabla g\) yaz!</li>
      <li>2D'de hangi bağıntıda eksi işareti olduğunu karıştırırsan hemen \(\mathbf{F}=(x,y)^T\) (kaynak, \(\operatorname{div}=2\)) ile test et: \(\mathbf{F}^\perp=(-y,x)^T\) (CCW girdap, \(\operatorname{rot}=+2\)) \(\implies \operatorname{rot}(\mathbf{F}^\perp) = +\operatorname{div}\mathbf{F}\)!</li>
    </ol>
  </div>
</div>

<!-- ==================== AUFGABE B 2 ==================== -->
<div class="aufgabe-card" id="auf-b2">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge purple">Aufgabe B 2</span>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Rotation eines Radialfeldes \(\operatorname{rot}\bigl(f(|\mathbf{x}|)\mathbf{x}\bigr)\)</div>
    </div>
    <span class="page-ref">Blatt 2 · S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>Berechnen Sie \(\operatorname{rot}\bigl(f(|\mathbf{x}|)\mathbf{x}\bigr)\) für \(f : (0, \infty) \to \mathbb{R}\) stetig differenzierbar, \(\mathbf{x} \in \mathbb{R}^3\), \(\mathbf{x} \neq \mathbf{0}\).</em></p>
    <p><strong>Türkçe:</strong><br />
    \(f \in C^1((0,\infty))\) ve \(\mathbf{x} \in \mathbb{R}^3 \setminus \{\mathbf{0}\}\) için radyal simetrik \(f(|\mathbf{x}|)\mathbf{x}\) vektör alanının rotasyonelini hesaplayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Özelliği</th></tr>
      </thead>
      <tbody>
        <tr><td>\(f(|\mathbf{x}|)\mathbf{x}\)</td><td>Radialsymmetrisches Feld</td><td>Merkezden dışa/içe bakan, şiddeti sadece \(r=|\mathbf{x}|\)'e bağlı alan</td><td>Her zaman rotasyonsuz!</td></tr>
        <tr><td>\(\mathbf{x} \times \mathbf{x}\)</td><td>Selbst-Kreuzprodukt</td><td>Bir vektörün kendisiyle çapraz çarpımı</td><td>Her zaman \(\mathbf{0}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe B 2</span>
      <span class="step-counter">Adım 1 / 2</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — Yöntem 1: A 2(a) Ürün Kuralıyla 3 Satırlık Temiz İspat">
      <p>\(\phi(\mathbf{x}) := f(r)\) (\(r = |\mathbf{x}| > 0\)) ve \(\mathbf{F}(\mathbf{x}) := \mathbf{x}\) seçip A 2(a)'yı uygulayalım:</p>
      \[ \operatorname{rot}\bigl(f(r)\mathbf{x}\bigr) = \nabla\bigl(f(r)\bigr) \times \mathbf{x} + f(r)\,\operatorname{rot}\mathbf{x} \]
      <ul>
        <li>Zincir kuralıyla her \(j \in \{1,2,3\}\) bileşeni için \(\partial_j(f(r)) = f'(r)\,\partial_j r = f'(r)\,\frac{x_j}{r}\), yani: \(\nabla(f(r)) = f'(r)\,\nabla r = f'(r)\,\frac{\mathbf{x}}{r} = \frac{f'(r)}{r}\,\mathbf{x}\).</li>
        <li>Konum vektörünün rotasyoneli: \(\operatorname{rot}\mathbf{x} = (\partial_2 x_3 - \partial_3 x_2,\; \partial_3 x_1 - \partial_1 x_3,\; \partial_1 x_2 - \partial_2 x_1)^T = (0, 0, 0)^T = \mathbf{0}\).</li>
      </ul>
      <p>Yerine koyup \(\mathbf{x}\times\mathbf{x} = \mathbf{0}\) özelliğini kullandığımızda:</p>
      \[ \operatorname{rot}\bigl(f(|\mathbf{x}|)\mathbf{x}\bigr) = \frac{f'(r)}{r}\underbrace{(\mathbf{x}\times\mathbf{x})}_{=\mathbf{0}} + f(r)\,\mathbf{0} = \boxed{\mathbf{0}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem \(\nabla(f(r))\) hem \(\mathbf{x}\) aynı radyal çizgi üzerinde paralel oldukları için çapraz çarpımları anında sıfırlandı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — Yöntem 2: Bileşen Bazında Açık Doğrulama">
      <p>Her üç bileşende de çarpım ve zincir kuralını (\(\partial_j r = x_j / r\) ve \(j \neq k\) için \(\partial_j x_k = 0\)) açıkça yazalım:</p>
      \[ \begin{aligned} \bigl(\operatorname{rot}(f(r)\mathbf{x})\bigr)_1 &= \partial_2\bigl(f(r)x_3\bigr) - \partial_3\bigl(f(r)x_2\bigr) \\ &= \left(f'(r)\frac{x_2}{r}\,x_3 + f(r)\cdot 0\right) - \left(f'(r)\frac{x_3}{r}\,x_2 + f(r)\cdot 0\right) = \frac{f'(r)}{r}(x_2 x_3 - x_3 x_2) = 0, \\ \bigl(\operatorname{rot}(f(r)\mathbf{x})\bigr)_2 &= \partial_3\bigl(f(r)x_1\bigr) - \partial_1\bigl(f(r)x_3\bigr) \\ &= \left(f'(r)\frac{x_3}{r}\,x_1 + f(r)\cdot 0\right) - \left(f'(r)\frac{x_1}{r}\,x_3 + f(r)\cdot 0\right) = \frac{f'(r)}{r}(x_3 x_1 - x_1 x_3) = 0, \\ \bigl(\operatorname{rot}(f(r)\mathbf{x})\bigr)_3 &= \partial_1\bigl(f(r)x_2\bigr) - \partial_2\bigl(f(r)x_1\bigr) \\ &= \left(f'(r)\frac{x_1}{r}\,x_2 + f(r)\cdot 0\right) - \left(f'(r)\frac{x_2}{r}\,x_1 + f(r)\cdot 0\right) = \frac{f'(r)}{r}(x_1 x_2 - x_2 x_1) = 0. \end{aligned} \]
      <p>Dolayısıyla tüm \(\mathbf{x} \in \mathbb{R}^3\setminus\{\mathbf{0}\}\) için \(\operatorname{rot}(f(|\mathbf{x}|)\mathbf{x}) = \mathbf{0}\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) ile uyum: Her radyal simetrik alan bir Gradientenfeld (\(\varphi(\mathbf{x}) = \int r f(r)\,dr\)) olduğundan Lemma 1.22 (her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\)) gereği rotasyonelinin \(\mathbf{0}\) çıkması kesinlikle beklenir!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (Fiziksel Yorum)</div>
    <p>Radyal simetrik bir akışta (ör. küresel bir patlama veya Coulomb alanı) tüm oklar merkezden dışarı doğru uzanır; hiçbir noktada "dönme/girdap" oluşturacak teğetsel bileşen yoktur, dolayısıyla \(\operatorname{rot} = \mathbf{0}\) olması fiziksel olarak kaçınılmazdır!</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Radyal Alanların Rotasyonu</div>
    <ol>
      <li>\(\mathbf{F}(\mathbf{x}) = f(r)\mathbf{x}\) veya \(g(r)\hat{\mathbf{e}}_r\) görür görmez A 2(a) ürün kuralıyla \(\nabla(f(r))\times\mathbf{x} + f(r)\operatorname{rot}\mathbf{x} = \mathbf{0}\) yaz!</li>
      <li>Dikkat: Eğer katsayı \(r\)'ye değil de açıya/koordinata bağlıysa (ör. \(x_1 \mathbf{x}\)), \(\nabla(x_1) = \mathbf{e}_1\) vektörü \(\mathbf{x}\)'e paralel değildir ve rotasyonel artık sıfır <strong>ÇIKMAZ</strong>!</li>
    </ol>
  </div>
</div>

<!-- PRATİK 8 (B 1 & B 2) -->
<div class="practice-card" id="prac-b2-8">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 8 (B 1 &amp; B 2 Paraleli — Δ(x₁²e^{x₂}) ve Radyal vs. Radyal Olmayan Rotasyon)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>(1) B 1(a) kuralını kullanarak \(\Delta(x_1^2 e^{x_2})\) ifadesini hesaplayınız. (2) \(\mathbb{R}^3 \setminus \{\mathbf{0}\}\) üzerinde \(\mathbf{U}(\mathbf{x}) = \frac{\sin|\mathbf{x}|}{|\mathbf{x}|^2}\mathbf{x}\) ve \(\mathbf{V}(\mathbf{x}) = x_1 \mathbf{x}\) alanlarının rotasyonellerini karşılaştırınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>(1)'de \(f = x_1^2,\; g = e^{x_2}\) seç; \(\nabla f\) yalnızca 1. bileşende, \(\nabla g\) yalnızca 2. bileşende sıfırdan farklıdır!</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>(2)'de \(\mathbf{U}\) tam olarak B 2 kalıbındadır (\(f(r) = \frac{\sin r}{r^2}\)). \(\mathbf{V} = x_1\mathbf{x}\) ise radyal simetrik DEĞİLDİR; A 2(a) ile \(\nabla(x_1)\times\mathbf{x} = \mathbf{e}_1\times\mathbf{x}\) hesapla!</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: \(\Delta(x_1^2 e^{x_2}) = (x_1^2 + 2)e^{x_2}\), \(\operatorname{rot}\mathbf{U} = \mathbf{0}\), \(\operatorname{rot}\mathbf{V} = (0,\; -x_3,\; x_2)^T\) çıkmalıdır!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>(1) \(\Delta(x_1^2 e^{x_2})\):</strong> \(f = x_1^2\) ve \(g = e^{x_2}\) için tüm 1. ve 2. türevleri açıkça yazalım:</p>
    <ul>
      <li>\(\nabla f = (2x_1,\; 0,\; 0)^T\), \(\Delta f = \partial_1^2(x_1^2) + 0 + 0 = 2\).</li>
      <li>\(\nabla g = (0,\; e^{x_2},\; 0)^T\), \(\Delta g = 0 + \partial_2^2(e^{x_2}) + 0 = e^{x_2}\).</li>
      <li>İç çarpım: \(\nabla f \cdot \nabla g = (2x_1)\cdot 0 + 0\cdot e^{x_2} + 0\cdot 0 = 0\).</li>
    </ul>
    <p>B 1(a) formülü \(\Delta(fg) = f\Delta g + g\Delta f + 2\nabla f\cdot\nabla g\) gereği:</p>
    \[ \Delta(x_1^2 e^{x_2}) = x_1^2 e^{x_2} + e^{x_2}\cdot 2 + 2\cdot 0 = \boxed{(x_1^2 + 2)e^{x_2}} \]
    <p><strong>(2) Rotasyon Karşılaştırması:</strong></p>
    <ul>
      <li>\(\mathbf{U}(\mathbf{x}) = f(r)\mathbf{x}\) (\(f(r) = r^{-2}\sin r \in C^1((0,\infty))\)): B 2 gereği doğrudan \(\boxed{\operatorname{rot}\mathbf{U} = \mathbf{0}}\)!</li>
      <li>\(\mathbf{V}(\mathbf{x}) = x_1\mathbf{x}\): A 2(a) ürün kuralıyla (\(\nabla(x_1) = (1, 0, 0)^T\) ve \(\operatorname{rot}\mathbf{x} = \mathbf{0}\)):
        \[ \operatorname{rot}(x_1\mathbf{x}) = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} \times \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} + x_1\mathbf{0} = \begin{pmatrix} 0\cdot x_3 - 0\cdot x_2 \\ 0\cdot x_1 - 1\cdot x_3 \\ 1\cdot x_2 - 0\cdot x_1 \end{pmatrix} = \boxed{\begin{pmatrix} 0 \\ -x_3 \\ x_2 \end{pmatrix} \neq \mathbf{0}} \]
      </li>
    </ul>
  </div>
</div>

<!-- ==================== AUFGABE B 3 ==================== -->
<div class="aufgabe-card" id="auf-b3">
  <div class="aufgabe-head">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="badge purple">Aufgabe B 3</span>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Zeitabhängiges Magnetfeld, Maxwell-Gleichungen &amp; Eichfreiheit</div>
    </div>
    <span class="page-ref">Blatt 2 · S. 3–4</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Metin:</strong><br />
    <em>Gegeben sei das zeitabhängige Magnetfeld \(\mathbf{B}(t) = (0, 0, bt)^T\), \(b \in \mathbb{R}\).</em><br />
    <em>(a) Bestimmen Sie ein Vektorpotential \(\mathbf{A}(\mathbf{x}, t)\) mit \(\operatorname{rot}\mathbf{A} = \mathbf{B}\). (Hinweis: Aufgabe A 4)</em><br />
    <em>(b) Berechnen Sie das elektrische Feld \(\mathbf{E} = -\partial_t\mathbf{A}\).</em><br />
    <em>(c) Verifizieren Sie durch explizite Berechnung alle vier Maxwell-Gleichungen im ladungs- und stromfreien Vakuum: \(\operatorname{div}\mathbf{E} = 0\), \(\operatorname{div}\mathbf{B} = 0\), \(\operatorname{rot}\mathbf{E} = -\partial_t\mathbf{B}\), \(\operatorname{rot}\mathbf{B} = \frac{1}{c^2}\partial_t\mathbf{E}\).</em><br />
    <em>(d) Für welche \(\mathbf{f} \in C^2(\mathbb{R}^3 \times [0, \infty); \mathbb{R}^3)\) liefert \(\mathbf{A}'(\mathbf{x}, t) = \mathbf{A}(\mathbf{x}, t) + \mathbf{f}(\mathbf{x}, t)\) die gleichen Felder \(\mathbf{B}(\mathbf{x}, t), \mathbf{E}(\mathbf{x}, t)\) wie \(\mathbf{A}(\mathbf{x}, t)\)?</em></p>
    <p><strong>Türkçe:</strong><br />
    Zamanla doğrusal artan homojen manyetik alan \(\mathbf{B}(t) = (0, 0, bt)^T\) (\(b \in \mathbb{R}\)) veriliyor.<br />
    (a) A 4 ipucunu kullanarak \(\operatorname{rot}\mathbf{A} = \mathbf{B}\) sağlayan bir vektör potansiyeli \(\mathbf{A}(\mathbf{x}, t)\) bulunuz.<br />
    (b) \(\mathbf{E} = -\partial_t\mathbf{A}\) elektrik alanını hesaplayınız.<br />
    (c) Boşluktaki 4 Maxwell denkleminin tamamını açık hesapla doğrulayınız.<br />
    (d) Hangi \(\mathbf{f} \in C^2(\mathbb{R}^3 \times [0,\infty); \mathbb{R}^3)\) alanları için \(\mathbf{A}' = \mathbf{A} + \mathbf{f}\) tam olarak aynı \(\mathbf{B}\) ve \(\mathbf{E}\) alanlarını üretir?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi (Faraday İndüksiyonu!)</div>
    <p>Zamanla yukarı (\(+z\)) yönünde giderek güçlenen bir manyetik alan \(\mathbf{B}(t) = (0, 0, bt)^T\) düşün. Faraday yasasına (\(\operatorname{rot}\mathbf{E} = -\partial_t\mathbf{B}\)) göre değişen bir manyetik alan, etrafında <strong>kapalı halkalar çizen bir elektrik girdap alanı</strong> \(\mathbf{E}\) indükler! Üstelik \(\mathbf{B}(t)\) sabit hızla (\(b = \text{sabit}\)) arttığı için indüklenen \(\mathbf{E}(\mathbf{x})\) zamanla <strong>sabit</strong> kalır (\(\partial_t\mathbf{E} = \mathbf{0}\)) ve böylece 4. Maxwell denklemi de kendiliğinden sağlanır!</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 660 205" width="660" height="205" role="img" aria-label="B 3 zamanla artan manyetik alan B(t) ve Faraday yasasıyla indüklenen saat yönünde elektrik girdap alanı E diyagramı">
      <defs>
        <marker id="b3-arr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="b3-arr-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- Left: B(t) upward along z & induced CW E-field in xy-plane -->
      <text x="170" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">B(t) = (0, 0, bt)ᵀ (b &gt; 0) → İndüklenen E</text>
      <!-- xy plane ellipse -->
      <ellipse cx="170" cy="120" rx="110" ry="42" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <!-- CW electric field ring -->
      <ellipse cx="170" cy="120" rx="72" ry="26" fill="none" stroke="var(--accent-red)" stroke-width="2.4" stroke-dasharray="6,3" />
      <!-- CW arrows on ellipse -->
      <line x1="162" y1="94" x2="188" y2="94" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#b3-arr-r)" />
      <line x1="178" y1="146" x2="152" y2="146" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#b3-arr-r)" />
      <!-- Upward B arrows along z -->
      <line x1="170" y1="172" x2="170" y2="38" stroke="var(--rwth-blue)" stroke-width="3" marker-end="url(#b3-arr-b)" />
      <line x1="125" y1="145" x2="125" y2="54" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.65" marker-end="url(#b3-arr-b)" />
      <line x1="215" y1="145" x2="215" y2="54" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.65" marker-end="url(#b3-arr-b)" />
      <text x="182" y="48" font-size="12" font-weight="800" fill="var(--rwth-blue)">B(t) ↑ (+z)</text>
      <text x="248" y="102" font-size="11.5" font-weight="800" fill="var(--accent-red)">E = (b/2)(y, −x, 0)ᵀ</text>
      <text x="170" y="188" text-anchor="middle" font-size="11" fill="var(--text-muted)">b &gt; 0 iken E saat yönünde döner (rot E = −b e₃ = −∂ₜB)</text>

      <!-- Right: 4 Maxwell checks box -->
      <rect x="330" y="28" width="310" height="162" rx="12" fill="var(--surface-alt)" stroke="var(--accent-purple)" stroke-width="1.8" />
      <text x="348" y="52" font-size="12.5" font-weight="800" fill="var(--accent-purple)">4 Vakum Maxwell Denklemi (c):</text>
      <text x="348" y="78" font-size="12" font-weight="700" fill="var(--accent-green)">1) div E = 0 + 0 + 0 = 0 ✓</text>
      <text x="348" y="102" font-size="12" font-weight="700" fill="var(--accent-green)">2) div B = 0 + 0 + 0 = 0 ✓</text>
      <text x="348" y="126" font-size="12" font-weight="700" fill="var(--accent-green)">3) rot E = (0, 0, −b)ᵀ = −∂ₜB ✓</text>
      <text x="348" y="150" font-size="12" font-weight="700" fill="var(--accent-green)">4) rot B = 0 = (1/c²) ∂ₜE ✓</text>
      <text x="348" y="176" font-size="11" fill="var(--text-muted)">Ayar (d): f(x,t) = ∇φ(x) (t'den bağımsız!)</text>
    </svg>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Bağımlılık</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\mathbf{A}(\mathbf{x}, t)\)</td><td>Vektorpotential</td><td>\(\operatorname{rot}\mathbf{A} = \mathbf{B}\) sağlayan manyetik vektör potansiyeli</td><td>Konum \(\mathbf{x}\) ve zaman \(t\)</td></tr>
        <tr><td>\(\mathbf{E}(\mathbf{x}, t)\)</td><td>Elektrisches Feld</td><td>İndüklenen elektrik alanı (\(-\partial_t\mathbf{A}\))</td><td>Burada \(t\)'den bağımsız!</td></tr>
        <tr><td>\(\partial_t\)</td><td>Zeitableitung</td><td>Zaman \(t\)'ye göre kısmi türev (konum sabit)</td><td>Operatör</td></tr>
        <tr><td>\(c\)</td><td>Lichtgeschwindigkeit</td><td>Boşluktaki ışık hızı sabiti</td><td>Pozitif sabit</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Çözüm — Aufgabe B 3</span>
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 — (a) A 4 İpucuyla Vektör Potansiyeli A(x, t)">
      <p>Sabit bir \(t\) anında \(\mathbf{B}(t) = (0, 0, bt)^T\) konuma (\(\mathbf{x} = (x, y, z)^T\)) göre sabittir! Aufgabe A 4(a)'da \(a = 1\) ve \(\mathbf{m} = \mathbf{B}(t)\) seçersek:</p>
      \[ \mathbf{A}(\mathbf{x}, t) = \frac{1}{2}\bigl(\mathbf{B}(t) \times \mathbf{x}\bigr) = \frac{1}{2}\begin{pmatrix} 0 \\ 0 \\ bt \end{pmatrix} \times \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 0\cdot z - bt\cdot y \\ bt\cdot x - 0\cdot z \\ 0\cdot y - 0\cdot x \end{pmatrix} = \boxed{\frac{bt}{2}\begin{pmatrix} -y \\ x \\ 0 \end{pmatrix}} \]
      <p><strong>Açık doğrulama (\(\operatorname{rot}\mathbf{A} \stackrel{?}{=} \mathbf{B}\)):</strong></p>
      \[ \operatorname{rot}\mathbf{A} = \begin{pmatrix} \partial_y(0) - \partial_z(\frac{bt}{2}x) \\ \partial_z(-\frac{bt}{2}y) - \partial_x(0) \\ \partial_x(\frac{bt}{2}x) - \partial_y(-\frac{bt}{2}y) \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ \frac{bt}{2} - \left(-\frac{bt}{2}\right) \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ bt \end{pmatrix} = \mathbf{B}(t) \quad \checkmark \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{rot}\) operatörü yalnızca \((x, y, z)\) uzay türevlerini aldığı için \(t\) parametresi sabit sayı gibi davranır ve A 4(a) formülü birebir geçerlidir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 — (b) Elektrik Alanı E = −∂_t A">
      <p>\(\mathbf{A}(\mathbf{x}, t) = \left(-\frac{b}{2}yt,\;\; \frac{b}{2}xt,\;\; 0\right)^T\)'nin zamana göre kısmi türevini alıp \(-1\) ile çarpalım:</p>
      \[ \partial_t\mathbf{A}(\mathbf{x}, t) = \frac{b}{2}\begin{pmatrix} -y \\ x \\ 0 \end{pmatrix} \implies \boxed{\mathbf{E}(\mathbf{x}, t) = -\partial_t\mathbf{A}(\mathbf{x}, t) = \frac{b}{2}\begin{pmatrix} y \\ -x \\ 0 \end{pmatrix}} \]
      <p>Dikkat et: \(\mathbf{E}(\mathbf{x}, t)\) artık zamandan <strong>tamamen bağımsız</strong> bir girdap alanıdır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önündeki eksi işareti \((-y, x, 0)^T\)'yi \((y, -x, 0)^T\)'ye çevirdi; yani \(b > 0\) için elektrik alanı saat yönünde dönerek Lenz kuralına uygun tepki oluşturur!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 — (c) Tüm 4 Vakum Maxwell Denkleminin Açık Doğrulaması">
      <ol>
        <li><strong>1. Maxwell (Gauss Elektrik):</strong> \(\operatorname{div}\mathbf{E} = \frac{\partial}{\partial x}\left(\frac{b}{2}y\right) + \frac{\partial}{\partial y}\left(-\frac{b}{2}x\right) + \frac{\partial}{\partial z}(0) = 0 + 0 + 0 = \mathbf{0}\). ✓</li>
        <li><strong>2. Maxwell (Gauss Manyetik):</strong> \(\operatorname{div}\mathbf{B} = \frac{\partial}{\partial x}(0) + \frac{\partial}{\partial y}(0) + \frac{\partial}{\partial z}(bt) = 0 + 0 + 0 = \mathbf{0}\). ✓</li>
        <li><strong>3. Maxwell (Faraday İndüksiyonu):</strong>
          \[ \operatorname{rot}\mathbf{E} = \begin{pmatrix} \partial_y(0) - \partial_z(-\frac{b}{2}x) \\ \partial_z(\frac{b}{2}y) - \partial_x(0) \\ \partial_x(-\frac{b}{2}x) - \partial_y(\frac{b}{2}y) \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ -\frac{b}{2} - \frac{b}{2} \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ -b \end{pmatrix} \]
          Diğer taraf: \(-\partial_t\mathbf{B}(t) = -\partial_t(0, 0, bt)^T = (0, 0, -b)^T\). İki taraf birebir eşit: \(\operatorname{rot}\mathbf{E} = -\partial_t\mathbf{B}\)! ✓</li>
        <li><strong>4. Maxwell (Ampère-Maxwell):</strong> \(\mathbf{B}(t)\) uzay koordinatlarına \((x, y, z)\) bağlı olmadığından \(\operatorname{rot}\mathbf{B} = \mathbf{0}\). Öte yandan \(\mathbf{E}(\mathbf{x})\) zamana bağlı olmadığından \(\frac{1}{c^2}\partial_t\mathbf{E} = \frac{1}{c^2}\mathbf{0} = \mathbf{0}\). Dolayısıyla \(\operatorname{rot}\mathbf{B} = \frac{1}{c^2}\partial_t\mathbf{E}\)! ✓</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sorunun istediği gibi hiçbir denklemi "sağlanır" diye geçiştirmeden dört denklemin her iki tarafını ayrı ayrı açık hesapla eşitledik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 — (d) Ayar Dönüşümü Koşulu (A' = A + f)">
      <p>\(\mathbf{A}' = \mathbf{A} + \mathbf{f}\) (\(\mathbf{f} \in C^2(\mathbb{R}^3 \times [0,\infty); \mathbb{R}^3)\)) potansiyelinin hem aynı \(\mathbf{B}\)'yi hem aynı \(\mathbf{E}\)'yi vermesi için <strong>iki koşul birden</strong> sağlanmalıdır:</p>
      <ol>
        <li><strong>Aynı \(\mathbf{B}\) koşulu:</strong> \(\operatorname{rot}\mathbf{A}' = \operatorname{rot}\mathbf{A} + \operatorname{rot}\mathbf{f} \stackrel{!}{=} \mathbf{B} = \operatorname{rot}\mathbf{A} \iff \operatorname{rot}\mathbf{f}(\mathbf{x}, t) = \mathbf{0}\) tüm \((\mathbf{x}, t)\) için.</li>
        <li><strong>Aynı \(\mathbf{E}\) koşulu:</strong> \(-\partial_t\mathbf{A}' = -\partial_t\mathbf{A} - \partial_t\mathbf{f} \stackrel{!}{=} \mathbf{E} = -\partial_t\mathbf{A} \iff \partial_t\mathbf{f}(\mathbf{x}, t) = \mathbf{0}\) tüm \((\mathbf{x}, t)\) için.</li>
      </ol>
      <p>İkinci koşul (\(\partial_t\mathbf{f} \equiv \mathbf{0}\) bağlantılı \([0, \infty)\) aralığında) \(\mathbf{f}\)'nin <strong>zamandan bağımsız</strong> olduğu anlamına gelir: \(\mathbf{f}(\mathbf{x}, t) = \mathbf{f}(\mathbf{x}) \in C^2(\mathbb{R}^3; \mathbb{R}^3)\). Şimdi 1. koşul \(\operatorname{rot}\mathbf{f}(\mathbf{x}) = \mathbf{0}\)'dır. Tanım kümesi \(\mathbb{R}^3\) <strong>basit bağlantılı / yıldız bölge</strong> (<span class="de-term" data-tr="Basit bağlantılı: her kapalı döngü noktaya büzülebilir; Poincaré Lemması gereği rot f = 0 ⇔ f = ∇ϕ.">einfach zusammenhängend / Sterngebiet</span>) olduğundan, Poincaré Lemması (Satz 2.15 — Poincaré Lemması (yıldız bölgede): \(\mathbf{F} = \nabla\varphi \iff \operatorname{rot}\mathbf{F} = \mathbf{0}\) ve \(\mathbf{F} = \operatorname{rot}\mathbf{A} \iff \operatorname{div}\mathbf{F} = 0\)) gereği:</p>
      \[ \boxed{\mathbf{f}(\mathbf{x}, t) = \nabla\phi(\mathbf{x}) \qquad \text{zamandan bağımsız bir } \phi \in C^3(\mathbb{R}^3; \mathbb{R}) \text{ için!}} \]
      <p>(Not: \(\mathbf{f} \in C^2\) istendiği için \(\nabla\phi = \mathbf{f}\) eşitliğindeki \(\phi\)'nin 1. kısmi türevleri \(C^2\), dolayısıyla \(\phi \in C^3(\mathbb{R}^3; \mathbb{R})\) olmalıdır! Tersine, zamandan bağımsız her \(\phi \in C^3\) için \(\mathbf{f} = \nabla\phi \in C^2\) hem \(\operatorname{rot}(\nabla\phi) = \mathbf{0}\) hem \(\partial_t(\nabla\phi) = \mathbf{0}\) koşullarını sağlar.)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pek çok öğrenci sadece \(\operatorname{rot}\mathbf{f} = \mathbf{0} \implies \mathbf{f} = \nabla\phi(\mathbf{x}, t)\) yazıp 2. koşulu (\(\partial_t\mathbf{f} = \mathbf{0}\)) unutur! Oysa \(\phi\)'nin zamana bağlı olması \(\mathbf{E} = -\partial_t\mathbf{A}\)'yı bozardı!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✓ Plausibilitätsprüfung (Birim &amp; Coulomb-Eichung Kontrolü)</div>
    <p>Ayrıca bulduğumuz \(\mathbf{A} = \frac{bt}{2}(-y, x, 0)^T\) alanı kendiliğinden \(\operatorname{div}\mathbf{A} = 0 + 0 + 0 = 0\) yani <strong>Coulomb ayarındadır</strong>! Ve \(b = 0\) (manyetik alan sıfır) konduğunda \(\mathbf{B} = \mathbf{0},\; \mathbf{A} = \mathbf{0},\; \mathbf{E} = \mathbf{0}\) olup tüm denklemler triviyal sağlanır ✓.</p>
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Sınav Tarifi (Rezept) — Elektromanyetik Potansiyel &amp; Ayar Soruları</div>
    <ol>
      <li>Homojen (yalnızca \(t\)'ye bağlı) \(\mathbf{B}(t)\) için anında \(\mathbf{A}(\mathbf{x}, t) = \frac{1}{2}(\mathbf{B}(t)\times\mathbf{x})\) yaz ve \(\operatorname{rot}\mathbf{A} = \mathbf{B}\) doğrula.</li>
      <li>\(\mathbf{E} = -\partial_t\mathbf{A}\) alırken önündeki <strong>eksi işaretini</strong> sakın unutma!</li>
      <li>Ayar sorusunda (\(\mathbf{A}' = \mathbf{A} + \mathbf{f}\)) <strong>hem \(\mathbf{B}\)'yi hem \(\mathbf{E}\)'yi koruma</strong> şartlarını yaz: \(\operatorname{rot}\mathbf{f} = \mathbf{0}\) VE \(\partial_t\mathbf{f} = \mathbf{0} \implies \mathbf{f}(\mathbf{x},t) = \nabla\phi(\mathbf{x})\) (\(\phi\) zamandan bağımsız, \(\mathbb{R}^3\) basit bağlantılı!).</li>
    </ol>
  </div>
</div>

<!-- PRATİK 9 (B 3) -->
<div class="practice-card" id="prac-b2-9">
  <div class="practice-head">
    <div class="practice-title">1'e 1 Özgün Alıştırma 9 (B 3 Paraleli — x-Ekseninde Manyetik Alan &amp; Ayar Testi)</div>
    <span class="badge purple">Paralel Pratik</span>
  </div>
  <p>Bu kez manyetik alan \(x\)-ekseni boyunca olsun: \(\mathbf{B}(t) = (bt,\; 0,\; 0)^T\) (\(b \in \mathbb{R}\)). (1) \(\mathbf{A}(\mathbf{x}, t) = \frac{1}{2}(\mathbf{B}(t)\times\mathbf{x})\) ve \(\mathbf{E} = -\partial_t\mathbf{A}\) alanlarını bulup Faraday yasasını (\(\operatorname{rot}\mathbf{E} = -\partial_t\mathbf{B}\)) doğrulayınız. (2) \(\mathbf{f}_1(\mathbf{x}, t) = (2x, 2y, 2z)^T\) ve \(\mathbf{f}_2(\mathbf{x}, t) = (t, 0, 0)^T\) alanlarından hangisi geçerli bir ayar eklemesidir?</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><p>\((bt, 0, 0)^T \times (x, y, z)^T = (0,\; -btz,\; bty)^T\) çapraz çarpımının işaretlerine dikkat et!</p></div>
  <div class="hint-panel" data-hint-panel="2"><p>Geçerli ayar eklemesi için hem \(\operatorname{rot}\mathbf{f} = \mathbf{0}\) hem \(\partial_t\mathbf{f} = \mathbf{0}\) gerekir.</p></div>
  <div class="hint-panel" data-hint-panel="3"><p>Ara kontrol: \(\mathbf{A} = \frac{bt}{2}(0, -z, y)^T\), \(\mathbf{E} = \frac{b}{2}(0, z, -y)^T\); \(\mathbf{f}_1\) geçerli (\(\nabla(x^2+y^2+z^2)\)), \(\mathbf{f}_2\) geçersiz (\(\partial_t\mathbf{f}_2 \neq \mathbf{0}\))!</p></div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>(1) \(\mathbf{A}\), \(\mathbf{E}\) ve Faraday Kontrolü:</strong> Çapraz çarpımı bileşen bileşen açalım:</p>
    \[ \mathbf{A}(\mathbf{x}, t) = \frac{1}{2}\begin{pmatrix} bt \\ 0 \\ 0 \end{pmatrix} \times \begin{pmatrix} x \\ y \\ z \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 0\cdot z - 0\cdot y \\ 0\cdot x - bt\cdot z \\ bt\cdot y - 0\cdot x \end{pmatrix} = \frac{bt}{2}\begin{pmatrix} 0 \\ -z \\ y \end{pmatrix} \]
    \[ \mathbf{E}(\mathbf{x}, t) = -\partial_t\mathbf{A}(\mathbf{x}, t) = -\frac{b}{2}\begin{pmatrix} 0 \\ -z \\ y \end{pmatrix} = \frac{b}{2}\begin{pmatrix} 0 \\ z \\ -y \end{pmatrix} \]
    <p>Doğrulama (\(\operatorname{rot}\mathbf{A}\) ve \(\operatorname{rot}\mathbf{E}\) bileşen bileşen):</p>
    \[ \operatorname{rot}\mathbf{A} = \begin{pmatrix} \partial_y(\frac{bt}{2}y) - \partial_z(-\frac{bt}{2}z) \\ \partial_z(0) - \partial_x(\frac{bt}{2}y) \\ \partial_x(-\frac{bt}{2}z) - \partial_y(0) \end{pmatrix} = \begin{pmatrix} \frac{bt}{2} - (-\frac{bt}{2}) \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} bt \\ 0 \\ 0 \end{pmatrix} = \mathbf{B}(t) \;\checkmark \]
    \[ \operatorname{rot}\mathbf{E} = \begin{pmatrix} \partial_y(-\frac{b}{2}y) - \partial_z(\frac{b}{2}z) \\ \partial_z(0) - \partial_x(-\frac{b}{2}y) \\ \partial_x(\frac{b}{2}z) - \partial_y(0) \end{pmatrix} = \begin{pmatrix} -\frac{b}{2} - \frac{b}{2} \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} -b \\ 0 \\ 0 \end{pmatrix} = -\partial_t\mathbf{B}(t) \;\checkmark \]
    <p><strong>(2) Ayar Testi:</strong></p>
    <ul>
      <li>\(\mathbf{f}_1 = (2x, 2y, 2z)^T = \nabla(x^2 + y^2 + z^2)\): \(\operatorname{rot}\mathbf{f}_1 = \mathbf{0}\) ve \(\partial_t\mathbf{f}_1 = \mathbf{0}\) \(\implies\) <strong>GEÇERLİ!</strong> ✓</li>
      <li>\(\mathbf{f}_2 = (t, 0, 0)^T\): \(\operatorname{rot}\mathbf{f}_2 = \mathbf{0}\) olsa da \(\partial_t\mathbf{f}_2 = (1, 0, 0)^T \neq \mathbf{0}\) olduğu için \(\mathbf{E}\)'yi değiştirir \(\implies\) <strong>GEÇERSİZ!</strong> ✗</li>
    </ul>
  </div>
</div>

<!-- BLATT 2 MINI QUIZ -->
<div class="card" id="mq-b2">
  <div class="card-header">
    <div class="card-title">✓ Anlama Kontrolü — Übungsblatt 2 Mini Quiz</div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="3">
    <div class="mq-q"><strong>Soru 1 (A 7 &amp; A 8b):</strong> A 8(b) formülü \(I(\beta) = \int_0^\infty e^{-\alpha x^2}\cos(\beta x)\,dx = \frac{1}{2}\sqrt{\frac{\pi}{\alpha}}\,e^{-\beta^2/(4\alpha)}\) kullanıldığında, \(\int_0^\infty e^{-4x^2}\cos(4x)\,dx\) integralinin tam değeri nedir?</div>
    <div class="mq-opts">
      <button type="button" class="mq-opt" data-idx="0" data-correct="false">A) \(\sqrt{\pi}\,e^{-1}\)</button>
      <button type="button" class="mq-opt" data-idx="1" data-correct="false">B) \(\frac{\sqrt{\pi}}{2}\,e^{-4}\)</button>
      <button type="button" class="mq-opt" data-idx="2" data-correct="false">C) \(\frac{\sqrt{\pi}}{4}\,e^{-2}\)</button>
      <button type="button" class="mq-opt" data-idx="3" data-correct="true">D) \(\frac{\sqrt{\pi}}{4}\,e^{-1}\)</button>
    </div>
    <div class="mq-fb" data-fb-correct="✓ Mükemmel! α = 4 ve β = 4 yerleştir: ön katsayı ½√(π/4) = √π/4, üs −β²/(4α) = −16/(4·4) = −1 → (√π/4)e⁻¹!" data-fb-wrong="✗ Sayıları dikkatli yerleştir: α = 4, β = 4 için ½√(π/4) = ½·(√π/2) = √π/4 ve üs −4²/(4·4) = −16/16 = −1 olur!"></div>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q"><strong>Soru 2 (B 3d):</strong> \(\mathbf{B} = \operatorname{rot}\mathbf{A}\) ve \(\mathbf{E} = -\partial_t\mathbf{A}\) ilişkilerinde \(\mathbf{A}' = \mathbf{A} + \mathbf{f}\) dönüşümünün hem \(\mathbf{B}\)'yi hem \(\mathbf{E}\)'yi aynen koruması için \(\mathbf{f} \in C^2(\mathbb{R}^3\times[0,\infty);\mathbb{R}^3)\) hangi biçimde olmalıdır?</div>
    <div class="mq-opts">
      <button type="button" class="mq-opt" data-idx="0" data-correct="false">A) \(\mathbf{f}(\mathbf{x}, t) = \nabla\phi(\mathbf{x}, t)\) (zamana bağlı herhangi bir \(\phi\) olabilir)</button>
      <button type="button" class="mq-opt" data-idx="1" data-correct="true">B) \(\mathbf{f}(\mathbf{x}, t) = \nabla\phi(\mathbf{x})\) (zamandan bağımsız bir \(\phi \in C^3(\mathbb{R}^3)\) için)</button>
      <button type="button" class="mq-opt" data-idx="2" data-correct="false">C) \(\mathbf{f}(\mathbf{x}, t) = \operatorname{rot}\mathbf{g}(\mathbf{x})\) (herhangi bir vektör alanı \(\mathbf{g}\) için)</button>
      <button type="button" class="mq-opt" data-idx="3" data-correct="false">D) Yalnızca \(\mathbf{f} \equiv \mathbf{0}\) mümkündür</button>
    </div>
    <div class="mq-fb" data-fb-correct="✓ Tam isabet! rot f = 0 (B değişmesin) VE ∂ₜf = 0 (E = −∂ₜA değişmesin) → f zamandan bağımsızdır ve ℝ³ basit bağlantılı olduğundan f(x) = ∇ϕ(x) (ϕ ∈ C³) olur!" data-fb-wrong="✗ İki koşul birden gerekli: sadece rot f = 0 yetmez, çünkü zamana bağlı bir ∇ϕ(x,t) elektrik alanı E = −∂ₜA'yı değiştirir! ∂ₜf = 0 şartıyla ϕ zamandan bağımsız olmalıdır."></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-huk-b2" type="button">☐ Blatt 2 Tamamlandı İşaretle</button>
  </div>
</div>
`;
