window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET3 — V09 F.16–45: SPRUNG, SIGNUM, HILBERT-TRANSFORMATION, ANALYT. SIGNAL & STFT
============================================================================ */
window.SECTIONS['sec-et3-v09-hilbert-stft'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 V09 F.16–45 (Tam Kapsam)</span>
    <span class="hero-tag">⚡ Sprung \(\varepsilon(t)\), Geschalteter Cos/Sin &amp; Signum</span>
    <span class="hero-tag">🔀 Hilbert-Transformation &amp; Analytisches Signal</span>
    <span class="hero-tag">🪟 STFT / Gabor &amp; Lab 9</span>
  </div>
  <h1>V09: Basamak Spektrumu, Hilbert-Dönüşümü, Analitik Sinyal &amp; STFT</h1>
  <p>V08'de <span class="de-term" data-tr="Birim basamak fonksiyonu">Sprungfunktion</span> \(\varepsilon(t)\)'nin türevini alarak spektrumundaki DC terimini kaybettiğimizi görmüştük! Bu bölümde sıfırdan başlayarak \(\varepsilon(t)\)'nin eksiksiz Fourier dönüşümünü, anlık açılan sinüzoidlerin (<span class="de-term" data-tr="t=0'da anahtarlanan (başlatılan) kosinüs/sinüs">geschaltete Cosinus-/Sinusfunktionen</span>) spektrumlarını, nedensel sistemlerde gerçel ve sanal kısmı birbirine bağlayan <span class="de-term" data-tr="Nedensel sinyallerde spektrumun veya analitik sinyalin gerçel ve sanal kısımlarını 90° faz kaymasıyla bağlayan dönüşüm">Hilbert-Transformation</span>'ı, <span class="de-term" data-tr="Yalnızca pozitif frekans bileşenlerini taşıyan karmaşık analitik sinyal">Analytisches Signal</span> \(s_+(t)\)'yi ve zamanla değişen sinyaller için <span class="de-term" data-tr="Kısa Zamanlı Fourier Dönüşümü (Short-Time Fourier Transform)">Kurzzeit-Fourier-Transformation (STFT)</span> pencereleme yöntemlerini öğreneceğiz.</p>
</div>

<div class="callout">
  <div class="callout-title">🌉 V07/V08 → V09 Hızlı Tekrar Köprüsü (V09 F.2–15 Özeti)</div>
  <p>V09'un ilk 15 slaytı bir önceki dersin temel yapı taşlarını özetler: (1) Karmaşık sinyallerde <span class="de-term" data-tr="Hermitik çift/tek ayrıştırma">gerade/ungerade Komponenten</span> \(s_{\text{g}}(t) = \frac{1}{2}[s(t)+s^*(-t)] \fcorr \operatorname{Re}\{S(f)\}\) ve \(s_{\text{u}}(t) = \frac{1}{2}[s(t)-s^*(-t)] \fcorr j\operatorname{Im}\{S(f)\}\); (2) Simetri/İkilik (Symmetrietheorem) \((3.68)–(3.70)\): \(s(t) \fcorr S(f) \implies S(t) \fcorr s(-f)\); (3) Zaman çarpımı \(\leftrightarrow\) frekans konvolüsyonu \((3.75)\); (4) \(\operatorname{rect}(t/T) \fcorr |T|\operatorname{si}(\pi T f)\), \(\cos(2\pi F t) \fcorr \frac{1}{2}[\delta(f+F)+\delta(f-F)]\), \(\sin(2\pi F t) \fcorr \frac{j}{2}[\delta(f+F)-\delta(f-F)]\); (5) Dirac tarağı \(\Sha(t) = \sum \delta(t-kT) \fcorr \frac{1}{|T|}\sum\delta(f-kF)\) ve türev hilesiyle \(\varepsilon(t) \fcorr \frac{1}{j2\pi f} + c\,\delta(f)\) \((3.99)\) — şimdi o gizemli \(c\) sabitini bulmakla başlıyoruz!</p>
</div>

<!-- 1. SPRUNG & GESCHALTETE COS/SIN -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Sprungfunktion \(\varepsilon(t)\), Anahtarlanan Cosinus/Sinus &amp; Kaydırma Genellemesi</div>
    </div>
    <span class="slide-badge">V09 F.16–20 • (3.100)–(3.101)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — \(\varepsilon(t)\)'nin İçindeki Gizli \(1/2\) Sabiti Nereden Geliyor?:</strong> Türev almak (\(\frac{d}{dt}\varepsilon(t) = \delta(t)\)) bir sinyalin sabit (<span class="de-term" data-tr="Doğru akım / ortalama değer bileşeni">Gleichanteil</span>) yüksekliğini siler; çünkü \(\varepsilon(t) + b\)'nin türevi de \(\delta(t)\)'dir! Bunu kurtarmak için \(\varepsilon(t)\)'yi <strong>çift</strong> ve <strong>tek</strong> parçalara böleriz: \(t > 0\)'da \(1\), \(t < 0\)'da \(0\) olan bir basamağın ortalaması (çift parçası) her yerde <strong>\(\frac{1}{2}\)</strong>'dir! Sabit \(\frac{1}{2}\)'nin Fourier dönüşümü de tam \(\frac{1}{2}\delta(f)\)'dir!
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1 (V09 F.16): Basamak Fonksiyonunun Tam Spektrumu — (3.100)">
      <p>V08'deki \((3.99)\) eşitliğinden elimizde \(S_\varepsilon(f) = c\cdot\delta(f) + \frac{1}{j2\pi f}\) vardı. Burada \(c\cdot\delta(f)\) tamamen gerçel (çift simetrik) olduğu için \(\operatorname{Re}\{S_\varepsilon(f)\}\)'dir. Simetri özelliği gereği \(\operatorname{Re}\{S_\varepsilon(f)\}\), zaman alanındaki çift bileşen \(\varepsilon_{\text{g}}(t)\)'ye karşılık gelir:</p>
      \[ \varepsilon_{\text{g}}(t) = \frac{1}{2}\varepsilon(t) + \frac{1}{2}\varepsilon(-t) = \frac{1}{2} = c \quad\Longrightarrow\quad c\cdot\delta(f) = \frac{1}{2}\delta(f) \]
      <p><strong>Not:</strong> \(t=0\)'da da \(\varepsilon(0) = 1/2\) kabul edildiğinden \(\frac{1}{2}\varepsilon(0)+\frac{1}{2}\varepsilon(0) = \frac{1}{2}\) tüm \(t \in \mathbb{R}\) için kusursuz sağlanır! \(\frac{1}{j} = -j\) yazarsak:</p>
      \[ \boxed{S_\varepsilon(f) = \frac{1}{2}\delta(f) - j\frac{1}{2\pi f}} \qquad (3.100) \]
    </div>

    <div class="step-item" data-step-title="Adım 2 (V09 F.17–18): Geschaltete Cosinusfunktion — (3.101)">
      <p>Gerçek laboratuvarda bir sinyal jeneratörünü \(t = 0\) anında açtığımızda elde ettiğimiz sinyal \(s(t) = \varepsilon(t)\cdot\cos(2\pi F t)\)'dir. Zaman alanında çarpım = frekans alanında katlama (konvolüsyon) \((3.75)\):</p>
      \[ S(f) = \left[\frac{1}{2}\delta(f) - j\frac{1}{2\pi f}\right] * \left[\frac{1}{2}\left(\delta(f-F) + \delta(f+F)\right)\right] \]
      <p>Dirac süzme özelliği \(X(f)*\delta(f \mp F) = X(f \mp F)\) her iki terimi ayrı ayrı \(\pm F\) noktalarına kaydırır:</p>
      \[ \Rightarrow\; S(f) = \frac{1}{4}\left[\delta(f - F) + \delta(f + F)\right] - \frac{j}{4\pi}\left[\frac{1}{f - F} + \frac{1}{f + F}\right] \qquad (3.101) \]
      <p><strong>Fiziksel Yorum:</strong> Sonsuz süren kosinüsün spektrumu sadece \(\pm F\)'de iki keskin iğneyken (\(\frac{1}{2}\delta(f\mp F)\)), \(t=0\)'da <em>aniden kesildiği</em> için genliği yarıya düşer (\(\frac{1}{4}\)) ve sanal kısımda \(\pm F\) noktalarında \(\pm\infty\)'a uzanan \(1/(f\mp F)\) hiperbolik "etekler" (sızıntı) oluşur!</p>
    </div>

    <div class="step-item" data-step-title="Adım 3 (V09 F.19–20): Kaydırılmış Anahtarlı Kosinüs &amp; Geschalteter Sinus">
      <p>Kosinüsü \(t_0\) kadar kaydırıp sonra \(\varepsilon(t)\) ile açarsak: \(s(t) = \varepsilon(t)\cdot\{\cos(2\pi F t)*\delta(t-t_0)\}\).</p>
      <p>Önce kaydırma teoremiyle \(\{\cos(2\pi F t)*\delta(t-t_0)\} \fcorr \frac{1}{2}[\delta(f-F)+\delta(f+F)]\cdot e^{-j2\pi f t_0} = \frac{1}{2}[\delta(f-F)e^{-j2\pi F t_0} + \delta(f+F)e^{+j2\pi F t_0}]\).</p>
      <p>Şimdi \(S_\varepsilon(f)\) ile katlarsak genel formül çıkar:</p>
      \[ \Rightarrow\; S(f) = \frac{1}{4}\left[\delta(f-F)e^{-j2\pi F t_0} + \delta(f+F)e^{j2\pi F t_0}\right] - \frac{j}{4\pi}\left[\frac{e^{-j2\pi F t_0}}{f - F} + \frac{e^{j2\pi F t_0}}{f + F}\right] \]
      <ul>
        <li><strong>Kosinüs için (\(t_0 = 0\)):</strong> \(e^{\pm j2\pi F\cdot 0} = 1 \implies\) doğrudan \((3.101)\) (Diraclar <strong>gerçel</strong>, etekler <strong>sanal</strong>!).</li>
        <li><strong>Sinüs için (\(t_0 = \frac{1}{4F}\), çünkü \(\cos(2\pi F(t-\frac{1}{4F})) = \sin(2\pi F t)\)):</strong> \(e^{\pm j2\pi F\cdot\frac{1}{4F}} = e^{\pm j\frac{\pi}{2}} = \pm j\) koyulur (\(-j\cdot(-j) = -1\), \(-j\cdot(+j) = +1\)):
          \[ s(t) = \varepsilon(t)\sin(2\pi F t) \;\stackrel{\mathcal{F}}{\longleftrightarrow}\; S(f) = \frac{j}{4}\left[\delta(f+F) - \delta(f-F)\right] + \frac{1}{4\pi}\left[\frac{1}{f+F} - \frac{1}{f-F}\right] \]
          <em>Dikkat (V09 F.19):</em> Sinüste \(t=0\)'da sıçrama olmadığı için sürekli başlar; Diraclar <strong>sanal (\(\pm j/4\))</strong>, asimptotik etekler <strong>gerçel (\(\frac{1}{f+F}-\frac{1}{f-F}\))</strong> olur ve \(|f|\to\infty\)'da \(\frac{-2F}{f^2}\) olarak çok daha hızlı sönümlenir!</li>
      </ul>
    </div>
  </div>

  <!-- SVG: S_epsilon(f) and Switched Cosine/Sine Spectra -->
  <div class="diagram-box">
    <svg viewBox="0 0 750 220" width="710" height="208" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrH9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="arrH9Red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)"/>
        </marker>
      </defs>

      <!-- Left Panel: S_epsilon(f) -->
      <rect x="8" y="8" width="358" height="204" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="187" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Basamak Spektrumu S_ε(f) = ½δ(f) − j/(2πf)</text>
      <line x1="28" y1="120" x2="346" y2="120" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arrH9)"/>
      <line x1="187" y1="196" x2="187" y2="38" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arrH9)"/>
      <text x="342" y="135" font-size="11" fill="var(--text)">f</text>
      <text x="176" y="135" font-size="11" fill="var(--text-muted)">0</text>
      <!-- Real Dirac (1/2) at f=0 -->
      <line x1="187" y1="120" x2="187" y2="62" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#arrH9)"/>
      <text x="196" y="64" font-size="11" font-weight="800" fill="var(--rwth-blue)">Re: (½)δ(f)</text>
      <!-- Imag hyperbola -1/(2pi f): positive for f<0, negative for f>0 -->
      <path d="M 38,113 C 105,110 154,96 172,44" fill="none" stroke="var(--accent-red)" stroke-width="2.2"/>
      <path d="M 202,194 C 220,144 268,130 336,127" fill="none" stroke="var(--accent-red)" stroke-width="2.2"/>
      <text x="98" y="78" font-size="10.5" font-weight="700" fill="var(--accent-red)">Im = −1/(2πf) &gt; 0</text>
      <text x="275" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">Im = −1/(2πf) &lt; 0</text>

      <!-- Right Panel: Switched Cosine S(f) -->
      <rect x="384" y="8" width="358" height="204" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="563" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Anahtarlı Kosinüs ε(t)cos(2πFt) Spektrumu</text>
      <line x1="402" y1="120" x2="724" y2="120" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arrH9)"/>
      <line x1="563" y1="196" x2="563" y2="38" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arrH9)"/>
      <text x="720" y="135" font-size="11" fill="var(--text)">f</text>
      <!-- Dashed asymptotes at -F and +F -->
      <line x1="490" y1="44" x2="490" y2="196" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="636" y1="44" x2="636" y2="196" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="480" y="135" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">−F</text>
      <text x="644" y="135" font-size="10.5" font-weight="700" fill="var(--text)">+F</text>
      <!-- Real Diracs (1/4) at -F and +F -->
      <line x1="490" y1="120" x2="490" y2="70" stroke="var(--rwth-blue)" stroke-width="2.4" marker-end="url(#arrH9)"/>
      <line x1="636" y1="120" x2="636" y2="70" stroke="var(--rwth-blue)" stroke-width="2.4" marker-end="url(#arrH9)"/>
      <text x="498" y="68" font-size="10" font-weight="700" fill="var(--rwth-blue)">Re (¼)</text>
      <text x="643" y="68" font-size="10" font-weight="700" fill="var(--rwth-blue)">Re (¼)</text>
      <!-- Im{S(f)} = -(1/(4pi)) * [1/(f-F) + 1/(f+F)] -->
      <!-- For f < -F: both negative -> -[...] > 0 -->
      <path d="M 406,115 C 446,111 472,98 483,44" fill="none" stroke="var(--accent-red)" stroke-width="2"/>
      <!-- For -F < f < F: crosses 0 at f=0! -->
      <path d="M 497,196 C 510,138 538,125 563,120 C 588,115 616,102 629,44" fill="none" stroke="var(--accent-red)" stroke-width="2"/>
      <!-- For f > F: both positive -> -[...] < 0 -->
      <path d="M 643,196 C 654,142 680,129 720,125" fill="none" stroke="var(--accent-red)" stroke-width="2"/>
      <text x="563" y="204" text-anchor="middle" font-size="10" fill="var(--text-muted)">Kırmızı eğri: Im{S(f)} (f=0'da sıfırdan geçer, ±F'de ±∞ kutup!)</text>
    </svg>
    <div class="diagram-caption">V09 F.16–19: Basamak fonksiyonunda ½δ(f) DC darbesi ve −j/(2πf) hiperbolü (sol); t=0'da açılan kosinüs bu yapıyı ±F'ye kopyalayarak ¼[δ(f−F)+δ(f+F)] ve ±F asimptotlarını üretir (sağ).</div>
  </div>
</div>

<!-- 2. INTEGRATIONSTHEOREM & SIGNUM -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Integrationstheorem der FT &amp; Vorzeichenfunktion \(\operatorname{sgn}(t)\)</div>
    </div>
    <span class="slide-badge">V09 F.21–22 • (3.102)–(3.104)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi:</strong> Basamak fonksiyonunun spektrumu \(S_\varepsilon(f) = \frac{1}{2}\delta(f) + \frac{1}{j2\pi f}\) artık elimizde olduğuna göre, herhangi bir sinyali \(-\infty\)'dan \(t\)'ye integre etmek \(\varepsilon(t)\) ile katlamak (konvolüsyon) demektir! Peki işaretleme (<span class="de-term" data-tr="İşaret fonksiyonu: negatifte -1, pozitifte +1">Signum-Funktion</span>) \(\operatorname{sgn}(t)\) neden \(\varepsilon(t)\)'den daha temiz bir spektruma sahiptir? Çünkü \(\operatorname{sgn}(t) = 2\varepsilon(t) - 1\) yaptığımızda, \(+1\)'lik DC yüksekliği \(\varepsilon(t)\)'deki \(\frac{1}{2}\cdot 2 = 1\) DC yüksekliğini <strong>tamamen sıfırlar</strong> ve geriye sadece tekil \(-j\frac{1}{\pi f}\) kalır!
  </div>

  <div class="formula-card">
    <h4>Fourier İntegral Teoremi &amp; Signum Spektrumu — (3.102)–(3.104)</h4>
    <p><strong>1. İntegral Teoremi (V09 F.21):</strong> \(\int_{-\infty}^t s(\tau)\,d\tau = s(t) * \varepsilon(t)\) olduğundan:</p>
    \[ \int_{-\infty}^t s(\tau)\,d\tau \;\stackrel{\mathcal{F}}{\longleftrightarrow}\; S(f)\cdot\left[\frac{1}{2}\delta(f) + \frac{1}{j2\pi f}\right] = \frac{S(f)}{j2\pi f} + \frac{1}{2}S(0)\cdot\delta(f) \qquad (3.102) \]
    <p><em>(Süzme özelliği \((1.26)\): \(S(f)\cdot\delta(f) = S(0)\cdot\delta(f)\) kullanıldı.)</em></p>
    <p><strong>2. Signum Fonksiyonu (V09 F.22):</strong></p>
    \[ \varepsilon(t) = \begin{cases} 0, & t < 0 \\ 1/2, & t = 0 \\ 1, & t > 0 \end{cases}, \qquad \operatorname{sgn}(t) = 2\varepsilon(t) - 1 = \begin{cases} -1, & t < 0 \\ 0, & t = 0 \\ 1, & t > 0 \end{cases} \qquad (3.103) \]
    \[ \mathcal{F}\{\operatorname{sgn}(t)\} = 2\left[\frac{1}{2}\delta(f) - j\frac{1}{2\pi f}\right] - \delta(f) = -j\frac{1}{\pi f} \qquad (3.104) \]
  </div>

  <div class="trap-box">
    <strong>🚨 V09 F.21 Profesör El Yazısı Uyarısı — "Kein Diracimpuls bei \(f = 0\) in \(S(f)\) erlaubt!"</strong>
    İntegral teoremi \((3.102)\)'yi kullanırken dikkat et: <strong>\(S(f)\) içinde \(f = 0\) noktasında bir Dirac dürtüsü olmamalıdır!</strong> Neden? Eğer \(s(t)\) içinde sabit (DC) bir terim \(c \fcorr c\delta(f)\) varsa, formüldeki \(S(0)\cdot\delta(f)\) çarpımı \(\delta(0)\cdot\delta(f)\) gibi matematiksel olarak tanımsız bir Dirac karesi üretir ve zaman alanında \(\int c\,dt = c\cdot t\) sonsuza ıraksadığı için klasik Fourier integrali mevcut değildir! (Sınavda her zaman \(s(t)\)'nin DC bileşensiz olup olmadığını kontrol et!)
  </div>
</div>

<!-- 3. KAUSALITÄT & HILBERT IM FREQUENZBEREICH -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Nedensel Sinyaller &amp; Frekans Alanında Hilbert-Dönüşümü</div>
    </div>
    <span class="slide-badge">V09 F.23–28 • (3.105)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Nedensellik Neden \(\operatorname{Re}\{S(f)\}\) ve \(\operatorname{Im}\{S(f)\}\)'yi Birbirine Kilitler?:</strong> Eğer bir \(s(t)\) sinyali veya dürtü yanıtı \(h(t)\) <strong>nedensel (kausal)</strong> ise (\(t < 0\)'da sıfır), onun çift parçası \(s_{\text{g}}(t) = \frac{1}{2}[s(t)+s(-t)]\) ile tek parçası \(s_{\text{u}}(t) = \frac{1}{2}[s(t)-s(-t)]\), \(t>0\)'da tamamen aynı, \(t<0\)'da ise birebir zıt işaretlidir! Yani iki parça arasında tek fark bir \(\operatorname{sgn}(t)\) çarpanıdır! Frekansa geçince zaman çarpımı olan \(\operatorname{sgn}(t)\), frekansta \(-j\frac{1}{\pi f}\) ile katlamaya (Hilbert dönüşümüne) dönüşür. Bu yüzden nedensel bir sistemin tek başına sadece gerçel kısmını biliyorsan, sanal kısmını (ve dolayısıyla fazını) sıfırdan hesaplayabilirsin!
  </div>

  <div class="formula-card">
    <h4>Nedensel Sinyal Koşulu &amp; Frekans Hilbert Çifti — (3.105)</h4>
    <p><strong>Nedensel \(s(t)\) için (\(t \neq 0\)):</strong> \(s_{\text{u}}(t) = s_{\text{g}}(t)\cdot\operatorname{sgn}(t)\) ve \(s_{\text{g}}(t) = s_{\text{u}}(t)\cdot\operatorname{sgn}(t)\).</p>
    <p>Frekans karşılıkları \(s_{\text{g}}(t) \fcorr \operatorname{Re}\{S(f)\}\), \(s_{\text{u}}(t) \fcorr j\operatorname{Im}\{S(f)\}\) ve \(\operatorname{sgn}(t) \fcorr -j\frac{1}{\pi f}\) çarpım teoremi \((3.75)\) ile konvolüsyona dönüşür:</p>
    \[ \operatorname{Re}\{S(f)\} = \operatorname{Im}\{S(f)\} * \frac{1}{\pi f}, \qquad \operatorname{Im}\{S(f)\} = -\operatorname{Re}\{S(f)\} * \frac{1}{\pi f} \qquad (3.105) \]
    <p><strong>Önemli Özdeşlik (Çift Hilbert, V09 F.26):</strong> Hilbert işlemini arka arkaya 2 kez uygularsan \(\operatorname{Re}\{S\} = [-\operatorname{Re}\{S\}*\frac{1}{\pi f}]*\frac{1}{\pi f}\) olduğu için:</p>
    \[ \boxed{\frac{1}{\pi f} * \frac{1}{\pi f} = -\delta(f)} \quad\text{ve zaman alanında}\quad \frac{1}{\pi t} * \frac{1}{\pi t} = -\delta(t) \]
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Hızlı Doğrulama (V09 F.26): Basamak S_ε(f) İçin Hilbert Testi">
      <p>\(\varepsilon(t)\) nedenseldir ve \(\operatorname{Re}\{S_\varepsilon(f)\} = \frac{1}{2}\delta(f)\)'dir. Hilbert formülü \((3.105)\)'i uygularsak:</p>
      \[ \operatorname{Im}\{S_\varepsilon(f)\} = -\operatorname{Re}\{S_\varepsilon(f)\} * \frac{1}{\pi f} = -\frac{1}{2}\delta(f) * \frac{1}{\pi f} = -\frac{1}{2\pi f} \quad\checkmark \]
      <p>Tek satırda \((3.100)\)'daki \(-\frac{1}{2\pi f}\) sanal kısmı eksiksiz elde edildi!</p>
    </div>

    <div class="step-item" data-step-title="Tam İspat (V09 F.27–28): RC-Tiefpass İçin Re{H(f)} → Im{H(f)} İntegral Hesabı">
      <p>Nedensel 1. derece RC alçak geçiren filtre \(H(f) = \frac{1}{1+j2\pi f RC}\)'nin gerçel ve sanal kısımları \((1.17)–(1.19)\):</p>
      \[ H(f) = \frac{1 - j2\pi f RC}{1 + (2\pi f RC)^2} = \underbrace{\frac{1}{1 + (2\pi f RC)^2}}_{\operatorname{Re}\{H(f)\}} + j\,\underbrace{\left(-\frac{2\pi f RC}{1 + (2\pi f RC)^2}\right)}_{\operatorname{Im}\{H(f)\}} \]
      <p>Şimdi gerçel kısımdan \((3.105)\) integralini kurup gerçekten sanal kısmı verip vermediğini adım adım ispatlayalım:</p>
      <ol>
        <li><strong>Konvolüsyon İntegralini Kur (F.27):</strong> \(\operatorname{Im}\{H(f)\} = -\operatorname{Re}\{H(f)\}*\frac{1}{\pi f} = -\int_{-\infty}^{\infty} \frac{1}{1+(2\pi\theta RC)^2}\cdot\frac{1}{\pi(f-\theta)}\,d\theta\). İşareti içeri alıp payı \((2\pi RC)^2\)'ye bölersek:
          \[ \operatorname{Im}\{H(f)\} = \frac{1}{\pi(2\pi RC)^2}\int_{-\infty}^{\infty} \frac{d\theta}{\left((2\pi RC)^{-2} + \theta^2\right)(\theta - f)} \]</li>
        <li><strong>Standart İntegral Kalıbını Uygula (F.28):</strong>
          \[ \int_{-\infty}^{\infty} \frac{dx}{(a^2 + x^2)(b + cx)} = \frac{1}{a^2 c^2 + b^2}\left[c\ln|b + cx| - c\ln\sqrt{a^2 + x^2} + \frac{b}{a}\arctan\frac{x}{a}\right]_{-\infty}^{\infty} \]
          Burada \(a = \frac{1}{2\pi RC},\; b = -f,\; c = 1,\; x = \theta\) koyalım. Köşeli parantez içindeki iki logaritmayı birleştirirsek \(\ln\frac{|\theta - f|}{\sqrt{(2\pi RC)^{-2}+\theta^2}}\) olur; \(\theta \to \pm\infty\) sınırlarında oran \(1\)'e gider ve \(\ln(1) = 0\) olarak <strong>tamamen yok olur!</strong></li>
        <li><strong>Arctan Sınırlarını Hesapla:</strong> \(\left.\arctan(2\pi RC\theta)\right|_{-\infty}^{\infty} = \frac{\pi}{2} - \left(-\frac{\pi}{2}\right) = \pi\):
          \[ \operatorname{Im}\{H(f)\} = \frac{-f(2\pi RC)\cdot\left[\frac{\pi}{2} - \left(-\frac{\pi}{2}\right)\right]}{\pi\,(2\pi RC)^2\left((2\pi RC)^{-2} + f^2\right)} = \frac{-\pi f (2\pi RC)}{\pi\left(1 + f^2(2\pi RC)^2\right)} = -\frac{2\pi f RC}{1 + (2\pi f RC)^2} \quad\checkmark \]</li>
      </ol>
    </div>
  </div>
</div>

<!-- 4. HILBERT IM ZEITBEREICH, ANALYTISCHES SIGNAL & TAB 3.4 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Zaman Alanında Hilbert, Analytisches Signal \(s_+(t)\), Allpass &amp; Tab. 3.4</div>
    </div>
    <span class="slide-badge">V09 F.29–37 • (3.106)–(3.112)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Analytisches Signal \(s_+(t)\) Neden Gereklidir?:</strong> Gerçel bir sinyalin spektrumunun negatif frekansları (\(f < 0\)), pozitif frekansların ayna kopyasından (\(S(-f)=S^*(f)\)) ibarettir; yani fazladan bilgi taşımaz! Negatif frekansları bıçak gibi kesip atmak için frekansta \(\varepsilon(f)\) ile çarparız: \(S_+(f) = S(f)\cdot\varepsilon(f)\). Zamanda ise bu işlem sinyale kendisinin \(90^\circ\) faz kaydırılmış hali olan Hilbert dönüşümünü sanal kısım olarak eklemekle aynıdır (\(s_+(t) = \frac{1}{2}s(t) + \frac{j}{2}s(t)*\frac{1}{\pi t}\))! Bu sayede anlık genlik (zarf) ve anlık frekansı kolayca çıkarır, haberleşmede tek yan bant (SSB) modülasyonu yaparız!
  </div>

  <div class="formula-card">
    <h4>Analitik Sinyal &amp; Hilbert-Allpass Temel Eşitlikleri — (3.106)–(3.112)</h4>
    <ul>
      <li><strong>Frekans Basamağının Ters FT'si (Simetri Teoremi \((3.68)\)):</strong> \((3.100)\)'deki \(S_\varepsilon(f) = \frac{1}{2}\delta(f) - j\frac{1}{2\pi f}\) ifadesinde \(f \leftrightarrow -t\) simetrisini işletirsek:
        \[ \varepsilon(f) \;\stackrel{\mathcal{F}^{-1}}{\longleftrightarrow}\; s_\varepsilon(t) = \frac{1}{2}\delta(t) + j\frac{1}{2\pi t} \qquad (3.106) \]
        <em>(Dikkat: Zaman basamağı \(\varepsilon(t)\)'nin spektrumunda <strong>\(-j\)</strong> varken, frekans basamağı \(\varepsilon(f)\)'nin zaman sinyalinde <strong>\(+j\)</strong> vardır!)</em></li>
      <li><strong>Pozitif Analitik Bileşen \(S_+(f) = S(f)\cdot\varepsilon(f)\) (F.29):</strong>
        \[ s_+(t) = s(t) * \left[\frac{1}{2}\delta(t) + j\frac{1}{2\pi t}\right] = \frac{1}{2}s(t) + \frac{j}{2}s(t) * \frac{1}{\pi t} \qquad (3.107) \]</li>
      <li><strong>Gerçel \(s(t)\) İçin İlişki (F.30, \((3.108)–(3.109)\)):</strong> \(\operatorname{Re}\{s_+(t)\} = \frac{1}{2}s(t)\) ve \(\operatorname{Im}\{s_+(t)\} = \frac{1}{2}s(t)*\frac{1}{\pi t}\) olduğundan:
        \[ \operatorname{Im}\{s_+(t)\} = \operatorname{Re}\{s_+(t)\} * \frac{1}{\pi t}, \qquad \operatorname{Re}\{s_+(t)\} = -\operatorname{Im}\{s_+(t)\} * \frac{1}{\pi t} \qquad (3.108)/(3.109) \]</li>
      <li><strong>Karmaşık Değerli \(s(t)\) Genellemesi (V09 F.31):</strong> Eğer \(s(t) = \operatorname{Re}\{s(t)\} + j\operatorname{Im}\{s(t)\}\) karmaşık ise \((3.107)\)'yi dağıtarak:
        \[ s_+(t) = \underbrace{\frac{1}{2}\left[\operatorname{Re}\{s(t)\} - \operatorname{Im}\{s(t)\} * \frac{1}{\pi t}\right]}_{\operatorname{Re}\{s_+(t)\}} + \frac{j}{2}\underbrace{\left[\operatorname{Re}\{s(t)\} * \frac{1}{\pi t} + \operatorname{Im}\{s(t)\}\right]}_{2\,\operatorname{Im}\{s_+(t)\}} \]
        Burada da \(\frac{1}{\pi t}*\frac{1}{\pi t} = -\delta(t)\) sayesinde \(\operatorname{Re}\{s_+(t)\}*\frac{1}{\pi t} = \operatorname{Im}\{s_+(t)\}\) özdeşliği hâlâ geçerlidir!</li>
      <li><strong>Tamamlayıcı Negatif Bileşen \(S_-(f) = S(f)\cdot\varepsilon(-f)\) (F.33, \((3.110)–(3.111)\)):</strong> Gerçel \(s(t)\) için \(S(-f)=S^*(f)\) olduğundan \(S_-(f) = S_+^*(-f) \rcorr s_-(t) = s_+^*(t)\) ve
        \[ s(t) = s_+(t) + s_-(t) = 2\operatorname{Re}\{s_+(t)\} = 2\operatorname{Re}\{s_-(t)\} \qquad (3.110)/(3.111) \]</li>
      <li><strong>Hilbert-Operatör / Hilbert-Allpass (F.34–36, \((3.112)\)):</strong> \(\varepsilon(f) = \frac{1}{2} + \frac{1}{2}\operatorname{sgn}(f) \rcorr \frac{1}{2}\delta(t) + j\frac{1}{2\pi t}\) eşleşmesinden sabit \(\frac{1}{2}\delta(t) \fcorr \frac{1}{2}\)'yi çıkarıp \(2/j = -2j\) ile çarparsak:
        \[ h_{\text{H}}(t) = \frac{1}{\pi t} \;\stackrel{\mathcal{F}}{\longleftrightarrow}\; H_{\text{H}}(f) = -j\operatorname{sgn}(f) = |H_{\text{H}}(f)|e^{j\varphi(f)}, \qquad |H_{\text{H}}(f)| = 1, \quad \varphi(f) = -\frac{\pi}{2}\operatorname{sgn}(f) \qquad (3.112) \]</li>
    </ul>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Örnek 1 (V09 F.32): rect(t) Sinyalinin Analitik Sinyali s₊(t)">
      <p>\(s(t) = \operatorname{rect}(t)\) hem gerçel hem çift olduğu için \(s_+(t) = \frac{1}{2}\operatorname{rect}(t) + \frac{j}{2}\operatorname{rect}(t)*\frac{1}{\pi t}\):</p>
      \[ \operatorname{Re}\{s_+(t)\} = \frac{1}{2}\operatorname{rect}(t) \]
      \[ \operatorname{Im}\{s_+(t)\} = \int_{-\infty}^{\infty}\frac{1}{2}\operatorname{rect}(\tau)\cdot\frac{1}{\pi(t - \tau)}\,d\tau = \frac{1}{2\pi}\int_{-1/2}^{1/2}\frac{d\tau}{t - \tau} = \frac{1}{2\pi}\left[-\ln|t - \tau|\right]_{-1/2}^{1/2} = \frac{1}{2\pi}\ln\left|\frac{t + 1/2}{t - 1/2}\right| \]
      \[ \Longrightarrow\; s_+(t) = \frac{1}{2}\operatorname{rect}(t) + \frac{j}{2\pi}\left[\ln\left|\frac{1}{2} + t\right| - \ln\left|\frac{1}{2} - t\right|\right] = [s_+(-t)]^* \]
      <p><strong>Şaşırtıcı Sonuç:</strong> Orijinal \(\operatorname{rect}(t)\) sinyali \(|t| > 1/2\) dışında sıfır olmasına rağmen, analitik sinyalinin sanal kısmı \(\operatorname{Im}\{s_+(t)\}\) tüm \(t\in\mathbb{R}\) boyunca sıfırdan farklıdır ve süreksizlik kenarları \(t = \pm 1/2\)'de \(\pm\infty\)'a fırlar!</p>
    </div>

    <div class="step-item" data-step-title="Örnek 2 (V09 F.34–36): Cosinus Sinyalinin Hilbert Dönüşümü (Allpass Yorumu)">
      <p>\(\cos(2\pi F t) = \frac{1}{2}e^{j2\pi F t} + \frac{1}{2}e^{-j2\pi F t}\) pozitif ve negatif frekanslara sahiptir. Hilbert operatörü \(H_{\text{H}}(f) = -j\operatorname{sgn}(f)\) pozitif frekansı \(-90^\circ\) (\(e^{-j\pi/2}=-j\)), negatif frekansı \(+90^\circ\) (\(e^{+j\pi/2}=+j\)) döndürür:</p>
      \[ \cos(2\pi F t) * \frac{1}{\pi t} = \frac{1}{2}e^{j2\pi F t}\cdot e^{-j\frac{\pi}{2}} + \frac{1}{2}e^{-j2\pi F t}\cdot e^{j\frac{\pi}{2}} = -\frac{j}{2}e^{j2\pi F t} + \frac{j}{2}e^{-j2\pi F t} = \frac{e^{j2\pi F t} - e^{-j2\pi F t}}{2j} = \sin(2\pi F t) \]
      <p>Ve pozitif analitik bileşen: \(s_+(t) = \frac{1}{2}\cos(2\pi F t) + \frac{j}{2}\sin(2\pi F t) = \frac{1}{2}e^{j2\pi F t} \fcorr \frac{1}{2}\delta(f - F)\) olur; yeniden kurulum: \(s(t) = 2\operatorname{Re}\{s_+(t)\} = \cos(2\pi F t)\) ✓!</p>
    </div>
  </div>

  <!-- SVG: Rect Analytic Signal & Hilbert Allpass Bode -->
  <div class="diagram-box">
    <svg viewBox="0 0 750 215" width="710" height="204" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrH9B" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)"/>
        </marker>
      </defs>

      <!-- Left: Analytic Signal of rect(t) -->
      <rect x="8" y="8" width="362" height="198" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="189" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">rect(t) → s₊(t) = ½rect(t) + (j/2π)ln|(t+½)/(t−½)|</text>
      <line x1="26" y1="120" x2="354" y2="120" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arrH9B)"/>
      <line x1="189" y1="194" x2="189" y2="38" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#arrH9B)"/>
      <text x="350" y="134" font-size="11" fill="var(--text)">t</text>
      <!-- ±1/2 asymptotes -->
      <line x1="139" y1="42" x2="139" y2="192" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="239" y1="42" x2="239" y2="192" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="128" y="134" text-anchor="end" font-size="10" font-weight="700" fill="var(--text)">−½</text>
      <text x="247" y="134" font-size="10" font-weight="700" fill="var(--text)">+½</text>
      <!-- Real part: 0.5 rect(t) -->
      <polyline points="34,120 139,120 139,84 239,84 239,120 344,120" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <text x="195" y="79" font-size="10" font-weight="700" fill="var(--rwth-blue)">Re{s₊}=½rect(t)</text>
      <!-- Imag part: (1/2pi)ln|(t+0.5)/(t-0.5)| (neg for t<-0.5, goes -inf to +inf for -0.5..0.5, pos for t>0.5) -->
      <path d="M 36,125 C 88,128 124,142 135,190" fill="none" stroke="var(--accent-red)" stroke-width="2"/>
      <path d="M 143,190 C 154,138 171,126 189,120 C 207,114 224,102 235,50" fill="none" stroke="var(--accent-red)" stroke-width="2"/>
      <path d="M 243,50 C 254,98 290,112 342,115" fill="none" stroke="var(--accent-red)" stroke-width="2"/>
      <text x="84" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">Im{s₊(t)}</text>
      <text x="294" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">t=±½'de ±∞</text>

      <!-- Right: Hilbert Allpass |H(f)|=1 and Phase -->
      <rect x="382" y="8" width="360" height="198" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="562" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">Hilbert-Allpass: H(f) = −j·sgn(f) (|H|=1, φ=∓π/2)</text>
      <!-- Top half: |H(f)| = 1 -->
      <line x1="406" y1="88" x2="718" y2="88" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#arrH9B)"/>
      <line x1="562" y1="100" x2="562" y2="40" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="418" y1="58" x2="706" y2="58" stroke="var(--accent-green)" stroke-width="2.5"/>
      <text x="568" y="52" font-size="10.5" font-weight="700" fill="var(--accent-green)">|H(f)| = 1 (Tüm frekanslar geçer)</text>
      <!-- Bottom half: phi(f) = -(pi/2) sgn(f) -->
      <line x1="406" y1="154" x2="718" y2="154" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#arrH9B)"/>
      <line x1="562" y1="196" x2="562" y2="114" stroke="var(--text-muted)" stroke-width="1.2"/>
      <polyline points="418,128 562,128 562,180 706,180" fill="none" stroke="var(--accent-purple)" stroke-width="2.5"/>
      <circle cx="562" cy="154" r="3" fill="var(--accent-purple)"/>
      <text x="486" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-purple)">φ = +π/2 (f &lt; 0)</text>
      <text x="640" y="193" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-purple)">φ = −π/2 (f &gt; 0)</text>
      <text x="722" y="158" font-size="11" fill="var(--text)">f</text>
    </svg>
    <div class="diagram-caption">V09 F.32 &amp; F.34: rect(t)'nin analitik sinyalinde t=±½ noktalarındaki logaritmik sonsuzluklar (sol) ve Hilbert transformatörünün sabit |H(f)|=1, φ(f)=−(π/2)sgn(f) Allpass karakteristiği (sağ).</div>
  </div>

  <h3>📋 V09 F.37 — Tab. 3.4: Die 4 Arten der Signalzerlegung (4 Temel Sinyal Ayrıştırma Biçimi)</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Ayrıştırma Türü</th>
          <th>Zeitbereich (Zaman Alanı)</th>
          <th>Frequenzbereich (Frekans Alanı)</th>
          <th>Kritik Not &amp; İşaret Tuzağı</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1</strong></td>
          <td><strong>Gerade / Ungerade (Zeit)</strong><br/>Çift / Tek (Zamanda)</td>
          <td>\(s(t) = s_{\text{g}}(t) + s_{\text{u}}(t)\)<br/>\(s_{\text{g}}(t) = \frac{1}{2}[s(t)+s^*(-t)]\)</td>
          <td>\(S(f) = \operatorname{Re}\{S(f)\} + j\operatorname{Im}\{S(f)\}\)</td>
          <td>Çift \(\leftrightarrow\) Gerçel; Tek \(\leftrightarrow\) Sanal spektrum.</td>
        </tr>
        <tr>
          <td><strong>2</strong></td>
          <td><strong>Real- / Imaginärteil (Zeit)</strong><br/>Gerçel / Sanal (Zamanda)</td>
          <td>\(s(t) = \operatorname{Re}\{s(t)\} + j\operatorname{Im}\{s(t)\}\)</td>
          <td>\(S(f) = S_{\text{"g"}}(f) + S_{\text{"u"}}(f)\)<br/>\(S_{\text{"g"}}(f) = \frac{1}{2}[S(f)+S^*(-f)]\)</td>
          <td>Gerçel zaman sinyali \(\implies S_{\text{"u"}}(f)=0 \implies S(f)=S^*(-f)\) (Hermitik simetri!).</td>
        </tr>
        <tr>
          <td><strong>3</strong></td>
          <td><strong>Analytische Zerlegung</strong><br/>Sağ / Sol Spektral Bileşen</td>
          <td>\(s(t) = s_+(t) + s_-(t)\)<br/>\(s_\pm(t) = \frac{1}{2}s(t) \pm \frac{j}{2}s(t)*\frac{1}{\pi t}\)</td>
          <td>\(S(f) = S_+(f) + S_-(f)\)<br/>\(S_+(f) = S(f)\varepsilon(f),\; S_-(f)=S(f)\varepsilon(-f)\)</td>
          <td>İşaret <strong>\(\pm \frac{j}{2}\)</strong>: Çünkü \(\varepsilon(\pm f) \rcorr \frac{1}{2}\delta(t) \pm j\frac{1}{2\pi t}\)!</td>
        </tr>
        <tr>
          <td><strong>4</strong></td>
          <td><strong>Kausal / Antikausal</strong><br/>Nedensel / Antinedensel Parça</td>
          <td>\(s(t) = s_{\text{k}+}(t) + s_{\text{k}-}(t)\)<br/>\(s_{\text{k}+}(t) = s(t)\varepsilon(t),\; s_{\text{k}-}(t)=s(t)\varepsilon(-t)\)</td>
          <td>\(S(f) = S_{\text{k}+}(f) + S_{\text{k}-}(f)\)<br/>\(S_{\text{k}\pm}(f) = \frac{1}{2}S(f) \mp \frac{j}{2}S(f)*\frac{1}{\pi f}\)</td>
          <td><strong>V09 F.37 El Yazısı Notu:</strong> <em>"gilt für nicht-kausales \(s(t)\)!"</em> Ve işaret <strong>\(\mp \frac{j}{2}\)</strong> (3. satırın tersi!) çünkü \(\varepsilon(\pm t) \fcorr \frac{1}{2}\delta(f) \mp j\frac{1}{2\pi f}\)!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 5. STFT / GABOR & LAB 9 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. Kurzzeit-Fourier-Transformation (STFT / Gabor) &amp; Lab 9</div>
    </div>
    <span class="slide-badge">V09 F.38–45 • (3.113)–(3.118)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Konuşma Sinyali Gibi Değişen Sinyallerde Tek Bir FT Yetmez!:</strong> Klasik Fourier dönüşümü tüm zamanı \((-\infty, +\infty)\) tek bir tencerede eritir; 2. saniyede hangi notanın çaldığını veya bir konuşmada <em>"a"</em>'dan <em>"s"</em> harfine geçildiğini göstermez (üstelik sonsuza dek süren sinyallerde integrali ıraksayabilir!). Çözüm: Sinyalin önüne zamanla kayan sonlu bir <strong>pencere fonksiyonu</strong> (<span class="de-term" data-tr="Pencere fonksiyonu (dikdörtgen, Hann, Gauss)">Fensterfunktion</span>) \(w(\tau - t)\) koyar, her \(t\) anındaki kısa dilimin spektrumunu alırız! Ancak fiziksel bir bedel öderiz: <strong>Zaman-Frekans Belirsizliği</strong> — pencere uzadıkça frekans keskinleşir ama zamandaki ani değişimler bulanıklaşır!
  </div>

  <div class="formula-card">
    <h4>STFT Temel Tanımı, 3 Pencere &amp; Geri Çatım — (3.113)–(3.118)</h4>
    <p><strong>Genel STFT Tanımı (F.38, F.40):</strong> Simetrik pencere (\(w(-\tau)=w(\tau)\)) ile \(t\) anındaki dilim \(s^{\text{T}}(\tau, t) = s(\tau)\cdot w(\tau - t)\):</p>
    \[ S^{\text{T}}(f, t) = S(f) * \left[W(f)e^{-j2\pi t f}\right] = \int_{-\infty}^{\infty} s(\tau)\,w(t - \tau)\,e^{-j2\pi f\tau}\,d\tau \qquad (3.113)/(3.114) \]
    <ul>
      <li><strong>1. Rechteckfenster (Dikdörtgen Pencere, F.38–39):</strong> \(w(\tau) = \operatorname{rect}(\tau/T_0) \fcorr |T_0|\operatorname{si}(\pi T_0 f)\). Örneğin \(t=0\)'da kesilen kosinüs:
        \[ s^{\text{T}}(\tau, 0) = \cos(2\pi f_0 \tau)\operatorname{rect}\left(\frac{\tau}{T_0}\right) \;\stackrel{\mathcal{F}}{\longleftrightarrow}\; S^{\text{T}}(f, 0) = \frac{|T_0|}{2}\left[\operatorname{si}\left(\pi T_0(f + f_0)\right) + \operatorname{si}\left(\pi T_0(f - f_0)\right)\right] \]
        <em>Dezavantaj:</em> Keskin kenarlar nedeniyle \(\operatorname{si}\) yan kulakçıkları spektrumu bozar (<span class="de-term" data-tr="Spektral yayılma / sızıntı">Spreizung</span> ve <span class="de-term" data-tr="Dalgalanma / halka artifaktı">Welligkeit</span>).</li>
      <li><strong>2. Raised-Cosine / Hann-Fenster (Yükseltilmiş Kosinüs, F.41, \((3.115)\)):</strong> Sonlu uzunlukta yumuşak kenarlar:
        \[ w(\tau) = \frac{1}{2}\left[1 + \cos\left(\frac{2\pi\tau}{T_0}\right)\right]\operatorname{rect}\left(\frac{\tau}{T_0}\right) = \cos^2\left(\frac{\pi\tau}{T_0}\right)\operatorname{rect}\left(\frac{\tau}{T_0}\right) \qquad (3.115) \]
        \[ W(f) = \left[\frac{1}{4}\delta\left(f+\frac{1}{T_0}\right) + \frac{1}{2}\delta(f) + \frac{1}{4}\delta\left(f-\frac{1}{T_0}\right)\right] * \left[T_0\operatorname{si}(\pi T_0 f)\,e^{-j2\pi t f}\right] \]
        <em>(Slayt notu: \(t=0\)'daki pencere için \(e^{-j2\pi t f}=1\); kaydırılmış genel konum \(t\) için \(e^{-j2\pi t f}\) eklenir. Üç kaydırılmış \(\operatorname{si}\) birbirinin yan kulakçıklarını büyük ölçüde söndürür!)</em></li>
      <li><strong>3. Gauß-Fenster / Gabor-Transformation (F.42):</strong> Sonsuz uzunlukta:
        \[ w(\tau) = e^{-\pi(\tau/T_0)^2} \;\stackrel{\mathcal{F}}{\longleftrightarrow}\; W(f) = \frac{1}{T_0}e^{-\pi(T_0 f)^2} \]
        <em>Özellik:</em> Her iki alanda da sıfır noktası veya negatif değer yok! Çok hızlı (\(\gg 1/T_0^2\)) söner.</li>
    </ul>
  </div>

  <div class="trap-box">
    <strong>🚨 V09 F.43 Kritik Sınav Tuzağı — Tam Geri Çatım (<span class="de-term" data-tr="Ayrık pencere dizisinden sinyali geri oluşturma">Rekonstruktion</span>) &amp; Gauß Yasağı!</strong>
    Ayrık zaman kaydırmaları \(t = nT\) ile tam geri çatım şu sabit toplam (<span class="de-term" data-tr="Sabit üst üste ekleme koşulu (COLA)">konstante Überlappung</span>) koşulunu gerektirir:
    \[ \sum_{n=-\infty}^{\infty} w(\tau - nT) = c \quad\Longrightarrow\quad s(\tau) = \frac{1}{c}\sum_{n=-\infty}^{\infty} s^{\text{T}}(\tau, nT), \qquad S(f) = \frac{1}{c}\sum_{n=-\infty}^{\infty} S^{\text{T}}(f, nT) \qquad (3.116)–(3.118) \]
    <ul>
      <li><strong>Rect &amp; Hann YAPABİLİR:</strong> Örneğin dikdörtgen pencere \(T = T_0\)'da (\(c=1\)), Hann penceresi %50 örtüşme yani \(T = T_0/2\)'de (\(c=1\)) tam sabit toplam verir!</li>
      <li><strong>Gauß-Fenster İMKANSIZDIR (F.43 açık uyarı!):</strong> <em>"Nicht möglich mit Gauß-Fenster!"</em> Çünkü \(\sum_n e^{-\pi((\tau-nT)/T_0)^2}\) hiçbir \(T > 0\) adımında matematiksel olarak tam sabit \(c\) olamaz!</li>
      <li><strong>Zaman-Frekans Ödünleşimi (F.44–45):</strong> Uzun \(T_0 \implies\) yüksek frekans seçiciliği (dar \(W(f)\)); kısa \(T_0 \implies\) hızlı değişimleri (örn. konuşmada ünsüz patlamalarını) yakalama gücü!</li>
    </ul>
  </div>

  <h3>🧪 Lab 9: İnteraktif STFT Pencereleme &amp; Hilbert Dönüşümü Laboratuvarı</h3>
  <p>Aşağıdaki laboratuvarda Pencere Türü (<code>Rect</code>, <code>Hann</code>, <code>Gauß</code>) ile pencere genişliği \(T_0\)'ı değiştirerek ana lob / yan kulakçık ödünleşimini gör veya Hilbert moduna geçip <code>cos ↔ sin</code> ve <code>rect(t) → s₊(t)</code> davranışını canlı incele:</p>
  <div id="lab-stft-hilbert" class="lab-mount"></div>

  <div style="margin-top:18px;display:flex;justify-content:flex-end">
    <button class="done-toggle" data-done="sec-et3-v09-hilbert-stft">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   ET3 — V10 F.2, F.12–54: PN-BODE, ABTASTTHEOREM, ALIASING & DISKR. FALTUNG
============================================================================ */
window.SECTIONS['sec-et3-v10-pn-sampling'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 V10 F.2, F.12–54 (Tam Kapsam)</span>
    <span class="hero-tag">📐 PN-Diagramm → Fourier Bode &amp; Allpass</span>
    <span class="hero-tag">📡 Abtasttheorem, Aliasing &amp; \(F_1 = R/2\)</span>
    <span class="hero-tag">🧪 Lab 10 İnteraktif Örnekleme &amp; Aliasing</span>
  </div>
  <h1>V10: PN-Bode Çizimi, Örnekleme Teoremi, Aliasing &amp; Ayrık Konvolüsyon</h1>
  <p>Bu derste sürekli zaman ile dijital dünya arasındaki en büyük köprüyü kuruyoruz! İlk yarıda Laplace <span class="de-term" data-tr="Kutup-sıfır diyagramı">Pol-Nullstellen-Diagramm (PN-Diagramm)</span> üzerindeki kutup ve sıfırlardan doğrudan vektör boyu ve açısıyla genlik/faz (<span class="de-term" data-tr="Bode diyagramı: logaritmik genlik ve faz eğrisi">Bode-Diagramm</span>) grafiği okumayı öğreniyoruz. İkinci yarıda (<span class="de-term" data-tr="Bölüm 4: Ayrık zamanlı sinyaller ve sistemler">Kapitel 4</span>) bir analog sinyali bilgi kaybetmeden nasıl örnekleyeceğimizi (<span class="de-term" data-tr="Shannon/Nyquist örnekleme teoremi">Abtasttheorem</span>), hız yetersiz kaldığında oluşan hayalet frekansları (<span class="de-term" data-tr="Frekansta örtüşme / sahte frekans oluşumu">Aliasing</span>) ve band sınırlı sistemlerde konvolüsyonun neden basit toplamaya dönüştüğünü adım adım ispatlıyoruz.</p>
</div>

<div class="trap-box" style="border-left-color:var(--rwth-blue);background:var(--rwth-blue-light)">
  <strong>🏛️ V10 F.2 Resmi LSK (Übungsklausur) Sınav Bilgileri — 14.01.2027:</strong>
  <ul>
    <li><strong>Format &amp; Tarih:</strong> Yüz yüze <strong>Dynexite Präsenz</strong> ara sınavı — <strong>Perşembe (Donnerstag), 14.01.2027</strong> (Kayıt: 12.11.2026 – 13.12.2026 RWTHonline üzerinden).</li>
    <li><strong>Kapsam:</strong> Ders ve alıştırmalardaki <strong>Kapitel 1–4</strong> konuları (= <strong>V01–V12</strong>, bu platformdaki 22 modülün tamamı %100 kapsar!).</li>
    <li><strong>Not Bonusu Kuralı:</strong> Alınan puana göre ana sınav (<span class="de-term" data-tr="Yazılı ana sınav">Hauptklausur</span>) notunu <strong>3 kademeye kadar (bis zu 3 Notenschritte)</strong> iyileştirir — ancak dikkat: <em>Bonus yalnızca Hauptklausur geçildiğinde etki eder</em> (kaldığın sınavı tek başına geçirtmez!).</li>
  </ul>
</div>

<div class="callout">
  <div class="callout-title">🌉 V09 → V10 Hızlı Tekrar Köprüsü (V10 F.3–11 Özeti)</div>
  <p>V10'un F.3–11 slaytları doğrudan V09'da işlediğimiz 4 Sinyal Ayrıştırma Tablosunu (Tab. 3.4) ve STFT (Rechteck, Raised-Cosine/Hann, Gauß-Gabor pencereleri, \((3.113)–(3.118)\) ve konuşma spektrogramı) özetler. Şimdi V10'un tüm yeni konusu olan <strong>Laplace ↔ Fourier ilişkisi (F.12)</strong> ile başlıyoruz!</p>
</div>

<!-- 1. FOURIER <-> LAPLACE ZUSAMMENHANG -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Fourier ↔ Laplace İlişkisi &amp; Ters Laplace İntegralinin Türetilmesi</div>
    </div>
    <span class="slide-badge">V10 F.12–14 • (3.120)–(3.122)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Laplace Aslında Sadece Sönümlenmiş Bir Fourier Dönüşümüdür!:</strong> \(e^{2t}\varepsilon(t)\) gibi sonsuza patlayan bir sinyalin klasik Fourier dönüşümünü almaya çalışırsan integral patlar! Laplace'ın dahiyane fikri şudur: \(s(t)\)'yi önce \(e^{-\sigma t}\) üstel ağırlığıyla çarpıp bastır, <em>sonra</em> bildiğin Fourier dönüşümünü al! \(\sigma > 0\) seçersen sinyalin sağ tarafı (\(t \ge 0\)) bastırılır; \(\sigma < 0\) seçersen sol tarafı (\(t \le 0\)) bastırılır. Eğer \(\sigma = 0\) yani \(j2\pi f\)-ekseni zaten <span class="de-term" data-tr="Yakınsaklık bölgesi">Konvergenzbereich (KB)</span> içindeyse, Laplace ve Fourier dönüşümleri birebir aynı şeye dönüşür!
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1 (V10 F.12): Laplace = Üstel Ağırlıklı Sinyalin Fourier'si — (3.120)">
      <p>Karmaşık frekans \(p = \sigma + j2\pi f\) tanımını iki yanlı Laplace integraline yazalım:</p>
      \[ S(p) = \int_{-\infty}^{\infty} s(t)\,e^{-(\sigma + j2\pi f)t}\,dt = \int_{-\infty}^{\infty} \left[s(t)e^{-\sigma t}\right]e^{-j2\pi f t}\,dt = \mathcal{F}\left\{s(t)\,e^{-\sigma t}\right\} \qquad (3.120) \]
      <ul>
        <li>\(\sigma > 0\): Sağ taraf (\(t \ge 0\)) bastırılır (kausal sinyalleri yakınsatır).</li>
        <li>\(\sigma < 0\): Sol taraf (\(t \le 0\)) bastırılır (antikausal sinyalleri yakınsatır).</li>
      </ul>
    </div>

    <div class="step-item" data-step-title="Adım 2 (V10 F.13–14): Ters Fourier'den Ters Laplace'a Geçiş — (3.122)">
      <p>KB içinde sabit bir \(\sigma\) seçildiğinde \(s(t)e^{-\sigma t}\) artık Fourier integrallenebilir bir sinyaldir; dolayısıyla ters Fourier uygulanabilir:</p>
      \[ s(t)\cdot e^{-\sigma t} = \mathcal{F}^{-1}\{S(\sigma + j\omega)\} = \int_{-\infty}^{\infty} S(\sigma + j2\pi f)\,e^{j2\pi f t}\,df \]
      <p>Her iki tarafı \(e^{\sigma t}\) ile çarpıp sabit \(\sigma\) için \(dp = d(\sigma + j2\pi f) = d(j2\pi f) \implies df = \frac{dp}{2\pi j}\) değişken dönüşümünü yapalım (\(f = \mp\infty \implies p = \sigma \mp j\infty\)):</p>
      \[ \Rightarrow\; s(t) = \int_{-\infty}^{\infty} S(\sigma + j2\pi f)\,e^{(\sigma + j2\pi f)t}\,df = \frac{1}{2\pi j}\int_{\sigma - j\infty}^{\sigma + j\infty} S(p)\,e^{pt}\,dp \qquad (3.122) \]
      <p><strong>F.14 Altın Kuralı:</strong> Eğer \(j2\pi f\)-ekseni (\(\sigma = 0\)) KB içindeyse, integrali doğrudan \(\sigma = 0\) üzerinde alabilirsin — bu da tam olarak ters Fourier dönüşümüdür! Pratikte ise rasyonel \(S(p)\) için her zaman <span class="de-term" data-tr="Kısmi kesirlere ayırma">Partialbruchzerlegung</span> kullanırız.</p>
    </div>
  </div>
</div>

<!-- 2. PN-DIAGRAMM -> FOURIER BODE -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. PN-Diyagramından Fourier Bode Eğrisi Kestirimi &amp; Allpass Analizi</div>
    </div>
    <span class="slide-badge">V10 F.15–21</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Vektör Uzunluğu Genliği, Vektör Açısı Fazı Belirler!:</strong> Kararlı bir sistemde \(p = j2\pi f\) doğrusu üzerinde yürüyen bir gözlemci düşün! Her sıfır noktasından \(p_{\text{N},q}\) ve her kutup noktasından \(p_{\text{P},r}\) gözlemciye birer ok (karmaşık vektör \(j2\pi f - p_{\text{N/P}}\)) çiz. Sadece cetvel ve açıölçerle: <strong>Genlik</strong> = sıfır oklarının boyları çarpımı / kutup oklarının boyları çarpımı! Eğer bir kutup \(j2\pi f\)-eksenine çok yakınsa, payda küçüleceği için o frekansta genlikte keskin bir <strong>rezonans tepesi</strong> fırlar; eksene yakın bir sıfır varsa o frekansta <strong>çentik (sıfırlama)</strong> oluşur!
  </div>

  <div class="formula-card">
    <h4>PN-Diyagramından Genlik &amp; Faz Formülleri (V10 F.15–16)</h4>
    \[ H(f) = H_0\,\frac{\prod_{q=1}^{Q}(j2\pi f - p_{\text{N},q})}{\prod_{r=1}^{P}(j2\pi f - p_{\text{P},r})} = |H_0|\,\frac{\prod_{q=1}^{Q}|j2\pi f - p_{\text{N},q}|}{\prod_{r=1}^{P}|j2\pi f - p_{\text{P},r}|}\cdot e^{j\varphi(f)} \]
    \[ |H(f)| = |H_0|\,\frac{\prod_{q=1}^{Q}|j2\pi f - p_{\text{N},q}|}{\prod_{r=1}^{P}|j2\pi f - p_{\text{P},r}|} \]
    \[ \varphi(f) = \sum_{q=1}^{Q} \angle\{j2\pi f - p_{\text{N},q}\} - \sum_{r=1}^{P} \angle\{j2\pi f - p_{\text{P},r}\} \pm \underbrace{k(f)}_{=1,\; H_0 < 0}\cdot\pi \]
    <p>Her bir vektör açısı \(\angle\{j2\pi f - p_{\text{N/P}}\} = \arctan\left[\frac{\operatorname{Im}\{j2\pi f - p_{\text{N/P}}\}}{\operatorname{Re}\{j2\pi f - p_{\text{N/P}}\}}\right] \pm k(f)\cdot\pi\) (\(k=1\), eğer \(\operatorname{Re} < 0\) ise!). <em>(Dikkat: Sağ yarı düzlemdeki sıfır veya kutuplardan sanal eksene çizilen vektörün gerçel kısmı negatiftir — az sonra Allpass örneğinde bunu çok kritik göreceğiz!)</em></p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Örnek 1 (V10 F.17): 1. Derece RC-Tiefpass — −3.01 dB ve −20 dB/Dekade">
      <p>\(h(t) = \frac{1}{RC}e^{-t/(RC)}\varepsilon(t) \implies H(p) = \frac{1}{RC}\cdot\frac{1}{p + 1/(RC)} = \frac{1}{1 + pRC}\). Burada \(H_0 = \frac{1}{\tau} = \frac{1}{RC}\), tek kutup \(p_{\text{P},1} = -\frac{1}{RC}\) (sıfır yok, \(\infty\)'da 1 sıfır):</p>
      \[ |H(f)| = \frac{1}{\sqrt{1 + (2\pi f RC)^2}} = \frac{1/RC}{\sqrt{(1/RC)^2 + (2\pi f)^2}}, \qquad \varphi(f) = -\arctan(2\pi f RC) = \arctan\left(-\frac{2\pi f}{1/RC}\right) \]
      <ul>
        <li>\(\omega = 0\): Vektör boyu \(1/(RC)\), dolayısıyla \(|H(0)| = \frac{1/(RC)}{1/(RC)} = 1 \implies 20\lg(1) = 0\,\text{dB}\), \(\varphi(0) = 0\).</li>
        <li>\(\omega = \omega_{\text{g}} = \frac{1}{RC}\): Vektör \(45^\circ\) üçgenin hipotenüsüdür (\(\sqrt{2}/(RC)\)), yani \(|H| = \frac{1}{\sqrt{2}} \implies 20\lg(\sqrt{2}/2) \approx -3{,}0103\,\text{dB}\) ve \(\varphi = -\frac{\pi}{4}\).</li>
        <li>\(\omega \gg \frac{1}{RC}\): Vektör boyu \(\approx 2\pi f\) olduğundan her 10 kat frekansta genlik \(1/10\)'a düşer = <strong>\(-20\,\text{dB/Dekade}\)</strong> asimptotik eğim ve \(\varphi \to -\frac{\pi}{2}\).</li>
      </ul>
    </div>

    <div class="step-item" data-step-title="Örnek 2 (V10 F.18–20): 2. Derece RLC Sistemi — Rezonans &amp; Slayt İşaret Hatası Uyarısı">
      <p>\(H(p) = \frac{\omega_0^2}{p^2 + 2\xi\omega_0 p + \omega_0^2}\), \(\omega_0 = \frac{1}{\sqrt{LC}}\), \(\xi = \frac{R}{2}\sqrt{\frac{C}{L}}\). \(\xi < 1\) için kutuplar \(\omega_0\) yarıçaplı çember üzerinde \(p_{\text{P},1/2} = -\xi\omega_0 \pm j\omega_0\sqrt{1-\xi^2}\) noktalarındadır.</p>
      <p>Sanal eksen \(2\pi f\), üst kutup olan \(+\omega_0\sqrt{1-\xi^2}\) yüksekliğinden geçerken kutup vektörünün boyu minimuma (yaklaşık \(\xi\omega_0\)) iner! Bu yüzden sönüm küçükken (\(\xi = 0{,}1,\; 0{,}2\)) genlikte çok büyük bir <strong>rezonans piki</strong> oluşur (\(\xi = 0{,}4\)'te pik daha yumuşaktır); faz ise kutup hizasında dikleşerek \(0 \to -\pi\) basamağı yapar (not: F.19–20 grafiklerinde Amerikan kaynaklardan alınan <code>s-plane</code> ve <code>ζ</code> = \(\xi\) gösterimi kullanılmıştır).</p>
      <div class="trap-box">
        <strong>🚨 V10 F.18–20 Slayt Yazım Hatası Uyarısı:</strong>
        Slayt F.18–20'de \(p = j2\pi f\) yerine koyulurken payda yanlışlıkla \((2\pi f)^2 + j2\xi\omega_0 2\pi f - \omega_0^2\) olarak yazılmıştır (tüm paydada eksik bir <code>−</code> işareti var!). Doğru yerine koyma \(p^2 = (j2\pi f)^2 = -(2\pi f)^2\) olduğundan:
        \[ H_{\text{doğru}}(f) = \frac{\omega_0^2}{-(2\pi f)^2 + j2\xi\omega_0(2\pi f) + \omega_0^2} \]
        Gerçek devrede DC frekansta (\(f=0\)) kondansatör açık devre olduğundan çıkış girişe eşittir: \(H(0) = \frac{\omega_0^2}{+\omega_0^2} = +1\) (slayt formülü hatalı şekilde \(-1\) verirdi!). Sınavda mutlaka <code>−(2πf)² + ω₀²</code> kullan!
      </div>
    </div>

    <div class="step-item" data-step-title="Örnek 3 (V10 F.21): Allpass-System — |H(f)| = 1 &amp; Faz π → 0">
      <p>Nedensel kararlı 1. derece <span class="de-term" data-tr="Tüm frekansları sabit genlik=1 ile geçirip sadece fazı kaydıran sistem">Allpass-System</span> (\(a = s_{\text{N}} = -s_{\text{P}} > 0\), yani kutup sol yarı düzlemde \(-a\), sıfır ise sağ yarı düzlemde ayna görüntüsü \(+a\)'da!):</p>
      \[ H(p) = \frac{p - a}{p + a}, \qquad a > 0 \]
      <ul>
        <li><strong>Genlik (Her frekansta 1!):</strong> \(|j2\pi f - a| = \sqrt{(-a)^2 + (2\pi f)^2}\) ve \(|j2\pi f + a| = \sqrt{(+a)^2 + (2\pi f)^2}\) uzunlukları simetri nedeniyle birbirine <strong>birebir eşittir</strong>:
          \[ |H(f)| = \frac{|j2\pi f - a|}{|j2\pi f + a|} = 1 \quad \text{(tüm } f \in \mathbb{R} \text{ için } 0\,\text{dB!)} \]</li>
        <li><strong>Faz \(\varphi(f) = \theta_1(f) - \theta_2(f)\):</strong> Kutup vektörünün gerçel kısmı \(+a > 0\) iken sıfır vektörü \((j2\pi f - a)\)'nın gerçel kısmı <strong>\(-a < 0\) negatiftir!</strong> Bu yüzden \(f > 0\) için \(\theta_1 \in (\pi/2, \pi]\), \(\theta_2 \in [0, \pi/2)\) olur:
          <ul>
            <li>\(f \to 0^+\): \(\theta_1 = \pi,\; \theta_2 = 0 \implies \varphi(0^+) = +\pi\) (çünkü \(H(0) = \frac{-a}{+a} = -1 = e^{j\pi}\)).</li>
            <li>\(2\pi f = a\): \(\theta_1 = \frac{3\pi}{4},\; \theta_2 = \frac{\pi}{4} \implies \varphi = \frac{3\pi}{4} - \frac{\pi}{4} = +\frac{\pi}{2}\).</li>
            <li>\(f \to +\infty\): \(\theta_1 \to \frac{\pi}{2},\; \theta_2 \to \frac{\pi}{2} \implies \varphi(\infty) = 0\)! (Tek simetrik faz: \(f > 0\)'da \(+\pi \to 0\), \(f < 0\)'da \(-\pi \to 0\).)</li>
          </ul>
        </li>
      </ul>
    </div>
  </div>

  <!-- SVG: RC Bode & Allpass PN/Mag/Phase -->
  <div class="diagram-box">
    <svg viewBox="0 0 750 220" width="710" height="208" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrS10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="arrS10Cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cyan)"/>
        </marker>
      </defs>

      <!-- Left: RC Pole Vector & Bode Asymptote -->
      <rect x="8" y="8" width="356" height="204" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="186" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">RC-Tiefpass: Kutup Vektörü (−1/τ) &amp; Bode (−20 dB/Dek)</text>
      <!-- Mini s/p-plane -->
      <line x1="26" y1="115" x2="152" y2="115" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="118" y1="45" x2="118" y2="165" stroke="var(--text-muted)" stroke-width="1.2"/>
      <text x="58" y="121" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="50" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">−1/RC</text>
      <line x1="58" y1="115" x2="115" y2="62" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#arrS10Cy)"/>
      <circle cx="118" cy="59" r="3" fill="var(--rwth-blue)"/>
      <text x="124" y="61" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">ω=1/τ</text>
      <line x1="58" y1="115" x2="115" y2="115" stroke="var(--accent-green)" stroke-width="1.8" marker-end="url(#arrS10)"/>
      <text x="92" y="158" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">|H(1/τ)| = 1/√2</text>
      <!-- Mini Bode plot -->
      <rect x="166" y="42" width="184" height="122" rx="4" fill="var(--surface)" stroke="var(--border)"/>
      <line x1="176" y1="70" x2="342" y2="70" stroke="var(--border)" stroke-width="1" stroke-dasharray="3,3"/>
      <text x="172" y="74" text-anchor="end" font-size="8.5" fill="var(--text-muted)">0</text>
      <!-- asymptote -->
      <polyline points="176,70 256,70 338,144" fill="none" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4,3"/>
      <!-- actual curve -->
      <path d="M 176,70 C 218,70 240,74 256,82 C 276,94 300,113 338,144" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <circle cx="256" cy="82" r="3.5" fill="var(--accent-cyan)"/>
      <text x="256" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-cyan)">1/τ (−3.01 dB)</text>
      <text x="308" y="102" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">−20 dB/Dek</text>
      <text x="258" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">20 lg(1/√2) = −3.0103 dB</text>

      <!-- Right: Allpass PN + |H|=1 + Phase -->
      <rect x="380" y="8" width="362" height="204" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="561" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">Allpass H(p)=(p−a)/(p+a): Ayna Kutup (−a) &amp; Sıfır (+a)</text>
      <!-- PN diagram -->
      <line x1="392" y1="115" x2="546" y2="115" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="469" y1="42" x2="469" y2="160" stroke="var(--text-muted)" stroke-width="1.2"/>
      <text x="424" y="120" text-anchor="middle" font-size="16" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="424" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">−a</text>
      <circle cx="514" cy="115" r="4.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="514" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">+a</text>
      <!-- vectors to jw -->
      <circle cx="469" cy="68" r="3" fill="var(--text)"/>
      <text x="475" y="65" font-size="9.5" font-weight="700" fill="var(--text)">jω</text>
      <line x1="424" y1="115" x2="467" y2="70" stroke="var(--accent-red)" stroke-width="1.7"/>
      <line x1="514" y1="115" x2="471" y2="70" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="441" y="110" font-size="9.5" font-weight="700" fill="var(--accent-red)">θ₂</text>
      <text x="506" y="108" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">θ₁</text>
      <!-- Allpass Phase & Mag plot -->
      <rect x="556" y="42" width="176" height="122" rx="4" fill="var(--surface)" stroke="var(--border)"/>
      <line x1="562" y1="103" x2="726" y2="103" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="644" y1="48" x2="644" y2="158" stroke="var(--text-muted)" stroke-width="1.1"/>
      <!-- |H|=1 line (top-ish reference) -->
      <line x1="566" y1="54" x2="722" y2="54" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="720" y="51" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--accent-green)">|H(f)|=1</text>
      <!-- phase curve for f>0 (pi -> 0) and f<0 (-pi -> 0) -->
      <path d="M 646,62 C 656,78 672,96 722,100" fill="none" stroke="var(--accent-purple)" stroke-width="2.2"/>
      <path d="M 642,144 C 632,128 616,110 566,106" fill="none" stroke="var(--accent-purple)" stroke-width="2.2"/>
      <text x="650" y="65" font-size="9" font-weight="700" fill="var(--accent-purple)">+π</text>
      <text x="638" y="150" text-anchor="end" font-size="9" font-weight="700" fill="var(--accent-purple)">−π</text>
      <text x="561" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">φ(f)=θ₁−θ₂: 0⁺'da +π, 2πf=a'da +π/2, ∞'da 0</text>
    </svg>
    <div class="diagram-caption">V10 F.17 &amp; F.21: 1. derece RC alçak geçirende vektör boyu √2 katına çıktığında −3.01 dB kırılma (sol); Allpass sisteminde kutup (−a) ile sıfır (+a) uzaklıkları eşit olduğundan |H(f)|=1 sabit kalır, faz ise +π'den 0'a kayar (sağ).</div>
  </div>

  <div class="casio-tip">
    <strong>🧮 Casio fx-991ES Plus ile Bode dB &amp; PN Açısı Hesabı:</strong>
    Sınavda <code>|H| = 1/√2</code> için <code>20 × log(1 ÷ √2)</code> tuşlayarak anında <code>-3.0103 dB</code> değerini, veya <code>MODE 2 (CMPLX)</code> içinde kutup/sıfır vektörü <code>-a + 2πf i</code> için <code>SHIFT 2 → 3 (r∠θ)</code> ile hem uzunluğu hem açıyı hatasız bulabilirsin!
    <div style="margin-top:8px"><button class="btn-mini" type="button" onclick="openCasioScenario(8)">🧮 Casio'da Canlı Gör (#8: Bode dB &amp; PN Açıları)</button></div>
  </div>
</div>

<!-- 3. KAP 4: ABTASTUNG & ABTASTTHEOREM -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Kap. 4: Reale vs Ideale Abtastung &amp; Örnekleme Teoremi (Abtasttheorem)</div>
    </div>
    <span class="slide-badge">V10 F.23–32 • (4.1)–(4.8)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Örnekleme Neden Frekansta Kopyalar Doğurur?:</strong> Zamanda bir sinyali düzenli aralıklarla (\(nT\) noktalarında) kesip almak (<span class="de-term" data-tr="Zamanda ayrıklaştırma / örnekleme">Abtastung</span>), matematiksel olarak sinyali bir Dirac tarağı \(\sum \delta(t - nT)\) ile çarpmaktır. Zaman çarpımı = frekansta konvolüsyon olduğuna göre, orijinal spektrum \(S(f)\) her \(R = 1/T\) Hz aralıkta bir <strong>kopyalanır</strong>! Eğer \(R\) yeterince büyükse (\(R \ge 2f_{\text{g}}\)), kopyalar birbirine değmez ve ortadaki orijinal kopyayı ideal bir alçak geçiren filtreyle (<span class="de-term" data-tr="Alçak geçiren yeniden kurulum filtresi">Rekonstruktions-Tiefpass</span>) kesip orijinal analog sinyali <strong>%100 sıfır kayıpla</strong> geri alırsın!
  </div>

  <h3>📊 V10 F.23 — 2×2 Sinyal Sınıflandırması (Analog → Dijital Dönüşüm Zinciri)</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Eksen \ Durum</th>
          <th>Zeitkontinuierlich (Sürekli Zaman)</th>
          <th>Zeitdiskret (Ayrık Zaman — <span class="de-term" data-tr="Örnekleme sonrası">Abtastung</span>)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Wertkontinuierlich</strong><br/>(Sürekli Değer)</td>
          <td>\(s(t)\): <strong>Analog Sinyal</strong> (wert- und zeitkontinuierlich)</td>
          <td>\(s_a(t)\) / \(s(nT)\): <strong>Örneklenmiş Sinyal</strong> (wertkontinuierlich &amp; zeitdiskret)</td>
        </tr>
        <tr>
          <td><strong>Wertdiskret</strong><br/>(Ayrık Değer — <span class="de-term" data-tr="Nicemleme / yuvarlama">Quantisierung</span>)</td>
          <td>\(s_q(t)\): Basamaklı değer (wertdiskret &amp; zeitkontinuierlich)</td>
          <td><strong>Dijital Sinyal</strong> (wert- und zeitdiskret) \(\xrightarrow{\text{Codierung}}\) ikili (<em>zweiwertig</em>) bit dizisi!</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1 (V10 F.24–26): Reale ('Shape Top') vs Ideale Abtastung — (4.1)–(4.4)">
      <ul>
        <li><strong>Reale Abtastung (F.24, (4.1)):</strong> Anahtar her \(T\) periyodunda sonlu \(T_0\) süresi boyunca kapanır ("shape top sampling"):
          \[ s_0(t) = s(t)\sum_{n=-\infty}^{\infty}\operatorname{rect}\left(\frac{t - nT}{T_0}\right) = s(t)\left[\operatorname{rect}\left(\frac{t}{T_0}\right) * \sum_{n=-\infty}^{\infty}\delta(t - nT)\right] \qquad (4.1) \]</li>
        <li><strong>Ideale Abtastung (F.25, (4.2)–(4.3)):</strong> Alanı \(1\) korumak için \(1/T_0\) ile normalize edip \(T_0 \to 0\) limitini alırız (\(\lim_{T_0\to 0}\frac{1}{T_0}\operatorname{rect}(t/T_0) = \delta(t)\)):
          \[ s_a(t) = \lim_{T_0\to 0}\left(\frac{1}{T_0}s_0(t)\right) = s(t)\sum_{n=-\infty}^{\infty}\delta(t - nT) = \sum_{n=-\infty}^{\infty} s(nT)\delta(t - nT) \qquad (4.2)/(4.3) \]</li>
        <li><strong>Frekans Spektrumu (F.26, (4.4)):</strong> Dirac tarağı \(\sum \delta(t-nT) \fcorr \frac{1}{T}\sum \delta(f - k/T)\) ile katlama sonucunda, <strong><span class="de-term" data-tr="Örnekleme hızı / örnekleme frekansı">Abtastrate</span> \(R = \frac{1}{T}\)</strong> periyoduyla tekrarlayan spektrum elde edilir:
          \[ S_a(f) = S(f) * \frac{1}{T}\sum_{k=-\infty}^{\infty}\delta\left(f - \frac{k}{T}\right) = \frac{1}{T}\sum_{k=-\infty}^{\infty} S\left(f - \frac{k}{T}\right) = \frac{1}{T}\sum_{k=-\infty}^{\infty} S(f - kR) \qquad (4.4) \]</li>
      </ul>
    </div>

    <div class="step-item" data-step-title="Adım 2 (V10 F.27–32): Abtasttheorem (Nyquist) &amp; Shannon-İnterpolasyonu — (4.5)–(4.8)">
      <p>Eğer \(s(t)\) maksimum frekans \(f_{\text{g}}\)'ye band sınırlıysa (\(S(f) = 0,\; |f| > f_{\text{g}}\)), komşu spektrum kopyalarının çakışmaması için \(R - f_{\text{g}} \ge f_{\text{g}}\) olmalıdır:</p>
      \[ T \le \frac{1}{2f_{\text{g}}} \;\Longleftrightarrow\; R = \frac{1}{T} \ge 2f_{\text{g}} \qquad (4.5) \quad \left(R_{\text{Nyquist}} = 2f_{\text{g}}:\text{ Nyquist-Rate!}\right) \]
      <p><strong>1. Rekonstruktions-Tiefpass (F.28–29, (4.6)–(4.7)):</strong> \(1/T\) kazancını dengelemek için yüksekliği \(T\) olan ideal alçak geçiren filtre \(H_{\text{TP}}(f) = T\operatorname{rect}\left(\frac{f}{2f_{\text{g}}}\right)\) uygularız:</p>
      \[ S(f) = S_a(f)\cdot T\operatorname{rect}\left(\frac{f}{2f_{\text{g}}}\right) \;\stackrel{\mathcal{F}^{-1}}{\longleftrightarrow}\; s(t) = s_a(t) * 2f_{\text{g}}T\,\operatorname{si}(2\pi f_{\text{g}} t) \qquad (4.6)/(4.7) \]
      <p><strong>2. Kritik Örnekleme \(T = \frac{1}{2f_{\text{g}}}\) (F.29–30, (4.8)):</strong> \(2f_{\text{g}}T = 1\) olur ve her örnek noktası \(nT\) etrafında ortogonal \(\operatorname{si}\) fonksiyonları toplamı (Whittaker–Shannon interpolasyonu) doğar:</p>
      \[ \boxed{s(t) = \left[\sum_{n=-\infty}^{\infty} s(nT)\delta(t - nT)\right] * \operatorname{si}\left(\pi\frac{t}{T}\right) = \sum_{n=-\infty}^{\infty} s(nT)\,\operatorname{si}\left(\pi\frac{t - nT}{T}\right)} \qquad (4.8) \]
      <ul>
        <li><strong>Überabtastung (\(R > 2f_{\text{g}}\), F.31):</strong> Kopyalar arası koruma bandı geniştir; filtre keskinliği kolaydır ("überdimensioniert", sorunsuz!).</li>
        <li><strong>Unterabtastung (\(R < 2f_{\text{g}}\), F.32):</strong> Kopyalar üst üste biner! Geri çatım imkansızdır ve oluşan yeni sahte frekanslar (<span class="de-term" data-tr="Sahte yabancı frekansların belirmesi">Aliasing / Fremdfrequenzen</span>) <strong>lineer olmayan bozulma (<span class="de-term" data-tr="Doğrusal olmayan bozulma">nichtlineare Verzerrungen</span>)</strong> karakterindedir!</li>
      </ul>
    </div>
  </div>

  <!-- SVG: Oversampling vs Aliasing Overlap -->
  <div class="diagram-box">
    <svg viewBox="0 0 750 205" width="710" height="194" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: Überabtastung R > 2fg -->
      <rect x="8" y="8" width="358" height="189" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="187" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">Überabtastung: R = 1/T &gt; 2f_g (Temiz Rekonstruktion ✓)</text>
      <line x1="22" y1="158" x2="352" y2="158" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="187" y1="176" x2="187" y2="42" stroke="var(--text-muted)" stroke-width="1.3"/>
      <!-- Ideal TP filter dashed box -->
      <polyline points="132,158 132,68 242,68 242,158" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="5,3"/>
      <text x="246" y="75" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">Tiefpass H_TP</text>
      <!-- Center triangle -fg..+fg -->
      <polygon points="145,158 187,82 229,158" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="2"/>
      <!-- Left & Right shifted triangles centered at 81 (-R) and 293 (+R) -->
      <polygon points="39,158 81,82 123,158" fill="var(--rwth-blue)" fill-opacity="0.1" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <polygon points="251,158 293,82 335,158" fill="var(--rwth-blue)" fill-opacity="0.1" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="81" y="172" text-anchor="middle" font-size="10" fill="var(--text)">−R</text>
      <text x="187" y="172" text-anchor="middle" font-size="10" fill="var(--text)">0</text>
      <text x="229" y="172" text-anchor="middle" font-size="9.5" fill="var(--accent-green)">f_g</text>
      <text x="293" y="172" text-anchor="middle" font-size="10" fill="var(--text)">+R</text>
      <text x="187" y="190" text-anchor="middle" font-size="10" fill="var(--accent-green)">Kopyalar ayrık — bozulma yok!</text>

      <!-- Right: Unterabtastung R < 2fg -->
      <rect x="384" y="8" width="358" height="189" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="563" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">Unterabtastung: R &lt; 2f_g (Aliasing Örtüşmesi ✗)</text>
      <line x1="398" y1="158" x2="728" y2="158" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="563" y1="176" x2="563" y2="42" stroke="var(--text-muted)" stroke-width="1.3"/>
      <!-- Overlapping triangles -->
      <polyline points="502,158 563,82 624,158" fill="none" stroke="var(--text)" stroke-width="1.8"/>
      <polyline points="424,158 485,82 546,158" fill="none" stroke="var(--accent-red)" stroke-width="1.7"/>
      <polyline points="580,158 641,82 702,158" fill="none" stroke="var(--accent-red)" stroke-width="1.7"/>
      <!-- Overlap shaded triangles -->
      <polygon points="502,158 524,130 546,158" fill="var(--accent-red)" fill-opacity="0.38" stroke="var(--accent-red)" stroke-width="1.2"/>
      <polygon points="580,158 602,130 624,158" fill="var(--accent-red)" fill-opacity="0.38" stroke="var(--accent-red)" stroke-width="1.2"/>
      <!-- TP box -->
      <polyline points="502,158 502,68 624,68 624,158" fill="none" stroke="var(--accent-cyan)" stroke-width="1.6" stroke-dasharray="5,3"/>
      <text x="485" y="172" text-anchor="middle" font-size="10" fill="var(--accent-red)">−R</text>
      <text x="563" y="172" text-anchor="middle" font-size="10" fill="var(--text)">0</text>
      <text x="641" y="172" text-anchor="middle" font-size="10" fill="var(--accent-red)">+R</text>
      <text x="563" y="190" text-anchor="middle" font-size="10" fill="var(--accent-red)">Taralı alanlar üst üste biner → sahte frekanslar (Aliasing)!</text>
    </svg>
    <div class="diagram-caption">V10 F.31–32: R &gt; 2f_g iken spektrum kopyaları ayrıktır ve ideal alçak geçiren (H_TP) tam geri çatım sağlar (sol); R &lt; 2f_g olduğunda komşu kopyalar temel banda sızarak Aliasing üretir (sağ).</div>
  </div>
</div>

<!-- 4. ALIASING TIME-DOMAIN, LTI TRAP, SPEKTRUM-ABTASTUNG & DISKR. FALTUNG -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Aliasing Zaman İspatı, \(F_1 = R/2\) Tuzağı, LTI vs Zamanla Değişen &amp; Ayrık Konvolüsyon</div>
    </div>
    <span class="slide-badge">V10 F.33–54 • (4.9)–(4.15)</span>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="İspat (V10 F.34–41): Zaman Alanında Aliasing — F₁ = 3R/4 → F̃₁ = R/4">
      <p>Bir kosinüs sinyalini inceleyelim: \(s(t) = \cos\left(\frac{3\pi}{2T}t\right) = \cos(2\pi F_1 t)\), \(R = \frac{1}{T}\). Burada \(F_1 = \frac{3}{4T} > \frac{R}{2}\) olduğundan Nyquist sınırını aşar!</p>
      \[ s(nT) = \cos\left(\frac{3\pi}{2T}\cdot nT\right) = \cos\left(\frac{3\pi}{2}n\right) = \cos\left(-\frac{3\pi}{2}n\right) = \cos\left(-\frac{3\pi}{2}n + n\cdot 2\pi\right) = \cos\left(\frac{\pi}{2}n\right) \]
      <p>\(f_{\text{g}} = \frac{1}{2T} = \frac{R}{2}\) kesimli alçak geçiren filtreden geçirdiğimizde, yeniden kurulan sinyal şu <strong>düşük sahte frekansta</strong> çıkar:</p>
      \[ \tilde{s}(nT) = \cos\left(\frac{\pi}{2T}nT\right) \;\Longrightarrow\; \tilde{s}(t) = \cos\left(\frac{\pi}{2T}t\right), \qquad \tilde{F}_1 = R - F_1 = \frac{1}{T} - \frac{3}{4T} = \frac{1}{4T} \]
      <p><strong>Genel Aliasing Kuralı (F.36–41):</strong> Hangi kopya temel banda (\(|f| \le R/2\)) düşüyorsa odur: \(\boxed{\tilde{F}_1 = \min_{k\in\mathbb{Z}}|kR - F_1| \le \frac{R}{2}}\) (örneğin \(F_1 = 1{,}75 R\) ise \(k=2\) ile \(|2R - 1{,}75R| = 0{,}25R\)!). Bu tıpkı filmlerde tekerleğin geriye doğru dönüyor gibi görünmesi (<em>Wagenradeffekt</em>) ile birebir aynıdır!</p>
    </div>

    <div class="step-item" data-step-title="Kritik Tuzak (V10 F.40) &amp; LTI Davranışı (F.42–43)">
      <div class="trap-box">
        <strong>🚨 1. Kritik Örnekleme Tuzağı — Tam \(F_1 = \frac{R}{2}\) (V10 F.40):</strong>
        Bir kosinüsü <em>tam</em> yarım örnekleme hızında (\(F_1 = R/2\), yani periyot başına sadece 2 örnek!) ve keyfi bir \(\varphi\) fazıyla örnekleyelim: \(s(t) = \cos\left(2\pi\frac{R}{2}t + \varphi\right) \implies s(nT) = \cos(\pi n + \varphi) = (-1)^n \cos(\varphi)\).
        Sonuç: Hem faz kaybolur (geriye sadece \(\cos(\pi n)\) kalır) hem genlik \(|\cos\varphi|\) kadar küçülür! Hatta eğer \(\varphi = \pi/2\) yani \(\sin(\pi R t)\) ise <strong>\(s(nT) = 0\) (tüm örnekler SIFIR, sinyal tamamen yok olur!)</strong> — bu yüzden pratikte mutlaka keskin <strong>\(F_1 < R/2\)</strong> istenir!
      </div>
      <div class="trap-box">
        <strong>🚨 2. Çok Sorulan Kavram Tuzağı — İdeal Örnekleme LTI mıdır? (V10 F.42–43):</strong>
        <ul>
          <li><strong>Tek başına ideal örnekleme:</strong> <em>"Operation der idealen Abtastung allein: <strong>Linear, aber ZEITVARIANT!</strong>"</em> (Girişi \(T/2\) kaydırırsan, örnekler tamamen başka yerlere düşer — çıkış sadece kaymaz!)</li>
          <li><strong>Alias'sız zincir (Tiefpass – Abtastung – id. Tiefpass · T):</strong> Eğer giriş öncesinde anti-aliasing filtresi \(f_{\text{g}} \le R/2\) konursa, tüm bu 3'lü zincir dışarıdan bakıldığında tek bir ideal alçak geçiren filtre gibi davranır = <strong>LTI-Verhalten!</strong></li>
        </ul>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (V10 F.44–49): Spektrum-Abtastung (Spektrumu Örnekleme) — (4.9)–(4.12)">
      <p>İkilik gereği frekans alanında örnekleme (\(F\) adımıyla) zaman alanında <strong>periyodik kopyalama</strong> yaratır (\(1/F\) periyoduyla):</p>
      \[ S_p(f) = S(f)\cdot\sum_{k=-\infty}^{\infty}\delta(f - kF) = \sum_{k=-\infty}^{\infty} S(kF)\delta(f - kF) \;\stackrel{\mathcal{F}^{-1}}{\longleftrightarrow}\; s_p(t) = s(t) * \frac{1}{F}\sum_{n=-\infty}^{\infty}\delta\left(t - \frac{n}{F}\right) = \frac{1}{F}\sum_{n=-\infty}^{\infty} s\left(t - \frac{n}{F}\right) \qquad (4.9)/(4.10) \]
      <p>Eğer orijinal \(s(t)\) sinyali \(T = 1/F\) süresine zaman sınırlıysa, bir kapılama penceresi (<span class="de-term" data-tr="Zaman penceresi / kapılama devresi">Torschaltung</span>) olan \(F\operatorname{rect}(Ft)\) ile çarparak \(s(t)\)'yi geri alırız — bu da frekansta \(\operatorname{si}\) interpolasyonu demektir:</p>
      \[ s(t) = s_p(t)\cdot F\operatorname{rect}(Ft) \;\stackrel{\mathcal{F}}{\longleftrightarrow}\; S(f) = S_p(f) * \operatorname{si}\left(\frac{\pi f}{F}\right) = \sum_{k=-\infty}^{\infty} S(kF)\,\operatorname{si}\left(\pi\frac{f - kF}{F}\right) \qquad (4.11)/(4.12) \]
      <p>Ve periyodik \(s_p(t)\)'nin Fourier serisi katsayıları doğrudan spektrum örnekleridir: \(S(kF) = \int_{-T/2}^{T/2} s(t)e^{-j2\pi kFt}dt = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t)e^{-j2\pi kFt}dt\) (V10 F.49).</p>
    </div>

    <div class="step-item" data-step-title="Adım 4 (V10 F.50–54): Band Sınırlı Konvolüsyondan Diskrete Faltung Türetilmesi — (4.13)–(4.15)">
      <p>\(f_{\text{g}}\)-band sınırlı \(s(t)\) ve \(h(t)\) için \(g(t) = s(t) * h(t)\) de band sınırlıdır. \((4.8)\)'i her birine yazalım:</p>
      \[ \left[\sum_{n=-\infty}^{\infty} g(nT)\delta(t - nT)\right] * \operatorname{si}\left(\frac{\pi t}{T}\right) = \left[\sum_{n=-\infty}^{\infty} s(nT)\delta(t - nT)\right] * \operatorname{si}\left(\frac{\pi t}{T}\right) * \left[\sum_{n=-\infty}^{\infty} h(nT)\delta(t - nT)\right] * \operatorname{si}\left(\frac{\pi t}{T}\right) \qquad (4.13) \]
      <p>Şimdi sihirli özdeşliği kullanalım: \(\operatorname{rect}(Tf)\cdot\operatorname{rect}(Tf) = \operatorname{rect}(Tf)\) olduğu için \(\boxed{\operatorname{si}\left(\frac{\pi t}{T}\right) * \operatorname{si}\left(\frac{\pi t}{T}\right) = T\,\operatorname{si}\left(\frac{\pi t}{T}\right)}\)! İki taraftan birer \(\operatorname{si}(\pi t/T)\)'yi sadeleştirirsek:</p>
      \[ g_a(t) = \sum_{n=-\infty}^{\infty} g(nT)\delta(t-nT) = T\left[\sum_{m=-\infty}^{\infty} s(mT)\delta(t-mT)\right] * \left[\sum_{i=-\infty}^{\infty} h(iT)\delta(t-iT)\right] = T\sum_{m=-\infty}^{\infty}\sum_{i=-\infty}^{\infty} s(mT)h(iT)\delta[t - (i+m)T] \]
      <p>\(i + m = n \implies i = n - m\) yerine koyup \(\delta(t - nT)\) katsayılarını eşitlersek:</p>
      \[ g(nT) = T\sum_{m=-\infty}^{\infty} s(mT)\,h[(n - m)T] \qquad (4.14) \quad\xrightarrow{\text{Normalizasyon } T = 1}\quad \boxed{g(n) = \sum_{m=-\infty}^{\infty} s(m)\,h(n - m) = s(n) * h(n)} \qquad (4.15) \]
      <p>Sürekli konvolüsyondan türetildiği için değişme, birleşme ve dağılma yasalarının tamamı geçerlidir — ancak sonsuz \(h(n)\) yanıtları (IIR) doğrudan toplamayla bilgisayarda sonlu sürede hesaplanamaz (bunu V11'de özyinelemeli denklemlerle çözeceğiz!).</p>
    </div>
  </div>

  <details class="sol-box">
    <summary>📝 V10 Sınav Pratiği: \(s(t) = \cos(2\pi\cdot 700t) + \sin(2\pi\cdot 500t)\) Sinyali \(R = 1000\,\text{Hz}\) ile Örneklenirse Çıkış Nedir?</summary>
    <div class="sol-body">
      <ol>
        <li><strong>Bileşen 1 (\(F_1 = 700\,\text{Hz} > R/2 = 500\,\text{Hz}\)):</strong> En yakın kopya \(k = 1\): \(\tilde{F}_1 = |1000 - 700| = 300\,\text{Hz}\). Kosinüs çift simetrik olduğundan \(\cos(2\pi\cdot 700 n / 1000) = \cos(1{,}4\pi n) = \cos(0{,}6\pi n) = \cos(2\pi\cdot 300 n / 1000) \implies\) yeniden kurulan terim <strong>\(\cos(2\pi\cdot 300 t)\)</strong>!</li>
        <li><strong>Bileşen 2 (\(F_2 = 500\,\text{Hz} = R/2\), kritik faz tuzağı!):</strong> \(t_n = n/1000\) anlarında \(\sin(2\pi\cdot 500 \cdot n/1000) = \sin(\pi n) = 0\) (her örnek anında sıfırdan geçer!). Bu yüzden 2. terim <strong>tamamen yok olur (\(0\))</strong>!</li>
        <li><strong>Sonuç:</strong> \(\tilde{s}(t) = \cos(2\pi\cdot 300 t)\) (hem 700 Hz 300 Hz'e katlandı hem de 500 Hz'lik sinüs tamamen silindi!).</li>
      </ol>
    </div>
  </details>

  <h3>🧪 Lab 10: İnteraktif Örnekleme Teoremi &amp; Aliasing Simülatörü</h3>
  <p>Aşağıdaki simülatörde sinyal frekansı \(F_1\)'i, örnekleme hızı \(R\)'yi ve başlangıç fazı \(\varphi\)'yi sürükle (veya <code>3R/4</code> / <code>R/2</code> hazır ayarlarına tıkla) — zaman alanında örneklerden geçen sahte hayalet dalgayı (\(\tilde{F}_1\)) ve frekans alanında \([-R/2, R/2]\) temel bandına sızan kopyaları anlık izle:</p>
  <div id="lab-sampling-aliasing" class="lab-mount"></div>

  <div style="margin-top:18px;display:flex;justify-content:flex-end">
    <button class="done-toggle" data-done="sec-et3-v10-pn-sampling">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
