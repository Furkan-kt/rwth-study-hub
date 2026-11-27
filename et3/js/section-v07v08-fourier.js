window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET3 V06B-V07A: FOURIER-REIHEN, ORTHOGONALITÄT, PARSEVAL, GIBBS & LTI
   (V06 Teil 2 Folie 33 - 55 + V07 Folie 2 - 26)
   ============================================================================ */
window.SECTIONS['sec-et3-v06v07-fourier-series'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">〰️ V06 F.33–55 &amp; V07 F.2–26</span>
    <span class="hero-tag">📊 Fourier-Reihen &amp; Parseval</span>
    <span class="hero-tag">🧪 Lab 7: Gibbs-Phänomen</span>
  </div>
  <h1>V06B–V07A — Fourier-Reihen, Ortogonalite, Parseval &amp; Gibbs Fenomeni</h1>
  <p>Periyodik sinyallerin frekans spektrumu: LTI özfonksiyonları olarak harmonik kompleks üsteller, gerçel sinyallerin 3 eşdeğer yazımı, ortogonalite ispatı, dikdörtgen dalga spektrumu, Parseval güç teoremi, Gibbs taşması ve RC filtresinde faz etkisi.</p>
</div>

<!-- 1. PERIODISCHE EIGENFUNKTIONEN & FOURIER-REIHE (V06 F.34-39, V07 F.2-3) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Periyodik Özfonksiyonlar &amp; Fourier Serisi Gelişimi</div>
    </div>
    <span class="slide-badge">V06 F.34–39 • V07 F.2–3 • (3.1)–(3.7)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Laplace değişkeni \(p = \sigma + j2\pi f\) üzerinde sönümleme kısmını \(\sigma = 0\) seçersek, zamanda sonsuza dek dönen saf <span class="de-term" data-tr="Periyodik özfonksiyon: LTI sistemden frekansı değişmeden yalnızca genlik ve fazı ölçeklenerek çıkan e^(j2πft) dalgası.">periodische Eigenfunktion</span> (periyodik özfonksiyon) \(s_E(t) = e^{j2\pi f t}\) elde edilir! \(T\) periyoduna sahip her sinyal, temel frekans \(F = 1/T\)'nin tam sayı katları \(f_k = kF = k/T\) olan harmonik özfonksiyonların toplamıdır.</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Fourier Transfer Fonksiyonu <span class="badge">(3.1)–(3.4)</span></h4>
      \[ s_E(t) = e^{j2\pi f t} = \cos(2\pi f t) + j\sin(2\pi f t) \]
      \[ g(t) = s_E(t) * h(t) = e^{j2\pi f t}\int_{-\infty}^{\infty} h(\tau)e^{-j2\pi f\tau}\,d\tau = H(f)\cdot s_E(t) \]
      \[ H(f) = \int_{-\infty}^{\infty} h(t)e^{-j2\pi f t}\,dt = \left.H(p)\right|_{p=j2\pi f\;(\sigma=0)} \quad \text{(3.3)} \]
      <p><strong>Seri Bağlantı (3.4):</strong> Geri beslemesiz seri bağlamada \(h_1(t) * h_2(t) \implies H_1(f)\cdot H_2(f) = H(f)\).</p>
    </div>

    <div class="formula-card">
      <h4>Fourier Serisi Sentezi <span class="badge">(3.5)–(3.7)</span></h4>
      \[ s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k)\, e^{j2\pi f_k t}, \qquad g_p(t) = \sum_{k=-\infty}^{\infty} S_p(k)H(f_k)\, e^{j2\pi f_k t} \]
      <p><span class="de-term" data-tr="Temel frekans F = 1/T; periyodik sinyalin en küçük pozitif frekans adımı.">Grundfrequenz</span> \(F = \frac{1}{T}\) ve <span class="de-term" data-tr="Temel frekansın tam sayı katları f_k = k·F = k/T.">harmonische Frequenzen</span> \(f_k = kF = \frac{k}{T}\) (\(k,n \in \mathbb{Z}\)):</p>
      \[ e^{j2\pi \frac{k}{T}(t + nT)} = e^{j2\pi \frac{k}{T}t}\cdot \underbrace{e^{j2\pi k n}}_{= 1} \implies s_p(t) = s_p(t + nT) \]
    </div>
  </div>

  <h3>V06 F.37–39 Örneği: 7 Özfonksiyonun Süperpozisyonu (\(T = F = 1\))</h3>
  <p>\(S_p(0) = 1\), \(S_p(\pm 1) = \frac{1}{4}\), \(S_p(\pm 2) = \frac{1}{2}\), \(S_p(\pm 3) = \frac{1}{3}\) katsayıları ile \(\frac{e^{jx} + e^{-jx}}{2} = \cos(x)\) kullanarak sinyali açalım:</p>
  <div class="formula-card">
    \[ s_p(t) = \sum_{k=-3}^{3} S_p(k)e^{j2\pi kt} = 1 + \frac{1}{4}(e^{j2\pi t} + e^{-j2\pi t}) + \frac{1}{2}(e^{j4\pi t} + e^{-j4\pi t}) + \frac{1}{3}(e^{j6\pi t} + e^{-j6\pi t}) \]
    \[ = \underbrace{1}_{s_0(t)\text{ Gleichanteil}} + \underbrace{\frac{1}{2}\cos(2\pi t)}_{s_1(t)} + \underbrace{\cos(4\pi t)}_{s_2(t)} + \underbrace{\frac{2}{3}\cos(6\pi t)}_{s_3(t)} \]
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 185" width="680" height="185" aria-label="V06 F.37-39 7 özfonksiyon süperpozisyonu ve tepe değeri 3 1/6">
      <!-- Left: Components -->
      <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Bileşenler: s₀=1, s₁=½cos(2πt), s₂=cos(4πt), s₃=⅔cos(6πt)</text>
      <line x1="25" y1="125" x2="310" y2="125" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="165" y1="30" x2="165" y2="162" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Gleichanteil s0 = 1 -->
      <line x1="35" y1="88" x2="295" y2="88" stroke="var(--text-muted)" stroke-width="1.8" stroke-dasharray="5,4" />
      <text x="300" y="92" font-size="10" fill="var(--text-muted)">s₀=1</text>
      <!-- s0 + s1 = 1 + 0.5 cos(2πt), range [0.5, 1.5] -->
      <path d="M 45 106 Q 75 106, 105 88 Q 135 70, 165 70 Q 195 70, 225 88 Q 255 106, 285 106" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <!-- s2 = cos(4πt) -->
      <path d="M 45 88 C 60 88, 70 158, 85 158 C 100 158, 110 88, 125 88 C 140 88, 150 88, 165 88 C 180 88, 190 158, 205 158 C 220 158, 230 88, 245 88 C 260 88, 270 88, 285 88" fill="none" stroke="var(--accent-amber)" stroke-width="1.5" opacity="0.65" />
      <text x="165" y="175" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">t ∈ [-1, 1] (T = 1)</text>

      <!-- Divider -->
      <line x1="340" y1="14" x2="340" y2="175" stroke="var(--border)" />

      <!-- Right: Total sum sp(t) with peak 3 1/6 at t=0, ±1 -->
      <text x="510" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">Toplam s_p(t) (t=0 da Tepe = 1 + ½ + 1 + ⅔ = 3⅙)</text>
      <line x1="365" y1="138" x2="655" y2="138" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="510" y1="28" x2="510" y2="162" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Peak marker 3 1/6 -->
      <line x1="370" y1="42" x2="650" y2="42" stroke="var(--border)" stroke-dasharray="4,4" />
      <text x="502" y="45" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-green)">3⅙</text>
      <!-- Total periodic waveform -->
      <path d="M 380 42 C 392 42, 400 148, 412 148 C 424 148, 434 102, 445 102 C 456 102, 466 154, 478 148 C 490 142, 498 42, 510 42 C 522 42, 530 142, 542 148 C 554 154, 564 102, 575 102 C 586 102, 596 148, 608 148 C 620 148, 628 42, 640 42" fill="none" stroke="var(--accent-green)" stroke-width="2.8" />
      <circle cx="510" cy="42" r="3.8" fill="var(--accent-green)" />
      <circle cx="380" cy="42" r="3.5" fill="var(--accent-green)" />
      <circle cx="640" cy="42" r="3.5" fill="var(--accent-green)" />
      <text x="380" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">-1</text>
      <text x="510" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="640" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">+1</text>
    </svg>
  </div>
</div>

<!-- 2. REELLWERTIGE PERIODISCHE SIGNALE — 3 DARSTELLUNGEN (3.9-3.13, 2.14) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Gerçel Periyodik Sinyallerin 3 Eşdeğer Gösterimi</div>
    </div>
    <span class="slide-badge">V06 F.40–42 • V07 F.4–6 • (3.9)–(3.13), (2.14)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Sinyalimiz gerçel ise (\(s_p(t) = s_p^*(t)\)), karmaşık düzlemde \(+k\) ve \(-k\) harmonik vektörleri birbirinin eşleniği olmalıdır (<span class="de-term" data-tr="Gerçel sinyallerde negatif ve pozitif frekans katsayılarının eşlenik olması: S_p(-k) = S_p*(k).">konjugiert-komplexe Symmetrie</span>). Böylece sanal kısımlar her zaman sıfırlanır ve toplam 3 biçimde yazılabilir: kompleks toplam, genlik-fazlı kosinüs ve \(a_k, b_k\) reel serisi!</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Gösterim 1 (3.9)–(3.10): Eşlenik Simetri &amp; Reel Kısım Toplamı">
      <p>\(s_p(t) = s_p^*(t) = \sum_{k=-\infty}^{\infty} S_p^*(k)e^{-j2\pi kFt} = \sum_{k=-\infty}^{\infty} S_p^*(-k)e^{j2\pi kFt}\) olduğundan \(S_p(-k) = S_p^*(k)\) zorunludur! \(z + z^* = 2\operatorname{Re}\{z\}\) özdeşliği ile:</p>
      \[ s_p(t) = S_p(0) + \sum_{k=1}^{\infty}\Bigl[S_p(k)e^{j2\pi kFt} + S_p^*(k)e^{-j2\pi kFt}\Bigr] = S_p(0) + \sum_{k=1}^{\infty} 2\operatorname{Re}\bigl\{S_p(k)\,e^{j2\pi kFt}\bigr\} \]
    </div>

    <div class="step-item" data-step-title="Gösterim 2 (3.12)–(3.13): Genlik |S_p(k)| &amp; 4-Kadranlı Faz φ_p(k)">
      <p>\(S_p(k) = |S_p(k)|e^{j\varphi_p(k)}\) yazıp \(|S_p(k)| = \sqrt{\operatorname{Re}\{S_p(k)\}^2 + \operatorname{Im}\{S_p(k)\}^2} = \sqrt{S_p(k)S_p^*(k)}\) alırsak:</p>
      \[ \varphi_p(k) = \operatorname{arctan2}\bigl(\operatorname{Re}\{S_p(k)\},\, \operatorname{Im}\{S_p(k)\}\bigr) = \arctan\left(\frac{\operatorname{Im}\{S_p(k)\}}{\operatorname{Re}\{S_p(k)\}}\right) \pm \kappa(k)\cdot \pi, \quad \kappa(k) = \begin{cases} 0, & \operatorname{Re}\{S_p(k)\} \ge 0 \\ 1, & \operatorname{Re}\{S_p(k)\} < 0 \end{cases} \]
      \[ \implies s_p(t) = S_p(0) + 2\sum_{k=1}^{\infty} |S_p(k)| \cdot \cos\bigl(2\pi kFt + \varphi_p(k)\bigr) \]
    </div>

    <div class="step-item" data-step-title="Gösterim 3 (2.14): Gerçel &amp; Sanal Kısım (a_k, b_k) — İŞARET DİKKAT!">
      <p>\(S_p(k) = \operatorname{Re}\{S_p(k)\} + j\operatorname{Im}\{S_p(k)\}\) ifadesini açıp \(\cos x = \frac{e^{jx}+e^{-jx}}{2}\) ve \(j(e^{jx}-e^{-jx}) = -2\sin x\) koyarsak:</p>
      \[ s_p(t) = S_p(0) + \sum_{k=1}^{\infty} \Bigl[\operatorname{Re}\{S_p(k)\}\bigl(e^{j2\pi kFt}+e^{-j2\pi kFt}\bigr) + j\operatorname{Im}\{S_p(k)\}\bigl(e^{j2\pi kFt}-e^{-j2\pi kFt}\bigr)\Bigr] \]
      \[ = S_p(0) + 2\sum_{k=1}^{\infty}\Bigl[\underbrace{\operatorname{Re}\{S_p(k)\}}_{\text{a.k.a. }a_k/2}\cos(2\pi kFt) - \underbrace{\operatorname{Im}\{S_p(k)\}}_{\text{a.k.a. } -b_k/2}\sin(2\pi kFt)\Bigr] \]
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Klasik Tuzak: \(b_k = -2\operatorname{Im}\{S_p(k)\}\) Eksi İşareti!</div>
    <p>Reel Fourier serisi \(s_p(t) = \frac{a_0}{2} + \sum_{k=1}^{\infty}[a_k\cos(2\pi kFt) + b_k\sin(2\pi kFt)]\) ile karşılaştırınca \(a_k = 2\operatorname{Re}\{S_p(k)\}\) iken, <strong>\(b_k = -2\operatorname{Im}\{S_p(k)\}\)</strong> (eksi işaretli!) çıkar. Örneğin \(S_p(+1) = -j/2\) ise \(\operatorname{Im}\{S_p(1)\} = -1/2\), dolayısıyla \(b_1 = -2(-1/2) = +1\), yani \(+\sin(2\pi Ft)\) elde edilir!</p>
  </div>

  <div class="casio-tip">
    <div class="casio-title">🧮 Casio fx-991ES Plus 2nd Ed. — Karmaşık \(S_p(k)\) Genlik &amp; 4-Kadran Faz</div>
    <p>\(\operatorname{Re}\{S_p(k)\} < 0\) olduğunda düz <code>atan(Im/Re)</code> seni II./III. kadranda \(180^\circ\) (\(\pi\)) yanıltır! Casio'da doğrudan <code>Pol(Re, Im)</code> (<span class="key shift">SHIFT</span> <span class="key">+</span>) veya CMPLX <code>r∠θ</code> dönüşümünü kullan!
    <button class="btn-mini" type="button" onclick="openCasioScenario(1)">🧮 Casio'da Canlı Gör</button></p>
  </div>
</div>

<!-- 3. ORTHOGONALITÄTSBEWEIS & 2 KLASSISCHE BEISPIELE (3.15-3.28) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Ortogonalite İspatı &amp; İki Klasik Sınav Örneği</div>
    </div>
    <span class="slide-badge">V06 F.43–48 • V07 F.7–12 • (3.15)–(3.28)</span>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Ortogonalite İspatı (3.15)–(3.20): S_p(k) Nasıl Bulunur?">
      <p>\(s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k)e^{j2\pi kFt}\) her iki yanını \(e^{-j2\pi nFt}\) ile çarpıp bir periyot \([0, T]\) üzerinden integre edelim:</p>
      \[ \int_0^T s_p(t)e^{-j2\pi nFt}\,dt = \sum_{k=-\infty}^{\infty} S_p(k)\int_0^T e^{j2\pi (k-n)Ft}\,dt \]
      <ul>
        <li><strong>\(k = n\) durumu:</strong> \(\int_0^T e^{0}\,dt = \int_0^T 1\,dt = \mathbf{T}\).</li>
        <li><strong>\(k \ne n\) durumu (\(F \cdot T = 1\)):</strong>
          \[ \int_0^T e^{j2\pi(k-n)Ft}\,dt = \left[\frac{e^{j2\pi(k-n)Ft}}{j2\pi F(k-n)}\right]_0^T = \frac{1}{j2\pi F(k-n)}\Bigl(\underbrace{e^{j(k-n)2\pi}}_{=1} - 1\Bigr) = \mathbf{0} \]
        </li>
      </ul>
      <p>Toplamda yalnızca \(k=n\) terimi hayatta kalır! \(n \to k\) yeniden adlandırırsak analiz formülü çıkar (keyfi başlangıç \(t_1\) ile):</p>
      \[ S_p(k) = \frac{1}{T}\int_{t_1}^{t_1+T} s_p(t)\, e^{-j2\pi kFt}\,dt, \qquad s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k)e^{j2\pi kFt} \]
    </div>

    <div class="step-item" data-step-title="Örnek 1 (3.23)–(3.24): Sinüsoidlerde İntegralsiz Katsayı Karşılaştırması">
      <p>İntegral almak yerine, sonlu sayıdaki sinüs/kosinüsü Euler ile doğrudan aç:</p>
      \[ s_p(t) = 1 + \sin(2\pi Ft) + 2\cos(2\pi Ft) + \cos\bigl(4\pi Ft + \pi/4\bigr) \]
      \[ = 1 + \frac{1}{2j}\bigl(e^{j2\pi Ft} - e^{-j2\pi Ft}\bigr) + \bigl(e^{j2\pi Ft} + e^{-j2\pi Ft}\bigr) + \frac{1}{2}\Bigl(e^{j(4\pi Ft + \pi/4)} + e^{-j(4\pi Ft + \pi/4)}\Bigr) \]
      \[ = 1 + \left(1 + \frac{1}{2j}\right)e^{j2\pi Ft} + \left(1 - \frac{1}{2j}\right)e^{-j2\pi Ft} + \frac{e^{j\pi/4}}{2}e^{j4\pi Ft} + \frac{e^{-j\pi/4}}{2}e^{-j4\pi Ft} \]
      <p>Terimleri karşılaştırarak (\(\frac{1}{j} = -j\) ve \(e^{\pm j\pi/4} = \frac{\sqrt{2}}{2}(1 \pm j)\)):</p>
      \[ S_p(0) = 1, \quad S_p(+1) = 1 - \frac{1}{2}j, \quad S_p(-1) = 1 + \frac{1}{2}j, \quad S_p(+2) = \frac{\sqrt{2}}{4}(1+j), \quad S_p(-2) = \frac{\sqrt{2}}{4}(1-j), \quad S_p(k)=0\;\;(|k| > 2) \]
    </div>

    <div class="step-item" data-step-title="Örnek 2 (3.25)–(3.28): Periyodik Dikdörtgen Dalga (Periodische Rechteckfunktion)">
      <p>Bir periyotta \(s_{p,1}(t) = \operatorname{rect}\left(\frac{t}{2T_1}\right)\) (\(T_1 \le T/2\)) olsun, yani \(s_p(t) = \operatorname{rect}\left(\frac{t}{2T_1}\right) * \sum_{n=-\infty}^{\infty}\delta(t - nT)\):</p>
      <ul>
        <li><strong>DC Bileşeni (\(k = 0\)):</strong> \(S_p(0) = \frac{1}{T}\int_{-T_1}^{T_1} 1\,dt = \mathbf{\frac{2T_1}{T}}\) (darbe doluluk oranı / Duty Cycle!).</li>
        <li><strong>Harmonikler (\(k \ne 0\)):</strong>
          \[ S_p(k) = \frac{1}{T}\int_{-T_1}^{T_1} e^{-j2\pi kFt}\,dt = -\left.\frac{1}{j2\pi kFT}e^{-j2\pi kFt}\right|_{-T_1}^{T_1} = \frac{2}{2\pi kFT}\cdot \frac{e^{j2\pi kFT_1} - e^{-j2\pi kFT_1}}{2j} \]
          \[ = \frac{2\sin(2\pi kFT_1)}{2\pi kFT} = \mathbf{\frac{\sin\bigl(\pi k \cdot \frac{2T_1}{T}\bigr)}{\pi k}} \qquad (F\cdot T = 1,\; k \ne 0) \]
        </li>
        <li><strong>Özel durum \(T_1 = T/4\) (50% Doluluk):</strong> \(S_p(0) = \frac{1}{2}\) ve \(S_p(k \ne 0) = \frac{\sin(k\pi/2)}{k\pi}\) (tüm çift harmonikler \(k=\pm 2, \pm 4, \dots\) SIFIR olur!).</li>
      </ul>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 215" width="700" height="215" aria-label="V07 F.12 / V08 F.38 Darbe genişliği T1 daraldıkça spektrumun genişlemesi">
      <!-- Left: Time domain narrowing -->
      <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Zaman Alanı: Darbe Daralıyor (T₁ = T/4 → T/8 → T/16)</text>
      <!-- Row 1: T/4 -->
      <text x="16" y="54" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">T₁=T/4</text>
      <line x1="65" y1="68" x2="315" y2="68" stroke="var(--text-muted)" stroke-width="1" />
      <polyline points="68,68 95,68 95,40 135,40 135,68 170,68 170,40 210,40 210,68 245,68 245,40 285,40 285,68 312,68" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <!-- Row 2: T/8 -->
      <text x="16" y="114" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">T₁=T/8</text>
      <line x1="65" y1="128" x2="315" y2="128" stroke="var(--text-muted)" stroke-width="1" />
      <polyline points="68,128 105,128 105,100 125,100 125,128 180,128 180,100 200,100 200,128 255,128 255,100 275,100 275,128 312,128" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <!-- Row 3: T/16 -->
      <text x="16" y="174" font-size="10.5" font-weight="700" fill="var(--accent-amber)">T₁=T/16</text>
      <line x1="65" y1="188" x2="315" y2="188" stroke="var(--text-muted)" stroke-width="1" />
      <polyline points="68,188 110,188 110,160 120,160 120,188 185,188 185,160 195,160 195,188 260,188 260,160 270,160 270,188 312,188" fill="none" stroke="var(--accent-amber)" stroke-width="2.2" />

      <!-- Divider -->
      <line x1="340" y1="14" x2="340" y2="205" stroke="var(--border)" />

      <!-- Right: Frequency spectrum widening with si envelope -->
      <text x="520" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">Frekans Alanı: Spektrum Genişliyor! (S_p(k) &amp; si Zarfı)</text>
      <!-- Row 1: T/4 -> peak 1/2, zeros at ±2 -->
      <line x1="365" y1="68" x2="675" y2="68" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="520" y1="30" x2="520" y2="75" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 380 68 Q 425 60, 455 74 Q 475 78, 490 68 Q 505 32, 520 32 Q 535 32, 550 68 Q 565 78, 585 74 Q 615 60, 660 68" fill="none" stroke="var(--accent-green)" stroke-width="1.6" stroke-dasharray="3,2" />
      <line x1="520" y1="68" x2="520" y2="32" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <line x1="505" y1="68" x2="505" y2="44" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <line x1="535" y1="68" x2="535" y2="44" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="665" y="54" text-anchor="end" font-size="10" font-weight="700" fill="var(--rwth-blue)">S_p(0)=½, ilk sıfır k=±2</text>

      <!-- Row 2: T/8 -> peak 1/4, zeros at ±4 -->
      <line x1="365" y1="128" x2="675" y2="128" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="520" y1="94" x2="520" y2="135" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 380 128 Q 410 135, 445 128 Q 485 100, 520 100 Q 555 100, 595 128 Q 630 135, 660 128" fill="none" stroke="var(--accent-green)" stroke-width="1.6" stroke-dasharray="3,2" />
      <line x1="520" y1="128" x2="520" y2="100" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <line x1="502" y1="128" x2="502" y2="104" stroke="var(--accent-cyan)" stroke-width="2" />
      <line x1="538" y1="128" x2="538" y2="104" stroke="var(--accent-cyan)" stroke-width="2" />
      <line x1="484" y1="128" x2="484" y2="112" stroke="var(--accent-cyan)" stroke-width="2" />
      <line x1="556" y1="128" x2="556" y2="112" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="665" y="112" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-cyan)">S_p(0)=¼, ilk sıfır k=±4</text>

      <!-- Row 3: T/16 -> peak 1/8, zeros at ±8 -->
      <line x1="365" y1="188" x2="675" y2="188" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="520" y1="158" x2="520" y2="195" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 380 188 Q 450 168, 520 168 Q 590 168, 660 188" fill="none" stroke="var(--accent-green)" stroke-width="1.6" stroke-dasharray="3,2" />
      <line x1="520" y1="188" x2="520" y2="168" stroke="var(--accent-amber)" stroke-width="2.4" />
      <line x1="498" y1="188" x2="498" y2="170" stroke="var(--accent-amber)" stroke-width="1.8" />
      <line x1="542" y1="188" x2="542" y2="170" stroke="var(--accent-amber)" stroke-width="1.8" />
      <line x1="476" y1="188" x2="476" y2="173" stroke="var(--accent-amber)" stroke-width="1.8" />
      <line x1="564" y1="188" x2="564" y2="173" stroke="var(--accent-amber)" stroke-width="1.8" />
      <text x="665" y="172" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-amber)">S_p(0)=⅛, ilk sıfır k=±8</text>
    </svg>
  </div>
</div>

<!-- 4. PARSEVAL, APPROXIMATIONSFEHLER & GIBBS (V06 F.49-55, V07 F.13-18) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Parseval Teoremi, Yaklaşım Hatası &amp; Gibbs Fenomeni</div>
    </div>
    <span class="slide-badge">V06 F.49–55 • V07 F.13–18 • (3.29)–(3.34)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p><span class="de-term" data-tr="Sinyalin zamandaki ortalama gücü ile tüm harmonik katsayılarının karesel toplamının eşitliği.">Parseval-Theorem</span>, enerjinin korunumunun frekans karşılığıdır: Bir direnç üzerindeki ortalama elektrik gücünü ister zamandan \(\int |u_p(t)|^2 dt\) ile hesapla, ister her frekans bileşeninin gücünü \(\sum |U_p(k)|^2\) diye topla — ikisi birebir aynı çıkar! Dikdörtgen gibi keskin sıçramalı bir sinyali sonlu harmonikle yaklaştırdığında sıçrama kenarlarında <span class="de-term" data-tr="Süreksizlik noktalarında harmonik sayısı N→∞ gitse bile sönmeyen ~%9'luk taşma kulakçığı.">Gibbs-Phänomen</span> oluşur: hata <em>gücü</em> sıfıra iner ama taşma <em>genliği</em> sabit kalır!</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="İspat (3.29): Parseval Teoremi (Çift Toplam &amp; Ortogonalite)">
      \[ L_s = \frac{1}{T}\int_0^T |s_p(t)|^2\,dt = \frac{1}{T}\int_0^T s_p(t)\cdot s_p^*(t)\,dt = \frac{1}{T}\int_0^T \left(\sum_{k=-\infty}^{\infty} S_p(k)e^{j2\pi kFt}\right)\left(\sum_{l=-\infty}^{\infty} S_p^*(l)e^{-j2\pi lFt}\right)dt \]
      \[ = \frac{1}{T}\sum_{k=-\infty}^{\infty}\sum_{l=-\infty}^{\infty} S_p(k)S_p^*(l)\underbrace{\int_0^T e^{j2\pi(k-l)Ft}\,dt}_{\begin{cases} T, & k=l \\ 0, & k\ne l \end{cases}} = \mathbf{\sum_{k=-\infty}^{\infty} |S_p(k)|^2} \]
      <p><strong>Elektrik Gücü (\(R\) direncinde, \(u(t)\) Volt ise):</strong> \(P_R = \frac{1}{R}\sum_{k=-\infty}^{\infty} |U_p(k)|^2\;\;[\text{VA}]\).</p>
    </div>

    <div class="step-item" data-step-title="Sonlu Kesim (3.30)–(3.34): Yaklaşım Hatası &amp; Gibbs Fenomeni">
      <p>Yalnızca \(|k| \le N\) harmoniklerini alırsak: \(s_{p,N}(t) = \sum_{k=-N}^{N} S_p(k)e^{j2\pi kFt}\) (3.30). Kalan <span class="de-term" data-tr="Sonlu sayıda harmonik kullanıldığında oluşan zaman ve güç hatası.">Approximationsfehler</span> (yaklaşım hatası):</p>
      \[ e_{p,N}(t) = s_p(t) - s_{p,N}(t) = \sum_{k=-\infty}^{-N-1} S_p(k)e^{j2\pi kFt} + \sum_{k=N+1}^{\infty} S_p(k)e^{j2\pi kFt} \qquad \text{(3.31)} \]
      \[ L_{e_{p,N}} = \frac{1}{T}\int_0^T |e_{p,N}(t)|^2\,dt = \sum_{k=N+1}^{\infty}\Bigl(|S_p(k)|^2 + |S_p(-k)|^2\Bigr) \qquad \text{(3.32)} \]
      <p>Sonlu güçlü sinyallerde (\(\frac{1}{T}\int_T |s_p(t)|^2 dt < \infty\), 3.33), \(N \to \infty\) iken hata gücü \(L_{e_{p,\infty}} = 0\) olur (3.34). <strong>Ancak Gibbs Fenomeni:</strong> süreksizliklerdeki taşma kulakçığının genişliği sıfıra sıkışırken <strong>hata genliği (~%8.95) sabit kalır</strong> ve yok olmaz!</p>
    </div>
  </div>

  <div class="casio-tip">
    <div class="casio-title">🧮 Casio fx-991ES Plus 2nd Ed. — Fourier İntegrali &amp; Parseval Kontrolü</div>
    <p>Sınavda bulduğun \(S_p(k)\) katsayılarını veya güç integralini \(\frac{1}{T}\int_0^T |s_p(t)|^2 dt\) Casio'nun sayısal integral tuşu (<span class="key">∫dx</span>) ile saniyeler içinde doğrulayabilirsin!
    <button class="btn-mini" type="button" onclick="openCasioScenario(5)">🧮 Casio'da Canlı Gör</button></p>
  </div>

  <!-- REQUIRED LAB 7 MOUNT -->
  <div id="lab-fourier-gibbs" class="lab-mount"></div>
</div>

<!-- 5. PERIODISCHE SIGNALE IN LTI-SYSTEMEN & PHASENEINFLUSS (V07 F.19-26) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. LTI Sistemlerde Periyodik Sinyaller &amp; Fazın Kritik Etkisi</div>
    </div>
    <span class="slide-badge">V07 • Folie 19–26 • (3.35), (3.46)</span>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="İspat (3.35): Her Harmonik Bağımsız Olarak H(kF) ile Çarpılır">
      <p>\(s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k)e^{j2\pi kFt}\) sinyalini impuls yanıtı \(h(t)\) olan bir LTI sisteme sokarsak:</p>
      \[ g_{p,k}(t) = \bigl[S_p(k)e^{j2\pi kFt}\bigr] * h(t) = \int_{-\infty}^{\infty} h(\tau)\, S_p(k)e^{j2\pi kF(t-\tau)}\,d\tau = e^{j2\pi kFt}S_p(k)\underbrace{\int_{-\infty}^{\infty} h(\tau)e^{-j2\pi kF\tau}\,d\tau}_{H(f = kF)} \]
      \[ \implies g_p(t) = \sum_{k=-\infty}^{\infty} \underbrace{S_p(k)\cdot H(kF)}_{G_p(k)} e^{j2\pi kFt} \implies \mathbf{G_p(k) = S_p(k)\cdot H(kF)} \]
    </div>

    <div class="step-item" data-step-title="RC-Tiefpass Uygulaması (3.46) &amp; 3-Kosinüslü Sinyal (V07 F.20–23)">
      <p>\(h(t) = \frac{1}{RC}e^{-t/(RC)}\varepsilon(t)\) için \(H(f) = \frac{1}{RC}\int_0^\infty e^{-(1/(RC) + j2\pi f)\tau}\,d\tau = \frac{1}{1 + j2\pi fRC}\), \(|H(f)| = \frac{1}{\sqrt{1+(2\pi fRC)^2}}\), \(\varphi_H(f) = -\arctan(2\pi fRC)\).</p>
      <p>Önceki \(s_p(t) = 1 + \frac{1}{2}\cos(\frac{2\pi t}{T}) + \cos(\frac{4\pi t}{T}) + \frac{2}{3}\cos(\frac{6\pi t}{T})\) girişi için çıkış katsayıları:</p>
      \[ G_p(0) = 1, \quad |G_p(1)| = \frac{1}{4\sqrt{1+(2\pi FRC)^2}}, \quad |G_p(2)| = \frac{1}{2\sqrt{1+(4\pi FRC)^2}}, \quad |G_p(3)| = \frac{1}{3\sqrt{1+(6\pi FRC)^2}} \]
      \[ g_p(t) = G_p(0) + 2\sum_{k=1}^{3}|G_p(k)|\cos\bigl(2\pi kFt + \varphi_{p,G}(kF)\bigr), \quad \varphi_{p,G}(kF) = \underbrace{\varphi_{p,S}(k)}_{=0} + \varphi_{p,H}(kF) = -\arctan(2\pi kFRC) \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 170" width="680" height="170" aria-label="V07 F.23-25 RC filtre sönümlemesi ve Fazın dalga şekline etkisi">
      <!-- Left: RC-filtered harmonics -->
      <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">F.23: RC-Tiefpass Yüksek Harmonikleri Yumuşatır</text>
      <line x1="25" y1="125" x2="305" y2="125" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="165" y1="30" x2="165" y2="148" stroke="var(--text-muted)" stroke-width="1.2" />
      <path d="M 40 42 C 55 42, 65 138, 80 138 C 95 138, 105 98, 120 98 C 135 98, 148 140, 165 42 C 182 140, 195 98, 210 98 C 225 98, 235 138, 250 138 C 265 138, 275 42, 290 42" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-dasharray="4,3" />
      <path d="M 40 72 C 62 64, 85 118, 108 118 C 132 118, 148 78, 172 72 C 196 66, 218 118, 242 118 C 264 118, 278 78, 295 72" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
      <text x="165" y="160" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Kesikli: Giriş s_p(t)  |  Mavi: Süzülmüş &amp; Gecikmiş g_p(t)</text>

      <!-- Divider -->
      <line x1="340" y1="14" x2="340" y2="162" stroke="var(--border)" />

      <!-- Right: V07 F.25 Phaseneinfluss (|H(f)|=1, different phases) -->
      <text x="510" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">F.25: |H(f)|=1 Sabit, Farklı Fazlar → Tamamen Farklı Dalga!</text>
      <line x1="365" y1="92" x2="655" y2="92" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="510" y1="30" x2="510" y2="145" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Case (a) zero phase -->
      <path d="M 375 56 C 390 120, 408 118, 425 56 C 442 120, 460 118, 477 56 C 494 120, 502 56, 510 56 C 518 56, 526 120, 543 56 C 560 118, 578 120, 595 56 C 612 118, 630 120, 647 56" fill="none" stroke="var(--rwth-blue)" stroke-width="2" />
      <!-- Case (d) shifted phases -->
      <path d="M 375 118 C 392 42, 415 84, 436 96 C 458 108, 476 44, 496 44 C 514 44, 528 115, 550 115 C 572 115, 588 44, 608 44 C 628 44, 638 115, 650 115" fill="none" stroke="var(--accent-red)" stroke-width="2.2" />
      <text x="510" y="160" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Mavi: φ=0 rad  |  Kırmızı: φ=(1.2, 4.1, -7.02) rad</text>
    </svg>
  </div>
  <p><strong>V07 F.25 Faz Duyarlılığı:</strong> \(|H(f)| = 1\) aynı kalsa bile üç farklı faz fonksiyonu — (a) \(\varphi = (0, 0, 0)\text{ rad}\), (c) \(\varphi = (6, -2{,}7, 0{,}93)\text{ rad}\), (d) \(\varphi = (1{,}2, 4{,}1, -7{,}02)\text{ rad}\) — çıkış dalga şeklini tamamen değiştirir!</p>

  <div class="formula-card">
    <p><strong>V07 F.26 Özet &amp; Yakınsama Koşulu:</strong></p>
    \[ \frac{1}{T}\int_T |s_p(t)|\,dt < \infty \implies |S_p(k)| < \infty \quad \forall k \]
    <p>Bu yöntem tüm periyodik (kararlı) sinyalleri frekans alanında eksiksiz açıklar. Şimdi sıradaki büyük adım: <strong>Periyodik olmayan (aperiyodik) sinyaller için \(T \to \infty\) sınırı!</strong></p>
  </div>

  <div style="margin-top:18px; text-align:right">
    <button class="done-toggle" data-done="sec-et3-v06v07-fourier-series" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   ET3 V07B-V08: FOURIER-TRANSFORMATION, SYMMETRIEN, THEOREME, RECT ↔ SI,
   SINGULÄRE FUNKTIONEN, SCHA-FUNKTION Ш(t) & SPRUNGFUNKTION ε(t)
   (V07 Folie 27 - 51 + V08 Folie 2 - 39)
   ============================================================================ */
window.SECTIONS['sec-et3-v07v08-fourier-trans'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📡 V07 F.27–51 &amp; V08 F.2–39</span>
    <span class="hero-tag">🔄 rect ↔ si, Dualität &amp; Ш(t)</span>
    <span class="hero-tag">🧪 Lab 8: rect ↔ si Lab</span>
  </div>
  <h1>V07B–V08 — Fourier Dönüşümü, Tüm Teoremler, <code>si</code> Fonksiyonu &amp; \(\Sha(t)\)</h1>
  <p>Aperiodik enerji sinyallerinden singüler darbe dizilerine: \(T\to\infty\) sınır geçişi, gerçel/karmaşık simetri kuralları, 7 Fourier teoremi, <code>rect ↔ si</code> çifti ve ideal alçak geçiren filtre, Dirac darbe dizisi \(\Sha(t)\) için 3 ayrı ispat ve basamak fonksiyonu \(\varepsilon(t)\)'nin spektrumu.</p>
</div>

<!-- 1. T -> INFINITY & FOURIER-TRANSFORMATION (V07 F.27-33, V08 F.5-7) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. \(T \to \infty\) Sınır Geçişi &amp; Fourier Dönüşümü</div>
    </div>
    <span class="slide-badge">V07 F.27–33 • V08 F.5–7 • (3.36)–(3.45)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Sonlu süreli aperiodik bir \(s(t)\) sinyalini \(T > 2T_1\) periyoduyla kopyalayıp periyodikleştirirsek \(S_p(k) = \frac{1}{T}S(kF) = F\cdot S(kF)\) olur! Şimdi \(T \to \infty\) yaptığımızda kopyalar sonsuza kaçar (yalnızca tek \(s(t)\) kalır), frekans adımı \(F = 1/T \to df\) sonsuz küçülür, ayrık \(kF\) noktaları sürekli \(f\) eksenini doldurur ve Riemann toplamı integrale dönüşür!</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1 (3.36)–(3.37): Periodisches Äquivalent Kurulumu">
      <p>Sonlu destekli \(s(t)\) için \(s_p(t) = s(t) * \sum_{n=-\infty}^{\infty}\delta(t-nT)\) (\(T > 2T_1\)) tanımlayalım:</p>
      \[ S_p(k) = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t)e^{-j2\pi kFt}\,dt = \frac{1}{T}\int_{-\infty}^{\infty} s(t)e^{-j2\pi kFt}\,dt = \frac{1}{T}S(kF) = F\cdot S(kF) \]
      \[ \implies s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k)e^{j2\pi kFt} = \sum_{k=-\infty}^{\infty} S(kF)\, e^{j2\pi kFt}\, F \]
    </div>
    <div class="step-item" data-step-title="Adım 2 (3.38)–(3.40): T → ∞ Riemann Limiti → Analiz &amp; Sentez">
      <p>\(T \to \infty\) iken \(s_p(t) \to s(t)\), \(F \to df\), \(kF \to f\) ve \(\sum \to \int\) olur:</p>
      \[ \boxed{S(f) = \mathcal{F}\{s(t)\} = \int_{-\infty}^{\infty} s(t)e^{-j2\pi ft}\,dt} \;\text{(3.39: Analiz)} \qquad \boxed{s(t) = \mathcal{F}^{-1}\{S(f)\} = \int_{-\infty}^{\infty} S(f)e^{j2\pi ft}\,df} \;\text{(3.40: Sentez)} \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 165" width="680" height="165" aria-label="V07 F.29 Riemann şeridi ve Zeitsieb/Frequenzsieb özeti">
      <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">F.29: T → ∞ Riemann Alan Katkısı = S(kF)e^(j2πkFt)·F</text>
      <line x1="25" y1="130" x2="310" y2="130" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="65" y1="30" x2="65" y2="148" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Riemann strips -->
      <rect x="135" y="64" width="24" height="66" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <path d="M 40 120 C 95 100, 130 58, 175 56 C 215 54, 255 95, 300 124" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <text x="135" y="145" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">kF</text>
      <text x="168" y="145" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">(k+1)F</text>
      <text x="298" y="145" font-size="10.5" fill="var(--text-muted)">f</text>
      <text x="195" y="45" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">S(f)·e^(j2πft)</text>

      <!-- Divider -->
      <line x1="340" y1="12" x2="340" y2="155" stroke="var(--border)" />

      <!-- Right: Zeitsieb vs Frequenzsieb + (3.42)-(3.45) -->
      <text x="510" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Zeitsieb ↔ Frequenzsieb &amp; Birim Elemanlar</text>
      <rect x="360" y="34" width="300" height="116" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="372" y="55" font-size="11" font-weight="700" fill="var(--text)">• Zeitsieb (Faltung): s(t) = ∫ s(τ)δ(t−τ) dτ</text>
      <text x="372" y="75" font-size="11" font-weight="700" fill="var(--text)">• Frequenzsieb (Fourier): s(t) = ∫ S(f)e^(j2πft) df</text>
      <text x="372" y="98" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">• s(t) ∘─● S(f)   ⇔   S(f) ●─∘ s(t)   (3.42)</text>
      <text x="372" y="118" font-size="11.5" font-weight="800" fill="var(--accent-green)">• g(t) = s(t)*h(t) ∘─● G(f) = S(f)·H(f) (3.44)</text>
      <text x="372" y="138" font-size="11.5" font-weight="800" fill="var(--accent-amber)">• δ(t) ∘─● 1  (Faltung birimi ↔ Çarpım birimi, 3.45)</text>
    </svg>
  </div>

  <div class="casio-tip">
    <div class="casio-title">🧮 Casio fx-991ES Plus 2nd Ed. — \(H(f)\) Karmaşık Hesaplama</div>
    <p>Laplace'tan Fourier'ye geçişte \(p = j2\pi f\) yazman yeter! Casio'nun <span class="key mode">MODE</span> <span class="key">2</span> CMPLX modu \(H(f)\) genlik ve fazını anında hesaplar.
    <button class="btn-mini" type="button" onclick="openCasioScenario(0)">🧮 Casio'da Canlı Gör</button></p>
  </div>
</div>

<!-- 2. GERADE/UNGERADE, KOMPLEXWERTIGE SIGNALE & ABBILDUNGSBEZIEHUNGEN (V07 F.34-42, V08 F.8-14) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Çift/Tek Ayrışım, Karmaşık Sinyaller &amp; Simetri Kuralları</div>
    </div>
    <span class="slide-badge">V07 F.34–42 • V08 F.8–14 • (3.47)–(3.60)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Her sinyal bir <span class="de-term" data-tr="Zaman terslemesine göre simetrik bileşen: gerçelde s_g(t)=s_g(-t), karmaşıkta s_g(t)=s_g*(-t).">gerade</span> (çift) ve bir <span class="de-term" data-tr="Zaman terslemesine göre antisimetrik bileşen: gerçelde s_u(t)=-s_u(-t), karmaşıkta s_u(t)=-s_u*(-t).">ungerade</span> (tek) parçanın toplamıdır! Karmaşık sinyallerde "çift" olmak <strong>gerçel kısmı çift, sanal kısmı tek</strong> (\(s_g(t) = s_g^*(-t)\)) demektir; çünkü ancak o zaman Fourier dönüşümü saf gerçel \(\operatorname{Re}\{S(f)\}\) çıkar!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Gerçel Sinyal Ayrışımı <span class="badge">(3.47)</span></h4>
      \[ s(t) = s_g(t) + s_u(t) \]
      \[ s_g(t) = \frac{1}{2}\bigl[s(t) + s(-t)\bigr] = s_g(-t) \]
      \[ s_u(t) = \frac{1}{2}\bigl[s(t) - s(-t)\bigr] = -s_u(-t) \]
    </div>
    <div class="formula-card">
      <h4>Karmaşık (Hermitik) Ayrışım <span class="badge">(3.48)–(3.49)</span></h4>
      \[ s_g(t) = \frac{1}{2}\bigl[s(t) + s^*(-t)\bigr] = \underbrace{\frac{s_r(t)+s_r(-t)}{2}}_{s_{gr}(t)\text{ çift}} + j\underbrace{\frac{s_i(t)-s_i(-t)}{2}}_{s_{gi}(t)\text{ tek}} = s_g^*(-t) \]
      \[ s_u(t) = \frac{1}{2}\bigl[s(t) - s^*(-t)\bigr] = \underbrace{\frac{s_r(t)-s_r(-t)}{2}}_{s_{ur}(t)\text{ tek}} + j\underbrace{\frac{s_i(t)+s_i(-t)}{2}}_{s_{ui}(t)\text{ çift}} = -s_u^*(-t) \]
    </div>
  </div>

  <!-- SVG: Causal exp decomposition (V07 F.34) AND Complex Triangle (V07 F.39 / V08 F.11) -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 215" width="700" height="215" aria-label="V07 F.34 üstel ayrışım ve V08 F.11 karmaşık üçgen ayrışımı">
      <!-- Left: Causal exponential s(t)=(1/T)e^(-t/T)ε(t) -->
      <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">F.34: Gerçel Üstel s(t) = s_g(t) + s_u(t)</text>
      <!-- sg(t) = 1/(2T) e^(-|t|/T) -->
      <line x1="20" y1="92" x2="155" y2="92" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="88" y1="30" x2="88" y2="105" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 28 90 Q 65 86, 88 45 Q 111 86, 148 90" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="88" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">s_g(t) = (1/2T)e^(-|t|/T)</text>
      <!-- su(t) = 1/(2T) sgn(t) e^(-|t|/T) -->
      <line x1="175" y1="68" x2="310" y2="68" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="242" y1="28" x2="242" y2="112" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 182 72 Q 220 74, 242 102 L 242 34 Q 264 62, 302 64" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <text x="242" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">s_u(t) (t=0'da sıçrama)</text>
      <text x="165" y="165" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">t &lt; 0 için s_g + s_u = 0,</text>
      <text x="165" y="182" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">t ≥ 0 için s_g + s_u = (1/T)e^(-t/T) ✓</text>

      <!-- Divider -->
      <line x1="340" y1="12" x2="340" y2="202" stroke="var(--border)" />

      <!-- Right: V08 F.11 Complex Triangle s(t) = aΛ((t-1)/2) + j(-aΛ((t-1)/2)) -->
      <text x="520" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">V08 F.11: s(t) = aΛ((t−1)/2) − jaΛ((t−1)/2) (Düz: Re, Kesikli: Im)</text>
      <!-- Original s(t) -->
      <line x1="355" y1="100" x2="455" y2="100" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="382" y1="36" x2="382" y2="164" stroke="var(--text-muted)" stroke-width="1" />
      <polyline points="360,100 370,100 395,52 420,100 448,100" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <polyline points="360,100 370,100 395,148 420,100 448,100" fill="none" stroke="var(--text)" stroke-width="2" stroke-dasharray="4,3" />
      <text x="405" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">s(t) [-1,3]</text>

      <!-- sg(t) -->
      <line x1="470" y1="100" x2="570" y2="100" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="520" y1="36" x2="520" y2="164" stroke="var(--text-muted)" stroke-width="1" />
      <polyline points="474,100 484,100 508,74 532,74 556,100 566,100" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <polyline points="474,100 484,100 508,74 532,126 556,100 566,100" fill="none" stroke="var(--text)" stroke-width="2" stroke-dasharray="4,3" />
      <text x="520" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">s_g(t): Re çift, Im tek</text>

      <!-- su(t) -->
      <line x1="585" y1="100" x2="685" y2="100" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="635" y1="36" x2="635" y2="164" stroke="var(--text-muted)" stroke-width="1" />
      <polyline points="589,100 599,100 623,126 647,74 671,100 681,100" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <polyline points="589,100 599,100 623,126 647,126 671,100 681,100" fill="none" stroke="var(--text)" stroke-width="2" stroke-dasharray="4,3" />
      <text x="635" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">s_u(t): Re tek, Im çift</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="8 İntegralli Tam İspat (3.51)–(3.55): Neden s_g ∘─● Re{S(f)} ve s_u ∘─● jIm{S(f)}?">
      <p>\(s(t) = (s_{gr}+js_{gi}) + (s_{ur}+js_{ui})\) ifadesini \(e^{-j2\pi ft} = \cos(2\pi ft) - j\sin(2\pi ft)\) ile çarpalım:</p>
      \[ S(f) = \int_{-\infty}^{\infty} s_{gr}(t)\cos(2\pi ft)\,dt + \int_{-\infty}^{\infty} s_{gi}(t)\sin(2\pi ft)\,dt \quad \Bigl(\text{Çift}\times\text{Çift} + \text{Tek}\times\text{Tek} = \mathbf{\operatorname{Re}\{S(f)\}}\Bigr) \]
      \[ + j\cancel{\int_{-\infty}^{\infty} s_{gi}\cos\,dt}_{=0} - j\cancel{\int_{-\infty}^{\infty} s_{gr}\sin\,dt}_{=0} + \cancel{\int_{-\infty}^{\infty} s_{ur}\cos\,dt}_{=0} + \cancel{\int_{-\infty}^{\infty} s_{ui}\sin\,dt}_{=0} \]
      \[ + j\int_{-\infty}^{\infty} s_{ui}(t)\cos(2\pi ft)\,dt - j\int_{-\infty}^{\infty} s_{ur}(t)\sin(2\pi ft)\,dt \quad \Bigl(= \mathbf{j\operatorname{Im}\{S(f)\}}\Bigr) \]
      <p><strong>Gerçel sinyal özeti:</strong> \(s_g(t) \fcorr \operatorname{Re}\{S(f)\} = \int_{-\infty}^{\infty} s_g(t)\cos(2\pi ft)\,dt\) (çift), \(s_u(t) \fcorr j\operatorname{Im}\{S(f)\} = -j\int_{-\infty}^{\infty} s_u(t)\sin(2\pi ft)\,dt\) (tek), ve \(S(-f) = S^*(f)\).</p>
    </div>

    <div class="step-item" data-step-title="Karmaşık Eşlenik Yasaları (3.57)–(3.60) &amp; Tam Simetri Tablosu (V08 F.14)">
      \[ s^*(t) \fcorr S^*(-f) \iff s^*(-t) \fcorr S^*(f) \]
      \[ s_g(t) = \frac{1}{2}[s(t)+s^*(-t)] \fcorr \frac{1}{2}[S(f)+S^*(f)] = \operatorname{Re}\{S(f)\}, \qquad s_u(t) = \frac{1}{2}[s(t)-s^*(-t)] \fcorr \frac{1}{2}[S(f)-S^*(f)] = j\operatorname{Im}\{S(f)\} \]
      \[ S_{\text{"g"}}(f) = \frac{1}{2}[S(f)+S^*(-f)] = S_{\text{"g"}}^*(-f) \rcorr \operatorname{Re}\{s(t)\}, \qquad S_{\text{"u"}}(f) = \frac{1}{2}[S(f)-S^*(-f)] = -S_{\text{"u"}}^*(-f) \rcorr j\operatorname{Im}\{s(t)\} \]
    </div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr><th>Zaman Alanı \(s(t)\) Özelliği</th><th>Frekans Alanı \(S(f)\) Sonucu</th></tr>
      </thead>
      <tbody>
        <tr><td>Gerçel sinyal: \(\operatorname{Im}\{s(t)\} = 0\)</td><td>Spektrum eşlenik-simetrik (Hermitik): \(S(f) = S^*(-f)\) (genlik çift, faz tek!)</td></tr>
        <tr><td>Saf sanal sinyal: \(\operatorname{Re}\{s(t)\} = 0\)</td><td>Spektrum anti-Hermitik: \(S(f) = -S^*(-f)\)</td></tr>
        <tr><td>Çift simetrik: \(s(t) = s^*(-t)\)</td><td>Spektrum saf gerçel: \(\operatorname{Im}\{S(f)\} = 0\)</td></tr>
        <tr><td>Tek simetrik: \(s(t) = -s^*(-t)\)</td><td>Spektrum saf sanal: \(\operatorname{Re}\{S(f)\} = 0\)</td></tr>
        <tr><td>Gerçel &amp; Çift / Sanal &amp; Tek</td><td>Gerçel &amp; Çift / Sanal &amp; Tek</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 3. ALLE THEOREME DER FOURIER-TRANSFORMATION (V07 F.43-51, V08 F.15-23) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Fourier Dönüşümünün Tüm Temel Teoremleri &amp; Dualite</div>
    </div>
    <span class="slide-badge">V07 F.43–51 • V08 F.15–23 • (3.61)–(3.75)</span>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1) Ähnlichkeit / Zeitdehnung (3.61)–(3.62): Zaman Sıkışırsa Spektrum Genişler!">
      <p>\(\theta = bt \implies t = \theta/b,\; dt = \frac{1}{b}d\theta\) dönüşümünü uygulayalım (\(b \ne 0\)):</p>
      \[ s(bt) \fcorr \int_{-\infty}^{\infty} s(bt)e^{-j2\pi ft}\,dt = \begin{cases} \frac{1}{b}\int_{-\infty}^{\infty} s(\theta)e^{-j2\pi (f/b)\theta}\,d\theta = \frac{1}{b}S(f/b), & b > 0 \\ \frac{1}{b}\int_{+\infty}^{-\infty} s(\theta)e^{-j2\pi (f/b)\theta}\,d\theta = -\frac{1}{b}S(f/b), & b < 0 \end{cases} \implies \boxed{s(bt) \fcorr \frac{1}{|b|}S\left(\frac{f}{b}\right)} \]
      <p>Eşdeğer biçim: \(s(t/b) \fcorr |b|S(bf)\), ve \(b=-1\): \(s(-t) \fcorr S(-f)\).<br>
      <strong>RC Örneği:</strong> \(h(t) = \frac{1}{T}e^{-t/T}\varepsilon(t) \fcorr \frac{1}{1+j2\pi fT}\). Zaman sabitini \(b\) katına çıkarırsak \(h_1(t) = \frac{1}{b}h(t/b) \fcorr \frac{1}{b}|b|\frac{1}{1+j2\pi bfT} = \frac{1}{1+j2\pi bfT}\) (\(b>0\)).</p>
    </div>

    <div class="step-item" data-step-title="2) Zeitverschiebung (3.64)–(3.65): Zaman Kayması → Doğrusal Faz Eğimi">
      <p>\(\theta = t - t_0 \implies t = \theta + t_0\):</p>
      \[ s(t - t_0) \fcorr \int_{-\infty}^{\infty} s(t-t_0)e^{-j2\pi ft}\,dt = e^{-j2\pi ft_0}\int_{-\infty}^{\infty} s(\theta)e^{-j2\pi f\theta}\,d\theta = \boxed{e^{-j2\pi ft_0}S(f) = |S(f)|e^{j(\varphi(f) - 2\pi ft_0)}} \]
      <p>Ayrıca \(s(t-t_0) = s(t)*\delta(t-t_0) \implies \boxed{\delta(t - t_0) \fcorr e^{-j2\pi ft_0}}\) ("linear-frequenzabhängige Phasenverschiebung"!).</p>
    </div>

    <div class="step-item" data-step-title="3) Differentiation (3.66)–(3.67): Türev Almak j2πf ile Çarpmaktır">
      \[ \frac{d}{dt}s(t) = \int_{-\infty}^{\infty} \frac{\partial}{\partial t}\Bigl[S(f)e^{j2\pi ft}\Bigr]\,df = \int_{-\infty}^{\infty} j2\pi f\cdot S(f)e^{j2\pi ft}\,df \implies \boxed{\frac{d^n}{dt^n}s(t) \fcorr (j2\pi f)^n S(f)} \]
      <p>Differentiator frekans yanıtı: \(h(t) = \delta'(t) \fcorr H(f) = j2\pi f\) (yüksek frekansları sonsuz büyütür — BIBO-instabil!).</p>
    </div>

    <div class="step-item" data-step-title="4) Multiplikation vs Faltung (3.75) / (3.41): Çarpma ↔ Konvolüsyon">
      <p>\(g(t) = s_1(t)\cdot s_2(t) = \int S_1(\theta)e^{j2\pi\theta t}\,d\theta \cdot \int S_2(\vartheta)e^{j2\pi\vartheta t}\,d\vartheta\)'de \(f = \theta + \vartheta \implies \vartheta = f - \theta\) koyalım:</p>
      \[ g(t) = \int_{-\infty}^{\infty}\left[\int_{-\infty}^{\infty} S_1(\theta)S_2(f-\theta)\,d\theta\right]e^{j2\pi ft}\,df \implies \boxed{s_1(t)\cdot s_2(t) \fcorr S_1(f) * S_2(f)} \quad \text{ve} \quad \boxed{s(t)*h(t) \fcorr S(f)\cdot H(f)} \]
    </div>

    <div class="step-item" data-step-title="5) Symmetrie / Dualität (3.68)–(3.74), Frekans Türevi (3.72) &amp; Modülasyon (3.73)">
      <p>\(s(-t) = \int S(f)e^{-j2\pi ft}\,df\) denkleminde \(t \leftrightarrow f\) harflerini takas edersek:</p>
      \[ s(-f) = \int_{-\infty}^{\infty} S(t)e^{-j2\pi ft}\,dt \implies \boxed{s(t) \fcorr S(f) \implies S(t) \fcorr s(-f) \;\;\text{veya}\;\; S(-t) \fcorr s(f)} \]
      <p><strong>Çift &amp; Gerçel Dualite Örneği (V07 F.50 / V08 F.22):</strong> \(\frac{1}{2}e^{-|t|} \fcorr \frac{1}{1+(2\pi f)^2} \implies \frac{1}{1+(2\pi t)^2} \fcorr \frac{1}{2}e^{-|f|}\).</p>
      <p><strong>Dualite ile türetilen iki altın teorem:</strong></p>
      <ul>
        <li>\(-j2\pi t\cdot s(t) \fcorr \frac{d}{df}S(f) \iff \boxed{t\cdot s(t) \fcorr \frac{j}{2\pi}\frac{d}{df}S(f)}\) (3.72)</li>
        <li>\(\boxed{s(t)\cdot e^{j2\pi f_0 t} \fcorr S(f - f_0) = S(f) * \delta(f - f_0)}\) (3.73: Modülasyon / Frekans Kaydırma!)</li>
      </ul>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 155" width="680" height="155" aria-label="V07 F.50 / V08 F.22 Dualite örneği 1/2 exp(-|t|) ↔ 1/(1+(2πf)²)">
      <!-- Top pair -->
      <text x="120" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">s(t) = ½ e^(-|t|)</text>
      <line x1="25" y1="68" x2="215" y2="68" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="120" y1="24" x2="120" y2="75" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 35 66 Q 90 62, 120 30 Q 150 62, 205 66" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="270" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">∘──●</text>
      <text x="420" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">S(f) = 1 / (1 + (2πf)²)</text>
      <line x1="325" y1="68" x2="515" y2="68" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="420" y1="24" x2="420" y2="75" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 335 66 C 375 64, 395 32, 420 32 C 445 32, 465 64, 505 66" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" />

      <!-- Bottom pair (swapped!) -->
      <text x="120" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">S(t) = 1 / (1 + (2πt)²)</text>
      <line x1="25" y1="142" x2="215" y2="142" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="120" y1="100" x2="120" y2="148" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 35 140 C 75 138, 95 106, 120 106 C 145 106, 165 138, 205 140" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <text x="270" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">∘──●</text>
      <text x="420" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">s(-f) = s(f) = ½ e^(-|f|)</text>
      <line x1="325" y1="142" x2="515" y2="142" stroke="var(--text-muted)" stroke-width="1" />
      <line x1="420" y1="100" x2="420" y2="148" stroke="var(--text-muted)" stroke-width="1" />
      <path d="M 335 140 Q 390 136, 420 104 Q 450 136, 505 140" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="598" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">Çift &amp; Gerçel ise</text>
      <text x="598" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">1:1 Takas!</text>
    </svg>
  </div>
</div>

<!-- 4. RECHTECKIMPULS, SI-FUNKTION & IDEALER TIEFPASS (V08 F.24-26) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Dikdörtgen Darbe, <code>si</code> Fonksiyonu &amp; İdeal Alçak Geçiren Filtre</div>
    </div>
    <span class="slide-badge">V08 • Folie 24–26 • (3.76)–(3.80)</span>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="İspat (3.76)–(3.78): rect(t) ∘─● si(πf) &amp; L'Hôpital ile x=0 Değeri">
      \[ S(f) = \int_{-\infty}^{\infty} \operatorname{rect}(t)e^{-j2\pi ft}\,dt = \int_{-1/2}^{1/2} e^{-j2\pi ft}\,dt = \frac{1}{-j2\pi f}\bigl(e^{-j\pi f} - e^{j\pi f}\bigr) = \frac{e^{j\pi f} - e^{-j\pi f}}{2j \cdot \pi f} = \frac{\sin(\pi f)}{\pi f} \equiv \operatorname{si}(\pi f) \]
      <p><strong>Tepe değeri (L'Hôpital):</strong> \(\operatorname{si}(x) = \frac{\sin x}{x} \implies \lim_{x\to 0}\frac{\sin x}{x} = \left.\frac{\cos x}{1}\right|_{x=0} = \mathbf{1}\).<br>
      <strong>Benzerlik teoremi (3.78):</strong> \(\boxed{\operatorname{rect}\left(\frac{t}{T}\right) \fcorr |T|\operatorname{si}(\pi T f)}\) (Tepe yüksekliği \(|T|\), ilk sıfır geçişleri \(f = \pm \frac{1}{T}\)!).</p>
    </div>

    <div class="step-item" data-step-title="Dualite (3.79)–(3.80): İdeal Alçak Geçiren Filtre H(f) = rect(f)">
      \[ S(f) = \operatorname{rect}(f) \implies s(t) = \int_{-1/2}^{1/2} e^{j2\pi ft}\,df = \frac{\sin(\pi t)}{\pi t} = \operatorname{si}(\pi t) \implies \boxed{\frac{1}{|T|}\operatorname{si}\left(\frac{\pi t}{T}\right) \fcorr \operatorname{rect}(Tf)} \quad \text{veya} \quad \boxed{\operatorname{si}\left(\frac{\pi t}{T}\right) \fcorr |T|\operatorname{rect}(Tf)} \]
      <p><strong>Neden İdeal Alçak Geçiren Filtre Fiziksel Olarak Gerçeklenemez (Kausal Değildir)?</strong> Çünkü impuls yanıtı \(h(t) = \operatorname{si}(\pi t)\) fonksiyonu \(t < 0\) için sıfır değildir! İdeal dikdörtgen frekans yanıtını üretmek için sistemin gelecekteki girişleri de bilmesi gerekir.</p>
    </div>
  </div>

  <div class="casio-tip">
    <div class="casio-title">🧮 Casio fx-991ES Plus 2nd Ed. — Radyan (RAD) Modu Uyarısı!</div>
    <p>\(\operatorname{si}(\pi T f) = \frac{\sin(\pi T f)}{\pi T f}\) ve \(\varphi(f) = -2\pi f t_0\) hesaplarında Casio mutlaka <strong>RAD</strong> (<span class="key shift">SHIFT</span> <span class="key mode">MODE</span> <span class="key">4</span>) modunda olmalıdır; <code>DEG</code> modunda kalırsa tüm \(\sin(\pi f)\) ve faz değerleri hatalı çıkar!
    <button class="btn-mini" type="button" onclick="openCasioScenario(6)">🧮 Casio'da Canlı Gör</button></p>
  </div>

  <!-- REQUIRED LAB 8 MOUNT -->
  <div id="lab-fourier-rect-si" class="lab-mount"></div>
</div>

<!-- 5. SINGULÄRE FUNKTIONEN, SCHA-FUNKTION Ш(t) & SPRUNG ε(t) (V08 F.27-39) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. Singüler Fonksiyonlar, \(\Sha(t)\) Darbe Dizisi (3 İspat) &amp; \(\varepsilon(t)\) Spektrumu</div>
    </div>
    <span class="slide-badge">V08 • Folie 27–39 • (3.83)–(3.99)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 10 Saniyede Sezgi</div>
    <p>Sonsuz süren \(\cos(2\pi Ft)\), \(\sin(2\pi Ft)\), sabit \(c\) veya \(\varepsilon(t)\) gibi sinyallerin klasik enerjisi sonsuz olduğu için normal integral yakınsamaz — ama Dirac darbesi ve Siebeigenschaft sayesinde keskin çizgili spektrumlar elde ederiz! En çarpıcı sonuç: eşit aralıklı sonsuz Dirac tarak fonksiyonu (<span class="de-term" data-tr="Birim aralıklı sonsuz Dirac darbe dizisi Ш(t) = ∑ δ(t-n).">Scha-Funktion</span>) \(\Sha(t)\)'nin Fourier dönüşümü yine kendisi \(\Sha(f)\)'dir!</p>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr><th>Zaman Sinyali \(s(t)\)</th><th>Fourier Dönüşümü \(S(f)\)</th><th>Denklem / Yöntem</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\delta(t + T)\)</td><td>\(e^{j2\pi T f} = \cos(2\pi Tf) + j\sin(2\pi Tf)\)</td><td>(3.86) Siebeigenschaft</td></tr>
        <tr><td>\(\frac{1}{2}[\delta(t+T) \pm \delta(t-T)]\)</td><td>\(\cos(2\pi Tf)\) (\(+\)) / \(j\sin(2\pi Tf)\) (\(-\))</td><td>(3.87)</td></tr>
        <tr><td>\(e^{j2\pi Ft}\) / \(e^{-j2\pi Ft}\)</td><td>\(\delta(f - F)\) / \(\delta(f + F)\)</td><td>(3.88) Ters integral + Sieb.</td></tr>
        <tr><td>\(c\) (Sabit / Gleichanteil)</td><td>\(c \cdot \delta(f)\)</td><td>(3.83)/(3.84)</td></tr>
        <tr><td>\(\cos(2\pi Ft)\)</td><td>\(\frac{1}{2}\delta(f+F) + \frac{1}{2}\delta(f-F)\)</td><td>(3.89) Gerçel &amp; Çift</td></tr>
        <tr><td>\(\sin(2\pi Ft)\)</td><td>\(\frac{j}{2}\delta(f+F) - \frac{j}{2}\delta(f-F)\)</td><td>(3.89) <strong>+j/2 sol (-F), -j/2 sağ (+F)!</strong></td></tr>
        <tr><td>\(s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k)e^{j2\pi kFt}\)</td><td>\(S_p(f) = \sum_{k=-\infty}^{\infty} S_p(k)\delta(f - kF)\)</td><td>(3.90) \(S_p(k) = F\int_0^T s_p(t)e^{-j2\pi kFt}dt\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 155" width="680" height="155" aria-label="V08 F.31 cos ve sin Dirac spektrumu (+j/2 ve -j/2 işaret tuzağı)">
      <defs>
        <marker id="arrD1" markerWidth="7" markerHeight="7" refX="3.5" refY="1" orient="auto">
          <path d="M1,7 L3.5,0 L6,7 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="arrD2" markerWidth="7" markerHeight="7" refX="3.5" refY="1" orient="auto">
          <path d="M1,7 L3.5,0 L6,7 Z" fill="var(--accent-red)" />
        </marker>
        <marker id="arrD2dn" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto">
          <path d="M1,0 L3.5,7 L6,0 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- Left: cos(2πFt) -->
      <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">cos(2πFt) ∘──● ½δ(f+F) + ½δ(f−F)</text>
      <line x1="35" y1="115" x2="295" y2="115" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="165" y1="30" x2="165" y2="135" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="95" y1="115" x2="95" y2="54" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#arrD1)" />
      <line x1="235" y1="115" x2="235" y2="54" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#arrD1)" />
      <text x="95" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">(½)</text>
      <text x="235" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">(½)</text>
      <text x="95" y="130" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">-F</text>
      <text x="165" y="130" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="235" y="130" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+F</text>

      <!-- Divider -->
      <line x1="340" y1="14" x2="340" y2="145" stroke="var(--border)" />

      <!-- Right: sin(2πFt) -->
      <text x="515" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">sin(2πFt) ∘──● (j/2)δ(f+F) − (j/2)δ(f−F)</text>
      <line x1="385" y1="84" x2="645" y2="84" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="515" y1="28" x2="515" y2="142" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="445" y1="84" x2="445" y2="42" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#arrD2)" />
      <line x1="585" y1="84" x2="585" y2="126" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#arrD2dn)" />
      <text x="445" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">(+j/2)</text>
      <text x="585" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">(−j/2)</text>
      <text x="445" y="98" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">-F</text>
      <text x="515" y="98" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="585" y="77" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+F</text>
    </svg>
  </div>

  <h3>Dirac-Impulsfolge / Scha-Funktion \(\Sha(t)\) — Tüm 3 İspat Yöntemi (V08 F.33–38)</h3>
  <div class="stepper">
    <div class="step-item" data-step-title="İspat 1 (3.97)–(3.98): Fourier Serisi Üzerinden (En Hızlı Yol!)">
      <p>Periyodu \(T\) olan darbe dizisi \(s_p(t) = \sum_{k=-\infty}^{\infty}\delta(t - kT)\) için \(S_p(k)\) katsayısını hesaplayalım:</p>
      \[ S_p(k) = \frac{1}{T}\int_{-T/2}^{T/2} \delta(t)e^{-j2\pi kFt}\,dt = \frac{1}{T} = F \implies \boxed{\sum_{k=-\infty}^{\infty} \delta(t - kT) \fcorr \frac{1}{|T|}\sum_{k=-\infty}^{\infty} \delta\left(f - \frac{k}{T}\right)} \]
    </div>

    <div class="step-item" data-step-title="İspat 2 (3.93)–(3.94): Kosinüs Kısmi Toplamı Limiti (M → ∞)">
      <p>\(s_p(t) = \Sha(t) = \sum_{n=-\infty}^{\infty}\delta(t-n)\) her terimini dönüştürürsek \(\sum_{n=-\infty}^{\infty} e^{-j2\pi nf}\) elde edilir. Kısmi toplam \(S_M(f)\):</p>
      \[ S(f) = \lim_{M\to\infty}\sum_{n=-M}^{M} e^{-j2\pi nf} = \lim_{M\to\infty}\left(1 + 2\sum_{n=1}^{M}\cos(2\pi nf)\right) = \sum_{n=-\infty}^{\infty}\delta(f - n) \]
      <p>Tam sayı \(f \in \mathbb{Z}\) noktalarında tüm kosinüsler yapıcı olarak toplanıp \(1+2M \to \infty\) zirve yaparken, aradaki tüm noktalarda birbirini söndürür!</p>
    </div>

    <div class="step-item" data-step-title="İspat 3 (3.95)–(3.96): Girod Yaklaşımı III (si(πf) ile Çarpım)">
      <p>\(\Sha(t) * \operatorname{rect}(t) = 1 \fcorr \delta(f)\) olacağından, konvolüsyon teoremiyle \(S(f)\cdot \operatorname{si}(\pi f) = \delta(f)\) çıkar. \(\operatorname{si}(\pi f)\) yalnızca \(f = \pm 1, \pm 2, \dots\) tam sayılarında sıfır olduğu için \(-\frac{1}{2} < f < \frac{1}{2}\) aralığında \(S(f) = \delta(f)\) olmak zorundadır; \(S(f) = \sum e^{-j2\pi nf}\) 1-periyodik olduğundan tüm eksende:</p>
      \[ \boxed{\Sha(t) = \sum_{n=-\infty}^{\infty}\delta(t-n) \fcorr \Sha(f) = \sum_{n=-\infty}^{\infty}\delta(f-n)} \qquad \text{(3.95)–(3.96)} \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 135" width="680" height="135" aria-label="V08 F.35 Kosinüs kısmi toplamı M=3 yapıcı girişim zirveleri">
      <text x="340" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">V08 F.35: 1 + 2∑cos(2πnf) (n=1..M): Tam Sayılarda (f=−1, 0, +1) Yapıcı Zirveler!</text>
      <line x1="35" y1="88" x2="645" y2="88" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="340" y1="28" x2="340" y2="125" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- n=1, n=2, n=3 cos curves peaking together at f=-1 (x=140), 0 (x=340), +1 (x=540) -->
      <path d="M 60 88 C 90 112, 115 38, 140 38 C 165 38, 205 118, 240 118 C 275 118, 315 38, 340 38 C 365 38, 405 118, 440 118 C 475 118, 515 38, 540 38 C 565 38, 595 112, 625 88" fill="none" stroke="var(--rwth-blue)" stroke-width="2" />
      <path d="M 60 88 C 75 115, 95 62, 110 88 C 120 105, 130 38, 140 38 C 150 38, 165 118, 185 88 C 205 58, 225 118, 240 88 C 255 58, 275 118, 295 88 C 315 58, 328 38, 340 38 C 352 38, 365 58, 385 88 C 405 118, 425 58, 440 88 C 455 118, 475 58, 495 88 C 515 118, 528 38, 540 38 C 552 38, 565 112, 590 88" fill="none" stroke="var(--accent-cyan)" stroke-width="1.7" />
      <circle cx="140" cy="38" r="4" fill="var(--accent-red)" />
      <circle cx="340" cy="38" r="4" fill="var(--accent-red)" />
      <circle cx="540" cy="38" r="4" fill="var(--accent-red)" />
      <text x="140" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">-1</text>
      <text x="340" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">0</text>
      <text x="540" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">+1</text>
      <text x="640" y="83" font-size="11" fill="var(--text-muted)">f</text>
    </svg>
  </div>

  <p><strong>V08 F.37–38 Periyodik Eşdeğer Bağlantısı:</strong> \(s_p(t) = s(t) * \sum_k \delta(t-kT) \fcorr S_p(f) = S(f)\cdot \frac{1}{T}\sum_k \delta(f-kF) = \sum_k \underbrace{\frac{1}{T}S(kF)}_{S_p(k)}\delta(f-kF)\). Örn: \(s(t) = \operatorname{rect}\left(\frac{t}{2T_1}\right) \fcorr 2T_1\operatorname{si}(2\pi f T_1) \implies S_p(k) = \frac{2T_1}{T}\operatorname{si}(\pi k \frac{2T_1}{T}) = \frac{\sin(2k\pi T_1/T)}{k\pi}\)!</p>

  <h3>V08 F.39 (3.99) — Sprungfunktion \(\varepsilon(t)\)'nin Fourier Dönüşümü!</h3>
  <div class="trap-box">
    <div class="trap-title">🚨 KRİTİK SINAV TUZAĞI: \(\frac{d}{dt}\varepsilon(t) = \delta(t)\) ile \(S_\varepsilon(f) = \frac{1}{j2\pi f}\) YAZMAK EKSİKTİR!</div>
    <p>Türev teoreminden \(j2\pi f \cdot S_\varepsilon(f) = 1 \implies S_\varepsilon(f) = \frac{1}{j2\pi f}\) yazarsak İKİ sorun çıkar:</p>
    <ol>
      <li><strong>Sıfır frekansı (\(f=0\)) tanımsızdır!</strong></li>
      <li><strong>Sabit (DC / <span class="de-term" data-tr="Sinyalin zamandaki ortalama sabit değeri (DC bileşeni).">Gleichanteil</span>) türevde kaybolur!</strong> Çünkü her sabit \(b\) için \(\frac{d}{dt}[\varepsilon(t) + b] = \delta(t)\) aynı denklemi verir!</li>
    </ol>
    <p>Bu yüzden \(c\cdot \delta(f)\) (\(c \in \mathbb{R}\)) eklenmelidir: <strong>\(\boxed{S_\varepsilon(f) = \frac{1}{j2\pi f} + c\cdot \delta(f)}\)</strong> (Standart \(\varepsilon(t)\)'nin ortalama DC değeri \(1/2\) olduğu için \(c = \frac{1}{2}\), yani \(\varepsilon(t) \fcorr \frac{1}{j2\pi f} + \frac{1}{2}\delta(f)\)!).</p>
  </div>

  <div style="margin-top:18px; text-align:right">
    <button class="done-toggle" data-done="sec-et3-v07v08-fourier-trans" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
