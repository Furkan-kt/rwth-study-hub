window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   ET3 — V05 F.25–39: İLERİ PBZ, TEKRARLI KUTUP, KOEF.-VERGLEICH & p-STABİLİTE
============================================================================ */
window.SECTIONS['sec-et3-v05-laplace-stab'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 V05 F.25–39 (Tam Kapsam)</span>
    <span class="hero-tag">🧩 2 Pol / 2 Sıfır, Tekrarlı Kutup &amp; Eşlenik Çift</span>
    <span class="hero-tag">⚖️ Koeffizientenvergleich</span>
    <span class="hero-tag">🛡️ \(p\)-Düzleminde Stabilite</span>
  </div>
  <h1>V05: İleri PBZ, Tekrarlı Kutup (\(k\)-ten Grades) &amp; \(p\)-Düzlemi Stabilitesi</h1>
  <p>V04'te basit kutuplar için <span class="de-term" data-tr="Kısmi kesirlere ayırma">Partialbruchzerlegung (PBZ)</span> yöntemini gördük. Şimdi sınavların en belirleyici senaryolarına geçiyoruz: pay/payda derecesi eşitken (\(Q=P\)) oluşan \(\delta(t)\) darbesi, çakışan (<span class="de-term" data-tr="k-ıncı dereceden / k katlı kutup">Polstelle k-ten Grades</span>) kutuplar, <span class="de-term" data-tr="Katsayı karşılaştırma yöntemi">Koeffizientenvergleich</span>, eşlenik karmaşık kutuplardan doğrudan \(\cos/\sin\) üretimi ve sağ yarı düzlemde patlayan kararsız sistemler!</p>
</div>

<div class="callout">
  <div class="callout-title">🌉 V04 → V05 Hızlı Köprü (V05 F.2–24 Özeti)</div>
  <p>V05'in ilk 24 slaytı V04'teki temelleri özetler: (1) Tekil basit kutuplu rasyonel fonksiyonlarda \(H(p) = A_0 + \sum_{i=1}^P \frac{A_i}{p - p_{\text{P},i}}\) (\(2.30\)), \(A_i = \lim_{p\to p_{\text{P},i}}[H(p)(p - p_{\text{P},i})]\) (\(2.31\)); (2) RLC kutupları \(p_{\text{P},1/2} = -a \pm b\); (3) Genel stabilite koşulu olarak KB'nin \(j2\pi f\)-eksenini içermesi gerekir. Şimdi bunun ötesindeki <strong>tüm yeni V05 durumlarını</strong> sıfırdan kuruyoruz.</p>
</div>

<!-- 1. 2 POL / 2 NULLSTELLEN PBZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. İki Kutuplu ve İki Sıfırlı Sistemde PBZ (\(Q = P = 2\)) &amp; \(A_0\delta(t)\) Terimi</div>
    </div>
    <span class="slide-badge">V05 F.25 • (2.32)–(2.35)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi:</strong> V04'teki RLC devresinde payda derecesi \(P=2\), pay derecesi \(Q=0\) olduğu için \(p \to \infty\)'da \(H(p) \to 0\) gidiyor ve \(A_0 = 0\) çıkıyordu. Peki payın ve paydanın derecesi <strong>eşitse (\(Q = P\))</strong>? O zaman \(p \to \infty\)'da en büyük kuvvetler sadeleşir, geriye <strong>\(A_0 = H_0 \neq 0\)</strong> kalır! Sabit bir \(A_0\) sayısının ters Laplace dönüşümü ise zaman alanında \(t=0\) anında bir <strong>\(A_0\,\delta(t)\)</strong> Dirac dürtüsüdür (sistem girişten çıkışa doğrudan geçiş yoluna sahiptir!).
  </div>

  <div class="formula-card">
    <h4>2 Pol / 2 Sıfır PBZ Formülü — (2.32)–(2.35)</h4>
    \[ H(p) = H_0\,\frac{(p - p_{\text{N},1})(p - p_{\text{N},2})}{(p - p_{\text{P},1})(p - p_{\text{P},2})} = A_0 + \frac{A_1}{p - p_{\text{P},1}} + \frac{A_2}{p - p_{\text{P},2}} \qquad (2.32) \]
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: A₀ Limitinin İspatı (p²'ye Bölme) ve Q > P Uyarısı">
      <p>Pay ve paydayı \(p^2\)'ye bölerek (yani her parantezi \(p\)'ye bölerek) \(p \to \infty\) limitini alalım:</p>
      \[ A_0 = \lim_{p\to\infty} H(p) = \lim_{p\to\infty} H_0\,\frac{(1 - p_{\text{N},1}/p)(1 - p_{\text{N},2}/p)}{(1 - p_{\text{P},1}/p)(1 - p_{\text{P},2}/p)} = H_0\,\frac{(1-0)(1-0)}{(1-0)(1-0)} = H_0 \]
      <div class="trap-box">
        <strong>🚨 V05 F.25 Kırmızı Uyarı — Achtung: Für \(Q > P\): \(A_0 \to \infty\)!</strong>
        Eğer pay polinomunun derecesi paydadan büyükse (\(Q > P\), örn. \(H(p) = \frac{p^3+\dots}{p^2+\dots}\)), \(p \to \infty\) iken \(H(p)\) sonsuza gider ve sabit bir \(A_0\) ile ayrılamaz — polinom bölmesi yapıldığında \(p, p^2, \dots\) gibi saf türevlendirici (<span class="de-term" data-tr="Türev alıcı elemanlar: Fiziksel olarak yüksek frekans gürültüsünü sonsuza büyüten ideal elemanlar">Differentiatoren</span> \(\delta'(t), \delta''(t)\)) terimleri kalır!
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Zuhaltemethode ile A₁ ve A₂ — (2.33)–(2.35)">
      <p>Eşitliği \((p - p_{\text{P},1})\) ile çarpalım:</p>
      \[ H(p)(p - p_{\text{P},1}) = H_0\,\frac{(p - p_{\text{N},1})(p - p_{\text{N},2})}{p - p_{\text{P},2}} = A_0(p - p_{\text{P},1}) + A_1 + \frac{A_2(p - p_{\text{P},1})}{p - p_{\text{P},2}} \qquad (2.33) \]
      <p>Şimdi \(p \to p_{\text{P},1}\) limitini aldığımızda \(A_0(p-p_{\text{P},1}) \to 0\) ve \(A_2\)'li terim \(\to 0\) olur:</p>
      \[ A_1 = H_0\,\frac{(p_{\text{P},1} - p_{\text{N},1})(p_{\text{P},1} - p_{\text{N},2})}{p_{\text{P},1} - p_{\text{P},2}}, \qquad A_2 = H_0\,\frac{(p_{\text{P},2} - p_{\text{N},1})(p_{\text{P},2} - p_{\text{N},2})}{p_{\text{P},2} - p_{\text{P},1}} \qquad (2.34)/(2.35) \]
    </div>

    <div class="step-item" data-step-title="Adım 3: Zaman Alanı Sinyali (Sağ Yanlı / Kausal Durum)">
      <p>\(\int_{-\infty}^{\infty}\delta(t)e^{-pt}dt = 1 \implies A_0 \stackrel{\mathcal{L}^{-1}}{\longleftrightarrow} A_0\delta(t)\) olduğundan, sağ yanlı (\(\operatorname{Re}\{p\} > \max\operatorname{Re}\{p_{\text{P},1/2}\}\)) sinyal:</p>
      \[ h(t) = A_0\,\delta(t) + A_1\,e^{p_{\text{P},1}t}\varepsilon(t) + A_2\,e^{p_{\text{P},2}t}\varepsilon(t) \]
    </div>
  </div>
</div>

<!-- 2. POLSTELLE K-TEN GRADES & RLC DOPPELPOL -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Tekrarlı Kutup (Polstelle \(k\)-ten Grades) &amp; RLC Çift Kutbu (\(b = 0\))</div>
    </div>
    <span class="slide-badge">V05 F.26–30 • (2.46)–(2.47)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi:</strong> Eğer paydada \((p - p_{\text{P},i})^2\) veya genel olarak \((p - p_{\text{P},i})^k\) varsa, sadece \(\frac{A_{i,1}}{p - p_{\text{P},i}}\) yazmak yetmez! Tıpkı payda eşitlemede olduğu gibi, \(1\)'den \(k\)'ya kadar <strong>tüm üsler için</strong> birer kesir açmalıyız: \(\frac{A_{i,1}}{p-p_{\text{P},i}} + \frac{A_{i,2}}{(p-p_{\text{P},i})^2} + \dots + \frac{A_{i,k}}{(p-p_{\text{P},i})^k}\). En büyük kuvvet \(A_{i,k}\) normal kapatma yöntemiyle bulunur; alt katmanlardaki \(A_{i,j}\)'lere ulaşmak için ise polinomdaki üst katmanları <strong>türev alarak</strong> aşağı indiririz!
  </div>

  <div class="formula-card">
    <h4>\(k\)-Katlı Kutup İçin PBZ &amp; Türev Formülü — (2.46)–(2.47)</h4>
    \[ H(p) = H_0\,\frac{(p - p_{\text{N},1})\cdots(p - p_{\text{N},Q})}{(p - p_{\text{P},1})\cdots(p - p_{\text{P},i})^k\cdots(p - p_{\text{P},(P-k+1)})} = A_0 + \frac{A_1}{p - p_{\text{P},1}} + \dots + \sum_{j=1}^{k}\frac{A_{i,j}}{(p - p_{\text{P},i})^j} + \dots + \frac{A_{(P-k+1)}}{p - p_{\text{P},(P-k+1)}} \qquad (2.46) \]
    \[ A_{i,j} = \frac{1}{(k-j)!}\,\lim_{p\to p_{\text{P},i}} \frac{d^{(k-j)}}{dp^{(k-j)}}\left[H(p)(p - p_{\text{P},i})^k\right] \qquad (2.47) \]
    <p><strong>Neden \((k-j)!\) ve \((k-j)\)-inci türev?</strong> \(F(p) = H(p)(p-p_{\text{P},i})^k\) çarpımını açarsak: \(F(p) = A_{i,k} + A_{i,k-1}(p-p_{\text{P},i}) + \dots + A_{i,j}(p-p_{\text{P},i})^{k-j} + \dots\) olur. \((p-p_{\text{P},i})^{k-j}\) terimini sabite indirmek için tam \((k-j)\) kez türev alırız ve başa düşen \((k-j)!\) çarpanına böleriz!</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Örnek (V05 F.29): RLC Grenzfall (b = 0) Çift Kutup (k = 2) Tam Türev Hesabı">
      <p>\(b = 0 \implies \frac{R^2}{4L^2} = \frac{1}{LC}\) olduğunda RLC transfer fonksiyonunun çift kutbu \(p_{\text{P},i} = -\frac{R}{2L} = -a\)'dadır:</p>
      \[ H(p) = \frac{1/(LC)}{p^2 + (R/L)p + R^2/(4L^2)} = \frac{1}{LC}\left(p + \frac{R}{2L}\right)^{-2} \]
      <p>PBZ açılımı: \(H(p) = A_0 + \dfrac{A_1}{p - p_{\text{P},i}} + \dfrac{A_2}{(p - p_{\text{P},i})^2}\).</p>
      <ol>
        <li><strong>\(A_0\):</strong> Payda derecesi \(2 >\) pay derecesi \(0 \implies A_0 = \lim_{p\to\infty} H(p) = 0\).</li>
        <li><strong>\(A_1\) (\(k=2,\; j=1 \implies k-j = 1\) türev!):</strong>
          \[ A_1 = \frac{1}{(2-1)!}\lim_{p\to p_{\text{P},i}} \frac{d}{dp}\left[H(p)(p - p_{\text{P},i})^2\right] \]
          Slayttaki çarpım kuralı açılımıyla görelim:
          \[ A_1 = \lim_{p\to p_{\text{P},i}}\left[-\frac{2}{LC}\left(p+\frac{R}{2L}\right)^{-3}\left(p+\frac{R}{2L}\right)^2 + \frac{1}{LC}\left(p+\frac{R}{2L}\right)^{-2}\cdot 2\left(p+\frac{R}{2L}\right)\right] = 0 \]
          <em>(Hızlı kontrol:</em> Parantez içi \(H(p)(p+\frac{R}{2L})^2 = \frac{1}{LC}\) sabit bir sayı olduğundan \(p\)'ye göre türevi doğrudan \(0\)'dır!)</li>
        <li><strong>\(A_2\) (\(k=2,\; j=2 \implies 0\) türev!):</strong>
          \[ A_2 = \lim_{p\to p_{\text{P},i}}\left[H(p)(p - p_{\text{P},i})^2\right] = \lim_{p\to p_{\text{P},i}}\left[\frac{1}{LC}\left(p+\frac{R}{2L}\right)^{-2}\left(p+\frac{R}{2L}\right)^2\right] = \frac{1}{LC} \]</li>
      </ol>
      \[ \Longrightarrow\; H(p) = 0 + \frac{0}{p - p_{\text{P},i}} + \frac{1/(LC)}{(p - p_{\text{P},i})^2} = \frac{1/(LC)}{(p + R/(2L))^2} \]
    </div>

    <div class="step-item" data-step-title="Formelsammlung Tabelle 1 (V05 F.30) ile Zaman Alanına Dönüş">
      <p>RWTH ET3 <span class="de-term" data-tr="Sınavlarda verilen resmi formül tablosu (Moodle)">Formelsammlung</span> Tabelle 1'deki temel dönüşüm çifti:</p>
      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr><th>Signal \(s(t)\)</th><th>Laplace-Transformierte \(S(p)\)</th><th>Konvergenzbereich (KB)</th></tr>
          </thead>
          <tbody>
            <tr><td>\(\delta(t)\)</td><td>\(1\)</td><td>alle \(p\) (tüm \(p\)-düzlemi)</td></tr>
            <tr><td>\(\dfrac{t^{n-1}}{(n-1)!}\,e^{-\alpha t}\varepsilon(t)\)</td><td>\(\dfrac{1}{(p + \alpha)^n}\)</td><td>\(\operatorname{Re}\{p\} > -\alpha\) (\(\alpha\) reell)</td></tr>
            <tr><td>\(-\dfrac{t^{n-1}}{(n-1)!}\,e^{-\alpha t}\varepsilon(-t)\)</td><td>\(\dfrac{1}{(p + \alpha)^n}\)</td><td>\(\operatorname{Re}\{p\} < -\alpha\) (\(\alpha\) reell)</td></tr>
          </tbody>
        </table>
      </div>
      <p>RLC Grenzfall için \(n = 2\), \(\alpha = \frac{R}{2L}\) ve kausal (sağ yanlı) sistem seçildiğinde:</p>
      \[ H(p) = \frac{1}{LC}\cdot\frac{1}{(p + R/(2L))^2} \;\stackrel{\mathcal{L}^{-1}}{\longleftrightarrow}\; h(t) = \frac{1}{LC}\,t\,e^{-\frac{R}{2L}t}\varepsilon(t) \]
      <p>V04'te L'Hôpital ile bulduğumuz \((2.40)\) sonucuyla birebir aynıdır!</p>
    </div>
  </div>
</div>

<!-- 3. KOEFFIZIENTENVERGLEICH & KONJ.-KOMPLEXE POLSTELLEN -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Koeffizientenvergleich (V05 F.31) &amp; Konjugiert-Komplexe Polstellen (V05 F.32–33)</div>
    </div>
    <span class="slide-badge">V05 F.31–33 • (2.42)–(2.45)</span>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Yöntem A: Koeffizientenvergleich (Katsayı Eşitleme) — V05 F.31">
      <p>Limit veya türev almak istemediğimizde (özellikle tekrarlı kutuplarda çok pratiktir!), beklenen PBZ açılımının paydasını eşitleyip \(p^2, p^1, p^0\) katsayılarını orijinal payla eşitleriz:</p>
      \[ H(p) = A_0 + \frac{A_1}{p - p_{\text{P},1}} + \frac{A_2}{p - p_{\text{P},2}} = \frac{A_0(p - p_{\text{P},1})(p - p_{\text{P},2}) + A_1(p - p_{\text{P},2}) + A_2(p - p_{\text{P},1})}{(p - p_{\text{P},1})(p - p_{\text{P},2})} \]
      \[ = \frac{A_0\,p^2 + \left[-A_0(p_{\text{P},1}+p_{\text{P},2}) + A_1 + A_2\right]p + \left[A_0\,p_{\text{P},1}p_{\text{P},2} - A_1\,p_{\text{P},2} - A_2\,p_{\text{P},1}\right]}{p^2 - (p_{\text{P},1}+p_{\text{P},2})p + p_{\text{P},1}p_{\text{P},2}} \]
      <p><em>Not:</em> Ders slaytı V05 F.31'de paydaki \(p\) teriminde \(A_0(p_{\text{P},1}+p_{\text{P},2})\) önündeki eksi işareti yazım hatası olarak atlanmıştır; gerçek açılım yukarıdaki gibi \(-A_0(p_{\text{P},1}+p_{\text{P},2})\) şeklindedir. Paydaki \(p^2, p^1, p^0\) katsayıları eşitlendiğinde \(A_0, A_1, A_2\) için basit bir doğrusal denklem sistemi elde edilir!</p>
    </div>

    <div class="step-item" data-step-title="Yöntem B: Konjugiert-Komplexe Polstellen — (2.42)–(2.45)">
      <p>Eşlenik karmaşık kutupları (\(p_{\text{P}} = -\alpha - j\omega_0\) ve \(p_{\text{P}}^* = -\alpha + j\omega_0\)) ayrı ayrı açmak yerine <strong>birlikte</strong> ele almak çok daha temizdir:</p>
      \[ H(p) = \frac{A_1}{p - p_{\text{P}}} + \frac{A_2}{p - p_{\text{P}}^*} = \frac{A_1(p + \alpha - j\omega_0) + A_2(p + \alpha + j\omega_0)}{(p+\alpha)^2 + \omega_0^2} \qquad (2.42)/(2.43) \]
      <p>Çünkü payda \((p+\alpha+j\omega_0)(p+\alpha-j\omega_0) = (p+\alpha)^2 - (j\omega_0)^2 = (p+\alpha)^2 + \omega_0^2\)'dir! İki altın temel durum:</p>
      <ul>
        <li><strong>Fall 1 (\(A_1 = +A_2 = \frac{1}{2}\)):</strong> Pay \((p+\alpha)\) olur; kutuplar \(p_{\text{P},1|2} = -\alpha \pm j\omega_0\) ve sıfır \(p_{\text{N}} = -\alpha\)!
          \[ h(t) = \frac{1}{2}\left(e^{(-\alpha - j\omega_0)t} + e^{(-\alpha + j\omega_0)t}\right)\varepsilon(t) = e^{-\alpha t}\cos(\omega_0 t)\cdot\varepsilon(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \frac{p+\alpha}{(p+\alpha)^2 + \omega_0^2} \qquad (2.44) \]</li>
        <li><strong>Fall 2 (\(A_1 = -A_2 = \frac{1}{2}\)):</strong> Pay \(\frac{1}{2}[(p+\alpha-j\omega_0) - (p+\alpha+j\omega_0)] = -j\omega_0\) olur (sıfır YOKTUR!). PBZ'den gelen sinyalde \(e^{-\alpha t}\frac{e^{-j\omega_0 t}-e^{+j\omega_0 t}}{2}\varepsilon(t) = -j\,e^{-\alpha t}\sin(\omega_0 t)\varepsilon(t)\) çıkar. Her iki taraftaki \(-j\) sadeleşince:
          \[ e^{-\alpha t}\sin(\omega_0 t)\cdot\varepsilon(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \frac{\omega_0}{(p+\alpha)^2 + \omega_0^2} \qquad (2.45) \]</li>
      </ul>
    </div>
  </div>

  <div class="casio-tip">
    <strong>🧮 Casio fx-991ES Plus 2nd Edition ile PBZ &amp; Koeffizientenvergleich Doğrulama:</strong>
    Zuhaltemethode kalıntı hesabını <code>CALC</code> ile tek adımda kontrol edebilir veya katsayı karşılaştırmasından çıkan 2×2 denklemi <code>MODE 5 → 1</code> ile çözebilirsin:<br>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
      <button class="btn-mini" type="button" onclick="openCasioScenario(3)">🧮 Casio'da Canlı Gör (PBZ CALC)</button>
      <button class="btn-mini" type="button" onclick="openCasioScenario(4)">🧮 Casio'da Canlı Gör (2×2 Denklem)</button>
    </div>
  </div>
</div>

<!-- 4. STABILITÄTSANALYSE IM p-BEREICH -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. \(p\)-Düzleminde Stabilitätsanalyse: Kausal, Antikausal, \(R=0\) &amp; \(\xi \le 0\)</div>
    </div>
    <span class="slide-badge">V05 F.34–39 • (2.48)–(2.49)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi:</strong> Sağ yanlı (kausal) bir üstel terim \(e^{p\tau} = e^{\sigma\tau}e^{j\omega\tau}\) için BIBO kararlılık şartı \(\int_0^\infty |h(\tau)|d\tau < \infty\)'dır. Salınım kısmı \(|e^{j\omega\tau}|=1\) olduğundan, alanın sonlu kalması için zarfın sönmesi yani <strong>\(\sigma < 0\) (sol yarı düzlem)</strong> şarttır! Kutup tam sanal eksendeyse (\(\sigma = 0\), örn. kayıpsız \(R=0\) RLC osilatörü), rezonans frekansında \(\omega_0\) uyarılırsa genlik sonsuza tırmanır — dolayısıyla <strong>osilatör de BIBO-instabildir!</strong>
  </div>

  <div class="formula-card">
    <h4>\(p\)-Düzleminde Kararlılık İspatı &amp; Kuralları (V05 F.34)</h4>
    \[ \int_{0}^{\infty}\left|e^{p\tau}\right|\,d\tau = \int_{0}^{\infty}\left|e^{(\sigma+j\omega)\tau}\right|\,d\tau \le \int_{0}^{\infty}\left|e^{\sigma\tau}\right|\,d\tau < \infty \quad \Longleftrightarrow \quad \sigma = \operatorname{Re}\{p\} < 0 \]
    <ul>
      <li><strong>Kausale stabile Systeme (Kararlı nedensel sistemler):</strong> Tüm kutuplar kesinlikle <strong>sol yarı düzlemde (Linke Halbebene, LHE: \(\operatorname{Re}\{p_{\text{P},r}\} < 0\))</strong> yer almalıdır.</li>
      <li><strong>Antikausale stabile Systeme:</strong> Tam tersi — tüm kutuplar kesinlikle <strong>sağ yarı düzlemde (RHE: \(\operatorname{Re}\{p_{\text{P},r}\} > 0\))</strong> olmalıdır.</li>
      <li><strong>Pasif RLC Devreleri (\(R,L,C \ge 0\)):</strong> Asla sağ yarı düzlemde kutup üretemez! Ancak <strong>\(R = 0\) (Oszillator)</strong> sınırında 2 kutup tam \(j2\pi f\)-ekseni üzerine oturur (\(\pm j\omega_0\)) ve sistem <strong>instabil</strong> hale gelir (eigenfrekans \(\omega_0\) ile uyarılırsa çıkış sınırsız büyür!).</li>
    </ul>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Kararsız Örnek 1 — Sağ Yarı Düzlem Kutbu (2.48, V05 F.35)</h4>
      \[ h(t) = e^{2t}\varepsilon(t) \;\Longrightarrow\; H(p) = \frac{1}{p - 2}, \quad \text{KB: } \operatorname{Re}\{p\} > 2 \]
      <p>Kutup \(\sigma = +2\)'dedir (RHE). KB \(\sigma > 2\) olduğundan \(j2\pi f\)-ekseni KB dışındadır; dürtü yanıtı \(t \to \infty\)'da tüm sınırları aşarak patlar!</p>
    </div>
    <div class="formula-card">
      <h4>Kararsız Örnek 2 — Genel \(\xi \le 0\) Sistemi (2.49, V05 F.38–39)</h4>
      <p>Aktif (pasif RLC ile gerçekleştirilemeyen!) 2 kutuplu bir sistemde \(\xi \le 0\) ise:</p>
      \[ h(t) = A\left[e^{p_{\text{P},1}t} - e^{p_{\text{P},2}t}\right]\varepsilon(t), \quad A = \frac{\omega_0}{2\sqrt{\xi^2-1}}, \quad p_{\text{P},1/2} = -\xi\omega_0 \pm \omega_0\sqrt{\xi^2-1} \]
      \[ H(p) = \frac{\omega_0^2}{(p - p_{\text{P},1})(p - p_{\text{P},2})}; \quad \operatorname{Re}\{p\} > \begin{cases} -\xi\omega_0 + \omega_0\sqrt{\xi^2-1}, & |\xi| \ge 1 \\ \operatorname{Re}\{-\xi\omega_0 + j\omega_0\sqrt{1-\xi^2}\} = -\xi\omega_0, & |\xi| \le 1 \end{cases} \]
      <p>\(-1 < \xi < 0\) iken \(a = \xi\omega_0 < 0 \implies -a > 0\) olur; eşlenik kutup çifti \(-a \pm j\beta\) sağ yarı düzlemdedir (V05 F.39)!</p>
    </div>
  </div>

  <!-- SVG: V05 F.35 (pole at +2) & V05 F.39 (-1 < xi < 0 RHP poles) -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 220" width="660" height="208" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: V05 F.35 h(t)=e^(2t)eps(t) -->
      <rect x="10" y="10" width="330" height="200" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="175" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">V05 F.35: H(p) = 1/(p−2), KB: Re{p} &gt; 2</text>
      <!-- p-plane subpanel -->
      <rect x="118" y="45" width="46" height="145" fill="rgba(220,38,38,0.16)"/>
      <line x1="118" y1="45" x2="118" y2="190" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="28" y1="120" x2="168" y2="120" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="78" y1="42" x2="78" y2="196" stroke="var(--text-muted)" stroke-width="1.4"/>
      <text x="118" y="125" text-anchor="middle" font-size="16" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="110" y="138" font-size="11" font-weight="700" fill="var(--text)">2</text>
      <text x="155" y="133" font-size="10.5" fill="var(--text-muted)">σ</text>
      <text x="83" y="54" font-size="10.5" fill="var(--text-muted)">j2πf</text>
      <!-- Growing exp subpanel -->
      <line x1="186" y1="175" x2="326" y2="175" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="205" y1="50" x2="205" y2="188" stroke="var(--text-muted)" stroke-width="1.4"/>
      <path d="M 188,175 L 205,175 L 205,152 Q 255,140 310,55" fill="none" stroke="var(--accent-red)" stroke-width="2.5"/>
      <text x="275" y="102" font-size="11.5" font-weight="800" fill="var(--accent-red)">e^(2t)ε(t) → ∞</text>
      <text x="320" y="190" font-size="11" fill="var(--text-muted)">t</text>

      <!-- Right: V05 F.39 -1 < xi < 0 -->
      <rect x="360" y="10" width="330" height="200" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="525" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">V05 F.39: İnstabil 2-Pol Sistemi (−1 &lt; ξ &lt; 0)</text>
      <rect x="528" y="45" width="120" height="145" fill="rgba(220,38,38,0.16)"/>
      <line x1="528" y1="45" x2="528" y2="190" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="400" y1="120" x2="665" y2="120" stroke="var(--text-muted)" stroke-width="1.5"/>
      <line x1="470" y1="42" x2="470" y2="198" stroke="var(--text-muted)" stroke-width="1.5"/>
      <line x1="470" y1="74" x2="528" y2="74" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3,3"/>
      <line x1="470" y1="166" x2="528" y2="166" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3,3"/>
      <text x="528" y="79" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="528" y="171" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="515" y="135" font-size="11.5" font-weight="700" fill="var(--text)">−a &gt; 0</text>
      <text x="454" y="78" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">+β</text>
      <text x="454" y="170" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">−β</text>
      <text x="650" y="134" font-size="11" fill="var(--text-muted)">Re</text>
      <text x="476" y="54" font-size="11" fill="var(--text-muted)">Im</text>
      <text x="595" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-red)">σ = 0 dışarıda ✗</text>
    </svg>
    <div class="diagram-caption">V05 F.35 &amp; F.39: Sağ yarı düzlemdeki her kutup (Re{p_P} &gt; 0), kausal sistemde j2πf eksenini KB dışına iter ve çıkışın üstel büyümesine yol açar.</div>
  </div>

  <details class="sol-box">
    <summary>📝 V05 Sınav Pratiği: \(H(p) = \frac{2p^2 + 7p + 4}{(p+1)^2(p+2)}\) İçin Tekrarlı Kutup PBZ &amp; \(h(t)\)</summary>
    <div class="sol-body">
      <ol>
        <li><strong>Yapı:</strong> Payda derecesi \(P=3 > Q=2 \implies A_0 = 0\). \(p=-1\) çift kutup (\(k=2\)), \(p=-2\) basit kutup:
          \[ H(p) = \frac{A_{1,1}}{p+1} + \frac{A_{1,2}}{(p+1)^2} + \frac{A_2}{p+2} \]</li>
        <li><strong>\(A_2\) (basit kutup, Zuhaltemethode):</strong>
          \[ A_2 = \left.\frac{2p^2 + 7p + 4}{(p+1)^2}\right|_{p=-2} = \frac{8 - 14 + 4}{(-1)^2} = -2 \]</li>
        <li><strong>\(A_{1,2}\) (\(j=2, k=2\)):</strong>
          \[ A_{1,2} = \left.\frac{2p^2 + 7p + 4}{p+2}\right|_{p=-1} = \frac{2 - 7 + 4}{1} = -1 \]</li>
        <li><strong>\(A_{1,1}\) (\(j=1, k=2 \implies 1\) kez türev!):</strong> Bölüm türevi \(\frac{d}{dp}\left(\frac{2p^2+7p+4}{p+2}\right)\):
          \[ A_{1,1} = \left.\frac{(4p+7)(p+2) - (2p^2+7p+4)\cdot 1}{(p+2)^2}\right|_{p=-1} = \frac{(3)(1) - (-1)}{1^2} = +4 \]
          <em>Koeffizientenvergleich Kontrolü:</em> \(4(p+1)(p+2) - 1(p+2) - 2(p+1)^2 = (4p^2+12p+8) - (p+2) - (2p^2+4p+2) = 2p^2+7p+4\) ✓!</li>
        <li><strong>Kausal \(h(t)\):</strong> \(h(t) = \left(4e^{-t} - t\,e^{-t} - 2e^{-2t}\right)\varepsilon(t)\) (KB: \(\operatorname{Re}\{p\} > -1\), BIBO-stabil ✓).</li>
      </ol>
    </div>
  </details>

  <div style="margin-top:18px;display:flex;justify-content:flex-end">
    <button class="done-toggle" data-done="sec-et3-v05-laplace-stab">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   ET3 — V05 F.40–45 + V06 F.9–32 + V07 F.53–54: SENTEZ, OPAMP & BUTTERWORTH
============================================================================ */
window.SECTIONS['sec-et3-v06-synth-opamp'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 V05 F.40–45 • V06 F.9–32 • V07 F.53–54</span>
    <span class="hero-tag">🔁 Rückkopplung, Direkt / Kaskaden / Parallelform</span>
    <span class="hero-tag">🔺 OpAmp &amp; Butterworth Filtreleri</span>
    <span class="hero-tag">🧪 Lab 6 İnteraktif OpAmp &amp; Butterworth</span>
  </div>
  <h1>V06A: Systemsentez, 3 Realisierungsformen, OpAmp &amp; Butterworth-Filter</h1>
  <p>Elimizde bir \(H(p)\) transfer fonksiyonu var — peki onu gerçek dünyada <strong>nasıl inşa ederiz?</strong> Geri besleme (<span class="de-term" data-tr="Negatif geri besleme">Rückkopplung</span>) formülünden Direkt/Kaskad/Paralel yapılara, türev alıcıları yok etme hilesine, <span class="de-term" data-tr="Kısa süreli hareketli ortalama integratörü">Kurzzeit-Integrator</span> kutup-sıfır iptaline, tüm <span class="de-term" data-tr="İşlemsel yükselteç (Op-Amp)">Operationsverstärker (OpAmp)</span> devrelerine ve \(P=1,2,3\) Butterworth filtre tasarımına kadar her adımı eksiksiz öğreniyoruz.</p>
</div>

<div class="callout">
  <div class="callout-title">🌉 V05 → V06 Hızlı Köprü (V06 F.2–8 Özeti)</div>
  <p>V06'nın F.2–8 slaytları V05'teki stabilite analizini (\(\sigma < 0\) kausal LHE kuralı, \(H(p) = \frac{1}{p-2}\) ve \(\xi \le 0\) örnekleri) tekrarlar. Şimdi doğrudan <strong>V05 F.40–45 &amp; V06 F.9+</strong> sistem sentezi ve devre gerçekleştirme konusuna geçiyoruz!</p>
</div>

<!-- 1. RÜCKKOPPLUNG & 3 REALISIERUNGSFORMEN -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Systemsynthese: Geri Besleme (Rückkopplung) &amp; 3 Eşdeğer Yapı (2. Derece)</div>
    </div>
    <span class="slide-badge">V05 F.40–45 • V06 F.9–15 • (2.52)–(2.56)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — Neden Differentiator Yerine Integrator Kullanırız?:</strong> Aynı \(H(p) = \frac{1}{p+b}\) sistemini bir integratör (\(1/p\)) + geri besleme kazancı \(b\) ile de kurabilirsin, kazanç \(1/b\) + geri beslemede türevlendirici (\(p\)) ile de! Ancak gerçek devrelerde türevlendiriciler yüksek frekanslı gürültüyü \(j2\pi f\) ile çarpıp sistemi doyuma sokar. Bu yüzden elektronik ve sistem sentezinde tüm blok diyagramları daima <strong>yalnızca integratör (\(1/p\)), kazanç ve toplayıcılardan</strong> kurarız!
  </div>

  <div class="formula-card">
    <h4>Rückkopplung (Negatif Geri Besleme) Temel Denklemi — (2.52)–(2.53)</h4>
    \[ G(p) = H_1(p)\cdot \left[S(p) - H_2(p)\cdot G(p)\right] \qquad (2.52) \]
    \[ G(p)\left[1 + H_1(p)H_2(p)\right] = H_1(p)S(p) \;\Longrightarrow\; H(p) = \frac{G(p)}{S(p)} = \frac{H_1(p)}{1 + H_1(p)\cdot H_2(p)} = \frac{1}{1/H_1(p) + H_2(p)} \qquad (2.53) \]
    <p><strong>Örnek \(H(p) = \frac{1}{p+b}\) (\(\dot u_2 + bu_2 = u_1\), \(Q=0, P=1\), V06 F.10–11):</strong></p>
    <ul>
      <li><strong>(a) Integrator + doğrusal geri besleme:</strong> \(H_1(p) = \frac{1}{p},\; H_2(p) = b \implies H(p) = \frac{1}{p + b}\) (Tercih edilen, kararlı gürültü dostu yapı!).</li>
      <li><strong>(b) Kazanç + geri beslemede Differentiator:</strong> \(H_1(p) = \frac{1}{b},\; H_2(p) = p \implies H(p) = \frac{1/b}{1 + p/b} = \frac{1}{p + b}\) (Teorik olarak aynı \(H(p)\), pratikte gürültü nedeniyle kaçınılır!).</li>
    </ul>
  </div>

  <!-- SVG: Feedback Loop + 1st-order a vs b -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 165" width="700" height="156" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)"/>
        </marker>
      </defs>
      <!-- Left: General feedback H1, H2 -->
      <rect x="8" y="8" width="355" height="148" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="185" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Genel Rückkopplung: H(p) = H₁/(1 + H₁H₂)</text>
      <text x="22" y="68" font-size="12.5" font-weight="700" fill="var(--text)">s(t)</text>
      <line x1="48" y1="64" x2="78" y2="64" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#arrS)"/>
      <text x="72" y="56" font-size="11.5" font-weight="800" fill="var(--accent-green)">+</text>
      <circle cx="96" cy="64" r="14" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <text x="96" y="69" text-anchor="middle" font-size="14" font-weight="800" fill="var(--text)">Σ</text>
      <line x1="110" y1="64" x2="152" y2="64" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#arrS)"/>
      <rect x="156" y="46" width="76" height="36" rx="6" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="194" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">H₁(p)</text>
      <line x1="232" y1="64" x2="310" y2="64" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#arrS)"/>
      <text x="316" y="68" font-size="12.5" font-weight="700" fill="var(--text)">g(t)</text>
      <circle cx="272" cy="64" r="3" fill="var(--text)"/>
      <polyline points="272,64 272,122 232,122" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#arrS)"/>
      <rect x="156" y="104" width="72" height="36" rx="6" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="192" y="127" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">H₂(p)</text>
      <polyline points="156,122 96,122 96,81" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#arrS)"/>
      <text x="103" y="94" font-size="13" font-weight="800" fill="var(--accent-red)">−</text>

      <!-- Right: Two ways for 1/(p+b) -->
      <rect x="377" y="8" width="355" height="148" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="554" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">1/(p+b) Gerçekleştirme: a) Integrator ✓ vs b) Diff. ✗</text>
      <!-- a) -->
      <text x="388" y="66" font-size="11.5" font-weight="800" fill="var(--accent-green)">a)</text>
      <text x="405" y="66" font-size="11.5" fill="var(--text)">s</text>
      <line x1="414" y1="62" x2="432" y2="62" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#arrS)"/>
      <circle cx="445" cy="62" r="11" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="445" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="456" y1="62" x2="478" y2="62" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#arrS)"/>
      <rect x="480" y="48" width="38" height="28" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="499" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">1/p</text>
      <line x1="518" y1="62" x2="544" y2="62" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#arrS)"/>
      <text x="548" y="66" font-size="11.5" fill="var(--text)">g</text>
      <circle cx="532" cy="62" r="2.5" fill="var(--text)"/>
      <polyline points="532,62 532,102 511,102" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5"/>
      <circle cx="499" cy="102" r="11" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.7"/>
      <text x="499" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">b</text>
      <polyline points="488,102 445,102 445,75" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <text x="436" y="88" font-size="11" font-weight="800" fill="var(--accent-red)">−</text>
      <text x="462" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">Gürültüyü süzer ✓</text>

      <!-- b) -->
      <text x="572" y="66" font-size="11.5" font-weight="800" fill="var(--accent-red)">b)</text>
      <circle cx="604" cy="62" r="11" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="604" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="582" y1="62" x2="592" y2="62" stroke="var(--rwth-blue)" stroke-width="1.5"/>
      <line x1="615" y1="62" x2="638" y2="62" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#arrS)"/>
      <circle cx="655" cy="62" r="14" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="655" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">1/b</text>
      <line x1="669" y1="62" x2="700" y2="62" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#arrS)"/>
      <text x="704" y="66" font-size="11.5" fill="var(--text)">g</text>
      <circle cx="684" cy="62" r="2.5" fill="var(--text)"/>
      <polyline points="684,62 684,102 668,102" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5"/>
      <rect x="640" y="90" width="28" height="24" rx="4" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="1.7"/>
      <text x="654" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">p</text>
      <polyline points="640,102 604,102 604,75" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <text x="650" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">Türev gürültü büyütür ✗</text>
    </svg>
    <div class="diagram-caption">V06 F.9–11: H(p) = H₁/(1+H₁H₂) geri besleme yapısı; (a) integratör + kazanç b gerçeklemesi pratikte her zaman tercih edilir.</div>
  </div>

  <h3>3 Eşdeğer Realisierungsform (2. Derece: \(Q = 0,\; P = 2\), V06 F.12–15)</h3>
  <div class="formula-card">
    \[ H(p) = \underbrace{\frac{1}{p^2 + (a+b)p + ab}}_{\text{a) Direktform (Polynomform)}} = \underbrace{\frac{1}{p+a}\cdot\frac{1}{p+b}}_{\text{b) Kaskadenform (Produktform)}} = \underbrace{\frac{1}{b-a}\left[\frac{1}{p+a} - \frac{1}{p+b}\right]}_{\text{c) Parallelform (via PBZ)}} \qquad (2.55) \]
    <ul>
      <li><strong>a) <span class="de-term" data-tr="Polinom katsayılarından doğrudan kurulan seri integratörlü yapı">Direktform</span>:</strong> DGL \(\frac{d^2 g(t)}{dt^2} + (a+b)\frac{dg(t)}{dt} + ab\cdot g(t) = s(t)\) (\(2.56\)). RLC eşdeğeri (V06 F.13 kırmızı not, burada \(\alpha = \frac{R}{2L}\), \(\beta = \sqrt{(\frac{R}{2L})^2-\frac{1}{LC}}\)): \(a+b = (\alpha-\beta)+(\alpha+\beta) = \frac{R}{L}\) ve \(a\cdot b = (\alpha-\beta)(\alpha+\beta) = \frac{1}{LC}\).</li>
      <li><strong>b) <span class="de-term" data-tr="Çarpanlara ayrılmış 1. derece blokların arka arkaya bağlanması">Kaskadenform</span>:</strong> \(G(p) = \underbrace{S(p)H_1(p)}_{S_1(p)}\cdot H_2(p) \implies \dot s_1 + a s_1 = s(t)\) ve \(\dot g + b g = s_1(t)\). RLC kutupları: \(a = -p_{\text{P},1} = \frac{R}{2L}-\sqrt{(\frac{R}{2L})^2-\frac{1}{LC}}\), \(b = -p_{\text{P},2} = \frac{R}{2L}+\sqrt{(\frac{R}{2L})^2-\frac{1}{LC}}\).</li>
      <li><strong>c) <span class="de-term" data-tr="Kısmi kesirlere ayrılmış 1. derece blokların paralel toplanması">Parallelform</span>:</strong> \(\dot s_1 + a s_1 = s(t)\), \(\dot s_2 + b s_2 = s(t)\) ve çıkışta \(g(t) = \frac{1}{b-a}(s_1(t) - s_2(t))\).</li>
    </ul>
  </div>

  <!-- SVG: 3 forms (Direkt, Kaskade, Parallel) -->
  <div class="diagram-box">
    <svg viewBox="0 0 760 215" width="720" height="204" xmlns="http://www.w3.org/2000/svg">
      <!-- a) Direktform -->
      <rect x="6" y="8" width="242" height="198" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="127" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) Direktform (2.56)</text>
      <text x="16" y="64" font-size="11" font-weight="700" fill="var(--text)">s</text>
      <line x1="24" y1="60" x2="36" y2="60" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <circle cx="48" cy="60" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="48" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="58" y1="60" x2="76" y2="60" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <rect x="78" y="48" width="32" height="24" rx="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="94" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1/p</text>
      <line x1="110" y1="60" x2="140" y2="60" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <rect x="142" y="48" width="32" height="24" rx="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="158" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1/p</text>
      <line x1="174" y1="60" x2="215" y2="60" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <text x="220" y="64" font-size="11" font-weight="700" fill="var(--text)">g</text>
      <!-- taps down -->
      <circle cx="126" cy="60" r="2.2" fill="var(--text)"/>
      <circle cx="192" cy="60" r="2.2" fill="var(--text)"/>
      <line x1="126" y1="60" x2="126" y2="96" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="126" cy="108" r="12" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
      <text x="126" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">a+b</text>
      <line x1="126" y1="120" x2="126" y2="144" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrS)"/>
      <line x1="192" y1="60" x2="192" y2="96" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="192" cy="108" r="12" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
      <text x="192" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">ab</text>
      <polyline points="192,120 192,156 138,156" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrS)"/>
      <circle cx="126" cy="156" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="126" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Σ</text>
      <polyline points="116,156 48,156 48,72" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <text x="53" y="84" font-size="11" font-weight="800" fill="var(--accent-red)">−</text>
      <text x="127" y="190" text-anchor="middle" font-size="10" fill="var(--text-muted)">g'' + (a+b)g' + ab·g = s</text>

      <!-- b) Kaskadenform -->
      <rect x="259" y="8" width="242" height="198" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="380" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">b) Kaskadenform (Seri)</text>
      <text x="268" y="74" font-size="11" font-weight="700" fill="var(--text)">s</text>
      <line x1="276" y1="70" x2="288" y2="70" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <circle cx="300" cy="70" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="300" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="310" y1="70" x2="326" y2="70" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <rect x="328" y="58" width="30" height="24" rx="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="343" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1/p</text>
      <line x1="358" y1="70" x2="392" y2="70" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <text x="375" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">s₁</text>
      <circle cx="372" cy="70" r="2.2" fill="var(--text)"/>
      <polyline points="372,70 372,115 354,115" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="343" cy="115" r="10" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.5"/>
      <text x="343" y="119" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">a</text>
      <polyline points="333,115 300,115 300,82" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrS)"/>
      <!-- stage 2 -->
      <circle cx="404" cy="70" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="404" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="414" y1="70" x2="430" y2="70" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <rect x="432" y="58" width="30" height="24" rx="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="447" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1/p</text>
      <line x1="462" y1="70" x2="482" y2="70" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <text x="486" y="74" font-size="11" font-weight="700" fill="var(--text)">g</text>
      <circle cx="472" cy="70" r="2.2" fill="var(--text)"/>
      <polyline points="472,70 472,115 458,115" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="447" cy="115" r="10" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.5"/>
      <text x="447" y="119" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">b</text>
      <polyline points="437,115 404,115 404,82" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrS)"/>
      <text x="380" y="190" text-anchor="middle" font-size="10" fill="var(--text-muted)">H₁(p)·H₂(p) = 1/(p+a) · 1/(p+b)</text>

      <!-- c) Parallelform -->
      <rect x="512" y="8" width="242" height="198" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="633" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">c) Parallelform (PBZ)</text>
      <text x="520" y="96" font-size="11" font-weight="700" fill="var(--text)">s</text>
      <line x1="528" y1="92" x2="540" y2="92" stroke="var(--rwth-blue)" stroke-width="1.5"/>
      <circle cx="540" cy="92" r="2.5" fill="var(--text)"/>
      <!-- top branch: 1/(p+a) -->
      <polyline points="540,92 540,58 554,58" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <rect x="556" y="45" width="60" height="24" rx="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="586" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">1/(p+a)</text>
      <polyline points="616,58 648,58 648,80" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <text x="654" y="75" font-size="10.5" font-weight="800" fill="var(--accent-green)">+</text>
      <!-- bottom branch: 1/(p+b) -->
      <polyline points="540,92 540,126 554,126" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <rect x="556" y="114" width="60" height="24" rx="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="586" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">1/(p+b)</text>
      <polyline points="616,126 648,126 648,104" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <text x="654" y="114" font-size="10.5" font-weight="800" fill="var(--accent-red)">−</text>
      <!-- Sum & gain 1/(b-a) -->
      <circle cx="648" cy="92" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="648" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="658" y1="92" x2="674" y2="92" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <circle cx="692" cy="92" r="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="692" y="96" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">1/(b−a)</text>
      <line x1="708" y1="92" x2="730" y2="92" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <text x="735" y="96" font-size="11" font-weight="700" fill="var(--text)">g</text>
      <text x="633" y="190" text-anchor="middle" font-size="10" fill="var(--text-muted)">(1/(b−a))·[s₁(t) − s₂(t)]</text>
    </svg>
    <div class="diagram-caption">V06 F.12–15: İkinci derece sistemin üç eşdeğer gerçekleştirme biçimi — hepsi aynı H(p) = 1/[p²+(a+b)p+ab] transfer fonksiyonunu üretir.</div>
  </div>
</div>

<!-- 2. DİREKT FORM MIT ZÄHLERPOLYNOM & KURZZEIT-INTEGRATOR -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Pay Polinomlu Direkt Form, Türevlendirici Eliminasyonu &amp; Kurzzeit-Integrator</div>
    </div>
    <span class="slide-badge">V06 F.16–21 • (2.57)</span>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (V06 F.16–17): H(p) = (p+a)/(p+b) ve Türevlendiriciyi Yok Etme Hilesi">
      <p>Payda \(p+a\) sıfırı bulunan \(H(p) = (p+a)\cdot\frac{1}{p+b} = \frac{p+a}{p+b}\) sistemini düşünelim: \(\dot g + bg = \dot s + as\).</p>
      <ul>
        <li>\(p+a\) bloğunu \(\frac{1}{p+b}\)'nin <strong>sonuna</strong> koyduğumuzda ara sinyal \(s_1(t)\) için \(\dot s_1 + b s_1 = s(t)\) ve \(g(t) = \dot s_1 + a s_1\) olur.</li>
        <li><strong>Deha Hilesi:</strong> Çıkıştaki \(\frac{d}{dt}s_1(t)\) sinyali aslında <strong>\(1/p\) integratörünün tam girişinde zaten mevcuttur!</strong> Dolayısıyla yeni bir \(p\) bloğu koymak yerine doğrudan \(1/p\) öncesinden kablo çekip \(a s_1(t)\) ile toplarız!</li>
      </ul>
    </div>
    <div class="step-item" data-step-title="2. Adım (V06 F.18–19): P = Q = 2 İçin Genel Direkt Form — (2.57)">
      \[ H(p) = \frac{a_2 p^2 + a_1 p + a_0}{p^2 + b_1 p + b_0} = \frac{H_1(p)}{H_2(p)} \qquad (2.57) \]
      <p>Ara durum \(g_1(t)\) üzerinden iki denklem yazarız:</p>
      \[ \frac{G_1(p)}{S(p)} = \frac{1}{H_2(p)} \;\Longrightarrow\; \ddot g_1 + b_1 \dot g_1 + b_0 g_1 = s(t), \qquad \frac{G(p)}{G_1(p)} = H_1(p) \;\Longrightarrow\; a_2\ddot g_1 + a_1\dot g_1 + a_0 g_1 = g(t) \]
      <p>Soldaki \(1/H_2(p)\) zincirinde \(\ddot g_1\) (1. integratör girişi), \(\dot g_1\) (iki integratör arası) ve \(g_1\) (2. integratör çıkışı) <strong>zaten üretildiği için</strong>, sağdaki \(H_1(p)\) türevlendiricileri tamamen atılır ve sadece \(a_2, a_1, a_0\) kazançlarıyla yukarıda toplanır!</p>
      <div class="trap-box">
        <strong>🚨 V06 F.19 Kritik Sınır Şartı (Sınav Sorusu!):</strong>
        <em>"Geht nicht, wenn Grad des Zählerpolynoms größer als Grad des Nennerpolynoms!"</em><br>
        Yani <strong>\(Q > P\)</strong> ise bu sadeleştirme <strong>YAPILAMAZ!</strong> Çünkü \(P\) adet integratör en fazla \(P\). mertebeye kadar ara türev sinyali sunar; \(Q > P\) olduğunda dışarıda yok edilemeyen gerçek bir \(p\) (Differentiator) kalır ve sistem fiziksel olarak nedensel/gerçekleştirilebilir olmaz!
      </div>
    </div>
  </div>

  <!-- SVG: V06 F.18 -> F.19 Differentiator elimination -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 200" width="700" height="190" xmlns="http://www.w3.org/2000/svg">
      <!-- Right-side compact eliminated Direct Form (V06 F.19) -->
      <rect x="8" y="8" width="420" height="184" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="218" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">V06 F.19: Türevlendiricisiz Direkt Form (P = Q = 2)</text>
      <text x="16" y="108" font-size="11.5" font-weight="700" fill="var(--text)">s(t)</text>
      <line x1="36" y1="104" x2="54" y2="104" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <circle cx="68" cy="104" r="11" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="68" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="79" y1="104" x2="136" y2="104" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <rect x="138" y="90" width="38" height="28" rx="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="157" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">1/p</text>
      <line x1="176" y1="104" x2="232" y2="104" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <rect x="234" y="90" width="38" height="28" rx="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="253" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">1/p</text>
      <line x1="272" y1="104" x2="318" y2="104" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="326" y="118" font-size="11" font-weight="700" fill="var(--accent-cyan)">g₁(t)</text>
      <!-- Node positions: x=106 (g1''), x=204 (g1'), x=304 (g1) -->
      <circle cx="106" cy="104" r="2.5" fill="var(--text)"/>
      <circle cx="204" cy="104" r="2.5" fill="var(--text)"/>
      <circle cx="304" cy="104" r="2.5" fill="var(--text)"/>
      <text x="106" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">g₁''</text>
      <text x="190" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">g₁'</text>
      <!-- Top feedforward a2, a1, a0 -->
      <line x1="106" y1="104" x2="106" y2="82" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="106" cy="70" r="12" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.6"/>
      <text x="106" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">a₂</text>
      <polyline points="106,58 106,44 190,44" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrS)"/>

      <line x1="204" y1="104" x2="204" y2="82" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="204" cy="70" r="12" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.6"/>
      <text x="204" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">a₁</text>
      <line x1="204" y1="58" x2="204" y2="54" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="204" cy="44" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="204" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="214" y1="44" x2="290" y2="44" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrS)"/>

      <line x1="304" y1="104" x2="304" y2="82" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="304" cy="70" r="12" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.6"/>
      <text x="304" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">a₀</text>
      <line x1="304" y1="58" x2="304" y2="54" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="304" cy="44" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="304" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Σ</text>
      <line x1="314" y1="44" x2="375" y2="44" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#arrS)"/>
      <text x="382" y="48" font-size="11.5" font-weight="800" fill="var(--text)">g(t)</text>

      <!-- Bottom feedback b1, b0 -->
      <line x1="204" y1="104" x2="204" y2="128" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="204" cy="140" r="12" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="204" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">b₁</text>
      <line x1="204" y1="152" x2="204" y2="162" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <line x1="304" y1="104" x2="304" y2="128" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="304" cy="140" r="12" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="304" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">b₀</text>
      <polyline points="304,152 304,172 216,172" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrS)"/>
      <circle cx="204" cy="172" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="204" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Σ</text>
      <polyline points="194,172 68,172 68,117" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <text x="74" y="128" font-size="11" font-weight="800" fill="var(--accent-red)">−</text>

      <!-- Right subpanel: V06 F.20-21 Kurzzeit-Integrator -->
      <rect x="442" y="8" width="290" height="184" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="587" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">V06 F.20–21: Kurzzeit-Integrator</text>
      <text x="454" y="76" font-size="11.5" font-weight="700" fill="var(--text)">s(t)</text>
      <line x1="478" y1="72" x2="536" y2="72" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#arrS)"/>
      <circle cx="498" cy="72" r="2.5" fill="var(--text)"/>
      <polyline points="498,72 498,108 505,108" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5"/>
      <rect x="506" y="96" width="24" height="22" rx="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="518" y="111" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">T₀</text>
      <polyline points="530,108 536,108 536,92" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5"/>
      <!-- Diff triangle -->
      <polygon points="538,60 538,104 574,82" fill="var(--surface)" stroke="var(--text)" stroke-width="1.7"/>
      <text x="546" y="76" font-size="11" font-weight="800" fill="var(--accent-green)">+</text>
      <text x="546" y="96" font-size="12" font-weight="800" fill="var(--accent-red)">−</text>
      <line x1="574" y1="82" x2="604" y2="82" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#arrS)"/>
      <rect x="606" y="68" width="28" height="28" rx="4" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="620" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">I</text>
      <line x1="634" y1="82" x2="664" y2="82" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#arrS)"/>
      <text x="668" y="86" font-size="11.5" font-weight="700" fill="var(--text)">g(t)</text>
      <text x="587" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">H(p) = (1 − e^(−pT₀)) / p</text>
      <text x="587" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">p = 0 kutup-sıfır iptali → BIBO-Stabil ✓</text>
      <text x="587" y="177" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Sonsuz sayıda sıfır: p = j2πk/T₀</text>
    </svg>
    <div class="diagram-caption">V06 F.19 &amp; F.21: Solda integratör öncesi türev sinyallerini kullanan Direct Form; sağda T-Glied (gecikme) + I-Glied ile kurulan Kurzzeit-Integrator.</div>
  </div>

  <div class="formula-card">
    <h4>P-, I-, D-, T-Glieder &amp; Kurzzeit-Integrator (V06 F.20–21)</h4>
    <p>Sonlu sayıda kutup-sıfıra sahip sistemler toplayıcılar + <strong>P-Glied</strong> (Verstärker), <strong>I-Glied</strong> (Integrator) ve <strong>D-Glied</strong> (Differentiator) ile kurulabilir. Sonsuz sayıda sıfır veya gecikme için ise <span class="de-term" data-tr="İdeal gecikme elemanı h_T(t) = δ(t − T)">Laufzeitelement (T-Glied)</span> gerekir: \(h_{\text{T}}(t) = \delta(t - T)\).</p>
    <p><strong>Kurzzeit-Integrator (\(T_0\) penceresi boyunca entegrasyon):</strong></p>
    \[ g(t) = s(t) * \operatorname{rect}\left(\frac{t}{T_0} - \frac{1}{2}\right) = \int_{t-T_0}^{t} s(\tau)\,d\tau \]
    \[ h(t) = \operatorname{rect}\left(\frac{t}{T_0} - \frac{1}{2}\right) = \varepsilon(t) - \varepsilon(t - T_0) = \varepsilon(t) * \left[\delta(t) - \delta(t - T_0)\right] \stackrel{\mathcal{L}}{\longleftrightarrow} H(p) = \frac{1}{p}\left[1 - e^{-pT_0}\right] \]
    <ul>
      <li>\(p = 0\)'daki payda kutbu, paydaki \(1 - e^0 = 0\) sıfırı ile <strong>birbirini yok eder</strong> (\(\lim_{p\to 0}\frac{1-e^{-pT_0}}{p} = T_0\)) — bu yüzden sistem <strong>BIBO-stabildir!</strong> (Üstelik \(\int_0^\infty |h(t)|dt = T_0 < \infty\).)</li>
      <li>\(1 - e^{-j2\pi f T_0} = 0 \implies\) imajiner eksen (\(j2\pi f\)) üzerinde \(p = j\frac{2\pi k}{T_0}\) (\(k \in \mathbb{Z}\setminus\{0\}\)) noktalarında <strong>sonsuz sayıda sıfır</strong> vardır!</li>
    </ul>
  </div>
</div>

<!-- 3. ELEKTRİKSEL EMPEDANSLAR & OPAMP DEVRELERİ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Laplace Empedansları &amp; Operationsverstärker (OpAmp) Devreleri</div>
    </div>
    <span class="slide-badge">V06 F.22–29 • (2.58)–(2.60)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi — İdeal OpAmp'ın 2 Altın Kuralı:</strong> Açık çevrim kazancı \(v_0 \to \infty\) olduğu için çıkış \(U_2\) sınırlı kaldığında iki giriş ucu arasındaki gerilim \(U_1 = U_2/v_0 \to 0\) (<strong>sanal kısa devre: \(U_{1+} \approx U_{1-}\)</strong>) ve giriş akımları \(I_{1+} = I_{1-} \approx 0\)'dır! Bu iki kural sayesinde Laplace empedansları \(\vec{Z}_R = R\), \(\vec{Z}_C = \frac{1}{pC}\), \(\vec{Z}_L = pL\) ile bobin (\(L\)) kullanmadan yüksek dereceli aktif filtreler tasarlayabiliriz!
  </div>

  <div class="formula-card">
    <h4>Komplexe Widerstände (Laplace Empedansları) — (2.58)–(2.60) &amp; İdeal OpAmp</h4>
    \[ \vec{Z}_R = R \;\; (u = R i \leftrightarrow U = R I), \qquad \vec{Z}_C = \frac{1}{pC} \;\; \left(u = \frac{1}{C}\int i\,dt \leftrightarrow U = \frac{I}{pC}\right), \qquad \vec{Z}_L = pL \;\; \left(u = L\frac{di}{dt} \leftrightarrow U = pLI\right) \]
    <p><strong>Leerlauf'ta OpAmp (V06 F.23):</strong> \(U_2 = v\cdot U_1\) (\(v > 10^5\), idealde \(v \to \infty\)). Gerilim besleme sınırları \(\pm U_B\)'ye ulaşınca <span class="de-term" data-tr="Doyum / Kırpılma bölgesi (±U_B)">Sättigung</span> (doyum) oluşur. (Kırmızı not: Akıllı OpAmp tasarımıyla bobinler \(L\) kondansatör \(C\)'lerle değiştirilebilir!)</p>
  </div>

  <!-- SVG: OpAmp schematics (Inverting, Non-inv, Integrator/Diff, 2nd-order A.2.11) -->
  <div class="diagram-box">
    <svg viewBox="0 0 760 220" width="720" height="208" xmlns="http://www.w3.org/2000/svg">
      <!-- 1) Inverting OpAmp -->
      <rect x="6" y="8" width="242" height="204" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="127" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) Invertierend: −R₂/R₁</text>
      <circle cx="32" cy="110" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="15" y="114" font-size="10.5" font-weight="700" fill="var(--text)">u₀</text>
      <polyline points="32,100 32,76 50,76" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <rect x="50" y="69" width="34" height="14" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="67" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">R₁</text>
      <line x1="84" y1="76" x2="112" y2="76" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="96" cy="76" r="2.5" fill="var(--text)"/>
      <!-- Feedback R2 -->
      <polyline points="96,76 96,42 128,42" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <rect x="128" y="35" width="38" height="14" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.7"/>
      <text x="147" y="59" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">R₂ (veya C)</text>
      <polyline points="166,42 198,42 198,94" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <!-- OpAmp triangle -->
      <polygon points="112,62 112,126 176,94" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="120" y="82" font-size="13" font-weight="800" fill="var(--accent-red)">−</text>
      <text x="120" y="116" font-size="12" font-weight="800" fill="var(--accent-green)">+</text>
      <line x1="176" y1="94" x2="216" y2="94" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="198" cy="94" r="2.5" fill="var(--text)"/>
      <circle cx="218" cy="94" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="225" y="128" font-size="11" font-weight="800" fill="var(--rwth-blue)">u₂</text>
      <line x1="218" y1="100" x2="218" y2="152" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <!-- Ground line -->
      <polyline points="112,110 96,110 96,158" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <polyline points="32,120 32,158 218,158" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="86" y1="168" x2="106" y2="168" stroke="var(--text)" stroke-width="2"/>
      <line x1="96" y1="158" x2="96" y2="168" stroke="var(--text)" stroke-width="1.6"/>
      <text x="127" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">C geri beslemede → Integrator −1/(pRC)</text>

      <!-- 2) Non-inverting OpAmp -->
      <rect x="259" y="8" width="242" height="204" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="380" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">b) Nicht-invertierend: 1 + R₂/R₁</text>
      <circle cx="282" cy="110" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="266" y="114" font-size="10.5" font-weight="700" fill="var(--text)">u₀</text>
      <polyline points="282,100 282,66 364,66" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <polygon points="364,50 364,114 426,82" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="372" y="72" font-size="12" font-weight="800" fill="var(--accent-green)">+</text>
      <text x="372" y="102" font-size="13" font-weight="800" fill="var(--accent-red)">−</text>
      <line x1="426" y1="82" x2="466" y2="82" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="446" cy="82" r="2.5" fill="var(--text)"/>
      <!-- R2 and R1 divider -->
      <polyline points="364,98 338,98 338,122" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="338" cy="122" r="2.5" fill="var(--text)"/>
      <rect x="331" y="128" width="14" height="26" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="324" y="146" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">R₁</text>
      <line x1="338" y1="154" x2="338" y2="168" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="338" y1="122" x2="378" y2="122" stroke="var(--text)" stroke-width="1.6"/>
      <rect x="378" y="115" width="36" height="14" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.7"/>
      <text x="396" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">R₂</text>
      <polyline points="414,122 446,122 446,82" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <polyline points="282,120 282,168 466,168" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="468" cy="82" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="468" y1="88" x2="468" y2="160" stroke="var(--accent-green)" stroke-width="1.5" marker-end="url(#arrS)"/>
      <text x="475" y="126" font-size="11" font-weight="800" fill="var(--accent-green)">u₂</text>
      <text x="380" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">Giriş (+) ucuna, gerilim bölücü (−) ucuna</text>

      <!-- 3) 2nd-order Active Filter (V06 F.29 / Übung A.2.11) -->
      <rect x="512" y="8" width="242" height="204" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="633" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">c) Aktif 2. Derece Filtre (F.29)</text>
      <circle cx="534" cy="112" r="10" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="518" y="116" font-size="10" font-weight="700" fill="var(--text)">u₀</text>
      <polyline points="534,102 534,80 546,80" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <rect x="546" y="74" width="26" height="12" fill="var(--surface)" stroke="var(--text)" stroke-width="1.4"/>
      <text x="559" y="69" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">R</text>
      <line x1="572" y1="80" x2="594" y2="80" stroke="var(--text)" stroke-width="1.5"/>
      <circle cx="582" cy="80" r="2.2" fill="var(--text)"/>
      <!-- C1 to ground -->
      <line x1="582" y1="80" x2="582" y2="112" stroke="var(--text)" stroke-width="1.4"/>
      <line x1="574" y1="112" x2="590" y2="112" stroke="var(--text)" stroke-width="2"/>
      <line x1="574" y1="119" x2="590" y2="119" stroke="var(--text)" stroke-width="2"/>
      <line x1="582" y1="119" x2="582" y2="156" stroke="var(--text)" stroke-width="1.4"/>
      <text x="571" y="120" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">C₁</text>
      <!-- second R -->
      <rect x="594" y="74" width="26" height="12" fill="var(--surface)" stroke="var(--text)" stroke-width="1.4"/>
      <text x="607" y="69" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">R</text>
      <line x1="620" y1="80" x2="644" y2="80" stroke="var(--text)" stroke-width="1.5"/>
      <circle cx="634" cy="80" r="2.2" fill="var(--text)"/>
      <!-- Top feedback R from node x=582 to output -->
      <polyline points="582,80 582,40 622,40" fill="none" stroke="var(--text)" stroke-width="1.4"/>
      <rect x="622" y="34" width="28" height="12" fill="var(--surface)" stroke="var(--text)" stroke-width="1.4"/>
      <text x="636" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">R</text>
      <polyline points="650,40 718,40 718,96" fill="none" stroke="var(--text)" stroke-width="1.4"/>
      <!-- Inner feedback C2 from node x=634 to output -->
      <polyline points="634,80 634,58 666,58" fill="none" stroke="var(--text)" stroke-width="1.4"/>
      <line x1="666" y1="50" x2="666" y2="66" stroke="var(--accent-cyan)" stroke-width="2"/>
      <line x1="673" y1="50" x2="673" y2="66" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="670" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">C₂</text>
      <polyline points="673,58 718,58" fill="none" stroke="var(--text)" stroke-width="1.4"/>
      <!-- OpAmp -->
      <polygon points="644,68 644,124 698,96" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="651" y="84" font-size="11" font-weight="800" fill="var(--accent-red)">−</text>
      <text x="651" y="114" font-size="11" font-weight="800" fill="var(--accent-green)">+</text>
      <line x1="698" y1="96" x2="732" y2="96" stroke="var(--text)" stroke-width="1.5"/>
      <polyline points="644,110 632,110 632,156" fill="none" stroke="var(--text)" stroke-width="1.4"/>
      <polyline points="534,122 534,156 732,156" fill="none" stroke="var(--text)" stroke-width="1.4"/>
      <text x="735" y="130" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">u₂</text>
      <line x1="732" y1="100" x2="732" y2="152" stroke="var(--rwth-blue)" stroke-width="1.4" marker-end="url(#arrS)"/>
      <text x="633" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">H(p) ≈ −(1/(RC₁RC₂)) / [p² + (3/(RC₁))p + ...]</text>
    </svg>
    <div class="diagram-caption">V06 F.24–29: Temel OpAmp devreleri ve bobinsiz (indüktanssız) aktif 2. derece filtre (Übung A.2.11).</div>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Türetme (V06 F.24–25): Invertierender OpAmp (Eviren Yükselteç)">
      <p>Giriş gözü (1) ve geri besleme gözü (2) için çevre denklemlerini yazalım (\(I_{1-} = 0\) nedeniyle \(R_1\) ve \(R_2\)'den aynı \(I_1(p)\) akımı akar!):</p>
      \[ \text{Göz 1: } -U_0(p) + I_1(p)R_1 + U_1(p) = 0, \qquad \text{Göz 2: } -U_1(p) + I_1(p)R_2 + U_2(p) = 0, \qquad \frac{U_2(p)}{U_1(p)} = v_0 \to \infty \]
      <p>Göz 2'den \(I_1(p) = \frac{1}{R_2}(U_1(p) - U_2(p))\) çekip Göz 1'e koyalım:</p>
      \[ -U_0(p) + \frac{R_1}{R_2}\left(U_1(p) - U_2(p)\right) + U_1(p) = 0 \;\Longrightarrow\; U_1(p)\left(1 + \frac{R_1}{R_2}\right) - U_2(p)\frac{R_1}{R_2} = U_0(p) \]
      <p>\(U_1(p) = U_2(p)/v_0\) yazıp \(v_0 \to \infty\) limitini alırsak (\(\frac{1}{v_0} \to 0\)):</p>
      \[ U_2(p) = \frac{U_0(p)}{\cancel{\frac{1}{v_0}} + \cancel{\frac{1}{v_0}\frac{R_1}{R_2}} - \frac{R_1}{R_2}} \xrightarrow{\;v_0 \to \infty\;} H(p) = \frac{U_2(p)}{U_0(p)} \approx -\frac{R_2}{R_1} \]
    </div>

    <div class="step-item" data-step-title="2. Türetme (V06 F.26): Nicht-invertierender OpAmp (Evirmeyen Yükselteç)">
      <p>\(u_0(t)\) doğrudan \(+\) girişine bağlıdır; çıkış \(R_2\) ve \(R_1\) gerilim bölücüsüyle \(-\) ucuna döner:</p>
      \[ \text{Göz 1: } 0 = -U_0(p) + I_2(p)R_1 + \underbrace{\frac{U_2(p)}{v_0}}_{U_1(p)}, \qquad \text{Göz 2: } U_2(p) = I_2(p)(R_1 + R_2) \]
      <p>\(v_0 \to \infty\) için Göz 1'den \(I_2(p) \approx \frac{U_0(p)}{R_1}\) çıkar. Göz 2'de yerine koyarsak:</p>
      \[ U_2(p) \approx \frac{U_0(p)}{R_1}\cdot(R_1 + R_2) = U_0(p)\cdot\left(1 + \frac{R_2}{R_1}\right) \;\Longrightarrow\; H(p) = \frac{U_2(p)}{U_0(p)} \approx 1 + \frac{R_2}{R_1} \]
    </div>

    <div class="step-item" data-step-title="3. Türetme (V06 F.27–29): OpAmp Integrator, Differentiator &amp; Aktives Filter 2. Ordnung">
      <ul>
        <li><strong>OpAmp-Integrator (F.27):</strong> Eviren devrede \(R_2 \to \vec{Z}_C = \frac{1}{pC}\):
          \[ H(p) = \frac{U_2(p)}{U_0(p)} \approx -\frac{\vec{Z}_C}{R} = -\frac{1}{p}\cdot\frac{1}{RC} \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; h(t) \approx -\frac{1}{RC}\,\varepsilon(t) \]</li>
        <li><strong>OpAmp-Differentiator (F.28):</strong> Eviren devrede giriş \(R_1 \to \vec{Z}_C = \frac{1}{pC}\):
          \[ H(p) = \frac{U_2(p)}{U_0(p)} \approx -\frac{R}{\vec{Z}_C} = -pRC \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; h(t) \approx -RC\,\delta'(t) \]</li>
        <li><strong>Aktives Filter 2. Ordnung (F.29, Übung A.2.11):</strong> Bobin kullanmadan sadece 3 direnç \(R\), 2 kondansatör \(C_1, C_2\) ve 1 OpAmp ile:
          \[ H(p) \approx -\frac{\dfrac{1}{RC_1 RC_2}}{p^2 + \dfrac{3}{RC_1}p + \dfrac{1}{RC_1 RC_2}} \]
          <em>(Burada 2 kutup vardır; bileşen seçimine göre gerçel veya eşlenik karmaşık olabilir!)</em></li>
      </ul>
    </div>
  </div>
</div>

<!-- 4. BUTTERWORTH-TIEFPASSFILTER & LAB 6 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Kausales Butterworth-Tiefpassfilter (\(P = 1, 2, 3\)) &amp; Lab 6</div>
    </div>
    <span class="slide-badge">V06 F.30–32 • V07 F.53–54 • (5.74)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 10 Saniyede Sezgi:</strong> İdeal alçak geçiren filtre imkansız (non-kausal) olduğundan gerçek dünyada geçirme bandında mümkün olduğunca <strong>düz</strong> (dalgalanmasız) kalan en ünlü filtre <span class="de-term" data-tr="Geçirme bandında maksimum düz genlik yanıtına sahip alçak geçiren filtre">Butterworth-Tiefpassfilter</span>'dir. Kuralı sihirli derecede basittir: Tüm sıfırları \(\infty\)'a at, <strong>\(P\) adet kutbu da sol yarı düzlemdeki \(\omega_{\text{g}}\) yarıçaplı yarım çembere eşit açılarla diz!</strong> (Her \(P\) derecesi için geçiş noktası \(\omega = \omega_{\text{g}}\)'da \(|H(j\omega_{\text{g}})| = 1/\sqrt{2} \approx -3\,\text{dB}\) olur!)
  </div>

  <div class="formula-card">
    <h4>Kausales Butterworth-Tiefpassfilter: \(P = 1, 2, 3\) Tam Formülleri</h4>
    <ul>
      <li><strong>\(P = 1\) (RC-Tiefpass, V06 F.30):</strong> Tek kutup \(-\omega_{\text{g}}\) noktasında (\(180^\circ\)):
        \[ H(p) = \frac{\omega_{\text{g}}}{p + \omega_{\text{g}}}, \qquad \omega_{\text{g}} = \frac{1}{RC} \]</li>
      <li><strong>\(P = 2\) (RLC-Schaltung, V06 F.31 / V07 F.53):</strong> 2 kutup arasında \(90^\circ\) açıklık (\(\pm 45^\circ = \pm\pi/4\)):
        \[ H(p) = \frac{\omega_{\text{g}}^2}{\left(p + \omega_{\text{g}} e^{j\pi/4}\right)\left(p + \omega_{\text{g}} e^{-j\pi/4}\right)} = \frac{\omega_{\text{g}}^2}{p^2 + \sqrt{2}\,\omega_{\text{g}}p + \omega_{\text{g}}^2} \]
        RLC transfer fonksiyonu \(\frac{1/(LC)}{p^2+(R/L)p+1/(LC)}\) ile eşleştirildiğinde (\(\xi = \cos 45^\circ = \frac{1}{\sqrt{2}}\)):
        \[ \omega_{\text{g}} = \frac{1}{\sqrt{LC}} \quad\text{ve}\quad \frac{R}{L} = \sqrt{2}\,\omega_{\text{g}} \;\Longrightarrow\; R = \sqrt{\frac{2L}{C}} \]</li>
      <li><strong>\(P = 3\) (V06 F.32 / V07 F.54, Eq. 5.74):</strong> 3 kutup arasında \(60^\circ\) açıklık (\(0^\circ\) yani \(-\omega_{\text{g}}\) ve \(\pm 60^\circ = \pm\pi/3\)):
        \[ H(p) = \frac{\omega_{\text{g}}^3}{(p + \omega_{\text{g}})\left(p + \omega_{\text{g}} e^{j\pi/3}\right)\left(p + \omega_{\text{g}} e^{-j\pi/3}\right)} = \frac{\omega_{\text{g}}^3}{(p + \omega_{\text{g}})(p^2 + \omega_{\text{g}} p + \omega_{\text{g}}^2)} = \frac{\omega_{\text{g}}^3}{p^3 + 2\omega_{\text{g}} p^2 + 2\omega_{\text{g}}^2 p + \omega_{\text{g}}^3} \qquad (5.74) \]</li>
    </ul>
  </div>

  <!-- SVG: Butterworth P=1, P=2, P=3 Pole Semicircles -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 205" width="700" height="194" xmlns="http://www.w3.org/2000/svg">
      <!-- P=1 -->
      <rect x="8" y="8" width="232" height="188" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="124" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">P = 1 (RC-Tiefpass)</text>
      <line x1="30" y1="112" x2="218" y2="112" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="158" y1="42" x2="158" y2="180" stroke="var(--text-muted)" stroke-width="1.4"/>
      <path d="M 158,52 A 60,60 0 0,0 158,172" fill="none" stroke="var(--text)" stroke-width="1.6" stroke-dasharray="5,4"/>
      <text x="98" y="117" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="78" y="128" font-size="11" font-weight="700" fill="var(--text)">−ω_g</text>
      <text x="164" y="56" font-size="11" font-weight="700" fill="var(--text)">jω_g</text>
      <text x="124" y="188" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">H(p) = ω_g / (p + ω_g)</text>

      <!-- P=2 -->
      <rect x="254" y="8" width="232" height="188" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="370" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">P = 2 (RLC: 90° aralık, ±45°)</text>
      <line x1="276" y1="112" x2="464" y2="112" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="404" y1="42" x2="404" y2="180" stroke="var(--text-muted)" stroke-width="1.4"/>
      <path d="M 404,52 A 60,60 0 0,0 404,172" fill="none" stroke="var(--text)" stroke-width="1.6" stroke-dasharray="5,4"/>
      <line x1="404" y1="112" x2="362" y2="70" stroke="var(--accent-green)" stroke-width="1.3" stroke-dasharray="3,3"/>
      <line x1="404" y1="112" x2="362" y2="154" stroke="var(--accent-green)" stroke-width="1.3" stroke-dasharray="3,3"/>
      <text x="362" y="75" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="362" y="159" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="328" y="128" font-size="11" font-weight="700" fill="var(--text)">−ω_g</text>
      <text x="410" y="56" font-size="11" font-weight="700" fill="var(--text)">jω_g</text>
      <text x="370" y="188" text-anchor="middle" font-size="10.5" fill="var(--accent-green)">R = √(2L/C), ξ = 1/√2</text>

      <!-- P=3 -->
      <rect x="500" y="8" width="232" height="188" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="616" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">P = 3 (60° aralık, Eq. 5.74)</text>
      <line x1="522" y1="112" x2="710" y2="112" stroke="var(--text-muted)" stroke-width="1.4"/>
      <line x1="650" y1="42" x2="650" y2="180" stroke="var(--text-muted)" stroke-width="1.4"/>
      <path d="M 650,52 A 60,60 0 0,0 650,172" fill="none" stroke="var(--text)" stroke-width="1.6" stroke-dasharray="5,4"/>
      <line x1="650" y1="112" x2="620" y2="60" stroke="var(--accent-cyan)" stroke-width="1.3" stroke-dasharray="3,3"/>
      <line x1="650" y1="112" x2="620" y2="164" stroke="var(--accent-cyan)" stroke-width="1.3" stroke-dasharray="3,3"/>
      <text x="590" y="117" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="620" y="65" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="620" y="169" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-red)">×</text>
      <text x="568" y="128" font-size="11" font-weight="700" fill="var(--text)">−ω_g</text>
      <text x="656" y="56" font-size="11" font-weight="700" fill="var(--text)">jω_g</text>
      <text x="616" y="188" text-anchor="middle" font-size="10.5" fill="var(--accent-cyan)">(p+ω_g)(p² + ω_gp + ω_g²)</text>
    </svg>
    <div class="diagram-caption">V06 F.30–32 &amp; V07 F.53–54: Butterworth filtre kutupları LHE yarım çemberi üzerinde simetrik ve eşit aralıklıdır (P=2: ±45°, P=3: 0° &amp; ±60°).</div>
  </div>

  <div class="casio-tip">
    <strong>🧮 Casio ile Butterworth \(P=2, 3\) Kutup Doğrulaması (<code>MODE 5 → 3</code>):</strong>
    Örneğin \(\omega_{\text{g}} = 10\,\text{rad/s}\) için \(p^2 + \sqrt{2}\cdot 10\,p + 100 = 0\) katsayılarını girdiğinde \(p_{1,2} \approx -7{,}07 \pm 7{,}07i\) çıkar; mutlak değeri \(|p| = \sqrt{7{,}07^2+7{,}07^2} = 10 = \omega_{\text{g}}\) doğrulanır!
    <div style="margin-top:8px"><button class="btn-mini" type="button" onclick="openCasioScenario(2)">🧮 Casio'da Canlı Gör (EQN Kökler)</button></div>
  </div>

  <h3>🧪 Lab 6: İnteraktif OpAmp &amp; Butterworth (\(P = 1, 2, 3\)) Laboratuvarı</h3>
  <p>Sekmeler arasında geçiş yaparak hem 4 OpAmp devresini bileşen değerleriyle şematik üzerinde gör hem de \(P = 1, 2, 3\) Butterworth kutup yarım çemberi ile \(|H(j\omega)|\) süzgeç eğrilerini karşılaştır:</p>
  <div id="lab-opamp-butterworth" class="lab-mount"></div>

  <div style="margin-top:18px;display:flex;justify-content:flex-end">
    <button class="done-toggle" data-done="sec-et3-v06-synth-opamp">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
