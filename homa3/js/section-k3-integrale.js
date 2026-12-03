window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   HÖMA 3 — KAPITEL 3.1 & 3.2: PARAMETERINTEGRALE (ENDLICH & UNEIGENTLICH)
   Skript S. 21–24 (Satz 3.1, Bem 3.2, Satz 3.3, Bsp 3.4, Satz 3.5, Bsp 3.6–3.8)
   ============================================================================ */
window.SECTIONS['sec-hm3-k3-param'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 3.1 – 3.2 • Skript S. 21–24</span>
    <span class="hero-tag">Parameterintegrale &amp; Leibnizregel</span>
    <span class="hero-tag">Majorantenkriterium (Fourier, Gamma, Laplace)</span>
  </div>
  <h1>Kap. 3.1–3.2 — Parametre İntegralleri, Leibniz Kuralı &amp; Genelleştirilmiş İntegraller</h1>
  <p>Türevi ne zaman integral işaretinin içine çekebilirsin, integralin sınırları da parametreye bağlıysa neler eklenir ve \([a, \infty)\) gibi sonsuz aralıklarda hangi gizli tuzak sürekliliği bozar? Skript S. 21–24'teki tüm teoremler, ispatlar ve Fourier, Gamma ile Laplace dönüşümleri sıfır adım atlamadan burada.</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Temel Semboller (Sıfırdan Sözlük)</div>
    </div>
    <span class="badge cyan">Skript S. 21–24</span>
  </div>
  <p>Bu bölümde geçen tüm kısaltmaların tam orijinal açılımları ve anlamları aşağıdadır. Metin içinde altı kesikli mavi Almanca terimlerin üzerine gelerek veya tıklayarak da açıklamalarını görebilirsin.</p>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>HÖMA 3</strong> — <em>Höhere Mathematik III</em> (İleri Matematik III, RWTH Aachen)</div>
    <div class="abbr-chip"><strong>MWS</strong> — <em>Mittelwertsatz der Differentialrechnung</em> (Diferansiyel Hesabın Ortalama Değer Teoremi)</div>
    <div class="abbr-chip"><strong>HDI</strong> — <em>Hauptsatz der Differential- und Integralrechnung</em> (Diferansiyel ve İntegral Hesabın Temel Teoremi)</div>
    <div class="abbr-chip"><strong>FT</strong> — <em>Fourier-Transformation</em> (Fourier Dönüşümü: \(\hat{f}(\xi)\))</div>
    <div class="abbr-chip"><strong>LT</strong> — <em>Laplace-Transformation</em> (Laplace Dönüşümü: \(\mathcal{L}f(x)\))</div>
    <div class="abbr-chip"><strong>bzw. / d.h.</strong> — <em>beziehungsweise / das heißt</em> (sırasıyla / yani — Skript metin kısaltmaları)</div>
  </div>
</div>

<!-- 1. SATZ 3.1 & BEM 3.2 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Sonlu Aralıkta Parametre İntegralleri (Satz 3.1 &amp; Bemerkung 3.2)</div>
    </div>
    <span class="slide-badge">Skript S. 21–22 • Kap. 3.1</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bir <span class="de-term" data-tr="İçindeki fonksiyon hem integrasyon değişkeni t'ye hem de dışarıdan ayarlanan bir x parametresine bağlı olan integral: F(x) = ∫ f(x,t) dt.">Parameterintegral</span>, ayar düğmeli bir alan ölçüm makinesidir. Makinenin içinde \(t \in [a, b]\) değişkeni üzerinden integral alınarak alan toplanır ve \(t\) sonuçta kaybolur; ancak dışarıdaki \(\mathbf{x}\) düğmesini çevirdikçe eğrinin şekli değişir, dolayısıyla çıkan toplam alan \(F(\mathbf{x})\) de değişir. Temel sorumuz şudur: <em>Düğmeyi (\(\mathbf{x}\)) yumuşakça oynattığımda çıktı \(F(\mathbf{x})\) de sıçrama yapmadan sürekli mi değişir? Ve \(F(\mathbf{x})\)'in değişim hızını (türevini) bulmak için türevi doğrudan integralin içine çekebilir miyim?</em> Sonlu ve kapalı bir \([a,b]\) aralığında cevap <strong>evettir</strong>!</p>
  </div>

  <div class="formula-card">
    <h4>Satz 3.1 — Sonlu Aralıkta Süreklilik ve Türev–İntegral Yer Değiştirme</h4>
    <p>\(U \subset \mathbb{R}^n\) açık bir küme ve \(f : U \times [a, b] \to \mathbb{R}\) sürekli (<span class="de-term" data-tr="Sürekli — girdideki küçük değişimlerin çıktıda da küçük değişimler ürettiği, sıçramasız fonksiyon.">stetig</span>) bir fonksiyon olsun. O hâlde</p>
    \[ F(\mathbf{x}) := \int_a^b f(\mathbf{x}, t)\,dt \]
    <p>fonksiyonu \(U\) üzerinde <strong>süreklidir</strong>. Ayrıca her \(k = 1, \dots, n\) için kısmi türev \(\frac{\partial f}{\partial x_k} : U \times [a, b] \to \mathbb{R}\) var ve sürekli ise, \(F\) fonksiyonu \(U\) üzerinde <strong>sürekli türevlenebilir</strong> (<span class="de-term" data-tr="Sürekli türevlenebilir (C¹) — tüm kısmi türevleri var ve sürekli olan fonksiyon.">stetig differenzierbar</span>) ve her \(\mathbf{x} \in U\) ile \(k = 1, \dots, n\) için türev ile integral yer değiştirebilir:</p>
    \[ \frac{\partial F}{\partial x_k}(\mathbf{x}) = \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt. \]
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Küme / Tip</th></tr>
      </thead>
      <tbody>
        <tr><td>\(U \subset \mathbb{R}^n\)</td><td>Offene Parametermenge</td><td>Parametrelerin yaşadığı açık küme</td><td>Açık altküme (\(\mathbb{R}^n\))</td></tr>
        <tr><td>\([a, b]\)</td><td>Endliches abgeschlossenes Intervall</td><td>İntegrasyonun yapıldığı sonlu ve kapalı aralık</td><td>Kompakt aralık (\(\mathbb{R}\))</td></tr>
        <tr><td>\(t\)</td><td>Integrationsvariable</td><td>İntegral alınınca yok olan (tüketilen) değişken</td><td>\(t \in [a, b]\)</td></tr>
        <tr><td>\(\mathbf{x} = (x_1, \dots, x_n)\)</td><td>Parameter</td><td>İntegral boyunca sabit tutulan dış değişken</td><td>\(\mathbf{x} \in U\)</td></tr>
        <tr><td>\(\hat{\mathbf{e}}_k\)</td><td>\(k\)-ter Standardeinheitsvektor</td><td>Yalnızca \(k\). bileşeni \(1\), diğerleri \(0\) olan birim vektör</td><td>\(\mathbb{R}^n\) vektörü</td></tr>
        <tr><td>\(\frac{\partial f}{\partial x_k}\)</td><td>Partielle Ableitung nach \(x_k\)</td><td>Diğer değişkenler sabitken \(x_k\)'ya göre kısmi türev</td><td>\(U \times [a,b] \to \mathbb{R}\)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>Sıfırdan Ön Bilgi: İspatın İki Temel Taşı</h3>
  <ul>
    <li><strong>Ortalama Değer Teoremi (<span class="de-term" data-tr="Mittelwertsatz der Differentialrechnung — türevlenebilir bir fonksiyonun bir aralıktaki ortalama eğimi, aralık içindeki en az bir noktadaki anlık teğet eğimine eşittir.">MWS</span>):</strong> Tek değişkenli \(g : [0, h] \to \mathbb{R}\) sürekli ve \((0, h)\)'de türevlenebilir ise, öyle bir \(\xi_h \in [0, h]\) vardır ki \(\frac{g(h) - g(0)}{h} = g'(\xi_h)\).</li>
    <li><strong>Düzgün Süreklilik (<span class="de-term" data-tr="Gleichmäßige Stetigkeit — seçilen δ adım genişliğinin konumdan (burada t'den) bağımsız olarak tüm kümede aynı anda geçerli olması.">gleichmäßige Stetigkeit</span>):</strong> Kapalı ve sınırlı (<span class="de-term" data-tr="Kompakt — ℝ^m uzayında hem kapalı hem de sınırlı olan küme (Heine–Borel).">kompakt</span>) bir \([0, h_0] \times [a, b]\) kutusu üzerinde sürekli olan her fonksiyon otomatik olarak <em>düzgün süreklidir</em>. Yani verilen her hata payı \(\varepsilon > 0\) için, tüm \(t \in [a, b]\) değerlerinde <strong>aynı anda</strong> çalışan, \(t\)'den bağımsız tek bir \(\delta > 0\) bulunabilir!</li>
  </ul>

  <h4>Satz 3.1 Türevlenebilirlik İspatı (Skript S. 21–22 — Satır Satır)</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Açık Küme İçinde Güvenli Adım ve Fark Oranını Kur">
      <p>Sabit bir \(\mathbf{x} \in U\) ve yön \(1 \le k \le n\) seçelim. \(U\) açık bir küme olduğundan, \(\mathbf{x}\)'in etrafında küçük bir güvenlik payı vardır; öyle bir \(h_0 > 0\) seçebiliriz ki tüm \(0 < h < h_0\) için \(\mathbf{x} + h\hat{\mathbf{e}}_k \in U\) kalsın. Şimdi kısmi türev tanımındaki <span class="de-term" data-tr="Fark oranı — fonksiyonun değer değişiminin adım büyüklüğüne bölümü; h→0 limitinde türevi verir.">Differenzenquotient</span> (fark oranı) ifadesini yazıp iki integrali doğrusallık gereği tek integral altında toplayalım:</p>
      \[ \frac{F(\mathbf{x} + h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} = \frac{1}{h}\left(\int_a^b f(\mathbf{x} + h\hat{\mathbf{e}}_k, t)\,dt - \int_a^b f(\mathbf{x}, t)\,dt\right) = \int_a^b \frac{f(\mathbf{x} + h\hat{\mathbf{e}}_k, t) - f(\mathbf{x}, t)}{h}\,dt. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Amacımız \(\lim_{h \to 0} \frac{F(\mathbf{x}+h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h}\) limitini hesaplamak. İntegralin sınırları \([a, b]\) sabit ve aynı olduğundan iki integrali tek çatı altında birleştirebildik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: İntegrandın İçine Ortalama Değer Teoremi (MWS) Uygula">
      <p>Her sabit \(t \in [a, b]\) için \(s \mapsto f(\mathbf{x} + s\hat{\mathbf{e}}_k, t)\) tek değişkenli fonksiyonuna \([0, h]\) aralığında MWS uygulayalım. Öyle bir \(\xi_h \in [0, h]\) (değeri \(h\) ve \(t\)'ye bağlı olabilir) vardır ki:</p>
      \[ \frac{f(\mathbf{x} + h\hat{\mathbf{e}}_k, t) - f(\mathbf{x}, t)}{h} = \frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h \hat{\mathbf{e}}_k, t). \]
      <p>Bunu Adım 1'deki integralin içine yerleştiririz:</p>
      \[ \frac{F(\mathbf{x} + h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} = \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h \hat{\mathbf{e}}_k, t)\,dt. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bölüm hâlindeki fark oranından kurtulup doğrudan hedefimiz olan \(\frac{\partial f}{\partial x_k}\) ifadesini integralin içine getirdik. Tek sorun, içeride \(\mathbf{x}\) yerine \(\mathbf{x} + \xi_h \hat{\mathbf{e}}_k\) yazmasıdır; bunu da sonraki adımda yok edeceğiz.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Kompakt Kutu Üzerinde Düzgün Sürekliliği Kullan">
      <p>\(\frac{\partial f}{\partial x_k}\) sürekli varsayıldığından, yardımcı fonksiyon \((\xi, t) \mapsto \frac{\partial f}{\partial x_k}(\mathbf{x} + \xi\hat{\mathbf{e}}_k, t)\) kapalı ve sınırlı (kompakt) \([0, h_0] \times [a, b]\) kutusu üzerinde <strong>düzgün süreklidir</strong>. Dolayısıyla hangi küçük \(\varepsilon > 0\) hata payı verilirse verilsin, \(t\)'den <strong>bağımsız</strong> öyle bir \(\delta > 0\) vardır ki \(|\xi| < \delta\) sağlandığında <strong>tüm \(t \in [a, b]\) için aynı anda</strong>:</p>
      \[ \left|\frac{\partial f}{\partial x_k}(\mathbf{x} + \xi\hat{\mathbf{e}}_k, t) - \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\right| < \varepsilon. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\xi_h\) noktası her \(t\) için farklı yerde olabilir. Eğer \(\delta\) da \(t\)'ye bağlı olsaydı sonsuz tane \(t\) için ortak küçük bir \(h\) seçemezdik. İşte \([a, b]\)'nin sonlu ve kapalı (kompakt) olması bize \(t\)'den bağımsız tek bir \(\delta\) hediye eder!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: Sağdan Limit h ↘ 0 İçin İntegral Farkını Tahmin Et">
      <p>Şimdi \(0 < h < \min\{h_0, \delta\}\) seçelim. \(0 \le \xi_h \le h < \delta\) olduğundan Adım 3'teki eşitsizlik her \(t \in [a, b]\) için geçerlidir. Hedef integral ile fark oranı arasındaki farkın mutlak değerini üçgen eşitsizliği (\(\left|\int g\right| \le \int |g|\)) ile sınırlayalım:</p>
      \[ \begin{aligned} \left|\frac{F(\mathbf{x} + h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} - \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt\right| &= \left|\int_a^b \left(\frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h\hat{\mathbf{e}}_k, t) - \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\right)dt\right| \\ &\le \int_a^b \left|\frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h\hat{\mathbf{e}}_k, t) - \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\right|dt \\ &< \int_a^b \varepsilon\,dt = \varepsilon \cdot (b - a). \end{aligned} \]
      <p>\(b - a\) sabit ve sonlu bir sayı olduğundan, \(\varepsilon > 0\) istendiği kadar küçük seçilerek \(\varepsilon(b-a)\) sıfıra yaklaştırılabilir. Böylece sağdan limit bulunur:</p>
      \[ \lim_{h \searrow 0} \frac{F(\mathbf{x} + h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} = \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sabit \(\varepsilon\) üst sınırını \([a, b]\) üzerinde integre edince \(\varepsilon(b - a)\) çıktı. Dikkat et: Aralık sonsuz olsaydı (\(b = \infty\)), \(\varepsilon \cdot \infty\) işe yaramazdı! Sonlu aralık şartının kalbi tam olarak bu satırdır.</div>
    </div>
    <div class="step-item" data-step-title="Adım 5: Soldan Limit h ↗ 0 ve Türevin Sürekliliği">
      <p>Tamamen aynı argümanı \([-h_0, 0] \times [a, b]\) kompakt kutusu üzerinde \(h \nearrow 0\) (negatif adımlar) için tekrarladığımızda soldan limit de aynı \(\int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt\) değerini verir. Sağdan ve soldan limitler eşit olduğundan \(\frac{\partial F}{\partial x_k}(\mathbf{x})\) vardır ve formül ispatlanmıştır.</p>
      <p>Son olarak \(\frac{\partial F}{\partial x_k}\)'nın <em>sürekli</em> olduğu nereden gelir? \(\frac{\partial f}{\partial x_k} : U \times [a, b] \to \mathbb{R}\) sürekli olduğundan, Satz 3.1'in (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) ilk kısmını (süreklilik teoremini) \(f\) yerine \(\frac{\partial f}{\partial x_k}\) fonksiyonuna uygularız; çıkan parametre integrali \(\mathbf{x} \mapsto \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt = \frac{\partial F}{\partial x_k}(\mathbf{x})\) süreklidir. Böylece \(F \in C^1(U)\) olur.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Türevin varlığı tek başına "sürekli türevlenebilirlik" (\(C^1\)) vermez; Satz 3.1'in (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) ilk cümlesini türev integraline geri besleyerek \(C^1\) şartını da eksiksiz kapattık.</div>
    </div>
  </div>

  <div class="callout">
    <div class="callout-title">Bemerkung 3.2 — Kapalı Parametre Aralığı \([c, d]\) (Skript S. 22)</div>
    <p>Satz 3.1 (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) açık \(U\) kümesi yerine kapalı bir \([c, d]\) parametre aralığında da aynen geçerlidir: \(f : [a, b] \times [c, d] \to \mathbb{R}\) sürekli ise \(F(y) = \int_a^b f(x, y)\,dx\) fonksiyonu \([c, d]\)'de süreklidir. Ayrıca \(\frac{\partial f}{\partial y}\) tüm \([a, b] \times [c, d]\)'de var ve sürekli ise \(F\), \([c, d]\) üzerinde sürekli türevlenebilirdir.</p>
    <p><em>Küçük not:</em> Uç noktalarda aralık dışına çıkamayacağımız için, sol uç \(y = c\)'de <strong>sağdan</strong> (\(h \searrow 0\)) ve sağ uç \(y = d\)'de <strong>soldan</strong> (\(h \nearrow 0\)) tek taraflı türevler kastedilir. (Skript S. 22'de kelimelerin sırası <em>links- bzw. rechtsseitig</em> şeklinde ters dizilmiştir; fiziksel yön daima aralığın içine doğrudur!)</p>
  </div>
</div>

<!-- 2. SATZ 3.3: LEIBNIZREGEL -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Değişken Sınırlar: Leibniz Kuralı — Leibnizregel (Satz 3.3)</div>
    </div>
    <span class="slide-badge">Skript S. 22 • Klausur Favorisi</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Şimdi hem eğrinin yüksekliği \(f(x, y)\) hem de integrali aldığımız aralığın sol ucu \(\alpha(y)\) ve sağ ucu \(\beta(y)\), parametre \(y\)'ye bağlı olarak hareket etsin! Parametreyi \(y\)'den \(y + \Delta y\)'ye çok az kaydırdığımızda, eğrinin altındaki alan <strong>üç farklı kaynaktan</strong> değişir: (1) eğrinin tavanı içeride yükselir veya alçalır, (2) sağ duvar \(\beta(y)\) sağa kayarsa yeni alan <strong>eklenir</strong> (\(+f(\beta(y), y)\beta'(y)\)), (3) sol duvar \(\alpha(y)\) sağa kayarsa soldan alan <strong>kesilir/eksilir</strong> (\(-f(\alpha(y), y)\alpha'(y)\)). İşte bu üç etkinin toplamı <span class="de-term" data-tr="Leibniz kuralı — hem integrandı hem de alt/üst sınırları parametreye bağlı bir integralin türev formülü.">Leibnizregel</span>'dir!</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 720 230" width="720" height="230" role="img" aria-label="Leibniz kuralı geometrik alan değişimi: tavan artışı, sağ sınır eklenmesi ve sol sınır eksilmesi">
      <defs>
        <marker id="arrK3L" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--text-muted)" />
        </marker>
        <marker id="arrK3G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-green)" />
        </marker>
        <marker id="arrK3R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="55" y1="192" x2="680" y2="192" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#arrK3L)" />
      <line x1="75" y1="205" x2="75" y2="24" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#arrK3L)" />
      <text x="688" y="196" fill="var(--text-muted)" font-size="13" font-weight="700" font-style="italic">x</text>
      <text x="86" y="30" fill="var(--text-muted)" font-size="12" font-weight="700">f(x, y)</text>

      <!-- Left lost strip (- f(alpha,y) alpha'(y) dy) -->
      <rect x="165" y="102" width="44" height="90" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="1.6" stroke-dasharray="4,3" />
      <!-- Middle base area -->
      <path d="M 209 192 L 209 98 C 310 74, 415 112, 505 84 L 505 192 Z" fill="var(--rwth-blue-light)" stroke="none" />
      <!-- Top ceiling strip (integral df/dy dx * dy) -->
      <path d="M 209 98 C 310 74, 415 112, 505 84 L 505 56 C 415 84, 310 46, 209 70 Z" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-dasharray="4,3" />
      <!-- Right gained strip (+ f(beta,y) beta'(y) dy) -->
      <rect x="505" y="56" width="52" height="136" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.6" stroke-dasharray="4,3" />

      <!-- Old curve f(x, y) -->
      <path d="M 135 112 C 250 82, 415 112, 585 68" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- New curve f(x, y + dy) -->
      <path d="M 135 84 C 250 54, 415 84, 585 40" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" stroke-dasharray="6,4" />

      <!-- Vertical boundary lines -->
      <line x1="165" y1="102" x2="165" y2="192" stroke="var(--rwth-blue)" stroke-width="2" />
      <line x1="209" y1="70" x2="209" y2="192" stroke="var(--accent-red)" stroke-width="2" />
      <line x1="505" y1="84" x2="505" y2="192" stroke="var(--rwth-blue)" stroke-width="2" />
      <line x1="557" y1="56" x2="557" y2="192" stroke="var(--accent-green)" stroke-width="2" />

      <!-- Shift arrows -->
      <line x1="168" y1="176" x2="205" y2="176" stroke="var(--accent-red)" stroke-width="2" marker-end="url(#arrK3R)" />
      <line x1="508" y1="176" x2="553" y2="176" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#arrK3G)" />

      <!-- Labels -->
      <text x="165" y="210" text-anchor="middle" fill="var(--rwth-blue)" font-size="11.5" font-weight="700">α(y)</text>
      <text x="216" y="210" text-anchor="middle" fill="var(--accent-red)" font-size="11" font-weight="700">α(y+Δy)</text>
      <text x="502" y="210" text-anchor="middle" fill="var(--rwth-blue)" font-size="11.5" font-weight="700">β(y)</text>
      <text x="564" y="210" text-anchor="middle" fill="var(--accent-green)" font-size="11" font-weight="700">β(y+Δy)</text>

      <text x="187" y="148" text-anchor="middle" fill="var(--accent-red)" font-size="12" font-weight="800">− Kayıp</text>
      <text x="357" y="75" text-anchor="middle" fill="var(--accent-cyan)" font-size="12" font-weight="800">Tavan: ∫ (∂f/∂y) dx · Δy</text>
      <text x="357" y="146" text-anchor="middle" fill="var(--rwth-blue)" font-size="13" font-weight="800">F(y)</text>
      <text x="531" y="128" text-anchor="middle" fill="var(--accent-green)" font-size="12" font-weight="800">+ Kazanç</text>

      <text x="594" y="42" fill="var(--accent-cyan)" font-size="11.5" font-weight="700">f(x, y+Δy)</text>
      <text x="594" y="72" fill="var(--rwth-blue)" font-size="11.5" font-weight="700">f(x, y)</text>
    </svg>
    <div class="diagram-caption">Leibniz kuralının görsel anlamı: \(y\) arttığında alan değişimi = Tavan yükselmesi (turkuaz) \(+\) Sağdan eklenen şerit (yeşil) \(-\) Soldan kesilen şerit (kırmızı).</div>
  </div>

  <div class="formula-card">
    <h4>Satz 3.3 — Leibnizregel für Parameterintegrale</h4>
    <p>\(\alpha, \beta : [c, d] \to \mathbb{R}\) sürekli türevlenebilir fonksiyonlar ve \(f\) fonksiyonu</p>
    \[ D = \bigl\{(x, y) \in \mathbb{R}^2 : \alpha(y) \le x \le \beta(y),\; c \le y \le d\bigr\} \]
    <p>bölgesinin bir komşuluğunda sürekli türevlenebilir olsun. O hâlde</p>
    \[ F(y) := \int_{\alpha(y)}^{\beta(y)} f(x, y)\,dx \]
    <p>fonksiyonu \(y \in [c, d]\) için sürekli türevlenebilirdir ve türevi:</p>
    \[ F'(y) = \int_{\alpha(y)}^{\beta(y)} \frac{\partial f}{\partial y}(x, y)\,dx + f\bigl(\beta(y), y\bigr)\,\beta'(y) - f\bigl(\alpha(y), y\bigr)\,\alpha'(y). \]
    <p><em>Zayıflatılmış koşullar (Skript S. 22):</em> Yalnızca \(f, \alpha, \beta\) sürekli ise \(F\) süreklidir. \(F\)'nin sürekli türevlenebilir olması için \(f\)'nin \(x\)'e göre türevine gerek yoktur; yalnızca \(f, \frac{\partial f}{\partial y}, \alpha', \beta'\)'nın varlığı ve sürekliliği yeterlidir!</p>
  </div>

  <h4>Zincir Kuralı (<span class="de-term" data-tr="Çok değişkenli bileşke fonksiyonların türevini alma kuralı.">Kettenregel</span>) ile Türetme</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Üç Rolü Birbirinden Ayır — Yardımcı Fonksiyon G(u, v, w)">
      <p>Alt sınır \(u\), üst sınır \(v\) ve integrandın içindeki parametre \(w\) olmak üzere üç ayrı değişkenli bir yardımcı fonksiyon tanımlayalım:</p>
      \[ G(u, v, w) := \int_u^v f(x, w)\,dx. \]
      <p>Bu sayede \(F(y)\) basitçe bir bileşke fonksiyon olur: \(F(y) = G\bigl(\alpha(y),\, \beta(y),\, y\bigr)\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı \(y\) harfi üç farklı yerde geçtiği için kafamızın karışmasını önledik. Her yeri ayrı bir harfle (\(u, v, w\)) etiketleyip kısmi türevleri tek tek alacağız.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Üç Kısmi Türevi (HDI + Satz 3.1 — sonlu aralıkta parametre integrali: F(x) = ∫_a^b f(x,t) dt sürekli ve ∂F/∂xₖ = ∫_a^b ∂f/∂xₖ dt) Hesapla">
      <ul>
        <li><strong>Üst sınıra (\(v\)) göre:</strong> <span class="de-term" data-tr="Hauptsatz der Differential- und Integralrechnung — üst sınıra göre türev integrandı verir.">HDI</span> gereği \(\frac{\partial G}{\partial v}(u, v, w) = f(v, w)\).</li>
        <li><strong>Alt sınıra (\(u\)) göre:</strong> İntegralin sınırlarını ters çevirdiğimizde öne eksi işareti gelir: \(\int_u^v = -\int_v^u\). HDI ile \(\frac{\partial G}{\partial u}(u, v, w) = -f(u, w)\).</li>
        <li><strong>İç parametreye (\(w\)) göre:</strong> \(u\) ve \(v\) sabit tutulduğundan Satz 3.1 (ve Bem 3.2) doğrudan uygulanır: \(\frac{\partial G}{\partial w}(u, v, w) = \int_u^v \frac{\partial f}{\partial w}(x, w)\,dx\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç kısmi türev de ayrı ayrı yalnızca tek bir kural gerektiriyor: ikisi 1D analizden HDI, biri de az önce ispatladığımız Satz 3.1 (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\))!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Çok Değişkenli Zincir Kuralını Birleştir">
      <p>Satz 1.2 (Kettenregel) gereği \(u = \alpha(y)\), \(v = \beta(y)\), \(w = y\) yerine koyarak çarpıp toplarız:</p>
      \[ \begin{aligned} F'(y) &= \frac{\partial G}{\partial u}\cdot \alpha'(y) + \frac{\partial G}{\partial v}\cdot \beta'(y) + \frac{\partial G}{\partial w}\cdot \frac{dw}{dy} \\ &= -f\bigl(\alpha(y), y\bigr)\,\alpha'(y) + f\bigl(\beta(y), y\bigr)\,\beta'(y) + \int_{\alpha(y)}^{\beta(y)} \frac{\partial f}{\partial y}(x, y)\,dx \cdot 1. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç bileşeni topladığımızda Satz 3.3 (Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\)) formülü eksiksiz ortaya çıktı. Alt sınır teriminin önündeki eksi işaretinin kaynağı doğrudan \(\int_u^v = -\int_v^u\) ters çevirmesidir!</div>
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">Klausur Tuzağı: Leibniz Kuralındaki İki Ölümcül Hata!</div>
    <ol>
      <li><strong>Alt sınırın eksi işaretini ve iç türevleri unutmak:</strong> \(F(y) = \int_{y}^{y^2} f(x, y)\,dx\) türevinde sınır terimleri \(+f(y^2, y)\cdot \mathbf{2y} - f(y, y)\cdot \mathbf{1}\) şeklindedir. Hem alt sınırdaki <strong>eksi işaretini</strong> hem de zincir kuralından gelen \(\beta'(y)\) ve \(\alpha'(y)\) çarpanlarını mutlaka yaz!</li>
      <li><strong>İçerideki \(x\) yerine sınırı yazarken \(y\)'ye dokunmak:</strong> \(f(\beta(y), y)\) yazarken yalnızca <em>integrasyon değişkeni</em> \(x\) yerine \(\beta(y)\) koyulur; parametre \(y\) olduğu gibi kalır!</li>
    </ol>
  </div>
</div>

<!-- 3. KAP 3.2: UNEIGENTLICHE PARAMETERINTEGRALE -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Genelleştirilmiş Parametre İntegralleri &amp; Majorant Kriteri (Kap. 3.2)</div>
    </div>
    <span class="slide-badge">Skript S. 22–24 • Bsp 3.4 – 3.8</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>İntegral aralığı \([a, \infty)\) gibi <strong>sonsuz</strong> (veya ucunda tekillik bulunan) bir aralık olduğunda, yani bir <span class="de-term" data-tr="Genelleştirilmiş (has olmayan) parametre integrali — sınırlarından en az biri ±∞ olan veya sınırda tekillik barındıran parametre integrali.">uneigentliches Parameterintegral</span> \(F(x) = \int_a^\infty f(x, t)\,dt\) ile karşılaştığımızda, Satz 3.1'in (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) büyüsü tek başına <strong>yetmez</strong>! Her \(x\) için integral yakınsasa ve \(f(x, t)\) kusursuz derecede sürekli olsa bile \(F(x)\) aniden <em>sıçrama</em> yapabilir. Bunu engellemek için tüm \(x\) değerlerini aynı anda tepeden bastıran, \(x\)'ten bağımsız ve alanı sonlu bir "çatı fonksiyonu" (<span class="de-term" data-tr="Majorant (üst baskılayan fonksiyon) — tüm parametreler için |f(x,t)| ≤ g(t) sağlayan ve integrali sonlu olan x'ten bağımsız fonksiyon g(t).">Majorante</span>) kurarız!</p>
  </div>

  <h3>Beispiel 3.4 — Neden Süreklilik Bozulabilir? (Dirichlet İntegrali, Skript S. 23)</h3>
  <p>\(f : \mathbb{R} \times [0, \infty) \to \mathbb{R}\) fonksiyonunu şöyle tanımlayalım:</p>
  \[ f(x, t) = \begin{cases} \dfrac{\sin(tx)}{t}, & t \neq 0 \\ x, & t = 0 \end{cases} \]
  <p>Önce sürekliliği kontrol edelim: \(\lim_{u \to 0} \frac{\sin u}{u} = 1\) olduğundan, \(t \to 0\) iken \(\frac{\sin(tx)}{t} = x \cdot \frac{\sin(tx)}{tx} \to x \cdot 1 = x = f(x, 0)\). Yani \(f\), tüm \(\mathbb{R} \times [0, \infty)\) üzerinde <strong>tamamen süreklidir</strong>! Şimdi \(F(x) := \int_0^\infty f(x, t)\,dt\) değerini bilinen Dirichlet integrali \(\int_{-\infty}^{\infty} \frac{\sin u}{u}\,du = \pi\) (çift fonksiyon olduğundan \(\int_0^\infty \frac{\sin u}{u}\,du = \frac{\pi}{2}\)) yardımıyla hesaplayalım:</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Durum 1: x &gt; 0 İçin Değişken Değiştirme (Substitution)">
      <p>\(u = t x\) dönüşümü yapalım. \(x > 0\) sabit olduğu için \(du = x\,dt \implies dt = \frac{du}{x}\) ve \(t = \frac{u}{x}\) olur. Sınırlar: \(t = 0 \implies u = 0\); \(t \to +\infty\) ve \(x > 0 \implies u \to +\infty\).</p>
      \[ F(x) = \int_0^\infty \frac{\sin(tx)}{t}\,dt = \int_0^\infty \frac{\sin u}{u / x}\cdot \frac{du}{x} = \int_0^\infty \frac{\sin u}{u}\,du = \frac{\pi}{2}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydaki \(x\) ile \(du/x\) içindeki \(1/x\) birbirini tam olarak götürdü; sonuç pozitif \(x\)'in büyüklüğünden bağımsız olarak sabit \(+\frac{\pi}{2}\) çıktı!</div>
    </div>
    <div class="step-item" data-step-title="Durum 2: x = 0 İçin Doğrudan Değer">
      <p>\(x = 0\) koyduğumuzda her \(t \ge 0\) için \(f(0, t) = 0\) olur:</p>
      \[ F(0) = \int_0^\infty 0\,dt = 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x = 0\) özel bir sınırdır; \(u = tx\) dönüşümü \(x = 0\)'da yapılamadığı için ayrı hesapladık.</div>
    </div>
    <div class="step-item" data-step-title="Durum 3: x &lt; 0 İçin Sinüsün Tekliği">
      <p>\(x < 0\) iken \(x = -|x|\) yazalım (burada \(|x| > 0\)). Sinüs tek fonksiyon olduğundan \(\sin(-t|x|) = -\sin(t|x|)\) elde edilir:</p>
      \[ F(x) = \int_0^\infty \frac{\sin(-t|x|)}{t}\,dt = -\int_0^\infty \frac{\sin(t|x|)}{t}\,dt = -\frac{\pi}{2}. \]
      <p>Tüm sonuçları birleştirirsek:</p>
      \[ F(x) = \int_0^\infty f(x, t)\,dt = \begin{cases} \dfrac{\pi}{2}, & x > 0 \\ 0, & x = 0 \\ -\dfrac{\pi}{2}, & x < 0 \end{cases} = \frac{\pi}{2}\operatorname{sgn}(x). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegrand \(f(x,t)\) kusursuz sürekli olmasına rağmen \(F(x)\) fonksiyonu \(x = 0\)'da \(-\frac{\pi}{2}\)'den \(+\frac{\pi}{2}\)'ye sıçrayarak <strong>süreksiz</strong> çıktı! Sebebi: \(\int_0^\infty \frac{|\sin(tx)|}{t}\,dt = \infty\) (mutlak yakınsak değil) ve \(x \to 0\) iken ilk dalga boyu \(t = \frac{\pi}{|x|} \to \infty\)'a kaçtığından yakınsama düzgün (<span class="de-term" data-tr="Düzgün yakınsama — kuyruk hatasının x'ten bağımsız olarak aynı anda sıfıra gitmesi.">gleichmäßig</span>) değildir!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 680 185" width="680" height="185" role="img" aria-label="Beispiel 3.4: F(x) = (pi/2) sgn(x) sıçrama grafiği">
      <defs>
        <marker id="arrB34" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Left: F(x) jump -->
      <text x="175" y="20" text-anchor="middle" fill="var(--rwth-blue)" font-size="12.5" font-weight="800">F(x) = ∫₀^∞ sin(tx)/t dt (x = 0'da sıçrama!)</text>
      <line x1="40" y1="100" x2="310" y2="100" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#arrB34)" />
      <line x1="175" y1="170" x2="175" y2="32" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#arrB34)" />
      <text x="316" y="104" fill="var(--text-muted)" font-size="12" font-weight="700">x</text>
      <!-- Negative branch -->
      <line x1="48" y1="145" x2="170" y2="145" stroke="var(--accent-red)" stroke-width="3" />
      <circle cx="175" cy="145" r="4.5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.2" />
      <!-- Origin dot -->
      <circle cx="175" cy="100" r="5" fill="var(--accent-amber)" />
      <!-- Positive branch -->
      <line x1="180" y1="55" x2="302" y2="55" stroke="var(--accent-cyan)" stroke-width="3" />
      <circle cx="175" cy="55" r="4.5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <text x="164" y="59" text-anchor="end" fill="var(--accent-cyan)" font-size="11.5" font-weight="800">+π/2</text>
      <text x="164" y="149" text-anchor="end" fill="var(--accent-red)" font-size="11.5" font-weight="800">−π/2</text>
      <text x="184" y="94" fill="var(--accent-amber)" font-size="11" font-weight="800">F(0)=0</text>

      <!-- Divider -->
      <line x1="345" y1="15" x2="345" y2="172" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Right: Majorant idea -->
      <text x="515" y="20" text-anchor="middle" fill="var(--accent-green)" font-size="12.5" font-weight="800">Satz 3.5 Çözümü: x'ten Bağımsız Çatı g(t)</text>
      <line x1="370" y1="148" x2="655" y2="148" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#arrB34)" />
      <line x1="390" y1="165" x2="390" y2="34" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#arrB34)" />
      <text x="660" y="152" fill="var(--text-muted)" font-size="12" font-weight="700">t</text>
      <!-- Majorant g(t) -->
      <path d="M 390 46 C 435 58, 495 110, 645 142" fill="none" stroke="var(--accent-green)" stroke-width="2.8" />
      <path d="M 390 46 C 435 58, 495 110, 645 142 L 645 148 L 390 148 Z" fill="var(--accent-green-bg)" />
      <!-- |f(x,t)| curves under g(t) -->
      <path d="M 390 74 C 440 82, 500 124, 645 145" fill="none" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="5,3" />
      <path d="M 390 96 C 430 112, 480 135, 645 146" fill="none" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="3,3" />
      <text x="510" y="72" fill="var(--accent-green)" font-size="12" font-weight="800">g(t) (∫ g dt &lt; ∞)</text>
      <text x="510" y="114" fill="var(--rwth-blue)" font-size="11.5" font-weight="700">|f(x, t)| ≤ g(t) ∀x ∈ U</text>
    </svg>
    <div class="diagram-caption">Solda: Beispiel 3.4'te (Dirichlet integrali karşı-örneği: \(\int_0^\infty \frac{\sin(tx)}{t}\,dt = \frac{\pi}{2}\operatorname{sgn}(x)\) (\(x=0\)'da süreksiz)) düzgün yakınsama olmadığından \(F(x)\) sıçrama yapar. Sağda: Satz 3.5'in (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) \(x\)'ten bağımsız sonlu alanlı majorant çatısı \(g(t)\).</div>
  </div>

  <div class="formula-card">
    <h4>Satz 3.5 — Genelleştirilmiş İntegraller İçin Majorant Kriteri (Majorantenkriterium)</h4>
    <p>\(U \subset \mathbb{R}^n\) açık, \(-\infty \le a < b \le \infty\) ve \(f : U \times (a, b) \to \mathbb{R}\) sürekli olsun.</p>
    <ol>
      <li><strong>Süreklilik:</strong> Eğer genelleştirilmiş anlamda integrallenebilir bir \(g : (a, b) \to \mathbb{R}\) fonksiyonu varsa ve tüm \((\mathbf{x}, t) \in U \times (a, b)\) için
        \[ |f(\mathbf{x}, t)| \le g(t) \qquad \text{ve} \qquad \int_a^b g(t)\,dt < \infty \]
        sağlanıyorsa, \(F(\mathbf{x}) = \int_a^b f(\mathbf{x}, t)\,dt\) fonksiyonu \(U\) üzerinde <strong>süreklidir</strong>.</li>
      <li><strong>Türev–İntegral Yer Değiştirme:</strong> Ayrıca \(f\), \(\mathbf{x} \in U\) değişkenine göre sürekli türevlenebilir ve her \(k = 1, \dots, n\) için
        \[ \left|\frac{\partial f}{\partial x_k}(\mathbf{x}, t)\right| \le G_k(t) \qquad \text{ve} \qquad \int_a^b G_k(t)\,dt < \infty \]
        koşulunu sağlayan \(G_k\) fonksiyonları varsa (Skript S. 23'te \([a, \infty)\) özel durumuyla verilmiştir; genel \((a,b)\) için de aynen geçerlidir), \(F\) fonksiyonu \(U\)'da sürekli türevlenebilirdir ve
        \[ \frac{\partial F}{\partial x_k}(\mathbf{x}) = \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt. \]
      </li>
    </ol>
  </div>

  <div class="callout warn">
    <div class="callout-title">Altın Yerelleştirme İlkesi (Lokale Majorante, Skript S. 24)</div>
    <p>Çoğu zaman tüm \(U\) kümesi boyunca tek bir \(g(t)\) majorantı bulmak <strong>imkânsızdır</strong> (örneğin Gamma ve Laplace dönüşümlerinde \(x \to 0^+\) yaklaşırken üs kötüleşir). Ama <strong>süreklilik ve türevlenebilirlik yerel (noktasal) özelliklerdir!</strong> Bu yüzden her \(x_0 \in U\) noktası için yalnızca \(x_0\)'ı kapsayan küçük bir açık komşuluk \(V(x_0) \subset U\) üzerinde çalışan bir majorant bulmak tüm \(U\)'yu kanıtlamak için %100 yeterlidir!</p>
  </div>

  <h3>Üç Büyük Uygulama (Skript S. 23–24: Bsp 3.6, Bsp 3.7, Bsp 3.8)</h3>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Beispiel 3.6 — Fourier-Transformation \(\hat{f}(\xi)\)</h4>
      \[ \hat{f}(\xi) = \frac{1}{\sqrt{2\pi}} \int_{\mathbb{R}} f(x)\,e^{-i\xi x}\,dx \]
      <p><strong>Süreklilik &amp; Sınırlılık:</strong> \(f : \mathbb{R} \to \mathbb{C}\) mutlak integrallenebilir (\(\int_{\mathbb{R}} |f(x)|\,dx < \infty\)) olsun. Euler formülüyle \(|e^{-i\xi x}| = |\cos(\xi x) - i\sin(\xi x)| = \sqrt{\cos^2(\xi x) + \sin^2(\xi x)} = 1\) olduğundan:</p>
      \[ \left|f(x)\,e^{-i\xi x}\right| = |f(x)| =: g(x) \quad (\xi\text{'den bağımsız!}) \]
      <p>Satz 3.5 (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) gereği \(\hat{f} : \mathbb{R} \to \mathbb{C}\) süreklidir ve \(|\hat{f}(\xi)| \le \frac{1}{\sqrt{2\pi}}\int_{\mathbb{R}} |f(x)|\,dx\) ile sınırlıdır.</p>
      <p><strong>Türevlenebilirlik:</strong> \(k \in \mathbb{N}\) ve her \(0 \le \ell \le k\) için \(x \mapsto x^\ell f(x)\) mutlak integrallenebilirse, \(\xi\)'ye göre \(\ell\). kısmi türev \((-ix)^\ell f(x) e^{-i\xi x}\) için majorant \(G_\ell(x) = |x^\ell f(x)|\) olur. Dolayısıyla \(\hat{f} \in C^k(\mathbb{R})\) ve \(\hat{f}^{(\ell)}(\xi)\), \(x \mapsto (-ix)^\ell f(x)\) fonksiyonunun Fourier dönüşümüdür!</p>
    </div>

    <div class="formula-card">
      <h4>Beispiel 3.7 — Gamma-Funktion \(\Gamma(x)\) &amp; \(\Gamma'(x)\)</h4>
      \[ \Gamma(x) := \int_0^\infty e^{-y}\,y^{x-1}\,dy \qquad (x \in (0, \infty)) \]
      <p><strong>Yerel Majorant Stratejisi:</strong> Sabit \(x_0 > 0\) için \(V(x_0) = (a_0, b_0)\) komşuluğunu \(0 < a_0 < x_0 < b_0\) olacak şekilde seçelim. İntegrali \(y = 1\)'den ikiye bölelim:</p>
      <ul>
        <li>\(y \in (0, 1]\) iken \(y \le 1\) olduğu için üs küçüldükçe değer büyür: \(e^{-y} y^{x-1} \le y^{a_0 - 1}\) ve \(\int_0^1 y^{a_0 - 1}\,dy = \frac{1}{a_0} < \infty\).</li>
        <li>\(y \in [1, \infty)\) iken \(y \ge 1\) olduğu için üs büyüdükçe değer büyür: \(e^{-y} y^{x-1} \le e^{-y} y^{b_0 - 1}\) (üstel azalma her kuvveti yener \(\implies\) sonlu!).</li>
      </ul>
      <p><strong>Türev:</strong> \(y^{x-1} = e^{(x-1)\ln y}\) olduğundan \(\frac{\partial}{\partial x}(e^{-y}y^{x-1}) = e^{-y}y^{x-1}\ln y\). Aynı \((a_0, b_0)\) komşuluğunda \(|\ln y|\) hem \(y \to 0^+\)'da (ör. \(y^{a_0/2}|\ln y|\) sınırlı olduğundan \(C_1 y^{a_0/2 - 1}\) ile) hem \(y \to \infty\)'da (\(|\ln y| \le y\) ile \(e^{-y}y^{b_0}\) ile) integrallenebilir majorantla sınırlanır. Satz 3.5 (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) ile \(\Gamma \in C^1(0, \infty)\) ve:</p>
      \[ \Gamma'(x) = \int_0^\infty e^{-y}\,y^{x-1}\ln y\,dy. \]
    </div>
  </div>

  <h4>Beispiel 3.8 — Laplace-Transformation \(\mathcal{L}f(x)\) ve Yerel Majorant Kurulumu (Skript S. 24)</h4>
  <p>\(f : [0, \infty) \to \mathbb{R}\) sürekli ve \(t \to \infty\) için <strong>en fazla polinom büyümesine</strong> (<span class="de-term" data-tr="En fazla polinom büyümesi — |f(t)| ≤ C(1 + t^m) eşitsizliğini sağlayan bir C >0 ve m ≥ 0 bulunması.">höchstens polynomiales Wachstum</span>) sahip olsun. O hâlde gerçel Laplace dönüşümü:</p>
  <div class="formula-card">
    \[ F(x) = (\mathcal{L}f)(x) = \int_0^\infty f(t)\,e^{-xt}\,dt \qquad (x \in (0, \infty)) \]
    <p>iyi tanımlıdır, \((0, \infty)\) üzerinde sonsuz kez türevlenebilir (\(C^\infty\)) ve her \(k \in \mathbb{N}_0\) için:</p>
    \[ F^{(k)}(x) = \int_0^\infty (-t)^k f(t)\,e^{-xt}\,dt, \qquad \text{yani} \qquad \frac{d^k}{dx^k}(\mathcal{L}f)(x) = \mathcal{L}\bigl((-t)^k f(t)\bigr)(x). \]
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Neden Tüm (0, ∞) İçin Tek Bir Majorant Yoktur?">
      <p>Örneğin \(f(t) = 1\) (sabit polinom!) alalım. Herhangi bir sabit \(t \ge 0\) için \(\sup_{x > 0} |1 \cdot e^{-xt}| = 1\) olur. Oysa \(g(t) = 1\) fonksiyonunun \([0, \infty)\) üzerindeki integrali \(\int_0^\infty 1\,dt = \infty\) ıraksar! Bu yüzden \(x\)'i sıfırdan uzak tutacak <strong>yerel bir açık komşuluk</strong> seçmeliyiz.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Global majorantın neden başarısız olduğunu somut \(f(t)=1\) örneğiyle gördük; şimdi yerelleştirme hilesini kuracağız.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Keyfi x₀ &gt; 0 İçin Yerel Komşuluk V(x₀) = (x₀/2, ∞) Seç">
      <p>Keyfi bir \(x_0 \in (0, \infty)\) noktasını sabitleyelim ve etrafında şu açık aralığı tanımlayalım:</p>
      \[ V(x_0) := \left(\frac{x_0}{2},\, \infty\right) \subset (0, \infty). \]
      <p>Bu komşuluktaki her \(x \in V(x_0)\) için \(x > \frac{x_0}{2}\) geçerlidir. Her \(t \ge 0\) için her iki tarafı \(-t \le 0\) ile çarparsak eşitsizlik yön değiştirir: \(-xt \le -\frac{1}{2}x_0 t\). Üstel fonksiyon artan olduğundan:</p>
      \[ \left|f(t)\,e^{-xt}\right| = |f(t)|\,e^{-xt} \le |f(t)|\,\exp\left(-\frac{1}{2}x_0 t\right) \qquad \forall x \in V(x_0),\; \forall t \ge 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x\) değişkenini eşitsizlikten tamamen attık ve yerine sabit \(x_0/2\) koyduk! Artık sağ taraf yalnızca \(t\)'ye bağlı.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Üssü İkiye Bölme Hilesi — g(t) = c · exp(−x₀t / 4)">
      <p>Sağ taraftaki \(-\frac{1}{2}x_0 t\) üssünü iki eşit parçaya ayıralım: \(-\frac{1}{2}x_0 t = -\frac{1}{4}x_0 t - \frac{1}{4}x_0 t\). Yani:</p>
      \[ |f(t)|\,\exp\left(-\frac{1}{2}x_0 t\right) = \underbrace{\left(|f(t)|\,\exp\left(-\frac{1}{4}x_0 t\right)\right)}_{\text{polinom} \times \text{üstel sönüm} \;\le\; c} \cdot \exp\left(-\frac{1}{4}x_0 t\right). \]
      <p>Her \(a > 0\) ve her \(m \ge 0\) için \(t \mapsto t^m e^{-at}\) fonksiyonu \([0, \infty)\)'da sınırlıdır (süreklidir ve \(t \to \infty\) iken \(0\)'a gider). \(f(t)\) en fazla polinom büyümesine sahip olduğundan ve \(a = \frac{1}{4}x_0 > 0\) olduğundan, tüm \(t \ge 0\) için \(|f(t)| \exp\left(-\frac{1}{4}x_0 t\right) \le c\) sağlayan bir \(c > 0\) sabiti vardır! Böylece:</p>
      \[ \left|f(t)\,e^{-xt}\right| \le c\,\exp\left(-\frac{1}{4}x_0 t\right) =: g(t) \qquad \forall x \in V(x_0). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstel sönümün yarısını (\(-\frac{1}{4}x_0 t\)) \(f(t)\)'nin polinom büyümesini yutup sabit \(c\)'ye indirmek için harcadık; diğer yarısını (\(-\frac{1}{4}x_0 t\)) ise \(g(t)\)'nin integrallenebilir kalması için sakladık!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: g(t)'nin İntegrallenebilirliği ve Sonuç (k = 0 ile Genel k)">
      <p>\(g(t)\) fonksiyonunun \([0, \infty)\) üzerindeki integralini doğrudan hesaplayalım (\(x_0 > 0\)):</p>
      \[ \int_0^\infty g(t)\,dt = c \int_0^\infty e^{-\frac{1}{4}x_0 t}\,dt = c \left[-\frac{4}{x_0} e^{-\frac{1}{4}x_0 t}\right]_{t=0}^{t \to \infty} = c\left(0 - \left(-\frac{4}{x_0}\right)\right) = \frac{4c}{x_0} < \infty. \]
      <p>Satz 3.5 (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) gereği \(F = \mathcal{L}f\), \(V(x_0)\) üzerinde süreklidir. \(x_0 \in (0, \infty)\) tamamen keyfi seçildiğinden \(F\), tüm \(U = (0, \infty)\) üzerinde süreklidir! Benzer argüman her \(k \in \mathbb{N}\) için de işler: \(\frac{\partial^k}{\partial x^k}(f(t)e^{-xt}) = (-t)^k f(t) e^{-xt}\) ifadesinde \((-t)^k f(t)\) hâlâ en fazla polinom büyümesine sahip olduğundan, aynı yarıya bölme hilesi \(G_k(t) = c_k \exp(-\frac{1}{4}x_0 t)\) majorantını verir \(\implies F \in C^\infty(0, \infty)\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(g(t)\)'nin integrali sonlu \(\frac{4c}{x_0}\) çıktığı için Satz 3.5'in (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) tüm şartları tamamlandı. Sınavda bir Laplace veya üstel-sönümlü integralin sürekliliği/türevlenebilirliği sorulduğunda bu "üssü ikiye bölme" taktiği en güvenilir silahtır.</div>
    </div>
  </div>
</div>

<!-- 4. REZEPT + 1-TO-1 PRACTICE CARDS -->
<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 1 (Kap. 3.1): Değişken Sınırlı Parametre İntegralinin Türevi (Leibnizregel) — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> \(F(y) = \int_{\alpha(y)}^{\beta(y)} f(x, y)\,dx\) biçiminde, hem integrandı hem de en az bir sınırı \(y\)'ye bağlı bir fonksiyonun türevi \(F'(y)\) veya belirli bir \(y_0\)'daki \(F'(y_0)\) değeri sorulur.</p>
  <ol>
    <li><strong>Bileşenleri Listele:</strong> \(\alpha(y)\), \(\beta(y)\) sınırlarını ve bunların türevleri \(\alpha'(y)\), \(\beta'(y)\)'yi ayrı ayrı yaz.</li>
    <li><strong>Kısmi Türevi Al:</strong> \(x\)'i sabit tutup \(\frac{\partial f}{\partial y}(x, y)\)'yi hesapla.</li>
    <li><strong>Leibniz Şablonuna Yerleştir:</strong> \(F'(y) = \int_{\alpha(y)}^{\beta(y)} \frac{\partial f}{\partial y}(x, y)\,dx + f(\beta(y), y)\beta'(y) - f(\alpha(y), y)\alpha'(y)\).</li>
    <li><strong>Nokta Değeri Kontrolü:</strong> Belirli bir \(y_0\) sorulduysa (ör. \(\alpha(y_0) = \beta(y_0)\) ise), integrali boşuna hesaplamadan önce sınırları koy — integral sıfırlanabilir!</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik 3.1 — Leibniz Kuralı ile Değişken Sınırlı İntegral Türevi</div>
    <span class="badge purple">1'e 1 Uygulama • Kap. 3.1</span>
  </div>
  <p>\(y > 0\) için \(F(y) := \int_{y}^{y^2} e^{-xy}\,dx\) fonksiyonu veriliyor.</p>
  <p><strong>a)</strong> Satz 3.3 (Leibnizregel) kullanarak \(F'(y)\)'nin integral içeren ifadesini yazınız ve \(F'(1)\) değerini hesaplayınız.<br>
  <strong>b)</strong> <em>El ile sağlama (Plausibilitätsprüfung):</em> \(F(y)\) integralini doğrudan \(x\)'e göre hesaplayıp ardından türevini alarak \(F'(1)\) sonucunuzu doğrulayınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Alt sınır \(\alpha(y) = y\) (\(\alpha'(y) = 1\)), üst sınır \(\beta(y) = y^2\) (\(\beta'(y) = 2y\)) ve integrand \(f(x, y) = e^{-xy}\) olarak belirlenir.</div>
  <div class="hint-panel" data-hint-panel="2">\(\frac{\partial f}{\partial y}(x, y) = -x e^{-xy}\) olur. Leibniz formülünde \(f(\beta(y), y) = e^{-y^2 \cdot y} = e^{-y^3}\) ve \(f(\alpha(y), y) = e^{-y \cdot y} = e^{-y^2}\) yazılır.</div>
  <div class="hint-panel" data-hint-panel="3">\(y = 1\) konulduğunda \(\alpha(1) = 1\) ve \(\beta(1) = 1\) olduğu için integral terimi \(\int_1^1 (\dots)\,dx = 0\) olur! Sadece sınır terimleri kalır: \(F'(1) = \frac{1}{e}\).</div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>a) Leibniz Kuralı (Satz 3.3 — Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\)):</strong></p>
      <p>1. Sınırlar ve türevleri: \(\alpha(y) = y \implies \alpha'(y) = 1\); \(\beta(y) = y^2 \implies \beta'(y) = 2y\).</p>
      <p>2. İntegrandın \(y\)'ye göre kısmi türevi (\(x\) sabit): \(\frac{\partial}{\partial y}\bigl(e^{-xy}\bigr) = -x e^{-xy}\).</p>
      <p>3. Sınır değerleri: \(f(\beta(y), y) = e^{-(y^2)y} = e^{-y^3}\) ve \(f(\alpha(y), y) = e^{-(y)y} = e^{-y^2}\).</p>
      <p>4. Satz 3.3 (Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\)) formülüne yerleştirelim:</p>
      \[ F'(y) = \int_{y}^{y^2} \bigl(-x e^{-xy}\bigr)\,dx + e^{-y^3}\cdot (2y) - e^{-y^2}\cdot 1. \]
      <p>5. \(y = 1\) noktasını yerine koyalım. Alt ve üst sınırlar \(\alpha(1) = 1\) ve \(\beta(1) = 1\) eşit olduğundan integral terimi sıfırdır:</p>
      \[ F'(1) = \underbrace{\int_1^1 (-x e^{-x})\,dx}_{=\,0} + 2(1)e^{-1} - 1\cdot e^{-1} = 2e^{-1} - e^{-1} = e^{-1} = \frac{1}{e}. \]
      <p><strong>b) El İle Sağlama (Doğrudan İntegral + Bölüm Türevi):</strong></p>
      <p>\(y > 0\) sabitken \(x\)'e göre integral: \(\int e^{-xy}\,dx = -\frac{1}{y}e^{-xy}\). Sınırları yerine koyalım:</p>
      \[ F(y) = \left[-\frac{1}{y}e^{-xy}\right]_{x=y}^{x=y^2} = -\frac{1}{y}e^{-y^3} - \left(-\frac{1}{y}e^{-y^2}\right) = \frac{e^{-y^2} - e^{-y^3}}{y}. \]
      <p>Bölüm kuralı (\((u/v)' = (u'v - uv')/v^2\)) ile türev alalım:</p>
      \[ F'(y) = \frac{\bigl(-2y e^{-y^2} + 3y^2 e^{-y^3}\bigr)\cdot y - \bigl(e^{-y^2} - e^{-y^3}\bigr)\cdot 1}{y^2} = \frac{(3y^3 + 1)e^{-y^3} - (2y^2 + 1)e^{-y^2}}{y^2}. \]
      <p>\(y = 1\) yazalım: \(F'(1) = \frac{(3+1)e^{-1} - (2+1)e^{-1}}{1^2} = \frac{4e^{-1} - 3e^{-1}}{1} = e^{-1} = \frac{1}{e}\). İki yöntem birebir örtüştü!</p>
    </div>
  </details>
</div>

<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 2 (Kap. 3.2): Genelleştirilmiş Parametre İntegralinde Süreklilik &amp; Türev (Majorantenkriterium) — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> \(F(x) = \int_a^\infty f(x, t)\,dt\) (veya \((a, b)\) üzerinde tekil) bir fonksiyonun bir \(U\) aralığında sürekli / \(C^1\) olduğunu kanıtlaman ve \(F'(x)\)'i yazman istenir.</p>
  <ol>
    <li><strong>İntegrandın Sürekliliğini Yaz:</strong> \(f(x, t)\) ve \(\frac{\partial f}{\partial x}(x, t)\)'nin \(U \times (a, b)\)'de sürekli olduğunu kısaca belirt.</li>
    <li><strong>Global mi, Yerel mi?</strong> Önce tüm \(x \in U\) için \(x\)'ten bağımsız integrallenebilir bir \(g(t)\) var mı bak. Yoksa keyfi \(x_0 \in U\) sabitle ve etrafında \(V(x_0)\) seç (ör. \(U = (0, \infty)\) ise \(V(x_0) = (x_0/2, \infty)\)).</li>
    <li><strong>Türev İçin Ayrı Majorant \(G(t)\) Kur:</strong> \(\left|\frac{\partial f}{\partial x}(x, t)\right| \le G(t)\) eşitsizliğini adım adım ispatla (paydadaki \(+1\) gibi pozitif terimleri atarak büyütebilir veya üssü ikiye bölebilirsin).</li>
    <li><strong>İntegralin Sonlu Olduğunu Göster:</strong> \(\int_a^b G(t)\,dt < \infty\) hesabını açıkça yap ve Satz 3.5'e atıf yaparak \(F \in C^1(U)\) sonucunu bağla.</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik 3.2 — Global Majorant Yetmediğinde Yerel Majorant Kurma</div>
    <span class="badge purple">1'e 1 Uygulama • Kap. 3.2</span>
  </div>
  <p>\(x \in (0, \infty)\) için \(F(x) := \int_0^\infty \frac{e^{-xt}}{1 + t^2}\,dt\) fonksiyonu tanımlanıyor. Satz 3.5 (Majorantenkriterium) kullanarak \(F\)'nin \((0, \infty)\) üzerinde sürekli türevlenebilir olduğunu gösteriniz ve \(F'(x)\) formülünü yazınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Önce \(F\)'nin kendisi için global majorant çalışır: \(x > 0, t \ge 0 \implies e^{-xt} \le 1\), yani \(|f(x,t)| \le \frac{1}{1+t^2}\). Ama türev \(\frac{\partial f}{\partial x} = \frac{-t e^{-xt}}{1+t^2}\) için \(e^{-xt} \le 1\) yaparsan \(\int_0^\infty \frac{t}{1+t^2}\,dt = \infty\) ıraksar!</div>
  <div class="hint-panel" data-hint-panel="2">Türev için yerelleştir: keyfi \(x_0 > 0\) sabitle, \(V(x_0) = (x_0/2, \infty)\) al. Paydada \(1 + t^2 \ge 1\) olduğundan \(\frac{1}{1+t^2} \le 1\), dolayısıyla \(\left|\frac{\partial f}{\partial x}(x,t)\right| \le t\,e^{-\frac{x_0}{2}t} =: G(t)\) yaz!</div>
  <div class="hint-panel" data-hint-panel="3">Kısmi integrasyonla \(\int_0^\infty t\,e^{-at}\,dt = \frac{1}{a^2}\) çıkar; \(a = \frac{x_0}{2}\) ile \(\int_0^\infty G(t)\,dt = \frac{4}{x_0^2} < \infty\).</div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. İntegrand ve Süreklilik:</strong> \(f(x, t) = \frac{e^{-xt}}{1+t^2}\) ve \(\frac{\partial f}{\partial x}(x, t) = \frac{-t e^{-xt}}{1+t^2}\) fonksiyonları \((0, \infty) \times [0, \infty)\) üzerinde süreklidir.</p>
      <p>\(x > 0\) ve \(t \ge 0\) için \(xt \ge 0 \implies 0 < e^{-xt} \le 1\). Dolayısıyla global majorant:</p>
      \[ |f(x, t)| = \frac{e^{-xt}}{1 + t^2} \le \frac{1}{1 + t^2} =: g(t), \qquad \int_0^\infty \frac{1}{1+t^2}\,dt = \bigl[\arctan t\bigr]_0^\infty = \frac{\pi}{2} - 0 = \frac{\pi}{2} < \infty. \]
      <p>Satz 3.5 (1. kısım) gereği \(F\), \((0, \infty)\)'da süreklidir.</p>
      <p><strong>2. Türev İçin Yerel Majorant:</strong> Keyfi \(x_0 \in (0, \infty)\) sabitleyelim ve \(V(x_0) := \left(\frac{x_0}{2}, \infty\right)\) komşuluğunu seçelim. Her \(x \in V(x_0)\) ve \(t \ge 0\) için \(e^{-xt} \le e^{-\frac{x_0}{2}t}\) ve \(1 + t^2 \ge 1\) geçerlidir:</p>
      \[ \left|\frac{\partial f}{\partial x}(x, t)\right| = \frac{t\,e^{-xt}}{1 + t^2} \le t\,e^{-\frac{x_0}{2}t} =: G(t). \]
      <p><strong>3. Majorant İntegralinin Sonluluğu:</strong> \(a := \frac{x_0}{2} > 0\) koyup kısmi integrasyon (\(u = t,\; dv = e^{-at}dt \implies du = dt,\; v = -\frac{1}{a}e^{-at}\)) uygulayalım:</p>
      \[ \int_0^\infty t\,e^{-at}\,dt = \left[-\frac{t}{a}e^{-at}\right]_0^\infty + \frac{1}{a}\int_0^\infty e^{-at}\,dt = 0 + \frac{1}{a}\left[-\frac{1}{a}e^{-at}\right]_0^\infty = \frac{1}{a^2} = \frac{4}{x_0^2} < \infty. \]
      <p><strong>4. Sonuç:</strong> Satz 3.5 (2. kısım) gereği \(F\), \(V(x_0)\)'da \(C^1\)'dir. \(x_0 > 0\) keyfi olduğundan \(F \in C^1(0, \infty)\) ve:</p>
      \[ F'(x) = -\int_0^\infty \frac{t\,e^{-xt}}{1 + t^2}\,dt. \]
      <p><em>El İle Sağlama:</em> \(x\) büyüdükçe \(e^{-xt}\) azalır, yani \(F(x)\) kesin azalan bir fonksiyondur; dolayısıyla \(F'(x) < 0\) çıkması fiziksel/sezgisel olarak tam beklendiği gibidir!</p>
    </div>
  </details>
</div>

<!-- 5. MINI QUIZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">✓ Anlama Kontrolü — Mini Quiz (Kap. 3.1–3.2)</div>
    </div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="2">
    <div class="mq-q">1) \(F(y) = \int_{2y}^{3y} \cos(xy)\,dx\) fonksiyonunun türevi \(F'(y)\) aşağıdakilerden hangisidir?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(\int_{2y}^{3y} (-x\sin(xy))\,dx + \cos(3y^2) - \cos(2y^2)\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\int_{2y}^{3y} (-y\sin(xy))\,dx + 3\cos(3y^2) - 2\cos(2y^2)\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\int_{2y}^{3y} (-x\sin(xy))\,dx + 3\cos(3y^2) - 2\cos(2y^2)\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(\int_{2y}^{3y} (-x\sin(xy))\,dx + 3\cos(3y^2) + 2\cos(2y^2)\)</button>
    <div class="mq-fb" data-fb-correct="Harika! y'ye göre kısmi türev -x sin(xy) olur; üst sınırdan β'(y)=3 ile +3 cos(3y²), alt sınırdan α'(y)=2 ve eksi işareti ile -2 cos(2y²) gelir." data-fb-wrong="Tekrar kontrol et: (1) cos(xy)'nin y'ye göre türevi -x sin(xy)'dir (y sabit değil, x sabit!). (2) Üst sınırda β'(y)=3, alt sınırda -α'(y)=-2 çarpanları mutlaka eklenmelidir."></div>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q">2) Beispiel 3.4'te (Dirichlet Karşı-Örneği) \(f(x, t) = \sin(tx)/t\) (\(f(x,0) = x\)) her yerde sürekli olmasına rağmen \(F(x) = \int_0^\infty f(x,t)\,dt\) neden \(x = 0\)'da süreksizdir?</div>
    <button type="button" class="mq-opt" data-idx="0">A) Çünkü \(f(x,t)\) fonksiyonu \(t = 0\)'da süreksizdir.</button>
    <button type="button" class="mq-opt" data-idx="1">B) Çünkü aralık \([0, \infty)\) sonsuzdur ve \(x = 0\) civarında \(x\)'ten bağımsız integrallenebilir bir majorant \(g(t)\) (düzgün yakınsama) yoktur.</button>
    <button type="button" class="mq-opt" data-idx="2">C) Çünkü integral \(x < 0\) değerleri için ıraksar.</button>
    <button type="button" class="mq-opt" data-idx="3">D) Çünkü Leibniz kuralında alt sınır \(0\)'ın türevi sıfırdır.</button>
    <div class="mq-fb" data-fb-correct="Doğru! f(x,t) t=0'da da süreklidir ve integral her x ∈ ℝ için yakınsar; ama yakınsama x → 0 iken giderek yavaşlar (düzgün değildir) ve integrallenebilir majorant bulunamadığı için süreklilik bozulur." data-fb-wrong="Dikkat: f(x,t), t=0 noktasında da süreklidir ve integral her x için sonludur (±π/2 veya 0). Sorun, sonsuz aralıkta düzgün yakınsamayı garantileyen integrallenebilir bir majorantın olmamasıdır."></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-hm3-k3-param" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   HÖMA 3 — KAPITEL 3.3, 3.4 & 3.5: MEHRFACHINTEGRALE, CAVALIERI & NORMALBEREICHE
   Skript S. 24–30 (Satz 3.9, Bsp 3.10, Def 3.11–3.15, Cavalieri, Bsp 3.16,
                    Def 3.17–3.19, Satz 3.18, Bem 3.20, Bsp 3.21, Bsp 3.22)
   ============================================================================ */
window.SECTIONS['sec-hm3-k3-mehrfach'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 3.3 – 3.5 • Skript S. 24–30</span>
    <span class="hero-tag">Fubini, Cavalieri &amp; Normalbereiche</span>
    <span class="hero-tag">Canlı Lab: Normalbereich Dilimleyici</span>
  </div>
  <h1>Kap. 3.3–3.5 — Çok Katlı İntegraller, Fubini, Cavalieri &amp; Normal Bölgeler</h1>
  <p>Dikdörtgen ve kutu üzerindeki integrallerde sıra değiştirme (Fubini), Poisson denkleminin tekil integrali, Cavalieri dilimleme ilkesi, 2D Tip I / Tip II normal bölgeler ve iki silindirin kesişiminde satır satır \(I = \frac{22}{45}\) hesabı!</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Temel Kavramlar</div>
    </div>
    <span class="badge cyan">Skript S. 24–30</span>
  </div>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>2D / 3D</strong> — <em>Zweidimensional / Dreidimensional</em> (İki / Üç Boyutlu Uzay: \(\mathbb{R}^2, \mathbb{R}^3\))</div>
    <div class="abbr-chip"><strong>R-Integral</strong> — <em>Riemann-Integral</em> (Klasik Riemann İntegrali)</div>
    <div class="abbr-chip"><strong>HDI</strong> — <em>Hauptsatz der Differential- und Integralrechnung</em> (Analizin Temel Teoremi)</div>
    <div class="abbr-chip"><strong>dV</strong> — <em>Volumenelement</em> (3D Hacim Elemanı: \(dV = dx\,dy\,dz\))</div>
    <div class="abbr-chip"><strong>\(\operatorname{vol}(K)\)</strong> — <em>Volumen des Körpers \(K\)</em> (\(K\) cisminin hacmi)</div>
    <div class="abbr-chip"><strong>\(|Q|,\; |D|\)</strong> — <em>Volumen / Flächeninhalt</em> (Kutunun \(n\)-boyutlu hacmi / 2D bölgenin alanı)</div>
  </div>
</div>

<!-- 1. KAP 3.3: QUADER & FUBINI -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Kutular Üzerinde Çok Katlı İntegral &amp; Fubini Teoremi (Kap. 3.3)</div>
    </div>
    <span class="slide-badge">Skript S. 24–26 • Satz 3.9 &amp; Bsp 3.10</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bir somun ekmeğin hacmini bulmak istiyorsun. Ekmeği ister <strong>önce boydan dilimleyip</strong> her dilimin alanını topla, ister <strong>önce enden dilimleyip</strong> o dilimleri topla: ekmek aynı ekmektir, toplam hacim değişmez! Matematikte bir \(n\)-boyutlu kutu (<span class="de-term" data-tr="n-boyutlu dikdörtgenler prizması (kutu): Q = [a₁,b₁] × ... × [aₙ,bₙ].">Quader</span>) üzerinde sürekli bir fonksiyonu tek tek eksenler boyunca art arda integre etmeye (<span class="de-term" data-tr="İterasyonlu (ardışık) integral — değişkenleri tek tek içten dışa doğru integre etme.">iteriertes Integral</span>) izin veren ve <strong>sıranın sonucu değiştirmediğini</strong> garantileyen teorem <strong>Fubini Teoremi</strong>'dir!</p>
  </div>

  <p>\(Q = [a_1, b_1] \times \dots \times [a_n, b_n] \subset \mathbb{R}^n\) bir \(n\)-boyutlu kutu ve \(f : Q \to \mathbb{R}\) sürekli olsun. Önce şu temel varlık sorusunu çözelim: <em>Ardışık integraller gerçekten var mıdır?</em> 2D durumda \(f : [a, b] \times [c, d] \to \mathbb{R}\) sürekli olduğunda, Bemerkung 3.2 (kapalı parametre aralığı \([c,d]\) üzerinde de türev–integral yer değiştirme geçerlidir) gereği iç integral \(F(y) = \int_a^b f(x, y)\,dx\) fonksiyonu \([c, d]\) üzerinde <strong>süreklidir</strong>. Sürekli her fonksiyon Riemann-integrallenebilir olduğundan dış integral \(\int_c^d F(y)\,dy\) kesinlikle vardır! Peki önce \(y\), sonra \(x\) yaparsak aynı sayı mı çıkar?</p>

  <div class="formula-card">
    <h4>Satz 3.9 — Sürekli Fonksiyonlar İçin Fubini Teoremi (Satz von Fubini)</h4>
    <p>\(f : [a, b] \times [c, d] \to \mathbb{R}\) sürekli her fonksiyon için entegrasyon sırası serbestçe değiştirilebilir:</p>
    \[ \int_c^d \left(\int_a^b f(x, y)\,dx\right)dy = \int_a^b \left(\int_c^d f(x, y)\,dy\right)dx. \]
    <p>Aynı kural herhangi bir \(n \ge 2\) boyutunda tüm \(n!\) sıralama için geçerlidir.</p>
  </div>

  <h4>Satz 3.9 İspatı — \(h(\beta, \gamma)\) ve Leibniz Kuralı ile (Skript S. 25)</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: İki Sıranın Farkını Ölçen h(β, γ) Fonksiyonunu Kur">
      <p>Üst sınırları sabit \(b, d\) yerine hareketli \(\beta \in [a, b]\) ve \(\gamma \in [c, d]\) değişkenleri yaparak iki farklı sıranın farkını tanımlayalım:</p>
      \[ h(\beta, \gamma) := \int_a^\beta \left(\int_c^\gamma f(x, y)\,dy\right)dx - \int_c^\gamma \left(\int_a^\beta f(x, y)\,dx\right)dy. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Doğrudan \(h(b, d) = 0\) göstermek zor olduğu için, kutuyu \((a, c)\) köşesinden büyüyen değişken bir dikdörtgen \([a, \beta] \times [c, \gamma]\) olarak düşündük. Eğer \(h\)'nin tüm kısmi türevleri sıfır çıkarsa \(h\) sabit olmak zorundadır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: β'ya Göre Kısmi Türev (HDI + Bemerkung 3.2: kapalı parametre aralığı [c,d] üzerinde de türev–integral yer değiştirme geçerlidir)">
      <p>\(h(\beta, \gamma)\)'nın \(\beta\)'ya göre kısmi türevini iki terime ayrı ayrı alalım:</p>
      <ul>
        <li><strong>Birinci terim:</strong> \(\beta\) yalnızca dış integralin üst sınırıdır. İçteki \(x \mapsto \int_c^\gamma f(x, y)\,dy\) fonksiyonu Bem 3.2 gereği süreklidir; dolayısıyla HDI ile türev doğrudan \(x = \beta\) değerini verir:
          \[ \frac{\partial}{\partial \beta} \int_a^\beta \left(\int_c^\gamma f(x, y)\,dy\right)dx = \int_c^\gamma f(\beta, y)\,dy. \]</li>
        <li><strong>İkinci terim:</strong> İçteki ifadeye \(\Phi(\beta, y) := \int_a^\beta f(x, y)\,dx\) diyelim. HDI gereği \(\frac{\partial \Phi}{\partial \beta}(\beta, y) = f(\beta, y)\) var ve süreklidir. O hâlde Bemerkung 3.2 (veya Satz 3.3 — Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\) — Leibniz kuralı) türevi \(y\)-integralinin içine çekmemize izin verir:
          \[ \frac{\partial}{\partial \beta} \int_c^\gamma \Phi(\beta, y)\,dy = \int_c^\gamma \frac{\partial \Phi}{\partial \beta}(\beta, y)\,dy = \int_c^\gamma f(\beta, y)\,dy. \]</li>
      </ul>
      <p>İki terimi birbirinden çıkaralım:</p>
      \[ \frac{\partial h}{\partial \beta}(\beta, \gamma) = \int_c^\gamma f(\beta, y)\,dy - \int_c^\gamma f(\beta, y)\,dy = 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Birinci terimde HDI dıştan, ikinci terimde HDI içten + Parametre İntegrali kuralı dıştan vurdu ve iki sonuç birebir aynı çıkıp birbirini sıfırladı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: γ'ya Göre Kısmi Türev ve h(a, c) = 0 İle Kapanış">
      <p>Aynı işlemi \(\gamma\)'ya göre yapalım: Birinci terimde \(\gamma\) iç integralin üst sınırı olduğundan Bem 3.2 + HDI ile \(\int_a^\beta f(x, \gamma)\,dx\); ikinci terimde \(\gamma\) dış integralin üst sınırı olduğundan doğrudan HDI ile \(\int_a^\beta f(x, \gamma)\,dx\) gelir:</p>
      \[ \frac{\partial h}{\partial \gamma}(\beta, \gamma) = \int_a^\beta f(x, \gamma)\,dx - \int_a^\beta f(x, \gamma)\,dx = 0. \]
      <p>Dikdörtgen \([a, b] \times [c, d]\) bağlantılı (hatta konveks) olduğundan \(\frac{\partial h}{\partial \beta} = \frac{\partial h}{\partial \gamma} = 0 \implies h(\beta, \gamma) = \operatorname{const}\). Sabiti bulmak için \((\beta, \gamma) = (a, c)\) koyalım:</p>
      \[ h(a, c) = \int_a^a (\dots)\,dx - \int_c^c (\dots)\,dy = 0 - 0 = 0 \implies h(b, d) = 0! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(h(b, d) = 0\) demek, iki farklı sıradaki integralin farkının sıfır, yani birbirine eşit olması demektir. Kap 3.1'de ispatladığımız parametre integrali teoremi, Fubini'nin kalbi oldu!</div>
    </div>
  </div>

  <h3>Beispiel 3.10 — Doğru Sıra Seçmenin Mucizesi (Skript S. 25–26)</h3>
  <p>Şu çift integrali hesaplayalım: \(I = \int_0^{2\pi} \int_0^{2\pi} x \cos(xy)\,dx\,dy\).</p>
  <div class="stepper">
    <div class="step-item" data-step-title="Akıllı Sıra (Önce y, Sonra x) — Adım 1: İç İntegral">
      <p>Fubini (Satz 3.9 — Fubini teoremi: kutu üzerinde sürekli \(f\) için \(\int_c^d\!\left(\int_a^b f\,dx\right)dy = \int_a^b\!\left(\int_c^d f\,dy\right)dx\)) gereği kutu \([0, 2\pi] \times [0, 2\pi]\) üzerinde önce \(y\)'ye göre integre edebiliriz. \(x\) sabitken \(\frac{\partial}{\partial y}\sin(xy) = x\cos(xy)\) olduğundan ilkel fonksiyon hiçbir zahmete girmeden doğrudan \(\sin(xy)\)'dir:</p>
      \[ \int_0^{2\pi} x \cos(xy)\,dy = \Bigl[\sin(xy)\Bigr]_{y=0}^{y=2\pi} = \sin(2\pi x) - \sin(0) = \sin(2\pi x). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x\) katsayısı, \(\cos(xy)\)'nin içindeki \(y\) katsayısı olduğu için zincir kuralının tam tersi otomatik olarak çalıştı — kısmi integrasyona hiç gerek kalmadı!</div>
    </div>
    <div class="step-item" data-step-title="Akıllı Sıra — Adım 2: Dış İntegral ve Yarım Açı Özdeşliği">
      <p>Şimdi sonucu \(x \in [0, 2\pi]\) üzerinden integre edelim (\(\int \sin(ax)\,dx = -\frac{1}{a}\cos(ax)\)):</p>
      \[ I = \int_0^{2\pi} \sin(2\pi x)\,dx = \left[-\frac{\cos(2\pi x)}{2\pi}\right]_{x=0}^{x=2\pi} = -\frac{\cos(4\pi^2)}{2\pi} - \left(-\frac{\cos(0)}{2\pi}\right) = \frac{1 - \cos(4\pi^2)}{2\pi}. \]
      <p>Trigonometrik yarım açı özdeşliği \(1 - \cos(2\theta) = 2\sin^2(\theta)\)'yı \(\theta = 2\pi^2\) için uygularsak:</p>
      \[ I = \frac{2\sin^2(2\pi^2)}{2\pi} = \frac{1}{\pi}\sin^2(2\pi^2). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript S. 25'teki tam kapalı forma ulaştık. \(4\pi^2\) tam sayı katı \(2\pi\) DEĞİLDİR (\(2\pi \approx 6{,}28\) tam sayı değil!), bu yüzden \(\cos(4\pi^2) \neq 1\) — sakın \(0\) yazma!</div>
    </div>
    <div class="step-item" data-step-title="Skript S. 26 Meydan Okuması: Önce x Yapsaydık Ne Olurdu?">
      <p>Önce \(x\)'e göre integre etmek isteseydik, \(x \cos(xy)\) çarpımına kısmi integrasyon (\(u = x,\; dv = \cos(xy)dx\)) yapmamız gerekirdi (\(y > 0\) için):</p>
      \[ \int_0^{2\pi} x\cos(xy)\,dx = \left[\frac{x\sin(xy)}{y}\right]_0^{2\pi} - \int_0^{2\pi} \frac{\sin(xy)}{y}\,dx = \frac{2\pi\sin(2\pi y)}{y} + \frac{\cos(2\pi y) - 1}{y^2}. \]
      <p>Bu karmaşık ifadeyi \(y\)'ye göre integre etmek ilk bakışta korkutucudur; ancak bölüm türevini tanırsan bunun tam olarak \(\frac{d}{dy}\left(\frac{1 - \cos(2\pi y)}{y}\right)\) olduğu görülür (\(y \to 0^+\) limiti \(0\)'dır) ve \([0, 2\pi]\)'de yine \(\frac{1 - \cos(4\pi^2)}{2\pi} = \frac{1}{\pi}\sin^2(2\pi^2)\) çıkar! Ders açık: <strong>Sınavda integral başlamadan önce 5 saniye dur ve hangi değişkenin daha kolay ilkel fonksiyon verdiğine bak!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript S. 26'daki "şimdi önce \(x\)'e göre deneyin" uyarısını eksiksiz çözerek Fubini'nin sınavda neden dakikalar kazandırdığını kanıtladık.</div>
    </div>
  </div>
</div>

<!-- 2. DEF 3.11, LEMMA 3.12, DEF 3.13, BEM 3.14, SATZ 3.15 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Çok Katlı İntegralin Kuralları, Kompakt Taşıyıcı &amp; Poisson Denklemi</div>
    </div>
    <span class="slide-badge">Skript S. 26–27 • Def 3.11 – Satz 3.15</span>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 3.11 — Gösterimler (Notationen)</h4>
      \[ \int_Q f(\mathbf{x})\,d\mathbf{x} := \int_{a_n}^{b_n}\!\left(\cdots \int_{a_1}^{b_1} f(x_1,\dots,x_n)\,dx_1 \cdots\right)dx_n \]
      <p>\(d\mathbf{x}\) yerine \(d^n x\), \(dx_1 \cdots dx_n\) veya \(d(x_1, \dots, x_n)\) de yazılır. 3D fizik ve mühendislikte buna <span class="de-term" data-tr="Hacim integrali — 3 boyutlu bir bölge üzerindeki üç katlı integral.">Volumenintegral</span> denir:</p>
      \[ \iiint_Q f(x, y, z)\,dx\,dy\,dz = \iiint_Q f(x, y, z)\,dV. \]
    </div>

    <div class="formula-card">
      <h4>Lemma 3.12 — Doğrusallık, Monotonluk &amp; Standart Tahmin</h4>
      <p>\(Q\) kutusunda sürekli \(f, g\) ve \(\lambda, \mu \in \mathbb{R}\) için:</p>
      <ul>
        <li><strong>Linearität:</strong> \(\int_Q (\lambda f + \mu g)\,d\mathbf{x} = \lambda\int_Q f\,d\mathbf{x} + \mu\int_Q g\,d\mathbf{x}\).</li>
        <li><strong>Monotonie:</strong> \(f \le g \text{ in } Q \implies \int_Q f\,d\mathbf{x} \le \int_Q g\,d\mathbf{x}\).</li>
        <li><strong>Abschätzung:</strong>
          \[ \left|\int_Q f(\mathbf{x})\,d\mathbf{x}\right| \le |Q| \sup_{\mathbf{x} \in Q} |f(\mathbf{x})|, \]
          burada \(|Q| := (b_1 - a_1)\cdots(b_n - a_n)\), \(Q\)'nun hacmidir.</li>
      </ul>
    </div>
  </div>

  <div class="formula-card">
    <h4>Definition 3.13 &amp; Bemerkung 3.14 — Kompakt Taşıyıcı &amp; Lebesgue İntegrali</h4>
    <p>Sürekli bir \(f : \mathbb{R}^n \to \mathbb{R}\) fonksiyonu için öyle bir \(R > 0\) yarıçapı varsa ki \(|\mathbf{x}| > R\) olan her \(\mathbf{x} \in \mathbb{R}^n\) için \(f(\mathbf{x}) = 0\) oluyorsa, \(f\)'ye <strong>kompakt taşıyıcılı</strong> (<span class="de-term" data-tr="Kompakt taşıyıcı — fonksiyonun belirli bir sonlu kürenin dışında tamamen sıfır olması.">kompakter Träger</span>) denir. Bu durumda tüm uzaydaki integral, dışında \(f = 0\) kalan uygun bir \(Q\) kutusu üzerinden tanımlanır:</p>
    \[ \int_{\mathbb{R}^n} f(\mathbf{x})\,d\mathbf{x} := \int_Q f(\mathbf{x})\,d\mathbf{x}. \]
    <p><em>Bemerkung 3.14:</em> Bu integral kavramını kompakt taşıyıcılı sürekli fonksiyonların limitlerine genişletmenin modern ve kesin matematiksel çerçevesi <span class="de-term" data-tr="Lebesgue integrali — ölçü teorisine dayanan, süreksiz fonksiyonları ve karmaşık kümeleri tutarlı biçimde integre eden genel integral kavramı.">Lebesgue-Integral</span>'dir.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Tip / Bağlam</th></tr>
      </thead>
      <tbody>
        <tr><td>\(Q = [a_1, b_1] \times \dots \times [a_n, b_n]\)</td><td>\(n\)-dimensionaler Quader</td><td>\(n\)-boyutlu kapalı dikdörtgen kutu</td><td>Kompakt altküme (\(\mathbb{R}^n\))</td></tr>
        <tr><td>\(|Q| = \prod_{j=1}^n (b_j - a_j)\)</td><td>Volumen des Quaders</td><td>Kutunun \(n\)-boyutlu hacmi (2D'de alan)</td><td>\(\ge 0\) (gerçel sayı)</td></tr>
        <tr><td>\(\bar{f}\)</td><td>Nullfortsetzung</td><td>\(M\) dışında sıfır olan genişletilmiş fonksiyon</td><td>\(Q \to \mathbb{R}\)</td></tr>
        <tr><td>\(A(z) = |D(z)|\)</td><td>Schnittfläche (Cavalieri)</td><td>\(z\) yüksekliğindeki yatay kesitin 2D alanı</td><td>\(z \in [0, H]\)</td></tr>
        <tr><td>\(\alpha(y), \beta(y)\) / \(\gamma(x), \delta(x)\)</td><td>Randfunktionen (Typ I / II)</td><td>2D normal bölgenin alt/üst sınır fonksiyonları</td><td>\(C^0\) (regulär: \(C^1\))</td></tr>
        <tr><td>\(\varphi(x, y), \psi(x, y)\)</td><td>Boden- / Deckelfläche (3D)</td><td>3D normal bölgenin taban ve tavan yüzeyleri</td><td>\(D \subset \mathbb{R}^2 \to \mathbb{R}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="formula-card">
    <h4>Satz 3.15 — Tekil Parametre İntegrali &amp; Poisson Denklemi (Skript S. 27, ispatsız)</h4>
    <p>Potansiyel teorisinde \(u(\mathbf{x}) = \int_{\mathbb{R}^n} G(\mathbf{x} - \mathbf{y})f(\mathbf{y})\,d\mathbf{y}\) biçiminde \(\mathbf{0}\)'da tekilliğe sahip integraller ortaya çıkar. \(f : \mathbb{R}^3 \to \mathbb{R}\) sürekli türevlenebilir ve kompakt taşıyıcılı olsun. Tekilliği kesip (<span class="de-term" data-tr="Tekilliği kesme — |x| < ε bölgesinde paydanın sıfır olmasını engellemek için |x|_ε := max{|x|, ε} kullanma.">Abschneiden der Singularität</span>) \(|\mathbf{x}|_\varepsilon := \max\{|\mathbf{x}|, \varepsilon\}\) tanımlayalım. O hâlde her \(\mathbf{x} \in \mathbb{R}^3\) için</p>
    \[ u(\mathbf{x}) = \frac{1}{4\pi}\int_{\mathbb{R}^3} \frac{f(\mathbf{y})}{|\mathbf{x} - \mathbf{y}|}\,d\mathbf{y} := \lim_{\varepsilon \searrow 0} \frac{1}{4\pi}\int_{\mathbb{R}^3} \frac{f(\mathbf{y})}{|\mathbf{x} - \mathbf{y}|_\varepsilon}\,d\mathbf{y} \]
    <p>vardır, \(u : \mathbb{R}^3 \to \mathbb{R}\) iki kez sürekli türevlenebilirdir (\(C^2\)) ve <span class="de-term" data-tr="Poisson denklemi — kaynak/yük yoğunluğu f'den skaler potansiyel u'yu veren −Δu = f denklemi.">Poisson-Gleichung</span>'ı sağlar:</p>
    \[ -\Delta u = f \quad \text{in } \mathbb{R}^3, \qquad u(\mathbf{x}) \to 0 \quad (|\mathbf{x}| \to \infty). \]
    <p><em>Sezgi:</em> Her \(\varepsilon > 0\) için \(|\mathbf{x} - \mathbf{y}|_\varepsilon \ge \varepsilon > 0\) olduğundan integrand sürekli ve kompakt taşıyıcılıdır. Elektrostatikte \(f(\mathbf{y}) = \rho(\mathbf{y})/\varepsilon_0\) yük yoğunluğu iken bu formül, sonsuz küçük nokta yüklerin Coulomb potansiyellerinin (\(\frac{1}{4\pi|\mathbf{x}-\mathbf{y}|}\)) toplamından başka bir şey değildir! (Kompakt taşıyıcı şartı sonsuzda yeterli sönümleme koşuluyla da zayıflatılabilir.)</p>
  </div>
</div>

<!-- 3. KAP 3.4: INTEGRATION ÜBER MENGEN & CAVALIERI -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Kümeler Üzerinde İntegral &amp; Cavalieri İlkesi (Kap. 3.4)</div>
    </div>
    <span class="slide-badge">Skript S. 27–28 • Bsp 3.16</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Gerçek dünyadaki şekiller (daire, koni, silindir kesişimi) dikdörtgen kutu değildir! Teoride herhangi bir kapalı ve sınırlı \(M \subset \mathbb{R}^n\) kümesini içine alan dev bir \(Q \supset M\) kutusuna yerleştirip, \(M\)'nin dışında fonksiyonu sıfır yapan <span class="de-term" data-tr="Sıfırla genişletme — f fonksiyonunu M dışında 0 yaparak büyük Q kutusunda tanımlama.">Nullfortsetzung</span> (\(\bar{f}\)) kullanırız. Pratikte ise \(M\)'yi ince dilimlere ayırarak hesaplarız — bunun 3D'deki en zarif hâli <strong>Cavalieri İlkesi</strong>'dir!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Nullfortsetzung (Teorik Tanım, S. 27)</h4>
      \[ \bar{f}(\mathbf{x}) = \begin{cases} f(\mathbf{x}), & \mathbf{x} \in M \\ 0, & \mathbf{x} \in Q \setminus M \end{cases}, \qquad \int_M f(\mathbf{x})\,d\mathbf{x} := \int_Q \bar{f}(\mathbf{x})\,d\mathbf{x}. \]
      <p>Dikkat: \(\bar{f}\) fonksiyonu \(M\)'nin sınırında genellikle süreksizdir; ancak kapalı ve sınırlı \(M\) için Lebesgue teorisi bu integralin iyi tanımlı olduğunu garanti eder.</p>
    </div>

    <div class="formula-card">
      <h4>Prinzip von Cavalieri (Skript S. 28)</h4>
      <p>\(K = \{(x, y, z) \in \mathbb{R}^3 : (x, y) \in D(z),\; 0 \le z \le H\}\) cisminin \(z\) yüksekliğindeki kesit alanı \(A(z) = |D(z)|\) sürekli olsun. Kalınlığı \(h = H/N\) olan \(N\) dilimle:</p>
      \[ \operatorname{vol}(K) \approx h \sum_{k=1}^N A(z_k) \;\; \xrightarrow{h \searrow 0} \;\; \operatorname{vol}(K) = \int_0^H A(z)\,dz. \]
    </div>
  </div>

  <h4>Beispiel 3.16 — Koni Hacmi (\(\operatorname{vol}(K) = \frac{\pi}{3}R^2 H\))</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Koniyi Tepesi Orijine Gelecek Şekilde Yerleştir">
      <p>Taban yarıçapı \(R\) ve yüksekliği \(H\) olan koniyi tepesi \(z = 0\)'da, tabanı \(z = H\)'de olacak biçimde dikleştirelim. \(z \in [0, H]\) yüksekliğindeki yatay kesit bir dairedir. Benzer üçgenlerden bu kesitin yarıçapı yükseklikle doğrusal büyür:</p>
      \[ \frac{r(z)}{z} = \frac{R}{H} \implies r(z) = \frac{z R}{H}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tepesi \(z=0\)'da olunca orantı \(z/H\) doğrudan sade çıktı (tabanı \(z=0\)'da koysaydık \((H-z)/H\) ile de aynı sonuç çıkardı).</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Kesit Alanı A(z) ve Cavalieri İntegrali">
      <p>\(z\) yüksekliğindeki dairenin alanı \(A(z) = \pi \bigl(r(z)\bigr)^2 = \pi \left(\frac{z R}{H}\right)^2 = \frac{\pi R^2}{H^2} z^2\) olur. Cavalieri formülüne koyalım:</p>
      \[ \operatorname{vol}(K) = \int_0^H A(z)\,dz = \frac{\pi R^2}{H^2} \int_0^H z^2\,dz = \frac{\pi R^2}{H^2} \left[\frac{z^3}{3}\right]_0^H = \frac{\pi R^2}{H^2} \cdot \frac{H^3}{3} = \frac{\pi}{3} R^2 H. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sabit çarpan \(\frac{\pi R^2}{H^2}\) integral dışına çıktı; \(H^3/H^2 = H\) sadeleşmesiyle ünlü koni hacim formülü elde edildi. (Sağlama: Birim kontrolü \([R^2 H] = \text{m}^3\) ve koni, aynı tabanlı \(\pi R^2 H\) silindirin tam \(1/3\)'üdür!)</div>
    </div>
  </div>
</div>

<!-- 4. KAP 3.5: NORMALBEREICHE (2D & 3D) -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Normal Bölgeler Üzerinde İntegral — Normalbereiche (Kap. 3.5)</div>
    </div>
    <span class="slide-badge">Skript S. 28–30 • Def 3.17 – Bsp 3.22</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Eğri kenarlı bir 2D bölgeyi integre etmenin sırrı, onu paralel şeritlerle taramaktır! Eğer bölgeyi <strong>yatay şeritlerle</strong> (\(y\) sabitken \(x\), sol eğri \(\alpha(y)\)'den sağ eğri \(\beta(y)\)'ye gider) tarıyorsan buna <strong>Normalbereich Typ I</strong>; <strong>dikey şeritlerle</strong> (\(x\) sabitken \(y\), alt eğri \(\gamma(x)\)'ten üst eğri \(\delta(x)\)'e gider) tarıyorsan buna <strong>Normalbereich Typ II</strong> denir. Dış integralin sınırları <strong>her zaman sabit sayı</strong>, iç integralin sınırları ise <strong>dış değişkenin fonksiyonlarıdır</strong>!</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 720 225" width="720" height="225" role="img" aria-label="2D Normalbereich Typ I (yatay dilim dx dy) ve Typ II (dikey dilim dy dx) karşılaştırması">
      <defs>
        <marker id="arrNb" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- LEFT: TYP I -->
      <text x="175" y="20" text-anchor="middle" fill="var(--rwth-blue)" font-size="13" font-weight="800">Typ I (Yatay Şerit: önce dx, sonra dy)</text>
      <line x1="40" y1="190" x2="325" y2="190" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#arrNb)" />
      <line x1="65" y1="205" x2="65" y2="34" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#arrNb)" />
      <text x="330" y="194" fill="var(--text-muted)" font-size="12" font-weight="700">x</text>
      <text x="54" y="40" fill="var(--text-muted)" font-size="12" font-weight="700">y</text>

      <!-- Region Typ I -->
      <path d="M 115 162 C 138 122, 102 88, 128 56 L 262 56 C 288 94, 244 128, 274 162 Z" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <!-- Horizontal strip -->
      <rect x="115" y="102" width="150" height="14" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.8" />
      <line x1="65" y1="56" x2="128" y2="56" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="65" y1="162" x2="115" y2="162" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="65" y1="109" x2="115" y2="109" stroke="var(--accent-cyan)" stroke-dasharray="3,2" />
      <text x="56" y="60" text-anchor="end" fill="var(--rwth-blue)" font-size="11.5" font-weight="800">d</text>
      <text x="56" y="166" text-anchor="end" fill="var(--rwth-blue)" font-size="11.5" font-weight="800">c</text>
      <text x="56" y="113" text-anchor="end" fill="var(--accent-cyan)" font-size="11.5" font-weight="800">y</text>
      <text x="108" y="95" text-anchor="end" fill="var(--rwth-blue)" font-size="11.5" font-weight="700">x=α(y)</text>
      <text x="275" y="95" fill="var(--rwth-blue)" font-size="11.5" font-weight="700">x=β(y)</text>
      <text x="190" y="113" text-anchor="middle" fill="var(--accent-cyan)" font-size="10.5" font-weight="800">ℓ(y) = β(y)−α(y)</text>
      <text x="180" y="214" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">α(y) ≤ x ≤ β(y), c ≤ y ≤ d</text>

      <!-- Divider -->
      <line x1="358" y1="14" x2="358" y2="215" stroke="var(--border)" stroke-dasharray="5,5" />

      <!-- RIGHT: TYP II -->
      <text x="540" y="20" text-anchor="middle" fill="var(--accent-cyan)" font-size="13" font-weight="800">Typ II (Dikey Şerit: önce dy, sonra dx)</text>
      <line x1="385" y1="190" x2="685" y2="190" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#arrNb)" />
      <line x1="408" y1="205" x2="408" y2="34" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#arrNb)" />
      <text x="692" y="194" fill="var(--text-muted)" font-size="12" font-weight="700">x</text>
      <text x="397" y="40" fill="var(--text-muted)" font-size="12" font-weight="700">y</text>

      <!-- Region Typ II -->
      <path d="M 452 150 C 505 170, 580 124, 638 152 L 638 66 C 580 42, 512 88, 452 62 Z" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <!-- Vertical strip -->
      <rect x="536" y="64" width="14" height="86" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <line x1="452" y1="150" x2="452" y2="190" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="638" y1="152" x2="638" y2="190" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="543" y1="150" x2="543" y2="190" stroke="var(--rwth-blue)" stroke-dasharray="3,2" />
      <text x="452" y="203" text-anchor="middle" fill="var(--accent-cyan)" font-size="11.5" font-weight="800">a</text>
      <text x="638" y="203" text-anchor="middle" fill="var(--accent-cyan)" font-size="11.5" font-weight="800">b</text>
      <text x="543" y="203" text-anchor="middle" fill="var(--rwth-blue)" font-size="11.5" font-weight="800">x</text>
      <text x="556" y="54" fill="var(--accent-cyan)" font-size="11.5" font-weight="700">y = δ(x)</text>
      <text x="556" y="168" fill="var(--accent-cyan)" font-size="11.5" font-weight="700">y = γ(x)</text>
      <text x="542" y="218" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="700">γ(x) ≤ y ≤ δ(x), a ≤ x ≤ b</text>
    </svg>
    <div class="diagram-caption">Definition 3.17: Typ I yatay dilimler (\(\int_c^d\int_{\alpha(y)}^{\beta(y)} f\,dx\,dy\)) ve Typ II dikey dilimler (\(\int_a^b\int_{\gamma(x)}^{\delta(x)} f\,dy\,dx\)).</div>
  </div>

  <div class="formula-card">
    <h4>Definition 3.17 &amp; Satz 3.18 — 2D Normalbereich, İntegral, Alan &amp; Tahmin</h4>
    <ul>
      <li><strong>Typ I:</strong> \(D = \{(x, y) \in \mathbb{R}^2 : \alpha(y) \le x \le \beta(y),\; c \le y \le d\}\) (\(\alpha, \beta \in C^0([c, d])\)):
        \[ \int_D f(x, y)\,dx\,dy = \int_c^d \left(\int_{\alpha(y)}^{\beta(y)} f(x, y)\,dx\right)dy. \]</li>
      <li><strong>Typ II:</strong> \(D = \{(x, y) \in \mathbb{R}^2 : \gamma(x) \le y \le \delta(x),\; a \le x \le b\}\) (\(\gamma, \delta \in C^0([a, b])\)):
        \[ \int_D f(x, y)\,dx\,dy = \int_a^b \left(\int_{\gamma(x)}^{\delta(x)} f(x, y)\,dy\right)dx. \]</li>
      <li><strong>Regulärer Normalbereich:</strong> Sınır fonksiyonları \(\alpha, \beta\) (veya \(\gamma, \delta\)) sürekli türevlenebilir (\(C^1\)) ise normal bölge <strong>regulär</strong> (düzgün) adını alır.</li>
      <li><strong>Alan (\(f \equiv 1\)) ve Tahmin:</strong>
        \[ |D| = \int_c^d \ell(y)\,dy \quad \bigl(\ell(y) = \beta(y) - \alpha(y)\bigr), \qquad \left|\int_D f(x, y)\,dx\,dy\right| \le |D| \sup_{(x,y) \in D} |f(x, y)|. \]</li>
    </ul>
  </div>

  <div class="formula-card">
    <h4>Definition 3.19 &amp; Bemerkung 3.20 — Regulärer Bereich ve Parçalama</h4>
    <p>\(D \subset \mathbb{R}^2\) sınırlı ve kapalı, içi bağlantılı (<span class="de-term" data-tr="Bağlantılı — içindeki herhangi iki nokta bölgenin içinde kalan bir eğriyle birleştirilebilir.">zusammenhängend</span>) ve sınırı sonlu sayıda kapalı düzgün eğriden oluşuyorsa, \(D\)'ye <span class="de-term" data-tr="Regulärer Bereich (düzenli bölge) — sonlu sayıda düzenli normal bölgenin birleşimine ayrılabilen sınırlı kapalı bölge.">regulärer Bereich</span> denir.</p>
    <p>Her düzenli bölge, en fazla sınır eğrileri boyunca çakışan sonlu sayıda düzenli normal bölgenin birleşimi \(D = \bigcup_{j=1}^N D_j\) olarak parçalanabilir ve toplam integral parçalamadan bağımsızdır:</p>
    \[ \int_D f(\mathbf{x})\,d\mathbf{x} = \sum_{j=1}^N \int_{D_j} f(\mathbf{x})\,d\mathbf{x}. \]
  </div>

  <div class="callout warn">
    <div class="callout-title">Beispiel 3.21 (Kreisscheibe) &amp; Skript S. 29 Baskı Hatası Düzeltmesi</div>
    <p>Kapalı birim daire \(D = \{(x, y) \in \mathbb{R}^2 : x^2 + y^2 \le 1\}\) bir Typ I Normalbereich olarak yazılır (\(y \in [-1, 1]\)):</p>
    \[ \alpha(y) = -\sqrt{1 - y^2} \;\le\; x \;\le\; +\sqrt{1 - y^2} = \beta(y). \]
    <p><strong>Nazik Skript S. 29 Düzeltme Notu:</strong> Skript S. 29'da \(\alpha(y) = \sqrt{1-y^2}\) ve \(\beta(y) = -\sqrt{1-y^2}\) şeklinde eksi işareti yanlışlıkla ters yazılmıştır; \(\alpha(y) \le x \le \beta(y)\) olabilmesi için sol/alt sınır \(\alpha(y) = -\sqrt{1-y^2}\), sağ/üst sınır \(\beta(y) = +\sqrt{1-y^2}\) olmalıdır!</p>
    <p><strong>Neden tek başına "regulär" değildir?</strong> \(\beta'(y) = \frac{-y}{\sqrt{1 - y^2}}\) ifadesi \(y = \pm 1\) uç noktalarında paydası sıfır olduğu için sonsuza gider (türevlenebilirlik bozulur). Ama daireyi (örneğin ortadaki kare + 4 kenar şapkası gibi) uygun biçimde sonlu sayıda regulärer Normalbereich'e bölerek \(D\)'nin bir <strong>regulärer Bereich</strong> olduğunu gösterebiliriz!</p>
  </div>

  <!-- LIVE LAB MOUNT -->
  <div id="lab-hm3-normalbereich" class="lab-mount"></div>

  <h3>3D Normalbereiche &amp; Beispiel 3.22 — İki Silindirin Kesişimi (\(I = \frac{22}{45}\), Skript S. 29–30)</h3>
  <p>Üç boyutlu bir normal bölge, 2D bir düzenli \(D \subset \mathbb{R}^2\) tabanı üzerinde sürekli bir alt tavan \(\varphi(x, y)\) ve üst tavan \(\psi(x, y)\) (\(\varphi < \psi\)) arasında sıkışmış cisimdir:</p>
  <div class="formula-card">
    \[ M = \bigl\{(x, y, z) \in \mathbb{R}^3 : \varphi(x, y) \le z \le \psi(x, y),\; (x, y) \in D\bigr\} \]
    \[ \int_M f(x, y, z)\,dx\,dy\,dz = \int_D \left(\int_{\varphi(x, y)}^{\psi(x, y)} f(x, y, z)\,dz\right)dx\,dy. \]
  </div>

  <p><strong>Beispiel 3.22 (Skript S. 30):</strong> İki birim silindir \(Z_1 = \{x^2 + y^2 \le 1\}\) ve \(Z_2 = \{x^2 + z^2 \le 1\}\) ile birinci sekizli (<span class="de-term" data-tr="Birinci oktant — x ≥ 0, y ≥ 0, z ≥ 0 olan uzay bölgesi.">Oktant</span>) \(O = \{x \ge 0,\; y \ge 0,\; z \ge 0\}\) kesişimi \(M = Z_1 \cap Z_2 \cap O\) üzerinde \(f(x, y, z) = x^2 + y^2 + z^2\) integralini sıfır adım atlamadan hesaplayalım!</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: 3D Bölge Sınırlarını Çıkar">
      <p>Kesişimdeki her nokta aynı anda şu koşulları sağlar: \(x, y, z \ge 0\), \(x^2 + y^2 \le 1\) ve \(x^2 + z^2 \le 1\). Dikkat et: hem \(y\) hem \(z\), yalnızca \(x\) cinsinden üstten sınırlanır!</p>
      <ul>
        <li>\(x\) aralığı: \(x \ge 0\) ve \(x^2 \le 1 \implies 0 \le x \le 1\).</li>
        <li>Sabit bir \(x \in [0, 1]\) için \(y\): \(y^2 \le 1 - x^2 \implies 0 \le y \le \sqrt{1 - x^2}\).</li>
        <li>Sabit bir \(x \in [0, 1]\) için \(z\): \(z^2 \le 1 - x^2 \implies 0 \le z \le \sqrt{1 - x^2}\).</li>
      </ul>
      <p>Yazımı temiz tutmak için \(s := \sqrt{1 - x^2}\) kısaltmasını kullanalım (yani \(s^2 = 1 - x^2\)). İntegralimiz:</p>
      \[ I = \int_0^1 \left(\int_0^s \left(\int_0^s (x^2 + y^2 + z^2)\,dz\right)dy\right)dx. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> En dış değişken olarak \(x\)'i seçmek harika bir hamledir, çünkü hem \(y\) hem \(z\) üst sınırı doğrudan \(s = \sqrt{1 - x^2}\) olur; hiç ekstra kök kesişimi veya parçalama gerekmez!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: En İç İntegral (z'ye Göre, 0 → s)">
      <p>\(x\) ve \(y\) sabit tutularak \(z\)'ye göre integral alınır (\(\int z^2\,dz = \frac{z^3}{3}\)):</p>
      \[ I_1(x, y) = \int_0^s (x^2 + y^2 + z^2)\,dz = \left[(x^2 + y^2)z + \frac{z^3}{3}\right]_{z=0}^{z=s} = x^2 s + y^2 s + \frac{s^3}{3}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Alt sınır \(z = 0\) her terimi sıfırladığı için yalnızca \(z = s\) değeri kaldı.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Orta İntegral (y'ye Göre, 0 → s) — Karekökler Yok Oluyor!">
      <p>Şimdi \(x\) (ve dolayısıyla \(s\)) sabit tutularak \(y \in [0, s]\) üzerinden integre edelim:</p>
      \[ \begin{aligned} I_2(x) &= \int_0^s \left(x^2 s + y^2 s + \frac{s^3}{3}\right)dy = \left[x^2 s y + \frac{y^3}{3}s + \frac{s^3}{3}y\right]_{y=0}^{y=s} \\ &= x^2 s^2 + \frac{s^4}{3} + \frac{s^4}{3} = x^2 s^2 + \frac{2}{3}s^4. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Muhteşem bir sadeleşme oldu: \(s = \sqrt{1-x^2}\) yalnızca <strong>çift üslerle</strong> (\(s^2\) ve \(s^4\)) ortaya çıktı! Yani tüm karekökler kendiliğinden kayboldu!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: s² = 1 − x² Yerine Koy ve Polinomu Aç">
      <p>\(s^2 = 1 - x^2\) ve \(s^4 = (1 - x^2)^2 = 1 - 2x^2 + x^4\) ifadelerini \(I_2(x)\)'e yerleştirelim:</p>
      \[ \begin{aligned} I_2(x) &= x^2(1 - x^2) + \frac{2}{3}(1 - 2x^2 + x^4) \\ &= x^2 - x^4 + \frac{2}{3} - \frac{4}{3}x^2 + \frac{2}{3}x^4 \\ &= \frac{2}{3} + \left(1 - \frac{4}{3}\right)x^2 + \left(-1 + \frac{2}{3}\right)x^4 \\ &= \frac{2}{3} - \frac{1}{3}x^2 - \frac{1}{3}x^4. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Benzer terimleri (\(x^2\) ve \(x^4\)) payda eşitleyerek topladık. Hızlı kontrol: \(x = 1\) koyunca \(\frac{2}{3} - \frac{1}{3} - \frac{1}{3} = 0\) çıkıyor, ki \(x = 1\)'de \(s = 0\) olduğundan \(I_2(1) = 0\) olmak zorundadır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 5: En Dış İntegral (x'e Göre, 0 → 1) ve Ortak Payda 45 → I = 22/45">
      <p>Son olarak elde ettiğimiz polinomu \([0, 1]\) üzerinde integre edelim:</p>
      \[ \begin{aligned} I &= \int_0^1 \left(\frac{2}{3} - \frac{1}{3}x^2 - \frac{1}{3}x^4\right)dx = \left[\frac{2}{3}x - \frac{1}{3}\cdot\frac{x^3}{3} - \frac{1}{3}\cdot\frac{x^5}{5}\right]_0^1 \\ &= \frac{2}{3} - \frac{1}{9} - \frac{1}{15}. \end{aligned} \]
      <p>\(3, 9, 15\) sayılarının en küçük ortak katı \(45\)'tir (\(3 \cdot 15 = 45\), \(9 \cdot 5 = 45\), \(15 \cdot 3 = 45\)):</p>
      \[ I = \frac{2 \cdot 15}{45} - \frac{1 \cdot 5}{45} - \frac{1 \cdot 3}{45} = \frac{30 - 5 - 3}{45} = \frac{22}{45}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript S. 30'daki \(I = \frac{22}{45}\) (22/45) sonucuna tek bir adım dahi atlamadan ulaştık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung) — I = 22/45 Mantıklı mı?</div>
    <p>Önce \(M\)'nin hacmini hesaplayalım (\(f \equiv 1\)): \(\operatorname{vol}(M) = \int_0^1 s^2\,dx = \int_0^1 (1 - x^2)\,dx = 1 - \frac{1}{3} = \frac{2}{3}\). Bölge içinde \(x^2 + y^2 \le 1\) ve \(z^2 \le 1\) olduğundan \(0 \le x^2 + y^2 + z^2 \le 2\) sağlanır. Lemma 3.12 (çok katlı integralin doğrusallığı, monotonluğu ve standart tahmini: \(\left|\int_Q f\,d\mathbf{x}\right| \le \sup_Q |f|\cdot\operatorname{vol}(Q)\)) tahminiyle \(0 < I \le \frac{2}{3}\cdot 2 = \frac{4}{3} \approx 1{,}33\) olmalıdır; bulduğumuz \(22/45 \approx 0{,}489\) bu aralığın tam ortasında ve son derece tutarlıdır!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">Kap. 3.3–3.5'in 3 Klasik Klausur Tuzağı</div>
    <ol>
      <li><strong>Değişken sınırlarda Fubini'yi körü körüne yer değiştirme!</strong> Kutu \(Q = [a, b] \times [c, d]\) üzerinde iki integralin yerini sınırları değiştirmeden takas edebilirsin; ama Normalbereich'te \(\int_0^1\int_x^1 f\,dy\,dx \neq \int_x^1\int_0^1 f\,dx\,dy\)! Dış integralin sınırları <strong>her zaman sabit sayı</strong> olmalıdır — mutlaka bölgeyi çizip yeni sınırları oku!</li>
      <li><strong>\(\cos(4\pi^2)\) tuzağı (Beispiel 3.10: \(\int_0^{2\pi}\int_0^{2\pi} x\cos(xy)\,dx\,dy\) örneğinde Fubini ile önce \(y\)'ye göre integre etme):</strong> \(4\pi^2 \approx 39{,}48\), tam sayı katı \(2\pi\) değildir! \(\cos(4\pi^2) = 1\) yazıp cevabı \(0\) bulma!</li>
      <li><strong>Normalbereich alt–üst sırası (\(\alpha \le \beta\)):</strong> Sınırları ters yazmak (ör. dairede \(+\sqrt{1-y^2}\)'den \(-\sqrt{1-y^2}\)'ye gitmek) integralin işaretini tamamen ters çevirir. Daima bir ara nokta (ör. \(y = 0\)) deneyip alt sınırın üst sınırdan küçük olduğunu doğrula!</li>
    </ol>
  </div>
</div>

<!-- 5. REZEPT + 1-TO-1 PRACTICE CARDS -->
<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 3 (Kap. 3.5): Normalbereich Sınır Çevirme (Typ II ↔ Typ I) — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> \(\int_0^1 \int_x^1 e^{y^2}\,dy\,dx\) gibi iç integralinin ilkel fonksiyonu elemanter olmayan bir çift integral verilir. Bu, "sırayı ters çevir!" sinyalidir.</p>
  <ol>
    <li><strong>Bölgeyi Eşitsizlik Olarak Yaz:</strong> Dış sınır sabitlerini ve iç sınır fonksiyonlarını listele.</li>
    <li><strong>2D Taslak Çiz (Zorunlu!):</strong> Sınır eğrilerini \(xy\)-düzlemine çiz ve taralı \(D\) bölgesini işaretle.</li>
    <li><strong>Şerit Yönünü Değiştir:</strong> Dikey yerine yatay (veya yatay yerine dikey) tarama yaparak yeni sabit dış sınırları ve yeni fonksiyon iç sınırlarını grafikten oku.</li>
    <li><strong>Yeni Sırayla İntegre Et ve Alan/Sınır Tahminiyle Kontrol Et!</strong></li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik 3.3 — İmkânsız Görünen İntegrali Sıra Değiştirerek Çözme</div>
    <span class="badge purple">1'e 1 Uygulama • Kap. 3.5</span>
  </div>
  <p>Aşağıdaki çift integrali, bölgeyi Typ II'den Typ I'e dönüştürerek hesaplayınız:</p>
  \[ I = \int_0^1 \left(\int_x^1 e^{y^2}\,dy\right)dx. \]
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Bölge \(D = \{(x, y) : 0 \le x \le 1,\; x \le y \le 1\}\), köşeleri \((0,0)\), \((0,1)\) ve \((1,1)\) olan bir dik üçgendir (köşegen \(y = x\)'in üst yarısı).</div>
  <div class="hint-panel" data-hint-panel="2">Yatay şeritlerle (Typ I) tararsan: \(y\) değeri \(0\)'dan \(1\)'e giderken, her sabit \(y\) için \(x\) soldaki \(x = 0\) ekseninden sağdaki \(x = y\) doğrusuna kadar uzanır: \(0 \le x \le y\).</div>
  <div class="hint-panel" data-hint-panel="3">İç integral \(\int_0^y e^{y^2}\,dx = y e^{y^2}\) çıkar! Bu artık \(u = y^2\) dönüşümüyle anında integre olur; sonuç \(\frac{e - 1}{2}\).</div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Adım 1 (Bölgeyi Tanı):</strong> Mevcut sınırlar \(0 \le x \le 1\) ve \(x \le y \le 1\) bize \(0 \le x \le y \le 1\) üçgenini verir.</p>
      <p><strong>Adım 2 (Typ I'e Çevir):</strong> \(0 \le x \le y \le 1\) zincir eşitsizliğini \(y\) dışarıda olacak şekilde okuyalım: \(0 \le y \le 1\) ve her sabit \(y\) için \(0 \le x \le y\).</p>
      <p><strong>Adım 3 (İç İntegral — \(x\)'e Göre):</strong> \(e^{y^2}\) ifadesi \(x\)'e göre sabit bir sayı gibi davranır:</p>
      \[ \int_0^y e^{y^2}\,dx = e^{y^2} \Bigl[x\Bigr]_{x=0}^{x=y} = y\,e^{y^2}. \]
      <p><strong>Adım 4 (Dış İntegral — \(y\)'ye Göre):</strong> \(u = y^2 \implies du = 2y\,dy \implies y\,dy = \frac{1}{2}du\) dönüşümüyle (\(y=0 \to u=0\), \(y=1 \to u=1\)):</p>
      \[ I = \int_0^1 y\,e^{y^2}\,dy = \frac{1}{2}\int_0^1 e^u\,du = \frac{1}{2}\Bigl[e^u\Bigr]_0^1 = \frac{e - 1}{2}. \]
      <p><strong>El İle Sağlama:</strong> Üçgenin alanı \(|D| = \frac{1 \cdot 1}{2} = \frac{1}{2}\). Üçgen üzerinde \(1 \le e^{y^2} \le e \approx 2{,}72\) olduğundan Satz 3.18 (Normalbereich üzerinde integral, alan \(|D| = \int_D 1\,dx\,dy\) ve tahmin \(\left|\int_D f\right| \le \sup_D |f|\cdot |D|\)) tahminiyle \(0{,}5 \le I \le 1{,}36\) olmalıdır. Bulduğumuz \(\frac{e - 1}{2} \approx 0{,}86\) tam bu aralığın ortasındadır!</p>
    </div>
  </details>
</div>

<div class="rezept-box">
  <div class="rezept-title">Soru Tipi 4 (Kap. 3.5): 3D Normalbereich Hacim İntegrali — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Üç eşitsizlikle verilen bir 3D cisim (tetraeder, silindir kesişimi, paraboloid altı) üzerinde \(\iiint_M f(x, y, z)\,dx\,dy\,dz\) sorulur.</p>
  <ol>
    <li><strong>En Kolay Tavan–Taban Değişkenini Seç:</strong> Hangi değişken (genellikle \(z\)) diğer ikisi cinsinden temizce sıkıştırılabiliyorsa onu en içe al (\(\varphi(x,y) \le z \le \psi(x,y)\)).</li>
    <li><strong>İzdüşüm Tabanını (\(D \subset \mathbb{R}^2\)) Bul:</strong> Alt ve üst yüzeyin kesişiminden (\(\varphi = \psi\) veya verilen taban koşulundan) 2D \(D\) bölgesini çıkar.</li>
    <li><strong>İçten Dışa 3 Aşamada İntegre Et:</strong> Her integral bittiğinde bir değişken tamamen kaybolmalıdır!</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik 3.4 — Birim Tetraeder Üzerinde 3D İntegral</div>
    <span class="badge purple">1'e 1 Uygulama • 3D Normalbereich</span>
  </div>
  <p>\(T = \{(x, y, z) \in \mathbb{R}^3 : x \ge 0,\; y \ge 0,\; z \ge 0,\; x + y + z \le 1\}\) tetraederi üzerinde \(\iiint_T z\,dx\,dy\,dz\) integralini hesaplayınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">\(z\)'yi en içe al: \(0 \le z \le 1 - x - y\). Taban izdüşümü \(z = 0\) düzleminde \(x \ge 0,\; y \ge 0,\; x + y \le 1\) üçgenidir.</div>
  <div class="hint-panel" data-hint-panel="2">Sınırlar: \(0 \le x \le 1\), \(0 \le y \le 1 - x\), \(0 \le z \le 1 - x - y\). İç integral \(\frac{1}{2}(1 - x - y)^2\) verir.</div>
  <div class="hint-panel" data-hint-panel="3">Orta (\(y\)) integralinden \(\frac{1}{6}(1 - x)^3\), dış (\(x\)) integralinden \(\frac{1}{24}\) çıkar!</div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Adım 1 (Sınırlar):</strong> \(0 \le x \le 1\), \(0 \le y \le 1 - x\), \(0 \le z \le 1 - x - y\).</p>
      <p><strong>Adım 2 (\(z\)-integrali):</strong></p>
      \[ \int_0^{1-x-y} z\,dz = \left[\frac{z^2}{2}\right]_0^{1-x-y} = \frac{1}{2}(1 - x - y)^2. \]
      <p><strong>Adım 3 (\(y\)-integrali):</strong> \(u = 1 - x - y \implies du = -dy\) (\(y = 0 \to u = 1 - x\); \(y = 1 - x \to u = 0\)):</p>
      \[ \int_0^{1-x} \frac{1}{2}(1 - x - y)^2\,dy = \int_{1-x}^{0} \frac{1}{2}u^2\,(-du) = \int_0^{1-x} \frac{1}{2}u^2\,du = \frac{1}{2}\left[\frac{u^3}{3}\right]_0^{1-x} = \frac{1}{6}(1 - x)^3. \]
      <p><strong>Adım 4 (\(x\)-integrali):</strong> \(w = 1 - x \implies dw = -dx\):</p>
      \[ \int_0^1 \frac{1}{6}(1 - x)^3\,dx = \frac{1}{6}\int_0^1 w^3\,dw = \frac{1}{6}\cdot\frac{1}{4} = \frac{1}{24}. \]
      <p><strong>El İle Sağlama:</strong> Birim tetraederin hacmi \(\operatorname{vol}(T) = \frac{1}{6}\) ve dört köşesinin \((0,0,0), (1,0,0), (0,1,0), (0,0,1)\) ortalaması (ağırlık merkezi) \(\bar{z} = \frac{0+0+0+1}{4} = \frac{1}{4}\)'tür. Dolayısıyla \(\iiint_T z\,dV = \bar{z} \cdot \operatorname{vol}(T) = \frac{1}{4}\cdot\frac{1}{6} = \frac{1}{24}\)! Kusursuz doğrulama!</p>
    </div>
  </details>
</div>

<!-- 6. MINI QUIZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">✓ Anlama Kontrolü — Mini Quiz (Kap. 3.3–3.5)</div>
    </div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="0">
    <div class="mq-q">1) \(D = \{(x, y) \in \mathbb{R}^2 : 0 \le x \le 2,\; x^2 \le y \le 2x\}\) bölgesini Typ I (\(\int \int f\,dx\,dy\)) olarak yazmak istersek yeni sınırlar ne olur?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(0 \le y \le 4\) ve \(\frac{y}{2} \le x \le \sqrt{y}\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(0 \le y \le 2\) ve \(\sqrt{y} \le x \le \frac{y}{2}\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(0 \le y \le 4\) ve \(\sqrt{y} \le x \le \frac{y}{2}\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(0 \le y \le 4\) ve \(0 \le x \le \sqrt{y}\)</button>
    <div class="mq-fb" data-fb-correct="Doğru! y=x² ile y=2x eğrileri (0,0) ve (2,4) noktalarında kesişir. y ∈ [0,4] aralığında y/2 ≤ √y (ör. y=1 için 0.5 ≤ 1), yani sol sınır doğru x=y/2, sağ sınır parabol x=√y'dir." data-fb-wrong="Sınırları bir test noktasıyla kontrol et! Örneğin y = 1 iken doğru x = y/2 = 0.5, parabol ise x = √1 = 1 verir. Yani sol sınır y/2, sağ sınır √y ve en büyük y değeri 2² = 4'tür."></div>
  </div>

  <div class="mini-quiz" data-ans="3">
    <div class="mq-q">2) Birim disk \(D = \{x^2 + y^2 \le 1\}\) için aşağıdakilerden hangisi doğrudur (Beispiel 3.21: Birim Daire)?</div>
    <button type="button" class="mq-opt" data-idx="0">A) Normalbereich değildir çünkü kenarları eğridir.</button>
    <button type="button" class="mq-opt" data-idx="1">B) Tek parça hâlinde regulärer Normalbereich'tir.</button>
    <button type="button" class="mq-opt" data-idx="2">C) Sınırları \(\alpha(y) = +\sqrt{1-y^2}\) ve \(\beta(y) = -\sqrt{1-y^2}\) şeklindedir.</button>
    <button type="button" class="mq-opt" data-idx="3">D) Normalbereich'tir (\(-\sqrt{1-y^2} \le x \le \sqrt{1-y^2}\)), ancak \(y = \pm 1\)'de türevlenebilirlik bozulduğu için tek başına regulärer Normalbereich değildir; sonlu parçalamayla regulärer Bereich olur.</button>
    <div class="mq-fb" data-fb-correct="Tam isabet! Hem α ≤ β işaret tuzağını hem de y = ±1 noktalarındaki dik teğet (türev = ∞) inceliğini yakaladın." data-fb-wrong="Beispiel 3.21'i (birim dairenin Tip I normal bölge yazımı: y∈[−1,1], −√(1−y²) ≤ x ≤ √(1−y²)) kontrol et: α(y) = -√(1-y²) ≤ β(y) = +√(1-y²) sürekli olduğu için Normalbereich'tir, fakat β'(y) = -y/√(1-y²) ifadesi y = ±1'de tanımsız olduğundan tek başına regulär değildir; uygun parçalamayla regulärer Bereich olur."></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-hm3-k3-mehrfach" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
