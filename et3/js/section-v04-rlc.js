window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET3 — V04 F.25–44: RLC-SCHWINGKREIS, DGL -> H(p), POLKREIS & PBZ
============================================================================ */
window.SECTIONS['sec-et3-v04-rlc'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 V04 F.25–44 (Tam Kapsam)</span>
    <span class="hero-tag">⚡ RLC-Schwingkreis (Kriech / Grenz / Schwing)</span>
    <span class="hero-tag">🔵 Polkreis &amp; Partialbruchzerlegung (PBZ)</span>
    <span class="hero-tag">🧪 Lab 5 İnteraktif RLC Simülatörü</span>
  </div>
  <h1>V04C: RLC-Schwingkreis, DGL → \(H(p)\), Polkreis &amp; Partialbruchzerlegung</h1>
  <p>Aynı seri RLC devresini önce <strong>zaman alanında</strong> diferansiyel denklem (DGL) + L'Hôpital ile, ardından <strong>Laplace alanında</strong> sadece cebir + <span class="de-term" data-tr="Kısmi kesirlere ayırma (Zuhaltemethode / Kapatma yöntemi)">Partialbruchzerlegung (PBZ)</span> ile çözüyoruz. Sonunda \(\omega_0\), <span class="de-term" data-tr="Sönümleme faktörü ξ: Salınım ile sönüm arasındaki oranı belirler">Dämpfungsfaktor \(\xi\)</span> ve \(i(t) = C\,\dot u_2(t) = C\cdot B\cdot h(t)\) altın bağlantısını üç durumda da doğruluyoruz!</p>
</div>

<!-- 1. ZAMAN ALANINDA RLC BASAMAK YANITI -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. RLC-Schwingkreis Basamak Yanıtı (Zaman Alanı DGL) — Fall I, II, III &amp; \(R=0\)</div>
    </div>
    <span class="slide-badge">V04 F.25–31</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Anahtar \(t=0\)'da Kapandığında Ne Olur?:</strong> Başlangıçta bobin akımı \(i(0)=0\) ve kondansatör gerilimi \(u_2(0)=0\)'dır. \(t=0\) anında \(B\) sabit gerilim kaynağını devreye bağladığımızda bobin akımın aniden sıçramasına, kondansatör de gerilimin aniden sıçramasına izin vermez! Bu yüzden \(t=0^+\) anında kaynak gerilimi \(B\)'nin tamamı bobin üzerine düşer (\(L\,\dot i(0) = B\)). Ardından direnç \(R\)'nin sürtünmesi ile \(LC\) salınım enerjisi yarışır: \(R\) çok büyükse sistem ağır ağır süzülür (<strong>Kriechfall</strong>), tam sınırdaysa salınımsız en hızlı şekilde hedefe varır (<strong>Grenzfall</strong>), \(R\) küçükse hedefi aşıp titreşerek oturur (<strong>Schwingfall</strong>)!
  </div>

  <!-- Inline SVG: V04 F.25 & F.33 RLC Series Circuit -->
  <div class="diagram-box">
    <svg viewBox="0 0 640 190" width="600" height="178" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrRlc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="arrRlcV" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--accent-cyan)"/>
        </marker>
      </defs>
      <!-- DC source B + Switch at t=0 -->
      <line x1="70" y1="45" x2="70" y2="85" stroke="var(--text)" stroke-width="2"/>
      <line x1="52" y1="85" x2="88" y2="85" stroke="var(--text)" stroke-width="2.6"/>
      <line x1="60" y1="95" x2="80" y2="95" stroke="var(--text)" stroke-width="2.6"/>
      <line x1="70" y1="95" x2="70" y2="150" stroke="var(--text)" stroke-width="2"/>
      <text x="46" y="80" font-size="12" font-weight="700" fill="var(--text)">+</text>
      <text x="46" y="108" font-size="12" font-weight="700" fill="var(--text)">−</text>
      <line x1="94" y1="74" x2="94" y2="112" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#arrRlcV)"/>
      <text x="102" y="98" font-size="13" font-weight="800" fill="var(--accent-cyan)">B</text>

      <!-- Switch t=0 -->
      <line x1="70" y1="45" x2="116" y2="45" stroke="var(--text)" stroke-width="2"/>
      <circle cx="118" cy="45" r="3" fill="var(--text)"/>
      <line x1="118" y1="45" x2="152" y2="29" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <path d="M 140,22 Q 150,31 151,41" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrRlc)"/>
      <text x="122" y="21" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">t = 0</text>
      <circle cx="156" cy="45" r="3" fill="var(--text)"/>

      <!-- u1(t) node & arrow -->
      <line x1="156" y1="45" x2="236" y2="45" stroke="var(--text)" stroke-width="2"/>
      <line x1="70" y1="150" x2="545" y2="150" stroke="var(--text)" stroke-width="2"/>
      <circle cx="195" cy="45" r="3" fill="var(--text)"/>
      <circle cx="195" cy="150" r="3" fill="var(--text)"/>
      <line x1="195" y1="53" x2="195" y2="142" stroke="var(--accent-cyan)" stroke-width="1.7" marker-end="url(#arrRlcV)"/>
      <text x="202" y="103" font-size="12.5" font-weight="700" fill="var(--accent-cyan)">u₁(t) = B·ε(t)</text>

      <!-- Resistor R -->
      <rect x="242" y="36" width="60" height="18" rx="3" fill="var(--surface-alt)" stroke="var(--text)" stroke-width="2"/>
      <text x="272" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">R</text>
      <line x1="302" y1="45" x2="338" y2="45" stroke="var(--text)" stroke-width="2"/>

      <!-- Inductor L (solid core block per RWTH slide) -->
      <rect x="338" y="36" width="62" height="18" rx="3" fill="var(--text)" stroke="var(--text)" stroke-width="2"/>
      <text x="369" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">L</text>

      <!-- Wire + current i(t) -->
      <line x1="400" y1="45" x2="545" y2="45" stroke="var(--text)" stroke-width="2"/>
      <line x1="418" y1="45" x2="456" y2="45" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#arrRlc)"/>
      <text x="437" y="31" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">i(t)</text>

      <!-- Capacitor C -->
      <circle cx="485" cy="45" r="3" fill="var(--text)"/>
      <circle cx="485" cy="150" r="3" fill="var(--text)"/>
      <line x1="485" y1="45" x2="485" y2="90" stroke="var(--text)" stroke-width="2"/>
      <line x1="467" y1="90" x2="503" y2="90" stroke="var(--text)" stroke-width="2.5"/>
      <line x1="467" y1="102" x2="503" y2="102" stroke="var(--text)" stroke-width="2.5"/>
      <line x1="485" y1="102" x2="485" y2="150" stroke="var(--text)" stroke-width="2"/>
      <text x="456" y="101" text-anchor="end" font-size="13" font-weight="800" fill="var(--text)">C</text>

      <!-- Output u2(t) -->
      <circle cx="545" cy="45" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="545" cy="150" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="545" y1="53" x2="545" y2="142" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#arrRlc)"/>
      <text x="556" y="102" font-size="13.5" font-weight="800" fill="var(--rwth-blue)">u₂(t)</text>
    </svg>
    <div class="diagram-caption">V04 F.25 RLC Devre Şeması: t = 0 anında anahtar kapanır (u₁(t) = B·ε(t)); başlangıçta i(0) = 0 ve u₂(0) = 0.</div>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Kirchhoff Maschenregel &amp; Karakteristik Denklem (V04 F.25–26)">
      <p>\(t \ge 0\) için çevre yasasını (<span class="de-term" data-tr="Kirchhoff çevre/göz gerilimleri kanunu">Maschenregel</span>) yazalım (\(u_2(0) = 0\)):</p>
      \[ u_1(t) = B = R\cdot i(t) + L\cdot \frac{di(t)}{dt} + \frac{1}{C}\int_{0}^{t} i(\tau)\,d\tau + \underbrace{u_2(0)}_{=0} \]
      <p>İntegralden kurtulmak için her iki tarafın \(t\)'ye göre türevini alalım (\(B\) sabit olduğu için türevi \(0\)):</p>
      \[ L\,\frac{d^2 i(t)}{dt^2} + R\,\frac{di(t)}{dt} + \frac{1}{C}\,i(t) = 0 \qquad \Longleftrightarrow \qquad L\ddot i + R\dot i + \frac{1}{C}i = 0 \]
      <p>Özfonksiyon çözümü \(i(t) = A e^{pt}\) (\(\dot i = pAe^{pt}\), \(\ddot i = p^2 Ae^{pt}\)) yerleştirildiğinde karakteristik denklem elde edilir:</p>
      \[ A e^{pt}\left(Lp^2 + Rp + \frac{1}{C}\right) = 0 \;\Longrightarrow\; Lp^2 + Rp + \frac{1}{C} = 0 \]
      <p>\(p^2 + \frac{R}{L}p + \frac{1}{LC} = 0\) karesel denkleminin kökleri (kutup noktaları):</p>
      \[ p_{\text{P},1/2} = -\underbrace{\frac{R}{2L}}_{a} \pm \underbrace{\sqrt{\frac{R^2}{4L^2} - \frac{1}{LC}}}_{b} = -a \pm b \]
    </div>

    <div class="step-item" data-step-title="Adım 2: Başlangıç Koşulları i(0)=0, u₂(0)=0 ve Genel i(t) (V04 F.26–27)">
      <p>\(b \neq 0\) için genel çözüm iki üstel özfonksiyonun süperpozisyonudur:</p>
      \[ i(t) = A_1 e^{(-a+b)t} + A_2 e^{(-a-b)t} \]
      <ul>
        <li><strong>1. Başlangıç koşulu \(i(0) = 0\):</strong> \(i(0) = A_1 + A_2 = 0 \;\Longrightarrow\; A_2 = -A_1 = -A\). Yani:
          \[ i(t) = A\left(e^{(-a+b)t} - e^{(-a-b)t}\right) \;\Longrightarrow\; \frac{di(t)}{dt} = A\left((-a+b)e^{(-a+b)t} + (a+b)e^{(-a-b)t}\right) \]</li>
        <li><strong>2. Başlangıç koşulu \(u_2(0) = 0\):</strong> Çevre denkleminde \(t = 0\) koyalım:
          \[ B = R\cdot\underbrace{i(0)}_{=0} + L\left.\frac{di(t)}{dt}\right|_{t=0} + \frac{1}{C}\underbrace{\int_0^0 i(\tau)d\tau}_{=0} \;\Longrightarrow\; \left.\frac{di(t)}{dt}\right|_{t=0} = \frac{B}{L} \]</li>
        <li><strong>\(A\) sabitini bulma:</strong> Türev ifadesinde \(t = 0\) koyarsak:
          \[ \frac{B}{L} = A\left((-a+b) + (a+b)\right) = 2bA \;\Longrightarrow\; A = A_1 = \frac{B}{2bL}, \quad A_2 = -\frac{B}{2bL} \]</li>
      </ul>
      <p>Ortak \(e^{-at}\) parantezine alarak tüm durumları doğuran birleşik akım formülüne ulaşırız (\(t \ge 0\)):</p>
      \[ i(t) = \frac{B}{bL}\,e^{-at}\left(\frac{e^{bt} - e^{-bt}}{2}\right), \qquad a = \frac{R}{2L}, \quad b = \sqrt{\frac{R^2}{4L^2} - \frac{1}{LC}} \]
    </div>

    <div class="step-item" data-step-title="Adım 3: Fall I — Aperiodischer Kriechfall (b gerçel, 1/(LC) < R²/(4L²))">
      <p>Kök içi pozitifse \(b \in \mathbb{R}^+\) gerçeldir. \(\sinh(x) = \frac{e^x - e^{-x}}{2}\) tanımıyla akım:</p>
      \[ i(t) = \frac{B}{bL}\,e^{-at}\sinh(bt) \qquad (t \ge 0) \]
      <p><strong>Çıkış Gerilimi \(u_2(t)\)'nin Bulunuşu (İki Yolla Tam İspat!):</strong></p>
      <p><em>Yol 1 — KVL / V04 F.28 Yöntemi:</em> \(u_2(t) = B - R\,i(t) - L\,\frac{di(t)}{dt}\). Önce \(\frac{di}{dt}\) türevini çarpım kuralıyla alalım (\(\frac{d}{dx}\sinh x = \cosh x\)):</p>
      \[ \frac{di(t)}{dt} = -\frac{aB}{bL}e^{-at}\sinh(bt) + \frac{bB}{bL}e^{-at}\cosh(bt) \]
      <p>\(R/L = 2a\) olduğunu kullanarak yerine koyalım:</p>
      \[ u_2(t) = B - \frac{Be^{-at}}{b}\cdot\underbrace{\frac{R}{L}}_{=2a}\sinh(bt) - L\left[-\frac{aB}{bL}e^{-at}\sinh(bt) + \frac{B}{L}e^{-at}\cosh(bt)\right] \]
      \[ = B - \frac{Be^{-at}}{b}\left[(2a - a)\sinh(bt) + b\cosh(bt)\right] = B\left(1 - \frac{e^{-at}}{b}\left[b\cosh(bt) + a\sinh(bt)\right]\right) \]
      <p><em>Yol 2 — Doğrudan İntegral ile Sağlama (\(u_2(t) = \frac{1}{C}\int_0^t i(\tau)d\tau\)):</em></p>
      \[ u_2(t) = \frac{B}{2bLC}\int_{0}^{t}\left(e^{(b-a)\tau} - e^{-(a+b)\tau}\right)d\tau = \frac{B}{2bLC}\left[\frac{e^{(b-a)t}-1}{b-a} + \frac{e^{-(a+b)t}-1}{a+b}\right] \]
      <p>Paydada \((a-b)(a+b) = a^2 - b^2 = \frac{R^2}{4L^2} - \left(\frac{R^2}{4L^2}-\frac{1}{LC}\right) = \mathbf{\frac{1}{LC}}\) olduğu için \(\frac{1}{LC}\)'ler sadeleşir! Payda eşitleyip \(\cosh(bt)=\frac{e^{bt}+e^{-bt}}{2}\), \(\sinh(bt)=\frac{e^{bt}-e^{-bt}}{2}\) yazdığımızda aynı \(B\left(1 - \frac{e^{-at}}{b}[b\cosh(bt)+a\sinh(bt)]\right)\) formülü çıkar!</p>
    </div>

    <div class="step-item" data-step-title="Adım 4: Fall II — Aperiodischer Grenzfall (b = 0, 1/(LC) = R²/(4L²)) — L'Hôpital İspatı">
      <p>\(b \to 0\) iken \(\frac{\sinh(bt)}{b}\) ifadesi <strong>\(0/0\) belirsizliği</strong> verir! V04 F.29'daki <span class="de-term" data-tr="0/0 veya ∞/∞ belirsizliklerinde pay ve paydanın ayrı türevini alma kuralı">de l'Hospital-Regel</span> ile limite gidelim (türev \(b\)'ye göre alınır, \(t\) sabittir!):</p>
      \[ i(t) = \frac{B}{L}e^{-at}\lim_{b\to 0}\frac{\sinh(bt)}{b} = \frac{B}{L}e^{-at}\left.\frac{\frac{d}{db}\sinh(bt)}{\frac{d}{db}(b)}\right|_{b=0} = \frac{B}{L}e^{-at}\left.\frac{t\cosh(bt)}{1}\right|_{b=0} = \frac{B}{L}\,t\,e^{-at} \]
      <p>Çıkış gerilimi \(u_2(t) = B - R\,i(t) - L\,\frac{di}{dt}\) (veya \(u_2(t)\)'de \(b\to 0\) limiti ile \(\cosh 0 = 1,\; \frac{\sinh(bt)}{b}\to t\)):</p>
      \[ u_2(t) = B - \frac{BR}{L}t e^{-at} - L\left(\frac{B}{L}e^{-at} - \frac{aB}{L}te^{-at}\right) = B - B e^{-at} - B(2a - a)t e^{-at} = B\left(1 - e^{-at}\left[1 + at\right]\right) \]
    </div>

    <div class="step-item" data-step-title="Adım 5: Fall III — Schwingfall (b = jβ sanal) &amp; Sonderfall R = 0 (Oszillator)">
      <p>\(\frac{1}{LC} > \frac{R^2}{4L^2}\) olduğunda karekök içi negatiftir; \(b = j\beta\) yazalım, burada \(\beta = \sqrt{\frac{1}{LC} - \frac{R^2}{4L^2}} \in \mathbb{R}^+\). Euler hiperbolik dönüşümü \(\sinh(j\beta t) = j\sin(\beta t)\) ve \(\cosh(j\beta t) = \cos(\beta t)\) kullanıldığında:</p>
      \[ i(t) = \frac{B}{j\beta L}\,e^{-at}\left(j\sin(\beta t)\right) = \frac{B}{\beta L}\,e^{-at}\sin(\beta t) \]
      \[ u_2(t) = B\left(1 - \frac{e^{-at}}{j\beta}\left[j\beta\cos(\beta t) + a\,j\sin(\beta t)\right]\right) = B\left(1 - e^{-at}\left[\cos(\beta t) + \frac{a}{\beta}\sin(\beta t)\right]\right) \]
      <p><strong>Sonderfall \(R = 0\) (<span class="de-term" data-tr="Sürtünmesiz / kayıpsız sürekli salınım yapan osilatör">Ungedämpfter Oszillator</span>):</strong> \(a = 0\) ve \(\beta = \frac{1}{\sqrt{LC}}\) olur:</p>
      \[ i(t) = B\sqrt{\frac{C}{L}}\,\sin\left(\frac{t}{\sqrt{LC}}\right), \qquad u_2(t) = B\left[1 - \cos\left(\frac{t}{\sqrt{LC}}\right)\right] \]
      <p>Kayıp olmadığı için \(u_2(t)\) hiç sönmeden \(0\) ile \(2B\) arasında sonsuza dek salınır!</p>
    </div>
  </div>

  <!-- SVG: V04 F.31 Waveforms Fall I vs Fall III -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 205" width="660" height="194" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: Fall I Kriechfall -->
      <rect x="10" y="10" width="330" height="185" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="175" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Fall I: Aperiodischer Kriechfall (b ∈ ℝ)</text>
      <line x1="35" y1="162" x2="320" y2="162" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="45" y1="44" x2="45" y2="176" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="45" y1="68" x2="315" y2="68" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="5,4"/>
      <text x="30" y="72" font-size="12" font-weight="700" fill="var(--text)">B</text>
      <text x="315" y="176" font-size="11.5" fill="var(--text-muted)">t</text>
      <!-- u2(t) smooth S-curve approaching B -->
      <path d="M 45,162 C 85,160 115,98 175,76 C 220,69 270,68.5 315,68.2" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <text x="200" y="92" font-size="12" font-weight="700" fill="var(--rwth-blue)">u₂(t)</text>
      <!-- i(t) positive single hump -->
      <path d="M 45,162 C 70,112 105,112 145,134 C 185,154 240,160 315,161" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="132" y="122" font-size="12" font-weight="700" fill="var(--accent-cyan)">i(t)</text>

      <!-- Right: Fall III Schwingfall -->
      <rect x="360" y="10" width="330" height="185" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="525" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">Fall III: Schwingfall (b = jβ, Aşım &amp; Salınım)</text>
      <line x1="385" y1="142" x2="670" y2="142" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="395" y1="42" x2="395" y2="184" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="395" y1="86" x2="665" y2="86" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="5,4"/>
      <text x="380" y="90" font-size="12" font-weight="700" fill="var(--text)">B</text>
      <text x="665" y="156" font-size="11.5" fill="var(--text-muted)">t</text>
      <!-- u2(t) damped overshoot around B (y=86) -->
      <path d="M 395,142 C 415,140 426,46 446,48 C 466,50 478,116 498,112 C 518,108 532,69 552,72 C 572,75 588,96 610,92 C 630,88 646,85 665,86" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <text x="466" y="54" font-size="12" font-weight="700" fill="var(--rwth-blue)">u₂(t)</text>
      <!-- i(t) damped sine around 0 (y=142) -->
      <path d="M 395,142 C 408,100 426,100 444,142 C 460,178 478,176 496,142 C 514,116 530,118 548,142 C 566,160 584,158 604,142 C 622,134 644,142 665,142" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="488" y="176" font-size="12" font-weight="700" fill="var(--accent-cyan)">i(t)</text>
    </svg>
    <div class="diagram-caption">V04 F.31: Fall I'de u₂(t) B değerini aşmadan yavaşça yaklaşır; Fall III'te R küçük kaldığı için enerji L ve C arasında gidip gelir, u₂(t) B'yi aşar (Überschwingen) ve salınarak oturur.</div>
  </div>
</div>

<!-- 2. GENEL DGL -> H(p) & POLKREIS -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Genel LTI Diferansiyel Denklemden \(H(p)\)'ye Geçiş &amp; RLC Polkreis Geometrisi</div>
    </div>
    <span class="slide-badge">V04 F.32–36</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi:</strong> Zaman alanında integralli, başlangıç koşullu uzun denklemleri çözmek yerine türev teoremini (\(\frac{d^n}{dt^n} \leftrightarrow p^n\)) kullanırsak, her doğrusal diferansiyel denklem <strong>tek satırda rasyonel bir \(H(p)\) kesrine</strong> dönüşür! Üstelik bu \(H(p)\)'nin kutuplarını \(p\)-düzlemine çizdiğimizde \(R\) değiştikçe kutuplar yarıçapı \(\omega_0 = 1/\sqrt{LC}\) olan bir çember (<span class="de-term" data-tr="Kutup çemberi: sönüm oranı ξ değişirken karmaşık kutupların üzerinde gezdiği yarıçapı ω₀ olan daire">Polkreis</span>) üzerinde dans eder!
  </div>

  <div class="formula-card">
    <h4>Genel LTI Diferansiyel Denklem ve Laplace Transfer Fonksiyonu — (2.21)–(2.25)</h4>
    \[ \sum_{i=0}^{P} \alpha_i \frac{d^i}{dt^i}g(t) = \sum_{k=0}^{Q} \beta_k \frac{d^k}{dt^k}s(t) \qquad (2.21) \]
    (\(n=P\) çıkış türev derecesi, \(m=Q\) giriş türev derecesi.) Laplace türev kuralı \(\frac{d^n}{dt^n}s(t) \stackrel{\mathcal{L}}{\leftrightarrow} p^n S(p)\) uygulandığında:
    \[ \left(\sum_{i=0}^{P}\alpha_i p^i\right) G(p) = \left(\sum_{k=0}^{Q}\beta_k p^k\right) S(p) \qquad (2.22) \]
    \[ \Longrightarrow\; \mathcal{L}\{h(t)\} = H(p) = \frac{G(p)}{S(p)} = \frac{\sum_{k=0}^{Q}\beta_k p^k}{\sum_{i=0}^{P}\alpha_i p^i} \qquad (2.23) \]
    Sıfırlar (Nullstellen): \(\sum_{k=0}^{Q}\beta_k p^k = 0 \;\;(2.24)\), &emsp;&emsp; Kutuplar (Polstellen): \(\sum_{i=0}^{P}\alpha_i p^i = 0 \;\;(2.25)\).
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: RLC Devresi İçin H(p) Çıkarımı — (2.26)–(2.28)">
      <p>Devre denkleminde \(i(t) = C\frac{du_2(t)}{dt}\) bağıntısını doğrudan \(u_2(t)\) cinsinden yazalım (V04 F.33–34):</p>
      \[ R\,i(t) + L\frac{di(t)}{dt} + u_2(t) = u_1(t) \;\Longrightarrow\; \underbrace{LC}_{\alpha_2}\frac{d^2 u_2(t)}{dt^2} + \underbrace{RC}_{\alpha_1}\frac{du_2(t)}{dt} + \underbrace{1}_{\alpha_0}\cdot u_2(t) = \underbrace{1}_{\beta_0}\cdot u_1(t) \qquad (2.26) \]
      <p>Burada \(P = 2\) (2 kutup), \(Q = 0\) (sonlu sıfır yok; \(\infty\)'da 2 sıfır var). Laplace'a geçelim:</p>
      \[ \left(LCp^2 + RCp + 1\right) U_2(p) = U_1(p) \]
      \[ \Longrightarrow\; H(p) = \frac{U_2(p)}{U_1(p)} = \frac{1}{LCp^2 + RCp + 1} = \frac{1/(LC)}{p^2 + (R/L)p + 1/(LC)} \qquad (2.27) \]
      \[ p_{\text{P},1/2} = -\underbrace{\frac{R}{2L}}_{=a} \pm \underbrace{\sqrt{\frac{R^2}{4L^2} - \frac{1}{LC}}}_{=b} = -a \pm b \qquad (2.28) \]
    </div>
    <div class="step-item" data-step-title="Adım 2: Eigenfrequenz ω₀, Dämpfungsfaktor ξ ve Polkreis İspatı — (2.29)">
      <p>Schwingfall (\(0 \le \xi \le 1\), \(\frac{R^2}{4L^2} \le \frac{1}{LC}\)) için iki temel parametreyi tanımlayalım:</p>
      \[ \omega_0 = \frac{1}{\sqrt{LC}} \quad (\text{Eigenkreisfrequenz / Doğal açısal frekans}), \qquad \xi = \frac{a}{\omega_0} = \frac{R}{2}\sqrt{\frac{C}{L}} \quad (\text{Dämpfungsfaktor / Sönümleme faktörü}) \]
      <p>O zaman \(a = \xi\omega_0\) ve \(\beta = \sqrt{\omega_0^2 - a^2} = \omega_0\sqrt{1 - \xi^2}\) olur; böylece kutuplar:</p>
      \[ p_{\text{P},1/2} = -\xi\omega_0 \pm j\omega_0\sqrt{1 - \xi^2} \qquad (2.29) \]
      <p><strong>Polkreis (Kutup Çemberi) İspatı:</strong> Kutupların orijine uzaklığı \(R\) direncinden <em>bağımsız</em> olarak sabittir:</p>
      \[ |p_{\text{P},1/2}| = \sqrt{(-\xi\omega_0)^2 + \left(\omega_0\sqrt{1-\xi^2}\right)^2} = \sqrt{\omega_0^2\left(\xi^2 + 1 - \xi^2\right)} = \omega_0 = \frac{1}{\sqrt{LC}} \]
      <p>Ve negatif gerçel eksenle yapılan açı \(\theta\) için:</p>
      \[ \cos\theta = \frac{a}{\omega_0} = \xi \;\Longrightarrow\; \theta = \arccos(\xi) = \arctan\left(\frac{\beta}{a}\right) \]
      <ul>
        <li>\(\xi = 0\) (\(R=0\)): Kutuplar \(\pm j\omega_0\)'da, \(\theta = 90^\circ\) (Oszillator).</li>
        <li>\(0 < \xi < 1\): Kutuplar \(\omega_0\) yarıçaplı sol yarı çember üzerinde (Fall III — Schwingfall).</li>
        <li>\(\xi = 1\) (\(b=0\)): İki kutup \(p = -\omega_0\)'da birleşip <strong>çift kutup (Doppel-Polstelle)</strong> olur, \(\theta = 0^\circ\) (Fall II — Grenzfall).</li>
        <li>\(\xi > 1\) (\(b \in \mathbb{R}^+\)): Kutuplar gerçel eksende biri \(-\infty\)'a, diğeri \(0\)'a doğru ayrılır (Fall I — Kriechfall).</li>
      </ul>
    </div>
  </div>

  <!-- SVG: Polkreis + Real Axis Pole Split (V04 F.35-36) -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 240" width="660" height="226" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: b real & b=0 (V04 F.35) -->
      <rect x="10" y="10" width="320" height="220" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="170" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">V04 F.35: Fall I (b ∈ ℝ) &amp; Fall II (b = 0)</text>
      <line x1="30" y1="125" x2="310" y2="125" stroke="var(--text-muted)" stroke-width="1.5"/>
      <line x1="265" y1="45" x2="265" y2="215" stroke="var(--text-muted)" stroke-width="1.5"/>
      <text x="295" y="140" font-size="11.5" fill="var(--text)">Re</text>
      <text x="272" y="56" font-size="11.5" fill="var(--text)">Im</text>
      <!-- Center -a and two poles -->
      <line x1="150" y1="120" x2="150" y2="130" stroke="var(--text)" stroke-width="2"/>
      <text x="150" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">−a</text>
      <text x="85" y="130" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="215" y="130" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <line x1="85" y1="100" x2="215" y2="100" stroke="var(--rwth-blue)" stroke-width="1.5"/>
      <line x1="85" y1="95" x2="85" y2="115" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <line x1="215" y1="95" x2="215" y2="115" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="150" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="var(--rwth-blue)">2b</text>
      <rect x="34" y="164" width="218" height="48" rx="6" fill="var(--surface)" stroke="var(--border)"/>
      <text x="143" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">b = 0 (ξ = 1) özel durumu:</text>
      <text x="143" y="201" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-cyan)">p = −a = −ω₀ noktasında çift kutup!</text>

      <!-- Right: V04 F.36 Polkreis -->
      <rect x="345" y="10" width="345" height="220" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="517" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">V04 F.36: Fall III Polkreis (0 ≤ ξ ≤ 1)</text>
      <line x1="365" y1="128" x2="670" y2="128" stroke="var(--text-muted)" stroke-width="1.5"/>
      <line x1="560" y1="40" x2="560" y2="218" stroke="var(--text-muted)" stroke-width="1.5"/>
      <text x="655" y="142" font-size="11.5" fill="var(--text)">Re</text>
      <text x="566" y="52" font-size="11.5" fill="var(--text)">Im</text>
      <!-- Semicircle center (560,128), radius 78 -->
      <path d="M 560,50 A 78,78 0 0,0 560,206" fill="none" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5,4"/>
      <!-- Poles at theta=50 deg: cos(50)=0.643 -> dx=-50, dy=±60 => (510, 68) and (510, 188) -->
      <line x1="560" y1="128" x2="510" y2="68" stroke="var(--rwth-blue)" stroke-width="1.8" stroke-dasharray="4,3"/>
      <line x1="560" y1="128" x2="510" y2="188" stroke="var(--rwth-blue)" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="510" y1="68" x2="510" y2="188" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3,3"/>
      <line x1="510" y1="68" x2="560" y2="68" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="3,3"/>
      <text x="510" y="73" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="510" y="193" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <!-- Angle arc -->
      <path d="M 532,128 A 28,28 0 0,1 542,106" fill="none" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="526" y="114" font-size="11.5" font-weight="800" fill="var(--accent-green)">θ</text>
      <text x="502" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">−a</text>
      <text x="572" y="71" font-size="11.5" font-weight="700" fill="var(--text)">+β</text>
      <text x="572" y="191" font-size="11.5" font-weight="700" fill="var(--text)">−β</text>
      <text x="523" y="92" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">ω₀</text>
      <text x="625" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">cos θ = a/ω₀ = ξ</text>
      <text x="625" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">θ = arccos(ξ)</text>
      <text x="625" y="108" text-anchor="middle" font-size="11" fill="var(--text-muted)">= arctan(β/a)</text>
    </svg>
    <div class="diagram-caption">V04 F.35–36: 0 ≤ ξ ≤ 1 için kutuplar ω₀ yarıçaplı sol yarı çember (Polkreis) üzerinde yürür; ξ = 1'de −ω₀'da birleşip ξ &gt; 1 için gerçel eksene ayrılır.</div>
  </div>

  <h3>🧪 Lab 5: İnteraktif RLC-Schwingkreis \(\xi\) &amp; Polkreis Simülatörü</h3>
  <p>\(R\), \(L\), \(C\) sürgülerini veya hazır mod düğmelerini kullanarak <strong>Kriechfall (\(\xi>1\))</strong>, <strong>Grenzfall (\(\xi=1\))</strong>, <strong>Schwingfall (\(\xi<1\))</strong> ve <strong>Oszillator (\(R=0\))</strong> geçişlerini Polkreis ve zaman eğrilerinde canlı gözlemle:</p>
  <div id="lab-rlc-sim" class="lab-mount"></div>
</div>

<!-- 3. PARTIALBRUCHZERLEGUNG (PBZ) & h(t) & i(t) = C u2'(t) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Partialbruchzerlegung (Zuhaltemethode), RLC \(h(t)\) ve \(i(t) = C\dot u_2(t) = CBh(t)\) Sağlaması</div>
    </div>
    <span class="slide-badge">V04 F.37–44</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Zuhaltemethode (El ile Kapatma Yöntemi):</strong> Yüksek dereceli bir \(H(p)\) polinomunu doğrudan ters Laplace tablosunda bulamayız; ama onu \(\frac{A_i}{p - p_{\text{P},i}}\) parçalarına ayırırsak her parça anında \(A_i e^{p_{\text{P},i}t}\varepsilon(t)\) olur! \(A_i\)'yi bulmanın hilesi çok basittir: \(H(p)\)'nin paydasındaki \((p - p_{\text{P},i})\) çarpanını elinle kapat (yani onunla çarp), kalan ifadede \(p = p_{\text{P},i}\) yaz — diğer tüm terimler sıfırla çarpılıp yok olur ve elinde tek başına \(A_i\) kalır!
  </div>

  <div class="formula-card">
    <h4>Genel PBZ Formülü (Basit Kutuplar İçin) — (2.30)–(2.31)</h4>
    \[ H(p) = H_0 \frac{\prod_{u=1}^{Q}(p - p_{\text{N},u})}{\prod_{r=1}^{P}(p - p_{\text{P},r})} = A_0 + \sum_{i=1}^{P} \frac{A_i}{p - p_{\text{P},i}} \qquad (2.30) \]
    \[ A_0 = \lim_{p\to\infty} H(p), \qquad A_i = \lim_{p\to p_{\text{P},i}}\left[H(p)\cdot (p - p_{\text{P},i})\right] \qquad (2.31) \]
    <p><strong>Neden çalışır? (V04 F.38 İspatı):</strong> Eşitliğin iki yanını \((p - p_{\text{P},i})\) ile çarpalım:</p>
    \[ H(p)\cdot(p - p_{\text{P},i}) = A_i + A_0\cancel{(p - p_{\text{P},i})} + \cancel{(p - p_{\text{P},i})}\sum_{k=1,\, k\neq i}^{P}\frac{A_k}{p - p_{\text{P},k}} \xrightarrow{\;p \to p_{\text{P},i}\;} A_i \]
    <p><em>Not:</em> Eğer payda derecesi \(P > Q\) (gerçek rasyonel / <span class="de-term" data-tr="Pay derecesi payda derecesinden kesinlikle küçük kesir">echt gebrochen rational</span>) ise \(A_0 = 0\) olur!</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: RLC Sistemi İçin PBZ ile H(p) Ayrıştırması — (2.36)">
      <p>RLC transfer fonksiyonumuz:</p>
      \[ H(p) = \frac{1/(LC)}{p^2 + (R/L)p + 1/(LC)} = \frac{H_0}{(p - p_{\text{P},1})(p - p_{\text{P},2})}, \qquad H_0 = \frac{1}{LC}, \quad p_{\text{P},1/2} = -a \pm b \qquad (2.36) \]
      <ul>
        <li><strong>\(A_0\) hesabı:</strong> Payda derecesi \(2 >\) pay derecesi \(0\) olduğundan:
          \[ A_0 = \lim_{p\to\infty} H(p) = 0 \]</li>
        <li><strong>\(A_1\) (Zuhaltemethode):</strong> \((p - p_{\text{P},1})\)'i kapatıp \(p = p_{\text{P},1}\) koyalım:
          \[ A_1 = \lim_{p\to p_{\text{P},1}}\left[H(p)(p - p_{\text{P},1})\right] = \frac{H_0}{p_{\text{P},1} - p_{\text{P},2}} \]</li>
        <li><strong>\(A_2\) (Zuhaltemethode):</strong>
          \[ A_2 = \lim_{p\to p_{\text{P},2}}\left[H(p)(p - p_{\text{P},2})\right] = \frac{H_0}{p_{\text{P},2} - p_{\text{P},1}} = -A_1 \]</li>
      </ul>
      <p>Şimdi \(p_{\text{P},1} - p_{\text{P},2} = (-a+b) - (-a-b) = 2b\) ve \(H_0 = \frac{1}{LC}\) yerine koyalım:</p>
      \[ A_1 = \frac{1/(LC)}{2b} = \frac{1}{2LC\sqrt{\frac{R^2}{4L^2}-\frac{1}{LC}}} = \frac{1}{\sqrt{R^2 C^2 - 4LC}} = -A_2 \]
      \[ \Longrightarrow\; H(p) = \frac{1}{\sqrt{R^2 C^2 - 4LC}}\left[\frac{1}{p - p_{\text{P},1}} - \frac{1}{p - p_{\text{P},2}}\right] \]
    </div>

    <div class="step-item" data-step-title="Adım 2: Nedensel Ters Laplace ile h(t) — (2.37)–(2.38)">
      <p>Devre kausal olduğundan KB en sağdaki kutbun sağındadır ve \(\frac{A}{p - p_{\text{P}}} \stackrel{\mathcal{L}^{-1}}{\longleftrightarrow} A\,e^{p_{\text{P}}t}\cdot\varepsilon(t)\) kuralı uygulanır:</p>
      \[ h(t) = \frac{1}{\sqrt{R^2 C^2 - 4LC}}\left[e^{p_{\text{P},1}t} - e^{p_{\text{P},2}t}\right]\cdot\varepsilon(t) \qquad (2.37) \]
      <p>\(\sqrt{R^2 C^2 - 4LC} = 2bLC\) ve \(p_{\text{P},1/2} = -a \pm b\) yerine yazıldığında:</p>
      \[ h(t) = \frac{e^{-at}}{bLC}\left(\frac{e^{bt} - e^{-bt}}{2}\right)\cdot\varepsilon(t) \qquad (2.38) \]
    </div>

    <div class="step-item" data-step-title="Adım 3: h(t) İçin 3 Durum + R = 0 — (2.39)–(2.41)">
      <ul>
        <li><strong>Fall I (\(b \in \mathbb{R}^+\), Kriechfall, \(\frac{1}{LC} < \frac{R^2}{4L^2}\)):</strong>
          \[ h(t) = \frac{e^{-at}}{bLC}\sinh(bt)\cdot\varepsilon(t) \qquad (2.39) \]</li>
        <li><strong>Fall II (\(b = 0\), Grenzfall, \(\frac{1}{LC} = \frac{R^2}{4L^2}\)) — L'Hôpital:</strong>
          \[ h(t) = \left.\frac{e^{-at}}{LC}\frac{\frac{d}{db}\sinh(bt)}{\frac{d}{db}(b)}\right|_{b=0}\cdot\varepsilon(t) = \left.\frac{e^{-at}}{LC}t\cosh(bt)\right|_{b=0}\cdot\varepsilon(t) = \frac{1}{LC}\,t\,e^{-at}\cdot\varepsilon(t) \qquad (2.40) \]</li>
        <li><strong>Fall III (\(b = j\beta\), Schwingfall, \(\frac{1}{LC} > \frac{R^2}{4L^2}\)):</strong> \(\frac{e^{j\beta t}-e^{-j\beta t}}{2j} = \sin(\beta t)\):
          \[ h(t) = \frac{e^{-at}}{j\beta LC}\,j\sin(\beta t)\cdot\varepsilon(t) = \frac{1}{\beta LC}\,e^{-at}\sin(\beta t)\cdot\varepsilon(t) \qquad (2.41) \]</li>
        <li><strong>Sonderfall \(R = 0\) (Oszillator, \(a=0,\; \beta = \frac{1}{\sqrt{LC}}\)):</strong>
          \[ h(t) = \frac{1}{\sqrt{LC}}\sin\left(\frac{t}{\sqrt{LC}}\right)\cdot\varepsilon(t) \]</li>
      </ul>
    </div>

    <div class="step-item" data-step-title="Adım 4: V04 F.44 Büyük Birleşme — i(t) = C·du₂(t)/dt = C·B·h(t) Kontrolü (3 Durumda Tam Sağlama!)">
      <p>Devre şemasından \(i(t) = C\frac{du_2(t)}{dt}\) olduğunu biliyoruz. Öte yandan \(u_1(t) = B\varepsilon(t)\) iken \(u_2(t) = B\,h_\varepsilon(t)\) ve \(h(t) = \frac{d}{dt}h_\varepsilon(t)\) olduğu için \(i(t) = C\cdot B\cdot h(t)\) <strong>kesinlikle sağlanmalıdır!</strong> Üç durumda da kontrol edelim (\(t > 0\), \(u_2(0^+)=0\) olduğu için \(t=0\)'da Dirac sıçraması yoktur!):</p>
      <ul>
        <li><strong>Fall I Kontrolü:</strong> \(u_2(t) = B\left(1 - \frac{e^{-at}}{b}[b\cosh(bt)+a\sinh(bt)]\right)\) türevini alalım:
          \[ \frac{du_2}{dt} = -\frac{B}{b}\left(-a e^{-at}[b\cosh(bt)+a\sinh(bt)] + e^{-at}[b^2\sinh(bt)+ab\cosh(bt)]\right) = \frac{B}{b}e^{-at}(a^2 - b^2)\sinh(bt) \]
          \(a^2 - b^2 = \frac{R^2}{4L^2} - \left(\frac{R^2}{4L^2}-\frac{1}{LC}\right) = \frac{1}{LC}\) olduğundan:
          \[ C\frac{du_2}{dt} = C\cdot\frac{B}{b}e^{-at}\cdot\frac{1}{LC}\sinh(bt) = \frac{B}{bL}e^{-at}\sinh(bt) = i(t) = C\cdot B\cdot h(t) \quad \checkmark \]</li>
        <li><strong>Fall II Kontrolü:</strong> \(u_2(t) = B(1 - e^{-at}[1 + at])\), burada \(b=0 \implies a^2 = \frac{1}{LC}\):
          \[ C\frac{du_2}{dt} = C\cdot B\left(a e^{-at}(1+at) - a e^{-at}\right) = C B a^2 t e^{-at} = \frac{B}{L}t e^{-at} = i(t) = C\cdot B\cdot h(t) \quad \checkmark \]</li>
        <li><strong>Fall III Kontrolü:</strong> \(u_2(t) = B\left(1 - e^{-at}[\cos(\beta t)+\frac{a}{\beta}\sin(\beta t)]\right)\), burada \(a^2 + \beta^2 = \frac{1}{LC}\):
          \[ C\frac{du_2}{dt} = C B e^{-at}\left(a\cos(\beta t) + \frac{a^2}{\beta}\sin(\beta t) + \beta\sin(\beta t) - a\cos(\beta t)\right) = C B e^{-at}\frac{a^2+\beta^2}{\beta}\sin(\beta t) = \frac{B}{\beta L}e^{-at}\sin(\beta t) = i(t) = C\cdot B\cdot h(t) \quad \checkmark \]</li>
      </ul>
    </div>
  </div>

  <!-- SVG: V04 F.44 Impulse Response h(t) Fall I vs Fall III -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 190" width="660" height="180" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: Fall I h(t) -->
      <rect x="10" y="10" width="330" height="170" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="175" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">V04 F.44 (a): Fall I Dürtü Yanıtı h(t)</text>
      <line x1="35" y1="154" x2="320" y2="154" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="45" y1="44" x2="45" y2="166" stroke="var(--text-muted)" stroke-width="1.4"/>
      <path d="M 45,154 C 66,46 112,56 168,112 C 216,144 266,152 316,153" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6"/>
      <text x="175" y="68" font-size="12" font-weight="700" fill="var(--rwth-blue)">h(t) ≥ 0 (Tek tepe, salınım yok)</text>

      <!-- Right: Fall III h(t) -->
      <rect x="360" y="10" width="330" height="170" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="525" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">V04 F.44 (b): Fall III Dürtü Yanıtı h(t)</text>
      <line x1="385" y1="112" x2="670" y2="112" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="395" y1="42" x2="395" y2="168" stroke="var(--text-muted)" stroke-width="1.4"/>
      <path d="M 395,112 C 408,52 424,52 440,112 C 455,158 472,156 488,112 C 504,78 520,80 536,112 C 552,134 568,132 586,112 C 604,100 622,102 642,112 L 668,112" fill="none" stroke="var(--accent-green)" stroke-width="2.6"/>
      <text x="565" y="64" font-size="12" font-weight="700" fill="var(--accent-green)">Sönümlü sinüs (e^(−at)sin(βt))</text>
    </svg>
    <div class="diagram-caption">V04 F.44: RLC dürtü yanıtı h(t), basamak akımı i(t)'nin C·B ile ölçeklenmiş haline (i(t) = C·B·h(t)) tıpatıp eşittir.</div>
  </div>

  <div class="casio-tip">
    <strong>🧮 Casio fx-991ES Plus 2nd Edition ile RLC Kutup &amp; PBZ Kontrolü (<code>MODE 5 → 3</code>):</strong>
    <ol>
      <li><code>MODE</code> \(\to\) <code>5</code> (EQN) \(\to\) <code>3</code> seçip \(1\cdot p^2 + (R/L)\cdot p + 1/(LC) = 0\) katsayılarını gir (<code>a=1</code>, <code>b=R/L</code>, <code>c=1/(LC)</code>).</li>
      <li><strong>Ekrana bak, durumu anında tanı:</strong>
        <ul>
          <li>İki farklı gerçel kök \(X_1, X_2\) çıkarsa \(\to\) <strong>Fall I (Kriechfall)</strong>! \(a = -(X_1+X_2)/2\), \(b = |X_1-X_2|/2\).</li>
          <li>Tek kök \(X\) çıkarsa (ikinci kök gösterilmez!) \(\to\) <strong>Fall II (Grenzfall)</strong>! \(a = -X,\; b = 0\).</li>
          <li>\(X_{1,2} = -a \pm \beta i\) karmaşık kökleri çıkarsa \(\to\) <strong>Fall III (Schwingfall)</strong>! \(a\) ve \(\beta\)'yı doğrudan ekrandan oku!</li>
        </ul>
      </li>
      <li><strong>Zuhaltemethode Kontrolü (<code>CALC</code>):</strong> Kapatılan çarpan dışındaki ifadeyi yazıp <code>CALC</code> ile \(X = p_{\text{P},i}\) değerini verirsen \(A_i\) katsayısını hatasız doğrularsın!</li>
    </ol>
  </div>

  <details class="sol-box">
    <summary>📝 Sayısal Sınav Örneği: R = 200 Ω, L = 100 mH, C = 1 µF İçin Durum Tespiti, Kutuplar ve h(t)</summary>
    <div class="sol-body">
      <p><strong>Verilenler:</strong> \(R = 200\,\Omega\), \(L = 0{,}1\,\text{H}\), \(C = 10^{-6}\,\text{F}\).</p>
      <ol>
        <li><strong>Parametreler:</strong>
          \[ a = \frac{R}{2L} = \frac{200}{2\cdot 0{,}1} = 1000\,\text{s}^{-1}, \qquad \omega_0^2 = \frac{1}{LC} = \frac{1}{0{,}1\cdot 10^{-6}} = 10^7\,\text{s}^{-2} \;\Longrightarrow\; \omega_0 = \sqrt{10^7} \approx 3162{,}3\,\text{rad/s} \]</li>
        <li><strong>Durum Testi (\(\xi\) ve kök içi):</strong>
          \[ \xi = \frac{a}{\omega_0} = \frac{1000}{\sqrt{10^7}} = \frac{1}{\sqrt{10}} \approx 0{,}316 < 1 \quad\text{veya}\quad \frac{R^2}{4L^2} = 10^6 < \frac{1}{LC} = 10^7 \;\Longrightarrow\; \textbf{Fall III (Schwingfall)!} \]</li>
        <li><strong>Salınım frekansı \(\beta\) ve kutuplar:</strong>
          \[ \beta = \sqrt{10^7 - 10^6} = \sqrt{9\cdot 10^6} = 3000\,\text{rad/s} \;\Longrightarrow\; p_{\text{P},1/2} = -1000 \pm j\,3000\,\text{s}^{-1} \]</li>
        <li><strong>Dürtü yanıtı \(h(t)\):</strong> \(\beta LC = 3000 \cdot 0{,}1 \cdot 10^{-6} = 3\cdot 10^{-4}\,\text{s}\):
          \[ h(t) = \frac{1}{3\cdot 10^{-4}}\,e^{-1000t}\sin(3000t)\cdot\varepsilon(t) \approx 3333{,}3\,e^{-1000t}\sin(3000t)\cdot\varepsilon(t) \]</li>
      </ol>
    </div>
  </details>

  <div style="margin-top:18px;display:flex;justify-content:flex-end">
    <button class="done-toggle" data-done="sec-et3-v04-rlc">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
