window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET3 — V03 F.19–36 & V04 F.2–18: LAPLACE-TRANSFORMATION, KB (ROC), POL-NULLSTELLEN
============================================================================ */
window.SECTIONS['sec-et3-v03v04-laplace'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 V03 F.19–36 &amp; V04 F.2–18</span>
    <span class="hero-tag">🔁 Laplace-Transformation &amp; KB (ROC)</span>
    <span class="hero-tag">🎯 Pol-/Nullstellen, Produktform &amp; BIBO</span>
    <span class="hero-tag">🧪 Lab 4 İnteraktif p-Düzlemi</span>
  </div>
  <h1>V03B–V04A: Laplace-Transformation, Konvergenzbereich &amp; Pol-Nullstellen</h1>
  <p>Fourier neden her sinyali çözemez, RWTH neden <code>s</code> yerine <strong>\(p\)</strong> yazar, katlı integraldeki <span class="de-term" data-tr="Yakınsama Bölgesi (Region of Convergence): Laplace integralinin sonlu bir değere yakınsadığı kompleks p bölgesi">Konvergenzbereich (KB)</span> neden bir sinyalin hayatını kurtarır ve kutup/sıfırlar bize devrenin karakterini nasıl fısıldar? Sıfırdan, adım atlamadan hepsini kuruyoruz.</p>
</div>

<!-- 1. ÖZFONKSİYONLAR VE RWTH p NOTASYONU -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. LTI Özfonksiyonları (\(e^{pt}\)), Neden \(p\) Kullanıyoruz? &amp; Kettenschaltung İspatı</div>
    </div>
    <span class="slide-badge">V03 F.19–21 • V04 F.2–3</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi:</strong> Bir LTI sisteme \(s_{\text{E}}(t) = e^{pt}\) sinyalini verdiğinizde, sistem sinyalin şeklini <em>asla bozmaz</em> — çıkışta yine aynı \(e^{pt}\) çıkar, sadece kompleks bir sayı \(H(p)\) ile çarpılmış olur! Fourier analizindeki \(e^{j2\pi f t}\) sadece hiç sönmeyen saf sinüsleri (\(\sigma = 0\)) kapsıyordu; bu yüzden \(\varepsilon(t)\) veya artan/azalan üssel sinyallerde integrali patlayabiliyordu. Üsse bir <strong>gerçel sönüm/büyüme katsayısı \(\sigma\)</strong> ekleyip \(p = \sigma + j2\pi f\) yazdığımızda, hem genliği değişen sinyalleri hem de kararsız sistemleri tek çatı altında analiz edebiliriz!
  </div>

  <div class="trap-box">
    <strong>🚨 RWTH IENT Altın Notasyon Kuralı — Neden \(s\) değil \(p\)?</strong>
    Uluslararası kitapların çoğu Laplace değişkenini \(s = \sigma + j\omega\) diye yazar. <strong>RWTH Aachen IENT (Prof. Raake / Prof. Ohm) derslerinde bu KESİNLİKLE yasaktır!</strong> Çünkü RWTH sistem teorisinde:
    <ul>
      <li>\(s(t)\) her zaman <span class="de-term" data-tr="Gönderilen sinyal / Sistem giriş sinyali">Sendesignal / Eingangssignal (Giriş sinyali)</span> anlamına gelir,</li>
      <li>\(g(t)\) her zaman <span class="de-term" data-tr="Sistem çıkış sinyali">Ausgangssignal (Çıkış sinyali)</span> anlamına gelir,</li>
      <li>\(\varepsilon(t)\) ise \(u(t)\) (gerilim!) ile karışmasın diye <span class="de-term" data-tr="Birim basamak fonksiyonu">Sprungfunktion (Birim basamak)</span> için kullanılır.</li>
    </ul>
    Bu yüzden \(s(t)\) ile karışmasını önlemek için Laplace frekans değişkeni daima <strong>\(p = \sigma + j2\pi f = \sigma + j\omega\)</strong> harfiyle gösterilir!
  </div>

  <div class="formula-card">
    <h4>Eigenfunktionen (Özfonksiyonlar) ve Laplace-Übertragungsfunktion — (2.1)–(2.4)</h4>
    Bir LTI sistemde çıkış girişin sadece sabit bir kompleks katsayı \(H\) katı ise o sinyale <span class="de-term" data-tr="Özfonksiyon: Bir sistemin içinden geçerken şekli değişmeyen, yalnızca genlik ve fazı ölçeklenen temel sinyal">Eigenfunktion</span> (Özfonksiyon) denir:
    \[ s_{\text{E}}(t) * h(t) = H \cdot s_{\text{E}}(t) \qquad (2.1) \]
    Genel <span class="de-term" data-tr="Periyodik olmayan (sönümlü/artan) ve periyodik özfonksiyon">aperiodische und periodische Eigenfunktion</span>:
    \[ s_{\text{E}}(t) = e^{pt}, \qquad p = \sigma + j2\pi f = \sigma + j\omega \qquad (2.2) \]
    \[ s_{\text{E}}(t) = e^{pt} = e^{\sigma t} e^{j2\pi f t} = e^{\sigma t}\left[\cos(2\pi f t) + j\sin(2\pi f t)\right] \]
    <p>\(\sigma = 0\) (periyodik durum): \(s_{\text{E}}(t) = e^{j2\pi f t} = \cos(2\pi f t) + j\sin(2\pi f t)\).</p>
    <ul>
      <li><strong>\(\sigma = \operatorname{Re}\{p\}\):</strong> Zarfın büyüme/sönüm hızıdır (\(\sigma < 0\) üstel sönüm, \(\sigma > 0\) üstel büyüme, \(\sigma = 0\) saf periyodik Fourier durumu!).</li>
      <li><strong>\(2\pi f = \omega = \operatorname{Im}\{p\}\):</strong> Salınımın açısal frekansıdır.</li>
    </ul>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Faltungsintegral ile H(p) Özdeğerinin Çıkarılışı — (2.3) &amp; (2.4)">
      <p>Girişe \(s_{\text{E}}(t) = e^{pt}\) verip LTI konvolüsyon (Faltung) integralini yazalım:</p>
      \[ g(t) = s_{\text{E}}(t) * h(t) = \int_{-\infty}^{\infty} h(\tau)\cdot s_{\text{E}}(t-\tau)\,d\tau = \int_{-\infty}^{\infty} h(\tau)\cdot e^{p(t-\tau)}\,d\tau \qquad (2.3) \]
      <p>Üstel çarpım kuralıyla \(e^{p(t-\tau)} = e^{pt}\cdot e^{-p\tau}\) yazılır. İntegral \(\tau\) değişkenine göre alındığından \(e^{pt}\) integrali dışına sabit gibi çıkar:</p>
      \[ g(t) = e^{pt} \cdot \underbrace{\int_{-\infty}^{\infty} h(\tau)\cdot e^{-p\tau}\,d\tau}_{H(p)} = \underbrace{e^{pt}}_{s_{\text{E}}(t)} \cdot H(p) \]
      <p>İşte bu integral, sistemin <span class="de-term" data-tr="Laplace transfer fonksiyonu: Dürtü yanıtı h(t)'nin Laplace dönüşümü">Laplace-Übertragungsfunktion</span> (Laplace Transfer Fonksiyonu) tanımını verir:</p>
      \[ H(p) = \int_{-\infty}^{\infty} h(t)\cdot e^{-pt}\,dt \qquad (2.4) \]
    </div>
    <div class="step-item" data-step-title="Adım 2: V03 F.21 Kettenschaltung (Seri Bağlı İki Sistem) — (2.5)">
      <p>İki LTI sistem arka arkaya (<span class="de-term" data-tr="Yük etkisi olmayan seri/kaskat bağlantı">rückwirkungsfreie Hintereinanderschaltung / Kettenschaltung</span>) bağlandığında dürtü yanıtları konvolüsyona girer: \(h_{\text{ges}}(t) = h_1(t) * h_2(t)\). Özfonksiyon yaklaşımıyla doğrudan görülür:</p>
      \[ g(t) = \left[s_{\text{E}}(t) * h_1(t)\right] * h_2(t) = \left[H_1(p)\cdot s_{\text{E}}(t)\right] * h_2(t) = H_1(p)\cdot H_2(p)\cdot s_{\text{E}}(t) \qquad (2.5) \]
      <p>Dolayısıyla bileşik sistemin transfer fonksiyonu \(H_{\text{ges}}(p) = H_1(p)\cdot H_2(p)\) olur:</p>
      \[ H_1(p)\cdot H_2(p) = \int_{-\infty}^{\infty} \left[h_1(t) * h_2(t)\right]\cdot e^{-pt}\,dt \]
    </div>
    <div class="step-item" data-step-title="Adım 3: Kettenschaltung (2.5) İçin TAM İntegral Yerine Koyma İspatı (Adım Atlamadan!)">
      <p>Sadece özfonksiyon sezgisiyle yetinmeyip doğrudan çift katlı integralle ispatlayalım:</p>
      <ol>
        <li><strong>Konvolüsyonun Laplace tanımını yaz:</strong>
          \[ \mathcal{L}_2\{h_1 * h_2\} = \int_{-\infty}^{\infty} \left[\int_{-\infty}^{\infty} h_1(\tau)\,h_2(t-\tau)\,d\tau\right] e^{-pt}\,dt \]</li>
        <li><strong>İntegral sırasını değiştir (ortak yakınsama bölgesinde Fubini):</strong>
          \[ = \int_{-\infty}^{\infty} h_1(\tau) \left[\int_{-\infty}^{\infty} h_2(t-\tau)\,e^{-pt}\,dt\right] d\tau \]</li>
        <li><strong>Değişken değiştirme:</strong> \(\theta = t - \tau \;\Longrightarrow\; t = \theta + \tau,\;\; dt = d\theta\) (burada \(\tau\) iç integral için sabittir!). Sınırlar \(t \in (-\infty,\infty)\) iken \(\theta \in (-\infty,\infty)\) kalır:
          \[ \int_{-\infty}^{\infty} h_2(\theta)\,e^{-p(\theta+\tau)}\,d\theta = e^{-p\tau}\underbrace{\int_{-\infty}^{\infty} h_2(\theta)\,e^{-p\theta}\,d\theta}_{H_2(p)} \]</li>
        <li><strong>\(H_2(p)\) sabitini dışarı çek:</strong>
          \[ \mathcal{L}_2\{h_1 * h_2\} = H_2(p)\cdot \underbrace{\int_{-\infty}^{\infty} h_1(\tau)\,e^{-p\tau}\,d\tau}_{H_1(p)} = H_1(p)\cdot H_2(p) \]</li>
      </ol>
      <p><strong>Altın Sonuç:</strong> Zaman alanındaki zorlu <span class="de-term" data-tr="Konvolüsyon">Faltung</span> işlemi, Laplace alanında sıradan cebirsel <strong>çarpıma (Multiplikation)</strong> dönüşür!</p>
    </div>
  </div>

  <!-- SVG: Eigenfunction e^(pt) + Kettenschaltung -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 220" width="700" height="208" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrL1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)"/>
        </marker>
      </defs>
      <!-- Left panel: damped complex eigenfunction -->
      <rect x="10" y="10" width="335" height="200" rx="10" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="177" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--rwth-blue)">Aperiodik Özfonksiyon: Re{e^(pt)} = e^(σt)cos(2πft), σ &lt; 0</text>
      <line x1="30" y1="125" x2="325" y2="125" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="90" y1="45" x2="90" y2="198" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="320" y="141" font-size="11.5" fill="var(--text-muted)">t</text>
      <text x="96" y="55" font-size="11.5" fill="var(--text-muted)">s_E(t)</text>
      <!-- Exponential envelope -->
      <path d="M 45,56 Q 90,72 150,95 T 315,121" fill="none" stroke="var(--accent-cyan)" stroke-width="1.6" stroke-dasharray="5,4"/>
      <path d="M 45,194 Q 90,178 150,155 T 315,129" fill="none" stroke="var(--accent-cyan)" stroke-width="1.6" stroke-dasharray="5,4"/>
      <!-- Damped cosine -->
      <path d="M 45,140 C 58,60 74,60 90,74 C 106,88 118,170 135,168 C 152,166 164,92 182,95 C 200,98 212,150 230,147 C 248,144 260,108 278,111 C 294,114 302,134 315,127" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <text x="230" y="66" font-size="11" font-weight="700" fill="var(--accent-cyan)">Zarf: ±e^(σt)</text>

      <!-- Right panel: Kettenschaltung -->
      <rect x="360" y="10" width="370" height="200" rx="10" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="545" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--rwth-blue)">V03 F.21 Kettenschaltung: Zaman vs Laplace</text>

      <!-- Top chain: Time domain -->
      <text x="380" y="65" font-size="12" font-weight="700" fill="var(--text)">Zeitbereich:</text>
      <text x="380" y="92" font-size="12.5" font-weight="700" fill="var(--text)">s(t)</text>
      <line x1="406" y1="88" x2="438" y2="88" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrL1)"/>
      <rect x="442" y="70" width="66" height="36" rx="6" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="475" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="var(--rwth-blue)">h₁(t)</text>
      <line x1="508" y1="88" x2="540" y2="88" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrL1)"/>
      <rect x="544" y="70" width="66" height="36" rx="6" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="577" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="var(--rwth-blue)">h₂(t)</text>
      <line x1="610" y1="88" x2="642" y2="88" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#arrL1)"/>
      <text x="647" y="92" font-size="12" font-weight="700" fill="var(--text)">s*(h₁*h₂)</text>

      <!-- Arrow down -->
      <text x="545" y="130" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">⇅ Laplace-Transformation (Faltung → Çarpma)</text>

      <!-- Bottom chain: Laplace domain -->
      <text x="380" y="152" font-size="12" font-weight="700" fill="var(--text)">Laplace-Bereich:</text>
      <text x="380" y="180" font-size="12.5" font-weight="700" fill="var(--text)">S(p)</text>
      <line x1="410" y1="176" x2="438" y2="176" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#arrL1)"/>
      <rect x="442" y="158" width="66" height="36" rx="6" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="475" y="181" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-cyan)">H₁(p)</text>
      <line x1="508" y1="176" x2="540" y2="176" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#arrL1)"/>
      <rect x="544" y="158" width="66" height="36" rx="6" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="577" y="181" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-cyan)">H₂(p)</text>
      <line x1="610" y1="176" x2="642" y2="176" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#arrL1)"/>
      <text x="647" y="180" font-size="12" font-weight="700" fill="var(--text)">H₁·H₂·S(p)</text>
    </svg>
    <div class="diagram-caption">V04 F.2 &amp; V03 F.21: Kompleks üs p = σ + j2πf sönümlü/artan sinyalleri temsil eder; seri bağlı sistemlerde dürtü yanıtı konvolüsyonu Laplace alanında sade çarpıma dönüşür.</div>
  </div>
</div>

<!-- 2. İKİ YANLI vs TEK YANLI LAPLACE + 3 TEMEL ÖRNEK & KB -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Zweiseitige (\(\mathcal{L}_2\)) vs Einseitige (\(\mathcal{L}_1\)) Laplace &amp; 3 Temel Örnek (KB)</div>
    </div>
    <span class="slide-badge">V03 F.22–28 • V04 F.4–10</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — İntegral Neden Yakınsamalı?:</strong> \(e^{-pt} = e^{-\sigma t}e^{-j2\pi f t}\) çekirdeğinde salınım kısmının mutlak değeri <strong>daima \(1\)'dir</strong> (\(|e^{-j2\pi f t}| = 1\)). İntegralin sonsuzda patlayıp patlamayacağını <em>yalnızca</em> \(\sigma = \operatorname{Re}\{p\}\) ile sinyalin büyüme hızı arasındaki çekişme belirler!
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4><span class="de-term" data-tr="İki yanlı (çift taraflı) Laplace dönüşümü: t = −∞'dan +∞'a kadar tüm zaman eksenini kapsar">Zweiseitige Laplace-Transformation</span> — (2.6)</h4>
      \[ s(t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} S(p) = \mathcal{L}_2\{s(t)\} = \int_{-\infty}^{\infty} s(t)\,e^{-pt}\,dt \qquad (2.6) \]
      <p>Sağ yanlı (kausal), sol yanlı (antikausal) ve iki yanlı tüm sinyaller için genel tanımdır. Tek bir rasyonel formülün hangi sinyale ait olduğunu ayırt etmek için <strong>KB şarttır!</strong></p>
    </div>
    <div class="formula-card">
      <h4><span class="de-term" data-tr="Tek yanlı Laplace dönüşümü: Yalnızca t ≥ 0 (nedensel) sinyaller için kullanılır">Einseitige Laplace-Transformation</span> — (2.7)</h4>
      \[ s(t) \stackrel{\mathcal{L}_1}{\longleftrightarrow} S(p) = \mathcal{L}_1\{s(t)\} = \int_{0}^{\infty} s(t)\,e^{-pt}\,dt \qquad (2.7) \]
      <p>Yalnızca \(t < 0\) için sıfır olan <strong>kausale Signale</strong> (nedensel sinyaller ve nedensel sistemlerin dürtü yanıtları) için geçerlidir.</p>
    </div>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Beispiel 1 (2.8): Sağ Yanlı (Kausal) Üstel Sinyal — e^(-bt)·ε(t)">
      <p>Verilen sinyal: \(s(t) = e^{-bt}\cdot \varepsilon(t)\). (Örnek: RC alçak geçiren filtrenin dürtü yanıtında \(b = \frac{1}{RC} > 0\) gerçeldir.) \(\varepsilon(t)\) nedeniyle \(t < 0\) kısmı sıfırdır:</p>
      \[ S(p) = \int_{0}^{\infty} e^{-bt}\,e^{-(\sigma + j2\pi f)t}\,dt = \lim_{T\to\infty} \int_{0}^{T} e^{-(b+\sigma + j2\pi f)t}\,dt = \lim_{T\to\infty}\left[-\frac{e^{-(b+\sigma)t}\cdot e^{-j2\pi f t}}{b+\sigma+j2\pi f}\right]_{0}^{T} \]
      <p>Üst sınır olan \(T \to \infty\) için \(\left|e^{-(b+\sigma)T} e^{-j2\pi f T}\right| = e^{-(\operatorname{Re}\{b\}+\sigma)T}\).</p>
      <ul>
        <li>Eğer \(\operatorname{Re}\{b\} + \sigma > 0\) ise üstel terim sıfıra gider: \(\lim_{T\to\infty} e^{-(\operatorname{Re}\{b\}+\sigma)T} = 0\).</li>
        <li>Eğer \(\operatorname{Re}\{b\} + \sigma \le 0\) ise integral <strong>yakınsamaz (diverdiert)</strong>!</li>
      </ul>
      <p>Alt sınır \(t = 0\)'da \(e^0 = 1\) gelir ve eksi işaretler birbirini götürür:</p>
      \[ S(p) = 0 - \left(-\frac{1}{b + \sigma + j2\pi f}\right) = \frac{1}{b + p}, \qquad \text{KB: } \operatorname{Re}\{p\} = \sigma > -\operatorname{Re}\{b\} \quad (\text{gerçel } b \text{ için } \sigma > -b) \qquad (2.8) \]
    </div>

    <div class="step-item" data-step-title="Beispiel 2 (2.9): Sol Yanlı (Antikausal) Üstel Sinyal — e^(-bt)·ε(-t)">
      <p>Verilen sinyal: \(s(t) = e^{-bt}\cdot \varepsilon(-t)\). Şimdi \(\varepsilon(-t)\) sadece \(t \le 0\) için \(1\)'dir (\(t > 0\) için sıfır):</p>
      \[ S(p) = \int_{-\infty}^{0} e^{-bt}\,e^{-(\sigma+j2\pi f)t}\,dt = \lim_{T\to -\infty} \left[-\frac{e^{-(b+\sigma)t}\cdot e^{-j2\pi f t}}{b+\sigma+j2\pi f}\right]_{T}^{0} \]
      <p><strong>İşaret Dikkat!</strong> Alt sınır için \(T = -M\) (\(M \to +\infty\)) yazalım. O zaman \(e^{-(b+\sigma)T} = e^{+(b+\sigma)M}\) olur! Bunun \(M \to +\infty\) iken sıfıra gitmesi için üssün katsayısı <strong>negatif</strong> olmalıdır:</p>
      \[ \lim_{M\to+\infty} e^{+(\operatorname{Re}\{b\}+\sigma)M} = 0 \;\Longleftrightarrow\; \operatorname{Re}\{b\} + \sigma < 0 \;\Longleftrightarrow\; \operatorname{Re}\{p\} < -\operatorname{Re}\{b\} \]
      <p>Üst sınır \(t=0\)'daki değer \(-\frac{1}{b+p}\), alt sınırdaki limit \(0\) olduğundan:</p>
      \[ S(p) = -\frac{1}{b + p} - 0 = -\frac{1}{b + p}, \qquad \text{KB: } \operatorname{Re}\{p\} < -\operatorname{Re}\{b\} \quad (\text{gerçel } b \text{ için } \sigma < -b) \qquad (2.9) \]
      <p><strong>Altın Kural (V04 F.8 Kullanımı):</strong> Eğer elimizde \(e^{+bt}\varepsilon(-t)\) varsa, \((2.9)\)'da \(b\) yerine \(-b\) yazarız: \(-\frac{1}{-b+p} = +\frac{1}{b-p}\), KB ise \(\operatorname{Re}\{p\} < +b\) olur!</p>
    </div>

    <div class="step-item" data-step-title="Beispiel 3 (2.10)–(2.12): İki Yanlı Sinyal — e^(-b|t|) ve KB Kesişimi">
      <p>Verilen sinyal: \(s(t) = e^{-b|t|}\). Mutlak değer \(t \ge 0\) için \(+t\), \(t < 0\) için \(-t\) olduğundan sinyali iki parçaya ayırırız:</p>
      \[ s(t) = e^{-b|t|} = \underbrace{e^{-bt}\cdot\varepsilon(t)}_{s_1(t)} + \underbrace{e^{+bt}\cdot\varepsilon(-t)}_{s_2(t)} \qquad (2.10) \]
      <p>Doğrusallık (<span class="de-term" data-tr="Üst üste bindirme / Süperpozisyon ilkesi">Superposition</span>) gereği her parçayı ayrı dönüştürüp toplarız:</p>
      \[ e^{-bt}\cdot\varepsilon(t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} \frac{1}{b+p} \;\; (\operatorname{Re}\{p\} > -b), \qquad e^{+bt}\cdot\varepsilon(-t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} \frac{1}{b-p} \;\; (\operatorname{Re}\{p\} < b) \qquad (2.11) \]
      \[ \Longrightarrow\; S(p) = \frac{1}{b+p} + \frac{1}{b-p} = \frac{(b-p) + (b+p)}{(b+p)(b-p)} = \frac{2b}{b^2 - p^2} \qquad (2.12) \]
      <p><strong>Toplam KB = Kesişim (<span class="de-term" data-tr="İki kümenin ortak kesişim bölgesi">Schnittmenge</span>):</strong> Hem \(S_1(p)\) hem de \(S_2(p)\) aynı anda yakınsamalıdır:</p>
      \[ \left(\operatorname{Re}\{p\} > -b\right) \;\text{ve}\; \left(\operatorname{Re}\{p\} < b\right) \;\Longrightarrow\; -b < \operatorname{Re}\{p\} < b \quad (\text{YALNIZCA } b > 0 \text{ için!}) \]
      <div class="trap-box">
        <strong>🚨 \(b \le 0\) Durumu (V04 F.9–10 Tuzak!):</strong>
        <ul>
          <li>\(b > 0\) ise: \(s(t) = e^{-b|t|}\) her iki yönde sıfıra söner, kutuplar \(-b < 0 < +b\) şeklinde ayrılır ve arada <strong>dikey bir şerit KB</strong> (\(-b < \sigma < b\)) doğar.</li>
          <li>\(b < 0\) (veya \(b = 0\)) ise: \(e^{-b|t|} = e^{|b||t|}\) her iki yönde \(+\infty\)'a patlar! \(\sigma > -b\) (sağda) ve \(\sigma < b\) (solda) bölgelerinin kesişimi <strong>boş kümedir (\(\emptyset\))</strong> — yani <strong>kein Konvergenzbereich (yakınsama bölgesi YOKTUR)!</strong></li>
        </ul>
      </div>
    </div>
  </div>

  <!-- SVG: Examples 1, 2, 3 KB plots & b>0 vs b<0 -->
  <div class="diagram-box">
    <svg viewBox="0 0 760 250" width="720" height="236" xmlns="http://www.w3.org/2000/svg">
      <!-- Panel A: Ex 1 RHP -->
      <rect x="8" y="8" width="178" height="234" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="97" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Örnek 1: e^(-bt)ε(t)</text>
      <rect x="65" y="42" width="110" height="150" fill="rgba(21,128,61,0.16)"/>
      <line x1="65" y1="42" x2="65" y2="192" stroke="var(--accent-green)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="20" y1="120" x2="175" y2="120" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="102" y1="40" x2="102" y2="198" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="65" y="117" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="54" y="135" font-size="11" font-weight="700" fill="var(--text)">−b</text>
      <text x="150" y="134" font-size="10.5" fill="var(--text-muted)">σ</text>
      <text x="107" y="52" font-size="10.5" fill="var(--text-muted)">j2πf</text>
      <text x="97" y="213" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-green)">Re{p} &gt; −b (Sağ)</text>
      <text x="97" y="230" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Kausal (b&gt;0 → Stabil)</text>

      <!-- Panel B: Ex 2 LHP -->
      <rect x="196" y="8" width="178" height="234" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="285" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Örnek 2: e^(-bt)ε(−t)</text>
      <rect x="208" y="42" width="52" height="150" fill="rgba(217,119,6,0.18)"/>
      <line x1="260" y1="42" x2="260" y2="192" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="206" y1="120" x2="364" y2="120" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="300" y1="40" x2="300" y2="198" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="260" y="117" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="249" y="135" font-size="11" font-weight="700" fill="var(--text)">−b</text>
      <text x="342" y="134" font-size="10.5" fill="var(--text-muted)">σ</text>
      <text x="305" y="52" font-size="10.5" fill="var(--text-muted)">j2πf</text>
      <text x="285" y="213" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-amber)">Re{p} &lt; −b (Sol)</text>
      <text x="285" y="230" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Antikausal (b&gt;0 → σ=0 dışı!)</text>

      <!-- Panel C: Ex 3 Strip -->
      <rect x="384" y="8" width="178" height="234" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="473" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Örnek 3: e^(-b|t|), b&gt;0</text>
      <rect x="436" y="42" width="74" height="150" fill="rgba(0,152,161,0.18)"/>
      <line x1="436" y1="42" x2="436" y2="192" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="510" y1="42" x2="510" y2="192" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="394" y1="120" x2="552" y2="120" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="473" y1="40" x2="473" y2="198" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="436" y="117" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="510" y="117" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="424" y="135" font-size="11" font-weight="700" fill="var(--text)">−b</text>
      <text x="513" y="135" font-size="11" font-weight="700" fill="var(--text)">+b</text>
      <text x="473" y="213" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-cyan)">−b &lt; Re{p} &lt; b (Şerit)</text>
      <text x="473" y="230" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">b &gt; 0 için jω ekseni içerde!</text>

      <!-- Panel D: b>0 vs b<0 time domain -->
      <rect x="572" y="8" width="180" height="234" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="662" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">V04 F.10: Zaman Yorumu</text>
      <!-- Top: b>0 -->
      <line x1="588" y1="108" x2="736" y2="108" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="662" y1="44" x2="662" y2="115" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M 594,104 Q 638,98 662,56 Q 686,98 730,104" fill="none" stroke="var(--accent-green)" stroke-width="2.2"/>
      <text x="712" y="64" font-size="11" font-weight="800" fill="var(--accent-green)">b &gt; 0 ✓</text>
      <text x="662" y="124" text-anchor="middle" font-size="10" fill="var(--text-muted)">İki uç söner → KB var</text>
      <!-- Bottom: b<0 -->
      <line x1="588" y1="208" x2="736" y2="208" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="662" y1="142" x2="662" y2="215" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M 598,144 Q 630,192 662,192 Q 694,192 726,144" fill="none" stroke="var(--accent-red)" stroke-width="2.2"/>
      <text x="712" y="160" font-size="11" font-weight="800" fill="var(--accent-red)">b &lt; 0 ✗</text>
      <text x="662" y="228" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">Patlar → KB = ∅!</text>
    </svg>
    <div class="diagram-caption">V04 F.7, F.9 &amp; F.10: Sağ yanlı sinyallerin KB'si sağa, sol yanlıların sola, iki yanlıların şerit halinde açılır; b ≤ 0 iken kesişim boş kümedir.</div>
  </div>
</div>

<!-- 3. ÖRNEK 4, POL-/NULLSTELLEN, PRODUKTFORM & 7 KB KURALI -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Örnek 4 (Üst Üste Bindirme), Pol-/Nullstellen, Produktform, 7 KB Kuralı &amp; BIBO</div>
    </div>
    <span class="slide-badge">V03 F.29–36 • V04 F.11–18</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Kutuplar ve Sıfırlar Nedir?:</strong> Kesirli bir transfer fonksiyonunda <strong>paydayı sıfırlayan \(p\) değerleri (<span class="de-term" data-tr="Kutup noktaları: S(p) veya H(p)'yi sonsuza götüren payda kökleri">Polstellen</span>, ×)</strong> sistemin/sinyalin içinde <em>gerçekten var olan</em> doğal üstel/salınımlı özfonksiyon modlarını belirler! <strong>Payı sıfırlayan \(p\) değerleri (<span class="de-term" data-tr="Sıfır noktaları: H(p)'yi sıfıra götüren pay kökleri">Nullstellen</span>, ○)</strong> ise o modların yalnızca ağırlıklarını (genlik ve fazlarını) ayarlar — \(e^{p_{\text{N}} t}\) modunun sinyal içinde var olduğu anlamına gelmez!
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Euler Formülü ile Bileşenlere Ayırma — (2.13)">
      <p>V04 F.11–14'teki klasik sınav örneğini sıfırdan çözelim:</p>
      \[ s(t) = e^{-2t}\cdot\varepsilon(t) + e^{-t}\cdot\cos(3t)\cdot\varepsilon(t) \]
      <p>Kosinüsü Euler formülü \(\cos(3t) = \frac{1}{2}\left[e^{j3t} + e^{-j3t}\right]\) ile açalım:</p>
      \[ s(t) = e^{-2t}\cdot\varepsilon(t) + e^{-t}\cdot\frac{1}{2}\left[e^{j3t} + e^{-j3t}\right]\cdot\varepsilon(t) = e^{-2t}\varepsilon(t) + \frac{1}{2}e^{-(1-3j)t}\varepsilon(t) + \frac{1}{2}e^{-(1+3j)t}\varepsilon(t) \]
      <p>Her terime (2.8) formülünü (\(e^{-bt}\varepsilon(t) \leftrightarrow \frac{1}{p+b}\), KB: \(\operatorname{Re}\{p\} > -\operatorname{Re}\{b\}\)) uygulayalım:</p>
      <ul>
        <li>1. terim (\(b_1 = 2\)): \(\dfrac{1}{p+2}\), &nbsp; KB\(_1\): \(\operatorname{Re}\{p\} > -2\)</li>
        <li>2. terim (\(b_2 = 1 - 3j\)): \(\dfrac{1/2}{p+(1-3j)}\), &nbsp; KB\(_2\): \(\operatorname{Re}\{p\} > -\operatorname{Re}\{1-3j\} = -1\)</li>
        <li>3. terim (\(b_3 = 1 + 3j\)): \(\dfrac{1/2}{p+(1+3j)}\), &nbsp; KB\(_3\): \(\operatorname{Re}\{p\} > -\operatorname{Re}\{1+3j\} = -1\)</li>
      </ul>
      \[ S(p) = \frac{1}{p+2} + \frac{1/2}{p+(1-3j)} + \frac{1/2}{p+(1+3j)} \qquad (2.13) \]
    </div>
    <div class="step-item" data-step-title="Adım 2: Ortak Payda &amp; Rasyonel Kesre İndirgeme — (2.14)">
      <p>Önce eşlenik karmaşık çiftin paydasını birleştirelim (\((A-B)(A+B) = A^2 - B^2\) ve \(j^2 = -1\)):</p>
      \[ \frac{1/2}{p+1-3j} + \frac{1/2}{p+1+3j} = \frac{1}{2}\cdot\frac{(p+1+3j) + (p+1-3j)}{(p+1)^2 - (3j)^2} = \frac{1}{2}\cdot\frac{2p+2}{(p^2+2p+1) + 9} = \frac{p+1}{p^2+2p+10} \]
      <p>Şimdi bunu ilk terimle toplayalım:</p>
      \[ S(p) = \frac{1}{p+2} + \frac{p+1}{p^2+2p+10} = \frac{(p^2+2p+10) + (p+1)(p+2)}{(p^2+2p+10)(p+2)} \]
      \[ (p+1)(p+2) = p^2 + 3p + 2 \;\Longrightarrow\; S(p) = \frac{2p^2 + 5p + 12}{(p^2 + 2p + 10)\cdot (p + 2)} \qquad (2.14) \]
    </div>
    <div class="step-item" data-step-title="Adım 3: Kutuplar (Polstellen), Sıfırlar (Nullstellen), H₀ ve Ürün Formu — (2.15)">
      <p><strong>1) <span class="de-term" data-tr="Pay polinomunun kökleri (sıfır noktaları)">Nullstellen des Zählerpolynoms</span> (\(2p^2 + 5p + 12 = 0\)):</strong> abc-formülüyle (veya \(2\)'ye bölüp \(p^2 + \frac{5}{2}p + 6 = 0\) yazarak pq-formülüyle \(-\frac{5}{4} \pm \sqrt{(\frac{5}{4})^2 - 6}\)):</p>
      \[ p_{\text{N},1/2} = \frac{-5 \pm \sqrt{5^2 - 4\cdot 2\cdot 12}}{2\cdot 2} = \frac{-5 \pm \sqrt{25 - 96}}{4} = \frac{-5 \pm \sqrt{-71}}{4} = -\frac{5}{4} \pm \frac{\sqrt{71}}{4}j \approx -1{,}25 \pm 2{,}11j \]
      <p><strong>2) <span class="de-term" data-tr="Payda polinomunun kökleri (kutup noktaları)">Polstellen des Nennerpolynoms</span>:</strong> \((p^2+2p+10)(p+2) = 0\):</p>
      \[ p_{\text{P},1} = -2 \;\; (\text{gerçel}), \qquad p_{\text{P},2/3} = \frac{-2 \pm \sqrt{4-40}}{2} = -1 \pm 3j \;\; (\text{eşlenik karmaşık çift!}) \]
      <p><strong>3) Katsayı \(H_0\) ve <span class="de-term" data-tr="Kutup-sıfır çarpanlarına ayrılmış ürün formu">Produktform</span> (2.15):</strong> Payın en yüksek terim katsayısı \(2\), paydanınki \(1\cdot 1 = 1\) olduğu için \(H_0 = 2\)'dir (\(m=Q=2\) sıfır, \(n=P=3\) kutup):</p>
      \[ H(p) = \frac{2p^2 + 5p + 12}{(p^2+2p+10)(p+2)} = \frac{2\left[p - \left(-\frac{5}{4}+\frac{\sqrt{71}}{4}j\right)\right]\left[p - \left(-\frac{5}{4}-\frac{\sqrt{71}}{4}j\right)\right]}{(p+2)\left[p - (-1+3j)\right]\left[p - (-1-3j)\right]} \]
      \[ \text{Genel Produktform:} \qquad H(p) = H_0\,\frac{\prod_{q=1}^{Q} (p - p_{\text{N},q})}{\prod_{r=1}^{P} (p - p_{\text{P},r})} = A_0 + \sum_{i=1}^{P} \frac{A_i}{p - p_{\text{P},i}} \qquad (2.15)/(2.30) \]
      <p><strong>4) Toplam Konvergenzbereich (KB):</strong> \((\operatorname{Re}\{p\} > -2)\) ve \((\operatorname{Re}\{p\} > -1)\) bölgelerinin kesişimi \(\Longrightarrow\; \mathbf{\operatorname{Re}\{p\} > -1}\) (en sağdaki kutup olan \(-1\pm 3j\)'nin sağ tarafı!).</p>
    </div>
  </div>

  <div class="casio-tip">
    <strong>🧮 Casio fx-991ES Plus 2nd Edition Kısayolu (Örnek 4 Sıfır &amp; Kutup Bulma):</strong>
    <code>MODE</code> \(\to\) <code>5</code> (EQN) \(\to\) <code>3</code> (\(aX^2 + bX + c = 0\)):<br>
    • Pay \(2p^2 + 5p + 12 = 0\) için \(a=2,\; b=5,\; c=12\) gir \(\to\) Ekranda direkt \(X_1 = -\frac{5}{4} + \frac{\sqrt{71}}{4}i\) ve \(X_2 = -\frac{5}{4} - \frac{\sqrt{71}}{4}i\) çıkar!<br>
    • Payda \(p^2 + 2p + 10 = 0\) için \(a=1,\; b=2,\; c=10\) gir \(\to\) \(X_1 = -1 + 3i,\; X_2 = -1 - 3i\). Sınav kâğıdına yazarken Casio'daki <code>i</code> yerine mutlaka <strong>\(j\)</strong> yaz!
  </div>

  <!-- SVG: Ex 4 Pole-Zero Plot -->
  <div class="diagram-box">
    <svg viewBox="0 0 600 265" width="570" height="252" xmlns="http://www.w3.org/2000/svg">
      <!-- Shaded ROC sigma > -1 -->
      <rect x="270" y="20" width="290" height="225" fill="rgba(21,128,61,0.14)"/>
      <!-- ROC dashed line at sigma = -1 -->
      <line x1="270" y1="20" x2="270" y2="245" stroke="var(--accent-green)" stroke-width="2.2" stroke-dasharray="6,4"/>
      <!-- Axes -->
      <line x1="60" y1="132" x2="565" y2="132" stroke="var(--text-muted)" stroke-width="1.6"/>
      <line x1="330" y1="16" x2="330" y2="250" stroke="var(--text-muted)" stroke-width="1.6"/>
      <text x="546" y="148" font-size="12" font-weight="700" fill="var(--text)">Re{p} = σ</text>
      <text x="338" y="28" font-size="12" font-weight="700" fill="var(--text)">Im{p} = j2πf</text>
      <!-- Ticks -->
      <text x="210" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">−2</text>
      <text x="274" y="148" text-anchor="start" font-size="11.5" font-weight="700" fill="var(--accent-green)">−1</text>
      <text x="336" y="148" font-size="11" fill="var(--text-muted)">0</text>
      <!-- Poles: x=-2 (210,132), x=-1±3j (270, 42) and (270, 222) -->
      <text x="210" y="137" text-anchor="middle" font-size="17" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="270" y="47" text-anchor="middle" font-size="17" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="270" y="227" text-anchor="middle" font-size="17" font-weight="800" fill="var(--rwth-blue)">×</text>
      <!-- Zeros: x=-1.25 (255), y=±2.11j (132 ∓ 63 => 69 and 195) -->
      <circle cx="255" cy="69" r="5.5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.4"/>
      <circle cx="255" cy="195" r="5.5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.4"/>
      <!-- Labels -->
      <rect x="365" y="40" width="90" height="28" rx="6" fill="var(--surface)" stroke="var(--border)"/>
      <text x="410" y="59" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">H₀ = 2</text>
      <text x="115" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-red)">Sıfırlar p_N,1/2 = −5/4 ± j√71/4</text>
      <line x1="205" y1="67" x2="246" y2="69" stroke="var(--accent-red)" stroke-width="1.3"/>
      <text x="122" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">Kutup p_P,1 = −2</text>
      <line x1="175" y1="170" x2="205" y2="140" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="122" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">Kutuplar p_P,2/3 = −1 ± 3j</text>
      <line x1="200" y1="221" x2="262" y2="221" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="445" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">KB: Re{p} &gt; −1</text>
      <text x="445" y="120" text-anchor="middle" font-size="11" fill="var(--accent-green)">(jω ekseni içeride ✓)</text>
    </svg>
    <div class="diagram-caption">V04 F.13 Örnek 4: Gerçel katsayılı sinyallerde karmaşık kutup ve sıfırlar daima eşlenik çift (konjugiert-komplexe Paare) halinde oluşur; KB en sağdaki kutubun sağındadır.</div>
  </div>

  <!-- 7 KB RULES + INFINITY + BIBO -->
  <h3>V04 F.16–17: Konvergenzbereich'in 7 Altın Kuralı, Sonsuzdaki Kutup/Sıfırlar &amp; BIBO-Stabilität</h3>
  <div class="formula-card">
    <ol>
      <li><strong>Kutup Yasağı:</strong> Kutup noktaları (<span class="de-term" data-tr="Kutup noktaları">Polstellen</span>) <strong>ASLA</strong> Konvergenzbereich (KB) içinde bulunmaz (çünkü \(H(p) \to \infty\)).</li>
      <li><strong>Sağ Yanlı (Kausal) Sinyaller:</strong> KB, en sağdaki (en büyük \(\sigma_{\text{P}}\)'ye sahip) kutbun <strong>sağındaki yarı düzlemdir</strong>: \(\operatorname{Re}\{p\} > \max \operatorname{Re}\{p_{\text{P},r}\}\).</li>
      <li><strong>Sol Yanlı (Antikausal) Sinyaller:</strong> KB, en soldaki (en küçük \(\sigma_{\text{P}}\)'ye sahip) kutbun <strong>solundaki yarı düzlemdir</strong>: \(\operatorname{Re}\{p\} < \min \operatorname{Re}\{p_{\text{P},r}\}\).</li>
      <li><strong>İki Yanlı (<span class="de-term" data-tr="Zweiseitig / Beidseitig">Zweiseitige</span>) Sinyaller:</strong> KB, iki kutup sınırı arasında kalan <strong>dikey şerittir</strong> (\(\sigma_L < \operatorname{Re}\{p\} < \sigma_R\)).</li>
      <li><strong>Geometrik Şekil:</strong> KB daima tek parça kapalı/bağlantılı (<em>zusammenhängend</em>; ders slaytında <em>geschlossen</em>) bir bölgedir; sınırları <strong>sanal eksene paralel</strong> dikey doğrulardır ve \(j2\pi f\) yönünde <strong>sınırsızdır</strong>.</li>
      <li><strong>Süperpozisyon Kuralı:</strong> Sinyaller toplandığında toplam KB, bileşen KB'lerinin <strong>kesişimidir (Schnittmenge)</strong>. Kesişim boşsa (\(\emptyset\)), Laplace dönüşümü yoktur.</li>
      <li><strong>Sonsuzdaki Kutuplar ve Sıfırlar (<span class="de-term" data-tr="Sonsuzda kutup / sıfır">Pole/Nullstellen im Unendlichen</span>):</strong>
        <ul>
          <li>\(H(p) = p + 1\) veya \(H(p) = p^2\): Sonlu hiç kutup yoktur; <strong>kutup(lar) sonsuzdadır</strong> (\(p^2\) için sonsuzda 2. kat kutup). Sonlu kutup olmadığı için bu fonksiyonların KB'si <strong>tüm \(p\)-düzlemini</strong> kapsayabilir!</li>
          <li>\(H(p) = \frac{1}{1+pRC}\) (RC-Tiefpass, \(b = \frac{1}{RC}, H_0 = b\)): Payda derecesi \(1 >\) pay derecesi \(0\) olduğu için sonlu sıfır yoktur, <strong>\(p \to \infty\) noktasında 1 adet sıfır</strong> bulunur!</li>
        </ul>
      </li>
    </ol>
  </div>

  <div class="callout success">
    <div class="callout-title">✅ \(p\)-Düzleminde BIBO-Stabilität (Kararlılık) Kriteri (V04 F.17)</div>
    <ul>
      <li><strong>Genel LTI Sistemler İçin:</strong> Bir sistemin <strong>BIBO-stabil</strong> olması için gerek ve yeter koşul, <strong>Konvergenzbereich (KB)'in sanal ekseni (\(\operatorname{Re}\{p\} = \sigma = 0\), yani \(j2\pi f\)-eksenini) İÇERMESİDİR!</strong> (Çünkü ancak \(\sigma = 0\) KB içinde ise sağ/sol sinyaller \(t \to \pm\infty\) giderken sıfıra söner ve Fourier frekans yanıtı \(H(j2\pi f)\) mevcuttur.)</li>
      <li><strong>Kausal (Nedensel) LTI Sistemler İçin:</strong> KB en sağdaki kutbun sağında olduğundan, \(\sigma = 0\)'ın KB içinde kalması için <strong>TÜM kutuplar kesinlikle açık sol yarı düzlemde (\(\operatorname{Re}\{p_{\text{P},r}\} < 0\)) olmalıdır!</strong></li>
      <li><strong>Dikkat!</strong> İntegratör \(H(p) = \frac{1}{p}\) için kutup tam sanal eksen üzerinde (\(p_{\text{P}} = 0\)) yer alır ve KB \(\sigma > 0\) olduğundan \(\sigma = 0\)'ı içermez \(\Rightarrow\) <strong>İntegratör BIBO-instabildir!</strong></li>
    </ul>
  </div>

  <h3>🧪 Lab 4: İnteraktif Laplace \(p\)-Düzlemi &amp; Konvergenzbereich Laboratuvarı</h3>
  <p>Aşağıdaki canlı laboratuvarda Eindeutigkeit'in 4 durumunu, Örnek 1'i ve Örnek 4'ü seçerek \(p\)-düzlemindeki kutup/sıfır yerleşimini, KB şeridini, sanal eksen (\(\sigma = 0\)) kararlılık testini ve zaman sinyalini canlı incele:</p>
  <div id="lab-laplace-roc" class="lab-mount"></div>

  <details class="sol-box">
    <summary>📝 Hızlı Sınav Alıştırması: \(s(t) = 3e^{-4t}\varepsilon(t) - e^{+2t}\varepsilon(-t)\) İçin \(S(p)\), KB ve BIBO Kontrolü</summary>
    <div class="sol-body">
      <ol>
        <li>1. terim (sağ yanlı, \(b_1 = 4\)): \(\dfrac{3}{p+4}\), &nbsp; KB\(_1\): \(\operatorname{Re}\{p\} > -4\).</li>
        <li>2. terim (sol yanlı, \(b_2 = -2\) alıp önüne \(-\) koy): \((2.9)\)'dan \(-e^{+2t}\varepsilon(-t) \leftrightarrow -\left(-\dfrac{1}{p-2}\right) = +\dfrac{1}{p-2}\), &nbsp; KB\(_2\): \(\operatorname{Re}\{p\} < +2\).</li>
        <li><strong>Toplam:</strong> \(S(p) = \dfrac{3}{p+4} + \dfrac{1}{p-2} = \dfrac{4p - 2}{(p+4)(p-2)}\). Sıfır \(p_{\text{N}} = 0{,}5\), Kutuplar \(p_{\text{P},1}=-4,\; p_{\text{P},2}=+2\), \(H_0 = 4\).</li>
        <li><strong>KB &amp; BIBO:</strong> \(-4 < \operatorname{Re}\{p\} < 2\). Sanal eksen \(\sigma = 0\) bu şeridin içinde olduğu için sinyal iki yönde de sıfıra söner (bu dürtü yanıtına sahip bir sistem <strong>BIBO-stabildir ✓</strong>)!</li>
      </ol>
    </div>
  </details>

  <div style="margin-top:18px;display:flex;justify-content:flex-end">
    <button class="done-toggle" data-done="sec-et3-v03v04-laplace">☐ Tamamlandı İşaretle</button>
  </div>
</div>

<!-- ============================================================================
   ET3 — V03 F.37–42 & V04 F.19–24: EINDEUTIGKEIT (4 DURUM), INVERSE, TÜREV/İNTEGRAL
============================================================================ -->
`;

window.SECTIONS['sec-et3-v04-eindeutig'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 V03 F.37–42 &amp; V04 F.19–24</span>
    <span class="hero-tag">⚖️ Eindeutigkeit (4 Durum)</span>
    <span class="hero-tag">🔄 Rücktransformation &amp; Kısmi İntegrasyon</span>
  </div>
  <h1>V04B: Eindeutigkeit (Tekillik — 4 Durum) &amp; Türev/İntegral Teoremleri</h1>
  <p>Aynı \(S(p)\) formülünden <strong>3 tamamen farklı zaman sinyali</strong> çıkabileceğini (ve 4. ihtimalde sinyalin hiç var olmadığını!) gösteren efsanevi sınav konusu <span class="de-term" data-tr="Tekillik: Bir Laplace dönüşümünün tek bir zaman sinyaline karşılık gelip gelmemesi">Eindeutigkeit</span>, ters dönüşüm integrali ve türev/integral teoremlerinin adım adım ispatları.</p>
</div>

<!-- 1. EINDEUTIGKEIT (4 DURUM) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Eindeutigkeit: Aynı \(S(p)\), Farklı KB'lerle 4 Durum — (2.16)</div>
    </div>
    <span class="slide-badge">V03 F.37–40 • V04 F.19–22</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi:</strong> Tek bir kutba sahip \(\frac{1}{p+b}\) ifadesine bakın:
    <ul>
      <li>\(e^{-bt}\varepsilon(t) \leftrightarrow +\frac{1}{p+b}\) (KB: <strong>Sağda</strong>, \(\sigma > -b\))</li>
      <li>\(-e^{-bt}\varepsilon(-t) \leftrightarrow +\frac{1}{p+b}\) (KB: <strong>Solda</strong>, \(\sigma < -b\)) — yani \(+\frac{1}{p+b} \leftrightarrow -e^{-bt}\varepsilon(-t)\)!</li>
    </ul>
    Yani KB belirtilmeden yazılan bir \(\frac{1}{p+b}\) terimi <em>hem sağ yanlı hem de sol yanlı</em> okunabilir! Elimizde 2 kutup varsa her kutup için Sağ (R) veya Sol (L) seçebildiğimizden \(2 \times 2 = 4\) farklı senaryo doğar!
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: S(p) İfadesinin Partialbruchzerlegung (PBZ) ile Ayrıştırılması — (2.16)">
      <p>V04 F.19–21'deki temel örneğimizi ele alalım (kutuplar \(p_{\text{P},1} = -1\) ve \(p_{\text{P},2} = -2\)):</p>
      \[ S(p) = \frac{1}{(p+1)(p+2)} = \frac{A_1}{p+1} + \frac{A_2}{p+2} \]
      <p><strong>Zuhaltemethode (Kapatma Yöntemi) ile katsayılar:</strong></p>
      \[ A_1 = \left.\frac{1}{p+2}\right|_{p=-1} = \frac{1}{-1+2} = +1, \qquad A_2 = \left.\frac{1}{p+1}\right|_{p=-2} = \frac{1}{-2+1} = -1 \]
      \[ \Longrightarrow\; S(p) = \frac{1}{p+1} - \frac{1}{p+2} \qquad (2.16) \]
    </div>
    <div class="step-item" data-step-title="Adım 2: Durum 1 (Fall R/R — Rechts/Rechts, Kausal)">
      <p>Her iki terimi de <strong>sağ yanlı (kausal)</strong> olarak seçelim: \(e^{-bt}\varepsilon(t) \leftrightarrow \frac{1}{b+p}\) (\(\sigma > -b\)).</p>
      <ul>
        <li>\(\frac{1}{p+1} \leftrightarrow e^{-t}\varepsilon(t)\), &nbsp; KB\(_1\): \(\sigma > -1\)</li>
        <li>\(-\frac{1}{p+2} \leftrightarrow -e^{-2t}\varepsilon(t)\), &nbsp; KB\(_2\): \(\sigma > -2\)</li>
      </ul>
      <p>Kesişim KB: \((\sigma > -1) \text{ ve } (\sigma > -2) \implies \mathbf{\sigma > -1}\).</p>
      \[ s_{\text{R/R}}(t) = \left(e^{-t} - e^{-2t}\right)\cdot\varepsilon(t) \]
      <p>KB sanal ekseni (\(\sigma = 0\)) <strong>içerdiği için</strong> bu sinyal sınırlıdır / bu sistem <strong>BIBO-stabildir!</strong></p>
    </div>
    <div class="step-item" data-step-title="Adım 3: Durum 2 (Fall L/L — Links/Links, Antikausal)">
      <p>Her iki terimi de <strong>sol yanlı (antikausal)</strong> seçelim: \(e^{-bt}\varepsilon(-t) \leftrightarrow -\frac{1}{b+p} \;\Longleftrightarrow\; +\frac{1}{b+p} \leftrightarrow -e^{-bt}\varepsilon(-t)\) (\(\sigma < -b\)).</p>
      <ul>
        <li>\(+\frac{1}{p+1} \leftrightarrow -e^{-t}\varepsilon(-t)\), &nbsp; KB\(_1\): \(\sigma < -1\)</li>
        <li>\(-\frac{1}{p+2} \leftrightarrow +e^{-2t}\varepsilon(-t)\), &nbsp; KB\(_2\): \(\sigma < -2\)</li>
      </ul>
      <p>Kesişim KB: \((\sigma < -1) \text{ ve } (\sigma < -2) \implies \mathbf{\sigma < -2}\).</p>
      \[ s_{\text{L/L}}(t) = -\left(e^{-t} - e^{-2t}\right)\cdot\varepsilon(-t) = \left(-e^{-t} + e^{-2t}\right)\cdot\varepsilon(-t) \]
      <p>KB \(\sigma = 0\)'ı <strong>içermediği için</strong> kararsızdır (\(t \to -\infty\) iken \(e^{-2t} \to +\infty\) büyür).</p>
    </div>
    <div class="step-item" data-step-title="Adım 4: Durum 3 (Fall L/R — Links/Rechts, Zweiseitig) &amp; Durum 4 (Fall R/L)">
      <p><strong>Durum 3 (Fall L/R — Zweiseitig / İki Yanlı):</strong> İlk kutbu (\(-1\)) <strong>sol yanlı</strong>, ikinci kutbu (\(-2\)) <strong>sağ yanlı</strong> seçelim:</p>
      <ul>
        <li>\(+\frac{1}{p+1} \leftrightarrow -e^{-t}\varepsilon(-t)\), &nbsp; KB\(_1\): \(\sigma < -1\)</li>
        <li>\(-\frac{1}{p+2} \leftrightarrow -e^{-2t}\varepsilon(t)\), &nbsp; KB\(_2\): \(\sigma > -2\)</li>
      </ul>
      <p>Kesişim KB: <strong>\(-2 < \sigma < -1\)</strong> (iki kutup arasında dikey şerit!). Sinyal:</p>
      \[ s_{\text{L/R}}(t) = -e^{-t}\cdot\varepsilon(-t) - e^{-2t}\cdot\varepsilon(t) \]
      <p>Şerit \(\sigma = 0\)'ı içermediği için bu da <strong>instabildir</strong> (\(t \to -\infty\)'da \(-e^{-t} \to -\infty\)).</p>
      <p><strong>Durum 4 (Fall R/L — Rechts/Links):</strong> İlk kutup için sağ (\(\sigma > -1\)), ikinci kutup için sol (\(\sigma < -2\)) istenirse:</p>
      \[ (\sigma > -1) \text{ ile } (\sigma < -2) \text{ kesişimi } = \emptyset \;\Longrightarrow\; \textbf{Signal existiert nicht! (Sinyal YOKTUR!)} \]
    </div>
  </div>

  <!-- Complete Table of 4 Cases -->
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Durum (Fall)</th>
          <th>KB (ROC)</th>
          <th>Zaman Sinyali \(s(t)\)</th>
          <th>Sinyal Tipi</th>
          <th>\(\sigma=0\) KB'de mi? (Stabil?)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>R/R</strong> (b)</td>
          <td>\(\sigma > -1\)</td>
          <td>\((e^{-t} - e^{-2t})\varepsilon(t)\)</td>
          <td>Rechtsseitig (Kausal)</td>
          <td><strong>Evet ✓</strong> (BIBO-Stabil)</td>
        </tr>
        <tr>
          <td><strong>L/L</strong> (c)</td>
          <td>\(\sigma < -2\)</td>
          <td>\((-e^{-t} + e^{-2t})\varepsilon(-t)\)</td>
          <td>Linksseitig (Antikausal)</td>
          <td>Hayır ✗ (Instabil)</td>
        </tr>
        <tr>
          <td><strong>L/R</strong> (d)</td>
          <td>\(-2 < \sigma < -1\)</td>
          <td>\(-e^{-t}\varepsilon(-t) - e^{-2t}\varepsilon(t)\)</td>
          <td>Zweiseitig (İki yanlı)</td>
          <td>Hayır ✗ (Instabil)</td>
        </tr>
        <tr>
          <td><strong>R/L</strong> (a)</td>
          <td>\(\emptyset\) (Boş Küme)</td>
          <td><strong>Signal existiert nicht!</strong></td>
          <td>—</td>
          <td>Tanımsız (KB yok!)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- 4-Panel SVG matching V04 F.19-22 -->
  <div class="diagram-box">
    <svg viewBox="0 0 760 280" width="720" height="265" xmlns="http://www.w3.org/2000/svg">
      <!-- Panel (a) R/L Empty -->
      <rect x="8" y="8" width="178" height="264" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="97" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">(a) R/L: Signal existiert nicht</text>
      <line x1="22" y1="88" x2="170" y2="88" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="138" y1="38" x2="138" y2="140" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="78" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="108" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="76" y="106" text-anchor="middle" font-size="10.5" fill="var(--text)">−2</text>
      <text x="108" y="106" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="97" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-red)">KB = (σ &gt; −1) ∩ (σ &lt; −2) = ∅</text>
      <text x="97" y="218" text-anchor="middle" font-size="24" font-weight="800" fill="var(--accent-red)">∅</text>
      <text x="97" y="250" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Ortak yakınsama bölgesi yok!</text>

      <!-- Panel (b) R/R -->
      <rect x="196" y="8" width="178" height="264" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="285" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">(b) R/R: σ &gt; −1 (Kausal)</text>
      <rect x="296" y="38" width="66" height="102" fill="rgba(21,128,61,0.16)"/>
      <line x1="296" y1="38" x2="296" y2="140" stroke="var(--accent-green)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="210" y1="88" x2="362" y2="88" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="326" y1="38" x2="326" y2="140" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="266" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="296" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="264" y="106" text-anchor="middle" font-size="10.5" fill="var(--text)">−2</text>
      <text x="296" y="106" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <!-- Mini time waveform R/R -->
      <line x1="214" y1="220" x2="358" y2="220" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="265" y1="165" x2="265" y2="250" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M 218,220 L 265,220 C 276,184 295,186 354,217" fill="none" stroke="var(--accent-green)" stroke-width="2.4"/>
      <text x="285" y="262" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">s(t)=(e^(−t)−e^(−2t))ε(t)</text>

      <!-- Panel (c) L/L -->
      <rect x="384" y="8" width="178" height="264" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="473" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-amber)">(c) L/L: σ &lt; −2 (Antikausal)</text>
      <rect x="398" y="38" width="56" height="102" fill="rgba(217,119,6,0.18)"/>
      <line x1="454" y1="38" x2="454" y2="140" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="398" y1="88" x2="550" y2="88" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="514" y1="38" x2="514" y2="140" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="454" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="484" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="452" y="106" text-anchor="middle" font-size="10.5" fill="var(--text)">−2</text>
      <text x="484" y="106" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <!-- Mini time waveform L/L -->
      <line x1="402" y1="228" x2="546" y2="228" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="490" y1="165" x2="490" y2="245" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M 410,165 Q 445,216 490,228 L 542,228" fill="none" stroke="var(--accent-amber)" stroke-width="2.4"/>
      <text x="473" y="262" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">s(t)=(−e^(−t)+e^(−2t))ε(−t)</text>

      <!-- Panel (d) L/R -->
      <rect x="572" y="8" width="180" height="264" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="662" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">(d) L/R: −2 &lt; σ &lt; −1 (İki Yanlı)</text>
      <rect x="642" y="38" width="30" height="102" fill="rgba(0,152,161,0.22)"/>
      <line x1="642" y1="38" x2="642" y2="140" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="672" y1="38" x2="672" y2="140" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="586" y1="88" x2="738" y2="88" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="702" y1="38" x2="702" y2="140" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="642" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="672" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">×</text>
      <text x="640" y="106" text-anchor="middle" font-size="10.5" fill="var(--text)">−2</text>
      <text x="672" y="106" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <!-- Mini time waveform L/R -->
      <line x1="590" y1="184" x2="734" y2="184" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="662" y1="165" x2="662" y2="245" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M 605,244 Q 635,226 662,212 Q 690,192 732,186" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4"/>
      <text x="662" y="262" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">−e^(−t)ε(−t) − e^(−2t)ε(t)</text>
    </svg>
    <div class="diagram-caption">V04 F.19–22 Özeti: Aynı S(p) = 1/[(p+1)(p+2)] ifadesi farklı KB seçimleriyle 3 bambaşka zaman sinyali üretir veya 4. durumda hiç var olmaz.</div>
  </div>
</div>

<!-- 2. RÜCKTRANSFORMATION & DIFFERENTIATION / INTEGRATION -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Rücktransformation (Ters Dönüşüm) &amp; Türev / İntegral İspatları</div>
    </div>
    <span class="slide-badge">V03 F.41–42 • V04 F.23–24</span>
  </div>

  <div class="formula-card">
    <h4><span class="de-term" data-tr="Ters Laplace dönüşümü (Bromwich karmaşık çizgi integrali)">Inverse Laplace-Transformation (Rücktransformation)</span> — V04 F.23</h4>
    \[ s(t) = \frac{1}{2\pi j}\int_{\sigma - j\infty}^{\sigma + j\infty} S(p)\,e^{pt}\,dp \qquad (\sigma \text{ değeri KB içinde seçilir!}) \]
    <ul>
      <li><strong>Sezgisi:</strong> Bu integral, \(p\)-düzleminde KB'nin içinde yer alan \(\operatorname{Re}\{p\} = \sigma\) dikey doğrusu boyunca \(-\infty\)'dan \(+\infty\)'a giderek \(s(t)\)'yi tüm \(e^{pt}\) özfonksiyonlarından geri örer.</li>
      <li><strong>Sınav Stratejisi:</strong> ET3 sınavlarında bu karmaşık çizgi integralini doğrudan hesaplamak <em>gerekmez</em>! Bunun yerine rasyonel fonksiyonu <strong>Partialbruchzerlegung (PBZ)</strong> ile basit kesirlere ayırıp <strong>Korrespondenztabelle + KB</strong> üzerinden zaman alanına döneriz! (Kausal sinyaller \(\mathcal{L}_1\) için KB daima en sağdaki kutbun sağında olduğundan geri dönüş tekildir.)</li>
    </ul>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="İspat 1: Laplace'ta Türev (Differentiation) — Kısmi İntegrasyon &amp; Ters İntegral">
      <p><strong>Yöntem A — Doğrudan Kısmi İntegrasyon (<span class="de-term" data-tr="Kısmi integrasyon (∫ u dv = uv − ∫ v du)">Partielle Integration</span>):</strong></p>
      \[ \mathcal{L}_2\left\{\frac{d}{dt}s(t)\right\} = \int_{-\infty}^{\infty} \frac{ds(t)}{dt}\,e^{-pt}\,dt \]
      <p>\(u = e^{-pt} \implies du = -p\,e^{-pt}\,dt\) ve \(dv = \frac{ds(t)}{dt}\,dt \implies v = s(t)\) seçelim:</p>
      \[ = \left[s(t)\,e^{-pt}\right]_{-\infty}^{\infty} - \int_{-\infty}^{\infty} s(t)\left(-p\,e^{-pt}\right)\,dt \]
      <p>\(p\) sinyalin yakınsama bölgesi (KB) içindeyken \(s(t)e^{-pt} \to 0\) (\(t \to \pm\infty\)) olur, böylece sınır terimi sıfırlanır:</p>
      \[ \mathcal{L}_2\left\{\frac{d}{dt}s(t)\right\} = 0 + p\int_{-\infty}^{\infty} s(t)\,e^{-pt}\,dt = p\cdot S(p) \]
      <p><strong>Yöntem B — V04 F.24 Ters İntegral Yöntemi:</strong> \(s(t) = \frac{1}{2\pi j}\int_{\sigma-j\infty}^{\sigma+j\infty} S(p)e^{pt}dp\) ifadesinin \(t\)'ye göre türevini integral içine alırsak \(\frac{\partial}{\partial t}[S(p)e^{pt}] = p\,S(p)\,e^{pt}\) elde edilir. Bu işlemi \(n\) kez tekrarlarsak:</p>
      \[ \frac{d^n}{dt^n}s(t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} p^n \cdot S(p) \]
      <p><strong>Dirac &amp; Çift Dürtü (<span class="de-term" data-tr="Dirac dürtüsünün türevi">Doppelimpuls</span>):</strong></p>
      \[ \delta(t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} \int_{-\infty}^{\infty}\delta(t)e^{-pt}\,dt = e^0 = 1, \qquad \frac{d}{dt}s(t) = \delta'(t)*s(t) \leftrightarrow p\cdot S(p) = \mathcal{L}_2\{\delta'(t)\}\cdot S(p) \;\Longrightarrow\; \delta'(t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} p \]
      <p><em>Not:</em> Tek yanlı \(\mathcal{L}_1\) kullanıldığında ve \(s(0^-)\neq 0\) başlangıç koşulu varsa sınır terimi \(-s(0^-)\) kalır: \(\mathcal{L}_1\{s'(t)\} = pS(p) - s(0^-)\). Devre başlangıç koşulları sıfırken ikisi aynıdır!</p>
    </div>

    <div class="step-item" data-step-title="İspat 2: Laplace'ta İntegral (Integration) — ε(t) ve Kısmi İntegrasyon">
      <p><strong>Adım 1 — Birim basamağın (\(\varepsilon(t)\)) Laplace dönüşümü (V04 F.24):</strong> \(\varepsilon(t) = e^{-0\cdot t}\cdot\varepsilon(t)\) olduğundan Örnek 1'de \(b = 0\) koyarız:</p>
      \[ \varepsilon(t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} \frac{1}{p+0} = \frac{1}{p}, \qquad \text{KB: } \operatorname{Re}\{p\} = \sigma > 0 \]
      <p><strong>Adım 2 — Konvolüsyonla İntegral Teoremi:</strong> Bir sinyalin integrali \(\varepsilon(t)\) ile konvolüsyonudur (\(\int_{-\infty}^t s(\tau)d\tau = s(t) * \varepsilon(t)\)). Konvolüsyon Laplace'ta çarpıma döndüğünden:</p>
      \[ \int_{-\infty}^{t} s(\tau)\,d\tau = s(t) * \varepsilon(t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} \frac{1}{p}\cdot S(p), \qquad \text{KB: } \left(\operatorname{Re}\{p\} > 0\right) \cap \text{KB}_s \]
      <p><strong>Adım 3 — Kısmi İntegrasyon ile Sağlama:</strong> \(y(t) = \int_{-\infty}^{t}s(\tau)d\tau \implies y'(t) = s(t)\). \(u = y(t)\), \(dv = e^{-pt}dt \implies v = -\frac{1}{p}e^{-pt}\) seçersek:</p>
      \[ \int_{-\infty}^{\infty} y(t)e^{-pt}\,dt = \left[-\frac{1}{p}y(t)e^{-pt}\right]_{-\infty}^{\infty} + \frac{1}{p}\int_{-\infty}^{\infty} s(t)e^{-pt}\,dt = \frac{1}{p}S(p) \]
      <p>Sınır teriminin \(t \to +\infty\) giderken sıfırlanması için \(y(t)\) sabit kalsa bile \(e^{-\sigma t}\)'nin söndürücü olması gerekir — işte bu yüzden <strong>\(\operatorname{Re}\{p\} = \sigma > 0\)</strong> şartı zorunludur!</p>
    </div>
  </div>

  <div class="trap-box">
    <strong>🚨 Sınav Tuzağı: İntegral Almak KB'yi Daraltır!</strong>
    Örneğin \(s(t) = e^{-2t}\varepsilon(t)\) için KB \(\sigma > -2\) iken, bu sinyalin integralini aldığınızda ortaya \(p=0\)'da yeni bir kutup çıkar (\(S_{\text{int}}(p) = \frac{1}{p(p+2)}\)). Yeni KB iki bölgenin kesişimi olur: \((\sigma > -2)\) ve \((\sigma > 0)\) \(\Longrightarrow\; \mathbf{\sigma > 0}\)! Artık \(\sigma = 0\) ekseni KB dışında kaldığından sistem BIBO-instabile döner!
  </div>

  <details class="sol-box">
    <summary>📝 Hızlı Sınav Alıştırması: \(H(p) = \frac{p+1}{(p-1)(p+3)}\) İçin Tüm Olası KB'ler ve BIBO-Stabil Sistem Hangisi?</summary>
    <div class="sol-body">
      <ol>
        <li><strong>PBZ (Zuhaltemethode):</strong> Kutuplar \(p_{\text{P},1} = +1\), \(p_{\text{P},2} = -3\):
          \[ A_1 = \left.\frac{p+1}{p+3}\right|_{p=1} = \frac{2}{4} = \frac{1}{2}, \qquad A_2 = \left.\frac{p+1}{p-1}\right|_{p=-3} = \frac{-2}{-4} = \frac{1}{2} \]
          \[ H(p) = \frac{1/2}{p-1} + \frac{1/2}{p+3} \]</li>
        <li><strong>3 Geçerli KB Durumu:</strong>
          <ul>
            <li><strong>R/R (Kausal):</strong> \(\sigma > +1 \implies h(t) = \frac{1}{2}(e^{t} + e^{-3t})\varepsilon(t)\) (\(\sigma=0\) dışarıda \(\to\) İnstabil!).</li>
            <li><strong>L/L (Antikausal):</strong> \(\sigma < -3 \implies h(t) = -\frac{1}{2}(e^{t} + e^{-3t})\varepsilon(-t)\) (\(\sigma=0\) dışarıda \(\to\) İnstabil!).</li>
            <li><strong>L/R (Zweiseitig):</strong> \(-3 < \sigma < +1 \implies h(t) = -\frac{1}{2}e^{t}\varepsilon(-t) + \frac{1}{2}e^{-3t}\varepsilon(t)\) (\(\sigma=0\) <strong>içeride ✓ \(\to\) TEK BIBO-Stabil çözüm!</strong>).</li>
            <li><strong>R/L:</strong> \((\sigma > 1) \cap (\sigma < -3) = \emptyset\) (Var olmaz!).</li>
          </ul>
        </li>
      </ol>
    </div>
  </details>

  <div style="margin-top:18px;display:flex;justify-content:flex-end">
    <button class="done-toggle" data-done="sec-et3-v04-eindeutig">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
