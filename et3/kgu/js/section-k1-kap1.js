window.KGU_SECTIONS = window.KGU_SECTIONS || {};

window.KGU_SECTIONS['sec-k-kap1'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📗 Kapitel 1 KGÜ • Aufgabe 1.1 – 1.14</span>
    <span class="hero-tag">📄 Aufgaben S. 1–4 (PDF s. 7–10)</span>
    <span class="hero-tag">✅ Lösungen S. 23–27 (PDF s. 29–33)</span>
    <span class="hero-tag">🎯 4 Soru Tipi (KT-1 … KT-4) • 4 Özgün Pratik</span>
  </div>
  <h1>Kapitel 1 KGÜ — Temel Sinyaller, Kompleks Gösterim, LTI Sistemler &amp; Faltung (Konvolüsyon)</h1>
  <p>RWTH Aachen <strong>ET3</strong> (<em>Elektrotechnik 3 — Elektrik Mühendisliği 3: Sinyaller ve Sistemler</em>) dersi için <strong>IENT</strong> (<em>Institut für Nachrichtentechnik — İletişim Tekniği Enstitüsü</em>, Prof. Dr.-Ing. A. Raake, Dr.-Ing. C. Rohlfing &amp; Prof. Dr.-Ing. J.-R. Ohm, Ausgabe 2025) tarafından hazırlanan <span class="de-term" data-tr="Küçük grup alıştırması — sınav sorularının hızlı ve tuzak odaklı çekirdeğini oluşturan alıştırma föyü.">Kleingruppenübungen (KGÜ)</span> kitapçığının <strong>Sayfa 1–4</strong> arasındaki <strong>14 görevinin tamamını</strong> burada sıfır ön bilgiyle, hiçbir cebirsel adımı atlamadan ve her soru tipi için özgün alıştırmalarla birlikte öğreneceksin.</p>
</div>

<div class="sub-jump" aria-label="Kapitel 1 hızlı atlama çubuğu">
  <a href="#kt-1">🧭 KT-1</a>
  <a href="#k1-1">1.1</a>
  <a href="#k1-3">1.3</a>
  <a href="#pk-1">✍️ Pratik 1</a>
  <a href="#kt-2">🧭 KT-2</a>
  <a href="#k1-2">1.2</a>
  <a href="#pk-2">✍️ Pratik 2</a>
  <a href="#kt-3">🧭 KT-3</a>
  <a href="#k1-4">1.4</a>
  <a href="#k1-5">1.5</a>
  <a href="#k1-9">1.9</a>
  <a href="#k1-11">1.11</a>
  <a href="#pk-3">✍️ Pratik 3</a>
  <a href="#kt-4">🧭 KT-4</a>
  <a href="#k1-6">1.6</a>
  <a href="#k1-7">1.7</a>
  <a href="#k1-8">1.8</a>
  <a href="#k1-10">1.10</a>
  <a href="#k1-12">1.12</a>
  <a href="#k1-13">1.13</a>
  <a href="#k1-14">1.14</a>
  <a href="#pk-4">✍️ Pratik 4</a>
</div>

<div class="rezept-box" style="border-left-color:var(--accent-cyan)">
  <div class="rezept-title" style="color:var(--accent-cyan)">📖 Kapitel 1 Kısaltmalar &amp; Sıfırdan Başlangıç Sözlüğü</div>
  <p>Bu bölümde geçecek her kısaltmanın açılımı aşağıdadır. Ayrıca metin içindeki altı kesikli mavi Almanca terimlere tıklayarak anında Türkçe açıklamasını açabilirsin:</p>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Kısaltma / Sembol</th><th>Orijinal Açılım (Almanca / İngilizce)</th><th>Türkçe Anlamı &amp; Temel Rolü</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>KGÜ</strong></td><td>Kleingruppenübung</td><td>Küçük grup alıştırması (14 görev, S. 1–4)</td><td>—</td></tr>
        <tr><td><strong>ET3 / IENT</strong></td><td>Elektrotechnik 3 / Institut für Nachrichtentechnik</td><td>Elektrik Mühendisliği 3 / RWTH İletişim Tekniği Enstitüsü</td><td>—</td></tr>
        <tr><td><strong>LTI</strong></td><td>Linear Time-Invariant (Linear und Zeitinvariant)</td><td>Doğrusal ve zamanla değişmez sürekli sistem</td><td>—</td></tr>
        <tr><td><strong>DGL</strong></td><td>Differentialgleichung</td><td>Bilinmeyen fonksiyon ve türevlerini içeren diferansiyel denklem</td><td>—</td></tr>
        <tr><td><strong>LSK</strong></td><td>Lernstandskontrolle</td><td>RWTH dönem içi öğrenme düzeyi kontrol sınavı</td><td>—</td></tr>
        <tr><td><strong>SI</strong></td><td>Système International d'Unités</td><td>Uluslararası Birim Sistemi (\(\text{s},\; \text{Hz},\; \text{rad}\))</td><td>—</td></tr>
        <tr><td>\(s(t),\; g(t)\)</td><td>Eingangssignal, Ausgangssignal</td><td>Sistemin giriş sinyali ve çıkış (yanıt) sinyali</td><td>Sinyale bağlı (ör. \(\text{V}\))</td></tr>
        <tr><td>\(h(t),\; h_{\varepsilon}(t)\)</td><td>Impulsantwort, Sprungantwort</td><td>Dürtü yanıtı (\(\delta(t)\) girişine çıkış) ve basamak yanıtı (\(\varepsilon(t)\) girişine çıkış)</td><td>\(\text{s}^{-1},\; 1\)</td></tr>
        <tr><td>\(\varepsilon(t)\)</td><td>Sprungfunktion (Heaviside-Funktion)</td><td>Birim basamak: \(t&lt;0\) için \(0\), \(t&gt;0\) için \(1\) (sıçrama anı \(t=0\)'da \(1/2\))</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(\delta(t)\)</td><td>Dirac-Impuls (Dirac-Stoß)</td><td>\(t=0\)'da sonsuz ince, toplam alanı \(1\) olan birim dürtü dağılımı</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(\operatorname{rect}(t)\)</td><td>Rechteckimpuls (Rechteckfunktion)</td><td>Birim dikdörtgen darbe: \(|t|&lt;\frac{1}{2}\) için \(1\), \(|t|&gt;\frac{1}{2}\) için \(0\) (genişlik \(1\), alan \(1\))</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(\Lambda(t)\)</td><td>Dreieckimpuls (Dreieckfunktion)</td><td>Birim üçgen darbe: \(|t|\le 1\) için \(1-|t|\), \(|t|&gt;1\) için \(0\) (taban \(2\), alan \(1\))</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(*\)</td><td>Faltung (Faltungsoperator)</td><td>Konvolüsyon integrali: \((s*h)(t)=\int_{-\infty}^{\infty}s(\tau)h(t-\tau)\,\mathrm{d}\tau\)</td><td>—</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ KT-1: ZAMAN KAYDIRMA, AYNALAMA, ÖLÇEKLEME & SIFIR BÖLGESİ
     ========================================================================= -->
<div class="rezept-box" id="kt-1">
  <div class="rezept-title">🧭 Soru Tipi KT-1 (Aufgabe 1.1 &amp; 1.3): Zaman Kaydırma, Aynalama, Ölçekleme &amp; Sıfır Bölgesi Analizi — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana bir \(s(t)\) sinyalinin ya sıfır olduğu bölge (örneğin \(s(t)=0\) için \(t&lt;3\)) ya da grafiği verilir ve \(s(a\cdot t + b)\) biçiminde dönüştürülmüş yeni sinyallerin sıfır bölgesi, çizimi veya <span class="de-term" data-tr="Dirac dürtüsüyle çarpma sonucu tek bir noktadaki değerin süzülüp çekilmesi özelliği.">Ausblendeigenschaft</span> (Dirac süzme özelliği) ile çarpımı sorulur.</p>
  <ol>
    <li><strong>Sıfırdan Altın Kural — Argüman (Parantez İçi) Yöntemi:</strong> Bir fonksiyonun parantez içine ne yazarsan yaz, fonksiyon o parantez içindeki sayıyı \(u\) gibi okur! Eğer \(s(u)=0\) koşulu \(u&lt;3\) için geçerliyse, \(s(\text{ifade})=0\) koşulu da tam olarak \(\text{ifade}&lt;3\) eşitsizliğinin sağlandığı \(t\) değerlerinde geçerlidir.</li>
    <li><strong>İşaret Değiştirme Hatasını Önle:</strong> Eşitsizliğin her iki tarafını negatif bir sayıyla (örneğin \(-1\) ile) çarparken veya bölerken <strong>eşitsizlik yönü ters döner</strong> (\(&lt;\) işareti \(&gt;\) olur).</li>
    <li><strong>Toplam vs. Çarpım Sıfır Bölgesi:</strong>
      <ul>
        <li><em>Toplamda</em> \(s_A(t)+s_B(t)=0\) garantisi için <strong>HER İKİSİ BİRDEN</strong> sıfır olmalıdır \(\implies\) iki bölgenin <strong>kesişimi (VE / \(\land\))</strong> alınır.</li>
        <li><em>Çarpımda</em> \(s_A(t)\cdot s_B(t)=0\) garantisi için <strong>EN AZ BİRİNİN</strong> sıfır olması yeterlidir \(\implies\) iki bölgenin <strong>birleşimi (VEYA / \(\lor\))</strong> alınır.</li>
      </ul>
    </li>
    <li><strong>Grafik Dönüşümü İçin Şaşmaz Köşe Tablosu:</strong> \(y(t)=s(a t + b)\) grafiğini çizerken aklından "önce mi kaydırsam sonra mı aynalasam?" diye tereddüt etme! Parantez içine \(u = a t + b\) de ve \(t\)'yi yalnız bırak: \(t = \frac{u - b}{a}\). Sonra orijinal \(s(u)\) grafiğindeki her köşe noktasını \((u_k, s(u_k))\) al ve yeni zaman eksenindeki \(t_k = \frac{u_k - b}{a}\) konumuna aynı yükseklikle yerleştir!</li>
    <li><strong>Dirac Süzme Özelliği:</strong> \(s(t)\cdot\delta(t - t_0) = s(t_0)\cdot\delta(t - t_0)\). Yani bir sinyali \(t_0\) anındaki dürtüyle çarpmak, tüm sinyali yok edip sadece \(t_0\) anında yüksekliği/ağırlığı \(s(t_0)\) olan bir ok bırakır.</li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(t\)</td><td>Zeitvariable</td><td>Bağımsız zaman değişkeni</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(u = a t + b\)</td><td>Argument (Transformierte Zeit)</td><td>Sinyalin parantez içindeki dönüştürülmüş zaman değeri</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(a\)</td><td>Zeitskalierungsfaktor</td><td>Zaman ölçekleme katsayısı (\(|a|&gt;1\): sıkıştırma, \(0&lt;|a|&lt;1\): genişletme, \(a&lt;0\): aynalama)</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(b\)</td><td>Zeitverschiebungsparameter</td><td>Zaman kaydırma parametresi</td><td>\(\text{s}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.1 ==================== -->
<article class="aufgabe-card" id="k1-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.1 — Dönüştürülmüş Sinyallerin Sıfır Olduğu Zaman Bölgeleri (a–e)</div>
    <span class="page-ref">Aufgabe S. 1 (PDF s. 7) • Lösung S. 23 (PDF s. 29)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Es sei \(s(t) = 0\) für \(t &lt; 3\). Geben Sie für jedes der im Folgenden definierten Signale die Bereiche an, in denen sie ebenfalls Null sind:</em></p>
    <p>a) \(s(1 - t)\) &emsp; b) \(s(1 - t) + s(2 - t)\) &emsp; c) \(s(1 - t) \cdot s(2 - t)\) &emsp; d) \(s(3t)\) &emsp; e) \(s\!\left(\frac{t}{3}\right)\)</p>
    <p><strong>🇹🇷 Türkçe:</strong> \(t &lt; 3\) için \(s(t) = 0\) olduğu biliniyor (\(t \ge 3\) bölgesinde \(s(t)\)'nin ne değer aldığı bilinmiyor, sıfırdan farklı olabilir). Yukarıda tanımlanan beş sinyalin her biri için, kesin olarak sıfır oldukları \(t\) zaman aralıklarını bulunuz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — a) Şıkkı: \(s(1 - t)\) Sinyalinin Sıfır Bölgesi</div>
      <p>Elimizdeki tek bilgi şudur: \(s(\text{argüman}) = 0\), ne zaman ki \(\text{argüman} &lt; 3\) olsun. Burada parantez içindeki argüman \(1 - t\)'dir. Öyleyse koşulu doğrudan yazar ve \(t\)'yi adım adım yalnız bırakırız:</p>
      \[ \begin{aligned} 1 - t &< 3 \\ -t &< 3 - 1 \\ -t &< 2 \\ (-1)\cdot(-t) &> (-1)\cdot 2 \\ t &> -2 \end{aligned} \]
      <p>Dolayısıyla \(\boxed{s(1 - t) = 0 \quad \text{için } t &gt; -2}\) bulunur.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce eşitliğin/eşitsizliğin her iki tarafından \(1\) çıkardık ki \(-t\) yalnız kalsın. Ardından \(t\)'nin önündeki eksi işaretinden kurtulmak için her iki tarafı \(-1\) ile çarptık; negatif sayıyla çarpma sayı doğrusunu ters çevirdiği için \(&lt;\) yönü \(&gt;\) olarak değişti.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — b) Şıkkı: Toplam Sinyali \(s(1 - t) + s(2 - t)\) İçin Kesin Sıfır Bölgesi</div>
      <p>Önce ikinci terim olan \(s(2 - t)\)'nin sıfır olduğu bölgeyi aynı yöntemle bulalım:</p>
      \[ \begin{aligned} 2 - t &< 3 \\ -t &< 3 - 2 \\ -t &< 1 \\ t &> -1 \end{aligned} \]
      <p>Şimdi elimizde iki bilgi var: birinci terim \(s(1-t) = 0\) (\(t &gt; -2\) için) ve ikinci terim \(s(2-t) = 0\) (\(t &gt; -1\) için). Bu iki terimin <strong>toplamının</strong> garantili olarak sıfır olabilmesi için, \(t\ge 3\) bölgesindeki \(s(t)\) değerlerini bilmediğimizden, <strong>her iki terimin aynı anda (VE)</strong> sıfır olması gerekir:</p>
      \[ (t > -2) \land (t > -1) \iff t > \max(-2, -1) \iff \boxed{t > -1} \]
      <p><em>Kontrol:</em> Örneğin \(t = -1{,}5\) alırsak birinci terim \(s(1 - (-1{,}5)) = s(2{,}5) = 0\) olur ama ikinci terim \(s(2 - (-1{,}5)) = s(3{,}5)\) olur; \(3{,}5 \ge 3\) olduğu için toplam sıfır olmak zorunda değildir! Oysa \(t &gt; -1\) için hem \(1-t &lt; 2 &lt; 3\) hem \(2-t &lt; 3\) sağlanır ve toplam kesinlikle \(0 + 0 = 0\) olur.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki bilinmeyen sayının toplamı sadece ikisi birden sıfırsa garantili sıfır çıkar (birinin pozitif diğerinin negatif olup birbirini götüreceğini varsayamayız). Bu yüzden iki aralığın kesişimini (<span class="de-term" data-tr="Kesişim kümesi — her iki koşulun aynı anda sağlandığı ortak aralık.">Schnittmenge</span>) aldık.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — c) Şıkkı: Çarpım Sinyali \(s(1 - t) \cdot s(2 - t)\) İçin Kesin Sıfır Bölgesi</div>
      <p>Bir çarpma işleminde (\(A \cdot B = 0\)) sonucun sıfır olması için çarpanlardan <strong>yalnızca birinin (VEYA)</strong> sıfır olması yeterlidir (çünkü sıfırla hangi sayıyı çarparsan çarp sonuç \(0\)'dır). Adım 1 ve Adım 2'den bildiğimiz bölgelerin <strong>birleşimini</strong> alırız:</p>
      \[ (t > -2) \lor (t > -1) \iff t > \min(-2, -1) \iff \boxed{t > -2} \]
      <p><em>Kontrol:</em> Yine \(t = -1{,}5\) test edelim: \(s(1-(-1{,}5))\cdot s(2-(-1{,}5)) = s(2{,}5)\cdot s(3{,}5) = 0 \cdot s(3{,}5) = 0\). İkinci çarpan sıfır olmasa bile çarpım kesin sıfırdır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınavda b) ve c) şıkkı özellikle alt alta sorulur ki "toplamda kesişim (\(\land\)), çarpımda birleşim (\(\lor\))" farkını kavrayıp kavramadığın ölçülsün.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — d) Şıkkı: Zaman Sıkıştırma \(s(3t)\)</div>
      <p>Parantez içindeki argüman \(3t\)'dir. Koşul olan \(3t &lt; 3\) eşitsizliğinin her iki tarafını pozitif \(3\) sayısına bölelim (pozitif sayıya böldüğümüz için eşitsizlik yönü değişmez):</p>
      \[ 3t < 3 \implies \frac{3t}{3} < \frac{3}{3} \implies \boxed{t < 1} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sinyali \(3\) kat hızlandırdığımızda (<span class="de-term" data-tr="Zaman sıkıştırması — sinyalin zaman ekseninde daha hızlı akıp daralması.">Zeitstauchung</span>), normalde \(t = 3\) saniyede başlayan kısım \(3\) kat erken, yani \(t = 1\) saniyede başlar. Bu yüzden sıfır bölgesi \(t &lt; 1\) olarak daralır.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 5 — e) Şıkkı: Zaman Genişletme \(s\!\left(\frac{t}{3}\right)\)</div>
      <p>Parantez içindeki argüman \(\frac{t}{3}\)'tür. Koşul olan \(\frac{t}{3} &lt; 3\) eşitsizliğinin her iki tarafını pozitif \(3\) sayısıyla çarpalım:</p>
      \[ \frac{t}{3} < 3 \implies 3\cdot \frac{t}{3} < 3\cdot 3 \implies \boxed{t < 9} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sinyali \(3\) kat yavaşlattığımızda (<span class="de-term" data-tr="Zaman genişletmesi — sinyalin zaman ekseninde yavaşlayıp uzaması.">Zeitstreckung</span>), normalde \(t = 3\) saniyede başlayan kısım \(3\) kat geç, yani \(t = 9\) saniyede başlar.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Mantık &amp; Sınır Kontrolü)</div>
    <p>Her şıkta bulduğumuz sınır noktasının hemen içinden ve hemen dışından birer sayı deneyelim: <strong>a)</strong> \(t=0 &gt; -2 \Rightarrow s(1)=0\) ✓; <strong>b)</strong> \(t=0 &gt; -1 \Rightarrow s(1)+s(2)=0+0=0\) ✓, ama \(t=-1{,}5 \Rightarrow s(2{,}5)+s(3{,}5)\) garantili sıfır değil ✓; <strong>c)</strong> \(t=-1{,}5 &gt; -2 \Rightarrow 0\cdot s(3{,}5)=0\) ✓; <strong>d)</strong> \(t=0{,}5 &lt; 1 \Rightarrow s(1{,}5)=0\) ✓; <strong>e)</strong> \(t=6 &lt; 9 \Rightarrow s(2)=0\) ✓. Tüm 5 sonuç hem sezgisel hem cebirsel olarak doğrulandı!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.3 ==================== -->
<article class="aufgabe-card" id="k1-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.3 — Grafiksel Sinyal Dönüşümleri, Çift Bileşen &amp; Dirac Süzme (a–f)</div>
    <span class="page-ref">Aufgabe S. 1 (PDF s. 7) • Lösung S. 23 (PDF s. 29)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Der Verlauf eines zeitkontinuierlichen Signals \(s(t)\) ist gegeben. Skizzieren Sie unter Angabe aller charakteristischen Werte die folgenden Signale:</em></p>
    <p>a) \(s(t - 1)\) &emsp; b) \(s(2 - t)\) &emsp; c) \(s(2t + 1)\) &emsp; d) \(s\!\left(4 - \frac{t}{2}\right)\) &emsp; e) \([s(t) + s(-t)]\,\varepsilon(t)\) &emsp; f) \(s(t)\left[\delta\!\left(t + \frac{3}{2}\right) - \delta\!\left(t - \frac{3}{2}\right)\right]\)</p>
    <p><strong>🇹🇷 Türkçe:</strong> Aşağıda grafiği verilen sürekli zamanlı (<span class="de-term" data-tr="Sürekli zamanlı — zaman ekseninin her gerçel noktasında tanımlı sinyal.">zeitkontinuierlich</span>) \(s(t)\) sinyali için, tüm karakteristik köşe ve genlik değerlerini belirterek (a)–(f) sinyallerinin grafiklerini çiziniz.</p>

    <div class="diagram-box">
      <svg viewBox="0 0 560 220" width="560" height="220" role="img" aria-label="Aufgabe 1.3 orijinal s(t) sinyali">
        <defs>
          <marker id="k1-3o-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
          </marker>
        </defs>
        <text x="280" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Verilen Orijinal Sinyal s(t) — Aufgabe 1.3</text>
        <!-- Grid guides -->
        <line x1="120" y1="45" x2="120" y2="205" stroke="var(--border)" stroke-dasharray="3,3" />
        <line x1="200" y1="45" x2="200" y2="205" stroke="var(--border)" stroke-dasharray="3,3" />
        <line x1="360" y1="45" x2="360" y2="205" stroke="var(--border)" stroke-dasharray="3,3" />
        <line x1="440" y1="45" x2="440" y2="205" stroke="var(--border)" stroke-dasharray="3,3" />
        <line x1="80" y1="52" x2="480" y2="52" stroke="var(--border)" stroke-dasharray="3,3" />
        <line x1="80" y1="100" x2="480" y2="100" stroke="var(--border)" stroke-dasharray="3,3" />
        <line x1="80" y1="196" x2="480" y2="196" stroke="var(--border)" stroke-dasharray="3,3" />
        <!-- Axes -->
        <line x1="55" y1="148" x2="518" y2="148" stroke="var(--text)" stroke-width="1.6" marker-end="url(#k1-3o-ax)" />
        <line x1="280" y1="212" x2="280" y2="30" stroke="var(--text)" stroke-width="1.6" marker-end="url(#k1-3o-ax)" />
        <text x="514" y="166" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">t</text>
        <text x="290" y="42" font-size="12" font-weight="700" fill="var(--text)">s(t)</text>
        <!-- Ticks -->
        <line x1="120" y1="143" x2="120" y2="153" stroke="var(--text)" stroke-width="1.4" />
        <text x="120" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">−2</text>
        <line x1="200" y1="143" x2="200" y2="153" stroke="var(--text)" stroke-width="1.4" />
        <text x="200" y="167" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">−1</text>
        <line x1="360" y1="143" x2="360" y2="153" stroke="var(--text)" stroke-width="1.4" />
        <text x="360" y="167" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">1</text>
        <line x1="440" y1="143" x2="440" y2="153" stroke="var(--text)" stroke-width="1.4" />
        <text x="440" y="167" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">2</text>
        <line x1="275" y1="52" x2="285" y2="52" stroke="var(--text)" stroke-width="1.4" />
        <text x="268" y="56" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">2</text>
        <line x1="275" y1="100" x2="285" y2="100" stroke="var(--text)" stroke-width="1.4" />
        <text x="268" y="96" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">1</text>
        <line x1="275" y1="196" x2="285" y2="196" stroke="var(--text)" stroke-width="1.4" />
        <text x="268" y="200" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">−1</text>
        <!-- Signal s(t) -->
        <polyline points="72,148 120,148 120,196 200,148 200,100 280,100 280,52 360,52 360,100 440,148 498,148" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" stroke-linejoin="round" />
        <!-- Key segment labels -->
        <text x="158" y="188" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">t + 1</text>
        <text x="408" y="114" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">2 − t</text>
      </svg>
    </div>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 7</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Önce Orijinal \(s(t)\) Sinyalini Parçalı Formülle Netleştirelim</div>
      <p>Grafiği soldan sağa okuyarak her aralıktaki denklemi yazalım (özellikle (e) ve (f) şıklarında doğru değerleri hatasız okumamızı sağlayacak):</p>
      \[ s(t) = \begin{cases} 0 & t < -2 \\ t + 1 & -2 \le t < -1 \quad (\text{eğim } +1,\; (-2,-1)\text{'den } (-1,0)\text{'a}) \\ 1 & -1 \le t < 0 \\ 2 & 0 \le t < 1 \\ 2 - t & 1 \le t \le 2 \quad (\text{eğim } -1,\; (1,1)\text{'den } (2,0)\text{'a}) \\ 0 & t > 2 \end{cases} \]
      <p>Kritik köşe noktaları (argüman \(u\) değerleri): \(u \in \{-2,\; -1,\; 0,\; 1,\; 2\}\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Grafikteki iki eğik doğru parçasının denklemlerini \(y - y_1 = m(t - t_1)\) ile çıkardık: solda \(m = \frac{0-(-1)}{-1-(-2)} = +1 \implies t+1\), sağda \(m = \frac{0-1}{2-1} = -1 \implies 2-t\). Böylece \(t = \pm \frac{3}{2}\) gibi ara noktalarda tahmine yer bırakmadan kesin değer bulacağız.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — a) Şıkkı: \(s(t - 1)\) (Sağa \(1\) Birim Kaydırma)</div>
      <p>Argümana \(u = t - 1\) diyelim ve \(t\)'yi çekelim: \(t = u + 1\). Her kritik köşe \(1\) birim sağa taşınır:</p>
      <ul>
        <li>\(u = -2 \mapsto t = -1\) (değer \(0\)'dan \(-1\)'e düşer); \(u = -1 \mapsto t = 0\) (rampa \((-1,-1)\to(0,0)\), sonra \(+1\)'e sıçrar)</li>
        <li>\(u \in (-1, 0) \mapsto t \in (0, 1)\): sabit \(+1\); \(u \in (0, 1) \mapsto t \in (1, 2)\): sabit \(+2\)</li>
        <li>\(u \in (1, 2) \mapsto t \in (2, 3)\): \((2,1)\)'den \((3,0)\)'a doğrusal düşüş; \(t &gt; 3\): \(0\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Parantez içinde \(-1\) görünce sola değil <strong>sağa</strong> kaymasının sebebi \(t - 1 = u \implies t = u + 1\) olmasıdır (olaylar \(1\) saniye gecikerek gerçekleşir).</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — b) Şıkkı: \(s(2 - t)\) (Aynalama + Sağa \(2\) Kaydırma)</div>
      <p>Argümana \(u = 2 - t\) diyelim ve \(t\)'yi yalnız bırakalım: \(t = 2 - u\). Köşeleri sırayla dönüştürelim:</p>
      <ul>
        <li>\(u = 2 \mapsto t = 0\) (değer \(0\)); \(u = 1 \mapsto t = 1\) (rampa \((0,0)\)'dan \((1,1)\)'e çıkar, sonra \(t=1\)'de \(+2\)'ye sıçrar)</li>
        <li>\(u \in (0, 1) \mapsto t \in (1, 2)\): sabit \(+2\); \(u \in (-1, 0) \mapsto t \in (2, 3)\): sabit \(+1\)</li>
        <li>\(u \in (-2, -1) \mapsto t \in (3, 4)\): \(t=3\)'te \(0\)'a düşer, \((3,0)\)'dan \((4,-1)\)'e iner ve \(t=4\)'te \(0\)'a döner!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(t\)'nin katsayısı negatif (\(-1\)) olduğundan sinyal dikey eksene göre ters çevrilir (<span class="de-term" data-tr="Zaman ekseninde aynalama (t yerine −t yazma).">Zeitspiegelung</span>). \(t = 2 - u\) formülü hem aynalamayı hem kaydırmayı tek adımda hatasız verir!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — c) Şıkkı: \(s(2t + 1)\) (Ölçekleme \(2\times\) Sıkıştırma &amp; Kaydırma)</div>
      <p>Argümana \(u = 2t + 1\) diyelim ve \(t\)'yi çekelim: \(2t = u - 1 \implies t = \frac{u - 1}{2}\). Tüm köşe noktaları:</p>
      <ul>
        <li>\(u = -2 \mapsto t = \frac{-2-1}{2} = -\frac{3}{2} = -1{,}5\) (düşüş \(-1\)'e)</li>
        <li>\(u = -1 \mapsto t = \frac{-1-1}{2} = -1\) (rampa \((-1{,}5,-1)\to(-1,0)\), sonra \(+1\)'e sıçrar)</li>
        <li>\(u = 0 \mapsto t = \frac{0-1}{2} = -\frac{1}{2} = -0{,}5\) (sabit \(+1\) aralığı \([-1, -0{,}5]\), sonra \(+2\)'ye sıçrar)</li>
        <li>\(u = 1 \mapsto t = \frac{1-1}{2} = 0\) (sabit \(+2\) aralığı \([-0{,}5, 0]\), sonra \(+1\)'e düşer)</li>
        <li>\(u = 2 \mapsto t = \frac{2-1}{2} = +\frac{1}{2} = +0{,}5\) (rampa \((0,1)\to(0{,}5,0)\)).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Toplam sinyal genişliği başlangıçta \(2 - (-2) = 4\) birim iken, \(a=2\) ile sıkıştığı için \(0{,}5 - (-1{,}5) = 2\) birime (tam yarısına) indi! Ayrıca \(s(2t+1) = s(2(t+\frac{1}{2}))\) olduğundan merkez \(0\)'dan \(-0{,}5\)'e kaydı.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 5 — d) Şıkkı: \(s\!\left(4 - \frac{t}{2}\right)\) (Aynalama + \(2\times\) Genişletme + Kaydırma)</div>
      <p>Argümana \(u = 4 - \frac{t}{2}\) diyelim ve \(t\)'yi çekelim: \(\frac{t}{2} = 4 - u \implies t = 8 - 2u\). Köşeleri sıralayalım:</p>
      <ul>
        <li>\(u = 2 \mapsto t = 8 - 4 = 4\) (sıfırdan başlar)</li>
        <li>\(u = 1 \mapsto t = 8 - 2 = 6\) (rampa \((4,0)\to(6,1)\), sonra \(+2\)'ye sıçrar)</li>
        <li>\(u = 0 \mapsto t = 8 - 0 = 8\) (sabit \(+2\) aralığı \([6, 8]\), sonra \(+1\)'e iner)</li>
        <li>\(u = -1 \mapsto t = 8 - (-2) = 10\) (sabit \(+1\) aralığı \([8, 10]\), sonra \(0\)'a iner)</li>
        <li>\(u = -2 \mapsto t = 8 - (-4) = 12\) (rampa \((10,0)\to(12,-1)\), sonra \(0\)'a sıçrar).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Katsayı \(a = -\frac{1}{2}\) olduğundan sinyal hem ters döndü (aynalandı) hem de \(2\) kat genişledi (eski genişlik \(4 \to\) yeni genişlik \(12 - 4 = 8\)).</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 6 — e) Şıkkı: \([s(t) + s(-t)]\,\varepsilon(t)\)</div>
      <p>Önce \(\varepsilon(t)\) birim basamak çarpanına bakalım: \(t &lt; 0\) için \(\varepsilon(t) = 0\) olduğundan, <strong>negatif zaman ekseninin tamamında sonuç sıfırdır</strong>! Sadece \(t \ge 0\) için \(s(t) + s(-t)\) toplamını hesaplayacağız:</p>
      <ul>
        <li><strong>\(0 &lt; t &lt; 1\):</strong> Burada \(s(t) = 2\). Peki \(s(-t)\) nedir? \(t \in (0, 1)\) ise \(-t \in (-1, 0)\) olur; orijinal grafikte \((-1, 0)\) aralığında \(s(\cdot) = 1\) olduğundan \(s(-t) = 1\)'dir! Toplam:
          \[ s(t) + s(-t) = 2 + 1 = 3 \]
        </li>
        <li><strong>\(1 &lt; t &lt; 2\):</strong> Burada \(s(t) = 2 - t\). Aynı zamanda \(-t \in (-2, -1)\) aralığındadır; orijinal grafikte bu aralıkta \(s(u) = u + 1\) olduğundan \(u = -t\) yazınca \(s(-t) = -t + 1 = 1 - t\) bulunur! İkisini toplayalım:
          \[ s(t) + s(-t) = (2 - t) + (1 - t) = 3 - 2t \]
          Uç değerleri kontrol edelim: \(t = 1^+\)'da \(3 - 2(1) = +1\), \(t = 1{,}5\)'ta \(3 - 3 = 0\), \(t = 2^-\)'de \(3 - 2(2) = -1\).</li>
        <li><strong>\(t &gt; 2\):</strong> Hem \(s(t) = 0\) hem \(s(-t) = 0\) (çünkü \(-t &lt; -2\)) \(\implies\) toplam \(0\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aslında \(\frac{1}{2}[s(t)+s(-t)]\) bir sinyalin <span class="de-term" data-tr="Çift (simetrik) sinyal bileşeni: s_g(-t) = s_g(t).">gerader Anteil</span> (çift bileşeni) demektir. Burada \(2\) katını alıp \(\varepsilon(t)\) ile sadece \(t \ge 0\) tarafını kestik.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 7 — f) Şıkkı: Dirac Süzme Özelliği \(s(t)\left[\delta\!\left(t + \frac{3}{2}\right) - \delta\!\left(t - \frac{3}{2}\right)\right]\)</div>
      <p>Çarpma işlemini paranteze dağıtalım ve her terime \(s(t)\cdot\delta(t - t_0) = s(t_0)\cdot\delta(t - t_0)\) kuralını uygulayalım:</p>
      \[ s(t)\left[\delta\!\left(t + \frac{3}{2}\right) - \delta\!\left(t - \frac{3}{2}\right)\right] = s\!\left(-\frac{3}{2}\right)\delta\!\left(t + \frac{3}{2}\right) - s\!\left(\frac{3}{2}\right)\delta\!\left(t - \frac{3}{2}\right) \]
      <p>Şimdi Adım 1'deki parçalı formülden iki nokta değerini hesaplayalım:</p>
      <ul>
        <li>\(t_1 = -\frac{3}{2} = -1{,}5 \in [-2, -1)\): \(s\!\left(-\frac{3}{2}\right) = \left(-\frac{3}{2}\right) + 1 = -\frac{1}{2}\).</li>
        <li>\(t_2 = +\frac{3}{2} = +1{,}5 \in [1, 2]\): \(s\!\left(\frac{3}{2}\right) = 2 - \frac{3}{2} = +\frac{1}{2}\).</li>
      </ul>
      <p>Yerine koyalım (ikinci terimin önündeki eksi işaretine çok dikkat!):</p>
      \[ \boxed{-\frac{1}{2}\,\delta\!\left(t + \frac{3}{2}\right) - \frac{1}{2}\,\delta\!\left(t - \frac{3}{2}\right)} \]
      <p>Yani hem \(t = -\frac{3}{2}\)'de hem de \(t = +\frac{3}{2}\)'de <strong>aşağı doğru bakan</strong>, ağırlığı \(\left(-\frac{1}{2}\right)\) olan iki Dirac oku elde edilir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Birinci ok \(s(-\frac{3}{2}) = -\frac{1}{2}\) olduğu için aşağı bakar; ikinci ok ise \(s(+\frac{3}{2}) = +\frac{1}{2}\) pozitif olmasına rağmen formülde \(-\delta(t - \frac{3}{2})\) eksi işaretiyle çarpıldığı için o da \(-\frac{1}{2}\) ağırlığıyla aşağı bakar!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 880 560" width="880" height="560" role="img" aria-label="Aufgabe 1.3 (a)-(f) çözüm grafikleri">
      <defs>
        <marker id="k1-3s-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
        <marker id="k1-3s-dir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- Panel frames -->
      <rect x="8" y="8" width="280" height="262" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="300" y="8" width="280" height="262" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="592" y="8" width="280" height="262" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="8" y="286" width="280" height="266" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="300" y="286" width="280" height="266" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="592" y="286" width="280" height="266" rx="10" fill="var(--surface)" stroke="var(--border)" />

      <!-- (a) s(t-1) -->
      <text x="148" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">a) s(t − 1)</text>
      <line x1="25" y1="200" x2="272" y2="200" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <line x1="95" y1="255" x2="95" y2="55" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <text x="268" y="216" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="53" y="192" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="137" y="216" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="179" y="216" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
      <text x="221" y="216" text-anchor="middle" font-size="10.5" fill="var(--text)">3</text>
      <text x="88" y="124" text-anchor="end" font-size="10.5" fill="var(--text)">2</text>
      <text x="88" y="164" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <text x="88" y="244" text-anchor="end" font-size="10.5" fill="var(--text)">−1</text>
      <polyline points="32,200 53,200 53,240 95,200 95,160 137,160 137,120 179,120 179,160 221,200 255,200" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" stroke-linejoin="round" />

      <!-- (b) s(2-t) -->
      <text x="440" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">b) s(2 − t)</text>
      <line x1="318" y1="200" x2="566" y2="200" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <line x1="355" y1="255" x2="355" y2="55" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <text x="562" y="216" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="397" y="216" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="439" y="216" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
      <text x="481" y="216" text-anchor="middle" font-size="10.5" fill="var(--text)">3</text>
      <text x="523" y="192" text-anchor="middle" font-size="10.5" fill="var(--text)">4</text>
      <text x="348" y="124" text-anchor="end" font-size="10.5" fill="var(--text)">2</text>
      <text x="348" y="164" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <text x="348" y="244" text-anchor="end" font-size="10.5" fill="var(--text)">−1</text>
      <polyline points="325,200 355,200 397,160 397,120 439,120 439,160 481,160 481,200 523,240 523,200 555,200" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" stroke-linejoin="round" />

      <!-- (c) s(2t+1) -->
      <text x="732" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">c) s(2t + 1)</text>
      <line x1="608" y1="200" x2="858" y2="200" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <line x1="765" y1="255" x2="765" y2="55" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <text x="854" y="216" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="645" y="192" text-anchor="middle" font-size="10" fill="var(--text)">−2</text>
      <text x="675" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">−1,5</text>
      <text x="705" y="216" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="735" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">−0,5</text>
      <text x="795" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">0,5</text>
      <text x="825" y="216" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="774" y="124" font-size="10.5" fill="var(--text)">2</text>
      <text x="774" y="164" font-size="10.5" fill="var(--text)">1</text>
      <text x="758" y="244" text-anchor="end" font-size="10.5" fill="var(--text)">−1</text>
      <polyline points="620,200 675,200 675,240 705,200 705,160 735,160 735,120 765,120 765,160 795,200 848,200" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" stroke-linejoin="round" />

      <!-- (d) s(4 - t/2) -->
      <text x="148" y="308" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">d) s(4 − t/2)</text>
      <line x1="25" y1="490" x2="274" y2="490" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <line x1="55" y1="540" x2="55" y2="335" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <text x="270" y="506" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="87" y="506" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="119" y="506" text-anchor="middle" font-size="10" fill="var(--text)">4</text>
      <text x="151" y="506" text-anchor="middle" font-size="10" fill="var(--text)">6</text>
      <text x="183" y="506" text-anchor="middle" font-size="10" fill="var(--text)">8</text>
      <text x="215" y="506" text-anchor="middle" font-size="10" fill="var(--text)">10</text>
      <text x="247" y="482" text-anchor="middle" font-size="10" fill="var(--text)">12</text>
      <text x="48" y="422" text-anchor="end" font-size="10.5" fill="var(--text)">2</text>
      <text x="48" y="458" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <text x="48" y="530" text-anchor="end" font-size="10.5" fill="var(--text)">−1</text>
      <polyline points="35,490 119,490 151,454 151,418 183,418 183,454 215,454 215,490 247,526 247,490 264,490" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" stroke-linejoin="round" />

      <!-- (e) [s(t)+s(-t)] eps(t) -->
      <text x="440" y="308" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">e) [s(t) + s(−t)] · ε(t)</text>
      <line x1="318" y1="490" x2="566" y2="490" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <line x1="395" y1="540" x2="395" y2="335" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <text x="562" y="506" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="335" y="506" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="455" y="506" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="485" y="482" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">1,5</text>
      <text x="515" y="482" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
      <text x="388" y="386" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">3</text>
      <text x="388" y="422" text-anchor="end" font-size="10.5" fill="var(--text)">2</text>
      <text x="388" y="458" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <text x="388" y="530" text-anchor="end" font-size="10.5" fill="var(--text)">−1</text>
      <polyline points="325,490 395,490 395,382 455,382 455,454 515,526 515,490 555,490" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" stroke-linejoin="round" />

      <!-- (f) s(t)[delta(t+3/2) - delta(t-3/2)] -->
      <text x="732" y="308" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">f) s(t)[δ(t+3/2) − δ(t−3/2)]</text>
      <line x1="608" y1="450" x2="858" y2="450" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <line x1="730" y1="538" x2="730" y2="345" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-3s-ax)" />
      <text x="854" y="466" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="638" y="442" text-anchor="middle" font-size="10.5" fill="var(--text)">−2</text>
      <text x="684" y="442" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="776" y="442" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="822" y="442" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
      <text x="722" y="406" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <text x="722" y="498" text-anchor="end" font-size="10.5" fill="var(--text)">−1</text>
      <!-- Two downward Dirac arrows at -1.5 (x=661) and +1.5 (x=799) -->
      <line x1="661" y1="450" x2="661" y2="496" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#k1-3s-dir)" />
      <text x="661" y="516" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">(−1/2)</text>
      <text x="661" y="438" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">−3/2</text>
      <line x1="799" y1="450" x2="799" y2="496" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#k1-3s-dir)" />
      <text x="799" y="516" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">(−1/2)</text>
      <text x="799" y="438" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">+3/2</text>
    </svg>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Mantık &amp; Genişlik Kontrolü)</div>
    <p>Orijinal sinyal \(s(t)\)'nin destek genişliği \(4\) birimdir (\([-2, 2]\)). <strong>a)</strong> \(s(t-1)\): genişlik hâlâ \(4\) (\([-1, 3]\)) ✓. <strong>b)</strong> \(s(2-t)\): genişlik hâlâ \(4\) (\([0, 4]\)), şekil aynalanmış ✓. <strong>c)</strong> \(s(2t+1)\): genişlik \(4/2 = 2\) (\([-1{,}5, 0{,}5]\)) ✓. <strong>d)</strong> \(s(4-t/2)\): genişlik \(4\cdot 2 = 8\) (\([4, 12]\)) ✓. <strong>e)</strong> \(t=0{,}5\)'te \(s(0{,}5)+s(-0{,}5) = 2+1=3\) ✓. <strong>f)</strong> İki ok da \(-1/2\) ağırlığında aşağı bakıyor ✓.</p>
  </div>
</article>

<!-- ==================== PRATİK KT-1 ==================== -->
<div class="practice-card" id="pk-1">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma — KT-1 (Sıfır Bölgesi, Grafik Dönüşümü &amp; Dirac Süzme)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p><strong>Bölüm A:</strong> Bir \(x(t)\) sinyali için \(t &lt; 4\) iken \(x(t) = 0\) olduğu biliniyor. Aşağıdaki sinyallerin kesin olarak sıfır oldukları \(t\) aralıklarını bulunuz:</p>
  <p>(i) \(x(2 - t)\) &emsp; (ii) \(x(2 - t) + x(5 - t)\) &emsp; (iii) \(x(2 - t)\cdot x(5 - t)\) &emsp; (iv) \(x(4t - 2)\)</p>
  <p><strong>Bölüm B:</strong> Yeni bir \(w(t)\) sinyali \([0, 1]\) aralığında sabit \(2\), \([1, 3]\) aralığında ise \((1, 2)\)'den \((3, 0)\)'a doğrusal inen bir rampadır (diğer her yerde \(0\)). \(y_1(t) = w(3 - 2t)\) sinyalinin köşe noktalarını ve \(y_2(t) = w(t)\left[\delta(t - 2) - 2\delta\!\left(t - \frac{1}{2}\right)\right]\) ifadesinin sonucunu bulunuz.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Formül &amp; Ara Kontrol</button>
    <button type="button" class="hint-btn" data-hint="3">🔓 İpucu 3: Adım Adım Tam Çözümü Göster</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Bölüm A'da her şık için parantez içindeki ifadeyi \(&lt; 4\) yap. Toplamda (ii) kesişim (\(\land\)), çarpımda (iii) birleşim (\(\lor\)) almayı unutma! Bölüm B'de \(u = 3 - 2t\) yazıp \(t = \frac{3-u}{2}\) formülüyle \(u \in \{0, 1, 3\}\) köşelerini taşı.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p><strong>Ara kontrol değerleri:</strong> Bölüm A'da \(x(2-t)=0\) için \(t &gt; -2\), \(x(5-t)=0\) için \(t &gt; 1\) bulmalısın. Bölüm B'de \(w(t)\) eğik kısmının formülü \(3 - t\)'dir; dolayısıyla \(w(2) = 1\) ve \(w(1/2) = 2\)'dir.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p><strong>Bölüm A Tam Çözüm:</strong></p>
    <ul>
      <li>(i) \(2 - t &lt; 4 \implies -t &lt; 2 \implies t &gt; -2\).</li>
      <li>(ii) İkinci terim: \(5 - t &lt; 4 \implies -t &lt; -1 \implies t &gt; 1\). Toplamda kesişim: \((t &gt; -2) \land (t &gt; 1) \implies \boxed{t &gt; 1}\).</li>
      <li>(iii) Çarpımda birleşim: \((t &gt; -2) \lor (t &gt; 1) \implies \boxed{t &gt; -2}\).</li>
      <li>(iv) \(4t - 2 &lt; 4 \implies 4t &lt; 6 \implies \boxed{t &lt; \frac{3}{2}}\).</li>
    </ul>
    <p><strong>Bölüm B Tam Çözüm:</strong></p>
    <ul>
      <li>\(u = 3 - 2t \implies t = \frac{3-u}{2}\): \(u=3 \mapsto t=0\) (değer \(0\)), \(u=1 \mapsto t=1\) (değer \(2\)), \(u=0 \mapsto t=\frac{3}{2}\) (değer \(2\), ardından \(0\)'a düşer). Yani \(y_1(t)\): \([0,1]\)'de \((0,0)\to(1,2)\) yükselen rampa, \([1, 1{,}5]\)'te sabit \(2\), diğer yerlerde \(0\)! (Genişlik kontrolü: eski genişlik \(3\), yeni genişlik \(3/2 = 1{,}5\) ✓.)</li>
      <li>\(y_2(t) = w(2)\delta(t-2) - 2w\!\left(\frac{1}{2}\right)\delta\!\left(t - \frac{1}{2}\right) = 1\cdot\delta(t-2) - 2\cdot 2\cdot\delta\!\left(t - \frac{1}{2}\right) = \boxed{\delta(t - 2) - 4\,\delta\!\left(t - \frac{1}{2}\right)}\).</li>
    </ul>
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ KT-2: KOMPLEKS SİNYALDEN Re{s(t)} = A e^(-at) cos(ωt + φ)
     ========================================================================= -->
<div class="rezept-box" id="kt-2">
  <div class="rezept-title">🧭 Soru Tipi KT-2 (Aufgabe 1.2): Kompleks Sinyalden \(\operatorname{Re}\{s(t)\} = A e^{-at}\cos(\omega t + \varphi)\) Çıkarma — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana \(j\), \(e^{j\alpha}\), \(\sin\) veya negatif katsayı içeren karmaşık veya gerçel sinyaller verilir ve bunların <strong>gerçel kısmını</strong> (<span class="de-term" data-tr="Gerçel kısım — bir z = x + jy karmaşık sayısının x parçası.">Realteil</span>) kesinlikle \(A \ge 0\) ve \(-\pi &lt; \varphi \le \pi\) koşullarıyla standart kosinüs biçiminde yazman istenir.</p>
  <ol>
    <li><strong>Sıfırdan Ön Bilgi — Karmaşık Sayılar &amp; Euler Formülü:</strong> Elektrik mühendisliğinde sanal birim \(j\) ile gösterilir (\(j^2 = -1\); akım \(i\) ile karışmaması için). Bir \(z = x + jy\) karmaşık sayısında \(\operatorname{Re}\{z\} = x\) ve \(\operatorname{Im}\{z\} = y\)'dir. <strong>Euler formülü:</strong>
      \[ e^{j\theta} = \cos(\theta) + j\sin(\theta) \]
      Özel kutupsal değerler: \(1 = e^{j0}\), \(-1 = e^{j\pi}\), \(j = e^{j\frac{\pi}{2}}\), \(-j = e^{-j\frac{\pi}{2}}\).</li>
    <li><strong>Gerçel Kısmı Ayır:</strong> İfadeyi \(e^{-at}\cdot(\text{gerçel} + j\cdot\text{sanal})\) şekline getir (üstel kuralı \(e^{(u+v)t} = e^{ut}e^{vt}\) kullanarak gerçel sönümleme \(e^{-at}\)'yi ayır) ve sadece \(j\)'siz terimi al.</li>
    <li><strong>Sinüs ve Eksi İşaretini Standart Kosinüse Çevir:</strong>
      <ul>
        <li>\(-\cos(\theta) = \cos(\theta \pm \pi)\) (genliği pozitif \(A \ge 0\) yapmak için!)</li>
        <li>\(\sin(\theta) = \cos\!\left(\theta - \frac{\pi}{2}\right)\)</li>
        <li>\(-\sin(\theta) = \cos\!\left(\theta + \frac{\pi}{2}\right)\)</li>
      </ul>
    </li>
    <li><strong>Fazı Temel Aralığa Çek (\(-\pi &lt; \varphi \le \pi\)):</strong> \(\cos\) fonksiyonu \(2\pi\) periyotlu olduğundan \(\varphi\) açısına istediğin kadar \(\pm 2\pi\) ekleyip çıkararak tam olarak \((-\pi, \pi]\) aralığına getir!</li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(A\)</td><td>Amplitude (\(A \ge 0\))</td><td>Negatif olmayan tepe genliği</td><td>Sinyale bağlı</td></tr>
        <tr><td>\(a\)</td><td>Dämpfungskonstante</td><td>Sönümleme katsayısı (\(e^{-at}\) içindeki eksinin önündeki sayı)</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(\omega\)</td><td>Kreisfrequenz</td><td>Açısal frekans (\(\omega = 2\pi f\))</td><td>\(\text{rad/s}\)</td></tr>
        <tr><td>\(\varphi\)</td><td>Nullphasenwinkel (\(-\pi &lt; \varphi \le \pi\))</td><td>Başlangıç faz açısı (radyan cinsinden temel aralıkta)</td><td>\(\text{rad}\)</td></tr>
        <tr><td>\(j\)</td><td>Imaginäre Einheit</td><td>Sanal birim (\(j^2 = -1\))</td><td>Boyutsuz (\(1\))</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.2 ==================== -->
<article class="aufgabe-card" id="k1-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.2 — Karmaşık Sinyallerin Gerçel Kısmını \(A e^{-at}\cos(\omega t + \varphi)\) Formuna Getirme (a–d)</div>
    <span class="page-ref">Aufgabe S. 1 (PDF s. 7) • Lösung S. 23 (PDF s. 29)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Drücken Sie den Realteil der folgenden Signale jeweils in der Form \(A e^{-at}\cos(\omega t + \varphi)\) aus, wobei \(A, a, \omega\) und \(\varphi\) reell seien, \(A \ge 0\) und \(-\pi &lt; \varphi \le \pi\):</em></p>
    <p>a) \(s_1(t) = -2\) &emsp; b) \(s_2(t) = \sqrt{2}\,e^{j\frac{\pi}{4}}\cos(3t + 2\pi)\) &emsp; c) \(s_3(t) = e^{-t}\sin(3t + \pi)\) &emsp; d) \(s_4(t) = j\,e^{(-2 + j100)t}\)</p>
    <p><strong>🇹🇷 Türkçe:</strong> Aşağıdaki sinyallerin her birinin gerçel kısmını, \(A, a, \omega, \varphi \in \mathbb{R}\), \(A \ge 0\) ve \(-\pi &lt; \varphi \le \pi\) koşullarına uyacak şekilde \(A e^{-at}\cos(\omega t + \varphi)\) biçiminde yazınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — a) Şıkkı: Sabit Negatif Sinyal \(s_1(t) = -2\)</div>
      <p>Sinyal zaten tamamen gerçeldir, dolayısıyla \(\operatorname{Re}\{s_1(t)\} = -2\)'dir. Hedef formda \(A \ge 0\) şartı olduğundan \(A = -2\) <strong>yazılamaz</strong>! Bunun yerine eksi işaretini \(\cos(\pi) = -1\) özdeşliğine aktarırız; sabit olduğu için \(e^{0\cdot t} = 1\) ve \(\omega = 0\) seçeriz:</p>
      \[ \operatorname{Re}\{s_1(t)\} = -2 = 2 \cdot 1 \cdot (-1) = \boxed{2\,e^{0t}\cos(0t + \pi)} \]
      <p>Parametre kontrolü: \(A = 2 \ge 0\), \(a = 0\), \(\omega = 0\), \(\varphi = \pi \in (-\pi, \pi]\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınav tuzağı şudur: \(\cos(-\pi) = -1\) de doğru gibi görünür ama soruda \(-\pi &lt; \varphi \le \pi\) (sol uç hariç, sağ uç dâhil!) şartı verildiği için \(\varphi = -\pi\) yasaktır, tek doğru açı \(\varphi = +\pi\)'dir!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — b) Şıkkı: \(s_2(t) = \sqrt{2}\,e^{j\frac{\pi}{4}}\cos(3t + 2\pi)\)</div>
      <p>Önce Euler formülüyle \(e^{j\frac{\pi}{4}}\) karmaşık sayısını açalım (\(\cos(\frac{\pi}{4}) = \sin(\frac{\pi}{4}) = \frac{\sqrt{2}}{2} = \frac{1}{\sqrt{2}}\)):</p>
      \[ \sqrt{2}\,e^{j\frac{\pi}{4}} = \sqrt{2}\left[\cos\!\left(\frac{\pi}{4}\right) + j\sin\!\left(\frac{\pi}{4}\right)\right] = \sqrt{2}\left(\frac{1}{\sqrt{2}} + j\frac{1}{\sqrt{2}}\right) = 1 + j \]
      <p>\(\cos(3t + 2\pi)\) ifadesi tamamen gerçel bir sayı olduğundan gerçel kısım alınırken dışarı çıkar:</p>
      \[ \operatorname{Re}\{s_2(t)\} = \operatorname{Re}\{(1 + j)\cos(3t + 2\pi)\} = 1 \cdot \cos(3t + 2\pi) \]
      <p>Şimdi faz açısına bakalım: \(2\pi\) açısı \((-\pi, \pi]\) aralığının dışındadır! Kosinüs \(2\pi\) periyotlu olduğundan \(2\pi\) çıkarırız:</p>
      \[ \cos(3t + 2\pi) = \cos(3t + 2\pi - 2\pi) = \cos(3t) = \boxed{1\cdot e^{0t}\cos(3t + 0)} \]
      <p>Parametre kontrolü: \(A = 1 \ge 0\), \(a = 0\), \(\omega = 3\), \(\varphi = 0 \in (-\pi, \pi]\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\sqrt{2}\cdot \frac{1}{\sqrt{2}} = 1\) sadeleşmesiyle genlik tam \(1\) çıktı; ardından \(2\pi\) fazını temel aralık içine çekmek için periyodiklik kuralıyla \(0\)'a indirdik.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — c) Şıkkı: \(s_3(t) = e^{-t}\sin(3t + \pi)\)</div>
      <p>İfadede sanal birim \(j\) olmadığı için sinyal tamamen gerçeldir: \(\operatorname{Re}\{s_3(t)\} = e^{-t}\sin(3t + \pi)\). Şimdi sinüsü kosinüse çevirmek için \(\sin(\alpha) = \cos\!\left(\alpha - \frac{\pi}{2}\right)\) özdeşliğini \(\alpha = 3t + \pi\) için uygulayalım:</p>
      \[ \sin(3t + \pi) = \cos\!\left(3t + \pi - \frac{\pi}{2}\right) = \cos\!\left(3t + \frac{\pi}{2}\right) \]
      <p>Böylece:</p>
      \[ \operatorname{Re}\{s_3(t)\} = \boxed{1\cdot e^{-1\cdot t}\cos\!\left(3t + \frac{\pi}{2}\right)} \]
      <p>Parametre kontrolü: \(A = 1 \ge 0\), \(a = 1\), \(\omega = 3\), \(\varphi = \frac{\pi}{2} \in (-\pi, \pi]\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Trigonometri tablosunu ezberlemek zorunda kalmadan hemen sayı vererek kontrol edebiliriz: \(3t = \frac{\pi}{2}\) için \(\sin(\frac{\pi}{2}+\pi) = \sin(\frac{3\pi}{2}) = -1\); bulduğumuz kosinüste ise \(\cos(\frac{\pi}{2}+\frac{\pi}{2}) = \cos(\pi) = -1\). Birebir aynı!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — d) Şıkkı: \(s_4(t) = j\,e^{(-2 + j100)t}\) (İki Farklı Yöntemle!)</div>
      <p><strong>Yöntem 1 (Euler Açılımıyla Doğrudan):</strong> Önce üsteli \(e^{x+y} = e^x\cdot e^y\) kuralıyla ayırıp Euler formülünü uygulayalım:</p>
      \[ \begin{aligned} s_4(t) &= j \cdot e^{-2t} \cdot e^{j100t} \\ &= j \cdot e^{-2t} \cdot [\cos(100t) + j\sin(100t)] \\ &= j\,e^{-2t}\cos(100t) + j^2\,e^{-2t}\sin(100t) \\ &= -e^{-2t}\sin(100t) + j\,e^{-2t}\cos(100t) \end{aligned} \]
      <p>Gerçel kısmı okuyup \(-\sin(\theta) = \sin(\theta + \pi) = \cos\!\left(\theta + \frac{\pi}{2}\right)\) dönüşümünü yapalım:</p>
      \[ \operatorname{Re}\{s_4(t)\} = -e^{-2t}\sin(100t) = e^{-2t}\sin(100t + \pi) = \boxed{e^{-2t}\cos\!\left(100t + \frac{\pi}{2}\right)} \]
      <p><strong>Yöntem 2 (Süper Hızlı Kutupsal Yol):</strong> \(j = e^{j\frac{\pi}{2}}\) yazarak tüm üstelleri tek çatıda toplayalım:</p>
      \[ s_4(t) = e^{j\frac{\pi}{2}}\cdot e^{-2t}\cdot e^{j100t} = e^{-2t}\,e^{j\left(100t + \frac{\pi}{2}\right)} \implies \operatorname{Re}\{s_4(t)\} = e^{-2t}\cos\!\left(100t + \frac{\pi}{2}\right) \]
      <p>Parametre kontrolü: \(A = 1 \ge 0\), \(a = 2\), \(\omega = 100\), \(\varphi = \frac{\pi}{2} \in (-\pi, \pi]\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yöntem 1 sıfırdan \(j^2 = -1\) adımını gözle görünür kılıyor; Yöntem 2 ise sınavda saniyeler içinde sonucu doğrulamanı sağlıyor. İkisinin de aynı cevabı vermesi sıfır hata garantisidir!</div>
    </div>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (Sınav Tuzağı):</strong> \(A \ge 0\) ve \(-\pi &lt; \varphi \le \pi\) sınırlarını her zaman son satırda tek tek kontrol et! Özellikle \(-e^{-2t}\cos(\omega t)\) gibi bir ifadeyi eksi genlikle bırakmak ya da \(\varphi = 2\pi\) yazmak RWTH sınavında tam puan kaybettirir.
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Nokta Değer Testi \(t = 0\))</div>
    <p>\(t = 0\) anında tüm sonuçları orijinal ifadelerle kıyaslayalım: <strong>a)</strong> \(2\cos(\pi) = -2\) ✓; <strong>b)</strong> \(\operatorname{Re}\{\sqrt{2}e^{j\pi/4}\cos(2\pi)\} = 1\cdot 1 = 1 = \cos(0)\) ✓; <strong>c)</strong> \(e^0\sin(\pi) = 0 = \cos(\pi/2)\) ✓; <strong>d)</strong> \(\operatorname{Re}\{j\cdot e^0\} = \operatorname{Re}\{j\} = 0 = \cos(\pi/2)\) ✓. Dördü de birebir tutuyor!</p>
  </div>
</article>

<!-- ==================== PRATİK KT-2 ==================== -->
<div class="practice-card" id="pk-2">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma — KT-2 (Kompleks Sinyalden Standart Kosinüse Geçiş)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Aşağıdaki iki sinyalin gerçel kısımlarını \(A \ge 0\) ve \(-\pi &lt; \varphi \le \pi\) olacak biçimde \(A e^{-at}\cos(\omega t + \varphi)\) standardında yazınız:</p>
  <p>(a) \(z_1(t) = -3j\,e^{(-4 + j50)t}\) &qquad (b) \(z_2(t) = 2\sqrt{3}\,e^{-j\frac{\pi}{6}}\sin(5t - \pi)\)</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Formül &amp; Ara Kontrol</button>
    <button type="button" class="hint-btn" data-hint="3">🔓 İpucu 3: Adım Adım Tam Çözümü Göster</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>(a) şıkkında \(-j = e^{-j\frac{\pi}{2}}\) yazmak (veya Euler ile açıp \(-j\cdot j = +1\) kullanmak) işini anında çözer. (b) şıkkında önce \(e^{-j\frac{\pi}{6}} = \cos(-\frac{\pi}{6}) + j\sin(-\frac{\pi}{6}) = \frac{\sqrt{3}}{2} - j\frac{1}{2}\) değerini açıp \(2\sqrt{3}\) ile çarp.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p><strong>Ara kontrol:</strong> (a) şıkkında \(\operatorname{Re}\{z_1(t)\} = +3e^{-4t}\sin(50t)\) çıkmalı. (b) şıkkında ön katsayının gerçel kısmı \(2\sqrt{3}\cdot\frac{\sqrt{3}}{2} = 3\) olur ve \(\sin(5t - \pi) = -\sin(5t)\) elde edilir.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p><strong>(a) Tam Çözüm:</strong></p>
    \[ z_1(t) = 3(-j)e^{-4t}e^{j50t} = 3e^{-j\frac{\pi}{2}}e^{-4t}e^{j50t} = 3e^{-4t}e^{j\left(50t - \frac{\pi}{2}\right)} \]
    <p>Gerçel kısmı alalım: \(\boxed{\operatorname{Re}\{z_1(t)\} = 3e^{-4t}\cos\!\left(50t - \frac{\pi}{2}\right)}\) (\(A=3\ge 0,\; a=4,\; \omega=50,\; \varphi=-\frac{\pi}{2}\in(-\pi,\pi]\)).</p>
    <p><strong>(b) Tam Çözüm:</strong></p>
    \[ 2\sqrt{3}\,e^{-j\frac{\pi}{6}} = 2\sqrt{3}\left(\frac{\sqrt{3}}{2} - j\frac{1}{2}\right) = 3 - j\sqrt{3} \]
    <p>\(\sin(5t - \pi)\) gerçel olduğundan: \(\operatorname{Re}\{z_2(t)\} = 3\sin(5t - \pi)\). Sinüsü kosinüse çevirelim:</p>
    \[ \sin(5t - \pi) = \cos\!\left(5t - \pi - \frac{\pi}{2}\right) = \cos\!\left(5t - \frac{3\pi}{2}\right) \]
    <p>Açı \(-\frac{3\pi}{2}\) temel aralık \((-\pi, \pi]\) dışındadır; \(+2\pi\) ekleyelim (\(-\frac{3\pi}{2} + 2\pi = +\frac{\pi}{2}\)):</p>
    \[ \boxed{\operatorname{Re}\{z_2(t)\} = 3e^{0t}\cos\!\left(5t + \frac{\pi}{2}\right)} \quad \left(A=3,\; a=0,\; \omega=5,\; \varphi=\frac{\pi}{2}\in(-\pi,\pi]\right) \]
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ KT-3: LTI SÜPERPOZİSYON, ZAMANLA DEĞİŞMEZLİK, DİRAC & h(t)
     ========================================================================= -->
<div class="rezept-box" id="kt-3">
  <div class="rezept-title">🧭 Soru Tipi KT-3 (Aufgabe 1.4, 1.5, 1.9 &amp; 1.11): LTI Süperpozisyon, Zamanla Değişmezlik, Dirac Ölçekleme &amp; Dürtü Yanıtı — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana bir sistemin bir girişe verdiği yanıt verilip başka girişlere yanıtı sorulur (1.4), bir <span class="de-term" data-tr="Differentialgleichung — Diferansiyel denklem.">DGL</span> için "doğrusal mı, zamanla değişmez mi?" testi istenir (1.5), \(\delta(at)\) ölçekleme kanıtı sorulur (1.9) veya integral formundaki bir <strong>LTI</strong> (<em>Linear Time-Invariant — Doğrusal ve Zamanla Değişmez</em>) sistemin <span class="de-term" data-tr="Dürtü yanıtı — sisteme δ(t) birim dürtüsü verildiğinde alınan çıkış h(t).">Impulsantwort</span> \(h(t)\) fonksiyonu istenir (1.11).</p>
  <ol>
    <li><strong>Doğrusallık (<span class="de-term" data-tr="Doğrusallık — girişlerin ağırlıklı toplamının yanıtı, yanıtların aynı ağırlıklı toplamına eşittir.">Linearität</span>) Testi:</strong> Sistem operatörüne \(\operatorname{Tr}\{\cdot\}\) diyelim. \(s(t) = \sum_i a_i s_i(t)\) koy ve \(\operatorname{Tr}\{\sum_i a_i s_i(t)\} \overset{?}{=} \sum_i a_i g_i(t)\) eşitliğini kontrol et. Dikkat: \(t^2\) veya \(\cos(t)\) gibi <em>zamana</em> bağlı katsayılar doğrusallığı <strong>bozmaz</strong>; \(s^2(t)\), \(|s(t)|\) veya \(+5\) sabiti gibi <em>sinyale</em> bağlı doğrusal olmayan terimler doğrusallığı bozar!</li>
    <li><strong>Zamanla Değişmezlik (<span class="de-term" data-tr="Zamanla değişmezlik — girişi t0 kadar geciktirmek çıkışı da sadece t0 kadar geciktiriyorsa sistem zamanla değişmezdir.">Zeitinvarianz</span>) Testi:</strong> İki ifadeyi <strong>ayrı ayrı</strong> yazıp kıyasla:
      <ul>
        <li>(1) Önce girişi kaydır, sonra sisteme sok: \(\operatorname{Tr}\{s(t - t_0)\}\) (burada yalnızca \(s\)'nin içi \(t-t_0\) olur, sistem katsayılarındaki \(t\) değişmez!).</li>
        <li>(2) Önce çıkışı bul, sonra \(g(t)\)'deki <strong>TÜM</strong> \(t\)'leri \(t - t_0\) yap: \(g(t - t_0)\).</li>
        <li>İkisi her \(t, t_0\) için eşitse zamanla değişmez; değilse <strong>zamanla değişir</strong> (<span class="de-term" data-tr="Zamanla değişen (zamanla değişmez olmayan) sistem.">zeitvariant</span>)!</li>
      </ul>
    </li>
    <li><strong>LTI Süperpozisyon Kestirmesi:</strong> Yeni girişi \(s_{\text{yeni}}(t) = c_1 s_1(t - t_1) + c_2 s_1(t - t_2)\) biçiminde parçala; sistem LTI ise çıkış otomatik olarak \(g_{\text{yeni}}(t) = c_1 g_1(t - t_1) + c_2 g_1(t - t_2)\) olur!</li>
    <li><strong>Dirac Ölçekleme:</strong> \(\delta(t) = \lim_{T_0\to 0}\frac{1}{T_0}\operatorname{rect}\!\left(\frac{t}{T_0}\right)\) tanımında \(t\mapsto at\) koyup \(T = T_0/|a|\) dönüşümü yaparak \(\delta(at) = \frac{1}{|a|}\delta(t)\) kanıtlanır.</li>
    <li><strong>İntegralden \(h(t)\) Çekme:</strong> Verilen integrali \(\int_{-\infty}^{\infty} s(\tau)\,h(t-\tau)\,\mathrm{d}\tau\) standart <span class="de-term" data-tr="Konvolüsyon — LTI sistemin giriş sinyali ile dürtü yanıtının kaydırılıp çarpılarak integrallenmesi.">Faltung</span> (konvolüsyon) formuna getir (üst sınır \(t\) varsa \(\varepsilon(t-\tau)\) ekle, \(s(\tau-t_0)\) varsa \(\delta(t-t_0)\) olarak ayır) veya doğrudan \(s(t) = \delta(t)\) koyup doğrula!</li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\operatorname{Tr}\{s(t)\}\)</td><td>Systemoperator / Transformation</td><td>Giriş sinyalini çıkışa dönüştüren sistem operatörü</td><td>—</td></tr>
        <tr><td>\(t_0\)</td><td>Zeitverschiebung</td><td>Zamanla değişmezlik testinde uygulanan keyfî gecikme</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(T_0\)</td><td>Impulsbreite</td><td>Dirac limit tanımındaki dikdörtgen darbenin genişliği (\(T_0\to 0\))</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(h(t)\)</td><td>Impulsantwort</td><td>LTI sistemin \(s(t)=\delta(t)\) girişine verdiği çıkış yanıtı</td><td>\(\text{s}^{-1}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.4 ==================== -->
<article class="aufgabe-card" id="k1-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.4 — LTI Sistemde \(s_1(t)\to g_1(t)\) Bilgisinden \(s_2(t), s_3(t)\) Yanıtlarını Türetme</div>
    <span class="page-ref">Aufgabe S. 1 (PDF s. 7) • Lösung S. 24 (PDF s. 30)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Betrachten Sie ein LTI-System, dessen Antwort auf \(s_1(t)\) das Signal \(g_1(t)\) ist. Leiten Sie hieraus die Systemantworten auf die Signale \(s_2(t)\) und \(s_3(t)\) her.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(s_1(t)\) girişine \(g_1(t)\) çıkışını veren bir <strong>LTI</strong> (doğrusal ve zamanla değişmez) sistem düşününüz. Bu bilgiden yararlanarak \(s_2(t)\) ve \(s_3(t)\) giriş sinyallerine karşılık gelen \(g_2(t)\) ve \(g_3(t)\) sistem yanıtlarını türetiniz ve şekillerini yorumlayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Verilen Temel Çift \(s_1(t) \longrightarrow g_1(t)\)'yi Okuyalım</div>
      <p>Şekilden temel giriş ve çıkışın tam tanımını çıkaralım:</p>
      <ul>
        <li>\(s_1(t)\): \(0 \le t \le 2\) aralığında yüksekliği \(+1\) olan, genişliği \(2\) birimlik dikdörtgen darbe.</li>
        <li>\(g_1(t)\): \(0 \le t \le 2\) aralığında tabanı bulunan, \((0,0)\)'dan \((1,2)\)'ye doğrusal çıkıp \((2,0)\)'a doğrusal inen simetrik üçgen darbe.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sistemin iç devresini veya \(h(t)\)'sini bilmemize gerek yok! Çünkü sistemin <strong>LTI</strong> olduğunu biliyoruz: \(s_2(t)\) ve \(s_3(t)\)'yi, elimizdeki yapı taşı olan \(s_1(t)\)'nin kaydırılmış ve ölçeklenmiş toplamları hâlinde yazmamız yeterli.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — \(s_2(t)\)'yi \(s_1(t)\) Cinsinden Parçala ve \(g_2(t)\)'yi Bul</div>
      <p>\(s_2(t)\) grafiğine bakalım: \([0, 2]\) aralığında yüksekliği \(+1\) (bu doğrudan \(s_1(t)\)!), \([2, 4]\) aralığında ise yüksekliği \(-1\) (bu da \(s_1(t)\)'nin \(2\) birim sağa kaydırılıp \(-1\) ile çarpılmış hâli, yani \(-s_1(t - 2)\)!).</p>
      \[ s_2(t) = s_1(t) - s_1(t - 2) \]
      <p>Sistemin iki LTI özelliğini sırayla uygulayalım:</p>
      <ul>
        <li><strong>Zamanla değişmezlik:</strong> \(s_1(t - 2) \longrightarrow g_1(t - 2)\).</li>
        <li><strong>Doğrusallık (Süperpozisyon):</strong> \(1\cdot s_1(t) + (-1)\cdot s_1(t - 2) \longrightarrow 1\cdot g_1(t) + (-1)\cdot g_1(t - 2)\).</li>
      </ul>
      \[ \boxed{g_2(t) = g_1(t) - g_1(t - 2)} \]
      <p><em>Grafik yorumu:</em> \(g_1(t)\) yalnız \([0,2]\)'de, \(-g_1(t-2)\) ise yalnız \([2,4]\)'te sıfırdan farklı olduğundan iki üçgen üst üste binmez! \([0,2]\)'de tepe noktası \((1, +2)\) olan pozitif üçgen, \([2,4]\)'te ise dip noktası \((3, -2)\) olan ters çevrilmiş negatif üçgen oluşur.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hiç integral almadan, yalnızca LTI tanımıyla \(s_2(t)\)'nin sistem yanıtını birebir çıkardık.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — \(s_3(t)\)'yi \(s_1(t)\) Cinsinden Parçala ve \(g_3(t)\)'yi Bul</div>
      <p>\(s_3(t)\) grafiğine bakalım: \([-1, 0)\)'da yükseklik \(1\), \([0, 1)\)'da yükseklik \(2\), \([1, 2]\)'de yükseklik \(1\)! Bunu genişliği \(2\) olan iki \(s_1\) bloğuyla nasıl kurarız?</p>
      <ul>
        <li>\(s_1(t + 1)\): \(s_1(t)\)'yi \(1\) birim sola kaydır \(\implies\) \([-1, 1]\) aralığında yükseklik \(+1\).</li>
        <li>\(s_1(t)\): \([0, 2]\) aralığında yükseklik \(+1\).</li>
        <li>İkisini toplayınca: \([-1,0)\)'da \(1+0=1\), \([0,1]\)'de \(1+1=2\), \((1,2]\)'de \(0+1=1\) — tam olarak \(s_3(t)\)!</li>
      </ul>
      \[ s_3(t) = s_1(t + 1) + s_1(t) \]
      <p>Yine LTI (zamanla değişmezlik + doğrusallık) özelliğini uygularız:</p>
      \[ \boxed{g_3(t) = g_1(t + 1) + g_1(t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikkat: \(s_3(t)\) toplam alanı \(1\cdot 1 + 1\cdot 2 + 1\cdot 1 = 4\) birimdir; iki adet \(s_1\) bloğunun alanları toplamı da \(2 + 2 = 4\) birimdir. Blok genişliği \(2\) olduğu için \(1\) birim üst üste bindirerek ortadaki \(+2\) basamağını tam tutturduk!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — Bonus Grafik Analizi: \(g_3(t) = g_1(t+1) + g_1(t)\) Neden Mükemmel Bir Yamuktur?</div>
      <p>İki üçgen \([0, 1]\) aralığında üst üste biner! Her aralıktaki denklemi yazıp toplayalım:</p>
      <ul>
        <li><strong>\(-1 \le t \le 0\):</strong> Yalnız \(g_1(t+1)\) aktiftir (eğim \(+2\)): \(g_3(t) = 2t + 2\) (sıfırdan \(2\)'ye çıkar).</li>
        <li><strong>\(0 \le t \le 1\):</strong> \(g_1(t+1) = 2 - 2t\) (eğim \(-2\)) ile \(g_1(t) = 2t\) (eğim \(+2\)) toplanır:
          \[ g_3(t) = (2 - 2t) + 2t = 2 \quad (\text{sabit düz tepe!}) \]
        </li>
        <li><strong>\(1 \le t \le 2\):</strong> Yalnız \(g_1(t)\) aktiftir (eğim \(-2\)): \(g_3(t) = 4 - 2t\) (\(2\)'den sıfıra iner).</li>
      </ul>
      <p>İniş eğimi \(-2\) ile çıkış eğimi \(+2\) birbirini tam götürdüğü için \(g_3(t)\), \([-1, 2]\) üzerinde yüksekliği \(2\) olan kusursuz bir <strong>yamuk</strong> (<span class="de-term" data-tr="Yamuk — iki kenarı paralel dörtgen şeklindeki sinyal.">Trapez</span>) oluşturur!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Resmi çözümde sadece \(g_3(t) = g_1(t+1) + g_1(t)\) formülü verilir; ancak sınavda grafiği çizmen istenirse iki üçgenin ortadaki \([0,1]\) bölgesinde düz tepe yaptığını gözünle görmek büyük hız kazandırır.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 860 390" width="860" height="390" role="img" aria-label="Aufgabe 1.4 s1, s2, s3 girişleri ve LTI çıkışları g1, g2, g3">
      <defs>
        <marker id="k1-4-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
        <marker id="k1-4-lti" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cyan)" />
        </marker>
      </defs>

      <!-- Frames -->
      <rect x="10" y="8" width="266" height="168" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="297" y="8" width="266" height="168" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="584" y="8" width="266" height="168" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="10" y="214" width="266" height="168" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="297" y="214" width="266" height="168" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="584" y="214" width="266" height="168" rx="10" fill="var(--surface)" stroke="var(--border)" />

      <!-- LTI vertical connectors -->
      <line x1="143" y1="176" x2="143" y2="210" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#k1-4-lti)" />
      <text x="154" y="198" font-size="11" font-weight="800" fill="var(--accent-cyan)">LTI</text>
      <line x1="430" y1="176" x2="430" y2="210" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#k1-4-lti)" />
      <text x="441" y="198" font-size="11" font-weight="800" fill="var(--accent-cyan)">LTI</text>
      <line x1="717" y1="176" x2="717" y2="210" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#k1-4-lti)" />
      <text x="728" y="198" font-size="11" font-weight="800" fill="var(--accent-cyan)">LTI</text>

      <!-- Top 1: s1(t) -->
      <text x="143" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Verilen Giriş: s₁(t)</text>
      <line x1="26" y1="132" x2="262" y2="132" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <line x1="74" y1="164" x2="74" y2="44" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <text x="258" y="147" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="36" y="147" text-anchor="middle" font-size="10" fill="var(--text)">−1</text>
      <text x="112" y="147" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="150" y="147" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="188" y="147" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="226" y="147" text-anchor="middle" font-size="10" fill="var(--text)">4</text>
      <text x="67" y="104" text-anchor="end" font-size="10" fill="var(--text)">1</text>
      <text x="67" y="72" text-anchor="end" font-size="10" fill="var(--text)">2</text>
      <polyline points="32,132 74,132 74,100 150,100 150,132 248,132" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />

      <!-- Top 2: s2(t) -->
      <text x="430" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">s₂(t) = s₁(t) − s₁(t − 2)</text>
      <line x1="313" y1="132" x2="549" y2="132" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <line x1="361" y1="170" x2="361" y2="44" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <text x="545" y="147" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="399" y="147" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="437" y="126" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="475" y="126" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="513" y="126" text-anchor="middle" font-size="10" fill="var(--text)">4</text>
      <text x="354" y="104" text-anchor="end" font-size="10" fill="var(--text)">1</text>
      <text x="354" y="167" text-anchor="end" font-size="10" fill="var(--text)">−1</text>
      <polyline points="320,132 361,132 361,100 437,100 437,164 513,164 513,132 538,132" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />

      <!-- Top 3: s3(t) -->
      <text x="717" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">s₃(t) = s₁(t + 1) + s₁(t)</text>
      <line x1="600" y1="132" x2="836" y2="132" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <line x1="654" y1="164" x2="654" y2="44" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <text x="832" y="147" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="616" y="147" text-anchor="middle" font-size="10" fill="var(--text)">−1</text>
      <text x="692" y="147" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="730" y="147" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="768" y="147" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="647" y="104" text-anchor="end" font-size="10" fill="var(--text)">1</text>
      <text x="647" y="72" text-anchor="end" font-size="10" fill="var(--text)">2</text>
      <polyline points="604,132 616,132 616,100 654,100 654,68 692,68 692,100 730,100 730,132 820,132" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />

      <!-- Bottom 1: g1(t) -->
      <text x="143" y="234" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">Verilen Çıkış: g₁(t)</text>
      <line x1="26" y1="312" x2="262" y2="312" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <line x1="74" y1="372" x2="74" y2="244" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <text x="258" y="327" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="112" y="327" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="150" y="327" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="188" y="327" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="67" y="260" text-anchor="end" font-size="10" fill="var(--text)">2</text>
      <text x="67" y="288" text-anchor="end" font-size="10" fill="var(--text)">1</text>
      <polyline points="32,312 74,312 112,256 150,312 248,312" fill="none" stroke="var(--accent-green)" stroke-width="2.5" stroke-linejoin="round" />

      <!-- Bottom 2: g2(t) -->
      <text x="430" y="234" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">g₂(t) = g₁(t) − g₁(t − 2)</text>
      <line x1="313" y1="312" x2="549" y2="312" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <line x1="361" y1="376" x2="361" y2="244" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <text x="545" y="327" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="399" y="327" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="437" y="305" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="475" y="305" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="513" y="305" text-anchor="middle" font-size="10" fill="var(--text)">4</text>
      <text x="354" y="260" text-anchor="end" font-size="10" fill="var(--text)">2</text>
      <text x="354" y="370" text-anchor="end" font-size="10" fill="var(--text)">−2</text>
      <polyline points="320,312 361,312 399,256 437,312 475,368 513,312 538,312" fill="none" stroke="var(--accent-green)" stroke-width="2.5" stroke-linejoin="round" />

      <!-- Bottom 3: g3(t) trapezoid -->
      <text x="717" y="234" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">g₃(t) = g₁(t + 1) + g₁(t) (Yamuk!)</text>
      <line x1="600" y1="312" x2="836" y2="312" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <line x1="654" y1="372" x2="654" y2="244" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-4-ax)" />
      <text x="832" y="327" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="616" y="327" text-anchor="middle" font-size="10" fill="var(--text)">−1</text>
      <text x="692" y="327" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="730" y="327" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="647" y="260" text-anchor="end" font-size="10" fill="var(--text)">2</text>
      <!-- Dashed components -->
      <polyline points="616,312 654,256 692,312" fill="none" stroke="var(--accent-amber)" stroke-width="1.5" stroke-dasharray="4,3" />
      <polyline points="654,312 692,256 730,312" fill="none" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-dasharray="4,3" />
      <!-- Solid trapezoid sum -->
      <polyline points="604,312 616,312 654,256 692,256 730,312 820,312" fill="none" stroke="var(--accent-green)" stroke-width="2.7" stroke-linejoin="round" />
    </svg>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Alan Korunumu Kontrolü)</div>
    <p>LTI sistemde giriş alanıyla çıkış alanı arasında sabit bir oran vardır: \(\text{Alan}(s_1)=2\), \(\text{Alan}(g_1) = \frac{1}{2}\cdot 2\cdot 2 = 2\) (oran \(1\)). Kontrol edelim: <strong>\(s_2\)</strong> için toplam alan \(2 - 2 = 0\), \(g_2\) için alan \(2 - 2 = 0\) ✓! <strong>\(s_3\)</strong> için toplam alan \(4\), \(g_3\) yamuğunun alanı ise \(\frac{\text{alt}+\text{üst}}{2}\cdot h = \frac{3 + 1}{2}\cdot 2 = 4\) ✓! Mükemmel uyum!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.5 ==================== -->
<article class="aufgabe-card" id="k1-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.5 — Diferansiyel Denklemli Sistemin Doğrusallık ve Zamanla Değişmezlik Testi</div>
    <span class="page-ref">Aufgabe S. 2 (PDF s. 8) • Lösung S. 24 (PDF s. 30)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Gegeben ist ein System, welches durch folgende Differentialgleichung beschrieben wird:</em></p>
    \[ g(t) = t^2\,\frac{\mathrm{d}^2 s(t)}{\mathrm{d}t^2} + t\,\frac{\mathrm{d}s(t)}{\mathrm{d}t}. \]
    <p><em>Ist es linear und/oder zeitinvariant?</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Yukarıdaki diferansiyel denklemle tanımlanan sistem doğrusal (<span class="de-term" data-tr="Doğrusal — süperpozisyon ilkesini sağlayan sistem.">linear</span>) ve/veya zamanla değişmez (<span class="de-term" data-tr="Zamanla değişmez — giriş gecikince çıkışın da yalnızca aynı miktarda geciktiği sistem.">zeitinvariant</span>) midir?</p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Doğrusallık (Linearität) Testi</div>
      <p>Sistemin dönüşüm kuralını \(\operatorname{Tr}\{s(t)\} = t^2\frac{\mathrm{d}^2 s(t)}{\mathrm{d}t^2} + t\frac{\mathrm{d}s(t)}{\mathrm{d}t}\) şeklinde yazalım. Şimdi girişe, keyfî sabit \(a_i\) katsayılarıyla çarpılmış \(s_i(t)\) sinyallerinin doğrusal kombinasyonunu \(s(t) = \sum_i a_i s_i(t)\) verelim:</p>
      \[ \begin{aligned} \operatorname{Tr}\!\left\{\sum_i a_i s_i(t)\right\} &= t^2\,\frac{\mathrm{d}^2}{\mathrm{d}t^2}\!\left(\sum_i a_i s_i(t)\right) + t\,\frac{\mathrm{d}}{\mathrm{d}t}\!\left(\sum_i a_i s_i(t)\right) \\ &= t^2 \sum_i a_i \frac{\mathrm{d}^2 s_i(t)}{\mathrm{d}t^2} + t \sum_i a_i \frac{\mathrm{d}s_i(t)}{\mathrm{d}t} \\ &= \sum_i a_i \left[t^2\,\frac{\mathrm{d}^2 s_i(t)}{\mathrm{d}t^2} + t\,\frac{\mathrm{d}s_i(t)}{\mathrm{d}t}\right] \\ &= \sum_i a_i g_i(t) \end{aligned} \]
      <p>Süperpozisyon koşulu tam olarak sağlandı \(\implies\) sistem <strong>DOĞRUSALDIR (linear)</strong>!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Türev alma işlemi doğrusal bir operatördür (toplamın türevi türevlerin toplamına, sabit çarpanın türevi de sabit çarpı türeve eşittir). \(t^2\) ve \(t\) ifadeleri giriş sinyali \(s(t)\)'ye değil yalnızca zamana bağlı olduğu için parantez dışına aynen dağılır; dolayısıyla doğrusallığı asla bozmaz!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — Zamanla Değişmezlik (Zeitinvarianz) Testi</div>
      <p><strong>Testin 1. kolu — Önce girişi \(t_0\) geciktir, sonra sisteme sok:</strong> Yeni giriş \(\tilde{s}(t) = s(t - t_0)\) olsun. Zincir kuralıyla \(\frac{\mathrm{d}}{\mathrm{d}t}s(t-t_0) = s'(t-t_0)\cdot\frac{\mathrm{d}(t-t_0)}{\mathrm{d}t} = s'(t-t_0)\cdot 1\) olduğundan:</p>
      \[ \operatorname{Tr}\{s(t - t_0)\} = t^2\,\frac{\mathrm{d}^2 s(t - t_0)}{\mathrm{d}t^2} + t\,\frac{\mathrm{d}s(t - t_0)}{\mathrm{d}t} \]
      <p><strong>Testin 2. kolu — Önce çıkışı bul \(g(t)\), sonra tüm \(t\)'lerin yerine \(t - t_0\) yaz:</strong></p>
      \[ g(t - t_0) = (t - t_0)^2\,\frac{\mathrm{d}^2 s(t - t_0)}{\mathrm{d}t^2} + (t - t_0)\,\frac{\mathrm{d}s(t - t_0)}{\mathrm{d}t} \]
      <p>İki ifadeyi karşılaştıralım: \(t_0 \neq 0\) için \(t^2 \neq (t - t_0)^2\) ve \(t \neq t - t_0\) olduğundan:</p>
      \[ \operatorname{Tr}\{s(t - t_0)\} \neq g(t - t_0) \]
      <p>Dolayısıyla sistem <strong>ZAMANLA DEĞİŞMEZ DEĞİLDİR (nicht zeitinvariant / zeitvariant)</strong>!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Katsayılar (\(t^2\) ve \(t\)) saate göre değişiyor: aynı sinyali sabah saat 1'de vermekle saat 5'te vermek farklı kazançla çarpılıyor. Bu yüzden sistem zamanla değişir (LTI değildir).</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — Nihai Karar</div>
      \[ \boxed{\text{Das System ist linear und nicht zeitinvariant (doğrusal, ama zamanla değişmez değil).}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sorunun iki ayrı sorusuna da ("linear?" \(\to\) Evet, "zeitinvariant?" \(\to\) Hayır) tek ve net bir sonuç cümlesiyle yanıt verdik.</div>
    </div>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (En Sık Düşülen Tuzak):</strong> Öğrenciler \(t^2\) karesini görünce refleksle "karesel ifade var, doğrusal değil!" diyerek puan kaybeder. Oysa doğrusallık \(t\)'ye göre değil <strong>giriş sinyali \(s(t)\)'ye göre</strong> tanımlanır! \(t^2\cdot s''(t)\) ifadesi \(s\)'ye göre 1. dereceden (doğrusal), ama zamana açıkça bağlı olduğu için <em>zamanla değişendir</em>.
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Somut Karşı Örnek Testi)</div>
    <p>\(s(t) = t\) ve gecikme \(t_0 = 1\) seçelim. Önce çıkış: \(s'(t) = 1,\; s''(t) = 0 \implies g(t) = t^2\cdot 0 + t\cdot 1 = t\). Çıkışı kaydırırsak: \(g(t - 1) = t - 1\). Şimdi önce girişi kaydırıp sisteme sokalım: \(\tilde{s}(t) = s(t - 1) = t - 1 \implies \tilde{s}'(t) = 1,\; \tilde{s}''(t) = 0 \implies \operatorname{Tr}\{\tilde{s}\} = t^2\cdot 0 + t\cdot 1 = t\). Açıkça \(t \neq t - 1\) ✓ — zamanla değişmez olmadığı tek satırda ispatlandı!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.9 ==================== -->
<article class="aufgabe-card" id="k1-9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.9 — Limit Tanımıyla Dirac Ölçekleme İspatı: \(\delta(2t) = \frac{1}{2}\delta(t)\)</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 26 (PDF s. 32)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Zeigen Sie unter Verwendung des Grenzüberganges \(\delta(t) = \lim_{T_0 \to 0} \frac{1}{T_0}\operatorname{rect}\!\left(\frac{t}{T_0}\right)\), dass \(\delta(2t) = \frac{1}{2}\delta(t)\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(\delta(t) = \lim_{T_0 \to 0} \frac{1}{T_0}\operatorname{rect}\!\left(\frac{t}{T_0}\right)\) limit (<span class="de-term" data-tr="Limit geçişi — bir parametreyi sınıra yaklaştırarak elde edilen tanım.">Grenzübergang</span>) tanımını kullanarak \(\delta(2t) = \frac{1}{2}\delta(t)\) eşitliğini gösteriniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Sıfırdan Sezgi: Neden \(\delta(2t)\) Yarıya İner?</div>
      <p>\(\frac{1}{T_0}\operatorname{rect}\!\left(\frac{t}{T_0}\right)\) darbesi taban genişliği \(T_0\), yüksekliği \(\frac{1}{T_0}\) olan bir dikdörtgendir; alanı daima \(T_0 \cdot \frac{1}{T_0} = 1\)'dir. Şimdi zaman eksenini \(2\) kat sıkıştırıp \(t\) yerine \(2t\) yazarsak, dikdörtgenin yüksekliği hâlâ \(\frac{1}{T_0}\) kalır ama genişliği <strong>yarıya</strong> (\(\frac{T_0}{2}\)) düşer! Dolayısıyla alanı \(\frac{T_0}{2}\cdot\frac{1}{T_0} = \frac{1}{2}\) olur — bu da yarım ağırlıklı Dirac, yani \(\frac{1}{2}\delta(t)\) demektir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Formülü manipüle etmeye başlamadan önce fiziksel resmi kurduk: Dirac dürtüsünü belirleyen tek şey konum (\(t=0\)) ve <strong>alandır</strong>; zamanı \(2\) kat daraltmak alanı tam yarıya indirir.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — Limit Tanımında \(t\) Yerine \(2t\) Yerleştir</div>
      <p>Verilen \(\delta(t)\) tanımında tüm \(t\) harflerinin yerine \(2t\) yazalım:</p>
      \[ \delta(2t) = \lim_{T_0 \to 0}\left[\frac{1}{T_0}\operatorname{rect}\!\left(\frac{2t}{T_0}\right)\right] \]
      <p>Dikkat: \(\operatorname{rect}\) içindeki kesir \(\frac{2t}{T_0} = \frac{t}{T_0/2}\) şeklindedir. Dışarıdaki katsayıyı da \(\frac{1}{T_0/2} = \frac{2}{T_0}\) hâline getirmek için ifadeyi \(1 = \frac{1}{2}\cdot 2\) ile çarpıp \(\frac{1}{2}\) sabitini limitin dışına alalım:</p>
      \[ \delta(2t) = \frac{1}{2}\lim_{T_0 \to 0}\left[\frac{2}{T_0}\operatorname{rect}\!\left(\frac{2t}{T_0}\right)\right] \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Amacımız parantez içindeki \(\operatorname{rect}\!\left(\frac{t}{\text{yeni genişlik}}\right)\) paydası ile önündeki \(\frac{1}{\text{yeni genişlik}}\) çarpanını eşitlemekti; \(\frac{1}{2}\cdot 2 = 1\) çarpması ifadenin değerini değiştirmeden bunu sağladı.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — Değişken Değiştirme (\(T = \frac{T_0}{2}\)) ve Sonuç</div>
      <p>Yeni parametre olarak \(T = \frac{T_0}{2}\) tanımlayalım. Bu durumda \(T_0 = 2T\) ve \(\frac{2}{T_0} = \frac{1}{T}\) olur. Ayrıca \(T_0 \to 0\) iken \(2T \to 0 \iff T \to 0\) olduğundan limit doğrudan \(\delta(t)\) tanımına dönüşür:</p>
      \[ \delta(2t) = \frac{1}{2}\lim_{2T \to 0}\left[\frac{1}{T}\operatorname{rect}\!\left(\frac{t}{T}\right)\right] = \frac{1}{2}\lim_{T \to 0}\left[\frac{1}{T}\operatorname{rect}\!\left(\frac{t}{T}\right)\right] = \boxed{\frac{1}{2}\delta(t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Değişken değiştirmeyle limitin içi birebir soruda verilen orijinal \(\delta(t)\) tanımına indirgendi ve ispat hiçbir adım atlanmadan tamamlandı.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — Genel Sınav Kuralı: \(\delta(a t) = \frac{1}{|a|}\delta(t)\) (\(a \neq 0\))</div>
      <p>Aynı kanıt herhangi bir \(a \neq 0\) için yapıldığında (\(\operatorname{rect}(-u) = \operatorname{rect}(u)\) çift fonksiyon olduğu için negatif \(a\)'da işaret yutulur ve mutlak değer \(|a|\) gelir):</p>
      \[ \delta(a t) = \frac{1}{|a|}\delta(t) \qquad (a \in \mathbb{R} \setminus \{0\}) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınavda \(\delta(-3t)\) veya \(\delta(t/4)\) sorulduğunda eksi işaret koyma tuzağına düşmemen için genel kuralı mutlak değerle birlikte sabitledik: \(\delta(-3t) = \frac{1}{3}\delta(t)\), \(\delta(t/4) = 4\delta(t)\).</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (İntegral ile Doğrulama)</div>
    <p>\(u = 2t \implies \mathrm{d}t = \frac{1}{2}\mathrm{d}u\) dönüşümüyle \(\int_{-\infty}^{\infty}\delta(2t)\,\mathrm{d}t = \int_{-\infty}^{\infty}\delta(u)\,\frac{\mathrm{d}u}{2} = \frac{1}{2}\cdot 1 = \frac{1}{2}\) çıkar; sağ tarafın integrali de \(\int_{-\infty}^{\infty}\frac{1}{2}\delta(t)\,\mathrm{d}t = \frac{1}{2}\) olduğu için eşitlik %100 doğrulanır ✓.</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.11 ==================== -->
<article class="aufgabe-card" id="k1-11">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.11 — Giriş/Çıkış İntegralinden Dürtü Yanıtı \(h(t)\) Bulma &amp; Dikdörtgen Darbe Yanıtı (a–b)</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 27 (PDF s. 33)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Ein LTI-System wird durch das folgende Eingangs-/Ausgangsverhalten</em></p>
    \[ g(t) = \int_{-\infty}^{t} e^{-(t-\tau)} s(\tau - 2)\,\mathrm{d}\tau \]
    <p><em>beschrieben. a) Wie lautet die Impulsantwort \(h(t)\) des Systems? b) Ermitteln Sie das Ausgangssignal, wenn das gegebene Rechteck-Eingangssignal \(s(t)\) (\(-1 \le t \le 2\), yükseklik \(1\)) eingespeist wird.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Yukarıdaki giriş/çıkış integral ilişkisiyle tanımlanan bir LTI sistemin (a) dürtü yanıtı \(h(t)\)'yi bulunuz, (b) \(-1 \le t \le 2\) aralığında yüksekliği \(1\) olan dikdörtgen darbe \(s(t)\) uygulandığında çıkış sinyali \(g(t)\)'yi hesaplayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — a) Şıkkı: İntegrali Standart Konvolüsyon Formuna Çevir</div>
      <p>Bir LTI sistemin genel giriş–çıkış ilişkisi \(g(t) = (s * h)(t) = \int_{-\infty}^{\infty} s(\tau)\,h(t-\tau)\,\mathrm{d}\tau\) biçimindedir. Elimizdeki integralin üst sınırı \(\infty\) değil \(t\)'dir! Üst sınırı \(\infty\) yapmanın standart yolu \(\tau \le t \iff t - \tau \ge 0\) koşulunu sağlayan \(\varepsilon(t - \tau)\) birim basamak fonksiyonunu içeri eklemektir:</p>
      \[ g(t) = \int_{-\infty}^{t} s(\tau - 2)\,e^{-(t-\tau)}\,\mathrm{d}\tau = \int_{-\infty}^{\infty} s(\tau - 2)\,\varepsilon(t - \tau)\,e^{-(t-\tau)}\,\mathrm{d}\tau \]
      <p>Bu integral, \(s(t - 2)\) sinyali ile \(\varepsilon(t)e^{-t}\) fonksiyonunun konvolüsyonudur:</p>
      \[ g(t) = s(t - 2) * \left[\varepsilon(t)\,e^{-t}\right] \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\tau &gt; t\) olduğunda \(t - \tau &lt; 0 \implies \varepsilon(t-\tau) = 0\) olduğu için üst sınırı \(+\infty\)'a genişletmek integralin değerini hiç değiştirmedi, ama standart konvolüsyon yapısını açığa çıkardı.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — a) Şıkkı: Kaydırmayı \(s(t)\)'den Ayırıp \(h(t)\)'yi Oku</div>
      <p>Herhangi bir sinyalin \(2\) birim sağa kaydırılmışı \(s(t - 2) = s(t) * \delta(t - 2)\) biçiminde yazılabilir. Konvolüsyonun birleşme (<span class="de-term" data-tr="Birleşme özelliği — parantezlerin yerini değiştirebilme: (a*b)*c = a*(b*c).">Assoziativität</span>) ve değişme (<span class="de-term" data-tr="Değişme özelliği — sıralamayı değiştirebilme: a*b = b*a.">Kommutativität</span>) özellikleriyle \(\delta(t - 2)\) çarpanını diğer tarafa gruplayalım:</p>
      \[ g(t) = s(t) * \underbrace{\left[\varepsilon(t)\,e^{-t}\right] * \delta(t - 2)}_{=\,h(t)} \]
      <p>Sonuçta dürtü yanıtı:</p>
      \[ \boxed{h(t) = \left[\varepsilon(t)\,e^{-t}\right] * \delta(t - 2) = e^{-(t - 2)}\,\varepsilon(t - 2)} \]
      <p><em>Hızlı Doğrulama (Doğrudan \(s(t) = \delta(t)\) Koyma):</em> İntegralde \(s(\tau-2) = \delta(\tau-2)\) koyarsak, \(\tau = 2\) noktası integral aralığı \((-\infty, t]\) içine ancak \(t \ge 2\) iken girer ve \(e^{-(t-\tau)}|_{\tau=2} = e^{-(t-2)}\) değerini çeker: \(h(t) = e^{-(t-2)}\varepsilon(t-2)\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sistem hem \(2\) saniyelik saf gecikme (\(\delta(t-2)\)) hem de 1. dereceden üstel sönümleme (\(e^{-t}\varepsilon(t)\)) içeriyor. \(t &lt; 0\) için \(h(t) = 0\) olduğundan sistem <strong>nedenseldir (<span class="de-term" data-tr="Nedensel sistem — çıkışı gelecekteki girişlere bağlı olmayan (t&lt;0 için h(t)=0 olan) sistem.">kausal</span>)</strong>!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — b) Şıkkı: Verilen Dikdörtgen Giriş \(s(t)\)'yi ve \(s(\tau - 2)\)'yi Yaz</div>
      <p>Grafikteki \(s(t)\) sinyali \([-1, 2]\) aralığında yüksekliği \(1\) olan bir dikdörtgendir. Genişliği \(2 - (-1) = 3\), orta noktası \(\frac{-1 + 2}{2} = \frac{1}{2}\) olduğundan:</p>
      \[ s(t) = \operatorname{rect}\!\left(\frac{t - \frac{1}{2}}{3}\right) = \operatorname{rect}\!\left(\frac{t}{3}\right) * \delta\!\left(t - \frac{1}{2}\right) \]
      <p>Şimdi bunu doğrudan verilen giriş/çıkış integraline yerleştirelim! Önce \(s(\tau - 2)\)'nin nerede \(1\) olduğuna bakalım:</p>
      \[ -1 \le \tau - 2 \le 2 \iff -1 + 2 \le \tau \le 2 + 2 \iff 1 \le \tau \le 4 \]
      <p>Yani \(s(\tau - 2)\) yalnızca \(\tau \in [1, 4]\) aralığında \(1\), diğer her yerde \(0\)'dır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Resmi çözümde önce \(\operatorname{rect}(t/3)*\delta(t-1/2)*[\varepsilon(t)e^{-t}]*\delta(t-2)\) yazılır; biz aynı hesabı hem kaydırmayla hem de doğrudan integral sınırlarıyla satır satır yapacağız ki hiçbir sınır noktası gizli kalmasın.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — b) Şıkkı: Üç Zaman Bölgesinde İntegrali Satır Satır Hesapla</div>
      <p>İntegralimiz \(g(t) = \int_{-\infty}^{t} e^{-(t-\tau)} s(\tau - 2)\,\mathrm{d}\tau\) ve \(s(\tau - 2) = 1 \iff 1 \le \tau \le 4\). Üst sınır \(t\)'nin konumuna göre 3 bölge oluşur:</p>
      <ul>
        <li><strong>1. Bölge (\(t &lt; 1\)):</strong> İntegral bölgesi \((-\infty, t]\), \([1, 4]\) aralığına hiç ulaşmaz \(\implies g(t) = 0\).</li>
        <li><strong>2. Bölge (\(1 \le t \le 4\)):</strong> İntegral yalnız \(\tau \in [1, t]\) aralığında sıfırdan farklıdır (\(e^{-(t-\tau)} = e^{-t}e^{\tau}\), \(e^{-t}\) \(\tau\)'ya bağlı olmadığı için integral dışına çıkar):
          \[ g(t) = \int_{1}^{t} e^{-t}e^{\tau}\,\mathrm{d}\tau = e^{-t}\left[e^{\tau}\right]_{1}^{t} = e^{-t}\left(e^{t} - e^{1}\right) = e^{-t}e^{t} - e^{-t}e^{1} = 1 - e^{-(t - 1)} \]
        </li>
        <li><strong>3. Bölge (\(t &gt; 4\)):</strong> Üst sınır \(t &gt; 4\) olduğundan \([1, 4]\) aralığının tamamı entegre edilir:
          \[ g(t) = \int_{1}^{4} e^{-t}e^{\tau}\,\mathrm{d}\tau = e^{-t}\left[e^{\tau}\right]_{1}^{4} = e^{-t}\left(e^{4} - e^{1}\right) = e^{-t}\cdot e^{1}\left(e^{3} - 1\right) = \left(e^{3} - 1\right)e^{-(t - 1)} \]
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(e^{4} - e^{1}\) ifadesini \(e^{1}(e^{3} - 1)\) ortak parantezine alıp \(e^{-t}\cdot e^{1} = e^{-(t-1)}\) yazdık ki hem 2. hem 3. bölgenin ortak gecikmesi \((t - 1)\) açıkça görünsün!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 5 — b) Şıkkı: Resmi Çözümdeki Gösterimle Eşleştirme</div>
      <p>Bulduğumuz parçalı kapalı form, resmi KGÜ çözümündeki Dirac kaydırmalı gösterimle birebir aynıdır:</p>
      \[ \boxed{g(t) = \begin{cases} 0 & t < 1 \\ 1 - e^{-(t - 1)} = \left[1 - e^{-t}\right] * \delta(t - 1) & 1 \le t \le 4 \\ \left(e^{3} - 1\right)e^{-(t - 1)} = \left[e^{3} - 1\right]e^{-t} * \delta(t - 1) & t > 4 \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki gösterimin tamamen eşdeğer olduğunu gördük: \(f(t)*\delta(t-1) = f(t-1)\). Sınavda açık fonksiyon formunu (\(1 - e^{-(t-1)}\) ve \((e^3-1)e^{-(t-1)}\)) yazmak hem daha okunaklı hem doğrudan çizime hazırdır!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 860 218" width="860" height="218" role="img" aria-label="Aufgabe 1.11 giriş s(t), dürtü yanıtı h(t) ve çıkış g(t)">
      <defs>
        <marker id="k1-11-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
      </defs>

      <!-- 3 panels -->
      <rect x="8" y="8" width="268" height="202" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="296" y="8" width="268" height="202" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="584" y="8" width="268" height="202" rx="10" fill="var(--surface)" stroke="var(--border)" />

      <!-- Panel 1: s(t) -->
      <text x="142" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Giriş: s(t) on [−1, 2]</text>
      <line x1="24" y1="165" x2="262" y2="165" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-11-ax)" />
      <line x1="100" y1="190" x2="100" y2="44" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-11-ax)" />
      <text x="258" y="181" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="58" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="142" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="184" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
      <text x="92" y="74" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <polyline points="30,165 58,165 58,70 184,70 184,165 246,165" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />

      <!-- Panel 2: h(t) = e^{-(t-2)} eps(t-2) -->
      <text x="430" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Dürtü Yanıtı: h(t) = e^−(t−2)·ε(t−2)</text>
      <line x1="312" y1="165" x2="550" y2="165" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-11-ax)" />
      <line x1="340" y1="190" x2="340" y2="44" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-11-ax)" />
      <text x="546" y="181" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="372" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">2</text>
      <text x="436" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">3</text>
      <text x="468" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">4</text>
      <text x="500" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">5</text>
      <text x="333" y="74" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <line x1="340" y1="70" x2="404" y2="70" stroke="var(--border)" stroke-dasharray="3,3" />
      <polyline points="318,165 404,165 404,70 420,107.3 436,130.0 452,143.8 468,152.1 484,157.2 500,160.3 532,163.3" fill="none" stroke="var(--accent-cyan)" stroke-width="2.5" />

      <!-- Panel 3: g(t) -->
      <text x="718" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">Çıkış: g(t) = s(t) * h(t)</text>
      <line x1="600" y1="165" x2="838" y2="165" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-11-ax)" />
      <line x1="620" y1="190" x2="620" y2="44" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-11-ax)" />
      <text x="834" y="181" text-anchor="end" font-size="11" fill="var(--text)">t</text>
      <text x="648" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">1</text>
      <text x="676" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
      <text x="704" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">3</text>
      <text x="732" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">4</text>
      <text x="760" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">5</text>
      <text x="788" y="181" text-anchor="middle" font-size="10.5" fill="var(--text)">6</text>
      <text x="613" y="74" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <line x1="620" y1="70" x2="825" y2="70" stroke="var(--border)" stroke-dasharray="3,3" />
      <line x1="732" y1="74.7" x2="732" y2="165" stroke="var(--accent-amber)" stroke-dasharray="3,3" />
      <polyline points="604,165 648,165 662,127.6 676,105.0 690,91.2 704,82.9 718,77.8 732,74.7 746,110.2 760,131.8 774,144.8 788,152.8 816,160.5" fill="none" stroke="var(--accent-green)" stroke-width="2.6" />
      <circle cx="732" cy="74.7" r="3.5" fill="var(--accent-amber)" />
      <text x="740" y="65" font-size="10" font-weight="800" fill="var(--accent-amber)">1−e^−3 ≈ 0,95</text>
    </svg>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Süreklilik &amp; Başlangıç Anı Kontrolü)</div>
    <p><strong>1) Başlangıç zamanı:</strong> Giriş \(t=-1\)'de başlıyor, sistemin saf gecikmesi \(+2\) saniye olduğuna göre çıkış tam \(t = -1 + 2 = 1\) anında başlamalı — formülümüzde \(g(1) = 1 - e^0 = 0\) ✓!<br />
    <strong>2) \(t = 4\) köşe sürekliliği:</strong> Soldan \(1 - e^{-(4-1)} = 1 - e^{-3}\); sağdan \((e^3 - 1)e^{-(4-1)} = (e^3 - 1)e^{-3} = 1 - e^{-3} \approx 0{,}9502\) ✓! Sıçrama yok!<br />
    <strong>3) Uzun süre davranışı:</strong> \(t \to \infty\) iken \((e^3-1)e^{-(t-1)} \to 0\) (enerji sönümlenir) ✓.</p>
  </div>
</article>

<!-- ==================== PRATİK KT-3 ==================== -->
<div class="practice-card" id="pk-3">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma — KT-3 (LTI Testi, Negatif Dirac Ölçekleme &amp; Nedensel Olmayan \(h(t)\))</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <ol>
    <li>\(g(t) = \cos(t)\cdot s(t) + 2\,\frac{\mathrm{d}s(t)}{\mathrm{d}t}\) sisteminin doğrusal (linear) ve/veya zamanla değişmez (zeitinvariant) olup olmadığını test ediniz.</li>
    <li>\(\delta(t) = \lim_{T_0\to 0}\frac{1}{T_0}\operatorname{rect}\!\left(\frac{t}{T_0}\right)\) tanımını kullanarak \(\delta(-3t) = \frac{1}{3}\delta(t)\) olduğunu gösteriniz.</li>
    <li>\(g(t) = \int_{-\infty}^{t} 2\,e^{-3(t-\tau)}\,s(\tau + 1)\,\mathrm{d}\tau\) LTI sisteminin dürtü yanıtı \(h(t)\)'yi bulunuz ve sistemin nedensel (<span class="de-term" data-tr="Nedensel — t&lt;0 için h(t)=0 sağlayan sistem.">kausal</span>) olup olmadığına karar veriniz.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Formül &amp; Ara Kontrol</button>
    <button type="button" class="hint-btn" data-hint="3">🔓 İpucu 3: Adım Adım Tam Çözümü Göster</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>(1)'de \(\cos(t)\) çarpanı zamana bağlıdır, \(s(t)\)'ye değil! (2)'de \(\operatorname{rect}(-u) = \operatorname{rect}(u)\) çift fonksiyon özelliğini kullanmayı unutma (eksi işareti dışarı çıkmaz!). (3)'te üst sınırı \(\varepsilon(t-\tau)\) ile \(\infty\)'a çıkar ve \(s(\tau+1) = s(\tau)*\delta(\tau+1)\) ilişkisini kullan.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p><strong>Ara kontrol:</strong> (1) Doğrusal ama zamanla değişmez değil. (2) Sonuç \(-\frac{1}{3}\delta(t)\) değil <strong>\(+\frac{1}{3}\delta(t)\)</strong> çıkmalı! (3) \(h(t)\) ifadesi \(t = -1\) anında başlamalı, yani \(t \in [-1, 0)\) bölgesinde sıfırdan farklı olmalı.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p><strong>1) Tam Çözüm:</strong></p>
    <ul>
      <li><em>Doğrusallık:</em> \(\operatorname{Tr}\{\sum_i a_i s_i(t)\} = \cos(t)\sum_i a_i s_i(t) + 2\sum_i a_i s_i'(t) = \sum_i a_i[\cos(t)s_i(t)+2s_i'(t)] = \sum_i a_i g_i(t) \implies\) <strong>Doğrusal</strong>.</li>
      <li><em>Zamanla değişmezlik:</em> \(\operatorname{Tr}\{s(t-t_0)\} = \cos(t)s(t-t_0) + 2s'(t-t_0)\), oysa \(g(t-t_0) = \cos(t-t_0)s(t-t_0) + 2s'(t-t_0)\). Genel \(t_0\) için \(\cos(t)\neq\cos(t-t_0) \implies\) <strong>Zamanla değişmez değil</strong>.</li>
    </ul>
    <p><strong>2) Tam Çözüm:</strong></p>
    \[ \delta(-3t) = \lim_{T_0\to 0}\frac{1}{T_0}\operatorname{rect}\!\left(\frac{-3t}{T_0}\right) = \lim_{T_0\to 0}\frac{1}{T_0}\operatorname{rect}\!\left(\frac{3t}{T_0}\right) = \frac{1}{3}\lim_{T_0\to 0}\frac{3}{T_0}\operatorname{rect}\!\left(\frac{3t}{T_0}\right) \]
    <p>\(T = \frac{T_0}{3} \to 0\) koyarsak: \(\delta(-3t) = \frac{1}{3}\lim_{T\to 0}\frac{1}{T}\operatorname{rect}\!\left(\frac{t}{T}\right) = \boxed{\frac{1}{3}\delta(t)}\).</p>
    <p><strong>3) Tam Çözüm:</strong></p>
    \[ g(t) = \int_{-\infty}^{\infty} s(\tau + 1)\cdot 2e^{-3(t-\tau)}\varepsilon(t-\tau)\,\mathrm{d}\tau = s(t + 1) * \left[2e^{-3t}\varepsilon(t)\right] = s(t) * \underbrace{\delta(t + 1) * \left[2e^{-3t}\varepsilon(t)\right]}_{=\,h(t)} \]
    <p>Dolayısıyla \(\boxed{h(t) = 2e^{-3(t + 1)}\varepsilon(t + 1)}\). \(-1 \le t &lt; 0\) aralığında \(h(t) &gt; 0\) olduğu (yani \(t &lt; 0\) iken sıfır olmadığı) için sistem <strong>nedensel değildir (nicht kausal)</strong> — gelecekteki \(s(\tau+1)\) değerine bakmaktadır!</p>
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ KT-4: FALTUNG (KONVOLÜSYON) — ANALİTİK, GRAFİK, IMPULSKAMM & TÜREV
     ========================================================================= -->
<div class="rezept-box" id="kt-4">
  <div class="rezept-title">🧭 Soru Tipi KT-4 (Aufgabe 1.6, 1.7, 1.8, 1.10, 1.12, 1.13 &amp; 1.14): Faltung (Konvolüsyon) — Analitik, Grafik, Impulskamm &amp; Türev/Destek — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana iki sinyal \(s(t)\) ve \(h(t)\) (formülle veya grafikle) verilir ve aralarındaki <span class="de-term" data-tr="Konvolüsyon (katlama integrali) — LTI sistemin çıkışını veren temel integral işlemi.">Faltung</span> \(g(t) = s(t) * h(t)\) istenir; bazen de bir <span class="de-term" data-tr="Dirac dürtü tarağı — eşit aralıklı sonsuz Dirac dürtüsü dizisi.">Dirac-Impulskamm</span> (dürtü tarağı), kompleks üstel \(e^{j2\pi f_0 t}\), sonlu destek uzunluğu \(T_3\) veya konvolüsyonun türev/integral özellikleri sorulur.</p>
  <ol>
    <li><strong>Sıfırdan Tanım — Konvolüsyon İntegrali Nedir?</strong>
      \[ g(t) = (s * h)(t) = \int_{-\infty}^{\infty} s(\tau)\,h(t - \tau)\,\mathrm{d}\tau = \int_{-\infty}^{\infty} h(\tau)\,s(t - \tau)\,\mathrm{d}\tau \]
      Bu işlemin 4 somut adımı vardır ("Aynala – Kaydır – Çarp – Alanı Topla"): (i) \(\tau\) ekseninde \(s(\tau)\)'yu sabit tut; (ii) \(h(\tau)\)'yu dikey eksene göre aynala \(\to h(-\tau)\); (iii) \(t\) kadar kaydır \(\to h(t-\tau)\); (iv) iki grafiğin <strong>ortak (örtüşen) \(\tau\) aralığında</strong> çarpımlarının integralini al!</li>
    <li><strong>Bölge Sınırlarını Çarpma Kuralıyla Bul:</strong> Eğer \(s(\tau)\) yalnız \([a_1, b_1]\)'de, \(h(\tau)\) yalnız \([a_2, b_2]\)'de sıfırdan farklıysa:
      <ul>
        <li>Çıkış \(g(t)\) kesinlikle yalnız \([a_1 + a_2,\; b_1 + b_2]\) aralığında sıfırdan farklı olabilir (Aufgabe 1.13!).</li>
        <li>Aynalanmış \(h(t-\tau)\) aralığı \([t - b_2,\; t - a_2]\)'dir. Örtüşme bölgesi \(\tau \in [\max(a_1, t - b_2),\; \min(b_1, t - a_2)]\) olarak şaşmaz biçimde okunur!</li>
      </ul>
    </li>
    <li><strong>Altın Hızlandırma Araçları (Sınavda Dakikalar Kazandırır):</strong>
      <ul>
        <li><em>Dirac Kaydırma:</em> \(x(t) * \delta(t - t_0) = x(t - t_0)\) ve \(\delta(t - t_1)*\delta(t - t_2) = \delta(t - t_1 - t_2)\).</li>
        <li><em>Dikdörtgen * Dikdörtgen:</em> \(\operatorname{rect}(t) * \operatorname{rect}(t) = \Lambda(t)\) (üçgen); farklı genişlikte iki dikdörtgen ise <strong>yamuk</strong> (Aufgabe 1.8!).</li>
        <li><em>Türev/İntegral Aktarımı:</em> \((s * h)' = s' * h = s * h'\) (çarpım kuralı <strong>GEÇERSİZ!</strong> — Aufgabe 1.14!).</li>
        <li><em>Alan Teoremi (Plausibilitätsprüfung):</em> \(\int_{-\infty}^{\infty}(s*h)(t)\,\mathrm{d}t = \left(\int_{-\infty}^{\infty}s(t)\,\mathrm{d}t\right)\cdot\left(\int_{-\infty}^{\infty}h(t)\,\mathrm{d}t\right)\).</li>
      </ul>
    </li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\tau\)</td><td>Integrationsvariable</td><td>Konvolüsyon integralindeki yapay zaman (süzme) değişkeni</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(\operatorname{si}(x)\)</td><td>Spaltfunktion (\(\frac{\sin x}{x}\))</td><td>ET3/IENT standart yarık fonksiyonu (\(\operatorname{si}(0)=1\), sıfırları \(x = k\pi,\; k\in\mathbb{Z}\setminus\{0\}\))</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(T\)</td><td>Impulsabstand / Periode</td><td>Dirac dürtü tarağındaki ardışık dürtüler arası zaman aralığı</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(\delta'(t)\)</td><td>Ableitung des Dirac-Impulses</td><td>Dirac türevi (çift dürtü): \(x(t)*\delta'(t) = x'(t)\)</td><td>\(\text{s}^{-2}\)</td></tr>
        <tr><td>\(h_{\varepsilon}(t)\)</td><td>Sprungantwort</td><td>Birim basamak yanıtı: \(h_{\varepsilon}(t) = h(t)*\varepsilon(t) = \int_{-\infty}^{t}h(\tau)\,\mathrm{d}\tau\)</td><td>\(1\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.6 ==================== -->
<article class="aufgabe-card" id="k1-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.6 — Faltungsintegral Hesabı: Üsteller, Basamaklar &amp; 3 Grafik Problem (a, b, c(i–iii))</div>
    <span class="page-ref">Aufgabe S. 2 (PDF s. 8) • Lösung S. 24–25 (PDF s. 30–31)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Bestimmen Sie durch Berechnung des Faltungsintegrals die Ausgangssignale \(g(t) = s(t) * h(t)\) in folgenden Fällen:</em></p>
    <ul>
      <li><strong>a)</strong> \(s(t) = e^{-\alpha t}\varepsilon(t),\; h(t) = e^{-\beta t}\varepsilon(t),\; \alpha, \beta \in \mathbb{R}\) (\(\alpha = \beta\) ve \(\alpha \neq \beta\) durumları için)</li>
      <li><strong>b)</strong> \(s(t) = \varepsilon(t) - 2\varepsilon(t - 2) + \varepsilon(t - 5),\; h(t) = e^{2t}\varepsilon(1 - t)\)</li>
      <li><strong>c)</strong> Aşağıdaki (i), (ii) ve (iii) şekilleriyle verilen \(s(t)\) ve \(h(t)\) çiftleri için \(g(t) = s(t) * h(t)\).</li>
    </ul>
    <p><strong>🇹🇷 Türkçe:</strong> Konvolüsyon integralini kullanarak yukarıdaki 5 durumun tamamı için çıkış sinyali \(g(t) = s(t) * h(t)\)'yi hesaplayınız ve grafiksel sonuçları çiziniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 6</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — a) Şıkkı: İki Nedensel Üstel Fonksiyonun Konvolüsyonu (\(\alpha \neq \beta\) ve \(\alpha = \beta\))</div>
      <p>Konvolüsyon integralini doğrudan yazalım:</p>
      \[ g(t) = \int_{-\infty}^{\infty} e^{-\alpha\tau}\varepsilon(\tau)\,e^{-\beta(t-\tau)}\varepsilon(t-\tau)\,\mathrm{d}\tau \]
      <p>İki birim basamak çarpanının aynı anda \(1\) olma şartı: \(\varepsilon(\tau) = 1 \iff \tau \ge 0\) ve \(\varepsilon(t-\tau) = 1 \iff t-\tau \ge 0 \iff \tau \le t\).</p>
      <ul>
        <li><strong>Eğer \(t &lt; 0\) ise:</strong> \(0 \le \tau \le t\) aralığı boştur \(\implies g(t) = 0\).</li>
        <li><strong>Eğer \(t \ge 0\) ise:</strong> İntegral sınırları \(\tau = 0\)'dan \(\tau = t\)'ye kadardır. Üstel kuralı \(e^{-\beta(t-\tau)} = e^{-\beta t}\cdot e^{+\beta\tau}\) yazıp \(\tau\)'ya bağlı olmayan \(e^{-\beta t}\)'yi dışarı alalım:
          \[ g(t) = e^{-\beta t}\int_{0}^{t} e^{-\alpha\tau}e^{\beta\tau}\,\mathrm{d}\tau = e^{-\beta t}\int_{0}^{t} e^{(\beta - \alpha)\tau}\,\mathrm{d}\tau \]
        </li>
      </ul>
      <p><strong>Durum 1 (\(\alpha \neq \beta\)):</strong> Payda \(\beta - \alpha \neq 0\) olduğundan \(\int e^{k\tau}\,\mathrm{d}\tau = \frac{1}{k}e^{k\tau}\) kuralını uygulayabiliriz:</p>
      \[ g(t) = e^{-\beta t}\left[\frac{e^{(\beta-\alpha)\tau}}{\beta - \alpha}\right]_{0}^{t} = \frac{e^{-\beta t}}{\beta - \alpha}\left(e^{(\beta-\alpha)t} - e^{0}\right) = \frac{e^{-\beta t}e^{\beta t}e^{-\alpha t} - e^{-\beta t}}{\beta - \alpha} = \frac{1}{\beta - \alpha}\left[e^{-\alpha t} - e^{-\beta t}\right] \quad (t \ge 0) \]
      <p><strong>Durum 2 (\(\alpha = \beta\)):</strong> Şimdi \(\beta - \alpha = 0\) olduğu için sıfıra bölemeyiz! Ama integralin içi \(e^{0\cdot\tau} = 1\) gibi çok sade bir sabite dönüşür:</p>
      \[ g(t) = e^{-\beta t}\int_{0}^{t} 1\,\mathrm{d}\tau = e^{-\beta t}\left[\tau\right]_{0}^{t} = t\,e^{-\beta t} \quad (t \ge 0) \]
      <p>Her iki durumu \(t &lt; 0\) koşulunu içeren \(\varepsilon(t)\) ile birleştirelim:</p>
      \[ \boxed{g(t) = \begin{cases} \dfrac{1}{\beta - \alpha}\left[e^{-\alpha t} - e^{-\beta t}\right]\varepsilon(t) & \text{için } \alpha \neq \beta \\ t\,e^{-\beta t}\,\varepsilon(t) & \text{için } \alpha = \beta \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\alpha = \beta\) özel durumunu ayırmak zorunludur, çünkü aksi hâlde \(\frac{0}{0}\) belirsizliği doğar. Kontrol: \(\alpha \to \beta\) limitinde L'Hôpital kuralı (\(\alpha\)'ya göre türev): \(\lim_{\alpha\to\beta}\frac{-t e^{-\alpha t}}{-1} = t e^{-\beta t}\) tam eşleşir!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — b) Şıkkı: Basamak Kombinasyonu * Anti-Nedensel Üstel (\(h(t) = e^{2t}\varepsilon(1-t)\))</div>
      <p>\(s(t) = \varepsilon(t) - 2\varepsilon(t - 2) + \varepsilon(t - 5)\) üç ayrı basamağın toplamıdır. Hepsini tek bir \(\varepsilon(t)\)'nin Dirac kaydırmaları olarak ayırmak hesabı üç kat kısaltır:</p>
      \[ s(t) = \varepsilon(t) * \left[\delta(t) - 2\delta(t - 2) + \delta(t - 5)\right] \]
      <p>Önce sadece <strong>tek bir basamağın</strong> konvolüsyonunu \(g_1(t) = \varepsilon(t) * h(t)\) hesaplayalım. Değişme özelliğini kullanıp \(\varepsilon(t - \tau)\) yazalım (\(\varepsilon(t-\tau) = 1 \iff \tau \le t\)):</p>
      \[ g_1(t) = \int_{-\infty}^{\infty} h(\tau)\,\varepsilon(t - \tau)\,\mathrm{d}\tau = \int_{-\infty}^{t} e^{2\tau}\varepsilon(1 - \tau)\,\mathrm{d}\tau \]
      <p>İçerideki \(\varepsilon(1 - \tau)\) çarpanı ne zaman \(1\)'dir? \(1 - \tau \ge 0 \iff \tau \le 1\)! Yani integralin üst sınırı hem \(t\)'den hem de \(1\)'den küçük veya eşit olmalıdır (\(\tau \le \min(t, 1)\)):</p>
      <ul>
        <li><strong>\(t \le 1\) için:</strong> Üst sınır \(t\)'dir (\(\tau\to -\infty\) iken \(e^{2\tau} \to 0\)):
          \[ g_1(t) = \int_{-\infty}^{t} e^{2\tau}\,\mathrm{d}\tau = \left[\frac{1}{2}e^{2\tau}\right]_{-\infty}^{t} = \frac{1}{2}e^{2t} - 0 = \frac{1}{2}e^{2t} \]
        </li>
        <li><strong>\(t &gt; 1\) için:</strong> Üst sınır \(1\)'de kesilir (çünkü \(\tau &gt; 1\) iken \(\varepsilon(1-\tau) = 0\)):
          \[ g_1(t) = \int_{-\infty}^{1} e^{2\tau}\,\mathrm{d}\tau = \left[\frac{1}{2}e^{2\tau}\right]_{-\infty}^{1} = \frac{1}{2}e^{2} \]
        </li>
      </ul>
      <p>\(g_1(t)\)'yi basamak fonksiyonlarıyla tek satırda yazıp Dirac kaydırmalarıyla birleştirelim:</p>
      \[ g_1(t) = \frac{1}{2}e^{2t}\,\varepsilon(1 - t) + \frac{1}{2}e^{2}\,\varepsilon(t - 1) \]
      \[ \boxed{g(t) = \left[\frac{1}{2}e^{2t}\,\varepsilon(1 - t) + \frac{1}{2}e^{2}\,\varepsilon(t - 1)\right] * \left[\delta(t) - 2\delta(t - 2) + \delta(t - 5)\right]} \]
      <p><em>Sınır Noktası \(t = 1\) Notu (Lösung S. 24 Dipnotu):</em> \(t = 1\)'de \(\varepsilon(0) = \frac{1}{2}\) kabulüyle \(\frac{1}{2}e^2\cdot\frac{1}{2} + \frac{1}{2}e^2\cdot\frac{1}{2} = \frac{1}{2}e^2\) çıkar — yani \(g_1(t)\), \(t=1\)'de tamamen süreklidir ve hiç sorun çıkarmaz! Ayrıca \(t &gt; 6\) için üç kaydırılmış terimin tamamı \(\frac{1}{2}e^2\) sabitine girdiğinden \(g(t) = \frac{1}{2}e^2 - 2\cdot\frac{1}{2}e^2 + \frac{1}{2}e^2 = 0\) olur (beklendiği gibi, çünkü \(s\) \(t=5\)'te, \(h\) \(t=1\)'de biter \(\implies g\) tam \(5+1=6\)'da biter!).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç ayrı aralıkta uzun integraller almak yerine, LTI kaydırma özelliğini kullanarak yalnızca tek bir \(g_1(t)\) integrali aldık ve üç kopyasını (\(\delta(t) - 2\delta(t-2) + \delta(t-5)\)) ekledik!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — c)(i) Şıkkı: Bir Periyot \(\sin(\pi t)\) * Dikdörtgen Darbe \(2\operatorname{rect}\!\left(\frac{t-2}{2}\right)\)</div>
      <p>Şekilden iki sinyalin tam formüllerini ve destek aralıklarını okuyalım:</p>
      <ul>
        <li>\(s(t) = \sin(\pi t)\cdot\operatorname{rect}\!\left(\frac{t - 1}{2}\right)\) \(\longrightarrow\) yalnızca \([0, 2]\) aralığında sıfırdan farklı (genişlik \(2\)).</li>
        <li>\(h(t) = 2\operatorname{rect}\!\left(\frac{t - 2}{2}\right)\) \(\longrightarrow\) yalnızca \([1, 3]\) aralığında sabit \(2\) (genişlik \(2\)).</li>
      </ul>
      <p>Aynalanmış-kaydırılmış \(h(t-\tau) = 2\) olma aralığı: \(1 \le t - \tau \le 3 \iff t - 3 \le \tau \le t - 1\). Bu hareketli pencere \([t-3, t-1]\) ile sabit \([0, 2]\) aralığının örtüşmesini 4 bölgeye ayıralım:</p>
      <ul>
        <li><strong>1. Bölge (\(t &lt; 1\)):</strong> Sağ uç \(t - 1 &lt; 0 \implies\) örtüşme yok \(\implies g(t) = 0\).</li>
        <li><strong>2. Bölge (\(1 \le t \le 3\)):</strong> Pencere soldan girer; örtüşme \(\tau \in [0,\; t - 1]\):
          \[ g(t) = 2\int_{0}^{t-1}\sin(\pi\tau)\,\mathrm{d}\tau = 2\left[-\frac{1}{\pi}\cos(\pi\tau)\right]_{0}^{t-1} = -\frac{2}{\pi}\left[\cos(\pi(t-1)) - \cos(0)\right] = \frac{2}{\pi}\left[1 - \cos(\pi[t - 1])\right] \]
          Karakteristik değerler: \(g(1) = 0\), \(g(2) = \frac{2}{\pi}(1 - \cos\pi) = \frac{4}{\pi}\), \(g(3) = \frac{2}{\pi}(1 - \cos 2\pi) = 0\).</li>
        <li><strong>3. Bölge (\(3 \le t \le 5\)):</strong> Pencere sağdan çıkar; örtüşme \(\tau \in [t - 3,\; 2]\):
          \[ g(t) = 2\int_{t-3}^{2}\sin(\pi\tau)\,\mathrm{d}\tau = 2\left[-\frac{1}{\pi}\cos(\pi\tau)\right]_{t-3}^{2} = \frac{2}{\pi}\left[\cos(\pi[t - 3]) - \cos(2\pi)\right] = \frac{2}{\pi}\left[\cos(\pi[t - 3]) - 1\right] \]
          Karakteristik değerler: \(g(3) = 0\), \(g(4) = \frac{2}{\pi}(\cos\pi - 1) = -\frac{4}{\pi}\), \(g(5) = \frac{2}{\pi}(\cos 2\pi - 1) = 0\).</li>
        <li><strong>4. Bölge (\(t &gt; 5\)):</strong> Sol uç \(t - 3 &gt; 2 \implies\) örtüşme bitti \(\implies g(t) = 0\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki sinyalin de genişliği \(2\) olduğundan "tamamen içine girme" durumu sadece tek bir an olan \(t = 3\)'te gerçekleşir; o anda \(\sin(\pi\tau)\)'nun bir tam periyodu toplandığı için \(g(3) = 0\) çıkar!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — c)(ii) Şıkkı: Doğrusal Rampa \(s(t) = a t + b\) * Karma Dürtü Yanıtı</div>
      <p>Şekilden iki sinyali okuyalım:</p>
      <ul>
        <li>\(s(t) = a t + b\) (eğim \(a\), \(y\)-ekseni kesim noktası \(b\); tüm \(t \in \mathbb{R}\) için tanımlı).</li>
        <li>\(h(t) = \frac{4}{3}\operatorname{rect}\!\left(t - \frac{1}{2}\right) - \frac{1}{3}\delta(t - 2)\) (\([0, 1]\)'de yükseklik \(\frac{4}{3}\), ayrıca \(t = 2\)'de ağırlığı \(-\frac{1}{3}\) olan Dirac).</li>
      </ul>
      <p>Konvolüsyonun dağılma özelliğini kullanalım! Birinci terimde \(0 \le t - \tau \le 1 \iff t - 1 \le \tau \le t\), ikinci terimde Dirac kaydırması \(s(t)*\delta(t-2) = s(t-2)\) olur:</p>
      \[ g(t) = \frac{4}{3}\int_{t-1}^{t} (a\tau + b)\,\mathrm{d}\tau - \frac{1}{3}\,s(t - 2) \]
      <p>Her bir terimi adım adım açalım (önce \((t-1)^2 = t^2 - 2t + 1\) açılımına dikkat!):</p>
      \[ \begin{aligned} \int_{t-1}^{t} (a\tau + b)\,\mathrm{d}\tau &= \left[a\frac{\tau^2}{2} + b\tau\right]_{t-1}^{t} = a\,\frac{t^2 - (t - 1)^2}{2} + b\left[t - (t - 1)\right] \\ &= a\,\frac{t^2 - (t^2 - 2t + 1)}{2} + b\cdot 1 = a\,\frac{2t - 1}{2} + b = a t - \frac{a}{2} + b \end{aligned} \]
      <p>Şimdi \(\frac{4}{3}\) ile çarpıp \(-\frac{1}{3}[a(t-2)+b]\) terimini ekleyelim:</p>
      \[ \begin{aligned} g(t) &= \frac{4}{3}\left(a t - \frac{a}{2} + b\right) - \frac{1}{3}\left(a t - 2a + b\right) \\ &= \left(\frac{4}{3}a t - \frac{2}{3}a + \frac{4}{3}b\right) + \left(-\frac{1}{3}a t + \frac{2}{3}a - \frac{1}{3}b\right) \\ &= \left(\frac{4}{3} - \frac{1}{3}\right)a t + \left(-\frac{2}{3} + \frac{2}{3}\right)a + \left(\frac{4}{3} - \frac{1}{3}\right)b = \boxed{a t + b = s(t)} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Şaşırtıcı ama gerçek: bu filtre tüm doğrusal rampaları (\(at+b\)) <strong>hiç bozmadan ve hiç geciktirmeden</strong> aynen geçirir! Çünkü toplam alanı \(\frac{4}{3}\cdot 1 - \frac{1}{3} = 1\) (DC kazancı \(1\)) ve ağırlık merkezi \(\frac{4}{3}\cdot\frac{1}{2} - \frac{1}{3}\cdot 2 = \frac{2}{3} - \frac{2}{3} = 0\) (gecikme sıfır)!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 5 — c)(iii) Şıkkı: Periyodik Kare Dalga * Dik Üçgen Darbe (\(g_1(t)\) Parabolik Çekirdeği)</div>
      <p>Şekildeki \(s(t)\), periyodu \(2\) olan kare dalgadır: \([-\frac{1}{2}, \frac{1}{2}]\)'de \(+1\), \([\frac{1}{2}, \frac{3}{2}]\)'de \(-1\) ve her \(2n\)'de tekrar eder:</p>
      \[ s(t) = \left[\operatorname{rect}(t) - \operatorname{rect}(t - 1)\right] * \sum_{n=-\infty}^{\infty}\delta(t - 2n) \]
      <p>Dürtü yanıtı \(h(t)\) ise \([0, 1]\)'de \((0, 1)\)'den \((1, 0)\)'a inen dik üçgendir: \(h(t) = (1 - t)\operatorname{rect}\!\left(t - \frac{1}{2}\right)\). Öyleyse çıkışı bir <strong>temel darbe yanıtı</strong> \(g_1(t) = h(t) * \operatorname{rect}(t)\) üzerinden parçalarız:</p>
      \[ g(t) = \underbrace{\left[h(t) * \operatorname{rect}(t)\right]}_{=\,g_1(t)} * \left[\delta(t) - \delta(t - 1)\right] * \sum_{n=-\infty}^{\infty}\delta(t - 2n) \]
      <p>Şimdi \(g_1(t) = \int_{-\infty}^{\infty} h(\tau)\operatorname{rect}(t - \tau)\,\mathrm{d}\tau\) integralini hesaplayalım! \(h(\tau) = 1-\tau\) yalnız \(\tau \in [0, 1]\)'de; \(\operatorname{rect}(t-\tau) = 1\) ise \(-\frac{1}{2} \le t - \tau \le \frac{1}{2} \iff t - \frac{1}{2} \le \tau \le t + \frac{1}{2}\) aralığındadır:</p>
      <ul>
        <li><strong>Destek aralığı:</strong> \(t + \frac{1}{2} = 0 \implies t = -\frac{1}{2}\)'de başlar; \(t - \frac{1}{2} = 1 \implies t = \frac{3}{2}\)'de biter. Her iki genişlik \(1\) olduğu için tam geçiş noktası \(t = \frac{1}{2}\)'dir.</li>
        <li><strong>1. Aralık (\(-\frac{1}{2} \le t \le \frac{1}{2}\)):</strong> Örtüşme \(\tau \in \left[0,\; t + \frac{1}{2}\right]\):
          \[ \begin{aligned} g_1(t) &= \int_{0}^{t+\frac{1}{2}}(1 - \tau)\,\mathrm{d}\tau = \left[\tau - \frac{\tau^2}{2}\right]_{0}^{t+\frac{1}{2}} = \left(t + \frac{1}{2}\right) - \frac{1}{2}\left(t^2 + t + \frac{1}{4}\right) \\ &= t + \frac{1}{2} - \frac{1}{2}t^2 - \frac{1}{2}t - \frac{1}{8} = \frac{1}{2}t - \frac{1}{2}t^2 + \frac{3}{8} = \frac{1}{2}\left(t - t^2 + \frac{3}{4}\right) \end{aligned} \]
        </li>
        <li><strong>2. Aralık (\(\frac{1}{2} \le t \le \frac{3}{2}\)):</strong> Örtüşme \(\tau \in \left[t - \frac{1}{2},\; 1\right]\):
          \[ \begin{aligned} g_1(t) &= \int_{t-\frac{1}{2}}^{1}(1 - \tau)\,\mathrm{d}\tau = \left[\tau - \frac{\tau^2}{2}\right]_{t-\frac{1}{2}}^{1} = \left(1 - \frac{1}{2}\right) - \left[\left(t - \frac{1}{2}\right) - \frac{1}{2}\left(t^2 - t + \frac{1}{4}\right)\right] \\ &= \frac{1}{2} - t + \frac{1}{2} + \frac{1}{2}t^2 - \frac{1}{2}t + \frac{1}{8} = \frac{9}{8} - \frac{3}{2}t + \frac{1}{2}t^2 = \frac{1}{2}\left(\frac{9}{4} - 3t + t^2\right) \end{aligned} \]
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonsuz periyodik kare dalgayla uğraşmak yerine, tek bir \(\operatorname{rect}(t)\) bloğunun yanıtı olan \(g_1(t)\)'yi bulup sonra \([\delta(t)-\delta(t-1)]*\sum_n\delta(t-2n)\) ile kaydırıp toplayarak periyodik çıkışı anında kurduk!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 6 — c)(iii) Şıkkı: \(g_1(t)\)'nin Tepe ve Köşe Kontrolü</div>
      <p>Parabolik \(g_1(t)\)'nin kritik noktalarını kontrol edelim: \(g_1(-\frac{1}{2}) = 0\), \(g_1(0) = \frac{3}{8} = 0{,}375\), \(g_1(\frac{1}{2}) = \frac{1}{2} = 0{,}5\) (hem 1. hem 2. formülden \(\frac{1}{2}\) gelir!), \(g_1(1) = \frac{1}{8} = 0{,}125\), \(g_1(\frac{3}{2}) = 0\). Toplam alanı \(\text{Alan}(h)\cdot\text{Alan}(\operatorname{rect}) = \frac{1}{2}\cdot 1 = \frac{1}{2}\) olmalıdır — kontrol edelim: \(\int_{-1/2}^{1/2} g_1 + \int_{1/2}^{3/2} g_1 = \frac{1}{3} + \frac{1}{6} = \frac{1}{2}\) ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Parabollerin iki parçası \(t=\frac{1}{2}\)'de aynı değere (\(\frac{1}{2}\)) ulaşıyor ve toplam alan \(\frac{1}{2}\)'yi tam tutturuyor — bu da cebirsel açılımlarda tek bir işaret hatası bile olmadığını kesinleştirir.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 880 560" width="880" height="560" role="img" aria-label="Aufgabe 1.6c (i)-(iii) giriş, dürtü yanıtı ve konvolüsyon grafikleri">
      <defs>
        <marker id="k1-6-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
        <marker id="k1-6-dir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- Row boxes -->
      <rect x="8" y="8" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />
      <rect x="301" y="8" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />
      <rect x="594" y="8" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />

      <rect x="8" y="194" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />
      <rect x="301" y="194" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />
      <rect x="594" y="194" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />

      <rect x="8" y="380" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />
      <rect x="301" y="380" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />
      <rect x="594" y="380" width="278" height="172" rx="9" fill="var(--surface)" stroke="var(--border)" />

      <!-- Row 1: (i) -->
      <text x="147" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(i) s(t) = sin(πt) on [0, 2]</text>
      <line x1="28" y1="112" x2="272" y2="112" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="70" y1="170" x2="70" y2="42" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="145" y="128" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="220" y="128" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="63" y="71" text-anchor="end" font-size="10" fill="var(--text)">1</text>
      <text x="63" y="160" text-anchor="end" font-size="10" fill="var(--text)">−1</text>
      <polyline points="35,112 70,112 88.8,80.2 107.5,67 126.3,80.2 145,112 163.8,143.8 182.5,157 201.3,143.8 220,112 258,112" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />

      <text x="440" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">(i) h(t) = 2·rect((t−2)/2)</text>
      <line x1="316" y1="148" x2="566" y2="148" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="355" y1="170" x2="355" y2="42" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="411" y="163" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="467" y="163" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="523" y="163" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="348" y="68" text-anchor="end" font-size="10" fill="var(--text)">2</text>
      <polyline points="325,148 411,148 411,64 523,64 523,148 556,148" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" />

      <text x="733" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">(i) Çıkış g(t): Tepe ±4/π</text>
      <line x1="606" y1="112" x2="862" y2="112" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="632" y1="172" x2="632" y2="42" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="672" y="127" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="712" y="127" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="752" y="105" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="792" y="105" text-anchor="middle" font-size="10" fill="var(--text)">4</text>
      <text x="832" y="127" text-anchor="middle" font-size="10" fill="var(--text)">5</text>
      <text x="626" y="70" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-green)">4/π</text>
      <text x="626" y="162" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-green)">−4/π</text>
      <line x1="632" y1="66" x2="712" y2="66" stroke="var(--border)" stroke-dasharray="3,3" />
      <line x1="632" y1="158" x2="792" y2="158" stroke="var(--border)" stroke-dasharray="3,3" />
      <polyline points="612,112 672,112 682,105.3 692,89 702,72.7 712,66 722,72.7 732,89 742,105.3 752,112 762,118.7 772,135 782,151.3 792,158 802,151.3 812,135 822,118.7 832,112 854,112" fill="none" stroke="var(--accent-green)" stroke-width="2.5" />

      <!-- Row 2: (ii) -->
      <text x="147" y="213" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(ii) s(t) = a·t + b (Eğim a)</text>
      <line x1="26" y1="322" x2="272" y2="322" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="100" y1="356" x2="100" y2="228" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="93" y="294" text-anchor="end" font-size="11" font-weight="700" fill="var(--rwth-blue)">b</text>
      <line x1="30" y1="321" x2="255" y2="232" stroke="var(--rwth-blue)" stroke-width="2.5" />
      <text x="200" y="278" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">Eğim = a</text>

      <text x="440" y="213" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">(ii) h(t) = (4/3)rect − (1/3)δ(t−2)</text>
      <line x1="316" y1="310" x2="566" y2="310" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="360" y1="358" x2="360" y2="228" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="416" y="325" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="472" y="302" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">2</text>
      <text x="528" y="325" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="352" y="255" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-cyan)">4/3</text>
      <polyline points="325,310 360,310 360,250 416,250 416,310 555,310" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <line x1="472" y1="310" x2="472" y2="346" stroke="var(--accent-red)" stroke-width="2.5" marker-end="url(#k1-6-dir)" />
      <text x="498" y="348" font-size="10.5" font-weight="800" fill="var(--accent-red)">(−1/3)</text>

      <text x="733" y="213" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">(ii) Sonuç: g(t) = a·t + b = s(t)!</text>
      <line x1="608" y1="322" x2="862" y2="322" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="686" y1="356" x2="686" y2="228" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="679" y="294" text-anchor="end" font-size="11" font-weight="700" fill="var(--accent-green)">b</text>
      <line x1="616" y1="321" x2="841" y2="232" stroke="var(--accent-green)" stroke-width="2.6" />
      <text x="745" y="344" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">Bozulmasız &amp; Gecikmesiz ✓</text>

      <!-- Row 3: (iii) -->
      <text x="147" y="399" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(iii) Periyodik Kare Dalga s(t) (T=2)</text>
      <line x1="22" y1="476" x2="274" y2="476" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="148" y1="540" x2="148" y2="414" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="114" y="490" text-anchor="middle" font-size="9.5" fill="var(--text)">−1</text>
      <text x="182" y="490" text-anchor="middle" font-size="9.5" fill="var(--text)">1</text>
      <text x="216" y="490" text-anchor="middle" font-size="9.5" fill="var(--text)">2</text>
      <text x="142" y="434" text-anchor="end" font-size="9.5" fill="var(--text)">1</text>
      <text x="142" y="524" text-anchor="end" font-size="9.5" fill="var(--text)">−1</text>
      <polyline points="29,514 63,514 63,438 97,438 97,514 131,514 131,438 165,438 165,514 199,514 199,438 233,438 233,514 265,514" fill="none" stroke="var(--rwth-blue)" stroke-width="2.1" />

      <text x="440" y="399" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">(iii) h(t) = (1−t)·rect(t−1/2)</text>
      <line x1="318" y1="516" x2="564" y2="516" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="395" y1="540" x2="395" y2="414" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="490" y="531" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="387" y="442" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <polyline points="328,516 395,516 395,438 490,516 552,516" fill="none" stroke="var(--accent-cyan)" stroke-width="2.5" />

      <text x="733" y="399" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">(iii) Temel Darbe g₁(t) = h(t) * rect(t)</text>
      <line x1="606" y1="516" x2="862" y2="516" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <line x1="688" y1="540" x2="688" y2="414" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-6-ax)" />
      <text x="648" y="531" text-anchor="middle" font-size="9.5" fill="var(--text)">−1/2</text>
      <text x="728" y="531" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">1/2</text>
      <text x="768" y="531" text-anchor="middle" font-size="9.5" fill="var(--text)">1</text>
      <text x="808" y="531" text-anchor="middle" font-size="9.5" fill="var(--text)">3/2</text>
      <text x="681" y="450" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-green)">1/2</text>
      <line x1="688" y1="446" x2="728" y2="446" stroke="var(--border)" stroke-dasharray="3,3" />
      <line x1="728" y1="446" x2="728" y2="516" stroke="var(--border)" stroke-dasharray="3,3" />
      <polyline points="612,516 648,516 668,485.4 688,463.5 708,450.4 728,446.0 748,476.6 768,498.5 788,511.6 808,516 850,516" fill="none" stroke="var(--accent-green)" stroke-width="2.6" />
    </svg>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Alan &amp; Destek Kontrolü — 1.6 Tamamı)</div>
    <p><strong>a)</strong> \(\alpha, \beta &gt; 0\) için \(\int_0^\infty s = \frac{1}{\alpha}\), \(\int_0^\infty h = \frac{1}{\beta}\) ve \(\int_0^\infty g = \frac{1}{\beta-\alpha}(\frac{1}{\alpha}-\frac{1}{\beta}) = \frac{1}{\alpha\beta}\) ✓! <strong>c)(i)</strong> \(\text{Alan}(s)=0\) olduğundan \(\text{Alan}(g)\) de pozitif ve negatif tepeciklerin tam simetrisiyle \(0\) çıkar; destek \([0+1, 2+3] = [1, 5]\) ✓! <strong>c)(ii)</strong> \(s(t) = 1\) (\(a=0, b=1\)) verilirse \(g(t) = 1\cdot\int h = 1\cdot(\frac{4}{3}-\frac{1}{3}) = 1\) ✓! <strong>c)(iii)</strong> \(g_1(t)\) desteği \([0-\frac{1}{2}, 1+\frac{1}{2}] = [-\frac{1}{2}, \frac{3}{2}]\) ve alanı \(\frac{1}{2}\cdot 1 = \frac{1}{2}\) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.7 ==================== -->
<article class="aufgabe-card" id="k1-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.7 — Kaydırılmış Dikdörtgenler ve Dirac Toplamının Üçlü Konvolüsyonu</div>
    <span class="page-ref">Aufgabe S. 2 (PDF s. 8) • Lösung S. 26 (PDF s. 32)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Bestimmen und skizzieren Sie (unter Angabe aller charakteristischen Werte) das Ergebnis der Faltung:</em></p>
    \[ g(t) = \operatorname{rect}\!\left(t - \frac{1}{2}\right) * \operatorname{rect}\!\left(t - \frac{1}{2}\right) * \left[\delta(t + 2) + 2\delta(t + 1)\right]. \]
    <p><strong>🇹🇷 Türkçe:</strong> Yukarıdaki üçlü konvolüsyonun sonucunu tüm karakteristik değerleriyle birlikte belirleyiniz ve grafiğini çiziniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Tüm Kaydırmaları Dirac Dürtüsü Olarak Dışarı Çek</div>
      <p>Her \(\operatorname{rect}\!\left(t - \frac{1}{2}\right)\) ifadesini merkezlenmiş birim dikdörtgen ve kaydırılmış Dirac cinsinden yazalım: \(\operatorname{rect}\!\left(t - \frac{1}{2}\right) = \operatorname{rect}(t) * \delta\!\left(t - \frac{1}{2}\right)\).</p>
      \[ g(t) = \left[\operatorname{rect}(t) * \delta\!\left(t - \frac{1}{2}\right)\right] * \left[\operatorname{rect}(t) * \delta\!\left(t - \frac{1}{2}\right)\right] * \left[\delta(t + 2) + 2\delta(t + 1)\right] \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Konvolüsyonun değişme ve birleşme özellikleri sayesinde tüm dikdörtgenleri bir araya, tüm Dirac kaydırmalarını bir araya toplayabileceğiz — böylece hiç integral almadan çözeceğiz!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — Dirac Kaydırmalarını Topla ve \(\operatorname{rect}*\operatorname{rect}=\Lambda\) Uygula</div>
      <p>Önce iki \(\delta\!\left(t - \frac{1}{2}\right)\) dürtüsünü kendi aralarında konvolüsyona sokalım (gecikmeler toplanır: \(-\frac{1}{2} + (-\frac{1}{2}) = -1\)):</p>
      \[ \delta\!\left(t - \frac{1}{2}\right) * \delta\!\left(t - \frac{1}{2}\right) = \delta(t - 1) \]
      <p>Şimdi bu \(\delta(t - 1)\)'i parantez içindeki dürtülere dağıtalım (\(-1 + 2 = +1\) ve \(-1 + 1 = 0\)):</p>
      \[ \delta(t - 1) * \left[\delta(t + 2) + 2\delta(t + 1)\right] = \delta(t - 1 + 2) + 2\delta(t - 1 + 1) = \delta(t + 1) + 2\delta(t) \]
      <p>Ve standart üçgen özdeşliğini \(\operatorname{rect}(t) * \operatorname{rect}(t) = \Lambda(t)\) yerine koyalım:</p>
      \[ \boxed{g(t) = \Lambda(t) * \left[\delta(t + 1) + 2\delta(t)\right] = \Lambda(t + 1) + 2\Lambda(t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kaydırmalar birleşince \(-2\) sola giden terim \(-1\)'e, \(-1\) sola giden terim ise tam merkeze (\(0\)'a) oturdu!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — İki Üçgeni Aralık Aralık Topla (Doğrusal Eğim Sürprizi!)</div>
      <p>\(\Lambda(t + 1)\) tabanı \([-2, 0]\), tepesi \((-1, 1)\); \(2\Lambda(t)\) ise tabanı \([-1, 1]\), tepesi \((0, 2)\) olan üçgenlerdir. Her bölgede toplayalım:</p>
      <ul>
        <li><strong>\(-2 \le t \le -1\):</strong> Yalnız \(\Lambda(t+1) = t + 2\) aktiftir (eğim \(+1\)): \((-2, 0)\)'dan \((-1, 1)\)'e çıkar.</li>
        <li><strong>\(-1 \le t \le 0\):</strong> \(\Lambda(t+1) = -t\) (eğim \(-1\)) ve \(2\Lambda(t) = 2(1 + t) = 2 + 2t\) (eğim \(+2\)) üst üste biner:
          \[ g(t) = (-t) + (2 + 2t) = t + 2 \quad (\text{eğim HÂLÂ } +1!) \]
          Yani \((-2, 0)\)'dan \((0, 2)\)'ye kadar tek parça <strong>kırılmayan düz bir doğru</strong> oluşur!</li>
        <li><strong>\(0 \le t \le 1\):</strong> Yalnız \(2\Lambda(t) = 2(1 - t) = 2 - 2t\) aktiftir (eğim \(-2\)): \((0, 2)\)'den \((1, 0)\)'a dik iner!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \([-1, 0]\) aralığında iki eğimin toplamı \((-1) + (+2) = +1\) çıktığı için \(t = -1\)'de köşe/kırılma kaybolur ve sonuç \((-2,0) \to (0,2) \to (1,0)\) köşeli tek bir asimetrik üçgene dönüşür!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — Nihai Parçalı İfade</div>
      \[ g(t) = \begin{cases} t + 2 & -2 \le t \le 0 \\ 2 - 2t & 0 < t \le 1 \\ 0 & \text{diğer tüm } t \end{cases} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çizim yaparken kritik 3 köşeyi işaretlemen yeterlidir: sol taban \((-2, 0)\), tepe noktası \((0, 2)\), sağ taban \((1, 0)\).</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 600 225" width="600" height="225" role="img" aria-label="Aufgabe 1.7 asimetrik üçgen sonucu g(t) = Lambda(t+1) + 2 Lambda(t)">
      <defs>
        <marker id="k1-7-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
      </defs>
      <text x="300" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 1.7: g(t) = Λ(t + 1) + 2·Λ(t) Süperpozisyonu</text>
      <!-- Axes -->
      <line x1="80" y1="180" x2="545" y2="180" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k1-7-ax)" />
      <line x1="340" y1="205" x2="340" y2="34" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k1-7-ax)" />
      <text x="540" y="198" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">t</text>
      <text x="350" y="46" font-size="12" font-weight="700" fill="var(--text)">g(t)</text>
      <!-- Ticks -->
      <text x="170" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">−2</text>
      <text x="255" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">−1</text>
      <text x="425" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">1</text>
      <text x="510" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">2</text>
      <text x="331" y="122" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">1</text>
      <text x="331" y="60" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">2</text>
      <!-- Dashed components -->
      <polyline points="170,180 255,118 340,180" fill="none" stroke="var(--accent-amber)" stroke-width="1.7" stroke-dasharray="5,4" />
      <polyline points="255,180 340,56 425,180" fill="none" stroke="var(--accent-cyan)" stroke-width="1.7" stroke-dasharray="5,4" />
      <!-- Resultant g(t) -->
      <polygon points="170,180 340,56 425,180" fill="var(--rwth-blue)" fill-opacity="0.14" />
      <polyline points="105,180 170,180 340,56 425,180 520,180" fill="none" stroke="var(--rwth-blue)" stroke-width="2.9" stroke-linejoin="round" />
      <circle cx="255" cy="118" r="3.5" fill="var(--accent-amber)" />
      <circle cx="340" cy="56" r="4" fill="var(--rwth-blue)" />
      <!-- Legend -->
      <text x="198" y="106" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Λ(t+1)</text>
      <text x="394" y="96" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">2·Λ(t)</text>
      <text x="230" y="74" font-size="11" font-weight="800" fill="var(--rwth-blue)">Eğim +1 (düz hat!)</text>
    </svg>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Alan Teoremi Kontrolü)</div>
    <p>Çarpanların tek tek alanları: \(\text{Alan}(\operatorname{rect}) = 1\), \(\text{Alan}(\operatorname{rect}) = 1\), \(\text{Alan}(\delta(t+2)+2\delta(t+1)) = 1 + 2 = 3\). Çarpımları \(1\cdot 1\cdot 3 = 3\). Bulduğumuz asimetrik üçgenin tabanı \(1 - (-2) = 3\), yüksekliği \(2\), alanı \(\frac{1}{2}\cdot 3\cdot 2 = 3\) ✓! Birebir tutuyor!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.8 ==================== -->
<article class="aufgabe-card" id="k1-8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.8 — Farklı Genişlikli İki Dikdörtgenin Konvolüsyonu (Parametrik Yamuk)</div>
    <span class="page-ref">Aufgabe S. 2 (PDF s. 8) • Lösung S. 26 (PDF s. 32)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Es sei \(s(t) = \operatorname{rect}(t)\) und \(h(t) = s\!\left(\frac{t}{\alpha}\right)\) mit \(0 &lt; \alpha \le 1\). Bestimmen und skizzieren Sie (unter Angabe aller charakteristischen Werte) \(g(t) = s(t) * h(t)\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(s(t) = \operatorname{rect}(t)\) ve \(0 &lt; \alpha \le 1\) için \(h(t) = \operatorname{rect}\!\left(\frac{t}{\alpha}\right)\) veriliyor. Tüm karakteristik değerleriyle \(g(t) = s(t) * h(t)\) konvolüsyonunu belirleyip çiziniz.</p>
    <p style="margin-top:8px"><button type="button" class="step-btn primary" onclick="goKguSec('sec-k-labs-quiz','klab-rect-trap');return false">🧪 Bu Soruyu Canlı Lab K1'de \(\alpha\) Sürgüsüyle Dene ▶</button></p>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — İki Pencerenin Destek Aralıklarını Belirle</div>
      <p>Verilen \(0 &lt; \alpha \le 1\) koşulu çok önemlidir: \(h(t)\) darbesi \(s(t)\)'den <strong>daha dar</strong> (veya \(\alpha=1\)'de eşit) demektir!</p>
      <ul>
        <li>Sabit pencere \(s(\tau) = \operatorname{rect}(\tau) = 1 \iff -\frac{1}{2} \le \tau \le +\frac{1}{2}\) (genişlik \(1\)).</li>
        <li>Hareketli (aynalanmış) pencere \(h(t-\tau) = \operatorname{rect}\!\left(\frac{t-\tau}{\alpha}\right) = 1 \iff -\frac{\alpha}{2} \le t - \tau \le +\frac{\alpha}{2} \iff t - \frac{\alpha}{2} \le \tau \le t + \frac{\alpha}{2}\) (genişlik \(\alpha\)).</li>
      </ul>
      <p>İki fonksiyon da kendi aralıklarında sabit \(1\) olduğundan, konvolüsyon integrali \(g(t) = \int s(\tau)h(t-\tau)\,\mathrm{d}\tau\) doğrudan <strong>iki aralığın örtüşme uzunluğuna</strong> eşittir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yüksekliği \(1\) olan iki dikdörtgenin çarpımı örtüşen bölgede \(1\cdot 1 = 1\)'dir; \(1\)'in integrali de basitçe örtüşme aralığının uzunluğudur!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — 4 Kritik Köşe Noktasını Bul</div>
      <p>Dar pencere \(\left[t-\frac{\alpha}{2},\; t+\frac{\alpha}{2}\right]\) soldan sağa kayarken 4 kritik temas anı yaşanır:</p>
      <ol>
        <li><strong>İlk temas (sağ uç \(-\frac{1}{2}\)'ye değer):</strong> \(t + \frac{\alpha}{2} = -\frac{1}{2} \implies t_1 = -\frac{1+\alpha}{2}\).</li>
        <li><strong>Tamamen içeri giriş (sol uç \(-\frac{1}{2}\)'ye değer):</strong> \(t - \frac{\alpha}{2} = -\frac{1}{2} \implies t_2 = -\frac{1-\alpha}{2}\).</li>
        <li><strong>Çıkışın başlaması (sağ uç \(+\frac{1}{2}\)'ye değer):</strong> \(t + \frac{\alpha}{2} = +\frac{1}{2} \implies t_3 = +\frac{1-\alpha}{2}\).</li>
        <li><strong>Son temas (sol uç \(+\frac{1}{2}\)'den ayrılır):</strong> \(t - \frac{\alpha}{2} = +\frac{1}{2} \implies t_4 = +\frac{1+\alpha}{2}\).</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her kritik anı "hangi kenar hangi kenara değiyor?" sorusuyla tek satır cebirle çözdük; ezbere gerek kalmadı!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — 5 Bölgede Örtüşme Uzunluğunu (Yamuk Formülünü) Yaz</div>
      \[ \boxed{g(t) = \begin{cases} 0 & t < -\dfrac{1+\alpha}{2} \\ t + \dfrac{1+\alpha}{2} & -\dfrac{1+\alpha}{2} \le t < -\dfrac{1-\alpha}{2} \quad (\text{rampa } 0 \to \alpha) \\ \alpha & -\dfrac{1-\alpha}{2} \le t \le +\dfrac{1-\alpha}{2} \quad (\text{düz tepe, genişlik } 1-\alpha) \\ \dfrac{1+\alpha}{2} - t & +\dfrac{1-\alpha}{2} < t \le +\dfrac{1+\alpha}{2} \quad (\text{rampa } \alpha \to 0) \\ 0 & t > +\dfrac{1+\alpha}{2} \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dar pencere geniş pencerenin tamamen içinde yüzerken (\(t_2 \le t \le t_3\)) örtüşme hep sabit \(\alpha\) kalır; bu yüzden tepesi düz bir <strong>yamuk</strong> (<span class="de-term" data-tr="Simetrik yamuk darbesi.">symmetrisches Trapez</span>) doğar!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — 3 Karakteristik Boyut &amp; \(\alpha = 1\) Özel Durumu</div>
      <ul>
        <li><strong>Yükseklik:</strong> \(g_{\max} = \alpha\) (küçük olan darbe genişliği!).</li>
        <li><strong>Üst düzlük genişliği:</strong> \(t_3 - t_2 = \frac{1-\alpha}{2} - \left(-\frac{1-\alpha}{2}\right) = 1 - \alpha\).</li>
        <li><strong>Alt taban genişliği:</strong> \(t_4 - t_1 = \frac{1+\alpha}{2} - \left(-\frac{1+\alpha}{2}\right) = 1 + \alpha\).</li>
        <li><strong>Özel durum \(\alpha = 1\):</strong> Üst düzlük \(1 - 1 = 0\), taban \(1 + 1 = 2\), yükseklik \(1\) \(\implies\) yamuk tam olarak birim üçgene \(\Lambda(t)\) dönüşür!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu sonuç genel bir kuraldır: genişlikleri \(T_1, T_2\) ve yükseklikleri \(1\) olan iki dikdörtgenin konvolüsyonu daima tabanı \(T_1+T_2\), üst düzlüğü \(|T_1-T_2|\) ve yüksekliği \(\min(T_1, T_2)\) olan bir yamuktur!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 235" width="640" height="235" role="img" aria-label="Aufgabe 1.8 yamuk konvolüsyonu g(t) = rect(t) * rect(t/alpha)">
      <defs>
        <marker id="k1-8-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
      </defs>
      <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 1.8: g(t) = rect(t) * rect(t/α) Yamuk Grafiği (0 &lt; α ≤ 1)</text>
      <!-- Axes -->
      <line x1="70" y1="168" x2="575" y2="168" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k1-8-ax)" />
      <line x1="320" y1="185" x2="320" y2="38" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k1-8-ax)" />
      <text x="570" y="184" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">t</text>
      <text x="330" y="48" font-size="12" font-weight="700" fill="var(--text)">g(t)</text>
      <!-- Reference height 1 -->
      <line x1="314" y1="68" x2="326" y2="68" stroke="var(--text-muted)" stroke-width="1.3" />
      <text x="308" y="72" text-anchor="end" font-size="11" fill="var(--text-muted)">1</text>
      <!-- Height alpha -->
      <line x1="314" y1="112" x2="326" y2="112" stroke="var(--accent-red)" stroke-width="1.8" />
      <text x="308" y="106" text-anchor="end" font-size="12" font-weight="800" fill="var(--accent-red)">α</text>
      <!-- Trapezoid -->
      <polygon points="165,168 260,112 380,112 475,168" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="2.8" stroke-linejoin="round" />
      <!-- Vertical drop guides -->
      <line x1="260" y1="112" x2="260" y2="190" stroke="var(--accent-cyan)" stroke-dasharray="4,3" />
      <line x1="380" y1="112" x2="380" y2="190" stroke="var(--accent-cyan)" stroke-dasharray="4,3" />
      <line x1="165" y1="168" x2="165" y2="215" stroke="var(--accent-amber)" stroke-dasharray="4,3" />
      <line x1="475" y1="168" x2="475" y2="215" stroke="var(--accent-amber)" stroke-dasharray="4,3" />
      <!-- Dimension arrows -->
      <line x1="260" y1="190" x2="380" y2="190" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="320" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">(1 − α)</text>
      <line x1="165" y1="214" x2="475" y2="214" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="320" y="229" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">Taban Genişliği = (1 + α)</text>
      <!-- Endpoint labels -->
      <text x="155" y="160" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">−(1+α)/2</text>
      <text x="485" y="160" font-size="10.5" font-weight="700" fill="var(--text)">+(1+α)/2</text>
      <text x="255" y="102" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-cyan)">−(1−α)/2</text>
      <text x="385" y="102" font-size="10" font-weight="700" fill="var(--accent-cyan)">+(1−α)/2</text>
    </svg>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Alan Teoremi &amp; Uç Değer Testi)</div>
    <p><strong>Alan Kontrolü:</strong> \(\text{Alan}(s) = 1\), \(\text{Alan}(h) = \alpha \implies\) beklenen toplam alan \(1\cdot \alpha = \alpha\). Yamuğun alanı: \(\frac{\text{alt taban} + \text{üst taban}}{2}\cdot\text{yükseklik} = \frac{(1+\alpha)+(1-\alpha)}{2}\cdot \alpha = \frac{2}{2}\cdot\alpha = \alpha\) ✓!<br />
    <strong>Sınır Kontrolü:</strong> \(\alpha \to 0^+\) iken \(h(t) \approx \alpha\,\delta(t)\) olur ve \(g(t) \approx \alpha\operatorname{rect}(t)\) (yükseklik \(\alpha\), genişlik \(1\)) — formülümüzde de üst düzlük \(1-\alpha \to 1\), taban \(1+\alpha \to 1\), yükseklik \(\alpha\) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.10 ==================== -->
<article class="aufgabe-card" id="k1-10">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.10 — Dirac Dürtü Tarağı ile Üçgen Darbenin Konvolüsyonu (5 Periyot Durumu, a–e)</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 26 (PDF s. 32)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Es sei \(s(t)\) eine <span class="de-term" data-tr="Dirac dürtü dizisi (dürtü tarağı) — eşit aralıklarla sonsuza dek tekrarlanan birim dürtüler toplamı.">Dirac-Impulsfolge</span> und \(h(t)\) ein <span class="de-term" data-tr="Üçgen darbe — tabanı [-1, 1], tepesi (0, 1) olan birim üçgen sinyali Λ(t).">Dreieckimpuls</span>, wie im Folgenden dargestellt:</em></p>
    \[ s(t) = \sum_{n=-\infty}^{\infty} \delta(t - nT), \qquad h(t) = \Lambda(t) = \begin{cases} 1 - |t| & |t| \le 1 \\ 0 & |t| > 1 \end{cases} \]
    <p><em>Geben Sie \(g(t) = s(t) * h(t)\) für die folgenden Werte von \(T\) an:</em><br />
    <strong>a)</strong> \(T = 4\) &emsp; <strong>b)</strong> \(T = 2\) &emsp; <strong>c)</strong> \(T = \frac{3}{2}\) &emsp; <strong>d)</strong> \(T = 1\) &emsp; <strong>e)</strong> <em>Für welches \(T\) ergibt sich ein konstantes \(g(t) = 2\)?</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Her \(T\) saniyede bir ağırlığı \((1)\) olan birim dürtülerden oluşan sonsuz <span class="de-term" data-tr="Dirac dürtü tarağı — eşit T aralıklı sonsuz Dirac dürtüsü serisi.">Dirac-Impulskamm</span> sinyali \(s(t)\) ile tabanı \([-1, +1]\), tepe yüksekliği \(1\) olan birim üçgen darbe \(h(t) = \Lambda(t)\) veriliyor. (a)–(d) şıklarındaki dört farklı \(T\) periyodu için çıkış sinyali \(g(t) = s(t) * h(t)\)'yi belirleyip çiziniz; (e) şıkkında ise tüm zamanlarda sabit \(g(t) = 2\) sonucunu veren \(T\) periyodunu bulunuz.</p>
    <p style="margin-top:8px"><button type="button" class="step-btn primary" onclick="goKguSec('sec-k-labs-quiz','klab-rect-trap');return false">🧪 Bu Soruyu Canlı Lab K1'de \(T\) Sürgüsüyle Dene ▶</button></p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(s(t) = \sum_{n=-\infty}^{\infty}\delta(t - nT)\)</td><td>Dirac-Impulsfolge (Impulskamm)</td><td>\(0, \pm T, \pm 2T, \dots\) anlarında ağırlığı \(1\) olan sonsuz dürtü tarağı</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(h(t) = \Lambda(t)\)</td><td>Dreieckimpuls (Dreieckfunktion)</td><td>Tabanı \([-1, 1]\) (genişlik \(2\)), tepe noktası \((0, 1)\), alanı \(1\) olan birim üçgen</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(T\)</td><td>Impulsabstand (Periode)</td><td>Ardışık iki Dirac dürtüsü arasındaki zaman aralığı (\(T > 0\))</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(n \in \mathbb{Z}\)</td><td>Summationsindex (ganze Zahl)</td><td>Dürtüleri numaralandıran tam sayı indisi (\(\dots, -2, -1, 0, 1, 2, \dots\))</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(\bar{g}\)</td><td>Gleichanteil (Mittelwert)</td><td>Periyodik \(g(t)\) çıkışının bir periyot üzerindeki ortalama (DC — <em>Direct Current</em> / doğru akım) değeri</td><td>Boyutsuz (\(1\))</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 6</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Sıfırdan Ana Formül: Dürtü Tarağı Konvolüsyonu Sonsuz Kopya Toplamına Dönüşür</div>
      <p>Önce en temel kuralı sıfırdan hatırlatalım: herhangi bir \(h(t)\) sinyalini kaydırılmış tek bir Dirac dürtüsü \(\delta(t - t_0)\) ile konvolüsyona soktuğumuzda, \(h(t)\) sinyali bozulmadan tam \(t_0\) konumuna kopyalanır: \(h(t) * \delta(t - t_0) = h(t - t_0)\). Konvolüsyon toplama işlemi üzerine dağıldığı için (<span class="de-term" data-tr="Dağılma özelliği — bir toplamın konvolüsyonu, terimlerin ayrı ayrı konvolüsyonlarının toplamına eşittir.">Distributivgesetz</span>), sonsuz dürtü dizisini tek tek \(\Lambda(t)\) ile işleme sokabiliriz:</p>
      \[ \begin{aligned} g(t) &= s(t) * h(t) \\ &= \left[\sum_{n=-\infty}^{\infty} \delta(t - nT)\right] * \Lambda(t) \\ &= \sum_{n=-\infty}^{\infty} \left[\delta(t - nT) * \Lambda(t)\right] \\ &= \sum_{n=-\infty}^{\infty} \Lambda(t - nT) \end{aligned} \]
      <p><strong>Kritik Geometri Analizi:</strong> \(n\)'inci kopya olan \(\Lambda(t - nT)\) üçgeninin merkezi \(t = nT\)'dir. Birim üçgenin yarı taban genişliği \(1\) (toplam tabanı \(2\)) olduğuna göre:</p>
      <ul>
        <li>\(n = 0\) üçgeni \(\Lambda(t)\), yalnızca \([-1,\; +1]\) aralığında sıfırdan farklıdır.</li>
        <li>Bir sonraki \(n = 1\) üçgeni \(\Lambda(t - T)\), yalnızca \([T - 1,\; T + 1]\) aralığında sıfırdan farklıdır.</li>
      </ul>
      <p>Bu iki komşu üçgenin birbirine dokunup dokunmayacağını anlamak için \(n = 0\)'ın sağ ucu (\(+1\)) ile \(n = 1\)'in sol ucunu (\(T - 1\)) karşılaştırırız:</p>
      <ul>
        <li>\(T - 1 > 1 \iff T > 2\): Üçgenler arasında <strong>boşluk</strong> kalır (örtüşme yok).</li>
        <li>\(T - 1 = 1 \iff T = 2\): Üçgenler taban köşelerinde <strong>tam uç uca dokunur</strong> (örtüşme yok).</li>
        <li>\(T - 1 < 1 \iff T < 2\): Komşu üçgenler <strong>üst üste biner</strong> (<span class="de-term" data-tr="Üst üste binme / örtüşme — komşu darbelerin aynı zaman aralığında toplanması.">Überlappung</span>) ve değerleri nokta nokta toplanır!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hiç integral almadan, Dirac kaydırma özelliğiyle problemi "merkezleri \(nT\)'de, taban genişlikleri \(2\) olan üçgenleri zaman eksenine dizip toplama" problemine indirgedik ve \(T = 2\)'nin kritik örtüşme sınırı olduğunu bulduk.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — a) Şıkkı: \(T = 4\) (Örtüşme Yok, Boşluklu Ayrık Üçgenler)</div>
      <p>\(T = 4 > 2\) olduğundan komşu üçgenler birbirine hiç değmez. Merkezleri \(t = \dots, -4,\; 0,\; 4,\; 8, \dots\) noktalarına yerleşen üçgenlerin sıfırdan farklı olduğu aralıkları yazalım:</p>
      <ul>
        <li>\(n = -1\): \([-4 - 1,\; -4 + 1] = [-5,\; -3]\)</li>
        <li>\(n = 0\): \([-1,\; +1]\)</li>
        <li>\(n = 1\): \([4 - 1,\; 4 + 1] = [3,\; 5]\)</li>
      </ul>
      <p>Örneğin \(t \in (1,\; 3)\) aralığında hiçbir üçgen aktif değildir; dolayısıyla uzunluğu \(T - 2 = 4 - 2 = 2\) olan düz sıfır boşlukları oluşur. Sonuç:</p>
      \[ \boxed{g(t) = \sum_{n=-\infty}^{\infty} \Lambda(t - 4n)} \]
      <p><strong>Karakteristik değerler:</strong> Periyot \(T = 4\), tepe noktaları \(t = 4n\)'de yükseklik \(1\), sıfır bölgeleri \([1 + 4n,\; 3 + 4n]\), bir periyot üzerindeki ortalama değer \(\bar{g} = \frac{\text{Alan}(\Lambda)}{T} = \frac{1}{4} = 0{,}25\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(T = 4\) değeri üçgenin toplam taban genişliği olan \(2\)'nin iki katı olduğu için, sinyal zamanın tam yarısında üçgen, diğer yarısında ise \(0\) değerini alır.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — b) Şıkkı: \(T = 2\) (Tam Temas — Boşluksuz Periyodik Üçgen Dalga)</div>
      <p>Şimdi \(T = 2\) seçtiğimizde merkezler tüm çift tam sayılardadır (\(t = 2n \in \{\dots, -2,\; 0,\; 2,\; 4, \dots\}\)). Aralıkları yan yana yazalım:</p>
      <ul>
        <li>\(n = -1\): \([-3,\; -1]\)</li>
        <li>\(n = 0\): \([-1,\; +1]\)</li>
        <li>\(n = 1\): \([+1,\; +3]\)</li>
        <li>\(n = 2\): \([+3,\; +5]\)</li>
      </ul>
      <p>Görüldüğü gibi bir üçgenin bittiği tam tek sayı noktasında (\(t = \pm 1, \pm 3, \pm 5, \dots\)) bir sonraki üçgen sıfırdan başlar! Boşluk tamamen kaybolmuştur, fakat henüz üst üste binme yoktur:</p>
      \[ \boxed{g(t) = \sum_{n=-\infty}^{\infty} \Lambda(t - 2n)} \]
      <p><strong>Karakteristik değerler:</strong> Periyot \(T = 2\), \(t = 2n\) noktalarında tepe \(g(2n) = 1\), \(t = 2n + 1\) tek tam sayılarında vadi \(g(2n + 1) = 0\), ortalama değer \(\bar{g} = \frac{1}{2} = 0{,}5\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(T = 2\), bir üçgenin taban genişliğine tam eşit olan sınır değerdir; bundan daha küçük her \(T\) değerinde artık komşu üçgenler üst üste binip toplanmaya başlar.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — c) Şıkkı: \(T = \frac{3}{2} = 1{,}5\) (Örtüşme ve Düz Vadi Oluşumu!)</div>
      <p>Artık \(T = \frac{3}{2} < 2\) olduğu için komşu üçgenler üst üste biner! Merkezler \(t_n = \frac{3}{2}n \in \{\dots, -\frac{3}{2},\; 0,\; \frac{3}{2},\; 3,\; \frac{9}{2}, \dots\}\) noktalarındadır. Sinyal \(T = \frac{3}{2}\) periyotlu olduğu için yalnızca tek bir tam periyodu, yani \(t \in \left[0,\; \frac{3}{2}\right]\) aralığını adım adım incelememiz tüm zaman eksenini belirler!</p>
      <p>Bu periyotta hangi üçgenler aktif olabilir? Komşu aralıkları kontrol edelim:</p>
      <ul>
        <li>\(n = -1\): merkez \(-\frac{3}{2}\), destek \(\left[-\frac{5}{2},\; -\frac{1}{2}\right]\) \(\longrightarrow\) sağ ucu \(-\frac{1}{2} < 0\) olduğundan \(\left[0, \frac{3}{2}\right]\)'de <strong>sıfırdır</strong>.</li>
        <li>\(n = 0\): merkez \(0\), destek \([-1,\; +1]\) \(\longrightarrow\) \(0 \le t \le 1\) bölgesinde \(\Lambda(t) = 1 - t\) aktiftir.</li>
        <li>\(n = 1\): merkez \(\frac{3}{2}\), destek \(\left[\frac{1}{2},\; \frac{5}{2}\right]\) \(\longrightarrow\) \(\frac{1}{2} \le t \le \frac{3}{2}\) bölgesinde \(t - \frac{3}{2} \le 0\) olduğundan \(|t - \frac{3}{2}| = \frac{3}{2} - t\), yani \(\Lambda\!\left(t - \frac{3}{2}\right) = 1 - \left(\frac{3}{2} - t\right) = t - \frac{1}{2}\) aktiftir.</li>
        <li>\(n = 2\): merkez \(3\), destek \([2,\; 4]\) \(\longrightarrow\) sol ucu \(2 > \frac{3}{2}\) olduğundan \(\left[0, \frac{3}{2}\right]\)'de <strong>sıfırdır</strong>.</li>
      </ul>
      <p>Şimdi \(\left[0,\; \frac{3}{2}\right]\) periyodunu 3 alt bölgeye ayırıp toplayalım:</p>
      <ol>
        <li><strong>1. Alt Bölge (\(0 \le t \le \frac{1}{2}\)):</strong> Yalnız \(n = 0\) aktiftir:
          \[ g(t) = 1 - t \quad \left(g(0) = 1 \text{ noktasından } g\!\left(\frac{1}{2}\right) = \frac{1}{2}\text{'ye iner}\right) \]
        </li>
        <li><strong>2. Alt Bölge (\(\frac{1}{2} \le t \le 1\)):</strong> Hem \(n = 0\) hem \(n = 1\) aynı anda aktiftir! İkisini toplarken \(t\) terimlerinin birbirini yok etmesine dikkat et:
          \[ \begin{aligned} g(t) &= \Lambda(t) + \Lambda\!\left(t - \frac{3}{2}\right) \\ &= (1 - t) + \left(t - \frac{1}{2}\right) \\ &= \left(1 - \frac{1}{2}\right) + (-t + t) = \frac{1}{2} \quad (\textbf{SABİT DÜZ VADİ!}) \end{aligned} \]
        </li>
        <li><strong>3. Alt Bölge (\(1 \le t \le \frac{3}{2}\)):</strong> Artık \(n = 0\) bitmiştir, yalnız \(n = 1\) aktiftir:
          \[ g(t) = t - \frac{1}{2} \quad \left(g(1) = \frac{1}{2} \text{ noktasından } g\!\left(\frac{3}{2}\right) = 1\text{'e çıkar}\right) \]
        </li>
      </ol>
      <p>Özetle \(T = \frac{3}{2}\) için \(g(t)\); tabanı \(y = \frac{1}{2}\) yüksekliğinde kesintisiz düz bir zemin üzerinde, her \(\frac{3}{2}\) birim aralıkla (yani \(t = 0, \pm\frac{3}{2}, \pm 3, \dots\) merkezlerinde) taban genişliği \(1\) ve yüksekliği \(\frac{1}{2}\)'den \(1\)'e çıkan sivri üçgen tepeler oluşturur:</p>
      \[ \boxed{g(t) = \begin{cases} 1 - t & 0 \le t \le \dfrac{1}{2} \\ \dfrac{1}{2} & \dfrac{1}{2} \le t \le 1 \\ t - \dfrac{1}{2} & 1 \le t \le \dfrac{3}{2} \end{cases} \quad \left(\text{periyot } T = \frac{3}{2} \text{ ile tekrarlar}\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Örtüşme bölgesi olan \(\left[\frac{1}{2}, 1\right]\)'de birinci üçgenin eğimi \(-1\), ikinci üçgenin eğimi \(+1\) olduğu için toplam eğim \((-1) + (+1) = 0\) çıktı! Bu yüzden sivri bir çukur yerine yüksekliği tam \(\frac{1}{2}\) olan <strong>düz bir vadi tabanı</strong> oluştu.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 5 — d) Şıkkı: \(T = 1 \implies g(t) = 1\) (Tüm Zamanlarda Sabit Doğru!)</div>
      <p>Şimdi \(T = 1\) seçelim. Üçgen merkezleri tüm tam sayılardadır (\(t_n = n \in \mathbb{Z}\)) ve \(n\)'inci üçgen \([n - 1,\; n + 1]\) aralığında aktiftir. Periyot \(T = 1\) olduğundan yalnızca \(t \in [0,\; 1]\) aralığını incelemek yeterlidir:</p>
      <ul>
        <li>\(n \le -1\) için sağ uç \(n + 1 \le 0 \implies (0, 1)\) açık aralığında sıfırdır.</li>
        <li>\(n = 0\) için destek \([-1,\; 1]\): \(0 \le t \le 1\) bölgesinde \(\Lambda(t) = 1 - t\).</li>
        <li>\(n = 1\) için destek \([0,\; 2]\): \(0 \le t \le 1\) bölgesinde \(t - 1 \le 0\) olduğundan \(|t - 1| = 1 - t\), yani \(\Lambda(t - 1) = 1 - (1 - t) = 1 - 1 + t = t\).</li>
        <li>\(n \ge 2\) için sol uç \(n - 1 \ge 1 \implies (0, 1)\) açık aralığında sıfırdır.</li>
      </ul>
      <p>Şimdi aktif olan bu iki üçgeni \([0,\; 1]\) aralığındaki her \(t\) için toplayalım:</p>
      \[ g(t) = \Lambda(t) + \Lambda(t - 1) = (1 - t) + t = 1 + (-t + t) = 1 \]
      <p>Uç noktaları ayrıca kontrol edelim: \(t = 0\)'da \(\Lambda(0) + \Lambda(-1) = 1 + 0 = 1\); \(t = 1\)'de \(\Lambda(1) + \Lambda(0) = 0 + 1 = 1\). Bu sonuç her \([k,\; k + 1]\) birim aralığında birebir tekrarlandığından tüm gerçel zaman ekseninde:</p>
      \[ \boxed{g(t) = \sum_{n=-\infty}^{\infty} \Lambda(t - n) = 1 \quad \forall t \in \mathbb{R}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> c) şıkkındaki düz vadi bölgesi \(T\) küçüldükçe genişledi ve \(T = 1\) anında tepeler tamamen kaybolup her yerde bir üçgenin \(-1\) eğimi ile komşusunun \(+1\) eğimi birbirini iptal ederek kusursuz düz bir \(g(t) = 1\) doğrusu üretti!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 6 — e) Şıkkı: Sabit \(g(t) = 2\) İçin \(T = \frac{1}{2}\) Bulma ve Sıfır Dalgalanma İspatı</div>
      <p><strong>1. Aşama — Gerekli \(T\) Değerini Ortalama Değer (Alan Korunumu) ile Bulma:</strong><br />
      Her \(T\) uzunluğundaki bir periyot başına ortalama alan miktarı, tek bir \(\Lambda(t)\) üçgeninin toplam alanına (\(\int_{-\infty}^{\infty}\Lambda(u)\,\mathrm{d}u = \frac{1}{2}\cdot 2\cdot 1 = 1\)) eşittir. Bunu integralin değişken değiştirme kuralıyla (\(u = t - nT,\; \mathrm{d}u = \mathrm{d}t\)) sıfırdan gösterelim:</p>
      \[ \bar{g} = \frac{1}{T}\int_{0}^{T} \left[\sum_{n=-\infty}^{\infty} \Lambda(t - nT)\right]\mathrm{d}t = \frac{1}{T}\sum_{n=-\infty}^{\infty}\int_{-nT}^{(1-n)T}\Lambda(u)\,\mathrm{d}u = \frac{1}{T}\int_{-\infty}^{\infty}\Lambda(u)\,\mathrm{d}u = \frac{1}{T}\cdot 1 = \frac{1}{T} \]
      <p>Çıkışın her yerde sabit \(g(t) = 2\) olabilmesi için ortalama değerinin de kesinlikle \(2\) olması zorunludur:</p>
      \[ \bar{g} = \frac{1}{T} = 2 \implies \boxed{T = \frac{1}{2}} \]
      <p><strong>2. Aşama — \(T = \frac{1}{2}\) Değerinin Gerçekten Hiç Dalgalanmasız Sabit \(2\) Verdiğinin İspatı (Çift ve Tek İndis Ayırma):</strong><br />
      Ortalamanın \(2\) olması tek başına yetmez (örneğin bir dalga \(1{,}5\) ile \(2{,}5\) arasında da salınabilirdi!). Sabitliği kanıtlamak için \(n\) tam sayılarını <strong>çift</strong> (\(n = 2m\)) ve <strong>tek</strong> (\(n = 2m + 1\)) olarak iki ayrı toplama bölelim:</p>
      \[ \begin{aligned} g(t) &= \sum_{n=-\infty}^{\infty} \Lambda\!\left(t - \frac{n}{2}\right) \\ &= \sum_{m=-\infty}^{\infty} \Lambda\!\left(t - \frac{2m}{2}\right) + \sum_{m=-\infty}^{\infty} \Lambda\!\left(t - \frac{2m + 1}{2}\right) \\ &= \underbrace{\sum_{m=-\infty}^{\infty} \Lambda(t - m)}_{=\,1 \;\text{(d şıkkından!)}} + \underbrace{\sum_{m=-\infty}^{\infty} \Lambda\!\left(\left(t - \frac{1}{2}\right) - m\right)}_{=\,1 \;\text{(d şıkkının } \frac{1}{2} \text{ kaydırılmışı!)}} \\ &= 1 + 1 = \boxed{2 \quad \forall t \in \mathbb{R}} \end{aligned} \]
      <p><strong>Doğrudan Aralık Kontrolü (\(t \in \left[0,\; \frac{1}{2}\right]\)):</strong> Bu aralıkta tam \(4\) üçgen aynı anda aktiftir (\(n = -1, 0, 1, 2\)):</p>
      <ul>
        <li>\(n = -1\) (destek \(\left[-\frac{3}{2}, \frac{1}{2}\right]\)): \(\Lambda\!\left(t + \frac{1}{2}\right) = 1 - \left(t + \frac{1}{2}\right) = \frac{1}{2} - t\)</li>
        <li>\(n = 0\) (destek \([-1, 1]\)): \(\Lambda(t) = 1 - t\)</li>
        <li>\(n = 1\) (destek \(\left[-\frac{1}{2}, \frac{3}{2}\right]\)): \(\Lambda\!\left(t - \frac{1}{2}\right) = 1 - \left(\frac{1}{2} - t\right) = \frac{1}{2} + t\)</li>
        <li>\(n = 2\) (destek \([0, 2]\)): \(\Lambda(t - 1) = 1 - (1 - t) = t\)</li>
      </ul>
      \[ g(t) = \left(\frac{1}{2} - t\right) + (1 - t) + \left(\frac{1}{2} + t\right) + t = \left(\frac{1}{2} + 1 + \frac{1}{2}\right) + (-t - t + t + t) = 2 + 0 = 2 \;\checkmark \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(T = \frac{1}{2}\) periyotlu dürtü tarağını iki adet \(T = 1\) periyotlu alt tarağın toplamı olarak parçaladık; her biri d) şıkkından sabit \(1\) verdiği için toplamları her \(t\) anında kusursuz biçimde \(1 + 1 = 2\) çıktı! (Genel kural: herhangi bir pozitif tam sayı \(k \in \mathbb{N}\) için \(T = \frac{1}{k}\) seçilirse \(g(t) = k\) sabit çıkışı elde edilir.)</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 880 582" width="880" height="582" role="img" aria-label="Aufgabe 1.10 giriş sinyalleri ve T=4, 2, 3/2, 1, 1/2 için beş çıkış grafiği">
      <defs>
        <marker id="k1-10-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
        <marker id="k1-10-dir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- 6 panel frames -->
      <rect x="8" y="8" width="426" height="180" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="446" y="8" width="426" height="180" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="8" y="200" width="426" height="180" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="446" y="200" width="426" height="180" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="8" y="392" width="426" height="180" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="446" y="392" width="426" height="180" rx="10" fill="var(--surface)" stroke="var(--border)" />

      <!-- PANEL 1: Inputs s(t) and h(t) -->
      <text x="221" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Girişler: s(t) = ∑δ(t − nT) ve h(t) = Λ(t)</text>
      <!-- Left mini-axis: Dirac comb -->
      <line x1="22" y1="154" x2="226" y2="154" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <line x1="122" y1="170" x2="122" y2="48" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <text x="224" y="168" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="130" y="56" font-size="10.5" font-weight="700" fill="var(--accent-red)">s(t)</text>
      <text x="34" y="122" font-size="11" font-weight="700" fill="var(--text-muted)">···</text>
      <text x="200" y="122" font-size="11" font-weight="700" fill="var(--text-muted)">···</text>
      <!-- 5 Dirac arrows at x = 62, 92, 122, 152, 182 -->
      <line x1="62" y1="154" x2="62" y2="88" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k1-10-dir)" />
      <line x1="92" y1="154" x2="92" y2="88" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k1-10-dir)" />
      <line x1="122" y1="154" x2="122" y2="88" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k1-10-dir)" />
      <line x1="152" y1="154" x2="152" y2="88" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k1-10-dir)" />
      <line x1="182" y1="154" x2="182" y2="88" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k1-10-dir)" />
      <text x="62" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">−2T</text>
      <text x="92" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">−T</text>
      <text x="122" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">0</text>
      <text x="152" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">T</text>
      <text x="182" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">2T</text>
      <text x="132" y="82" font-size="9.5" font-weight="700" fill="var(--accent-red)">(1)</text>
      <!-- Convolution star -->
      <text x="242" y="122" text-anchor="middle" font-size="18" font-weight="800" fill="var(--rwth-blue)">∗</text>
      <!-- Right mini-axis: Lambda(t) -->
      <line x1="258" y1="154" x2="418" y2="154" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <line x1="336" y1="170" x2="336" y2="48" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <text x="416" y="168" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="344" y="58" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">h(t) = Λ(t)</text>
      <polygon points="292,154 336,84 380,154" fill="var(--rwth-blue)" fill-opacity="0.14" />
      <polyline points="266,154 292,154 336,84 380,154 406,154" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" stroke-linejoin="round" />
      <text x="292" y="169" text-anchor="middle" font-size="10" fill="var(--text)">−1</text>
      <text x="380" y="169" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="328" y="88" text-anchor="end" font-size="10" font-weight="700" fill="var(--rwth-blue)">1</text>

      <!-- PANEL 2: (a) T = 4 -->
      <text x="659" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">a) T = 4: Ayrık Üçgenler (Örtüşme Yok, Boşluk = 2)</text>
      <line x1="468" y1="154" x2="858" y2="154" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <line x1="596" y1="172" x2="596" y2="46" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <text x="856" y="169" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="604" y="56" font-size="10.5" font-weight="700" fill="var(--accent-green)">g(t)</text>
      <text x="588" y="88" text-anchor="end" font-size="10" font-weight="700" fill="var(--text)">1</text>
      <text x="508" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="552" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">−1</text>
      <text x="640" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">1</text>
      <text x="684" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">2</text>
      <text x="728" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">3</text>
      <text x="772" y="169" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">4</text>
      <text x="816" y="169" text-anchor="middle" font-size="9.5" fill="var(--text)">5</text>
      <polygon points="552,154 596,84 640,154" fill="var(--accent-green)" fill-opacity="0.14" />
      <polygon points="728,154 772,84 816,154" fill="var(--accent-green)" fill-opacity="0.14" />
      <polyline points="486.0,154.0 552.0,154.0 596.0,84.0 640.0,154.0 728.0,154.0 772.0,84.0 816.0,154.0 838.0,154.0" fill="none" stroke="var(--accent-green)" stroke-width="2.5" stroke-linejoin="round" />
      <text x="684" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">Boşluk (g=0)</text>
      <text x="472" y="128" font-size="11" font-weight="700" fill="var(--text-muted)">···</text>
      <text x="842" y="128" font-size="11" font-weight="700" fill="var(--text-muted)">···</text>

      <!-- PANEL 3: (b) T = 2 -->
      <text x="221" y="220" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">b) T = 2: Tam Temas — Periyodik Üçgen Dalga (0 ↔ 1)</text>
      <line x1="30" y1="346" x2="420" y2="346" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <line x1="158" y1="364" x2="158" y2="238" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <text x="418" y="361" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="166" y="248" font-size="10.5" font-weight="700" fill="var(--accent-green)">g(t)</text>
      <text x="150" y="280" text-anchor="end" font-size="10" font-weight="700" fill="var(--text)">1</text>
      <text x="70" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="114" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">−1</text>
      <text x="202" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">1</text>
      <text x="246" y="361" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">2</text>
      <text x="290" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">3</text>
      <text x="334" y="361" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">4</text>
      <text x="378" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">5</text>
      <polyline points="48.0,311.0 70.0,276.0 114.0,346.0 158.0,276.0 202.0,346.0 246.0,276.0 290.0,346.0 334.0,276.0 378.0,346.0 400.0,311.0" fill="none" stroke="var(--accent-green)" stroke-width="2.5" stroke-linejoin="round" />
      <circle cx="114" cy="346" r="3" fill="var(--accent-amber)" />
      <circle cx="202" cy="346" r="3" fill="var(--accent-amber)" />
      <circle cx="290" cy="346" r="3" fill="var(--accent-amber)" />
      <circle cx="378" cy="346" r="3" fill="var(--accent-amber)" />
      <text x="34" y="320" font-size="11" font-weight="700" fill="var(--text-muted)">···</text>
      <text x="404" y="320" font-size="11" font-weight="700" fill="var(--text-muted)">···</text>

      <!-- PANEL 4: (c) T = 3/2 -->
      <text x="659" y="220" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">c) T = 3/2: Örtüşme → Düz Vadi (0,5) &amp; Sivri Tepeler (1)</text>
      <line x1="468" y1="346" x2="858" y2="346" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <line x1="596" y1="364" x2="596" y2="238" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <text x="856" y="361" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="604" y="248" font-size="10.5" font-weight="700" fill="var(--accent-green)">g(t)</text>
      <text x="588" y="280" text-anchor="end" font-size="10" font-weight="700" fill="var(--text)">1</text>
      <text x="588" y="315" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--accent-amber)">0,5</text>
      <line x1="486" y1="311" x2="840" y2="311" stroke="var(--accent-amber)" stroke-width="1" stroke-dasharray="3,3" />
      <text x="508" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="552" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">−1</text>
      <text x="640" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">1</text>
      <text x="662" y="373" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">3/2</text>
      <text x="684" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">2</text>
      <text x="728" y="361" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">3</text>
      <text x="772" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">4</text>
      <text x="816" y="361" text-anchor="middle" font-size="9.5" fill="var(--text)">5</text>
      <!-- Dashed individual triangles -->
      <polyline points="486.0,346.0 530.0,276.0 574.0,346.0" fill="none" stroke="var(--accent-cyan)" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.65" />
      <polyline points="552.0,346.0 596.0,276.0 640.0,346.0" fill="none" stroke="var(--accent-amber)" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.65" />
      <polyline points="618.0,346.0 662.0,276.0 706.0,346.0" fill="none" stroke="var(--accent-cyan)" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.65" />
      <polyline points="684.0,346.0 728.0,276.0 772.0,346.0" fill="none" stroke="var(--accent-amber)" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.65" />
      <polyline points="750.0,346.0 794.0,276.0 838.0,346.0" fill="none" stroke="var(--accent-cyan)" stroke-width="1.2" stroke-dasharray="4,3" opacity="0.65" />
      <!-- Bold resultant g(t) -->
      <polyline points="486.0,311.0 508.0,311.0 530.0,276.0 552.0,311.0 574.0,311.0 596.0,276.0 618.0,311.0 640.0,311.0 662.0,276.0 684.0,311.0 706.0,311.0 728.0,276.0 750.0,311.0 772.0,311.0 794.0,276.0 816.0,311.0 838.0,311.0" fill="none" stroke="var(--accent-green)" stroke-width="2.7" stroke-linejoin="round" />
      <text x="695" y="258" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">(−1)+(+1)=0 → düz vadi!</text>

      <!-- PANEL 5: (d) T = 1 -> g(t) = 1 -->
      <text x="221" y="412" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">d) T = 1: Tam Örtüşme ⇒ Sabit g(t) = 1 (∀t ∈ ℝ)</text>
      <line x1="30" y1="538" x2="420" y2="538" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <line x1="158" y1="556" x2="158" y2="428" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <text x="418" y="553" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="166" y="438" font-size="10.5" font-weight="700" fill="var(--accent-green)">g(t)</text>
      <text x="150" y="494" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-green)">1</text>
      <text x="150" y="446" text-anchor="end" font-size="9.5" fill="var(--text-muted)">2</text>
      <text x="70" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="114" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">−1</text>
      <text x="202" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">1</text>
      <text x="246" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">2</text>
      <text x="290" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">3</text>
      <text x="334" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">4</text>
      <text x="378" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">5</text>
      <!-- Dashed triangles at n = -2..5 -->
      <polyline points="48.0,514.0 70.0,490.0 114.0,538.0" fill="none" stroke="var(--accent-cyan)" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.65" />
      <polyline points="70.0,538.0 114.0,490.0 158.0,538.0" fill="none" stroke="var(--accent-amber)" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.65" />
      <polyline points="114.0,538.0 158.0,490.0 202.0,538.0" fill="none" stroke="var(--accent-cyan)" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.65" />
      <polyline points="158.0,538.0 202.0,490.0 246.0,538.0" fill="none" stroke="var(--accent-amber)" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.65" />
      <polyline points="202.0,538.0 246.0,490.0 290.0,538.0" fill="none" stroke="var(--accent-cyan)" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.65" />
      <polyline points="246.0,538.0 290.0,490.0 334.0,538.0" fill="none" stroke="var(--accent-amber)" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.65" />
      <polyline points="290.0,538.0 334.0,490.0 378.0,538.0" fill="none" stroke="var(--accent-cyan)" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.65" />
      <polyline points="334.0,538.0 378.0,490.0 400.0,514.0" fill="none" stroke="var(--accent-amber)" stroke-width="1.1" stroke-dasharray="3,3" opacity="0.65" />
      <!-- Constant g(t) = 1 -->
      <line x1="48" y1="490" x2="400" y2="490" stroke="var(--accent-green)" stroke-width="3" />
      <text x="290" y="472" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">g(t) = (1 − t) + t = 1 (Sabit!)</text>

      <!-- PANEL 6: (e) T = 1/2 -> g(t) = 2 -->
      <text x="659" y="412" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">e) T = 1/2: Çift + Tek Alt Tarak ⇒ Sabit g(t) = 2</text>
      <line x1="468" y1="538" x2="858" y2="538" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <line x1="596" y1="556" x2="596" y2="424" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-10-ax)" />
      <text x="856" y="553" text-anchor="end" font-size="10.5" fill="var(--text)">t</text>
      <text x="604" y="434" font-size="10.5" font-weight="700" fill="var(--accent-green)">g(t)</text>
      <text x="588" y="494" text-anchor="end" font-size="10" font-weight="700" fill="var(--text-muted)">1</text>
      <text x="588" y="446" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-green)">2</text>
      <text x="508" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="552" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">−1</text>
      <text x="640" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">1</text>
      <text x="684" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">2</text>
      <text x="728" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">3</text>
      <text x="772" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">4</text>
      <text x="816" y="553" text-anchor="middle" font-size="9.5" fill="var(--text)">5</text>
      <!-- Two sub-comb contributions = 1 each -->
      <rect x="486" y="490" width="352" height="48" fill="var(--accent-cyan)" fill-opacity="0.12" />
      <rect x="486" y="442" width="352" height="48" fill="var(--accent-amber)" fill-opacity="0.12" />
      <line x1="486" y1="490" x2="838" y2="490" stroke="var(--accent-cyan)" stroke-width="1.6" stroke-dasharray="5,4" />
      <line x1="486" y1="442" x2="838" y2="442" stroke="var(--accent-green)" stroke-width="3.2" />
      <text x="720" y="518" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">Çift indisler (n=2m): Toplam = 1</text>
      <text x="720" y="471" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-amber)">Tek indisler (n=2m+1): Toplam = 1</text>
      <text x="730" y="434" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">g(t) = 1 + 1 = 2 ✓</text>
    </svg>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (İki Sinsi Sınav Tuzağı):</strong><br />
    1) <strong>c) şıkkında (\(T = 3/2\)) dalganın tabanı sivri veya yuvarlak değildir!</strong> Örtüşme aralığında \(1 - t\) ile \(t - \frac{1}{2}\) toplandığı için \(t\) yok olur ve \(\left[\frac{1}{2}, 1\right]\) aralığında tam yatay, düz bir \(y = \frac{1}{2}\) zemini oluşur.<br />
    2) <strong>"Ortalama değer \(c\) ise çıkış hep sabit \(c\)'dir" yanılgısına düşme!</strong> Örneğin \(T = \frac{3}{4}\) seçersen ortalama \(\bar{g} = \frac{4}{3}\) çıkar, fakat çıkış sabit DEĞİLDİR (dalgalı çıkar)! Bir üçgen tarağının sabit çıkış vermesi için \(T = \frac{1}{k}\) (\(k \in \mathbb{N}\)) tam kesir koşulu gerekir.
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (5 Durumun Tamamında Ortalama Değer &amp; Alan Kontrolü)</div>
    <p>Her bir periyotta \(g(t)\) eğrisinin altındaki alan, daima tek bir \(\Lambda(t)\) darbesinin alanına (\(= 1\)) eşit ve ortalama değer \(\bar{g} = \frac{1}{T}\) olmalıdır:<br />
    <strong>a)</strong> \(T = 4 \Rightarrow\) alan \(1\), ortalama \(\frac{1}{4} = 0{,}25\) ✓ &nbsp;|&nbsp;
    <strong>b)</strong> \(T = 2 \Rightarrow\) alan \(\frac{1}{2}\cdot 2\cdot 1 = 1\), ortalama \(\frac{1}{2} = 0{,}5\) ✓ &nbsp;|&nbsp;
    <strong>c)</strong> \(T = \frac{3}{2} \Rightarrow\) düz taban alanı \(\frac{1}{2}\cdot\frac{3}{2} = \frac{3}{4}\) + tepe üçgeni alanı \(\frac{1}{2}\cdot 1\cdot\frac{1}{2} = \frac{1}{4} \implies\) toplam \(\frac{3}{4}+\frac{1}{4} = 1\), ortalama \(\frac{2}{3}\) ✓ &nbsp;|&nbsp;
    <strong>d)</strong> \(T = 1 \Rightarrow\) \(1 \cdot 1 = 1\), sabit \(1\) ✓ &nbsp;|&nbsp;
    <strong>e)</strong> \(T = \frac{1}{2} \Rightarrow\) \(2 \cdot \frac{1}{2} = 1\), sabit \(2\) ✓! Beş durum da tam tutarlı!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.12 ==================== -->
<article class="aufgabe-card" id="k1-12">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.12 — Kompleks Üstel Sinyalin Dikdörtgen Darbeyle Konvolüsyonu &amp; Sıfır Frekansları</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 27 (PDF s. 33)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Das Signal \(s(t) = e^{j2\pi f_0 t}\) werde in ein System der Impulsantwort \(h(t) = \operatorname{rect}(t)\) eingespeist. Ermitteln Sie einen Ausdruck für Werte von \(f_0\), so dass \(g(t) = s(t) * h(t) = 0\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(s(t) = e^{j2\pi f_0 t}\) kompleks üstel giriş sinyali, dürtü yanıtı \(h(t) = \operatorname{rect}(t)\) olan bir LTI (<em>Linear Time-Invariant</em> — doğrusal ve zamanla değişmez) sisteme veriliyor. Çıkış sinyalinin tüm zamanlar için sıfır olmasını (\(g(t) = s(t) * h(t) = 0\)) sağlayan \(f_0\) frekans değerleri için genel bir ifade bulunuz.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(j\)</td><td>Imaginäre Einheit</td><td>Sanal birim (\(j^2 = -1\); elektrik mühendisliğinde akım \(i\) ile karışmaması için \(j\) kullanılır)</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(f_0\)</td><td>Frequenz (Signalfrequenz)</td><td>Giriş sinyalinin saniyedeki tam salınım (tur) sayısı</td><td>\(\text{Hz} = \text{s}^{-1}\)</td></tr>
        <tr><td>\(s(t) = e^{j2\pi f_0 t}\)</td><td>Komplexe Exponentialfunktion</td><td>Euler formülüyle \(\cos(2\pi f_0 t) + j\sin(2\pi f_0 t)\); LTI sistemlerin özfonksiyonu</td><td>Sinyale bağlı (ör. \(\text{V}\))</td></tr>
        <tr><td>\(h(t) = \operatorname{rect}(t)\)</td><td>Rechteckimpuls</td><td>\(|t| < \frac{1}{2}\) aralığında \(1\), \(|t| > \frac{1}{2}\) için \(0\) olan \(1\,\text{s}\) genişlikli hareketli ortalama penceresi</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(\operatorname{si}(x)\)</td><td>Spaltfunktion</td><td>ET3/IENT standart yarık fonksiyonu: \(x \neq 0\) için \(\frac{\sin x}{x}\), \(x = 0\) için \(1\)</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(k \in \mathbb{Z}\setminus\{0\}\)</td><td>Ganze Zahl ungleich Null</td><td>Sıfır hariç tüm tam sayılar (\(\dots, -3, -2, -1, +1, +2, +3, \dots\))</td><td>Boyutsuz (\(1\))</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Sıfırdan Ön Bilgiler: Euler Formülü, Sinüs Özdeşliği ve \(\operatorname{si}(x)\) Tanımı</div>
      <p>İntegrale geçmeden önce kullanacağımız üç temel matematik taşını sıfırdan netleştirelim:</p>
      <ol>
        <li><strong>Euler Formülü (<span class="de-term" data-tr="Euler özdeşliği — kompleks üstel fonksiyonu kosinüs ve sinüse bağlayan temel eşitlik.">Euler'sche Formel</span>):</strong> Her gerçel \(\varphi\) açısı için \(e^{j\varphi} = \cos(\varphi) + j\sin(\varphi)\) ve \(\varphi\) yerine \(-\varphi\) yazarsak (\(\cos\) çift, \(\sin\) tek fonksiyon olduğundan) \(e^{-j\varphi} = \cos(\varphi) - j\sin(\varphi)\) elde edilir. İki denklemi birbirinden çıkaralım:
          \[ e^{j\varphi} - e^{-j\varphi} = \left[\cos(\varphi) + j\sin(\varphi)\right] - \left[\cos(\varphi) - j\sin(\varphi)\right] = 2j\sin(\varphi) \]
          Her iki tarafı \(2j\)'ye bölersek meşhur sinüs özdeşliği doğar:
          \[ \sin(\varphi) = \frac{e^{j\varphi} - e^{-j\varphi}}{2j} \]
        </li>
        <li><strong>Kompleks Üstelin Genliği Asla Sıfır Olmaz:</strong> \(\left|e^{j2\pi f_0 t}\right| = \sqrt{\cos^2(2\pi f_0 t) + \sin^2(2\pi f_0 t)} = \sqrt{1} = 1 \neq 0\). Yani \(e^{j2\pi f_0 t}\) çarpanı karmaşık düzlemde daima birim çember üzerinde döner ve <strong>hiçbir zaman \(0\) olamaz</strong>.</li>
        <li><strong>Yarık Fonksiyonu (<span class="de-term" data-tr="Yarık fonksiyonu — sin(x)/x olarak tanımlanan, x=0 noktasında limiti 1 olan temel ET3 fonksiyonu.">Spaltfunktion</span>):</strong>
          \[ \operatorname{si}(x) = \begin{cases} \dfrac{\sin(x)}{x} & x \neq 0 \\ 1 & x = 0 \end{cases} \]
        </li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegralin sonunda karşımıza \(e^{j\pi f_0} - e^{-j\pi f_0}\) farkı çıkacak; bunu doğrudan \(2j\sin(\pi f_0)\) yapabilmek ve \(x = 0\) anında \(\operatorname{si}(0) = 1\) olduğunu kanıtlayabilmek için temel taşları önceden hazırladık.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — Konvolüsyon İntegralini Kur ve Özfonksiyon Özelliğini Gör</div>
      <p>Konvolüsyonun değişme özelliğiyle (\(s * h = h * s\)) integrali \(h(\tau) = \operatorname{rect}(\tau)\) sabit kalacak biçimde yazalım (çünkü \(\operatorname{rect}(\tau)\) integral sınırlarını hemen \(-\frac{1}{2}\) ile \(+\frac{1}{2}\) arasına daraltır!):</p>
      \[ g(t) = h(t) * s(t) = \int_{-\infty}^{\infty} \operatorname{rect}(\tau)\,e^{j2\pi f_0 (t - \tau)}\,\mathrm{d}\tau \]
      <p>\(\operatorname{rect}(\tau)\) yalnızca \(-\frac{1}{2} < \tau < +\frac{1}{2}\) aralığında \(1\), dışında \(0\) olduğu için integral sınırları \(-\frac{1}{2}\) ve \(+\frac{1}{2}\) olur. Ardından üslü sayıların çarpım kuralıyla \(e^{j2\pi f_0(t - \tau)} = e^{j2\pi f_0 t}\cdot e^{-j2\pi f_0 \tau}\) ayırıp, integral değişkeni \(\tau\)'ya bağlı olmayan \(e^{j2\pi f_0 t}\) çarpanını integralin <strong>dışına</strong> alırız:</p>
      \[ g(t) = \int_{-\frac{1}{2}}^{+\frac{1}{2}} 1\cdot e^{j2\pi f_0 t}\,e^{-j2\pi f_0 \tau}\,\mathrm{d}\tau = e^{j2\pi f_0 t}\cdot \underbrace{\int_{-\frac{1}{2}}^{+\frac{1}{2}} e^{-j2\pi f_0 \tau}\,\mathrm{d}\tau}_{=\,H(f_0)\;\text{(zamandan bağımsız sabit!)}} \]
      <p>Gördüğün bu muhteşem yapı, \(e^{j2\pi f_0 t}\) sinyalinin her LTI sistemin bir <span class="de-term" data-tr="Özfonksiyon — bir LTI sisteme girince şekli ve frekansı değişmeyip yalnızca tek bir kompleks katsayı H(f0) ile çarpılarak çıkan sinyal.">Eigenfunktion</span> (özfonksiyonu) olduğunu ispatlar: giriş sinyali \(e^{j2\pi f_0 t}\) bozulmadan aynen dışarı çıkar, sadece zamandan bağımsız bir \(H(f_0)\) sayısıyla (<span class="de-term" data-tr="Frekans yanıtı / transfer fonksiyonu — sistemin f0 frekansındaki kompleks kazancı.">Frequenzgang</span>) çarpılır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\tau\)'ya bağlı olmayan \(e^{j2\pi f_0 t}\)'yi dışarı çıkararak zaman değişkeni \(t\) ile frekans parametresi \(f_0\)'ı birbirinden tamamen ayırdık.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — Kritik Durum Ayrımı: Önce \(f_0 = 0\) Durumunu Ayrı Test Et!</div>
      <p>İntegralde \(\int e^{a\tau}\,\mathrm{d}\tau = \frac{1}{a}e^{a\tau}\) kuralını uygulayabilmek için \(a = -j2\pi f_0 \neq 0\) olmalıdır — çünkü matematikte <strong>sıfıra bölmek yasaktır!</strong> Bu yüzden önce \(f_0 = 0\) durumunu doğrudan integralin içine koyarak hesaplayalım:</p>
      \[ f_0 = 0 \implies H(0) = \int_{-\frac{1}{2}}^{+\frac{1}{2}} e^{-j2\pi \cdot 0 \cdot \tau}\,\mathrm{d}\tau = \int_{-\frac{1}{2}}^{+\frac{1}{2}} e^{0}\,\mathrm{d}\tau = \int_{-\frac{1}{2}}^{+\frac{1}{2}} 1\,\mathrm{d}\tau = \left[\tau\right]_{-\frac{1}{2}}^{+\frac{1}{2}} = \frac{1}{2} - \left(-\frac{1}{2}\right) = 1 \]
      <p>Dolayısıyla \(f_0 = 0\) için çıkış sinyali:</p>
      \[ g(t) = e^{0}\cdot 1 = 1 \neq 0 \]
      <p><strong>Sonuç:</strong> \(f_0 = 0\) kesinlikle bir çözüm <strong>DEĞİLDİR!</strong> Fiziksel anlamı da çok nettir: \(f_0 = 0\) demek girişin sabit doğru akım \(s(t) = 1\) olması demektir; genişliği \(1\) olan \(\operatorname{rect}(t)\) penceresi \(1\) sabitinin ortalamasını alınca sonuç \(1\) çıkar, sıfır çıkmaz!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sıfıra bölme hatasından kaçınmak ve RWTH sınavlarının en meşhur puan tuzağı olan \(f_0 = 0\) durumunu baştan elemek için \(f_0 = 0\)'ı ayrı inceledik.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — Genel Durum \(f_0 \neq 0\): İntegrali Satır Satır Hesapla ve \(\operatorname{si}(\pi f_0)\)'a Dönüştür</div>
      <p>Artık \(f_0 \neq 0\) olduğundan \(a = -j2\pi f_0 \neq 0\) güvenle paydaya gelebilir. Her cebirsel adımı atlamadan yazalım:</p>
      \[ \begin{aligned} H(f_0) &= \int_{-\frac{1}{2}}^{+\frac{1}{2}} e^{-j2\pi f_0 \tau}\,\mathrm{d}\tau \\ &= \left[\frac{e^{-j2\pi f_0 \tau}}{-j2\pi f_0}\right]_{-\frac{1}{2}}^{+\frac{1}{2}} && \left(\int e^{a\tau}\,\mathrm{d}\tau = \frac{e^{a\tau}}{a}\right) \\ &= \frac{e^{-j2\pi f_0 \cdot \left(+\frac{1}{2}\right)} - e^{-j2\pi f_0 \cdot \left(-\frac{1}{2}\right)}}{-j2\pi f_0} && (\text{üst sınır } - \text{ alt sınır}) \\ &= \frac{e^{-j\pi f_0} - e^{+j\pi f_0}}{-j2\pi f_0} && \left(2\cdot\frac{1}{2} = 1\text{ ve } (-)\cdot(-) = (+)\right) \\ &= \frac{(-1)\cdot\left(e^{-j\pi f_0} - e^{+j\pi f_0}\right)}{(-1)\cdot(-j2\pi f_0)} && (\text{pay ve paydayı } -1 \text{ ile çarptık}) \\ &= \frac{e^{+j\pi f_0} - e^{-j\pi f_0}}{j2\pi f_0} \\ &= \frac{1}{\pi f_0}\cdot \underbrace{\frac{e^{j\pi f_0} - e^{-j\pi f_0}}{2j}}_{=\,\sin(\pi f_0)} && (\text{Adım 1 Euler sinüs özdeşliği!}) \\ &= \frac{\sin(\pi f_0)}{\pi f_0} = \operatorname{si}(\pi f_0) = \operatorname{si}\!\left(\frac{2\pi f_0}{2}\right) \end{aligned} \]
      <p>Adım 3'te bulduğumuz \(H(0) = 1 = \operatorname{si}(0)\) sonucuyla birleştirdiğimizde, <strong>tüm gerçel \(f_0 \in \mathbb{R}\) değerleri için</strong> geçerli tam çıkış formülü şudur:</p>
      \[ g(t) = e^{j2\pi f_0 t}\cdot \operatorname{si}(\pi f_0) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pay ve paydayı \(-1\) ile çarparak paydaki ifadeyi tam Euler sinüs formuna (\(e^{+j\varphi} - e^{-j\varphi}\)) getirdik, paydadaki \(2j\)'yi sinüsün altına ayırarak sanal birim \(j\)'den tamamen kurtulduk ve gerçel değerli \(\operatorname{si}(\pi f_0)\) katsayısını bulduk.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 5 — \(g(t) = 0\) Denklemini Çöz ve Nihai Frekans Kümesini Yaz</div>
      <p>Şimdi \(g(t) = e^{j2\pi f_0 t}\cdot \operatorname{si}(\pi f_0) = 0\) eşitliğini sağlayan tüm \(f_0\) değerlerini bulalım:</p>
      <ol>
        <li>Adım 1'de gösterdiğimiz gibi \(\left|e^{j2\pi f_0 t}\right| = 1 \neq 0\) olduğundan birinci çarpan asla sıfır olamaz. Bu yüzden ikinci çarpan sıfır olmalıdır:
          \[ g(t) = 0 \iff \operatorname{si}(\pi f_0) = 0 \]
        </li>
        <li>Adım 3'ten \(\operatorname{si}(0) = 1 \neq 0\) olduğundan \(f_0 \neq 0\) şartı zorunludur. Bu şart altında \(\frac{\sin(\pi f_0)}{\pi f_0} = 0\) olması için pay sıfır olmalıdır:
          \[ \sin(\pi f_0) = 0 \quad \text{ve} \quad f_0 \neq 0 \]
        </li>
        <li>Sinüs fonksiyonu hangi açılarda sıfırdır? Yalnızca \(\pi\)'nin tam sayı katlarında (\(\theta = k\pi,\; k \in \mathbb{Z}\))!
          \[ \pi f_0 = k\pi \quad (k \in \mathbb{Z},\; k \neq 0) \]
        </li>
        <li>Eşitliğin her iki tarafını pozitif \(\pi\) sayısına bölersek:
          \[ \boxed{f_0 = k, \qquad k \in \mathbb{Z}\setminus\{0\} \quad (\text{yani } f_0 \in \{\dots, -3, -2, -1, +1, +2, +3, \dots\})} \]
        </li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\sin(\pi f_0) = 0\) denkleminin \(f_0 = 0\) kökünü \(\operatorname{si}(0) = 1 \neq 0\) nedeniyle dikkatle çıkardık; geriye sıfır dışındaki tüm pozitif ve negatif tam sayı frekansları kaldı.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 235" width="680" height="235" role="img" aria-label="Aufgabe 1.12 frekans yanıtı H(f0) = si(pi f0) grafiği ve sıfır noktaları">
      <defs>
        <marker id="k1-12-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
      </defs>
      <text x="340" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 1.12: H(f₀) = si(π·f₀) = sin(π·f₀)/(π·f₀) ve Sıfır Noktaları</text>
      <!-- Axes -->
      <line x1="36" y1="162" x2="650" y2="162" stroke="var(--text)" stroke-width="1.4" marker-end="url(#k1-12-ax)" />
      <line x1="340" y1="214" x2="340" y2="36" stroke="var(--text)" stroke-width="1.4" marker-end="url(#k1-12-ax)" />
      <text x="646" y="180" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">f₀</text>
      <text x="350" y="46" font-size="12" font-weight="700" fill="var(--rwth-blue)">H(f₀)</text>
      <!-- Reference height 1 -->
      <line x1="334" y1="58" x2="346" y2="58" stroke="var(--accent-red)" stroke-width="1.6" />
      <text x="328" y="62" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--accent-red)">1</text>
      <!-- Zero ticks -->
      <text x="94" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-green)">−3</text>
      <text x="176" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-green)">−2</text>
      <text x="258" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-green)">−1</text>
      <text x="422" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-green)">+1</text>
      <text x="504" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-green)">+2</text>
      <text x="586" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-green)">+3</text>
      <!-- Exact si(pi f0) polyline -->
      <polyline points="53.0,171.5 57.1,171.5 61.2,171.3 65.3,170.8 69.4,170.1 73.5,169.2 77.6,168.1 81.7,166.8 85.8,165.3 89.9,163.7 94.0,162.0 98.1,160.2 102.2,158.5 106.3,156.7 110.4,155.1 114.5,153.5 118.6,152.1 122.7,150.9 126.8,149.9 130.9,149.2 135.0,148.8 139.1,148.7 143.2,148.9 147.3,149.4 151.4,150.4 155.5,151.6 159.6,153.2 163.7,155.0 167.8,157.1 171.9,159.5 176.0,162.0 180.1,164.7 184.2,167.4 188.3,170.1 192.4,172.8 196.5,175.4 200.6,177.8 204.7,179.9 208.8,181.7 212.9,183.1 217.0,184.1 221.1,184.5 225.2,184.5 229.3,183.8 233.4,182.6 237.5,180.7 241.6,178.2 245.7,175.1 249.8,171.3 253.9,166.9 258.0,162.0 262.1,156.5 266.2,150.6 270.3,144.3 274.4,137.7 278.5,130.8 282.6,123.7 286.7,116.6 290.8,109.5 294.9,102.6 299.0,95.8 303.1,89.3 307.2,83.3 311.3,77.7 315.4,72.7 319.5,68.4 323.6,64.7 327.7,61.8 331.8,59.7 335.9,58.4 340.0,58.0 344.1,58.4 348.2,59.7 352.3,61.8 356.4,64.7 360.5,68.4 364.6,72.7 368.7,77.7 372.8,83.3 376.9,89.3 381.0,95.8 385.1,102.6 389.2,109.5 393.3,116.6 397.4,123.7 401.5,130.8 405.6,137.7 409.7,144.3 413.8,150.6 417.9,156.5 422.0,162.0 426.1,166.9 430.2,171.3 434.3,175.1 438.4,178.2 442.5,180.7 446.6,182.6 450.7,183.8 454.8,184.5 458.9,184.5 463.0,184.1 467.1,183.1 471.2,181.7 475.3,179.9 479.4,177.8 483.5,175.4 487.6,172.8 491.7,170.1 495.8,167.4 499.9,164.7 504.0,162.0 508.1,159.5 512.2,157.1 516.3,155.0 520.4,153.2 524.5,151.6 528.6,150.4 532.7,149.4 536.8,148.9 540.9,148.7 545.0,148.8 549.1,149.2 553.2,149.9 557.3,150.9 561.4,152.1 565.5,153.5 569.6,155.1 573.7,156.7 577.8,158.5 581.9,160.2 586.0,162.0 590.1,163.7 594.2,165.3 598.3,166.8 602.4,168.1 606.5,169.2 610.6,170.1 614.7,170.8 618.8,171.3 622.9,171.5 627.0,171.5" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- Peak marker at f0 = 0 (NOT a solution!) -->
      <circle cx="340" cy="58" r="5" fill="var(--accent-red)" />
      <text x="358" y="64" font-size="11" font-weight="800" fill="var(--accent-red)">f₀ = 0 ⇒ H(0) = 1 ≠ 0 (ÇÖZÜM DEĞİL!)</text>
      <!-- Green solution dots at k = +-1, +-2, +-3 -->
      <circle cx="94" cy="162" r="4.5" fill="var(--accent-green)" />
      <circle cx="176" cy="162" r="4.5" fill="var(--accent-green)" />
      <circle cx="258" cy="162" r="4.5" fill="var(--accent-green)" />
      <circle cx="422" cy="162" r="4.5" fill="var(--accent-green)" />
      <circle cx="504" cy="162" r="4.5" fill="var(--accent-green)" />
      <circle cx="586" cy="162" r="4.5" fill="var(--accent-green)" />
      <text x="512" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">● g(t) = 0 çözümleri: f₀ = k ∈ ℤ \ {0}</text>
      <text x="160" y="212" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">1 s pencerede tam |k| periyot ⇒ ortalama = 0</text>
    </svg>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (RWTH Sınavlarında Puan Kaybettiren 2 Klasik Tuzak):</strong><br />
    1) <strong>\(k \neq 0\) şartını unutmak:</strong> Sadece "\(f_0 = k,\; k \in \mathbb{Z}\)" yazan öğrenciler her yıl yarım puan kaybeder! Çünkü \(k = 0\) noktasında \(\frac{\sin(\pi\cdot 0)}{\pi\cdot 0} = \frac{0}{0}\) belirsizliği doğar ve gerçek limit \(1\)'dir, \(0\) değildir.<br />
    2) <strong>\(\operatorname{si}(x)\) ile \(\operatorname{sinc}(x)\) karışıklığı:</strong> RWTH IENT ET3 dersinde \(\operatorname{si}(x) = \frac{\sin(x)}{x}\) kullanılır (içinde \(\pi\) <strong>yoktur</strong>). Bazı uluslararası kitaplarda \(\operatorname{sinc}(x) = \frac{\sin(\pi x)}{\pi x}\) tanımlanır; bu yüzden resmi Lösung S. 27'deki gibi \(\operatorname{si}(\pi f_0) = \operatorname{si}\!\left(\frac{2\pi f_0}{2}\right)\) biçiminde \(\pi\)'yi parantez içinde açıkça yaz!
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Fiziksel Pencere &amp; Sayısal Doğrulama)</div>
    <p>\(h(t) = \operatorname{rect}(t)\) genişliği tam \(1\,\text{s}\) olan bir <strong>hareketli ortalama filtresi</strong>dir:<br />
    • <strong>\(f_0 = 1\,\text{Hz}\) (\(k = 1\)):</strong> \(1\,\text{s}\) pencereye \(e^{j2\pi t} = \cos(2\pi t) + j\sin(2\pi t)\) dalgasının <strong>tam \(1\) periyodu</strong> sığar! Pozitif ve negatif yarım dalgaların alanları birebir eşittir: \(\int_{-1/2}^{1/2}\cos(2\pi\tau)\,\mathrm{d}\tau = 0\) ve \(\int_{-1/2}^{1/2}\sin(2\pi\tau)\,\mathrm{d}\tau = 0 \implies g(t) = 0\) ✓!<br />
    • <strong>\(f_0 = \frac{1}{2}\,\text{Hz}\) (tam sayı değil):</strong> \(1\,\text{s}\) pencereye sadece <strong>yarım periyot</strong> (tamamı pozitif bir tepe!) sığar; ortalama \(\operatorname{si}(\frac{\pi}{2}) = \frac{2}{\pi} \approx 0{,}637 \neq 0\) ✓!<br />
    • <strong>\(f_0 = 0\,\text{Hz}\):</strong> Dalgalanma yok, sabit \(1\) sinyali \(\implies\) ortalama \(1 \neq 0\) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.13 ==================== -->
<article class="aufgabe-card" id="k1-13">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.13 — Zaman Sınırlı İki Sinyalin Konvolüsyon Destek Genişliği İspatı (\(T_3 = T_1 + T_2\))</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 27 (PDF s. 33)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Wenn \(s(t) = 0\) für \(|t| > T_1\) und \(h(t) = 0\) für \(|t| > T_2\), dann gilt auch \(g(t) = s(t) * h(t) = 0\) für \(|t| > T_3\). Geben Sie \(T_3\) in Abhängigkeit von \(T_1\) und \(T_2\) an.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> İki zaman sınırlı (<span class="de-term" data-tr="Zaman sınırlı — belirli bir sonlu zaman aralığının dışında tamamen sıfır olan sinyal.">zeitbegrenzt</span>) sinyal — kitapçıktaki gösterimle \(s(t)\) ve \(h(t)\) (genel olarak herhangi bir \(s_1(t)\) ve \(s_2(t)\) çifti) — için \(|t| > T_1\) iken \(s(t) = 0\) ve \(|t| > T_2\) iken \(h(t) = 0\) olduğu biliniyor (\(T_1, T_2 \ge 0\)). Bu durumda konvolüsyon sonucu \(g(t) = s(t) * h(t)\) için \(|t| > T_3\) bölgesinde kesinlikle \(g(t) = 0\) olmasını sağlayan \(T_3\) sınırını \(T_1\) ve \(T_2\) cinsinden bulunuz ve adım adım ispatlayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(T_1\)</td><td>Halbe Signaldauer von \(s(t)\)</td><td>\(s(t)\) (veya \(s_1(t)\)) sinyalinin sıfırdan farklı olabileceği \([-T_1, +T_1]\) destek yarı genişliği (\(T_1 \ge 0\))</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(T_2\)</td><td>Halbe Signaldauer von \(h(t)\)</td><td>\(h(t)\) (veya \(s_2(t)\)) sinyalinin sıfırdan farklı olabileceği \([-T_2, +T_2]\) destek yarı genişliği (\(T_2 \ge 0\))</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(T_3\)</td><td>Halbe Signaldauer von \(g(t)\)</td><td>Çıkış \(g(t) = s(t) * h(t)\)'nin sıfırdan farklı olabileceği \([-T_3, +T_3]\) destek yarı genişliği</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(|t| \le T_k\)</td><td>Träger (Support-Intervall)</td><td>\(-T_k \le t \le +T_k\) kapalı aralığı (sinyalin yaşayabildiği bölge, toplam genişlik \(2T_k\))</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(\tau\)</td><td>Integrationsvariable</td><td>Konvolüsyon integralindeki kaydırma/tarama zamanı</td><td>\(\text{s}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Sıfırdan Ön Bilgi: Mutlak Değer ve Üçgen Eşitsizliği</div>
      <p>İspata geçmeden önce kullanacağımız iki temel eşitsizlik kuralını gündelik sayılarla netleştirelim:</p>
      <ol>
        <li><strong>Mutlak Değer Açılımı:</strong> \(|x|\) bir sayının sıfıra olan uzaklığıdır. Dolayısıyla \(T \ge 0\) için:
          <ul>
            <li>\(|x| > T \iff x < -T \;\text{ veya }\; x > +T\) (aralığın <em>dışı</em> — sinyalin kesin sıfır olduğu bölge).</li>
            <li>\(|x| \le T \iff -T \le x \le +T\) (aralığın <em>içi</em> — sinyalin sıfırdan farklı olabildiği <span class="de-term" data-tr="Destek kümesi (Support) — bir sinyalin sıfırdan farklı olabildiği zaman aralığı.">Träger</span> bölgesi).</li>
          </ul>
        </li>
        <li><strong>Üçgen Eşitsizliği (<span class="de-term" data-tr="Üçgen eşitsizliği — iki sayının toplamının mutlak değeri, mutlak değerlerinin toplamından büyük olamaz.">Dreiecksungleichung</span>):</strong> Herhangi iki gerçel sayı \(a, b \in \mathbb{R}\) için:
          \[ |a + b| \le |a| + |b| \]
          <em>Sayısal test:</em> \(a = 3, b = 2\) için \(|3 + 2| = 5 \le 3 + 2 = 5\) (eşitlik); \(a = 3, b = -2\) için \(|3 + (-2)| = 1 \le 3 + 2 = 5\) (küçüktür). İki adım atınca başlangıçtan uzaklığın, en fazla iki adımın uzunlukları toplamı kadar olabilir!</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem cebirsel (Yöntem 1) hem de geometrik (Yöntem 2) ispatın tek dayanağı olan mutlak değer aralıklarını ve üçgen eşitsizliğini sıfırdan kurduk.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — Konvolüsyon İntegralinde Çarpımın Sıfırdan Farklı Olma Şartı</div>
      <p>Konvolüsyon integralini açıkça yazalım:</p>
      \[ g(t) = (s * h)(t) = \int_{-\infty}^{\infty} s(\tau)\,h(t - \tau)\,\mathrm{d}\tau \]
      <p>Belirli bir \(t\) anında integralin içindeki \(s(\tau)\cdot h(t - \tau)\) çarpımının herhangi bir \(\tau\) noktasında sıfırdan farklı olabilmesi için, iki çarpanın <strong>her ikisinin birden aynı anda</strong> sıfırdan farklı olması gerekir:</p>
      <ul>
        <li>1. çarpan: \(s(\tau) \neq 0\) olabilmesi için \(\tau\) kesinlikle \(s\)'nin destek bölgesinde olmalıdır \(\implies |\tau| \le T_1\) (yani \(-T_1 \le \tau \le +T_1\)).</li>
        <li>2. çarpan: \(h(t - \tau) \neq 0\) olabilmesi için parantez içindeki argüman \(u = t - \tau\) kesinlikle \(h\)'nin destek bölgesinde olmalıdır \(\implies |t - \tau| \le T_2\) (yani \(-T_2 \le t - \tau \le +T_2\)).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çarpımda tek bir çarpan bile sıfırsa sonuç \(0\)'dır. Dolayısıyla \(g(t) \neq 0\) olabilecek tek durum, bu iki eşitsizliği aynı anda sağlayan en az bir \(\tau\) noktasının bulunmasıdır.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — Yöntem 1 (Cebirsel): Üçgen Eşitsizliği ile 3 Satırlık Kesin İspat</div>
      <p>Diyelim ki bir \(t\) anında hem \(|\tau| \le T_1\) hem de \(|t - \tau| \le T_2\) koşullarını aynı anda sağlayan bir \(\tau\) noktası var. Şimdi \(t\) sayısını akıllıca \(\tau\) ekleyip çıkararak yazalım (\(t = \tau + (t - \tau)\)) ve Adım 1'deki üçgen eşitsizliğini uygulayalım:</p>
      \[ \begin{aligned} |t| &= \left|\tau + (t - \tau)\right| && (\text{sıfır ekleme: } +\tau - \tau = 0) \\ &\le |\tau| + |t - \tau| && (\text{üçgen eşitsizliği: } |a+b| \le |a| + |b|) \\ &\le T_1 + T_2 && (\text{çünkü } |\tau| \le T_1 \text{ ve } |t - \tau| \le T_2) \end{aligned} \]
      <p><strong>Şimdi mantıksal karşıt-ters (<span class="de-term" data-tr="Karşıt-ters — 'A ise B' doğruysa, 'B değilse A da değildir' çıkarımı.">Kontraposition</span>) alalım:</strong><br />
      Eğer \(|t| > T_1 + T_2\) ise, yukarıdaki \(|t| \le T_1 + T_2\) eşitsizliği sağlanamaz! Yani <strong>hiçbir \(\tau \in \mathbb{R}\) için</strong> \(s(\tau)\) ve \(h(t-\tau)\) aynı anda sıfırdan farklı olamaz; her \(\tau\) noktasında \(s(\tau)\,h(t-\tau) = 0\) olur! Bu durumda integral:</p>
      \[ |t| > T_1 + T_2 \implies g(t) = \int_{-\infty}^{\infty} 0\,\mathrm{d}\tau = 0 \implies \boxed{T_3 = T_1 + T_2} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(t = \tau + (t - \tau)\) parçalama hamlesiyle, hiç grafiğe veya durum ayrımına bile ihtiyaç duymadan üç satırda yüzde yüz sıkı bir matematiksel ispat elde ettik!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — Yöntem 2 (Geometrik): Kayan Pencere Sınırlarının Ayrılması &amp; Genel Kural</div>
      <p>Aynı sonucu bir de gözümüzle görelim! İkinci koşul olan \(-T_2 \le t - \tau \le +T_2\) eşitsizliğinde \(\tau\)'yu yalnız bırakalım:</p>
      <ol>
        <li>Üç tarafı da \(-1\) ile çarpalım (negatif sayıyla çarpma tüm eşitsizlik yönlerini ters çevirir!):
          \[ +T_2 \ge \tau - t \ge -T_2 \iff -T_2 \le \tau - t \le +T_2 \]
        </li>
        <li>Üç tarafa da \(+t\) ekleyelim:
          \[ t - T_2 \le \tau \le t + T_2 \]
        </li>
      </ol>
      <p>Yani sabit pencere \([-T_1,\; +T_1]\) ile kayan pencere \([t - T_2,\; t + T_2]\) hangi \(t\) değerlerinde birbirinden tamamen ayrılır?</p>
      <ul>
        <li><strong>Kayan pencere solda kalırsa:</strong> Kayan pencerenin sağ ucu (\(t + T_2\)), sabit pencerenin sol ucunun (\(-T_1\)) solundadır:
          \[ t + T_2 < -T_1 \iff t < -(T_1 + T_2) \]
        </li>
        <li><strong>Kayan pencere sağda kalırsa:</strong> Kayan pencerenin sol ucu (\(t - T_2\)), sabit pencerenin sağ ucunun (\(+T_1\)) sağındadır:
          \[ t - T_2 > +T_1 \iff t > +(T_1 + T_2) \]
        </li>
      </ul>
      <p>İki ayrılma bölgesini birleştirirsek yine tam olarak \(|t| > T_1 + T_2 \implies g(t) = 0\) elde edilir! (Genel asimetrik durum: eğer \(s\) yalnız \([a_1, b_1]\)'de, \(h\) yalnız \([a_2, b_2]\)'de yaşıyorsa, \(g = s * h\) yalnız \([a_1 + a_2,\; b_1 + b_2]\) içinde yaşar ve toplam sinyal süreleri toplanır: \(D_g = D_s + D_h\)!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Geometrik pencere kaydırma resmiyle, iki sonlu darbenin konvolüsyonunda <em>zaman sürelerinin neden daima toplandığını</em> gözle görülür hâle getirdik.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 5 — Sınırın Keskinliği: \(T_3\), \(T_1 + T_2\)'den Daha Küçük Olamaz!</div>
      <p>Acaba genel bir kural olarak \(T_3 = T_1 + T_2\)'den daha dar bir sınır verilebilir mi? Kontrol etmek için iki pozitif dikdörtgen darbe seçelim: \(s(t) = \operatorname{rect}\!\left(\frac{t}{2T_1}\right)\) (destek \([-T_1, +T_1]\)) ve \(h(t) = \operatorname{rect}\!\left(\frac{t}{2T_2}\right)\) (destek \([-T_2, +T_2]\)). Aufgabe 1.8'den bildiğimiz gibi bunların konvolüsyonu, tabanı tam \([-(T_1+T_2),\; +(T_1+T_2)]\) olan bir yamuktur ve \(|t| < T_1 + T_2\) olan <strong>her noktada kesin pozitif (\(g(t) > 0\))</strong> değer alır! Bu nedenle tüm zaman sınırlı sinyaller için geçerli olabilecek en küçük (en keskin) sınır tam olarak \(\boxed{T_3 = T_1 + T_2}\)'dir.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(T_3 = T_1 + T_2\)'nin yalnızca bir üst sınır olmadığını, pozitif dikdörtgen çiftiyle tam olarak ulaşılan en sıkı genel sınır olduğunu doğruladık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 820 342" width="820" height="342" role="img" aria-label="Aufgabe 1.13 destek genişliği ispatı: sabit pencere [-T1, T1], kayan pencere [t-T2, t+T2] ve çıkış desteği [-T1-T2, T1+T2]">
      <defs>
        <marker id="k1-13-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text)" />
        </marker>
      </defs>

      <!-- Top panel: tau axis with fixed s(tau) and 3 positions of sliding h(t-tau) -->
      <rect x="8" y="8" width="804" height="168" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <text x="410" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">1. Görünüm (τ Ekseni): Sabit Pencere s(τ) ∈ [−T₁, +T₁] ve Kayan Pencere h(t − τ) ∈ [t − T₂, t + T₂]</text>
      <line x1="36" y1="136" x2="788" y2="136" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-13-ax)" />
      <line x1="410" y1="158" x2="410" y2="44" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-13-ax)" />
      <text x="784" y="152" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">τ</text>
      <text x="418" y="54" font-size="10.5" fill="var(--text-muted)">0</text>

      <!-- Fixed s(tau) on [-T1, +T1]: center 410, half-width T1 = 100 -> [310, 510] -->
      <rect x="310" y="64" width="200" height="72" rx="4" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="410" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">s(τ) Destek Aralığı</text>
      <text x="410" y="114" text-anchor="middle" font-size="10.5" fill="var(--rwth-blue)">Genişlik = 2·T₁</text>
      <text x="310" y="153" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">−T₁</text>
      <text x="510" y="153" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">+T₁</text>

      <!-- Sliding left (separated): half-width T2 = 65 -> width 130, box [125, 255] -->
      <rect x="125" y="78" width="130" height="58" rx="4" fill="var(--accent-red)" fill-opacity="0.12" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,4" />
      <text x="190" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">Sol Ayrık</text>
      <text x="190" y="118" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">t + T₂ &lt; −T₁</text>
      <text x="255" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">t+T₂</text>
      <text x="282" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">BOŞ</text>

      <!-- Sliding overlap example: box [445, 575] (overlaps [445, 510]) -->
      <rect x="445" y="84" width="130" height="52" rx="4" fill="var(--accent-green)" fill-opacity="0.22" stroke="var(--accent-green)" stroke-width="2.2" />
      <text x="542" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">Örtüşme!</text>
      <text x="542" y="123" text-anchor="middle" font-size="9" fill="var(--accent-green)">|t| ≤ T₁+T₂</text>

      <!-- Sliding right (separated): box [615, 745] -->
      <rect x="615" y="78" width="130" height="58" rx="4" fill="var(--accent-red)" fill-opacity="0.12" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,4" />
      <text x="680" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">Sağ Ayrık</text>
      <text x="680" y="118" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">t − T₂ &gt; +T₁</text>
      <text x="615" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">t−T₂</text>
      <text x="594" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">BOŞ</text>

      <!-- Bottom panel: output g(t) on t axis, support [-(T1+T2), +(T1+T2)] = [245, 575] -->
      <rect x="8" y="188" width="804" height="146" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <text x="410" y="209" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">2. Görünüm (t Ekseni): Çıkış Sinyali g(t) = s(t) ∗ h(t) İçin Kesin Sıfır Bölgeleri &amp; T₃ = T₁ + T₂</text>
      <line x1="36" y1="286" x2="788" y2="286" stroke="var(--text)" stroke-width="1.3" marker-end="url(#k1-13-ax)" />
      <line x1="410" y1="304" x2="410" y2="220" stroke="var(--text)" stroke-width="1.2" marker-end="url(#k1-13-ax)" />
      <text x="784" y="302" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">t</text>
      <text x="418" y="232" font-size="11" font-weight="700" fill="var(--accent-green)">g(t)</text>

      <!-- Guaranteed zero zones outside [-T3, +T3] -->
      <line x1="56" y1="286" x2="245" y2="286" stroke="var(--accent-red)" stroke-width="3.5" />
      <line x1="575" y1="286" x2="762" y2="286" stroke="var(--accent-red)" stroke-width="3.5" />
      <text x="150" y="272" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">Kesin g(t) = 0 (t &lt; −T₃)</text>
      <text x="668" y="272" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">Kesin g(t) = 0 (t &gt; +T₃)</text>

      <!-- Support envelope of g(t) on [245, 575] (half-width 165 = 100 + 65) -->
      <polygon points="245,286 345,232 475,232 575,286" fill="var(--accent-green)" fill-opacity="0.16" stroke="var(--accent-green)" stroke-width="2.6" stroke-linejoin="round" />
      <text x="410" y="264" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">g(t) ≠ 0 Olabilecek Destek: |t| ≤ T₁ + T₂</text>

      <!-- Dimension ticks & bracket -->
      <line x1="245" y1="286" x2="245" y2="316" stroke="var(--accent-amber)" stroke-dasharray="3,3" />
      <line x1="575" y1="286" x2="575" y2="316" stroke="var(--accent-amber)" stroke-dasharray="3,3" />
      <text x="245" y="303" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">−T₃ = −(T₁+T₂)</text>
      <text x="575" y="303" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">+T₃ = +(T₁+T₂)</text>
      <line x1="245" y1="319" x2="575" y2="319" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="410" y="331" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">Toplam Maksimum Süre = 2·T₃ = 2·T₁ + 2·T₂</text>
    </svg>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (İki Önemli Kavram Tuzağı):</strong><br />
    1) <strong>Çarpma değil, konvolüsyon!</strong> Eğer \(s(t)\cdot h(t)\) <em>cebirsel çarpımı</em> sorulsaydı sonuç yalnız ortak kesişim bölgesinde yaşardı (\(|t| \le \min(T_1, T_2)\)). Oysa <em>konvolüsyon</em> \(s(t)*h(t)\) iki sinyali birbirinin üzerinden kaydırarak <strong>genişletir</strong>: destek yarı genişlikleri <strong>toplanır</strong> (\(T_3 = T_1 + T_2\))!<br />
    2) <strong>"İçeride hiç sıfır olmaz" anlamına gelmez:</strong> Teorem yalnızca \(|t| > T_1 + T_2\) dışında <em>kesin sıfır</em> garantisi verir. Örneğin Aufgabe 1.6c(i)'de destek \([1, 5]\) iken tam ortada \(g(3) = 0\) noktası da çıkmıştı — yani içeride sıfır geçişleri olabilir, ama dışarıda asla değer çıkamaz!
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Önceki Görevlerle Çapraz Doğrulama)</div>
    <p>Bulduğumuz \(T_3 = T_1 + T_2\) yasasını Kapitel 1'de çözdüğümüz tüm önceki görevlerle test edelim:<br />
    • <strong>\(\operatorname{rect}(t) * \operatorname{rect}(t) = \Lambda(t)\):</strong> \(T_1 = \frac{1}{2},\; T_2 = \frac{1}{2} \implies T_3 = \frac{1}{2} + \frac{1}{2} = 1\) (üçgenin desteği \([-1, +1]\)) ✓!<br />
    • <strong>Aufgabe 1.8 (\(\operatorname{rect}(t) * \operatorname{rect}(t/\alpha)\)):</strong> \(T_1 = \frac{1}{2},\; T_2 = \frac{\alpha}{2} \implies T_3 = \frac{1+\alpha}{2}\) (yamuğun alt taban uçları \(\pm\frac{1+\alpha}{2}\)) ✓!<br />
    • <strong>Dirac sınır durumu (\(T_2 = 0\)):</strong> \(h(t) = \delta(t)\) için destek yarı genişliği \(T_2 = 0 \implies T_3 = T_1 + 0 = T_1\), yani \(s(t) * \delta(t) = s(t)\) hiç genişlemez ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 1.14 ==================== -->
<article class="aufgabe-card" id="k1-14">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.14 — Konvolüsyonun Türev &amp; İntegral Kuralları ve Çarpım Kuralının Geçersizliği (a–c)</div>
    <span class="page-ref">Aufgabe S. 3–4 (PDF s. 9–10) • Lösung S. 27 (PDF s. 33)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Zeigen Sie die Gültigkeit der folgenden Beziehungen:</em></p>
    <ul>
      <li><strong>a)</strong> \(g(t) = s(t) * h(t) = s'(t) * h_{\varepsilon}(t)\)</li>
      <li><strong>b)</strong> \(g(t) = s'(t) * h(t) = s(t) * h'(t)\)</li>
      <li><strong>c)</strong> \(g(t) = \left[\int_{-\infty}^{t} s(\tau)\,\mathrm{d}\tau\right] * h'(t) = \int_{-\infty}^{t} \left[s'(\tau) * h(\tau)\right]\,\mathrm{d}\tau = s'(t) * \int_{-\infty}^{t} h(\tau)\,\mathrm{d}\tau\)</li>
    </ul>
    <p><em>Sind die Regeln der <span class="de-term" data-tr="Türev alma işlemi.">Differentiation</span> und <span class="de-term" data-tr="İntegral alma işlemi.">Integration</span> eines algebraischen Produkts, d.h. \(s(t) \cdot h(t)\), (z.B. die <span class="de-term" data-tr="Çarpım kuralı — iki fonksiyonun normal çarpımının türevi: (s·h)' = s'·h + s·h'.">Produktregel</span>) auf das <span class="de-term" data-tr="Konvolüsyon çarpımı — s(t) * h(t) işlemi.">Faltungsprodukt</span> \(s(t) * h(t)\) anwendbar?</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> (a), (b) ve (c) şıklarındaki üç konvolüsyon özdeşliğinin geçerliliğini adım adım ispatlayınız. Ardından cebirsel çarpımın (\(s(t)\cdot h(t)\)) türev ve integral kurallarının (örneğin çarpım kuralının) konvolüsyon işlemine (\(s(t) * h(t)\)) uygulanıp uygulanamayacağını gerekçesiyle açıklayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(s'(t) = \frac{\mathrm{d}s(t)}{\mathrm{d}t}\)</td><td>Erste Ableitung von \(s(t)\)</td><td>Giriş sinyalinin zamana göre birinci türevi (\(s(t) * \delta'(t)\))</td><td>\(\text{[s]} \cdot \text{s}^{-1}\)</td></tr>
        <tr><td>\(h'(t) = \frac{\mathrm{d}h(t)}{\mathrm{d}t}\)</td><td>Erste Ableitung von \(h(t)\)</td><td>Dürtü yanıtının zamana göre birinci türevi (\(h(t) * \delta'(t)\))</td><td>\(\text{s}^{-2}\)</td></tr>
        <tr><td>\(h_{\varepsilon}(t)\)</td><td>Sprungantwort</td><td>Birim basamak yanıtı: \(h_{\varepsilon}(t) = h(t) * \varepsilon(t) = \int_{-\infty}^{t} h(\tau)\,\mathrm{d}\tau\)</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(\varepsilon(t)\)</td><td>Sprungfunktion</td><td>İntegral operatörü görevi gören birim basamak (\(x(t) * \varepsilon(t) = \int_{-\infty}^{t} x(\tau)\,\mathrm{d}\tau\))</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(\delta'(t)\)</td><td>Ableitung des Dirac-Impulses</td><td>Türev operatörü görevi gören Dirac türevi (\(x(t) * \delta'(t) = x'(t)\))</td><td>\(\text{s}^{-2}\)</td></tr>
        <tr><td>\(\cdot\) vs. \(*\)</td><td>Algebraisches Produkt vs. Faltung</td><td>Nokta nokta çarpım (\(s(t)\cdot h(t)\)) ile konvolüsyon integrali (\(s(t)*h(t)\))</td><td>—</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-controls stepper-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 1 — Sıfırdan 3 Operatör Yapı Taşı: İntegral (\(*\varepsilon\)), Türev (\(*\delta'\)) ve Ters Çift (\(\delta' * \varepsilon = \delta\))</div>
      <p>İspatların tamamını tek bir ortak dile — <strong>konvolüsyon operatörleri cebirine</strong> — çevirmek için önce şu üç temel gerçeği sıfırdan kanıtlayalım:</p>
      <ol>
        <li><strong>Yapı Taşı 1 — İntegral almak, \(\varepsilon(t)\) ile konvolüsyon almaktır:</strong>
          \[ (x * \varepsilon)(t) = \int_{-\infty}^{\infty} x(\tau)\,\varepsilon(t - \tau)\,\mathrm{d}\tau \]
          \(\varepsilon(t - \tau)\) ne zaman \(1\)'dir? \(t - \tau > 0 \iff \tau < t\) iken \(1\), \(\tau > t\) iken \(0\)'dır! Dolayısıyla integral üst sınırı \(\infty\)'dan \(t\)'ye iner:
          \[ x(t) * \varepsilon(t) = \int_{-\infty}^{t} x(\tau)\,\mathrm{d}\tau \]
          Özel olarak \(x = h\) seçildiğinde, tanım gereği sistemin <span class="de-term" data-tr="Birim basamak yanıtı — LTI sisteme ε(t) verildiğinde çıkan çıkış sinyali.">Sprungantwort</span> (basamak yanıtı) elde edilir: \(h_{\varepsilon}(t) = h(t) * \varepsilon(t) = \int_{-\infty}^{t} h(\tau)\,\mathrm{d}\tau\).</li>
        <li><strong>Yapı Taşı 2 — Türev almak, \(\delta'(t)\) ile konvolüsyon almaktır:</strong>
          Dirac etkisiz eleman özdeşliği olan \(x(t) = x(t) * \delta(t) = \int_{-\infty}^{\infty} x(\tau)\,\delta(t - \tau)\,\mathrm{d}\tau\) eşitliğinin her iki tarafının \(t\)'ye göre türevini alalım. İntegral içindeki \(x(\tau)\) ifadesi \(t\)'ye bağlı <em>olmadığından</em> \(\frac{\mathrm{d}}{\mathrm{d}t}\) operatörü doğrudan \(\delta(t - \tau)\) üzerine gelir:
          \[ x'(t) = \frac{\mathrm{d}}{\mathrm{d}t}\int_{-\infty}^{\infty} x(\tau)\,\delta(t - \tau)\,\mathrm{d}\tau = \int_{-\infty}^{\infty} x(\tau)\,\delta'(t - \tau)\,\mathrm{d}\tau = x(t) * \delta'(t) \]
        </li>
        <li><strong>Yapı Taşı 3 — Türev ve İntegral Birbirini Yok Eder (\(\delta'(t) * \varepsilon(t) = \delta(t)\)):</strong>
          Yapı Taşı 2'de \(x(t) = \varepsilon(t)\) seçelim! Birim basamak fonksiyonu \(t = 0\)'da \(0\)'dan \(1\)'e tam \(+1\) birim sıçradığı için dağılımsal türevi birim dürtüdür (\(\varepsilon'(t) = \delta(t)\)):
          \[ \delta'(t) * \varepsilon(t) = \varepsilon(t) * \delta'(t) = \varepsilon'(t) = \delta(t) \]
        </li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Artık hem türevi (\(*\delta'\)) hem integrali (\(*\varepsilon\)) sıradan birer konvolüsyon çarpanına dönüştürdük! Konvolüsyonun değişme (\(a*b = b*a\)) ve birleşme (\((a*b)*c = a*(b*c)\)) yasaları sayesinde, bu çarpanları zincir içinde istediğimiz sinyalin yanına kaydırabileceğiz!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 2 — a) Şıkkı İspatı: \(g(t) = s(t) * h(t) = s'(t) * h_{\varepsilon}(t)\)</div>
      <p>Sağ taraftan veya sol taraftan başlayabiliriz; resmi çözümdeki gibi sol taraf olan \(s(t) * h(t)\)'den başlayıp araya etkisiz eleman \(\delta(t) = \delta'(t) * \varepsilon(t)\)'yi ekleyelim:</p>
      \[ \begin{aligned} g(t) &= s(t) * h(t) \\ &= s(t) * h(t) * \delta(t) && \left(\text{etkisiz eleman: } x * \delta = x\right) \\ &= s(t) * h(t) * \underbrace{\left[\delta'(t) * \varepsilon(t)\right]}_{=\,\delta(t)} && \left(\text{Yapı Taşı 3: } \delta' * \varepsilon = \delta\right) \\ &= \left[s(t) * \delta'(t)\right] * \left[h(t) * \varepsilon(t)\right] && \left(\text{değişme ve birleşme yasası}\right) \\ &= \boxed{s'(t) * h_{\varepsilon}(t)} && \left(\text{Yapı Taşı 2 ve 1}\right) \end{aligned} \]
      <p><strong>Mühendislikte Neden Çok Değerlidir?</strong> Bir laboratuvarda sisteme sonsuz ince \(\delta(t)\) dürtüsü vermek fiziksel olarak imkânsızdır ama bir anahtarı kapatıp \(\varepsilon(t)\) basamağı vererek \(h_{\varepsilon}(t)\)'yi ölçmek çok kolaydır! Ayrıca giriş \(s(t)\) parçalı sabit bir darbeyse (örneğin \(\operatorname{rect}(t)\)), türevi \(s'(t)\) sadece birkaç Dirac dürtüsünden oluşur ve \(s'(t) * h_{\varepsilon}(t)\) hiç integral almadan saniyeler içinde hesaplanır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Araya \(\delta = \delta' * \varepsilon\) koymak, cebirde bir kesri \(1 = \frac{2}{2}\) ile çarpmaya benzer: bir tarafa türev (\(*\delta'\)), diğer tarafa integral (\(*\varepsilon\)) aktarınca toplam sonuç hiç değişmez!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 3 — b) Şıkkı İspatı: \(g(t) = s'(t) * h(t) = s(t) * h'(t)\) (Çift Yöntemle Doğrulama)</div>
      <p><strong>1. Yöntem — Operatör Cebiri (Resmi Lösung S. 27):</strong> \(s'(t)\)'yi Yapı Taşı 2 ile \(s(t) * \delta'(t)\) olarak açıp, değişme ve birleşme yasasıyla \(\delta'(t)\)'yi \(h(t)\)'nin yanına taşıyalım:</p>
      \[ \begin{aligned} g(t) &= s'(t) * h(t) \\ &= \left[s(t) * \delta'(t)\right] * h(t) && (\text{Yapı Taşı 2}) \\ &= s(t) * \left[\delta'(t) * h(t)\right] && (\text{birleşme yasası}) \\ &= s(t) * \left[h(t) * \delta'(t)\right] && (\text{değişme yasası}) \\ &= \boxed{s(t) * h'(t)} && (\text{Yapı Taşı 2}) \end{aligned} \]
      <p><strong>2. Yöntem — Doğrudan İntegralin Türevini Alarak Anlama:</strong> \((s * h)(t)\) fonksiyonunun zamana göre türevini doğrudan konvolüsyon integralinin içinden alalım:</p>
      \[ \frac{\mathrm{d}}{\mathrm{d}t}\left[s(t) * h(t)\right] = \frac{\mathrm{d}}{\mathrm{d}t}\int_{-\infty}^{\infty} s(\tau)\,h(t - \tau)\,\mathrm{d}\tau = \int_{-\infty}^{\infty} s(\tau)\,\frac{\partial h(t - \tau)}{\partial t}\,\mathrm{d}\tau = \int_{-\infty}^{\infty} s(\tau)\,h'(t - \tau)\,\mathrm{d}\tau = s(t) * h'(t) \]
      <p>Aynı işlemi önce değişme yasasıyla \(s * h = h * s = \int_{-\infty}^{\infty} h(\tau)\,s(t - \tau)\,\mathrm{d}\tau\) yazıp tekrarlarsak bu kez \(\frac{\mathrm{d}}{\mathrm{d}t}\) yalnız \(s(t-\tau)\)'ya etkir ve \(h(t) * s'(t) = s'(t) * h(t)\) çıkar! Yani <strong>her iki ifade de aslında \((s * h)'(t)\) türevine eşittir:</strong></p>
      \[ (s * h)'(t) = s'(t) * h(t) = s(t) * h'(t) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Türevi konvolüsyonun iki çarpanından <em>hangisine</em> aktarırsak aktaralım (ister \(s\)'ye, ister \(h\)'ye) sonucun birebir aynı çıktığını hem 3 satırlık operatör cebiriyle hem de doğrudan integral türeviyle ispatladık.</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 4 — c) Şıkkı İspatı: Üçlü İntegral–Türev Zinciri</div>
      <p>Önce ortadaki ifadedeki notasyonu sıfırdan netleştirelim: \(\int_{-\infty}^{t}\left[s'(\tau) * h(\tau)\right]\mathrm{d}\tau\) ifadesinde köşeli parantez içi, \(s'\) ile \(h\)'nin konvolüsyonu olan \((s' * h)\) fonksiyonunun \(\tau\) anındaki değeridir; bunun \(-\infty\)'dan \(t\)'ye integrali Yapı Taşı 1 gereği \(\left[s'(t) * h(t)\right] * \varepsilon(t)\) demektir.</p>
      <p>Şimdi c) şıkkındaki <strong>üç ifadeyi de</strong> Yapı Taşı 1 (\(*\varepsilon\)) ve Yapı Taşı 2 (\(*\delta'\)) ile açıp aynı ortak zincire indirgeyelim:</p>
      <ol>
        <li><strong>Sol İfade:</strong>
          \[ \left[\int_{-\infty}^{t} s(\tau)\,\mathrm{d}\tau\right] * h'(t) = \left[s(t) * \varepsilon(t)\right] * \left[h(t) * \delta'(t)\right] = s(t) * h(t) * \varepsilon(t) * \delta'(t) \]
        </li>
        <li><strong>Orta İfade:</strong>
          \[ \int_{-\infty}^{t} \left[s'(\tau) * h(\tau)\right]\mathrm{d}\tau = \left[s'(t) * h(t)\right] * \varepsilon(t) = \left[s(t) * \delta'(t) * h(t)\right] * \varepsilon(t) = s(t) * h(t) * \varepsilon(t) * \delta'(t) \]
        </li>
        <li><strong>Sağ İfade:</strong>
          \[ s'(t) * \left[\int_{-\infty}^{t} h(\tau)\,\mathrm{d}\tau\right] = \left[s(t) * \delta'(t)\right] * \left[h(t) * \varepsilon(t)\right] = s(t) * h(t) * \varepsilon(t) * \delta'(t) \]
        </li>
      </ol>
      <p>Görüldüğü üzere her üç ifade de birebir aynı \(s(t) * h(t) * \varepsilon(t) * \delta'(t)\) zincirine eşittir (hatta Yapı Taşı 3 ile \(\varepsilon(t) * \delta'(t) = \delta(t)\) olduğundan hepsi doğrudan \(s(t) * h(t)\)'ye eşittir!). Dolayısıyla:</p>
      \[ \boxed{\left[\int_{-\infty}^{t} s(\tau)\,\mathrm{d}\tau\right] * h'(t) = \int_{-\infty}^{t} \left[s'(\tau) * h(\tau)\right]\mathrm{d}\tau = s'(t) * \int_{-\infty}^{t} h(\tau)\,\mathrm{d}\tau} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç farklı görünümlü karmaşık ifadenin tamamı, \(\varepsilon\) ve \(\delta'\) operatörlerinin değişme-birleşme özgürlüğüyle tek bir ortak ifadeye indirgendi — böylece 1.14(c) tümüyle kanıtlanmış oldu!</div>
    </div>

    <div class="step-item">
      <div class="step-num" style="font-weight:800;font-size:13.5px;color:var(--rwth-blue);margin-bottom:6px">Adım 5 — Son Soru: Çarpım Kuralı (Produktregel) Konvolüsyonda Neden GEÇERSİZDİR?</div>
      <p><strong>Kesin Cevap: HAYIR! (Nein!)</strong> Cebirsel çarpımın (\(s(t)\cdot h(t)\)) türev ve integral kuralları — özellikle <span class="de-term" data-tr="Çarpım kuralı — normal çarpımın türevinde iki terimin toplanması kuralı.">Produktregel</span> (çarpım kuralı) ve <span class="de-term" data-tr="Kısmi integral — normal çarpımın integralini alma yöntemi.">partielle Integration</span> (kısmi integral) — konvolüsyon çarpımına (\(s(t) * h(t)\)) <strong>UYGULANAMAZ!</strong></p>

      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>İşlem</th><th>Cebirsel Çarpım: \(s(t)\cdot h(t)\)</th><th>Konvolüsyon: \(s(t) * h(t)\)</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Türev</strong></td>
              <td>\(\dfrac{\mathrm{d}}{\mathrm{d}t}\left[s(t)\cdot h(t)\right] = s'(t)\cdot h(t) + s(t)\cdot h'(t)\)<br /><em>(Çarpım kuralı: <strong>İKİ terim toplanır!</strong>)</em></td>
              <td>\(\dfrac{\mathrm{d}}{\mathrm{d}t}\left[s(t) * h(t)\right] = s'(t) * h(t) = s(t) * h'(t)\)<br /><em>(<strong>YALNIZCA BİRİNE</strong> türev gelir, toplanmaz!)</em></td>
            </tr>
            <tr>
              <td><strong>İntegral</strong></td>
              <td>\(\int s(t)\cdot h(t)\,\mathrm{d}t \neq \left(\int s\right)\cdot h\)<br /><em>(Kısmi integral gerekir, basit aktarım yok!)</em></td>
              <td>\(\int_{-\infty}^{t}(s*h)(\tau)\,\mathrm{d}\tau = \left(\int_{-\infty}^{t} s\right) * h = s * \left(\int_{-\infty}^{t} h\right)\)<br /><em>(<strong>YALNIZCA BİRİNİN</strong> integrali alınır!)</em></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p><strong>Neden Böyle Olur? (Sıfırdan Sezgi):</strong></p>
      <ul>
        <li>Cebirsel çarpım \(s(t)\cdot h(t)\) ifadesinde zaman değişkeni \(t\) <strong>her iki çarpanın içinde birden</strong> bulunur; \(t\) değişince hem \(s(t)\) hem \(h(t)\) aynı anda değiştiği için iki terimin toplamı çıkar.</li>
        <li>Konvolüsyon integrali \(\int_{-\infty}^{\infty} s(\tau)\,h(t - \tau)\,\mathrm{d}\tau\) ifadesinde ise dış değişken \(t\) <strong>yalnızca tek bir çarpanın</strong> (\(h(t - \tau)\)) içindedir; \(s(\tau)\) yalnızca \(\tau\)'ya bağlıdır! Bu yüzden \(t\)'ye göre türev yalnızca \(h(t - \tau)\)'yu etkiler!</li>
      </ul>
      <p><strong>Somut Sayısal Karşı Örnek (Çarpım Kuralının 2 Kat Hata Vermesi):</strong> \(s(t) = \operatorname{rect}(t)\) ve \(h(t) = \operatorname{rect}(t)\) alalım. \((s * h)(t) = \Lambda(t)\)'dir ve bu üçgenin gerçek türevi \([-1, 0]\)'da \(+1\), \([0, 1]\)'de \(-1\) olan \(\Lambda'(t) = \operatorname{rect}\!\left(t + \frac{1}{2}\right) - \operatorname{rect}\!\left(t - \frac{1}{2}\right)\)'dir.</p>
      <ul>
        <li><strong>Doğru konvolüsyon kuralı:</strong> \(s'(t) = \delta\!\left(t + \frac{1}{2}\right) - \delta\!\left(t - \frac{1}{2}\right)\) olduğundan \(s'(t) * h(t) = \operatorname{rect}\!\left(t + \frac{1}{2}\right) - \operatorname{rect}\!\left(t - \frac{1}{2}\right) = \Lambda'(t)\) ✓!</li>
        <li><strong>YANLIŞ çarpım kuralı denemesi:</strong> \(s' * h + s * h' = \Lambda'(t) + \Lambda'(t) = 2\,\Lambda'(t) \neq \Lambda'(t)\) ✗ — tam <strong>iki kat hatalı</strong> sonuç verir!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece "Hayır, uygulanamaz" demekle yetinmedik; konvolüsyonda \(t\) değişkeninin yalnız tek çarpanda bulunmasından kaynaklanan yapısal sebebi açıklayıp somut \(\operatorname{rect} * \operatorname{rect} = \Lambda\) örneğiyle çarpım kuralının tam 2 kat yanıldığını gösterdik.</div>
    </div>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (Sınavda Hayati Uyarılar):</strong><br />
    1) Konvolüsyonun türevini alırken <strong>asla</strong> \((s * h)' = s'*h + s*h'\) yazma — iki terimi toplarsan doğru cevabın tam iki katını bulursun!<br />
    2) \(s(t)\)'nin sıçrama (süreksizlik) noktaları varsa \(s'(t)\) türevini alırken o sıçramalardaki <strong>Dirac dürtülerini</strong> eklemeyi unutma! Örneğin \(\operatorname{rect}(t)\)'nin türevi \(0\) değildir; \(\delta\!\left(t+\frac{1}{2}\right) - \delta\!\left(t-\frac{1}{2}\right)\)'dir!
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (a, b, c Şıklarının Somut Fonksiyonla Testi)</div>
    <p>\(s(t) = \operatorname{rect}(t)\) ve \(h(t) = \operatorname{rect}(t)\) seçelim (\((s * h)(t) = \Lambda(t)\)):<br />
    • <strong>a) Testi (\(s' * h_{\varepsilon}\)):</strong> \(s'(t) = \delta\!\left(t + \frac{1}{2}\right) - \delta\!\left(t - \frac{1}{2}\right)\). \(h_{\varepsilon}(t) = \int_{-\infty}^{t}\operatorname{rect}(\tau)\,\mathrm{d}\tau\) ise \(-\frac{1}{2}\)'den \(+\frac{1}{2}\)'ye \(0\)'dan \(1\)'e çıkan rampa, sonrası sabit \(1\)'dir. \(h_{\varepsilon}\!\left(t + \frac{1}{2}\right) - h_{\varepsilon}\!\left(t - \frac{1}{2}\right)\) farkı \([-1, 0]\)'da \(0 \to 1\) çıkar, \([0, 1]\)'de \(1 \to 0\) iner, sonrası \(1 - 1 = 0\) olur \(\implies\) tam \(\Lambda(t)\) ✓!<br />
    • <strong>b) Testi (\(s' * h = s * h'\)):</strong> Her iki taraf da \(\operatorname{rect}\!\left(t + \frac{1}{2}\right) - \operatorname{rect}\!\left(t - \frac{1}{2}\right) = \Lambda'(t)\) verir ✓!<br />
    • <strong>c) Testi:</strong> \(\int_{-\infty}^{t} \Lambda'(\tau)\,\mathrm{d}\tau = \Lambda(t) - \Lambda(-\infty) = \Lambda(t)\) ve \(s' * h_{\varepsilon} = \Lambda(t)\) ✓! Üç kimlik de kusursuz doğrulandı!</p>
  </div>
</article>

<!-- ==================== PRATİK KT-4 ==================== -->
<div class="practice-card" id="pk-4">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma — KT-4 (Yamuk, Impulskamm, Kompleks Üstel, Destek Genişliği &amp; Türev Kuralı)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Kapitel 1'in tüm konvolüsyon becerilerini (Aufgabe 1.8, 1.10, 1.12, 1.13 ve 1.14) tek bir sınav tadındaki dört parçalı problemde kendin dene; takılırsan kademeli ipuçlarını aç:</p>
  <ol>
    <li><strong>Yamuk &amp; Destek Genişliği:</strong> \(s_1(t) = 2\operatorname{rect}\!\left(\frac{t}{4}\right)\) ve \(h_1(t) = \operatorname{rect}\!\left(\frac{t}{2}\right)\) veriliyor.
      <br />(i) \(g_1(t) = s_1(t) * h_1(t)\)'nin kesin sıfır olduğu \(|t| > T_3\) sınırını (\(T_3\)'ü) bulunuz.
      <br />(ii) \(g_1(t)\) yamuğunun alt taban genişliğini, üst düzlük genişliğini ve tepe yüksekliğini hesaplayıp Alan Teoremiyle doğrulayınız.</li>
    <li><strong>Impulskamm ile Sabit Çıkış:</strong> Taban genişliği \(4\), tepe yüksekliği \(1\) olan \(h_2(t) = \Lambda\!\left(\frac{t}{2}\right)\) üçgeni, \(s_2(t) = \sum_{n=-\infty}^{\infty}\delta(t - nT)\) dürtü tarağıyla konvolüsyona sokuluyor: \(g_2(t) = s_2(t) * h_2(t)\).
      <br />(i) Tüm \(t \in \mathbb{R}\) için sabit \(g_2(t) = 1\) elde etmek için \(T\) kaç olmalıdır?
      <br />(ii) Sabit \(g_2(t) = 3\) elde etmek için \(T\) kaç olmalıdır?</li>
    <li><strong>Kompleks Üstel Sıfır Frekansları:</strong> \(s_3(t) = e^{j2\pi f_0 t}\) girişi, \(h_3(t) = \operatorname{rect}\!\left(\frac{t}{2}\right)\) sistemine veriliyor. \(g_3(t) = s_3(t) * h_3(t) = 0\) olması için \(f_0\) hangi değerleri almalıdır? (\(f_0 = 0\) bir çözüm müdür?)</li>
    <li><strong>İntegralsiz Türev Aktarım Kuralı:</strong> \(y(t) = \operatorname{rect}(t) * \left[e^{-2t}\varepsilon(t)\right]\) çıkışının türevi \(y'(t)\)'yi <strong>hiç integral almadan</strong> yalnız türev aktarım kuralı \((s * h)' = s' * h\) yardımıyla bulunuz!</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Formül &amp; Ara Kontrol Değerleri</button>
    <button type="button" class="hint-btn" data-hint="3">🔓 İpucu 3: Adım Adım Tam Çözümü Göster</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p><strong>(1)</strong> \(\operatorname{rect}\!\left(\frac{t}{D}\right)\) darbesi \([-\frac{D}{2}, +\frac{D}{2}]\) aralığında yaşar (genişlik \(D\)); önce \(T_1\) ve \(T_2\)'yi oku ve \(s_1\)'in önündeki \(2\) yükseklik çarpanını unutma!<br />
    <strong>(2)</strong> \(\Lambda\!\left(\frac{t}{2}\right)\) üçgeninin tabanı \(4\), yüksekliği \(1\) olduğuna göre alanı \(\frac{1}{2}\cdot 4\cdot 1 = 2\)'dir; periyodik ortalamanın \(\bar{g}_2 = \frac{\text{Alan}(h_2)}{T}\) olduğunu kullan!<br />
    <strong>(3)</strong> İntegral sınırları bu kez \(-1\) ile \(+1\) arasındadır; önce \(f_0 = 0\)'ı ayrı test et, sonra \(f_0 \neq 0\) için Euler sinüs özdeşliğini kullan!<br />
    <strong>(4)</strong> \(\operatorname{rect}(t) = \varepsilon\!\left(t + \frac{1}{2}\right) - \varepsilon\!\left(t - \frac{1}{2}\right)\) yaz ve türevini al; karşına iki Dirac dürtüsü çıkacak!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p><strong>Ara Kontrol Değerleri (kendi sonucunla kıyasla!):</strong><br />
    • <strong>(1)</strong> \(T_3 = 3\), alt taban \(= 6\), üst düzlük \(= 2\), tepe yüksekliği \(g_{1,\max} = 4\), toplam alan \(= 16\).<br />
    • <strong>(2)</strong> (i) \(T = 2\), (ii) \(T = \frac{2}{3}\).<br />
    • <strong>(3)</strong> \(g_3(t) = e^{j2\pi f_0 t}\cdot 2\operatorname{si}(2\pi f_0)\) çıkmalı; çözümler yarım tam sayılardır (\(f_0 = \frac{k}{2},\; k \in \mathbb{Z}\setminus\{0\}\)), \(f_0 = 0\) çözüm değildir (\(g_3 = 2 \neq 0\)).<br />
    • <strong>(4)</strong> \(y'(t)\), iki adet kaydırılmış \(e^{-2(t \pm 1/2)}\varepsilon(t \pm 1/2)\) üstelinin farkı olarak tek satırda çıkar!</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p><strong>1) Tam Çözüm — Yamuk &amp; Destek Genişliği:</strong></p>
    <ul>
      <li>\(s_1(t) = 2\operatorname{rect}\!\left(\frac{t}{4}\right)\) için \(\left|\frac{t}{4}\right| \le \frac{1}{2} \iff |t| \le 2 \implies T_1 = 2\) (genişlik \(4\), yükseklik \(2\), alan \(4\cdot 2 = 8\)).</li>
      <li>\(h_1(t) = \operatorname{rect}\!\left(\frac{t}{2}\right)\) için \(\left|\frac{t}{2}\right| \le \frac{1}{2} \iff |t| \le 1 \implies T_2 = 1\) (genişlik \(2\), yükseklik \(1\), alan \(2\cdot 1 = 2\)).</li>
      <li>(i) Aufgabe 1.13 kuralıyla: \(\boxed{T_3 = T_1 + T_2 = 2 + 1 = 3}\) (yani \(|t| > 3\) için kesin \(g_1(t) = 0\)).</li>
      <li>(ii) Alt taban genişliği \(4 + 2 = 6\) (\([-3, +3]\)). Dar pencere \([t-1, t+1]\), geniş pencere \([-2, +2]\)'nin tamamen içindeyken \(t - 1 \ge -2 \iff t \ge -1\) ve \(t + 1 \le 2 \iff t \le +1\) olur \(\implies\) üst düzlük aralığı \([-1, +1]\), genişliği \(4 - 2 = 2\). Bu tam örtüşme bölgesinde integrand \(2\cdot 1 = 2\) ve örtüşme genişliği \(2\) olduğundan tepe yüksekliği:
        \[ g_{1,\max} = \int_{t-1}^{t+1} (2\cdot 1)\,\mathrm{d}\tau = 2\cdot 2 = \boxed{4} \]
      </li>
      <li><em>Alan Teoremi Kontrolü:</em> \(\text{Alan}(s_1)\cdot\text{Alan}(h_1) = 8\cdot 2 = 16\). Yamuğun alanı: \(\frac{\text{alt} + \text{üst}}{2}\cdot\text{yükseklik} = \frac{6 + 2}{2}\cdot 4 = 4\cdot 4 = 16\) ✓!</li>
    </ul>

    <p><strong>2) Tam Çözüm — Impulskamm ile Sabit Çıkış:</strong></p>
    <ul>
      <li>\(h_2(t) = \Lambda\!\left(\frac{t}{2}\right)\) üçgeninin desteği \([-2, +2]\) (taban \(4\)), tepe yüksekliği \(1\), alanı \(\text{Alan}(h_2) = \frac{1}{2}\cdot 4\cdot 1 = 2\)'dir. Dolayısıyla ortalama değer \(\bar{g}_2 = \frac{2}{T}\)'dir.</li>
      <li>(i) \(\bar{g}_2 = \frac{2}{T} = 1 \implies \boxed{T = 2}\). Doğrulama (\(t \in [0, 2]\)): \(n=0\) için \(\Lambda(t/2) = 1 - \frac{t}{2}\), \(n=1\) için \(\Lambda((t-2)/2) = 1 - \frac{2-t}{2} = \frac{t}{2}\). Toplam: \(\left(1 - \frac{t}{2}\right) + \frac{t}{2} = 1\) (her \(t \in \mathbb{R}\) için tam sabit!) ✓.</li>
      <li>(ii) \(\bar{g}_2 = \frac{2}{T} = 3 \implies \boxed{T = \frac{2}{3}}\). Doğrulama: \(n\) indislerini \(3m\), \(3m+1\) ve \(3m+2\) olarak \(3\) alt toplama ayırırsak, her biri \(T_{\text{alt}} = 3\cdot\frac{2}{3} = 2\) periyotlu bir (i) tarağıdır ve her biri sabit \(1\) verir \(\implies g_2(t) = 1 + 1 + 1 = 3\) ✓!</li>
    </ul>

    <p><strong>3) Tam Çözüm — Kompleks Üstel Sıfır Frekansları:</strong></p>
    \[ g_3(t) = h_3(t) * s_3(t) = \int_{-1}^{+1} e^{j2\pi f_0 (t - \tau)}\,\mathrm{d}\tau = e^{j2\pi f_0 t}\int_{-1}^{+1} e^{-j2\pi f_0 \tau}\,\mathrm{d}\tau \]
    <ul>
      <li><strong>Özel durum \(f_0 = 0\):</strong> \(g_3(t) = 1\cdot\int_{-1}^{+1} 1\,\mathrm{d}\tau = 1 - (-1) = 2 \neq 0 \implies\) <strong>\(f_0 = 0\) çözüm değildir!</strong></li>
      <li><strong>Genel durum \(f_0 \neq 0\):</strong>
        \[ \int_{-1}^{+1} e^{-j2\pi f_0 \tau}\,\mathrm{d}\tau = \left[\frac{e^{-j2\pi f_0 \tau}}{-j2\pi f_0}\right]_{-1}^{+1} = \frac{e^{-j2\pi f_0} - e^{+j2\pi f_0}}{-j2\pi f_0} = \frac{e^{j2\pi f_0} - e^{-j2\pi f_0}}{j2\pi f_0} = 2\cdot\frac{\sin(2\pi f_0)}{2\pi f_0} = 2\operatorname{si}(2\pi f_0) \]
      </li>
      <li>\(\left|e^{j2\pi f_0 t}\right| = 1 \neq 0\) ve \(\operatorname{si}(0) = 1 \neq 0\) olduğundan:
        \[ g_3(t) = 0 \iff \sin(2\pi f_0) = 0 \;\land\; f_0 \neq 0 \iff 2\pi f_0 = k\pi \iff \boxed{f_0 = \frac{k}{2}, \quad k \in \mathbb{Z}\setminus\{0\}} \]
      </li>
    </ul>

    <p><strong>4) Tam Çözüm — Türev Aktarım Kuralı:</strong></p>
    <p>\(s(t) = \operatorname{rect}(t) = \varepsilon\!\left(t + \frac{1}{2}\right) - \varepsilon\!\left(t - \frac{1}{2}\right)\) yazıp türevini alalım: \(s'(t) = \delta\!\left(t + \frac{1}{2}\right) - \delta\!\left(t - \frac{1}{2}\right)\). Şimdi Aufgabe 1.14(b) kuralı \(y'(t) = (s * h)'(t) = s'(t) * h(t)\) ile (çarpım kuralı KULLANMADAN!) Dirac kaydırmasını uygularız:</p>
    \[ \begin{aligned} y'(t) &= \left[\delta\!\left(t + \frac{1}{2}\right) - \delta\!\left(t - \frac{1}{2}\right)\right] * \left[e^{-2t}\varepsilon(t)\right] \\ &= \boxed{e^{-2\left(t + \frac{1}{2}\right)}\varepsilon\!\left(t + \frac{1}{2}\right) - e^{-2\left(t - \frac{1}{2}\right)}\varepsilon\!\left(t - \frac{1}{2}\right)} \end{aligned} \]
    <p><em>Kontrol:</em> \(t > \frac{1}{2}\) için doğrudan \(y(t) = \int_{t-1/2}^{t+1/2} e^{-2u}\,\mathrm{d}u = \frac{1}{2}\left[e^{-2(t-1/2)} - e^{-2(t+1/2)}\right]\) bulunur; türevi \(y'(t) = e^{-2(t+1/2)} - e^{-2(t-1/2)}\) birebir eşleşir ✓!</p>
  </div>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end"><button type="button" class="done-toggle" data-done="sec-k-kap1">✓ Kapitel 1 KGÜ (1.1–1.14) Tamamlandı</button></div>
`;
