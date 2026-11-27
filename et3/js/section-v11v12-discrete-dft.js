window.SECTIONS = window.SECTIONS || {};

window.SECTIONS['sec-et3-v11-lsi-firiir'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📌 V11 F.31–48 · V12 F.17–19</span>
    <span class="hero-tag">📐 Gln. (4.14)–(4.35)</span>
    <span class="hero-tag">🔁 Periyodiklik F = R/N</span>
    <span class="hero-tag">⚙️ FIR &amp; IIR (Q + P bellek)</span>
    <span class="hero-tag">🧮 Casio Scenario 9</span>
  </div>
  <h1>V11–V12A — Zeitdiskrete Signale, Periodizität, LSI &amp; FIR/IIR</h1>
  <p>Sürekli zamandan örneklenmiş dizilere geçişi sıfırdan kuruyoruz: ayrık temel sinyaller, <em>virtuelle Grundfrequenz</em> (sanal temel frekans) ile neden bazı kosinüs dizilerinin periyodik olmadığı, <span class="de-term" data-tr="Doğrusal ve kaymaya değişmez">LSI</span> fark denklemleri, FIR/IIR devreleri ve 1. derece IIR filtresinin dikdörtgen darbe cevabı.</p>
</div>

<!-- ÖZET KÖPRÜ: V11 F.2–30 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🔗 Kısa Köprü: Örneklemeden Diziye Nasıl Geldik?</div>
      <div style="font-size:13px;color:var(--text-muted)">V11 F.2–30 Hatırlatma Özeti · T → 1 Normalizasyonu</div>
    </div>
    <span class="slide-badge">V11 F.2–30 Özeti</span>
  </div>
  <p>Bir önceki bölümde sürekli zamanlı bir <span class="de-term" data-tr="Analog işaret">analoges Signal</span> \(s(t)\) işaretini \(T\) aralıklarla örnekleyip ayrık zamanlı değerler dizisi elde ettik. Matematiksel olarak bu, Dirac tarak darbesiyle çarpma ve ardından yalnızca tam sayı indekslerini tutma işlemidir:</p>
  <div class="formula-box">
    \[ s_a(t) = s(t) \cdot \sum_{n=-\infty}^{\infty} \delta(t - nT) = \sum_{n=-\infty}^{\infty} s(nT)\,\delta(t - nT) \quad \longleftrightarrow \quad s(n) := s(nT),\quad n \in \mathbb{Z} \]
  </div>
  <div class="grid-2">
    <div class="formula-card">
      <h4>Örnekleme Teoremi (<span class="de-term" data-tr="Örnekleme teoremi">Abtasttheorem</span>)</h4>
      <p>Spektrum \(1/T\) periyoduyla kopyalanır: \(S_a(f) = \frac{1}{T}\sum_{k=-\infty}^{\infty} S(f - k/T)\). Örtüşme (<span class="de-term" data-tr="Spektrumların üst üste binmesi">Aliasing</span>) olmaması için \(f_a = \frac{1}{T} > 2f_{\max}\) sağlanmalıdır.</p>
    </div>
    <div class="formula-card">
      <h4>Normalleştirilmiş Frekans (T = 1 Seçimi)</h4>
      <p>Bilgisayarda mutlak saniye \(T\) yerine örnek sayısı \(n\) önemlidir. \(T=1\) kabul edilirse örnekleme frekansı \(f_a = 1\) ve normalize frekans \(F = f \cdot T\) olur. Spektrumlar hep \(1\) periyodiktir!</p>
    </div>
  </div>
</div>

<!-- KART 1: ZEITDISKRETE ELEMENTARSIGNALE & FALTUNG -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Zeitdiskrete Faltung &amp; Elementarsignale (Temel Diziler)</div>
      <div style="font-size:13px;color:var(--text-muted)">V11 F.31–33 · Gln. (4.14)–(4.22) · Sürekli Dirac'tan Farkı</div>
    </div>
    <span class="slide-badge">V11 F.31–33</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi: Ayrık Dirac Artık Sonsuz Değil!</div>
    <p>Sürekli zamanda \(\delta(t)\) sonsuz yükseklikte, genişliği sıfır ve alanı \(1\) olan soyut bir dağılımdı (birimi \(1/\text{s}\)). Ayrık zamanda ise zaman adımları arasında boşluk vardır! Bu yüzden <span class="de-term" data-tr="Ayrık birim darbe (Kronecker deltası)">zeitdiskreter Einheitsimpuls</span> \(\delta(n)\) sonlu ve sıradan bir sayıdır: \(n=0\) noktasında değeri tam \(1\), diğer her yerde \(0\)!</p>
  </div>

  <div class="formula-box">
    <p><strong>Ayrık Konvolüsyon (<span class="de-term" data-tr="Zaman-ayrık evrişim / konvolüsyon">Zeitdiskrete Faltung</span>) (4.14)–(4.15):</strong></p>
    \[ g(n) = s(n) * h(n) = \sum_{k=-\infty}^{\infty} s(k)\,h(n - k) = \sum_{k=-\infty}^{\infty} h(k)\,s(n - k) \]
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <strong>(4.16) <span class="de-term" data-tr="Birim darbe dizisi">Einheitsimpuls</span> \(\delta(n)\)</strong>
      \[ \delta(n) = \begin{cases} 1, & n = 0 \\ 0, & n \neq 0 \end{cases} \]
      <p>Süzme özelliği (<span class="de-term" data-tr="Örnekleme / çekip alma özelliği">Ausblendeigenschaft</span>): \(\sum_{k=-\infty}^{\infty} s(k)\,\delta(n - k) = s(n)\).</p>
    </div>
    <div class="formula-card">
      <strong>(4.17) <span class="de-term" data-tr="Birim basamak dizisi">Einheitssprung</span> \(\varepsilon(n)\)</strong>
      \[ \varepsilon(n) = \begin{cases} 1, & n \ge 0 \\ 0, & n < 0 \end{cases} \]
      <p>Bağlantı: \(\delta(n) = \varepsilon(n) - \varepsilon(n-1)\) ve \(\varepsilon(n) = \sum_{k=-\infty}^{n} \delta(k)\).</p>
    </div>
    <div class="formula-card">
      <strong>(4.18) <span class="de-term" data-tr="Dikdörtgen dizisi">Rechteckfolge</span> (Uzunluk M)</strong>
      \[ s_{\text{rect}}(n) = \varepsilon(n) - \varepsilon(n - M) = \sum_{k=0}^{M-1} \delta(n - k) \]
      <p>\(n = 0, 1, \dots, M-1\) için \(1\), diğer yerlerde \(0\) (toplam \(M\) örnek). Simetrik hali: \(|n| \le N_1\) üzerinde \(2N_1+1\) örnek.</p>
    </div>
    <div class="formula-card">
      <strong>(4.19) <span class="de-term" data-tr="Üstel dizi">Exponentialfolge</span> \(b^n\varepsilon(n)\)</strong>
      \[ s(n) = b^n \varepsilon(n) = \begin{cases} b^n, & n \ge 0 \\ 0, & n < 0 \end{cases} \]
      <p>\(|b| < 1\) ise sönümlenir; \(-1 < b < 0\) ise işareti her adımda terslenerek (<span class="de-term" data-tr="Salınımlı">alternierend</span>) sönümlenir; \(|b| > 1\) ise patlar.</p>
    </div>
  </div>

  <div class="formula-card" style="margin-top:0.8rem;">
    <strong>(4.20)–(4.22) <span class="de-term" data-tr="Harmonik / sinüzoidal diziler">Harmonische Folgen</span></strong>
    \[ s_c(n) = \cos(2\pi F n),\qquad s_s(n) = \sin(2\pi F n),\qquad s_e(n) = e^{j2\pi F n} \]
    <p>Burada \(F = fT\) normalize frekanstır (veya açısal frekans \(\Omega = 2\pi F\)). <small>Not: V11 F.35 slaydında baskı hatası olarak denklem numarası (4.22) yanında (6.23) de görülür; ders içi numarası (4.22)'dir.</small></p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 760 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ayrık zamanlı temel sinyaller">
      <!-- Panel 1: delta(n) -->
      <rect x="10" y="10" width="175" height="195" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="97" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">&#948;(n) Birim Darbe</text>
      <line x1="22" y1="150" x2="175" y2="150" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="97" y1="50" x2="97" y2="180" stroke="var(--border)" stroke-dasharray="3,3"/>
      <circle cx="43" cy="150" r="3" fill="var(--text-muted)"/>
      <circle cx="61" cy="150" r="3" fill="var(--text-muted)"/>
      <circle cx="79" cy="150" r="3" fill="var(--text-muted)"/>
      <line x1="97" y1="150" x2="97" y2="75" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <circle cx="97" cy="75" r="4.5" fill="var(--rwth-blue)"/>
      <text x="106" y="79" font-size="11" font-weight="700" fill="var(--rwth-blue)">1</text>
      <circle cx="115" cy="150" r="3" fill="var(--text-muted)"/>
      <circle cx="133" cy="150" r="3" fill="var(--text-muted)"/>
      <circle cx="151" cy="150" r="3" fill="var(--text-muted)"/>
      <text x="97" y="168" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="169" y="164" font-size="10" fill="var(--text-muted)">n</text>

      <!-- Panel 2: epsilon(n) -->
      <rect x="197" y="10" width="175" height="195" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="284" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">&#949;(n) Birim Basamak</text>
      <line x1="209" y1="150" x2="362" y2="150" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="266" y1="50" x2="266" y2="180" stroke="var(--border)" stroke-dasharray="3,3"/>
      <circle cx="230" cy="150" r="3" fill="var(--text-muted)"/>
      <circle cx="248" cy="150" r="3" fill="var(--text-muted)"/>
      <line x1="266" y1="150" x2="266" y2="85" stroke="var(--accent-cyan)" stroke-width="2.2"/><circle cx="266" cy="85" r="4" fill="var(--accent-cyan)"/>
      <line x1="284" y1="150" x2="284" y2="85" stroke="var(--accent-cyan)" stroke-width="2.2"/><circle cx="284" cy="85" r="4" fill="var(--accent-cyan)"/>
      <line x1="302" y1="150" x2="302" y2="85" stroke="var(--accent-cyan)" stroke-width="2.2"/><circle cx="302" cy="85" r="4" fill="var(--accent-cyan)"/>
      <line x1="320" y1="150" x2="320" y2="85" stroke="var(--accent-cyan)" stroke-width="2.2"/><circle cx="320" cy="85" r="4" fill="var(--accent-cyan)"/>
      <line x1="338" y1="150" x2="338" y2="85" stroke="var(--accent-cyan)" stroke-width="2.2"/><circle cx="338" cy="85" r="4" fill="var(--accent-cyan)"/>
      <text x="266" y="168" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="356" y="164" font-size="10" fill="var(--text-muted)">n</text>

      <!-- Panel 3: rect length M=4 -->
      <rect x="384" y="10" width="175" height="195" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="471" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">rect (M = 4)</text>
      <line x1="396" y1="150" x2="549" y2="150" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="435" y1="50" x2="435" y2="180" stroke="var(--border)" stroke-dasharray="3,3"/>
      <circle cx="417" cy="150" r="3" fill="var(--text-muted)"/>
      <line x1="435" y1="150" x2="435" y2="85" stroke="var(--accent-green)" stroke-width="2.2"/><circle cx="435" cy="85" r="4" fill="var(--accent-green)"/>
      <line x1="453" y1="150" x2="453" y2="85" stroke="var(--accent-green)" stroke-width="2.2"/><circle cx="453" cy="85" r="4" fill="var(--accent-green)"/>
      <line x1="471" y1="150" x2="471" y2="85" stroke="var(--accent-green)" stroke-width="2.2"/><circle cx="471" cy="85" r="4" fill="var(--accent-green)"/>
      <line x1="489" y1="150" x2="489" y2="85" stroke="var(--accent-green)" stroke-width="2.2"/><circle cx="489" cy="85" r="4" fill="var(--accent-green)"/>
      <circle cx="507" cy="150" r="3" fill="var(--text-muted)"/>
      <circle cx="525" cy="150" r="3" fill="var(--text-muted)"/>
      <text x="435" y="168" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="489" y="168" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="507" y="168" text-anchor="middle" font-size="10" fill="var(--text-muted)">M=4</text>

      <!-- Panel 4: b^n epsilon(n) (b=0.7 vs b=-0.7) -->
      <rect x="571" y="10" width="179" height="195" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="660" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">b&#x207F;&#949;(n): b=+0.7 vs -0.7</text>
      <line x1="583" y1="130" x2="738" y2="130" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="603" y1="130" x2="603" y2="70" stroke="var(--accent-amber)" stroke-width="2.2"/><circle cx="603" cy="70" r="4" fill="var(--accent-amber)"/>
      <line x1="625" y1="130" x2="625" y2="88" stroke="var(--accent-amber)" stroke-width="2"/><circle cx="625" cy="88" r="3.5" fill="var(--accent-amber)"/>
      <line x1="647" y1="130" x2="647" y2="101" stroke="var(--accent-amber)" stroke-width="2"/><circle cx="647" cy="101" r="3.5" fill="var(--accent-amber)"/>
      <line x1="669" y1="130" x2="669" y2="110" stroke="var(--accent-amber)" stroke-width="2"/><circle cx="669" cy="110" r="3.5" fill="var(--accent-amber)"/>
      <line x1="691" y1="130" x2="691" y2="116" stroke="var(--accent-amber)" stroke-width="2"/><circle cx="691" cy="116" r="3.5" fill="var(--accent-amber)"/>
      <line x1="625" y1="130" x2="625" y2="172" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="2,2"/><circle cx="625" cy="172" r="3.5" fill="var(--accent-red)"/>
      <line x1="669" y1="130" x2="669" y2="150" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="2,2"/><circle cx="669" cy="150" r="3.5" fill="var(--accent-red)"/>
      <text x="660" y="194" text-anchor="middle" font-size="10" fill="var(--text-muted)">Negatif b salınımlıdır!</text>
    </svg>
    <div class="diagram-caption">Şekil 1: Dört temel ayrık dizi (V11 F.31–33). Ayrık örnekler çubuk grafiği (<span class="de-term" data-tr="Çubuk / sap grafiği">Stabdiagramm</span>) ile gösterilir.</div>
  </div>
</div>

<!-- KART 2: ZEITDISKRETE PERIODIZITÄT -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Zeitdiskrete Periodizität &amp; Virtuelle Grundfrequenz</div>
      <div style="font-size:13px;color:var(--text-muted)">V11 F.34–36 · Neden cos(n) Periyodik Değildir?</div>
    </div>
    <span class="slide-badge">V11 F.34–36</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi: Tam Sayı Adımlarla Aynı Faza Denk Gelmek!</div>
    <p>Sürekli zamanda \(\cos(\omega t)\) her frekans için periyodiktir çünkü zaman \(t\) kesintisiz akar ve tam \(2\pi\) faz farkını veren bir reel \(T_0 = 2\pi/\omega\) daima bulunur. Ancak ayrık zamanda \(n\) sadece <strong>tam sayı</strong> olabilir! \(N \in \mathbb{N}\) adım sonra örneğin tam başa dönmesi için \(2\pi F N = 2\pi R\) (\(R \in \mathbb{N}\)), yani \(F = \frac{R}{N} \in \mathbb{Q}\) olmalıdır. Frekans \(F\) rasyonel değilse, örnekler dalga tepesine bir daha asla aynı noktadan basmaz!</p>
  </div>

  <div class="formula-box">
    \[ s(n + N) = s(n) \;\forall n \in \mathbb{Z} \quad \Longleftrightarrow \quad F = \frac{R}{N} \in \mathbb{Q} \quad (\operatorname{ggT}(R, N) = 1 \text{ ise en küçük periyot } N) \]
    <p>Frekans domeninde spektral çizgilerin birbirine uzaklıklarının ortak böleni bize <span class="de-term" data-tr="Sanal temel frekans">virtuelle Grundfrequenz</span> \(F_0 = \frac{1}{N}\) değerini verir; periyot buradan \(N = \frac{1}{F_0}\) olarak okunur.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Örnek 1: cos(π n / 4) — Periyot N = 8">
      <p>Standart biçim \(\cos(2\pi F n)\) ile eşleştir: \(2\pi F = \frac{\pi}{4} \implies F = \frac{1}{8}\).</p>
      <p>Burada \(R = 1, N = 8\) (aralarında asal). Spektrum çizgileri \(F = \pm \frac{1}{8}, \pm \frac{7}{8}, \pm \frac{9}{8}, \dots\) noktalarında yer alır; aralık ortak böleni \(F_0 = \frac{1}{8}\). Dolayısıyla <strong>periyodik</strong> ve en küçük periyot \(N = 8\).</p>
    </div>
    <div class="step-item" data-step-title="Örnek 2: cos(3π n / 5) — Sanal Temel Frekans 1/10, Periyot N = 10">
      <p>\(2\pi F = \frac{3\pi}{5} \implies F = \frac{3}{10} \implies R = 3, N = 10\) (\(\operatorname{ggT}(3,10)=1\)).</p>
      <p><strong>Spektrum bakışı (V11 F.36):</strong> \(1\)-periyodik kopyalar \(\pm\frac{3}{10}\), \(\pm\frac{7}{10}\), \(\pm\frac{13}{10}\) noktalarında çıkar. Çizgiler arası mesafe \(0.6\) ve \(0.4\)'tür. \(0.3\) noktasında bir darbe olmasına rağmen temel ızgara \(k \cdot \frac{1}{10}\) olduğu için <em>virtuelle Grundfrequenz</em> \(F_0 = \frac{1}{10}\)'dur! Yani \(N = \frac{1}{1/10} = 10\) (bu süreçte sinüs tam \(R=3\) tur atar).</p>
    </div>
    <div class="step-item" data-step-title="Örnek 3: cos(n) — İrrasyonel F, Periyodik Değil!">
      <p>\(2\pi F = 1 \implies F = \frac{1}{2\pi} \notin \mathbb{Q}\)!</p>
      <p>\(\pi\) irrasyonel olduğu için \(F = \frac{R}{N}\) yazacak hiçbir tam sayı \((R, N)\) çifti yoktur. Spektrumdaki \(\pm\frac{1}{2\pi}\) ve \(1-\frac{1}{2\pi}\) çizgilerinin ortak rasyonel böleni bulunamaz: dizi <strong>aperiyodiktir</strong>!</p>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 760 265" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ayrık zamanlı kosinüs sinyallerinin frekans spektrumları">
      <rect x="12" y="10" width="736" height="72" rx="6" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="24" y="30" font-size="12" font-weight="700" fill="var(--rwth-blue)">cos(&#960;n/4) &#8594; F = 1/8, R = 1, N = 8</text>
      <line x1="40" y1="68" x2="720" y2="68" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="380" y1="35" x2="380" y2="74" stroke="var(--border)" stroke-dasharray="2,2"/>
      <line x1="152.5" y1="68" x2="152.5" y2="40" stroke="var(--rwth-blue)" stroke-width="2.2"/><polygon points="152.5,35 149,42 156,42" fill="var(--rwth-blue)"/>
      <line x1="347.5" y1="68" x2="347.5" y2="40" stroke="var(--rwth-blue)" stroke-width="2.2"/><polygon points="347.5,35 344,42 351,42" fill="var(--rwth-blue)"/>
      <line x1="412.5" y1="68" x2="412.5" y2="40" stroke="var(--rwth-blue)" stroke-width="2.2"/><polygon points="412.5,35 409,42 416,42" fill="var(--rwth-blue)"/>
      <line x1="607.5" y1="68" x2="607.5" y2="40" stroke="var(--rwth-blue)" stroke-width="2.2"/><polygon points="607.5,35 604,42 611,42" fill="var(--rwth-blue)"/>
      <text x="380" y="79" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="412.5" y="79" text-anchor="middle" font-size="9" fill="var(--rwth-blue)">+1/8</text>
      <text x="607.5" y="79" text-anchor="middle" font-size="9" fill="var(--rwth-blue)">+7/8</text>
      <text x="640" y="79" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>

      <rect x="12" y="92" width="736" height="78" rx="6" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="24" y="112" font-size="12" font-weight="700" fill="var(--accent-cyan)">cos(3&#960;n/5) &#8594; F = 3/10, R = 3, N = 10</text>
      <text x="420" y="112" font-size="11" font-weight="600" fill="var(--accent-green)">Virtuelle Grundfrequenz F&#8320; = 1/10 &#8658; N = 10</text>
      <line x1="40" y1="152" x2="720" y2="152" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="380" y1="120" x2="380" y2="158" stroke="var(--border)" stroke-dasharray="2,2"/>
      <line x1="198" y1="152" x2="198" y2="124" stroke="var(--accent-cyan)" stroke-width="2.2"/><polygon points="198,119 194.5,126 201.5,126" fill="var(--accent-cyan)"/>
      <line x1="302" y1="152" x2="302" y2="124" stroke="var(--accent-cyan)" stroke-width="2.2"/><polygon points="302,119 298.5,126 305.5,126" fill="var(--accent-cyan)"/>
      <line x1="458" y1="152" x2="458" y2="124" stroke="var(--accent-cyan)" stroke-width="2.2"/><polygon points="458,119 454.5,126 461.5,126" fill="var(--accent-cyan)"/>
      <line x1="562" y1="152" x2="562" y2="124" stroke="var(--accent-cyan)" stroke-width="2.2"/><polygon points="562,119 558.5,126 565.5,126" fill="var(--accent-cyan)"/>
      <line x1="406" y1="149" x2="406" y2="155" stroke="var(--accent-green)" stroke-width="1.4"/>
      <line x1="432" y1="149" x2="432" y2="155" stroke="var(--accent-green)" stroke-width="1.4"/>
      <text x="406" y="164" text-anchor="middle" font-size="9" fill="var(--accent-green)">1/10</text>
      <text x="458" y="164" text-anchor="middle" font-size="9" fill="var(--accent-cyan)">3/10</text>
      <text x="562" y="164" text-anchor="middle" font-size="9" fill="var(--accent-cyan)">7/10</text>

      <rect x="12" y="180" width="736" height="75" rx="6" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="24" y="200" font-size="12" font-weight="700" fill="var(--accent-red)">cos(n) &#8594; F = 1/(2&#960;) &#8776; 0.15915 &#8713; &#8474; (Periyodik değil!)</text>
      <line x1="40" y1="238" x2="720" y2="238" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="380" y1="208" x2="380" y2="244" stroke="var(--border)" stroke-dasharray="2,2"/>
      <line x1="161.4" y1="238" x2="161.4" y2="210" stroke="var(--accent-red)" stroke-width="2.2"/><polygon points="161.4,205 158,212 165,212" fill="var(--accent-red)"/>
      <line x1="338.6" y1="238" x2="338.6" y2="210" stroke="var(--accent-red)" stroke-width="2.2"/><polygon points="338.6,205 335,212 342,212" fill="var(--accent-red)"/>
      <line x1="421.4" y1="238" x2="421.4" y2="210" stroke="var(--accent-red)" stroke-width="2.2"/><polygon points="421.4,205 418,212 425,212" fill="var(--accent-red)"/>
      <line x1="598.6" y1="238" x2="598.6" y2="210" stroke="var(--accent-red)" stroke-width="2.2"/><polygon points="598.6,205 595,212 602,212" fill="var(--accent-red)"/>
      <text x="421.4" y="250" text-anchor="middle" font-size="9" fill="var(--accent-red)">1/(2&#960;)</text>
      <text x="598.6" y="250" text-anchor="middle" font-size="9" fill="var(--accent-red)">1 - 1/(2&#960;)</text>
    </svg>
    <div class="diagram-caption">Şekil 2: V11 F.36 — Üç kosinüs dizisinin frekans spektrumları. 1-periyodik kopyalar \(F_0 = 1/N\) tam sayı ızgarasına oturuyorsa dizi \(N\)-periyodiktir.</div>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı: 2π Çarpanını Unutma!</div>
    <p>\(\cos(0.4 n)\) veya \(\cos(n)\) verildiğinde \(F = 0.4\) değil, \(\Omega = 2\pi F \implies F = \frac{0.4}{2\pi}\)'dir! İrrasyonel \(\pi\) sadeleşmiyorsa dizi kesinlikle periyodik değildir. Rasyonel kalması için argümanda \(\pi\) çarpanının bulunup \(2\pi\) ile sadeleşmesi gerekir.</p>
  </div>
</div>

<!-- KART 3: LSI SYSTEME, DIFFERENZ & AKKUMULATION -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. LSI-Systeme, Differenzenbildung &amp; Akkumulation</div>
      <div style="font-size:13px;color:var(--text-muted)">V11 F.37–39 · Gln. (4.23)–(4.28) · Ayrık Türev &amp; İntegral Benzerleri</div>
    </div>
    <span class="slide-badge">V11 F.37–39</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi: LTI'ın Ayrık Zamanlı İkizi — LSI</div>
    <p>Sürekli zamanda \(t - t_0\) kaydırmasına "zamanla değişmezlik" (<span class="de-term" data-tr="Zamanla değişmez">Zeitinvarianz</span>) diyorduk. Ayrık zamanda ise giriş indeksini tam sayı kadar kaydırırız: \(s(n - n_0) \mapsto g(n - n_0)\). Buna <span class="de-term" data-tr="Kaymaya değişmezlik">Schiebeinvarianz</span> denir; doğrusallıkla birleşince sistem <strong>LSI</strong> (<span class="de-term" data-tr="Doğrusal ve kaymaya değişmez">Linear und schiebeinvariant</span>) adını alır.</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <strong>(4.23)–(4.24) LSI Koşulları</strong>
      \[ \operatorname{Tr}\{a_1 s_1(n) + a_2 s_2(n)\} = a_1 g_1(n) + a_2 g_2(n) \]
      \[ \operatorname{Tr}\{s(n - n_0)\} = g(n - n_0),\quad n_0 \in \mathbb{Z} \]
    </div>
    <div class="formula-card">
      <strong>(4.25)–(4.26) Özfonksiyon &amp; İmpuls Cevabı</strong>
      \[ \operatorname{Tr}\{e^{j2\pi F n}\} = H_a(F)\,e^{j2\pi F n} \]
      \[ g(n) = s(n) * h(n),\qquad h(n) = \operatorname{Tr}\{\delta(n)\} \]
    </div>
  </div>

  <h3>Differenzenbildung (Fark Alma — Türev Benzeri) vs. Akkumulation (Biriktirme — İntegral Benzeri)</h3>
  <div class="grid-2">
    <div class="formula-card">
      <strong>(4.27) Geriye Fark (1. Differenz)</strong>
      \[ g(n) = s(n) - s(n - 1) \]
      \[ h_1(n) = \delta(n) - \delta(n - 1) \]
      <p><strong>Çoklu Farklar (V11 F.38–39):</strong> Sürekli türev darbeleri \(\delta'(t), \delta''(t), \delta'''(t)\)'nin ayrık karşılıkları Pascal üçgeni katsayılarıdır:</p>
      <ul>
        <li>1. fark (\(\sim \delta'\)): \(h_1(n) = \delta(n) - \delta(n-1)\) → \([1,\,-1]\)</li>
        <li>2. fark (\(\sim \delta''\)): \(h_2(n) = h_1 * h_1 = \delta(n) - 2\delta(n-1) + \delta(n-2)\) → \([1,\,-2,\,1]\)</li>
        <li>3. fark (\(\sim \delta'''\)): \(h_3(n) = \delta(n) - 3\delta(n-1) + 3\delta(n-2) - \delta(n-3)\) → \([1,\,-3,\,3,\,-1]\)</li>
      </ul>
    </div>
    <div class="formula-card">
      <strong>(4.28) Akkumulation (Toplama / İntegral)</strong>
      \[ g(n) = \sum_{k=-\infty}^{n} s(k) = s(n) + g(n - 1) \]
      \[ h_{\text{acc}}(n) = \varepsilon(n) \]
      <p><strong>Ters sistem kontrolü:</strong> Biriktiricinin ardından 1. fark filtresi bağlarsak sistemler birbirini sıfırlar:</p>
      \[ h_1(n) * h_{\text{acc}}(n) = \varepsilon(n) - \varepsilon(n - 1) = \delta(n) \]
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Dikkat: Ayrık Fark Filtresi İdeal Türev Alıcı Değildir!</div>
    <p>\(h_1(n) = \delta(n) - \delta(n-1)\) sisteminin frekans cevabı \(H_a(F) = 1 - e^{-j2\pi F} = 2j\sin(\pi F)e^{-j\pi F}\)'dir. Yalnızca çok düşük frekanslarda (\(2\pi F \ll 1\)) genlik \(2\pi F\)'ye benzer; \(F = 1/2\)'de ise türev gibi büyümek yerine maksimumda (\(2\)) düzleşir.</p>
  </div>
</div>

<!-- KART 4: DIFFERENZENGLEICHUNG, FIR/IIR & C-CODE -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Differenzengleichung, FIR/IIR-Strukturen &amp; 1.-Ordnung IIR</div>
      <div style="font-size:13px;color:var(--text-muted)">V11 F.40–48 · Gln. (4.30)–(4.33) · Donanım, C Kodu ve İlk IIR Cevabı</div>
    </div>
    <span class="slide-badge">V11 F.40–48</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi: FIR vs IIR Arasındaki Tek Fark — Geri Besleme!</div>
    <p><span class="de-term" data-tr="Sonlu darbe cevaplı">FIR</span> filtre çıkışı hesaplarken <strong>yalnızca</strong> girişin geçmiş örneklerine (\(s(n), s(n-1), \dots, s(n-Q)\)) bakar; giriş bitince çıkış da \(Q\) adım sonra kesin olarak sıfırlanır. <span class="de-term" data-tr="Sonsuz darbe cevaplı">IIR</span> filtre ise kendi geçmiş çıkışlarını (\(g(n-1), \dots, g(n-P)\)) geri besler; yankılı bir koridor gibi tek bir darbeyle sonsuza dek çınlayabilir.</p>
  </div>

  <div class="formula-box">
    <p><strong>Genel Doğrusal Sabit Katsayılı <span class="de-term" data-tr="Fark denklemi">Differenzengleichung</span> (4.30)–(4.31):</strong></p>
    \[ b_0\,g(n) - \sum_{p=1}^{P} b_p\,g(n - p) = a_0\,s(n) + \sum_{q=1}^{Q} a_q\,s(n - q) \]
    \[ g(n) = \frac{1}{b_0}\left[\sum_{q=0}^{Q} a_q\,s(n - q) + \sum_{p=1}^{P} b_p\,g(n - p)\right] \]
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Slayt Hatası &amp; Sürekli Katsayı Tuzağı (V11 F.40–41)!</div>
    <ul>
      <li><strong>V11 F.41 Baskı Hatası:</strong> Slaytta (4.31) formülünün iç toplamında yanlışlıkla \(\sum_{q=0}^{Q} a_p s(n-q)\) yazılmıştır — doğrusu indis eşleşmesi gereği <strong>\(a_q\)</strong> olmalıdır!</li>
      <li><strong>Sürekli DGL ile Aynı Katsayılar Değildir:</strong> Bu denklemdeki \(a_q, b_p\) katsayıları sürekli zamanlı diferansiyel denklem katsayılarıyla (\(a_k, b_k\)) doğrudan aynı sayılar <em>değildir</em>; örnekleme eşlemesi farklıdır.</li>
    </ul>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 760 240" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FIR ve IIR blok diyagramları (Q + P bellek elemanı)">
      <line x1="380" y1="15" x2="380" y2="225" stroke="var(--border)" stroke-dasharray="4,4"/>

      <!-- Left: FIR part -->
      <text x="190" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="var(--rwth-blue)">FIR Bölümü (Q Gecikme, P = 0)</text>
      <text x="22" y="60" font-size="11" font-weight="700" fill="var(--text)">s(n)</text>
      <line x1="48" y1="56" x2="335" y2="56" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="80" cy="56" r="3" fill="var(--rwth-blue)"/>
      <line x1="80" y1="56" x2="80" y2="155" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <rect x="64" y="96" width="32" height="22" rx="4" fill="var(--card)" stroke="var(--rwth-blue)"/>
      <text x="80" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">a&#8320;</text>

      <rect x="115" y="44" width="34" height="24" rx="4" fill="var(--surface-alt)" stroke="var(--accent-cyan)"/>
      <text x="132" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">T</text>
      <circle cx="172" cy="56" r="3" fill="var(--rwth-blue)"/>
      <line x1="172" y1="56" x2="172" y2="155" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <rect x="156" y="96" width="32" height="22" rx="4" fill="var(--card)" stroke="var(--rwth-blue)"/>
      <text x="172" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">a&#8321;</text>

      <rect x="205" y="44" width="34" height="24" rx="4" fill="var(--surface-alt)" stroke="var(--accent-cyan)"/>
      <text x="222" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">T</text>
      <text x="260" y="59" font-size="12" fill="var(--text-muted)">...</text>
      <rect x="280" y="44" width="34" height="24" rx="4" fill="var(--surface-alt)" stroke="var(--accent-cyan)"/>
      <text x="297" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">T</text>
      <circle cx="335" cy="56" r="3" fill="var(--rwth-blue)"/>
      <line x1="335" y1="56" x2="335" y2="155" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <rect x="319" y="96" width="32" height="22" rx="4" fill="var(--card)" stroke="var(--rwth-blue)"/>
      <text x="335" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">a&#8350;</text>

      <line x1="80" y1="155" x2="345" y2="155" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <circle cx="355" cy="155" r="11" fill="var(--card)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="355" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="var(--rwth-blue)">+</text>
      <line x1="366" y1="155" x2="395" y2="155" stroke="var(--text)" stroke-width="1.6"/>
      <text x="210" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">a&#8320;=..=a&#8350;&#8331;&#8321;=0, a&#8350;=1 &#8658; saf gecikme QT</text>

      <!-- Right: IIR part -->
      <text x="570" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-amber)">IIR (Geri Beslemeli P Gecikme, b&#8320;=1)</text>
      <text x="404" y="60" font-size="11" font-weight="700" fill="var(--text)">f(n)</text>
      <line x1="428" y1="56" x2="465" y2="56" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="477" cy="56" r="12" fill="var(--card)" stroke="var(--accent-amber)" stroke-width="1.8"/>
      <text x="477" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-amber)">+</text>
      <line x1="489" y1="56" x2="715" y2="56" stroke="var(--text)" stroke-width="1.8"/>
      <text x="724" y="60" font-size="11" font-weight="700" fill="var(--text)">g(n)</text>

      <circle cx="530" cy="56" r="3" fill="var(--accent-amber)"/>
      <line x1="530" y1="56" x2="530" y2="108" stroke="var(--accent-amber)" stroke-width="1.6"/>
      <rect x="513" y="108" width="34" height="24" rx="4" fill="var(--surface-alt)" stroke="var(--accent-cyan)"/>
      <text x="530" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">T</text>
      <line x1="530" y1="132" x2="530" y2="165" stroke="var(--accent-amber)" stroke-width="1.6"/>
      <rect x="512" y="140" width="36" height="20" rx="4" fill="var(--card)" stroke="var(--accent-amber)"/>
      <text x="530" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-amber)">b&#8321;</text>

      <line x1="530" y1="120" x2="610" y2="120" stroke="var(--text-muted)" stroke-dasharray="2,2"/>
      <rect x="610" y="108" width="34" height="24" rx="4" fill="var(--surface-alt)" stroke="var(--accent-cyan)"/>
      <text x="627" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">T</text>
      <rect x="609" y="140" width="36" height="20" rx="4" fill="var(--card)" stroke="var(--accent-amber)"/>
      <text x="627" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-amber)">b&#8346;</text>

      <line x1="627" y1="160" x2="627" y2="180" stroke="var(--accent-amber)" stroke-width="1.6"/>
      <line x1="477" y1="180" x2="627" y2="180" stroke="var(--accent-amber)" stroke-width="1.6"/>
      <line x1="477" y1="180" x2="477" y2="70" stroke="var(--accent-amber)" stroke-width="1.6"/>
      <polygon points="477,68 473.5,75 480.5,75" fill="var(--accent-amber)"/>
      <text x="570" y="206" text-anchor="middle" font-size="10" fill="var(--text-muted)">Birleşik yapıda toplam bellek sayısı: Q + P</text>
    </svg>
    <div class="diagram-caption">Şekil 3: V11 F.42–44 — İleri beslemeli FIR (Q gecikme) ve geri beslemeli IIR (P gecikme) yapıları. \(a_q\) ile \(b_p\) birleştirildiğinde \(f(n)\) ara sinyali üzerinden toplam \(Q+P\) bellek kullanılır.</div>
  </div>

  <h3>C Benzeri Gerçekleme (V11 F.43–44)</h3>
  <p>Mikrodenetleyici veya DSP üzerinde FIR/IIR filtresi her örnekleme adımında kaydırma yazmacını (<span class="de-term" data-tr="Kaydırma yazmacı / kayan bellek">Schieberegister</span>) ters sırayla güncelleyerek çalışır (böylece eski verilerin üzerine yazılmaz):</p>
  <div class="grid-2">
    <div class="formula-card">
      <strong>FIR C Döngüsü (Q Bellek)</strong>
<pre style="font-size:0.78rem; overflow-x:auto; margin:0.4rem 0;"><code>// s[0] yeni örnek, s[1..Q] geçmiş
for (q = Q; q >= 1; q--)
    s[q] = s[q - 1];
s[0] = input_sample;

g = 0;
for (q = 0; q <= Q; q++)
    g += a[q] * s[q];</code></pre>
    </div>
    <div class="formula-card">
      <strong>IIR C Döngüsü (b₀ = 1)</strong>
<pre style="font-size:0.78rem; overflow-x:auto; margin:0.4rem 0;"><code>// Giriş toplamı (FIR) + çıkış geri besleme
g_new = sum_FIR;
for (p = 1; p <= P; p++)
    g_new += b[p] * g[p];

for (p = P; p >= 2; p--)
    g[p] = g[p - 1];
g[1] = g_new;</code></pre>
    </div>
  </div>

  <h3>1. Derece IIR Filtresi ve İmpuls Cevabı (V11 F.45–48, Gln. 4.32–4.33)</h3>
  <div class="formula-box">
    \[ g(n) = s(n) + b\,g(n - 1),\qquad |b| < 1 \quad (4.32) \]
  </div>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Başlangıç koşulu ve s(n) = δ(n) girişi">
      <p>Nedensel (<span class="de-term" data-tr="Nedensel">kausal</span>) ve başlangıç enerjisi sıfır sistemde \(n < 0\) için \(g(n) = 0\)'dır. Girişe \(s(n) = \delta(n)\) uygularsak çıkış impuls cevabı \(h(n)\) olur.</p>
    </div>
    <div class="step-item" data-step-title="Adım 2: İlk terimleri tek tek açalım">
      <ul>
        <li>\(n = 0\): \(h(0) = \delta(0) + b\,h(-1) = 1 + b\cdot 0 = 1 = b^0\)</li>
        <li>\(n = 1\): \(h(1) = \delta(1) + b\,h(0) = 0 + b\cdot 1 = b^1\)</li>
        <li>\(n = 2\): \(h(2) = \delta(2) + b\,h(1) = 0 + b\cdot b = b^2\)</li>
      </ul>
    </div>
    <div class="step-item" data-step-title="Adım 3: Kapalı biçim — Gln. (4.33)">
      \[ h(n) = \sum_{k=0}^{\infty} b^k\,\delta(n - k) = b^n\,\varepsilon(n) \quad (4.33) \]
      <p>Kararlılık (<span class="de-term" data-tr="BIBO kararlılık">Stabilität</span>) için \(\sum_{n=0}^{\infty} |b|^n < \infty \iff |b| < 1\) şartı aranır. \(b = 1\) olursa sistem akümülatöre dönüşür ve sınırlı sabit girişte sınırsız büyür.</p>
    </div>
  </div>
</div>

<!-- KART 5: IIR x RECHTECK FALTUNG + CASIO -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. Diskrete Faltung: 1.-Ordnung IIR mit Rechteckimpuls</div>
      <div style="font-size:13px;color:var(--text-muted)">V12 F.17–19 · Gln. (4.34)–(4.35) · Üç Aralıklı Kapalı Çıkış Hesabı</div>
    </div>
    <span class="slide-badge">V12 F.17–19</span>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Büyük Kafa Karışıklığı Uyarısı (V12 F.17): Ayrık b ile Sürekli b Aynı Şey Değil!</div>
    <p>Sürekli RC filtresinde \(h(t) \sim e^{-bt}\varepsilon(t)\) yazdığımızda \(b = \frac{1}{RC} > 0\)'dı ve üstte eksi işareti vardı. Ayrık IIR filtresinde ise \(h(n) = b^n\varepsilon(n)\) (bazı V12 slaytlarında \(a^n\varepsilon(n)\)) yazılır: sönümlenme için \(|b| < 1\) olmalıdır! Üstelik \(b\) negatif (\(-1 < b < 0\)) bile seçilebilir — bu da yüksek geçiren filtre üretir!</p>
  </div>

  <p>Şimdi \(h(n) = b^n\varepsilon(n)\) (\(|b| < 1\)) olan 1. derece IIR filtresine, \(M\) örnek uzunluğunda bir dikdörtgen darbesi \(s(n) = \varepsilon(n) - \varepsilon(n - M) = \sum_{k=0}^{M-1}\delta(n - k)\) verelim.</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Konvolüsyon toplamını yazalım">
      \[ g(n) = \sum_{k=-\infty}^{\infty} s(k)\,h(n - k) = \sum_{k=0}^{M-1} 1 \cdot b^{n - k}\,\varepsilon(n - k) \]
      <p>Toplam değişkeni \(k\) sadece \(0 \le k \le M-1\) aralığında yürür. Önemli koşul: \(\varepsilon(n - k) = 1 \iff k \le n\). Bu koşul üç farklı \(n\) bölgesi doğurur!</p>
    </div>
    <div class="step-item" data-step-title="Bölge 1 (n &lt; 0): Giriş henüz başlamadı">
      <p>\(k \ge 0\) iken \(n - k < 0 \implies \varepsilon(n-k) = 0\). Her terim sıfırdır:</p>
      \[ g(n) = 0,\qquad n < 0 \]
    </div>
    <div class="step-item" data-step-title="Bölge 2 (0 ≤ n ≤ M - 1): Yükselme / Şarj Bölgesi — Gln. (4.34)">
      <p>Hem \(0 \le k \le M-1\) hem de \(k \le n\) olması gerektiğinden üst sınır \(n\)'dir. Değişken değişimi \(m = n - k\) ile:</p>
      \[ g(n) = \sum_{k=0}^{n} b^{n - k} = \sum_{m=0}^{n} b^{m} = \frac{1 - b^{n+1}}{1 - b} \quad (4.34) \]
      <p>Sonlu geometrik seri \(\sum_{m=0}^{n} q^m = \frac{1 - q^{n+1}}{1 - q}\) doğrudan uygulandı!</p>
    </div>
    <div class="step-item" data-step-title="Bölge 3 (n ≥ M): Sönümlenme Bölgesi — Gln. (4.35)">
      <p>Artık \(n \ge M > k\) olduğu için dikdörtgenin <strong>tamamı</strong> (\(k = 0 \dots M-1\)) üst üste biner. \(m = M - 1 - k\) değişimiyle \(b^{n-M+1}\)'i dışarı alalım:</p>
      \[ g(n) = \sum_{k=0}^{M-1} b^{n - k} = b^{n - M + 1} \sum_{m=0}^{M-1} b^{m} = b^{n - M + 1}\,\frac{1 - b^M}{1 - b} = \frac{b^{n - M + 1} - b^{n + 1}}{1 - b} \quad (4.35) \]
    </div>
    <div class="step-item" data-step-title="Sınır Kontrolü ve Fiziksel Yorum">
      <ul>
        <li>Tepe noktası \(n = M - 1\)'de elde edilir: \(g(M-1) = \frac{1 - b^M}{1 - b}\).</li>
        <li>\(n = M\) noktasında (4.35) tam \(b \cdot \frac{1 - b^M}{1 - b}\) verir: yani her adımda \(b\) çarpanıyla üstel sönüm!</li>
        <li>\(M \to \infty\) için basamak cevabı kalıcı değeri \(g(\infty) = \frac{1}{1 - b} = H_a(0)\)'a oturur.</li>
      </ul>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 760 225" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1. derece IIR dikdörtgen darbe cevabı">
      <line x1="45" y1="185" x2="730" y2="185" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="115" y1="22" x2="115" y2="195" stroke="var(--border)" stroke-dasharray="3,3"/>
      <rect x="115" y="25" width="175" height="160" fill="var(--rwth-blue)" fill-opacity="0.06"/>
      <text x="202" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--rwth-blue)">0 &#8804; n &#8804; M-1 (4.34)</text>
      <text x="515" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-amber)">n &#8805; M (4.35)</text>

      <text x="72" y="147" font-size="10" fill="var(--accent-green)">s(n)=1</text>
      <line x1="115" y1="143" x2="290" y2="143" stroke="var(--accent-green)" stroke-width="1.3" stroke-dasharray="4,3"/>

      <circle cx="73" cy="185" r="3" fill="var(--text-muted)"/>
      <line x1="115" y1="185" x2="115" y2="143" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="115" cy="143" r="4.2" fill="var(--rwth-blue)"/>
      <line x1="157" y1="185" x2="157" y2="111.5" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="157" cy="111.5" r="4.2" fill="var(--rwth-blue)"/>
      <line x1="199" y1="185" x2="199" y2="88" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="199" cy="88" r="4.2" fill="var(--rwth-blue)"/>
      <line x1="241" y1="185" x2="241" y2="70.2" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="241" cy="70.2" r="4.2" fill="var(--rwth-blue)"/>
      <line x1="283" y1="185" x2="283" y2="56.9" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="283" cy="56.9" r="4.2" fill="var(--rwth-blue)"/>
      <text x="283" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">Tepe (1-b&#x1D39;)/(1-b)</text>

      <line x1="325" y1="185" x2="325" y2="88.9" stroke="var(--accent-amber)" stroke-width="2.4"/><circle cx="325" cy="88.9" r="4.2" fill="var(--accent-amber)"/>
      <line x1="367" y1="185" x2="367" y2="112.9" stroke="var(--accent-amber)" stroke-width="2.4"/><circle cx="367" cy="112.9" r="4.2" fill="var(--accent-amber)"/>
      <line x1="409" y1="185" x2="409" y2="130.9" stroke="var(--accent-amber)" stroke-width="2.4"/><circle cx="409" cy="130.9" r="4.2" fill="var(--accent-amber)"/>
      <line x1="451" y1="185" x2="451" y2="144.5" stroke="var(--accent-amber)" stroke-width="2.4"/><circle cx="451" cy="144.5" r="4.2" fill="var(--accent-amber)"/>
      <line x1="493" y1="185" x2="493" y2="154.6" stroke="var(--accent-amber)" stroke-width="2.4"/><circle cx="493" cy="154.6" r="4.2" fill="var(--accent-amber)"/>
      <line x1="535" y1="185" x2="535" y2="162.2" stroke="var(--accent-amber)" stroke-width="2.4"/><circle cx="535" cy="162.2" r="4.2" fill="var(--accent-amber)"/>
      <line x1="577" y1="185" x2="577" y2="167.9" stroke="var(--accent-amber)" stroke-width="2.4"/><circle cx="577" cy="167.9" r="4.2" fill="var(--accent-amber)"/>

      <text x="115" y="203" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="283" y="203" text-anchor="middle" font-size="10" fill="var(--text-muted)">M-1</text>
      <text x="325" y="203" text-anchor="middle" font-size="10" fill="var(--text-muted)">M</text>
      <text x="720" y="203" text-anchor="middle" font-size="10" fill="var(--text-muted)">n</text>
    </svg>
    <div class="diagram-caption">Şekil 4: V12 F.18–19 — \(b = 0.75, M = 5\) için 1. derece IIR dikdörtgen darbe cevabı \(g(n)\). \(n=M-1\)'de tepeye ulaştıktan sonra her adımda \(b\) çarpanıyla sönümlenir.</div>
  </div>

  <div class="casio-tip">
    <div class="casio-title">🧮 Casio fx-991ES Plus 2nd Ed. İpucu: Tekrarlamalı IIR &amp; Sonlu Seri Kontrolü</div>
    <p><strong>Yöntem 1 (Özyineleme):</strong> <code>0</code> <span class="key">=</span> diyerek <code>Ans</code> değerini sıfırlayın. Girişin \(1\) olduğu adımlar için <code>1 + 0.5 × Ans</code> yazıp \(M\) kez <span class="key">=</span> tuşuna basın — her basışta (4.34) değerini sırayla okursunuz! Dikdörtgen bittiğinde <code>0.5 × Ans</code> yazıp <span class="key">=</span> ile (4.35) sönümlenmesini takip edin.</p>
    <p><strong>Yöntem 2 (\(\sum\) tuşu):</strong> <span class="key">SHIFT</span> <span class="key">log</span> (\(\sum\)) ile kapalı formülü test edin: örneğin \(n=3\) için \(\sum_{X=0}^{3} 0.5^{3-X}\) sonucunun \(\frac{1-0.5^4}{1-0.5} = 1.875\) ile aynı olduğunu saniyeler içinde doğrulayın.</p>
    <button class="btn-mini" type="button" onclick="openCasioScenario(9)">🧮 Casio'da Canlı Gör</button>
  </div>

  <details class="sol-box">
    <summary>📝 Çözümlü Alıştırma: b = 0.5, M = 4 için g(3) ve g(6) Hesabı</summary>
    <div class="sol-body">
      <p><strong>1. Özyineleme \(g(n) = s(n) + 0.5\,g(n-1)\) ile:</strong></p>
      <ul>
        <li>\(g(0) = 1 + 0 = 1\)</li>
        <li>\(g(1) = 1 + 0.5(1) = 1.5\)</li>
        <li>\(g(2) = 1 + 0.5(1.5) = 1.75\)</li>
        <li>\(g(3) = 1 + 0.5(1.75) = 1.875 = \frac{15}{8}\)</li>
        <li>\(n = 4, 5, 6\) için giriş \(s(n) = 0\): \(g(4) = 0.9375\), \(g(5) = 0.46875\), \(g(6) = 0.234375 = \frac{15}{64}\).</li>
      </ul>
      <p><strong>2. Kapalı formüller (4.34)–(4.35) ile doğrulama:</strong></p>
      <ul>
        <li>\(n = 3 \le M - 1\): \(g(3) = \frac{1 - 0.5^{3+1}}{1 - 0.5} = \frac{1 - 1/16}{1/2} = \frac{15}{8} = 1.875\) (Birebir aynı!).</li>
        <li>\(n = 6 \ge M\): \(g(6) = \frac{0.5^{6 - 4 + 1} - 0.5^{6+1}}{1 - 0.5} = \frac{0.5^3 - 0.5^7}{0.5} = \frac{1/8 - 1/128}{1/2} = \frac{15/128}{1/2} = \frac{15}{64} = 0.234375\).</li>
      </ul>
    </div>
  </details>

  <button class="done-toggle" data-done="sec-et3-v11-lsi-firiir" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;

window.SECTIONS['sec-et3-v12-dtft-dft-fft'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📌 V12 F.20–43</span>
    <span class="hero-tag">📐 Gln. (4.36)–(4.49)</span>
    <span class="hero-tag">🎛️ DTFT TP ↔ HP (f - 1/2)</span>
    <span class="hero-tag">🔢 DFT &amp; S_d(k)</span>
    <span class="hero-tag">🦋 Radix-2 FFT</span>
    <span class="hero-tag">🧪 Lab 11: IIR · DTFT · DFT/FFT</span>
  </div>
  <h1>V12 — DTFT, 4'lü Dualite, DFT &amp; Cooley–Tukey FFT</h1>
  <p>Ayrık dizilerin sürekli periyodik spektrumu (<span class="de-term" data-tr="Ayrık zamanlı Fourier dönüşümü">DTFT</span>), 1. derece IIR filtresinin genlik/faz eğrileri ile alçak-yüksek geçiren dönüşümü, zaman-frekans dualitesi tablosu, sonlu <span class="de-term" data-tr="Ayrık Fourier dönüşümü">DFT</span> diklik özelliği, <em>Zero-Padding</em> yanılgısı ve karmaşıklığı \(M^2\)'den \(M\operatorname{lb}M\)'ye düşüren FFT kelebek yapısı.</p>
</div>

<!-- KISA ÖZET KÖPRÜ: V12 F.2–16 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🔗 Kısa Köprü: Ayrık IIR'den Frekans Domenine Geçiş</div>
      <div style="font-size:13px;color:var(--text-muted)">V12 F.2–16 Tekrar Özeti</div>
    </div>
    <span class="slide-badge">V12 F.2–16</span>
  </div>
  <p>V11 sonunda ve V12 başında örnekleme teoremi (\(f_a > 2f_{\max}\)), ayrık konvolüsyon \(g(n)=s(n)*h(n)\) ve 1. derece nedensel IIR darbe cevabı \(h(n) = b^n\varepsilon(n)\) (\(|b|<1\)) üzerinde çalıştık. Şimdi şu temel soruyu yanıtlıyoruz: <strong>Bu ayrık sistem hangi frekansları geçirip hangilerini bastırır?</strong></p>
</div>

<!-- KART 1: DTFT -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. DTFT — Zeitdiskrete Fourier-Transformation</div>
      <div style="font-size:13px;color:var(--text-muted)">V12 F.20–21 · Gln. (4.36)–(4.39) · Ayrık Zaman, Sürekli &amp; Periyodik Spektrum</div>
    </div>
    <span class="slide-badge">V12 F.20–21</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi: Zaman Ayrıklaşınca Frekans Periyodikleşir!</div>
    <p>Zaman ekseninde sadece \(nT\) noktalarına baktığımızda, \(f\) ile \(f + \frac{1}{T}\) frekanslarındaki kompleks eksponansiyeller aynı örnek değerlerini üretir: \(e^{j2\pi(f+1/T)nT} = e^{j2\pi f n T}\cdot 1\). Bu yüzden ayrık zamanlı sinyallerin spektrumu zorunlu olarak \(f_a = 1/T\) periyotlu (veya \(T=1\) iken \(1\) periyotlu) <strong>sürekli bir fonksiyon</strong> olur.</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <strong>(4.36)–(4.37) Genel DTFT (\(T\) Adımlı)</strong>
      \[ S_a(f) = \sum_{n=-\infty}^{\infty} s(nT)\,e^{-j2\pi f n T} \]
      \[ s(nT) = T \int_{-1/(2T)}^{1/(2T)} S_a(f)\,e^{j2\pi f n T}\,df \]
      <p>Spektrum \(1/T\) periyodiktir; ters integral tek bir Nyquist periyodu üzerinden alınır.</p>
    </div>
    <div class="formula-card">
      <strong>(4.38)–(4.39) Normalleştirilmiş DTFT (\(T = 1\))</strong>
      \[ S_a(f) = \sum_{n=-\infty}^{\infty} s(n)\,e^{-j2\pi f n} \]
      \[ s(n) = \int_{-1/2}^{1/2} S_a(f)\,e^{j2\pi f n}\,df \]
      <p>Burada \(S_a(f + 1) = S_a(f)\)'dir. \(f \in [-1/2,\, 1/2]\) dışındaki bölge sadece kopyadır.</p>
    </div>
  </div>
</div>

<!-- KART 2: 1.-ORDNUNG IIR DTFT, TP/HP, RC COMPARISON, CONV -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. 1.-Ordnung IIR Frekans Cevabı, TP ↔ HP &amp; RC Karşılaştırması</div>
      <div style="font-size:13px;color:var(--text-muted)">V12 F.22–29 · Gln. (4.40)–(4.42) · Genlik, Faz Ekstremumları &amp; Örtüşme</div>
    </div>
    <span class="slide-badge">V12 F.22–29</span>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: H_a(f) Kapalı İfadesi — Gln. (4.40)">
      <p>\(h(n) = b^n\varepsilon(n)\) (\(|b| < 1\)) dizisini (4.38) içine koyarsak sonsuz geometrik seri çıkar (\(|b e^{-j2\pi f}| = |b| < 1\) olduğu için yakınsar):</p>
      \[ H_a(f) = \sum_{n=0}^{\infty} b^n e^{-j2\pi f n} = \sum_{n=0}^{\infty} \left(b e^{-j2\pi f}\right)^n = \frac{1}{1 - b\,e^{-j2\pi f}} \quad (4.40) \]
    </div>
    <div class="step-item" data-step-title="Adım 2: Reel ve Sanal Kısım (Eşlenikle Çarpma)">
      <p>Pay ve paydayı \(1 - b e^{+j2\pi f}\) ile çarpalım. Payda: \((1 - b e^{-j2\pi f})(1 - b e^{j2\pi f}) = 1 - 2b\cos(2\pi f) + b^2\).</p>
      \[ \operatorname{Re}\{H_a(f)\} = \frac{1 - b\cos(2\pi f)}{1 - 2b\cos(2\pi f) + b^2},\qquad \operatorname{Im}\{H_a(f)\} = \frac{-b\sin(2\pi f)}{1 - 2b\cos(2\pi f) + b^2} \]
      <p><strong>Çok Kritik Gözlem:</strong> \(|b| < 1\) ve \(|\cos(2\pi f)| \le 1\) olduğu için pay \(1 - b\cos(2\pi f) > 0\) HER zaman pozitiftir! Yani \(H_a(f)\) vektörü daima I. veya IV. çeyrektedir — faz formülünde asla \(\pm\pi\) çeyrek düzeltmesi gerekmez!</p>
    </div>
    <div class="step-item" data-step-title="Adım 3: Genlik |H_a(f)| ve Tepe/Çukur Değerleri — Gln. (4.41)">
      \[ |H_a(f)| = \frac{1}{\sqrt{1 - 2b\cos(2\pi f) + b^2}} \quad (4.41) \]
      <p>Maksimum ve minimum genlikler daima \(\cos(2\pi f) = \pm 1\) noktalarında (\(f = 0\) veya \(f = \pm 1/2\)) oluşur:</p>
      \[ |H_a|_{\max} = \frac{1}{1 - |b|},\qquad |H_a|_{\min} = \frac{1}{1 + |b|} \]
    </div>
    <div class="step-item" data-step-title="Adım 4: Faz φ_a(f) ve Maksimum Faz Sapması (cos 2πf_e = b)">
      \[ \varphi_a(f) = \arctan\!\left(\frac{-b\sin(2\pi f)}{1 - b\cos(2\pi f)}\right) \]
      <p>\(|\varphi_a(f)|\) nerede tepe yapar? Parantez içindeki \(u(f) = \frac{-b\sin(2\pi f)}{1 - b\cos(2\pi f)}\) oranının türevini sıfıra eşitleyelim (payı sıfırlamak yeterli):</p>
      \[ 2\pi \cos(2\pi f)\,[1 - b\cos(2\pi f)] - \sin(2\pi f)\,[2\pi b\sin(2\pi f)] = 0 \implies \cos(2\pi f_e) - b(\cos^2 + \sin^2) = 0 \implies \cos(2\pi f_e) = b \]
      <p>Bu noktada \(\sin(2\pi f_e) = \pm\sqrt{1 - b^2}\) yazıldığında ekstremum faz değeri çıkar (V12 F.24–25):</p>
      \[ \varphi_{a,\text{ext}} = \mp \arctan\!\left(\frac{|b|}{\sqrt{1 - b^2}}\right) \]
    </div>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <strong>Alçak Geçiren ↔ Yüksek Geçiren Kaydırması (V12 F.26–27)</strong>
      <p>\(0 < b < 1\) bir <span class="de-term" data-tr="Alçak geçiren (TP)">Tiefpass</span> verir. Şimdi parametrenin işaretini tersleyelim: \(b \to -b\). Bu, darbe cevabını \(e^{j2\pi (1/2) n} = (-1)^n\) ile çarpmak demektir:</p>
      \[ h_{\text{HP}}(n) = (-1)^n\,b^n\varepsilon(n) = e^{j2\pi\frac{1}{2}n}\,h_{\text{TP}}(n) \;\circ\!\!-\!\!\bullet\; H_{a,\text{HP}}(f) = H_{a,\text{TP}}\!\left(f - \frac{1}{2}\right) \]
      <p>Tek bir eksi işaretiyle (\(g(n) = s(n) - |b|g(n-1)\)) alçak geçiren eğrisi frekans ekseninde yarım periyot (\(1/2\)) kayar ve yüksek geçiren (<span class="de-term" data-tr="Yüksek geçiren (HP)">Hochpass</span>) elde edilir!</p>
    </div>
    <div class="formula-card">
      <strong>Analog RC Karşılaştırması &amp; Örtüşme (V12 F.28)</strong>
      <p>Sürekli RC darbe cevabının (\(e^{-t/(RC)}\)) örnekleriyle eşleştirirsek:</p>
      \[ b^n = e^{-nT/(RC)} \implies b = e^{-T/(RC)} \iff RC = -\frac{T}{\ln b} \]
      <p><strong>Neden \(H_a(f)\) ile \(H_{\text{RC}}(f)\) aynı değil?</strong> Çünkü RC impuls cevabı bant sınırlı değildir! Örneklenince spektrum \(1/T\) aralıklarla örtüşür (<span class="de-term" data-tr="Katlanma / örtüşme">Aliasing</span>); bu yüzden dijital IIR genliği \(f = 1/2\)'de sıfıra yaklaşmak yerine \(\frac{1}{1+b}\)'de düz bir tabana oturur.</p>
    </div>
  </div>

  <div class="formula-box">
    <p><strong>(4.42) DTFT Faltungssatz &amp; İdeal Dijital Alçak Geçiren (V12 F.29):</strong></p>
    \[ g(n) = s(n) * h(n) \;\circ\!\!-\!\!\bullet\; G_a(f) = S_a(f)\cdot H_a(f) \]
    \[ h_{\text{id}}(n) = \frac{1}{3}\operatorname{si}\!\left(\frac{\pi n}{3}\right) = \frac{\sin(\pi n/3)}{\pi n} \;\circ\!\!-\!\!\bullet\; H_a(f) = \operatorname{rect}(3f) * \sum_{k=-\infty}^{\infty}\delta(f - k) \quad (f_g = \tfrac{1}{6}) \]
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 760 230" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1. derece IIR genlik ve faz eğrileri TP vs HP">
      <!-- Left: |H_a(f)| -->
      <rect x="10" y="10" width="365" height="205" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="192" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Genlik |H&#x2090;(f)| (b = +0.7 TP vs b = -0.7 HP)</text>
      <line x1="45" y1="180" x2="355" y2="180" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="200" y1="45" x2="200" y2="188" stroke="var(--border)" stroke-dasharray="3,3"/>
      <path d="M 75,158 Q 130,152 162,115 T 200,55 T 238,115 Q 270,152 325,158" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6"/>
      <path d="M 75,55 Q 112,115 135,142 T 200,158 T 265,142 Q 288,115 325,55" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" stroke-dasharray="6,3"/>
      <text x="200" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="75" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">-0.5</text>
      <text x="325" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">+0.5</text>
      <text x="242" y="64" font-size="10" font-weight="700" fill="var(--rwth-blue)">1/(1-|b|) TP</text>
      <text x="245" y="152" font-size="10" font-weight="700" fill="var(--accent-amber)">1/(1+|b|)</text>

      <!-- Right: Phase phi_a(f) for TP (b=+0.7, max at +/- f_e where cos(2pi f_e)=0.7 => x=541,609, y=86,150) -->
      <rect x="385" y="10" width="365" height="205" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="567" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Faz &#966;&#x2090;(f) (TP: 0 &lt; b &lt; 1, 1-periyodik)</text>
      <line x1="415" y1="118" x2="735" y2="118" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="575" y1="45" x2="575" y2="195" stroke="var(--border)" stroke-dasharray="3,3"/>
      <path d="M 440,118 C 475,104 515,86 541,86 C 556,86 567,104 575,118 C 583,132 594,150 609,150 C 635,150 675,132 710,118" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6"/>
      <circle cx="541" cy="86" r="3.6" fill="var(--accent-red)"/>
      <circle cx="609" cy="150" r="3.6" fill="var(--accent-red)"/>
      <text x="541" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">+arctan(|b|/&#8730;(1-b&#178;))</text>
      <text x="615" y="166" font-size="9.5" font-weight="700" fill="var(--accent-red)">cos(2&#960;f&#8337;)=b</text>
      <text x="575" y="200" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="440" y="200" text-anchor="middle" font-size="10" fill="var(--text-muted)">-0.5</text>
      <text x="710" y="200" text-anchor="middle" font-size="10" fill="var(--text-muted)">+0.5</text>
    </svg>
    <div class="diagram-caption">Şekil 5: V12 F.23–27 — 1. derece IIR Bode eğrileri. Mavi: Alçak geçiren (\(b=+0.7\)), kesikli turuncu: \(1/2\) kaydırılmış Yüksek geçiren (\(b=-0.7\)). Faz eğrisi \(0\) ve \(\pm 0.5\)'te sıfırdan geçer.</div>
  </div>
</div>

<!-- KART 3: 4 FOURIER TRANSFORMS DUALITY -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Altın Dualite Kuralı: Dört Fourier Dönüşümü</div>
      <div style="font-size:13px;color:var(--text-muted)">V12 F.30–32 · Ayrıklaşma ↔ Periyodiklik Simetrisi</div>
    </div>
    <span class="slide-badge">V12 F.30–32</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi: Bir Tarafta Örnekleme = Öbür Tarafta Kopyalama!</div>
    <p>Fourier dünyasının değiştirilemez tek bir altın kuralı vardır: <strong>Bir eksende ayrıklaşma (örnekleme), karşı eksende periyodiklik doğurur; bir eksende periyodiklik, karşı eksende ayrıklaşma doğurur.</strong> Bilgisayarda her iki taraf da sonlu sayıda bellek hücresi tutmak zorunda olduğu için, hem zaman hem frekans aynı anda ayrık ve periyodik olmak zorundadır — işte bu <strong>DFT</strong>'dir!</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 760 225" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dört Fourier dönüşümü dualite matrisi">
      <rect x="175" y="10" width="275" height="32" rx="6" fill="var(--rwth-blue)" fill-opacity="0.12" stroke="var(--rwth-blue)"/>
      <text x="312" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--rwth-blue)">Frekans: Sürekli &amp; Aperiyodik</text>
      <rect x="465" y="10" width="280" height="32" rx="6" fill="var(--accent-cyan)" fill-opacity="0.12" stroke="var(--accent-cyan)"/>
      <text x="605" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-cyan)">Frekans: Ayrık (T&#8320;&#8315;&#185; veya 1/M)</text>

      <rect x="15" y="54" width="145" height="72" rx="6" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="87" y="85" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Zaman: Sürekli</text>
      <text x="87" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">(Integral)</text>

      <rect x="15" y="138" width="145" height="74" rx="6" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="87" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Zaman: Ayrık</text>
      <text x="87" y="189" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">(Toplam &#8658; Spek. Periyodik!)</text>

      <rect x="175" y="54" width="275" height="72" rx="8" fill="var(--card)" stroke="var(--border)"/>
      <text x="312" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">1. Sürekli FT: s(t) &#8596; S(f)</text>
      <text x="312" y="99" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Zaman: Sürekli, Aperiyodik</text>
      <text x="312" y="114" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Frekans: Sürekli, Aperiyodik</text>

      <rect x="465" y="54" width="280" height="72" rx="8" fill="var(--card)" stroke="var(--border)"/>
      <text x="605" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">2. Fourier-Reihe: s&#8346;(t) &#8596; c&#8342;</text>
      <text x="605" y="99" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Zaman: Sürekli, T&#8320;-Periyodik</text>
      <text x="605" y="114" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Frekans: Ayrık (k/T&#8320;), Aperiyodik</text>

      <rect x="175" y="138" width="275" height="74" rx="8" fill="var(--card)" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="312" y="162" text-anchor="middle" font-size="13" font-weight="700" fill="var(--rwth-blue)">3. DTFT: s(nT) &#8596; S&#x2090;(f)</text>
      <text x="312" y="183" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Zaman: Ayrık, Aperiyodik</text>
      <text x="312" y="198" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Frekans: Sürekli, 1/T-Periyodik</text>

      <rect x="465" y="138" width="280" height="74" rx="8" fill="var(--accent-green)" fill-opacity="0.08" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="605" y="162" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-green)">4. DFT / FFT: s&#x1D48;(n) &#8596; S&#x1D48;(k)</text>
      <text x="605" y="183" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Zaman: Ayrık, M-Periyodik (N nokta)</text>
      <text x="605" y="198" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Frekans: Ayrık (k/M), M-Periyodik</text>
    </svg>
    <div class="diagram-caption">Şekil 6: V12 F.32 — Dört Fourier dönüşümünün eksen özellikleri. DFT her iki domende de hem ayrık hem \(M\)-periyodik olduğundan bilgisayarda doğrudan hesaplanabilir.</div>
  </div>
</div>

<!-- KART 4: DFT / IDFT, ORTHOGONALITY & PERIODIC RECT -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. DFT / IDFT, Diklik Kanıtı &amp; Periyodik Dikdörtgen (Zero-Padding)</div>
      <div style="font-size:13px;color:var(--text-muted)">V12 F.33–39 · Gln. (4.44)–(4.45) · Neden Sıfır Eklemek Çözünürlüğü Artırmaz?</div>
    </div>
    <span class="slide-badge">V12 F.33–39</span>
  </div>

  <div class="formula-box">
    <p><strong>RWTH IENT Standart DFT / IDFT Çifti (4.44)–(4.45) (\(n, k \in \{0, 1, \dots, M-1\}\)):</strong></p>
    \[ S_d(k) = \sum_{n=0}^{M-1} s_d(n)\,e^{-j2\pi \frac{kn}{M}} \quad (4.44),\qquad\qquad s_d(n) = \frac{1}{M}\sum_{k=0}^{M-1} S_d(k)\,e^{+j2\pi \frac{kn}{M}} \quad (4.45) \]
    <p><small>Not: Diğer ders kitaplarında \(\frac{1}{M}\) çarpanı analiz toplamının (4.44) başına konabilir veya simetrik \(\frac{1}{\sqrt{M}}\) her iki yana dağıtılabilir. RWTH ET3 dersinde \(\frac{1}{M}\) daima IDFT (sentez) tarafındadır; bu yüzden \(S_d(0) = \sum s_d(n)\) olur.</small></p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Diklik (Orthogonalität) İspatı: IDFT(DFT(s_d)) = s_d">
      <p>(4.44)'ü (4.45) içine yazıp toplam sırasını değiştirirsek karşımıza karmaşık exponansiyellerin diklik toplamı çıkar:</p>
      \[ \sum_{k=0}^{M-1} e^{j2\pi \frac{k(m - n)}{M}} = \begin{cases} \sum_{k=0}^{M-1} 1 = M, & m \equiv n \;(\operatorname{mod}\, M) \\ \dfrac{1 - e^{j2\pi(m - n)}}{1 - e^{j2\pi(m - n)/M}} = \dfrac{1 - 1}{\neq 0} = 0, & m \neq n \;(\operatorname{mod}\, M) \end{cases} \]
      <p>Sonuçta \(M\) ile öndeki \(\frac{1}{M}\) sadeleşir ve sadece \(m = n\) terimi \(s_d(n)\) olarak sağ kalır!</p>
    </div>
    <div class="step-item" data-step-title="Periyodik Ayrık Dikdörtgen (2N₁ + 1 Nokta) Spektrumu — Adım 1">
      <p>V12 F.36–37'deki merkezlenmiş dikdörtgen darbe dizisi \(n = -N_1, \dots, +N_1\) (\(\bmod\,M\)) için \(1\), diğer indekslerde \(0\)'dır. \(M\)-periyodiklik nedeniyle \(n < 0\) indeksleri bloğun sağına (\(M - N_1 \dots M - 1\)) sarılır. (4.44) ile tüm sıfır olmayan noktaları toplayalım:</p>
      \[ S_d(k) = \sum_{n=-N_1}^{N_1} e^{-j2\pi \frac{kn}{M}} = e^{+j2\pi \frac{k N_1}{M}} \sum_{m=0}^{2N_1} e^{-j2\pi \frac{km}{M}} \]
    </div>
    <div class="step-item" data-step-title="Periyodik Dikdörtgen — Adım 2: İki Durum ve Yarım Açı Çarpanı">
      <ul>
        <li><strong>Tekil noktalar \(k = r M\) (\(r \in \mathbb{Z}\)):</strong> Her terim \(e^0 = 1\) olduğundan \(S_d(r M) = 2N_1 + 1\).</li>
        <li><strong>Genel noktalar \(k \neq r M\):</strong> Geometrik seri \(\sum_{m=0}^{2N_1} q^m = \frac{1 - q^{2N_1+1}}{1 - q}\) formülünü uygulayalım:</li>
      </ul>
      \[ S_d(k) = e^{j2\pi \frac{k N_1}{M}} \cdot \frac{1 - e^{-j2\pi \frac{k(2N_1+1)}{M}}}{1 - e^{-j2\pi \frac{k}{M}}} = e^{j2\pi \frac{k N_1}{M}} \cdot \frac{e^{-j\pi \frac{k(2N_1+1)}{M}}}{e^{-j\pi \frac{k}{M}}} \cdot \frac{\sin\!\left(\frac{2\pi k(N_1 + 1/2)}{M}\right)}{\sin\!\left(\frac{\pi k}{M}\right)} \]
    </div>
    <div class="step-item" data-step-title="Periyodik Dikdörtgen — Adım 3: Faz Tamamen Sadeleşir!">
      <p>Öndeki faz çarpanına bakın: \(2N_1 - (2N_1 + 1) - (-1) = 0 \implies e^{j0} = 1\)! Yani bu simetrik dizinin spektrumu <strong>saf reeldir</strong>:</p>
      \[ S_d(k) = \begin{cases} 2N_1 + 1, & k = r M \\ \dfrac{\sin\!\left(\frac{2\pi k(N_1 + 1/2)}{M}\right)}{\sin\!\left(\frac{\pi k}{M}\right)}, & \text{diğer } k \end{cases} \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 760 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Periyodik ayrık dikdörtgen ve Zero-Padding M=10, 20, 40">
      <rect x="10" y="10" width="238" height="195" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="129" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">M = 10 (5 dolu, 5 sıfır)</text>
      <line x1="25" y1="145" x2="233" y2="145" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="35" y1="145" x2="35" y2="60" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="35" cy="60" r="3.5" fill="var(--rwth-blue)"/>
      <line x1="55" y1="145" x2="55" y2="90" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="55" cy="90" r="3.5" fill="var(--rwth-blue)"/>
      <circle cx="75" cy="145" r="3" fill="var(--text-muted)"/>
      <line x1="95" y1="145" x2="95" y2="166" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="95" cy="166" r="3.5" fill="var(--rwth-blue)"/>
      <circle cx="115" cy="145" r="3" fill="var(--text-muted)"/>
      <line x1="135" y1="145" x2="135" y2="128" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="135" cy="128" r="3.5" fill="var(--rwth-blue)"/>
      <circle cx="155" cy="145" r="3" fill="var(--text-muted)"/>
      <line x1="175" y1="145" x2="175" y2="166" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="175" cy="166" r="3.5" fill="var(--rwth-blue)"/>
      <circle cx="195" cy="145" r="3" fill="var(--text-muted)"/>
      <line x1="215" y1="145" x2="215" y2="90" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="215" cy="90" r="3.5" fill="var(--rwth-blue)"/>
      <text x="129" y="192" text-anchor="middle" font-size="10" fill="var(--text-muted)">k = 0 ... 9 (Kaba örnekleme)</text>

      <rect x="261" y="10" width="238" height="195" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="380" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-cyan)">M = 20 (15 sıfır ekli)</text>
      <line x1="276" y1="145" x2="484" y2="145" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M 286,60 C 304,60 318,145 326,145 C 334,145 338,167 346,167 C 354,167 358,145 366,145 C 374,145 378,128 386,128 C 394,128 398,145 406,145 C 414,145 418,167 426,167 C 434,167 440,145 446,145 C 454,145 468,60 482,60" fill="none" stroke="var(--border)" stroke-dasharray="3,2"/>
      <line x1="286" y1="145" x2="286" y2="60" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="286" cy="60" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="296" y1="145" x2="296" y2="68" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="296" cy="68" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="306" y1="145" x2="306" y2="90" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="306" cy="90" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="316" y1="145" x2="316" y2="120" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="316" cy="120" r="2.8" fill="var(--accent-cyan)"/>
      <circle cx="326" cy="145" r="2.5" fill="var(--text-muted)"/>
      <line x1="336" y1="145" x2="336" y2="164" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="336" cy="164" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="346" y1="145" x2="346" y2="166" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="346" cy="166" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="356" y1="145" x2="356" y2="158" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="356" cy="158" r="2.8" fill="var(--accent-cyan)"/>
      <circle cx="366" cy="145" r="2.5" fill="var(--text-muted)"/>
      <line x1="376" y1="145" x2="376" y2="131" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="376" cy="131" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="386" y1="145" x2="386" y2="128" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="386" cy="128" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="396" y1="145" x2="396" y2="131" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="396" cy="131" r="2.8" fill="var(--accent-cyan)"/>
      <circle cx="406" cy="145" r="2.5" fill="var(--text-muted)"/>
      <line x1="416" y1="145" x2="416" y2="158" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="416" cy="158" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="426" y1="145" x2="426" y2="166" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="426" cy="166" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="436" y1="145" x2="436" y2="164" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="436" cy="164" r="2.8" fill="var(--accent-cyan)"/>
      <circle cx="446" cy="145" r="2.5" fill="var(--text-muted)"/>
      <line x1="456" y1="145" x2="456" y2="120" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="456" cy="120" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="466" y1="145" x2="466" y2="90" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="466" cy="90" r="2.8" fill="var(--accent-cyan)"/>
      <line x1="476" y1="145" x2="476" y2="68" stroke="var(--accent-cyan)" stroke-width="2"/><circle cx="476" cy="68" r="2.8" fill="var(--accent-cyan)"/>
      <text x="380" y="192" text-anchor="middle" font-size="10" fill="var(--text-muted)">Aynı zarf 2x sık örneklenir</text>

      <rect x="512" y="10" width="238" height="195" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="631" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-green)">M = 40 (Sürekli DTFT Zarfı)</text>
      <line x1="527" y1="145" x2="735" y2="145" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M 537,60 C 555,60 569,145 577,145 C 585,145 589,167 597,167 C 605,167 609,145 617,145 C 625,145 629,128 637,128 C 645,128 649,145 657,145 C 665,145 669,167 677,167 C 685,167 691,145 697,145 C 705,145 719,60 733,60" fill="none" stroke="var(--accent-green)" stroke-width="2.4"/>
      <text x="631" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">Ana lob genişliği DEĞİŞMEZ!</text>
      <text x="631" y="192" text-anchor="middle" font-size="10" fill="var(--text-muted)">Sadece görsel interpolasyon sağlar</text>
    </svg>
    <div class="diagram-caption">Şekil 7: V12 F.38–39 — Sabit \(2N_1+1 = 5\) dikdörtgen darbesi için Zero-Padding (\(M=10, 20, 40\)). Zaman bölgesine sıfır eklemek zarfın (<span class="de-term" data-tr="Zarf eğrisi">Einhüllende</span> = DTFT \(S_a(f)\)) ana lobunu daraltmaz, yalnızca spektrumu daha sık noktada okumanızı sağlar!</div>
  </div>

  <div class="casio-tip">
    <div class="casio-title">🧮 Casio fx-991ES Plus 2nd Ed.: IIR |Hₐ(f)| &amp; DFT W_Mⁿᵏ Kontrolü</div>
    <p><span class="key">MODE</span> <span class="key">2</span> (<code>CMPLX</code>) moduna geçip radyan (<code>R</code>) seçin: IIR frekans cevabı \(1 \div (1 - 0.5\angle(-2\pi\cdot\frac{1}{6}))\) için <code>Abs</code> ve <code>arg</code> ile anında \(1.1547\angle -0.5236\text{ rad}\) okuyabilirsiniz. DFT/FFT için ise \(W_4 = -j\) veya \(W_8^3 = 1\angle(-3\pi/4)\) katsayılarını <span class="key">Pol(</span> veya <code>∠</code> operatörüyle (<span class="key">SHIFT</span> <span class="key">(-)</span>) tek satırda hesaplayabilirsiniz.</p>
    <button class="btn-mini" type="button" onclick="openCasioScenario(9)">🧮 Casio'da Canlı Gör</button>
  </div>
</div>

<!-- KART 5: FFT COOLEY-TUKEY RADIX-2 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. FFT — Schnelle Fourier-Transformation (Cooley &amp; Tukey, 1965)</div>
      <div style="font-size:13px;color:var(--text-muted)">V12 F.40–43 · Gln. (4.47)–(4.49) · Kelebek Yapısı &amp; Karmaşıklık İndirgeme</div>
    </div>
    <span class="slide-badge">V12 F.40–43</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi: Çift ve Tek İndisleri Böl, Çarpımı Yarıya İndir!</div>
    <p>Doğrudan DFT (4.44), \(M\) çıkışın her biri için \(M\) karmaşık çarpma yapar — toplam \(M^2\) çarpma! \(M = 4096\) için bu neredeyse \(17\) milyon çarpma demektir. Cooley ve Tukey, \(W_M = e^{-j2\pi/M}\) birim köklerinin simetrisi sayesinde diziyi <strong>çift</strong> ve <strong>tek</strong> indisli iki yarıya bölersek her iki yarının da ilk ve ikinci \(M/2\) frekansta <em>birebir aynı</em> sonucu verdiğini, tek farkın bir \(\pm\) işareti olduğunu fark etti!</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Twiddle-Faktor (Döndürme Faktörü) W_M Tanımı">
      \[ W_M := e^{-j\frac{2\pi}{M}},\qquad W_M^M = 1,\qquad W_M^{M/2} = -1,\qquad W_M^{2rk} = W_{M/2}^{rk},\qquad W_M^{k + M/2} = -W_M^k \]
    </div>
    <div class="step-item" data-step-title="Adım 2: Çift (n = 2r) ve Tek (n = 2r + 1) Bölünmesi — Gln. (4.47)">
      <p>\(M = 2^L\) olmak üzere (4.44) toplamını çift ve tek indislere ayıralım (\(r = 0, \dots, \frac{M}{2}-1\)):</p>
      \[ S_d(k) = \sum_{r=0}^{\frac{M}{2}-1} s_d(2r)\,W_M^{2rk} + W_M^k \sum_{r=0}^{\frac{M}{2}-1} s_d(2r+1)\,W_M^{2rk} = S_{d,1}(k) + W_M^k\,S_{d,2}(k) \quad (4.47) \]
      <p>Burada \(S_{d,1}(k)\) ve \(S_{d,2}(k)\), her biri yalnızca \(\frac{M}{2}\) noktalı iki ayrı DFT'dir!</p>
    </div>
    <div class="step-item" data-step-title="Adım 3: Kelebek (Butterfly) ile Yarı Periyot Paylaşımı">
      <p>\(\frac{M}{2}\) noktalı DFT'ler \(\frac{M}{2}\)-periyodik olduğu için \(S_{d,1}(k + M/2) = S_{d,1}(k)\) ve \(S_{d,2}(k + M/2) = S_{d,2}(k)\)'dir. Ayrıca \(W_M^{k+M/2} = -W_M^k\) olduğundan ilk yarı (\(k = 0 \dots \frac{M}{2}-1\)) için iki çıkış <strong>tek bir \(W_M^k \cdot S_{d,2}(k)\) çarpmasından</strong> çıkar:</p>
      \[ S_d(k) = S_{d,1}(k) + W_M^k\,S_{d,2}(k),\qquad S_d\!\left(k + \tfrac{M}{2}\right) = S_{d,1}(k) - W_M^k\,S_{d,2}(k) \]
    </div>
    <div class="step-item" data-step-title="Adım 4: Karmaşıklık İspatı — Gln. (4.48)–(4.49)">
      <p>Bir bölme işleminde iki \(\frac{M}{2}\)-DFT ve \(M\) adet ek çarpma oluşur (V12 F.42): \(2\left(\frac{M}{2}\right)^2 + M\). Bölme işlemini \(L = \operatorname{lb} M\) (ikili logaritma \(\log_2 M\)) kez tekrarlayıp \(2^L = M\) yerine koyduğumuzda:</p>
      \[ K_{\text{FFT}} = 2^L \left(\frac{M}{2^L}\right)^2 + L \cdot M = \frac{M^2}{2^L} + M\operatorname{lb} M = M + M\operatorname{lb} M = M\,(1 + \operatorname{lb} M) \approx M\operatorname{lb} M \quad (4.49) \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 760 240" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Radix-2 FFT Butterfly birimi ve 8-noktalı akış grafiği">
      <rect x="10" y="15" width="270" height="210" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="145" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="var(--rwth-blue)">Temel Kelebek (Butterfly)</text>
      <text x="26" y="88" font-size="11.5" font-weight="700" fill="var(--text)">S&#x2081;(k)</text>
      <text x="26" y="176" font-size="11.5" font-weight="700" fill="var(--text)">S&#x2082;(k)</text>
      <line x1="68" y1="84" x2="205" y2="84" stroke="var(--rwth-blue)" stroke-width="2"/>
      <line x1="68" y1="172" x2="205" y2="172" stroke="var(--accent-amber)" stroke-width="2"/>
      <line x1="115" y1="84" x2="175" y2="172" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <line x1="115" y1="172" x2="175" y2="84" stroke="var(--accent-amber)" stroke-width="1.8"/>
      <rect x="74" y="159" width="38" height="24" rx="4" fill="var(--card)" stroke="var(--accent-amber)"/>
      <text x="93" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-amber)">W&#8344;&#x1D4F;</text>
      <circle cx="190" cy="172" r="9" fill="var(--card)" stroke="var(--accent-red)"/>
      <text x="190" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">-1</text>
      <text x="212" y="88" font-size="11" font-weight="700" fill="var(--rwth-blue)">S(k)</text>
      <text x="212" y="176" font-size="11" font-weight="700" fill="var(--accent-amber)">S(k+M/2)</text>

      <rect x="295" y="15" width="455" height="210" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="522" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">8-Noktalı Radix-2 DIT FFT (L = lb 8 = 3 Aşama)</text>
      <g font-size="10" fill="var(--text)" font-weight="600">
        <text x="312" y="59">s(0)</text>
        <text x="312" y="81">s(4)</text>
        <text x="312" y="103">s(2)</text>
        <text x="312" y="125">s(6)</text>
        <text x="312" y="147">s(1)</text>
        <text x="312" y="169">s(5)</text>
        <text x="312" y="191">s(3)</text>
        <text x="312" y="213">s(7)</text>
      </g>
      <line x1="348" y1="55" x2="685" y2="55" stroke="var(--border)" stroke-width="1.3"/>
      <line x1="348" y1="77" x2="685" y2="77" stroke="var(--border)" stroke-width="1.3"/>
      <line x1="348" y1="99" x2="685" y2="99" stroke="var(--border)" stroke-width="1.3"/>
      <line x1="348" y1="121" x2="685" y2="121" stroke="var(--border)" stroke-width="1.3"/>
      <line x1="348" y1="143" x2="685" y2="143" stroke="var(--border)" stroke-width="1.3"/>
      <line x1="348" y1="165" x2="685" y2="165" stroke="var(--border)" stroke-width="1.3"/>
      <line x1="348" y1="187" x2="685" y2="187" stroke="var(--border)" stroke-width="1.3"/>
      <line x1="348" y1="209" x2="685" y2="209" stroke="var(--border)" stroke-width="1.3"/>
      <g stroke="var(--rwth-blue)" stroke-width="1.4" opacity="0.85">
        <line x1="370" y1="55" x2="425" y2="77"/><line x1="370" y1="77" x2="425" y2="55"/>
        <line x1="370" y1="99" x2="425" y2="121"/><line x1="370" y1="121" x2="425" y2="99"/>
        <line x1="370" y1="143" x2="425" y2="165"/><line x1="370" y1="165" x2="425" y2="143"/>
        <line x1="370" y1="187" x2="425" y2="209"/><line x1="370" y1="209" x2="425" y2="187"/>
      </g>
      <g stroke="var(--accent-cyan)" stroke-width="1.4" opacity="0.85">
        <line x1="475" y1="55" x2="535" y2="99"/><line x1="475" y1="99" x2="535" y2="55"/>
        <line x1="475" y1="77" x2="535" y2="121"/><line x1="475" y1="121" x2="535" y2="77"/>
        <line x1="475" y1="143" x2="535" y2="187"/><line x1="475" y1="187" x2="535" y2="143"/>
        <line x1="475" y1="165" x2="535" y2="209"/><line x1="475" y1="209" x2="535" y2="165"/>
      </g>
      <g stroke="var(--accent-amber)" stroke-width="1.5" opacity="0.85">
        <line x1="585" y1="55" x2="655" y2="143"/><line x1="585" y1="143" x2="655" y2="55"/>
        <line x1="585" y1="77" x2="655" y2="165"/><line x1="585" y1="165" x2="655" y2="77"/>
        <line x1="585" y1="99" x2="655" y2="187"/><line x1="585" y1="187" x2="655" y2="99"/>
        <line x1="585" y1="121" x2="655" y2="209"/><line x1="585" y1="209" x2="655" y2="121"/>
      </g>
      <g font-size="10" fill="var(--text)" font-weight="600">
        <text x="692" y="59">S(0)</text><text x="692" y="81">S(1)</text>
        <text x="692" y="103">S(2)</text><text x="692" y="125">S(3)</text>
        <text x="692" y="147">S(4)</text><text x="692" y="169">S(5)</text>
        <text x="692" y="191">S(6)</text><text x="692" y="213">S(7)</text>
      </g>
    </svg>
    <div class="diagram-caption">Şekil 8: Cooley–Tukey Radix-2 FFT. Girişler bit-ters (<span class="de-term" data-tr="Bit ters sıralı">bit-reversed</span>) sırada girer, çıkışlar sırayla \(S(0)\dots S(7)\) olarak alınır.</div>
  </div>

  <h3>Hızlanma Tablosu (V12 F.43)</h3>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>\(M = 2^L\)</th>
          <th>\(L = \operatorname{lb} M\)</th>
          <th>DFT (\(M^2\))</th>
          <th>FFT (\(M \operatorname{lb} M\))</th>
          <th>Hızlanma \(M^2 / (M\operatorname{lb} M)\)</th>
          <th>Tam (4.49): \(M(1 + \operatorname{lb} M)\)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>\(32\)</td><td>\(5\)</td><td>\(1\,024\)</td><td>\(160\)</td><td>\(\mathbf{6.4\times}\)</td><td>\(192\)</td></tr>
        <tr><td>\(256\)</td><td>\(8\)</td><td>\(65\,536\)</td><td>\(2\,048\)</td><td>\(\mathbf{32\times}\)</td><td>\(2\,304\)</td></tr>
        <tr><td>\(1024\)</td><td>\(10\)</td><td>\(1\,048\,576\)</td><td>\(10\,240\)</td><td>\(\mathbf{102.4\times}\)</td><td>\(11\,264\)</td></tr>
        <tr><td>\(4096\)</td><td>\(12\)</td><td>\(16\,777\,216\)</td><td>\(49\,152\)</td><td>\(\mathbf{341.3\times}\)</td><td>\(53\,248\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- KART 6: INTERACTIVE LAB 11 + HAND CALCULATION -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">6. Interaktives Labor: IIR, DTFT &amp; DFT / Zero-Padding</div>
      <div style="font-size:13px;color:var(--text-muted)">Lab 11 · Parametreleri Canlı Değiştirerek Spektrumu Keşfet</div>
    </div>
    <span class="slide-badge">Canlı Simülatör</span>
  </div>
  <p>Aşağıdaki canlı laboratuvarda IIR geri besleme katsayısı \(b\)'yi pozitiften negatife çekerek <strong>TP ↔ HP dönüşümünü</strong> gözlemleyin, dikdörtgen darbe uzunluğu \(M\) ile Zero-Padding boyutunu değiştirerek ana lob ve zarf ilişkisini test edin:</p>
  <div id="lab-iir-dft-fft" class="lab-mount"></div>

  <details class="sol-box">
    <summary>📝 El Hesabı Sınav Sorusu: M = 4 Noktalı DFT ve IDFT Kontrolü</summary>
    <div class="sol-body">
      <p><strong>Soru:</strong> \(s_d = [1,\, 1,\, 1,\, 0]\) dizisinin \(M=4\) noktalı DFT'sini el ile bulunuz ve \(S_d(1)\) ile ters dönüşümü kontrol ediniz.</p>
      <p><strong>Çözüm:</strong> \(M = 4\) için \(W_4 = e^{-j\pi/2} = -j\). İndeksler \(n = 0,1,2,3\):</p>
      <ul>
        <li>\(S_d(0) = 1 + 1 + 1 + 0 = 3\) (DC bileşeni = dizi toplamı!).</li>
        <li>\(S_d(1) = 1\cdot 1 + 1\cdot(-j)^1 + 1\cdot(-j)^2 + 0 = 1 - j - 1 = -j\).</li>
        <li>\(S_d(2) = 1 + 1\cdot(-1)^1 + 1\cdot(-1)^2 + 0 = 1 - 1 + 1 = 1\).</li>
        <li>\(S_d(3) = S_d^*(1) = +j\) (çünkü \(s_d(n)\) reeldir → Hermitian simetri!).</li>
      </ul>
      <p><strong>IDFT Kontrolü (\(n=1\) için):</strong> \(s_d(1) = \frac{1}{4}[3\cdot 1 + (-j)(+j) + 1(-1) + (+j)(-j)] = \frac{1}{4}[3 + 1 - 1 + 1] = \frac{4}{4} = 1\). Doğru!</p>
    </div>
  </details>

  <button class="done-toggle" data-done="sec-et3-v12-dtft-dft-fft" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
