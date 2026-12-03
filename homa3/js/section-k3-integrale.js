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
      <p>Sabit bir \(\mathbf{x} \in U\) ve yön \(1 \le k \le n\) seçelim. \(U\) açık bir küme olduğundan, \(\mathbf{x}\)'in etrafında küçük bir güvenlik payı vardır; öyle bir \(h_0 > 0\) seçebiliriz ki tüm \(-h_0 \le h \le h_0\) için \(\mathbf{x} + h\hat{\mathbf{e}}_k \in U\) kalsın. Şimdi \(h \neq 0\) için kısmi türev tanımındaki <span class="de-term" data-tr="Fark oranı — fonksiyonun değer değişiminin adım büyüklüğüne bölümü; h→0 limitinde türevi verir.">Differenzenquotient</span> (fark oranı) ifadesini \(F\) tanımını yerine koyarak yazalım, aynı \([a, b]\) sınırlarındaki iki integrali doğrusallıkla birleştirelim ve \(t\)'den bağımsız \(\frac{1}{h}\) sabitini integralin içine çekelim:</p>
      \[ \begin{aligned} \frac{F(\mathbf{x} + h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} &= \frac{1}{h}\left(\int_a^b f(\mathbf{x} + h\hat{\mathbf{e}}_k, t)\,dt - \int_a^b f(\mathbf{x}, t)\,dt\right) \\ &= \frac{1}{h}\int_a^b \Bigl(f(\mathbf{x} + h\hat{\mathbf{e}}_k, t) - f(\mathbf{x}, t)\Bigr)\,dt \\ &= \int_a^b \frac{f(\mathbf{x} + h\hat{\mathbf{e}}_k, t) - f(\mathbf{x}, t)}{h}\,dt. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Amacımız \(\lim_{h \to 0} \frac{F(\mathbf{x}+h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h}\) limitini hesaplamak. İntegralin sınırları \([a, b]\) sabit ve aynı olduğundan iki integrali tek çatı altında birleştirebildik; \(h\) sayısı \(t\)'ye bağlı olmadığı için \(\frac{1}{h}\) doğrudan integralin içine girdi.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: İntegrandın İçine Ortalama Değer Teoremi (MWS) Uygula">
      <p>Önce \(0 < h \le h_0\) (sağdan yaklaşım) durumunu inceleyelim. Her sabit \(t \in [a, b]\) için tek değişkenli yardımcı fonksiyonu tanımlayalım:</p>
      \[ g_t(s) := f(\mathbf{x} + s\hat{\mathbf{e}}_k, t) \qquad \bigl(s \in [0, h]\bigr). \]
      <p>Uç değerler \(g_t(0) = f(\mathbf{x}, t)\) ile \(g_t(h) = f(\mathbf{x} + h\hat{\mathbf{e}}_k, t)\) olur; \(s\) yalnızca \(k\). koordinatı kaydırdığından türevi \(g_t'(s) = \frac{\partial f}{\partial x_k}(\mathbf{x} + s\hat{\mathbf{e}}_k, t)\)'dir. \(g_t\) fonksiyonuna \([0, h]\) aralığında MWS uygulayalım: öyle bir \(\xi_h \in (0, h) \subset [0, h]\) (değeri \(h\) ve \(t\)'ye bağlıdır) vardır ki:</p>
      \[ \frac{f(\mathbf{x} + h\hat{\mathbf{e}}_k, t) - f(\mathbf{x}, t)}{h} = \frac{g_t(h) - g_t(0)}{h - 0} = g_t'(\xi_h) = \frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h \hat{\mathbf{e}}_k, t). \]
      <p>Bu eşitliği Adım 1'deki integralin içine doğrudan yerleştiririz:</p>
      \[ \frac{F(\mathbf{x} + h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} = \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h \hat{\mathbf{e}}_k, t)\,dt. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bölüm hâlindeki fark oranından kurtulup doğrudan hedefimiz olan \(\frac{\partial f}{\partial x_k}\) ifadesini integralin içine getirdik. Tek sorun, içeride \(\mathbf{x}\) yerine \(\mathbf{x} + \xi_h \hat{\mathbf{e}}_k\) yazmasıdır; bunu da sonraki adımda yok edeceğiz.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Kompakt Kutu Üzerinde Düzgün Sürekliliği Kullan">
      <p>\(\frac{\partial f}{\partial x_k}\) sürekli varsayıldığından, yardımcı fonksiyon \(\Phi(\xi, t) := \frac{\partial f}{\partial x_k}(\mathbf{x} + \xi\hat{\mathbf{e}}_k, t)\) kapalı ve sınırlı (kompakt) \([-h_0, h_0] \times [a, b]\) kutusu üzerinde <strong>düzgün süreklidir</strong>. Yani verilen her \(\varepsilon > 0\) için, noktadan bağımsız öyle bir \(\delta > 0\) vardır ki \(\left|(\xi_1, t_1) - (\xi_2, t_2)\right| < \delta \implies |\Phi(\xi_1, t_1) - \Phi(\xi_2, t_2)| < \varepsilon\). Özel olarak \((\xi_1, t_1) = (\xi, t)\) ve \((\xi_2, t_2) = (0, t)\) seçersek mesafe \(\left|(\xi, t) - (0, t)\right| = |\xi|\) olur; dolayısıyla \(|\xi| < \delta\) sağlandığında <strong>tüm \(t \in [a, b]\) için aynı anda</strong>:</p>
      \[ \left|\frac{\partial f}{\partial x_k}(\mathbf{x} + \xi\hat{\mathbf{e}}_k, t) - \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\right| < \varepsilon. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\xi_h\) noktası her \(t\) için farklı yerde olabilir. Eğer \(\delta\) da \(t\)'ye bağlı olsaydı sonsuz tane \(t\) için ortak küçük bir \(h\) seçemezdik. İşte \([-h_0, h_0] \times [a, b]\) kutusunun kompakt olması bize \(t\)'den tamamen bağımsız tek bir \(\delta\) hediye eder!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: Sağdan Limit h ↘ 0 İçin İntegral Farkını Tahmin Et">
      <p>Şimdi \(0 < h < \min\{h_0, \delta\}\) seçelim. MWS'den gelen \(\xi_h\) sayısı \(0 < \xi_h < h < \delta\) aralığında olduğundan \(|\xi_h| < \delta\) sağlanır ve Adım 3'teki eşitsizlik her \(t \in [a, b]\) için geçerlidir. Fark oranı ile hedef integral arasındaki farkı tek integral altında birleştirip üçgen eşitsizliğini (\(\left|\int_a^b u(t)\,dt\right| \le \int_a^b |u(t)|\,dt\)) uygulayalım:</p>
      \[ \begin{aligned} \left|\frac{F(\mathbf{x} + h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} - \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt\right| &= \left|\int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h\hat{\mathbf{e}}_k, t)\,dt - \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt\right| \\ &= \left|\int_a^b \left(\frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h\hat{\mathbf{e}}_k, t) - \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\right)dt\right| \\ &\le \int_a^b \left|\frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h\hat{\mathbf{e}}_k, t) - \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\right|dt \\ &< \int_a^b \varepsilon\,dt = \varepsilon\,\Bigl[t\Bigr]_a^b = \varepsilon \cdot (b - a). \end{aligned} \]
      <p>\(b - a > 0\) sabit ve sonlu bir sayı olduğundan, herhangi bir hedef hata payı \(\tilde{\varepsilon} > 0\) için başlangıçta \(\varepsilon := \frac{\tilde{\varepsilon}}{b - a}\) seçilerek tüm fark \(\tilde{\varepsilon}\)'den küçük kılınabilir. Böylece sağdan limit bulunur:</p>
      \[ \lim_{h \searrow 0} \frac{F(\mathbf{x} + h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} = \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sabit \(\varepsilon\) üst sınırını \([a, b]\) üzerinde integre edince \(\varepsilon(b - a)\) çıktı. Dikkat et: Aralık sonsuz olsaydı (\(b = \infty\)), \(\varepsilon \cdot \infty\) işe yaramazdı! Sonlu aralık şartının kalbi tam olarak bu satırdır.</div>
    </div>
    <div class="step-item" data-step-title="Adım 5: Soldan Limit h ↗ 0, F'nin Sürekliliği ve Türevin Sürekliliği">
      <p><strong>Soldan limit (\(-\min\{h_0, \delta\} < h < 0\)):</strong> Negatif \(h\) için aralık \([h, 0]\)'dır. Aynı \(g_t(s) = f(\mathbf{x} + s\hat{\mathbf{e}}_k, t)\) fonksiyonuna \([h, 0]\) üzerinde MWS uygulandığında öyle bir \(\xi_h \in (h, 0)\) vardır ki:</p>
      \[ \frac{f(\mathbf{x} + h\hat{\mathbf{e}}_k, t) - f(\mathbf{x}, t)}{h} = \frac{g_t(0) - g_t(h)}{0 - h} = g_t'(\xi_h) = \frac{\partial f}{\partial x_k}(\mathbf{x} + \xi_h\hat{\mathbf{e}}_k, t). \]
      <p>Burada \(|\xi_h| < |h| < \delta\) olduğundan Adım 3–4'teki aynı tahmin \(\left|\frac{F(\mathbf{x}+h\hat{\mathbf{e}}_k) - F(\mathbf{x})}{h} - \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt\right| < \varepsilon(b - a)\) doğrudan geçerlidir. Dolayısıyla soldan limit de aynı değeri verir; sağdan ve soldan limitler eşit olduğundan \(\frac{\partial F}{\partial x_k}(\mathbf{x})\) vardır ve formül ispatlanmıştır.</p>
      <p><strong>Süreklilik &amp; \(C^1\) kapanışı:</strong> \(F\)'nin kendisinin sürekliliği de aynı kompakt kutu fikrinden gelir: kapalı \(\overline{B_r(\mathbf{x})} \times [a, b]\) üzerinde \(f\) düzgün sürekli olduğundan \(|\mathbf{y} - \mathbf{x}| < \delta \implies |F(\mathbf{y}) - F(\mathbf{x})| \le \int_a^b |f(\mathbf{y}, t) - f(\mathbf{x}, t)|\,dt < \varepsilon(b - a)\). Aynı süreklilik teoremini (Satz 3.1'in — sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\) — ilk kısmını) sürekli \(\frac{\partial f}{\partial x_k}\) fonksiyonuna uyguladığımızda \(\mathbf{x} \mapsto \int_a^b \frac{\partial f}{\partial x_k}(\mathbf{x}, t)\,dt = \frac{\partial F}{\partial x_k}(\mathbf{x})\) fonksiyonunun da sürekli olduğu çıkar. Böylece \(F \in C^1(U)\) olur.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Negatif adımda pay ve paydadaki eksi işaretlerinin birbirini götürdüğünü (\(\frac{g_t(h)-g_t(0)}{h} = \frac{g_t(0)-g_t(h)}{0-h}\)) açıkça gösterdik ve Satz 3.1'in (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) ilk cümlesini türev integraline geri besleyerek \(C^1\) şartını da eksiksiz kapattık.</div>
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
      <p>Alt sınır \(u\), üst sınır \(v\) ve integrandın içindeki parametre \(w\) olmak üzere üç ayrı değişkenli bir yardımcı fonksiyon ve bir yol fonksiyonu \(\gamma(y)\) tanımlayalım:</p>
      \[ \begin{aligned} G(u, v, w) &:= \int_u^v f(x, w)\,dx, \\ \gamma(y) &:= \begin{pmatrix} \alpha(y) \\ \beta(y) \\ y \end{pmatrix} \quad \Longrightarrow \quad \gamma'(y) = \begin{pmatrix} \alpha'(y) \\ \beta'(y) \\ 1 \end{pmatrix}. \end{aligned} \]
      <p>Bu sayede \(F(y)\) basitçe bir bileşke fonksiyon olur: \(F(y) = (G \circ \gamma)(y) = G\bigl(\alpha(y),\, \beta(y),\, y\bigr)\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı \(y\) harfi üç farklı yerde geçtiği için kafamızın karışmasını önledik. Her yeri ayrı bir harfle (\(u, v, w\)) etiketleyip kısmi türevleri tek tek alacağız.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Üç Kısmi Türevi (HDI + Satz 3.1 — sonlu aralıkta parametre integrali: F(x) = ∫_a^b f(x,t) dt sürekli ve ∂F/∂xₖ = ∫_a^b ∂f/∂xₖ dt) Hesapla">
      <p>Her kısmi türevde diğer iki değişkeni sabit tutup tek değişkenli kuralları açıkça uygulayalım:</p>
      <ul>
        <li><strong>Üst sınıra (\(v\)) göre (\(u, w\) sabit):</strong> <span class="de-term" data-tr="Hauptsatz der Differential- und Integralrechnung — üst sınıra göre türev integrandı verir.">HDI</span> gereği üst sınıra göre türev, integrandı \(x = v\) noktasında değerlendirir:
          \[ \frac{\partial G}{\partial v}(u, v, w) = \frac{\partial}{\partial v}\left(\int_u^v f(x, w)\,dx\right) = f(v, w). \]</li>
        <li><strong>Alt sınıra (\(u\)) göre (\(v, w\) sabit):</strong> İntegralin sınırlarını ters çevirdiğimizde öne eksi işareti gelir (\(\int_u^v = -\int_v^u\)); artık \(u\) üst sınır olduğundan HDI doğrudan uygulanır:
          \[ \begin{aligned} G(u, v, w) &= \int_u^v f(x, w)\,dx = -\int_v^u f(x, w)\,dx, \\ \frac{\partial G}{\partial u}(u, v, w) &= -\frac{\partial}{\partial u}\left(\int_v^u f(x, w)\,dx\right) = -f(u, w). \end{aligned} \]</li>
        <li><strong>İç parametreye (\(w\)) göre (\(u, v\) sabit):</strong> Sınırlar \(u, v\) artık sabit olduğundan Satz 3.1 (ve Bem 3.2) türevi doğrudan integralin içine çekmemize izin verir:
          \[ \frac{\partial G}{\partial w}(u, v, w) = \frac{\partial}{\partial w}\left(\int_u^v f(x, w)\,dx\right) = \int_u^v \frac{\partial f}{\partial w}(x, w)\,dx. \]</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç kısmi türev de ayrı ayrı yalnızca tek bir kural gerektiriyor: ikisi 1D analizden HDI (alt sınırda \(\int_u^v = -\int_v^u\) ters çevirmesinden eksi işareti gelir), biri de az önce ispatladığımız Satz 3.1 (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\))!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Çok Değişkenli Zincir Kuralını Birleştir">
      <p>Satz 1.2 (Kettenregel) gereği \(F'(y) = \nabla G(\gamma(y)) \cdot \gamma'(y)\) yazalım ve Adım 2'deki üç kısmi türevde \(u = \alpha(y)\), \(v = \beta(y)\), \(w = y\) yerine koyalım:</p>
      \[ \begin{aligned} F'(y) &= \frac{\partial G}{\partial u}\bigl(\alpha(y), \beta(y), y\bigr)\cdot \alpha'(y) + \frac{\partial G}{\partial v}\bigl(\alpha(y), \beta(y), y\bigr)\cdot \beta'(y) + \frac{\partial G}{\partial w}\bigl(\alpha(y), \beta(y), y\bigr)\cdot 1 \\ &= \bigl(-f\bigl(\alpha(y), y\bigr)\bigr)\cdot \alpha'(y) + f\bigl(\beta(y), y\bigr)\cdot \beta'(y) + \left(\int_{\alpha(y)}^{\beta(y)} \frac{\partial f}{\partial y}(x, y)\,dx\right)\cdot 1 \\ &= \int_{\alpha(y)}^{\beta(y)} \frac{\partial f}{\partial y}(x, y)\,dx + f\bigl(\beta(y), y\bigr)\,\beta'(y) - f\bigl(\alpha(y), y\bigr)\,\alpha'(y). \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç bileşeni açıkça yerine yazıp topladığımızda Satz 3.3 (Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\)) formülü eksiksiz ortaya çıktı. Alt sınır teriminin önündeki eksi işaretinin kaynağı doğrudan \(\int_u^v = -\int_v^u\) ters çevirmesidir!</div>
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
  <p>Önce sürekliliği kontrol edelim: \(x \neq 0\) için pay ve paydayı \(x\) ile çarpıp \(\lim_{u \to 0} \frac{\sin u}{u} = 1\) temel limitini kullanırsak, \(t \to 0\) iken \(\frac{\sin(tx)}{t} = x \cdot \frac{\sin(tx)}{tx} \to x \cdot 1 = x = f(x, 0)\); \(x = 0\) için ise her \(t > 0\)'da \(\frac{\sin(0)}{t} = 0 = f(0, 0)\). Yani \(f\), tüm \(\mathbb{R} \times [0, \infty)\) üzerinde <strong>tamamen süreklidir</strong>! Ayrıca \(h(u) = \frac{\sin u}{u}\) çift fonksiyondur (\(h(-u) = \frac{\sin(-u)}{-u} = \frac{-\sin u}{-u} = h(u)\)), dolayısıyla bilinen Dirichlet integrali \(\int_{-\infty}^{\infty} \frac{\sin u}{u}\,du = \pi\) ikiye bölünür:</p>
  \[ \int_{-\infty}^{\infty} \frac{\sin u}{u}\,du = 2\int_0^\infty \frac{\sin u}{u}\,du = \pi \quad \Longrightarrow \quad \int_0^\infty \frac{\sin u}{u}\,du = \frac{\pi}{2}. \]
  <p>Şimdi \(F(x) := \int_0^\infty f(x, t)\,dt\) integralini \(x\)'in işaretine göre üç durumda ayrı ayrı hesaplayalım:</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Durum 1: x &gt; 0 İçin Değişken Değiştirme (Substitution u = tx)">
      <p>Sabit \(x > 0\) için \(u = t x\) dönüşümü yapalım. Buradan \(t = \frac{u}{x}\) ve diferansiyel \(du = x\,dt \implies dt = \frac{du}{x}\) elde edilir. Yeni sınırlar: alt sınır \(t = 0 \implies u = 0 \cdot x = 0\); üst sınır \(t \to +\infty\) ve \(x > 0\) olduğundan \(u = tx \to +\infty\).</p>
      \[ \begin{aligned} F(x) &= \int_0^\infty \frac{\sin(tx)}{t}\,dt \\ &= \int_0^\infty \frac{\sin u}{u / x}\cdot \frac{du}{x} \\ &= \int_0^\infty \frac{x \sin u}{u}\cdot \frac{1}{x}\,du \\ &= \int_0^\infty \frac{\sin u}{u}\,du = \frac{\pi}{2}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{u/x} = \frac{x}{u}\) ters çevirmesiyle paya çıkan \(x\) ile \(dt = \frac{du}{x}\)'den gelen \(\frac{1}{x}\) tam olarak sadeleşti; sonuç pozitif \(x\)'in büyüklüğünden bağımsız olarak sabit \(+\frac{\pi}{2}\) çıktı!</div>
    </div>
    <div class="step-item" data-step-title="Durum 2: x = 0 İçin Doğrudan Değer">
      <p>\(x = 0\) koyduğumuzda \(t > 0\) için \(f(0, t) = \frac{\sin(0)}{t} = 0\) ve \(t = 0\) için \(f(0, 0) = 0\), yani her \(t \ge 0\) için \(f(0, t) \equiv 0\) olur:</p>
      \[ F(0) = \int_0^\infty 0\,dt = 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x = 0\) özel bir sınırdır; \(t = u/x\) bölmesi \(x = 0\)'da yapılamadığı için ayrı hesapladık.</div>
    </div>
    <div class="step-item" data-step-title="Durum 3: x &lt; 0 İçin Sinüsün Tekliği ve Sıçrama Kanıtı">
      <p>\(x < 0\) iken \(c := -x = |x| > 0\) yazalım (yani \(x = -c\)). Sinüs tek fonksiyon olduğundan \(\sin(tx) = \sin(-tc) = -\sin(tc)\) olur. Eksi işaretini integral dışına alıp pozitif \(c > 0\) için Durum 1'deki \(u = tc\) (\(t = u/c,\; dt = du/c\)) dönüşümünü uygularız:</p>
      \[ \begin{aligned} F(x) &= \int_0^\infty \frac{\sin(-tc)}{t}\,dt \\ &= -\int_0^\infty \frac{\sin(tc)}{t}\,dt \\ &= -\int_0^\infty \frac{\sin u}{u / c}\cdot \frac{du}{c} \\ &= -\int_0^\infty \frac{\sin u}{u}\,du = -\frac{\pi}{2}. \end{aligned} \]
      <p>Üç durumu birleştirirsek:</p>
      \[ F(x) = \int_0^\infty f(x, t)\,dt = \begin{cases} \dfrac{\pi}{2}, & x > 0 \\ 0, & x = 0 \\ -\dfrac{\pi}{2}, & x < 0 \end{cases} = \frac{\pi}{2}\operatorname{sgn}(x). \]
      <p>Sağdan ve soldan limitler uyuşmaz: \(\lim_{x \searrow 0} F(x) = +\frac{\pi}{2} \neq -\frac{\pi}{2} = \lim_{x \nearrow 0} F(x)\).</p>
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
      <p><strong>1. Süreklilik &amp; Sınırlılık:</strong> \(f : \mathbb{R} \to \mathbb{C}\) mutlak integrallenebilir (\(\int_{\mathbb{R}} |f(x)|\,dx < \infty\)) olsun. Euler formülüyle \(e^{-i\xi x} = \cos(\xi x) - i\sin(\xi x)\), dolayısıyla modülü:</p>
      \[ \left|e^{-i\xi x}\right| = \sqrt{\cos^2(\xi x) + \sin^2(\xi x)} = \sqrt{1} = 1. \]
      <p>Bu yüzden tüm \(\xi \in \mathbb{R}\) ve \(x \in \mathbb{R}\) için \(\xi\)'den bağımsız global majorant kurulur:</p>
      \[ \begin{aligned} \left|f(x)\,e^{-i\xi x}\right| &= |f(x)|\cdot\left|e^{-i\xi x}\right| = |f(x)| \cdot 1 \\ &= |f(x)| =: g(x), \qquad \int_{\mathbb{R}} g(x)\,dx < \infty. \end{aligned} \]
      <p>Satz 3.5 (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) gereği \(\hat{f} : \mathbb{R} \to \mathbb{C}\) süreklidir ve üçgen eşitsizliğiyle sınırlıdır:</p>
      \[ |\hat{f}(\xi)| \le \frac{1}{\sqrt{2\pi}}\int_{\mathbb{R}} |f(x)\,e^{-i\xi x}|\,dx = \frac{1}{\sqrt{2\pi}}\int_{\mathbb{R}} |f(x)|\,dx. \]
      <p><strong>2. Türevlenebilirlik (\(\hat{f} \in C^k(\mathbb{R})\)):</strong> Her \(0 \le \ell \le k\) için \(\int_{\mathbb{R}} |x^\ell f(x)|\,dx < \infty\) olsun. İntegrandın \(\xi\)'ye göre her türevi zincir kuralından içeri bir \(-ix\) çarpanı indirir:</p>
      \[ \begin{aligned} \frac{\partial^\ell}{\partial \xi^\ell}\bigl(f(x)\,e^{-i\xi x}\bigr) &= (-ix)^\ell f(x)\,e^{-i\xi x}, \\ \left|(-ix)^\ell f(x)\,e^{-i\xi x}\right| &= |-i|^\ell\,|x|^\ell\,|f(x)|\,\left|e^{-i\xi x}\right| \\ &= 1^\ell \cdot |x^\ell f(x)| \cdot 1 = |x^\ell f(x)| =: G_\ell(x). \end{aligned} \]
      <p>\(G_\ell(x)\), \(\xi\)'den bağımsız ve integrallenebilir olduğundan Satz 3.5 (2. kısım) \(\ell = 1, \dots, k\) için art arda uygulanır: \(\hat{f} \in C^k(\mathbb{R})\) ve</p>
      \[ \hat{f}^{(\ell)}(\xi) = \frac{1}{\sqrt{2\pi}}\int_{\mathbb{R}} (-ix)^\ell f(x)\,e^{-i\xi x}\,dx = \widehat{(-ix)^\ell f}(\xi). \]
    </div>

    <div class="formula-card">
      <h4>Beispiel 3.7 — Gamma-Funktion \(\Gamma(x)\) &amp; \(\Gamma'(x)\)</h4>
      \[ \Gamma(x) := \int_0^\infty e^{-y}\,y^{x-1}\,dy \qquad (x \in (0, \infty)) \]
      <p><strong>1. \(\Gamma(x)\) İçin Yerel Majorant (\(0 < a_0 < x < b_0\)):</strong> Keyfi \(x_0 > 0\) için \(V(x_0) = (a_0, b_0)\) komşuluğunu \(0 < a_0 < x_0 < b_0\) seçelim ve integrali \(y = 1\)'den ikiye ayıralım (\(\int_0^\infty = \int_0^1 + \int_1^\infty\)):</p>
      <ul>
        <li><strong>\(y \in (0, 1]\) (sıfır civarı):</strong> \(0 < y \le 1 \implies \ln y \le 0\). Ayrıca \(x > a_0 \implies (x - 1)\ln y \le (a_0 - 1)\ln y \implies y^{x-1} \le y^{a_0 - 1}\). \(0 < e^{-y} \le 1\) ile çarparak:
          \[ \begin{aligned} 0 < e^{-y} y^{x-1} &\le 1 \cdot y^{a_0 - 1} = y^{a_0 - 1}, \\ \int_0^1 y^{a_0 - 1}\,dy &= \lim_{\varepsilon \searrow 0}\left[\frac{y^{a_0}}{a_0}\right]_{\varepsilon}^{1} = \lim_{\varepsilon \searrow 0}\left(\frac{1}{a_0} - \frac{\varepsilon^{a_0}}{a_0}\right) = \frac{1}{a_0} < \infty \quad (a_0 > 0). \end{aligned} \]</li>
        <li><strong>\(y \in [1, \infty)\) (sonsuz civarı):</strong> \(y \ge 1 \implies \ln y \ge 0\). \(x < b_0 \implies y^{x-1} \le y^{b_0 - 1}\). Üssü \(e^{-y} = e^{-y/2} e^{-y/2}\) diye bölüp tamsayı \(N \ge b_0 - 1\) seçersek, \(e^{y/2} = \sum_{n=0}^\infty \frac{(y/2)^n}{n!} \ge \frac{(y/2)^N}{N!} \implies y^{b_0 - 1} e^{-y/2} \le y^N e^{-y/2} \le 2^N N! =: M_1\):
          \[ \begin{aligned} e^{-y} y^{x-1} &\le e^{-y} y^{b_0 - 1} = \bigl(y^{b_0 - 1} e^{-y/2}\bigr) e^{-y/2} \le M_1 e^{-y/2}, \\ \int_1^\infty M_1 e^{-y/2}\,dy &= M_1 \lim_{R \to \infty}\left[-2e^{-y/2}\right]_1^R = 2M_1 e^{-1/2} < \infty. \end{aligned} \]</li>
      </ul>
      <p><strong>2. Türev \(\Gamma'(x)\) İçin Yerel Majorant:</strong> \(y^{x-1} = e^{(x-1)\ln y}\) olduğundan zincir kuralıyla:</p>
      \[ \frac{\partial}{\partial x}\bigl(e^{-y} y^{x-1}\bigr) = e^{-y}\,e^{(x-1)\ln y}\cdot \ln y = e^{-y}\,y^{x-1}\ln y. \]
      <ul>
        <li><strong>\(y \in (0, 1]\):</strong> \(|\ln y| = -\ln y\) için \(y^{a_0 - 1} = y^{a_0/2}\cdot y^{a_0/2 - 1}\) yazalım. \(p := \frac{a_0}{2} > 0\) ile L'Hôpital:
          \[ \lim_{y \searrow 0} y^p (-\ln y) = \lim_{y \searrow 0}\frac{-\ln y}{y^{-p}} \stackrel{\text{L'H}}{=} \lim_{y \searrow 0}\frac{-1/y}{-p y^{-p-1}} = \lim_{y \searrow 0}\frac{y^p}{p} = 0. \]
          Sürekli \(y^{a_0/2}|\ln y|\) fonksiyonu \((0, 1]\)'de sınırlıdır (\(\le C_1\)):
          \[ \left|e^{-y} y^{x-1}\ln y\right| \le \bigl(y^{a_0/2}|\ln y|\bigr) y^{a_0/2 - 1} \le C_1 y^{a_0/2 - 1}, \qquad \int_0^1 C_1 y^{a_0/2 - 1}\,dy = \frac{2 C_1}{a_0} < \infty. \]</li>
        <li><strong>\(y \in [1, \infty)\):</strong> \(e^y \ge 1 + y > y \implies 0 \le \ln y < y\). Bu sayede \(y^{b_0 - 1}\ln y \le y^{b_0}\) olur ve yine \(e^{-y} = e^{-y/2}e^{-y/2}\) bölmesiyle \(\bigl(y^{b_0} e^{-y/2}\bigr) \le C_2\):
          \[ \left|e^{-y} y^{x-1}\ln y\right| \le e^{-y} y^{b_0} \le C_2 e^{-y/2}, \qquad \int_1^\infty C_2 e^{-y/2}\,dy = 2 C_2 e^{-1/2} < \infty. \]</li>
      </ul>
      <p>Parçalı majorant \(x \in (a_0, b_0)\)'dan bağımsız ve integrallenebilir olduğundan Satz 3.5 (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) ile \(\Gamma \in C^1(0, \infty)\) ve:</p>
      \[ \Gamma'(x) = \int_0^\infty e^{-y}\,y^{x-1}\ln y\,dy. \]
    </div>
  </div>

  <h4>Beispiel 3.8 — Laplace-Transformation \(\mathcal{L}f(x)\) ve Yerel Majorant Kurulumu (Skript S. 24)</h4>
  <p>\(f : [0, \infty) \to \mathbb{R}\) sürekli ve \(t \to \infty\) için <strong>en fazla polinom büyümesine</strong> (<span class="de-term" data-tr="En fazla polinom büyümesi — |f(t)| ≤ C(1 + t^m) eşitsizliğini sağlayan bir C >0 ve m ≥ 0 bulunması.">höchstens polynomiales Wachstum</span>) sahip olsun; yani öyle \(C > 0\) ve \(m \in \mathbb{N}_0\) vardır ki tüm \(t \ge 0\) için \(|f(t)| \le C(1 + t^m)\). O hâlde gerçel Laplace dönüşümü:</p>
  <div class="formula-card">
    \[ F(x) = (\mathcal{L}f)(x) = \int_0^\infty f(t)\,e^{-xt}\,dt \qquad (x \in (0, \infty)) \]
    <p>iyi tanımlıdır, \((0, \infty)\) üzerinde sonsuz kez türevlenebilir (\(C^\infty\)) ve her \(k \in \mathbb{N}_0\) için:</p>
    \[ F^{(k)}(x) = \int_0^\infty (-t)^k f(t)\,e^{-xt}\,dt, \qquad \text{yani} \qquad \frac{d^k}{dx^k}(\mathcal{L}f)(x) = \mathcal{L}\bigl((-t)^k f(t)\bigr)(x). \]
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Neden Tüm (0, ∞) İçin Tek Bir Majorant Yoktur?">
      <p>Örneğin \(f(t) = 1\) (sabit polinom!) alalım. Herhangi bir sabit \(t \ge 0\) için \(x \searrow 0\) iken \(e^{-xt} \nearrow 1\), yani \(\sup_{x > 0} |1 \cdot e^{-xt}| = 1\) olur. Oysa \(g(t) = 1\) fonksiyonunun \([0, \infty)\) üzerindeki integrali \(\int_0^\infty 1\,dt = \infty\) ıraksar! Bu yüzden \(x\)'i sıfırdan uzak tutacak <strong>yerel bir açık komşuluk</strong> seçmeliyiz.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Global majorantın neden başarısız olduğunu somut \(f(t)=1\) örneğiyle gördük; şimdi yerelleştirme hilesini kuracağız.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Keyfi x₀ &gt; 0 İçin Yerel Komşuluk V(x₀) = (x₀/2, ∞) Seç">
      <p>Keyfi bir \(x_0 \in (0, \infty)\) noktasını sabitleyelim ve etrafında şu açık aralığı tanımlayalım:</p>
      \[ V(x_0) := \left(\frac{x_0}{2},\, \infty\right) \subset (0, \infty). \]
      <p>Bu komşuluktaki her \(x \in V(x_0)\) için \(x > \frac{x_0}{2}\) geçerlidir. Her \(t \ge 0\) için her iki tarafı \(-t \le 0\) ile çarparsak eşitsizlik yön değiştirir: \(-xt \le -\frac{1}{2}x_0 t\). Üstel fonksiyon kesin artan olduğundan:</p>
      \[ \left|f(t)\,e^{-xt}\right| = |f(t)|\,e^{-xt} \le |f(t)|\,\exp\left(-\frac{1}{2}x_0 t\right) \qquad \forall x \in V(x_0),\; \forall t \ge 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x\) değişkenini eşitsizlikten tamamen attık ve yerine sabit \(x_0/2\) koyduk! Artık sağ taraf yalnızca \(t\)'ye bağlı.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Polinom-Üstel Sınırı t^m e^(−at) ≤ m!/a^m İspatı ve Üssü İkiye Bölme">
      <p>Önce genel bir temel eşitsizliği sıfırdan kanıtlayalım: herhangi bir \(a > 0\), \(t \ge 0\) ve \(m \in \mathbb{N}_0\) için üstel serideki tüm terimler negatif olmayan sayılardır (\(at \ge 0\)), dolayısıyla toplam en az \(m\). terim kadardır:</p>
      \[ \begin{aligned} e^{at} &= \sum_{n=0}^{\infty} \frac{(at)^n}{n!} = 1 + at + \dots + \frac{(at)^m}{m!} + \dots \ge \frac{(at)^m}{m!} = \frac{a^m}{m!}\,t^m. \end{aligned} \]
      <p>İki tarafı \(e^{at} > 0\) ve \(\frac{a^m}{m!} > 0\) ile bölersek polinom-üstel sınırı açık sabitli hâliyle çıkar:</p>
      \[ t^m e^{-at} \le \frac{m!}{a^m} \qquad (\forall t \ge 0). \]
      <p>Şimdi Adım 2'deki \(-\frac{1}{2}x_0 t\) üssünü iki eşit parçaya bölelim: \(-\frac{1}{2}x_0 t = -\frac{1}{4}x_0 t - \frac{1}{4}x_0 t\) ve \(a := \frac{x_0}{4} > 0\) diyelim. \(|f(t)| \le C(1 + t^m)\) ile \(e^{-at} \le 1\) ve \(t^m e^{-at} \le \frac{m!}{a^m}\) sınırlarını yerine koyalım:</p>
      \[ \begin{aligned} |f(t)|\,\exp\left(-\frac{1}{2}x_0 t\right) &= \Bigl(|f(t)|\,e^{-at}\Bigr)\,e^{-at} \\ &\le C\bigl(1 + t^m\bigr)e^{-at}\cdot e^{-at} \\ &= C\bigl(e^{-at} + t^m e^{-at}\bigr)\,e^{-at} \\ &\le C\left(1 + \frac{m!}{a^m}\right)\,e^{-at} = \underbrace{C\left(1 + \frac{m!\,4^m}{x_0^m}\right)}_{=:\,c}\,\exp\left(-\frac{1}{4}x_0 t\right) =: g(t). \end{aligned} \]
      <p>Böylece tüm \(x \in V(x_0)\) ve \(t \ge 0\) için \(\left|f(t)\,e^{-xt}\right| \le c\,\exp\left(-\frac{1}{4}x_0 t\right) = g(t)\) kanıtlanmıştır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> "Üstel azalma polinomu yener" cümlesini havada bırakmadık; Taylor serisinin tek bir terimi \(e^{at} \ge \frac{(at)^m}{m!}\) ile \(c\) sabitinin tam değerini yazdık! Üstel sönümün ilk yarısı (\(-\frac{1}{4}x_0 t\)) polinomu sabit \(c\)'ye indirdi, ikinci yarısı ise \(g(t)\)'yi integrallenebilir tuttu.</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: g(t)'nin İntegrallenebilirliği ve Tüm k-ıncı Türevler">
      <p>\(g(t) = c\,e^{-\frac{1}{4}x_0 t}\) fonksiyonunun \([0, \infty)\) üzerindeki genelleştirilmiş integralini üst sınır \(R \to \infty\) limiti olarak açıkça hesaplayalım (\(x_0 > 0\)):</p>
      \[ \begin{aligned} \int_0^\infty g(t)\,dt &= c \lim_{R \to \infty} \int_0^R e^{-\frac{1}{4}x_0 t}\,dt = c \lim_{R \to \infty} \left[-\frac{4}{x_0} e^{-\frac{1}{4}x_0 t}\right]_{t=0}^{t=R} \\ &= c \lim_{R \to \infty} \left(-\frac{4}{x_0}e^{-\frac{1}{4}x_0 R} - \left(-\frac{4}{x_0}e^0\right)\right) \\ &= c\left(0 + \frac{4}{x_0}\right) = \frac{4c}{x_0} < \infty. \end{aligned} \]
      <p>Satz 3.5 (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) gereği \(F = \mathcal{L}f\), \(V(x_0)\) üzerinde süreklidir. \(x_0 \in (0, \infty)\) keyfi olduğundan \(F\), tüm \((0, \infty)\)'da süreklidir.</p>
      <p><strong>\(k\). türev için aynı hesap (\(k \in \mathbb{N}\)):</strong> \(\frac{\partial^k}{\partial x^k}\bigl(f(t)e^{-xt}\bigr) = (-t)^k f(t) e^{-xt}\). Mutlak değerde \(|(-t)^k f(t)| = t^k |f(t)| \le C(t^k + t^{m+k})\). Adım 3'teki \(t^n e^{-at} \le \frac{n!}{a^n}\) eşitsizliğini \(a = \frac{x_0}{4}\) için \(n = k\) ve \(n = m+k\) değerlerine uygulayalım:</p>
      \[ \begin{aligned} \left|(-t)^k f(t)\,e^{-xt}\right| &\le C\bigl(t^k + t^{m+k}\bigr)e^{-at}\cdot e^{-at} \\ &\le \underbrace{C\left(\frac{k!}{a^k} + \frac{(m+k)!}{a^{m+k}}\right)}_{=:\,c_k}\exp\left(-\frac{1}{4}x_0 t\right) =: G_k(t), \end{aligned} \]
      <p>ve \(\int_0^\infty G_k(t)\,dt = \frac{4c_k}{x_0} < \infty\). Satz 3.5'i (2. kısım) \(k = 1, 2, \dots\) için tümevarımla uygulayarak \(F \in C^\infty(0, \infty)\) ve \(F^{(k)}(x) = \int_0^\infty (-t)^k f(t)\,e^{-xt}\,dt\) elde edilir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem \(k = 0\) hem genel \(k \in \mathbb{N}\) için majorant sabitini (\(c\) ve \(c_k\)) ve integrali (\(\frac{4c}{x_0}, \frac{4c_k}{x_0}\)) eksiksiz hesapladık. Sınavda Laplace veya üstel-sönümlü bir integralin sürekliliği/türevlenebilirliği sorulduğunda bu "üssü ikiye bölme + \(e^{at} \ge (at)^m/m!\)" taktiği en güvenilir silahtır.</div>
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
      <p>2. İntegrandın \(y\)'ye göre kısmi türevi (\(x\) sabit): \(\frac{\partial}{\partial y}\bigl(e^{-xy}\bigr) = e^{-xy}\cdot\frac{\partial}{\partial y}(-xy) = -x e^{-xy}\).</p>
      <p>3. Sınır değerleri (yalnızca \(x\) yerine sınır yazılır, \(y\) kalır): \(f(\beta(y), y) = e^{-(y^2)y} = e^{-y^3}\) ve \(f(\alpha(y), y) = e^{-(y)y} = e^{-y^2}\).</p>
      <p>4. Satz 3.3 (Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\)) formülüne yerleştirelim:</p>
      \[ F'(y) = \int_{y}^{y^2} \bigl(-x e^{-xy}\bigr)\,dx + e^{-y^3}\cdot (2y) - e^{-y^2}\cdot 1. \]
      <p>5. \(y = 1\) noktasını yerine koyalım. Alt ve üst sınırlar \(\alpha(1) = 1\) ve \(\beta(1) = 1\) eşit olduğundan integral terimi sıfırdır:</p>
      \[ \begin{aligned} F'(1) &= \underbrace{\int_1^1 (-x e^{-x})\,dx}_{=\,0} + e^{-1^3}\cdot 2(1) - e^{-1^2}\cdot 1 \\ &= 2e^{-1} - e^{-1} = e^{-1} = \frac{1}{e}. \end{aligned} \]
      <p><strong>b) El İle Sağlama (Doğrudan İntegral + Bölüm Türevi):</strong></p>
      <p>\(y > 0\) sabitken \(x\)'e göre ilkel fonksiyon \(\int e^{-xy}\,dx = -\frac{1}{y}e^{-xy}\)'dir (türev kontrolü: \(\frac{\partial}{\partial x}\left(-\frac{1}{y}e^{-xy}\right) = -\frac{1}{y}(-y)e^{-xy} = e^{-xy}\)). Üst ve alt sınırları yerine koyalım:</p>
      \[ \begin{aligned} F(y) &= \left[-\frac{1}{y}e^{-xy}\right]_{x=y}^{x=y^2} \\ &= \left(-\frac{1}{y}e^{-y^2 \cdot y}\right) - \left(-\frac{1}{y}e^{-y \cdot y}\right) \\ &= -\frac{1}{y}e^{-y^3} + \frac{1}{y}e^{-y^2} = \frac{e^{-y^2} - e^{-y^3}}{y}. \end{aligned} \]
      <p>Bölüm kuralı \(\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}\) için bileşenleri tek tek yazalım:</p>
      \[ \begin{aligned} u(y) &= e^{-y^2} - e^{-y^3} \implies u'(y) = (-2y)e^{-y^2} - (-3y^2)e^{-y^3} = -2y e^{-y^2} + 3y^2 e^{-y^3}, \\ v(y) &= y \implies v'(y) = 1. \end{aligned} \]
      <p>Yerine koyup parantezleri dağıtalım ve ortak üstel çarpanları toplayalım:</p>
      \[ \begin{aligned} F'(y) &= \frac{\bigl(-2y e^{-y^2} + 3y^2 e^{-y^3}\bigr)\cdot y - \bigl(e^{-y^2} - e^{-y^3}\bigr)\cdot 1}{y^2} \\ &= \frac{-2y^2 e^{-y^2} + 3y^3 e^{-y^3} - e^{-y^2} + e^{-y^3}}{y^2} \\ &= \frac{(3y^3 + 1)e^{-y^3} - (2y^2 + 1)e^{-y^2}}{y^2}. \end{aligned} \]
      <p>\(y = 1\) yazalım: \(F'(1) = \frac{(3\cdot 1 + 1)e^{-1} - (2\cdot 1 + 1)e^{-1}}{1^2} = \frac{4e^{-1} - 3e^{-1}}{1} = e^{-1} = \frac{1}{e}\). İki yöntem birebir örtüştü!</p>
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
      <p><strong>1. İntegrand ve Süreklilik:</strong> \(f(x, t) = \frac{e^{-xt}}{1+t^2}\) ve \(\frac{\partial f}{\partial x}(x, t) = \frac{-t e^{-xt}}{1+t^2}\) fonksiyonları \((0, \infty) \times [0, \infty)\) üzerinde süreklidir (payda \(1 + t^2 \ge 1 > 0\)).</p>
      <p>\(x > 0\) ve \(t \ge 0\) için \(xt \ge 0 \implies -xt \le 0 \implies 0 < e^{-xt} \le e^0 = 1\). Dolayısıyla global majorant:</p>
      \[ \begin{aligned} |f(x, t)| &= \frac{e^{-xt}}{1 + t^2} \le \frac{1}{1 + t^2} =: g(t), \\ \int_0^\infty g(t)\,dt &= \lim_{R \to \infty}\int_0^R \frac{1}{1 + t^2}\,dt = \lim_{R \to \infty}\Bigl[\arctan t\Bigr]_{t=0}^{t=R} \\ &= \lim_{R \to \infty}\bigl(\arctan R - \arctan 0\bigr) = \frac{\pi}{2} - 0 = \frac{\pi}{2} < \infty. \end{aligned} \]
      <p>Satz 3.5 (1. kısım) gereği \(F\), \((0, \infty)\)'da süreklidir.</p>
      <p><strong>2. Türev İçin Yerel Majorant:</strong> Keyfi \(x_0 \in (0, \infty)\) sabitleyelim ve \(V(x_0) := \left(\frac{x_0}{2}, \infty\right)\) komşuluğunu seçelim. Her \(x \in V(x_0)\) ve \(t \ge 0\) için \(x > \frac{x_0}{2} \implies -xt \le -\frac{x_0}{2}t \implies e^{-xt} \le e^{-\frac{x_0}{2}t}\) ve ayrıca \(1 + t^2 \ge 1 \implies \frac{1}{1 + t^2} \le 1\) geçerlidir:</p>
      \[ \left|\frac{\partial f}{\partial x}(x, t)\right| = \frac{|-t|\,e^{-xt}}{1 + t^2} = \frac{t\,e^{-xt}}{1 + t^2} \le \frac{t\,e^{-\frac{x_0}{2}t}}{1} = t\,e^{-\frac{x_0}{2}t} =: G(t). \]
      <p><strong>3. Majorant İntegralinin Sonluluğu:</strong> \(a := \frac{x_0}{2} > 0\) koyalım. Kısmi integrasyon (\(\int u\,v' = [uv] - \int u'\,v\)) için parçalar:</p>
      \[ u(t) = t \implies u'(t) = 1, \qquad v'(t) = e^{-at} \implies v(t) = -\frac{1}{a}e^{-at}. \]
      <p>Önce \([0, R]\) üzerinde hesaplayıp ardından \(R \to \infty\) limitini alalım (\(e^{aR} \ge \frac{a^2 R^2}{2} \implies 0 \le R e^{-aR} \le \frac{2}{a^2 R} \to 0\)):</p>
      \[ \begin{aligned} \int_0^R t\,e^{-at}\,dt &= \left[-\frac{t}{a}e^{-at}\right]_{t=0}^{t=R} - \int_0^R 1\cdot\left(-\frac{1}{a}e^{-at}\right)dt \\ &= \left(-\frac{R}{a}e^{-aR} - 0\right) + \frac{1}{a}\left[-\frac{1}{a}e^{-at}\right]_{t=0}^{t=R} \\ &= -\frac{R}{a}e^{-aR} + \frac{1}{a}\left(-\frac{1}{a}e^{-aR} - \left(-\frac{1}{a}e^0\right)\right) \\ &= -\frac{R}{a}e^{-aR} - \frac{1}{a^2}e^{-aR} + \frac{1}{a^2}. \end{aligned} \]
      <p>\(R \to \infty\) iken ilk iki terim \(0\)'a gider; \(a = \frac{x_0}{2}\) yerine koyarsak:</p>
      \[ \int_0^\infty G(t)\,dt = \lim_{R \to \infty}\int_0^R t\,e^{-at}\,dt = \frac{1}{a^2} = \frac{1}{(x_0/2)^2} = \frac{1}{x_0^2 / 4} = \frac{4}{x_0^2} < \infty. \]
      <p><strong>4. Sonuç:</strong> Satz 3.5 (2. kısım) gereği \(F\), \(V(x_0)\)'da \(C^1\)'dir. \(x_0 > 0\) keyfi olduğundan \(F \in C^1(0, \infty)\) ve:</p>
      \[ F'(x) = \int_0^\infty \frac{-t\,e^{-xt}}{1 + t^2}\,dt = -\int_0^\infty \frac{t\,e^{-xt}}{1 + t^2}\,dt. \]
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
      <p>İç integralleri temizce adlandıralım: \(\Psi(x, \gamma) := \int_c^\gamma f(x, y)\,dy\) ve \(\Phi(\beta, y) := \int_a^\beta f(x, y)\,dx\). Bu kısaltmalarla \(h(\beta, \gamma) = \int_a^\beta \Psi(x, \gamma)\,dx - \int_c^\gamma \Phi(\beta, y)\,dy\) olur.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Doğrudan \(h(b, d) = 0\) göstermek zor olduğu için, kutuyu \((a, c)\) köşesinden büyüyen değişken bir dikdörtgen \([a, \beta] \times [c, \gamma]\) olarak düşündük. Eğer \(h\)'nin tüm kısmi türevleri sıfır çıkarsa \(h\) sabit olmak zorundadır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: β'ya Göre Kısmi Türev (HDI + Bemerkung 3.2: kapalı parametre aralığı [c,d] üzerinde de türev–integral yer değiştirme geçerlidir)">
      <p>\(\gamma\) sabitken \(h(\beta, \gamma)\)'nın \(\beta\)'ya göre kısmi türevini iki terime ayrı ayrı alalım:</p>
      <ul>
        <li><strong>Birinci terim:</strong> \(\beta\) yalnızca dış integralin üst sınırıdır. \(x \mapsto \Psi(x, \gamma) = \int_c^\gamma f(x, y)\,dy\) fonksiyonu Bem 3.2 gereği \([a, b]\) üzerinde süreklidir; dolayısıyla HDI ile türev doğrudan integrandı \(x = \beta\)'da verir:
          \[ \frac{\partial}{\partial \beta} \int_a^\beta \Psi(x, \gamma)\,dx = \Psi(\beta, \gamma) = \int_c^\gamma f(\beta, y)\,dy. \]</li>
        <li><strong>İkinci terim:</strong> \(\Phi(\beta, y) = \int_a^\beta f(x, y)\,dx\) fonksiyonu süreklidir ve HDI gereği kısmi türevi \(\frac{\partial \Phi}{\partial \beta}(\beta, y) = f(\beta, y)\) tüm \([a, b] \times [c, d]\)'de var ve süreklidir. O hâlde Bemerkung 3.2 (veya Satz 3.3 — Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\) — sabit sınırlı özel durum) türevi \(y\)-integralinin içine çekmemize izin verir:
          \[ \frac{\partial}{\partial \beta} \int_c^\gamma \Phi(\beta, y)\,dy = \int_c^\gamma \frac{\partial \Phi}{\partial \beta}(\beta, y)\,dy = \int_c^\gamma f(\beta, y)\,dy. \]</li>
      </ul>
      <p>İki terimi birbirinden çıkaralım:</p>
      \[ \frac{\partial h}{\partial \beta}(\beta, \gamma) = \int_c^\gamma f(\beta, y)\,dy - \int_c^\gamma f(\beta, y)\,dy = 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Birinci terimde HDI dıştan, ikinci terimde HDI içten + Parametre İntegrali kuralı dıştan vurdu ve iki sonuç birebir aynı çıkıp birbirini sıfırladı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: γ'ya Göre Kısmi Türev ve h(a, c) = 0 İle Kapanış">
      <p>Şimdi \(\beta\) sabitken \(\gamma\)'ya göre kısmi türevi iki terime ayrı ayrı hesaplayalım:</p>
      <ul>
        <li><strong>Birinci terim:</strong> \(\Psi(x, \gamma) = \int_c^\gamma f(x, y)\,dy\) için HDI ile \(\frac{\partial \Psi}{\partial \gamma}(x, \gamma) = f(x, \gamma)\) var ve süreklidir. Bemerkung 3.2 (kapalı parametre aralığı \([c,d]\) üzerinde de türev–integral yer değiştirme geçerlidir) ile türevi \(x\)-integralinin içine çekeriz:
          \[ \frac{\partial}{\partial \gamma}\int_a^\beta \Psi(x, \gamma)\,dx = \int_a^\beta \frac{\partial \Psi}{\partial \gamma}(x, \gamma)\,dx = \int_a^\beta f(x, \gamma)\,dx. \]</li>
        <li><strong>İkinci terim:</strong> \(\gamma\) dış integralin üst sınırıdır ve \(y \mapsto \Phi(\beta, y) = \int_a^\beta f(x, y)\,dx\) Bem 3.2 gereği süreklidir. Doğrudan HDI uygularız:
          \[ \frac{\partial}{\partial \gamma}\int_c^\gamma \Phi(\beta, y)\,dy = \Phi(\beta, \gamma) = \int_a^\beta f(x, \gamma)\,dx. \]</li>
      </ul>
      <p>İki terimin farkı yine sıfırdır:</p>
      \[ \frac{\partial h}{\partial \gamma}(\beta, \gamma) = \int_a^\beta f(x, \gamma)\,dx - \int_a^\beta f(x, \gamma)\,dx = 0. \]
      <p><strong>Sabitlik ve kapanış:</strong> Her \((\beta, \gamma) \in [a, b] \times [c, d]\) için önce yatay, sonra dikey yolda 1D HDI uygulayalım:</p>
      \[ \begin{aligned} h(\beta, \gamma) - h(a, c) &= \Bigl(h(\beta, \gamma) - h(\beta, c)\Bigr) + \Bigl(h(\beta, c) - h(a, c)\Bigr) \\ &= \int_c^\gamma \underbrace{\frac{\partial h}{\partial t}(\beta, t)}_{=\,0}\,dt + \int_a^\beta \underbrace{\frac{\partial h}{\partial s}(s, c)}_{=\,0}\,ds = 0 + 0 = 0. \end{aligned} \]
      <p>Dolayısıyla \(h(\beta, \gamma) = h(a, c)\). Alt ve üst sınırlar çakıştığında \(h(a, c) = \int_a^a (\dots)\,dx - \int_c^c (\dots)\,dy = 0 - 0 = 0\) olduğundan \((\beta, \gamma) = (b, d)\) için \(h(b, d) = 0\) çıkar!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(h(b, d) = 0\) demek, iki farklı sıradaki integralin farkının sıfır, yani birbirine eşit olması demektir. Kap 3.1'de ispatladığımız parametre integrali teoremi, Fubini'nin kalbi oldu!</div>
    </div>
  </div>

  <h3>Beispiel 3.10 — Doğru Sıra Seçmenin Mucizesi (Skript S. 25–26)</h3>
  <p>Şu çift integrali hesaplayalım: \(I = \int_0^{2\pi} \int_0^{2\pi} x \cos(xy)\,dx\,dy\).</p>
  <div class="stepper">
    <div class="step-item" data-step-title="Akıllı Sıra (Önce y, Sonra x) — Adım 1: İç İntegral">
      <p>Fubini (Satz 3.9 — Fubini teoremi: kutu üzerinde sürekli \(f\) için \(\int_c^d\!\left(\int_a^b f\,dx\right)dy = \int_a^b\!\left(\int_c^d f\,dy\right)dx\)) gereği kutu \([0, 2\pi] \times [0, 2\pi]\) üzerinde önce \(y\)'ye göre integre edebiliriz. Sabit \(x \in [0, 2\pi]\) için \(y\)'ye göre türev kontrolü yapalım: \(\frac{\partial}{\partial y}\bigl(\sin(xy)\bigr) = \cos(xy)\cdot x = x\cos(xy)\). Dolayısıyla \(y\)'ye göre ilkel fonksiyon doğrudan \(\sin(xy)\)'dir (ayrıca \(x = 0\) için integrand \(0\), \(\sin(2\pi\cdot 0) = 0\) olduğundan formül \(x = 0\)'da da geçerlidir):</p>
      \[ \begin{aligned} \int_0^{2\pi} x \cos(xy)\,dy &= \Bigl[\sin(xy)\Bigr]_{y=0}^{y=2\pi} \\ &= \sin(x \cdot 2\pi) - \sin(x \cdot 0) \\ &= \sin(2\pi x) - 0 = \sin(2\pi x). \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x\) katsayısı, \(\cos(xy)\)'nin içindeki \(y\) katsayısı olduğu için zincir kuralının tam tersi otomatik olarak çalıştı — kısmi integrasyona hiç gerek kalmadı!</div>
    </div>
    <div class="step-item" data-step-title="Akıllı Sıra — Adım 2: Dış İntegral ve Yarım Açı Özdeşliği">
      <p>Şimdi sonucu \(x \in [0, 2\pi]\) üzerinden integre edelim. \(w = 2\pi x \implies dw = 2\pi\,dx \implies dx = \frac{dw}{2\pi}\) dönüşümüyle (veya doğrudan \(\frac{d}{dx}\left(-\frac{\cos(2\pi x)}{2\pi}\right) = \sin(2\pi x)\) ilkel fonksiyonuyla; sınırlar \(x = 0 \to 2\pi\cdot 0 = 0\) ve \(x = 2\pi \to 2\pi\cdot 2\pi = 4\pi^2\)):</p>
      \[ \begin{aligned} I &= \int_0^{2\pi} \sin(2\pi x)\,dx = \left[-\frac{\cos(2\pi x)}{2\pi}\right]_{x=0}^{x=2\pi} \\ &= \left(-\frac{\cos(2\pi \cdot 2\pi)}{2\pi}\right) - \left(-\frac{\cos(0)}{2\pi}\right) \\ &= -\frac{\cos(4\pi^2)}{2\pi} + \frac{1}{2\pi} = \frac{1 - \cos(4\pi^2)}{2\pi}. \end{aligned} \]
      <p>Şimdi trigonometrik çift-açı / yarım-açı özdeşliğini kullanalım: \(\cos(2\theta) = 1 - 2\sin^2\theta \implies 1 - \cos(2\theta) = 2\sin^2\theta\). Burada \(2\theta = 4\pi^2 \implies \theta = 2\pi^2\) yerine yazılır ve \(2\)'ler sadeleşir:</p>
      \[ I = \frac{2\sin^2(2\pi^2)}{2\pi} = \frac{1}{\pi}\sin^2(2\pi^2). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript S. 25'teki tam kapalı forma ulaştık. \(4\pi^2\) tam sayı katı \(2\pi\) DEĞİLDİR (\(2\pi \approx 6{,}28\) tam sayı değil!), bu yüzden \(\cos(4\pi^2) \neq 1\) — sakın \(0\) yazma!</div>
    </div>
    <div class="step-item" data-step-title="Skript S. 26 Meydan Okuması: Önce x Yapsaydık Ne Olurdu?">
      <p>Önce \(x\)'e göre integre etmek isteseydik (\(y > 0\) sabitken), \(x \cos(xy)\) çarpımına kısmi integrasyon (\(\int u\,v' = [uv] - \int u'\,v\)) yapmamız gerekirdi:</p>
      \[ u(x) = x \implies u'(x) = 1, \qquad v'(x) = \cos(xy) \implies v(x) = \frac{\sin(xy)}{y}. \]
      <p>Sınırları tek tek yerine yazalım ve kalan sinüs integralini hesaplayalım:</p>
      \[ \begin{aligned} \int_0^{2\pi} x\cos(xy)\,dx &= \left[x\cdot\frac{\sin(xy)}{y}\right]_{x=0}^{x=2\pi} - \int_0^{2\pi} 1\cdot\frac{\sin(xy)}{y}\,dx \\ &= \left(\frac{2\pi\sin(2\pi y)}{y} - 0\right) - \frac{1}{y}\left[-\frac{\cos(xy)}{y}\right]_{x=0}^{x=2\pi} \\ &= \frac{2\pi\sin(2\pi y)}{y} + \frac{1}{y^2}\Bigl(\cos(2\pi y) - \cos(0)\Bigr) \\ &= \frac{2\pi\sin(2\pi y)}{y} + \frac{\cos(2\pi y) - 1}{y^2}. \end{aligned} \]
      <p>Bu karmaşık ifadeyi \(y\)'ye göre integre etmek ilk bakışta korkutucudur; ancak \(g(y) := \frac{1 - \cos(2\pi y)}{y}\) fonksiyonuna bölüm türevi uygularsak:</p>
      \[ \begin{aligned} g'(y) &= \frac{\bigl(0 - (-\sin(2\pi y))\cdot 2\pi\bigr)\cdot y - \bigl(1 - \cos(2\pi y)\bigr)\cdot 1}{y^2} \\ &= \frac{2\pi y\sin(2\pi y)}{y^2} - \frac{1 - \cos(2\pi y)}{y^2} = \frac{2\pi\sin(2\pi y)}{y} + \frac{\cos(2\pi y) - 1}{y^2}! \end{aligned} \]
      <p>Alt sınırda L'Hôpital ile \(\lim_{y \searrow 0} g(y) = \lim_{y \searrow 0} \frac{1 - \cos(2\pi y)}{y} = \lim_{y \searrow 0}\frac{2\pi\sin(2\pi y)}{1} = 0\) olduğundan:</p>
      \[ I = \int_0^{2\pi} g'(y)\,dy = g(2\pi) - \lim_{y \searrow 0} g(y) = \frac{1 - \cos(4\pi^2)}{2\pi} - 0 = \frac{1}{\pi}\sin^2(2\pi^2). \]
      <p>Ders açık: <strong>Sınavda integral başlamadan önce 5 saniye dur ve hangi değişkenin daha kolay ilkel fonksiyon verdiğine bak!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript S. 26'daki "şimdi önce \(x\)'e göre deneyin" uyarısını kısmi integrasyon + bölüm türevi tersi + L'Hôpital ile tek adım atlamadan çözerek Fubini'nin sınavda neden dakikalar kazandırdığını kanıtladık.</div>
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
    <div class="step-item" data-step-title="Adım 1: Koniyi Yerleştir ve Benzer Üçgenlerle r(z) Yarıçapını Bul">
      <p>Taban yarıçapı \(R\) ve yüksekliği \(H\) olan dairesel dik koniyi tepesi \(z = 0\) orijininde, tabanı \(z = H\) düzleminde olacak biçimde eksen boyunca dikleştirelim. Koninin düşey bir eksen kesitine baktığımızda, iki dik üçgen görürüz: tepeden \(z \in [0, H]\) yüksekliğine kadar uzanan küçük dik üçgenin dik kenarları \(z\) ve \(r(z)\), tüm koniyi kapsayan büyük dik üçgenin dik kenarları ise \(H\) ve \(R\)'dir. Aynı tepe açısını paylaştıklarından bu iki üçgen <strong>benzerdir</strong>:</p>
      \[ \frac{r(z)}{R} = \frac{z}{H} \quad \Longrightarrow \quad r(z) = \frac{R}{H}\,z. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tepesi \(z=0\)'da olunca orantı \(z/H\) doğrudan sade çıktı (tabanı \(z=0\)'da koysaydık \((H-z)/H\) ile de aynı sonuç çıkardı).</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Kesit Alanı A(z) = π r(z)² ve Cavalieri İntegrali">
      <p>\(z\) yüksekliğindeki yatay kesit, yarıçapı \(r(z) = \frac{R}{H}z\) olan bir dairedir. Kesit alanını açıkça açalım:</p>
      \[ A(z) = \pi\bigl(r(z)\bigr)^2 = \pi\left(\frac{R}{H}\,z\right)^2 = \pi\cdot\frac{R^2}{H^2}\,z^2 = \frac{\pi R^2}{H^2}\,z^2. \]
      <p>Şimdi Cavalieri formülüne koyup \(z\)-den bağımsız \(\frac{\pi R^2}{H^2}\) sabitini integral dışına alalım:</p>
      \[ \begin{aligned} \operatorname{vol}(K) &= \int_0^H A(z)\,dz = \int_0^H \frac{\pi R^2}{H^2}\,z^2\,dz \\ &= \frac{\pi R^2}{H^2} \int_0^H z^2\,dz = \frac{\pi R^2}{H^2} \left[\frac{z^3}{3}\right]_{z=0}^{z=H} \\ &= \frac{\pi R^2}{H^2}\left(\frac{H^3}{3} - \frac{0^3}{3}\right) = \frac{\pi R^2}{H^2}\cdot\frac{H^3}{3} = \frac{\pi}{3} R^2 H. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sabit çarpan \(\frac{\pi R^2}{H^2}\) integral dışına çıktı; üst sınır \(z = H\) eksi alt sınır \(z = 0\) sonrası \(\frac{H^3}{H^2} = H\) sadeleşmesiyle ünlü koni hacim formülü elde edildi. (Sağlama: Birim kontrolü \([R^2 H] = \text{m}^3\) ve koni, aynı tabanlı \(\pi R^2 H\) silindirin tam \(1/3\)'üdür!)</div>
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
        \[ |D| = \int_D 1\,dx\,dy = \int_c^d \left(\int_{\alpha(y)}^{\beta(y)} 1\,dx\right)dy = \int_c^d \Bigl[x\Bigr]_{\alpha(y)}^{\beta(y)}\,dy = \int_c^d \underbrace{\bigl(\beta(y) - \alpha(y)\bigr)}_{=\,\ell(y)}\,dy, \]
        \[ \left|\int_D f(x, y)\,dx\,dy\right| \le |D| \sup_{(x,y) \in D} |f(x, y)|. \]</li>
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
    <p>Kapalı birim daire \(D = \{(x, y) \in \mathbb{R}^2 : x^2 + y^2 \le 1\}\) eşitsizliğini \(x\) için çözelim: \(x^2 \le 1 - y^2\). Sol taraf \(x^2 \ge 0\) olduğundan \(1 - y^2 \ge 0 \iff y^2 \le 1 \iff -1 \le y \le 1\) gerekir. Her sabit \(y \in [-1, 1]\) için karekök alırsak \(|x| \le \sqrt{1 - y^2}\), yani Typ I Normalbereich olarak:</p>
    \[ \alpha(y) = -\sqrt{1 - y^2} \;\le\; x \;\le\; +\sqrt{1 - y^2} = \beta(y), \qquad y \in [-1, 1]. \]
    <p><strong>Nazik Skript S. 29 Düzeltme Notu:</strong> Skript S. 29'da \(\alpha(y) = \sqrt{1-y^2}\) ve \(\beta(y) = -\sqrt{1-y^2}\) şeklinde eksi işareti yanlışlıkla ters yazılmıştır; \(\alpha(y) \le x \le \beta(y)\) olabilmesi için sol/alt sınır \(\alpha(y) = -\sqrt{1-y^2}\), sağ/üst sınır \(\beta(y) = +\sqrt{1-y^2}\) olmalıdır!</p>
    <p><strong>Neden tek başına "regulär" değildir?</strong> \(\beta(y) = (1 - y^2)^{1/2}\) fonksiyonunun zincir kuralıyla türevini alalım:</p>
    \[ \beta'(y) = \frac{1}{2}(1 - y^2)^{-1/2}\cdot(-2y) = \frac{-y}{\sqrt{1 - y^2}}. \]
    <p>\(y \to \pm 1\) iken payda \(\sqrt{1 - y^2} \to 0^+\) olduğundan \(|\beta'(y)| \to \infty\) olur (uç noktalarda teğet dikeydir, türevlenebilirlik bozulur). Ama daireyi (örneğin ortadaki kare + 4 kenar şapkası gibi) uygun biçimde sonlu sayıda regulärer Normalbereich'e bölerek \(D\)'nin bir <strong>regulärer Bereich</strong> olduğunu gösterebiliriz!</p>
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
      <p>Kesişimdeki her \((x, y, z) \in M\) noktası aynı anda beş eşitsizliği sağlar: \(x \ge 0,\; y \ge 0,\; z \ge 0\), \(x^2 + y^2 \le 1\) ve \(x^2 + z^2 \le 1\). Dikkat et: hem \(y\) hem \(z\), yalnızca \(x\) cinsinden üstten sınırlanır!</p>
      <ul>
        <li><strong>\(x\) aralığı:</strong> \(y^2 \ge 0\) olduğundan \(x^2 \le x^2 + y^2 \le 1\) ve \(x \ge 0 \implies 0 \le x \le 1\).</li>
        <li><strong>Sabit \(x \in [0, 1]\) için \(y\):</strong> \(y^2 \le 1 - x^2\) ve \(y \ge 0\) olduğundan karekök alınır: \(0 \le y \le \sqrt{1 - x^2}\).</li>
        <li><strong>Sabit \(x \in [0, 1]\) için \(z\):</strong> \(z^2 \le 1 - x^2\) ve \(z \ge 0\) olduğundan aynı şekilde: \(0 \le z \le \sqrt{1 - x^2}\).</li>
      </ul>
      <p>Yazımı temiz tutmak için \(s := \sqrt{1 - x^2}\) kısaltmasını kullanalım (buradan \(s^2 = 1 - x^2\) olur). Üç katlı integralimiz:</p>
      \[ I = \int_0^1 \left(\int_0^s \left(\int_0^s (x^2 + y^2 + z^2)\,dz\right)dy\right)dx. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> En dış değişken olarak \(x\)'i seçmek harika bir hamledir, çünkü hem \(y\) hem \(z\) üst sınırı doğrudan \(s = \sqrt{1 - x^2}\) olur; hiç ekstra kök kesişimi veya parçalama gerekmez!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: En İç İntegral (z'ye Göre, 0 → s)">
      <p>\(x\) ve \(y\) sabit tutulduğundan \(x^2 + y^2\) sayısı \(z\)'ye göre sabittir (\(\int c\,dz = c z\) ve \(\int z^2\,dz = \frac{z^3}{3}\)). Üst sınır \(z = s\) eksi alt sınır \(z = 0\) yazalım:</p>
      \[ \begin{aligned} I_1(x, y) &= \int_0^s (x^2 + y^2 + z^2)\,dz = \left[(x^2 + y^2)z + \frac{z^3}{3}\right]_{z=0}^{z=s} \\ &= \left((x^2 + y^2)s + \frac{s^3}{3}\right) - \left((x^2 + y^2)\cdot 0 + \frac{0^3}{3}\right) \\ &= x^2 s + y^2 s + \frac{s^3}{3}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Alt sınır \(z = 0\) her terimi sıfırladığı için yalnızca \(z = s\) değeri kaldı ve parantezi dağıtarak \(y\)'ye göre integre etmeye hazır hâle getirdik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Orta İntegral (y'ye Göre, 0 → s) — Karekökler Yok Oluyor!">
      <p>Şimdi \(x\) (ve dolayısıyla \(s = \sqrt{1 - x^2}\)) sabit tutularak \(y \in [0, s]\) üzerinden integre edelim. İlk terim \(x^2 s\) ile son terim \(\frac{s^3}{3}\) sabit olduğundan yanlarına birer \(y\) alır; ortadaki \(s y^2\) ise \(s\frac{y^3}{3}\) olur:</p>
      \[ \begin{aligned} I_2(x) &= \int_0^s \left(x^2 s + s\,y^2 + \frac{s^3}{3}\right)dy = \left[x^2 s\,y + s\cdot\frac{y^3}{3} + \frac{s^3}{3}\,y\right]_{y=0}^{y=s} \\ &= \left(x^2 s\cdot s + s\cdot\frac{s^3}{3} + \frac{s^3}{3}\cdot s\right) - (0 + 0 + 0) \\ &= x^2 s^2 + \frac{s^4}{3} + \frac{s^4}{3} = x^2 s^2 + \frac{2}{3}s^4. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Muhteşem bir sadeleşme oldu: \(s = \sqrt{1-x^2}\) yalnızca <strong>çift üslerle</strong> (\(s^2\) ve \(s^4\)) ortaya çıktı! Yani tüm karekökler kendiliğinden kayboldu!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: s² = 1 − x² Yerine Koy ve Polinomu Aç">
      <p>\(s^2 = 1 - x^2\) ve binom açılımıyla \(s^4 = (s^2)^2 = (1 - x^2)^2 = 1^2 - 2\cdot 1\cdot x^2 + (x^2)^2 = 1 - 2x^2 + x^4\) ifadelerini \(I_2(x)\)'e yerleştirelim, parantezleri dağıtalım ve aynı dereceli terimleri payda eşitleyerek toplayalım:</p>
      \[ \begin{aligned} I_2(x) &= x^2(1 - x^2) + \frac{2}{3}(1 - 2x^2 + x^4) \\ &= x^2 - x^4 + \frac{2}{3} - \frac{4}{3}x^2 + \frac{2}{3}x^4 \\ &= \frac{2}{3} + \left(\frac{3}{3} - \frac{4}{3}\right)x^2 + \left(-\frac{3}{3} + \frac{2}{3}\right)x^4 \\ &= \frac{2}{3} - \frac{1}{3}x^2 - \frac{1}{3}x^4. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Benzer terimleri (\(x^2\) ve \(x^4\)) payda eşitleyerek topladık. Hızlı kontrol: \(x = 1\) koyunca \(\frac{2}{3} - \frac{1}{3} - \frac{1}{3} = 0\) çıkıyor, ki \(x = 1\)'de \(s = 0\) olduğundan \(I_2(1) = 0\) olmak zorundadır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 5: En Dış İntegral (x'e Göre, 0 → 1) ve Ortak Payda 45 → I = 22/45">
      <p>Son olarak elde ettiğimiz polinomu \([0, 1]\) üzerinde integre edelim (\(\int x^k\,dx = \frac{x^{k+1}}{k+1}\)):</p>
      \[ \begin{aligned} I &= \int_0^1 \left(\frac{2}{3} - \frac{1}{3}x^2 - \frac{1}{3}x^4\right)dx = \left[\frac{2}{3}x - \frac{1}{3}\cdot\frac{x^3}{3} - \frac{1}{3}\cdot\frac{x^5}{5}\right]_{x=0}^{x=1} \\ &= \left(\frac{2}{3}\cdot 1 - \frac{1}{9}\cdot 1^3 - \frac{1}{15}\cdot 1^5\right) - (0 - 0 - 0) \\ &= \frac{2}{3} - \frac{1}{9} - \frac{1}{15}. \end{aligned} \]
      <p>\(3, 9, 15\) sayılarının en küçük ortak katı \(45\)'tir (\(3 \cdot 15 = 45\), \(9 \cdot 5 = 45\), \(15 \cdot 3 = 45\)). Her kesri genişletip çıkaralım:</p>
      \[ I = \frac{2 \cdot 15}{3 \cdot 15} - \frac{1 \cdot 5}{9 \cdot 5} - \frac{1 \cdot 3}{15 \cdot 3} = \frac{30}{45} - \frac{5}{45} - \frac{3}{45} = \frac{30 - 5 - 3}{45} = \frac{22}{45}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript S. 30'daki \(I = \frac{22}{45}\) (22/45) sonucuna tek bir adım dahi atlamadan ulaştık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung) — I = 22/45 Mantıklı mı?</div>
    <p>Önce \(M\)'nin hacmini hesaplayalım (\(f \equiv 1\)): \(\operatorname{vol}(M) = \int_0^1 \int_0^s \int_0^s 1\,dz\,dy\,dx = \int_0^1 s\cdot s\,dx = \int_0^1 (1 - x^2)\,dx = \left[x - \frac{x^3}{3}\right]_0^1 = 1 - \frac{1}{3} = \frac{2}{3}\). Bölge içinde \(x^2 + y^2 \le 1\) ve \(z^2 \le 1\) olduğundan \(0 \le x^2 + y^2 + z^2 \le 2\) sağlanır. Lemma 3.12 (çok katlı integralin doğrusallığı, monotonluğu ve standart tahmini: \(\left|\int_Q f\,d\mathbf{x}\right| \le \sup_Q |f|\cdot\operatorname{vol}(Q)\)) tahminiyle \(0 < I \le \frac{2}{3}\cdot 2 = \frac{4}{3} \approx 1{,}33\) olmalıdır; bulduğumuz \(22/45 \approx 0{,}489\) bu aralığın tam ortasında ve son derece tutarlıdır!</p>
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
      <p><strong>Adım 1 (Bölgeyi Eşitsizlik Zincirine Çevir):</strong> Mevcut Typ II sınırları \(0 \le x \le 1\) ve \(x \le y \le 1\)'dir. Bu iki koşul birlikte tek bir eşitsizlik zinciri oluşturur: \(0 \le x \le y \le 1\) (köşeleri \((0,0)\), \((0,1)\) ve \((1,1)\) olan dik üçgen).</p>
      <p><strong>Adım 2 (Typ I'e Çevir — Yatay Şeritler):</strong> Aynı \(0 \le x \le y \le 1\) zincirini bu kez \(y\) dışarıda kalacak şekilde okuyalım: \(y\) tüm değerleri \(0 \le y \le 1\) aralığında tarar; her sabit \(y\) için \(x\) soldaki \(x = 0\) ekseninden sağdaki \(x = y\) doğrusuna uzanır: \(0 \le x \le y\). (Test: \(y = 0{,}5\) için \(0 \le x \le 0{,}5\), alt sınır \(\le\) üst sınır!)</p>
      <p><strong>Adım 3 (İç İntegral — \(x\)'e Göre):</strong> \(e^{y^2}\) ifadesi \(x\)'e bağlı olmadığından sabit çarpan olarak dışarı çıkar:</p>
      \[ \begin{aligned} \int_0^y e^{y^2}\,dx &= e^{y^2} \int_0^y 1\,dx = e^{y^2} \Bigl[x\Bigr]_{x=0}^{x=y} \\ &= e^{y^2}(y - 0) = y\,e^{y^2}. \end{aligned} \]
      <p><strong>Adım 4 (Dış İntegral — \(y\)'ye Göre Değişken Değiştirme):</strong> \(u = y^2\) seçelim. Türevi \(\frac{du}{dy} = 2y \implies du = 2y\,dy \implies y\,dy = \frac{1}{2}\,du\). Yeni sınırlar: \(y = 0 \implies u = 0^2 = 0\); \(y = 1 \implies u = 1^2 = 1\):</p>
      \[ \begin{aligned} I &= \int_0^1 y\,e^{y^2}\,dy = \int_0^1 e^u\cdot\frac{1}{2}\,du \\ &= \frac{1}{2}\Bigl[e^u\Bigr]_{u=0}^{u=1} = \frac{1}{2}\bigl(e^1 - e^0\bigr) = \frac{e - 1}{2}. \end{aligned} \]
      <p><strong>El İle Sağlama:</strong> Üçgenin alanı \(|D| = \frac{1 \cdot 1}{2} = \frac{1}{2}\). Üçgen üzerinde \(0 \le y \le 1 \implies 1 = e^0 \le e^{y^2} \le e^1 \approx 2{,}72\) olduğundan Satz 3.18 (Normalbereich üzerinde integral, alan \(|D| = \int_D 1\,dx\,dy\) ve tahmin \(\left|\int_D f\right| \le \sup_D |f|\cdot |D|\)) tahminiyle \(0{,}5 \le I \le 1{,}36\) olmalıdır. Bulduğumuz \(\frac{e - 1}{2} \approx 0{,}86\) tam bu aralığın ortasındadır!</p>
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
      <p><strong>Adım 1 (3D Sınırları Eşitsizliklerden Çıkar):</strong> \(x, y, z \ge 0\) ve \(x + y + z \le 1\) koşullarını içten dışa çözelim:</p>
      <ul>
        <li><strong>\(z\) sınırı:</strong> \(z \le 1 - x - y\) ve \(z \ge 0 \implies 0 \le z \le 1 - x - y\).</li>
        <li><strong>\(y\) sınırı (taban üçgeni):</strong> \(z\)-aralığının boş olmaması için \(1 - x - y \ge 0 \iff y \le 1 - x\) gerekir; \(y \ge 0\) ile birlikte \(0 \le y \le 1 - x\).</li>
        <li><strong>\(x\) sınırı:</strong> \(y\)-aralığının boş olmaması için \(1 - x \ge 0 \iff x \le 1\) gerekir; \(x \ge 0\) ile birlikte \(0 \le x \le 1\).</li>
      </ul>
      <p><strong>Adım 2 (En İç \(z\)-İntegrali):</strong> \(x, y\) sabit tutularak \(z\)'ye göre integre edilir:</p>
      \[ \begin{aligned} \int_0^{1-x-y} z\,dz &= \left[\frac{z^2}{2}\right]_{z=0}^{z=1-x-y} \\ &= \frac{(1 - x - y)^2}{2} - \frac{0^2}{2} = \frac{1}{2}(1 - x - y)^2. \end{aligned} \]
      <p><strong>Adım 3 (Orta \(y\)-İntegrali):</strong> \(x\) sabitken \(u = 1 - x - y\) dönüşümü yapalım. Diferansiyel \(du = -dy \implies dy = -du\). Yeni sınırlar: \(y = 0 \implies u = 1 - x\); \(y = 1 - x \implies u = 1 - x - (1 - x) = 0\). Eksi işareti integral sınırlarını ters çevirir (\(-\int_{1-x}^0 = +\int_0^{1-x}\)):</p>
      \[ \begin{aligned} \int_0^{1-x} \frac{1}{2}(1 - x - y)^2\,dy &= \int_{1-x}^{0} \frac{1}{2}u^2\,(-du) = \frac{1}{2}\int_0^{1-x} u^2\,du \\ &= \frac{1}{2}\left[\frac{u^3}{3}\right]_{u=0}^{u=1-x} = \frac{1}{2}\left(\frac{(1 - x)^3}{3} - 0\right) = \frac{1}{6}(1 - x)^3. \end{aligned} \]
      <p><strong>Adım 4 (En Dış \(x\)-İntegrali):</strong> \(w = 1 - x \implies dw = -dx \implies dx = -dw\). Yeni sınırlar: \(x = 0 \implies w = 1\); \(x = 1 \implies w = 0\):</p>
      \[ \begin{aligned} \int_0^1 \frac{1}{6}(1 - x)^3\,dx &= \frac{1}{6}\int_1^0 w^3\,(-dw) = \frac{1}{6}\int_0^1 w^3\,dw \\ &= \frac{1}{6}\left[\frac{w^4}{4}\right]_{w=0}^{w=1} = \frac{1}{6}\left(\frac{1^4}{4} - \frac{0^4}{4}\right) = \frac{1}{6}\cdot\frac{1}{4} = \frac{1}{24}. \end{aligned} \]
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
