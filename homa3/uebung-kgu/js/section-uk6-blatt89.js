window.HM3_UK_SECTIONS = window.HM3_UK_SECTIONS || {};

/* ============================================================================
   SECTION 11: ÜBUNGSBLATT 8 (27.11.2026 — TEIL A: A29–A32 + TEIL B KGÜ: B19–B21)
   ============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b8'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">Übungsblatt 8 • WiSe 2026/27 (27.11.2026)</span>
    <span class="hero-tag">Teil A: A29–A32 (Globalübung)</span>
    <span class="hero-tag">Teil B: B19–B21 (KGÜ • 30.11–04.12.2026)</span>
    <span class="hero-tag">Hesap Makinesiz • 7 Tam Çözüm</span>
  </div>
  <h1>Übungsblatt 8 — Fourier-Koeffizienten, Faltung, \(2L\)-Skalierung, Ableitung &amp; Gibbs-Phänomen</h1>
  <p>Fourier serilerinde RWTH sınavlarının en belirleyici araçlarını eksiksiz oturtuyoruz! <strong>Teil A</strong>'da \(x\sin x\)'in \(k=1\) rezonans katsayıları ve teleskopik yakınsaması (<strong>A29</strong>), periyodik <strong>Faltung</strong> teoremi \(c_k(f\ast g)=c_k(f)c_k(g)\) ile \(|x|\) açılımı (<strong>A30</strong>), \(2L\)-periyodik ölçekleme ve \(e^t\) (<strong>A31</strong>) ve yarım dalga doğrultucu \(\sin x\) (<strong>A32</strong>) çözülecek. <strong>Teil B (KGÜ)</strong>'de yarım testere dişi + tek/çift ayrıştırma (<strong>B19</strong>), öteleme &amp; parçalı \(C^1\) türev kuralıyla \(x^2 \to x \to \frac{\pi-x}{2}\) zinciri (<strong>B20</strong>) ve ünlü <strong>Gibbs Aşımı</strong> (<strong>B21</strong>) kanıtı seni bekliyor!</p>
</div>

<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
  <div class="sub-jump" style="margin:0" aria-label="Übungsblatt 8 hızlı atlama çubuğu">
    <a href="#auf-a29">A 29</a>
    <a href="#auf-a30">A 30</a>
    <a href="#auf-a31">A 31</a>
    <a href="#auf-a32">A 32</a>
    <a href="#auf-b19">B 19</a>
    <a href="#auf-b20">B 20</a>
    <a href="#auf-b21">B 21</a>
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
    <a class="btn-mini" href="../index.html#sec-hm3-k8-poly">Skript Kap. 8 →</a>
    <a class="btn-mini" href="../izlenecekler/index.html#k8">İlgili Videolar (K08) →</a>
    <a class="btn-mini" href="../../strategies/index.html?course=homa3&amp;topic=hm3-k8">Reçeteler →</a>
    <button class="done-toggle" data-done="sec-huk-b8" type="button">☐ Blatt 8 Tamamlandı</button>
  </div>
</div>

<div class="blatt-divider">Teil A — Globalübung (Aufgabe A 29 – A 32)</div>

<!-- ==================== AUFGABE A 29 ==================== -->
<div class="aufgabe-card" id="auf-a29">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 29 — Fourier-Reihe von \(f(x) = x\sin x\) &amp; Teleskop-Konvergenz bei \(x=0\)</div>
    </div>
    <span class="page-ref">Blatt 8 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f\), \(f(x) = x\sin x\) (\(x \in [0, 2\pi)\)) fonksiyonunun \(2\pi\)-periyodik uzantısı olsun.<br>
    <strong>(a)</strong> Reel Fourier katsayılarını \(a_k, b_k\) hesaplayınız ve \(T_N f\) polinomunu kurunuz.<br>
    <strong>(b)</strong> Buradan karmaşık Fourier katsayılarını \(c_k\) (\(k \in \mathbb{Z}\)) belirleyiniz.<br>
    <strong>(c)</strong> \(N \to \infty\) iken \(T_N f(0) \to f(0)\) olduğunu gösteriniz.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Yardımcı İntegraller &amp; a₀, a₁, b₁ Özel Durumları">
      Dikkat: \(f(x) = x\sin x\) fonksiyonu \([0,2\pi)\) üzerinde tanımlandığı için ne tek ne de çifttir! (Çünkü \(f(\pi/2) = \frac{\pi}{2}\) iken \(f(3\pi/2) = -\frac{3\pi}{2}\)!) Önce her \(m \in \mathbb{Z}\setminus\{0\}\) için kısmi integrasyonla iki şablon integral çıkaralım (\(u = x, u' = 1\)):
      \[ \begin{aligned} I_s(m) &:= \int_0^{2\pi} x\sin(mx)\,dx = \left[-x\frac{\cos(mx)}{m}\right]_0^{2\pi} + \frac{1}{m}\int_0^{2\pi}\cos(mx)\,dx = -\frac{2\pi\cdot 1}{m} + 0 = -\frac{2\pi}{m}, \\ I_c(m) &:= \int_0^{2\pi} x\cos(mx)\,dx = \left[x\frac{\sin(mx)}{m}\right]_0^{2\pi} - \frac{1}{m}\int_0^{2\pi}\sin(mx)\,dx = 0 - \frac{1}{m}\cdot 0 = 0! \end{aligned} \]
      Şimdi \(k = 0\) ve \(k = 1\) özel durumlarını (payda \(k^2-1=0\) tuzağından korunarak!) ayrı hesaplayalım:
      <ul>
        <li><strong>\(k = 0\):</strong> \(a_0 = \dfrac{1}{\pi}\displaystyle\int_0^{2\pi} x\sin x\,dx = \dfrac{1}{\pi}\,I_s(1) = \dfrac{1}{\pi}(-2\pi) = \mathbf{-2}\).</li>
        <li><strong>\(k = 1\) (\(a_1\)):</strong> \(\sin x\cos x = \frac{1}{2}\sin(2x)\) ile:
          \[ a_1 = \frac{1}{\pi}\int_0^{2\pi} x\sin x\cos x\,dx = \frac{1}{2\pi}\int_0^{2\pi} x\sin(2x)\,dx = \frac{1}{2\pi}\,I_s(2) = \frac{1}{2\pi}\left(-\frac{2\pi}{2}\right) = \mathbf{-\frac{1}{2}}. \]
        </li>
        <li><strong>\(k = 1\) (\(b_1\)):</strong> \(\sin^2 x = \frac{1 - \cos(2x)}{2}\) ile:
          \[ b_1 = \frac{1}{\pi}\int_0^{2\pi} x\sin^2 x\,dx = \frac{1}{2\pi}\int_0^{2\pi} x\,dx - \frac{1}{2\pi}\underbrace{I_c(2)}_{=\,0} = \frac{1}{2\pi}\left[\frac{x^2}{2}\right]_0^{2\pi} = \frac{1}{2\pi}\cdot\frac{4\pi^2}{2} = \mathbf{\pi}. \]
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(I_s(m) = -\frac{2\pi}{m}\) ve \(I_c(m) = 0\) iki satırlık şablonlarını başta çıkarmak geri kalan tüm \(a_k, b_k\) hesaplarını anında tek satıra indirir!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): Genel k ≥ 2 İçin aₖ, bₖ ve T_N f(x)">
      Trigonometrik çarpım-toplam özdeşliklerini kullanalım (\(k \ge 2 \implies k-1 \ge 1,\; k+1 \ge 3\)):
      \[ \sin x\cos(kx) = \frac{1}{2}\Big(\sin((1+k)x) + \sin((1-k)x)\Big), \qquad \sin x\sin(kx) = \frac{1}{2}\Big(\cos((k-1)x) - \cos((k+1)x)\Big). \]
      • <strong>\(a_k\) (\(k \ge 2\)):</strong>
      \[ \begin{aligned} a_k &= \frac{1}{2\pi}\Big(I_s(1+k) + I_s(1-k)\Big) = \frac{1}{2\pi}\left(-\frac{2\pi}{1+k} - \frac{2\pi}{1-k}\right) \\ &= -\left(\frac{1}{1+k} + \frac{1}{1-k}\right) = -\frac{(1-k) + (1+k)}{1 - k^2} = -\frac{2}{1 - k^2} = \mathbf{\frac{2}{k^2 - 1}}! \end{aligned} \]
      • <strong>\(b_k\) (\(k \ge 2\)):</strong>
      \[ b_k = \frac{1}{2\pi}\Big(\underbrace{I_c(k-1)}_{=\,0} - \underbrace{I_c(k+1)}_{=\,0}\Big) = \mathbf{0}! \]
      • <strong>Reel Fourier Polinomu \(T_N f(x)\) (\(N \ge 1\)):</strong> (\(\frac{a_0}{2} = \frac{-2}{2} = -1\)!)
      \[ \boxed{T_N f(x) = -1 - \frac{1}{2}\cos(x) + \pi\sin(x) + \sum_{k=2}^{N}\frac{2}{k^2 - 1}\cos(kx).} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(k\ge 2\) için tüm sinüs katsayıları \(b_k\) sıfırlandı; çünkü \(f(x) - \pi\sin x = (x - \pi)\sin x\) ifadesi \([0,2\pi]\)'de \(x=\pi\)'ye göre simetrik (yani \(2\pi\)-periyodik olarak <strong>çift</strong>!) bir fonksiyondur!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b) &amp; (c): Kompleks cₖ ve Teleskopik Toplamla T_N f(0) → f(0)">
      • <strong>(b) Kompleks Katsayılar \(c_k\) (Lemma 8.4: \(c_0 = \frac{a_0}{2}\), \(c_{\pm k} = \frac{1}{2}(a_k \mp i b_k)\) for \(k \ge 1\)):</strong>
      \[ \boxed{c_0 = -1, \qquad c_1 = -\frac{1}{4} - \frac{i\pi}{2}, \qquad c_{-1} = -\frac{1}{4} + \frac{i\pi}{2}, \qquad c_k = \frac{1}{k^2 - 1} \;\;(|k| \ge 2).} \]
      • <strong>(c) \(T_N f(0) \to f(0) = 0\) Kanıtı:</strong> \(x = 0\) koyalım (\(\cos(0)=1,\; \sin(0)=0\)):
      \[ T_N f(0) = -1 - \frac{1}{2} + \sum_{k=2}^{N}\frac{2}{k^2 - 1}. \]
      Basit kesirlere ayırma: \(\dfrac{2}{k^2 - 1} = \dfrac{2}{(k-1)(k+1)} = \dfrac{1}{k - 1} - \dfrac{1}{k + 1}\). Bu bir <strong>2 adımlı teleskopik toplamdır</strong> (\(N \ge 2\) için terimleri açalım!):
      \[ \begin{aligned} \sum_{k=2}^{N}\left(\frac{1}{k-1} - \frac{1}{k+1}\right) &= \left(\frac{1}{1} - \cancel{\frac{1}{3}}\right) + \left(\frac{1}{2} - \cancel{\frac{1}{4}}\right) + \left(\cancel{\frac{1}{3}} - \cancel{\frac{1}{5}}\right) + \dots + \left(\cancel{\frac{1}{N-2}} - \frac{1}{N}\right) + \left(\cancel{\frac{1}{N-1}} - \frac{1}{N+1}\right) \\ &= 1 + \frac{1}{2} - \frac{1}{N} - \frac{1}{N+1} = \frac{3}{2} - \frac{1}{N} - \frac{1}{N+1}. \end{aligned} \]
      Bunu \(T_N f(0)\)'da yerine koyunca \(-\frac{3}{2} + \frac{3}{2} = 0\) mucizevi biçimde sadeleşir:
      \[ T_N f(0) = -\frac{3}{2} + \frac{3}{2} - \frac{1}{N} - \frac{1}{N+1} = -\frac{1}{N} - \frac{1}{N+1} \xrightarrow{N\to\infty} \mathbf{0} = 0\cdot\sin(0) = f(0) \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ayrıca kontrol: \(f(0^+) = 0\cdot\sin 0 = 0\) ve \(f(2\pi^-) = 2\pi\sin(2\pi) = 0\) olduğundan \(f\) her yerde sürekli \(2\pi\)-periyodiktir ve Satz 8.25 gereği \(T_N f \to f\) düzgün yakınsar!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(x = \frac{\pi}{2}\) noktasında \(f(\frac{\pi}{2}) = \frac{\pi}{2} \approx 1{,}571\). \(T_3 f(\frac{\pi}{2}) = -1 - 0 + \pi + \frac{2}{3}\cos(\pi) + 0 = \pi - \frac{5}{3} \approx 1{,}475\) (ve \(\sum_{m=1}^\infty \frac{2(-1)^m}{4m^2-1} = 1 - \frac{\pi}{2}\) ekleyince tam \(\frac{\pi}{2}\)!) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Rezonanslı (\(k=1\) Özel) Fourier &amp; Teleskopik Limit</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>İntegrand \(\sin(\omega x)\) veya \(\cos(\omega x)\) içeriyorsa \(k = \omega\) rezonans değerini <strong>HER ZAMAN ayrı hesapla</strong> (yoksa \(0/0\) bölmesi çıkar!).</li>
      <li>Genel \(k\) için \(\frac{2}{k^2-1} = \frac{1}{k-1}-\frac{1}{k+1}\) basit kesir ayrımını gör ve \(N\to\infty\) limitini teleskopik kapat.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 29 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>A29'daki \((x-\pi)\sin x\) hilesini kullanarak: \(g(x) = (x-\pi)\sin x\) (\(x\in[0,2\pi)\)) fonksiyonunun çift olduğunu göster ve \(T_N g(x)\) polinomunu A29'dan tek satırda yaz!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Periyodik Çiftlik</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Lineerlik</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Sadeleşme</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(g(2\pi - x) = (2\pi - x - \pi)\sin(2\pi - x) = (\pi - x)(-\sin x) = (x-\pi)\sin x = g(x)\)!</div>
    <div class="hint-panel" data-hint-panel="2">\(g(x) = f(x) - \pi\sin x \implies T_N g(x) = T_N f(x) - \pi\sin x\)!</div>
    <div class="hint-panel" data-hint-panel="3">Tek sinüs terimi \(\pi\sin x\) iptal olur ve saf kosinüs serisi kalır!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(g(x) = f(x) - \pi\sin x\) için \(g(-x) = g(2\pi - x) = (\pi - x)(-\sin x) = (x-\pi)\sin x = g(x)\) (çift!). Dolayısıyla \(T_N g(x) = T_N f(x) - \pi\sin x = \mathbf{-1 - \frac{1}{2}\cos x + \sum_{k=2}^N \frac{2}{k^2-1}\cos(kx)}\) — tüm \(b_k = 0\) ✓!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 30 ==================== -->
<div class="aufgabe-card" id="auf-a30">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 30 — Periodische Faltung (\(c_k(f\ast g) = c_k(f)c_k(g)\)) &amp; Fourier-Reihe von \(|x|\)</div>
    </div>
    <span class="page-ref">Blatt 8 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f, g : \mathbb{R} \to \mathbb{C}\) \(2\pi\)-periyodik ve parçalı sürekli, Fourier katsayıları \(c_k(f), c_k(g)\) olsun; periyodik faltung (<span class="de-term" data-tr="Periyodik Konvolüsyon">periodische Faltung</span>):</p>
    \[ (f \ast g)(x) = \frac{1}{2\pi}\int_0^{2\pi} f(x - y)\,g(y)\,dy. \]
    <p><strong>(a)</strong> \(f \ast g\)'nin \(2\pi\)-periyodik olduğunu ve tüm \(k \in \mathbb{Z}\) için \(c_k(f \ast g) = c_k(f)\,c_k(g)\) sağlandığını gösteriniz.<br>
    <strong>(b)</strong> \(\chi\), \([0,\pi)\)'de \(\chi(x)=1\) ve \([\pi,2\pi)\)'de \(\chi(x)=0\) olan fonksiyonun \(2\pi\)-periyodik uzantısı olsun. \(c_k(\chi)\) ve \(\chi \ast \chi\) ifadelerini hesaplayınız; bunları kullanarak \(x \mapsto |x|\) (\(x \in [-\pi, \pi]\)) fonksiyonunun \(2\pi\)-periyodik uzantısının Fourier katsayılarını belirleyiniz.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 190" width="640" height="190" role="img" aria-label="Kare dalga chi ve faltungu chi*chi = |x|/(2pi) üçgen dalga grafiği">
      <!-- Left: chi(x) on [-pi, pi] -->
      <rect x="14" y="14" width="290" height="162" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="159" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Kare Dalga χ(x) (c_k(χ) = −i/(πk), k tek)</text>
      <line x1="34" y1="146" x2="284" y2="146" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="159" y1="48" x2="159" y2="154" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="59" y1="146" x2="159" y2="146" stroke="var(--rwth-blue)" stroke-width="3" />
      <line x1="159" y1="68" x2="259" y2="68" stroke="var(--rwth-blue)" stroke-width="3" />
      <circle cx="159" cy="68" r="3.5" fill="var(--rwth-blue)" />
      <circle cx="159" cy="146" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="59" y="162" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−π</text>
      <text x="159" y="162" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="259" y="162" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+π</text>
      <text x="152" y="72" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">1</text>

      <!-- Right: (chi * chi)(x) = |x|/(2pi) on [-pi, pi] -->
      <rect x="336" y="14" width="290" height="162" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="481" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">Faltung (χ ∗ χ)(x) = |x| / (2π) (Üçgen Dalga!)</text>
      <line x1="356" y1="146" x2="606" y2="146" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="481" y1="48" x2="481" y2="154" stroke="var(--text-muted)" stroke-width="1.3" />
      <polyline points="381,68 481,146 581,68" fill="none" stroke="var(--accent-purple)" stroke-width="3" />
      <text x="381" y="162" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−π</text>
      <text x="481" y="162" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="581" y="162" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+π</text>
      <text x="475" y="72" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-purple)">1/2</text>
      <text x="320" y="102" text-anchor="middle" font-size="16" font-weight="800" fill="var(--accent-green)">∗</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): 2π-Periyodiklik ve Faltung Teoremi c_k(f∗g) = c_k(f)·c_k(g)">
      • <strong>\(2\pi\)-Periyodiklik:</strong> \(f\) \(2\pi\)-periyodik olduğundan \(f(x + 2\pi - y) = f(x - y)\):
      \[ (f \ast g)(x + 2\pi) = \frac{1}{2\pi}\int_0^{2\pi} f(x + 2\pi - y)\,g(y)\,dy = \frac{1}{2\pi}\int_0^{2\pi} f(x - y)\,g(y)\,dy = (f \ast g)(x) \;\checkmark! \]
      • <strong>Faltung Teoremi:</strong> \(c_k(f \ast g)\) tanımını yazıp \(e^{-ikx} = e^{-ik(x-y)}e^{-iky}\) şeklinde ayıralım. \([0,2\pi]\times[0,2\pi]\) kompakt karesinde parçalı sürekli (sınırlı) fonksiyonlarda Fubini (Satz 3.9) ile integral sırasını değiştirelim:
      \[ \begin{aligned} c_k(f \ast g) &= \frac{1}{2\pi}\int_0^{2\pi} \left(\frac{1}{2\pi}\int_0^{2\pi} f(x-y)g(y)\,dy\right)e^{-ikx}\,dx \\ &\stackrel{\text{Fubini}}{=} \frac{1}{2\pi}\int_0^{2\pi} g(y)e^{-iky}\left(\frac{1}{2\pi}\int_0^{2\pi} f(x-y)e^{-ik(x-y)}\,dx\right)dy. \end{aligned} \]
      İç integralde \(u = x - y \implies du = dx\) koyalım (sınırlar \(x=0 \mapsto u=-y\), \(x=2\pi \mapsto u=2\pi - y\)). \(u \mapsto f(u)e^{-iku}\) çarpımı \(2\pi\)-periyodik olduğundan Aufgabe A27 (kaydırma değişmezliği) gereği iç integral \(-y\)'den bağımsız olarak tam \(c_k(f)\)'ye eşittir:
      \[ \frac{1}{2\pi}\int_{-y}^{2\pi - y} f(u)e^{-iku}\,du = \frac{1}{2\pi}\int_0^{2\pi} f(u)e^{-iku}\,du = c_k(f)! \]
      Sabit \(c_k(f)\) dışarı çıkınca geriye \(\frac{1}{2\pi}\int_0^{2\pi} g(y)e^{-iky}\,dy = c_k(g)\) kalır:
      \[ \boxed{c_k(f \ast g) = c_k(f)\,c_k(g) \qquad \forall k \in \mathbb{Z} \;\checkmark!} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Uzay/zaman alanındaki zor konvolüsyon integrali, Fourier alanında basit skaler çarpıma dönüştü (ET3'teki Faltungssatz'ın \(2\pi\)-periyodik Fourier serisi karşılığı!).</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): c_k(χ) ve (χ ∗ χ)(x) Hesabı">
      • <strong>\(c_k(\chi)\):</strong> \(\chi(x)=1\) yalnızca \([0,\pi)\)'de, \([\pi,2\pi)\)'de \(0\):
      <ul>
        <li>\(k = 0\): \(c_0(\chi) = \dfrac{1}{2\pi}\displaystyle\int_0^\pi 1\,dx = \mathbf{\frac{1}{2}}\).</li>
        <li>\(k \neq 0\): \(e^{-ik\pi} = (-1)^k\) ve \(\frac{1}{i} = -i\) olduğundan:
          \[ c_k(\chi) = \frac{1}{2\pi}\int_0^\pi e^{-ikx}\,dx = \frac{1}{2\pi}\left[\frac{e^{-ikx}}{-ik}\right]_0^\pi = \frac{1 - (-1)^k}{2\pi i k} = \begin{cases} -\dfrac{i}{\pi k}, & k \text{ tek}, \\ 0, & k \neq 0 \text{ çift.} \end{cases} \]
        </li>
      </ul>
      • <strong>\((\chi \ast \chi)(x)\) Hesabı:</strong> \(\chi(y) = 1\) yalnızca \(y \in [0,\pi)\)'de olduğundan:
      \[ (\chi \ast \chi)(x) = \frac{1}{2\pi}\int_0^{\pi} \chi(x - y)\,dy. \]
      \(x \in [0, 2\pi]\) için iki duruma ayıralım (\(u = x - y\) değişimiyle \(\int_{x-\pi}^x \chi(u)\,du\)):
      <ul>
        <li><strong>Durum 1 (\(x \in [0, \pi]\)):</strong> \(y \in [0, \pi]\) aralığında \(x - y \in [x-\pi, x]\). Bunun \([0, \pi)\) ile kesişimi (modulo \(2\pi\)) tam olarak \(y \in [0, x]\)'tir (uzunluk \(x\)):
          \[ (\chi \ast \chi)(x) = \frac{1}{2\pi}\int_0^x 1\,dy = \frac{x}{2\pi}. \]
        </li>
        <li><strong>Durum 2 (\(x \in [\pi, 2\pi]\)):</strong> \(x - y \in [0, \pi) \iff y \in (x - \pi, x]\). Bunun \([0, \pi]\) ile kesişimi \([x-\pi, \pi]\)'dir (uzunluk \(\pi - (x-\pi) = 2\pi - x\)):
          \[ (\chi \ast \chi)(x) = \frac{1}{2\pi}\int_{x-\pi}^{\pi} 1\,dy = \frac{2\pi - x}{2\pi}. \]
        </li>
      </ul>
      Şimdi bunu \(2\pi\)-periyodiklikle <strong>\([-\pi, \pi]\)</strong> aralığında okuyalım! \(x \in [-\pi, 0]\) için \(x + 2\pi \in [\pi, 2\pi]\) olduğundan Durum 2 uygulanır:
      \[ (\chi \ast \chi)(x) = (\chi \ast \chi)(x + 2\pi) = \frac{2\pi - (x + 2\pi)}{2\pi} = \frac{-x}{2\pi} = \frac{|x|}{2\pi}! \]
      \(x \in [0, \pi]\) için zaten \(\frac{x}{2\pi} = \frac{|x|}{2\pi}\). Sonuç — tüm \(x \in [-\pi, \pi]\) için:
      \[ \boxed{(\chi \ast \chi)(x) = \frac{|x|}{2\pi} \quad \Longleftrightarrow \quad |x| = 2\pi\,(\chi \ast \chi)(x)!} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki dikdörtgen darbenin konvolüsyonu bir <strong>üçgen dalga</strong> üretir — burada tam olarak \(|x|/(2\pi)\) çıktı!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Tek Satırda |x| Fourier Katsayıları (Kısmi İntegrasyonsuz!)">
      \(|x| = 2\pi\,(\chi \ast \chi)(x)\) eşitliğine (a) şıkkındaki Faltung teoremini uygulayalım (\(i^2 = -1\)):
      \[ c_k(|x|) = 2\pi\,c_k(\chi \ast \chi) = 2\pi\,\big(c_k(\chi)\big)^2! \]
      Tek tek yerine koyalım:
      <ul>
        <li><strong>\(k = 0\):</strong> \(c_0(|x|) = 2\pi\cdot\left(\dfrac{1}{2}\right)^2 = \mathbf{\dfrac{\pi}{2}}\).</li>
        <li><strong>\(k\) tek:</strong> \(c_k(|x|) = 2\pi\cdot\left(-\dfrac{i}{\pi k}\right)^2 = 2\pi\cdot\dfrac{i^2}{\pi^2 k^2} = \mathbf{-\dfrac{2}{\pi k^2}}\).</li>
        <li><strong>\(k \neq 0\) çift:</strong> \(c_k(|x|) = 2\pi\cdot 0^2 = \mathbf{0}\).</li>
      </ul>
      (Reel katsayılar da hemen okunur: \(a_0 = 2c_0 = \pi\), tek \(k \ge 1\) için \(a_k = 2c_k = -\dfrac{4}{\pi k^2}\), çift \(k \ge 2\) için \(a_k = 0\), tüm \(b_k = 0\)!)
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kısmi integrasyon yapmadan, sadece \(\chi\) kare dalgasının katsayılarının karesini alıp \(2\pi\) ile çarparak \(|x|\)'in tüm Fourier katsayılarını saniyede çıkardık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(|x|\) fonksiyonu sürekli \(2\pi\)-periyodik (çünkü \(|-\pi| = |\pi| = \pi\)) olduğundan \(x = 0\)'da seri tam \(0\) vermelidir: \(\frac{\pi}{2} - \frac{4}{\pi}\sum_{m=0}^\infty \frac{1}{(2m+1)^2} = 0 \iff \sum_{m=0}^\infty \frac{1}{(2m+1)^2} = \frac{\pi^2}{8}\) (meşhur tek kareler toplamı = \(\frac{3}{4}\cdot\frac{\pi^2}{6} = \frac{\pi^2}{8}\) ✓)!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Periyodik Faltung &amp; Üçgen Dalga Katsayıları</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Faltung teoremi kanıtında: \(e^{-ikx} = e^{-ik(x-y)}e^{-iky}\) yaz, Fubini ile sırayı değiştir, \(u=x-y\) koy ve \(2\pi\)-periyodik kaydırma değişmezliğini (A27) kullan!</li>
      <li>\((f\ast f)\) katsayılarını bulurken \(c_k(f)\)'nin <strong>karesini</strong> al (eksi işaretine dikkat: \((-i)^2 = -1\)!).</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 30 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>A30(b)'de bulduğun \(c_k(|x|)\) katsayılarını ve Parseval özdeşliğini (Satz 8.13) kullanarak \(\displaystyle\sum_{m=0}^{\infty}\frac{1}{(2m+1)^4}\) toplamını hesapla!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: L² Normu</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Parseval Sol/Sağ</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Payda Eşitle</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\frac{1}{2\pi}\int_{-\pi}^{\pi} |x|^2\,dx = \frac{1}{\pi}\int_0^\pi x^2\,dx = \frac{\pi^2}{3}\).</div>
    <div class="hint-panel" data-hint-panel="2">\(\sum_{k\in\mathbb{Z}}|c_k|^2 = \left(\frac{\pi}{2}\right)^2 + 2\sum_{m=0}^\infty \frac{4}{\pi^2(2m+1)^4} = \frac{\pi^2}{4} + \frac{8}{\pi^2}\sum_{m=0}^\infty \frac{1}{(2m+1)^4}\).</div>
    <div class="hint-panel" data-hint-panel="3">\(\frac{\pi^2}{3} - \frac{\pi^2}{4} = \frac{\pi^2}{12} \implies \sum = \frac{\pi^4}{96}\)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      Parseval: \(\frac{\pi^2}{3} = \frac{\pi^2}{4} + \frac{8}{\pi^2}\sum_{m=0}^\infty \frac{1}{(2m+1)^4} \implies \frac{8}{\pi^2}\sum_{m=0}^\infty \frac{1}{(2m+1)^4} = \frac{\pi^2}{12} \implies \displaystyle\sum_{m=0}^\infty \frac{1}{(2m+1)^4} = \mathbf{\frac{\pi^4}{96}}\) (Kontrol: \(\frac{15}{16}\cdot\frac{\pi^4}{90} = \frac{\pi^4}{96}\) ✓!).
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 31 ==================== -->
<div class="aufgabe-card" id="auf-a31">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 31 — \(2L\)-Periodische Fourier-Reihen &amp; Beispiel \(f(t) = e^t\) auf \([-1, 1)\)</div>
    </div>
    <span class="page-ref">Blatt 8 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(L > 0\) ve \(f : \mathbb{R} \to \mathbb{C}\) \(2L\)-periyodik, \([-L, L]\) üzerinde R-integre edilebilir olsun.<br>
    <strong>(a)</strong> \(g(x) := f\!\left(\frac{L}{\pi}x\right)\) fonksiyonunun \(2\pi\)-periyodik olduğunu ve \(c_k(g) = \dfrac{1}{2L}\displaystyle\int_{-L}^{L} f(t)\,e^{-i\pi kt/L}\,dt\) sağlandığını gösteriniz.<br>
    <strong>(b)</strong> \(f\), \(f(t) = e^t\) (\(t \in [-1, 1)\)) fonksiyonunun \(2\)-periyodik uzantısı olsun. \(c_k(g)\) katsayılarını ve reel Fourier polinomu \(T_N g(\pi t)\)'yi \(t\)'nin bir fonksiyonu olarak hesaplayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): 2L → 2π Ölçekleme Kanıtı">
      • <strong>\(2\pi\)-Periyodiklik:</strong> Her \(x \in \mathbb{R}\) için:
      \[ g(x + 2\pi) = f\!\left(\frac{L}{\pi}(x + 2\pi)\right) = f\!\left(\frac{L}{\pi}x + 2L\right) \stackrel{2L\text{-per.}}{=} f\!\left(\frac{L}{\pi}x\right) = g(x) \;\checkmark! \]
      • <strong>Katsayı formülü:</strong> Simetrik \([-\pi, \pi]\) aralığında (Bem. 8.3) \(c_k(g) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(\frac{L}{\pi}x)e^{-ikx}\,dx\). Şimdi \(t = \dfrac{L}{\pi}x \iff x = \dfrac{\pi}{L}t,\; dx = \dfrac{\pi}{L}\,dt\) koyalım (sınırlar \(x = -\pi \mapsto t = -L\), \(x = \pi \mapsto t = L\)):
      \[ c_k(g) = \frac{1}{2\cancel{\pi}}\int_{-L}^{L} f(t)\,e^{-i\pi k t/L}\cdot\frac{\cancel{\pi}}{L}\,dt = \mathbf{\frac{1}{2L}\int_{-L}^{L} f(t)\,e^{-i\pi k t/L}\,dt} \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Periyodu \(2\pi\) olmayan (\(T = 2L\)) tüm fonksiyonlar tek bir doğrusal zaman/uzay ölçeklemesiyle standart \(2\pi\) teorisine indirgenir!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): L = 1, f(t) = eᵗ İçin c_k(g) Hesabı">
      Periyot \(2 = 2L \implies L = 1\). (a) formülünde \(L = 1\) ve \(f(t) = e^t\) koyalım (\(e^t e^{-i\pi k t} = e^{(1 - i\pi k)t}\); payda \(1 - i\pi k \neq 0\) her \(k \in \mathbb{Z}\) için!):
      \[ \begin{aligned} c_k(g) &= \frac{1}{2}\int_{-1}^{1} e^{(1 - i\pi k)t}\,dt = \frac{1}{2}\left[\frac{e^{(1 - i\pi k)t}}{1 - i\pi k}\right]_{t=-1}^{t=1} \\ &= \frac{e^{1}e^{-i\pi k} - e^{-1}e^{+i\pi k}}{2(1 - i\pi k)}. \end{aligned} \]
      Her tam sayı \(k \in \mathbb{Z}\) için \(e^{-i\pi k} = e^{+i\pi k} = (-1)^k\) ve \(\dfrac{e - e^{-1}}{2} = \sinh(1)\) olduğundan:
      \[ c_k(g) = \frac{(-1)^k\sinh(1)}{1 - i\pi k}. \]
      Reel ve sanal kısımları ayırmak için pay ve paydayı eşlenik \((1 + i\pi k)\) ile çarpalım (\((1-i\pi k)(1+i\pi k) = 1 + \pi^2 k^2\)):
      \[ \boxed{c_k(g) = \frac{(-1)^k\sinh(1)}{1 + \pi^2 k^2}\,(1 + i\pi k) = \frac{(-1)^k\sinh(1)}{1 + \pi^2 k^2} + i\,\frac{(-1)^k\pi k\sinh(1)}{1 + \pi^2 k^2} \qquad (k \in \mathbb{Z}).} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(e^t\)'nin üstel doğası sayesinde karmaşık \(c_k\) integrali kısmi integrasyona hiç girmeden tek satırda çıktı! Reel \(a_k, b_k\) ile yapsaydık ikişer kez kısmi integrasyon gerekecekti!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Reel Katsayılar a_k, b_k ve T_N g(πt)">
      \(g\) reel olduğundan Lemma 8.4 ile:
      <ul>
        <li>\(k = 0\): \(\dfrac{a_0}{2} = c_0(g) = \sinh(1) \implies a_0 = 2\sinh(1)\).</li>
        <li>\(k \ge 1\):
          \[ a_k = 2\operatorname{Re}(c_k) = \frac{2(-1)^k\sinh(1)}{1 + \pi^2 k^2}, \qquad b_k = -2\operatorname{Im}(c_k) = \frac{-2(-1)^k\pi k\sinh(1)}{1 + \pi^2 k^2} = \frac{2(-1)^{k+1}\pi k\sinh(1)}{1 + \pi^2 k^2}. \]
        </li>
      </ul>
      \(x = \pi t\) koyarak reel Fourier polinomu \(T_N g(\pi t)\)'yi yazalım:
      \[ \boxed{T_N g(\pi t) = \sinh(1) + 2\sinh(1)\sum_{k=1}^{N}\frac{(-1)^k}{1 + \pi^2 k^2}\Big(\cos(\pi k t) - \pi k\sin(\pi k t)\Big).} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(b_k = -2\operatorname{Im}(c_k)\) eksi işareti sayesinde \(\cos(\pi kt)\) ile \(\pi k\sin(\pi kt)\) arasına <strong>eksi</strong> geldi! Bu işareti hemen aşağıda sağlama ile doğruluyoruz.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    1) \(t = 1\) sıçrama noktası: \(f(1^-) = e\), \(f(1^+) = f(-1^+) = e^{-1}\), ortalama \(\frac{e + e^{-1}}{2} = \cosh(1) \approx 1{,}543\). Formülde \(t = 1\) koy (\(\cos(\pi k) = (-1)^k\), \(\sin(\pi k) = 0\), \((-1)^k(-1)^k = +1\)): \(\sinh(1) + 2\sinh(1)\sum_{k=1}^\infty \frac{1}{1+\pi^2 k^2} = \sinh(1)\cdot\coth(1) = \mathbf{\cosh(1)}\) ✓! 2) \(t = \frac{1}{2}\) noktasında \(f(1/2) = \sqrt{e} \approx 1{,}649\); ilk terim (\(k=1\)): \(\sinh(1) + 2\sinh(1)\frac{-1}{1+\pi^2}(0 - \pi\cdot 1) \approx 1{,}175 + 0{,}679 = 1{,}854\) (doğru yönde artıyor — eğer \(b_k\) işareti yanlış olsaydı \(1{,}175 - 0{,}679 = 0{,}496 < 1\) çıkardı, hemen yakalanırdı!).
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — \(e^{\alpha t}\) ve \(2L\)-Periyodik Fonksiyonlar</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>\(e^{\alpha t}\) gördüğünde daima <strong>kompleks \(c_k\)</strong> üzerinden git (kısmi integrasyon sıfır!).</li>
      <li>Paydayı eşlenikle rasyonelleştir, ardından \(a_k = 2\operatorname{Re}(c_k)\) ve \(b_k = \mathbf{-}2\operatorname{Im}(c_k)\) ile reele çevir.</li>
      <li>Ters işaret hatasını yakalamak için mutlaka tek bir nokta (\(t = L/2\) gibi) test et!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 31 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(f(t) = e^{2t}\) (\(t \in [-1, 1)\), \(2\)-periyodik) için \(c_k(g)\) katsayılarını bul ve \(t=0\) noktasında serinin \(1\)'e yakınsadığını kullanarak \(\sum_{k=1}^\infty \frac{(-1)^k}{4 + \pi^2 k^2}\) toplamını çıkar!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: c_k(g)</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: t = 0 Noktası</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Toplamı Çek</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(c_k(g) = \frac{1}{2}\int_{-1}^1 e^{(2-i\pi k)t}\,dt = \frac{(-1)^k\sinh(2)}{2 - i\pi k} = \frac{(-1)^k\sinh(2)(2+i\pi k)}{4+\pi^2 k^2}\).</div>
    <div class="hint-panel" data-hint-panel="2">\(t=0\) sürekli nokta: \(f(0)=1 = c_0 + 2\sum_{k=1}^\infty \operatorname{Re}(c_k) = \frac{\sinh(2)}{2} + 4\sinh(2)\sum_{k=1}^\infty \frac{(-1)^k}{4+\pi^2 k^2}\).</div>
    <div class="hint-panel" data-hint-panel="3">\(\sum_{k=1}^\infty \frac{(-1)^k}{4+\pi^2 k^2} = \frac{1}{4\sinh(2)} - \frac{1}{8}\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(c_k(g) = \frac{(-1)^k\sinh(2)}{2 - i\pi k} = \frac{(-1)^k\sinh(2)(2 + i\pi k)}{4 + \pi^2 k^2}\). \(t = 0\)'da süreklilik (Satz 8.21):
      \[ 1 = \frac{\sinh(2)}{2} + 4\sinh(2)\sum_{k=1}^\infty \frac{(-1)^k}{4 + \pi^2 k^2} \implies \sum_{k=1}^\infty \frac{(-1)^k}{4 + \pi^2 k^2} = \mathbf{\frac{1}{4\sinh(2)} - \frac{1}{8}}. \]
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 32 ==================== -->
<div class="aufgabe-card" id="auf-a32">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 32 — Einweggleichrichtung \(f(x) = \sin x\) auf \([0,\pi)\), \(0\) auf \([\pi,2\pi)\)</div>
    </div>
    <span class="page-ref">Blatt 8 • S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f\), \(x \in [0,\pi)\)'de \(\sin x\) ve \(x \in [\pi, 2\pi)\)'de \(0\) olarak verilen fonksiyonun \(2\pi\)-periyodik uzantısı olsun.<br>
    <strong>(a)</strong> \(c_k\) (\(k \in \mathbb{Z}\)) karmaşık Fourier katsayılarını hesaplayınız.<br>
    <strong>(b)</strong> \(c_{\pm k} = \frac{1}{2}(a_k \mp i b_k)\) ile reel katsayılar \(a_k, b_k\)'yi belirleyiniz ve reel Fourier polinomu \(T_N f\)'yi kurunuz.<br>
    <strong>(c)</strong> Sonucunuzu \(f(x) = \dfrac{1}{2}\big(\sin x + |\sin x|\big)\) özdeşliği ve <strong>Aufgabe A 28</strong> ile doğrulayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Euler İle Kompleks Katsayılar c_k (k = ±1 Özel!)">
      \(\sin x = \dfrac{e^{ix} - e^{-ix}}{2i}\) yazarak integrali doğrudan üstel biçime çevirelim:
      \[ c_k = \frac{1}{2\pi}\int_0^\pi \sin(x)\,e^{-ikx}\,dx = \frac{1}{4\pi i}\int_0^\pi \Big(e^{i(1-k)x} - e^{-i(1+k)x}\Big)\,dx. \]
      Paydanın sıfır olduğu <strong>\(k = 1\)</strong> ve <strong>\(k = -1\)</strong> durumlarını ayrı hesaplayalım!
      <ul>
        <li><strong>\(k = 1\):</strong> İlk terim \(e^0 = 1\), ikinci terim \(e^{-2ix}\) (\(\int_0^\pi e^{-2ix}dx = [\frac{e^{-2ix}}{-2i}]_0^\pi = \frac{1-1}{-2i} = 0\)):
          \[ c_1 = \frac{1}{4\pi i}\left(\int_0^\pi 1\,dx - 0\right) = \frac{\pi}{4\pi i} = \frac{1}{4i} = \mathbf{-\frac{i}{4}}. \]
        </li>
        <li><strong>\(k = -1\):</strong> İlk terim \(e^{2ix}\) (integrali \(0\)), ikinci terim \(-1\):
          \[ c_{-1} = \frac{1}{4\pi i}\left(0 - \int_0^\pi 1\,dx\right) = -\frac{1}{4i} = \mathbf{+\frac{i}{4}} \quad (= \overline{c_1} \;\checkmark). \]
        </li>
        <li><strong>\(k \neq \pm 1\):</strong> \(e^{\pm i\pi(1\mp k)} = -e^{\mp ik\pi} = -(-1)^k = (-1)^{k+1}\) olduğundan:
          \[ \begin{aligned} c_k &= \frac{1}{4\pi i}\left[\frac{e^{i(1-k)x}}{i(1-k)} - \frac{e^{-i(1+k)x}}{-i(1+k)}\right]_0^\pi \\ &= \frac{1}{4\pi i^2}\left(\frac{(-1)^{k+1} - 1}{1 - k} + \frac{(-1)^{k+1} - 1}{1 + k}\right) \\ &= -\frac{(-1)^{k+1} - 1}{4\pi}\cdot\frac{(1+k) + (1-k)}{1 - k^2} = \frac{1 + (-1)^k}{2\pi(1 - k^2)}. \end{aligned} \]
          Dolayısıyla \(k \neq \pm 1\) <strong>tek</strong> ise \(c_k = 0\); \(k\) <strong>çift</strong> (\(k = 2m\)) ise \(1+(-1)^k = 2 \implies c_{2m} = \dfrac{1}{\pi(1 - 4m^2)}\)!
        </li>
      </ul>
      \[ \boxed{c_1 = -\frac{i}{4}, \quad c_{-1} = \frac{i}{4}, \quad c_{2m} = \frac{1}{\pi(1 - 4m^2)}\;(m\in\mathbb{Z}), \quad c_{2m+1} = 0\;(2m+1 \neq \pm 1).} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\sin x = \frac{e^{ix}-e^{-ix}}{2i}\) ile hiç kısmi integrasyon yapmadan \(c_k\)'yi çıkardık; \(k=\pm 1\) rezonans terimlerini ayrı tutmak zorunludur!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b) &amp; (c): Reel Polinom T_N f ve A28 İle Doğrulama">
      • <strong>(b) Reel Katsayılar (\(a_k = c_k + c_{-k}\), \(b_k = i(c_k - c_{-k})\)):</strong>
      <ul>
        <li>\(k = 0\): \(a_0 = 2c_0 = \dfrac{2}{\pi} \implies \dfrac{a_0}{2} = \dfrac{1}{\pi}\).</li>
        <li>\(k = 1\): \(a_1 = -\frac{i}{4} + \frac{i}{4} = 0\), \(b_1 = i\left(-\frac{i}{4} - \frac{i}{4}\right) = i\left(-\frac{i}{2}\right) = \mathbf{\frac{1}{2}}\).</li>
        <li>\(k = 2m \ge 2\) (çift): \(a_{2m} = 2c_{2m} = \mathbf{-\dfrac{2}{\pi(4m^2 - 1)}}\), \(b_{2m} = 0\).</li>
        <li>\(k \ge 3\) (tek): \(a_k = 0,\; b_k = 0\).</li>
      </ul>
      Reel Fourier Polinomu (\(N \ge 1\)):
      \[ \boxed{T_N f(x) = \frac{1}{\pi} + \frac{1}{2}\sin(x) - \frac{2}{\pi}\sum_{m=1}^{\lfloor N/2 \rfloor}\frac{\cos(2mx)}{4m^2 - 1}.} \]
      • <strong>(c) A28 İle Sağlama:</strong> \(x \in [0,\pi)\)'de \(|\sin x| = +\sin x \implies \frac{1}{2}(\sin x + |\sin x|) = \sin x\); \(x \in [\pi, 2\pi)\)'de \(|\sin x| = -\sin x \implies \frac{1}{2}(\sin x - \sin x) = 0\)! Dolayısıyla her \(x \in \mathbb{R}\) için \(f(x) = \frac{1}{2}\sin x + \frac{1}{2}|\sin x|\). Fourier polinomu lineer olduğundan (<a href="javascript:void(0)" onclick="goHukSec('sec-huk-b7','auf-a28')">Aufgabe A 28</a> sonucuyla):
      \[ T_N f(x) = \frac{1}{2}\sin x + \frac{1}{2}\left(\frac{2}{\pi} - \frac{4}{\pi}\sum_{m=1}^{\lfloor N/2\rfloor}\frac{\cos(2mx)}{4m^2 - 1}\right) = \frac{1}{\pi} + \frac{1}{2}\sin x - \frac{2}{\pi}\sum_{m=1}^{\lfloor N/2\rfloor}\frac{\cos(2mx)}{4m^2 - 1} \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Elektrik mühendisliğindeki yarım dalga doğrultucu (Einweggleichrichter) sinyalini hem sıfırdan kompleks \(c_k\) ile hem de tam dalga doğrultucu \(|\sin x|\) (A28) üzerinden birebir doğruladık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    DC ortalama değer \(\frac{1}{2\pi}\int_0^\pi \sin x\,dx = \frac{2}{2\pi} = \frac{1}{\pi}\), tam da \(c_0 = \frac{a_0}{2} = \frac{1}{\pi}\)! Ve \(x=\frac{\pi}{2}\)'de: \(\frac{1}{\pi} + \frac{1}{2} - \frac{2}{\pi}(-\frac{1}{3} + \frac{1}{15} - \dots) \approx 0{,}318 + 0{,}5 + 0{,}170 \approx 0{,}988 \to 1 = \sin(\pi/2)\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Parçalı Trigonometrik Fonksiyonlar</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Önce fonksiyonu bilinen temel fonksiyonların lineer kombinasyonu olarak yazabiliyor musun kontrol et (ör. \(\max(\sin x, 0) = \frac{1}{2}(\sin x + |\sin x|)\))!</li>
      <li>Doğrudan \(c_k\) hesaplarken \(\sin x = \frac{e^{ix}-e^{-ix}}{2i}\) koy ve \(k=\pm 1\)'i ayır.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 32 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(h(x) = \max(0,\; -\sin x)\) (yani \([0,\pi)\)'de \(0\), \([\pi, 2\pi)\)'de \(-\sin x\)) fonksiyonunun reel Fourier polinomunu \(h(x) = \frac{1}{2}(|\sin x| - \sin x)\) kullanarak tek satırda yaz!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Parçalı Kontrol</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: A28 Kullan</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Fark</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\([0,\pi)\)'de \(\frac{1}{2}(\sin x - \sin x)=0\); \([\pi,2\pi)\)'de \(\frac{1}{2}(-\sin x - \sin x)=-\sin x\) ✓!</div>
    <div class="hint-panel" data-hint-panel="2">A32'ye göre tek fark \(\sin x\) katsayısının \(+\frac{1}{2}\) yerine \(-\frac{1}{2}\) olmasıdır!</div>
    <div class="hint-panel" data-hint-panel="3">\(T_N h(x) = \frac{1}{\pi} - \frac{1}{2}\sin x - \frac{2}{\pi}\sum_{m=1}^{\lfloor N/2\rfloor}\frac{\cos(2mx)}{4m^2-1}\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(h(x) = \frac{1}{2}|\sin x| - \frac{1}{2}\sin x\) olduğundan A28'den doğrudan:
      \[ T_N h(x) = \mathbf{\frac{1}{\pi} - \frac{1}{2}\sin(x) - \frac{2}{\pi}\sum_{m=1}^{\lfloor N/2\rfloor}\frac{\cos(2mx)}{4m^2 - 1}}. \]
      (Sağlama: \(T_N f(x) + T_N h(x) = \frac{2}{\pi} - \frac{4}{\pi}\sum \frac{\cos(2mx)}{4m^2-1} = T_N(|\sin x|)\) ✓!)
    </div>
  </div>
</div>

<div class="blatt-divider">Teil B — Kleingruppenübung / KGÜ (Aufgabe B 19 – B 21)</div>

<!-- ==================== AUFGABE B 19 ==================== -->
<div class="aufgabe-card" id="auf-b19">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 19 — Halber Sägezahn (\(x\) auf \([0,\pi)\), \(0\) auf \([\pi,2\pi)\)) &amp; Gerade/Ungerade Zerlegung</div>
    </div>
    <span class="page-ref">Blatt 8 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f\), \(x \in [0,\pi)\)'de \(x\) ve \(x \in [\pi, 2\pi)\)'de \(0\) olarak tanımlı fonksiyonun \(2\pi\)-periyodik uzantısı olsun.<br>
    <strong>(a)</strong> \(c_k\) (\(k \in \mathbb{Z}\)) Fourier katsayılarını hesaplayınız.<br>
    <strong>(b)</strong> Buradan \(a_k, b_k\) reel katsayılarını belirleyiniz ve reel trigonometrik \(T_N f\) polinomunu yazınız.<br>
    <strong>(c)</strong> \(f\)'yi \((-\pi, \pi)\) aralığında bir çift (<span class="de-term" data-tr="Çift bileşen">gerader Anteil</span>) ve bir tek (<span class="de-term" data-tr="Tek bileşen">ungerader Anteil</span>) bileşene ayrıştırınız. Hangi bileşen \(a_k\)'ları, hangisi \(b_k\)'ları verir?</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Kompleks Katsayılar c_k (k = 0 ve k ≠ 0)">
      • <strong>\(k = 0\):</strong>
      \[ c_0 = \frac{1}{2\pi}\int_0^\pi x\,dx = \frac{1}{2\pi}\left[\frac{x^2}{2}\right]_0^\pi = \mathbf{\frac{\pi}{4}}. \]
      • <strong>\(k \neq 0\):</strong> Kısmi integrasyon (\(u = x \implies u'=1\), \(v' = e^{-ikx} \implies v = \frac{e^{-ikx}}{-ik}\)):
      \[ \begin{aligned} c_k &= \frac{1}{2\pi}\int_0^\pi x e^{-ikx}\,dx = \frac{1}{2\pi}\left(\left[\frac{x e^{-ikx}}{-ik}\right]_0^\pi - \int_0^\pi \frac{e^{-ikx}}{-ik}\,dx\right) \\ &= \frac{1}{2\pi}\left(\frac{\pi(-1)^k}{-ik} + \frac{1}{ik}\left[\frac{e^{-ikx}}{-ik}\right]_0^\pi\right) \\ &= \frac{(-1)^k}{-2ik} + \frac{(-1)^k - 1}{2\pi(-i^2 k^2)} = \mathbf{\frac{(-1)^k - 1}{2\pi k^2} + i\,\frac{(-1)^k}{2k}}! \end{aligned} \]
      <em>(Çünkü \(\frac{1}{-i} = +i\) ve \(-i^2 = +1\)!)</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{-i} = +i\) ve \(\frac{1}{i(-i)} = +1\) işaretlerini satır satır açtık: reel kısım sadece tek \(k\)'larda \(-\frac{1}{\pi k^2}\), sanal kısım ise tüm \(k\neq 0\) için \(\frac{(-1)^k}{2k}\) çıktı!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): Reel Katsayılar a_k, b_k ve T_N f(x)">
      \(f\) reel olduğundan \(a_k = 2\operatorname{Re}(c_k)\) ve \(b_k = -2\operatorname{Im}(c_k)\) (\(k \ge 1\)):
      \[ a_0 = 2c_0 = \frac{\pi}{2}, \qquad a_k = \frac{(-1)^k - 1}{\pi k^2} = \begin{cases} -\dfrac{2}{\pi k^2}, & k \text{ tek}, \\ 0, & k \ge 2 \text{ çift}, \end{cases} \qquad b_k = -\frac{(-1)^k}{k} = \frac{(-1)^{k+1}}{k}. \]
      Reel Fourier polinomu:
      \[ \boxed{T_N f(x) = \frac{\pi}{4} + \sum_{k=1}^{N}\left(\frac{(-1)^k - 1}{\pi k^2}\cos(kx) + \frac{(-1)^{k+1}}{k}\sin(kx)\right).} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(b_k = -2\operatorname{Im}(c_k) = -2\cdot\frac{(-1)^k}{2k} = \frac{(-1)^{k+1}}{k}\) ile işaretler tertemiz çıktı: \(k=1 \Rightarrow +\sin x\), \(k=2 \Rightarrow -\frac{1}{2}\sin(2x)\), \(k=3 \Rightarrow +\frac{1}{3}\sin(3x)\)!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (c): (−π, π) Üzerinde Çift + Tek Ayrıştırma">
      \(2\pi\)-periyodiklik gereği \(x \in (-\pi, 0)\) için \(x + 2\pi \in (\pi, 2\pi) \implies f(x) = 0\). Dolayısıyla \((-\pi, \pi)\) üzerinde \(f(x) = x\) (\(x \in [0,\pi)\)) ve \(f(x) = 0\) (\(x \in (-\pi, 0)\)).<br>
      Her fonksiyon tek türlü olarak \(f = f_g + f_u\) (çift + tek) şeklinde ayrılır:
      \[ f_g(x) := \frac{f(x) + f(-x)}{2} = \begin{cases} \frac{x + 0}{2} = \frac{x}{2}, & x \in [0,\pi), \\ \frac{0 + (-x)}{2} = \frac{-x}{2}, & x \in (-\pi, 0) \end{cases} = \mathbf{\frac{|x|}{2}} \quad (\text{ÇİFT!}), \]
      \[ f_u(x) := \frac{f(x) - f(-x)}{2} = \begin{cases} \frac{x - 0}{2} = \frac{x}{2}, & x \in [0,\pi), \\ \frac{0 - (-x)}{2} = \frac{x}{2}, & x \in (-\pi, 0) \end{cases} = \mathbf{\frac{x}{2}} \quad (\text{TEK!}). \]
      <strong>Hangi bileşen hangisini verir?</strong> Aufgabe A27 gereği:
      <ul>
        <li>Çift bileşen \(f_g(x) = \frac{|x|}{2}\) için \(b_k(f_g) = 0 \implies\) <strong>tüm \(a_k\) kosinüs katsayılarını \(f_g = \frac{|x|}{2}\) üretir!</strong> (Bak A30(b): \(a_k(|x|) = -\frac{4}{\pi k^2}\) yarısı tam \(-\frac{2}{\pi k^2}\) ✓!)</li>
        <li>Tek bileşen \(f_u(x) = \frac{x}{2}\) için \(a_k(f_u) = 0 \implies\) <strong>tüm \(b_k\) sinüs katsayılarını \(f_u = \frac{x}{2}\) üretir!</strong> (Bak B20(d): \(b_k(x) = \frac{2(-1)^{k+1}}{k}\) yarısı tam \(\frac{(-1)^{k+1}}{k}\) ✓!)</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Herhangi bir asimetrik fonksiyonun Fourier kosinüs serisi aslında onun <em>çift parçasının</em>, sinüs serisi ise <em>tek parçasının</em> Fourier serisidir!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(x = \frac{\pi}{2}\) noktasında \(f(\frac{\pi}{2}) = \frac{\pi}{2}\). Seride \(x = \frac{\pi}{2}\) koyunca tüm tek \(k\)'lar için \(\cos(k\pi/2) = 0\) düşer, \(\sin((2m+1)\pi/2) = (-1)^m\) kalır: \(\frac{\pi}{4} + \sum_{m=0}^\infty \frac{(-1)^m}{2m+1} = \frac{\pi}{4} + \frac{\pi}{4} = \mathbf{\frac{\pi}{2}}\) (Leibniz \(\pi/4\) serisi ✓)! Sıçrama noktası \(x = \pi\)'de ise \(\frac{\pi}{4} + \frac{2}{\pi}\sum_{m=0}^\infty \frac{1}{(2m+1)^2} = \frac{\pi}{4} + \frac{2}{\pi}\cdot\frac{\pi^2}{8} = \mathbf{\frac{\pi}{2}} = \frac{\pi + 0}{2}\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Çift + Tek Ayrıştırma Kısayolu</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Simetrik aralık \((-\pi, \pi)\) üzerinde \(f_g(x) = \frac{f(x)+f(-x)}{2}\) ve \(f_u(x) = \frac{f(x)-f(-x)}{2}\) yaz.</li>
      <li>\(a_k(f) = a_k(f_g)\) ve \(b_k(f) = b_k(f_u)\) olduğunu bilerek bilinen serilerden anında çapraz kontrol yap!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 19 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(h(x) = e^x\) (\(x \in (-\pi, \pi)\)) fonksiyonunu çift ve tek bileşenlerine ayır; hangi bilinen hiperbolik fonksiyonlar \(a_k(e^x)\) ve \(b_k(e^x)\)'yi üretir?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: f_g ve f_u</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: cosh &amp; sinh</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Katsayı Eşlemesi</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(f_g(x) = \frac{e^x + e^{-x}}{2}\) ve \(f_u(x) = \frac{e^x - e^{-x}}{2}\).</div>
    <div class="hint-panel" data-hint-panel="2">Bunlar tam olarak \(\cosh x\) (çift) ve \(\sinh x\) (tek) fonksiyonlarıdır!</div>
    <div class="hint-panel" data-hint-panel="3">\(a_k(e^x) = a_k(\cosh x)\) ve \(b_k(e^x) = b_k(\sinh x)\)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(e^x = \cosh(x) + \sinh(x)\). \(\cosh(-x) = \cosh(x)\) (çift) olduğundan tüm \(a_k(e^x)\) katsayıları \(\cosh(x)\)'ten; \(\sinh(-x) = -\sinh(x)\) (tek) olduğundan tüm \(b_k(e^x)\) katsayıları \(\sinh(x)\)'ten gelir!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 20 ==================== -->
<div class="aufgabe-card" id="auf-b20">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 20 — Verschiebung, Differentiation (\(C^1\) &amp; stückweise \(C^1\)) &amp; \(x^2 \to x \to \frac{\pi-x}{2}\)</div>
    </div>
    <span class="page-ref">Blatt 8 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f : \mathbb{R} \to \mathbb{C}\) \(2\pi\)-periyodik ve \([0,2\pi]\) üzerinde R-integre edilebilir olsun.<br>
    <strong>(a)</strong> \(\tau \in \mathbb{R}\) ve \(f_\tau(x) := f(x + \tau)\) için \(c_k(f_\tau) = e^{ik\tau}c_k(f)\) olduğunu gösteriniz.<br>
    <strong>(b)</strong> \(f \in C^1\) ise \(c_k(f') = ik\,c_k(f)\) olduğunu gösteriniz ve \(a_k(f') = k\,b_k(f)\) ile \(b_k(f') = -k\,a_k(f)\) sonuçlarını çıkarınız.<br>
    <strong>(c)</strong> (b)'nin, \(f\) yalnızca <strong>sürekli ve parçalı \(C^1\)</strong> olduğunda da geçerli olduğunu gösteriniz.<br>
    <strong>(d)</strong> (a) ve (c) ile derste işlenen \(x^2\) (\(x\in[-\pi,\pi]\)) Fourier katsayılarından önce \(x\) (\(x\in(-\pi,\pi)\)), ardından Sägezahn \(\frac{\pi-x}{2}\) (\(x\in(0,2\pi)\)) katsayılarını belirleyiniz.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a) &amp; (b): Öteleme Kuralı ve C¹ Türev Kuralı">
      • <strong>(a) Öteleme:</strong> \(u = x + \tau \implies x = u - \tau,\; dx = du\) koyalım ve A27 (periyodik kaydırma değişmezliği) uygulayalım:
      \[ c_k(f_\tau) = \frac{1}{2\pi}\int_0^{2\pi} f(x+\tau)e^{-ikx}\,dx = \frac{1}{2\pi}\int_\tau^{\tau+2\pi} f(u)e^{-ik(u-\tau)}\,du = e^{ik\tau}\cdot\frac{1}{2\pi}\int_0^{2\pi} f(u)e^{-iku}\,du = \mathbf{e^{ik\tau}c_k(f)} \;\checkmark! \]
      • <strong>(b) \(f \in C^1\) Türev Kuralı:</strong> Kısmi integrasyon (\(u = e^{-ikx} \implies u' = -ik e^{-ikx}\), \(v' = f'(x) \implies v = f(x)\)):
      \[ c_k(f') = \frac{1}{2\pi}\int_0^{2\pi} f'(x)e^{-ikx}\,dx = \frac{1}{2\pi}\underbrace{\Big[f(x)e^{-ikx}\Big]_0^{2\pi}}_{=\,f(2\pi)\cdot 1 - f(0)\cdot 1\,=\,0} - \frac{1}{2\pi}\int_0^{2\pi} f(x)(-ik)e^{-ikx}\,dx = \mathbf{ik\,c_k(f)} \;\checkmark! \]
      Reel sonuçlar (Lemma 8.4: \(a_k = c_k + c_{-k},\; b_k = i(c_k - c_{-k})\)):
      \[ \begin{aligned} a_k(f') &= c_k(f') + c_{-k}(f') = ik\,c_k(f) + (-ik)\,c_{-k}(f) = k\cdot i\bigl(c_k(f) - c_{-k}(f)\bigr) = \mathbf{k\,b_k(f)}, \\ b_k(f') &= i\bigl(c_k(f') - c_{-k}(f')\bigr) = i\bigl(ik\,c_k(f) - (-ik)c_{-k}(f)\bigr) = i^2 k\bigl(c_k(f) + c_{-k}(f)\bigr) = \mathbf{-k\,a_k(f)} \;\checkmark! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((\cos kx)' = -k\sin kx\) ve \((\sin kx)' = +k\cos kx\) türev işaretleri tam olarak \(a_k(f') = +k b_k(f)\) ve \(b_k(f') = -k a_k(f)\) kurallarında yankılanır!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (c): Sürekli &amp; Parçalı C¹ İçin Genelleme (Köşeler Teleskopik İptal Olur!)">
      \(0 = x_0 < x_1 < \dots < x_m = 2\pi\) bölünmesi üzerinde \(f\) her alt aralıkta \([x_{j-1}, x_j]\) üzerinde \(C^1\) ve tüm \(\mathbb{R}\)'de <strong>sürekli + \(2\pi\)-periyodik</strong> olsun! İntegrali parçalayıp her alt aralıkta ayrı ayrı kısmi integrasyon yapalım:
      \[ \begin{aligned} c_k(f') &= \frac{1}{2\pi}\sum_{j=1}^{m}\int_{x_{j-1}}^{x_j} f'(x)e^{-ikx}\,dx \\ &= \frac{1}{2\pi}\sum_{j=1}^{m}\Big(f(x_j)e^{-ikx_j} - f(x_{j-1})e^{-ikx_{j-1}}\Big) + ik\cdot\frac{1}{2\pi}\sum_{j=1}^{m}\int_{x_{j-1}}^{x_j} f(x)e^{-ikx}\,dx. \end{aligned} \]
      \(f\) her \(x_j\) düğümünde <strong>sürekli</strong> olduğu için sol ve sağ değerler eşittir; bu yüzden sınır terimleri bir <strong>teleskopik toplam</strong> olarak tamamen sadeleşir:
      \[ \sum_{j=1}^{m}\Big(f(x_j)e^{-ikx_j} - f(x_{j-1})e^{-ikx_{j-1}}\Big) = f(2\pi)e^{-ik\cdot 2\pi} - f(0)e^0 = f(2\pi) - f(0) = \mathbf{0}! \]
      Geriye aynen \(c_k(f') = ik\,c_k(f)\) kalır ✓! <em>(Dikkat: \(f\)'nin bir noktada sıçraması olsaydı teleskop iptal olmaz, ek sıçrama terimi kalırdı!)</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Süreklilik + \(2\pi\)-periyodiklik şartı, kırık köşeli (\(x^2\) on \([-\pi,\pi]\), \(|x|\) gibi) fonksiyonlarda bile türev kuralının kusursuz çalışmasını sağlar!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (d): x² → x → Sägezahn (π−x)/2 Zinciri">
      Dersten (Skript Kap. 8.2) \(h(x) = x^2\) (\(x \in [-\pi, \pi]\), \(2\pi\)-periyodik) için:
      \(h(-\pi) = \pi^2 = h(\pi)\) olduğundan \(h\) her yerde <strong>sürekli ve parçalı \(C^1\)</strong>'dir! Katsayıları:
      \[ c_0(x^2) = \frac{1}{2\pi}\int_{-\pi}^{\pi} x^2\,dx = \frac{\pi^2}{3}, \qquad c_k(x^2) = \frac{2(-1)^k}{k^2} \quad (k \neq 0). \]
      • <strong>Adım 1 (\(x\), \(x \in (-\pi, \pi)\)):</strong> \(h'(x) = 2x\) (tüm \(x \in (-\pi,\pi)\) için). (c) kuralını uygulayalım:
      \[ 2\,c_k(x) = c_k(h') = ik\,c_k(x^2) = ik\cdot\frac{2(-1)^k}{k^2} = \frac{2i(-1)^k}{k} \implies \boxed{c_k(x) = \frac{i(-1)^k}{k} \;\;(k \neq 0), \qquad c_0(x) = 0.} \]
      <em>(Kontrol \(k=0\): \(c_0(h') = i\cdot 0\cdot c_0(h) = 0\), ayrıca \(x\) tek fonksiyon \(\implies c_0(x) = 0\)!)</em><br>
      • <strong>Adım 2 (Sägezahn \(s(x) = \dfrac{\pi - x}{2}\), \(x \in (0, 2\pi)\)):</strong> \(x \in (0, 2\pi)\) için \(x - \pi \in (-\pi, \pi)\) olur! O hâlde \(u(t) := t\) (\(t\in(-\pi,\pi)\), \(2\pi\)-periyodik) dersek:
      \[ s(x) = \frac{\pi - x}{2} = -\frac{1}{2}(x - \pi) = -\frac{1}{2}\,u(x - \pi) = -\frac{1}{2}\,u_{-\pi}(x)! \]
      Şimdi (a) öteleme kuralını \(\tau = -\pi\) ile uygulayalım (\(e^{ik(-\pi)} = (-1)^k\) ve \((-1)^k\cdot(-1)^k = +1\)):
      \[ c_k(s) = -\frac{1}{2}\,e^{-ik\pi}\,c_k(u) = -\frac{1}{2}(-1)^k\cdot\frac{i(-1)^k}{k} = \boxed{-\frac{i}{2k} \;\;(k \neq 0), \qquad c_0(s) = 0!} \]
      (Reel karşılık: \(a_k(s) = 0\), \(b_k(s) = -2\operatorname{Im}(c_k(s)) = \frac{1}{k} \implies \frac{\pi-x}{2} \sim \sum_{k=1}^\infty \frac{\sin(kx)}{k}\) — Skript Kap. 8.2 ile %100 birebir aynı!)
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek bir yeni integral almadan sadece türev (c) ve \(\tau=-\pi\) ötelemesi (a) ile üç temel sınav fonksiyonunu birbirine bağladık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(c_k(x) = \frac{i(-1)^k}{k} \implies b_k(x) = -2\operatorname{Im}(c_k) = \frac{2(-1)^{k+1}}{k}\). Bu, B19(c)'de bulduğumuz \(f_u(x)=\frac{x}{2}\) için \(b_k = \frac{(-1)^{k+1}}{k}\) değerinin tam \(2\) katıdır ✓! Ve \(s(\frac{\pi}{2}) = \frac{\pi}{4} = \sum_{m=0}^\infty \frac{(-1)^m}{2m+1}\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Türev &amp; Öteleme Zinciri İle Hızlı Fourier</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>\(c_k(f') = ik\,c_k(f)\) uygulamadan önce mutlaka <strong>\(f\) sürekli ve \(f(a)=f(a+2\pi)\)</strong> (sıçramasız!) olduğunu doğrula.</li>
      <li>Ötelemede işarete dikkat: \(f(x + \tau) \mapsto e^{\mathbf{+}ik\tau}c_k(f)\); \(f(x - \pi) \mapsto e^{-ik\pi}c_k(f) = (-1)^k c_k(f)\).</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 20 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>B20(d)'deki \(c_k(s) = -\frac{i}{2k}\) (\(s(x) = \frac{\pi-x}{2}\) on \((0,2\pi)\)) fonksiyonuna <strong>doğrudan</strong> (c) kuralını uygulayarak \(c_k(s') = ik\,c_k(s) = \frac{1}{2}\) diyebilir miyiz? Neden hayır?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Süreklilik Kontrolü</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Gerçek Türev</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Sıçrama Terimi</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(s(0^+) = +\frac{\pi}{2} \neq -\frac{\pi}{2} = s(2\pi^-)\) — \(s\) nokta \(x=0\)'da SIÇRAMA yapar!</div>
    <div class="hint-panel" data-hint-panel="2">Aralık içinde \(s'(x) = -\frac{1}{2}\) sabittir, dolayısıyla gerçek \(c_k(s') = 0\) (\(k\neq 0\)) olmalı, \(\frac{1}{2}\) değil!</div>
    <div class="hint-panel" data-hint-panel="3">Sıçrama büyüklüğü \(s(0^+) - s(2\pi^-) = \pi\) olduğu için kısmi integrasyondan gelen sınır terimi \(-\frac{\pi}{2\pi} = -\frac{1}{2}\) eklenir: \(-\frac{1}{2} + \frac{1}{2} = 0\)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      <strong>HAYIR!</strong> Çünkü (c) şıkkının temel şartı \(f\)'nin \(2\pi\)-periyodik olarak <strong>sürekli</strong> olmasıdır. Oysa \(s(0^+) = \frac{\pi}{2} \neq -\frac{\pi}{2} = s(2\pi^-)\)! Gerçekte \(s'(x) = -\frac{1}{2}\) olduğundan \(k\neq 0\) için \(c_k(s') = 0\) iken \(ik\,c_k(s) = +\frac{1}{2} \neq 0\) çıkar — aradaki fark tam olarak sınır sıçrama terimi \(\frac{s(2\pi^-)-s(0^+)}{2\pi} = -\frac{1}{2}\)'dir!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 21 ==================== -->
<div class="aufgabe-card" id="auf-b21">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 21 — Das Gibbssche Phänomen an der Sprungstelle \(x = 0\)</div>
    </div>
    <span class="page-ref">Blatt 8 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f\), dersteki kare dalga (<span class="de-term" data-tr="Kare Dalga">Rechteckschwingung</span>: \((0,\pi)\)'de \(f = \frac{1}{2}\), \((\pi,2\pi)\)'de \(f = -\frac{1}{2}\)) olsun; Fourier polinomu:</p>
    \[ T_{2M-1}f(x) = \frac{2}{\pi}\sum_{m=1}^{M}\frac{\sin((2m-1)x)}{2m - 1}. \]
    <p><strong>(a)</strong> \(T_{2M-1}f\!\left(\frac{\pi}{2M}\right)\) ifadesinin bir <span class="de-term" data-tr="Riemann Toplamı">Riemann-Summe</span> olduğunu gösteriniz ve \(\displaystyle\lim_{M\to\infty} T_{2M-1}f\!\left(\frac{\pi}{2M}\right) = \frac{1}{\pi}\int_0^\pi \frac{\sin t}{t}\,dt\) sonucunu çıkarınız.<br>
    <strong>(b)</strong> \(t \ge 0\) için \(\sin t \ge t - \dfrac{t^3}{6}\) eşitsizliğini kullanarak \(\displaystyle\int_0^\pi \frac{\sin t}{t}\,dt > \frac{\pi}{2}\) olduğunu gösteriniz.<br>
    <strong>(c)</strong> Bunun, \(x = 0\) sıçrama noktası yakınında \(f\)'nin \(T_N f\) ile yaklaşımı açısından anlamı nedir?</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 200" width="640" height="200" role="img" aria-label="Kare dalgada Gibbs aşımı: x = pi/(2M) tepesi 0.50 yerine 0.5895 değerine yakınsar">
      <line x1="56" y1="162" x2="366" y2="162" stroke="var(--text)" stroke-width="1.4" />
      <line x1="86" y1="24" x2="86" y2="174" stroke="var(--text)" stroke-width="1.4" />
      <!-- Target f = 0.5 line at y = 72 -->
      <line x1="86" y1="72" x2="354" y2="72" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="5,4" />
      <!-- Overshoot ceiling 0.5895 at y = 56 -->
      <line x1="86" y1="56" x2="354" y2="56" stroke="var(--accent-red)" stroke-width="1.5" stroke-dasharray="3,3" />
      <!-- Approximating oscillating curve with overshoot peak at x=112, y=56 -->
      <path d="M 86 162 C 94 115, 102 56, 112 56 C 122 56, 128 84, 138 84 C 148 84, 154 64, 165 64 C 176 64, 184 78, 196 78 C 208 78, 218 67, 232 67 C 246 67, 260 75, 278 75 C 296 75, 315 70, 348 72" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <circle cx="112" cy="56" r="4.8" fill="var(--accent-red)" />
      <text x="80" y="76" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--text)">0.500</text>
      <text x="80" y="59" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-red)">0.5895</text>
      <text x="80" y="166" text-anchor="end" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="112" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">x = π/(2M) Tepe!</text>
      <text x="358" y="176" text-anchor="end" font-size="10.5" fill="var(--text-muted)">x</text>

      <!-- Info panel -->
      <rect x="386" y="20" width="240" height="158" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="506" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">Gibbs Aşımı (%8.95 Yok Olmaz!)</text>
      <text x="398" y="70" font-size="11" fill="var(--text)">Sıçrama yüksekliği: Δf = ½ − (−½) = 1</text>
      <text x="398" y="92" font-size="11" fill="var(--text)">Limit tepe: (1/π)∫₀^π (sin t)/t dt ≈ 0.5895</text>
      <text x="398" y="114" font-size="11" font-weight="800" fill="var(--accent-red)">Aşım: 0.5895 − 0.5000 ≈ +0.0895!</text>
      <text x="398" y="138" font-size="10.8" fill="var(--text-muted)">N → ∞ iken tepe x = 0'a kayar ama</text>
      <text x="398" y="155" font-size="10.8" font-weight="700" fill="var(--text)">yüksekliği ASLA 0'a inmez (Düzgün ✗)!</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Orta Nokta Riemann Toplamı ve Limit İntegrali">
      Verilen formülde \(x = \dfrac{\pi}{2M}\) yerleştirelim ve her terimi \(\dfrac{\pi}{M}\) ile çarpıp bölelim! (Burada pay ve paydayı \(\frac{\pi}{2M}\) ile genişletiyoruz: \(\frac{1}{2m-1} = \frac{\pi/(2M)}{(2m-1)\pi/(2M)}\)):
      \[ \begin{aligned} T_{2M-1}f\!\left(\frac{\pi}{2M}\right) &= \frac{2}{\pi}\sum_{m=1}^{M}\frac{\sin\!\left(\frac{(2m-1)\pi}{2M}\right)}{2m - 1} \\ &= \frac{1}{\pi}\sum_{m=1}^{M}\frac{\sin\!\left(\frac{(2m-1)\pi}{2M}\right)}{\frac{(2m-1)\pi}{2M}}\cdot\frac{\pi}{M}. \end{aligned} \]
      Şimdi \([0, \pi]\) aralığını \(M\) eşit parçaya bölelim: adım uzunluğu \(\Delta t = \dfrac{\pi}{M}\), \(m\)-inci alt aralık \(\left[\frac{(m-1)\pi}{M},\; \frac{m\pi}{M}\right]\) ve bu aralığın tam <strong>orta noktası</strong>:
      \[ \xi_m := \frac{1}{2}\left(\frac{(m-1)\pi}{M} + \frac{m\pi}{M}\right) = \frac{(2m-1)\pi}{2M}! \]
      \(g(t) := \dfrac{\sin t}{t}\) (\(t > 0\)) ve \(g(0) := 1\) fonksiyonu \([0, \pi]\)'de <strong>sürekli</strong> (dolayısıyla Riemann-integre edilebilir!) olduğundan yukarıdaki toplam tam olarak \(g\)'nin \([0,\pi]\) üzerindeki orta-nokta Riemann toplamıdır:
      \[ T_{2M-1}f\!\left(\frac{\pi}{2M}\right) = \frac{1}{\pi}\sum_{m=1}^{M} g(\xi_m)\,\Delta t \xrightarrow{M\to\infty} \mathbf{\frac{1}{\pi}\int_0^\pi \frac{\sin t}{t}\,dt} \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Baştaki \(\frac{2}{\pi}\)'nin \(2\) çarpanı ile \(\frac{\pi}{2M}\) birleşip tam \(\Delta t = \frac{\pi}{M}\) adım genişliğini oluşturdu!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): Kritik Tuzak Dikkat! [0, √6] + [√6, π] Parçalamasıyla Kesin Alt Sınır">
      <strong>BÜYÜK TUZAK UYARISI:</strong> Eğer \(1 - \frac{t^2}{6}\) alt sınırını körlemesine \([0, \pi]\) boyunca integre edersen \(\pi - \frac{\pi^3}{18} \approx 3{,}142 - 1{,}723 = 1{,}419 < \frac{\pi}{2} \approx 1{,}571\) çıkar ve kanıt <strong>başarısız olur</strong>! Neden? Çünkü \(t > \sqrt{6} \approx 2{,}449\) için \(1 - \frac{t^2}{6}\) <em>negatif</em> olur, oysa \(\frac{\sin t}{t}\) tüm \([0, \pi]\)'de <strong>negatif değildir (\(\ge 0\))</strong>!<br>
      Bu yüzden integrali tam kök noktası \(t = \sqrt{6} \in (0, \pi)\) (çünkü \(6 < 9 < \pi^2\)) noktasından ikiye böleriz:
      <ul>
        <li>\([0, \sqrt{6}]\) üzerinde verilen eşitsizlik: \(\dfrac{\sin t}{t} \ge 1 - \dfrac{t^2}{6} \ge 0\).</li>
        <li>\([\sqrt{6}, \pi]\) üzerinde \(\sin t > 0\) (iç noktalarda kesin pozitif!): \(\displaystyle\int_{\sqrt{6}}^{\pi}\frac{\sin t}{t}\,dt > 0\)!</li>
      </ul>
      Şimdi alt sınırı hesaplayalım:
      \[ \int_0^\pi \frac{\sin t}{t}\,dt = \int_0^{\sqrt{6}}\frac{\sin t}{t}\,dt + \underbrace{\int_{\sqrt{6}}^\pi \frac{\sin t}{t}\,dt}_{> \, 0} > \int_0^{\sqrt{6}}\left(1 - \frac{t^2}{6}\right)dt = \left[t - \frac{t^3}{18}\right]_0^{\sqrt{6}} = \sqrt{6} - \frac{6\sqrt{6}}{18} = \frac{2\sqrt{6}}{3}. \]
      Hesap makinesiz \(\dfrac{2\sqrt{6}}{3} > \dfrac{\pi}{2}\) kontrolü için her iki tarafın karesini alalım (\(\pi < 3{,}15 \implies \pi^2 < 9{,}93 < \frac{32}{3} = 10{,}66\dots\); hatta \(\pi < 3{,}2 \implies \pi^2 < 10{,}24 < \frac{32}{3}\)!):
      \[ \left(\frac{2\sqrt{6}}{3}\right)^2 = \frac{24}{9} = \frac{8}{3} = \frac{32}{12}, \qquad \left(\frac{\pi}{2}\right)^2 = \frac{\pi^2}{4} < \frac{(3{,}2)^2}{4} = \frac{10{,}24}{4} = 2{,}56 < 2{,}666\dots = \frac{8}{3}! \]
      Dolayısıyla \(\dfrac{2\sqrt{6}}{3} > \dfrac{\pi}{2}\), ve sonuç:
      \[ \boxed{\int_0^\pi \frac{\sin t}{t}\,dt > \frac{2\sqrt{6}}{3} > \frac{\pi}{2} \;\checkmark!} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Negatifleşen polinomal alt sınırı tam sıfır noktası \(t = \sqrt{6}\)'da kesip kalan \([\sqrt{6},\pi]\) parçasında \(\frac{\sin t}{t} > 0\) kullandık — hesap makinesiz \(\pi < 3{,}2 \Rightarrow \frac{\pi^2}{4} < 2{,}56 < \frac{8}{3}\) ile %100 titiz kanıt tamamlandı!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (c): Fiziksel &amp; Analitik Yorum (Gibbssches Phänomen)">
      (a) ve (b)'yi birleştirdiğimizde:
      \[ \lim_{M\to\infty} T_{2M-1}f\!\left(\frac{\pi}{2M}\right) = \frac{1}{\pi}\int_0^\pi \frac{\sin t}{t}\,dt > \frac{1}{\pi}\cdot\frac{\pi}{2} = \mathbf{\frac{1}{2}} = f\!\left(\frac{\pi}{2M}\right)! \]
      <em>(Kesin sayısal değer \(\frac{1}{\pi}\operatorname{Si}(\pi) \approx 0{,}5895\), yani hedef değer \(0{,}5\)'in yaklaşık <strong>\(0{,}0895\)</strong> — toplam \(1\) birimlik sıçramanın <strong>%8,95'i</strong> — kadar ÜSTÜNE fırlar!)</em><br>
      Bunun iki büyük anlamı vardır:
      <ol style="margin:6px 0 0 18px;line-height:1.7">
        <li><strong>Aşım (Überschwingen / Gibbs-Phänomen) \(N \to \infty\) İle Yok Olmaz:</strong> \(M\) büyüdükçe \(x_M = \frac{\pi}{2M} \to 0^+\) tepe noktası \(x=0\) sıçramasına doğru sıkışır, ancak aşım yüksekliği (\(\approx \%8{,}95\)) asla sıfıra inmez!</li>
        <li><strong>Düzgün Yakınsaklık İmkânsızdır:</strong> \(0\)'ın herhangi bir \((0,\delta)\) sağ komşuluğunda \(\sup_{x\in(0,\delta)} |T_{2M-1}f(x) - f(x)| \ge |T_{2M-1}f(\frac{\pi}{2M}) - \frac{1}{2}| \not\to 0\) olduğundan \(T_N f\), \(x=0\) yakınında \(f\)'ye <strong>düzgün yakınsamaz</strong> (her ne kadar her sabit \(x \in (0,\pi)\)'de noktasal yakınsasa da!).</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kap. 7'deki "noktasal yakınsak ama düzgün yakınsak değil" olgusunu Fourier serilerindeki en ünlü fiziksel fenomen olan Gibbs aşımıyla birleştirdik! (Canlı görmek için <strong>Lab 4: Fourier &amp; Gibbs</strong> sekmesini mutlaka dene!)</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(M = 1\) iken \(T_1 f(\frac{\pi}{2}) = \frac{2}{\pi}\sin(\frac{\pi}{2}) = \frac{2}{\pi} \approx 0{,}6366 > 0{,}5\). \(M = 2\) iken \(T_3 f(\frac{\pi}{4}) = \frac{2}{\pi}(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}/2}{3}) = \frac{4\sqrt{2}}{3\pi} \approx 0{,}6002 > 0{,}5\). \(M\to\infty\) iken bu dizi azalarak \(0{,}5\)'e değil, \(0{,}5895\)'e oturur!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Riemann Toplamı Limiti &amp; Pozitif Alt Sınır Kesme</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>\(\sum_{m=1}^M\) toplamında \(\Delta t = \frac{b-a}{M}\) adımını ayırıp geri kalanı \(g(\xi_m)\) biçiminde yaz.</li>
      <li>Polinomal alt sınır (\(\sin t \ge t - t^3/6\)) integral aralığının bir kısmında negatifleşiyorsa integrali mutlaka <strong>kök noktasında (\(t = \sqrt{6}\)) böl</strong> ve kalan parçada \(\ge 0\) kullan!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 21 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Sıçrama yüksekliği \(\Delta f = 6\) olan (ör. \((0,\pi)\)'de \(+3\), \((\pi,2\pi)\)'de \(-3\)) bir kare dalganın \(x=0^+\) yanındaki Gibbs aşım tepe değeri yaklaşık kaçtır? (İpucu: \(\frac{1}{\pi}\operatorname{Si}(\pi) \approx 0{,}5895\).)</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Doğrusallık</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Ölçekleme</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Aşım Miktarı</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Yeni kare dalga tam olarak \(6\cdot f(x)\)'tir (B21'deki \(f\)'nin \(6\) katı)!</div>
    <div class="hint-panel" data-hint-panel="2">\(T_{2M-1}(6f)(\frac{\pi}{2M}) = 6\cdot T_{2M-1}f(\frac{\pi}{2M}) \to 6 \cdot 0{,}5895 = 3{,}537\)!</div>
    <div class="hint-panel" data-hint-panel="3">Hedef değer \(3\) iken tepe \(3 + 0{,}0895\cdot 6 \approx 3{,}537\)'ye çıkar (yine toplam sıçrama \(6\)'nın %8,95'i!).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(6f\) için limit tepe \(6\cdot \frac{1}{\pi}\operatorname{Si}(\pi) \approx 6 \cdot 0{,}5895 = \mathbf{3{,}537}\) (yani \(+3\) platosunun yaklaşık \(0{,}537\) birim üstüne aşar: toplam \(6\) birimlik sıçramanın \(\approx \%8{,}95\)'i!).
    </div>
  </div>
</div>

<div style="text-align:right;margin-top:18px">
  <button class="done-toggle" data-done="sec-huk-b8" type="button">☐ Übungsblatt 8 Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 12: ÜBUNGSBLATT 9 (04.12.2026 — TEIL A: A33–A36 + TEIL B KGÜ: B22–B24 + ★)
   ============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b9'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">Übungsblatt 9 • WiSe 2026/27 (04.12.2026)</span>
    <span class="hero-tag">Teil A: A33–A36 (Globalübung)</span>
    <span class="hero-tag">Teil B: B22–B24 + ★ Ziegenproblem (KGÜ • 07.12–11.12.2026)</span>
    <span class="hero-tag">Hesap Makinesiz • 8 Tam Çözüm</span>
  </div>
  <h1>Übungsblatt 9 — Borel–Cantelli, Multiplikationsregel, Pólya, Bayes, Triebwerke &amp; Ziegenproblem</h1>
  <p><strong>Kapitel 9 Stokastik</strong> başlıyor — üstelik olasılık kuramının en ikonik teorem ve paradokslarıyla! <strong>Teil A</strong>'da birleşim sınırı &amp; <strong>1. Borel–Cantelli Lemması</strong> (<strong>A33</strong>), çarpım kuralı tümevarımı &amp; ortak bağımsızlık (<strong>A34</strong>), ünlü <strong>Pólya Urne</strong> değişmezliği (<strong>A35</strong>) ve radar kontrolünde Toplam Olasılık + Bayes (<strong>A36</strong>) çözülecek. <strong>Teil B (KGÜ)</strong>'de keskin olasılık sınırları &amp; minimal örneklem uzayı (<strong>B22</strong>), 2 mi 4 mü uçak motoru güvenilirlik analizi (<strong>B23</strong>), diyabet Bayes testi (<strong>B24</strong>) ve parametreli <strong>★ Ziegenproblem (Monty Hall)</strong> (<strong>★</strong>) seni bekliyor!</p>
</div>

<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
  <div class="sub-jump" style="margin:0" aria-label="Übungsblatt 9 hızlı atlama çubuğu">
    <a href="#auf-a33">A 33</a>
    <a href="#auf-a34">A 34</a>
    <a href="#auf-a35">A 35</a>
    <a href="#auf-a36">A 36</a>
    <a href="#auf-b22">B 22</a>
    <a href="#auf-b23">B 23</a>
    <a href="#auf-b24">B 24</a>
    <a href="#auf-star9">★ Ziegenproblem</a>
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
    <a class="btn-mini" href="../index.html#sec-hm3-k9-grund">Skript Kap. 9 →</a>
    <a class="btn-mini" href="../izlenecekler/index.html#k9">İlgili Videolar (K09) →</a>
    <a class="btn-mini" href="../../strategies/index.html?course=homa3&amp;topic=hm3-k9">Reçeteler →</a>
    <button class="done-toggle" data-done="sec-huk-b9" type="button">☐ Blatt 9 Tamamlandı</button>
  </div>
</div>

<div class="blatt-divider">Teil A — Globalübung (Aufgabe A 33 – A 36)</div>

<!-- ==================== AUFGABE A 33 ==================== -->
<div class="aufgabe-card" id="auf-a33">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 33 — Vereinigungsabschätzung (\(\sigma\)-Subadditivität) und Borel–Cantelli</div>
    </div>
    <span class="page-ref">Blatt 9 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \((\Omega, \mathcal{E}, \mathbb{P})\) bir olasılık uzayı ve \(A, A_i \in \mathcal{E}\) (\(i \in \mathbb{N}\)) olsun.<br>
    <strong>(a)</strong> \(A \subset \bigcup_{i=1}^{\infty} A_i\) ise \(\mathbb{P}(A) \le \displaystyle\sum_{i=1}^{\infty} \mathbb{P}(A_i)\) olduğunu gösteriniz.<br>
    <strong>(b)</strong> \(\varepsilon_i \in (0, 1)\) ve \(\mathbb{P}(A_i) \ge 1 - \varepsilon_i\) olsun. \(\mathbb{P}\!\left(\bigcap_{i=1}^{\infty} A_i\right) \ge 1 - \displaystyle\sum_{i=1}^{\infty}\varepsilon_i\) sonucunu çıkarınız.<br>
    <strong>(c)</strong> \(\displaystyle\sum_{i=1}^{\infty}\mathbb{P}(A_i) < \infty\) ise \(\mathbb{P}\!\left(\bigcap_{k=1}^{\infty}\bigcup_{i=k}^{\infty} A_i\right) = 0\) olduğunu gösteriniz (<strong>1. Borel–Cantelli Lemması</strong>) ve bu ifadeyi yorumlayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Ayrıklaştırma (Disjunktifizierung) + σ-Toplamsallık">
      \(A_i\) kümeleri kesişebileceğinden doğrudan \(\sigma\)-toplamsallık (Def. 9.3) uygulanamaz; önce bunları aynı birleşimi veren <strong>ikişer ikişer ayrık</strong> \(B_i \in \mathcal{E}\) kümelerine ayıralım:
      \[ B_1 := A_1, \qquad B_i := A_i \setminus \bigcup_{j=1}^{i-1} A_j \quad (i \ge 2). \]
      Kontrol edelim:
      <ol style="margin:4px 0 4px 18px;line-height:1.6">
        <li>Her \(B_i \in \mathcal{E}\) (\(\sigma\)-cebir kapalıdır), \(B_i \subset A_i\) ve \(m < i\) için \(B_m \subset A_m \subset \bigcup_{j=1}^{i-1} A_j \implies B_m \cap B_i = \emptyset\) (ikişer ikişer ayrık!).</li>
        <li>Aynı birleşim: \(\bigcup_{i=1}^{\infty} B_i = \bigcup_{i=1}^{\infty} A_i\) (çünkü bir \(\omega \in \bigcup A_i\) elemanının bulunduğu <em>en küçük</em> indis \(i_0\) için \(\omega \in B_{i_0}\)!).</li>
      </ol>
      Şimdi monotonluk (\(A \subset \bigcup A_i\) ve \(B_i \subset A_i \implies \mathbb{P}(B_i) \le \mathbb{P}(A_i)\)) ile \(\sigma\)-toplamsallığı birleştirelim:
      \[ \mathbb{P}(A) \le \mathbb{P}\!\left(\bigcup_{i=1}^{\infty} A_i\right) = \mathbb{P}\!\left(\bigcup_{i=1}^{\infty} B_i\right) \stackrel{\sigma\text{-Add.}}{=} \sum_{i=1}^{\infty} \mathbb{P}(B_i) \le \sum_{i=1}^{\infty} \mathbb{P}(A_i) \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> "En küçük indis ayrıklaştırması" olasılık kuramındaki en temel ispat tekniğidir — örtüşen kümelerin birleşimini ayrık parçalara indirgedik!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): De Morgan + Tümleyen + (a) Şıkkı">
      Verilen \(\mathbb{P}(A_i) \ge 1 - \varepsilon_i\) eşitsizliğini tümleyen \(A_i^c = \Omega \setminus A_i\) cinsinden yazalım:
      \[ \mathbb{P}(A_i^c) = 1 - \mathbb{P}(A_i) \le 1 - (1 - \varepsilon_i) = \varepsilon_i. \]
      De Morgan yasasıyla kesişimin tümleyeni, tümleyenlerin birleşimidir:
      \[ \left(\bigcap_{i=1}^{\infty} A_i\right)^c = \bigcup_{i=1}^{\infty} A_i^c. \]
      Şimdi (a) şıkkını \(A := \bigcup_{i=1}^{\infty} A_i^c\) için uygulayalım:
      \[ 1 - \mathbb{P}\!\left(\bigcap_{i=1}^{\infty} A_i\right) = \mathbb{P}\!\left(\left(\bigcap_{i=1}^{\infty} A_i\right)^c\right) = \mathbb{P}\!\left(\bigcup_{i=1}^{\infty} A_i^c\right) \stackrel{\text{(a)}}{\le} \sum_{i=1}^{\infty}\mathbb{P}(A_i^c) \le \sum_{i=1}^{\infty} \varepsilon_i. \]
      Terimleri düzenleyince:
      \[ \boxed{\mathbb{P}\!\left(\bigcap_{i=1}^{\infty} A_i\right) \ge 1 - \sum_{i=1}^{\infty}\varepsilon_i \;\checkmark!} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu sonuç (Union Bound / Bonferroni alt sınırı) tüm rastgele algoritmalar ve mühendislik güvenilirlik analizlerinin kalbidir: tekil hata olasılıkları \(\varepsilon_i\) toplamı küçükse, <em>hepsinin aynı anda başarılı olma</em> olasılığı en az \(1 - \sum \varepsilon_i\)'dir!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (c): Borel–Cantelli Kanıtı (Üstten Süreklilik) &amp; Yorum">
      Her \(k \in \mathbb{N}\) için kuyruk birleşimi \(C_k := \bigcup_{i=k}^{\infty} A_i \in \mathcal{E}\) tanımlayalım. Bu dizi <strong>monoton azalandır</strong>:
      \[ C_1 \supset C_2 \supset C_3 \supset \dots \qquad \text{ve} \qquad \bigcap_{k=1}^{\infty} C_k = \bigcap_{k=1}^{\infty}\bigcup_{i=k}^{\infty} A_i. \]
      Skript Satz 9.4 (Olasılık ölçüsünün yukarıdan sürekliliği: \(C_1 \supset C_2 \supset \dots\) için \(\mathbb{P}(\bigcap_{k=1}^\infty C_k) = \lim_{k\to\infty}\mathbb{P}(C_k)\)) ve (a) şıkkı gereği her \(k \in \mathbb{N}\) için:
      \[ 0 \le \mathbb{P}\!\left(\bigcap_{k=1}^{\infty}\bigcup_{i=k}^{\infty} A_i\right) = \lim_{k\to\infty} \mathbb{P}(C_k) \stackrel{\text{(a)}}{\le} \lim_{k\to\infty} \sum_{i=k}^{\infty} \mathbb{P}(A_i). \]
      Hipotez gereği \(\sum_{i=1}^{\infty} \mathbb{P}(A_i) < \infty\) yakınsak bir sayısal seri olduğundan, yakınsak bir serinin kuyruğu sıfıra gider: \(\lim_{k\to\infty}\sum_{i=k}^{\infty} \mathbb{P}(A_i) = 0\)! Sandviç teoremiyle:
      \[ \boxed{\mathbb{P}\!\left(\bigcap_{k=1}^{\infty}\bigcup_{i=k}^{\infty} A_i\right) = 0 \;\checkmark!} \]
      <strong>Yorum (<span class="de-term" data-tr="Olayların Üst Limiti (Sonsuz kez gerçekleşenler)">Limes superior</span>):</strong>
      Bir \(\omega \in \Omega\) elemanının \(\bigcap_{k=1}^{\infty}\bigcup_{i=k}^{\infty} A_i\) içinde olması demek: <em>"Her \(k \in \mathbb{N}\) için öyle bir \(i \ge k\) vardır ki \(\omega \in A_i\)"</em> — yani <strong>\(\omega\) sonsuz sayıda \(A_i\) olayında birden gerçekleşir!</strong> Dolayısıyla Borel–Cantelli şu güçlü gerçeği söyler: <em>Olay olasılıklarının toplamı sonluysa (\(\sum \mathbb{P}(A_i) < \infty\)), bu olaylardan <strong>sonsuz tanesinin birden gerçekleşme olasılığı \(0\)'dır</strong> (neredeyse kesinlikle — fast sicher — yalnızca sonlu sayıda \(A_i\) gerçekleşir!).</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(A_i\)'lerin bağımsız olmasına bile gerek yoktur! Sadece \(\sum \mathbb{P}(A_i) < \infty\) olması sonsuz kez tekrarın olasılığını \(0\) yapmaya yeter!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Örneğin \(i\)-inci günde bir sistemin bozulma olasılığı \(\mathbb{P}(A_i) = \frac{1}{i^2}\) olsun. \(\sum_{i=1}^\infty \frac{1}{i^2} = \frac{\pi^2}{6} < \infty\) olduğundan, Borel–Cantelli gereği sistem 1 olasılıkla (fast sicher) belirli bir günden sonra <strong>bir daha asla bozulmaz</strong> (toplam bozulma sayısı sonludur)!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Sonsuz Olay Dizilerinde Borel–Cantelli</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>\(\bigcap_{k=1}^\infty \bigcup_{i=k}^\infty A_i\) gördüğünde hemen "sonsuz sayıda \(A_i\) gerçekleşir" (\(\limsup A_i\)) diye tercüme et.</li>
      <li>\(\sum \mathbb{P}(A_i) < \infty\) ise üstten süreklilik + \(\sigma\)-alttoplamsallık ile olasılık \(= 0\) sonucunu anında yapıştır!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 33 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Hilesiz bir madeni para sonsuz kez atılıyor. \(A_n\), "\(n\)-inci atıştan başlayarak art arda \(n\) kez Tura gelmesi" olayı olsun (\(\mathbb{P}(A_n) = 2^{-n}\)). Sonsuz sayıda \(n\) için \(A_n\)'nin gerçekleşme olasılığı nedir?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Seri Toplamı</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Borel–Cantelli</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Bağımsızlık Gerekir mi?</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\sum_{n=1}^\infty \mathbb{P}(A_n) = \sum_{n=1}^\infty 2^{-n} = 1 < \infty\)!</div>
    <div class="hint-panel" data-hint-panel="2">A33(c) (1. Borel–Cantelli Lemması) doğrudan uygulanır!</div>
    <div class="hint-panel" data-hint-panel="3">\(A_n\)'ler çakıştığı için bağımsız DEĞİLDİR — ama 1. Borel–Cantelli bağımsızlık GEREKTİRMEZ!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(\sum_{n=1}^{\infty}\mathbb{P}(A_n) = \sum_{n=1}^{\infty}\frac{1}{2^n} = 1 < \infty\). 1. Borel–Cantelli Lemması (A33c) gereği \(\mathbb{P}\!\left(\bigcap_{k=1}^\infty\bigcup_{n=k}^\infty A_n\right) = \mathbf{0}\)! Yani neredeyse kesinlikle yalnızca sonlu sayıda \(n\) için \(n\)-inci atışta \(n\)'lik Tura serisi başlar.
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 34 ==================== -->
<div class="aufgabe-card" id="auf-a34">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 34 — Multiplikationsregel (Induktion) &amp; Gemeinsame Unabhängigkeit</div>
    </div>
    <span class="page-ref">Blatt 9 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong><br>
    <strong>(a)</strong> \(n \ge 2\) ve \(A_1, \dots, A_n\) olayları \(\mathbb{P}(A_1 \cap \dots \cap A_{n-1}) > 0\) şartını sağlasın. Tümevarımla (<span class="de-term" data-tr="Tam Tümevarım">vollständige Induktion</span>) şu çarpım kuralını kanıtlayınız:</p>
    \[ \mathbb{P}\!\left(\bigcap_{j=1}^{n} A_j\right) = \mathbb{P}(A_1)\prod_{k=2}^{n} \mathbb{P}\!\left(A_k \;\Big|\; \bigcap_{j=1}^{k-1} A_j\right). \]
    <p><strong>(b)</strong> \(A, B, C\) ortaklaşa (<span class="de-term" data-tr="Ortak / Toplu Stokastik Bağımsızlık (Def. 9.13)">gemeinsam stochastisch unabhängig</span>) bağımsız ve \(\mathbb{P}(A \cap B) > 0\) olsun. \(\mathbb{P}(C \mid A \cap B) = \mathbb{P}(C)\) olduğunu gösteriniz.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): İyi Tanımlılık Kontrolü + Taban Durum (n = 2)">
      <strong>Ön kontrol (Tüm koşullu olasılıklar iyi tanımlı mı?):</strong> Her \(k \in \{2, \dots, n\}\) için \(A_1 \cap \dots \cap A_{n-1} \subset A_1 \cap \dots \cap A_{k-1}\) olduğundan monotonlukla:
      \[ \mathbb{P}\!\left(\bigcap_{j=1}^{k-1} A_j\right) \ge \mathbb{P}\!\left(\bigcap_{j=1}^{n-1} A_j\right) > 0! \]
      Dolayısıyla paydaların hiçbiri sıfır değildir — sağ taraftaki tüm koşullu olasılıklar iyi tanımlıdır!<br>
      <strong>İnduksiyon Tabanı (\(n = 2\)):</strong> \(\mathbb{P}(A_1) > 0\) iken koşullu olasılık tanımı (Def. 9.9: \(\mathbb{P}(A_2 \mid A_1) = \frac{\mathbb{P}(A_2 \cap A_1)}{\mathbb{P}(A_1)}\)) gereği:
      \[ \mathbb{P}(A_1 \cap A_2) = \mathbb{P}(A_1)\,\mathbb{P}(A_2 \mid A_1) \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> RWTH puanlama anahtarında \(\mathbb{P}(\bigcap_{j=1}^{k-1} A_j) > 0\) iyi tanımlılık gerekçesi her zaman ayrı puan değerindedir!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): Tümevarım Adımı (n → n + 1)">
      <strong>Tümevarım Varsayımı (IV):</strong> Formül bir \(n \ge 2\) için geçerli olsun.<br>
      <strong>Tümevarım Adımı (\(n \to n+1\)):</strong> \(A_1, \dots, A_{n+1}\) için \(\mathbb{P}(\bigcap_{j=1}^n A_j) > 0\) verilsin. \(E := \bigcap_{j=1}^n A_j\) diyelim. \(\mathbb{P}(E) > 0\) olduğundan \(n=2\) tanımını \(E\) ve \(A_{n+1}\) çiftine uygularız:
      \[ \mathbb{P}\!\left(\bigcap_{j=1}^{n+1} A_j\right) = \mathbb{P}(E \cap A_{n+1}) = \mathbb{P}(E)\,\mathbb{P}(A_{n+1} \mid E) = \mathbb{P}\!\left(\bigcap_{j=1}^{n} A_j\right)\mathbb{P}\!\left(A_{n+1} \;\Big|\; \bigcap_{j=1}^{n} A_j\right). \]
      Ayrıca \(\mathbb{P}(\bigcap_{j=1}^{n-1} A_j) \ge \mathbb{P}(\bigcap_{j=1}^n A_j) > 0\) olduğundan ilk çarpana (IV) uygulanabilir:
      \[ \mathbb{P}\!\left(\bigcap_{j=1}^{n+1} A_j\right) = \left[\mathbb{P}(A_1)\prod_{k=2}^{n}\mathbb{P}\!\left(A_k \;\Big|\; \bigcap_{j=1}^{k-1} A_j\right)\right]\cdot\mathbb{P}\!\left(A_{n+1} \;\Big|\; \bigcap_{j=1}^{n} A_j\right) = \mathbb{P}(A_1)\prod_{k=2}^{n+1}\mathbb{P}\!\left(A_k \;\Big|\; \bigcap_{j=1}^{k-1} A_j\right) \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İlk \(n\) olayın kesişimini tek bir \(E\) kümesi gibi paketleyerek \(n+1\)'i iki satırda kanıtladık!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Ortak Bağımsızlık ⇒ P(C | A ∩ B) = P(C)">
      \(A, B, C\) <strong>ortaklaşa</strong> (gemeinsam) bağımsız olduğundan (Skript Def. 9.13) hem üçlü kesişim hem ikili kesişim çarpıma ayrılır:
      \[ \mathbb{P}(A \cap B \cap C) = \mathbb{P}(A)\,\mathbb{P}(B)\,\mathbb{P}(C) \qquad \text{ve} \qquad \mathbb{P}(A \cap B) = \mathbb{P}(A)\,\mathbb{P}(B). \]
      \(\mathbb{P}(A \cap B) > 0\) olduğundan koşullu olasılık tanımında yerine yazıp \(\mathbb{P}(A)\mathbb{P}(B)\)'yi sadeleştirelim:
      \[ \mathbb{P}(C \mid A \cap B) = \frac{\mathbb{P}(C \cap A \cap B)}{\mathbb{P}(A \cap B)} = \frac{\cancel{\mathbb{P}(A)\,\mathbb{P}(B)}\,\mathbb{P}(C)}{\cancel{\mathbb{P}(A)\,\mathbb{P}(B)}} = \mathbf{\mathbb{P}(C)} \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikkat! Burada <em>yalnızca ikişerli</em> bağımsızlık yetmezdi — payda \(\mathbb{P}(A\cap B\cap C) = \mathbb{P}(A)\mathbb{P}(B)\mathbb{P}(C)\) yazabilmek için <strong>ortak (gemeinsam) bağımsızlık</strong> şarttır!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Karşı-örnek kontrolü (neden ortak bağımsızlık şart?): 2 madeni para atışında \(A = \text{"1. Yazı"}\), \(B = \text{"2. Yazı"}\), \(C = \text{"İkisi aynı"}\) ikişerli bağımsızdır (\(\mathbb{P}=\frac{1}{2}\), ikililer \(\frac{1}{4}\)) ama ortak bağımsız DEĞİLDİR! Gerçekten \(\mathbb{P}(C \mid A\cap B) = 1 \neq \frac{1}{2} = \mathbb{P}(C)\)!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Çarpım Kuralı &amp; Bağımsızlık İspatları</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Çarpım kuralı (zincir kuralı) tümevarımında önce monotonlukla tüm ara paydaların \(> 0\) olduğunu yaz.</li>
      <li>\(n+1\) adımında ilk \(n\) olayı \(E = \bigcap_{j=1}^n A_j\) olarak grupla.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 34 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(A, B, C\) ortaklaşa bağımsız ve \(\mathbb{P}(A \cap B^c) > 0\) ise \(\mathbb{P}(C \mid A \cap B^c) = \mathbb{P}(C)\) olduğunu göster!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Fark Ayrıştırması</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Pay &amp; Payda</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Sadeleştir</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(A \cap B^c = A \setminus (A \cap B)\) ayrık bölünmesini hem payda hem paydada kullan!</div>
    <div class="hint-panel" data-hint-panel="2">\(\mathbb{P}(C \cap A \cap B^c) = \mathbb{P}(C\cap A) - \mathbb{P}(C\cap A\cap B) = \mathbb{P}(C)\mathbb{P}(A)(1-\mathbb{P}(B))\).</div>
    <div class="hint-panel" data-hint-panel="3">Payda \(\mathbb{P}(A\cap B^c) = \mathbb{P}(A)(1-\mathbb{P}(B))\) ile sadeleşir \(\implies \mathbb{P}(C)\)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(A \cap C = (A \cap B \cap C) \cup (A \cap B^c \cap C)\) ayrık birleşim olduğundan:
      \[ \mathbb{P}(C \cap A \cap B^c) = \mathbb{P}(A\cap C) - \mathbb{P}(A\cap B\cap C) = \mathbb{P}(A)\mathbb{P}(C) - \mathbb{P}(A)\mathbb{P}(B)\mathbb{P}(C) = \mathbb{P}(A)(1-\mathbb{P}(B))\mathbb{P}(C). \]
      Paydada \(\mathbb{P}(A \cap B^c) = \mathbb{P}(A) - \mathbb{P}(A\cap B) = \mathbb{P}(A)(1-\mathbb{P}(B)) > 0\). Bölünce \(\mathbf{\mathbb{P}(C)}\) çıkar ✓!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 35 ==================== -->
<div class="aufgabe-card" id="auf-a35">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 35 — Pólyas Urne (\(\mathbb{P}(R_n) = \frac{r}{r+b}\) &amp; Rückwärts-Bayes)</div>
    </div>
    <span class="page-ref">Blatt 9 • S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Bir kavanozda (Urne) başlangıçta \(r \ge 1\) kırmızı ve \(b \ge 1\) mavi top bulunmaktadır. Her rastgele çekilişten sonra çekilen top, <strong>aynı renkten \(c \in \mathbb{N} \cup \{0\}\) adet ek topla birlikte</strong> kavanoza geri konmaktadır. \(R_n\), \(n\)-inci çekilen topun kırmızı olması olayı olsun.<br>
    <strong>(a)</strong> Her \(n \ge 1\) için \(\mathbb{P}(R_n) = \dfrac{r}{r + b}\) olduğunu gösteriniz.<br>
    <strong>(b)</strong> \(\mathbb{P}(R_1 \mid R_2)\) ve \(\mathbb{P}(R_1^c \mid R_2)\) koşullu olasılıklarını belirleyiniz.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Güçlü &amp; Zarif Tümevarım — İlk Çekilişe Koşulla!">
      İddiayı <em>tüm</em> geçerli \((r, b) \in \mathbb{N}^2\) başlangıç çiftleri için \(n \ge 1\) üzerine tümevarımla kanıtlayacağız! (\(\mathbb{P}_{r,b}(R_n)\) ile \((r,b)\) başlangıçlı kavanozdaki olasılığı gösterelim.)<br>
      • <strong>Taban Durum (\(n = 1\)):</strong> Başlangıçta toplam \(r+b\) toptan \(r\) tanesi kırmızı olduğundan Laplace modeliyle:
      \[ \mathbb{P}_{r,b}(R_1) = \frac{r}{r + b} \;\checkmark! \]
      • <strong>Tümevarım Varsayımı (IV):</strong> Sabit bir \(n \ge 1\) için, <em>herhangi</em> bir \((r', b') \in \mathbb{N}^2\) başlangıç konfigürasyonunda \(\mathbb{P}_{r',b'}(R_n) = \dfrac{r'}{r'+b'}\) doğru olsun.<br>
      • <strong>Tümevarım Adımı (\(n \to n+1\)):</strong> İlk çekiliş sonucuna göre (\(R_1\) ve \(R_1^c\) ayrık tam bölünme!) Toplam Olasılık Yasası (Satz 9.14) uygulayalım:
      \[ \mathbb{P}_{r,b}(R_{n+1}) = \mathbb{P}_{r,b}(R_{n+1} \mid R_1)\,\mathbb{P}_{r,b}(R_1) + \mathbb{P}_{r,b}(R_{n+1} \mid R_1^c)\,\mathbb{P}_{r,b}(R_1^c). \]
      Şimdi koşullu kavanoz durumlarını okuyalım:
      <ul>
        <li>\(R_1\) (ilk top kırmızı) gerçekleşirse 1. çekilişten sonra kavanozda \((r+c)\) kırmızı ve \(b\) mavi top vardır! Kalan \(n\) çekiliş bu yeni kavanozda başlar; dolayısıyla \((n+1)\)-inci çekiliş yeni kavanozun \(n\)-inci çekilişidir \(\implies\) (IV) ile: \(\mathbb{P}_{r,b}(R_{n+1} \mid R_1) = \mathbb{P}_{r+c, b}(R_n) = \dfrac{r + c}{r + b + c}\)!</li>
        <li>\(R_1^c\) (ilk top mavi) gerçekleşirse yeni kavanozda \(r\) kırmızı ve \((b+c)\) mavi top vardır \(\implies\) (IV) ile: \(\mathbb{P}_{r,b}(R_{n+1} \mid R_1^c) = \mathbb{P}_{r, b+c}(R_n) = \dfrac{r}{r + b + c}\)!</li>
      </ul>
      İkisini yerine koyup sadeleştirelim:
      \[ \begin{aligned} \mathbb{P}_{r,b}(R_{n+1}) &= \frac{r + c}{r + b + c}\cdot\frac{r}{r + b} + \frac{r}{r + b + c}\cdot\frac{b}{r + b} \\ &= \frac{r(r + c) + r b}{(r + b + c)(r + b)} = \frac{r\cancel{(r + b + c)}}{\cancel{(r + b + c)}(r + b)} = \mathbf{\frac{r}{r + b}} \;\checkmark! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kavanoza her çekilişte aynı renkten \(c\) top daha eklenip "zengin daha zengin" dinamiği oluşsa da, önceden bilmediğimiz \(n\)-inci çekilişin kırmızı gelme şansı <strong>\(n\)'den ve \(c\)'den tamamen bağımsız olarak hep \(\frac{r}{r+b}\) kalır!</strong> (Bu, Pólya sürecinin değişebilirlik — Austauschbarkeit — özelliğidir!)</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): Bayes İle Geriye Dönük Koşullu Olasılıklar P(R₁|R₂) ve P(R₁ᶜ|R₂)">
      (a) şıkkından \(\mathbb{P}(R_1) = \mathbb{P}(R_2) = \dfrac{r}{r+b} > 0\) biliyoruz! Ayrıca ilk top kırmızı geldikten sonra ikinci topun kırmızı gelme olasılığı doğrudan \(\mathbb{P}(R_2 \mid R_1) = \dfrac{r + c}{r + b + c}\)'dir.<br>
      Bayes formülü (Satz 9.14) uygulayalım:
      \[ \mathbb{P}(R_1 \mid R_2) = \frac{\mathbb{P}(R_2 \mid R_1)\,\cancel{\mathbb{P}(R_1)}}{\cancel{\mathbb{P}(R_2)}} = \mathbb{P}(R_2 \mid R_1) = \mathbf{\frac{r + c}{r + b + c}}! \]
      Tümleyen kuralıyla (\(\mathbb{P}(R_1^c \mid R_2) = 1 - \mathbb{P}(R_1 \mid R_2)\)):
      \[ \mathbb{P}(R_1^c \mid R_2) = 1 - \frac{r + c}{r + b + c} = \frac{(r + b + c) - (r + c)}{r + b + c} = \mathbf{\frac{b}{r + b + c}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\mathbb{P}(R_1) = \mathbb{P}(R_2)\) olduğu için Bayes'te \(\mathbb{P}(R_1\mid R_2) = \mathbb{P}(R_2\mid R_1)\) simetrisi çıktı! \(c > 0\) iken 2. topun kırmızı geldiğini görmek 1. topun da kırmızı gelmiş olma şansını \(\frac{r}{r+b}\)'den \(\frac{r+c}{r+b+c}\)'ye yükseltir!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Özel durum \(c = 0\) (normal geri koymalı bağımsız çekiliş): \(\mathbb{P}(R_1 \mid R_2) = \frac{r}{r+b} = \mathbb{P}(R_1)\) (bağımsız ✓!). Özel durum \(c = -1\) (geri koymasız — formülün sınır testi!): \(\frac{r-1}{r+b-1}\) (kırmızı sayısı 1 azalır ✓!). Ve \(\mathbb{P}(R_1\mid R_2) + \mathbb{P}(R_1^c\mid R_2) = \frac{r+c+b}{r+b+c} = 1\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Urne / Süreç Tümevarımlarında İlk Adıma Koşullama</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>\(n+1\)'i son adıma değil, <strong>1. adıma (\(R_1, R_1^c\)) koşulla</strong> — böylece kalan \(n\) adım güncellenmiş parametrelerle \((r+c, b)\) yeni bir başlangıç problemine dönüşür!</li>
      <li>Tümevarım hipotezini "tüm \((r,b)\in\mathbb{N}^2\) için" diye güçlendirerek yaz.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 35 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Başlangıçta \(r = 2\) kırmızı, \(b = 3\) mavi top var ve her çekilişte aynı renkten \(c = 5\) ek top konuyor. (1) \(\mathbb{P}(R_{100})\) nedir? (2) \(\mathbb{P}(R_1 \cap R_2 \cap R_3^c)\) olasılığını çarpım kuralıyla (A34) hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: P(R₁₀₀)</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Çarpım Kuralı</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Top Sayıları</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">A35(a) ile \(n\)'den bağımsız: \(\mathbb{P}(R_{100}) = \frac{2}{2+3} = \frac{2}{5}\)!</div>
    <div class="hint-panel" data-hint-panel="2">\(\mathbb{P}(R_1)\cdot\mathbb{P}(R_2\mid R_1)\cdot\mathbb{P}(R_3^c\mid R_1\cap R_2)\).</div>
    <div class="hint-panel" data-hint-panel="3">Başlangıç \((2,3) \to\) 1. Kırmızı sonrası \((7,3) \to\) 2. Kırmızı sonrası \((12,3)\): \(\frac{2}{5}\cdot\frac{7}{10}\cdot\frac{3}{15}\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      (1) \(\mathbb{P}(R_{100}) = \frac{2}{5} = 0{,}4\).<br>
      (2) \(\mathbb{P}(R_1 \cap R_2 \cap R_3^c) = \frac{2}{5}\cdot\frac{2+5}{5+5}\cdot\frac{3}{5+10} = \frac{2}{5}\cdot\frac{7}{10}\cdot\frac{3}{15} = \frac{42}{750} = \mathbf{\frac{7}{125}}\).
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 36 ==================== -->
<div class="aufgabe-card" id="auf-a36">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 36 — Radarkontrolle (Totale Wahrscheinlichkeit, Bayes &amp; Unabhängigkeit)</div>
    </div>
    <span class="page-ref">Blatt 9 • S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Bir radar kontrolünde araçların %20'si kırmızı, %30'u diğer renk sınıfındadır. Kalan araçlar beyaz veya mavidir. Beyaz araçların %12'si, kırmızı araçların %15'i, mavi araçların %12'si ve diğer araçların %10'u hız sınırını aşmaktadır.<br>
    <strong>(a)</strong> Bir aracın beyaz veya mavi olma olasılığını bulunuz.<br>
    <strong>(b)</strong> Bir aracın aşırı hızlı gitme olasılığını bulunuz.<br>
    <strong>(c)</strong> Bir araç aşırı hızlı gitmektedir. Kırmızı olma olasılığı nedir?<br>
    <strong>(d)</strong> "Araç kırmızıdır" ve "Araç aşırı hızlı gitmektedir" olayları bağımsız mıdır?</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a) &amp; (b): Olay Tanımları, Birleştirme Hilesi &amp; Toplam Olasılık">
      Ayrık renk sınıflarını tanımlayalım: \(R\) (kırmızı), \(S\) (sonstige / diğer), \(W\) (beyaz), \(B\) (mavi), ve \(Z\) (zu schnell / aşırı hızlı).<br>
      Verilenler: \(\mathbb{P}(R) = 0{,}20\), \(\mathbb{P}(S) = 0{,}30\), ve \(\mathbb{P}(Z\mid W) = 0{,}12\), \(\mathbb{P}(Z\mid R) = 0{,}15\), \(\mathbb{P}(Z\mid B) = 0{,}12\), \(\mathbb{P}(Z\mid S) = 0{,}10\).<br>
      • <strong>(a) Beyaz veya mavi:</strong> \(R, S, W, B\) örneklem uzayının ayrık tam bölünmesi olduğundan:
      \[ \mathbb{P}(W \cup B) = 1 - \mathbb{P}(R) - \mathbb{P}(S) = 1 - 0{,}20 - 0{,}30 = \mathbf{0{,}50} \quad (50\,\%). \]
      • <strong>(b) Toplam Olasılık (Satz 9.14):</strong> Dikkat! \(\mathbb{P}(W)\) ve \(\mathbb{P}(B)\) tek tek verilmemiş, ama <strong>ikisinin de hız aşım oranı %12 ile aynı!</strong> Ortak paranteze alınca toplamları \(\mathbb{P}(W)+\mathbb{P}(B) = \mathbb{P}(W\cup B) = 0{,}50\) yeterlidir:
      \[ \begin{aligned} \mathbb{P}(Z) &= \mathbb{P}(Z\mid R)\mathbb{P}(R) + \mathbb{P}(Z\mid S)\mathbb{P}(S) + \mathbb{P}(Z\mid W)\mathbb{P}(W) + \mathbb{P}(Z\mid B)\mathbb{P}(B) \\ &= 0{,}15\cdot 0{,}20 + 0{,}10\cdot 0{,}30 + 0{,}12\cdot\underbrace{\bigl(\mathbb{P}(W) + \mathbb{P}(B)\bigr)}_{=\,0{,}50} \\ &= 0{,}030 + 0{,}030 + 0{,}060 = \mathbf{0{,}12} \quad (12\,\%)! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\mathbb{P}(W)\) ve \(\mathbb{P}(B)\) ayrı bilinmese de ikisi aynı \(0{,}12\) katsayısına sahip olduğundan \(0{,}12\cdot\mathbb{P}(W\cup B)\) olarak tek hamlede birleşti!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (c) &amp; (d): Bayes Formülü &amp; Bağımsızlık Testi">
      • <strong>(c) Aşırı hızlı iken kırmızı olma (Bayes — Satz 9.14):</strong>
      \[ \mathbb{P}(R \mid Z) = \frac{\mathbb{P}(Z \mid R)\,\mathbb{P}(R)}{\mathbb{P}(Z)} = \frac{0{,}15 \cdot 0{,}20}{0{,}12} = \frac{0{,}03}{0{,}12} = \mathbf{\frac{1}{4} = 0{,}25} \quad (25\,\%). \]
      • <strong>(d) Bağımsızlık testi:</strong> İki olay bağımsız \(\iff \mathbb{P}(Z \mid R) = \mathbb{P}(Z)\) (veya \(\mathbb{P}(R \cap Z) = \mathbb{P}(R)\mathbb{P}(Z)\)):
      \[ \mathbb{P}(Z \mid R) = 0{,}15 \;\neq\; 0{,}12 = \mathbb{P}(Z) \qquad \big(\text{ayrıca } \mathbb{P}(R\cap Z) = 0{,}030 \neq 0{,}20\cdot 0{,}12 = 0{,}024\big). \]
      Dolayısıyla \(R\) ve \(Z\) olayları <strong>bağımsız DEĞİLDİR (nicht unabhängig)</strong>! (Kırmızı araçlar ortalamadan daha sık hız yapıyor.)
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aşırı hızlı giden bir araç gördüğümüzde onun kırmızı olma şansı başlangıçtaki %20'den %25'e yükseldi — bu bile tek başına bağımlılık kanıtıdır (\(\mathbb{P}(R\mid Z) = 0{,}25 \neq 0{,}20 = \mathbb{P}(R)\))!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Tüm renklerin hız aşım oranları \(\{10\%, 12\%, 15\%\}\) olduğundan ağırlıklı ortalama \(\mathbb{P}(Z)\) mutlaka \([10\%, 15\%]\) içinde olmalı — tam \(12\%\) çıktı ✓! Ayrıca 1000 araç hayal et: 200 kırmızı (30 hızlı), 300 diğer (30 hızlı), 500 beyaz/mavi (60 hızlı) \(\implies\) toplam \(120\) hızlı araç, bunların \(\frac{30}{120} = \frac{1}{4}\) kırmızı ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Bayes + 1000 Kişi/Araç Sağlaması</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Bölünme sınıflarını (\(R, S, W, B\)) tanımla; eşit koşullu olasılıklı alt sınıfları ortak paranteze al.</li>
      <li>Önce payda \(\mathbb{P}(Z)\) (GTW), sonra ters koşul \(\mathbb{P}(R\mid Z)\) (Bayes), sonra \(\mathbb{P}(Z\mid R) \stackrel{?}{=} \mathbb{P}(Z)\) (bağımsızlık).</li>
      <li>Hesap makinesiz hata yapmamak için 1000 birimlik tamsayı tablosuyla 10 saniyede kontrol et!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 36 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>A36'daki aynı verilerle: (1) Aşırı hızlı giden bir aracın "diğer" (\(S\)) sınıftan olma olasılığı \(\mathbb{P}(S \mid Z)\) nedir? (2) "Beyaz veya mavi" (\(W \cup B\)) olayı ile "aşırı hızlı" (\(Z\)) olayı bağımsız mıdır?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: P(S | Z)</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: P(Z | W ∪ B)</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Sürpriz Bağımsızlık!</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\mathbb{P}(S \mid Z) = \frac{0{,}10 \cdot 0{,}30}{0{,}12} = \frac{0{,}03}{0{,}12} = 0{,}25\).</div>
    <div class="hint-panel" data-hint-panel="2">\(\mathbb{P}(Z \mid W \cup B) = 0{,}12\) ve genel hız aşım olasılığı da \(\mathbb{P}(Z) = 0{,}12\)!</div>
    <div class="hint-panel" data-hint-panel="3">\(\mathbb{P}(Z \mid W \cup B) = \mathbb{P}(Z) \implies\) EVET, \(W \cup B\) ile \(Z\) bağımsızdır!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      (1) \(\mathbb{P}(S \mid Z) = \frac{0{,}03}{0{,}12} = \mathbf{0{,}25}\) (%25).<br>
      (2) \(\mathbb{P}(Z \cap (W\cup B)) = 0{,}060\) ve \(\mathbb{P}(Z)\cdot\mathbb{P}(W\cup B) = 0{,}12\cdot 0{,}50 = 0{,}060\)! Eşit olduklarından \(W \cup B\) ve \(Z\) <strong>bağımsızdır ✓</strong>!
    </div>
  </div>
</div>

<div class="blatt-divider">Teil B — Kleingruppenübung / KGÜ (Aufgabe B 22 – B 24 + ★ Aufgabe)</div>

<!-- ==================== AUFGABE B 22 ==================== -->
<div class="aufgabe-card" id="auf-b22">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 22 — Scharfe Schranken für \(\mathbb{P}(A\cap B)\) &amp; Minimale Stichprobenräume</div>
    </div>
    <span class="page-ref">Blatt 9 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(\mathbb{P}(A) = 0{,}4\) ve \(\mathbb{P}(B) = 0{,}7\) olan \(A, B\) olayları veriliyor.<br>
    <strong>(a)</strong> \(\mathbb{P}(A \cap B)\)'nin alabileceği en küçük ve en büyük değeri belirleyiniz. Eşitlik durumlarını karakterize ediniz ve her iki değerin de mümkün olduğunu gösteriniz.<br>
    <strong>(b)</strong> Ek olarak \(\mathbb{P}(A \cap B) = 0{,}3\) şartını sağlayan, <strong>mümkün olan en az elemanlı</strong> sonlu bir olasılık uzayı inşa ediniz. Minimalliği gerekçelendiriniz.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 620 185" width="620" height="185" role="img" aria-label="B22(b) için 4 pozitif olasılıklı Venn bölgesi ve minimal 4 elemanlı örneklem uzayı">
      <rect x="16" y="16" width="290" height="152" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <circle cx="122" cy="92" r="52" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <circle cx="192" cy="92" r="58" fill="var(--accent-purple)" fill-opacity="0.18" stroke="var(--accent-purple)" stroke-width="2.2" />
      <text x="95" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">ω₂</text>
      <text x="95" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--rwth-blue)">0.1</text>
      <text x="155" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">ω₁</text>
      <text x="155" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-green)">0.3</text>
      <text x="218" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">ω₃</text>
      <text x="218" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-purple)">0.4</text>
      <text x="275" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">ω₄</text>
      <text x="275" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-amber)">0.2</text>
      <text x="122" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">A (0.4)</text>
      <text x="196" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-purple)">B (0.7)</text>

      <!-- Right explanation -->
      <rect x="322" y="16" width="282" height="152" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="463" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">Neden |Ω| ≥ 4 Zorunludur?</text>
      <text x="336" y="65" font-size="11" fill="var(--text)">1) P(A ∩ B) = 0.3 &gt; 0 ⇒ en az 1 eleman</text>
      <text x="336" y="87" font-size="11" fill="var(--text)">2) P(A \ B) = 0.4 − 0.3 = 0.1 &gt; 0 ⇒ en az 1</text>
      <text x="336" y="109" font-size="11" fill="var(--text)">3) P(B \ A) = 0.7 − 0.3 = 0.4 &gt; 0 ⇒ en az 1</text>
      <text x="336" y="131" font-size="11" fill="var(--text)">4) P((A∪B)ᶜ) = 1 − 0.8 = 0.2 &gt; 0 ⇒ en az 1</text>
      <text x="463" y="156" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">4 ayrık pozitif bölge ⇒ |Ω|_min = 4 ✓</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Alt Sınır (0.1) &amp; Üst Sınır (0.4) — Fréchet Eşitsizlikleri">
      • <strong>En Küçük Değer (Alt Sınır = \(0{,}1\)):</strong> Toplama formülü \(\mathbb{P}(A \cup B) = \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cap B)\) ve \(\mathbb{P}(A \cup B) \le \mathbb{P}(\Omega) = 1\) kullanırız:
      \[ \mathbb{P}(A \cap B) = \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cup B) \ge 0{,}4 + 0{,}7 - 1 = \mathbf{0{,}1}. \]
      <strong>Eşitlik durumu:</strong> \(\mathbb{P}(A \cap B) = 0{,}1 \iff \mathbb{P}(A \cup B) = 1 \iff \mathbb{P}(A^c \cap B^c) = 0\) (örneğin \(A \cup B = \Omega\)).<br>
      • <strong>En Büyük Değer (Üst Sınır = \(0{,}4\)):</strong> \(A \cap B \subset A\) ve \(A \cap B \subset B\) olduğundan monotonlukla:
      \[ \mathbb{P}(A \cap B) \le \min\bigl(\mathbb{P}(A),\, \mathbb{P}(B)\bigr) = \min(0{,}4,\; 0{,}7) = \mathbf{0{,}4}. \]
      <strong>Eşitlik durumu:</strong> \(\mathbb{P}(A \cap B) = 0{,}4 = \mathbb{P}(A) \iff \mathbb{P}(A \setminus B) = 0\) (örneğin \(A \subset B\)).<br>
      • <strong>Her İki Değerin Mümkün Olduğunun İnşası (\(\mathcal{E} = \mathcal{P}(\Omega)\)):</strong>
      <ul>
        <li>\(\mathbb{P}(A \cap B) = 0{,}1\) için: \(\Omega = \{1, 2, 3\}\), \(\mathbb{P}(\{1\})=0{,}1,\; \mathbb{P}(\{2\})=0{,}3,\; \mathbb{P}(\{3\})=0{,}6\); \(A = \{1,2\}\), \(B = \{1,3\}\) (\(\mathbb{P}(A)=0{,}4,\; \mathbb{P}(B)=0{,}7,\; \mathbb{P}(A\cap B)=0{,}1\) ✓).</li>
        <li>\(\mathbb{P}(A \cap B) = 0{,}4\) için: \(\Omega = \{1, 2, 3\}\), \(\mathbb{P}(\{1\})=0{,}4,\; \mathbb{P}(\{2\})=0{,}3,\; \mathbb{P}(\{3\})=0{,}3\); \(A = \{1\}\), \(B = \{1,2\}\) (\(\mathbb{P}(A)=0{,}4,\; \mathbb{P}(B)=0{,}7,\; \mathbb{P}(A\cap B)=0{,}4\) ✓).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikkat et: her iki uç durumda da 4 Venn bölgesinden biri sıfırlandığı için \(|\Omega| = 3\) eleman yetti!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): P(A ∩ B) = 0.3 İçin Minimal Örneklem Uzayı (|Ω| = 4)">
      \(A\) ve \(B\) olayları \(\Omega\)'yı ikişer ikişer ayrık 4 temel Venn atomuna böler. Olasılıklarını hesaplayalım:
      \[ \begin{aligned}
        \mathbb{P}(A \cap B) &= 0{,}3 > 0, \\
        \mathbb{P}(A \cap B^c) &= \mathbb{P}(A) - \mathbb{P}(A \cap B) = 0{,}4 - 0{,}3 = 0{,}1 > 0, \\
        \mathbb{P}(A^c \cap B) &= \mathbb{P}(B) - \mathbb{P}(A \cap B) = 0{,}7 - 0{,}3 = 0{,}4 > 0, \\
        \mathbb{P}(A^c \cap B^c) &= 1 - \mathbb{P}(A \cup B) = 1 - (0{,}4 + 0{,}7 - 0{,}3) = 1 - 0{,}8 = 0{,}2 > 0.
      \end{aligned} \]
      • <strong>Minimallik Kanıtı (\(|\Omega| \ge 4\)):</strong> Olasılığı kesin pozitif olan hiçbir olay boş küme olamaz (çünkü \(\mathbb{P}(\emptyset) = 0\))! Dolayısıyla bu 4 ikişer ikişer ayrık kümenin her biri \(\Omega\)'dan en az bir eleman içermek zorundadır \(\implies \mathbf{|\Omega| \ge 4}\)!<br>
      • <strong>4 Elemanlı İnşa (\(|\Omega| = 4\)):</strong>
      \[ \Omega = \{\omega_1, \omega_2, \omega_3, \omega_4\}, \quad \mathcal{E} = \mathcal{P}(\Omega), \quad \mathbb{P}(\{\omega_1\}) = 0{,}3,\; \mathbb{P}(\{\omega_2\}) = 0{,}1,\; \mathbb{P}(\{\omega_3\}) = 0{,}4,\; \mathbb{P}(\{\omega_4\}) = 0{,}2, \]
      ve \(A := \{\omega_1, \omega_2\}\), \(B := \{\omega_1, \omega_3\}\). Kontrol: \(\mathbb{P}(\Omega) = 0{,}3+0{,}1+0{,}4+0{,}2 = 1\), \(\mathbb{P}(A)=0{,}4\), \(\mathbb{P}(B)=0{,}7\), \(\mathbb{P}(A\cap B) = \mathbb{P}(\{\omega_1\}) = 0{,}3\) ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 4 ayrık atomun hepsi \(> 0\) çıktığı için minimal eleman sayısı kesinlikle \(4\)'tür (uç değerler \(0{,}1\) ve \(0{,}4\)'te ise 1 atom sıfırlandığı için \(3\) eleman yeterlidir!).</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Genel kural (Fréchet sınırları): \(\max(0,\; \mathbb{P}(A)+\mathbb{P}(B)-1) \le \mathbb{P}(A\cap B) \le \min(\mathbb{P}(A), \mathbb{P}(B))\). Burada \(\max(0, 0{,}1) = 0{,}1\) ve \(\min(0{,}4, 0{,}7) = 0{,}4\); \(0{,}3\) bu aralığın tam içindedir \(\implies\) 4 atom da kesin pozitiftir ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Keskin Olasılık Sınırları &amp; Minimal \(|\Omega|\)</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>4 Venn atomunu yaz: \(p_{11} = x\), \(p_{10} = \mathbb{P}(A)-x\), \(p_{01} = \mathbb{P}(B)-x\), \(p_{00} = 1 - \mathbb{P}(A) - \mathbb{P}(B) + x\).</li>
      <li>Hepsini \(\ge 0\) yapınca alt ve üst sınır doğrudan çıkar!</li>
      <li>Minimal \(|\Omega|\) tam olarak <strong>kesin pozitif (\(>0\)) atomların sayısına</strong> eşittir!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 22 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(\mathbb{P}(A) = 0{,}5\) ve \(\mathbb{P}(B) = 0{,}5\) veriliyor. (1) \(\mathbb{P}(A \cap B)\)'nin aralığı nedir? (2) \(\mathbb{P}(A \cap B) = 0\) olduğunda minimal \(|\Omega|\) kaçtır?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: 4 Atom</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: x = 0 Durumu</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Pozitif Atom Sayısı</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(p_{11}=x\), \(p_{10}=0{,}5-x\), \(p_{01}=0{,}5-x\), \(p_{00}=x \implies x \in [0,\; 0{,}5]\).</div>
    <div class="hint-panel" data-hint-panel="2">\(x = 0\) koyunca \(p_{11}=0,\; p_{00}=0\) olur; sadece \(p_{10}=0{,}5\) ve \(p_{01}=0{,}5\) kalır!</div>
    <div class="hint-panel" data-hint-panel="3">Yalnızca 2 pozitif atom var \(\implies |\Omega|_{\min} = 2\) (ör. madeni para: \(A=\{\text{Y}\}, B=\{\text{T}\}\))!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      (1) \(0 \le \mathbb{P}(A\cap B) \le 0{,}5\).<br>
      (2) \(\mathbb{P}(A\cap B) = 0 \implies \mathbb{P}(A\cup B) = 1 \implies \mathbb{P}(A^c\cap B^c) = 0\). İki pozitif atom (\(A\cap B^c\) ve \(A^c\cap B\), her biri \(0{,}5\)) vardır \(\implies \mathbf{|\Omega|_{\min} = 2}\) (\(\Omega = \{\omega_1, \omega_2\}\), \(A = \{\omega_1\}, B = \{\omega_2\}\), eşit olasılıklı)!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 23 ==================== -->
<div class="aufgabe-card" id="auf-b23">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 23 — Zwei oder vier Triebwerke? (Zuverlässigkeitsvergleich)</div>
    </div>
    <span class="page-ref">Blatt 9 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Bir modelde her uçak motoru diğerlerinden bağımsız olarak \(\vartheta \in (0, 1)\) olasılığıyla arızalanmaktadır. Bir uçak, motorlarının <strong>en az yarısı</strong> çalışıyorsa uçabilmektedir. \(\vartheta\)'nın hangi değerleri için <strong>iki</strong> motorlu, hangi değerleri için <strong>dört</strong> motorlu bir uçak daha güvenilirdir?</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 620 205" width="620" height="205" role="img" aria-label="2 motorlu p2(theta) ve 4 motorlu p4(theta) güvenilirlik eğrilerinin theta = 1/3 kesişimi">
      <!-- Plot area x: 64..344 (theta in [0,1]), y: 26..166 (prob in [0,1]) -->
      <line x1="64" y1="166" x2="354" y2="166" stroke="var(--text)" stroke-width="1.4" />
      <line x1="64" y1="22" x2="64" y2="166" stroke="var(--text)" stroke-width="1.4" />
      <!-- Crossing theta = 1/3 -> x = 64 + 280/3 = 157.3, p = 8/9 -> y = 166 - 140*(8/9) = 41.6 -->
      <line x1="157.3" y1="26" x2="157.3" y2="166" stroke="var(--accent-red)" stroke-width="1.4" stroke-dasharray="4,3" />
      <!-- p2(t) = 1 - t^2 -->
      <polyline points="64,26 92,27.4 120,31.6 148,38.6 157.3,41.6 176,48.4 204,61.0 232,76.4 260,94.6 288,115.6 316,139.4 344,166" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- p4(t) = 1 - 4t^3 + 3t^4 -->
      <polyline points="64,26 92,26.5 120,29.8 148,37.8 157.3,41.6 176,50.8 204,67.2 232,88.6 260,113.1 288,137.3 316,156.5 344,166" fill="none" stroke="var(--accent-purple)" stroke-width="2.6" />
      <circle cx="157.3" cy="41.6" r="5" fill="var(--accent-red)" />
      <text x="58" y="30" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
      <text x="58" y="45" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-red)">8/9</text>
      <text x="58" y="170" text-anchor="end" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="157.3" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">ϑ = 1/3</text>
      <text x="344" y="182" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="110" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">4 Motor ✓</text>
      <text x="255" y="138" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">2 Motor ✓</text>

      <!-- Info box -->
      <rect x="372" y="20" width="234" height="162" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="489" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">Güvenilirlik Karşılaştırması</text>
      <text x="384" y="68" font-size="11" font-weight="700" fill="var(--rwth-blue)">p₂(ϑ) = 1 − ϑ² (en az 1/2 çalışır)</text>
      <text x="384" y="89" font-size="11" font-weight="700" fill="var(--accent-purple)">p₄(ϑ) = 1 − 4ϑ³ + 3ϑ⁴ (en az 2/4)</text>
      <text x="384" y="114" font-size="11" font-weight="800" fill="var(--text)">p₄ − p₂ = ϑ²(ϑ − 1)(3ϑ − 1)</text>
      <text x="384" y="139" font-size="11" font-weight="800" fill="var(--accent-purple)">• 0 &lt; ϑ &lt; 1/3 ⇒ 4 motor daha iyi!</text>
      <text x="384" y="159" font-size="11" font-weight="800" fill="var(--rwth-blue)">• 1/3 &lt; ϑ &lt; 1 ⇒ 2 motor daha iyi!</text>
      <text x="384" y="176" font-size="10.5" font-weight="700" fill="var(--accent-red)">• ϑ = 1/3 ⇒ Eşit (8/9 ≈ %88.9)</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: 2 Motorlu ve 4 Motorlu Uçakların Uçabilirlik Olasılıkları">
      Motor arıza sayısı bağımsız Bernoulli denemeleri olduğundan Binomial dağılır (\(\mathbb{P}(\text{arızalı}) = \vartheta\), \(\mathbb{P}(\text{sağlam}) = 1 - \vartheta\)):
      <ul>
        <li><strong>2 Motorlu Uçak (\(p_2(\vartheta)\)):</strong> En az \(1\) motor çalışmalı \(\iff\) ikisi birden bozulmamalı!
          \[ p_2(\vartheta) = 1 - \mathbb{P}(2\text{ arıza}) = 1 - \vartheta^2. \]
          <em>(Alternatif doğrudan toplam: \((1-\vartheta)^2 + 2\vartheta(1-\vartheta) = 1 - 2\vartheta + \vartheta^2 + 2\vartheta - 2\vartheta^2 = 1 - \vartheta^2\) ✓!)</em>
        </li>
        <li><strong>4 Motorlu Uçak (\(p_4(\vartheta)\)):</strong> En az \(2\) motor çalışmalı \(\iff\) en fazla \(2\) arıza \(\iff\) (\(3\) veya \(4\) arıza) OLMAMALI!
          \[ \begin{aligned} p_4(\vartheta) &= 1 - \mathbb{P}(4\text{ arıza}) - \mathbb{P}(3\text{ arıza}) \\ &= 1 - \binom{4}{4}\vartheta^4 - \binom{4}{3}\vartheta^3(1-\vartheta) \\ &= 1 - \vartheta^4 - 4\vartheta^3 + 4\vartheta^4 = \mathbf{1 - 4\vartheta^3 + 3\vartheta^4}. \end{aligned} \]
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tümleyen olayı (kaza olasılığı = 3 veya 4 arıza) almak 3 terim yerine yalnızca 2 terim hesaplamamızı sağladı!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım: Farkı Çarpanlara Ayır &amp; İşaret Tablosu (ϑ = 1/3 Kırılımı)">
      İki olasılığın farkını hesaplayalım:
      \[ \begin{aligned} p_4(\vartheta) - p_2(\vartheta) &= (1 - 4\vartheta^3 + 3\vartheta^4) - (1 - \vartheta^2) \\ &= 3\vartheta^4 - 4\vartheta^3 + \vartheta^2 = \vartheta^2\bigl(3\vartheta^2 - 4\vartheta + 1\bigr). \end{aligned} \]
      İkinci derece polinomun kökleri (\(\vartheta = 1\) hemen görülür: \(3 - 4 + 1 = 0\)):
      \[ 3\vartheta^2 - 4\vartheta + 1 = (\vartheta - 1)(3\vartheta - 1) \implies \boxed{p_4(\vartheta) - p_2(\vartheta) = \vartheta^2(\vartheta - 1)(3\vartheta - 1).} \]
      \(\vartheta \in (0, 1)\) aralığında daima \(\vartheta^2 > 0\) ve \((\vartheta - 1) < 0\)'dır! Dolayısıyla farkın işareti \((3\vartheta - 1)\)'in işaretinin <strong>tam tersidir</strong>:
      <ul>
        <li><strong>\(0 < \vartheta < \dfrac{1}{3}\):</strong> \(3\vartheta - 1 < 0 \implies p_4(\vartheta) - p_2(\vartheta) > 0 \implies\) <strong>4 motorlu uçak daha güvenilirdir!</strong> (Gerçek modern uçak motorlarında \(\vartheta \ll 1/3\) olduğu için 4 motor daha güvenli!)</li>
        <li><strong>\(\vartheta = \dfrac{1}{3}\):</strong> \(p_4(\frac{1}{3}) = p_2(\frac{1}{3}) = 1 - \frac{1}{9} = \mathbf{\dfrac{8}{9}} \implies\) <strong>İkisi eşit güvenilirdir!</strong></li>
        <li><strong>\(\dfrac{1}{3} < \vartheta < 1\):</strong> \(3\vartheta - 1 > 0 \implies p_4(\vartheta) - p_2(\vartheta) < 0 \implies\) <strong>2 motorlu uçak daha güvenilirdir!</strong> (Çok çürük motorlarda 2 sağlam motor tutturmak 1 sağlam tutturmaktan zorlaşır!)</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Polinomu \(\vartheta^2(\vartheta-1)(3\vartheta-1)\) şeklinde tamamen çarpanlara ayırarak tek bir tereddüt bırakmadan tüm \((0,1)\) aralığını sınıflandırdık! (Canlı sürgüyle incelemek için <strong>Lab 5: Stokastik</strong>'e göz at!)</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(\vartheta = \frac{1}{2}\) koy: \(p_2(\frac{1}{2}) = 1 - \frac{1}{4} = \frac{3}{4} = \frac{12}{16}\); \(p_4(\frac{1}{2}) = 1 - \frac{4}{8} + \frac{3}{16} = \frac{11}{16} < \frac{12}{16}\) (2 motor daha iyi ✓!). \(\vartheta = 0{,}1\) koy: \(p_2(0{,}1) = 0{,}9900\); \(p_4(0{,}1) = 1 - 0{,}004 + 0{,}0003 = 0{,}9963 > 0{,}9900\) (4 motor daha iyi ✓!).
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Bağımsız Sistem Güvenilirlik Karşılaştırması</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Her sistemin hayatta kalma olasılığını Binomial (veya tümleyen) ile \(p(\vartheta)\) polinomu olarak yaz.</li>
      <li>\(p_A(\vartheta) - p_B(\vartheta)\) farkını hesapla; \(\vartheta = 0\) ve \(\vartheta = 1\) doğal kökler olduğundan \(\vartheta\) ve \((\vartheta-1)\) çarpanlarını hemen ayır!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 23 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Bu kez bir 3 motorlu uçak (en az \(2\) motor çalışmalı) ile tek motorlu bir uçağı (1 motor çalışmalı: \(p_1(\vartheta) = 1 - \vartheta\)) kıyasla: \(\vartheta \in (0,1)\) için hangisi ne zaman daha güvenilirdir?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: p₃(ϑ)</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Fark</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Kırılım Noktası</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(p_3(\vartheta) = (1-\vartheta)^3 + 3\vartheta(1-\vartheta)^2 = (1-\vartheta)^2(1 + 2\vartheta) = 1 - 3\vartheta^2 + 2\vartheta^3\).</div>
    <div class="hint-panel" data-hint-panel="2">\(p_3(\vartheta) - p_1(\vartheta) = (1 - 3\vartheta^2 + 2\vartheta^3) - (1 - \vartheta) = \vartheta(2\vartheta^2 - 3\vartheta + 1) = \vartheta(\vartheta-1)(2\vartheta-1)\).</div>
    <div class="hint-panel" data-hint-panel="3">\(0 < \vartheta < \frac{1}{2}\) için 3 motor daha iyi, \(\frac{1}{2} < \vartheta < 1\) için 1 motor daha iyi, \(\vartheta = \frac{1}{2}\) eşit!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(p_3(\vartheta) - p_1(\vartheta) = \vartheta(\vartheta - 1)(2\vartheta - 1)\). \(\vartheta\in(0,1)\) için \(\vartheta(\vartheta-1) < 0\) olduğundan: \(\mathbf{0 < \vartheta < \frac{1}{2}}\) ise 3 motor, \(\mathbf{\frac{1}{2} < \vartheta < 1}\) ise 1 motor daha güvenilir; \(\vartheta = \frac{1}{2}\)'de ikisi de \(\frac{1}{2}\) ile eşittir!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 24 ==================== -->
<div class="aufgabe-card" id="auf-b24">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 24 — Zusammensetzung einer Gruppe (Diabetes-Bayes &amp; Unabhängigkeit)</div>
    </div>
    <span class="page-ref">Blatt 9 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Bir grubun %60'ı kadın ve %40'ı erkektir. Bu grupta kadınların %1'inde, erkeklerin ise %5'inde diyabet bulunmaktadır. Gruptan rastgele ve eşit olasılıkla bir kişi seçiliyor.<br>
    <strong>(a)</strong> Seçilen kişinin diyabet olma olasılığı kaçtır?<br>
    <strong>(b)</strong> "Kişi diyabettir" ve "Kişi kadındır" olayları bağımsız mıdır?<br>
    <strong>(c)</strong> Seçilen kişi diyabettir. Erkek olma olasılığı kaçtır?</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Toplam Olasılık Yasası (GTW — Satz 9.14)">
      Olaylar: \(F\) (kadın), \(M = F^c\) (erkek), \(D\) (diyabet). Verilenler:
      \[ \mathbb{P}(F) = 0{,}60, \qquad \mathbb{P}(M) = 0{,}40, \qquad \mathbb{P}(D \mid F) = 0{,}01, \qquad \mathbb{P}(D \mid M) = 0{,}05. \]
      \(F\) ve \(M\) ayrık tam bölünme olduğundan Toplam Olasılık Yasası ile:
      \[ \mathbb{P}(D) = \mathbb{P}(D \mid F)\,\mathbb{P}(F) + \mathbb{P}(D \mid M)\,\mathbb{P}(M) = 0{,}01\cdot 0{,}60 + 0{,}05\cdot 0{,}40 = 0{,}006 + 0{,}020 = \mathbf{0{,}026} \quad (2{,}6\,\%). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ondalık basamakları 1000 kişilik tabloyla zihinden kontrol et: 600 kadının 6'sı, 400 erkeğin 20'si diyabet \(\implies\) toplam \(26/1000 = 0{,}026\)!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b) &amp; (c): Bağımsızlık Testi &amp; Bayes İle P(M | D)">
      • <strong>(b) Bağımsızlık Testi:</strong>
      \[ \mathbb{P}(D \mid F) = 0{,}01 \;\neq\; 0{,}026 = \mathbb{P}(D) \qquad \big(\text{ayrıca } \mathbb{P}(D\cap F) = 0{,}006 \neq 0{,}026\cdot 0{,}60 = 0{,}0156\big). \]
      Dolayısıyla \(D\) ve \(F\) olayları <strong>bağımsız DEĞİLDİR (nicht unabhängig)</strong>!<br>
      • <strong>(c) Bayes Kuralı (Satz 9.14):</strong>
      \[ \mathbb{P}(M \mid D) = \frac{\mathbb{P}(D \mid M)\,\mathbb{P}(M)}{\mathbb{P}(D)} = \frac{0{,}05 \cdot 0{,}40}{0{,}026} = \frac{0{,}020}{0{,}026} = \frac{20}{26} = \mathbf{\frac{10}{13}} \approx 76{,}92\,\%! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Erkekler grubun yalnızca %40'ını oluştursa da diyabet oranları 5 kat yüksek olduğundan, diyabetli kişiler arasında erkek oranı %76,9'a fırladı!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    1000 kişilik grupta 26 diyabetli var: bunların 20'si erkek, 6'sı kadın! O hâlde \(\mathbb{P}(M\mid D) = \frac{20}{26} = \frac{10}{13}\) ve \(\mathbb{P}(F\mid D) = \frac{6}{26} = \frac{3}{13}\); toplamları \(\frac{10}{13} + \frac{3}{13} = 1\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — 2×2 Tablo ile Hızlı Bayes &amp; Bağımsızlık</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Koşullu olasılıkların toplam olasılıktan farklı olması (\(\mathbb{P}(D\mid F) \neq \mathbb{P}(D)\)) bağımlılık için anında yeterli kanıttır.</li>
      <li>Kesri en sade rasyonel hâlde bırak (\(\frac{10}{13}\)) — hesap makinesiz sınavda ondalık yuvarlamaya gerek yoktur!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 24 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>B24'teki gruptan seçilen kişinin diyabet <strong>olmadığı</strong> (\(D^c\)) biliniyor. Bu kişinin kadın olma olasılığı \(\mathbb{P}(F \mid D^c)\) kesin kesir olarak kaçtır?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: P(Dᶜ)</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: P(Dᶜ | F)</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Bayes</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\mathbb{P}(D^c) = 1 - 0{,}026 = 0{,}974\).</div>
    <div class="hint-panel" data-hint-panel="2">\(\mathbb{P}(D^c \mid F) = 1 - 0{,}01 = 0{,}99\).</div>
    <div class="hint-panel" data-hint-panel="3">\(\frac{0{,}99 \cdot 0{,}60}{0{,}974} = \frac{594}{974} = \frac{297}{487}\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \[ \mathbb{P}(F \mid D^c) = \frac{\mathbb{P}(D^c \mid F)\,\mathbb{P}(F)}{\mathbb{P}(D^c)} = \frac{0{,}99 \cdot 0{,}60}{1 - 0{,}026} = \frac{0{,}594}{0{,}974} = \frac{594}{974} = \mathbf{\frac{297}{487}} \approx 61{,}0\,\%. \]
    </div>
  </div>
</div>

<!-- ==================== ★ AUFGABE (DAS ZIEGENPROBLEM) ==================== -->
<div class="aufgabe-card" id="auf-star9">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-f">★ Bonus · Teil B</span>
      <div class="aufgabe-title">★ Aufgabe — Das Ziegenproblem (Monty-Hall-Paradoxon mit Moderator-Parameter \(q\))</div>
    </div>
    <span class="page-ref">Blatt 9 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Üç kapının arkasında iki keçi ve bir araba vardır. Araba eşit olasılıkla üç kapıdan herhangi birinin arkasındadır. Yarışmacı kazanan kapıyı bilmeden bir kapı seçer. Sunucu kazanan kapıyı bilmektedir ve diğer iki kapıdan arkasında <strong>keçi</strong> bulunan birini açar. Ardından yarışmacı ya ilk seçiminde kalabilir ("bleiben") ya da kapalı kalan diğer kapıya geçebilir ("wechseln").<br>
    <strong>(a)</strong> "Kalmak" ve "değiştirmek" stratejilerinin kazanma olasılıklarını hesaplayınız.<br>
    <strong>(b)</strong> Yarışmacı 1. kapıyı seçmiştir ve sunucu 2. kapıyı açar. Araba 1. kapıdaysa sunucunun 2. kapıyı açma olasılığı \(q \in [0, 1]\) olsun. Arabanın 3. kapıda olmasının koşullu olasılığını belirleyiniz. \(q = 1/2\) için ne çıkar? \(q\)'yu bilmeden hangi kesin ifade söylenebilir?</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 198" width="640" height="198" role="img" aria-label="Ziegenproblem Bayes ağacı ve 1/(1+q) eğrisi">
      <!-- Tree on left -->
      <rect x="14" y="14" width="318" height="170" rx="11" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="173" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Aday Kapı 1'i Seçti — Sunucu Kapı 2'yi Açar (M₂)</text>
      <circle cx="52" cy="106" r="5" fill="var(--rwth-blue)" />
      <!-- Branch A1 -->
      <line x1="57" y1="104" x2="145" y2="62" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="95" y="74" font-size="10.5" font-weight="700" fill="var(--text-muted)">1/3</text>
      <text x="150" y="65" font-size="10.8" font-weight="800" fill="var(--rwth-blue)">A₁ (Kapı 1)</text>
      <line x1="216" y1="62" x2="262" y2="62" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="238" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">q</text>
      <text x="268" y="65" font-size="10.5" font-weight="800" fill="var(--accent-amber)">M₂: q/3</text>
      <!-- Branch A2 -->
      <line x1="57" y1="106" x2="145" y2="106" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="3,3" />
      <text x="95" y="102" font-size="10.5" font-weight="700" fill="var(--text-muted)">1/3</text>
      <text x="150" y="110" font-size="10.8" font-weight="800" fill="var(--accent-red)">A₂ (Kapı 2)</text>
      <line x1="216" y1="106" x2="262" y2="106" stroke="var(--accent-red)" stroke-width="1.5" stroke-dasharray="3,3" />
      <text x="238" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">0</text>
      <text x="268" y="110" font-size="10.5" font-weight="700" fill="var(--accent-red)">M₂: 0</text>
      <!-- Branch A3 -->
      <line x1="57" y1="108" x2="145" y2="150" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="95" y="142" font-size="10.5" font-weight="700" fill="var(--text-muted)">1/3</text>
      <text x="150" y="154" font-size="10.8" font-weight="800" fill="var(--accent-green)">A₃ (Kapı 3)</text>
      <line x1="216" y1="150" x2="262" y2="150" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="238" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">1</text>
      <text x="268" y="154" font-size="10.5" font-weight="800" fill="var(--accent-green)">M₂: 1/3</text>

      <!-- Right: 1/(1+q) curve -->
      <rect x="346" y="14" width="280" height="170" rx="11" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="486" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">P(A₃ | M₂) = 1 / (1 + q) ∈ [1/2, 1]</text>
      <line x1="386" y1="152" x2="600" y2="152" stroke="var(--text)" stroke-width="1.3" />
      <line x1="386" y1="48" x2="386" y2="152" stroke="var(--text)" stroke-width="1.3" />
      <!-- y=1 at 52, y=0.5 at 102, y=0 at 152; x=0 at 386, x=1 at 586 -->
      <line x1="386" y1="102" x2="586" y2="102" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="4,3" />
      <polyline points="386,52 406,61.1 426,68.7 446,75.1 466,80.6 486,85.3 506,89.5 526,93.2 546,96.4 566,99.4 586,102" fill="none" stroke="var(--accent-green)" stroke-width="2.8" />
      <circle cx="486" cy="85.3" r="4.8" fill="var(--rwth-blue)" />
      <text x="494" y="80" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">q=½ ⇒ 2/3</text>
      <text x="380" y="56" text-anchor="end" font-size="10" fill="var(--text)">1</text>
      <text x="380" y="106" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-red)">1/2</text>
      <text x="386" y="167" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="486" y="167" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">q = 0.5</text>
      <text x="586" y="167" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Strateji Analizi — Kalmak (1/3) vs Değiştirmek (2/3)">
      Genelliği bozmaksızın yarışmacının ilk başta 1. kapıyı seçtiğini varsayalım (simetriden sonuç seçilen kapıdan bağımsızdır):
      <ul>
        <li><strong>"Kalmak" (bleiben) stratejisi:</strong> Yarışmacı ancak ve ancak ilk seçtiği kapının arkasında araba varsa kazanır:
          \[ \mathbb{P}(\text{Kazan} \mid \text{kal}) = \mathbb{P}(A_1) = \mathbf{\frac{1}{3}}. \]
        </li>
        <li><strong>"Değiştirmek" (wechseln) stratejisi:</strong> Yarışmacı ilk başta keçi seçtiyse (\(A_1^c = A_2 \cup A_3\), olasılığı \(\frac{2}{3}\)), sunucu <em>diğer</em> keçinin kapısını açmak <strong>zorundadır</strong>; dolayısıyla kapalı kalan son kapıda kesinlikle araba vardır ve değiştiren %100 kazanır! İlk başta araba seçtiyse (\(A_1\), olasılık \(\frac{1}{3}\)) değiştirince kesinlikle keçi çıkar:
          \[ \mathbb{P}(\text{Kazan} \mid \text{değiştir}) = \mathbb{P}(A_1^c) = 1 - \frac{1}{3} = \mathbf{\frac{2}{3}}! \]
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sunucu rastgele değil, <strong>bilerek keçi açtığı</strong> için iki boş kapıdaki \(\frac{2}{3}\)'lük tüm olasılık kapalı kalan tek diğer kapıya yoğunlaşır!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): Sunucu Davranış Parametresi q ∈ [0,1] İle Bayes Formülü">
      \(A_i := \{\text{Araba } i\text{-inci kapıda}\}\) (\(i=1,2,3\)) ve \(M_2 := \{\text{Sunucu 2. kapıyı açar}\}\) olsun. \(\mathbb{P}(A_1) = \mathbb{P}(A_2) = \mathbb{P}(A_3) = \frac{1}{3}\).<br>
      Sunucunun 2. kapıyı açma koşullu olasılıkları (yarışmacı 1. kapıyı seçtikten sonra):
      <ul>
        <li>\(\mathbb{P}(M_2 \mid A_1) = q\) (verilen parametre: 2 ve 3'te keçi var, sunucu \(q\) olasılıkla 2'yi seçer).</li>
        <li>\(\mathbb{P}(M_2 \mid A_2) = 0\) (araba 2'deyse sunucu asla 2'yi açamaz!).</li>
        <li>\(\mathbb{P}(M_2 \mid A_3) = 1\) (araba 3'teyse sunucunun açabileceği tek keçi kapısı 2'dir — mecburen 2'yi açar!).</li>
      </ul>
      Toplam Olasılık Yasası (Satz 9.14) ile \(M_2\) olasılığı:
      \[ \mathbb{P}(M_2) = \mathbb{P}(M_2 \mid A_1)\mathbb{P}(A_1) + \mathbb{P}(M_2 \mid A_2)\mathbb{P}(A_2) + \mathbb{P}(M_2 \mid A_3)\mathbb{P}(A_3) = q\cdot\frac{1}{3} + 0\cdot\frac{1}{3} + 1\cdot\frac{1}{3} = \frac{1 + q}{3}. \]
      (\(q \ge 0 \implies \frac{1+q}{3} \ge \frac{1}{3} > 0\), payda daima pozitif!) Şimdi Bayes formülüyle arabanın 3. kapıda olma olasılığı:
      \[ \boxed{\mathbb{P}(A_3 \mid M_2) = \frac{\mathbb{P}(M_2 \mid A_3)\,\mathbb{P}(A_3)}{\mathbb{P}(M_2)} = \frac{1 \cdot \frac{1}{3}}{\frac{1 + q}{3}} = \frac{1}{1 + q}!} \]
      • <strong>\(q = \frac{1}{2}\) (Simetrik/adil sunucu) için:</strong> \(\mathbb{P}(A_3 \mid M_2) = \dfrac{1}{1 + 1/2} = \mathbf{\dfrac{2}{3}}\) — (a) şıkkıyla tam eşleşir!<br>
      • <strong>\(q\)'yu bilmeden söylenebilecek kesin yargı:</strong> \(q \in [0, 1] \implies 1 + q \in [1, 2]\), dolayısıyla:
      \[ \boxed{\frac{1}{2} \le \mathbb{P}(A_3 \mid M_2) = \frac{1}{1 + q} \le 1 \qquad \forall q \in [0, 1]!} \]
      Yani sunucunun psikolojisini (\(q\)'yu) hiç bilmesek bile, <strong>değiştirmek asla kalmaktan daha kötü değildir</strong> (en kötü durumda \(q=1\)'de \(\frac{1}{2} = \frac{1}{2}\) eşit; \(q < 1\) olan her durumda değiştirmek kesinlikle daha avantajlıdır; hatta \(q = 0\) ise değiştirmek %100 garantili kazandırır!).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İnsanların Monty Hall probleminde neden "kalan iki kapı 50-50 değil mi?" yanılgısına düştüğünü \(q=1\) uç örneği mükemmel açıklar: eğer sunucu her fırsatta <em>sadece</em> Kapı 2'yi açmayı tercih ediyorsa (\(q=1\)) gerçekten \(\frac{1}{2}\) olur; ama Kapı 3'ü açtığı nadir günlerde araba %100 Kapı 2'de çıkar, böylece genel ortalama yine \(\frac{2}{3}\)'tür!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Genel kazanma olasılığını \(M_2\) ve \(M_3\) dallarının ağırlıklı ortalamasıyla kontrol edelim (\(\mathbb{P}(M_3) = \frac{2-q}{3}\) ve \(\mathbb{P}(A_2\mid M_3) = \frac{1}{2-q}\)):
    \(\mathbb{P}(\text{değiştir kazan}) = \mathbb{P}(A_3\mid M_2)\mathbb{P}(M_2) + \mathbb{P}(A_2\mid M_3)\mathbb{P}(M_3) = \frac{1}{1+q}\cdot\frac{1+q}{3} + \frac{1}{2-q}\cdot\frac{2-q}{3} = \frac{1}{3} + \frac{1}{3} = \mathbf{\frac{2}{3}}\) — \(q\)'dan tamamen bağımsız!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Parametreli Bayes &amp; Duyarlılık Analizi</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Olasılık ağacında sunucu/gözlemci davranışını ayrı koşullu olasılık \(\mathbb{P}(M \mid A_i)\) olarak modelle (imkânsız dallar \(= 0\), zorunlu dallar \(= 1\)).</li>
      <li>Bayes sonucunu \(q\)'nun fonksiyonu olarak yaz ve \(q \in [0, 1]\) uç noktalarını koyarak parametre-bağımsız eşitsizlik çıkar!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (★ Ziegenproblem Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(N = 4\) kapılı (3 keçi, 1 araba) oyunda yarışmacı Kapı 1'i seçer; sunucu diğer 3 kapıdan <strong>bir</strong> keçi kapısı (Kapı 2) açar ve yarışmacı kalan diğer iki kapalı kapıdan (3 veya 4) birine rastgele geçer. Değiştirerek kazanma olasılığı kaçtır? (Kalmaktan büyük mü?)</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: İlk Seçim</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Kalan 2 Kapı</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Çarpım</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">İlk kapıda araba olma olasılığı \(\frac{1}{4}\); diğer 3 kapıda (keçi seçmiş olma) olasılığı \(\frac{3}{4}\).</div>
    <div class="hint-panel" data-hint-panel="2">İlk seçimde keçi varsa (\(\frac{3}{4}\)), sunucu 1 keçi eler, geriye kalan 2 kapalı kapıdan birinde araba vardır \(\implies\) rastgele birini seçince tutturma şansı \(\frac{1}{2}\)!</div>
    <div class="hint-panel" data-hint-panel="3">\(\frac{3}{4}\cdot\frac{1}{2} = \frac{3}{8} > \frac{1}{4} = \frac{2}{8}\) — hâlâ değiştirmek daha avantajlı!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      Kalarak kazanma: \(\frac{1}{4} = \frac{2}{8}\). Değiştirerek kazanma: ilk başta keçi seçme (\(\frac{3}{4}\)) \(\times\) kalan 2 kapalı kapıdan arabayı tutturma (\(\frac{1}{2}\)) \(= \mathbf{\frac{3}{8}}\)! Genel \(N\) kapıda sunucu \(1\) kapı açarsa değiştirme şansı \(\frac{N-1}{N(N-2)} > \frac{1}{N}\) daima kalmaktan büyüktür!
    </div>
  </div>
</div>

<div style="text-align:right;margin-top:18px">
  <button class="done-toggle" data-done="sec-huk-b9" type="button">☐ Übungsblatt 9 Tamamlandı İşaretle</button>
</div>
`;
