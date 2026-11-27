window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET1 KAPITEL 05A: AKKU, VZS/EZS & WIDERSTÄNDE (AUFGABEN 10–12, SAYFA 17–20)
============================================================================ */
window.SECTIONS['sec-et-kap5a'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">⚡ ET1 • Kapitel 05A (Sayfa 17–20)</span>
    <span class="hero-tag">🔌 Aufgaben 10, 11, 12 Eksiksiz</span>
    <span class="hero-tag">🎨 VZS/EZS & E12 Renk Kodu</span>
  </div>
  <h1>ET1 — Kapitel 05A: Akım, VZS/EZS İşaret Sistemleri & Dirençler</h1>
  <p>Akım yoğunluğu, elektronların sürüklenme hızı, VZS (Tüketici) ve EZS (Üreteç) ok kuralları, bakır iletken direnci, seri/paralel direnç ispatları, E12 serisi, 4-halka renk kodu ve yüksek güçlü LED tasarım tuzağı.</p>
</div>

<!-- KONU ANLATIMI -->
<div class="card">
  <div class="card-header">
    <div><div class="card-title">📚 Konu Anlatımı — Akım Fiziği, VZS/EZS & Dirençler</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">Teori • Kap. 05A</span>
      <button class="done-toggle" data-done="sec-et-kap5a">☐ Tamamlandı</button>
    </div>
  </div>
  <div class="grid-3">
    <div class="formula-box">
      <strong>Akım, Akım Yoğunluğu & Sürüklenme:</strong><br>
      \(I = \dfrac{dQ}{dt}\) (sabit: \(Q = I\cdot t\))<br>
      Akım yoğunluğu: \(J = \dfrac{I}{A}\; \left[\dfrac{\text{A}}{\text{mm}^2}\right]\)<br>
      Sürüklenme hızı: \(v_D = \mu_n \cdot E\)<br>
      Tel direnci: \(R = \rho\dfrac{L}{A} = \dfrac{L}{\kappa\cdot A}\)
    </div>
    <div class="formula-box">
      <strong>VZS vs EZS (Sınavın Kalbi!):</strong><br>
      • <strong>VZS (Verbraucher / Direnç):</strong> \(U\) ve \(I\) okları <strong>AYNI</strong> yönde! Ohm: \(U = +R\cdot I\). \(P = U\cdot I > 0 \Rightarrow\) güç harcar.<br>
      • <strong>EZS (Erzeuger / Kaynak):</strong> \(U\) ve \(I\) okları <strong>ZIT</strong> yönde! \(P = U\cdot I > 0 \Rightarrow\) güç üretir!<br>
      <em>(Not: VZS'de \(I<0\) çıkarsa gerçek akım okun tersine akıyordur!)</em>
    </div>
    <div class="formula-box">
      <strong>Seri / Paralel Direnç:</strong><br>
      • Seri: \(R_{\text{ges}} = R_1 + R_2 + \dots\)<br>
      • Paralel: \(G_{\text{ges}} = \dfrac{1}{R_{\text{ges}}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots\)<br>
      • 2 Paralel: \(R_1 \parallel R_2 = \dfrac{R_1 R_2}{R_1 + R_2}\)<br>
      • \(n\) Eşit: Seri \(= nR\), Paralel \(= R/n\)
    </div>
  </div>
</div>

<!-- AUFGABE 10 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 10: Laden eines Akkumulators (Sayfa 17 — 10.1–10.5)</div>
    <span class="slide-badge">A. 10.1 – 10.5</span>
  </div>
  <p>Verilen: AAA Akü (\(U = 1{,}2\,\text{V},\; Q = 1000\,\text{mAh} = 1\,\text{Ah}\)), şarj süresi \(t = 10\,\text{h}\).</p>
  <div class="formula-box">
    <ul>
      <li><strong>10.1. Sabit Akım ve Depolanan Yük:</strong>
        \[ I = \frac{Q}{t} = \frac{1000\,\text{mAh}}{10\,\text{h}} = \mathbf{100\,\text{mA} = 0{,}1\,\text{A}} \]
        SI biriminde yük: \(Q = 1\,\text{Ah} = 1\,\text{A}\cdot 3600\,\text{s} = \mathbf{3600\,\text{A}\cdot\text{s} = 3600\,\text{C} = 3{,}6\,\text{kC}}\).
      </li>
      <li><strong>10.2. Bakır Tel (Cu-Litze) Kontrolü (\(d = 0{,}42\,\text{mm},\; J_{\max} = 15\,\text{A/mm}^2\)):</strong><br>
        Kesit alanı: \(A = \pi\dfrac{d^2}{4} = \pi\cdot\dfrac{(0{,}42\,\text{mm})^2}{4} = \pi\cdot 0{,}0441\,\text{mm}^2 \approx \mathbf{0{,}13854\,\text{mm}^2}\).<br>
        Maksimum izin verilen akım:
        \[ I_{\max} = J_{\max}\cdot A = 15\,\frac{\text{A}}{\text{mm}^2}\cdot 0{,}13854\,\text{mm}^2 \approx \mathbf{2{,}078\,\text{A}} \]
        (Veya gerçek akım yoğunluğu \(J = \frac{0{,}1\,\text{A}}{0{,}13854\,\text{mm}^2} = 0{,}722\,\text{A/mm}^2 \ll 15\,\text{A/mm}^2\).)<br>
        <strong>Sonuç: EVET (Ja)</strong>, kablo güvenle kullanılabilir (\(0{,}1\,\text{A} \ll 2{,}08\,\text{A}\))!
      </li>
      <li><strong>10.3. Elektronların Sürüklenme Hızı (\(U=1{,}2\,\text{V},\; d=20\,\text{cm},\; \mu_n=50\,\text{cm}^2/(\text{V}\cdot\text{s})\)):</strong>
        \[ E = \frac{U}{d} = \frac{1{,}2\,\text{V}}{20\,\text{cm}} = 0{,}06\,\frac{\text{V}}{\text{cm}} \quad (= 6\,\text{V/m}) \]
        \[ v_D = \mu_n\cdot E = 50\,\frac{\text{cm}^2}{\text{V}\cdot\text{s}}\cdot 0{,}06\,\frac{\text{V}}{\text{cm}} = \mathbf{3\,\frac{\text{cm}}{\text{s}} = 0{,}03\,\frac{\text{m}}{\text{s}}} \]
      </li>
      <li><strong>10.4. 🚨 KLASİK KAVRAMSAL TUZAK: Akım kaynağı açıldıktan ne kadar sonra aküye bir elektron girer?</strong><br>
        <strong>CEVAP: ANINDA (\(t \approx 0\,\text{s}\), elektrik alanın ışık hızına yakın yayılma süresi ~1 ns)!</strong><br>
        <em>Neden \(20\,\text{cm} / 3\,\text{cm/s} = 6{,}67\,\text{s}\) DEĞİL?</em> Çünkü bakır tel zaten baştan sona serbest elektronlarla <strong>tamamen doludur</strong> (suyla dolu bir bahçe hortumu gibi!). Musluğu açtığında hortumun diğer ucundan su <em>hemen</em> akar — akünün hemen girişindeki elektron anında içeri itilir!
      </li>
      <li><strong>10.5. PCB Bakır Yolu (Streifenleitung) Gerilim Düşümü:</strong><br>
        \(l = 3\,\text{cm} = 0{,}03\,\text{m},\; b = 2\,\text{mm},\; h = 35\,\mu\text{m} = 0{,}035\,\text{mm},\; I = 250\,\text{mA} = 0{,}25\,\text{A}\).<br>
        (Bakır özgül direnci Aufgabe 12.1'den: \(\rho_{\text{Cu}} = 17{,}5\,\text{m}\Omega\cdot\text{mm}^2/\text{m} = 1{,}75\cdot 10^{-8}\,\Omega\cdot\text{m}\))<br>
        Dikdörtgen kesit: \(A = b\cdot h = 2\,\text{mm}\cdot 0{,}035\,\text{mm} = \mathbf{0{,}07\,\text{mm}^2}\).<br>
        \[ R = \rho_{\text{Cu}}\cdot\frac{l}{A} = 17{,}5\,\frac{\text{m}\Omega\cdot\text{mm}^2}{\text{m}}\cdot\frac{0{,}03\,\text{m}}{0{,}07\,\text{mm}^2} = \mathbf{7{,}5\,\text{m}\Omega} \]
        \[ U = R\cdot I = 7{,}5\,\text{m}\Omega\cdot 0{,}25\,\text{A} = \mathbf{1{,}875\,\text{mV}} \]
        <em>(Not: Eğer ders kitabındaki \(\kappa_{\text{Cu}} = 56\,\text{MS/m}\) kullanılırsa \(R = 7{,}65\,\text{m}\Omega \Rightarrow U = 1{,}91\,\text{mV}\) çıkar; sınavda verilen \(\rho/\kappa\) değerini kullan!)</em>
      </li>
    </ul>
  </div>
</div>

<!-- AUFGABE 11 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 11: Zählpfeilsysteme 1 — VZS & EZS Uygulaması (Sayfa 18)</div>
    <span class="slide-badge">A. 11.1 – 11.2</span>
  </div>
  <div class="grid-2" style="align-items:center">
    <div class="diagram-box" style="margin:0">
      <svg viewBox="0 0 340 205" width="320" height="192" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#dc2626"/></marker>
          <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#00549f"/></marker>
          <marker id="arrBlk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#152238"/></marker>
        </defs>
        <!-- Top & bottom rails -->
        <line x1="55" y1="20" x2="265" y2="20" stroke="#152238" stroke-width="2.2"/>
        <line x1="55" y1="188" x2="265" y2="188" stroke="#152238" stroke-width="2.2"/>
        <!-- 3 branches at x=55, 160, 265 -->
        <g stroke="#152238" stroke-width="2">
          <line x1="55" y1="20" x2="55" y2="188"/>
          <line x1="160" y1="20" x2="160" y2="188"/>
          <line x1="265" y1="20" x2="265" y2="188"/>
        </g>
        <!-- Resistors -->
        <rect x="46" y="42" width="18" height="40" fill="#fff" stroke="#152238" stroke-width="2"/>
        <rect x="151" y="42" width="18" height="40" fill="#fff" stroke="#152238" stroke-width="2"/>
        <rect x="256" y="42" width="18" height="40" fill="#fff" stroke="#152238" stroke-width="2"/>
        <!-- Sources -->
        <circle cx="55" cy="146" r="16" fill="#fff" stroke="#152238" stroke-width="2"/><line x1="55" y1="130" x2="55" y2="162" stroke="#152238" stroke-width="2"/>
        <circle cx="160" cy="146" r="16" fill="#fff" stroke="#152238" stroke-width="2"/><line x1="160" y1="130" x2="160" y2="162" stroke="#152238" stroke-width="2"/>
        <circle cx="265" cy="146" r="16" fill="#fff" stroke="#152238" stroke-width="2"/><line x1="265" y1="130" x2="265" y2="162" stroke="#152238" stroke-width="2"/>

        <!-- Given U1, U2, U3 arrows (DOWN - black) -->
        <line x1="78" y1="130" x2="78" y2="164" stroke="#152238" stroke-width="2" marker-end="url(#arrBlk)"/>
        <text x="84" y="151" font-size="11" font-weight="700">U₁=2V</text>
        <line x1="183" y1="130" x2="183" y2="164" stroke="#152238" stroke-width="2" marker-end="url(#arrBlk)"/>
        <text x="189" y="151" font-size="11" font-weight="700">U₂=0V</text>
        <line x1="288" y1="130" x2="288" y2="164" stroke="#152238" stroke-width="2" marker-end="url(#arrBlk)"/>
        <text x="294" y="151" font-size="11" font-weight="700">U₃=0V</text>

        <!-- Added I1, I2, I3 arrows (UP above sources -> EZS!) -->
        <line x1="55" y1="122" x2="55" y2="96" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrRed)"/>
        <text x="64" y="112" font-size="11.5" font-weight="800" fill="#dc2626">I₁↑</text>
        <line x1="160" y1="122" x2="160" y2="96" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrRed)"/>
        <text x="169" y="112" font-size="11.5" font-weight="800" fill="#dc2626">I₂↑</text>
        <line x1="265" y1="122" x2="265" y2="96" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrRed)"/>
        <text x="274" y="112" font-size="11.5" font-weight="800" fill="#dc2626">I₃↑</text>

        <!-- Added UR1, UR2, UR3 arrows (UP alongside resistors -> VZS!) -->
        <line x1="32" y1="82" x2="32" y2="42" stroke="#00549f" stroke-width="2.2" marker-end="url(#arrBlue)"/>
        <text x="6" y="66" font-size="10.5" font-weight="800" fill="#00549f">U_R1</text>
        <line x1="137" y1="82" x2="137" y2="42" stroke="#00549f" stroke-width="2.2" marker-end="url(#arrBlue)"/>
        <text x="108" y="66" font-size="10.5" font-weight="800" fill="#00549f">U_R2</text>
        <line x1="242" y1="82" x2="242" y2="42" stroke="#00549f" stroke-width="2.2" marker-end="url(#arrBlue)"/>
        <text x="213" y="66" font-size="10.5" font-weight="800" fill="#00549f">U_R3</text>

        <text x="70" y="66" font-size="11" font-weight="700">R₁=1k</text>
        <text x="175" y="66" font-size="11" font-weight="700">R₂=1k</text>
        <text x="280" y="66" font-size="11" font-weight="700">R₃=2k</text>
      </svg>
      <div class="diagram-caption">11.1 Çözümü: Kaynaklar AŞAĞI ⇒ EZS için akımlar YUKARI! Akımlar dirençlerden YUKARI geçtiği için VZS gereği U_R1, U_R2, U_R3 de YUKARI çizilir!</div>
    </div>

    <div class="formula-box" style="margin:0">
      <p><strong>11.2. Akım Hesapları (\(U_2=U_3=0\,\text{V} \Rightarrow\) Kısa Devre!):</strong></p>
      \(U_2\) ve \(U_3\) düz tel (kısa devre) olduğu için \(R_2\) ile \(R_3\) paraleldir:
      \[ R_{23} = R_2 \parallel R_3 = \frac{1\,\text{k}\Omega\cdot 2\,\text{k}\Omega}{1\,\text{k}\Omega + 2\,\text{k}\Omega} = \frac{2}{3}\,\text{k}\Omega \]
      Toplam direnç: \(R_{\text{ges}} = R_1 + R_{23} = 1 + \frac{2}{3} = \dfrac{5}{3}\,\text{k}\Omega\).
      \[ I_1 = \frac{U_1}{R_{\text{ges}}} = \frac{2\,\text{V}}{\frac{5}{3}\,\text{k}\Omega} = \frac{6}{5}\,\text{mA} = \mathbf{+1{,}2\,\text{mA}} \]
      \(I_1\) üst düğüme gelip \(R_2\) ve \(R_3\)'ten <strong>AŞAĞI</strong> akar — ama oklarımız \(I_2, I_3\) <strong>YUKARI</strong> yönlüdür! Dolayısıyla eksi işareti alırlar (Akım Bölücü):
      \[ I_2 = -I_1\cdot\frac{R_3}{R_2+R_3} = -1{,}2\,\text{mA}\cdot\frac{2}{3} = \mathbf{-0{,}8\,\text{mA}} \]
      \[ I_3 = -I_1\cdot\frac{R_2}{R_2+R_3} = -1{,}2\,\text{mA}\cdot\frac{1}{3} = \mathbf{-0{,}4\,\text{mA}} \]
      <em>KCL Sağlama:</em> \(I_1 + I_2 + I_3 = 1{,}2 - 0{,}8 - 0{,}4 = 0\) ✓!
    </div>
  </div>
</div>

<!-- AUFGABE 12 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 12: Widerstände, E12 Serisi, Renk Kodu & LED Tasarımı (Sayfa 19–20)</div>
    <span class="slide-badge">A. 12.1 – 12.6</span>
  </div>
  <div class="formula-box">
    <ul>
      <li><strong>12.1 (a):</strong> \(\rho = 17{,}5\,\text{m}\Omega\cdot\text{mm}^2/\text{m},\; A = 0{,}01\,\text{mm}^2,\; L = 2\,\text{m}\):
        \[ R = \rho\cdot\frac{L}{A} = 17{,}5\cdot 10^{-3}\,\frac{\Omega\cdot\text{mm}^2}{\text{m}}\cdot\frac{2\,\text{m}}{0{,}01\,\text{mm}^2} = 17{,}5\cdot 10^{-3}\cdot 200\,\Omega = \mathbf{3{,}5\,\Omega} \]
      </li>
      <li><strong>12.1 (b) Seri Bağlantı İspatı:</strong> Aynı kesit \(A\), uzunluklar \(L_1, L_2, L_3\) uç uca bağlanınca toplam boy \(L_{\text{ges}} = L_1 + L_2 + L_3\):
        \[ R_{\text{ges}} = \rho\frac{L_1+L_2+L_3}{A} = \rho\frac{L_1}{A} + \rho\frac{L_2}{A} + \rho\frac{L_3}{A} = R_1 + R_2 + R_3 \quad (\text{Eşitse: } R_{\text{ges}} = 3R) \]
      </li>
      <li><strong>12.2. Paralel Bağlantı İspatı:</strong> Gerilim \(U\) ortak, akımlar toplanır \(I_{\text{ges}} = I_1+I_2+I_3 = \frac{U}{R_1}+\frac{U}{R_2}+\frac{U}{R_3} = U\left(\frac{1}{R_1}+\frac{1}{R_2}+\frac{1}{R_3}\right)\):
        \[ \frac{1}{R_{\text{ges}}} = \frac{1}{R_1}+\frac{1}{R_2}+\frac{1}{R_3} \;\Longrightarrow\; R_{\text{ges}} = \frac{R_1 R_2 R_3}{R_1 R_2 + R_1 R_3 + R_2 R_3} \]
        Eşitse: \(\mathbf{R_{\text{ges}} = \dfrac{R}{3}}\). İki farklı direnç için: \(\mathbf{R_{\text{ges}} = \dfrac{R_1\cdot R_2}{R_1 + R_2}}\).
      </li>
      <li><strong>12.3. \(2R = 7\,\Omega\) nasıl elde edilir?</strong><br>
        ✅ <strong>(a)</strong> İki \(R\) seri (\(R+R=2R\)) &nbsp;|&nbsp; ❌ (b) Paralel (\(R/2\)) &nbsp;|&nbsp; ✅ <strong>(c)</strong> Boy \(4\,\text{m}\) (\(2L \Rightarrow 2R\)) &nbsp;|&nbsp; ❌ (d) \(L_2=1\,\text{m}, A_2=0{,}02\,\text{mm}^2 \Rightarrow R_2 = \frac{1/2}{2}R = R/4\)!
      </li>
      <li><strong>12.4. \(R/2 = 1{,}75\,\Omega\) nasıl elde edilir?</strong><br>
        ❌ (a) Seri (\(2R\)) &nbsp;|&nbsp; ✅ <strong>(b)</strong> İki \(R\) paralel (\(R/2\)) &nbsp;|&nbsp; ❌ (c) \(A = 0{,}05\,\text{mm}^2\) (\(5\times\) kesit \(\Rightarrow R/5\), \(R/2\) değil — <code>0,05</code> vs <code>0,02</code> tuzağına dikkat!)
      </li>
    </ul>
  </div>

  <h3>12.5. LED Ön Direnci, E12 Serisi & 4-Halka Renk Kodu (Sayfa 19)</h3>
  <div class="formula-box">
    Verilen: \(U_{\text{ges}} = 12\,\text{V}\), LED \(U_F = 2\,\text{V}\), \(I_F = 20\,\text{mA}\).<br>
    Direnç üzerindeki gerilim: \(U_{R_v} = U_{\text{ges}} - U_F = 12\,\text{V} - 2\,\text{V} = 10\,\text{V}\).<br>
    \[ R_v = \frac{U_{R_v}}{I_F} = \frac{10\,\text{V}}{20\cdot 10^{-3}\,\text{A}} = \mathbf{500\,\Omega} \]
    <strong>E12 Serisi Değerleri:</strong> <code>10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82</code> (\(\times 10^n\), tolerans \(\pm 10\%\) = Gümüş/Silber).<br>
    \(500\,\Omega\) E12'de yoktur (\(470\,\Omega\) ile \(560\,\Omega\) arasında). LED'den \(20\,\text{mA}\)'den fazla akım geçip LED'i yakmaması için <strong>bir üst değer olan \(560\,\Omega\)</strong> seçilir! (\(I_{\text{gerçek}} = \frac{10\,\text{V}}{560\,\Omega} = 17{,}9\,\text{mA} < 20\,\text{mA}\) ✓).<br>
    <strong>Renk Kodu (\(560\,\Omega = 56 \times 10^1\,\Omega,\; \pm 10\%\)):</strong> <strong>Grün (5) — Blau (6) — Braun (\(\times 10^1\)) — Silber (\(\pm 10\%\))</strong>!
  </div>

  <!-- 560 Ohm Resistor Visual SVG -->
  <div class="diagram-box">
    <svg viewBox="0 0 460 95" width="430" height="88" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="42" x2="115" y2="42" stroke="#64748b" stroke-width="5"/>
      <line x1="345" y1="42" x2="440" y2="42" stroke="#64748b" stroke-width="5"/>
      <rect x="115" y="18" width="230" height="48" rx="16" fill="#e6cfa8" stroke="#8a6d3b" stroke-width="2"/>
      <!-- 4 bands -->
      <rect x="148" y="18" width="18" height="48" fill="#16a34a"/>
      <rect x="190" y="18" width="18" height="48" fill="#2563eb"/>
      <rect x="232" y="18" width="18" height="48" fill="#78350f"/>
      <rect x="296" y="18" width="16" height="48" fill="#94a3b8"/>
      <g font-size="11" font-weight="700" text-anchor="middle">
        <text x="157" y="84" fill="#15803d">Grün (5)</text>
        <text x="199" y="84" fill="#1d4ed8">Blau (6)</text>
        <text x="241" y="84" fill="#78350f">Braun (×10¹)</text>
        <text x="308" y="84" fill="#475569">Silber (±10%)</text>
      </g>
    </svg>
    <div class="diagram-caption">Renk Kodu Ezber (0→9): 0:Schwarz, 1:Braun, 2:Rot, 3:Orange, 4:Gelb, 5:Grün, 6:Blau, 7:Violett, 8:Grau, 9:Weiß | Tolerans: Gold ±5%, Silber ±10%.</div>
  </div>

  <h3>12.6. Yüksek Güçlü LED — Güç Kaybı (Leistungsverlust) Tuzağı! (Sayfa 20)</h3>
  <div class="formula-box">
    Verilen: \(U_{\text{ges}} = 12\,\text{V},\; U_F = 3{,}3\,\text{V},\; I_F = 3000\,\text{mA} = 3\,\text{A}\).
    \[ U_{R_v} = 12\,\text{V} - 3{,}3\,\text{V} = 8{,}7\,\text{V} \;\Longrightarrow\; R_v = \frac{8{,}7\,\text{V}}{3\,\text{A}} = \mathbf{2{,}9\,\Omega} \]
    Uygun E-serisi: <strong>E24 → \(3{,}0\,\Omega\)</strong> (veya E12 → \(3{,}3\,\Omega\)).<br>
    <strong>🔥 SATIN ALIRKEN NEYE DİKKAT EDİLMELİ? (ÇOK ÖNEMLİ!)</strong>
    \[ P_{R_v} = U_{R_v}\cdot I_F = 8{,}7\,\text{V}\cdot 3\,\text{A} = \mathbf{26{,}1\,\text{W}} \quad (\text{E24 } 3{,}0\,\Omega\text{ ile: } P = \frac{8{,}7^2}{3{,}0} = 25{,}23\,\text{W}) \]
    Standart \(\frac{1}{4}\,\text{W}\) direnç anında alev alır! En az <strong>30 W'lık soğutuculu yüksek güç direnci (Hochlastwiderstand mit Kühlkörper)</strong> gerekir. Üstelik verim korkunçtur (\(\eta = \frac{3{,}3}{12} = 27{,}5\%\), enerjinin %72,5'i ısıya gider!). Gerçekte bu yüzden yüksek güçlü LED'ler dirençle değil, verimli bir <strong>anahtarlamalı sabit akım sürücüsü (Schaltregler / Konstantstromquelle)</strong> ile sürülür!
  </div>
</div>
`;

/* ============================================================================
   ET1 KAPITEL 05B: REIHEN-PARALLEL & LADESCHALTUNG / BÄUME (AUFGABEN 13–14)
============================================================================ */
window.SECTIONS['sec-et-kap5b'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">⚡ ET1 • Kapitel 05B (Sayfa 21–25)</span>
    <span class="hero-tag">🕸️ Aufgaben 13 & 14 Eksiksiz</span>
    <span class="hero-tag">🌳 8 Spanning Tree (Bäume) & Kısa Devre Tuzağı</span>
  </div>
  <h1>ET1 — Kapitel 05B: Reihen-Parallelschaltung & Ladeschaltung (Ağ Topolojisi)</h1>
  <p>5 direnç ağının adım adım eşdeğer direnç çözümleri (13.5'teki efsane kısa devre 7 kΩ tuzağı dahil!), ardından E-Bike şarj devresinde düğüm, dal, <strong>tüm 8 olası ağaç (Bäume)</strong> çizimi ve 10 denklemli sistem analizi.</p>
</div>

<!-- AUFGABE 13 -->
<div class="card">
  <div class="card-header">
    <div><div class="card-title">📝 Aufgabe 13: Reihen-Parallelschaltung (Sayfa 21–22 — Tüm 5 Devre!)</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">A. 13.1 – 13.5</span>
      <button class="done-toggle" data-done="sec-et-kap5b">☐ Tamamlandı</button>
    </div>
  </div>

  <div class="formula-box">
    <p><strong>13.1.</strong> \(100\,\Omega\) seri \((150\,\Omega \parallel 300\,\Omega)\) seri \((120\,\Omega \parallel 240\,\Omega \parallel 400\,\Omega)\):</p>
    <ul>
      <li>\(R_{\text{orta}} = 150 \parallel 300 = \dfrac{150\cdot 300}{150+300} = \dfrac{45\,000}{450} = \mathbf{100\,\Omega}\).</li>
      <li>\(R_{\text{sağ}} = \left(\dfrac{1}{120}+\dfrac{1}{240}+\dfrac{1}{400}\right)^{-1} = \left(\dfrac{10+5+3}{1200}\right)^{-1} = \dfrac{1200}{18} = \mathbf{\dfrac{200}{3}\,\Omega \approx 66{,}67\,\Omega}\).</li>
      <li>\(R_{AB} = 100 + 100 + \dfrac{200}{3} = \mathbf{\dfrac{800}{3}\,\Omega \approx 266{,}67\,\Omega}\).</li>
    </ul>

    <p><strong>13.2. Sembolik:</strong> \(R_1\) seri \((R_2 \parallel R_3 \parallel R_4)\):</p>
    \[ R_{AB} = R_1 + \left(\frac{1}{R_2}+\frac{1}{R_3}+\frac{1}{R_4}\right)^{-1} = R_1 + \left(\frac{R_3 R_4 + R_2 R_4 + R_2 R_3}{R_2 R_3 R_4}\right)^{-1} = \mathbf{R_1 + \frac{R_2 R_3 R_4}{R_2 R_3 + R_2 R_4 + R_3 R_4}} \]

    <p><strong>13.3. A (sol-alt) ile B (sağ-orta) arası iki paralel ana yol!</strong></p>
    <ul>
      <li>Üst yol (A'dan yukarı \(3\,\Omega\), sonra \((2\,\Omega \parallel 6\,\Omega)\) ile B'ye):
        \(R_{\text{üst}} = 3\,\Omega + \dfrac{2\cdot 6}{2+6}\,\Omega = 3 + 1{,}5 = \mathbf{4{,}5\,\Omega}\).</li>
      <li>Alt yol (A'dan sağa \(5\,\Omega\), sonra yukarı \(4\,\Omega\) ile B'ye):
        \(R_{\text{alt}} = 5\,\Omega + 4\,\Omega = \mathbf{9\,\Omega}\).</li>
      <li>İki yol A–B arasında paralel: \(R_{AB} = 4{,}5 \parallel 9 = \dfrac{4{,}5\cdot 9}{4{,}5+9} = \dfrac{40{,}5}{13{,}5} = \mathbf{3\,\Omega}\)!</li>
    </ul>

    <p><strong>13.4. İç içe seri-paralel:</strong> \(R_{AB} = 3\,\Omega + \Big[10\,\Omega \;\Big\|\; \big(7\,\Omega + [(2\,\Omega+8\,\Omega) \parallel 40\,\Omega]\big)\Big]\):</p>
    <ol>
      <li>En iç seri: \(2\,\Omega + 8\,\Omega = 10\,\Omega\).</li>
      <li>\(10\,\Omega \parallel 40\,\Omega = \dfrac{10\cdot 40}{10+40} = \dfrac{400}{50} = 8\,\Omega\).</li>
      <li>Alt dal: \(7\,\Omega + 8\,\Omega = 15\,\Omega\).</li>
      <li>Üst dal ile paralel: \(10\,\Omega \parallel 15\,\Omega = \dfrac{10\cdot 15}{10+15} = \dfrac{150}{25} = 6\,\Omega\).</li>
      <li>Giriş direnciyle seri: \(R_{AB} = 3\,\Omega + 6\,\Omega = \mathbf{9\,\Omega}\)!</li>
    </ol>
  </div>

  <h3>13.5. 🚨 MEŞHUR RWTH TUZAĞI: Renkli Düğüm Boyama ile Kısa Devre Edilen \(7\,\text{k}\Omega\)!</h3>
  <div class="diagram-box">
    <svg viewBox="0 0 600 175" width="560" height="164" xmlns="http://www.w3.org/2000/svg">
      <!-- Node X (BLUE): bottom of 4k to left of 17k, 33k, 5k -->
      <!-- Node B (RED): right of 16k, 33k, 28k AND BOTH SIDES OF 7k! -->
      <line x1="35" y1="32" x2="65" y2="32" stroke="#152238" stroke-width="2.5"/>
      <circle cx="35" cy="32" r="4" fill="#fff" stroke="#152238" stroke-width="2"/><text x="20" y="36" font-size="13" font-weight="800">A</text>
      <line x1="65" y1="32" x2="65" y2="140" stroke="#152238" stroke-width="2.2"/>
      <rect x="57" y="62" width="16" height="44" fill="#fff" stroke="#152238" stroke-width="2"/>
      <text x="50" y="88" text-anchor="end" font-size="11.5" font-weight="700">4 kΩ</text>

      <!-- BLUE NODE X -->
      <g stroke="#00549f" stroke-width="3" fill="none">
        <polyline points="65,140 165,140"/>
        <polyline points="98,140 98,32 165,32"/>
        <polyline points="122,32 122,86 225,86"/>
      </g>
      <circle cx="98" cy="140" r="4" fill="#00549f"/><circle cx="122" cy="32" r="4" fill="#00549f"/>
      <text x="84" y="158" font-size="11" font-weight="800" fill="#00549f">Düğüm X (Mavi)</text>

      <!-- Resistors between X and B -->
      <rect x="165" y="24" width="44" height="16" fill="#fff" stroke="#152238" stroke-width="2"/><text x="187" y="18" text-anchor="middle" font-size="11" font-weight="700">17 kΩ</text>
      <line x1="209" y1="32" x2="265" y2="32" stroke="#152238" stroke-width="2"/>
      <rect x="265" y="24" width="44" height="16" fill="#fff" stroke="#152238" stroke-width="2"/><text x="287" y="18" text-anchor="middle" font-size="11" font-weight="700">16 kΩ</text>

      <rect x="225" y="78" width="48" height="16" fill="#fff" stroke="#152238" stroke-width="2"/><text x="249" y="72" text-anchor="middle" font-size="11" font-weight="700">33 kΩ</text>

      <rect x="165" y="132" width="44" height="16" fill="#fff" stroke="#152238" stroke-width="2"/><text x="187" y="126" text-anchor="middle" font-size="11" font-weight="700">5 kΩ</text>
      <line x1="209" y1="140" x2="265" y2="140" stroke="#152238" stroke-width="2"/>
      <rect x="265" y="132" width="44" height="16" fill="#fff" stroke="#152238" stroke-width="2"/><text x="287" y="126" text-anchor="middle" font-size="11" font-weight="700">28 kΩ</text>

      <!-- RED NODE B (includes the vertical shorting wire!) -->
      <g stroke="#dc2626" stroke-width="3" fill="none">
        <polyline points="309,32 520,32"/>
        <polyline points="273,86 380,86 380,140"/>
        <polyline points="309,140 480,140 480,106"/>
        <!-- Vertical short circuit wire! -->
        <line x1="425" y1="32" x2="425" y2="140"/>
        <line x1="480" y1="32" x2="480" y2="62"/>
      </g>
      <circle cx="425" cy="32" r="4.5" fill="#dc2626"/><circle cx="425" cy="140" r="4.5" fill="#dc2626"/>
      <circle cx="380" cy="140" r="4" fill="#dc2626"/><circle cx="480" cy="32" r="4" fill="#dc2626"/>
      <circle cx="520" cy="32" r="4" fill="#fff" stroke="#dc2626" stroke-width="2.2"/><text x="536" y="36" font-size="13" font-weight="800" fill="#dc2626">B</text>

      <!-- Shorted 7kΩ -->
      <rect x="472" y="62" width="16" height="44" fill="#fee2e2" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/>
      <line x1="466" y1="66" x2="494" y2="102" stroke="#dc2626" stroke-width="2.5"/>
      <text x="500" y="80" font-size="11" font-weight="800" fill="#dc2626">7 kΩ</text>
      <text x="500" y="96" font-size="10.5" font-weight="800" fill="#dc2626">KISA DEVRE!</text>
      <text x="425" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">Dikey tel B düğümünü alta bağlar → 7 kΩ elenir!</text>
    </svg>
    <div class="diagram-caption">Aufgabe 13.5 Çözümü: Dikey kırmızı tel 7 kΩ'un üst ve alt ucunu doğrudan birleştirdiği için 7 kΩ KISA DEVREDİR (I=0)! Kalan 3 kol Mavi (X) ile Kırmızı (B) arasında paraleldir: (17+16)kΩ ‖ 33kΩ ‖ (5+28)kΩ = 33 ‖ 33 ‖ 33 = 11 kΩ!</div>
  </div>
  <div class="formula-box">
    \[ R_{\text{par}} = (17+16)\,\text{k}\Omega \;\|\; 33\,\text{k}\Omega \;\|\; (5+28)\,\text{k}\Omega = 33\,\text{k}\Omega \parallel 33\,\text{k}\Omega \parallel 33\,\text{k}\Omega = \frac{33\,\text{k}\Omega}{3} = 11\,\text{k}\Omega \]
    \[ R_{AB} = 4\,\text{k}\Omega + 11\,\text{k}\Omega = \mathbf{15\,\text{k}\Omega} \]
  </div>
</div>

<!-- AUFGABE 14 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">📝 Aufgabe 14: E-Bike Ladeschaltung — Sistematik Ağ Analizi & 8 Ağaç (Sayfa 23–25)</div>
    <span class="slide-badge">A. 14.1 – 14.10</span>
  </div>

  <div class="formula-box">
    <ul>
      <li><strong>14.1. Knoten (Düğüm) nedir? Kaç tane var?</strong> En az 3 dalın (Zweig) birleştiği bağlantı noktasıdır. Bu devrede \(\mathbf{k = 3}\) düğüm vardır: Alt referans tel (<strong>Düğüm 0 / Bezugsknoten</strong>), \(R_i - R_b - R_1\) kavşağı (<strong>Düğüm 1</strong>), \(R_1 - R_2 - R_3\) kavşağı (<strong>Düğüm 2</strong>). <em>(Not: \(R_i\) yanındaki küçük açık daireler şarj cihazının fiş uçlarıdır, düğüm değildir!)</em></li>
      <li><strong>14.2. Zweig (Dal) nedir? Kaç tane var?</strong> İki düğüm arasındaki seri bağlı bir veya birden fazla elemandan (ve aynı akımı taşıyan) yoldur. Toplam \(\mathbf{z = 5}\) dal vardır:<br>
        <strong>Zweig 1:</strong> Şarj cihazı (\(U_e, R_i\)) [0–1 arası] &nbsp;|&nbsp; <strong>Zweig 2:</strong> Akü (\(U_b, R_b\)) [0–1 arası] &nbsp;|&nbsp; <strong>Zweig 3:</strong> Regler (\(R_1\)) [1–2 arası] &nbsp;|&nbsp; <strong>Zweig 4:</strong> Steuergerät (\(R_2\)) [2–0 arası] &nbsp;|&nbsp; <strong>Zweig 5:</strong> Licht (\(R_3\)) [2–0 arası].</li>
      <li><strong>14.3. Sistematik Oklar & Referans Düğüm:</strong> Alt tel referans (\(\Phi_0 = 0\,\text{V}\)) seçilir. Tüm dallarda VZS seçilir: \(U_1, U_2\) Düğüm 1'den 0'a (aşağı), \(I_1, I_2\) aşağı; \(U_3, I_3\) Düğüm 1'den 2'ye (sağa); \(U_4, U_5, I_4, I_5\) Düğüm 2'den 0'a (aşağı).<br>
        Referans düğüme bakmayan \(U_3\) gerilimi, düğüm potansiyellerinin farkı (Masche) ile bulunur: \(\mathbf{U_3 = \Phi_1 - \Phi_2 = U_2 - U_4}\).</li>
      <li><strong>14.4. Baum (Ağaç / Spanning Tree) nedir?</strong> Ağdaki <strong>tüm \(k\) düğümü</strong> birleştiren ancak <strong>hiçbir kapalı çevre (Masche) içermeyen</strong> alt graftır! Daima tam <strong>\(k - 1 = 2\)</strong> daldan (Baumzweige) oluşur; geriye kalan \(z - (k-1) = 3\) dal ise <strong>Sehnen (Kirişler)</strong> adını alır ve her kiriş tek bir bağımsız Masche oluşturur!</li>
    </ul>
  </div>

  <!-- ALL 8 TREES FROM PAGE 24 IN SVG! -->
  <h4>Sayfa 24 — Olası TÜM 8 Ağaç (Bäume): Yeşil kalın = Ağaç Dalları (2 adet), Kırmızı kesikli = Kirişler/Sehnen (3 adet)</h4>
  <div class="diagram-box" id="trees8Container"></div>

  <div class="formula-box">
    <ul>
      <li><strong>14.5 & 14.6. Bilinmeyen ve Denklem Sayısı:</strong> \(z\) dallı bir ağda her dalın bir gerilimi ve bir akımı olduğundan \(\mathbf{2z = 10}\) bağımsız bilinmeyen (\(U_1\dots U_5,\; I_1\dots I_5\)) vardır. Çözüm için tam <strong>10 bağımsız denklem</strong> gerekir:<br>
        • \(k - 1 = 3 - 1 = \mathbf{2}\) bağımsız Düğüm Denklemi (KCL)<br>
        • \(z - (k-1) = 5 - 2 = \mathbf{3}\) bağımsız Çevre Denklemi (KVL)<br>
        • \(z = \mathbf{5}\) Dal/Eleman Denklemi (Ohm Yasası) \(\;\Longrightarrow\; 2 + 3 + 5 = \mathbf{10}\) denklem!</li>
      <li><strong>14.7. Tüm Düğüm Denklemleri (3'ü yazılır, sadece 2'si lineer bağımsızdır!):</strong><br>
        • Düğüm 1: \(I_1 + I_2 + I_3 = 0\)<br>
        • Düğüm 2: \(-I_3 + I_4 + I_5 = 0 \iff I_3 = I_4 + I_5\)<br>
        • Düğüm 0 (bağımlı!): \(-I_1 - I_2 - I_4 - I_5 = 0\) <em>(ilk ikisinin toplamının eksilisidir!)</em></li>
      <li><strong>14.8. Seçilen Ağaç \(\{Z_2, Z_4\}\) (Ağaç #7 ★) için 3 Bağımsız Masche Denklemi (Her kiriş 1 Masche!):</strong><br>
        • Kiriş \(Z_1\) ile: \(U_1 - U_2 = 0 \implies U_1 = U_2\)<br>
        • Kiriş \(Z_3\) ile: \(-U_2 + U_3 + U_4 = 0 \implies U_3 = U_2 - U_4\)<br>
        • Kiriş \(Z_5\) ile: \(-U_4 + U_5 = 0 \implies U_4 = U_5\)</li>
      <li><strong>14.9. Eksik 5 Dal Denklemi (Her Dal için Ohm Yasası — VZS'de!):</strong><br>
        • Dal 1 (Ladegerät): \(U_1 = U_e + R_i\cdot I_1\) &nbsp; <em>(Kontrol: \(62 + 5(-3{,}85) = 42{,}75\,\text{V} \approx 42{,}8\,\text{V}\) ✓!)</em><br>
        • Dal 2 (Akku): \(U_2 = U_b + R_b\cdot I_2\) &nbsp; <em>(Kontrol: \(25 + 5(3{,}55) = 42{,}75\,\text{V} \approx 42{,}8\,\text{V}\) ✓!)</em><br>
        • Dal 3 (Regler): \(U_3 = R_1\cdot I_3\) &nbsp; <em>(Kesin: \(125\cdot 0{,}3017 = 37{,}72\,\text{V} \approx 37{,}8\,\text{V}\) ✓!)</em><br>
        • Dal 4 (Steuergerät): \(U_4 = R_2\cdot I_4\) &nbsp; <em>(Kesin: \(100\cdot 0{,}0503 = 5{,}03\,\text{V} \approx 5{,}0\,\text{V}\) ✓!)</em><br>
        • Dal 5 (Licht): \(U_5 = R_3\cdot I_5\) &nbsp; <em>(Kesin: \(20\cdot 0{,}2514 = 5{,}03\,\text{V} \approx 5{,}0\,\text{V}\) ✓!)</em><br>
        <em>(\(I_1 = -3{,}85\,\text{A} < 0\) olması şarj cihazının VZS'ye göre güç ÜRETTİĞİNİ, \(I_2 = +3{,}55\,\text{A} > 0\) olması ise akünün ŞARJ OLDUĞUNU gösterir!)</em></li>
      <li><strong>14.10. Steuergerät (\(R_2\)) Gerilimi Şarj Cihazlı vs Şarj Cihazsız:</strong><br>
        • <strong>Şarj cihazı takılıyken (mit Ladegerät):</strong> \(\mathbf{U_4 = 5{,}0\,\text{V}}\) (kesin \(5{,}03\,\text{V}\)).<br>
        • <strong>Şarj cihazı çıkarıldığında (ohne Ladegerät):</strong> Dal 1 açık devre olur (\(I_1 = 0\))! Devrede sadece akü (\(U_b=25\,\text{V}, R_b=5\,\Omega\)), \(R_1=125\,\Omega\) ve paralel yük (\(R_2 \parallel R_3 = 100 \parallel 20 = \frac{2000}{120} = \frac{50}{3}\,\Omega \approx 16{,}67\,\Omega\)) kalır! Gerilim bölücü:
        \[ U_{4,\text{ohne}} = U_b\cdot\frac{R_2 \parallel R_3}{R_b + R_1 + (R_2 \parallel R_3)} = 25\,\text{V}\cdot\frac{\tfrac{50}{3}}{5 + 125 + \tfrac{50}{3}} = 25\,\text{V}\cdot\frac{50}{390 + 50} = 25\,\text{V}\cdot\frac{50}{440} = \frac{125}{44}\,\text{V} \approx \mathbf{2{,}84\,\text{V}} \]
        <em>Yorum:</em> Şarj cihazı çekilince gerilim \(5{,}0\,\text{V}\)'tan \(2{,}84\,\text{V}\)'a çöktü — bu yüzden gerçek E-Bike'larda sabit direnç \(R_1\) yerine aktif voltaj regülatörü kullanılır!
      </li>
    </ul>
  </div>
</div>
`;
