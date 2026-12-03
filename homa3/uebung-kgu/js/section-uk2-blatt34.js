window.HM3_UK_SECTIONS = window.HM3_UK_SECTIONS || {};

/* ============================================================================
   HÖMA 3 — ÜBUNGSBLATT 3 (23.10.2026): TEIL A (A9–A12) + TEIL B KGÜ (B4–B6)
   Zentralfelder, Kurvenlänge, Kurvenintegrale, Poynting, Kurvengeometrie, S_r
   ============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b3'] = String.raw`
<div class="section-hero">
  <div class="section-header" style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
    <div>
      <div class="tag-row">
        <span class="hero-tag">Übungsblatt 3 • WiSe 2026/27 (23.10.2026)</span>
        <span class="teil-badge teil-a">Teil A · A9 – A12</span>
        <span class="teil-badge teil-b">Teil B KGÜ · B4 – B6</span>
      </div>
      <h1>Übungsblatt 3 — Zentralfelder, Kurvenlänge, Kurvenintegrale &amp; Poynting</h1>
    </div>
    <button class="done-toggle" data-done="sec-huk-b3" type="button">☐ Blatt 3 Tamamlandı</button>
  </div>
  <p>RWTH Aachen HÖMA 3 (Prof. Dr. C. Melcher, PD Dr. O. Wittich) 3. alıştırma föyündeki <strong>7 görevin tamamı</strong> (4 Globalübung + 3 KGÜ): hiçbir alt şık veya cebirsel adım atlanmadan, sıfır ön bilgi ilkesiyle, görsellerle ve 1'e 1 özgün pratiklerle.</p>
</div>

<div class="sub-jump" aria-label="Blatt 3 hızlı görev atlama çubuğu">
  <a href="#auf-a9">A 9 (Zentralfeld)</a>
  <a href="#auf-a10">A 10 (Kurvenlänge)</a>
  <a href="#auf-a11">A 11 (Kurvenint.)</a>
  <a href="#auf-a12">A 12 (Potential)</a>
  <a href="#auf-b4">B 4 (Poynting)</a>
  <a href="#auf-b5">B 5 (Kurven)</a>
  <a href="#auf-b6">B 6 (Kugelfläche)</a>
  <button type="button" class="btn-mini" onclick="goHukSec('sec-huk-labs-quiz','lab-huk-curves')">Canlı Kurven Lab</button>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">Blatt 3 Sembol &amp; Kısaltma Özeti</div>
    <span class="badge cyan">Sıfırdan Referans</span>
  </div>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Almanca Adı</th><th>Türkçe Anlamı</th><th>Formül / Bağlam</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\hat{\mathbf{e}}_r(\mathbf{x})\)</td><td>Radialer Einheitsvektor</td><td>Orijinden dışa bakan birim vektör</td><td>\(\frac{\mathbf{x}}{|\mathbf{x}|} = \nabla r\)</td></tr>
        <tr><td>\(\mathcal{L}(\gamma)\)</td><td>Kurvenlänge / Bogenlänge</td><td>Parametrik eğrinin yay uzunluğu</td><td>\(\int_a^b |\dot{\gamma}(t)|\,dt\)</td></tr>
        <tr><td>\(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\)</td><td>Kurvenintegral (Arbeitsintegral)</td><td>Eğri boyunca vektör alanının yaptığı iş</td><td>\(\int_a^b \mathbf{F}(\gamma(t))\cdot \dot{\gamma}(t)\,dt\)</td></tr>
        <tr><td>\(\mathbf{S} = \mathbf{E}\times\mathbf{B}\)</td><td>Poynting-Vektor</td><td>Elektromanyetik enerji akı yoğunluğu</td><td>\(\partial_t u + \operatorname{div}\mathbf{S} = 0\)</td></tr>
        <tr><td>\(S_r(\mathbf{0})\)</td><td>Kugeloberfläche vom Radius \(r\)</td><td>\(r\) yarıçaplı küre yüzeyi</td><td>\(\{\mathbf{x} \in \mathbb{R}^n : |\mathbf{x}| = r\}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE A 9 ==================== -->
<div class="aufgabe-card" id="auf-a9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe A 9 — Zentralfelder und radialsymmetrische Felder</div>
    <span class="teil-badge teil-a">Teil A · Globalübung</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\Omega = \mathbb{R}^3 \setminus \{\mathbf{0}\}\), \(r = |\mathbf{x}|\) ve \(\hat{\mathbf{e}}_r = \frac{\mathbf{x}}{|\mathbf{x}|}\) olsun. \(\mathbf{F}(\mathbf{x}) = f(\mathbf{x})\hat{\mathbf{e}}_r\) (\(f \in C^1(\Omega)\)) bir <span class="de-term" data-tr="Merkezi alan — her noktada orijin doğrultusunda (radyal) yönelen ama büyüklüğü f(x) açıya da bağlı olabilen alan.">Zentralfeld</span> olsun. Gösteriniz ki \(\mathbf{F}\) bir <strong>Gradientenfeld</strong> ise mutlaka <strong>radialsymmetrisch</strong>'tir, yani \(\mathbf{F}(\mathbf{x}) = g(|\mathbf{x}|)\hat{\mathbf{e}}_r(\mathbf{x})\) sağlayan \(g : (0, \infty) \to \mathbb{R}\) vardır. Adımlar: (a) \(\operatorname{rot}(f\hat{\mathbf{e}}_r) = \nabla f \times \hat{\mathbf{e}}_r\), (b) \(|\mathbf{b}|=1, \mathbf{a}\times\mathbf{b}=\mathbf{0} \implies \mathbf{a}=(\mathbf{a}\cdot\mathbf{b})\mathbf{b}\), (c) \(\frac{\partial f}{\partial \mathbf{v}} = 0\) (\(\mathbf{v}\perp\hat{\mathbf{e}}_r, |\mathbf{v}|=1\)), (d) \(f\) yalnızca \(r = |\mathbf{x}|\)'e bağlıdır.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Skript Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) bize "radyal simetrik \(\implies\) gradyan alanı" yönünü vermişti; A 9 tam <strong>tersini</strong> kanıtlıyor! Eğer her noktada dışa bakan bir alan kuzeyde güçlü, güneyde zayıf olsaydı, aynı küre yüzeyinde kuzeyden çıkıp güneyden dönen kapalı bir döngü net iş üretirdi (girdap = \(\operatorname{rot}\mathbf{F} \neq \mathbf{0}\))! Girdabın sıfır olması, aynı yarıçaptaki küre yüzeyi üzerinde \(f\)'nin hiçbir yönde değişmemesini zorunlu kılar!</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) rot(f ê_r) = ∇f × ê_r İspatı">
      <p>Önce skaler yarıçap fonksiyonu \(r(\mathbf{x}) = \sqrt{x_1^2 + x_2^2 + x_3^2} = (x_1^2 + x_2^2 + x_3^2)^{1/2}\) için zincir kuralıyla kısmi türevi hesaplayalım (\(\mathbf{x} \neq \mathbf{0}\)):</p>
      \[ \frac{\partial r}{\partial x_k} = \frac{1}{2}(x_1^2 + x_2^2 + x_3^2)^{-1/2} \cdot \frac{\partial}{\partial x_k}(x_1^2 + x_2^2 + x_3^2) = \frac{2x_k}{2\sqrt{x_1^2 + x_2^2 + x_3^2}} = \frac{x_k}{r} \implies \nabla r(\mathbf{x}) = \frac{\mathbf{x}}{|\mathbf{x}|} = \hat{\mathbf{e}}_r(\mathbf{x}). \]
      <p>\(r \in C^2(\Omega)\) olduğundan Schwarz teoremi (Skript Lemma 1.22 — her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\), ayrıca Blatt 2 B2) gereği \(\operatorname{rot}\hat{\mathbf{e}}_r = \operatorname{rot}(\nabla r) = \mathbf{0}\)'dır. Şimdi rotasyon çarpım kuralını (Skript Lemma 1.20 — skaler çarpan ürün kuralları: \(\operatorname{div}(\varphi\mathbf{E}) = \nabla\varphi\cdot\mathbf{E} + \varphi\operatorname{div}\mathbf{E}\) ve \(\operatorname{rot}(\varphi\mathbf{E}) = \nabla\varphi\times\mathbf{E} + \varphi\operatorname{rot}\mathbf{E}\) / Blatt 1 A2a: \(\operatorname{rot}(f\mathbf{E}) = \nabla f \times \mathbf{E} + f\,\operatorname{rot}\mathbf{E}\)) uygulayalım:</p>
      \[ \operatorname{rot}(f\hat{\mathbf{e}}_r) = \nabla f \times \hat{\mathbf{e}}_r + f \cdot \underbrace{\operatorname{rot}\hat{\mathbf{e}}_r}_{=\,\mathbf{0}} = \nabla f \times \hat{\mathbf{e}}_r. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\hat{\mathbf{e}}_r\)'nin kendisi bir gradyan (\(\nabla r\)) olduğu için rotasyonu sıfırdır; böylece çarpım kuralındaki ikinci terim tamamen düştü.</div>
    </div>
    <div class="step-item" data-step-title="(b) |b| = 1 ve a × b = 0 ⇒ a = (a · b)b (Graßmann Özdeşliği)">
      <p>3D vektör analizinin BAC–CAB kuralı olan <span class="de-term" data-tr="Graßmann (BAC–CAB) özdeşliği: u × (v × w) = v(u·w) − w(u·v).">Graßmann-Identität</span> ifadesini \(\mathbf{u} = \mathbf{b},\; \mathbf{v} = \mathbf{a},\; \mathbf{w} = \mathbf{b}\) için yazalım:</p>
      \[ \mathbf{b} \times (\mathbf{a} \times \mathbf{b}) = \mathbf{a}(\mathbf{b} \cdot \mathbf{b}) - \mathbf{b}(\mathbf{b} \cdot \mathbf{a}) = \mathbf{a}|\mathbf{b}|^2 - (\mathbf{a} \cdot \mathbf{b})\mathbf{b}. \]
      <p>Hipotez gereği \(\mathbf{a} \times \mathbf{b} = \mathbf{0}\) ve \(|\mathbf{b}| = 1 \implies |\mathbf{b}|^2 = 1\) olduğundan:</p>
      \[ \mathbf{0} = \mathbf{b} \times \mathbf{0} = \mathbf{a} \cdot 1 - (\mathbf{a} \cdot \mathbf{b})\mathbf{b} \implies \mathbf{a} = (\mathbf{a} \cdot \mathbf{b})\mathbf{b}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki vektörün dış çarpımı sıfırsa paraleldirler; Graßmann özdeşliği bu paralellik katsayısının tam olarak skaler projeksiyon \(\mathbf{a} \cdot \mathbf{b}\) olduğunu tek satırda ispatlar!</div>
    </div>
    <div class="step-item" data-step-title="(c) Gradientenfeld ⇒ Teğetsel Yön Türevleri Sıfır (∂f/∂v = 0)">
      <p>\(\mathbf{F} = f\hat{\mathbf{e}}_r\) bir gradyan alanı (\(\mathbf{F} = \nabla \phi\)) olsun. \(\mathbf{F} \in C^1(\Omega)\) olduğundan \(\phi \in C^2(\Omega)\), dolayısıyla Lemma 1.22 (her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\)) gereği \(\operatorname{rot}\mathbf{F} = \operatorname{rot}(\nabla\phi) = \mathbf{0}\)'dır.</p>
      <p>(a) şıkkı gereği \(\nabla f \times \hat{\mathbf{e}}_r = \mathbf{0}\). Şimdi \(|\hat{\mathbf{e}}_r| = 1\) olduğundan (b) şıkkını \(\mathbf{a} = \nabla f\) ve \(\mathbf{b} = \hat{\mathbf{e}}_r\) ile uygularız:</p>
      \[ \nabla f(\mathbf{x}) = \bigl(\nabla f(\mathbf{x}) \cdot \hat{\mathbf{e}}_r(\mathbf{x})\bigr)\,\hat{\mathbf{e}}_r(\mathbf{x}). \]
      <p>Şimdi \(\mathbf{v} \perp \hat{\mathbf{e}}_r\) (yani \(\hat{\mathbf{e}}_r \cdot \mathbf{v} = 0\)) ve \(|\mathbf{v}| = 1\) olan herhangi bir birim yön vektörü için yönlü türevi hesaplayalım:</p>
      \[ \frac{\partial f}{\partial \mathbf{v}}(\mathbf{x}) = \nabla f(\mathbf{x}) \cdot \mathbf{v} = \bigl(\nabla f(\mathbf{x}) \cdot \hat{\mathbf{e}}_r(\mathbf{x})\bigr)\underbrace{\bigl(\hat{\mathbf{e}}_r(\mathbf{x}) \cdot \mathbf{v}\bigr)}_{=\,0} = 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\nabla f\) yalnızca radyal yönde işaret ettiğinden, küre yüzeyine teğet (\(\perp \hat{\mathbf{e}}_r\)) tüm yönlerdeki türevler sıfır çıktı!</div>
    </div>
    <div class="step-item" data-step-title="(d) Küre Yüzeyinde Sabitlik ⇒ f(x) = g(|x|) (B 6 Köprüsü)">
      <p>Sabit bir \(r > 0\) yarıçapı ve \(|\mathbf{x}| = |\mathbf{y}| = r\) olan herhangi iki nokta \(\mathbf{x}, \mathbf{y} \in \Omega\) seçelim. Aşağıdaki <a href="#auf-b6">Aufgabe B 6</a>'da kanıtlayacağımız gibi, \(S_r(\mathbf{0})\) küre yüzeyi üzerinde \(\mathbf{x}\)'ten \(\mathbf{y}\)'ye giden bir (parçalı) \(C^1\) eğri \(\gamma : [0, 1] \to \Omega\) vardır: \(\gamma(0) = \mathbf{x}\), \(\gamma(1) = \mathbf{y}\) ve \(|\gamma(t)| = r\).</p>
      <p>\(\gamma(t) \cdot \gamma(t) = |\gamma(t)|^2 = r^2\) sabit eşitliğinin \(t\)'ye göre türevini iç çarpım çarpım kuralıyla \(\frac{d}{dt}(\mathbf{u}\cdot\mathbf{v}) = \dot{\mathbf{u}}\cdot\mathbf{v} + \mathbf{u}\cdot\dot{\mathbf{v}}\) alalım (\(r^2\) sabit olduğundan türevi \(0\)'dır):</p>
      \[ \begin{aligned} \frac{d}{dt}\bigl(\gamma(t)\cdot\gamma(t)\bigr) &= \dot{\gamma}(t)\cdot\gamma(t) + \gamma(t)\cdot\dot{\gamma}(t) = 2\,\gamma(t)\cdot\dot{\gamma}(t) = 0 \\ &\implies \gamma(t)\cdot\dot{\gamma}(t) = 0 \implies \frac{\gamma(t)}{r}\cdot\dot{\gamma}(t) = 0 \implies \hat{\mathbf{e}}_r(\gamma(t)) \cdot \dot{\gamma}(t) = 0. \end{aligned} \]
      <p>Şimdi zincir kuralıyla (Satz 1.2 — çok değişkenli zincir kuralı: \(D(f \circ \mathbf{g})(\mathbf{x}) = Df(\mathbf{g}(\mathbf{x}))\,D\mathbf{g}(\mathbf{x})\)) \(t \mapsto f(\gamma(t))\)'nin türevini hesaplayalım ve (c)'deki \(\nabla f = (\nabla f \cdot \hat{\mathbf{e}}_r)\hat{\mathbf{e}}_r\) eşitliğini koyalım:</p>
      \[ \frac{d}{dt}f(\gamma(t)) = \nabla f(\gamma(t)) \cdot \dot{\gamma}(t) = \bigl(\nabla f(\gamma(t)) \cdot \hat{\mathbf{e}}_r(\gamma(t))\bigr)\underbrace{\bigl(\hat{\mathbf{e}}_r(\gamma(t)) \cdot \dot{\gamma}(t)\bigr)}_{=\,0} = 0. \]
      <p>Türevi her alt aralıkta \(0\) ve kendisi sürekli olan \(t \mapsto f(\gamma(t))\) sabittir! Dolayısıyla \(f(\mathbf{x}) = f(\gamma(0)) = f(\gamma(1)) = f(\mathbf{y})\). O hâlde \(g(r) := f(r, 0, 0)\) (\(r > 0\)) tanımlarsak tüm \(\mathbf{x} \in \Omega\) için \(f(\mathbf{x}) = g(|\mathbf{x}|)\) ve \(\mathbf{F}(\mathbf{x}) = g(|\mathbf{x}|)\hat{\mathbf{e}}_r(\mathbf{x})\) olur!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı küre üzerindeki herhangi iki noktayı bir eğriyle birleştirip eğri boyunca türevin sıfır olduğunu göstererek \(f\)'nin yalnızca yarıçapa bağlı olduğunu kanıtladık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    <p>Örneğin \(\mathbf{F}(x,y,z) = x\,\hat{\mathbf{e}}_r\) alalım (radyal simetrik değil, çünkü \(f(x,y,z) = x\) açıya bağlı!). (a) şıkkına göre \(\operatorname{rot}\mathbf{F} = (1, 0, 0)^T \times \frac{1}{r}(x, y, z)^T = \frac{1}{r}(0, -z, y)^T \neq \mathbf{0}\) \(\implies\) gerçekten de gradyan alanı değildir!</p>
  </div>
</div>

<!-- ==================== AUFGABE A 10 ==================== -->
<div class="aufgabe-card" id="auf-a10">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe A 10 — Kurvenlänge &amp; Parametrisierungsinvarianz</div>
    <span class="teil-badge teil-a">Teil A · Globalübung</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\gamma_1(t) = (\cos t, \sin t)^T\) ve \(\gamma_2(t) = (\cos t, \sin t, t)^T\), \(t \in [0, 2\pi]\). (a) Eğrileri çiziniz; hangileri regulär, hangileri geschlossen inceleyiniz. (b) Yay uzunlukları \(\mathcal{L}(\gamma_1), \mathcal{L}(\gamma_2)\)'yi hesaplayınız. (c) \(\varphi : [c, d] \to [a, b]\) kesin artan \(C^1\) bijeksiyon ise \(\mathcal{L}(\gamma \circ \varphi) = \mathcal{L}(\gamma)\) olduğunu ispatlayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) Geometri, Düzenlilik (Regulär) &amp; Kapalılık (Geschlossen)">
      <ul>
        <li><strong>\(\gamma_1(t) = (\cos t, \sin t)^T,\; t \in [0, 2\pi]\):</strong> \(xy\)-düzleminde orijin merkezli, yarıçapı \(1\) olan birim çember (saat yönünün tersine 1 tam tur).
          <ul>
            <li><em>Regulär?</em> \(\dot{\gamma}_1(t) = (-\sin t, \cos t)^T \implies |\dot{\gamma}_1(t)| = \sqrt{(-\sin t)^2 + \cos^2 t} = \sqrt{1} = 1 \neq 0\) tüm \(t \in [0, 2\pi]\) için \(\implies\) <strong>EVET (regulär)</strong> ✓.</li>
            <li><em>Geschlossen?</em> \(\gamma_1(0) = (1, 0)^T\) ve \(\gamma_1(2\pi) = (1, 0)^T \implies \gamma_1(0) = \gamma_1(2\pi) \implies\) <strong>EVET (geschlossen)</strong> ✓.</li>
          </ul>
        </li>
        <li><strong>\(\gamma_2(t) = (\cos t, \sin t, t)^T,\; t \in [0, 2\pi]\):</strong> \(x^2 + y^2 = 1\) birim silindiri üzerinde \(z = 0\)'dan \(z = 2\pi\)'ye 1 tur dönerek yükselen 3D helis (<span class="de-term" data-tr="Helis / vida sarmalı — dairesel hareket + sabit hızla yükselme.">Schraubenlinie</span>).
          <ul>
            <li><em>Regulär?</em> \(\dot{\gamma}_2(t) = (-\sin t, \cos t, 1)^T \implies |\dot{\gamma}_2(t)| = \sqrt{\sin^2 t + \cos^2 t + 1^2} = \sqrt{2} \neq 0\) \(\implies\) <strong>EVET (regulär)</strong> ✓.</li>
            <li><em>Geschlossen?</em> \(\gamma_2(0) = (1, 0, 0)^T \neq (1, 0, 2\pi)^T = \gamma_2(2\pi) \implies\) <strong>HAYIR (nicht geschlossen)</strong> ✗.</li>
          </ul>
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> "Regulär" hız vektörünün asla sıfır olmaması (\(\dot{\gamma}(t) \neq \mathbf{0}\)), "geschlossen" ise başlangıç ve bitiş noktalarının çakışmasıdır (\(\gamma(a) = \gamma(b)\)).</div>
    </div>
    <div class="step-item" data-step-title="(b) Yay Uzunlukları L(γ₁) ve L(γ₂)">
      <p>Yay uzunluğu tanımı \(\mathcal{L}(\gamma) = \int_a^b |\dot{\gamma}(t)|\,dt\) (Skript Def. 2.6: yay elemanı \(ds = |\dot{\gamma}(t)|\,dt\), birim teğet \(\tau = \dot{\gamma}/|\dot{\gamma}|\) ve eğri uzunluğu \(L(\Gamma) = \int_a^b |\dot{\gamma}(t)|\,dt\)):</p>
      \[ \mathcal{L}(\gamma_1) = \int_0^{2\pi} |\dot{\gamma}_1(t)|\,dt = \int_0^{2\pi} 1\,dt = \bigl[t\bigr]_0^{2\pi} = 2\pi - 0 = 2\pi. \]
      \[ \mathcal{L}(\gamma_2) = \int_0^{2\pi} |\dot{\gamma}_2(t)|\,dt = \int_0^{2\pi} \sqrt{2}\,dt = \sqrt{2}\bigl[t\bigr]_0^{2\pi} = \sqrt{2}(2\pi - 0) = 2\pi\sqrt{2}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki eğrinin de hızı sabit (\(1\) ve \(\sqrt{2}\)) olduğundan integraller doğrudan sabit çarpı aralık uzunluğu \(2\pi\) çıktı.</div>
    </div>
    <div class="step-item" data-step-title="(c) Parametrizasyondan Bağımsızlık İspatı: L(γ ∘ φ) = L(γ)">
      <p>\(\tilde{\gamma}(s) := (\gamma \circ \varphi)(s) = \gamma(\varphi(s))\) (\(s \in [c, d]\)) olsun. \(\varphi : [c, d] \to [a, b]\) kesin artan ve bijektif (birebir ve örten) olduğundan \(\varphi(c) = a\), \(\varphi(d) = b\) ve her \(s \in [c, d]\) için \(\varphi'(s) \ge 0\) geçerlidir.</p>
      <p>Zincir kuralıyla bileşen bileşen türev alalım: \(\dot{\tilde{\gamma}}(s) = \dot{\gamma}(\varphi(s)) \cdot \varphi'(s)\). Bir vektör skalerle çarpıldığında normu skalerin mutlak değeriyle çarpılır (\(|c\mathbf{v}| = |c|\,|\mathbf{v}|\)) ve \(\varphi'(s) \ge 0\) olduğundan \(|\varphi'(s)| = \varphi'(s)\):</p>
      \[ |\dot{\tilde{\gamma}}(s)| = \bigl|\dot{\gamma}(\varphi(s))\cdot\varphi'(s)\bigr| = \bigl|\dot{\gamma}(\varphi(s))\bigr| \cdot |\varphi'(s)| = \bigl|\dot{\gamma}(\varphi(s))\bigr| \cdot \varphi'(s). \]
      <p>Şimdi \(t = \varphi(s) \implies dt = \varphi'(s)\,ds\) değişken değiştirmesini (<span class="de-term" data-tr="Değişken değiştirme kuralı — integrallerde bileşke türevini t = φ(s) ile sadeleştirme.">Substitutionsregel</span>; sınırlar: \(s = c \mapsto t = \varphi(c) = a\) ve \(s = d \mapsto t = \varphi(d) = b\)) uygulayalım:</p>
      \[ \begin{aligned} \mathcal{L}(\gamma \circ \varphi) &= \int_c^d |\dot{\tilde{\gamma}}(s)|\,ds = \int_c^d \bigl|\dot{\gamma}(\varphi(s))\bigr|\,\varphi'(s)\,ds \\ &= \int_{\varphi(c)}^{\varphi(d)} |\dot{\gamma}(t)|\,dt = \int_a^b |\dot{\gamma}(t)|\,dt = \mathcal{L}(\gamma). \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bir yolu ister yavaş ister hızlı yürü, katettiğin toplam mesafe (yay uzunluğu) değişmez! Kesin artanlık \(\varphi' \ge 0\) sayesinde \(|\varphi'| = \varphi'\) yazabildik (kesin azalan olsaydı \(\varphi' \le 0\) ve sınırlar tersine dönerdi, iki eksi yine birbirini götürüp aynı uzunluğu verirdi!).</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama: Silindiri Açarsak Helis Bir Dik Üçgenin Hipotenüsüdür!</div>
    <p>\(\gamma_2\)'nin üzerinde sarıldığı \(r=1\) silindirini makasla kesip düzleştirirsek tabanı \(2\pi\) (çember çevresi) ve yüksekliği \(2\pi\) olan bir dikdörtgen çıkar! Helis bu karenin köşegenidir: Pisagor'dan \(\sqrt{(2\pi)^2 + (2\pi)^2} = 2\pi\sqrt{2}\)! Birebir doğrulama!</p>
  </div>
</div>

<!-- ==================== AUFGABE A 11 ==================== -->
<div class="aufgabe-card" id="auf-a11">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe A 11 — Kurvenintegrale eines nicht-konservativen Wirbelfelds</div>
    <span class="teil-badge teil-a">Teil A · Globalübung</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\mathbf{F} : \mathbb{R}^2 \to \mathbb{R}^2\), \(\mathbf{F}(x, y) = (-y, x)^T\) vektör alanının şu iki eğri üzerindeki \(\int_\gamma \mathbf{F} \cdot d\mathbf{x}\) eğri integrallerini hesaplayınız: (a) Pozitif yönlü birim çember \(\gamma_1(t) = (\cos t, \sin t)^T,\; t \in [0, 2\pi]\); (b) \((1, 0)^T\)'den \((0, 1)^T\)'ye giden doğru parçası.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) Birim Çember γ₁ Boyunca Çizgi İntegrali">
      <p>1. Hız vektörü: \(\dot{\gamma}_1(t) = (-\sin t, \cos t)^T\).<br>
      2. Vektör alanını eğri üzerinde değerlendir (\(x = \cos t,\; y = \sin t\)): \(\mathbf{F}(\gamma_1(t)) = (-\sin t, \cos t)^T\).<br>
      3. Skaler çarpım:</p>
      \[ \mathbf{F}(\gamma_1(t)) \cdot \dot{\gamma}_1(t) = (-\sin t)(-\sin t) + (\cos t)(\cos t) = \sin^2 t + \cos^2 t = 1. \]
      <p>4. İntegral:</p>
      \[ \int_{\gamma_1} \mathbf{F} \cdot d\mathbf{x} = \int_0^{2\pi} 1\,dt = 2\pi. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\mathbf{F}(\gamma_1(t))\) her noktada birim çemberin tam teğeti yönünde ve birim uzunlukta olduğu için integrale her an \(+1\) katkıda bulundu; sonuç doğrudan çember çevresi \(2\pi\) çıktı.</div>
    </div>
    <div class="step-item" data-step-title="(b) (1, 0)^T → (0, 1)^T Doğru Parçası γ₂ Boyunca Çizgi İntegrali">
      <p>1. İki nokta arası standart doğru parametrizasyonu \(\gamma_2(t) = (1 - t)\mathbf{p} + t\mathbf{q}\) (\(t \in [0, 1]\)):</p>
      \[ \gamma_2(t) = (1 - t)\begin{pmatrix} 1 \\ 0 \end{pmatrix} + t\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 - t \\ t \end{pmatrix}, \qquad \dot{\gamma}_2(t) = \begin{pmatrix} -1 \\ 1 \end{pmatrix}. \]
      <p>2. \(\mathbf{F}\) değerini koy (\(x = 1-t,\; y = t\)): \(\mathbf{F}(\gamma_2(t)) = \begin{pmatrix} -t \\ 1 - t \end{pmatrix}\).<br>
      3. Skaler çarpım:</p>
      \[ \mathbf{F}(\gamma_2(t)) \cdot \dot{\gamma}_2(t) = (-t)(-1) + (1 - t)(1) = t + 1 - t = 1. \]
      <p>4. İntegral:</p>
      \[ \int_{\gamma_2} \mathbf{F} \cdot d\mathbf{x} = \int_0^1 1\,dt = 1. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(t\) terimleri \(+t - t = 0\) şeklinde sadeleşti ve integral \(1\) çıktı. Dikkat: Aynı iki noktayı çeyrek çemberle birleştirseydik sonuç \(\frac{2\pi}{4} = \frac{\pi}{2} \approx 1{,}57 \neq 1\) çıkardı — çünkü \(\operatorname{rot}\mathbf{F} = \frac{\partial x}{\partial x} - \frac{\partial(-y)}{\partial y} = 1 - (-1) = 2 \neq 0\), yani \(\mathbf{F}\) <strong>konservatif değildir!</strong></div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Planimeter / 2D Stokes Bağlantısı)</div>
    <p>\(\mathbf{F} = (-y, x)^T\) alanının 2D rotasyonu \(\operatorname{rot}\mathbf{F} = 2\)'dir. Birim disk \(D\) (alan \(\pi\)) üzerinde 2D Stokes teoremi: \(\oint_{\gamma_1}\mathbf{F}\cdot d\mathbf{x} = \iint_D 2\,dx\,dy = 2\pi\) — (a) şıkkıyla tam uyum! Ayrıca (b) şıkkında \((0,0) \to (1,0) \to (0,1) \to (0,0)\) üçgeninin alanı \(\frac{1}{2}\) olup eksenler boyunca \(\mathbf{F}\cdot d\mathbf{x} = 0\) olduğundan \(2 \cdot \frac{1}{2} = 1\) (b) şıkkını anında doğrular!</p>
  </div>
</div>

<!-- ==================== AUFGABE A 12 ==================== -->
<div class="aufgabe-card" id="auf-a12">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe A 12 — Kurvenintegrale von Gradientenfeldern (1. Hauptsatz)</div>
    <span class="teil-badge teil-a">Teil A · Globalübung</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\mathbf{F}(x, y) = (2xy + e^x,\; x^2 + 2y)^T\) veriliyor. (a) \(\nabla \varphi = \mathbf{F}\) sağlayan bir <span class="de-term" data-tr="Skaler potansiyel — gradyanı verilen vektör alanına eşit olan skaler fonksiyon φ.">Skalarpotential</span> \(\varphi\) bulunuz. (b) 1. Hauptsatz für Kurvenintegrale ile \((0,0)^T\)'den \((1,2)^T\)'ye giden herhangi bir parçalı \(C^1\) eğri \(\gamma\) boyunca \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\)'i hesaplayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) Integrabilität Kontrolü &amp; Sistematik İntegrasyonla φ(x, y)">
      <p>1. <strong>Gerekli &amp; Yeterli Şart Kontrolü (\(\mathbb{R}^2\) basit bağlantılı):</strong></p>
      \[ \frac{\partial F_1}{\partial y} = \frac{\partial}{\partial y}(2xy + e^x) = 2x, \qquad \frac{\partial F_2}{\partial x} = \frac{\partial}{\partial x}(x^2 + 2y) = 2x \implies \operatorname{rot}\mathbf{F} = 2x - 2x = 0. \]
      <p>2. Birinci denklemi \(\frac{\partial \varphi}{\partial x} = 2xy + e^x\) ifadesini \(x\)'e göre terim terim integre edelim (\(y\) sabit olduğundan entegrasyon sabiti \(y\)'ye bağlı \(c(y)\) olabilir!):</p>
      \[ \varphi(x, y) = \int (2xy + e^x)\,dx = 2y\cdot\frac{x^2}{2} + e^x + c(y) = x^2 y + e^x + c(y). \]
      <p>3. Şimdi bulduğumuz \(\varphi\)'nin \(y\)'ye göre kısmi türevini alıp \(F_2(x, y) = x^2 + 2y\) ile eşitleyelim:</p>
      \[ \begin{aligned} \frac{\partial \varphi}{\partial y} &= x^2\cdot 1 + 0 + c'(y) = x^2 + c'(y) \overset{!}{=} x^2 + 2y \\ &\implies c'(y) = 2y \implies c(y) = \int 2y\,dy = y^2 + C \quad (C \in \mathbb{R}). \end{aligned} \]
      <p>4. Sonuç (örneğin \(C = 0\) seçilebilir):</p>
      \[ \varphi(x, y) = x^2 y + e^x + y^2 + C. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(c'(y)\) denkleminde \(x^2\) terimleri tam olarak birbirini götürdü; eğer \(c'(y)\) içinde hâlâ \(x\) kalsaydı potansiyel mevcut değil demekti! Hızlı geri kontrol: \(\nabla\varphi = (2xy + e^x,\; x^2 + 2y)^T = \mathbf{F}\) ✓.</div>
    </div>
    <div class="step-item" data-step-title="(b) 1. Hauptsatz ile Eğriden Bağımsız Değer Hesabı">
      <p>Skript Satz 2.11 (1. Hauptsatz für Kurvenintegrale) gereği, \(\mathbf{F} = \nabla\varphi\) olduğundan integral eğrinin şeklinden tamamen bağımsızdır ve yalnızca uç noktalara bağlıdır:</p>
      \[ \begin{aligned} \int_\gamma \mathbf{F} \cdot d\mathbf{x} &= \varphi(1, 2) - \varphi(0, 0) \\ &= \bigl(1^2 \cdot 2 + e^1 + 2^2\bigr) - \bigl(0^2 \cdot 0 + e^0 + 0^2\bigr) \\ &= (2 + e + 4) - (0 + 1 + 0) = e + 6 - 1 = e + 5. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(C\) sabiti çıkarma işleminde kendiliğinden yok oldu. <strong>Sınav Tuzağı:</strong> \(e^0 = 1\)'dir, \(0\) DEĞİLDİR! \(\varphi(0, 0) = 1\) değerini çıkarmayı unutursan yanlışlıkla \(e + 6\) bulursun!</div>
    </div>
  </div>
</div>

<!-- REZEPT + 1-TO-1 PRACTICE FOR A9-A12 -->
<div class="rezept-box">
  <div class="rezept-title">Blatt 3 Teil A Çözüm Tarifi: Kurvenintegral Görünce 3 Saniyelik Karar Ağacı</div>
  <ol>
    <li><strong>Önce \(\operatorname{rot}\mathbf{F}\) Kontrol Et!</strong> \(\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = 0\) (ve bölge basit bağlantılı) ise sakın parametrizasyonla uğraşma — <strong>Potansiyel \(\varphi\) bul ve \(\varphi(\text{Bitiş}) - \varphi(\text{Başlangıç})\) yaz!</strong></li>
    <li><strong>\(\operatorname{rot}\mathbf{F} \neq 0\) ise:</strong> Eğriyi \(\gamma(t)\) olarak parametrizle, \(\dot{\gamma}(t)\) hesapla, \(\int_a^b \mathbf{F}(\gamma(t))\cdot \dot{\gamma}(t)\,dt\) al (kapalı eğriyse 2D Stokes da bir seçenek!).</li>
    <li><strong>Son Kontrol:</strong> \(\varphi(0, 0)\) içinde \(e^0 = 1\) veya \(\cos 0 = 1\) gibi sıfır olmayan terimleri mutlaka kontrol et!</li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik B3-1 — Potansiyel &amp; 1. Temel Teorem (A 12 Benzeri)</div>
    <span class="badge purple">1'e 1 Uygulama • Blatt 3 Teil A</span>
  </div>
  <p>\(\mathbf{F}(x, y) = \begin{pmatrix} 3x^2 y - \sin x \\ x^3 + 4y \end{pmatrix}\) vektör alanı için bir skalarpotansiyel \(\varphi(x, y)\) bulunuz ve \((0, 1)^T\)'den \((\pi, 2)^T\)'ye giden herhangi bir parçalı \(C^1\) eğri \(\gamma\) boyunca \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) değerini hesaplayınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">✓ Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Önce integrabilite şartı: \(\partial_y F_1 = 3x^2\) ve \(\partial_x F_2 = 3x^2\) eşit, ayrıca tanım kümesi \(\mathbb{R}^2\) basit bağlantılı!</div>
  <div class="hint-panel" data-hint-panel="2">\(\int (3x^2 y - \sin x)\,dx = x^3 y + \cos x + c(y)\) (dikkat: \((\cos x)' = -\sin x\)). Sonra \(y\)'ye göre türev alıp \(F_2\) ile eşitle!</div>
  <div class="hint-panel" data-hint-panel="3">\(\varphi(x, y) = x^3 y + \cos x + 2y^2\). Dikkat: \(\cos \pi = -1\) ve \(\cos 0 = +1\)! Sonuç \(2\pi^3 + 4\).</div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>1. Kontrol:</strong> \(\partial_y(3x^2 y - \sin x) = 3x^2 = \partial_x(x^3 + 4y)\) tüm \(\mathbb{R}^2\)'de sağlanır.</p>
    <p><strong>2. Potansiyel:</strong> Önce \(x\)'e göre integre edelim (\(y\) sabit):</p>
    \[ \varphi(x, y) = \int (3x^2 y - \sin x)\,dx = 3y\cdot\frac{x^3}{3} + \cos x + c(y) = x^3 y + \cos x + c(y). \]
    <p>Şimdi \(y\)'ye göre kısmi türev alıp \(F_2 = x^3 + 4y\) ile eşitleyelim:</p>
    \[ \begin{aligned} \frac{\partial\varphi}{\partial y} &= x^3 + 0 + c'(y) \overset{!}{=} x^3 + 4y \\ &\implies c'(y) = 4y \implies c(y) = \int 4y\,dy = 2y^2 + C. \end{aligned} \]
    <p>\(C = 0\) seçerek \(\varphi(x, y) = x^3 y + \cos x + 2y^2\).</p>
    <p><strong>3. İntegral (1. Hauptsatz):</strong></p>
    \[ \begin{aligned} \int_\gamma \mathbf{F}\cdot d\mathbf{x} &= \varphi(\pi, 2) - \varphi(0, 1) \\ &= \bigl(\pi^3 \cdot 2 + \cos\pi + 2\cdot 2^2\bigr) - \bigl(0^3 \cdot 1 + \cos 0 + 2\cdot 1^2\bigr) \\ &= (2\pi^3 - 1 + 8) - (0 + 1 + 2) = (2\pi^3 + 7) - 3 = 2\pi^3 + 4. \end{aligned} \]
  </div>
</div>

<div class="blatt-divider"><span>TEIL B — KLEINGRUPPENÜBUNG (KGÜ: B 4 – B 6)</span></div>

<!-- ==================== AUFGABE B 4 ==================== -->
<div class="aufgabe-card" id="auf-b4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe B 4 — Eine Kontinuitätsgleichung (Poynting-Theorem)</div>
    <span class="teil-badge teil-b">Teil B · KGÜ</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\mathbf{E}, \mathbf{B} : \mathbb{R} \times \mathbb{R}^3 \to \mathbb{R}^3\) zamana ve konuma bağlı \(C^1\) vektör alanları olsun. (a) \(\operatorname{div}(\mathbf{E} \times \mathbf{B}) = \mathbf{B} \cdot \operatorname{rot}\mathbf{E} - \mathbf{E} \cdot \operatorname{rot}\mathbf{B}\) özdeşliğini ispatlayınız. (b) \(\partial_t \mathbf{B} + \operatorname{rot}\mathbf{E} = \mathbf{0}\) ve \(\partial_t \mathbf{E} - \operatorname{rot}\mathbf{B} = \mathbf{0}\) sağlandığında, \(u = \frac{1}{2}(|\mathbf{E}|^2 + |\mathbf{B}|^2)\) ve \(\mathbf{S} = \mathbf{E} \times \mathbf{B}\) için \(\partial_t u + \operatorname{div}\mathbf{S} = 0\) süreklilik denklemini gösteriniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi — Elektromanyetik Enerjinin Korunumu</div>
    <p>\(\partial_t u + \operatorname{div}\mathbf{S} = 0\) fiziğin en güzel denklemlerinden biridir! \(u\) bir bölgedeki elektromanyetik enerji yoğunluğu, \(\mathbf{S} = \mathbf{E} \times \mathbf{B}\) ise dışarı akan enerji akısı (<span class="de-term" data-tr="Poynting vektörü — elektromanyetik alanın birim zamanda birim alandan taşıdığı enerji akısı S = E × B.">Poynting-Vektor</span>)'dır. Denklem der ki: <em>"Bir kutunun içindeki enerji ne kadar azalıyorsa (\(-\partial_t u\)), duvarlardan dışarı tam o kadar enerji akıyor (\(\operatorname{div}\mathbf{S}\)) — enerji yoktan var olmaz, vardan yok olmaz!"</em></p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) Yol 1: Bileşen Bileşen Eksiksiz İspat (Sıfır Ön Bilgi)">
      <p>Çapraz çarpımın üç bileşenini yazalım: \(\mathbf{E} \times \mathbf{B} = \bigl(E_2 B_3 - E_3 B_2,\; E_3 B_1 - E_1 B_3,\; E_1 B_2 - E_2 B_1\bigr)^T\). Divergenzi çarpım kuralıyla tek tek açalım:</p>
      \[ \begin{aligned} \operatorname{div}(\mathbf{E} \times \mathbf{B}) &= \partial_1(E_2 B_3 - E_3 B_2) + \partial_2(E_3 B_1 - E_1 B_3) + \partial_3(E_1 B_2 - E_2 B_1) \\ &= (\partial_1 E_2)B_3 + E_2(\partial_1 B_3) - (\partial_1 E_3)B_2 - E_3(\partial_1 B_2) \\ &\quad + (\partial_2 E_3)B_1 + E_3(\partial_2 B_1) - (\partial_2 E_1)B_3 - E_1(\partial_2 B_3) \\ &\quad + (\partial_3 E_1)B_2 + E_1(\partial_3 B_2) - (\partial_3 E_2)B_1 - E_2(\partial_3 B_1). \end{aligned} \]
      <p>Şimdi \(B_1, B_2, B_3\) çarpanlı terimleri bir araya, \(E_1, E_2, E_3\) çarpanlı terimleri bir araya toplayalım:</p>
      \[ \begin{aligned} \operatorname{div}(\mathbf{E} \times \mathbf{B}) &= B_1(\partial_2 E_3 - \partial_3 E_2) + B_2(\partial_3 E_1 - \partial_1 E_3) + B_3(\partial_1 E_2 - \partial_2 E_1) \\ &\quad - E_1(\partial_2 B_3 - \partial_3 B_2) - E_2(\partial_3 B_1 - \partial_1 B_3) - E_3(\partial_1 B_2 - \partial_2 B_1) \\ &= \mathbf{B} \cdot \operatorname{rot}\mathbf{E} - \mathbf{E} \cdot \operatorname{rot}\mathbf{B}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 12 terimi \(B_k\) ve \(-E_k\) parantezlerine aldığımızda parantez içleri birebir \(\operatorname{rot}\mathbf{E}\) ve \(\operatorname{rot}\mathbf{B}\)'nin bileşenlerine dönüştü! (Bonus Levi-Civita 2 satırlık versiyonu: \(\sum_{i,j,k}\varepsilon_{ijk}\partial_i(E_j B_k) = \sum B_k(\varepsilon_{kij}\partial_i E_j) - \sum E_j(\varepsilon_{jik}\partial_i B_k) = \mathbf{B}\cdot\operatorname{rot}\mathbf{E} - \mathbf{E}\cdot\operatorname{rot}\mathbf{B}\), çünkü \(\varepsilon_{ijk} = +\varepsilon_{kij}\) ve \(\varepsilon_{ijk} = -\varepsilon_{jik}\)!)</div>
    </div>
    <div class="step-item" data-step-title="(b) Maxwell Denklemleriyle ∂_t u + div S = 0">
      <p>Verilen boyutsuz Maxwell denklemlerinden zaman türevlerini yalnız bırakalım:</p>
      \[ \partial_t \mathbf{B} = -\operatorname{rot}\mathbf{E}, \qquad \partial_t \mathbf{E} = +\operatorname{rot}\mathbf{B}. \]
      <p>\(|\mathbf{E}|^2 = \mathbf{E} \cdot \mathbf{E} = E_1^2 + E_2^2 + E_3^2\) olduğundan zincir kuralıyla zamana göre kısmi türevi bileşen bileşen alalım:</p>
      \[ \partial_t(|\mathbf{E}|^2) = \partial_t(E_1^2 + E_2^2 + E_3^2) = 2E_1\partial_t E_1 + 2E_2\partial_t E_2 + 2E_3\partial_t E_3 = 2\mathbf{E} \cdot \partial_t\mathbf{E}, \]
      <p>ve aynı biçimde \(\partial_t(|\mathbf{B}|^2) = 2\mathbf{B} \cdot \partial_t\mathbf{B}\)'dir. Dolayısıyla enerji yoğunluğu \(u = \frac{1}{2}(|\mathbf{E}|^2 + |\mathbf{B}|^2)\)'nun zaman türevi:</p>
      \[ \begin{aligned} \partial_t u &= \frac{1}{2}\bigl(2\mathbf{E} \cdot \partial_t\mathbf{E} + 2\mathbf{B} \cdot \partial_t\mathbf{B}\bigr) = \mathbf{E} \cdot \partial_t\mathbf{E} + \mathbf{B} \cdot \partial_t\mathbf{B} \\ &= \mathbf{E} \cdot (\operatorname{rot}\mathbf{B}) + \mathbf{B} \cdot (-\operatorname{rot}\mathbf{E}) = -\bigl(\mathbf{B}\cdot\operatorname{rot}\mathbf{E} - \mathbf{E}\cdot\operatorname{rot}\mathbf{B}\bigr). \end{aligned} \]
      <p>(a) şıkkına göre parantez içi tam olarak \(\operatorname{div}(\mathbf{E}\times\mathbf{B}) = \operatorname{div}\mathbf{S}\)'dir! O hâlde:</p>
      \[ \partial_t u = -\operatorname{div}\mathbf{S} \implies \partial_t u + \operatorname{div}\mathbf{S} = 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{2}\) katsayısı türevden gelen \(2\) ile tam sadeleşti ve Maxwell denklemlerindeki zıt işaretler (\(+/- \)) (a) şıkkındaki \(\mathbf{B}\cdot\operatorname{rot}\mathbf{E} - \mathbf{E}\cdot\operatorname{rot}\mathbf{B}\) farkını ters işaretiyle üretti!</div>
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 5 ==================== -->
<div class="aufgabe-card" id="auf-b5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe B 5 — Geometrie von Kurven (Einfach, Geschlossen, Regulär)</div>
    <span class="teil-badge teil-b">Teil B · KGÜ</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> Şu 4 eğri veriliyor: \(\gamma_1(t) = (\cos t, \sin t)^T\) (\(t \in [0, 2\pi]\)), \(\gamma_2(t) = (\cos 2t, \sin 2t)^T\) (\(t \in [0, 2\pi]\)), \(\gamma_3(t) = (t^2, t^3)^T\) (\(t \in [-1, 1]\)), \(\gamma_4(t) = (\cos t, \sin t, t)^T\) (\(t \in [0, 3\pi]\)). (a) Eğrileri çiziniz. (b) Hangileri <strong>einfach</strong> (basit), hangileri <strong>geschlossen</strong> (kapalı), hangileri <strong>regulär</strong> (düzenli)?</p>
    <p><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-labs-quiz','lab-huk-curves')">B 5 Eğrilerini Canlı SVG Lab'da İncele →</button></p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 720 185" width="720" height="185" role="img" aria-label="Aufgabe B5 dört eğrinin geometrik çizimleri: birim çember, çift tur çember, Neil parabolü (sivri uç), 3D helis">
      <!-- Panel 1: gamma_1 -->
      <rect x="8" y="8" width="168" height="168" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="92" y="26" text-anchor="middle" fill="var(--rwth-blue)" font-size="11.5" font-weight="800">γ₁: Birim Çember (1 tur)</text>
      <line x1="28" y1="98" x2="156" y2="98" stroke="var(--border)" />
      <line x1="92" y1="40" x2="92" y2="154" stroke="var(--border)" />
      <circle cx="92" cy="98" r="42" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <circle cx="134" cy="98" r="4" fill="var(--accent-green)" />
      <text x="92" y="167" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">Einfach ✓ Kapalı ✓ Reg ✓</text>

      <!-- Panel 2: gamma_2 -->
      <rect x="186" y="8" width="168" height="168" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="270" y="26" text-anchor="middle" fill="var(--accent-amber)" font-size="11.5" font-weight="800">γ₂: Çember (2 tam tur!)</text>
      <line x1="206" y1="98" x2="334" y2="98" stroke="var(--border)" />
      <line x1="270" y1="40" x2="270" y2="154" stroke="var(--border)" />
      <circle cx="270" cy="98" r="42" fill="none" stroke="var(--accent-amber)" stroke-width="2.6" />
      <circle cx="270" cy="98" r="36" fill="none" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="4,3" />
      <circle cx="312" cy="98" r="4.5" fill="var(--accent-red)" />
      <text x="270" y="167" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">Einfach ✗ Kapalı ✓ Reg ✓</text>

      <!-- Panel 3: gamma_3 -->
      <rect x="364" y="8" width="168" height="168" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="448" y="26" text-anchor="middle" fill="var(--accent-red)" font-size="11.5" font-weight="800">γ₃: (t², t³) Sivri Uç!</text>
      <line x1="382" y1="98" x2="516" y2="98" stroke="var(--border)" />
      <line x1="412" y1="40" x2="412" y2="154" stroke="var(--border)" />
      <path d="M 498 144 C 460 116, 432 100, 412 98 C 432 96, 460 80, 498 52" fill="none" stroke="var(--accent-red)" stroke-width="2.6" />
      <circle cx="412" cy="98" r="4.5" fill="var(--accent-red)" />
      <text x="438" y="114" fill="var(--accent-red)" font-size="9.5" font-weight="800">γ̇₃(0)=0</text>
      <text x="448" y="167" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">Einfach ✓ Kapalı ✗ Reg ✗</text>

      <!-- Panel 4: gamma_4 -->
      <rect x="542" y="8" width="170" height="168" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="627" y="26" text-anchor="middle" fill="var(--accent-cyan)" font-size="11.5" font-weight="800">γ₄: 3D Helis (1.5 tur)</text>
      <line x1="627" y1="40" x2="627" y2="154" stroke="var(--border)" stroke-dasharray="3,3" />
      <path d="M 664 142 C 664 128, 590 128, 590 114 C 590 100, 664 100, 664 86 C 664 72, 590 72, 590 58" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
      <circle cx="664" cy="142" r="3.8" fill="var(--accent-green)" />
      <circle cx="590" cy="58" r="3.8" fill="var(--rwth-blue)" />
      <text x="627" y="167" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">Einfach ✓ Kapalı ✗ Reg ✓</text>
    </svg>
    <div class="diagram-caption">Aufgabe B 5(a): Dört eğrinin şematik çizimleri. \(\gamma_3\)'te orijindeki sivri uç (<em>Spitze / Neilsche Parabel</em>) hız vektörünün sıfır olması (\(\dot{\gamma}_3(0) = \mathbf{0}\)) yüzünden oluşur!</div>
  </div>

  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr><th>Eğri</th><th>Einfach (Basit)?</th><th>Geschlossen (Kapalı)?</th><th>Regulär (Düzenli)?</th><th>Kesin Matematiksel Gerekçe</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>\(\gamma_1(t) = (\cos t, \sin t)^T\) \([0,2\pi]\)</td>
          <td>✓ <strong>Evet</strong></td>
          <td>✓ <strong>Evet</strong></td>
          <td>✓ <strong>Evet</strong></td>
          <td>\([0, 2\pi)\)'de birebir; \(\gamma_1(0) = \gamma_1(2\pi) = (1,0)^T\); \(|\dot{\gamma}_1(t)| = 1 \neq 0\).</td>
        </tr>
        <tr>
          <td>\(\gamma_2(t) = (\cos 2t, \sin 2t)^T\) \([0,2\pi]\)</td>
          <td>✗ <strong>Hayır</strong></td>
          <td>✓ <strong>Evet</strong></td>
          <td>✓ <strong>Evet</strong></td>
          <td>\(\gamma_2(0) = (1,0)^T = \gamma_2(\pi)\) (\(0 < \pi < 2\pi\), çemberi <strong>2 kez</strong> döner \(\implies\) basit değil!); \(\gamma_2(0)=\gamma_2(2\pi)\); zincir kuralıyla \(\dot{\gamma}_2(t) = (-2\sin 2t,\; 2\cos 2t)^T \implies |\dot{\gamma}_2(t)| = \sqrt{4\sin^2 2t + 4\cos^2 2t} = \sqrt{4} = 2 \neq 0\).</td>
        </tr>
        <tr>
          <td>\(\gamma_3(t) = (t^2, t^3)^T\) \([-1,1]\)</td>
          <td>✓ <strong>Evet</strong></td>
          <td>✗ <strong>Hayır</strong></td>
          <td>✗ <strong>Hayır</strong></td>
          <td>\(t \mapsto t^3\) kesin artan olduğundan \(\gamma_3(t_1)=\gamma_3(t_2) \implies t_1^3=t_2^3 \implies t_1=t_2\) (birebir!); \(\gamma_3(-1)=(1,-1)^T \neq (1,1)^T=\gamma_3(1)\); \(\dot{\gamma}_3(t)=(2t, 3t^2)^T \implies \dot{\gamma}_3(0)=(0,0)^T\)!</td>
        </tr>
        <tr>
          <td>\(\gamma_4(t) = (\cos t, \sin t, t)^T\) \([0,3\pi]\)</td>
          <td>✓ <strong>Evet</strong></td>
          <td>✗ <strong>Hayır</strong></td>
          <td>✓ <strong>Evet</strong></td>
          <td>3. bileşen \(z = t\) birebir olduğundan kendi kendini kesemez; \(\gamma_4(0)=(1,0,0)^T \neq (-1,0,3\pi)^T=\gamma_4(3\pi)\); \(\dot{\gamma}_4(t) = (-\sin t, \cos t, 1)^T \implies |\dot{\gamma}_4(t)| = \sqrt{\sin^2 t + \cos^2 t + 1^2} = \sqrt{2} \neq 0\).</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="trap-box">
    <div class="trap-title">B 5'in İki Büyük Klausur Tuzağı</div>
    <ul>
      <li><strong>\(\gamma_3(t) = (t^2, t^3)^T\) "\(C^\infty\)" ama "regulär" DEĞİL!</strong> Sonsuz kez türevlenebilir bir eğri, hızı bir noktada sıfır olursa (\(\dot{\gamma}_3(0) = \mathbf{0}\)) tam o noktada durup keskin bir <em>sivri uç</em> (cusp) yapabilir — bu yüzden düzenlilik tanımı \(\dot{\gamma}(t) \neq \mathbf{0}\) şartını zorunlu kılar!</li>
      <li><strong>\(\gamma_2\)'nin görüntüsü çember diye "einfach" sanma!</strong> Çizilen şekil (Spur) basit bir çember olsa da parametrizasyon \(t \in [0, 2\pi]\)'de iki tur attığı için <strong>einfach (doppelpunktfrei) değildir!</strong></li>
    </ul>
  </div>
</div>

<!-- ==================== AUFGABE B 6 ==================== -->
<div class="aufgabe-card" id="auf-b6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe B 6 — Kurven auf Kugeloberflächen \(S_r(\mathbf{0}) \subset \mathbb{R}^n\) (\(n \ge 2\))</div>
    <span class="teil-badge teil-b">Teil B · KGÜ</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\mathbf{x}, \mathbf{y} \in \mathbb{R}^n \setminus \{\mathbf{0}\}\), \(n \ge 2\) ve \(|\mathbf{x}| = |\mathbf{y}| = r\) olsun. \(\gamma(0) = \mathbf{x}\), \(\gamma(1) = \mathbf{y}\) ve tüm \(t \in [0, 1]\) için \(|\gamma(t)| = r\) sağlayan parçalı \(C^1\) bir \(\gamma : [0, 1] \to \mathbb{R}^n\) eğrisi olduğunu gösteriniz. Önce \(\mathbf{x} \neq -\mathbf{y}\) için \(\gamma(t) = r\frac{(1-t)\mathbf{x} + t\mathbf{y}}{|(1-t)\mathbf{x} + t\mathbf{y}|}\) eğrisini inceleyiniz, sonra \(\mathbf{x} = -\mathbf{y}\) durumunu çözünüz. <strong>Zusatzfrage:</strong> Eğri tamamen \(C^1\) seçilebilir mi?</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Durum 1 (x ≠ −y): Paydanın Asla Sıfır Olmadığını Kanıtla">
      <p>\(\mathbf{p}(t) := (1 - t)\mathbf{x} + t\mathbf{y}\) (\(t \in [0, 1]\)) doğru parçasının orijinden geçmediğini (\(\mathbf{p}(t) \neq \mathbf{0}\)) çelişkiyle ispatlayalım:</p>
      <p>Varsayalım bir \(t \in [0, 1]\) için \((1 - t)\mathbf{x} + t\mathbf{y} = \mathbf{0}\) olsun. \(t = 0\) olamaz (yoksa \(\mathbf{x} = \mathbf{0}\), çelişki) ve \(t = 1\) olamaz (yoksa \(\mathbf{y} = \mathbf{0}\), çelişki); dolayısıyla \(t \in (0, 1)\) ve \(1 - t > 0,\; t > 0\)'dır. Eşitliği düzenleyip iki tarafın normunu alalım (\(|\mathbf{x}| = |\mathbf{y}| = r > 0\)):</p>
      \[ \begin{aligned} (1 - t)\mathbf{x} &= -t\mathbf{y} \\ \implies (1 - t)|\mathbf{x}| &= |-t|\,|\mathbf{y}| = t|\mathbf{y}| \\ \implies (1 - t)r &= t r \quad (\text{her iki tarafı } r > 0 \text{ ile böl}) \\ \implies 1 - t &= t \implies 2t = 1 \implies t = \frac{1}{2}. \end{aligned} \]
      <p>\(t = \frac{1}{2}\) değerini yerine koyarsak \(\frac{1}{2}\mathbf{x} = -\frac{1}{2}\mathbf{y} \implies \mathbf{x} = -\mathbf{y}\) çıkar ki bu \(\mathbf{x} \neq -\mathbf{y}\) varsayımıyla <strong>çelişir!</strong></p>
      <p>Demek ki \(|\mathbf{p}(t)| > 0\) tüm \(t \in [0, 1]\) için geçerlidir! Karekök fonksiyonu \((0, \infty)\) üzerinde \(C^\infty\) olduğundan \(|\mathbf{p}(t)| = \sqrt{\mathbf{p}(t)\cdot\mathbf{p}(t)}\) ve dolayısıyla \(\gamma(t) = r\frac{\mathbf{p}(t)}{|\mathbf{p}(t)|}\) fonksiyonu \([0, 1]\)'de \(C^\infty\) (dolayısıyla \(C^1\)) olur ve:</p>
      \[ \gamma(0) = r\frac{\mathbf{x}}{|\mathbf{x}|} = r\frac{\mathbf{x}}{r} = \mathbf{x}, \qquad \gamma(1) = r\frac{\mathbf{y}}{|\mathbf{y}|} = \mathbf{y}, \qquad |\gamma(t)| = r\frac{|\mathbf{p}(t)|}{|\mathbf{p}(t)|} = r. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kiriş boyunca yürüyüp her noktayı merkeze göre \(r\) yarıçapına izdüşürdük; kiriş orijinden geçmediği sürece (yani iki nokta kutupsal zıt değilse) bu izdüşüm pürüzsüzdür!</div>
    </div>
    <div class="step-item" data-step-title="Durum 2 (x = −y, Antipodal Noktalar): Ara Durak z ⊥ x Seç!">
      <p>\(\mathbf{x} = -\mathbf{y}\) ise düz kiriş tam \(t = \frac{1}{2}\)'de orijinden geçer, o yüzden doğrudan kullanılamaz. Burada \(n \ge 2\) şartı hayat kurtarır! \(\mathbf{x}\)'e dik ve boyu \(r\) olan bir ara nokta \(\mathbf{z}\) kuralım:</p>
      <p>\(n \ge 2\) olduğundan standart baz vektörleri \(\hat{\mathbf{e}}_1, \dots, \hat{\mathbf{e}}_n\) arasında \(\mathbf{x}\)'e paralel <em>olmayan</em> en az bir \(\hat{\mathbf{e}}_k\) vardır. Gram–Schmidt dikleştirmesiyle:</p>
      \[ \begin{aligned} \mathbf{w} &:= \hat{\mathbf{e}}_k - \frac{\hat{\mathbf{e}}_k \cdot \mathbf{x}}{r^2}\,\mathbf{x} \neq \mathbf{0} \quad (\text{aksi hâlde } \hat{\mathbf{e}}_k \parallel \mathbf{x}\text{ olurdu, çelişki!}), \\ \mathbf{w} \cdot \mathbf{x} &= \hat{\mathbf{e}}_k \cdot \mathbf{x} - \frac{\hat{\mathbf{e}}_k \cdot \mathbf{x}}{r^2}\,(\underbrace{\mathbf{x}\cdot\mathbf{x}}_{=\,r^2}) = \hat{\mathbf{e}}_k \cdot \mathbf{x} - \hat{\mathbf{e}}_k \cdot \mathbf{x} = 0, \qquad \mathbf{z} := r\frac{\mathbf{w}}{|\mathbf{w}|}. \end{aligned} \]
      <p>Artık \(|\mathbf{z}| = r\) ve \(\mathbf{z} \perp \mathbf{x}\), dolayısıyla \(\mathbf{z} \neq -\mathbf{x}\) ve \(\mathbf{z} \neq \mathbf{x} = -\mathbf{y}\)'dir! Durum 1'den \(\gamma_1 : [0,1] \to S_r(\mathbf{0})\) (\(\mathbf{x} \to \mathbf{z}\)) ve \(\gamma_2 : [0,1] \to S_r(\mathbf{0})\) (\(\mathbf{z} \to -\mathbf{x}\)) eğrilerini kurup tek bir parçalı \(C^1\) eğride birleştiririz:</p>
      \[ \gamma(t) := \begin{cases} \gamma_1(2t), & t \in \left[0, \frac{1}{2}\right], \\ \gamma_2(2t - 1), & t \in \left[\frac{1}{2}, 1\right]. \end{cases} \]
      <p>(\(t = \frac{1}{2}\) noktasında \(\gamma_1(1) = \mathbf{z} = \gamma_2(0)\) sürekli yapışır!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Neden \(n \ge 2\) gerekliydi? Çünkü \(n = 1\)'de \(S_r(0) = \{-r, +r\}\) yalnızca iki kopuk noktadır ve birbirine bağlı değildir! \(n \ge 2\)'de ise her zaman bir ekvator ara noktası \(\mathbf{z} \perp \mathbf{x}\) bulunur.</div>
    </div>
    <div class="step-item" data-step-title="Zusatzfrage: Eğri Tamamen C¹ (Hatta C^∞) Seçilebilir mi? EVET!">
      <p>Durum 1 (\(\mathbf{x} \neq -\mathbf{y}\)) zaten \(C^\infty\)'tur. Antipodal durum \(\mathbf{x} = -\mathbf{y}\) için ise az önce bulduğumuz \(\mathbf{z} \perp \mathbf{x}\) (\(|\mathbf{z}| = r\)) vektörüyle <strong>büyük çember yayını</strong> (<span class="de-term" data-tr="Büyük çember yayı — küre üzerindeki iki noktayı en kısa yoldan birleştiren pürüzsüz çember yayı.">Großkreisbogen</span>) yazalım:</p>
      \[ \gamma(t) := \cos(\pi t)\,\mathbf{x} + \sin(\pi t)\,\mathbf{z}, \qquad t \in [0, 1]. \]
      <p>Tüm şartları kontrol edelim:</p>
      <ul>
        <li>\(\gamma \in C^\infty([0, 1]; \mathbb{R}^n)\) (sinüs ve kosinüs sonsuz kez türevlenebilir!).</li>
        <li>Uç noktalar: \(\gamma(0) = \cos(0)\mathbf{x} + \sin(0)\mathbf{z} = \mathbf{x}\), \(\gamma(1) = \cos(\pi)\mathbf{x} + \sin(\pi)\mathbf{z} = -\mathbf{x} = \mathbf{y}\).</li>
        <li>Küre üzerinde kalma (\(\mathbf{x} \cdot \mathbf{z} = 0\) ve \(|\mathbf{x}| = |\mathbf{z}| = r\)):
          \[ \begin{aligned} |\gamma(t)|^2 &= \gamma(t)\cdot\gamma(t) = \bigl(\cos(\pi t)\mathbf{x} + \sin(\pi t)\mathbf{z}\bigr)\cdot\bigl(\cos(\pi t)\mathbf{x} + \sin(\pi t)\mathbf{z}\bigr) \\ &= \cos^2(\pi t)|\mathbf{x}|^2 + 2\cos(\pi t)\sin(\pi t)\underbrace{(\mathbf{x}\cdot\mathbf{z})}_{=\,0} + \sin^2(\pi t)|\mathbf{z}|^2 \\ &= r^2\bigl(\cos^2(\pi t) + \sin^2(\pi t)\bigr) = r^2 \implies |\gamma(t)| = r! \end{aligned} \]</li>
        <li>Hız büyüklüğü (regulär kontrolü): \(\dot{\gamma}(t) = -\pi\sin(\pi t)\mathbf{x} + \pi\cos(\pi t)\mathbf{z} \implies |\dot{\gamma}(t)|^2 = \pi^2 r^2(\sin^2\pi t + \cos^2\pi t) = \pi^2 r^2 \implies |\dot{\gamma}(t)| = \pi r > 0\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki parçalı eklemede \(\mathbf{z}\)'de hız yönü kırılma riski olmadan, tek bir kosinüs–sinüs büyük çemberiyle her yerde \(C^\infty\) ve sabit hızlı (\(|\dot{\gamma}(t)| = \pi r\)) mükemmel eğriyi kurduk!</div>
    </div>
  </div>
</div>

<!-- 1-TO-1 PRACTICE FOR B4-B6 -->
<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik B3-2 — Eğri Sınıflandırması &amp; Büyük Çember (B 5 &amp; B 6 Benzeri)</div>
    <span class="badge purple">1'e 1 Uygulama • Blatt 3 Teil B KGÜ</span>
  </div>
  <p><strong>a)</strong> \(\gamma(t) = (t^3 - t,\; t^2)^T\), \(t \in [-2, 2]\) eğrisi <em>einfach</em>, <em>geschlossen</em> ve <em>regulär</em> midir? Kanıtlayınız.<br>
  <strong>b)</strong> \(\mathbb{R}^3\)'te \(\mathbf{x} = (0, 3, 0)^T\) ve \(\mathbf{y} = (0, -3, 0)^T\) noktalarını \(S_3(\mathbf{0})\) üzerinde birleştiren açık bir \(C^1\) eğri \(\gamma : [0, 1] \to \mathbb{R}^3\) yazınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">✓ Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a)'da \(t_1 = -1\) ve \(t_2 = 1\) değerlerini dene! Ayrıca \(\dot{\gamma}(t) = (3t^2 - 1,\; 2t)^T\) iki bileşen aynı anda sıfır olabilir mi bak.</div>
  <div class="hint-panel" data-hint-panel="2">(b)'de \(\mathbf{x} = -\mathbf{y}\) (antipodal, \(r = 3\)). \(\mathbf{x}\)'e dik ve boyu \(3\) olan basit bir vektör seç (ör. \(\mathbf{z} = (3, 0, 0)^T\)) ve B 6'daki \(\cos(\pi t)\mathbf{x} + \sin(\pi t)\mathbf{z}\) formülünü kullan!</div>
  <div class="hint-panel" data-hint-panel="3">(a): Einfach HAYIR (\(\gamma(-1) = \gamma(1) = (0, 1)^T\)), Geschlossen HAYIR, Regulär EVET! (b): \(\gamma(t) = (3\sin(\pi t),\; 3\cos(\pi t),\; 0)^T\).</div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>a)</strong> \(\gamma(-1) = (0, 1)^T = \gamma(1)\) olduğundan kendi kendini keser \(\implies\) <strong>einfach DEĞİL</strong> ✗. \(\gamma(-2) = (-6, 4)^T \neq (6, 4)^T = \gamma(2)\) \(\implies\) <strong>geschlossen DEĞİL</strong> ✗. Hız \(\dot{\gamma}(t) = (3t^2 - 1, 2t)^T\): ikinci bileşen yalnızca \(t = 0\)'da sıfırdır, ama \(t = 0\)'da birinci bileşen \(-1 \neq 0\) olduğundan \(\dot{\gamma}(t)\) asla \(\mathbf{0}\) olmaz \(\implies\) <strong>regulär EVET</strong> ✓!</p>
    <p><strong>b)</strong> \(\mathbf{z} = (3, 0, 0)^T \perp \mathbf{x}\) ve \(|\mathbf{z}| = 3\) seçeriz: \(\gamma(t) = \cos(\pi t)(0, 3, 0)^T + \sin(\pi t)(3, 0, 0)^T = (3\sin(\pi t),\; 3\cos(\pi t),\; 0)^T\), \(t \in [0, 1]\). Kontrol: \(|\gamma(t)|^2 = 9\sin^2(\pi t) + 9\cos^2(\pi t) = 9 \implies |\gamma(t)| = 3\), \(\gamma(0) = (0, 3, 0)^T\), \(\gamma(1) = (0, -3, 0)^T\), ve \(C^\infty\)!</p>
  </div>
</div>

<!-- BLATT 3 MINI QUIZZES -->
<div class="card">
  <div class="card-header">
    <div class="card-title">✓ Blatt 3 Hızlı Kontrol — Mini Quiz</div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="2">
    <div class="mq-q">1) Aufgabe B 5'teki \(\gamma_3(t) = (t^2, t^3)^T\), \(t \in [-1, 1]\) eğrisi için doğru kombinasyon hangisidir?</div>
    <button type="button" class="mq-opt" data-idx="0" data-correct="false">A) Einfach ✗, Geschlossen ✗, Regulär ✓</button>
    <button type="button" class="mq-opt" data-idx="1" data-correct="false">B) Einfach ✓, Geschlossen ✓, Regulär ✗</button>
    <button type="button" class="mq-opt" data-idx="2" data-correct="true">C) Einfach ✓, Geschlossen ✗, Regulär ✗</button>
    <button type="button" class="mq-opt" data-idx="3" data-correct="false">D) Einfach ✗, Geschlossen ✓, Regulär ✓</button>
    <div class="mq-fb" data-fb-correct="Tam isabet! t ↦ t³ birebir olduğundan γ₃ basittir (einfach ✓), uçlar (1,-1) ≠ (1,1) olduğundan kapalı değildir (✗) ve γ̇₃(0) = (0,0)^T olduğu için regulär değildir (✗)." data-fb-wrong="Tekrar kontrol et: t ↦ t³ kesin artan olduğu için γ₃ kendi kendini kesmez (einfach ✓), (-1) ve (+1) uçları farklıdır (geschlossen ✗), ve t=0'da türev (2t, 3t²) = (0,0) olduğu için regulär değildir (✗)!"></div>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q">2) Aufgabe A 9'un ana teoremi ne söyler?</div>
    <button type="button" class="mq-opt" data-idx="0" data-correct="false">A) Her merkezi alan \(\mathbf{F}(\mathbf{x}) = f(\mathbf{x})\hat{\mathbf{e}}_r\) otomatik olarak bir gradyan alanıdır.</button>
    <button type="button" class="mq-opt" data-idx="1" data-correct="true">B) Bir \(C^1\) merkezi alan \(\mathbf{F}(\mathbf{x}) = f(\mathbf{x})\hat{\mathbf{e}}_r\) (\(\mathbb{R}^3 \setminus \{\mathbf{0}\}\)) ancak ve ancak radyal simetrik (\(f(\mathbf{x}) = g(|\mathbf{x}|)\)) ise gradyan alanıdır.</button>
    <button type="button" class="mq-opt" data-idx="2" data-correct="false">C) \(\operatorname{rot}(f\hat{\mathbf{e}}_r) = f\,\nabla r\) olur.</button>
    <button type="button" class="mq-opt" data-idx="3" data-correct="false">D) \(\mathbf{a} \times \mathbf{b} = \mathbf{0}\) ise her zaman \(\mathbf{a} \perp \mathbf{b}\)'dir.</button>
    <div class="mq-fb" data-fb-correct="Doğru! Satz 1.10 (radyal simetrik ⇒ gradyan) ile Aufgabe A 9 (merkezi + gradyan ⇒ radyal simetrik) birleşince tam çift yönlü denklik elde edilir!" data-fb-wrong="Hatırlatma: Merkezi alan f(x)ê_r'nin büyüklüğü f(x) açıya bağlıysa rot(f ê_r) = ∇f × ê_r ≠ 0 çıkar ve gradyan alanı olamaz! Gradyan olması ⇔ f'nin yalnızca r = |x|'e bağlı (radyal simetrik) olmasıdır."></div>
  </div>
</div>
`;

/* ============================================================================
   HÖMA 3 — ÜBUNGSBLATT 4 (30.10.2026): TEIL A (A13–A16) + TEIL B KGÜ (B7–B9)
   Einfacher Zusammenhang, Löcher, Homotopie, Potentiale, Vektorpotential
   ============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b4'] = String.raw`
<div class="section-hero">
  <div class="section-header" style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
    <div>
      <div class="tag-row">
        <span class="hero-tag">Übungsblatt 4 • WiSe 2026/27 (30.10.2026)</span>
        <span class="teil-badge teil-a">Teil A · A13 – A16</span>
        <span class="teil-badge teil-b">Teil B KGÜ · B7 – B9</span>
      </div>
      <h1>Übungsblatt 4 — Basit Bağlantılılık, Homotopi, Potansiyel &amp; Vektör Potansiyeli</h1>
    </div>
    <button class="done-toggle" data-done="sec-huk-b4" type="button">☐ Blatt 4 Tamamlandı</button>
  </div>
  <p>RWTH Aachen HÖMA 3 4. alıştırma föyündeki <strong>7 görevin tamamı</strong> (4 Globalübung + 3 KGÜ): 2D/3D basit bağlantılılık testleri (\(\mathbb{S}^2\) ipucu dahil!), delik teoremi (A 14), kapalı eğri homotopileri (A 15, B 8), yıldız olmayan bölgelerde potansiyel inşası (A 16) ve Poincaré formülüyle tam vektör potansiyeli (B 9)!</p>
</div>

<div class="sub-jump" aria-label="Blatt 4 hızlı görev atlama çubuğu">
  <a href="#auf-a13">A 13 (Zusammenhang)</a>
  <a href="#auf-a14">A 14 (Löcher)</a>
  <a href="#auf-a15">A 15 (Homotopie)</a>
  <a href="#auf-a16">A 16 (Potential)</a>
  <a href="#auf-b7">B 7 (Zusammenhang)</a>
  <a href="#auf-b8">B 8 (Homotopie)</a>
  <a href="#auf-b9">B 9 (Vektorpot.)</a>
  <button type="button" class="btn-mini" onclick="goHukSec('sec-huk-labs-quiz','lab-huk-topology')">Canlı Topoloji &amp; Homotopi Lab</button>
</div>

<div class="callout">
  <div class="callout-title">Blatt 4 Resmî Föy İpucu (Hinweis — A 13 &amp; B 7'de Kullanılır!)</div>
  <p><em>"Sie dürfen annehmen, dass eine stetig differenzierbare Kurve \(\omega : [0, 1] \to \mathbb{S}^2\) nicht ganz \(\mathbb{S}^2\) überdecken kann."</em><br>
  <strong>Türkçesi &amp; Gücü:</strong> Birim küre yüzeyi \(\mathbb{S}^2 = \{\mathbf{x} \in \mathbb{R}^3 : |\mathbf{x}| = 1\}\) üzerindeki herhangi bir \(C^1\) eğri tüm küre yüzeyini kaplayamaz — yani eğrinin <strong>hiç dokunmadığı en az bir \(\mathbf{p}_0 \in \mathbb{S}^2\) noktası vardır!</strong> Küreden tek bir \(\mathbf{p}_0\) noktasını çıkardığında geriye kalan \(\mathbb{S}^2 \setminus \{\mathbf{p}_0\}\) yüzeyi, stereografik izdüşüm (veya büyük çemberler) aracılığıyla düz bir \(\mathbb{R}^2\) kâğıdı gibi antipodal \(-\mathbf{p}_0\) noktasına pürüzsüzce büzülebilir! İşte 3D'deki nokta/küre boşluklarının neden basit bağlantılılığı bozmadığının kesin ispat anahtarı budur!</p>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">Blatt 4 Sembol &amp; Topoloji Özeti</div>
    <span class="badge cyan">Sıfırdan Referans</span>
  </div>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Almanca Adı</th><th>Türkçe Anlamı</th><th>Formül / Kural</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\mathbb{S}^2\)</td><td>2-Sphäre (Einheitskugeloberfläche)</td><td>\(\mathbb{R}^3\)'te birim küre yüzeyi</td><td>\(\{\mathbf{x} \in \mathbb{R}^3 : |\mathbf{x}| = 1\}\)</td></tr>
        <tr><td>\(B_R(\mathbf{0}) / \overline{B_R(\mathbf{0})}\)</td><td>Offene / abgeschlossene Kugel</td><td>Açık (\(< R\)) / kapalı (\(\le R\)) top</td><td>\(\{|\mathbf{x}| < R\}\) / \(\{|\mathbf{x}| \le R\}\)</td></tr>
        <tr><td>\(H(s, t)\)</td><td>Homotopie geschlossener Kurven</td><td>\(\gamma_0\)'ı \(\gamma_1\)'e sürekli büken harita</td><td>\(H(0,t)=\gamma_0, H(1,t)=\gamma_1, H(s,0)=H(s,1)\)</td></tr>
        <tr><td>\(\mathbf{F}_{\text{vortex}}\)</td><td>Strudel- / Wirbelfeld (Bsp. 2.12 — delikli düzlemde girdap alanı: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) ama \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\))</td><td>Delik dedektörü (\(\operatorname{rot} = 0\), \(\oint = 2\pi\))</td><td>\(\frac{1}{x^2+y^2}(-y, x)^T\)</td></tr>
        <tr><td>\(\mathbf{A}(\mathbf{x})\)</td><td>Vektorpotential (Poincaré-Formel)</td><td>\(\operatorname{rot}\mathbf{A} = \mathbf{F}\) sağlayan alan</td><td>\(\int_0^1 \mathbf{F}(t\mathbf{x}) \times (t\mathbf{x})\,dt\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE A 13 ==================== -->
<div class="aufgabe-card" id="auf-a13">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe A 13 — Einfacher Zusammenhang in \(\mathbb{R}^2\) &amp; \(\mathbb{R}^3\)</div>
    <span class="teil-badge teil-a">Teil A · Globalübung</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> Aşağıdaki kümelerin <span class="de-term" data-tr="Basit bağlantılı — küme bağlantılı (tek parça) olacak ve içindeki her kapalı eğri küme dışına çıkmadan tek bir noktaya sürekli büzülebilecek.">einfach zusammenhängend</span> olup olmadığını inceleyiniz:<br>
    <strong>(a) \(\mathbb{R}^2\)'de:</strong> \(G_1 = \{1 < x^2 + y^2 < 9\} \setminus \{(x, 0) : x \le 0\}\) ve \(G_2 = \{x^2 + y^2 < 9\} \setminus \bigl(\{x^2 + y^2 \le 1\} \cup \{(x, 0) : 2 \le x \le 3\}\bigr)\).<br>
    <strong>(b) \(\mathbb{R}^3\)'te:</strong> \(H_1 = \mathbb{R}^3 \setminus \{(0, 0, z) : z \ge 0\}\), \(H_2 = \mathbb{R}^3 \setminus \{(x, y, 0) : x^2 + y^2 = 1\}\), \(H_3 = \{1 < x^2 + y^2 + z^2 < 9\}\).</p>
    <p><button type="button" class="btn-mini" onclick="goHukSec('sec-huk-labs-quiz','lab-huk-topology')">A 13 &amp; B 7 Bölgelerini Canlı Topoloji Lab'da Test Et →</button></p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 720 190" width="720" height="190" role="img" aria-label="Aufgabe A13 bölgeleri: G1 tam kesik halka (EVET), G2 yarım kesik halka (HAYIR), H3 3D küre kabuğu (EVET)">
      <!-- G1 -->
      <rect x="8" y="8" width="224" height="174" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="120" y="26" text-anchor="middle" fill="var(--accent-green)" font-size="12" font-weight="800">G₁: Tam Kesik Halka → EVET ✓</text>
      <circle cx="120" cy="100" r="56" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2" stroke-dasharray="4,3" />
      <circle cx="120" cy="100" r="22" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2" />
      <line x1="64" y1="100" x2="98" y2="100" stroke="var(--accent-red)" stroke-width="3.6" />
      <text x="80" y="92" text-anchor="middle" fill="var(--accent-red)" font-size="9.5" font-weight="800">kesik!</text>
      <text x="120" y="172" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">(r, φ) ∈ (1, 3) × (−π, π) dikdörtgen</text>

      <!-- G2 -->
      <rect x="248" y="8" width="224" height="174" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="360" y="26" text-anchor="middle" fill="var(--accent-red)" font-size="12" font-weight="800">G₂: Yarım Kesik Halka → HAYIR ✗</text>
      <circle cx="360" cy="100" r="56" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="4,3" />
      <circle cx="360" cy="100" r="20" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2" />
      <line x1="397" y1="100" x2="416" y2="100" stroke="var(--accent-red)" stroke-width="3.6" />
      <circle cx="360" cy="100" r="30" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" />
      <text x="360" y="172" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">r = 1.5 çemberi deliği sarar (∮ = 2π)</text>

      <!-- H3 -->
      <rect x="488" y="8" width="224" height="174" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="600" y="26" text-anchor="middle" fill="var(--accent-green)" font-size="12" font-weight="800">H₃: 3D Küre Kabuğu → EVET ✓</text>
      <circle cx="600" cy="100" r="56" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="4,3" />
      <circle cx="600" cy="100" r="22" fill="var(--surface)" stroke="var(--border)" stroke-width="1.8" />
      <ellipse cx="600" cy="100" rx="38" ry="14" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <circle cx="600" cy="62" r="4" fill="var(--accent-red)" />
      <text x="628" y="64" fill="var(--accent-red)" font-size="10" font-weight="800">p (kaçırılan)</text>
      <text x="600" y="172" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">2𝕊² \ {p} ≅ ℝ² büzülür!</text>
    </svg>
    <div class="diagram-caption">A 13 görsel özeti: \(G_1\)'de kesik iç delikten dış sınıra kadar uzandığı için delik "dışarı açılır"; \(G_2\)'de kesik \(r=2\)'de bittiği için iç delik hâlâ kapalı bir tuzak bırakır!</div>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) G₁ = Tam Kesik Halka (EVET ✓) ve G₂ = Yarım Kesik Halka (HAYIR ✗)">
      <ul>
        <li><strong>\(G_1\) → EVET (einfach zusammenhängend):</strong> Her \((x, y) \in G_1\) kutupsal koordinatlarla benzersiz biçimde \((r\cos\varphi, r\sin\varphi)\) olarak yazılır; burada \(r \in (1, 3)\) ve negatif \(x\)-ekseni kesildiği için \(\varphi \in (-\pi, \pi)\) olur! Böylece \(G_1\), açık dikdörtgen \((1, 3) \times (-\pi, \pi)\) ile difeomorfiktir (birebir ve pürüzsüz eşleşir). Herhangi bir kapalı eğri \(\gamma(t) = (r(t)\cos\varphi(t), r(t)\sin\varphi(t))^T\) doğrudan \((2, 0)^T\) noktasına şu açık homotopiyle büzülür:
          \[ H(s, t) = \Bigl(r_s(t)\cos\varphi_s(t),\; r_s(t)\sin\varphi_s(t)\Bigr)^T, \qquad r_s(t) := (1 - s)r(t) + 2s, \quad \varphi_s(t) := (1 - s)\varphi(t). \]
          <em>Koşul kontrolü:</em> \(H(0, t) = \gamma(t)\), \(H(1, t) = (2\cos 0, 2\sin 0)^T = (2, 0)^T\), \(H(s,0) = H(s,1)\). Ayrıca \(r(t) \in (1, 3)\) ve \(2 \in (1, 3)\) olduğundan konveks birleşim \(r_s(t) \in (1, 3)\); ve \(\varphi(t) \in (-\pi, \pi)\) olduğundan \((1 - s)\varphi(t) \in (-\pi, \pi)\). Dolayısıyla \(H(s, t) \in G_1\) tüm \((s, t) \in [0, 1]^2\) için sağlanır!</li>
        <li><strong>\(G_2\) → HAYIR (NICHT einfach zusammenhängend):</strong> Çıkarılan ışın parçası \(2 \le x \le 3\) yalnızca \(r = 2\)'ye kadar inip durur; iç delik \(\{r \le 1\}\) ile arasında \(1 < r < 2\) genişliğinde kesintisiz bir koridor kalır! Kapalı eğri \(\gamma(t) = \bigl(\frac{3}{2}\cos(2\pi t), \frac{3}{2}\sin(2\pi t)\bigr)^T\) (\(t \in [0, 1]\)) tamamen \(G_2\) içindedir (\(r = \frac{3}{2} \in (1, 2)\)). Girdap alanı \(\mathbf{F}(x, y) = \frac{1}{x^2+y^2}(-y, x)^T\), \(G_2\)'de \(C^1\) ve \(\operatorname{rot}\mathbf{F} = 0\) sağlar. İntegrali açıkça hesaplayalım (\(\dot{\gamma}(t) = 2\pi\bigl(-\frac{3}{2}\sin(2\pi t), \frac{3}{2}\cos(2\pi t)\bigr)^T\) ve \(x^2 + y^2 = \frac{9}{4}\)):
          \[ \begin{aligned} \oint_\gamma \mathbf{F}\cdot d\mathbf{x} &= \int_0^1 \frac{1}{9/4}\begin{pmatrix} -\frac{3}{2}\sin(2\pi t) \\ \frac{3}{2}\cos(2\pi t) \end{pmatrix} \cdot 2\pi\begin{pmatrix} -\frac{3}{2}\sin(2\pi t) \\ \frac{3}{2}\cos(2\pi t) \end{pmatrix} dt \\ &= \int_0^1 \frac{4}{9}\cdot 2\pi\cdot\frac{9}{4}\bigl(\sin^2(2\pi t) + \cos^2(2\pi t)\bigr)\,dt = \int_0^1 2\pi\,dt = 2\pi \neq 0! \end{aligned} \]
          Homotopi değişmezliği (Satz 2.22 — homotopi değişmezliği: \(\operatorname{Rot}\mathbf{F} = 0\) iken homotopik eğrilerde \(\int_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \int_{\gamma_1}\mathbf{F}\cdot d\mathbf{x}\)) gereği \(\gamma\) sabit noktaya büzülemez!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> "EVET" demek için açık büzülme / kutupsal dikdörtgen kurduk; "HAYIR" demek için ise kesin dedektörümüz olan girdap alanıyla \(\oint_\gamma \mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\) çelişkisini gösterdik!</div>
    </div>
    <div class="step-item" data-step-title="(b) H₁ (EVET ✓) ve H₂ (HAYIR ✗) — 3D'de Yarı Doğru vs Çember">
      <ul>
        <li><strong>\(H_1 = \mathbb{R}^3 \setminus \{(0, 0, z) : z \ge 0\}\) → EVET:</strong> \(H_1\), merkez noktası \(\mathbf{x}_0 = (0, 0, -1)^T\) olan bir <strong>Sterngebiet</strong>'tir (yıldız bölge)! Kontrol edelim: keyfi \(\mathbf{p} = (x, y, z)^T \in H_1\) için doğru parçası \(\mathbf{q}(s) = (1 - s)\mathbf{p} + s\mathbf{x}_0 = \bigl((1-s)x,\; (1-s)y,\; (1-s)z - s\bigr)^T\) (\(s \in [0, 1]\)):
          <ul>
            <li>Eğer \((x, y) \neq (0, 0)\) ise, \(s < 1\) için ilk iki bileşen sıfır olamaz; \(s = 1\)'de ise \(\mathbf{q}(1) = (0, 0, -1)^T \in H_1\).</li>
            <li>Eğer \((x, y) = (0, 0)\) ise, \(\mathbf{p} \in H_1 \implies z < 0\), dolayısıyla \((1 - s)z - s < 0\) tüm \(s \in [0, 1]\) için geçerlidir!</li>
          </ul>
          Her yıldız bölge basit bağlantılıdır!</li>
        <li><strong>\(H_2 = \mathbb{R}^3 \setminus \{(x, y, 0) : x^2 + y^2 = 1\}\) → HAYIR:</strong> Birim çember çıkarıldığı için, \(xz\)-düzleminde \((1, 0, 0)^T\) noktasını saran \(\gamma(t) = \bigl(1 + \frac{1}{2}\cos(2\pi t), 0, \frac{1}{2}\sin(2\pi t)\bigr)^T\) kapalı eğrisi eksik çembere zincir halkası gibi kenetlenir ve çemberi kesmeden tek noktaya büzülemez (ayrıntılı analitik kanıt <a href="#auf-a15">A 15(b)</a>'deki Biot–Savart alanı ile aynıdır!).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 3D'de 1-boyutlu bir ışın (\(\ge 0\)) ucundan dolanılabildiği için basit bağlantılılığı bozmaz, ama kapalı bir 1-boyutlu çember çıkarıldığında ona kenetlenen halkalar büzülemez!</div>
    </div>
    <div class="step-item" data-step-title="(b) H₃ = {1 &lt; x² + y² + z² &lt; 9} → EVET ✓ (𝕊² İpucuyla 2 Aşamalı Homotopi)">
      <p>2D'de halka basit bağlantılı değildir, ama 3D'de <strong>küre kabuğu basit bağlantılıdır!</strong> Keyfi bir \(C^1\) kapalı eğri \(\gamma : [0, 1] \to H_3\) alalım (\(1 < |\gamma(t)| < 3\)):</p>
      <ol>
        <li><strong>Aşama 1 (Radyal İzdüşüm → \(2\mathbb{S}^2\) küresi):</strong>
          \[ H_1(s, t) := \left((1 - s) + s\frac{2}{|\gamma(t)|}\right)\gamma(t), \qquad (s, t) \in [0, 1]^2. \]
          Önündeki skaler çarpan \((1 - s) + \frac{2s}{|\gamma(t)|} > 0\) pozitif olduğundan norm dışına aynen çıkar:
          \[ \bigl|H_1(s, t)\bigr| = \left((1 - s) + \frac{2s}{|\gamma(t)|}\right)|\gamma(t)| = (1 - s)|\gamma(t)| + 2s. \]
          Bu değer \(|\gamma(t)| \in (1, 3)\) ve \(2 \in (1, 3)\) sayılarının konveks birleşimi olduğundan daima \((1, 3)\) aralığında kalır! Uç değerler: \(H_1(0, t) = \gamma(t)\) ve \(H_1(1, t) = 2\frac{\gamma(t)}{|\gamma(t)|} =: \tilde{\gamma}(t) \in 2\mathbb{S}^2\).</li>
        <li><strong>Aşama 2 (\(\mathbb{S}^2\) İpucu → Sabit Nokta \(-\mathbf{p}\)):</strong> \(\omega(t) := \frac{1}{2}\tilde{\gamma}(t) \in \mathbb{S}^2\) bir \(C^1\) eğridir. Föy ipucu gereği \(\omega\)'nın hiç uğramadığı bir \(\mathbf{p}_0 \in \mathbb{S}^2\) noktası vardır \(\implies \mathbf{p} := 2\mathbf{p}_0 \in 2\mathbb{S}^2\) noktası \(\tilde{\gamma}\)'nın dışındadır! Yani tüm \(t \in [0, 1]\) için \(\tilde{\gamma}(t) \neq \mathbf{p} = -(-\mathbf{p})\). Tıpkı B 6 Durum 1'deki gibi \((1 - s)\tilde{\gamma}(t) + s(-\mathbf{p}) \neq \mathbf{0}\) olur ve
          \[ H_2(s, t) := 2\,\frac{(1 - s)\tilde{\gamma}(t) - s\mathbf{p}}{\bigl|(1 - s)\tilde{\gamma}(t) - s\mathbf{p}\bigr|} \in 2\mathbb{S}^2 \subset H_3 \]
          homotopisi \(|H_2(s, t)| = 2 \in (1, 3)\) koşulunu koruyarak \(\tilde{\gamma}\)'yı (\(H_2(0, t) = 2\frac{\tilde{\gamma}(t)}{2} = \tilde{\gamma}(t)\)) sabit \(-\mathbf{p}\) noktasına (\(H_2(1, t) = 2\frac{-\mathbf{p}}{2} = -\mathbf{p}\)) büzerek kapatır!</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki aşamalı homotopi (\(H_1\) ardından \(H_2\)) tamamen \(H_3\) içinde kalarak her kapalı \(C^1\) eğriyi tek noktaya büzmüş oldu — sınavda 3D küresel delik sorulursa bu 2 aşamalı kalıp tam puan garantisidir!</div>
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 14 ==================== -->
<div class="aufgabe-card" id="auf-a14">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe A 14 — Einfacher Zusammenhang und Löcher in \(\mathbb{R}^2\)</div>
    <span class="teil-badge teil-a">Teil A · Globalübung</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\Omega \subset \mathbb{R}^2\) bir bölge olsun ve tümleyeni \(K = \mathbb{R}^2 \setminus \Omega = \bigcup_{j=1}^n \overline{K_j}\), kapanışları ikişer ikişer ayrık (\(\overline{K_j} \cap \overline{K_i} = \emptyset,\; i \neq j\)) sonlu sayıda \(K_j\) bölgesinin kapanışlarının birleşimi olsun.<br>
    <strong>(a)</strong> Gösteriniz: \(\Omega\) einfach zusammenhängend \(\implies K_j\) her \(j = 1, \dots, n\) için sınırsızdır (unbeschränkt).<br>
    <strong>(b)</strong> \(\Omega_1 = \mathbb{R}^2 \setminus \overline{B_1(\mathbf{0})}\) ve \(\Omega_2 = \mathbb{R}^2 \setminus \bigl(\overline{B_1(\mathbf{0})} \cup \{(x, y) : x \ge 1\}\bigr)\) bölgelerini inceleyiniz.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) Çelişkiyle İspat: Sınırlı Bir Delik Varsa Onu Saran Döngü ∮ = 2π Verir!">
      <p><strong>Olmayana ergi (Widerspruchsbeweis):</strong> Varsayalım \(\Omega\) basit bağlantılı olsun ama bir \(j_0 \in \{1, \dots, n\}\) için \(K_{j_0}\) <strong>sınırlı</strong> (beschränkt) olsun.</p>
      <ol>
        <li>\(K_{j_0}\) sınırlı olduğundan kapanışı \(\overline{K_{j_0}}\) hem kapalı hem sınırlı, yani <strong>kompakttır</strong>.</li>
        <li>Diğer tüm \(\overline{K_j}\) (\(j \neq j_0\)) kümeleri kapalı ve \(\overline{K_{j_0}}\) ile ayrık olduğundan, sonlu birleşim \(A := \bigcup_{j \neq j_0} \overline{K_j}\) de kapalı ve \(\overline{K_{j_0}} \cap A = \emptyset\)'dir. Kompakt bir küme ile ayrık bir kapalı küme arasındaki mesafe kesin pozitiftir:
          \[ \delta := \operatorname{dist}\bigl(\overline{K_{j_0}},\, A\bigr) > 0 \qquad (\text{eğer } n = 1 \text{ ise keyfi } \delta = 1 > 0 \text{ seçilir}). \]</li>
        <li>\(K_{j_0}\) bir bölge (açık ve boş olmayan) olduğundan içinden bir \(\mathbf{p} = (p_1, p_2)^T \in K_{j_0}\) noktası ve tamamen \(K_{j_0}\) içinde kalan küçük bir disk \(\overline{B_\varepsilon(\mathbf{p})} \subset K_{j_0}\) seçelim.</li>
        <li>\(\overline{K_{j_0}}\) kompakt olduğu için kenar uzunluğu \(\delta/4\)'ten küçük sonlu sayıda kapalı karelik bir ızgarayla \(\overline{K_{j_0}}\)'ı tamamen örtebiliriz; bu sonlu kareler birleşiminin dış sınırı, tamamen \(\Omega\) içinde kalan (çünkü \(A\)'ya en fazla \(\delta/2 < \delta\) kadar yaklaşır!) ve \(\overline{K_{j_0}}\)'ı pozitif (CCW) yönde saran parçalı \(C^1\) kapalı bir \(\gamma \subset \Omega\) eğrisidir!</li>
        <li>Şimdi \(\mathbf{p}\) merkezli girdap alanını kuralım:
          \[ \mathbf{F}_{\mathbf{p}}(x, y) := \frac{1}{(x - p_1)^2 + (y - p_2)^2}\begin{pmatrix} -(y - p_2) \\ x - p_1 \end{pmatrix}. \]
          \(\mathbf{p} \notin \Omega\) olduğundan \(\mathbf{F}_{\mathbf{p}} \in C^1(\Omega; \mathbb{R}^2)\) ve \(\operatorname{rot}\mathbf{F}_{\mathbf{p}} = 0\)'dır. \(\gamma\) ile küçük \(C_\varepsilon(\mathbf{p}) = \partial B_\varepsilon(\mathbf{p})\) çemberi arasındaki \(D\) bölgesinde \(\mathbf{p} \notin D\) olduğundan 2D Stokes (Satz 4.3 — düzlemde Stokes teoremi: \(\iint_D \operatorname{rot}\mathbf{F}\,dx\,dy = \oint_{\partial D} \mathbf{F}\cdot d\mathbf{x}\), halka yönlendirmesi: dış CCW + iç CW) uygulanır:
          \[ 0 = \int_D \operatorname{rot}\mathbf{F}_{\mathbf{p}}\,dx\,dy = \oint_\gamma \mathbf{F}_{\mathbf{p}}\cdot d\mathbf{x} - \oint_{C_\varepsilon(\mathbf{p})} \mathbf{F}_{\mathbf{p}}\cdot d\mathbf{x} \implies \oint_\gamma \mathbf{F}_{\mathbf{p}}\cdot d\mathbf{x} = \oint_{C_\varepsilon(\mathbf{p})} \mathbf{F}_{\mathbf{p}}\cdot d\mathbf{x} = 2\pi \neq 0! \]</li>
        <li>Oysa \(\Omega\) basit bağlantılı varsayıldığından \(\gamma \subset \Omega\) sıfıra homotopik olmalı, Satz 2.22 (Homotopieinvarianz) gereği \(\oint_\gamma \mathbf{F}_{\mathbf{p}}\cdot d\mathbf{x} = 0\) çıkmalıydı — <strong>ÇELİŞKİ!</strong> Dolayısıyla her \(K_j\) sınırsız olmak zorundadır!</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınırlılık, deliği diğer tüm deliklerden ayırıp etrafından tam tur dönen bir kapalı eğri \(\gamma \subset \Omega\) çizmemizi sağladı; \(\mathbf{p}\) merkezli girdap alanı da \(2\pi \neq 0\) vererek basit bağlantılılığı yıktı!</div>
    </div>
    <div class="step-item" data-step-title="(b) Ω₁ (HAYIR ✗) ve Ω₂ (EVET ✓) Uygulaması">
      <ul>
        <li><strong>\(\Omega_1 = \mathbb{R}^2 \setminus \overline{B_1(\mathbf{0})}\) → HAYIR ✗:</strong> Tümleyen \(K = \overline{K_1} = \overline{B_1(\mathbf{0})}\) sınırlıdır (\(|\mathbf{x}| \le 1\)). (a) şıkkının karşıt tersi (Kontraposition) gereği \(\Omega_1\) <strong>einfach zusammenhängend DEĞİLDİR!</strong></li>
        <li><strong>\(\Omega_2 = \mathbb{R}^2 \setminus \bigl(\overline{B_1(\mathbf{0})} \cup \{(x, y) : x \ge 1\}\bigr)\) → EVET ✓:</strong> Burada birim disk sağ yarı-düzlem \(\{x \ge 1\}\) ile birleşip sonsuza bağlandığı için tek bir sınırsız tümleyen oluşturur! Kesin kanıt (2 aşamalı kutupsal büzülme): Her \((x, y) \in \Omega_2\) noktası \(r = \sqrt{x^2+y^2} > 1\) ve \(x = r\cos\varphi < 1 \iff \cos\varphi < \frac{1}{r}\) sağlar. Açıyı \(\varphi \in (0, 2\pi)\) seçersek her sabit \(r > 1\) için geçerli açı aralığı
          \[ \varphi \in \bigl(\arccos(1/r),\; 2\pi - \arccos(1/r)\bigr) \]
          şeklinde \(\pi\) etrafında simetrik tek bir açık aralıktır! O hâlde herhangi bir kapalı eğri \(\gamma(t) = (r(t)\cos\varphi(t), r(t)\sin\varphi(t))^T \subset \Omega_2\) iki güvenli aşamada sabit \((-2, 0)^T \in \Omega_2\) noktasına çekilir:
          \[ \begin{aligned} H_1(s, t) &= \Bigl(r(t)\cos\bigl((1 - s)\varphi(t) + s\pi\bigr),\; r(t)\sin\bigl((1 - s)\varphi(t) + s\pi\bigr)\Bigr)^T \quad (s \in [0, 1]), \\ H_2(s, t) &= \Bigl(-\bigl((1 - s)r(t) + 2s\bigr),\; 0\Bigr)^T \quad (s \in [0, 1]). \end{aligned} \]
          <em>Neden her iki aşama da kesinlikle \(\Omega_2\) içinde kalır?</em>
          <ul>
            <li><strong>Aşama 1 (\(H_1\)):</strong> Yarıçap \(r(t) > 1\) sabit kalır; açı \(\varphi_s(t) = (1 - s)\varphi(t) + s\pi\), \(\varphi(t)\) ile \(\pi\) arasındadır. \(\cos\) fonksiyonu \((0, \pi]\) üzerinde azalan, \([\pi, 2\pi)\) üzerinde artan olup \(\pi\)'de minimum \(-1\) aldığından \(\cos\varphi_s(t) \le \cos\varphi(t) < \frac{1}{r(t)} \implies x = r(t)\cos\varphi_s(t) < 1\)! Yani \(H_1(s, t) \in \Omega_2\) ve \(H_1(1, t) = (-r(t), 0)^T\) olur.</li>
            <li><strong>Aşama 2 (\(H_2\)):</strong> Tüm eğri negatif \(x\)-ekseni üzerindedir; \(r_s(t) = (1-s)r(t) + 2s > 1\) olduğundan \(x = -r_s(t) < -1 < 1\) ve \(|H_2(s,t)| = r_s(t) > 1\), yani \(H_2(s, t) \in \Omega_2\) ve \(H_2(1, t) = (-2, 0)^T\) olur!</li>
          </ul>
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> (a) yalnızca tek yönlü bir gereklilik verdiğinden, \(\Omega_2\)'nin basit bağlantılı olduğunu iddia etmek yetmez; açık homotopi \(H(s,t)\) ile \(\Omega_2\)'de her döngünün büzüldüğünü tam ispatladık!</div>
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 15 ==================== -->
<div class="aufgabe-card" id="auf-a15">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe A 15 — Homotopie geschlossener Kurven (\(\theta = 2\pi t,\; t \in [0, 1]\))</div>
    <span class="teil-badge teil-a">Teil A · Globalübung</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\gamma_0\) ve \(\gamma_1\) eğrilerinin ilgili \(\Omega_i\) bölgesinde homotopik olup olmadığına karar veriniz; homotopikse açık bir homotopi \(H(s, t)\) yazınız:<br>
    (a) \(\Omega_1 = \mathbb{R}^2 \setminus \{(0,0), (3,0)\}\): \(\gamma_0(t) = (2\cos\theta, \sin\theta)^T\), \(\gamma_1(t) = (3 + \cos\theta, \sin\theta)^T\).<br>
    (b) \(\Omega_2 = \mathbb{R}^3 \setminus \{(x,y,0) : x^2+y^2=1\}\): \(\gamma_0(t) = (1 + \frac{1}{4}\cos\theta, 0, \frac{1}{4}\sin\theta)^T\), \(\gamma_1(t) = (\frac{1}{2}\cos\theta, \frac{1}{2}\sin\theta, 2)^T\).<br>
    (c) \(\Omega_3 = \mathbb{R}^3 \setminus \{(0,0,z) : z \ge 0\}\): \(\gamma_0(t) = (\cos\theta, \sin\theta, 1)^T\), \(\gamma_1(t) = (\cos\theta, \sin\theta, -1)^T\).</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) Ω₁ = ℝ² \ {(0,0), (3,0)} → HOMOTOPİK DEĞİL ✗">
      <p>\(\gamma_0\) elipsi yalnızca \((0,0)\)'ı sarar (çünkü \(x = 2\cos\theta \in [-2, 2]\), \((3,0)\)'a değmez); \(\gamma_1\) çemberi ise yalnızca \((3,0)\)'ı sarar (çünkü \(x = 3 + \cos\theta \in [2, 4]\), \((0,0)\)'ı dışarıda bırakır).</p>
      <p><strong>Kanıt:</strong> Orijin merkezli girdap alanını alalım: \(\mathbf{F}(x, y) = \frac{1}{x^2+y^2}(-y, x)^T\). \(\mathbf{F} \in C^1(\Omega_1)\) ve \(\operatorname{rot}\mathbf{F} = 0\)'dır.</p>
      <ul>
        <li><strong>\(\gamma_0\) üzerinde:</strong> \(H_0(s, t) = \bigl((2 - s)\cos\theta,\; \sin\theta\bigr)^T\) homotopisinde \(s \in [0, 1] \implies 2 - s \in [1, 2]\) olduğundan:
          \[ x^2 + y^2 = (2 - s)^2\cos^2\theta + \sin^2\theta \ge 1\cdot\cos^2\theta + \sin^2\theta = 1 > 0 \]
          ve \(x = (2 - s)\cos\theta \le 2 < 3\) (dolayısıyla ne \((0,0)\)'a ne de \((3,0)\)'a değmez!). Böylece \(\gamma_0\), \(\Omega_1\) içinde birim çembere bükülür \(\implies \oint_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \oint_{S^1}\mathbf{F}\cdot d\mathbf{x} = 2\pi\).</li>
        <li><strong>\(\gamma_1\) üzerinde:</strong> \(\gamma_1\)'in tamamı basit bağlantılı sağ yarı-düzlem \(\{x > 0\}\) içindedir; burada \(\varphi(x, y) := \arctan(y/x)\) global potansiyeldir. Zincir kuralıyla kontrol:
          \[ \begin{aligned} \partial_x\bigl(\arctan(y/x)\bigr) &= \frac{1}{1 + (y/x)^2}\cdot\left(-\frac{y}{x^2}\right) = \frac{x^2}{x^2 + y^2}\cdot\left(-\frac{y}{x^2}\right) = \frac{-y}{x^2 + y^2} = F_1, \\ \partial_y\bigl(\arctan(y/x)\bigr) &= \frac{1}{1 + (y/x)^2}\cdot\frac{1}{x} = \frac{x^2}{x^2 + y^2}\cdot\frac{1}{x} = \frac{x}{x^2 + y^2} = F_2. \end{aligned} \]
          Dolayısıyla kapalı \(\gamma_1\) boyunca \(\oint_{\gamma_1}\mathbf{F}\cdot d\mathbf{x} = \varphi(\gamma_1(1)) - \varphi(\gamma_1(0)) = 0\).</li>
      </ul>
      <p>\(2\pi \neq 0\) olduğundan Satz 2.22 (Homotopieinvarianz) gereği \(\gamma_0\) ve \(\gamma_1\), \(\Omega_1\)'de <strong>homotopik değildir!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki delikten birinin etrafına koyduğumuz girdap alanı, \(\gamma_0\) için \(2\pi\), \(\gamma_1\) için \(0\) ölçtü — iki farklı integral değeri homotopiyi anında imkânsız kılar!</div>
    </div>
    <div class="step-item" data-step-title="(b) Ω₂ = ℝ³ \ {birim çember} → HOMOTOPİK DEĞİL ✗">
      <p><strong>Geometrik durum:</strong> \(\gamma_1\) çemberi \(z = 2\) yüksekliğinde, tamamen konveks (basit bağlantılı) \(\{z > 0\} \subset \Omega_2\) yarı-uzayında durur \(\implies \gamma_1\), \((0, 0, 2)^T\) noktasına büzülebilir (sıfıra homotopik). Oysa \(\gamma_0\), \(xz\)-düzleminde \((1, 0, 0)^T\) merkezli \(\frac{1}{4}\) yarıçaplı dik bir çemberdir ve çıkarılan birim çemberin içinden bir zincir halkası gibi geçer!</p>
      <p><strong>Analitik kanıt (Biot–Savart / Ampère alanı):</strong> Birim çember \(\Gamma = \{(x,y,0) : x^2+y^2=1\}\) boyunca akan birim akımın manyetik alanı (Biot–Savart kanunu):</p>
      \[ \mathbf{B}(\mathbf{x}) := \frac{1}{4\pi}\oint_\Gamma \frac{d\mathbf{\ell} \times (\mathbf{x} - \mathbf{y})}{|\mathbf{x} - \mathbf{y}|^3} \]
      <p>\(\Omega_2 = \mathbb{R}^3 \setminus \Gamma\) üzerinde \(C^\infty\) ve rotasyonsuzdur (\(\operatorname{rot}\mathbf{B} = \mathbf{0}\) in \(\Omega_2\)). Ampère yasası (veya sarım sayısı / Gauß bağlama integrali) gereği \(\Gamma\) telini 1 kez saran \(\gamma_0\) üzerinde \(\oint_{\gamma_0}\mathbf{B}\cdot d\mathbf{x} = 1 \neq 0\), oysa sıfıra homotopik \(\gamma_1\) üzerinde \(\oint_{\gamma_1}\mathbf{B}\cdot d\mathbf{x} = 0\)'dır! Dolayısıyla Satz 2.22 (homotopi değişmezliği: \(\operatorname{Rot}\mathbf{F} = 0\) iken homotopik eğrilerde \(\int_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \int_{\gamma_1}\mathbf{F}\cdot d\mathbf{x}\)) gereği \(\gamma_0\) ve \(\gamma_1\) <strong>homotopik değildir!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 3D'de bir tel (çember) etrafındaki manyetik alan, tıpkı 2D'deki nokta girdap alanı gibi mükemmel bir topolojik bağlama (linking) dedektörüdür!</div>
    </div>
    <div class="step-item" data-step-title="(c) Ω₃ = ℝ³ \ {z ≥ 0 yarı ekseni} → HOMOTOPİK ✓">
      <p>\(\gamma_0\) (\(z = +1\)'de birim çember) ile \(\gamma_1\) (\(z = -1\)'de birim çember) arasında doğrudan düşey öteleme homotopisi yazalım:</p>
      \[ H(s, t) := \begin{pmatrix} \cos(2\pi t) \\ \sin(2\pi t) \\ 1 - 2s \end{pmatrix}, \qquad (s, t) \in [0, 1] \times [0, 1]. \]
      <p><strong>4 Koşulun Tam Kontrolü:</strong></p>
      <ol>
        <li>\(H(0, t) = (\cos 2\pi t, \sin 2\pi t, 1)^T = \gamma_0(t)\) ✓</li>
        <li>\(H(1, t) = (\cos 2\pi t, \sin 2\pi t, -1)^T = \gamma_1(t)\) ✓</li>
        <li>Kapalılık: \(H(s, 0) = (1, 0, 1 - 2s)^T = H(s, 1)\) her \(s \in [0, 1]\) için ✓</li>
        <li>\(\Omega_3\) içinde kalma: \(x^2 + y^2 = \cos^2(2\pi t) + \sin^2(2\pi t) = 1 \neq 0\) olduğundan \(H(s, t)\) hiçbir zaman \(z\)-eksenine (\((0, 0, z)\)) değmez \(\implies H(s, t) \in \Omega_3\) ✓!</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çemberin yarıçapı boyunca sabit \(1\) kaldığı için, çember çıkarılan \(z\)-ekseninin etrafından aşağıya kayarken eksene hiç dokunmaz! (Hatta \(z = -1\)'e indikten sonra artık \(z\)-ekseni kesintisi bittiği için sıfıra bile büzülebilir!)</div>
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 16 ==================== -->
<div class="aufgabe-card" id="auf-a16">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe A 16 — Potentiale auf nicht sternförmigen Gebieten (Homotopieinvarianz + Lemma 2.13 — açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\))</div>
    <span class="teil-badge teil-a">Teil A · Globalübung</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\mathbf{0} \in \Omega \subset \mathbb{R}^3\) basit bağlantılı bir bölge ve \(\mathbf{F} \in C^1(\Omega; \mathbb{R}^3)\) rotasyonsuz (\(\operatorname{rot}\mathbf{F} = \mathbf{0}\)) olsun. Her \(\mathbf{x} \in \Omega\) için \(\gamma_{\mathbf{x}} : [0, 1] \to \Omega\), \(\gamma_{\mathbf{x}}(0) = \mathbf{0}\) ve \(\gamma_{\mathbf{x}}(1) = \mathbf{x}\) olan düzenli bir eğri olsun. Homotopieinvarianz ve Skript Lemma 2.13 (açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)) kullanarak</p>
    \[ \mathbf{F}(\mathbf{x}) = \nabla \int_0^1 \mathbf{F}(\gamma_{\mathbf{x}}(t)) \cdot \dot{\gamma}_{\mathbf{x}}(t)\,dt \]
    <p>olduğunu gösteriniz. Bu inşa neden \(\Omega = \mathbb{R}^2 \setminus \{(0, 1)\}\) için geçersizdir (hinfällig)?</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Φ(x) Fonksiyonunun İyi Tanımlılığı (Wegunabhängigkeit)">
      <p>\(\Phi(\mathbf{x}) := \int_{\gamma_{\mathbf{x}}} \mathbf{F} \cdot d\mathbf{x} = \int_0^1 \mathbf{F}(\gamma_{\mathbf{x}}(t))\cdot\dot{\gamma}_{\mathbf{x}}(t)\,dt\) yazalım. Önce bunun seçilen \(\gamma_{\mathbf{x}}\) yoluna bağlı olmadığını (iyi tanımlı olduğunu) göstermeliyiz!</p>
      <p>\(\mathbf{0}\)'dan \(\mathbf{x}\)'e giden iki farklı yol \(\gamma_{\mathbf{x}}\) ve \(\tilde{\gamma}_{\mathbf{x}}\) alalım. \(\Gamma := \gamma_{\mathbf{x}} \oplus (-\tilde{\gamma}_{\mathbf{x}})\) (\(\gamma_{\mathbf{x}}\) ile gidip \(\tilde{\gamma}_{\mathbf{x}}\) ile geri dönen) eğrisi \(\Omega\) içinde kapalı bir eğridir. \(\Omega\) <strong>einfach zusammenhängend</strong> olduğundan \(\Gamma\), \(\Omega\) içinde sabit \(\mathbf{0}\) eğrisine homotopiktir. \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) olduğundan <strong>Homotopieinvarianz</strong> (Satz 2.22 — homotopi değişmezliği: \(\operatorname{Rot}\mathbf{F} = 0\) iken homotopik eğrilerde \(\int_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \int_{\gamma_1}\mathbf{F}\cdot d\mathbf{x}\)) gereği:</p>
      \[ 0 = \oint_\Gamma \mathbf{F}\cdot d\mathbf{x} = \int_{\gamma_{\mathbf{x}}} \mathbf{F}\cdot d\mathbf{x} - \int_{\tilde{\gamma}_{\mathbf{x}}} \mathbf{F}\cdot d\mathbf{x} \implies \int_{\gamma_{\mathbf{x}}} \mathbf{F}\cdot d\mathbf{x} = \int_{\tilde{\gamma}_{\mathbf{x}}} \mathbf{F}\cdot d\mathbf{x}. \]
      <p>Dolayısıyla \(\Phi : \Omega \to \mathbb{R}\) yoldan tamamen bağımsız, iyi tanımlı bir fonksiyondur!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\Phi(\mathbf{x})\)'in gradyanını alabilmek için önce onun gerçekten tek değerli bir fonksiyon olduğunu kanıtlamamız şarttı; bunu da tam olarak basit bağlantılılık + Homotopieinvarianz verdi.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: ∇Φ(x₀) = F(x₀) İspatı (Yerel Top B_ε(x₀) &amp; Lemma 2.13 — Poincaré potansiyel formülleri: φ(x) = ∫₀¹ F(tx)·x dt ve A(x) = ∫₀¹ t F(tx)×x dt)">
      <p>Keyfi bir \(\mathbf{x}_0 \in \Omega\) noktasını sabitleyelim. \(\Omega\) açık bir küme olduğundan, \(\mathbf{x}_0\) merkezli öyle bir küçük açık top \(B_\varepsilon(\mathbf{x}_0) \subset \Omega\) vardır.</p>
      <p>Şimdi bu top üzerindeki \(\mathbf{x} \in B_\varepsilon(\mathbf{x}_0)\) noktası için \(\mathbf{0}\)'dan \(\mathbf{x}\)'e giden özel bir yol seçelim: önce \(\gamma_{\mathbf{x}_0}\) ile \(\mathbf{0} \to \mathbf{x}_0\) git, ardından topun içindeki düz doğru parçası \(\sigma(t) := \mathbf{x}_0 + t(\mathbf{x} - \mathbf{x}_0)\) (\(t \in [0, 1]\), \(\dot{\sigma}(t) = \mathbf{x} - \mathbf{x}_0\)) ile \(\mathbf{x}_0 \to \mathbf{x}\) git! Adım 1'deki yol bağımsızlığı sayesinde:</p>
      \[ \Phi(\mathbf{x}) = \underbrace{\int_{\gamma_{\mathbf{x}_0}} \mathbf{F}\cdot d\mathbf{x}}_{\Phi(\mathbf{x}_0) \;=\; \operatorname{const}} + \underbrace{\int_0^1 \mathbf{F}\bigl(\mathbf{x}_0 + t(\mathbf{x} - \mathbf{x}_0)\bigr) \cdot (\mathbf{x} - \mathbf{x}_0)\,dt}_{=:\,\psi(\mathbf{x})}. \]
      <p>İkinci terim \(\psi(\mathbf{x})\), top \(B_\varepsilon(\mathbf{x}_0)\) üzerindeki <strong>Skript Lemma 2.13 (Poincaré formülü)</strong> potansiyelinin ta kendisidir (yalnızca merkez \(\mathbf{0}\) yerine \(\mathbf{x}_0\)'a ötelenmiştir)! Lemma 2.13 gereği \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) olduğundan tüm \(\mathbf{x} \in B_\varepsilon(\mathbf{x}_0)\) için \(\nabla\psi(\mathbf{x}) = \mathbf{F}(\mathbf{x})\) geçerlidir. \(\Phi(\mathbf{x}_0)\) ise \(\mathbf{x}\)'ten bağımsız bir sabit olduğundan gradyanı sıfırdır:</p>
      \[ \nabla\Phi(\mathbf{x}_0) = \mathbf{0} + \nabla\psi(\mathbf{x}_0) = \mathbf{F}(\mathbf{x}_0)! \]
      <p>(\(\mathbf{x}_0 \in \Omega\) keyfi olduğundan tüm \(\Omega\)'da \(\nabla\Phi = \mathbf{F}\) olur!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\Omega\) tümüyle yıldız bölge olmasa da her noktanın etrafında küçük bir top (yerel yıldız bölge!) vardır! Adım 1 ile yolları o topun merkezinden geçirip Adım 2'de Lemma 2.13'ü (açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)) yerel olarak çalıştırdık!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Ω = ℝ² \ {(0, 1)} İçin Neden Geçersizdir (Hinfällig)?">
      <p>\(\Omega = \mathbb{R}^2 \setminus \{(0, 1)\}\) delikli olduğu için <strong>basit bağlantılı değildir</strong>! Somut karşı örnek: \((0, 1)\) merkezli girdap alanı</p>
      \[ \mathbf{F}(x, y) = \frac{1}{x^2 + (y - 1)^2}\begin{pmatrix} -(y - 1) \\ x \end{pmatrix} \]
      <p>\(\Omega\)'da \(C^1\) ve \(\operatorname{rot}\mathbf{F} = 0\) sağlar. \((0, 0)\)'dan \((0, 2)\)'ye giden iki yarım çember alalım ve her iki çizgi integralini açıkça hesaplayalım:</p>
      <ul>
        <li><strong>Sağdan dolaşan \(\gamma_R(t) = (\sin t,\; 1 - \cos t)^T\), \(t \in [0, \pi]\):</strong>
          \(x = \sin t,\; y - 1 = -\cos t \implies x^2 + (y - 1)^2 = \sin^2 t + \cos^2 t = 1\), \(\dot{\gamma}_R(t) = (\cos t,\; \sin t)^T\) ve \(\mathbf{F}(\gamma_R(t)) = (\cos t,\; \sin t)^T\):
          \[ \int_{\gamma_R} \mathbf{F}\cdot d\mathbf{x} = \int_0^\pi \begin{pmatrix} \cos t \\ \sin t \end{pmatrix}\cdot\begin{pmatrix} \cos t \\ \sin t \end{pmatrix} dt = \int_0^\pi (\cos^2 t + \sin^2 t)\,dt = \int_0^\pi 1\,dt = +\pi. \]
        </li>
        <li><strong>Soldan dolaşan \(\gamma_L(t) = (-\sin t,\; 1 - \cos t)^T\), \(t \in [0, \pi]\):</strong>
          \(x = -\sin t,\; y - 1 = -\cos t \implies x^2 + (y - 1)^2 = 1\), \(\dot{\gamma}_L(t) = (-\cos t,\; \sin t)^T\) ve \(\mathbf{F}(\gamma_L(t)) = (\cos t,\; -\sin t)^T\):
          \[ \int_{\gamma_L} \mathbf{F}\cdot d\mathbf{x} = \int_0^\pi \begin{pmatrix} \cos t \\ -\sin t \end{pmatrix}\cdot\begin{pmatrix} -\cos t \\ \sin t \end{pmatrix} dt = \int_0^\pi (-\cos^2 t - \sin^2 t)\,dt = \int_0^\pi (-1)\,dt = -\pi. \]
        </li>
      </ul>
      <p>İki yol farklı sonuç (\(+\pi \neq -\pi\)) verdiği için \(\Phi(\mathbf{x})\) <strong>iyi tanımlı bile değildir</strong> — inşa Adım 1'de çöker!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yalnızca "basit bağlantılı değil" deyip bırakmadık; \((0,1)\)'in sağından ve solundan geçen iki somut yolun \(2\pi\) fark ürettiğini gösterdik!</div>
    </div>
  </div>
</div>

<div class="blatt-divider"><span>TEIL B — KLEINGRUPPENÜBUNG (KGÜ: B 7 – B 9)</span></div>

<!-- ==================== AUFGABE B 7 ==================== -->
<div class="aufgabe-card" id="auf-b7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe B 7 — Einfacher Zusammenhang (6 Klasik Test Kümesi)</div>
    <span class="teil-badge teil-b">Teil B · KGÜ</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> Basit bağlantılılığı inceleyiniz:<br>
    <strong>(a) \(\mathbb{R}^2\):</strong> \(G_1 = B_2(\mathbf{0}) \setminus \{|x| + |y| \le 1\}\), \(G_2 = \{(x, y) : x > 0\} \setminus B_1(\mathbf{0})\) (açık bölge olarak \(\overline{B_1(\mathbf{0})}\)), \(G_3 = \{1 < x^2 + y^2 < 4\}\).<br>
    <strong>(b) \(\mathbb{R}^3\):</strong> \(H_1 = B_1(\mathbf{0}) \setminus \{\mathbf{0}\}\), \(H_2 = \mathbb{R}^3 \setminus \{(0, 0, z) : z \in \mathbb{R}\}\), \(H_3 = \{(x, y, z) : z \neq 0\}\).</p>
  </div>

  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr><th>Küme</th><th>Einfach zus.?</th><th>Kesin Gerekçe (Sınav Kalıbı)</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>\(G_1 = B_2(\mathbf{0}) \setminus \{|x|+|y|\le 1\}\)</td>
          <td>✗ <strong>HAYIR</strong></td>
          <td>Sınırlı elmas (baklava) deliği var! \(r = 1{,}5\) çemberi \(G_1\) içinde deliği sarar ve girdap alanı \(\mathbf{F} = \frac{1}{x^2+y^2}(-y, x)^T\) ile \(\oint = 2\pi \neq 0\) (veya A 14a).</td>
        </tr>
        <tr>
          <td>\(G_2 = \{x > 0\} \setminus \overline{B_1(\mathbf{0})}\)</td>
          <td>✓ <strong>EVET</strong></td>
          <td><em>Not:</em> Föy PDF'i \(B_1(0)\) üst çizgisini yazmamış; açık bölge (Gebiet) olması için \(\overline{B_1(\mathbf{0})}\) çıkarılır. Kutupsal koordinatlarla \((r, \varphi) \in (1, \infty) \times (-\frac{\pi}{2}, \frac{\pi}{2})\) açık şeridine difeomorfiktir \(\implies\) her döngü \((2, 0)^T\)'ye büzülür!</td>
        </tr>
        <tr>
          <td>\(G_3 = \{1 < x^2 + y^2 < 4\}\)</td>
          <td>✗ <strong>HAYIR</strong></td>
          <td>Klasik halka (Ringgebiet): \(r = 1{,}5\) çemberi \(\overline{B_1(\mathbf{0})}\) deliğini sarar \(\implies \oint \mathbf{F}_{\text{vortex}}\cdot d\mathbf{x} = 2\pi \neq 0\).</td>
        </tr>
        <tr>
          <td>\(H_1 = B_1(\mathbf{0}) \setminus \{\mathbf{0}\}\) (\(\mathbb{R}^3\))</td>
          <td>✓ <strong>EVET</strong></td>
          <td>A 13 (\(H_3\)) ile birebir aynı 2 aşamalı \(\mathbb{S}^2\) ipucu ispatı: (1) \(\gamma\)'yı radyal olarak \(\frac{1}{2}\mathbb{S}^2\) küresine izdüşür (yarıçap \((0,1)\)'de kalır); (2) \(\frac{1}{2}\mathbb{S}^2\)'de kaçırılan \(\mathbf{p}\) noktasını seç ve \(\frac{1}{2}\mathbb{S}^2 \setminus \{\mathbf{p}\}\)'de antipodal \(-\mathbf{p}\)'ye büz!</td>
        </tr>
        <tr>
          <td>\(H_2 = \mathbb{R}^3 \setminus \{z\text{-ekseni}\}\)</td>
          <td>✗ <strong>HAYIR</strong></td>
          <td>Tüm \(z\)-ekseni sonsuza dek çıkarılmış (ucundan dolanamazsın!). \(xy\)-düzlemindeki birim çember \(\gamma(t) = (\cos 2\pi t, \sin 2\pi t, 0)^T\) için 3D girdap alanı \(\mathbf{F} = \frac{1}{x^2+y^2}(-y, x, 0)^T\) (\(\operatorname{rot}\mathbf{F} = \mathbf{0}\) in \(H_2\)) \(\oint_\gamma \mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\) verir!</td>
        </tr>
        <tr>
          <td>\(H_3 = \{(x,y,z) : z \neq 0\}\)</td>
          <td>✗ <strong>HAYIR</strong></td>
          <td><strong>TUZAK!</strong> \(H_3 = \{z > 0\} \cup \{z < 0\}\) iki ayrık yarı-uzaydır — <strong>bağlantılı (zusammenhängend) bile değildir!</strong> Basit bağlantılılık için ilk şart bölgenin tek parça (Gebiet) olmasıdır!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE B 8 ==================== -->
<div class="aufgabe-card" id="auf-b8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe B 8 — Homotopie geschlossener Kurven (\(t \in [0, 1]\))</div>
    <span class="teil-badge teil-b">Teil B · KGÜ</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> Verilen \(\Omega\) bölgelerinde \(\gamma_0\) ve \(\gamma_1\) homotopik midir? Homotopikse açık homotopi yazınız:<br>
    (a) \(\Omega = \mathbb{R}^2\): \((\cos 2\pi t, \sin 2\pi t)^T\) vs \((2 + \cos 2\pi t, \sin 2\pi t)^T\).<br>
    (b) \(\Omega = \mathbb{R}^2 \setminus \{\mathbf{0}\}\): \((\cos 2\pi t, \sin 2\pi t)^T\) vs \((2\cos 2\pi t, 2\sin 2\pi t)^T\).<br>
    (c) \(\Omega = \mathbb{R}^2 \setminus \{\mathbf{0}\}\): \((\cos 2\pi t, \sin 2\pi t)^T\) vs \((\cos 2\pi t, -\sin 2\pi t)^T\).</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) Ω = ℝ² → EVET ✓ (Yatay Öteleme)">
      \[ \begin{aligned} H(s, t) &= (1 - s)\gamma_0(t) + s\gamma_1(t) \\ &= (1 - s)\begin{pmatrix} \cos(2\pi t) \\ \sin(2\pi t) \end{pmatrix} + s\begin{pmatrix} 2 + \cos(2\pi t) \\ \sin(2\pi t) \end{pmatrix} = \begin{pmatrix} 2s + \cos(2\pi t) \\ \sin(2\pi t) \end{pmatrix}, \qquad (s, t) \in [0, 1]^2. \end{aligned} \]
      <p>Kontrol: \(H(0, t) = \gamma_0(t)\), \(H(1, t) = \gamma_1(t)\), \(H(s, 0) = (2s + 1, 0)^T = H(s, 1)\) ve \(\Omega = \mathbb{R}^2\)'de hiçbir delik yok! (<em>Dikkat:</em> Eğer \(\Omega = \mathbb{R}^2 \setminus \{\mathbf{0}\}\) olsaydı, \(s = \frac{1}{2}, t = \frac{1}{2}\)'de \(H(\frac{1}{2}, \frac{1}{2}) = (1 + \cos\pi, \sin\pi)^T = (0, 0)^T\) orijine çarpardı ve homotopik olmazlardı!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\mathbb{R}^2\) konveks olduğundan iki kapalı eğri arasındaki doğrusal interpolasyon her zaman geçerli bir homotopidir.</div>
    </div>
    <div class="step-item" data-step-title="(b) Ω = ℝ² \ {0}, r = 1 → r = 2 → EVET ✓ (Radyal Büyütme)">
      \[ \begin{aligned} H(s, t) &= (1 - s)\gamma_0(t) + s\gamma_1(t) \\ &= (1 - s)\begin{pmatrix} \cos(2\pi t) \\ \sin(2\pi t) \end{pmatrix} + s\begin{pmatrix} 2\cos(2\pi t) \\ 2\sin(2\pi t) \end{pmatrix} = \begin{pmatrix} (1 + s)\cos(2\pi t) \\ (1 + s)\sin(2\pi t) \end{pmatrix}, \qquad (s, t) \in [0, 1]^2. \end{aligned} \]
      <p>Kontrol: \(H(0, t) = \gamma_0(t)\), \(H(1, t) = \gamma_1(t)\), \(H(s, 0) = (1 + s, 0)^T = H(s, 1)\) ve en kritik kontrol: \(|H(s, t)| = \sqrt{(1+s)^2(\cos^2(2\pi t) + \sin^2(2\pi t))} = 1 + s \in [1, 2]\), yani orijine (\(\mathbf{0}\)) <strong>asla değmez</strong> \(\implies H(s, t) \in \mathbb{R}^2 \setminus \{\mathbf{0}\}\) ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki çember de orijini aynı yönde (CCW) ve aynı sayıda (1 kez) sardığı için yarıçapı \(1\)'den \(2\)'ye şişirmek orijinden geçmeden deformasyonu tamamlar.</div>
    </div>
    <div class="step-item" data-step-title="(c) Ω = ℝ² \ {0}, CCW vs CW → HAYIR ✗ (Zıt Yön!)">
      <p>\(\gamma_0\) birim çemberi saat yönünün tersine (CCW), \(\gamma_1\) ise saat yönünde (CW) döner! Orijin merkezli girdap alanı \(\mathbf{F}(x, y) = \frac{1}{x^2+y^2}(-y, x)^T\) (\(\operatorname{rot}\mathbf{F} = 0\) in \(\Omega\)) üzerinde iki integrali açıkça hesaplayalım (her iki çemberde de \(x^2 + y^2 = \cos^2(2\pi t) + \sin^2(2\pi t) = 1\)):</p>
      <ul>
        <li><strong>\(\gamma_0\) (CCW):</strong> \(\dot{\gamma}_0(t) = 2\pi(-\sin 2\pi t, \cos 2\pi t)^T\), \(\mathbf{F}(\gamma_0(t)) = (-\sin 2\pi t, \cos 2\pi t)^T\):
          \[ \oint_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \int_0^1 2\pi\bigl((-\sin 2\pi t)^2 + (\cos 2\pi t)^2\bigr)\,dt = \int_0^1 2\pi\,dt = +2\pi. \]
        </li>
        <li><strong>\(\gamma_1\) (CW):</strong> \(\dot{\gamma}_1(t) = 2\pi(-\sin 2\pi t, -\cos 2\pi t)^T\), \(\mathbf{F}(\gamma_1(t)) = (-y, x)^T = (+\sin 2\pi t, \cos 2\pi t)^T\):
          \[ \oint_{\gamma_1}\mathbf{F}\cdot d\mathbf{x} = \int_0^1 2\pi\bigl(\sin 2\pi t(-\sin 2\pi t) + \cos 2\pi t(-\cos 2\pi t)\bigr)\,dt = \int_0^1 (-2\pi)\,dt = -2\pi. \]
        </li>
      </ul>
      <p>\(+2\pi \neq -2\pi\) olduğundan Satz 2.22 (Homotopieinvarianz) gereği \(\gamma_0\) ve \(\gamma_1\), \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\)'da <strong>homotopik değildir!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Delikli düzlemde bir çemberin dönüş yönünü (CCW → CW) ters çevirmek için onu düzleştirip orijinin içinden geçirmek gerekir — delik buna izin vermez!</div>
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 9 ==================== -->
<div class="aufgabe-card" id="auf-b9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe B 9 — Vektorpotential mit Poincaré-Formel &amp; Verifikation \(\operatorname{rot}\mathbf{A} = \mathbf{F}\)</div>
    <span class="teil-badge teil-b">Teil B · KGÜ</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>DE · Soru:</strong> \(\mathbf{F}(x, y, z) = (2y + z + 1,\; -2x,\; -x)^T\) veriliyor. (a) \(\operatorname{div}\mathbf{F}\)'yi hesaplayınız. (b) \(\mathbf{A}(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x}) \times (t\mathbf{x})\,dt\) vektör potansiyelini belirleyiniz. (c) \(\operatorname{rot}\mathbf{A} = \mathbf{F}\) olduğunu doğrulayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="(a) Divergenz Kontrolü: div F = 0">
      <p>Her bileşenin kendi değişkenine göre kısmi türevini toplayalım:</p>
      \[ \operatorname{div}\mathbf{F}(x, y, z) = \frac{\partial}{\partial x}(2y + z + 1) + \frac{\partial}{\partial y}(-2x) + \frac{\partial}{\partial z}(-x) = 0 + 0 + 0 = 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{div}\mathbf{F} = 0\) ve tanım kümesi \(\mathbb{R}^3\) yıldız bölge olduğundan Poincaré Lemması (Skript Satz 2.15 — Poincaré Lemması (yıldız bölgede): \(\mathbf{F} = \nabla\varphi \iff \operatorname{rot}\mathbf{F} = \mathbf{0}\) ve \(\mathbf{F} = \operatorname{rot}\mathbf{A} \iff \operatorname{div}\mathbf{F} = 0\) / Lemma 2.13 — açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)) bir vektör potansiyelinin varlığını ve tam olarak (b)'deki formülle bulunacağını garanti eder!</div>
    </div>
    <div class="step-item" data-step-title="(b) Adım 1: F(tx) × (tx) Çapraz Çarpımını Satır Satır Hesapla">
      <p>Önce \(\mathbf{x} = (x, y, z)^T\) yerine \(t\mathbf{x} = (tx, ty, tz)^T\) yazalım (sabit \(+1\) terimine \(t\) GELMEZ — en sık yapılan hata!):</p>
      \[ \mathbf{F}(t\mathbf{x}) = \begin{pmatrix} 2ty + tz + 1 \\ -2tx \\ -tx \end{pmatrix}, \qquad t\mathbf{x} = \begin{pmatrix} tx \\ ty \\ tz \end{pmatrix}. \]
      <p>3D çapraz çarpım \(\mathbf{u} \times \mathbf{v} = (u_2 v_3 - u_3 v_2,\; u_3 v_1 - u_1 v_3,\; u_1 v_2 - u_2 v_1)^T\) formülünü üç bileşene tek tek uygulayalım:</p>
      <ul>
        <li><strong>1. bileşen (\(x\)):</strong> \((-2tx)(tz) - (-tx)(ty) = -2t^2 xz + t^2 xy = t^2(xy - 2xz)\).</li>
        <li><strong>2. bileşen (\(y\)):</strong> \((-tx)(tx) - (2ty + tz + 1)(tz) = -t^2 x^2 - 2t^2 yz - t^2 z^2 - tz = -t^2(x^2 + 2yz + z^2) - tz\).</li>
        <li><strong>3. bileşen (\(z\)):</strong> \((2ty + tz + 1)(ty) - (-2tx)(tx) = 2t^2 y^2 + t^2 yz + ty + 2t^2 x^2 = t^2(2x^2 + 2y^2 + yz) + ty\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(t^2\)'li ve \(t\)'li terimleri ayrı ayrı grupladık ki bir sonraki integral adımında \(\int_0^1 t^2\,dt = \frac{1}{3}\) ve \(\int_0^1 t\,dt = \frac{1}{2}\) kuralları hatasız uygulansın!</div>
    </div>
    <div class="step-item" data-step-title="(b) Adım 2: t ∈ [0, 1] İntegrali → A(x, y, z)">
      <p>\(\int_0^1 t^2\,dt = \left[\frac{t^3}{3}\right]_0^1 = \frac{1}{3}\) ve \(\int_0^1 t\,dt = \left[\frac{t^2}{2}\right]_0^1 = \frac{1}{2}\) kullanarak bileşen bileşen integre edelim:</p>
      \[ \mathbf{A}(x, y, z) = \begin{pmatrix} \dfrac{1}{3}(xy - 2xz) \\ -\dfrac{1}{3}(x^2 + 2yz + z^2) - \dfrac{1}{2}z \\ \dfrac{1}{3}(2x^2 + 2y^2 + yz) + \dfrac{1}{2}y \end{pmatrix}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x, y, z\) entegrasyon boyunca sabit sayılar olduğu için yalnızca \(t^2 \to \frac{1}{3}\) ve \(t \to \frac{1}{2}\) dönüşümü yaptık.</div>
    </div>
    <div class="step-item" data-step-title="(c) Tam Doğrulama: rot A = F (Her 3 Bileşen Eksiksiz!)">
      <p>Önce parantezleri açarak \(A_1, A_2, A_3\)'ün kısmi türevlerini tek tek okuyalım:</p>
      \[ \begin{aligned} A_1 &= \frac{1}{3}xy - \frac{2}{3}xz &&\implies \partial_y A_1 = \frac{1}{3}x, \qquad \partial_z A_1 = -\frac{2}{3}x, \\ A_2 &= -\frac{1}{3}x^2 - \frac{2}{3}yz - \frac{1}{3}z^2 - \frac{1}{2}z &&\implies \partial_x A_2 = -\frac{2}{3}x, \qquad \partial_z A_2 = -\frac{2}{3}y - \frac{2}{3}z - \frac{1}{2}, \\ A_3 &= \frac{2}{3}x^2 + \frac{2}{3}y^2 + \frac{1}{3}yz + \frac{1}{2}y &&\implies \partial_x A_3 = \frac{4}{3}x, \qquad \partial_y A_3 = \frac{4}{3}y + \frac{1}{3}z + \frac{1}{2}. \end{aligned} \]
      <p>Şimdi \(\operatorname{rot}\mathbf{A} = (\partial_y A_3 - \partial_z A_2,\; \partial_z A_1 - \partial_x A_3,\; \partial_x A_2 - \partial_y A_1)^T\) bileşenlerini tek tek hesaplayalım:</p>
      <ul>
        <li><strong>1. bileşen \(\partial_y A_3 - \partial_z A_2\):</strong>
          \[ \left(\frac{4}{3}y + \frac{1}{3}z + \frac{1}{2}\right) - \left(-\frac{2}{3}y - \frac{2}{3}z - \frac{1}{2}\right) = \frac{4+2}{3}y + \frac{1+2}{3}z + \left(\frac{1}{2} + \frac{1}{2}\right) = 2y + z + 1 = F_1 \quad \checkmark \]</li>
        <li><strong>2. bileşen \(\partial_z A_1 - \partial_x A_3\):</strong>
          \[ \left(-\frac{2}{3}x\right) - \left(\frac{4}{3}x\right) = -\frac{6}{3}x = -2x = F_2 \quad \checkmark \]</li>
        <li><strong>3. bileşen \(\partial_x A_2 - \partial_y A_1\):</strong>
          \[ \left(-\frac{2}{3}x\right) - \left(\frac{1}{3}x\right) = -\frac{3}{3}x = -x = F_3 \quad \checkmark \]</li>
      </ul>
      <p>Her üç bileşen de birebir \(\mathbf{F}\)'yi verdi: \(\operatorname{rot}\mathbf{A} = \mathbf{F}\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kesirli katsayıların (\(\frac{1}{3}, \frac{2}{3}, \frac{4}{3}, \frac{1}{2}\)) tam sayılara toplanması, çapraz çarpımda tek bir işaret hatası bile yapmadığımızın %100 kanıtıdır! (Ek bonus: \(\mathbf{A} \cdot \mathbf{x} = 0\) çünkü \((\mathbf{F}\times t\mathbf{x})\cdot \mathbf{x} = 0\) — Poincaré ayarı!)</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama: Poincaré Radyal Ayar Testi (\(\mathbf{A}(\mathbf{x}) \cdot \mathbf{x} = 0\))</div>
    <p>Poincaré formülüyle elde edilen her vektör potansiyeli \(\mathbf{x}\)'e dik olmalıdır! Test noktası \(\mathbf{x} = (1, 1, 1)^T\) için: \(A_1 = -\frac{1}{3} = -\frac{2}{6}\), \(A_2 = -\frac{4}{3} - \frac{1}{2} = -\frac{11}{6}\), \(A_3 = \frac{5}{3} + \frac{1}{2} = \frac{13}{6}\). Toplam: \(\mathbf{A}(1,1,1)\cdot(1,1,1)^T = \frac{-2 - 11 + 13}{6} = 0\) — sıfır hata!</p>
  </div>
</div>

<!-- REZEPT + 1-TO-1 PRACTICE FOR BLATT 4 -->
<div class="rezept-box">
  <div class="rezept-title">Blatt 4 Çözüm Tarifi: Topoloji &amp; Vektör Potansiyeli Sınav Stratejisi</div>
  <ol>
    <li><strong>"Einfach zusammenhängend?" sorusu:</strong> Önce <em>bağlantılı (tek parça) mı?</em> kontrol et (B 7 \(H_3\) tuzağı!). Sonra 2D'de delik var mı (A 14a: sınırlı tümleyen bileşeni \(\implies\) HAYIR!), 3D'de 1D sonsuz doğru/çember mi çıkarılmış (HAYIR!) yoksa tek nokta / küre topu mu (EVET — \(\mathbb{S}^2\) ipucu!).</li>
    <li><strong>"Homotop?" sorusu:</strong> EVET ise açık \(H(s, t)\) yaz ve 4 şartı (uçlar, kapalılık, \(\Omega\) içinde kalma) kanıtla. HAYIR ise deliğe bir girdap alanı koyup \(\oint_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} \neq \oint_{\gamma_1}\mathbf{F}\cdot d\mathbf{x}\) göster!</li>
    <li><strong>Vektör potansiyeli \(\mathbf{A}\):</strong> Önce \(\operatorname{div}\mathbf{F} = 0\) kontrol et, \(\mathbf{F}(t\mathbf{x})\) yazarken sabit terimlere \(t\) KOYMA, çapraz çarpım \(\mathbf{F}(t\mathbf{x}) \times (t\mathbf{x})\) al, \(t \in [0, 1]\) integre et ve sonunda <strong>mutlaka \(\operatorname{rot}\mathbf{A} = \mathbf{F}\) sağla!</strong></li>
  </ol>
</div>

<div class="practice-card">
  <div class="practice-head">
    <div class="practice-title">Özgün Pratik B4-1 — Poincaré Formülü ile Vektör Potansiyeli (B 9 Benzeri)</div>
    <span class="badge purple">1'e 1 Uygulama • Blatt 4 Teil B KGÜ</span>
  </div>
  <p>\(\mathbf{F}(x, y, z) = \begin{pmatrix} y \\ -x \\ 2 \end{pmatrix}\) vektör alanı için (a) \(\operatorname{div}\mathbf{F} = 0\) olduğunu kontrol ediniz, (b) Poincaré formülü \(\mathbf{A}(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x}) \times (t\mathbf{x})\,dt\) ile bir vektör potansiyeli hesaplayınız ve (c) \(\operatorname{rot}\mathbf{A} = \mathbf{F}\) doğrulamasını yapınız.</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
    <button type="button" class="hint-btn" data-hint="sol">✓ Adım Adım Tam Çözüm</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">\(\mathbf{F}(t\mathbf{x}) = (ty, -tx, 2)^T\) — dikkat, 3. bileşendeki sabit \(2\) sayısına \(t\) GELMEZ!</div>
  <div class="hint-panel" data-hint-panel="2">\(\mathbf{F}(t\mathbf{x}) \times (t\mathbf{x}) = \bigl(-t^2 xz - 2ty,\; 2tx - t^2 yz,\; t^2(y^2 + x^2)\bigr)^T\).</div>
  <div class="hint-panel" data-hint-panel="3">İntegrasyon sonrası \(\mathbf{A}(x, y, z) = \bigl(-\frac{1}{3}xz - y,\; x - \frac{1}{3}yz,\; \frac{1}{3}(x^2 + y^2)\bigr)^T\).</div>
  <div class="hint-panel" data-hint-panel="sol">
    <p><strong>a)</strong> \(\operatorname{div}\mathbf{F} = 0 + 0 + 0 = 0\) ✓.</p>
    <p><strong>b)</strong> \(\mathbf{F}(t\mathbf{x}) = (ty, -tx, 2)^T\) ve \(t\mathbf{x} = (tx, ty, tz)^T\):</p>
    <ul>
      <li>\(x\)-bileşeni: \((-tx)(tz) - 2(ty) = -t^2 xz - 2ty\).</li>
      <li>\(y\)-bileşeni: \(2(tx) - (ty)(tz) = 2tx - t^2 yz\).</li>
      <li>\(z\)-bileşeni: \((ty)(ty) - (-tx)(tx) = t^2(x^2 + y^2)\).</li>
    </ul>
    <p>\(t \in [0, 1]\) üzerinde integre edelim (\(\int_0^1 t^2\,dt = \frac{1}{3}\) ve \(\int_0^1 t\,dt = \frac{1}{2}\), dolayısıyla \(2\cdot\frac{1}{2} = 1\)):</p>
    \[ \mathbf{A}(x, y, z) = \begin{pmatrix} -\frac{1}{3}xz - 2\cdot\frac{1}{2}y \\ 2\cdot\frac{1}{2}x - \frac{1}{3}yz \\ \frac{1}{3}(x^2 + y^2) \end{pmatrix} = \begin{pmatrix} -\frac{1}{3}xz - y \\ x - \frac{1}{3}yz \\ \frac{1}{3}(x^2 + y^2) \end{pmatrix}. \]
    <p><strong>c) Sağlama \(\operatorname{rot}\mathbf{A}\):</strong></p>
    \[ \begin{aligned} (\operatorname{rot}\mathbf{A})_1 &= \partial_y A_3 - \partial_z A_2 = \frac{2}{3}y - \left(-\frac{1}{3}y\right) = \frac{3}{3}y = y = F_1 \;\checkmark, \\ (\operatorname{rot}\mathbf{A})_2 &= \partial_z A_1 - \partial_x A_3 = \left(-\frac{1}{3}x\right) - \frac{2}{3}x = -\frac{3}{3}x = -x = F_2 \;\checkmark, \\ (\operatorname{rot}\mathbf{A})_3 &= \partial_x A_2 - \partial_y A_1 = 1 - (-1) = 2 = F_3 \;\checkmark! \end{aligned} \]
  </div>
</div>

<!-- BLATT 4 MINI QUIZZES -->
<div class="card">
  <div class="card-header">
    <div class="card-title">✓ Blatt 4 Hızlı Kontrol — Mini Quiz</div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="3">
    <div class="mq-q">1) Aşağıdaki 3D bölgelerden hangisi <strong>einfach zusammenhängend DEĞİLDİR</strong> (A 13 &amp; B 7)?</div>
    <button type="button" class="mq-opt" data-idx="0" data-correct="false">A) \(B_1(\mathbf{0}) \setminus \{\mathbf{0}\}\) (orijini çıkarılmış 3D top)</button>
    <button type="button" class="mq-opt" data-idx="1" data-correct="false">B) \(\{1 < x^2 + y^2 + z^2 < 9\}\) (3D küresel kabuk)</button>
    <button type="button" class="mq-opt" data-idx="2" data-correct="false">C) \(\mathbb{R}^3 \setminus \{(0, 0, z) : z \ge 0\}\) (pozitif \(z\) yarı ekseni çıkarılmış)</button>
    <button type="button" class="mq-opt" data-idx="3" data-correct="true">D) \(\mathbb{R}^3 \setminus \{(0, 0, z) : z \in \mathbb{R}\}\) (tüm \(z\)-ekseni çıkarılmış)</button>
    <div class="mq-fb" data-fb-correct="Harika! Tüm z-ekseni iki yönde de sonsuza gittiği için etrafını saran çember hiçbir uçtan kaydırılıp kurtarılamaz (∮ F·dx = 2π ≠ 0). Diğer üç 3D bölge ise basit bağlantılıdır!" data-fb-wrong="3D'de tek nokta veya küre boşluğu (A, B) 𝕊² ipucuyla büzülür, yarı-eksen (C) ise (0,0,-1) merkezli yıldız bölgedir! Yalnızca iki ucu da sonsuza giden tam z-ekseni (D) basit bağlantılılığı bozar."></div>
  </div>

  <div class="mini-quiz" data-ans="0">
    <div class="mq-q">2) \(\Omega = \mathbb{R}^2 \setminus \{\mathbf{0}\}\)'da \(\gamma_0(t) = (\cos 2\pi t, \sin 2\pi t)^T\) ile \(\gamma_1(t) = (\cos 2\pi t, -\sin 2\pi t)^T\) neden homotopik değildir (Aufgabe B 8c)?</div>
    <button type="button" class="mq-opt" data-idx="0" data-correct="true">A) Çünkü girdap alanı \(\mathbf{F} = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\oint_{\gamma_0} \mathbf{F}\cdot d\mathbf{x} = +2\pi \neq -2\pi = \oint_{\gamma_1}\mathbf{F}\cdot d\mathbf{x}\).</button>
    <button type="button" class="mq-opt" data-idx="1" data-correct="false">B) Çünkü \(\gamma_0\) ve \(\gamma_1\) farklı yarıçaplara sahiptir.</button>
    <button type="button" class="mq-opt" data-idx="2" data-correct="false">C) Çünkü \(\gamma_1\) kapalı bir eğri değildir.</button>
    <button type="button" class="mq-opt" data-idx="3" data-correct="false">D) Aslında homotopiktirler; \(H(s, t) = (\cos 2\pi t, (1-2s)\sin 2\pi t)^T\) geçerli bir homotopidir.</button>
    <div class="mq-fb" data-fb-correct="Mükemmel! Yönleri zıt (+2π vs -2π). D şıkkındaki H(1/2, t) = (cos 2πt, 0)^T fonksiyonu t = 1/4'te (0,0)'a çarpar ve Ω'nın dışına çıkar!" data-fb-wrong="Dikkat: İkisi de r=1 kapalı çemberidir, ama zıt yönlüdürler! H(s,t) = (cos 2πt, (1-2s)sin 2πt) tam s=1/2, t=1/4'te orijinden (0,0) geçer; girdap integralleri +2π ≠ -2π olduğu için homotopik olamazlar."></div>
  </div>
</div>
`;
