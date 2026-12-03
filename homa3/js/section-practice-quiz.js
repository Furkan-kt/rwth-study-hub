window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION 18: EL İLE SAĞLAMA KARTI, 14 TAM ÇÖZÜMLÜ KLAUSUR PROBLEMİ & ÜRETEÇ
============================================================================ */
window.SECTIONS['sec-hm3-practice'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">14 Klasik Problem (Kap. 1–4, 7–9 • Bölüm Başına 2)</span>
    <span class="hero-tag">Hesap Makinesiz El İle Sağlama (Plausibilitätsprüfung)</span>
    <span class="hero-tag">10 Kalıplı Canlı Rastgele Üreteç</span>
  </div>
  <h1>Pratik Kampı: El İle Sağlama Kısayolları, 14 Tam Çözüm &amp; Canlı Üreteç</h1>
  <p>HÖMA 3 <strong>Hauptklausur (22 Şubat 2027)</strong> tamamen <strong>hesap makinesiz</strong> yapılır — bu yüzden kalemle kusursuz cebir kurmak kadar, bulduğun sonucu 10 saniyede kendi kendine doğrulamak (<span class="de-term" data-tr="Mantık ve Tutarlılık Sağlaması">Plausibilitätsprüfung</span>) da sana onlarca puan kazandırır! Aşağıda önce <strong>7 bölümlük el ile sağlama kısayol kartını</strong>, ardından hiçbir cebirsel adım atlanmadan çözülmüş <strong>14 klasik sınav problemini</strong> (<span class="de-term" data-tr="Adım Adım Çözüm Açıcı">Stepper</span> + <em>"Bu adımda ne yaptık ve neden?"</em> kutularıyla), en altta ise <strong>10 kalıptan sınırsız sayı üreten canlı soru üretecini</strong> bulacaksın.</p>
</div>

<!-- MANUAL PLAUSIBILITÄTSPRÜFUNG CHEAT SHEET -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Hesap Makinesiz HÖMA 3 El İle Sağlama (Plausibilitätsprüfung) Kısayol Kartı</div>
      <div style="font-size:13px;color:var(--text-muted)">Hesap makinesi yokken işaret, sabit ve sınır hatalarını 10 saniyede yakalayan 7 altın test</div>
    </div>
    <span class="slide-badge">HESAP MAKİNESİZ SÜPER GÜÇ</span>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">Altın Kural: Her Sonucun En Az Bir Hızlı Çapraz Testi Vardır!</div>
    Sınavda bir integral veya potansiyel bulduğunda bir sonraki soruya geçmeden önce aşağıdaki <strong>10 saniyelik el testlerinden</strong> birini uygula; işaret kayması, kayıp \(\frac{1}{2}\) çarpanı veya ters sınır anında kendini ele verir!
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Bölüm</th>
          <th>10 Saniyelik El İle Sağlama Testi</th>
          <th>Hangi Hatayı Anında Yakalar?</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Kap. 1 (Vektoranalysis)</strong></td>
          <td>Potansiyeli geri türevle: \(\nabla\varphi \stackrel{?}{=} \mathbf{F}\). Kimlik testi: \(\operatorname{rot}(\nabla\varphi) \equiv \mathbf{0}\) ve \(\operatorname{div}(\operatorname{rot}\mathbf{A}) \equiv 0\). Radyal alanda \(n\)'i (\(\frac{n-1}{r}\)) kontrol et.</td>
          <td>Kısmi integralde kaybolan \(g(y)\) fonksiyonlarını, \(\mathbf{F}^\perp\) eksi işaretini ve 2B/3B boyut hatasını yakalar.</td>
        </tr>
        <tr>
          <td><strong>Kap. 2 (Kurvenintegrale)</strong></td>
          <td>Potansiyel bulduysan \(\varphi(B)-\varphi(A)\) değerini eksenlere paralel basit kırık çizgiyle çapraz test et; yön terslenince (\(\gamma^{-1}\)) sonucun eksi aldığını doğrula.</td>
          <td>Başlangıç/bitiş noktası değişimini, \(\dot{\gamma}(t)\) türev hatasını ve delikli bölgede sahte sıfır tuzağını yakalar.</td>
        </tr>
        <tr>
          <td><strong>Kap. 3 (Param. &amp; Mehrfach)</strong></td>
          <td>Leibniz'de \(\alpha(y_0)=\beta(y_0)\) olan bir \(y_0\)'da \(F(y_0)=0\) kontrolü yap. Normalbereich'ta <strong>bölgeyi çiz</strong>, dış sınırların <strong>sabit sayı</strong> olduğunu ve \(f \equiv 1\) iken bilinen alanı (üçgen/daire) verdiğini doğrula!</td>
          <td>Leibniz \(\alpha'(y)\) eksi unutulmasını, Fubini sıra hatasını ve daire sınırında \(\pm\sqrt{\cdot}\) işaret değişimini yakalar.</td>
        </tr>
        <tr>
          <td><strong>Kap. 4 (Stokes / Gauß 2B)</strong></td>
          <td>Planimeter ile alan buluyorsan sonuç daima <strong>pozitif</strong> olmalı; elips formülüne \(a=b=R\) koyup \(\pi R^2\) çıktığını test et. Halka bölgede iç sınırın CW (saat yönü) olduğunu ok çizerek doğrula.</td>
          <td>Ters sınır yönelimini (sonuç negatif çıkar!) ve Planimeter'daki \(\frac{1}{2}\) faktörünün unutulmasını yakalar.</td>
        </tr>
        <tr>
          <td><strong>Kap. 7 (Folgen &amp; Reihen)</strong></td>
          <td>Özel nokta testi (\(x=0, x=1\)) yap; düzgün yakınsaklıkta \(f_n'(x)=0\) ile gerçek tepe \(x_n^*\)'ı bulup \(|f_n(x_n^*)-f(x_n^*)|\) limitine bak. Kuvvet serisinde \(x = x_0 \pm R\) uçlarını tek tek test et.</td>
          <td>Sadece sabit noktalara bakıp düzgün yakınsaklık sanma hatasını ve yakınsama aralığı uç hatasını yakalar.</td>
        </tr>
        <tr>
          <td><strong>Kap. 8 (Fourierreihen)</strong></td>
          <td>Parite kontrolü: çift \(f \implies b_k \equiv 0\), tek \(f \implies a_k \equiv 0\). Süreklilik/sıçrama noktasında (\(x=0, \frac{\pi}{2}\)) seriyi \(\frac{1}{2}(f(x^+)+f(x^-))\) ile ve Parseval enerji toplamıyla test et!</td>
          <td>\(\frac{a_0}{2}\) bölü \(2\) unutulmasını, \(b_k = -2\operatorname{Im}(c_k)\) işaret hatasını ve \(f(0)\neq f(2\pi)\) sıçramasını yakalar.</td>
        </tr>
        <tr>
          <td><strong>Kap. 9 (Stochastik)</strong></td>
          <td>Her zaman \(0 \le \mathbb{P}(A) \le 1\), \(\sum p_k = 1\), \(f_X(x) \ge 0\), \(\int_{-\infty}^\infty f_X = 1\), \(\operatorname{Var}(X) \ge 0\) ve \(|\operatorname{Cov}(X,Y)| \le \sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)}\) koşullarını sına!</td>
          <td>Normalizasyon sabiti \(c\)'yi, Bayes paydası eksikliğini, negatif varyans veya \(>1\) olasılık hatalarını anında yakalar.</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 14 FULLY WORKED CLASSIC KLAUSUR PROBLEMS -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">14 Tam Çözümlü Klasik HÖMA 3 Klausur Problemi (Bölüm Başına 2 • Aşamalı Stepper)</div>
      <div style="font-size:13px;color:var(--text-muted)">Önce kalemle kendin dene, sonra adım adım aç! P1–P2: Kap. 1 • P3–P4: Kap. 2 • P5–P6: Kap. 3 • P7–P8: Kap. 4 • P9–P10: Kap. 7 • P11–P12: Kap. 8 • P13–P14: Kap. 9</div>
    </div>
    <span class="slide-badge">14 KLASİK PROBLEM</span>
  </div>

  <!-- PROBLEM 1 (KAP 1) -->
  <h3>Problem 1 (Kap. 1.1–1.2, S. 1–3): Radyal Alanın Potansiyeli &amp; Eğri Boyunca Zincir Kuralı</h3>
  <p>\(\mathbb{R}^3\) uzayında \(r = \|\mathbf{x}\| = \sqrt{x_1^2 + x_2^2 + x_3^2}\) olmak üzere \(\mathbf{F}(\mathbf{x}) = r^2\mathbf{x}\) vektör alanı veriliyor. (a) \(\mathbf{F}\)'yi radyal biçimde yazıp Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) ile skaler potansiyel \(\varphi(\mathbf{x})\)'i bulunuz ve kısmi türevlerle doğrulayınız. (b) \(\gamma(t) = (t,\, t,\, 1)^\top\) eğrisi boyunca \(\frac{d}{dt}\varphi(\gamma(t))\) türevini zincir kuralı (Bsp 1.3) ile hesaplayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Radyal Biçime Çevirme f(r) ê_r">
      Birim radyal vektör \(\hat{\mathbf{e}}_r = \frac{\mathbf{x}}{r}\) olduğundan \(\mathbf{x} = r\,\hat{\mathbf{e}}_r\) yazılır. Bunu \(\mathbf{F}(\mathbf{x})\) içinde yerine koyalım:
      \[ \mathbf{F}(\mathbf{x}) = r^2\,(r\,\hat{\mathbf{e}}_r) = r^3\,\hat{\mathbf{e}}_r \quad \Longrightarrow \quad f(r) = r^3. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Satz 1.10'u (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) uygulayabilmek için alanı \(f(r)\hat{\mathbf{e}}_r\) biçiminde yazarak büyüklüğün yalnızca \(r\)'ye bağlı olduğunu (radialsymmetrisch) açıkça gösterdik.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: Satz 1.10 (radyal simetrik alan potansiyeli: F(x) = f(r)êᵣ ⇒ φ(x) = ∫f(r) dr + C) İle Skaler Potansiyel φ(x)">
      \(f(r) = r^3\) sürekli olduğundan potansiyel tek değişkenli integralle bulunur:
      \[ \phi(r) = \int r^3\,dr = \frac{1}{4}r^4 + c \quad \Longrightarrow \quad \varphi(\mathbf{x}) = \frac{1}{4}\|\mathbf{x}\|^4 + c = \frac{1}{4}\left(x_1^2 + x_2^2 + x_3^2\right)^2 + c. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\nabla(\phi(r)) = \phi'(r)\nabla r = \phi'(r)\hat{\mathbf{e}}_r\) (Bsp 1.4) olduğu için \(f(r)\)'nin \(r\)'ye göre ilkeli doğrudan potansiyeli verir.</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: El İle Sağlama — ∇φ = F Kontrolü">
      \(u := x_1^2 + x_2^2 + x_3^2 = r^2\) kısaltmasıyla \(\varphi(\mathbf{x}) = \frac{1}{4}u^2 + c\). Her \(i \in \{1, 2, 3\}\) için \(\frac{\partial u}{\partial x_i} = 2x_i\) olduğundan zincir kuralı (dış kuvvet türevi × iç türev) uygulayalım:
      \[
        \begin{aligned}
          \frac{\partial \varphi}{\partial x_i}
          &= \frac{1}{4}\cdot 2u \cdot \frac{\partial u}{\partial x_i}
          = \frac{1}{4}\cdot 2\left(x_1^2 + x_2^2 + x_3^2\right)\cdot (2x_i) \\
          &= \frac{4}{4}\left(x_1^2 + x_2^2 + x_3^2\right)x_i
          = r^2 x_i = F_i(\mathbf{x}) \;\checkmark!
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hesap makinesiz sınavda \(\frac{1}{4}\) katsayısının doğru olduğunu doğrulamanın en hızlı yolu bulduğumuz potansiyeli geri türevlemektir.</div>
    </div>
    <div class="step-item" data-step-title="4. Adım: Zincir Kuralı (Bsp 1.3) &amp; Doğrudan Çapraz Kontrol">
      \(\gamma(t) = (t, t, 1)^\top \implies \dot{\gamma}(t) = (1, 1, 0)^\top\). Eğri üzerinde \(r^2 = t^2 + t^2 + 1^2 = 2t^2 + 1\) ve \(\nabla\varphi(\gamma(t)) = \mathbf{F}(\gamma(t)) = r^2\gamma(t)\) olur. Zincir kuralı \(\frac{d}{dt}\varphi(\gamma(t)) = \nabla\varphi(\gamma(t))\cdot \dot{\gamma}(t)\):
      \[
        \begin{aligned}
          \frac{d}{dt}\varphi(\gamma(t))
          &= (2t^2+1)\begin{pmatrix} t \\ t \\ 1 \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}
          = (2t^2+1)\,(t\cdot 1 + t\cdot 1 + 1\cdot 0) \\
          &= (2t^2+1)(2t) = 2t^2\cdot 2t + 1\cdot 2t = \mathbf{4t^3 + 2t}.
        \end{aligned}
      \]
      <strong>Çapraz kontrol:</strong> Önce bileşkeyi açıkça yazıp sonra \(t\)'ye göre türev alalım:
      \[
        \begin{aligned}
          \varphi(\gamma(t)) &= \frac{1}{4}(2t^2+1)^2 + c = \frac{1}{4}\bigl(4t^4 + 4t^2 + 1\bigr) + c = t^4 + t^2 + \frac{1}{4} + c, \\
          \frac{d}{dt}\varphi(\gamma(t)) &= 4t^3 + 2t + 0 + 0 = 4t^3 + 2t \;\checkmark!
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İç çarpımla aldığımız zincir kuralı sonucunu açık bileşkenin türeviyle birebir doğruladık.</div>
    </div>
  </div>

  <!-- PROBLEM 2 (KAP 1) -->
  <h3>Problem 2 (Kap. 1.3–1.4, S. 4–10): 3B Divergenz, Rotation, Potansiyel &amp; Radyal Kaynaksızlık</h3>
  <p>(a) \(\mathbf{E}(x,y,z) = (yz,\, xz + 2y,\, xy - 3z)^\top\) alanı için \(\operatorname{div}\mathbf{E}\) ve \(\operatorname{rot}\mathbf{E}\)'yi hesaplayınız; \(\mathbf{E}\) bir Gradientenfeld ise potansiyeli \(\varphi(x,y,z)\)'yi bulunuz. (b) \(\mathbb{R}^3 \setminus \{\mathbf{0}\}\) üzerinde \(\mathbf{G}(\mathbf{x}) = r^\alpha \hat{\mathbf{e}}_r\) alanının \(\operatorname{div}\mathbf{G} = 0\) olması için \(\alpha \in \mathbb{R}\) ne olmalıdır?</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: div E Hesabı">
      Bileşenlerin sırasıyla \(x, y, z\)'ye göre kısmi türevlerini toplayalım:
      \[ \operatorname{div}\mathbf{E} = \frac{\partial (yz)}{\partial x} + \frac{\partial (xz+2y)}{\partial y} + \frac{\partial (xy-3z)}{\partial z} = 0 + 2 + (-3) = \mathbf{-1}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{div}\mathbf{E} = -1 \neq 0\) çıktığı için bu alanın 3B bir vektör potansiyeli \(\mathbf{A}\) olamaz (\(\operatorname{div}\operatorname{rot}\mathbf{A}=0\)), ama skaler potansiyeli olabilir — bunu şimdi \(\operatorname{rot}\mathbf{E}\) belirleyecek!</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: rot E Hesabı (Bileşen Bileşen)">
      3B rotasyon tanımı \(\operatorname{rot}\mathbf{E} = (\partial_y E_3 - \partial_z E_2,\; \partial_z E_1 - \partial_x E_3,\; \partial_x E_2 - \partial_y E_1)^\top\):
      \[ \begin{aligned}
      (\operatorname{rot}\mathbf{E})_1 &= \frac{\partial (xy-3z)}{\partial y} - \frac{\partial (xz+2y)}{\partial z} = x - x = 0, \\
      (\operatorname{rot}\mathbf{E})_2 &= \frac{\partial (yz)}{\partial z} - \frac{\partial (xy-3z)}{\partial x} = y - y = 0, \\
      (\operatorname{rot}\mathbf{E})_3 &= \frac{\partial (xz+2y)}{\partial x} - \frac{\partial (yz)}{\partial y} = z - z = 0.
      \end{aligned} \]
      Yani \(\operatorname{rot}\mathbf{E} = \mathbf{0}\). Tanım kümesi \(\mathbb{R}^3\) bir <span class="de-term" data-tr="Yıldız Bölge">Sterngebiet</span> olduğundan \(\mathbf{E}\) kesinlikle Gradientenfeld'dir!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem \(\operatorname{rot}\mathbf{E}=\mathbf{0}\) integrabilite şartını hem de bölgenin yıldız bölge olma topoloji şartını birlikte kontrol ettik.</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: Kısmi İntegrasyonla Potansiyel φ(x,y,z)">
      \(\nabla\varphi = \mathbf{E}\) koşulunu her bileşen için sırayla çözüp geriye kalan keyfi fonksiyonları belirleyelim:
      \[
        \begin{aligned}
          \text{(1) } \frac{\partial\varphi}{\partial x} = yz
          &\implies \varphi(x,y,z) = \int yz\,dx = xyz + g(y,z) && \text{(}y,z\text{ sabit tutuldu)}, \\
          \text{(2) } \frac{\partial\varphi}{\partial y} = xz + \frac{\partial g}{\partial y}(y,z) \stackrel{!}{=} xz + 2y
          &\implies \frac{\partial g}{\partial y}(y,z) = 2y
          \implies g(y,z) = \int 2y\,dy = y^2 + h(z), \\
          \text{(3) } \frac{\partial\varphi}{\partial z} = xy + 0 + h'(z) \stackrel{!}{=} xy - 3z
          &\implies h'(z) = -3z
          \implies h(z) = \int (-3z)\,dz = -\frac{3}{2}z^2 + c.
        \end{aligned}
      \]
      Hepsini birleştirelim: \(\mathbf{\varphi(x,y,z) = xyz + y^2 - \frac{3}{2}z^2 + c}\).<br>
      <strong>Hızlı kontrol:</strong> \(\partial_x\varphi = yz\), \(\partial_y\varphi = xz + 2y\), \(\partial_z\varphi = xy - 3z\) ve \(\Delta\varphi = \partial_{xx}\varphi + \partial_{yy}\varphi + \partial_{zz}\varphi = 0 + 2 + (-3) = -1 = \operatorname{div}\mathbf{E}\) ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her adımda kalan belirsiz fonksiyonun yalnızca geriye kalan değişkenlere bağlı olmasını kullanarak \(\varphi\)'yi hiç terim atlamadan kurduk ve hem \(\nabla\varphi = \mathbf{E}\) hem \(\Delta\varphi = \operatorname{div}\mathbf{E}\) ile sağladık.</div>
    </div>
    <div class="step-item" data-step-title="4. Adım: (b) Bsp 1.13 Radyal Divergenz Formülü (n = 3)">
      \(n\) boyutta Bsp 1.13 formülü \(\operatorname{div}(f(r)\hat{\mathbf{e}}_r) = f'(r) + \frac{n-1}{r}f(r)\). Burada \(n=3\) ve \(f(r) = r^\alpha \implies f'(r) = \alpha r^{\alpha-1}\); üs kuralıyla \(\frac{r^\alpha}{r} = r^{\alpha-1}\):
      \[
        \begin{aligned}
          \operatorname{div}(r^\alpha \hat{\mathbf{e}}_r)
          &= \alpha r^{\alpha-1} + \frac{3-1}{r}\,r^\alpha
          = \alpha r^{\alpha-1} + 2\,r^{-1}\cdot r^\alpha \\
          &= \alpha r^{\alpha-1} + 2 r^{\alpha-1}
          = (\alpha + 2)\,r^{\alpha-1}.
        \end{aligned}
      \]
      Tüm \(r > 0\) için \(r^{\alpha-1} > 0\) olduğundan çarpımın sıfır olması ancak \(\alpha + 2 = 0 \iff \mathbf{\alpha = -2}\) ile mümkündür (bu tam olarak 3B Coulomb / yerçekimi ters-kare yasası \(\frac{1}{r^2}\hat{\mathbf{e}}_r\)'dir!).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(r^{\alpha-1} > 0\) olduğu için sıfırlanma yalnızca ön katsayıdan gelir; 3B'de \(n-1 = 2\) (2B'de olsaydı \(\alpha = -1\) olurdu!).</div>
    </div>
  </div>

  <!-- PROBLEM 3 (KAP 2) -->
  <h3>Problem 3 (Kap. 2.1–2.2, S. 11–16): Eğri İntegralinde Hauptsatz &amp; Kırık Çizgi Sağlaması</h3>
  <p>\(\mathbf{F}(x,y) = (2xy + 3x^2,\; x^2 - \sin y)^\top\) vektör alanı veriliyor. \(A=(0,0)\) noktasından \(B=(1,\pi)\) noktasına \(\gamma(t) = (t,\, \pi t^2)^\top\) (\(t \in [0,1]\)) parabolü boyunca \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) eğri integralini hesaplayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: İntegrabilite &amp; Bölge Kontrolü">
      Doğrudan \(\gamma(t)\) koymak yerine önce alanın potansiyel olup olmadığını test edelim:
      \[ \operatorname{rot}\mathbf{F} = \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial(x^2-\sin y)}{\partial x} - \frac{\partial(2xy+3x^2)}{\partial y} = 2x - 2x = 0. \]
      \(\mathbf{F}\) tüm \(\mathbb{R}^2\) (yıldız bölge) üzerinde \(C^1\)'dir \(\implies\) <strong>Gradientenfeld</strong>!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Parabol boyunca \(\sin(\pi t^2)\cdot 2\pi t\) gibi zor bir integral almak yerine önce \(\operatorname{rot}\mathbf{F}=0\) testiyle çok daha temiz olan 1. Hauptsatz (Satz 2.11: \(\int_\gamma \nabla\varphi\cdot d\mathbf{x} = \varphi(\gamma(b)) - \varphi(\gamma(a))\)) yolunu açtık.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: Potansiyel φ(x,y) Kurulumu">
      \(\partial_x \varphi = 2xy + 3x^2\) denkleminden \(y\)'yi sabit tutarak \(x\)'e göre integral alalım:
      \[ \varphi(x,y) = \int (2xy + 3x^2)\,dx = 2y\cdot\frac{x^2}{2} + 3\cdot\frac{x^3}{3} + g(y) = x^2 y + x^3 + g(y). \]
      Şimdi \(y\)'ye göre türev alıp \(F_2(x,y) = x^2 - \sin y\) bileşenine eşitleyelim:
      \[
        \begin{aligned}
          \frac{\partial \varphi}{\partial y} = x^2 + 0 + g'(y) &\stackrel{!}{=} x^2 - \sin y \\
          \implies g'(y) &= -\sin y \\
          \implies g(y) &= \int (-\sin y)\,dy = +\cos y + c \quad \bigl(\text{çünkü } (\cos y)' = -\sin y\bigr).
        \end{aligned}
      \]
      Böylece \(c=0\) seçerek \(\varphi(x,y) = x^2 y + x^3 + \cos y\) elde edilir.
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((\cos y)' = -\sin y\) işaretini özellikle kontrol ettik; \(\nabla\varphi = (2xy+3x^2,\, x^2-\sin y)^\top = \mathbf{F}\) birebir tutuyor!</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: Hauptsatz İle İntegral Değeri">
      Başlangıç \(\gamma(0) = (0,0)\) ve bitiş \(\gamma(1) = (1,\pi)\) olduğundan \(\cos\pi = -1\) ve \(\cos 0 = +1\) değerlerini yerine koyalım:
      \[
        \begin{aligned}
          \int_\gamma \mathbf{F}\cdot d\mathbf{x}
          &= \varphi(1,\pi) - \varphi(0,0) \\
          &= \left(1^2\cdot\pi + 1^3 + \cos\pi\right) - \left(0^2\cdot 0 + 0^3 + \cos 0\right) \\
          &= \bigl(\pi + 1 + (-1)\bigr) - (0 + 0 + 1)
          = \pi - 1.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\cos 0 = 1\) değerini sıfır sanmak klasik tuzaktır — \(\varphi(0,0) = 1\) olduğu için sonuçtan \(1\) çıkardık!</div>
    </div>
    <div class="step-item" data-step-title="4. Adım: El İle Sağlama — Eksenler Boyunca Kırık Yol">
      Yol bağımsızlığı gereği \((0,0) \xrightarrow{\gamma_1} (1,0) \xrightarrow{\gamma_2} (1,\pi)\) kırık çizgisi aynı sonucu vermeli:
      \[
        \begin{aligned}
          \gamma_1(x) &= (x,0)^\top,\; \dot{\gamma}_1 = (1,0)^\top,\; x \in [0,1]: &
          \int_{\gamma_1} \mathbf{F}\cdot d\mathbf{x} &= \int_0^1 (2x\cdot 0 + 3x^2)\,dx = \Bigl[x^3\Bigr]_0^1 = 1^3 - 0^3 = 1, \\
          \gamma_2(y) &= (1,y)^\top,\; \dot{\gamma}_2 = (0,1)^\top,\; y \in [0,\pi]: &
          \int_{\gamma_2} \mathbf{F}\cdot d\mathbf{x} &= \int_0^\pi (1^2 - \sin y)\,dy = \Bigl[y + \cos y\Bigr]_0^\pi \\
          &&&= (\pi + \cos\pi) - (0 + \cos 0) = (\pi - 1) - (0 + 1) = \pi - 2.
        \end{aligned}
      \]
      İki parçayı toplayalım: \(1 + (\pi - 2) = \mathbf{\pi - 1}\) ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki tamamen bağımsız yöntem aynı \(\pi - 1\) sonucunu vererek hem potansiyeli hem \(\cos 0 = 1\) işaretini %100 doğruladı.</div>
    </div>
  </div>

  <!-- PROBLEM 4 (KAP 2) -->
  <h3>Problem 4 (Kap. 2.3, S. 17–20): Delikli Bölgede Girdap Alanı &amp; Homotopi (Bsp 2.12 Klasiği)</h3>
  <p>\(D = \mathbb{R}^2 \setminus \{\mathbf{0}\}\) üzerinde \(\mathbf{F}(x,y) = \left(\dfrac{-y}{x^2+y^2} + 2x,\; \dfrac{x}{x^2+y^2} + 3y^2\right)^\top\) alanı veriliyor. (a) \(D\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) olduğunu gösteriniz. (b) Orijin merkezli \(R=3\) yarıçaplı CCW çember \(\gamma_3\) ve \((5,0)\) merkezli \(r=1\) yarıçaplı CCW çember \(\gamma_{\text{dış}}\) boyunca \(\oint \mathbf{F}\cdot d\mathbf{x}\) integrallerini hesaplayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Alanı Girdap + Gradyan Olarak Parçalama">
      \(\mathbf{F} = \mathbf{F}_W + \mathbf{F}_P\) yazalım; burada \(\mathbf{F}_W(x,y) = \frac{1}{x^2+y^2}(-y, x)^\top\) (Bsp 2.12 girdap alanı) ve \(\mathbf{F}_P(x,y) = (2x, 3y^2)^\top = \nabla(x^2 + y^3)\).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Gradyan kısmı \(\mathbf{F}_P\) tüm \(\mathbb{R}^2\)'de tanımlı bir potansiyel alan olduğu için hem rotasyonu sıfırdır hem de her kapalı eğride integrali sıfırdır!</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: Bölüm Kuralı İle rot F = 0 Kanıtı">
      \(\operatorname{rot}\mathbf{F}_P = \partial_x(3y^2) - \partial_y(2x) = 0 - 0 = 0\). Girdap kısmı \(\mathbf{F}_W\) için bölüm kuralını \(\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}\) her iki bileşende açıkça uygulayalım:
      \[
        \begin{aligned}
          \frac{\partial}{\partial x}\!\left(\frac{x}{x^2+y^2}\right)
          &= \frac{1\cdot(x^2+y^2) - x\cdot(2x)}{(x^2+y^2)^2}
          = \frac{x^2 + y^2 - 2x^2}{(x^2+y^2)^2}
          = \frac{y^2 - x^2}{(x^2+y^2)^2}, \\
          \frac{\partial}{\partial y}\!\left(\frac{-y}{x^2+y^2}\right)
          &= \frac{(-1)\cdot(x^2+y^2) - (-y)\cdot(2y)}{(x^2+y^2)^2}
          = \frac{-x^2 - y^2 + 2y^2}{(x^2+y^2)^2}
          = \frac{y^2 - x^2}{(x^2+y^2)^2}.
        \end{aligned}
      \]
      Farkları: \(\operatorname{rot}\mathbf{F}_W = \frac{y^2-x^2}{(x^2+y^2)^2} - \frac{y^2-x^2}{(x^2+y^2)^2} = 0 \implies \operatorname{rot}\mathbf{F} = 0\) (tüm \(D\)'de).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her iki kısmi türevin işaretini adım adım açarak \(\operatorname{rot}\mathbf{F}=0\) eşitliğini gösterdik; ancak \(D = \mathbb{R}^2\setminus\{\mathbf{0}\}\) delikli olduğu için hemen sıfır diyemeyiz!</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: Orijini Saran γ₃ (R = 3) Çevrimi">
      \(\gamma_3(t) = (3\cos t,\, 3\sin t)^\top\), \(t \in [0, 2\pi]\), hızı \(\dot{\gamma}_3(t) = (-3\sin t,\, 3\cos t)^\top\). Eğri üzerinde \(x = 3\cos t\), \(y = 3\sin t\) olduğundan payda \(x^2 + y^2 = 9\cos^2 t + 9\sin^2 t = 9(\cos^2 t + \sin^2 t) = 9\) ve \((-y,\, x)^\top = (-3\sin t,\, 3\cos t)^\top\) olur.<br>
      Kapalı yolda \(\oint_{\gamma_3} \nabla(x^2+y^3)\cdot d\mathbf{x} = 0\) düşer. Girdap kısmı:
      \[
        \begin{aligned}
          \oint_{\gamma_3} \mathbf{F}_W\cdot d\mathbf{x}
          &= \int_0^{2\pi} \frac{1}{9}\begin{pmatrix}-3\sin t \\ 3\cos t\end{pmatrix}\cdot\begin{pmatrix}-3\sin t \\ 3\cos t\end{pmatrix}dt \\
          &= \int_0^{2\pi} \frac{(-3\sin t)(-3\sin t) + (3\cos t)(3\cos t)}{9}\,dt \\
          &= \int_0^{2\pi} \frac{9\sin^2 t + 9\cos^2 t}{9}\,dt
          = \int_0^{2\pi} \frac{9(\sin^2 t + \cos^2 t)}{9}\,dt
          = \int_0^{2\pi} 1\,dt = \Bigl[t\Bigr]_0^{2\pi} = \mathbf{2\pi}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yarıçap \(R=3\) tamamen sadeleşti! Homotopi değişmezliği gereği orijini CCW yönünde 1 kez saran HER basit kapalı eğri tam \(2\pi\) verir.</div>
    </div>
    <div class="step-item" data-step-title="4. Adım: Orijini İçermeyen γ_dış Çevrimi (Poincaré!)">
      Merkezi \((5,0)\) ve yarıçapı \(r=1\) olan \(\gamma_{\text{dış}}\) çemberindeki her nokta \(x \in [4, 6] > 0\) sağ yarı düzlemi \(U_+ = \{(x,y) : x > 0\} \subset D\) içinde kalır.<br>
      \(U_+\) konvekstir (dolayısıyla yıldız bölgedir) ve \(\operatorname{rot}\mathbf{F} = 0\)'dır \(\implies\) Poincaré Lemması gereği \(\mathbf{F}\) bu alt bölgede bir potansiyele sahiptir (hatta \(\varphi = \arctan(y/x) + x^2 + y^3\)) ve kapalı çevrim integrali:
      \[ \oint_{\gamma_{\text{dış}}} \mathbf{F}\cdot d\mathbf{x} = \mathbf{0}! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Deliğin (orijinin) dışarıda kalması sayesinde eğriyi içine alan bir yıldız bölge \(U_+\) seçip hiç integral hesabı yapmadan kesin \(0\) sonucuna ulaştık!</div>
    </div>
  </div>

  <!-- PROBLEM 5 (KAP 3) -->
  <h3>Problem 5 (Kap. 3.1–3.2, S. 21–24): Değişken Sınırlı Leibniz Kuralı &amp; Yerel Majorante</h3>
  <p>(a) \(F(y) = \displaystyle\int_y^{y^2} e^{-xy}\,dx\) (\(y > 0\)) için \(F'(y)\) ifadesini Leibniz kuralı (Satz 3.3 — Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\)) ile çıkarınız ve \(F'(1)\) değerini hesaplayınız. (b) \(G(x) = \displaystyle\int_0^\infty e^{-xt}\cos(t)\,dt\) (\(x > 0\)) fonksiyonunun sürekli türevlenebilir olduğunu yerel bir Majorante ile gösteriniz (Satz 3.5 — Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir).</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: (a) Leibniz Kuralı Parçalarının Belirlenmesi">
      \(f(x,y) = e^{-xy}\), alt sınır \(\alpha(y) = y\) (\(\alpha'(y) = 1\)), üst sınır \(\beta(y) = y^2\) (\(\beta'(y) = 2y\)).<br>
      İntegrandın \(y\)'ye göre kısmi türevi (\(x\) sabit tutulur, zincir kuralı!):
      \[ \frac{\partial f}{\partial y}(x,y) = e^{-xy}\cdot\frac{\partial}{\partial y}(-xy) = -x\,e^{-xy}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Leibniz formülündeki üç terimi (integral içi türev, üst sınır, alt sınır) karıştırmadan önce tek tek listeledik.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: (a) F'(y) Formülü &amp; F'(1) Değerlendirmesi">
      Satz 3.3 (Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\)) formülüne \(f(\beta(y),y) = e^{-(y^2)\cdot y} = e^{-y^3}\) ve \(f(\alpha(y),y) = e^{-y\cdot y} = e^{-y^2}\) ifadelerini koyalım:
      \[
        \begin{aligned}
          F'(y)
          &= \int_y^{y^2} (-x\,e^{-xy})\,dx + e^{-y^2\cdot y}\cdot(2y) - e^{-y\cdot y}\cdot(1) \\
          &= -\int_y^{y^2} x\,e^{-xy}\,dx + 2y\,e^{-y^3} - e^{-y^2}.
        \end{aligned}
      \]
      Şimdi \(y = 1\) koyalım: alt ve üst sınırlar \(\alpha(1)=1\), \(\beta(1)=1^2=1\) çakıştığı için integral \(\int_1^1 (\dots)\,dx = 0\) olur!
      \[ F'(1) = 0 + 2(1)\,e^{-1^3} - e^{-1^2} = 2e^{-1} - e^{-1} = \mathbf{e^{-1} = \frac{1}{e}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(y=1\)'de integralin sıfırlanması sayesinde hiç kısmi integrasyon yapmadan sonucu tek satırda bulduk; alt sınırın eksi işareti olmasaydı \(3/e\) çıkıp yanlış olacaktı!</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: (a) El İle Sağlama — Önce İntegrali Alıp Sonra Türevleme">
      \(y > 0\) sabitken \(x\)'e göre ilkel fonksiyon \(\int e^{-xy}\,dx = -\frac{1}{y}e^{-xy}\) (kontrol: \(\partial_x(-\frac{1}{y}e^{-xy}) = -\frac{1}{y}(-y)e^{-xy} = e^{-xy}\) ✓!):
      \[ F(y) = \left[-\frac{1}{y}e^{-xy}\right]_{x=y}^{x=y^2} = \left(-\frac{1}{y}e^{-y^3}\right) - \left(-\frac{1}{y}e^{-y^2}\right) = \frac{e^{-y^2} - e^{-y^3}}{y}. \]
      Bölüm kuralıyla \(\left(\frac{N}{D}\right)' = \frac{N'D - ND'}{D^2}\) (\(N(y) = e^{-y^2} - e^{-y^3}\), \(D(y) = y\)) türev alalım:
      \[
        \begin{aligned}
          N'(y) &= e^{-y^2}\cdot(-2y) - e^{-y^3}\cdot(-3y^2) = -2y\,e^{-y^2} + 3y^2\,e^{-y^3}, \qquad D'(y) = 1, \\
          F'(y) &= \frac{\bigl(-2y\,e^{-y^2} + 3y^2\,e^{-y^3}\bigr)\cdot y - \bigl(e^{-y^2} - e^{-y^3}\bigr)\cdot 1}{y^2}, \\
          F'(1) &= \frac{\bigl(-2e^{-1} + 3e^{-1}\bigr)\cdot 1 - \bigl(e^{-1} - e^{-1}\bigr)}{1^2} = \frac{e^{-1} - 0}{1} = \mathbf{e^{-1}} \;\checkmark!
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Leibniz kuralının verdiği \(e^{-1}\) değerini doğrudan ilkel+türevle doğruladık.</div>
    </div>
    <div class="step-item" data-step-title="4. Adım: (b) Uneigentliches Parameterintegral İçin Yerel Majorante">
      Keyfi sabit bir \(x_0 > 0\) seçelim ve yerel komşuluk \(V(x_0) := \left(\frac{x_0}{2}, \infty\right)\) alalım. İntegrand \(h(x,t) = e^{-xt}\cos t\) için \(\partial_x h(x,t) = -t\,e^{-xt}\cos t\) süreklidir.<br>
      Tüm \(x \in V(x_0)\) (yani \(x > \frac{x_0}{2}\)) ve \(t \ge 0\) için \(|\cos t| \le 1\) ve \(-xt \le -\frac{x_0}{2}t \implies e^{-xt} \le e^{-\frac{x_0}{2}t}\) olduğundan:
      \[ \left|\frac{\partial h}{\partial x}(x,t)\right| = t\,e^{-xt}|\cos t| \le t\,e^{-\frac{x_0}{2}t} =: g(t). \]
      \(g(t)\) fonksiyonu \(x\)'ten bağımsızdır! Şimdi \(a := \frac{x_0}{2} > 0\) için \(\int_0^\infty t\,e^{-at}\,dt\) integralini <strong>kısmi integrasyonla</strong> (\(u = t \implies u' = 1\), \(v' = e^{-at} \implies v = -\frac{1}{a}e^{-at}\)) adım adım hesaplayalım:
      \[
        \begin{aligned}
          \int_0^\infty t\,e^{-at}\,dt
          &= \left[t\cdot\left(-\frac{1}{a}e^{-at}\right)\right]_0^\infty - \int_0^\infty 1\cdot\left(-\frac{1}{a}e^{-at}\right)dt \\
          &= \underbrace{\lim_{t\to\infty}\left(-\frac{t}{a e^{at}}\right)}_{=\, 0 \text{ (L'Hôpital)}} - 0 + \frac{1}{a}\int_0^\infty e^{-at}\,dt \\
          &= \frac{1}{a}\left[-\frac{1}{a}e^{-at}\right]_0^\infty
          = \frac{1}{a}\left(0 - \left(-\frac{1}{a}\right)\right)
          = \frac{1}{a^2} = \frac{1}{(x_0/2)^2} = \frac{4}{x_0^2} < \infty.
        \end{aligned}
      \]
      Satz 3.5 (Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir) gereği \(G \in C^1((0,\infty))\) ve \(G'(x) = -\int_0^\infty t\,e^{-xt}\cos(t)\,dt\) olur!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tüm \((0,\infty)\)'da tek bir global Majorante yoktur (\(x \to 0^+\) bozulur); bu yüzden Bsp 3.8'deki gibi \(x_0\)'ın solunda pozitif bir pay bırakarak \(V(x_0) = (x_0/2,\infty)\) yerel Majorante'si kurduk ve kısmi integrasyonun her terimini açtık.</div>
    </div>
  </div>

  <!-- PROBLEM 6 (KAP 3) -->
  <h3>Problem 6 (Kap. 3.3 &amp; 3.5, S. 25–29): Fubini İle Sıra Değiştirme (Typ I → Typ II)</h3>
  <p>\(I = \displaystyle\int_0^1 \int_y^1 e^{x^2}\,dx\,dy\) çift katlı integralini hesaplayınız ve sonucunuzu alan tahmini (Lemma 3.12 — çok katlı integralin doğrusallığı, monotonluğu ve standart tahmini: \(\left|\int_Q f\,d\mathbf{x}\right| \le \sup_Q |f|\cdot\operatorname{vol}(Q)\)) ile kontrol ediniz.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Neden Önce x İntegrali Alınamaz?">
      İç integral \(\int_y^1 e^{x^2}\,dx\) elemanter fonksiyonlarla çözülemez (ilkel fonksiyonu kapalı formda yoktur). Bu durum sınavda <strong>Fubini ile integral sırasını değiştirme</strong> sinyalidir!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınırları göz kararı yer değiştirmek yerine önce integrasyon bölgesini eşitsizliklerle eksiksiz yazmalıyız.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: Bölgeyi Typ I'den Okuyup Typ II'ye Çevirme">
      Verilen sınırlar (Typ I): \(0 \le y \le 1\) ve \(y \le x \le 1\). İki eşitsizliği tek zincirde birleştirirsek:
      \[ D = \left\{(x,y) \in \mathbb{R}^2 : 0 \le y \le x \le 1\right\}. \]
      Bu bölge köşeleri \((0,0), (1,0), (1,1)\) olan dik üçgendir (\(y = x\) doğrusunun altı!). Şimdi Typ II (dikey dilimler) olarak okuyalım: en dışta \(x\) sabit aralıkta <strong>\(0 \le x \le 1\)</strong> gezer; her sabit \(x\) için \(y\) altta \(0\)'dan üstte \(x\)'e gider (<strong>\(0 \le y \le x\)</strong>).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dış sınırların sabit sayılar (\(0\) ve \(1\)), iç sınırların dış değişkene bağlı (\(0\) ve \(x\)) olduğunu doğruladık.</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: Yeni Sırada İntegralin Tam Hesabı">
      Satz 3.9 (Fubini teoremi: kutu üzerinde sürekli \(f\) için \(\int_c^d\!\left(\int_a^b f\,dx\right)dy = \int_a^b\!\left(\int_c^d f\,dy\right)dx\)) / 3.18 (Fubini) ile sırayı değiştirip önce \(y\)'ye göre integral alalım (\(e^{x^2}\) ifadesi \(y\)'ye göre sabittir!):
      \[
        \begin{aligned}
          I &= \int_0^1 \left(\int_0^x e^{x^2}\,dy\right)dx
          = \int_0^1 e^{x^2}\left(\int_0^x 1\,dy\right)dx \\
          &= \int_0^1 e^{x^2}\Bigl[y\Bigr]_0^x\,dx
          = \int_0^1 e^{x^2}\,(x - 0)\,dx
          = \int_0^1 x\,e^{x^2}\,dx.
        \end{aligned}
      \]
      Şimdi \(u := x^2\) değişken değiştirmesi yapalım: \(\frac{du}{dx} = 2x \implies du = 2x\,dx \implies x\,dx = \frac{1}{2}\,du\). Yeni sınırlar: \(x = 0 \implies u = 0^2 = 0\) ve \(x = 1 \implies u = 1^2 = 1\):
      \[
        \begin{aligned}
          I &= \int_0^1 e^u \cdot \frac{1}{2}\,du
          = \frac{1}{2}\int_0^1 e^u\,du
          = \frac{1}{2}\Bigl[e^u\Bigr]_0^1 \\
          &= \frac{1}{2}\bigl(e^1 - e^0\bigr) = \mathbf{\frac{e - 1}{2}}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(y\) integrali başa tam olarak \(x\) çarpanını getirdi ve bu çarpan \(u=x^2\) türevi \(2x\,dx\)'i mükemmel tamamladı!</div>
    </div>
    <div class="step-item" data-step-title="4. Adım: El İle Sağlama — Lemma 3.12 (çok katlı integralin doğrusallığı, monotonluğu ve tahmini: |∫_Q f dx| ≤ sup|f|·vol(Q)) Alt/Üst Tahmini">
      Üçgenin alanı \(|D| = \frac{1\cdot 1}{2} = \frac{1}{2}\)'dir. \(x \in [0,1]\) üzerinde \(1 = e^0 \le e^{x^2} \le e^1 = e\) olduğundan:
      \[ \frac{1}{2} = 1\cdot|D| \le I \le e\cdot|D| = \frac{e}{2} \approx 1{,}36. \]
      Bulduğumuz \(\frac{e-1}{2} \approx \frac{2{,}718 - 1}{2} = 0{,}859\) tam aralığın ortasındadır ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İşaret veya \(\frac{1}{2}\) faktörü hatası yapsaydık sonuç \(\frac{1}{2}\) ile \(\frac{e}{2}\) dışına taşacaktı.</div>
    </div>
  </div>

  <!-- PROBLEM 7 (KAP 4) -->
  <h3>Problem 7 (Kap. 4.1, S. 31–33): 2B Stokes (Greensche Formel) İle Zor Çevrim İntegrali</h3>
  <p>\(\mathbf{F}(x,y) = \left(e^{x^2} - 3y,\; x^3 + \cos(y^2)\right)^\top\) vektör alanının, birim disk \(D = \{(x,y)\in\mathbb{R}^2 : x^2+y^2 \le 1\}\) pozitif yönlü sınırı \(\partial D\) (CCW) boyunca \(\oint_{\partial D} \mathbf{F}\cdot d\mathbf{x}\) integralini hesaplayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: 2B Stokes / Green Seçimi &amp; rot F Hesabı">
      Sınırda \(x = \cos t, y = \sin t\) koymak \(e^{\cos^2 t}\) gibi çözümsüz terimler üretir. \(D\) düzenli bölge, \(\partial D\) pozitif yönlü (CCW) ve \(\mathbf{F} \in C^1(\mathbb{R}^2)\) olduğundan Satz 4.3 (2B Stokes) uygulayalım:
      \[ \operatorname{rot}\mathbf{F} = \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial}{\partial x}\!\left(x^3 + \cos(y^2)\right) - \frac{\partial}{\partial y}\!\left(e^{x^2} - 3y\right) = 3x^2 - (-3) = 3x^2 + 3. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece \(x\)'e bağlı \(e^{x^2}\) ile sadece \(y\)'ye bağlı \(\cos(y^2)\) çapraz türevlerde sıfırlanarak tamamen yok oldu! Ayrıca \(-(-3) = +3\) çift eksi işaretine dikkat ettik.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: Kutupsal Koordinatlar İle Alan İntegrali">
      Satz 4.3 (düzlemde Stokes teoremi: \(\iint_D \operatorname{rot}\mathbf{F}\,dx\,dy = \oint_{\partial D} \mathbf{F}\cdot d\mathbf{x}\)) gereği \(\oint_{\partial D} \mathbf{F}\cdot d\mathbf{x} = \iint_D (3x^2 + 3)\,dx\,dy\). Birim diskte \(x = r\cos\theta\), \(y = r\sin\theta\) (\(0 \le r \le 1\), \(0 \le \theta \le 2\pi\)), alan elemanı \(dx\,dy = r\,dr\,d\theta\) (Jacobi determinantı \(r\)!):
      \[
        \begin{aligned}
          I &= \int_0^{2\pi}\int_0^1 \bigl(3r^2\cos^2\theta + 3\bigr)\,r\,dr\,d\theta \\
          &= \int_0^{2\pi}\int_0^1 3r^3\cos^2\theta\,dr\,d\theta + \int_0^{2\pi}\int_0^1 3r\,dr\,d\theta \\
          &= 3\left(\int_0^1 r^3\,dr\right)\left(\int_0^{2\pi} \cos^2\theta\,d\theta\right) + 3\left(\int_0^1 r\,dr\right)\left(\int_0^{2\pi} 1\,d\theta\right).
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(r\) Jacobian çarpanını parantezin iki terimine de dağıttık (\(3r^2\cdot r = 3r^3\) ve \(3\cdot r = 3r\)); değişkenler dikdörtgen sınırlar üzerinde çarpım biçiminde ayrıldığı için her terimi iki tek değişkenli integralin çarpımına böldük.</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: Tek Değişkenli İntegrallerin Tam Hesabı">
      Dört tek değişkenli integrali tek tek değerlendirelim (\(\cos^2\theta = \frac{1 + \cos(2\theta)}{2}\) yarım açı özdeşliğiyle):
      \[
        \begin{aligned}
          \int_0^1 r^3\,dr &= \left[\frac{r^4}{4}\right]_0^1 = \frac{1^4}{4} - 0 = \frac{1}{4}, \qquad
          \int_0^1 r\,dr = \left[\frac{r^2}{2}\right]_0^1 = \frac{1}{2}, \qquad
          \int_0^{2\pi} 1\,d\theta = 2\pi, \\
          \int_0^{2\pi} \cos^2\theta\,d\theta
          &= \int_0^{2\pi} \frac{1 + \cos(2\theta)}{2}\,d\theta
          = \left[\frac{\theta}{2} + \frac{\sin(2\theta)}{4}\right]_0^{2\pi} \\
          &= \left(\frac{2\pi}{2} + \frac{\sin(4\pi)}{4}\right) - \left(0 + \frac{\sin 0}{4}\right) = \pi - 0 = \pi.
        \end{aligned}
      \]
      Hepsini yerine koyup ortak payda \(4\)'te toplayalım:
      \[ I = 3\cdot\frac{1}{4}\cdot\pi + 3\cdot\frac{1}{2}\cdot 2\pi = \frac{3\pi}{4} + 3\pi = \frac{3\pi}{4} + \frac{12\pi}{4} = \mathbf{\frac{15\pi}{4}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çift açı özdeşliğiyle \(\int_0^{2\pi}\cos^2\theta\,d\theta = \pi\) değerini sıfırdan türettik (hızlı simetri kontrolü: \(\cos^2+\sin^2=1\) ortalaması \(\frac{1}{2}\), \(2\pi \cdot \frac{1}{2} = \pi\)!). İkinci terimdeki \(3\cdot\frac{1}{2}\cdot 2\pi = 3\pi\) aynı zamanda \(3\cdot |D|\)'dir!</div>
    </div>
    <div class="step-item" data-step-title="4. Adım: El İle Sağlama — Alt/Üst Sınır Testi">
      Birim disk üzerinde \(0 \le x^2 \le 1 \implies 3 \le 3x^2 + 3 \le 6\). Disk alanı \(\pi\) olduğundan \(3\pi \le I \le 6\pi\) çıkmalıdır. Sonucumuz \(\frac{15\pi}{4} = 3{,}75\pi\) bu aralıktadır ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Eğer \(-(-3)\) yerine \(-3\) yazsaydık negatif bir değer bulup hatayı bu adımda anında yakalardık.</div>
    </div>
  </div>

  <!-- PROBLEM 8 (KAP 4) -->
  <h3>Problem 8 (Kap. 4.2, S. 33–34): Planimeter İle Elips Alanı &amp; 2B Gauß Akısı</h3>
  <p>(a) Yarı eksenleri \(a > 0, b > 0\) olan \(E = \left\{(x,y)\in\mathbb{R}^2 : \frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1\right\}\) elipsinin alanını Planimeter formülüyle (\(|D| = \frac{1}{2}\oint_{\partial D}(x\,dy - y\,dx)\)) bulunuz. (b) \(\mathbf{G}(x,y) = (2x + y^3,\; 5y - x^2)^\top\) alanının \(R = [0,2]\times[0,3]\) dikdörtgeninin dış normali \(\nu\) boyunca toplam akısı \(\oint_{\partial R} \mathbf{G}\cdot\nu\,ds\)'yi 2B Gauß teoremi (Satz 4.7: \(\iint_D \operatorname{div}\mathbf{G}\,d\mathbf{x} = \oint_{\partial D}\mathbf{G}\cdot\nu\,ds\)) ile hesaplayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: (a) Elips Sınırının Pozitif (CCW) Parametrizasyonu">
      Elips sınırını saat yönünün tersine (CCW, iç bölge solda!) parametrizasyonlayalım:
      \[ \gamma(t) = \begin{pmatrix} a\cos t \\ b\sin t \end{pmatrix}, \quad t \in [0, 2\pi] \quad \Longrightarrow \quad \dot{\gamma}(t) = \begin{pmatrix} -a\sin t \\ b\cos t \end{pmatrix}. \]
      (\(t=0\)'da \((a,0)\) noktasından yukarı \((0,b)\)'ye doğru gidiyor \(\implies\) CCW ✓!)
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yönelimi \(t=0\)'daki hız vektörü \((0,b)^\top\)'ye bakarak doğruladık; ters yön seçilseydi alan eksi çıkardı.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: (a) Planimeter Formülü (1/2 Faktörü!) &amp; Daire Sağlaması">
      Planimeter formülü \(|E| = \frac{1}{2}\oint_{\partial E} (x\,dy - y\,dx) = \frac{1}{2}\int_0^{2\pi} \big(x(t)\dot{y}(t) - y(t)\dot{x}(t)\big)\,dt\):
      \[
        \begin{aligned}
          x(t)\dot{y}(t) - y(t)\dot{x}(t)
          &= (a\cos t)(b\cos t) - (b\sin t)(-a\sin t) \\
          &= ab\cos^2 t + ab\sin^2 t
          = ab\bigl(\cos^2 t + \sin^2 t\bigr) = ab\cdot 1 = ab, \\
          |E| &= \frac{1}{2}\int_0^{2\pi} ab\,dt
          = \frac{ab}{2}\Bigl[t\Bigr]_0^{2\pi}
          = \frac{ab}{2}(2\pi - 0) = \mathbf{\pi a b}.
        \end{aligned}
      \]
      <strong>El ile sağlama:</strong> \(a = b = R\) özel durumunda elips yarıçapı \(R\) olan daireye dönüşür ve formül \(\pi R^2\) verir ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{2}\) faktörünü unutmuş olsaydık daire kontrolünde \(2\pi R^2\) çıkıp hatayı anında yakalardık!</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: (b) 2B Gauß Teoremi (Satz 4.7: ∬ div G dx = ∮ G·ν ds) İle Net Akı">
      Dikdörtgenin 4 kenarında ayrı ayrı normal integral almak yerine 2B Gauß teoremini uygulayalım:
      \[ \oint_{\partial R} \mathbf{G}\cdot\nu\,ds = \iint_R \operatorname{div}\mathbf{G}(x,y)\,dx\,dy. \]
      Divergenz hesabı (\(y^3\) terimi \(x\)'e göre, \(-x^2\) terimi \(y\)'ye göre sabittir!):
      \[ \operatorname{div}\mathbf{G} = \frac{\partial (2x+y^3)}{\partial x} + \frac{\partial (5y-x^2)}{\partial y} = (2 + 0) + (5 - 0) = 7. \]
      \(R = [0,2]\times[0,3]\) dikdörtgeninde integral:
      \[ \oint_{\partial R} \mathbf{G}\cdot\nu\,ds = \int_0^3 \int_0^2 7\,dx\,dy = 7 \cdot \Bigl[x\Bigr]_0^2 \cdot \Bigl[y\Bigr]_0^3 = 7 \cdot 2 \cdot 3 = \mathbf{42}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 4 kenarlı karmaşık akı integralini 2 satırda sabit bir alan integraline indirgedik (üstelik \(y^3\) ve \(-x^2\) terimleri divergenzde tamamen sıfırlandı!).</div>
    </div>
  </div>

  <!-- PROBLEM 9 (KAP 7) -->
  <h3>Problem 9 (Kap. 7.1–7.2, S. 53–55): Düzgün Yakınsaklık Testi &amp; İntegral–Limit Değişimi</h3>
  <p>\(I = [0,1]\) aralığında \(f_n(x) = \dfrac{x}{1 + nx^2}\) (\(n \in \mathbb{N}\)) fonksiyon dizisi veriliyor. (a) Noktasal limit \(f(x)\)'i bulunuz. (b) \(\|f_n - f\|_{\sup}\) değerini tam olarak hesaplayıp yakınsamanın düzgün olup olmadığını kanıtlayınız. (c) \(\lim_{n\to\infty}\int_0^1 f_n(x)\,dx\) limitini Satz 7.6 (limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\)) ile bulup doğrudan integralle doğrulayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: (a) Noktasal Limit f(x)">
      Her sabit \(x \in [0,1]\) için \(n \to \infty\) limitini alalım:<br>
      • \(x = 0\): tüm \(n\) için \(f_n(0) = \frac{0}{1+0} = 0 \implies \lim f_n(0) = 0\).<br>
      • \(x \in (0, 1]\): \(x^2 > 0\) sabit olduğundan payda \(1 + nx^2 \to \infty \implies \lim_{n\to\infty} \frac{x}{1+nx^2} = 0\).<br>
      Sonuç: Noktasal limit fonksiyonu tüm \([0,1]\)'de <strong>\(f(x) \equiv 0\)</strong>'dır.
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x=0\) uç noktasını mutlaka ayrı inceledik; çünkü \(nx^2\) çarpımı \(x=0\)'da sıfır kalır.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: (b) Supremum Normu ||f_n − 0||_sup İçin Gerçek Tepe Noktası">
      \([0,1]\) üzerinde \(f_n(x) \ge 0\) olduğundan \(|f_n(x) - 0| = f_n(x)\). Maksimumu bulmak için bölüm kuralıyla \(\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}\) (\(u = x\), \(v = 1 + nx^2\)) türev alalım:
      \[ f_n'(x) = \frac{1\cdot(1 + nx^2) - x\cdot(2nx)}{(1 + nx^2)^2} = \frac{1 + nx^2 - 2nx^2}{(1 + nx^2)^2} = \frac{1 - nx^2}{(1 + nx^2)^2}. \]
      Kritik nokta (\(x \ge 0\) olduğundan yalnızca pozitif kök alınır):
      \[ f_n'(x) = 0 \iff 1 - nx^2 = 0 \iff x^2 = \frac{1}{n} \iff x_n^* = \frac{1}{\sqrt{n}}. \]
      Her \(n \ge 1\) için \(0 < \frac{1}{\sqrt{n}} \le 1\) olduğundan tepe noktası \([0,1]\) içindedir! (\(x < x_n^*\)'da \(1 - nx^2 > 0 \implies f_n' > 0\) artan, \(x > x_n^*\)'da \(1 - nx^2 < 0 \implies f_n' < 0\) azalan \(\implies\) global maksimum!).<br>
      Tepe değerini hesaplayalım:
      \[
        \begin{aligned}
          \|f_n - f\|_{\sup} &= f_n\!\left(\frac{1}{\sqrt{n}}\right)
          = \frac{1/\sqrt{n}}{1 + n\cdot \left(1/\sqrt{n}\right)^2}
          = \frac{1/\sqrt{n}}{1 + n \cdot \frac{1}{n}} \\
          &= \frac{1/\sqrt{n}}{1 + 1} = \frac{1/\sqrt{n}}{2} = \mathbf{\frac{1}{2\sqrt{n}}} \xrightarrow{n\to\infty} 0!
        \end{aligned}
      \]
      Sonuç: \(f_n \to 0\) dizisi \([0,1]\) üzerinde <strong>gleichmäßig konvergent</strong>'tir!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sabit bir \(x\)'te limitin \(0\) olması yetmez; \(x_n^* = 1/\sqrt{n}\) gibi kayan tepe noktalarının yüksekliğinin de sıfıra gittiğini kanıtlayarak düzgün yakınsaklığı kesinleştirdik.</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: (c) Satz 7.6 (limit–integral takası: [a,b]'de fₙ → f düzgün yakınsaksa lim ∫_a^b fₙ dx = ∫_a^b f dx) İle Limit–İntegral Değişimi &amp; Doğrudan Sağlama">
      Her \(f_n \in C^0([0,1])\) ve yakınsama düzgün olduğundan Satz 7.6 (limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\)) uygulanır:
      \[ \lim_{n\to\infty}\int_0^1 \frac{x}{1+nx^2}\,dx = \int_0^1 \left(\lim_{n\to\infty} f_n(x)\right)dx = \int_0^1 0\,dx = \mathbf{0}. \]
      <strong>Doğrudan sağlama:</strong> \(u := 1 + nx^2 \implies \frac{du}{dx} = 2nx \implies x\,dx = \frac{du}{2n}\). Sınırlar: \(x = 0 \implies u = 1 + 0 = 1\) ve \(x = 1 \implies u = 1 + n\):
      \[
        \begin{aligned}
          \int_0^1 \frac{x}{1+nx^2}\,dx
          &= \frac{1}{2n}\int_1^{1+n} \frac{du}{u}
          = \frac{1}{2n}\Bigl[\ln u\Bigr]_1^{1+n}
          = \frac{\ln(1+n) - \ln 1}{2n}
          = \frac{\ln(1+n)}{2n}, \\
          \lim_{n\to\infty} \frac{\ln(1+n)}{2n} &\stackrel{\text{L'H}}{=} \lim_{n\to\infty} \frac{\frac{1}{1+n}}{2} = \lim_{n\to\infty} \frac{1}{2(1+n)} = 0 \;\checkmark!
        \end{aligned}
      \]
      <em>(Bonus Tuzak Notu: \(f_n'(0) = \frac{1 - n\cdot 0}{(1 + n\cdot 0)^2} = 1 \not\to f'(0) = 0\) — yani \(f_n\) düzgün yakınsa da \(f_n'\) düzgün yakınsak DEĞİLDİR!)</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Teoremin verdiği \(0\) sonucunu açık logaritmik integralle ve L'Hôpital ile doğruladık; üstelik Satz 7.8 (limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\)) türev tuzağını canlı gördük.</div>
    </div>
  </div>

  <!-- PROBLEM 10 (KAP 7) -->
  <h3>Problem 10 (Kap. 7.3, S. 56–57): Weierstraß M-Test &amp; Cauchy-Hadamard Kuvvet Serisi</h3>
  <p>(a) \(S(x) = \displaystyle\sum_{k=1}^\infty \frac{\cos(kx)}{k^2 + x^2}\) fonksiyon serisinin tüm \(\mathbb{R}\) üzerinde düzgün yakınsadığını ve sürekli olduğunu kanıtlayınız. (b) \(P(x) = \displaystyle\sum_{k=1}^\infty \frac{2^k}{k}(x - 3)^k\) kuvvet serisinin yakınsama yarıçapı \(R\)'yi ve tüm yakınsama kümesini (uç noktalar dahil!) bulunuz.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: (a) Weierstraß M-Testi İle Majorante Kurulumu">
      Her \(x \in \mathbb{R}\) ve \(k \ge 1\) için \(|\cos(kx)| \le 1\) ve \(k^2 + x^2 \ge k^2 > 0\) olduğundan:
      \[ \left|\frac{\cos(kx)}{k^2 + x^2}\right| \le \frac{1}{k^2} =: M_k. \]
      Sayısal seri \(\sum_{k=1}^\infty M_k = \sum_{k=1}^\infty \frac{1}{k^2} < \infty\) yakınsaktır (\(p=2 > 1\) harmonik \(p\)-serisi).<br>
      Satz 7.9 (Weierstraß M-Test) gereği \(S(x)\) tüm \(\mathbb{R}\)'de <strong>düzgün (ve mutlak) yakınsar</strong>! Her \(u_k(x) = \frac{\cos(kx)}{k^2+x^2}\) sürekli olduğundan Satz 7.4 (limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir) gereği toplam fonksiyon \(S(x)\) de tüm \(\mathbb{R}\)'de <strong>süreklidir</strong>!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(M_k\) sınırının kesinlikle \(x\)'ten bağımsız olması şarttır; \(x^2 \ge 0\) terimini paydadan atarak \(x\)'i tamamen ortadan kaldırdık.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: (b) Cauchy-Hadamard İle Yakınsama Yarıçapı R">
      Merkez \(x_0 = 3\), katsayılar \(a_k = \frac{2^k}{k}\) (\(k \ge 1\)). \(k\). kök limitini alalım (\(\lim_{k\to\infty} k^{1/k} = 1\) temel limiti kullanılır):
      \[ |a_k|^{1/k} = \left(\frac{2^k}{k}\right)^{1/k} = \frac{(2^k)^{1/k}}{k^{1/k}} = \frac{2}{k^{1/k}} \xrightarrow{k\to\infty} \frac{2}{1} = 2. \]
      Cauchy-Hadamard formülü: \(R = \dfrac{1}{\limsup_{k\to\infty} |a_k|^{1/k}} = \mathbf{\dfrac{1}{2}}\).<br>
      <em>Oran testi sağlaması:</em> \(\left|\frac{a_k}{a_{k+1}}\right| = \frac{2^k / k}{2^{k+1}/(k+1)} = \frac{2^k}{2\cdot 2^k}\cdot\frac{k+1}{k} = \frac{1}{2}\left(1 + \frac{1}{k}\right) \xrightarrow{k\to\infty} \frac{1}{2}\) ✓!<br>
      Açık yakınsama aralığının uçları: \(3 - \frac{1}{2} = \frac{6 - 1}{2} = \frac{5}{2}\) ve \(3 + \frac{1}{2} = \frac{6 + 1}{2} = \frac{7}{2}\); dolayısıyla seri \(\left(\frac{5}{2},\; \frac{7}{2}\right)\) içinde kesinlikle yakınsar, dışarıda ıraksar.
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem kök (Cauchy-Hadamard) hem oran testiyle aynı \(R = \frac{1}{2}\) değerini doğrulayıp açık aralığın uçlarını payda eşitleyerek bulduk!</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: (b) Uç Noktaların Tek Tek İncelenmesi (Klausur Zorunlu!)">
      • <strong>Sağ uç \(x = \frac{7}{2}\)</strong> (\(x - 3 = \frac{7}{2} - \frac{6}{2} = +\frac{1}{2}\)):
      \[ \sum_{k=1}^\infty \frac{2^k}{k}\left(\frac{1}{2}\right)^k = \sum_{k=1}^\infty \frac{\left(2\cdot\frac{1}{2}\right)^k}{k} = \sum_{k=1}^\infty \frac{1^k}{k} = \sum_{k=1}^\infty \frac{1}{k} = \infty \quad \text{(Harmonik seri: IRAKSAK ✗)}. \]
      • <strong>Sol uç \(x = \frac{5}{2}\)</strong> (\(x - 3 = \frac{5}{2} - \frac{6}{2} = -\frac{1}{2}\)):
      \[ \sum_{k=1}^\infty \frac{2^k}{k}\left(-\frac{1}{2}\right)^k = \sum_{k=1}^\infty \frac{\left(2\cdot\bigl(-\frac{1}{2}\bigr)\right)^k}{k} = \sum_{k=1}^\infty \frac{(-1)^k}{k} \quad \text{(Leibniz kriteri: } \tfrac{1}{k} \downarrow 0 \implies \text{YAKINSAK ✓)}. \]
      <strong>Tam yakınsama kümesi:</strong> \(\mathbf{K = \left[\frac{5}{2},\; \frac{7}{2}\right)}\)!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Uç noktaları kontrol etmeden sadece \((\frac{5}{2}, \frac{7}{2})\) yazmak HÖMA 3'te en az 2 puan kaybettirir — sol uç kapalı, sağ uç açıktır!</div>
    </div>
  </div>

  <!-- PROBLEM 11 (KAP 8) -->
  <h3>Problem 11 (Kap. 8.1 &amp; 8.5, S. 61–64, 73–75): Kare Dalga Fourier Serisi, Sıçrama Limiti &amp; Parseval</h3>
  <p>\(2\pi\)-periyodik olarak uzatılan \(f(x) = \begin{cases} -1, & -\pi < x < 0 \\ +1, & 0 < x < \pi \end{cases}\) (ve \(f(0) = f(\pm\pi) = 0\)) kare dalgası için: (a) Reel Fourier serisini bulunuz. (b) Satz 8.21 ile \(x=0\) ve \(x=\frac{\pi}{2}\) değerlerini inceleyip Leibniz \(\frac{\pi}{4}\) serisini çıkarınız. (c) Parseval özdeşliğiyle \(\sum_{m=0}^\infty \frac{1}{(2m+1)^2}\) toplamını bulunuz.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: (a) Parite Analizi &amp; Fourier Katsayıları">
      Her \(x \in (-\pi,\pi)\) için \(f(-x) = -f(x)\) yani \(f\) <strong>ungerade (tek)</strong> fonksiyondur \(\implies\) Lemma 8.6 (Fourier hesap kuralları: gerçel \(f \Rightarrow c_{-k}=\overline{c_k}\); çift \(\Rightarrow b_k=0\); tek \(\Rightarrow a_k=0\); öteleme \(f(x+\tau)\mapsto e^{ik\tau}c_k\); türev \(f'\mapsto ik\,c_k\)) gereği <strong>tüm \(a_k = 0\) (\(k \ge 0\))</strong>!<br>
      \(b_k\) hesabında integrand \(g(x) = f(x)\sin(kx)\) için \(g(-x) = f(-x)\sin(-kx) = (-f(x))(-\sin(kx)) = +g(x)\) yani <strong>çift fonksiyon</strong>dur; dolayısıyla \([-\pi,\pi]\) integrali \(2\times [0,\pi]\) olur ve \((0,\pi)\)'de \(f(x) = +1\):
      \[
        \begin{aligned}
          b_k &= \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(kx)\,dx
          = \frac{2}{\pi}\int_0^\pi 1\cdot\sin(kx)\,dx
          = \frac{2}{\pi}\left[-\frac{\cos(kx)}{k}\right]_0^\pi \\
          &= \frac{2}{\pi}\left(-\frac{\cos(k\pi)}{k} - \left(-\frac{\cos 0}{k}\right)\right)
          = \frac{2}{\pi k}\bigl(\cos 0 - \cos(k\pi)\bigr)
          = \frac{2}{\pi k}\bigl(1 - (-1)^k\bigr).
        \end{aligned}
      \]
      • Çift \(k = 2m\): \((-1)^{2m} = +1 \implies 1 - 1 = 0 \implies b_{2m} = 0\).<br>
      • Tek \(k = 2m+1\): \((-1)^{2m+1} = -1 \implies 1 - (-1) = 2 \implies b_{2m+1} = \dfrac{2 \cdot 2}{\pi(2m+1)} = \dfrac{4}{\pi(2m+1)}\).<br>
      Seri: \(\displaystyle (Tf)(x) = \frac{4}{\pi}\sum_{m=0}^\infty \frac{\sin\big((2m+1)x\big)}{2m+1}\).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce simetriye bakarak \(a_k\) integrallerinin tamamını sıfırladık ve \([-\pi,\pi]\) yerine \([0,\pi]\) üzerinde çalışarak işaret hatası riskini yarıya indirdik.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: (b) Satz 8.21 (noktasal yakınsaklık teoremi: parçalı C¹ periyodik f için T_N f(x) → ½(f(x⁺)+f(x⁻))) Noktasal Limit &amp; Leibniz π/4 Serisi">
      \(f\) parçalı \(C^1\)'dir (\(f' \equiv 0\) her açık parçada). Satz 8.21 (noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)) gereği her \(x\)'te seri \(\frac{1}{2}(f(x^+)+f(x^-))\)'e yakınsar:<br>
      • <strong>\(x = 0\) (sıçrama):</strong> \(f(0^+) = +1\), \(f(0^-) = -1 \implies \frac{1}{2}(1 + (-1)) = \mathbf{0}\). (Seri de \(\sin 0 = 0\) verir ✓!)<br>
      • <strong>\(x = \frac{\pi}{2}\) (sürekli):</strong> \(f\!\left(\frac{\pi}{2}\right) = 1\) ve her \(m \in \mathbb{N}_0\) için \(\sin\!\left((2m+1)\frac{\pi}{2}\right) = \sin\!\left(m\pi + \frac{\pi}{2}\right) = (-1)^m\) (\(m=0 \to +1,\; m=1 \to -1,\; m=2 \to +1\)). İki tarafı \(\frac{\pi}{4}\) ile çarpalım:
      \[
        \begin{aligned}
          1 = f\!\left(\frac{\pi}{2}\right) &= \frac{4}{\pi}\sum_{m=0}^\infty \frac{(-1)^m}{2m+1} \\
          \implies \sum_{m=0}^\infty \frac{(-1)^m}{2m+1} &= 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots = \mathbf{\frac{\pi}{4}}!
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Süreklilik noktasında serinin tam \(f(x)\) değerine eşit olmasını kullanarak ünlü Leibniz serisini 2 satırda çıkardık.</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: (c) Parseval Özdeşliği İle Seri Toplamı">
      Reel Parseval özdeşliği (Bem. 8.14 — gerçel Parseval özdeşliği: \(\frac{a_0^2}{2} + \sum_{k=1}^\infty (a_k^2 + b_k^2) = \frac{1}{\pi}\int_0^{2\pi} |f(x)|^2\,dx\)): \(\dfrac{1}{\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx = \dfrac{a_0^2}{2} + \sum_{k=1}^{\infty}(a_k^2 + b_k^2)\).<br>
      • Sol taraf (\(x \neq 0, \pm\pi\) için \(|f(x)|^2 = (\pm 1)^2 = 1\)):
      \[ \frac{1}{\pi}\int_{-\pi}^{\pi} 1\,dx = \frac{1}{\pi}\Bigl[x\Bigr]_{-\pi}^{\pi} = \frac{\pi - (-\pi)}{\pi} = \frac{2\pi}{\pi} = \mathbf{2}. \]
      • Sağ taraf (\(a_k = 0\), \(b_{2m}=0\), \(b_{2m+1} = \frac{4}{\pi(2m+1)}\)):
      \[
        \begin{aligned}
          2 &= \sum_{m=0}^\infty \left(\frac{4}{\pi(2m+1)}\right)^2
          = \sum_{m=0}^\infty \frac{16}{\pi^2(2m+1)^2}
          = \frac{16}{\pi^2}\sum_{m=0}^\infty \frac{1}{(2m+1)^2} \\
          \implies \sum_{m=0}^\infty \frac{1}{(2m+1)^2} &= 2 \cdot \frac{\pi^2}{16} = \mathbf{\frac{\pi^2}{8}}!
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> El ile sağlama: \(\pi^2/8 \approx 9{,}87/8 \approx 1{,}234\); ilk üç terim \(1 + \frac{1}{9} + \frac{1}{25} = 1 + 0{,}111 + 0{,}04 = 1{,}151\) hızla \(1{,}234\)'e tırmanıyor ✓!</div>
    </div>
  </div>

  <!-- PROBLEM 12 (KAP 8) -->
  <h3>Problem 12 (Kap. 8.1 &amp; 8.5, S. 61–64, 74–75): Üçgen Dalga \(|x|\) Fourier Serisi &amp; Düzgün Yakınsaklık</h3>
  <p>\([-\pi,\pi]\) üzerinde \(f(x) = |x|\) şeklinde tanımlanan \(2\pi\)-periyodik üçgen dalga için: (a) Tüm Fourier katsayılarını (\(a_0, a_k, b_k\)) bulunuz. (b) Satz 8.25 (düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar) ile serinin tüm \(\mathbb{R}\)'de düzgün yakınsadığını gösteriniz. (c) \(x=0\) koyarak Problem 11'deki \(\frac{\pi^2}{8}\) toplamını bağımsız biçimde doğrulayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: (a) Çift Simetri &amp; Sabit Terim a₀/2">
      \(f(-x) = |-x| = |x| = f(x)\) yani \(f\) <strong>gerade (çift)</strong> fonksiyondur \(\implies\) <strong>tüm \(b_k = 0\) (\(k \ge 1\))</strong>!<br>
      \(a_0\) hesabında \(|x|\) çift olduğundan \([-\pi,\pi]\) integrali \(2\times [0,\pi]\) olur ve \([0,\pi]\)'de \(|x| = x\):
      \[ a_0 = \frac{1}{\pi}\int_{-\pi}^{\pi} |x|\,dx = \frac{2}{\pi}\int_0^\pi x\,dx = \frac{2}{\pi}\left[\frac{x^2}{2}\right]_0^\pi = \frac{2}{\pi}\left(\frac{\pi^2}{2} - 0\right) = \pi \quad \Longrightarrow \quad \mathbf{\frac{a_0}{2} = \frac{\pi}{2}}. \]
      (Sağlama: \(|x|\) üçgeninin \([0,\pi]\)'deki ortalama yüksekliği gerçekten \(\frac{0+\pi}{2} = \frac{\pi}{2}\)'dir ✓!)
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{a_0}{2}\) ortalamasını geometrik olarak üçgenin ortalama yüksekliğiyle hemen doğruladık.</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: (a) Kısmi İntegrasyon İle a_k (k ≥ 1)">
      \(|x|\cos(kx)\) çift fonksiyon olduğundan \(a_k = \dfrac{2}{\pi}\displaystyle\int_0^\pi x\cos(kx)\,dx\). Kısmi integrasyon (\(\int u\,v'\,dx = [u\,v] - \int u'\,v\,dx\)) için \(u = x \Rightarrow u' = 1\), \(v' = \cos(kx) \Rightarrow v = \dfrac{\sin(kx)}{k}\) seçelim:
      \[
        \begin{aligned}
          \int_0^\pi x\cos(kx)\,dx
          &= \left[\frac{x\sin(kx)}{k}\right]_0^\pi - \int_0^\pi 1\cdot\frac{\sin(kx)}{k}\,dx \\
          &= \left(\frac{\pi\sin(k\pi)}{k} - \frac{0\cdot\sin 0}{k}\right) - \frac{1}{k}\int_0^\pi \sin(kx)\,dx && \bigl(\sin(k\pi) = 0\;\forall k\in\mathbb{N}\bigr) \\
          &= 0 - \frac{1}{k}\left[-\frac{\cos(kx)}{k}\right]_0^\pi
          = +\frac{1}{k^2}\Bigl[\cos(kx)\Bigr]_0^\pi \\
          &= \frac{\cos(k\pi) - \cos 0}{k^2}
          = \frac{(-1)^k - 1}{k^2}.
        \end{aligned}
      \]
      Önündeki \(\frac{2}{\pi}\) ile çarpalım: \(a_k = \dfrac{2}{\pi}\cdot\dfrac{(-1)^k - 1}{k^2}\).<br>
      • Çift \(k = 2m\): \((-1)^{2m} - 1 = 1 - 1 = 0 \implies a_{2m} = 0\).<br>
      • Tek \(k = 2m+1\): \((-1)^{2m+1} - 1 = -1 - 1 = -2 \implies \mathbf{a_{2m+1} = \dfrac{2\cdot(-2)}{\pi(2m+1)^2} = -\dfrac{4}{\pi(2m+1)^2}}\).<br>
      Fourier serisi: \(\displaystyle (Tf)(x) = \frac{\pi}{2} - \frac{4}{\pi}\sum_{m=0}^\infty \frac{\cos\big((2m+1)x\big)}{(2m+1)^2}\).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çift eksi \(-\frac{1}{k}(-\frac{\cos kx}{k}) = +\frac{\cos kx}{k^2}\) geçişini açıkça yazarak \(a_{2m+1}\)'in <strong>negatif</strong> çıkması gerektiğini garantiye aldık (çünkü \(x=0\)'da \(|x|=0 < \frac{\pi}{2}\) olabilmesi için kosinüs terimleri çıkarılmalıdır!).</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: (b) Satz 8.25 (düzgün yakınsaklık teoremi: 2π-periyodik sürekli (f(0)=f(2π)) + parçalı C¹ ⇒ T_N f → f düzgün) Düzgün Yakınsama &amp; (c) x = 0 Sağlaması">
      1) \(f(x)=|x|\) aralığın içinde süreklidir. 2) Uç nokta periyodiklik kontrolü: \(f(-\pi) = |-\pi| = \pi = f(\pi)\) ✓ (sıçrama yok!). 3) \((-\pi,0)\)'da \(f'=-1\), \((0,\pi)\)'de \(f'=+1\) yani <strong>stückweise \(C^1\)</strong> ✓! Satz 8.25 (düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar) gereği seri tüm \(\mathbb{R}\)'de <strong>gleichmäßig konvergent</strong>'tir (ayrıca Weierstraß M-Testi: \(|a_{2m+1}\cos((2m+1)x)| \le \frac{4}{\pi(2m+1)^2}\) yakınsak!).<br>
      \(x = 0\) koyalım (\(\cos 0 = 1\) ve \(f(0) = |0| = 0\)):
      \[
        \begin{aligned}
          0 = f(0) &= \frac{\pi}{2} - \frac{4}{\pi}\sum_{m=0}^\infty \frac{1}{(2m+1)^2} \\
          \implies \frac{4}{\pi}\sum_{m=0}^\infty \frac{1}{(2m+1)^2} &= \frac{\pi}{2} \\
          \implies \sum_{m=0}^\infty \frac{1}{(2m+1)^2} &= \frac{\pi}{2} \cdot \frac{\pi}{4} = \frac{\pi^2}{8} \;\checkmark!
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Periyodik uç eşitliğini \(f(-\pi)=f(\pi)\) açıkça göstererek Satz 8.25'in (düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar) tüm koşullarını eksiksiz kanıtladık.</div>
    </div>
  </div>

  <!-- PROBLEM 13 (KAP 9) -->
  <h3>Problem 13 (Kap. 9.1–9.2, S. 82–87): Urnenmodell (iii), Toplam Olasılık &amp; Bayes Formülü</h3>
  <p>İki torba veriliyor: Torba \(B_1\)'de 4 kırmızı ve 2 mavi top (toplam 6); Torba \(B_2\)'de 2 kırmızı ve 4 mavi top (toplam 6) vardır. Bir deneyle önce \(\mathbb{P}(B_1) = \frac{1}{3}\) ve \(\mathbb{P}(B_2) = \frac{2}{3}\) olasılıklarıyla bir torba seçiliyor; ardından seçilen torbadan geri koymadan (sıra önemsiz!) <strong>2 top</strong> çekiliyor. \(A = \text{"Çekilen 2 topun ikisi de kırmızı"}\) olayı için: (a) \(\mathbb{P}(A\mid B_1)\) ve \(\mathbb{P}(A\mid B_2)\)'yi, (b) \(\mathbb{P}(A)\)'yı, (c) \(\mathbb{P}(B_1\mid A)\)'yı hesaplayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: (a) Urnenmodell (iii) İle Koşullu Olasılıklar">
      Geri koyma yok ve sıra önemsiz \(\implies\) <strong>Urnenmodell (iii)</strong> (\(\binom{n}{k}\))! Tüm kombinasyonları açıkça hesaplayalım:
      \[
        \begin{aligned}
          |\Omega| &= \binom{6}{2} = \frac{6!}{2!\,4!} = \frac{6\cdot 5}{2\cdot 1} = \frac{30}{2} = 15, \\
          \text{Torba } B_1\text{ (4 kırmızı): } \mathbb{P}(A \mid B_1) &= \frac{\binom{4}{2}}{\binom{6}{2}} = \frac{\frac{4\cdot 3}{2\cdot 1}}{15} = \frac{6}{15} = \frac{6 \div 3}{15 \div 3} = \mathbf{\frac{2}{5}}, \\
          \text{Torba } B_2\text{ (2 kırmızı): } \mathbb{P}(A \mid B_2) &= \frac{\binom{2}{2}}{\binom{6}{2}} = \frac{1}{15} = \mathbf{\frac{1}{15}}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sıralı çekimle de çapraz kontrol edebiliriz: \(B_1\)'de \(\frac{4}{6}\cdot\frac{3}{5} = \frac{12}{30} = \frac{2}{5}\) ✓; \(B_2\)'de \(\frac{2}{6}\cdot\frac{1}{5} = \frac{2}{30} = \frac{1}{15}\) ✓!</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: (b) Gesetz der totalen Wahrscheinlichkeit (Satz 9.14: Toplam Olasılık P(B)=∑P(B|Aᵢ)P(Aᵢ) & Bayes Formülü P(Aₖ|B)=P(B|Aₖ)P(Aₖ)/P(B))">
      \(B_1 \cap B_2 = \emptyset\) ve \(B_1 \cup B_2 = \Omega\) olduğundan toplam olasılık yasası uygulanır:
      \[
        \begin{aligned}
          \mathbb{P}(A)
          &= \mathbb{P}(A \mid B_1)\,\mathbb{P}(B_1) + \mathbb{P}(A \mid B_2)\,\mathbb{P}(B_2) \\
          &= \frac{6}{15}\cdot\frac{1}{3} + \frac{1}{15}\cdot\frac{2}{3}
          = \frac{6}{45} + \frac{2}{45} = \frac{6 + 2}{45} = \mathbf{\frac{8}{45}}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydaları \(\frac{6}{15}\) biçiminde sadeleştirmeden bırakmak ortak payda \(45\)'i zahmetsizce verdi (hesap makinesiz sınavda büyük hız kazandırır!).</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: (c) Formel von Bayes &amp; El İle Sağlama">
      2 kırmızı top gözlendiğinde bunun \(B_1\)'den gelmiş olma olasılığı (kesri ters çevirip çarparak \(45\)'leri sadeleştiriyoruz):
      \[
        \begin{aligned}
          \mathbb{P}(B_1 \mid A)
          &= \frac{\mathbb{P}(A \mid B_1)\,\mathbb{P}(B_1)}{\mathbb{P}(A)}
          = \frac{6/45}{8/45}
          = \frac{6}{\cancel{45}} \cdot \frac{\cancel{45}}{8}
          = \frac{6}{8} = \frac{6 \div 2}{8 \div 2} = \mathbf{\frac{3}{4} = 0{,}75}.
        \end{aligned}
      \]
      <strong>El ile sağlama:</strong> \(\mathbb{P}(B_2 \mid A) = \frac{2/45}{8/45} = \frac{2}{8} = \frac{1}{4}\); toplam \(\frac{3}{4} + \frac{1}{4} = 1\) ✓! Ayrıca \(B_1\)'in önsel olasılığı sadece \(\frac{1}{3}\)'tü, ama \(B_1\)'den 2 kırmızı çekmek \(B_2\)'ye göre 6 kat daha olası olduğundan kanıt sonrası \(\frac{3}{4}\)'e sıçraması sezgisel olarak tam tutarlıdır!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonsal olasılıkların toplamının \(1\) olduğunu ve yönün kanıtla uyumlu şekilde arttığını doğruladık.</div>
    </div>
  </div>

  <!-- PROBLEM 14 (KAP 9) -->
  <h3>Problem 14 (Kap. 9.3–9.5, S. 90–99): Sürekli Yoğunluk, \(\mathbb{E}, \operatorname{Var}\), Tschebyschew &amp; Unkorreliert \(\neq\) Unabhängig</h3>
  <p>Mutlak sürekli \(X\) rastgele değişkeni \(f_X(x) = \begin{cases} c(1 - x^2), & x \in [-1, 1] \\ 0, & \text{diğer} \end{cases}\) yoğunluğuna sahiptir. (a) \(c\) sabitini, \(\mathbb{E}(X)\)'i ve \(\operatorname{Var}(X)\)'i bulunuz. (b) \(\mathbb{P}(|X| \ge \frac{1}{2})\) için hem Tschebyschew üst sınırını (Satz 9.37 — Çebişev eşitsizliği: \(\mathbb{P}(|X-\mu| \ge \lambda) \le \frac{\sigma^2}{\lambda^2}\)) hem de tam olasılığı hesaplayıp karşılaştırınız. (c) \(Y = X^2\) için \(\operatorname{Cov}(X,Y) = 0\) olduğunu ama \(X\) ile \(Y\)'nin bağımsız olmadığını gösteriniz.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: (a) Normalizasyon Sabiti c (∫ f_X = 1)">
      \(f_X(x) \ge 0\) için \(c > 0\) olmalıdır. \(1-x^2\) çift fonksiyon olduğundan \([-1,1]\) integrali \(2\times [0,1]\) olur:
      \[
        \begin{aligned}
          1 &= \int_{-1}^{1} c(1 - x^2)\,dx
          = 2c\int_0^1 (1 - x^2)\,dx
          = 2c\left[x - \frac{x^3}{3}\right]_0^1 \\
          &= 2c\left[\left(1 - \frac{1^3}{3}\right) - (0 - 0)\right]
          = 2c\left(\frac{3}{3} - \frac{1}{3}\right)
          = 2c\cdot\frac{2}{3} = \frac{4c}{3} \implies \mathbf{c = \frac{3}{4}}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sağlama: \(f_X(0) = \frac{3}{4} \ge 0\), taban genişliği \(2\) olan parabol altı alan \(\frac{2}{3}\cdot\text{taban}\cdot\text{yükseklik} = \frac{2}{3}\cdot 2\cdot\frac{3}{4} = 1\) ✓!</div>
    </div>
    <div class="step-item" data-step-title="2. Adım: (a) Beklenti E(X) &amp; Varyans Var(X) (Verschiebungssatz)">
      • <strong>Beklenti \(\mathbb{E}(X)\):</strong> \(g(x) := \frac{3}{4}x(1-x^2)\) fonksiyonu için \(g(-x) = \frac{3}{4}(-x)(1 - (-x)^2) = -\frac{3}{4}x(1-x^2) = -g(x)\) (tek fonksiyon) ve aralık \([-1,1]\) simetrik olduğundan \(\mathbf{\mathbb{E}(X) = 0}\)!<br>
      • <strong>Varyans:</strong> Verschiebungssatz gereği \(\operatorname{Var}(X) = \mathbb{E}(X^2) - (\mathbb{E}(X))^2 = \mathbb{E}(X^2) - 0^2 = \mathbb{E}(X^2)\). İntegrand \(x^2(1-x^2) = x^2 - x^4\) çift fonksiyon olduğundan \([-1,1]\) yerine \(2\times [0,1]\) alırız:
      \[
        \begin{aligned}
          \operatorname{Var}(X)
          &= \int_{-1}^{1} x^2 \cdot \frac{3}{4}(1 - x^2)\,dx
          = 2\cdot\frac{3}{4}\int_0^1 (x^2 - x^4)\,dx \\
          &= \frac{3}{2}\left[\frac{x^3}{3} - \frac{x^5}{5}\right]_0^1
          = \frac{3}{2}\left(\frac{1}{3} - \frac{1}{5}\right)
          = \frac{3}{2}\left(\frac{5}{15} - \frac{3}{15}\right) \\
          &= \frac{3}{2}\cdot\frac{2}{15} = \frac{6}{30} = \mathbf{\frac{1}{5} = 0{,}2}.
        \end{aligned}
      \]
      Buradan \(\sigma^2 = \frac{1}{5}\) ve \(\sigma = \frac{1}{\sqrt{5}} \approx 0{,}447\).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çift/tek simetrisi sıfır hata ve hız sağladı; ayrıca \(|X|\le 1\) olduğu için \(\operatorname{Var}(X) \le 1\) olmalıydı ve \(0{,}2 \in [0,1]\) tamamen tutarlı ✓!</div>
    </div>
    <div class="step-item" data-step-title="3. Adım: (b) Tschebyschew Sınırı vs Tam Olasılık">
      \(\lambda = \frac{1}{2} = 0{,}5 > \sigma \approx 0{,}447\) olduğundan Tschebyschew anlamlı bir sınır (\(< 1\)) üretir:<br>
      • <strong>Tschebyschew üst sınırı:</strong>
      \[ \mathbb{P}\!\left(|X - 0| \ge \frac{1}{2}\right) \le \frac{\sigma^2}{\lambda^2} = \frac{1/5}{(1/2)^2} = \frac{1/5}{1/4} = \frac{1}{5}\cdot\frac{4}{1} = \mathbf{\frac{4}{5} = 0{,}80}. \]
      • <strong>Tam olasılık:</strong> \(\{|X| \ge \frac{1}{2}\} = \bigl[-1, -\frac{1}{2}\bigr] \cup \bigl[\frac{1}{2}, 1\bigr]\); \(f_X\) çift fonksiyon olduğu için iki kuyruğun alanı eşittir, yani \(2\int_{1/2}^{1} \frac{3}{4}(1 - x^2)\,dx\). Küp hesabında \(\frac{(1/2)^3}{3} = \frac{1/8}{3} = \frac{1}{24}\) olduğunu açıkça yazıp tüm kesirleri ortak payda \(24\)'e getirelim:
      \[
        \begin{aligned}
          \mathbb{P}\!\left(|X| \ge \frac{1}{2}\right)
          &= 2\cdot\frac{3}{4}\int_{1/2}^{1} (1 - x^2)\,dx
          = \frac{3}{2}\left[x - \frac{x^3}{3}\right]_{1/2}^{1} \\
          &= \frac{3}{2}\left[\left(1 - \frac{1}{3}\right) - \left(\frac{1}{2} - \frac{1}{24}\right)\right]
          = \frac{3}{2}\left[\frac{2}{3} - \left(\frac{12}{24} - \frac{1}{24}\right)\right] \\
          &= \frac{3}{2}\left(\frac{16}{24} - \frac{11}{24}\right)
          = \frac{3}{2}\cdot\frac{5}{24} = \frac{15}{48} = \frac{15 \div 3}{48 \div 3} = \mathbf{\frac{5}{16} = 0{,}3125}.
        \end{aligned}
      \]
      Karşılaştırma: Tam olasılık \(0{,}3125 \le 0{,}80\) Tschebyschew sınırının belirgin biçimde altındadır ✓!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydaları ortak \(24\)'e getirerek hesap makinesiz kesir çıkarmayı hatasız yaptık ve Tschebyschew'in her dağılımda geçerli ama muhafazakâr bir üst sınır olduğunu somut gördük.</div>
    </div>
    <div class="step-item" data-step-title="4. Adım: (c) Y = X² İçin Cov(X,Y) = 0 Ama Bağımlılık Kanıtı">
      • <strong>Kovaryans:</strong> \(XY = X \cdot X^2 = X^3\) olduğundan \(\operatorname{Cov}(X,Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y) = \mathbb{E}(X^3) - 0\cdot \mathbb{E}(X^2) = \mathbb{E}(X^3)\).<br>
      İntegrand \(h(x) := \frac{3}{4}x^3(1-x^2)\) için \(h(-x) = \frac{3}{4}(-x)^3(1 - (-x)^2) = -h(x)\) (tek fonksiyon) ve \([-1,1]\) simetrik \(\implies \mathbb{E}(X^3) = \int_{-1}^1 h(x)\,dx = 0 \implies \mathbf{\operatorname{Cov}(X,Y) = 0}\) (yani <strong>unkorreliert</strong>!).<br>
      • <strong>Bağımsızlık testi:</strong> \(A = \left\{|X| \le \frac{1}{2}\right\}\) ve \(B = \left\{Y > \frac{1}{4}\right\}\) olaylarını alalım.<br>
      (b) şıkkından \(\mathbb{P}(|X| \ge \frac{1}{2}) = \frac{5}{16}\) (sürekli ZV'de uç noktaların olasılığı \(0\)) olduğundan:
      \[
        \begin{aligned}
          \mathbb{P}(A) &= 1 - \mathbb{P}\!\left(|X| > \frac{1}{2}\right) = 1 - \frac{5}{16} = \frac{11}{16} > 0, \\
          \mathbb{P}(B) &= \mathbb{P}\!\left(X^2 > \frac{1}{4}\right) = \mathbb{P}\!\left(|X| > \frac{1}{2}\right) = \frac{5}{16} > 0, \\
          \mathbb{P}(A)\,\mathbb{P}(B) &= \frac{11}{16}\cdot\frac{5}{16} = \frac{55}{256} > 0.
        \end{aligned}
      \]
      Oysa \(|X| \le \frac{1}{2}\) iken her iki tarafın karesini alınca \(Y = X^2 \le \left(\frac{1}{2}\right)^2 = \frac{1}{4}\) olmak zorundadır; bu da \(B = \{Y > \frac{1}{4}\}\) ile çelişir! Yani \(A \cap B = \emptyset \implies \mathbb{P}(A \cap B) = 0 \neq \frac{55}{256} = \mathbb{P}(A)\mathbb{P}(B)\)!<br>
      <strong>Sonuç:</strong> \(X\) ve \(Y = X^2\) <strong>korelasyonsuzdur (unkorreliert) ama stochastisch ABHÄNGIG'dir!</strong>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sıfır kovaryansın yalnızca <em>doğrusal</em> ilişki yokluğunu gösterdiğini, \(Y=X^2\) gibi parabolik bir bağımlılığı yakalayamadığını tek bir açık karşı olay çiftiyle kanıtladık.</div>
    </div>
  </div>
</div>

<!-- LIVE RANDOM PROBLEM GENERATOR -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Canlı Rastgele HÖMA 3 Soru Üreteci (10 Kalıp • Sınırsız Pratik)</div>
      <div style="font-size:13px;color:var(--text-muted)">Kap. 1–4 ve 7–9'daki 10 temel sınav kalıbından yeni sayılarla hesap makinesiz çöz, adım adım çözümle doğrula!</div>
    </div>
    <span class="slide-badge">10 KALIP ÜRETEÇ</span>
  </div>
  <div id="practice-gen-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-hm3-practice" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 19: 35 SORULUK ZAMANLI HÖMA 3 KLAUSUR SİMÜLATÖRÜ (60 DK)
============================================================================ */
window.SECTIONS['sec-hm3-quiz'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">35 Soruluk HÖMA 3 Klausur Simülatörü (Kap. 1–4, 7–9)</span>
    <span class="hero-tag">60 Dakika Canlı Sayaç</span>
    <span class="hero-tag">Hesap Makinesiz • 5 Soru × 7 Bölüm</span>
  </div>
  <h1>Zamanlı HÖMA 3 Hauptklausur Deneme Sınavı (Kap. 1–4 &amp; 7–9)</h1>
  <p><strong>22 Şubat 2027 Hauptklausur</strong> (Prof. Dr. Christof Melcher, WS 2026/27) öncesi gerçek sınav baskısını hesap makinesiz test et! 60 dakikalık sayacı başlat, kalem ve kâğıtla <strong>35 klasik HÖMA 3 sorusunu</strong> (Kap. 1, 2, 3, 4, 7, 8 ve 9'un her birinden 5'er soru) çöz. Her soruda anında doğru/yanlış puanı, tuzak açıklaması ve sadece yanlış yaptığın soruları tekrar süzme filtresi hazır!</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">HÖMA 3 Hauptklausur Sınav Simülasyonu (35 Soru • 60 Dakika)</div>
      <div style="font-size:13px;color:var(--text-muted)">Kap. 1–4 &amp; 7–9 Tüm Konular • Yanlışları Filtrele • Anında Puan &amp; Tuzak Analizi</div>
    </div>
    <span class="slide-badge">35 SORU • 60 DK</span>
  </div>
  <div id="quiz-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-hm3-quiz" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
