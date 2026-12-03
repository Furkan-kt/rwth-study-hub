window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   HÖMA 3 — KAPITEL 4: INTEGRALSÄTZE IN DER EBENE (STOKES, GREEN, GAUSS, 2. HS)
   Skript S. 31–34 (Def 4.1, Bsp 4.2, Satz 4.3, Bem 4.4, Def 4.5, Bem 4.6,
                    Satz 4.7, Bsp 4.8, Def 4.9, Satz 4.10)
   ============================================================================ */
window.SECTIONS['sec-hm3-k4-stokes'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 4.1 – 4.2 • Skript S. 31–34</span>
    <span class="hero-tag">2D Stokes (Green) &amp; 2D Gauß</span>
    <span class="hero-tag">Planimeter &amp; 2. Hauptsatz</span>
    <span class="hero-tag">Canlı Lab: 2D Stokes &amp; Gauß</span>
  </div>
  <h1>Kap. 4 — Düzlemde İntegral Teoremleri: Stokes, Green, Gauß &amp; 2. Temel Teorem</h1>
  <p>İç bölgedeki mikroskobik girdapların veya kaynakların toplamını yalnızca dış sınır eğrisine indiren 2D Stokes (Green) ve 2D Gauß teoremleri, Planimeter alan formülü, delikli bölgelerde yönlendirme kuralı ve basit bağlantılı bölgelerde 2. Temel Teorem — tek adım atlanmadan!</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Temel Semboller</div>
    </div>
    <span class="badge cyan">Skript S. 31–34</span>
  </div>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>CCW</strong> — <em>Counter-Clockwise / Gegenuhrzeigersinn</em> (Saat yönünün tersi — pozitif dış sınır yönü)</div>
    <div class="abbr-chip"><strong>CW</strong> — <em>Clockwise / Uhrzeigersinn</em> (Saat yönü — halka iç delik sınırının pozitif yönü)</div>
    <div class="abbr-chip"><strong>\(\partial D\)</strong> — <em>Rand von \(D\)</em> (\(D\) bölgesinin sınırı)</div>
    <div class="abbr-chip"><strong>\(\operatorname{rot}\mathbf{F}\)</strong> — <em>2D Rotation</em> (\(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\))</div>
    <div class="abbr-chip"><strong>\(\operatorname{div}\mathbf{F}\)</strong> — <em>2D Divergenz</em> (\(\frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y}\))</div>
    <div class="abbr-chip"><strong>\(\mathbf{\tau},\; \mathbf{\nu}\)</strong> — <em>Einheitstangente / Äußere Einheitsnormale</em> (Birim teğet / Dışa bakan birim normal vektör)</div>
  </div>
</div>

<!-- 1. DEF 4.1 & BSP 4.2: ORIENTIERUNG -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Pozitif Yönlendirilmiş Sınır \(\partial D\) (Def 4.1 &amp; Bsp 4.2)</div>
    </div>
    <span class="slide-badge">Skript S. 31 • Altın Kural</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi — "Sol El Kuralı"</div>
    <p>Bir bölgenin sınır çitleri boyunca yürüdüğünü hayal et. Eğer yürürken <strong>bölgenin içi (çimenlik alan) her zaman SOL elinin tarafında</strong> kalıyorsa, o sınır <strong>pozitif yönlendirilmiştir</strong>! Deliksiz bir bahçenin (dairenin) çevresinde bu saat yönünün tersi (CCW) demektir. Ama bahçenin ortasında bir süs havuzu (delik) varsa, havuzun kenarında yürürken çimenliği sol elinde tutmak için havuzun etrafında <strong>saat yönünde (CW)</strong> dönmelisin!</p>
  </div>

  <div class="formula-card">
    <h4>Definition 4.1 — Positiv orientierter Rand (Skript S. 31)</h4>
    <p>\(D \subset \mathbb{R}^2\) bir <span class="de-term" data-tr="Sınırlı, kapalı, içi bağlantılı ve sınırı sonlu sayıda kapalı düzgün eğriden oluşan 2D bölge.">regulärer Bereich</span> olsun. Sınır \(\partial D\) üzerindeki tüm sınır eğrileri, ilerleme yönü boyunca <strong>\(D\)'nin içi daima sol tarafta kalacak</strong> biçimde yönlendirilmişse, \(\partial D\)'ye <span class="de-term" data-tr="Pozitif yönlendirilmiş sınır — yürürken bölgenin iç kısmının her zaman sol tarafta kaldığı yönlendirme.">positiv orientiert</span> denir.</p>
    <ul>
      <li><strong>Beispiel 4.2 (Kreisscheibe — Daire):</strong> Tek sınır çemberi <strong>saat yönünün tersine (CCW — Gegenuhrzeigersinn)</strong> taranır.</li>
      <li><strong>Beispiel 4.2 (Ringgebiet — Halka Bölgesi):</strong> Dış çember <strong>saat yönünün tersine (CCW)</strong>, iç delik çemberi ise <strong>saat yönünde (CW — Uhrzeigersinn)</strong> taranır!</li>
    </ul>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 220" width="700" height="220" role="img" aria-label="Beispiel 4.2: Dairede CCW ve halka bölgesinde dış CCW, iç CW pozitif sınır yönlendirmesi">
      <defs>
        <marker id="arrPosB" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="arrPosR" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- Left: Kreisscheibe -->
      <text x="165" y="22" text-anchor="middle" fill="var(--rwth-blue)" font-size="13" font-weight="800">Kreisscheibe (Daire)</text>
      <circle cx="165" cy="118" r="72" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- CCW arrows on circle -->
      <path d="M 237 118 A 72 72 0 0 0 218 68" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#arrPosB)" />
      <path d="M 93 118 A 72 72 0 0 0 112 168" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#arrPosB)" />
      <text x="165" y="114" text-anchor="middle" fill="var(--rwth-blue)" font-size="14" font-weight="800">İç (D)</text>
      <text x="165" y="132" text-anchor="middle" fill="var(--text-muted)" font-size="11">her zaman solda</text>
      <text x="165" y="208" text-anchor="middle" fill="var(--rwth-blue)" font-size="11.5" font-weight="700">Dış sınır: CCW (Saat yönü tersi)</text>

      <!-- Divider -->
      <line x1="340" y1="14" x2="340" y2="210" stroke="var(--border)" stroke-dasharray="5,5" />

      <!-- Right: Ringgebiet -->
      <text x="520" y="22" text-anchor="middle" fill="var(--accent-cyan)" font-size="13" font-weight="800">Ringgebiet (Halka Bölgesi)</text>
      <!-- Outer filled, inner cut -->
      <circle cx="520" cy="118" r="74" fill="var(--accent-cyan-bg)" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <circle cx="520" cy="118" r="34" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.6" />
      <!-- Outer CCW arrows -->
      <path d="M 594 118 A 74 74 0 0 0 574 66" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#arrPosB)" />
      <path d="M 446 118 A 74 74 0 0 0 466 170" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#arrPosB)" />
      <!-- Inner CW arrows -->
      <path d="M 520 84 A 34 34 0 0 1 553 112" fill="none" stroke="var(--accent-red)" stroke-width="2.8" marker-end="url(#arrPosR)" />
      <path d="M 520 152 A 34 34 0 0 1 487 124" fill="none" stroke="var(--accent-red)" stroke-width="2.8" marker-end="url(#arrPosR)" />

      <text x="520" y="122" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">Delik</text>
      <text x="572" y="122" text-anchor="middle" fill="var(--accent-cyan)" font-size="12.5" font-weight="800">D</text>
      <text x="520" y="208" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Dış: CCW (mavi) • İç delik: CW (kırmızı!)</text>
    </svg>
    <div class="diagram-caption">Beispiel 4.2: Her iki şekilde de ok yönünde yürürken taralı \(D\) bölgesi daima <strong>sol</strong> tarafta kalır.</div>
  </div>
</div>

<!-- 2. SATZ 4.3 (STOKES 2D), BEM 4.4 (GREEN) & FULL PROOF -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Düzlemde Stokes Teoremi &amp; Green Formülü (Satz 4.3 &amp; Bem 4.4)</div>
    </div>
    <span class="slide-badge">Skript S. 31–32 • Tam İspat</span>
  </div>

  <div class="formula-card">
    <h4>Satz 4.3 (Stokesscher Integralsatz in der Ebene) &amp; Bemerkung 4.4 (Greensche Formel)</h4>
    <p>\(D \subset \mathbb{R}^2\) pozitif yönlendirilmiş \(\partial D\) sınırına sahip bir düzenli bölge ve \(\mathbf{F} = (P, Q)^T : U \to \mathbb{R}^2\), \(D\)'yi içeren bir \(U \supset D\) komşuluğunda sürekli türevlenebilir (\(C^1\)) olsun. O hâlde:</p>
    \[ \int_D \operatorname{rot}\mathbf{F}(\mathbf{x})\,d\mathbf{x} = \int_{\partial D} \mathbf{F} \cdot d\mathbf{x} \qquad \text{(Satz 4.3 — Stokes 2D)} \]
    <p>Bileşenler \(F_1 = P\), \(F_2 = Q\) ve \(\mathbf{x} = (x, y)\) ile yazıldığında buna <span class="de-term" data-tr="Green formülü — 2D Stokes teoreminin P(x,y) ve Q(x,y) bileşenleriyle açık yazılışı.">Greensche Formel</span> (Bemerkung 4.4 — Green formülü: \(\oint_{\partial D}(P\,dx + Q\,dy) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy\)) denir:</p>
    \[ \int_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dx\,dy = \int_{\partial D} \bigl(P\,dx + Q\,dy\bigr). \]
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Tip</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\mathbf{F} = (P, Q)^T\)</td><td>Ebenes Vektorfeld</td><td>\(C^1\) düzlemsel vektör alanı</td><td>\(U \to \mathbb{R}^2\)</td></tr>
        <tr><td>\(\operatorname{rot}\mathbf{F}\)</td><td>2D Rotation</td><td>Skaler 2D rotasyon: \(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\)</td><td>Skaler alan (\(U \to \mathbb{R}\))</td></tr>
        <tr><td>\(\int_{\partial D} \mathbf{F}\cdot d\mathbf{x}\)</td><td>Kurvenintegral über \(\partial D\)</td><td>Pozitif yönlü sınır boyunca iş / dolaşım integrali</td><td>Gerçel sayı (\(\mathbb{R}\))</td></tr>
        <tr><td>\(\Gamma_1, \dots, \Gamma_4\)</td><td>Randkurven des Normalbereichs</td><td>Normal bölgenin 4 kenar eğrisi</td><td>Düzenli eğriler</td></tr>
      </tbody>
    </table>
  </div>

  <h3>Skript S. 31'deki "(warum?)"Sorusu: Neden Tek Bir Regulärer Normalbereich Yeterlidir?</h3>
  <p>Bemerkung 3.20 (her düzenli bölge sonlu sayıda düzenli normal bölgenin birleşimine parçalanır (\(D = D_1 \cup \dots \cup D_N\))) gereği her düzenli bölge \(D\), en fazla kenarları boyunca temas eden sonlu sayıda düzenli normal bölgenin \(D = D_1 \cup \dots \cup D_N\) birleşimidir. Her \(D_j\)'ye pozitif yönlendirme (sol el kuralı) verildiğinde, iki komşu parça \(D_j\) ve \(D_k\)'nin paylaştığı <strong>ortak iç kesit eğrisi</strong> bir parçada yukarı doğru taranırken komşusunda tam tersine aşağı doğru taranır! İki zıt yönlü çizgi integrali birbirini sıfırladığı (\(\int_{\gamma} + \int_{\gamma^{-1}} = 0\)) için tüm iç kesitler yok olur ve geriye yalnızca dış sınır \(\partial D\) kalır!</p>

  <div class="diagram-box">
    <svg viewBox="0 0 720 220" width="720" height="220" role="img" aria-label="Solda regulärer Normalbereich'in 4 pozitif yönlü kenarı Γ1..Γ4; sağda iki bitişik bölgede iç kesit oklarının birbirini yok etmesi">
      <defs>
        <marker id="arrStB" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="arrStG" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--accent-green)" />
        </marker>
        <marker id="arrStR" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- LEFT: Normalbereich Gamma1..Gamma4 CCW -->
      <text x="175" y="20" text-anchor="middle" fill="var(--rwth-blue)" font-size="12.5" font-weight="800">Regulärer Normalbereich (Pozitif / CCW Sınır)</text>
      <path d="M 95 168 L 255 168 C 282 126, 240 94, 265 56 L 105 56 C 80 94, 120 126, 95 168 Z" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <!-- Bottom arrow right (Gamma1) -->
      <line x1="140" y1="168" x2="210" y2="168" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#arrStB)" />
      <!-- Right arrow up (Gamma2) -->
      <line x1="262" y1="138" x2="256" y2="96" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#arrStB)" />
      <!-- Top arrow left (Gamma3) -->
      <line x1="215" y1="56" x2="145" y2="56" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#arrStB)" />
      <!-- Left arrow down (Gamma4) -->
      <line x1="100" y1="92" x2="104" y2="134" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#arrStB)" />

      <text x="175" y="186" text-anchor="middle" fill="var(--rwth-blue)" font-size="11.5" font-weight="800">Γ₁: (x, c), soldan sağa</text>
      <text x="278" y="116" fill="var(--rwth-blue)" font-size="11.5" font-weight="800">Γ₂: (β(y), y) ↑</text>
      <text x="175" y="45" text-anchor="middle" fill="var(--rwth-blue)" font-size="11.5" font-weight="800">Γ₃: (x, d), sağdan sola</text>
      <text x="86" y="116" text-anchor="end" fill="var(--rwth-blue)" font-size="11.5" font-weight="800">↓ Γ₄: (α(y), y)</text>
      <text x="180" y="118" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="800">D</text>

      <!-- Divider -->
      <line x1="372" y1="14" x2="372" y2="210" stroke="var(--border)" stroke-dasharray="5,5" />

      <!-- RIGHT: Glued regions cancellation -->
      <text x="546" y="20" text-anchor="middle" fill="var(--accent-cyan)" font-size="12.5" font-weight="800">İç Kesitler Neden Birbirini Sıfırlar?</text>
      <!-- D1 left half -->
      <path d="M 420 165 L 542 165 L 542 58 L 435 58 C 405 92, 438 128, 420 165 Z" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <!-- D2 right half -->
      <path d="M 550 165 L 664 165 C 686 128, 650 92, 668 58 L 550 58 Z" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <!-- Opposite arrows on shared cut -->
      <line x1="542" y1="144" x2="542" y2="80" stroke="var(--accent-green)" stroke-width="2.8" marker-end="url(#arrStG)" />
      <line x1="550" y1="80" x2="550" y2="144" stroke="var(--accent-red)" stroke-width="2.8" marker-end="url(#arrStR)" />
      <text x="480" y="118" text-anchor="middle" fill="var(--rwth-blue)" font-size="14" font-weight="800">D₁</text>
      <text x="610" y="118" text-anchor="middle" fill="var(--accent-cyan)" font-size="14" font-weight="800">D₂</text>
      <text x="546" y="192" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">Ortak kesitte ↑ ve ↓ tam zıt yönlü → toplam = 0!</text>
    </svg>
    <div class="diagram-caption">Solda: Pozitif (CCW) yönlendirilmiş 4 kenar \(\Gamma_1 \dots \Gamma_4\). Sağda: Bitişik iki Normalbereich birleştirilince ortak iç kenardaki çizgi integralleri birbirini götürür.</div>
  </div>

  <h4>Satz 4.3 Tam İspatı — Regulärer Normalbereich Üzerinde (Skript S. 31–32)</h4>
  <p>Önce Tip I bir düzenli normal bölge \(D = \{(x, y) \in \mathbb{R}^2 : \alpha(y) \le x \le \beta(y),\; c \le y \le d\}\) alalım (\(\alpha, \beta \in C^1([c, d])\)).</p>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: ∂Q/∂x İntegrali — Analizin Temel Teoremi (HDI)">
      <p>Satz 3.18 (Normalbereich üzerinde integral, alan \(|D| = \int_D 1\,dx\,dy\) ve tahmin \(\left|\int_D f\right| \le \sup_D |f|\cdot |D|\)) ile bölge integralini iterasyonlu yazıp içteki \(x\)-integralini (\(y\) sabitken) HDI ile doğrudan çözelim:</p>
      \[ \begin{aligned} \int_D \frac{\partial Q}{\partial x}(x, y)\,dx\,dy &= \int_c^d \left(\int_{\alpha(y)}^{\beta(y)} \frac{\partial Q}{\partial x}(x, y)\,dx\right)dy \\ &= \int_c^d \Bigl[Q(x, y)\Bigr]_{x=\alpha(y)}^{x=\beta(y)}\,dy \\ &= \int_c^d \Bigl(Q\bigl(\beta(y), y\bigr) - Q\bigl(\alpha(y), y\bigr)\Bigr)\,dy \\ &= \int_c^d Q\bigl(\beta(y), y\bigr)\,dy - \int_c^d Q\bigl(\alpha(y), y\bigr)\,dy. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{\partial Q}{\partial x}\)'in \(x\)'e göre ilkel fonksiyonu doğrudan \(Q(x, y)\) olduğu için üst sınır \(x = \beta(y)\) eksi alt sınır \(x = \alpha(y)\) ile çift integral iki tek katlı sınır integraline dönüştü!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: ∂P/∂y İntegrali — Leibniz Kuralı (Satz 3.3 — Leibniz kuralı: d/dy ∫_{α(y)}^{β(y)} f(x,y) dx = ∫ ∂_y f dx + f(β(y),y)β′(y) − f(α(y),y)α′(y))">
      <p>Burada türev \(y\)'ye göre ama iç integral \(x\)'e göredir! İşte Satz 3.3 (Leibnizregel) devreye girer:</p>
      \[ \frac{d}{dy}\left(\int_{\alpha(y)}^{\beta(y)} P(x, y)\,dx\right) = \int_{\alpha(y)}^{\beta(y)} \frac{\partial P}{\partial y}(x, y)\,dx + P\bigl(\beta(y), y\bigr)\beta'(y) - P\bigl(\alpha(y), y\bigr)\alpha'(y). \]
      <p>Sınır terimlerini sol tarafa (işaretleri ters çevirerek) atıp içteki \(\int_{\alpha(y)}^{\beta(y)} \frac{\partial P}{\partial y}(x, y)\,dx\) ifadesini yalnız bırakalım:</p>
      \[ \int_{\alpha(y)}^{\beta(y)} \frac{\partial P}{\partial y}(x, y)\,dx = \frac{d}{dy}\left(\int_{\alpha(y)}^{\beta(y)} P(x, y)\,dx\right) - P\bigl(\beta(y), y\bigr)\beta'(y) + P\bigl(\alpha(y), y\bigr)\alpha'(y). \]
      <p>Şimdi iki tarafı \(y \in [c, d]\) üzerinden integre edip ilk terime 1D HDI (\(\int_c^d H'(y)\,dy = H(d) - H(c)\)) uygulayalım:</p>
      \[ \begin{aligned} \int_D \frac{\partial P}{\partial y}(x, y)\,dx\,dy &= \int_c^d \left(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} P(x, y)\,dx\right)dy - \int_c^d P\bigl(\beta(y), y\bigr)\beta'(y)\,dy + \int_c^d P\bigl(\alpha(y), y\bigr)\alpha'(y)\,dy \\ &= \left[\int_{\alpha(y)}^{\beta(y)} P(x, y)\,dx\right]_{y=c}^{y=d} - \int_c^d P\bigl(\beta(y), y\bigr)\beta'(y)\,dy + \int_c^d P\bigl(\alpha(y), y\bigr)\alpha'(y)\,dy \\ &= \int_{\alpha(d)}^{\beta(d)} P(x, d)\,dx - \int_{\alpha(c)}^{\beta(c)} P(x, c)\,dx - \int_c^d P\bigl(\beta(y), y\bigr)\beta'(y)\,dy + \int_c^d P\bigl(\alpha(y), y\bigr)\alpha'(y)\,dy. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\partial P / \partial y\)'nin \(y\) integralini doğrudan alamadık çünkü \(x\)-sınırları \(y\)'ye bağlıydı. Leibniz kuralı, türevi dışarı çıkarıp aradaki farkı tam da kenar eğrileri boyunca iki çizgi integrali olarak verdi!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: İki Katkıyı Çıkar (∫ ∂Q/∂x − ∫ ∂P/∂y) — Eksi İşaretini Dağıt!">
      <p>Adım 1'den Adım 2'yi çıkaralım. Eksi işareti Adım 2'deki <strong>dört terimin tamamının</strong> işaretini ters çevirir:</p>
      \[ \begin{aligned} \int_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy &= \left(\int_c^d Q(\beta(y), y)\,dy - \int_c^d Q(\alpha(y), y)\,dy\right) \\ &\quad - \left(\int_{\alpha(d)}^{\beta(d)} P(x, d)\,dx - \int_{\alpha(c)}^{\beta(c)} P(x, c)\,dx - \int_c^d P(\beta(y), y)\beta'(y)\,dy + \int_c^d P(\alpha(y), y)\alpha'(y)\,dy\right) \\ &= \int_{\alpha(c)}^{\beta(c)} P(x, c)\,dx + \int_c^d \Bigl(P(\beta(y), y)\beta'(y) + Q(\beta(y), y)\Bigr)\,dy \\ &\quad - \int_{\alpha(d)}^{\beta(d)} P(x, d)\,dx - \int_c^d \Bigl(P(\alpha(y), y)\alpha'(y) + Q(\alpha(y), y)\Bigr)\,dy. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dört terimin işaretini eksiksiz dağıttık: \(-\left(-\int_{\alpha(c)}^{\beta(c)} P(x,c)\,dx\right) = +\int_{\alpha(c)}^{\beta(c)} P(x,c)\,dx\), \(-\left(-\int_c^d P(\beta)\beta'\,dy\right) = +\int_c^d P(\beta)\beta'\,dy\) oldu; üst kenar ve sol kenar terimleri ise eksi işareti aldı.</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: Pozitif (CCW) 4 Kenar Parametrizasyonu Γ₁, Γ₂, Γ₃, Γ₄ ile Eşleştir (+ Tip II Notu)">
      <p>\(\partial D = \Gamma_1 + \Gamma_2 + \Gamma_3 + \Gamma_4\) pozitif yönlü (bölge solda, CCW) kenarlarını \(\int_{\Gamma_i} \mathbf{F}\cdot d\mathbf{x} = \int \mathbf{F}(\mathbf{x}_i(t))\cdot \dot{\mathbf{x}}_i(t)\,dt\) tanımıyla tek tek açalım:</p>
      <ul>
        <li><strong>\(\Gamma_1\) (Alt yatay kenar, soldan sağa):</strong> \(\mathbf{x}_1(x) = \begin{pmatrix} x \\ c \end{pmatrix}\), \(x \in [\alpha(c), \beta(c)]\), \(\dot{\mathbf{x}}_1(x) = \begin{pmatrix} 1 \\ 0 \end{pmatrix}\) (\(y = c\) sabit \(\implies dy = 0\), \(Q\) terimi sıfırlanır):
          \[ \int_{\Gamma_1} \mathbf{F}\cdot d\mathbf{x} = \int_{\alpha(c)}^{\beta(c)} \begin{pmatrix} P(x, c) \\ Q(x, c) \end{pmatrix}\cdot\begin{pmatrix} 1 \\ 0 \end{pmatrix}dx = \int_{\alpha(c)}^{\beta(c)} \bigl(P(x, c)\cdot 1 + Q(x, c)\cdot 0\bigr)\,dx = +\int_{\alpha(c)}^{\beta(c)} P(x, c)\,dx. \]</li>
        <li><strong>\(\Gamma_2\) (Sağ kenar, aşağıdan yukarıya):</strong> \(\mathbf{x}_2(y) = \begin{pmatrix} \beta(y) \\ y \end{pmatrix}\), \(y \in [c, d]\), \(\dot{\mathbf{x}}_2(y) = \begin{pmatrix} \beta'(y) \\ 1 \end{pmatrix}\):
          \[ \int_{\Gamma_2} \mathbf{F}\cdot d\mathbf{x} = \int_c^d \begin{pmatrix} P(\beta(y), y) \\ Q(\beta(y), y) \end{pmatrix}\cdot\begin{pmatrix} \beta'(y) \\ 1 \end{pmatrix}dy = +\int_c^d \Bigl(P\bigl(\beta(y), y\bigr)\beta'(y) + Q\bigl(\beta(y), y\bigr)\Bigr)\,dy. \]</li>
        <li><strong>\(\Gamma_3\) (Üst yatay kenar, sağdan sola):</strong> Soldan sağa giden \(\widetilde{\Gamma}_3 : \tilde{\mathbf{x}}_3(x) = (x, d)^T,\; x \in [\alpha(d), \beta(d)]\) eğrisinin tam tersi (\(\Gamma_3 = (\widetilde{\Gamma}_3)^{-1}\)) olduğundan yön ters çevirme kuralı (\(\int_{\gamma^{-1}} = -\int_\gamma\)) ile (ve \(y = d\) sabit \(\implies dy = 0\)):
          \[ \int_{\Gamma_3} \mathbf{F}\cdot d\mathbf{x} = -\int_{\widetilde{\Gamma}_3} \mathbf{F}\cdot d\mathbf{x} = -\int_{\alpha(d)}^{\beta(d)} \begin{pmatrix} P(x, d) \\ Q(x, d) \end{pmatrix}\cdot\begin{pmatrix} 1 \\ 0 \end{pmatrix}dx = -\int_{\alpha(d)}^{\beta(d)} P(x, d)\,dx. \]</li>
        <li><strong>\(\Gamma_4\) (Sol kenar, yukarıdan aşağıya):</strong> Aşağıdan yukarıya giden \(\widetilde{\Gamma}_4 : \tilde{\mathbf{x}}_4(y) = (\alpha(y), y)^T,\; y \in [c, d]\), \(\dot{\tilde{\mathbf{x}}}_4(y) = (\alpha'(y), 1)^T\) eğrisinin tam tersi (\(\Gamma_4 = (\widetilde{\Gamma}_4)^{-1}\)) olduğundan:
          \[ \int_{\Gamma_4} \mathbf{F}\cdot d\mathbf{x} = -\int_{\widetilde{\Gamma}_4} \mathbf{F}\cdot d\mathbf{x} = -\int_c^d \begin{pmatrix} P(\alpha(y), y) \\ Q(\alpha(y), y) \end{pmatrix}\cdot\begin{pmatrix} \alpha'(y) \\ 1 \end{pmatrix}dy = -\int_c^d \Bigl(P\bigl(\alpha(y), y\bigr)\alpha'(y) + Q\bigl(\alpha(y), y\bigr)\Bigr)\,dy. \]</li>
      </ul>
      <p>Dört kenarın toplamı, Adım 3'teki son satırla <strong>terim terime ve işaret işarete birebir eşleşir</strong>:</p>
      \[ \int_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy = \sum_{i=1}^4 \int_{\Gamma_i} \mathbf{F}\cdot d\mathbf{x} = \int_{\partial D} \mathbf{F}\cdot d\mathbf{x}. \]
      <p><strong>Tip II Normalbereich (\(a \le x \le b,\; \gamma(x) \le y \le \delta(x)\)) için simetrik durum:</strong> Roller tamamen yer değiştirir: bu kez \(-\frac{\partial P}{\partial y}\) iç \(y\)-integralinde doğrudan HDI ile \(-\bigl(P(x, \delta(x)) - P(x, \gamma(x))\bigr) = P(x, \gamma(x)) - P(x, \delta(x))\) verir (alt eğri soldan sağa \(+\), üst eğri sağdan sola \(-\)); \(\frac{\partial Q}{\partial x}\) ise Leibniz kuralıyla sağ dikey duvarda \(+\int_{\gamma(b)}^{\delta(b)} Q(b, y)\,dy\), sol dikey duvarda \(-\int_{\gamma(a)}^{\delta(a)} Q(a, y)\,dy\) (dikey duvarlarda \(dx = 0\) olduğundan \(P\,dx\) sıfırlanır!) ve alt/üst eğrilerde \(Q(\gamma)\gamma',\; -Q(\delta)\delta'\) katkılarını üreterek yine \(\int_{\partial D} (P\,dx + Q\,dy)\) sonucunu verir.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her bir terimin tam olarak hangi kenardan, hangi teğet vektör nokta çarpımından (\(\dot{\mathbf{x}}_i\)) ve hangi yön ters çevirmesinden (\(\gamma^{-1}\)) geldiğini hem Tip I hem Tip II için sıfır boşlukla kanıtladık!</div>
    </div>
  </div>

  <div class="callout warn">
    <div class="callout-title">Nazik Skript S. 32 Baskı Hatası Düzeltme Notu</div>
    <p>Skript S. 32'deki ispatta iki küçük basım/işaret kayması mevcuttur: (1) Yatay üst ve alt kenarların parametrizasyonlarında <code>x₂(x) = (x, d), y ∈ [α(d), β(d)]</code> ve <code>x₄(x) = (x, c), y ∈ [β(c), α(c)]</code> yazılmış; aralık değişkeni \(y\) değil <strong>\(x\)</strong> olmalıdır. (2) Skript'te kenar yönleri saat yönünde (CW) yazılmış ve son çıkarma satırında eksi işareti \(P(\beta)\beta'\) ile \(P(\alpha)\alpha'\) üzerine dağıtılmamıştır. Yukarıdaki 4 adımlı ispatta hem \(x\) parametresi hem de pozitif (CCW) yönlendirme ve tüm işaretler tamamen düzeltilmiş ve tutarlı hâlde verilmiştir!</p>
  </div>
</div>

<!-- 3. DEF 4.5, BEM 4.6, SATZ 4.7 (GAUSS 2D) & KOORDINATENFREIE CHARAKTERISIERUNG -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Düzlemde Gauß Teoremi &amp; Kaynak/Girdap Yoğunluğu (Def 4.5 – Satz 4.7)</div>
    </div>
    <span class="slide-badge">Skript S. 32–33 • Stokes ↔ Gauß</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Stokes teoremi sınır boyunca <strong>teğet</strong> (\(\mathbf{\tau}\)) bileşeni ölçer ("çitin kenarı boyunca ne kadar dönme var?"). Gauß teoremi ise sınıra <strong>dik dışa bakan normal</strong> (\(\mathbf{\nu}\)) bileşeni ölçer ("çitten dışarı ne kadar sıvı fışkırıyor?"). İki boyutta teğet ve normal arasında yalnızca <strong>90°'lik bir döndürme</strong> vardır — bu yüzden 2D Stokes ve 2D Gauß aslında tek ve aynı teoremin 90° çevrilmiş iki yüzüdür!</p>
  </div>

  <div class="formula-card">
    <h4>Definition 4.5 &amp; Bemerkung 4.6 — Birim Teğet \(\mathbf{\tau}\) &amp; Dış Birim Normal \(\mathbf{\nu}\)</h4>
    <p>Pozitif yönlü sınır \(\partial D\)'nin düzenli bir parametrizasyonu \(\gamma(t) = (x(t), y(t))^T\) olsun:</p>
    <ul>
      <li><strong>Orientiertes Einheitstangentenfeld (Birim teğet alanı):</strong> \(\mathbf{\tau}(\gamma(t)) := \dfrac{\dot{\gamma}(t)}{|\dot{\gamma}(t)|} = \begin{pmatrix} \tau_1 \\ \tau_2 \end{pmatrix}\).</li>
      <li><strong>Äußeres Einheitsnormalenfeld (Dışa bakan birim normal):</strong> 90° saat yönünün tersine döndürme \(\mathbf{v}^\perp := (-v_2, v_1)^T\) olmak üzere, \(\mathbf{\nu} = (\nu_1, \nu_2)^T\) vektörü \(\mathbf{\tau} = \mathbf{\nu}^\perp\) bağıntısıyla benzersiz belirlenir. Bileşenleri eşitleyelim (\(\tau_1 = -\nu_2 \implies \nu_2 = -\tau_1\) ve \(\tau_2 = \nu_1 \implies \nu_1 = \tau_2\)):
        \[ \mathbf{\tau} = \mathbf{\nu}^\perp = \begin{pmatrix} -\nu_2 \\ \nu_1 \end{pmatrix} \qquad \Longleftrightarrow \qquad \mathbf{\nu} = \begin{pmatrix} \tau_2 \\ -\tau_1 \end{pmatrix} = -\begin{pmatrix} -\tau_2 \\ \tau_1 \end{pmatrix} = -\mathbf{\tau}^\perp. \]
        (Kontrol: \(\mathbf{\tau}\cdot\mathbf{\nu} = (-\nu_2)\nu_1 + \nu_1\nu_2 = 0\) dik ve \(|\mathbf{\nu}| = \sqrt{\tau_2^2 + (-\tau_1)^2} = |\mathbf{\tau}| = 1\) birim boyludur!)</li>
      <li><strong>Bemerkung 4.6:</strong> İki kez 90° döndürmek 180° döndürmek (ters çevirmek) demektir:
        \[ (\mathbf{\nu}^\perp)^\perp = \begin{pmatrix} -\nu_2 \\ \nu_1 \end{pmatrix}^\perp = \begin{pmatrix} -\nu_1 \\ -\nu_2 \end{pmatrix} = -\mathbf{\nu}. \]</li>
    </ul>
  </div>

  <div class="formula-card">
    <h4>Satz 4.7 — Gaußscher Integralsatz in der Ebene (2D Divergenz Teoremi)</h4>
    <p>\(D \subset \mathbb{R}^2\) pozitif yönlü \(\partial D\) sınırına sahip düzenli bölge ve \(\mathbf{F} \in C^1(U; \mathbb{R}^2)\) (\(U \supset D\)) olsun. O hâlde:</p>
    \[ \int_D \operatorname{div}\mathbf{F}(\mathbf{x})\,d\mathbf{x} = \int_{\partial D} \mathbf{F} \cdot \mathbf{\nu}\,ds. \]
  </div>

  <h4>2D Stokes ile 2D Gauß'un Eşdeğerlik İspatı (Satır Satır, Sıfır Eksik!)</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Vektör Alanını 90° Döndür — G := F^⊥ = (−F₂, F₁)^T">
      <p>\(\mathbf{F} = (F_1, F_2)^T\) alanı için 90° saat yönünün tersine döndürülmüş yardımcı alan \(\mathbf{G} := \mathbf{F}^\perp = \begin{pmatrix} G_1 \\ G_2 \end{pmatrix} = \begin{pmatrix} -F_2 \\ F_1 \end{pmatrix}\) tanımlayalım. 2D rotasyonunu bileşen bileşen hesaplayalım (Lemma 1.18 — 2B 90° döndürme köprüsü: \(\mathbf{F}^\perp = (-F_2, F_1)^T\) için \(\operatorname{div}\mathbf{F} = \operatorname{rot}\mathbf{F}^\perp\) ve \(\operatorname{div}\mathbf{F}^\perp = -\operatorname{rot}\mathbf{F}\)):</p>
      \[ \begin{aligned} \operatorname{rot}\mathbf{G} &= \frac{\partial G_2}{\partial x_1} - \frac{\partial G_1}{\partial x_2} \\ &= \frac{\partial F_1}{\partial x_1} - \frac{\partial (-F_2)}{\partial x_2} \\ &= \frac{\partial F_1}{\partial x_1} + \frac{\partial F_2}{\partial x_2} = \operatorname{div}\mathbf{F}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 90° döndürülmüş alanın girdabı (\(\operatorname{rot}\mathbf{G}\)), orijinal alanın kaynağına (\(\operatorname{div}\mathbf{F}\)) tam olarak eşittir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Sınır Nokta Çarpımı ve Diferansiyel Form — G · τ ds = F · ν ds = −F₂ dx + F₁ dy">
      <p>Önce \(\mathbf{\tau} = \mathbf{\nu}^\perp = (-\nu_2, \nu_1)^T\) olduğunu kullanarak \(\mathbf{G} \cdot \mathbf{\tau}\) iç çarpımını açalım:</p>
      \[ \begin{aligned} \mathbf{G} \cdot \mathbf{\tau} &= \begin{pmatrix} -F_2 \\ F_1 \end{pmatrix}\cdot\begin{pmatrix} -\nu_2 \\ \nu_1 \end{pmatrix} \\ &= (-F_2)(-\nu_2) + F_1 \nu_1 = F_1 \nu_1 + F_2 \nu_2 = \mathbf{F} \cdot \mathbf{\nu}. \end{aligned} \]
      <p><strong>Aynı eşitliği açıkça \(dx, dy\) diferansiyel formunda da görelim:</strong> \(\gamma(t) = (x(t), y(t))^T\) parametrizasyonunda \(ds = |\dot{\gamma}(t)|\,dt\) ve \(\mathbf{\tau}\,ds = \frac{\dot{\gamma}(t)}{|\dot{\gamma}(t)|}|\dot{\gamma}(t)|\,dt = \begin{pmatrix} \dot{x}(t) \\ \dot{y}(t) \end{pmatrix}dt = \begin{pmatrix} dx \\ dy \end{pmatrix}\) olur. Def 4.5'teki \(\mathbf{\nu} = (\tau_2, -\tau_1)^T\) bağıntısından \(\mathbf{\nu}\,ds = \begin{pmatrix} \dot{y}(t) \\ -\dot{x}(t) \end{pmatrix}dt = \begin{pmatrix} dy \\ -dx \end{pmatrix}\) çıkar. İç çarpımı alalım:</p>
      \[ \begin{aligned} \mathbf{F} \cdot \mathbf{\nu}\,ds &= \begin{pmatrix} F_1 \\ F_2 \end{pmatrix}\cdot\begin{pmatrix} dy \\ -dx \end{pmatrix} = F_1\,dy - F_2\,dx \\ &= (-F_2)\,dx + F_1\,dy = \begin{pmatrix} -F_2 \\ F_1 \end{pmatrix}\cdot\begin{pmatrix} dx \\ dy \end{pmatrix} = \mathbf{G}\cdot d\mathbf{x}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem vektörel (\(\mathbf{G}\cdot\mathbf{\tau} = \mathbf{F}\cdot\mathbf{\nu}\)) hem de koordinat/diferansiyel formda (\(\mathbf{F}\cdot\mathbf{\nu}\,ds = -F_2\,dx + F_1\,dy\)) iki sınır integralinin birebir aynı olduğunu açıkça kanıtladık!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: G'ye 2D Stokes (Satz 4.3 — düzlemde Stokes teoremi: ∬_D rot F dx dy = ∮_{∂D} F·dx) Uygula → 2D Gauß (+ Ters Yön)">
      <p>Satz 4.3'ü \(\mathbf{G} = \mathbf{F}^\perp\) alanına uygulayıp Def 2.6 (\(\int_{\partial D} \mathbf{G}\cdot d\mathbf{x} = \int_{\partial D} \mathbf{G}\cdot \mathbf{\tau}\,ds\)) ile Adım 1 ve Adım 2'yi birleştirelim:</p>
      \[ \begin{aligned} \int_D \operatorname{div}\mathbf{F}\,d\mathbf{x} &\stackrel{\text{Adım 1}}{=} \int_D \operatorname{rot}\mathbf{G}\,d\mathbf{x} \\ &\stackrel{\text{Satz 4.3}}{=} \int_{\partial D} \mathbf{G}\cdot d\mathbf{x} = \int_{\partial D} \mathbf{G}\cdot\mathbf{\tau}\,ds \\ &\stackrel{\text{Adım 2}}{=} \int_{\partial D} \mathbf{F}\cdot\mathbf{\nu}\,ds. \end{aligned} \]
      <p><strong>Ters yön (2D Gauß \(\implies\) 2D Stokes):</strong> Herhangi bir \(\mathbf{F} = (F_1, F_2)^T\) için bu kez \(\widetilde{\mathbf{F}} := -\mathbf{F}^\perp = (F_2, -F_1)^T\) seçelim. O hâlde \(\operatorname{div}\widetilde{\mathbf{F}} = \frac{\partial F_2}{\partial x_1} + \frac{\partial (-F_1)}{\partial x_2} = \operatorname{rot}\mathbf{F}\) ve \(\widetilde{\mathbf{F}}\cdot\mathbf{\nu} = F_2 \nu_1 - F_1 \nu_2 = F_1(-\nu_2) + F_2\nu_1 = \mathbf{F}\cdot\mathbf{\nu}^\perp = \mathbf{F}\cdot\mathbf{\tau}\) olur (Bem 4.6: \((\mathbf{\nu}^\perp)^\perp = -\mathbf{\nu}\)). 2D Gauß'u \(\widetilde{\mathbf{F}}\)'ye uygulayınca \(\int_D \operatorname{rot}\mathbf{F}\,d\mathbf{x} = \int_{\partial D} \mathbf{F}\cdot\mathbf{\tau}\,ds\) geri çıkar — yani iki teorem tamamen <strong>eşdeğerdir</strong>!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek bir 90° döndürme, bütün bir Gauß teoremini yeniden ispatlamadan doğrudan Stokes'tan (ve tersine Stokes'u Gauß'tan) türetmemizi sağladı.</div>
    </div>
  </div>

  <h3>Koordinatlardan Bağımsız Fiziksel Anlam: Kaynak &amp; Girdap Yoğunluğu (Skript S. 33)</h3>
  <p>Sürekli herhangi bir \(f\) fonksiyonunun bir \(\mathbf{x}\) noktası etrafındaki \(R\) yarıçaplı \(B_R(\mathbf{x}) = \{\mathbf{y} \in \mathbb{R}^2 : |\mathbf{x} - \mathbf{y}| < R\}\) diski üzerindeki ortalaması, \(R \searrow 0\) iken noktasal değeri verir: \(f(\mathbf{x}) = \lim_{R \searrow 0} \frac{1}{|B_R(\mathbf{x})|}\int_{B_R(\mathbf{x})} f(\mathbf{y})\,d\mathbf{y}\). Bunu \(\operatorname{div}\mathbf{F}\) ve \(\operatorname{rot}\mathbf{F}\) için Gauß ve Stokes ile birleştirince koordinat eksenlerinden tamamen bağımsız (<span class="de-term" data-tr="Koordinat sisteminin seçimine (döndürme/öteleme) bağlı olmayan geometrik/fiziksel tanım.">koordinatenfrei</span>) tanımlar doğar:</p>
  <div class="grid-2">
    <div class="formula-card">
      <h4>Divergenz = Quellendichte (Kaynak Yoğunluğu)</h4>
      \[ \operatorname{div}\mathbf{F}(\mathbf{x}) = \lim_{R \searrow 0} \frac{1}{|B_R(\mathbf{x})|} \int_{\partial B_R(\mathbf{x})} \mathbf{F} \cdot \mathbf{\nu}\,ds \]
      <p>Birim alan başına küçük diskin dışına taşan net akı!</p>
    </div>
    <div class="formula-card">
      <h4>Rotation = Wirbeldichte (Girdap Yoğunluğu)</h4>
      \[ \operatorname{rot}\mathbf{F}(\mathbf{x}) = \lim_{R \searrow 0} \frac{1}{|B_R(\mathbf{x})|} \int_{\partial B_R(\mathbf{x})} \mathbf{F} \cdot \mathbf{\tau}\,ds \]
      <p>Birim alan başına küçük diskin çevresindeki net dolaşım!</p>
    </div>
  </div>
</div>

<!-- 4. BSP 4.8: PLANIMETER & ELLIPSE -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Planimeter Alan Formülü &amp; Elips (Beispiel 4.8)</div>
    </div>
    <span class="slide-badge">Skript S. 33–34 • Klausur Kısayolu</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Eski haritacılar bir gölün harita üzerindeki alanını ölçmek için <span class="de-term" data-tr="Planimetre — bir bölgenin yalnızca dış sınırını kalemle dolaşarak alanını mekanik olarak ölçen alet.">Planimeter</span> adlı mekanik bir aletle sadece gölün <em>kıyısını</em> gezerdi — içine hiç girmeden alan çıkardı! Bunun sırrı Green formülünde \(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1\) sağlayan bir alan seçmektir!</p>
  </div>

  <div class="formula-card">
    <h4>Beispiel 4.8 — Planimeter-Formel (Sınır İntegraliyle Alan Hesabı)</h4>
    <p>\(P(x, y) = -\frac{y}{2}\) ve \(Q(x, y) = \frac{x}{2}\) seçelim. Kısmi türevleri açıkça hesaplayalım:</p>
    \[ \frac{\partial Q}{\partial x} = \frac{\partial}{\partial x}\left(\frac{x}{2}\right) = \frac{1}{2}, \qquad \frac{\partial P}{\partial y} = \frac{\partial}{\partial y}\left(-\frac{y}{2}\right) = -\frac{1}{2} \quad \Longrightarrow \quad \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = \frac{1}{2} - \left(-\frac{1}{2}\right) = \frac{1}{2} + \frac{1}{2} = 1. \]
    <p>Tek bir pozitif yönlü kapalı düzenli \(\gamma(t) = (\gamma_1(t), \gamma_2(t))^T\) (\(t \in [a, b]\)) eğrisiyle çevrili \(D\) bölgesi için Greensche Formel'de (Bem 4.4) \(dx = \dot{\gamma}_1(t)\,dt\) ve \(dy = \dot{\gamma}_2(t)\,dt\) yerine koyalım:</p>
    \[ \begin{aligned} |D| &= \int_D 1\,dx\,dy = \int_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy \\ &= \int_{\partial D} \left(-\frac{y}{2}\,dx + \frac{x}{2}\,dy\right) = \frac{1}{2}\int_{\partial D} (x\,dy - y\,dx) \\ &= \frac{1}{2}\int_a^b \Bigl(\gamma_1(t)\dot{\gamma}_2(t) - \gamma_2(t)\dot{\gamma}_1(t)\Bigr)\,dt = \frac{1}{2}\int_a^b \det\bigl(\gamma(t) \mid \dot{\gamma}(t)\bigr)\,dt. \end{aligned} \]
    <p><em>Ek Klausur kısayolları:</em> \(P = 0,\; Q = x\) seçersen \(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - 0 = 1 \implies |D| = \int_{\partial D} x\,dy\); \(P = -y,\; Q = 0\) seçersen \(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 0 - (-1) = 1 \implies |D| = -\int_{\partial D} y\,dx\) olur (üçü de aynı alanı verir!).</p>
  </div>

  <h4>Uygulama: Elipsin Alanı \(|E| = \pi ab\) ve Çevresi Hakkında Önemli Not</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Elipsin Pozitif Yönlü Sınır Parametrizasyonu ve Türevi">
      <p>\(E = \left\{(x, y) \in \mathbb{R}^2 : \frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1\right\}\) (\(a, b > 0\)) elipsinin sınırı CCW yönde şöyle parametrizelenir:</p>
      \[ \gamma(t) = \begin{pmatrix} a\cos t \\ b\sin t \end{pmatrix}, \qquad \dot{\gamma}(t) = \begin{pmatrix} (a\cos t)' \\ (b\sin t)' \end{pmatrix} = \begin{pmatrix} -a\sin t \\ b\cos t \end{pmatrix}, \qquad t \in [0, 2\pi]. \]
      <p>Sınır denklemini doğrulayalım: \(\frac{(a\cos t)^2}{a^2} + \frac{(b\sin t)^2}{b^2} = \frac{a^2\cos^2 t}{a^2} + \frac{b^2\sin^2 t}{b^2} = \cos^2 t + \sin^2 t = 1\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(t = 0\)'da \((a, 0)\)'dan başlayıp \(t = \pi/2\)'de \((0, b)\)'ye gittiği için saat yönünün tersi (pozitif) yöndedir.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Determinantın Trigonometrik Açılımı ve Planimeter İntegrali">
      <p>\(2 \times 2\) determinantı açıkça çarpıp eksi işaretlerini sadeleştirelim ve Pisagor özdeşliği \(\cos^2 t + \sin^2 t = 1\)'i kullanalım:</p>
      \[ \begin{aligned} \det\bigl(\gamma(t) \mid \dot{\gamma}(t)\bigr) &= \gamma_1(t)\dot{\gamma}_2(t) - \gamma_2(t)\dot{\gamma}_1(t) \\ &= (a\cos t)(b\cos t) - (b\sin t)(-a\sin t) \\ &= ab\cos^2 t - \bigl(-ab\sin^2 t\bigr) \\ &= ab\cos^2 t + ab\sin^2 t = ab\bigl(\cos^2 t + \sin^2 t\bigr) = ab\cdot 1 = ab. \end{aligned} \]
      <p>Planimeter formülüne yerleştirip sabit \(ab\) çarpanını integral dışına alalım:</p>
      \[ \begin{aligned} |E| &= \frac{1}{2}\int_0^{2\pi} ab\,dt = \frac{ab}{2}\int_0^{2\pi} 1\,dt \\ &= \frac{ab}{2}\Bigl[t\Bigr]_{t=0}^{t=2\pi} = \frac{ab}{2}\cdot(2\pi - 0) = \pi ab. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önündeki \(\frac{1}{2}\) katsayısı \(2\pi\) ile tam sadeleşti ve elips alanı \(\pi ab\) çıktı (sağlama: \(a = b = R\) çemberinde \(\pi R^2\)!). <strong>Skript S. 34 Notu:</strong> Alanı bu kadar sade çıkan elipsin <em>çevresi</em> \(L(\partial E) = \int_0^{2\pi} \sqrt{a^2\sin^2 t + b^2\cos^2 t}\,dt\) ise \(a \neq b\) için elemanter fonksiyonlarla hesaplanamayan <span class="de-term" data-tr="Eliptik integraller — elips yay uzunluğu gibi kareköklü trigonometrik integrallerden doğan ve elemanter ilkel fonksiyonu olmayan özel fonksiyonlar.">elliptische Integrale</span> üretir!</div>
    </div>
  </div>
</div>

<!-- 5. KAP 4.2: EINFACH ZUSAMMENHÄNGEND & 2. HAUPTSATZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. Düzlemde Eğri İntegralleri İçin 2. Temel Teorem (Kap. 4.2: Def 4.9 &amp; Satz 4.10)</div>
    </div>
    <span class="slide-badge">Skript S. 34 • Topoloji + Stokes</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Kap. 2'de yıldız bölgelerde (<span class="de-term" data-tr="İçinde tüm noktaları doğrudan düz çizgiyle görebilen bir merkez noktası bulunan bölge.">Sterngebiet</span>) Poincaré Lemması'nı görmüştük. Şimdi 2D Stokes teoremiyle bunu çok daha geniş bir aileye, yani "deliksiz" tüm düzlemsel bölgelere (<span class="de-term" data-tr="Basit bağlantılı bölge — 2D'de içinde hiçbir delik barındırmayan, her kapalı eğrisi içeride kalan bir alt bölgenin sınırı olan bölge.">einfach zusammenhängend</span>) taşıyoruz! Kısacası 2D'de: <strong>Delik yoksa</strong>, \(\operatorname{rot}\mathbf{F} = 0\) olması \(\mathbf{F}\)'nin konservatif (gradyan alanı) olması için <strong>hem gerek hem yeter</strong> şarttır!</p>
  </div>

  <div class="formula-card">
    <h4>Definition 4.9 — Einfach zusammenhängend in \(\mathbb{R}^2\) (Skript S. 34)</h4>
    <p>Bir \(G \subset \mathbb{R}^2\) bölgesindeki (<span class="de-term" data-tr="Açık ve yol-bağlantılı küme.">Gebiet</span>) her kapalı ve basit (kendini kesmeyen) düzenli \(\Gamma \subset G\) eğrisi, tamamen \(G\) içinde kalan bir \(G' \subset G\) alt bölgesinin sınırı ise, \(G\)'ye <strong>einfach zusammenhängend</strong> (basit bağlantılı) denir.</p>
    <ul>
      <li>✓ <strong>Basit bağlantılı:</strong> \(\mathbb{R}^2\), diskler, tüm yıldız bölgeler (Sterngebiete) ve <strong>geschlitzte Ebene</strong> \(\mathbb{R}^2 \setminus \{(x, 0) : x \le 0\}\).</li>
      <li>✗ <strong>Basit bağlantılı DEĞİL:</strong> Halka bölgeleri (Ringgebiete) ve delinmiş düzlem (<span class="de-term" data-tr="Orijini çıkarılmış düzlem ℝ² \ {0} — orijini saran kapalı eğriler içeride büzülemez.">punktierte Ebene</span>) \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\).</li>
      <li><strong>3D Uyarısı (Skript S. 34):</strong> Genel \(n \ge 2\) tanımı "her kapalı eğri \(G\) içinde tek bir noktaya sürekli büzülebilir" şeklindedir. Ancak \(n \ge 3\)'te bu artık "delik olmamasıyla" aynı şey değildir! (Örn. \(\mathbb{R}^3 \setminus \{\mathbf{0}\}\)'da bir lastik halka orijinin etrafından kaydırılıp büzülebildiği için basit bağlantılıdır!)</li>
    </ul>
  </div>

  <div class="formula-card">
    <h4>Satz 4.10 — 2. Hauptsatz für Kurvenintegrale in der Ebene</h4>
    <p>\(G \subset \mathbb{R}^2\) <strong>einfach zusammenhängend</strong> ve \(\mathbf{F} \in C^1(G; \mathbb{R}^2)\) olsun. O hâlde:</p>
    \[ \mathbf{F} \text{ ist konservativ in } G \quad \Longleftrightarrow \quad \operatorname{rot}\mathbf{F} = 0 \text{ in } G. \]
  </div>

  <h4>Stokes ile İspat &amp; Kesik Düzlemde Argumentfunktion \(\varphi(x, y)\) (Skript S. 34)</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Satz 4.10'un (düzlemde 2. Temel Teorem: basit bağlantılı G⊂ℝ²'de F konservatif ⇔ rot F = 0) Stokes ile Kısa ve Kesin İspatı">
      <ul>
        <li><strong>\((\Longrightarrow)\):</strong> \(\mathbf{F} = (F_1, F_2)^T \in C^1(G; \mathbb{R}^2)\) konservatif ise Satz 2.11 (1. Temel Teorem) gereği \(\mathbf{F} = \nabla\varphi = (\partial_x \varphi, \partial_y \varphi)^T\) sağlayan bir \(\varphi \in C^2(G)\) potansiyeli vardır. İkinci mertebe karma kısmi türevler sürekli olduğundan Schwarz teoremi (Lemma 1.22 — her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\)) gereği:
          \[ \operatorname{rot}\mathbf{F} = \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial^2 \varphi}{\partial x\,\partial y} - \frac{\partial^2 \varphi}{\partial y\,\partial x} = 0. \]</li>
        <li><strong>\((\Longleftarrow)\):</strong> \(\operatorname{rot}\mathbf{F} = 0\) olsun. Lemma 2.10 (kapalı eğri kriteri: \(\mathbf{F}\text{ konservatif} \iff \text{her kapalı }\Gamma\text{ için }\oint_\Gamma \mathbf{F}\cdot d\mathbf{x} = 0\)) gereği \(\mathbf{F}\)'nin konservatif olması, her kapalı düzenli \(\Gamma \subset G\) eğrisi üzerinde \(\oint_\Gamma \mathbf{F}\cdot d\mathbf{x} = 0\) olmasına eşdeğerdir. Basit kapalı her \(\Gamma \subset G\) için, \(G\) basit bağlantılı olduğundan \(\Gamma = \pm\partial G'\) (yönüne göre \(+\) CCW veya \(-\) CW) sağlayan ve tamamen \(G\)'nin içinde kalan bir \(G' \subset G\) alt bölgesi vardır. \(\mathbf{F} \in C^1(G)\) bu \(G'\) üzerinde kusursuz tanımlı olduğundan Satz 4.3 (2D Stokes) uygulanır:
          \[ \oint_\Gamma \mathbf{F}\cdot d\mathbf{x} = \pm\int_{G'} \operatorname{rot}\mathbf{F}(\mathbf{x})\,d\mathbf{x} = \pm\int_{G'} 0\,d\mathbf{x} = 0! \]
          (Kendini kesen kapalı eğriler sonlu sayıda basit kapalı döngüye ayrılıp her döngüdeki \(0\) sonuçları toplanır.)</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(G' \subset G\) şartı tam da burada kritiktir! Eğer \(G'\)'nin içinde \(G\)'ye ait olmayan bir delik (ör. orijin) varsa \(\mathbf{F}\) o delikte tanımlı olmayacağından Satz 4.3 (düzlemde Stokes teoremi: \(\iint_D \operatorname{rot}\mathbf{F}\,dx\,dy = \oint_{\partial D} \mathbf{F}\cdot d\mathbf{x}\)) uygulanamaz!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Delinmiş Düzlem vs. Kesik Düzlem (Geschlitzte Ebene) ve φ(x, y)">
      <p>Beispiel 2.12'deki (delikli düzlemde girdap alanı: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) ama \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\)) girdap alanı \(\mathbf{F}(x, y) = \begin{pmatrix} \frac{-y}{x^2 + y^2} \\ \frac{x}{x^2 + y^2} \end{pmatrix}\) için bölüm kuralıyla \(\operatorname{rot}\mathbf{F} = 0\) olduğunu doğrulayalım (\(r^2 := x^2 + y^2 > 0\)):</p>
      \[ \begin{aligned} \frac{\partial F_2}{\partial x} &= \frac{1\cdot(x^2 + y^2) - x\cdot(2x)}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{(x^2 + y^2)^2}, \\ \frac{\partial F_1}{\partial y} &= \frac{(-1)\cdot(x^2 + y^2) - (-y)\cdot(2y)}{(x^2 + y^2)^2} = \frac{-x^2 - y^2 + 2y^2}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{(x^2 + y^2)^2}, \\ \operatorname{rot}\mathbf{F} &= \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{y^2 - x^2}{(x^2 + y^2)^2} - \frac{y^2 - x^2}{(x^2 + y^2)^2} = 0. \end{aligned} \]
      <p>Tüm \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\)'da \(\operatorname{rot}\mathbf{F} = 0\) sağlanır, fakat orijini saran çemberde \(\oint \mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\) olduğundan konservatif değildir. Ancak negatif \(x\)-eksenini kesip çıkarırsak elde edilen <span class="de-term" data-tr="Kesik düzlem — orijinden sola uzanan yarı eksenin çıkarılmasıyla elde edilen basit bağlantılı bölge G = ℝ² \ {(x,0) : x ≤ 0}.">geschlitzte Ebene</span> \(G = \mathbb{R}^2 \setminus \{(x, 0) \in \mathbb{R}^2 : x \le 0\}\) <strong>basit bağlantılıdır</strong>! Bu yüzden Satz 4.10 (düzlemde 2. Temel Teorem: basit bağlantılı \(G\subset\mathbb{R}^2\)'de \(\mathbf{F}\text{ konservatif} \iff \operatorname{rot}\mathbf{F} = 0\)) burada \(\mathbf{F}\)'nin bir potansiyeli olduğunu garanti eder; o potansiyel değerleri \((-\pi, \pi)\) aralığında olan <span class="de-term" data-tr="Argüman (kutup açısı) fonksiyonu — (x,y) noktasının pozitif x-ekseniyle yaptığı (-π, π) aralığındaki açı.">Argumentfunktion</span>'dur:</p>
      \[ \varphi(x, y) = \begin{cases} \arctan\!\left(\dfrac{y}{x}\right), & x > 0 \\ \dfrac{\pi}{2} - \arctan\!\left(\dfrac{x}{y}\right), & x \le 0,\; y > 0 \\ -\dfrac{\pi}{2} - \arctan\!\left(\dfrac{x}{y}\right), & x \le 0,\; y < 0 \end{cases} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç parçanın her biri kutup açısını \(-\pi\) ile \(+\pi\) arasında sürekli tanımlar. \(x < 0,\; y = 0\) kesik çizgisinde üstten \(+\pi\), alttan \(-\pi\) limiti geldiği için \(2\pi\) sıçraması yaşanır; bu kesik atılınca \(\varphi \in C^1(G)\) olur!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: ∇φ = (1/(x² + y²))(−y, x)^T Doğrulaması (Kesir Sadeleştirmeleriyle Satır Satır)">
      <p>Zincir kuralı ve \((\arctan u)' = \frac{1}{1 + u^2}\) türev kuralını kullanarak her iki bölgeyi payda eşitleyip sadeleştirerek kontrol edelim:</p>
      <ul>
        <li><strong>1. Bölge (\(x > 0\)):</strong> \(\varphi(x, y) = \arctan(y/x)\), burada \(\frac{\partial}{\partial x}\left(\frac{y}{x}\right) = -\frac{y}{x^2}\) ve \(\frac{\partial}{\partial y}\left(\frac{y}{x}\right) = \frac{1}{x}\). Payda \(1 + \frac{y^2}{x^2} = \frac{x^2 + y^2}{x^2}\) yazılıp ters çevrilir:
          \[ \begin{aligned} \frac{\partial \varphi}{\partial x} &= \frac{1}{1 + \left(\frac{y}{x}\right)^2}\cdot\left(-\frac{y}{x^2}\right) = \frac{x^2}{x^2 + y^2}\cdot\left(-\frac{y}{x^2}\right) = \frac{-y}{x^2 + y^2}, \\ \frac{\partial \varphi}{\partial y} &= \frac{1}{1 + \left(\frac{y}{x}\right)^2}\cdot\frac{1}{x} = \frac{x^2}{x^2 + y^2}\cdot\frac{1}{x} = \frac{x}{x^2 + y^2}. \end{aligned} \]</li>
        <li><strong>2. ve 3. Bölge (\(x \le 0,\; y \neq 0\)):</strong> \(\varphi(x, y) = \pm\frac{\pi}{2} - \arctan(x/y)\). Sabit \(\pm\frac{\pi}{2}\)'nin türevi \(0\)'dır; \(\frac{\partial}{\partial x}\left(\frac{x}{y}\right) = \frac{1}{y}\) ve \(\frac{\partial}{\partial y}\left(\frac{x}{y}\right) = -\frac{x}{y^2}\). Payda \(1 + \frac{x^2}{y^2} = \frac{y^2 + x^2}{y^2}\) ters çevrilir:
          \[ \begin{aligned} \frac{\partial \varphi}{\partial x} &= 0 - \frac{1}{1 + \left(\frac{x}{y}\right)^2}\cdot\frac{1}{y} = -\frac{y^2}{x^2 + y^2}\cdot\frac{1}{y} = \frac{-y}{x^2 + y^2}, \\ \frac{\partial \varphi}{\partial y} &= 0 - \frac{1}{1 + \left(\frac{x}{y}\right)^2}\cdot\left(-\frac{x}{y^2}\right) = +\frac{y^2}{x^2 + y^2}\cdot\frac{x}{y^2} = \frac{x}{x^2 + y^2}. \end{aligned} \]</li>
      </ul>
      <p><strong>Dikiş çizgilerinde süreklilik (\(x = 0,\; y \neq 0\)):</strong></p>
      <ul>
        <li>\(y > 0\) sabitken \(x \searrow 0\) için \(\frac{y}{x} \to +\infty \implies \lim_{x \searrow 0}\arctan\!\left(\frac{y}{x}\right) = +\frac{\pi}{2}\), sol tarafta ise \(\frac{\pi}{2} - \arctan(0) = +\frac{\pi}{2}\) (örtüşür!).</li>
        <li>\(y < 0\) sabitken \(x \searrow 0\) için \(\frac{y}{x} \to -\infty \implies \lim_{x \searrow 0}\arctan\!\left(\frac{y}{x}\right) = -\frac{\pi}{2}\), sol tarafta ise \(-\frac{\pi}{2} - \arctan(0) = -\frac{\pi}{2}\) (örtüşür!).</li>
      </ul>
      <p>Böylece tüm kesik düzlem \(G\)'de \(\varphi \in C^1(G)\) ve \(\nabla\varphi(x, y) = \frac{1}{x^2 + y^2}\begin{pmatrix}-y \\ x\end{pmatrix}\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(1 + (y/x)^2 = \frac{x^2+y^2}{x^2}\) ve \(1 + (x/y)^2 = \frac{x^2+y^2}{y^2}\) payda eşitlemelerini açıkça göstererek \(x^2\) ve \(y^2\) sadeleşmelerinin nasıl aynı gradyanı verdiğini ve dikiş çizgisinin pürüzsüz birleştiğini kanıtladık.</div>
    </div>
  </div>

  <!-- LIVE LAB MOUNT -->
  <div id="lab-hm3-stokes2d" class="lab-mount"></div>

  <div class="trap-box">
    <div class="trap-title">Kap. 4'ün 3 Büyük Klausur Tuzağı</div>
    <ol>
      <li><strong>Sınır yönü ters verilmişse eksi koy!</strong> Soru \(\partial D\)'yi <em>saat yönünde (CW)</em> verip dış çizgi integralini istiyorsa, 2D Stokes sonucu \(-\int_D \operatorname{rot}\mathbf{F}\,dx\,dy\) olur!</li>
      <li><strong>Delik varsa Stokes'u körü körüne uygulama!</strong> Eğer vektör alanı \(\mathbf{F}\) bölgenin içindeki bir noktada tekilse (ör. \((0,0)\)'da \(1/(x^2+y^2)\)), o noktayı küçük bir delikle kesip çıkarman gerekir — bu durumda \(\partial D\) iki çemberden oluşur (dış CCW + iç CW)!</li>
      <li><strong>Planimeter'deki \(\frac{1}{2}\) katsayısını unutma!</strong> \(\int_{\partial D} (x\,dy - y\,dx)\) alanı değil, alanın <strong>2 katını</strong> verir (\(\operatorname{rot}(-y, x)^T = 1 - (-1) = 2\))!</li>
    </ol>
  </div>
</div>

<!-- 6. REZEPT + 1-TO-1 PRACTICE CARDS -->
<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 1 (Kap. 4.1): Kapalı Eğri İntegralini 2D Stokes (Green) İle Çözme — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Kapalı bir poligon, üçgen, daire veya elips boyunca \(\oint_{\partial D} (P\,dx + Q\,dy)\) sorulur ve özellikle \(P\) içinde korkutucu bir \(x\)-fonksiyonu (ör. \(e^{x^3}\)) ile \(Q\) içinde korkutucu bir \(y\)-fonksiyonu (ör. \(\cos(y^2)\)) bulunur.</p>
  <ol>
    <li><strong>Koşul &amp; Yön Kontrolü:</strong> \(\mathbf{F} \in C^1\) tüm \(D\) içinde (deliksiz!) geçerli mi? Eğri pozitif (CCW) mi, negatif (CW) mi? Negatifse öne eksi koy.</li>
    <li><strong>2D Rotasyonu Hesapla:</strong> \(\operatorname{rot}\mathbf{F} = \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\). Korkutucu saf \(x\)-terimleri \(P\)'de, saf \(y\)-terimleri \(Q\)'da sıfırlanır!</li>
    <li><strong>Normalbereich İntegralini Çöz:</strong> Kap. 3.5 yöntemleriyle \(\iint_D \operatorname{rot}\mathbf{F}\,dx\,dy\) hesapla ve el ile sağlama yap.</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik 4.1 — Üçgen Çevresinde Green Formülü ile Çizgi İntegrali</div>
    <span class="badge purple">1'e 1 Uygulama • 2D Stokes / Green</span>
  </div>
  <p>\(D \subset \mathbb{R}^2\), köşeleri \((0, 0)\), \((2, 0)\) ve \((2, 2)\) olan kapalı üçgen olsun. \(\partial D\) pozitif (saat yönünün tersi) yönlendirilmiş üçgen sınırı olmak üzere şu çizgi integralini hesaplayınız:</p>
  \[ I = \oint_{\partial D} \Bigl(\bigl(e^{x^3} - y^2\bigr)\,dx + \bigl(2xy + x^2 + \cos(y^2)\bigr)\,dy\Bigr). \]
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Doğrudan parametrizasyon yaparsan \(\int e^{x^3}\,dx\) ve \(\int \cos(y^2)\,dy\) elemanter değildir! \(\mathbf{F}\) tüm \(\mathbb{R}^2\)'de \(C^1\) olduğu için Satz 4.3 (düzlemde Stokes teoremi: \(\iint_D \operatorname{rot}\mathbf{F}\,dx\,dy = \oint_{\partial D} \mathbf{F}\cdot d\mathbf{x}\)) / Bem 4.4 (Green) uygula.</div>
  <div class="hint-panel" data-hint-panel="2">\(P(x,y) = e^{x^3} - y^2 \implies \frac{\partial P}{\partial y} = -2y\) ve \(Q(x,y) = 2xy + x^2 + \cos(y^2) \implies \frac{\partial Q}{\partial x} = 2y + 2x\). Farkları \(\operatorname{rot}\mathbf{F} = 2x + 4y\) olur!</div>
  <div class="hint-panel" data-hint-panel="3">Üçgen \(D = \{(x,y) : 0 \le x \le 2,\; 0 \le y \le x\}\) (Typ II). İç \(y\)-integrali \(4x^2\) verir; sonuç \(I = \frac{32}{3}\).</div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Adım 1 (Koşullar):</strong> \(P(x,y) = e^{x^3} - y^2\) ve \(Q(x,y) = 2xy + x^2 + \cos(y^2)\) tüm \(\mathbb{R}^2\)'de \(C^\infty\)'dur, \(D\) düzenli bölgedir ve \(\partial D\) pozitif (CCW) yönlüdür. Bemerkung 4.4 (Greensche Formel) geçerlidir.</p>
      <p><strong>Adım 2 (\(\operatorname{rot}\mathbf{F}\) Hesabı):</strong> Kısmi türevlerde \(\cos(y^2)\) ifadesi \(x\)'e göre sabit, \(e^{x^3}\) ifadesi \(y\)'ye göre sabit olduğundan türevleri sıfırlanır:</p>
      \[ \begin{aligned} \frac{\partial Q}{\partial x} &= \frac{\partial}{\partial x}\Bigl(2xy + x^2 + \cos(y^2)\Bigr) = 2y + 2x + 0 = 2x + 2y, \\ \frac{\partial P}{\partial y} &= \frac{\partial}{\partial y}\Bigl(e^{x^3} - y^2\Bigr) = 0 - 2y = -2y, \\ \operatorname{rot}\mathbf{F} &= \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = (2x + 2y) - (-2y) = 2x + 2y + 2y = 2x + 4y. \end{aligned} \]
      <p><strong>Adım 3 (Üçgen Sınırları — Typ II):</strong> Alt kenar \((0,0) \to (2,0)\) üzerinde \(y = 0\), sağ dikey kenar \((2,0) \to (2,2)\) üzerinde \(x = 2\), hipotenüs \((0,0) \to (2,2)\) doğrusunun eğimi \(m = \frac{2 - 0}{2 - 0} = 1 \implies y = x\). Dolayısıyla \(D = \{(x, y) : 0 \le x \le 2,\; 0 \le y \le x\}\).</p>
      <p><strong>Adım 4 (Çift İntegral — İçten Dışa):</strong> Önce \(x\) sabit tutularak \(y\)'ye göre integre edilir (\(\int 2x\,dy = 2xy\) ve \(\int 4y\,dy = 4\cdot\frac{y^2}{2} = 2y^2\)):</p>
      \[ \begin{aligned} I &= \int_0^2 \left(\int_0^x (2x + 4y)\,dy\right)dx = \int_0^2 \Bigl[2xy + 2y^2\Bigr]_{y=0}^{y=x}\,dx \\ &= \int_0^2 \Bigl(\bigl(2x\cdot x + 2x^2\bigr) - (0 + 0)\Bigr)\,dx = \int_0^2 \bigl(2x^2 + 2x^2\bigr)\,dx \\ &= \int_0^2 4x^2\,dx = \left[4\cdot\frac{x^3}{3}\right]_{x=0}^{x=2} = \frac{4}{3}\bigl(2^3 - 0^3\bigr) = \frac{4 \cdot 8}{3} = \frac{32}{3}. \end{aligned} \]
      <p><strong>El İle Sağlama:</strong> Üçgenin alanı \(|D| = \frac{2 \cdot 2}{2} = 2\) ve ağırlık merkezi \((\bar{x}, \bar{y}) = \left(\frac{0+2+2}{3}, \frac{0+0+2}{3}\right) = \left(\frac{4}{3}, \frac{2}{3}\right)\). Lineer bir fonksiyonun üçgen üzerindeki integrali alan çarpı ağırlık merkezindeki değerdir: \(2 \cdot \left(2\cdot\frac{4}{3} + 4\cdot\frac{2}{3}\right) = 2 \cdot \left(\frac{8}{3} + \frac{8}{3}\right) = 2 \cdot \frac{16}{3} = \frac{32}{3}\)! Tam doğrulama!</p>
    </div>
  </details>
</div>

<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 2 (Kap. 4.1): 2D Gauß Teoremi ile Halka/Bölge Akı Hesabı — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Kapalı (hatta delikli!) bir bölgenin sınırından dışarı çıkan akı \(\int_{\partial D} \mathbf{F} \cdot \mathbf{\nu}\,ds\) sorulur.</p>
  <ol>
    <li><strong>Normal Yönünü Kontrol Et:</strong> \(\mathbf{\nu}\) bölgenin dışına mı bakıyor? (Halka bölgesinde dış çemberde dışarı, iç delik çemberinde merkeze — yani yine bölgenin dışına! — bakar.)</li>
    <li><strong>Divergenzi Hesapla:</strong> \(\operatorname{div}\mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y}\).</li>
    <li><strong>Satz 4.7 (düzlemde Gauß (diverjans) teoremi: \(\iint_D \operatorname{div}\mathbf{F}\,d\mathbf{x} = \oint_{\partial D} \mathbf{F}\cdot\mathbf{\nu}\,ds\)) Uygula:</strong> \(\int_{\partial D} \mathbf{F}\cdot\mathbf{\nu}\,ds = \iint_D \operatorname{div}\mathbf{F}\,dx\,dy\). Eğer \(\operatorname{div}\mathbf{F} = c\) sabitse sonuç tek satırda \(c \cdot |D|\) çıkar!</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik 4.2 — Halka Bölgesinde 2D Gauß Akı Hesabı</div>
    <span class="badge purple">1'e 1 Uygulama • 2D Gauß</span>
  </div>
  <p>\(D = \{(x, y) \in \mathbb{R}^2 : 1 \le x^2 + y^2 \le 9\}\) halka bölgesi ve \(\mathbf{F}(x, y) = \begin{pmatrix} 3x + \cos(y^2) \\ 2y - \sin(x^3) \end{pmatrix}\) vektör alanı veriliyor. \(\mathbf{\nu}\) dışa bakan birim normal olmak üzere, tüm sınır \(\partial D\) (hem dış \(R=3\) hem iç \(r=1\) çemberi!) boyunca toplam akıyı \(\int_{\partial D} \mathbf{F} \cdot \mathbf{\nu}\,ds\) hesaplayınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">\(\mathbf{F}\) tüm \(\mathbb{R}^2\)'de (dolayısıyla \(D\) halka bölgesinin bir komşuluğunda) \(C^1\)'dir ve \(D\) bir regulärer Bereich'tir.</div>
  <div class="hint-panel" data-hint-panel="2">Satz 4.7 (2D Gauß) uygula: \(\operatorname{div}\mathbf{F} = \frac{\partial}{\partial x}(3x + \cos(y^2)) + \frac{\partial}{\partial y}(2y - \sin(x^3)) = 3 + 2 = 5\).</div>
  <div class="hint-panel" data-hint-panel="3">Halka alanı \(|D| = \pi(3^2 - 1^2) = 8\pi\) olduğundan toplam akı \(5 \cdot 8\pi = 40\pi\) çıkar!</div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Adım 1 (Divergenz):</strong> \(\cos(y^2)\) terimi yalnızca \(y\)'ye bağlı olduğu için \(x\)'e göre türevi \(0\), \(\sin(x^3)\) terimi yalnızca \(x\)'e bağlı olduğu için \(y\)'ye göre türevi \(0\)'dır:</p>
      \[ \begin{aligned} \frac{\partial F_1}{\partial x} &= \frac{\partial}{\partial x}\Bigl(3x + \cos(y^2)\Bigr) = 3 + 0 = 3, \\ \frac{\partial F_2}{\partial y} &= \frac{\partial}{\partial y}\Bigl(2y - \sin(x^3)\Bigr) = 2 - 0 = 2, \\ \operatorname{div}\mathbf{F}(x, y) &= \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} = 3 + 2 = 5. \end{aligned} \]
      <p><strong>Adım 2 (Satz 4.7 — 2D Gauß):</strong> Sabit \(5\) çarpanı integral dışına alınır ve \(\int_D 1\,dx\,dy = |D|\) (bölgenin alanı) kullanılır:</p>
      \[ \int_{\partial D} \mathbf{F}\cdot\mathbf{\nu}\,ds = \int_D \operatorname{div}\mathbf{F}(x, y)\,dx\,dy = \int_D 5\,dx\,dy = 5\int_D 1\,dx\,dy = 5\,|D|. \]
      <p><strong>Adım 3 (Halka Alanı ve Toplam Akı):</strong> \(1 \le x^2 + y^2 \le 9\) eşitsizliğinden dış yarıçap \(R = \sqrt{9} = 3\), iç yarıçap \(r = \sqrt{1} = 1\)'dir. Büyük diskten küçük diski çıkaralım:</p>
      \[ \begin{aligned} |D| &= \pi R^2 - \pi r^2 = \pi \cdot 3^2 - \pi \cdot 1^2 = 9\pi - \pi = 8\pi, \\ \int_{\partial D} \mathbf{F}\cdot\mathbf{\nu}\,ds &= 5 \cdot 8\pi = 40\pi. \end{aligned} \]
      <p><strong>Önemli Kontrol:</strong> Bu \(40\pi\) değeri, dış çemberden dışarı çıkan akı (\(\mathbf{\nu}_{\text{dış}} = +\hat{\mathbf{e}}_r\)) ile iç çemberden deliğe doğru çıkan akının (\(\mathbf{\nu}_{\text{iç}} = -\hat{\mathbf{e}}_r\)) <em>toplamıdır</em>! (Halkada dış çember CCW, iç çember CW olduğundan her iki çemberde de \(\mathbf{\tau} = \mathbf{\nu}^\perp\) kuralı otomatik olarak dış normali doğru yönde verir; 2D Gauß sayesinde karmaşık \(\cos(y^2)\) ve \(\sin(x^3)\) terimlerini iki çember üzerinde ayrı ayrı parametrize etmekten tamamen kurtulduk!)</p>
    </div>
  </details>
</div>

<!-- 7. MINI QUIZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">✓ Anlama Kontrolü — Mini Quiz (Kap. 4)</div>
    </div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q">1) \(D = \{1 \le x^2 + y^2 \le 4\}\) halka bölgesinin <strong>pozitif yönlendirilmiş</strong> sınırı \(\partial D\) nasıl taranır (Beispiel 4.2: Daire & Halka Yönü)?</div>
    <button type="button" class="mq-opt" data-idx="0">A) Hem dış çember hem iç çember saat yönünün tersine (CCW).</button>
    <button type="button" class="mq-opt" data-idx="1">B) Dış çember saat yönünün tersine (CCW), iç çember saat yönünde (CW).</button>
    <button type="button" class="mq-opt" data-idx="2">C) Dış çember saat yönünde (CW), iç çember saat yönünün tersine (CCW).</button>
    <button type="button" class="mq-opt" data-idx="3">D) Yönlendirme önemli değildir, çünkü 2D Stokes yön bağımsızdır.</button>
    <div class="mq-fb" data-fb-correct="Mükemmel! Sol el kuralı: halkanın içi her zaman yürüyüş yönünün solunda kalmalıdır. Bu da dış sınırda CCW, iç delik sınırında CW gerektirir." data-fb-wrong="Sol el kuralını uygula: İç çember boyunca yürürken halkanın kendisinin (deliğin değil, halka gövdesinin!) sol elinde kalması için saat yönünde (CW) dönmen gerekir; dış çemberde ise CCW!"></div>
  </div>

  <div class="mini-quiz" data-ans="2">
    <div class="mq-q">2) Satz 4.10'a (2B 2. Hauptsatz) göre hangi bölgede \(\operatorname{rot}\mathbf{F} = 0\) koşulu \(\mathbf{F}\)'nin konservatif olmasını <strong>kesin olarak garanti eder</strong>?</div>
    <button type="button" class="mq-opt" data-idx="0">A) Delinmiş düzlem \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) Halka bölgesi \(\{1 < x^2 + y^2 < 4\}\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) Kesik düzlem (geschlitzte Ebene) \(\mathbb{R}^2 \setminus \{(x, 0) : x \le 0\}\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) İki deliği olan düzlem \(\mathbb{R}^2 \setminus \{(-1,0), (1,0)\}\)</button>
    <div class="mq-fb" data-fb-correct="Doğru! Kesik düzlemde orijini saran hiçbir kapalı eğri çizilemez; dolayısıyla basit bağlantılıdır (einfach zusammenhängend) ve Satz 4.10 (düzlemde 2. Temel Teorem: basit bağlantılı G⊂ℝ²'de F konservatif ⇔ rot F = 0) doğrudan uygulanır." data-fb-wrong="Satz 4.10'un ana şartı bölgenin 2D'de basit bağlantılı (deliksiz) olmasıdır! Delinmiş düzlem, halka ve iki delikli düzlemde deliği saran kapalı eğriler içeride kalan bir alt bölgeyi çevrelemez; oysa kesik düzlem basit bağlantılıdır."></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-hm3-k4-stokes" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
