window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET1 KAPITEL 05C: STROM- UND SPANNUNGSTEILER (AUFGABEN 15–16, SAYFA 26–27)
============================================================================ */
window.SECTIONS['sec-et-kap5c'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">⚡ ET1 • Kapitel 05C (Sayfa 26–27)</span>
    <span class="hero-tag">⚖️ Aufgaben 15 & 16 Eksiksiz</span>
    <span class="hero-tag">🔀 Stromteiler & Spannungsteiler</span>
  </div>
  <h1>ET1 — Kapitel 05C: Stromteiler & Spannungsteiler (Akım & Gerilim Bölücü)</h1>
  <p>Akım bölücü ve gerilim bölücü kurallarının tam karşılaştırması, akım bölücünün <strong>ne zaman geçersiz olduğu</strong> tuzağı (Aufgabe 15.2) ve 6 dirençli ağın sadece akım bölücü ve sadece gerilim bölücü ile karşılıklı sağlamalı çözümü (Aufgabe 16).</p>
</div>

<!-- KONU ANLATIMI -->
<div class="card">
  <div class="card-header">
    <div><div class="card-title">📚 Konu Anlatımı — Gerilim Bölücü vs Akım Bölücü (Asla Karıştırma!)</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">Teori • Kap. 05C</span>
      <button class="done-toggle" data-done="sec-et-kap5c">☐ Tamamlandı</button>
    </div>
  </div>
  <div class="grid-2">
    <div class="formula-box">
      <h4>Spannungsteiler (Seri Dirençler — DOĞRU ORANTI!)</h4>
      Aynı \(I\) akımı tüm seri dirençlerden geçer \(\Rightarrow\) <strong>büyük dirençte büyük gerilim düşer!</strong>
      \[ U_1 = U_{\text{ges}}\cdot\frac{\mathbf{R_1}}{R_1 + R_2}, \qquad U_2 = U_{\text{ges}}\cdot\frac{\mathbf{R_2}}{R_1 + R_2} \]
      Genel (\(n\) seri direnç): \(U_k = U_{\text{ges}}\cdot\dfrac{R_k}{R_{\text{ges}}}\).
    </div>
    <div class="formula-box">
      <h4>Stromteiler (Paralel Dirençler — TERS ORANTI!)</h4>
      Aynı \(U\) gerilimi paralel dirençlere uygulanır \(\Rightarrow\) <strong>küçük dirençten büyük akım geçer!</strong><br>
      2 paralel dirençte <strong>KARŞI direnç paya yazılır:</strong>
      \[ I_1 = I_{\text{ges}}\cdot\frac{\mathbf{R_2}}{R_1 + R_2}, \qquad I_2 = I_{\text{ges}}\cdot\frac{\mathbf{R_1}}{R_1 + R_2} \]
      Genel (2'den fazla paralel dal için!): İletkenlik \(G = 1/R\) veya \(R_{\text{ges}}\) kullan:
      \[ I_k = I_{\text{ges}}\cdot\frac{G_k}{G_{\text{ges}}} = I_{\text{ges}}\cdot\frac{R_{\text{ges}}}{R_k} \]
    </div>
  </div>
  <div class="callout danger">
    <div class="callout-title">🚨 AKIM / GERİLİM BÖLÜCÜ NE ZAMAN KULLANILAMAZ?</div>
    • Paralel kollardan birinde bir <strong>gerilim kaynağı</strong> varsa (Aufgabe 15.2!) akım bölücü doğrudan KULLANILAMAZ!<br>
    • Seri dirençlerin orta düğümünden başka bir kola akım akıyorsa (yük bağlıysa) yüksüz gerilim bölücü doğrudan KULLANILAMAZ — önce paralel yükü birleştirip \(R_{\text{ers}}\) bulmalısın (Aufgabe 6.5 & 16.3)!
  </div>
</div>

<!-- AUFGABE 15 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 15: Stromteiler — Anahtar Konumu 1 & 2 (Sayfa 26)</div>
    <span class="slide-badge">A. 15.1 – 15.2</span>
  </div>
  <p>Verilenler: \(U_0 = 4\,\text{V}\) (ok SAĞA!), \(I_0 = 8\,\text{mA}\) (ok SAĞA), \(R_1 = 3\,\text{k}\Omega\), \(R_2 = 5\,\text{k}\Omega\). Her iki kolun sağ ucu toprağa (\(\Phi=0\)) bağlıdır.</p>

  <div class="grid-2">
    <div class="formula-box">
      <h4 style="margin-top:0">15.1. Anahtar \(S_1\) Konum 1'de (Saf Paralel)</h4>
      Alt kolda kaynak yok; \(R_1\) ve \(R_2\) doğrudan paraleldir! Klasik <strong>Stromteilerregel</strong> geçerlidir:
      \[ I_1 = I_0\cdot\frac{R_2}{R_1+R_2} = 8\,\text{mA}\cdot\frac{5\,\text{k}\Omega}{3\,\text{k}\Omega + 5\,\text{k}\Omega} = 8\cdot\frac{5}{8} = \mathbf{5\,\text{mA}} \]
      \[ I_2 = I_0\cdot\frac{R_1}{R_1+R_2} = 8\,\text{mA}\cdot\frac{3\,\text{k}\Omega}{3\,\text{k}\Omega + 5\,\text{k}\Omega} = 8\cdot\frac{3}{8} = \mathbf{3\,\text{mA}} \]
      <em>Sağlama:</em> \(I_1+I_2 = 5+3 = 8\,\text{mA}\) ✓; \(U_{R_1}=5\cdot 3 = 15\,\text{V} = U_{R_2}=3\cdot 5\) ✓!
    </div>
    <div class="formula-box">
      <h4 style="margin-top:0">15.2. Anahtar \(S_1\) Konum 2'de (\(U_0=4\,\text{V}\) Devrede!)</h4>
      <strong>DİKKAT:</strong> Alt kola \(U_0=4\,\text{V}\) (ok sağa!) eklendi; artık Stromteiler doğrudan uygulanamaz! Ayrım düğümünün potansiyeline \(\Phi_K\) diyelim:<br>
      • Üst kol: \(I_1 = \dfrac{\Phi_K - 0}{R_1} = \dfrac{\Phi_K}{3\,\text{k}\Omega}\)<br>
      • Alt kol (\(U_0\) oku sağa \(\Rightarrow\) \(R_2\)'nin sol ucu \(\Phi_K - U_0\)):
      \[ I_2 = \frac{(\Phi_K - U_0) - 0}{R_2} = \frac{\Phi_K - 4\,\text{V}}{5\,\text{k}\Omega} \]
      • KCL (\(I_1 + I_2 = I_0\)):
      \[ \frac{\Phi_K}{3\,\text{k}\Omega} + \frac{\Phi_K - 4\,\text{V}}{5\,\text{k}\Omega} = 8\,\text{mA} \;\xrightarrow{\cdot 15\,\text{k}\Omega}\; 5\Phi_K + 3\Phi_K - 12 = 120 \]
      \[ 8\Phi_K = 132 \;\Longrightarrow\; \mathbf{\Phi_K = 16{,}5\,\text{V}} \]
      \[ I_1 = \frac{16{,}5\,\text{V}}{3\,\text{k}\Omega} = \mathbf{5{,}5\,\text{mA}}, \qquad I_2 = \frac{16{,}5\,\text{V}-4\,\text{V}}{5\,\text{k}\Omega} = \frac{12{,}5}{5} = \mathbf{2{,}5\,\text{mA}} \]
      <em>Sağlama:</em> \(5{,}5 + 2{,}5 = 8\,\text{mA}\) ✓ ve KVL: \(16{,}5 - 4 - 12{,}5 = 0\) ✓!
    </div>
  </div>
</div>

<!-- AUFGABE 16 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 16: Strom- und Spannungsteiler — 6 Dirençli Ağ (Sayfa 27)</div>
    <span class="slide-badge">A. 16.1 – 16.3</span>
  </div>
  <p>Verilenler: \(U_0=30\,\text{V},\; R_1=8\,\text{k}\Omega,\; R_2=2\,\text{k}\Omega,\; R_3=8\,\text{k}\Omega,\; R_4=7\,\text{k}\Omega,\; R_5=10\,\text{k}\Omega,\; R_6=2\,\text{k}\Omega\).</p>

  <div class="diagram-box">
    <svg viewBox="0 0 600 185" width="560" height="172" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="a16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#00549f"/></marker>
      </defs>
      <!-- Outer loop -->
      <line x1="70" y1="62" x2="70" y2="162" stroke="#152238" stroke-width="2"/>
      <line x1="70" y1="162" x2="540" y2="162" stroke="#152238" stroke-width="2"/>
      <line x1="540" y1="24" x2="540" y2="162" stroke="#152238" stroke-width="2"/>
      <!-- Source U0 -->
      <circle cx="70" cy="112" r="16" fill="#fff" stroke="#152238" stroke-width="2"/>
      <line x1="70" y1="96" x2="70" y2="128" stroke="#152238" stroke-width="2"/>
      <line x1="96" y1="94" x2="96" y2="132" stroke="#152238" stroke-width="1.8" marker-end="url(#a16)"/>
      <text x="104" y="117" font-size="11.5" font-weight="700">U₀=30V</text>
      <text x="48" y="88" font-size="11.5" font-weight="800" fill="#00549f">I ↑</text>

      <!-- Top branch R1 -->
      <polyline points="92,62 92,24 540,24" fill="none" stroke="#152238" stroke-width="2"/>
      <rect x="260" y="16" width="44" height="16" fill="#dbeafe" stroke="#152238" stroke-width="1.8"/>
      <text x="282" y="12" text-anchor="middle" font-size="11" font-weight="700">R₁=8kΩ</text>
      <text x="135" y="18" font-size="11" font-weight="800" fill="#00549f">I₁ →</text>

      <!-- Middle branch R2 then split (R3+R4) || R5 -->
      <line x1="70" y1="62" x2="540" y2="62" stroke="#152238" stroke-width="2"/>
      <rect x="148" y="54" width="42" height="16" fill="#dcfce7" stroke="#152238" stroke-width="1.8"/>
      <text x="169" y="49" text-anchor="middle" font-size="11" font-weight="700">R₂=2kΩ</text>
      <text x="115" y="54" font-size="11" font-weight="800" fill="#00549f">I₂ →</text>

      <!-- R3 + R4 -->
      <rect x="295" y="54" width="42" height="16" fill="#fef3c7" stroke="#152238" stroke-width="1.8"/>
      <text x="316" y="49" text-anchor="middle" font-size="11" font-weight="700">R₃=8kΩ</text>
      <rect x="415" y="54" width="42" height="16" fill="#fef3c7" stroke="#152238" stroke-width="1.8"/>
      <text x="436" y="49" text-anchor="middle" font-size="11" font-weight="700">R₄=7kΩ</text>
      <text x="255" y="54" font-size="11" font-weight="800" fill="#00549f">I₃ →</text>

      <!-- R5 parallel branch -->
      <polyline points="236,62 236,105 540,105" fill="none" stroke="#152238" stroke-width="2"/>
      <rect x="355" y="97" width="46" height="16" fill="#f3e8ff" stroke="#152238" stroke-width="1.8"/>
      <text x="378" y="92" text-anchor="middle" font-size="11" font-weight="700">R₅=10kΩ</text>
      <text x="255" y="98" font-size="11" font-weight="800" fill="#00549f">I₄ →</text>

      <!-- Bottom R6 -->
      <rect x="260" y="154" width="44" height="16" fill="#fee2e2" stroke="#152238" stroke-width="1.8"/>
      <text x="282" y="148" text-anchor="middle" font-size="11" font-weight="700">R₆=2kΩ</text>
    </svg>
    <div class="diagram-caption">Aufgabe 16 Blok Şeması: İçten dışa sadeleştirme sırası → R₃₄=15k → R₃₄₅=6k → R₂₃₄₅=8k → R₁..₅=4k → R_ges=6k!</div>
  </div>

  <div class="formula-box">
    <p><strong>16.1. Eşdeğer Dirençler ve Toplam Akım \(I\):</strong></p>
    <ol>
      <li>\(R_{34} = R_3 + R_4 = 8\,\text{k}\Omega + 7\,\text{k}\Omega = \mathbf{15\,\text{k}\Omega}\)</li>
      <li>\(R_{345} = R_{34} \parallel R_5 = \dfrac{15\cdot 10}{15+10}\,\text{k}\Omega = \dfrac{150}{25}\,\text{k}\Omega = \mathbf{6\,\text{k}\Omega}\)</li>
      <li>\(R_{2345} = R_2 + R_{345} = 2\,\text{k}\Omega + 6\,\text{k}\Omega = \mathbf{8\,\text{k}\Omega}\)</li>
      <li>\(R_{1..5} = R_1 \parallel R_{2345} = 8\,\text{k}\Omega \parallel 8\,\text{k}\Omega = \mathbf{4\,\text{k}\Omega}\)</li>
      <li>\(R_{\text{ges}} = R_{1..5} + R_6 = 4\,\text{k}\Omega + 2\,\text{k}\Omega = \mathbf{6\,\text{k}\Omega}\)</li>
      <li>\(\mathbf{I = \dfrac{U_0}{R_{\text{ges}}} = \dfrac{30\,\text{V}}{6\,\text{k}\Omega} = 5\,\text{mA}}\)</li>
    </ol>

    <p><strong>16.2. SADECE Akım Bölücü (Stromteilerregel) ile Tekil Akımlar:</strong></p>
    \[ I_1 = I\cdot\frac{R_{2345}}{R_1 + R_{2345}} = 5\,\text{mA}\cdot\frac{8}{8+8} = \mathbf{2{,}5\,\text{mA}}, \qquad I_2 = I\cdot\frac{R_1}{R_1 + R_{2345}} = 5\,\text{mA}\cdot\frac{8}{16} = \mathbf{2{,}5\,\text{mA}} \]
    \[ I_3 = I_2\cdot\frac{R_5}{R_{34} + R_5} = 2{,}5\,\text{mA}\cdot\frac{10}{15+10} = \mathbf{1{,}0\,\text{mA}}, \qquad I_4 = I_2\cdot\frac{R_{34}}{R_{34} + R_5} = 2{,}5\,\text{mA}\cdot\frac{15}{25} = \mathbf{1{,}5\,\text{mA}} \]

    <p><strong>16.3. SADECE Gerilim Bölücü (Spannungsteilerregel) ile Tüm Gerilimler + Ohm Sağlaması:</strong></p>
    <ul>
      <li>\(U_6 = U_0\cdot\dfrac{R_6}{R_{1..5}+R_6} = 30\,\text{V}\cdot\dfrac{2}{4+2} = \mathbf{10\,\text{V}}\) &nbsp; <em>(Probe: \(R_6\cdot I = 2\,\text{k}\Omega\cdot 5\,\text{mA} = 10\,\text{V}\) ✓)</em></li>
      <li>\(U_1 = U_{1..5} = U_0\cdot\dfrac{R_{1..5}}{R_{1..5}+R_6} = 30\,\text{V}\cdot\dfrac{4}{6} = \mathbf{20\,\text{V}}\) &nbsp; <em>(Probe: \(R_1\cdot I_1 = 8\cdot 2{,}5 = 20\,\text{V}\) ✓)</em></li>
      <li>\(U_2 = U_1\cdot\dfrac{R_2}{R_2+R_{345}} = 20\,\text{V}\cdot\dfrac{2}{2+6} = \mathbf{5\,\text{V}}\) &nbsp; <em>(Probe: \(R_2\cdot I_2 = 2\cdot 2{,}5 = 5\,\text{V}\) ✓)</em></li>
      <li>\(U_5 = U_{345} = U_1\cdot\dfrac{R_{345}}{R_2+R_{345}} = 20\,\text{V}\cdot\dfrac{6}{8} = \mathbf{15\,\text{V}}\) &nbsp; <em>(Probe: \(R_5\cdot I_4 = 10\cdot 1{,}5 = 15\,\text{V}\) ✓)</em></li>
      <li>\(U_3 = U_5\cdot\dfrac{R_3}{R_3+R_4} = 15\,\text{V}\cdot\dfrac{8}{8+7} = \mathbf{8\,\text{V}}\) &nbsp; <em>(Probe: \(R_3\cdot I_3 = 8\cdot 1{,}0 = 8\,\text{V}\) ✓)</em></li>
      <li>\(U_4 = U_5\cdot\dfrac{R_4}{R_3+R_4} = 15\,\text{V}\cdot\dfrac{7}{15} = \mathbf{7\,\text{V}}\) &nbsp; <em>(Probe: \(R_4\cdot I_3 = 7\cdot 1{,}0 = 7\,\text{V}\) ✓)</em></li>
    </ul>
  </div>
</div>
`;

/* ============================================================================
   ET1 KAPITEL 05D: SPANNUNGS-/STROMQUELLEN & MASCHEN/KNOTEN (AUFGABEN 17–18)
============================================================================ */
window.SECTIONS['sec-et-kap5d'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">⚡ ET1 • Kapitel 05D (Sayfa 28–29)</span>
    <span class="hero-tag">🎛️ Aufgaben 17 & 18 Eksiksiz</span>
    <span class="hero-tag">📏 Ölçü Aletleri & Süperdüğüm Analizi</span>
  </div>
  <h1>ET1 — Kapitel 05D: Kaynaklar, Ölçü Aletleri & Maschen/Knoten</h1>
  <p>İdeal gerilim ve akım kaynaklarının altın yasaları, Amperemeter/Voltmeter doğru bağlama sanatı, anahtar açıldığında akım kaynağının üreteç olarak \(-41\,\text{V}\) üretmesi (Aufgabe 17.4) ve çift topraklı ağda kesit/süperdüğüm yöntemi (Aufgabe 18).</p>
</div>

<!-- AUFGABE 17 -->
<div class="card">
  <div class="card-header">
    <div><div class="card-title">📝 Aufgabe 17: Spannungs- und Stromquellen & Ölçü Aletleri (Sayfa 28)</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">A. 17.1 – 17.5</span>
      <button class="done-toggle" data-done="sec-et-kap5d">☐ Tamamlandı</button>
    </div>
  </div>

  <div class="grid-2">
    <div class="formula-box">
      <h4 style="margin-top:0">17.1. İdeal Kaynak Özellikleri</h4>
      <ul>
        <li><strong>İdeal Gerilim Kaynağı (Spannungsquelle):</strong> Çekilen akımdan bağımsız sabit \(U = U_0\) sağlar; iç direnci \(R_i = 0\,\Omega\). <strong>ASLA kısa devre edilmez!</strong> (\(I\to\infty\))</li>
        <li><strong>İdeal Akım Kaynağı (Stromquelle):</strong> Uçlarındaki gerilimden bağımsız sabit \(I = I_0\) sağlar; iç direnci \(R_i \to \infty\). <strong>ASLA açık devre bırakılmaz!</strong> (\(U\to\infty\))</li>
      </ul>
    </div>
    <div class="formula-box">
      <h4 style="margin-top:0">17.2. Amperemeter & Voltmeter Özellikleri</h4>
      <ul>
        <li><strong>Amperemeter (Akımölçer):</strong> Devreye <strong>SERİ</strong> bağlanır; devreyi etkilememek için iç direnci \(R_A \to 0\,\Omega\) (ideal kısa devre)!</li>
        <li><strong>Voltmeter (Gerilimölçer):</strong> Elemana <strong>PARALEL</strong> bağlanır; üzerinden akım çekmemek için iç direnci \(R_V \to \infty\) (ideal açık devre)!</li>
      </ul>
    </div>
  </div>

  <div class="callout casio">
    <div class="callout-title">📏 17.2. Gerçek (İdeal Olmayan) Ölçü Aletleriyle En Doğru (Möglichst Exakt) Yerleşim Kuralı!</div>
    Gerçek ampermetrede küçük \(R_A > 0\), gerçek voltmetrede büyük \(R_V < \infty\) vardır. Hataları sıfırlamak için:<br>
    1) <strong>İdeal Gerilim Kaynağı \(U_0\)</strong> için: Voltmetre \(V_{U0}\) doğrudan \(U_0\)'ın uçlarına bağlanır (\(U_0\) sabit olduğundan voltmetre akımı \(U_0\)'ı bozmaz!); ampermetre \(A_{IU}\) ise <strong>voltmetreden SONRA</strong> (Düğüm A hattına) seri bağlanır ki voltmetrenin çektiği kaçak akımı ölçmesin!<br>
    2) <strong>İdeal Akım Kaynağı \(I_0\)</strong> için: Ampermetre \(A_{I0}\) doğrudan \(I_0\) ile seri bağlanır (\(I_0\) sabit olduğundan \(R_A\) akımı bozmaz!); voltmetre \(V_{UI}\) ise ampermetreyi <strong>DIŞARIDA bırakarak</strong> doğrudan \(I_0\)'ın uçlarına paralel bağlanır ki \(R_A\) üzerindeki gerilim düşümünü ölçmesin!<br>
    3) <strong>Direnç \(R_1\)</strong> için: \(V_{UR}\) paralel, \(A_{IR}\) seri (yüksek \(R_1 = 5\,\text{k}\Omega\) olduğu için <em>stromrichtig</em> yani \(V_{UR}\) hem \(R_1\) hem \(A_{IR}\)'yi kapsarsa \(R_A \ll 5\,\text{k}\Omega\) ihmal edilir!).
  </div>

  <h3>17.3 & 17.4. Devre Çözümü (\(U_0 = 4\,\text{V},\; I_0 = 9\,\text{mA},\; R_1 = 5\,\text{k}\Omega\))</h3>
  <div class="grid-2">
    <div class="formula-box">
      <h4 style="margin-top:0">17.3. Anahtar \(S_1\) KAPALI (Geschlossen)</h4>
      <ol>
        <li>\(S_1\) kapalı \(\Rightarrow\) Düğüm B doğrudan toprağa bağlı: \(\mathbf{\Phi_B = 0\,\text{V}}\).</li>
        <li>\(R_1\)'in sol ucu da toprak (\(\Phi=0\,\text{V}\))! Yani <strong>\(R_1\) tamamen kısa devredir!</strong>
          \[ \mathbf{U_R = 0\,\text{V}}, \qquad \mathbf{I_R = 0\,\text{A}} \]
        </li>
        <li>Düğüm A potansiyeli \(U_0\) ile sabit: \(\mathbf{\Phi_A = +U_0 = +4\,\text{V}}\).</li>
        <li>Akım kaynağı gerilimi: \(\mathbf{U_I = \Phi_A - \Phi_B = 4\,\text{V} - 0\,\text{V} = +4\,\text{V}}\).</li>
        <li>Düğüm A'da KCL: \(\mathbf{I_U = I_0 = 9\,\text{mA}}\) (tüm akım \(I_0\)'dan aşağı inip kapalı \(S_1\)'den toprağa akar).</li>
      </ol>
    </div>
    <div class="formula-box">
      <h4 style="margin-top:0">17.4. Anahtar \(S_1\) AÇIK (Geöffnet) — 🔥 İŞARETLERE DİKKAT!</h4>
      <ol>
        <li>\(S_1\) açık \(\Rightarrow\) \(I_0 = 9\,\text{mA}\) akımının tamamı Düğüm B'den <strong>SOLA</strong> doğru \(R_1\)'den toprağa akmak zorunda!</li>
        <li>Verilen \(I_R\) oku <strong>SAĞA</strong> (topraktan B'ye) bakıyor! Zıt yönlü olduğu için:
          \[ \mathbf{I_R = -I_0 = -9\,\text{mA}} \]
        </li>
        <li>\(U_R\) oku da SAĞA (VZS!):
          \[ \mathbf{U_R = R_1\cdot I_R = 5\,\text{k}\Omega\cdot(-9\,\text{mA}) = -45\,\text{V}} \]
        </li>
        <li>Düğüm B potansiyeli: \(U_R = 0 - \Phi_B = -45\,\text{V} \;\Longrightarrow\; \mathbf{\Phi_B = +45\,\text{V}}\)!</li>
        <li>Düğüm A değişmez: \(\mathbf{\Phi_A = +4\,\text{V}}\).</li>
        <li>Akım kaynağı gerilimi (\(U_I\) oku A'dan B'ye):
          \[ \mathbf{U_I = \Phi_A - \Phi_B = 4\,\text{V} - 45\,\text{V} = -41\,\text{V}} \]
        </li>
        <li>\(\mathbf{I_U = I_0 = 9\,\text{mA}}\). <em>(VZS'de \(U_I < 0, I_0 > 0 \Rightarrow\) Akım kaynağı artık \(369\,\text{mW}\) güç ÜRETEN bir jeneratöre dönüştü!)</em></li>
      </ol>
    </div>
  </div>

  <h3>17.5. İki Akım Kaynağı + Üç Gerilim Kaynaklı Devre (\(I_1=-95\,\mu\text{A},\; I_2=238\,\text{mA},\; R=42\,\Omega\))</h3>
  <div class="formula-box">
    <p>Üst-orta düğümde (direnç \(R\)'nin üst ucu) KCL: Hem \(I_1\) (soldan sağa) hem \(I_2\) (sağdan sola) bu düğüme giriyor! Tamamı aşağı \(R\) üzerinden akar:</p>
    \[ I_R = I_1 + I_2 = -95\,\mu\text{A} + 238\,\text{mA} = -0{,}095\,\text{mA} + 238\,\text{mA} = \mathbf{237{,}905\,\text{mA}} = 0{,}237905\,\text{A} \]
    \[ U_R = R\cdot I_R = 42\,\Omega \cdot 0{,}237905\,\text{A} = \mathbf{9{,}99201\,\text{V} \approx 10\,\text{V}} \]
    <strong>Önemli İçgörü:</strong> \(U_R\) tamamen \(I_1, I_2, R\)'ye bağlıdır; \(U_a, U_b, U_c\) ne seçilirse seçilsin \(U_R\) DEĞİŞMEZ!<br>
    <strong>Genel Formüller (Akım kaynakları üzerindeki gerilimler, akım oklarıyla VZS yönünde):</strong><br>
    • Sol üst düğüm potansiyeli \(\Phi_L = U_a + U_b\), orta düğüm \(\Phi_M = U_R\), sağ üst düğüm \(\Phi_R = U_c\):
    \[ U_{I_1} = \Phi_L - \Phi_M = U_a + U_b - U_R, \qquad U_{I_2} = \Phi_R - \Phi_M = U_c - U_R \]
    <em>Örnek seçim:</em> \(U_a = 5\,\text{V},\; U_b = 5\,\text{V},\; U_c = 12\,\text{V}\) seçersek: \(U_{I_1} = 10 - 9{,}992 = +0{,}008\,\text{V}\) ve \(U_{I_2} = 12 - 9{,}992 = +2{,}008\,\text{V}\).
  </div>
</div>

<!-- AUFGABE 18 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 18: Maschen und Knoten 1 — Çift Toprak & Kesit Analizi (Sayfa 29)</div>
    <span class="slide-badge">A. 18.1 – 18.4</span>
  </div>
  <p>Verilenler: \(U_0 = 10\,\text{V},\; I_0 = 2\,\text{mA},\; R_1 = 8\,\text{k}\Omega,\; R_2 = 20\,\text{k}\Omega,\; R_3 = 5\,\text{k}\Omega\). <em>(Tüm dikey akım ve gerilim okları AŞAĞI, \(I_2\) ve \(U_2\) SAĞA doğrudur!)</em></p>

  <div class="diagram-box">
    <svg viewBox="0 0 540 185" width="510" height="175" xmlns="http://www.w3.org/2000/svg">
      <!-- Dashed cut-set (Hüllfläche) around right half -->
      <rect x="295" y="12" width="215" height="145" rx="14" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="2" stroke-dasharray="6,4"/>
      <text x="402" y="27" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">Kesit (Hüllfläche): Giren I₂ = Çıkan I₅!</text>

      <!-- Left island -->
      <line x1="70" y1="42" x2="170" y2="42" stroke="#152238" stroke-width="2"/>
      <line x1="70" y1="132" x2="170" y2="132" stroke="#152238" stroke-width="2"/>
      <line x1="70" y1="42" x2="70" y2="132" stroke="#152238" stroke-width="2"/>
      <line x1="170" y1="42" x2="170" y2="132" stroke="#152238" stroke-width="2"/>
      <rect x="61" y="70" width="18" height="36" fill="#fff" stroke="#152238" stroke-width="1.8"/><text x="42" y="92" font-size="11" font-weight="700">R₁</text>
      <circle cx="170" cy="88" r="15" fill="#fff" stroke="#152238" stroke-width="1.8"/><line x1="170" y1="73" x2="170" y2="103" stroke="#152238" stroke-width="1.8"/>
      <text x="190" y="92" font-size="11" font-weight="700">↓U₀=10V</text>
      <text x="77" y="60" font-size="10.5" font-weight="800" fill="#00549f">↓I₁</text>
      <text x="148" y="60" font-size="10.5" font-weight="800" fill="#00549f">↓I_U</text>
      <!-- Ground A -->
      <line x1="120" y1="132" x2="120" y2="165" stroke="#152238" stroke-width="2"/>
      <polygon points="112,165 128,165 120,175" fill="none" stroke="#152238" stroke-width="1.8"/>
      <text x="106" y="126" font-size="11" font-weight="800">A</text>
      <text x="130" y="156" font-size="11" font-weight="800" fill="#dc2626">↓I₄</text>

      <!-- Bridge R2 -->
      <line x1="120" y1="42" x2="120" y2="34" stroke="#152238" stroke-width="2"/>
      <line x1="120" y1="34" x2="405" y2="34" stroke="#152238" stroke-width="2"/>
      <line x1="405" y1="34" x2="405" y2="42" stroke="#152238" stroke-width="2"/>
      <rect x="236" y="26" width="44" height="16" fill="#dbeafe" stroke="#152238" stroke-width="1.8"/>
      <text x="258" y="20" text-anchor="middle" font-size="11" font-weight="700">R₂=20kΩ (→I₂, →U₂)</text>

      <!-- Right island -->
      <line x1="355" y1="42" x2="455" y2="42" stroke="#152238" stroke-width="2"/>
      <line x1="355" y1="132" x2="455" y2="132" stroke="#152238" stroke-width="2"/>
      <line x1="355" y1="42" x2="355" y2="132" stroke="#152238" stroke-width="2"/>
      <line x1="455" y1="42" x2="455" y2="132" stroke="#152238" stroke-width="2"/>
      <circle cx="355" cy="88" r="15" fill="#fff" stroke="#152238" stroke-width="1.8"/><line x1="340" y1="88" x2="370" y2="88" stroke="#152238" stroke-width="1.8"/>
      <text x="315" y="92" font-size="11" font-weight="700">↓U_i</text>
      <text x="364" y="62" font-size="10.5" font-weight="800" fill="#7c3aed">↓I₀=2mA</text>
      <rect x="446" y="70" width="18" height="36" fill="#fff" stroke="#152238" stroke-width="1.8"/>
      <text x="470" y="92" font-size="11" font-weight="700">R₃=5k</text>
      <text x="462" y="62" font-size="10.5" font-weight="800" fill="#00549f">↓I₃</text>
      <!-- Ground B -->
      <line x1="405" y1="132" x2="405" y2="165" stroke="#152238" stroke-width="2"/>
      <polygon points="397,165 413,165 405,175" fill="none" stroke="#152238" stroke-width="1.8"/>
      <text x="392" y="126" font-size="11" font-weight="800">B</text>
      <text x="415" y="156" font-size="11" font-weight="800" fill="#dc2626">↓I₅</text>
    </svg>
    <div class="diagram-caption">Aufgabe 18 Kesit Analizi: İki toprak sembolü AYNI elektriksel düğümdür! Sağ adanın etrafından kesit alırsan giren I₂ = çıkan I₅; toprak düğümünde I₄ + I₅ = 0 ⇒ I₂ = −I₄ = I₅!</div>
  </div>

  <div class="formula-box">
    <ul>
      <li><strong>18.1. Eşit Büyüklüklü Akımlar:</strong>
        Sağ alt-devrenin etrafından alınan kapalı kesitte (Hüllfläche) içeri giren tek akım \(I_2\), dışarı çıkan tek akım \(I_5\)'tir \(\Rightarrow I_2 = I_5\). Toprak düğümünde \(I_4 + I_5 = 0 \Rightarrow I_4 = -I_5\). Dolayısıyla:
        \[ \mathbf{|I_2| = |I_4| = |I_5|} \qquad\text{ve kesin işaretli denklem:}\qquad \mathbf{I_2 = -I_4 = I_5} \]
      </li>
      <li><strong>18.2. Gerekli Tüm Maschen-, Knoten- ve Bauteil Denklemleri:</strong><br>
        • <em>Maschen (KVL):</em> (M1) \(U_1 = U_0\); &nbsp; (M2) \(U_i = U_3\); &nbsp; (M3 — orta büyük çevre, A ve B toprak olduğundan aynı düğüm!) \(U_0 - U_2 - U_3 = 0 \implies U_2 + U_3 = U_0\).<br>
        • <em>Knoten (KCL):</em> (K1 — sol üst) \(I_1 + I_U + I_2 = 0\); &nbsp; (K2 — sağ üst) \(I_2 = I_0 + I_3\); &nbsp; (K3 — Düğüm A) \(I_4 = I_1 + I_U\); &nbsp; (K4 — Düğüm B) \(I_5 = I_0 + I_3\).<br>
        • <em>Bauteil (Ohm):</em> \(U_1 = R_1 I_1,\;\; U_2 = R_2 I_2,\;\; U_3 = R_3 I_3\).
      </li>
      <li><strong>18.3. Adım Adım Tam Sayısal Çözüm:</strong>
        <ol>
          <li>Sol kol: \(\mathbf{U_1 = U_0 = 10\,\text{V}} \;\Longrightarrow\; \mathbf{I_1 = \dfrac{U_1}{R_1} = \dfrac{10\,\text{V}}{8\,\text{k}\Omega} = 1{,}25\,\text{mA}}\).</li>
          <li>(M3)'ten \(U_2 = U_0 - U_3 \Rightarrow I_2 = \dfrac{U_0 - U_3}{R_2}\). Bunu ve \(I_3 = \dfrac{U_3}{R_3}\)'ü (K2) düğüm denklemine (\(I_2 = I_0 + I_3\)) koy:
            \[ \frac{U_0 - U_3}{R_2} = I_0 + \frac{U_3}{R_3} \;\Longrightarrow\; \frac{10\,\text{V} - U_3}{20\,\text{k}\Omega} = 2\,\text{mA} + \frac{U_3}{5\,\text{k}\Omega} \]
            Her terimi \(20\,\text{k}\Omega\) ile çarp:
            \[ 10 - U_3 = 40 + 4U_3 \;\Longrightarrow\; 5U_3 = -30 \;\Longrightarrow\; \mathbf{U_3 = -6\,\text{V}} \]
          </li>
          <li>\(\mathbf{U_i = U_3 = -6\,\text{V}}\).</li>
          <li>\(\mathbf{I_3 = \dfrac{U_3}{R_3} = \dfrac{-6\,\text{V}}{5\,\text{k}\Omega} = -1{,}2\,\text{mA}}\).</li>
          <li>\(\mathbf{I_2 = I_0 + I_3 = 2\,\text{mA} + (-1{,}2\,\text{mA}) = +0{,}8\,\text{mA}}\).</li>
          <li>\(\mathbf{U_2 = R_2\cdot I_2 = 20\,\text{k}\Omega\cdot 0{,}8\,\text{mA} = +16\,\text{V}}\) &nbsp; <em>(M3 kontrol: \(10 - 16 - (-6) = 0\) ✓!)</em></li>
          <li>\(\mathbf{I_5 = I_2 = +0{,}8\,\text{mA}}\), &nbsp; \(\mathbf{I_4 = -I_2 = -0{,}8\,\text{mA}}\).</li>
          <li>(K1)'den: \(\mathbf{I_U = -(I_1 + I_2) = -(1{,}25\,\text{mA} + 0{,}8\,\text{mA}) = -2{,}05\,\text{mA}}\). <em>(K3 kontrol: \(I_1+I_U = 1{,}25-2{,}05 = -0{,}8 = I_4\) ✓!)</em></li>
        </ol>
      </li>
      <li><strong>18.4. Toprak bağlantıları kesilip (\(I_4=I_5=0\)) A ve B arasına düz kablo çekilirse ne olur?</strong><br>
        <strong>TÜM akımlar ve gerilimler (\(U_1, U_2, U_3, U_i, I_1, I_2, I_3, I_U\)) BİREBİR AYNI KALIR!</strong> Çünkü iki toprak sembolünün devredeki tek elektriksel görevi A ve B noktalarını birbirine bağlayarak ortak potansiyele getirmekti. Onların yerine doğrudan A–B arasına kablo çekmek devrenin topolojisini hiç değiştirmez! Sadece mutlak \(0\,\text{V}\) referans noktası kaybolur (devre <em>potentialfrei / yüzer</em> hale gelir) ve yeni kabloda B'den A'ya doğru \(0{,}8\,\text{mA}\) akar.
      </li>
    </ul>
  </div>
</div>
`;
