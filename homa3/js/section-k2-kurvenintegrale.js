window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   HÖMA 3 KAPITEL 2.1 - 2.2: KURVENINTEGRALE & 1. HAUPTSATZ (Skript S. 11 - 15)
   Def. 2.1-2.2, Linearität, Lemma 2.3, Bem. 2.4-2.5, Spur Γ, Komposition,
   Def. 2.6, Lemma 2.7, Def. 2.8-2.9, Lemma 2.10, Satz 2.11, Bsp. 2.12
   ============================================================================ */
window.SECTIONS['sec-hm3-k2-kurve'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 2.1–2.2 • Skript S. 11–15</span>
    <span class="hero-tag">Parametrisierung &amp; Arbeit</span>
    <span class="hero-tag">1. Hauptsatz (Satz 2.11)</span>
    <span class="hero-tag">Bsp. 2.12 Girdap Tuzağı</span>
  </div>
  <h1>Kap 2.1–2.2 — Eğrisel İntegraller, Yay Uzunluğu ve 1. Temel Teorem</h1>
  <p>Bir kuvvet alanı boyunca hareket eden parçacığın yaptığı iş (<span class="de-term" data-tr="İş: bir kuvvet alanı F içinde γ eğrisi boyunca yapılan fiziksel mekanik iş ∫_γ F · dx.">Arbeit</span>) nasıl hesaplanır? Skript S. 11–15 eksiksiz anlatımı: düzenli parametreli eğriler, yeniden parametrelendirme ve yön tersleme, yay uzunluğu \(L(\Gamma)\), standart tahmin, korunumlu (<span class="de-term" data-tr="Korunumlu alan: eğrisel integrali yalnızca başlangıç ve bitiş noktalarına bağlı olup ara yoldan bağımsız olan vektör alanı.">konservativ</span>) alanlar, <strong>1. Temel Teorem</strong> ispatı ve \(\operatorname{rot}\mathbf{F} = 0\) olduğu hâlde kapalı integrali \(2\pi\) çıkan meşhur <strong>Beispiel 2.12</strong> (delikli düzlemde girdap alanı: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) ama \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\))!</p>
</div>

<div class="sub-jump" aria-label="Kapitel 2.1-2.2 hızlı atlama çubuğu">
  <a href="#k2-abbr">Kısaltmalar</a>
  <a href="#k2-def21">Def. 2.1–2.2 Kurvenintegral</a>
  <a href="#k2-umparam">Lemma 2.3–2.7 (Yön &amp; Tahmin) &amp; L(\(\Gamma\))</a>
  <a href="#k2-satz211">Satz 2.11 (1. Hauptsatz)</a>
  <a href="#k2-bsp212">Bsp. 2.12 Girdap</a>
  <a href="#k2-st5">Soru Tipi 5–6</a>
  <a href="#k2-mq1">Mini Quiz</a>
</div>

<!-- KISALTMALAR -->
<div class="card" id="k2-abbr">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Eğrisel İntegral Sözlüğü (Kap. 2.1–2.2)</div>
    </div>
    <span class="badge cyan">Tüm Kısaltmalar Açık</span>
  </div>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>\(\gamma(t)\) / \(\mathbf{x}(t)\)</strong> — <em>Parametrisierung</em> (Parametre \(t \in [a,b]\) ile uzayda konum veren eğri fonksiyonu)</div>
    <div class="abbr-chip"><strong>\(\dot{\gamma}(t)\)</strong> — <em>Tangential- / Geschwindigkeitsvektor</em> (Eğrinin teğet / hız vektörü \(d\gamma/dt\))</div>
    <div class="abbr-chip"><strong>\(\Gamma = \gamma([a,b])\)</strong> — <em>Spur / orientierte Kurve</em> (Eğrinin uzaydaki geometrik izi ve yönelimi)</div>
    <div class="abbr-chip"><strong>\(ds = |\dot{\mathbf{x}}(t)|\,dt\)</strong> — <em>Linienelement</em> (Skaler yay uzunluğu diferansiyeli)</div>
    <div class="abbr-chip"><strong>\(\tau(\mathbf{x}(t))\)</strong> — <em>Orientierter Einheitstangentialvektor</em> (Uzunluğu 1 olan yönlü teğet vektörü \(\dot{\mathbf{x}}/|\dot{\mathbf{x}}|\))</div>
    <div class="abbr-chip"><strong>\(L(\Gamma)\)</strong> — <em>Kurvenlänge</em> (Eğrinin toplam yay uzunluğu \(\int_\Gamma ds\))</div>
    <div class="abbr-chip"><strong>\(G \subset \mathbb{R}^n\)</strong> — <em>Gebiet</em> (Açık ve yol-bağlantılı bölge)</div>
    <div class="abbr-chip"><strong>\(K_R\)</strong> — <em>Kreis vom Radius R</em> (Orijin merkezli, \(R\) yarıçaplı, saat yönünün tersine yönlendirilmiş çember)</div>
    <div class="abbr-chip"><strong>MWS</strong> — <em>Mittelwertsatz der Integralrechnung</em> (İntegral Hesabın Ortalama Değer Teoremi)</div>
  </div>
</div>

<!-- 1. DEF 2.1, DEF 2.2 & LINEARITÄT (S. 11-12) -->
<div class="card" id="k2-def21">
  <div class="card-header">
    <div>
      <div class="card-title">1. Düzenli Parametreli Eğriler &amp; Eğrisel İntegral Tanımı</div>
    </div>
    <span class="slide-badge">Kap. 2.1 • Skript S. 11–12 • Def. 2.1–2.2</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Rüzgârlı bir alanda kıvrımlı bir patikada yürüyen bir bisikletli düşün. Rüzgâr arkadan esiyorsa (\(\mathbf{F} \cdot \dot{\gamma} > 0\)) seni iter (pozitif iş), önden esiyorsa (\(\mathbf{F} \cdot \dot{\gamma} < 0\)) seni frenler (negatif iş), tam yandan esiyorsa (\(\mathbf{F} \cdot \dot{\gamma} = 0\)) hiçbir iş yapmaz! Patikayı minik adımlara (\(d\mathbf{x} = \dot{\gamma}(t)\,dt\)) bölüp her adımdaki \(\mathbf{F}\cdot d\mathbf{x}\) işlerini topladığımızda elde ettiğimiz gerçel sayı işte <span class="de-term" data-tr="Eğrisel integral (çizgi integrali): bir vektör alanının bir eğri boyunca teğetsel bileşeninin integrali.">Kurvenintegral</span>'dir!</p>
  </div>

  <div class="formula-card">
    <h4>Definition 2.1 — Regulär Parametrisierte Kurve <span class="badge">Skript S. 11</span></h4>
    <p>\(\gamma : [a, b] \to \mathbb{R}^n\) <strong>parçalı sürekli türevlenebilir</strong> (<span class="de-term" data-tr="Parçalı C¹: eğri her yerde sürekli, sonlu sayıda kırılma (köşe) ve uç nokta hariç C¹, köşelerde tek taraflı türevleri mevcut.">stückweise stetig differenzierbar</span>) olsun; yani \(\gamma\) süreklidir ve sonlu sayıda kırılma (<span class="de-term" data-tr="Kırılma / köşe noktası: eğrinin keskin yön değiştirdiği, yalnızca sağdan ve soldan türevlerin var olduğu nokta.">Knickpunkte</span>) ile uç nokta hariç sürekli türevlenebilirdir (kırılma ve uç noktalarda tek taraflı türevler mevcuttur). Ayrıca \(\gamma\)'nin türevlenebilir olduğu her \(t \in [a,b]\) için (ve kırılma/uç noktalardaki tek taraflı türevler için):</p>
    \[ \dot{\gamma}(t) := \frac{d}{dt}\gamma(t) \neq \mathbf{0} \]
    <p>koşulu sağlanıyorsa \(\gamma\)'ye \(\mathbb{R}^n\)'de <span class="de-term" data-tr="Düzenli parametrelendirilmiş eğri: parçalı C¹ ve hız vektörü γ̇(t) asla sıfır olmayan eğri.">regulär parametrisierte Kurve</span> denir. Düzenli bir \(\gamma\) eğrisi:</p>
    <ul>
      <li><strong><span class="de-term" data-tr="Kapalı eğri: başlangıç noktası ile bitiş noktası aynı olan (γ(a) = γ(b)) eğri.">geschlossen</span></strong> (kapalı) adını alır, eğer \(\gamma(a) = \gamma(b)\) ise.</li>
      <li><strong><span class="de-term" data-tr="Kendini kesmeyen (basit) eğri: uç noktaların olası çakışması dışında aynı noktadan iki kez geçmeyen eğri.">doppelpunktfrei (oder einfach)</span></strong> (basit / çift noktasız) adını alır, eğer \(s < t\) için \(\gamma(s) = \gamma(t) \implies s = a \text{ ve } t = b\) ise.</li>
    </ul>
  </div>

  <div class="formula-card">
    <h4>Definition 2.2 — Kurvenintegral &amp; Linearität <span class="badge">Skript S. 11–12</span></h4>
    <p>\(U \subset \mathbb{R}^n\) açık, \(\gamma([a, b]) \subset U\) ve \(\mathbf{F}\) vektör alanı \(U\) üzerinde (veya en azından eğri boyunca, \(t \mapsto \mathbf{F}(\gamma(t))\)) sürekli olsun. \(\mathbf{F}\)'nin \(\gamma\) boyunca eğrisel integrali:</p>
    \[ \boxed{\int_\gamma \mathbf{F} \cdot d\mathbf{x} := \int_a^b \mathbf{F}(\gamma(t)) \cdot \dot{\gamma}(t)\,dt = \sum_{k=1}^N \int_{a_{k-1}}^{a_k} \mathbf{F}(\gamma(t)) \cdot \dot{\gamma}(t)\,dt} \]
    <p>(burada \(a = a_0 < a_1 < \dots < a_N = b\), \(\gamma\)'nin her \([a_{k-1}, a_k]\) alt aralığında \(C^1\) olduğu parçalamadır). Biçimsel olarak \(d\mathbf{x} = \dot{\gamma}(t)\,dt\) yazılır.</p>
    <p><strong>Doğrusallık (<span class="de-term" data-tr="Doğrusallık: vektör alanlarının doğrusal bileşiminin integrali, integrallerin aynı doğrusal bileşimine eşittir.">Linearität</span> — Skript S. 12):</strong> İç çarpımın ve 1D Riemann integralinin doğrusallığından, herhangi iki sürekli alan \(\mathbf{F}, \mathbf{G}\) ve \(\lambda, \mu \in \mathbb{R}\) için:</p>
    \[ \begin{aligned} \int_\gamma (\lambda\mathbf{F} + \mu\mathbf{G}) \cdot d\mathbf{x} &= \int_a^b \bigl(\lambda\mathbf{F}(\gamma(t)) + \mu\mathbf{G}(\gamma(t))\bigr)\cdot\dot{\gamma}(t)\,dt \\ &= \lambda\int_a^b \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt + \mu\int_a^b \mathbf{G}(\gamma(t))\cdot\dot{\gamma}(t)\,dt = \lambda\int_\gamma \mathbf{F}\cdot d\mathbf{x} + \mu\int_\gamma \mathbf{G}\cdot d\mathbf{x} \end{aligned} \]
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Matematiksel Tür</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\gamma : [a,b] \to U\)</td><td>Regulär parametrisierte Kurve</td><td>Düzenli parametrelendirilmiş eğri</td><td>Vektör değerli fonksiyon</td></tr>
        <tr><td>\(\dot{\gamma}(t)\)</td><td>Tangentialvektor</td><td>Eğrinin \(t\) anındaki hız / teğet vektörü (\(\neq \mathbf{0}\))</td><td>\(\mathbb{R}^n\) vektörü</td></tr>
        <tr><td>\(d\mathbf{x} = \dot{\gamma}(t)\,dt\)</td><td>Orientiertes Linienelement</td><td>Yönelimli sonsuz küçük yol vektörü</td><td>Biçimsel vektör diferansiyeli</td></tr>
        <tr><td>\(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\)</td><td>Kurvenintegral (Arbeit)</td><td>\(\mathbf{F}\)'nin \(\gamma\) boyunca yaptığı toplam iş</td><td>Tek bir gerçel sayı (\(\in \mathbb{R}\))</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 2. LEMMA 2.3, BEM 2.4-2.5, SPUR, KOMPOSITION, DEF 2.6, LEMMA 2.7 (S. 12-14) -->
<div class="card" id="k2-umparam">
  <div class="card-header">
    <div>
      <div class="card-title">2. Yeniden Parametrelendirme, Yönelim, Yay Uzunluğu &amp; Standart Tahmin</div>
    </div>
    <span class="slide-badge">Kap. 2.1 • Skript S. 12–14 • Lemma 2.3, Bem. 2.4–2.5, Def. 2.6, Lemma 2.7</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Aynı dağ yolunu ister koşarak (hızlı parametre), ister yürüyerek (yavaş parametre) çık: aynı yönü koruduğun sürece kuvvet alanının yaptığı iş <strong>birebir aynıdır</strong> (Lemma 2.3 — yeniden parametrelendirme değişmezliği: artan \(\tau\) için \(\int_{\gamma\circ\tau}\mathbf{F}\cdot d\mathbf{x} = \int_\gamma \mathbf{F}\cdot d\mathbf{x}\))! Ama yolu <strong>tersten</strong> (zirveden aşağı) inersen tüm itme kuvvetleri artık frenleme olur, bu yüzden integralin sadece <strong>işareti ters döner</strong> (Bem. 2.4 — yön tersleme kuralı: \(\int_{\gamma^{-1}}\mathbf{F}\cdot d\mathbf{x} = -\int_\gamma \mathbf{F}\cdot d\mathbf{x}\))!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Lemma 2.3 — Umparametrisierungsinvarianz <span class="badge">Skript S. 12</span></h4>
      <p>\(\tau : [\alpha, \beta] \to [a, b]\) sürekli türevlenebilir ve <strong>kesin artan</strong> (<span class="de-term" data-tr="Kesin artan: s₁ < s₂ iken τ(s₁) < τ(s₂) sağlayan, yani geçiş yönünü koruyan dönüşüm.">streng monoton wachsend</span>), \(\tau(\alpha) = a\) ve \(\tau(\beta) = b\) olsun:</p>
      \[ \int_{\gamma \circ \tau} \mathbf{F}\cdot d\mathbf{x} = \int_\gamma \mathbf{F}\cdot d\mathbf{x} \]
      <p><strong>Adım Adım Kanıt (Zincir Kuralı + Yerine Koyma):</strong> Önce bileşke eğrinin hızı \(\frac{d}{ds}\bigl(\gamma(\tau(s))\bigr) = \dot{\gamma}(\tau(s))\,\tau'(s)\) yazılır, ardından \(t = \tau(s) \implies dt = \tau'(s)\,ds\) dönüşümü uygulanır (alt sınır \(s=\alpha \mapsto t=\tau(\alpha)=a\), üst sınır \(s=\beta \mapsto t=\tau(\beta)=b\)):</p>
      \[ \begin{aligned} \int_{\gamma \circ \tau} \mathbf{F}\cdot d\mathbf{x} &= \int_\alpha^\beta \mathbf{F}\bigl(\gamma(\tau(s))\bigr) \cdot \frac{d}{ds}\bigl(\gamma(\tau(s))\bigr)\,ds \\ &= \int_\alpha^\beta \mathbf{F}\bigl(\gamma(\tau(s))\bigr) \cdot \bigl(\dot{\gamma}(\tau(s))\,\tau'(s)\bigr)\,ds \\ &= \int_\alpha^\beta \Bigl(\mathbf{F}\bigl(\gamma(\tau(s))\bigr) \cdot \dot{\gamma}(\tau(s))\Bigr)\,\underbrace{\tau'(s)\,ds}_{=\,dt} \\ &= \int_{\tau(\alpha)}^{\tau(\beta)} \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt = \int_a^b \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt = \int_\gamma \mathbf{F}\cdot d\mathbf{x} \end{aligned} \]
    </div>
    <div class="formula-card">
      <h4>Bemerkung 2.4 — Yön Tersleme (Orientierungsumkehr) <span class="badge">Skript S. 12</span></h4>
      <p>Ters yönde katedilen eğri \(\gamma^{-1}(t) := \gamma(b + a - t)\) (\(t \in [a, b]\)) için:</p>
      \[ \boxed{\int_{\gamma^{-1}} \mathbf{F} \cdot d\mathbf{x} = -\int_\gamma \mathbf{F} \cdot d\mathbf{x}} \]
      <p><strong>Adım Adım Kanıt (\(u = b + a - t\) Yerine Koyma &amp; Sınır Çevirme):</strong> Zincir kuralıyla \(\frac{d}{dt}\gamma^{-1}(t) = \dot{\gamma}(b+a-t)\cdot(-1) = -\dot{\gamma}(b+a-t)\). Şimdi \(u = b + a - t \implies du = -dt\) (yani \(-dt = +du\)) dönüşümünü yapalım; sınırlar \(t = a \mapsto u = b\) ve \(t = b \mapsto u = a\) olur, ardından \(\int_b^a = -\int_a^b\) ile sınırları düzeltiriz:</p>
      \[ \begin{aligned} \int_{\gamma^{-1}} \mathbf{F}\cdot d\mathbf{x} &= \int_a^b \mathbf{F}\bigl(\gamma(b+a-t)\bigr)\cdot\bigl(-\dot{\gamma}(b+a-t)\bigr)\,dt \\ &= \int_a^b \mathbf{F}\bigl(\gamma(b+a-t)\bigr)\cdot\dot{\gamma}(b+a-t)\,\underbrace{(-dt)}_{=\,+du} \\ &= \int_b^a \mathbf{F}(\gamma(u))\cdot\dot{\gamma}(u)\,du \\ &= -\int_a^b \mathbf{F}(\gamma(u))\cdot\dot{\gamma}(u)\,du = -\int_\gamma \mathbf{F}\cdot d\mathbf{x} \end{aligned} \]
      <p>Ters yönde katedilen geometrik eğriye <strong>\(-\Gamma\)</strong> deriz.</p>
    </div>
  </div>

  <h3>Spur \(\Gamma\), Başlangıç Noktası (Bem. 2.5) &amp; Eğri Bileşimi \(\gamma_1 \oplus \gamma_2\) (Skript S. 12–13)</h3>
  <ul>
    <li><strong><span class="de-term" data-tr="Eğri izi: parametrenin uzayda çizdiği geometrik nokta kümesi Γ = γ([a, b]).">Spur</span> \(\Gamma = \gamma([a,b])\) ve Yönelim (<span class="de-term" data-tr="Yönelim / katetme yönü: eğrinin hangi uçtan hangi uca doğru izlendiği bilgisi.">Orientierung / Durchlaufsinn</span>):</strong> \(\Gamma \subset \mathbb{R}^n\) kümesi düzenli ve çift noktasız bir parametrelendirmeye \(\mathbf{x}(t)\) sahipse \(\Gamma\)'ya <em>reguläre Kurve</em> denir. Lemma 2.3 (yeniden parametrelendirme değişmezliği: artan \(\tau\) için \(\int_{\gamma\circ\tau}\mathbf{F}\cdot d\mathbf{x} = \int_\gamma \mathbf{F}\cdot d\mathbf{x}\)) ve Bem. 2.4 (yön tersleme kuralı: \(\int_{\gamma^{-1}}\mathbf{F}\cdot d\mathbf{x} = -\int_\gamma \mathbf{F}\cdot d\mathbf{x}\)) gereği \(\int_\Gamma \mathbf{F}\cdot d\mathbf{x} = \int_a^b \mathbf{F}(\mathbf{x}(t))\cdot\dot{\mathbf{x}}(t)\,dt\) parametrenin hızından bağımsızdır; sadece \(\Gamma\) izine ve yönelimine bağlıdır!</li>
    <li><strong>Bemerkung 2.5 (Skript S. 13):</strong> <strong>Kapalı</strong> eğrilerde (\(\mathbf{x}(a) = \mathbf{x}(b)\)) eğrisel integral, turu çemberin hangi başlangıç noktasından başlattığından da <strong>tamamen bağımsızdır</strong>!</li>
    <li><strong>Eğri Bileşimi (<span class="de-term" data-tr="Eğri bileşimi: birincinin bitiş noktasından ikincinin başlamasıyla iki eğrinin uç uca eklenmesi.">Komposition</span> \(\gamma_1 \oplus \gamma_2\)):</strong> \(\gamma_1 : [a,b] \to \mathbb{R}^n\) ve \(\gamma_2 : [c,d] \to \mathbb{R}^n\) eğrileri \(\gamma_1(b) = \gamma_2(c)\) ucunda birleşiyorsa:
      \[ (\gamma_1 \oplus \gamma_2)(t) := \begin{cases} \gamma_1(t), & t \in [a, b] \\ \gamma_2(c - b + t), & t \in (b,\; b + d - c] \end{cases} \]
      Karşılık gelen birleşik eğri \(\Gamma_1 + \Gamma_2\) (ve \(\Gamma_1 + (-\Gamma_2) =: \Gamma_1 - \Gamma_2\)) için eğrisel integraller <strong>toplamsaldır</strong> (<span class="de-term" data-tr="Toplamsallık: art arda eklenen yollar üzerindeki integral, parçaların integrallerinin toplamıdır.">additiv</span>):
      \[ \int_{\Gamma_1 \pm \Gamma_2} \mathbf{F} \cdot d\mathbf{x} = \int_{\Gamma_1} \mathbf{F}\cdot d\mathbf{x} \pm \int_{\Gamma_2} \mathbf{F}\cdot d\mathbf{x} \]
    </li>
  </ul>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 2.6 — Linienelement \(ds\), \(\tau\) &amp; Kurvenlänge \(L(\Gamma)\) <span class="badge">Skript S. 13</span></h4>
      \[ ds := |\dot{\mathbf{x}}(t)|\,dt \qquad (\text{Linienelement}) \]
      \[ \tau(\mathbf{x}(t)) := \frac{\dot{\mathbf{x}}(t)}{|\dot{\mathbf{x}}(t)|} \qquad (\text{orientierter Einheitstangentialvektor}) \]
      <p>(Kırılma noktalarında \(\tau\) sağdan türev ile belirlenir.) Eğrinin uzunluğu (<span class="de-term" data-tr="Eğri / yay uzunluğu: hız büyüklüğünün zaman üzerinden integrali L(Γ) = ∫ |ẋ(t)| dt.">Kurvenlänge</span>):</p>
      \[ L(\Gamma) = \int_a^b |\dot{\mathbf{x}}(t)|\,dt = \int_\Gamma ds \]
      <p>Eğrisel integralin geometrik yorumu (\(d\mathbf{x} = \dot{\mathbf{x}}dt = \frac{\dot{\mathbf{x}}}{|\dot{\mathbf{x}}|}|\dot{\mathbf{x}}|dt = \tau\,ds\)):</p>
      \[ \int_\Gamma \mathbf{F}\cdot d\mathbf{x} = \int_\Gamma \mathbf{F} \cdot \tau\,ds \]
    </div>
    <div class="formula-card">
      <h4>Lemma 2.7 — Standardabschätzung <span class="badge">Skript S. 14</span></h4>
      <p>\(\Gamma\) boyunca sürekli her \(\mathbf{F}\) vektör alanı için:</p>
      \[ \boxed{\left|\int_\Gamma \mathbf{F} \cdot d\mathbf{x}\right| \le \sup_{\mathbf{x} \in \Gamma}|\mathbf{F}(\mathbf{x})|\cdot L(\Gamma)} \]
      <p><strong>Adım Adım Kanıt:</strong> Sırasıyla integral için üçgen eşitsizliğini (\(\left|\int_a^b g\,dt\right| \le \int_a^b |g|\,dt\)), noktasal Cauchy-Schwarz eşitsizliğini (\(|\mathbf{u}\cdot\mathbf{v}| \le |\mathbf{u}|\,|\mathbf{v}|\)) ve her \(t \in [a,b]\) için \(|\mathbf{F}(\mathbf{x}(t))| \le \sup_{\mathbf{x}\in\Gamma}|\mathbf{F}(\mathbf{x})|\) sabit üst sınırını uygularız:</p>
      \[ \begin{aligned} \left|\int_\Gamma \mathbf{F}\cdot d\mathbf{x}\right| &= \left|\int_a^b \mathbf{F}(\mathbf{x}(t))\cdot\dot{\mathbf{x}}(t)\,dt\right| \\ &\le \int_a^b \bigl|\mathbf{F}(\mathbf{x}(t))\cdot\dot{\mathbf{x}}(t)\bigr|\,dt && (\text{üçgen eşitsizliği}) \\ &\le \int_a^b |\mathbf{F}(\mathbf{x}(t))|\,|\dot{\mathbf{x}}(t)|\,dt && (\text{Cauchy-Schwarz}) \\ &\le \int_a^b \left(\sup_{\mathbf{x}\in\Gamma}|\mathbf{F}(\mathbf{x})|\right)|\dot{\mathbf{x}}(t)|\,dt && (|\mathbf{F}(\mathbf{x}(t))| \le \sup|\mathbf{F}|) \\ &= \left(\sup_{\mathbf{x}\in\Gamma}|\mathbf{F}(\mathbf{x})|\right)\int_a^b |\dot{\mathbf{x}}(t)|\,dt && (\text{sabit dışarı çekildi}) \\ &= \sup_{\mathbf{x}\in\Gamma}|\mathbf{F}(\mathbf{x})|\cdot L(\Gamma) && (\text{Def. 2.6}) \end{aligned} \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 190" width="680" height="190" role="img" aria-label="Yönlendirilmiş eğri Γ, birim teğet vektörü τ, alan vektörü F ve yön tersleme -Γ diyagramı">
      <defs>
        <marker id="k2-arr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k2-arr-c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-cyan)" />
        </marker>
        <marker id="k2-arr-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- Curve Γ -->
      <text x="195" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Yönlendirilmiş Eğri Γ: ∫_Γ F · dx = ∫_Γ (F · τ) ds</text>
      <path d="M 45 145 C 120 155, 175 65, 255 82 C 305 92, 330 58, 365 48" fill="none" stroke="var(--rwth-blue)" stroke-width="3" />
      <circle cx="45" cy="145" r="5" fill="var(--rwth-blue)" />
      <text x="45" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">γ(a) = x₀</text>
      <circle cx="365" cy="48" r="5" fill="var(--rwth-blue)" />
      <text x="365" y="36" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">γ(b) = x₁</text>
      <!-- Point on curve at (195, 92) -->
      <circle cx="195" cy="92" r="4.5" fill="var(--accent-cyan)" />
      <!-- Unit tangent tau -->
      <line x1="195" y1="92" x2="248" y2="75" stroke="var(--accent-cyan)" stroke-width="2.6" marker-end="url(#k2-arr-c)" />
      <text x="255" y="72" font-size="12" font-weight="800" fill="var(--accent-cyan)">τ = ẋ/|ẋ|</text>
      <!-- Vector field F at same point -->
      <line x1="195" y1="92" x2="232" y2="38" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#k2-arr-r)" />
      <text x="238" y="38" font-size="12" font-weight="800" fill="var(--accent-red)">F(x)</text>
      <!-- Projection dashed line -->
      <line x1="232" y1="38" x2="239" y2="78" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="3,3" />
      <text x="155" y="138" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">Γ (ileri yön)</text>

      <!-- Divider -->
      <line x1="415" y1="18" x2="415" y2="175" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Right: Orientation reversal summary -->
      <rect x="435" y="30" width="228" height="140" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="549" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Yön Tersleme (Bem. 2.4)</text>
      <path d="M 465 92 Q 549 62 633 92" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#k2-arr-b)" />
      <text x="549" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--rwth-blue)">+Γ : ∫_Γ F · dx = +W</text>
      <path d="M 633 125 Q 549 155 465 125" fill="none" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k2-arr-r)" />
      <text x="549" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-red)">−Γ : ∫_(−Γ) F · dx = −W</text>
    </svg>
    <div class="diagram-caption">Eğrisel integral \(\int_\Gamma \mathbf{F}\cdot\tau\,ds\) her noktada alanın teğetsel bileşenini yay elemanı \(ds\) boyunca toplar; yönü terslemek (\(-\Gamma\)) sonucu \(-1\) ile çarpar.</div>
  </div>
</div>

<!-- 3. KAP. 2.2: DEF 2.8, DEF 2.9, LEMMA 2.10, SATZ 2.11 (1. HAUPTSATZ) (S. 14-15) -->
<div class="card" id="k2-satz211">
  <div class="card-header">
    <div>
      <div class="card-title">3. Korunumlu Alanlar &amp; 1. Temel Teorem (1. Hauptsatz für Kurvenintegrale)</div>
    </div>
    <span class="slide-badge">Kap. 2.2 • Skript S. 14–15 • Def. 2.8–2.9, Lemma 2.10, Satz 2.11</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Zemin kattan 4. kata ister dik merdivenle, ister geniş bir rampayla, ister bina etrafında 3 tur atarak çık: yerçekimi kuvvetinin yaptığı net iş sadece <strong>başlangıç ve bitiş yüksekliğinin farkına</strong> (\(h(\mathbf{x}_1) - h(\mathbf{x}_0)\)) bağlıdır! İşte integralin seçilen ara yoldan bağımsız olduğu bu harika vektör alanlarına <span class="de-term" data-tr="Korunumlu (konservatif) vektör alanı: eğrisel integrali yoldan bağımsız olan, yani her kapalı döngüde sıfır iş yapan alan.">konservativ</span> denir — ve 1. Temel Teorem bu alanların <strong>tam olarak Gradientenfelder</strong> olduğunu kanıtlar!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 2.8 — Gebiet (Bölge) <span class="badge">Skript S. 14</span></h4>
      <p>\(G \subset \mathbb{R}^n\) hem <strong>açık</strong> hem de <strong>yol-bağlantılı</strong> (<span class="de-term" data-tr="Yol-bağlantılı: kümedeki herhangi iki nokta tamamen kümenin içinde kalan düzenli bir eğri ile birleştirilebilir.">wegzusammenhängend</span>) bir alt küme ise \(G\)'ye bir <span class="de-term" data-tr="Bölge: açık ve yol-bağlantılı küme G ⊂ ℝⁿ (tek parça, kenar çizgisi dahil değil).">Gebiet</span> denir.</p>
    </div>
    <div class="formula-card">
      <h4>Definition 2.9 — Wegunabhängigkeit &amp; Konservativ <span class="badge">Skript S. 14</span></h4>
      <p>\(G\) bölgesinde sürekli \(\mathbf{F}\) için aynı başlangıç ve bitiş noktasına sahip her \(\Gamma, \Gamma' \subset G\) eğrisinde \(\int_\Gamma \mathbf{F}\cdot d\mathbf{x} = \int_{\Gamma'} \mathbf{F}\cdot d\mathbf{x}\) sağlanıyorsa integral <span class="de-term" data-tr="Yoldan bağımsızlık: başlangıç ve bitiş aynı kaldıkça hangi eğri seçilirse seçilsin integralin değişmemesi.">unabhängig vom Weg</span>, \(\mathbf{F}\) ise <strong>konservativ</strong> olarak adlandırılır.</p>
    </div>
  </div>

  <div class="formula-card">
    <h4>Lemma 2.10 — Kapalı Eğri Kriteri <span class="badge">Skript S. 14</span></h4>
    <p>\(G \subset \mathbb{R}^n\) bölgesinde sürekli bir \(\mathbf{F}\) vektör alanı <strong>ancak ve ancak</strong> \(G\) içindeki her düzenli <strong>kapalı</strong> eğri \(\Gamma\) boyunca</p>
    \[ \oint_\Gamma \mathbf{F} \cdot d\mathbf{x} = 0 \]
    <p>sağlanıyorsa konservatiftir! <strong>Adım Adım Kanıt:</strong> Aynı \(\mathbf{x}_0\)'dan \(\mathbf{x}_1\)'e giden iki yol \(\Gamma_1, \Gamma_2\) alırsak \(\Gamma := \Gamma_1 + (-\Gamma_2) = \Gamma_1 - \Gamma_2\) kapalı bir döngü oluşturur (önce \(\Gamma_1\) ile \(\mathbf{x}_0 \to \mathbf{x}_1\), sonra \(-\Gamma_2\) ile \(\mathbf{x}_1 \to \mathbf{x}_0\)). Toplamsallık ve Bemerkung 2.4 (\(\int_{-\Gamma_2} = -\int_{\Gamma_2}\)) ile:</p>
    \[ \begin{aligned} \oint_{\Gamma_1 - \Gamma_2}\mathbf{F}\cdot d\mathbf{x} &= \int_{\Gamma_1}\mathbf{F}\cdot d\mathbf{x} + \int_{-\Gamma_2}\mathbf{F}\cdot d\mathbf{x} = \int_{\Gamma_1}\mathbf{F}\cdot d\mathbf{x} - \int_{\Gamma_2}\mathbf{F}\cdot d\mathbf{x} \\ \implies \oint_{\Gamma_1 - \Gamma_2}\mathbf{F}\cdot d\mathbf{x} &= 0 \iff \int_{\Gamma_1}\mathbf{F}\cdot d\mathbf{x} = \int_{\Gamma_2}\mathbf{F}\cdot d\mathbf{x} \end{aligned} \]
  </div>

  <div class="formula-card">
    <h4>Satz 2.11 — 1. Hauptsatz für Kurvenintegrale <span class="badge">Skript S. 14–15</span></h4>
    <p>\(G \subset \mathbb{R}^n\) bir bölge olsun:</p>
    <ul>
      <li><strong>(i)</strong> \(h : G \to \mathbb{R}\) sürekli türevlenebilir (\(C^1\)) ve \(\mathbf{F} = \nabla h\) ise, \(\gamma(0) = \mathbf{x}_0\) ile \(\gamma(1) = \mathbf{x}_1\) noktalarını bağlayan her düzenli parametreli \(\gamma : [0, 1] \to G\) eğrisi için:
        \[ \boxed{\int_\gamma \mathbf{F} \cdot d\mathbf{x} = \int_\gamma \nabla h \cdot d\mathbf{x} = h(\mathbf{x}_1) - h(\mathbf{x}_0)} \]
      </li>
      <li><strong>(ii)</strong> \(\mathbf{F} : G \to \mathbb{R}^n\) sürekli bir vektör alanı ise:
        \[ \boxed{\mathbf{F} \text{ ist konservativ in } G \iff \mathbf{F} \text{ ist ein Gradientenfeld in } G} \]
      </li>
    </ul>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam İspat — Satz 2.11 (Skript S. 15)</span>
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: (i) İfadesinin ve (ii) (⇐) Yönünün İspatı">
      <p>Önce eğrisel integral tanımında \(\mathbf{F} = \nabla h\) yerine koyarız, ardından Beispiel 1.3'teki (eğri boyunca türev: \(\frac{d}{dt}h(\gamma(t)) = \nabla h(\gamma(t)) \cdot \dot{\gamma}(t)\)) zincir kuralını tersten okuyup 1D Analiz'in Temel Teoremi'ni (\(\int_0^1 g'(t)\,dt = [g(t)]_0^1 = g(1) - g(0)\)) uygularız:</p>
      \[ \begin{aligned} \int_\gamma \mathbf{F}\cdot d\mathbf{x} &= \int_0^1 \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt && (\text{Def. 2.2}) \\ &= \int_0^1 \nabla h(\gamma(t)) \cdot \dot{\gamma}(t)\,dt && (\mathbf{F} = \nabla h) \\ &= \int_0^1 \frac{d}{dt}\bigl(h(\gamma(t))\bigr)\,dt && (\text{Bsp. 1.3 zincir kuralı}) \\ &= \Bigl[h(\gamma(t))\Bigr]_{t=0}^{t=1} = h(\gamma(1)) - h(\gamma(0)) = h(\mathbf{x}_1) - h(\mathbf{x}_0) \end{aligned} \]
      <p>Sonuç yalnızca \(\mathbf{x}_0\) ve \(\mathbf{x}_1\)'e bağlı olduğundan her Gradientenfeld yoldan bağımsız (konservatif) olur! Bu da (ii)'deki (\(\Leftarrow\)) yönünü hemen kanıtlar.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Parçalı \(C^1\) eğrilerde de kırılma noktaları \(0 = a_0 < a_1 < \dots < a_N = 1\) boyunca teleskopik toplam oluşur: \(\sum_{k=1}^N \bigl(h(\gamma(a_k)) - h(\gamma(a_{k-1}))\bigr) = h(\gamma(a_N)) - h(\gamma(a_0)) = h(\mathbf{x}_1) - h(\mathbf{x}_0)\)!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: (ii) (⇒) Yönü — Potansiyel Fonksiyonu h(x)'i İnşa Et">
      <p>Şimdi \(\mathbf{F}\)'nin \(G\)'de sürekli ve konservatif olduğunu varsayalım; \(\nabla h = \mathbf{F}\) sağlayan bir \(h\) üretmemiz gerekiyor. Bölgede sabit bir başlangıç noktası \(\mathbf{x}_0 \in G\) seçelim. \(G\) yol-bağlantılı olduğundan her \(\mathbf{x} \in G\) noktasını \(\mathbf{x}_0\)'a bağlayan bir \(\Gamma(\mathbf{x}) \subset G\) eğrisi vardır. Potansiyeli şöyle tanımlayalım:</p>
      \[ h(\mathbf{x}) := \int_{\Gamma(\mathbf{x})} \mathbf{F} \cdot d\mathbf{y} \]
      <p>(\(\mathbf{F}\) yoldan bağımsız olduğu için bu değer seçtiğimiz \(\Gamma(\mathbf{x})\) yoluna bağlı değildir; yani \(h(\mathbf{x})\) tek anlamlı ve iyi tanımlıdır!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Amacımız \(h\)'nin her \(k\)-inci kısmi türevinin tam olarak \(F_k(\mathbf{x})\) olduğunu kanıtlamak.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: h(x + s ê_k) − h(x) Farkını Tek Bir Doğru Parçasına İndirge">
      <p>\(G\) açık küme olduğu için sabit bir \(\mathbf{x} \in G\) etrafında küçük bir küre tamamen \(G\)'nin içindedir; yani \(|s|\) yeterince küçükken \(\mathbf{x}\) ile \(\mathbf{x} + s\hat{\mathbf{e}}_k\) arasındaki düz doğru parçası \([\mathbf{x},\; \mathbf{x} + s\hat{\mathbf{e}}_k]\) tamamen \(G\) içinde kalır. Yoldan bağımsızlık sayesinde \(\Gamma(\mathbf{x} + s\hat{\mathbf{e}}_k)\) olarak önce \(\Gamma(\mathbf{x})\) ile \(\mathbf{x}\)'e gelip sonra bu doğru parçasından ilerleyen bileşik yolu \(\Gamma(\mathbf{x}) \oplus [\mathbf{x},\; \mathbf{x} + s\hat{\mathbf{e}}_k]\) seçer ve toplamsallığı uygularız:</p>
      \[ \begin{aligned} h(\mathbf{x} + s\hat{\mathbf{e}}_k) - h(\mathbf{x}) &= \int_{\Gamma(\mathbf{x}) \oplus [\mathbf{x},\; \mathbf{x} + s\hat{\mathbf{e}}_k]} \mathbf{F}\cdot d\mathbf{y} - \int_{\Gamma(\mathbf{x})} \mathbf{F}\cdot d\mathbf{y} \\ &= \left(\cancel{\int_{\Gamma(\mathbf{x})} \mathbf{F}\cdot d\mathbf{y}} + \int_{[\mathbf{x},\; \mathbf{x} + s\hat{\mathbf{e}}_k]} \mathbf{F}\cdot d\mathbf{y}\right) - \cancel{\int_{\Gamma(\mathbf{x})} \mathbf{F}\cdot d\mathbf{y}} \\ &= \int_{[\mathbf{x},\; \mathbf{x} + s\hat{\mathbf{e}}_k]} \mathbf{F}\cdot d\mathbf{y} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\Gamma(\mathbf{x})\) yolları birbirini götürdü ve geriye yalnızca \(k\)-inci eksen boyunca uzunluğu \(|s|\) olan küçücük bir doğru parçası kaldı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: Doğru Parçasını Parametrelendir ve Ortalama Değer Teoremini Uygula">
      <p>Doğru parçasını \(\mathbf{y}(t) = \mathbf{x} + t\hat{\mathbf{e}}_k\) (\(t\) değeri \(0\)'dan \(s\)'ye kadar) ile parametrelendirelim. Hız vektörü \(\dot{\mathbf{y}}(t) = \hat{\mathbf{e}}_k = (0, \dots, 1, \dots, 0)^T\) (sadece \(k\)-inci bileşende \(1\)) olduğundan iç çarpım yalnızca \(k\)-inci bileşeni seçer:</p>
      \[ \mathbf{F}(\mathbf{y}(t))\cdot\dot{\mathbf{y}}(t) = \mathbf{F}(\mathbf{x} + t\hat{\mathbf{e}}_k)\cdot\hat{\mathbf{e}}_k = F_k(\mathbf{x} + t\hat{\mathbf{e}}_k) \]
      <p>İki tarafı \(s \neq 0\) ile bölelim ve sürekli \(F_k\) için İntegral Ortalama Değer Teoremi'ni (<span class="de-term" data-tr="İntegral Ortalama Değer Teoremi: sürekli bir g fonksiyonu için (1/s) ∫₀ˢ g(t) dt = g(t₀) sağlayan bir t₀ değeri 0 ile s arasında vardır.">Mittelwertsatz der Integralrechnung</span>) uygulayalım (bu eşitlik hem \(s > 0\) hem \(s < 0\) için \(0\) ile \(s\) arasındaki bir \(t_0\) noktasıyla geçerlidir):</p>
      \[ \begin{aligned} \frac{h(\mathbf{x} + s\hat{\mathbf{e}}_k) - h(\mathbf{x})}{s} &= \frac{1}{s}\int_0^s \mathbf{F}(\mathbf{x} + t\hat{\mathbf{e}}_k)\cdot\hat{\mathbf{e}}_k\,dt \\ &= \frac{1}{s}\int_0^s F_k(\mathbf{x} + t\hat{\mathbf{e}}_k)\,dt = F_k(\mathbf{x} + t_0\hat{\mathbf{e}}_k) \qquad (|t_0| \le |s|) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kısmi türevin tanımı olan fark oranını tek bir noktasal değere \(F_k(\mathbf{x} + t_0\hat{\mathbf{e}}_k)\) eşitledik!</div>
    </div>
    <div class="step-item" data-step-title="Adım 5: s → 0 Limitini Al">
      <p>\(t_0\) noktası \(0\) ile \(s\) arasında sıkıştığından (\(|t_0| \le |s|\)), \(s \to 0\) iken sandviç teoremiyle \(t_0 \to 0\) ve dolayısıyla \(\mathbf{x} + t_0\hat{\mathbf{e}}_k \to \mathbf{x}\) olur. \(F_k\) fonksiyonu \(\mathbf{x}\)'te sürekli olduğu için limit doğrudan içeri girer:</p>
      \[ \begin{aligned} \frac{\partial h}{\partial x_k}(\mathbf{x}) &:= \lim_{s \to 0} \frac{h(\mathbf{x} + s\hat{\mathbf{e}}_k) - h(\mathbf{x})}{s} \\ &= \lim_{s \to 0} F_k(\mathbf{x} + t_0\hat{\mathbf{e}}_k) = F_k\!\left(\mathbf{x} + \Bigl(\lim_{s\to 0} t_0\Bigr)\hat{\mathbf{e}}_k\right) = F_k(\mathbf{x}) \end{aligned} \]
      <p>Bu eşitlik tüm \(k = 1, \dots, n\) ve tüm \(\mathbf{x} \in G\) için geçerli olduğundan \(\nabla h = \mathbf{F}\), yani \(\mathbf{F}\) bir <strong>Gradientenfeld</strong>'dir! (İspat tamam!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ayrıca Satz 2.11 (eğri integralleri için 1. Temel Teorem: \(\mathbf{F}\text{ konservatif} \iff \mathbf{F} = \nabla h\) ve \(\int_\gamma \nabla h\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\)) ile Lemma 1.22'yi (her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\)) birleştirince \(n = 2, 3\) için önemli bir sonuç çıkar: <strong>\(G\)'de konservatif (\(C^1\)) \(\implies \operatorname{rot}\mathbf{F} = \mathbf{0}\) in \(G\)!</strong></div>
    </div>
  </div>
</div>

<!-- 4. BEISPIEL 2.12 — GİRDAP ALANI KARŞI-ÖRNEĞİ (S. 15) -->
<div class="card" id="k2-bsp212">
  <div class="card-header">
    <div>
      <div class="card-title">4. Beispiel 2.12 — \(\operatorname{rot}\mathbf{F} = 0\) Ama Konservatif Olmayan Meşhur Girdap Alanı!</div>
    </div>
    <span class="slide-badge">Kap. 2.2 • Skript S. 15 • Bsp. 2.12 (Klausur Klasiği!)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Soru şu: Bir alanda \(\operatorname{rot}\mathbf{F} = 0\) çıkarsa o alan kesinlikle konservatif (Gradientenfeld) midir? <strong>HAYIR!</strong> Aşağıdaki 2D girdap alanı, orijin \((0,0)\) delinip çıkarılmış düzlemde (\(G = \mathbb{R}^2 \setminus \{\mathbf{0}\}\)) her noktada \(\operatorname{rot}\mathbf{F} = 0\) verir; ama orijin etrafında tam bir tur atarsan integral \(0\) değil <strong>\(2\pi\)</strong> çıkar! Neden? Çünkü tüm "girdaplık" bölgenin dışında kalan o delikte \((0,0)\) gizlidir!</p>
  </div>

  <div class="formula-card">
    <h4>Beispiel 2.12 — Delikli Düzlemde Girdap Alanı <span class="badge">Skript S. 15</span></h4>
    \[ G = \mathbb{R}^2 \setminus \{\mathbf{0}\}, \qquad \mathbf{F}(x, y) = \frac{1}{x^2 + y^2}\begin{pmatrix} -y \\ x \end{pmatrix} \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam Hesap — Beispiel 2.12</span>
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: 2D Rotasyonu (rot F = ∂F₂/∂x − ∂F₁/∂y) Bölüm Türeviyle Hesapla">
      <p>\(F_1(x,y) = \frac{-y}{x^2 + y^2}\) ve \(F_2(x,y) = \frac{x}{x^2 + y^2}\) için bölüm türevi kuralını \(\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}\) her iki bileşende ayrıntıyla uygulayalım (\(v = x^2 + y^2 \implies \partial_x v = 2x,\; \partial_y v = 2y\)):</p>
      \[ \begin{aligned} \frac{\partial F_2}{\partial x} &= \frac{\partial}{\partial x}\left(\frac{x}{x^2 + y^2}\right) = \frac{\bigl(\partial_x(x)\bigr)(x^2 + y^2) - x\cdot\partial_x(x^2 + y^2)}{(x^2 + y^2)^2} \\ &= \frac{1\cdot(x^2 + y^2) - x\cdot(2x)}{(x^2 + y^2)^2} = \frac{x^2 + y^2 - 2x^2}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{(x^2 + y^2)^2} \\ \frac{\partial F_1}{\partial y} &= \frac{\partial}{\partial y}\left(\frac{-y}{x^2 + y^2}\right) = \frac{\bigl(\partial_y(-y)\bigr)(x^2 + y^2) - (-y)\cdot\partial_y(x^2 + y^2)}{(x^2 + y^2)^2} \\ &= \frac{(-1)\cdot(x^2 + y^2) - (-y)\cdot(2y)}{(x^2 + y^2)^2} = \frac{-x^2 - y^2 + 2y^2}{(x^2 + y^2)^2} = \frac{y^2 - x^2}{(x^2 + y^2)^2} \end{aligned} \]
      <p>İkisini çıkaralım:</p>
      \[ \operatorname{rot}\mathbf{F}(x,y) = \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{y^2 - x^2}{(x^2 + y^2)^2} - \frac{y^2 - x^2}{(x^2 + y^2)^2} = \mathbf{0} \qquad \forall (x,y) \in \mathbb{R}^2 \setminus \{\mathbf{0}\} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Girdap gibi dönen bu alanın yerel rotasyonelinin sıfır çıkması ilk bakışta şaşırtıcıdır: hız dışa doğru tam \(1/r\) hızıyla zayıfladığı için çarkın iç tarafındaki hızlı akım ile dış tarafındaki uzun kol momenti tam dengelenir ve yerel çark dönmez!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Yarıçapı R >0 Olan K_R Çemberini Parametrelendir">
      <p>Orijin etrafında saat yönünün tersine (<span class="de-term" data-tr="Saat yönünün tersine (pozitif matematiksel yön).">im Gegenuhrzeigersinn</span>) dönen keyfi \(R > 0\) yarıçaplı çember \(K_R\) ve hız vektörü (\((\cos t)' = -\sin t,\; (\sin t)' = \cos t\)):</p>
      \[ \gamma(t) = \begin{pmatrix} R\cos t \\ R\sin t \end{pmatrix}, \qquad t \in [0, 2\pi], \qquad \dot{\gamma}(t) = \begin{pmatrix} \frac{d}{dt}(R\cos t) \\ \frac{d}{dt}(R\sin t) \end{pmatrix} = \begin{pmatrix} -R\sin t \\ R\cos t \end{pmatrix} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çemberin tüm noktaları orijinden \(R > 0\) uzakta olduğu için \(K_R\) tamamen \(G = \mathbb{R}^2 \setminus \{\mathbf{0}\}\) içinde yer alan kapalı düzenli bir eğridir.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: F(γ(t)) ve İç Çarpımı Hesapla">
      <p>Eğri üzerindeki \((x, y) = (R\cos t,\; R\sin t)\) koordinatlarını paydada yerine koyup \(\cos^2 t + \sin^2 t = 1\) trigonometrik özdeşliğini kullanalım:</p>
      \[ \begin{aligned} x^2 + y^2 &= (R\cos t)^2 + (R\sin t)^2 = R^2\cos^2 t + R^2\sin^2 t = R^2(\underbrace{\cos^2 t + \sin^2 t}_{=\,1}) = R^2 \\ \mathbf{F}(\gamma(t)) &= \frac{1}{R^2}\begin{pmatrix} -R\sin t \\ R\cos t \end{pmatrix} = \begin{pmatrix} -\frac{R\sin t}{R^2} \\ \frac{R\cos t}{R^2} \end{pmatrix} = \frac{1}{R}\begin{pmatrix} -\sin t \\ \cos t \end{pmatrix} \end{aligned} \]
      <p>Şimdi \(\dot{\gamma}(t)\) ile iç çarpımı bileşen bileşen açalım (\((-)(-)=+\) ve \(R/R=1\)):</p>
      \[ \begin{aligned} \mathbf{F}(\gamma(t)) \cdot \dot{\gamma}(t) &= \begin{pmatrix} -\frac{\sin t}{R} \\ \frac{\cos t}{R} \end{pmatrix} \cdot \begin{pmatrix} -R\sin t \\ R\cos t \end{pmatrix} \\ &= \left(-\frac{\sin t}{R}\right)(-R\sin t) + \left(\frac{\cos t}{R}\right)(R\cos t) \\ &= \frac{\cancel{R}}{\cancel{R}}\sin^2 t + \frac{\cancel{R}}{\cancel{R}}\cos^2 t = \sin^2 t + \cos^2 t = 1 \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(R\) yarıçapı tamamen sadeleşti! Yani ne kadar küçük ya da büyük çember seçersen seç, integrand hep \(1\) kalır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: Kapalı İntegrali Hesapla ve Sonucu Çıkar">
      \[ \boxed{\oint_{K_R} \mathbf{F}\cdot d\mathbf{x} = \int_0^{2\pi} 1\,dt = \bigl[t\bigr]_0^{2\pi} = 2\pi - 0 = 2\pi \neq 0} \]
      <p><strong>Çarpıcı Sonuç:</strong> Lemma 2.10 (kapalı eğri kriteri: \(\mathbf{F}\text{ konservatif} \iff \text{her kapalı }\Gamma\text{ için }\oint_\Gamma \mathbf{F}\cdot d\mathbf{x} = 0\)) gereği kapalı bir eğri boyunca integral \(2\pi \neq 0\) çıktığı için, \(\mathbf{F}\) alanı \(G = \mathbb{R}^2 \setminus \{\mathbf{0}\}\) üzerinde <strong>konservatif DEĞİLDİR</strong> ve Satz 2.11 (eğri integralleri için 1. Temel Teorem: \(\mathbf{F}\text{ konservatif} \iff \mathbf{F} = \nabla h\) ve \(\int_\gamma \nabla h\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\)) gereği <strong>Gradientenfeld DEĞİLDİR</strong> — her ne kadar \(\operatorname{rot}\mathbf{F} = 0\) olsa da!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu örnek, \(\operatorname{rot}\mathbf{F} = 0\) koşulunun tek başına yeterli olmadığını ve bölgenin topolojisinin (delik olup olmaması) belirleyici olduğunu kanıtlar — bir sonraki bölümün (Poincaré Lemması &amp; 2. Hauptsatz) doğrudan motivasyonudur!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 215" width="640" height="215" role="img" aria-label="Beispiel 2.12 delikli düzlemde girdap alanı ve K_R çemberi boyunca integral 2π diyagramı">
      <defs>
        <marker id="k2-v-c" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--accent-cyan)" />
        </marker>
        <marker id="k2-v-b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--rwth-blue)" />
        </marker>
      </defs>
      <text x="175" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Bsp. 2.12: F(x,y) = (−y, x)ᵀ / (x²+y²)</text>
      <!-- Axes -->
      <line x1="55" y1="115" x2="295" y2="115" stroke="var(--border)" stroke-width="1.2" />
      <line x1="175" y1="30" x2="175" y2="200" stroke="var(--border)" stroke-width="1.2" />
      <!-- Circle K_R -->
      <circle cx="175" cy="115" r="56" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" stroke-dasharray="6,3" />
      <!-- Field arrows tangent along circle -->
      <line x1="231" y1="115" x2="231" y2="85" stroke="var(--accent-cyan)" stroke-width="2.5" marker-end="url(#k2-v-c)" />
      <line x1="175" y1="59" x2="145" y2="59" stroke="var(--accent-cyan)" stroke-width="2.5" marker-end="url(#k2-v-c)" />
      <line x1="119" y1="115" x2="119" y2="145" stroke="var(--accent-cyan)" stroke-width="2.5" marker-end="url(#k2-v-c)" />
      <line x1="175" y1="171" x2="205" y2="171" stroke="var(--accent-cyan)" stroke-width="2.5" marker-end="url(#k2-v-c)" />
      <!-- Stronger inner arrows -->
      <line x1="203" y1="115" x2="203" y2="88" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.65" marker-end="url(#k2-v-b)" />
      <line x1="147" y1="115" x2="147" y2="142" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.65" marker-end="url(#k2-v-b)" />
      <!-- Puncture hole at origin -->
      <circle cx="175" cy="115" r="6" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.5" />
      <text x="175" y="133" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">(0,0) DELİK!</text>
      <text x="242" y="78" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">K_R (CCW)</text>

      <!-- Right explanation panel -->
      <rect x="330" y="34" width="290" height="162" rx="12" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="1.6" />
      <text x="348" y="58" font-size="12.5" font-weight="800" fill="var(--accent-red)">Neden ∮ F · dx = 2π ≠ 0?</text>
      <text x="348" y="82" font-size="11.5" fill="var(--text)">• Çemberin her noktasında F okları</text>
      <text x="348" y="99" font-size="11.5" fill="var(--text)"> tam teğet τ yönünde (arkadan iter!).</text>
      <text x="348" y="122" font-size="11.5" fill="var(--text)">• |F| = 1/R ve çevre L(K_R) = 2πR</text>
      <text x="348" y="139" font-size="11.5" font-weight="800" fill="var(--rwth-blue)"> ⇒ (1/R) · (2πR) = 2π (R sadeleşir!)</text>
      <text x="348" y="164" font-size="11.5" font-weight="700" fill="var(--accent-red)">• rot F = 0 ama G = ℝ²\{0} delikli!</text>
      <text x="348" y="182" font-size="11" fill="var(--text-muted)">⇒ Konservatif DEĞİL, global potansiyel YOK!</text>
    </svg>
  </div>

  <div class="trap-box">
    <div class="trap-title">1 Numaralı Klausur Tuzağı: "\(\operatorname{rot}\mathbf{F} = 0\) Buldum, Öyleyse Konservatiftir!"</div>
    <p>ASLA bu tuzağa düşme! \(\operatorname{rot}\mathbf{F} = 0\) yalnızca <strong>zorunlu</strong> bir koşuldur. Konservatiflik garantisi için <strong>tanım kümesi \(G\)'nin topolojisini</strong> (yıldız bölge / basit bağlantılı bölge olup olmadığını — Kap. 2.3–2.4) mutlaka kontrol etmelisin! Paydada \(x^2 + y^2\) gördüğün an alarm zilleri çalmalıdır!</p>
  </div>
</div>

<!-- SORU TİPLERİ 5 & 6 + 1'E 1 PRATİKLER -->
<div class="rezept-box" id="k2-st5">
  <div class="rezept-title">Soru Tipi 5: Doğrudan Parametrelendirme ile Eğrisel İntegral &amp; Yay Uzunluğu (Def. 2.2 — eğrisel integral tanımı: \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} := \int_a^b \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt\) &amp; 2.6) — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Alan rotasyonsuz değildir (\(\operatorname{rot}\mathbf{F} \neq \mathbf{0}\)) ya da eğrinin yay uzunluğu \(L(\Gamma)\) doğrudan sorulur.</p>
  <ol>
    <li><strong>Parametreyi ve sınırları belirle:</strong> \(\gamma : [a, b] \to \mathbb{R}^n\) (doğru parçası: \((1-t)\mathbf{p} + t\mathbf{q},\; t\in[0,1]\); çember: \((R\cos t, R\sin t)^T\)). Yönü kontrol et!</li>
    <li><strong>Hız vektörünü al:</strong> \(\dot{\gamma}(t)\) hesapla ve \(\dot{\gamma}(t) \neq \mathbf{0}\) olduğunu gör.</li>
    <li><strong>Eğriyi alana yerleştir:</strong> \(\mathbf{F}(\gamma(t))\) yaz (tüm \(x, y, z\) yerine \(\gamma_1(t), \gamma_2(t), \gamma_3(t)\) koy).</li>
    <li><strong>İç çarpım &amp; 1D integral:</strong> \(\int_a^b \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt\) hesapla. Yay uzunluğu sorulursa \(\int_a^b |\dot{\gamma}(t)|\,dt\) al.</li>
    <li><strong>Yön tersi veya parça birleştirme:</strong> \(-\Gamma\) sorulursa sonucu \(-1\) ile çarp; köşeli yollarda \(\Gamma_1 + \Gamma_2\) olarak ayrı topla!</li>
  </ol>
</div>

<div class="practice-card" id="k2-p5">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma 5 (Soru Tipi 5 — Doğrudan Eğrisel İntegral)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(\mathbf{F}(x, y) = \begin{pmatrix} y \\ x^2 \end{pmatrix}\) vektör alanı ve \(\gamma(t) = \begin{pmatrix} t \\ t^2 \end{pmatrix}\) (\(t \in [0, 1]\)) parabol yayı \(\Gamma\) veriliyor.</p>
  <ol>
    <li>Bu alanın konservatif olup olmadığını \(\operatorname{rot}\mathbf{F}\) ile kontrol ediniz.</li>
    <li>Definition 2.2 (eğrisel integral tanımı: \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} := \int_a^b \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt\)) ile \(\int_\Gamma \mathbf{F}\cdot d\mathbf{x}\) integralini adım adım hesaplayınız ve ters yönlü eğri \(-\Gamma\) üzerindeki integral değerini belirtiniz.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(\operatorname{rot}\mathbf{F} = \frac{\partial (x^2)}{\partial x} - \frac{\partial (y)}{\partial y} = 2x - 1 \neq 0\)! Yani alan konservatif DEĞİLDİR; potansiyel arayamazsın, doğrudan parametrelendirmeyi kullanacaksın.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(\dot{\gamma}(t) = (1,\; 2t)^T\) ve \(\mathbf{F}(\gamma(t)) = (t^2,\; t^2)^T\). Bu iki vektörün iç çarpımını alıp \(t=0\)'dan \(t=1\)'e entegre et.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: İç çarpım \(t^2 + 2t^3\) çıkmalıdır. İntegral \(\frac{1}{3} + \frac{2}{4} = \frac{5}{6}\) ve ters yön \(-\Gamma\) için \(-\frac{5}{6}\) olur!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Rotasyon Kontrolü</strong> (\(F_1(x,y) = y,\; F_2(x,y) = x^2\)):</p>
      \[ \operatorname{rot}\mathbf{F}(x,y) = \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial}{\partial x}(x^2) - \frac{\partial}{\partial y}(y) = 2x - 1 \not\equiv 0 \]
      <p>Satz 2.11 (eğri integralleri için 1. Temel Teorem: \(\mathbf{F}\text{ konservatif} \iff \mathbf{F} = \nabla h\) ve \(\int_\gamma \nabla h\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\)) ve Lemma 1.22 (her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\)) gereği \(\mathbf{F}\) konservatif değildir (integrali yola bağlıdır).</p>
      <p><strong>2. Doğrudan İntegral Hesabı (Def. 2.2 — eğrisel integral tanımı: \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} := \int_a^b \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt\)):</strong></p>
      <ul>
        <li>Hız vektörü: \(\dot{\gamma}(t) = \begin{pmatrix} (t)' \\ (t^2)' \end{pmatrix} = \begin{pmatrix} 1 \\ 2t \end{pmatrix}\).</li>
        <li>Eğri üzerinde alan (\(x = t,\; y = t^2\) yerine konur): \(\mathbf{F}(\gamma(t)) = \begin{pmatrix} y \\ x^2 \end{pmatrix}\Big|_{x=t,\,y=t^2} = \begin{pmatrix} t^2 \\ t^2 \end{pmatrix}\).</li>
        <li>İç çarpım: \(\mathbf{F}(\gamma(t)) \cdot \dot{\gamma}(t) = t^2 \cdot 1 + t^2 \cdot (2t) = t^2 + 2t^3\).</li>
        <li>İntegral (üs integral kuralı ve sınırların açıkça yerine konması):
          \[ \begin{aligned} \int_\Gamma \mathbf{F}\cdot d\mathbf{x} &= \int_0^1 (t^2 + 2t^3)\,dt = \left[\frac{t^3}{3} + 2\cdot\frac{t^4}{4}\right]_{t=0}^{t=1} = \left[\frac{t^3}{3} + \frac{t^4}{2}\right]_{t=0}^{t=1} \\ &= \left(\frac{1^3}{3} + \frac{1^4}{2}\right) - \left(\frac{0^3}{3} + \frac{0^4}{2}\right) = \frac{1}{3} + \frac{1}{2} = \frac{2 + 3}{6} = \boxed{\frac{5}{6}} \end{aligned} \]
        </li>
        <li>Ters yön \(-\Gamma\) (Bemerkung 2.4 — yön tersleme kuralı: \(\int_{\gamma^{-1}}\mathbf{F}\cdot d\mathbf{x} = -\int_\gamma \mathbf{F}\cdot d\mathbf{x}\)): \(\int_{-\Gamma} \mathbf{F}\cdot d\mathbf{x} = -\int_\Gamma \mathbf{F}\cdot d\mathbf{x} = \boxed{-\frac{5}{6}}\).</li>
      </ul>
      <div class="plaus-box">
        <div class="plaus-title">✓ Elle Sağlama (Lemma 2.7 — standart tahmin: \(\left|\int_\Gamma \mathbf{F}\cdot d\mathbf{x}\right| \le \sup_{\mathbf{x}\in\Gamma}|\mathbf{F}(\mathbf{x})|\cdot L(\Gamma)\) — Üst Sınırı)</div>
        <p>\(t \in [0,1]\) için \(|\mathbf{F}(\gamma(t))| = \sqrt{(t^2)^2 + (t^2)^2} = \sqrt{2t^4} = \sqrt{2}\,t^2 \le \sqrt{2} \approx 1{,}414\) ve \(L(\Gamma) = \int_0^1 \sqrt{1^2 + (2t)^2}\,dt = \int_0^1 \sqrt{1 + 4t^2}\,dt \le \int_0^1 \sqrt{1 + 4}\,dt = \sqrt{5} \approx 2{,}236\). Bulduğumuz \(\frac{5}{6} \approx 0{,}833 \le \sqrt{2}\cdot\sqrt{5} = \sqrt{10} \approx 3{,}16\) — tamamen mantıklı ve üst sınır içinde!</p>
      </div>
    </div>
  </details>
</div>

<div class="rezept-box" id="k2-st6">
  <div class="rezept-title">Soru Tipi 6: Karmaşık Eğride 1. Hauptsatz (Satz 2.11 — eğri integralleri için 1. Temel Teorem: \(\mathbf{F}\text{ konservatif} \iff \mathbf{F} = \nabla h\) ve \(\int_\gamma \nabla h\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\)) ile Hızlı İntegral — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana bilerek korkunç görünen bir eğri (\(\gamma(t) = (t^3, 1 + t + \sin(\pi t))^T\) gibi!) ve bir vektör alanı verilir. Doğrudan yerine koymak imkânsızdır — bu, alanın <strong>Gradientenfeld</strong> olduğuna dair kesin işarettir!</p>
  <ol>
    <li><strong>Önce integrabiliteyi kontrol et:</strong> \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) mı? (Sıfır çıkıyorsa potansiyel avına başla!)</li>
    <li><strong>Skaler potansiyel \(h\)'yi bul:</strong> \(h_x = F_1\) integralini al, geriye kalan bilinmeyen fonksiyonu \(h_y = F_2\) (ve 3D'de \(h_z = F_3\)) ile belirle.</li>
    <li><strong>Başlangıç ve bitiş noktalarını oku:</strong> \(\mathbf{x}_0 = \gamma(a)\) ve \(\mathbf{x}_1 = \gamma(b)\). (Ara yolun karmaşıklığını tamamen unut!)</li>
    <li><strong>Satz 2.11(i)'yi (1. Temel Teorem: \(\mathbf{F} = \nabla h\) ise \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\)) uygula:</strong> \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} = h(\mathbf{x}_1) - h(\mathbf{x}_0)\).</li>
    <li><strong>Sağlama:</strong> \(\nabla h = \mathbf{F}\) olduğunu türev alarak doğrula!</li>
  </ol>
</div>

<div class="practice-card" id="k2-p6">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma 6 (Soru Tipi 6 — Korkunç Eğride 1. Hauptsatz)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(\mathbb{R}^2\) üzerinde \(\mathbf{F}(x, y) = \begin{pmatrix} 2xy + e^x \\ x^2 + 3y^2 \end{pmatrix}\) vektör alanı ve \(\gamma(t) = \begin{pmatrix} t^3 \\ 1 + t + \sin(\pi t) \end{pmatrix}\) (\(t \in [0, 1]\)) eğrisi veriliyor. \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) değerini hesaplayınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(\gamma(t)\)'yi asla \(\mathbf{F}\)'nin içine koymaya çalışma! Önce \(\operatorname{rot}\mathbf{F} = \partial_x(x^2+3y^2) - \partial_y(2xy+e^x) = 2x - 2x = 0\) olduğunu gör.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(h_x = 2xy + e^x\) ifadesinin \(x\)'e göre integralini al: \(h(x,y) = x^2 y + e^x + c(y)\). Sonra \(y\)'ye göre türev alıp \(F_2 = x^2 + 3y^2\) ile eşitleyerek \(c(y)\)'yi bul ve Satz 2.11(i)'yi (1. Temel Teorem: \(\mathbf{F} = \nabla h\) ise \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\)) uygula.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(h(x,y) = x^2 y + e^x + y^3\), \(\mathbf{x}_0 = \gamma(0) = (0, 1)^T\), \(\mathbf{x}_1 = \gamma(1) = (1, 2)^T\). Sonuç \(8 + e\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Adım 1 — İntegrabilite Kontrolü ve Potansiyel \(h(x,y)\) İnşası:</strong></p>
      <p>Önce \(\operatorname{rot}\mathbf{F} = \frac{\partial}{\partial x}(x^2 + 3y^2) - \frac{\partial}{\partial y}(2xy + e^x) = 2x - 2x = 0\) olduğunu görürüz (tanım kümesi \(\mathbb{R}^2\) yıldız bölgedir). Şimdi \(\partial_x h = F_1 = 2xy + e^x\) denklemini \(y\)'yi sabit tutup \(x\)'e göre entegre edelim (integral sabiti \(y\)'ye bağlı bir \(c(y)\) fonksiyonu olabilir!):</p>
      \[ h(x, y) = \int (2xy + e^x)\,dx = 2y\cdot\frac{x^2}{2} + e^x + c(y) = x^2 y + e^x + c(y) \]
      <p>Şimdi \(h\)'nin \(y\)'ye göre kısmi türevini alıp \(F_2 = x^2 + 3y^2\) ile eşitleyelim (\(\partial_y(e^x) = 0\)):</p>
      \[ \begin{aligned} \frac{\partial h}{\partial y} &= x^2\cdot 1 + 0 + c'(y) = x^2 + c'(y) \stackrel{!}{=} x^2 + 3y^2 \\ \implies c'(y) &= 3y^2 \implies c(y) = \int 3y^2\,dy = 3\cdot\frac{y^3}{3} = y^3 \qquad (\text{ek sabit } 0 \text{ seçildi}) \end{aligned} \]
      <p>Dolayısıyla \(h(x, y) = x^2 y + e^x + y^3\) bir skaler potansiyeldir (sağlama: \(\partial_x h = 2xy + e^x = F_1\) ve \(\partial_y h = x^2 + 3y^2 = F_2\)!).</p>
      <p><strong>Adım 2 — Başlangıç ve Bitiş Noktaları:</strong></p>
      <ul>
        <li>\(t = 0\): \(\mathbf{x}_0 = \gamma(0) = \bigl(0^3,\;\; 1 + 0 + \sin(0)\bigr)^T = (0,\; 1)^T\) (\(\sin 0 = 0\)).</li>
        <li>\(t = 1\): \(\mathbf{x}_1 = \gamma(1) = \bigl(1^3,\;\; 1 + 1 + \sin(\pi)\bigr)^T = (1,\; 2)^T\) (\(\sin\pi = 0\)).</li>
      </ul>
      <p><strong>Adım 3 — 1. Hauptsatz (Satz 2.11(i) — 1. Temel Teorem: \(\mathbf{F} = \nabla h\) ise \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\)):</strong></p>
      \[ \begin{aligned} \int_\gamma \mathbf{F}\cdot d\mathbf{x} &= h(1, 2) - h(0, 1) \\ &= \bigl(1^2\cdot 2 + e^1 + 2^3\bigr) - \bigl(0^2\cdot 1 + e^0 + 1^3\bigr) \\ &= (2 + e + 8) - (0 + 1 + 1) \qquad (e^0 = 1\text{!}) \\ &= (10 + e) - 2 = \boxed{8 + e} \end{aligned} \]
    </div>
  </details>
</div>

<!-- MINI QUIZ -->
<div class="card" id="k2-mq1">
  <div class="card-header">
    <div>
      <div class="card-title">✓ Anlama Kontrolü — Kap 2.1–2.2 Mini Quiz</div>
    </div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q"><strong>Soru 1:</strong> Beispiel 2.12'deki \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) alanı için merkezi orijin olan, yarıçapı \(R = 5\) olan ve <strong>saat yönünde</strong> (<em>im Uhrzeigersinn</em>) dönen \(C_5\) çemberi boyunca \(\oint_{C_5} \mathbf{F}\cdot d\mathbf{x}\) kaçtır?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(+10\pi\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(-2\pi\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(0\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(+2\pi\)</button>
    <div class="mq-fb" data-fb-correct="✓ Mükemmel! Yarıçap R = 5 tamamen sadeleşir (saat yönünün tersinde sonuç hep +2π), ama burada çember SAAT YÖNÜNDE (−K₅) dönüyor! Bem. 2.4'ten (yön tersleme kuralı: ∫_{γ⁻¹} F·dx = −∫_γ F·dx) işaret ters döner: −2π!" data-fb-wrong="✗ İki detaya dikkat: (1) Bsp. 2.12'de (delikli düzlemde girdap alanı: F = (−y, x)ᵀ/(x²+y²), rot F = 0 ama ∮ F·dx = 2π ≠ 0) integral yarıçap R'den bağımsızdır, (2) çember saat yönünde (−K_R) döndüğü için Bem. 2.4 gereği sonuç −2π olur!"></div>
  </div>

  <div class="mini-quiz" data-ans="2">
    <div class="mq-q"><strong>Soru 2:</strong> Bir \(G \subset \mathbb{R}^3\) bölgesinde sürekli \(\mathbf{F}\) vektör alanı için aşağıdakilerden hangisi \(\mathbf{F}\)'nin <strong>konservatif</strong> olması ile <em>her zaman</em> eşdeğerdir (Satz 2.11: 1. Hauptsatz &amp; Lemma 2.10: ∮ F·dx = 0 Kriteri)?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(\operatorname{div}\mathbf{F} = 0\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) (bölgenin şeklinden bağımsız olarak)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\mathbf{F}\), \(G\) üzerinde bir Gradientenfeld'dir (\(\mathbf{F} = \nabla h\))</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(|\mathbf{F}(\mathbf{x})|\) sabit bir sayıdır</button>
    <div class="mq-fb" data-fb-correct="✓ Tam isabet! Satz 2.11(ii): Herhangi bir G bölgesinde konservatiflik ⇔ Gradientenfeld (ve Lemma 2.10 — kapalı eğri kriteri: F konservatif ⇔ her kapalı Γ için ∮_Γ F·dx = 0 — ile ⇔ her kapalı eğride ∮ F·dx = 0). rot F = 0 ise tek başına delikli bölgelerde yeterli değildir!" data-fb-wrong="✗ Dikkat! Satz 2.11(ii) konservatifliğin her bölgede tam olarak Gradientenfeld (F = ∇h) olmakla eşdeğer olduğunu söyler; rot F = 0 delikli bölgelerde yetmez (Bsp. 2.12 — delikli düzlemde girdap alanı: F = (−y, x)ᵀ/(x²+y²), rot F = 0 ama ∮ F·dx = 2π ≠ 0)."></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-hm3-k2-kurve" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   HÖMA 3 KAPITEL 2.3 - 2.4: POINCARÉ LEMMA & HOMOTOPIEINVARIANTZ (Skript S. 16 - 20)
   Lemma 2.13, Def. 2.14, Satz 2.15, Bem. 2.16-2.17, Lemma 2.18, Bsp. 2.19,
   Bem. 2.20, Lemma 2.21, Satz 2.22, Def. 2.23, Lemma 2.24, Satz 2.25 &
   Argumentfunktion auf geschlitzter Ebene
   ============================================================================ */
window.SECTIONS['sec-hm3-k2-poincare'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 2.3–2.4 • Skript S. 16–20</span>
    <span class="hero-tag">Poincaré Lemma &amp; Sterngebiet</span>
    <span class="hero-tag">Homotopie &amp; 2. Hauptsatz</span>
    <span class="hero-tag">Lab 2: Kurvenintegral &amp; Wegunabhängigkeit</span>
  </div>
  <h1>Kap 2.3–2.4 — Poincaré Lemması, Yıldız Bölgeler, Homotopi ve 2. Temel Teorem</h1>
  <p>Büyük sorunun kesin yanıtı (Skript S. 16–20): \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) ne zaman skaler potansiyeli, \(\operatorname{div}\mathbf{F} = 0\) ne zaman vektör potansiyelini <strong>garanti eder</strong>? Açık kürelerde <span class="de-term" data-tr="Poincaré Lemması: yıldız bölgelerde rot F = 0 ⇔ Gradientenfeld ve div F = 0 ⇔ Rotationsfeld eşdeğerliğini kuran temel teorem.">Poincaré Lemma</span> formülleri, yıldız bölgeler (<span class="de-term" data-tr="Yıldız bölge: içinde öyle bir x₀ merkezi bulunan açık küme ki x₀'dan kümedeki her noktaya düz doğru parçası tamamen kümenin içinde kalır.">Sterngebiete</span>), koordinat eksenleri boyunca potansiyel inşası (Bsp. 2.19 — eksenler boyunca potansiyel örneği: \(\mathbf{F} = (y^2\cos x,\; 2y\sin x + e^{2z},\; 2y e^{2z})^T \implies \varphi = y^2\sin x + y e^{2z} + C\)), <span class="de-term" data-tr="Homotopi değişmezliği: integrabilite koşulunu sağlayan alanlarda eğri sürekli deforme edildiğinde eğrisel integralin değişmemesi.">Homotopieinvarianz</span>, basit bağlantılı bölgelerde <strong>2. Hauptsatz</strong> ve kesik düzlemdeki (<span class="de-term" data-tr="Kesik düzlem: negatif x-ekseni ve orijin çıkarılmış ℝ² düzlemi; artık basit bağlantılı ve yıldız bölgedir.">geschlitzte Ebene</span>) açık argüman potansiyeli!</p>
</div>

<div class="sub-jump" aria-label="Kapitel 2.3-2.4 hızlı atlama çubuğu">
  <a href="#k2p-abbr">Kısaltmalar</a>
  <a href="#k2p-poincare">Lemma 2.13–2.17 Poincaré</a>
  <a href="#k2p-achsen">Lemma 2.18–2.20 (Eksen Potansiyeli) &amp; Bsp. 2.19</a>
  <a href="#k2p-homotopie">Lemma 2.21–Satz 2.25 Homotopie</a>
  <a href="#k2p-lab">Lab 2</a>
  <a href="#k2p-st7">Soru Tipi 7–8</a>
  <a href="#k2p-mq2">Mini Quiz</a>
</div>

<!-- KISALTMALAR -->
<div class="card" id="k2p-abbr">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Topoloji Sözlüğü (Kap. 2.3–2.4)</div>
    </div>
    <span class="badge cyan">Tüm Kısaltmalar Açık</span>
  </div>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>\(B_R(\mathbf{0}),\; B_R(\mathbf{x}_0)\)</strong> — <em>Offene Kugel mit Radius R</em> (Merkezi \(\mathbf{0}\) veya \(\mathbf{x}_0\), yarıçapı \(R\) olan açık küre)</div>
    <div class="abbr-chip"><strong>Sterngebiet</strong> — <em>Yıldız bölge</em> (Bir \(\mathbf{x}_0\) merkezinden her noktaya düz doğru çizilebilen açık küme)</div>
    <div class="abbr-chip"><strong>Homotopie \(h(s,t)\)</strong> — <em>Stetige Kurvendeformation</em> (Bir \(\gamma_0\) eğrisini sürekli olarak \(\gamma_1\)'e dönüştüren eğri ailesi)</div>
    <div class="abbr-chip"><strong>einfach zusammenhängend</strong> — <em>Basit bağlantılı</em> (Her kapalı döngü bölgeden çıkmadan tek bir noktaya büzülebilir)</div>
    <div class="abbr-chip"><strong>geschlitzte Ebene</strong> — <em>Kesik düzlem</em> (\(\mathbb{R}^2 \setminus \{(x,0) : x \le 0\}\), orijini saran döngülere kapalı!)</div>
    <div class="abbr-chip"><strong>Poissongleichung</strong> — <em>Poisson denklemi</em> (\(\Delta\varphi = -\operatorname{div}\mathbf{A}'\) biçimindeki 2. mertebe PDGL)</div>
  </div>
</div>

<!-- 1. LEMMA 2.13, DEF 2.14, SATZ 2.15, BEM 2.16-2.17 (POINCARÉ LEMMA) (S. 16-17) -->
<div class="card" id="k2p-poincare">
  <div class="card-header">
    <div>
      <div class="card-title">1. Poincaré Lemması &amp; Yıldız Bölgeler (Sterngebiete)</div>
    </div>
    <span class="slide-badge">Kap. 2.3 • Skript S. 16–17 • Lemma 2.13, Def. 2.14, Satz 2.15, Bem. 2.16–2.17</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Beispiel 2.12'de (delikli düzlemde girdap alanı: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) ama \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\)) başımıza dert açan şey bölgenin ortasındaki delikti. Peki bölgenin içinde öyle bir "gözetleme kulesi" (\(\mathbf{x}_0\)) varsa ki oradan bölgenin <strong>her noktasına dümdüz, hiçbir duvara/deliğe çarpmadan lazer ışını</strong> çekilebiliyorsa? Bu şekle <span class="de-term" data-tr="Yıldız bölge: bir yıldız merkezinden her noktaya çekilen doğru parçasının tamamen bölgenin içinde kaldığı açık küme.">Sterngebiet</span> denir! Bu düz ışınlar (\(\mathbf{y}(t) = t\mathbf{x}\)) boyunca integral alarak hem skaler potansiyeli hem vektör potansiyelini <strong>açık formülle</strong> kurabiliriz!</p>
  </div>

  <div class="formula-card">
    <h4>Lemma 2.13 — Açık Kürede \(B_R(\mathbf{0}) \subset \mathbb{R}^3\) Poincaré Formülleri <span class="badge">Skript S. 16</span></h4>
    <p>\(\mathbf{F} \in C^1(B_R(\mathbf{0}); \mathbb{R}^3)\) sürekli türevlenebilir bir vektör alanı olsun:</p>
    <ol>
      <li><strong>Skaler Potansiyel:</strong> Eğer \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) ise, \(\mathbf{F}\) bir <strong>Gradientenfeld</strong>'dir ve açık formülü:
        \[ \boxed{\mathbf{F}(\mathbf{x}) = \nabla\left(\int_0^1 \mathbf{F}(t\mathbf{x}) \cdot \mathbf{x}\,dt\right)} \]
      </li>
      <li><strong>Vektör Potansiyeli:</strong> Eğer \(\operatorname{div}\mathbf{F} = 0\) ise, \(\mathbf{F}\) bir <strong>Rotationsfeld</strong>'dir ve açık formülü:
        \[ \boxed{\mathbf{F}(\mathbf{x}) = \operatorname{rot}\left(\int_0^1 \mathbf{F}(t\mathbf{x}) \times t\mathbf{x}\,dt\right)} \]
      </li>
      <li><strong>Harmoniklik:</strong> Eğer \(\mathbf{F} \in C^2\) ve hem \(\operatorname{div}\mathbf{F} = 0\) hem \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) ise, \(\mathbf{F}\) <strong>harmonisch</strong>'tir:
        \[ \boxed{\Delta\mathbf{F} = \mathbf{0}} \]
      </li>
    </ol>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam İspat — Lemma 2.13 (Skript S. 16–17)</span>
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 (1. Formül): Gradienti İntegralin İçine Al ve Çarpım + Zincir Kuralı Uygula">
      <p>\(\mathbf{F} \in C^1\) pürüzsüzlüğü sayesinde kısmi türev integralin içine alınabilir (Kap. 3'te Satz 3.1 — sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\) — olarak göreceğimiz parametre integrali türev kuralı). \(\varphi(\mathbf{x}) := \int_0^1 \sum_{j=1}^3 F_j(t\mathbf{x}) x_j\,dt\) için önce iki ara türevi hazırlayalım (\(\mathbf{y} := t\mathbf{x} \implies y_i = t x_i \implies \frac{\partial y_i}{\partial x_k} = t\delta_{ik}\)):</p>
      \[ \begin{aligned} \frac{\partial}{\partial x_k}\bigl(F_j(t\mathbf{x})\bigr) &= \sum_{i=1}^3 \frac{\partial F_j}{\partial y_i}(t\mathbf{x})\cdot\frac{\partial(t x_i)}{\partial x_k} = \sum_{i=1}^3 \frac{\partial F_j}{\partial y_i}(t\mathbf{x})\cdot t\delta_{ik} = t\,\frac{\partial F_j}{\partial y_k}(t\mathbf{x}) \\ \frac{\partial x_j}{\partial x_k} &= \delta_{jk} \qquad (\text{sadece } j = k \text{ iken } 1,\; \text{diğerlerinde } 0) \end{aligned} \]
      <p>Şimdi çarpım kuralını \(\sum_{j=1}^3 F_j(t\mathbf{x})\,x_j\) içine uygulayıp \(\delta_{jk}\)'yı çökerteceğiz:</p>
      \[ \begin{aligned} \frac{\partial\varphi}{\partial x_k}(\mathbf{x}) &= \int_0^1 \frac{\partial}{\partial x_k}\left(\sum_{j=1}^3 F_j(t\mathbf{x})\,x_j\right)dt \\ &= \int_0^1 \sum_{j=1}^3 \left[\frac{\partial}{\partial x_k}\bigl(F_j(t\mathbf{x})\bigr)\cdot x_j + F_j(t\mathbf{x})\cdot\frac{\partial x_j}{\partial x_k}\right]dt \\ &= \int_0^1 \left(\sum_{j=1}^3 t\,\frac{\partial F_j}{\partial y_k}(t\mathbf{x})\,x_j + \sum_{j=1}^3 F_j(t\mathbf{x})\,\delta_{jk}\right)dt \\ &= \int_0^1 \left(\sum_{j=1}^3 \frac{\partial F_j}{\partial y_k}(t\mathbf{x})\,t x_j + F_k(t\mathbf{x})\right)dt \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çarpım türevinde birinci parça zincir kuralıyla \(t\frac{\partial F_j}{\partial y_k}(t\mathbf{x})\) verdi, ikinci parça ise \(\frac{\partial x_j}{\partial x_k} = \delta_{jk}\) olduğundan toplamdan yalnızca \(j = k\) terimi olan \(F_k(t\mathbf{x})\)'i seçti!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 (1. Formül): Integrabilite Koşuluyla Tam t-Türevine Dönüştür">
      <p>Varsayımdan \(\operatorname{rot}\mathbf{F} = \mathbf{0}\), dolayısıyla Bemerkung 1.19 (her boyutta (\(n\ge 2\)) integrabilite koşulu: \((\operatorname{Rot}\mathbf{F})_{jk} = \partial_k F_j - \partial_j F_k = 0\)) gereği her \(j, k\) için \(\frac{\partial F_j}{\partial y_k} = \frac{\partial F_k}{\partial y_j}\) geçerlidir! Diğer yandan \(t \mapsto F_k(tx_1, tx_2, tx_3)\) fonksiyonunun \(t\)'ye göre zincir kuralı türevi (\(\frac{d}{dt}(tx_j) = x_j\)) tam olarak \(\frac{d}{dt}F_k(t\mathbf{x}) = \sum_{j=1}^3 \frac{\partial F_k}{\partial y_j}(t\mathbf{x})\,x_j\)'dir. Bunları birleştirelim:</p>
      \[ \begin{aligned} \sum_{j=1}^3 \frac{\partial F_j}{\partial y_k}(t\mathbf{x})\,t x_j + F_k(t\mathbf{x}) &= \sum_{j=1}^3 \frac{\partial F_k}{\partial y_j}(t\mathbf{x})\,t x_j + F_k(t\mathbf{x}) && (\text{integrabilite: }\partial_{y_k} F_j = \partial_{y_j} F_k) \\ &= t\cdot\underbrace{\left(\sum_{j=1}^3 \frac{\partial F_k}{\partial y_j}(t\mathbf{x})\,x_j\right)}_{=\,\frac{d}{dt}F_k(t\mathbf{x})} + \underbrace{1}_{=\,\frac{dt}{dt}}\cdot F_k(t\mathbf{x}) \\ &= \frac{d}{dt}\bigl(t\cdot F_k(t\mathbf{x})\bigr) && (\text{tersten çarpım türevi}) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İndis değişimi (\(\partial_{y_k} F_j \to \partial_{y_j} F_k\)) sayesinde toplam tam olarak \(F_k(t\mathbf{x})\)'in \(t\)'ye göre zincir kuralı türevine, tüm integrand ise \(t\cdot F_k(t\mathbf{x})\) çarpımının tam \(t\)-türevine dönüştü!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 (1. Formül): 0'dan 1'e İntegrali Değerlendir">
      \[ \frac{\partial\varphi}{\partial x_k}(\mathbf{x}) = \int_0^1 \frac{d}{dt}\bigl(t\,F_k(t\mathbf{x})\bigr)\,dt = \Bigl[t\,F_k(t\mathbf{x})\Bigr]_{t=0}^{t=1} = 1\cdot F_k(1\cdot\mathbf{x}) - 0\cdot F_k(\mathbf{0}) = F_k(\mathbf{x}) \]
      <p>Dolayısıyla \(\nabla\varphi(\mathbf{x}) = \mathbf{F}(\mathbf{x})\)! (Dikkat: Bu ispat \(3\) yerine herhangi bir boyut \(n \ge 2\) için de aynen geçerlidir!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikkat edersen \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\), orijinden \(\mathbf{x}\)'e giden düz radyal ışın \(\gamma(t) = t\mathbf{x}\) (\(\dot{\gamma}(t) = \mathbf{x}\)) boyunca alınan eğrisel integralin ta kendisidir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 (2. Formül — Vektör Potansiyel): Lemma 1.21 (çapraz çarpım özdeşlikleri: div(E×B) = B·rot E − E·rot B ve rot(E×B)) ile rot(F(tx) × tx)">
      <p>İkinci formülde \(\mathbf{A}(\mathbf{x}) := \int_0^1 \mathbf{F}(t\mathbf{x}) \times t\mathbf{x}\,dt\) için \(\operatorname{rot}_{\mathbf{x}}\) operatörünü integralin içine alırız (Leibniz kuralı) ve \(\mathbf{E}(\mathbf{x}) := \mathbf{F}(t\mathbf{x})\), \(\mathbf{B}(\mathbf{x}) := t\mathbf{x}\) seçerek Lemma 1.21'in (\(\operatorname{rot}_{\mathbf{x}}(\mathbf{E}\times\mathbf{B}) = \mathbf{E}\,\operatorname{div}_{\mathbf{x}}\mathbf{B} - \mathbf{B}\,\operatorname{div}_{\mathbf{x}}\mathbf{E} + (\mathbf{B}\cdot\nabla_{\mathbf{x}})\mathbf{E} - (\mathbf{E}\cdot\nabla_{\mathbf{x}})\mathbf{B}\)) 4 terimini tek tek hesaplarız:</p>
      \[ \begin{aligned} \text{(1)}\quad \operatorname{div}_{\mathbf{x}}(t\mathbf{x}) &= \sum_{j=1}^3 \frac{\partial(t x_j)}{\partial x_j} = t + t + t = 3t \implies \mathbf{E}\,\operatorname{div}_{\mathbf{x}}\mathbf{B} = 3t\,\mathbf{F}(t\mathbf{x}) \\ \text{(2)}\quad \operatorname{div}_{\mathbf{x}}\bigl(\mathbf{F}(t\mathbf{x})\bigr) &= \sum_{j=1}^3 \frac{\partial}{\partial x_j}\bigl(F_j(t\mathbf{x})\bigr) = \sum_{j=1}^3 t\,\frac{\partial F_j}{\partial y_j}(t\mathbf{x}) = t\,\underbrace{(\operatorname{div}\mathbf{F})(t\mathbf{x})}_{=\,0\text{ (varsayım)}} = 0 \\ \text{(3)}\quad (t\mathbf{x}\cdot\nabla_{\mathbf{x}})\mathbf{F}(t\mathbf{x}) &= \sum_{j=1}^3 (t x_j)\,\frac{\partial}{\partial x_j}\bigl(\mathbf{F}(t\mathbf{x})\bigr) = \sum_{j=1}^3 (t x_j)\left(t\,\frac{\partial\mathbf{F}}{\partial y_j}(t\mathbf{x})\right) = t^2\sum_{j=1}^3 \frac{\partial\mathbf{F}}{\partial y_j}(t\mathbf{x})\,x_j = t^2\frac{d}{dt}\mathbf{F}(t\mathbf{x}) \\ \text{(4)}\quad \bigl(\mathbf{F}(t\mathbf{x})\cdot\nabla_{\mathbf{x}}\bigr)(t\mathbf{x}) &= \sum_{j=1}^3 F_j(t\mathbf{x})\,\frac{\partial(t\mathbf{x})}{\partial x_j} = \sum_{j=1}^3 F_j(t\mathbf{x})\,(t\hat{\mathbf{e}}_j) = t\sum_{j=1}^3 F_j(t\mathbf{x})\,\hat{\mathbf{e}}_j = t\,\mathbf{F}(t\mathbf{x}) \end{aligned} \]
      <p>Dört terimi birleştirip \(3t - t = 2t = \frac{d}{dt}(t^2)\) çarpım kuralını tersine okuyalım ve \(0\)'dan \(1\)'e entegre edelim:</p>
      \[ \begin{aligned} \operatorname{rot}_{\mathbf{x}}\bigl(\mathbf{F}(t\mathbf{x})\times t\mathbf{x}\bigr) &= 3t\,\mathbf{F}(t\mathbf{x}) - 0 + t^2\frac{d}{dt}\mathbf{F}(t\mathbf{x}) - t\,\mathbf{F}(t\mathbf{x}) \\ &= 2t\,\mathbf{F}(t\mathbf{x}) + t^2\frac{d}{dt}\mathbf{F}(t\mathbf{x}) = \frac{d}{dt}\bigl(t^2\,\mathbf{F}(t\mathbf{x})\bigr) \\ \implies \operatorname{rot}\mathbf{A}(\mathbf{x}) &= \int_0^1 \frac{d}{dt}\bigl(t^2\,\mathbf{F}(t\mathbf{x})\bigr)\,dt = \Bigl[t^2\,\mathbf{F}(t\mathbf{x})\Bigr]_{t=0}^{t=1} = 1^2\mathbf{F}(\mathbf{x}) - 0^2\mathbf{F}(\mathbf{0}) = \mathbf{F}(\mathbf{x}) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript S. 16'da kısa yazılan bu vektör potansiyeli türetimindeki her bir \(3t, 0, t^2, -t\) teriminin hangi kısmi türev ve zincir kuralından gelip tam olarak \((t^2\mathbf{F}(t\mathbf{x}))'\)'i oluşturduğunu eksiksiz gördük!</div>
    </div>
    <div class="step-item" data-step-title="Adım 5 (3. Formül — Harmoniklik): ΔF = 0">
      <p>1. formülden \(\operatorname{rot}\mathbf{F} = \mathbf{0} \implies \mathbf{F} = \nabla\varphi\) (yani \(F_k = \frac{\partial\varphi}{\partial x_k}\)). O hâlde \(\Delta\varphi = \operatorname{div}(\nabla\varphi) = \operatorname{div}\mathbf{F} = 0\). \(\mathbf{F} \in C^2 \implies \varphi \in C^3\) olduğundan Schwarz teoremiyle her \(k \in \{1, 2, 3\}\) bileşeninde 2. ve 1. türevlerin sırası değişebilir:</p>
      \[ \Delta F_k = \sum_{j=1}^3 \frac{\partial^2}{\partial x_j^2}\left(\frac{\partial\varphi}{\partial x_k}\right) = \frac{\partial}{\partial x_k}\left(\sum_{j=1}^3 \frac{\partial^2\varphi}{\partial x_j^2}\right) = \frac{\partial}{\partial x_k}(\Delta\varphi) = \frac{\partial}{\partial x_k}(0) = 0 \implies \Delta\mathbf{F} = \mathbf{0} \]
      <p>(Not: Doğrudan Lemma 1.23'ten — \(\operatorname{div}(\operatorname{rot}\mathbf{E}) = 0\) ve \(\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\) — de \(\Delta\mathbf{F} = \nabla(\operatorname{div}\mathbf{F}) - \operatorname{rot}(\operatorname{rot}\mathbf{F}) = \nabla(0) - \operatorname{rot}(\mathbf{0}) = \mathbf{0} - \mathbf{0} = \mathbf{0}\) çıkar!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem kaynaksız (\(\operatorname{div}\mathbf{F}=0\)) hem rotasyonsuz (\(\operatorname{rot}\mathbf{F}=\mathbf{0}\)) bir alanın her bileşeninin Laplace denklemini sağladığını iki farklı yoldan da doğruladık.</div>
    </div>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 2.14 — Sterngebiet (Yıldız Bölge) <span class="badge">Skript S. 17</span></h4>
      <p>Açık bir küme \(G \subset \mathbb{R}^n\) (\(n \ge 2\)) içinde öyle bir \(\mathbf{x}_0 \in G\) noktası (<span class="de-term" data-tr="Yıldız merkezi: kümenin diğer tüm noktalarına düz doğru parçasıyla kesintisiz bağlanabilen nokta x₀.">Sternzentrum</span>) varsa ki, \(\mathbf{x}_0\)'dan \(G\)'deki herhangi bir \(\mathbf{x}\) noktasına çizilen düz doğru parçası tamamen \(G\) içinde kalıyorsa, \(G\)'ye <strong>Sterngebiet</strong> denir.</p>
    </div>
    <div class="formula-card">
      <h4>Satz 2.15 — Poincaré Lemma (Sterngebiete in \(\mathbb{R}^3\)) <span class="badge">Skript S. 17</span></h4>
      <p>Yıldız bölge \(G \subset \mathbb{R}^3\) üzerinde \(C^1\) vektör alanı \(\mathbf{F}\) için:</p>
      \[ \mathbf{F}\text{ ist Gradientenfeld} \iff \operatorname{rot}\mathbf{F} = \mathbf{0} \]
      \[ \mathbf{F}\text{ ist Rotationsfeld} \iff \operatorname{div}\mathbf{F} = 0 \]
    </div>
  </div>

  <ul>
    <li><strong>Bemerkung 2.16 (Skript S. 17):</strong> Skaler potansiyel oluşturma (\(\operatorname{Rot}\mathbf{F} = 0 \implies \mathbf{F} = \nabla\varphi\)) yıldız bölgelerde <strong>herhangi bir boyut \(n \ge 2\)</strong> için geçerlidir!</li>
    <li><strong>Bemerkung 2.17 (Skript S. 17):</strong> Poincaré Lemması'nın tam ifadesi şunu da kapsar: Herhangi bir \(n \ge 2\) boyutunda yıldız bölge \(G \subset \mathbb{R}^n\) üzerinde tanımlı her \(C^1\) skaler fonksiyon \(f : G \to \mathbb{R}\), bir \(C^1\) vektör alanı \(\mathbf{E}\)'nin diverjansı olarak yazılabilir (\(f = \operatorname{div}\mathbf{E}\) in \(G\)).</li>
  </ul>

  <div class="diagram-box">
    <svg viewBox="0 0 700 210" width="700" height="210" role="img" aria-label="Sterngebiet (yıldız bölge) ile yıldız bölge olmayan halka ve hilal bölgelerinin karşılaştırması">
      <!-- Panel 1: Sterngebiet -->
      <text x="115" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">✓ Sterngebiet (Yıldız Bölge)</text>
      <polygon points="115,38 136,82 185,84 146,114 162,162 115,134 68,162 84,114 45,84 94,82" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2.2" />
      <!-- Sightlines from x0=(115,105) -->
      <line x1="115" y1="105" x2="115" y2="45" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="3,2" />
      <line x1="115" y1="105" x2="177" y2="87" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="3,2" />
      <line x1="115" y1="105" x2="157" y2="155" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="3,2" />
      <line x1="115" y1="105" x2="73" y2="155" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="3,2" />
      <line x1="115" y1="105" x2="53" y2="87" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="3,2" />
      <circle cx="115" cy="105" r="5" fill="var(--accent-green)" />
      <text x="128" y="109" font-size="11.5" font-weight="800" fill="var(--accent-green)">x₀</text>
      <text x="115" y="185" text-anchor="middle" font-size="11" fill="var(--text-muted)">x₀'dan her köşeye düz çizgi</text>
      <text x="115" y="199" text-anchor="middle" font-size="11" fill="var(--text-muted)">tamamen G içinde kalır</text>

      <!-- Divider -->
      <line x1="233" y1="18" x2="233" y2="195" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Panel 2: Annulus (Ringgebiet) - Not star-shaped -->
      <text x="350" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-red)">✗ Halka (Ringgebiet)</text>
      <circle cx="350" cy="105" r="62" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.2" />
      <circle cx="350" cy="105" r="26" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2" />
      <text x="350" y="109" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">DELİK</text>
      <!-- Blocked line from left to right -->
      <circle cx="305" cy="105" r="4" fill="var(--rwth-blue)" />
      <circle cx="395" cy="105" r="4" fill="var(--rwth-blue)" />
      <line x1="305" y1="105" x2="395" y2="105" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="4,3" />
      <text x="350" y="185" text-anchor="middle" font-size="11" fill="var(--text-muted)">Karşı noktaya çizgi delikten</text>
      <text x="350" y="199" text-anchor="middle" font-size="11" fill="var(--text-muted)">geçer → Sterngebiet DEĞİL</text>

      <!-- Divider -->
      <line x1="467" y1="18" x2="467" y2="195" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Panel 3: U-shape / Crescent - Simply connected but NOT star-shaped! -->
      <text x="585" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-amber)"> U-Kanalı (Deliksiz ama Yıldız Değil!)</text>
      <path d="M 518 46 L 548 46 L 548 134 L 622 134 L 622 46 L 652 46 L 652 162 L 518 162 Z" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2.2" />
      <circle cx="533" cy="60" r="4" fill="var(--rwth-blue)" />
      <circle cx="637" cy="60" r="4" fill="var(--rwth-blue)" />
      <line x1="533" y1="60" x2="637" y2="60" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="4,3" />
      <text x="585" y="185" text-anchor="middle" font-size="11" fill="var(--text-muted)">Hiçbir nokta iki ucu birden düz görmez</text>
      <text x="585" y="199" text-anchor="middle" font-size="11" fill="var(--accent-cyan)" font-weight="700">(Yıldız değil ama einfach zus.!)</text>
    </svg>
    <div class="diagram-caption">Üç kritik bölge tipi: (1) Sterngebiet — Poincaré Lemması doğrudan geçerli; (2) Ringgebiet — delikli, yıldız değil; (3) U-şekli — yıldız değil ama deliksiz (einfach zusammenhängend, Satz 2.25 — 2. Temel Teorem: basit bağlantılı bölgede \(\mathbf{F}\text{ konservatif} \iff \mathbf{F}\text{ integrabel}\) (\(\operatorname{rot}\mathbf{F} = \mathbf{0}\)) — geçerli!).</div>
  </div>
</div>

<!-- 2. LEMMA 2.18 (KOORDINATENACHSEN), BSP 2.19 & BEM 2.20 (S. 17-18) -->
<div class="card" id="k2p-achsen">
  <div class="card-header">
    <div>
      <div class="card-title">2. Koordinat Eksenleri Boyunca Potansiyel İnşası (Lemma 2.18 &amp; Bsp. 2.19)</div>
    </div>
    <span class="slide-badge">Kap. 2.3 • Skript S. 17–18 • Lemma 2.18, Bsp. 2.19, Bem. 2.20</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Lemma 2.13'teki (açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)) radyal yol \(\mathbf{y}(t) = t\mathbf{x}\) yerine yoldan bağımsızlık süper gücümüzü kullanalım: \(\mathbf{x}_0 = (x_0, y_0, z_0)\)'dan \((x, y, z)\)'ye çapraz gitmek yerine dik açılı 3 adımda yürüyelim — önce sadece \(x\)'i değiştir, sonra sadece \(y\)'yi değiştir, en son sadece \(z\)'yi değiştir! Böylece her adımda yalnızca tek bir bileşen integrali alırız!</p>
  </div>

  <div class="formula-card">
    <h4>Lemma 2.18 — Eksenler Boyunca Skaler Potansiyel Formülü <span class="badge">Skript S. 17</span></h4>
    <p>\(\mathbf{F} \in C^1(B_R(\mathbf{x}_0); \mathbb{R}^3)\) ve \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) ise, \(\mathbf{x}_0 = (x_0, y_0, z_0)\) merkezli kürede bir skaler potansiyel şöyle verilir:</p>
    \[ \boxed{\varphi(x, y, z) = \int_{x_0}^x F_1(t, y_0, z_0)\,dt + \int_{y_0}^y F_2(x, t, z_0)\,dt + \int_{z_0}^z F_3(x, y, t)\,dt} \]
    <p><strong>Neden bu 3 integral?</strong> \(\mathbf{x}_0\)'dan \((x,y,z)\)'ye eksenlere paralel 3 dik doğru parçasından oluşan \(\Gamma = \Gamma_1 \oplus \Gamma_2 \oplus \Gamma_3\) kırık yolunu parametrelendirip toplarsak:</p>
    \[ \begin{aligned} \Gamma_1:\; \gamma_1(t) = (t, y_0, z_0)^T,\; \dot{\gamma}_1(t) = (1, 0, 0)^T &\implies \int_{\Gamma_1}\mathbf{F}\cdot d\mathbf{x} = \int_{x_0}^x F_1(t, y_0, z_0)\,dt \\ \Gamma_2:\; \gamma_2(t) = (x, t, z_0)^T,\; \dot{\gamma}_2(t) = (0, 1, 0)^T &\implies \int_{\Gamma_2}\mathbf{F}\cdot d\mathbf{x} = \int_{y_0}^y F_2(x, t, z_0)\,dt \\ \Gamma_3:\; \gamma_3(t) = (x, y, t)^T,\; \dot{\gamma}_3(t) = (0, 0, 1)^T &\implies \int_{\Gamma_3}\mathbf{F}\cdot d\mathbf{x} = \int_{z_0}^z F_3(x, y, t)\,dt \end{aligned} \]
  </div>

  <h3>Beispiel 2.19 — Skript S. 18 Tam Çözümü (Sıfır Atlanan Adım)</h3>
  <p>\(\mathbf{x} = (x, y, z) \in \mathbb{R}^3\) için \(\mathbf{F}(x, y, z) := \bigl(y^2\cos x,\;\; 2y\sin x + e^{2z},\;\; 2y e^{2z}\bigr)^T\) alanının skaler potansiyelini bulalım:</p>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Çözüm — Beispiel 2.19 (Skript S. 18)</span>
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: rot F = 0 ve Sterngebiet Kontrolü">
      <p>Tanım kümesi tüm \(\mathbb{R}^3\) olduğu için bir yıldız bölgedir. Bileşenler \(F_1 = y^2\cos x,\; F_2 = 2y\sin x + e^{2z},\; F_3 = 2y e^{2z}\) için 3 rotasyon bileşenini tek tek açalım:</p>
      \[ \begin{aligned} (\operatorname{rot}\mathbf{F})_1 &= \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z} = \frac{\partial}{\partial y}\bigl(2y e^{2z}\bigr) - \frac{\partial}{\partial z}\bigl(2y\sin x + e^{2z}\bigr) = 2e^{2z} - (0 + 2e^{2z}) = 0 \\ (\operatorname{rot}\mathbf{F})_2 &= \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x} = \frac{\partial}{\partial z}\bigl(y^2\cos x\bigr) - \frac{\partial}{\partial x}\bigl(2y e^{2z}\bigr) = 0 - 0 = 0 \\ (\operatorname{rot}\mathbf{F})_3 &= \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial}{\partial x}\bigl(2y\sin x + e^{2z}\bigr) - \frac{\partial}{\partial y}\bigl(y^2\cos x\bigr) = 2y\cos x - 2y\cos x = 0 \end{aligned} \]
      <p>Dolayısıyla \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) in \(\mathbb{R}^3\) ve Satz 2.15 (Poincaré Lemması (yıldız bölgede): \(\mathbf{F} = \nabla\varphi \iff \operatorname{rot}\mathbf{F} = \mathbf{0}\) ve \(\mathbf{F} = \operatorname{rot}\mathbf{A} \iff \operatorname{div}\mathbf{F} = 0\)) gereği bir skaler potansiyel kesinlikle vardır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Lemma 2.18 (eksenler boyunca skaler potansiyel formülü: \(\varphi(x,y,z) = \int_{x_0}^x F_1(t,y_0,z_0)\,dt + \int_{y_0}^y F_2(x,t,z_0)\,dt + \int_{z_0}^z F_3(x,y,t)\,dt\)) formülü ancak \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) ise potansiyel üretir; önce bu ön koşulu eksiksiz kanıtladık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Akıllı Başlangıç Noktası x₀ = (0, 0, 0) Seç ve 1. İntegrali Al">
      <p>\(\mathbf{x}_0 = (0, 0, 0)\) seçmek birçok terimi anında sıfırlar! 1. integralde \(x \mapsto t,\; y_0 = 0,\; z_0 = 0\) koyarız:</p>
      \[ F_1(t, 0, 0) = 0^2 \cdot \cos t = 0 \implies I_1 = \int_0^x F_1(t, 0, 0)\,dt = \int_0^x 0\,dt = 0 \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Orijini seçtiğimiz için ilk integral tamamen yok oldu! (Eğer formülde \(\ln x\) veya \(1/x\) gibi \(0\)'da tanımsız terimler olsaydı \((1,1,1)\) gibi başka bir nokta seçerdik!)</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: 2. İntegrali (y Ekseni Boyunca, z₀ = 0) Hesapla">
      <p>İkinci integralde \(x\) sabit, \(y\) yerine \(t\), \(z\) yerine \(z_0 = 0\) yazılır (\(e^{2\cdot 0} = e^0 = 1\)!):</p>
      \[ \begin{aligned} F_2(x, t, 0) &= 2t\sin x + e^{2\cdot 0} = 2t\sin x + 1 \\ I_2 = \int_0^y (2t\sin x + 1)\,dt &= 2\sin x\left[\frac{t^2}{2}\right]_{t=0}^{t=y} + \Bigl[t\Bigr]_{t=0}^{t=y} = \Bigl[t^2\sin x + t\Bigr]_{t=0}^{t=y} \\ &= (y^2\sin x + y) - (0^2\sin x + 0) = y^2\sin x + y \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(e^0 = 1\)'i sakın \(0\) sanma! Bu \(+y\) terimi bir sonraki adımda mucizevi biçimde sadeleşecek.</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: 3. İntegrali (z Ekseni Boyunca) Hesapla">
      <p>Üçüncü integralde \(x, y\) sabit, \(z\) yerine \(t\) yazılır. \(\frac{d}{dt}\bigl(\frac{1}{2}e^{2t}\bigr) = \frac{1}{2}\cdot 2e^{2t} = e^{2t}\) olduğundan \(\int e^{2t}\,dt = \frac{1}{2}e^{2t}\) olur; \(2y\) sabit çarpanını dışarı alalım (\(2\cdot\frac{1}{2} = 1\)):</p>
      \[ \begin{aligned} F_3(x, y, t) &= 2y\,e^{2t} \\ I_3 = \int_0^z 2y\,e^{2t}\,dt &= 2y\left[\frac{1}{2}e^{2t}\right]_{t=0}^{t=z} = \Bigl[y\,e^{2t}\Bigr]_{t=0}^{t=z} \\ &= y\,e^{2z} - y\,e^{2\cdot 0} = y\,e^{2z} - y\cdot 1 = y\,e^{2z} - y \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Alt sınır \(t = 0\)'da \(e^0 = 1\) olduğunu unutmamak hayati! Alt sınırı \(0\) diye atarsan \(-y\) kaybolur ve 2. adımdaki \(+y\) fazlalık kalır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 5: Üç İntegrali Topla ve ∇φ = F Sağlamasını Yap">
      <p>\(I_1, I_2, I_3\) integrallerini toplayıp \(+y\) ile \(-y\) terimlerini sadeleştirelim:</p>
      \[ \varphi(x, y, z) = I_1 + I_2 + I_3 = 0 + (y^2\sin x + \cancel{y}) + (y e^{2z} - \cancel{y}) = \boxed{y^2\sin x + y e^{2z}} \]
      <p><strong>Sağlama (\(\nabla\varphi \stackrel{?}{=} \mathbf{F}\)):</strong></p>
      \[ \begin{aligned} \frac{\partial\varphi}{\partial x} &= y^2\cos x + 0 = y^2\cos x = F_1 \\ \frac{\partial\varphi}{\partial y} &= 2y\sin x + 1\cdot e^{2z} = 2y\sin x + e^{2z} = F_2 \\ \frac{\partial\varphi}{\partial z} &= 0 + y\cdot\bigl(2e^{2z}\bigr) = 2y e^{2z} = F_3 \end{aligned} \]
      <p>Her üç bileşen %100 tuttu!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(+y\) ve \(-y\) birbirini götürdü; genel çözüm istenirse sonuna \(+C\) (\(C \in \mathbb{R}\)) eklenir (Bemerkung 2.20 — potansiyel tekliği: skaler potansiyel sabit \(+C\) farkıyla, vektör potansiyeli \(+\nabla\psi\) farkıyla tektir).</div>
    </div>
  </div>

  <div class="callout">
    <div class="callout-title">Bemerkung 2.20 (Skript S. 18) — Teklik (Eindeutigkeit) &amp; Coulomb-Eichung</div>
    <ul>
      <li><strong>Skaler Potansiyel:</strong> Bağlantılı bir \(G\) bölgesinde bir Gradientenfeld'in skaler potansiyeli <strong>bir sabit farkıyla tektir</strong> (<em>bis auf eine Konstante eindeutig bestimmt</em>):
        \[ \nabla g = \nabla h \iff \nabla(g - h) = \mathbf{0} \iff g - h = \operatorname{const.} \]
      </li>
      <li><strong>Vektör Potansiyeli &amp; Eichfreiheit:</strong> Herhangi bir \(C^1\) gradient alanı eklenebilir: \(\mathbf{F} = \nabla\times\mathbf{A} = \nabla\times(\mathbf{A} + \nabla\varphi)\). Verilen bir \(\mathbf{A}'\) vektör potansiyelinden <span class="de-term" data-tr="Coulomb ayarı: div A = 0 koşulunu sağlayan vektör potansiyeli seçimi.">Coulomb-Eichung</span> (\(\operatorname{div}\mathbf{A} = 0\)) elde etmek için \(\mathbf{A} = \mathbf{A}' + \nabla\varphi\) seçeriz; bunun için \(\varphi\)'nin \(\Delta\varphi = -\operatorname{div}\mathbf{A}'\) <strong>Poissongleichung</strong>'unu çözmesi gerekir (ön koşul: bu Poisson denkleminin çözülebilir olması!).</li>
    </ul>
  </div>
</div>

<!-- 3. KAP. 2.4: LEMMA 2.21, SATZ 2.22, DEF 2.23, LEMMA 2.24, SATZ 2.25 (S. 18-20) -->
<div class="card" id="k2p-homotopie">
  <div class="card-header">
    <div>
      <div class="card-title">3. Homotopieinvarianz, Basit Bağlantılı Bölgeler &amp; 2. Hauptsatz</div>
    </div>
    <span class="slide-badge">Kap. 2.4 • Skript S. 18–20 • Lemma 2.21, Satz 2.22, Def. 2.23, Lemma 2.24, Satz 2.25</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Masanın üstünde kapalı bir lastik bant (\(\gamma_0\)) var. Masada hiç çivi (delik) yoksa lastiği masadan kaldırmadan yavaşça büzüp tek bir noktaya (\(\gamma_1 = \text{sabit}\)) kadar küçültebilirsin! Bu sürekli şekil değiştirmeye <span class="de-term" data-tr="Homotopi: s ∈ [0, 1] parametresiyle bir eğriyi bölgeden çıkmadan sürekli olarak başka bir eğriye deforme eden h(s, t) dönüşümü.">Homotopie</span> denir. İntegrabilite koşulunu (\(\operatorname{rot}\mathbf{F} = \mathbf{0}\)) sağlayan alanlarda, lastik bandı kaydırdıkça <strong>eğrisel integralin değeri kımıldamaz</strong> (Satz 2.22 — homotopi değişmezliği: \(\operatorname{Rot}\mathbf{F} = 0\) iken homotopik eğrilerde \(\int_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \int_{\gamma_1}\mathbf{F}\cdot d\mathbf{x}\))! Lastik tek noktaya büzüldüğünde ise integral \(0\)'dır — işte deliksiz (basit bağlantılı) bölgelerde her rotasyonsuz alanın konservatif olmasının sırrı budur!</p>
  </div>

  <div class="formula-card">
    <h4>Lemma 2.21 — Homotopi Türev Takas Özdeşliği <span class="badge">Skript S. 18</span></h4>
    <p>\(U \subset \mathbb{R}^n\) açık, \(h \in C^2([0,1]\times[a,b]; U)\) ve \(\mathbf{F} \in C^1(U; \mathbb{R}^n)\) integrabilite koşullarını (\(\frac{\partial F_k}{\partial x_j} = \frac{\partial F_j}{\partial x_k}\)) sağlasın. O hâlde:</p>
    \[ \frac{\partial}{\partial s}\left(\mathbf{F}(h(s,t)) \cdot \frac{\partial h}{\partial t}(s,t)\right) = \frac{\partial}{\partial t}\left(\mathbf{F}(h(s,t)) \cdot \frac{\partial h}{\partial s}(s,t)\right) \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım İspat — Lemma 2.21 &amp; Satz 2.22 (Skript S. 18–19)</span>
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 (Lemma 2.21 — homotopi türev takas özdeşliği: ∂_s(F(h)·∂_t h) = ∂_t(F(h)·∂_s h)): İki Tarafı Çarpım ve Zincir Kuralıyla Aç">
      <p>Sol tarafı bileşen toplamı \(\sum_{k=1}^n F_k(h)\,\frac{\partial h_k}{\partial t}\) olarak yazıp önce çarpım türevini, sonra \(F_k(h(s,t))\) için çok boyutlu zincir kuralını (\(\frac{\partial}{\partial s}F_k(h) = \sum_{j=1}^n \frac{\partial F_k}{\partial x_j}(h)\,\frac{\partial h_j}{\partial s}\)) uygulayalım:</p>
      \[ \begin{aligned} \text{Sol} &= \frac{\partial}{\partial s}\left(\sum_{k=1}^n F_k(h)\,\frac{\partial h_k}{\partial t}\right) \\ &= \sum_{k=1}^n \left[\frac{\partial}{\partial s}\bigl(F_k(h)\bigr)\cdot\frac{\partial h_k}{\partial t} + F_k(h)\cdot\frac{\partial^2 h_k}{\partial s\partial t}\right] \\ &= \sum_{k=1}^n \sum_{j=1}^n \frac{\partial F_k}{\partial x_j}(h)\,\frac{\partial h_j}{\partial s}\,\frac{\partial h_k}{\partial t} + \sum_{k=1}^n F_k(h)\,\frac{\partial^2 h_k}{\partial s \partial t} \end{aligned} \]
      <p>Sağ tarafı da (\(\sum_{j=1}^n F_j(h)\,\frac{\partial h_j}{\partial s}\), kukla indisi \(j\) seçerek) \(t\)'ye göre aynı çarpım + zincir kuralıyla açalım:</p>
      \[ \begin{aligned} \text{Sağ} &= \frac{\partial}{\partial t}\left(\sum_{j=1}^n F_j(h)\,\frac{\partial h_j}{\partial s}\right) \\ &= \sum_{j=1}^n \left[\frac{\partial}{\partial t}\bigl(F_j(h)\bigr)\cdot\frac{\partial h_j}{\partial s} + F_j(h)\cdot\frac{\partial^2 h_j}{\partial t\partial s}\right] \\ &= \sum_{j=1}^n \sum_{k=1}^n \frac{\partial F_j}{\partial x_k}(h)\,\frac{\partial h_k}{\partial t}\,\frac{\partial h_j}{\partial s} + \sum_{k=1}^n F_k(h)\,\frac{\partial^2 h_k}{\partial t \partial s} \end{aligned} \]
      <p>Şimdi iki ifadeyi terim terim kıyaslayalım: (1) \(\mathbf{F}\)'nin integrabilite koşulundan \(\frac{\partial F_k}{\partial x_j}(h) = \frac{\partial F_j}{\partial x_k}(h)\) olduğu için 1. çift toplamlar birebir eşittir; (2) \(h \in C^2\) olduğundan Schwarz teoremiyle \(\frac{\partial^2 h_k}{\partial s\partial t} = \frac{\partial^2 h_k}{\partial t\partial s}\) olduğu için 2. toplamlar da birebir eşittir! \(\implies \text{Sol} = \text{Sağ}\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Lemma 2.21'in (homotopi türev takas özdeşliği: integrabilite altında \(\partial_s(\mathbf{F}(h)\cdot \partial_t h) = \partial_t(\mathbf{F}(h)\cdot \partial_s h)\)) arkasında gizli hiçbir büyü yok: sadece çarpım türevi + zincir kuralı + integrabilite (\(\partial_j F_k = \partial_k F_j\)) + Schwarz teoremi!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 (Satz 2.22 — homotopi değişmezliği: Rot F = 0 iken homotopik eğrilerde ∫_{γ₀} F·dx = ∫_{γ₁} F·dx): Eğri Ailesi γ_s(t) = h(s,t) İntegralinin s-Türevi">
      <p>\(\gamma_s(t) := h(s, t)\) eğri ailesi boyunca \(\int_{\gamma_s} \mathbf{F}\cdot d\mathbf{x} = \int_a^b \mathbf{F}(h(s,t))\cdot\frac{\partial h}{\partial t}(s,t)\,dt\) integralinin \(s\)'ye göre türevini alalım (türevi integral içine çekip Lemma 2.21 — homotopi türev takas özdeşliği: integrabilite altında \(\partial_s(\mathbf{F}(h)\cdot \partial_t h) = \partial_t(\mathbf{F}(h)\cdot \partial_s h)\) — ve 1D Temel Teoremi uyguluyoruz):</p>
      \[ \begin{aligned} \frac{d}{ds}\int_{\gamma_s} \mathbf{F}\cdot d\mathbf{x} &= \frac{d}{ds}\int_a^b \mathbf{F}(h(s,t))\cdot\frac{\partial h}{\partial t}(s,t)\,dt \\ &= \int_a^b \frac{\partial}{\partial s}\left(\mathbf{F}(h(s,t))\cdot\frac{\partial h}{\partial t}(s,t)\right)dt && (\text{parametre türevi}) \\ &= \int_a^b \frac{\partial}{\partial t}\left(\mathbf{F}(h(s,t))\cdot\frac{\partial h}{\partial s}(s,t)\right)dt && (\text{Lemma 2.21}) \\ &= \left[\mathbf{F}(h(s,t))\cdot\frac{\partial h}{\partial s}(s,t)\right]_{t=a}^{t=b} && (\text{1D Temel Teorem}) \\ &= \mathbf{F}(h(s,b))\cdot\frac{\partial h}{\partial s}(s,b) - \mathbf{F}(h(s,a))\cdot\frac{\partial h}{\partial s}(s,a) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(s\)'ye göre türev integralin içinde \(t\)'ye göre tam türeve dönüştü, böylece tüm integral sadece \(t=a\) ve \(t=b\) uç noktalarının farkına indirgendi!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 (Satz 2.22 — homotopi değişmezliği: Rot F = 0 iken homotopik eğrilerde ∫_{γ₀} F·dx = ∫_{γ₁} F·dx): Uç Nokta Teriminin Sıfır Olduğu İki Durum">
      <p>Yukarıdaki sınır farkı şu iki durumda tüm \(s \in [0, 1]\) için tam olarak sıfır olur:</p>
      <ul>
        <li><strong>(i) Kapalı eğrilerin homotopisi:</strong> Tüm \(s \in [0, 1]\) için \(h(s, a) = h(s, b)\) olduğundan hem \(\mathbf{F}(h(s,a)) = \mathbf{F}(h(s,b))\) hem de \(s\)-türevleri \(\frac{\partial h}{\partial s}(s,a) = \frac{\partial h}{\partial s}(s,b)\) özdeş eşittir; aynı iki ifadenin farkı \(0\) çıkar!</li>
        <li><strong>(ii) Sabit uç noktalı eğrilerin homotopisi:</strong> \(h(s,a) \equiv \mathbf{x}_0\) ve \(h(s,b) \equiv \mathbf{x}_1\) sabit olduklarından \(\frac{\partial h}{\partial s}(s,a) = \mathbf{0}\) ve \(\frac{\partial h}{\partial s}(s,b) = \mathbf{0}\) olur; dolayısıyla \(\mathbf{F}\cdot\mathbf{0} - \mathbf{F}\cdot\mathbf{0} = 0\)!</li>
      </ul>
      <p>Her iki durumda da tüm \(s \in [0, 1]\) için türev sıfırdır, dolayısıyla integral \(s\)'den bağımsız (sabittir):</p>
      \[ \frac{d}{ds}\left(\int_{\gamma_s}\mathbf{F}\cdot d\mathbf{x}\right) = 0 \quad \forall s \in [0, 1] \implies \boxed{\int_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \int_{\gamma_1}\mathbf{F}\cdot d\mathbf{x}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Böylece <strong>Satz 2.22 (Homotopieinvarianz)</strong> kanıtlandı: integrabilite koşulunu sağlayan alanlarda integral hem kapalı eğri homotopileri hem sabit uç noktalı homotopiler altında değişmez!</div>
    </div>
  </div>

  <div class="callout warn">
    <div class="callout-title">Nazik Ders Notu Düzeltmesi (Skript S. 19 Üst Formül)</div>
    <p>Skript S. 19'un en üstündeki \(\frac{d}{ds}\int_{\gamma_s}\mathbf{F}\cdot d\mathbf{x}\) satırında integral sınırları sehven ters basılmış (\(\int_b^a\) gibi altta \(b\), üstte \(a\)) görünür; doğru sınırlar alt \(a\), üst \(b\) yani \(\int_a^b\) şeklindedir (zaten aynı denklemin en sonundaki köşeli parantez \(\left[\cdots\right]_{t=a}^{b}\) olarak doğru yazılmıştır!).</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 2.23 — Einfach Zusammenhängend <span class="badge">Skript S. 19</span></h4>
      <p>Bir \(G \subset \mathbb{R}^n\) bölgesinde, her kapalı sürekli eğri \(\gamma : [a, b] \to G\) için \(h(0, t) = \gamma(t)\) ve \(h(1, t) = \operatorname{const.}\) (\(\forall t \in [a,b]\)) sağlayan sürekli bir \(h : [0,1]\times[a,b] \to G\) homotopisi varsa, \(G\)'ye <span class="de-term" data-tr="Basit bağlantılı bölge: içindeki her kapalı döngünün bölgeden çıkmadan tek bir noktaya büzülebildiği bölge.">einfach zusammenhängend</span> (basit bağlantılı) denir.</p>
    </div>
    <div class="formula-card">
      <h4>Lemma 2.24 — Sterngebiete \(\implies\) Einfach Zus. <span class="badge">Skript S. 19</span></h4>
      <p>Her <strong>Sterngebiet</strong> aynı zamanda <strong>einfach zusammenhängend</strong>'dir!</p>
      <p><strong>Kanıt (Skizze):</strong> Yıldız merkezi \(\mathbf{x}_0 \in G\) olsun. Her kapalı sürekli \(\gamma : [a,b] \to G\) için doğrusal homotopi:</p>
      \[ h(s, t) := (1 - s)\,\gamma(t) + s\,\mathbf{x}_0 \in G \]
      <p>\(s=0 \implies h(0,t)=\gamma(t)\); \(s=1 \implies h(1,t)=\mathbf{x}_0=\operatorname{const.}\) Yıldız bölge tanımından her ara nokta \(G\) içinde kalır!</p>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 220" width="700" height="220" role="img" aria-label="2D delikli düzlem, kesik düzlem ve 3D delikli uzay basit bağlantılılık karşılaştırması">
      <!-- Panel 1: R^2 \ {0} -->
      <text x="115" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-red)">1) ℝ² \ {0} — ✗ Basit Bağl. DEĞİL</text>
      <rect x="20" y="32" width="190" height="142" rx="10" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="1.6" />
      <circle cx="115" cy="103" r="44" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <circle cx="115" cy="103" r="24" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-dasharray="4,3" />
      <circle cx="115" cy="103" r="6" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.5" />
      <text x="115" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">0 (Delik!)</text>
      <text x="115" y="192" text-anchor="middle" font-size="11" fill="var(--text-muted)">Döngü orijin deliğine takılır,</text>
      <text x="115" y="207" text-anchor="middle" font-size="11" fill="var(--text-muted)">noktaya büzülemez!</text>

      <!-- Panel 2: Geschlitzte Ebene -->
      <text x="350" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">2) Geschlitzte Ebene — ✓ EVET!</text>
      <rect x="255" y="32" width="190" height="142" rx="10" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.6" />
      <!-- Slit along negative x-axis -->
      <line x1="255" y1="103" x2="350" y2="103" stroke="var(--accent-red)" stroke-width="4.5" />
      <circle cx="350" cy="103" r="5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.2" />
      <text x="302" y="95" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">Yarık: x ≤ 0, y = 0</text>
      <!-- Shrinkable loop avoiding slit -->
      <ellipse cx="395" cy="103" rx="30" ry="26" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <circle cx="395" cy="103" r="4" fill="var(--accent-green)" />
      <text x="395" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">(1,0) Yıldız Merkezi</text>
      <text x="350" y="192" text-anchor="middle" font-size="11" fill="var(--text-muted)">Orijini saran kapalı döngü çizilemez;</text>
      <text x="350" y="207" text-anchor="middle" font-size="11" fill="var(--accent-green)" font-weight="700">Sterngebiet ⇒ einfach zus.!</text>

      <!-- Panel 3: R^3 \ {0} -->
      <text x="585" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">3) ℝ³ \ {0} — ✓ EVET (3D Farkı!)</text>
      <rect x="490" y="32" width="190" height="142" rx="10" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <!-- 3D origin point -->
      <circle cx="585" cy="115" r="5.5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.2" />
      <text x="585" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">0 (Tek nokta)</text>
      <!-- Loop lifting over the point in 3D -->
      <ellipse cx="585" cy="115" rx="52" ry="20" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <ellipse cx="585" cy="78" rx="34" ry="12" fill="none" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-dasharray="4,3" />
      <circle cx="585" cy="54" r="3.5" fill="var(--accent-cyan)" />
      <text x="585" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">Yukarı kaldırıp büz!</text>
      <text x="585" y="192" text-anchor="middle" font-size="11" fill="var(--text-muted)">3D'de ip halkası tek noktanın üstünden</text>
      <text x="585" y="207" text-anchor="middle" font-size="11" fill="var(--accent-cyan)" font-weight="700">kaydırılıp büzülür! (z-ekseni hariç!)</text>
    </svg>
    <div class="diagram-caption">2D vs. 3D Topoloji Tuzağı (Skript S. 19): \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\) basit bağlantılı DEĞİLDİR, ama hem kesik düzlem hem \(\mathbb{R}^3 \setminus \{\mathbf{0}\}\) basit bağlantılıdır!</div>
  </div>

  <div class="formula-card">
    <h4>Satz 2.25 — 2. Hauptsatz für Kurvenintegrale <span class="badge">Skript S. 20</span></h4>
    <p>\(G \subset \mathbb{R}^n\) <strong>basit bağlantılı</strong> (<em>einfach zusammenhängend</em>) bir bölge ve \(\mathbf{F} \in C^1(G; \mathbb{R}^n)\) olsun. O hâlde:</p>
    \[ \boxed{\mathbf{F}\text{ ist konservativ in }G \iff \mathbf{F}\text{ ist integrabel in }G \quad \bigl(\text{yani } n = 2, 3\text{ için } \operatorname{rot}\mathbf{F} = \mathbf{0}\bigr)} \]
    <p><strong>Kanıt (Skript S. 20):</strong> (\(\Rightarrow\)) zaten Satz 2.11 (eğri integralleri için 1. Temel Teorem: \(\mathbf{F}\text{ konservatif} \iff \mathbf{F} = \nabla h\) ve \(\int_\gamma \nabla h\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\)) + Lemma 1.22'den (her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\)) bilinmektedir. (\(\Leftarrow\)) için \(G\) içinde düzenli kapalı herhangi bir \(\gamma : [a,b] \to G\) eğrisi alalım. \(G\) basit bağlantılı olduğundan \(h(0,t) = \gamma(t)\) ve \(h(1,t) = \gamma_1(t) \equiv \text{sabit nokta}\) sağlayan bir homotopi \(h\) vardır. Sabit nokta eğrisinde \(\dot{\gamma}_1 \equiv \mathbf{0}\) olduğundan \(\oint_{\gamma_1}\mathbf{F}\cdot d\mathbf{x} = 0\)'dır. \(h \in C^2\) ise Satz 2.22 (Homotopieinvarianz) gereği \(\oint_\gamma \mathbf{F}\cdot d\mathbf{x} = \oint_{\gamma_1}\mathbf{F}\cdot d\mathbf{x} = 0\) bulunur (genel sürekli \(h\) pürüzsüzleştirme / <em>Glättung</em> ile elde edilir). Lemma 2.10'dan (kapalı eğri kriteri: \(\mathbf{F}\text{ konservatif} \iff \text{her kapalı }\Gamma\text{ için }\oint_\Gamma \mathbf{F}\cdot d\mathbf{x} = 0\)) \(\mathbf{F}\) konservatiftir!</p>
  </div>

  <h3>Kesik Düzlemde Açık Argüman Potansiyeli \(\varphi(x, y)\) (Skript S. 20)</h3>
  <p>Beispiel 2.12'deki \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}\begin{pmatrix}-y \\ x\end{pmatrix}\) alanının tanım kümesini \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\) yerine <strong>kesik düzlem</strong> \(G = \mathbb{R}^2 \setminus \{(x,0) \in \mathbb{R}^2 : x \le 0\}\) seçersek, \(G\) artık basit bağlantılıdır (hatta yıldız bölgedir!). Dolayısıyla Satz 2.25 (2. Temel Teorem: basit bağlantılı bölgede \(\mathbf{F}\text{ konservatif} \iff \mathbf{F}\text{ integrabel}\) (\(\operatorname{rot}\mathbf{F} = \mathbf{0}\))) gereği bir skaler potansiyel <strong>var olmak zorundadır</strong>! Bu potansiyel, \((-\pi, \pi)\) değer aralıklı <span class="de-term" data-tr="Argüman fonksiyonu (kutup açısı): kesik düzlemdeki her (x, y) noktasının pozitif x-ekseniyle yaptığı (−π, π) aralığındaki açı.">Argumentfunktion</span> \(\varphi(x,y)\)'dir:</p>

  <div class="formula-card">
    \[ \varphi(x, y) = \begin{cases} \arctan(y/x), & x > 0 \\ \frac{\pi}{2} - \arctan(x/y), & x \le 0,\;\; y > 0 \\ -\frac{\pi}{2} - \arctan(x/y), & x \le 0,\;\; y < 0 \end{cases} \implies \nabla\varphi(x, y) = \frac{1}{x^2 + y^2}\begin{pmatrix} -y \\ x \end{pmatrix} \quad \forall (x,y) \in G \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Doğrulama — Kesik Düzlemde ∇φ = F (Skript S. 20)</span>
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: Sağ Yarı Düzlem (x >0) Dalında Türevler">
      <p>Tek değişkenli \(\frac{d}{du}\arctan(u) = \frac{1}{1 + u^2}\) kuralını \(u = y/x = y\,x^{-1}\) için uygulayalım (\(\partial_x(y/x) = -\frac{y}{x^2}\), \(\partial_y(y/x) = \frac{1}{x}\)):</p>
      \[ \begin{aligned} \frac{\partial\varphi}{\partial x} &= \frac{1}{1 + (y/x)^2}\cdot\frac{\partial}{\partial x}\!\left(\frac{y}{x}\right) = \frac{1}{1 + \frac{y^2}{x^2}}\cdot\left(-\frac{y}{x^2}\right) = \frac{-y}{x^2\!\left(1 + \frac{y^2}{x^2}\right)} = \frac{-y}{x^2 + y^2} \\ \frac{\partial\varphi}{\partial y} &= \frac{1}{1 + (y/x)^2}\cdot\frac{\partial}{\partial y}\!\left(\frac{y}{x}\right) = \frac{1}{1 + \frac{y^2}{x^2}}\cdot\frac{1}{x} = \frac{x}{x^2\!\left(1 + \frac{y^2}{x^2}\right)} = \frac{x}{x^2 + y^2} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 1. satırda paydadaki \(x^2\) paranteze dağıldı; 2. satırda ise pay ve paydayı \(x\) ile genişletip \(x^2(1 + y^2/x^2) = x^2 + y^2\) elde ettik!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Sol Üst ve Sol Alt Dallar (x ≤ 0, y ≠ 0) ve Geçiş Sürekliliği">
      <p>\(\pm\frac{\pi}{2}\) sabitlerinin türevi \(0\)'dır. \(-\arctan(x/y)\) için iç türevler \(\partial_x(x/y) = \frac{1}{y}\) ve \(\partial_y(x/y) = -\frac{x}{y^2}\) olup eksi işaretler 2. satırda \((-)(-)=+\) yapar:</p>
      \[ \begin{aligned} \frac{\partial\varphi}{\partial x} &= -\frac{1}{1 + \frac{x^2}{y^2}}\cdot\frac{1}{y} = \frac{-y}{y^2\!\left(1 + \frac{x^2}{y^2}\right)} = \frac{-y}{y^2 + x^2} = \frac{-y}{x^2 + y^2} \\ \frac{\partial\varphi}{\partial y} &= -\frac{1}{1 + \frac{x^2}{y^2}}\cdot\left(-\frac{x}{y^2}\right) = \frac{+x}{y^2\!\left(1 + \frac{x^2}{y^2}\right)} = \frac{x}{y^2 + x^2} = \frac{x}{x^2 + y^2} \end{aligned} \]
      <p><strong>\(x = 0, y > 0\) sınırında süreklilik:</strong> Sağdan (\(x \to 0^+\)) \(y/x \to +\infty \implies \arctan(y/x) \to +\frac{\pi}{2}\); soldan (\(x = 0\)) \(\frac{\pi}{2} - \arctan(0/y) = \frac{\pi}{2} - 0 = +\frac{\pi}{2}\). Tam pürüzsüz birleşir! (\(y < 0\) sınırında da sağdan \(y/x \to -\infty \implies \arctan \to -\frac{\pi}{2}\), soldan \(-\frac{\pi}{2} - \arctan(0) = -\frac{\pi}{2}\) olarak birleşir.)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(G\) kesik düzleminde \(\varphi\)'nin her üç dalda da aynı gradienti verdiğini ve \(x=0\) ekseninde kırılmadan birleştiğini gösterdik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Neden Delikli Düzlem ℝ² \ {0}'da Çalışmaz?">
      <p>Negatif \(x\)-eksenine (\(x < 0\)) yukarıdan (\(y \to 0^+\)) yaklaşalım: \(x/y \to -\infty \implies \arctan(x/y) \to -\frac{\pi}{2} \implies \varphi \to \frac{\pi}{2} - (-\frac{\pi}{2}) = \mathbf{+\pi}\).</p>
      <p>Aynı noktaya aşağıdan (\(y \to 0^-\)) yaklaşalım: \(x/y \to +\infty \implies \arctan(x/y) \to +\frac{\pi}{2} \implies \varphi \to -\frac{\pi}{2} - (+\frac{\pi}{2}) = \mathbf{-\pi}\).</p>
      <p>Negatif \(x\)-ekseni boyunca <strong>\((+\pi) - (-\pi) = 2\pi\)</strong> büyüklüğünde kapatılamaz bir uçurum (süreksizlik sıçraması) oluşur — tam olarak Bsp. 2.12'deki (delikli düzlemde girdap alanı: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) ama \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\)) \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi\) değeri! İşte yarığı kesmek bu sıçrama çizgisini bölgeden çıkarır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bsp. 2.12'deki (delikli düzlemde girdap alanı: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) ama \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\)) \(2\pi\) sayısının, çok değerli kutup açısı \(\theta\)'nın bir tam turdaki sıçramasından ibaret olduğunu görmüş olduk!</div>
    </div>
  </div>
</div>

<!-- LIVE INTERACTIVE LAB 2 -->
<div class="card" id="k2p-lab">
  <div class="card-header">
    <div>
      <div class="card-title">İnteraktif Laboratuvar 2 — Eğrisel İntegral, Yoldan Bağımsızlık &amp; Bsp. 2.12</div>
    </div>
    <span class="badge purple">Canlı SVG Simülasyonu</span>
  </div>
  <p>Aşağıdaki canlı simülasyonda konservatif \(\nabla(x^2 y + y^2)\) alanı ile Bsp. 2.12 (delikli düzlemde girdap alanı: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) ama \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\)) girdap alanı arasında geçiş yap; iki nokta arasındaki farklı yolların (düz doğru vs. eğri yay) aynı sonucu verip vermediğini ve kapalı çemberde \(R\) yarıçapı değişirken \(2\pi\)'nin nasıl sabit kaldığını canlı gözlemle!</p>
  <div id="lab-hm3-lineint" class="lab-mount"></div>
</div>

<!-- SORU TİPLERİ 7 & 8 + 1'E 1 ÖZGÜN PRATİKLER -->
<div class="rezept-box" id="k2p-st7">
  <div class="rezept-title">Soru Tipi 7: 3D Rotasyonsuz Alana Lemma 2.18 (eksenler boyunca skaler potansiyel formülü: \(\varphi(x,y,z) = \int_{x_0}^x F_1(t,y_0,z_0)\,dt + \int_{y_0}^y F_2(x,t,z_0)\,dt + \int_{z_0}^z F_3(x,y,t)\,dt\)) ile Skaler Potansiyel Kurma (Bsp. 2.19 — eksenler boyunca potansiyel örneği: \(\mathbf{F} = (y^2\cos x,\; 2y\sin x + e^{2z},\; 2y e^{2z})^T \implies \varphi = y^2\sin x + y e^{2z} + C\) — Tipi) — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> 3D bir \(\mathbf{F}(x,y,z)\) verilip <em>"Zeigen Sie, dass \(\mathbf{F}\) ein Gradientenfeld ist und bestimmen Sie ein Skalarpotential \(\varphi\)"</em> sorulur.</p>
  <ol>
    <li><strong>Bölgeyi adlandır:</strong> Tanım kümesi \(\mathbb{R}^3\) (veya \(x > 0\) yarı uzayı) bir <strong>Sterngebiet</strong> (dolayısıyla <em>einfach zusammenhängend</em>) olduğunu 1 cümleyle yaz! (Bunu yazmazsan Klausur'da 1 puan kesilir!)</li>
    <li><strong>\(\operatorname{rot}\mathbf{F} = \mathbf{0}\) olduğunu göster:</strong> Her 3 bileşeni açıkça yazarak sıfır olduğunu kanıtla (Satz 2.15 — Poincaré Lemması (yıldız bölgede): \(\mathbf{F} = \nabla\varphi \iff \operatorname{rot}\mathbf{F} = \mathbf{0}\) ve \(\mathbf{F} = \operatorname{rot}\mathbf{A} \iff \operatorname{div}\mathbf{F} = 0\)).</li>
    <li><strong>Lemma 2.18 (veya kısmi integral) uygula:</strong> Akıllı bir \(\mathbf{x}_0 = (x_0, y_0, z_0)\) seç (genellikle \((0,0,0)\); eğer \(\ln\) veya \(1/x\) varsa \((1,1,1)\)):
      \[ \varphi(x,y,z) = \int_{x_0}^x F_1(t, y_0, z_0)\,dt + \int_{y_0}^y F_2(x, t, z_0)\,dt + \int_{z_0}^z F_3(x, y, t)\,dt \]
    </li>
    <li><strong>Alt sınır tuzağına dikkat:</strong> \(e^0 = 1\) ve \(\cos(0) = 1\) değerlerini alt sınırda sakın \(0\) sanma!</li>
    <li><strong>Zorunlu Sağlama:</strong> Bulduğun \(\varphi\)'nin gradientini \(\nabla\varphi\) hesaplayıp başlangıçtaki \(\mathbf{F}\)'yi birebir verdiğini doğrula.</li>
  </ol>
</div>

<div class="practice-card" id="k2p-p7">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma 7 (Soru Tipi 7 — 3D Potansiyel İnşası, Lemma 2.18 — eksenler boyunca skaler potansiyel formülü: \(\varphi(x,y,z) = \int_{x_0}^x F_1(t,y_0,z_0)\,dt + \int_{y_0}^y F_2(x,t,z_0)\,dt + \int_{z_0}^z F_3(x,y,t)\,dt\))</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(\mathbb{R}^3\) üzerinde \(\mathbf{F}(x, y, z) = \bigl(2xz + \cos y,\;\; -x\sin y + 3y^2,\;\; x^2 + 4z\bigr)^T\) vektör alanı veriliyor.</p>
  <ol>
    <li>Satz 2.15 (Poincaré Lemma) yardımıyla \(\mathbf{F}\)'nin \(\mathbb{R}^3\) üzerinde bir Gradientenfeld olduğunu kanıtlayınız.</li>
    <li>\(\mathbf{x}_0 = (0, 0, 0)\) seçerek Lemma 2.18 (eksenler boyunca skaler potansiyel formülü: \(\varphi(x,y,z) = \int_{x_0}^x F_1(t,y_0,z_0)\,dt + \int_{y_0}^y F_2(x,t,z_0)\,dt + \int_{z_0}^z F_3(x,y,t)\,dt\)) formülüyle \(\varphi(x, y, z)\) skaler potansiyelini adım adım bulunuz ve \(\nabla\varphi = \mathbf{F}\) sağlamasını yapınız.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Önce \(\mathbb{R}^3\)'ün bir Sterngebiet olduğunu belirt, sonra 3 rotasyon bileşeninin sıfır olduğunu göster (\(\partial_y F_3 - \partial_z F_2 = 0\), \(\partial_z F_1 - \partial_x F_3 = 2x - 2x = 0\), \(\partial_x F_2 - \partial_y F_1 = -\sin y - (-\sin y) = 0\)).</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>Lemma 2.18'de (eksenler boyunca skaler potansiyel formülü: \(\varphi(x,y,z) = \int_{x_0}^x F_1(t,y_0,z_0)\,dt + \int_{y_0}^y F_2(x,t,z_0)\,dt + \int_{z_0}^z F_3(x,y,t)\,dt\)) \(F_1(t, 0, 0) = 2t(0) + \cos 0 = 1\) (DİKKAT: \(\cos 0 = 1\)!), \(F_2(x, t, 0) = -x\sin t + 3t^2\), \(F_3(x, y, t) = x^2 + 4t\).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: Üç integral sırasıyla \(x\), \((x\cos y - x + y^3)\), \((x^2 z + 2z^2)\) çıkmalıdır! Toplamda \(+x\) ve \(-x\) götürür ve \(\varphi(x,y,z) = x\cos y + y^3 + x^2 z + 2z^2\) kalır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Gradientenfeld Kanıtı (Satz 2.15 — Poincaré Lemması (yıldız bölgede): \(\mathbf{F} = \nabla\varphi \iff \operatorname{rot}\mathbf{F} = \mathbf{0}\) ve \(\mathbf{F} = \operatorname{rot}\mathbf{A} \iff \operatorname{div}\mathbf{F} = 0\)):</strong></p>
      <p>\(\mathbf{F} \in C^1(\mathbb{R}^3; \mathbb{R}^3)\) ve tanım kümesi \(\mathbb{R}^3\) bir <strong>Sterngebiet</strong>'tir. Bileşenler \(F_1 = 2xz + \cos y,\; F_2 = -x\sin y + 3y^2,\; F_3 = x^2 + 4z\) için rotasyon bileşenleri:</p>
      \[ \begin{aligned} (\operatorname{rot}\mathbf{F})_1 &= \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z} = \frac{\partial}{\partial y}(x^2 + 4z) - \frac{\partial}{\partial z}(-x\sin y + 3y^2) = 0 - 0 = 0 \\ (\operatorname{rot}\mathbf{F})_2 &= \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x} = \frac{\partial}{\partial z}(2xz + \cos y) - \frac{\partial}{\partial x}(x^2 + 4z) = 2x - 2x = 0 \\ (\operatorname{rot}\mathbf{F})_3 &= \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial}{\partial x}(-x\sin y + 3y^2) - \frac{\partial}{\partial y}(2xz + \cos y) = (-\sin y) - (-\sin y) = 0 \end{aligned} \]
      <p>Dolayısıyla \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) ve Satz 2.15 (Poincaré Lemması (yıldız bölgede): \(\mathbf{F} = \nabla\varphi \iff \operatorname{rot}\mathbf{F} = \mathbf{0}\) ve \(\mathbf{F} = \operatorname{rot}\mathbf{A} \iff \operatorname{div}\mathbf{F} = 0\)) gereği \(\mathbf{F}\) bir Gradientenfeld'dir.</p>
      <p><strong>2. Lemma 2.18 (eksenler boyunca skaler potansiyel formülü: \(\varphi(x,y,z) = \int_{x_0}^x F_1(t,y_0,z_0)\,dt + \int_{y_0}^y F_2(x,t,z_0)\,dt + \int_{z_0}^z F_3(x,y,t)\,dt\)) ile Potansiyel İnşası (\(\mathbf{x}_0 = (0,0,0)\)):</strong></p>
      <ul>
        <li><strong>1. İntegral:</strong> \(F_1(t, 0, 0) = 2t\cdot 0 + \cos(0) = 0 + 1 = 1\):
          \[ I_1 = \int_0^x 1\,dt = \Bigl[t\Bigr]_{t=0}^{t=x} = x - 0 = x \]
        </li>
        <li><strong>2. İntegral:</strong> \(F_2(x, t, 0) = -x\sin t + 3t^2\) (\((\cos t)' = -\sin t \implies \int (-\sin t)\,dt = +\cos t\) ve \(\cos 0 = 1\)):
          \[ \begin{aligned} I_2 = \int_0^y (-x\sin t + 3t^2)\,dt &= \left[x\cos t + 3\cdot\frac{t^3}{3}\right]_{t=0}^{t=y} = \Bigl[x\cos t + t^3\Bigr]_{t=0}^{t=y} \\ &= (x\cos y + y^3) - (x\cos 0 + 0^3) = x\cos y + y^3 - x \end{aligned} \]
        </li>
        <li><strong>3. İntegral:</strong> \(F_3(x, y, t) = x^2 + 4t\):
          \[ I_3 = \int_0^z (x^2 + 4t)\,dt = \left[x^2 t + 4\cdot\frac{t^2}{2}\right]_{t=0}^{t=z} = \Bigl[x^2 t + 2t^2\Bigr]_{t=0}^{t=z} = (x^2 z + 2z^2) - (0 + 0) = x^2 z + 2z^2 \]
        </li>
      </ul>
      <p>Üçünü toplayalım (\(+x\) ile \(-x\) sadeleşir):</p>
      \[ \varphi(x, y, z) = \cancel{x} + (x\cos y + y^3 - \cancel{x}) + (x^2 z + 2z^2) = \boxed{x\cos y + y^3 + x^2 z + 2z^2 \;\;(+ C)} \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Elle Sağlama (\(\nabla\varphi \stackrel{?}{=} \mathbf{F}\))</div>
        <p>\(\partial_x\varphi = \cos y + 0 + 2xz + 0 = F_1\), \(\partial_y\varphi = -x\sin y + 3y^2 + 0 + 0 = F_2\), \(\partial_z\varphi = 0 + 0 + x^2 + 4z = F_3\). Tam doğru!</p>
      </div>
    </div>
  </details>
</div>

<div class="rezept-box" id="k2p-st8">
  <div class="rezept-title">Soru Tipi 8: Poincaré Vektör Potansiyeli İnşası (Lemma 2.13 — açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)) &amp; Coulomb-Eichung Testi — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> \(\operatorname{div}\mathbf{B} = 0\) olan bir 3D vektör alanı verilip \(\mathbf{B} = \operatorname{rot}\mathbf{A}\) sağlayan bir <strong>Vektorpotential \(\mathbf{A}\)</strong> bulman istenir.</p>
  <ol>
    <li><strong>Ön koşul kontrolü:</strong> Tanım kümesinin yıldız bölge (ör. \(\mathbb{R}^3\)) olduğunu ve \(\operatorname{div}\mathbf{B} = 0\) sağlandığını göster (Satz 2.15 — Poincaré Lemması (yıldız bölgede): \(\mathbf{F} = \nabla\varphi \iff \operatorname{rot}\mathbf{F} = \mathbf{0}\) ve \(\mathbf{F} = \operatorname{rot}\mathbf{A} \iff \operatorname{div}\mathbf{F} = 0\)).</li>
    <li><strong>Lemma 2.13 (açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)) formülünü uygula:</strong>
      \[ \mathbf{A}(\mathbf{x}) = \int_0^1 \mathbf{B}(t\mathbf{x}) \times (t\mathbf{x})\,dt \]
    </li>
    <li><strong>Çapraz çarpımı bileşen bileşen hesapla:</strong> Determinant veya \(\mathbf{a}\times\mathbf{b} = (a_2 b_3 - a_3 b_2,\; a_3 b_1 - a_1 b_3,\; a_1 b_2 - a_2 b_1)^T\) ile her bileşeni \(t\)'ye göre \(0\)'dan \(1\)'e entegre et!</li>
    <li><strong>Zorunlu Sağlama:</strong> \(\operatorname{rot}\mathbf{A} = \mathbf{B}\) olduğunu mutlaka türev alarak kontrol et! Ek olarak \(\operatorname{div}\mathbf{A} = 0\) olup olmadığına (Coulomb-Eichung) bak.</li>
  </ol>
</div>

<div class="practice-card" id="k2p-p8">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma 8 (Soru Tipi 8 — Homojen Manyetik Alanın Vektör Potansiyeli)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(\mathbb{R}^3\) üzerinde sabit bir homojen manyetik alan \(\mathbf{B}(x, y, z) = \begin{pmatrix} 0 \\ 0 \\ B_0 \end{pmatrix}\) (\(B_0 \in \mathbb{R}\) sabit) veriliyor.</p>
  <ol>
    <li>\(\operatorname{div}\mathbf{B} = 0\) olduğunu doğrulayıp Lemma 2.13 (açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)) formülüyle \(\mathbf{A}(\mathbf{x}) = \int_0^1 \mathbf{B}(t\mathbf{x}) \times t\mathbf{x}\,dt\) vektör potansiyelini hesaplayınız.</li>
    <li>\(\operatorname{rot}\mathbf{A} = \mathbf{B}\) olduğunu doğrulayınız ve bu \(\mathbf{A}\)'nın Coulomb ayarında (\(\operatorname{div}\mathbf{A} = 0\)) olup olmadığını kontrol ediniz.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(\mathbf{B}(t\mathbf{x}) = (0, 0, B_0)^T\) (sabit olduğu için \(t\)'ye bağlı değil!) ve \(t\mathbf{x} = (tx, ty, tz)^T\). Bu iki vektörün çapraz çarpımını hesapla.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\((0, 0, B_0)^T \times (tx, ty, tz)^T = (-B_0 t y,\;\; B_0 t x,\;\; 0)^T\) çıkar. Her bileşeni \(t = 0\)'dan \(t = 1\)'e entegre et (\(\int_0^1 t\,dt = \frac{1}{2}\)).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(\mathbf{A}(x,y,z) = \frac{B_0}{2}(-y,\; x,\; 0)^T\) elde edeceksin! Ayrıca \(\operatorname{rot}\mathbf{A} = (0, 0, B_0)^T = \mathbf{B}\) ve \(\operatorname{div}\mathbf{A} = 0\) (Coulomb-Eichung sağlanır!).</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. \(\operatorname{div}\mathbf{B} = 0\) ve Vektör Potansiyeli İnşası (Lemma 2.13 — açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)):</strong></p>
      <p>\(\mathbf{B}\) sabit olduğundan tüm kısmi türevleri sıfırdır: \(\operatorname{div}\mathbf{B} = 0 + 0 + 0 = 0\). Tanım kümesi \(\mathbb{R}^3\) bir Sterngebiet'tir. Şimdi çapraz çarpımı \(\mathbf{a}\times\mathbf{b} = (a_2 b_3 - a_3 b_2,\; a_3 b_1 - a_1 b_3,\; a_1 b_2 - a_2 b_1)^T\) kuralıyla hesaplayalım:</p>
      \[ \mathbf{B}(t\mathbf{x}) \times (t\mathbf{x}) = \begin{pmatrix} 0 \\ 0 \\ B_0 \end{pmatrix} \times \begin{pmatrix} tx \\ ty \\ tz \end{pmatrix} = \begin{pmatrix} 0\cdot tz - B_0\cdot ty \\ B_0\cdot tx - 0\cdot tz \\ 0\cdot ty - 0\cdot tx \end{pmatrix} = \begin{pmatrix} -B_0 t y \\ B_0 t x \\ 0 \end{pmatrix} \]
      <p>Her bileşeni \(t = 0\)'dan \(t = 1\)'e ayrı ayrı entegre edelim (\(x, y, B_0\) terimleri \(t\)'ye göre sabittir ve \(\int_0^1 t\,dt = \left[\frac{t^2}{2}\right]_0^1 = \frac{1^2}{2} - \frac{0^2}{2} = \frac{1}{2}\)):</p>
      \[ \mathbf{A}(x, y, z) = \begin{pmatrix} -B_0 y\int_0^1 t\,dt \\ B_0 x\int_0^1 t\,dt \\ \int_0^1 0\,dt \end{pmatrix} = \begin{pmatrix} -B_0 y\cdot\frac{1}{2} \\ B_0 x\cdot\frac{1}{2} \\ 0 \end{pmatrix} = \boxed{\frac{B_0}{2}\begin{pmatrix} -y \\ x \\ 0 \end{pmatrix}} \]
      <p><strong>2. Sağlama ve Coulomb-Eichung Kontrolü:</strong></p>
      \[ \begin{aligned} \operatorname{rot}\mathbf{A} &= \begin{pmatrix} \partial_y(0) - \partial_z\!\left(\frac{B_0}{2}x\right) \\ \partial_z\!\left(-\frac{B_0}{2}y\right) - \partial_x(0) \\ \partial_x\!\left(\frac{B_0}{2}x\right) - \partial_y\!\left(-\frac{B_0}{2}y\right) \end{pmatrix} = \begin{pmatrix} 0 - 0 \\ 0 - 0 \\ \frac{B_0}{2} - \left(-\frac{B_0}{2}\right) \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ \frac{B_0}{2} + \frac{B_0}{2} \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ B_0 \end{pmatrix} = \mathbf{B}\;\checkmark \\ \operatorname{div}\mathbf{A} &= \frac{\partial}{\partial x}\!\left(-\frac{B_0}{2}y\right) + \frac{\partial}{\partial y}\!\left(\frac{B_0}{2}x\right) + \frac{\partial}{\partial z}(0) = 0 + 0 + 0 = 0\;\checkmark \quad (\text{Coulomb ayarındadır!}) \end{aligned} \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Eichfreiheit Notu</div>
        <p>Alternatif olarak Landau ayarı \(\mathbf{A}_{\text{Landau}} = (0,\; B_0 x,\; 0)^T\) de aynı \(\mathbf{B}\)'yi verir; farklarını hesaplayalım:</p>
        \[ \mathbf{A}_{\text{Landau}} - \mathbf{A} = \begin{pmatrix} 0 \\ B_0 x \\ 0 \end{pmatrix} - \begin{pmatrix} -\frac{B_0}{2}y \\ \frac{B_0}{2}x \\ 0 \end{pmatrix} = \begin{pmatrix} \frac{B_0}{2}y \\ \frac{B_0}{2}x \\ 0 \end{pmatrix} = \nabla\!\left(\frac{B_0}{2}xy\right) \]
        <p>Tam bir gradient alanıdır (Bemerkung 2.20 — potansiyel tekliği: skaler potansiyel sabit \(+C\) farkıyla, vektör potansiyeli \(+\nabla\psi\) farkıyla tektir)!</p>
      </div>
    </div>
  </details>
</div>

<!-- MINI QUIZ -->
<div class="card" id="k2p-mq2">
  <div class="card-header">
    <div>
      <div class="card-title">✓ Anlama Kontrolü — Kap 2.3–2.4 Mini Quiz</div>
    </div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="2">
    <div class="mq-q"><strong>Soru 1:</strong> Aşağıdaki bölgelerden hangisi <strong>einfach zusammenhängend</strong> (basit bağlantılı) <em>DEĞİLDİR</em>?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(\mathbb{R}^3 \setminus \{\mathbf{0}\}\) (orijini çıkarılmış 3D uzay)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\mathbb{R}^2 \setminus \{(x,0) \in \mathbb{R}^2 : x \le 0\}\) (kesik 2D düzlem)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\) (orijini çıkarılmış 2D düzlem)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(B_5(\mathbf{0}) \subset \mathbb{R}^3\) (yarıçapı 5 olan açık küre)</button>
    <div class="mq-fb" data-fb-correct="✓ Tam isabet! 2D'de tek bir nokta deliği (ℝ² \ {0}) orijini saran kapalı çemberlerin büzülmesini engeller, dolayısıyla basit bağlantılı değildir! Buna karşılık ℝ³ \ {0} ve kesik 2D düzlem basit bağlantılıdır." data-fb-wrong="✗ 2D/3D topoloji farkına dikkat! ℝ³ \ {0}'da bir ip halkası tek noktanın üstünden geçirilip büzülebilir, kesik düzlem ise yıldız bölgedir; basit bağlantılı OLMAYAN şık ℝ² \ {0}'dır!"></div>
  </div>

  <div class="mini-quiz" data-ans="0">
    <div class="mq-q"><strong>Soru 2:</strong> Bir yıldız bölge \(G \subset \mathbb{R}^3\) üzerinde \(\mathbf{F} \in C^2(G; \mathbb{R}^3)\) hem \(\operatorname{div}\mathbf{F} = 0\) hem de \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) koşullarını sağlıyor. Lemma 2.13 (Poincaré Formülleri) ve Satz 2.15'e (Poincaré Lemması) göre aşağıdakilerden hangisi kesinlikle doğrudur?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(\mathbf{F}\) hem Gradientenfeld, hem Rotationsfeld, hem de harmoniktir (\(\Delta\mathbf{F} = \mathbf{0}\)).</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\mathbf{F}\) sadece Gradientenfeld'dir, vektör potansiyeli olamaz.</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\mathbf{F}\) kesinlikle sabit sıfır vektör alanı (\(\mathbf{F} \equiv \mathbf{0}\)) olmalıdır.</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(\mathbf{F}\)'nin kapalı eğrilerdeki integrali \(2\pi\)'dir.</button>
    <div class="mq-fb" data-fb-correct="✓ Harika! Sterngebiet üzerinde rot F = 0 ⇒ Gradientenfeld, div F = 0 ⇒ Rotationsfeld, ikisi birlikte ⇒ ΔF = 0 (harmonisch). (Üstelik F ≡ 0 olmak zorunda değildir; örneğin F(x,y,z) = (1, 0, 0)ᵀ veya (x, −y, 0)ᵀ!)" data-fb-wrong="✗ Lemma 2.13 (Poincaré potansiyel formülleri: φ(x) = ∫₀¹ F(tx)·x dt ve A(x) = ∫₀¹ t F(tx)×x dt) ve Satz 2.15'e (Poincaré Lemması (yıldız bölgede): F=∇φ ⇔ rot F=0 ve F=rot A ⇔ div F=0) tekrar bakalım: Sterngebiet'te rot F = 0 skaler potansiyeli, div F = 0 vektör potansiyelini, ikisi birlikte ise harmonikliği (ΔF = 0) garanti eder (F = (1,0,0)ᵀ gibi sıfırdan farklı alanlar da bunu sağlar!)."></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-hm3-k2-poincare" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
