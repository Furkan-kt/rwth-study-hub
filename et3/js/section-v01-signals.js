window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET3 V01A: WAS IST EIN SIGNAL / SYSTEM, 5 ELEMENTARSIGNALE, EULER,
   DEHNUNG / VERSCHIEBUNG / SPIEGELUNG (V01 Folie 13 - 22)
   ============================================================================ */
window.SECTIONS['sec-et3-v01-signals'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📡 V01 • Folie 13–22</span>
    <span class="hero-tag">🧱 5 Elementarsignale &amp; Euler</span>
    <span class="hero-tag">🧪 Lab 1: Sinyal Dönüşümü</span>
  </div>
  <h1>V01A — Sinyaller, Sistemler, Euler &amp; Zaman Dönüşümleri</h1>
  <p>Sıfırdan sağlam temel: Sinyal ve sistem kavramı, 5 temel sinyal yapı taşı, Euler ile gerçel/sanal bileşen ayrımı ve sınavlarda en çok puan götüren zaman tersleme/kaydırma tuzağı (\(s_2(1-t)\)).</p>
</div>

<!-- 1. WAS IST EIN SIGNAL + EULER (F.13) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Sinyal Nedir? &amp; Euler Ayrışımı</div>
    </div>
    <span class="slide-badge">V01 • Folie 13</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p><span class="de-term" data-tr="Zaman veya uzaya bağlı olarak değişen ve matematiksel bir fonksiyonla modellenebilen fiziksel süreç (ör. gerilim, akım, ses basıncı).">Signal</span> (Sinyal), doğadaki bir bilginin — örneğin bir devredeki gerilimin veya mikrofondaki ses basıncının — zamana (\(t\)) bağlı bir fonksiyon olarak matematiksel özetidir. Fizikte gerçek dünyada ölçtüğümüz sinyaller <span class="de-term" data-tr="Gerçel değerli; sanal kısmı olmayan, gerçek eksende değer alan.">reellwertig</span> (gerçel değerli) olsa da, ET3 dersinde hesapları inanılmaz kolaylaştırdığı için <span class="de-term" data-tr="Karmaşık değerli; gerçel ve sanal bileşene sahip.">komplexwertig</span> (karmaşık değerli) üstel fonksiyonu yapı taşı olarak kullanırız!</p>
  </div>

  <p>Periyodik bir karmaşık sinyal \(u_1(t)\), <span class="de-term" data-tr="Açısal frekans (rad/s); ω = 2πf.">Kreisfrequenz</span> (açısal frekans) \(\omega = 2\pi f\) olmak üzere <span class="de-term" data-tr="Euler formülleri: karmaşık üstel fonksiyon ile kosinüs/sinüs arasındaki temel köprü.">Eulersche Formeln</span> (Euler formülleri) ile şöyle açılır:</p>

  <div class="formula-card">
    \[ u_1(t) = B \cdot e^{j\omega t} = B \cdot \bigl[\cos(\omega t) + j\sin(\omega t)\bigr], \qquad \omega = 2\pi f \]
  </div>

  <p>Bu karmaşık fonksiyon aslında iki gerçek (ölçülebilir) periyodik sinyali tek bir çatı altında paketler. <span class="de-term" data-tr="Karmaşık eşlenik: j işaretini -j yaparak elde edilen eşlenik fonksiyon u₁*(t).">Komplex konjugierte Funktion</span> (karmaşık eşlenik) \(u_1^*(t) = B e^{-j2\pi f t}\) yardımıyla gerçel ve sanal kısımları tek tek ayırabiliriz:</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Karmaşık Eşleniği Yaz">
      <p>\(u_1(t) = B e^{j2\pi f t} = B\cos(2\pi f t) + j B\sin(2\pi f t)\) ifadesinde tüm \(j\) harflerini \(-j\) ile değiştir:</p>
      \[ u_1^*(t) = B e^{-j2\pi f t} = B\cos(2\pi f t) - j B\sin(2\pi f t) \]
    </div>
    <div class="step-item" data-step-title="Adım 2: Topla → Gerçel Kısım (Kosinüs) Ortaya Çıksın">
      <p>İki denklemi taraf tarafa toplayınca \(+j\sin\) ve \(-j\sin\) birbirini sıfırlar:</p>
      \[ u_1(t) + u_1^*(t) = 2B\cos(2\pi f t) \implies u_{1,\text{r}}(t) = B\cos(2\pi f t) = \frac{u_1(t) + u_1^*(t)}{2} = \operatorname{Re}\{u_1(t)\} \]
    </div>
    <div class="step-item" data-step-title="Adım 3: Çıkar → Sanal Kısım (Sinüs) Ortaya Çıksın">
      <p>İkinciyi birinciden çıkarınca kosinüsler birbirini götürür; geriye \(2j B\sin(2\pi f t)\) kalır:</p>
      \[ u_1(t) - u_1^*(t) = 2j B\sin(2\pi f t) \implies u_{1,\text{i}}(t) = B\sin(2\pi f t) = \frac{u_1(t) - u_1^*(t)}{2j} = \operatorname{Im}\{u_1(t)\} \]
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Dikkat: Sinüs Formülündeki \(2j\) Tuzağı!</div>
    <p>Öğrencilerin en sık yaptığı hata \(\sin(2\pi f t) = \frac{e^{j2\pi f t} - e^{-j2\pi f t}}{2}\) yazıp paydadaki \(j\)'yi unutmaktır! Hatırla: \(\operatorname{Im}\{u_1(t)\}\) <strong>gerçel</strong> bir sayıdır; paydaki \(2j\)'yi yok etmek için paydada mutlaka \(2j\) olmalıdır.</p>
  </div>
</div>

<!-- 2. WAS IST EIN SYSTEM (F.14-15) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Sistem Nedir? &amp; Blok Diyagram Soyutlaması</div>
    </div>
    <span class="slide-badge">V01 • Folie 14–15</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Bir <span class="de-term" data-tr="Birden fazla sinyali birbirine bağlayan sürecin veya düzeneğin matematiksel soyutlaması.">System</span> (sistem), girişine verdiğin bir sinyali işleyip çıkışından başka bir sinyal üreten bir kara kutudur. Bir direnç-kondansatör devresi de sistemdir, cep telefonunun kamerası da sistemdir! Devre elemanlarından bağımsız genel teori kurabilmek için gerilim \(u_1(t), u_2(t)\) yerine boyutsuz (<span class="de-term" data-tr="Fiziksel birimi olmayan (ör. sadece sayısal genlik ve zaman).">dimensionslos</span>) \(s(t)\) ve \(g(t)\) kullanırız.</p>
  </div>

  <ul>
    <li>Fiziksel gösterim: <span class="de-term" data-tr="Giriş sinyali (ör. giriş gerilimi u₁(t)).">Eingangssignal</span> \(u_1(t)\) \(\longrightarrow\) <span class="de-term" data-tr="Çıkış sinyali (ör. çıkış gerilimi u₂(t)).">Ausgangssignal</span> \(u_2(t) = F\{u_1(t)\}\).</li>
    <li>Soyut / Boyutsuz IENT gösterimi: Giriş \(s(t)\) \(\longrightarrow\) Sistem \(\operatorname{Tr}\{\cdot\}\) \(\longrightarrow\) Çıkış \(g(t)\).</li>
    <li>Büyük sistemler daha basit <span class="de-term" data-tr="Bir büyük sistemi oluşturan daha küçük alt bloklar.">Teilsysteme</span> (alt sistemler) zincirine bölünebilir (F.15 <span class="de-term" data-tr="Açık kaynaklı dijital sinema kamerası örneği.">Apertus Open Source Camera</span>: Optik sahne \(\to\) Objektiv \(\to\) Sensor \(\to\) Bildverarbeitung).</li>
  </ul>

  <div class="diagram-box">
    <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Sistem blok diyagramı ve Apertus kamera zinciri">
      <defs>
        <marker id="arrV01" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="arrV01c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-cyan)" />
        </marker>
      </defs>

      <!-- Top Row: Physical & Dimensionless Blocks -->
      <text x="24" y="24" fill="var(--text-muted)" font-size="12" font-weight="700">Fiziksel &amp; Soyut Sistem Gösterimi (F.14):</text>
      <!-- Physical -->
      <text x="35" y="54" fill="var(--text)" font-size="14" font-weight="700" font-style="italic">u₁(t)</text>
      <line x1="72" y1="50" x2="128" y2="50" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#arrV01)" />
      <rect x="132" y="30" width="110" height="40" rx="8" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="187" y="55" text-anchor="middle" fill="var(--rwth-blue)" font-size="14" font-weight="800">System F{·}</text>
      <line x1="244" y1="50" x2="298" y2="50" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#arrV01)" />
      <text x="306" y="54" fill="var(--text)" font-size="14" font-weight="700" font-style="italic">u₂(t) = F{u₁(t)}</text>

      <!-- Dimensionless -->
      <text x="430" y="54" fill="var(--accent-cyan)" font-size="14" font-weight="800" font-style="italic">s(t)</text>
      <line x1="462" y1="50" x2="506" y2="50" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#arrV01c)" />
      <rect x="510" y="30" width="114" height="40" rx="8" fill="var(--surface-alt)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="567" y="55" text-anchor="middle" fill="var(--accent-cyan)" font-size="14" font-weight="800">System Tr{·}</text>
      <line x1="626" y1="50" x2="670" y2="50" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#arrV01c)" />
      <text x="678" y="54" fill="var(--accent-cyan)" font-size="14" font-weight="800" font-style="italic">g(t)</text>

      <!-- Divider -->
      <line x1="24" y1="95" x2="716" y2="95" stroke="var(--border)" stroke-dasharray="5,5" />

      <!-- Bottom Row: Apertus Camera Teilsysteme (F.15) -->
      <text x="24" y="120" fill="var(--text-muted)" font-size="12" font-weight="700">Gerçek Dünya Örneği — Apertus Kamera Alt Sistemleri (F.15):</text>
      <rect x="24" y="136" width="692" height="86" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="6,4" />
      <text x="370" y="154" text-anchor="middle" fill="var(--text-muted)" font-size="11.5" font-weight="700">Büyük Sistem (Kamera): s(t) ──▶ Teilsysteme ──▶ g(t)</text>

      <text x="42" y="191" fill="var(--text)" font-size="14" font-weight="800" font-style="italic">s(t)</text>
      <line x1="68" y1="186" x2="112" y2="186" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrV01)" />
      <rect x="116" y="166" width="136" height="40" rx="8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="184" y="185" text-anchor="middle" fill="var(--rwth-blue)" font-size="13" font-weight="800">Objektiv</text>
      <text x="184" y="200" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">(Mercek / Optik)</text>

      <line x1="254" y1="186" x2="296" y2="186" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrV01)" />
      <rect x="300" y="166" width="136" height="40" rx="8" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="368" y="185" text-anchor="middle" fill="var(--accent-cyan)" font-size="13" font-weight="800">Sensor</text>
      <text x="368" y="200" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">(Işık → Elektrik)</text>

      <line x1="438" y1="186" x2="480" y2="186" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrV01)" />
      <rect x="484" y="166" width="150" height="40" rx="8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="559" y="185" text-anchor="middle" fill="var(--rwth-blue)" font-size="13" font-weight="800">Bildverarbeitung</text>
      <text x="559" y="200" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">(Görüntü İşleme)</text>

      <line x1="636" y1="186" x2="674" y2="186" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrV01)" />
      <text x="682" y="191" fill="var(--text)" font-size="14" font-weight="800" font-style="italic">g(t)</text>
    </svg>
    <div class="diagram-caption">Üstte: Fiziksel (u₁→u₂) ve boyutsuz (s→g) sistem gösterimi. Altta: Karmaşık bir sistemin Teilsysteme (alt sistemler) hâlinde parçalanması (F.15).</div>
  </div>
</div>

<!-- 3. 5 ELEMENTARSIGNALE (F.16-18) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Beş Temel Sinyal — 5 Elementarsignale</div>
    </div>
    <span class="slide-badge">V01 • Folie 16–18 • (1.1)–(1.5)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Karmaşık sinyalleri tanımlamanın yolu onları 5 temel "Lego parçasına" (<span class="de-term" data-tr="Temel sinyaller: diğer tüm karmaşık sinyalleri inşa ettiğimiz yapı taşları.">Elementarsignale</span>) ayırmaktır. <span class="de-term" data-tr="Zamanla istatistiksel/periyodik özellikleri değişmeyen sürekli uyarım.">Stationär</span> (kararlı) sinyalleri sinüsle, <span class="de-term" data-tr="Anahtarlama gibi anlık başlayan veya sonlu süren geçiş sinyalleri.">instationär</span> (geçici) sinyalleri ise basamak ve darbelerle ifade ederiz.</p>
  </div>

  <div class="grid-2">
    <!-- 1. Sinus (1.1) -->
    <div class="formula-card">
      <h4>① Sinüs Sinyali — Sinussignal \((T=1)\) <span class="badge">(1.1)</span></h4>
      \[ s(t) = \sin(2\pi t) \]
      <p>Periyodu \(T = 1\), genliği \(1\), tek fonksiyon (\(\sin(-x) = -\sin(x)\)).</p>
      <div class="diagram-box" style="padding:8px">
        <svg viewBox="0 0 280 120" width="280" height="120" aria-label="sin(2πt) grafiği">
          <line x1="15" y1="60" x2="265" y2="60" stroke="var(--text-muted)" stroke-width="1.2" />
          <line x1="140" y1="12" x2="140" y2="112" stroke="var(--text-muted)" stroke-width="1.2" />
          <line x1="40" y1="56" x2="40" y2="64" stroke="var(--text-muted)" stroke-width="1.2" />
          <line x1="90" y1="56" x2="90" y2="64" stroke="var(--text-muted)" stroke-width="1.2" />
          <line x1="190" y1="56" x2="190" y2="64" stroke="var(--text-muted)" stroke-width="1.2" />
          <line x1="240" y1="56" x2="240" y2="64" stroke="var(--text-muted)" stroke-width="1.2" />
          <text x="40" y="75" text-anchor="middle" font-size="10" fill="var(--text-muted)">-1</text>
          <text x="90" y="75" text-anchor="middle" font-size="10" fill="var(--text-muted)">-0.5</text>
          <text x="190" y="75" text-anchor="middle" font-size="10" fill="var(--text-muted)">0.5</text>
          <text x="240" y="75" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
          <text x="148" y="24" font-size="10" fill="var(--text-muted)">1</text>
          <text x="260" y="55" font-size="11" fill="var(--text-muted)">t</text>
          <path d="M 40 60 C 56 8, 74 8, 90 60 C 106 112, 124 112, 140 60 C 156 8, 174 8, 190 60 C 206 112, 224 112, 240 60" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
        </svg>
      </div>
    </div>

    <!-- 2. Sprungfunktion (1.3) -->
    <div class="formula-card">
      <h4>② Birim Basamak — <span class="de-term" data-tr="t < 0 için 0, t ≥ 0 için 1 olan temel anahtarlama fonksiyonu.">Sprungfunktion</span> <span class="badge">(1.3)</span></h4>
      \[ \varepsilon(t) = \begin{cases} 0, & t < 0 \\ 1, & t \ge 0 \end{cases} \]
      <p><strong>RWTH Kuralı:</strong> \(u(t)\) değil, mutlaka <strong>\(\varepsilon(t)\)</strong> yazılır! (\(u(t)\) gerilimdir).</p>
      <div class="diagram-box" style="padding:8px">
        <svg viewBox="0 0 280 120" width="280" height="120" aria-label="Birim basamak ε(t) grafiği">
          <line x1="15" y1="88" x2="265" y2="88" stroke="var(--text-muted)" stroke-width="1.2" />
          <line x1="140" y1="12" x2="140" y2="108" stroke="var(--text-muted)" stroke-width="1.2" />
          <text x="131" y="102" font-size="10" fill="var(--text-muted)">0</text>
          <text x="131" y="34" font-size="10" fill="var(--text-muted)">1</text>
          <text x="260" y="83" font-size="11" fill="var(--text-muted)">t</text>
          <polyline points="24,88 140,88 140,30 254,30" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
          <circle cx="140" cy="30" r="3.5" fill="var(--accent-cyan)" />
          <circle cx="140" cy="88" r="3.5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2" />
        </svg>
      </div>
    </div>

    <!-- 3. Rechteckimpuls (1.4) -->
    <div class="formula-card">
      <h4>③ Dikdörtgen Darbe — <span class="de-term" data-tr="Merkezi 0'da, genişliği 1 ve yüksekliği 1 olan darbe.">Rechteckimpuls</span> <span class="badge">(1.4)</span></h4>
      \[ \operatorname{rect}(t) = \begin{cases} 1, & |t| \le 1/2 \\ 0, & |t| > 1/2 \end{cases} \]
      <p>Genişlik \(1\) (\([-0{,}5;\, +0{,}5]\)), yükseklik \(1\), toplam alan \(= 1\).</p>
      <div class="diagram-box" style="padding:8px">
        <svg viewBox="0 0 280 120" width="280" height="120" aria-label="Rechteckimpuls rect(t) grafiği">
          <line x1="15" y1="88" x2="265" y2="88" stroke="var(--text-muted)" stroke-width="1.2" />
          <line x1="140" y1="12" x2="140" y2="108" stroke="var(--text-muted)" stroke-width="1.2" />
          <text x="95" y="102" text-anchor="middle" font-size="10" fill="var(--text-muted)">-½</text>
          <text x="185" y="102" text-anchor="middle" font-size="10" fill="var(--text-muted)">+½</text>
          <text x="131" y="34" font-size="10" fill="var(--text-muted)">1</text>
          <text x="260" y="83" font-size="11" fill="var(--text-muted)">t</text>
          <polyline points="24,88 95,88 95,30 185,30 185,88 254,88" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
        </svg>
      </div>
    </div>

    <!-- 4. Gauß-Impuls (1.2) -->
    <div class="formula-card">
      <h4>④ Gauss Darbesi — <span class="de-term" data-tr="Çan eğrisi biçiminde simetrik darbe; alanı 1'dir.">Gauß-Impuls</span> <span class="badge">(1.2)</span></h4>
      \[ s(t) = e^{-\pi t^2} \]
      <p>Tepe değeri \(s(0)=1\); çift simetrik, sonsuz türevlenebilir ve alanı \(\int_{-\infty}^{\infty} e^{-\pi t^2}\,dt = 1\).</p>
      <div class="diagram-box" style="padding:8px">
        <svg viewBox="0 0 280 120" width="280" height="120" aria-label="Gauß-Impuls exp(-πt²) grafiği">
          <line x1="15" y1="88" x2="265" y2="88" stroke="var(--text-muted)" stroke-width="1.2" />
          <line x1="140" y1="12" x2="140" y2="108" stroke="var(--text-muted)" stroke-width="1.2" />
          <text x="65" y="102" text-anchor="middle" font-size="10" fill="var(--text-muted)">-1</text>
          <text x="215" y="102" text-anchor="middle" font-size="10" fill="var(--text-muted)">+1</text>
          <text x="131" y="32" font-size="10" fill="var(--text-muted)">1</text>
          <text x="260" y="83" font-size="11" fill="var(--text-muted)">t</text>
          <path d="M 24 88 C 65 88, 88 85, 102 68 C 118 48, 127 28, 140 28 C 153 28, 162 48, 178 68 C 192 85, 215 88, 256 88" fill="none" stroke="var(--accent-green)" stroke-width="2.8" />
        </svg>
      </div>
    </div>
  </div>

  <!-- 5. Dreieck-Impuls (1.5) Full width with left/right slopes -->
  <div class="formula-card">
    <h4>⑤ Üçgen Darbe — <span class="de-term" data-tr="Tabanı [-1, 1], tepesi 1 olan ve alanı 1 olan üçgen darbe Λ(t).">Dreieck-Impuls</span> \(\Lambda(t)\) <span class="badge">(1.5)</span></h4>
    \[ \Lambda(t) = \begin{cases} 1 - |t|, & |t| \le 1 \\ 0, & |t| > 1 \end{cases} \quad \Longleftrightarrow \quad \Lambda(t) = \begin{cases} 1 + t, & -1 \le t \le 0 \quad (\text{sol eğim: }+1) \\ 1 - t, & 0 < t \le 1 \quad (\text{sağ eğim: }-1) \\ 0, & |t| > 1 \end{cases} \]
    <p>Taban genişliği \(2\) (\([-1,\, +1]\)), tepe yüksekliği \(1\), alan \(=\frac{1}{2}\cdot 2 \cdot 1 = 1\). İntegrallerde mutlaka sol (\(1+t\)) ve sağ (\(1-t\)) parçayı ayrı yaz!</p>
    <div class="diagram-box" style="padding:10px">
      <svg viewBox="0 0 380 135" width="380" height="135" aria-label="Dreieck-Impuls Λ(t) grafiği">
        <line x1="20" y1="98" x2="360" y2="98" stroke="var(--text-muted)" stroke-width="1.3" />
        <line x1="190" y1="12" x2="190" y2="118" stroke="var(--text-muted)" stroke-width="1.3" />
        <text x="100" y="114" text-anchor="middle" font-size="11" fill="var(--text-muted)">-1</text>
        <text x="190" y="114" text-anchor="middle" font-size="11" fill="var(--text-muted)">0</text>
        <text x="280" y="114" text-anchor="middle" font-size="11" fill="var(--text-muted)">+1</text>
        <text x="180" y="34" font-size="11" fill="var(--text-muted)">1</text>
        <text x="352" y="92" font-size="11" fill="var(--text-muted)">t</text>
        <polyline points="35,98 100,98 190,30 280,98 345,98" fill="none" stroke="var(--accent-amber)" stroke-width="3" />
        <text x="128" y="54" font-size="11.5" font-weight="700" fill="var(--accent-amber)">1 + t</text>
        <text x="225" y="54" font-size="11.5" font-weight="700" fill="var(--accent-amber)">1 - t</text>
      </svg>
    </div>
  </div>
</div>

<!-- 4. DEHNUNG, VERSCHIEBUNG & SPIEGELUNG (F.19-21) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Ölçekleme, Kaydırma ve Zaman Aynalaması</div>
    </div>
    <span class="slide-badge">V01 • Folie 19–21 • (1.6), (1.8)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Zaman eksenindeki <span class="de-term" data-tr="Sinyalin zaman ekseninde sıkıştırılması veya genişletilmesi (t → t/T veya at).">Dehnung</span> (ölçekleme), <span class="de-term" data-tr="Sinyalin zamandaki ötelenmesi s(t - t₀).">Verschiebung</span> (kaydırma) ve <span class="de-term" data-tr="Negatif ölçekleme s(-t): dikey eksene göre simetri.">Zeitspiegelung</span> (zaman aynalaması) birleşince kafa karıştırabilir. Tek altın kural: <strong>Parantez içini \(\tau\) yap ve \(\tau\)'nun kritik noktalarını \(t\) için çöz!</strong></p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Ölçeklenmiş Sinüs <span class="badge">(1.6)</span></h4>
      \[ s(t) = \sin\left(\frac{2\pi t}{T}\right) = \sin(\omega t), \quad \omega = \frac{2\pi}{T} = 2\pi F \]
      <p>Burada \(T\) periyot süresi, \(F = 1/T\) frekanstır. \(T\) büyüdükçe dalga zaman ekseninde gerilir (yayılır).</p>
    </div>
    <div class="formula-card">
      <h4>Genel Dikdörtgen Darbe <span class="badge">(1.8)</span></h4>
      \[ s(t) = a\operatorname{rect}\left(\frac{t - t_0}{T}\right) = \begin{cases} a, & \left|\frac{t - t_0}{T}\right| \le \frac{1}{2} \\ 0, & \left|\frac{t - t_0}{T}\right| > \frac{1}{2} \end{cases} \]
      <p>Merkez \(t = t_0\), toplam genişlik \(T\) (etkin aralık \([t_0 - T/2,\; t_0 + T/2]\)), yükseklik \(a\), alan \(a\cdot T\).</p>
    </div>
  </div>

  <h3>Zaman Kaydırma &amp; Zaman Aynalaması (F.20)</h3>
  <ul>
    <li><strong>\(s(t - t_0)\):</strong> Eğer \(t_0 > 0\) ise sinyal <strong>SAĞA</strong> (gecikme / <span class="de-term" data-tr="Sinyalin zamandaki gecikmesi (t₀ > 0).">Verzögerung</span>) kayar. Eğer \(t_0 < 0\) ise (örneğin \(s(t + 2) = s(t - (-2))\)) sinyal <strong>SOLA</strong> kayar!</li>
    <li><strong>\(s_1(-t)\):</strong> Negatif ölçekleme = <span class="de-term" data-tr="t=0 dikey eksenine göre sinyalin ayna görüntüsünü alma.">Zeitspiegelung</span> (zaman aynalaması). \(t > 0\)'daki parça \(t < 0\)'a geçer ve tersi.</li>
  </ul>

  <div class="diagram-box">
    <svg viewBox="0 0 700 185" width="700" height="185" aria-label="F.20 Kaydırma ve Zaman Aynalaması">
      <!-- Left: s(t) and s(t - t0) with t0 < 0 -->
      <text x="170" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Kaydırma: s(t − t₀) (t₀ &lt; 0 ⇒ Sola Kayar)</text>
      <line x1="25" y1="145" x2="315" y2="145" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="195" y1="30" x2="195" y2="160" stroke="var(--text-muted)" stroke-width="1.2" />
      <text x="195" y="172" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="115" y="172" text-anchor="middle" font-size="10.5" fill="var(--accent-cyan)">t₀ (&lt;0)</text>
      <line x1="115" y1="140" x2="115" y2="150" stroke="var(--accent-cyan)" stroke-width="1.5" />
      <!-- original dashed -->
      <path d="M 105 135 C 125 65, 145 125, 165 112 C 180 102, 188 52, 195 52 C 208 52, 225 110, 260 135" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="5,4" />
      <!-- shifted left solid -->
      <path d="M 25 135 C 45 65, 65 125, 85 112 C 100 102, 108 52, 115 52 C 128 52, 145 110, 180 135" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
      <text x="210" y="55" font-size="11" fill="var(--text-muted)" font-weight="700">s(t)</text>
      <text x="90" y="45" font-size="11" fill="var(--accent-cyan)" font-weight="800">s(t − t₀)</text>

      <!-- Divider -->
      <line x1="350" y1="16" x2="350" y2="175" stroke="var(--border)" />

      <!-- Right: s1(t) and s1(-t) -->
      <text x="525" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-amber)">Aynalama: s₁(−t) (t=0 Eksenine Simetri)</text>
      <line x1="380" y1="125" x2="670" y2="125" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="525" y1="30" x2="525" y2="165" stroke="var(--text-muted)" stroke-width="1.2" />
      <text x="525" y="175" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <!-- s1(t) dashed -->
      <path d="M 420 116 C 475 112, 505 95, 525 80 C 548 62, 558 42, 572 44 C 595 48, 615 148, 635 148 C 648 148, 658 128, 665 115" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="5,4" />
      <!-- s1(-t) solid -->
      <path d="M 630 116 C 575 112, 545 95, 525 80 C 502 62, 492 42, 478 44 C 455 48, 435 148, 415 148 C 402 148, 392 128, 385 115" fill="none" stroke="var(--accent-amber)" stroke-width="2.6" />
      <text x="582" y="45" font-size="11" fill="var(--text-muted)" font-weight="700">s₁(t)</text>
      <text x="442" y="45" font-size="11" fill="var(--accent-amber)" font-weight="800">s₁(−t)</text>
    </svg>
  </div>

  <!-- F.21 CLASSIC TRAP -->
  <div class="trap-box">
    <div class="trap-title">🚨 V01 Folie 21 — KLASİK SINAV TUZAĞI: \(s_2(-t+1) = s_2(1-t)\)</div>
    <p>Sınavda en sık yanlış yapılan soru tipi: \(s_2(t)\) yamuğu \([0,2]\) aralığında verilip \(s_2(1-t)\) sorulunca, çoğu öğrenci "önce aynala, sonra \(+1\) görünce sola kaydır" diyerek sinyali yanlışlıkla \([-2,0]\)'a atar! Aşağıdaki grafikle ve \(\tau = 1 - t\) yerine koyma yöntemiyle bu hatayı sıfıra indir.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 720 175" width="720" height="175" aria-label="F.21 s2(t), s2(t+1), s2(1-t) adım adım grafiği">
      <!-- Panel (a) s2(t) -->
      <text x="115" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text)">(a) Orijinal: s₂(t)</text>
      <line x1="20" y1="120" x2="210" y2="120" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="80" y1="32" x2="80" y2="138" stroke="var(--text-muted)" stroke-width="1.2" />
      <polyline points="25,120 80,120 80,55 125,55 170,120 205,120" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <line x1="125" y1="55" x2="125" y2="120" stroke="var(--border)" stroke-dasharray="3,3" />
      <text x="80" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="125" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="170" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">2</text>
      <text x="72" y="55" text-anchor="end" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="158" y="80" font-size="10.5" fill="var(--rwth-blue)" font-weight="700">2−t</text>

      <!-- Panel (b) s2(t+1) -->
      <text x="360" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">(b) Sola Kaydır: s₂(t + 1)</text>
      <line x1="260" y1="120" x2="460" y2="120" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="360" y1="32" x2="360" y2="138" stroke="var(--text-muted)" stroke-width="1.2" />
      <polyline points="270,120 315,120 315,55 360,55 405,120 450,120" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
      <text x="315" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">-1</text>
      <text x="360" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="405" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="352" y="55" text-anchor="end" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="394" y="80" font-size="10.5" fill="var(--accent-cyan)" font-weight="700">1−t</text>

      <!-- Panel (c) s2(-t+1) = s2(1-t) -->
      <text x="605" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-red)">(c) Aynala: s₂(−t+1) = s₂(1−t)</text>
      <line x1="505" y1="120" x2="705" y2="120" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="605" y1="32" x2="605" y2="138" stroke="var(--text-muted)" stroke-width="1.2" />
      <polyline points="515,120 560,120 605,55 650,55 650,120 695,120" fill="none" stroke="var(--accent-red)" stroke-width="2.8" />
      <text x="560" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">-1</text>
      <text x="605" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="650" y="134" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="598" y="55" text-anchor="end" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="564" y="80" font-size="10.5" fill="var(--accent-red)" font-weight="700">1+t</text>
      <text x="605" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-red)">Rampa [-1,0]'da YUKARI çıkar, [0,1] düz 1!</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Orijinal s₂(τ) Parçalarını Sabitle">
      <p>İç değişkene \(\tau\) diyelim. F.21(a)'dan \(s_2(\tau)\) şu iki parçadan oluşur:</p>
      \[ s_2(\tau) = \begin{cases} 1, & 0 \le \tau \le 1 \\ 2 - \tau, & 1 < \tau \le 2 \\ 0, & \text{diğer tüm }\tau \end{cases} \]
    </div>
    <div class="step-item" data-step-title="Adım 2: Şaşmaz Yerine Koyma — τ = 1 − t Yaz!">
      <p>\(s_2(1-t)\) için \(\tau\) gördüğün her yere \(1 - t\) yazıp eşitsizlikleri \(t\) için çöz:</p>
      <ul>
        <li><strong>Düz parça:</strong> \(0 \le 1 - t \le 1 \implies -1 \le -t \le 0 \implies \mathbf{0 \le t \le 1}\) (değer \(1\)).</li>
        <li><strong>Rampa parçası:</strong> \(1 < 1 - t \le 2 \implies 0 < -t \le 1 \implies \mathbf{-1 \le t < 0}\) (değer: \(2 - (1-t) = \mathbf{1 + t}\), yani \(-1\)'de \(0\)'dan başlayıp \(0\)'da \(1\)'e çıkan rampa!).</li>
      </ul>
    </div>
    <div class="step-item" data-step-title="Adım 3: Sıra Kuralı ile Sağlama (Neden Sola Değil?)">
      <p><strong>Doğru sıra 1 (Önce kaydır, sonra aynala):</strong> \(s_2(t) \xrightarrow{t \to t+1} s_2(t+1)\) (1 sola kayar: \([-1,1]\)) \(\xrightarrow{t \to -t} s_2(-t+1)\) (\(t=0\)'a göre aynalanır: \([-1,1]\) içinde kalır, rampa sola geçip yukarı tırmanır!).</p>
      <p><strong>Doğru sıra 2 (Önce aynala, sonra kaydır):</strong> \(s_2(t) \xrightarrow{t \to -t} s_2(-t)\) (\([-2,0]\)'a geçer). Şimdi \(1 - t = -(t - 1)\) elde etmek için \(t\) yerine \((t - 1)\) yazmalısın — yani <strong>1 SAĞA</strong> kayar: \([-2,0] + 1 = [-1,1]\) ✓!</p>
    </div>
  </div>

  <details class="sol-box">
    <summary>✍️ Mini Alıştırma: Aynı \(s_2(t)\) için \(s_2(2t - 2)\) sinyalinin aralığını ve formülünü bul!</summary>
    <div class="sol-body">
      <p>\(\tau = 2t - 2\) yerine koy:</p>
      <ul>
        <li>Düz parça: \(0 \le 2t - 2 \le 1 \implies 2 \le 2t \le 3 \implies \mathbf{1 \le t \le 1{,}5}\) (değer \(1\)).</li>
        <li>Rampa: \(1 < 2t - 2 \le 2 \implies 3 < 2t \le 4 \implies \mathbf{1{,}5 < t \le 2}\) (değer \(2 - (2t-2) = 4 - 2t\)).</li>
      </ul>
      <p>Toplam destek \([1, 2]\) olur (genişlik \(2\)'den \(1\)'e sıkıştı ve \(+1\) sağa kaydı!).</p>
    </div>
  </details>

  <!-- REQUIRED LAB 1 MOUNT -->
  <div id="lab-sig-transform" class="lab-mount"></div>
</div>

<!-- 5. APERIODISCH, KOMPLEX PERIODISCH & PHASENVERSCHIEBUNG (F.22) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. Üstel Sinyaller, Birim Çember &amp; Zaman–Faz İlişkisi</div>
    </div>
    <span class="slide-badge">V01 • Folie 22 • (1.9)–(1.11)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Reel üstel fonksiyon \(e^{at}\varepsilon(t)\) büyüyen veya sönümlenen bir zarftır (ör. kondansatör boşalması). Karmaşık üstel fonksiyon \(e^{j2\pi Ft}\) ise karmaşık düzlemde yarıçapı \(1\) olan çember üzerinde sabit hızla dönen bir ok gibidir; zamanı \(t_0\) kadar kaydırmak bu okun başlangıç açısını \(\varphi = -2\pi F t_0\) kadar döndürür!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Gerçel Aperiodik Üstel Fonksiyon</h4>
      \[ s(t) = e^{at}\varepsilon(t) \quad \begin{cases} = 0, & t < 0 \\ \to 0 \;\;(t \to \infty), & a < 0\;\;(\text{sönümleme}) \end{cases} \]
      <p>\(a < 0\) olduğunda zamanla sıfıra çöker (kararlı sistemlerin doğal davranışı); \(a > 0\) olursa sonsuza patlar.</p>
    </div>
    <div class="formula-card">
      <h4>Karmaşık Periyodik Üstel &amp; Euler <span class="badge">(1.9)–(1.10)</span></h4>
      \[ s(t) = e^{j2\pi Ft} = \cos(2\pi Ft) + j\sin(2\pi Ft) \]
      \[ \cos(2\pi Ft) = \operatorname{Re}\{e^{j2\pi Ft}\} = \frac{e^{j2\pi Ft} + e^{-j2\pi Ft}}{2} \]
      \[ \sin(2\pi Ft) = \operatorname{Im}\{e^{j2\pi Ft}\} = \frac{e^{j2\pi Ft} - e^{-j2\pi Ft}}{2j} \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 360 220" width="360" height="220" aria-label="Euler Birim Çemberi e^(j2πFt)">
      <defs>
        <marker id="arrU" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--rwth-blue)" />
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="40" y1="115" x2="320" y2="115" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="180" y1="15" x2="180" y2="210" stroke="var(--text-muted)" stroke-width="1.3" />
      <text x="312" y="108" font-size="11.5" font-weight="700" fill="var(--text-muted)">Re</text>
      <text x="188" y="24" font-size="11.5" font-weight="700" fill="var(--text-muted)">Im (j)</text>
      <!-- Unit Circle -->
      <circle cx="180" cy="115" r="78" fill="none" stroke="var(--border)" stroke-width="2" />
      <text x="263" y="128" font-size="11" fill="var(--text-muted)">1</text>
      <text x="168" y="34" font-size="11" fill="var(--text-muted)">j</text>
      <!-- Phasor at 42 deg -->
      <line x1="180" y1="115" x2="238" y2="63" stroke="var(--rwth-blue)" stroke-width="3" marker-end="url(#arrU)" />
      <circle cx="238" cy="63" r="4" fill="var(--rwth-blue)" />
      <!-- Projections -->
      <line x1="238" y1="63" x2="238" y2="115" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="4,3" />
      <line x1="238" y1="63" x2="180" y2="63" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="4,3" />
      <!-- Angle arc -->
      <path d="M 210 115 A 30 30 0 0 0 202 95" fill="none" stroke="var(--accent-red)" stroke-width="2" />
      <text x="214" y="103" font-size="11" font-weight="700" fill="var(--accent-red)">2πFt</text>
      <text x="244" y="54" font-size="12" font-weight="800" fill="var(--rwth-blue)">e<tspan dy="-5" font-size="9">j2πFt</tspan></text>
      <text x="209" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">cos(2πFt)</text>
      <text x="174" y="66" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-amber)">sin(2πFt)</text>
    </svg>
    <div class="diagram-caption">F.22: Karmaşık düzlemde birim çember üzerinde saat yönünün tersine dönen \(e^{j2\pi Ft}\) vektörü.</div>
  </div>

  <div class="formula-card">
    <h4>Zaman Kaydırma \(\longrightarrow\) Faz Kaydırma <span class="badge">(1.11)</span></h4>
    \[ \cos\bigl(2\pi F(t - t_0)\bigr) = \cos(2\pi F t + \varphi) = \operatorname{Re}\bigl\{e^{j2\pi Ft} e^{j\varphi}\bigr\} \qquad \text{mit} \qquad \varphi = -2\pi F t_0 \]
    <p>Zaman ekseninde \(t_0 > 0\) kadar bir gecikme, frekans \(F\)'ye bağlı olarak <strong>eksi işaretli</strong> bir faz kayması \(\varphi = -2\pi F t_0\) olarak görünür!</p>
  </div>

  <div style="margin-top:18px; text-align:right">
    <button class="done-toggle" data-done="sec-et3-v01-signals" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   ET3 V01B: LINEARE SYSTEME, FREQUENZGANG H(F), 4-QUADRANT PHASE,
   RC-TIEFPASS (STATIONÄR & INSTATIONÄR), LTI-TEST (V01 Folie 23 - 38)
   ============================================================================ */
window.SECTIONS['sec-et3-v01-rc-lti'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🔌 V01 • Folie 23–38</span>
    <span class="hero-tag">📐 H(F), 4-Kadran Faz &amp; RC</span>
    <span class="hero-tag">⚖️ LTI Testi &amp; Lab 2</span>
  </div>
  <h1>V01B — Frekans Yanıtı, RC Alçak Geçiren &amp; LTI Sistem Testi</h1>
  <p>Lineer devrelerin frekans yanıtı \(H(F)\), 4-kadran faz tuzağı, RC devresinin kararlı ve anahtarlamalı (geçici) tam çözümü, LTI doğrusal-zamanla değişmezlik testi ve F.37'deki tüm 10 karşılaştırma örneği.</p>
</div>

<!-- 1. FREQUENZGANG & 4-QUADRANT PHASE (F.23-25) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Lineer Sistemler, Frekans Yanıtı \(H(F)\) &amp; 4-Kadran Fazı</div>
    </div>
    <span class="slide-badge">V01 • Folie 23–25</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Yalnızca lineer elemanlardan (\(R, L, C, G\)) oluşan bir devreye tek bir frekansta \(F\) sahip karmaşık sinüsoid \(u_1(t) = B e^{j2\pi F t}\) verirsen, çıkışta <strong>frekans asla değişmez</strong>! Sistem sadece sinyalin genliğini \(|H(F)|\) ile çarpar ve fazını \(\varphi(F)\) kadar kaydırır. Bu \(H(F)\) fonksiyonuna <span class="de-term" data-tr="Frekans yanıtı / Fourier transfer fonksiyonu: girişten çıkışa genlik ve faz değişimini belirleyen karmaşık fonksiyon.">Frequenzgang</span> (Frekans Yanıtı) denir.</p>
  </div>

  <div class="formula-card">
    \[ H(F) = |H(F)| \cdot e^{j\varphi(F)} \implies u_2(t) = H(F)\cdot u_1(t) = |H(F)| e^{j\varphi(F)} \cdot B e^{j2\pi Ft} = B|H(F)| \cdot e^{j[2\pi Ft + \varphi(F)]} \]
    <p><strong>Genlik (<span class="de-term" data-tr="Genlik yanıtı: karmaşık frekans yanıtının modülü.">Betragsfunktion</span>):</strong></p>
    \[ |H(F)| = \sqrt{\operatorname{Re}\{H(F)\}^2 + \operatorname{Im}\{H(F)\}^2} = \sqrt{H(F)\cdot H^*(F)} \]
    <p><strong>Faz (<span class="de-term" data-tr="Faz yanıtı: dört kadranlı doğru argüman açısı.">Phasenfunktion</span>):</strong></p>
    \[ \varphi(F) = \arctan\left(\frac{\operatorname{Im}\{H(F)\}}{\operatorname{Re}\{H(F)\}}\right) \pm k(F)\cdot \pi \]
    \[ \text{mit } k(F) = 1 - \varepsilon\bigl(\operatorname{Re}\{H(F)\}\bigr) = \begin{cases} 0, & \operatorname{Re}\{H(F)\} \ge 0 \;\;(\text{I. ve IV. Kadran}) \\ 1, & \operatorname{Re}\{H(F)\} < 0 \;\;(\text{II. ve III. Kadran}) \end{cases} \]
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr><th>Kadran</th><th>\(\operatorname{Re}\{H\}\)</th><th>\(\operatorname{Im}\{H\}\)</th><th>\(k(F)\)</th><th>Doğru Faz \(\varphi(F)\) Formülü</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>I. Kadran</strong></td><td>\(> 0\)</td><td>\(\ge 0\)</td><td>\(0\)</td><td>\(\arctan(\operatorname{Im}/\operatorname{Re}) \in [0,\; +\pi/2)\)</td></tr>
        <tr><td><strong>II. Kadran</strong></td><td>\(< 0\)</td><td>\(\ge 0\)</td><td>\(1\)</td><td>\(\arctan(\operatorname{Im}/\operatorname{Re}) \mathbf{+ \pi} \in (+\pi/2,\; \pi]\)</td></tr>
        <tr><td><strong>III. Kadran</strong></td><td>\(< 0\)</td><td>\(< 0\)</td><td>\(1\)</td><td>\(\arctan(\operatorname{Im}/\operatorname{Re}) \mathbf{- \pi} \in (-\pi,\; -\pi/2)\)</td></tr>
        <tr><td><strong>IV. Kadran</strong></td><td>\(> 0\)</td><td>\(< 0\)</td><td>\(0\)</td><td>\(\arctan(\operatorname{Im}/\operatorname{Re}) \in (-\pi/2,\; 0)\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 215" width="680" height="215" aria-label="F.24 4-Kadran karmaşık düzlem ve arctan dal grafiği">
      <!-- Left: 4 Quadrants -->
      <text x="155" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Karmaşık Düzlemde 4 Kadran (F.24)</text>
      <line x1="35" y1="115" x2="275" y2="115" stroke="var(--text-muted)" stroke-width="1.4" />
      <line x1="155" y1="30" x2="155" y2="200" stroke="var(--text-muted)" stroke-width="1.4" />
      <!-- Shade Left Half Plane -->
      <rect x="40" y="34" width="114" height="162" fill="var(--accent-red-bg)" opacity="0.55" />
      <text x="278" y="119" font-size="11" font-weight="700" fill="var(--text-muted)">Re</text>
      <text x="162" y="38" font-size="11" font-weight="700" fill="var(--text-muted)">Im</text>
      <text x="215" y="70" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-green)">I (k=0)</text>
      <text x="215" y="86" text-anchor="middle" font-size="10.5" fill="var(--accent-green)">atan(x)</text>
      <text x="215" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-green)">IV (k=0)</text>
      <text x="215" y="176" text-anchor="middle" font-size="10.5" fill="var(--accent-green)">atan(x)</text>
      <text x="95" y="70" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-red)">II (k=1)</text>
      <text x="95" y="86" text-anchor="middle" font-size="10.5" fill="var(--accent-red)">atan(x) + π</text>
      <text x="95" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-red)">III (k=1)</text>
      <text x="95" y="176" text-anchor="middle" font-size="10.5" fill="var(--accent-red)">atan(x) − π</text>

      <!-- Divider -->
      <line x1="325" y1="15" x2="325" y2="205" stroke="var(--border)" />

      <!-- Right: arctan(x) with asymptotes ±π/2 and shifted ±π -->
      <text x="505" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">arctan(x) Ana Dalı (−π/2, +π/2) ve ±π</text>
      <line x1="355" y1="115" x2="655" y2="115" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="505" y1="28" x2="505" y2="202" stroke="var(--text-muted)" stroke-width="1.3" />
      <!-- Dashed asymptotes -->
      <line x1="365" y1="75" x2="645" y2="75" stroke="var(--border)" stroke-dasharray="4,4" />
      <line x1="365" y1="155" x2="645" y2="155" stroke="var(--border)" stroke-dasharray="4,4" />
      <line x1="365" y1="35" x2="645" y2="35" stroke="var(--border)" stroke-dasharray="3,4" />
      <line x1="365" y1="195" x2="645" y2="195" stroke="var(--border)" stroke-dasharray="3,4" />
      <text x="512" y="38" font-size="10" fill="var(--text-muted)">+π</text>
      <text x="512" y="73" font-size="10" fill="var(--text-muted)">+π/2</text>
      <text x="512" y="160" font-size="10" fill="var(--text-muted)">−π/2</text>
      <text x="512" y="198" font-size="10" fill="var(--text-muted)">−π</text>
      <text x="646" y="128" font-size="10.5" fill="var(--text-muted)">x=Im/Re</text>
      <!-- Principal branch -->
      <path d="M 365 150 C 445 148, 475 135, 505 115 C 535 95, 565 82, 645 80" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <!-- +pi branch -->
      <path d="M 365 70 C 445 68, 475 55, 505 35" fill="none" stroke="var(--accent-red)" stroke-width="1.8" stroke-dasharray="4,3" />
      <!-- -pi branch -->
      <path d="M 505 195 C 535 175, 565 162, 645 160" fill="none" stroke="var(--accent-red)" stroke-width="1.8" stroke-dasharray="4,3" />
    </svg>
  </div>

  <div class="casio-tip">
    <div class="casio-title">🧮 Casio fx-991ES Plus 2nd Ed. — 4-Kadran Faz Hilesi</div>
    <p><code>tan⁻¹(Im/Re)</code> asla II. ve III. kadranı ayırt edemez! Bunun yerine doğrudan <span class="key shift">SHIFT</span> <span class="key">+</span> (<code>Pol(</code>) tuşuna basıp <code>Pol(Re, Im)</code> yaz. Casio sana tek seferde hem \(r = |H|\) hem de 4-kadranlı doğru \(\theta\) açısını verir! (Veya <span class="key mode">MODE</span> <span class="key">2</span> CMPLX modunda <span class="key shift">SHIFT</span> <span class="key">2</span> <span class="key">3</span> ile <code>r∠θ</code> biçimine çevir).</p>
  </div>

  <h3>Gerçel Alternatif Akım (AC) &amp; Fazör Gösterimi (F.25)</h3>
  <div class="formula-card">
    <p><span class="de-term" data-tr="Genlik tepe değerini ve faz açısını taşıyan kompleks gerilim fazörü.">Spannungszeiger</span> \(\mathbf{u} = B e^{j\phi}\) ve <span class="de-term" data-tr="Tepe değerinin √2'ye bölünmesiyle elde edilen etkin değer (RMS) fazörü.">Effektivwertzeiger</span> \(\mathbf{U} = \frac{\mathbf{u}}{\sqrt{2}}\) olmak üzere:</p>
    \[ u_1(t) = B\cos(2\pi F t + \phi) = \operatorname{Re}\bigl\{ B e^{j(2\pi Ft + \phi)} \bigr\} \]
    \[ u_2(t) = \operatorname{Re}\bigl\{ B e^{j(2\pi Ft + \phi)} \cdot H(F) \bigr\} = \operatorname{Re}\bigl\{ B |H(F)| e^{j\varphi(F)} e^{j(2\pi Ft + \phi)} \bigr\} = B |H(F)| \cos\bigl(2\pi Ft + \phi + \varphi(F)\bigr) \]
  </div>
</div>

<!-- 2. RC-TIEFPASS STATIONÄR (F.26-30) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Örnek Sistem: RC Alçak Geçiren (RC-Tiefpass) — Kararlı Hal</div>
    </div>
    <span class="slide-badge">V01 • Folie 26–30 • (1.12)–(1.22)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Kondansatörün empedansı \(Z_C = \frac{1}{j2\pi F C}\)'dir. Düşük frekansta (\(F \to 0\)) \(|Z_C| \to \infty\) olduğu için kondansatör açık devre gibidir ve giriş gerilimi doğrudan çıkışa geçer (\(|H| \to 1\)). Yüksek frekansta (\(F \to \infty\)) \(|Z_C| \to 0\) olur, yani kondansatör çıkışı toprağa kısa devre eder (\(|H| \to 0\))! İşte bu yüzden RC devresine <span class="de-term" data-tr="Alçak frekansları geçirip yüksek frekansları zayıflatan filtre.">Tiefpass</span> (alçak geçiren filtre) denir.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 165" width="640" height="165" aria-label="RC-Tiefpass ve RL devre şemaları">
      <defs>
        <marker id="arrRC" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- (a) RC-Tiefpass -->
      <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">(a) RC-Tiefpass (Ana Örnek)</text>
      <circle cx="48" cy="48" r="4" fill="none" stroke="var(--text)" stroke-width="2" />
      <circle cx="48" cy="132" r="4" fill="none" stroke="var(--text)" stroke-width="2" />
      <line x1="52" y1="48" x2="105" y2="48" stroke="var(--text)" stroke-width="2" />
      <!-- Resistor R -->
      <rect x="105" y="39" width="52" height="18" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="131" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="157" y1="48" x2="265" y2="48" stroke="var(--text)" stroke-width="2" />
      <!-- Current arrow -->
      <line x1="168" y1="40" x2="200" y2="40" stroke="var(--accent-red)" stroke-width="1.8" marker-end="url(#arrRC)" />
      <text x="184" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-red)">i(t)</text>
      <!-- Node & Capacitor C -->
      <circle cx="212" cy="48" r="3.5" fill="var(--text)" />
      <line x1="212" y1="48" x2="212" y2="82" stroke="var(--text)" stroke-width="2" />
      <line x1="195" y1="82" x2="229" y2="82" stroke="var(--accent-cyan)" stroke-width="3" />
      <line x1="195" y1="93" x2="229" y2="93" stroke="var(--accent-cyan)" stroke-width="3" />
      <text x="186" y="92" text-anchor="end" font-size="12" font-weight="800" fill="var(--accent-cyan)">C</text>
      <line x1="212" y1="93" x2="212" y2="132" stroke="var(--text)" stroke-width="2" />
      <circle cx="212" cy="132" r="3.5" fill="var(--text)" />
      <line x1="52" y1="132" x2="265" y2="132" stroke="var(--text)" stroke-width="2" />
      <circle cx="269" cy="48" r="4" fill="none" stroke="var(--text)" stroke-width="2" />
      <circle cx="269" cy="132" r="4" fill="none" stroke="var(--text)" stroke-width="2" />
      <!-- Voltage arrows -->
      <line x1="48" y1="60" x2="48" y2="120" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#arrRC)" />
      <text x="38" y="94" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">u₁(t)</text>
      <line x1="269" y1="60" x2="269" y2="120" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#arrRC)" />
      <text x="278" y="94" text-anchor="start" font-size="12" font-weight="700" fill="var(--text)">u₂(t)</text>

      <!-- Divider -->
      <line x1="335" y1="15" x2="335" y2="152" stroke="var(--border)" />

      <!-- (b) RL variant (F.26b) -->
      <text x="485" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)">(b) RL Eşdeğer Topoloji (F.26b)</text>
      <circle cx="380" cy="48" r="4" fill="none" stroke="var(--text)" stroke-width="2" />
      <circle cx="380" cy="132" r="4" fill="none" stroke="var(--text)" stroke-width="2" />
      <line x1="384" y1="48" x2="430" y2="48" stroke="var(--text)" stroke-width="2" />
      <!-- Inductor L -->
      <rect x="430" y="39" width="52" height="18" fill="var(--text)" stroke="var(--text)" stroke-width="1.5" />
      <text x="456" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">L</text>
      <line x1="482" y1="48" x2="590" y2="48" stroke="var(--text)" stroke-width="2" />
      <circle cx="540" cy="48" r="3.5" fill="var(--text)" />
      <line x1="540" y1="48" x2="540" y2="66" stroke="var(--text)" stroke-width="2" />
      <rect x="531" y="66" width="18" height="46" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="522" y="94" text-anchor="end" font-size="12" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="540" y1="112" x2="540" y2="132" stroke="var(--text)" stroke-width="2" />
      <circle cx="540" cy="132" r="3.5" fill="var(--text)" />
      <line x1="384" y1="132" x2="590" y2="132" stroke="var(--text)" stroke-width="2" />
      <circle cx="594" cy="48" r="4" fill="none" stroke="var(--text)" stroke-width="2" />
      <circle cx="594" cy="132" r="4" fill="none" stroke="var(--text)" stroke-width="2" />
      <text x="370" y="94" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">u₁(t)</text>
      <text x="604" y="94" text-anchor="start" font-size="12" font-weight="700" fill="var(--text)">u₂(t)</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1 (1.12): Kirchhoff Düğüm Akımı ile Diferansiyel Denklem">
      <p>Sağ düğümde kondansatörden akan akım dirençten gelen akıma eşittir:</p>
      \[ i(t) = C\frac{d u_2(t)}{dt} = \frac{1}{R}\bigl(u_1(t) - u_2(t)\bigr) \implies \mathbf{RC\,\dot{u}_2(t) + u_2(t) = u_1(t)} \]
    </div>
    <div class="step-item" data-step-title="Adım 2 (1.13): Karmaşık Üstel Yaklaşım (Ansatz) ile H(F)">
      <p>\(u_1(t) = B e^{j2\pi Ft}\) koyduğumuzda çıkış \(u_2(t) = H(F)\,B e^{j2\pi Ft}\) olur. Türev alırsak \(\dot{u}_2(t) = j2\pi F \cdot H(F)\,B e^{j2\pi Ft}\) çıkar. DGL'de yerine yazalım:</p>
      \[ RC\bigl(j2\pi F\cdot H(F) B e^{j2\pi Ft}\bigr) + H(F) B e^{j2\pi Ft} = B e^{j2\pi Ft} \]
      <p>Sıfırdan farklı \(B e^{j2\pi Ft}\) ifadesini her iki taraftan sadeleştir:</p>
      \[ H(F)(1 + j2\pi F R C) = 1 \implies \mathbf{H(F) = \frac{1}{1 + j2\pi F R C}} \]
    </div>
    <div class="step-item" data-step-title="Adım 3 (1.14)–(1.15): Empedans Gerilim Bölücü (Spannungsteilerregel)">
      <p>Aynı sonuca alternatif olarak <span class="de-term" data-tr="Alternatif akımda gerilim bölücü kuralı: Z_C / (R + Z_C).">Spannungsteilerregel</span> ile ulaşılır:</p>
      \[ u(t) = \operatorname{Re}\bigl\{\sqrt{2}\,\mathbf{U}(F)\,e^{j[2\pi Ft + \varphi(F)]}\bigr\}, \qquad H(F) = \frac{\mathbf{U}_2(F)}{\mathbf{U}_1(F)} = \frac{1/(j2\pi FC)}{R + 1/(j2\pi FC)} = \frac{1}{1 + j2\pi FRC} \]
    </div>
    <div class="step-item" data-step-title="Adım 4 (1.17)–(1.22): Eşlenik ile Rasyonelleştirme, |H(F)| ve φ(F)">
      <p>Paydadaki karmaşık sayıdan kurtulmak için pay ve paydayı eşlenik \(1 - j2\pi FRC\) ile çarpalım:</p>
      \[ H(F) = \frac{1 - j2\pi FRC}{(1 + j2\pi FRC)(1 - j2\pi FRC)} = \underbrace{\frac{1}{1 + (2\pi FRC)^2}}_{\operatorname{Re}\{H(F)\}} + j\underbrace{\frac{-2\pi FRC}{1 + (2\pi FRC)^2}}_{\operatorname{Im}\{H(F)\}} \]
      <p><strong>Genlik:</strong> \(|H(F)| = \sqrt{H(F)\cdot H^*(F)} = \sqrt{\frac{1}{1+j2\pi FRC}\cdot \frac{1}{1-j2\pi FRC}} = \mathbf{\frac{1}{\sqrt{1 + (2\pi FRC)^2}}}\).</p>
      <p><strong>Faz:</strong> Tüm \(F\in\mathbb{R}\) için \(\operatorname{Re}\{H(F)\} > 0\) olduğundan \(k(F) = 0\) dır (I. veya IV. kadran!). Paydalar sadeleşir:</p>
      \[ \varphi(F) = \arctan\left(\frac{-2\pi FRC / (1+(2\pi FRC)^2)}{1 / (1+(2\pi FRC)^2)}\right) = \arctan(-2\pi FRC) = \mathbf{-\arctan(2\pi FRC)} \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 230" width="680" height="230" aria-label="F.30 RC-Tiefpass genlik ve faz grafikleri">
      <!-- Left: |H(F)| -->
      <text x="165" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">|H(F)| vs ω = 2πF (F.30a)</text>
      <line x1="25" y1="165" x2="305" y2="165" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="165" y1="28" x2="165" y2="185" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="115" y1="78" x2="115" y2="165" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="215" y1="78" x2="215" y2="165" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="115" y1="78" x2="215" y2="78" stroke="var(--border)" stroke-dasharray="4,3" />
      <text x="115" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">-1/(RC)</text>
      <text x="215" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">+1/(RC)</text>
      <text x="165" y="180" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="302" y="159" font-size="11" fill="var(--text-muted)">2πF</text>
      <text x="159" y="44" text-anchor="end" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="159" y="75" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-cyan)">1/√2</text>
      <path d="M 30 148 C 65 142, 95 112, 115 78 C 135 50, 150 42, 165 42 C 180 42, 195 50, 215 78 C 235 112, 265 142, 300 148" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <circle cx="115" cy="78" r="4" fill="var(--accent-cyan)" />
      <circle cx="215" cy="78" r="4" fill="var(--accent-cyan)" />

      <!-- Divider -->
      <line x1="340" y1="15" x2="340" y2="215" stroke="var(--border)" />

      <!-- Right: φ(F) -->
      <text x="510" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-amber)">φ(F) vs ω = 2πF (F.30b)</text>
      <line x1="370" y1="115" x2="650" y2="115" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="510" y1="28" x2="510" y2="205" stroke="var(--text-muted)" stroke-width="1.3" />
      <!-- ±pi/2 asymptotes -->
      <line x1="375" y1="42" x2="645" y2="42" stroke="var(--border)" stroke-dasharray="4,4" />
      <line x1="375" y1="188" x2="645" y2="188" stroke="var(--border)" stroke-dasharray="4,4" />
      <!-- ±1/RC dashed lines -->
      <line x1="460" y1="78" x2="460" y2="115" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="460" y1="78" x2="510" y2="78" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="560" y1="115" x2="560" y2="152" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="510" y1="152" x2="560" y2="152" stroke="var(--border)" stroke-dasharray="4,3" />
      <text x="460" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">-1/(RC)</text>
      <text x="560" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">+1/(RC)</text>
      <text x="516" y="45" font-size="10" fill="var(--text-muted)">+π/2</text>
      <text x="516" y="81" font-size="10" font-weight="700" fill="var(--accent-cyan)">+π/4</text>
      <text x="502" y="155" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-cyan)">-π/4</text>
      <text x="516" y="191" font-size="10" fill="var(--text-muted)">-π/2</text>
      <text x="647" y="109" font-size="11" fill="var(--text-muted)">2πF</text>
      <path d="M 375 50 C 420 53, 445 64, 460 78 C 482 96, 495 106, 510 115 C 525 124, 538 134, 560 152 C 575 166, 600 177, 645 180" fill="none" stroke="var(--accent-amber)" stroke-width="2.8" />
      <circle cx="460" cy="78" r="4" fill="var(--accent-cyan)" />
      <circle cx="560" cy="152" r="4" fill="var(--accent-cyan)" />
    </svg>
    <div class="diagram-caption">F.30: \(2\pi F = \pm 1/(RC)\) kesim açısal frekanslarında \(|H| = 1/\sqrt{2} = \sqrt{2}/2\) ve \(\varphi = \mp \pi/4\).</div>
  </div>
</div>

<!-- 3. INSTATIONÄRE VORGÄNGE (F.31-33) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Geçici Rejim: RC Anahtarlama &amp; Basamak Yanıtı \(h_\varepsilon(t)\)</div>
    </div>
    <span class="slide-badge">V01 • Folie 31–33 • (1.23)–(1.27)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Devreyi \(t=0\) anında \(B\) voltluk bir DC kaynağa bağlarsak (<span class="de-term" data-tr="Anahtarlama gibi anlık değişim içeren kararlı olmayan geçici süreç.">instationärer Vorgang</span>), kondansatör başlangıçtaki geriliminden \(u_2(0)\) başlayıp üstel olarak \(B\)'ye doğru dolar. Zaman sabiti \(\tau = RC\) büyüdükçe dolum yavaşlar!</p>
  </div>

  <p>Giriş sinyali: \(u_1(t) = B \cdot \varepsilon(t)\) (\(t < 0\) için \(0\), \(t \ge 0\) için \(B\)). Kondansatör başlangıçta \(u_2(0)\) gerilimine sahip olabilir.</p>

  <div class="diagram-box">
    <svg viewBox="0 0 660 165" width="660" height="165" aria-label="F.31-33 Anahtarlamalı RC devresi ve Sprungantwort h_ε(t) eğrisi">
      <defs>
        <marker id="arrSw" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- Left: Switched DC RC Circuit (F.32) -->
      <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">F.32: t = 0 Anahtarlamalı RC Devresi</text>
      <!-- DC source B -->
      <circle cx="52" cy="88" r="16" fill="var(--surface-alt)" stroke="var(--text)" stroke-width="2" />
      <text x="52" y="83" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">+</text>
      <text x="52" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">−</text>
      <text x="26" y="92" text-anchor="end" font-size="12" font-weight="800" fill="var(--rwth-blue)">B</text>
      <line x1="52" y1="72" x2="52" y2="46" stroke="var(--text)" stroke-width="2" />
      <line x1="52" y1="104" x2="52" y2="134" stroke="var(--text)" stroke-width="2" />
      <!-- Switch at t=0 -->
      <line x1="52" y1="46" x2="84" y2="46" stroke="var(--text)" stroke-width="2" />
      <circle cx="84" cy="46" r="3" fill="var(--text)" />
      <line x1="84" y1="46" x2="112" y2="32" stroke="var(--accent-red)" stroke-width="2.2" />
      <text x="98" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">t = 0</text>
      <circle cx="116" cy="46" r="3" fill="var(--text)" />
      <line x1="116" y1="46" x2="144" y2="46" stroke="var(--text)" stroke-width="2" />
      <!-- Resistor R -->
      <rect x="144" y="37" width="46" height="18" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="167" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="190" y1="46" x2="275" y2="46" stroke="var(--text)" stroke-width="2" />
      <line x1="196" y1="38" x2="225" y2="38" stroke="var(--accent-red)" stroke-width="1.6" marker-end="url(#arrSw)" />
      <text x="210" y="31" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">i(t)</text>
      <!-- Capacitor C -->
      <circle cx="235" cy="46" r="3.2" fill="var(--text)" />
      <line x1="235" y1="46" x2="235" y2="82" stroke="var(--text)" stroke-width="2" />
      <line x1="220" y1="82" x2="250" y2="82" stroke="var(--accent-cyan)" stroke-width="3" />
      <line x1="220" y1="92" x2="250" y2="92" stroke="var(--accent-cyan)" stroke-width="3" />
      <text x="212" y="91" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">C</text>
      <line x1="235" y1="92" x2="235" y2="134" stroke="var(--text)" stroke-width="2" />
      <circle cx="235" cy="134" r="3.2" fill="var(--text)" />
      <line x1="52" y1="134" x2="275" y2="134" stroke="var(--text)" stroke-width="2" />
      <circle cx="279" cy="46" r="3.8" fill="none" stroke="var(--text)" stroke-width="1.8" />
      <circle cx="279" cy="134" r="3.8" fill="none" stroke="var(--text)" stroke-width="1.8" />
      <text x="288" y="92" font-size="11.5" font-weight="700" fill="var(--text)">u₂(t)</text>

      <!-- Divider -->
      <line x1="340" y1="14" x2="340" y2="154" stroke="var(--border)" />

      <!-- Right: Sprungantwort h_ε(t) -->
      <text x="500" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">F.33: Sprungantwort h_ε(t) = (1 − e^(−t/RC))ε(t)</text>
      <line x1="365" y1="132" x2="635" y2="132" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="415" y1="28" x2="415" y2="148" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="415" y1="48" x2="625" y2="48" stroke="var(--border)" stroke-dasharray="4,4" />
      <line x1="415" y1="132" x2="478" y2="48" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="3,3" />
      <line x1="478" y1="48" x2="478" y2="132" stroke="var(--border)" stroke-dasharray="3,3" />
      <path d="M 375 132 L 415 132 C 445 86, 495 54, 625 49" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
      <text x="407" y="52" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text-muted)">1</text>
      <text x="415" y="146" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="478" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">τ = RC</text>
      <text x="630" y="126" font-size="10.5" fill="var(--text-muted)">t</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1 (1.23): t ≥ 0 İçin Kirchhoff Çevre Denklemi (Maschenregel)">
      \[ B = R\cdot i(t) + \frac{1}{C}\int_0^t i(\tau)\,d\tau + u_2(0) \]
      <p>Buradaki \(u_2(0)\), kondansatörün \(t=0\) anındaki olası başlangıç yükünü (gerilimini) temsil eder.</p>
    </div>
    <div class="step-item" data-step-title="Adım 2: İntegralden Kurtulmak İçin Zamana Göre Türev Al">
      <p>\(B\) ve \(u_2(0)\) sabit olduğu için türevleri sıfırdır:</p>
      \[ 0 = R\frac{di(t)}{dt} + \frac{1}{C}i(t) \implies \frac{1}{i(t)}\,di(t) = -\frac{1}{RC}\,dt \]
    </div>
    <div class="step-item" data-step-title="Adım 3: Değişkenleri Ayır &amp; İntegral Al">
      <p>\(\int \frac{1}{x}\,dx = \ln|x| \pm K\) bilgisini kullanalım (\(i(t) \ge 0\) kabulüyle):</p>
      \[ \ln|i(t)| = -\frac{t}{RC} + K \implies e^{\ln|i(t)|} = i(t) = e^{-t/(RC) + K} = A\cdot e^{-t/(RC)} \quad (A = e^K) \]
    </div>
    <div class="step-item" data-step-title="Adım 4: Başlangıç Koşulundan A Sabitini Bul">
      <p>\(t=0\) anında \(\int_0^0 i(\tau)\,d\tau = 0\) olduğu için çevre denkleminde \(B = R\cdot i(0) + u_2(0)\) kalır:</p>
      \[ A = i(0) = \frac{B - u_2(0)}{R} \implies i(t) = \frac{B - u_2(0)}{R}\cdot e^{-t/(RC)} \quad (t \ge 0) \]
    </div>
    <div class="step-item" data-step-title="Adım 5 (1.27): Çıkış Gerilimi u₂(t) ve Sprungantwort h_ε(t)">
      <p>\(u_2(t) = B - u_R(t) = B - R\cdot i(t)\) bağıntısından:</p>
      \[ u_2(t) = B - \bigl(B - u_2(0)\bigr)\cdot e^{-t/(RC)} \quad (t \ge 0) \]
      <p>Özel durum olarak <strong>normal birim basamak</strong> (\(B = 1\) ve yüksüz kondansatör \(u_2(0) = 0\)) verilirse, çıkan sonuca sistemin <span class="de-term" data-tr="Birim basamak girişine ε(t) sistemin verdiği çıkış yanıtı h_ε(t).">Sprungantwort</span> (Basamak Yanıtı) denir:</p>
      \[ h_\varepsilon(t) = \left(1 - e^{-t/(RC)}\right)\cdot \varepsilon(t) \]
    </div>
  </div>

  <!-- REQUIRED LAB 2 MOUNT -->
  <div id="lab-rc-explorer" class="lab-mount"></div>
</div>

<!-- 4. LTI-SYSTEME & F.37 KLASİFİKASYON (F.34-38) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. LTI Sistemler: Doğrusallık, Zamanla Değişmezlik &amp; F.37 Tuzakları</div>
    </div>
    <span class="slide-badge">V01 • Folie 34–38 • (1.28)–(1.30)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Bir sistem hem <span class="de-term" data-tr="Süperpozisyon (toplamsallık + homojenlik) ilkesini sağlayan sistem.">linear</span> (doğrusal) hem de <span class="de-term" data-tr="Girişi t₀ kaydırınca çıktının da birebir t₀ kaydığı, saatle değişmeyen sistem.">zeitinvariant</span> (zamanla değişmez) ise ona <strong>LTI-System</strong> (<em>Linear Time-Invariant</em>) denir! LTI özelliği bir süper güçtür: bir parçanın cevabını biliyorsan, diğer tüm kombinasyonları DGL çözmeden toplama-çıkarma ile kurarsın.</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Linearität (<span class="de-term" data-tr="Girişlerin ağırlıklı toplamının cevabı, cevapların ağırlıklı toplamına eşittir.">Superpositionsprinzip</span>) <span class="badge">(1.29)</span></h4>
      \[ g(t) = \operatorname{Tr}\{s(t)\} \qquad \text{(1.28)} \]
      \[ \operatorname{Tr}\left\{\sum_i a_i s_i(t)\right\} = \sum_i a_i \operatorname{Tr}\{s_i(t)\} = \sum_i a_i g_i(t) \]
      <p><strong>Hızlı eleme:</strong> Lineer her sistemde \(\operatorname{Tr}\{0\} = 0\) olmak ZORUNDADIR!</p>
    </div>
    <div class="formula-card">
      <h4>Zeitinvarianz (Zamanla Değişmezlik) <span class="badge">(1.30)</span></h4>
      \[ \operatorname{Tr}\{s(t - t_0)\} = g(t - t_0) \]
      <p><strong>Test yöntemi:</strong> \(s_{\text{yeni}}(t) = s(t - t_0)\) girişini sisteme sok, bulduğun çıktıyı doğrudan \(g(t)\)'de \(t\) yerine \((t - t_0)\) yazılmış haliyle kıyasla!</p>
    </div>
  </div>

  <h3>F.36 — LTI Uygulaması: RC Devresine Dikdörtgen Darbe Girişi</h3>
  <p>Dikdörtgen darbe iki basamağın farkıdır: \(s(t) = \varepsilon(t) - \varepsilon(t - T) = \operatorname{rect}\left(\frac{t}{T} - \frac{1}{2}\right)\). RC devresinin basamak yanıtı \(\operatorname{Tr}\{\varepsilon(t)\} = h_\varepsilon(t) = (1 - e^{-t/(RC)})\varepsilon(t)\) olduğundan, <strong>Linearität</strong> ve <strong>Zeitinvarianz</strong> kullanarak tek satırda:</p>
  <div class="formula-card">
    \[ g(t) = \operatorname{Tr}\{\varepsilon(t)\} - \operatorname{Tr}\{\varepsilon(t - T)\} = \bigl(1 - e^{-t/(RC)}\bigr)\varepsilon(t) - \bigl(1 - e^{-(t-T)/(RC)}\bigr)\varepsilon(t - T) \]
    \[ = \operatorname{rect}\left(\frac{t}{T} - \frac{1}{2}\right) - e^{-t/(RC)}\varepsilon(t) + e^{-(t-T)/(RC)}\varepsilon(t - T) \]
  </div>

  <h3>F.37 — Eksiksiz Sistem Sınıflandırması (Tüm 10 Slayt Örneği &amp; Cebirsel İspatlar)</h3>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Sistem Denklemi \(g(t) = \operatorname{Tr}\{s(t)\}\)</th>
          <th>Linear?</th>
          <th>Zeitinvariant?</th>
          <th>Net Cebirsel İspat (Neden?)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>\(g(t) = s^2(t)\)</td>
          <td>❌ Hayır</td>
          <td>✅ Evet</td>
          <td>\(\operatorname{Tr}\{a s\} = a^2 s^2 \ne a s^2\) (homojenlik bozulur). \(\operatorname{Tr}\{s(t-t_0)\} = s^2(t-t_0) = g(t-t_0)\).</td>
        </tr>
        <tr>
          <td>\(g(t) = \log s(t)\)</td>
          <td>❌ Hayır</td>
          <td>✅ Evet</td>
          <td>\(\log(s_1 + s_2) \ne \log s_1 + \log s_2\). Kaydırmada \(\log s(t-t_0) = g(t-t_0)\).</td>
        </tr>
        <tr>
          <td>\(g(t) = |s(t)|\)</td>
          <td>❌ Hayır</td>
          <td>✅ Evet</td>
          <td>\(a = -1\) için \(|-s(t)| = |s(t)| \ne -|s(t)|\). Kaydırmada \(|s(t-t_0)| = g(t-t_0)\).</td>
        </tr>
        <tr>
          <td>\(g(t) = s(t) + 5\)</td>
          <td>❌ Hayır</td>
          <td>✅ Evet</td>
          <td><strong>Klasik Tuzak!</strong> \(\operatorname{Tr}\{0\} = 5 \ne 0\) (sabit öteleme lineerliği bozar!). Kaydırmada \(s(t-t_0)+5 = g(t-t_0)\).</td>
        </tr>
        <tr>
          <td>\(g(t) = \max\{s(t), 15\}\)</td>
          <td>❌ Hayır</td>
          <td>✅ Evet</td>
          <td>\(\operatorname{Tr}\{0\} = 15 \ne 0\) (ve ör. \(\max\{20,15\}=20\) iken \(-1\) ile çarpınca bozulur). Kaydırmada \(\max\{s(t-t_0),15\} = g(t-t_0)\).</td>
        </tr>
        <tr>
          <td>\(g(t) = \min\{s(t), s(t-1)\}\)</td>
          <td>❌ Hayır</td>
          <td>✅ Evet</td>
          <td>\(a = -1\) al ve \(s(t)=1\) iken: \(\operatorname{Tr}\{-s\} = \min\{-1,-1\} = -1\); ama \(s_1 = \varepsilon(t), s_2 = -\varepsilon(t)\) için \(\min\{s_1+s_2,\dots\}=0 \ne \min(s_1)+\min(s_2) = -\varepsilon(t)\). Kaydırmada \(\min\{s(t-t_0), s(t-t_0-1)\} = g(t-t_0)\).</td>
        </tr>
        <tr>
          <td>\(g(t) = s(2t)\)</td>
          <td>✅ Evet</td>
          <td>❌ Hayır (TV)</td>
          <td>Süperpozisyon sağlanır. Ama \(s_d(t)=s(t-t_0) \implies s_d(2t) = s(2t - t_0)\), oysa \(g(t-t_0) = s(2(t-t_0)) = s(2t - 2t_0) \ne s(2t - t_0)\)!</td>
        </tr>
        <tr>
          <td>\(g(t) = s(-t)\)</td>
          <td>✅ Evet</td>
          <td>❌ Hayır (TV)</td>
          <td>Lineerdir. Ama \(s_d(t)=s(t-t_0) \implies s_d(-t) = s(-t - t_0)\), oysa \(g(t-t_0) = s(-(t-t_0)) = s(-t + t_0) \ne s(-t - t_0)\)!</td>
        </tr>
        <tr>
          <td>\(g(t) = t \cdot s(t)\)</td>
          <td>✅ Evet</td>
          <td>❌ Hayır (TV)</td>
          <td>Lineerdir. Ama \(s_d(t)=s(t-t_0) \implies t\cdot s(t-t_0)\), oysa \(g(t-t_0) = (t-t_0)s(t-t_0) \ne t\,s(t-t_0)\)!</td>
        </tr>
        <tr>
          <td>\(g(t) = s(t)\cos(2\pi Ft)\)</td>
          <td>✅ Evet</td>
          <td>❌ Hayır (TV)</td>
          <td>Modülasyon lineerdir. Ama \(s_d(t)=s(t-t_0) \implies s(t-t_0)\cos(2\pi Ft) \ne s(t-t_0)\cos(2\pi F(t-t_0)) = g(t-t_0)\)!</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="trap-box">
    <div class="trap-title">🚨 Zamanla Değişmezlik Hızlı Radar Kuralı</div>
    <p>Denklemde giriş sinyali \(s(\cdot)\)'in içinde \(t\)'nin katsayısı \(1\) değilse (ör. \(s(2t)\), \(s(-t)\)) YA DA \(s(t)\)'nin dışında açıkça zamana bağlı bir çarpan duruyorsa (ör. \(t\cdot s(t)\), \(\cos(2\pi Ft)\cdot s(t)\)), o sistem neredeyse kesin olarak <span class="de-term" data-tr="Zamanla değişen (Zeitinvariant olmayan) sistem.">zeitvariant</span> (TV)'dır! Öte yandan \(s(t) + 5\) gibi sabit sayı eklemek zamanla değişmezliği bozmaz ama <strong>Linearität</strong>'ı bozar.</p>
  </div>

  <h3>F.38 — İki Dikdörtgen Darbenin Süperpozisyonu</h3>
  <p>LTI bir RC devresine \(s(t) = a_1 s_0(t) + a_2 s_0(t - t_0)\) (\(a_1 > 0,\; a_2 < 0\)) verilirse, çıkış da iki bağımsız darbe yanıtının toplamıdır: \(g(t) = a_1 g_0(t) + a_2 g_0(t - t_0)\).</p>

  <div class="diagram-box">
    <svg viewBox="0 0 700 175" width="700" height="175" aria-label="F.38 İki dikdörtgen darbenin LTI RC sistemde süperpozisyonu">
      <defs>
        <marker id="arrSup" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--rwth-blue)" />
        </marker>
      </defs>
      <!-- Left: Input s(t) -->
      <line x1="25" y1="95" x2="210" y2="95" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="45" y1="22" x2="45" y2="150" stroke="var(--text-muted)" stroke-width="1.2" />
      <polyline points="30,95 45,95 45,35 80,35 80,95 115,95 115,135 150,135 150,95 200,95" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />
      <text x="56" y="24" font-size="11" font-weight="800" fill="var(--rwth-blue)">s(t)</text>
      <text x="36" y="38" text-anchor="end" font-size="10" fill="var(--text-muted)">a₁</text>
      <text x="36" y="138" text-anchor="end" font-size="10" fill="var(--text-muted)">a₂</text>
      <text x="115" y="88" text-anchor="middle" font-size="10" fill="var(--text-muted)">t₀</text>
      <text x="115" y="165" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">s(t) = a₁s₀(t) + a₂s₀(t−t₀)</text>

      <!-- Middle: RC Block -->
      <line x1="225" y1="88" x2="270" y2="88" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrSup)" />
      <rect x="275" y="42" width="150" height="92" rx="8" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="350" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">RC-Tiefpass (LTI)</text>
      <line x1="295" y1="84" x2="322" y2="84" stroke="var(--text)" stroke-width="1.8" />
      <rect x="322" y="77" width="32" height="14" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <text x="338" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">R</text>
      <line x1="354" y1="84" x2="405" y2="84" stroke="var(--text)" stroke-width="1.8" />
      <line x1="382" y1="84" x2="382" y2="100" stroke="var(--text)" stroke-width="1.8" />
      <line x1="370" y1="100" x2="394" y2="100" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <line x1="370" y1="107" x2="394" y2="107" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <text x="364" y="108" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-cyan)">C</text>
      <line x1="382" y1="107" x2="382" y2="122" stroke="var(--text)" stroke-width="1.8" />
      <line x1="295" y1="122" x2="405" y2="122" stroke="var(--text)" stroke-width="1.8" />
      <line x1="428" y1="88" x2="472" y2="88" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrSup)" />

      <!-- Right: Output g(t) -->
      <line x1="485" y1="95" x2="680" y2="95" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="505" y1="22" x2="505" y2="150" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Individual tails dashed -->
      <path d="M 540 42 C 555 72, 575 88, 625 94" fill="none" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4,3" />
      <path d="M 575 95 C 585 122, 598 134, 610 134 C 625 112, 645 98, 675 96" fill="none" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4,3" />
      <!-- Total g(t) solid -->
      <path d="M 505 95 C 516 62, 528 45, 540 42 C 550 64, 560 76, 575 82 C 588 112, 598 128, 610 128 C 626 108, 645 97, 675 96" fill="none" stroke="var(--accent-cyan)" stroke-width="2.7" />
      <text x="515" y="24" font-size="11" font-weight="800" fill="var(--accent-cyan)">g(t)</text>
      <text x="575" y="109" text-anchor="middle" font-size="10" fill="var(--text-muted)">t₀</text>
      <text x="585" y="165" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">g(t) = a₁g₀(t) + a₂g₀(t−t₀)</text>
    </svg>
  </div>

  <div style="margin-top:18px; text-align:right">
    <button class="done-toggle" data-done="sec-et3-v01-rc-lti" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
