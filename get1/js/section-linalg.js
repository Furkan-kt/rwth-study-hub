window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION: LINEARE ALGEBRA I — VEKTOREN (G1 M2 V1.1 Folie 1–17 & 36)
============================================================================ */
window.SECTIONS['sec-linalg-vec'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📐 G1 M2 V1.1 • Folie 1–17 & 36</span>
    <span class="hero-tag">➡️ Vektörler, Skalarprodukt, Kreuzprodukt</span>
    <span class="hero-tag">⚡ Devre → Matris Köprüsü</span>
  </div>
  <h1>Lineare Algebra I — Vektoren (Vektörler) & Devre Girişi</h1>
  <p><code>G1 M2 V1.1</code> PDF'indeki ilk 17 slayt ve Folie 36 (Kochrezept) eksiksiz anlatılır: paralel devrenin 3×3 matris formuna dönüştürülmesi, vektör uzunluğu, birim vektör, toplama/çıkarma geometrisi, skaler çarpım (açı), 3D vektörel çarpım (Merkregel) ve slayttaki tüm örnek çözümler.</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Lineer Cebir Elektroteknikte Neden Lazım? + Paralel Devre Örneği</div>
    </div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">G1 M2 • Folie 1–5</span>
      <button class="done-toggle" data-done="sec-linalg-vec">☐ Tamamlandı</button>
    </div>
  </div>

  <p><strong>3 Ana Kullanım Alanı (Folie 2):</strong> (1) <em>Elektrik ağlarını çözmek</em> (Kirchhoff yasaları doğrudan lineer denklem sistemleri verir), (2) <em>Sinyal & görüntü işleme / haberleşme</em>, (3) <em>Teknik sistemlerin modellenmesi ve optimizasyonu</em> (özdeğerler, kontrol teorisi).</p>

  <div class="grid-3" style="margin:12px 0">
    <div class="formula-box"><strong>Skalar (Folie 4):</strong> Sadece büyüklük (sayı). Örn: Sıcaklık, Gerilim \(U\), Direnç \(R\).</div>
    <div class="formula-box"><strong>Vektor (Folie 4):</strong> Büyüklük + Yön (<em>Stärke plus Richtung</em>). Örn: Hız, Kuvvet \(\vec{F}\), Elektrik Alanı \(\vec{E}\).</div>
    <div class="formula-box"><strong>Matrix (Folie 4):</strong> Lineer dönüşümler ve çok bilinmeyenli denklem sistemleri (\(A\vec{x}=\vec{b}\)).</div>
  </div>

  <h3>Folie 3: Basit Devre Örneği — Kirchhoff'tan Matrise Tam Türetme!</h3>
  <div class="diagram-box">
    <svg viewBox="0 0 560 175" width="520" height="162" xmlns="http://www.w3.org/2000/svg">
      <!-- Circuit rails -->
      <line x1="65" y1="30" x2="495" y2="30" stroke="#152238" stroke-width="2.2"/>
      <line x1="65" y1="145" x2="495" y2="145" stroke="#152238" stroke-width="2.2"/>
      <!-- Battery left -->
      <line x1="65" y1="30" x2="65" y2="78" stroke="#152238" stroke-width="2.2"/>
      <line x1="48" y1="78" x2="82" y2="78" stroke="#152238" stroke-width="3"/>
      <line x1="56" y1="90" x2="74" y2="90" stroke="#152238" stroke-width="4"/>
      <line x1="65" y1="90" x2="65" y2="145" stroke="#152238" stroke-width="2.2"/>
      <text x="12" y="88" font-size="12" font-weight="700" fill="#152238">U=10V</text>
      <text x="48" y="70" font-size="13" font-weight="800" fill="#dc2626">+</text>
      <text x="48" y="106" font-size="14" font-weight="800" fill="#00549f">−</text>
      <!-- I0 arrow -->
      <line x1="100" y1="20" x2="145" y2="20" stroke="#00549f" stroke-width="2.2"/>
      <polygon points="145,20 137,16 137,24" fill="#00549f"/>
      <text x="122" y="13" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00549f">I₀</text>

      <!-- R1 branch -->
      <line x1="210" y1="30" x2="210" y2="62" stroke="#152238" stroke-width="2.2"/>
      <rect x="200" y="62" width="20" height="48" fill="#dbeafe" stroke="#152238" stroke-width="2"/>
      <line x1="210" y1="110" x2="210" y2="145" stroke="#152238" stroke-width="2.2"/>
      <line x1="226" y1="40" x2="226" y2="58" stroke="#00549f" stroke-width="2"/>
      <polygon points="226,58 222,50 230,50" fill="#00549f"/>
      <text x="234" y="54" font-size="12" font-weight="700" fill="#00549f">I₁</text>
      <text x="226" y="90" font-size="12" font-weight="700" fill="#152238">R₁ = 2 Ω</text>

      <!-- R2 branch -->
      <line x1="350" y1="30" x2="350" y2="62" stroke="#152238" stroke-width="2.2"/>
      <rect x="340" y="62" width="20" height="48" fill="#dcfce7" stroke="#152238" stroke-width="2"/>
      <line x1="350" y1="110" x2="350" y2="145" stroke="#152238" stroke-width="2.2"/>
      <line x1="366" y1="40" x2="366" y2="58" stroke="#00549f" stroke-width="2"/>
      <polygon points="366,58 362,50 370,50" fill="#00549f"/>
      <text x="374" y="54" font-size="12" font-weight="700" fill="#00549f">I₂</text>
      <text x="366" y="90" font-size="12" font-weight="700" fill="#152238">R₂ = 4 Ω</text>

      <!-- R3 branch -->
      <line x1="495" y1="30" x2="495" y2="62" stroke="#152238" stroke-width="2.2"/>
      <rect x="485" y="62" width="20" height="48" fill="#ffedd5" stroke="#152238" stroke-width="2"/>
      <line x1="495" y1="110" x2="495" y2="145" stroke="#152238" stroke-width="2.2"/>
      <line x1="511" y1="40" x2="511" y2="58" stroke="#00549f" stroke-width="2"/>
      <polygon points="511,58 507,50 515,50" fill="#00549f"/>
      <text x="519" y="54" font-size="12" font-weight="700" fill="#00549f">I₃</text>
      <text x="511" y="90" font-size="12" font-weight="700" fill="#152238">R₃ = 6 Ω</text>
    </svg>
    <div class="diagram-caption">G1 M2 Folie 3 Devresi: 3 paralel direnç, 4 akım (I₀, I₁, I₂, I₃). I₃ düğüm kuralıyla yok edilip 3×3 matris kurulur.</div>
  </div>

  <div class="formula-box">
    <ul>
      <li><strong>Knotenregel (KCL):</strong> \(I_1 + I_2 + I_3 = I_0 \;\Longrightarrow\; I_3 = I_0 - I_1 - I_2\)</li>
      <li><strong>1. Maschenregel (KVL):</strong> \(I_1 \cdot 2\,\Omega = 10\,\text{V}\)</li>
      <li><strong>2. Maschenregel (KVL):</strong> \(I_2 \cdot 4\,\Omega - I_3 \cdot 6\,\Omega = 0\,\text{V}\)</li>
      <li><strong>3. Maschenregel (KVL):</strong> \(I_1 \cdot 2\,\Omega - I_2 \cdot 4\,\Omega = 0\,\text{V}\)</li>
      <li><strong>KCL'yi 2. Masche'ye yerleştir:</strong>
        \[ I_2 \cdot 4\,\Omega - (I_0 - I_1 - I_2)\cdot 6\,\Omega = 0 \;\Longrightarrow\; -6\,\Omega\cdot I_0 + 6\,\Omega\cdot I_1 + 10\,\Omega\cdot I_2 = 0\,\text{V} \]
      </li>
    </ul>
    <strong>Matris Yazılışı (Sütun sırası: \(I_0, I_1, I_2\)):</strong>
    \[
      \begin{bmatrix} 0 & 2\,\Omega & 0 \\ -6\,\Omega & 6\,\Omega & 10\,\Omega \\ 0 & 2\,\Omega & -4\,\Omega \end{bmatrix}
      \begin{bmatrix} I_0 \\ I_1 \\ I_2 \end{bmatrix}
      = \begin{bmatrix} 10\,\text{V} \\ 0 \\ 0 \end{bmatrix}
    \]
    <strong>Adım Adım Çözüm:</strong>
    <ol>
      <li>1. Satır: \(2\,\Omega \cdot I_1 = 10\,\text{V} \Rightarrow \mathbf{I_1 = 5\,\text{A}}\).</li>
      <li>3. Satır: \(2\,\Omega\cdot(5\,\text{A}) - 4\,\Omega\cdot I_2 = 0 \Rightarrow 4I_2 = 10 \Rightarrow \mathbf{I_2 = 2{,}5\,\text{A}}\).</li>
      <li>2. Satır: \(-6I_0 + 6(5) + 10(2{,}5) = 0 \Rightarrow 6I_0 = 55 \Rightarrow \mathbf{I_0 = \frac{55}{6}\,\text{A} \approx 9{,}1667\,\text{A}}\).</li>
      <li>Geri yerine koyma: \(\mathbf{I_3 = I_0 - I_1 - I_2 = \frac{55}{6} - 5 - 2{,}5 = \frac{10}{6}\,\text{A} \approx 1{,}667\,\text{A}}\) <em>(Slayttaki \(I_{33}\) ufak bir yazım hatasıdır, doğrusu \(I_3\)'tür!)</em>.</li>
      <li><strong>Probe (Sağlama — Eşdeğer Direnç):</strong>
        \(\frac{1}{R_{\text{ges}}} = \frac{1}{2\,\Omega} + \frac{1}{4\,\Omega} + \frac{1}{6\,\Omega} = \frac{6+3+2}{12\,\Omega} = \frac{11}{12\,\Omega} \Rightarrow R_{\text{ges}} = \frac{12}{11}\,\Omega \approx 1{,}091\,\Omega \Rightarrow I_0 = \frac{10\,\text{V}}{12/11\,\Omega} = 9{,}1667\,\text{A}\) ✓!
      </li>
    </ol>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Vektör Tanımı, Betrag, Einheitsvektor, Toplama & Çıkarma</div>
    </div>
    <span class="slide-badge">G1 M2 • Folie 6–11</span>
  </div>

  <div class="formula-box">
    <strong>Spaltenvektor (Sütun) & Zeilenvektor (Satır) (Folie 7):</strong>
    \[ \vec{v} = \begin{pmatrix} v_1 \\ v_2 \\ v_3 \end{pmatrix} \in \mathbb{R}^3 \quad (\text{Spaltenvektor}), \qquad \vec{v}^T = \begin{pmatrix} v_1 & v_2 & v_3 \end{pmatrix} \in \mathbb{R}^3 \quad (\text{Zeilenvektor}) \]
    <strong>Betrag (Uzunluk / Norm) & Einheitsvektor (Birim Vektör, uzunluğu = 1) (Folie 8):</strong>
    \[ |\vec{v}| = \sqrt{v_1^2 + v_2^2 + \dots + v_n^2}, \qquad \vec{e}_v = \frac{\vec{v}}{|\vec{v}|} \quad (\text{sadece } \vec{v} \neq \vec{0}\text{ için!}) \]
    <em>Folie 7–8 Grafiği Örneği:</em> \(\vec{v} = \begin{pmatrix}3\\2\end{pmatrix} \implies |\vec{v}| = \sqrt{3^2+2^2} = \sqrt{13} \approx 3{,}61\), \(\vec{e}_v = \frac{1}{\sqrt{13}}\begin{pmatrix}3\\2\end{pmatrix} \approx \begin{pmatrix}0{,}832\\0{,}555\end{pmatrix}\).
  </div>

  <div class="formula-box">
    <strong>Toplama ve Çıkarma (Folie 10–11):</strong> Yalnızca <strong>aynı boyuttaki</strong> vektörlerde bileşen bileşen yapılır!
    \[ \vec{a} + \vec{b} = \begin{pmatrix} a_1+b_1 \\ a_2+b_2 \\ \vdots \\ a_n+b_n \end{pmatrix} = \vec{b} + \vec{a} \quad (\textbf{kommutativ!}) \]
    \[ \vec{a} - \vec{b} = \begin{pmatrix} a_1-b_1 \\ \vdots \\ a_n-b_n \end{pmatrix} \;\neq\; \vec{b} - \vec{a} = \begin{pmatrix} b_1-a_1 \\ \vdots \\ b_n-a_n \end{pmatrix} = -(\vec{a}-\vec{b}) \quad (\textbf{NICHT kommutativ!}) \]
  </div>

  <!-- Folie 10 & 11 SVG Visual -->
  <div class="diagram-box">
    <svg viewBox="0 0 680 230" width="640" height="216" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="vB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#00549f"/></marker>
        <marker id="vG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#15803d"/></marker>
        <marker id="vO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#d97706"/></marker>
      </defs>
      <!-- Left: Addition (Folie 10: a=(3,2), b=(1,3), a+b=(4,5)) -->
      <rect x="10" y="10" width="315" height="210" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="167" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="#152238">Folie 10: Toplama (Kommutativ: a+b = b+a)</text>
      <line x1="50" y1="195" x2="295" y2="195" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="75" y1="45" x2="75" y2="205" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Origin (75,195), scale=30px/unit -> a=(3,2)=(165,135), b=(1,3)=(105,105), a+b=(4,5)=(195,45) -->
      <line x1="75" y1="195" x2="165" y2="135" stroke="#00549f" stroke-width="2.6" marker-end="url(#vB)"/>
      <line x1="75" y1="195" x2="105" y2="105" stroke="#15803d" stroke-width="2.6" marker-end="url(#vG)"/>
      <line x1="165" y1="135" x2="195" y2="45" stroke="#15803d" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="105" y1="105" x2="195" y2="45" stroke="#00549f" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="75" y1="195" x2="195" y2="45" stroke="#d97706" stroke-width="3" marker-end="url(#vO)"/>
      <text x="130" y="176" font-size="12" font-weight="700" fill="#00549f">a = (3,2)ᵀ</text>
      <text x="78" y="135" font-size="12" font-weight="700" fill="#15803d">b</text>
      <text x="195" y="64" font-size="12" font-weight="800" fill="#d97706">a + b = (4,5)ᵀ</text>

      <!-- Right: Subtraction (Folie 11: a=(3,2), b=(1,4), a-b=(2,-2), b-a=(-2,2)) -->
      <rect x="345" y="10" width="325" height="210" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="507" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="#152238">Folie 11: Çıkarma (a−b ≠ b−a, zıt yönlü!)</text>
      <line x1="370" y1="145" x2="650" y2="145" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="505" y1="45" x2="505" y2="210" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Origin (505,145), scale=22px/unit -> a=(3,2)=(571,101), b=(1,4)=(527,57), a-b=(2,-2)=(549,189), b-a=(-2,2)=(461,101) -->
      <line x1="505" y1="145" x2="571" y2="101" stroke="#00549f" stroke-width="2.4" marker-end="url(#vB)"/>
      <line x1="505" y1="145" x2="527" y2="57" stroke="#15803d" stroke-width="2.4" marker-end="url(#vG)"/>
      <line x1="505" y1="145" x2="549" y2="189" stroke="#d97706" stroke-width="2.8" marker-end="url(#vO)"/>
      <line x1="505" y1="145" x2="461" y2="101" stroke="#dc2626" stroke-width="2.8" marker-end="url(#vO)"/>
      <text x="576" y="103" font-size="12" font-weight="700" fill="#00549f">a=(3,2)ᵀ</text>
      <text x="533" y="65" font-size="12" font-weight="700" fill="#15803d">b=(1,4)ᵀ</text>
      <text x="553" y="195" font-size="11.5" font-weight="800" fill="#d97706">a−b=(2,−2)ᵀ</text>
      <text x="380" y="96" font-size="11.5" font-weight="800" fill="#dc2626">b−a=(−2,2)ᵀ</text>
    </svg>
    <div class="diagram-caption">Folie 10 & 11 Geometrisi: Toplama paralelkenar köşegenidir (sıra önemli değil). Çıkarmada a−b ile b−a aynı uzunlukta ama TAM ZIT YÖNLÜDÜR!</div>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Skalarprodukt (İç Çarpım), Kreuzprodukt (\(\mathbb{R}^3\)) & Linearkombination</div>
    </div>
    <span class="slide-badge">G1 M2 • Folie 12–17 & 36</span>
  </div>

  <div class="formula-box">
    <h4>Skalarprodukt — İki Vektör Arasındaki Açı (Folie 12)</h4>
    \[ \vec{a}\cdot\vec{b} = a_1 b_1 + a_2 b_2 + \dots + a_n b_n = |\vec{a}|\cdot|\vec{b}|\cdot\cos(\varphi) \;\Longrightarrow\; \varphi = \cos^{-1}\!\left(\frac{\vec{a}\cdot\vec{b}}{|\vec{a}|\cdot|\vec{b}|}\right) \]
    <ul>
      <li>Sonuç bir <strong>skalerdir</strong> (tek sayı!).</li>
      <li>\(\vec{a}\cdot\vec{b} > 0 \Longleftrightarrow\) <strong>Dar açı</strong> (spitzer Winkel, \(0^\circ \le \varphi < 90^\circ\)). <em>(Folie 12 Grafiği: \(\vec{a}=(5,2)^T, \vec{b}=(1,5)^T \Rightarrow \vec{a}\cdot\vec{b}=5+10=15 > 0\), \(\theta = 56{,}9^\circ\).)</em></li>
      <li>\(\vec{a}\cdot\vec{b} = 0 \Longleftrightarrow\) <strong>Dik / Ortogonal</strong> (\(\varphi = 90^\circ\))! <em>(Sınavda "diklik testi" olarak çok sorulur!)</em></li>
      <li>\(\vec{a}\cdot\vec{b} < 0 \Longleftrightarrow\) <strong>Geniş açı</strong> (stumpfer Winkel, \(90^\circ < \varphi \le 180^\circ\)).</li>
    </ul>
  </div>

  <div class="formula-box">
    <h4>Kreuzprodukt in \(\mathbb{R}^3\) — Vektörel Çarpım (Folie 13 & 36)</h4>
    Yalnızca <strong>3 boyutlu</strong> vektörler için tanımlıdır! Sonuç, hem \(\vec{a}\)'ya hem \(\vec{b}\)'ye <strong>DİK</strong> olan yeni bir 3D vektördür (sağ el kuralı; ET4 elektromanyetik alanlarda çok kullanılır):
    \[ \vec{a} \times \vec{b} = \begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix} \times \begin{pmatrix} b_1 \\ b_2 \\ b_3 \end{pmatrix} = \begin{pmatrix} a_2 b_3 - a_3 b_2 \\ a_3 b_1 - a_1 b_3 \\ a_1 b_2 - a_2 b_1 \end{pmatrix} \]
    <strong>Folie 36 Merkregel (Asla Unutmama Şeması):</strong> İki vektörü alt alta ikişer kez yaz, ilk ve son satırı çiz, arada kalan 3 çapraz çarpımı (mavi \(\searrow\) eksi kırmızı \(\nearrow\)) al!
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 560 170" width="520" height="158" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: Merkregel Folie 36 -->
      <g font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">
        <text x="50" y="24" fill="#94a3b8" text-decoration="line-through">a₁</text>
        <text x="145" y="24" fill="#94a3b8" text-decoration="line-through">b₁</text>
        <text x="50" y="52" fill="#152238">a₂</text><text x="145" y="52" fill="#152238">b₂</text>
        <text x="50" y="80" fill="#152238">a₃</text><text x="145" y="80" fill="#152238">b₃</text>
        <text x="50" y="108" fill="#152238">a₁</text><text x="145" y="108" fill="#152238">b₁</text>
        <text x="50" y="136" fill="#152238">a₂</text><text x="145" y="136" fill="#152238">b₂</text>
        <text x="50" y="162" fill="#94a3b8" text-decoration="line-through">a₃</text>
        <text x="145" y="162" fill="#94a3b8" text-decoration="line-through">b₃</text>
      </g>
      <!-- Crosses -->
      <line x1="76" y1="48" x2="138" y2="75" stroke="#00549f" stroke-width="2.4"/>
      <line x1="76" y1="75" x2="138" y2="48" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="76" y1="77" x2="138" y2="104" stroke="#00549f" stroke-width="2.4"/>
      <line x1="76" y1="104" x2="138" y2="77" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="76" y1="106" x2="138" y2="133" stroke="#00549f" stroke-width="2.4"/>
      <line x1="76" y1="133" x2="138" y2="106" stroke="#dc2626" stroke-width="2.4"/>
      <!-- Arrow -->
      <text x="200" y="95" font-size="22" fill="#00549f" font-weight="800">⇒</text>
      <!-- Result -->
      <path d="M250,30 Q236,90 250,150" fill="none" stroke="#152238" stroke-width="2.2"/>
      <path d="M445,30 Q459,90 445,150" fill="none" stroke="#152238" stroke-width="2.2"/>
      <g font-family="JetBrains Mono, monospace" font-size="14.5" font-weight="700">
        <text x="268" y="60"><tspan fill="#00549f">a₂b₃</tspan> − <tspan fill="#dc2626">a₃b₂</tspan></text>
        <text x="268" y="95"><tspan fill="#00549f">a₃b₁</tspan> − <tspan fill="#dc2626">a₁b₃</tspan></text>
        <text x="268" y="130"><tspan fill="#00549f">a₁b₂</tspan> − <tspan fill="#dc2626">a₂b₁</tspan></text>
      </g>
    </svg>
    <div class="diagram-caption">Folie 36 Kreuzprodukt Merkregel: Her zaman mavi çapraz (sol-üst → sağ-alt) eksi kırmızı çapraz (sol-alt → sağ-üst)! Diklik kontrolü: (a×b)·a = 0 ve (a×b)·b = 0 olmalı!</div>
  </div>

  <div class="formula-box">
    <h4>Linearkombination von Vektoren (Folie 14)</h4>
    \[ \vec{w} = \alpha\vec{a} + \beta\vec{b} \quad (\alpha, \beta \in \mathbb{R}) \]
    Ağırlıklı vektör toplamıdır. Negatif skaler vektörün yönünü tersine çevirir. <em>(Folie 14 Grafiği: \(\vec{a}=(1,2)^T\), \(\vec{b}=(-4,3)^T \Rightarrow 2\vec{a}+\vec{b} = (2,4)^T + (-4,3)^T = (-2,7)^T\).)</em>
  </div>

  <h3>Slayt Örnek Çözümleri (Folie 15–17)</h3>
  <div class="grid-2">
    <div class="step-card">
      <h4 style="margin-top:0">Rechenbeispiel 1 (Folie 15–16)</h4>
      <p>\(\vec{a}=\begin{pmatrix}2\\-1\\3\end{pmatrix},\; \vec{b}=\begin{pmatrix}-4\\5\\1\end{pmatrix}\):</p>
      <ul>
        <li><strong>Toplam:</strong> \(\vec{a}+\vec{b} = \begin{pmatrix}2-4\\-1+5\\3+1\end{pmatrix} = \begin{pmatrix}-2\\4\\4\end{pmatrix}\)</li>
        <li><strong>Skalarprodukt:</strong> \(\vec{a}\cdot\vec{b} = 2(-4) + (-1)(5) + 3(1) = -8 - 5 + 3 = \mathbf{-10}\) <em>(Negatif \(\Rightarrow\) geniş açı!)</em></li>
        <li><strong>Beträge:</strong> \(|\vec{a}|=\sqrt{4+1+9}=\sqrt{14}\approx 3{,}74\); \(|\vec{b}|=\sqrt{16+25+1}=\sqrt{42}\approx 6{,}48\)</li>
        <li><strong>Winkel:</strong> \(\cos\varphi = \frac{-10}{3{,}74\cdot 6{,}48} \approx -0{,}413 \Rightarrow \varphi = \cos^{-1}(-0{,}413) = \mathbf{114{,}4^\circ}\)!</li>
      </ul>
    </div>
    <div class="step-card">
      <h4 style="margin-top:0">Rechenbeispiel 2 (Folie 17)</h4>
      <p>\(\vec{a}=\begin{pmatrix}1\\2\\2\end{pmatrix},\; \vec{b}=\begin{pmatrix}2\\1\\0\end{pmatrix}\) için \(\vec{a}\times\vec{b}\):</p>
      \[ \vec{a}\times\vec{b} = \begin{pmatrix} 2\cdot 0 - 2\cdot 1 \\ 2\cdot 2 - 1\cdot 0 \\ 1\cdot 1 - 2\cdot 2 \end{pmatrix} = \begin{pmatrix} \mathbf{-2} \\ \mathbf{4} \\ \mathbf{-3} \end{pmatrix} \]
      <p><strong>Diklik Sağlaması (Probe!):</strong><br>
      \((\vec{a}\times\vec{b})\cdot\vec{a} = (-2)(1) + 4(2) + (-3)(2) = -2+8-6 = 0\) ✓<br>
      \((\vec{a}\times\vec{b})\cdot\vec{b} = (-2)(2) + 4(1) + (-3)(0) = -4+4+0 = 0\) ✓</p>
    </div>
  </div>
</div>
`;

/* ============================================================================
   SECTION: LINEARE ALGEBRA II — MATRIZEN & DETERMINANTEN (G1 M2 Folie 18–41)
============================================================================ */
window.SECTIONS['sec-linalg-mat'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📐 G1 M2 V1.1 • Folie 18–41</span>
    <span class="hero-tag">📐 G1 Z1 V4 • Folie 14–15</span>
    <span class="hero-tag">🔢 Falk Şeması, Sarrus & Laplace</span>
  </div>
  <h1>Lineare Algebra II — Matrizen, Çarpma, Ters & Determinantlar</h1>
  <p>Matris boyutları, 6×6 pasif direnç devresi ispatı, özel matrisler, çarpım sırası tuzakları, Falk Şeması, 2×2 ters formülü, 3×3 Sarrus ve 4×4 / \(n\times n\) Laplace determinant açılımı — hiçbir slayt ve örnek atlanmadan!</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Matris Tanımı, 6×6 Devre Ağı (Folie 20–21) ve Özel Matrisler</div>
    </div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">G1 M2 • Folie 18–23</span>
      <button class="done-toggle" data-done="sec-linalg-mat">☐ Tamamlandı</button>
    </div>
  </div>

  <div class="formula-box">
    <strong>Matris Boyutu ve İndis Kuralı — "Zeile vor Spalte" (Önce Satır, Sonra Sütun!) (Folie 19):</strong>
    \[ A = \begin{pmatrix} a_{1,1} & a_{1,2} & a_{1,3} \\ a_{2,1} & a_{2,2} & a_{2,3} \end{pmatrix} \in \mathbb{R}^{2\times 3} \quad (m=2\text{ satır},\; n=3\text{ sütun}) \]
    İlk indis \(i\) = satır (Zeile), ikinci indis \(j\) = sütun (Spalte). Lineer denklem sistemi kompakt olarak \(A\vec{x}=\vec{b}\) yazılır (Folie 22): \(A\) katsayılar matrisi, \(\vec{x}\) bilinmeyenler vektörü, \(\vec{b}\) sağ taraf (kaynak/uyarım vektörü).
  </div>

  <h3>Folie 20–21: 6×6 Passives Widerstandsnetzwerk (Tam Analiz & İspat)</h3>
  <p>Slaytta 3 düğüm denklemi (Knoten 1, 2, 3) ve 3 çevre denklemi (Masche 1, 2, 3) tek bir 6×6 matris denkleminde toplanır (boş hücreler <strong>0</strong> demektir!):</p>
  <div class="formula-box">
    \[
      \begin{pmatrix}
        -1 & -1 & 0 & 0 & 0 & -1 \\
        0 & 1 & 1 & -1 & 0 & 0 \\
        0 & 0 & 0 & 1 & 1 & 1 \\
        -R_1 & R_2 & -R_3 & 0 & 0 & 0 \\
        0 & 0 & R_3 & R_4 & -R_5 & 0 \\
        0 & -R_2 & 0 & -R_4 & 0 & R_6
      \end{pmatrix}
      \begin{pmatrix} I_1 \\ I_2 \\ I_3 \\ I_4 \\ I_5 \\ I_6 \end{pmatrix}
      =
      \begin{pmatrix} 0 \\ 0 \\ 0 \\ U_1 \\ U_2 \\ 0 \end{pmatrix}
    \]
    <strong>Folie 21 Özel Durum Doğrulaması (\(R_1=\dots=R_6=R\), \(U_1=5\,\text{V}\), \(U_2=10\,\text{V}\)):</strong><br>
    Verilen çözümler: \(I_1=-\frac{5}{R}\text{ A},\; I_2=\frac{1{,}25}{R}\text{ A},\; I_3=\frac{1{,}25}{R}\text{ A},\; I_4=\frac{2{,}5}{R}\text{ A},\; I_5=-\frac{6{,}25}{R}\text{ A},\; I_6=\frac{3{,}75}{R}\text{ A}\).<br>
    • <em>Knoten 1:</em> \(-(-5) - 1{,}25 - 3{,}75 = 5 - 5 = 0\) ✓ &nbsp;|&nbsp;
    • <em>Knoten 2:</em> \(1{,}25 + 1{,}25 - 2{,}5 = 0\) ✓ &nbsp;|&nbsp;
    • <em>Knoten 3:</em> \(2{,}5 - 6{,}25 + 3{,}75 = 0\) ✓<br>
    • <em>Masche 1:</em> \(-R(-5/R) + R(1{,}25/R) - R(1{,}25/R) = 5\,\text{V} = U_1\) ✓<br>
    • <em>Masche 2:</em> \(R(1{,}25/R) + R(2{,}5/R) - R(-6{,}25/R) = 1{,}25+2{,}5+6{,}25 = 10\,\text{V} = U_2\) ✓<br>
    • <em>Masche 3:</em> \(R(3{,}75/R) - R(2{,}5/R) - R(1{,}25/R) = 0\) ✓!
  </div>

  <h3>Spezielle Matrizen (Folie 23)</h3>
  <div class="grid-3">
    <div class="formula-box"><strong>Nullmatrix:</strong> \(A_0 = \begin{pmatrix}0&0\\0&0\end{pmatrix}\)</div>
    <div class="formula-box"><strong>Einheitsmatrix (\(I\) veya \(E\)):</strong> \(I = \begin{pmatrix}1&0\\0&1\end{pmatrix}\), çarpmanın etkisiz elemanı: \(A\cdot I = I\cdot A = A\).</div>
    <div class="formula-box"><strong>Diagonalmatrix:</strong> Sadece ana köşegen sıfır dışı: \(A_D = \begin{pmatrix}d_{1,1}&0\\0&d_{2,2}\end{pmatrix}\).</div>
  </div>
  <div class="grid-2">
    <div class="formula-box"><strong>Transponierte Matrix (\(A^T\)):</strong> Satırlar \(\leftrightarrow\) Sütunlar yer değiştirir!
      \(A = \begin{pmatrix}a_{1,1}&a_{1,2}&a_{1,3}\\a_{2,1}&a_{2,2}&a_{2,3}\end{pmatrix} \to A^T = \begin{pmatrix}a_{1,1}&a_{2,1}\\a_{1,2}&a_{2,2}\\a_{1,3}&a_{2,3}\end{pmatrix}\) (\(2\times 3 \to 3\times 2\)).
    </div>
    <div class="formula-box"><strong>Symmetrische Matrix:</strong> \(B = B^T\) (Mutlaka <strong>kare</strong> olmalıdır! Birim matris ve kare köşegen matrisler her zaman simetriktir).</div>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Matris İşlemleri, Çarpım Sırası, Falk Şeması & 2×2 Ters (Folie 24–34)</div>
    </div>
    <span class="slide-badge">G1 M2 • Folie 24–34</span>
  </div>

  <div class="grid-2">
    <div class="formula-box">
      <h4>Toplama / Çıkarma (Folie 25)</h4>
      Sadece <strong>aynı boyutta</strong>, eleman eleman \((A\pm B)_{i,j}=a_{i,j}\pm b_{i,j}\):
      \[ \begin{pmatrix}1&2\\3&4\end{pmatrix}+\begin{pmatrix}5&1\\0&-2\end{pmatrix}=\begin{pmatrix}6&3\\3&2\end{pmatrix} \]
      \[ \begin{pmatrix}3&6\\8&1\end{pmatrix}-\begin{pmatrix}2&1\\3&5\end{pmatrix}=\begin{pmatrix}1&5\\5&-4\end{pmatrix} \]
    </div>
    <div class="formula-box">
      <h4>Skalar Çarpım (Folie 26)</h4>
      Her eleman aynı skalerle çarpılır (tüm boyutlarda geçerli):
      \[ 3\cdot\begin{pmatrix}1&-2\\3&0\end{pmatrix}=\begin{pmatrix}3&-6\\9&0\end{pmatrix} \]
    </div>
  </div>

  <div class="formula-box">
    <h4>Matrix-Vektor Çarpımı & Çarpım Sırası Tuzağı (Folie 27–28, 32)</h4>
    <ul>
      <li><strong>Sütun vektör SAĞDAN (\(A\vec{x}\)):</strong> \(A\in\mathbb{R}^{m\times n},\; \vec{x}\in\mathbb{R}^{n\times 1} \Rightarrow A\vec{x}\in\mathbb{R}^{m\times 1}\) (sonuç yine sütun vektör!). Her satır ile \(\vec{x}\)'in skaler çarpımı alınır: \((Ax)_i = \sum_{k=1}^n a_{i,k} x_k\).</li>
      <li><strong>Satır vektör SOLDAN (\(\vec{x}^T A\)):</strong> \(\vec{x}\in\mathbb{R}^{1\times m},\; A\in\mathbb{R}^{m\times n} \Rightarrow \vec{x}A\in\mathbb{R}^{1\times n}\) (sonuç satır vektör!):
        \(\begin{pmatrix}x_1 & x_2\end{pmatrix}\begin{pmatrix}a_{1,1}&a_{1,2}\\a_{2,1}&a_{2,2}\end{pmatrix} = \begin{pmatrix}a_{1,1}x_1+a_{2,1}x_2 & a_{1,2}x_1+a_{2,2}x_2\end{pmatrix}\).
      </li>
      <li><strong>UYARI:</strong> Sütun vektör SOLDAN çarpılamaz (\((n\times 1)\cdot(m\times n)\) tanımsızdır)!</li>
      <li><em>Folie 27 Örnekleri:</em> \(\begin{pmatrix}2&1\\-1&3\end{pmatrix}\begin{pmatrix}4\\2\end{pmatrix}=\begin{pmatrix}10\\2\end{pmatrix}\); \(\begin{pmatrix}4&1\\3&2\\1&8\end{pmatrix}\begin{pmatrix}4\\2\end{pmatrix}=\begin{pmatrix}18\\16\\20\end{pmatrix}\).</li>
      <li><em>Folie 32 Rechenbeispiel 1:</em> \(\begin{pmatrix}4&-2\\3&1\end{pmatrix}\begin{pmatrix}3\\6\end{pmatrix} = \begin{pmatrix}4\cdot 3 - 2\cdot 6\\3\cdot 3 + 1\cdot 6\end{pmatrix} = \begin{pmatrix}0\\15\end{pmatrix}\).</li>
    </ul>
  </div>

  <div class="formula-box">
    <h4>Matrix-Matrix Çarpımı & Falk Şeması (Folie 29–30, 33)</h4>
    <strong>Boyut Kuralı:</strong> \(A_{(m\times \mathbf{n})} \cdot B_{(\mathbf{n}\times p)} = C_{(m\times p)}\) — <strong>İç boyutlar (\(n=n\)) eşit olmalı!</strong> Değişmeli DEĞİLDİR (\(A\cdot B \neq B\cdot A\))! Eleman formülü: \(c_{i,j} = a_{i,1}b_{1,j} + a_{i,2}b_{2,j} + \dots + a_{i,n}b_{n,j}\).<br>
    <em>Folie 29–30 Örneği (\(2\times 3 \cdot 3\times 2 = 2\times 2\)):</em>
    \[ \begin{pmatrix}2&4&-1\\0&9&2\end{pmatrix}\begin{pmatrix}-4&2\\0&1\\3&-2\end{pmatrix} = \begin{pmatrix}2(-4)+4(0)-1(3) & 2(2)+4(1)-1(-2) \\ 0(-4)+9(0)+2(3) & 0(2)+9(1)+2(-2)\end{pmatrix} = \begin{pmatrix}-11&10\\6&5\end{pmatrix} \]
    <em>Folie 33 Rechenbeispiel 2:</em> \(A=\begin{pmatrix}1&2\\3&4\end{pmatrix}, B=\begin{pmatrix}2&0\\-1&5\end{pmatrix} \Rightarrow c_{1,1}=1\cdot 2+2(-1)=0,\; c_{1,2}=1\cdot 0+2\cdot 5=10,\; c_{2,1}=3\cdot 2+4(-1)=2,\; c_{2,2}=3\cdot 0+4\cdot 5=20 \Rightarrow A\cdot B = \begin{pmatrix}0&10\\2&20\end{pmatrix}\).
  </div>

  <div class="formula-box">
    <h4>Ters Matris (\(A^{-1}\)) ve 2×2 Sistem Çözümü (Folie 31 & 34)</h4>
    \(A\cdot A^{-1} = A^{-1}\cdot A = I\). Yalnızca kare ve \(\mathbf{\det(A)\neq 0}\) olan matrislerin tersi vardır!<br>
    <strong>2×2 Hızlı Ters Formülü (Ana köşegen yer değiştirir, yan köşegen eksi alır!):</strong>
    \[ A = \begin{pmatrix}a&b\\c&d\end{pmatrix} \;\Longrightarrow\; A^{-1} = \frac{1}{ad - bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix} \]
    <strong>Denklem Sistemi Çözümü:</strong> \(A\vec{x}=\vec{b} \Rightarrow A^{-1}A\vec{x}=A^{-1}\vec{b} \Rightarrow I\vec{x}=A^{-1}\vec{b} \Rightarrow \mathbf{\vec{x} = A^{-1}\vec{b}}\).<br><br>
    <strong>Folie 34 Rechenbeispiel 3 (Eksiksiz 5 Adım):</strong> \(2x_1+x_2=5,\; -x_1+3x_2=7\)
    <ol>
      <li>Matris formu: \(\begin{pmatrix}2&1\\-1&3\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}5\\7\end{pmatrix}\).</li>
      <li>Determinant: \(\det(A) = 2\cdot 3 - 1\cdot(-1) = 6 + 1 = 7 \neq 0\) (tersi var!).</li>
      <li>Ters matris: \(A^{-1} = \frac{1}{7}\begin{pmatrix}3&-1\\1&2\end{pmatrix}\).</li>
      <li>Çözüm: \(\vec{x} = \frac{1}{7}\begin{pmatrix}3&-1\\1&2\end{pmatrix}\begin{pmatrix}5\\7\end{pmatrix} = \frac{1}{7}\begin{pmatrix}15-7\\5+14\end{pmatrix} = \frac{1}{7}\begin{pmatrix}8\\19\end{pmatrix} \Rightarrow \mathbf{x_1=\frac{8}{7},\; x_2=\frac{19}{7}}\).</li>
      <li>Probe: \(2(\frac{8}{7})+\frac{19}{7}=\frac{35}{7}=5\) ✓ ve \(-\frac{8}{7}+3(\frac{19}{7})=\frac{49}{7}=7\) ✓!</li>
    </ol>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Determinantlar: 2×2, 3×3 Sarrus ve 4×4 / \(n\times n\) Laplace Açılımı</div>
    </div>
    <span class="slide-badge">M2 F.26, 37–41 + Z1 F.14–15</span>
  </div>

  <div class="formula-box">
    <h4>2×2 Determinant (Folie 26, 37 & Z1 F.14)</h4>
    \[ \det\begin{pmatrix}a_{1,1}&a_{1,2}\\a_{2,1}&a_{2,2}\end{pmatrix} = a_{1,1}a_{2,2} - a_{1,2}a_{2,1} \quad\text{Örn (F.26): } \det\begin{pmatrix}5&2\\-1&4\end{pmatrix} = 5\cdot 4 - 2\cdot(-1) = 22 \]
  </div>

  <div class="formula-box">
    <h4>3×3 Determinant — Regel von Sarrus & 1. Satır/Sütun Açılımı (M2 F.37–39 & Z1 F.14)</h4>
    \[
      \det\begin{pmatrix}a_{1,1}&a_{1,2}&a_{1,3}\\a_{2,1}&a_{2,2}&a_{2,3}\\a_{3,1}&a_{3,2}&a_{3,3}\end{pmatrix}
      = \underbrace{a_{1,1}(a_{2,2}a_{3,3}-a_{2,3}a_{3,2})}_{\text{sarı (F.37)}}
      \underbrace{- a_{1,2}(a_{2,1}a_{3,3}-a_{2,3}a_{3,1})}_{\text{yeşil (F.38)}}
      \underbrace{+ a_{1,3}(a_{2,1}a_{3,2}-a_{2,2}a_{3,1})}_{\text{turkuaz (F.39)}}
    \]
    <em>Not (Z1 F.14):</em> Aynı 3×3 determinant 1. sütuna göre de açılabilir: \(a_1\det\begin{pmatrix}b_2&c_2\\b_3&c_3\end{pmatrix} - a_2\det\begin{pmatrix}b_1&c_1\\b_3&c_3\end{pmatrix} + a_3\det\begin{pmatrix}b_1&c_1\\b_2&c_2\end{pmatrix}\).
  </div>

  <div class="formula-box">
    <h4>\(n\times n\) ve 4×4 Determinant — Laplacescher Entwicklungssatz (M2 F.40–41 & Z1 F.15)</h4>
    4×4 matriste Sarrus kuralı (24 terim!) <strong>KULLANILMAZ</strong> (Sarrus sadece 3×3 içindir!). Bunun yerine <strong>Laplace Açılımı</strong> uygulanır:
    \[ \det(A) = \sum_{i=1}^{n} (-1)^{i+j} a_{i,j}\det(A_{i,j}) \quad (\text{sütun } j\text{'ye göre}) \qquad\text{veya}\qquad \det(A) = \sum_{j=1}^{n} (-1)^{i+j} a_{i,j}\det(M_{i,j}) \quad (\text{satır } i\text{'ye göre}) \]
    <strong>4×4 için 1. Satıra Göre Açılım (Folie 40–41):</strong>
    \[ \det(A) = +a_{1,1}\det(M_{1,1}) - a_{1,2}\det(M_{1,2}) + a_{1,3}\det(M_{1,3}) - a_{1,4}\det(M_{1,4}) \]
    Burada \(M_{1,j}\) alt matrisi, <strong>1. satır ve \(j\). sütun silinerek</strong> elde edilen 3×3 matristir:<br>
    \(M_{1,1}=\begin{pmatrix}a_{2,2}&a_{2,3}&a_{2,4}\\a_{3,2}&a_{3,3}&a_{3,4}\\a_{4,2}&a_{4,3}&a_{4,4}\end{pmatrix},\;
    M_{1,2}=\begin{pmatrix}a_{2,1}&a_{2,3}&a_{2,4}\\a_{3,1}&a_{3,3}&a_{3,4}\\a_{4,1}&a_{4,3}&a_{4,4}\end{pmatrix},\;
    M_{1,3}=\begin{pmatrix}a_{2,1}&a_{2,2}&a_{2,4}\\a_{3,1}&a_{3,2}&a_{3,4}\\a_{4,1}&a_{4,2}&a_{4,4}\end{pmatrix},\;
    M_{1,4}=\begin{pmatrix}a_{2,1}&a_{2,2}&a_{2,3}\\a_{3,1}&a_{3,2}&a_{3,3}\\a_{4,1}&a_{4,2}&a_{4,3}\end{pmatrix}\).
  </div>
  <div class="callout warn">
    <div class="callout-title">♟️ Sınav Hızlandırma Tüyosu: En Çok SIFIR İçeren Satır/Sütunu Seç + Satranç Tahtası İşaret Kuralı!</div>
    Her zaman <strong>en fazla 0</strong> barındıran satır veya sütuna göre aç! İşaret faktörü \((-1)^{i+j}\) satranç tahtası gibidir:
    \(\begin{pmatrix}+&-&+&-\\-&+&-&+\\+&-&+&-\\-&+&-&+\end{pmatrix}\). (Bir 4×4 matriste bir sütunda üç tane 0 varsa tek bir 3×3 determinantla iş biter!)
  </div>
</div>
`;

/* ============================================================================
   SECTION: LINEARE ALGEBRA III — GAUSS-JORDAN (G1 Z1 F.1–20 + G1 M2 F.42–46)
============================================================================ */
window.SECTIONS['sec-linalg-gauss'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📐 G1 Z1 V4 • Folie 1–20 Eksiksiz</span>
    <span class="hero-tag">📐 G1 M2 V1.1 • Folie 42–46 Eksiksiz</span>
    <span class="hero-tag">🎛️ İnteraktif 16 Adımlı Gauß-Jordan Görselleştirici</span>
  </div>
  <h1>Lineare Algebra III — Gauß-Jordan Eleme & Matris Tersleme</h1>
  <p><code>G1 Z1 V4</code> PDF'indeki <strong>16 adımlı 4×4 Gauß eliminasyonunun</strong> her bir kesir hesabı interaktif adım-adım görselleştiriciyle! Ayrıca her iki <strong>3×3 Gauß-Jordan matris tersleme</strong> örneği (Z1 F.13–19 & M2 F.42–46) ve Falk Şeması sağlamaları tek bir işlem atlanmadan burada.</p>
</div>

<!-- INTERACTIVE 16-STEP GAUSS-JORDAN (G1 Z1 FOLIE 4-11) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. İnteraktif 4×4 Gauß-Jordan Çözücü (G1 Z1 Folie 4–11 — Tüm 16 Adım!)</div>
    </div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">G1 Z1 • Folie 3–11</span>
      <button class="done-toggle" data-done="sec-linalg-gauss">☐ Tamamlandı</button>
    </div>
  </div>

  <p><strong>Başlangıç 4×4 Denklem Sistemi (Adım 1–2, Folie 4):</strong> Önce tüm bilinmeyenler alfabetik sırada (\(a, b, c, d\)) sola, sabitler sağa toplanır:</p>
  <div class="grid-2" style="margin-bottom:14px">
    <div class="formula-box">
      <strong>Verilen (Adım 1):</strong><br>
      \(-20b - 21d = -4 + 5c\)<br>
      \(85 + 4a = -5c\)<br>
      \(3b + 3d = 12\)<br>
      \(-21d - 5c = 21b + 1\)
    </div>
    <div class="formula-box">
      <strong>Sıralanmış (Adım 2 — \(a,b,c,d \mid \text{Sabit}\)):</strong><br>
      \(0a - 20b - 5c - 21d = -4\)<br>
      \(4a + 0b + 5c + 0d = -85\)<br>
      \(0a + 3b + 0c + 3d = 12\)<br>
      \(0a - 21b - 5c - 21d = 1\)
    </div>
  </div>

  <div class="interactive-panel">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
      <div>
        <strong id="gaussStepHeading" style="font-size:15.5px;color:var(--rwth-blue)">Adım 3: Genişletilmiş Katsayılar Matrisi</strong>
        <div id="gaussSlideRef" style="font-size:12.5px;color:var(--text-muted)">G1 Z1 • Folie 5</div>
      </div>
      <div style="display:flex;gap:7px">
        <button class="btn" id="gaussPrev">◀ Önceki</button>
        <button class="btn primary" id="gaussNext">Sonraki Adım ▶</button>
        <button class="btn" id="gaussJumpEnd">Sonuca Atla (Adım 16)</button>
      </div>
    </div>

    <div class="step-pills" id="gaussStepPills"></div>

    <div class="grid-2" style="align-items:center;margin-top:12px">
      <div style="text-align:center;overflow-x:auto">
        <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px">
          <span style="display:inline-block;width:62px">a</span>
          <span style="display:inline-block;width:62px">b</span>
          <span style="display:inline-block;width:62px">c</span>
          <span style="display:inline-block;width:62px">d</span>
          <span style="display:inline-block;width:14px"></span>
          <span style="display:inline-block;width:68px;color:var(--rwth-blue)">Sabit</span>
        </div>
        <div class="gauss-matrix" id="gaussMatrixGrid"></div>
      </div>
      <div class="step-card" id="gaussMathDetail"></div>
    </div>
  </div>

  <div class="callout success">
    <div class="callout-title">✅ Adım 16: Sonuç ve Probe (Folie 11)</div>
    Sol taraf birim matris \(I_4\) olduğunda sağ sütun doğrudan çözümdür: \(\mathbf{a = 0,\; b = -5,\; c = -17,\; d = 9}\).<br>
    • \(-20(-5) - 5(-17) - 21(9) = 100 + 85 - 189 = -4\) ✓<br>
    • \(4(0) + 5(-17) = -85\) ✓<br>
    • \(3(-5) + 3(9) = -15 + 27 = 12\) ✓<br>
    • \(-21(-5) - 5(-17) - 21(9) = 105 + 85 - 189 = 1\) ✓!
  </div>
</div>

<!-- 3x3 MATRIX INVERSION #1 (G1 Z1 FOLIE 13, 16-19) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. 3×3 Matris Tersleme Örneği 1 & Falk Kontrolü (G1 Z1 Folie 13, 16–19)</div>
    </div>
    <span class="slide-badge">G1 Z1 • Folie 13, 16–19</span>
  </div>

  <p>Verilen matris \(A = \begin{pmatrix}2&-1&0\\1&2&-2\\0&-1&1\end{pmatrix}\). Önce determinant kontrolü: \(\det(A) = 2(2\cdot 1 - (-2)(-1)) - (-1)(1\cdot 1 - (-2)\cdot 0) + 0 = 2(0) + 1(1) = \mathbf{1 \neq 0}\) \(\Rightarrow\) Tersi mevcuttur! Sağ tarafına birim matris \(E\) eklenip satır işlemleri yapılır:</p>

  <div class="formula-box">
    <strong>Folie 16 Adımları (Alt üçgeni sıfırla + köşegenleri 1 yap):</strong>
    \[
      \left(\begin{array}{ccc|ccc}
        2 & -1 & 0 & 1 & 0 & 0 \\
        1 & 2 & -2 & 0 & 1 & 0 \\
        0 & -1 & 1 & 0 & 0 & 1
      \end{array}\right)
      \xrightarrow{Z_1 \leftarrow Z_1 / 2}
      \left(\begin{array}{ccc|ccc}
        1 & -\tfrac{1}{2} & 0 & \tfrac{1}{2} & 0 & 0 \\
        1 & 2 & -2 & 0 & 1 & 0 \\
        0 & -1 & 1 & 0 & 0 & 1
      \end{array}\right)
      \xrightarrow{Z_2 \leftarrow Z_1 - Z_2}
      \left(\begin{array}{ccc|ccc}
        1 & -\tfrac{1}{2} & 0 & \tfrac{1}{2} & 0 & 0 \\
        0 & -\tfrac{5}{2} & 2 & \tfrac{1}{2} & -1 & 0 \\
        0 & -1 & 1 & 0 & 0 & 1
      \end{array}\right)
    \]
    \[
      \xrightarrow{Z_2 \leftarrow Z_2 / (-\tfrac{5}{2})}
      \left(\begin{array}{ccc|ccc}
        1 & -\tfrac{1}{2} & 0 & \tfrac{1}{2} & 0 & 0 \\
        0 & 1 & -\tfrac{4}{5} & -\tfrac{1}{5} & \tfrac{2}{5} & 0 \\
        0 & -1 & 1 & 0 & 0 & 1
      \end{array}\right)
      \xrightarrow{Z_3 \leftarrow Z_2 + Z_3}
      \left(\begin{array}{ccc|ccc}
        1 & -\tfrac{1}{2} & 0 & \tfrac{1}{2} & 0 & 0 \\
        0 & 1 & -\tfrac{4}{5} & -\tfrac{1}{5} & \tfrac{2}{5} & 0 \\
        0 & 0 & \tfrac{1}{5} & -\tfrac{1}{5} & \tfrac{2}{5} & 1
      \end{array}\right)
    \]
    <strong>Folie 17 Adımları (Üst üçgeni temizle):</strong>
    \[
      \xrightarrow{Z_3 \leftarrow 5\cdot Z_3}
      \left(\begin{array}{ccc|ccc}
        1 & -\tfrac{1}{2} & 0 & \tfrac{1}{2} & 0 & 0 \\
        0 & 1 & -\tfrac{4}{5} & -\tfrac{1}{5} & \tfrac{2}{5} & 0 \\
        0 & 0 & 1 & -1 & 2 & 5
      \end{array}\right)
      \xrightarrow{Z_2 \leftarrow Z_2 + \tfrac{4}{5}Z_3}
      \left(\begin{array}{ccc|ccc}
        1 & -\tfrac{1}{2} & 0 & \tfrac{1}{2} & 0 & 0 \\
        0 & 1 & 0 & -1 & 2 & 4 \\
        0 & 0 & 1 & -1 & 2 & 5
      \end{array}\right)
      \xrightarrow{Z_1 \leftarrow Z_1 + \tfrac{1}{2}Z_2}
      \left(\begin{array}{ccc|ccc}
        1 & 0 & 0 & \mathbf{0} & \mathbf{1} & \mathbf{2} \\
        0 & 1 & 0 & \mathbf{-1} & \mathbf{2} & \mathbf{4} \\
        0 & 0 & 1 & \mathbf{-1} & \mathbf{2} & \mathbf{5}
      \end{array}\right)
    \]
  </div>

  <h3>Folie 18–19: Falk Şeması ile Kontrollrechnung (\(A \cdot A^{-1} = E\))</h3>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th style="background:transparent;border:none"></th>
          <th>\(A^{-1}\) Sütun 1: \(\begin{pmatrix}0\\-1\\-1\end{pmatrix}\)</th>
          <th>\(A^{-1}\) Sütun 2: \(\begin{pmatrix}1\\2\\2\end{pmatrix}\)</th>
          <th>\(A^{-1}\) Sütun 3: \(\begin{pmatrix}2\\4\\5\end{pmatrix}\)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>\(A\) Satır 1: \((2,\;-1,\;0)\)</th>
          <td>\(2(0)+(-1)(-1)+0(-1) = \mathbf{1}\)</td>
          <td>\(2(1)+(-1)(2)+0(2) = \mathbf{0}\)</td>
          <td>\(2(2)+(-1)(4)+0(5) = \mathbf{0}\)</td>
        </tr>
        <tr>
          <th>\(A\) Satır 2: \((1,\;2,\;-2)\)</th>
          <td>\(1(0)+2(-1)+(-2)(-1) = \mathbf{0}\)</td>
          <td>\(1(1)+2(2)+(-2)(2) = \mathbf{1}\)</td>
          <td>\(1(2)+2(4)+(-2)(5) = \mathbf{0}\)</td>
        </tr>
        <tr>
          <th>\(A\) Satır 3: \((0,\;-1,\;1)\)</th>
          <td>\(0(0)+(-1)(-1)+1(-1) = \mathbf{0}\)</td>
          <td>\(0(1)+(-1)(2)+1(2) = \mathbf{0}\)</td>
          <td>\(0(2)+(-1)(4)+1(5) = \mathbf{1}\)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 3x3 MATRIX INVERSION #2 (G1 M2 FOLIE 42-46) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. 3×3 Matris Tersleme Örneği 2 (G1 M2 Folie 42–46)</div>
    </div>
    <span class="slide-badge">G1 M2 • Folie 42–46</span>
  </div>
  <p>Verilen matris: \(A = \begin{pmatrix}1&2&1\\0&1&1\\1&1&2\end{pmatrix}\). (Determinant kontrolü: \(1(2-1)-2(0-1)+1(0-1) = 1+2-1 = 2 \neq 0\) \(\Rightarrow\) Tersi var!)</p>
  <div class="formula-box">
    <strong>Adım 1 (Folie 43) — 1. Sütunu Temizle (\(Z_3 \leftarrow Z_3 - Z_1\)):</strong>
    \[
      \left(\begin{array}{ccc|ccc}
        1 & 2 & 1 & 1 & 0 & 0 \\
        0 & 1 & 1 & 0 & 1 & 0 \\
        1 & 1 & 2 & 0 & 0 & 1
      \end{array}\right)
      \xrightarrow{Z_3 \leftarrow Z_3 - Z_1}
      \left(\begin{array}{ccc|ccc}
        1 & 2 & 1 & 1 & 0 & 0 \\
        0 & 1 & 1 & 0 & 1 & 0 \\
        0 & -1 & 1 & -1 & 0 & 1
      \end{array}\right)
    \]
    <strong>Adım 2 & 3 (Folie 44) — 2. Sütunu Temizle (\(Z_1\leftarrow Z_1-2Z_2,\; Z_3\leftarrow Z_3+Z_2\)) ve 3. Köşegeni 1 Yap (\(Z_3\leftarrow \tfrac{1}{2}Z_3\)):</strong>
    \[
      \longrightarrow
      \left(\begin{array}{ccc|ccc}
        1 & 0 & -1 & 1 & -2 & 0 \\
        0 & 1 & 1 & 0 & 1 & 0 \\
        0 & 0 & 2 & -1 & 1 & 1
      \end{array}\right)
      \xrightarrow{Z_3 \leftarrow \tfrac{1}{2}Z_3}
      \left(\begin{array}{ccc|ccc}
        1 & 0 & -1 & 1 & -2 & 0 \\
        0 & 1 & 1 & 0 & 1 & 0 \\
        0 & 0 & 1 & -\tfrac{1}{2} & \tfrac{1}{2} & \tfrac{1}{2}
      \end{array}\right)
    \]
    <strong>Adım 4 (Folie 45) — 3. Sütunu Temizle (\(Z_1\leftarrow Z_1+Z_3,\; Z_2\leftarrow Z_2-Z_3\)):</strong>
    \[
      \longrightarrow
      \left(\begin{array}{ccc|ccc}
        1 & 0 & 0 & \tfrac{1}{2} & -\tfrac{3}{2} & \tfrac{1}{2} \\
        0 & 1 & 0 & \tfrac{1}{2} & \tfrac{1}{2} & -\tfrac{1}{2} \\
        0 & 0 & 1 & -\tfrac{1}{2} & \tfrac{1}{2} & \tfrac{1}{2}
      \end{array}\right)
      \;\Longrightarrow\;
      A^{-1} = \begin{pmatrix} \tfrac{1}{2} & -\tfrac{3}{2} & \tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{1}{2} & -\tfrac{1}{2} \\ -\tfrac{1}{2} & \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
    \]
    <strong>Adım 5 (Folie 46 — Probe \(A\cdot A^{-1} = I\)):</strong><br>
    • 1. Satır × 1. Sütun: \(1(\tfrac{1}{2})+2(\tfrac{1}{2})+1(-\tfrac{1}{2}) = 1\); &nbsp; 1. Satır × 2. Sütun: \(1(-\tfrac{3}{2})+2(\tfrac{1}{2})+1(\tfrac{1}{2}) = 0\); &nbsp; 1. Satır × 3. Sütun: \(1(\tfrac{1}{2})+2(-\tfrac{1}{2})+1(\tfrac{1}{2}) = 0\).<br>
    • 2. Satır × (1.,2.,3. Sütun): \(0+\tfrac{1}{2}-\tfrac{1}{2}=0\); &nbsp; \(0+\tfrac{1}{2}+\tfrac{1}{2}=1\); &nbsp; \(0-\tfrac{1}{2}+\tfrac{1}{2}=0\).<br>
    • 3. Satır × (1.,2.,3. Sütun): \(\tfrac{1}{2}+\tfrac{1}{2}-1=0\); &nbsp; \(-\tfrac{3}{2}+\tfrac{1}{2}+1=0\); &nbsp; \(\tfrac{1}{2}-\tfrac{1}{2}+1=1\) \(\implies I_3\) ✓!
  </div>
</div>
`;

/* Exact 16-step data for Interactive Gauss-Jordan Visualizer (G1 Z1 Folie 5–11) */
window.GAUSS_STEPS = [
  { num:3, slide:'G1 Z1 • Folie 5', title:'Adım 3: Koeffizientenmatrix Kurulur',
    mat:[['0','-20','-5','-21','-4'],['4','0','5','0','-85'],['0','3','0','3','12'],['0','-21','-5','-21','1']],
    changed:[], pivot:[],
    detail:'Bilinmeyenler (a, b, c, d) sola, sabitler sağa dizildi. Hedefimiz sol 4×4 bloğu Einheitsmatrix (köşegenler 1, diğerleri 0) yapmaktır. DİKKAT: (1,1) elemanı 0 olduğu için hemen bölme yapamayız!' },
  { num:4, slide:'G1 Z1 • Folie 6', title:'Adım 4: 1. ve 2. Satırı Değiştir (Z₁ ↔ Z₂)',
    mat:[['4','0','5','0','-85'],['0','-20','-5','-21','-4'],['0','3','0','3','12'],['0','-21','-5','-21','1']],
    changed:[0,1], pivot:[[0,0]],
    detail:'1. satırdaki köşegen elemanı 0 olduğu için (0’a bölemeyiz!), 1. sütunda sıfır dışı elemanı olan 2. satırla yer değiştirilir. Artık pivot a₁₁ = 4! Ayrıca altındaki tüm 1. sütun elemanları şansımıza zaten 0!' },
  { num:5, slide:'G1 Z1 • Folie 6', title:'Adım 5: 1. Satırı 4’e Böl (Z₁ ← Z₁ / 4)',
    mat:[['1','0','5/4','0','-85/4'],['0','-20','-5','-21','-4'],['0','3','0','3','12'],['0','-21','-5','-21','1']],
    changed:[0], pivot:[[0,0]],
    detail:'Köşegen elemanını 1 yapmak için Z₁’in her elemanı 4’e bölünür: 4/4=1, 0/4=0, 5/4, 0/4=0, -85/4.' },
  { num:6, slide:'G1 Z1 • Folie 7', title:'Adım 6: 2. Satırı −20’ye Böl (Z₂ ← Z₂ / (−20))',
    mat:[['1','0','5/4','0','-85/4'],['0','1','1/4','21/20','1/5'],['0','3','0','3','12'],['0','-21','-5','-21','1']],
    changed:[1], pivot:[[1,1]],
    detail:'2. köşegen elemanını 1 yap: (-20)/(-20)=1, (-5)/(-20)=1/4, (-21)/(-20)=21/20, (-4)/(-20)=1/5.' },
  { num:7, slide:'G1 Z1 • Folie 7', title:'Adım 7: Z₃ ← Z₃ + (−3)·Z₂',
    mat:[['1','0','5/4','0','-85/4'],['0','1','1/4','21/20','1/5'],['0','0','-3/4','-3/20','57/5'],['0','-21','-5','-21','1']],
    changed:[2], pivot:[[1,1]],
    detail:'3. satırdaki 3’ü sıfırlamak için Z₃ − 3·Z₂:<br>• c: 0 − 3(1/4) = <b>−3/4</b><br>• d: 3 − 3(21/20) = 60/20 − 63/20 = <b>−3/20</b><br>• Sabit: 12 − 3(1/5) = 60/5 − 3/5 = <b>57/5</b>.' },
  { num:8, slide:'G1 Z1 • Folie 7', title:'Adım 8: Z₄ ← Z₄ + 21·Z₂',
    mat:[['1','0','5/4','0','-85/4'],['0','1','1/4','21/20','1/5'],['0','0','-3/4','-3/20','57/5'],['0','0','1/4','21/20','26/5']],
    changed:[3], pivot:[[1,1]],
    detail:'4. satırdaki −21’i sıfırla: Z₄ + 21·Z₂:<br>• c: −5 + 21/4 = −20/4 + 21/4 = <b>1/4</b><br>• d: −21 + 21(21/20) = (−420+441)/20 = <b>21/20</b><br>• Sabit: 1 + 21/5 = <b>26/5</b>.' },
  { num:9, slide:'G1 Z1 • Folie 8', title:'Adım 9: Z₃ ← (−4/3)·Z₃ (3. Pivotu 1 Yap)',
    mat:[['1','0','5/4','0','-85/4'],['0','1','1/4','21/20','1/5'],['0','0','1','1/5','-76/5'],['0','0','1/4','21/20','26/5']],
    changed:[2], pivot:[[2,2]],
    detail:'3. satırı −4/3 ile çarp:<br>• c: (−3/4)(−4/3) = <b>1</b><br>• d: (−3/20)(−4/3) = <b>1/5</b><br>• Sabit: (57/5)(−4/3) = (19·−4)/5 = <b>−76/5</b>!' },
  { num:10, slide:'G1 Z1 • Folie 8', title:'Adım 10: Z₁ ← Z₁ + (−5/4)·Z₃',
    mat:[['1','0','0','-1/4','-9/4'],['0','1','1/4','21/20','1/5'],['0','0','1','1/5','-76/5'],['0','0','1/4','21/20','26/5']],
    changed:[0], pivot:[[2,2]],
    detail:'1. satırdaki 5/4’ü sıfırla:<br>• d: 0 − (5/4)(1/5) = <b>−1/4</b><br>• Sabit: −85/4 − (5/4)(−76/5) = −85/4 + 76/4 = <b>−9/4</b>!' },
  { num:11, slide:'G1 Z1 • Folie 9', title:'Adım 11: Z₂ ← Z₂ + (−1/4)·Z₃',
    mat:[['1','0','0','-1/4','-9/4'],['0','1','0','1','4'],['0','0','1','1/5','-76/5'],['0','0','1/4','21/20','26/5']],
    changed:[1], pivot:[[2,2]],
    detail:'2. satırdaki 1/4’ü sıfırla:<br>• d: 21/20 − (1/4)(1/5) = 21/20 − 1/20 = 20/20 = <b>1</b>!<br>• Sabit: 1/5 − (1/4)(−76/5) = 1/5 + 19/5 = 20/5 = <b>4</b>!' },
  { num:12, slide:'G1 Z1 • Folie 9', title:'Adım 12: Z₄ ← Z₄ + (−1/4)·Z₃',
    mat:[['1','0','0','-1/4','-9/4'],['0','1','0','1','4'],['0','0','1','1/5','-76/5'],['0','0','0','1','9']],
    changed:[3], pivot:[[3,3]],
    detail:'4. satırdaki 1/4’ü sıfırla:<br>• d: 21/20 − 1/20 = <b>1</b> (4. pivot kendiliğinden 1 oldu!)<br>• Sabit: 26/5 − (1/4)(−76/5) = 26/5 + 19/5 = 45/5 = <b>9</b>! (Yani d = 9 hemen çıktı!)' },
  { num:13, slide:'G1 Z1 • Folie 10', title:'Adım 13: Z₁ ← Z₁ + (1/4)·Z₄',
    mat:[['1','0','0','0','0'],['0','1','0','1','4'],['0','0','1','1/5','-76/5'],['0','0','0','1','9']],
    changed:[0], pivot:[[3,3]],
    detail:'1. satırdaki −1/4’ü sıfırla:<br>• Sabit: −9/4 + (1/4)·9 = −9/4 + 9/4 = <b>0</b>! (Yani a = 0!)' },
  { num:14, slide:'G1 Z1 • Folie 10', title:'Adım 14: Z₂ ← Z₂ + (−1)·Z₄',
    mat:[['1','0','0','0','0'],['0','1','0','0','-5'],['0','0','1','1/5','-76/5'],['0','0','0','1','9']],
    changed:[1], pivot:[[3,3]],
    detail:'2. satırdaki 1’i sıfırla:<br>• Sabit: 4 − 1·9 = <b>−5</b>! (Yani b = −5!)' },
  { num:15, slide:'G1 Z1 • Folie 11', title:'Adım 15–16: Z₃ ← Z₃ + (−1/5)·Z₄ → ÇÖZÜM TAMAM!',
    mat:[['1','0','0','0','0'],['0','1','0','0','-5'],['0','0','1','0','-17'],['0','0','0','1','9']],
    changed:[2], pivot:[[0,0],[1,1],[2,2],[3,3]],
    detail:'3. satırdaki 1/5’i sıfırla:<br>• Sabit: −76/5 − (1/5)·9 = −85/5 = <b>−17</b>!<br><b>FİNAL ÇÖZÜM:</b> a = 0, b = −5, c = −17, d = 9!' }
];
