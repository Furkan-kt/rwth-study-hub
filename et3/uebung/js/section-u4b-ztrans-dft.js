window.UEBUNG_SECTIONS = window.UEBUNG_SECTIONS || {};

window.UEBUNG_SECTIONS['sec-u-kap4b'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🚀 Sıfırdan z-Transformation Köprüsü</span>
    <span class="hero-tag">📘 Kapitel 4B • Aufgabe 4.14 – 4.27 (14 Tam Çözüm)</span>
    <span class="hero-tag">🎯 5 Soru Tipi (ST 21–25) • 5 Özgün Pratik</span>
    <span class="hero-tag">📄 Kitap S. 17–21 &amp; S. 60–66 (PDF s. 23–27 &amp; 66–72)</span>
  </div>
  <h1>Kapitel 4B — Sıfırdan z-Transformation, Ayrık Türevleyici, Bandpass Örnekleme &amp; DFT</h1>
  <p><strong>ET3</strong> (<em>Grundgebiete der Elektrotechnik 3 — Elektrik Mühendisliğinin Temelleri 3</em>) alıştırma kitabının (<strong>IENT</strong> — <em>Institut für Nachrichtentechnik / İletişim Tekniği Enstitüsü</em>, Ausgabe 2025) son 14 sorusunu (<strong>Aufgabe 4.14 – 4.27</strong>) sıfır ön bilgiyle, hiçbir cebirsel adımı atlamadan çözüyoruz. <strong>Vorlesung</strong> (ders anlatımı) V01–V12’de henüz <strong>z-Transformation</strong> görmemiş olsan bile, hemen aşağıdaki <em>Hızlı Başlangıç Rehberi</em> sayesinde <strong>DTFT</strong> (<em>Discrete-Time Fourier Transform / Zeitdiskrete Fourier-Transformation</em> — Ayrık Zamanlı Fourier Dönüşümü), <strong>KB / ROC</strong> (<em>Konvergenzbereich / Region of Convergence</em> — Yakınsama Bölgesi), <strong>PBZ</strong> (<em>Partialbruchzerlegung</em> — Basit Kesirlere Ayırma), <strong>IIR</strong> (<em>Infinite Impulse Response</em> — Sonsuz Dürtü Yanıtlı Filtre), <strong>FIR</strong> (<em>Finite Impulse Response</em> — Sonlu Dürtü Yanıtlı Filtre), <strong>LSI</strong> (<em>Linear Shift-Invariant / Linear Verschiebungsinvariant</em> — Doğrusal ve Kaydırmayla Değişmeyen Sistem), <strong>BP</strong> (<em>Bandpass</em> — Bant Geçiren Filtre) ve <strong>DFT</strong> (<em>Diskrete Fourier-Transformation</em> — Ayrık Fourier Dönüşümü) kavramlarını en baştan inşa ederek <strong>LSK</strong> (<em>Lernstandskontrolle</em> — Ara Öğrenme Düzeyi Kontrolü) ve <strong>Klausur</strong> (dönem sonu sınavı) için tam hâkimiyet kazanacaksın.</p>
</div>

<!-- QUICK SUB-JUMP BAR -->
<nav class="sub-jump" aria-label="Kapitel 4B Hızlı Atlama">
  <a href="#z-bridge">🚀 z-Transf. Başlangıç</a>
  <a href="#st-21">ST 21</a>
  <a href="#a4-14">4.14</a>
  <a href="#a4-15">4.15</a>
  <a href="#a4-16">4.16</a>
  <a href="#a4-18">4.18</a>
  <a href="#st-22">ST 22</a>
  <a href="#a4-17">4.17</a>
  <a href="#a4-19">4.19</a>
  <a href="#a4-20">4.20</a>
  <a href="#a4-21">4.21</a>
  <a href="#st-23">ST 23</a>
  <a href="#a4-22">4.22</a>
  <a href="#a4-23">4.23</a>
  <a href="#a4-24">4.24</a>
  <a href="#st-24">ST 24</a>
  <a href="#a4-25">4.25</a>
  <a href="#a4-26">4.26</a>
  <a href="#st-25">ST 25</a>
  <a href="#a4-27">4.27 (a–d)</a>
</nav>

<!-- ======================================================================
     BÖLÜM 0: SIFIRDAN z-TRANSFORMATION HIZLI BAŞLANGIÇ REHBERİ
     ====================================================================== -->
<div id="z-bridge" class="zbridge-hero">
  <div class="tag-row">
    <span class="hero-tag">🧩 Vorlesung V01–V12 → Übung 4.14–4.24 Köprüsü</span>
    <span class="hero-tag">📚 RWTH IENT Tabelle 4.3 Referansı</span>
    <span class="hero-tag">⭕ Birim Çember |z| = 1 = DTFT!</span>
  </div>
  <h2>🚀 Sıfırdan z-Transformation Hızlı Başlangıç Rehberi</h2>
  <p>Ders videolarında V01–V12 boyunca sürekli zamanda <strong>Laplace-Transformation</strong>’ı (\(p = \sigma + j2\pi f\)) ve ayrık zamanda <strong>DTFT</strong>’yi (\(S_a(f) = \sum s(n)e^{-j2\pi f n}\)) gördün; ancak <strong>Aufgabe 4.14–4.24</strong> doğrudan <strong>z-Transformation</strong> kullanıyor. Hiç endişelenme: <em>z-Transformation</em>, sürekli zamandaki Laplace dönüşümünün ayrık zamandaki birebir ikizidir! Şimdi tüm yapıyı sıfırdan, en küçük tuğlasına kadar kuruyoruz.</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">0.1 Neden z-Transformation’a İhtiyacımız Var? (Sezgi + Tanım)</div>
      <div style="font-size:13px;color:var(--text-muted)">DTFT’nin yakınsamadığı büyüyen dizileri kurtarmak: r çarpanı ekleme fikri</div>
    </div>
    <span class="slide-badge">Sıfırdan Kurulum</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Günlük Hayattan Sezgi: Büyüyen Bir Diziyi Frenlemek!</div>
    <p>Elinde her adımda ikiye katlanan bir dizi olsun: \(s(n) = 2^n\varepsilon(n) = \{1, 2, 4, 8, 16, \dots\}\). Bu dizinin <strong>DTFT</strong> (<em>Zeitdiskrete Fourier-Transformation</em> — Ayrık Zamanlı Fourier Dönüşümü) toplamını yazmaya kalkarsan \(\sum_{n=0}^{\infty} 2^n e^{-j2\pi f n}\) elde edersin. Burada \(|e^{-j2\pi f n}| = 1\) olduğundan terimler küçülmez, aksine \(2^n \to \infty\) şeklinde patlar ve toplam sonsuza gider!</p>
    <p>Peki ne yapabiliriz? Tıpkı sürekli zamanda <strong>Fourier</strong>’den <strong>Laplace</strong>’a geçerken sinyali sönümlemek için \(e^{-\sigma t}\) ile çarptığımız gibi, burada da diziyi pozitif bir reel sayının kuvvetiyle, yani <strong>\(r^{-n}\)</strong> (\(r > 0\)) ile çarpıp frenleyelim! Örneğin \(r = 3\) seçersek \((2/3)^n\) hızla sıfıra iner ve toplam sonlu bir sayıya yakınsar! İşte \(r^{-n}\) ile \(e^{-j2\pi f n}\) çarpanlarını tek bir kompleks sayıda birleştirdiğimizde karşımıza <strong>\(z\)</strong> değişkeni çıkar:</p>
  </div>

  <div class="formula-box">
    \[ z := r \cdot e^{j2\pi f} = r\left[\cos(2\pi f) + j\sin(2\pi f)\right], \qquad |z| = r > 0, \qquad \arg(z) = 2\pi f \]
    \[ \text{İki Yanlı } \text{z-Transformation (Zweiseitige z-Transformation):} \qquad S(z) = \mathcal{Z}\{s(n)\} := \sum_{n=-\infty}^{\infty} s(n)\,z^{-n} \]
  </div>

  <div class="callout success">
    <div class="callout-title">💎 Altın Bağlantı: Birim Çember (\(|z| = 1\)) Üzerinde z-Transformation = DTFT!</div>
    <p>Yukarıdaki tanımda \(r = 1\) seçersek, yani kompleks \(z\)-düzleminde yarıçapı \(1\) olan <span class="de-term" data-tr="Birim çember: Kompleks z-düzleminde orijine uzaklığı tam 1 olan çember (|z| = 1)">Einheitskreis</span> (birim çember) üzerinde gezersek \(z = 1 \cdot e^{j2\pi f} = e^{j2\pi f}\) olur. Bunu \(S(z)\) formülüne yerleştirdiğimizde:</p>
    \[ \left.S(z)\right|_{z = e^{j2\pi f}} = \sum_{n=-\infty}^{\infty} s(n)\,\left(e^{j2\pi f}\right)^{-n} = \sum_{n=-\infty}^{\infty} s(n)\,e^{-j2\pi f n} = S_a(f) \quad (\text{DTFT!}) \]
    <p>Aynı ilişki sürekli Laplace değişkeni \(p = \sigma + j2\pi f\) ile de kurulur: \(T = 1\) normalize örnekleme aralığında \(z = e^{p} = e^{\sigma}\cdot e^{j2\pi f}\), yani <strong>\(r = e^{\sigma}\)</strong>! Dolayısıyla:</p>
    <ul>
      <li><strong>\(\sigma < 0\) (Sol Yarı p-Düzlemi)</strong> \(\;\Longleftrightarrow\;\) \(r = e^{\sigma} < 1\) (<strong>Birim Çemberin İçi: \(|z| < 1\)</strong>)</li>
      <li><strong>\(\sigma = 0\) (İmajiner \(j2\pi f\) Ekseni = FT)</strong> \(\;\Longleftrightarrow\;\) \(r = e^{0} = 1\) (<strong>Birim Çemberin Kendisi: \(|z| = 1\) = DTFT</strong>)</li>
      <li><strong>\(\sigma > 0\) (Sağ Yarı p-Düzlemi)</strong> \(\;\Longleftrightarrow\;\) \(r = e^{\sigma} > 1\) (<strong>Birim Çemberin Dışı: \(|z| > 1\)</strong>)</li>
    </ul>
  </div>

  <!-- SVG: Laplace p-plane -> z-plane mapping -->
  <div class="diagram-box">
    <svg viewBox="0 0 820 275" width="820" height="275" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Laplace p-düzleminden z-düzlemine eşleme">
      <defs>
        <marker id="u4b-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="u4b-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <marker id="u4b-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cyan)"/>
        </marker>
      </defs>

      <!-- Left Panel: p-plane -->
      <rect x="12" y="12" width="320" height="250" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="172" y="34" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--rwth-blue)">Sürekli Alan: Laplace p-Düzlemi</text>
      <!-- Stable LHP shading -->
      <rect x="28" y="48" width="144" height="184" fill="var(--accent-green)" opacity="0.14"/>
      <text x="98" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-green)">Re{p} = σ &lt; 0</text>
      <text x="98" y="106" text-anchor="middle" font-size="10.5" fill="var(--accent-green)">Kausal &amp; Stabil Kutuplar</text>
      <!-- Unstable RHP shading -->
      <rect x="172" y="48" width="142" height="184" fill="var(--accent-red)" opacity="0.08"/>
      <text x="244" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-red)">Re{p} = σ &gt; 0</text>
      <text x="244" y="106" text-anchor="middle" font-size="10.5" fill="var(--accent-red)">Büyüyen / Kararsız</text>
      <!-- Axes -->
      <line x1="28" y1="145" x2="316" y2="145" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#u4b-arr-muted)"/>
      <line x1="172" y1="234" x2="172" y2="46" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#u4b-arr-blue)"/>
      <text x="308" y="162" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">σ = Re{p}</text>
      <text x="180" y="58" font-size="11" font-weight="800" fill="var(--rwth-blue)">j2πf (σ=0: FT)</text>
      <text x="172" y="250" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">KB’ler dikey şeritlerdir: σ₁ &lt; Re{p} &lt; σ₂</text>

      <!-- Middle Mapping Arrow -->
      <path d="M 342 135 Q 406 96 470 135" fill="none" stroke="var(--accent-cyan)" stroke-width="3" marker-end="url(#u4b-arr-cyan)"/>
      <rect x="352" y="72" width="112" height="44" rx="8" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
      <text x="408" y="91" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">z = e^(pT)</text>
      <text x="408" y="107" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">= r · e^(j2πf)</text>
      <text x="408" y="158" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Dikey doğru → Çember</text>
      <text x="408" y="173" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Dikey şerit → Halka</text>

      <!-- Right Panel: z-plane -->
      <rect x="480" y="12" width="328" height="250" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="644" y="34" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--accent-purple)">Ayrık Alan: Kompleks z-Düzlemi</text>
      <!-- Outside unit circle shading -->
      <rect x="498" y="48" width="292" height="184" fill="var(--accent-red)" opacity="0.07"/>
      <!-- Inside unit circle (stable causal poles) -->
      <circle cx="644" cy="144" r="68" fill="var(--accent-green)" opacity="0.18"/>
      <!-- Unit circle |z| = 1 -->
      <circle cx="644" cy="144" r="68" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8"/>
      <!-- Axes -->
      <line x1="504" y1="144" x2="784" y2="144" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b-arr-muted)"/>
      <line x1="644" y1="234" x2="644" y2="48" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b-arr-muted)"/>
      <text x="782" y="160" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">Re{z}</text>
      <text x="652" y="58" font-size="11" font-weight="700" fill="var(--text-muted)">Im{z}</text>
      <!-- Vector z = r e^{j2pi f} -->
      <line x1="644" y1="144" x2="704" y2="96" stroke="var(--accent-purple)" stroke-width="2.2" marker-end="url(#u4b-arr-blue)"/>
      <circle cx="704" cy="96" r="4" fill="var(--accent-purple)"/>
      <path d="M 672 144 A 28 28 0 0 0 666 126" fill="none" stroke="var(--accent-purple)" stroke-width="1.8"/>
      <text x="678" y="135" font-size="10.5" font-weight="800" fill="var(--accent-purple)">2πf</text>
      <text x="712" y="92" font-size="11" font-weight="800" fill="var(--accent-purple)">z = r·e^(j2πf)</text>
      <!-- Labels -->
      <text x="644" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">|z| &lt; 1 (Kausal Stabil)</text>
      <text x="720" y="158" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="564" y="158" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−1</text>
      <text x="536" y="70" font-size="10.5" font-weight="700" fill="var(--accent-red)">|z| &gt; 1 (Kararsız)</text>
      <text x="644" y="250" text-anchor="middle" font-size="10.5" fill="var(--rwth-blue)">Mavi çember |z| = 1 → DTFT (f = 0 → +1, f = ½ → −1)</text>
    </svg>
    <div class="diagram-caption">Şekil 0.1: Laplace p-düzlemindeki sol yarı düzlem (Re{p}&lt;0), z = e^(pT) dönüşümüyle z-düzlemindeki birim çemberin içine (|z|&lt;1) katlanır; imajiner eksen (FT) ise tam birim çember (|z|=1, DTFT) olur.</div>
  </div>

  <h3>0.2 Kapitel 4B Sembol ve Kısaltma Tablosu (Sıfırdan Tanımlar)</h3>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td>\(n \in \mathbb{Z}\)</td><td><em>Diskreter Zeitindex</em></td><td>Ayrık zaman adımı (tam sayı örnek numarası)</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(s(n),\, g(n)\)</td><td><em>Eingangs- / Ausgangsfolge</em></td><td>Ayrık giriş dizisi / Ayrık çıkış dizisi (RWTH IENT standardı)</td><td>sinyal birimi</td></tr>
        <tr><td>\(\delta(n)\)</td><td><em>Zeitdiskreter Einheitsimpuls</em></td><td>Ayrık birim darbe: \(n=0\)’da \(1\), diğer her yerde \(0\)</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(\varepsilon(n)\)</td><td><em>Zeitdiskreter Einheitssprung</em></td><td>Ayrık birim basamak: \(n \ge 0\) için \(1\), \(n < 0\) için \(0\)</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(z = r e^{j2\pi f}\)</td><td><em>Komplexe z-Variable</em></td><td>Kompleks \(z\)-düzlemi değişkeni (yarıçap \(r = |z|\), açı \(2\pi f\))</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(S(z),\, H(z)\)</td><td><em>z-Transformierte / Übertragungsfunktion</em></td><td>Dizinin \(z\)-dönüşümü / LSI sisteminin \(z\)-transfer fonksiyonu</td><td>sinyal / boyutsuz</td></tr>
        <tr><td>\(z_{\text{P}},\, z_{\text{N}}\)</td><td><em>Polstelle / Nullstelle</em></td><td>Paydayı sıfırlayan kutup (\(\times\)) / Payı sıfırlayan sıfır (\(\circ\))</td><td>boyutsuz (1)</td></tr>
        <tr><td><strong>KB / ROC</strong></td><td><em>Konvergenzbereich / Region of Convergence</em></td><td>\(\sum s(n)z^{-n}\) serisinin sonlu toplama yakınsadığı \(|z|\) bölgesi</td><td>bölge (\(\subset \mathbb{C}\))</td></tr>
        <tr><td>\(S_a(f),\, H_a(f)\)</td><td><em>DTFT (Zeitdiskrete Fourier-Transformierte)</em></td><td>Normalize frekansta (\(T=1\), periyot \(1\)) ayrık zamanlı spektrum</td><td>sinyal / boyutsuz</td></tr>
        <tr><td>\(M,\, S_d(k)\)</td><td><em>DFT-Länge / DFT-Koeffizienten</em></td><td>Periyot uzunluğu (\(M\) örnek) / \(k=0,\dots,M-1\) ayrık spektrum katsayıları</td><td>boyutsuz / sinyal</td></tr>
        <tr><td>\(r = f_a = \frac{1}{T}\)</td><td><em>Abtastrate (Sampling Rate)</em></td><td>Örnekleme hızı (saniyedeki örnek sayısı)</td><td>\(\text{Hz} = 1/\text{s}\)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>0.3 İki Temel Çiftin Sıfırdan İspatı (Geometrik Seri!) &amp; RWTH Tabelle 4.3</h3>
  <p>Tüm <em>z-Transformation</em> soruları tek bir lise matematik formülüne dayanır: <strong>sonsuz geometrik seri</strong>! Herhangi bir kompleks sayı \(q \in \mathbb{C}\) için:</p>
  <div class="formula-box">
    \[ \sum_{m=0}^{\infty} q^m = 1 + q + q^2 + q^3 + \dots = \frac{1}{1 - q} \qquad \Longleftrightarrow \qquad |q| < 1 \]
  </div>
  <p>Şimdi bu tek formülden hem <strong>sağ yanlı</strong> hem <strong>sol yanlı</strong> üstel dizinin aynı cebirsel ifadeyi nasıl verdiğini, aradaki tek farkın <strong>KB (Konvergenzbereich)</strong> olduğunu satır satır görelim:</p>

  <div class="grid-2">
    <div class="formula-card">
      <h4>1) Sağ Yanlı (Kausal) Dizi: \(s_R(n) = a^n\varepsilon(n)\)</h4>
      <p>Tanımı uygula (\(\varepsilon(n)=0\) için \(n<0\) terimleri düşer):</p>
      \[ S_R(z) = \sum_{n=0}^{\infty} a^n z^{-n} = \sum_{n=0}^{\infty} \left(a z^{-1}\right)^n \]
      <p>Burada oran \(q = a z^{-1} = \frac{a}{z}\). Geometrik serinin yakınsama şartı:</p>
      \[ |q| = \left|\frac{a}{z}\right| < 1 \iff |a| < |z| \iff \boxed{|z| > |a|} \]
      <p>Bu şart altında toplam:</p>
      \[ S_R(z) = \frac{1}{1 - a z^{-1}} = \frac{z}{z - a}, \qquad |z| > |a| \]
    </div>
    <div class="formula-card">
      <h4>2) Sol Yanlı (Antikausal) Dizi: \(s_L(n) = -a^n\varepsilon(-n-1)\)</h4>
      <p>\(\varepsilon(-n-1)=1 \iff -n-1 \ge 0 \iff n \le -1\). İndeksi \(m = -n\) (\(m = 1, 2, 3, \dots\)) seçelim:</p>
      \[ S_L(z) = -\sum_{n=-\infty}^{-1} a^n z^{-n} = -\sum_{m=1}^{\infty} a^{-m} z^{m} = -\sum_{m=1}^{\infty} \left(\frac{z}{a}\right)^m \]
      <p>Oran \(q = \frac{z}{a}\). Yakınsama şartı \(|q| < 1 \iff \boxed{|z| < |a|}\). Toplam \(m=1\)’den başladığı için \(\sum_{m=1}^\infty q^m = \frac{q}{1-q}\):</p>
      \[ S_L(z) = -\frac{\frac{z}{a}}{1 - \frac{z}{a}} = -\frac{z}{a - z} = \frac{z}{z - a} = \frac{1}{1 - a z^{-1}}, \qquad |z| < |a| \]
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">🚨 KRİTİK KLAUSUR-TİPP: Aynı \(S(z)\), Farklı KB → Tamamen Farklı Zaman Dizisi!</div>
    <p>Yukarıdaki iki kutuya dikkatle bak: <strong>\(\frac{1}{1 - a z^{-1}}\)</strong> ifadesi tek başına belirsizdir! Eğer yanında <strong>\(|z| > |a|\)</strong> yazıyorsa zaman dizisi sağ yanlı <strong>\(+a^n\varepsilon(n)\)</strong>; eğer yanında <strong>\(|z| < |a|\)</strong> yazıyorsa zaman dizisi sol yanlı <strong>\(-a^n\varepsilon(-n-1)\)</strong> olur (başındaki <strong>eksi işaretini</strong> ve <strong>\(\varepsilon(-n-1)\)</strong> kaymasını asla unutma!). İşte <em>Aufgabe 4.16</em> ve <em>Aufgabe 4.17</em> tamamen bu ilke üzerine kuruludur.</p>
  </div>

  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr><th>Zaman Dizisi \(s(n)\)</th><th>z-Dönüşümü \(S(z)\) (\(z^{-1}\) ve \(z\) formu)</th><th>Yakınsama Bölgesi (KB / ROC)</th><th>Not / Türetme</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\delta(n)\)</td><td>\(1\)</td><td>Tüm \(\mathbb{C}\)</td><td>Tek terim: \(z^0 = 1\)</td></tr>
        <tr><td>\(\delta(n - k)\)</td><td>\(z^{-k}\)</td><td>\(k>0: |z|>0\); \(\;k<0: |z|<\infty\)</td><td>\(z^{-1}\) = 1 adım gecikme bloğu</td></tr>
        <tr><td>\(\varepsilon(n)\)</td><td>\(\dfrac{1}{1 - z^{-1}} = \dfrac{z}{z - 1}\)</td><td>\(|z| > 1\)</td><td>\(a = 1\) özel hâli</td></tr>
        <tr><td>\(a^n\,\varepsilon(n)\)</td><td>\(\dfrac{1}{1 - a z^{-1}} = \dfrac{z}{z - a}\)</td><td>\(|z| > |a|\)</td><td>Sağ yanlı (kausal) üstel</td></tr>
        <tr><td>\(-a^n\,\varepsilon(-n - 1)\)</td><td>\(\dfrac{1}{1 - a z^{-1}} = \dfrac{z}{z - a}\)</td><td>\(|z| < |a|\)</td><td>Sol yanlı (antikausal) üstel</td></tr>
        <tr><td>\(n\,a^n\,\varepsilon(n)\)</td><td>\(\dfrac{a z^{-1}}{(1 - a z^{-1})^2} = \dfrac{a z}{(z - a)^2}\)</td><td>\(|z| > |a|\)</td><td>\(-z\,\dfrac{\mathrm{d}}{\mathrm{d}z}\!\left[\dfrac{z}{z-a}\right]\)</td></tr>
        <tr><td>\(c_1 s_1(n) + c_2 s_2(n)\)</td><td>\(c_1 S_1(z) + c_2 S_2(z)\)</td><td>\(\text{KB} \supseteq \text{KB}_1 \cap \text{KB}_2\)</td><td>Doğrusallık (<em>Linearität</em>)</td></tr>
        <tr><td>\(s(n - n_0)\)</td><td>\(z^{-n_0}\,S(z)\)</td><td>\(\text{KB}_s\) (hariç \(0/\infty\))</td><td>Kaydırma (<em>Verschiebungssatz</em>)</td></tr>
        <tr><td>\(h_1(n) * h_2(n)\)</td><td>\(H_1(z) \cdot H_2(z)\)</td><td>\(\text{KB} \supseteq \text{KB}_1 \cap \text{KB}_2\)</td><td>Konvolüsyon (<em>Faltungssatz</em>)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>0.4 Dairesel KB (Konvergenzbereich) İçin 5 Altın Kural + Kausalite &amp; Kararlılık</h3>
  <div class="rezept-box">
    <div class="rezept-title">📌 RWTH IENT 5 Dairesel KB Kuralı (Aufgabe 4.16b’de Birebir Sorulur!)</div>
    <ol>
      <li><strong>KB asla kutup içermez:</strong> Yakınsama bölgesi daima orijin (\(z = 0\)) merkezli daire, halka veya dış çember bölgesidir ve sınırları yalnızca kutup çemberleri (veya \(0, \infty\)) olabilir; sıfırlar KB’yi sınırlamaz.</li>
      <li><strong>Sonlu süreli (<em>zeitbegrenzt</em>) dizi:</strong> \(s(n)\) yalnızca sonlu sayıda \(n\)’de sıfırdan farklıysa, KB tüm \(z\)-düzlemidir — en fazla \(z = 0\) (negatif \(z\) üsleri varsa) ve/veya \(z = \infty\) (pozitif \(z\) üsleri varsa) hariç tutulur.</li>
      <li><strong>Sağ yanlı (<em>rechtsseitig</em>) dizi:</strong> KB en dıştaki kutbun dışındadır: \(|z| > |z_{\text{P,max}}|\). (Eğer dizi <em>kausal</em> ise yani \(n < 0\) için \(0\) ise, \(z = \infty\) noktası da KB’ye dâhildir!)</li>
      <li><strong>Sol yanlı (<em>linksseitig</em>) dizi:</strong> KB en içteki kutbun içindedir: \(|z| < |z_{\text{P,min}}|\).</li>
      <li><strong>Çift yanlı (<em>zweiseitig</em>) dizi:</strong> KB komşu iki kutup çemberi arasındaki halkadır: \(|z_{\text{P1}}| < |z| < |z_{\text{P2}}|\).</li>
    </ol>
    <p><strong>Kararlılık (BIBO — <em>Bounded-Input Bounded-Output</em>) &amp; DTFT Varlığı Testi:</strong></p>
    <ul>
      <li>Bir sinyalin <strong>DTFT</strong>’si (ve bir LSI sistemin <strong>BIBO kararlılığı</strong>) ancak ve ancak <strong>birim çember \(|z| = 1\) KB’nin kesin içindeyse</strong> (\( |z| = 1 \in \text{KB}\)) vardır!</li>
      <li>Özel durum — <strong>Kausal LSI sistem:</strong> KB her zaman \(|z| > |z_{\text{P,max}}|\) şeklindedir. Bunun \(|z| = 1\) çemberini kapsayabilmesi için <strong>TÜM kutupların birim çemberin içinde kalması</strong> gerekir: \(\max_i |z_{\text{P},i}| < 1\)!</li>
    </ul>
  </div>
</div>

<!-- ======================================================================
     SORU TİPİ 21: z-TRANSFORMATION, KUTUP-SIFIR DİYAGRAMI, DAİRESEL KB & DTFT VARLIĞI
     Aufgabe 4.14, 4.15, 4.16, 4.18 + Özgün Pratik Kartı 21
     ====================================================================== -->
<div class="rezept-box" id="st-21">
  <div class="rezept-title">🧪 SORU TİPİ 21 (Aufgabe 4.14, 4.15, 4.16, 4.18) — Çözüm Tarifi (Rezept): z-Dönüşümü, Kutup-Sıfır Diyagramı (PN), Dairesel KB/ROC &amp; DTFT Varlığı</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda bir zaman-ayrık dizinin (<span class="de-term" data-tr="Zaman-ayrık sinyal: Yalnızca tam sayı n adımlarında tanımlı değerler dizisi">zeitdiskretes Signal</span>) \(S(z)\) <strong>z-Dönüşümü</strong> (<span class="de-term" data-tr="z-Dönüşümü: Ayrık zaman dizisini kompleks z-düzlemine taşıyan güç serisi dönüşümü">z-Transformation</span>), kompleks \(z\)-düzleminde <strong>PN</strong> (<em>Pol-Nullstellen-Diagramm</em> — Kutup-Sıfır Diyagramı) çizimi, dairesel <strong>KB</strong> (<em>Konvergenzbereich</em> — Yakınsama Bölgesi) / <strong>ROC</strong> (<em>Region of Convergence</em> — Yakınsama Bölgesi) tespiti veya <strong>DTFT</strong> (<em>Discrete-Time Fourier Transform / Zeitdiskrete Fourier-Transformation</em> — Ayrık Zamanlı Fourier Dönüşümü) varlığı soruluyorsa şu 5 adımlı şablonu uygula:</p>
  <ol>
    <li><strong>Tanımı veya Tablo 4.3 Çiftlerini Uygula:</strong> Sonlu sayıda \(\delta(n - k)\) darbesi varsa doğrudan \(S(z) = \sum_{n=-\infty}^{\infty} s(n)\,z^{-n}\) tanımını aç (her \(\delta(n - k)\) terimi doğrudan \(z^{-k}\) olur!). Üstel terimler \(a^n \varepsilon(n)\) varsa doğrusallıkla her terimi \(\frac{1}{1 - a z^{-1}}\) (\(|z| > |a|\)) biçiminde yaz ve ayrı KB’lerin <strong>kesişimini</strong> (\(\cap\)) al.</li>
    <li><strong>Kutup ve Sıfır Okumadan Önce Pozitif \(z\) Kuvvetlerine Çevir!</strong> Pay ve paydayı en büyük negatif \(z\)-kuvveti kadar \(z^m\) ile genişlet! (Örneğin \(z^{-2}\) varsa payı ve paydayı \(z^2\) ile çarp!) Aksi hâlde \(z = 0\) noktasındaki gizli kutup veya sıfırları gözden kaçırırsın.</li>
    <li><strong>Kutupları (\(\times\)) ve Sıfırları (\(\circ\)) Çarpanlara Ayırarak Bul:</strong> Payı sıfırlayan kökler <span class="de-term" data-tr="Sıfır noktası: S(z) payını sıfırlayan ve z-düzleminde çember (○) ile gösterilen kök">Nullstelle</span> (\(z_{\text{N}}\)), paydayı sıfırlayan kökler <span class="de-term" data-tr="Kutup noktası: S(z) paydasını sıfırlayan, fonksiyonu sonsuza götüren ve çarpı (×) ile gösterilen kök">Polstelle</span> (\(z_{\text{P}}\)) olur. Çift katlı köklerin yanına mutlaka <code>(2)</code> katlılık işareti koy.</li>
    <li><strong>Dairesel KB (Konvergenzbereich) Sınırlarını Belirle:</strong> KB asla kutup içermez ve orijin merkezli daireseldir: sağ yanlı dizi için en dış kutbun dışı (\(|z| > |z_{\text{P,max}}|\)), sol yanlı için en iç kutbun içi (\(|z| < |z_{\text{P,min}}|\)), çift yanlı için komşu iki kutup arasındaki halka (\(|z_{\text{P1}}| < |z| < |z_{\text{P2}}|\)), sonlu süreli dizi için \(z = 0\) ve/veya \(z = \infty\) hariç tüm düzlem.</li>
    <li><strong>DTFT Varlığı Testi (Altın Çember Kuralı):</strong> <span class="de-term" data-tr="Birim çember: Kompleks z-düzleminde |z| = 1 yarıçaplı çember">Einheitskreis</span> (\(|z| = 1\)) KB’nin kesin içinde yer alıyorsa DTFT vardır ve \(S_{\text{a}}(f) = \left.S(z)\right|_{z = e^{j2\pi f}}\) eşitliği birebir geçerlidir!</li>
  </ol>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📋 Soru Tipi 21 Sembol ve Terim Tablosu (Aufgabe 4.14, 4.15, 4.16, 4.18)</div>
      <div style="font-size:13px;color:var(--text-muted)">Bu gruptaki her formülde geçen sembollerin orijinal Almanca/İngilizce adları, Türkçe anlamları ve SI (Système International d’Unités — Uluslararası Birim Sistemi) birimleri</div>
    </div>
    <span class="page-ref">Sıfır Ön Bilgi • Semboller</span>
  </div>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td>\(s(n)\)</td><td><em>Zeitdiskretes Signal / Folge</em></td><td>Tam sayı \(n \in \mathbb{Z}\) adımlarında tanımlı ayrık zaman dizisi</td><td>sinyal birimi (veya 1)</td></tr>
        <tr><td>\(\delta(n - k)\)</td><td><em>Verschobener Einheitsimpuls</em></td><td>Yalnızca \(n = k\) anında \(1\), diğer her tam sayıda \(0\) olan birim darbe</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(\varepsilon(n)\)</td><td><em>Zeitdiskreter Einheitssprung</em></td><td>\(n \ge 0\) için \(1\), \(n < 0\) için \(0\) değerini alan ayrık birim basamak</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(S_{\text{a}}(f)\)</td><td><em>Zeitdiskrete Fourier-Transformierte (DTFT)</em></td><td>Normalize frekansta (\(T = 1\), periyot \(1\)) ayrık dizinin spektrumu</td><td>sinyal birimi</td></tr>
        <tr><td>\(f_{\text{N1}}, f_{\text{N2}}\)</td><td><em>Spektrale Nullstellen</em></td><td>DTFT spektrumu \(S_{\text{a}}(f)\)’nin sıfır olduğu normalize frekans noktaları</td><td>boyutsuz (\(f \cdot T\))</td></tr>
        <tr><td>\(S(z)\)</td><td><em>z-Transformierte</em></td><td>\(\sum_{n=-\infty}^{\infty} s(n)\,z^{-n}\) şeklinde tanımlı kompleks \(z\)-dönüşümü</td><td>sinyal birimi</td></tr>
        <tr><td>\(z_{\text{P}}, z_{\text{N}}\)</td><td><em>Polstelle (\(\times\)) / Nullstelle (\(\circ\))</em></td><td>\(S(z)\) paydasını sıfırlayan kutup / payını sıfırlayan sıfır noktası</td><td>boyutsuz (1)</td></tr>
        <tr><td><strong>KB / ROC</strong></td><td><em>Konvergenzbereich / Region of Convergence</em></td><td>\(S(z)\) serisinin sonlu bir değere yakınsadığı dairesel \(|z|\) bölgesi</td><td>bölge (\(\subset \mathbb{C}\))</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.14 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-14">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.14 — 3 Noktalı Ayrık Dikdörtgen Darbe: DTFT, z-Dönüşümü ve Birim Çember Üzerindeki Sıfırların Eşleşmesi</div>
    <span class="page-ref">PDF S. 23 (Kitap S. 17) • Çözüm PDF S. 66 (Kitap S. 60)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Bir zaman-ayrık dikdörtgen darbe (<span class="de-term" data-tr="Zaman-ayrık dikdörtgen darbe: Ardışık sonlu sayıda örnekte sabit 1 değerini alan dizi">zeitdiskreter Rechteckimpuls</span>) aşağıdaki gibi verilmektedir:</p>
    \[ s(n) = \delta(n + 1) + \delta(n) + \delta(n - 1) \]
    <p><strong>a)</strong> Bu dizinin <strong>DTFT</strong>’sini (<em>Zeitdiskrete Fourier-Transformation</em> — Ayrık Zamanlı Fourier Dönüşümü) \(S_{\text{a}}(f)\) hesaplayınız. \(S_{\text{a}}(f)\) grafiğini çiziniz ve ilk periyot içindeki sıfır noktalarının (<span class="de-term" data-tr="Sıfır noktaları: Fonksiyonun değerinin tam 0 olduğu noktalar">Nullstellen</span>) konumlarını belirtiniz.<br />
    <strong>b)</strong> <strong>z-Dönüşümü</strong> (<span class="de-term" data-tr="z-Dönüşümü">z-Transformation</span>) \(S(z)\)’yi hesaplayınız; kutup (<span class="de-term" data-tr="Kutup: Paydayı sıfırlayan değer">Pole</span>) ve sıfırları kompleks \(z\)-düzleminde çiziniz (yakınsama bölgesini de belirtiniz).<br />
    <strong>c)</strong> \(S(z = e^{j2\pi f})\) ifadesini oluşturarak \(S_{\text{a}}(f)\) sonucunu doğrulayınız. \(S(z)\)’nin sıfır konumlarını \(S_{\text{a}}(f)\)’nin sıfır konumlarıyla karşılaştırınız.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: 3 Eşit Adımlı Ortalama Alıcı ve Birim Çemberin "Sıfır" Durakları</div>
    <p>Bu dizi sadece üç noktada \(1\) değerini alır: \(n = -1\), \(n = 0\) ve \(n = +1\) (diğer tüm tam sayılarda \(0\)). Yani \(s(n) = \{\dots, 0, \mathbf{1}, \mathbf{1}, \mathbf{1}, 0, \dots\}\). Bir sinyale \(f = \frac{1}{3}\) frekanslı bir dalga uyguladığında, ardışık üç örnek birim çember etrafında tam \(120^\circ\) (\(2\pi/3\)) arayla dizilmiş üç eşit vektör oluşturur — tıpkı bir Mercedes yıldızının üç kolu gibi! Bu üç vektörü topladığında birbirlerini <strong>tamamen yok edip \(0\)</strong> verirler. İşte \(f_{\text{N1}} = \frac{1}{3}\) ve \(f_{\text{N2}} = \frac{2}{3}\) sıfırlarının fiziksel nedeni budur!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): DTFT tanımını aç ve Euler formülüyle 1 + 2 cos(2πf) bul">
      <p>Önce <strong>DTFT</strong> tanımını sıfırdan yazıyoruz: \(S_{\text{a}}(f) = \sum_{n=-\infty}^{\infty} s(n)\,e^{-j2\pi f n}\). Verilen \(s(n)\) yalnızca \(n = -1\), \(n = 0\) ve \(n = +1\) için \(1\) olduğundan sonsuz toplam sadece 3 terime iner:</p>
      \[
      \begin{aligned}
      S_{\text{a}}(f) &= \sum_{n=-\infty}^{\infty} \big[\delta(n + 1) + \delta(n) + \delta(n - 1)\big]\,e^{-j2\pi f n} \\
      &= 1 \cdot e^{-j2\pi f \cdot (-1)} + 1 \cdot e^{-j2\pi f \cdot 0} + 1 \cdot e^{-j2\pi f \cdot (+1)} \\
      &= e^{+j2\pi f} + 1 + e^{-j2\pi f}
      \end{aligned}
      \]
      <p>Şimdi <strong>Euler özdeşliğini</strong> (\(\cos(\varphi) = \frac{e^{j\varphi} + e^{-j\varphi}}{2} \implies e^{j\varphi} + e^{-j\varphi} = 2\cos(\varphi)\)) burada \(\varphi = 2\pi f\) ile uygulayalım:</p>
      \[ \boxed{S_{\text{a}}(f) = 1 + 2\cos(2\pi f)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\delta(n + 1)\) ifadesinin \(n = -1\)’de, \(\delta(n - 1)\) ifadesinin \(n = +1\)’de sıfırdan farklı olduğunu kullanarak toplamı 3 terime indirdik; simetrik \(e^{+j2\pi f}\) ve \(e^{-j2\pi f}\) çiftini Euler formülüyle reel \(2\cos(2\pi f)\) hâline getirdik çünkü zaman dizisi \(s(-n) = s(n)\) şeklinde çift simetrik olduğu için spektrumu tamamen reel olmalıdır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a devam): İlk periyot [0, 1) içindeki sıfır noktaları f_N1 ve f_N2">
      <p>\(S_{\text{a}}(f)\) fonksiyonu \(1\)-periyodiktir (\(S_{\text{a}}(f + 1) = S_{\text{a}}(f)\)), çünkü \(\cos(2\pi(f + 1)) = \cos(2\pi f + 2\pi) = \cos(2\pi f)\). İlk periyot \(f \in [0, 1)\) içinde \(S_{\text{a}}(f) = 0\) denklemini satır satır çözelim:</p>
      \[
      \begin{aligned}
      1 + 2\cos(2\pi f) &= 0 \\
      2\cos(2\pi f) &= -1 \\
      \cos(2\pi f) &= -\frac{1}{2}
      \end{aligned}
      \]
      <p>Birim çemberde kosinüsü \(-\frac{1}{2}\) olan açılar II. ve III. bölgededir (\(\cos(\frac{\pi}{3}) = +\frac{1}{2}\) olduğundan \(\pi - \frac{\pi}{3} = \frac{2\pi}{3}\) ve \(\pi + \frac{\pi}{3} = \frac{4\pi}{3}\)):</p>
      \[
      \begin{aligned}
      \text{1. Çözüm:} &\quad 2\pi f_{\text{N1}} = \frac{2\pi}{3} \implies \text{iki tarafı } 2\pi \text{ ile böl} \implies \boxed{f_{\text{N1}} = \frac{1}{3}} \\
      \text{2. Çözüm:} &\quad 2\pi f_{\text{N2}} = \frac{4\pi}{3} \implies \text{iki tarafı } 2\pi \text{ ile böl} \implies \boxed{f_{\text{N2}} = \frac{2}{3}}
      \end{aligned}
      \]
      <p>Grafik için anahtar noktalar: \(f = 0 \implies 1 + 2(1) = 3\); \(\;f = \frac{1}{3} \implies 0\); \(\;f = \frac{1}{2} \implies 1 + 2(-1) = -1\); \(\;f = \frac{2}{3} \implies 0\); \(\;f = 1 \implies 3\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\cos(2\pi f) = -1/2\) denkleminin \([0, 2\pi)\) aralığında tam <em>iki</em> kökü bulunduğundan ilk periyot \(f \in [0, 1)\) içinde iki sıfır noktası (\(1/3\) ve \(2/3\)) elde ettik ve grafiği hatasız çizmek için tepe (\(3\)) ile dip (\(-1\)) değerlerini çıkardık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): z-Dönüşümü S(z)’yi hesapla ve tek rasyonel kesir olarak yaz">
      <p>İki yanlı <strong>z-Dönüşümü</strong> tanımını (\(S(z) = \sum_{n=-\infty}^{\infty} s(n)\,z^{-n}\)) aynı üç terime uygulayalım:</p>
      \[
      \begin{aligned}
      S(z) &= \sum_{n=-\infty}^{\infty} \big[\delta(n + 1) + \delta(n) + \delta(n - 1)\big]\,z^{-n} \\
      &= 1 \cdot z^{-(-1)} + 1 \cdot z^{0} + 1 \cdot z^{-(1)} \\
      &= z + 1 + \frac{1}{z}
      \end{aligned}
      \]
      <p>Kutup ve sıfırları eksiksiz okumak için her terimin paydasını ortak payda \(z\)’ye eşitleyelim (\(z = \frac{z^2}{z}\) ve \(1 = \frac{z}{z}\)):</p>
      \[ \boxed{S(z) = \frac{z^2}{z} + \frac{z}{z} + \frac{1}{z} = \frac{z^2 + z + 1}{z}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Toplamı tek bir kesir \(\frac{\text{Pay}(z)}{\text{Payda}(z)}\) hâline getirdik; çünkü kutuplar yalnızca ortak paydanın kökleridir, sıfırlar ise ortak payın kökleridir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (b devam): Kutup, sıfırlar (p-q / diskriminant formülü) ve KB tespiti">
      <p><strong>1) Kutup (<span class="de-term" data-tr="Kutup noktası">Polstelle</span>):</strong> Payda \(z = 0\) olduğunda sıfırlanır \(\implies \boxed{z_{\text{P}} = 0}\) (tek katlı kutup).</p>
      <p><strong>2) Sıfırlar (<span class="de-term" data-tr="Sıfır noktaları">Nullstellen</span>):</strong> Payı sıfıra eşitleyelim: \(z^2 + z + 1 = 0\). İkinci dereceden denklem formülü \(a z^2 + b z + c = 0 \implies z_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\) burada \(a = 1,\, b = 1,\, c = 1\) ile uygulanır:</p>
      \[
      \begin{aligned}
      z_{\text{N1,2}} &= \frac{-1 \pm \sqrt{1^2 - 4 \cdot 1 \cdot 1}}{2 \cdot 1} = \frac{-1 \pm \sqrt{1 - 4}}{2} = \frac{-1 \pm \sqrt{-3}}{2}
      \end{aligned}
      \]
      <p>Kompleks sanal birim tanımı gereği \(j^2 = -1 \implies \sqrt{-3} = \sqrt{(-1)\cdot 3} = j\sqrt{3}\) olduğundan:</p>
      \[ \boxed{z_{\text{N1,2}} = -\frac{1}{2} \pm j\frac{\sqrt{3}}{2}} \]
      <p>Bu iki sıfırın orijine uzaklığını (genliğini) ve açısını hesaplayalım:</p>
      \[
      \begin{aligned}
      |z_{\text{N1,2}}| &= \sqrt{\left(-\frac{1}{2}\right)^2 + \left(\pm\frac{\sqrt{3}}{2}\right)^2} = \sqrt{\frac{1}{4} + \frac{3}{4}} = \sqrt{1} = 1 \\
      \arg(z_{\text{N1}}) &= \frac{2\pi}{3} \;(120^\circ), \qquad \arg(z_{\text{N2}}) = \frac{4\pi}{3} = -\frac{2\pi}{3} \;(240^\circ)
      \end{aligned}
      \]
      <p><strong>3) Yakınsama Bölgesi (KB / ROC):</strong> \(S(z) = z + 1 + \frac{1}{z}\) sonlu bir toplam olduğundan \(z = 0\) dışında (çünkü \(\frac{1}{0}\) tanımsızdır!) her sonlu kompleks \(z \in \mathbb{C}\) için yakınsar. Ders kitabı çözümü bunu şöyle özetler: <strong>KB: \(z = 0\) hariç tüm sonlu \(z\)-düzlemi</strong> (\(0 < |z| < \infty\), çünkü \(+z\) terimi nedeniyle \(z = \infty\) noktası da sonlu değildir).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Diskriminant negatif (\(-3\)) çıktığı için kökler kompleks eşlenik oldu; genliklerini hesaplayarak ikisinin de <strong>tam birim çember (\(|z| = 1\)) üzerinde</strong> oturduğunu kanıtladık!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (c): S(z = e^{j2πf}) doğrulaması ve sıfırların geometrik karşılaştırması">
      <p>Birim çember \(|z| = 1\), KB’nin (\(z \neq 0\)) içinde yer aldığı için \(z = e^{j2\pi f}\) değerini doğrudan \(S(z)\) içine koyabiliriz:</p>
      \[
      \begin{aligned}
      \left.S(z)\right|_{z = e^{j2\pi f}} &= \left(e^{j2\pi f}\right) + 1 + \left(e^{j2\pi f}\right)^{-1} \\
      &= e^{j2\pi f} + 1 + e^{-j2\pi f} \\
      &= 1 + 2\cos(2\pi f) = S_{\text{a}}(f) \quad \checkmark
      \end{aligned}
      \]
      <p><strong>Sıfırların Karşılaştırması:</strong> \(z = e^{j2\pi f}\) eşlemesinde açı \(\varphi = 2\pi f\) olduğundan, \(S(z)\)’nin birim çember üzerindeki sıfırları doğrudan \(S_{\text{a}}(f)\)’nin sıfır frekanslarını üretir:</p>
      \[
      \begin{aligned}
      z_{\text{N1}} &= -\frac{1}{2} + j\frac{\sqrt{3}}{2} = e^{j\frac{2\pi}{3}} = e^{j2\pi \cdot \left(\frac{1}{3}\right)} \;\Longleftrightarrow\; f_{\text{N1}} = \frac{1}{3} \\
      z_{\text{N2}} &= -\frac{1}{2} - j\frac{\sqrt{3}}{2} = e^{j\frac{4\pi}{3}} = e^{j2\pi \cdot \left(\frac{2}{3}\right)} \;\Longleftrightarrow\; f_{\text{N2}} = \frac{2}{3}
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(z\)-düzlemindeki bir sıfır noktasının tam birim çember (\(|z| = 1\)) üzerinde oturmasının, frekans cevabı \(S_{\text{a}}(f)\)’yi ilgili \(f = \arg(z_{\text{N}})/(2\pi)\) frekansında tam sıfıra bastırdığını birebir doğruladık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b1-svg-4-14" viewBox="0 0 820 270" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.14 DTFT grafiği ve z-düzlemi kutup-sıfır diyagramı">
      <defs>
        <marker id="u4b1-arr-muted-14" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <marker id="u4b1-arr-amber-14" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-amber)"/>
        </marker>
      </defs>

      <!-- Left Panel: Sa(f) = 1 + 2 cos(2pi f) -->
      <rect x="8" y="8" width="394" height="254" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="205" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">a) DTFT Spektrumu: S_a(f) = 1 + 2 cos(2πf)</text>
      <!-- Axes: origin f=0 at x=98, y=0 at y=182; 1 unit in f = 228px, 1 unit in Sa = 38px -->
      <!-- y=3 => 182 - 114 = 68; y=1 => 144; y=-1 => 220 -->
      <line x1="34" y1="182" x2="386" y2="182" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b1-arr-muted-14)"/>
      <line x1="98" y1="242" x2="98" y2="44" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b1-arr-muted-14)"/>
      <!-- Dashed reference lines y=3, y=-1 -->
      <line x1="48" y1="68" x2="368" y2="68" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,3"/>
      <line x1="48" y1="220" x2="368" y2="220" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,3"/>
      <!-- Sampled exact cosine curve from f=-0.22 (x=48) to f=1.18 (x=367) -->
      <polyline fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" points="48,130 60,104 74,82 86,71 98,68 110,71 122,82 136,104 150,130 162,157 174,182 186,202 199,215 212,220 225,215 238,202 250,182 262,157 274,130 288,104 302,82 314,71 326,68 338,71 350,82 364,104"/>
      <!-- Zeros f_N1 = 1/3 (x=174), f_N2 = 2/3 (x=250) -->
      <circle cx="174" cy="182" r="5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.4"/>
      <circle cx="250" cy="182" r="5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.4"/>
      <!-- Ticks and labels -->
      <line x1="212" y1="178" x2="212" y2="186" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="326" y1="178" x2="326" y2="186" stroke="var(--text-muted)" stroke-width="1.3"/>
      <text x="90" y="72" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">3</text>
      <text x="90" y="148" text-anchor="end" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="90" y="224" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">−1</text>
      <text x="166" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">f_N1 = 1/3</text>
      <text x="260" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">f_N2 = 2/3</text>
      <text x="212" y="198" text-anchor="middle" font-size="10" fill="var(--text-muted)">1/2</text>
      <text x="326" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
      <text x="382" y="198" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">f</text>
      <text x="106" y="54" font-size="11" font-weight="800" fill="var(--rwth-blue)">S_a(f)</text>
      <text x="205" y="250" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1-periyodik, reel spektrum; ilk periyot [0, 1) içinde 2 sıfır</text>

      <!-- Right Panel: z-plane PN diagram -->
      <rect x="414" y="8" width="398" height="254" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="613" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">b) Kompleks z-Düzlemi: Kutup, Sıfırlar &amp; KB (z ≠ 0)</text>
      <!-- Shaded ROC: entire z-plane area except small puncture around origin (605, 145) -->
      <path d="M 434 42 H 792 V 236 H 434 Z M 595 145 A 10 10 0 1 0 615 145 A 10 10 0 1 0 595 145 Z" fill="var(--accent-cyan)" opacity="0.11" fill-rule="evenodd"/>
      <!-- Axes: origin (605, 145), unit radius R = 72 -->
      <line x1="444" y1="145" x2="780" y2="145" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b1-arr-muted-14)"/>
      <line x1="605" y1="234" x2="605" y2="46" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b1-arr-muted-14)"/>
      <!-- Unit circle |z| = 1 -->
      <circle cx="605" cy="145" r="72" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <!-- Dashed vertical line at Re{z} = -1/2 => x = 605 - 36 = 569 -->
      <line x1="569" y1="68" x2="569" y2="222" stroke="var(--accent-red)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <!-- Rays from origin to z_N1 (569, 145 - 62.35 = 82.65) and z_N2 (569, 207.35) -->
      <line x1="605" y1="145" x2="569" y2="83" stroke="var(--accent-amber)" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="605" y1="145" x2="569" y2="207" stroke="var(--accent-amber)" stroke-width="1.4" stroke-dasharray="3,2"/>
      <!-- Angle arcs: 2pi/3 (from +x axis CCW to 120 deg) and 4pi/3 -->
      <path d="M 631 145 A 26 26 0 0 0 592 122" fill="none" stroke="var(--accent-amber)" stroke-width="1.8"/>
      <text x="630" y="121" font-size="10" font-weight="800" fill="var(--accent-amber)">2π/3</text>
      <path d="M 622 145 A 17 17 0 1 0 597 160" fill="none" stroke="var(--accent-green)" stroke-width="1.5"/>
      <text x="580" y="168" font-size="9.5" font-weight="700" fill="var(--accent-green)">4π/3</text>
      <!-- Pole at z_P = 0 (cross) -->
      <line x1="599" y1="139" x2="611" y2="151" stroke="var(--accent-red)" stroke-width="2.6"/>
      <line x1="611" y1="139" x2="599" y2="151" stroke="var(--accent-red)" stroke-width="2.6"/>
      <!-- Zeros on unit circle -->
      <circle cx="569" cy="83" r="5.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <circle cx="569" cy="207" r="5.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <!-- Labels -->
      <text x="558" y="75" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">z_N1 = −½ + j√3/2</text>
      <text x="558" y="220" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">z_N2 = −½ − j√3/2</text>
      <text x="683" y="160" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">1</text>
      <text x="526" y="160" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">−1</text>
      <text x="567" y="159" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-red)">−½</text>
      <text x="778" y="161" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">Re{z}</text>
      <text x="613" y="56" font-size="11" font-weight="800" fill="var(--text)">Im{z}</text>
      <text x="735" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">KB: z ≠ 0</text>
      <text x="735" y="93" text-anchor="middle" font-size="9.5" fill="var(--accent-cyan)">(0 &lt; |z| &lt; ∞)</text>
      <text x="613" y="250" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">z_P = 0 hariç tüm sonlu düzlem KB içinde ⇒ |z| = 1 dâhil!</text>
    </svg>
    <div class="diagram-caption">Şekil 1 (Aufgabe 4.14): Solda DTFT \(S_{\text{a}}(f) = 1 + 2\cos(2\pi f)\) ve sıfırları (\(1/3, 2/3\)); sağda \(z\)-düzlemindeki tam eşdeğeri — sıfırlar tam birim çember üzerinde \(2\pi/3\) ve \(4\pi/3\) açılarında durur.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p><strong>DC</strong> (<em>Direct Current / Gleichanteil</em> — sıfır frekans, \(f = 0\), yani \(z = e^{j0} = 1\)) noktasında spektrum değeri, dizinin tüm elemanlarının toplamına eşit olmalıdır: \(\sum s(n) = 1 + 1 + 1 = 3\). Hem \(S_{\text{a}}(0) = 1 + 2\cos(0) = 3\) hem de \(S(1) = \frac{1^2 + 1 + 1}{1} = 3\) tam tutuyor ✓! Nyquist frekansında (\(f = \frac{1}{2}\), yani \(z = e^{j\pi} = -1\)) ise almaşık toplam \(1 - 1 + 1\) değil, \(s(-1)(-1)^{-1} + s(0)(1) + s(1)(-1)^1 = -1 + 1 - 1 = -1\) olur; \(S(-1) = \frac{1 - 1 + 1}{-1} = -1\) ve \(S_{\text{a}}(1/2) = 1 - 2 = -1\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(z = 0\) Kutbunu Unutma ve Açı–Frekans Dönüşümüne Dikkat!</div>
    <p>1) \(S(z) = z + 1 + z^{-1}\) yazıp bırakırsan \(z_{\text{P}} = 0\) kutbunu görmeyebilirsin! Mutlaka \(\frac{z^2 + z + 1}{z}\) ortak kesrine çevir.<br />
    2) \(z\)-düzlemindeki açı \(\varphi = \frac{2\pi}{3}\) <em>radyan</em> cinsindendir; normalize frekans \(f\) ise \(\varphi = 2\pi f \implies f = \frac{\varphi}{2\pi} = \frac{1}{3}\) olur — sınavda \(2\pi\)’ye bölmeyi unutma!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.15 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-15">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.15 — İki Kausal Üstel Dizinin Farkı: Ortak Paydada Kutup-Sıfır Bulma &amp; KB Kesişimi</div>
    <span class="page-ref">PDF S. 24 (Kitap S. 18) • Çözüm PDF S. 66 (Kitap S. 60)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki zaman-ayrık sinyal verilmektedir:</p>
    \[ s(n) = 7 \cdot \left(\frac{1}{3}\right)^n \varepsilon(n) - 6 \cdot \left(\frac{1}{2}\right)^n \varepsilon(n) \]
    <p><strong>a)</strong> \(S(z)\) <strong>z-Dönüşümünü</strong> (<span class="de-term" data-tr="z-Dönüşümü">z-Transformierte</span>) belirleyiniz.<br />
    <strong>b)</strong> \(z\)-düzleminde kutup (<span class="de-term" data-tr="Kutuplar">Pole</span>) ve sıfırları (<span class="de-term" data-tr="Sıfırlar">Nullstellen</span>) çiziniz ve <strong>yakınsama bölgesini</strong> (<span class="de-term" data-tr="Yakınsama bölgesi">Konvergenzbereich</span>) belirtiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki Ayrı Fren Sınırından Hangisi Daha Katı?</div>
    <p>Elinde iki sönümlenen dizinin farkı var: biri her adımda \(\frac{1}{3}\)’üne, diğeri \(\frac{1}{2}\)’sine düşüyor. Toplamın sonlu kalabilmesi için <strong>her iki</strong> geometrik seri aynı anda yakınsamalıdır! Birinci seri \(|z| > \frac{1}{3}\) ister, ikinci seri \(|z| > \frac{1}{2}\) ister. Örneğin \(|z| = 0{,}4\) seçersen birinci seri yakınsar ama ikinci seri patlar! İkisinin de aynı anda mutlu olduğu bölge, daha büyük yarıçapın dışı olan <strong>kesişim bölgesi \(|z| > \frac{1}{2}\)</strong> olur.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Kausaliteyi tespit et ve her terime temel çifti uygula">
      <p>Her iki terim de \(\varepsilon(n)\) birim basamağıyla çarpıldığı için \(n < 0\) için \(s(n) = 0\)’dır; yani dizi <strong>nedenseldir</strong> (<span class="de-term" data-tr="Nedensel fonksiyon: n &lt; 0 için daima sıfır olan dizi">kausale Funktion</span>).</p>
      <p>Sağ yanlı temel dönüşüm çifti \(a^n \varepsilon(n) \;\overset{\mathcal{Z}}{\longleftrightarrow}\; \frac{1}{1 - a z^{-1}}\) (\(|z| > |a|\)) ve doğrusallık (<span class="de-term" data-tr="Doğrusallık: Toplamların ve sabit çarpanların dönüşüme birebir taşınması">Linearität</span>) kuralını her iki terime ayrı ayrı uygulayalım:</p>
      <ul>
        <li>1. terim (\(a_1 = \frac{1}{3}\), katsayı \(+7\)): \(\quad 7\left(\frac{1}{3}\right)^n \varepsilon(n) \;\overset{\mathcal{Z}}{\longleftrightarrow}\; \dfrac{7}{1 - \frac{1}{3}z^{-1}}, \quad \text{KB}_1:\; |z| > \frac{1}{3}\)</li>
        <li>2. terim (\(a_2 = \frac{1}{2}\), katsayı \(-6\)): \(\quad -6\left(\frac{1}{2}\right)^n \varepsilon(n) \;\overset{\mathcal{Z}}{\longleftrightarrow}\; -\dfrac{6}{1 - \frac{1}{2}z^{-1}}, \quad \text{KB}_2:\; |z| > \frac{1}{2}\)</li>
      </ul>
      \[ S(z) = \underbrace{\frac{7}{1 - \frac{1}{3}z^{-1}}}_{|z| > \frac{1}{3}} - \underbrace{\frac{6}{1 - \frac{1}{2}z^{-1}}}_{|z| > \frac{1}{2}} \]
      <p>İki serinin aynı anda yakınsadığı ortak bölge, kesişimleridir (\(\frac{1}{2} > \frac{1}{3}\) olduğundan):</p>
      \[ \text{KB} = \left\{|z| > \frac{1}{3}\right\} \cap \left\{|z| > \frac{1}{2}\right\} = \boxed{|z| > \frac{1}{2}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki kausal üstel terimi doğrusallıkla ayrı ayrı dönüştürdük ve ikisinin birden yakınsaması gerektiği için daha dar olan kesişim bölgesini (\(|z| > \frac{1}{2}\)) toplam KB olarak belirledik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): Negatif üsleri (z⁻¹) pozitif z kuvvetlerine çevir">
      <p>Her bir kesrin payını ve paydasını \(z\) ile çarpalım (çünkü \(z \cdot z^{-1} = z^0 = 1\)):</p>
      \[
      \begin{aligned}
      S(z) &= \frac{7 \cdot z}{\left(1 - \frac{1}{3}z^{-1}\right) \cdot z} - \frac{6 \cdot z}{\left(1 - \frac{1}{2}z^{-1}\right) \cdot z} \\
      &= \frac{7z}{z - \frac{1}{3}} - \frac{6z}{z - \frac{1}{2}}
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(z^{-1}\)’li ifadeleri pozitif \(z\) polinomlarına çevirdik ki ortak payda alırken parantez açma ve sıfır bulma işlemleri hatasız ilerlesin.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b devam): Ortak paydada topla, parantezleri satır satır aç ve çarpanlara ayır">
      <p>İlk kesri \(\left(z - \frac{1}{2}\right)\) ile, ikinci kesri \(\left(z - \frac{1}{3}\right)\) ile genişleterek ortak paydada birleştirelim:</p>
      \[
      \begin{aligned}
      S(z) &= \frac{7z\left(z - \frac{1}{2}\right) - 6z\left(z - \frac{1}{3}\right)}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{2}\right)} \\
      &= \frac{\left(7z^2 - \frac{7}{2}z\right) - \left(6z^2 - \frac{6}{3}z\right)}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{2}\right)} \\
      &= \frac{7z^2 - \frac{7}{2}z - 6z^2 + 2z}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{2}\right)}
      \end{aligned}
      \]
      <p>Şimdi benzer terimleri toplayalım: \(7z^2 - 6z^2 = 1\cdot z^2 = z^2\), ve \(z\)’li terimde \(2 = \frac{4}{2}\) olduğundan \(-\frac{7}{2}z + \frac{4}{2}z = -\frac{3}{2}z\):</p>
      \[ S(z) = \frac{z^2 - \frac{3}{2}z}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{2}\right)} = \boxed{\frac{z\left(z - \frac{3}{2}\right)}{\left(z - \frac{1}{3}\right)\left(z - \frac{1}{2}\right)}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İkinci parantezin başındaki eksi işaretini \(-6z \cdot \left(-\frac{1}{3}\right) = +2z\) şeklinde dikkatle dağıttık, ortak \(z\) çarpanını parantez dışına aldık ve payın <em>tüm</em> sıfırlarını görünür kıldık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (b son): Kutup ve sıfırları oku, KB’yi yorumla">
      <ul>
        <li><strong>Sıfırlar (<span class="de-term" data-tr="Sıfır noktaları">Nullstellen</span>):</strong> Pay \(z\left(z - \frac{3}{2}\right) = 0 \implies \boxed{z_{\text{N1}} = 0,\quad z_{\text{N2}} = \frac{3}{2}}\)</li>
        <li><strong>Kutuplar (<span class="de-term" data-tr="Kutup noktaları">Polstellen</span>):</strong> Payda \(\left(z - \frac{1}{3}\right)\left(z - \frac{1}{2}\right) = 0 \implies \boxed{z_{\text{P1}} = \frac{1}{3},\quad z_{\text{P2}} = \frac{1}{2}}\)</li>
        <li><strong>Yakınsama Bölgesi (KB / ROC):</strong> \(\boxed{|z| > \frac{1}{2}}\). Dikkat et: \(z_{\text{N2}} = \frac{3}{2}\) sıfırı KB’nin <em>içindedir</em> — bu tamamen normaldir çünkü KB yalnızca <strong>kutupları</strong> dışlar, sıfırları dışlamaz!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çarpanlara ayrılmış rasyonel kesirden iki sıfırı ve iki kutbu doğrudan okuyup \(z\)-düzleminde işaretlenecek koordinatları kesinleştirdik.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b1-svg-4-15" viewBox="0 0 780 265" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.15 z-düzlemi kutup-sıfır diyagramı ve KB |z| &gt; 1/2">
      <defs>
        <marker id="u4b1-arr-muted-15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <rect x="8" y="8" width="764" height="249" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="270" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Aufgabe 4.15(b): Kompleks z-Düzlemi — Kutuplar, Sıfırlar &amp; KB: |z| &gt; 1/2</text>

      <!-- Shaded ROC |z| > 1/2 inside plot frame [20..500, 40..248]; origin=(200, 144), scale 1 unit = 90px => r=1/2 is 45px -->
      <path d="M 20 40 H 500 V 248 H 20 Z M 155 144 A 45 45 0 1 0 245 144 A 45 45 0 1 0 155 144 Z" fill="var(--accent-green)" opacity="0.14" fill-rule="evenodd"/>

      <!-- Axes -->
      <line x1="26" y1="144" x2="494" y2="144" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b1-arr-muted-15)"/>
      <line x1="200" y1="246" x2="200" y2="46" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b1-arr-muted-15)"/>

      <!-- ROC boundary circle |z| = 1/2 (dashed red, r=45) -->
      <circle cx="200" cy="144" r="45" fill="none" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,4"/>
      <!-- Unit circle |z| = 1 (solid blue, r=90) -->
      <circle cx="200" cy="144" r="90" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2"/>

      <!-- Zero z_N1 = 0 at (200,144) -->
      <circle cx="200" cy="144" r="5.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <!-- Pole z_P1 = 1/3 at x=230 -->
      <line x1="225" y1="139" x2="235" y2="149" stroke="var(--accent-red)" stroke-width="2.5"/>
      <line x1="235" y1="139" x2="225" y2="149" stroke="var(--accent-red)" stroke-width="2.5"/>
      <!-- Pole z_P2 = 1/2 at x=245 -->
      <line x1="240" y1="139" x2="250" y2="149" stroke="var(--accent-red)" stroke-width="2.5"/>
      <line x1="250" y1="139" x2="240" y2="149" stroke="var(--accent-red)" stroke-width="2.5"/>
      <!-- Zero z_N2 = 3/2 at x=335 -->
      <circle cx="335" cy="144" r="5.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.5"/>

      <!-- Axis labels & annotations -->
      <text x="230" y="164" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">1/3</text>
      <text x="249" y="131" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">1/2</text>
      <text x="296" y="160" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="335" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">3/2</text>
      <text x="102" y="160" text-anchor="end" font-size="10" font-weight="700" fill="var(--rwth-blue)">−1</text>
      <text x="490" y="160" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">Re{z}</text>
      <text x="208" y="54" font-size="11" font-weight="800" fill="var(--text)">Im{z}</text>
      <text x="380" y="74" font-size="11" font-weight="800" fill="var(--accent-green)">KB: |z| &gt; 1/2</text>
      <text x="380" y="90" font-size="9.5" fill="var(--accent-green)">(|z| = 1 içinde ⇒ DTFT var)</text>

      <!-- Right Summary Card -->
      <rect x="518" y="42" width="240" height="204" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="638" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Özet Kontrol Paneli</text>
      <line x1="532" y1="75" x2="744" y2="75" stroke="var(--border)" stroke-width="1"/>
      <text x="534" y="98" font-size="11" font-weight="700" fill="var(--accent-red)">× Kutuplar (Pole):</text>
      <text x="544" y="115" font-size="11" fill="var(--text)">z_P1 = 1/3,   z_P2 = 1/2</text>
      <text x="534" y="140" font-size="11" font-weight="700" fill="var(--rwth-blue)">○ Sıfırlar (Nullstellen):</text>
      <text x="544" y="157" font-size="11" fill="var(--text)">z_N1 = 0,   z_N2 = 3/2</text>
      <text x="534" y="182" font-size="11" font-weight="700" fill="var(--accent-green)">● Yakınsama Bölgesi:</text>
      <text x="544" y="199" font-size="11" font-weight="800" fill="var(--accent-green)">KB: |z| &gt; 1/2 (Sağ yanlı)</text>
      <text x="534" y="224" font-size="10" fill="var(--text-muted)">Not: z_N2 = 3/2 KB içinde</text>
      <text x="534" y="238" font-size="10" fill="var(--text-muted)">olabilir (sıfırlar yasak değil!)</text>
    </svg>
    <div class="diagram-caption">Şekil 2 (Aufgabe 4.15b): Kutuplar \(1/3\) ve \(1/2\), sıfırlar \(0\) ve \(3/2\); yeşil taralı yakınsama bölgesi \(|z| > \frac{1}{2}\) birim çemberi (\(|z|=1\)) tamamen kapsar.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung) — Başlangıç Değeri &amp; DC Toplamı!</div>
    <p>1) <strong>Başlangıç Değer Teoremi (<span class="de-term" data-tr="Başlangıç değer teoremi: Kausal dizide n=0 değeri z sonsuza giderken S(z) limitine eşittir">Anfangswertsatz</span>):</strong> Kausal dizi için \(s(0) = \lim_{z \to \infty} S(z)\). Doğrudan diziden: \(s(0) = 7\cdot 1 - 6\cdot 1 = 1\). Formülden: \(\lim_{z\to\infty}\frac{z(z - 3/2)}{(z - 1/3)(z - 1/2)} = \frac{1}{1} = 1\) ✓!<br />
    2) <strong>\(z = 1\) (DC toplamı) kontrolü:</strong> \(|z|=1\) KB içinde olduğundan \(S(1) = \sum_{n=0}^\infty s(n)\) olmalıdır. Doğrudan iki geometrik seri: \(\frac{7}{1 - 1/3} - \frac{6}{1 - 1/2} = \frac{7}{2/3} - \frac{6}{1/2} = \frac{21}{2} - 12 = -\frac{3}{2}\). Formülden: \(S(1) = \frac{1\cdot(1 - 3/2)}{(1 - 1/3)(1 - 1/2)} = \frac{-1/2}{(2/3)(1/2)} = -\frac{3}{2}\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Paydaki Ortak \(z\) Sıfırını ve KB Kesişimini Kaçırma!</div>
    <p>1) \(S(z) = \frac{7}{1 - \frac{1}{3}z^{-1}} - \frac{6}{1 - \frac{1}{2}z^{-1}}\) ifadesini \(z^{-1}\) cinsinden ortak paydada toplarsan \(S(z) = \frac{1 - \frac{3}{2}z^{-1}}{(1-\frac{1}{3}z^{-1})(1-\frac{1}{2}z^{-1})}\) çıkar; buradan yalnızca \(z_{\text{N2}} = \frac{3}{2}\) görünür ve <strong>\(z_{\text{N1}} = 0\) sıfırı unutulur</strong>! Pay ve paydayı \(z^2\) ile çarpmak zorunlu!<br />
    2) İki KB’nin birleşimini (\(|z| > \frac{1}{3}\)) değil, her zaman <strong>kesişimini</strong> (\(|z| > \frac{1}{2}\)) al!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.16 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-16">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.16 — Çift Katlı Sıfır, 3 Farklı Dairesel KB (ROC) ve DTFT Varlık Koşulu</div>
    <span class="page-ref">PDF S. 24 (Kitap S. 18) • Çözüm PDF S. 66–67 (Kitap S. 60–61)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki <strong>z-Dönüşümü</strong> verilmektedir:</p>
    \[ S(z) = \frac{1}{\left(1 - \frac{1}{3}z^{-1}\right)\left(1 - 2z^{-1}\right)} \]
    <p><strong>a)</strong> \(z\)-düzlemindeki tüm kutup ve sıfırları çiziniz.<br />
    <strong>b)</strong> Bu \(S(z)\) için olası <strong>üç yakınsama bölgesini</strong> (<span class="de-term" data-tr="Yakınsama bölgeleri">Konvergenzbereiche</span>) ve bunlara karşılık gelen zaman-ayrık diziler \(s_{1,2,3}(n)\)’in özelliklerini belirtiniz.<br />
    <strong>c)</strong> Hangi yakınsama bölgesi için bir <strong>Fourier-Dönüşümü (DTFT)</strong> de mevcuttur?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki Kutup Çemberi Kompleks Düzlemi Bir Hedef Tahtası Gibi 3 Bölgeye Böler!</div>
    <p>Orijin merkezli bir hedef tahtası düşün: biri \(r_1 = \frac{1}{3}\) yarıçapında küçük bir çember (kutup 1), diğeri \(r_2 = 2\) yarıçapında büyük bir çember (kutup 2). Yakınsama bölgesi kutup çemberlerinden asla geçemeyeceği için düzlem tam <strong>3 yasaksız alana</strong> bölünür: (1) Büyük çemberin dışı (\(|z| > 2\)), (2) Küçük çemberin içi (\(|z| < \frac{1}{3}\)), (3) İki çemberin arasındaki halka (\(\frac{1}{3} < |z| < 2\)). Peki birim çember (\(|z| = 1\)) bu üç alanın hangisinin içine düşer? \(1\) sayısı \(\frac{1}{3}\) ile \(2\) arasında olduğu için yalnızca <strong>ortadaki halkada</strong>!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Pay ve paydayı z² ile genişlet → 2-katlı sıfır ve 2 kutup ortaya çıkar">
      <p>Paydada iki ayrı \(\left(1 - a z^{-1}\right)\) çarpanı olduğu için en büyük negatif kuvvet \(z^{-2}\)’dir. Payı ve paydayı \(z^2 = z \cdot z\) ile çarpalım; paydadaki iki \(z\) çarpanını parantezlere birer birer dağıtalım:</p>
      \[
      \begin{aligned}
      S(z) &= \frac{1 \cdot z^2}{\left[z\cdot\left(1 - \frac{1}{3}z^{-1}\right)\right]\cdot\left[z\cdot\left(1 - 2z^{-1}\right)\right]} \\
      &= \boxed{\frac{z^2}{\left(z - \frac{1}{3}\right)(z - 2)}}
      \end{aligned}
      \]
      <p>Artık pay ve paydadan kökleri eksiksiz okuyabiliriz:</p>
      <ul>
        <li><strong>Kutuplar (<span class="de-term" data-tr="Kutup noktaları">Polstellen</span>):</strong> \(\left(z - \frac{1}{3}\right)(z - 2) = 0 \implies \boxed{z_{\text{P1}} = \frac{1}{3},\quad z_{\text{P2}} = 2}\) (ikisi de tek katlı)</li>
        <li><strong>Sıfırlar (<span class="de-term" data-tr="İki katlı sıfır noktası: Payda z² çarpanı olduğundan orijinde üst üste binmiş iki sıfır">doppelte Nullstelle</span>):</strong> \(z^2 = 0 \implies \boxed{z_{\text{N1,2}} = 0}\) (<strong>2-katlı sıfır</strong>; PN diyagramında çemberin yanına <code>(2)</code> yazılır!)</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İlk bakışta payda \(1\) yazdığı için "sıfır yok" yanılgısına düşülebilir! Pay ve paydayı \(z^2\) ile genişleterek orijindeki gizli 2-katlı sıfırı (\(z_{\text{N1,2}} = 0\)) görünür hâle getirdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): RWTH IENT 5 Dairesel KB Kuralını hatırla ve 3 olası bölgeyi çıkar">
      <p>Yakınsama bölgeleri (<strong>KB / ROC</strong>) daima orijin (\(z = 0\)) merkezli daireseldir ve şu 5 temel kurala uyar (Kitap Çözümü S. 61):</p>
      <ol>
        <li>KB hiçbir kutbu içermez.</li>
        <li>Dizi sonlu süreliyse (<span class="de-term" data-tr="Sonlu süreli dizi">begrenzte Dauer</span>), KB \(z = 0\) ve/veya \(z = \infty\) hariç tüm \(z\)-düzlemidir.</li>
        <li><strong>Sağ yanlı dizi</strong> (<span class="de-term" data-tr="Sağ yanlı dizi: Belli bir n₀’dan itibaren sağa doğru uzanan dizi">rechtsseitige Folge</span>): KB en büyük kutbun dışındadır (\(|z| > |z_{\text{P,max}}|\)).</li>
        <li><strong>Sol yanlı dizi</strong> (<span class="de-term" data-tr="Sol yanlı dizi: Belli bir n₀’dan itibaren sola (−∞ yönüne) uzanan dizi">linksseitige Folge</span>): KB en küçük kutbun içindedir (\(|z| < |z_{\text{P,min}}|\)).</li>
        <li><strong>Çift yanlı dizi</strong> (<span class="de-term" data-tr="Çift yanlı dizi: Hem +∞ hem −∞ yönünde sıfırdan farklı terimleri olan dizi">zweiseitige Folge</span>): KB komşu iki kutup çemberi arasındaki halkadır (\(|z_{\text{P1}}| < |z| < |z_{\text{P2}}|\)).</li>
      </ol>
      <p>Kutuplarımız \(|z_{\text{P1}}| = \frac{1}{3}\) ve \(|z_{\text{P2}}| = 2\) olduğundan tam <strong>3 olası KB</strong> ve karşılık gelen dizi özellikleri şunlardır:</p>
      <ul>
        <li><strong>\(s_1(n)\) — Sağ yanlı dizi (<em>rechtsseitige Folge</em>):</strong> \(\;\boxed{\text{KB}_1:\; |z| > 2}\) (en dış kutbun dışı; \(z = \infty\) dâhil olduğu için aynı zamanda <em>kausal</em>dır, ancak \(2^n\) terimi nedeniyle büyüyerek kararsızdır).</li>
        <li><strong>\(s_2(n)\) — Sol yanlı dizi (<em>linksseitige Folge</em>):</strong> \(\;\boxed{\text{KB}_2:\; |z| < \frac{1}{3}}\) (en iç kutbun içi; \(n \le -1\) için tanımlı <em>antikausal</em> dizidir; \(n \to -\infty\) giderken \((1/3)^n = 3^{|n|} \to \infty\) şeklinde büyür).</li>
        <li><strong>\(s_3(n)\) — Çift yanlı dizi (<em>zweiseitige Folge</em>):</strong> \(\;\boxed{\text{KB}_3:\; \frac{1}{3} < |z| < 2}\) (iki kutup arasındaki halka; \(n \ge 0\)’da \(\left(\frac{1}{3}\right)^n\) sönümlenir, \(n \le -1\)’de \(2^n = (1/2)^{|n|}\) sönümlenir — her iki yönde de sonlu toplama sahiptir!).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı cebirsel \(S(z)\) ifadesinin tek başına tek bir zaman dizisi belirlemediğini, iki kutbun oluşturduğu 3 dairesel bölgenin her birinin bambaşka zaman özelliklerine (sağ yanlı, sol yanlı, çift yanlı) karşılık geldiğini kurallarla eşleştirdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c): Hangi KB için DTFT mevcuttur? Birim çember testi!">
      <p>Bir zaman-ayrık dizinin <strong>DTFT</strong>’si (\(S_{\text{a}}(f) = \left.S(z)\right|_{z = e^{j2\pi f}}\)) ancak ve ancak <strong>birim çember (\(|z| = 1\)) yakınsama bölgesinin içinde yer alıyorsa</strong> mevcuttur! Üç bölgeyi \(|z| = 1\) için tek tek sınayalım:</p>
      <ul>
        <li>\(\text{KB}_1:\; |z| > 2\) içinde \(|z| = 1\) var mı? \(1 > 2\) <strong>YANLIŞ</strong> \(\implies\) DTFT <strong>yok</strong>.</li>
        <li>\(\text{KB}_2:\; |z| < \frac{1}{3}\) içinde \(|z| = 1\) var mı? \(1 < \frac{1}{3}\) <strong>YANLIŞ</strong> \(\implies\) DTFT <strong>yok</strong>.</li>
        <li>\(\text{KB}_3:\; \frac{1}{3} < |z| < 2\) içinde \(|z| = 1\) var mı? \(\frac{1}{3} < 1 < 2\) <strong>DOĞRU ✓</strong> \(\implies\) DTFT <strong>yalnızca \(s_3(n)\) için mevcuttur!</strong></li>
      </ul>
      \[ \boxed{\text{DTFT yalnızca } s_3(n) \text{ için vardır:} \quad \text{KB}_3:\; \frac{1}{3} < |z| < 2} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(z = e^{j2\pi f}\) dönüşümü \(|z| = 1\) birim çemberi üzerinde yaşadığı için, yalnızca birim çemberi kapsayan \(\text{KB}_3\) bölgesinde serinin \(z = e^{j2\pi f}\) noktasında yakınsadığını gösterdik.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b1-svg-4-16" viewBox="0 0 820 278" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.16 Kutup-sıfır diyagramı ve 3 olası dairesel yakınsama bölgesi">
      <defs>
        <marker id="u4b1-arr-muted-16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>

      <!-- PANEL 1: s1(n), |z| > 2 -->
      <rect x="8" y="8" width="258" height="262" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="137" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">1) Sağ Yanlı s₁(n): |z| &gt; 2</text>
      <!-- Shaded exterior of r=84 inside [18..256, 42..236]; center=(137, 139), scale 1u=42px => r(1/3)=14, r(1)=42, r(2)=84 -->
      <path d="M 18 42 H 256 V 236 H 18 Z M 53 139 A 84 84 0 1 0 221 139 A 84 84 0 1 0 53 139 Z" fill="var(--accent-red)" opacity="0.13" fill-rule="evenodd"/>
      <line x1="22" y1="139" x2="252" y2="139" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-16)"/>
      <line x1="137" y1="234" x2="137" y2="46" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-16)"/>
      <circle cx="137" cy="139" r="84" fill="none" stroke="var(--accent-red)" stroke-width="1.8" stroke-dasharray="4,3"/>
      <circle cx="137" cy="139" r="42" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <!-- Double zero (2) at origin -->
      <circle cx="137" cy="139" r="4.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="123" y="131" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">(2)</text>
      <!-- Poles at 1/3 (x=151) and 2 (x=221) -->
      <line x1="147" y1="135" x2="155" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="155" y1="135" x2="147" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="217" y1="135" x2="225" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="225" y1="135" x2="217" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <text x="154" y="155" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-red)">1/3</text>
      <text x="182" y="154" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">1</text>
      <text x="225" y="155" font-size="9.5" font-weight="800" fill="var(--accent-red)">2</text>
      <text x="137" y="254" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">|z|=1 dışında ⇒ DTFT YOK ✗</text>

      <!-- PANEL 2: s2(n), |z| < 1/3 -->
      <rect x="281" y="8" width="258" height="262" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="410" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">2) Sol Yanlı s₂(n): |z| &lt; 1/3</text>
      <!-- Shaded interior of r=14 -->
      <circle cx="410" cy="139" r="14" fill="var(--accent-amber)" opacity="0.32"/>
      <line x1="295" y1="139" x2="525" y2="139" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-16)"/>
      <line x1="410" y1="234" x2="410" y2="46" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-16)"/>
      <circle cx="410" cy="139" r="14" fill="none" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="3,2"/>
      <circle cx="410" cy="139" r="42" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <circle cx="410" cy="139" r="84" fill="none" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="3,3"/>
      <!-- Double zero (2) at origin -->
      <circle cx="410" cy="139" r="4.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="396" y="131" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">(2)</text>
      <!-- Poles -->
      <line x1="420" y1="135" x2="428" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="428" y1="135" x2="420" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="490" y1="135" x2="498" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="498" y1="135" x2="490" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <text x="427" y="155" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-red)">1/3</text>
      <text x="455" y="154" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">1</text>
      <text x="498" y="155" font-size="9.5" font-weight="800" fill="var(--accent-red)">2</text>
      <text x="410" y="254" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">|z|=1 dışında ⇒ DTFT YOK ✗</text>

      <!-- PANEL 3: s3(n), 1/3 < |z| < 2 (DTFT EXISTS!) -->
      <rect x="554" y="8" width="258" height="262" rx="10" fill="var(--surface-alt)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="683" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">3) Çift Yanlı s₃(n): 1/3 &lt; |z| &lt; 2</text>
      <!-- Shaded annulus between r=14 and r=84 using evenodd -->
      <path d="M 599 139 A 84 84 0 1 0 767 139 A 84 84 0 1 0 599 139 Z M 669 139 A 14 14 0 1 0 697 139 A 14 14 0 1 0 669 139 Z" fill="var(--accent-green)" opacity="0.20" fill-rule="evenodd"/>
      <line x1="568" y1="139" x2="798" y2="139" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-16)"/>
      <line x1="683" y1="234" x2="683" y2="46" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-16)"/>
      <circle cx="683" cy="139" r="14" fill="none" stroke="var(--accent-green)" stroke-width="1.6" stroke-dasharray="3,2"/>
      <circle cx="683" cy="139" r="84" fill="none" stroke="var(--accent-green)" stroke-width="1.8" stroke-dasharray="4,3"/>
      <!-- Highlighted Unit Circle |z| = 1 INSIDE ring -->
      <circle cx="683" cy="139" r="42" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6"/>
      <!-- Double zero (2) at origin -->
      <circle cx="683" cy="139" r="4.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="669" y="131" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">(2)</text>
      <!-- Poles -->
      <line x1="693" y1="135" x2="701" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="701" y1="135" x2="693" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="763" y1="135" x2="771" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <line x1="771" y1="135" x2="763" y2="143" stroke="var(--accent-red)" stroke-width="2.2"/>
      <text x="700" y="155" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-red)">1/3</text>
      <text x="728" y="154" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="771" y="155" font-size="9.5" font-weight="800" fill="var(--accent-red)">2</text>
      <text x="683" y="254" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">|z|=1 Halka İçinde ⇒ DTFT VAR ✓</text>
    </svg>
    <div class="diagram-caption">Şekil 3 (Aufgabe 4.16): Orijindeki 2-katlı sıfır <code>(2)</code> ve \(z_{\text{P1}} = \frac{1}{3},\, z_{\text{P2}} = 2\) kutuplarının oluşturduğu 3 dairesel yakınsama bölgesi. Yalnızca 3. panelde (\(\frac{1}{3} < |z| < 2\)) mavi birim çember yeşil bölgenin içinde kalır.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Zaman bölgesinden düşünelim: \(S(z)\)'nin iki kutbu \(\frac{1}{3}\) ve \(2\)’dir. \(\left(\frac{1}{3}\right)^n\) yalnızca sağa (\(n \ge 0\)) doğru sönümlenir; \(2^n\) ise yalnızca sola (\(n \le -1\), yani \(2^{-1}=\frac{1}{2}, 2^{-2}=\frac{1}{4},\dots\)) doğru sönümlenir! Dolayısıyla her iki yönde de sönümlenerek toplamı sonlu kalan (yani DTFT’si var olan) <strong>tek</strong> kombinasyon: \(\frac{1}{3}\) kutbunun sağ yanlı, \(2\) kutbunun sol yanlı olduğu çift yanlı \(s_3(n)\) dizisidir — tam da \(\frac{1}{3} < |z| < 2\) halkası ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Sıfır Katlılığını ve KB Sınır İşaretlerini (&lt; vs ≤) Atma!</div>
    <p>1) Orijindeki sıfırın yanına <code>(2)</code> yazmazsan tek katlı sıfır çizmiş sayılır ve puan kaybedersin!<br />
    2) Yakınsama bölgesi daima <strong>açık</strong> eşitsizliklerle yazılır (\(\frac{1}{3} < |z| < 2\)); kutup çemberlerinin kendisi (\( |z| = \frac{1}{3}\) veya \(|z| = 2\)) asla KB’ye dâhil edilmez çünkü kutupta \(S(z) = \infty\) olur!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.18 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-18">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.18 — Sonlu Laurent Polinomundan Doğrudan Ters z-Dönüşümü (\(0 < |z| < \infty\))</div>
    <span class="page-ref">PDF S. 24 (Kitap S. 18) • Çözüm PDF S. 68 (Kitap S. 62)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki <strong>z-Dönüşümü</strong> ve yakınsama bölgesi verilmektedir:</p>
    \[ S(z) = 4z^2 + 2 + 3z^{-1}, \qquad 0 < |z| < \infty \]
    <p>Karşılık gelen zaman-ayrık dizi \(s(n)\)’i belirleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Polinomun Her Terimi Zaman Eksenindeki Tek Bir Adresin Etiketidir!</div>
    <p>Karmaşık bir formüle ya da basit kesirlere ayırmaya hiç gerek yok! \(S(z) = \sum_{n=-\infty}^{\infty} s(n)\,z^{-n}\) tanımı sana şunu söyler: <em>"\(z^{-n}\) kuvvetinin önündeki katsayı, tam olarak \(n\) anındaki örnek değeridir!"</em> Yani \(z\)’nin üssündeki işareti <strong>ters çevirdiğinde</strong> doğrudan zaman indeksini (\(n\)) bulursun: \(z^{+2}\) demek \(n = -2\), \(z^0\) demek \(n = 0\), \(z^{-1}\) demek \(n = +1\) demektir!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Tanım serisini aç ve üsleri −n biçiminde eşleştir">
      <p>İki yanlı \(z\)-dönüşümü tanımını \(n = -2, -1, 0, +1\) terimleri görünür olacak şekilde açıkça yazalım:</p>
      \[ S(z) = \sum_{n=-\infty}^{\infty} s(n)\,z^{-n} = \dots + s(-2)\,z^{+2} + s(-1)\,z^{+1} + s(0)\,z^{0} + s(1)\,z^{-1} + \dots \]
      <p>Şimdi bunu soruda verilen \(S(z) = 4z^2 + 0\cdot z^1 + 2\cdot z^0 + 3z^{-1}\) ifadesiyle terim terim karşılaştıralım:</p>
      <ul>
        <li>\(z^{+2} = z^{-(-2)}\) terimi \(\implies n = -2\) için \(s(-2) = 4\)</li>
        <li>\(z^{+1} = z^{-(-1)}\) terimi yok \(\implies n = -1\) için \(s(-1) = 0\)</li>
        <li>\(z^{0}\) sabit terimi \(\implies n = 0\) için \(s(0) = 2\)</li>
        <li>\(z^{-1} = z^{-(1)}\) terimi \(\implies n = +1\) için \(s(1) = 3\)</li>
        <li>Diğer tüm \(n \in \mathbb{Z}\) değerleri için \(s(n) = 0\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her \(z^m\) kuvvetini \(z^{-n}\) ile eşitleyerek \(-n = m \implies n = -m\) dönüşümünü açıkça yaptık; böylece pozitif/negatif indeks işaret hatasını tamamen önledik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Kaydırılmış birim darbelerle s(n) ifadesini kur ve KB’yi doğrula">
      <p>Tablo 4.3 kaydırma çifti \(\delta(n - k) \;\overset{\mathcal{Z}}{\longleftrightarrow}\; z^{-k}\) kullanılarak:</p>
      <ul>
        <li>\(4z^{+2} = 4z^{-(-2)} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; 4\,\delta(n - (-2)) = 4\,\delta(n + 2)\)</li>
        <li>\(2 = 2z^0 \;\overset{\mathcal{Z}}{\longleftrightarrow}\; 2\,\delta(n)\)</li>
        <li>\(3z^{-1} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; 3\,\delta(n - 1)\)</li>
      </ul>
      <p>Doğrusallıkla üç terimi topluyoruz:</p>
      \[ \boxed{s(n) = 4\,\delta(n + 2) + 2\,\delta(n) + 3\,\delta(n - 1)} \]
      <p><strong>KB Kontrolü (\(0 < |z| < \infty\)):</strong> \(4z^2\) terimi \(z \to \infty\) iken sonsuza patladığı için \(z = \infty\) dışlanır (dizi <em>kausal değil</em> çünkü \(s(-2) = 4 \neq 0\)); \(3z^{-1} = \frac{3}{z}\) terimi \(z = 0\)’da \(\frac{3}{0}\) olduğundan \(z = 0\) dışlanır. Geriye tam \(0 < |z| < \infty\) kalır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her güç terimini tek bir kaydırılmış \(\delta(n - k)\) darbesine dönüştürdük ve verilen KB’nin (\(0 < |z| < \infty\)) hem pozitif hem negatif \(z\)-üsleri bulunmasıyla birebir örtüştüğünü kanıtladık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b1-svg-4-18" viewBox="0 0 760 205" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.18 ayrık zaman dizisi s(n) ve yakınsama bölgesi 0 &lt; |z| &lt; sonsuz">
      <defs>
        <marker id="u4b1-arr-muted-18" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <!-- Left: Stem plot of s(n) -->
      <rect x="8" y="8" width="444" height="189" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="230" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Zaman Dizisi: s(n) = 4δ(n+2) + 2δ(n) + 3δ(n−1)</text>
      <!-- Axes: baseline y=156, n=0 at x=230, step=52px, height=22px/unit -->
      <line x1="36" y1="156" x2="432" y2="156" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b1-arr-muted-18)"/>
      <line x1="230" y1="176" x2="230" y2="44" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-18)"/>
      <!-- Stems: n=-2 (x=126, h=4 => y=68), n=0 (x=230, h=2 => y=112), n=1 (x=282, h=3 => y=90) -->
      <line x1="126" y1="156" x2="126" y2="68" stroke="var(--rwth-blue)" stroke-width="2.8"/>
      <circle cx="126" cy="68" r="5" fill="var(--rwth-blue)"/>
      <text x="126" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">4</text>
      <text x="126" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">4z² → n=−2</text>

      <line x1="230" y1="156" x2="230" y2="112" stroke="var(--accent-cyan)" stroke-width="2.8"/>
      <circle cx="230" cy="112" r="5" fill="var(--accent-cyan)"/>
      <text x="242" y="114" font-size="11" font-weight="800" fill="var(--accent-cyan)">2</text>

      <line x1="282" y1="156" x2="282" y2="90" stroke="var(--accent-green)" stroke-width="2.8"/>
      <circle cx="282" cy="90" r="5" fill="var(--accent-green)"/>
      <text x="282" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">3</text>
      <text x="305" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">3z⁻¹ → n=+1</text>

      <!-- Zero dots -->
      <circle cx="74" cy="156" r="3" fill="var(--text-muted)"/>
      <circle cx="178" cy="156" r="3" fill="var(--text-muted)"/>
      <circle cx="334" cy="156" r="3" fill="var(--text-muted)"/>
      <circle cx="386" cy="156" r="3" fill="var(--text-muted)"/>

      <!-- n ticks -->
      <text x="74" y="172" text-anchor="middle" font-size="10" fill="var(--text-muted)">−3</text>
      <text x="126" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">−2</text>
      <text x="178" y="172" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1</text>
      <text x="230" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">0</text>
      <text x="282" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">1</text>
      <text x="334" y="172" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="386" y="172" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="430" y="172" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">n</text>

      <!-- Right: KB mini visual -->
      <rect x="466" y="8" width="286" height="189" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="609" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">KB: 0 &lt; |z| &lt; ∞</text>
      <path d="M 484 42 H 734 V 164 H 484 Z M 601 103 A 8 8 0 1 0 617 103 A 8 8 0 1 0 601 103 Z" fill="var(--accent-green)" opacity="0.14" fill-rule="evenodd"/>
      <line x1="490" y1="103" x2="728" y2="103" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-18)"/>
      <line x1="609" y1="162" x2="609" y2="46" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u4b1-arr-muted-18)"/>
      <circle cx="609" cy="103" r="42" fill="none" stroke="var(--rwth-blue)" stroke-width="2"/>
      <!-- Pole at z=0 -->
      <line x1="604" y1="98" x2="614" y2="108" stroke="var(--accent-red)" stroke-width="2.3"/>
      <line x1="614" y1="98" x2="604" y2="108" stroke="var(--accent-red)" stroke-width="2.3"/>
      <text x="656" y="116" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">|z|=1 ✓</text>
      <text x="609" y="182" text-anchor="middle" font-size="10" fill="var(--text-muted)">z = 0 (3z⁻¹) ve z = ∞ (4z²) hariç her yer!</text>
    </svg>
    <div class="diagram-caption">Şekil 4 (Aufgabe 4.18): Sonlu süreli \(s(n)\) dizisi (solda) ve yalnızca \(z=0\) ile \(z=\infty\)’u dışlayan yakınsama bölgesi \(0 < |z| < \infty\) (sağda).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Bulduğumuz \(s(n) = 4\delta(n+2) + 2\delta(n) + 3\delta(n-1)\) dizisini tekrar ileri \(z\)-dönüşümüne sokalım: \(4 z^{-(-2)} + 2 z^{0} + 3 z^{-1} = 4z^2 + 2 + 3z^{-1}\) ✓! Ayrıca \(z = 1\) koyduğumuzda \(S(1) = 4 + 2 + 3 = 9\), ki bu da tüm darbe yüksekliklerinin toplamıdır (\(4 + 2 + 3 = 9\)) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(z^{+2}\) Terimini \(\delta(n - 2)\) Sanma!</div>
    <p>En sık yapılan işaret hatası \(4z^2 \to 4\delta(n - 2)\) yazmaktır — <strong>YANLIŞ!</strong> \(z\)-dönüşümündeki kuvvet \(z^{-n}\) olduğu için <strong>pozitif</strong> \(z\) üssü (\(z^{+k}\)) zaman ekseninde <strong>negatif</strong> \(n = -k\) anına, yani \(\delta(n + k)\) ifadesine karşılık gelir (gelecekten örnek alma = antikausal bileşen).</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 21 -->
<div class="practice-card" id="st21-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 21 (Soru Tipi 21 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">z-Transformation • PN Diyagramı • 3 KB &amp; DTFT</span>
  </div>
  <p>Aufgabe 4.14, 4.15, 4.16 ve 4.18 becerilerinin tamamını tek bir mini sınavda test et:<br />
  <strong>a)</strong> Kausal zaman-ayrık sinyal \(s(n) = 4\cdot\left(\frac{1}{4}\right)^n \varepsilon(n) - 3\cdot\left(\frac{1}{2}\right)^n \varepsilon(n)\) için \(S(z)\)’yi tek bir rasyonel kesir olarak bulunuz; tüm kutupları, sıfırları ve yakınsama bölgesini (KB) belirleyiniz.<br />
  <strong>b)</strong> Verilen \(X(z) = \dfrac{1}{\left(1 - \frac{1}{5}z^{-1}\right)\left(1 - 3z^{-1}\right)}\) fonksiyonunun tüm kutup ve sıfırlarını (katlılıklarıyla birlikte!) bulunuz; olası 3 dairesel KB’yi yazınız ve yalnızca hangisi için DTFT’nin mevcut olduğunu gerekçelendiriniz.<br />
  <strong>c)</strong> \(Y(z) = 2z^3 - 5 + 7z^{-2}\) (\(0 < |z| < \infty\)) dönüşümüne karşılık gelen \(y(n)\) dizisini bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Önce iki terimi ayrı ayrı \(\frac{1}{1 - a z^{-1}}\) çiftiyle dönüştür, ayrı KB’lerin kesişimini al, sonra her iki kesri \(z\) ile genişletip ortak paydada topla! (b) Pay ve paydayı \(z^2\) ile çarpmayı unutma! (c) Her \(z^m\) kuvvetinde \(n = -m\) olduğunu yaz.</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(a^n\varepsilon(n) \leftrightarrow \frac{z}{z - a}\) (\(|z| > |a|\)). (b) Birim çember \(|z| = 1\), KB’nin kesin içindeyse DTFT vardır! (c) \(\delta(n - k) \leftrightarrow z^{-k}\) (yani \(z^{+3} = z^{-(-3)} \leftrightarrow \delta(n + 3)\)).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(S(z) = \frac{z(z - 5/4)}{(z - 1/4)(z - 1/2)}\), KB: \(|z| > \frac{1}{2}\), başlangıç değeri \(s(0) = 4 - 3 = 1 = \lim_{z\to\infty} S(z)\). (b) 2-katlı sıfır \(z_{\text{N1,2}} = 0\); DTFT yalnızca \(\frac{1}{5} < |z| < 3\) için var. (c) \(y(-3) = 2,\, y(0) = -5,\, y(2) = 7\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik 21)</summary>
    <div class="sol-body">
      <p><strong>a)</strong> İki kausal üstel terimi ayrı ayrı dönüştürelim:</p>
      \[ S(z) = \underbrace{\frac{4}{1 - \frac{1}{4}z^{-1}}}_{|z| > \frac{1}{4}} - \underbrace{\frac{3}{1 - \frac{1}{2}z^{-1}}}_{|z| > \frac{1}{2}} \]
      <p>Kesişim KB: \(\left\{|z| > \frac{1}{4}\right\} \cap \left\{|z| > \frac{1}{2}\right\} = \boxed{|z| > \frac{1}{2}}\). Şimdi pay-paydaları \(z\) ile çarpıp ortak payda alalım:</p>
      \[
      \begin{aligned}
      S(z) &= \frac{4z}{z - \frac{1}{4}} - \frac{3z}{z - \frac{1}{2}} = \frac{4z\left(z - \frac{1}{2}\right) - 3z\left(z - \frac{1}{4}\right)}{\left(z - \frac{1}{4}\right)\left(z - \frac{1}{2}\right)} \\
      &= \frac{4z^2 - 2z - 3z^2 + \frac{3}{4}z}{\left(z - \frac{1}{4}\right)\left(z - \frac{1}{2}\right)} = \frac{z^2 - \frac{5}{4}z}{\left(z - \frac{1}{4}\right)\left(z - \frac{1}{2}\right)} = \boxed{\frac{z\left(z - \frac{5}{4}\right)}{\left(z - \frac{1}{4}\right)\left(z - \frac{1}{2}\right)}}
      \end{aligned}
      \]
      <p><strong>Sıfırlar:</strong> \(z_{\text{N1}} = 0,\; z_{\text{N2}} = \frac{5}{4}\). &emsp; <strong>Kutuplar:</strong> \(z_{\text{P1}} = \frac{1}{4},\; z_{\text{P2}} = \frac{1}{2}\). &emsp; <strong>KB:</strong> \(|z| > \frac{1}{2}\).<br />
      <em>Kontrol (\(z = 1\)):</em> \(S(1) = \frac{1\cdot(-1/4)}{(3/4)(1/2)} = -\frac{2}{3}\); doğrudan seri: \(\frac{4}{3/4} - \frac{3}{1/2} = \frac{16}{3} - 6 = -\frac{2}{3}\) ✓!</p>

      <p><strong>b)</strong> Pay ve paydayı \(z^2\) ile çarpalım:</p>
      \[ X(z) = \frac{z^2}{\left(z - \frac{1}{5}\right)(z - 3)} \]
      <ul>
        <li><strong>Sıfırlar:</strong> \(z_{\text{N1,2}} = 0\) (2-katlı sıfır). <strong>Kutuplar:</strong> \(z_{\text{P1}} = \frac{1}{5},\; z_{\text{P2}} = 3\).</li>
        <li><strong>3 Olası KB:</strong> (1) Sağ yanlı \(x_1(n)\): \(|z| > 3\); (2) Sol yanlı \(x_2(n)\): \(|z| < \frac{1}{5}\); (3) Çift yanlı \(x_3(n)\): \(\frac{1}{5} < |z| < 3\).</li>
        <li><strong>DTFT Varlığı:</strong> Birim çember \(|z| = 1\) yalnızca \(\frac{1}{5} < 1 < 3\) koşulunu sağlayan <strong>çift yanlı \(x_3(n)\) (\(\text{KB}: \frac{1}{5} < |z| < 3\))</strong> içinde yer aldığından DTFT yalnızca bu KB için vardır ✓!</li>
      </ul>

      <p><strong>c)</strong> \(Y(z) = 2z^{-(-3)} - 5z^{0} + 7z^{-(2)}\) olduğundan terim terim ters dönüşüm:</p>
      \[ \boxed{y(n) = 2\,\delta(n + 3) - 5\,\delta(n) + 7\,\delta(n - 2)} \]
      <p><em>Kontrol (\(z = 1\)):</em> \(Y(1) = 2 - 5 + 7 = 4 = \sum y(n)\) ✓!</p>
    </div>
  </details>
</div>


<!-- ======================================================================
     SORU TİPİ 22: TERS z-DÖNÜŞÜMÜ (PBZ — 3 KB) & FARK DENKLEMİ / IIR BLOKLARI
     Aufgabe 4.17, 4.19, 4.20, 4.21 + Özgün Pratik Kartı 22
     ====================================================================== -->
<div class="rezept-box" id="st-22">
  <div class="rezept-title">🧪 SORU TİPİ 22 (Aufgabe 4.17, 4.19, 4.20, 4.21) — Çözüm Tarifi (Rezept): Ters z-Dönüşümü (PBZ — 3 Farklı KB) &amp; Fark Denklemi / IIR Blok Şemaları</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda rasyonel bir \(S(z)\) veya \(H(z)\)’den <strong>PBZ</strong> (<em>Partialbruchzerlegung</em> — Basit Kesirlere Ayırma) ile \(s(n)\)/\(h(n)\) bulma, aynı kesir için farklı <strong>KB</strong> (<em>Konvergenzbereich</em> — Yakınsama Bölgesi) aralıklarında ters dönüşüm yapma, paralel filtre devresi çizme, bir <strong>fark denkleminden</strong> (<span class="de-term" data-tr="Fark denklemi: Çıkış g(n) ile giriş s(n) ve gecikmeli değerleri arasındaki cebirsel bağıntı">Differenzengleichung</span>) veya <strong>IIR</strong> (<em>Infinite Impulse Response</em> — Sonsuz Dürtü Yanıtlı Filtre) blok şemasından \(H(z) = \frac{G(z)}{S(z)}\) türetip kausalite ve <strong>BIBO</strong> (<em>Bounded-Input Bounded-Output</em> — Sınırlı Girişe Sınırlı Çıkış) kararlılığı yargılama isteniyorsa bu 5 adımlı şablonu izle:</p>
  <ol>
    <li><strong>Fark Denkleminden veya Bloktan \(H(z)\) Çıkar:</strong>
      <ul>
        <li><em>Fark denkleminde:</em> Kaydırma teoremi (<span class="de-term" data-tr="Kaydırma teoremi: Zaman ekseninde k adım gecikme z-alanında z⁻ᵏ ile çarpmaya karşılık gelir">Verschiebungssatz</span>) gereği her \(g(n - k) \to z^{-k} G(z)\) ve \(s(n - m) \to z^{-m} S(z)\) yaz; \(G(z)\)’leri sola, \(S(z)\)’leri sağa toplayıp \(H(z) = \frac{G(z)}{S(z)}\) oranını çek!</li>
        <li><em>IIR blok şemasında:</em> Her gecikme bloğunun (\(\delta(n-1)\) veya \(z^{-1}\)) çıkışına ara bir harf (ör. \(W(z)\)) ver; her toplayıcı düğümde (\(\Sigma\)) giren okları toplayıp ara değişkeni yok et!</li>
      </ul>
    </li>
    <li><strong>Pozitif \(z\) Kuvvetlerine Çevir &amp; Kutup/Sıfırları Bul:</strong> \(H(z)\)’nin pay ve paydasını en büyük negatif üs \(z^m\) ile çarp; kutupları (\(z_{\text{P},i}\)), sıfırları (\(z_{\text{N},i}\)) ve ön kazanç sabitini (\(H_0\)) çıkar.</li>
    <li><strong>Kausalite ve BIBO Kararlılık Testi:</strong> Fiziksel (kausal) bir IIR filtrenin KB’si daima en dış kutbun dışıdır (\(|z| > \max_i |z_{\text{P},i}|\)). Bir <strong>kausal LSI</strong> (<em>Linear Shift-Invariant</em> — Doğrusal ve Kaydırmayla Değişmeyen) sistem ancak ve ancak <strong>tüm kutuplar birim çemberin kesin içindeyse (\(\max_i |z_{\text{P},i}| < 1\))</strong> kararlıdır! En az bir kutup \(|z_{\text{P}}| \ge 1\) bölgesindeyse sistem <strong>kararsızdır</strong>!</li>
    <li><strong>PBZ (Basit Kesirlere Ayırma) İçin En Temiz İki Yöntem:</strong>
      <ul>
        <li><em>Yöntem A (\(w = z^{-1}\) yerine koyma — 4.17):</em> Kesri \(\frac{A}{1 - z_{\text{P1}}w} + \frac{B}{1 - z_{\text{P2}}w}\) yaz, ortak payda eşitle ve \(w = 1/z_{\text{P1}}\), \(w = 1/z_{\text{P2}}\) koyarak \(A, B\)’yi doğrudan bul!</li>
        <li><em>Yöntem B (\(H(z)/z\) yöntemi — 4.21):</em> \(\frac{H(z)}{z} = \frac{a_1}{z - z_{\text{P1}}} + \frac{a_2}{z - z_{\text{P2}}}\) ayır, kapama kuralıyla (<span class="de-term" data-tr="Kapama kuralı: Basit kutup katsayısını bulmak için ilgili çarpanı kapatıp kutup değerini yerine koyma yöntemi">Zuhaltemethode</span>) \(a_1, a_2\)’yi tek satırda bul, sonra tekrar \(z\) ile çarp!</li>
      </ul>
    </li>
    <li><strong>Her Basit Kesir İçin KB Yönüne Bakarak Tablo 4.3’ten Ters Dönüşüm Al:</strong>
      <ul>
        <li>Eğer KB o kutbun <strong>dışındaysa</strong> (\(|z| > |z_{\text{P}}|\)) \(\implies\) <strong>Sağ yanlı:</strong> \(\;+a \cdot (z_{\text{P}})^n\,\varepsilon(n)\)</li>
        <li>Eğer KB o kutbun <strong>içindeyse</strong> (\(|z| < |z_{\text{P}}|\)) \(\implies\) <strong>Sol yanlı:</strong> \(\;-a \cdot (z_{\text{P}})^n\,\varepsilon(-n - 1)\) (<strong>eksi işaretini ve \(-n - 1\) kaymasını asla unutma!</strong>)</li>
      </ul>
    </li>
  </ol>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📋 Soru Tipi 22 Sembol ve Blok Elemanı Tablosu (Aufgabe 4.17, 4.19, 4.20, 4.21)</div>
      <div style="font-size:13px;color:var(--text-muted)">Fark denklemleri, IIR blok şemaları ve PBZ katsayılarında geçen tüm sembollerin tam tanımları</div>
    </div>
    <span class="page-ref">Sıfır Ön Bilgi • IIR &amp; PBZ</span>
  </div>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td>\(g(n),\, G(z)\)</td><td><em>Ausgangsfolge / z-Transformierte</em></td><td>LSI sisteminin zaman-ayrık çıkış dizisi ve \(z\)-dönüşümü</td><td>sinyal birimi</td></tr>
        <tr><td>\(h(n),\, H(z)\)</td><td><em>Impulsantwort / Übertragungsfunktion</em></td><td>\(s(n) = \delta(n)\) verildiğindeki dürtü yanıtı ve \(H(z) = \frac{G(z)}{S(z)}\)</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(H_0\)</td><td><em>Verstärkungsfaktor</em></td><td>\(H(z) = H_0 \frac{\prod(z - z_{\text{N},i})}{\prod(z - z_{\text{P},k})}\) biçimindeki sabit ön kazanç çarpanı</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(z^{-1}\) veya \(\delta(n - 1)\)</td><td><em>Verzögerungsglied (1 Takt)</em></td><td>Sinyali 1 ayrık adım geciktiren bellek elemanı (\(x(n) \mapsto x(n - 1)\))</td><td>operatör</td></tr>
        <tr><td>\(\Sigma\)</td><td><em>Summierstelle / Addierer</em></td><td>Giren tüm okları toplayan düğüm (işaret yazılmamışsa daima \(+\))</td><td>operatör</td></tr>
        <tr><td>\(a_0, a_1, a_2\)</td><td><em>Partialbruchkoeffizienten</em></td><td>PBZ açılımında sabit terim (\(a_0\)) ve her kutbun rezidü ağırlıkları</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(\varepsilon(-n - 1)\)</td><td><em>Gespiegelter &amp; verschobener Sprung</em></td><td>Yalnızca \(n \le -1\) negatif indekslerde \(1\), \(n \ge 0\)’da \(0\) olan sol yanlı basamak</td><td>boyutsuz (1)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.17 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-17">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.17 — PBZ ile Ters z-Dönüşümü (3 Farklı KB: Sağ, Çift &amp; Sol Yanlı) + Paralel IIR Üreteç Devresi</div>
    <span class="page-ref">PDF S. 24 (Kitap S. 18) • Çözüm PDF S. 67 (Kitap S. 61)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki <strong>z-Dönüşümü</strong> verilmektedir:</p>
    \[ S(z) = \frac{3 - \frac{5}{6}z^{-1}}{\left(1 - \frac{1}{4}z^{-1}\right)\left(1 - \frac{1}{3}z^{-1}\right)}, \qquad |z| > \frac{1}{3} \]
    <p><strong>a)</strong> <strong>PBZ</strong> (<span class="de-term" data-tr="Basit kesirlere ayırma: Rasyonel bir kesri tek kutuplu basit kesirlerin toplamına parçalama">Partialbruchzerlegung</span>) ve dönüşüm tablosu kullanarak \(s(n)\)’i belirleyiniz.<br />
    <strong>b)</strong> Yakınsama bölgesi şimdi \(\frac{1}{4} < |z| < \frac{1}{3}\) olsun. Yeni \(s(n)\) dizisini belirleyiniz.<br />
    <strong>c)</strong> Yakınsama bölgesi şimdi \(|z| < \frac{1}{4}\) olsun. Yeni \(s(n)\) dizisini belirleyiniz.<br />
    <strong>d)</strong> \(|z| > \frac{1}{3}\) yakınsama bölgesi için, girişine yalnızca bir birim darbe \(\delta(n)\) verildiğinde çıkışında \(s(n)\) üreten bir devre şeması (<span class="de-term" data-tr="Devre / blok şeması: Gecikme, çarpma ve toplayıcı bloklarından oluşan sayısal filtre yapısı">Schaltung</span>) çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki Ayrı Musluk (Kutup) — Her Biri Ya İleri Akar Ya Geri Akar!</div>
    <p>PBZ yaptıktan sonra \(S(z)\) iki bağımsız basit kesre ayrılır: biri \(\frac{1}{4}\) kutuplu, diğeri \(\frac{1}{3}\) kutuplu. Her kutbun kendisine ait bir "yarıçap kapısı" vardır. Verilen KB halkası o kutbun <strong>dışındaysa</strong> ilgili parça geleceğe doğru (sağ yanlı: \(+a^n\varepsilon(n)\)) akar; KB halkası o kutbun <strong>içindeyse</strong> ilgili parça geçmişe doğru (sol yanlı: \(-a^n\varepsilon(-n-1)\)) akar! Yani (a), (b) ve (c) şıklarında PBZ’yi <strong>sadece 1 kez</strong> yapıp her iki musluğun yönünü KB’ye göre açıp kapatıyoruz!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): w = z⁻¹ değişkeniyle PBZ (Basit Kesirlere Ayırma) işlemini satır satır yap">
      <p>İşlemleri görsel olarak çok temiz tutmak için geçici olarak \(w := z^{-1}\) kısaltmasını tanımlayalım. Payın \(w\) cinsinden derecesi \(1\), paydanın derecesi \(2\) olduğundan (\(1 < 2\), kesin basit kesir!) doğrudan iki basit kesrin toplamı şeklinde yazabiliriz:</p>
      \[ \frac{3 - \frac{5}{6}w}{\left(1 - \frac{1}{4}w\right)\left(1 - \frac{1}{3}w\right)} = \frac{A}{1 - \frac{1}{4}w} + \frac{B}{1 - \frac{1}{3}w} \]
      <p>Her iki tarafı ortak payda \(\left(1 - \frac{1}{4}w\right)\left(1 - \frac{1}{3}w\right)\) ile çarparak paydaları temizleyelim:</p>
      \[ 3 - \frac{5}{6}w = A\left(1 - \frac{1}{3}w\right) + B\left(1 - \frac{1}{4}w\right) \]
      <p><strong>\(A\)’yı bulmak için</strong> \(B\)’nin parantezini sıfırlayan \(1 - \frac{1}{4}w = 0 \implies w = 4\) değerini yerine koyalım:</p>
      \[
      \begin{aligned}
      3 - \frac{5}{6}\cdot 4 &= A\left(1 - \frac{4}{3}\right) + B\cdot 0 \\
      3 - \frac{20}{6} &= A\left(\frac{3}{3} - \frac{4}{3}\right) \\
      \frac{9}{3} - \frac{10}{3} &= A\left(-\frac{1}{3}\right) \\
      -\frac{1}{3} &= -\frac{1}{3}A \implies \text{iki tarafı } (-3) \text{ ile çarp} \implies \boxed{A = 1}
      \end{aligned}
      \]
      <p><strong>\(B\)’yi bulmak için</strong> \(A\)’nın parantezini sıfırlayan \(1 - \frac{1}{3}w = 0 \implies w = 3\) değerini yerine koyalım:</p>
      \[
      \begin{aligned}
      3 - \frac{5}{6}\cdot 3 &= A\cdot 0 + B\left(1 - \frac{3}{4}\right) \\
      3 - \frac{15}{6} &= B\left(\frac{4}{4} - \frac{3}{4}\right) \\
      \frac{6}{2} - \frac{5}{2} &= B\left(\frac{1}{4}\right) \\
      \frac{1}{2} &= \frac{1}{4}B \implies \text{iki tarafı } 4 \text{ ile çarp} \implies \boxed{B = 2}
      \end{aligned}
      \]
      <p><strong>Sağlama (Katsayı Karşılaştırması):</strong> Sabit terim: \(A + B = 1 + 2 = 3\) ✓! \(\;w\) katsayısı: \(-\frac{1}{3}A - \frac{1}{4}B = -\frac{1}{3} - \frac{2}{4} = -\frac{2}{6} - \frac{3}{6} = -\frac{5}{6}\) ✓! Şimdi \(w = z^{-1}\)’i geri yazalım:</p>
      \[ S(z) = \underbrace{\frac{1}{1 - \frac{1}{4}z^{-1}}}_{S_1(z)} + \underbrace{\frac{2}{1 - \frac{1}{3}z^{-1}}}_{S_2(z)}, \qquad \text{Kutuplar: } z_{\text{P1}} = \frac{1}{4},\; z_{\text{P2}} = \frac{1}{3} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İkinci dereceden paydayı iki tane birinci derece basit kesre (\(S_1(z)\) ve \(S_2(z)\)) ayırdık çünkü Tablo 4.3 yalnızca tek kutuplu \(\frac{1}{1 - a z^{-1}}\) yapılarını doğrudan zaman dizisine çevirir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a devam): KB = |z| > 1/3 için ters z-dönüşümü (Her iki parça sağ yanlı!)">
      <p>Verilen KB: \(|z| > \frac{1}{3}\). İki kutbu bu bölgeyle tek tek karşılaştıralım:</p>
      <ul>
        <li>\(S_1(z)\) (kutup \(z_{\text{P1}} = \frac{1}{4}\)): \(|z| > \frac{1}{3} \implies |z| > \frac{1}{4}\) (kutbun <strong>dışı</strong>) \(\implies\) sağ yanlı: \(\;s_1(n) = \left(\frac{1}{4}\right)^n \varepsilon(n)\).</li>
        <li>\(S_2(z)\) (kutup \(z_{\text{P2}} = \frac{1}{3}\)): \(|z| > \frac{1}{3}\) (kutbun <strong>dışı</strong>) \(\implies\) sağ yanlı: \(\;s_2(n) = 2\left(\frac{1}{3}\right)^n \varepsilon(n)\).</li>
      </ul>
      \[ \boxed{s(n) = s_1(n) + s_2(n) = \left(\frac{1}{4}\right)^n \varepsilon(n) + 2\left(\frac{1}{3}\right)^n \varepsilon(n), \qquad |z| > \frac{1}{3}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(|z| > \frac{1}{3}\) bölgesi hem \(\frac{1}{4}\) hem \(\frac{1}{3}\) kutup çemberlerinin dışında kaldığından her iki terim de sağ yanlı (kausal) tablo çiftiyle dönüştürüldü.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): KB = 1/4 < |z| < 1/3 için ters z-dönüşümü (Çift yanlı dizi!)">
      <p>PBZ değişmez (\(S(z) = S_1(z) + S_2(z)\)), yalnızca iki kutbun KB’ye göre konumu değişir:</p>
      <ul>
        <li>\(S_1(z)\) (kutup \(\frac{1}{4}\)): Verilen halkada \(|z| > \frac{1}{4}\) (kutbun <strong>dışı</strong>) \(\implies\) <strong>sağ yanlı</strong> (<span class="de-term" data-tr="Sağ yanlı">rechtsseitig</span>):
          \[ S_1(z),\; |z| > \frac{1}{4} \quad \overset{\mathcal{Z}}{\longleftrightarrow} \quad s_1(n) = \left(\frac{1}{4}\right)^n \varepsilon(n) \]
        </li>
        <li>\(S_2(z)\) (kutup \(\frac{1}{3}\)): Verilen halkada \(|z| < \frac{1}{3}\) (kutbun <strong>içi</strong>) \(\implies\) <strong>sol yanlı</strong> (<span class="de-term" data-tr="Sol yanlı">linksseitig</span> — başına eksi ve \(\varepsilon(-n-1)\) gelir!):
          \[ S_2(z),\; |z| < \frac{1}{3} \quad \overset{\mathcal{Z}}{\longleftrightarrow} \quad s_2(n) = -2\left(\frac{1}{3}\right)^n \varepsilon(-n - 1) \]
        </li>
      </ul>
      <p>İki parçayı toplayınca <strong>çift yanlı dizi</strong> (<span class="de-term" data-tr="Çift yanlı dizi">zweiseitige Folge</span>) elde edilir:</p>
      \[ \boxed{s(n) = \left(\frac{1}{4}\right)^n \varepsilon(n) - 2\left(\frac{1}{3}\right)^n \varepsilon(-n - 1), \qquad \frac{1}{4} < |z| < \frac{1}{3}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Halkada \(|z|\) değeri \(\frac{1}{4}\)’ten büyük ama \(\frac{1}{3}\)’ten küçük olduğu için ilk kutup sağa (\(n \ge 0\)), ikinci kutup sola (\(n \le -1\)) açıldı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): KB = |z| < 1/4 için ters z-dönüşümü (Her iki parça sol yanlı!)">
      <p>Verilen KB: \(|z| < \frac{1}{4}\). Bu disk hem \(\frac{1}{4}\) çemberinin hem de \(\frac{1}{3}\) çemberinin <strong>içindedir</strong> (\(|z| < \frac{1}{4} < \frac{1}{3}\)):</p>
      <ul>
        <li>\(S_1(z),\; |z| < \frac{1}{4} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; s_1(n) = -\left(\frac{1}{4}\right)^n \varepsilon(-n - 1)\) (sol yanlı)</li>
        <li>\(S_2(z),\; |z| < \frac{1}{3} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; s_2(n) = -2\left(\frac{1}{3}\right)^n \varepsilon(-n - 1)\) (sol yanlı)</li>
      </ul>
      <p>Toplam <strong>sol yanlı dizi</strong> (<span class="de-term" data-tr="Sol yanlı dizi">linksseitige Folge</span>):</p>
      \[ \boxed{s(n) = -\left(\frac{1}{4}\right)^n \varepsilon(-n - 1) - 2\left(\frac{1}{3}\right)^n \varepsilon(-n - 1) = -\left[\left(\frac{1}{4}\right)^n + 2\left(\frac{1}{3}\right)^n\right]\varepsilon(-n - 1), \qquad |z| < \frac{1}{4}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her iki kutup çemberinin de içinde kaldığımız için iki parça da negatif zaman tarafında (\(\varepsilon(-n - 1)\)) ve eksi işaretiyle ters dönüştürüldü.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (d): |z| > 1/3 için δ(n) girişinden s(n) üreten paralel IIR devresini kur">
      <p>Girişe \(\delta(n)\) verdiğimizde çıkışta \(s(n) = h(n)\) elde etmek demek, transfer fonksiyonu \(H(z) = S(z)\) olan bir <strong>LSI</strong> filtre tasarlamak demektir! PBZ toplamı bize doğrudan <strong>paralel bağlı iki 1. derece IIR kolu</strong> verir:</p>
      \[ H(z) = \underbrace{\frac{1}{1 - \frac{1}{4}z^{-1}}}_{H_1(z) \;\to\; s_1(n)} + \underbrace{2 \cdot \frac{1}{1 - \frac{1}{3}z^{-1}}}_{H_2(z) \;\to\; s_2(n)} \]
      <ul>
        <li><strong>Üst kol (\(s_1(n)\)):</strong> \(S_1(z)\left(1 - \frac{1}{4}z^{-1}\right) = 1 \implies s_1(n) = \delta(n) + \frac{1}{4}s_1(n - 1)\). Yani giriş \(\delta(n)\) bir toplayıcıya (\(\Sigma\)) girer; çıkış \(s_1(n)\) 1 adım geciktirilip (\(\delta(n-1)\) bloğu = \(z^{-1}\) bloğu!) \(\frac{1}{4}\) ile çarpılarak aynı \(\Sigma\)’ya geri beslenir.</li>
        <li><strong>Alt kol (\(s_2(n)\)):</strong> Önce \(x_2(n) = \delta(n) + \frac{1}{3}x_2(n - 1)\) üreten \(\frac{1}{3}\) geri beslemeli 1. derece IIR döngüsü kurulur (\(\delta(n-1)\) gecikme + \(\frac{1}{3}\) çarpıcı), ardından çıkışı \(2\) kazanç bloğundan geçirilerek \(s_2(n) = 2\left(\frac{1}{3}\right)^n\varepsilon(n)\) elde edilir.</li>
        <li><strong>Çıkış toplayıcısı:</strong> Üst koldan gelen \(s_1(n)\) ile alt koldan gelen \(s_2(n)\) son bir \(\Sigma\) düğümünde toplanıp \(s(n) = s_1(n) + s_2(n)\) üretilir!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ders kitabındaki \(\delta(n - 1)\) bloğunun dürtü yanıtı \(\delta(n - 1)\) olduğu için \(z\)-dönüşümünün tam olarak \(z^{-1}\) (1 adım gecikme) olduğunu gösterdik; PBZ’nin toplam formunu doğrudan paralel iki basit geri besleme döngüsüne çevirdik.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b1-svg-4-17" viewBox="0 0 820 290" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.17d Paralel IIR blok şeması ve 3 KB özeti">
      <defs>
        <marker id="u4b1-arr-text-17" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)"/>
        </marker>
        <marker id="u4b1-arr-blue-17" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="u4b1-arr-cyan-17" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cyan)"/>
        </marker>
      </defs>

      <!-- Left Panel: Parallel IIR Circuit (exact topology of PDF p. 67) -->
      <rect x="8" y="8" width="538" height="274" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="277" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">d) |z| &gt; 1/3 İçin Paralel IIR Üreteç Devresi (δ(n) → s(n))</text>

      <!-- Input δ(n) -->
      <text x="20" y="148" font-size="12" font-weight="800" fill="var(--text)">δ(n)</text>
      <circle cx="54" cy="144" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="58" y1="144" x2="82" y2="144" stroke="var(--text)" stroke-width="2"/>
      <circle cx="82" cy="144" r="3" fill="var(--text)"/>
      <!-- Split up to y=74 and down to y=198 -->
      <polyline points="82,144 82,74 114,74" fill="none" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u4b1-arr-blue-17)"/>
      <polyline points="82,144 82,198 114,198" fill="none" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#u4b1-arr-cyan-17)"/>

      <!-- UPPER BRANCH: s1(n) = (1/4)^n eps(n) -->
      <circle cx="132" cy="74" r="14" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="132" y="79" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">Σ</text>
      <line x1="146" y1="74" x2="462" y2="74" stroke="var(--rwth-blue)" stroke-width="2"/>
      <polyline points="462,74 462,126" fill="none" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u4b1-arr-blue-17)"/>
      <text x="412" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">s₁(n) = (1/4)ⁿε(n)</text>
      <!-- Upper feedback tap at x=330 -->
      <circle cx="330" cy="74" r="3.5" fill="var(--rwth-blue)"/>
      <polyline points="330,74 330,118 302,118" fill="none" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#u4b1-arr-blue-17)"/>
      <rect x="218" y="102" width="80" height="32" rx="6" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="258" y="117" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">δ(n−1)</text>
      <text x="258" y="129" text-anchor="middle" font-size="9" fill="var(--text-muted)">[z⁻¹]</text>
      <line x1="218" y1="118" x2="198" y2="118" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#u4b1-arr-blue-17)"/>
      <circle cx="178" cy="118" r="15" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="178" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">1/4</text>
      <polyline points="163,118 132,118 132,92" fill="none" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#u4b1-arr-blue-17)"/>

      <!-- LOWER BRANCH: s2(n) = 2*(1/3)^n eps(n) -->
      <circle cx="132" cy="198" r="14" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="132" y="203" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-cyan)">Σ</text>
      <line x1="146" y1="198" x2="365" y2="198" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#u4b1-arr-cyan-17)"/>
      <!-- Gain 2 AFTER tap (matching PDF p. 67) -->
      <circle cx="384" cy="198" r="15" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="384" y="203" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">2</text>
      <polyline points="399,198 462,198 462,162" fill="none" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#u4b1-arr-cyan-17)"/>
      <text x="434" y="216" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">s₂(n) = 2(1/3)ⁿε(n)</text>
      <!-- Lower feedback tap at x=330 (BEFORE gain 2!) -->
      <circle cx="330" cy="198" r="3.5" fill="var(--accent-cyan)"/>
      <polyline points="330,198 330,246 302,246" fill="none" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#u4b1-arr-cyan-17)"/>
      <rect x="218" y="230" width="80" height="32" rx="6" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="258" y="245" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">δ(n−1)</text>
      <text x="258" y="257" text-anchor="middle" font-size="9" fill="var(--text-muted)">[z⁻¹]</text>
      <line x1="218" y1="246" x2="198" y2="246" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#u4b1-arr-cyan-17)"/>
      <circle cx="178" cy="246" r="15" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="178" y="250" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">1/3</text>
      <polyline points="163,246 132,246 132,216" fill="none" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#u4b1-arr-cyan-17)"/>

      <!-- Output Summer -->
      <circle cx="462" cy="144" r="14" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2.4"/>
      <text x="462" y="149" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-green)">Σ</text>
      <line x1="476" y1="144" x2="504" y2="144" stroke="var(--text)" stroke-width="2"/>
      <circle cx="507" cy="144" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <text x="515" y="148" font-size="12" font-weight="800" fill="var(--accent-green)">s(n)</text>

      <!-- Right Panel: 3 ROC Flip Summary -->
      <rect x="558" y="8" width="254" height="274" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="685" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">a–c) KB Değişince Yönler Nasıl Döner?</text>
      <text x="685" y="48" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Kutuplar: z_P1 = 1/4   &lt;   z_P2 = 1/3</text>

      <rect x="572" y="60" width="226" height="62" rx="8" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.5"/>
      <text x="582" y="79" font-size="11" font-weight="800" fill="var(--accent-green)">a) |z| &gt; 1/3 (Kausal • Sağ Yanlı)</text>
      <text x="582" y="96" font-size="10.5" fill="var(--text)">• z_P1=1/4 dışı → +(1/4)ⁿ ε(n)</text>
      <text x="582" y="112" font-size="10.5" fill="var(--text)">• z_P2=1/3 dışı → +2(1/3)ⁿ ε(n)</text>

      <rect x="572" y="132" width="226" height="62" rx="8" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.5"/>
      <text x="582" y="151" font-size="11" font-weight="800" fill="var(--accent-amber)">b) 1/4 &lt; |z| &lt; 1/3 (Çift Yanlı)</text>
      <text x="582" y="168" font-size="10.5" fill="var(--text)">• z_P1=1/4 dışı → +(1/4)ⁿ ε(n)</text>
      <text x="582" y="184" font-size="10.5" font-weight="700" fill="var(--accent-red)">• z_P2=1/3 içi  → −2(1/3)ⁿ ε(−n−1)</text>

      <rect x="572" y="204" width="226" height="64" rx="8" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="1.5"/>
      <text x="582" y="223" font-size="11" font-weight="800" fill="var(--accent-red)">c) |z| &lt; 1/4 (Antikausal • Sol Yanlı)</text>
      <text x="582" y="240" font-size="10.5" font-weight="700" fill="var(--accent-red)">• z_P1=1/4 içi  → −(1/4)ⁿ ε(−n−1)</text>
      <text x="582" y="256" font-size="10.5" font-weight="700" fill="var(--accent-red)">• z_P2=1/3 içi  → −2(1/3)ⁿ ε(−n−1)</text>
    </svg>
    <div class="diagram-caption">Şekil 5 (Aufgabe 4.17): Solda \(|z| > \frac{1}{3}\) için paralel bağlı 2 adet 1. derece IIR döngüsünden oluşan üreteç devresi (Kitap S. 61); sağda aynı PBZ’nin 3 farklı KB’de ürettiği 3 zaman dizisi.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung) — İlk Değer &amp; Kararlılık</div>
    <p>1) <strong>(a) şıkkı için \(n = 0\) ve \(n = 1\) kontrolü:</strong> \(s(0) = 1 + 2 = 3\) ve \(s(1) = \frac{1}{4} + \frac{2}{3} = \frac{3 + 8}{12} = \frac{11}{12}\). Şimdi \(S(z)\)’yi uzun bölmeyle veya \(z \to \infty\) limiti ile kontrol edelim: \(\lim_{z\to\infty} S(z) = \frac{3}{1\cdot 1} = 3 = s(0)\) ✓! İkinci terim kontrolü: \(S(z) = \frac{3 - \frac{5}{6}z^{-1}}{1 - \frac{7}{12}z^{-1} + \frac{1}{12}z^{-2}} = 3 + \left(3\cdot\frac{7}{12} - \frac{5}{6}\right)z^{-1} + \dots = 3 + \left(\frac{21}{12} - \frac{10}{12}\right)z^{-1} = 3 + \frac{11}{12}z^{-1} + \dots \implies s(1) = \frac{11}{12}\) ✓!<br />
    2) <strong>Hangisinde DTFT vardır?</strong> Birim çember \(|z| = 1\) yalnızca (a) şıkkındaki \(|z| > \frac{1}{3}\) bölgesinin içindedir; (b) ve (c)’de \(n \to -\infty\) giderken \(3^{|n|}\) ve \(4^{|n|}\) sonsuza patladığı için DTFT yoktur!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Sol Yanlı Dönüşümde 2 Ölümcül Hata!</div>
    <p>1) Sol yanlı dönüşümde \(\varepsilon(-n)\) değil <strong>\(\varepsilon(-n - 1)\)</strong> yazılır! Çünkü \(n = 0\) noktası sağ yanlı seriye aittir; sol yanlı seri \(n = -1, -2, -3, \dots\) üzerinden gider.<br />
    2) Başındaki <strong>eksi işaretini (\(-\))</strong> unutma! \(\frac{2}{1 - \frac{1}{3}z^{-1}}\) (\(|z| < \frac{1}{3}\)) ifadesinin tersi \(+2\left(\frac{1}{3}\right)^n \varepsilon(-n-1)\) değil, <strong>\(-2\left(\frac{1}{3}\right)^n \varepsilon(-n-1)\)</strong> olur!<br />
    3) (d) şıkkında alt koldaki \(2\) kazanç bloğunu geri besleme döngüsünün <em>içine</em> koyma! Geri besleme kolu \(2\) bloğundan <strong>önce</strong> alınmalıdır, yoksa kutup \(\frac{1}{3}\) değil \(\frac{2}{3}\) olur!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.19 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-19">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.19 — Fark Denkleminden Transfer Fonksiyonu \(H(z)\), Kausalite &amp; Kararlılık Analizi</div>
    <span class="page-ref">PDF S. 24 (Kitap S. 18) • Çözüm PDF S. 68 (Kitap S. 62)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Bir sistemin fark denklemi (<span class="de-term" data-tr="Fark denklemi">Differenzengleichung</span>, krş. Aufgabe 4.12) aşağıdaki gibi verilmektedir:</p>
    \[ g(n) - 2\,g(n - 1) = s(n) + 2\,s(n - 2) \]
    <p><strong>a)</strong> <strong>z-Dönüşümü</strong> uygulayarak transfer fonksiyonu (<span class="de-term" data-tr="Transfer fonksiyonu: Çıkışın z-dönüşümünün girişin z-dönüşümüne oranı H(z) = G(z)/S(z)">Übertragungsfunktion</span>) \(H(z)\)’yi belirleyiniz.<br />
    <strong>b)</strong> \(z\)-düzlemindeki kutup ve sıfır konumlarına dayanarak sistemin <strong>kararlı</strong> (<span class="de-term" data-tr="Kararlı: Her sınırlı girişe sınırlı çıkış veren sistem (BIBO)">stabil</span>) ve <strong>nedensel</strong> (<span class="de-term" data-tr="Nedensel: Çıkış yalnızca şimdiki ve geçmiş girişlere bağlıdır; h(n)=0 (n&lt;0)">kausal</span>) olup olmadığını gerekçelendiriniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Bir Önceki Çıkışı Sürekli 2 ile Çarpan Bir Geri Besleme Patlar mı?</div>
    <p>Fark denklemini \(g(n) = 2\,g(n - 1) + s(n) + 2\,s(n - 2)\) biçiminde oku! Girişe sadece tek bir \(1\) darbesi verip sonra girişi kapatsan bile çıkış her saat vuruşunda önceki değerini <strong>2 ile çarpıyor</strong>: \(1 \to 2 \to 6 \to 12 \to 24 \to 48 \to \dots \to \infty\)! İşte bu fiziksel patlamanın \(z\)-düzlemindeki fotoğrafı, birim çemberin dışına taşan <strong>\(z_{\text{P2}} = 2\)</strong> kutbudur!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Fark denklemine doğrusallık ve kaydırma teoremini uygula">
      <p>Kaydırma teoremi (<span class="de-term" data-tr="Kaydırma teoremi">Verschiebungssatz</span>) gereği \(x(n - k) \;\overset{\mathcal{Z}}{\longleftrightarrow}\; z^{-k} X(z)\) yazarak eşitliğin her iki tarafının \(z\)-dönüşümünü alalım:</p>
      \[
      \begin{aligned}
      \mathcal{Z}\big\{g(n) - 2\,g(n - 1)\big\} &= \mathcal{Z}\big\{s(n) + 2\,s(n - 2)\big\} \\
      G(z) - 2\,G(z)\cdot z^{-1} &= S(z) + 2\,S(z)\cdot z^{-2}
      \end{aligned}
      \]
      <p>Sol tarafta \(G(z)\) ortak parantezine, sağ tarafta \(S(z)\) ortak parantezine alalım:</p>
      \[ G(z)\cdot\left(1 - 2z^{-1}\right) = S(z)\cdot\left(1 + 2z^{-2}\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Zaman bölgesindeki gecikmeli fark denklemini \(z\)-alanında sıradan bir cebirsel çarpma denklemine dönüştürdük; böylece \(G(z)/S(z)\) oranını tek hamlede çözebiliriz.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a devam): H(z) = G(z)/S(z) oranını çek ve pozitif z kuvvetlerine çevir">
      <p>Eşitliğin her iki tarafını \(S(z)\cdot\left(1 - 2z^{-1}\right)\) ifadesine bölelim:</p>
      \[ H(z) = \frac{G(z)}{S(z)} = \frac{1 + 2z^{-2}}{1 - 2z^{-1}} \]
      <p>En büyük negatif üs \(z^{-2}\) olduğu için payı ve paydayı \(z^2\) ile çarpalım (\(z^2 \cdot z^{-2} = 1\) ve \(z^2 \cdot z^{-1} = z\)):</p>
      \[
      \begin{aligned}
      H(z) &= \frac{\left(1 + 2z^{-2}\right)\cdot z^2}{\left(1 - 2z^{-1}\right)\cdot z^2} = \frac{z^2 + 2}{z^2 - 2z} = \boxed{\frac{z^2 + 2}{z(z - 2)}}
      \end{aligned}
      \]
      <p><strong>Yakınsama Bölgesi (Sağ yanlı / kausal sistem için):</strong> Kutuplar \(z_{\text{P1}} = 0\) ve \(z_{\text{P2}} = 2\) olduğundan kausal (sağ yanlı) dürtü yanıtı için KB en dış kutbun dışıdır: \(\boxed{|z| > 2}\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pay ve paydayı \(z^2\) ile genişleterek gizli \(z_{\text{P1}} = 0\) kutbunu ortaya çıkardık ve sağ yanlı (kausal) çalışma için KB’yi \(|z| > 2\) olarak belirledik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): Kutup ve sıfırları belirle, kausalite ve BIBO kararlılığını gerekçelendir">
      <p><strong>Kutuplar:</strong> Payda \(z(z - 2) = 0 \implies \boxed{z_{\text{P1}} = 0,\quad z_{\text{P2}} = 2}\).</p>
      <p><strong>Sıfırlar:</strong> Pay \(z^2 + 2 = 0 \implies z^2 = -2 \implies \boxed{z_{\text{N1,2}} = \pm j\sqrt{2}}\) (\(|z_{\text{N1,2}}| = \sqrt{2} \approx 1{,}414\)).</p>
      <p><strong>1) Kausalite (Nedensellik) Analizi:</strong> Fark denklemi \(g(n) = 2g(n - 1) + s(n) + 2s(n - 2)\) gelecekteki örnekleri (\(n + 1\) vb.) hiç kullanmadığından ve \(H(z)\)’nin pay derecesi (\(2\)) payda derecesini (\(2\)) aşmadığından (\(\lim_{z\to\infty} H(z) = 1 < \infty\), yani \(z = \infty \in \text{KB}\)) sistem <strong>KAUSALDIR (nedenseldir, sağ yanlı KB: \(|z| > 2\))</strong>.</p>
      <p><strong>2) Kararlılık (BIBO) Analizi:</strong> Doğrusal, zaman-ayrık <strong>kausal</strong> sistemler ancak ve ancak <strong>tüm kutupları birim çemberin (\(|z| = 1\)) kesin içinde yer alıyorsa</strong> (yani her \(i\) için \(|z_{\text{P},i}| < 1\) ve dolayısıyla \(|z| = 1 \in \text{KB}\)) kararlıdır!<br />
      Burada \(z_{\text{P2}} = 2\) kutbu için \(|z_{\text{P2}}| = 2 > 1\) (birim çemberin <strong>dışında</strong>!) olduğundan birim çember KB’ye dâhil değildir \(\implies\) <strong>Sistem KARARSIZDIR (<span class="de-term" data-tr="Kararsız">nicht stabil</span>)!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sıfırların (\(\pm j\sqrt{2}\)) birim çember dışında olmasının kararlılığı hiç etkilemediğini, kararlılığı bozan tek unsurun \(|z_{\text{P2}}| = 2 > 1\) kutbu olduğunu net biçimde ayırdık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b1-svg-4-19" viewBox="0 0 780 264" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.19 z-düzlemi kutup-sıfır diyagramı ve kausal kararsızlık ispatı">
      <defs>
        <marker id="u4b1-arr-muted-19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <rect x="8" y="8" width="764" height="248" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="260" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Aufgabe 4.19(b): H(z) = (z² + 2) / [z(z − 2)] — PN Diyagramı &amp; Kausal KB: |z| &gt; 2</text>

      <!-- Plot box [22..498, 42..244], origin=(220, 143), scale 1u=44px => r(1)=44, r(sqrt(2))=62, r(2)=88 -->
      <path d="M 22 42 H 498 V 244 H 22 Z M 132 143 A 88 88 0 1 0 308 143 A 88 88 0 1 0 132 143 Z" fill="var(--accent-red)" opacity="0.13" fill-rule="evenodd"/>
      <line x1="28" y1="143" x2="492" y2="143" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b1-arr-muted-19)"/>
      <line x1="220" y1="242" x2="220" y2="46" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b1-arr-muted-19)"/>

      <!-- Unit circle |z| = 1 (r=44) and ROC boundary |z| = 2 (r=88) -->
      <circle cx="220" cy="143" r="44" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <circle cx="220" cy="143" r="88" fill="none" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,4"/>

      <!-- Poles: z_P1=0 (220,143), z_P2=2 (308,143) -->
      <line x1="215" y1="138" x2="225" y2="148" stroke="var(--accent-red)" stroke-width="2.5"/>
      <line x1="225" y1="138" x2="215" y2="148" stroke="var(--accent-red)" stroke-width="2.5"/>
      <line x1="303" y1="138" x2="313" y2="148" stroke="var(--accent-red)" stroke-width="2.8"/>
      <line x1="313" y1="138" x2="303" y2="148" stroke="var(--accent-red)" stroke-width="2.8"/>

      <!-- Zeros: z_N1,2 = +-j sqrt(2) => y = 143 +- 62 (81, 205) -->
      <circle cx="220" cy="81" r="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <circle cx="220" cy="205" r="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.4"/>

      <!-- Labels -->
      <text x="230" y="84" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">+j√2</text>
      <text x="230" y="209" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−j√2</text>
      <text x="268" y="159" font-size="10" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="313" y="160" font-size="11" font-weight="800" fill="var(--accent-red)">z_P2 = 2</text>
      <text x="488" y="159" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">Re{z}</text>
      <text x="228" y="54" font-size="11" font-weight="800" fill="var(--text)">Im{z}</text>
      <text x="405" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">KB: |z| &gt; 2</text>
      <text x="405" y="92" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">(|z| = 1 dışarıda!)</text>

      <!-- Verdict Card -->
      <rect x="514" y="42" width="244" height="202" rx="10" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="1.6"/>
      <text x="636" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">Kararlılık &amp; Kausalite Kararı</text>
      <line x1="528" y1="75" x2="744" y2="75" stroke="var(--border)" stroke-width="1"/>
      <text x="530" y="98" font-size="11" font-weight="700" fill="var(--accent-red)">× Kutuplar: z_P1 = 0, z_P2 = 2</text>
      <text x="530" y="118" font-size="11" font-weight="700" fill="var(--rwth-blue)">○ Sıfırlar: z_N1,2 = ±j√2</text>
      <text x="530" y="145" font-size="11" font-weight="800" fill="var(--accent-green)">✓ Kausal (Sağ Yanlı): |z| &gt; 2</text>
      <text x="540" y="161" font-size="10" fill="var(--text-muted)">(z = ∞ KB içinde, h(n)=0, n&lt;0)</text>
      <text x="530" y="188" font-size="11.5" font-weight="800" fill="var(--accent-red)">✗ KARARSIZ (nicht stabil)!</text>
      <text x="540" y="205" font-size="10" fill="var(--text-muted)">Çünkü |z_P2| = 2 &gt; 1 (birim</text>
      <text x="540" y="220" font-size="10" fill="var(--text-muted)">çember |z| = 1 KB’nin dışındadır)</text>
    </svg>
    <div class="diagram-caption">Şekil 6 (Aufgabe 4.19): Kausal sistemin yakınsama bölgesi \(|z| > 2\) olduğundan birim çember (\(|z| = 1\)) kırmızı taralı bölgenin dışında kalır; dolayısıyla sistem <strong>kararsızdır</strong>.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung) — Aufgabe 4.12 ile Birebir Bağlantı!</div>
    <p>Kapitel 4A’da (Aufgabe 4.12) bu aynı fark denkleminin kausal dürtü yanıtını \(h(n) = 2^n\varepsilon(n) + 2\cdot 2^{n-2}\varepsilon(n - 2)\) bulmuştuk (\(h(0)=1, h(1)=2, h(2)=6, h(3)=12, h(4)=24, \dots\)). Bunu \(z\)-dönüşümüne sokarsak: \(\frac{1}{1 - 2z^{-1}} + \frac{2z^{-2}}{1 - 2z^{-1}} = \frac{1 + 2z^{-2}}{1 - 2z^{-1}} = \frac{z^2 + 2}{z(z - 2)}\) (\(|z| > 2\))! Hem \(h(n) \to \infty\) patlaması hem de \(H(z)\) formülü %100 uyuşuyor ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): "Sıfırlar Birim Çemberin Dışında, O Yüzden Kararsız!" Deme!</div>
    <p>Sıfırların (\(z_{\text{N1,2}} = \pm j\sqrt{2}\)) birim çember dışında olması sistemin <strong>kararlılığını bozmaz</strong> (yalnızca ters filtresinin kararlılığını etkiler!). Kararlılığı belirleyen tek şey <strong>kutupların</strong> (ve birim çemberin KB içindeki) konumudur! (Bonus not: Eğer kausal olmayan bir sistem kabul edilseydi \(0 < |z| < 2\) halkası birim çemberi içerdiğinden kararlı ama <em>kausal olmayan</em> bir çözüm olurdu — kausal sistemde ise hem kausal hem kararlı olması imkânsızdır.)</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.20 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-20">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.20 — 1. Derece IIR Blok Şeması: \(H(z)\), Kausal KB, Kararlılık &amp; Dürtü Yanıtı \(h(n) = 2^{n+1}\varepsilon(n)\)</div>
    <span class="page-ref">PDF S. 25 (Kitap S. 19) • Çözüm PDF S. 68 (Kitap S. 62)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki şekilde verilen <strong>IIR</strong> (<em>Infinite Impulse Response</em> — Sonsuz Dürtü Yanıtlı) filtre ele alınmaktadır (giriş \(s(n)\), toplayıcı \(\Sigma\), ileri kolda kazanç \(2\), çıkış \(g(n)\)’den \(z^{-1}\) gecikmesiyle toplayıcıya geri besleme):<br />
    <strong>a)</strong> \(H(z) = \frac{G(z)}{S(z)}\) transfer fonksiyonunu belirleyiniz ve filtrenin <strong>nedenselliğini</strong> (<span class="de-term" data-tr="Nedensellik">Kausalität</span>) dikkate alarak yakınsama bölgesini (KB) yazınız.<br />
    <strong>b)</strong> \(z\)-düzleminde <strong>PN</strong> (<em>Pol-Nullstellen-Diagramm</em> — Kutup-Sıfır Diyagramı) çiziniz ve KB’yi işaretleyiniz. Sistem <strong>kararlı</strong> (<span class="de-term" data-tr="Kararlı">stabil</span>) mıdır?<br />
    <strong>c)</strong> Filtrenin dürtü yanıtı (<span class="de-term" data-tr="Dürtü yanıtı: Girişe δ(n) verildiğinde elde edilen çıkış dizisi h(n)">Impulsantwort</span>) \(h(n)\)’i belirleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Çarpıcı 2 Hem Girişi Hem Geri Beslemeyi 2’ye Katlıyor!</div>
    <p>Şekle dikkatle bak: <code>2</code> kazanç bloğu toplayıcıdan <strong>sonra</strong> duruyor! Yani giriş \(s(n)\) ile gecikmiş çıkış \(g(n - 1)\) önce toplanıyor, sonra <strong>ikisi birden</strong> 2 ile çarpılarak yeni çıkış \(g(n)\) oluyor! Girişe \(n = 0\) anında \(1\) verdiğinde hemen \(2\) çıkar; bir sonraki adımda bu \(2\) geri dönüp tekrar \(2\) ile çarpılır ve \(4\) olur, sonra \(8, 16, 32, \dots\)! Çarpıcının yerini dikkatle okumak hem \(H_0 = 2\) kazancını hem de \(2^{n+1}\) sonucunu doğrudan açıklar.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Blok şemasını soldan sağa takip ederek z-alanı denklemini kur">
      <p>Bloktaki sinyalleri \(z\)-alanında adım adım izleyelim:</p>
      <ol>
        <li>Çıkış sinyali \(G(z)\), geri besleme kolundaki \(z^{-1}\) gecikme bloğundan geçince \(G(z)\cdot z^{-1}\) olur.</li>
        <li>Toplayıcı (\(\Sigma\)) düğümünde giriş \(S(z)\) ile geri besleme \(G(z)\cdot z^{-1}\) toplanır: \(\;S(z) + G(z)\cdot z^{-1}\).</li>
        <li>Bu toplam, \(2\) kazanç bloğundan geçerek çıkışı \(G(z)\) oluşturur:
          \[ \big[S(z) + G(z)\cdot z^{-1}\big] \cdot 2 = G(z) \]
        </li>
      </ol>
      <p>Parantezi açalım, \(G(z)\) içeren terimleri aynı tarafa toplayalım ve \(H(z) = \frac{G(z)}{S(z)}\) oranını çekelim:</p>
      \[
      \begin{aligned}
      2\,S(z) + 2\,z^{-1}\,G(z) &= G(z) \\
      2\,S(z) &= G(z) - 2\,z^{-1}\,G(z) \\
      2\,S(z) &= G(z)\cdot\left(1 - 2z^{-1}\right) \\
      H(z) = \frac{G(z)}{S(z)} &= \frac{2}{1 - 2z^{-1}}
      \end{aligned}
      \]
      <p>Pay ve paydayı \(z\) ile çarparak pozitif \(z\) kuvvetlerine geçelim:</p>
      \[ \boxed{H(z) = \frac{2z}{z - 2}} \]
      <p><strong>Kausal KB:</strong> Gerçekleşebilir (nedensel) IIR filtrenin dürtü yanıtı \(n < 0\) için \(h(n) = 0\) (sağ yanlı) olduğundan KB, tek kutbun (\(z_{\text{P}} = 2\)) dışındadır: \(\boxed{|z| > 2}\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Geri besleme kolunun \(2\) bloğundan <em>sonra</em> (yani doğrudan \(g(n)\)’den) alındığını ve toplayıcıya girdiğini denkleme birebir yansıttık; böylece hem paydaki \(2\) katsayısını hem de paydadaki \(-2z^{-1}\) terimini hatasız çıkardık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): Kutup, sıfır, H₀ katsayısı ve kararlılık yargısı">
      <p>\(H(z) = 2\cdot\dfrac{z}{z - 2}\) ifadesinden tüm PN diyagramı parametrelerini okuyalım:</p>
      <ul>
        <li><strong>Sabit Kazanç Faktörü:</strong> \(H_0 = 2\)</li>
        <li><strong>Sıfır Noktası:</strong> \(z = 0 \implies \boxed{z_{\text{N}} = 0}\) (orijinde \(\circ\))</li>
        <li><strong>Kutup Noktası:</strong> \(z - 2 = 0 \implies \boxed{z_{\text{P}} = 2}\) (\(+2\) noktasında \(\times\))</li>
        <li><strong>Yakınsama Bölgesi (Kausal):</strong> \(\boxed{|z| > 2}\) (yarıçapı \(2\) olan çemberin dışı)</li>
      </ul>
      <p><strong>Kararlılık Yargısı:</strong> Yakınsama bölgesi \(|z| > 2\) tamamen birim çemberin (\(|z| = 1\)) dışında kalmaktadır (eşdeğer olarak kutup \(z_{\text{P}} = 2\), birim çemberin dışındadır: \(|z_{\text{P}}| = 2 > 1\)). Dolayısıyla sistem <strong>KARARSIZDIR (<span class="de-term" data-tr="Kararsız">nicht stabil</span>)!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kausal KB’nin birim çemberi içermediğini hem cebirsel olarak (\(|z_{\text{P}}| = 2 > 1\)) hem geometrik olarak (\(|z| = 1 \notin \text{KB}\)) kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c): Tablo 4.3 ile dürtü yanıtı h(n)’i çıkar ve rekürsiyonla doğrula">
      <p>\(H(z)\)’yi sabit çarpan \(2\) dışarıda kalacak biçimde Tablo 4.3 formatında yazalım:</p>
      \[ H(z) = 2 \cdot \frac{1}{1 - 2z^{-1}}, \qquad |z| > 2 \]
      <p>Sağ yanlı temel çift \(\dfrac{1}{1 - a z^{-1}}\) (\(|z| > |a|\)) \(\overset{\mathcal{Z}}{\longleftrightarrow} a^n\,\varepsilon(n)\) kuralında \(a = 2\) yerleştirip doğrusallıkla \(2\) ile çarpalım:</p>
      \[ h(n) = 2 \cdot 2^n\,\varepsilon(n) = 2^1 \cdot 2^n\,\varepsilon(n) = \boxed{2^{n + 1}\,\varepsilon(n)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üslü sayılar kuralıyla (\(2^1 \cdot 2^n = 2^{n+1}\)) sonucu en sade kapalı biçime getirdik; \(n \to \infty\) giderken \(2^{n+1} \to \infty\) olması sistemin kararsızlığını zaman bölgesinde de doğruluyor!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b1-svg-4-20" viewBox="0 0 800 264" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.20 IIR blok şeması ve z-düzlemi PN diyagramı">
      <defs>
        <marker id="u4b1-arr-text-20" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)"/>
        </marker>
        <marker id="u4b1-arr-muted-20" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>

      <!-- Left Panel: IIR Block Diagram (matching PDF p. 19) -->
      <rect x="8" y="8" width="372" height="248" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="194" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">a) Verilen IIR Filtre Blok Şeması</text>

      <!-- Input s(n) -->
      <text x="24" y="109" font-size="12" font-weight="800" fill="var(--text)">s(n)</text>
      <circle cx="58" cy="105" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="62" y1="105" x2="96" y2="105" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b1-arr-text-20)"/>

      <!-- Summer Σ -->
      <circle cx="116" cy="105" r="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="116" y="110" text-anchor="middle" font-size="15" font-weight="800" fill="var(--rwth-blue)">Σ</text>
      <line x1="132" y1="105" x2="184" y2="105" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b1-arr-text-20)"/>

      <!-- Gain 2 -->
      <circle cx="206" cy="105" r="17" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2.2"/>
      <text x="206" y="110" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--accent-amber)">2</text>

      <!-- Output wire to g(n) -->
      <line x1="223" y1="105" x2="322" y2="105" stroke="var(--text)" stroke-width="2"/>
      <circle cx="325" cy="105" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <text x="334" y="109" font-size="12" font-weight="800" fill="var(--accent-green)">g(n)</text>

      <!-- Feedback loop through z^-1 -->
      <circle cx="278" cy="105" r="3.5" fill="var(--text)"/>
      <polyline points="278,105 278,174 244,174" fill="none" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b1-arr-text-20)"/>
      <rect x="174" y="156" width="66" height="36" rx="7" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="207" y="179" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">z⁻¹</text>
      <polyline points="174,174 116,174 116,125" fill="none" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b1-arr-text-20)"/>
      <text x="148" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">G(z)·z⁻¹</text>

      <!-- Formula box inside left panel -->
      <rect x="26" y="206" width="336" height="36" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
      <text x="194" y="229" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">[S(z) + G(z)z⁻¹] · 2 = G(z)  ⇒  H(z) = 2z / (z − 2)</text>

      <!-- Right Panel: z-plane PN & ROC (matching PDF p. 62) -->
      <rect x="392" y="8" width="400" height="248" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="592" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-red)">b) z-Düzlemi: PN Diyagramı &amp; Kausal KB (|z| &gt; 2)</text>

      <!-- Plot box [408..776, 40..236], origin=(566, 138), scale 1u=42px => r(1)=42, r(2)=84 -->
      <path d="M 408 40 H 776 V 236 H 408 Z M 482 138 A 84 84 0 1 0 650 138 A 84 84 0 1 0 482 138 Z" fill="var(--accent-red)" opacity="0.13" fill-rule="evenodd"/>
      <line x1="414" y1="138" x2="770" y2="138" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b1-arr-muted-20)"/>
      <line x1="566" y1="234" x2="566" y2="45" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b1-arr-muted-20)"/>

      <!-- Unit circle |z| = 1 (r=42) & ROC boundary |z| = 2 (r=84) -->
      <circle cx="566" cy="138" r="42" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <circle cx="566" cy="138" r="84" fill="none" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,4"/>

      <!-- Zero at 0 & Pole at 2 -->
      <circle cx="566" cy="138" r="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <line x1="645" y1="133" x2="655" y2="143" stroke="var(--accent-red)" stroke-width="2.8"/>
      <line x1="655" y1="133" x2="645" y2="143" stroke="var(--accent-red)" stroke-width="2.8"/>

      <!-- Labels -->
      <text x="424" y="64" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">H₀ = 2</text>
      <text x="612" y="153" font-size="10" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="655" y="154" font-size="11" font-weight="800" fill="var(--accent-red)">2</text>
      <text x="768" y="154" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">Re{z}</text>
      <text x="574" y="54" font-size="11" font-weight="800" fill="var(--text)">Im{z}</text>
      <text x="716" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">KB: |z| &gt; 2</text>
      <text x="716" y="92" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">KARARSIZ ✗</text>
      <text x="592" y="250" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Birim çember |z| = 1 KB’nin dışında ⇒ h(n) = 2^(n+1)ε(n) patlar!</text>
    </svg>
    <div class="diagram-caption">Şekil 7 (Aufgabe 4.20): Solda verilen 1. derece IIR blok şeması; sağda \(H_0 = 2\), sıfır \(z_{\text{N}} = 0\), kutup \(z_{\text{P}} = 2\) ve birim çemberi dışarıda bırakan kausal KB (\(|z| > 2\)).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung) — Adım Adım Rekürsiyon Doğrulaması!</div>
    <p>Fark denklemi \(g(n) = 2\big[s(n) + g(n - 1)\big]\). Girişe \(s(n) = \delta(n)\) verip başlangıçta sistemin boş olduğunu (\(h(n) = 0,\, n < 0\)) kullanarak ilk 4 örneği elle hesaplayalım:<br />
    • \(n = 0\): \(h(0) = 2\cdot[\delta(0) + h(-1)] = 2\cdot[1 + 0] = 2 = 2^{0+1}\) ✓<br />
    • \(n = 1\): \(h(1) = 2\cdot[0 + h(0)] = 2\cdot 2 = 4 = 2^{1+1}\) ✓<br />
    • \(n = 2\): \(h(2) = 2\cdot[0 + h(1)] = 2\cdot 4 = 8 = 2^{2+1}\) ✓<br />
    • \(n = 3\): \(h(3) = 2\cdot[0 + h(2)] = 2\cdot 8 = 16 = 2^{3+1}\) ✓! Kapalı formül \(2^{n+1}\varepsilon(n)\) birebir tutuyor!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(h(0) = 1\) Değil \(h(0) = 2\)!</div>
    <p>Çarpıcı \(2\) bloğu ileri kolda durduğu için \(n = 0\) anında giriş darbesi bile \(2\) ile çarpılır! Dolayısıyla cevap \(2^n\varepsilon(n)\) değil, <strong>\(2 \cdot 2^n\varepsilon(n) = 2^{n+1}\varepsilon(n)\)</strong> olur. Her zaman \(n = 0\) değerini blok şemasından doğrudan test et!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.21 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-21">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.21 — İç İçe 2-Gecikmeli Fibonacci IIR Filtresi: Altın Oran Kutupları, \(H(z)/z\) PBZ &amp; Dürtü Yanıtı \(h(n)\)</div>
    <span class="page-ref">PDF S. 25 (Kitap S. 19) • Çözüm PDF S. 68 (Kitap S. 62)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki şekilde verilen ikinci bir <strong>IIR</strong> filtre ele alınmaktadır (solda giriş toplayıcısı \(\Sigma\), çıkış \(g(n)\); sağda \(g(n)\)’yi kendi gecikmesiyle toplayan bir iç akümülatör döngüsü ve bu iç döngü çıkışını bir ikinci \(z^{-1}\) gecikmesiyle sol toplayıcıya geri besleyen dış döngü):<br />
    <strong>a)</strong> \(H(z) = \dfrac{G(z)}{S(z)}\) transfer fonksiyonunu belirleyiniz.<br />
    <strong>b)</strong> \(z\)-düzleminde <strong>PN</strong> diyagramını çiziniz ve yakınsama bölgesini (KB) işaretleyiniz.<br />
    <strong>c)</strong> \(H(z)\)’nin <strong>PBZ</strong>’sini (<em>Partialbruchzerlegung</em> — Basit Kesirlere Ayırma) yaparak ve RWTH Tablo 4.3’ü uygulayarak \(h(n)\) dürtü yanıtını belirleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Sayısal Devrenin İçinde Gizlenen Fibonacci Dizisi ve Altın Oran (\(\varphi \approx 1{,}618\))!</div>
    <p>Bu devre, RWTH ET3 Übung kitabının en zarif sorularından biridir! İki tane \(z^{-1}\) bellek hücresi ve iki toplayıcıyla kurulan bu küçük iç içe döngü, girişine tek bir \(\delta(n)\) darbesi verildiğinde çıkışta sırasıyla <strong>\(1,\; 0,\; 1,\; 1,\; 2,\; 3,\; 5,\; 8,\; 13, \dots\)</strong> — yani ünlü <strong>Fibonacci sayıları</strong>nı üretir! Her Fibonacci sayısı önceki ikisinin toplamı olduğu için büyüme oranı tam olarak <strong>Altın Oran</strong> (<span class="de-term" data-tr="Altın oran: φ = (1 + √5)/2 ≈ 1.6180 sayısı; Fibonacci dizisinin ardışık terimlerinin limit oranı">Goldener Schnitt</span>) \(\varphi = \frac{1 + \sqrt{5}}{2} \approx 1{,}618\) olur — işte \(z_{\text{P1}} \approx 1{,}618\) kutbu tam olarak bu büyüme çarpanıdır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Ara düğümü W(z) adlandır ve iç döngü ile dış döngü denklemlerini kur">
      <p>İki \(z^{-1}\) gecikme bloğunun tam ortasındaki düğüme (sağdaki \(z^{-1}\) bloğunun çıkışı) <strong>\(W(z)\)</strong> adını verelim. Şemadaki her iki toplayıcının tüm girişleri işaretsiz, yani <strong>pozitif (\(+\))</strong> toplamdır:</p>
      <p><strong>1) Sağdaki iç döngü denklemi:</strong> Sağdaki toplayıcıya (\(\Sigma\)) yukarıdan \(G(z)\), aşağıdan \(W(z)\) giriyor. Toplayıcı çıkışı \(G(z) + W(z)\) sağdaki \(z^{-1}\) bloğundan geçip \(W(z)\)’yi oluşturuyor:</p>
      \[
      \begin{aligned}
      W(z) &= z^{-1}\cdot\big[G(z) + W(z)\big] \\
      W(z) &= z^{-1}\,G(z) + z^{-1}\,W(z) \\
      W(z) - z^{-1}\,W(z) &= z^{-1}\,G(z) \\
      W(z)\cdot\left(1 - z^{-1}\right) &= z^{-1}\,G(z) \\
      W(z) &= \frac{z^{-1}}{1 - z^{-1}}\,G(z)
      \end{aligned}
      \]
      <p><strong>2) Soldaki dış döngü denklemi:</strong> \(W(z)\) sinyali soldaki \(z^{-1}\) bloğundan geçip \(z^{-1}\,W(z)\) olarak sol toplayıcıya (\(\Sigma\)) alttan girer ve \(S(z)\) ile toplanıp \(G(z)\)’yi oluşturur:</p>
      \[ G(z) = S(z) + z^{-1}\,W(z) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İç içe iki geri besleme döngüsünü kafadan tek satırda çözmeye çalışmak yerine orta düğüme \(W(z)\) etiketi verip iki basit doğrusal denklem yazdık; bu yöntem en karmaşık IIR şemalarında bile %100 güvenlidir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a devam): W(z)’yi yerine koy, ortak payda al ve H(z)’yi iki formda yaz">
      <p>1. denklemdeki \(W(z) = \frac{z^{-1}}{1 - z^{-1}}G(z)\) ifadesini 2. denkleme yerleştirelim:</p>
      \[
      \begin{aligned}
      G(z) &= S(z) + z^{-1}\cdot\frac{z^{-1}}{1 - z^{-1}}\,G(z) \\
      G(z) &= S(z) + \frac{z^{-2}}{1 - z^{-1}}\,G(z)
      \end{aligned}
      \]
      <p>\(G(z)\) terimini sola alıp ortak paranteze alalım ve parantez içinde ortak payda \(\left(1 - z^{-1}\right)\) oluşturalım:</p>
      \[
      \begin{aligned}
      G(z) - \frac{z^{-2}}{1 - z^{-1}}\,G(z) &= S(z) \\
      G(z)\cdot\left[1 - \frac{z^{-2}}{1 - z^{-1}}\right] &= S(z) \\
      G(z)\cdot\left[\frac{\left(1 - z^{-1}\right) - z^{-2}}{1 - z^{-1}}\right] &= S(z) \\
      G(z)\cdot\frac{1 - z^{-1} - z^{-2}}{1 - z^{-1}} &= S(z)
      \end{aligned}
      \]
      <p>Şimdi her iki tarafı \(S(z)\)’ye bölüp kesri ters çevirerek \(H(z) = \frac{G(z)}{S(z)}\) oranını bulalım, ardından pay ve paydayı \(z^2\) ile çarparak pozitif \(z\) formuna geçelim:</p>
      \[ \boxed{H(z) = \frac{G(z)}{S(z)} = \frac{1 - z^{-1}}{1 - z^{-1} - z^{-2}} = \frac{z^2\left(1 - z^{-1}\right)}{z^2\left(1 - z^{-1} - z^{-2}\right)} = \frac{z(z - 1)}{z^2 - z - 1}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ara değişken \(W(z)\)’yi tamamen yok edip hem PBZ için gereken \(z^{-1}\) formunu hem de kutup-sıfır okumak için gereken pozitif \(z\) formunu eksiksiz türettik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): Sıfırları, altın oran kutuplarını ve kausal KB’yi hesapla">
      <p><strong>1) Sıfırlar (<span class="de-term" data-tr="Sıfır noktaları">Nullstellen</span>):</strong> Pay \(z(z - 1) = 0 \implies \boxed{z_{\text{N1}} = 0,\quad z_{\text{N2}} = 1}\) (dikkat: \(z_{\text{N2}} = 1\) tam birim çember üzerinde — yani DC kazancı \(H(1) = 0\)!).</p>
      <p><strong>2) Kutuplar (<span class="de-term" data-tr="Kutup noktaları">Polstellen</span>):</strong> Payda \(z^2 - z - 1 = 0\). İkinci dereceden denklem formülünü \(a = 1,\, b = -1,\, c = -1\) ile satır satır uygulayalım:</p>
      \[
      \begin{aligned}
      z_{\text{P1,2}} &= \frac{-(-1) \pm \sqrt{(-1)^2 - 4\cdot 1 \cdot (-1)}}{2 \cdot 1} \\
      &= \frac{1 \pm \sqrt{1 + 4}}{2} = \frac{1 \pm \sqrt{5}}{2} = \boxed{\frac{1}{2} \pm \frac{1}{2}\sqrt{5}}
      \end{aligned}
      \]
      <p>Sayısal değerler (\(\sqrt{5} \approx 2{,}2361\)):</p>
      <ul>
        <li>\(z_{\text{P1}} = \dfrac{1 + \sqrt{5}}{2} \approx +1{,}6180\) (birim çemberin <strong>dışında!</strong>)</li>
        <li>\(z_{\text{P2}} = \dfrac{1 - \sqrt{5}}{2} \approx -0{,}6180\) (birim çemberin içinde)</li>
        <li>Sabit ön kazanç faktörü: \(H_0 = 1\).</li>
      </ul>
      <p><strong>3) Kausal Yakınsama Bölgesi &amp; Kararlılık:</strong> Fiziksel IIR filtre kausal olduğundan KB en büyük genlikli kutbun (\(|z_{\text{P1}}| \approx 1{,}618 > |z_{\text{P2}}| \approx 0{,}618\)) dışındadır:</p>
      \[ \boxed{\text{KB (kausal):}\quad |z| > z_{\text{P1}} = \frac{1}{2} + \frac{1}{2}\sqrt{5} \approx 1{,}618} \]
      <p>Birim çember \(|z| = 1\) bu bölgenin dışında kaldığı için filtre <strong>kararsızdır (nicht stabil)</strong>!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Diskriminantı \(1 - 4(-1) = 5\) şeklinde işaret hatasız açarak iki reel altın oran kutbunu bulduk ve en dış kutup yarıçapı \(z_{\text{P1}} \approx 1{,}618\)’i kausal KB sınırı olarak sabitledik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): PBZ şablonunu kur, a₀ = 0 olduğunu ispatla ve H(z)/z ile a₁, a₂’yi çıkar">
      <p>Kitap çözümündeki PBZ şablonunu (Tablo 4.3 uyumlu \(z^{-1}\) formu) yazalım:</p>
      \[ H(z) = a_0 + \frac{a_1}{1 - z_{\text{P1}}z^{-1}} + \frac{a_2}{1 - z_{\text{P2}}z^{-1}} \]
      <p><strong>1) Neden \(a_0 = 0\)?</strong> \(H(z) = \dfrac{1 - z^{-1}}{1 - z^{-1} - z^{-2}}\) kesrinde \(z^{-1}\) cinsinden payın derecesi (\(1\)), paydanın derecesinden (\(2\)) kesinlikle küçüktür! Başka bir deyişle \(z \to 0\) (yani \(z^{-1} \to \infty\)) limitini aldığımızda:</p>
      \[ a_0 = \lim_{z \to 0} H(z) = \lim_{z \to 0}\frac{z(z - 1)}{z^2 - z - 1} = \frac{0}{-1} = \boxed{0} \]
      <p><strong>2) \(a_1\) ve \(a_2\) için altın \(H(z)/z\) yöntemi:</strong> \(a_0 = 0\) koyup her basit kesrin pay-paydasını \(z\) ile çarpalım:</p>
      \[ H(z) = \frac{z(z - 1)}{(z - z_{\text{P1}})(z - z_{\text{P2}})} = \frac{a_1 z}{z - z_{\text{P1}}} + \frac{a_2 z}{z - z_{\text{P2}}} \]
      <p>Şimdi eşitliğin her iki tarafını \(z\)’ye bölelim (\(z \neq 0\)):</p>
      \[ \frac{H(z)}{z} = \frac{z - 1}{(z - z_{\text{P1}})(z - z_{\text{P2}})} = \frac{a_1}{z - z_{\text{P1}}} + \frac{a_2}{z - z_{\text{P2}}} \]
      <p>Artık kapama kuralıyla (<span class="de-term" data-tr="Kapama kuralı">Zuhaltemethode</span>) \(a_1\) ve \(a_2\) birer satırda ve sıfır karışıklıkla çıkar!</p>
      <ul>
        <li><strong>\(a_1\) için:</strong> İki tarafı \((z - z_{\text{P1}})\) ile çarp ve \(z = z_{\text{P1}}\) koy:
          \[ \boxed{a_1 = \left.\frac{z - 1}{z - z_{\text{P2}}}\right|_{z = z_{\text{P1}}} = \frac{z_{\text{P1}} - 1}{z_{\text{P1}} - z_{\text{P2}}}} \]
        </li>
        <li><strong>\(a_2\) için:</strong> İki tarafı \((z - z_{\text{P2}})\) ile çarp ve \(z = z_{\text{P2}}\) koy, sonra pay ve paydayı \((-1)\) ile çarparak paydaları \(z_{\text{P1}} - z_{\text{P2}}\) şeklinde eşitle:
          \[ \boxed{a_2 = \left.\frac{z - 1}{z - z_{\text{P1}}}\right|_{z = z_{\text{P2}}} = \frac{z_{\text{P2}} - 1}{z_{\text{P2}} - z_{\text{P1}}} = \frac{1 - z_{\text{P2}}}{z_{\text{P1}} - z_{\text{P2}}}} \]
        </li>
      </ul>
      <p><strong>Sayısal değerler (\(z_{\text{P1}} - z_{\text{P2}} = \sqrt{5}\)):</strong></p>
      \[
      \begin{aligned}
      a_1 &= \frac{\frac{1+\sqrt{5}}{2} - 1}{\sqrt{5}} = \frac{\sqrt{5} - 1}{2\sqrt{5}} = \frac{5 - \sqrt{5}}{10} \approx 0{,}2764 \\
      a_2 &= \frac{1 - \frac{1-\sqrt{5}}{2}}{\sqrt{5}} = \frac{1 + \sqrt{5}}{2\sqrt{5}} = \frac{5 + \sqrt{5}}{10} \approx 0{,}7236
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce \(H(z)/z\) yazarak paydaki ortak \(z\)’yi sadeleştirdik; böylece kesirli \(1/z_{\text{P}}\) değerleriyle boğuşmadan RWTH çözüm kitabındaki \(a_1 = \frac{z_{\text{P1}}-1}{z_{\text{P1}}-z_{\text{P2}}}\) ve \(a_2 = \frac{1-z_{\text{P2}}}{z_{\text{P1}}-z_{\text{P2}}}\) ifadelerine birebir ulaştık!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (c son): Tablo 4.3 ile ters z-dönüşümü al ve ilk 6 Fibonacci terimini doğrula!">
      <p>KB kausal (\(|z| > z_{\text{P1}}\)) olduğundan her iki kutbun da dışındayız; Tablo 4.3’ten \(\frac{1}{1 - z_{\text{P}}z^{-1}} \leftrightarrow (z_{\text{P}})^n \varepsilon(n)\) çiftini her iki terime uygularız:</p>
      \[ \boxed{h(n) = a_1\,(z_{\text{P1}})^n\,\varepsilon(n) + a_2\,(z_{\text{P2}})^n\,\varepsilon(n), \qquad |z| > z_{\text{P1}}} \]
      <p>Burada \(z_{\text{P1}} = \frac{1+\sqrt{5}}{2}\), \(z_{\text{P2}} = \frac{1-\sqrt{5}}{2}\), \(a_1 = \frac{5-\sqrt{5}}{10}\) ve \(a_2 = \frac{5+\sqrt{5}}{10}\)’dur. Bu kapalı formülün ilk 6 değerini (\(n = 0, 1, 2, 3, 4, 5\)) hem kapalı formülden hem de \(h(n) = h(n - 1) + h(n - 2) + \delta(n) - \delta(n - 1)\) fark denkleminden hesaplayalım:</p>
      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr><th>\(n\)</th><th>Kapalı Formül: \(a_1 z_{\text{P1}}^n + a_2 z_{\text{P2}}^n\)</th><th>Fark Denklemi / Blok Rekürsiyonu</th><th>Kesin Değer \(h(n)\)</th></tr>
          </thead>
          <tbody>
            <tr><td>\(0\)</td><td>\(0{,}2764(1) + 0{,}7236(1) = 1{,}0000\)</td><td>\(h(0) = \delta(0) = 1\)</td><td><strong>\(1\)</strong></td></tr>
            <tr><td>\(1\)</td><td>\(0{,}2764(1{,}6180) + 0{,}7236(-0{,}6180) = 0{,}4472 - 0{,}4472\)</td><td>\(h(1) = h(0) - \delta(0) = 1 - 1\)</td><td><strong>\(0\)</strong></td></tr>
            <tr><td>\(2\)</td><td>\(0{,}2764(2{,}6180) + 0{,}7236(0{,}3820) = 0{,}7236 + 0{,}2764\)</td><td>\(h(2) = h(1) + h(0) = 0 + 1\)</td><td><strong>\(1\)</strong></td></tr>
            <tr><td>\(3\)</td><td>\(0{,}2764(4{,}2361) + 0{,}7236(-0{,}2361) = 1{,}1708 - 0{,}1708\)</td><td>\(h(3) = h(2) + h(1) = 1 + 0\)</td><td><strong>\(1\)</strong></td></tr>
            <tr><td>\(4\)</td><td>\(0{,}2764(6{,}8541) + 0{,}7236(0{,}1459) = 1{,}8944 + 0{,}1056\)</td><td>\(h(4) = h(3) + h(2) = 1 + 1\)</td><td><strong>\(2\)</strong></td></tr>
            <tr><td>\(5\)</td><td>\(0{,}2764(11{,}0902) + 0{,}7236(-0{,}0902) = 3{,}0652 - 0{,}0652\)</td><td>\(h(5) = h(4) + h(3) = 2 + 1\)</td><td><strong>\(3\)</strong></td></tr>
          </tbody>
        </table>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İrrasyonel \(\sqrt{5}\)’li iki üstel terimin toplamının her tam sayı \(n\) adımında mucizevi biçimde tam sayı <strong>Fibonacci dizisi (\(1, 0, 1, 1, 2, 3, 5, 8, \dots\))</strong> verdiğini tablo üzerinde kanıtlayarak PBZ katsayılarımızın %100 doğru olduğunu doğruladık!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b1-svg-4-21" viewBox="0 0 820 282" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.21 iç içe 2-gecikmeli Fibonacci IIR blok şeması ve altın oran kutup-sıfır diyagramı">
      <defs>
        <marker id="u4b1-arr-text-21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)"/>
        </marker>
        <marker id="u4b1-arr-purple-21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-purple)"/>
        </marker>
        <marker id="u4b1-arr-muted-21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>

      <!-- Left Panel: Exact Nested-Loop IIR Block Diagram from PDF p. 19 -->
      <rect x="8" y="8" width="414" height="266" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="215" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">a) İç İçe 2-Gecikmeli Fibonacci IIR Blok Şeması</text>

      <!-- Input s(n) -> Left Summer Σ -->
      <text x="18" y="84" font-size="12" font-weight="800" fill="var(--text)">s(n)</text>
      <circle cx="50" cy="80" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="54" y1="80" x2="77" y2="80" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b1-arr-text-21)"/>

      <!-- Left Summer Σ at (96, 80) -->
      <circle cx="96" cy="80" r="15" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="96" y="85" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--rwth-blue)">Σ</text>

      <!-- Top wire straight right to output g(n) -->
      <line x1="111" y1="80" x2="376" y2="80" stroke="var(--text)" stroke-width="2"/>
      <circle cx="379" cy="80" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <text x="387" y="84" font-size="12" font-weight="800" fill="var(--accent-green)">g(n)</text>
      <text x="242" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">G(z)</text>

      <!-- Tap at (340, 80) going DOWN into top of Right Summer Σ at (340, 152) -->
      <circle cx="340" cy="80" r="3.5" fill="var(--text)"/>
      <line x1="340" y1="80" x2="340" y2="133" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b1-arr-text-21)"/>

      <!-- Right Summer Σ at (340, 152) -->
      <circle cx="340" cy="152" r="15" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="2.2"/>
      <text x="340" y="157" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--accent-purple)">Σ</text>

      <!-- Right Summer -> Left into Right z^-1 box [240..298, 134..170] -->
      <line x1="325" y1="152" x2="302" y2="152" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#u4b1-arr-purple-21)"/>
      <rect x="240" y="134" width="58" height="36" rx="7" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="2"/>
      <text x="269" y="157" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">z⁻¹</text>

      <!-- Output of Right z^-1 -> Junction W(z) at (214, 152) -->
      <line x1="240" y1="152" x2="188" y2="152" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#u4b1-arr-purple-21)"/>
      <circle cx="214" cy="152" r="3.5" fill="var(--accent-purple)"/>
      <text x="214" y="138" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">W(z)</text>

      <!-- Inner Feedback Loop: from W(z) (214,152) DOWN to y=206 -> RIGHT to x=340 -> UP into bottom of Right Σ (340,171) -->
      <polyline points="214,152 214,206 340,206 340,171" fill="none" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#u4b1-arr-purple-21)"/>
      <text x="278" y="200" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">İç döngü: W = z⁻¹(G + W)</text>

      <!-- Left z^-1 box [126..184, 134..170] -> Left to x=96 -> UP into bottom of Left Σ (96, 99) -->
      <rect x="126" y="134" width="58" height="36" rx="7" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="155" y="157" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">z⁻¹</text>
      <polyline points="126,152 96,152 96,99" fill="none" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b1-arr-text-21)"/>
      <text x="64" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">z⁻¹W(z)</text>

      <!-- Bottom formula summary in left panel -->
      <rect x="20" y="226" width="390" height="38" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
      <text x="215" y="242" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">H(z) = (1 − z⁻¹) / (1 − z⁻¹ − z⁻²) = z(z − 1) / (z² − z − 1)</text>
      <text x="215" y="257" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">Dürtü Yanıtı: h(0..5) = {1, 0, 1, 1, 2, 3, ...} (Fibonacci!)</text>

      <!-- Right Panel: z-plane PN & ROC (matching PDF p. 62) -->
      <rect x="434" y="8" width="378" height="266" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="623" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">b) z-Düzlemi: Altın Oran Kutupları &amp; KB</text>

      <!-- Plot box [448..798, 40..244], origin=(616, 142), scale 1u=46px:
           r(1)=46, r(z_P1=1.618)=74.4 (~74), z_P2=-0.618 => x=616-28=588, z_N2=1 => x=662, x(2)=708 -->
      <path d="M 448 40 H 798 V 244 H 448 Z M 542 142 A 74 74 0 1 0 690 142 A 74 74 0 1 0 542 142 Z" fill="var(--accent-red)" opacity="0.13" fill-rule="evenodd"/>
      <line x1="454" y1="142" x2="792" y2="142" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b1-arr-muted-21)"/>
      <line x1="616" y1="242" x2="616" y2="45" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b1-arr-muted-21)"/>

      <!-- Unit circle |z| = 1 (r=46) and ROC boundary |z| = z_P1 ≈ 1.618 (r=74) -->
      <circle cx="616" cy="142" r="46" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <circle cx="616" cy="142" r="74" fill="none" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,4"/>

      <!-- Zeros: z_N1 = 0 (616,142) and z_N2 = 1 (662,142) -->
      <circle cx="616" cy="142" r="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <circle cx="662" cy="142" r="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.4"/>

      <!-- Poles: z_P2 ≈ -0.618 (588,142) and z_P1 ≈ +1.618 (690,142) -->
      <line x1="583" y1="137" x2="593" y2="147" stroke="var(--accent-red)" stroke-width="2.5"/>
      <line x1="593" y1="137" x2="583" y2="147" stroke="var(--accent-red)" stroke-width="2.5"/>
      <line x1="685" y1="137" x2="695" y2="147" stroke="var(--accent-red)" stroke-width="2.8"/>
      <line x1="695" y1="137" x2="685" y2="147" stroke="var(--accent-red)" stroke-width="2.8"/>

      <!-- Tick at 2 (x=708) -->
      <line x1="708" y1="138" x2="708" y2="146" stroke="var(--text-muted)" stroke-width="1.3"/>

      <!-- Labels -->
      <text x="462" y="62" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">H₀ = 1</text>
      <text x="588" y="160" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">z_P2</text>
      <text x="584" y="172" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−0.62</text>
      <text x="662" y="160" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="692" y="131" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">z_P1≈1.62</text>
      <text x="713" y="159" font-size="9.5" fill="var(--text-muted)">2</text>
      <text x="790" y="158" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--text)">Re{z}</text>
      <text x="624" y="54" font-size="10.5" font-weight="800" fill="var(--text)">Im{z}</text>
      <text x="742" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">KB: |z| &gt; (1+√5)/2</text>
      <text x="742" y="87" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">|z|=1 dışarıda ⇒ KARARSIZ ✗</text>
      <text x="623" y="262" text-anchor="middle" font-size="10" fill="var(--text-muted)">z_N1=0, z_N2=1 (birim çemberde); z_P1 ≈ 1.618, z_P2 ≈ −0.618</text>
    </svg>
    <div class="diagram-caption">Şekil 8 (Aufgabe 4.21): Solda iç içe iki \(z^{-1}\) gecikmeli Fibonacci IIR devresi (Kitap S. 19); sağda \(H_0 = 1\), sıfırlar \(0, 1\) ve altın oran kutupları \(z_{\text{P1,2}} = \frac{1\pm\sqrt{5}}{2}\) ile kausal KB (\(|z| > z_{\text{P1}}\)).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung) — Vieta Özdeşlikleri &amp; Doğrudan Blok Simülasyonu!</div>
    <p>1) <strong>Vieta kontrolü:</strong> \(z_{\text{P1}} + z_{\text{P2}} = 1\) ve \(z_{\text{P1}}\cdot z_{\text{P2}} = -1\). Katsayı toplamımız \(a_1 + a_2 = \frac{(z_{\text{P1}} - 1) + (1 - z_{\text{P2}})}{z_{\text{P1}} - z_{\text{P2}}} = \frac{z_{\text{P1}} - z_{\text{P2}}}{z_{\text{P1}} - z_{\text{P2}}} = 1 = h(0)\) ✓!<br />
    2) <strong>\(n = 1\) sıfır kontrolü:</strong> \(a_1 z_{\text{P1}} + a_2 z_{\text{P2}} = \frac{z_{\text{P1}}^2 - z_{\text{P1}} + z_{\text{P2}} - z_{\text{P2}}^2}{z_{\text{P1}} - z_{\text{P2}}}\). Her iki kutup da \(z^2 - z = 1\) denklemini sağladığı için \(z_{\text{P1}}^2 - z_{\text{P1}} = 1\) ve \(z_{\text{P2}} - z_{\text{P2}}^2 = -1 \implies \frac{1 + (-1)}{\sqrt{5}} = 0 = h(1)\) ✓!<br />
    3) <strong>Blok şemasında zaman adımı testi:</strong> \(w(n) = g(n - 1) + w(n - 1)\) ve \(g(n) = \delta(n) + w(n - 1)\):<br />
    \(n = 0\): \(g(0) = 1,\, w(0) = 0\) • \(n = 1\): \(g(1) = 0,\, w(1) = 1\) • \(n = 2\): \(g(2) = 1,\, w(2) = 1\) • \(n = 3\): \(g(3) = 1,\, w(3) = 2\) • \(n = 4\): \(g(4) = 2,\, w(4) = 3\) • \(n = 5\): \(g(5) = 3,\, w(5) = 5\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(H(z)\)’ye Doğrudan PBZ Yapmaya Kalkma, Önce \(H(z)/z\) Yaz!</div>
    <p>Eğer \(\frac{z(z - 1)}{(z - z_{\text{P1}})(z - z_{\text{P2}})}\) ifadesini \(z\)’ye bölmeden doğrudan \(\frac{A}{z - z_{\text{P1}}} + \frac{B}{z - z_{\text{P2}}}\) diye ayırmaya kalkarsan pay derecesi (\(2\)) payda derecesine (\(2\)) eşit olduğu için polinom bölmesi (\(1 + \dots\)) yapman gerekir ve \(1 \leftrightarrow \delta(n)\) ile ek \(\frac{1}{z - z_{\text{P}}} \leftrightarrow z_{\text{P}}^{n-1}\varepsilon(n - 1)\) kaydırmalarıyla uğraşırsın! Oysa <strong>\(H(z)/z\)</strong> yöntemiyle ayırıp sonra \(z\) ile çarptığında tek hamlede Tablo 4.3 formatı \(\frac{a_1}{1 - z_{\text{P1}}z^{-1}} + \frac{a_2}{1 - z_{\text{P2}}z^{-1}}\) doğrudan karşına çıkar!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 22 -->
<div class="practice-card" id="st22-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 22 (Soru Tipi 22 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">PBZ (3 KB) • IIR Blok Şeması • Kararlılık &amp; h(n)</span>
  </div>
  <p>Aufgabe 4.17, 4.19, 4.20 ve 4.21’deki tüm çözüm tekniklerini yepyeni sayılarla kendi başına dene:<br />
  <strong>a)</strong> Verilen rasyonel \(z\)-dönüşümü
  \[ S(z) = \frac{5 - 2z^{-1}}{\left(1 - \frac{1}{2}z^{-1}\right)\left(1 - \frac{1}{4}z^{-1}\right)} \]
  için <strong>PBZ</strong> yapınız ve <strong>üç farklı KB</strong> için karşılık gelen \(s(n)\) dizilerini bulunuz: (i) \(|z| > \frac{1}{2}\), (ii) \(\frac{1}{4} < |z| < \frac{1}{2}\), (iii) \(|z| < \frac{1}{4}\).<br />
  <strong>b)</strong> Bir kausal IIR filtrede giriş \(S(z)\) bir toplayıcıya (\(\Sigma\)) giriyor; çıkış \(G(z)\) önce \(z^{-1}\) gecikmesinden, ardından \(\frac{1}{2}\) çarpıcısından geçip toplayıcıya pozitif geri besleniyor ve toplayıcının çıkışı \(3\) kazanç bloğundan geçerek \(G(z)\)’yi oluşturuyor (yani \(\big[S(z) + \frac{1}{2}G(z)z^{-1}\big]\cdot 3 = G(z)\)).<br />
  &emsp;1) Transfer fonksiyonu \(H(z) = \frac{G(z)}{S(z)}\) ve kausal KB’yi bulunuz.<br />
  &emsp;2) Kutup-sıfır konumlarına bakarak sistemin <strong>kararlı</strong> olup olmadığını gerekçelendiriniz.<br />
  &emsp;3) Dürtü yanıtı \(h(n)\)’i bulup ilk 3 değeri (\(h(0), h(1), h(2)\)) rekürsiyonla doğrulayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(w = z^{-1}\) yaz, \(\frac{A}{1 - \frac{1}{2}w} + \frac{B}{1 - \frac{1}{4}w}\) kur; \(A\) için \(w = 2\), \(B\) için \(w = 4\) koy! (b) Verilen blok denkleminde parantezi aç, \(G(z)\) terimlerini sağ tarafa topla ve \(\frac{G(z)}{S(z)}\) oranını çek.</div>
  <div class="hint-panel" data-hint-panel="2">(a) Kutup dışındaki KB \(\to +a^n\varepsilon(n)\); kutup içindeki KB \(\to -a^n\varepsilon(-n - 1)\). (b) Kausal IIR filtrenin kararlı olması için \(|z_{\text{P}}| < 1\) (tüm kutuplar birim çemberin içinde) şartı aranır!</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) PBZ katsayıları \(A = 2\) (kutup \(\frac{1}{2}\)), \(B = 3\) (kutup \(\frac{1}{4}\)); kontrol \(A + B = 5\). (b) \(H(z) = \frac{3z}{z - 3/2}\), kutup \(z_{\text{P}} = \frac{3}{2} = 1{,}5 > 1 \implies\) kararsız; \(h(0) = 3,\, h(1) = 4{,}5,\, h(2) = 6{,}75\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik 22)</summary>
    <div class="sol-body">
      <p><strong>a) PBZ (\(w = z^{-1}\)):</strong></p>
      \[ \frac{5 - 2w}{\left(1 - \frac{1}{2}w\right)\left(1 - \frac{1}{4}w\right)} = \frac{A}{1 - \frac{1}{2}w} + \frac{B}{1 - \frac{1}{4}w} \implies 5 - 2w = A\left(1 - \frac{1}{4}w\right) + B\left(1 - \frac{1}{2}w\right) \]
      <ul>
        <li>\(w = 2\) koy (\(1 - \frac{1}{2}w = 0\)): \(\;5 - 4 = A\left(1 - \frac{1}{2}\right) \implies 1 = \frac{1}{2}A \implies \boxed{A = 2}\).</li>
        <li>\(w = 4\) koy (\(1 - \frac{1}{4}w = 0\)): \(\;5 - 8 = B\left(1 - 2\right) \implies -3 = -B \implies \boxed{B = 3}\).</li>
      </ul>
      <p>Sağlama: \(2\left(1 - \frac{1}{4}w\right) + 3\left(1 - \frac{1}{2}w\right) = 5 - \left(\frac{1}{2} + \frac{3}{2}\right)w = 5 - 2w\) ✓! Böylece:</p>
      \[ S(z) = \frac{2}{1 - \frac{1}{2}z^{-1}} + \frac{3}{1 - \frac{1}{4}z^{-1}}, \qquad z_{\text{P1}} = \frac{1}{2},\; z_{\text{P2}} = \frac{1}{4} \]
      <ul>
        <li><strong>(i) \(|z| > \frac{1}{2}\) (İki kutbun da dışı — sağ yanlı):</strong>
          \[ \boxed{s(n) = 2\left(\frac{1}{2}\right)^n \varepsilon(n) + 3\left(\frac{1}{4}\right)^n \varepsilon(n)} \]
        </li>
        <li><strong>(ii) \(\frac{1}{4} < |z| < \frac{1}{2}\) (\(\frac{1}{4}\)’ün dışı, \(\frac{1}{2}\)’nin içi — çift yanlı):</strong>
          \[ \boxed{s(n) = -2\left(\frac{1}{2}\right)^n \varepsilon(-n - 1) + 3\left(\frac{1}{4}\right)^n \varepsilon(n)} \]
        </li>
        <li><strong>(iii) \(|z| < \frac{1}{4}\) (İki kutbun da içi — sol yanlı):</strong>
          \[ \boxed{s(n) = -2\left(\frac{1}{2}\right)^n \varepsilon(-n - 1) - 3\left(\frac{1}{4}\right)^n \varepsilon(-n - 1)} \]
        </li>
      </ul>

      <p><strong>b) Kausal IIR Filtre Analizi:</strong></p>
      <p>1) Blok denkleminde parantezi açalım:</p>
      \[
      \begin{aligned}
      \left[S(z) + \frac{1}{2}G(z)z^{-1}\right]\cdot 3 &= G(z) \\
      3\,S(z) + \frac{3}{2}z^{-1}\,G(z) &= G(z) \\
      3\,S(z) &= G(z)\left(1 - \frac{3}{2}z^{-1}\right) \\
      \boxed{H(z) = \frac{G(z)}{S(z)} = \frac{3}{1 - \frac{3}{2}z^{-1}} = \frac{3z}{z - \frac{3}{2}}}, &\qquad \boxed{\text{KB (kausal): } |z| > \frac{3}{2}}
      \end{aligned}
      \]
      <p>2) <strong>PN &amp; Kararlılık:</strong> Sıfır \(z_{\text{N}} = 0\), kutup \(z_{\text{P}} = \frac{3}{2} = 1{,}5\), kazanç \(H_0 = 3\). Kausal sistemin tek kutbu birim çemberin dışında (\(|z_{\text{P}}| = 1{,}5 > 1\), yani \(|z| = 1 \notin \text{KB}\)) olduğundan sistem <strong>KARARSIZDIR (nicht stabil)</strong>!</p>
      <p>3) <strong>Dürtü Yanıtı:</strong> Tablo 4.3’ten \(a = \frac{3}{2}\) ile:</p>
      \[ \boxed{h(n) = 3\cdot\left(\frac{3}{2}\right)^n \varepsilon(n)} \]
      <p><em>Rekürsiyon doğrulaması (\(g(n) = 3s(n) + \frac{3}{2}g(n - 1)\)):</em> \(h(0) = 3(1) + 0 = 3\); \(\;h(1) = 0 + \frac{3}{2}(3) = \frac{9}{2} = 4{,}5\); \(\;h(2) = \frac{3}{2}(4{,}5) = \frac{27}{4} = 6{,}75 = 3\cdot(1{,}5)^2\) ✓!</p>
    </div>
  </details>
</div>

<!-- ======================================================================
     SORU TİPİ 23: AUFGABE 4.22, 4.23, 4.24
     z-Alanında Dekonvolüsyon, Basamak -> Dürtü Yanıtı & Kausal Ters Filtre
     ====================================================================== -->
<div class="rezept-box" id="st-23">
  <div class="rezept-title">🧪 SORU TİPİ 23 (Aufgabe 4.22, 4.23, 4.24) — Çözüm Tarifi (Rezept): z-Alanında Dekonvolüsyon, Basamak→Dürtü Yanıtı &amp; Kausal Ters Filtre</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda iki ayrık sistemin seri bağlantısı (<span class="de-term" data-tr="Kaskad / seri bağlantı — bir sistemin çıkışının doğrudan ikinci sistemin girişine verildiği düzenek">Kettenschaltung</span>) verilir ve bilinmeyen ikinci blok \(h_2(n)\) sorulur (\(h_3(n) = h_1(n) * h_2(n)\)); <em>veya</em> sistemin <span class="de-term" data-tr="Basamak yanıtı — girişe birim basamak ε(n) verildiğinde sistemin ürettiği çıkış dizisi">Sprungantwort</span> \(g_{\varepsilon}(n)\) dizisi verilip <span class="de-term" data-tr="Dürtü yanıtı — girişe birim darbe δ(n) verildiğinde sistemin ürettiği çıkış dizisi">Impulsantwort</span> \(h_1(n)\) istenir; <em>veya</em> bir bozucu sistemi telafi eden <span class="de-term" data-tr="Ters sistem / eşitleyici — H₁(z)·H₂(z) = z^(−n₀) şartıyla girişi yalnızca saf gecikmeyle geri kurtaran filtre">inverses System</span> \(H_2(z)\) ve fiziksel gerçeklenebilirlik (<span class="de-term" data-tr="Nedensellik — sistemin gelecekteki giriş değerlerine ihtiyaç duymaması, yani n &lt; 0 için h(n) = 0 şartı">Kausalität</span>) için en küçük gecikme \(n_0\) sorulur.</p>
  <ol>
    <li><strong>Konvolüsyonu Çarpmaya Çevir (Faltungssatz):</strong> Zaman bölgesindeki zorlu ters konvolüsyon (<span class="de-term" data-tr="Dekonvolüsyon / ters konvolüsyon — bilinen çıktı ve bir bloktan diğer bilinmeyen bloğu bulma işlemi">Entfaltung</span>) yerine derhal <strong>z-Transformation</strong> uygula: \(h_3(n) = h_1(n)*h_2(n) \iff H_3(z) = H_1(z)\cdot H_2(z) \implies H_2(z) = \dfrac{H_3(z)}{H_1(z)}\).</li>
    <li><strong>Basamak Yanıtından Dürtü Yanıtına Altın Köprü:</strong> Birim basamak \(\varepsilon(n) \fcorr \dfrac{1}{1 - z^{-1}}\) (\(|z| > 1\)) ile sistemin çarpımı \(G_{\varepsilon}(z) = \dfrac{1}{1 - z^{-1}}\cdot H_1(z)\) verir. Her iki tarafı \((1 - z^{-1})\) ile çarp: \(H_1(z) = G_{\varepsilon}(z)\cdot(1 - z^{-1})\). Zaman bölgesinde bu, basitçe <strong>birinci geri fark</strong> demektir: \(h_1(n) = g_{\varepsilon}(n) - g_{\varepsilon}(n-1)\)!</li>
    <li><strong>Polinom Bölmesi &amp; Kutup-Sıfır (PN) Analizi:</strong> Sonlu <strong>FIR</strong> (<em>Finite Impulse Response</em> — Sonlu Dürtü Yanıtlı Filtre) dizilerinde \(H(z)\) negatif \(z\) üslerinden oluşan bir polinomdur; \(z^N\) ile genişleterek rasyonel kesre getir, kutupları (payda \(=0\)) ve sıfırları (pay \(=0\)) çıkar, <strong>KB / ROC</strong> (<em>Konvergenzbereich / Region of Convergence</em> — Yakınsama Bölgesi) belirle.</li>
    <li><strong>Kausal Ters Filtre &amp; Minimum Gecikme \(n_0\):</strong> \(H_1(z)\cdot H_2(z) \stackrel{!}{=} z^{-n_0}\) denkleminden \(H_2(z)\)'yi çek ve ters z-dönüşümle \(h_2(n)\)'yi açıkça basitleştir. Eğer içinde \(z^{+k}\) (yani \(\delta(n+k)\) gibi geleceğe bakan terim!) kalıyorsa, tüm terimler \(n \ge 0\) bölgesine taşınana kadar en küçük tam sayı \(n_0 \ge k\) seçilir.</li>
    <li><strong>Donanım Gerçeklemesi &amp; Doğrulama:</strong> Sadeleştirilmiş \(h_2(n)\) içindeki \(\delta(n)\) doğrudan kazanç kolu, \(\varepsilon(n)\) bir \(z^{-1}\) pozitif geri beslemeli akümülatör, \(\delta(n-k)\) ise \(k\) adet \(z^{-1}\) gecikme bloğu olarak çizilir. Son olarak ilk 4 indeks (\(n = 0,1,2,3\)) için doğrudan zaman konvolüsyonuyla sonucu kontrol et!</li>
  </ol>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>LSI</strong></td><td><em>Linear Shift-Invariant / Linear Verschiebungsinvariant</em></td><td>Doğrusal ve kaydırmayla değişmeyen ayrık zamanlı sistem</td><td>sistem sınıfı</td></tr>
        <tr><td><strong>FIR / IIR</strong></td><td><em>Finite / Infinite Impulse Response</em></td><td>Sonlu / Sonsuz uzunluklu dürtü yanıtlı ayrık filtre</td><td>filtre türü</td></tr>
        <tr><td><strong>PN</strong></td><td><em>Pol-Nullstellen-Diagramm</em></td><td>Kompleks \(z\)-düzleminde kutup (\(\times\)) ve sıfır (\(\circ\)) diyagramı</td><td>şema</td></tr>
        <tr><td><strong>BIBO</strong></td><td><em>Bounded-Input Bounded-Output</em></td><td>Her sınırlı girişe sınırlı çıkış veren sistem kararlılığı (\(|z|=1 \in \text{KB}\))</td><td>özellik</td></tr>
        <tr><td>\(g_{\varepsilon}(n),\, G_{\varepsilon}(z)\)</td><td><em>Sprungantwort / z-Transformierte der Sprungantwort</em></td><td>Sistemin \(\varepsilon(n)\) basamak girişine verdiği yanıt ve \(z\)-dönüşümü</td><td>sinyal birimi</td></tr>
        <tr><td>\(n_0 \in \mathbb{Z}_{\ge 0}\)</td><td><em>Zeitverzögerung (Systemlaufzeit)</em></td><td>Ters filtrenin kausal olması için izin verilen tam sayı adım gecikmesi</td><td>boyutsuz (örnek)</td></tr>
        <tr><td>\(H_0\)</td><td><em>Verstärkungsfaktor (Leitkoeffizient)</em></td><td>Kutup-sıfır çarpanlı formdaki sabit kazanç katsayısı</td><td>boyutsuz (1)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.22 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-22">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.22 — Grafikten Dizi Okuma, PN-Diyagramı &amp; z-Alanında Dekonvolüsyon \(h_3 = h_1 * h_2\)</div>
    <span class="page-ref">PDF S. 25 (Kitap S. 19) • Çözüm PDF S. 69 (Kitap S. 63)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki grafiklerde verilen zaman-ayrık dürtü yanıtları \(h_1(n)\) ve \(h_3(n)\) bilinmektedir:</p>
    <ul>
      <li>\(h_1(n)\): \(n = 0, 1, 2\) anlarında değeri \(1\), diğer tüm tam sayılarda \(0\).</li>
      <li>\(h_3(n)\): \(n = 1\)’de \(1\), \(n = 2\)’de \(2\), \(n = 3\)’te \(3\), \(n = 4\)’te \(2\), \(n = 5\)’te \(1\); diğer tüm tam sayılarda \(0\).</li>
    </ul>
    <p>\(h_3(n) = h_1(n) * h_2(n)\) şartını sağlayan \(h_2(n)\) dizisi aranmaktadır.<br />
    <strong>a)</strong> Önce \(H_1(z)\) transfer fonksiyonunu ve <strong>KB</strong> (<em>Konvergenzbereich</em> — Yakınsama Bölgesi) aralığını belirleyiniz.<br />
    <strong>b)</strong> \(H_1(z)\) için <strong>PN</strong> (<em>Pol-Nullstellen-Diagramm</em> — Kutup-Sıfır Diyagramı) çiziniz ve yakınsama bölgesini tarayarak işaretleyiniz.<br />
    <strong>c)</strong> <strong>z-Transformation</strong>’ın konvolüsyon özelliğinden yararlanarak \(h_2(n)\) dizisini bulunuz. \(H_2(z)\) fonksiyonunun yakınsama bölgesi nedir?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Çarpım Sonucundan Kayıp Çarpanı Bulmak!</div>
    <p>Elinde iki sayı var: \(3 \times ? = 15\). Kayıp sayıyı bulmak için \(15 / 3 = 5\) diye bölersin. Zaman bölgesinde \(h_1(n) * h_2(n) = h_3(n)\) denklemi bir "konvolüsyon çarpımı"dır ama zaman bölgesinde doğrudan "konvolüsyon bölmesi" yapmak zahmetlidir. <strong>z-Transformation</strong> bu iki diziyi sıradan polinomlara çevirir! Böylece karmaşık konvolüsyon işlemi, okulda öğrendiğimiz <strong>polinom bölmesine</strong> dönüşür: \(H_2(z) = H_3(z) / H_1(z)\). Ayrıca \(h_1(n)\) üç adet \(1\)’den oluşan bir "düz kutu" ve \(h_3(n)\) bir "üçgen çatı" \((1, 2, 3, 2, 1)\) olduğu için, iki özdeş kutunun konvolüsyonunun üçgen ürettiğini sezebiliriz — üstelik \(h_3(n)\) \(n = 1\)’de başladığına göre ikinci kutunun \(1\) adım sağa kaymış olması gerekir!</p>
  </div>

  <div class="diagram-box">
    <svg id="u4b2-svg-4-22-stems" viewBox="0 0 800 205" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.22 h1(n), h3(n) ve bulunan h2(n) ayrık zaman grafikleri">
      <defs>
        <marker id="u4b2-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <!-- Panel 1: h1(n) -->
      <rect x="6" y="8" width="236" height="188" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="124" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Verilen: h₁(n) (n = 0, 1, 2)</text>
      <line x1="22" y1="162" x2="226" y2="162" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-m)"/>
      <line x1="88" y1="176" x2="88" y2="42" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-m)"/>
      <text x="228" y="176" font-size="10.5" font-weight="700" fill="var(--text-muted)">n</text>
      <text x="96" y="48" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">h₁(n)</text>
      <!-- y ticks: 1->128, 2->94, 3->60 (step 34px) -->
      <line x1="84" y1="128" x2="92" y2="128" stroke="var(--text-muted)" stroke-width="1.1"/><text x="77" y="131" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <line x1="84" y1="94" x2="92" y2="94" stroke="var(--text-muted)" stroke-width="1.1"/><text x="77" y="97" text-anchor="end" font-size="9.5" fill="var(--text-muted)">2</text>
      <line x1="84" y1="60" x2="92" y2="60" stroke="var(--text-muted)" stroke-width="1.1"/><text x="77" y="63" text-anchor="end" font-size="9.5" fill="var(--text-muted)">3</text>
      <!-- x scale: step 24px, n=0 at 88 -->
      <circle cx="40" cy="162" r="3" fill="var(--text-muted)"/><text x="40" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <circle cx="64" cy="162" r="3" fill="var(--text-muted)"/><text x="64" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <line x1="88" y1="162" x2="88" y2="128" stroke="var(--rwth-blue)" stroke-width="2.6"/><circle cx="88" cy="128" r="4.2" fill="var(--rwth-blue)"/><text x="88" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">0</text>
      <line x1="112" y1="162" x2="112" y2="128" stroke="var(--rwth-blue)" stroke-width="2.6"/><circle cx="112" cy="128" r="4.2" fill="var(--rwth-blue)"/><text x="112" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">1</text>
      <line x1="136" y1="162" x2="136" y2="128" stroke="var(--rwth-blue)" stroke-width="2.6"/><circle cx="136" cy="128" r="4.2" fill="var(--rwth-blue)"/><text x="136" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">2</text>
      <circle cx="160" cy="162" r="3" fill="var(--text-muted)"/><text x="160" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">3</text>
      <circle cx="184" cy="162" r="3" fill="var(--text-muted)"/><text x="184" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">4</text>

      <!-- Panel 2: h3(n) -->
      <rect x="256" y="8" width="292" height="188" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="402" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">Verilen: h₃(n) = h₁(n) * h₂(n)</text>
      <line x1="270" y1="162" x2="534" y2="162" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-m)"/>
      <line x1="330" y1="176" x2="330" y2="42" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-m)"/>
      <text x="536" y="176" font-size="10.5" font-weight="700" fill="var(--text-muted)">n</text>
      <text x="338" y="48" font-size="10.5" font-weight="700" fill="var(--accent-purple)">h₃(n)</text>
      <line x1="326" y1="128" x2="334" y2="128" stroke="var(--text-muted)" stroke-width="1.1"/><text x="320" y="131" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <line x1="326" y1="94" x2="334" y2="94" stroke="var(--text-muted)" stroke-width="1.1"/><text x="320" y="97" text-anchor="end" font-size="9.5" fill="var(--text-muted)">2</text>
      <line x1="326" y1="60" x2="334" y2="60" stroke="var(--text-muted)" stroke-width="1.1"/><text x="320" y="63" text-anchor="end" font-size="9.5" fill="var(--text-muted)">3</text>
      <!-- x step 24px, n=0 at 330 -->
      <circle cx="282" cy="162" r="3" fill="var(--text-muted)"/><text x="282" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <circle cx="306" cy="162" r="3" fill="var(--text-muted)"/><text x="306" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <circle cx="330" cy="162" r="3" fill="var(--text-muted)"/><text x="330" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">0</text>
      <line x1="354" y1="162" x2="354" y2="128" stroke="var(--accent-purple)" stroke-width="2.6"/><circle cx="354" cy="128" r="4.2" fill="var(--accent-purple)"/><text x="354" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">1</text>
      <line x1="378" y1="162" x2="378" y2="94" stroke="var(--accent-purple)" stroke-width="2.6"/><circle cx="378" cy="94" r="4.2" fill="var(--accent-purple)"/><text x="378" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">2</text>
      <line x1="402" y1="162" x2="402" y2="60" stroke="var(--accent-purple)" stroke-width="2.6"/><circle cx="402" cy="60" r="4.2" fill="var(--accent-purple)"/><text x="402" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">3</text>
      <line x1="426" y1="162" x2="426" y2="94" stroke="var(--accent-purple)" stroke-width="2.6"/><circle cx="426" cy="94" r="4.2" fill="var(--accent-purple)"/><text x="426" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">4</text>
      <line x1="450" y1="162" x2="450" y2="128" stroke="var(--accent-purple)" stroke-width="2.6"/><circle cx="450" cy="128" r="4.2" fill="var(--accent-purple)"/><text x="450" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">5</text>
      <circle cx="474" cy="162" r="3" fill="var(--text-muted)"/><text x="474" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">6</text>
      <circle cx="498" cy="162" r="3" fill="var(--text-muted)"/><text x="498" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">7</text>

      <!-- Panel 3: Found h2(n) -->
      <rect x="562" y="8" width="232" height="188" rx="10" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.6"/>
      <text x="678" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">Bulunan: h₂(n) (n = 1, 2, 3)</text>
      <line x1="576" y1="162" x2="778" y2="162" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-m)"/>
      <line x1="622" y1="176" x2="622" y2="42" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-m)"/>
      <text x="780" y="176" font-size="10.5" font-weight="700" fill="var(--text-muted)">n</text>
      <text x="630" y="48" font-size="10.5" font-weight="700" fill="var(--accent-green)">h₂(n)</text>
      <line x1="618" y1="128" x2="626" y2="128" stroke="var(--text-muted)" stroke-width="1.1"/><text x="612" y="131" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <circle cx="598" cy="162" r="3" fill="var(--text-muted)"/><text x="598" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <circle cx="622" cy="162" r="3" fill="var(--text-muted)"/><text x="622" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">0</text>
      <line x1="646" y1="162" x2="646" y2="128" stroke="var(--accent-green)" stroke-width="2.6"/><circle cx="646" cy="128" r="4.2" fill="var(--accent-green)"/><text x="646" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">1</text>
      <line x1="670" y1="162" x2="670" y2="128" stroke="var(--accent-green)" stroke-width="2.6"/><circle cx="670" cy="128" r="4.2" fill="var(--accent-green)"/><text x="670" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">2</text>
      <line x1="694" y1="162" x2="694" y2="128" stroke="var(--accent-green)" stroke-width="2.6"/><circle cx="694" cy="128" r="4.2" fill="var(--accent-green)"/><text x="694" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">3</text>
      <circle cx="718" cy="162" r="3" fill="var(--text-muted)"/><text x="718" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">4</text>
      <circle cx="742" cy="162" r="3" fill="var(--text-muted)"/><text x="742" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">5</text>
    </svg>
    <div class="diagram-caption">Şekil 23.1 (Aufgabe 4.22): Sol ve orta panelde kitap S. 19’dan okunan \(h_1(n)\) ve \(h_3(n)\); sağ panelde dekonvolüsyonla elde edilen \(h_2(n) = h_1(n-1)\).</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Grafiklerden h₁(n) ve h₃(n) dizilerini δ(n) toplamı olarak oku">
      <p>Her ayrık dizi, sıfırdan farklı olduğu noktalardaki ağırlıklı birim darbelerin (\(\delta(n-k)\), yalnızca \(n=k\) noktasında \(1\) değerini alan dizi) toplamı olarak yazılır:</p>
      \[
      \begin{aligned}
      h_1(n) &= 1\cdot\delta(n) + 1\cdot\delta(n - 1) + 1\cdot\delta(n - 2) = \delta(n) + \delta(n - 1) + \delta(n - 2) \\
      h_3(n) &= \delta(n - 1) + 2\delta(n - 2) + 3\delta(n - 3) + 2\delta(n - 4) + \delta(n - 5)
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Grafikteki her bir mavi direği \(\text{yükseklik}\cdot\delta(n - \text{konum})\) biçiminde cebirsel ifadeye çevirdik; çünkü \(\delta(n - k) \fcorr z^{-k}\) dönüşümüyle anında \(z\)-polinomu yazabiliriz.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a): H₁(z) dönüşümünü hesapla ve KB (Konvergenzbereich) belirle">
      <p>İki yanlı <strong>z-Transformation</strong> tanımı \(H_1(z) = \sum_{n=-\infty}^{\infty} h_1(n)\,z^{-n}\) formülünde yalnızca \(n = 0, 1, 2\) terimleri sıfırdan farklıdır:</p>
      \[
      \begin{aligned}
      H_1(z) &= h_1(0)\,z^{0} + h_1(1)\,z^{-1} + h_1(2)\,z^{-2} \\
      &= 1 + z^{-1} + z^{-2}
      \end{aligned}
      \]
      <p>Kutupları ve sıfırları net görmek için pay ve paydayı en büyük negatif üs olan \(z^2\) ile genişletelim (yani \(1 = \frac{z^2}{z^2}\), \(z^{-1} = \frac{z}{z^2}\), \(z^{-2} = \frac{1}{z^2}\)):</p>
      \[ \boxed{H_1(z) = \frac{z^2 + z + 1}{z^2}} \]
      <p><strong>Yakınsama Bölgesi (KB / ROC):</strong> \(H_1(z) = 1 + \frac{1}{z} + \frac{1}{z^2}\) sonlu 3 terimli bir toplamdır. Herhangi bir kompleks \(z \neq 0\) için \(1/z\) ve \(1/z^2\) sonlu bir sayıdır (hatta \(z \to \infty\) iken \(H_1(\infty) = 1\) sonludur!). Yalnızca <strong>\(z = 0\)</strong> noktasında \(\frac{1}{0}\) belirsizliği/sonsuzluğu doğar. Dolayısıyla:</p>
      \[ \boxed{\text{KB}_{H_1}:\; |z| > 0 \quad (\text{orijin } z = 0 \text{ hariç tüm } z\text{-düzlemi, } z = \infty \text{ dâhil!})} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonlu uzunluklu bir kausal <strong>FIR</strong> dizisi, yalnızca \(z^{-k}\) (\(k \ge 0\)) terimleri içerir; bu yüzden paydayı sıfırlayan tek nokta \(z = 0\) olur ve KB tüm delinmiş \(z\)-düzlemi (\(|z| > 0\)) çıkar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): Kutupları (Polstellen), Sıfırları (Nullstellen) ve H₀ kazancını bul">
      <p><strong>Kutuplar (paydayı sıfırlayan \(z\) değerleri):</strong></p>
      \[ z^2 = 0 \implies \boxed{z_{\mathrm{P}1,2} = 0 \quad (\text{2-katlı / çift kutup})} \]
      <p><strong>Sıfırlar (payı sıfırlayan \(z\) değerleri):</strong> İkinci derece denklem \(a z^2 + b z + c = 0\) için \(a = 1, b = 1, c = 1\) katsayılarını \(z_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\) diskriminant formülüne koyalım:</p>
      \[
      \begin{aligned}
      z^2 + z + 1 &= 0 \\
      z_{\mathrm{N}1,2} &= \frac{-1 \pm \sqrt{1^2 - 4\cdot 1\cdot 1}}{2\cdot 1} = \frac{-1 \pm \sqrt{1 - 4}}{2} = \frac{-1 \pm \sqrt{-3}}{2}
      \end{aligned}
      \]
      <p>Burada \(\sqrt{-3} = \sqrt{-1}\cdot\sqrt{3} = j\sqrt{3}\) (çünkü elektrik mühendisliğinde sanal birim \(j^2 = -1\)) olduğundan:</p>
      \[ \boxed{z_{\mathrm{N}1,2} = -\frac{1}{2} \pm j\frac{\sqrt{3}}{2} = -\frac{1}{2}\left(1 \mp j\sqrt{3}\right)} \]
      <p><strong>Sıfırların konum kontrolü (birim çemberde mi?):</strong> Orijine uzaklığını (modülünü) hesaplayalım:</p>
      \[ \left|z_{\mathrm{N}1,2}\right| = \sqrt{\left(-\frac{1}{2}\right)^2 + \left(\pm\frac{\sqrt{3}}{2}\right)^2} = \sqrt{\frac{1}{4} + \frac{3}{4}} = \sqrt{1} = 1 \]
      <p>İki sıfır da tam <strong>birim çember \(|z| = 1\) üzerinde</strong>, \(\pm 120^{\circ} = \pm\frac{2\pi}{3}\) açılarında oturur! (Özel anlam: \(f = \pm\frac{1}{3}\) frekanslarında \(H_1(e^{j2\pi f}) = 0\) olur!) Ayrıca pay ve paydanın en büyük dereceli terimlerinin oranı \(H_0 = \frac{1}{1} = 1\)’dir.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> PN-diyagramını hatasız çizmek için kutup katlılığını \((2)\), sıfırların tam reel/imajiner koordinatlarını ve birim çemberle ilişkisini cebirsel olarak ispatladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): Faltungssatz ile H₂(z) = H₃(z)/H₁(z) ve adım adım polinom bölmesi">
      <p>Önce \(h_3(n)\)'nin \(z\)-dönüşümünü yazalım:</p>
      \[ H_3(z) = z^{-1} + 2z^{-2} + 3z^{-3} + 2z^{-4} + z^{-5} \]
      <p>Zaman bölgesindeki konvolüsyon, \(z\)-bölgesinde çarpmaya dönüşür (<span class="de-term" data-tr="Konvolüsyon teoremi — zaman alanındaki konvolüsyonun z-alanında doğrudan çarpma olması">Faltungssatz</span>):</p>
      \[ h_3(n) \stackrel{!}{=} h_1(n) * h_2(n) \quad \Longleftrightarrow \quad H_3(z) = H_1(z)\cdot H_2(z) \implies H_2(z) = \frac{H_3(z)}{H_1(z)} \]
      <p>Bölme işlemini sıfır hatayla görmek için \(w := z^{-1}\) kısaltmasını kullanalım; böylece \(H_1 = 1 + w + w^2\) ve \(H_3 = w + 2w^2 + 3w^3 + 2w^4 + w^5\) olur. Şimdi <strong>polinom uzun bölmesini</strong> satır satır yapalım:</p>
      <ol>
        <li><strong>1. terim:</strong> Payın en küçük dereceli terimi \(w\), bölenin ilk terimi \(1\)’e bölünür: \(\dfrac{w}{1} = w\). Çarp ve çıkar:
          \[ (w + 2w^2 + 3w^3 + 2w^4 + w^5) - w\cdot(1 + w + w^2) = (w - w) + (2w^2 - w^2) + (3w^3 - w^3) + 2w^4 + w^5 = w^2 + 2w^3 + 2w^4 + w^5 \]
        </li>
        <li><strong>2. terim:</strong> Kalanın ilk terimi \(w^2\), bölenin ilk terimi \(1\)’e bölünür: \(\dfrac{w^2}{1} = w^2\). Çarp ve çıkar:
          \[ (w^2 + 2w^3 + 2w^4 + w^5) - w^2\cdot(1 + w + w^2) = (w^2 - w^2) + (2w^3 - w^3) + (2w^4 - w^4) + w^5 = w^3 + w^4 + w^5 \]
        </li>
        <li><strong>3. terim:</strong> Kalanın ilk terimi \(w^3\), bölenin ilk terimi \(1\)’e bölünür: \(\dfrac{w^3}{1} = w^3\). Çarp ve çıkar:
          \[ (w^3 + w^4 + w^5) - w^3\cdot(1 + w + w^2) = (w^3 - w^3) + (w^4 - w^4) + (w^5 - w^5) = 0 \quad (\text{Tam bölündü!}) \]
        </li>
      </ol>
      <p>Bölüm \(w + w^2 + w^3\) çıktı! Şimdi \(w = z^{-1}\) yerine koyup ters \(z\)-dönüşümünü okuyalım:</p>
      \[ \boxed{H_2(z) = z^{-1} + z^{-2} + z^{-3} = \frac{z^2 + z + 1}{z^3} \quad \rcorr \quad h_2(n) = \delta(n - 1) + \delta(n - 2) + \delta(n - 3)} \]
      <p><strong>\(H_2(z)\) Yakınsama Bölgesi (KB):</strong> \(H_2(z) = \frac{1}{z} + \frac{1}{z^2} + \frac{1}{z^3}\) sonlu uzunluklu, kausal bir dizidir ve tek kutbu \(z = 0\) (3-katlı) noktasındadır. Bu yüzden:</p>
      \[ \boxed{\text{KB}_{H_2}:\; |z| > 0 \quad (z = 0 \text{ hariç tüm } z\text{-düzlemi})} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(w = z^{-1}\) değişken değiştirmesiyle negatif üs karmaşasını ortadan kaldırdık, her çıkarma satırını açıkça göstererek kalanın \(0\) olduğunu kanıtladık ve sorunun özellikle sorduğu \(\text{KB}_{H_2}\) cevabını (resmi çözümde yazılı bırakılmayan ayrıntı!) eksiksiz belirledik.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b2-svg-4-22-pn" viewBox="0 0 680 265" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.22b H1(z) Pol-Nullstellen-Diagramm ve KB |z| > 0">
      <defs>
        <pattern id="u4b2-hatch-blue" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="var(--rwth-blue)" stroke-width="1.3" opacity="0.24"/>
        </pattern>
        <marker id="u4b2-arr-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <!-- Left: PN Diagram -->
      <rect x="10" y="10" width="350" height="245" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="185" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">b) H₁(z) PN-Diyagramı &amp; KB: |z| &gt; 0</text>
      <!-- Shaded ROC: entire plot area except tiny exclusion circle at origin (185,142) -->
      <rect x="34" y="42" width="302" height="198" rx="6" fill="url(#u4b2-hatch-blue)"/>
      <!-- Unit circle R = 74 centered at (185, 142) -->
      <circle cx="185" cy="142" r="74" fill="none" stroke="var(--accent-cyan)" stroke-width="1.9" stroke-dasharray="5,3"/>
      <!-- Axes -->
      <line x1="38" y1="142" x2="330" y2="142" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#u4b2-arr-ax)"/>
      <line x1="185" y1="236" x2="185" y2="46" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#u4b2-arr-ax)"/>
      <text x="328" y="158" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">Re{z}</text>
      <text x="193" y="56" font-size="11" font-weight="700" fill="var(--text-muted)">Im{z}</text>
      <!-- Unit circle tick at +1 -->
      <line x1="259" y1="138" x2="259" y2="146" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="263" y="157" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">1</text>
      <!-- Origin exclusion tiny circle + double pole X at (185, 142) -->
      <circle cx="185" cy="142" r="9" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="1.4" stroke-dasharray="2,2"/>
      <line x1="179" y1="136" x2="191" y2="148" stroke="var(--accent-red)" stroke-width="2.6"/>
      <line x1="191" y1="136" x2="179" y2="148" stroke="var(--accent-red)" stroke-width="2.6"/>
      <text x="168" y="128" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-red)">(2)</text>
      <!-- Zeros at (-0.5, +-sqrt(3)/2): x = 185 - 37 = 148, y = 142 +- 64.1 -> 78 and 206 -->
      <line x1="148" y1="78" x2="148" y2="206" stroke="var(--rwth-blue)" stroke-width="1.2" stroke-dasharray="3,3"/>
      <line x1="148" y1="78" x2="185" y2="78" stroke="var(--rwth-blue)" stroke-width="1.2" stroke-dasharray="3,3"/>
      <line x1="148" y1="206" x2="185" y2="206" stroke="var(--rwth-blue)" stroke-width="1.2" stroke-dasharray="3,3"/>
      <circle cx="148" cy="78" r="5.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <circle cx="148" cy="206" r="5.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <text x="142" y="156" text-anchor="end" font-size="10" font-weight="800" fill="var(--rwth-blue)">−½</text>
      <text x="192" y="82" font-size="10" font-weight="800" fill="var(--rwth-blue)">+√3/2</text>
      <text x="192" y="210" font-size="10" font-weight="800" fill="var(--rwth-blue)">−√3/2</text>
      <text x="48" y="60" font-size="11" font-weight="800" fill="var(--rwth-blue)">H₀ = 1</text>

      <!-- Right: Summary Card -->
      <rect x="376" y="10" width="294" height="245" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="523" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">Önemli PN &amp; KB Özellikleri</text>
      <text x="392" y="62" font-size="11" font-weight="700" fill="var(--accent-red)">• 2-katlı Kutup: z_P1,2 = 0</text>
      <text x="402" y="79" font-size="10.2" fill="var(--text-muted)">Paydadaki z² yalnızca orijini dışlar.</text>
      <text x="392" y="106" font-size="11" font-weight="700" fill="var(--rwth-blue)">• 2 Sıfır: z_N1,2 = −½ ± j√3/2</text>
      <text x="402" y="123" font-size="10.2" fill="var(--text-muted)">|z_N| = 1 → tam birim çember üzerinde!</text>
      <text x="392" y="150" font-size="11" font-weight="700" fill="var(--accent-green)">• KB: |z| &gt; 0 (Birim çember DÂHİL!)</text>
      <text x="402" y="167" font-size="10.2" fill="var(--text-muted)">Tüm sonlu FIR filtreler daima BIBO-stabil.</text>
      <text x="392" y="194" font-size="11" font-weight="700" fill="var(--accent-purple)">• H₂(z) = z⁻¹ + z⁻² + z⁻³ = z⁻¹·H₁(z)</text>
      <text x="402" y="211" font-size="10.2" fill="var(--text-muted)">z = 0’da 3-katlı kutup → KB_H2: |z| &gt; 0!</text>
      <text x="402" y="232" font-size="10.2" font-weight="700" fill="var(--accent-cyan)">Sıfırlar KB sınırını ASLA belirlemez!</text>
    </svg>
    <div class="diagram-caption">Şekil 23.2 (Aufgabe 4.22b): \(H_1(z)\) için kutup-sıfır diyagramı — orijin hariç tüm düzlem taralıdır (\(|z| > 0\)), iki sıfır tam birim çember \(|z| = 1\) üzerindedir.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Konvolüsyon Kontrolü (Plausibilitätsprüfung)</div>
    <p><strong>1) Toplam Kuralı (Summensatz):</strong> \(\sum h_1(n) = 1+1+1 = 3\), \(\sum h_2(n) = 1+1+1 = 3\) ve \(\sum h_3(n) = 1+2+3+2+1 = 9 = 3 \times 3\) ✓!<br />
    <strong>2) Geri Çarpma Kontrolü:</strong> \(H_1(z)\cdot H_2(z) = (1 + z^{-1} + z^{-2})(z^{-1} + z^{-2} + z^{-3}) = z^{-1} + (1+1)z^{-2} + (1+1+1)z^{-3} + (1+1)z^{-4} + z^{-5} = H_3(z)\) ✓!<br />
    <strong>3) Uzunluk ve Başlangıç Kontrolü:</strong> \(h_1\) başlangıç \(0\) (uzunluk \(3\)), \(h_2\) başlangıç \(1\) (uzunluk \(3\)) \(\implies h_3\) başlangıç \(0+1=1\) ve uzunluk \(3+3-1=5\) (\(n=1,\dots,5\)) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Resmi Çözüm PDF S. 69 (Kitap S. 63) Baskı Hatası!</div>
    <p>Resmi çözüm kitapçığının <strong>a)</strong> şıkkının ilk satırında baskı hatasıyla <code>h₁(z) = δ(n) + δ(n−1) + δ(n−2)</code> yazılmıştır. Sağ taraf zaman indisi \(n\)’ye bağlı olduğu için sol taraf elbette <strong>\(h_1(n)\)</strong> olmalıdır! Sınavda zaman dizisini küçük harf \(h_1(n)\), \(z\)-dönüşümünü ise büyük harf \(H_1(z)\) olarak titizlikle ayır. Ayrıca <strong>c)</strong> şıkkında sorulan <em>"\(H_2(z)\)’nin yakınsama bölgesi nedir?"</em> alt sorusuna yanıt vermeyi (<strong>\(|z| > 0\)</strong>) sakın unutma!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.23 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-23">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.23 — Basamak Yanıtı \(g_{\varepsilon}(n) = n\left(\tfrac{1}{2}\right)^n\varepsilon(n)\)’den \(H_1(z)\) ve \(h_1(n)\) Çıkarma</div>
    <span class="page-ref">PDF S. 26 (Kitap S. 20) • Çözüm PDF S. 69 (Kitap S. 63)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Transfer fonksiyonu \(H_1(z)\) olan bir zaman-ayrık sistemin <span class="de-term" data-tr="Basamak yanıtı — girişe ε(n) verildiğinde elde edilen çıkış">Sprungantwort</span> dizisi verilmektedir (\(\varepsilon(n) \to [H_1(z)] \to g_{\varepsilon}(n)\)):</p>
    \[ g_{\varepsilon}(n) = n\cdot \left(\frac{1}{2}\right)^n \varepsilon(n) \]
    <p><strong>a)</strong> Sistemin basamak yanıtının \(z\)-dönüşümü \(G_{\varepsilon}(z)\)’yi bulunuz ve yakınsama bölgesini (KB) belirtiniz.<br />
    <strong>b)</strong> Sistemin transfer fonksiyonu \(H_1(z)\)’yi ve ait olduğu yakınsama bölgesini belirleyiniz.<br />
    <strong>c)</strong> Sistemin dürtü yanıtı \(h_1(n)\)’yi hesaplayınız.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Biriken Su Miktarından Anlık Musluk Akışını Bulmak</div>
    <p>Birim basamak \(\varepsilon(n) = \{1, 1, 1, 1, \dots\}\), \(n=0\) anında musluğu sonsuza kadar açık bırakmak gibidir; çıkış \(g_{\varepsilon}(n)\) ise her adımda biriken toplam tepkidir: \(g_{\varepsilon}(n) = \sum_{k=0}^{n} h_1(k)\). Peki biriken toplam diziden her adımda eklenen tekil miktarı (\(h_1(n)\)) nasıl geri çıkarırsın? Çok yalın: <strong>bugünkü toplamdan dünkü toplamı çıkararak!</strong> Yani \(h_1(n) = g_{\varepsilon}(n) - g_{\varepsilon}(n - 1)\). İşte \(z\)-bölgesinde \((1 - z^{-1})\) ile çarpmak tam olarak bu "bugün eksi dün" işlemidir!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): n·aⁿ·ε(n) kuralını sıfırdan türet ve a = 1/2 koy">
      <p>Önce \(g_{\varepsilon}(n) = n\left(\frac{1}{2}\right)^n \varepsilon(n)\) dizisinin yönüne bakalım: \(\varepsilon(n)\) çarpanı yüzünden \(n < 0\) için sıfırdır; yani dizi <strong>sağ yanlı (kausal)</strong> bir dizidir.</p>
      <p>RWTH <em>Tabelle 4.3</em>’te bulunan \(n a^n \varepsilon(n)\) dönüşümünü ezbere kullanmak yerine 3 satırda türetelim! Temel geometrik serimiz (\(a = \frac{1}{2}\)):</p>
      \[ \sum_{n=0}^{\infty} a^n z^{-n} = \frac{1}{1 - a z^{-1}} \qquad \left(|z| > |a|\right) \]
      <p>Eşitliğin her iki tarafının \(z\)’ye göre türevini alalım (\(\frac{\mathrm{d}}{\mathrm{d}z}(z^{-n}) = -n z^{-n-1}\) ve zincir kuralıyla \(\frac{\mathrm{d}}{\mathrm{d}z}(1 - a z^{-1})^{-1} = -(1 - a z^{-1})^{-2}\cdot (+a z^{-2})\)):</p>
      \[ \sum_{n=0}^{\infty} (-n)\,a^n z^{-n-1} = \frac{-a z^{-2}}{(1 - a z^{-1})^2} \]
      <p>Şimdi her iki tarafı \(-z\) ile çarpalım (\((-z)\cdot(-n z^{-n-1}) = +n z^{-n}\) ve \((-z)\cdot(-a z^{-2}) = +a z^{-1}\)):</p>
      \[ \sum_{n=0}^{\infty} n a^n z^{-n} = \frac{a z^{-1}}{(1 - a z^{-1})^2} \qquad (|z| > |a|) \]
      <p>Bu genel formülde <strong>\(a = \frac{1}{2}\)</strong> yerleştirip ayrıca \(z^2/z^2\) ile genişleterek pozitif \(z\) biçimini de yazalım:</p>
      \[ \boxed{G_{\varepsilon}(z) = \frac{\frac{1}{2} z^{-1}}{\left(1 - \frac{1}{2} z^{-1}\right)^2} = \frac{\frac{1}{2} z}{\left(z - \frac{1}{2}\right)^2}, \qquad \text{KB}:\; |z| > \frac{1}{2}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Türev kuralıyla \(n a^n \varepsilon(n)\) dönüşümünün nereden geldiğini sıfırdan gördük; hem \(z^{-1}\) hem pozitif \(z\) formunu yazarak \(z_{\mathrm{P}1,2} = \frac{1}{2}\) çift kutbunu ve sağ yanlı olduğu için KB’nin \(|z| > \frac{1}{2}\) olduğunu kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): ε(n) * h₁(n) = g_ε(n) ilişkisinden H₁(z) ve KB’yi bul">
      <p>Sistemin girişi \(\varepsilon(n)\), çıkışı \(g_{\varepsilon}(n)\) olduğundan zaman ve \(z\)-alanında:</p>
      \[ \varepsilon(n) * h_1(n) = g_{\varepsilon}(n) \quad \Longleftrightarrow \quad E(z)\cdot H_1(z) = G_{\varepsilon}(z) \]
      <p>Birim basamağın \(z\)-dönüşümü \(E(z) = \mathcal{Z}\{\varepsilon(n)\} = \dfrac{1}{1 - z^{-1}}\) (\(|z| > 1\)) olduğundan bunu yerine koyalım:</p>
      \[ \frac{1}{1 - z^{-1}}\cdot H_1(z) = G_{\varepsilon}(z) \]
      <p>Amaç \(H_1(z)\)’yi yalnız bırakmak olduğu için eşitliğin her iki tarafını \((1 - z^{-1})\) ile çarpalım:</p>
      \[ \boxed{H_1(z) = G_{\varepsilon}(z)\cdot(1 - z^{-1}) = \frac{\frac{1}{2} z^{-1}\,(1 - z^{-1})}{\left(1 - \frac{1}{2} z^{-1}\right)^2} = \frac{\frac{1}{2}(z - 1)}{\left(z - \frac{1}{2}\right)^2}} \]
      <p><strong>Kutuplar, Sıfır ve KB:</strong> Payda \(\left(z - \frac{1}{2}\right)^2 = 0 \implies z_{\mathrm{P}1,2} = \frac{1}{2}\) (2-katlı çift kutup). Pay \(\frac{1}{2}(z - 1) = 0 \implies z_{\mathrm{N}1} = 1\) sıfırı! Kausal (sağ yanlı) sistemde KB en dıştaki kutbun dışıdır:</p>
      \[ \boxed{\text{KB}_{H_1}:\; |z| > \frac{1}{2}} \]
      <p><em>İnce Sınav Notu:</em> Neden \(E(z)\)’nin \(|z| > 1\) olan KB’si, \(G_{\varepsilon}(z) = E(z)H_1(z)\) çarpımında \(|z| > \frac{1}{2}\)’ye genişledi? Çünkü \(H_1(z)\)’nin \(z = 1\)’deki sıfırı, \(E(z) = \frac{z}{z-1}\)’in \(z = 1\)’deki kutbunu tam olarak sadeleştirir (<span class="de-term" data-tr="Kutup-sıfır sadeleşmesi — aynı noktadaki bir kutup ile bir sıfırın birbirini yok etmesi">Pol-Nullstellen-Kürzung</span>)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((1 - z^{-1})\) ile çarparak \(H_1(z)\)’yi çektik ve pozitif \(z\) biçimine geçirip çift kutbun \(z = \frac{1}{2}\) olduğunu, birim çember \(|z|=1\) KB içinde kaldığı için sistemin <strong>BIBO-kararlı</strong> olduğunu gördük.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c): H₁(z) = G_ε(z)·(1 − z⁻¹)’den h₁(n)’yi satır satır çıkar ve sadeleştir">
      <p>\(H_1(z)\)’yi basit kesirlere ayırmakla uğraşmaya hiç gerek yok! Çünkü zaten \(G_{\varepsilon}(z) \rcorr g_{\varepsilon}(n) = n\left(\frac{1}{2}\right)^n \varepsilon(n)\) ve \((1 - z^{-1}) \rcorr \delta(n) - \delta(n - 1)\) biliyoruz:</p>
      \[
      \begin{aligned}
      h_1(n) &= g_{\varepsilon}(n) * \big[\delta(n) - \delta(n - 1)\big] \\
      &= g_{\varepsilon}(n) - g_{\varepsilon}(n - 1) \\
      &= n\left(\frac{1}{2}\right)^n \varepsilon(n) - (n - 1)\left(\frac{1}{2}\right)^{n - 1}\varepsilon(n - 1)
      \end{aligned}
      \]
      <p>Şimdi bu iki terimi <strong>tek bir kapalı ifadede</strong> birleştirmek için iki küçük cebir hamlesini adım adım yapalım:</p>
      <ol>
        <li><strong>Hamle 1 — \(\varepsilon(n)\) yerine \(\varepsilon(n-1)\) yazılabilir mi?</strong> Kontrol edelim! \(\varepsilon(n)\) ile \(\varepsilon(n-1)\) arasındaki tek fark \(n = 0\) noktasıdır (\(\varepsilon(0) = 1\), \(\varepsilon(-1) = 0\)). Fakat birinci terimin başında <strong>\(n\)</strong> çarpanı vardır! \(n = 0\) koyduğumuzda \(0\cdot\left(\frac{1}{2}\right)^0\cdot 1 = 0\) çıkar! Yani birinci terim \(n = 0\)’da zaten sıfır olduğundan her tam sayı \(n \in \mathbb{Z}\) için:
          \[ n\left(\frac{1}{2}\right)^n \varepsilon(n) \;=\; n\left(\frac{1}{2}\right)^n \varepsilon(n - 1) \]
        </li>
        <li><strong>Hamle 2 — Ortak üs \(\left(\frac{1}{2}\right)^n\) elde et:</strong> Üs kuralı \(a^{n-1} = a^n \cdot a^{-1}\) olduğundan \(\left(\frac{1}{2}\right)^{n - 1} = \left(\frac{1}{2}\right)^n \cdot \left(\frac{1}{2}\right)^{-1} = 2\cdot\left(\frac{1}{2}\right)^n\).</li>
        <li><strong>Hamle 3 — Ortak paranteze al ve parantezi aç:</strong>
          \[
          \begin{aligned}
          h_1(n) &= n\left(\frac{1}{2}\right)^n \varepsilon(n - 1) - (n - 1)\cdot 2\left(\frac{1}{2}\right)^n \varepsilon(n - 1) \\
          &= \big[n - 2(n - 1)\big]\left(\frac{1}{2}\right)^n \varepsilon(n - 1) \\
          &= \big[n - 2n + 2\big]\left(\frac{1}{2}\right)^n \varepsilon(n - 1) \\
          &= \boxed{(2 - n)\left(\frac{1}{2}\right)^n \varepsilon(n - 1)}
          \end{aligned}
          \]
        </li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Öğrencilerin en çok şaşırdığı "neden \(\varepsilon(n)\) birden \(\varepsilon(n-1)\)’e dönüştü?" sorusunu \(n=0\) kontrolüyle sıfırdan ispatladık ve \((1/2)^{n-1} = 2\cdot(1/2)^n\) adımını açıkça yazarak PDF sonucuna ulaştık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c — Sayısal Kontrol): n = 0, 1, 2, 3 için hem farktan hem kapalı formülden doğrula">
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>\(n\)</th><th>\(g_{\varepsilon}(n) = n(1/2)^n\varepsilon(n)\)</th><th>Fark: \(g_{\varepsilon}(n) - g_{\varepsilon}(n-1)\)</th><th>Formül: \((2 - n)(1/2)^n\varepsilon(n-1)\)</th><th>Uyum</th></tr>
          </thead>
          <tbody>
            <tr><td>\(n = 0\)</td><td>\(0\cdot 1 = 0\)</td><td>\(0 - 0 = \mathbf{0}\)</td><td>\((2-0)\cdot 1 \cdot \varepsilon(-1) = \mathbf{0}\)</td><td>✓</td></tr>
            <tr><td>\(n = 1\)</td><td>\(1\cdot \frac{1}{2} = \frac{1}{2}\)</td><td>\(\frac{1}{2} - 0 = \mathbf{+\frac{1}{2}}\)</td><td>\((2-1)\cdot \frac{1}{2}\cdot 1 = \mathbf{+\frac{1}{2}}\)</td><td>✓</td></tr>
            <tr><td>\(n = 2\)</td><td>\(2\cdot \frac{1}{4} = \frac{1}{2}\)</td><td>\(\frac{1}{2} - \frac{1}{2} = \mathbf{0}\)</td><td>\((2-2)\cdot \frac{1}{4}\cdot 1 = \mathbf{0}\)</td><td>✓</td></tr>
            <tr><td>\(n = 3\)</td><td>\(3\cdot \frac{1}{8} = \frac{3}{8}\)</td><td>\(\frac{3}{8} - \frac{1}{2} = \mathbf{-\frac{1}{8}}\)</td><td>\((2-3)\cdot \frac{1}{8}\cdot 1 = \mathbf{-\frac{1}{8}}\)</td><td>✓</td></tr>
            <tr><td>\(n = 4\)</td><td>\(4\cdot \frac{1}{16} = \frac{1}{4}\)</td><td>\(\frac{1}{4} - \frac{3}{8} = \mathbf{-\frac{1}{8}}\)</td><td>\((2-4)\cdot \frac{1}{16}\cdot 1 = \mathbf{-\frac{1}{8}}\)</td><td>✓</td></tr>
          </tbody>
        </table>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İlk 5 indeksin birebir örtüşmesi hem \(\varepsilon(n-1)\) sınırının hem de \((2-n)\) işaretinin %100 doğru olduğunu kanıtlar.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b2-svg-4-23" viewBox="0 0 780 235" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.23 H1(z) PN-Diyagramı ve g_eps(n) ile h1(n) karşılaştırması">
      <defs>
        <pattern id="u4b2-hatch-green" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="var(--accent-green)" stroke-width="1.3" opacity="0.22"/>
        </pattern>
        <marker id="u4b2-arr-23" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <!-- Left panel: PN & ROC of H1(z) -->
      <rect x="8" y="8" width="334" height="218" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="175" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">H₁(z) PN-Diyagramı (KB: |z| &gt; ½)</text>
      <!-- Shaded exterior of r=36 circle centered at (165,130), unit circle r=72 -->
      <rect x="26" y="38" width="298" height="176" rx="6" fill="url(#u4b2-hatch-green)"/>
      <circle cx="165" cy="130" r="36" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.6" stroke-dasharray="4,3"/>
      <circle cx="165" cy="130" r="72" fill="none" stroke="var(--accent-cyan)" stroke-width="2"/>
      <!-- Axes -->
      <line x1="34" y1="130" x2="316" y2="130" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-23)"/>
      <line x1="165" y1="210" x2="165" y2="42" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-23)"/>
      <text x="314" y="145" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text-muted)">Re{z}</text>
      <text x="172" y="52" font-size="10.5" font-weight="700" fill="var(--text-muted)">Im{z}</text>
      <!-- Double pole at z = +0.5 => x = 165 + 36 = 201 -->
      <line x1="196" y1="125" x2="206" y2="135" stroke="var(--accent-red)" stroke-width="2.6"/>
      <line x1="206" y1="125" x2="196" y2="135" stroke="var(--accent-red)" stroke-width="2.6"/>
      <text x="201" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">(2)</text>
      <text x="201" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">½</text>
      <!-- Zero at z = +1 => x = 165 + 72 = 237 -->
      <circle cx="237" cy="130" r="5.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <text x="247" y="146" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1 (sıfır)</text>
      <text x="90" y="62" font-size="10.5" font-weight="800" fill="var(--accent-green)">|z| = 1 ∈ KB</text>
      <text x="90" y="76" font-size="10" fill="var(--accent-green)">→ BIBO Stabil!</text>

      <!-- Right panel: g_eps(n) vs h1(n) stem plot -->
      <rect x="356" y="8" width="416" height="218" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="564" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">Zaman Alanı: g_ε(n) (mavi) ve h₁(n) = g_ε(n) − g_ε(n−1) (kırmızı)</text>
      <!-- Horizontal zero axis at y = 148, scale: +0.5 -> -80px (y=68), -0.125 -> +20px (y=168) -->
      <line x1="378" y1="148" x2="754" y2="148" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-23)"/>
      <line x1="418" y1="205" x2="418" y2="42" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-23)"/>
      <text x="758" y="152" font-size="10.5" font-weight="700" fill="var(--text-muted)">n</text>
      <line x1="414" y1="68" x2="422" y2="68" stroke="var(--text-muted)" stroke-width="1.1"/><text x="410" y="71" text-anchor="end" font-size="9.5" fill="var(--text-muted)">+½</text>
      <line x1="414" y1="108" x2="422" y2="108" stroke="var(--text-muted)" stroke-width="1.1"/><text x="410" y="111" text-anchor="end" font-size="9.5" fill="var(--text-muted)">+¼</text>
      <line x1="414" y1="168" x2="422" y2="168" stroke="var(--text-muted)" stroke-width="1.1"/><text x="410" y="171" text-anchor="end" font-size="9.5" fill="var(--text-muted)">−⅛</text>
      <!-- n = 0 (418), 1 (470), 2 (522), 3 (574), 4 (626), 5 (678), 6 (730) -->
      <!-- n=0: both 0 -->
      <circle cx="418" cy="148" r="4" fill="var(--accent-red)"/><text x="418" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">0</text>
      <!-- n=1: g=0.5 (y=68), h1=0.5 (y=68) -> side by side slight offset -->
      <line x1="466" y1="148" x2="466" y2="68" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="466" cy="68" r="4" fill="var(--rwth-blue)"/>
      <line x1="474" y1="148" x2="474" y2="68" stroke="var(--accent-red)" stroke-width="2.4"/><circle cx="474" cy="68" r="4" fill="var(--accent-red)"/>
      <text x="470" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">1</text>
      <!-- n=2: g=0.5 (y=68), h1=0 (y=148) -->
      <line x1="518" y1="148" x2="518" y2="68" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="518" cy="68" r="4" fill="var(--rwth-blue)"/>
      <circle cx="526" cy="148" r="4.2" fill="var(--accent-red)"/>
      <text x="522" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">2</text>
      <!-- n=3: g=0.375 (y=88), h1=-0.125 (y=168) -->
      <line x1="570" y1="148" x2="570" y2="88" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="570" cy="88" r="4" fill="var(--rwth-blue)"/>
      <line x1="578" y1="148" x2="578" y2="168" stroke="var(--accent-red)" stroke-width="2.4"/><circle cx="578" cy="168" r="4" fill="var(--accent-red)"/>
      <text x="574" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">3</text>
      <!-- n=4: g=0.25 (y=108), h1=-0.125 (y=168) -->
      <line x1="622" y1="148" x2="622" y2="108" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="622" cy="108" r="4" fill="var(--rwth-blue)"/>
      <line x1="630" y1="148" x2="630" y2="168" stroke="var(--accent-red)" stroke-width="2.4"/><circle cx="630" cy="168" r="4" fill="var(--accent-red)"/>
      <text x="626" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">4</text>
      <!-- n=5: g=5/32=0.156 (y=123), h1=-3/32=-0.094 (y=163) -->
      <line x1="674" y1="148" x2="674" y2="123" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="674" cy="123" r="4" fill="var(--rwth-blue)"/>
      <line x1="682" y1="148" x2="682" y2="163" stroke="var(--accent-red)" stroke-width="2.4"/><circle cx="682" cy="163" r="4" fill="var(--accent-red)"/>
      <text x="678" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">5</text>
      <!-- n=6: g=6/64=0.094 (y=133), h1=-4/64=-0.0625 (y=158) -->
      <line x1="726" y1="148" x2="726" y2="133" stroke="var(--rwth-blue)" stroke-width="2.4"/><circle cx="726" cy="133" r="4" fill="var(--rwth-blue)"/>
      <line x1="734" y1="148" x2="734" y2="158" stroke="var(--accent-red)" stroke-width="2.4"/><circle cx="734" cy="158" r="4" fill="var(--accent-red)"/>
      <text x="730" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">6</text>
      <!-- Legend -->
      <circle cx="592" cy="52" r="4" fill="var(--rwth-blue)"/><text x="602" y="56" font-size="10" font-weight="700" fill="var(--rwth-blue)">g_ε(n)</text>
      <circle cx="660" cy="52" r="4" fill="var(--accent-red)"/><text x="670" y="56" font-size="10" font-weight="700" fill="var(--accent-red)">h₁(n)</text>
    </svg>
    <div class="diagram-caption">Şekil 23.3 (Aufgabe 4.23): Solda \(H_1(z)\)’nin çift kutbu (\(z=\frac{1}{2}\)), sıfırı (\(z=1\)) ve KB’si (\(|z| > \frac{1}{2}\)); sağda \(g_{\varepsilon}(n)\)’nin yükselip düşmesi nedeniyle \(h_1(n)\)’nin \(n=1\)’de pozitif, \(n=2\)’de sıfır, \(n\ge 3\)’te negatif olması açıkça görülüyor!</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>\(n \to \infty\) iken \(g_{\varepsilon}(n) = \frac{n}{2^n} \to 0\) (üstel payda doğrusal payı yener!). Bu, toplam birikim \(\sum_{n=0}^{\infty} h_1(n) = 0\) demektir. Gerçekten de \(H_1(z)\)’de \(z = 1\) (DC, \(f = 0\)) koyduğumuzda \(H_1(1) = \frac{\frac{1}{2}(1 - 1)}{(1 - 1/2)^2} = 0\) çıkar! Yani \(h_1(1) = +\frac{1}{2}\) pozitif sıçraması, \(n \ge 3\)’teki tüm negatif kuyruğun toplamı (\(-\frac{1}{8} - \frac{1}{8} - \frac{3}{32} - \dots = -\frac{1}{2}\)) tarafından tam sıfırlanır ✓!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.24 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-24">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.24 — Kausal Ters Filtre \(H_2(z)\), Minimum Gecikme \(n_0 = 1\) İspatı &amp; Donanım Blok Şeması</div>
    <span class="page-ref">PDF S. 26 (Kitap S. 20) • Çözüm PDF S. 69–70 (Kitap S. 63–64)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aufgabe 4.23’teki \(H_1(z)\) sisteminin çıkışına seri olarak bir \(H_2(z)\) sistemi bağlanıyor (\(s(n) \to [H_1(z)] \to [H_2(z)] \to s(n - n_0)\)).<br />
    <strong>a)</strong> Çıkışta girişin saf zaman gecikmeli kopyası \(s(n - n_0)\) elde edilecek şekilde \(H_2(z)\) transfer fonksiyonunu bulunuz.<br />
    <strong>b)</strong> Genel \(n_0\) cinsinden \(h_2(n)\) dürtü yanıtını belirleyiniz.<br />
    <strong>c)</strong> \(H_2(z)\) sisteminin fiziksel olarak gerçekleştirilebilmesi (<span class="de-term" data-tr="Fiziksel gerçeklenebilirlik — sistemin nedensel (kausal) olması, yani gelecek örnekleri kullanmaması">physikalische Realisierbarkeit</span>) için \(n_0\) gecikmesi <strong>en az</strong> kaç seçilmelidir? Bu \(n_0\) için \(h_2(n)\)’yi sadeleştiriniz.<br />
    <strong>d)</strong> (Soru cümlesi sonu / Çözüm PDF S. 70’te <strong>d)</strong> olarak numaralandırılmıştır) \(H_2(z)\) için yalın bir donanım gerçeklemesi (<span class="de-term" data-tr="Donanım gerçeklemesi — toplayıcı, kazanç ve gecikme bloklarıyla oluşturulan yapı şeması">Realisierung</span>) çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: 1 Adım Geciken Sistemi Geleceği Görmeden Nasıl Geri Sararsın?</div>
    <p>Aufgabe 4.23’te gördük ki \(h_1(0) = 0\) ve sistemin ilk tepkisi \(h_1(1) = \frac{1}{2}\) anında, yani <strong>1 adım gecikerek</strong> ortaya çıkıyor! Yani \(H_1(z)\) giriş sinyalini her zaman en az 1 örnek geç duyuruyor. Eğer \(H_2(z)\)’den çıkışı hiç gecikmesiz (\(n_0 = 0\)) kurtarmasını istersen, \(H_2(z)\) henüz \(H_1\)’den çıkmamış olan 1 adım sonraki veriyi tahmin etmek (<strong>geleceğe bakmak</strong>, yani \(z^{+1} \rcorr \delta(n+1)\)) zorunda kalır — bu fiziksel olarak imkânsızdır! Ama çıkışta sadece <strong>1 adım gecikmeye (\(n_0 = 1\))</strong> razı olursak, geleceğe bakma ihtiyacı tamamen yok olur ve devre anında kausal hâle gelir!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Kaskad şartından H₂(z)’yi çek ve çarpım formuna getir">
      <p>Giriş \(s(n) \fcorr S(z)\) ve istenen çıkış \(s(n - n_0) \fcorr z^{-n_0} S(z)\) olduğuna göre seri bağlı toplam transfer fonksiyonu \(H(z) = H_1(z)\cdot H_2(z)\) tam olarak \(z^{-n_0}\) olmalıdır:</p>
      \[ H(z) = H_1(z)\cdot H_2(z) \stackrel{!}{=} z^{-n_0} \implies H_2(z) = \frac{z^{-n_0}}{H_1(z)} \]
      <p>Aufgabe 4.23(b)’den \(H_1(z) = \dfrac{\frac{1}{2} z^{-1}(1 - z^{-1})}{\left(1 - \frac{1}{2} z^{-1}\right)^2}\) ifadesini ters çevirip yerine yazalım:</p>
      \[ H_2(z) = z^{-n_0}\cdot \frac{\left(1 - \frac{1}{2} z^{-1}\right)^2}{\frac{1}{2} z^{-1}\,(1 - z^{-1})} \]
      <p>Şimdi paydaki kareyi \((A - B)^2 = A^2 - 2AB + B^2\) özdeşliğiyle açalım (\(A = 1,\, B = \frac{1}{2}z^{-1}\)):</p>
      \[ \left(1 - \frac{1}{2} z^{-1}\right)^2 = 1 - 2\cdot 1\cdot\frac{1}{2} z^{-1} + \left(\frac{1}{2} z^{-1}\right)^2 = 1 - z^{-1} + \frac{1}{4} z^{-2} \]
      <p>Paydadaki \(\frac{1}{2} z^{-1}\) çarpanını yukarı çıkaralım: \(\dfrac{1}{\frac{1}{2}} = 2\) ve \(\dfrac{1}{z^{-1}} = z^{+1} = z\). Bu \(z\) çarpanını parantezin içine her terime tek tek dağıtalım (\(z\cdot 1 = z\), \(z\cdot(-z^{-1}) = -1\), \(z\cdot\frac{1}{4}z^{-2} = \frac{1}{4}z^{-1}\)):</p>
      \[ \boxed{H_2(z) = 2\cdot z^{-n_0}\cdot \frac{1}{1 - z^{-1}}\cdot \left[z - 1 + \frac{1}{4} z^{-1}\right]} \]
      <p><em>KB Notu:</em> Paydada \(1 - z^{-1} = 0 \implies z_{\mathrm{P}} = 1\) kutbu bulunur; kausal/sağ yanlı sistem için \(\text{KB}_{H_2}: |z| > 1\)’dir.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kesri 3 tanınabilir bloğun çarpımı hâline getirdik: saf gecikme (\(2 z^{-n_0}\)), standart akümülatör (\(\frac{1}{1-z^{-1}}\)) ve 3 terimli FIR çekirdeği (\(z - 1 + \frac{1}{4}z^{-1}\)). Böylece her blokun ters \(z\)-dönüşümü tek bakışta okunabilir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): Üç çarpanın ters z-dönüşümü ile h₂(n)’yi konvolüsyon olarak yaz">
      <p>Her bir çarpanın ters \(z\)-dönüşümünü (kausal \(\text{KB}: |z| > 1\) için) ayrı ayrı yazalım:</p>
      <ul>
        <li>\(2 z^{-n_0} \rcorr 2\delta(n - n_0)\) (gecikmeli darbe).</li>
        <li>\(\dfrac{1}{1 - z^{-1}} \rcorr \varepsilon(n)\) (\(|z| > 1\) için sağ yanlı birim basamak).</li>
        <li>\(z - 1 + \frac{1}{4} z^{-1} \rcorr \delta(n + 1) - \delta(n) + \frac{1}{4}\delta(n - 1)\).
          <br /><em>Sıfır ön bilgi kontrolü:</em> Neden \(z = z^{+1}\) ifadesi \(\delta(n + 1)\) verir? Tanımı yerine koy: \(\sum_{n=-\infty}^{\infty} \delta(n + 1)\,z^{-n}\). Bu darbe yalnızca \(n + 1 = 0 \iff n = -1\) anında \(1\) olur; o hâlde toplam \(1\cdot z^{-(-1)} = z^{+1}\) verir ✓!</li>
      </ul>
      <p>\(z\)-alanındaki çarpma, zaman alanında konvolüsyon (\(*\)) demektir:</p>
      \[ \boxed{h_2(n) = 2\delta(n - n_0) * \varepsilon(n) * \left[\delta(n + 1) - \delta(n) + \frac{1}{4}\delta(n - 1)\right]} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Resmi PDF S. 69 (Kitap S. 63) 4.24(b) cevabına tam olarak ulaştık; ayrıca \(\delta(n+1)\) teriminin \(n = -1\)’de (geleceğe 1 adım bakış!) oturduğunu açıkça görünür kıldık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c): Konvolüsyonu aç, n₀ = 1 kausalite sınırını ispatla ve h₂(n)’yi sadeleştir">
      <p>Şimdi hiçbir adımı atlamadan bu üçlü konvolüsyonu sadeleştirelim! Önce sağdaki iki terimi konvolüsyona sokalım (\(\varepsilon(n) * \delta(n - k) = \varepsilon(n - k)\)):</p>
      \[ \varepsilon(n) * \left[\delta(n + 1) - \delta(n) + \frac{1}{4}\delta(n - 1)\right] = \varepsilon(n + 1) - \varepsilon(n) + \frac{1}{4}\varepsilon(n - 1) \]
      <p>Buradaki <strong>\(\varepsilon(n + 1) - \varepsilon(n)\)</strong> farkını tüm tam sayılar için tek tek inceleyelim:</p>
      <ul>
        <li>\(n \le -2\) için: \(n + 1 \le -1\) olduğundan \(\varepsilon(n + 1) = 0\) ve \(\varepsilon(n) = 0 \implies 0 - 0 = 0\).</li>
        <li>\(n = -1\) için: \(\varepsilon(-1 + 1) = \varepsilon(0) = 1\), ama \(\varepsilon(-1) = 0 \implies 1 - 0 = \mathbf{1}\)!</li>
        <li>\(n \ge 0\) için: hem \(n + 1 \ge 1\) hem \(n \ge 0\) olduğundan \(1 - 1 = \mathbf{0}\)!</li>
      </ul>
      <p>Yalnızca \(n = -1\) noktasında \(1\) olan bu dizi, tam olarak <strong>\(\delta(n + 1)\)</strong>’dir! Bunu yerine yazalım:</p>
      \[ \varepsilon(n + 1) - \varepsilon(n) + \frac{1}{4}\varepsilon(n - 1) = \delta(n + 1) + \frac{1}{4}\varepsilon(n - 1) \]
      <p>Şimdi bu sonucu baştaki \(2\delta(n - n_0)\) ile konvolüsyona sokalım (her \(n\) yerine \(n - n_0\) yazılır ve \(2\) ile çarpılır):</p>
      \[
      \begin{aligned}
      h_2(n) &= 2\delta(n - n_0) * \left[\delta(n + 1) + \frac{1}{4}\varepsilon(n - 1)\right] \\
      &= 2\delta(n - n_0 + 1) + 2\cdot\frac{1}{4}\varepsilon(n - n_0 - 1) \\
      &= 2\delta\big(n - (n_0 - 1)\big) + \frac{1}{2}\varepsilon\big(n - (n_0 + 1)\big)
      \end{aligned}
      \]
      <p><strong>Kausalite (Fiziksel Gerçeklenebilirlik) Şartı:</strong> Bir LSI sisteminin kausal olması için tüm \(n < 0\) anlarında \(h_2(n) = 0\) olmalıdır! Yukarıdaki iki terimin başladığı indekslere bakalım:</p>
      <ul>
        <li>İlk terim \(2\delta(n - (n_0 - 1))\) yalnızca \(n = n_0 - 1\) anında sıfırdan farklıdır. Kausalite için: \(n_0 - 1 \ge 0 \iff \mathbf{n_0 \ge 1}\)!</li>
        <li>İkinci terim \(\frac{1}{2}\varepsilon(n - (n_0 + 1))\) ise \(n = n_0 + 1\) anında başlar (\(n_0 \ge 1\) iken \(n_0 + 1 \ge 2 \ge 0\), zaten kausal!).</li>
      </ul>
      <p>Dolayısıyla kausaliteyi sağlayan <strong>en küçük gecikme</strong> \(\boxed{n_0 = 1}\)’dir! Şimdi \(n_0 = 1\) değerini \(h_2(n)\) formülüne koyalım:</p>
      \[ \boxed{h_2(n) = 2\delta(n - 1 + 1) + \frac{1}{2}\varepsilon(n - 1 - 1) = 2\delta(n) + \frac{1}{2}\varepsilon(n - 2)} \]
      <p><strong>\(z\)-Alanında İkinci Yoldan Çapraz İspat (\(n_0 = 1\)):</strong></p>
      \[ H_2(z) = \frac{2 z^{-1}\left(z - 1 + \frac{1}{4}z^{-1}\right)}{1 - z^{-1}} = \frac{2\left(1 - z^{-1}\right) + \frac{1}{2} z^{-2}}{1 - z^{-1}} = 2 + \frac{\frac{1}{2} z^{-2}}{1 - z^{-1}} \quad \rcorr \quad 2\delta(n) + \frac{1}{2}\varepsilon(n - 2) \]
      <p><strong>İlk 4 değer (\(n = 0, 1, 2, 3\)):</strong> \(h_2(0) = 2\), \(h_2(1) = 0\), \(h_2(2) = \frac{1}{2}\), \(h_2(3) = \frac{1}{2}\) (ve tüm \(n \ge 2\) için \(\frac{1}{2}\) sabit!).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem zaman alanında \(\varepsilon(n+1)-\varepsilon(n)=\delta(n+1)\) özdeşliğiyle hem de \(z\)-alanında kesir ayırmayla aynı sonuca ulaşarak \(n_0 = 1\) ve \(h_2(n) = 2\delta(n) + \frac{1}{2}\varepsilon(n-2)\) formülünü su götürmez biçimde ispatladık!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (d): h₂(n) = 2δ(n) + (1/2)ε(n−2) için donanım blok şemasını kur">
      <p>\(H_2(z) = 2 + \dfrac{1}{1 - z^{-1}}\cdot\dfrac{1}{2}\cdot z^{-2}\) yapısını iki paralel kolun toplamı olarak okuruz:</p>
      <ul>
        <li><strong>Üst kol (\(2\delta(n)\)):</strong> Giriş doğrudan kazancı \(2\) olan çarpıcıdan geçip çıkış toplayıcısına (\(+\)) gider.</li>
        <li><strong>Alt kol (\(\frac{1}{2}\varepsilon(n-2)\)):</strong> Giriş önce bir <strong>akümülatöre</strong> (\(\Sigma\) toplayıcısı + pozitif geri besleme yolunda 1 adımlık gecikme bloğu \(\delta(n-1)\), yani \(z^{-1}\)) girer; bu alt bloğun darbe yanıtı tam \(\varepsilon(n) \fcorr \frac{1}{1 - z^{-1}}\) olur! Ardından kazancı \(\frac{1}{2}\) olan çarpıcı ve 2 adımlık gecikme bloğu \(\delta(n-2)\) (yani \(z^{-2}\), iki adet seri \(z^{-1}\) yazmacı) üzerinden çıkış toplayıcısına (\(+\)) eklenir.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Resmi PDF S. 70 (Kitap S. 64) 4.24(d) şemasının her bir kutusunun hangi cebirsel terimi ürettiğini tek tek eşleştirerek ezbersiz donanım tasarımı yaptık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4b2-svg-4-24-hw" viewBox="0 0 800 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.24 Kaskad ve H2(z) Donanım Blok Şeması">
      <defs>
        <marker id="u4b2-arr-txt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)"/>
        </marker>
        <marker id="u4b2-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-green)"/>
        </marker>
      </defs>
      <!-- Top strip: cascade overview -->
      <rect x="10" y="8" width="780" height="54" rx="9" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.3"/>
      <text x="26" y="39" font-size="11.5" font-weight="800" fill="var(--text-muted)">Kaskad:</text>
      <text x="112" y="39" text-anchor="end" font-size="12" font-weight="800" fill="var(--rwth-blue)">s(n)</text>
      <circle cx="122" cy="35" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="126" y1="35" x2="178" y2="35" stroke="var(--text)" stroke-width="1.8" marker-end="url(#u4b2-arr-txt)"/>
      <rect x="184" y="18" width="84" height="34" rx="7" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="226" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">H₁(z)</text>
      <line x1="268" y1="35" x2="328" y2="35" stroke="var(--text)" stroke-width="1.8" marker-end="url(#u4b2-arr-txt)"/>
      <rect x="334" y="18" width="84" height="34" rx="7" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="376" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">H₂(z)</text>
      <line x1="418" y1="35" x2="478" y2="35" stroke="var(--text)" stroke-width="1.8" marker-end="url(#u4b2-arr-txt)"/>
      <circle cx="486" cy="35" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="498" y="39" font-size="12" font-weight="800" fill="var(--accent-green)">s(n − n₀)  [min. n₀ = 1]</text>

      <!-- Main block diagram: Hardware Realization of H2(z) (matching PDF S. 64 / 4.24d) -->
      <rect x="10" y="72" width="780" height="170" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="24" y="92" font-size="12" font-weight="800" fill="var(--accent-purple)">d) H₂(z) Donanım Gerçeklemesi: h₂(n) = 2δ(n) + ½ε(n − 2)  ↔  H₂(z) = 2 + ½z⁻² / (1 − z⁻¹)</text>

      <!-- Input node -->
      <text x="58" y="128" text-anchor="end" font-size="12" font-weight="800" fill="var(--rwth-blue)">δ(n)</text>
      <text x="58" y="142" text-anchor="end" font-size="9.5" fill="var(--text-muted)">[giriş x(n)]</text>
      <circle cx="68" cy="124" r="3.8" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="72" y1="124" x2="112" y2="124" stroke="var(--text)" stroke-width="2"/>
      <!-- Split junction at (112, 124) -->
      <circle cx="112" cy="124" r="3.8" fill="var(--text)"/>

      <!-- Upper branch: straight to gain (2) -> output summer (+) -->
      <line x1="112" y1="124" x2="364" y2="124" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-txt)"/>
      <circle cx="386" cy="124" r="18" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="386" y="129" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--rwth-blue)">2</text>
      <text x="480" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">2δ(n)</text>
      <polyline points="404,124 624,124 624,142" fill="none" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-txt)"/>

      <!-- Lower branch down to accumulator Sigma at (112, 168) -->
      <line x1="112" y1="124" x2="112" y2="146" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-txt)"/>
      <circle cx="112" cy="168" r="17" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="112" y="173" text-anchor="middle" font-size="15" font-weight="800" fill="var(--accent-cyan)">Σ</text>
      <!-- Accumulator output wire to gain (1/2) -->
      <line x1="129" y1="168" x2="364" y2="168" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-txt)"/>
      <!-- Feedback tap at (274, 168) -->
      <circle cx="274" cy="168" r="3.8" fill="var(--text)"/>
      <text x="318" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">ε(n)</text>
      <text x="318" y="182" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1/(1−z⁻¹)</text>
      <!-- Feedback loop through delay [delta(n-1) / z^-1] -->
      <polyline points="274,168 274,214 238,214" fill="none" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-txt)"/>
      <rect x="148" y="198" width="84" height="30" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2"/>
      <text x="190" y="217" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">δ(n−1) [z⁻¹]</text>
      <polyline points="148,214 112,214 112,191" fill="none" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-txt)"/>

      <!-- Gain (1/2) -->
      <circle cx="386" cy="168" r="18" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="2.2"/>
      <text x="386" y="173" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">½</text>
      <line x1="404" y1="168" x2="446" y2="168" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-txt)"/>
      <!-- 2-step Delay block [delta(n-2) / z^-2] -->
      <rect x="452" y="151" width="96" height="34" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2"/>
      <text x="500" y="172" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">δ(n−2) [z⁻²]</text>
      <text x="580" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-purple)">½ε(n−2)</text>
      <line x1="548" y1="168" x2="600" y2="168" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-txt)"/>

      <!-- Output summer (+) at (624, 168) -->
      <circle cx="624" cy="168" r="18" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2.4"/>
      <text x="624" y="174" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-green)">+</text>
      <line x1="642" y1="168" x2="704" y2="168" stroke="var(--accent-green)" stroke-width="2.3" marker-end="url(#u4b2-arr-g)"/>
      <circle cx="712" cy="168" r="3.8" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.8"/>
      <text x="722" y="165" font-size="12" font-weight="800" fill="var(--accent-green)">h₂(n)</text>
      <text x="722" y="180" font-size="9.5" fill="var(--text-muted)">[çıkış y(n)]</text>
    </svg>
    <div class="diagram-caption">Şekil 23.4 (Aufgabe 4.24d): \(H_2(z)\) için minimum gecikmeli (\(n_0 = 1\)) kausal donanım blok şeması (resmi çözüm S. 64 ile birebir uyumlu; parantez içinde donanım \(z\)-notasyonu gösterilmiştir).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Zaman Alanında Birebir Konvolüsyon Doğrulaması: \((h_1 * h_2)(n) \stackrel{?}{=} \delta(n - 1)\)</div>
    <p>Aufgabe 4.23’ten \(h_1 = \{0,\, \frac{1}{2},\, 0,\, -\frac{1}{8},\, -\frac{1}{8},\, \dots\}\) ve 4.24’ten \(h_2 = \{2,\, 0,\, \frac{1}{2},\, \frac{1}{2},\, \frac{1}{2},\, \dots\}\). İlk 5 adımı doğrudan çarpıp toplayalım:</p>
    <ul>
      <li>\(n = 0\): \(h_1(0)h_2(0) = 0\cdot 2 = \mathbf{0}\) ✓</li>
      <li>\(n = 1\): \(h_1(1)h_2(0) + h_1(0)h_2(1) = \frac{1}{2}\cdot 2 + 0\cdot 0 = \mathbf{1}\) ✓ (Tam 1 adım gecikmiş birim darbe!)</li>
      <li>\(n = 2\): \(h_1(2)h_2(0) + h_1(1)h_2(1) + h_1(0)h_2(2) = 0\cdot 2 + \frac{1}{2}\cdot 0 + 0\cdot\frac{1}{2} = \mathbf{0}\) ✓</li>
      <li>\(n = 3\): \(h_1(3)h_2(0) + h_1(2)h_2(1) + h_1(1)h_2(2) + 0 = \left(-\frac{1}{8}\right)\cdot 2 + 0 + \frac{1}{2}\cdot\frac{1}{2} = -\frac{1}{4} + \frac{1}{4} = \mathbf{0}\) ✓</li>
      <li>\(n = 4\): \(h_1(4)h_2(0) + h_1(3)h_2(1) + h_1(2)h_2(2) + h_1(1)h_2(3) = \left(-\frac{1}{8}\right)\cdot 2 + 0 + 0 + \frac{1}{2}\cdot\frac{1}{2} = -\frac{1}{4} + \frac{1}{4} = \mathbf{0}\) ✓</li>
    </ul>
    <p>Her adım kusursuzca \(\delta(n - 1)\)’i üretiyor!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Kausal Olmak, BIBO-Kararlı Olmak Demek Değildir!</div>
    <p>\(H_2(z)\) için \(n_0 = 1\) seçtiğimizde sistem <strong>kausal (gerçeklenebilir)</strong> oldu, ancak paydada \(z_{\mathrm{P}} = 1\) kutbu (birim çember üzerinde!) bulunduğundan \(\sum |h_2(n)| = 2 + \frac{1}{2} + \frac{1}{2} + \dots = \infty\) olur; yani \(H_2(z)\) <strong>BIBO-kararlı değildir</strong> (sınırda kararlı bir akümülatördür)! Sebebi: \(H_1(z)\) DC bileşeni (\(z=1\)) tamamen sıfırladığı için ters filtre \(H_2(z)\)’nin DC’de sonsuz kazanca ihtiyaç duymasıdır.</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 23 -->
<div class="practice-card" id="st23-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 23 (Soru Tipi 23 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">Dekonvolüsyon • Basamak→Dürtü • Kausal Ters Filtre</span>
  </div>
  <p><strong>a)</strong> Bir kaskad devrede \(h_1(n) = \delta(n) + 2\delta(n - 1) + 2\delta(n - 2)\) ve \(h_3(n) = h_1(n)*h_2(n) = \delta(n - 1) + 3\delta(n - 2) + 4\delta(n - 3) + 2\delta(n - 4)\) verilmektedir. \(H_1(z)\)’nin kutup ve sıfırlarını, \(h_2(n)\) dizisini ve \(H_2(z)\)’nin yakınsama bölgesini (KB) belirleyiniz.<br />
  <strong>b)</strong> Kausal bir LSI sisteminin basamak yanıtı \(g_{\varepsilon}(n) = n\left(\frac{1}{3}\right)^n \varepsilon(n)\) olarak veriliyor. \(G_{\varepsilon}(z)\), \(H_1(z)\) (KB ile birlikte) ve \(h_1(n)\) ifadelerini satır satır bulunuz.<br />
  <strong>c)</strong> b) şıkkındaki \(H_1(z)\) sisteminin ardına \(H_1(z)\cdot H_2(z) = z^{-n_0}\) şartını sağlayan bir \(H_2(z)\) ters filtresi bağlanacaktır. \(H_2(z)\)’nin kausal olabilmesi için en küçük tam sayı \(n_0\) kaçtır? Bu \(n_0\) için sadeleştirilmiş \(h_2(n)\) dürtü yanıtını bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(w = z^{-1}\) yazıp \(H_3(z)\) polinomunu \(H_1(z)\) polinomuna uzun bölme ile böl. (b) Önce \(n a^n \varepsilon(n)\) dönüşümünde \(a = 1/3\) koy, sonra \(H_1(z) = G_{\varepsilon}(z)(1 - z^{-1})\) kullan. (c) \(H_2(z) = z^{-n_0}/H_1(z)\) ifadesinde \((1 - \frac{1}{3}z^{-1})^2\) karesini açıp paydadaki \(\frac{1}{3}z^{-1}\)’i yukarı \(3z\) olarak çıkar!</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(H_2(z) = H_3(z)/H_1(z)\); sıfırlar için \(z^2 + 2z + 2 = 0\). (b) \(h_1(n) = g_{\varepsilon}(n) - g_{\varepsilon}(n-1)\) ve \(\left(\frac{1}{3}\right)^{n-1} = 3\left(\frac{1}{3}\right)^n\). (c) \(\varepsilon(n+1) = \delta(n+1) + \delta(n) + \varepsilon(n-1)\) ve \(\varepsilon(n) = \delta(n) + \varepsilon(n-1)\) özdeşliklerini kullan!</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: (a) \(H_1(z)\) sıfırları \(z_{\mathrm{N}1,2} = -1 \pm j\), \(h_2(n) = \delta(n-1) + \delta(n-2)\). (b) \(h_1(n) = (3 - 2n)\left(\frac{1}{3}\right)^n \varepsilon(n-1)\) (\(\text{KB}: |z| > \frac{1}{3}\)). (c) Minimum \(n_0 = 1\) ve \(h_2(n) = 3\delta(n) + \delta(n-1) + \frac{4}{3}\varepsilon(n-2)\)!</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik 23)</summary>
    <div class="sol-body">
      <p><strong>a) Dekonvolüsyon &amp; PN Analizi:</strong></p>
      <ul>
        <li>\(H_1(z) = 1 + 2z^{-1} + 2z^{-2} = \dfrac{z^2 + 2z + 2}{z^2}\) (\(\text{KB}_{H_1}: |z| > 0\)).</li>
        <li>Kutuplar: \(z_{\mathrm{P}1,2} = 0\) (2-katlı). Sıfırlar: \(z^2 + 2z + 2 = 0 \implies z_{\mathrm{N}1,2} = \dfrac{-2 \pm \sqrt{4 - 8}}{2} = \dfrac{-2 \pm 2j}{2} = -1 \pm j\).</li>
        <li>\(H_3(z) = z^{-1} + 3z^{-2} + 4z^{-3} + 2z^{-4}\). \(w = z^{-1}\) ile uzun bölme:
          <br />1. adım: \(w / 1 = w \implies (w + 3w^2 + 4w^3 + 2w^4) - w(1 + 2w + 2w^2) = w^2 + 2w^3 + 2w^4\).
          <br />2. adım: \(w^2 / 1 = w^2 \implies (w^2 + 2w^3 + 2w^4) - w^2(1 + 2w + 2w^2) = 0\).
        </li>
        <li>Sonuç: \(H_2(z) = z^{-1} + z^{-2} \rcorr \mathbf{h_2(n) = \delta(n - 1) + \delta(n - 2)}\), \(\mathbf{\text{KB}_{H_2}: |z| > 0}\). (Toplam kontrolü: \((1+2+2)\cdot(1+1) = 10 = 1+3+4+2\) ✓!)</li>
      </ul>
      <p><strong>b) Basamak Yanıtından \(H_1(z)\) ve \(h_1(n)\):</strong></p>
      <ul>
        <li>\(a = \frac{1}{3}\) ile \(G_{\varepsilon}(z) = \dfrac{\frac{1}{3}z^{-1}}{\left(1 - \frac{1}{3}z^{-1}\right)^2} = \dfrac{\frac{1}{3}z}{\left(z - \frac{1}{3}\right)^2}\), \(\text{KB}: |z| > \frac{1}{3}\).</li>
        <li>\(H_1(z) = G_{\varepsilon}(z)(1 - z^{-1}) = \dfrac{\frac{1}{3}z^{-1}(1 - z^{-1})}{\left(1 - \frac{1}{3}z^{-1}\right)^2}\), çift kutup \(z_{\mathrm{P}1,2} = \frac{1}{3}\), kausal \(\mathbf{\text{KB}: |z| > \frac{1}{3}}\).</li>
        <li>Zaman alanında \(n = 0\) terimi sıfır olduğu için \(n(1/3)^n\varepsilon(n) = n(1/3)^n\varepsilon(n-1)\) ve \((1/3)^{n-1} = 3(1/3)^n\):
          \[ h_1(n) = \big[n - 3(n - 1)\big]\left(\frac{1}{3}\right)^n \varepsilon(n - 1) = \mathbf{(3 - 2n)\left(\frac{1}{3}\right)^n \varepsilon(n - 1)} \]
        </li>
        <li>Kontrol: \(h_1(0) = 0,\, h_1(1) = \frac{1}{3},\, h_1(2) = -\frac{1}{9},\, h_1(3) = -\frac{3}{27} = -\frac{1}{9}\) ✓!</li>
      </ul>
      <p><strong>c) Kausal Ters Filtre \(H_2(z)\):</strong></p>
      <ul>
        <li>\(H_2(z) = \dfrac{z^{-n_0}}{H_1(z)} = 3 z^{-n_0}\cdot\dfrac{1}{1 - z^{-1}}\cdot\left(z - \dfrac{2}{3} + \dfrac{1}{9}z^{-1}\right)\).</li>
        <li>Zaman alanında: \(h_2(n) = 3\delta(n - n_0) * \varepsilon(n) * \left[\delta(n + 1) - \frac{2}{3}\delta(n) + \frac{1}{9}\delta(n - 1)\right]\).</li>
        <li>İç konvolüsyonu \(\varepsilon(n+1) = \delta(n+1)+\delta(n)+\varepsilon(n-1)\) ve \(\varepsilon(n)=\delta(n)+\varepsilon(n-1)\) ile sadeleştir:
          \[ \varepsilon(n+1) - \frac{2}{3}\varepsilon(n) + \frac{1}{9}\varepsilon(n-1) = \delta(n+1) + \left(1 - \frac{2}{3}\right)\delta(n) + \left(1 - \frac{2}{3} + \frac{1}{9}\right)\varepsilon(n-1) = \delta(n+1) + \frac{1}{3}\delta(n) + \frac{4}{9}\varepsilon(n-1) \]
        </li>
        <li>\(3\delta(n - n_0)\) ile konvolüsyon: \(h_2(n) = 3\delta(n - n_0 + 1) + \delta(n - n_0) + \frac{4}{3}\varepsilon(n - n_0 - 1)\).</li>
        <li>İlk darbe \(n = n_0 - 1\)’de olduğu için kausalite (\(n \ge 0\)) adına minimum <strong>\(n_0 = 1\)</strong>! Yerine koyunca:
          \[ \mathbf{h_2(n) = 3\delta(n) + \delta(n - 1) + \frac{4}{3}\varepsilon(n - 2)} \]
        </li>
        <li>Konvolüsyon kontrolü: \((h_1*h_2)(1) = \frac{1}{3}\cdot 3 = 1\); \((h_1*h_2)(2) = (-\frac{1}{9})\cdot 3 + \frac{1}{3}\cdot 1 = 0\); \((h_1*h_2)(3) = (-\frac{1}{9})\cdot 3 + (-\frac{1}{9})\cdot 1 + \frac{1}{3}\cdot\frac{4}{3} = 0\) ✓!</li>
      </ul>
    </div>
  </details>
</div>

<!-- ======================================================================
     SORU TİPİ 24: AUFGABE 4.25, 4.26
     İdeal Ayrık Türevleyici & Bandpass-Abtastung (Bant Geçiren Örnekleme)
     ====================================================================== -->
<div class="rezept-box" id="st-24">
  <div class="rezept-title">🧪 SORU TİPİ 24 (Aufgabe 4.25, 4.26) — Çözüm Tarifi (Rezept): İdeal Ayrık Türevleyici &amp; Bandpass-Abtastung (Bant Geçiren Örnekleme)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda sürekli bir ideal filtrenin (örneğin <span class="de-term" data-tr="İdeal türevleyici — çıkışta giriş sinyalinin zaman türevini veren, frekansta j2πf ile çarpan sistem">idealer Differentiator</span> \(H(f) = j2\pi f\)) zaman-ayrık alanda \(|f| \le \frac{1}{2}\) içinde taklit edilmesi ve kausal yaklaşımının <strong>DTFT</strong> (<em>Discrete-Time Fourier Transform / Zeitdiskrete Fourier-Transformation</em> — Ayrık Zamanlı Fourier Dönüşümü) genlik çizimi isteniyorsa; <em>veya</em> yalnızca \(f_1 < |f| < f_2\) aralığında sıfırdan farklı bir <span class="de-term" data-tr="Bant geçiren sinyal — spektrumu sıfır frekansının çevresinde değil, belirli bir alt ve üst kesim frekansı arasında toplanan sinyal">Bandpass-Signal</span>, en yüksek frekansın 2 katından <strong>daha düşük</strong> bir hızla örneklenip (<span class="de-term" data-tr="Bant geçiren örnekleme / alt-örnekleme — aradaki boş frekans bandını kullanarak Nyquist 2·f_max sınırının altında örtüşmesiz örnekleme">Bandpass-Abtastung / Unterabtastung</span>) geri kazanılmak isteniyorsa bu tarif uygulanır:</p>
  <ol>
    <li><strong>Ayrık İdeal Filtre Tasarımı (1-Periyotluk Şartı!):</strong> Her ayrık zamanlı filtrenin DTFT spektrumu \(H_{\mathrm{a}}(f)\) zorunlu olarak <strong>1-periyodik</strong> olmalıdır! Sürekli hedef \(H(f)\) fonksiyonunu önce \(\operatorname{rect}(f)\) ile \(|f| \le \frac{1}{2}\) aralığına kes, sonra Dirac tarağıyla konvolüsyona sokup her tam sayıya kopyala: \(H_{\mathrm{a}}(f) = [H(f)\cdot\operatorname{rect}(f)] * \sum_{n=-\infty}^{\infty} \delta(f - n)\).</li>
    <li><strong>Dürtü Yanıtı \(h(n)\) İçin İki Eşdeğer Yol:</strong> Ya doğrudan ters DTFT integralini al (\(h(n) = \int_{-1/2}^{1/2} H_{\mathrm{a}}(f)\,e^{j2\pi f n}\,\mathrm{d}f\)), ya da sürekli <strong>FT</strong> (<em>Fourier-Transformation</em> — Sürekli Zamanlı Fourier Dönüşümü) kurallarıyla \(h_{\mathrm{a}}(t)\)’yi bulup \(t = n\) tam sayılarında örnekle! \(n = 0\) değerini payda sıfırlandığı için her zaman ayrı hesapla: \(h(0) = \int_{-1/2}^{1/2} H_{\mathrm{a}}(f)\,\mathrm{d}f\).</li>
    <li><strong>Kausal FIR Yaklaşımında Yarım-Açı Euler Hilesi:</strong> \(1 - e^{-j2\alpha}\) biçimindeki her DTFT ifadesinde <strong>tam ortadaki fazı (\(e^{-j\alpha}\))</strong> dışarı al: \(1 - e^{-j2\alpha} = e^{-j\alpha}\left(e^{+j\alpha} - e^{-j\alpha}\right) = 2j\sin(\alpha)\,e^{-j\alpha}\). Modül alırken \(|e^{-j\alpha}| = 1\) düşer ve geriye tertemiz \(|H_0(f)| = 2|\sin(\alpha)|\) kalır!</li>
    <li><strong>Bandpass-Abtastung Kopyalama Testi:</strong> Örnekleme hızı \(r = \frac{1}{T}\) verildiğinde, örneklenmiş spektrum \(S_{\mathrm{a}}(f) = r\sum_{k=-\infty}^{\infty} S(f - kr)\)’dir. Özgün \(S(f)\)’nin negatif bandı \(L_0 = (-f_2, -f_1)\) ile pozitif bandı \(R_0 = (+f_1, +f_2)\) aralıklarını \(k = 0, \pm 1, \pm 2\) için \(+kr\) kaydır ve aralıkların çakışıp çakışmadığını tablo hâlinde doğrula!</li>
    <li><strong>İdeal Bandpass (BP) ile Geri Kazanım:</strong> Örtüşme yoksa özgün \(f_1 < |f| < f_2\) bantlarını tam kesip çıkaran ideal <strong>BP</strong> (<em>Bandpass</em> — Bant Geçiren Filtre) seçilir: merkez frekansı \(f_{\mathrm{m}} = \frac{f_1 + f_2}{2}\), bant genişliği \(B = f_2 - f_1\), geçirme bandı kazancı ise örneklemedeki \(r\) genlik çarpanını iptal eden <strong>\(\frac{1}{r} = T\)</strong>!</li>
  </ol>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>DTFT</strong></td><td><em>Discrete-Time Fourier Transform / Zeitdiskrete FT</em></td><td>Ayrık zamanlı dizinin 1-periyodik sürekli frekans spektrumu</td><td>dönüşüm</td></tr>
        <tr><td><strong>FT</strong></td><td><em>Fourier-Transformation</em></td><td>Sürekli zamanlı sinyallerin frekans spektrumuna dönüşümü</td><td>dönüşüm</td></tr>
        <tr><td><strong>BP / TP</strong></td><td><em>Bandpass / Tiefpass</em></td><td>Bant geçiren filtre / Alçak geçiren filtre</td><td>filtre türü</td></tr>
        <tr><td>\(\operatorname{rect}(x),\, \operatorname{si}(x)\)</td><td><em>Rechteckfunktion / si-Funktion (RWTH)</em></td><td>\(|x| < \frac{1}{2}\)’de \(1\) olan dikdörtgen / \(\operatorname{si}(x) := \frac{\sin(x)}{x}\) (\(\pi\) gizli değil!)</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(H_{\mathrm{a}}(f),\, H_0(f)\)</td><td><em>Idealer / genäherter zeitdiskreter Frequenzgang</em></td><td>İdeal ayrık türevleyici spektrumu / 2-terimli kausal yaklaşım spektrumu</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(f_0,\, f_{\mathrm{m}},\, B\)</td><td><em>Eckfrequenz / Mittenfrequenz / Bandbreite</em></td><td>Alt bant sınırı, BP merkez frekansı ve tek yanlı bant genişliği</td><td>\(\mathrm{Hz} = \mathrm{s}^{-1}\)</td></tr>
        <tr><td>\(r = 1/T\)</td><td><em>Abtastrate (Sampling Rate)</em></td><td>Örnekleme hızı (saniyedeki örnek sayısı)</td><td>\(\mathrm{Hz} = \mathrm{s}^{-1}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.25 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-25">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.25 — İdeal Ayrık Türevleyici \(H_{\mathrm{a}}(f)\), \(h(n) = \dfrac{(-1)^n}{n}\) İspatı &amp; Kausal Yaklaşım \(h_0(n)\)</div>
    <span class="page-ref">PDF S. 26 (Kitap S. 20) • Çözüm PDF S. 70 (Kitap S. 64)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Sürekli zamanlı <span class="de-term" data-tr="İdeal türevleyici — çıkışta girişin zaman türevini veren sistem">idealer Differentiator</span> transfer fonksiyonu \(H(f) = j2\pi f\)’tir. Bir zaman-ayrık sistem bu transfer fonksiyonunu \(|f| \le \frac{1}{2}\) aralığında olabildiğince iyi yaklaşıklayacaktır.<br />
    <strong>a)</strong> İdeal zaman-ayrık türevleyicinin transfer fonksiyonu \(H_{\mathrm{a}}(f)\)’yi çiziniz.<br />
    <strong>b)</strong> Filtrenin dürtü yanıtının \(n \neq 0\) için \(h(n) = \dfrac{(-1)^n}{n}\) olduğunu gösteriniz. \(h(0)\) hangi değeri almalıdır?<br />
    <strong>c)</strong> \(h(n)\) dürtü yanıtına yalın, kausal bir yaklaşım \(h_0(n) = \delta(n) - \delta(n - 2)\) olarak verilmektedir. İlgili transfer fonksiyonunu (genlik / <em>Betrag</em>) çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Sayısal Bir Dizinin "Eğimini" Nasıl Ölçersin?</div>
    <p>Sürekli dünyada türev almak, bir eğrinin anlık eğimini bulmaktır ve Fourier dünyasında frekansı \(j2\pi f\) ile çarpmak demektir (yüksek frekanslar hızlı değiştiği için daha büyük türev verir!). Ayrık zamanda ise frekans ekseni \([-1/2,\, +1/2]\) aralığı dışına çıktığında kendisini tekrar eder (1-periyodiklik!). Bu yüzden \(j2\pi f\) doğrusu her \(1\) birimlik frekans penceresinde baştan başlayıp bir <strong>testere dişi (Sägezahn)</strong> oluşturur! Bu keskin uçurumlar yüzünden ideal ayrık türevleyicinin dürtü yanıtı \(h(n) = (-1)^n / n\) sonsuz uzunlukta ve nedensel olmayan (geleceğe de bakan) bir dizidir. Gerçek bir işlemcide kullanmak için onu sadece merkezindeki \(n = -1, 0, +1\) noktalarından kesip (\(h(-1)=+1,\, h(0)=0,\, h(+1)=-1\)) 1 adım sağa kaydırarak kausal hâle getirdiğimizde tam olarak <strong>\(h_0(n) = \delta(n) - \delta(n - 2)\)</strong> (merkezi fark filtresi!) elde ederiz!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): İdeal ayrık türevleyici H_a(f)’nin 1-periyodik denklemini kur">
      <p>Normalize örnekleme aralığı \(T = 1\) iken her ayrık zamanlı filtrenin DTFT spektrumu \(H_{\mathrm{a}}(f) = \sum_{n=-\infty}^{\infty} h(n)\,e^{-j2\pi f n}\) mutlaka <strong>1-periyodiktir</strong> (\(H_{\mathrm{a}}(f + 1) = H_{\mathrm{a}}(f)\)).</p>
      <p>Temel dönem olan \(|f| < \frac{1}{2}\) içinde \(H_{\mathrm{a}}(f) = j2\pi f\) olsun istiyoruz. Bu pencereyi \(\operatorname{rect}(f)\) ile kesip Dirac tarağı \(\sum_{n=-\infty}^{\infty} \delta(f - n)\) ile konvolüsyona sokarak tüm tam sayı merkezlere (\(f = 0, \pm 1, \pm 2, \dots\)) kopyalarız:</p>
      \[ \boxed{H_{\mathrm{a}}(f) = \big[j2\pi f \cdot \operatorname{rect}(f)\big] * \sum_{n=-\infty}^{\infty} \delta(f - n)} \]
      <p>Uç noktalar: \(f \to +\frac{1}{2}^-\) iken \(H_{\mathrm{a}}(f) \to j2\pi\left(+\frac{1}{2}\right) = +j\pi\); \(f \to -\frac{1}{2}^+\) iken \(H_{\mathrm{a}}(f) \to j2\pi\left(-\frac{1}{2}\right) = -j\pi\). Yani \(H_{\mathrm{a}}(f)\) tamamen <strong>saf sanal (imajiner)</strong> bir 1-periyodik testere dalgasıdır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ayrık sistemin transfer fonksiyonu sürekli \(j2\pi f\) gibi sonsuza büyüyemez; \([-1/2, +1/2]\) aralığındaki eğik doğru parçası her \(1\) birimlik periyotta tekrar ederek testere grafiğini oluşturur.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b — Yöntem 1): Doğrudan ters DTFT integrali ile h(n) ve h(0) ispatı">
      <p>Ters DTFT formülü bir periyotluk integraldir: \(h(n) = \int_{-1/2}^{1/2} H_{\mathrm{a}}(f)\,e^{+j2\pi f n}\,\mathrm{d}f\). Temel aralıkta \(H_{\mathrm{a}}(f) = j2\pi f\) olduğundan:</p>
      \[ h(n) = \int_{-1/2}^{1/2} j2\pi f\,e^{j2\pi f n}\,\mathrm{d}f \]
      <p><strong>Durum 1 (\(n = 0\)):</strong> \(e^{0} = 1\) olduğundan integrand \(j2\pi f\) tek fonksiyonudur ve simetrik \([-\frac{1}{2}, +\frac{1}{2}]\) aralığında integral sıfırdır (açıkça hesaplayalım):</p>
      \[ \boxed{h(0) = \int_{-1/2}^{1/2} j2\pi f\,\mathrm{d}f = j2\pi \left[\frac{f^2}{2}\right]_{-1/2}^{1/2} = j2\pi\left(\frac{1}{8} - \frac{1}{8}\right) = 0} \]
      <p><strong>Durum 2 (\(n \neq 0\)):</strong> Kısmi integrasyon (<span class="de-term" data-tr="Kısmi integrasyon — ∫ u·v' dx = [u·v] − ∫ u'·v dx çarpım türevi ters kuralı">partielle Integration</span>) uygulayalım! Seçimimiz:</p>
      \[ u(f) = f \implies u'(f) = 1, \qquad v'(f) = j2\pi\,e^{j2\pi f n} \implies v(f) = \frac{j2\pi}{j2\pi n}\,e^{j2\pi f n} = \frac{1}{n}\,e^{j2\pi f n} \]
      <p>Şimdi \(\int u v' = [u v]_{-1/2}^{1/2} - \int u' v\) kuralını satır satır açalım:</p>
      \[
      \begin{aligned}
      h(n) &= \left[\frac{f}{n}\,e^{j2\pi f n}\right]_{-1/2}^{1/2} - \frac{1}{n}\int_{-1/2}^{1/2} e^{j2\pi f n}\,\mathrm{d}f \\
      &= \left(\frac{1/2}{n}\,e^{+j\pi n} - \frac{-1/2}{n}\,e^{-j\pi n}\right) - \frac{1}{n}\left[\frac{e^{j2\pi f n}}{j2\pi n}\right]_{-1/2}^{1/2}
      \end{aligned}
      \]
      <p>Her tam sayı \(n \in \mathbb{Z}\) için Euler özdeşliği \(e^{\pm j\pi n} = \cos(\pi n) \pm j\sin(\pi n) = (-1)^n \pm j\cdot 0 = (-1)^n\) verir! İki paranteze de yerleştirip sadeleştirelim:</p>
      <ul>
        <li>Birinci parantez: \(\dfrac{1}{2n}(-1)^n - \left(-\dfrac{1}{2n}\right)(-1)^n = \dfrac{1}{2n}(-1)^n + \dfrac{1}{2n}(-1)^n = \dfrac{(-1)^n}{n}\)!</li>
        <li>İkinci parantez: \(-\dfrac{1}{j2\pi n^2}\Big[e^{+j\pi n} - e^{-j\pi n}\Big] = -\dfrac{1}{j2\pi n^2}\Big[(-1)^n - (-1)^n\Big] = 0\)!</li>
      </ul>
      \[ \boxed{h(n) = \frac{(-1)^n}{n} \quad (n \neq 0), \qquad h(0) = 0} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hiçbir hazır FT dönüşüm kuralına yaslanmadan, temel kısmi integrasyon ve \(e^{\pm j\pi n} = (-1)^n\) bilgisiyle sonucu doğrudan ispatladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b — Yöntem 2): Resmi PDF S. 70 (Kitap S. 64) d/dt[si(πt)] yöntemi">
      <p>Resmi çözüm kitapçığı bu ispatı zarif bir sürekli FT çiftiyle yapıyor; her adımını sıfırdan açalım:</p>
      <ol>
        <li>Temel RWTH Fourier çifti: \(\operatorname{si}(\pi t) \fcorr \operatorname{rect}(f)\) (çünkü \(\int_{-1/2}^{1/2} e^{j2\pi f t}\,\mathrm{d}f = \frac{\sin(\pi t)}{\pi t} = \operatorname{si}(\pi t)\)).</li>
        <li>Türev teoremi (<span class="de-term" data-tr="Türev teoremi — zaman alanında d/dt almak frekans alanında j2πf ile çarpmaya eşdeğerdir">Differentiationssatz</span>):
          \[ \frac{\mathrm{d}}{\mathrm{d}t}\operatorname{si}(\pi t) \quad \fcorr \quad j2\pi f \cdot \operatorname{rect}(f) \]
        </li>
        <li>Frekans alanındaki Dirac tarağı konvolüsyonu (\(*\sum \delta(f - n)\)), zaman alanında Dirac tarağıyla çarpmaya (\(\cdot\sum \delta(t - n)\)) dönüşür:
          \[ h_{\mathrm{a}}(t) = \left[\frac{\mathrm{d}}{\mathrm{d}t}\operatorname{si}(\pi t)\right]\cdot \sum_{n=-\infty}^{\infty} \delta(t - n) \]
        </li>
        <li>Şimdi \(\operatorname{si}(\pi t) = \dfrac{\sin(\pi t)}{\pi t}\) ifadesinin bölüm kuralıyla \(\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}\) türevini alalım (\(u = \sin(\pi t) \implies u' = \pi\cos(\pi t)\); \(v = \pi t \implies v' = \pi\)):
          \[ \frac{\mathrm{d}}{\mathrm{d}t}\!\left[\frac{\sin(\pi t)}{\pi t}\right] = \frac{\pi\cos(\pi t)\cdot(\pi t) - \sin(\pi t)\cdot\pi}{(\pi t)^2} = \frac{\cancel{\pi^2} t\cos(\pi t)}{\cancel{\pi^2} t^2} - \frac{\cancel{\pi}\sin(\pi t)}{\pi^{\cancel{2}} t^2} = \frac{\cos(\pi t)}{t} - \frac{1}{t}\cdot\underbrace{\frac{\sin(\pi t)}{\pi t}}_{=\,\operatorname{si}(\pi t)} \]
        </li>
        <li>Şimdi bunu \(t = n \neq 0\) tam sayılarında değerlendirelim: \(\cos(\pi n) = (-1)^n\) ve \(\operatorname{si}(\pi n) = \frac{\sin(\pi n)}{\pi n} = 0\)! Bu yüzden ikinci terim tamamen sıfırlanır ve geriye yalnızca \(\dfrac{(-1)^n}{n}\) kalır:
          \[ h_{\mathrm{a}}(t) = \sum_{n=1}^{\infty}\left(\frac{(-1)^n}{n}\,\delta(t - n) - \frac{(-1)^{-n}}{n}\,\delta(t + n)\right) \implies h(n) = \frac{(-1)^n}{n} \quad (n \neq 0) \]
          (Not: \(n < 0\) için \(t = -m\) (\(m \ge 1\)) konduğunda \(\frac{(-1)^{-m}}{-m} = -\frac{(-1)^{-m}}{m}\) olur; yani \(h(-n) = -h(n)\) tek simetridir!)</li>
        <li>\(t = 0\) anında \(\frac{0}{0}\) belirsizliği çıkar; ya \(\operatorname{si}(\pi t)\) çift ve düzgün fonksiyon olduğundan tepe noktasında eğimi \(\left.\frac{\mathrm{d}}{\mathrm{d}t}\operatorname{si}(\pi t)\right|_{t=0} = 0\) denir ya da PDF’teki gibi \(h(0) = \int_{-1/2}^{1/2} H_{\mathrm{a}}(f)\,\mathrm{d}f = 0\) bulunur!</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem doğrudan integral hem de RWTH çözüm kitabının bölüm kuralı türetimi tamamen aynı sonucu verdi; böylece sınavda hangisi aklına gelirse onu güvenle uygulayabilirsin!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): Kausal yaklaşım h₀(n) = δ(n) − δ(n−2) → H₀(f) ve |H₀(f)|">
      <p><strong>Bu yaklaşım nereden geliyor?</strong> İdeal \(h(n)\)’nin merkezdeki 3 örneğine bakalım: \(h(-1) = \frac{(-1)^{-1}}{-1} = +1\), \(h(0) = 0\), \(h(+1) = \frac{(-1)^1}{1} = -1\). Kırpılmış ideal dizi \(\delta(n+1) - \delta(n-1)\) kausal değildir; \(1\) adım sağa kaydırırsak (çarpı \(z^{-1} \leftrightarrow e^{-j2\pi f}\)) tam olarak <strong>\(h_0(n) = \delta(n) - \delta(n - 2)\)</strong> elde ederiz!</p>
      <p>DTFT tanımını uygulayalım (\(\delta(n) \fcorr 1\) ve \(\delta(n - 2) \fcorr e^{-j2\pi\cdot 2f} = e^{-j4\pi f}\)):</p>
      \[ H_0(f) = 1 - e^{-j4\pi f} \]
      <p>Şimdi tam ortadaki faz çarpanı olan <strong>\(e^{-j2\pi f}\)</strong>’yi ortak paranteze alalım (kontrol: \(e^{-j2\pi f}\cdot e^{+j2\pi f} = e^0 = 1\) ve \(e^{-j2\pi f}\cdot e^{-j2\pi f} = e^{-j4\pi f}\)):</p>
      \[ H_0(f) = e^{-j2\pi f}\cdot\underbrace{\left(e^{+j2\pi f} - e^{-j2\pi f}\right)}_{=\, 2j\sin(2\pi f)} = \boxed{2j\sin(2\pi f)\,e^{-j2\pi f}} \]
      <p><strong>Genlik (Betrag) \(|H_0(f)|\):</strong> Çarpımın modülü modüllerin çarpımıdır; \(|2j| = 2\) ve \(|e^{-j2\pi f}| = 1\) olduğundan:</p>
      \[ \boxed{|H_0(f)| = |2j|\cdot|\sin(2\pi f)|\cdot\underbrace{|e^{-j2\pi f}|}_{=\,1} = 2\left|\sin(2\pi f)\right|} \]
      <p><strong>Kritik Noktalar ve Küçük Frekans Eğimi:</strong></p>
      <ul>
        <li>Sıfırlar: \(\sin(2\pi f) = 0 \implies f = 0,\, \pm\frac{1}{2},\, \pm 1, \dots\) (Dikkat: \(f = \pm\frac{1}{2}\) Nyquist kenarında ideal türevleyici \(\pi\) değerindeyken \(|H_0(\frac{1}{2})| = 0\)’a çöker!).</li>
        <li>Tepeler: \(|\sin(2\pi f)| = 1 \implies f = \pm\frac{1}{4},\, \pm\frac{3}{4}\) noktalarında \(|H_0(f)| = 2\).</li>
        <li>Küçük \(|f|\) yaklaşımı (\(\sin(x) \approx x\)): \(2j\sin(2\pi f) \approx 2j\cdot(2\pi f) = \mathbf{j4\pi f}\) (ideal \(j2\pi f\)’in tam \(2\) katı eğim; çünkü merkezi fark \(\frac{s(n)-s(n-2)}{2}\) formülündeki \(\frac{1}{2}\) katsayısı burada dışarıda bırakılmış!).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yarım-açı faktörleştirmesiyle hem lineer faz gecikmesini (\(e^{-j2\pi f} \implies\) 1 örnek sabit gecikme) hem genlik grafiğini \(|H_0(f)| = 2|\sin(2\pi f)|\) hem de PDF S. 70’te çizilen \(2j\sin(2\pi f)\) ve teğet \(j4\pi f\) doğrusunun kökenini eksiksiz açıkladık.</div>
    </div>
  </div>

  <!-- SVG 4.25a: Periodic Sawtooth H_a(f) -->
  <div class="diagram-box">
    <svg id="u4b2-svg-4-25-a" viewBox="0 0 780 215" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.25a İdeal Ayrık Türevleyici Periyodik Testere Grafiği H_a(f)">
      <defs>
        <marker id="u4b2-arr-25a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <rect x="8" y="8" width="764" height="198" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="24" y="28" font-size="12" font-weight="800" fill="var(--rwth-blue)">a) İdeal Ayrık Türevleyici: H_a(f) = [j2πf · rect(f)] * ∑ δ(f − n)  (1-Periyodik Saf Sanal Testere)</text>
      <!-- Axes: center x=390, y=116; 1 unit in f = 130px => 0.5 = 65px; +j*pi at y=54, -j*pi at y=178 -->
      <line x1="36" y1="116" x2="744" y2="116" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#u4b2-arr-25a)"/>
      <line x1="390" y1="194" x2="390" y2="38" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#u4b2-arr-25a)"/>
      <text x="752" y="120" font-size="11.5" font-weight="800" fill="var(--text)">f</text>
      <text x="400" y="47" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">H_a(f)</text>
      <!-- Dashed horizontal guides at +j*pi and -j*pi -->
      <line x1="65" y1="54" x2="715" y2="54" stroke="var(--border)" stroke-width="1.1" stroke-dasharray="4,3"/>
      <line x1="65" y1="178" x2="715" y2="178" stroke="var(--border)" stroke-width="1.1" stroke-dasharray="4,3"/>
      <text x="382" y="58" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">+jπ</text>
      <text x="382" y="182" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−jπ</text>
      <!-- Fundamental period highlight [-0.5, +0.5] = [325, 455] -->
      <rect x="325" y="54" width="130" height="124" fill="var(--rwth-blue)" opacity="0.08"/>
      <!-- Sawtooth teeth: centers at -2(130), -1(260), 0(390), +1(520), +2(650); half-width = 65 -->
      <!-- Tooth n=-2: [65..195] -->
      <line x1="65" y1="178" x2="195" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <line x1="195" y1="54" x2="195" y2="178" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <!-- Tooth n=-1: [195..325] -->
      <line x1="195" y1="178" x2="325" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <line x1="325" y1="54" x2="325" y2="178" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <!-- Tooth n=0 (main): [325..455] -->
      <line x1="325" y1="178" x2="455" y2="54" stroke="var(--accent-cyan)" stroke-width="3.2"/>
      <line x1="455" y1="54" x2="455" y2="178" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <!-- Tooth n=+1: [455..585] -->
      <line x1="455" y1="178" x2="585" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <line x1="585" y1="54" x2="585" y2="178" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <!-- Tooth n=+2: [585..715] -->
      <line x1="585" y1="178" x2="715" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <!-- Axis ticks and labels -->
      <text x="130" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">−2</text>
      <text x="260" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">−1</text>
      <text x="325" y="133" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">−½</text>
      <text x="455" y="133" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">+½</text>
      <text x="520" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">1</text>
      <text x="650" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">2</text>
      <text x="46" y="110" font-size="13" font-weight="800" fill="var(--text-muted)">…</text>
      <text x="722" y="110" font-size="13" font-weight="800" fill="var(--text-muted)">…</text>
    </svg>
    <div class="diagram-caption">Şekil 24.1 (Aufgabe 4.25a): İdeal ayrık türevleyici \(H_{\mathrm{a}}(f)\) — temel bant \([-\frac{1}{2}, +\frac{1}{2}]\) (turkuaz vurgu) her tam sayı frekansta periyodik olarak tekrarlanır.</div>
  </div>

  <!-- SVG 4.25c: 2-panel Magnitude |H0(f)| = 2|sin(2pi f)| AND PDF S.64 2j sin(2pi f) -->
  <div class="diagram-box">
    <svg id="u4b2-svg-4-25-c" viewBox="0 0 780 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.25c Genlik |H0(f)| = 2|sin(2πf)| ve PDF S. 64 2j sin(2πf) grafikleri">
      <defs>
        <marker id="u4b2-arr-25c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <!-- Left panel: Magnitude |H0(f)| = 2|sin(2pi f)| -->
      <rect x="8" y="8" width="374" height="204" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="195" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">c) Sorulan Genlik (Betrag): |H₀(f)| = 2|sin(2πf)|</text>
      <!-- Axis: center x=195, base y=172; 1 unit f = 144px => 0.5 = 72px, 0.25 = 36px; height 2 = 96px (y=76) -->
      <line x1="26" y1="172" x2="366" y2="172" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-25c)"/>
      <line x1="195" y1="190" x2="195" y2="42" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-25c)"/>
      <text x="368" y="185" font-size="10.5" font-weight="700" fill="var(--text-muted)">f</text>
      <text x="203" y="52" font-size="10.5" font-weight="800" fill="var(--accent-green)">|H₀(f)|</text>
      <line x1="48" y1="76" x2="342" y2="76" stroke="var(--border)" stroke-width="1.1" stroke-dasharray="3,3"/>
      <text x="188" y="80" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-green)">2</text>
      <!-- Ideal |2*H_a(f)| = 4pi|f| tangent near 0: slope at f=0.25 -> pi = 3.14 => height 150px, so at f=0.16 (~23px) height 96px -->
      <line x1="172" y1="76" x2="195" y2="172" stroke="var(--accent-amber)" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="195" y1="172" x2="218" y2="76" stroke="var(--accent-amber)" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="223" y="68" font-size="9.5" font-weight="700" fill="var(--accent-amber)">4π|f| teğeti</text>
      <!-- 4 rectified arches on [-1,-0.5], [-0.5,0], [0,0.5], [0.5,1] => x: 51..123, 123..195, 195..267, 267..339 -->
      <path d="M 51,172 C 63,76 111,76 123,172 C 135,76 183,76 195,172 C 207,76 255,76 267,172 C 279,76 327,76 339,172" fill="none" stroke="var(--accent-green)" stroke-width="2.8"/>
      <!-- Ticks -->
      <text x="51" y="187" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="123" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−½</text>
      <text x="159" y="187" text-anchor="middle" font-size="9" fill="var(--accent-green)">−¼</text>
      <text x="231" y="187" text-anchor="middle" font-size="9" fill="var(--accent-green)">+¼</text>
      <text x="267" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">+½</text>
      <text x="339" y="187" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+1</text>

      <!-- Right panel: Official PDF S.64 plot of 2j sin(2pi f) with j4pi f tangent -->
      <rect x="398" y="8" width="374" height="204" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="585" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Resmi PDF S. 64 Çizimi: 2j·sin(2πf) (Fazsız Genlik)</text>
      <!-- Center x=585, y=118; 1 unit f = 144px; +-2j = +-54px => y=64 and y=172 -->
      <line x1="416" y1="118" x2="756" y2="118" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-25c)"/>
      <line x1="585" y1="196" x2="585" y2="42" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-25c)"/>
      <text x="758" y="131" font-size="10.5" font-weight="700" fill="var(--text-muted)">f</text>
      <text x="593" y="52" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">2j sin(2πf)</text>
      <text x="577" y="68" text-anchor="end" font-size="10" font-weight="800" fill="var(--rwth-blue)">+2j</text>
      <text x="577" y="175" text-anchor="end" font-size="10" font-weight="800" fill="var(--rwth-blue)">−2j</text>
      <!-- Tangent j4pi f at origin: slope at f=0.25 -> pi/2 * 54px = 84.8px, so at dx=26px dy=64px -->
      <line x1="559" y1="182" x2="611" y2="54" stroke="var(--accent-red)" stroke-width="1.7" stroke-dasharray="4,3"/>
      <text x="554" y="191" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-red)">j4πf</text>
      <!-- Sine curve 2j sin(2pi f) over [-1, 1] => x from 441 to 729 (zeros at 441, 513, 585, 657, 729) -->
      <path d="M 441,118 C 453,64 501,64 513,118 C 525,172 573,172 585,118 C 597,64 645,64 657,118 C 669,172 717,172 729,118" fill="none" stroke="var(--rwth-blue)" stroke-width="2.7"/>
      <text x="441" y="134" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="513" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−½</text>
      <text x="657" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">+½</text>
      <text x="729" y="134" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+1</text>
    </svg>
    <div class="diagram-caption">Şekil 24.2 (Aufgabe 4.25c): Solda soruda istenen mutlak genlik \(|H_0(f)| = 2|\sin(2\pi f)|\); sağda resmi çözüm S. 64’te çizilen işaretli imajiner kısım \(2j\sin(2\pi f)\) ve orijin teğeti \(j4\pi f\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p><strong>1) Sabit sinyal (DC) testi:</strong> Sabit bir dizinin türevi sıfırdır! Hem ideal türevleyicide \(H_{\mathrm{a}}(0) = 0\) hem de kausal yaklaşımda \(H_0(0) = 1 - 1 = 0\) (\(\sum h_0(n) = 1 - 1 = 0\)) çıkar ✓!<br />
    <strong>2) Hızlı değişim (Nyquist) testi:</strong> En yüksek ayrık frekans \(f = \frac{1}{2}\) alternatif dizidir: \(s(n) = (-1)^n = \{+1, -1, +1, -1, \dots\}\). \(h_0(n) = \delta(n) - \delta(n-2)\) bu diziye uygulanınca \(s(n) - s(n-2) = (-1)^n - (-1)^{n-2} = 0\) verir! Bu yüzden \(H_0(\frac{1}{2}) = 0\) çıkması tamamen mantıklıdır ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): İdeal Türevleyici Neden Gerçeklenemez + PDF S. 64 Grafiği!</div>
    <p>İdeal ayrık türevleyici \(h(n) = (-1)^n/n\) iki sebeple fiziksel olarak doğrudan kurulamaz: (1) \(n < 0\) için sıfır değildir (<strong>kausal değil</strong>), (2) \(\sum_{n\neq 0} |h(n)| = 2\sum_{n=1}^{\infty}\frac{1}{n} = \infty\) harmonik serisi ıraksar (<strong>BIBO-kararlı bile değil!</strong>). Ayrıca <strong>c)</strong> şıkkında soru <em>Betrag</em> (genlik) sorduğu için sınavda mutlaka \(|H_0(f)| = 2|\sin(2\pi f)| \ge 0\) grafiğini çiz (resmi PDF’te \(e^{-j2\pi f}\) atılıp \(2j\sin(2\pi f)\) çizilmiş; ikisinin farkını bilmek seni güvenceye alır!).</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.26 -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-26">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.26 — Bandpass-Abtastung (Bant Geçiren Örnekleme): \(f_0 < |f| < 2f_0\) Sinyalinin \(r = 2f_0\) ile Geri Kazanımı</div>
    <span class="page-ref">PDF S. 26 (Kitap S. 20) • Çözüm PDF S. 71 (Kitap S. 65)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Fourier dönüşümü \(S(f)\) yalnızca \(f_0 < |f| < 2f_0\) bölgesinde sıfırdan farklı olan bir \(s(t)\) sinyali, \(r = 2f_0\) örnekleme hızıyla (<span class="de-term" data-tr="Örnekleme hızı — saniyede alınan örnek sayısı">Abtastrate</span>) ideal olarak örneklenmektedir. \(s(t)\) sinyali örnek değerlerinden nasıl hatasız geri kazanılabilir?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Park Yerindeki Boşluğu Değerlendirmek! (Nyquist’in Sürpriz İstisnası)</div>
    <p>Klasik alçak geçiren örnekleme teoremini gören bir öğrenci ilk bakışta panikleyebilir: "Bu sinyalin en yüksek frekansı \(f_{\max} = 2f_0\), o zaman Nyquist hızı \(2 f_{\max} = 4f_0\) olmalıydı! \(r = 2f_0\) hızıyla örneklersek kesin <em>Aliasing</em> (örtüşme) olur!" <strong>HAYIR — tam tersi!</strong> Çünkü bu sinyalin \((-f_0, +f_0)\) arasındaki koca orta bölgesi <strong>tamamen boştur!</strong> Sinyalin gerçek tek-yanlı bant genişliği yalnızca \(B = 2f_0 - f_0 = f_0\) kadardır. Spektrumu \(2f_0\) aralıklarla kopyaladığımızda, kopyalar birbirinin üstüne binmek yerine <strong>tam olarak bu boş otopark yerlerine</strong> (\([-f_0, 0]\) ve \([0, +f_0]\)) yapboz parçaları gibi cuk diye oturur! Sonra sadece özgün \((-2f_0, -f_0)\) ve \((+f_0, +2f_0)\) pencerelerini bir ideal <strong>Bandpass</strong> ile kesip alarak \(s(t)\)’yi %100 kayıpsız geri kazanırız!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Özgün S(f) spektrumunun iki kanadını ve örnekleme formülünü yaz">
      <p>\(f_0 < |f| < 2f_0\) koşulu, mutlak değer açıldığında iki ayrık frekans bandı demektir:</p>
      <ul>
        <li><strong>Sol (negatif) kanat \(L_0\):</strong> \(-2f_0 < f < -f_0\) (genişlik \(B = f_0\)).</li>
        <li><strong>Sağ (pozitif) kanat \(R_0\):</strong> \(+f_0 < f < +2f_0\) (genişlik \(B = f_0\)).</li>
        <li><strong>Boş orta bölge:</strong> \(-f_0 \le f \le +f_0\) aralığında \(S(f) = 0\) (genişlik \(2f_0\))!</li>
      </ul>
      <p>Sinyal \(r = 2f_0\) hızıyla (yani örnekleme aralığı \(T = \frac{1}{r} = \frac{1}{2f_0}\) ile) ideal olarak örneklendiğinde frekans spektrumu her \(r = 2f_0\) mesafede tekrarlanır ve genliği \(r = 2f_0\) ile çarpılır:</p>
      \[ S_{\mathrm{a}}(f) = r \sum_{k=-\infty}^{\infty} S(f - k r) = 2f_0 \sum_{k=-\infty}^{\infty} S(f - 2k f_0) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Örtüşme olup olmadığını göz kararı değil matematiksel aralık takibiyle kanıtlamak için \(S(f)\)’nin iki kanadını \(L_0\) ve \(R_0\) diye adlandırdık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: k = 0, ±1, ±2 kopyalarının düştüğü aralıkları tek tek hesapla">
      <p>Her bir \(k\) değeri, hem \(L_0 = (-2f_0, -f_0)\) hem de \(R_0 = (+f_0, +2f_0)\) aralığına \(+2k f_0\) ekler:</p>
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>Kopya \(k\)</th><th>Kaydırma \(+2k f_0\)</th><th>Sol Kanat Kopyası \(L_0 + 2kf_0\)</th><th>Sağ Kanat Kopyası \(R_0 + 2kf_0\)</th></tr>
          </thead>
          <tbody>
            <tr><td>\(k = -2\)</td><td>\(-4f_0\)</td><td>\((-6f_0,\, -5f_0)\)</td><td>\((-3f_0,\, -2f_0)\)</td></tr>
            <tr><td>\(k = -1\)</td><td>\(-2f_0\)</td><td>\((-4f_0,\, -3f_0)\)</td><td><strong>\((-f_0,\, 0)\)</strong> ← sol boşluk!</td></tr>
            <tr><td><strong>\(k = 0\) (Özgün)</strong></td><td>\(0\)</td><td><strong>\((-2f_0,\, -f_0)\)</strong></td><td><strong>\((+f_0,\, +2f_0)\)</strong></td></tr>
            <tr><td>\(k = +1\)</td><td>\(+2f_0\)</td><td><strong>\((0,\, +f_0)\)</strong> ← sağ boşluk!</td><td>\((+3f_0,\, +4f_0)\)</td></tr>
            <tr><td>\(k = +2\)</td><td>\(+4f_0\)</td><td>\((+2f_0,\, +3f_0)\)</td><td>\((+5f_0,\, +6f_0)\)</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Sonuç:</strong> Tüm aralıklar \(\dots, (-3f_0,-2f_0), (-2f_0,-f_0), (-f_0,0), (0,f_0), (f_0,2f_0), (2f_0,3f_0), \dots\) şeklinde uç uca temas eder ama <strong>hiçbir noktada üst üste binmez (sıfır Aliasing!)</strong>. Özgün kanatlar \((-2f_0, -f_0)\) ve \((+f_0, +2f_0)\) tamamen bozulmadan korunur!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(k = \pm 1\) kopyalarının tam olarak boş \([-f_0, 0]\) ve \([0, +f_0]\) yuvalarına yerleştiğini, özgün \(k=0\) bantlarına hiç dokunmadığını kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: İdeal Bandpass (BP) ile s(t)’nin hatasız geri kazanımı">
      <p>Örneklenmiş spektrum \(S_{\mathrm{a}}(f)\) içinde özgün spektrum \(r\cdot S(f)\) hâlâ \(f_0 < |f| < 2f_0\) aralığında temiz biçimde durmaktadır. Onu diğer tüm kopyalardan ayırmak ve başındaki \(r = 2f_0\) genlik çarpanını iptal etmek için bir <strong>ideal Bandpass (BP)</strong> filtresi uygularız:</p>
      <ul>
        <li><strong>Merkez Frekansı (<span class="de-term" data-tr="Merkez frekansı — bant geçiren filtrenin geçirme bandının tam orta noktası">Mittenfrequenz</span>):</strong>
          \[ f_{\mathrm{m}} = \frac{f_0 + 2f_0}{2} = \boxed{\frac{3}{2} f_0} \]
        </li>
        <li><strong>Bant Genişliği (<span class="de-term" data-tr="Bant genişliği — filtrenin pozitif frekans tarafındaki geçirme aralığının genişliği">Bandbreite</span>):</strong>
          \[ B = 2f_0 - f_0 = \boxed{f_0} \]
        </li>
        <li><strong>Geçirme Bandı Kazancı (<span class="de-term" data-tr="Kazanç — örneklemenin getirdiği r çarpanını sıfırlayan 1/r ölçek faktörü">Verstärkung</span>):</strong>
          \[ K = \frac{1}{r} = T = \boxed{\frac{1}{2f_0}} \]
        </li>
      </ul>
      <p>Filtrenin kapalı transfer fonksiyonu:</p>
      \[ \boxed{H_{\mathrm{BP}}(f) = \frac{1}{2f_0}\left[\operatorname{rect}\!\left(\frac{f - \frac{3}{2}f_0}{f_0}\right) + \operatorname{rect}\!\left(\frac{f + \frac{3}{2}f_0}{f_0}\right)\right]} \]
      <p>Böylece çıkışta \(G(f) = S_{\mathrm{a}}(f)\cdot H_{\mathrm{BP}}(f) = r\cdot S(f)\cdot\frac{1}{r} = S(f) \rcorr g(t) = s(t)\) birebir geri elde edilir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınavda yalnızca "Bandpass kullanılır" yazmak tam puan getirmez; merkez frekansı (\(\frac{3}{2}f_0\)), bant genişliği (\(f_0\)) ve kazancı (\(\frac{1}{2f_0}\)) olmak üzere 3 parametreyi eksiksiz belirttik.</div>
    </div>
  </div>

  <!-- 3-Panel Bandpass Sampling SVG + Reconstruction Block Diagram -->
  <div class="diagram-box">
    <svg id="u4b2-svg-4-26" viewBox="0 0 780 410" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.26 Bandpass-Abtastung 3 panelli spektrum ve geri kazanım şeması">
      <defs>
        <marker id="u4b2-arr-26" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <marker id="u4b2-arr-26t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)"/>
        </marker>
      </defs>
      <!-- Common vertical dashed alignment guides at -2f0 (220), -f0 (305), 0 (390), +f0 (475), +2f0 (560)  [1 f0 = 85px] -->
      <!-- PANEL 1: Original S(f) -->
      <rect x="8" y="8" width="764" height="104" rx="9" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.3"/>
      <text x="22" y="26" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">1) Özgün Bant Geçiren Spektrum S(f): Yalnızca f₀ &lt; |f| &lt; 2f₀ aralığında sıfırdan farklı (B = f₀)</text>
      <line x1="42" y1="88" x2="738" y2="88" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-26)"/>
      <line x1="390" y1="96" x2="390" y2="34" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-26)"/>
      <text x="746" y="92" font-size="11" font-weight="700" fill="var(--text)">f</text>
      <text x="398" y="42" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">S(f)</text>
      <text x="383" y="49" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--text-muted)">1</text>
      <line x1="386" y1="46" x2="394" y2="46" stroke="var(--text-muted)" stroke-width="1.1"/>
      <!-- L0 on [-2f0, -f0] = [220, 305] (amber) -->
      <path d="M 220,88 Q 262.5,24 305,88 Z" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2.4"/>
      <text x="262.5" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-amber)">L₀</text>
      <!-- R0 on [+f0, +2f0] = [475, 560] (rwth-blue) -->
      <path d="M 475,88 Q 517.5,24 560,88 Z" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <text x="517.5" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">R₀</text>
      <text x="390" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">← Boş Aralık (−f₀, +f₀) →</text>
      <text x="220" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−2f₀</text>
      <text x="305" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−f₀</text>
      <text x="475" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">+f₀</text>
      <text x="560" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">+2f₀</text>

      <!-- Vertical alignment guides across panels -->
      <line x1="220" y1="108" x2="220" y2="302" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="305" y1="108" x2="305" y2="302" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="475" y1="108" x2="475" y2="302" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="560" y1="108" x2="560" y2="302" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>

      <!-- PANEL 2: After Sampling at r = 2f0 -->
      <rect x="8" y="120" width="764" height="106" rx="9" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.3"/>
      <text x="22" y="138" font-size="11.5" font-weight="800" fill="var(--accent-purple)">2) Örnekleme Sonrası S_a(f) (r = 2f₀): Kopyalar (−f₀, 0) ve (0, +f₀) boşluklarına SIFIR ÖRTÜŞMEYLE oturur!</text>
      <line x1="42" y1="200" x2="738" y2="200" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-26)"/>
      <line x1="390" y1="208" x2="390" y2="146" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-26)"/>
      <text x="746" y="204" font-size="11" font-weight="700" fill="var(--text)">f</text>
      <text x="383" y="160" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-purple)">r</text>
      <line x1="386" y1="158" x2="394" y2="158" stroke="var(--text-muted)" stroke-width="1.1"/>
      <!-- Lobes from -3f0 to +3f0 (x: 135..220, 220..305, 305..390, 390..475, 475..560, 560..645) -->
      <!-- (-3f0,-2f0): k=-2 of R0 (blue dashed) -->
      <path d="M 135,200 Q 177.5,136 220,200 Z" fill="var(--rwth-blue-light)" fill-opacity="0.45" stroke="var(--rwth-blue)" stroke-width="1.7" stroke-dasharray="4,2"/>
      <text x="177.5" y="191" text-anchor="middle" font-size="8.8" fill="var(--rwth-blue)">R(k=−2)</text>
      <!-- (-2f0,-f0): k=0 of L0 (amber solid - ORIGINAL) -->
      <path d="M 220,200 Q 262.5,136 305,200 Z" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2.5"/>
      <text x="262.5" y="191" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-amber)">L₀ (k=0)</text>
      <!-- (-f0, 0): k=-1 of R0 (blue dashed - fills gap!) -->
      <path d="M 305,200 Q 347.5,136 390,200 Z" fill="var(--rwth-blue-light)" fill-opacity="0.55" stroke="var(--rwth-blue)" stroke-width="1.9" stroke-dasharray="4,2"/>
      <text x="347.5" y="191" text-anchor="middle" font-size="9" font-weight="700" fill="var(--rwth-blue)">R(k=−1)</text>
      <!-- (0, +f0): k=+1 of L0 (amber dashed - fills gap!) -->
      <path d="M 390,200 Q 432.5,136 475,200 Z" fill="var(--accent-amber-bg)" fill-opacity="0.55" stroke="var(--accent-amber)" stroke-width="1.9" stroke-dasharray="4,2"/>
      <text x="432.5" y="191" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-amber)">L(k=+1)</text>
      <!-- (+f0,+2f0): k=0 of R0 (blue solid - ORIGINAL) -->
      <path d="M 475,200 Q 517.5,136 560,200 Z" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <text x="517.5" y="191" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">R₀ (k=0)</text>
      <!-- (+2f0,+3f0): k=+2 of L0 (amber dashed) -->
      <path d="M 560,200 Q 602.5,136 645,200 Z" fill="var(--accent-amber-bg)" fill-opacity="0.45" stroke="var(--accent-amber)" stroke-width="1.7" stroke-dasharray="4,2"/>
      <text x="602.5" y="191" text-anchor="middle" font-size="8.8" fill="var(--accent-amber)">L(k=+2)</text>
      <text x="135" y="216" text-anchor="middle" font-size="9" fill="var(--text-muted)">−3f₀</text>
      <text x="220" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−2f₀</text>
      <text x="305" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−f₀</text>
      <text x="475" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">+f₀</text>
      <text x="560" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">+2f₀</text>
      <text x="645" y="216" text-anchor="middle" font-size="9" fill="var(--text-muted)">+3f₀</text>

      <!-- PANEL 3: Ideal Bandpass Filter H_BP(f) -->
      <rect x="8" y="234" width="764" height="94" rx="9" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.3"/>
      <text x="22" y="252" font-size="11.5" font-weight="800" fill="var(--accent-green)">3) İdeal Bandpass Filtresi H_BP(f): Merkez ±(3/2)f₀, Bant Genişliği f₀, Kazanç 1/r = 1/(2f₀)</text>
      <line x1="42" y1="306" x2="738" y2="306" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-26)"/>
      <line x1="390" y1="314" x2="390" y2="258" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-26)"/>
      <text x="746" y="310" font-size="11" font-weight="700" fill="var(--text)">f</text>
      <rect x="220" y="268" width="85" height="38" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2.4"/>
      <rect x="475" y="268" width="85" height="38" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2.4"/>
      <text x="262.5" y="291" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">1/(2f₀)</text>
      <text x="517.5" y="291" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">1/(2f₀)</text>
      <text x="383" y="272" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-green)">1/r</text>
      <line x1="386" y1="268" x2="394" y2="268" stroke="var(--accent-green)" stroke-width="1.2"/>
      <text x="220" y="321" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−2f₀</text>
      <text x="305" y="321" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−f₀</text>
      <text x="475" y="321" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">+f₀</text>
      <text x="560" y="321" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">+2f₀</text>

      <!-- Bottom strip: Block Diagram -->
      <rect x="8" y="336" width="764" height="66" rx="9" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.4"/>
      <text x="72" y="374" text-anchor="end" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">s(t)</text>
      <circle cx="84" cy="370" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="88" y1="370" x2="140" y2="370" stroke="var(--text)" stroke-width="2"/>
      <!-- Sampler switch -->
      <circle cx="142" cy="370" r="3" fill="var(--text)"/>
      <line x1="142" y1="370" x2="176" y2="352" stroke="var(--accent-red)" stroke-width="2.4"/>
      <circle cx="182" cy="370" r="3" fill="var(--text)"/>
      <text x="162" y="349" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">t = n · 1/(2f₀)</text>
      <line x1="185" y1="370" x2="244" y2="370" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-26t)"/>
      <rect x="250" y="350" width="94" height="40" rx="7" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2.2"/>
      <text x="297" y="375" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">id. BP</text>
      <line x1="344" y1="370" x2="404" y2="370" stroke="var(--text)" stroke-width="2" marker-end="url(#u4b2-arr-26t)"/>
      <circle cx="412" cy="370" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="424" y="374" font-size="12.5" font-weight="800" fill="var(--accent-green)">s(t)</text>
      <text x="488" y="365" font-size="11" font-weight="800" fill="var(--text)">Mittenfrequenz: f_m = (3/2)f₀</text>
      <text x="488" y="384" font-size="11" font-weight="800" fill="var(--text)">Bandbreite: B = f₀   |   Kazanç: 1/(2f₀)</text>
    </svg>
    <div class="diagram-caption">Şekil 24.3 (Aufgabe 4.26): Renk kodlu Bandpass-Abtastung spektrumu — \(L_0\) (turuncu) ve \(R_0\) (mavi) kopyaları boşluklara çakışmadan oturur; ideal BP (yeşil) yalnızca özgün \(k=0\) bantlarını seçerek \(s(t)\)’yi kayıpsız geri kazandırır.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Genel bant geçiren örnekleme teoremi: \(B = f_{\max} - f_{\min}\) bant genişliği için tam sayı \(m = \text{tam kısım}(f_{\max}/B)\) olmak üzere izin verilen en düşük hız \(r_{\min} = \frac{2f_{\max}}{m}\)’dir! Burada \(f_{\max} = 2f_0\), \(B = f_0 \implies m = 2\) ve \(r_{\min} = \frac{2\cdot 2f_0}{2} = 2f_0 = 2B\)! Görüldüğü gibi örnekleme hızı toplam bant genişliğinin iki katı (\(2B\)) kadardır; \(2f_{\max} = 4f_0\) hızının yarısıyla %50 veri tasarrufu yapılmıştır ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Neden Alçak Geçiren (TP) Filtre Kullanamayız?</div>
    <p>Bazı öğrenciler Panel 2’de \((-f_0, +f_0)\) aralığında iki temiz kopya görüp <em>"alçak geçiren filtre kullansam olmaz mı?"</em> diye sorar. <strong>OLMAZ!</strong> İki büyük sebebi vardır: (1) Alçak geçiren filtre \(s(t)\)’yi değil, taban banda indirilmiş düşük frekanslı bir sinyali çıkarır; (2) Üstelik Panel 2’deki renklere dikkatle bak: pozitif \((0, +f_0)\) aralığına <strong>negatif kanat \(L_0\)</strong> gelmiş, negatif \((-f_0, 0)\) aralığına ise <strong>pozitif kanat \(R_0\)</strong> gelmiştir! Yani taban banttaki spektrum <strong>frekans-terslenmiştir (<span class="de-term" data-tr="Ters spektral konum — yüksek ve düşük frekansların ayna gibi yer değiştirmiş hâli">Kehrlage</span>)</strong>. Özgün \(s(t)\)’yi doğrudan geri almak için mutlaka ideal <strong>Bandpass</strong> şarttır!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 24 -->
<div class="practice-card" id="st24-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 24 (Soru Tipi 24 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">Ayrık Türevleyici • Bandpass-Abtastung</span>
  </div>
  <p><strong>a)</strong> İdeal ayrık türevleyiciye 1. dereceden kausal geri-fark yaklaşımı \(h_{\mathrm{d}}(n) = \delta(n) - \delta(n - 1)\) önerilmektedir. DTFT transfer fonksiyonu \(H_{\mathrm{d}}(f)\)’yi kapalı \(2j\sin(\cdot)e^{-j\cdot}\) biçiminde ve genlik yanıtı \(|H_{\mathrm{d}}(f)|\)’yi türetiniz. Küçük \(|f| \ll 1\) frekanslarındaki eğimini ve Nyquist kenarı \(f = \frac{1}{2}\)’deki genliğini Aufgabe 4.25(c)’deki \(h_0(n) = \delta(n) - \delta(n - 2)\) ile karşılaştırınız.<br />
  <strong>b)</strong> Fourier spektrumu \(S(f)\) yalnızca \(2f_0 < |f| < 3f_0\) aralığında sıfırdan farklı olan bir sinyal, yine \(r = 2f_0\) hızıyla ideal olarak örneklenmektedir. \(k = 0, \pm 1, \pm 2\) kopyalarının hangi aralıklara düştüğünü hesaplayarak örtüşme (Aliasing) olup olmadığını kanıtlayınız ve \(s(t)\)’yi hatasız geri kazandıracak ideal Bandpass filtresinin 3 parametresini (\(f_{\mathrm{m}}, B, K\)) yazınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(H_{\mathrm{d}}(f) = 1 - e^{-j2\pi f}\) ifadesinde yarım faz \(e^{-j\pi f}\)’yi parantez dışına al! (b) Özgün kanatları \(L_0 = (-3f_0, -2f_0)\) ve \(R_0 = (+2f_0, +3f_0)\) olarak yazıp her \(k\) için \(+2k f_0\) ekle.</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(e^{+j\pi f} - e^{-j\pi f} = 2j\sin(\pi f)\) ve \(|e^{-j\pi f}| = 1\). Küçük \(x\) için \(\sin(x) \approx x\). (b) Merkez frekansı \(f_{\mathrm{m}} = (f_1 + f_2)/2\), bant genişliği \(B = f_2 - f_1\), kazanç \(K = 1/r\).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol: (a) \(H_{\mathrm{d}}(f) = 2j\sin(\pi f)e^{-j\pi f}\), \(|H_{\mathrm{d}}(f)| = 2|\sin(\pi f)|\); küçük \(f\)’te eğim tam \(j2\pi f\) ve \(|H_{\mathrm{d}}(1/2)| = 2\) (sıfıra çökmez!). (b) Örtüşme YOK! İdeal BP: \(f_{\mathrm{m}} = \frac{5}{2}f_0\), \(B = f_0\), \(K = \frac{1}{2f_0}\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik 24)</summary>
    <div class="sol-body">
      <p><strong>a) 1. Derece Kausal Geri-Fark Türevleyicisi:</strong></p>
      \[ H_{\mathrm{d}}(f) = 1 - e^{-j2\pi f} = e^{-j\pi f}\left(e^{+j\pi f} - e^{-j\pi f}\right) = \mathbf{2j\sin(\pi f)\,e^{-j\pi f}} \]
      \[ |H_{\mathrm{d}}(f)| = |2j|\cdot|\sin(\pi f)|\cdot|e^{-j\pi f}| = \mathbf{2|\sin(\pi f)|} \]
      <ul>
        <li><strong>Küçük frekanslar (\(|f| \ll 1\)):</strong> \(\sin(\pi f) \approx \pi f \implies 2j\sin(\pi f) \approx \mathbf{j2\pi f}\) — yani ideal türevleyiciyle <strong>birebir aynı eğime</strong> sahiptir (yalnızca \(e^{-j\pi f}\) yani yarım-örneklik sabit gecikme taşır)!</li>
        <li><strong>Nyquist kenarı (\(f = \frac{1}{2}\)):</strong> \(|H_{\mathrm{d}}(1/2)| = 2|\sin(\pi/2)| = \mathbf{2}\) (ideal \(\pi \approx 3.14\)’ün altında kalır ama Aufgabe 4.25(c)’deki \(h_0(n)\) gibi \(0\)’a çökmez ✓!).</li>
      </ul>
      <p><strong>b) \(2f_0 < |f| < 3f_0\) Sinyalinin \(r = 2f_0\) ile Bandpass-Abtastung Analizi:</strong></p>
      <ul>
        <li>\(k = 0\): \(L_0 = (-3f_0, -2f_0)\) ve \(R_0 = (+2f_0, +3f_0)\) (özgün).</li>
        <li>\(k = +1\) (\(+2f_0\)): \(L_0 + 2f_0 = (-f_0, 0)\) ve \(R_0 + 2f_0 = (+4f_0, +5f_0)\).</li>
        <li>\(k = -1\) (\(-2f_0\)): \(L_0 - 2f_0 = (-5f_0, -4f_0)\) ve \(R_0 - 2f_0 = (0, +f_0)\).</li>
        <li>\(k = +2\) (\(+4f_0\)): \(L_0 + 4f_0 = (+f_0, +2f_0)\) ve \(R_0 + 4f_0 = (+6f_0, +7f_0)\).</li>
        <li>\(k = -2\) (\(-4f_0\)): \(L_0 - 4f_0 = (-7f_0, -6f_0)\) ve \(R_0 - 4f_0 = (-2f_0, -f_0)\).</li>
      </ul>
      <p>Hiçbir aralık çakışmıyor — <strong>sıfır Aliasing!</strong> (Bonus fark: burada \(m = 3f_0/f_0 = 3\) tek sayı olduğu için \((0, +f_0)\) bölgesine \(R_0\) normal yönüyle gelir!). Özgün \(s(t)\)’yi doğrudan geri kazanmak için ideal BP parametreleri:</p>
      \[ f_{\mathrm{m}} = \frac{2f_0 + 3f_0}{2} = \mathbf{\frac{5}{2}f_0}, \qquad B = 3f_0 - 2f_0 = \mathbf{f_0}, \qquad K = \frac{1}{r} = \mathbf{\frac{1}{2f_0}} \]
    </div>
  </details>
</div>

<!-- ======================================================================
     SORU TİPİ 25: AUFGABE 4.27 a(i), a(ii), b, c, d
     Diskrete Fourier-Transformation (DFT) & Geometrik Seri
     ====================================================================== -->
<div class="rezept-box" id="st-25">
  <div class="rezept-title">🧪 SORU TİPİ 25 (Aufgabe 4.27 a–d) — Çözüm Tarifi (Rezept): Diskrete Fourier-Transformation (DFT) &amp; Geometrik Seri</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Periyodu \(M\) olan (veya grafikten/formülden en küçük periyodu \(M\) bulunması gereken) zaman-ayrık periyodik bir \(s(n)\) dizisi verilip <span class="de-term" data-tr="Ayrık Fourier Dönüşümü — M uzunluklu bir periyodun M adet ayrık frekans katsayısını hesaplayan bilgisayar dostu dönüşüm">Diskrete Fourier-Transformation (DFT)</span> katsayıları \(S_{\mathrm{d}}(k)\) (\(k = 0, 1, \dots, M-1\)) soruluyorsa şu 5 adımlık şablonu uygula:</p>
  <ol>
    <li><strong>Temel Periyot \(M\)’yi Belirle:</strong> Grafikte şeklin tekrar ettiği adım sayısını say. İki trigonometrik fonksiyon çarpımı/toplamı varsa her birinin temel periyodunu bul ve en küçük ortak katını (<span class="de-term" data-tr="En küçük ortak kat — iki periyodun aynı anda başa döndüğü en küçük pozitif tam sayı">kgV — kleinstes gemeinsames Vielfaches</span>) al! (Sonra yarı periyotta erken tekrar olup olmadığını kontrol et!)</li>
    <li><strong>RWTH DFT Tanımını Yaz ve \(k = 0\)’ı AYRI Hesapla:</strong>
      \[ S_{\mathrm{d}}(k) = \sum_{n=0}^{M-1} s(n)\,e^{-j\frac{2\pi}{M} n k}, \qquad k = 0, 1, \dots, M-1 \]
      <strong>Altın Kural:</strong> \(k = 0\) için \(e^{0} = 1\) olduğundan \(S_{\mathrm{d}}(0) = \sum_{n=0}^{M-1} s(n)\) basitçe bir periyottaki tüm örneklerin toplamıdır (<strong>DC</strong> — <em>Direct Current / Gleichanteil</em> bileşeni). Geometrik seride payda \(k = 0\)’da sıfırlanacağı için \(k = 0\)’ı mutlaka ayrı satırda yaz!</li>
    <li><strong>Dikdörtgen Dizilerde Sonlu Geometrik Seri + Yarım-Açı Sinüs Hilesi:</strong> \(n = 0,\dots,L-1\) için \(s(n)=1\) ise (\(1 \le k \le M-1\) için \(q = e^{-j\frac{2\pi}{M}k} \neq 1\)):
      \[ \sum_{n=0}^{L-1} q^n = \frac{1 - q^L}{1 - q} = \frac{1 - e^{-j\frac{2\pi}{M} L k}}{1 - e^{-j\frac{2\pi}{M} k}} = e^{-j\frac{\pi(L-1)}{M} k}\cdot \frac{\sin\!\left(\frac{\pi L}{M} k\right)}{\sin\!\left(\frac{\pi}{M} k\right)} \]
    </li>
    <li><strong>Seyrek / Trigonometrik Dizilerde Değer Tablosu &amp; Eşlenik Çiftleme:</strong> Önce \(n = 0, 1, \dots, M-1\) için tüm \(s(n)\) değerlerini çıkar; sıfır olanlar toplamdan derhal düşer! Kalan terimlerde \(e^{-j(2\pi - \alpha)k} = e^{+j\alpha k}\) (çünkü \(e^{-j2\pi k} = 1\)) özdeşliğiyle karşıt fazlı çiftleri birleştirip \(2\cos(\alpha k)\) veya \(-2j\sin(\alpha k)\) hâline getir!</li>
    <li><strong>Ters DFT &amp; Simetri Kontrolü (Plausibilitätsprüfung):</strong> Reel bir \(s(n)\) için her zaman eşlenik simetri \(S_{\mathrm{d}}(M - k) = S_{\mathrm{d}}^*(k)\) tutar; ayrıca \(s(n) = s(M - n)\) çift simetrisi varsa tüm \(S_{\mathrm{d}}(k)\) katsayıları <strong>saf reel</strong> çıkar! Ve ilk örnek daima \(\frac{1}{M}\sum_{k=0}^{M-1} S_{\mathrm{d}}(k) = s(0)\) şartını sağlar!</li>
  </ol>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>DFT</strong></td><td><em>Diskrete Fourier-Transformation</em></td><td>Sonlu \(M\) örneklik periyodik dizinin \(M\) noktalı ayrık frekans dönüşümü</td><td>dönüşüm</td></tr>
        <tr><td><strong>DC</strong></td><td><em>Direct Current / Gleichanteil</em></td><td>\(k = 0\) sıfır frekans bileşeni (\(S_{\mathrm{d}}(0) = \sum_{n=0}^{M-1} s(n)\))</td><td>sinyal birimi</td></tr>
        <tr><td><strong>kgV</strong></td><td><em>Kleinstes gemeinsames Vielfaches</em></td><td>İki tam sayının en küçük ortak katı (EKOK)</td><td>operatör</td></tr>
        <tr><td>\(M,\, M'\)</td><td><em>DFT-Länge (Periode) / Unterperiode</em></td><td>Dizinin temel periyodu / \(S_{\mathrm{d}}(k)\) katsayılarının periyodu</td><td>boyutsuz (örnek)</td></tr>
        <tr><td>\(k \in \{0,\dots,M-1\}\)</td><td><em>Diskreter Frequenzindex</em></td><td>DFT frekans kutusu numarası (gerçek normalize frekans \(f_k = k/M\))</td><td>boyutsuz (tam sayı)</td></tr>
        <tr><td>\(S_{\mathrm{d}}(k)\)</td><td><em>DFT-Koeffizienten</em></td><td>\(k\)-inci ayrık frekans katsayısı (genellikle kompleks sayı)</td><td>sinyal birimi</td></tr>
        <tr><td>\(z^*\)</td><td><em>Komplex Konjugierte</em></td><td>\(z = a + jb\) kompleks sayısının eşleniği \(z^* = a - jb\)</td><td>boyutsuz (1)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.27 (a(i), a(ii), b, c, d) -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="a4-27">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.27 — DFT Katsayıları (5 Tam Şık: a(i), a(ii), b, c, d) &amp; Geometrik Seri</div>
    <span class="page-ref">PDF S. 26–27 (Kitap S. 20–21) • Çözüm PDF S. 71–72 (Kitap S. 65–66)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki ayrık periyodik sinyaller için <strong>DFT</strong> (<em>Diskrete Fourier-Transformation</em> — Ayrık Fourier Dönüşümü) katsayılarını belirleyiniz. Her birinde sinyalin periyoduna eşit olan \(M\) uzunluklu bir DFT kullanınız:<br />
    <strong>a)</strong> Aşağıdaki grafiklerde verilen <strong>(i)</strong> ve <strong>(ii)</strong> periyodik dikdörtgen darbe dizileri.<br />
    <strong>b)</strong> \(s(n) = \sin\!\left(\dfrac{2\pi}{3}n\right)\cos\!\left(\dfrac{\pi}{2}n\right)\).<br />
    <strong>c)</strong> Periyodu \(M = 4\) olan ve \(0 \le n \le 3\) için \(s(n) = 1 - \sin\!\left(\dfrac{\pi}{4}n\right)\) verilen periyodik dizi.<br />
    <strong>d)</strong> Periyodu \(M = 12\) olan ve \(0 \le n \le 11\) için \(s(n) = 1 - \sin\!\left(\dfrac{\pi}{4}n\right)\) verilen periyodik dizi.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: DFT = Birim Çemberdeki Saat İbrelerinin Ağırlıklı Toplamı!</div>
    <p><strong>DTFT</strong>’de frekans \(f\) sürekli bir sayıydı ve sonsuz sayıda noktada hesaplanıyordu; oysa bir bilgisayar yalnızca sonlu sayıda frekans tutabilir! İşte <strong>DFT</strong>, bir periyodu \(M\) örnekten oluşan sinyali alır ve birim çemberi tam \(M\) eşit dilime bölen saat ibreleriyle (\(e^{-j\frac{2\pi}{M} n k}\)) çarpıp toplar! Bir dikdörtgen darbe dizisi (a şıkkı) geometrik seriyle tek bir kapalı sinüs oranına sıkışır; saf sinüs/kosinüs çarpımı (b şıkkı) sadece çok az frekans kutusunda dev çubuklar üretip diğer her yerde sıfır olur; bir sinüsü kendi doğal periyodu \(8\)’den farklı bir \(M = 4\) veya \(M = 12\) penceresinde kesmek (c ve d şıkları) ise enerjiyi tüm frekans kutularına yayar!</p>
  </div>

  <!-- SVG 4.27a: Both periodic stem plots (i) M=7 and (ii) M=6 -->
  <div class="diagram-box">
    <svg id="u4b2-svg-4-27-a" viewBox="0 0 780 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.27a(i) M=7 ve 4.27a(ii) M=6 periyodik dizileri">
      <defs>
        <marker id="u4b2-arr-27a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <!-- TOP PANEL: (i) M = 7 (n=0..4 are 1, n=5,6 are 0) -->
      <rect x="8" y="8" width="764" height="112" rx="9" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.3"/>
      <text x="22" y="26" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a(i) Periyot M = 7: n = 0, 1, 2, 3, 4 için s(n) = 1 (5 adet bir) ve n = 5, 6 için s(n) = 0 (2 adet sıfır)</text>
      <!-- Highlight one period [0..6]: n=0 at x=280, step=22px => n=0..6 is 280..412 -->
      <rect x="271" y="42" width="150" height="60" rx="5" fill="var(--rwth-blue)" opacity="0.11" stroke="var(--rwth-blue)" stroke-width="1.2" stroke-dasharray="4,2"/>
      <text x="346" y="40" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">1 Periyot (M = 7)</text>
      <line x1="36" y1="92" x2="736" y2="92" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-27a)"/>
      <line x1="280" y1="102" x2="280" y2="38" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-27a)"/>
      <text x="744" y="96" font-size="10.5" font-weight="700" fill="var(--text)">n</text>
      <text x="272" y="56" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--text-muted)">1</text>
      <!-- Period -1: n=-7..-3 ones (126,148,170,192,214), n=-2,-1 zeros (236,258) -->
      <line x1="126" y1="92" x2="126" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="126" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="148" y1="92" x2="148" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="148" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="170" y1="92" x2="170" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="170" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="192" y1="92" x2="192" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="192" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="214" y1="92" x2="214" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="214" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <circle cx="236" cy="92" r="2.8" fill="var(--text-muted)"/><circle cx="258" cy="92" r="2.8" fill="var(--text-muted)"/>
      <!-- Period 0: n=0..4 ones (280,302,324,346,368), n=5,6 zeros (390,412) -->
      <line x1="280" y1="92" x2="280" y2="54" stroke="var(--accent-cyan)" stroke-width="2.6"/><circle cx="280" cy="54" r="3.8" fill="var(--accent-cyan)"/>
      <line x1="302" y1="92" x2="302" y2="54" stroke="var(--accent-cyan)" stroke-width="2.6"/><circle cx="302" cy="54" r="3.8" fill="var(--accent-cyan)"/>
      <line x1="324" y1="92" x2="324" y2="54" stroke="var(--accent-cyan)" stroke-width="2.6"/><circle cx="324" cy="54" r="3.8" fill="var(--accent-cyan)"/>
      <line x1="346" y1="92" x2="346" y2="54" stroke="var(--accent-cyan)" stroke-width="2.6"/><circle cx="346" cy="54" r="3.8" fill="var(--accent-cyan)"/>
      <line x1="368" y1="92" x2="368" y2="54" stroke="var(--accent-cyan)" stroke-width="2.6"/><circle cx="368" cy="54" r="3.8" fill="var(--accent-cyan)"/>
      <circle cx="390" cy="92" r="3.2" fill="var(--accent-cyan)"/><circle cx="412" cy="92" r="3.2" fill="var(--accent-cyan)"/>
      <!-- Period +1: n=7..11 ones (434,456,478,500,522), n=12,13 zeros (544,566) -->
      <line x1="434" y1="92" x2="434" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="434" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="456" y1="92" x2="456" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="456" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="478" y1="92" x2="478" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="478" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="500" y1="92" x2="500" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="500" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="522" y1="92" x2="522" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="522" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <circle cx="544" cy="92" r="2.8" fill="var(--text-muted)"/><circle cx="566" cy="92" r="2.8" fill="var(--text-muted)"/>
      <!-- Period +2 start: n=14..18 (588,610,632,654,676) -->
      <line x1="588" y1="92" x2="588" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="588" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="610" y1="92" x2="610" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="610" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="632" y1="92" x2="632" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="632" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="654" y1="92" x2="654" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="654" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <line x1="676" y1="92" x2="676" y2="54" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="676" cy="54" r="3.4" fill="var(--rwth-blue)"/>
      <text x="126" y="109" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−7</text>
      <text x="280" y="109" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">0</text>
      <text x="368" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">4</text>
      <text x="434" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">7</text>
      <text x="588" y="109" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">14</text>
      <text x="72" y="76" font-size="13" font-weight="800" fill="var(--text-muted)">…</text>
      <text x="702" y="76" font-size="13" font-weight="800" fill="var(--text-muted)">…</text>

      <!-- BOTTOM PANEL: (ii) M = 6 (n=0..3 are 1, n=4,5 are 0) -->
      <rect x="8" y="130" width="764" height="112" rx="9" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.3"/>
      <text x="22" y="148" font-size="11.5" font-weight="800" fill="var(--accent-purple)">a(ii) Periyot M = 6: n = 0, 1, 2, 3 için s(n) = 1 (4 adet bir) ve n = 4, 5 için s(n) = 0 (2 adet sıfır)</text>
      <!-- Highlight one period [0..5]: n=0 at x=280, step=24px => n=0..5 is 280..400 -->
      <rect x="270" y="164" width="140" height="60" rx="5" fill="var(--accent-purple)" opacity="0.11" stroke="var(--accent-purple)" stroke-width="1.2" stroke-dasharray="4,2"/>
      <text x="340" y="162" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-purple)">1 Periyot (M = 6)</text>
      <line x1="36" y1="214" x2="736" y2="214" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-27a)"/>
      <line x1="280" y1="224" x2="280" y2="160" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-27a)"/>
      <text x="744" y="218" font-size="10.5" font-weight="700" fill="var(--text)">n</text>
      <text x="272" y="178" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--text-muted)">1</text>
      <!-- Period -1: n=-6..-3 ones (136,160,184,208), n=-2,-1 zeros (232,256) -->
      <line x1="136" y1="214" x2="136" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="136" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="160" y1="214" x2="160" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="160" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="184" y1="214" x2="184" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="184" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="208" y1="214" x2="208" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="208" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <circle cx="232" cy="214" r="2.8" fill="var(--text-muted)"/><circle cx="256" cy="214" r="2.8" fill="var(--text-muted)"/>
      <!-- Period 0: n=0..3 ones (280,304,328,352), n=4,5 zeros (376,400) -->
      <line x1="280" y1="214" x2="280" y2="176" stroke="var(--accent-green)" stroke-width="2.6"/><circle cx="280" cy="176" r="3.8" fill="var(--accent-green)"/>
      <line x1="304" y1="214" x2="304" y2="176" stroke="var(--accent-green)" stroke-width="2.6"/><circle cx="304" cy="176" r="3.8" fill="var(--accent-green)"/>
      <line x1="328" y1="214" x2="328" y2="176" stroke="var(--accent-green)" stroke-width="2.6"/><circle cx="328" cy="176" r="3.8" fill="var(--accent-green)"/>
      <line x1="352" y1="214" x2="352" y2="176" stroke="var(--accent-green)" stroke-width="2.6"/><circle cx="352" cy="176" r="3.8" fill="var(--accent-green)"/>
      <circle cx="376" cy="214" r="3.2" fill="var(--accent-green)"/><circle cx="400" cy="214" r="3.2" fill="var(--accent-green)"/>
      <!-- Period +1: n=6..9 ones (424,448,472,496), n=10,11 zeros (520,544) -->
      <line x1="424" y1="214" x2="424" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="424" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="448" y1="214" x2="448" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="448" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="472" y1="214" x2="472" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="472" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="496" y1="214" x2="496" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="496" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <circle cx="520" cy="214" r="2.8" fill="var(--text-muted)"/><circle cx="544" cy="214" r="2.8" fill="var(--text-muted)"/>
      <!-- Period +2: n=12..15 ones (568,592,616,640) -->
      <line x1="568" y1="214" x2="568" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="568" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="592" y1="214" x2="592" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="592" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="616" y1="214" x2="616" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="616" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <line x1="640" y1="214" x2="640" y2="176" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="640" cy="176" r="3.4" fill="var(--accent-purple)"/>
      <text x="136" y="231" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−6</text>
      <text x="280" y="231" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">0</text>
      <text x="352" y="231" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">3</text>
      <text x="424" y="231" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">6</text>
      <text x="568" y="231" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">12</text>
      <text x="72" y="198" font-size="13" font-weight="800" fill="var(--text-muted)">…</text>
      <text x="688" y="198" font-size="13" font-weight="800" fill="var(--text-muted)">…</text>
    </svg>
    <div class="diagram-caption">Şekil 25.1 (Aufgabe 4.27a): Kitap S. 21’deki periyodik dizilerin okunması — (i) için \(M = 7\) (5 adet \(1\)), (ii) için \(M = 6\) (4 adet \(1\)).</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a-i): M = 7 (n = 0..4 bir, n = 5, 6 sıfır) için sonlu geometrik seri DFT">
      <p>DFT tanımımız: \(S_{\mathrm{d}}(k) = \sum_{n=0}^{M-1} s(n)\,e^{-j\frac{2\pi}{M} n k}\). Burada \(M = 7\) ve yalnızca \(n = 0, 1, 2, 3, 4\) indekslerinde \(s(n) = 1\) (5 terim!):</p>
      <ul>
        <li><strong>Durum \(k = 0\):</strong> Her üstel \(e^0 = 1\) olduğundan:
          \[ S_{\mathrm{d}}(0) = \sum_{n=0}^{4} 1 = 1 + 1 + 1 + 1 + 1 = \mathbf{5} \]
        </li>
        <li><strong>Durum \(1 \le k \le 6\):</strong> Oran \(q := e^{-j\frac{2\pi}{7} k} \neq 1\) (çünkü \(k/7\) tam sayı değildir). Sonlu geometrik seri formülü \(\sum_{n=0}^{N-1} q^n = \dfrac{1 - q^N}{1 - q}\) (\(N = 5\)) uygulanır:
          \[ S_{\mathrm{d}}(k) = \sum_{n=0}^{4}\left(e^{-j\frac{2\pi}{7} k}\right)^n = \frac{1 - \left(e^{-j\frac{2\pi}{7} k}\right)^5}{1 - e^{-j\frac{2\pi}{7} k}} = \frac{1 - e^{-j2\pi\frac{5}{7} k}}{1 - e^{-j\frac{2\pi}{7} k}} \]
        </li>
        <li><strong>Yarım-açı Euler sadeleştirmesi (satır satır!):</strong> Paydan yarım faz \(e^{-j\frac{5\pi}{7}k}\), paydadan yarım faz \(e^{-j\frac{\pi}{7}k}\) dışarı çıkarılır:
          \[
          \begin{aligned}
          S_{\mathrm{d}}(k) &= \frac{e^{-j\frac{5\pi}{7}k}\left(e^{+j\frac{5\pi}{7}k} - e^{-j\frac{5\pi}{7}k}\right)}{e^{-j\frac{\pi}{7}k}\left(e^{+j\frac{\pi}{7}k} - e^{-j\frac{\pi}{7}k}\right)} = e^{-j\left(\frac{5\pi}{7} - \frac{\pi}{7}\right)k}\cdot \frac{\cancel{2j}\sin\!\left(\frac{5\pi}{7}k\right)}{\cancel{2j}\sin\!\left(\frac{\pi}{7}k\right)} \\
          &= e^{-j\frac{4\pi}{7}k}\cdot \frac{\sin\!\left(\frac{5\pi}{7}k\right)}{\sin\!\left(\frac{\pi}{7}k\right)}
          \end{aligned}
          \]
        </li>
      </ul>
      \[ \boxed{S_{\mathrm{d}}(k) = \begin{cases} 5, & k = 0 \\ e^{-j\frac{4\pi}{7}k}\cdot \dfrac{\sin\!\left(\frac{5\pi}{7}k\right)}{\sin\!\left(\frac{\pi}{7}k\right)}, & 1 \le k \le 6 \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pay ve paydadaki \(1 - e^{-j2\alpha}\) yapılarını yarım-açı fazını çekerek \(2j\sin(\alpha)\) şekline getirdik; böylece hem genlik hem lineer faz \(e^{-j\frac{4\pi}{7}k}\) (5 örneklik darbenin orta noktası \(n = 2\)’nin fazı: \(-\frac{2\pi}{7}\cdot 2 k = -\frac{4\pi}{7}k\)!) tek bakışta göründü!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a-ii): M = 6 (n = 0..3 bir, n = 4, 5 sıfır) için sonlu geometrik seri DFT">
      <p>Burada \(M = 6\), yani temel açı \(\frac{2\pi}{6} = \frac{\pi}{3}\) ve yalnızca \(n = 0, 1, 2, 3\) indekslerinde \(s(n) = 1\) (4 terim!):</p>
      <ul>
        <li><strong>Durum \(k = 0\):</strong> \(S_{\mathrm{d}}(0) = \sum_{n=0}^{3} 1 = \mathbf{4}\).</li>
        <li><strong>Durum \(1 \le k \le 5\):</strong> \(q = e^{-j\frac{\pi}{3}k} \neq 1\), terim sayısı \(N = 4\):
          \[
          \begin{aligned}
          S_{\mathrm{d}}(k) &= \sum_{n=0}^{3}\left(e^{-j\frac{\pi}{3}k}\right)^n = \frac{1 - e^{-j\frac{4\pi}{3}k}}{1 - e^{-j\frac{\pi}{3}k}} \\
          &= \frac{e^{-j\frac{2\pi}{3}k}\left(e^{+j\frac{2\pi}{3}k} - e^{-j\frac{2\pi}{3}k}\right)}{e^{-j\frac{\pi}{6}k}\left(e^{+j\frac{\pi}{6}k} - e^{-j\frac{\pi}{6}k}\right)} \\
          &= e^{-j\left(\frac{2\pi}{3} - \frac{\pi}{6}\right)k}\cdot \frac{\cancel{2j}\sin\!\left(\frac{2\pi}{3}k\right)}{\cancel{2j}\sin\!\left(\frac{\pi}{6}k\right)}
          \end{aligned}
          \]
          Üsteki kesir çıkarmasını ortak payda \(6\)’da yapalım: \(\frac{2\pi}{3} - \frac{\pi}{6} = \frac{4\pi}{6} - \frac{\pi}{6} = \frac{3\pi}{6} = \frac{\pi}{2}\)!</li>
      </ul>
      \[ \boxed{S_{\mathrm{d}}(k) = \begin{cases} 4, & k = 0 \\ e^{-j\frac{\pi}{2}k}\cdot \dfrac{\sin\!\left(\frac{2\pi}{3}k\right)}{\sin\!\left(\frac{\pi}{6}k\right)}, & 1 \le k \le 5 \end{cases}} \]
      <p><em>Hızlı Kontrol (\(k = 3\)):</em> Formülden \(\sin(2\pi) = 0 \implies S_{\mathrm{d}}(3) = 0\). Doğrudan toplamdan: \(e^{-j\pi n} = (-1)^n \implies 1 - 1 + 1 - 1 = 0\) ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{2\pi}{6} = \frac{\pi}{3}\) sadeleştirmesini ve \(\frac{4\pi}{6} - \frac{\pi}{6} = \frac{\pi}{2}\) faz farkını açıkça gösterdik (4 örneklik darbenin orta noktası \(n = 1.5\): \(-\frac{2\pi}{6}\cdot 1.5 k = -\frac{\pi}{2}k\)!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b — Hazırlık): s(n) = sin(2πn/3)·cos(πn/2) için periyot M = 12 ve tüm 12 örnek">
      <p>Önce en küçük periyodu (\(M\)) sıfırdan bulalım:</p>
      <ul>
        <li>\(\sin\!\left(\frac{2\pi}{3}n\right)\) terimi \(\frac{2\pi}{3}M_1 = 2\pi \implies M_1 = 3\) periyotludur.</li>
        <li>\(\cos\!\left(\frac{\pi}{2}n\right)\) terimi \(\frac{\pi}{2}M_2 = 2\pi \implies M_2 = 4\) periyotludur.</li>
        <li>İkisinin birlikte başa dönmesi için \(M = \operatorname{kgV}(3, 4) = \mathbf{12}\)! (Daha küçük bir periyot var mı? \(n=6\) kontrolü: \(s(2) = +\frac{\sqrt{3}}{2}\), fakat \(s(2+6) = s(8) = -\frac{\sqrt{3}}{2} \neq s(2)\); yani \(M = 12\) kesin en küçük periyottur!)</li>
      </ul>
      <p>Şimdi \(n = 0, 1, \dots, 11\) değerlerini tek tek hesaplayalım! Tüm <strong>tek \(n\)</strong> değerlerinde (\(n = 1, 3, 5, 7, 9, 11\)) \(\cos\!\left(\frac{\pi}{2}n\right) = 0\) olduğu için \(s(n) = 0\) çıkar! Çift \(n\) değerleri:</p>
      <ul>
        <li>\(n = 0\): \(\sin(0)\cdot\cos(0) = 0\cdot 1 = \mathbf{0}\).</li>
        <li>\(n = 2\): \(\sin\!\left(\frac{4\pi}{3}\right)\cdot\cos(\pi) = \left(-\frac{\sqrt{3}}{2}\right)\cdot(-1) = \mathbf{+\frac{\sqrt{3}}{2}}\).</li>
        <li>\(n = 4\): \(\sin\!\left(\frac{8\pi}{3}\right)\cdot\cos(2\pi) = \sin\!\left(\frac{2\pi}{3}\right)\cdot(+1) = \mathbf{+\frac{\sqrt{3}}{2}}\).</li>
        <li>\(n = 6\): \(\sin(4\pi)\cdot\cos(3\pi) = 0\cdot(-1) = \mathbf{0}\).</li>
        <li>\(n = 8\): \(\sin\!\left(\frac{16\pi}{3}\right)\cdot\cos(4\pi) = \sin\!\left(\frac{4\pi}{3}\right)\cdot(+1) = \mathbf{-\frac{\sqrt{3}}{2}}\).</li>
        <li>\(n = 10\): \(\sin\!\left(\frac{20\pi}{3}\right)\cdot\cos(5\pi) = \sin\!\left(\frac{2\pi}{3}\right)\cdot(-1) = \mathbf{-\frac{\sqrt{3}}{2}}\).</li>
      </ul>
      <p>12 terimli DFT toplamında yalnızca <strong>4 terim</strong> (\(n = 2, 4, 8, 10\)) hayatta kalır! \(M = 12\) için \(\frac{2\pi}{12} = \frac{\pi}{6}\) olduğundan:</p>
      \[
      \begin{aligned}
      S_{\mathrm{d}}(k) &= \frac{\sqrt{3}}{2}\left[e^{-j\frac{\pi}{6}\cdot 2k} + e^{-j\frac{\pi}{6}\cdot 4k} - e^{-j\frac{\pi}{6}\cdot 8k} - e^{-j\frac{\pi}{6}\cdot 10k}\right] \\
      &= \frac{\sqrt{3}}{2}\left[e^{-j\frac{\pi}{3}k} + e^{-j\frac{2\pi}{3}k} - e^{-j\frac{4\pi}{3}k} - e^{-j\frac{5\pi}{3}k}\right]
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 12 değerin 8’inin tam sıfır çıktığını tek tek ispatlayarak kocaman DFT toplamını yalnızca 4 üstel terime indirgedik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (b — Yöntem 1): Resmi PDF S. 71’deki z = 1/2 + j√3/2 yöntemi">
      <p>Parantez içindeki 4 tabanı \(e^{-j\theta} = \cos\theta - j\sin\theta\) ile Kartezyen forma çevirelim ve \(z := \frac{1}{2} + j\frac{\sqrt{3}}{2} = e^{+j\frac{\pi}{3}}\) adını verelim (eşleniği \(z^* = \frac{1}{2} - j\frac{\sqrt{3}}{2}\)):</p>
      <ul>
        <li>\(e^{-j\frac{\pi}{3}} = \cos(60^{\circ}) - j\sin(60^{\circ}) = \frac{1}{2} - j\frac{\sqrt{3}}{2} = \mathbf{z^*}\)</li>
        <li>\(e^{-j\frac{2\pi}{3}} = \cos(120^{\circ}) - j\sin(120^{\circ}) = -\frac{1}{2} - j\frac{\sqrt{3}}{2} = -z = (-1)\cdot z \implies \left(e^{-j\frac{2\pi}{3}}\right)^k = \mathbf{(-1)^k z^k}\)</li>
        <li>\(e^{-j\frac{4\pi}{3}} = \cos(240^{\circ}) - j\sin(240^{\circ}) = -\frac{1}{2} + j\frac{\sqrt{3}}{2} = -z^* = (-1)\cdot z^* \implies \left(e^{-j\frac{4\pi}{3}}\right)^k = \mathbf{(-1)^k (z^*)^k}\)</li>
        <li>\(e^{-j\frac{5\pi}{3}} = \cos(300^{\circ}) - j\sin(300^{\circ}) = \frac{1}{2} + j\frac{\sqrt{3}}{2} = \mathbf{z}\)</li>
      </ul>
      <p>Dördünü yerine yazıp \(z^k\) ve \((z^*)^k\) ortak parantezlerine alalım:</p>
      \[
      \begin{aligned}
      S_{\mathrm{d}}(k) &= \frac{\sqrt{3}}{2}\Big[(z^*)^k + (-1)^k z^k - (-1)^k (z^*)^k - z^k\Big] \\
      &= \frac{\sqrt{3}}{2}\Big[z^k\big((-1)^k - 1\big) - (z^*)^k\big((-1)^k - 1\big)\Big] \\
      &= \boxed{\frac{\sqrt{3}}{2}\Big[z^k - (z^*)^k\Big]\Big[(-1)^k - 1\Big]}
      \end{aligned}
      \]
      <p><strong>Anında Sonuç:</strong> Tüm <strong>çift \(k\)</strong> değerlerinde (\(k = 0, 2, 4, 6, 8, 10\)) \((-1)^k - 1 = 1 - 1 = 0 \implies \mathbf{S_{\mathrm{d}}(k) = 0}\)! Tüm <strong>tek \(k\)</strong> değerlerinde \((-1)^k - 1 = -2\) ve \(z^k - (z^*)^k = e^{j\frac{\pi}{3}k} - e^{-j\frac{\pi}{3}k} = 2j\sin\!\left(\frac{\pi k}{3}\right)\), yani \(S_{\mathrm{d}}(k) = \frac{\sqrt{3}}{2}\cdot 2j\sin\!\left(\frac{\pi k}{3}\right)\cdot(-2) = -2j\sqrt{3}\sin\!\left(\frac{\pi k}{3}\right)\):</p>
      <ul>
        <li>\(k = 1, 7\): \(\sin(\pi/3) = +\frac{\sqrt{3}}{2} \implies -2j\sqrt{3}\cdot\frac{\sqrt{3}}{2} = \mathbf{-j3}\)!</li>
        <li>\(k = 3, 9\): \(\sin(\pi) = 0 \implies \mathbf{0}\)!</li>
        <li>\(k = 5, 11\): \(\sin(5\pi/3) = -\frac{\sqrt{3}}{2} \implies -2j\sqrt{3}\cdot\left(-\frac{\sqrt{3}}{2}\right) = \mathbf{+j3}\)!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> PDF S. 71’deki \(z = \frac{1}{2} + j\frac{\sqrt{3}}{2}\) çarpanlarına ayırma yöntemini her işaret dönüşümüyle kanıtlayarak tek \(k\) ve çift \(k\) ayrımını tek satırda görünür kıldık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (b — Yöntem 2): Alternatif Euler Sinüs Toplamı &amp; k = 0..5 Tablosu">
      <p>Aynı 4 üstel terime \(e^{-j2\pi k} = 1\) periyodikliğini uygulayalım: \(e^{-j\frac{4\pi}{3}k} = e^{j\left(2\pi - \frac{4\pi}{3}\right)k} = e^{+j\frac{2\pi}{3}k}\) ve \(e^{-j\frac{5\pi}{3}k} = e^{j\left(2\pi - \frac{5\pi}{3}\right)k} = e^{+j\frac{\pi}{3}k}\)! Karşıt işaretli çiftleri gruplayalım:</p>
      \[
      \begin{aligned}
      S_{\mathrm{d}}(k) &= \frac{\sqrt{3}}{2}\left[\underbrace{\left(e^{-j\frac{\pi}{3}k} - e^{+j\frac{\pi}{3}k}\right)}_{=\, -2j\sin\left(\frac{\pi k}{3}\right)} + \underbrace{\left(e^{-j\frac{2\pi}{3}k} - e^{+j\frac{2\pi}{3}k}\right)}_{=\, -2j\sin\left(\frac{2\pi k}{3}\right)}\right] \\
      &= \frac{\sqrt{3}}{2}\cdot(-2j)\left[\sin\!\left(\frac{\pi k}{3}\right) + \sin\!\left(\frac{2\pi k}{3}\right)\right] = -j\sqrt{3}\left[\sin\!\left(\frac{\pi k}{3}\right) + \sin\!\left(\frac{2\pi k}{3}\right)\right]
      \end{aligned}
      \]
      <p>Şimdi <strong>iki kat açı özdeşliği</strong> \(\sin(2\alpha) = 2\sin(\alpha)\cos(\alpha)\) kuralını \(\alpha = \frac{\pi k}{3}\) için uygula (buradaki <strong>\(2\) çarpanı kritik!</strong>):</p>
      \[ \sin\!\left(\frac{\pi k}{3}\right) + 2\sin\!\left(\frac{\pi k}{3}\right)\cos\!\left(\frac{\pi k}{3}\right) = \sin\!\left(\frac{\pi k}{3}\right)\cdot\Big[1 + \mathbf{2}\cos\!\left(\frac{\pi k}{3}\right)\Big] \]
      \[ \boxed{S_{\mathrm{d}}(k) = -j\sqrt{3}\,\sin\!\left(\frac{\pi k}{3}\right)\cdot\left[1 + 2\cos\!\left(\frac{\pi k}{3}\right)\right]} \]
      <p>Hem \(\sin(\pi k/3)\) hem \(\cos(\pi k/3)\) fonksiyonları \(M' = 6\) periyotludur (çünkü \(\frac{\pi}{3}\cdot 6 = 2\pi\)). O hâlde \(k = 0,\dots,5\) tablosunu hesaplamak tüm \(k = 0,\dots,11\) için yeterlidir (\(S_{\mathrm{d}}(k + 6) = S_{\mathrm{d}}(k)\)):</p>
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>\(k\) (ve \(k + 6\))</th><th>\(0\;(6)\)</th><th>\(1\;(7)\)</th><th>\(2\;(8)\)</th><th>\(3\;(9)\)</th><th>\(4\;(10)\)</th><th>\(5\;(11)\)</th></tr>
          </thead>
          <tbody>
            <tr><td>\(-j\sqrt{3}\sin\!\left(\frac{\pi k}{3}\right)\)</td><td>\(0\)</td><td>\(-j\frac{3}{2}\)</td><td>\(-j\frac{3}{2}\)</td><td>\(0\)</td><td>\(+j\frac{3}{2}\)</td><td>\(+j\frac{3}{2}\)</td></tr>
            <tr><td>\(1 + 2\cos\!\left(\frac{\pi k}{3}\right)\)</td><td>\(3\)</td><td>\(2\)</td><td>\(0\)</td><td>\(-1\)</td><td>\(0\)</td><td>\(2\)</td></tr>
            <tr><td><strong>\(S_{\mathrm{d}}(k)\)</strong></td><td><strong>\(0\)</strong></td><td><strong>\(-j3\)</strong></td><td><strong>\(0\)</strong></td><td><strong>\(0\)</strong></td><td><strong>\(0\)</strong></td><td><strong>\(+j3\)</strong></td></tr>
          </tbody>
        </table>
      </div>
      <p>Sonuç: \(S_{\mathrm{d}}(1) = S_{\mathrm{d}}(7) = -j3\), \(S_{\mathrm{d}}(5) = S_{\mathrm{d}}(11) = +j3\) ve diğer tüm \(k \in \{0,2,3,4,6,8,9,10\}\) için \(S_{\mathrm{d}}(k) = 0\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki kat açı özdeşliğindeki \(2\) katsayısını koruyarak resmi PDF S. 72 tablosundaki tüm sayıların birebir nasıl çıktığını gösterdik!</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 (c): M = 4, s(n) = 1 − sin(πn/4) (0 ≤ n ≤ 3) için iki yoldan DFT">
      <p>Önce 4 örneği tek tek hesaplayalım (\(\sin(\pi/4) = \sin(3\pi/4) = \frac{\sqrt{2}}{2}\), \(\sin(\pi/2) = 1\)):</p>
      <ul>
        <li>\(s(0) = 1 - \sin(0) = \mathbf{1}\)</li>
        <li>\(s(1) = 1 - \sin\!\left(\frac{\pi}{4}\right) = \mathbf{1 - \frac{\sqrt{2}}{2}}\)</li>
        <li>\(s(2) = 1 - \sin\!\left(\frac{\pi}{2}\right) = 1 - 1 = \mathbf{0}\)</li>
        <li>\(s(3) = 1 - \sin\!\left(\frac{3\pi}{4}\right) = \mathbf{1 - \frac{\sqrt{2}}{2}}\)</li>
      </ul>
      <p>\(M = 4\) için \(\frac{2\pi}{4} = \frac{\pi}{2}\) olur; \(s(2) = 0\) terimi düşer:</p>
      \[ S_{\mathrm{d}}(k) = 1\cdot e^{0} + \left(1 - \frac{\sqrt{2}}{2}\right)e^{-j\frac{\pi}{2}k} + 0 + \left(1 - \frac{\sqrt{2}}{2}\right)e^{-j\frac{3\pi}{2}k} \]
      <p><strong>Biçim 1 (PDF S. 72 doğrudan \(j\) kuvvetleri):</strong> \(e^{-j\frac{\pi}{2}} = -j\) ve \(e^{-j\frac{3\pi}{2}} = +j\) olduğundan:</p>
      \[ S_{\mathrm{d}}(k) = \begin{cases} 1 + 2\left(1 - \frac{\sqrt{2}}{2}\right) = 3 - \sqrt{2}, & k = 0 \\ 1 + \left(1 - \frac{\sqrt{2}}{2}\right)\big[j^k + (-j)^k\big], & 1 \le k \le 3 \end{cases} \]
      <p><strong>Biçim 2 (Alternatif Euler Kosinüsü — TÜM \(k\) için tek formül!):</strong> \(e^{-j\frac{3\pi}{2}k} = e^{+j\frac{\pi}{2}k}\) (çünkü \(e^{j2\pi k}=1\)) ve \(e^{-j\frac{\pi}{2}k} + e^{+j\frac{\pi}{2}k} = 2\cos\!\left(\frac{\pi k}{2}\right)\)! Katsayıyı \(2\) ile çarpalım: \(2\left(1 - \frac{\sqrt{2}}{2}\right) = 2 - \sqrt{2}\):</p>
      \[ \boxed{S_{\mathrm{d}}(k) = 1 + (2 - \sqrt{2})\cos\!\left(\frac{\pi k}{2}\right), \qquad k = 0, 1, 2, 3} \]
      <p><strong>4 Katsayının Açık Değerleri:</strong></p>
      <ul>
        <li>\(k = 0\): \(1 + (2 - \sqrt{2})\cdot 1 = \mathbf{3 - \sqrt{2}} \approx 1.5858\)</li>
        <li>\(k = 1\): \(1 + (2 - \sqrt{2})\cdot 0 = \mathbf{1}\)</li>
        <li>\(k = 2\): \(1 + (2 - \sqrt{2})\cdot(-1) = 1 - 2 + \sqrt{2} = \mathbf{\sqrt{2} - 1} \approx 0.4142\)</li>
        <li>\(k = 3\): \(1 + (2 - \sqrt{2})\cdot 0 = \mathbf{1}\)</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(s(1) = s(3)\) çift simetrisi sayesinde hayali kısımların tamamen yok olduğunu ve tüm 4 katsayının tek bir saf reel kosinüs formülüne sığdığını gösterdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 (d): M = 12, s(n) = 1 − sin(πn/4) (0 ≤ n ≤ 11) — Tam 12 Satırlık Tablo &amp; S_d(0) = 11 − √2">
      <p>Dikkat: \(\sin\!\left(\frac{\pi}{4}n\right)\) dizisinin doğal periyodu \(8\)’dir; fakat soru bunu <strong>\(M = 12\)</strong> uzunluklu bir pencereye (1.5 sinüs periyodu!) kesip 12-periyodik tekrarlamaktadır! \(M = 12\) için DFT çekirdeği \(e^{-j\frac{2\pi}{12}nk} = e^{-j\frac{\pi}{6}nk}\) (\(30^{\circ}\) adımlar!) olur. Şimdi PDF S. 72 (Kitap S. 66) ile birebir uyumlu <strong>tam 12 satırlık tabloyu</strong> çıkaralım:</p>
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>\(n\)</th><th>\(\sin(\pi n / 4)\)</th><th>\(s(n) = 1 - \sin(\pi n/4)\)</th><th>DFT Çarpanı \(e^{-j\frac{\pi}{6}nk}\)</th><th>Kartezyen Kök Formu</th></tr>
          </thead>
          <tbody>
            <tr><td>\(0\)</td><td>\(0\)</td><td>\(1\)</td><td>\(1\)</td><td>\(1\)</td></tr>
            <tr><td>\(1\)</td><td>\(+\frac{\sqrt{2}}{2}\)</td><td>\(1 - \frac{\sqrt{2}}{2}\)</td><td>\(e^{-j\frac{\pi}{6}k}\)</td><td>\(\left(\frac{\sqrt{3}}{2} - \frac{j}{2}\right)^k\)</td></tr>
            <tr><td>\(2\)</td><td>\(+1\)</td><td>\(0\)</td><td>\(e^{-j\frac{\pi}{3}k}\) (çarpı \(0\))</td><td>— (\(s(2)=0\) düşer)</td></tr>
            <tr><td>\(3\)</td><td>\(+\frac{\sqrt{2}}{2}\)</td><td>\(1 - \frac{\sqrt{2}}{2}\)</td><td>\(e^{-j\frac{\pi}{2}k}\)</td><td>\((-j)^k\)</td></tr>
            <tr><td>\(4\)</td><td>\(0\)</td><td>\(1\)</td><td>\(e^{-j\frac{2\pi}{3}k}\)</td><td>\(\left(-\frac{1}{2} - j\frac{\sqrt{3}}{2}\right)^k\)</td></tr>
            <tr><td>\(5\)</td><td>\(-\frac{\sqrt{2}}{2}\)</td><td>\(1 + \frac{\sqrt{2}}{2}\)</td><td>\(e^{-j\frac{5\pi}{6}k}\)</td><td>\(\left(-\frac{\sqrt{3}}{2} - \frac{j}{2}\right)^k\)</td></tr>
            <tr><td>\(6\)</td><td>\(-1\)</td><td>\(2\)</td><td>\(e^{-j\pi k}\)</td><td>\((-1)^k\)</td></tr>
            <tr><td>\(7\)</td><td>\(-\frac{\sqrt{2}}{2}\)</td><td>\(1 + \frac{\sqrt{2}}{2}\)</td><td>\(e^{-j\frac{7\pi}{6}k}\)</td><td>\(\left(-\frac{\sqrt{3}}{2} + \frac{j}{2}\right)^k\)</td></tr>
            <tr><td>\(8\)</td><td>\(0\)</td><td>\(1\)</td><td>\(e^{-j\frac{4\pi}{3}k}\)</td><td>\(\left(-\frac{1}{2} + j\frac{\sqrt{3}}{2}\right)^k\)</td></tr>
            <tr><td>\(9\)</td><td>\(+\frac{\sqrt{2}}{2}\)</td><td>\(1 - \frac{\sqrt{2}}{2}\)</td><td>\(e^{-j\frac{9\pi}{6}k} = e^{-j\frac{3\pi}{2}k}\)</td><td>\((+j)^k\)</td></tr>
            <tr><td>\(10\)</td><td>\(+1\)</td><td>\(0\)</td><td>\(e^{-j\frac{5\pi}{3}k}\) (çarpı \(0\))</td><td>— (\(s(10)=0\) düşer)</td></tr>
            <tr><td>\(11\)</td><td>\(+\frac{\sqrt{2}}{2}\)</td><td>\(1 - \frac{\sqrt{2}}{2}\)</td><td>\(e^{-j\frac{11\pi}{6}k}\)</td><td>\(\left(\frac{\sqrt{3}}{2} + \frac{j}{2}\right)^k\)</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>DC Katsayısı \(S_{\mathrm{d}}(0)\) Hesabı (adım adım toplama!):</strong> İlk 8 terim (\(n = 0,\dots,7\)) tam bir sinüs periyodu olduğundan sinüsler birbirini götürür ve toplam tam \(8\)’dir; son 4 terim (\(n = 8,\dots,11\)) ise c) şıkkıyla aynıdır (\(3 - \sqrt{2}\))! Açıkça toplayalım:</p>
      \[
      \begin{aligned}
      S_{\mathrm{d}}(0) &= \underbrace{1 + \left(1 - \frac{\sqrt{2}}{2}\right) + 0 + \left(1 - \frac{\sqrt{2}}{2}\right) + 1 + \left(1 + \frac{\sqrt{2}}{2}\right) + 2 + \left(1 + \frac{\sqrt{2}}{2}\right)}_{=\, 8} \\
      &\quad + \underbrace{1 + \left(1 - \frac{\sqrt{2}}{2}\right) + 0 + \left(1 - \frac{\sqrt{2}}{2}\right)}_{=\, 3 - \sqrt{2}} \\
      &= 8 + 3 - \sqrt{2} = \mathbf{11 - \sqrt{2}} \approx 9.5858
      \end{aligned}
      \]
      \[ \boxed{S_{\mathrm{d}}(k) = \begin{cases} 11 - \sqrt{2}, & k = 0 \\ \displaystyle\sum_{n=0}^{11} s(n)\,e^{-j\frac{\pi}{6}nk}, & 1 \le k \le 11 \end{cases}} \]
      <p><em>Ek Simetri Güzelliği:</em> Tabloda \(s(n) = s(12 - n)\) (\(s(1)=s(11),\, s(2)=s(10)=0,\, s(3)=s(9),\, s(4)=s(8),\, s(5)=s(7)\)) çift simetrisi olduğu için eşlenik kökler birleşir ve <strong>tüm \(S_{\mathrm{d}}(k)\) katsayıları saf reel</strong> çıkar (örneğin \(k=3\) ve \(k=9\) için \(S_{\mathrm{d}}(3)=S_{\mathrm{d}}(9)=1\), \(k=6\) için \(S_{\mathrm{d}}(6)=\sqrt{2}-1\)!).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 12 indeksin her biri için hem \(s(n)\) değerini hem de birim çember üzerindeki 12. dereceden birlik kökünü (\(30^{\circ}\) katları) eksiksiz kurduk; \(S_{\mathrm{d}}(0)\) toplamını neden \(12\) değil de \(11 - \sqrt{2}\) çıktığını 1.5 periyotluk pencere kesimiyle somutlaştırdık.</div>
    </div>
  </div>

  <!-- SVG 4.27b: Unit Circle 6th Roots (z, z*, -z, -z*) + Sparse 6-Periodic DFT Spectrum -->
  <div class="diagram-box">
    <svg id="u4b2-svg-4-27-b" viewBox="0 0 780 235" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.27b z = 1/2 + j√3/2 birim çember kökleri ve 6-periyodik seyrek DFT spektrumu">
      <defs>
        <marker id="u4b2-arr-27b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>
      <!-- Left: Unit Circle with z, z*, -z, -z* -->
      <rect x="8" y="8" width="320" height="218" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="168" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">4.27(b) Birim Çemberde 4 Kök: z = ½ + j√3/2</text>
      <!-- Center (168, 126), R = 68 => cos(60)=34, sin(60)=58.9 -->
      <circle cx="168" cy="126" r="68" fill="none" stroke="var(--border)" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="68" y1="126" x2="268" y2="126" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-27b)"/>
      <line x1="168" y1="210" x2="168" y2="42" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-27b)"/>
      <text x="272" y="130" font-size="10" font-weight="700" fill="var(--text-muted)">Re</text>
      <text x="175" y="50" font-size="10" font-weight="700" fill="var(--text-muted)">Im</text>
      <!-- z = (+34, -59) = (202, 67) -->
      <line x1="168" y1="126" x2="202" y2="67" stroke="var(--rwth-blue)" stroke-width="2.2"/><circle cx="202" cy="67" r="4.5" fill="var(--rwth-blue)"/>
      <text x="210" y="64" font-size="10" font-weight="800" fill="var(--rwth-blue)">z (n=10)</text>
      <!-- z* = (+34, +59) = (202, 185) -->
      <line x1="168" y1="126" x2="202" y2="185" stroke="var(--accent-cyan)" stroke-width="2.2"/><circle cx="202" cy="185" r="4.5" fill="var(--accent-cyan)"/>
      <text x="210" y="191" font-size="10" font-weight="800" fill="var(--accent-cyan)">z* (n=2)</text>
      <!-- -z = (-34, +59) = (134, 185) -->
      <line x1="168" y1="126" x2="134" y2="185" stroke="var(--accent-purple)" stroke-width="2.2"/><circle cx="134" cy="185" r="4.5" fill="var(--accent-purple)"/>
      <text x="126" y="191" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-purple)">−z (n=4)</text>
      <!-- -z* = (-34, -59) = (134, 67) -->
      <line x1="168" y1="126" x2="134" y2="67" stroke="var(--accent-red)" stroke-width="2.2"/><circle cx="134" cy="67" r="4.5" fill="var(--accent-red)"/>
      <text x="126" y="64" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-red)">−z* (n=8)</text>

      <!-- Right: Sparse DFT Spectrum Im{Sd(k)} for k = 0..11 -->
      <rect x="342" y="8" width="430" height="218" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4"/>
      <text x="557" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">4.27(b) Saf Sanal DFT Spektrumu Im{S_d(k)} (M = 12, M' = 6 Periyodik!)</text>
      <!-- Highlight first subperiod k=0..5 -->
      <rect x="374" y="42" width="184" height="162" rx="5" fill="var(--accent-purple)" opacity="0.07" stroke="var(--accent-purple)" stroke-width="1" stroke-dasharray="3,2"/>
      <text x="466" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-purple)">Alt Periyot M' = 6 (k = 0..5)</text>
      <!-- Axis at y=126, k=0..11: x = 386 + k*31; +3 at y=72, -3 at y=180 -->
      <line x1="364" y1="126" x2="754" y2="126" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#u4b2-arr-27b)"/>
      <line x1="386" y1="204" x2="386" y2="48" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#u4b2-arr-27b)"/>
      <text x="758" y="130" font-size="10.5" font-weight="700" fill="var(--text)">k</text>
      <text x="380" y="76" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--accent-green)">+3</text>
      <text x="380" y="184" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--accent-red)">−3</text>
      <!-- k=0 (386): 0 -->
      <circle cx="386" cy="126" r="3" fill="var(--text-muted)"/><text x="386" y="141" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">0</text>
      <!-- k=1 (417): -3 -->
      <line x1="417" y1="126" x2="417" y2="180" stroke="var(--accent-red)" stroke-width="3"/><circle cx="417" cy="180" r="4.5" fill="var(--accent-red)"/>
      <text x="417" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">1</text>
      <text x="417" y="196" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">−j3</text>
      <!-- k=2,3,4 (448,479,510): 0 -->
      <circle cx="448" cy="126" r="3" fill="var(--text-muted)"/><text x="448" y="141" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <circle cx="479" cy="126" r="3" fill="var(--text-muted)"/><text x="479" y="141" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">3</text>
      <circle cx="510" cy="126" r="3" fill="var(--text-muted)"/><text x="510" y="141" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">4</text>
      <!-- k=5 (541): +3 -->
      <line x1="541" y1="126" x2="541" y2="72" stroke="var(--accent-green)" stroke-width="3"/><circle cx="541" cy="72" r="4.5" fill="var(--accent-green)"/>
      <text x="541" y="141" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">5</text>
      <text x="541" y="64" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">+j3</text>
      <!-- k=6 (572): 0 -->
      <circle cx="572" cy="126" r="3" fill="var(--text-muted)"/><text x="572" y="141" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">6</text>
      <!-- k=7 (603): -3 -->
      <line x1="603" y1="126" x2="603" y2="180" stroke="var(--accent-red)" stroke-width="3"/><circle cx="603" cy="180" r="4.5" fill="var(--accent-red)"/>
      <text x="603" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">7</text>
      <text x="603" y="196" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">−j3</text>
      <!-- k=8,9,10 (634,665,696): 0 -->
      <circle cx="634" cy="126" r="3" fill="var(--text-muted)"/><text x="634" y="141" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">8</text>
      <circle cx="665" cy="126" r="3" fill="var(--text-muted)"/><text x="665" y="141" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">9</text>
      <circle cx="696" cy="126" r="3" fill="var(--text-muted)"/><text x="696" y="141" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">10</text>
      <!-- k=11 (727): +3 -->
      <line x1="727" y1="126" x2="727" y2="72" stroke="var(--accent-green)" stroke-width="3"/><circle cx="727" cy="72" r="4.5" fill="var(--accent-green)"/>
      <text x="727" y="141" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">11</text>
      <text x="727" y="64" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">+j3</text>
    </svg>
    <div class="diagram-caption">Şekil 25.2 (Aufgabe 4.27b): Solda 4 kökün birim çember üzerindeki tam simetrisi; sağda 12 noktalı DFT’de yalnızca 4 saf sanal çubuk (\(\pm j3\)) kalması ve \(M' = 6\) periyodikliği.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ 2 Satırlık Süper Hızlı Trigonometrik Doğrulama (4.27b &amp; 4.27c)!</div>
    <p><strong>4.27(b) Çarpım-Toplam Kontrolü:</strong> \(\sin(A)\cos(B) = \frac{1}{2}[\sin(A+B) + \sin(A-B)]\) formülüyle:
    \[ s(n) = \sin\!\left(\frac{2\pi}{3}n\right)\cos\!\left(\frac{\pi}{2}n\right) = \frac{1}{2}\left[\sin\!\left(\frac{7\pi}{6}n\right) + \sin\!\left(\frac{\pi}{6}n\right)\right] = \frac{1}{2}\left[\sin\!\left(\frac{2\pi}{12}\cdot 7n\right) + \sin\!\left(\frac{2\pi}{12}\cdot 1n\right)\right] \]
    \(M = 12\) uzunluklu DFT’de bir saf sinüs \(\sin\!\left(\frac{2\pi}{12} m n\right) = \frac{1}{2j}\left(e^{j\frac{2\pi}{12}mn} - e^{-j\frac{2\pi}{12}mn}\right)\), yalnızca \(k = m\)’de \(\frac{M}{2j} = -j6\) ve \(k = 12 - m\)’de \(+j6\) verir! Baştaki \(\frac{1}{2}\) ile çarpılınca: \(m = 1 \implies S_{\mathrm{d}}(1) = -j3,\, S_{\mathrm{d}}(11) = +j3\) ve \(m = 7 \implies S_{\mathrm{d}}(7) = -j3,\, S_{\mathrm{d}}(5) = +j3\); diğer her \(k\) sıfır! Birebir doğrulandı ✓!<br />
    <strong>4.27(c) Ters DFT Kontrolü (\(n = 0\)):</strong> \(\frac{1}{4}\sum_{k=0}^{3} S_{\mathrm{d}}(k) = \frac{1}{4}\big[(3 - \sqrt{2}) + 1 + (\sqrt{2} - 1) + 1\big] = \frac{4}{4} = 1 = s(0)\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">🚨 KRİTİK KLAUSUR-TİPP: Resmi PDF S. 71–72 (Kitap S. 65–66) Çift Baskı Hatası!</div>
    <p>Resmi çözüm kitapçığından çalışırken aklını karıştırabilecek <strong>iki baskı hatasına</strong> özellikle dikkat et:</p>
    <ol>
      <li><strong>PDF S. 71 (Kitap S. 65) en alt satır:</strong> \(\sin\!\left(\frac{\pi k}{3}\right) + \sin\!\left(\frac{2\pi k}{3}\right)\) ifadesi sadeleştirilirken yanlışlıkla <code>−j√3 sin(πk/3)·[1 + cos(πk/3)]</code> yazılmış ve <strong>\(2\) çarpanı unutulmuştur!</strong> İki kat açı kuralı \(\sin(2\alpha) = \mathbf{2}\sin(\alpha)\cos(\alpha)\) olduğu için doğru formül <strong>\(-j\sqrt{3}\sin\!\left(\frac{\pi k}{3}\right)\cdot\big[1 + 2\cos\!\left(\frac{\pi k}{3}\right)\big]\)</strong>’dir! Zaten bir sonraki sayfa olan <strong>PDF S. 72 (Kitap S. 66)</strong> tablosunun ikinci satırında doğru olan <code>1 + 2 cos(πk/3)</code> formülü kullanılmıştır! (Eğer \(2\) olmasaydı \(k=2\) için \(1 + \cos(2\pi/3) = 1 - 1/2 = 1/2 \neq 0\) çıkıp yanlış sonuç verirdi!)</li>
      <li><strong>PDF S. 72 (Kitap S. 66) tablo üst başlığı:</strong> Köşeli parantezde baskı hatasıyla <code>[sin(πk/2) bzw. cos(πk/2) mit M' = 6 periodisch]</code> yazılmıştır. Tablonun içindeki satırlarda da görüldüğü üzere doğrusu <strong>\(\sin(\pi k / 3)\) ve \(\cos(\pi k / 3)\)</strong>’tür (çünkü \(6\) periyotlu olan \(\pi k/3\)’tür; \(\pi k/2\) ise \(4\) periyotlu olurdu!).</li>
    </ol>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 25 -->
<div class="practice-card" id="st25-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 25 (Soru Tipi 25 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">DFT • Sonlu Geometrik Seri • Euler Ortogonalliği</span>
  </div>
  <p><strong>a)</strong> Periyodu \(M = 8\) olan periyodik bir dizinin bir periyodu \(s(0) = s(1) = s(2) = 1\) ve \(s(3) = s(4) = s(5) = s(6) = s(7) = 0\) olarak veriliyor. DFT katsayıları \(S_{\mathrm{d}}(k)\)’yi \(k = 0\) ve \(1 \le k \le 7\) için kapalı sinüs oranı formunda türetiniz; ayrıca \(k = 4\) değerini hem kapalı formülünüzden hem de doğrudan DFT toplamından hesaplayıp karşılaştırınız.<br />
  <strong>b)</strong> Periyodu \(M = 6\) olan \(s(n) = 2 + 3\cos\!\left(\dfrac{\pi}{3}n\right)\) dizisinin bir periyottaki \(s(0),\dots,s(5)\) değerlerini yazınız ve tüm \(S_{\mathrm{d}}(k)\) (\(k = 0,\dots,5\)) DFT katsayılarını hem Euler açılımıyla hem doğrudan toplamla doğrulayarak belirleyiniz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(k = 0\) için doğrudan \(3\) tane biri topla. \(1 \le k \le 7\) için \(q = e^{-j\frac{2\pi}{8}k} = e^{-j\frac{\pi}{4}k}\) ile 3 terimli geometrik seri \(\frac{1 - q^3}{1 - q}\) yaz. (b) Kosinüsü \(\cos(\alpha) = \frac{1}{2}(e^{j\alpha} + e^{-j\alpha})\) ile aç ve \(e^{-j\frac{\pi}{3}n} = e^{+j\frac{2\pi}{6}\cdot 5n}\) olduğunu kullan!</div>
  <div class="hint-panel" data-hint-panel="2">(a) Paydan \(e^{-j\frac{3\pi}{8}k}\), paydadan \(e^{-j\frac{\pi}{8}k}\) ortak paranteze al. (b) Ayrık ortogonallik kuralı: \(\sum_{n=0}^{M-1} e^{j\frac{2\pi}{M}(m - k)n} = M\) (eğer \(m \equiv k (\bmod M)\)), aksi hâlde \(0\)!</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: (a) \(S_{\mathrm{d}}(0) = 3\), \(S_{\mathrm{d}}(k) = e^{-j\frac{\pi}{4}k}\cdot\frac{\sin(3\pi k/8)}{\sin(\pi k/8)}\) ve \(S_{\mathrm{d}}(4) = +1\). (b) \(S_{\mathrm{d}}(0) = 12\), \(S_{\mathrm{d}}(1) = S_{\mathrm{d}}(5) = 9\), \(S_{\mathrm{d}}(2) = S_{\mathrm{d}}(3) = S_{\mathrm{d}}(4) = 0\)!</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik 25)</summary>
    <div class="sol-body">
      <p><strong>a) \(M = 8\) Dikdörtgen Darbe Dizisi (\(L = 3\) adet bir):</strong></p>
      <ul>
        <li>\(k = 0\): \(S_{\mathrm{d}}(0) = s(0) + s(1) + s(2) = 1 + 1 + 1 = \mathbf{3}\).</li>
        <li>\(1 \le k \le 7\): \(\frac{2\pi}{8} = \frac{\pi}{4}\) ve \(q = e^{-j\frac{\pi}{4}k} \neq 1\):
          \[
          \begin{aligned}
          S_{\mathrm{d}}(k) &= \sum_{n=0}^{2}\left(e^{-j\frac{\pi}{4}k}\right)^n = \frac{1 - e^{-j\frac{3\pi}{4}k}}{1 - e^{-j\frac{\pi}{4}k}} = \frac{e^{-j\frac{3\pi}{8}k}\left(e^{+j\frac{3\pi}{8}k} - e^{-j\frac{3\pi}{8}k}\right)}{e^{-j\frac{\pi}{8}k}\left(e^{+j\frac{\pi}{8}k} - e^{-j\frac{\pi}{8}k}\right)} \\
          &= e^{-j\left(\frac{3\pi}{8} - \frac{\pi}{8}\right)k}\cdot \frac{\sin\!\left(\frac{3\pi}{8}k\right)}{\sin\!\left(\frac{\pi}{8}k\right)} = \mathbf{e^{-j\frac{\pi}{4}k}\cdot \frac{\sin\!\left(\frac{3\pi}{8}k\right)}{\sin\!\left(\frac{\pi}{8}k\right)}}
          \end{aligned}
          \]
        </li>
        <li><strong>\(k = 4\) Çapraz Kontrolü:</strong>
          <br />• Kapalı formülden: \(e^{-j\pi}\cdot\dfrac{\sin(3\pi/2)}{\sin(\pi/2)} = (-1)\cdot\dfrac{-1}{+1} = \mathbf{+1}\).
          <br />• Doğrudan toplamdan: \(1 + e^{-j\pi} + e^{-j2\pi} = 1 + (-1) + (+1) = \mathbf{+1}\) ✓!</li>
      </ul>
      <p><strong>b) \(M = 6\), \(s(n) = 2 + 3\cos\!\left(\frac{\pi}{3}n\right)\):</strong></p>
      <ul>
        <li><strong>Zaman Değerleri (\(n = 0,\dots,5\)):</strong> \(s(0) = 2 + 3(1) = 5\), \(s(1) = 2 + 3(\frac{1}{2}) = 3.5\), \(s(2) = 2 + 3(-\frac{1}{2}) = 0.5\), \(s(3) = 2 + 3(-1) = -1\), \(s(4) = 0.5\), \(s(5) = 3.5\).</li>
        <li><strong>Euler Açılımı &amp; Ortogonallik:</strong> \(\frac{\pi}{3} = \frac{2\pi}{6}\cdot 1\) olduğundan:
          \[ s(n) = 2\cdot e^{j\frac{2\pi}{6}\cdot 0\cdot n} + \frac{3}{2}e^{j\frac{2\pi}{6}\cdot 1\cdot n} + \frac{3}{2}e^{-j\frac{2\pi}{6}\cdot 1\cdot n} = 2\cdot e^{j\frac{2\pi}{6}\cdot 0\cdot n} + \frac{3}{2}e^{j\frac{2\pi}{6}\cdot 1\cdot n} + \frac{3}{2}e^{j\frac{2\pi}{6}\cdot 5\cdot n} \]
          Her \(e^{j\frac{2\pi}{6} m n}\) bileşeni yalnızca \(k = m\) kutusunda \(M = 6\) verir, diğer kutularda sıfır olur:
          \[ S_{\mathrm{d}}(0) = 6\cdot 2 = \mathbf{12}, \qquad S_{\mathrm{d}}(1) = 6\cdot\frac{3}{2} = \mathbf{9}, \qquad S_{\mathrm{d}}(5) = 6\cdot\frac{3}{2} = \mathbf{9}, \qquad S_{\mathrm{d}}(2) = S_{\mathrm{d}}(3) = S_{\mathrm{d}}(4) = \mathbf{0} \]
        </li>
        <li><strong>Doğrudan Toplam Doğrulaması:</strong> \(S_{\mathrm{d}}(0) = 5 + 3.5 + 0.5 - 1 + 0.5 + 3.5 = \mathbf{12}\) ✓; ters DFT kontrolü: \(\frac{1}{6}(12 + 9 + 9) = \frac{30}{6} = 5 = s(0)\) ✓!</li>
      </ul>
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end">
  <button type="button" class="done-toggle" data-done="sec-u-kap4b">✓ Kapitel 4B Übung Tamamlandı</button>
</div>
`;
