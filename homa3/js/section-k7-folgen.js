window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   HÖMA 3 — KAPITEL 7.1–7.2 (= ALTE NR. 6.1–6.2, SKRIPT S. 53–55)
   PUNKTWEISE VS. GLEICHMÄSSIGE KONVERGENZ & VERTAUSCHBARKEIT VON GRENZPROZESSEN
   ============================================================================ */
window.SECTIONS['sec-hm3-k7-konv'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 7.1–7.2 • Skript S. 53–55</span>
    <span class="hero-tag">WS 2026/27 Kap. 7.1–7.2 = Eski Nr. 6.1–6.2</span>
    <span class="hero-tag">Lab 5: Fonksiyon Dizisi &amp; ε-Tüpü</span>
  </div>
  <h1>Kap. 7.1–7.2 — Noktasal &amp; Düzgün Yakınsaklık, Limit Değişimi</h1>
  <p>Bir sayı dizisinin tek bir yakınsaklık anlamı vardır; ama bir <strong>fonksiyon dizisi</strong> \((f_n)_{n\in\mathbb{N}}\) söz konusu olduğunda işin rengi tamamen değişir! Bu bölümde <span class="de-term" data-tr="Noktasal yakınsaklık: Her sabit x için fₙ(x) sayı dizisinin f(x) değerine yaklaşması; yaklaşma hızı x'ten x'e değişebilir.">punktweise Konvergenz</span> ile <span class="de-term" data-tr="Düzgün yakınsaklık: Tüm [a,b] aralığındaki en büyük hata sup |fₙ(x)−f(x)| değerinin sıfıra gitmesi; tüm x'ler aynı anda yaklaşır.">gleichmäßige Konvergenz</span> arasındaki hayati farkı sıfırdan kuracak; limit ile <strong>süreklilik, integral ve türev</strong> işlemlerinin ne zaman yer değiştirebileceğini (ve ne zaman patlayacağını!) tüm ispatlarıyla öğreneceksin.</p>
</div>

<!-- KISALTMALAR VE TEMEL SÖZLÜK -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Numaralandırma Rehberi (Sıfırdan Başlangıç)</div>
    </div>
    <span class="slide-badge">WS 2026/27 Skript S. 53–55</span>
  </div>
  <p><strong>Önemli Numaralandırma Notu:</strong> Prof. Dr. Christof Melcher'in <strong>WS 2026/27</strong> yeni ders notundaki <strong>Kapitel 7.1–7.4</strong> başlıkları, eski dönem slayt ve sınav arşivlerindeki <strong>Kapitel 6.1–6.4</strong> ile birebir aynıdır. Aşağıda bu modülde karşına çıkacak tüm kısaltmaların eksiksiz açılımları yer alır:</p>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>HÖMA 3</strong> — <em>Höhere Mathematik III</em> (Yüksek Matematik III)</div>
    <div class="abbr-chip"><strong>WS</strong> — <em>Wintersemester</em> (Kış Dönemi, burada 2026/27)</div>
    <div class="abbr-chip"><strong>Kap. / S.</strong> — <em>Kapitel / Seite</em> (Bölüm / Skript Sayfası)</div>
    <div class="abbr-chip"><strong>Def. / Bsp. / Bem.</strong> — <em>Definition / Beispiel / Bemerkung</em> (Tanım / Örnek / Uyarı Notu)</div>
    <div class="abbr-chip"><strong>\(\mathbb{N},\; \mathbb{R},\; \mathbb{C}\)</strong> — <em>Natürliche, Reelle, Komplexe Zahlen</em> (Doğal, Gerçel, Karmaşık Sayılar)</div>
    <div class="abbr-chip"><strong>\(\sup\)</strong> — <em>Supremum</em> (En küçük üst sınır; sonlu maksimum yoksa bile en küçük tavan değeri)</div>
    <div class="abbr-chip"><strong>\(\lim\)</strong> — <em>Limes</em> (Limit / Sınır değer)</div>
    <div class="abbr-chip"><strong>HSDIR</strong> — <em>1. Hauptsatz der Differential- und Integralrechnung</em> (Diferansiyel ve İntegral Hesabın 1. Temel Teoremi)</div>
  </div>
</div>

<!-- 1. DEFINITION 7.1 & BEISPIEL 7.2 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Noktasal ve Düzgün Yakınsaklık — Definition 7.1 &amp; Beispiel 7.2</div>
    </div>
    <span class="slide-badge">Kap. 7.1 (= eski 6.1) • Skript S. 53</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bir stadyumda 1000 koşucuyu (her bir \(x \in [a,b]\) noktası bir koşucu olsun) bitiş çizgisine (\(f(x)\)) koşturduğunu düşün. <strong>Noktasal yakınsaklık</strong> (<em>punktweise Konvergenz</em>), "her koşucu eninde sonunda bitiş çizgisine varır" der — ama 1. koşucu 5 saniyede varırken 999. koşucu 10 yıl sonra varabilir! <strong>Düzgün yakınsaklık</strong> (<em>gleichmäßige Konvergenz</em>) ise çok daha sıkı bir disiplindir: "Verilen herhangi bir \(\varepsilon\) mesafesi için öyle tek bir ortak an \(N(\varepsilon)\) vardır ki, o andan sonra <strong>en yavaş koşucu bile</strong> (\(\sup_{x\in[a,b]} |f_n(x)-f(x)|\)) bitiş çizgisine \(\varepsilon\)'dan yakındır!"</p>
  </div>

  <p>Bir \([a,b] \subset \mathbb{R}\) kapalı aralığı üzerinde tanımlı, gerçel veya karmaşık değerli fonksiyonlardan oluşan \((f_n)_{n\in\mathbb{N}}\) dizisini ele alalım (\(f_n : [a,b] \to \mathbb{R}\) veya \(\mathbb{C}\)). Sayı dizilerinden \((a_n)_{n\in\mathbb{N}} \subset \mathbb{R}\) farklı olarak fonksiyon dizilerinde birden fazla yakınsaklık kavramı bulunduğu için, her seferinde hangi anlamda yakınsaklıktan söz ettiğimizi açıkça belirtmemiz gerekir.</p>

  <div class="formula-card">
    <h4>Definition 7.1 — <span class="de-term" data-tr="Noktasal ve düzgün yakınsaklık: Fonksiyon dizileri için iki temel yakınsaklık türü.">Punktweise und gleichmäßige Konvergenz</span> (Skript S. 53)</h4>
    <p>\((f_n)_{n\in\mathbb{N}}\) ve \(f\), \([a,b]\) aralığı üzerinde <span class="de-term" data-tr="Sınırlı fonksiyon: Değerlerinin mutlak değeri bir sonlu sabit M ile üstten sınırlı olan fonksiyon.">beschränkte Funktionen</span> (sınırlı fonksiyonlar) olsun.</p>
    <ul>
      <li><strong>Noktasal Yakınsaklık (<span class="de-term" data-tr="Noktasal yakınsaklık: Her sabit x için limit f(x)'tir.">punktweise Konvergenz</span>):</strong> \(n \to \infty\) iken \(f_n\) dizisi \(f\)'ye noktasal yakınsar \(\iff\)
        \[ \lim_{n\to\infty} f_n(x) = f(x) \quad \forall x \in [a,b] \qquad \Longleftrightarrow \qquad \lim_{n\to\infty} |f_n(x) - f(x)| = 0 \quad \forall x \in [a,b]. \]
        <em>(\(\varepsilon\)-\(N\) dilinde: Her \(\varepsilon > 0\) ve her \(x\in[a,b]\) için, \(x\)'e de bağlı olabilen bir \(N = N(\varepsilon, x) \in \mathbb{N}\) vardır ki tüm \(n \ge N\) için \(|f_n(x)-f(x)| < \varepsilon\) olur.)</em>
      </li>
      <li><strong>Düzgün Yakınsaklık (<span class="de-term" data-tr="Düzgün yakınsaklık: Tüm aralıktaki en büyük sapma sıfıra gider; N(ε) seçimi x'ten bağımsızdır.">gleichmäßige Konvergenz</span>):</strong> \(n \to \infty\) iken \(f_n\) dizisi \(f\)'ye düzgün yakınsar \(\iff\)
        \[ \lim_{n\to\infty} \sup_{x\in[a,b]} |f_n(x) - f(x)| = 0. \]
        <em>(\(\varepsilon\)-\(N\) dilinde: Her \(\varepsilon > 0\) için \(x\)'ten <strong>bağımsız</strong> tek bir \(N = N(\varepsilon) \in \mathbb{N}\) vardır ki tüm \(n \ge N\) ve tüm \(x\in[a,b]\) için \(|f_n(x)-f(x)| < \varepsilon\) olur.)</em>
      </li>
    </ul>
    <p><strong>Temel Çıkarım:</strong> Her \(x_0 \in [a,b]\) için \(0 \le |f_n(x_0) - f(x_0)| \le \sup_{x\in[a,b]} |f_n(x) - f(x)|\) eşitsizliği geçerli olduğundan <strong>düzgün yakınsaklık daima noktasal yakınsaklığı gerektirir</strong>; ancak tersi doğru değildir!</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Tip / Rol</th></tr>
      </thead>
      <tbody>
        <tr><td>\((f_n)_{n\in\mathbb{N}}\)</td><td>Funktionenfolge</td><td>Her doğal sayı \(n\) için bir fonksiyon üreten dizi</td><td>Fonksiyon dizisi</td></tr>
        <tr><td>\(f(x)\)</td><td>Grenzfunktion</td><td>\(n\to\infty\) sınırında ulaşılan limit fonksiyonu</td><td>\([a,b]\to\mathbb{R}\) (veya \(\mathbb{C}\))</td></tr>
        <tr><td>\(\sup_{x\in[a,b]} |f_n(x)-f(x)|\)</td><td>Supremum des Fehlers</td><td>\(n\). adımda \([a,b]\) aralığındaki en kötü (tavan) nokta hatası</td><td>Gerçel sayı \(\ge 0\)</td></tr>
        <tr><td>\(\varepsilon > 0\)</td><td>Fehlertoleranz / Schlauchbreite</td><td>İzin verilen maksimum hata şeridi yarı genişliği</td><td>Pozitif gerçel sayı</td></tr>
        <tr><td>\(N(\varepsilon)\) vs \(N(\varepsilon, x)\)</td><td>Indexschranke</td><td>Hatanın \(\varepsilon\) altına düştüğü eşik indeks (ortak vs \(x\)'e bağlı)</td><td>Doğal sayı \(\in\mathbb{N}\)</td></tr>
      </tbody>
    </table>
  </div>

  <!-- ε-TUBE SVG DIAGRAM -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 245" width="740" height="245" role="img" aria-label="Noktasal ve düzgün yakınsaklık ε-tüpü karşılaştırması">
      <defs>
        <marker id="k7-ax-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <!-- LEFT PANEL: Pointwise only f_n(x) = x^n -->
      <text x="180" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-red)">Sadece Noktasal: fₙ(x) = xⁿ on [0, 1]</text>
      <!-- ε-tube around f(x)=0 on [0,1) -->
      <rect x="45" y="155" width="270" height="45" fill="var(--accent-red-bg)" opacity="0.8" />
      <line x1="45" y1="155" x2="315" y2="155" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="5,4" />
      <text x="52" y="148" font-size="10.5" font-weight="700" fill="var(--accent-red)">+ε bandı</text>
      <!-- Axes -->
      <line x1="35" y1="200" x2="342" y2="200" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k7-ax-arr)" />
      <line x1="45" y1="212" x2="45" y2="36" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k7-ax-arr)" />
      <text x="346" y="204" font-size="11" fill="var(--text-muted)">x</text>
      <text x="38" y="42" font-size="11" fill="var(--text-muted)">y</text>
      <text x="45" y="216" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="315" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
      <text x="35" y="64" text-anchor="end" font-size="10.5" fill="var(--text-muted)">1</text>
      <!-- Dashed reference at x=1, y=1 -->
      <line x1="315" y1="60" x2="315" y2="200" stroke="var(--border)" stroke-dasharray="3,3" />
      <line x1="45" y1="60" x2="315" y2="60" stroke="var(--border)" stroke-dasharray="3,3" />
      <!-- Curves x^2, x^6, x^20 -->
      <path d="M 45 200 Q 180 198, 315 60" fill="none" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4,3" />
      <path d="M 45 200 C 190 200, 260 194, 315 60" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
      <path d="M 45 200 C 245 200, 294 198, 315 60" fill="none" stroke="var(--accent-red)" stroke-width="2.6" />
      <!-- Limit f(x): 0 on [0,1), 1 at x=1 -->
      <line x1="45" y1="200" x2="311" y2="200" stroke="var(--rwth-blue)" stroke-width="3" />
      <circle cx="315" cy="200" r="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="315" cy="60" r="4.5" fill="var(--rwth-blue)" />
      <!-- Escape highlight -->
      <rect x="288" y="60" width="27" height="95" fill="none" stroke="var(--accent-red)" stroke-width="1.5" stroke-dasharray="3,2" rx="4" />
      <text x="220" y="92" font-size="10.5" font-weight="800" fill="var(--accent-red)">x → 1⁻ iken tüpten</text>
      <text x="220" y="106" font-size="10.5" font-weight="800" fill="var(--accent-red)">daima fırlar! sup = 1</text>
      <text x="180" y="234" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-muted)">Hangi n seçilirse seçilsin grafik ε-tüpüne sığmaz</text>

      <!-- DIVIDER -->
      <line x1="370" y1="12" x2="370" y2="236" stroke="var(--border)" stroke-dasharray="5,5" />

      <!-- RIGHT PANEL: Uniform convergence ε-Schlauch -->
      <text x="555" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-green)">Düzgün Yakınsaklık: Tam ε-Tüpü (ε-Schlauch)</text>
      <!-- Axes -->
      <line x1="400" y1="200" x2="718" y2="200" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k7-ax-arr)" />
      <line x1="415" y1="212" x2="415" y2="36" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k7-ax-arr)" />
      <text x="722" y="204" font-size="11" fill="var(--text-muted)">x</text>
      <text x="415" y="216" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">a</text>
      <text x="695" y="216" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">b</text>
      <!-- ε-tube ribbon around smooth f(x) -->
      <path d="M 415 110 C 495 55, 595 145, 695 85 L 695 129 C 595 189, 495 99, 415 154 Z" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.3" stroke-dasharray="5,4" />
      <!-- Limit function f(x) -->
      <path d="M 415 132 C 495 77, 595 167, 695 107" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <!-- f_n(x) completely inside tube -->
      <path d="M 415 142 C 470 84, 515 86, 560 128 C 605 168, 650 132, 695 97" fill="none" stroke="var(--accent-green)" stroke-width="2.3" />
      <!-- Labels -->
      <text x="646" y="77" font-size="10.5" font-weight="700" fill="var(--accent-green)">f(x) + ε</text>
      <text x="646" y="156" font-size="10.5" font-weight="700" fill="var(--accent-green)">f(x) − ε</text>
      <text x="462" y="72" font-size="11" font-weight="800" fill="var(--rwth-blue)">f(x)</text>
      <text x="488" y="138" font-size="11" font-weight="800" fill="var(--accent-green)">fₙ(x) (n ≥ N(ε))</text>
      <text x="555" y="234" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-muted)">Tüm [a, b] boyunca fₙ grafiği tüpün içinde kalır</text>
    </svg>
    <div class="diagram-caption">Solda: \(f_n(x)=x^n\) noktasal yakınsar ama \(x=1\) civarında her zaman \(\varepsilon\)-tüpünden dışarı fırlar. Sağda: Düzgün yakınsaklıkta \(n \ge N(\varepsilon)\) için tüm eğri bir bütün olarak \(f(x)\pm\varepsilon\) şeridinin içine girer.</div>
  </div>

  <h3>Beispiel 7.2 — Klasik Karşı-Örnek: \(f_n(x) = x^n\) üzerinde \([0, 1]\) (Skript S. 53)</h3>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Noktasal Limit Fonksiyonu f(x)'i Bul">
      <p>Her bir \(x \in [0, 1]\) sayısını sabit tutup \(n \to \infty\) limitini alalım:</p>
      <ul>
        <li>Eğer \(0 \le x < 1\) ise, \(1\)'den küçük pozitif bir sayının (veya \(0\)'ın) kuvvetleri hızla sıfıra gider: \(\lim_{n\to\infty} x^n = 0\).</li>
        <li>Eğer \(x = 1\) ise, her \(n\in\mathbb{N}\) için \(1^n = 1\) olduğundan \(\lim_{n\to\infty} 1^n = 1\).</li>
      </ul>
      \[ f(x) = \lim_{n\to\infty} x^n = \begin{cases} 0, & 0 \le x < 1 \\ 1, & x = 1 \end{cases} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce noktasal limit fonksiyonu \(f(x)\)'i eksiksiz belirledik; çünkü düzgün yakınsaklık testi mutlaka \(|f_n(x) - f(x)|\) farkının en büyük değerine bakarak yapılır.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Supremum Hatasını Hesapla ve Düzgün Olmadığını Kanıtla">
      <p>Şimdi her sabit \(n \in \mathbb{N}\) için \([0,1]\) aralığındaki en büyük sapmayı (\(\sup\)) bulalım. \(x=1\) noktasında \(|f_n(1)-f(1)| = |1-1| = 0\) iken, \(x \in [0, 1)\) bölgesinde \(|f_n(x)-f(x)| = |x^n - 0| = x^n\) olur:</p>
      \[ \sup_{x\in[0,1]} |f_n(x) - f(x)| = \sup_{x\in[0,1)} x^n = \lim_{x\nearrow 1} x^n = 1. \]
      <p>Örneğin her \(n\) için \(x_n := \left(\frac{1}{2}\right)^{1/n} \in (0, 1)\) noktasını seçsek bile \(|f_n(x_n) - f(x_n)| = x_n^n = \frac{1}{2}\) çıkar! Bu nedenle:</p>
      \[ \lim_{n\to\infty} \sup_{x\in[0,1]} |f_n(x) - f(x)| = \lim_{n\to\infty} 1 = 1 \neq 0. \]
      <p>Sonuç: \(f_n(x) = x^n\) dizisi \([0, 1]\) aralığında <strong>noktasal yakınsar, ancak düzgün yakınsamaz!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece \(x=1\)'de hata \(0\) olsa da, \(x=1\)'in hemen solundaki noktalar \(1\)'e keyfi kadar yaklaşabildiği için supremum her \(n\) adımında \(1\) olarak sabit kaldı. (Not: Aralığı \([0, r]\) şeklinde \(0 < r < 1\) ile kırparsak \(\sup_{x\in[0,r]} |x^n - 0| = r^n \to 0\) olur ve <em>düzgün yakınsaklık sağlanır</em>!)</div>
    </div>
  </div>
</div>

<!-- 2. LEMMA 7.3 CAUCHY-KRITERIUM -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Düzgün Yakınsaklık İçin Cauchy Kriteri — Lemma 7.3</div>
    </div>
    <span class="slide-badge">Kap. 7.1 • Skript S. 53–54</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Çoğu zaman bir fonksiyon dizisinin (veya serisinin) nereye yakınsadığını, yani \(f(x)\) formülünü önceden bilmeyiz! <span class="de-term" data-tr="Cauchy kriteri: Limit fonksiyonunu bilmeden sadece dizinin kendi terimleri arasındaki farka bakarak yakınsaklığı kanıtlayan teorem.">Cauchy-Kriterium</span>, hedefi (\(f\)) görmeden yakınsaklığı kanıtlama aracıdır: Dizinin ileri terimleri \(f_m\) ve \(f_n\) tüm aralık boyunca birbirine yapışıyorsa, mutlaka tek bir limit fonksiyonu vardır ve dizi ona düzgün yakınsar!</p>
  </div>

  <div class="formula-card">
    <h4>Lemma 7.3 — <span class="de-term" data-tr="Düzgün yakınsaklık için Cauchy kriteri.">Cauchy-Kriterium für gleichmäßige Konvergenz</span> (Skript S. 53–54)</h4>
    <p>Bir \((f_n)_{n\in\mathbb{N}}\) fonksiyon dizisi \(n\to\infty\) için \([a,b]\) üzerinde düzgün yakınsar \(\iff\)</p>
    \[ \sup_{x\in[a,b]} |f_m(x) - f_n(x)| \to 0 \qquad \text{für } m, n \to \infty. \]
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1 (⇒ Gereklilik): Düzgün Yakınsaksa Cauchy Koşulu Sağlanır">
      <p>Diyelim ki \(f_n \to f\) düzgün yakınsıyor. Verilen bir \(\varepsilon > 0\) için öyle bir \(N(\varepsilon) \in \mathbb{N}\) vardır ki tüm \(k \ge N(\varepsilon)\) ve tüm \(x \in [a,b]\) için \(|f_k(x) - f(x)| < \frac{\varepsilon}{2}\) olur.</p>
      <p>Şimdi \(f_m(x) - f_n(x)\) ifadesinin içine \(-f(x) + f(x)\) (sıfır ekleme hilesi) koyup <span class="de-term" data-tr="Üçgen eşitsizliği: |A + B| ≤ |A| + |B|.">Dreiecksungleichung</span> (üçgen eşitsizliği) uygulayalım:</p>
      \[ |f_m(x) - f_n(x)| = |(f_m(x) - f(x)) + (f(x) - f_n(x))| \le |f_m(x) - f(x)| + |f_n(x) - f(x)|. \]
      <p>Tüm \(m, n \ge N(\varepsilon)\) ve her \(x \in [a,b]\) için sağ taraf \(\frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon\)'dan küçük olduğundan \(\sup_{x\in[a,b]} |f_m(x) - f_n(x)| \le \varepsilon \to 0\) çıkar.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki terim de hedef \(f(x)\)'e en fazla \(\varepsilon/2\) uzaktaysa, birbirlerinden en fazla \(\varepsilon\) uzakta olabilirler; üstelik bu sınır \(x\)'ten bağımsız olduğu için supremum alındığında da korunur.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 (⇐ Yeterlilik): Noktasal Limit f(x)'i Kur">
      <p>Ters yönde, \(\sup_{x\in[a,b]} |f_m(x) - f_n(x)| \to 0\) olduğunu varsayalım. Herhangi bir \(x \in [a,b]\) noktasını sabitleyelim. O zaman:</p>
      \[ |f_m(x) - f_n(x)| \le \sup_{y\in[a,b]} |f_m(y) - f_n(y)| \to 0 \qquad (m, n \to \infty). \]
      <p>Yani sabit \(x\) için \((f_n(x))_{n\in\mathbb{N}}\) bir sayı Cauchy dizisidir! \(\mathbb{R}\) ve \(\mathbb{C}\) tam (<em>vollständig</em>) olduğu için bu sayı dizisinin bir limiti vardır; bu limite \(f(x)\) adını verelim: \(f(x) := \lim_{m\to\infty} f_m(x)\). Böylece \(f_n \to f\) noktasal yakınsaklık elde edilir.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Elimizde henüz bir \(f\) fonksiyonu yoktu; önce her \(x\) noktasında sayı dizileri için Cauchy kriterini kullanarak aday limit fonksiyonu \(f(x)\)'i sıfırdan inşa ettik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 (⇐ Yeterlilik): m → ∞ Limitiyle Düzgün Yakınsaklığı Tamamla">
      <p>Varsayımımız gereği, verilen herhangi bir \(\varepsilon > 0\) için öyle bir \(N = N(\varepsilon) \in \mathbb{N}\) vardır ki:</p>
      \[ |f_m(x) - f_n(x)| < \varepsilon \qquad \text{für alle } m \ge n \ge N(\varepsilon) \text{ und alle } x \in [a,b]. \]
      <p>Şimdi \(n \ge N(\varepsilon)\) ve \(x \in [a,b]\)'yi sabit tutup sadece \(m \to \infty\) limitini alalım. Noktasal yakınsaklık \(f_m(x) \to f(x)\) ve mutlak değerin sürekliliği sayesinde (kesin \(<\) işareti limitte \(\le\) olur!):</p>
      \[ |f(x) - f_n(x)| = \lim_{m\to\infty} |f_m(x) - f_n(x)| \le \varepsilon \qquad \forall n \ge N(\varepsilon),\; \forall x \in [a,b]. \]
      <p>Sağdaki \(\varepsilon\) sınırı \(x\)'ten bağımsız olduğundan \(\sup_{x\in[a,b]} |f(x) - f_n(x)| \le \varepsilon\) olur. Yani \(f_n \to f\) düzgün yakınsar!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(m\)'yi sonsuza gönderirken \(N(\varepsilon)\) eşiği değişmedi ve \(x\)'e bağlı hâle gelmedi; böylece tek bir \(N(\varepsilon)\) tüm aralıkta \(|f(x)-f_n(x)| \le \varepsilon\) garantisi vermiş oldu.</div>
    </div>
  </div>
</div>

<!-- 3. SATZ 7.4 & BEMERKUNG 7.5: STETIGKEIT -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Limit ve Süreklilik: Satz 7.4 (\(\varepsilon/3\)-İspatı) &amp; Bemerkung 7.5</div>
    </div>
    <span class="slide-badge">Kap. 7.2 (= eski 6.2) • Skript S. 54</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bsp 7.2'de sürekli \(f_n(x)=x^n\) fonksiyonlarının noktasal limiti \(x=1\)'de koparak <strong>süreksiz</strong> çıkmıştı! Peki sürekli fonksiyonların limiti ne zaman kesinlikle sürekli kalır? Cevap: <strong>Düzgün yakınsaklık</strong> varsa! Çünkü \(f\)'yi \(f_{n_0}\) adlı sürekli bir "köprü fonksiyona" her yerde \(\varepsilon/3\)'ten daha yakın yapıştırabilirsen, \(f(x)\) ile \(f(y)\) arasındaki sıçrama da üç küçük \(\varepsilon/3\) adımıyla kontrol altında kalır.</p>
  </div>

  <div class="formula-card">
    <h4>Satz 7.4 — <span class="de-term" data-tr="Limit fonksiyonunun sürekliliği: Sürekli fonksiyonların düzgün limiti daima süreklidir.">Stetigkeit der Grenzfunktion</span> (Skript S. 54)</h4>
    <p>\((f_n)_{n\in\mathbb{N}}\), \([a,b]\) üzerinde <strong>sürekli</strong> fonksiyonların bir dizisi olsun ve \(n\to\infty\) iken \(f_n \to f\) <strong>düzgün</strong> yakınsasın. O hâlde limit fonksiyonu \(f : [a,b] \to \mathbb{C}\) de <strong>süreklidir</strong>.</p>
    <p><strong>Bemerkung 7.5:</strong> Lemma 7.3 (Cauchy kriteri) ile birleştirildiğinde bu teorem şu anlama gelir: Sürekli fonksiyonların düzgün Cauchy dizileri, yine sürekli bir fonksiyona yakınsar (bunu Kap. 7.4'te \(C^0([a,b];\mathbb{C})\) uzayının tamlığı olarak göreceğiz!).</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Köprü İndeksi n₀ Seç (İlk ve Son ε/3)">
      <p>Herhangi bir \(\varepsilon > 0\) verilmiş olsun. \(f_n \to f\) düzgün yakınsadığından, \(\frac{\varepsilon}{3} > 0\) toleransı için öyle bir tek \(n_0 \in \mathbb{N}\) indeksi vardır ki:</p>
      \[ |f(z) - f_{n_0}(z)| < \frac{\varepsilon}{3} \qquad \forall z \in [a,b]. \]
      <p>Bu eşitsizliği hem \(z = x\) hem de \(z = y\) için aynı anda kullanabileceğiz!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bütçemiz toplam \(\varepsilon\); üçgen eşitsizliğiyle 3 parça toplayacağımız için her parçaya \(\varepsilon/3\) bütçe ayırıyoruz. Düzgün yakınsaklık sayesinde tek bir \(n_0\) tüm \(x, y \in [a,b]\) için aynı anda geçerlidir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Sabit f(n₀)'ın Sürekliliğini Kullan (Ortadaki ε/3)">
      <p>Artık \(n_0\) sabit bir doğal sayıdır ve \(f_{n_0} : [a,b] \to \mathbb{C}\) sürekli bir fonksiyondur. Sürekliliğin tanımı gereği (hatta \([a,b]\) kompakt olduğu için düzgün süreklilikle) öyle bir \(\delta > 0\) vardır ki:</p>
      \[ |x - y| < \delta \implies |f_{n_0}(x) - f_{n_0}(y)| < \frac{\varepsilon}{3}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Limit fonksiyonu \(f\)'nin sürekli olduğunu henüz bilmiyoruz; ama \(f_{n_0}\)'ın sürekli olduğunu biliyoruz! \(x\) ile \(y\) arasındaki mesafeyi kontrol eden \(\delta\)'yı \(f_{n_0}\) üzerinden elde ediyoruz.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Üçgen Eşitsizliğiyle Üç Parçayı Birleştir (ε/3 + ε/3 + ε/3 = ε)">
      <p>\(|x - y| < \delta\) sağlayan herhangi iki \(x, y \in [a,b]\) için \(f(x) - f(y)\) ifadesine \(-f_{n_0}(x) + f_{n_0}(x) - f_{n_0}(y) + f_{n_0}(y)\) ekleyip çıkararak üçgen eşitsizliğini uygulayalım:</p>
      \[ \begin{aligned} |f(x) - f(y)| &= \bigl|(f(x) - f_{n_0}(x)) + (f_{n_0}(x) - f_{n_0}(y)) + (f_{n_0}(y) - f(y))\bigr| \\ &\le \underbrace{|f(x) - f_{n_0}(x)|}_{<\,\varepsilon/3} + \underbrace{|f_{n_0}(x) - f_{n_0}(y)|}_{<\,\varepsilon/3} + \underbrace{|f_{n_0}(y) - f(y)|}_{<\,\varepsilon/3} < \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon. \end{aligned} \]
      <p>Dolayısıyla \(f\), \([a,b]\) aralığında süreklidir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(f(x)\)'ten \(f(y)\)'ye doğrudan geçmek yerine \(f(x) \to f_{n_0}(x) \to f_{n_0}(y) \to f(y)\) üç adımlı köprüsünü kurduk. Her üç adım \(\varepsilon/3\)'ten küçük olduğu için toplam hata \(\varepsilon\)'un altında kaldı.</div>
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">Klausur Hızlı Eleme Kuralı (Satz 7.4'ün — limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir — Karşıt-Tersi!)</div>
    <p>Sınavda sana sürekli \(f_n\) fonksiyonları verilip "düzgün yakınsar mı?" diye sorulduğunda <strong>ilk iş noktasal limit \(f(x)\)'in sürekli olup olmadığına bak!</strong> Eğer tüm \(f_n\)'ler sürekli olduğu hâlde limit fonksiyonu \(f(x)\) bir noktada sıçrama (süreksizlik) yapıyorsa, Satz 7.4 (limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir) gereği yakınsaklık <strong>kesinlikle düzgün olamaz</strong> — supremum hesabı yapmadan bile tek cümleyle kanıtlamış olursun! <em>(Dikkat: Tersi geçerli değildir; limit \(f\) sürekli çıksa bile yakınsaklık yine de düzgün olmayabilir! Aşağıdaki Satz 7.6 — limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\) — karşı-örneğine bak!)</em></p>
  </div>
</div>

<!-- 4. SATZ 7.6 & BEMERKUNG 7.7: INTEGRAL -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Limit ve İntegral Değişimi: Satz 7.6 &amp; Bemerkung 7.7</div>
    </div>
    <span class="slide-badge">Kap. 7.2 • Skript S. 54–55</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>\(f_n(x)\) eğrisi tüm \([a,b]\) aralığında \(f(x)\)'e en fazla \(\varepsilon\) mesafede sıkıştıysa, iki eğrinin arasında kalan dikdörtgen şeridin alanı en fazla <strong>taban \(\times\) yükseklik \(= (b-a)\cdot\varepsilon\)</strong> kadardır! \(\varepsilon \to 0\) oldukça bu alan sıfıra çöker — yani limit ile integral güvenle yer değiştirir.</p>
  </div>

  <div class="formula-card">
    <h4>Satz 7.6 — <span class="de-term" data-tr="Limit ve integralin yer değiştirebilmesi: Düzgün yakınsaklık varsa limit integralin içine girebilir.">Vertauschbarkeit von Limes und Integral</span> (Skript S. 54–55)</h4>
    <p>\((f_n)_{n\in\mathbb{N}}\), \([a,b]\) üzerinde sürekli fonksiyonların bir dizisi ve \(f_n \to f\) \([a,b]\)'de <strong>düzgün</strong> yakınsak olsun. O hâlde:</p>
    \[ \lim_{n\to\infty} \int_a^b f_n(x)\,dx = \int_a^b \left(\lim_{n\to\infty} f_n(x)\right) dx = \int_a^b f(x)\,dx. \]
    <p><strong>İspat (3 satırda eksiksiz):</strong> Önce Satz 7.4 (limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir) gereği \(f\) süreklidir, dolayısıyla \(\int_a^b f(x)\,dx\) mevcuttur. Verilen her \(\varepsilon > 0\) için düzgün yakınsaklıktan öyle bir \(N(\varepsilon)\) vardır ki tüm \(n \ge N(\varepsilon)\) ve tüm \(x\in[a,b]\) için \(|f(x) - f_n(x)| \le \varepsilon\) olur. İntegralin doğrusallığı ve üçgen eşitsizliği (\(\left|\int g\right| \le \int |g|\)) ile:</p>
    \[ \left|\int_a^b f(x)\,dx - \int_a^b f_n(x)\,dx\right| = \left|\int_a^b \bigl(f(x) - f_n(x)\bigr)\,dx\right| \le \int_a^b |f(x) - f_n(x)|\,dx \le \int_a^b \varepsilon\,dx = (b - a)\,\varepsilon. \]
    <p>\(b - a\) sabit sonlu bir sayı olduğundan \(\varepsilon \to 0\) iken \((b-a)\varepsilon \to 0\) olur ve ispat tamamlanır!</p>
  </div>

  <div class="formula-card">
    <h4>Bemerkung 7.7 — Karmaşık Değerli Fonksiyonların İntegrali ve Türevi (Skript S. 55)</h4>
    <p>Gerçel ve sanal kısımlarına ayrılmış karmaşık değerli bir fonksiyon \(f(x) = u(x) + i\,v(x)\) (burada \(u, v : [a,b] \to \mathbb{R}\)) için integral ve türev bileşen bileşen (ayrı ayrı) alınır:</p>
    \[ \int_a^b f(x)\,dx = \int_a^b u(x)\,dx + i\int_a^b v(x)\,dx, \qquad f'(x) = u'(x) + i\,v'(x). \]
  </div>

  <div class="trap-box">
    <div class="trap-title">Karşı-Örnek Uyarısı: Sadece Noktasal Yakınsaklıkta İntegral Neden Patlar?</div>
    <p>\([0, 1]\) aralığında pürüzsüz \(f_n(x) = 2n^2 x\,e^{-n^2 x^2}\) dizisini inceleyelim:</p>
    <ul>
      <li><strong>Noktasal Limit:</strong> \(x=0\) için \(f_n(0) = 0 \to 0\). Her sabit \(x \in (0, 1]\) için \(t = n^2 x^2 \to \infty\) dersek \(f_n(x) = \frac{2}{x} \cdot \frac{t}{e^t} \to 0\) (üstel büyüme polinoma baskın gelir). Yani limit fonksiyonu her yerde \(f(x) \equiv 0\) ve <strong>süreklidir</strong>! Dolayısıyla \(\int_0^1 f(x)\,dx = 0\).</li>
      <li><strong>İntegrallerin Limiti:</strong> \(u = n^2 x^2 \implies du = 2n^2 x\,dx\) değişken değiştirmesiyle:
        \[ \int_0^1 2n^2 x\,e^{-n^2 x^2}\,dx = \Bigl[-e^{-n^2 x^2}\Bigr]_{x=0}^{x=1} = -e^{-n^2} - (-e^0) = 1 - e^{-n^2} \xrightarrow{n\to\infty} 1 \neq 0! \]
      </li>
      <li><strong>Neden Bozuldu?</strong> \(f_n\)'in tepe noktası \(x_n = \frac{1}{\sqrt{2}\,n}\) noktasında \(f_n(x_n) = \sqrt{2}\,n\,e^{-1/2} \to \infty\) değerine fırlar! Kambur daralırken boyu uzadığı için altındaki alan \(1\) olarak kalır; yakınsaklık düzgün değildir!</li>
    </ul>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 185" width="680" height="185" role="img" aria-label="Sadece noktasal yakınsayan daralan yüksek tepe dizisinde integralin 1 kalması">
      <defs>
        <marker id="k7-int-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <text x="340" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-amber)">Noktasal Limit f(x) ≡ 0 (Alan = 0) ama Her Eğrinin Alanı ≈ 1!</text>
      <line x1="40" y1="152" x2="640" y2="152" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k7-int-arr)" />
      <line x1="60" y1="166" x2="60" y2="28" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k7-int-arr)" />
      <text x="646" y="156" font-size="11" fill="var(--text-muted)">x</text>
      <text x="60" y="170" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="580" y="170" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1</text>
      <!-- n=2 broad hump -->
      <path d="M 60 152 C 110 102, 160 98, 225 130 C 290 150, 380 152, 580 152" fill="var(--rwth-blue-light)" fill-opacity="0.45" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="210" y="108" font-size="11" font-weight="700" fill="var(--rwth-blue)">n = 2 (Alan ≈ 0,98)</text>
      <!-- n=4 taller narrower hump -->
      <path d="M 60 152 C 85 70, 110 66, 145 128 C 175 150, 230 152, 580 152" fill="var(--accent-amber-bg)" fill-opacity="0.55" stroke="var(--accent-amber)" stroke-width="2.2" />
      <text x="145" y="75" font-size="11" font-weight="700" fill="var(--accent-amber)">n = 4 (Alan ≈ 1)</text>
      <!-- n=10 very tall spike -->
      <path d="M 60 152 C 67 34, 79 34, 92 135 C 102 151, 130 152, 580 152" fill="var(--accent-red-bg)" fill-opacity="0.65" stroke="var(--accent-red)" stroke-width="2.5" />
      <text x="108" y="45" font-size="11" font-weight="800" fill="var(--accent-red)">n = 10: tepe ↑∞, alan → 1</text>
      <!-- Limit f=0 -->
      <line x1="60" y1="152" x2="580" y2="152" stroke="var(--accent-green)" stroke-width="2.6" stroke-dasharray="6,4" />
      <text x="455" y="142" font-size="11" font-weight="800" fill="var(--accent-green)">Limit f(x) ≡ 0 → ∫ f = 0</text>
    </svg>
    <div class="diagram-caption">\(f_n(x) = 2n^2 x e^{-n^2 x^2}\): Alan sıfır eksenine doğru sıkışarak \(x=0\) yanında sonsuz yüksek bir iğneye dönüşür; her noktada \(f_n(x)\to 0\) olduğu hâlde integral \(1\) kalır.</div>
  </div>
</div>

<!-- 5. SATZ 7.8: ABLEITUNG -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. Limit ve Türev Değişimi — Satz 7.8 (Neden \(f_n'\) Düzgün Yakınsamalı?)</div>
    </div>
    <span class="slide-badge">Kap. 7.2 • Skript S. 55</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Türev almak, eğrinin <strong>eğimini</strong> ölçer ve yüksek frekanslı minik titremelere karşı aşırı hassastır! Örneğin \(f_n(x) = \frac{\sin(nx)}{n}\) dalgası, genliği \(\frac{1}{n} \to 0\) olduğu için \(f(x) \equiv 0\) doğrusuna <strong>düzgün</strong> yakınsar (tüm grafik sıfıra yapışır). Ama türevi \(f_n'(x) = \cos(nx)\) sürekli \(-1\) ile \(+1\) arasında çılgınca salınır ve \(f'(x) = 0\)'a yakınsamaz (hatta \(x=0\)'da \(f_n'(0)=1 \neq 0\))! Bu yüzden türev ile limiti yer değiştirmek için \(f_n\)'nin düzgün yakınsaması <strong>yetmez</strong>; asıl <strong>türev dizisi \((f_n')\)</strong> düzgün yakınsamalıdır!</p>
  </div>

  <div class="formula-card">
    <h4>Satz 7.8 — <span class="de-term" data-tr="Limit ve türevin yer değiştirebilmesi: fₙ noktasal, fₙ' ise düzgün yakınsarsa limit türevlenebilir ve f' = lim fₙ' olur.">Vertauschbarkeit von Limes und Ableitung</span> (Skript S. 55)</h4>
    <p>\((f_n)_{n\in\mathbb{N}}\), \([a,b]\) üzerinde <span class="de-term" data-tr="Sürekli türevlenebilir (C¹): Türevi var ve türevi de sürekli olan fonksiyon.">stetig differenzierbare Funktionen</span> (sürekli türevlenebilir fonksiyonlar) dizisi olsun ve \(n\to\infty\) iken:</p>
    <ol>
      <li>\(f_n \to f\) <strong>noktasal</strong> (<em>punktweise</em>) yakınsasın (hatta tek bir \(x=a\) noktasında yakınsaması bile yeterlidir!),</li>
      <li>\((f_n')_{n\in\mathbb{N}}\) türev dizisi \([a,b]\) üzerinde <strong>düzgün</strong> (<em>gleichmäßig</em>) yakınsasın.</li>
    </ol>
    <p>O hâlde limit fonksiyonu \(f\), \([a,b]\) üzerinde sürekli türevlenebilirdir ve türev ile limit yer değiştirir:</p>
    \[ f'(x) = \lim_{n\to\infty} f_n'(x) \qquad \forall x \in [a,b]. \]
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: 1. Temel Teorem (HSDIR) ile fₙ(x)'i Türevinin İntegraline Bağla">
      <p>Her \(f_n\) sürekli türevlenebilir olduğu için Diferansiyel ve İntegral Hesabın 1. Temel Teoremi (<span class="de-term" data-tr="Diferansiyel ve İntegral Hesabın 1. Temel Teoremi: f(x) = f(a) + ∫ₐˣ f'(y) dy.">1. Hauptsatz der Differential- und Integralrechnung</span>) gereği tüm \(x \in [a,b]\) için:</p>
      \[ f_n(x) = f_n(a) + \int_a^x f_n'(y)\,dy. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Türev için doğrudan limit teoremimiz yok; ama integral için Satz 7.6 (limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\)) elimizde! Bu yüzden \(f_n\)'yi \(f_n'\)'nün integrali olarak yazıp problemi bildiğimiz integral teoremine indirgedik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: fₙ Dizisinin Kendisinin de Düzgün Yakınsadığını Göster">
      <p>Herhangi \(m, n \in \mathbb{N}\) için \(f_n(x) - f_m(x)\) farkını yazıp üçgen eşitsizliği ve integralin monotonluk özelliğini (\(x \le b\) ve \(|f_n'(y)-f_m'(y)| \ge 0\)) kullanalım:</p>
      \[ \begin{aligned} |f_n(x) - f_m(x)| &= \left|\bigl(f_n(a) - f_m(a)\bigr) + \int_a^x \bigl(f_n'(y) - f_m'(y)\bigr)\,dy\right| \\ &\le |f_n(a) - f_m(a)| + \int_a^x |f_n'(y) - f_m'(y)|\,dy \\ &\le |f_n(a) - f_m(a)| + \int_a^b |f_n'(y) - f_m'(y)|\,dy. \end{aligned} \]
      <p>Sağ taraf artık \(x\)'ten bağımsız olduğundan sol tarafın supremumunu alabiliriz:</p>
      \[ \sup_{x\in[a,b]} |f_n(x) - f_m(x)| \le |f_n(a) - f_m(a)| + (b - a)\sup_{y\in[a,b]} |f_n'(y) - f_m'(y)|. \]
      <p>\(m, n \to \infty\) iken: \(f_n(a)\) yakınsadığı için \(|f_n(a)-f_m(a)| \to 0\); \((f_n')\) düzgün yakınsadığı için Lemma 7.3 (düzgün yakınsaklık için Cauchy kriteri: \(\sup_{x\in[a,b]}|f_m(x)-f_n(x)| \to 0\) (\(m,n\to\infty\))) gereği \(\sup_{y\in[a,b]} |f_n'(y)-f_m'(y)| \to 0\). Dolayısıyla sol taraf sıfıra gider ve Lemma 7.3 gereği \(f_n \to f\) <strong>düzgün</strong> yakınsar!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece \(f_n\)'nin noktasal (hatta tek noktada) yakınsaması ile \(f_n'\)'nün düzgün yakınsamasının birleşimi, \(f_n\)'nin de otomatik olarak düzgün Cauchy dizisi olmasını zorladı.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: İntegralde Limit Al ve 1. Temel Teoremle Türeve Dön">
      <p>\((f_n')\) sürekli fonksiyonların düzgün yakınsak dizisi olduğuna göre, düzgün limitine \(f^* := \lim_{n\to\infty} f_n'\) diyelim. Satz 7.4 (limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir) gereği \(f^*\) süreklidir!</p>
      <p>Şimdi Adım 1'deki \(f_n(x) = f_n(a) + \int_a^x f_n'(y)\,dy\) eşitliğinde \(n \to \infty\) limitini alalım. Sağdaki integralde \(f_n' \to f^*\) düzgün yakınsadığından Satz 7.6 (limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\)) ile limiti integralin içine sokabiliriz:</p>
      \[ f(x) = f(a) + \int_a^x f^*(y)\,dy \qquad \forall x \in [a,b]. \]
      <p>İntegrand \(f^*\) sürekli olduğu için 1. Temel Teorem (HSDIR) bize doğrudan şu sonucu verir: \(f\) fonksiyonu \([a,b]\)'de sürekli türevlenebilirdir ve</p>
      \[ \boxed{f'(x) = f^*(x) = \lim_{n\to\infty} f_n'(x).} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce \(f^*\)'ın sürekliliğini (Satz 7.4 — limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir), sonra integral-limit değişimini (Satz 7.6 — limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\)), en sonda da sürekli fonksiyonun belirsiz integralinin türevinin kendisi olduğunu (1. Temel Teorem) zincirleyerek ispatı kapattık!</div>
    </div>
  </div>
</div>

<!-- CANLI LAB 5 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">İnteraktif Lab 5 — Fonksiyon Dizisi, \(\varepsilon\)-Tüpü &amp; Supremum Hatası</div>
    </div>
    <span class="slide-badge">Canlı SVG Laboratuvarı</span>
  </div>
  <p>Aşağıdaki canlı laboratuvarda \(n\) indeksini ve \(\varepsilon\) şerit genişliğini kaydırarak \(x^n\), \(\frac{nx}{1+n^2 x^2}\) ve \(\frac{\sin(nx)}{n}\) dizilerinin noktasal/düzgün yakınsaklık davranışlarını gözünle test et!</p>
  <div id="lab-hm3-funcseq" class="lab-mount"></div>
</div>

<!-- REZEPT + 1'E 1 PRATİK (SORU TİPİ 1) -->
<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 1 (Kap. 7.1–7.2): Noktasal vs. Düzgün Yakınsaklık &amp; Limit-İntegral/Türev Testi — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana bir \((f_n(x))\) fonksiyon dizisi ve bir \(I\) aralığı verilip <em>"Untersuchen Sie auf punktweise und gleichmäßige Konvergenz"</em> (noktasal ve düzgün yakınsaklığı inceleyin) veya \(\lim_{n\to\infty} \int_a^b f_n(x)\,dx\) sorulur.</p>
  <ol>
    <li><strong>Adım 1 — Noktasal Limit \(f(x)\):</strong> \(x\)'i sabit bir sayı gibi düşün ve \(n\to\infty\) limitini hesapla. Kritik sınır noktalarını (\(x=0\), \(x=1\), vb.) mutlaka ayrı vaka olarak incele!</li>
    <li><strong>Adım 2 — Hızlı Süreklilik Testi (Satz 7.4 — limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir):</strong> Tüm \(f_n\)'ler sürekli ama bulduğun \(f(x)\) süreksiz mi? Öyleyse yakınsaklık <strong>kesinlikle düzgün değildir</strong> — bitti!</li>
    <li><strong>Adım 3 — Supremum Hatası \(d_n = \sup_{x\in I} |f_n(x) - f(x)|\):</strong> \(f\) sürekli çıktıysa \(h_n(x) = |f_n(x) - f(x)|\) fonksiyonunun \(I\) aralığındaki maksimumunu bul: ya türevle kritik nokta \(h_n'(x_n)=0\) + uç noktaları kontrol et, ya da \(x\)'ten bağımsız bir üst sınır \(|f_n(x)-f(x)| \le c_n \to 0\) bul.</li>
    <li><strong>Adım 4 — Karar &amp; Değişim Teoremleri:</strong> \(d_n \to 0 \iff\) düzgün yakınsaklık! Düzgün yakınsaklık varsa integral ile limit yer değiştirir (Satz 7.6 — limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\)); türev ile limitin yer değiştirmesi için aynı adımları <strong>\(f_n'(x)\)</strong> için uygula (Satz 7.8 — limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\)).</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma (Soru Tipi 1 — Tepe Gezen Fonksiyon Dizisi)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Aşağıdaki fonksiyon dizisini inceleyiniz:</p>
  \[ f_n(x) = \frac{n x}{1 + n^2 x^2} \qquad (n \in \mathbb{N}) \]
  <ol>
    <li>\(I_1 = [0, 1]\) aralığında noktasal limit fonksiyonu \(f(x)\)'i bulunuz.</li>
    <li>\((f_n)\) dizisi \(I_1 = [0, 1]\) aralığında <strong>düzgün</strong> yakınsar mı? (\(\sup_{x\in[0,1]} |f_n(x)-f(x)|\) değerini tam olarak hesaplayınız!)</li>
    <li>Sabit bir \(\delta \in (0, 1)\) için aralığı \(I_2 = [\delta, 1]\) olarak kısıtlarsak, \((f_n)\) dizisi \(I_2\) üzerinde düzgün yakınsar mı?</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(x = 0\) için \(f_n(0)\) değerini doğrudan yaz; \(x > 0\) için pay ve paydayı \(n^2\) ile bölerek \(n\to\infty\) limitini al. (Dikkat: \(f(x)\) her yerde sürekli çıksa bile hemen düzgün yakınsar deme!)</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(f_n(x) \ge 0\) olduğundan \(|f_n(x) - 0| = f_n(x)\)'in maksimumunu bulmak için \(x\)'e göre türev alıp \(f_n'(x) = 0\) denklemini çöz (veya \(a^2 + b^2 \ge 2ab\) aritmetik-geometrik eşitsizliğini \(1 + (nx)^2 \ge 2nx\) şeklinde kullan!).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: Kritik nokta \(x_n = \frac{1}{n} \in [0, 1]\) çıkar ve bu noktada \(f_n(1/n) = \frac{1}{2}\) elde edersin! \(I_2 = [\delta, 1]\) üzerinde ise \(x \ge \delta\) olduğundan \(f_n(x) \le \frac{nx}{n^2 x^2} = \frac{1}{nx} \le \frac{1}{n\delta}\).</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Noktasal Limit \(f(x)\):</strong></p>
      <ul>
        <li>\(x = 0\) için: \(f_n(0) = \frac{n \cdot 0}{1 + 0} = 0 \implies \lim_{n\to\infty} f_n(0) = 0\).</li>
        <li>Sabit \(x \in (0, 1]\) için payı ve paydayı \(n^2\) ile bölelim:
          \[ f_n(x) = \frac{\frac{x}{n}}{\frac{1}{n^2} + x^2} \xrightarrow{n\to\infty} \frac{0}{0 + x^2} = 0. \]
        </li>
      </ul>
      <p>Yani tüm \(x \in [0, 1]\) için noktasal limit <strong>\(f(x) \equiv 0\)</strong> (sürekli bir fonksiyon!).</p>

      <p><strong>2. \(I_1 = [0, 1]\) Üzerinde Düzgün Yakınsaklık Kontrolü:</strong></p>
      <p>\(x \ge 0\) için \(f_n(x) \ge 0\) olduğundan \(|f_n(x) - f(x)| = f_n(x)\). Bölüm kuralıyla \(x\)'e göre türev alalım:</p>
      \[ f_n'(x) = \frac{n(1 + n^2 x^2) - (nx)(2n^2 x)}{(1 + n^2 x^2)^2} = \frac{n(1 - n^2 x^2)}{(1 + n^2 x^2)^2}. \]
      <p>\(f_n'(x) = 0 \iff 1 - n^2 x^2 = 0 \iff x = \frac{1}{n}\) (çünkü \(x \ge 0\)). \(x < \frac{1}{n}\) iken \(f_n'(x) > 0\) (artan) ve \(x > \frac{1}{n}\) iken \(f_n'(x) < 0\) (azalan) olduğundan, \(x_n = \frac{1}{n} \in (0, 1]\) global maksimum noktasıdır! Yerine koyalım:</p>
      \[ \sup_{x\in[0,1]} |f_n(x) - 0| = f_n\!\left(\frac{1}{n}\right) = \frac{n \cdot \frac{1}{n}}{1 + n^2 \cdot \frac{1}{n^2}} = \frac{1}{1 + 1} = \frac{1}{2}. \]
      <p>\(\lim_{n\to\infty} \frac{1}{2} = \frac{1}{2} \neq 0\) olduğundan \((f_n)\) dizisi \([0, 1]\) üzerinde <strong>düzgün yakınsamaz!</strong> (Gezen tepe noktası \(x_n = 1/n\), \(n\) büyüdükçe \(0\)'a kayar ama yüksekliği hep \(\frac{1}{2}\) kalır.)</p>

      <p><strong>3. \(I_2 = [\delta, 1]\) (\(\delta > 0\)) Üzerinde Düzgün Yakınsaklık:</strong></p>
      <p>Her \(x \in [\delta, 1]\) için paydadaki \(1\) pozitif terimini atarsak payda küçülür, dolayısıyla kesir büyür (\(1 + n^2 x^2 > n^2 x^2\)):</p>
      \[ 0 \le |f_n(x) - 0| = \frac{nx}{1 + n^2 x^2} < \frac{nx}{n^2 x^2} = \frac{1}{n x} \le \frac{1}{n \delta}. \]
      <p>Sağ taraf \(x\)'ten bağımsız olduğundan \(\sup_{x\in[\delta, 1]} |f_n(x) - 0| \le \frac{1}{n\delta} \xrightarrow{n\to\infty} 0\) çıkar! Dolayısıyla \(I_2 = [\delta, 1]\) üzerinde yakınsaklık <strong>düzgündür!</strong></p>

      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung (El İle Sağlama)</div>
        <p>Neden \([\delta, 1]\)'de düzgün oldu da \([0, 1]\)'de olmadı? Çünkü yükseklik \(\frac{1}{2}\) olan tepe \(x_n = \frac{1}{n}\) noktasında duruyor; \(n > \frac{1}{\delta}\) olduğunda bu tepe artık \([\delta, 1]\) aralığının <em>dışında</em> (solunda) kalır! Aralığın içinde yalnızca tepenin alçalan kuyruğu kalır ve o kuyruk tümüyle sıfıra çöker.</p>
      </div>
    </div>
  </details>
</div>

<!-- MINI QUIZ -->
<div class="mini-quiz" data-ans="2">
  <div class="mq-q"><strong>Anlama Kontrolü (Kap. 7.1–7.2):</strong> \((f_n)_{n\in\mathbb{N}}\), \([a,b]\) üzerinde sürekli türevlenebilir (\(C^1\)) fonksiyonların dizisi olsun. Limit ile türevin yer değiştirebilmesi — yani \(f'(x) = \lim_{n\to\infty} f_n'(x)\) — için <strong>Satz 7.8</strong>'e (Limit–Türev Takası) göre hangi koşul <em>yeterlidir</em>?</div>
  <button type="button" class="mq-opt" data-idx="0">A) Yalnızca \(f_n \to f\) düzgün yakınsaması yeterlidir.</button>
  <button type="button" class="mq-opt" data-idx="1">B) \(f_n \to f\) düzgün yakınsaması ve \(f_n'\) dizisinin noktasal yakınsaması yeterlidir.</button>
  <button type="button" class="mq-opt" data-idx="2">C) \(f_n \to f\) noktasal yakınsaması ve türev dizisi \((f_n')\) için düzgün yakınsaklık yeterlidir.</button>
  <button type="button" class="mq-opt" data-idx="3">D) \(f\) limit fonksiyonunun sürekli olması yeterlidir.</button>
  <div class="mq-fb" data-fb-correct="✓ Doğru! Satz 7.8 (limit–türev takası: fₙ → f noktasal ve fₙ′ → g düzgün yakınsarsa f∈C¹ ve f′ = g) gereği fₙ noktasal (hatta tek noktada) yakınsar ve türev dizisi (fₙ') [a,b] üzerinde düzgün yakınsarsa, f ∈ C¹ olur ve f' = lim fₙ' sağlanır." data-fb-wrong="✗ Yanlış! fₙ(x) = sin(nx)/n karşı-örneğini anımsa: fₙ → 0 düzgün yakınsadığı ve limit f ≡ 0 sürekli olduğu hâlde fₙ'(x) = cos(nx) yakınsamaz! Satz 7.8'in ana şartı türev dizisi (fₙ')'nün düzgün yakınsamasıdır (C şıkkı)."></div>
</div>

<div style="text-align:right;margin-top:16px"><button class="done-toggle" data-done="sec-hm3-k7-konv" type="button">☐ Tamamlandı İşaretle</button></div>
`;

/* ============================================================================
   HÖMA 3 — KAPITEL 7.3–7.4 (= ALTE NR. 6.3–6.4, SKRIPT S. 56–58)
   + KAP. 7.5 L² KÖPRÜSÜ (SKRIPT S. 58–60)
   FUNKTIONENREIHEN, WEIERSTRASS M-TEST, POTENZREIHEN, NORMIERTER VEKTORRAUM
   ============================================================================ */
window.SECTIONS['sec-hm3-k7-reihen'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 7.3–7.4 • Skript S. 56–58</span>
    <span class="hero-tag">WS 2026/27 Kap. 7.3–7.4 = Eski Nr. 6.3–6.4</span>
    <span class="hero-tag">+ Kap. 7.5 L² Köprüsü (S. 58–60)</span>
  </div>
  <h1>Kap. 7.3–7.4 — Fonksiyon Serileri, M-Test, Kuvvet Serileri &amp; Banach Uzayları</h1>
  <p>Sonsuz fonksiyon toplamları (\(\sum_{k=0}^\infty g_k(x)\)) ne zaman düzgün yakınsar, ne zaman terim terim türevlenip integre edilebilir? Bu modülde <strong>Weierstraß M-Testi</strong>ni, <strong>Cauchy-Hadamard</strong> yakınsaklık yarıçapını, <strong>Supremum normu</strong> ile tam normlu uzayları (\(C^0, C^k\)) ve Kap. 8 Fourier serilerine doğrudan kapı açan <strong>\(L^2\) (karesel ortalama) yakınsaklık köprüsünü</strong> eksiksiz öğreneceksin.</p>
</div>

<!-- KISALTMALAR -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Numaralandırma Notu</div>
    </div>
    <span class="slide-badge">WS 2026/27 Skript S. 56–60</span>
  </div>
  <p><strong>Numaralandırma Eşleşmesi:</strong> WS 2026/27 Skript <strong>Kap. 7.3–7.4</strong> = eski numaralandırma <strong>Kap. 6.3–6.4</strong>; ayrıca <strong>Kap. 7.5</strong> = eski <strong>Kap. 6.5</strong> (Fourier serileri için özet köprü olarak verilmiştir).</p>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>\(\limsup\)</strong> — <em>Limes superior</em> (Üst limit; bir dizinin tüm yığılma noktalarının en büyüğü)</div>
    <div class="abbr-chip"><strong>\(B_R(z_0)\)</strong> — <em>Offene Kreisscheibe / Konvergenzkreis</em> (\(z_0\) merkezli \(R\) yarıçaplı açık yakınsaklık diski)</div>
    <div class="abbr-chip"><strong>\(C^0([a,b];\mathbb{C})\)</strong> — <em>Stetige Funktionen</em> (\([a,b]\)'de sürekli karmaşık değerli fonksiyonlar uzayı)</div>
    <div class="abbr-chip"><strong>\(C^k([a,b])\)</strong> — <em>\(k\)-mal stetig differenzierbar</em> (\(k\) kez sürekli türevlenebilir fonksiyonlar uzayı)</div>
    <div class="abbr-chip"><strong>\(C^\infty\)</strong> — <em>Beliebig oft differenzierbar / glatt</em> (Sonsuz kez türevlenebilir / pürüzsüz fonksiyon)</div>
    <div class="abbr-chip"><strong>\(\mathcal{R}([a,b];\mathbb{C})\)</strong> — <em>Riemann-integrierbare Funktionen</em> (Riemann anlamında integre edilebilir fonksiyonlar)</div>
    <div class="abbr-chip"><strong>\(L^2((a,b);\mathbb{C})\)</strong> — <em>Hilbertraum quadratisch integrierbarer Funktionen</em> (Karesel integre edilebilir fonksiyonlar Hilbert uzayı)</div>
    <div class="abbr-chip"><strong>\(\|\cdot\|_{\sup},\; \|\cdot\|_2\)</strong> — <em>Supremumsnorm, \(L^2\)-Norm</em> (En büyük değer normu ve karesel ortalama normu)</div>
  </div>
</div>

<!-- 1. KAP 7.3 FUNKTIONENREIHEN & WEIERSTRASS M-TEST -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Fonksiyon Serileri &amp; Weierstraß M-Testi — Satz 7.9</div>
    </div>
    <span class="slide-badge">Kap. 7.3 (= eski 6.3) • Skript S. 56</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bir fonksiyon serisi \(f(x) = \sum_{k=0}^\infty g_k(x)\), aslında kısmi toplamlarının oluşturduğu \(f_n(x) = \sum_{k=0}^n g_k(x)\) fonksiyon dizisinden başka bir şey değildir! Peki \(x\)'in her değerinde bu toplamın düzgün yakınsadığını nasıl zahmetsizce kanıtlarız? Her bir \(|g_k(x)|\) teriminin üzerine \(x\)'ten <strong>tamamen bağımsız</strong> bir "çatı sayısı" \(M_k\) koy! Eğer bu çatı sayılarının toplamı \(\sum M_k\) sonluysa, altındaki fonksiyonlar hangi \(x\)'te ne kadar kıvrılırsa kıvrılsın serimiz <strong>düzgün yakınsamak zorundadır!</strong></p>
  </div>

  <p>Analizde ve mühendislikte karşımıza çıkan en önemli iki fonksiyon serisi türü şunlardır:</p>
  <ul>
    <li><span class="de-term" data-tr="Kuvvet serisi: gₖ(x) = aₖ(x−x₀)ᵏ biçimindeki polinomların sonsuz toplamı (ör. Taylor serileri).">Potenzreihen</span> (Kuvvet serileri): \(g_k(x) = a_k (x - x_0)^k\) (gerçel veya karmaşık).</li>
    <li><span class="de-term" data-tr="Fourier serisi: gₖ(x) = cₖ e^{ikx} biçimindeki harmonik salınımların sonsuz toplamı (Kap. 8'in ana konusu!).">Fourierreihen</span> (Fourier serileri): \(g_k(x) = c_k e^{ikx}\).</li>
  </ul>

  <div class="formula-card">
    <h4>Satz 7.9 — <span class="de-term" data-tr="Weierstraß M-Testi: |gₖ(x)| ≤ Mₖ ve ∑Mₖ < ∞ ise fonksiyon serisi düzgün yakınsar.">Weierstraßscher M-Test</span> (Skript S. 56)</h4>
    <p>\(g_k : [a,b] \to \mathbb{C}\) fonksiyon dizisi için \(x\)'ten bağımsız \(M_k \ge 0\) sayıları bulunsun öyle ki:</p>
    \[ |g_k(x)| \le M_k \quad \forall x \in [a,b] \qquad \text{ve} \qquad \sum_{k=0}^\infty M_k < \infty. \]
    <p>O hâlde kısmi toplamlar dizisi \(f_n(x) = \sum_{k=0}^n g_k(x)\), \(x \in [a,b]\) üzerinde <strong>düzgün yakınsar</strong>.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Kısmi Toplamların Farkını Yaz (m < n)">
      <p>Lemma 7.3'teki (düzgün Cauchy kriteri) \(\sup_{x\in[a,b]} |f_m(x) - f_n(x)|\) ifadesini \(m < n\) için açalım. İlk \(m+1\) terim (\(k=0, \dots, m\)) birbirini götürür:</p>
      \[ f_n(x) - f_m(x) = \sum_{k=0}^n g_k(x) - \sum_{k=0}^m g_k(x) = \sum_{k=m+1}^n g_k(x). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Limit fonksiyonu \(f(x)\)'i bilmediğimiz için doğrudan Cauchy kriterini (Lemma 7.3 — düzgün yakınsaklık için Cauchy kriteri: \(\sup_{x\in[a,b]}|f_m(x)-f_n(x)| \to 0\) (\(m,n\to\infty\))) hedefliyoruz; bu yüzden iki kısmi toplamın farkını sadece "kuyruk terimleri" olarak yazdık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Üçgen Eşitsizliği ve Mₖ Sınırını Uygula">
      <p>Sonlu toplamda üçgen eşitsizliği \(\left|\sum g_k(x)\right| \le \sum |g_k(x)|\) ve hipotezimiz \(|g_k(x)| \le M_k\) ile:</p>
      \[ \sup_{x\in[a,b]} |f_m(x) - f_n(x)| = \sup_{x\in[a,b]} \left|\sum_{k=m+1}^n g_k(x)\right| \le \sum_{k=m+1}^n M_k \le \sum_{k=m+1}^\infty M_k. \]
      <p>Sayı serisi \(\sum_{k=0}^\infty M_k < \infty\) yakınsak olduğundan, bu serinin kuyruğu \(m \to \infty\) iken sıfıra gider: \(\sum_{k=m+1}^\infty M_k \to 0\). Dolayısıyla Lemma 7.3 gereği \((f_n)\) düzgün yakınsar!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her \(|g_k(x)|\)'i sabit \(M_k\) ile üstten sınırlandırınca \(x\) değişkeni eşitsizliğin sağ tarafından tamamen yok oldu; böylece supremum otomatik olarak yakınsak sayı serisinin sıfıra giden kuyruğuyla sınırlandı.</div>
    </div>
  </div>
</div>

<!-- 2. POTENZREIHEN, CAUCHY-HADAMARD, SATZ 7.10 & C^∞ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Kuvvet Serileri, Cauchy-Hadamard, Satz 7.10 &amp; Terim Terim Türev</div>
    </div>
    <span class="slide-badge">Kap. 7.3 • Skript S. 56–57</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bir <span class="de-term" data-tr="Kuvvet serisi: Merkez x₀ (veya z₀) etrafında (x−x₀)ᵏ kuvvetlerinin ağırlıklı toplamı.">Potenzreihe</span> (kuvvet serisi) \(\sum_{k=0}^\infty a_k (x - x_0)^k\), karmaşık düzlemde \(z_0\) merkezli bir radar dairesi çizer! Yarıçapı \(R\) olan bu <span class="de-term" data-tr="Yakınsaklık çemberi/diski: |z−z₀| < R iç bölgesi, serinin mutlak yakınsadığı alan.">Konvergenzkreis</span> (yakınsaklık diski) içinde seri taş gibi sağlamdır: içeriye en ufak bir güvenlik payı bıraktığın her \(|z-z_0| \le r < R\) diskinde <strong>düzgün yakınsar</strong>, sonsuz kez türevlenebilir (\(C^\infty\)) ve terim terim türev/integral alınabilir! Dışında (\(|z-z_0| > R\)) kesinlikle ıraksar. Tam sınır çemberi (\(|z-z_0| = R\)) ise mayın tarlasıdır — orada genel kural yoktur, tek tek elle test edilir!</p>
  </div>

  <div class="formula-card">
    <h4>Yakınsaklık Yarıçapı (<span class="de-term" data-tr="Yakınsaklık yarıçapı R: |z−z₀| < R içinde yakınsaklık, |z−z₀| >R dışında ıraksaklık sınırı.">Konvergenzradius</span>) &amp; Cauchy-Hadamard Formülü (Skript S. 56–57)</h4>
    <p>\(\sum_{k=0}^\infty a_k (x-x_0)^k\) (veya karmaşık hâlde \(\sum_{k=0}^\infty c_k (z-z_0)^k\)) kuvvet serisinin yakınsaklık yarıçapı:</p>
    \[ R := \sup\left\{|y| : \sum_{k=0}^\infty a_k y^k \text{ konvergent}\right\} = \sup\left\{r > 0 : \sum_{k=0}^\infty |a_k| r^k < \infty\right\}. \]
    <p><strong>Formel von Cauchy-Hadamard (Her zaman geçerli kesin formül):</strong></p>
    \[ \boxed{R = \frac{1}{\limsup_{k\to\infty} \sqrt[k]{|a_k|}}} \qquad \left(\text{Kabul: } \frac{1}{0} = \infty,\; \frac{1}{\infty} = 0\right). \]
    <p><em>Pratik Kısayol (Oran Testi):</em> Eğer \(a_k \neq 0\) ve \(\lim_{k\to\infty} \left|\frac{a_k}{a_{k+1}}\right|\) limiti varsa (özellikle faktöriyel veya \(c^k\) içeren serilerde), \(R\) doğrudan bu limite eşittir! (Limit yoksa — örneğin çift ve tek indeksler farklı kurala uyuyorsa — mutlaka Cauchy-Hadamard \(\limsup\) formülü kullanılır!)</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Tip / Rol</th></tr>
      </thead>
      <tbody>
        <tr><td>\(M_k \ge 0\)</td><td>Majorante (Weierstraß M-Test)</td><td>\(x\)'ten bağımsız üst sınır (\(|g_k(x)| \le M_k,\; \sum M_k < \infty\))</td><td>Gerçel sayı dizisi</td></tr>
        <tr><td>\(R\)</td><td>Konvergenzradius</td><td>Kuvvet serisinin yakınsaklık yarıçapı (Cauchy-Hadamard)</td><td>\([0, \infty]\)</td></tr>
        <tr><td>\(B_R(z_0)\)</td><td>Konvergenzkreis</td><td>\(z_0\) merkezli, \(R\) yarıçaplı açık yakınsaklık diski</td><td>\(\subset \mathbb{C}\)</td></tr>
        <tr><td>\(\|f\|_{\sup},\; \|f\|_{C^k}\)</td><td>Supremumsnorm / \(C^k\)-Norm</td><td>Fonksiyonun (ve \(k\). mertebeye kadar türevlerinin) maksimum genliği</td><td>\(\ge 0\) (Norm)</td></tr>
        <tr><td>\(\langle f, g \rangle,\; \|f\|_2\)</td><td>Hermitesches Skalarprodukt / \(L^2\)-Halbnorm</td><td>\(\frac{1}{b-a}\int_a^b f(x)\overline{g(x)}\,dx\) ve karesel ortalama uzunluğu</td><td>\(\mathbb{C}\) / \(\ge 0\)</td></tr>
      </tbody>
    </table>
  </div>

  <!-- KONVERGENZKREIS SVG -->
  <div class="diagram-box">
    <svg viewBox="0 0 680 230" width="680" height="230" role="img" aria-label="Karmaşık düzlemde yakınsaklık çemberi B_R(z₀) ve r < R düzgün yakınsaklık bölgesi">
      <defs>
        <marker id="k7-pr-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Complex plane axes -->
      <line x1="35" y1="120" x2="365" y2="120" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k7-pr-arr)" />
      <line x1="115" y1="215" x2="115" y2="18" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k7-pr-arr)" />
      <text x="370" y="124" font-size="11" font-weight="700" fill="var(--text-muted)">Re(z)</text>
      <text x="122" y="26" font-size="11" font-weight="700" fill="var(--text-muted)">Im(z)</text>

      <!-- Outer divergence zone label -->
      <text x="292" y="38" font-size="11" font-weight="800" fill="var(--accent-red)">|z − z₀| &gt; R: Iraksak!</text>

      <!-- Open disk B_R(z_0) -->
      <circle cx="205" cy="110" r="82" fill="var(--rwth-blue-light)" fill-opacity="0.55" stroke="var(--accent-amber)" stroke-width="3" stroke-dasharray="7,4" />
      <!-- Inner closed disk |z - z_0| <= r < R -->
      <circle cx="205" cy="110" r="56" fill="var(--accent-green-bg)" fill-opacity="0.82" stroke="var(--accent-green)" stroke-width="2.2" />
      <!-- Center z_0 -->
      <circle cx="205" cy="110" r="3.5" fill="var(--rwth-blue)" />
      <text x="195" y="103" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">z₀</text>
      <!-- Radii r and R -->
      <line x1="205" y1="110" x2="253" y2="82" stroke="var(--accent-green)" stroke-width="2" />
      <text x="234" y="88" font-size="11" font-weight="800" fill="var(--accent-green)">r</text>
      <line x1="205" y1="110" x2="275" y2="152" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="252" y="132" font-size="11" font-weight="800" fill="var(--accent-amber)">R</text>

      <!-- Right legend cards -->
      <rect x="405" y="24" width="255" height="50" rx="8" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.5" />
      <text x="417" y="44" font-size="11.5" font-weight="800" fill="var(--accent-green)">① İç Kapalı Disk: |z − z₀| ≤ r &lt; R</text>
      <text x="417" y="62" font-size="10.8" fill="var(--text)">M-Testi ile DÜZGÜN yakınsaklık + C∞!</text>

      <rect x="405" y="86" width="255" height="58" rx="8" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.5" />
      <text x="417" y="106" font-size="11.5" font-weight="800" fill="var(--accent-amber)">② Sınır Çemberi: |z − z₀| = R</text>
      <text x="417" y="123" font-size="10.8" fill="var(--text)">Genel kural YOK! Her sınır noktası</text>
      <text x="417" y="137" font-size="10.8" fill="var(--text)">ayrı ayrı test edilmelidir!</text>

      <rect x="405" y="156" width="255" height="48" rx="8" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="1.5" />
      <text x="417" y="176" font-size="11.5" font-weight="800" fill="var(--accent-red)">③ Dış Bölge: |z − z₀| &gt; R</text>
      <text x="417" y="194" font-size="10.8" fill="var(--text)">Terimler sıfıra gitmez → kesin ıraksak.</text>
    </svg>
    <div class="diagram-caption">Yakınsaklık çemberi \(B_R(z_0) = \{z\in\mathbb{C} : |z-z_0| < R\}\). Tüm açık diskte mutlak yakınsaklık ve \(C^\infty\) süreklilik vardır; düzgün yakınsaklık her küçük \(r < R\) için \(|z-z_0|\le r\) üzerinde garanti edilir.</div>
  </div>

  <div class="formula-card">
    <h4>Satz 7.10 — Kuvvet Serilerinin Düzgün Yakınsaklığı ve Sürekliliği (Skript S. 57)</h4>
    <p>\(\sum_{k=0}^\infty a_k (x-x_0)^k\) kuvvet serisinin yakınsaklık yarıçapı \(R > 0\) ve \(0 < r < R\) olsun. O hâlde kısmi toplamlar dizisi \(f_n(x) = \sum_{k=0}^n a_k (x-x_0)^k\), tüm \(|x-x_0| \le r\) için <strong>düzgün yakınsar</strong>. Dolayısıyla kuvvet serisi, açık aralık/disk \(|x-x_0| < R\) içinde <strong>sürekli</strong> bir fonksiyon tanımlar. (Aynı sonuç ve ispat karmaşık \(\sum_{k=0}^\infty c_k(z-z_0)^k\) için birebir geçerlidir!)</p>
    <p><strong>İspat (M-Testi ile 3 satır):</strong> \(|x-x_0| \le r < R\) için her terimi üstten sınırlandıralım:</p>
    \[ |g_k(x)| = |a_k (x - x_0)^k| = |a_k|\,|x - x_0|^k \le |a_k|\,r^k =: M_k. \]
    <p>\(r < R\) olduğundan yakınsaklık yarıçapı tanımı gereği \(\sum_{k=0}^\infty M_k = \sum_{k=0}^\infty |a_k|\,r^k < \infty\) sağlanır. Satz 7.9 (Weierstraß M-Testi) ile seri \(|x-x_0| \le r\) üzerinde düzgün yakınsar. Her kısmi toplam \(f_n\) bir polinom (sürekli) olduğundan Satz 7.4 gereği limit fonksiyonu \(|x-x_0| \le r\) üzerinde süreklidir. \(r\), \(R\)'ye keyfi kadar yakın seçilebildiği için süreklilik tüm açık bölge \(|x-x_0| < R\)'de geçerlidir!</p>
  </div>

  <div class="formula-card">
    <h4>Kuvvet Serilerinin Türevlenebilirliği — \(C^\infty\) Pürüzsüzlük (Skript S. 57)</h4>
    <p>\(f(x) = \sum_{k=0}^\infty a_k (x-x_0)^k\) serisinin yakınsaklık yarıçapı \(R > 0\) olsun. Terim terim türevle elde edilen formal türev serisi \(\sum_{k=1}^\infty k a_k (x-x_0)^{k-1}\) de <strong>tam olarak aynı yakınsaklık yarıçapına \(R\)</strong> sahiptir! <em>Neden?</em> Çünkü \(\lim_{k\to\infty} \sqrt[k]{k} = \lim_{k\to\infty} e^{(\ln k)/k} = e^0 = 1\) olduğundan:</p>
    \[ \limsup_{k\to\infty} \sqrt[k]{|k a_k|} = \left(\lim_{k\to\infty} \sqrt[k]{k}\right) \cdot \limsup_{k\to\infty} \sqrt[k]{|a_k|} = 1 \cdot \frac{1}{R} = \frac{1}{R}. \]
    <p>Dolayısıyla türev serisi de her \(|x-x_0| \le r < R\) aralığında düzgün yakınsar (Satz 7.10). Artık Satz 7.8 (türev-limit değişimi) devrededir: \(f\), \(|x-x_0| < R\) içinde sürekli türevlenebilirdir ve:</p>
    \[ f'(x) = \frac{d}{dx}\left[\sum_{k=0}^\infty a_k (x-x_0)^k\right] = \sum_{k=1}^\infty k a_k (x-x_0)^{k-1} \qquad (|x - x_0| < R). \]
    <p>Aynı argüman \(f'\), \(f''\), \(f'''\), \(\dots\) için tümevarımla (<em>induktiv</em>) sonsuz kez tekrarlanabildiğinden, kuvvet serileri yakınsaklık yarıçapları içinde <strong>sonsuz kez türevlenebilir (\(C^\infty\), beliebig glatt)</strong> fonksiyonlardır!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">Sınır Noktası \(|x - x_0| = R\) Tuzağı (3 Ünlü Örnek!)</div>
    <p>Aşağıdaki üç kuvvet serisinin hepsinin yakınsaklık yarıçapı \(R = 1\)'dir, ama sınırda (\(x = \pm 1\)) tamamen farklı davranırlar:</p>
    <ul>
      <li>\(\sum_{k=0}^\infty x^k\): \(x = +1\) ve \(x = -1\) için terimler \(0\)'a gitmez \(\implies\) <strong>her iki uçta ıraksak</strong>.</li>
      <li>\(\sum_{k=1}^\infty \frac{x^k}{k}\): \(x = +1\) harmonik seri (ıraksak), \(x = -1\) alterne harmonik seri (Leibniz kriteriyle yakınsak!) \(\implies\) <strong>sadece sol uçta yakınsak</strong>.</li>
      <li>\(\sum_{k=1}^\infty \frac{x^k}{k^2}\): \(x = \pm 1\) için \(|x^k/k^2| = 1/k^2\) (\(\sum 1/k^2 < \infty\)) \(\implies\) <strong>her iki uçta mutlak ve hatta \([-1,1]\)'de düzgün yakınsak!</strong></li>
    </ul>
  </div>
</div>

<!-- 3. KAP 7.4 NORMIERTER VEKTORRAUM & SATZ 7.11 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Normlu Vektör Uzayı &amp; Tamlık (Banach Uzayı) — Kap. 7.4 &amp; Satz 7.11</div>
    </div>
    <span class="slide-badge">Kap. 7.4 (= eski 6.4) • Skript S. 58</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Lineer cebirde \(\mathbb{R}^n\) vektörlerinin uzunluğunu Öklid normu \(\|\mathbf{v}\|\) ile ölçüyorduk. Şimdi <strong>fonksiyonları birer vektör</strong> gibi görelim! İki fonksiyon toplandığında yine fonksiyon olur, bir skaler \(\lambda\) ile çarpıldığında yine fonksiyon olur. Peki bir \(f : [a,b]\to\mathbb{C}\) fonksiyonunun "uzunluğunu" nasıl ölçeriz? En büyük tepe yüksekliğiyle! İşte <span class="de-term" data-tr="Supremum normu: Bir fonksiyonun [a,b] aralığındaki en büyük mutlak değeri ‖f‖_sup = sup |f(x)|.">Supremumsnorm</span> \(\|f\|_{\sup}\) sayesinde "düzgün yakınsaklık" bir anda bildiğimiz vektör mesafesi \(\|f_n - f\|_{\sup} \to 0\) hâline gelir!</p>
  </div>

  <div class="formula-card">
    <h4>Supremum Normu ve 3 Norm Aksiyomu (Skript S. 58)</h4>
    <p>Sınırlı \(f : [a,b] \to \mathbb{C}\) fonksiyonları için <strong>Supremum normu</strong> şöyle tanımlanır:</p>
    \[ \|f\|_{\sup} := \sup_{x\in[a,b]} |f(x)|. \]
    <p>Bir fonksiyonun norm olabilmesi için gereken 3 aksiyomun hepsi \(\|\cdot\|_{\sup}\) tarafından sağlanır:</p>
    <ol>
      <li><strong>Pozitif Belirlilik (<em>Positive Definitheit</em>):</strong> \(\|f\|_{\sup} \ge 0\) ve \(\|f\|_{\sup} = 0 \iff f \equiv 0\) (yani tüm \(x\in[a,b]\) için \(f(x)=0\)).</li>
      <li><strong>Homojenlik (<em>Homogenität</em>):</strong> Her \(\lambda \in \mathbb{C}\) skaleri için \(\|\lambda f\|_{\sup} = \sup_{x\in[a,b]} |\lambda f(x)| = |\lambda|\sup_{x\in[a,b]}|f(x)| = |\lambda|\,\|f\|_{\sup}\).</li>
      <li><strong>Üçgen Eşitsizliği (<em>Dreiecksungleichung</em>):</strong> Her \(x\in[a,b]\) için \(|f(x)+g(x)| \le |f(x)|+|g(x)| \le \|f\|_{\sup} + \|g\|_{\sup}\) olduğundan supremum alındığında \(\|f + g\|_{\sup} \le \|f\|_{\sup} + \|g\|_{\sup}\).</li>
    </ol>
    <p>Bu normla birlikte düzgün Cauchy koşulu (Lemma 7.3 — düzgün yakınsaklık için Cauchy kriteri: \(\sup_{x\in[a,b]}|f_m(x)-f_n(x)| \to 0\) (\(m,n\to\infty\))) tek bir satırda şöyle özetlenir:</p>
    \[ \|f_m - f_n\|_{\sup} \to 0 \qquad \text{für } m, n \to \infty. \]
  </div>

  <div class="formula-card">
    <h4>Satz 7.11 — <span class="de-term" data-tr="Tam normlu vektör uzayı (Banach uzayı): İçindeki her Cauchy dizisinin limitinin yine aynı uzayda kaldığı normlu uzay.">Vollständige normierte Vektorräume</span> (\(C^0\) ve \(C^k\), Skript S. 58)</h4>
    <p>\([a,b]\) aralığındaki sürekli fonksiyonlar uzayı</p>
    \[ C^0([a,b]; \mathbb{C}) := \{f : [a,b] \to \mathbb{C} \text{ stetig}\} \]
    <p>Supremum normu \(\|f\|_{C^0} \equiv \|f\|_{\sup}\) ile birlikte <strong>tam normlu bir vektör uzayıdır</strong> (<em>Banachraum</em> — yani her Cauchy dizisinin limiti yine \(C^0([a,b];\mathbb{C})\) içindedir; çünkü Lemma 7.3 — düzgün yakınsaklık için Cauchy kriteri: \(\sup_{x\in[a,b]}|f_m(x)-f_n(x)| \to 0\) (\(m,n\to\infty\)) — düzgün limiti, Satz 7.4 — limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir — ise bu limitin sürekliliğini garanti eder!).</p>
    <p>Benzer şekilde, \(k\) kez sürekli türevlenebilir fonksiyonların oluşturduğu \(C^k([a,b])\) ve \(C^k([a,b];\mathbb{C})\) uzayları da aşağıdaki \(C^k\)-normu ile <strong>tam normlu vektör uzaylarıdır</strong> (Satz 7.8'in — limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\) — \(k\) kez uygulanmasıyla!):</p>
    \[ \|f\|_{C^k} := \sup_{x\in[a,b]} \sum_{i=0}^k \left|f^{(i)}(x)\right|. \]
  </div>
</div>

<!-- 4. KAP 7.5 KÖPRÜSÜ: L² KONVERGENZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Kap. 7.5 Köprüsü: Karesel Ortalamada Yakınsaklık (\(L^2\)-Konvergenz)</div>
    </div>
    <span class="slide-badge">Kap. 7.5 Köprüsü • Skript S. 58–60</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi — Neden Supremum Normu Fourier Serilerine Yetmez?</div>
    <p>Supremum normu (\(\|\cdot\|_{\sup}\)) tek bir noktadaki sıçramaya bile tahammül edemez: sürekli kosinüs/sinüs toplamları (Fourier polinomları) kare dalga veya testere dişi gibi sıçramalı bir sinyale <strong>asla</strong> düzgün yakınsayamaz (Satz 7.4 — limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir — engel olur!). Mühendislikte sinyal hatasını tek bir noktadaki sivri uçla değil, toplam <strong>hata enerjisiyle</strong> (integral \(\int |f_n-f|^2\,dx\)) ölçeriz. İşte bu enerji yaklaşımı <span class="de-term" data-tr="Karesel ortalamada yakınsaklık (L²-yakınsaklık): Hata karesinin integrali sıfıra gider; sıçramalı fonksiyonları da kapsar.">Konvergenz im quadratischen Mittel</span> (\(L^2\)-yakınsaklık) adını alır ve Kap. 8'in kalbidir!</p>
  </div>

  <div class="formula-card">
    <h4>Definition 7.12, Hermitesches Skalarprodukt &amp; Bemerkung 7.14 (Skript S. 59)</h4>
    <p>\(\mathcal{R}([a,b];\mathbb{C})\), \([a,b]\) üzerinde Riemann-integre edilebilir (tüm sürekli ve parçalı sürekli fonksiyonları içeren) karmaşık değerli fonksiyonların vektör uzayı olsun.</p>
    <ul>
      <li><strong>Def. 7.12 (\(L^2\)-Konvergenz):</strong> \((f_n), f \in \mathcal{R}([a,b];\mathbb{C})\) için \(f_n \to f\) <em>karesel ortalamada yakınsar</em> \(\iff\)
        \[ \lim_{n\to\infty} \int_a^b |f_n(x) - f(x)|^2\,dx = 0. \]
        <em>(Bem. 7.13: Düzgün yakınsaklık \(\implies L^2\)-yakınsaklık, çünkü \(\int_a^b |f_n-f|^2\,dx \le (b-a)\|f_n-f\|_{\sup}^2 \to 0\); ancak tersi doğru değildir!)</em>
      </li>
      <li><strong>Hermitesches Skalarprodukt (<span class="de-term" data-tr="Hermitik iç çarpım: İkinci fonksiyona karmaşık eşlenik uygulanarak tanımlanan fonksiyon iç çarpımı ⟨f,g⟩.">Hermitesches Skalarprodukt</span>) &amp; \(L^2\)-Normu:</strong>
        \[ \langle f, g \rangle := \frac{1}{b-a} \int_a^b f(x)\,\overline{g(x)}\,dx, \qquad \|f\|_2^2 := \langle f, f \rangle = \frac{1}{b-a} \int_a^b |f(x)|^2\,dx. \]
      </li>
      <li><strong>Bemerkung 7.14 (Halbnorm Uyarısı!):</strong> \(\mathcal{R}([a,b];\mathbb{C})\) üzerinde \(\|\cdot\|_2\) kelimenin tam anlamıyla bir norm değil, yalnızca bir <span class="de-term" data-tr="Yarı norm (Halbnorm): Homojenlik ve üçgen eşitsizliği sağlanır ama ‖f‖=0 olması f≡0 olmasını gerektirmez.">Halbnorm</span>'dur! Çünkü sonlu sayıda noktada sıfırdan farklı (örneğin \(f(0)=5\), diğer tüm \(x\)'lerde \(f(x)=0\)) bir fonksiyonun integrali sıfırdır: \(\|f\|_2 = 0\), ama \(f \not\equiv 0\)!</li>
    </ul>
  </div>

  <div class="formula-card">
    <h4>Lemma 7.15, Lemma 7.16 &amp; Hilbertraum \(L^2((a,b);\mathbb{C})\) (Skript S. 59–60)</h4>
    <ul>
      <li><strong>Lemma 7.15:</strong> Tüm \(f, g \in \mathcal{R}([a,b];\mathbb{C})\) için <strong>Üçgen Eşitsizliği</strong> \(\|f+g\|_2 \le \|f\|_2 + \|g\|_2\) ve <strong>Cauchy-Schwarz Eşitsizliği</strong> \(|\langle f, g \rangle| \le \|f\|_2\,\|g\|_2\) geçerlidir.</li>
      <li><strong>Lemma 7.16 (\(L^2\)-Yakınsaklıkta İntegral Değişimi!):</strong> Sınırlı \([a,b]\) aralığında \(f_n \to f\) karesel ortalamada yakınsıyorsa (\(\|f_n - f\|_2 \to 0\)), integral ve limit yine yer değiştirir:
        \[ \lim_{n\to\infty} \int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx. \]
        <strong>İspat (Cauchy-Schwarz ile 2 satır — \(1\) fonksiyonunu \(g\equiv 1\) seçiyoruz!):</strong>
        \[ \left|\int_a^b f_n(x)\,dx - \int_a^b f(x)\,dx\right| \le \int_a^b 1 \cdot |f_n(x) - f(x)|\,dx \le (b-a)^{1/2} \left(\int_a^b |f_n(x) - f(x)|^2\,dx\right)^{1/2} \xrightarrow{n\to\infty} 0. \]
      </li>
      <li><strong>Hilbertraum \(L^2((a,b);\mathbb{C})\) (Skript S. 60):</strong> \(\mathcal{R}((a,b);\mathbb{C})\) uzayı \(\|\cdot\|_2\) normuna göre tam değildir. \(L^2\)-Cauchy dizilerinin tamamlanmasıyla ve Lebesgue anlamında <span class="de-term" data-tr="Hemen hemen her yerde (fast überall): Ölçüsü sıfır olan noktalar (ör. sonlu/sayılabilir sıçrama noktaları) dışında her yerde.">fast überall</span> (hemen hemen her yerde) eşit olan fonksiyonların tek bir denklik sınıfında özdeşleştirilmesiyle tam bir iç çarpım uzayı — yani <strong><span class="de-term" data-tr="Hilbert uzayı: İç çarpımdan türetilen normuna göre tam olan vektör uzayı (L² bunun baş örneğidir).">Hilbertraum</span> \(L^2((a,b);\mathbb{C})\)</strong> — elde edilir!</li>
    </ul>
  </div>
</div>

<!-- REZEPT + 1'E 1 PRATİK (SORU TİPİ 2) -->
<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 2 (Kap. 7.3–7.4): M-Testi, Yakınsaklık Yarıçapı \(R\) ve Terim Terim Türev — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana bir \(\sum g_k(x)\) fonksiyon serisi veya \(\sum a_k(x-x_0)^k\) kuvvet serisi verilip düzgün yakınsaklık, süreklilik, yakınsaklık yarıçapı \(R\), sınır noktaları veya türevlenebilirlik sorulur.</p>
  <ol>
    <li><strong>Trigonometrik / Genel Seri \(\sum g_k(x)\) ise:</strong> \(|\sin(\dots)| \le 1\), \(|\cos(\dots)| \le 1\), \(|e^{ikx}| = 1\) sınırlarını kullanarak \(|g_k(x)| \le M_k\) bul. \(\sum M_k < \infty\) (ör. \(p\)-serisi \(\sum \frac{1}{k^p}\) için \(p > 1\) veya geometrik seri \(q^k\) için \(|q|<1\)) ise <strong>Satz 7.9 (M-Testi)</strong> \(\implies\) düzgün yakınsaklık!</li>
    <li><strong>Kuvvet Serisi \(\sum a_k(x-x_0)^k\) ise:</strong> Önce merkezi \(x_0\) ve katsayı \(a_k\)'yı ayır (eksik kuvvetler varsa \(a_k = 0\) olduğuna dikkat et — ör. \(x^{2k}\) varsa doğrudan kök testi veya \(w=x^2\) koy!).</li>
    <li><strong>\(R\)'yi Hesapla:</strong> Cauchy-Hadamard \(R = 1 / \limsup \sqrt[k]{|a_k|}\) (veya limit varsa \(R = \lim |a_k/a_{k+1}|\)).</li>
    <li><strong>Sınır Noktalarını Tek Tek Kontrol Et:</strong> \(x = x_0 - R\) ve \(x = x_0 + R\) değerlerini seriye yerleştirip sayı serisi testi (Leibniz, \(p\)-seri, ıraksaklık testi) uygula.</li>
    <li><strong>Türevlenebilirlik / Süreklilik:</strong> Kuvvet serisi \((x_0-R, x_0+R)\) içinde otomatik olarak \(C^\infty\)'dur (Satz 7.10: kuvvet serisi \(\sum a_k(x-x_0)^k\) her kompakt \(|x-x_0|\le r < R\) alt kümesinde düzgün yakınsar ve \(|x-x_0|<R\)'de \(C^\infty\)'dur). Genel seride ise türev serisi \(\sum g_k'(x)\) için M-Testi + Satz 7.8 (limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\)) uygula!</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma (Soru Tipi 2 — Kuvvet Serisi \(R\) &amp; Trigonometrik M-Testi)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <ol>
    <li><strong>Kuvvet Serisi:</strong> \(f(x) = \sum_{k=1}^\infty \frac{(x - 2)^k}{k \cdot 3^k}\) kuvvet serisinin yakınsaklık yarıçapını \(R\), yakınsaklık aralığını (sınır noktaları dâhil!) ve \(f'(x)\)'in kapalı formunu belirleyiniz.</li>
    <li><strong>Trigonometrik Seri:</strong> \(h(x) = \sum_{k=1}^\infty \frac{\cos(kx)}{k^3}\) serisinin \(\mathbb{R}\) üzerinde sürekli türevlenebilir (\(C^1(\mathbb{R})\)) olduğunu Satz 7.9 (M-Testi) ve Satz 7.8 (limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\)) kullanarak kanıtlayınız.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>1. şıkta merkez \(x_0 = 2\) ve katsayı \(a_k = \frac{1}{k \cdot 3^k}\)'dır. \(R\)'yi bulduktan sonra sınır noktaları \(x = 2 - R\) ve \(x = 2 + R\)'yi tek tek seriye koy. 2. şıkta hem serinin kendisi hem de terim terim türevi için ayrı ayrı M-Testi uygulamalısın!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>1. şıkta Cauchy-Hadamard: \(\sqrt[k]{|a_k|} = \frac{1}{\sqrt[k]{k} \cdot 3}\) ve \(\sqrt[k]{k} \to 1\). Türev için \(f'(x) = \sum_{k=1}^\infty \frac{k(x-2)^{k-1}}{k \cdot 3^k}\) ifadesini geometrik seri \(\sum_{m=0}^\infty q^m = \frac{1}{1-q}\) olarak topla! 2. şıkta \(|g_k'(x)| = \left|-\frac{\sin(kx)}{k^2}\right| \le \frac{1}{k^2}\).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(R = 3\), yakınsaklık aralığı \([-1, 5)\) (solda yakınsak, sağda ıraksak!) ve \((-1, 5)\) içinde \(f'(x) = \frac{1}{5 - x}\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Kuvvet Serisi \(f(x) = \sum_{k=1}^\infty \frac{(x-2)^k}{k \cdot 3^k}\):</strong></p>
      <ul>
        <li><strong>Yakınsaklık Yarıçapı \(R\):</strong> \(a_k = \frac{1}{k \cdot 3^k}\) için Cauchy-Hadamard formülü:
          \[ \sqrt[k]{|a_k|} = \frac{1}{\sqrt[k]{k} \cdot \sqrt[k]{3^k}} = \frac{1}{\sqrt[k]{k} \cdot 3} \xrightarrow{k\to\infty} \frac{1}{1 \cdot 3} = \frac{1}{3} \implies R = \frac{1}{1/3} = 3. \]
          Merkez \(x_0 = 2\) olduğundan açık yakınsaklık aralığı \((2 - 3,\, 2 + 3) = (-1,\, 5)\)'tir.
        </li>
        <li><strong>Sınır Noktalarının Kontrolü:</strong>
          <ul>
            <li>\(x = 5\) (sağ uç): \(x - 2 = 3 \implies \sum_{k=1}^\infty \frac{3^k}{k \cdot 3^k} = \sum_{k=1}^\infty \frac{1}{k} = \infty\) (harmonik seri, <strong>ıraksak</strong>).</li>
            <li>\(x = -1\) (sol uç): \(x - 2 = -3 \implies \sum_{k=1}^\infty \frac{(-3)^k}{k \cdot 3^k} = \sum_{k=1}^\infty \frac{(-1)^k}{k}\) (alterne harmonik seri; \(\frac{1}{k}\) monoton azalan ve sıfıra gittiği için Leibniz kriteriyle <strong>yakınsak</strong>!).</li>
          </ul>
          Böylece tam yakınsaklık aralığı <strong>\([-1,\, 5)\)</strong> olur.
        </li>
        <li><strong>Kapalı Form \(f'(x)\):</strong> Satz 7.10 (kuvvet serisi \(\sum a_k(x-x_0)^k\) her kompakt \(|x-x_0|\le r < R\) alt kümesinde düzgün yakınsar ve \(|x-x_0|<R\)'de \(C^\infty\)'dur) ve kuvvet serisi türev teoremi gereği \(|x-2| < 3\) yani \(x \in (-1, 5)\) içinde terim terim türev alabiliriz:
          \[ f'(x) = \sum_{k=1}^\infty \frac{k (x-2)^{k-1}}{k \cdot 3^k} = \frac{1}{3} \sum_{k=1}^\infty \left(\frac{x-2}{3}\right)^{k-1}. \]
          \(m = k - 1\) indis kaydırmasıyla bu ifade \(q = \frac{x-2}{3}\) (\(|q| < 1\)) oranlı geometrik seridir:
          \[ f'(x) = \frac{1}{3} \cdot \frac{1}{1 - \frac{x-2}{3}} = \frac{1}{3 - (x - 2)} = \frac{1}{5 - x} \qquad (x \in (-1,\, 5)). \]
        </li>
      </ul>

      <p><strong>2. \(h(x) = \sum_{k=1}^\infty \frac{\cos(kx)}{k^3} \in C^1(\mathbb{R})\) İspatı:</strong></p>
      <ul>
        <li><strong>Serinin Yakınsaklığı:</strong> \(g_k(x) = \frac{\cos(kx)}{k^3}\) için her \(x \in \mathbb{R}\)'de \(|g_k(x)| = \frac{|\cos(kx)|}{k^3} \le \frac{1}{k^3} =: M_k\). \(\sum_{k=1}^\infty \frac{1}{k^3} < \infty\) olduğundan Satz 7.9 (M-Testi) ile \(h(x)\) tüm \(\mathbb{R}\)'de düzgün (dolayısıyla noktasal) yakınsar.</li>
        <li><strong>Türev Serisinin Düzgün Yakınsaklığı:</strong> Her \(g_k \in C^1(\mathbb{R})\) ve \(g_k'(x) = \frac{-k\sin(kx)}{k^3} = -\frac{\sin(kx)}{k^2}\). Tüm \(x\in\mathbb{R}\) için:
          \[ |g_k'(x)| = \frac{|\sin(kx)|}{k^2} \le \frac{1}{k^2} =: \tilde{M}_k, \qquad \sum_{k=1}^\infty \frac{1}{k^2} < \infty. \]
          Satz 7.9 (M-Testi) gereği kısmi toplamların türevleri \(h_n'(x) = \sum_{k=1}^n g_k'(x)\) tüm \(\mathbb{R}\) (dolayısıyla her kapalı \([a,b]\)) üzerinde <strong>düzgün</strong> yakınsar.
        </li>
        <li><strong>Sonuç (Satz 7.8 — limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\)):</strong> \(h_n \to h\) noktasal ve \(h_n'\) düzgün yakınsadığından Satz 7.8 gereği \(h \in C^1(\mathbb{R})\) ve \(h'(x) = -\sum_{k=1}^\infty \frac{\sin(kx)}{k^2}\) olur!</li>
      </ul>

      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung (El İle Sağlama)</div>
        <p>1. şıkta \(f'(x) = \frac{1}{5-x}\) ifadesini integre edersek \(f(x) = -\ln(5-x) + C\). \(x=2\)'de serimiz \(f(2)=0\) verdiğinden \(0 = -\ln(3) + C \implies C = \ln 3\), yani \(f(x) = -\ln\!\left(1 - \frac{x-2}{3}\right)\) çıkar! \(x=5\)'te \(\ln(0)\) patladığı için sağ uç ıraksak, \(x=-1\)'de \(-\ln(2)\) sonlu olduğu için sol uç yakınsak — her şey kusursuz örtüşüyor!</p>
      </div>
    </div>
  </details>
</div>

<!-- MINI QUIZ -->
<div class="mini-quiz" data-ans="1">
  <div class="mq-q"><strong>Anlama Kontrolü (Kap. 7.3–7.5):</strong> Aşağıdaki ifadelerden hangisi Skript Kap. 7.3–7.5'e göre <strong>KESİNLİKLE DOĞRUDUR</strong>?</div>
  <button type="button" class="mq-opt" data-idx="0">A) Bir kuvvet serisi yakınsaklık yarıçapı \(R\) için daima \(|x - x_0| \le R\) kapalı bölgesinde düzgün yakınsar.</button>
  <button type="button" class="mq-opt" data-idx="1">B) \(\mathcal{R}([a,b];\mathbb{C})\) üzerinde \(\|f\|_2 = \left(\frac{1}{b-a}\int_a^b |f(x)|^2\,dx\right)^{1/2}\) yalnızca bir yarı normdur (<em>Halbnorm</em>), çünkü \(\|f\|_2 = 0\) olması tüm noktalarda \(f(x)=0\) olmasını gerektirmez.</button>
  <button type="button" class="mq-opt" data-idx="2">C) Bir fonksiyon dizisinin \(L^2\)-yakınsak olması, onun mutlaka düzgün yakınsak olmasını gerektirir.</button>
  <button type="button" class="mq-opt" data-idx="3">D) \(C^0([a,b];\mathbb{C})\) uzayı supremum normu \(\|\cdot\|_{\sup}\) ile tam değildir.</button>
  <div class="mq-fb" data-fb-correct="✓ Doğru! Bemerkung 7.14 (R([a,b]) üzerinde ‖·‖₂ yarı-normdur (sonlu noktada sıfırdan farklı f için ‖f‖₂ = 0 olabilir)) gereği sonlu sayıda noktada sıfırdan farklı bir fonksiyonun L² integrali sıfır çıktığı için ‖·‖₂ Riemann-integre edilebilir fonksiyonlar üzerinde tam norm değil, yarı normdur (Halbnorm)." data-fb-wrong="✗ Yanlış! A yanlıştır çünkü düzgün yakınsaklık r < R için |x−x₀| ≤ r üzerinde garantidir (sınırda patlayabilir). C tersidir (düzgün ⇒ L²). D yanlıştır çünkü Satz 7.11 gereği C⁰([a,b];ℂ) supremum normuyla tamdır (Banach uzayı). Doğru cevap B'dir."></div>
</div>

<div style="text-align:right;margin-top:16px"><button class="done-toggle" data-done="sec-hm3-k7-reihen" type="button">☐ Tamamlandı İşaretle</button></div>
`;
