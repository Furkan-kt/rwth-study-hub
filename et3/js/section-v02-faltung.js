window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET3 V02A: FALTUNG (KONVOLÜSYON), RC-RECT, GRAFİKSEL FALTUNG & FALTUNGSALGEBRA
   (V01 Folie 39 - 49 + V02 Folie 1 - 20)
   ============================================================================ */
window.SECTIONS['sec-et3-v02-faltung'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🌊 V01 F.39–49 &amp; V02 F.1–20</span>
    <span class="hero-tag">∫ Faltungsintegral &amp; Cebir</span>
    <span class="hero-tag">🧪 Lab 3: Canlı Konvolüsyon</span>
  </div>
  <h1>V02A — Faltung (Konvolüsyon), Grafiksel Yöntem &amp; Faltungsalgebra</h1>
  <p>LTI sistemlerin kalbi: Merdiven yaklaşımından Faltungsintegral'in doğuşu, RC devresine dikdörtgen darbe uygulanması (3 aralık + teğet kuralı), grafiksel <code>rect * rect</code> bulmacası ve tüm Faltungsalgebra ispatları.</p>
</div>

<!-- 1. STAIRCASE APPROXIMATION TO FALTUNGSINTEGRAL (V01 F.39-44, V02 F.6-10) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Merdiven Yaklaşımından Konvolüsyon İntegraline (Faltungsintegral)</div>
    </div>
    <span class="slide-badge">V01 F.39–44 • V02 F.6–10 • (1.31)–(1.34)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Herhangi bir sinyali çok dar dikdörtgen dilimlere (merdiven basamaklarına) bölersen, sistemimiz <strong>LTI</strong> olduğu için çıkış da bu dilimlere verilen tepkilerin toplamı olur! Dilim genişliği \(T_0 \to 0\) yapıldığında her dilim bir <span class="de-term" data-tr="Genişliği sıfıra giderken alanı daima 1 kalan ideal birim darbe δ(t).">Dirac-Impuls</span>'a, sistemin ona verdiği cevap ise <span class="de-term" data-tr="Sisteme t=0'da birim Dirac darbesi δ(t) verildiğinde elde edilen karakteristik çıkış h(t).">Impulsantwort</span> (İmpuls Yanıtı) \(h(t)\)'ye dönüşür ve toplam sembolü integrale evrilir!</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 175" width="680" height="175" aria-label="Merdiven yaklaşımı s_a(t) ve birim alanlı s_0(t) darbesi">
      <!-- Left: s_0(t) -->
      <text x="125" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Birim Alanlı Darbe s₀(t) (Alan = 1)</text>
      <line x1="25" y1="138" x2="225" y2="138" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="125" y1="28" x2="125" y2="155" stroke="var(--text-muted)" stroke-width="1.2" />
      <rect x="103" y="50" width="44" height="88" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="95" y="55" text-anchor="end" font-size="11" font-weight="700" fill="var(--rwth-blue)">1/T₀</text>
      <text x="125" y="153" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="125" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">Genişlik T₀ → 0 iken δ(t)</text>

      <!-- Divider -->
      <line x1="255" y1="15" x2="255" y2="165" stroke="var(--border)" />

      <!-- Right: Staircase s_a(t) -->
      <text x="468" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Sinyali Dilimleme: s(t) ≈ ∑ s(nT₀)·T₀·s₀(t − nT₀)</text>
      <line x1="280" y1="138" x2="655" y2="138" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="335" y1="28" x2="335" y2="155" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Staircase rects -->
      <rect x="335" y="102" width="38" height="36" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <rect x="373" y="72" width="38" height="66" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <rect x="411" y="50" width="38" height="88" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <rect x="449" y="64" width="38" height="74" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <rect x="487" y="88" width="38" height="50" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <rect x="525" y="110" width="38" height="28" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <!-- Smooth curve overlay -->
      <path d="M 310 130 C 345 110, 390 52, 430 48 C 470 44, 520 98, 595 130" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" stroke-dasharray="5,3" />
      <text x="430" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">s(t)</text>
      <text x="468" y="158" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">nT₀ → τ,   T₀ → dτ,   ∑ → ∫</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1 (1.31): Giriş Sinyalini Birim Alanlı Dikdörtgenlerle Yaklaş">
      <p>Alanı \(1\), genişliği \(T_0\), yüksekliği \(1/T_0\) olan \(s_0(t) = \frac{1}{T_0}\operatorname{rect}\left(\frac{t}{T_0}\right)\) darbesini tanımlayalım. \(s_0(t) \cdot T_0\) yüksekliği \(1\) olan dikdörtgen verir. Her \(nT_0\) noktasını kendi değeri \(s(nT_0)\) ile ağırlıklandırırsak:</p>
      \[ s(t) \approx s_a(t) = \sum_{n=-\infty}^{\infty} s(nT_0)\, s_0(t - nT_0)\, T_0 \]
    </div>
    <div class="step-item" data-step-title="Adım 2 (1.32): LTI İlkesiyle Çıkış Yaklaşımını Kur">
      <p>Sistemin \(s_0(t)\)'ye yanıtı \(g_0(t) = \operatorname{Tr}\{s_0(t)\}\) olsun. Sistem <strong>Linear</strong> ve <strong>Zeitinvariant</strong> olduğu için, her kaydırılmış ve ölçeklenmiş dilime verilen yanıt da kaydırılıp ölçeklenir:</p>
      \[ g(t) \approx g_a(t) = \sum_{n=-\infty}^{\infty} s(nT_0)\, g_0(t - nT_0)\, T_0 \]
    </div>
    <div class="step-item" data-step-title="Adım 3 (1.33)–(1.34): Limit T₀ → 0 ve Faltungsintegral!">
      <p>\(T_0 \to 0\) limitinde şu dönüşümler gerçekleşir: \(s_0(t) \to \delta(t)\), \(g_0(t) \to h(t)\), \(nT_0 \to \tau\), \(T_0 \to d\tau\) ve \(\sum \to \int\):</p>
      \[ \lim_{T_0\to 0} s_a(t) = s(t) = \int_{-\infty}^{\infty} s(\tau)\delta(t-\tau)\,d\tau \qquad \text{(1.33)} \]
      \[ \lim_{T_0\to 0} g_a(t) = g(t) = \int_{-\infty}^{\infty} s(\tau)h(t-\tau)\,d\tau \qquad \text{(1.34: Faltungsintegral)} \]
      <p><strong>(1.34)</strong> denklemine <span class="de-term" data-tr="İki sinyalin birbiri üzerinden kaydırılıp çarpılıp integre edilmesiyle hesaplanan LTI zaman-alanı integrali.">Faltungsintegral</span> (Konvolüsyon İntegrali) denir.</p>
    </div>
  </div>
</div>

<!-- 2. RC-RECT CONVOLUTION (V01 F.45-48, V02 F.11-14) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Dikdörtgen Darbe * RC Alçak Geçiren İmpuls Yanıtı (3 Aralık &amp; Teğet)</div>
    </div>
    <span class="slide-badge">V01 F.45–48 • V02 F.11–14 • (1.35)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Faltungsintegral \(\int s(\tau)h(t-\tau)\,d\tau\) içinde integral değişkeni \(\tau\)'dur, \(t\) ise sadece sabit bir kaydırma parametresidir! Yani \(\tau\) ekseninde \(s(\tau)\) yerinde sabit dururken, \(h(\tau)\)'yı önce aynalarız (\(h(-\tau)\)), sonra \(t\) kadar sağa sürükleyip kesiştikleri aralıkta çarpımın alanını hesaplarız.</p>
  </div>

  <div class="formula-card">
    <p><strong>Verilenler (1.35):</strong> \(T = RC\) olmak üzere RC impuls yanıtı ve \([0,\, T_0]\) aralığındaki dikdörtgen darbe:</p>
    \[ h(t) = \frac{1}{RC}e^{-t/(RC)}\varepsilon(t), \qquad s(t) = a\cdot \operatorname{rect}\left(\frac{t}{T_0} - \frac{1}{2}\right) = a\cdot \operatorname{rect}\left(\frac{t - T_0/2}{T_0}\right) = \begin{cases} a, & 0 \le t \le T_0 \\ 0, & \text{diğer yerler} \end{cases} \]
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 185" width="700" height="185" aria-label="h(τ), h(-τ), h(t-τ) aynalama/kaydırma ve 3 bölge">
      <!-- Panel 1: h(τ) -->
      <text x="105" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">1) h(τ): τ ≥ 0'da aktif</text>
      <line x1="20" y1="115" x2="190" y2="115" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="75" y1="30" x2="75" y2="132" stroke="var(--text-muted)" stroke-width="1.2" />
      <path d="M 75 45 C 95 75, 125 102, 180 113" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <line x1="25" y1="115" x2="75" y2="115" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <line x1="75" y1="115" x2="75" y2="45" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <text x="68" y="47" text-anchor="end" font-size="10" font-weight="700" fill="var(--rwth-blue)">1/(RC)</text>
      <text x="180" y="128" font-size="10.5" fill="var(--text-muted)">τ</text>

      <!-- Panel 2: h(-τ) -->
      <text x="345" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">2) h(−τ): Aynala (τ ≤ 0)</text>
      <line x1="260" y1="115" x2="430" y2="115" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="375" y1="30" x2="375" y2="132" stroke="var(--text-muted)" stroke-width="1.2" />
      <path d="M 375 45 C 355 75, 325 102, 270 113" fill="none" stroke="var(--accent-amber)" stroke-width="2.6" />
      <line x1="375" y1="115" x2="375" y2="45" stroke="var(--accent-amber)" stroke-width="2.6" />
      <text x="422" y="128" font-size="10.5" fill="var(--text-muted)">τ</text>

      <!-- Panel 3: s(τ) and shifted h(t-τ) -->
      <text x="580" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">3) s(τ) ve h(t−τ) Kesişimi</text>
      <line x1="470" y1="115" x2="685" y2="115" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="515" y1="30" x2="515" y2="132" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- s(τ) on [0, T0] -->
      <polyline points="475,115 515,115 515,62 605,62 605,115 680,115" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="560" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">s(τ) [0, T₀]</text>
      <!-- h(t-τ) for 0 < t < T0 -->
      <path d="M 565 45 C 545 78, 515 102, 475 112" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <line x1="565" y1="115" x2="565" y2="45" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <text x="565" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">t</text>
      <text x="605" y="130" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">T₀</text>
      <text x="580" y="160" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">t&lt;0: Kesişim yok | 0≤t≤T₀: [0,t] | t&gt;T₀: [0,T₀]</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Aralık 1 (t < 0): Henüz Kesişim Yok">
      <p>\(h(t - \tau)\) fonksiyonunun keskin dik ucu \(\tau = t\) noktasındadır ve yalnızca \(\tau \le t\) için sıfırdan farklıdır. \(t < 0\) iken \(h(t-\tau)\) tamamen negatif eksende kalır, oysa \(s(\tau)\) sadece \([0, T_0]\)'dadır. Çarpım her yerde sıfırdır:</p>
      \[ g(t) = 0 \qquad (t < 0) \]
    </div>
    <div class="step-item" data-step-title="Aralık 2 (0 ≤ t ≤ T₀): Kısmi Örtüşme [0, t]">
      <p>Uç noktası \(t\), \([0, T_0]\) dikdörtgeninin içine girdi! Kesişim bölgesi \(\tau \in [0, t]\)'dir:</p>
      \[ g(t) = \int_0^t a \cdot \frac{1}{RC} e^{-(t-\tau)/(RC)}\,d\tau = \frac{a}{RC}e^{-t/(RC)} \int_0^t e^{\tau/(RC)}\,d\tau \]
      \[ = \frac{a}{RC}e^{-t/(RC)} \left[ RC\, e^{\tau/(RC)} \right]_0^t = a\, e^{-t/(RC)} \bigl(e^{t/(RC)} - 1\bigr) = \mathbf{a\left(1 - e^{-t/(RC)}\right)} \]
      <p><strong>Önemli Bağlantı:</strong> Bu ifade, V01 F.33'teki ölçeklenmiş Basamak Yanıtı \(a\cdot h_\varepsilon(t)\) ile birebir aynıdır!</p>
    </div>
    <div class="step-item" data-step-title="Aralık 3 (t > T₀): Tam Dikdörtgen Üzerinden Örtüşme [0, T₀]">
      <p>\(t > T_0\) olduğunda dikdörtgenin tamamı \(h(t-\tau)\)'nın kuyruğu altında kalır; integral sınırları artık \([0, T_0]\) sabitlenir:</p>
      \[ g(t) = \int_0^{T_0} a \cdot \frac{1}{RC} e^{-(t-\tau)/(RC)}\,d\tau = \frac{a}{RC}e^{-t/(RC)} \left[ RC\, e^{\tau/(RC)} \right]_0^{T_0} = \mathbf{a\left(e^{T_0/(RC)} - 1\right) e^{-t/(RC)}} \]
    </div>
    <div class="step-item" data-step-title="Süreklilik Kontrolü & V02 F.14 Geometrik Teğet Özelliği">
      <p><strong>Süreklilik Testi:</strong> Sınır noktası \(t = T_0\)'da 2. ve 3. parça aynı değeri vermeli! Kontrol edelim: 3. parçada \(t = T_0\) yazarsak \(a(e^{T_0/(RC)} - 1)e^{-T_0/(RC)} = a(1 - e^{-T_0/(RC)})\) — 2. parçayla birebir eşit ✓!</p>
      <p><strong>V02 F.14 Teğet Kuralı (\(T = RC\)):</strong> Normalize çıkış \(g(t)/a\)'nın \(t=0\)'daki başlangıç eğimi \(\frac{d}{dt}(1 - e^{-t/T})\big|_{t=0} = \frac{1}{T} = h(0)\)'dır! Yani \(t=0\)'dan çizilen teğet, tam <strong>\(t = T = RC\)</strong> noktasında \(1\) değerine ulaşır! Aynı şekilde \(t = T_0\)'daki sönümleme teğeti de zaman eksenini tam <strong>\(t = T_0 + T\)</strong> noktasında keser.</p>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 460 190" width="460" height="190" aria-label="V02 F.14 RC-Rect konvolüsyon çıktısı ve geometrik teğetler">
      <line x1="35" y1="150" x2="430" y2="150" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="70" y1="18" x2="70" y2="168" stroke="var(--text-muted)" stroke-width="1.3" />
      <!-- Level 1 dashed -->
      <line x1="70" y1="44" x2="260" y2="44" stroke="var(--border)" stroke-dasharray="5,4" />
      <line x1="260" y1="44" x2="260" y2="150" stroke="var(--border)" stroke-dasharray="5,4" />
      <!-- Tangent 1: (70,150) to (145,44) where T = 75px -->
      <line x1="70" y1="150" x2="145" y2="44" stroke="var(--accent-amber)" stroke-width="1.6" />
      <line x1="145" y1="44" x2="145" y2="150" stroke="var(--border)" stroke-dasharray="3,3" />
      <!-- Tangent 2 at T0: (260, 56) down to (335, 150) since T0=190px, T=75px -> T0+T=335px -->
      <line x1="260" y1="56" x2="335" y2="150" stroke="var(--accent-amber)" stroke-width="1.6" />
      <!-- Main g(t)/a curve -->
      <path d="M 40 150 L 70 150 C 115 95, 180 63, 260 56 C 295 100, 340 135, 420 147" fill="none" stroke="var(--rwth-blue)" stroke-width="3" />
      <!-- Labels -->
      <text x="62" y="48" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">1</text>
      <text x="58" y="26" text-anchor="end" font-size="12" font-weight="800" fill="var(--rwth-blue)">g(t)/a</text>
      <text x="70" y="166" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="145" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">T = RC</text>
      <text x="260" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-muted)">T₀</text>
      <text x="335" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">T₀ + T</text>
      <text x="268" y="54" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">1 − e^(−T₀/T)</text>
      <text x="424" y="144" font-size="11" fill="var(--text-muted)">t</text>
    </svg>
    <div class="diagram-caption">V02 F.14: Başlangıç teğeti \(t = T = RC\)'de 1'e ulaşır; \(t = T_0\)'daki azalma teğeti \(t = T_0 + T\)'de ekseni keser.</div>
  </div>
</div>

<!-- 3. GRAPHICAL CONVOLUTION RECT * RECT (V01 F.49) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Grafiksel Konvolüsyon: <code>rect * rect</code> Örnekleri</div>
    </div>
    <span class="slide-badge">V01 • Folie 49</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Yüksekliği \(1\) olan iki dikdörtgeni konvolüsyona soktuğunda integral yalnızca <strong>kesişim bölgesinin uzunluğu</strong>na eşittir! İki eşit genişlikli dikdörtgen \(\longrightarrow\) <strong>Üçgen (\(\Lambda\))</strong> üretir; farklı genişlikli iki dikdörtgen \(\longrightarrow\) <strong>Yamuk (Trapez)</strong> üretir! Alt kural: Çıktının başlangıç noktası <code>sol_s + sol_h</code>, bitiş noktası <code>sağ_s + sağ_h</code>'dir!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Örnek A: \(\operatorname{rect}(t) * \operatorname{rect}(t - 1/2)\)</h4>
      <p>\(s(\tau)\) aralığı \([-0{,}5;\; +0{,}5]\) (genişlik \(1\)); \(h(\tau)\) aralığı \([0;\; 1]\) (genişlik \(1\)).</p>
      <p>Aynalanıp kaydırılan \(h(t-\tau)\) aralığı \([t-1;\; t]\)'dir:</p>
      <ul>
        <li>Destek başlangıcı: \(-0{,}5 + 0 = -0{,}5\); bitişi: \(+0{,}5 + 1 = +1{,}5\).</li>
        <li>\(-0{,}5 \le t \le 0{,}5\): kesişim \([-0{,}5;\; t] \implies g(t) = t + 0{,}5\) (0'dan 1'e çıkar).</li>
        <li>\(0{,}5 \le t \le 1{,}5\): kesişim \([t-1;\; 0{,}5] \implies g(t) = 1{,}5 - t\) (1'den 0'a iner).</li>
      </ul>
      \[ g(t) = \Lambda\left(t - \frac{1}{2}\right) \]
    </div>

    <div class="formula-card">
      <h4>Örnek B: \(\operatorname{rect}(t/3) * \operatorname{rect}(t - 1/2)\)</h4>
      <p>\(s(\tau)\) aralığı \([-1{,}5;\; +1{,}5]\) (genişlik \(3\)); \(h(t-\tau)\) aralığı \([t-1;\; t]\) (genişlik \(1\)).</p>
      <ul>
        <li>\(t \le -1{,}5\) veya \(t \ge 2{,}5\): kesişim yok \(\implies g(t) = 0\).</li>
        <li>\(-1{,}5 \le t \le -0{,}5\): kesişim \([-1{,}5;\; t] \implies g(t) = t + 1{,}5\) (rampa yukarı).</li>
        <li>\(-0{,}5 \le t \le 1{,}5\): \([t-1;\; t]\) tamamen \([-1{,}5;\; 1{,}5]\) içinde! \(\implies g(t) = \mathbf{1}\) (düz tavan!).</li>
        <li>\(1{,}5 \le t \le 2{,}5\): kesişim \([t-1;\; 1{,}5] \implies g(t) = 2{,}5 - t\) (rampa aşağı).</li>
      </ul>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 175" width="700" height="175" aria-label="V01 F.49 rect*rect üçgen ve yamuk sonuç grafikleri">
      <!-- Left: Triangle Λ(t - 1/2) -->
      <text x="165" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Örnek A: rect(t) * rect(t−½) = Λ(t−½)</text>
      <line x1="30" y1="132" x2="300" y2="132" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="135" y1="30" x2="135" y2="152" stroke="var(--text-muted)" stroke-width="1.2" />
      <polyline points="45,132 105,132 165,52 225,132 285,132" fill="none" stroke="var(--rwth-blue)" stroke-width="3" />
      <line x1="165" y1="52" x2="165" y2="132" stroke="var(--border)" stroke-dasharray="3,3" />
      <text x="105" y="148" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">-0.5</text>
      <text x="135" y="148" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="165" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">0.5</text>
      <text x="225" y="148" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1.5</text>
      <text x="128" y="56" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text-muted)">1</text>

      <!-- Divider -->
      <line x1="340" y1="15" x2="340" y2="165" stroke="var(--border)" />

      <!-- Right: Trapezoid [-1.5, 2.5], flat [-0.5, 1.5] -->
      <text x="520" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Örnek B: rect(t/3) * rect(t−½) (Yamuk)</text>
      <line x1="360" y1="132" x2="680" y2="132" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="500" y1="30" x2="500" y2="152" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Scale: 45px per unit -> -1.5 at 432.5, -0.5 at 477.5, 0 at 500, 1.5 at 567.5, 2.5 at 612.5 -->
      <polyline points="380,132 432,132 477,52 568,52 613,132 665,132" fill="none" stroke="var(--accent-cyan)" stroke-width="3" />
      <line x1="477" y1="52" x2="477" y2="132" stroke="var(--border)" stroke-dasharray="3,3" />
      <line x1="568" y1="52" x2="568" y2="132" stroke="var(--border)" stroke-dasharray="3,3" />
      <text x="432" y="148" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">-1.5</text>
      <text x="477" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">-0.5</text>
      <text x="500" y="148" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="568" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">1.5</text>
      <text x="613" y="148" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">2.5</text>
      <text x="494" y="48" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text-muted)">1</text>
    </svg>
  </div>

  <!-- REQUIRED LAB 3 MOUNT -->
  <div id="lab-convolution" class="lab-mount"></div>
</div>

<!-- 4. FALTUNGSALGEBRA & ROOM IMPULSE RESPONSE (V02 F.15-20) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Faltungsalgebra (Konvolüsyon Cebiri), İspatlar &amp; Oda Akustiği</div>
    </div>
    <span class="slide-badge">V02 • Folie 15–20 • (1.36)–(1.41)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Zaman alanında <span class="de-term" data-tr="s(t) * h(t) biçimindeki konvolüsyon işlemi.">Faltungsprodukt</span> (<code>*</code>) çarpma işlemine çok benzer kurallara uyar! Dirac darbesi \(\delta(t)\) çarpmadaki "1" (birim eleman) gibidir. İki LTI sistemi art arda (<span class="de-term" data-tr="Seri bağlantı: h₁(t) * h₂(t).">Reihenschaltung</span>) bağlamak konvolüsyon almak, paralel (<span class="de-term" data-tr="Paralel bağlantı: h₁(t) + h₂(t).">Parallelschaltung</span>) bağlamak ise toplamaktır.</p>
  </div>

  <div class="formula-card">
    \[ g(t) = \int_{-\infty}^{\infty} s(\tau)h(t-\tau)\,d\tau \equiv s(t) * h(t) \qquad \text{(1.36: Faltungsprodukt)} \]
    \[ s(t) = \int_{-\infty}^{\infty} s(\tau)\delta(t-\tau)\,d\tau = s(t) * \delta(t) \qquad \text{(1.37: Einselement)} \]
    <p><span class="badge success">Verzerrungsfreies System</span> Dirac darbesi \(\delta(t)\), konvolüsyonun birim elemanıdır: bu sisteme giren sinyal bozulmadan çıkar.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="İspat 1 (1.38): Kommutativgesetz (Değişme Özelliği) s * h = h * s">
      <p>Değişken dönüşümü \(\tau = t - \theta\) yapalım; \(t\) sabit olduğundan \(d\tau = -d\theta\). Sınırlar: \(\tau = -\infty \implies \theta = +\infty\), \(\tau = +\infty \implies \theta = -\infty\):</p>
      \[ s(t) * h(t) = \int_{-\infty}^{+\infty} s(\tau)h(t-\tau)\,d\tau = \int_{+\infty}^{-\infty} s(t-\theta)h(\theta)(-d\theta) = \int_{-\infty}^{+\infty} h(\theta)s(t-\theta)\,d\theta = h(t) * s(t) \]
      <p><strong>Pratik Fayda:</strong> İki sinyalden hangisi daha basitse (ör. \(\delta\) veya \(\text{rect}\)) onu aynalayıp kaydır (\(h(t-\tau)\)), karmaşık olanı sabit tut!</p>
    </div>

    <div class="step-item" data-step-title="İspat 2 (1.39): Assoziativgesetz (Birleşme — Reihenschaltung) (f * s) * h = f * (s * h)">
      <p>Önce \((f * s) * h\)'yi integral olarak açalım (\(f(\nu)*s(\nu) = \int f(\nu-\mu)s(\mu)\,d\mu\)):</p>
      \[ (f(t)*s(t))*h(t) = \int_{-\infty}^{+\infty} h(t-\nu)\left[\int_{-\infty}^{+\infty} f(\nu-\mu)s(\mu)\,d\mu\right]d\nu \]
      <p>Sırasıyla \(\tau = t - \nu \implies \nu = t - \tau,\; d\nu = -d\tau\) ve ardından \(\theta = \tau + \mu \implies \mu = \theta - \tau,\; d\mu = d\theta\) koyalım:</p>
      \[ = \int_{+\infty}^{-\infty}\int_{-\infty}^{+\infty} f\bigl(t - (\tau+\mu)\bigr)h(\tau)s(\mu)\,d\mu\,(-d\tau) = \int_{-\infty}^{+\infty} f(t-\theta)\left[\int_{-\infty}^{+\infty} h(\tau)s(\theta-\tau)\,d\tau\right]d\theta \]
      \[ = (h(t)*s(t))*f(t) = f(t)*(s(t)*h(t)) \]
      <p><strong>Mühendislik anlamı:</strong> Seri bağlı iki LTI sistemin sırası değiştirilebilir; toplam impuls yanıtı \(h_{\text{top}}(t) = h_1(t) * h_2(t)\)'dir!</p>
    </div>

    <div class="step-item" data-step-title="İspat 3 (1.40): Distributivgesetz (Dağılma — Parallelschaltung) f * (s + h) = f*s + f*h">
      \[ f(t) * \bigl[s(t) + h(t)\bigr] = \int_{-\infty}^{\infty} f(\tau)\bigl[s(t-\tau) + h(t-\tau)\bigr]\,d\tau = \int_{-\infty}^{\infty} f(\tau)s(t-\tau)\,d\tau + \int_{-\infty}^{\infty} f(\tau)h(t-\tau)\,d\tau = f(t)*s(t) + f(t)*h(t) \]
      <p><strong>Mühendislik anlamı:</strong> Paralel bağlı iki LTI sistemin toplam impuls yanıtı \(h_{\text{top}}(t) = h_1(t) + h_2(t)\)'dir!</p>
    </div>

    <div class="step-item" data-step-title="İspat 4 (1.41): Komplexe Faltung &amp; exp(j2πFt) * h_RC(t)">
      <p>Karmaşık sinyaller için \(s = \operatorname{Re}\{s\} + j\operatorname{Im}\{s\}\) ve \(h = \operatorname{Re}\{h\} + j\operatorname{Im}\{h\}\) çarpımı dağıtılırsa:</p>
      \[ s(t)*h(t) = \Bigl[\operatorname{Re}\{s(t)\}* \operatorname{Re}\{h(t)\} - \operatorname{Im}\{s(t)\}* \operatorname{Im}\{h(t)\}\Bigr] + j\Bigl[\operatorname{Re}\{s(t)\}* \operatorname{Im}\{h(t)\} + \operatorname{Im}\{s(t)\}* \operatorname{Re}\{h(t)\}\Bigr] \]
      <p>Şimdi değişme özelliğini kullanarak \(s(t) = e^{j2\pi Ft}\) ile \(h_{RC}(t) = \frac{1}{RC}e^{-t/(RC)}\varepsilon(t)\)'yi doğrudan konvolüsyona sokalım:</p>
      \[ g(t) = h_{RC}(t) * e^{j2\pi Ft} = \frac{1}{RC}\int_0^{\infty} e^{j2\pi F(t-\tau)} e^{-\tau/(RC)}\,d\tau = \frac{e^{j2\pi Ft}}{RC}\int_0^{\infty} e^{-\left(\frac{1}{RC} + j2\pi F\right)\tau}\,d\tau \]
      \[ = \frac{e^{j2\pi Ft}}{RC}\left[ \frac{e^{-\left(\frac{1}{RC}+j2\pi F\right)\tau}}{-\left(\frac{1}{RC} + j2\pi F\right)} \right]_0^{\infty} = \frac{e^{j2\pi Ft}}{RC} \cdot \frac{1}{\frac{1}{RC} + j2\pi F} = e^{j2\pi Ft} \cdot \frac{1}{1 + j2\pi FRC} = e^{j2\pi Ft}\cdot H(F) \]
      <p><strong>Muhteşem sonuç:</strong> V01'de DGL ile bulduğumuz \(H(F)\) frekans yanıtı, doğrudan impuls yanıtının konvolüsyonundan aynen çıktı!</p>
    </div>
  </div>

  <!-- Series & Parallel Block SVG + V02 F.20 Room Impulse Response -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 185" width="700" height="185" aria-label="Seri/Paralel LTI bağlantısı ve Treppenhaus oda akustiği örneği">
      <defs>
        <marker id="arrAlg" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--rwth-blue)" />
        </marker>
      </defs>
      <!-- Top Left: Series -->
      <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Seri (Assoziativ): h₁(t) * h₂(t)</text>
      <text x="24" y="54" font-size="12" font-weight="700" fill="var(--text)">s(t)</text>
      <line x1="48" y1="50" x2="82" y2="50" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#arrAlg)" />
      <rect x="86" y="34" width="64" height="32" rx="6" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="118" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">h₁(t)</text>
      <line x1="152" y1="50" x2="186" y2="50" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#arrAlg)" />
      <rect x="190" y="34" width="64" height="32" rx="6" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.8" />
      <text x="222" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">h₂(t)</text>
      <line x1="256" y1="50" x2="290" y2="50" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#arrAlg)" />
      <text x="296" y="54" font-size="12" font-weight="700" fill="var(--text)">g(t)</text>

      <!-- Bottom Left: Parallel -->
      <text x="165" y="100" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">Paralel (Distributiv): h₁(t) + h₂(t)</text>
      <text x="24" y="142" font-size="12" font-weight="700" fill="var(--text)">s(t)</text>
      <line x1="48" y1="138" x2="82" y2="138" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <circle cx="82" cy="138" r="3" fill="var(--rwth-blue)" />
      <polyline points="82,138 82,118 118,118" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#arrAlg)" />
      <polyline points="82,138 82,158 118,158" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#arrAlg)" />
      <rect x="122" y="106" width="60" height="24" rx="5" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <text x="152" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">h₁(t)</text>
      <rect x="122" y="146" width="60" height="24" rx="5" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="152" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">h₂(t)</text>
      <polyline points="182,118 228,118 228,128" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <polyline points="182,158 228,158 228,148" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <circle cx="228" cy="138" r="10" fill="var(--surface)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="228" y="142" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-amber)">+</text>
      <line x1="238" y1="138" x2="290" y2="138" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#arrAlg)" />
      <text x="296" y="142" font-size="12" font-weight="700" fill="var(--text)">g(t)</text>

      <!-- Divider -->
      <line x1="345" y1="12" x2="345" y2="175" stroke="var(--border)" />

      <!-- Right: V02 F.20 Room Impulse Response -->
      <text x="522" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">Gerçek Örnek (F.20): Merdiven Boşluğu (Treppenhaus)</text>
      <!-- Speech s(t) -->
      <rect x="362" y="34" width="95" height="62" rx="6" fill="var(--surface-alt)" stroke="var(--border)" />
      <path d="M 372 65 L 382 65 L 386 48 L 390 82 L 394 42 L 398 88 L 402 52 L 408 78 L 414 58 L 420 72 L 428 65 L 448 65" fill="none" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <text x="410" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">Konuşma s(t)</text>
      <text x="470" y="70" text-anchor="middle" font-size="18" font-weight="800" fill="var(--text)">*</text>
      <!-- Room impulse response h(t) -->
      <rect x="482" y="34" width="95" height="62" rx="6" fill="var(--surface-alt)" stroke="var(--border)" />
      <path d="M 490 65 L 494 40 L 497 86 L 501 48 L 505 79 L 510 54 L 516 74 L 523 58 L 532 70 L 542 62 L 555 67 L 569 65" fill="none" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="530" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Oda h(t)</text>
      <text x="588" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="var(--text)">=</text>
      <!-- Reverberant output g(t) -->
      <rect x="600" y="34" width="90" height="62" rx="6" fill="var(--surface-alt)" stroke="var(--border)" />
      <path d="M 608 65 L 614 44 L 618 85 L 623 43 L 628 83 L 634 50 L 641 78 L 649 56 L 658 72 L 668 60 L 682 67" fill="none" stroke="var(--accent-green)" stroke-width="1.6" />
      <text x="645" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">Yankılı g(t)</text>
      <text x="522" y="148" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Yankılı bina = Akustik LTI Sistem (<tspan font-weight="700">Raumimpulsantwort</tspan>)</text>
      <text x="522" y="164" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">g(t) = s(t) * h(t) → Ses uzar ve kuyruk kazanır!</text>
    </svg>
  </div>

  <div style="margin-top:18px; text-align:right">
    <button class="done-toggle" data-done="sec-et3-v02-faltung" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   ET3 V02B-V03A: DIRAC-IMPULS, SIEBEIGENSCHAFT, INTEGRATION, DIFFERENTIATOR δ'(t),
   KAUSALITÄT & BIBO-STABILITÄT (V02 Folie 21 - 26 + V03 Folie 1 - 18)
   ============================================================================ */
window.SECTIONS['sec-et3-v02v03-dirac'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">💥 V02 F.21–26 &amp; V03 F.1–18</span>
    <span class="hero-tag">🎯 δ(bt) = δ(t)/|b| &amp; Siebeigenschaft</span>
    <span class="hero-tag">🛡️ Kausalität &amp; BIBO</span>
  </div>
  <h1>V02B–V03A — Dirac Darbesi, İntegral, Türev, Nedensellik &amp; BIBO Stabilitesi</h1>
  <p>Sınavların mutlak favorisi Dirac darbesinin tüm işlem kuralları ve tam ispatları, genelleştirilmiş türev ile RC impuls yanıtı türetimi, Differentiator \(\delta'(t)\) ve neden BIBO-instabil olduğunun çift ispatı.</p>
</div>

<!-- 1. DIRAC-IMPULS RECHENREGELN (V02 F.21-26, V03 F.3-8) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Dirac Darbesi \(\delta(t)\) &amp; Tüm İşlem Kuralları (Tam İspatlı)</div>
    </div>
    <span class="slide-badge">V02 F.21–26 • V03 F.3–8 • (1.42)–(1.51)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p><span class="de-term" data-tr="Sadece t=0'da sonsuz yüksekliğe ve sıfır genişliğe gidip toplam alanı 1 kalan ideal birim darbe dağılımı.">Dirac-Impuls</span> \(\delta(t)\) klasik bir fonksiyon değildir; yalnızca <strong>integral / konvolüsyon içinde</strong> tanımlanan bir matematiksel araçtır. İki süper gücü vardır: ① Çarpım içindeyken sadece vurduğu anı seçip alır (<span class="de-term" data-tr="Dirac darbesinin çarpıldığı fonksiyonun yalnızca darbe anındaki değerini süzüp alması: s(t)δ(t-T) = s(T)δ(t-T).">Siebeigenschaft</span>), ② Zaman ekseninde gerilirse alanı değiştiği için önüne mutlaka \(\frac{1}{|b|}\) katsayısı gelir!</p>
  </div>

  <div class="formula-card">
    \[ \delta(t) = \lim_{T_0\to 0} s_0(t) \quad \text{mit } s_0(t) = \frac{1}{T_0}\operatorname{rect}\left(\frac{t}{T_0}\right), \qquad \int_{-\infty}^{\infty} \delta(\tau)\,d\tau = \int_{-\infty}^{\infty} s_0(\tau)\,d\tau = 1 \qquad \text{(1.43)} \]
    \[ s(t) = \int_{-\infty}^{\infty} \delta(\tau)s(t-\tau)\,d\tau = \int_{-\infty}^{\infty} s(\tau)\delta(t-\tau)\,d\tau \qquad \text{(1.33: Sıkı Matematiksel Tanım)} \]
  </div>

  <h3>A) Ağırlıklı Dirac (<span class="de-term" data-tr="Genliği a ile çarpılmış Dirac darbesi.">Gewichteter Dirac-Impuls</span>) <span class="badge">(1.42)</span></h3>
  <div class="formula-card">
    \[ [a\,\delta(t)] * s(t) = \int_{-\infty}^{\infty} s(\tau)\, a\,\delta(t-\tau)\,d\tau = a \int_{-\infty}^{\infty} s(\tau)\delta(t-\tau)\,d\tau = a\, s(t) \]
    \[ \bigl[a_1\delta(t) + a_2\delta(t)\bigr] * s(t) = (a_1 + a_2)s(t) \implies a_1\delta(t) + a_2\delta(t) = (a_1 + a_2)\delta(t) \]
  </div>

  <h3>B) Ölçeklenmiş Dirac (<span class="de-term" data-tr="Zaman ekseni b kat ölçeklenmiş Dirac darbesi δ(bt).">Gedehnter Dirac-Impuls</span>) — KRİTİK! <span class="badge">(1.46)–(1.48)</span></h3>
  <div class="trap-box">
    <div class="trap-title">🚨 SINAVIN EN BÜYÜK DIRAC TUZAĞI: Mutlak Değer \(|b|\)!</div>
    <p>\(\delta(-3t)\) yazıldığında sonuç \(-\frac{1}{3}\delta(t)\) DEĞİLDİR! Doğrusu <strong>\(+\frac{1}{|-3|}\delta(t) = +\frac{1}{3}\delta(t)\)</strong> olur! Çünkü zamanı \(-1\) ile çarpmak dikey eksene göre simetri alır ve pozitif olan alanı ASLA negatife çevirmez!</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="İspat Adım 1: δ(bt) * s(t) İntegralinde θ = bτ Dönüşümü">
      <p>\(\theta = b\tau\) diyelim; buradan \(\tau = \frac{\theta}{b}\) ve \(d\tau = \frac{1}{b}\,d\theta\) olur:</p>
      \[ \delta(bt) * s(t) = \int_{-\infty}^{\infty} \delta(\underbrace{b\tau}_{\theta})\, s\Bigl(t - \underbrace{\tau}_{\theta/b}\Bigr)\,\underbrace{d\tau}_{\frac{1}{b}d\theta} \]
    </div>
    <div class="step-item" data-step-title="İspat Adım 2: b > 0 Durumu (Sınırlar Aynı Kalır)">
      <p>\(b > 0\) iken \(\tau = -\infty \implies \theta = -\infty\) ve \(\tau = +\infty \implies \theta = +\infty\) olduğu için sınırlar değişmez:</p>
      \[ \text{Für } b > 0: \quad \frac{1}{b}\int_{-\infty}^{+\infty} \delta(\theta)s(t - \theta/b)\,d\theta = \frac{1}{b}\, s(t) \]
    </div>
    <div class="step-item" data-step-title="İspat Adım 3: b < 0 Durumu (Sınırlar Ters Döner ⇒ Eksi Gelir!)">
      <p>\(b < 0\) iken \(\tau = -\infty \implies \theta = +\infty\) ve \(\tau = +\infty \implies \theta = -\infty\) olur! Sınırları tekrar \(-\infty\)'dan \(+\infty\)'a çevirmek integrale bir eksi işareti getirir:</p>
      \[ \text{Für } b < 0: \quad \frac{1}{b}\int_{+\infty}^{-\infty} \delta(\theta)s(t - \theta/b)\,d\theta = -\frac{1}{b}\int_{-\infty}^{+\infty} \delta(\theta)s(t - \theta/b)\,d\theta = -\frac{1}{b}\, s(t) \]
      <p>\(b < 0\) olduğunda \(-b = |b| > 0\) olduğundan \(-\frac{1}{b} = \frac{1}{|b|}\) elde edilir!</p>
    </div>
    <div class="step-item" data-step-title="İspat Adım 4 (1.46)–(1.48): Birleşik Kural ve Çift Fonksiyon Özelliği">
      \[ \delta(bt) * s(t) = \frac{1}{|b|}s(t) = \left[\frac{1}{|b|}\delta(t)\right] * s(t) \implies \mathbf{\delta(bt) = \frac{1}{|b|}\delta(t)} \quad (b \ne 0) \]
      <p>Özel durum \(b = -1\): \(\mathbf{\delta(-t) = \delta(t)}\) (Dirac çift simetriktir!).<br>
      <strong>Sınav Hilesi \(\delta(bt + c)\):</strong> Önce \(b\) parantezine al, sonra kuralı uygula:<br>
      \(\delta(bt + c) = \delta\Bigl(b\bigl(t + \tfrac{c}{b}\bigr)\Bigr) = \frac{1}{|b|}\delta\bigl(t + \tfrac{c}{b}\bigr)\) — darbe \(t = -\frac{c}{b}\) noktasındadır!</p>
    </div>
  </div>

  <h3>C) Ötelenmiş Dirac (<span class="de-term" data-tr="t₀ anına kaydırılmış Dirac darbesi δ(t - t₀).">Verschobener Dirac-Impuls</span>) <span class="badge">(1.50)–(1.51)</span></h3>
  <div class="formula-card">
    \[ \delta(t - t_0) * s(t) = \int_{-\infty}^{\infty} \delta(\underbrace{\tau - t_0}_{\theta})\, s(t - \tau)\,d\tau = \int_{-\infty}^{\infty} \delta(\theta)s(t - t_0 - \theta)\,d\theta = \mathbf{s(t - t_0)} \qquad \text{(1.50)} \]
    \[ h(t) = \delta(t - t_0) \qquad \text{(1.51)} \]
    <p><span class="badge">Ideales Laufzeitglied / Totzeitglied</span> İmpuls yanıtı ötelenmiş Dirac olan sistem, giriş sinyalini bozmadan sadece \(t_0\) kadar geciktiren ideal gecikme elemanıdır.</p>
  </div>

  <h3>D) Eleme / Süzme Özelliği (<span class="de-term" data-tr="Çarpım içindeki fonksiyonun sadece Dirac darbesinin bulunduğu andaki değerini alması.">Siebeigenschaft</span>) <span class="badge">V02 F.25–26 • V03 F.7–8</span></h3>
  <div class="stepper">
    <div class="step-item" data-step-title="İspat: t = 0 İçin s(t)δ(t) = s(0)δ(t)">
      <p>Önce tanım: \(s(0) = \left.\int_{-\infty}^{\infty} s(\tau)\delta(t-\tau)\,d\tau\right|_{t=0} = \int_{-\infty}^{\infty} s(\tau)\delta(\tau)\,d\tau\).<br>
      Şimdi \(s(t)\delta(t)\) dağılımını herhangi bir test sinyali \(g(t)\) ile konvolüsyona sokalım ve \(f(\tau, t) := s(\tau)g(t-\tau)\) tanımlayalım:</p>
      \[ \bigl[s(t)\delta(t)\bigr] * g(t) = \int_{-\infty}^{\infty} s(\tau)\delta(\tau)g(t-\tau)\,d\tau = \left.\int_{-\infty}^{\infty} \delta(\theta - \tau)\, f(\tau, t)\,d\tau\right|_{\theta=0} = f(0, t) = s(0)g(t) \]
      <p>\(s(0)g(t) = \bigl[s(0)\delta(t)\bigr] * g(t)\) olduğu için tüm \(g(t)\)'lerde eşitlik zorunlu kılar:</p>
      \[ \mathbf{s(t)\,\delta(t) = s(0)\,\delta(t)} \]
    </div>
    <div class="step-item" data-step-title="Genel Durum: t = T İçin s(t)δ(t − T) = s(T)δ(t − T)">
      <p>Aynı test sinyali yöntemiyle \(f(\tau, t) := s(\tau)g(t-\tau)\) koyarsak, \(\delta(\tau - T)\) sadece \(\tau = T\)'yi seçer:</p>
      \[ \bigl[s(t)\delta(t - T)\bigr] * g(t) = \int_{-\infty}^{\infty} \delta(\tau - T)\, \underbrace{s(\tau)g(t-\tau)}_{f(\tau, t)}\,d\tau = f(T, t) = s(T)g(t - T) = \bigl[s(T)\delta(t - T)\bigr] * g(t) \]
      \[ \implies \mathbf{s(t)\,\delta(t - T) = s(T)\,\delta(t - T)} \quad \text{(Diğer tüm zaman noktaları ilgisizdir!)} \]
    </div>
  </div>
</div>

<!-- 2. INTEGRATION, SPRUNGANTWORT & IMPULSANTWORT (V03 F.9-12) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. İntegral, Genelleştirilmiş Türev &amp; \(h_\varepsilon(t) \leftrightarrow h(t)\) İlişkisi</div>
    </div>
    <span class="slide-badge">V03 • Folie 9–12 • (1.52)–(1.58)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Bir fonksiyonun süreksiz sıçrama yaptığı yerde klasik lise türevi "tanımsız" der — oysa ET3'te <span class="de-term" data-tr="Süreksiz fonksiyonların atlama noktalarında Dirac darbesi üreten türev tanımı.">Verallgemeinerte Differentiation</span> (genelleştirilmiş türev) kullanırız: Sıçrama yüksekliği \(a\) ise türevinde tam o noktada \(a\cdot \delta(t - t_0)\) doğar! Bu sayede \(h_\varepsilon(t)\)'nin türevini alıp \(h(t)\)'ye anında geçeriz.</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Dirac İntegrali &amp; Basamağın Türevi <span class="badge">(1.52)–(1.54)</span></h4>
      \[ \varepsilon(t) = \delta(t) * \varepsilon(t) = \int_{-\infty}^{\infty} \delta(\tau)\underbrace{\varepsilon(t-\tau)}_{=0\text{ für }\tau > t}\,d\tau = \int_{-\infty}^{t} \delta(\tau)\,d\tau \]
      \[ \frac{d}{dt}\varepsilon(t) = \delta(t) \qquad \text{bzw.} \qquad \frac{d}{dt}\bigl[a\cdot \varepsilon(t)\bigr] = a\cdot \delta(t) \quad \text{(1.54)} \]
    </div>

    <div class="formula-card">
      <h4>Integrator &amp; \(h_\varepsilon(t) \leftrightarrow h(t)\) <span class="badge">(1.55)–(1.56)</span></h4>
      \[ g(t) = s(t) * \varepsilon(t) = \int_{-\infty}^{t} s(\tau)\,d\tau \quad \text{(İmpuls yanıtı } h(t) = \varepsilon(t) \implies \text{Integrator!)} \]
      \[ h_\varepsilon(t) = \varepsilon(t) * h(t) = \int_{-\infty}^{t} h(\tau)\,d\tau \iff \mathbf{h(t) = \frac{d}{dt} h_\varepsilon(t)} \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 380 120" width="380" height="120" aria-label="V03 F.9 ε(t - τ) pencere grafiği">
      <line x1="25" y1="88" x2="355" y2="88" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="120" y1="14" x2="120" y2="106" stroke="var(--text-muted)" stroke-width="1.2" />
      <polyline points="35,32 230,32 230,88 340,88" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
      <text x="112" y="34" text-anchor="end" font-size="11" fill="var(--text-muted)">1</text>
      <text x="120" y="102" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="230" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">t</text>
      <text x="348" y="83" font-size="11" fill="var(--text-muted)">τ</text>
      <text x="175" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">ε(t − τ) [τ ≤ t iken 1, τ &gt; t iken 0]</text>
    </svg>
  </div>

  <h3>V03 F.12 <span class="badge">(1.58)</span> — RC-Tiefpass İspat: Basamak Yanıtından İmpuls Yanıtına!</h3>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: RC Basamak Yanıtını (1.27) Aç">
      \[ h_\varepsilon(t) = \left(1 - e^{-t/(RC)}\right)\cdot \varepsilon(t) = \varepsilon(t) - e^{-t/(RC)}\cdot \varepsilon(t) \]
    </div>
    <div class="step-item" data-step-title="Adım 2: Çarpım Kuralı (Produktregel) ile Türev Al">
      <p>İkinci terim iki zaman fonksiyonunun çarpımıdır: \((f\cdot g)' = f'\cdot g + f\cdot g'\). Unutma \(\frac{d}{dt}\varepsilon(t) = \delta(t)\)!</p>
      \[ h(t) = \frac{d}{dt}h_\varepsilon(t) = \delta(t) - \left[ \left(-\frac{1}{RC}e^{-t/(RC)}\right)\varepsilon(t) + e^{-t/(RC)}\cdot \delta(t) \right] \]
    </div>
    <div class="step-item" data-step-title="Adım 3: Siebeigenschaft ile Dirac Terimlerini Sadeleştir!">
      <p>\(e^{-t/(RC)}\delta(t)\) teriminde \(t=0\) koyarsak \(e^{-0}\delta(t) = 1\cdot \delta(t) = \delta(t)\) olur! Böylece \(\delta(t)\) ile \(-e^{-t/(RC)}\delta(t)\) <strong>birbirini tamamen sıfırlar</strong>:</p>
      \[ h(t) = \cancel{\delta(t)} + \frac{1}{RC}e^{-t/(RC)}\varepsilon(t) - \cancel{\delta(t)} = \mathbf{\frac{1}{RC}e^{-t/(RC)}\cdot \varepsilon(t)} \qquad \text{(1.58)} \]
      <p><strong>Fiziksel Sezgi:</strong> \(h_\varepsilon(t)\) tam \(t=0\)'da \(0\)'dan başlar ve sıçrama yapmaz (kondansatör gerilimi sürekli!). Bu yüzden türevde serbest \(\delta(t)\) darbesi kalmaz.</p>
    </div>
  </div>
</div>

<!-- 3. DIFFERENTIATOR & DOPPELIMPULS δ'(t) (V03 F.13-15) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Differentiator &amp; Çift Darbe (<span class="de-term" data-tr="Dirac darbesinin türevi δ'(t): +∞ ve -∞ zıt iki darbe çifti.">Doppelimpuls</span>) \(\delta'(t)\)</div>
    </div>
    <span class="slide-badge">V03 • Folie 13–15 • (1.57)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Integrator (\(\varepsilon(t)\)) ile Differentiator (\(d/dt\)) birbirini sıfırlayan ters işlemlerdir! LTI sistemler seri bağlandığında sırayı değiştirebildiğimize göre (Komütativite), Differentiator'ın impuls yanıtı \(\delta'(t)\) olmalı ki \(\delta'(t) * s(t) = s'(t)\) çıksın. Dikdörtgen yaklaşımının türevini alınca solda yukarı (\(+\)), sağda aşağı (\(-\)) ok olan bir <strong>Doppelimpuls</strong> ortaya çıkar!</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 220" width="700" height="220" aria-label="V03 F.13 Kaskad komütativite ve F.14 Doppelimpuls δ'(t)">
      <defs>
        <marker id="arrDif" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="arrUp" markerWidth="8" markerHeight="8" refX="4" refY="1" orient="auto">
          <path d="M1,7 L4,0 L7,7 Z" fill="var(--accent-red)" />
        </marker>
        <marker id="arrDn" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto">
          <path d="M1,1 L4,8 L7,1 Z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- Left: 3 Equivalent Cascades (V03 F.13) -->
      <text x="175" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">F.13: Kaskad Komütativitesi (Hepsi s(t) Verir!)</text>
      <!-- Row 1 -->
      <text x="18" y="54" font-size="11" font-weight="700" fill="var(--text)">δ(t)</text>
      <line x1="40" y1="50" x2="66" y2="50" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <rect x="70" y="36" width="46" height="28" rx="5" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <text x="93" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">s(t)</text>
      <line x1="118" y1="50" x2="152" y2="50" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <text x="135" y="42" text-anchor="middle" font-size="10" fill="var(--text-muted)">s(t)</text>
      <rect x="156" y="36" width="46" height="28" rx="5" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="179" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">ε(t)</text>
      <line x1="204" y1="50" x2="232" y2="50" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <rect x="236" y="36" width="46" height="28" rx="5" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="259" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">d/dt</text>
      <line x1="284" y1="50" x2="310" y2="50" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <text x="316" y="54" font-size="11" font-weight="800" fill="var(--text)">s(t)</text>

      <!-- Row 2 -->
      <text x="18" y="108" font-size="11" font-weight="700" fill="var(--text)">δ(t)</text>
      <line x1="40" y1="104" x2="66" y2="104" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <rect x="70" y="90" width="46" height="28" rx="5" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="93" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">d/dt</text>
      <line x1="118" y1="104" x2="152" y2="104" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <text x="135" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">δ'(t)</text>
      <rect x="156" y="90" width="46" height="28" rx="5" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <text x="179" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">s(t)</text>
      <line x1="204" y1="104" x2="232" y2="104" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <text x="218" y="96" text-anchor="middle" font-size="10" fill="var(--text-muted)">s'(t)</text>
      <rect x="236" y="90" width="46" height="28" rx="5" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="259" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">ε(t)</text>
      <line x1="284" y1="104" x2="310" y2="104" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <text x="316" y="108" font-size="11" font-weight="800" fill="var(--text)">s(t)</text>

      <!-- Row 3 -->
      <text x="18" y="162" font-size="11" font-weight="700" fill="var(--text)">δ(t)</text>
      <line x1="40" y1="158" x2="66" y2="158" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <rect x="70" y="144" width="46" height="28" rx="5" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="93" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">ε(t)</text>
      <line x1="118" y1="158" x2="152" y2="158" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <text x="135" y="150" text-anchor="middle" font-size="10" fill="var(--text-muted)">ε(t)</text>
      <rect x="156" y="144" width="46" height="28" rx="5" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <text x="179" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">s(t)</text>
      <line x1="204" y1="158" x2="232" y2="158" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <text x="218" y="150" text-anchor="middle" font-size="10" fill="var(--text-muted)">g(t)</text>
      <rect x="236" y="144" width="46" height="28" rx="5" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="259" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">d/dt</text>
      <line x1="284" y1="158" x2="310" y2="158" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrDif)" />
      <text x="316" y="162" font-size="11" font-weight="800" fill="var(--text)">s(t)</text>

      <!-- Divider -->
      <line x1="360" y1="14" x2="360" y2="205" stroke="var(--border)" />

      <!-- Right: F.14 δ_a'(t) -> δ'(t) -->
      <text x="530" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">F.14: Yaklaşık δₐ'(t) → Doppelimpuls δ'(t)</text>
      <!-- δ_a'(t) -->
      <line x1="380" y1="115" x2="515" y2="115" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="448" y1="36" x2="448" y2="195" stroke="var(--text-muted)" stroke-width="1.2" />
      <polyline points="390,115 432,115 432,48 448,48 448,182 464,182 464,115 505,115" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="424" y="54" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">+1/T₀²</text>
      <text x="472" y="182" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">−1/T₀²</text>
      <text x="448" y="210" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">δₐ'(t) (T₀ genişlik)</text>

      <!-- Arrow T0 -> 0 -->
      <line x1="524" y1="115" x2="565" y2="115" stroke="var(--text)" stroke-width="1.8" marker-end="url(#arrDif)" />
      <text x="544" y="105" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">T₀→0</text>

      <!-- δ'(t) double arrow -->
      <line x1="580" y1="115" x2="680" y2="115" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="630" y1="36" x2="630" y2="195" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="630" y1="115" x2="630" y2="54" stroke="var(--accent-red)" stroke-width="3" marker-end="url(#arrUp)" />
      <line x1="630" y1="115" x2="630" y2="176" stroke="var(--accent-red)" stroke-width="3" marker-end="url(#arrDn)" />
      <text x="644" y="58" font-size="12" font-weight="800" fill="var(--accent-red)">δ'(t)</text>
      <text x="630" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">Doppelimpuls</text>
    </svg>
  </div>

  <div class="formula-card">
    \[ \frac{d}{dt}s_0(t) = \frac{1}{T_0}\Bigl[\delta(t + T_0/2) - \delta(t - T_0/2)\Bigr], \qquad \delta'(t) = \frac{d}{dt}\delta(t) = \lim_{T_0\to 0}\delta_a'(t), \qquad \delta'(t)*s(t) = s'(t) = \frac{d}{dt}s(t) \quad \text{(1.57)} \]
    <p><strong>F.15 Sayısal Türev Yorumu:</strong> \(\delta_a'(t) = \frac{1}{T_0}[\delta(t+T_0/2) - \delta(t-T_0/2)]\) ile konvolüsyon alırsak merkezî sonlu fark formülüne ulaşırız:</p>
    \[ s(t) * \delta'(t) = \lim_{T_0\to 0}\frac{1}{T_0}\Bigl(s(t) * \bigl[\delta(t+T_0/2) - \delta(t-T_0/2)\bigr]\Bigr) = \lim_{T_0\to 0}\frac{s(t+T_0/2) - s(t-T_0/2)}{T_0} = s'(t) \]
  </div>
</div>

<!-- 4. KAUSALITÄT & BIBO-STABILITÄT (V03 F.16-18) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. LTI Sistem Özellikleri: Kausalität (Nedensellik) &amp; BIBO-Stabilität</div>
    </div>
    <span class="slide-badge">V03 • Folie 16–18 • (1.59)–(1.62)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Gerçek dünyadaki hiçbir devre henüz düğmeye basmadan tepki veremez (<span class="de-term" data-tr="Nedensellik: Sistem çıkışının gelecekteki giriş değerlerine bağlı olmaması (LTI için h(t) = 0, t < 0).">Kausalität</span>). Ayrıca sağlıklı bir sistem, sınırlı bir giriş verildiğinde sonsuza patlamamalıdır (<span class="de-term" data-tr="Bounded Input, Bounded Output: Sınırlı her giriş için sınırlı çıkış üreten sistem özelliği.">BIBO-Stabilität</span>).</p>
  </div>

  <div class="formula-card">
    <h4>① Kausalität (Nedensellik) <span class="badge">(1.59)</span></h4>
    <p>Giriş sinyali uygulanmadan önce çıkış sinyali oluşamaz. LTI sistem için yeter (ve gerek) koşul:</p>
    \[ h(t) = 0 \quad \text{für } t < 0 \]
    <p><strong>Örnekler:</strong> Integrator \(h(t) = \varepsilon(t)\) ve RC-Tiefpass \(h_{\text{TP}}(t) = \frac{1}{RC}e^{-t/(RC)}\varepsilon(t)\) her ikisi de <strong>kausal</strong>dır!</p>
  </div>

  <h4>② BIBO-Stabilität (Bounded Input, Bounded Output) <span class="badge">(1.60)–(1.62)</span></h4>
  <div class="stepper">
    <div class="step-item" data-step-title="İspat Adım 1: Sınırlı Giriş Varsayımı">
      <p>Tüm \(t\) zamanları için giriş sinyali sınırlı olsun (\(A \in \mathbb{R}\)):</p>
      \[ |s(t)| \le A < \infty \quad \forall t \]
    </div>
    <div class="step-item" data-step-title="İspat Adım 2 (1.60)–(1.61): Üçgen Eşitsizliği (Dreiecksungleichung)">
      <p>Kausal bir LTI sistemin çıkışının mutlak değeri için integral üçgen eşitsizliğini yazalım:</p>
      \[ |g(t)| = |h(t) * s(t)| = \left|\int_0^{\infty} h(\tau)\cdot s(t-\tau)\,d\tau\right| \le \int_0^{\infty} |h(\tau)|\cdot |s(t-\tau)|\,d\tau \le A \int_0^{\infty} |h(\tau)|\,d\tau \]
    </div>
    <div class="step-item" data-step-title="İspat Adım 3 (1.62): Mutlak İntegrallenebilirlik Kriteri">
      <p>Sağ tarafın sonlu kalması için impuls yanıtı <strong>mutlak integrallenebilir</strong> (<span class="de-term" data-tr="Mutlak değerinin integrali sonlu olan fonksiyon: ∫|h(τ)|dτ < ∞.">absolut integrierbar</span>) olmalıdır:</p>
      \[ \int_0^{\infty} |h(\tau)|\,d\tau < \infty \quad \text{(Kausal olmayan genel sistemlerde: } \int_{-\infty}^{\infty} |h(\tau)|\,d\tau < \infty\text{)} \implies |g(t)| < \infty \;\;(\text{BIBO-Stabil!}) \]
    </div>
  </div>

  <h3>V03 F.18 Sistem Testleri &amp; Ders Sorusu: Differentiator BIBO-Stabil midir?</h3>
  <div class="table-wrap">
    <table>
      <thead>
        <tr><th>Sistem</th><th>İmpuls Yanıtı \(h(t)\)</th><th>\(\int_0^{\infty} |h(\tau)|\,d\tau\) Testi</th><th>BIBO Durumu</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>RC-Tiefpass</strong></td>
          <td>\(\frac{1}{RC}e^{-t/(RC)}\varepsilon(t)\)</td>
          <td>\(\int_0^{\infty} \frac{1}{RC}e^{-\tau/(RC)}\,d\tau = \left[-e^{-\tau/(RC)}\right]_0^{\infty} = 0 - (-1) = \mathbf{1} < \infty\)</td>
          <td>✅ <strong>BIBO-Stabil</strong></td>
        </tr>
        <tr>
          <td><strong>Integrator</strong></td>
          <td>\(\varepsilon(t)\)</td>
          <td>\(\int_0^{\infty} |\varepsilon(\tau)|\,d\tau = \int_0^{\infty} 1\,d\tau = \mathbf{\infty}\)</td>
          <td>❌ <strong>Instabil</strong> (\(s(t)=\varepsilon(t) \to g(t)=t\varepsilon(t)\to\infty\))</td>
        </tr>
        <tr>
          <td><strong>Differentiator</strong></td>
          <td>\(\delta'(t)\)</td>
          <td>\(\delta'(t)\) mutlak integrallenebilir değildir! (Aşağıdaki 2 kesin karşı-örneğe bak!)</td>
          <td>❌ <strong>Instabil!</strong></td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="trap-box">
    <div class="trap-title">🔥 V03 F.18 DERS SORUSU: "Ist der Differentiator ein stabiles System? Gilt die BIBO-Eigenschaft?"</div>
    <p><strong>KESİN CEVAP: HAYIR! Differentiator (<span class="de-term" data-tr="Çıkışı girişinin türevi olan sistem g(t) = s'(t); yüksek frekansları sonsuz büyüttüğü için BIBO-kararsızdır.">Differentiator</span>) BIBO-STABİL DEĞİLDİR (INSTABİL)!</strong></p>
    <p>Bunu sınavda kanıtlamak için şu <strong>iki klasik karşı-örneği</strong> (birini veya ikisini birden) yazabilirsin:</p>
    <ol>
      <li><strong>Karşı-Örnek 1 (Birim Basamak Girişi):</strong> Giriş \(s(t) = \varepsilon(t)\) tamamen sınırlıdır (\(|s(t)| \le 1 < \infty\)). Ancak çıkış \(g(t) = \frac{d}{dt}\varepsilon(t) = \delta(t)\) olur; \(t = 0\)'da genliği sonsuza (\(\infty\)) fırladığı için çıkış sınırlı (bounded) değildir!</li>
      <li><strong>Karşı-Örnek 2 (Yüksek Frekanslı Sinüs Girişi):</strong> Giriş \(s(t) = \sin(\omega t)\) her \(\omega\) frekansında \(|s(t)| \le 1 < \infty\) ile sınırlıdır. Çıkış \(g(t) = \frac{d}{dt}\sin(\omega t) = \omega \cos(\omega t)\) olur. Frekansı \(\omega \to \infty\) seçtiğimizde çıkış genliği \(|g(t)|_{\max} = \omega \to \infty\) büyür — tüm sınırlı girişler için tek bir sabit üst sınır \(B < \infty\) bulunamaz!</li>
    </ol>
  </div>

  <div style="margin-top:18px; text-align:right">
    <button class="done-toggle" data-done="sec-et3-v02v03-dirac" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
