window.HM3_UK_SECTIONS = window.HM3_UK_SECTIONS || {};

/* ============================================================================
   SECTION 6: ÜBUNGSBLATT 5 (06.11.2026 — TEIL A: A17–A20 + TEIL B KGÜ: B10–B12)
============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b5'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">Übungsblatt 5 • WiSe 2026/27 (06.11.2026)</span>
    <span class="hero-tag">Teil A: A17–A20 (Globalübung)</span>
    <span class="hero-tag">Teil B: B10–B12 (KGÜ • 09.11–13.11.2026)</span>
    <span class="hero-tag">Hesap Makinesiz • 7 Tam Çözüm</span>
  </div>
  <h1>Übungsblatt 5 — Vektorpotentiale, Gauß-Integral, Unstetiges \(\Phi(s)\), 27-Eck &amp; Coulomb</h1>
  <p>Bu hafta analiz ile topolojinin en görkemli buluşmasını yaşıyoruz! <strong>Teil A</strong>'da kaynaksız (\(\operatorname{div}\mathbf{F}=0\)) alanlara integral formülüyle vektör potansiyel inşa edecek (<strong>A17</strong>), istatistiğin ve fiziğin bel kemiği olan <strong>Gauß hata integralini</strong> \(\int_0^\infty e^{-x^2}dx = \frac{\sqrt{\pi}}{2}\) sıfırdan kanıtlayacak (<strong>A18</strong>), \(s=1\)'de sıçrama yapan çarpıcı bir parametre integralini eğri integraliyle saniyede çözecek (<strong>A19</strong>) ve Gauß–Fourier dönüşümünü tamamlayacağız (<strong>A20</strong>). <strong>Teil B (KGÜ)</strong>'de ise açık 27-gen homotopisi (<strong>B10</strong>), girdap tekilliklerinin sınırları (<strong>B11</strong>) ve <strong>Dirac tek kutuplu Coulomb vektör potansiyeli</strong> imkânsızlık kanıtı (<strong>B12</strong>) seni bekliyor!</p>
</div>

<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
  <div class="sub-jump" style="margin:0" aria-label="Übungsblatt 5 hızlı atlama çubuğu">
    <a href="#auf-a17">A 17</a>
    <a href="#auf-a18">A 18</a>
    <a href="#auf-a19">A 19</a>
    <a href="#auf-a20">A 20</a>
    <a href="#auf-b10">B 10</a>
    <a href="#auf-b11">B 11</a>
    <a href="#auf-b12">B 12</a>
  </div>
  <button class="done-toggle" data-done="sec-huk-b5" type="button">☐ Blatt 5 Tamamlandı</button>
</div>

<div class="blatt-divider">Teil A — Globalübung (Aufgabe A 17 – A 20)</div>

<!-- ==================== AUFGABE A 17 ==================== -->
<div class="aufgabe-card" id="auf-a17">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 17 — Vektorpotential eines divergenzfreien Feldes</div>
    </div>
    <span class="page-ref">Blatt 5 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(\mathbb{R}^3\) üzerinde pürüzsüz (<span class="de-term" data-tr="Sonsuz kez sürekli türevlenebilir">glatt</span>), kaynaksız (\(\operatorname{div}\mathbf{F} = \partial_x F_1 + \partial_y F_2 + \partial_z F_3 = 0\)) ve sınırlı bir bölgenin dışında sıfır olan (\(\operatorname{supp}\mathbf{F}\) kompakt) bir \(\mathbf{F} = (F_1, F_2, F_3)^\top\) vektör alanı veriliyor. Tanım:</p>
    \[ \mathbf{A}(x,y,z) = \left( -\int_{-\infty}^y F_3(x,t,z)\,dt,\; 0,\; \int_{-\infty}^y F_1(x,t,z)\,dt \right)^\top. \]
    <p><strong>(a)</strong> \(\mathbf{A}\)'nın \(\mathbf{F}\) için bir <span class="de-term" data-tr="Vektör Potansiyel (rot A = F sağlayan alan)">Vektorpotential</span> olduğunu (\(\operatorname{rot}\mathbf{A} = \mathbf{F}\)) verilen 4 ipucunu kullanarak gösteriniz.<br>
    <strong>(b) Örnek:</strong> \(g(x,y,z) = e^{-(x^2+y^2+z^2)}\) ve \(\mathbf{F}(x,y,z) = (-2y\,g,\, 2x\,g,\, 0)^\top\) için \(\operatorname{div}\mathbf{F}=0\) olduğunu doğrulayınız, yukarıdaki formülle \(\mathbf{A}\)'yı hesaplayınız ve \(\operatorname{rot}\mathbf{A}=\mathbf{F}\)'yi doğrudan türevle kontrol ediniz.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Rolü</th></tr></thead>
      <tbody>
        <tr><td>\(\mathbf{F}=(F_1,F_2,F_3)^\top\)</td><td>Divergenzfreies Vektorfeld</td><td>Kaynaksız vektör alanı (\(\operatorname{div}\mathbf{F}=0\))</td><td>Hedef alan (\(\operatorname{rot}\mathbf{A}=\mathbf{F}\))</td></tr>
        <tr><td>\(\mathbf{A}=(A_1,0,A_3)^\top\)</td><td>Vektorpotential (Eichwahl \(A_2\equiv 0\))</td><td>2. bileşeni sıfırlanmış vektör potansiyel</td><td>İntegralle kurulan çözüm</td></tr>
        <tr><td>\(y_0\)</td><td>Endliche untere Grenze</td><td>Sonlu alt sınır (\(\mathbf{F}=0\) for \(t\le y_0\))</td><td>Satz 3.1'in (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) uygulanmasını garantiler</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a-i): Kompakt Destek Sayesinde Sonlu Alt Sınır y₀">
      \(\mathbf{F}\) sınırlı bir \(B_R(\mathbf{0})\) küresinin dışında tamamen sıfır olduğundan, her \((x,y,z)\) için \(y_0 < \min(y, -R)\) sabit bir sayı seçtiğimizde tüm \(t \le y_0\) değerlerinde \(\mathbf{F}(x,t,z) = \mathbf{0}\) olur! Dolayısıyla has olmayan integral aslında <strong>sonlu aralıklı normal bir parametre integraline</strong> dönüşür:
      \[ A_1(x,y,z) = -\int_{y_0}^y F_3(x,t,z)\,dt, \qquad A_2(x,y,z) = 0, \qquad A_3(x,y,z) = \int_{y_0}^y F_1(x,t,z)\,dt. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonlu \([y_0, y]\) aralığında \(\mathbf{F}\) pürüzsüz olduğu için Skript Satz 3.1 (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) uyarınca \(x\) ve \(z\)'ye göre kısmi türevleri hiç ek Majorante aramadan doğrudan integral içine alabiliriz!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a-ii): 1. ve 3. Bileşenler (Hauptsatz / FTC)">
      3B rotasyon tanımı \(\operatorname{rot}\mathbf{A} = (\partial_y A_3 - \partial_z A_2,\; \partial_z A_1 - \partial_x A_3,\; \partial_x A_2 - \partial_y A_1)^\top\). Burada \(A_2 \equiv 0\) olduğundan \(\partial_z A_2 = 0\) ve \(\partial_x A_2 = 0\):
      \[ (\operatorname{rot}\mathbf{A})_1 = \frac{\partial}{\partial y}\!\left(\int_{y_0}^y F_1(x,t,z)\,dt\right) - 0 = F_1(x,y,z), \]
      \[ (\operatorname{rot}\mathbf{A})_3 = 0 - \frac{\partial}{\partial y}\!\left(-\int_{y_0}^y F_3(x,t,z)\,dt\right) = +\frac{\partial}{\partial y}\!\left(\int_{y_0}^y F_3(x,t,z)\,dt\right) = F_3(x,y,z). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Analizin Temel Teoremi (<span class="de-term" data-tr="Türev-İntegral Temel Teoremi">Hauptsatz</span>) gereği üst sınır \(y\)'ye göre türev integrali anında kaldırıp \(t=y\) değerini verir; \(A_1\)'in başındaki eksi ile rotasyondaki eksi çarpılıp \(+F_3\) verdi!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (a-iii &amp; iv): 2. Bileşen — İntegral Altında Türev + div F = 0">
      Şimdi orta bileşeni açıp \(x\) ve \(z\) türevlerini integral içine alalım:
      \[ (\operatorname{rot}\mathbf{A})_2 = \partial_z A_1 - \partial_x A_3 = -\int_{y_0}^y \frac{\partial F_3}{\partial z}(x,t,z)\,dt - \int_{y_0}^y \frac{\partial F_1}{\partial x}(x,t,z)\,dt = -\int_{y_0}^y \left(\frac{\partial F_1}{\partial x} + \frac{\partial F_3}{\partial z}\right)\!(x,t,z)\,dt. \]
      Verilen kaynaksızlık koşulu \(\operatorname{div}\mathbf{F} = \partial_x F_1 + \partial_y F_2 + \partial_z F_3 = 0\) bize tam olarak \(-\left(\partial_x F_1 + \partial_z F_3\right)(x,t,z) = \frac{\partial F_2}{\partial t}(x,t,z)\) eşitliğini verir! Bunu yerine koyup Analizin Temel Teoremini uygularsak:
      \[ (\operatorname{rot}\mathbf{A})_2 = \int_{y_0}^y \frac{\partial F_2}{\partial t}(x,t,z)\,dt = \Big[F_2(x,t,z)\Big]_{t=y_0}^{t=y} = F_2(x,y,z) - \underbrace{F_2(x,y_0,z)}_{= \, 0} = F_2(x,y,z)! \]
      Böylece tüm bileşenler tutar: <strong>\(\operatorname{rot}\mathbf{A} = (F_1, F_2, F_3)^\top = \mathbf{F}\)</strong> ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Alt sınırdaki \(F_2(x,y_0,z)\) teriminin sıfır olması kompakt destek (veya \(t\to-\infty\) iken sıfıra gitme) şartının tam olarak nerede kullanıldığını gösterir!</div>
    </div>

    <div class="step-item" data-step-title="4. Adım (b): Gauss Örneği — div F = 0, A Hesabı &amp; Direkt Sağlama">
      Önce \(g(x,y,z) = e^{-(x^2+y^2+z^2)}\) fonksiyonunun kısmi türevlerini zincir kuralıyla yazalım (\(\partial_x(-x^2-y^2-z^2) = -2x\) vb.):
      \[ \partial_x g = -2x\,g, \qquad \partial_y g = -2y\,g, \qquad \partial_z g = -2z\,g. \]
      • <strong>\(\operatorname{div}\mathbf{F} = 0\) kontrolü</strong> (\(-2y\) ifadesi \(x\)'e göre sabit, \(2x\) ifadesi \(y\)'ye göre sabittir):
      \[ \begin{aligned} \operatorname{div}\mathbf{F} &= \partial_x(-2y\,g) + \partial_y(2x\,g) + \partial_z(0) \\ &= -2y\,\partial_x g + 2x\,\partial_y g + 0 \\ &= -2y(-2xg) + 2x(-2yg) = 4xyg - 4xyg = \mathbf{0} \;\checkmark! \end{aligned} \]
      • <strong>Formülle \(\mathbf{A}\) hesabı</strong> (\(g\) kompakt destekli değil ama \(t\to -\infty\) iken \(e^{-t^2}\) üstel olarak \(0\)'a hızla düştüğü ve \(|t|e^{-t^2}\) integrallenebilir Majorante olduğu için formül birebir geçerlidir!):
      \(F_3 = 0 \implies A_1 = 0\), \(A_2 = 0\). \(A_3\) için \(u = -(x^2+t^2+z^2)\) dönüşümünü yapalım: \(du = -2t\,dt\), sınırlar \(t \to -\infty \mapsto u \to -\infty\) ve \(t = y \mapsto u = -(x^2+y^2+z^2)\):
      \[ \begin{aligned} A_3(x,y,z) &= \int_{-\infty}^y (-2t)\,e^{-(x^2+t^2+z^2)}\,dt = \int_{-\infty}^{-(x^2+y^2+z^2)} e^u\,du \\ &= \lim_{L\to -\infty}\Big[e^u\Big]_{u=L}^{u=-(x^2+y^2+z^2)} = e^{-(x^2+y^2+z^2)} - 0 = g(x,y,z). \end{aligned} \]
      Sonuç: \(\mathbf{A}(x,y,z) = \big(0,\; 0,\; e^{-(x^2+y^2+z^2)}\big)^\top = (0,\; 0,\; g)^\top\).<br>
      • <strong>Doğrudan \(\operatorname{rot}\mathbf{A}\) sağlaması:</strong>
      \[ \operatorname{rot}(0, 0, g)^\top = \begin{pmatrix} \partial_y g - 0 \\ 0 - \partial_x g \\ 0 - 0 \end{pmatrix} = \begin{pmatrix} -2y\,g \\ -(-2x\,g) \\ 0 \end{pmatrix} = \begin{pmatrix} -2y\,g \\ 2x\,g \\ 0 \end{pmatrix} = \mathbf{F} \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(-2t\,e^{-t^2}\) ifadesi tam olarak \(e^{-t^2}\)'nin türevi olduğu için integral zihinden bile hatasız çıktı; ardından doğrudan \(\operatorname{rot}\mathbf{A}\) alarak sonucu %100 güvenceye aldık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(\mathbf{A} = (0,0,g)^\top\) eksene göre radyal simetrik bir \(z\)-bileşeni olduğundan girdap alan çizgileri \(xy\)-düzleminde orijin etrafında çemberler çizer (\((-y, x, 0)^\top\) yönü) ve \(r\to\infty\)'da sönümlenir — tam olarak bir silindirik akım dağılımının manyetik alanı!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Bir Bileşeni Sıfırlı Vektör Potansiyel Kurma</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Önce mutlaka \(\operatorname{div}\mathbf{F} = 0\) olduğunu doğrula (yoksa vektör potansiyel var olamaz!).</li>
      <li>Ayar serbestliğini (<span class="de-term" data-tr="Ayar Serbestliği">Eichfreiheit</span>) kullanarak bir bileşeni sıfırla (ör. \(A_2 \equiv 0\) veya \(A_3 \equiv 0\)).</li>
      <li>Geri kalan iki bileşeni \(y\)-integrali (veya \(z\)-integrali) ile yaz; orta bileşende \(\operatorname{div}\mathbf{F}=0\) kullanarak türevi integralle sadeleştir ve sonunda daima \(\operatorname{rot}\mathbf{A}\stackrel{?}{=}\mathbf{F}\) sağlamasını yap!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 17 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(h(x,y,z) = e^{-2(x^2+y^2+z^2)}\) ve \(\mathbf{F}(x,y,z) = (0,\; -4z\,h,\; 4y\,h)^\top\) veriliyor. (1) \(\operatorname{div}\mathbf{F} = 0\) olduğunu kontrol et; (2) A17 formülünü uygulayarak bir vektör potansiyel \(\mathbf{A}\) bul ve \(\operatorname{rot}\mathbf{A} = \mathbf{F}\) sağlamasını yap.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Başlangıç</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Formül</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara Kontrol</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\partial_y h = -4y\,h\) ve \(\partial_z h = -4z\,h\) türevlerini yaz; \(F_1 = 0\) olduğu için A17 formülünde \(A_3 = 0\) çıkacak!</div>
    <div class="hint-panel" data-hint-panel="2">\(A_1(x,y,z) = -\int_{-\infty}^y F_3(x,t,z)\,dt = -\int_{-\infty}^y 4t\,e^{-2(x^2+t^2+z^2)}\,dt\). \(u = -2(x^2+t^2+z^2) \implies du = -4t\,dt\) koy!</div>
    <div class="hint-panel" data-hint-panel="3">İntegral doğrudan \(A_1 = h(x,y,z)\) verir! Yani \(\mathbf{A} = (h, 0, 0)^\top\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      1) \(\partial_y h = -4y\,h\), \(\partial_z h = -4z\,h\) olduğundan:
      \[ \operatorname{div}\mathbf{F} = 0 + \partial_y(-4zh) + \partial_z(4yh) = -4z(-4yh) + 4y(-4zh) = 16yzh - 16yzh = 0 \;\checkmark. \]
      2) \(A_2 = 0\), \(A_3 = \int_{-\infty}^y 0\,dt = 0\). \(A_1\) için \(u = -2(x^2+t^2+z^2) \implies du = -4t\,dt\) (sınırlar: \(t\to -\infty \mapsto u\to -\infty\), \(t=y \mapsto u = -2(x^2+y^2+z^2)\)):
      \[ A_1(x,y,z) = \int_{-\infty}^y (-4t)\,e^{-2(x^2+t^2+z^2)}\,dt = \int_{-\infty}^{-2(x^2+y^2+z^2)} e^u\,du = e^{-2(x^2+y^2+z^2)} - 0 = h(x,y,z). \]
      3) Sağlama: \(\operatorname{rot}(h, 0, 0)^\top = (\partial_y 0 - \partial_z 0,\; \partial_z h - \partial_x 0,\; \partial_x 0 - \partial_y h)^\top = (0,\; -4zh,\; -(-4yh))^\top = (0,\; -4zh,\; 4yh)^\top = \mathbf{F}\) ✓!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 18 ==================== -->
<div class="aufgabe-card" id="auf-a18">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 18 — Gaußsches Fehlerintegral &amp; Normierung der Gaußglocke</div>
    </div>
    <span class="page-ref">Blatt 5 • S. 1–2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Tüm \(t \in \mathbb{R}\) için şu iki fonksiyon tanımlanıyor:</p>
    \[ F(t) = \left(\int_0^t e^{-x^2}\,dx\right)^2, \qquad G(t) = \int_0^1 \frac{e^{-t^2(1+s^2)}}{1+s^2}\,ds. \]
    <p><strong>(a)</strong> Tüm \(t \in \mathbb{R}\) için \(F'(t) + G'(t) = 0\) olduğunu gösteriniz.<br>
    <strong>(b)</strong> Buradan \(F(t) + G(t) = \frac{\pi}{4}\) sonucunu çıkarınız ve \(\displaystyle\int_0^\infty e^{-x^2}\,dx\) değerini hesaplayınız.<br>
    <strong>(c)</strong> \(\alpha > 0\) için \(\displaystyle\int_0^\infty e^{-\alpha x^2}\,dx = \frac{1}{2}\sqrt{\frac{\pi}{\alpha}}\) sonucunu çıkarınız ve Gauß çan eğrisi \(\varphi_{\mu,\sigma}(x) = \dfrac{1}{\sqrt{2\pi}\,\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\) (\(\mu\in\mathbb{R}, \sigma>0\)) için \(\displaystyle\int_{-\infty}^\infty \varphi_{\mu,\sigma}(x)\,dx = 1\) normlamasını kanıtlayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Değer / Aralık</th></tr></thead>
      <tbody>
        <tr><td>\(F(t)\)</td><td>Quadriertes Fehlerintegral</td><td>Karesi alınmış hata integrali</td><td>\(F(0)=0,\; F(\infty)=\frac{\pi}{4}\)</td></tr>
        <tr><td>\(G(t)\)</td><td>Hilfsparameterintegral</td><td>Yardımcı parametre integrali</td><td>\(G(0)=\frac{\pi}{4},\; G(\infty)=0\)</td></tr>
        <tr><td>\(\varphi_{\mu,\sigma}(x)\)</td><td>Gaußglocke / Normaldichte</td><td>Normal dağılım yoğunluk fonksiyonu</td><td>\(\mu\in\mathbb{R},\; \sigma > 0\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): F'(t) ve G'(t) Hesabı (Satz 3.1 — sonlu aralıkta parametre integrali: F(x) = ∫_a^b f(x,t) dt sürekli ve ∂F/∂xₖ = ∫_a^b ∂f/∂xₖ dt)">
      • <strong>\(F'(t)\) (Zincir kuralı + Hauptsatz):</strong> İç fonksiyon \(h(t) = \int_0^t e^{-x^2}\,dx\) için \(h'(t) = e^{-t^2}\). Dolayısıyla \((h(t)^2)' = 2h(t)h'(t)\):
      \[ F'(t) = 2\left(\int_0^t e^{-x^2}\,dx\right)e^{-t^2} = 2e^{-t^2}\int_0^t e^{-x^2}\,dx. \]
      • <strong>\(G'(t)\) (Sonlu \([0,1]\) üzerinde Satz 3.1 — sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)):</strong> İntegrand \((t,s) \mapsto \frac{e^{-t^2(1+s^2)}}{1+s^2}\) pürüzsüz olduğundan türev integral içine alınır; zincir kuralı \(\partial_t\bigl(e^{-t^2(1+s^2)}\bigr) = -2t(1+s^2)e^{-t^2(1+s^2)}\) ve üs ayrıştırması \(e^{-t^2(1+s^2)} = e^{-t^2 - t^2 s^2} = e^{-t^2}\cdot e^{-t^2 s^2}\) ile (\(e^{-t^2}\) ifadesi \(s\)'den bağımsız olduğundan integral dışına çıkar):
      \[ \begin{aligned} G'(t) &= \int_0^1 \frac{\partial}{\partial t}\!\left(\frac{e^{-t^2(1+s^2)}}{1+s^2}\right)ds = \int_0^1 \frac{-2t\cancel{(1+s^2)}\,e^{-t^2(1+s^2)}}{\cancel{1+s^2}}\,ds \\ &= \int_0^1 (-2t)\,e^{-t^2}\cdot e^{-t^2 s^2}\,ds = -2t\,e^{-t^2}\int_0^1 e^{-t^2 s^2}\,ds. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstteki türevden gelen \((1+s^2)\) çarpanı tam olarak paydadaki \((1+s^2)\)'yi sadeleştirdi — \(G(t)\)'nin bu özel biçimde seçilmesinin bütün sırrı budur!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): x = t·s Değişken Değiştirmesi İle F'(t) + G'(t) = 0">
      \(t = 0\) için \(F'(0) = 0\) ve \(G'(0) = 0 \implies F'(0)+G'(0) = 0\).<br>
      \(t \neq 0\) için \(G'(t)\) integralinde dışarıdaki \(t\) çarpanını integral içine alıp \(x = t\cdot s \implies dx = t\,ds\) koyalım (sınırlar: \(s=0 \mapsto x=0\), \(s=1 \mapsto x=t\)):
      \[ \begin{aligned} G'(t) &= -2t\,e^{-t^2}\int_0^1 e^{-t^2 s^2}\,ds = -2e^{-t^2}\int_0^1 e^{-(ts)^2}\,(t\,ds) \\ &= -2e^{-t^2}\int_0^t e^{-x^2}\,dx = -F'(t). \end{aligned} \]
      Sonuç: Tüm \(t \in \mathbb{R}\) için <strong>\(F'(t) + G'(t) = 0\)</strong>!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dışarıdaki \(t\) çarpanını \(ds\) ile birleştirip \(dx = t\,ds\) yapınca \(G'(t)\) eksisi dışında birebir \(F'(t)\)'ye dönüştü (hem \(t>0\) hem \(t<0\) için işaret otomatik tutar!).</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Sabit Değer π/4 &amp; t → ∞ Limiti">
      \((F+G)'(t) = 0\) tüm \(\mathbb{R}\)'de geçerli olduğundan \(F(t) + G(t)\) sabittir ve \(t = 0\)'daki değerine eşittir:
      \[ F(0) = \left(\int_0^0 e^{-x^2}\,dx\right)^2 = 0, \qquad G(0) = \int_0^1 \frac{e^0}{1+s^2}\,ds = \Big[\arctan(s)\Big]_0^1 = \frac{\pi}{4} - 0 = \frac{\pi}{4}. \]
      Dolayısıyla tüm \(t \in \mathbb{R}\) için <strong>\(F(t) + G(t) = \dfrac{\pi}{4}\)</strong>!<br>
      Şimdi \(t \to \infty\) limitini alalım: \(s \in [0,1]\) için \(1 + s^2 \ge 1 \implies e^{-t^2(1+s^2)} = e^{-t^2}e^{-t^2 s^2} \le e^{-t^2}\). Dolayısıyla:
      \[ 0 \le G(t) \le e^{-t^2}\int_0^1 \frac{1}{1+s^2}\,ds = \frac{\pi}{4}e^{-t^2} \xrightarrow{t\to\infty} 0 \implies \lim_{t\to\infty} G(t) = 0. \]
      O hâlde \(\lim_{t\to\infty} F(t) = \frac{\pi}{4} - 0 = \frac{\pi}{4}\). Pozitif integrand \(e^{-x^2} > 0\) olduğundan pozitif karekök alınır:
      \[ \left(\int_0^\infty e^{-x^2}\,dx\right)^2 = \frac{\pi}{4} \quad \Longrightarrow \quad \mathbf{\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}}! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sandviç teoremiyle (\(0 \le G(t) \le \frac{\pi}{4}e^{-t^2}\)) \(G(t)\)'nin sıfıra gittiğini titizce gösterdik; böylece \(e^{-x^2}\)'nin elemanter ilkeli olmadığı hâlde kesin integralini kutupsal koordinat bile kullanmadan bulduk!</div>
    </div>

    <div class="step-item" data-step-title="4. Adım (c): α >0 Ölçeklemesi &amp; Normal Dağılım Normlaması">
      • <strong>\(\alpha > 0\) için:</strong> Üsteki \(-\alpha x^2 = -(\sqrt{\alpha}\,x)^2\) biçimine bakarak \(u = \sqrt{\alpha}\,x \implies x = \frac{u}{\sqrt{\alpha}},\; dx = \frac{du}{\sqrt{\alpha}}\) koyalım (sınırlar: \(x = 0 \mapsto u = 0,\; x \to \infty \mapsto u \to \infty\)):
      \[ \int_0^\infty e^{-\alpha x^2}\,dx = \int_0^\infty e^{-u^2}\,\frac{du}{\sqrt{\alpha}} = \frac{1}{\sqrt{\alpha}}\cdot\frac{\sqrt{\pi}}{2} = \mathbf{\frac{1}{2}\sqrt{\frac{\pi}{\alpha}}}. \]
      • <strong>Gauß çan eğrisi \(\varphi_{\mu,\sigma}\):</strong> Üssü \(-\frac{(x-\mu)^2}{2\sigma^2} = -\left(\frac{x-\mu}{\sqrt{2}\,\sigma}\right)^2\) diye yazıp \(u = \dfrac{x-\mu}{\sqrt{2}\,\sigma} \implies x = \mu + \sqrt{2}\,\sigma u,\; dx = \sqrt{2}\,\sigma\,du\) koyalım (\(\sigma > 0\) olduğundan sınırlar \(-\infty\mapsto -\infty,\; +\infty\mapsto +\infty\)):
      \[ \begin{aligned} \int_{-\infty}^\infty \frac{1}{\sqrt{2\pi}\,\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx &= \frac{1}{\sqrt{2}\sqrt{\pi}\,\sigma}\int_{-\infty}^\infty e^{-u^2}\,\bigl(\sqrt{2}\,\sigma\,du\bigr) \\ &= \frac{\cancel{\sqrt{2}\,\sigma}}{\cancel{\sqrt{2}}\sqrt{\pi}\,\cancel{\sigma}}\int_{-\infty}^\infty e^{-u^2}\,du \\ &= \frac{1}{\sqrt{\pi}}\cdot 2\int_0^\infty e^{-u^2}\,du = \frac{2}{\sqrt{\pi}}\cdot\frac{\sqrt{\pi}}{2} = \mathbf{1} \;\checkmark! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çift fonksiyon simetrisiyle \(\int_{-\infty}^\infty e^{-u^2}du = 2\int_0^\infty e^{-u^2}du = \sqrt{\pi}\) kullanıp Kap. 9 Stokastik'teki Normal dağılım yoğunluğunun toplam olasılığının \(1\) olduğunu sıfırdan ispatlamış olduk!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(\alpha \to \infty\) iken \(e^{-\alpha x^2}\) çok hızlı sıfıra çöker ve \(\frac{1}{2}\sqrt{\pi/\alpha} \to 0\) azalır; \(\alpha = 1\)'de \(\frac{\sqrt{\pi}}{2} \approx 0{,}886\) çıkar (kaba karşılaştırma: \(x\in[0,1]\)'de \(e^{-x^2}\ge e^{-1}\approx 0{,}37\) ve \(\int_0^\infty e^{-x}dx = 1\) ile tam uyumlu!).
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — İki İntegralin Toplamını Sabit Gösterme Numarası</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>\(F'(t)\) için zincir kuralı + FTC, \(G'(t)\) için sonlu aralıkta Satz 3.1 (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) uygula.</li>
      <li>\(G'(t)\)'de \(x = ts\) ölçeklemesiyle \(F'(t)+G'(t)=0\) olduğunu göster.</li>
      <li>\(t=0\) koyup sabiti bul; \(t\to\infty\) limitinde sandviç tahminiyle \(G(t)\to 0\) kanıtla!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 18 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>A18(c) sonucunu kullanarak (1) \(\displaystyle\int_{-\infty}^\infty e^{-4x^2}\,dx\) değerini ve (2) \(\displaystyle\int_0^\infty x^2 e^{-x^2}\,dx\) değerini (kısmi integrasyon veya \(\alpha\)-türevi ile!) hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: (1) Çift Simetri</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: (2) Kısmi İntegrasyon</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Alternatif α-Türevi</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">(1) \(e^{-4x^2}\) çift fonksiyon: \(2\int_0^\infty e^{-4x^2}dx\) ve \(\alpha = 4\) koy!</div>
    <div class="hint-panel" data-hint-panel="2">(2) \(x^2 e^{-x^2} = x \cdot (x e^{-x^2})\) yaz; \(u = x\), \(v' = x e^{-x^2} \implies v = -\frac{1}{2}e^{-x^2}\).</div>
    <div class="hint-panel" data-hint-panel="3">Alternatif (Satz 3.5 — Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir): \(\frac{d}{d\alpha}\left(\frac{1}{2}\sqrt{\pi}\alpha^{-1/2}\right) = -\frac{\sqrt{\pi}}{4}\alpha^{-3/2} = -\int_0^\infty x^2 e^{-\alpha x^2}dx\) ve \(\alpha = 1\) koy!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      (1) \(e^{-4x^2}\) çift fonksiyon olduğundan A18(c)'de \(\alpha = 4\) koyalım:
      \[ \int_{-\infty}^\infty e^{-4x^2}\,dx = 2\int_0^\infty e^{-4x^2}\,dx = 2\cdot\frac{1}{2}\sqrt{\frac{\pi}{4}} = \mathbf{\frac{\sqrt{\pi}}{2}}. \]
      (2) Kısmi integrasyon için \(u = x \implies u' = 1\) ve \(v' = x e^{-x^2} \implies v = -\frac{1}{2}e^{-x^2}\) (\(\frac{d}{dx}(-\frac{1}{2}e^{-x^2}) = xe^{-x^2}\)):
      \[ \begin{aligned} \int_0^\infty x\cdot\bigl(xe^{-x^2}\bigr)\,dx &= \left[-\frac{x}{2}e^{-x^2}\right]_0^\infty - \int_0^\infty 1\cdot\left(-\frac{1}{2}e^{-x^2}\right)dx \\ &= (0 - 0) + \frac{1}{2}\int_0^\infty e^{-x^2}\,dx = \frac{1}{2}\cdot\frac{\sqrt{\pi}}{2} = \mathbf{\frac{\sqrt{\pi}}{4}} \end{aligned} \]
      (Üst sınırda \(\lim_{x\to\infty}\frac{x}{e^{x^2}} = 0\) çünkü üstel artış lineer artıştan baskındır; \(\alpha\)-türeviyle de \(-\frac{d}{d\alpha}(\frac{1}{2}\sqrt{\pi}\alpha^{-1/2})\big|_{\alpha=1} = \frac{\sqrt{\pi}}{4}\) birebir aynı çıkar!).
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 19 ==================== -->
<div class="aufgabe-card" id="auf-a19">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 19 — Ein unstetiges Parameterintegral \(\Phi(s)\)</div>
    </div>
    <span class="page-ref">Blatt 5 • S. 2 • Lab 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(s \ge 0\) için şu parametre integrali veriliyor:</p>
    \[ \Phi(s) = \int_0^{2\pi} \frac{1 + s\cos\theta}{1 + 2s\cos\theta + s^2}\,d\theta. \]
    <p><strong>(a)</strong> \(s \neq 1\) için \(\Phi(s)\)'yi, girdap alanı \(\mathbf{F}(x,y) = \dfrac{1}{x^2+y^2}(-y, x)^\top\)'nin uygun bir çember üzerindeki eğri integrali olarak yazınız ve integrali doğrudan hesaplamadan \(\Phi(s)\)'yi belirleyiniz. <em>(Hinweis: \(1 + 2s\cos\theta + s^2 = (s + \cos\theta)^2 + \sin^2\theta\).)</em><br>
    <strong>(b)</strong> \(\Phi\)'nin \(s = 1\)'de süreksiz (<span class="de-term" data-tr="Süreksiz">unstetig</span>) olduğunu gösteriniz. Bu durum parametre integrallerinin sürekliliği teoremiyle (Satz 3.1 — sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) neden çelişmez?</p>
    <p style="margin-bottom:0"><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-labs-quiz','lab-huk-param-gauss')">Lab 3'te \(\Phi(s)\) Sıçramasını Canlı Sürgüyle İzle →</button></p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Geometrik Anlamı</th></tr></thead>
      <tbody>
        <tr><td>\(\gamma_s(\theta)\)</td><td>Verschobener Einheitskreis</td><td>Merkezi \((s,0)\), yarıçapı \(1\) olan CCW çember</td><td>\(s<1\): orijini sarar • \(s=1\): orijinden geçer • \(s>1\): dışarıda!</td></tr>
        <tr><td>\(\mathbf{F}(x,y)\)</td><td>Wirbelfeld auf \(\mathbb{R}^2\setminus\{0\}\)</td><td>Girdap alanı \(\frac{1}{x^2+y^2}(-y,x)^\top\)</td><td>\(\operatorname{rot}\mathbf{F}=0\), birim çember integrali \(2\pi\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Ötelenmiş Birim Çember γ_s(θ) ve İç Çarpım Özdeşliği">
      İpucundaki \((s+\cos\theta)^2 + \sin^2\theta\) bize çemberin koordinatlarını fısıldıyor! Merkezi \((s,0)\), yarıçapı \(1\) olan pozitif yönlü çemberi seçelim:
      \[ \gamma_s(\theta) = \begin{pmatrix} s + \cos\theta \\ \sin\theta \end{pmatrix}, \qquad \dot{\gamma}_s(\theta) = \begin{pmatrix} -\sin\theta \\ \cos\theta \end{pmatrix}, \qquad \theta \in [0, 2\pi]. \]
      Payda ve payı açıkça kontrol edelim:
      \[ x(\theta)^2 + y(\theta)^2 = (s+\cos\theta)^2 + \sin^2\theta = s^2 + 2s\cos\theta + \underbrace{\cos^2\theta + \sin^2\theta}_{= \, 1} = 1 + 2s\cos\theta + s^2. \]
      \[ \begin{pmatrix} -y(\theta) \\ x(\theta) \end{pmatrix}\cdot\begin{pmatrix} -\sin\theta \\ \cos\theta \end{pmatrix} = (-\sin\theta)(-\sin\theta) + (s+\cos\theta)\cos\theta = \underbrace{\sin^2\theta + \cos^2\theta}_{= \, 1} + s\cos\theta = 1 + s\cos\theta. \]
      Çember orijinden \((0,0)\) geçer \(\iff s + \cos\theta = 0\) ve \(\sin\theta = 0 \iff s = 1,\; \theta = \pi\)! Dolayısıyla her \(s \neq 1\) için \(\gamma_s\) tamamen \(\mathbb{R}^2\setminus\{\mathbf{0}\}\) içinde kalır ve:
      \[ \Phi(s) = \oint_{\gamma_s} \mathbf{F}\cdot d\mathbf{x} \qquad (s \ge 0,\; s \neq 1)! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Korkutucu görünen trigonometrik kesri birebir \(\mathbf{F}(\gamma_s(\theta))\cdot\dot{\gamma}_s(\theta)\) olarak tanıyarak tüm hesabı geometri ve topolojiye çevirdik!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): Durum 1 (0 ≤ s &lt; 1) — Orijin Çemberin İçinde">
      \(0 \le s < 1\) iken \(\gamma_s\) çemberi orijini bir kez CCW sarar. Bunu standart birim çember \(\gamma_0\) ile birleştiren açık homotopiyi yazalım:
      \[ H(u, \theta) = \begin{pmatrix} u s + \cos\theta \\ \sin\theta \end{pmatrix}, \qquad u \in [0, 1],\; \theta \in [0, 2\pi]. \]
      Ters üçgen eşitsizliğiyle \(|H(u,\theta)| = |(\cos\theta,\sin\theta) + (us, 0)| \ge 1 - us \ge 1 - s > 0\) — yani homotopi boyunca eğri <strong>asla orijine değmez</strong>! \(\mathbf{F}\) alanı \(\mathbb{R}^2\setminus\{\mathbf{0}\}\)'da \(\operatorname{rot}\mathbf{F}=0\) olduğundan homotopi değişmezliği:
      \[ \Phi(s) = \oint_{\gamma_s}\mathbf{F}\cdot d\mathbf{x} = \oint_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \int_0^{2\pi} \frac{1+0}{1+0}\,d\theta = \mathbf{2\pi} \qquad (0 \le s < 1)! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Homotopinin deliğe çarpmadığını \(|H(u,\theta)| \ge 1 - s > 0\) eşitsizliğiyle tam olarak kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (a): Durum 2 (s &gt; 1) — Çember Sağ Yarı Düzlemde">
      \(s > 1\) olduğunda her \(\theta \in [0, 2\pi]\) için \(x(\theta) = s + \cos\theta \ge s - 1 > 0\) sağlanır. Yani \(\gamma_s\) tamamen açık sağ yarı düzlem \(U_+ = \{(x,y)\in\mathbb{R}^2 : x > 0\}\) içindedir!<br>
      \(U_+\) konveks (dolayısıyla basit bağlantılı) bir bölgedir ve \(\operatorname{rot}\mathbf{F} = 0\)'dır (hatta açık potansiyeli \(\phi(x,y) = \arctan(y/x)\)'tir!). Bu nedenle kapalı çevrim integrali sıfırdır:
      \[ \Phi(s) = \oint_{\gamma_s} \mathbf{F}\cdot d\mathbf{x} = \mathbf{0} \qquad (s > 1)! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Orijin artık çemberin dışında kaldığı için çemberi kapsayan basit bağlantılı \(U_+\) bölgesinde Poincaré Lemması doğrudan \(0\) sonucunu verdi.</div>
    </div>

    <div class="step-item" data-step-title="4. Adım (b): s = 1 Değeri (Φ(1) = π) &amp; Neden Satz 3.1 (sonlu aralıkta parametre integrali: F(x) = ∫_a^b f(x,t) dt sürekli ve ∂F/∂xₖ = ∫_a^b ∂f/∂xₖ dt) İle Çelişmez?">
      \(s = 1\) koyduğumuzda payda \(1 + 2(1)\cos\theta + 1^2 = 2 + 2\cos\theta = 2(1 + \cos\theta)\) olur; \(\theta \neq \pi\) için \(1 + \cos\theta \neq 0\) olduğundan sadeleşme olur:
      \[ \frac{1 + \cos\theta}{1 + 2\cos\theta + 1} = \frac{1 + \cos\theta}{2(1 + \cos\theta)} = \frac{1}{2} \quad (\theta \neq \pi). \]
      Tek bir nokta (\(\theta = \pi\)) Riemann integralini değiştirmez, dolayısıyla:
      \[ \Phi(1) = \int_0^{2\pi} \frac{1}{2}\,d\theta = \left[\frac{\theta}{2}\right]_0^{2\pi} = \frac{2\pi}{2} - 0 = \mathbf{\pi}! \qquad \Longrightarrow \qquad \Phi(s) = \begin{cases} 2\pi, & 0 \le s < 1, \\ \pi, & s = 1, \\ 0, & s > 1. \end{cases} \]
      Sol limit \(\lim_{s\to 1^-}\Phi(s) = 2\pi \neq \pi = \Phi(1) \neq 0 = \lim_{s\to 1^+}\Phi(s)\) \(\implies\) \(\Phi\) fonksiyonu \(s = 1\)'de <strong>süreksizdir</strong>!<br>
      <strong>Satz 3.1 (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) ile neden çelişmez?</strong> Satz 3.1, integrand \(g(s,\theta) = \frac{1+s\cos\theta}{1+2s\cos\theta+s^2}\) fonksiyonunun \(I \times [0, 2\pi]\) dikdörtgeninde <strong>her iki değişkende birlikte sürekli</strong> olmasını şart koşar! Oysa \((s,\theta) = (1,\pi)\) noktasında \(\cos\pi = -1\) olup payda \((1 - 1)^2 + 0 = 0\) olur; hatta \(\theta = \pi\) doğrusu boyunca:
      \[ g(s, \pi) = \frac{1 + s(-1)}{1 + 2s(-1) + s^2} = \frac{1 - s}{(1 - s)^2} = \frac{1}{1 - s} \xrightarrow{s \to 1^\pm} \mp\infty! \]
      Teoremin ortak süreklilik ön koşulu bozulduğu için çelişki yoktur!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek bir \(s=1\) diliminde integrand neredeyse her yerde sabit \(\frac{1}{2}\) gibi görünse de, 2 boyutlu \((s,\theta)\)-düzleminde \((1,\pi)\) noktasında sonsuza giden bir tekillik saklıdır — Satz 3.1'in (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) neden ortak süreklilik istediğini en çarpıcı şekilde gördük!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(s = 0\): \(\int_0^{2\pi} 1\,d\theta = 2\pi\) ✓. \(s = 1\): \(\pi = \frac{2\pi + 0}{2}\) (tam sıçrama ortalaması!) ✓. \(s \to \infty\): integrand \(\sim \frac{s\cos\theta}{s^2} = \frac{\cos\theta}{s} \to 0 \implies \Phi(s) \to 0\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Trigonometrik Parametre İntegralini Eğri İntegraline Çevirme</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Paydadaki \(a^2 + b^2 + 2ab\cos\theta\) kalıbını \((a + b\cos\theta)^2 + (b\sin\theta)^2\) diye kareler toplamına çevir!</li>
      <li>Bu çemberi \(\gamma(\theta)\) olarak yaz ve \(\mathbf{F}_{\text{vort}}(\gamma)\cdot\dot{\gamma}\) ile payı karşılaştır.</li>
      <li>Çember orijini içeriyorsa \(2\pi\), dışarıda bırakıyorsa \(0\), tam orijinden geçiyorsa sadeleştirip sınır değerini (\(\pi\)) hesapla!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 19 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(R > 0\) sabit yarıçap ve \(s \ge 0\) için \(\Psi(s) = \displaystyle\int_0^{2\pi} \frac{R^2 + Rs\cos\theta}{R^2 + 2Rs\cos\theta + s^2}\,d\theta\) integralini A19 yöntemini kullanarak tüm \(s \ge 0\) değerleri için hesapla ve süreksizlik noktasını belirt.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Çember Seçimi</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Pay &amp; Payda</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Kritik Değer</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Merkezi \((s,0)\) ve yarıçapı \(R\) olan \(\gamma_s(\theta) = (s + R\cos\theta,\; R\sin\theta)^\top\) çemberini seç!</div>
    <div class="hint-panel" data-hint-panel="2">\(\dot{\gamma}_s = (-R\sin\theta, R\cos\theta)^\top\); \(x^2+y^2 = s^2 + 2Rs\cos\theta + R^2\); pay \((-R\sin\theta)^2 + (s+R\cos\theta)R\cos\theta = R^2 + Rs\cos\theta\).</div>
    <div class="hint-panel" data-hint-panel="3">Çember tam \(s = R\) olduğunda orijinden geçer (ayrıca payı/paydayı \(R^2\)'ye bölüp \(\tilde{s}=s/R\) yaparsan doğrudan \(\Phi(s/R)\) çıkar!).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong> Pay ve paydayı \(R^2 > 0\) ile bölelim ve \(\tilde{s} := s/R \ge 0\) yazalım:
      \[ \Psi(s) = \int_0^{2\pi} \frac{R^2\bigl(1 + (s/R)\cos\theta\bigr)}{R^2\bigl(1 + 2(s/R)\cos\theta + (s/R)^2\bigr)}\,d\theta = \Phi\!\left(\frac{s}{R}\right) = \begin{cases} 2\pi, & 0 \le s < R, \\ \pi, & s = R, \\ 0, & s > R. \end{cases} \]
      Süreksizlik noktası \(s = R\)'dir (çünkü payda \((s + R\cos\theta)^2 + (R\sin\theta)^2\) tam \((s,\theta)=(R,\pi)\) noktasında sıfırlanır!).
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 20 ==================== -->
<div class="aufgabe-card" id="auf-a20">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 20 — Parameterintegrale (DGL \(y''+k^2 y=f\) &amp; Gauß–Fourier \(I(\beta)\))</div>
    </div>
    <span class="page-ref">Blatt 5 • S. 2 • Lab 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong><br>
    <strong>(a)</strong> \(k > 0\) ve \(f : \mathbb{R} \to \mathbb{R}\) sürekli türevlenebilir olsun. \(y(t) = \dfrac{1}{k}\displaystyle\int_0^t f(s)\sin\big(k(t-s)\big)\,ds\) (\(t \ge 0\)) fonksiyonunun \(y'' + k^2 y = f\) diferansiyel denklemini \(y(0) = y'(0) = 0\) başlangıç koşullarıyla çözdüğünü gösteriniz.<br>
    <strong>(b)</strong> \(\alpha > 0\) sabit ve \(I(\beta) = \displaystyle\int_0^\infty e^{-\alpha x^2}\cos(\beta x)\,dx\) olsun. \(I'(\beta) = -\dfrac{\beta}{2\alpha}I(\beta)\) olduğunu gösteriniz ve <strong>Aufgabe A 18</strong> ile \(I(\beta)\)'yı tam olarak belirleyiniz.</p>
    <p style="margin-bottom:0;font-size:13.2px"><em>Köprü Notu:</em> Bu görev <button type="button" class="btn-mini" onclick="goHukSec('sec-huk-b2','auf-a8')">Blatt 2 · A 8 →</button> sorusunu, A18'de artık sıfırdan kanıtladığımız \(\int_0^\infty e^{-\alpha x^2}dx = \frac{1}{2}\sqrt{\frac{\pi}{\alpha}}\) sonucuyla eksiksiz tamamlamaktadır! <button type="button" class="btn-mini" onclick="goHukSec('sec-huk-labs-quiz','lab-huk-param-gauss')">Lab 3'te \(I(\beta)\)'yı Gör →</button></p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Koşul</th></tr></thead>
      <tbody>
        <tr><td>\(y(t)\)</td><td>Duhamel-Integral / Faltungslösung</td><td>Zorlamalı harmonik osilatör çözümü</td><td>\(k > 0,\; f \in C^1(\mathbb{R})\)</td></tr>
        <tr><td>\(I(\beta)\)</td><td>Kosinus-Fouriertransformierte der Gaußglocke</td><td>Gauß çanının kosinüs Fourier integrali</td><td>\(\alpha > 0,\; \beta \in \mathbb{R}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Leibniz Kuralı İle y(0), y'(t), y'(0) ve y''(t)">
      • <strong>Başlangıç değeri:</strong> \(y(0) = \frac{1}{k}\int_0^0 f(s)\sin(-ks)\,ds = \mathbf{0}\).<br>
      • <strong>1. türev (Leibniz kuralı Satz 3.3 — üst sınır \(\beta(t) = t,\; \beta'(t) = 1\)):</strong>
      \[ y'(t) = \frac{1}{k}\left[f(t)\underbrace{\sin\big(k(t-t)\big)}_{= \, \sin 0 \, = \, 0}\cdot 1 + \int_0^t f(s)\cdot k\cos\big(k(t-s)\big)\,ds\right] = \int_0^t f(s)\cos\big(k(t-s)\big)\,ds. \]
      Buradan hemen \(y'(0) = \int_0^0 = \mathbf{0}\) çıkar!<br>
      • <strong>2. türev (Leibniz kuralı ikinci kez):</strong>
      \[ y''(t) = f(t)\underbrace{\cos\big(k(t-t)\big)}_{= \, \cos 0 \, = \, 1}\cdot 1 + \int_0^t f(s)\Big(-k\sin\big(k(t-s)\big)\Big)\,ds = f(t) - k^2\cdot\underbrace{\frac{1}{k}\int_0^t f(s)\sin\big(k(t-s)\big)\,ds}_{= \, y(t)}. \]
      Düzenlersek: <strong>\(y''(t) + k^2 y(t) = f(t)\)</strong> ve \(y(0) = y'(0) = 0\) ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İlk türevde \(\sin 0 = 0\) sınır terimini yok etti, ikinci türevde ise \(\cos 0 = 1\) tam olarak zorlama terimi \(f(t)\)'yi ortaya çıkardı!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): Majorante Kontrolü + Kısmi İntegrasyon İle I'(β) DGL'si">
      İntegrand \(h(\beta, x) = e^{-\alpha x^2}\cos(\beta x)\) için \(\partial_\beta h(\beta, x) = -x\,e^{-\alpha x^2}\sin(\beta x)\).<br>
      • <strong>\(\beta\)'dan bağımsız integrallenebilir Majorante (Satz 3.5 — Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir):</strong> Her \(\beta \in \mathbb{R}\) ve \(x \ge 0\) için \(|\sin(\beta x)| \le 1 \implies |\partial_\beta h(\beta, x)| \le x\,e^{-\alpha x^2} =: g(x)\). İntegralini \(w = \alpha x^2 \implies dw = 2\alpha x\,dx \implies x\,dx = \frac{dw}{2\alpha}\) (sınırlar: \(x=0 \mapsto w=0,\; x\to\infty \mapsto w\to\infty\)) dönüşümüyle hesaplayalım:
      \[ \int_0^\infty x\,e^{-\alpha x^2}\,dx = \frac{1}{2\alpha}\int_0^\infty e^{-w}\,dw = \lim_{R\to\infty}\left[-\frac{1}{2\alpha}e^{-w}\right]_0^R = 0 - \left(-\frac{1}{2\alpha}\right) = \frac{1}{2\alpha} < \infty. \]
      • <strong>Türev + Kısmi İntegrasyon (IBP):</strong> \(\frac{d}{dx}\left(\frac{1}{2\alpha}e^{-\alpha x^2}\right) = -x e^{-\alpha x^2}\) olduğundan \(u' = -x\,e^{-\alpha x^2} \implies u = \frac{1}{2\alpha}e^{-\alpha x^2}\), \(v = \sin(\beta x) \implies v' = \beta\cos(\beta x)\):
      \[ \begin{aligned} I'(\beta) &= \int_0^\infty (-x\,e^{-\alpha x^2})\sin(\beta x)\,dx \\ &= \underbrace{\left[\frac{1}{2\alpha}e^{-\alpha x^2}\sin(\beta x)\right]_0^\infty}_{=\,0 - 0\,=\,0} - \int_0^\infty \left(\frac{1}{2\alpha}e^{-\alpha x^2}\right)\cdot\beta\cos(\beta x)\,dx \\ &= -\frac{\beta}{2\alpha}\int_0^\infty e^{-\alpha x^2}\cos(\beta x)\,dx = \mathbf{-\frac{\beta}{2\alpha}I(\beta)}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x \to \infty\)'da \(e^{-\alpha x^2}\) hızlıca \(0\)'a söndüğü, \(|\sin(\beta x)|\le 1\) sınırlı olduğu ve \(x = 0\)'da \(\sin(0) = 0\) olduğu için sınır terimi kesinlikle \(0\)'dır.</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): DGL Çözümü &amp; A18(c) İle Sabitin Belirlenmesi">
      \(I'(\beta) + \frac{\beta}{2\alpha}I(\beta) = 0\) denklemini çarpım türeviyle çözelim (her iki tarafı \(e^{\frac{\beta^2}{4\alpha}}\) ile çarp; zincir kuralıyla \(\frac{d}{d\beta}(e^{\frac{\beta^2}{4\alpha}}) = \frac{2\beta}{4\alpha}e^{\frac{\beta^2}{4\alpha}} = \frac{\beta}{2\alpha}e^{\frac{\beta^2}{4\alpha}}\)):
      \[ \begin{aligned} \frac{d}{d\beta}\!\left(e^{\frac{\beta^2}{4\alpha}}I(\beta)\right) &= \left(\frac{\beta}{2\alpha}e^{\frac{\beta^2}{4\alpha}}\right)I(\beta) + e^{\frac{\beta^2}{4\alpha}}I'(\beta) \\ &= e^{\frac{\beta^2}{4\alpha}}\!\left(I'(\beta) + \frac{\beta}{2\alpha}I(\beta)\right) = 0 \implies e^{\frac{\beta^2}{4\alpha}}I(\beta) = C = e^0 I(0) = I(0). \end{aligned} \]
      Artık <strong>Aufgabe A 18(c)</strong> sonucunu tam kanıtlı olarak yerine koyabiliriz: \(I(0) = \int_0^\infty e^{-\alpha x^2}\cos(0)\,dx = \int_0^\infty e^{-\alpha x^2}\,dx = \dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha}}\). Her iki tarafı \(e^{-\frac{\beta^2}{4\alpha}}\) ile çarparsak:
      \[ \mathbf{I(\beta) = \frac{1}{2}\sqrt{\frac{\pi}{\alpha}}\,e^{-\frac{\beta^2}{4\alpha}}} \qquad (\beta \in \mathbb{R})! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çarpım türevi (entegre edici çarpan \(e^{\beta^2/(4\alpha)}\)) sayesinde \(I(\beta) = 0\) olup olmadığını dert etmeden (ln almadan!) tüm \(\mathbb{R}\)'de tek çözüme ulaştık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    1) \(I(-\beta) = I(\beta)\) çift simetri korunuyor ✓. 2) \(|I(\beta)| \le I(0) = \frac{1}{2}\sqrt{\pi/\alpha}\) ve \(e^{-\beta^2/(4\alpha)} \le 1\) ✓. 3) Birim/ölçek testi: \(x \mapsto \lambda x\) yapılınca \(\alpha \to \alpha/\lambda^2\), \(\beta \to \beta/\lambda\), oran \(\beta^2/\alpha\) boyutsuz kalır ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — İntegrali DGL'ye Dönüştürme (Feynman Tekniği)</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Has olmayan integralde önce parametre-bağımsız Majorante göster (Satz 3.5 — Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir).</li>
      <li>Parametreye göre türev alıp kısmi integrasyonla \(I'(\beta) = a(\beta)I(\beta)\) adi diferansiyel denklemini elde et.</li>
      <li>Entegre edici çarpanla çöz ve \(\beta = 0\) başlangıç değerini yerine koy!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 20 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(k = 2\) ve \(f(s) = 4\) sabit fonksiyonu için A20(a) integralini \(y(t) = \frac{1}{2}\int_0^t 4\sin(2(t-s))\,ds\) doğrudan hesaplayıp \(y'' + 4y = 4\), \(y(0)=y'(0)=0\) sağladığını doğrula; ayrıca A20(b) ile \(\int_0^\infty e^{-2x^2}\cos(4x)\,dx\) değerini yaz.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: İlk İntegral</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Türev Kontrolü</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: I(4) Parametreleri</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\int_0^t 2\sin(2(t-s))\,ds = \left[\cos(2(t-s))\right]_{s=0}^{s=t}\) (dikkat: \(s\)'ye göre türevde \(-2\) çıkar, işaretler artıya döner!).</div>
    <div class="hint-panel" data-hint-panel="2">\(y(t) = 1 - \cos(2t)\) çıkar! Şimdi \(y(0), y'(0), y''(t) + 4y(t)\) hesapla.</div>
    <div class="hint-panel" data-hint-panel="3">\(\alpha = 2\), \(\beta = 4 \implies \frac{\beta^2}{4\alpha} = \frac{16}{8} = 2\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong><br>
      1) \(u = 2(t - s) \implies du = -2\,ds\) (sınırlar: \(s=0 \mapsto u=2t\), \(s=t \mapsto u=0\)):
      \[ y(t) = \frac{1}{2}\int_0^t 4\sin\big(2(t-s)\big)\,ds = \int_0^t 2\sin\big(2(t-s)\big)\,ds = \int_{2t}^0 (-\sin u)\,du = \int_0^{2t}\sin u\,du = \Big[-\cos u\Big]_0^{2t} = -\cos(2t) - (-1) = 1 - \cos(2t). \]
      Kontrol: \(y(0) = 1 - \cos 0 = 0\), \(y'(t) = 2\sin(2t) \implies y'(0) = 0\), \(y''(t) = 4\cos(2t) \implies y'' + 4y = 4\cos(2t) + 4(1 - \cos 2t) = 4\) ✓!<br>
      2) A20(b) formülünde \(\alpha = 2,\; \beta = 4\) koyalım:
      \[ I(4) = \frac{1}{2}\sqrt{\frac{\pi}{2}}\,e^{-4^2/(4\cdot 2)} = \frac{1}{2}\sqrt{\frac{\pi}{2}}\,e^{-16/8} = \mathbf{\frac{1}{2}\sqrt{\frac{\pi}{2}}\,e^{-2}}. \]
    </div>
  </div>
</div>

<div class="blatt-divider">Teil B — Kleingruppenübung / KGÜ (Aufgabe B 10 – B 12)</div>

<!-- ==================== AUFGABE B 10 ==================== -->
<div class="aufgabe-card" id="auf-b10">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 10 — Vier Kurvenintegrale (Parabel, Helix, Ellipse &amp; Offenes 27-Eck)</div>
    </div>
    <span class="page-ref">Blatt 5 • S. 3 • Lab 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Aşağıdaki her bir eğri için \(\displaystyle\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) eğri integralini hesaplayınız:<br>
    <strong>(a) Parabelbogen:</strong> \(\mathbf{F}(x,y) = (y, x^2)^\top\), \(\gamma(t) = (t, t^2)^\top\), \(t \in [0,1]\).<br>
    <strong>(b) Schraubenlinie:</strong> \(\mathbf{F}(x,y,z) = (-y, x, z)^\top\), \(\gamma(t) = (\cos t, \sin t, t)^\top\), \(t \in [0, 2\pi]\).<br>
    <strong>(c) Ellipse (\(a,b>0\)):</strong> \(\mathbf{F}(x,y) = (x - y^3,\; x^3 + y)^\top\), \(\gamma(t) = (a\cos t, b\sin t)^\top\), \(t \in [0, 2\pi]\).<br>
    <strong>(d) Offenes 27-Eck:</strong> \(\Omega = \mathbb{R}^2\setminus\{\mathbf{0}\}\) üzerinde \(\mathbf{F}(x,y) = \dfrac{\cos(x^2+y^2)}{x^2+y^2}\begin{pmatrix}x\\y\end{pmatrix} + \dfrac{1}{x^2+y^2}\begin{pmatrix}-y\\x\end{pmatrix}\) ve \(k=0,1,\dots,25\) için \(p_k = \left(\cos\frac{2\pi k}{27},\; \sin\frac{2\pi k}{27}\right)^\top\) köşelerini birleştiren 26 doğru parçası. <em>(Hinweis: Rechnen Sie möglichst wenig — Mümkün olduğunca az hesap yapın!)</em></p>
    <p style="margin-bottom:0"><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-labs-quiz','lab-huk-curves')">Lab 1'de Açık 27-Gen Homotopisini Canlı Gör →</button></p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Parça</th><th>Eğri / Bölge</th><th>Hız \(\dot{\gamma}(t)\)</th><th>Strateji</th></tr></thead>
      <tbody>
        <tr><td>(a), (b)</td><td>Parabol &amp; Helis</td><td>\((1, 2t)^\top\) / \((-\sin t, \cos t, 1)^\top\)</td><td>Doğrudan tanım \(\int_a^b \mathbf{F}(\gamma)\cdot\dot{\gamma}\,dt\)</td></tr>
        <tr><td>(c)</td><td>Elips (\(a,b>0\))</td><td>\((-a\sin t, b\cos t)^\top\)</td><td>Çift açı özdeşliği \(\int_0^{2\pi}\sin^4 t\,dt = \frac{3\pi}{4}\)</td></tr>
        <tr><td>(d)</td><td>Açık 27-Gen (\(\mathbb{R}^2\setminus\{0\}\))</td><td>26 kiriş (hesaplama!)</td><td>Radyal potansiyel (\(=0\)) + radyal homotopi (\(\frac{52\pi}{27}\))</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a) &amp; (b): Parabol Yayı ve Helis">
      • <strong>(a) Parabelbogen:</strong> \(\dot{\gamma}(t) = (1, 2t)^\top\), \(\mathbf{F}(\gamma(t)) = (t^2, t^2)^\top\).
      \[ \begin{aligned} \int_\gamma \mathbf{F}\cdot d\mathbf{x} &= \int_0^1 \begin{pmatrix}t^2\\t^2\end{pmatrix}\cdot\begin{pmatrix}1\\2t\end{pmatrix}dt = \int_0^1 (t^2 + 2t^3)\,dt \\ &= \left[\frac{t^3}{3} + \frac{t^4}{2}\right]_0^1 = \left(\frac{1}{3} + \frac{1}{2}\right) - (0 + 0) = \frac{2 + 3}{6} = \mathbf{\frac{5}{6}}. \end{aligned} \]
      • <strong>(b) Schraubenlinie (Helis):</strong> \(\dot{\gamma}(t) = (-\sin t,\; \cos t,\; 1)^\top\), \(\mathbf{F}(\gamma(t)) = (-\sin t,\; \cos t,\; t)^\top\).
      \[ \begin{aligned} \int_\gamma \mathbf{F}\cdot d\mathbf{x} &= \int_0^{2\pi} \big((-\sin t)^2 + \cos^2 t + t\cdot 1\big)\,dt = \int_0^{2\pi} (1 + t)\,dt \\ &= \left[t + \frac{t^2}{2}\right]_0^{2\pi} = \left(2\pi + \frac{(2\pi)^2}{2}\right) - 0 = 2\pi + \frac{4\pi^2}{2} = \mathbf{2\pi + 2\pi^2}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her iki alanda da \(\operatorname{rot}\mathbf{F} \neq \mathbf{0}\) olduğu için doğrudan tanım integrali en kısa ve hatasız yoldur.</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (c): Elips İntegrali &amp; sin⁴ t / cos⁴ t Çift Açı İndirgemesi">
      \(\dot{\gamma}(t) = (-a\sin t,\; b\cos t)^\top\), \(\mathbf{F}(\gamma(t)) = (a\cos t - b^3\sin^3 t,\; a^3\cos^3 t + b\sin t)^\top\). İç çarpımı açıp terimleri gruplayalım:
      \[ \begin{aligned} \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t) &= (a\cos t - b^3\sin^3 t)(-a\sin t) + (a^3\cos^3 t + b\sin t)(b\cos t) \\ &= -a^2\cos t\sin t + ab^3\sin^4 t + a^3 b\cos^4 t + b^2\sin t\cos t \\ &= (b^2 - a^2)\sin t\cos t + ab^3\sin^4 t + a^3 b\cos^4 t. \end{aligned} \]
      • İlk terim (\(u = \sin t \implies du = \cos t\,dt\)): \(\int_0^{2\pi}\sin t\cos t\,dt = \left[\frac{1}{2}\sin^2 t\right]_0^{2\pi} = \frac{1}{2}(0 - 0) = 0\).<br>
      • \(\sin^4 t\) ve \(\cos^4 t\) indirgemesi (iki kez çift açı: \(\sin^2 t = \frac{1-\cos 2t}{2}\), \(\cos^2 t = \frac{1+\cos 2t}{2}\) ve \(\cos^2 2t = \frac{1+\cos 4t}{2}\)):
      \[ \begin{aligned} \sin^4 t &= (\sin^2 t)^2 = \left(\frac{1 - \cos 2t}{2}\right)^2 = \frac{1 - 2\cos 2t + \cos^2 2t}{4} \\ &= \frac{1}{4} - \frac{1}{2}\cos 2t + \frac{1 + \cos 4t}{8} = \left(\frac{2}{8} + \frac{1}{8}\right) - \frac{1}{2}\cos 2t + \frac{1}{8}\cos 4t = \frac{3}{8} - \frac{1}{2}\cos 2t + \frac{1}{8}\cos 4t, \\ \cos^4 t &= (\cos^2 t)^2 = \left(\frac{1 + \cos 2t}{2}\right)^2 = \frac{1 + 2\cos 2t + \cos^2 2t}{4} = \frac{3}{8} + \frac{1}{2}\cos 2t + \frac{1}{8}\cos 4t. \end{aligned} \]
      \([0, 2\pi]\) üzerinde \(\int_0^{2\pi}\cos(2t)\,dt = \left[\frac{1}{2}\sin 2t\right]_0^{2\pi} = 0\) ve \(\int_0^{2\pi}\cos(4t)\,dt = \left[\frac{1}{4}\sin 4t\right]_0^{2\pi} = 0\) olduğundan yalnızca \(\frac{3}{8}\) sabit terimi kalır:
      \[ \int_0^{2\pi} \sin^4 t\,dt = \int_0^{2\pi} \frac{3}{8}\,dt = \frac{3}{8}\cdot 2\pi = \frac{3\pi}{4}, \qquad \int_0^{2\pi} \cos^4 t\,dt = \int_0^{2\pi} \frac{3}{8}\,dt = \frac{3\pi}{4}. \]
      Toplam: \(0 + ab^3\cdot\frac{3\pi}{4} + a^3 b\cdot\frac{3\pi}{4} = \mathbf{\dfrac{3\pi}{4}ab(a^2+b^2)}\)!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\sin^4 t\) ve \(\cos^4 t\)'yi adım adım çift açı ile açtık — \(x\,dx + y\,dy = d(\frac{x^2+y^2}{2})\) potansiyel kısmı kapalı elipste baştan \(0\) verdiği için zaten \((b^2-a^2)\sin t\cos t\) teriminin düşmesi şarttı!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (d): Açık 27-Gen — Radyal Kısım (= 0)">
      \(r = \sqrt{x^2+y^2}\) ve \(\hat{\mathbf{e}}_r = \frac{1}{r}(x, y)^\top \implies (x, y)^\top = r\hat{\mathbf{e}}_r\) olduğundan \(\frac{\cos(x^2+y^2)}{x^2+y^2}\begin{pmatrix}x\\y\end{pmatrix} = \frac{\cos(r^2)}{r^2}\cdot r\hat{\mathbf{e}}_r = \frac{\cos(r^2)}{r}\hat{\mathbf{e}}_r\) olur! Alanı iki parçaya ayıralım: \(\mathbf{F} = \mathbf{F}_{\text{rad}} + \mathbf{F}_{\text{vort}}\), burada \(\mathbf{F}_{\text{rad}}(\mathbf{x}) = \frac{\cos(r^2)}{r}\hat{\mathbf{e}}_r\) ve \(\mathbf{F}_{\text{vort}}(\mathbf{x}) = \frac{1}{r^2}(-y, x)^\top\).<br>
      Eğrinin başlangıç ve bitiş noktaları birim çember üzerindedir:
      \[ p_0 = \gamma(0) = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad p_{26} = \gamma(26) = \begin{pmatrix} \cos\frac{52\pi}{27} \\ \sin\frac{52\pi}{27} \end{pmatrix} \quad \Longrightarrow \quad |p_0| = |p_{26}| = 1! \]
      <strong>Satz 1.10</strong> (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) gereği sürekli radyal alan \(\mathbf{F}_{\text{rad}}\) bir Gradientenfeld'dir: \(\phi_{\text{rad}}(\mathbf{x}) = \int_1^{|\mathbf{x}|} \frac{\cos(r^2)}{r}\,dr\) (\(\phi_{\text{rad}}\)'ın elemanter ilkeli olmasına HİÇ gerek yok!). 1. Hauptsatz:
      \[ \int_\gamma \mathbf{F}_{\text{rad}}\cdot d\mathbf{x} = \phi_{\text{rad}}(|p_{26}|) - \phi_{\text{rad}}(|p_0|) = \phi_{\text{rad}}(1) - \phi_{\text{rad}}(1) = \mathbf{0}! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 26 ayrı doğru parçasında \(\cos(x^2+y^2)\) integrali almak imkânsızdır — sadece başlangıç ve bitiş yarıçaplarının eşit (\(=1\)) olması radyal kısmı 0 satırda sıfırladı!</div>
    </div>

    <div class="step-item" data-step-title="4. Adım (d): Açık 27-Gen — Girdap Kısmında Sabit Uçlu Radyal Homotopi">
      Her kiriş \(p_k \to p_{k+1}\) birim çemberde merkez açısı \(\frac{2\pi}{27}\) olan bir ikizkenar üçgen oluşturur (\(|p_k|=|p_{k+1}|=1\)); bu üçgenin orijinden kiriş ortasına inen yüksekliği (yarım açı \(\frac{\pi}{27}\) ile dik üçgenden) tam \(\cos\!\left(\frac{\pi}{27}\right) > 0\)'dır! Dolayısıyla her \(t \in [0,26]\) için \(\cos\!\left(\frac{\pi}{27}\right) \le |\gamma(t)| \le 1\) sağlanır.<br>
      Şimdi uç noktaları sabit tutan radyal izdüşüm homotopisini kuralım:
      \[ H(s, t) = \frac{\gamma(t)}{1 - s + s|\gamma(t)|}, \qquad s \in [0, 1],\; t \in [0, 26]. \]
      • \(s=0\): \(H(0,t) = \gamma(t)\) (26 kiriş).<br>
      • \(s=1\): \(H(1,t) = \frac{\gamma(t)}{|\gamma(t)|}\) — tam olarak birim çember üzerinde \(\theta = 0\)'dan \(\theta = \frac{52\pi}{27}\)'ye giden yay \(\tilde{\gamma}(\theta) = (\cos\theta, \sin\theta)^\top\)!<br>
      • Uç noktalar sabit: \(|p_0| = |p_{26}| = 1 \implies H(s,0) = \frac{p_0}{1 - s + s\cdot 1} = p_0\) ve \(H(s,26) = p_{26}\) her \(s\) için!<br>
      • Orijinden uzak: Payda \(1 - s + s|\gamma(t)|\), \(1\) ile \(|\gamma(t)| \in [\cos(\frac{\pi}{27}), 1]\) arasında olduğundan \(0 < 1 - s + s|\gamma(t)| \le 1\), dolayısıyla \(|H(s,t)| = \frac{|\gamma(t)|}{1 - s + s|\gamma(t)|} \ge |\gamma(t)| \ge \cos(\frac{\pi}{27}) > 0\) — yani tamamen \(\mathbb{R}^2\setminus\{\mathbf{0}\}\)'da kalır!<br>
      \(\operatorname{rot}\mathbf{F}_{\text{vort}} = 0\) olduğundan sabit uçlu homotopi değişmezliğiyle \(\tilde{\gamma}(\theta) = (\cos\theta, \sin\theta)^\top\), \(\dot{\tilde{\gamma}}(\theta) = (-\sin\theta, \cos\theta)^\top\) üzerinde hesaplarız:
      \[ \int_\gamma \mathbf{F}\cdot d\mathbf{x} = 0 + \int_{\tilde{\gamma}} \mathbf{F}_{\text{vort}}\cdot d\mathbf{x} = \int_0^{\frac{52\pi}{27}} \frac{(-\sin\theta)^2 + \cos^2\theta}{\cos^2\theta + \sin^2\theta}\,d\theta = \int_0^{\frac{52\pi}{27}} 1\,d\theta = \mathbf{\frac{52\pi}{27}}! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 27. kenar eksik olduğu için eğri <em>açıktır</em> — bu yüzden kapalı çevrim gibi \(2\pi = \frac{54\pi}{27}\) değil, tam bir dilim eksik olan \(\frac{52\pi}{27}\) çıktı!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    (c)'de \(a=b=R\) koyalım: \(\frac{3\pi}{4}R^2(2R^2) = \frac{3\pi}{2}R^4\); 2B Stokes kontrolü: \(\operatorname{rot}\mathbf{F} = 3x^2+3y^2 = 3r^2 \implies \int_0^{2\pi}\int_0^R 3r^3\,dr\,d\theta = 6\pi\cdot\frac{R^4}{4} = \frac{3\pi}{2}R^4\) ✓! (d)'de 27. kenarı ekleseydik tam çember \(2\pi = \frac{54\pi}{27}\) olacaktı; tek eksik kenar \(\frac{2\pi}{27}\) çıkar \(\implies \frac{52\pi}{27}\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — "Mümkün Olduğunca Az Hesap Yap" (Çokgen / Karmaşık Eğri)</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Alanı <strong>potansiyel/radyal kısım + girdap kısmı</strong> diye ayır!</li>
      <li>Radyal/potansiyel kısım için sadece uç noktaların yarıçaplarına (\(|p_{\text{son}}|, |p_{\text{baş}}|\)) bak — eşitse cevap \(0\)'dır!</li>
      <li>Girdap kısmında \(\operatorname{rot}=0\) olduğu için eğriyi sabit uçlarla (veya kapalıysa homotopiyle) birim çember yayına yansıtıp sadece açı farkı \(\Delta\theta\)'yı oku!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 10d Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>B10(d)'deki aynı \(\mathbf{F}(x,y)\) alanının, birim çember üzerindeki \(q_k = \left(\cos\frac{2\pi k}{12},\; \sin\frac{2\pi k}{12}\right)^\top\) köşelerini \(k=0\)'dan \(k=9\)'a kadar (9 doğru parçası, açık 12-gen!) birleştiren poligon boyunca \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) integralini hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Radyal Parça</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Homotopi Güvenliği</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Toplam Açı</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(|q_0| = |q_9| = 1\) olduğundan \(\int_\gamma \mathbf{F}_{\text{rad}}\cdot d\mathbf{x} = \phi_{\text{rad}}(1)-\phi_{\text{rad}}(1) = 0\).</div>
    <div class="hint-panel" data-hint-panel="2">Her kirişin orijine en yakın mesafesi \(\cos(\pi/12) > 0\)'dır; radyal izdüşüm \(H(s,t)\) orijine hiç değmez ve uçları sabit tutar.</div>
    <div class="hint-panel" data-hint-panel="3">9 parça toplam \(\theta = 9 \cdot \frac{2\pi}{12} = \frac{3\pi}{2}\) açısını tarar!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong> Radyal parça \(0\), girdap parçası birim çember yayı \([0, \frac{3\pi}{2}]\) boyunca \(\int_0^{3\pi/2} 1\,d\theta = \mathbf{\frac{3\pi}{2}}\).
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 11 ==================== -->
<div class="aufgabe-card" id="auf-b11">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 11 — Singularitäten rotationsfreier Felder</div>
    </div>
    <span class="page-ref">Blatt 5 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(p \in \mathbb{R}^2\) ve \(\mathbf{F} \in C^1(\mathbb{R}^2\setminus\{p\}; \mathbb{R}^2)\) rotasyonsuz (\(\operatorname{rot}\mathbf{F} = 0\)) olsun. \(\mathbb{R}^2\setminus\{p\}\) içinde \(\displaystyle\oint_\gamma \mathbf{F}\cdot d\mathbf{x} = C \neq 0\) sağlayan kapalı bir \(\gamma\) eğrisi verilsin.<br>
    <strong>(a)</strong> \(\mathbf{F}\)'nin \(p\) yakınında sınırsız olduğunu, yani her \(\delta > 0\) için \(\sup_{0 < |\mathbf{x}-p| < \delta} |\mathbf{F}(\mathbf{x})| = \infty\) olduğunu gösteriniz.<br>
    <strong>(b)</strong> \(p = \mathbf{0}\) ve \(\mathbf{F}(x,y) = \dfrac{\sqrt{x^2+y^2} - x}{(x^2+y^2)^{3/2}}\begin{pmatrix}-y\\x\end{pmatrix}\) örneğinde buna rağmen \(\lim_{\mathbf{x}\to\mathbf{0}} |\mathbf{F}(\mathbf{x})| = \infty\) olmak zorunda olmadığını gösteriniz. <em>(Hinweis: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y,x)^\top - \nabla\left(\frac{y}{\sqrt{x^2+y^2}}\right)\).)</em></p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Kanıttaki Rolü</th></tr></thead>
      <tbody>
        <tr><td>\(\gamma_\lambda(t)\)</td><td>Skalierte Kurve um \(p\)</td><td>\(p\) etrafında \(\lambda\) kat küçültülmüş eğri</td><td>\(\gamma_\lambda(t) = p + \lambda(\gamma(t)-p)\)</td></tr>
        <tr><td>\(\mathcal{L}(\gamma)\)</td><td>Kurvenlänge</td><td>Orijinal \(\gamma\) eğrisinin yay uzunluğu</td><td>\(\mathcal{L}(\gamma_\lambda) = \lambda\,\mathcal{L}(\gamma) \to 0\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Eğriyi p Etrafında Radyal Olarak Büzme (Homotopi!)">
      \(\gamma : [a,b] \to \mathbb{R}^2\setminus\{p\}\) kapalı eğrisinin \(p\)'ye en büyük uzaklığı \(M := \max_{t\in[a,b]}|\gamma(t)-p| > 0\) ve uzunluğu \(\mathcal{L}(\gamma) = \int_a^b |\dot{\gamma}(t)|\,dt > 0\) olsun.<br>
      Herhangi bir \(\lambda \in (0, 1]\) ölçeği için \(p\) merkezli küçültülmüş eğriyi tanımlayalım:
      \[ \gamma_\lambda(t) := p + \lambda\big(\gamma(t) - p\big), \qquad t \in [a, b]. \]
      Bunu \(\gamma\)'ya bağlayan sürekli homotopi \(H(s, t) := p + (1 - s + s\lambda)(\gamma(t) - p)\) (\(s \in [0, 1]\)) için \(1 - s + s\lambda \ge \lambda > 0\) ve \(|\gamma(t)-p| > 0\) olduğundan \(H(s,t) \neq p\)! Yani \(\gamma_\lambda\) ile \(\gamma\), \(\mathbb{R}^2\setminus\{p\}\) içinde <strong>homotopiktir</strong>!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sarım sayısı teoremi bile kullanmadan, sadece \(\gamma\)'yı \(p\)'ye doğru \(\lambda\) ölçeğiyle büzerek integral değerini sabit \(C\) tutmayı başardık!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): Standart İntegral Tahmini İle Supremum → ∞">
      \(\operatorname{rot}\mathbf{F} = 0\) olduğu için homotopi değişmezliği \(\oint_{\gamma_\lambda} \mathbf{F}\cdot d\mathbf{x} = \oint_\gamma \mathbf{F}\cdot d\mathbf{x} = C\) verir. Ayrıca \(\dot{\gamma}_\lambda(t) = \lambda\dot{\gamma}(t)\). Cauchy-Schwarz eşitsizliği ile:
      \[ |C| = \left|\int_a^b \mathbf{F}(\gamma_\lambda(t))\cdot \lambda\dot{\gamma}(t)\,dt\right| \le \int_a^b |\mathbf{F}(\gamma_\lambda(t))|\cdot\lambda|\dot{\gamma}(t)|\,dt \le \left(\sup_{\mathbf{x}\in\operatorname{im}(\gamma_\lambda)} |\mathbf{F}(\mathbf{x})|\right)\cdot \lambda\,\mathcal{L}(\gamma). \]
      Keyfi verilen \(\delta > 0\) için \(\lambda \in (0, \min(1, \delta/M))\) seçtiğimizde her \(t\) için \(0 < |\gamma_\lambda(t) - p| = \lambda|\gamma(t)-p| \le \lambda M < \delta\) olur, yani tüm eğri delikli \(\delta\)-diskinin içindedir! O hâlde her küçük \(\lambda > 0\) için:
      \[ \sup_{0 < |\mathbf{x}-p| < \delta} |\mathbf{F}(\mathbf{x})| \ge \frac{|C|}{\lambda\,\mathcal{L}(\gamma)} \xrightarrow{\lambda \to 0^+} \infty \quad \Longrightarrow \quad \mathbf{\sup_{0 < |\mathbf{x}-p| < \delta} |\mathbf{F}(\mathbf{x})| = \infty}! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Uzunluk \(\lambda\mathcal{L}(\gamma) \to 0\) küçülürken iş integrali \(|C| > 0\) sabit kalıyorsa, alan şiddetinin \(1/\lambda\) hızında patlaması matematiksel bir zorunluluktur!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): İpucundaki Gradyan Ayrışımını Cebirsel Doğrulama">
      \(r = \sqrt{x^2+y^2}\) olsun. Önce \(\nabla\!\left(\frac{y}{r}\right)\) gradyanını bölüm kuralıyla hesaplayalım (\(\partial_x r = \frac{x}{r}\), \(\partial_y r = \frac{y}{r}\)):
      \[ \begin{aligned} \frac{\partial}{\partial x}\!\left(\frac{y}{r}\right) &= y\cdot\left(-\frac{1}{r^2}\cdot\frac{\partial r}{\partial x}\right) = y\cdot\left(-\frac{1}{r^2}\cdot\frac{x}{r}\right) = -\frac{xy}{r^3}, \\ \frac{\partial}{\partial y}\!\left(\frac{y}{r}\right) &= \frac{1\cdot r - y\cdot(y/r)}{r^2} = \frac{\frac{r^2 - y^2}{r}}{r^2} = \frac{r^2 - y^2}{r^3} = \frac{(x^2 + y^2) - y^2}{r^3} = \frac{x^2}{r^3}. \end{aligned} \]
      Şimdi girdap alanını \(\frac{1}{r^2} = \frac{r}{r^3}\) biçiminde ortak paydaya getirip bu gradyanı çıkaralım:
      \[ \begin{aligned} \frac{1}{r^2}\begin{pmatrix}-y\\x\end{pmatrix} - \begin{pmatrix}-xy/r^3\\x^2/r^3\end{pmatrix} &= \begin{pmatrix}\dfrac{-yr - (-xy)}{r^3} \\ \dfrac{xr - x^2}{r^3}\end{pmatrix} = \begin{pmatrix}\dfrac{-y(r - x)}{r^3} \\ \dfrac{x(r - x)}{r^3}\end{pmatrix} \\ &= \frac{r - x}{r^3}\begin{pmatrix}-y\\x\end{pmatrix} = \frac{\sqrt{x^2+y^2} - x}{(x^2+y^2)^{3/2}}\begin{pmatrix}-y\\x\end{pmatrix} = \mathbf{F}(x,y) \;\checkmark! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\mathbf{F}\)'yi (girdap) \(-\) (gradyan) biçiminde yazarak \(\operatorname{rot}\mathbf{F}=0\) ve \(\oint_{S^1}\mathbf{F}\cdot d\mathbf{x} = 2\pi - 0 = 2\pi \neq 0\) şartlarını tek satırda doğruladık!</div>
    </div>

    <div class="step-item" data-step-title="4. Adım (b): Pozitif x-Ekseninde Limitin Sıfır Çıkması!">
      Bu \(\mathbf{F}\) alanı (a)'nın tüm koşullarını sağlar (\(\operatorname{rot}\mathbf{F}=0\), \(\oint_{S^1}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\)).<br>
      Şimdi orijine <strong>pozitif \(x\)-ekseni boyunca</strong> \((x, 0)\) (\(x > 0\)) yaklaşalım:
      \[ \sqrt{x^2 + 0^2} - x = |x| - x = x - x = 0 \quad \Longrightarrow \quad \mathbf{F}(x, 0) = \mathbf{0} \quad (\forall x > 0)! \]
      Dolayısıyla \(\lim_{x \to 0^+} |\mathbf{F}(x, 0)| = \mathbf{0} \neq \infty\)! Demek ki \(\lim_{\mathbf{x}\to\mathbf{0}} |\mathbf{F}(\mathbf{x})| = \infty\) <strong>GEÇERLİ DEĞİLDİR!</strong><br>
      <em>(Not: Negatif \(x\)-eksenine yakın açılarda \(r - x \approx 2r \implies |\mathbf{F}| \approx \frac{2}{r} \to \infty\), bu yüzden supremum yine sonsuzdur — yani (a) ile tam uyumludur!)</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Supremumun \(\infty\) olması "en az bir yönde patlama var" demektir; oysa \(\lim_{\mathbf{x}\to p} |\mathbf{F}| = \infty\) "HER yönden patlama var" anlamındadır — ikisi arasındaki mantıksal farkı netçe ayırdık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Kutupsal koordinatlarda \(x = r\cos\theta\), \(y = r\sin\theta\) koyalım: \(|\mathbf{F}| = \frac{r(1-\cos\theta)}{r^3}\cdot r = \frac{1-\cos\theta}{r}\)! Görüldüğü gibi \(\theta = 0\)'da (pozitif \(x\)-ekseni) \(1-\cos 0 = 0\), oysa \(\theta = \pi\)'de (negatif \(x\)-ekseni) \(\frac{2}{r} \to \infty\)!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Supremum vs Limit Ayrımı</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Bir delik etrafında \(\oint\mathbf{F}\cdot d\mathbf{x}=C\neq 0\) ise eğriyi \(\lambda\to 0^+\) ile büzerek \(\sup|\mathbf{F}|\ge \frac{|C|}{\lambda\mathcal{L}(\gamma)}\to\infty\) elde et.</li>
      <li>Limitin \(\infty\) olmadığını çürütmek için tek bir yön/doğru bulup o doğrultuda \(|\mathbf{F}|\)'nin sınırlı (veya \(0\)) kaldığını göstermen yeterlidir!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 11b Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(\mathbf{G}(x,y) = \frac{1}{x^2+y^2}(-y,x)^\top + \nabla\!\left(\frac{x}{\sqrt{x^2+y^2}}\right)\) alanını açık biçimde yaz ve bu alanın hangi yarım eksen boyunca sıfırlandığını (yani \(\lim |\mathbf{G}| = \infty\) olmadığını) göster.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Gradyan</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Ortak Payda</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Sıfır Ekseni</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\partial_x(x/r) = \frac{y^2}{r^3}\) ve \(\partial_y(x/r) = -\frac{xy}{r^3}\).</div>
    <div class="hint-panel" data-hint-panel="2">\(\mathbf{G} = \left(\frac{-yr+y^2}{r^3},\; \frac{xr-xy}{r^3}\right)^\top = \frac{r - y}{r^3}(-y, x)^\top\)!</div>
    <div class="hint-panel" data-hint-panel="3">\(r - y = \sqrt{x^2+y^2} - y = 0\) pozitif \(y\)-ekseni \((0, y)\) (\(y > 0\)) üzerinde sağlanır!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong> \(r = \sqrt{x^2+y^2}\) için \(\partial_x(x/r) = \frac{r - x^2/r}{r^2} = \frac{r^2 - x^2}{r^3} = \frac{y^2}{r^3}\) ve \(\partial_y(x/r) = -\frac{xy}{r^3}\). Ortak payda \(r^3\) ile toplarsak:
      \[ \mathbf{G}(x, y) = \begin{pmatrix} \frac{-yr + y^2}{r^3} \\ \frac{xr - xy}{r^3} \end{pmatrix} = \frac{r - y}{r^3}\begin{pmatrix} -y \\ x \end{pmatrix} = \frac{\sqrt{x^2+y^2} - y}{(x^2+y^2)^{3/2}}\begin{pmatrix} -y \\ x \end{pmatrix}. \]
      \(\operatorname{rot}\mathbf{G} = 0\) ve \(\oint_{S^1}\mathbf{G}\cdot d\mathbf{x} = 2\pi + 0 = 2\pi \neq 0\), ancak pozitif \(y\)-ekseni \((0, y)\) (\(y > 0\)) üzerinde \(\sqrt{0 + y^2} - y = y - y = 0 \implies \mathbf{G}(0, y) = \mathbf{0}\) olduğundan \(\lim_{\mathbf{x}\to\mathbf{0}}|\mathbf{G}(\mathbf{x})| = \infty\) değildir!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 12 ==================== -->
<div class="aufgabe-card" id="auf-b12">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 12 — Das Coulombfeld &amp; Dirac-Monopol \(\mathbf{A}_\pm\) (Global \(\mathbf{A}\) Yok!)</div>
    </div>
    <span class="page-ref">Blatt 5 • S. 4</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(\Omega = \mathbb{R}^3\setminus\{\mathbf{0}\}\), \(r = |\mathbf{x}|\) ve \(\mathbf{E}(\mathbf{x}) = \dfrac{\mathbf{x}}{|\mathbf{x}|^3}\) Coulomb alanı veriliyor.<br>
    <strong>(a)</strong> \(\operatorname{div}\mathbf{E} = 0\) ve \(\operatorname{rot}\mathbf{E} = \mathbf{0}\) olduğunu gösteriniz.<br>
    <strong>(b)</strong> \(C^2\) vektör alanları için \(\operatorname{rot}(\operatorname{rot}\mathbf{F}) = \nabla(\operatorname{div}\mathbf{F}) - \Delta\mathbf{F}\) özdeşliğini kanıtlayınız ve buradan \(\Delta\mathbf{E}\)'yi bulunuz.<br>
    <strong>(c)</strong> \(\operatorname{div}\mathbf{E} = 0\) olmasına rağmen \(\mathbf{E}\)'nin \(\Omega\) üzerinde bir <strong>Rotationsfeld (global vektör potansiyelli) OLMADIĞINI</strong> gösteriniz. <em>(Hinweis: \(U_\pm = \mathbb{R}^3\setminus\{(0,0,z) : \pm z \le 0\}\) üzerinde \(\mathbf{A}_\pm(x,y,z) = \pm\dfrac{1}{r(r\pm z)}(-y, x, 0)^\top\) alanının \(\mathbf{E}\)'nin vektör potansiyeli olduğunu doğrulayın ve \(\mathbf{A}_+ - \mathbf{A}_-\)'nin \(U_+ \cap U_-\) üzerinde Gradientenfeld olmadığını gösterin.)</em></p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Tanım Bölgesi</th></tr></thead>
      <tbody>
        <tr><td>\(\mathbf{E}(\mathbf{x})\)</td><td>Coulombfeld</td><td>Nokta yükün elektrik alanı \(\mathbf{x}/r^3\)</td><td>\(\Omega = \mathbb{R}^3\setminus\{\mathbf{0}\}\)</td></tr>
        <tr><td>\(U_+,\; U_-\)</td><td>Geschlitzter \(\mathbb{R}^3\) (Dirac-String)</td><td>Negatif / pozitif \(z\)-yarım ekseni çıkarılmış \(\mathbb{R}^3\)</td><td>Her biri yıldız bölgedir!</td></tr>
        <tr><td>\(\mathbf{A}_+,\; \mathbf{A}_-\)</td><td>Dirac-Monopol-Vektorpotentiale</td><td>Kuzey / güney yarım eksen tekilli potansiyeller</td><td>\(U_+ \cap U_- = \mathbb{R}^3\setminus\{z\text{-ekseni}\}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a) &amp; (b): div E = 0, rot E = 0 ve Levi-Civita İle ΔE = 0">
      • <strong>(a)</strong> \(\partial_i(r^{-1}) = -r^{-2}\frac{x_i}{r} = -\frac{x_i}{r^3} \implies \mathbf{E} = -\nabla\!\left(\frac{1}{r}\right)\). Schwarz gereği <strong>\(\operatorname{rot}\mathbf{E} = -\operatorname{rot}\nabla(r^{-1}) = \mathbf{0}\)</strong>!<br>
      Divergenz doğrudan çarpım + zincir kuralıyla (\(\partial_i(r^{-3}) = -3r^{-4}\partial_i r = -3x_i r^{-5}\), veya Blatt 1 A3c ile \(\alpha = -1 = 2 - 3\)):
      \[ \begin{aligned} \operatorname{div}\mathbf{E} &= \sum_{i=1}^3 \frac{\partial}{\partial x_i}\!\left(x_i r^{-3}\right) = \sum_{i=1}^3 \left(1\cdot r^{-3} + x_i(-3x_i r^{-5})\right) \\ &= 3r^{-3} - 3(x_1^2+x_2^2+x_3^2)r^{-5} = 3r^{-3} - 3r^2 r^{-5} = 3r^{-3} - 3r^{-3} = \mathbf{0} \;\checkmark! \end{aligned} \]
      • <strong>(b) Levi-Civita (Blatt 2 A5a) ile \(\operatorname{rot}\operatorname{rot}\mathbf{F}\):</strong>
      \[ \begin{aligned} (\operatorname{rot}\operatorname{rot}\mathbf{F})_i &= \sum_{j,k=1}^3 \varepsilon_{ijk}\partial_j\!\left(\sum_{m,n=1}^3 \varepsilon_{kmn}\partial_m F_n\right) \\ &= \sum_{j,m,n=1}^3 (\delta_{im}\delta_{jn} - \delta_{in}\delta_{jm})\,\partial_j\partial_m F_n \\ &= \sum_{j,m,n=1}^3 \delta_{im}\delta_{jn}\,\partial_j\partial_m F_n - \sum_{j,m,n=1}^3 \delta_{in}\delta_{jm}\,\partial_j\partial_m F_n \\ &= \sum_{j=1}^3 \partial_j\partial_i F_j - \sum_{j=1}^3 \partial_j\partial_j F_i. \end{aligned} \]
      \(C^2\) Schwarz teoremiyle \(\partial_j\partial_i F_j = \partial_i(\partial_j F_j)\) yazıp toplam dışına \(\partial_i\) alalım:
      \[ (\operatorname{rot}\operatorname{rot}\mathbf{F})_i = \partial_i\!\left(\sum_{j=1}^3 \partial_j F_j\right) - \sum_{j=1}^3 \partial_j^2 F_i = \big(\nabla(\operatorname{div}\mathbf{F})\big)_i - (\Delta\mathbf{F})_i. \]
      Bunu \(\mathbf{E}\)'ye uygularsak: \(\Delta\mathbf{E} = \nabla(\operatorname{div}\mathbf{E}) - \operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(0) - \operatorname{rot}(\mathbf{0}) = \mathbf{0}\)!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 3 bileşeni ayrı ayrı ikinci türevle hesaplamak yerine tek bir vektör özdeşliğiyle \(\Delta\mathbf{E} = \mathbf{0}\) sonucunu 1 satırda çıkardık!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (c-1): rot A_± = E Hesabının Her 3 Bileşeni (Sıfır Atlanan Adım!)">
      Paydaya \(D_\pm := r(r \pm z) = r^2 \pm rz\) diyelim (\(U_\pm\)'de \(r \pm z > 0\) olduğundan \(D_\pm > 0\)). Kısmi türevleri (\(\partial_x r = x/r,\; \partial_y r = y/r,\; \partial_z r = z/r\)) çarpım ve zincir kuralıyla tek tek bulalım:
      \[ \begin{aligned} \partial_z D_\pm &= \partial_z(r^2) \pm \partial_z(r z) = 2r\frac{z}{r} \pm \left(\frac{z}{r}\cdot z + r\cdot 1\right) \\ &= 2z \pm \frac{z^2 + r^2}{r} = \frac{2rz \pm r^2 \pm z^2}{r} = \frac{\pm(r^2 \pm 2rz + z^2)}{r} = \pm\frac{(r \pm z)^2}{r}! \\ \partial_x D_\pm &= \partial_x(r^2 \pm rz) = 2r\frac{x}{r} \pm z\frac{x}{r} = (2r \pm z)\frac{x}{r}, \\ \partial_y D_\pm &= \partial_y(r^2 \pm rz) = 2r\frac{y}{r} \pm z\frac{y}{r} = (2r \pm z)\frac{y}{r}. \end{aligned} \]
      Şimdi \(\mathbf{A}_\pm = \left(\frac{\mp y}{D_\pm},\; \frac{\pm x}{D_\pm},\; 0\right)^\top\) alanının rotasyonunu bölüm kuralıyla (\(\partial_z(\frac{c}{D_\pm}) = -\frac{c\,\partial_z D_\pm}{D_\pm^2}\) ve \((\pm 1)\cdot(\pm 1) = +1\)) bileşen bileşen alalım:<br>
      • <strong>1. bileşen:</strong>
      \[ (\operatorname{rot}\mathbf{A}_\pm)_1 = 0 - \partial_z\!\left(\frac{\pm x}{D_\pm}\right) = -\left(-\frac{(\pm x)\,\partial_z D_\pm}{D_\pm^2}\right) = \dfrac{(\pm x)\left(\pm\frac{(r\pm z)^2}{r}\right)}{r^2(r\pm z)^2} = \mathbf{\dfrac{x}{r^3} = E_1} \;\checkmark! \]
      • <strong>2. bileşen:</strong>
      \[ (\operatorname{rot}\mathbf{A}_\pm)_2 = \partial_z\!\left(\frac{\mp y}{D_\pm}\right) - 0 = -\frac{(\mp y)\,\partial_z D_\pm}{D_\pm^2} = \dfrac{(\pm y)\left(\pm\frac{(r\pm z)^2}{r}\right)}{r^2(r\pm z)^2} = \mathbf{\dfrac{y}{r^3} = E_2} \;\checkmark! \]
      • <strong>3. bileşen:</strong> Önce her iki terime ayrı ayrı bölüm kuralını uygulayalım (\(-\partial_y(\frac{\mp y}{D_\pm}) = +\partial_y(\frac{\pm y}{D_\pm})\)):
      \[ \begin{aligned} (\operatorname{rot}\mathbf{A}_\pm)_3 &= \partial_x\!\left(\frac{\pm x}{D_\pm}\right) + \partial_y\!\left(\frac{\pm y}{D_\pm}\right) \\ &= \pm\frac{1\cdot D_\pm - x\,\partial_x D_\pm}{D_\pm^2} \pm \frac{1\cdot D_\pm - y\,\partial_y D_\pm}{D_\pm^2} = \pm\dfrac{2D_\pm - (x\partial_x D_\pm + y\partial_y D_\pm)}{D_\pm^2}. \end{aligned} \]
      Parantez içi (\(x^2+y^2 = r^2 - z^2 = (r-z)(r+z) = (r\pm z)(r\mp z)\)):
      \[ \begin{aligned} x\partial_x D_\pm + y\partial_y D_\pm &= \frac{2r\pm z}{r}(x^2 + y^2) = \frac{2r\pm z}{r}(r^2 - z^2) \\ &= \frac{r\pm z}{r}(2r\pm z)(r\mp z) = \frac{r\pm z}{r}\big(2r^2 \mp 2rz \pm rz - z^2\big) = \frac{r\pm z}{r}\big(2r^2 \mp rz - z^2\big). \end{aligned} \]
      \(2D_\pm = 2r(r\pm z) = \frac{r\pm z}{r}\cdot 2r^2\) ile farkını alalım (dikkat: \(\pm rz + z^2 = (\pm z)(r \pm z)\)):
      \[ \begin{aligned} 2D_\pm - (x\partial_x D_\pm + y\partial_y D_\pm) &= \frac{r\pm z}{r}\Big[2r^2 - (2r^2 \mp rz - z^2)\Big] \\ &= \frac{r\pm z}{r}(\pm rz + z^2) = \frac{r\pm z}{r}\cdot(\pm z)(r\pm z) = \pm\frac{z(r\pm z)^2}{r}. \end{aligned} \]
      Önündeki \(\pm\) ile çarpıp (\((\pm 1)^2 = +1\)) paydadaki \(D_\pm^2 = r^2(r\pm z)^2\) ile sadeleştirirsek:
      \[ (\operatorname{rot}\mathbf{A}_\pm)_3 = \frac{(\pm 1)\cdot\left(\pm\frac{z(r\pm z)^2}{r}\right)}{r^2(r\pm z)^2} = \mathbf{\dfrac{z}{r^3} = E_3} \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\partial_z D_\pm = \pm\frac{(r\pm z)^2}{r}\) çarpanlara ayırması sayesinde \((r\pm z)^2\) hem payda hem paydada kusursuzca sadeleşti!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (c-2): A_+ − A_- Farkı &amp; Çember İntegrali = 4π ≠ 0">
      \(U_+ \cap U_- = \mathbb{R}^3 \setminus \{(0,0,z) : z \in \mathbb{R}\}\) (\(z\)-ekseni çıkarılmış uzay) üzerinde farkı hesaplayalım (\(r^2 - z^2 = (x^2+y^2+z^2) - z^2 = x^2+y^2\)):
      \[ \begin{aligned} \mathbf{A}_+ - \mathbf{A}_- &= \left(\frac{1}{r(r+z)} - \left(-\frac{1}{r(r-z)}\right)\right)\begin{pmatrix}-y\\x\\0\end{pmatrix} \\ &= \frac{(r-z)+(r+z)}{r(r^2-z^2)}\begin{pmatrix}-y\\x\\0\end{pmatrix} = \frac{2\cancel{r}}{\cancel{r}(x^2+y^2)}\begin{pmatrix}-y\\x\\0\end{pmatrix} = \frac{2}{x^2+y^2}\begin{pmatrix}-y\\x\\0\end{pmatrix}! \end{aligned} \]
      \(xy\)-düzlemindeki birim çember \(\gamma(t) = (\cos t, \sin t, 0)^\top \subset U_+ \cap U_-\) (\(t \in [0, 2\pi]\), \(\dot{\gamma}(t) = (-\sin t, \cos t, 0)^\top\), \(x^2+y^2 = 1\)) üzerinde integral:
      \[ \oint_\gamma (\mathbf{A}_+ - \mathbf{A}_-)\cdot d\mathbf{x} = \int_0^{2\pi} \frac{2}{1}\begin{pmatrix}-\sin t\\\cos t\\0\end{pmatrix}\cdot\begin{pmatrix}-\sin t\\\cos t\\0\end{pmatrix}dt = 2\int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\int_0^{2\pi} 1\,dt = \mathbf{4\pi \neq 0}! \]
      Kapalı eğri integrali sıfırdan farklı olduğundan \(\mathbf{A}_+ - \mathbf{A}_-\) alanı \(U_+ \cap U_-\) üzerinde <strong>Gradientenfeld DEĞİLDİR!</strong>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki yerel potansiyelin farkı tam olarak klasik 2B girdap alanının 2 katı çıktı; \(4\pi\) değeri tam olarak birim kürenin yüzey alanıdır (Gauss akısı)!</div>
    </div>

    <div class="step-item" data-step-title="4. Adım (c-3): Çelişki İle Global Vektorpotential İmkânsızlığı">
      Diyelim ki tüm \(\Omega = \mathbb{R}^3\setminus\{\mathbf{0}\}\) üzerinde \(\operatorname{rot}\mathbf{A} = \mathbf{E}\) sağlayan global bir \(\mathbf{A} \in C^1(\Omega)\) var olsun!<br>
      • \(U_+\) bölgesi \((0,0,1)\)'e göre <strong>yıldız bölgedir</strong> (basit bağlantılı!) ve \(\operatorname{rot}(\mathbf{A}-\mathbf{A}_+) = \mathbf{E}-\mathbf{E} = \mathbf{0} \implies \exists \phi_+ \in C^2(U_+)\) öyle ki \(\mathbf{A} - \mathbf{A}_+ = \nabla\phi_+\).<br>
      • \(U_-\) bölgesi \((0,0,-1)\)'e göre <strong>yıldız bölgedir</strong> ve \(\operatorname{rot}(\mathbf{A}-\mathbf{A}_-) = \mathbf{0} \implies \exists \phi_- \in C^2(U_-)\) öyle ki \(\mathbf{A} - \mathbf{A}_- = \nabla\phi_-\).<br>
      Şimdi \(U_+ \cap U_-\) üzerinde iki eşitliği birbirinden çıkaralım:
      \[ \mathbf{A}_+ - \mathbf{A}_- = (\mathbf{A} - \mathbf{A}_-) - (\mathbf{A} - \mathbf{A}_+) = \nabla(\phi_- - \phi_+). \]
      Yani \(\mathbf{A}_+ - \mathbf{A}_-\) bir Gradientenfeld olmak zorundadır — ama 3. adımda \(\oint_\gamma (\mathbf{A}_+ - \mathbf{A}_-)\cdot d\mathbf{x} = 4\pi \neq 0\) olduğunu kanıtladık! <strong>ÇELİŞKİ!</strong><br>
      Sonuç: \(\operatorname{div}\mathbf{E} = 0\) olmasına rağmen Coulomb alanının \(\mathbb{R}^3\setminus\{\mathbf{0}\}\) üzerinde <strong>global bir vektör potansiyeli YOKTUR!</strong>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu ispat modern fizikteki <em>Dirac manyetik tek kutbu</em> ve cebirsel topolojideki <em>de Rham kohomolojisi (\(H^2(\mathbb{R}^3\setminus\{0\}) \neq 0\))</em> fikrinin en saf, en zarif hâlidir!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Eğer \(\mathbf{E} = \operatorname{rot}\mathbf{A}\) global olarak mümkün olsaydı, kapalı birim küre \(\mathbb{S}^2\) üzerinden akı \(\iint_{\mathbb{S}^2} \mathbf{E}\cdot d\mathbf{S} = 4\pi\) ile Stokes teoremi (\(\partial\mathbb{S}^2 = \emptyset \implies \iint_{\mathbb{S}^2} \operatorname{rot}\mathbf{A}\cdot d\mathbf{S} = 0\)) çelişirdi! İşte \(\oint(\mathbf{A}_+-\mathbf{A}_-)\cdot d\mathbf{x} = 4\pi\) tam olarak o akıdır!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Global Vektör Potansiyel Yokluğunu Kanıtlama</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Delikli bölgeyi iki yıldız bölgeye ört (\(U_+, U_-\)) ve her birinde yerel potansiyeller \(\mathbf{A}_+, \mathbf{A}_-\) bul.</li>
      <li>Kesişimde \(\mathbf{A}_+ - \mathbf{A}_-\)'nin kapalı eğri integralinin sıfırdan farklı olduğunu göster.</li>
      <li>Global \(\mathbf{A}\) varsayımı altında \(\mathbf{A}_+ - \mathbf{A}_- = \nabla(\phi_- - \phi_+)\) çelişkisini kur!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 12 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(\mathbf{E}_q(\mathbf{x}) = \dfrac{q\,\mathbf{x}}{|\mathbf{x}|^3}\) (\(q \neq 0\)) alanı için \(U_+\) üzerindeki \(\mathbf{A}_{+,q}\) yerel vektör potansiyelini yaz ve ekvator çemberi \(\gamma(t) = (R\cos t, R\sin t, 0)^\top\) (\(R>0\)) üzerinde \(\oint_\gamma (\mathbf{A}_{+,q} - \mathbf{A}_{-,q})\cdot d\mathbf{x}\) değerinin yarıçap \(R\)'den bağımsız olarak \(4\pi q\) çıktığını göster.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Doğrusallık</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Fark Alanı</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Yarıçap Sadeleşmesi</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\operatorname{rot}\) doğrusal olduğundan \(\mathbf{A}_{\pm,q} = q\,\mathbf{A}_\pm = \pm\frac{q}{r(r\pm z)}(-y, x, 0)^\top\) yeterlidir!</div>
    <div class="hint-panel" data-hint-panel="2">\(\mathbf{A}_{+,q} - \mathbf{A}_{-,q} = \frac{2q}{x^2+y^2}(-y, x, 0)^\top\).</div>
    <div class="hint-panel" data-hint-panel="3">\(\gamma(t) = (R\cos t, R\sin t, 0)^\top \implies x^2+y^2 = R^2\) ve \((-y,x)\cdot\dot{\gamma} = R^2\sin^2 t + R^2\cos^2 t = R^2\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong> \(\mathbf{A}_{\pm,q} = q\,\mathbf{A}_\pm\) olduğundan \(\mathbf{A}_{+,q} - \mathbf{A}_{-,q} = \frac{2q}{x^2+y^2}(-y, x, 0)^\top\). Ekvator çemberi \(\gamma(t) = (R\cos t, R\sin t, 0)^\top\) için \(\dot{\gamma}(t) = (-R\sin t, R\cos t, 0)^\top\) ve \(x^2 + y^2 = R^2\):
      \[ \oint_\gamma (\mathbf{A}_{+,q}-\mathbf{A}_{-,q})\cdot d\mathbf{x} = \int_0^{2\pi} \frac{2q}{R^2}\bigl((-R\sin t)^2 + (R\cos t)^2\bigr)\,dt = \int_0^{2\pi} \frac{2q}{\cancel{R^2}}\cdot \cancel{R^2}\,dt = \mathbf{4\pi q} \]
      (\(R\)'den tamamen bağımsız!).
    </div>
  </div>
</div>

<!-- MINI QUIZZES FOR BLATT 5 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">Blatt 5 Anlama Kontrolü (2 Hızlı Mini-Quiz)</div>
    <span class="slide-badge">ANINDA GERİ BİLDİRİM</span>
  </div>

  <div class="mini-quiz">
    <div class="mq-q"><strong>Mini-Quiz 1 (A19):</strong> \(\Phi(s) = \int_0^{2\pi} \frac{1+s\cos\theta}{1+2s\cos\theta+s^2}\,d\theta\) için \((\Phi(0{,}5),\; \Phi(1),\; \Phi(2))\) üçlüsü nedir?</div>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! s = 1 noktasında integrand (1+cos θ)/(2+2cos θ) = 1/2'ye sadeleştiği için Φ(1) = π çıkar, 0 veya 2π değil!">A) \((2\pi,\; 2\pi,\; 0)\)</button>
    <button type="button" class="mq-opt" data-correct="true" data-fb="Doğru! s=0,5<1 orijini sarar (2π), s=1 tam orijinden geçer (∫½ dθ = π), s=2>1 sağ yarı düzlemde kalır (0)!">B) \((2\pi,\; \pi,\; 0)\)</button>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! s=0,5 < 1 iken çember orijini içerir ve girdap integrali 2π verir; s=2 >1 iken orijin dışarıdadır ve 0 verir.">C) \((0,\; \pi,\; 2\pi)\)</button>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! Payda (1, π)'de sıfırlandığı için Satz 3.1 uygulanamaz ve Φ sürekli değildir!">D) \((2\pi,\; 2\pi,\; 2\pi)\)</button>
    <div class="mq-fb" data-fb-correct="Harika! s < 1 için 2π, s = 1 için π, s >1 için 0 — süreksizlik noktası (s,θ)=(1,π) tekilliğinden doğar." data-fb-wrong="Tekrar düşün: γ_s çemberinin merkezi (s,0) ve yarıçapı 1'dir. Orijin ne zaman içeride, ne zaman üstünde, ne zaman dışarıda kalır?"></div>
  </div>

  <div class="mini-quiz">
    <div class="mq-q"><strong>Mini-Quiz 2 (B11 &amp; B12):</strong> Aşağıdaki ifadelerden hangisi <strong>DOĞRUDUR</strong>?</div>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! B11(b)'deki karşı örnek pozitif x-ekseni boyunca F(x,0) = 0 verir; supremum ∞ olur ama limit ∞ olmak zorunda değildir!">A) \(\mathbb{R}^2\setminus\{0\}\)'da \(\operatorname{rot}\mathbf{F}=0\) ve \(\oint\mathbf{F}\cdot d\mathbf{x}\neq 0\) ise mutlaka \(\lim_{\mathbf{x}\to 0}|\mathbf{F}(\mathbf{x})|=\infty\)'dur.</button>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! B12(c)'de kanıtladığımız gibi Coulomb alanı div E = 0 sağlasa da ℝ³\{0} üzerinde global vektör potansiyeli YOKTUR!">B) \(\mathbb{R}^3\setminus\{0\}\)'da \(\operatorname{div}\mathbf{E}=0\) sağlayan her \(C^1\) alanın global bir vektör potansiyeli vardır.</button>
    <button type="button" class="mq-opt" data-correct="true" data-fb="Kesinlikle doğru! B12(c): U_+ ve U_- tek tek yıldız bölgedir (yerel A_± vardır), ama kesişimde ∮(A_+−A_-)·dx = 4π ≠ 0 olduğundan tek bir global A yapıştırılamaz!">C) Coulomb alanı \(\mathbf{E}=\mathbf{x}/|\mathbf{x}|^3\) her bir yıldız bölge \(U_+\) ve \(U_-\) üzerinde yerel vektör potansiyele sahiptir ama tüm \(\mathbb{R}^3\setminus\{0\}\)'da global vektör potansiyeli yoktur.</button>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! B10(d)'de açık 27-gen 26 kirişten oluşur; son 27. kenar eksik olduğu için sonuç 52π/27'dir, 2π değil!">D) B10(d)'deki açık 27-gen integrali \(2\pi\)'dir.</button>
    <div class="mq-fb" data-fb-correct="Mükemmel! Yerel potansiyellerin (A_+ ve A_-) varlığı ile global yapıştırma engelini (∮ = 4π ≠ 0) tam yakaladın." data-fb-wrong="B11(b) karşı örneğini ve B12(c) Dirac tek kutup analizini tekrar gözden geçir!"></div>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-huk-b5" type="button">☐ Blatt 5 Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 7: TEIL 1 FRAGENKATALOG — VEKTORFELDER UND KURVENINTEGRALE (FRAGE 1–4)
============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-teil1'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">Teil 1 · Fragenkatalog (Soru Kataloğu)</span>
    <span class="hero-tag">Vektorfelder und Kurvenintegrale (Frage 1–4)</span>
    <span class="hero-tag">Kavramsal Klausur &amp; Sözlü Sınav Sentezi</span>
    <span class="hero-tag">Hesap Makinesiz • 4 Tam Çözüm</span>
  </div>
  <h1>Teil 1 Fragenkatalog — Vektorfelder, Eichung, Aharonov–Bohm &amp; Kurvenintegrale</h1>
  <p>Bu katalog, <strong>Blatt 1–5</strong> boyunca öğrendiğin tüm vektör analizi, topoloji ve eğri integrali araçlarını en derin 4 kavramsal soruda sentezler: (<strong>Frage 1</strong>) \(\operatorname{div}\mathbf{F}=0\) ve \(\operatorname{rot}\mathbf{F}=\mathbf{0}\) ikilisi 3 farklı 3B bölgede neye yol açar? (<strong>Frage 2</strong>) Coulomb ayarı (\(\operatorname{div}\mathbf{A}'=0\)) nasıl kurulur? (<strong>Frage 3</strong>) Silindir dışında sıfır olan bir alanın vektör potansiyeli neden dışarıda ASLA sıfırlanamaz? (<strong>Frage 4</strong>) Üst yarı düzlem \(H=\{y>0\}\) girdap integralini nasıl kurtarır?</p>
</div>

<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
  <div class="sub-jump" style="margin:0" aria-label="Teil 1 hızlı atlama çubuğu">
    <a href="#auf-f1">Frage 1</a>
    <a href="#auf-f2">Frage 2</a>
    <a href="#auf-f3">Frage 3</a>
    <a href="#auf-f4">Frage 4</a>
  </div>
  <button class="done-toggle" data-done="sec-huk-teil1" type="button">☐ Teil 1 Tamamlandı</button>
</div>

<!-- ==================== FRAGE 1 ==================== -->
<div class="aufgabe-card" id="auf-f1">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-f">Teil 1 · Fragenkatalog</span>
      <div class="aufgabe-title">Frage 1 — Harmonik Alanlar (\(\operatorname{div}\mathbf{F}=0\) &amp; \(\operatorname{rot}\mathbf{F}=\mathbf{0}\)) ve 3 Bölge Analizi</div>
    </div>
    <span class="page-ref">Teil 1 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Aynı anda \(\operatorname{div}(\mathbf{F}) = 0\) ve \(\operatorname{rot}(\mathbf{F}) = \mathbf{0}\) sağlayan iki kez sürekli türevlenebilir bir \(\mathbf{F} : \Omega \to \mathbb{R}^3\) vektör alanı hakkında ne biliyorsunuz? Şu üç bölgeyi inceleyiniz:<br>
    <strong>1.</strong> \(\Omega_1 = \mathbb{R}^3\setminus\{\mathbf{0}\}\), &nbsp;&nbsp;
    <strong>2.</strong> \(\Omega_2 = \mathbb{R}^3\setminus\{(k,0,z) : z\in\mathbb{R},\; k\in\{-1,0,1\}\}\), &nbsp;&nbsp;
    <strong>3.</strong> \(\Omega_3 = B_R(\mathbf{0})\) (\(R > 0\)).<br>
    Bu tür alanlara (gerekirse farklı tanım bölgeleri üzerinde) somut örnekler verebilir misiniz?</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Bölge \(\Omega \subset \mathbb{R}^3\)</th><th>Topoloji Özeti</th><th>Her zaman Gradientenfeld mi?</th><th>Her zaman Rotationsfeld mi?</th><th>Kritik Karşı Örnek / Araç</th></tr></thead>
      <tbody>
        <tr><td><strong>1. \(\mathbb{R}^3\setminus\{\mathbf{0}\}\)</strong></td><td>Basit bağlantılı, ama nokta deliği kapalı küreyi yakalar</td><td><strong>EVET ✓</strong></td><td><strong>HAYIR ✗</strong></td><td>Coulomb \(\mathbf{E}=\mathbf{x}/|\mathbf{x}|^3\) (B12)</td></tr>
        <tr><td><strong>2. \(\mathbb{R}^3\setminus\{3\text{ dikey doğru}\}\)</strong></td><td>Basit bağlantılı DEĞİL, ama kapalı 3B boşluk yok!</td><td><strong>HAYIR ✗</strong></td><td><strong>EVET ✓</strong></td><td>Girdap \(\frac{(-y,x,0)^\top}{x^2+y^2}=\operatorname{rot}(0,0,-\frac{1}{2}\ln(x^2+y^2))^\top\)</td></tr>
        <tr><td><strong>3. \(B_R(\mathbf{0})\)</strong></td><td>Konveks / Yıldız bölge</td><td><strong>EVET ✓</strong></td><td><strong>EVET ✓</strong></td><td>Poincaré Lemması (hem \(\phi\) hem \(\mathbf{A}\))</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Bölgeden Bağımsız Genel Özellik — ΔF = 0 (Bileşence Harmonik!)">
      Blatt 5 B12(b)'de kanıtladığımız vektör özdeşliğini uygulayalım:
      \[ \Delta\mathbf{F} = \nabla(\operatorname{div}\mathbf{F}) - \operatorname{rot}(\operatorname{rot}\mathbf{F}) = \nabla(0) - \operatorname{rot}(\mathbf{0}) = \mathbf{0}! \]
      Yani \(\mathbf{F}\)'nin her üç bileşeni \(F_1, F_2, F_3\) de ayrı ayrı <strong>Laplace denklemini (\(\Delta F_j = 0\))</strong> sağlar (harmonik fonksiyonlardır; yerel olarak bir harmonik skaler potansiyel \(\Delta\phi = 0\)'ın gradyanıdırlar!).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Global topolojiye geçmeden önce tüm \(\Omega\)'larda yerel olarak neyin her zaman doğru olduğunu (\(\Delta\mathbf{F} = \mathbf{0}\)) ilk cümlede vurgulayarak tam puan garantisi aldık.</div>
    </div>

    <div class="step-item" data-step-title="2. Adım: Durum 1 — Ω₁ = ℝ³\{0} (Gradientenfeld EVET, Rotationsfeld HAYIR)">
      • <strong>Gradientenfeld: EVET!</strong> Blatt 4 A13 / B7'de kanıtladığımız gibi \(\mathbb{R}^3\setminus\{\mathbf{0}\}\) <strong>basit bağlantılıdır</strong> (her kapalı ilmek orijin etrafından sıyrılıp küçülür). \(\operatorname{rot}\mathbf{F}=\mathbf{0}\) olduğundan A16 gereği global \(\phi\) vardır (\(\mathbf{F}=\nabla\phi\) ve \(\Delta\phi = \operatorname{div}\mathbf{F} = 0\)).<br>
      • <strong>Rotationsfeld: HAYIR!</strong> Blatt 5 <strong>B12(c)</strong>'de tam olarak kanıtladığımız <strong>Coulomb alanı</strong> \(\mathbf{E}(\mathbf{x}) = \frac{\mathbf{x}}{|\mathbf{x}|^3}\) hem \(\operatorname{div}\mathbf{E}=0\) hem \(\operatorname{rot}\mathbf{E}=\mathbf{0}\) sağlar, ama \(\mathbb{R}^3\setminus\{\mathbf{0}\}\) üzerinde global vektör potansiyeli <strong>YOKTUR!</strong>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek bir nokta deliği 3B'de 1-boyutlu ilmekleri engellemez (gradyan var), fakat 2-boyutlu kapalı küreyi (\(\mathbb{S}^2\)) yakalar (vektör potansiyel engeli!).</div>
    </div>

    <div class="step-item" data-step-title="3. Adım: Durum 2 — Ω₂ = ℝ³\{3 Dikey Doğru} (Gradientenfeld HAYIR, Rotationsfeld EVET)">
      • <strong>Gradientenfeld: HAYIR!</strong> \(z\)-ekseni (\(k=0\)) çıkarıldığı için girdap alanı \(\mathbf{F}_W(x,y,z) = \frac{1}{x^2+y^2}(-y, x, 0)^\top\) tüm \(\Omega_2\)'de pürüzsüzdür, \(\operatorname{div}\mathbf{F}_W = 0\) ve \(\operatorname{rot}\mathbf{F}_W = \mathbf{0}\) sağlar; fakat \(xy\)-düzlemindeki \(r=\frac{1}{2}\) çemberi boyunca \(\oint \mathbf{F}_W\cdot d\mathbf{x} = 2\pi \neq 0\) olduğundan Gradientenfeld DEĞİLDİR!<br>
      • <strong>Rotationsfeld: EVET!</strong> \(\Omega_2 = D \times \mathbb{R}\) silindirik çarpım yapısındadır (\(D = \mathbb{R}^2\setminus\{(-1,0),(0,0),(1,0)\}\)) — içinde hiç "kapalı boşluk / kabuk" barındırmaz (\(z\)-yönünde sonsuza kadar açıktır!). Açık inşa fikri:
      \[ \mathbf{A}_{\text{par}}(x,y,z) := \begin{pmatrix} \int_0^z F_2(x,y,t)\,dt \\ -\int_0^z F_1(x,y,t)\,dt \\ 0 \end{pmatrix}. \]
      \(\operatorname{rot}\mathbf{A}_{\text{par}}\) bileşenlerini açıkça hesaplayalım (3. bileşende \(\operatorname{div}\mathbf{F} = 0 \implies -(\partial_x F_1 + \partial_y F_2) = \partial_t F_3\)):
      \[ \begin{aligned} (\operatorname{rot}\mathbf{A}_{\text{par}})_1 &= 0 - \partial_z\!\left(-\int_0^z F_1(x,y,t)\,dt\right) = F_1(x,y,z), \\ (\operatorname{rot}\mathbf{A}_{\text{par}})_2 &= \partial_z\!\left(\int_0^z F_2(x,y,t)\,dt\right) - 0 = F_2(x,y,z), \\ (\operatorname{rot}\mathbf{A}_{\text{par}})_3 &= -\int_0^z (\partial_x F_1 + \partial_y F_2)(x,y,t)\,dt = \int_0^z \partial_t F_3(x,y,t)\,dt = F_3(x,y,z) - F_3(x,y,0). \end{aligned} \]
      Kalan sadece 2B \(F_3(x,y,0)\) terimi için \(D\)'de 2B Poisson denklemi \(\Delta_{2\text{D}} u(x,y) = F_3(x,y,0)\) çözülüp \(\mathbf{A}_0 = (-\partial_y u,\; \partial_x u,\; 0)^\top\) eklenirse (\(\operatorname{rot}\mathbf{A}_0 = (0,\; 0,\; \partial_x^2 u + \partial_y^2 u)^\top = (0,\; 0,\; F_3(x,y,0))^\top\)) \(\operatorname{rot}(\mathbf{A}_{\text{par}}+\mathbf{A}_0) = \mathbf{F}\) elde edilir!<br>
      <em>Somut doğrulama (girdap alanı \(\mathbf{F}_W\)):</em> Zincir kuralıyla \(\partial_y\bigl(\ln(x^2+y^2)\bigr) = \frac{2y}{x^2+y^2}\) ve \(\partial_x\bigl(\ln(x^2+y^2)\bigr) = \frac{2x}{x^2+y^2}\) olduğundan:
      \[ \mathbf{A}_W(x,y,z) = \begin{pmatrix} 0 \\ 0 \\ -\frac{1}{2}\ln(x^2+y^2) \end{pmatrix} \implies \operatorname{rot}\mathbf{A}_W = \begin{pmatrix} \partial_y\!\left(-\frac{1}{2}\ln(x^2+y^2)\right) \\ -\partial_x\!\left(-\frac{1}{2}\ln(x^2+y^2)\right) \\ 0 \end{pmatrix} = \begin{pmatrix} -\frac{1}{2}\cdot\frac{2y}{x^2+y^2} \\ +\frac{1}{2}\cdot\frac{2x}{x^2+y^2} \\ 0 \end{pmatrix} = \frac{1}{x^2+y^2}\begin{pmatrix} -y \\ x \\ 0 \end{pmatrix} = \mathbf{F}_W \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 3B'de 1-boyutlu bir doğru deliği ilmekleri yakalar (gradyanı bozar) ama kapalı yüzeylerin içinden geçip sonsuza kaçtığı için 2-boyutlu boşluk oluşturmaz (vektör potansiyel varlığını bozmaz!).</div>
    </div>

    <div class="step-item" data-step-title="4. Adım: Durum 3 — B_R(0) (İkisi de EVET) &amp; Somut Örnekler">
      • <strong>\(B_R(\mathbf{0})\):</strong> Konveks (yıldız) bölge olduğundan Poincaré Lemması <strong>hem Gradientenfeld hem de Rotationsfeld</strong> olduğunu garantiler (\(\phi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\times(t\mathbf{x})\,dt\)).<br>
      • <strong>Somut örnekler listesi:</strong>
      (i) Sabit alan \(\mathbf{F} = \mathbf{c}\) (\(\mathbb{R}^3\));
      (ii) Polinom harmonik alan \(\mathbf{F}(x,y,z) = (x, -y, 0)^\top = \nabla(\frac{x^2-y^2}{2}) = \operatorname{rot}(0, 0, xy)^\top\) (\(\mathbb{R}^3\));
      (iii) Coulomb alanı \(\mathbf{x}/|\mathbf{x}|^3\) (\(\mathbb{R}^3\setminus\{0\}\));
      (iv) Girdap alanı \(\frac{(-y,x,0)^\top}{x^2+y^2}\) (\(\mathbb{R}^3\setminus\{z\text{-ekseni}\}\)).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dört farklı örnek vererek hem \(\mathbb{R}^3\) hem de delikli bölgelerdeki tüm olasılıkları eksiksiz kapattık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Örnek (ii) kontrolü: \(\mathbf{F}=(x,-y,0)^\top \implies \operatorname{div}=1-1=0\), \(\operatorname{rot}=\mathbf{0}\); \(\operatorname{rot}(0,0,xy)^\top = (x, -y, 0)^\top = \mathbf{F}\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — 3B Delik Türüne Göre Hızlı Karar</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li><strong>Nokta veya kapalı küre deliği (\(\mathbb{R}^3\setminus\{0\}\)):</strong> İlmek sıyrılır \(\implies\) Gradientenfeld EVET; kapalı kabuk yakalanır \(\implies\) Rotationsfeld HAYIR (Coulomb!).</li>
      <li><strong>Sonsuz doğru deliği (\(\mathbb{R}^3\setminus\{\text{doğru}\}\)):</strong> İlmek takılır \(\implies\) Gradientenfeld HAYIR (girdap!); kapalı kabuk yok \(\implies\) Rotationsfeld EVET!</li>
      <li><strong>Yıldız / konveks bölge (\(B_R(0)\)):</strong> İkisi de daima EVET!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (Frage 1 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(\Omega = \{1 < |\mathbf{x}| < 3\} \subset \mathbb{R}^3\) küresel kabuğu üzerinde \(\operatorname{div}\mathbf{F} = 0\) ve \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) veriliyor. \(\mathbf{F}\) kesinlikle Gradientenfeld midir? Kesinlikle Rotationsfeld midir? Nedenleriyle yanıtla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Blatt 4 A13</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Rotationsfeld Testi</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Karşı Örnek</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Blatt 4 A13(b)'de \(H_3 = \{1 < |\mathbf{x}| < 3\}\) kabuğunun basit bağlantılı olduğunu (\(\mathbb{S}^2\) ipucuyla) kanıtladık!</div>
    <div class="hint-panel" data-hint-panel="2">Kabuk, \(|\mathbf{x}|\le 1\) kapalı küresini (boşluğu) içine alıyor! \(r=2\) küresi üzerinden akı sıfır olmak zorunda mı?</div>
    <div class="hint-panel" data-hint-panel="3">Coulomb alanı \(\mathbf{E}=\mathbf{x}/|\mathbf{x}|^3\) bu kabukta pürüzsüzdür ve \(r=2\) küresinden akısı \(4\pi \neq 0\)'dır!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong> <strong>Gradientenfeld: EVET</strong> (çünkü küresel kabuk basit bağlantılıdır!). <strong>Rotationsfeld: HAYIR</strong> (çünkü Coulomb alanı \(\mathbf{E}=\mathbf{x}/|\mathbf{x}|^3\) bu bölgede \(\operatorname{div}=0, \operatorname{rot}=\mathbf{0}\) sağlar ama B12(c)'deki aynı \(U_\pm\) ve \(r=2\) ekvator çemberi argümanıyla \(\oint(\mathbf{A}_+-\mathbf{A}_-)\cdot d\mathbf{x} = 4\pi \neq 0\) çelişkisi verir!).
    </div>
  </div>
</div>

<!-- ==================== FRAGE 2 ==================== -->
<div class="aufgabe-card" id="auf-f2">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-f">Teil 1 · Fragenkatalog</span>
      <div class="aufgabe-title">Frage 2 — Coulomb-Eichung (\(\operatorname{rot}\mathbf{A}' = \mathbf{F}\) &amp; \(\operatorname{div}\mathbf{A}' = 0\))</div>
    </div>
    <span class="page-ref">Teil 1 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Sürekli türevlenebilir \(\mathbf{F} : \Omega \to \mathbb{R}^3\) alanının bir \(\mathbf{A} : \Omega \to \mathbb{R}^3\) vektör potansiyeli olduğunu varsayınız. Hem \(\operatorname{rot}(\mathbf{A}') = \mathbf{F} = \operatorname{rot}(\mathbf{A})\) hem de \(\operatorname{div}(\mathbf{A}') = 0\) şartını sağlayan başka bir \(\mathbf{A}'\) vektör potansiyeli bulmak için ne yapmalısınız? Bunun mümkün olup olmadığı nelere bağlıdır?</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Denklem</th></tr></thead>
      <tbody>
        <tr><td>\(\mathbf{A}' = \mathbf{A} - \nabla\phi\)</td><td>Eichtransformation</td><td>Ayar dönüşümü</td><td>\(\operatorname{rot}\mathbf{A}' = \operatorname{rot}\mathbf{A} = \mathbf{F}\)</td></tr>
        <tr><td>\(\Delta\phi = \operatorname{div}\mathbf{A}\)</td><td>Poisson-Gleichung</td><td>Poisson kısmi diferansiyel denklemi (PDE)</td><td>\(\operatorname{div}\mathbf{A}' = 0\) koşulu</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Ayar Dönüşümü (Eichtransformation) Kurulumu">
      Skaler bir \(\phi \in C^2(\Omega; \mathbb{R})\) fonksiyonu seçip yeni vektör potansiyeli şu şekilde tanımlayalım:
      \[ \mathbf{A}' := \mathbf{A} - \nabla\phi \qquad (\text{veya } \mathbf{A} + \nabla\tilde{\phi}). \]
      Blatt 1 A2(c) (Schwarz Teoremi) gereği \(\operatorname{rot}(\nabla\phi) = \mathbf{0}\) olduğundan rotasyon kesinlikle değişmez:
      \[ \operatorname{rot}(\mathbf{A}') = \operatorname{rot}(\mathbf{A}) - \operatorname{rot}(\nabla\phi) = \mathbf{F} - \mathbf{0} = \mathbf{F} \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Fiziksel alanı (\(\mathbf{F} = \operatorname{rot}\mathbf{A}\)) hiç bozmadan potansiyeli esnetmenin standart yolu bir gradyan eklemek veya çıkarmaktır (<span class="de-term" data-tr="Ayar Serbestliği">Eichfreiheit</span>).</div>
    </div>

    <div class="step-item" data-step-title="2. Adım: Coulomb-Eichung Koşulu → Poisson Denklemi">
      Şimdi \(\operatorname{div}(\mathbf{A}') = 0\) şartını dayatalım:
      \[ 0 \stackrel{!}{=} \operatorname{div}(\mathbf{A}') = \operatorname{div}(\mathbf{A} - \nabla\phi) = \operatorname{div}(\mathbf{A}) - \operatorname{div}(\nabla\phi) = \operatorname{div}(\mathbf{A}) - \Delta\phi. \]
      Yani aradığımız \(\phi\) fonksiyonu tam olarak <strong>Poisson denkleminin</strong> bir çözümü olmalıdır:
      \[ \mathbf{\Delta\phi = \operatorname{div}(\mathbf{A})} \quad \text{auf } \Omega! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç bileşenli bir vektör koşulunu tek bir skaler kısmi diferansiyel denkleme (PDE) indirgedik!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım: Bunun Mümkünlüğü Nelere Bağlıdır?">
      \(\Delta\phi = \operatorname{div}\mathbf{A}\) denkleminin \(C^2(\Omega)\) çözümünün varlığı üç ana unsura bağlıdır:<br>
      1) <strong>Sağ tarafın düzgünlüğü (<span class="de-term" data-tr="Düzenlilik / Süreklilik">Regularität</span>):</strong> \(\operatorname{div}\mathbf{A}\) yeterince düzgün olmalıdır (ör. \(C^1(\Omega)\) veya Hölder-sürekli; sadece \(C^0\) olması genel durumda \(\phi \in C^2\) için yeterli olmayabilir!).<br>
      2) <strong>\(\Omega = \mathbb{R}^3\) durumunda sonsuzdaki sönüm:</strong> Eğer \(\operatorname{div}\mathbf{A}\) kompakt destekliyse (veya yeterince hızlı sönüyorsa), Skript <strong>Satz 3.15</strong>'teki (tekil parametre integrali / Poisson denklemi çözümü: \(u(\mathbf{x}) = -\frac{1}{4\pi}\int_{\mathbb{R}^3}\frac{f(\mathbf{y})}{|\mathbf{x}-\mathbf{y}|}\,d\mathbf{y} \implies \Delta u = f\)) Newton potansiyeli açık bir çözüm verir:
      \[ \phi(\mathbf{x}) = -\frac{1}{4\pi}\int_{\mathbb{R}^3} \frac{\operatorname{div}\mathbf{A}(\mathbf{y})}{|\mathbf{x} - \mathbf{y}|}\,d^3 y \quad \Longrightarrow \quad \Delta\phi = \operatorname{div}\mathbf{A}! \]
      3) <strong>Sınırlı \(\Omega \subset \mathbb{R}^3\) durumunda sınır geometrisi:</strong> Sınır \(\partial\Omega\) yeterince düzgünse (ör. \(C^2\) sınır veya küre) Dirichlet sınır değer problemi (\(\Delta\phi = \operatorname{div}\mathbf{A}\) on \(\Omega\), \(\phi|_{\partial\Omega} = 0\)) daima çözülebilir!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece "Poisson denklemini çözeriz" deyip bırakmak yerine Skript Satz 3.15 (tekil parametre integrali / Poisson denklemi çözümü: \(u(\mathbf{x}) = -\frac{1}{4\pi}\int_{\mathbb{R}^3}\frac{f(\mathbf{y})}{|\mathbf{x}-\mathbf{y}|}\,d\mathbf{y} \implies \Delta u = f\)) Newton potansiyeli ile düzenli/sınırlı bölge farkını açıkça gösterdik.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Örnek test: \(\mathbf{A}(x,y,z) = (x^2, 0, 0)^\top \implies \operatorname{rot}\mathbf{A}=\mathbf{0}\), \(\operatorname{div}\mathbf{A}=2x\). \(\Delta\phi = 2x\) için \(\phi(x,y,z) = \frac{1}{3}x^3\) seçersek \(\nabla\phi = (x^2, 0, 0)^\top \implies \mathbf{A}' = \mathbf{A}-\nabla\phi = \mathbf{0}\), hem \(\operatorname{rot}\mathbf{A}'=\mathbf{0}\) hem \(\operatorname{div}\mathbf{A}'=0\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Coulomb-Eichung 3 Adımda</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>\(\mathbf{A}' = \mathbf{A} - \nabla\phi\) koy (\(\operatorname{rot}\mathbf{A}' = \mathbf{F}\) otomatik!).</li>
      <li>\(\Delta\phi = \operatorname{div}\mathbf{A}\) Poisson denklemini yaz.</li>
      <li>Polinom/basit alanlarda doğrudan \(\phi\) tahmini yap; genel teoride Newton potansiyeli (Satz 3.15 — tekil parametre integrali / Poisson denklemi çözümü: \(u(\mathbf{x}) = -\frac{1}{4\pi}\int_{\mathbb{R}^3}\frac{f(\mathbf{y})}{|\mathbf{x}-\mathbf{y}|}\,d\mathbf{y} \implies \Delta u = f\)) veya Dirichlet sınır problemini belirt!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (Frage 2 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(\mathbf{A}(x,y,z) = (x^2 - y,\; x + y^2,\; 0)^\top\) vektör potansiyeli veriliyor. \(\operatorname{rot}\mathbf{A}' = \operatorname{rot}\mathbf{A}\) ve \(\operatorname{div}\mathbf{A}' = 0\) olacak şekilde açık bir \(\phi(x,y,z)\) ve \(\mathbf{A}'\) bul!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: div A</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Δφ = 2x + 2y</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: A' = A − ∇φ</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\operatorname{div}\mathbf{A} = \partial_x(x^2-y) + \partial_y(x+y^2) + 0 = 2x + 2y\).</div>
    <div class="hint-panel" data-hint-panel="2">\(\partial_x^2(\frac{1}{3}x^3) = 2x\) ve \(\partial_y^2(\frac{1}{3}y^3) = 2y \implies \phi(x,y,z) = \frac{1}{3}(x^3 + y^3)\)!</div>
    <div class="hint-panel" data-hint-panel="3">\(\nabla\phi = (x^2, y^2, 0)^\top \implies \mathbf{A}' = (-y, x, 0)^\top\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong><br>
      1) \(\operatorname{div}\mathbf{A} = \partial_x(x^2 - y) + \partial_y(x + y^2) + \partial_z(0) = 2x + 2y\).<br>
      2) \(\Delta\phi = 2x + 2y\) Poisson denklemini terim terim çözelim: \(\partial_x^2(\frac{1}{3}x^3) = 2x\) ve \(\partial_y^2(\frac{1}{3}y^3) = 2y \implies \phi(x,y,z) = \frac{1}{3}(x^3 + y^3)\).<br>
      3) \(\nabla\phi = (x^2,\; y^2,\; 0)^\top \implies \mathbf{A}' = \mathbf{A} - \nabla\phi = (x^2 - y - x^2,\; x + y^2 - y^2,\; 0)^\top = (-y,\; x,\; 0)^\top\).<br>
      4) Kontrol: \(\operatorname{div}\mathbf{A}' = 0 + 0 + 0 = 0\) ✓ ve \(\operatorname{rot}\mathbf{A}' = (0,\; 0,\; 1 - (-1))^\top = (0, 0, 2)^\top = \operatorname{rot}\mathbf{A}\) ✓!
    </div>
  </div>
</div>

<!-- ==================== FRAGE 3 ==================== -->
<div class="aufgabe-card" id="auf-f3">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-f">Teil 1 · Fragenkatalog</span>
      <div class="aufgabe-title">Frage 3 — Silindirde Kompakt Destekli \(\mathbf{F}\) Ama Dışarıda Sıfırlanmayan \(\mathbf{A}\) (Aharonov–Bohm!)</div>
    </div>
    <span class="page-ref">Teil 1 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Ders ve alıştırmalarda tanıtılan formülleri (Poincaré ve A17 formülleri) kullanarak \(\rho = \sqrt{x^2+y^2}\) olmak üzere şu alan için vektör potansiyelleri bulunuz:</p>
    \[ \mathbf{F}(x,y,z) := f\!\left(\sqrt{x^2+y^2}\right)\mathbf{e}_3, \qquad f(t) := \begin{cases} t^4 - 2t^2 + 1 = (1-t^2)^2, & 0 \le t \le 1, \\ 0, & t > 1. \end{cases} \]
    <p><strong>"Fällt Ihnen etwas auf?"</strong> (Dikkatinizi çeken çarpıcı bir şey var mı?)</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Değer / Özellik</th></tr></thead>
      <tbody>
        <tr><td>\(\rho = \sqrt{x^2+y^2}\)</td><td>Zylinderradius</td><td>\(z\)-eksenine dik uzaklık</td><td>\(\rho > 1 \implies \mathbf{F} \equiv \mathbf{0}\)</td></tr>
        <tr><td>\(\mathbf{A}_{\text{P}}\)</td><td>Poincaré-Vektorpotential</td><td>B9 formülü: \(\int_0^1 \mathbf{F}(t\mathbf{x})\times(t\mathbf{x})\,dt\)</td><td>\(\rho>1\)'de \(\frac{1}{6\rho^2}(-y,x,0)^\top \neq \mathbf{0}\)!</td></tr>
        <tr><td>\(\mathbf{A}_{\text{A17}}\)</td><td>A17-Vektorpotential</td><td>A17 formülü: \((-\int_{-\infty}^y F_3\,dt, 0, 0)^\top\)</td><td>\(y\ge\sqrt{1-x^2}\)'de \(-\frac{16}{15}(1-x^2)^{5/2} \neq 0\)!</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: C¹ Düzgünlük &amp; div F = 0 Kontrolü">
      \(t \in [0,1]\)'de \(f(t) = (1-t^2)^2\), \(f'(t) = 4t^3 - 4t = 4t(t^2-1)\). Sınır \(t=1\)'de \(f(1^-) = 0 = f(1^+)\) ve \(f'(1^-) = 0 = f'(1^+)\) olduğundan \(f \in C^1([0,\infty))\) ve \(\mathbf{F} \in C^1(\mathbb{R}^3)\)'tür! Ayrıca \(F_1 = F_2 = 0\) ve \(F_3 = f(\rho)\) yalnızca \(x, y\)'ye bağlı olduğu için \(\operatorname{div}\mathbf{F} = \partial_z F_3 = 0\) ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Parçalı fonksiyonun \(t=1\) silindir yüzeyinde kırılmadan \(C^1\) birleştiğini ve kaynaksız olduğunu doğrulayarak her iki potansiyel formülünün de yasal olduğunu gösterdik.</div>
    </div>

    <div class="step-item" data-step-title="2. Adım: Yöntem 1 — Poincaré Formülü A_P (ρ ≤ 1 ve ρ &gt; 1)">
      Blatt 4 B9 formülü: \(\mathbf{A}_{\text{P}}(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\times(t\mathbf{x})\,dt\). Önce çapraz çarpımı alalım:
      \[ \mathbf{e}_3 \times (t\mathbf{x}) = \begin{pmatrix}0\\0\\1\end{pmatrix}\times\begin{pmatrix}tx\\ty\\tz\end{pmatrix} = \begin{pmatrix}-ty\\tx\\0\end{pmatrix} = t\begin{pmatrix}-y\\x\\0\end{pmatrix}. \]
      Ayrıca \(\sqrt{(tx)^2+(ty)^2} = t\rho\) (\(t \ge 0\)). Dolayısıyla \(\mathbf{A}_{\text{P}}(\mathbf{x}) = \left(\int_0^1 t\,f(t\rho)\,dt\right)(-y, x, 0)^\top\):<br>
      • <strong>İç bölge (\(0 \le \rho \le 1\)):</strong> Tüm \(t \in [0,1]\) için \(t\rho \le 1\), yani \(t\,f(t\rho) = t(t^4\rho^4 - 2t^2\rho^2 + 1) = t^5\rho^4 - 2t^3\rho^2 + t\):
      \[ \int_0^1 \left(t^5\rho^4 - 2t^3\rho^2 + t\right)dt = \left[\frac{t^6}{6}\rho^4 - \frac{2t^4}{4}\rho^2 + \frac{t^2}{2}\right]_0^1 = \left(\frac{\rho^4}{6} - \frac{\rho^2}{2} + \frac{1}{2}\right) - 0 = \frac{1}{2} - \frac{\rho^2}{2} + \frac{\rho^4}{6}. \]
      • <strong>Dış bölge (\(\rho > 1\)):</strong> \(t\rho \le 1 \iff t \le \frac{1}{\rho}\) olduğundan integral \(\frac{1}{\rho}\)'da kesilir! \(u = t\rho \implies t = \frac{u}{\rho},\; dt = \frac{du}{\rho} \implies t\,dt = \frac{u\,du}{\rho^2}\) (sınırlar: \(t=0 \mapsto u=0\), \(t=\frac{1}{\rho} \mapsto u=1\)):
      \[ \begin{aligned} \int_0^{1/\rho} t\,f(t\rho)\,dt &= \frac{1}{\rho^2}\int_0^1 u(1 - 2u^2 + u^4)\,du = \frac{1}{\rho^2}\int_0^1 (u - 2u^3 + u^5)\,du \\ &= \frac{1}{\rho^2}\left[\frac{u^2}{2} - \frac{u^4}{2} + \frac{u^6}{6}\right]_0^1 = \frac{1}{\rho^2}\left(\frac{1}{2} - \frac{1}{2} + \frac{1}{6}\right) = \frac{1}{6\rho^2}. \end{aligned} \]
      Birleştirirsek:
      \[ \mathbf{A}_{\text{P}}(x,y,z) = \begin{cases} \left(\dfrac{1}{2} - \dfrac{\rho^2}{2} + \dfrac{\rho^4}{6}\right)\begin{pmatrix}-y\\x\\0\end{pmatrix}, & \rho \le 1, \\ \dfrac{1}{6(x^2+y^2)}\begin{pmatrix}-y\\x\\0\end{pmatrix}, & \rho > 1! \end{cases} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\rho = 1\) sınırında her iki formül de \(\frac{1}{6}(-y,x,0)^\top\) vererek pürüzsüz birleşiyor; ama \(\rho > 1\)'de \(\mathbf{F}=\mathbf{0}\) iken \(\mathbf{A}_{\text{P}}\) hâlâ sıfırdan farklı!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım: Yöntem 2 — Blatt 5 A17 Formülü A_A17 (Tüm Durumlar)">
      \(F_1 = F_2 = 0\) olduğu için A17 formülü \(\mathbf{A}_{\text{A17}}(x,y,z) = \left(-\int_{-\infty}^y F_3(x,t,z)\,dt,\; 0,\; 0\right)^\top\) olur:<br>
      • <strong>\(|x| \ge 1\):</strong> Her \(t\) için \(x^2+t^2 \ge 1 \implies F_3 = 0 \implies A_1 = \mathbf{0}\).<br>
      • <strong>\(|x| < 1\):</strong> Kısaltma \(y_*(x) := \sqrt{1 - x^2} > 0\) koyalım. Silindir içi \(x^2+t^2 \le 1 \iff -y_* \le t \le y_*\) ve burada \(1 - (x^2+t^2) = (1 - x^2) - t^2 = y_*^2 - t^2\):<br>
      &nbsp;&nbsp;(i) \(y \le -y_*(x)\): İntegral bölgesi silindire hiç girmez \(\implies A_1 = \mathbf{0}\).<br>
      &nbsp;&nbsp;(ii) \(-y_*(x) < y < y_*(x)\): \((y_*^2 - t^2)^2 = y_*^4 - 2y_*^2 t^2 + t^4\) polinomunu integralleyelim. Alt sınır \(t = -y_*\) değeri: \(y_*^4(-y_*) - \frac{2}{3}y_*^2(-y_*^3) + \frac{1}{5}(-y_*^5) = \left(-1 + \frac{2}{3} - \frac{1}{5}\right)y_*^5 = \frac{-15+10-3}{15}y_*^5 = -\frac{8}{15}y_*^5\):
      \[ \begin{aligned} A_1(x,y) &= -\int_{-y_*}^y (y_*^4 - 2y_*^2 t^2 + t^4)\,dt = -\left[y_*^4 t - \frac{2}{3}y_*^2 t^3 + \frac{1}{5}t^5\right]_{-y_*}^y \\ &= -\left[\left(y_*^4 y - \frac{2}{3}y_*^2 y^3 + \frac{1}{5}y^5\right) - \left(-\frac{8}{15}y_*^5\right)\right] = -\left(y_*^4 y - \frac{2}{3}y_*^2 y^3 + \frac{1}{5}y^5 + \frac{8}{15}y_*^5\right). \end{aligned} \]
      &nbsp;&nbsp;(iii) \(y \ge y_*(x)\): İntegrand çift fonksiyon olduğundan \(\int_{-y_*}^{y_*} = 2\int_0^{y_*}\) yazılır ve \(1 - \frac{2}{3} + \frac{1}{5} = \frac{15 - 10 + 3}{15} = \frac{8}{15}\):
      \[ A_1(x,y) = -\int_{-y_*}^{y_*} (y_*^2 - t^2)^2\,dt = -2\left[y_*^4 t - \frac{2}{3}y_*^2 t^3 + \frac{1}{5}t^5\right]_0^{y_*} = -2\cdot\frac{8}{15}y_*^5 = \mathbf{-\frac{16}{15}(1-x^2)^{5/2}} \neq 0! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> A17 formülü silindirin "gölge şeridinde" (\(|x|<1,\; y \ge \sqrt{1-x^2}\)) \(y \to +\infty\)'a kadar sabit ve sıfırdan farklı bir kuyruk bırakıyor!</div>
    </div>

    <div class="step-item" data-step-title="4. Adım: &quot;Fällt Ihnen etwas auf?&quot; — Stokes Kanıtı &amp; Aharonov–Bohm Etkisi!">
      <strong>Çarpıcı gözlem:</strong> \(\mathbf{F}\) alanı \(\rho > 1\) silindirinin dışında <strong>tamamen sıfır</strong> olduğu hâlde, bulduğumuz HER İKİ vektör potansiyeli de (\(\mathbf{A}_{\text{P}}\) ve \(\mathbf{A}_{\text{A17}}\)) silindirin dışında <strong>SIFIR DEĞİLDİR!</strong><br>
      Daha da şaşırtıcısı: <strong>\(\rho > 1\) dışında sıfır olan HİÇBİR vektör potansiyeli \(\mathbf{A}\) VAR OLAMAZ!</strong><br>
      <strong>Kanıt (2B Stokes):</strong> \(R > 1\) yarıçaplı \(K_R\) çemberi (ve sınırladığı \(D_R\) diski) üzerinde herhangi bir \(\mathbf{A}\) (\(\operatorname{rot}\mathbf{A}=\mathbf{F}\)) için kutupsal koordinatlarda (\(dx\,dy = \rho\,d\rho\,d\theta\), \(\rho > 1\) iken \(F_3 = 0\)) hesaplayalım:
      \[ \begin{aligned} \oint_{K_R} \mathbf{A}\cdot d\mathbf{x} &= \iint_{D_R} (\operatorname{rot}\mathbf{A})_3\,dx\,dy = \iint_{D_R} F_3\,dx\,dy \\ &= \int_0^{2\pi}\int_0^1 (1 - \rho^2)^2\,\rho\,d\rho\,d\theta = 2\pi\int_0^1 (\rho - 2\rho^3 + \rho^5)\,d\rho \\ &= 2\pi\left[\frac{\rho^2}{2} - \frac{\rho^4}{2} + \frac{\rho^6}{6}\right]_0^1 = 2\pi\left(\frac{1}{2} - \frac{1}{2} + \frac{1}{6}\right) = 2\pi\cdot\frac{1}{6} = \mathbf{\frac{\pi}{3} \neq 0}! \end{aligned} \]
      Eğer \(\mathbf{A}\) alanı \(\rho > 1\) dışında sıfır olsaydı \(K_R\) üzerindeki çizgi integrali \(0\) çıkardı — oysa bu integral her zaman akıya (\(\frac{\pi}{3}\)) eşittir!<br>
      <em> Fiziksel Anlam (<strong>Aharonov–Bohm Etkisi</strong>):</em> İdeal bir bobinin (solenoid) dışında manyetik alan \(\mathbf{B} = \mathbf{F} = \mathbf{0}\) olsa bile vektör potansiyel \(\mathbf{A}\) sıfırlanamaz; kuantum mekaniğinde bobinin dışından geçen elektronlar sırf bu \(\oint \mathbf{A}\cdot d\mathbf{x} = \Phi_{\text{mag}} = \frac{\pi}{3}\) yüzünden faz kayması yaşar!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece "sıfır çıkmadı" demekle kalmayıp Stokes teoremiyle bunun <em>hiçbir ayar dönüşümüyle yok edilemeyecek temel bir topolojik/fiziksel gerçek</em> olduğunu kanıtladık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Bulduğumuz \(\mathbf{A}_{\text{P}} = \frac{1}{6\rho^2}(-y, x, 0)^\top\) (\(\rho > 1\)) ile \(K_R\) çemberi integralini doğrudan alalım: \(\oint_{K_R} \mathbf{A}_{\text{P}}\cdot d\mathbf{x} = \frac{1}{6}\cdot 2\pi = \frac{\pi}{3}\) — Stokes akısı \(\frac{\pi}{3}\) ile birebir tutuyor ✓! Ayrıca A17 için \(y = -y_*\) noktasında \(A_1 = 0\) ve \(y = +y_*\) noktasında \(-\frac{16}{15}y_*^5\) sürekliliği tam tutuyor ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Silindirik Alanlarda İki Vektör Potansiyeli Karşılaştırma</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Poincaré formülünde \(t\rho \le 1\) kesme sınırını (\(\rho \le 1 \to 1\), \(\rho > 1 \to 1/\rho\)) mutlaka iki duruma ayır!</li>
      <li>A17 formülünde kiriş uçları \(y_*(x) = \sqrt{1-x^2}\)'ye göre 3 bölgeye böl (\(y \le -y_*,\; |y| < y_*,\; y \ge y_*\)).</li>
      <li>Dış bölgedeki sıfırlanmama gözlemini Stokes akısı \(\oint_{K_R}\mathbf{A}\cdot d\mathbf{x} = \iint_{D_1} F_3\,dx\,dy \neq 0\) ile kesinleştir!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (Frage 3 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(f(t) = \begin{cases} 1 - t^2, & 0 \le t \le 1, \\ 0, & t > 1 \end{cases}\) (sürekli parabolik profil!) için \(\mathbf{F}(x,y,z) = f(\rho)\mathbf{e}_3\) alanının dış bölgedeki (\(\rho > 1\)) Poincaré vektör potansiyeli \(\mathbf{A}_{\text{P}}\)'yi ve \(R = 5\) çemberi üzerindeki \(\oint_{K_5}\mathbf{A}\cdot d\mathbf{x}\) toplam akısını hesapla!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Poincaré Integrali</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: u = tρ Dönüşümü</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Akı Sağlaması</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\rho > 1\) için \(\mathbf{A}_{\text{P}} = \left(\int_0^{1/\rho} t(1 - t^2\rho^2)\,dt\right)(-y, x, 0)^\top\).</div>
    <div class="hint-panel" data-hint-panel="2">\(u = t\rho\): \(\frac{1}{\rho^2}\int_0^1 u(1-u^2)\,du = \frac{1}{\rho^2}\left[\frac{u^2}{2}-\frac{u^4}{4}\right]_0^1 = \frac{1}{4\rho^2}\).</div>
    <div class="hint-panel" data-hint-panel="3">\(\oint_{K_5} \mathbf{A}_{\text{P}}\cdot d\mathbf{x} = \frac{1}{4}\cdot 2\pi = \frac{\pi}{2}\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong> \(\rho > 1\) için \(u = t\rho \implies t\,dt = \frac{u\,du}{\rho^2}\) (sınırlar \(t=0 \mapsto u=0\), \(t=1/\rho \mapsto u=1\)):
      \[ \int_0^{1/\rho} t(1 - t^2\rho^2)\,dt = \frac{1}{\rho^2}\int_0^1 (u - u^3)\,du = \frac{1}{\rho^2}\left[\frac{u^2}{2} - \frac{u^4}{4}\right]_0^1 = \frac{1}{\rho^2}\left(\frac{1}{2} - \frac{1}{4}\right) = \frac{1}{4\rho^2}. \]
      Dolayısıyla \(\mathbf{A}_{\text{P}}(\mathbf{x}) = \dfrac{1}{4(x^2+y^2)}(-y, x, 0)^\top\) (\(\rho > 1\)) ve toplam akı:
      \[ \oint_{K_5}\mathbf{A}\cdot d\mathbf{x} = \int_0^{2\pi}\int_0^1 \rho(1-\rho^2)\,d\rho\,d\theta = 2\pi\left[\frac{\rho^2}{2} - \frac{\rho^4}{4}\right]_0^1 = 2\pi\cdot\frac{1}{4} = \mathbf{\frac{\pi}{2}} \]
      (\(R=5\)'ten bağımsız!).
    </div>
  </div>
</div>

<!-- ==================== FRAGE 4 ==================== -->
<div class="aufgabe-card" id="auf-f4">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-f">Teil 1 · Fragenkatalog</span>
      <div class="aufgabe-title">Frage 4 — Üst Yarı Düzlem \(H=\{y>0\}\)'da 3 Eğri İntegrali</div>
    </div>
    <span class="page-ref">Teil 1 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(\gamma(t) = \begin{pmatrix} t\sin(2\pi t) \\ t + 2t^2 \end{pmatrix}\) (\(t \in [1, 2]\)) eğrisi için aşağıdaki 3 alanın \(\displaystyle\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) eğri integrallerini belirleyiniz:<br>
    <strong>1.</strong> \(\mathbf{F}_1(x,y) = (y^2 - 1,\; 1 + 2xy)^\top\) (\(\mathbb{R}^2\)),<br>
    <strong>2.</strong> \(\mathbf{F}_2(x,y) = \dfrac{1}{x^2+y^2}(-y,\; x)^\top\) (\(\mathbb{R}^2\setminus\{\mathbf{0}\}\)),<br>
    <strong>3.</strong> \(\mathbf{F}_3(x,y) = (x^3 - 3y^2 x,\; -3x^2 y + y^3)^\top\) (\(\mathbb{R}^2\setminus\{\mathbf{0}\}\)).<br>
    <em>"Ist es hilfreich, dass die Kurve \(\gamma\) ganz in der oberen Halbebene \(H := \{(x,y)^\top : y > 0\}\) liegt?"</em> (\(\gamma\)'nın tamamen üst yarı düzlem \(H\)'de kalması işimize yarar mı?)</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Alan</th><th>\(\operatorname{rot}\mathbf{F}\)</th><th>\(H=\{y>0\}\) Üzerinde Potansiyel \(\phi(x,y)\)</th><th>\(\phi(0,10) - \phi(0,3)\)</th></tr></thead>
      <tbody>
        <tr><td>\(\mathbf{F}_1\)</td><td>\(2y - 2y = 0\)</td><td>\(\phi_1(x,y) = xy^2 - x + y\)</td><td>\(10 - 3 = \mathbf{7}\)</td></tr>
        <tr><td>\(\mathbf{F}_2\)</td><td>\(0\) (delikli düzlemde!)</td><td>\(\phi_2(x,y) = \frac{\pi}{2} - \arctan\!\left(\frac{x}{y}\right)\) (<strong>yalnızca \(H\)'de!</strong>)</td><td>\(\frac{\pi}{2} - \frac{\pi}{2} = \mathbf{0}\)</td></tr>
        <tr><td>\(\mathbf{F}_3\)</td><td>\(-6xy - (-6xy) = 0\)</td><td>\(\phi_3(x,y) = \frac{1}{4}x^4 - \frac{3}{2}x^2 y^2 + \frac{1}{4}y^4\)</td><td>\(\frac{10000 - 81}{4} = \mathbf{\frac{9919}{4}}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Uç Noktalar &amp; Üst Yarı Düzlem H = {y &gt; 0} Gözlemi">
      Eğriyi doğrudan yerine koymak \(t\sin(2\pi t)\) yüzünden korkunç bir integrale dönüşür — önce uç noktalara ve bölgeye bakalım:<br>
      • Başlangıç: \(\gamma(1) = \begin{pmatrix} 1\cdot\sin(2\pi) \\ 1 + 2(1)^2 \end{pmatrix} = \mathbf{\begin{pmatrix} 0 \\ 3 \end{pmatrix}}\).<br>
      • Bitiş: \(\gamma(2) = \begin{pmatrix} 2\cdot\sin(4\pi) \\ 2 + 2(2)^2 \end{pmatrix} = \mathbf{\begin{pmatrix} 0 \\ 10 \end{pmatrix}}\).<br>
      • Bölge kontrolü: Her \(t \in [1, 2]\) için \(y(t) = t + 2t^2 \ge 1 + 2 = 3 > 0\)! Dolayısıyla \(\gamma\) tamamen konveks (<strong>basit bağlantılı!</strong>) üst yarı düzlem <strong>\(H = \{(x,y) : y > 0\}\)</strong> içinde kalır!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\gamma \subset H\) gözlemi \(\mathbf{F}_2\) için hayat kurtarıcıdır: \(\mathbb{R}^2\setminus\{0\}\)'da potansiyeli olmayan girdap alanı, basit bağlantılı \(H\) bölgesine kısıtlandığında bir <strong>Gradientenfeld</strong>'e dönüşür!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım: (1) F₁ = (y² − 1, 1 + 2xy)ᵀ → Sonuç = 7">
      • İntegrabilite: \(\partial_x(1+2xy) - \partial_y(y^2-1) = 2y - 2y = 0\) (tüm \(\mathbb{R}^2\)'de).<br>
      • Potansiyel: Önce \(\partial_x\phi_1 = y^2 - 1\) eşitliğini \(x\)'e göre integre edip ardından \(y\)'ye göre türev alarak \(g(y)\)'yi belirleyelim:
      \[ \begin{aligned} \phi_1(x, y) &= \int (y^2 - 1)\,dx = x y^2 - x + g(y), \\ \partial_y\phi_1 &= 2xy + g'(y) \stackrel{!}{=} 1 + 2xy \implies g'(y) = 1 \implies g(y) = y. \end{aligned} \]
      Yani \(\phi_1(x,y) = xy^2 - x + y\).<br>
      • 1. Hauptsatz:
      \[ \int_\gamma \mathbf{F}_1\cdot d\mathbf{x} = \phi_1(0, 10) - \phi_1(0, 3) = (0 - 0 + 10) - (0 - 0 + 3) = \mathbf{7}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x = 0\) her iki uçta da \(xy^2 - x\) terimlerini sıfırladığı için sonuç sadece \(10 - 3 = 7\) çıktı!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım: (2) F₂ = (−y, x)ᵀ/(x²+y²) — Üst Yarı Düzlem Tuzağı! → Sonuç = 0">
      <strong>Büyük Tuzak:</strong> \(\mathbf{F}_2\) alanı \(\mathbb{R}^2\setminus\{\mathbf{0}\}\) üzerinde global potansiyelli DEĞİLDİR! Ama eğrimiz tamamen basit bağlantılı <strong>\(H = \{y > 0\}\)</strong> içindedir ve \(H\)'de \(y > 0\) olduğu için \(\frac{x}{y}\) her noktada tanımlıdır!<br>
      Açık potansiyel (kutupsal açı \(\theta = \frac{\pi}{2} - \arctan\!\left(\frac{x}{y}\right)\) üst yarı düzlemde pürüzsüzdür!):
      \[ \phi_2(x, y) := \frac{\pi}{2} - \arctan\!\left(\frac{x}{y}\right) \qquad (y > 0). \]
      Kısmi türevleri zincir kuralıyla (\(\frac{d}{du}\arctan u = \frac{1}{1+u^2}\)) ve kesir sadeleştirmesini (\(1 + \frac{x^2}{y^2} = \frac{y^2+x^2}{y^2}\)) tek tek göstererek doğrulayalım:
      \[ \begin{aligned} \frac{\partial \phi_2}{\partial x} &= -\frac{1}{1 + (x/y)^2}\cdot\frac{1}{y} = -\frac{1}{\frac{y^2 + x^2}{y^2}}\cdot\frac{1}{y} = -\frac{y^2}{x^2 + y^2}\cdot\frac{1}{y} = \frac{-y}{x^2+y^2} = F_{2,1} \;\checkmark, \\ \frac{\partial \phi_2}{\partial y} &= -\frac{1}{1 + (x/y)^2}\cdot\left(-\frac{x}{y^2}\right) = +\frac{y^2}{x^2 + y^2}\cdot\frac{x}{y^2} = \frac{x}{x^2+y^2} = F_{2,2} \;\checkmark! \end{aligned} \]
      Şimdi 1. Hauptsatz ile sonucu okuyalım:
      \[ \int_\gamma \mathbf{F}_2\cdot d\mathbf{x} = \phi_2(0, 10) - \phi_2(0, 3) = \left(\frac{\pi}{2} - \arctan 0\right) - \left(\frac{\pi}{2} - \arctan 0\right) = \frac{\pi}{2} - \frac{\pi}{2} = \mathbf{0}! \]
      <em>(Ek sezgi: \(H\) basit bağlantılı olduğundan \((0,3)\)'ten \((0,10)\)'a doğrudan \(y\)-ekseni boyunca düz gitmek aynı sonucu verir; \(y\)-ekseninde \(x=0, dx=0\) ve \(F_{2,2}(0,y) = 0 \implies \int_3^{10} 0\,dy = 0\)!)</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> "Ist es hilfreich?" sorusunun kalbi burasıdır: \(H\)'de kalmak sayesinde hem açık \(\phi_2\) yazabildik hem de yolu \(y\)-eksenindeki düz parçaya deforme edip \(0\)'ı iki bağımsız yoldan kanıtladık!</div>
    </div>

    <div class="step-item" data-step-title="4. Adım: (3) F₃ = (x³−3y²x, −3x²y+y³)ᵀ → Sonuç = 9919/4">
      <em>(Not: Föyde \(\mathbb{R}^2\setminus\{0,\}\) yazılmış olsa da polinom her \(\mathbb{R}^2\)'de pürüzsüzdür!)</em><br>
      • İntegrabilite: \(\partial_x(-3x^2 y + y^3) - \partial_y(x^3 - 3y^2 x) = -6xy - (-6xy) = 0\) ✓!<br>
      • Potansiyel:
      \[ \begin{aligned} \phi_3(x, y) &= \int (x^3 - 3y^2 x)\,dx = \frac{1}{4}x^4 - \frac{3}{2}x^2 y^2 + g(y), \\ \partial_y\phi_3 &= -3x^2 y + g'(y) \stackrel{!}{=} -3x^2 y + y^3 \implies g'(y) = y^3 \implies g(y) = \frac{1}{4}y^4. \end{aligned} \]
      Yani \(\phi_3(x,y) = \dfrac{1}{4}x^4 - \dfrac{3}{2}x^2 y^2 + \dfrac{1}{4}y^4\) (dikkat: bu tam olarak \(\frac{1}{4}\operatorname{Re}(x+iy)^4\) harmonik polinomudur!).<br>
      • 1. Hauptsatz (\(x = 0\) olduğundan sadece \(\frac{1}{4}y^4\) kalır; \(10^4 = 10000\) ve \(3^4 = 81\)):
      \[ \int_\gamma \mathbf{F}_3\cdot d\mathbf{x} = \phi_3(0, 10) - \phi_3(0, 3) = \frac{10^4}{4} - \frac{3^4}{4} = \frac{10000 - 81}{4} = \mathbf{\frac{9919}{4} = 2479{,}75}! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her üç integralde de korkutucu \(\gamma(t)\) yerine sadece uç noktalar \((0,3)\) ve \((0,10)\)'u kullandık; \(H=\{y>0\}\) bilgisi (1) ve (3) için gerekmezken (2) için <strong>mutlak şarttır</strong>!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Üç alanın tümü \(H\)'de muhafazakâr olduğundan \((0,3)\to(0,10)\) dikey doğru parçasında \(x=0, dx=0\) koyup \(\int_3^{10} F_2^{\text{bileşen}}(0,y)\,dy\) ile 3 saniyede çapraz kontrol edelim:<br>
    (1) \(\int_3^{10} 1\,dy = 7\) ✓! &nbsp; (2) \(\int_3^{10} 0\,dy = 0\) ✓! &nbsp; (3) \(\int_3^{10} y^3\,dy = [\frac{y^4}{4}]_3^{10} = \frac{10000-81}{4} = \frac{9919}{4}\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Çirkin Eğrili İntegrallerde Alt Bölge Kısayolu</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Eğri \(\gamma(t)\) karmaşıksa (ör. \(t\sin(2\pi t)\)), ASLA doğrudan yerine koyma — önce uç noktaları \(\gamma(a), \gamma(b)\) ve eğrinin içinde kaldığı basit bağlantılı yarı düzlemi/bölgeyi kontrol et!</li>
      <li>\(\operatorname{rot}\mathbf{F}=0\) ise bu basit bağlantılı alt bölgede ya açık potansiyel \(\phi\) bul ya da eğriyi eksenlere paralel en basit yolla değiştir!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (Frage 4 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(\gamma(t) = (2 + t^2,\; t\cos(\pi t))^\top\) (\(t \in [0, 2]\)) eğrisi için \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^\top\) girdap alanının \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) integralini hesapla. Eğri hangi basit bağlantılı yarı düzlemde kalıyor?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Yarı Düzlem</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Potansiyel</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Uç Noktalar</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Tüm \(t \in [0, 2]\) için \(x(t) = 2 + t^2 \ge 2 > 0\)! Yani eğri sağ yarı düzlem \(U_+ = \{x > 0\}\) içindedir (konveks &amp; e.z.!).</div>
    <div class="hint-panel" data-hint-panel="2">Sağ yarı düzlem \(x > 0\)'da açık potansiyel \(\phi(x,y) = \arctan(y/x)\)'tir!</div>
    <div class="hint-panel" data-hint-panel="3">\(\gamma(0) = (2, 0)^\top\) ve \(\gamma(2) = (6, 2\cos 2\pi)^\top = (6, 2)^\top\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Tam çözüm:</strong> Tüm \(t \in [0, 2]\) için \(x(t) = 2 + t^2 \ge 2 > 0\) olduğundan \(\gamma\) tamamen basit bağlantılı sağ yarı düzlem \(U_+ = \{x > 0\}\) içindedir. \(U_+\) üzerinde \(\phi(x,y) = \arctan(y/x)\) potansiyeldir (\(\partial_x\phi = \frac{x^2}{x^2+y^2}\cdot(-\frac{y}{x^2}) = \frac{-y}{x^2+y^2}\), \(\partial_y\phi = \frac{x^2}{x^2+y^2}\cdot\frac{1}{x} = \frac{x}{x^2+y^2}\)). Uç noktalar \(\gamma(0) = (2, 0)^\top\) ve \(\gamma(2) = (6, 2\cos 2\pi)^\top = (6, 2)^\top\):
      \[ \int_\gamma \mathbf{F}\cdot d\mathbf{x} = \phi(6, 2) - \phi(2, 0) = \arctan\!\left(\frac{2}{6}\right) - \arctan(0) = \mathbf{\arctan\!\left(\frac{1}{3}\right)}! \]
    </div>
  </div>
</div>

<!-- MINI QUIZZES FOR TEIL 1 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">Teil 1 Fragenkatalog Anlama Kontrolü (2 Hızlı Mini-Quiz)</div>
    <span class="slide-badge">ANINDA GERİ BİLDİRİM</span>
  </div>

  <div class="mini-quiz">
    <div class="mq-q"><strong>Mini-Quiz 1 (Frage 1 &amp; 2):</strong> \(\Omega = \mathbb{R}^3 \setminus \{(k,0,z) : k\in\{-1,0,1\},\; z\in\mathbb{R}\}\) üzerinde \(\operatorname{div}\mathbf{F}=0\) ve \(\operatorname{rot}\mathbf{F}=\mathbf{0}\) ise hangisi <strong>DOĞRUDUR</strong>?</div>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! 3 dikey doğru çıkarıldığı için z-eksenini saran çember büzülemez (girdap alanı Gradientenfeld değildir!).">A) \(\mathbf{F}\) her zaman bir Gradientenfeld'dir, ama Rotationsfeld olmak zorunda değildir.</button>
    <button type="button" class="mq-opt" data-correct="true" data-fb="Doğru! 3 dikey doğru ilmekleri engeller (Gradientenfeld HAYIR), ama kapalı 3B boşluk oluşturmadığı için Rotationsfeld EVET ve ayrıca ΔF = 0!">B) \(\mathbf{F}\) her zaman bir Rotationsfeld'dir ve \(\Delta\mathbf{F} = \mathbf{0}\) sağlar, ama Gradientenfeld olmak zorunda değildir.</button>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! Girdap alanı (−y,x,0)ᵀ/(x²+y²) bu bölgede Gradientenfeld değildir!">C) \(\mathbf{F}\) hem Gradientenfeld hem Rotationsfeld olmak zorundadır.</button>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! Ω₂ silindirik çarpım yapısında olup kapalı boşluk içermediği için her kaynaksız alanın vektör potansiyeli vardır.">D) \(\mathbf{F}\) ne Gradientenfeld ne de Rotationsfeld olmak zorundadır.</button>
    <div class="mq-fb" data-fb-correct="Süper! 3B'de nokta deliği (ℝ³\{0}) ile doğru deliği (ℝ³\{doğrular}) arasındaki tam zıt ikiliği kusursuz oturttun." data-fb-wrong="Frage 1 özet tablosuna bak: nokta deliği ∇✓ / rot✗ verirken, sonsuz doğru deliği tam tersini (∇✗ / rot✓) verir!"></div>
  </div>

  <div class="mini-quiz">
    <div class="mq-q"><strong>Mini-Quiz 2 (Frage 3 &amp; 4):</strong> Frage 3'te \(\mathbf{F}\) silindir \(\rho > 1\) dışında sıfırken neden dışarıda tamamen sıfır olan bir vektör potansiyel \(\mathbf{A}\) <strong>bulunamaz</strong>?</div>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! F alanı ρ=1'de f(1)=f'(1)=0 olduğundan C¹ düzgündür ve Poincaré/A17 formülleri sorunsuz çalışır.">A) Çünkü \(\mathbf{F}\) silindir sınırında \(\rho = 1\)'de süreksizdir.</button>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! ∂_z(f(ρ)) = 0 olduğundan div F = 0 her yerde sağlanır!">B) Çünkü \(\operatorname{div}\mathbf{F} \neq 0\)'dır.</button>
    <button type="button" class="mq-opt" data-correct="true" data-fb="Tam isabet! Stokes teoremi gereği R >1 çemberi üzerinde ∮ A·dx = ∬ F₃ dx dy = π/3 ≠ 0 olduğundan A dışarıda özdeş sıfır olamaz (Aharonov–Bohm)!">C) Çünkü \(R > 1\) çemberi üzerinde Stokes teoremi \(\oint_{K_R} \mathbf{A}\cdot d\mathbf{x} = \iint_{D_1} F_3\,dx\,dy = \frac{\pi}{3} \neq 0\) zorunlu kılar.</button>
    <button type="button" class="mq-opt" data-correct="false" data-fb="Yanlış! Ayar dönüşümü A' = A − ∇φ kapalı çemberdeki ∮ A·dx değerini asla değiştiremez (∮ ∇φ·dx = 0)!">D) Çünkü yalnızca yanlış ayar seçildi; Coulomb ayarı \(\mathbf{A}'\) dışarıda sıfır olur.</button>
    <div class="mq-fb" data-fb-correct="Harika! Kapalı döngü integrali ∮ A·dx ayardan bağımsızdır (∮ ∇φ·dx = 0), dolayısıyla silindir dışındaki akı π/3 asla yok edilemez." data-fb-wrong="Frage 3 Adım 4'teki Stokes teoremi argümanını kontrol et: akı sıfırdan farklıyken sınır integrali sıfır olabilir mi?"></div>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-huk-teil1" type="button">☐ Teil 1 Tamamlandı İşaretle</button>
</div>
`;
