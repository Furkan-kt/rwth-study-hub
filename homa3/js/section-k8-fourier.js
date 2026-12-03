window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   HÖMA 3 — KAPITEL 8.1–8.2 (= ALTE NR. 7.1–7.2, SKRIPT S. 61–64)
   KOMPLEXE & REELLE FOURIERPOLYNOME, RECHENREGELN, SÄGEZAHN & INTEGRAL
   ============================================================================ */
window.SECTIONS['sec-hm3-k8-poly'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 8.1–8.2 • Skript S. 61–64</span>
    <span class="hero-tag">WS 2026/27 Kap. 8.1–8.2 = Eski Nr. 7.1–7.2</span>
    <span class="hero-tag">Sägezahn &amp; Dirichlet-Summe</span>
  </div>
  <h1>Kap. 8.1–8.2 — Karmaşık &amp; Gerçel Fourier Polinomları, Kurallar ve Sägezahn</h1>
  <p>Periyodik bir fonksiyonu tek bir müzikal akor gibi düşün: Onu saf frekanslı temel dalgalara (\(\hat{e}_k(x) = e^{ikx}\) veya \(\cos(kx), \sin(kx)\)) ayırmak için ihtiyacımız olan şey tam da <span class="de-term" data-tr="Fourier serisi: Periyodik bir fonksiyonu trigonometrik/karmaşık üstel taban fonksiyonlarının toplamı olarak ifade etme.">Fourierreihe</span> teorisidir! Bu modülde \(c_k\) ile \(a_k, b_k\) dönüşümlerini, sınavda zaman kazandıran 5 altın kuralı (Lemma 8.6 — Fourier hesap kuralları: gerçel \(f \Rightarrow c_{-k}=\overline{c_k}\); çift \(\Rightarrow b_k=0\); tek \(\Rightarrow a_k=0\); öteleme \(f(x+\tau)\mapsto e^{ik\tau}c_k\); türev \(f'\mapsto ik\,c_k\)) ve Prof. Melcher'in meşhur <strong>Sägezahn</strong> (testere dişi) ile integral örneklerini tek bir cebirsel adım atlamadan çözeceğiz.</p>
</div>

<!-- KISALTMALAR VE NUMARALANDIRMA -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Numaralandırma Rehberi</div>
    </div>
    <span class="slide-badge">WS 2026/27 Skript S. 61–64</span>
  </div>
  <p><strong>Önemli Numaralandırma Notu:</strong> WS 2026/27 yeni ders notundaki <strong>Kapitel 8.1, 8.2 ve 8.5</strong> (ve köprü 8.3) başlıkları, eski dönem arşivlerindeki <strong>Kapitel 7.1, 7.2 ve 7.5</strong> (ve 7.3) ile birebir aynıdır!</p>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>ONS</strong> — <em>Orthonormalsystem</em> (Hem birbirine dik hem birim uzunluklu taban fonksiyonları sistemi)</div>
    <div class="abbr-chip"><strong>\(\delta_{k\ell}\)</strong> — <em>Kronecker-Delta</em> (\(k=\ell\) ise \(1\), \(k\neq\ell\) ise \(0\))</div>
    <div class="abbr-chip"><strong>\(\mathbb{Z},\; \mathbb{N}_0\)</strong> — <em>Ganze Zahlen / Natürliche Zahlen mit \(0\)</em> (Tam sayılar / \(\{0, 1, 2, \dots\}\))</div>
    <div class="abbr-chip"><strong>\(T_N f\)</strong> — <em>\(N\)-tes Fourier-Polynom</em> (\(f\)'nin \(N\). dereceden Fourier polinomu)</div>
    <div class="abbr-chip"><strong>\(Tf\)</strong> — <em>Formale Fourierreihe</em> (\(f\)'nin formal sonsuz Fourier serisi)</div>
    <div class="abbr-chip"><strong>\(c_k\)</strong> — <em>Komplexe Fourier-Koeffizienten</em> (\(k\in\mathbb{Z}\) karmaşık Fourier katsayıları)</div>
    <div class="abbr-chip"><strong>\(a_k,\; b_k\)</strong> — <em>Reelle Fourier-Koeffizienten</em> (Kosinüs ve sinüs Fourier katsayıları)</div>
    <div class="abbr-chip"><strong>R-int.</strong> — <em>Riemann-integrierbar</em> (Riemann anlamında integre edilebilir)</div>
  </div>
</div>

<!-- 1. PERIODIZITÄT, ONS & DEF 8.2 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Periyodiklik, Ölçekleme, Orthonormal Taban &amp; \(c_k\) — Lemma 8.1, Def. 8.2, Bem. 8.3</div>
    </div>
    <span class="slide-badge">Kap. 8.1 (= eski 7.1) • Skript S. 61</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>3 boyutlu uzayda bir \(\mathbf{v}\) vektörünün \(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3\) eksenlerindeki koordinatlarını nasıl buluruz? Sadece skaler çarpımla: \(v_k = \mathbf{v} \cdot \hat{\mathbf{e}}_k\)! Fonksiyonlar dünyasında da <strong>birebir aynı mucize</strong> çalışır: \(\hat{e}_k(x) = e^{ikx}\) fonksiyonları, \(L^2\) iç çarpımına göre birbirine dik ve boyu \(1\) olan birim eksenlerdir (ONS). Bu yüzden \(f\)'nin \(k\). frekanstaki katsayısı sadece bir iç çarpımdır: \(c_k = \langle f, \hat{e}_k \rangle\)!</p>
  </div>

  <p><strong>Periyodiklik ve \(T \to 2\pi\) Ölçeklemesi:</strong> Bir \(f : \mathbb{R} \to \mathbb{C}\) fonksiyonu, tüm \(x \in \mathbb{R}\) için \(f(x + T) = f(x)\) şartını sağlıyorsa \(T > 0\) periyotlu (<span class="de-term" data-tr="Periyodik fonksiyon: Her T uzunluğundan sonra değerlerini birebir tekrarlayan fonksiyon.">periodisch mit Periode \(T\)</span>) denir. Genel bir \(T\) periyodunu yeni bir fonksiyon tanımlayarak daima \(2\pi\) standart periyoduna çevirebiliriz:</p>
  <div class="formula-card">
    \[ \tilde{f}(x) := f\!\left(\frac{T}{2\pi}\,x\right) \implies \tilde{f}(x + 2\pi) = f\!\left(\frac{T}{2\pi}(x + 2\pi)\right) = f\!\left(\frac{T}{2\pi}x + T\right) = f\!\left(\frac{T}{2\pi}x\right) = \tilde{f}(x). \]
    <p>Bu yüzden teoriyi tümüyle \(T = 2\pi\) ve karmaşık trigonometrik taban fonksiyonları \(\hat{e}_k(x) := e^{ikx}\) (\(x \in \mathbb{R},\; k \in \mathbb{Z}\)) üzerinde kurarız!</p>
  </div>

  <div class="formula-card">
    <h4>Lemma 8.1 — Karmaşık Tabanın Ortonormalliği (Skript S. 61)</h4>
    <p>\(\{\hat{e}_k\}_{k\in\mathbb{Z}}\) fonksiyonları aşağıdaki Hermitik iç çarpıma göre bir <span class="de-term" data-tr="Ortonormal sistem (ONS): Her elemanın normu 1 ve farklı iki elemanın iç çarpımı 0 olan sistem.">Orthonormalsystem</span> (ONS) oluşturur:</p>
    \[ \langle f, g \rangle = \frac{1}{2\pi} \int_0^{2\pi} f(x)\,\overline{g(x)}\,dx \implies \langle \hat{e}_k, \hat{e}_\ell \rangle = \delta_{k\ell} = \begin{cases} 1, & k = \ell \\ 0, & k \neq \ell \end{cases} \quad \forall k, \ell \in \mathbb{Z}. \]
    <p><strong>Eksiksiz İspat:</strong> \(\overline{\hat{e}_\ell(x)} = \overline{e^{i\ell x}} = e^{-i\ell x}\) olduğundan \(f(x)\overline{g(x)} = e^{ikx} e^{-i\ell x} = e^{i(k-\ell)x}\):</p>
    <ul>
      <li>\(k = \ell\) ise: \(\langle \hat{e}_k, \hat{e}_k \rangle = \frac{1}{2\pi}\int_0^{2\pi} e^0\,dx = \frac{1}{2\pi}\cdot 2\pi = 1\).</li>
      <li>\(k \neq \ell\) ise: \(m := k - \ell \in \mathbb{Z}\setminus\{0\}\) olmak üzere:
        \[ \langle \hat{e}_k, \hat{e}_\ell \rangle = \frac{1}{2\pi}\int_0^{2\pi} e^{imx}\,dx = \frac{1}{2\pi}\left[\frac{e^{imx}}{im}\right]_0^{2\pi} = \frac{e^{i2\pi m} - e^0}{2\pi i m} = \frac{1 - 1}{2\pi i m} = 0. \]
      </li>
    </ul>
  </div>

  <div class="formula-card">
    <h4>Definition 8.2 &amp; Bemerkung 8.3 — Fourier Katsayıları \(c_k\) ve Polinomu \(T_N f\) (Skript S. 61)</h4>
    <p>\(f : \mathbb{R} \to \mathbb{C}\), \(2\pi\)-periyodik ve \([0, 2\pi]\) üzerinde R-integre edilebilir olsun:</p>
    \[ c_k = \langle f, \hat{e}_k \rangle = \frac{1}{2\pi}\int_0^{2\pi} f(x)\,e^{-ikx}\,dx \quad (k\in\mathbb{Z}), \qquad T_N f(x) = \sum_{|k|\le N} c_k\,\hat{e}_k(x) = \sum_{k=-N}^{N} c_k\,e^{ikx} \quad (N\in\mathbb{N}). \]
    <p><strong>Bemerkung 8.3 (İntegral Aralığı Kaydırma Özgürlüğü):</strong> \(f(x)e^{-ikx}\) çarpımı \(2\pi\)-periyodik olduğu için integral uzunluğu \(2\pi\) olan <strong>herhangi</strong> bir \([\delta,\, \delta + 2\pi]\) aralığında alınabilir! En sık kullanılan seçim simetrik <strong>\(\delta = -\pi\)</strong> aralığıdır:</p>
    \[ c_k = \frac{1}{2\pi}\int_{\delta}^{\delta + 2\pi} f(x)\,e^{-ikx}\,dx = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\,e^{-ikx}\,dx. \]
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Tanım / Değer Kümesi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\hat{e}_k(x) = e^{ikx}\)</td><td>Komplex trigonometrische Basisfunktion</td><td>\(k\). karmaşık harmonik taban fonksiyonu</td><td>\(k \in \mathbb{Z},\; |\hat{e}_k(x)| = 1\)</td></tr>
        <tr><td>\(c_k\)</td><td>\(k\)-ter Fourier-Koeffizient</td><td>\(f\)'nin \(\hat{e}_k\) üzerindeki iç çarpım projeksiyonu</td><td>\(c_k \in \mathbb{C}\)</td></tr>
        <tr><td>\(T_N f\)</td><td>\(N\)-tes Fourier-Polynom</td><td>\(-N\)'den \(+N\)'e kadar \(2N+1\) terimli kısmi toplam</td><td>Trigonometrik polinom</td></tr>
        <tr><td>\(a_k,\; b_k\)</td><td>Kosinus- / Sinus-Koeffizienten</td><td>Gerçel Fourier açılımının kosinüs ve sinüs ağırlıkları</td><td>\(k \in \mathbb{N}_0\) (\(b_0 = 0\))</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 2. LEMMA 8.4 & BEMERKUNG 8.5: REELLE FORM -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Gerçel Fourier Katsayıları \(a_k, b_k\) ve Dönüşüm — Lemma 8.4 &amp; Bemerkung 8.5</div>
    </div>
    <span class="slide-badge">Kap. 8.1 • Skript S. 61–62</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Karmaşık \(e^{ikx}\) ile çalışmak cebirsel olarak şahane olsa da, fiziksel ve gerçel fonksiyonlarda sonucu \(\cos(kx)\) ve \(\sin(kx)\) cinsinden görmek isteriz. Euler formülü \(e^{-ikx} = \cos(kx) - i\sin(kx)\) iki dünya arasındaki kusursuz çevirmendir! Tek kritik detay: \(\cos^2(kx)\)'in \([0,2\pi]\)'deki ortalaması \(\frac{1}{2}\) çıktığı için \(a_k, b_k\) tanımında başa \(\frac{1}{2\pi}\) değil <strong>\(\frac{1}{\pi}\)</strong> yazarız — ve bunun bedeli olarak \(k=0\) sabit teriminde <strong>\(\frac{a_0}{2}\)</strong> katsayısı gelir!</p>
  </div>

  <div class="formula-card">
    <h4>Lemma 8.4 — Gerçel &amp; Karmaşık Katsayı Dönüşümü (Skript S. 62)</h4>
    <p>\(f : \mathbb{R} \to \mathbb{C}\), \(2\pi\)-periyodik ve \([0,2\pi]\)'de R-integre edilebilir olsun. \(k \in \mathbb{Z}\) için:</p>
    \[ a_k := \frac{1}{\pi}\int_0^{2\pi} f(x)\cos(kx)\,dx, \qquad b_k := \frac{1}{\pi}\int_0^{2\pi} f(x)\sin(kx)\,dx. \]
    <p>Kosinüs çift (\(\cos(-kx)=\cos(kx)\)) ve sinüs tek (\(\sin(-kx)=-\sin(kx)\)) olduğundan tüm \(k \in \mathbb{N}_0\) için \(a_{-k} = a_k\) ve \(b_{-k} = -b_k\) (özellikle \(b_0 = 0\)) geçerlidir. Dönüşüm formülleri:</p>
    \[ \boxed{c_k = \frac{1}{2}(a_k - i b_k), \qquad c_{-k} = \frac{1}{2}(a_k + i b_k) \quad (k \in \mathbb{N}_0)} \qquad \Longleftrightarrow \qquad \boxed{a_k = c_k + c_{-k}, \qquad b_k = i(c_k - c_{-k})} \]
    <p>Özel durum \(k=0\): \(b_0 = 0 \implies c_0 = \frac{a_0}{2}\)! Ve \(N\). Fourier polinomunun gerçel gösterimi:</p>
    \[ T_N f(x) = \frac{a_0}{2} + \sum_{k=1}^N \Bigl(a_k\cos(kx) + b_k\sin(kx)\Bigr). \]
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: cₖ ve c₋ₖ Formüllerini Euler ile Türet">
      <p>Tanımda \(e^{-ikx} = \cos(kx) - i\sin(kx)\) açılımını doğrudan yerine yazalım:</p>
      \[ c_k = \frac{1}{2\pi}\int_0^{2\pi} f(x)\bigl(\cos(kx) - i\sin(kx)\bigr)\,dx = \frac{1}{2}\underbrace{\left(\frac{1}{\pi}\int_0^{2\pi} f(x)\cos(kx)\,dx\right)}_{a_k} - \frac{i}{2}\underbrace{\left(\frac{1}{\pi}\int_0^{2\pi} f(x)\sin(kx)\,dx\right)}_{b_k} = \frac{1}{2}(a_k - i b_k). \]
      <p>Benzer biçimde \(e^{+ikx} = \cos(kx) + i\sin(kx)\) koyunca \(c_{-k} = \frac{1}{2}(a_k + i b_k)\) elde edilir.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{2\pi} = \frac{1}{2} \cdot \frac{1}{\pi}\) çarpanını ayırarak \(a_k\) ve \(b_k\) tanımlarını doğrudan ortaya çıkardık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: T_N f(x)'i Simetrik +k ve −k Çiftleriyle Topla">
      <p>\(T_N f(x) = c_0 + \sum_{k=1}^N \bigl(c_k e^{ikx} + c_{-k} e^{-ikx}\bigr)\) toplamında her \(k \ge 1\) çiftini açalım:</p>
      \[ \begin{aligned} c_k e^{ikx} + c_{-k} e^{-ikx} &= \frac{1}{2}(a_k - i b_k)\bigl(\cos(kx) + i\sin(kx)\bigr) + \frac{1}{2}(a_k + i b_k)\bigl(\cos(kx) - i\sin(kx)\bigr) \\ &= \frac{1}{2}\bigl(a_k\cos kx + i a_k\sin kx - i b_k\cos kx + b_k\sin kx\bigr) \\ &\quad + \frac{1}{2}\bigl(a_k\cos kx - i a_k\sin kx + i b_k\cos kx + b_k\sin kx\bigr) \\ &= a_k\cos(kx) + b_k\sin(kx). \end{aligned} \]
      <p>Çapraz \(i\)'li terimler birbirini sıfırladı! Başa \(c_0 = \frac{a_0}{2}\)'yi koyduğumuzda \(T_N f(x) = \frac{a_0}{2} + \sum_{k=1}^N (a_k\cos kx + b_k\sin kx)\) kanıtlanır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Negatif ve pozitif frekans çifti \((c_k, c_{-k})\) birleşince \(-i^2 = +1\) sayesinde \(b_k\sin(kx)\) gerçel katsayıyla ortaya çıktı ve \(c_0\) terimi yalnız kaldığı için \(\frac{a_0}{2}\) katsayısını korudu.</div>
    </div>
  </div>

  <div class="formula-card">
    <h4>Bemerkung 8.5 — Neden \(\frac{1}{2\pi}\) Değil de \(\frac{1}{\pi}\) Normalizasyonu? (Skript S. 62)</h4>
    <p>\(\cos^2(kx) = \frac{1 + \cos(2kx)}{2}\) ve \(\sin^2(kx) = \frac{1 - \cos(2kx)}{2}\) olduğundan, \([0,2\pi]\) üzerinde \(k \ge 1\) için \(\int_0^{2\pi} \cos^2(kx)\,dx = \int_0^{2\pi} \sin^2(kx)\,dx = \pi\) çıkar! Bu yüzden <strong>\(\frac{1}{\pi}\)</strong> ile normalize ettiğimizde \(k, \ell \in \mathbb{N}\) için gerçel ortonormallik ilişkileri elde edilir:</p>
    \[ \frac{1}{\pi}\int_0^{2\pi} \cos(kx)\cos(\ell x)\,dx = \frac{1}{\pi}\int_0^{2\pi} \sin(kx)\sin(\ell x)\,dx = \delta_{k\ell}, \qquad \frac{1}{\pi}\int_0^{2\pi} \sin(kx)\cos(\ell x)\,dx = 0. \]
    <p><em>(Dikkat: \(k = \ell = 0\) için \(\frac{1}{\pi}\int_0^{2\pi} 1\cdot 1\,dx = 2 \neq 1\) çıkar — işte \(T_N f\)'deki \(\frac{a_0}{2}\) faktörünün tam matematiksel sebebi budur! Ayrıca Fourier katsayıları ataması <strong>doğrusaldır</strong>: \(f + \lambda g \mapsto c_k + \lambda d_k\).)</em></p>
  </div>
</div>

<!-- 3. LEMMA 8.6 (5 ALTIN KURAL) & DEF 8.7 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Fourier Katsayılarının 5 Altın Kuralı — Lemma 8.6 &amp; Definition 8.7</div>
    </div>
    <span class="slide-badge">Kap. 8.1 • Skript S. 62–63</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Klausur'da tüm integralleri körlemesine hesaplamak büyük zaman kaybıdır! Lemma 8.6 (Fourier hesap kuralları: gerçel \(f \Rightarrow c_{-k}=\overline{c_k}\); çift \(\Rightarrow b_k=0\); tek \(\Rightarrow a_k=0\); öteleme \(f(x+\tau)\mapsto e^{ik\tau}c_k\); türev \(f'\mapsto ik\,c_k\)) sana 5 süper kısayol verir: Fonksiyon <strong>çift</strong> ise tüm \(b_k\)'ler sıfırdır; <strong>tek</strong> ise tüm \(a_k\)'ler sıfırdır; fonksiyonu <strong>kaydırırsan</strong> yeni integral almana gerek yoktur, sadece \(e^{i\tau k}\) ile çarparsın; <strong>türev</strong> alırsan sadece \(ik\) ile çarparsın!</p>
  </div>

  <!-- EVEN/ODD SYMMETRY SVG -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 170" width="700" height="170" role="img" aria-label="Çift fonksiyon (b_k=0) ve tek fonksiyon (a_k=0) simetri karşılaştırması">
      <!-- Left: Even function -->
      <text x="165" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">(ii) Gerade: f(−x) = f(x) ⇒ bₖ = 0</text>
      <line x1="30" y1="125" x2="300" y2="125" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="165" y1="30" x2="165" y2="145" stroke="var(--text-muted)" stroke-width="1.3" />
      <text x="65" y="140" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−π</text>
      <text x="165" y="140" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="265" y="140" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+π</text>
      <!-- Symmetric V shape |x| -->
      <polyline points="65,45 165,125 265,45" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <text x="165" y="160" text-anchor="middle" font-size="11" fill="var(--text-muted)">Sadece cos(kx) kalır: aₖ = (2/π)∫₀^π f(x)cos(kx)dx</text>

      <!-- Divider -->
      <line x1="350" y1="12" x2="350" y2="162" stroke="var(--border)" stroke-dasharray="5,5" />

      <!-- Right: Odd function -->
      <text x="530" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">(iii) Ungerade: f(−x) = −f(x) ⇒ aₖ = 0</text>
      <line x1="395" y1="90" x2="665" y2="90" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="530" y1="30" x2="530" y2="145" stroke="var(--text-muted)" stroke-width="1.3" />
      <text x="430" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−π</text>
      <text x="530" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="630" y="104" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+π</text>
      <!-- Odd line y=x -->
      <line x1="430" y1="138" x2="630" y2="42" stroke="var(--accent-cyan)" stroke-width="2.8" />
      <circle cx="530" cy="90" r="3.5" fill="var(--accent-cyan)" />
      <text x="530" y="160" text-anchor="middle" font-size="11" fill="var(--text-muted)">Sadece sin(kx) kalır: bₖ = (2/π)∫₀^π f(x)sin(kx)dx</text>
    </svg>
    <div class="diagram-caption">Simetrik \([-\pi, \pi]\) aralığında çift fonksiyonların sinüsle, tek fonksiyonların kosinüsle çarpımı tek fonksiyon verir ve integrali sıfırlanır!</div>
  </div>

  <div class="formula-card">
    <h4>Lemma 8.6 — Tüm 5 Rechenregeln (İspat ve Örneklerle, Skript S. 62–63)</h4>
    <p>\(f : \mathbb{R} \to \mathbb{C}\), \(2\pi\)-periyodik ve \([0,2\pi]\)'de R-integre edilebilir olsun:</p>
    <div class="stepper">
      <div class="step-item" data-step-title="(i) Gerçel Fonksiyon (reellwertig): aₖ, bₖ ∈ ℝ ve cₖ = c̄₋ₖ">
        <p>\(f(x) \in \mathbb{R}\) ise \(a_k, b_k\) integrallerinin tamamı gerçel sayılardan oluşur, dolayısıyla \(a_k, b_k \in \mathbb{R}\). Ayrıca \(c_{-k}\) ifadesinin karmaşık eşleniğini alalım (\(\overline{f(x)} = f(x)\) ve \(\overline{e^{ikx}} = e^{-ikx}\)):</p>
        \[ \overline{c_{-k}} = \overline{\frac{1}{2\pi}\int_0^{2\pi} f(x)\,e^{ikx}\,dx} = \frac{1}{2\pi}\int_0^{2\pi} \overline{f(x)}\,\overline{e^{ikx}}\,dx = \frac{1}{2\pi}\int_0^{2\pi} f(x)\,e^{-ikx}\,dx = c_k. \]
        <p><em>Örnek:</em> \(f(x) = \cos(x) = \frac{1}{2}e^{ix} + \frac{1}{2}e^{-ix} \implies c_1 = \frac{1}{2} = \overline{c_{-1}}\). \(f(x) = \sin(x) = \frac{1}{2i}e^{ix} - \frac{1}{2i}e^{-ix} \implies c_1 = -\frac{i}{2},\; c_{-1} = +\frac{i}{2} = \overline{c_1}\).</p>
        <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Gerçel bir fonksiyon için yalnızca \(k \ge 0\) katsayılarını hesaplaman yeterlidir; negatif indisli \(c_{-k}\)'lar sadece karmaşık eşlenik alınarak bedavaya gelir!</div>
      </div>
      <div class="step-item" data-step-title="(ii) Çift Fonksiyon (gerade): f(x) = f(−x) ⇒ bₖ = 0 (∀k ∈ ℕ)">
        <p>Bemerkung 8.3 (\(2\pi\)-periyodik integral herhangi bir \([\delta, \delta+2\pi]\) (ör. \([-\pi, \pi]\)) aralığında alınabilir) ile integrali \([-\pi, \pi]\) aralığında yazalım. \(f(-x)=f(x)\) (çift) ve \(\sin(-kx) = -\sin(kx)\) (tek) olduğundan \(g(x) := f(x)\sin(kx)\) çarpımı <strong>tek</strong> bir fonksiyondur (\(g(-x) = -g(x)\)). Simetrik aralıkta tek fonksiyonun integrali sıfırdır:</p>
        \[ b_k = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(kx)\,dx = 0, \qquad a_k = \frac{2}{\pi}\int_0^{\pi} f(x)\cos(kx)\,dx \quad (\text{ve } c_k = c_{-k} = \frac{a_k}{2}). \]
        <p><em>Örnek:</em> \(f(x) = |x|\) (\([-\pi,\pi]\)) çift olduğundan tüm \(b_k = 0\) çıkar; sadece kosinüs terimleri kalır.</p>
        <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \([-\pi, 0]\) üzerindeki negatif alan ile \([0, \pi]\) üzerindeki pozitif alan birbirini iptal eder; \(a_k\) içinse iki yarım aynı olduğundan integral \(2\times\int_0^\pi\) şeklinde yarıya iner.</div>
      </div>
      <div class="step-item" data-step-title="(iii) Tek Fonksiyon (ungerade): f(x) = −f(−x) ⇒ aₖ = 0 (∀k ∈ ℕ₀)">
        <p>\(f(-x) = -f(x)\) (tek) ve \(\cos(-kx) = \cos(kx)\) (çift) olduğundan \(f(x)\cos(kx)\) çarpımı <strong>tek</strong> bir fonksiyondur:</p>
        \[ a_k = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(kx)\,dx = 0 \quad (\text{özellikle } a_0 = 0!), \qquad b_k = \frac{2}{\pi}\int_0^{\pi} f(x)\sin(kx)\,dx \quad (\text{ve } c_k = -\frac{i}{2}b_k = -c_{-k}). \]
        <p><em>Örnek:</em> Aşağıdaki Sägezahn fonksiyonu \(f(x) = \frac{\pi-x}{2}\) (\((0,2\pi)\)) tek fonksiyondur (\(f(-x) = f(2\pi-x) = \frac{\pi-(2\pi-x)}{2} = -\frac{\pi-x}{2} = -f(x)\)), dolayısıyla tüm \(a_k = 0\)!</p>
        <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek fonksiyonlarda ortalama değer \(a_0/2\) dâhil tüm kosinüs katsayıları otomatik olarak sıfırlanır; yalnızca saf sinüs serisi kalır.</div>
      </div>
      <div class="step-item" data-step-title="(iv) Kaydırma Kuralı (Verschiebung): f̃(x) := f(x + τ) ⇒ c̃ₖ = e^(iτk) cₖ">
        <p>\(\tilde{c}_k = \frac{1}{2\pi}\int_0^{2\pi} f(x+\tau)\,e^{-ikx}\,dx\) integralinde \(y = x + \tau\) (\(x = y - \tau,\; dy = dx\)) değişken değiştirmesi yapalım:</p>
        \[ \tilde{c}_k = \frac{1}{2\pi}\int_{\tau}^{2\pi + \tau} f(y)\,e^{-ik(y - \tau)}\,dy = e^{i\tau k}\cdot \frac{1}{2\pi}\int_{\tau}^{2\pi + \tau} f(y)\,e^{-iky}\,dy = e^{i\tau k}\,c_k. \]
        <p>Son adımda Bemerkung 8.3 (\(2\pi\)-periyodik integrandin aralığını \([\tau, 2\pi+\tau]\)'dan \([0,2\pi]\)'ye kaydırma) kullandık! <em>Örnek:</em> \(f(x)\) yerine \(f(x+\pi)\) koyarsak \(\tilde{c}_k = e^{i\pi k} c_k = (-1)^k c_k\); yani tek harmonikler işaret değiştirir, \(|c_k|\) mutlak değeri hiç değişmez!</p>
        <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Uzay/zaman kaydırması frekans katsayılarının büyüklüğünü (\(|c_k|\)) değiştirmez, yalnızca \(e^{i\tau k}\) kadar bir faz döndürmesi ekler!</div>
      </div>
      <div class="step-item" data-step-title="(v) Türev Kuralı (Ableitung): f ∈ C¹ (ve 2π-periyodik) ⇒ cₖ(f') = i k cₖ(f)">
        <p>\(f\) sürekli türevlenebilir ve \(2\pi\)-periyodik olduğu için \(f(2\pi) = f(0)\) sağlanır! Kısmi integrasyon (\(\int u' v = [uv] - \int u v'\), burada \(u'=f',\; v=e^{-ikx}\)) uygulayalım:</p>
        \[ \begin{aligned} c_k(f') &= \frac{1}{2\pi}\int_0^{2\pi} f'(x)\,e^{-ikx}\,dx \\ &= \frac{1}{2\pi}\Bigl[f(x)\,e^{-ikx}\Bigr]_0^{2\pi} - \frac{1}{2\pi}\int_0^{2\pi} f(x)\,(-ik)\,e^{-ikx}\,dx \\ &= \frac{1}{2\pi}\underbrace{\bigl(f(2\pi)\cdot 1 - f(0)\cdot 1\bigr)}_{=\,0\text{ (periyodiklik!)}} + i k \cdot \underbrace{\frac{1}{2\pi}\int_0^{2\pi} f(x)\,e^{-ikx}\,dx}_{=\,c_k(f)} = i k\,c_k(f). \end{aligned} \]
        <p><em>Sonuç:</em> \(f \in C^m\) ve \(2\pi\)-periyodik ise bu kural \(m\) kez uygulanır: \(c_k(f^{(m)}) = (ik)^m c_k(f)\), yani \(|c_k(f)| = \frac{|c_k(f^{(m)})|}{|k|^m}\) — <strong>fonksiyon ne kadar pürüzsüzse Fourier katsayıları o kadar hızlı sıfıra çöker!</strong></p>
        <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınır teriminin yok olması için \(f(2\pi)=f(0)\) (süreklilik + periyodiklik) şartı hayati önem taşır; eğer fonksiyon sınırda sıçrama yapıyorsa kısmi integrasyonun sınır terimi sıfır olmaz ve kural (v) doğrudan uygulanamaz!</div>
      </div>
    </div>
  </div>

  <div class="formula-card">
    <h4>Definition 8.7 — <span class="de-term" data-tr="Formal Fourier serisi: Henüz yakınsaklığı kanıtlanmadan sadece katsayılarıyla yazılan sonsuz toplam Tf.">Formale Fourierreihe</span> (Skript S. 63)</h4>
    <p>\(f : \mathbb{R} \to \mathbb{C}\), \(2\pi\)-periyodik ve \([0,2\pi]\)'de R-integre edilebilir olmak üzere aşağıdaki ifadeye \(f\)'nin <strong>formal Fourier serisi</strong> denir:</p>
    \[ Tf := \sum_{k\in\mathbb{Z}} c_k\,\hat{e}_k = \sum_{k\in\mathbb{Z}} \langle f, \hat{e}_k \rangle\,\hat{e}_k. \]
    <p><em>Neden "formal"?</em> Çünkü katsayılar \(c_k\) her R-integre edilebilir fonksiyon için tanımlı olsa da, \(T_N f(x)\)'in her \(x\)'te gerçekten \(f(x)\)'e yakınsayıp yakınsamadığı (yakınsaklık teorisi — Kap. 8.5) henüz kanıtlanmamıştır!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">Kap. 8.1 Klausur Tuzakları — Puan Kaybettiren 3 Klasik Hata!</div>
    <ul>
      <li><strong>Tuzak 1 — \(\frac{a_0}{2}\) ile \(c_0\) Karışıklığı:</strong> \(a_0 = \frac{1}{\pi}\int_0^{2\pi} f(x)\,dx\) formülünde payda \(\pi\)'dir, ama seride sabit terim <strong>\(\frac{a_0}{2} = c_0 = \frac{1}{2\pi}\int_0^{2\pi} f(x)\,dx\)</strong> olarak yazılır! Sabit terime \(a_0\) yazmak \(2\) kat hata yaptırır.</li>
      <li><strong>Tuzak 2 — \(k = 0\) İçin \(1/k\) Bölme Hatası:</strong> \(a_k\) integrali hesaplanırken paydada \(k\) veya \(k^2\) çıkar; bu formüle \(k=0\) koyamazsın — \(a_0\)'ı mutlaka ayrı bir integral olarak hesapla!</li>
      <li><strong>Tuzak 3 — Sıçramalı Fonksiyonda Türev Kuralı (Lemma 8.6 (v) — türev kuralı: sürekli \(2\pi\)-periyodik \(C^1\) fonksiyon için \(c_k(f') = ik\,c_k(f)\)):</strong> \(c_k(f') = ik c_k(f)\) kuralı yalnızca \(f \in C^1\) ve \(2\pi\)-periyodik (yani uçlarda \(f(0)=f(2\pi)\) sürekli) ise geçerlidir! Sägezahn gibi \(0\)'da sıçrama yapan bir fonksiyona bu kural doğrudan uygulanırsa kısmi integrasyondaki sınır terimi sıfır olmaz ve yanlış katsayı çıkar!</li>
    </ul>
  </div>
</div>

<!-- 4. KAP 8.2: ZWEI WICHTIGE BEISPIELE ZU FUSS -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. İki Önemli Örnek "Yaya Olarak" (Zu Fuß): Sägezahn &amp; İntegrali — Lemma 8.8 &amp; 8.9</div>
    </div>
    <span class="slide-badge">Kap. 8.2 (= eski 7.2) • Skript S. 63–64</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Genel yakınsaklık teoremlerini kurmadan önce, iki temel örneği doğrudan çıplak elle (<em>zu Fuß</em>) tam olarak hesaplayacağız! Birincisi <span class="de-term" data-tr="Testere dişi fonksiyonu: (0,2π)'de (π−x)/2 doğrusu olan, 0 ve 2π'de sıçrama yapan 2π-periyodik fonksiyon.">Sägezahn</span> (testere dişi): sıçramalı olduğu için her yerde değil, sıçrama noktaları \(0\) ve \(2\pi\)'den \(\delta\) kadar uzakta <strong>düzgün</strong> yakınsar. İkincisi ise testere dişinin integrali olan <strong>sürekli parabol</strong> \(\frac{(\pi-x)^2}{4}\): integral almak keskin sıçramayı yumuşattığı için katsayılar \(1/k\)'dan \(1/k^2\)'ye hızlanır ve M-Testiyle <strong>tüm \([0,2\pi]\)'de düzgün yakınsaklık</strong> gelir!</p>
  </div>

  <!-- SAWTOOTH SVG -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 180" width="700" height="180" role="img" aria-label="Sägezahn testere dişi fonksiyonu f(x) = (π−x)/2 grafiği">
      <defs>
        <marker id="k8-saw-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <text x="350" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Sägezahn (Testere Dişi): f(x) = (π − x)/2 on (0, 2π), f(0) = 0</text>
      <!-- Uniform window highlight [δ, 2π-δ] -->
      <rect x="275" y="34" width="150" height="112" fill="var(--accent-green-bg)" fill-opacity="0.7" rx="4" />
      <text x="350" y="48" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--accent-green)">[δ, 2π−δ]: Düzgün Yakınsak!</text>
      <!-- Axes -->
      <line x1="35" y1="90" x2="665" y2="90" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k8-saw-arr)" />
      <line x1="250" y1="156" x2="250" y2="26" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k8-saw-arr)" />
      <text x="672" y="94" font-size="11" fill="var(--text-muted)">x</text>
      <!-- Ticks -->
      <text x="50" y="106" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−2π</text>
      <text x="150" y="106" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−π</text>
      <text x="242" y="106" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">0</text>
      <text x="350" y="106" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">π</text>
      <text x="450" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">2π</text>
      <text x="550" y="106" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">3π</text>
      <text x="650" y="106" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">4π</text>
      <text x="240" y="44" text-anchor="end" font-size="10.5" fill="var(--text-muted)">+π/2</text>
      <text x="240" y="142" text-anchor="end" font-size="10.5" fill="var(--text-muted)">−π/2</text>
      <!-- Sawtooth branches -->
      <line x1="50" y1="40" x2="250" y2="140" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <line x1="250" y1="40" x2="450" y2="140" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <line x1="450" y1="40" x2="650" y2="140" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- Open circles at jump limits & filled dots at 0, 2π -->
      <circle cx="250" cy="40" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="250" cy="140" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="450" cy="40" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="450" cy="140" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="250" cy="90" r="4.5" fill="var(--accent-red)" />
      <circle cx="450" cy="90" r="4.5" fill="var(--accent-red)" />
      <text x="275" y="166" font-size="10.5" font-weight="700" fill="var(--accent-red)">Sıçrama noktaları 0, ±2π'de orta değer f(0) = 0</text>
    </svg>
  </div>

  <h3>Örnek 1: Sägezahn ve Lemma 8.8 (Dirichlet Toplamının Geometrik Seri İspatı!)</h3>
  <p>Ele aldığımız \(2\pi\)-periyodik fonksiyon:</p>
  <div class="formula-card">
    \[ f(x) := \begin{cases} 0, & x = 0 \\ \frac{\pi - x}{2}, & x \in (0,\, 2\pi) \end{cases} \qquad \Longrightarrow \qquad f(x) = \sum_{k=1}^\infty \frac{\sin(kx)}{k} \quad \forall x \in \mathbb{R}. \]
    <p><em>Katsayı kontrolü (Nereden çıktı bu seri?):</em> \(f\) tek olduğundan Lemma 8.6 (iii) (tek fonksiyon kuralı: \(f(-x)=-f(x) \implies a_k = 0\)) ile \(a_k = 0\). \(b_k\) için kısmi integrasyon (\(u = \frac{\pi-x}{2},\; v' = \sin(kx) \implies u'=-\frac{1}{2},\; v=-\frac{\cos(kx)}{k}\)):</p>
    \[ b_k = \frac{1}{\pi}\int_0^{2\pi} \frac{\pi - x}{2}\sin(kx)\,dx = \frac{1}{\pi}\left[-\frac{(\pi-x)\cos(kx)}{2k}\right]_0^{2\pi} - \frac{1}{2\pi k}\underbrace{\int_0^{2\pi}\cos(kx)\,dx}_{=\,0} = \frac{1}{\pi}\left(\frac{\pi\cdot 1}{2k} + \frac{\pi\cdot 1}{2k}\right) = \frac{1}{k}. \]
  </div>

  <div class="formula-card">
    <h4>Lemma 8.8 — <span class="de-term" data-tr="Dirichlet toplamı (çekirdeği): Karmaşık üstel toplamın kapalı sinüs oranı formülü.">Dirichlet-Summe</span> (Skript S. 63)</h4>
    <p>\(x \notin 2\pi\mathbb{Z}\) (yani \(\sin\frac{x}{2} \neq 0\)) için:</p>
    \[ \boxed{\sum_{|k|\le N} e^{ikx} = \frac{\sin\!\left(\left(N + \frac{1}{2}\right)x\right)}{\sin\frac{x}{2}}.} \]
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Lemma 8.8 (Dirichlet toplamı: ∑_{|k|≤N} e^(ikx) = sin((N+½)x) / sin(x/2)) İspatı (Adım 1): Geometrik Seri Olarak Yaz">
      <p>Toplam \(-N\)'den \(+N\)'e kadar \(2N+1\) terim içerir. En küçük kuvvet olan \(e^{-iNx}\)'i parantez dışına alıp \(j = k + N\) (yani \(j = 0, 1, \dots, 2N\)) ve \(q := e^{ix}\) (\(x \notin 2\pi\mathbb{Z} \implies q \neq 1\)) diyelim:</p>
      \[ \sum_{k=-N}^{N} e^{ikx} = e^{-iNx} \sum_{j=0}^{2N} (e^{ix})^j = e^{-iNx} \cdot \frac{1 - e^{i(2N+1)x}}{1 - e^{ix}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Negatiften pozitife giden toplamı standart sonlu geometrik seri formülü \(\sum_{j=0}^{M} q^j = \frac{1-q^{M+1}}{1-q}\) kalıbına soktuk (\(M = 2N\)).</div>
    </div>
    <div class="step-item" data-step-title="Lemma 8.8 (Dirichlet toplamı: ∑_{|k|≤N} e^(ikx) = sin((N+½)x) / sin(x/2)) İspatı (Adım 2): Simetrik Üsleri Çekip Sinüsleri Yakala">
      <p>\(e^{-iNx}\) çarpanını paya dağıtalım: \(e^{-iNx} - e^{i(N+1)x}\). Şimdi paydan \(e^{i x/2}\) ve paydadan da \(e^{i x/2}\) ortak çarpanını çekelim (ikisinden aynı çarpan çekilince sadeleşir!):</p>
      \[ \begin{aligned} \sum_{|k|\le N} e^{ikx} &= \frac{e^{-iNx} - e^{i(N+1)x}}{1 - e^{ix}} = \frac{e^{ix/2}\Bigl(e^{-i(N+\frac{1}{2})x} - e^{+i(N+\frac{1}{2})x}\Bigr)}{e^{ix/2}\Bigl(e^{-ix/2} - e^{+ix/2}\Bigr)} \\ &= \frac{-2i\sin\!\left(\left(N + \frac{1}{2}\right)x\right)}{-2i\sin\!\left(\frac{x}{2}\right)} = \frac{\sin\!\left(\left(N + \frac{1}{2}\right)x\right)}{\sin\frac{x}{2}}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Euler sinüs formülü \(e^{i\alpha} - e^{-i\alpha} = 2i\sin(\alpha)\) (ve ters işareti \(-2i\sin(\alpha)\)) tam simetrik üsler ister; \(e^{ix/2}\)'yi hem paydan hem paydadan çekerek hem simetriyi kurduk hem \(e^{ix/2}\)'yi ve \(-2i\)'yi sadeleştirdik!</div>
    </div>
    <div class="step-item" data-step-title="Sägezahn Yakınsaklığı (Adım 3): Kısmi Toplamı İntegrale Çevir">
      <p>Her \(k \ge 1\) için \(\int_\pi^x \cos(ky)\,dy = \frac{\sin(kx) - \sin(k\pi)}{k} = \frac{\sin(kx)}{k}\) (çünkü \(\sin(k\pi)=0\)). Ayrıca \(\sum_{|k|\le N} e^{iky} = 1 + 2\sum_{k=1}^N \cos(ky)\) olduğundan \(\sum_{k=1}^N \cos(ky) = \frac{1}{2}\left(\sum_{|k|\le N} e^{iky} - 1\right)\):</p>
      \[ \begin{aligned} \sum_{k=1}^N \frac{\sin(kx)}{k} &= \int_\pi^x \sum_{k=1}^N \cos(ky)\,dy = \int_\pi^x \frac{1}{2}\left(\sum_{|k|\le N} e^{iky} - 1\right) dy \\ &= \frac{1}{2}\int_\pi^x \frac{\sin\!\left(\left(N + \frac{1}{2}\right)y\right)}{\sin\frac{y}{2}}\,dy - \frac{x - \pi}{2} \\ &= \frac{1}{2}\int_\pi^x \frac{\sin\!\left(\left(N + \frac{1}{2}\right)y\right)}{\sin\frac{y}{2}}\,dy + \frac{\pi - x}{2}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{\pi-x}{2}\) hedef fonksiyonunu tam olarak dışarı ayırdık! Artık geriye kalan tek şey, baştaki integralin \(x \in [\delta, 2\pi-\delta]\) aralığında düzgün olarak sıfıra gittiğini göstermek. (Not: Skript S. 63'ün son satırında integralin önündeki \(\frac{1}{2}\) sabiti yazım gereği düşmüş olsa da sıfıra giden integrali etkilemez; biz tam doğru \(\frac{1}{2}\) katsayısıyla takip ediyoruz.)</div>
    </div>
    <div class="step-item" data-step-title="Sägezahn Yakınsaklığı (Adım 4): Kısmi İntegrasyonla [δ, 2π−δ]'da Düzgün Sıfıra Gidiş">
      <p>Herhangi bir \(\delta > 0\) sabitleyelim ve \(x \in [\delta, 2\pi-\delta]\) alalım. Bu aralıkta \(\frac{y}{2} \in [\frac{\delta}{2}, \pi - \frac{\delta}{2}]\) olduğundan \(\sin\frac{y}{2} \ge \sin\frac{\delta}{2} > 0\)'dır! Dolayısıyla \(\varphi(y) := \frac{1}{\sin(y/2)}\) ve türevi \(\varphi'(y) = -\frac{\cos(y/2)}{2\sin^2(y/2)}\), \([\delta, 2\pi-\delta]\) üzerinde sınırlıdır (\(|\varphi(y)| \le M_0,\; |\varphi'(y)| \le M_1\)).</p>
      <p>\(\sin\!\left((N+\frac{1}{2})y\right) = -\frac{d}{dy}\left(\frac{\cos((N+\frac{1}{2})y)}{N+\frac{1}{2}}\right)\) yazarak kısmi integrasyon yapalım:</p>
      \[ \begin{aligned} \int_\pi^x \varphi(y)\sin\!\left(\left(N+\frac{1}{2}\right)y\right) dy &= -\int_\pi^x \varphi(y)\,\frac{d}{dy}\frac{\cos\!\left((N+\frac{1}{2})y\right)}{N + \frac{1}{2}}\,dy \\ &= -\left[\frac{\varphi(y)\cos\!\left((N+\frac{1}{2})y\right)}{N + \frac{1}{2}}\right]_{y=\pi}^{x} + \int_\pi^x \frac{\varphi'(y)\cos\!\left((N+\frac{1}{2})y\right)}{N + \frac{1}{2}}\,dy. \end{aligned} \]
      <p>\(|\cos(\dots)| \le 1\) ile mutlak değer tahmini yapalım:</p>
      \[ \left|\int_\pi^x \frac{\sin((N+\frac{1}{2})y)}{\sin(y/2)}\,dy\right| \le \frac{2 M_0 + 2\pi M_1}{N + \frac{1}{2}} \xrightarrow{N\to\infty} 0 \quad (x\text{'ten bağımsız!}). \]
      <p>Dolayısıyla seri her \([\delta, 2\pi-\delta]\) aralığında \(\frac{\pi-x}{2}\)'ye <strong>düzgün yakınsar</strong>! Ayrıca \(x = 0\) (ve \(2\pi m\)) noktalarında \(\sum_{k=1}^\infty \frac{\sin(0)}{k} = 0 = f(0)\) olduğundan tüm \(\mathbb{R}\)'de noktasal eşitlik sağlanır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kısmi integrasyon hızlı salınan sinüsü integre ederken paydaya kocaman bir \(N + \frac{1}{2}\) faktörü çıkardı! \(\varphi\) ve \(\varphi'\) sıçramadan \(\delta\) uzakta sınırlı kaldığı için tüm hata \(\mathcal{O}(1/N)\) hızıyla düzgünce sıfıra indi.</div>
    </div>
  </div>

  <h3>Örnek 2: Sägezahn'ın İntegrali — Lemma 8.9 (Skript S. 64)</h3>
  <p>Şimdi \([0, 2\pi]\) üzerinde \(F(x) := \frac{(\pi - x)^2}{4}\) olarak tanımlanan \(2\pi\)-periyodik sürekli parabolü inceleyelim:</p>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: F(x)'i Sägezahn'ın İntegrali Olarak Yaz ve Toplamla İntegrali Yer Değiştir">
      <p>\(\frac{d}{dy}\left(\frac{(\pi-y)^2}{4}\right) = -\frac{\pi - y}{2}\) ve \(y = \pi\)'de \(\frac{(\pi-\pi)^2}{4} = 0\) olduğundan her \(x \in (0, 2\pi)\) için:</p>
      \[ \frac{(\pi - x)^2}{4} = \int_\pi^x \frac{d}{dy}\frac{(\pi - y)^2}{4}\,dy = -\int_\pi^x \frac{\pi - y}{2}\,dy = -\int_\pi^x \sum_{k=1}^\infty \frac{\sin(ky)}{k}\,dy. \]
      <p>Sabit bir \(x \in (0, 2\pi)\) için \(\pi\) ile \(x\) arasındaki kapalı aralık tamamen bir \([\delta, 2\pi-\delta]\) içine sığar; orada Sägezahn serisi <strong>düzgün yakınsadığı</strong> için Satz 7.6 (limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\)) ile integral ve toplamı güvenle yer değiştirebiliriz:</p>
      \[ \frac{(\pi - x)^2}{4} = -\sum_{k=1}^\infty \int_\pi^x \frac{\sin(ky)}{k}\,dy = \sum_{k=1}^\infty \left[\frac{\cos(ky)}{k^2}\right]_{y=\pi}^{x} = \sum_{k=1}^\infty \frac{\cos(kx)}{k^2} - \sum_{k=1}^\infty \frac{\cos(k\pi)}{k^2}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\cos(k\pi) = (-1)^k\) olduğundan sondaki eksi işaretiyle \(-\frac{(-1)^k}{k^2} = \frac{(-1)^{k+1}}{k^2}\) elde ederiz! Bu terim \(x\)'ten bağımsız bir sabit \(C\) üretir.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: M-Testi ve Süreklilikle Eşitliği Uç Noktalara [0, 2π] Genişlet">
      <p>Böylece tüm \(x \in (0, 2\pi)\) için \(\frac{(\pi-x)^2}{4} = \sum_{k=1}^\infty \frac{\cos(kx)}{k^2} + C\) (burada \(C = \sum_{k=1}^\infty \frac{(-1)^{k+1}}{k^2}\)) bulduk. Şimdi Weierstraß M-Testini (Satz 7.9 — Weierstraß M-Testi: \(|g_k(x)| \le M_k\) ve \(\sum M_k < \infty \implies \sum g_k(x)\) düzgün (ve mutlak) yakınsar) uygulayalım:</p>
      \[ \left|\frac{\cos(kx)}{k^2}\right| \le \frac{1}{k^2} =: M_k \quad \forall x \in \mathbb{R}, \qquad \sum_{k=1}^\infty \frac{1}{k^2} < \infty. \]
      <p>O hâlde \(\sum_{k=1}^\infty \frac{\cos(kx)}{k^2}\) tüm \(\mathbb{R}\) üzerinde <strong>düzgün yakınsar</strong> ve Satz 7.4 (limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir) gereği sürekli bir fonksiyondur! Sol taraf \(\frac{(\pi-x)^2}{4}\) de \([0,2\pi]\) üzerinde sürekli olduğuna göre, açık aralık \((0,2\pi)\)'deki eşitlik limit alınarak uç noktalar \(x=0\) ve \(x=2\pi\)'ye de taşınır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki sürekli fonksiyon açık \((0,2\pi)\) aralığında her noktada eşitse, uç noktalardaki limitleri de eşit olmak zorundadır — böylece Lemma 8.9 (Sägezahn integrali: \(\frac{(\pi-x)^2}{4} = \sum_{k=1}^\infty \frac{\cos(kx)}{k^2} + \frac{\pi^2}{12}\) (\(x\in[0,2\pi]\))) tüm kapalı \([0,2\pi]\) aralığında kesinlik kazanır!</div>
    </div>
  </div>

  <div class="formula-card">
    <h4>Lemma 8.9 — Sägezahn'ın İntegrali (Skript S. 64)</h4>
    \[ \boxed{\frac{(\pi - x)^2}{4} = \sum_{k=1}^\infty \frac{\cos(kx)}{k^2} + C \quad \forall x \in [0, 2\pi], \qquad C = \sum_{k=1}^\infty \frac{(-1)^{k+1}}{k^2}.} \]
    <p>Bu seri tüm \([0,2\pi]\) (ve \(\mathbb{R}\)) üzerinde <strong>düzgün yakınsar</strong>! <em>(Bir sonraki modülde Parseval ile \(C = \frac{\pi^2}{12}\) değerini tam olarak hesaplayacağız!)</em></p>
  </div>
</div>

<!-- REZEPT + 1'E 1 PRATİK (SORU TİPİ 3) -->
<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 3 (Kap. 8.1–8.2): Fourier Serisi Hesabı (\(a_k, b_k, c_k\)) — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana \(2\pi\) (veya \(T\)) periyotlu bir \(f(x)\) verilip <em>"Berechnen Sie die (reelle/komplexe) Fourierreihe"</em> sorulur.</p>
  <ol>
    <li><strong>Periyot Kontrolü:</strong> Periyot \(T \neq 2\pi\) ise \(\tilde{f}(y) = f\!\left(\frac{T}{2\pi}y\right)\) ile \(2\pi\)'ye ölçekle (veya doğrudan \(\omega = \frac{2\pi}{T}\) kullan).</li>
    <li><strong>Simetri Taraması (Lemma 8.6 — Fourier hesap kuralları: gerçel \(f \Rightarrow c_{-k}=\overline{c_k}\); çift \(\Rightarrow b_k=0\); tek \(\Rightarrow a_k=0\); öteleme \(f(x+\tau)\mapsto e^{ik\tau}c_k\); türev \(f'\mapsto ik\,c_k\)):</strong> Grafiği \([-\pi, \pi]\)'de kabaca çiz! <strong>Çift</strong> ise hemen \(b_k = 0\) yaz ve \(a_k = \frac{2}{\pi}\int_0^\pi f(x)\cos(kx)\,dx\) hesapla; <strong>Tek</strong> ise hemen \(a_k = 0\) yaz ve \(b_k = \frac{2}{\pi}\int_0^\pi f(x)\sin(kx)\,dx\) hesapla!</li>
    <li><strong>\(k = 0\) Terimini AYRI Hesapla!</strong> İntegralde paydada \(k\) çıkacağı için \(a_0 = \frac{1}{\pi}\int_{-\pi}^\pi f(x)\,dx\) terimini mutlaka ayrı hesapla ve formüle <strong>\(\frac{a_0}{2}\)</strong> olarak yerleştir!</li>
    <li><strong>Trigonometrik Sınır Sadeleştirmeleri:</strong> \(\sin(k\pi) = 0\), \(\cos(k\pi) = (-1)^k\), \(\cos(2k\pi) = 1\). Çıkan \((-1)^k - 1\) ifadesini çift \(k\) için \(0\), tek \(k = 2m+1\) için \(-2\) diye sadeleştir.</li>
    <li><strong>\(c_k\) İsteniyorsa:</strong> Sıfırdan integral alma; Lemma 8.4 (gerçel–karmaşık Fourier dönüşümü: \(c_0 = \frac{a_0}{2}\), \(c_k = \frac{1}{2}(a_k - ib_k)\), \(c_{-k} = \frac{1}{2}(a_k + ib_k)\) (\(a_k = c_k+c_{-k}\), \(b_k = i(c_k-c_{-k})\))) ile \(c_0 = \frac{a_0}{2}\) ve \(k \ge 1\) için \(c_k = \frac{1}{2}(a_k - i b_k),\; c_{-k} = \frac{1}{2}(a_k + i b_k)\) dönüşümünü kullan!</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma (Soru Tipi 3 — Üçgen Dalga \(f(x) = |x|\))</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\([-\pi, \pi]\) aralığında \(f(x) = |x|\) olarak tanımlanıp tüm \(\mathbb{R}\)'ye \(2\pi\)-periyodik genişletilen fonksiyon veriliyor.</p>
  <ol>
    <li>Simetri kuralını (Lemma 8.6 — Fourier hesap kuralları: gerçel \(f \Rightarrow c_{-k}=\overline{c_k}\); çift \(\Rightarrow b_k=0\); tek \(\Rightarrow a_k=0\); öteleme \(f(x+\tau)\mapsto e^{ik\tau}c_k\); türev \(f'\mapsto ik\,c_k\)) kullanarak gerçel Fourier katsayıları \(a_0\), \(a_k\) (\(k \ge 1\)) ve \(b_k\) değerlerini eksiksiz hesaplayınız.</li>
    <li>Karmaşık Fourier katsayıları \(c_k\) (\(k \in \mathbb{Z}\)) değerlerini Lemma 8.4 (gerçel–karmaşık Fourier dönüşümü: \(c_0 = \frac{a_0}{2}\), \(c_k = \frac{1}{2}(a_k - ib_k)\), \(c_{-k} = \frac{1}{2}(a_k + ib_k)\) (\(a_k = c_k+c_{-k}\), \(b_k = i(c_k-c_{-k})\))) ile yazınız.</li>
    <li>Elde ettiğin serinin tüm \(\mathbb{R}\)'de düzgün yakınsadığını Weierstraß M-Testi ile doğrulayınız.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(f(-x) = |-x| = |x| = f(x)\) olduğu için fonksiyon <strong>çifttir</strong> (gerade)! O hâlde Lemma 8.6 (ii) (çift fonksiyon kuralı: \(f(-x)=f(x) \implies b_k = 0\)) gereği tüm \(b_k = 0\)'dır ve \(a_k\) integrali \([0, \pi]\) üzerinde \(|x| = x\) alınarak yarıya iner.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(k = 0\) için \(a_0 = \frac{2}{\pi}\int_0^\pi x\,dx\). \(k \ge 1\) için \(a_k = \frac{2}{\pi}\int_0^\pi x\cos(kx)\,dx\) integralini kısmi integrasyonla (\(u = x,\; v' = \cos(kx)\)) hesapla; \(\cos(k\pi) = (-1)^k\) kullan.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(a_0 = \pi\) (yani sabit terim \(\frac{a_0}{2} = \frac{\pi}{2}\)), çift \(k \ge 2\) için \(a_k = 0\), tek \(k = 2m+1\) için \(a_{2m+1} = -\frac{4}{\pi(2m+1)^2}\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Simetri ve Gerçel Katsayılar:</strong></p>
      <p>\(f(-x) = |-x| = |x| = f(x)\) olduğundan \(f\) <strong>çift</strong> bir fonksiyondur. Lemma 8.6 (ii) (çift fonksiyon kuralı: \(f(-x)=f(x) \implies b_k = 0\)) ile tüm \(k \ge 1\) için \(b_k = 0\).</p>
      <ul>
        <li><strong>\(k = 0\):</strong>
          \[ a_0 = \frac{2}{\pi}\int_0^\pi x\,dx = \frac{2}{\pi}\left[\frac{x^2}{2}\right]_0^\pi = \frac{2}{\pi}\cdot\frac{\pi^2}{2} = \pi \implies \frac{a_0}{2} = \frac{\pi}{2}. \]
        </li>
        <li><strong>\(k \ge 1\):</strong> Kısmi integrasyon (\(u = x \implies u' = 1;\; v' = \cos(kx) \implies v = \frac{\sin(kx)}{k}\)):
          \[ \begin{aligned} a_k &= \frac{2}{\pi}\int_0^\pi x\cos(kx)\,dx = \frac{2}{\pi}\left(\left[x\frac{\sin(kx)}{k}\right]_0^\pi - \int_0^\pi \frac{\sin(kx)}{k}\,dx\right) \\ &= \frac{2}{\pi}\left(0 - \left[-\frac{\cos(kx)}{k^2}\right]_0^\pi\right) = \frac{2}{\pi}\cdot \frac{\cos(k\pi) - \cos(0)}{k^2} = \frac{2\bigl((-1)^k - 1\bigr)}{\pi k^2}. \end{aligned} \]
          Çift \(k\) için \((-1)^k - 1 = 0 \implies a_k = 0\). Tek \(k = 2m+1\) (\(m\in\mathbb{N}_0\)) için \((-1)^k - 1 = -2 \implies a_{2m+1} = -\frac{4}{\pi(2m+1)^2}\).
        </li>
      </ul>
      <p>Gerçel Fourier serisi:</p>
      \[ Tf(x) = \frac{\pi}{2} - \frac{4}{\pi}\sum_{m=0}^\infty \frac{\cos\bigl((2m+1)x\bigr)}{(2m+1)^2}. \]

      <p><strong>2. Karmaşık Katsayılar \(c_k\):</strong></p>
      <p>Lemma 8.4 (gerçel–karmaşık Fourier dönüşümü: \(c_0 = \frac{a_0}{2}\), \(c_k = \frac{1}{2}(a_k - ib_k)\), \(c_{-k} = \frac{1}{2}(a_k + ib_k)\) (\(a_k = c_k+c_{-k}\), \(b_k = i(c_k-c_{-k})\))) ve \(b_k = 0\) sayesinde \(c_0 = \frac{a_0}{2} = \frac{\pi}{2}\) ve \(k \neq 0\) için \(c_k = \frac{1}{2}a_{|k|}\):</p>
      \[ c_0 = \frac{\pi}{2}, \qquad c_k = \begin{cases} 0, & k \neq 0 \text{ çift} \\ -\frac{2}{\pi k^2}, & k \text{ tek} \end{cases}. \]

      <p><strong>3. M-Testi ile Düzgün Yakınsaklık:</strong></p>
      <p>Her \(x \in \mathbb{R}\) için \(\left|-\frac{4}{\pi}\frac{\cos((2m+1)x)}{(2m+1)^2}\right| \le \frac{4}{\pi(2m+1)^2} =: M_m\) ve \(\sum_{m=0}^\infty \frac{1}{(2m+1)^2} \le \sum_{k=1}^\infty \frac{1}{k^2} < \infty\) olduğundan Satz 7.9 (Weierstraß M-Testi) ile seri tüm \(\mathbb{R}\) üzerinde <strong>düzgün yakınsar</strong>!</p>

      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung (El İle Sağlama)</div>
        <p>\(x = 0\)'da \(|0| = 0\) olduğundan \(0 = \frac{\pi}{2} - \frac{4}{\pi}\sum_{m=0}^\infty \frac{1}{(2m+1)^2} \implies \sum_{m=0}^\infty \frac{1}{(2m+1)^2} = \frac{\pi^2}{8} \approx 1{,}2337\). İlk üç terim: \(1 + \frac{1}{9} + \frac{1}{25} \approx 1{,}151\) — \(\frac{\pi^2}{8}\)'e yaklaşıyor! Ayrıca \(a_0/2 = \frac{\pi}{2}\), tabanı \(2\pi\) yüksekliği \(\pi\) olan üçgen dalganın ortalama değeridir — geometrik olarak da %100 doğru!</p>
      </div>
    </div>
  </details>
</div>

<!-- MINI QUIZ -->
<div class="mini-quiz" data-ans="3">
  <div class="mq-q"><strong>Anlama Kontrolü (Kap. 8.1–8.2):</strong> \(2\pi\)-periyodik, gerçel değerli ve <strong>tek</strong> (<em>ungerade</em>, \(f(-x) = -f(x)\)) bir fonksiyonun Fourier katsayıları için aşağıdakilerden hangisi <strong>her zaman</strong> doğrudur?</div>
  <button type="button" class="mq-opt" data-idx="0">A) Tüm \(b_k = 0\) ve \(c_k \in \mathbb{R}\).</button>
  <button type="button" class="mq-opt" data-idx="1">B) \(a_0\) sıfırdan farklı olabilir ama \(k \ge 1\) için \(a_k = 0\).</button>
  <button type="button" class="mq-opt" data-idx="2">C) \(c_k = c_{-k}\) ve \(c_k \in \mathbb{R}\).</button>
  <button type="button" class="mq-opt" data-idx="3">D) \(k = 0\) dâhil tüm \(a_k = 0\), \(b_k \in \mathbb{R}\) ve \(c_k = -\frac{i}{2}b_k\) (saf sanal!) olur.</button>
  <div class="mq-fb" data-fb-correct="✓ Doğru! Lemma 8.6 (i) (gerçel fonksiyon kuralı: f(x)∈ℝ ⇒ aₖ, bₖ∈ℝ ve cₖ = c̄₋ₖ) ve (iii) birleştirildiğinde: f tek olduğu için k=0 dâhil tüm aₖ=0, f gerçel olduğu için bₖ∈ℝ ve Lemma 8.4 (gerçel–karmaşık dönüşüm: c₀ = a₀/2, cₖ = ½(aₖ − ibₖ), c₋ₖ = ½(aₖ + ibₖ)) ile cₖ = ½(0 − i bₖ) = −(i/2)bₖ saf sanal çıkar!" data-fb-wrong="✗ Yanlış! Tek fonksiyonda a₀ = (1/π)∫_{-π}^{π} f(x)dx = 0 da dâhil TÜM aₖ'lar sıfırdır! Ayrıca cₖ = ½(aₖ − ibₖ) = −(i/2)bₖ saf sanal olur (D şıkkı)."></div>
</div>

<div style="text-align:right;margin-top:16px"><button class="done-toggle" data-done="sec-hm3-k8-poly" type="button">☐ Tamamlandı İşaretle</button></div>
`;

/* ============================================================================
   HÖMA 3 — KAPITEL 8.5 (= ALTE NR. 7.5, SKRIPT S. 72–75)
   + KAP. 8.3 BESSEL & PARSEVAL KÖPRÜSÜ (SKRIPT S. 65–69)
   DIRICHLET-KERN, PUNKTWEISE & GLEICHMÄSSIGE KONVERGENZ, SATZ 8.21, 8.25, 8.26
   ============================================================================ */
window.SECTIONS['sec-hm3-k8-konv'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 8.5 • Skript S. 72–75</span>
    <span class="hero-tag">WS 2026/27 Kap. 8.5 = Eski Nr. 7.5</span>
    <span class="hero-tag">+ Kap. 8.3 Bessel &amp; Parseval Köprüsü (S. 65–69)</span>
    <span class="hero-tag">Lab 6: Fourier Sentezi &amp; Gibbs</span>
  </div>
  <h1>Kap. 8.5 — Fourier Serilerinin Yakınsaklığı, Dirichlet Çekirdeği &amp; Parseval</h1>
  <p>Bir Fourier serisi <strong>gerçekten</strong> \(f(x)\)'e yakınsar mı? Sıçrama noktalarında hangi değeri alır? Ne zaman tüm \(\mathbb{R}\)'de düzgün yakınsar, ne zaman terim terim türevlenebilir? Bu modülde önce <strong>Kap. 8.3 köprüsü</strong> ile Bessel eşitsizliğini, Parseval özdeşliğini ve \(\sum \frac{1}{k^2} = \frac{\pi^2}{6}\) hesaplarını kuracak; ardından <strong>Kap. 8.5</strong>'in zirvesi olan <strong>Dirichlet çekirdeği \(D_N\)</strong>, noktasal yakınsaklık (Satz 8.21 — noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)), düzgün yakınsaklık (Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar) ve katsayı sönümünden pürüzsüzlük okuma (Satz 8.26 — katsayı sönümünden pürüzsüzlük: \(\sum |k|^m |c_k| < \infty \implies f \in C^m(\mathbb{R})\) ve seri \(m\) kez terim terim türevlenebilir) teoremlerini eksiksiz öğreneceksin!</p>
</div>

<!-- KISALTMALAR -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Numaralandırma Rehberi</div>
    </div>
    <span class="slide-badge">WS 2026/27 Skript S. 65–69 &amp; 72–75</span>
  </div>
  <p><strong>Numaralandırma Eşleşmesi:</strong> WS 2026/27 Skript <strong>Kap. 8.5</strong> = eski <strong>Kap. 7.5</strong> (S. 72–75); ayrıca aşağıda temel taş olarak verilen <strong>Kap. 8.3</strong> = eski <strong>Kap. 7.3</strong> (S. 65–69) bölümü, Satz 8.21 (noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)) ispatının son adımında kullanılan Bessel/Riemann-Lebesgue sonucunu sağlar!</p>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>\(V_N\)</strong> — <em>Unterraum der trigonometrischen Polynome vom Grad \(\le N\)</em> (\((2N+1)\)-boyutlu alt uzay)</div>
    <div class="abbr-chip"><strong>\(D_N(x)\)</strong> — <em>Dirichlet-Kern</em> (\(N\). dereceden Dirichlet çekirdeği: \(\sum_{|k|\le N} e^{ikx}\))</div>
    <div class="abbr-chip"><strong>\(D_N \ast f\)</strong> — <em>Periodische Faltung</em> (\(2\pi\)-periyodik konvolüsyon: \(\frac{1}{2\pi}\int_0^{2\pi} D_N(x-y)f(y)\,dy\))</div>
    <div class="abbr-chip"><strong>\(f(x^+),\; f(x^-)\)</strong> — <em>Rechts-/Linksseitiger Grenzwert</em> (Sağdan ve soldan tek yönlü limitler: \(\lim_{h\searrow 0} f(x\pm h)\))</div>
    <div class="abbr-chip"><strong>\(f'(x^+),\; f'(x^-)\)</strong> — <em>Einseitige Ableitungen</em> (Tek yönlü sağ/sol türevler, Bem. 8.22: tek yönlü limit ve türevler (\(f(x^\pm), f'(x^\pm)\)) mevcutsa noktasal yakınsaklık yine \(\frac{1}{2}(f(x^+)+f(x^-))\)'ye olur)</div>
    <div class="abbr-chip"><strong>stückw. \(C^1\)</strong> — <em>Stückweise stetig differenzierbar</em> (Sonlu parçada sürekli türevlenebilir, sonlu sıçramalı)</div>
  </div>
</div>

<!-- 1. KAP 8.3 KÖPRÜSÜ: BESTAPPROXIMATION, BESSEL & PARSEVAL -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Kap. 8.3 Köprüsü: \(L^2\)-En İyi Yaklaşım, Bessel &amp; Parseval Özdeşliği</div>
    </div>
    <span class="slide-badge">Kap. 8.3 Köprüsü • Skript S. 65–69</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Derecesi en fazla \(N\) olan tüm trigonometrik polinomların oluşturduğu \((2N+1)\)-boyutlu \(V_N\) alt uzayında, \(f\)'ye <strong>enerji (karesel ortalama) anlamında en yakın</strong> polinom hangisidir? Tıpkı 3D uzayda bir vektörün bir düzleme <em>dik izdüşümünün</em> en kısa mesafeyi vermesi gibi, \(V_N\)'deki en iyi yaklaşım tam olarak Fourier polinomu \(T_N f\)'dir! Üstelik Pisagor teoremi bu projeksiyondan <strong>Bessel eşitsizliğini</strong> ve \(N\to\infty\) sınırında sinyalin enerjisini frekans katsayılarının karesel toplamına eşitleyen <strong>Parseval özdeşliğini</strong> doğurur!</p>
  </div>

  <div class="formula-card">
    <h4>Lemma 8.11 &amp; Bemerkung 8.12 — Pisagor, En İyi Yaklaşım, Bessel ve Riemann-Lebesgue (Skript S. 66)</h4>
    <p>\(V_N = \left\{S_N(x) = \sum_{|k|\le N} \lambda_k e^{ikx} : \lambda_k \in \mathbb{C}\right\}\) alt uzayında herhangi bir \(S_N \in V_N\) için \(\|S_N\|_2^2 = \sum_{|k|\le N} |\lambda_k|^2\) geçerlidir (ONS özelliği!). Hata \(f - T_N f\), tüm \(\hat{e}_k\) (\(|k|\le N\)) taban vektörlerine <strong>diktir</strong> (\(\langle f - T_N f, \hat{e}_k \rangle = c_k - c_k = 0\)), dolayısıyla \(\langle f - T_N f,\, T_N f - S_N \rangle = 0\) sağlanır. Bundan 4 temel sonuç tek hamlede çıkar:</p>
    <ol>
      <li><strong>(i) Pisagor Teoremi:</strong> \(\|f - S_N\|_2^2 = \|f - T_N f\|_2^2 + \|T_N f - S_N\|_2^2\).</li>
      <li><strong>(ii) \(L^2\)-Bestapproximation:</strong> \(\|f - S_N\|_2^2 \ge \|f - T_N f\|_2^2\) (tüm \(S_N \in V_N\) arasında en küçük \(L^2\) hatası \(T_N f\) ile elde edilir!).</li>
      <li><strong>(iii) Hata Formülü (\(S_N = 0\) koyarak):</strong> \(\|f - T_N f\|_2^2 = \|f\|_2^2 - \|T_N f\|_2^2\).</li>
      <li><strong>(iv) <span class="de-term" data-tr="Bessel eşitsizliği: Fourier katsayılarının kareleri toplamı fonksiyonun L² norm karesini aşamaz.">Besselsche Ungleichung</span>:</strong>
        \[ \|T_N f\|_2^2 = \sum_{|k|\le N} |c_k|^2 \le \|f\|_2^2 = \frac{1}{2\pi}\int_0^{2\pi} |f(x)|^2\,dx. \]
      </li>
    </ol>
    <p><strong>Bemerkung 8.12 (Riemann-Lebesgue Çıkarımı — Satz 8.21'in — noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\) — Anahtarı!):</strong> Tüm \(N\)'ler için kısmi toplamlar \(\|f\|_2^2\) ile üstten sınırlı olduğundan \(\sum_{k\in\mathbb{Z}} |c_k|^2 < \infty\) yakınsar. Bir serinin genel terimi sıfıra gitmek zorunda olduğundan <strong>Fourier katsayıları her R-integre edilebilir \(f\) için sıfır dizisi oluşturur</strong>:</p>
    \[ \lim_{|k|\to\infty} c_k = 0 \qquad \Longleftrightarrow \qquad \lim_{|k|\to\infty} \int_0^{2\pi} f(x)\,e^{ikx}\,dx = 0 \quad \forall f \in \mathcal{R}([0,2\pi];\mathbb{C}). \]
  </div>

  <div class="formula-card">
    <h4>Satz 8.13, Bemerkung 8.14 &amp; Satz 8.15 — <span class="de-term" data-tr="Parseval özdeşliği: Zaman/uzay alanındaki toplam enerji ile frekans katsayılarının kareler toplamının eşitliği.">Parseval-Identität</span> (Skript S. 67–68)</h4>
    <p>\(f\), \(2\pi\)-periyodik ve \([0,2\pi]\)'de R-integre edilebilir ise \(T_N f \to f\) karesel ortalamada (\(L^2\)) yakınsar ve Bessel eşitsizliği <strong>eşitliğe</strong> dönüşür:</p>
    <ul>
      <li><strong>Karmaşık Parseval (Satz 8.13 — karmaşık Parseval özdeşliği: \(\sum_{k\in\mathbb{Z}} |c_k|^2 = \frac{1}{2\pi}\int_0^{2\pi} |f(x)|^2\,dx\)):</strong>
        \[ \frac{1}{2\pi}\int_0^{2\pi} |f(x)|^2\,dx = \sum_{n\in\mathbb{Z}} |c_n|^2. \]
      </li>
      <li><strong>Gerçel Parseval (Bemerkung 8.14 — gerçel Parseval özdeşliği: \(\frac{a_0^2}{2} + \sum_{k=1}^\infty (a_k^2 + b_k^2) = \frac{1}{\pi}\int_0^{2\pi} |f(x)|^2\,dx\)):</strong> \(|c_n|^2 + |c_{-n}|^2 = \frac{1}{4}(a_n^2+b_n^2) + \frac{1}{4}(a_n^2+b_n^2) = \frac{1}{2}(a_n^2+b_n^2)\) ve \(|c_0|^2 = \frac{1}{4}a_0^2\) ifadelerini \(2\) ile çarpınca:
        \[ \frac{1}{\pi}\int_0^{2\pi} |f(x)|^2\,dx = \frac{1}{2}|a_0|^2 + \sum_{n=1}^\infty \bigl(|a_n|^2 + |b_n|^2\bigr) \quad \left(\text{gerçel } f:\; \frac{1}{\pi}\int_0^{2\pi} f(x)^2\,dx = \frac{1}{2}a_0^2 + \sum_{n=1}^\infty (a_n^2 + b_n^2)\right). \]
      </li>
      <li><strong>Genel İç Çarpım Parseval (Satz 8.15 — genel iç çarpım Parseval özdeşliği: \(\frac{1}{2\pi}\int_0^{2\pi} f(x)\overline{g(x)}\,dx = \sum_{k\in\mathbb{Z}} c_k\overline{d_k}\)):</strong> \(\frac{1}{2\pi}\int_0^{2\pi} f(x)\overline{g(x)}\,dx = \sum_{k\in\mathbb{Z}} c_k\,\overline{d_k}\).</li>
    </ul>
  </div>

  <h3>Parseval Uygulaması: İki Ünlü Seri Toplamının Tam Hesabı (Skript S. 68–69)</h3>
  <div class="stepper">
    <div class="step-item" data-step-title="Ünlü Toplam 1: Basel Problemi ∑ 1/k² = π²/6">
      <p>Kap. 8.2'de Sägezahn fonksiyonu \(f(x) = \frac{\pi - x}{2}\) (\((0,2\pi)\)) için \(a_k = 0\) ve \(b_k = \frac{1}{k}\) bulmuştuk. Gerçel Parseval (Bem. 8.14 — gerçel Parseval özdeşliği: \(\frac{a_0^2}{2} + \sum_{k=1}^\infty (a_k^2 + b_k^2) = \frac{1}{\pi}\int_0^{2\pi} |f(x)|^2\,dx\)) formülünü uygulayalım:</p>
      \[ \sum_{k=1}^\infty \frac{1}{k^2} = \sum_{k=1}^\infty b_k^2 = \frac{1}{\pi}\int_0^{2\pi} \left(\frac{\pi - x}{2}\right)^2 dx. \]
      <p>İntegrali \(u = \pi - x \implies du = -dx\) (sınırlar \(x=0 \to u=\pi\), \(x=2\pi \to u=-\pi\)) ile adım adım hesaplayalım:</p>
      \[ \frac{1}{4\pi}\int_{-\pi}^{\pi} u^2\,du = \frac{1}{4\pi}\left[\frac{u^3}{3}\right]_{-\pi}^{\pi} = \frac{1}{4\pi}\cdot \frac{\pi^3 - (-\pi^3)}{3} = \frac{2\pi^3}{12\pi} = \frac{\pi^2}{6} \implies \boxed{\sum_{k=1}^\infty \frac{1}{k^2} = \frac{\pi^2}{6}.} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Basel problemini (Euler'in ünlü toplamını) sadece testere dişinin basit bir polinom integralini alarak 2 satırda çıkardık!</div>
    </div>
    <div class="step-item" data-step-title="Ünlü Toplam 2: Alterne Seri ∑ (−1)^(k+1)/k² = π²/12">
      <p>Kap. 8.2 Lemma 8.9'dan (Sägezahn integrali: \(\frac{(\pi-x)^2}{4} = \sum_{k=1}^\infty \frac{\cos(kx)}{k^2} + \frac{\pi^2}{12}\) (\(x\in[0,2\pi]\))) tüm \(x \in [0, 2\pi]\) için şunu kanıtlamıştık:</p>
      \[ \frac{(\pi - x)^2}{4} = \sum_{k=1}^\infty \frac{\cos(kx)}{k^2} + \sum_{k=1}^\infty \frac{(-1)^{k+1}}{k^2}. \]
      <p>Bu eşitlikte \(x = 0\) yerleştirelim (\(\cos(0) = 1\)):</p>
      \[ \frac{\pi^2}{4} = \sum_{k=1}^\infty \frac{1}{k^2} + \sum_{k=1}^\infty \frac{(-1)^{k+1}}{k^2}. \]
      <p>Adım 1'de bulduğumuz \(\sum_{k=1}^\infty \frac{1}{k^2} = \frac{\pi^2}{6}\) değerini yerine koyup alterne toplamı yalnız bırakalım:</p>
      \[ \boxed{\sum_{k=1}^\infty \frac{(-1)^{k+1}}{k^2} = \frac{\pi^2}{4} - \frac{\pi^2}{6} = \frac{3\pi^2 - 2\pi^2}{12} = \frac{\pi^2}{12}.} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Lemma 8.9'da (Sägezahn integrali: \(\frac{(\pi-x)^2}{4} = \sum_{k=1}^\infty \frac{\cos(kx)}{k^2} + \frac{\pi^2}{12}\) (\(x\in[0,2\pi]\))) gizemli kalan \(C\) sabiti tam olarak \(\frac{\pi^2}{12}\) çıktı! Böylece \(\frac{(\pi-x)^2}{4} = \frac{\pi^2}{12} + \sum_{k=1}^\infty \frac{\cos(kx)}{k^2}\) formülü tamamen eksiksiz hâle geldi.</div>
    </div>
  </div>
</div>

<!-- 2. KAP 8.5: DIRICHLET-KERN, PERIODISCHE FALTUNG & LEMMA 8.19 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Periyodik Faltung &amp; Dirichlet Çekirdeği \(D_N\) — Lemma 8.19 &amp; Bemerkung 8.20</div>
    </div>
    <span class="slide-badge">Kap. 8.5 (= eski 7.5) • Skript S. 72–73</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>\(T_N f(x)\) kısmi toplamının \(f(x)\)'e yakınsayıp yakınsamadığını anlamak için dahiyane bir hamle yapıyoruz: \(c_k\) integralini \(T_N f(x)\) toplamının içine yerleştirip toplamla integrali yer değiştiriyoruz (toplam sonlu olduğu için bu her zaman serbest!). Bir anda \(T_N f(x)\), \(f\) fonksiyonunun <span class="de-term" data-tr="Dirichlet çekirdeği D_N(x): Fourier kısmi toplamını bir integral ortalamasına dönüştüren ağırlık fonksiyonu.">Dirichlet-Kern</span> \(D_N\) adlı bir "ağırlık penceresiyle" ortalamasına — yani <span class="de-term" data-tr="Periyodik konvolüsyon (Faltung): (f∗g)(x) = (1/2π)∫₀^{2π} f(x−y)g(y)dy.">periodische Faltung</span> \(D_N \ast f\) işlemine — dönüşüyor!</p>
  </div>

  <div class="formula-card">
    <h4>\(T_N f = D_N \ast f\) ve Dirichlet Çekirdeği Tanımı (Skript S. 72)</h4>
    \[ T_N f(x) = \sum_{|k|\le N} \left(\frac{1}{2\pi}\int_0^{2\pi} f(y)\,e^{-iky}\,dy\right) e^{ikx} = \frac{1}{2\pi}\int_0^{2\pi} \underbrace{\left(\sum_{|k|\le N} e^{ik(x-y)}\right)}_{D_N(x - y)} f(y)\,dy = (D_N \ast f)(x), \]
    <p>burada <strong>periyodik faltung</strong> ve <strong>Dirichlet çekirdeği</strong> şöyle tanımlanır:</p>
    \[ (f \ast g)(x) := \frac{1}{2\pi}\int_0^{2\pi} f(x - y)\,g(y)\,dy, \qquad D_N(x) := \sum_{|k|\le N} e^{ikx}. \]
  </div>

  <!-- DIRICHLET KERNEL SVG -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 215" width="700" height="215" role="img" aria-label="Dirichlet çekirdeği D_N(x) grafiği: 2N+1 tepesi ve pozitif/negatif salınım lobları">
      <defs>
        <marker id="k8-dn-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <text x="350" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Dirichlet-Kern Dₙ(x) = sin((N+½)x) / sin(x/2) — Çift, 2π-Periyodik, Dₙ(0) = 2N+1</text>
      <!-- Axes -->
      <line x1="40" y1="148" x2="660" y2="148" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k8-dn-arr)" />
      <line x1="350" y1="195" x2="350" y2="28" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k8-dn-arr)" />
      <text x="666" y="152" font-size="11" fill="var(--text-muted)">x</text>
      <text x="358" y="38" font-size="11" font-weight="800" fill="var(--rwth-blue)">2N + 1</text>
      <!-- Ticks -->
      <text x="90" y="164" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−π</text>
      <text x="220" y="164" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−π/2</text>
      <text x="342" y="164" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">0</text>
      <text x="480" y="164" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+π/2</text>
      <text x="610" y="164" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+π</text>
      <!-- Oscillating Dirichlet curve symmetric around x=350 (N≈4 illustration) -->
      <path d="M 90 156 C 106 156, 118 136, 134 136 C 150 136, 162 162, 180 162 C 198 162, 210 130, 228 130 C 246 130, 258 175, 280 175 C 296 175, 310 148, 318 118 C 328 75, 338 38, 350 38 C 362 38, 372 75, 382 118 C 390 148, 404 175, 420 175 C 442 175, 454 130, 472 130 C 490 130, 502 162, 520 162 C 538 162, 550 136, 566 136 C 582 136, 594 156, 610 156" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- Negative lobe warning highlight -->
      <circle cx="420" cy="175" r="4" fill="var(--accent-red)" />
      <text x="432" y="186" font-size="10.5" font-weight="800" fill="var(--accent-red)">Negatif yan loblar! ∫|Dₙ| dx → ∞ (Bem. 8.20)</text>
      <text x="80" y="68" font-size="10.5" font-weight="700" fill="var(--accent-green)">(1/2π) ∫ Dₙ(x) dx = 1 (işaretli alan = 1)</text>
    </svg>
    <div class="diagram-caption">Dirichlet çekirdeği \(x=0\)'da \(2N+1\) yüksekliğinde daralan bir zirve yapar ve işaretli ortalaması hep \(1\)'dir; fakat pozitif-negatif salınımları yüzünden mutlak değer integrali \(\int_0^{2\pi} |D_N(x)|\,dx\) sonsuza gider!</div>
  </div>

  <div class="formula-card">
    <h4>Lemma 8.19 — Dirichlet Çekirdeğinin Tüm Özellikleri (Skript S. 73)</h4>
    <p>\(N \in \mathbb{N}\) için Dirichlet çekirdeği \(D_N : \mathbb{R} \to \mathbb{R}\), <strong>çift</strong> (<em>gerade</em>), <strong>\(2\pi\)-periyodik</strong> ve <strong>sürekli</strong> bir fonksiyondur:</p>
    \[ D_N(x) = \begin{cases} \frac{\sin\!\left(\left(N + \frac{1}{2}\right)x\right)}{\sin\frac{x}{2}}, & x \in (0,\, 2\pi) \\ 2N + 1, & x = 0 \end{cases}. \]
    <p>Ayrıca şu iki temel özellik geçerlidir:</p>
    <ol>
      <li><strong>(i) Normalizasyon:</strong> \(\frac{1}{2\pi}\int_0^{2\pi} D_N(x)\,dx = 1\).</li>
      <li><strong>(ii) Simetrik Konvolüsyon Formu:</strong> \(T_N f(x) = \frac{1}{2\pi}\int_0^{2\pi} D_N(y)\,f(x \pm y)\,dy\).</li>
    </ol>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Lemma 8.19 (Dirichlet çekirdeği D_N: çift, (1/2π)∫D_N = 1 ve T_N f(x) = (1/2π)∫ f(x−y)D_N(y) dy) İspatı (Adım 1): x=0 Değeri, Çiftlik ve Periyodiklik">
      <p>\((0, 2\pi)\) üzerindeki kapalı form doğrudan Lemma 8.8'den (Dirichlet toplamı: \(\sum_{|k|\le N} e^{ikx} = \frac{\sin((N+\frac{1}{2})x)}{\sin(x/2)}\) (\(x\notin 2\pi\mathbb{Z}\))) gelir. \(x = 0\)'daki değerini iki yoldan da görürüz: (1) Tanımda \(x=0\) koyunca \(\sum_{k=-N}^{N} e^0 = 2N + 1\); (2) L'Hospital kuralıyla:</p>
      \[ \lim_{x\to 0} \frac{\sin\!\left(\left(N + \frac{1}{2}\right)x\right)}{\sin\frac{x}{2}} = \lim_{x\to 0} \frac{\left(N + \frac{1}{2}\right)\cos\!\left(\left(N + \frac{1}{2}\right)x\right)}{\frac{1}{2}\cos\frac{x}{2}} = \frac{N + \frac{1}{2}}{\frac{1}{2}} = 2N + 1. \]
      <p>Böylece \(D_N\), \(x=0\) (ve \(2\pi\mathbb{Z}\)) noktalarında süreklidir! Ayrıca \(D_N(-x) = \sum_{|k|\le N} e^{-ikx} = \sum_{|m|\le N} e^{imx} = D_N(x)\) (çift) ve her \(e^{ikx}\) \(2\pi\)-periyodik olduğundan \(D_N\) de \(2\pi\)-periyodiktir.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydadaki \(\sin(x/2)\) sıfır olduğu için \(x=0\)'da görünürde \(0/0\) belirsizliği vardı; hem toplamdan hem L'Hospital ile bu deliğin \(2N+1\) değeriyle pürüzsüzce kapandığını kanıtladık.</div>
    </div>
    <div class="step-item" data-step-title="Lemma 8.19 (Dirichlet çekirdeği D_N: çift, (1/2π)∫D_N = 1 ve T_N f(x) = (1/2π)∫ f(x−y)D_N(y) dy) İspatı (Adım 2): Özellik (i) — Normalizasyon İntegrali = 1">
      <p>Sonlu toplam ile integrali yer değiştirelim ve Lemma 8.1'deki (\(\hat{e}_k(x) = e^{ikx}\) tabanının ortonormalliği: \(\langle \hat{e}_k, \hat{e}_\ell\rangle = \frac{1}{2\pi}\int_0^{2\pi} e^{i(k-\ell)x}\,dx = \delta_{k\ell}\)) ortonormallik integralini kullanalım:</p>
      \[ \frac{1}{2\pi}\int_0^{2\pi} D_N(x)\,dx = \sum_{|k|\le N} \frac{1}{2\pi}\int_0^{2\pi} e^{ikx}\,dx = \sum_{|k|\le N} \delta_{k,0} = 1. \]
      <p>(Yalnızca \(k=0\) terimi \(1\) verir; \(k\neq 0\) olan tüm terimlerin tam periyottaki integrali \(0\)'dır!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu özellik, Satz 8.21 (noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)) ispatında sabit bir sayıyı \(C = C \cdot \frac{1}{2\pi}\int_0^{2\pi} D_N(y)\,dy\) şeklinde integralin içine çekmemize izin verecek!</div>
    </div>
    <div class="step-item" data-step-title="Lemma 8.19 (Dirichlet çekirdeği D_N: çift, (1/2π)∫D_N = 1 ve T_N f(x) = (1/2π)∫ f(x−y)D_N(y) dy) İspatı (Adım 3): Özellik (ii) — Hem f(x−y) Hem f(x+y) Formları">
      <p>Başlangıç: \(T_N f(x) = \frac{1}{2\pi}\int_0^{2\pi} f(z)\,D_N(x - z)\,dz\). Birinci değişken değiştirme \(y = x - z\) (\(z = x - y,\; dz = -dy\); \(z=0 \to y=x,\; z=2\pi \to y=x-2\pi\)):</p>
      \[ T_N f(x) = \frac{1}{2\pi}\int_{x}^{x-2\pi} f(x-y)\,D_N(y)\,(-dy) = \frac{1}{2\pi}\int_{x-2\pi}^{x} f(x-y)\,D_N(y)\,dy = \frac{1}{2\pi}\int_0^{2\pi} f(x-y)\,D_N(y)\,dy, \]
      <p>çünkü \(f(x-y)D_N(y)\) fonksiyonu \(y\)'ye göre \(2\pi\)-periyodiktir (Bem. 8.3: \(2\pi\)-periyodik integral herhangi bir \([\delta, \delta+2\pi]\) (ör. \([-\pi, \pi]\)) aralığında alınabilir)! Şimdi ikinci olarak \(z = x + y\) (Skript'teki eşdeğer \(y' = -y\) / \(z = y + x\) veya \(z = x - (-y)\)) koyup \(D_N(-y) = D_N(y)\) <strong>çiftlik</strong> özelliğini kullanalım:</p>
      \[ T_N f(x) = \frac{1}{2\pi}\int_0^{2\pi} f(x + y)\,D_N(-y)\,dy = \frac{1}{2\pi}\int_0^{2\pi} f(x + y)\,D_N(y)\,dy. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki formun ortalamasını alınca \(\frac{f(x+y)+f(x-y)}{2}\) simetrik ortalamasını elde edeceğiz — işte sıçrama noktalarındaki meşhur \(\frac{1}{2}(f(x^+)+f(x^-))\) orta değerinin kaynağı tam olarak bu çiftlik simetrisidir!</div>
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">Bemerkung 8.20 — Neden Yalnızca Süreklilik Noktasal Yakınsaklık İçin YETMEZ?</div>
    <p>Dirichlet çekirdeği \(D_N\) tıpkı bir Dirac yaklaşımı gibi \(\frac{1}{2\pi}\int_0^{2\pi} D_N(x)\,dx = 1\) şartını sağlar ve \(x=0\) etrafında sivrilir. <strong>Kritik fark:</strong> Dirac çekirdekleri hep <em>pozitif</em> (\(\phi_\varepsilon \ge 0\)) iken, \(D_N(x)\) büyüyen \(N\) ile birlikte pozitif ve negatif bölgeler arasında şiddetle salınır ve mutlak integrali ıraksar:</p>
    \[ \int_0^{2\pi} |D_N(x)|\,dx \longrightarrow \infty \qquad (N \to \infty). \]
    <p>Bu yüzden \(|T_N f(x) - f(x)| \le \frac{1}{2\pi}\int |D_N(y)|\,|f(x-y)-f(x)|\,dy\) kaba tahmini çalışmaz; yalnızca süreklilik yetmez, <strong>ek düzenlilik</strong> (ör. parçalı \(C^1\) / Lipschitz koşulu) gerekir!</p>
  </div>
</div>

<!-- 3. SATZ 8.21, BEM 8.22, BSP 8.23, BEM 8.24: PUNKTWEISE KONVERGENZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Fourier Serilerinin Noktasal Yakınsaklığı — Satz 8.21 &amp; Bemerkung 8.22</div>
    </div>
    <span class="slide-badge">Kap. 8.5 • Skript S. 74–75</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Sıçrama yapan bir basamağın tam köşesinde, Fourier serisi sol yüksekliğe mi yoksa sağ yüksekliğe mi gider? <strong>Hiçbirini kayırmaz — tam ikisinin ortasına, \(\frac{1}{2}(f(x^+) + f(x^-))\) orta noktasına oturur!</strong> Üstelik \(f\)'nin sadece o noktada tanımlı olan \(f(x)\) değerinin ne olduğu Fourier serisinin umurunda bile değildir (çünkü tek bir noktanın değeri integrali yani \(c_k\)'yı değiştirmez!). Fonksiyonun parçalı sürekli türevlenebilir olması, ispatta \(\sin(y/2)\) paydasındaki tekilliği tek yönlü türevle yok edip Bessel eşitsizliğini devreye sokmamızı sağlar!</p>
  </div>

  <div class="formula-card">
    <h4>Satz 8.21 &amp; Bemerkung 8.22 — Noktasal Yakınsaklık Teoremi (Skript S. 74)</h4>
    <p>\(f\), \(2\pi\)-periyodik ve <span class="de-term" data-tr="Parçalı sürekli türevlenebilir (stückweise C¹): Periyot sonlu alt aralıklara bölünebilir, her parçada f ve f' sürekli olup uçlarda sonlu tek yönlü limitlere sahiptir.">stückweise stetig differenzierbar</span> (parçalı sürekli türevlenebilir) olsun. O hâlde tüm \(x \in \mathbb{R}\) için Fourier polinomları noktasal olarak tek yönlü limitlerin ortalamasına yakınsar:</p>
    \[ \boxed{T_N f(x) \xrightarrow{N\to\infty} Tf(x) = \frac{1}{2}\Bigl(f(x^+) + f(x^-)\Bigr) \qquad \forall x \in \mathbb{R}, \qquad f(x^\pm) := \lim_{h\searrow 0} f(x \pm h).} \]
    <p><em>(Süreklilik noktalarında \(f(x^+) = f(x^-) = f(x)\) olduğundan limit doğrudan \(f(x)\) olur!)</em></p>
    <p><strong>Bemerkung 8.22 (Parçalı \(C^1\) Anlamı):</strong> Her \(x\) noktasında \(f'\)'nün parçalı sürekli olması ve aşağıdaki sağdan/soldan tek yönlü türev limitlerinin sonlu olarak var olması anlamına gelir:</p>
    \[ f'(x^+) = \lim_{y\searrow 0} \frac{f(x + y) - f(x^+)}{y}, \qquad f'(x^-) = \lim_{y\searrow 0} \frac{f(x - y) - f(x^-)}{y}. \]
    <p><em>(Notasyon uyarısı: Skript S. 74'te \(f'(x^-)\) ifadesi \(y \searrow 0\) ile paydada \(+y\) yazılarak tanımlanmıştır; geometrik sol türevin ters işaretlisi olan bu seçim, ispatta \(g(y)\)'nin limitini doğrudan toplama \(f'(x^+) + f'(x^-)\) şeklinde yazmayı sağlar!)</em></p>
  </div>

  <h3>Satz 8.21'in Eksiksiz İspatı (Skript S. 74–75 — Tek Bir Adım Atlamadan!)</h3>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Lemma 8.19 (ii) (Dirichlet faltung gösterimi: T_N f(x) = (1/2π)∫₀^{2π} f(x−y)D_N(y) dy) ile Simetrik Ortalama &amp; Hata İntegrali I_N">
      <p>Lemma 8.19 (ii)'deki (Dirichlet faltung gösterimi: \(T_N f(x) = \frac{1}{2\pi}\int_0^{2\pi} f(x-y)D_N(y)\,dy = \frac{1}{2\pi}\int_0^{2\pi} f(x+y)D_N(y)\,dy\)) \(+\) ve \(-\) formlarını taraf tarafa toplayıp \(2\)'ye bölelim:</p>
      \[ T_N f(x) = \frac{1}{2\pi}\int_0^{2\pi} \frac{f(x+y) + f(x-y)}{2}\,D_N(y)\,dy. \]
      <p>Hedefimiz bunun \(\frac{1}{2}\bigl(f(x^+) + f(x^-)\bigr)\)'ye yakınsadığını göstermektir. Lemma 8.19 (i) (Dirichlet çekirdeği normalizasyonu: \(D_N\) çift, \(2\pi\)-periyodik ve \(\frac{1}{2\pi}\int_0^{2\pi} D_N(x)\,dx = 1\)) gereği \(\frac{1}{2\pi}\int_0^{2\pi} D_N(y)\,dy = 1\) olduğundan, hedef sabiti integralin içine sokup farkı \(I_N\) diye adlandıralım:</p>
      \[ I_N := T_N f(x) - \frac{f(x^+) + f(x^-)}{2} = \frac{1}{2\pi}\int_0^{2\pi} \frac{\bigl(f(x+y) - f(x^+)\bigr) + \bigl(f(x-y) - f(x^-)\bigr)}{2}\,D_N(y)\,dy. \]
      <p>Artık kanıtlamamız gereken tek şey \(\lim_{N\to\infty} I_N = 0\) olmasıdır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{2}(f(x^+)+f(x^-))\) sabitini \(D_N(y)\) ile çarpıp aynı integralin içine alarak, \(y \searrow 0\) iken payı sıfıra giden bir fark ifadesi oluşturduk!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Dirichlet Çekirdeğini Aç ve Yardımcı Fonksiyon g(y)'yi Tanımla">
      <p>\(x\)'i sabitleyip \(D_N(y) = \frac{\sin\left((N+\frac{1}{2})y\right)}{\sin(y/2)}\) ifadesini \(I_N\)'de yerine koyalım:</p>
      \[ I_N = \frac{1}{2\pi}\int_0^{2\pi} g(y)\,\sin\!\left(\left(N + \frac{1}{2}\right)y\right) dy, \qquad g(y) := \frac{\bigl(f(x+y) - f(x^+)\bigr) + \bigl(f(x-y) - f(x^-)\bigr)}{2\sin\frac{y}{2}}. \]
      <p><strong>Kritik Kontrol — Payda \(y=0\) ve \(y=2\pi\)'de Sıfır Oluyor, \(g(y)\) Patlar mı?</strong> HAYIR! Çünkü küçük \(y > 0\) için \(\lim_{y\searrow 0} \frac{2\sin(y/2)}{y} = \lim_{y\searrow 0} \frac{\sin(y/2)}{y/2} = 1\) (yani \(2\sin\frac{y}{2} \approx y\)):</p>
      \[ \lim_{y\searrow 0} g(y) = \lim_{y\searrow 0} \frac{y}{2\sin\frac{y}{2}} \cdot \left(\frac{f(x+y) - f(x^+)}{y} + \frac{f(x-y) - f(x^-)}{y}\right) = 1 \cdot \bigl(f'(x^+) + f'(x^-)\bigr). \]
      <p>Benzer şekilde \(y \nearrow 2\pi\) ucunda \(u = 2\pi - y \searrow 0\) koyarsak \(2\sin(\frac{2\pi - u}{2}) = 2\sin(\pi - \frac{u}{2}) = 2\sin\frac{u}{2} \approx u\) ve \(f\)'nin \(2\pi\)-periyodikliğiyle \(f(x+2\pi-u)=f(x-u)\), \(f(x-2\pi+u)=f(x+u)\) olduğu için limit yine aynı sonlu \(f'(x^+) + f'(x^-)\) değerine gider! Dolayısıyla \(g\) tüm \([0,2\pi]\) üzerinde <strong>parçalı sürekli</strong>, yani \(g \in \mathcal{R}([0,2\pi];\mathbb{C})\) (R-integre edilebilir) bir fonksiyondur!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Parçalı \(C^1\) hipotezi tam burada altın değerindedir: tek yönlü türevlerin varlığı, \(D_N(y)\)'nin paydasındaki \(1/\sin(y/2)\) kutbunu tamamen iptal edip \(g(y)\)'yi sınırlı ve R-integre edilebilir hâle getirdi!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Toplama Teoremiyle φ(y) ve ψ(y) Kurup Bessel'le Bitir!">
      <p>\(\sin\!\left((N + \frac{1}{2})y\right) = \sin\!\left(Ny + \frac{y}{2}\right)\) ifadesine sinüs toplama formülünü (\(\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta\)) uygulayalım:</p>
      \[ \sin\!\left(\left(N + \frac{1}{2}\right)y\right) = \cos\!\left(\frac{y}{2}\right)\sin(Ny) + \sin\!\left(\frac{y}{2}\right)\cos(Ny). \]
      <p>Bunu \(I_N\) integraline koyup iki yardımcı fonksiyon tanımlayalım:</p>
      \[ \varphi(y) := \frac{1}{2}\cos\!\left(\frac{y}{2}\right) g(y), \qquad \psi(y) := \frac{1}{2}\sin\!\left(\frac{y}{2}\right) g(y). \]
      <p>\(g\) parçalı sürekli, \(\cos(y/2)\) ve \(\sin(y/2)\) sürekli olduğundan \(\varphi\) ve \(\psi\) de parçalı sürekli (yani R-integre edilebilir) fonksiyonlardır! \(I_N\)'yi bu iki fonksiyonla yazalım (\(\frac{1}{2\pi} = \frac{1}{\pi}\cdot\frac{1}{2}\)):</p>
      \[ I_N = \frac{1}{\pi}\int_0^{2\pi} \psi(y)\cos(Ny)\,dy + \frac{1}{\pi}\int_0^{2\pi} \varphi(y)\sin(Ny)\,dy = a_N(\psi) + b_N(\varphi). \]
      <p><strong>Final Hamlesi (Bessel / Bem. 8.12 — Riemann–Lebesgue çıkarımı: \(\sum|c_k|^2 < \infty \implies c_k \to 0\) (\(|k|\to\infty\))):</strong> \(\psi\) ve \(\varphi\) fonksiyonları \(\mathcal{R}([0,2\pi];\mathbb{C})\) içinde oldukları için, Bessel eşitsizliği (Lemma 8.11 (iv) — Bessel eşitsizliği: \(\sum_{k\in\mathbb{Z}} |c_k|^2 \le \|f\|_2^2\) &amp; Bem. 8.12) gereği Fourier katsayıları sıfır dizisidir: \(a_N(\psi) \to 0\) ve \(b_N(\varphi) \to 0\) (\(N\to\infty\)). Dolayısıyla:</p>
      \[ \lim_{N\to\infty} I_N = 0 + 0 = 0 \implies \lim_{N\to\infty} T_N f(x) = \frac{1}{2}\bigl(f(x^+) + f(x^-)\bigr). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((N+\frac{1}{2})y\) şeklindeki yarım tamsayılı frekansı toplama teoremiyle saf tamsayılı \(\cos(Ny)\) ve \(\sin(Ny)\) terimlerine böldük; böylece \(I_N\) tam olarak \(\psi\)'nin \(N\). kosinüs katsayısı ile \(\varphi\)'nin \(N\). sinüs katsayısının toplamı oldu ve Bessel eşitsizliği ikisini de sıfıra yolladı!</div>
    </div>
  </div>

  <ul>
    <li><strong>Beispiel 8.23 (Sägezahn):</strong> Testere dişi fonksiyonu Satz 8.21'in (noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)) kusursuz prototipidir: pürüzsüz iç bölgelerde \((0, 2\pi)\) düzgün yakınsar, sıçrama noktaları \(x = 2\pi m\)'de ise sol limit \(-\frac{\pi}{2}\) ve sağ limit \(+\frac{\pi}{2}\)'nin ortalaması olan \(\frac{1}{2}(\frac{\pi}{2} - \frac{\pi}{2}) = 0\)'a noktasal yakınsar!</li>
    <li><strong>Bemerkung 8.24 (Tarihsel Ders — Du Bois-Reymond Karşı-Örneği):</strong> Fourier, kendi makalelerinde <em>her sürekli \(2\pi\)-periyodik fonksiyonun</em> Fourier serisinin noktasal yakınsadığını iddia etmişti! Ancak 1873'te <strong>Paul du Bois-Reymond</strong>, Fourier serisi bir noktada ıraksayan <em>sürekli</em> bir fonksiyon inşa ederek bu iddiayı çürüttü! Yani Satz 8.21'deki (noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)) <strong>parçalı \(C^1\) şartı keyfi değil, zorunludur!</strong></li>
  </ul>
</div>

<!-- 4. SATZ 8.25 & SATZ 8.26: GLEICHMÄSSIGE KONVERGENZ & GLATTHEIT -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Düzgün Yakınsaklık &amp; Katsayı Sönümünden Pürüzsüzlük — Satz 8.25 &amp; Satz 8.26</div>
    </div>
    <span class="slide-badge">Kap. 8.5 • Skript S. 75–76</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Sıçrama yoksa (<span class="de-term" data-tr="Sürekli + parçalı C¹: Kırık köşeler (ör. |x|) serbesttir ama kopma/sıçrama yasaktır!">stetig + stückweise \(C^1\)</span>), Gibbs aşımı da yoktur — Fourier serisi tüm \(\mathbb{R}\) boyunca <strong>düzgün</strong> yakınsar (Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar)! Ters yönden bakarsan (ör. bir diferansiyel denklemin çözümünü doğrudan seri olarak yazdığında): Katsayılar \(|c_k|\) ne kadar hızlı küçülüyorsa fonksiyonun o kadar pürüzsüz (\(C^0, C^1, \dots, C^m\)) olduğunu <strong>Satz 8.26</strong> (katsayı sönümünden pürüzsüzlük: \(\sum |k|^m |c_k| < \infty \implies f \in C^m(\mathbb{R})\) ve seri \(m\) kez terim terim türevlenebilir) ile tek bakışta okursun!</p>
  </div>

  <div class="formula-card">
    <h4>Satz 8.25 — Fourier Serilerinin Düzgün Yakınsaklığı (Skript S. 75)</h4>
    <p>\(f : \mathbb{R} \to \mathbb{C}\) fonksiyonu <strong>\(2\pi\)-periyodik</strong>, <strong>her yerde sürekli</strong> (<em>stetig</em>) ve <strong>parçalı sürekli türevlenebilir</strong> (<em>stückweise stetig differenzierbar</em>) ise Fourier polinomları \(T_N f\), tüm \(\mathbb{R}\) üzerinde \(f\)'ye <strong>düzgün yakınsar</strong>!</p>
  </div>

  <!-- CONTINUOUS VS DISCONTINUOUS PERIODIC EXTENSION SVG -->
  <div class="diagram-box">
    <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Periyodik uzantıda uç nokta eşleşmesi: f(-π)=f(π) sürekli vs f(-π)≠f(π) sıçramalı">
      <!-- LEFT: Continuous |x| -->
      <text x="175" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">✓ f(x) = |x| on [−π, π]: f(−π) = f(π) = π</text>
      <line x1="25" y1="138" x2="325" y2="138" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="175" y1="32" x2="175" y2="152" stroke="var(--text-muted)" stroke-width="1.3" />
      <!-- Dashed vertical borders at ±π -->
      <line x1="95" y1="36" x2="95" y2="144" stroke="var(--border)" stroke-dasharray="3,3" />
      <line x1="255" y1="36" x2="255" y2="144" stroke="var(--border)" stroke-dasharray="3,3" />
      <text x="95" y="155" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−π</text>
      <text x="175" y="155" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="255" y="155" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+π</text>
      <!-- Continuous triangular wave -->
      <polyline points="30,122 95,52 175,138 255,52 320,122" fill="none" stroke="var(--accent-green)" stroke-width="2.6" />
      <circle cx="95" cy="52" r="4" fill="var(--accent-green)" />
      <circle cx="255" cy="52" r="4" fill="var(--accent-green)" />
      <text x="175" y="175" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-green)">Sıçrama YOK (sürekli + parçalı C¹) ⇒ Düzgün Yakınsak!</text>

      <!-- Divider -->
      <line x1="360" y1="12" x2="360" y2="178" stroke="var(--border)" stroke-dasharray="5,5" />

      <!-- RIGHT: Discontinuous periodic extension of x -->
      <text x="545" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-red)">✗ f(x) = x on (−π, π): f(−π⁺) = −π ≠ +π = f(π⁻)</text>
      <line x1="395" y1="92" x2="695" y2="92" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="545" y1="32" x2="545" y2="152" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="465" y1="36" x2="465" y2="148" stroke="var(--accent-red)" stroke-dasharray="3,3" />
      <line x1="625" y1="36" x2="625" y2="148" stroke="var(--accent-red)" stroke-dasharray="3,3" />
      <text x="465" y="158" text-anchor="middle" font-size="10.5" fill="var(--accent-red)" font-weight="700">−π (sıçrama!)</text>
      <text x="545" y="106" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="625" y="158" text-anchor="middle" font-size="10.5" fill="var(--accent-red)" font-weight="700">+π (sıçrama!)</text>
      <!-- Discontinuous branches -->
      <line x1="405" y1="80" x2="465" y2="44" stroke="var(--accent-red)" stroke-width="2.4" />
      <line x1="465" y1="140" x2="625" y2="44" stroke="var(--accent-red)" stroke-width="2.7" />
      <line x1="625" y1="140" x2="685" y2="104" stroke="var(--accent-red)" stroke-width="2.4" />
      <circle cx="465" cy="92" r="4" fill="var(--accent-amber)" />
      <circle cx="625" cy="92" r="4" fill="var(--accent-amber)" />
      <text x="545" y="175" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-red)">Uçlarda kopuyor! Düzgün DEĞİL; x=±π'de 0'a gider</text>
    </svg>
    <div class="diagram-caption"><strong>1 Numaralı Klausur Tuzağı:</strong> Verilen formül \([-\pi, \pi]\) içinde sürekli olsa bile, periyodik uzantının sürekli olabilmesi için mutlaka <strong>\(f(-\pi) = f(\pi)\)</strong> (veya \([0,2\pi]\)'de <strong>\(f(0) = f(2\pi)\)</strong>) şartı kontrol edilmelidir!</div>
  </div>

  <div class="trap-box">
    <div class="trap-title">1 Numaralı Klausur Tuzağı: Periyodiklik Sınır Kontrolü \(f(0) = f(2\pi)\) / \(f(-\pi) = f(\pi)\)!</div>
    <p>Sınavda sana \([0, 2\pi]\)'de \(f(x) = x^2\) verilip "Fourier serisi \(\mathbb{R}\)'de düzgün yakınsar mı?" diye sorulursa sakın "\(x^2\) polinom, tabii ki sürekli!" deme! \(2\pi\)-periyodik uzantıya bak: \(f(0^+) = 0\) ama \(f(2\pi^-) = 4\pi^2 \neq 0\)! Yani her \(2\pi m\) noktasında dev bir kopma var \(\implies\) <strong>düzgün yakınsaklık YOK!</strong> (Oysa \([-\pi, \pi]\)'de \(f(x) = x^2\) verilseydi \(f(-\pi) = \pi^2 = f(\pi)\) tuttuğu için periyodik uzantı sürekli olur ve Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar — ile <strong>düzgün yakınsardı!</strong>)</p>
  </div>

  <div class="formula-card">
    <h4>Satz 8.26 — Katsayıların Sönümünden Süreklilik &amp; \(C^m\)-Pürüzsüzlük (Skript S. 76)</h4>
    <p>Doğrudan bir trigonometrik seri \(f(x) := \sum_{k\in\mathbb{Z}} c_k e^{ikx}\) verildiğinde:</p>
    <ul>
      <li>Eğer \(\sum_{k\in\mathbb{Z}} |c_k| < \infty\) ise, Fourier serisi <strong>düzgün yakınsar</strong> (çünkü \(|c_k e^{ikx}| = |c_k|\), Weierstraß M-Testi Satz 7.9 — Weierstraß M-Testi: \(|g_k(x)| \le M_k\) ve \(\sum M_k < \infty \implies \sum g_k(x)\) düzgün (ve mutlak) yakınsar!) ve dolayısıyla \(f(x)\) <strong>süreklidir</strong> (\(f \in C^0(\mathbb{R})\)).</li>
      <li>Eğer bir \(m \in \mathbb{N}\) için
        \[ \sum_{k\in\mathbb{Z}} |k|^m\,|c_k| < \infty \]
        ise, \(\ell \le m\) mertebesindeki tüm formal türev serileri de M-Testiyle düzgün yakınsar (çünkü \(|(ik)^\ell c_k e^{ikx}| = |k|^\ell |c_k| \le |k|^m |c_k|\) for \(k \neq 0\)), dolayısıyla Satz 7.8 (limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\)) gereği \(f\) <strong>\(m\) kez sürekli türevlenebilirdir (\(C^m\))</strong> ve terim terim türev alınabilir:
        \[ \boxed{\frac{d^\ell}{dx^\ell} f(x) = \sum_{k\in\mathbb{Z}} (ik)^\ell c_k\,e^{ikx} \qquad \forall\, 1 \le \ell \le m.} \]
      </li>
    </ul>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Katsayı Sönüm Hızı \(|c_k|\)</th><th>\(\sum |k|^m |c_k| < \infty\) En Büyük \(m\)</th><th>Satz 8.26 (katsayı sönümünden pürüzsüzlük: \(\sum |k|^m |c_k| < \infty \implies f \in C^m(\mathbb{R})\) ve seri \(m\) kez terim terim türevlenebilir) Garantisi</th><th>Tipik Örnek</th></tr>
      </thead>
      <tbody>
        <tr><td>\(|c_k| \sim \frac{1}{|k|}\)</td><td>\(\sum |c_k| = \infty\) (ama \(\sum |c_k|^2 < \infty\))</td><td>\(L^2\)-yakınsaklık (sıçrama olabilir!)</td><td>Sägezahn, Kare Dalga</td></tr>
        <tr><td>\(|c_k| \sim \frac{1}{|k|^2}\)</td><td>\(m = 0\) (\(\sum 1/k^2 < \infty\), ama \(\sum 1/k = \infty\))</td><td>Düzgün yakınsaklık &amp; \(C^0\) (kırık köşe olabilir)</td><td>Üçgen Dalga \(|x|\), Parabol \((\pi-x)^2/4\)</td></tr>
        <tr><td>\(|c_k| \sim \frac{1}{|k|^3}\)</td><td>\(m = 1\) (\(\sum k/k^3 = \sum 1/k^2 < \infty\))</td><td>\(C^1\) (1 kez terim terim türev serbest!)</td><td>\(c_k = (1+|k|^3)^{-1}\)</td></tr>
        <tr><td>\(|c_k| \sim \frac{1}{|k|^{m+2}}\) (veya \(e^{-\alpha|k|}\))</td><td>Verilen \(m\) (veya \(\forall m \implies C^\infty\))</td><td>\(C^m\) (üstel sönümde \(C^\infty\)!)</td><td>Isı/Laplace çözümleri \(r^{|k|}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- CANLI LAB 6 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">İnteraktif Lab 6 — Fourier Kısmi Toplamı \(T_N f\), Orta Değer &amp; Parseval</div>
    </div>
    <span class="slide-badge">Canlı SVG Laboratuvarı</span>
  </div>
  <p>Aşağıdaki canlı laboratuvarda harmonik sayısını \(N\) (1..30) artırarak Sägezahn, kare dalga ve sürekli üçgen dalgada \(T_N f(x)\)'in sıçrama noktalarında nasıl \(\frac{1}{2}(f(x^+)+f(x^-))\) orta noktasına kilitlendiğini, Gibbs aşımını ve \(\sum_{k=1}^N \frac{1}{k^2} \to \frac{\pi^2}{6}\) Parseval yakınsamasını canlı gözlemle!</p>
  <div id="lab-hm3-fourier" class="lab-mount"></div>
</div>

<!-- REZEPT + 1'E 1 PRATİK (SORU TİPİ 4) -->
<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 4 (Kap. 8.5 &amp; 8.3): Noktasal/Düzgün Fourier Yakınsaklığı, \(C^m\)-Pürüzsüzlük &amp; Parseval Toplamı — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana parçalı bir \(2\pi\)-periyodik fonksiyon veya doğrudan katsayıları \(c_k\) verilip: (a) belli noktalardaki Fourier serisi limiti, (b) düzgün yakınsaklık, (c) \(C^m\) pürüzsüzlük mertebesi veya (d) Parseval ile sonsuz seri toplamı sorulur.</p>
  <ol>
    <li><strong>Noktasal Limit (Satz 8.21 — noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)):</strong> Fonksiyon parçalı \(C^1\) ise her \(x_0\)'da sağ limit \(f(x_0^+)\) ve sol limit \(f(x_0^-)\) değerlerini bul (uç noktalarda mutlaka \(2\pi\)-periyodikliği kullanarak komşu periyottan gelen limiti al!) ve \(\frac{1}{2}(f(x_0^+) + f(x_0^-))\) hesapla.</li>
    <li><strong>Düzgün Yakınsaklık (Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar):</strong> Parçalı \(C^1\) yanında <strong>hem iç sıçrama noktalarını hem de periyot sınırını \(f(-\pi^+) = f(\pi^-)\)</strong> kontrol et! Tek bir sıçrama varsa düzgün yakınsaklık <strong>yoktur</strong>; hiç sıçrama yoksa <strong>vardır</strong>!</li>
    <li><strong>Katsayıdan Pürüzsüzlük (Satz 8.26 — katsayı sönümünden pürüzsüzlük: \(\sum |k|^m |c_k| < \infty \implies f \in C^m(\mathbb{R})\) ve seri \(m\) kez terim terim türevlenebilir):</strong> \(|k|^m |c_k| \sim |k|^{m - p}\) üssünü incele. \(\sum |k|^{m-p} < \infty \iff p - m > 1 \iff m < p - 1\).</li>
    <li><strong>Parseval ile Seri Toplamı (Satz 8.13 — karmaşık Parseval özdeşliği: \(\sum_{k\in\mathbb{Z}} |c_k|^2 = \frac{1}{2\pi}\int_0^{2\pi} |f(x)|^2\,dx\) / Bem. 8.14 — gerçel Parseval özdeşliği: \(\frac{a_0^2}{2} + \sum_{k=1}^\infty (a_k^2 + b_k^2) = \frac{1}{\pi}\int_0^{2\pi} |f(x)|^2\,dx\)):</strong> Sol tarafta \(\frac{1}{\pi}\int_{-\pi}^\pi f(x)^2\,dx\) (veya karmaşıkta \(\frac{1}{2\pi}\int |f|^2\,dx\)) hesapla, sağ tarafta \(\frac{1}{2}a_0^2 + \sum_{n=1}^\infty (a_n^2 + b_n^2)\) (veya \(\sum |c_n|^2\)) ile eşitleyip istenen toplamı yalnız bırak!</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma (Soru Tipi 4 — Sıçrama Limiti, Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar/8.26 &amp; Parseval)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <ol>
    <li><strong>Noktasal &amp; Düzgün Yakınsaklık:</strong> \(2\pi\)-periyodik \(f\) fonksiyonu \([-\pi, \pi)\) üzerinde \(f(x) = \begin{cases} 0, & -\pi \le x < 0 \\ x, & 0 \le x < \pi \end{cases}\) olarak veriliyor. Fourier serisi \(Tf(x)\) değerini \(x = 0\), \(x = \pi\), \(x = -\pi\) ve \(x = \frac{\pi}{2}\) noktalarında bulunuz. \(T_N f \to f\) tüm \(\mathbb{R}\)'de düzgün yakınsar mı?</li>
    <li><strong>Satz 8.26 (katsayı sönümünden pürüzsüzlük: \(\sum |k|^m |c_k| < \infty \implies f \in C^m(\mathbb{R})\) ve seri \(m\) kez terim terim türevlenebilir) Pürüzsüzlük:</strong> \(h(x) = \sum_{k\in\mathbb{Z}} \frac{1}{(1 + k^2)^2}\,e^{ikx}\) serisi için Satz 8.26'nın garanti ettiği en büyük \(m \in \mathbb{N}_0\) (\(h \in C^m(\mathbb{R})\)) değeri kaçtır?</li>
    <li><strong>Parseval Uygulaması:</strong> \([-\pi, \pi)\) üzerinde \(g(x) = \begin{cases} -1, & -\pi \le x < 0 \\ +1, & 0 \le x < \pi \end{cases}\) (kare dalga) fonksiyonunun gerçel Fourier katsayıları \(a_k = 0\), çift \(k\) için \(b_k = 0\) ve tek \(k = 2m+1\) için \(b_{2m+1} = \frac{4}{\pi(2m+1)}\) olduğuna göre, Parseval özdeşliği (Bem. 8.14) ile \(\sum_{m=0}^\infty \frac{1}{(2m+1)^2}\) toplamını tam olarak hesaplayınız!</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>1. şıkta \(x = \pi\) noktasının hemen sağında yeni periyot başlar, yani \(f(\pi^+) = f(-\pi^+) = 0\) olur! Soldan yaklaşırken \(f(\pi^-) = \pi\). Bu iki değeri ortalamayı unutma!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>2. şıkta büyük \(|k|\) için \(|c_k| = \frac{1}{(1+k^2)^2} \sim \frac{1}{k^4}\), yani \(|k|^m |c_k| \sim |k|^{m-4}\); \(\sum |k|^{m-4} < \infty\) olması için \(4 - m > 1\) şartını kontrol et. 3. şıkta \(g(x)^2 = (\pm 1)^2 = 1\) olduğundan sol integral aşırı kolaydır!</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: 1. şıkta \(Tf(0)=0,\; Tf(\pm\pi)=\frac{\pi}{2},\; Tf(\frac{\pi}{2})=\frac{\pi}{2}\) ve düzgün DEĞİL! 2. şıkta en büyük \(m = 2\) (\(h \in C^2\)). 3. şıkta \(\frac{1}{\pi}\int_{-\pi}^{\pi} 1\,dx = 2 = \frac{16}{\pi^2}\sum_{m=0}^\infty \frac{1}{(2m+1)^2} \implies \frac{\pi^2}{8}\).</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Noktasal Limitler &amp; Düzgün Yakınsaklık:</strong></p>
      <p>\(f\) fonksiyonu \([-\pi, 0)\) ve \((0, \pi)\) parçalarında pürüzsüz (\(f'=0\) ve \(f'=1\)) olduğundan <strong>parçalı \(C^1\)</strong>'dir; dolayısıyla Satz 8.21 (noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)) her \(x \in \mathbb{R}\) için geçerlidir:</p>
      <ul>
        <li>\(x = 0\): \(f(0^-) = 0\) ve \(f(0^+) = 0 \implies Tf(0) = \frac{0 + 0}{2} = 0\). (Burada sıçrama yok, yalnızca kırık köşe var!)</li>
        <li>\(x = \frac{\pi}{2}\): İç süreklilik noktası olduğundan \(Tf\!\left(\frac{\pi}{2}\right) = f\!\left(\frac{\pi}{2}\right) = \frac{\pi}{2}\).</li>
        <li>\(x = \pi\): Soldan \(f(\pi^-) = \pi\). Sağdan yeni periyot \(-\pi\)'den başlar: \(f(\pi^+) = f(-\pi^+) = 0\). Dolayısıyla \(Tf(\pi) = \frac{\pi + 0}{2} = \frac{\pi}{2}\)!</li>
        <li>\(x = -\pi\): \(2\pi\)-periyodiklikle \(Tf(-\pi) = Tf(\pi) = \frac{\pi}{2}\) (soldan \(f(-\pi^-)=f(\pi^-)=\pi\), sağdan \(f(-\pi^+)=0\)).</li>
        <li><strong>Düzgün Yakınsaklık?</strong> <strong>HAYIR!</strong> Çünkü \(x = \pm\pi\) (ve tüm \((2n+1)\pi\)) noktalarında \(f\) süreksizdir (sıçrama yapar). Sürekli \(T_N f\) polinomları süreksiz bir limite düzgün yakınsayamaz (Satz 7.4 — limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir / Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar).</li>
      </ul>

      <p><strong>2. Satz 8.26 (katsayı sönümünden pürüzsüzlük: \(\sum |k|^m |c_k| < \infty \implies f \in C^m(\mathbb{R})\) ve seri \(m\) kez terim terim türevlenebilir) ile En Büyük \(m\):</strong></p>
      <p>\(|c_k| = \frac{1}{(1 + k^2)^2}\). \(k \neq 0\) için \(\frac{|k|^m}{(1+k^2)^2} \le \frac{|k|^m}{k^4} = \frac{1}{|k|^{4 - m}}\) ve aynı zamanda \(1 + k^2 \le 2k^2\) olduğundan \(\frac{|k|^m}{(1+k^2)^2} \ge \frac{1}{4 |k|^{4-m}}\).</p>
      <ul>
        <li>\(m = 2\): \(4 - m = 2 > 1 \implies \sum_{k\neq 0} \frac{1}{|k|^2} < \infty \implies \sum_{k\in\mathbb{Z}} |k|^2 |c_k| < \infty\) (yakınsak!).</li>
        <li>\(m = 3\): \(4 - m = 1 \implies \sum_{k\neq 0} \frac{1}{4|k|} = \infty\) (harmonik seri ıraksak!).</li>
      </ul>
      <p>Dolayısıyla Satz 8.26'nın (katsayı sönümünden pürüzsüzlük: \(\sum |k|^m |c_k| < \infty \implies f \in C^m(\mathbb{R})\) ve seri \(m\) kez terim terim türevlenebilir) garanti ettiği en büyük mertebe <strong>\(m = 2\)</strong>, yani <strong>\(h \in C^2(\mathbb{R})\)</strong>'dir!</p>

      <p><strong>3. Parseval Özdeşliği ile Seri Toplamı:</strong></p>
      <p>Gerçel Parseval (Bem. 8.14 — gerçel Parseval özdeşliği: \(\frac{a_0^2}{2} + \sum_{k=1}^\infty (a_k^2 + b_k^2) = \frac{1}{\pi}\int_0^{2\pi} |f(x)|^2\,dx\)): \(\frac{1}{\pi}\int_{-\pi}^{\pi} g(x)^2\,dx = \frac{1}{2}a_0^2 + \sum_{k=1}^\infty (a_k^2 + b_k^2)\).</p>
      <ul>
        <li><strong>Sol Taraf:</strong> \(x \neq 0, \pm\pi\) için \(g(x)^2 = (\pm 1)^2 = 1\) olduğundan:
          \[ \frac{1}{\pi}\int_{-\pi}^{\pi} 1\,dx = \frac{2\pi}{\pi} = 2. \]
        </li>
        <li><strong>Sağ Taraf:</strong> \(a_k = 0\) ve yalnızca tek \(k = 2m+1\) için \(b_{2m+1} = \frac{4}{\pi(2m+1)}\) olduğundan:
          \[ \sum_{m=0}^\infty \left(\frac{4}{\pi(2m+1)}\right)^2 = \frac{16}{\pi^2}\sum_{m=0}^\infty \frac{1}{(2m+1)^2}. \]
        </li>
      </ul>
      <p>İki tarafı eşitleyip toplamı yalnız bırakalım:</p>
      \[ 2 = \frac{16}{\pi^2}\sum_{m=0}^\infty \frac{1}{(2m+1)^2} \implies \boxed{\sum_{m=0}^\infty \frac{1}{(2m+1)^2} = \frac{2\pi^2}{16} = \frac{\pi^2}{8}.} \]

      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung (El İle Sağlama)</div>
        <p>Az önce Kap. 8.2 pratik sorusunda \(|x|\) üçgen dalgasının \(x=0\) değerinden \(\sum_{m=0}^\infty \frac{1}{(2m+1)^2} = \frac{\pi^2}{8}\) bulmuştuk; şimdi tamamen farklı bir yoldan (kare dalga + Parseval!) birebir aynı \(\frac{\pi^2}{8}\) sonucuna ulaştık! Ayrıca \(\sum_{k=1}^\infty \frac{1}{k^2} = \underbrace{\sum \frac{1}{(2m+1)^2}}_{\text{tekler}} + \underbrace{\frac{1}{4}\sum \frac{1}{k^2}}_{\text{çiftler}} \implies \text{tekler} = \frac{3}{4}\cdot\frac{\pi^2}{6} = \frac{\pi^2}{8}\) — üç bağımsız doğrulama da tuttu!</p>
      </div>
    </div>
  </details>
</div>

<!-- MINI QUIZ -->
<div class="mini-quiz" data-ans="2">
  <div class="mq-q"><strong>Anlama Kontrolü (Kap. 8.5):</strong> \([-\pi, \pi]\) aralığında \(f(x) = e^x\) olarak tanımlanıp tüm \(\mathbb{R}\)'ye \(2\pi\)-periyodik genişletilen fonksiyonun Fourier serisi \(Tf(x)\) hakkında aşağıdakilerden hangisi <strong>DOĞRUDUR</strong>?</div>
  <button type="button" class="mq-opt" data-idx="0">A) \(e^x\) sonsuz türevlenebilir olduğundan Fourier serisi tüm \(\mathbb{R}\)'de düzgün yakınsar.</button>
  <button type="button" class="mq-opt" data-idx="1">B) \(x = \pi\) noktasında Fourier serisi \(e^\pi\) değerine yakınsar.</button>
  <button type="button" class="mq-opt" data-idx="2">C) \(f(-\pi) = e^{-\pi} \neq e^{\pi} = f(\pi)\) olduğundan periyodik uzantı süreksizdir; yakınsaklık düzgün değildir ve \(x = \pi\)'de \(\frac{e^\pi + e^{-\pi}}{2} = \cosh(\pi)\) değerine yakınsar.</button>
  <button type="button" class="mq-opt" data-idx="3">D) \(e^x\) sürekli ama periyodik olmadığı için Fourier serisi hiçbir noktada yakınsamaz.</button>
  <div class="mq-fb" data-fb-correct="✓ Doğru! Harika yakaladın! Periyodik uzantıda x=π'ye soldan e^π, sağdan ise yeni periyodun başlangıcı f(−π⁺)=e^{−π} gelir. İkisi farklı olduğu için sıçrama vardır (Satz 8.25 — düzgün yakınsaklık teoremi: 2π-periyodik sürekli (f(0)=f(2π)) + parçalı C¹ ⇒ T_N f → f düzgün — çalışmaz, düzgün değil!) ve Satz 8.21 (noktasal yakınsaklık teoremi: parçalı C¹ periyodik f için T_N f(x) → ½(f(x⁺)+f(x⁻))) gereği Tf(π) = ½(e^π + e^{−π}) = cosh(π) olur!" data-fb-wrong="✗ Yanlış! Periyodik sınır tuzağına dikkat: e^x kendi içinde pürüzsüz olsa da f(−π)=e^{−π} ≠ e^π=f(π) olduğundan 2π-periyodik uzantı ±π'de sıçrama yapar! Bu yüzden düzgün yakınsaklık yoktur ve Satz 8.21 gereği Tf(π) = ½(e^π + e^{−π}) = cosh(π) çıkar (C şıkkı)."></div>
</div>

<div style="text-align:right;margin-top:16px"><button class="done-toggle" data-done="sec-hm3-k8-konv" type="button">☐ Tamamlandı İşaretle</button></div>
`;
