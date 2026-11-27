window.KGU_SECTIONS = window.KGU_SECTIONS || {};

/* ============================================================================
   ET3 KGÜ — KAPITEL 3: FOURIER-REIHE (FR) & FOURIER-TRANSFORMATION (FT)
   Aufgabe 3.1 – 3.14 (Kitap S. 7–10 / PDF s. 13–16 • Çözüm S. 32–39 / PDF s. 38–45)
   Soru Tipleri KT-9 – KT-12 + 4 Özgün 1'e 1 Pratik Kartı (12 İpucu) + 6 SVG
   ============================================================================ */
window.KGU_SECTIONS['sec-k-kap3'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🌊 Kapitel 3 KGÜ • Aufgabe 3.1 – 3.14 (14 Tam Çözüm)</span>
    <span class="hero-tag">📄 Kitap S. 7–10 (PDF s. 13–16) • Çözüm S. 32–39 (PDF s. 38–45)</span>
    <span class="hero-tag">🎯 Soru Tipleri KT-9, KT-10, KT-11, KT-12</span>
    <span class="hero-tag">✍️ 4 Özgün Pratik Kartı • 12 Kademeli İpucu • 6 SVG Şema</span>
  </div>
  <h1>Kapitel 3 KGÜ — Fourier Serisi (FR), Periyodik Sistemler &amp; Fourier Dönüşümü (FT)</h1>
  <p>Bu bölümde RWTH Aachen <strong>ET3</strong> (<em>Grundgebiete der Elektrotechnik 3 — Elektrik Mühendisliğinin Temelleri 3</em>) <strong>KGÜ</strong> (<em>Kleingruppenübung — Küçük Grup Alıştırması</em>) kitapçığının 3. bölümündeki <strong>tüm 14 görevi (3.1–3.14)</strong> hiçbir cebirsel adım atlamadan, her kısaltmayı açarak sıfırdan öğreniyoruz. Önce sinyallerin çift/tek ayrıştırması ve <span class="de-term" data-tr="Fourier Serisi: T periyotlu bir sinyali F = 1/T temel frekansının tam sayı katları kF cinsinden ayrık harmoniklerin toplamı olarak yazan açılım.">Fourier-Reihe</span> spektrumundan zaman sinyali sentezini (<strong>KT-9: 3.1–3.4</strong>), sonra 7 farklı periyodik dalga formunun katsayı hesabı ve özellik teoremlerini (<strong>KT-10: 3.5, 3.7, 3.8</strong>), ardından periyodik girişlerin <strong>LTI</strong> filtreden geçişi ile iki aperiyodik sinyalin konvolüsyonundan periyodik çıkış üretme mucizesini (<strong>KT-11: 3.6, 3.12</strong>) ve son olarak <span class="de-term" data-tr="Fourier Dönüşümü: Periyodik olmayan (ve Dirac dağılımlarıyla periyodik) sinyallerin sürekli frekans spektrumunu S(f) veren integral dönüşümü.">Fourier-Transformation</span> türev/integral teoremleri ile 10 klasik dönüşümü (<strong>KT-12: 3.9–3.11, 3.13, 3.14</strong>) tek tek çözüyoruz.</p>
</div>

<!-- HIZLI GEZİNME ÇUBUĞU -->
<div class="sub-jump" aria-label="Kapitel 3 KGÜ hızlı gezinme">
  <a href="#kt-9">KT-9 (3.1–3.4)</a>
  <a href="#k3-1">3.1</a>
  <a href="#k3-2">3.2</a>
  <a href="#k3-3">3.3</a>
  <a href="#k3-4">3.4</a>
  <a href="#kt-10">KT-10 (3.5, 3.7, 3.8)</a>
  <a href="#k3-5">3.5 (a–g)</a>
  <a href="#k3-7">3.7 (a–e)</a>
  <a href="#k3-8">3.8</a>
  <a href="#kt-11">KT-11 (3.6, 3.12)</a>
  <a href="#k3-6">3.6 (a–c)</a>
  <a href="#k3-12">3.12 (a–c)</a>
  <a href="#kt-12">KT-12 (3.9–3.14)</a>
  <a href="#k3-9">3.9</a>
  <a href="#k3-10">3.10 (a–d)</a>
  <a href="#k3-11">3.11</a>
  <a href="#k3-13">3.13</a>
  <a href="#k3-14">3.14 (a–j)</a>
</div>

<!-- SIFIRDAN ÖN BİLGİ, KISALTMALAR VE SEMBOL TABLOSU -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧱 Başlamadan Önce: Kapitel 3 Sıfır Ön Bilgi Sözlüğü, Semboller ve RWTH IENT Kuralları</div>
      <div style="font-size:13px;color:var(--text-muted)">Bu bölümde karşına çıkacak her kısaltmanın açılımı, her sembolün birimi ve sınavda puan kurtaran kurallar</div>
    </div>
    <span class="slide-badge">SIFIR ÖN BİLGİ</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Fourier Analizi Gerçekte Ne Yapar? (Gündelik Müzik Benzetmesi)</div>
    <p>Bir piyano akorunu mikrofona kaydettiğini düşün: ekranda gördüğün karmaşık dalga <span class="de-term" data-tr="Zaman alanı: Sinyali t zamanına göre çizdiğimiz ve incelediğimiz görünüm.">Zeitbereich</span> (zaman alanı) sinyalidir \(s(t)\). Kulağın ise bu karmaşık dalgayı tek tek notalara (Do, Mi, Sol — yani saf frekanslara) ayırır! İşte <strong>Fourier Analizi</strong> matematiksel bir kulaktır: eğer sinyal kendini her \(T\) saniyede bir tıpatıp tekrarlıyorsa (<span class="de-term" data-tr="Periyodik sinyal: s_p(t + T) = s_p(t) eşitliğini sağlayan, sonsuza dek kendini tekrarlayan dalga.">periodisches Signal</span>), yalnızca temel frekans \(F = \frac{1}{T}\) ve tam sayı katları \(kF\) notaları gerekir — buna <strong>FR</strong> (<em>Fourier-Reihe — Fourier Serisi</em>) denir. Sinyal kendini tekrarlamıyorsa (<span class="de-term" data-tr="Aperiyodik sinyal: Kendini sabit bir T periyoduyla tekrarlamayan, genellikle tek seferlik darbe veya oransız frekans karışımı sinyal.">aperiodisches Signal</span>), sürekli tüm \(f \in \mathbb{R}\) frekans notaları gerekir — buna <strong>FT</strong> (<em>Fourier-Transformation — Fourier Dönüşümü</em>) denir.</p>
  </div>

  <div class="abbr-grid">
    <div class="abbr-chip"><strong>FR</strong> — <em>Fourier-Reihe (Fourier Serisi)</em>: \(T\) periyotlu sinyalleri \(S_p(k)\) ayrık katsayıları ve \(e^{j2\pi kFt}\) harmonikleriyle yazan seri açılımı.</div>
    <div class="abbr-chip"><strong>FT / IFT</strong> — <em>Fourier-Transformation / Inverse Fourier-Transformation</em>: Zaman sinyali \(s(t)\) ile sürekli frekans spektrumu \(S(f)\) arasındaki çift yönlü integral dönüşümü.</div>
    <div class="abbr-chip"><strong>LTI</strong> — <em>Linear Time-Invariant (Linear zeitinvariant)</em>: Doğrusal (toplama ve sabit çarpanı koruyan) ve zamanla değişmeyen (giriş kayınca çıkış da aynı miktarda kayan) sistem.</div>
    <div class="abbr-chip"><strong>DC / AC</strong> — <em>Direct Current / Alternating Current (Gleichanteil / Wechselanteil)</em>: Sinyalin \(f = 0\) frekansındaki sabit ortalaması \(S_p(0)\) ile sıfır dışı frekanslardaki salınan bileşenleri.</div>
    <div class="abbr-chip"><strong>KGÜ</strong> — <em>Kleingruppenübung</em>: RWTH Aachen’da sınav çekirdeğini oluşturan küçük grup alıştırma kitapçığı.</div>
    <div class="abbr-chip"><strong>IENT</strong> — <em>Institut für Nachrichtentechnik</em>: RWTH Aachen İletişim Tekniği Enstitüsü (ET3 ders notu ve sınav notasyonunun sahibi).</div>
    <div class="abbr-chip"><strong>SI</strong> — <em>Système International d'Unités</em>: Uluslararası Birim Sistemi (zaman \(\text{s}\), frekans \(\text{Hz} = \text{s}^{-1}\), açı \(\text{rad}\)).</div>
    <div class="abbr-chip"><strong>\(\fcorr\) / \(\rcorr\)</strong> — <em>Korrespondenzzeichen (Dönüşüm Çifti İşareti)</em>: İçi boş daire (\(\circ\)) zaman alanını, dolu daire (\(\bullet\)) frekans alanını gösterir!</div>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr>
          <th>Sembol</th>
          <th>Orijinal Adı (DE / EN)</th>
          <th>Türkçe Anlamı &amp; Tanım Formülü</th>
          <th>SI Birimi</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>\(s_g(t),\; s_u(t)\)</td><td>Gerade / Ungerade Komponente</td><td>Gerçel sinyal için \(s_g(t)=\frac{1}{2}[s(t)+s(-t)]\) (çift), \(s_u(t)=\frac{1}{2}[s(t)-s(-t)]\) (tek)</td><td>\(s(t)\) ile aynı</td></tr>
        <tr><td>\(T,\; F = f_0 = \frac{1}{T}\)</td><td>Periode &amp; Grundfrequenz</td><td>Tekrar süresi \(T\) ve temel frekans \(F = 1/T\)</td><td>\(\text{s},\; \text{Hz}=\text{s}^{-1}\)</td></tr>
        <tr><td>\(S_p(k)\)</td><td>Fourier-Reihenkoeffizient</td><td>\(S_p(k) = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t) e^{-j2\pi k F t}\,dt\), sentez: \(s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k) e^{j2\pi k F t}\)</td><td>\(s_p(t)\) ile aynı</td></tr>
        <tr><td>\(S(f)\)</td><td>Fourier-Transformierte (Spektrum)</td><td>\(S(f) = \int_{-\infty}^{\infty} s(t) e^{-j2\pi f t}\,dt\), ters: \(s(t) = \int_{-\infty}^{\infty} S(f) e^{+j2\pi f t}\,df\)</td><td>\([s]\cdot\text{s}\)</td></tr>
        <tr><td>\(\varepsilon(t)\)</td><td>Sprungfunktion (Heaviside)</td><td>Birim basamak fonksiyonu: \(t &lt; 0\) için \(0\), \(t &gt; 0\) için \(1\)</td><td>boyutsuz</td></tr>
        <tr><td>\(\delta(t)\)</td><td>Dirac-Impuls (Delta-Distribution)</td><td>\(t=0\)’da sonsuz dar, alanı \(1\) olan dürtü; eleme özelliği \(\int f(t)\delta(t-t_0)\,dt = f(t_0)\)</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(\operatorname{rect}(x)\)</td><td>Rechteckfunktion</td><td>Dikdörtgen darbesi: \(|x| &lt; \frac{1}{2}\) için \(1\), \(|x| &gt; \frac{1}{2}\) için \(0\) (toplam genişlik \(1\))</td><td>boyutsuz</td></tr>
        <tr><td>\(\operatorname{si}(x)\)</td><td>Spaltfunktion (IENT notasyonu!)</td><td>\(\operatorname{si}(x) = \frac{\sin(x)}{x}\) (\(x=0\)’da limit \(1\)); dikkat: \(\operatorname{rect}(t) \fcorr \operatorname{si}(\pi f)\)</td><td>boyutsuz</td></tr>
        <tr><td>\(h(t),\; H(f)\)</td><td>Impulsantwort &amp; Übertragungsfunktion</td><td>LTI sistemin dürtü yanıtı ve frekans yanıtı (\(h(t) \fcorr H(f)\), \(g = s * h \fcorr G = S\cdot H\))</td><td>\(\text{s}^{-1}\), boyutsuz</td></tr>
        <tr><td>\(*\)</td><td>Faltungsoperator (Convolution)</td><td>Konvolüsyon: \((s * h)(t) = \int_{-\infty}^{\infty} s(\tau) h(t - \tau)\,d\tau\)</td><td>—</td></tr>
      </tbody>
    </table>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınavda En Çok Puan Kurtaran 3 Altın Köprü (FR ↔ FT &amp; Euler &amp; Dirac Tarağı)</div>
    <ul>
      <li><strong>1) Euler Özdeşlikleri (Sıfırdan Referans):</strong> Karmaşık üstel fonksiyon \(e^{j\theta} = \cos\theta + j\sin\theta\) ve eşleniği \(e^{-j\theta} = \cos\theta - j\sin\theta\) toplanıp çıkarılınca:
        \[ \cos\theta = \frac{e^{j\theta} + e^{-j\theta}}{2}, \qquad \sin\theta = \frac{e^{j\theta} - e^{-j\theta}}{2j}, \qquad \frac{1}{j} = -j, \qquad e^{\pm j\pi k} = (-1)^k \;\;(k \in \mathbb{Z}) \]
      </li>
      <li><strong>2) Periyodik Sinyalin FT’si = Dirac Çizgi Spektrumu:</strong> Bir periyodik sinyalin hem <strong>FR</strong> katsayıları \(S_p(k)\) hem <strong>FT</strong> spektrumu \(S(f)\) şu altın denklemle bağlıdır:
        \[ s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k) e^{j2\pi k F t} \quad \fcorr \quad S(f) = \sum_{k=-\infty}^{\infty} S_p(k)\,\delta(f - kF) \]
        Bu sayede <strong>Dirac tarağı</strong> (<span class="de-term" data-tr="Dürtü tarağı: T aralıklarla sonsuz dizilmiş birim Dirac dürtüleri toplamı.">Impulskamm</span>) dönüşüm çifti olan \(\sum_{n=-\infty}^{\infty} \delta(t - nT) \fcorr \frac{1}{T}\sum_{k=-\infty}^{\infty} \delta\bigl(f - \frac{k}{T}\bigr)\) ile 3.5(d–f), 3.6 ve 3.14(h,j) tek satırda çözülür!</li>
      <li><strong>3) Gerçel Sinyalde Simetri Tablosu:</strong> \(s(t) \in \mathbb{R} \implies S(-f) = S^*(f)\) ve \(S_p(-k) = S_p^*(k)\). Ayrıca:
        \(s_g(t) \fcorr \Re\{S(f)\}\) (çift ve gerçel) ile \(s_u(t) \fcorr j\Im\{S(f)\}\) (tek ve saf sanal)!</li>
    </ul>
  </div>
</div>

<!-- ==========================================================================
     SORU TİPİ KT-9: ÇİFT/TEK AYRIŞTIRMA & FR SPEKTRUMUNDAN ZAMAN SİNYALİ
     Aufgabe 3.1, 3.2, 3.3, 3.4
     ========================================================================== -->
<div class="rezept-box" id="kt-9">
  <div class="rezept-title">🧪 SORU TİPİ KT-9 (Aufgabe 3.1, 3.2, 3.3, 3.4) — Çift/Tek Ayrıştırma &amp; Fourier Serisi (FR) Spektrumundan Zaman Sinyali Tarifi (Rezept)</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> (i) Bir \(s(t)\) grafiği verilip <em>“gerade und ungerade Komponente skizzieren”</em> deniyorsa; (ii) yalnızca birkaç tane \(S_p(k)\) katsayısı veya simetri + ortalama güç (\(\frac{1}{T}\int s_p^2 dt\)) koşulları verilip zaman sinyali \(s_p(t)\) soruluyorsa; ya da (iii) \(s_{p1}(1-t) + s_{p1}(t-1)\) gibi zaman aynalamalı/kaydırmalı bir periyodik sinyalin temel frekansı ve katsayıları soruluyorsa bu tarif uygulanır!</p>
  <ol>
    <li><strong>Çift/Tek Ayrıştırma (Gerçel Sinyal):</strong> Önce \(s(-t)\)’yi (grafiği dikey \(s\)-eksenine göre ayna simetriği alarak) zihninde veya kağıtta çiz. Sonra her aralıkta ayrı ayrı ortalama ve yarı-fark al:
      \[ s_g(t) = \frac{1}{2}\bigl[s(t) + s(-t)\bigr], \qquad s_u(t) = \frac{1}{2}\bigl[s(t) - s(-t)\bigr] \]
      Kontrol: Her \(t\) noktasında \(s_g(t) + s_u(t) = s(t)\), \(s_g(-t) = s_g(t)\) ve \(s_u(-t) = -s_u(t)\) (özellikle süreklilik varsa \(s_u(0) = 0\)) sağlanmalıdır!</li>
    <li><strong>Katsayılardan Kosinüs Süperpozisyonuna (Form 3.13):</strong> Gerçel sinyalde \(S_p(-k) = S_p^*(k)\) olduğundan \(+k\) ve \(-k\) terimlerini eşleştir:
      \[ s_p(t) = S_p(0) + \sum_{k=1}^{\infty} 2\Re\bigl\{S_p(k) e^{j2\pi k F t}\bigr\} = S_p(0) + \sum_{k=1}^{\infty} 2|S_p(k)|\cos\bigl(2\pi k F t + \varphi_k\bigr) \]
      Burada \(F = \frac{1}{T}\) ve \(S_p(k) = |S_p(k)| e^{j\varphi_k}\) (örneğin \(+j = e^{+j\pi/2}\), \(-j = e^{-j\pi/2}\)).</li>
    <li><strong>Koşullardan Sinyal Belirleme (Parseval + Simetri):</strong> Verilen her maddeyi doğrudan \(S_p(k)\) kısıtına çevir: gerçel \(\implies S_p(-k)=S_p^*(k)\); tek \(\implies \Re\{S_p(k)\}=0, S_p(0)=0\); çift \(\implies \Im\{S_p(k)\}=0\); ortalama güç \(\implies \frac{1}{T}\int_{-T/2}^{T/2} |s_p(t)|^2 dt = \sum_{k=-\infty}^{\infty} |S_p(k)|^2\) (<span class="de-term" data-tr="Parseval Güç Teoremi: Periyodik bir sinyalin zamandaki ortalama karesel gücü, tüm FR katsayılarının mutlak karelerinin toplamına eşittir.">Parsevalsches Theorem</span>).</li>
  </ol>
</div>

<!-- ==================== AUFGABE 3.1 ==================== -->
<article class="aufgabe-card" id="k3-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.1 — Gerçel Sinyallerin Çift (\(s_g\)) ve Tek (\(s_u\)) Bileşenlerinin Çizimi (a, b, c)</div>
    <span class="page-ref">Kitap S. 7 (PDF s. 13) • Çözüm S. 32 (PDF s. 38)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aşağıdaki üç sinyalin <span class="de-term" data-tr="Çift bileşen: s_g(-t) = s_g(t) sağlayan, y eksenine göre ayna simetrik kısım.">gerade Komponente</span> \(s_g(t)\) ve <span class="de-term" data-tr="Tek bileşen: s_u(-t) = -s_u(t) sağlayan, orijine göre nokta simetrik kısım.">ungerade Komponente</span> \(s_u(t)\) bileşenlerini tüm karakteristik değerleriyle birlikte çiziniz:</p>
    <ul>
      <li><strong>a)</strong> \([0, 2]\) aralığında üçgen darbe: \(t=0\)’da \(0\), \(t=1\)’de tepe değeri \(1\), \(t=2\)’de \(0\); dışarıda \(0\).</li>
      <li><strong>b)</strong> \(t &lt; -2\) için \(0\); \([-2, -1]\)’de \(0\to 1\) yükselir; \([-1, 0]\)’da \(1\to 0\) iner; \([0, 1]\)’de \(0\to 1\) yükselir; \(t \ge 1\) için sonsuza dek sabit \(1\) kalır.</li>
      <li><strong>c)</strong> Asimetrik “V” fonksiyonu: \(t &lt; 0\) için \(s(t) = -2t\), \(t \ge 0\) için \(s(t) = t\) (her iki kol sonsuza uzanır).</li>
    </ul>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: \(s(-t)\) Aynalaması Nasıl Düşünülür?</div>
    <p>Grafiğin şeffaf bir kağıda çizildiğini ve kağıdı tam dikey eksen (\(t=0\)) boyunca katlayıp ters çevirdiğini hayal et! Sağda \(t = +1\) noktasında ne varsa şimdi solda \(t = -1\)’e taşınır — bu yeni grafik \(s(-t)\)’dir. Herhangi bir \(t\) anında iki grafiğin <strong>tam orta noktası</strong> (aritmetik ortalaması) çift bileşeni \(s_g(t) = \frac{s(t)+s(-t)}{2}\), aralarındaki <strong>farkın yarısı</strong> ise tek bileşeni \(s_u(t) = \frac{s(t)-s(-t)}{2}\) verir.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 3</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): [0, 2] Üzerindeki Üçgen Darbe">
      <p>Önce verilen grafiği parçalı cebirsel formülle yazalım:</p>
      \[ s(t) = \begin{cases} t, & 0 \le t \le 1 \\ 2 - t, & 1 &lt; t \le 2 \\ 0, & \text{diğer tüm } t \end{cases} \]
      <p>Şimdi \(t\) yerine \(-t\) koyarak ayna sinyali \(s(-t)\)’yi elde edelim (\(0 \le -t \le 1 \iff -1 \le t \le 0\) ve \(1 &lt; -t \le 2 \iff -2 \le t &lt; -1\)):</p>
      \[ s(-t) = \begin{cases} 2 + t, & -2 \le t &lt; -1 \\ -t, & -1 \le t \le 0 \\ 0, & \text{diğer tüm } t \end{cases} \]
      <p>Dikkat: \(s(t)\) yalnızca \([0,2]\)’de, \(s(-t)\) yalnızca \([-2,0]\)’da sıfırdan farklıdır — yani <strong>çakışmazlar</strong>! Bölge bölge toplama ve çıkarma yapalım:</p>
      <ul>
        <li>\(-2 \le t \le 0\) aralığında \(s(t)=0\): \(s_g(t) = \frac{0 + s(-t)}{2} = \mathbf{+\frac{1}{2}s(-t)}\) (tepe \(t=-1\)’de \(+0{,}5\)), ve \(s_u(t) = \frac{0 - s(-t)}{2} = \mathbf{-\frac{1}{2}s(-t)}\) (çukur \(t=-1\)’de \(-0{,}5\)).</li>
        <li>\(0 \le t \le 2\) aralığında \(s(-t)=0\): \(s_g(t) = \frac{s(t) + 0}{2} = \mathbf{+\frac{1}{2}s(t)}\) (tepe \(t=+1\)’de \(+0{,}5\)), ve \(s_u(t) = \frac{s(t) - 0}{2} = \mathbf{+\frac{1}{2}s(t)}\) (tepe \(t=+1\)’de \(+0{,}5\)).</li>
        <li>\(|t| &gt; 2\) ve \(t = 0\): hem \(s_g(t)=0\) hem \(s_u(t)=0\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Destek aralıkları \([0,2]\) ve \([-2,0]\) çakışmadığı için her tarafta yalnızca tek bir sinyal aktifti; bu yüzden \(s_g\) iki simetrik \(0{,}5\) yüksekliğinde pozitif üçgen, \(s_u\) ise solda \(-0{,}5\)’e inen ve sağda \(+0{,}5\)’e çıkan zıt işaretli iki üçgen oluşturdu.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): Çakışan Bölgeli Üçgen + Sonsuz Basamak Sinyali">
      <p>Verilen \(s(t)\)’yi 5 bölgeye ayırıp her bölgede hem \(s(t)\) hem de \(s(-t)\) değerini açıkça yazalım:</p>
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>Aralık</th><th>\(s(t)\)</th><th>\(s(-t)\)</th><th>\(s_g(t) = \frac{s(t)+s(-t)}{2}\)</th><th>\(s_u(t) = \frac{s(t)-s(-t)}{2}\)</th></tr>
          </thead>
          <tbody>
            <tr><td>\(t &lt; -2\)</td><td>\(0\)</td><td>\(1\)</td><td>\(\frac{0+1}{2} = \mathbf{0{,}5}\)</td><td>\(\frac{0-1}{2} = \mathbf{-0{,}5}\)</td></tr>
            <tr><td>\(-2 \le t \le -1\)</td><td>\(t+2\)</td><td>\(1\)</td><td>\(\frac{(t+2)+1}{2} = \mathbf{\frac{t+3}{2}}\) (\(0{,}5\to 1\))</td><td>\(\frac{(t+2)-1}{2} = \mathbf{\frac{t+1}{2}}\) (\(-0{,}5\to 0\))</td></tr>
            <tr><td>\(-1 \le t \le 0\)</td><td>\(-t\)</td><td>\(-t\)</td><td>\(\frac{-t+(-t)}{2} = \mathbf{-t}\) (\(1\to 0\))</td><td>\(\frac{-t-(-t)}{2} = \mathbf{0}\)</td></tr>
            <tr><td>\(0 \le t \le 1\)</td><td>\(t\)</td><td>\(t\)</td><td>\(\frac{t+t}{2} = \mathbf{t}\) (\(0\to 1\))</td><td>\(\frac{t-t}{2} = \mathbf{0}\)</td></tr>
            <tr><td>\(1 \le t \le 2\)</td><td>\(1\)</td><td>\(2-t\)</td><td>\(\frac{1+(2-t)}{2} = \mathbf{\frac{3-t}{2}}\) (\(1\to 0{,}5\))</td><td>\(\frac{1-(2-t)}{2} = \mathbf{\frac{t-1}{2}}\) (\(0\to +0{,}5\))</td></tr>
            <tr><td>\(t &gt; 2\)</td><td>\(1\)</td><td>\(0\)</td><td>\(\frac{1+0}{2} = \mathbf{0{,}5}\)</td><td>\(\frac{1-0}{2} = \mathbf{+0{,}5}\)</td></tr>
          </tbody>
        </table>
      </div>
      <p>Kritik gözlem: \([-1, +1]\) aralığında \(s(t) = |t|\) zaten <strong>tamamen çift</strong> olduğu için \(s(t) = s(-t)\) çıkar; bu aralıkta \(s_g(t) = |t|\) (yüksekliği \(1\)’e ulaşan V-şekli) korunurken \(s_u(t)\) tam olarak <strong>\(0\)</strong> düz rafı verir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aralık tablosu kurarak çakışma ve sonsuz uzanan \(1\) kuyruğu sırasında işaret hatası yapmayı imkânsız hâle getirdik. Uç değerler: \(s_g(\pm 1)=1\), \(s_g(0)=0\), \(s_g(\pm 2)=0{,}5\) (dışarıda sabit \(0{,}5\)); \(s_u(t)=0\) on \([-1,1]\), \(s_u(\pm 2)=\pm 0{,}5\) (dışarıda sabit \(\pm 0{,}5\)).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): Asimetrik V Fonksiyonu s(t) = −2t (t<0), s(t) = t (t≥0)">
      <p>Önce \(s(-t)\)’yi her iki yarı-doğruda dikkatlice bulalım:</p>
      <ul>
        <li>Eğer \(t &lt; 0\) ise \(-t &gt; 0\)’dır. Pozitif argüman kuralı \(s(u) = u\) olduğundan \(s(-t) = (-t) = \mathbf{-t}\).</li>
        <li>Eğer \(t \ge 0\) ise \(-t \le 0\)’dır. Negatif argüman kuralı \(s(u) = -2u\) olduğundan \(s(-t) = -2(-t) = \mathbf{+2t}\).</li>
      </ul>
      <p>Şimdi her iki yarı-doğruda \(s_g(t)\) ve \(s_u(t)\)’yi satır satır hesaplayalım:</p>
      \[ \begin{aligned}
      t &lt; 0: \quad s_g(t) &= \frac{(-2t) + (-t)}{2} = \frac{-3t}{2} = \mathbf{-\frac{3}{2}t}, & s_u(t) &= \frac{(-2t) - (-t)}{2} = \frac{-2t + t}{2} = \mathbf{-\frac{t}{2}} \\
      t \ge 0: \quad s_g(t) &= \frac{t + 2t}{2} = \frac{3t}{2} = \mathbf{+\frac{3}{2}t}, & s_u(t) &= \frac{t - 2t}{2} = \frac{-t}{2} = \mathbf{-\frac{t}{2}}
      \end{aligned} \]
      <p>İki yarı-doğruyu tek kapalı ifadede birleştirelim:</p>
      \[ \boxed{s_g(t) = \frac{3}{2}|t|, \qquad s_u(t) = -\frac{t}{2} \quad (\forall t \in \mathbb{R})} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Asimetrik V’nin sol ve sağ eğimleri \(-2\) ve \(+1\) idi. Ortalama mutlak eğim \(\frac{2+1}{2}=\frac{3}{2}\) simetrik V’yi (\(s_g\)) oluştururken, eğimler arası dengesizlik \(\frac{1-2}{2}=-\frac{1}{2}\) tüm reel eksen boyunca tek bir düz doğruyu (\(s_u\)) doğurdu!</div>
    </div>
  </div>

  <!-- SVG 1: AUFGABE 3.1 (a, b, c) -->
  <div class="diagram-box" id="k3-svg-31">
    <svg viewBox="0 0 820 430" width="820" height="430" aria-label="Aufgabe 3.1 a, b, c için s(t), sg(t) ve su(t) çizimleri">
      <defs>
        <marker id="k3-arr-31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Column Headers -->
      <text x="140" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Verilen Sinyal s(t)</text>
      <text x="415" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">Çift Bileşen s_g(t)</text>
      <text x="690" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-amber)">Tek Bileşen s_u(t)</text>

      <!-- ROW A: y0=112, scaleX=32px per unit, scaleY=50px per unit -->
      <text x="10" y="42" font-size="12" font-weight="800" fill="var(--rwth-blue)">a)</text>
      <!-- a: s(t) -->
      <line x1="42" y1="112" x2="238" y2="112" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="140" y1="126" x2="140" y2="38" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <polyline points="56,112 140,112 172,62 204,112 228,112" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="134" y="65" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="172" y="125" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="204" y="125" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <text x="108" y="125" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="76" y="125" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <!-- a: sg(t) -->
      <line x1="317" y1="112" x2="513" y2="112" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="415" y1="126" x2="415" y2="38" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <polyline points="331,112 351,112 383,87 415,112 447,87 479,112 503,112" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="409" y="88" text-anchor="end" font-size="9.5" fill="var(--accent-green)">0,5</text>
      <text x="351" y="125" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <text x="383" y="125" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="447" y="125" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="479" y="125" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <!-- a: su(t) -->
      <line x1="592" y1="92" x2="788" y2="92" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="690" y1="132" x2="690" y2="38" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <polyline points="606,92 626,92 658,117 690,92 722,67 754,92 778,92" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" />
      <text x="684" y="69" text-anchor="end" font-size="9.5" fill="var(--accent-amber)">+0,5</text>
      <text x="684" y="122" text-anchor="end" font-size="9.5" fill="var(--accent-amber)">−0,5</text>
      <text x="626" y="86" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <text x="658" y="86" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="722" y="105" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="754" y="105" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>

      <line x1="12" y1="142" x2="808" y2="142" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- ROW B: y0=252, scaleX=30px, scaleY=50px -->
      <text x="10" y="166" font-size="12" font-weight="800" fill="var(--rwth-blue)">b)</text>
      <!-- b: s(t) -->
      <line x1="42" y1="252" x2="238" y2="252" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="140" y1="266" x2="140" y2="168" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <polyline points="56,252 80,252 110,202 140,252 170,202 224,202" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="228" y="205" font-size="11" fill="var(--rwth-blue)">…</text>
      <text x="134" y="204" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="80" y="265" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <text x="110" y="265" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="170" y="265" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="200" y="265" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <!-- b: sg(t) -->
      <line x1="317" y1="252" x2="513" y2="252" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="415" y1="266" x2="415" y2="168" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <polyline points="331,227 355,227 385,202 415,252 445,202 475,227 499,227" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="320" y="230" font-size="11" fill="var(--accent-green)">…</text>
      <text x="502" y="230" font-size="11" fill="var(--accent-green)">…</text>
      <text x="409" y="204" text-anchor="end" font-size="9.5" fill="var(--accent-green)">1</text>
      <text x="498" y="220" text-anchor="end" font-size="9" fill="var(--accent-green)">0,5</text>
      <text x="355" y="265" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <text x="385" y="265" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="445" y="265" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="475" y="265" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <!-- b: su(t) y0=224 -->
      <line x1="592" y1="224" x2="788" y2="224" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="690" y1="268" x2="690" y2="168" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <polyline points="606,249 630,249 660,224 720,224 750,199 774,199" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" />
      <text x="595" y="252" font-size="11" fill="var(--accent-amber)">…</text>
      <text x="777" y="202" font-size="11" fill="var(--accent-amber)">…</text>
      <text x="684" y="201" text-anchor="end" font-size="9.5" fill="var(--accent-amber)">+0,5</text>
      <text x="684" y="253" text-anchor="end" font-size="9.5" fill="var(--accent-amber)">−0,5</text>
      <text x="630" y="218" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <text x="660" y="218" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="720" y="237" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="750" y="237" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>

      <line x1="12" y1="280" x2="808" y2="280" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- ROW C: y0=394, scaleX=30px, scaleY=22px -->
      <text x="10" y="302" font-size="12" font-weight="800" fill="var(--rwth-blue)">c)</text>
      <!-- c: s(t) = -2t (t<0), t (t>=0) -->
      <line x1="42" y1="394" x2="238" y2="394" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="140" y1="418" x2="140" y2="294" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <polyline points="92,324 140,394 218,337" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="100" y="318" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">−2t</text>
      <text x="200" y="332" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">+t</text>
      <text x="110" y="407" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="170" y="407" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="200" y="407" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <!-- c: sg(t) = 1.5 |t| -->
      <line x1="317" y1="394" x2="513" y2="394" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="415" y1="418" x2="415" y2="294" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <polyline points="355,310 415,394 475,310" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="366" y="314" font-size="9.5" font-weight="700" fill="var(--accent-green)">−(3/2)t</text>
      <text x="466" y="314" font-size="9.5" font-weight="700" fill="var(--accent-green)">+(3/2)t</text>
      <text x="385" y="407" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="445" y="407" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <!-- c: su(t) = -t/2, y0=362 -->
      <line x1="592" y1="362" x2="788" y2="362" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="690" y1="418" x2="690" y2="294" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-31)" />
      <line x1="615" y1="324" x2="765" y2="400" stroke="var(--accent-amber)" stroke-width="2.4" />
      <text x="742" y="320" font-size="10" font-weight="700" fill="var(--accent-amber)">s_u(t) = −t/2</text>
      <text x="630" y="375" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <text x="750" y="355" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+2</text>
      <text x="684" y="335" text-anchor="end" font-size="9.5" fill="var(--accent-amber)">+1</text>
      <text x="684" y="395" text-anchor="end" font-size="9.5" fill="var(--accent-amber)">−1</text>
    </svg>
    <div class="diagram-caption">Şekil K3.1: Aufgabe 3.1 (a, b, c) — Her üç sinyal için s(t), çift bileşen s_g(t) ve tek bileşen s_u(t) grafikleri (PDF Çözüm S. 32 ile birebir doğrulanmıştır).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Mantık &amp; Nokta Toplam Kontrolü)</div>
    <p>Her şıkta kritik bir noktayı test edelim: <strong>(a)</strong> \(t = -1\)’de \(s_g(-1)+s_u(-1) = 0{,}5 + (-0{,}5) = 0 = s(-1)\) ✓. <strong>(b)</strong> \(t = 3\)’te \(s_g(3)+s_u(3) = 0{,}5 + 0{,}5 = 1 = s(3)\) ve \(t = -3\)’te \(0{,}5 + (-0{,}5) = 0 = s(-3)\) ✓. <strong>(c)</strong> \(t = -2\)’de \(s_g(-2)+s_u(-2) = 3 + 1 = 4 = -2(-2) = s(-2)\) ve \(t = +2\)’de \(3 + (-1) = 2 = s(+2)\) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.2 ==================== -->
<article class="aufgabe-card" id="k3-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.2 — Fourier Serisi (FR) Katsayılarından Kosinüs Süperpozisyonu (Form 3.13)</div>
    <span class="page-ref">Kitap S. 7 (PDF s. 13) • Çözüm S. 32 (PDF s. 38)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Gerçel değerli ve \(T = 8\) periyotlu bir \(s_p(t)\) sinyalinin tüm Fourier serisi katsayıları \(0\)’dır; yalnızca \(S_p(1) = S_p(-1) = 2\) ve \(S_p(3) = S_p^*(-3) = 4j\) sıfırdan farklıdır. \(s_p(t)\) sinyalini ders kitabındaki (3.13) biçiminde, yani kosinüs salınımlarının süperpozisyonu (toplamı) olarak yazınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 3</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: Temel Frekans F ve Tüm Sıfır Dışı Katsayıları Listeleme">
      <p>Periyot \(T = 8\) verildiğine göre temel frekans:</p>
      \[ F = \frac{1}{T} = \frac{1}{8} \]
      <p>Sıfırdan farklı tüm katsayıları eşlenik simetriyle açıkça çıkaralım:</p>
      <ul>
        <li>\(k = 0\): \(S_p(0) = 0\) (DC bileşeni yok).</li>
        <li>\(k = \pm 1\): \(S_p(1) = 2\) ve \(S_p(-1) = 2\).</li>
        <li>\(k = \pm 3\): \(S_p(3) = 4j\). Verilen \(S_p(3) = S_p^*(-3) = 4j\) eşitliğinin her iki tarafının kompleks eşleniğini alırsak \(S_p(-3) = (4j)^* = \mathbf{-4j}\) bulunur!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((a+jb)^* = a - jb\) kuralıyla \(S_p(-3) = -4j\) işaretini netleştirdik; böylece hem kompleks toplamdan hem de (3.13) formülünden aynı sonucu sıfır hatayla kontrol edebiliriz.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Form (3.13) — 2·Re{S_p(k) e^(j2πkFt)} ile Açılım">
      <p>Gerçel bir periyodik sinyalin Fourier serisinde \(+k\) ve \(-k\) terimleri birbirinin eşleniğidir: \(z + z^* = 2\Re\{z\}\). Bu yüzden (3.13) formülü şöyledir:</p>
      \[ s_p(t) = S_p(0) + \sum_{k=1}^{\infty} 2\Re\bigl\{S_p(k) e^{j2\pi k F t}\bigr\} \]
      <p>Sıfırdan farklı olan \(k=1\) ve \(k=3\) terimlerini yerine koyup \(e^{j\theta} = \cos\theta + j\sin\theta\) ile tek tek gerçel kısımları alalım:</p>
      \[ \begin{aligned}
      s_p(t) &= 0 + 2\Re\bigl\{2\,e^{j2\pi F t}\bigr\} + 2\Re\bigl\{4j\,e^{j6\pi F t}\bigr\} \\
      &= 4\Re\bigl\{\cos(2\pi F t) + j\sin(2\pi F t)\bigr\} + 8\Re\bigl\{j\cos(6\pi F t) + \underbrace{j^2}_{=-1}\sin(6\pi F t)\bigr\} \\
      &= 4\cos(2\pi F t) - 8\sin(6\pi F t)
      \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(j\cdot(j\sin\theta) = j^2\sin\theta = -\sin\theta\) olduğu için \(+4j\) katsayısının zaman alanında <strong>eksi işaretli</strong> sinüs (\(-8\sin\)) ürettiğini cebirsel olarak gördük!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: F = 1/8 Yerine Koyma ve Saf Kosinüs Süperpozisyonuna Çevirme">
      <p>Önce \(2\pi F t = 2\pi\cdot\frac{1}{8}t = \frac{\pi}{4}t\) ve \(6\pi F t = 6\pi\cdot\frac{1}{8}t = \frac{3\pi}{4}t\) açısal frekanslarını yazalım.</p>
      <p>Sonra \(-\sin(\alpha) = +\cos\bigl(\alpha + \frac{\pi}{2}\bigr)\) trigonometrik özdeşliğini (ya da doğrudan \(4j = 4 e^{+j\frac{\pi}{2}}\) kutupsal biçimini!) kullanarak tüm terimleri saf kosinüs yapalım:</p>
      \[ \begin{aligned}
      s_p(t) &= 4\cos\!\left(\frac{\pi}{4}t\right) - 8\sin\!\left(\frac{3\pi}{4}t\right) \\
      &= \boxed{4\cos\!\left(\frac{\pi}{4}t\right) + 8\cos\!\left(\frac{3\pi}{4}t + \frac{\pi}{2}\right)}
      \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Soru özellikle “kosinüs salınımlarının süperpozisyonu” (Form 3.13) istediği için \(-8\sin(\frac{3\pi}{4}t)\) terimini genliği pozitif \(+8\) ve fazı \(+\frac{\pi}{2}\) olan kosinüs biçimine dönüştürdük.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Doğrudan Euler Sağlaması &amp; \(t=0\) Testi)</div>
    <p>Kompleks toplamdan doğrudan test edelim: \(s_p(t) = 2(e^{j\frac{\pi}{4}t} + e^{-j\frac{\pi}{4}t}) + 4j(e^{j\frac{3\pi}{4}t} - e^{-j\frac{3\pi}{4}t}) = 2(2\cos\frac{\pi}{4}t) + 4j(2j\sin\frac{3\pi}{4}t) = 4\cos\frac{\pi}{4}t - 8\sin\frac{3\pi}{4}t\). \(t=0\)’da her iki biçim de \(4\cos(0) + 8\cos(\pi/2) = 4 + 0 = 4\) verir ve \(t \to t+8\) için \(\frac{\pi}{4}(t+8) = \frac{\pi}{4}t + 2\pi\), \(\frac{3\pi}{4}(t+8) = \frac{3\pi}{4}t + 6\pi\) olduğundan \(T=8\) periyodikliği sağlanır! ✓</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.3 ==================== -->
<article class="aufgabe-card" id="k3-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.3 — \(s_{p2}(t) = s_{p1}(1-t) + s_{p1}(t-1)\) Temel Frekansı ve Katsayıları</div>
    <span class="page-ref">Kitap S. 7 (PDF s. 13) • Çözüm S. 32 (PDF s. 38)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(s_{p1}(t)\), temel frekansı \(f_1\) ve Fourier serisi katsayıları \(S_{p1}(k)\) olan gerçel, periyodik bir sinyaldir. \(s_{p2}(t) = s_{p1}(1-t) + s_{p1}(t-1)\) sinyalinin temel frekansı \(f_2\) nedir? Bu sinyalin Fourier serisi katsayılarını \(S_{p2}(k)\) olarak bulunuz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: \(1-t\) ile \(t-1\) Arasındaki Gizli İlişki</div>
    <p>\(u = t - 1\) dersek, \(1 - t = -(t - 1) = -u\) olur! Yani \(s_{p2}(t) = s_{p1}(-u) + s_{p1}(u) = 2\,s_{p1,g}(t - 1)\)’dir! Başka bir deyişle \(s_{p2}(t)\), önce \(s_{p1}\)’in çift bileşenini iki katına çıkarıp sonra tamamını \(1\) birim sağa kaydırır. Çift bileşen almak spektrumun gerçel kısmını \(2\Re\{S_{p1}(k)\}\) bırakır, \(1\) birim sağa kaydırmak da \(e^{-j2\pi k f_1}\) faz çarpanı ekler! Şimdi bunu adım adım resmi cebirle kanıtlayalım.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 4</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: Temel Frekans f₂’nin Belirlenmesi">
      <p>\(s_{p1}(t)\) periyodu \(T_1 = \frac{1}{f_1}\) olan bir sinyaldir: her \(t\) için \(s_{p1}(t \pm T_1) = s_{p1}(t)\). Şimdi \(s_{p2}(t + T_1)\) değerini kontrol edelim:</p>
      \[ s_{p2}(t + T_1) = s_{p1}\bigl(1 - (t + T_1)\bigr) + s_{p1}\bigl((t + T_1) - 1\bigr) = s_{p1}\bigl((1 - t) - T_1\bigr) + s_{p1}\bigl((t - 1) + T_1\bigr) = s_{p1}(1 - t) + s_{p1}(t - 1) = s_{p2}(t) \]
      <p>Her iki terim de \(T_1\) periyoduyla tekrarlandığından genel durumda temel frekans:</p>
      \[ \boxed{f_2 = f_1} \]
      <p><em>(İnce sınav notu: Özel durumlarda, örneğin \(\Re\{S_{p1}(k)\}\) yalnızca çift \(k\)’larda sıfırdan farklıysa en küçük temel frekans \(f_1\)’in tam sayı katı olabilir; ancak \(f_1\) her zaman geçerli bir ortak frekanstır ve resmi çözümde \(f_2 = f_1\) baz alınır.)</em></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Zaman kaydırma (\(t-1\)) ve zaman aynalama (\(1-t\)) işlemleri zaman eksenini germediği veya sıkıştırmadığı için tekrar periyodunu \(T_1\) korur; bu nedenle \(f_2 = f_1\) kalır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: İki Terimi Fourier Serisi Biçiminde Açma">
      <p>\(s_{p1}(t) = \sum_{k=-\infty}^{\infty} S_{p1}(k) e^{j2\pi k f_1 t}\) tanımında sırasıyla \(t \to t - 1\) ve \(t \to 1 - t\) yazalım:</p>
      \[ s_{p1}(t - 1) = \sum_{k=-\infty}^{\infty} S_{p1}(k) e^{j2\pi k f_1 (t - 1)} = \sum_{k=-\infty}^{\infty} S_{p1}(k) e^{-j2\pi k f_1}\, e^{j2\pi k f_1 t} \]
      \[ s_{p1}(1 - t) = \sum_{k=-\infty}^{\infty} S_{p1}(k) e^{j2\pi k f_1 (1 - t)} = \sum_{k=-\infty}^{\infty} S_{p1}(k) e^{+j2\pi k f_1}\, e^{-j2\pi k f_1 t} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstel çarpma kuralıyla \(e^{A+B} = e^A e^B\) sabit faz çarpanlarını zaman fonksiyonu \(e^{\pm j2\pi k f_1 t}\)’den ayırdık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: İkinci Toplamda İndeks Değişimi (k → −k)">
      <p>İkinci toplamdaki üstel \(e^{-j2\pi k f_1 t}\) eksi işaretlidir; birinci toplamla aynı baz fonksiyona (\(e^{+j2\pi m f_1 t}\)) getirmek için \(m = -k\) (yani \(k = -m\)) ikamesi yapalım. \(k\) tüm tam sayıları (\(-\infty \dots +\infty\)) tararken \(m\) de tüm tam sayıları tarar:</p>
      \[ \sum_{k=-\infty}^{\infty} S_{p1}(k) e^{+j2\pi k f_1} e^{-j2\pi k f_1 t} = \sum_{m=-\infty}^{\infty} S_{p1}(-m) e^{-j2\pi m f_1} e^{+j2\pi m f_1 t} \]
      <p>Toplama indisi kukla değişken olduğundan \(m\) yerine tekrar \(k\) yazıp iki toplamı birleştirelim:</p>
      \[ s_{p2}(t) = \sum_{k=-\infty}^{\infty} \bigl[S_{p1}(k) + S_{p1}(-k)\bigr] e^{-j2\pi k f_1}\, e^{j2\pi k f_1 t} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı \(e^{j2\pi k f_1 t}\) parantezine alınca köşeli parantez dışındaki katsayı doğrudan \(S_{p2}(k)\) olarak okunur!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Gerçel Sinyal Simetrisi ile Nihai Sadeleştirme">
      <p>\(s_{p1}(t)\) <strong>gerçel</strong> olduğu için eşlenik simetri geçerlidir: \(S_{p1}(-k) = S_{p1}^*(k)\). Bir karmaşık sayının eşleniğiyle toplamı \(z + z^* = 2\Re\{z\}\) olduğundan:</p>
      \[ S_{p2}(k) = \bigl[S_{p1}(k) + S_{p1}(-k)\bigr] e^{-j2\pi k f_1} = \bigl[S_{p1}(k) + S_{p1}^*(k)\bigr] e^{-j2\pi k f_1} = \boxed{2\Re\bigl\{S_{p1}(k)\bigr\}\, e^{-j2\pi k f_1}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonuç baştaki geometrik sezgimizle birebir örtüştü: \(2\Re\{S_{p1}(k)\}\) çift bileşenin iki katını, \(e^{-j2\pi k f_1}\) ise \(1\) saniyelik sağa kaydırmayı temsil eder.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Somut Sinyal Testi)</div>
    <p>Özel bir test sinyali seçelim: \(s_{p1}(t) = \cos(2\pi f_1 t)\) (çift, \(S_{p1}(\pm 1) = \frac{1}{2}\) gerçel). O zaman \(s_{p2}(t) = \cos(2\pi f_1(1-t)) + \cos(2\pi f_1(t-1)) = 2\cos(2\pi f_1(t-1))\) olur; katsayısı \(2\cdot\frac{1}{2}e^{-j2\pi f_1} = e^{-j2\pi f_1}\). Formülümüz: \(2\Re\{\frac{1}{2}\}e^{-j2\pi f_1} = e^{-j2\pi f_1}\) ✓! Şimdi tek bir sinyal test edelim: \(s_{p1}(t) = \sin(2\pi f_1 t)\) (\(S_{p1}(1) = \frac{1}{2j}\), \(\Re = 0\)). Zaman alanında \(\sin(2\pi f_1(1-t)) + \sin(2\pi f_1(t-1)) = -\sin(2\pi f_1(t-1)) + \sin(2\pi f_1(t-1)) = 0\). Formülümüz: \(2\cdot 0 \cdot e^{-j2\pi f_1} = 0\) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.4 ==================== -->
<article class="aufgabe-card" id="k3-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.4 — Simetri, Bant Sınırı ve Parseval Gücünden Tüm Olası Sinyalleri Bulma</div>
    <span class="page-ref">Kitap S. 7 (PDF s. 13) • Çözüm S. 33 (PDF s. 39)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Periyodik bir \(s_p(t)\) sinyali hakkında şu dört bilgi veriliyor:</p>
    <ul>
      <li>\(s_p(t)\) <strong>gerçel değerlidir</strong> (<em>reellwertig</em>).</li>
      <li>\(s_p(t)\) <strong>tek fonksiyondur</strong> (<em>ungerade</em>: \(s_p(-t) = -s_p(t)\)).</li>
      <li>\(s_p(t)\), \(T = 2\) periyotludur ve \(|k| &gt; 1\) için \(S_p(k) = 0\)’dır.</li>
      <li>\(\frac{1}{2}\int_{-1}^{1} s_p^2(t)\,dt = 1\).</li>
    </ul>
    <p>Bu koşulları sağlayan <strong>iki farklı sinyal</strong> belirtiniz. Başka sinyal olabilir mi?</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 4</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: Gerçel Olma Koşulu → Eşlenik Simetri İspatı">
      <p>\(s_p(t) = s_p^*(t)\) eşitliğini Fourier serisi açılımıyla sıfırdan karşılaştıralım (\(F = \frac{1}{T} = \frac{1}{2}\)):</p>
      \[ s_p(t) = \sum_{k=-\infty}^{\infty} S_p(k) e^{j2\pi k F t} \xrightarrow{k \to -k} \sum_{k=-\infty}^{\infty} S_p(-k) e^{-j2\pi k F t} \]
      \[ s_p^*(t) = \left(\sum_{k=-\infty}^{\infty} S_p(k) e^{j2\pi k F t}\right)^* = \sum_{k=-\infty}^{\infty} S_p^*(k) e^{-j2\pi k F t} \]
      <p>Her iki toplamın \(e^{-j2\pi k F t}\) katsayıları tekil olarak eşit olacağından:</p>
      \[ S_p(-k) = S_p^*(k) \quad (\forall k \in \mathbb{Z}) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Katsayılar arasındaki birinci bağıntıyı (eşlenik simetri) varsaymadan doğrudan seriden türettik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Tek Fonksiyon Koşulu → Katsayıların Saf Sanal Olması ve S_p(0) = 0">
      <p>\(s_p(t) = -s_p(-t)\) eşitliğini seride yerine koyalım:</p>
      \[ -s_p(-t) = -\sum_{k=-\infty}^{\infty} S_p(k) e^{-j2\pi k F t} \xrightarrow{k \to -k} \sum_{k=-\infty}^{\infty} \bigl(-S_p(-k)\bigr) e^{j2\pi k F t} \]
      <p>\(e^{j2\pi k F t}\) katsayılarını \(s_p(t)\) ile eşleştirirsek \(S_p(k) = -S_p(-k)\) elde ederiz. Adım 1’den \(S_p(-k) = S_p^*(k)\) olduğundan:</p>
      \[ S_p(k) + S_p^*(k) = 0 \implies 2\Re\{S_p(k)\} = 0 \implies \Re\{S_p(k)\} = 0 \]
      <p>Yani tüm katsayılar <strong>saf sanaldır</strong>: \(S_p(k) = j\Im\{S_p(k)\}\). Özel olarak \(k = 0\) için gerçel sinyalde \(S_p(0) = S_p^*(0)\) gerçel olmak zorunda iken aynı zamanda saf sanal olacağından:</p>
      \[ S_p(0) = 0 \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem gerçel hem tek olma koşulları birlikte çalışarak \(S_p(0)\)’ı sıfırladı ve \(S_p(1)\)’in yalnızca tek bir gerçel bilinmeyene (\(\Im\{S_p(1)\}\)) indirgenmesini sağladı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Bant Sınırı (|k| > 1 için 0) ile Zaman Sinyalinin Formu">
      <p>\(|k| &gt; 1\) için \(S_p(k) = 0\) ve \(S_p(0) = 0\) olduğundan seride yalnızca \(k = +1\) ve \(k = -1\) kalır! \(F = \frac{1}{T} = \frac{1}{2}\) olduğundan \(2\pi F t = \pi t\) olur. Ayrıca \(S_p(-1) = -S_p(1)\) kullanarak:</p>
      \[ s_p(t) = S_p(1) e^{j\pi t} + S_p(-1) e^{-j\pi t} = S_p(1)\bigl(e^{j\pi t} - e^{-j\pi t}\bigr) = S_p(1)\cdot\bigl(2j\sin(\pi t)\bigr) \]
      <p>\(S_p(1) = j\Im\{S_p(1)\}\) yerine konduğunda (\(j\cdot j = -1\)):</p>
      \[ s_p(t) = 2j \cdot \bigl(j\Im\{S_p(1)\}\bigr)\sin(\pi t) = -2\Im\{S_p(1)\}\sin(\pi t) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Artık aradığımız sinyalin kesinlikle \(A\sin(\pi t)\) biçiminde olduğunu kanıtladık; geriye yalnızca \(A = -2\Im\{S_p(1)\}\) katsayısını bulmak kaldı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Parseval Teoremi ile İki Çözüm ve Tekillik Sonucu">
      <p>Verilen dördüncü koşul \(\frac{1}{2}\int_{-1}^{1} s_p^2(t)\,dt = 1\), tam olarak \(T=2\) periyodundaki ortalama karesel güçtür! Parseval teoremine göre:</p>
      \[ \frac{1}{T}\int_{-T/2}^{T/2} |s_p(t)|^2\,dt = \sum_{k=-\infty}^{\infty} |S_p(k)|^2 \]
      <p>Yalnızca \(k=\pm 1\) sıfırdan farklı ve \(|S_p(-1)| = |-S_p(1)| = |S_p(1)|\) olduğundan:</p>
      \[ |S_p(-1)|^2 + |S_p(1)|^2 = 2|S_p(1)|^2 \stackrel{!}{=} 1 \implies |S_p(1)|^2 = \bigl(\Im\{S_p(1)\}\bigr)^2 = \frac{1}{2} \]
      <p>Her iki tarafın karekökünü alırsak tam <strong>iki</strong> gerçel kök çıkar:</p>
      \[ \Im\{S_p(1)\} = \pm\frac{1}{\sqrt{2}} \implies -2\Im\{S_p(1)\} = \mp\frac{2}{\sqrt{2}} = \mp\sqrt{2} \]
      <p>Dolayısıyla koşulları sağlayan iki sinyal ve son karar:</p>
      \[ \boxed{s_{p,1}(t) = +\sqrt{2}\sin(\pi t), \qquad s_{p,2}(t) = -\sqrt{2}\sin(\pi t)} \]
      <p><strong>Başka sinyal olabilir mi? HAYIR!</strong> Çünkü tüm serbest parametreler kesin olarak kilitlendi: \(\Im\{S_p(1)\}^2 = \frac{1}{2}\) denkleminin \(\mathbb{R}\)’de yalnızca iki kökü vardır.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegrali doğrudan almaya gerek kalmadan (ama istersek \(\frac{1}{2}\int_{-1}^{1} 2\sin^2(\pi t)\,dt = \int_{-1}^{1}\frac{1-\cos(2\pi t)}{2}\,dt = 1\) ile de doğrulanır!) Parseval teoremiyle tüm uzayı tarayıp üçüncü bir çözümün imkânsızlığını kesinleştirdik.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (4 Koşulun Birebir Kontrolü)</div>
    <p>\(s_p(t) = \pm\sqrt{2}\sin(\pi t)\) için: (1) Gerçel ✓. (2) \(\sin(-\pi t) = -\sin(\pi t)\), tek ✓. (3) Periyot \(T = \frac{2\pi}{\pi} = 2\), yalnız \(k=\pm 1\) mevcut ✓. (4) \(\sin^2(\pi t)\)’nin bir periyottaki ortalaması \(\frac{1}{2}\) olduğundan \((\pm\sqrt{2})^2 \cdot \frac{1}{2} = 2\cdot\frac{1}{2} = 1\) ✓!</p>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK KARTI KT-9 ==================== -->
<div class="practice-card" id="pk3-9">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-9 (Soru Tipi KT-9 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p><strong>Bölüm A:</strong> Gerçel değerli ve \(T = 6\) periyotlu bir \(s_p(t)\) sinyalinin tüm Fourier serisi katsayıları \(0\)’dır; yalnızca \(S_p(0) = 3\), \(S_p(1) = S_p^*(-1) = -1 + j\sqrt{3}\) ve \(S_p(2) = S_p^*(-2) = -2j\) sıfırdan farklıdır. (i) \(s_p(t)\)’yi kosinüs süperpozisyonu (Form 3.13) olarak yazınız. (ii) Parseval teoremiyle sinyalin ortalama gücünü \(L_s = \frac{1}{6}\int_{-3}^{3} s_p^2(t)\,dt\) hesaplayınız.<br />
  <strong>Bölüm B:</strong> Gerçel değerli, <strong>çift</strong>, \(T = 4\) periyotlu, \(S_p(0) = 0\), \(|k| &gt; 1\) için \(S_p(k) = 0\) ve \(\frac{1}{4}\int_{-2}^{2} s_p^2(t)\,dt = 8\) koşullarını sağlayan <strong>tüm</strong> sinyalleri bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Bölüm A’da önce \(F = \frac{1}{6}\) değerini yaz ve \(-1+j\sqrt{3}\) karmaşık sayısının <strong>II. kadranda</strong> (\(\Re &lt; 0, \Im &gt; 0\)) olduğuna dikkat et! Bölüm B’de “gerçel + çift” koşulunun \(S_p(k)\) üzerine hangi kısıtı getirdiğini (sanal kısmın sıfırlanması!) çıkar.</div>
  <div class="hint-panel" data-hint-panel="2">Bölüm A’da \(s_p(t) = S_p(0) + \sum_{k=1}^{2} 2|S_p(k)|\cos(2\pi k F t + \varphi_k)\) ve Parseval \(L_s = |S_p(0)|^2 + 2|S_p(1)|^2 + 2|S_p(2)|^2\) kullan. Bölüm B’de gerçel ve çift sinyalde \(S_p(1) = S_p(-1) \in \mathbb{R}\), dolayısıyla \(s_p(t) = 2S_p(1)\cos(\frac{\pi}{2}t)\) ve \(2S_p(1)^2 = 8\) çöz!</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: Bölüm A’da \(|S_p(1)| = 2\), \(\varphi_1 = \frac{2\pi}{3}\), \(|S_p(2)| = 2\), \(\varphi_2 = -\frac{\pi}{2}\) ve \(L_s = 25\) çıkmalıdır! Bölüm B’de \(S_p(1) = \pm 2\) çıkar.</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <p>1) Temel frekans \(F = \frac{1}{T} = \frac{1}{6}\). Katsayıların kutupsal biçimleri:</p>
      <ul>
        <li>\(S_p(1) = -1 + j\sqrt{3} \implies |S_p(1)| = \sqrt{(-1)^2 + (\sqrt{3})^2} = \sqrt{1+3} = 2\). II. kadran açısı: \(\varphi_1 = \pi - \arctan(\sqrt{3}) = \pi - \frac{\pi}{3} = +\frac{2\pi}{3}\).</li>
        <li>\(S_p(2) = -2j \implies |S_p(2)| = 2\), negatif sanal eksen açısı \(\varphi_2 = -\frac{\pi}{2}\).</li>
      </ul>
      <p>2) (3.13) Kosinüs süperpozisyonu (\(2\pi\cdot 1\cdot\frac{1}{6}t = \frac{\pi}{3}t\), \(2\pi\cdot 2\cdot\frac{1}{6}t = \frac{2\pi}{3}t\)):</p>
      \[ s_p(t) = 3 + 2\cdot 2\cos\!\left(\frac{\pi}{3}t + \frac{2\pi}{3}\right) + 2\cdot 2\cos\!\left(\frac{2\pi}{3}t - \frac{\pi}{2}\right) = \mathbf{3 + 4\cos\!\left(\frac{\pi}{3}t + \frac{2\pi}{3}\right) + 4\cos\!\left(\frac{2\pi}{3}t - \frac{\pi}{2}\right)} \]
      <p>3) Parseval ortalama gücü:</p>
      \[ L_s = |S_p(0)|^2 + |S_p(-1)|^2 + |S_p(1)|^2 + |S_p(-2)|^2 + |S_p(2)|^2 = 3^2 + 2(2^2) + 2(2^2) = 9 + 8 + 8 = \mathbf{25} \]
      <p><strong>Bölüm B Çözümü:</strong></p>
      <p>Gerçel \(\implies S_p(-k) = S_p^*(k)\); çift \(\implies S_p(-k) = S_p(k)\). İkisinden \(S_p(k) = S_p^*(k) \implies S_p(k) \in \mathbb{R}\). Verilenlerle \(F = \frac{1}{4}\), \(S_p(0) = 0\) ve yalnız \(k=\pm 1\) kalır:</p>
      \[ s_p(t) = S_p(1)\bigl(e^{j\frac{\pi}{2}t} + e^{-j\frac{\pi}{2}t}\bigr) = 2S_p(1)\cos\!\left(\frac{\pi}{2}t\right) \]
      <p>Parseval: \(|S_p(-1)|^2 + |S_p(1)|^2 = 2S_p(1)^2 = 8 \implies S_p(1)^2 = 4 \implies S_p(1) = \pm 2\). Dolayısıyla yalnızca iki sinyal vardır:</p>
      \[ \mathbf{s_{p,1}(t) = +4\cos\!\left(\frac{\pi}{2}t\right), \qquad s_{p,2}(t) = -4\cos\!\left(\frac{\pi}{2}t\right)} \]
      <p><em>Kontrol:</em> \(4^2\cdot\frac{1}{2} = 8\) ✓.</p>
    </div>
  </details>
</div>

<!-- ==========================================================================
     SORU TİPİ KT-10: 7 PERİYODİK SİNYALİN FR KATSAYILARI & ÖZELLİKLERİ
     Aufgabe 3.5 (a–g), Aufgabe 3.7 (a–e), Aufgabe 3.8
     ========================================================================== -->
<div class="rezept-box" id="kt-10">
  <div class="rezept-title">🧪 SORU TİPİ KT-10 (Aufgabe 3.5, 3.7, 3.8) — Periyodik Sinyallerin FR Katsayıları &amp; Özellik/Periyot Dönüşümleri Tarifi (Rezept)</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> Periyodik bir dalga şeklinin grafiği (testere dişi, yamuk, asimetrik üçgen, Dirac dürtü dizisi, merdiven dikdörtgenler) ya da bir periyottaki formülü verilip \(S_p(k)\) soruluyorsa; veya bilinen \(s_p(t) \leftrightarrow S_p(k)\) sinyalinden kaydırma, aynalama, türev, zaman sıkıştırma veya yapay periyot \(T = N\) ile yeni \(G_p(k)\) isteniyorsa bu tarif kullanılır!</p>
  <ol>
    <li><strong>Adım 1 — Önce Periyodu \(T\) ve Temel Frekansı \(F = \frac{1}{T}\) Oku:</strong> Grafikte birbirini tekrar eden iki özdeş nokta arasındaki mesafeyi ölç. \(S_p(0) = \frac{1}{T}\int_T s_p(t)\,dt\) (bir periyottaki net alan bölü \(T\)) değerini baştan kenara yaz — bu hem \(k=0\) cevabı hem de tüm \(S_p(k)\) formülünün \(k\to 0\) sağlamasıdır!</li>
    <li><strong>Adım 2 — En Hızlı Yöntemi Seç (İki Ana Silah):</strong>
      <ul>
        <li><em>Silah A (Doğrudan İntegral + Kısmi İntegrasyon):</em> Testere dişi, yamuk, üçgen ve \(e^{-t}\) gibi parçalarda \(a = -j2\pi k F\) kısaltmasıyla \(\int u\,e^{at}\,dt = \left[\frac{u\,e^{at}}{a}\right] - \frac{1}{a}\int u' e^{at}\,dt\) uygula. Sürekli köşelerde \(\frac{1}{a}\) terimleri birbirini <strong>sıfırlar</strong>!</li>
        <li><em>Silah B (Dirac Tarağı + FT Konvolüsyon Kısayolu):</em> Dikdörtgen veya Dirac dizilerinde tek periyotluk şekli \(s_1(t)\) olarak yaz, \(s_p(t) = s_1(t) * \sum_{n=-\infty}^{\infty}\delta(t - nT)\) kur, FT’sini al:
          \[ S(f) = S_1(f)\cdot \frac{1}{T}\sum_{k=-\infty}^{\infty}\delta(f - kF) = \sum_{k=-\infty}^{\infty} \underbrace{\frac{1}{T}S_1(kF)}_{= S_p(k)}\,\delta(f - kF) \implies \boxed{S_p(k) = \frac{1}{T}S_1(kF)} \]
        </li>
      </ul>
    </li>
    <li><strong>Adım 3 — Özellik &amp; Zaman Ölçekleme Sorularında Sentez Toplamını Yaz:</strong> \(s_p(t) = \sum_k S_p(k)e^{j2\pi k f_0 t}\) ifadesinde verilen dönüşümü doğrudan \(t\) yerine koy! Özellikle \(s_p(at - b)\) gibi zaman ölçeklemesinde temel frekansın \(f_1 = |a|f_0\) (periyot \(T_1 = T/|a|\)) olarak değiştiğini <strong>asla</strong> atlama!</li>
  </ol>
</div>

<!-- ==================== AUFGABE 3.5 ==================== -->
<article class="aufgabe-card" id="k3-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.5 — 7 Periyodik Sinyalin Fourier Serisi Katsayıları \(S_p(k)\) (a, b, c, d, e, f, g)</div>
    <span class="page-ref">Kitap S. 7–8 (PDF s. 13–14) • Çözüm S. 33–34 (PDF s. 39–40)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aşağıdaki <strong>7 periyodik sinyalin tamamı</strong> için Fourier serisi katsayılarını \(S_p(k)\) belirleyiniz (a–f grafikleri aşağıda Şekil K3.2’de PDF’e birebir sadık olarak çizilmiştir):</p>
    <ul>
      <li><strong>a)</strong> Testere dişi (<span class="de-term" data-tr="Testere dişi dalga: Her periyotta doğrusal artıp periyot sonunda ani sıçramayla geri düşen periyodik sinyal.">Sägezahnsignal</span>): \(T = 2\), \(-1 &lt; t &lt; 1\) için \(s_p(t) = t\).</li>
      <li><strong>b)</strong> Simetrik yamuk darbe dizisi: \(T = 6\), \([-2,-1]\)’de \(t+2\), \([-1,1]\)’de \(1\), \([1,2]\)’de \(2-t\), \([-3,-2]\) ve \([2,3]\)’te \(0\).</li>
      <li><strong>c)</strong> Asimetrik üçgen dalga: \(T = 3\), \([-2,0]\)’da \(t+2\) (\(0\to 2\)), \([0,1]\)’de \(2(1-t)\) (\(2\to 0\)).</li>
      <li><strong>d)</strong> İşaret değiştiren Dirac dürtü dizisi: \(T = 2\), çift tam sayılarda \(t=2n\) ağırlık \((+1)\), tek tam sayılarda \(t=2n+1\) ağırlık \((-2)\).</li>
      <li><strong>e)</strong> Çift kutuplu (bipolar) dikdörtgen darbe dizisi: \(T = 6\), \([-2,-1]\)’de \(+1\), \([1,2]\)’de \(-1\), \([-3,3]\)’ün geri kalanında \(0\).</li>
      <li><strong>f)</strong> Merdiven (basamaklı) dikdörtgen darbe dizisi: \(T = 3\), \([0,1]\)’de \(+2\), \([1,2]\)’de \(+1\), \([2,3]\)’te \(0\).</li>
      <li><strong>g)</strong> Periyodik üstel sinyal: \(T = 2\) ve \(-1 &lt; t &lt; 1\) için \(s_p(t) = e^{-t}\).</li>
    </ul>
  </div>

  <!-- SVG 2: AUFGABE 3.5 (a–f) -->
  <div class="diagram-box" id="k3-svg-35">
    <svg viewBox="0 0 820 460" width="820" height="460" aria-label="Aufgabe 3.5 a–f arasındaki 6 grafiksel periyodik sinyal">
      <defs>
        <marker id="k3-arr-35" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="k3-imp-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k3-imp-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- PANEL A: Sawtooth T=2, (-1,1) t -->
      <rect x="8" y="8" width="260" height="212" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="138" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) Testere Dişi (T = 2, F = ½)</text>
      <line x1="22" y1="126" x2="254" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <line x1="138" y1="190" x2="138" y2="44" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <!-- scaleX=22px per unit, scaleY=42px per unit -->
      <polyline points="50,168 94,84 94,168 182,84 182,168 226,84" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="132" y="86" text-anchor="end" font-size="9" fill="var(--text-muted)">1</text>
      <text x="132" y="172" text-anchor="end" font-size="9" fill="var(--text-muted)">−1</text>
      <text x="94" y="139" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−1</text>
      <text x="182" y="139" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">1</text>
      <text x="226" y="139" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">3</text>
      <text x="50" y="139" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−3</text>
      <text x="138" y="208" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">Tek fonksiyon → S_p(0)=0, saf sanal</text>

      <!-- PANEL B: Trapezoid T=6 -->
      <rect x="280" y="8" width="260" height="212" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="410" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">b) Simetrik Yamuk (T = 6, F = ⅙)</text>
      <line x1="294" y1="154" x2="526" y2="154" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <line x1="410" y1="184" x2="410" y2="48" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <!-- scaleX=18px per unit (t=-5..5 -> 320..500), height=56px -->
      <polyline points="310,98 320,98 338,154 374,154 392,98 428,98 446,154 482,154 500,98 510,98" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="404" y="96" text-anchor="end" font-size="9" fill="var(--text-muted)">1</text>
      <text x="338" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−4</text>
      <text x="374" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−2</text>
      <text x="392" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−1</text>
      <text x="428" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">1</text>
      <text x="446" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">2</text>
      <text x="482" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">4</text>
      <text x="410" y="208" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">Çift + (s_p−½) tam simetrik → S_p(2n)=0</text>

      <!-- PANEL C: Asymmetric triangle T=3 -->
      <rect x="552" y="8" width="260" height="212" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="682" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">c) Asimetrik Üçgen (T = 3, F = ⅓)</text>
      <line x1="566" y1="154" x2="798" y2="154" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <line x1="682" y1="184" x2="682" y2="48" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <!-- scaleX=16px per unit, height 2=64px. Peaks at -6,-3,0,3,6; zeros at -5,-2,1,4,7 -->
      <polyline points="586,90 602,154 634,90 650,154 682,90 698,154 730,90 746,154 778,90" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="676" y="88" text-anchor="end" font-size="9" fill="var(--text-muted)">2</text>
      <text x="650" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−2</text>
      <text x="698" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">1</text>
      <text x="730" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">3</text>
      <text x="746" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">4</text>
      <text x="634" y="167" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−3</text>
      <text x="682" y="208" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">[-2,0]: t+2 • [0,1]: 2(1−t) • S_p(0)=1</text>

      <!-- PANEL D: Dirac Impulses T=2 -->
      <rect x="8" y="234" width="260" height="218" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="138" y="252" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">d) Dirac Dürtü Dizisi (T = 2, F = ½)</text>
      <line x1="22" y1="340" x2="254" y2="340" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <line x1="138" y1="422" x2="138" y2="274" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <!-- scaleX=22px per unit: -4,-2,0,2,4 up (+1 = 34px); -3,-1,1,3 down (-2 = 64px) -->
      <line x1="50" y1="340" x2="50" y2="306" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#k3-imp-up)" />
      <line x1="94" y1="340" x2="94" y2="306" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#k3-imp-up)" />
      <line x1="138" y1="340" x2="138" y2="306" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#k3-imp-up)" />
      <line x1="182" y1="340" x2="182" y2="306" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#k3-imp-up)" />
      <line x1="226" y1="340" x2="226" y2="306" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#k3-imp-up)" />
      <line x1="72" y1="340" x2="72" y2="404" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k3-imp-dn)" />
      <line x1="116" y1="340" x2="116" y2="404" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k3-imp-dn)" />
      <line x1="160" y1="340" x2="160" y2="404" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k3-imp-dn)" />
      <line x1="204" y1="340" x2="204" y2="404" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k3-imp-dn)" />
      <text x="148" y="302" font-size="9" font-weight="700" fill="var(--rwth-blue)">(+1)</text>
      <text x="166" y="408" font-size="9" font-weight="700" fill="var(--accent-red)">(−2)</text>
      <text x="94" y="353" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−2</text>
      <text x="160" y="334" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">1</text>
      <text x="182" y="353" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">2</text>
      <text x="138" y="440" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">Çiftlerde +δ, teklerde −2δ</text>

      <!-- PANEL E: Bipolar Rects T=6 -->
      <rect x="280" y="234" width="260" height="218" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="410" y="252" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">e) Bipolar Dikdörtgen (T = 6, F = ⅙)</text>
      <line x1="294" y1="350" x2="526" y2="350" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <line x1="410" y1="418" x2="410" y2="274" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <!-- scaleX=12px per unit (t=-8..8 -> 314..506), height +-38px -->
      <!-- +1 on [-8,-7], [-2,-1], [4,5]; -1 on [-5,-4], [1,2], [7,8] -->
      <polyline points="314,312 326,312 326,350 350,350 350,388 362,388 362,350 386,350 386,312 398,312 398,350 422,350 422,388 434,388 434,350 458,350 458,312 470,312 470,350 494,350 494,388 506,388" fill="none" stroke="var(--rwth-blue)" stroke-width="2.1" />
      <text x="404" y="315" text-anchor="end" font-size="9" fill="var(--text-muted)">1</text>
      <text x="404" y="392" text-anchor="end" font-size="9" fill="var(--text-muted)">−1</text>
      <text x="386" y="363" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−2</text>
      <text x="434" y="344" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">2</text>
      <text x="458" y="363" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">4</text>
      <text x="350" y="344" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−5</text>
      <text x="410" y="440" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">[−2,−1]: +1 • [1,2]: −1 (Tek &amp; Tam Simetrik)</text>

      <!-- PANEL F: Staircase Rects T=3 -->
      <rect x="552" y="234" width="260" height="218" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="682" y="252" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">f) Merdiven Darbeler (T = 3, F = ⅓)</text>
      <line x1="566" y1="382" x2="798" y2="382" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <line x1="682" y1="412" x2="682" y2="274" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-35)" />
      <!-- scaleX=14px per unit: [0,1]=2 (y=310), [1,2]=1 (y=346), [2,3]=0 (y=382), repeated at -6,-3,0,3,6 -->
      <polyline points="598,382 598,310 612,310 612,346 626,346 626,382 640,382 640,310 654,310 654,346 668,346 668,382 682,382 682,310 696,310 696,346 710,346 710,382 724,382 724,310 738,310 738,346 752,346 752,382 766,382 766,310 780,310" fill="none" stroke="var(--rwth-blue)" stroke-width="2.1" />
      <text x="676" y="313" text-anchor="end" font-size="9" fill="var(--text-muted)">2</text>
      <text x="676" y="349" text-anchor="end" font-size="9" fill="var(--text-muted)">1</text>
      <text x="640" y="395" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−3</text>
      <text x="710" y="395" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">2</text>
      <text x="724" y="395" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">3</text>
      <text x="766" y="395" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">6</text>
      <text x="682" y="440" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">[0,1]: 2 • [1,2]: 1 • [2,3]: 0 • S_p(0)=1</text>
    </svg>
    <div class="diagram-caption">Şekil K3.2: Aufgabe 3.5 (a–f) — PDF sayfa 7–8’deki 6 grafiksel periyodik dalga formunun eksiksiz, ölçekli görünümü.</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 7</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Testere Dişi s_p(t) = t (−1 < t < 1), T = 2">
      <p>Periyot \(T = 2 \implies F = \frac{1}{T} = \frac{1}{2}\) ve \(2\pi k F = \pi k\). Sinyal tek fonksiyon (\(s_p(-t) = -s_p(t)\)) olduğu için \(k=0\) ortalaması doğrudan:</p>
      \[ S_p(0) = \frac{1}{2}\int_{-1}^{1} t\,dt = 0 \]
      <p>\(k \neq 0\) için <strong>kısmi integrasyon</strong> (\(\int u v'\,dt = [uv] - \int u'v\,dt\)) uygulayalım: \(u = t \implies u' = 1\), \(v' = e^{-j\pi k t} \implies v = \frac{e^{-j\pi k t}}{-j\pi k}\):</p>
      \[ \begin{aligned}
      S_p(k) &= \frac{1}{2}\int_{-1}^{1} t\,e^{-j\pi k t}\,dt = \frac{1}{2}\left[\frac{t\,e^{-j\pi k t}}{-j\pi k}\right]_{-1}^{1} - \frac{1}{2}\int_{-1}^{1} \frac{e^{-j\pi k t}}{-j\pi k}\,dt \\
      &= \frac{1}{2(-j\pi k)}\Bigl(1\cdot e^{-j\pi k} - (-1)\cdot e^{+j\pi k}\Bigr) + \frac{1}{j2\pi k}\left[\frac{e^{-j\pi k t}}{-j\pi k}\right]_{-1}^{1}
      \end{aligned} \]
      <p>\(e^{-j\pi k} = e^{+j\pi k} = \cos(k\pi) = (-1)^k\) olduğu için ikinci köşeli parantezdeki fark \((-1)^k - (-1)^k = \mathbf{0}\) olur! Birinci terimde \(\frac{1}{-j} = +j\) kullanarak:</p>
      \[ S_p(k) = \frac{j}{2\pi k}\Bigl((-1)^k + (-1)^k\Bigr) = \frac{j}{2\pi k}\cdot 2(-1)^k = \boxed{j\frac{\cos(k\pi)}{k\pi} = j\frac{(-1)^k}{k\pi}} \quad (k \neq 0) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek ve gerçel bir sinyalin katsayıları daima saf sanal (\(j\cdot\text{gerçel}\)) çıkar; \(\frac{1}{k}\) hızında azalma ise dalgada \(t=\pm 1\) noktalarında sıçrama (süreksizlik) olduğunu yansıtır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): Simetrik Yamuk Dalga (T = 6, F = 1/6)">
      <p>Periyot \(T = 6 \implies F = \frac{1}{6}\). Önce DC ortalaması \(S_p(0)\): yamuğun alt tabanı \(4\) (\([-2,2]\)), üst tabanı \(2\) (\([-1,1]\)), yüksekliği \(1\), alanı \(\frac{4+2}{2}\cdot 1 = 3\). Dolayısıyla:</p>
      \[ S_p(0) = \frac{1}{6}\int_{-3}^{3} s_p(t)\,dt = \frac{3}{6} = \mathbf{\frac{1}{2}} \]
      <p>\(k \neq 0\) için 3 parçalı integrali \(a = -j2\pi k F\) kısaltmasıyla satır satır alalım:</p>
      \[ S_p(k) = \frac{1}{T}\left[\int_{-2}^{-1}(t+2)e^{at}\,dt + \int_{-1}^{1} 1\cdot e^{at}\,dt + \int_{1}^{2}(2-t)e^{at}\,dt\right] \]
      <p>Her parçayı ayrı hesaplayalım:</p>
      <ul>
        <li>1. parça: \(\left[\frac{(t+2)e^{at}}{a}\right]_{-2}^{-1} - \frac{1}{a}\int_{-2}^{-1}e^{at}\,dt = \frac{e^{-a}}{a} - \frac{e^{-a} - e^{-2a}}{a^2}\).</li>
        <li>2. parça: \(\left[\frac{e^{at}}{a}\right]_{-1}^{1} = \frac{e^{a} - e^{-a}}{a}\).</li>
        <li>3. parça: \(\left[\frac{(2-t)e^{at}}{a}\right]_{1}^{2} + \frac{1}{a}\int_{1}^{2}e^{at}\,dt = -\frac{e^{a}}{a} + \frac{e^{2a} - e^{a}}{a^2}\).</li>
      </ul>
      <p>Üç parçayı toplayınca tüm \(\frac{1}{a}\) terimleri sıfırlanır (\(\frac{e^{-a}}{a} + \frac{e^a-e^{-a}}{a} - \frac{e^a}{a} = 0\))! Geriye yalnız \(\frac{1}{a^2}\) terimleri kalır (\(a^2 = (-j2\pi k F)^2 = -(2\pi k F)^2\)):</p>
      \[ \begin{aligned}
      S_p(k) &= \frac{1}{T}\cdot\frac{1}{-(2\pi k F)^2}\Bigl[(e^{2a} + e^{-2a}) - (e^{a} + e^{-a})\Bigr] \\
      &= \frac{1}{T}\cdot\frac{1}{-(2\pi k F)^2}\Bigl[2\cos(4\pi k F) - 2\cos(2\pi k F)\Bigr] = \frac{1}{T}\cdot\frac{2}{(2\pi k F)^2}\Bigl[\cos(2\pi k F) - \cos(4\pi k F)\Bigr]
      \end{aligned} \]
      <p>Şimdi trigonometrik fark-çarpım kuralını \(\cos A - \cos B = 2\sin\frac{A+B}{2}\sin\frac{B-A}{2}\) (\(A = 2\pi k F = \frac{\pi k}{3}\), \(B = 4\pi k F = \frac{2\pi k}{3} \implies \frac{A+B}{2} = \frac{\pi k}{2}\), \(\frac{B-A}{2} = \frac{\pi k}{6}\)) uygulayalım:</p>
      \[ S_p(k) = \frac{1}{6}\cdot\frac{2}{\bigl(\frac{\pi k}{3}\bigr)^2}\cdot 2\sin\!\left(\frac{\pi k}{2}\right)\sin\!\left(\frac{\pi k}{6}\right) = \frac{1}{6}\cdot\frac{36}{\pi^2 k^2}\sin\!\left(\frac{\pi k}{2}\right)\sin\!\left(\frac{\pi k}{6}\right) = \boxed{\begin{cases} \dfrac{1}{2}, & k = 0 \\ \dfrac{6}{\pi^2 k^2}\sin\!\left(\dfrac{\pi k}{2}\right)\sin\!\left(\dfrac{\pi k}{6}\right), & k \text{ tek} \\ 0, & k \neq 0 \text{ çift} \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> <em>Hızlı Alternatif Kontrol:</em> Bir periyotluk yamuk, \(\operatorname{rect}(t) * \operatorname{rect}(t/3)\) konvolüsyonudur! FT’si \(\operatorname{si}(\pi f)\cdot 3\operatorname{si}(3\pi f)\) olduğundan \(S_p(k) = \frac{1}{6}\cdot 3\operatorname{si}(\frac{\pi k}{6})\operatorname{si}(\frac{\pi k}{2}) = \frac{1}{2}\operatorname{si}(\frac{\pi k}{6})\operatorname{si}(\frac{\pi k}{2})\) — açıldığında tam olarak \(\frac{6}{\pi^2 k^2}\sin(\frac{\pi k}{2})\sin(\frac{\pi k}{6})\) verir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): Asimetrik Üçgen Dalga (T = 3, F = 1/3)">
      <p>Periyot \(T = 3 \implies F = \frac{1}{3}\). \([-2, 1]\) aralığında tabanı \(3\), yüksekliği \(2\) olan üçgenin alanı \(\frac{1}{2}\cdot 3\cdot 2 = 3\), dolayısıyla DC katsayısı:</p>
      \[ S_p(0) = \frac{1}{3}\int_{-2}^{1} s_p(t)\,dt = \frac{3}{3} = \mathbf{1} \]
      <p>\(k \neq 0\) için yine \(a = -j2\pi k F = -j\frac{2\pi k}{3}\) yazıp iki parçayı kısmi integrasyonla alalım:</p>
      <ul>
        <li>Sol kol \([-2,0]\): \(\int_{-2}^{0}(t+2)e^{at}\,dt = \left[\frac{(t+2)e^{at}}{a}\right]_{-2}^{0} - \frac{1}{a}\int_{-2}^{0}e^{at}\,dt = \frac{2}{a} - \frac{1 - e^{-2a}}{a^2}\).</li>
        <li>Sağ kol \([0,1]\): \(\int_{0}^{1}2(1-t)e^{at}\,dt = \left[\frac{2(1-t)e^{at}}{a}\right]_{0}^{1} + \frac{2}{a}\int_{0}^{1}e^{at}\,dt = -\frac{2}{a} + \frac{2(e^{a} - 1)}{a^2}\).</li>
      </ul>
      <p>Toplamda \(\frac{2}{a} - \frac{2}{a} = 0\) sadeleşir ve \(a^2 = -(2\pi k F)^2\) ile:</p>
      \[ \begin{aligned}
      S_p(k) &= \frac{1}{T}\cdot\frac{1}{-(2\pi k F)^2}\Bigl[-1 + e^{-2a} + 2e^{a} - 2\Bigr] = \frac{1}{T}\cdot\frac{1}{(2\pi k F)^2}\Bigl[3 - e^{+j4\pi k F} - 2e^{-j2\pi k F}\Bigr] \\
      &= \frac{1}{3}\cdot\frac{1}{\bigl(\frac{2\pi k}{3}\bigr)^2}\left[3 - e^{j\frac{4}{3}\pi k} - 2e^{-j\frac{2}{3}\pi k}\right] = \boxed{\frac{3}{(2\pi k)^2}\left[3 - e^{j\frac{4}{3}\pi k} - 2e^{-j\frac{2}{3}\pi k}\right]} \quad (k \neq 0)
      \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Fonksiyon ne çift ne de tek olduğundan katsayılar genel karmaşık sayı çıktı; ancak sürekli olduğu (sıçrama olmadığı) için katsayılar yine \(\frac{1}{k^2}\) hızıyla azalır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık (d): İşaret Değiştiren Dirac Dürtü Dizisi (T = 2, F = 1/2)">
      <p>Grafiğe bakalım: çift tam sayılarda (\(t = 2n\)) ağırlığı \(+1\) olan bir Dirac tarağı, tek tam sayılarda (\(t = 2n + 1\)) ise ağırlığı \(-2\) olan \(1\) birim kaydırılmış ikinci bir Dirac tarağı vardır:</p>
      \[ s_p(t) = \sum_{n=-\infty}^{\infty} \delta(t - 2n) - \left[2\sum_{n=-\infty}^{\infty} \delta(t - 2n)\right] * \delta(t - 1) \]
      <p>Tablo çifti \(\sum_{n=-\infty}^{\infty}\delta(t - 2n) \fcorr \frac{1}{2}\sum_{k=-\infty}^{\infty}\delta\bigl(f - \frac{k}{2}\bigr)\) (yani \(S_{p,\text{tarak}}(k) = \frac{1}{2}\)) ve kaydırma kuralı \(\delta(t-1) \fcorr e^{-j2\pi f}\) ile \(F = \frac{1}{2}\) noktasında okursak:</p>
      \[ S_p(k) = \frac{1}{2} - \left(2\cdot\frac{1}{2}\,e^{-j2\pi k F\cdot 1}\right) = \frac{1}{2} - e^{-j\pi k} = \frac{1}{2} - \cos(k\pi) = \boxed{\frac{1}{2} - (-1)^k = \begin{cases} -\dfrac{1}{2}, & k \text{ çift} \\ +\dfrac{3}{2}, & k \text{ tek} \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Doğrudan eleme integraliyle kontrol: \(S_p(k) = \frac{1}{2}\int_{-1/2}^{3/2}[\delta(t) - 2\delta(t-1)]e^{-j\pi k t}\,dt = \frac{1}{2}[1 - 2e^{-j\pi k}] = \frac{1}{2} - (-1)^k\) — birebir aynı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Şık (e): Bipolar Dikdörtgen Darbeler (T = 6, F = 1/6)">
      <p>Bir periyotta (\([-3, 3]\)): merkez noktası \(t = -\frac{3}{2}\) ve genişliği \(1\) olan \(+1\) dikdörtgeni ile merkez noktası \(t = +\frac{3}{2}\) ve genişliği \(1\) olan \(-1\) dikdörtgeni vardır. Bunu Dirac tarağıyla konvolüsyon hâlinde yazalım:</p>
      \[ s_p(t) = \left[\operatorname{rect}(t) * \sum_{n=-\infty}^{\infty} \delta(t - 6n)\right] * \left[\delta\!\left(t + \frac{3}{2}\right) - \delta\!\left(t - \frac{3}{2}\right)\right] \]
      <p>Zaman alanındaki konvolüsyon frekans alanında çarpma olduğundan her bir bileşenin FT’sini yan yana çarpalım:</p>
      <ul>
        <li>\(\operatorname{rect}(t) \fcorr \operatorname{si}(\pi f)\)</li>
        <li>\(\sum_{n=-\infty}^{\infty}\delta(t - 6n) \fcorr \frac{1}{6}\sum_{k=-\infty}^{\infty}\delta\bigl(f - \frac{k}{6}\bigr)\)</li>
        <li>\(\delta\bigl(t + \frac{3}{2}\bigr) - \delta\bigl(t - \frac{3}{2}\bigr) \fcorr e^{+j2\pi f\cdot\frac{3}{2}} - e^{-j2\pi f\cdot\frac{3}{2}} = e^{j3\pi f} - e^{-j3\pi f} = 2j\sin(3\pi f)\)</li>
      </ul>
      <p>Çarpalım ve \(S(f) = \sum_k S_p(k)\delta(f - kF)\) ile karşılaştıralım (\(F = \frac{1}{6}\), \(\frac{2j}{6} = \frac{j}{3}\)):</p>
      \[ S(f) = \operatorname{si}(\pi f)\cdot\frac{1}{6}\sum_{k=-\infty}^{\infty}\delta\!\left(f - \frac{k}{6}\right)\cdot 2j\sin(3\pi f) = \sum_{k=-\infty}^{\infty} j\frac{1}{3}\operatorname{si}\!\left(\frac{\pi k}{6}\right)\sin\!\left(\frac{\pi k}{2}\right)\delta\!\left(f - \frac{k}{6}\right) \]
      \[ \implies \boxed{S_p(k) = j\frac{1}{3}\operatorname{si}\!\left(\frac{\pi k}{6}\right)\sin\!\left(\frac{\pi k}{2}\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hiç integral almadan 3 temel tablo çiftini çarptık! Sonucun saf sanal olması (tek sinyal) ve tüm çift \(k\)’larda \(\sin(\pi k/2)=0\) nedeniyle sıfırlanması (yarım dalga simetrisi \(s_p(t+3) = -s_p(t)\)) otomatik olarak sağlandı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 — Şık (f): Merdiven Dikdörtgen Darbeler (T = 3, F = 1/3)">
      <p>\([0, 3]\) periyodunda iki bitişik birim dikdörtgen görüyoruz: \([0,1]\)’de (merkez \(t = \frac{1}{2}\)) yükseklik \(2\) ve \([1,2]\)’de (merkez \(t = \frac{3}{2}\)) yükseklik \(1\). Konvolüsyon gösterimi:</p>
      \[ s_p(t) = \operatorname{rect}(t) * \left[2\delta\!\left(t - \frac{1}{2}\right) + \delta\!\left(t - \frac{3}{2}\right)\right] * \sum_{n=-\infty}^{\infty}\delta(t - 3n) \]
      <p>Her parçanın FT’sini alıp çarpalım (\(\delta(t-t_0) \fcorr e^{-j2\pi f t_0}\)):</p>
      \[ S(f) = \operatorname{si}(\pi f)\cdot\bigl(2e^{-j\pi f} + e^{-j3\pi f}\bigr)\cdot\frac{1}{3}\sum_{k=-\infty}^{\infty}\delta\!\left(f - \frac{k}{3}\right) \]
      <p>Dirac eleme özelliğiyle \(f = \frac{k}{3}\) koyup \(S_p(k)\) katsayısını okuyalım (\(e^{-j3\pi(k/3)} = e^{-j\pi k} = (-1)^k\)):</p>
      \[ \boxed{S_p(k) = \frac{1}{3}\operatorname{si}\!\left(\frac{\pi k}{3}\right)\left[2e^{-j\frac{\pi}{3}k} + (-1)^k\right]} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> DC kontrolü: \(k=0\) için \(S_p(0) = \frac{1}{3}\cdot 1\cdot(2 + 1) = 1\). Periyot alanı \(2\cdot 1 + 1\cdot 1 = 3\), periyot \(T=3\) olduğundan ortalama \(3/3 = 1\) ✓!</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 — Şık (g): Periyodik Üstel Sinyal s_p(t) = e^(−t) (−1 < t < 1), T = 2">
      <p>Periyot \(T = 2 \implies F = \frac{1}{2}\) ve \(2\pi k F = \pi k\). Analiz integralinde iki üsteli tek tabanda birleştirelim:</p>
      \[ \begin{aligned}
      S_p(k) &= \frac{1}{2}\int_{-1}^{1} e^{-t}\,e^{-j\pi k t}\,dt = \frac{1}{2}\int_{-1}^{1} e^{-(1 + j\pi k)t}\,dt \\
      &= \frac{1}{2}\left[\frac{e^{-(1 + j\pi k)t}}{-(1 + j\pi k)}\right]_{-1}^{1} = \frac{1}{2(1 + j\pi k)}\Bigl(e^{+(1 + j\pi k)} - e^{-(1 + j\pi k)}\Bigr)
      \end{aligned} \]
      <p>Şimdi \(e^{1+j\pi k} = e^{1}\cdot e^{j\pi k} = e^{1}\cdot (-1)^k\) ve \(e^{-1-j\pi k} = e^{-1}\cdot e^{-j\pi k} = e^{-1}\cdot (-1)^k\) çarpanlarını ayırıp \((-1)^k\) ortak parantezine alalım:</p>
      \[ \boxed{S_p(k) = \frac{(-1)^k}{2(1 + j\pi k)}\bigl(e^{1} - e^{-1}\bigr) = \frac{(-1)^k\sinh(1)}{1 + j\pi k}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üst sınırla alt sınır arasındaki eksi işareti paydadaki \(-(1+j\pi k)\) ile sadeleştirdik ve \(e^{\pm j\pi k} = (-1)^k\) kuralıyla sonucu tüm \(k \in \mathbb{Z}\) (dahil \(k=0\)) için tek kapalı formülde topladık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (7 Şıkkın Hepsinde \(k=0\) DC ve Simetri Kontrolü)</div>
    <p><strong>a)</strong> Tek \(\to\) saf sanal, \(S_p(0)=0\) ✓. <strong>b)</strong> Çift \(\to\) gerçel, \(S_p(0)=\frac{1}{2}\) ✓. <strong>c)</strong> \(S_p(0)=1\) ✓. <strong>d)</strong> \(k=0\): \(\frac{1}{2}-1 = -\frac{1}{2} = \frac{1+(-2)}{2}\) (bir periyottaki net dürtü alanı bölü \(T=2\)) ✓! <strong>e)</strong> Tek \(\to\) saf sanal, \(S_p(0)=0\) ✓. <strong>f)</strong> \(S_p(0)=1\) ✓. <strong>g)</strong> \(S_p(0) = \frac{e-e^{-1}}{2} = \sinh(1) \approx 1{,}175\) (\(\frac{1}{2}\int_{-1}^1 e^{-t}dt = \frac{e - e^{-1}}{2}\)) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.7 ==================== -->
<article class="aufgabe-card" id="k3-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.7 — Fourier Serisi (FR) Özellikleri: Kaydırma, Aynalama, Türev ve Zaman Ölçekleme (a–e)</div>
    <span class="page-ref">Kitap S. 8 (PDF s. 14) • Çözüm S. 35–36 (PDF s. 41–42)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(s_p(t)\), \(T\) periyotlu (\(f_0 = \frac{1}{T}\)) gerçel değerli bir periyodik sinyal ve Fourier serisi katsayıları \(S_p(k)\) olsun. Aşağıdaki beş sinyalin Fourier serisi katsayılarını \(G_p(k)\) olarak \(S_p(k)\) cinsinden bulunuz:</p>
    <ul>
      <li><strong>a)</strong> \(g_p(t) = s_p(t - t_0) + s_p(t + t_0)\)</li>
      <li><strong>b)</strong> \(g_p(t) = s_p(t) + s_p(-t)\)</li>
      <li><strong>c)</strong> \(g_p(t) = s_p(t) + s_p\!\left(t - \frac{T}{2}\right)\)</li>
      <li><strong>d)</strong> \(g_p(t) = \frac{d^2 s_p(t)}{dt^2}\)</li>
      <li><strong>e)</strong> \(g_p(t) = s_p(3t - 1)\)</li>
    </ul>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 5</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Simetrik Kaydırma Toplamı s_p(t − t₀) + s_p(t + t₀)">
      <p>Zaman kaydırma özelliğini (<span class="de-term" data-tr="Zaman kaydırma teoremi: Zaman sinyalini t₀ sağa kaydırmak k-ıncı katsayıyı e^(-j2πkf₀t₀) ile çarpar.">Verschiebungssatz</span>) doğrudan sentez serisinden türetelim: \(s_p(t \mp t_0) = \sum_k S_p(k) e^{\mp j2\pi k f_0 t_0} e^{j2\pi k f_0 t}\). Doğrusallıkla toplarsak:</p>
      \[ G_p(k) = S_p(k) e^{-j2\pi k f_0 t_0} + S_p(k) e^{+j2\pi k f_0 t_0} = S_p(k)\bigl(e^{+j2\pi k f_0 t_0} + e^{-j2\pi k f_0 t_0}\bigr) \]
      <p>Euler kosinüs özdeşliği \(e^{j\theta} + e^{-j\theta} = 2\cos\theta\) ile:</p>
      \[ \boxed{G_p(k) = 2\cos(2\pi k f_0 t_0)\cdot S_p(k)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sağ ve sol simetrik kaydırmaların faz faktörleri birbirinin eşleniği olduğu için toplamları saf gerçel \(2\cos(2\pi k f_0 t_0)\) filtresi üretir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): Çiftleştirme s_p(t) + s_p(−t)">
      <p>Zaman aynalama: \(s_p(-t) = \sum_k S_p(k) e^{-j2\pi k f_0 t} \xrightarrow{k\to -k} \sum_k S_p(-k) e^{j2\pi k f_0 t}\), yani \(s_p(-t)\)’nin katsayıları \(S_p(-k)\)’dır. Toplamın katsayısı:</p>
      \[ G_p(k) = S_p(k) + S_p(-k) \]
      <p>\(s_p(t)\) <strong>gerçel değerli</strong> verildiğinden \(S_p(-k) = S_p^*(k)\) geçerlidir ve \(z + z^* = 2\Re\{z\}\):</p>
      \[ \boxed{G_p(k) = S_p(k) + S_p^*(k) = 2\Re\bigl\{S_p(k)\bigr\}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(g_p(t) = 2 s_{p,g}(t)\) sinyali \(s_p\)’nin çift bileşeninin iki katıdır; dolayısıyla katsayıları da \(S_p(k)\)’nin gerçel kısmının iki katı çıkar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): Yarım Periyot Kaydırma Toplamı s_p(t) + s_p(t − T/2)">
      <p>\(t_0 = \frac{T}{2}\) için zaman kaydırma kuralı ve \(f_0 = \frac{1}{T}\) olduğundan \(f_0\cdot\frac{T}{2} = \frac{1}{2}\):</p>
      \[ G_p(k) = S_p(k) + S_p(k)\,e^{-j2\pi k f_0 \frac{T}{2}} = S_p(k)\bigl(1 + e^{-j\pi k}\bigr) = S_p(k)\bigl(1 + (-1)^k\bigr) \]
      <p>\(k\) çift ise \((-1)^k = +1 \implies 1+1 = 2\); \(k\) tek ise \((-1)^k = -1 \implies 1-1 = 0\):</p>
      \[ \boxed{G_p(k) = \begin{cases} 2S_p(k), & k \text{ çift} \\ 0, & k \text{ tek} \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bir sinyali yarım periyot kaydırıp kendisiyle toplamak, yeni sinyalin periyodunu yarıya (\(T/2\)) indirir; bu da \(T\) tabanında tüm tek harmoniklerin tamamen silinmesi demektir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık (d): İkinci Türev d²s_p(t) / dt²">
      <p>Fourier sentez toplamının zamana göre iki kez türevini terim terim alalım (\(\frac{d}{dt}e^{ct} = c\,e^{ct}\), \(\frac{d^2}{dt^2}e^{ct} = c^2\,e^{ct}\)):</p>
      \[ g_p(t) = \frac{d^2}{dt^2}\sum_{k=-\infty}^{\infty} S_p(k) e^{j2\pi k f_0 t} = \sum_{k=-\infty}^{\infty} (j2\pi k f_0)^2 S_p(k) e^{j2\pi k f_0 t} \]
      <p>\(j^2 = -1\) olduğundan \((j2\pi k f_0)^2 = -(2\pi k f_0)^2\):</p>
      \[ \boxed{G_p(k) = -(2\pi k f_0)^2 S_p(k)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her türev yüksek frekansları \(j2\pi k f_0\) ile büyütür ve \(k=0\) DC sabitini sıfırlar (\(G_p(0) = 0\)).</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Şık (e): Zaman Sıkıştırma + Kaydırma s_p(3t − 1) (SINAV TUZAĞI!)">
      <p>Sentez toplamında \(t\) yerine doğrudan \(3t - 1\) yazalım ve üssü açalım:</p>
      \[ \begin{aligned}
      g_p(t) = s_p(3t - 1) &= \sum_{k=-\infty}^{\infty} S_p(k) e^{j2\pi k f_0 (3t - 1)} \\
      &= \sum_{k=-\infty}^{\infty} \underbrace{\Bigl[S_p(k)\,e^{-j2\pi k f_0}\Bigr]}_{= G_p(k)}\, e^{j2\pi k \underbrace{(3f_0)}_{= f_1} t}
      \end{aligned} \]
      <p>Çok kritik iki sonucu birlikte yazmalıyız:</p>
      <ul>
        <li><strong>Yeni temel frekans ve periyot:</strong> Sinyal zamanda \(3\) kat sıkıştırıldığı için \(3\) kat hızlı tekrarlanır: \(\mathbf{f_1 = 3f_0}\) ve \(\mathbf{T_1 = \frac{T}{3}}\).</li>
        <li><strong>Yeni FR katsayıları:</strong> \(e^{j2\pi k f_1 t}\) tabanına göre:</li>
      </ul>
      \[ \boxed{G_p(k) = S_p(k)\,e^{-j2\pi k f_0}, \qquad \text{yeni temel frekans } f_1 = 3f_0 \;\left(T_1 = \frac{T}{3}\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> <em>Sınav Tuzağı:</em> Öğrenciler sıkça \(s_p(3(t-\frac{1}{3}))\) yazıp yeni frekans \(f_1 = 3f_0\) ile kaydırmayı \(t_0 = \frac{1}{3}\) olarak karıştırırlar. Kontrol edelim: \(e^{-j2\pi k f_1 t_0} = e^{-j2\pi k (3f_0)(1/3)} = e^{-j2\pi k f_0}\)! İki yol da birebir aynı fazı verir; ama yeni periyodun \(T_1 = T/3\) olduğunu belirtmek zorunludur!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Birim ve Özel Değer Testi)</div>
    <p><strong>a)</strong> \(t_0 = 0 \implies G_p(k) = 2\cos(0)S_p(k) = 2S_p(k)\) ve \(g_p(t)=2s_p(t)\) ✓. <strong>d)</strong> \(s_p(t) = \cos(2\pi f_0 t)\) için \(s_p''(t) = -(2\pi f_0)^2\cos(2\pi f_0 t)\), \(k=\pm 1\) katsayısı \(-(2\pi f_0)^2 S_p(\pm 1)\) ✓. <strong>e)</strong> \(s_p(t) = \cos(2\pi f_0 t)\) için \(s_p(3t-1) = \cos(6\pi f_0 t - 2\pi f_0)\): frekans \(3f_0\), faz \(-2\pi f_0\) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.8 ==================== -->
<article class="aufgabe-card" id="k3-8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.8 — Periyodu \(T = 1\) Yerine Yapay Olarak \(T = N\) Seçmek \(S_p(k)\)’yı Nasıl Değiştirir?</div>
    <span class="page-ref">Kitap S. 8 (PDF s. 14) • Çözüm S. 36 (PDF s. 42)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(s_p(t) = \cos(2\pi t)\) sinyalini ele alınız. Bu sinyal \(T = 1\) ile periyodiktir ve bu periyot için Fourier serisi katsayıları \(S_p(k)\) hesaplanmıştır. Ancak sinyal herhangi bir pozitif tam sayı \(N \in \mathbb{N}\) periyoduyla da periyodiktir (\(s_p(t+N) = \cos(2\pi t + 2\pi N) = \cos(2\pi t)\)). Temel periyot olarak \(T = N\) seçilirse \(S_p(k)\) katsayıları nasıl değişir?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Fiziksel Frekans Değişmez, Yalnızca Cetvelin Bölüntüsü İncelir!</div>
    <p>\(\cos(2\pi t)\) sinyalinin fiziksel enerjisi her zaman tam olarak \(f = +1\,\text{Hz}\) ve \(f = -1\,\text{Hz}\) frekanslarındadır. Periyodu \(T=1\) seçtiğimizde frekans cetvelimiz \(1\,\text{Hz}\) adımlarla gider (\(k = \pm 1\) noktası \(f = \pm 1\,\text{Hz}\)’e denk gelir). Periyodu \(T = N\) seçtiğimizde cetvelimiz artık \(F_N = \frac{1}{N}\,\text{Hz}\) gibi daha ince adımlarla gider; dolayısıyla aynı fiziksel frekansa (\(f = \pm 1\,\text{Hz}\)) ulaşmak için artık \(\tilde{k} = \pm N\) adım atmak gerekir ve aradaki tüm \(\tilde{k}\) adımları sıfır kalır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 3</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: Gerçek En Küçük Periyot T = 1 İçin S_p(k)">
      <p>Euler formülüyle \(\cos(2\pi t)\)’yi karmaşık üstellere açalım ve \(f_0 = \frac{1}{T} = 1\) olan Fourier serisiyle karşılaştıralım:</p>
      \[ s_p(t) = \cos(2\pi t) = \frac{1}{2}e^{+j2\pi\cdot 1\cdot t} + \frac{1}{2}e^{-j2\pi\cdot 1\cdot t} \stackrel{!}{=} \sum_{k=-\infty}^{\infty} S_p(k)\,e^{j2\pi k\cdot 1\cdot t} \]
      <p>Katsayı karşılaştırmasından:</p>
      \[ S_p(1) = S_p(-1) = \frac{1}{2}, \qquad S_p(k) = 0 \quad (k \neq \pm 1) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Referans katsayıları (\(T=1\)) netleştirdik ki \(T=N\) durumuyla doğrudan kıyaslayabilelim.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Yapay Periyot T_N = N (Temel Frekans F_N = 1/N) ile Açılım">
      <p>Şimdi <strong>aynı</strong> \(s_p(t) = \cos(2\pi t)\) sinyalini \(T_N = N\) periyodu ve \(F_N = \frac{1}{N}\) temel frekansıyla açalım (karışmaması için yeni katsayılara \(\tilde{S}_p(\tilde{k})\) diyelim):</p>
      \[ \cos(2\pi t) = \frac{1}{2}e^{j2\pi t} + \frac{1}{2}e^{-j2\pi t} = \frac{1}{2}e^{j2\pi\,(+N)\,\frac{1}{N} t} + \frac{1}{2}e^{j2\pi\,(-N)\,\frac{1}{N} t} \stackrel{!}{=} \sum_{\tilde{k}=-\infty}^{\infty} \tilde{S}_p(\tilde{k})\,e^{j2\pi \tilde{k}\,\frac{1}{N} t} \]
      <p>Üsleri eşleştirince \(2\pi\tilde{k}\frac{1}{N} = \pm 2\pi \implies \tilde{k} = \pm N\) bulunur! Doğrudan integral ile de doğrulayalım:</p>
      \[ \tilde{S}_p(\tilde{k}) = \frac{1}{N}\int_{0}^{N}\left(\frac{1}{2}e^{j2\pi t} + \frac{1}{2}e^{-j2\pi t}\right)e^{-j2\pi\frac{\tilde{k}}{N}t}\,dt = \begin{cases} \dfrac{1}{2}, & \tilde{k} = \pm N \\ 0, & \tilde{k} \neq \pm N \end{cases} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{N}\int_0^N e^{j2\pi(1-\tilde{k}/N)t}dt\) integrali yalnızca \(1 - \frac{\tilde{k}}{N} = 0 \iff \tilde{k} = N\) olduğunda \(1\) verir; diğer tüm tam sayı \(\tilde{k}\)’lar için tam sayı katı periyot boyunca salındığından \(0\) çıkar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Genel Kural — İndeks Ekseni N Kat Genişler, Değerler Değişmez!">
      <p>Sonuçları yan yana koyalım:</p>
      \[ \boxed{\tilde{S}_p(N) = \tilde{S}_p(-N) = \frac{1}{2}, \qquad \tilde{S}_p(\tilde{k}) = 0 \quad (\tilde{k} \neq \pm N)} \]
      <p>Daha genel olarak herhangi bir \(T\)-periyotlu sinyal için periyot yapay olarak \(N\cdot T\) alınırsa:</p>
      \[ \tilde{S}_p(\tilde{k}) = \begin{cases} S_p\!\left(\dfrac{\tilde{k}}{N}\right), & \tilde{k} \text{ sayısı } N\text{’nin tam katı ise} \\ 0, & \text{diğer tüm } \tilde{k} \text{ değerleri için} \end{cases} \]
      <p>Yani spektral çizgilerin genlikleri (\(\frac{1}{2}\)) <strong>değişmez</strong>; yalnızca indisleri \(N\) katına kayar ve aralarına \(N-1\) adet sıfır katsayı yerleşir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> <em>PDF Notu:</em> Resmi çözüm S. 36’da ara satırda \(s_1(t)=\cos(\frac{2\pi}{N}t)\) yazımı bir gösterim kısaltması olsa da hedef denklem \(\frac{\tilde{k}}{N} := k \implies \tilde{S}_p(N) = \tilde{S}_p(-N) = \frac{1}{2}\) aynı sonucu verir — burada hiçbir belirsizlik bırakmadan doğrudan \(\cos(2\pi t)\) üzerinden kanıtladık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Parseval Güç Korunumu)</div>
    <p>Sinyalin ortalama gücü periyodu kaç seçtiğimize bağlı olamaz! \(T=1\) için \(\sum|S_p(k)|^2 = (\frac{1}{2})^2 + (\frac{1}{2})^2 = \frac{1}{2}\). \(T=N\) için \(\sum|\tilde{S}_p(\tilde{k})|^2 = |\tilde{S}_p(N)|^2 + |\tilde{S}_p(-N)|^2 = (\frac{1}{2})^2 + (\frac{1}{2})^2 = \frac{1}{2}\) — güç tam olarak korundu ✓!</p>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK KARTI KT-10 ==================== -->
<div class="practice-card" id="pk3-10">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-10 (Soru Tipi KT-10 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p><strong>Bölüm A:</strong> \(T = 4\) periyotlu bir \(s_p(t)\) sinyali, \([0, 4)\) temel periyodunda şu şekilde tanımlıdır: \(0 \le t &lt; 1\) için \(s_p(t) = 3\), \(2 \le t &lt; 3\) için \(s_p(t) = -1\), ve \([0,4)\) aralığının geri kalanında \(s_p(t) = 0\). Dirac tarağı + konvolüsyon yöntemiyle \(S_p(k)\) katsayılarını bulunuz.<br />
  <strong>Bölüm B:</strong> Bu sinyalden \(g_p(t) = \frac{d}{dt}\bigl[s_p\!\left(2t + \frac{1}{2}\right)\bigr]\) sinyali üretiliyor. \(g_p(t)\)’nin yeni periyodu \(T_1\), yeni temel frekansı \(F_1\) ve Fourier serisi katsayıları \(G_p(k)\) (\(S_p(k)\) cinsinden) nedir?</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Bölüm A’da iki dikdörtgenin de genişliği \(1\): birincisinin merkezi \(t = \frac{1}{2}\) (yükseklik \(+3\)), ikincisinin merkezi \(t = \frac{5}{2}\) (yükseklik \(-1\)). Önce \(s_p(t) = \operatorname{rect}(t) * [3\delta(t-\frac{1}{2}) - \delta(t-\frac{5}{2})] * \sum_n \delta(t-4n)\) biçiminde yaz!</div>
  <div class="hint-panel" data-hint-panel="2">Bölüm A’da \(\operatorname{rect}(t)\fcorr\operatorname{si}(\pi f)\) ve \(\sum_n\delta(t-4n)\fcorr\frac{1}{4}\sum_k\delta(f-\frac{k}{4})\) kullan. Bölüm B’de \(s_p(2t+\frac{1}{2}) = \sum_k S_p(k) e^{j2\pi k F(2t+1/2)}\) yazıp \(t\)’ye göre türev al (türev yeni frekans olan \(2F\)’yi aşağı indirir: \(j2\pi k(2F)\)!).</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: Bölüm A’da \(S_p(0) = \frac{3\cdot 1 + (-1)\cdot 1}{4} = \frac{1}{2}\) çıkmalıdır! Bölüm B’de \(T_1 = 2\), \(F_1 = \frac{1}{2}\) ve \(G_p(k) = j\pi k\,e^{j\frac{\pi}{4}k} S_p(k)\) elde edilir.</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <p>1) \(s_p(t) = \operatorname{rect}(t) * \bigl[3\delta(t - \frac{1}{2}) - \delta(t - \frac{5}{2})\bigr] * \sum_{n=-\infty}^{\infty}\delta(t - 4n)\).</p>
      <p>2) FT’sini alıp çarpalım (\(F = \frac{1}{4}\)):</p>
      \[ S(f) = \operatorname{si}(\pi f)\cdot\bigl(3e^{-j\pi f} - e^{-j5\pi f}\bigr)\cdot\frac{1}{4}\sum_{k=-\infty}^{\infty}\delta\!\left(f - \frac{k}{4}\right) \]
      <p>3) \(f = \frac{k}{4}\) yerleştirerek \(S_p(k)\)’yı okuyalım (\(e^{-j\frac{5\pi}{4}k} = e^{-j\frac{\pi}{4}k} e^{-j\pi k} = (-1)^k e^{-j\frac{\pi}{4}k}\)):</p>
      \[ S_p(k) = \frac{1}{4}\operatorname{si}\!\left(\frac{\pi k}{4}\right)\left(3e^{-j\frac{\pi}{4}k} - e^{-j\frac{5\pi}{4}k}\right) = \mathbf{\frac{1}{4}\operatorname{si}\!\left(\frac{\pi k}{4}\right)e^{-j\frac{\pi}{4}k}\bigl[3 - (-1)^k\bigr]} \]
      <p><em>DC kontrolü:</em> \(k=0 \implies \frac{1}{4}\cdot 1\cdot 1\cdot(3-1) = \frac{1}{2}\) ✓.</p>
      <p><strong>Bölüm B Çözümü:</strong></p>
      <p>1) \(s_p(2t + \frac{1}{2}) = \sum_{k=-\infty}^{\infty} S_p(k) e^{j2\pi k F(2t + 1/2)} = \sum_{k=-\infty}^{\infty} \bigl[S_p(k) e^{j\pi k F}\bigr]\, e^{j2\pi k (2F) t}\).</p>
      <p>Buradan yeni temel frekans \(\mathbf{F_1 = 2F = \frac{1}{2}}\) ve yeni periyot \(\mathbf{T_1 = \frac{T}{2} = 2}\).</p>
      <p>2) Şimdi \(t\)’ye göre türev alalım (\(e^{j2\pi k (2F)t}\)’nin türevi \(j4\pi k F\) çarpanı indirir):</p>
      \[ g_p(t) = \sum_{k=-\infty}^{\infty} \bigl[j4\pi k F\,e^{j\pi k F}\,S_p(k)\bigr]\,e^{j2\pi k (2F) t} \implies G_p(k) = j4\pi k F\,e^{j\pi k F} S_p(k) \]
      <p>\(F = \frac{1}{4}\) yerleştirilirse (\(4\pi k \cdot \frac{1}{4} = \pi k\)): \(\mathbf{G_p(k) = j\pi k\,e^{j\frac{\pi}{4}k}\,S_p(k)}\) ✓.</p>
    </div>
  </details>
</div>

<!-- ==========================================================================
     SORU TİPİ KT-11: PERİYODİK GİRİŞİN LTI FİLTRELENMESİ & APERİODİK → PERİYODİK
     Aufgabe 3.6 (a–c), Aufgabe 3.12 (a–c)
     ========================================================================== -->
<div class="rezept-box" id="kt-11">
  <div class="rezept-title">🧪 SORU TİPİ KT-11 (Aufgabe 3.6, 3.12) — Periyodik Sinyallerin LTI Filtrelenmesi &amp; Spektral Çizgi İptali Tarifi (Rezept)</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> Bir LTI sistemin dürtü yanıtı \(h(t)\) (örneğin \(e^{-4|t|}\) veya dikdörtgen pencere \(\varepsilon(t)-\varepsilon(t-2)\)) verilip, girişteki bir Dirac tarağı veya çizgi spektrumlu sinyalin çıkışındaki \(G_p(k)\) katsayıları ya da çıkışın <strong>periyodik olup olmadığı</strong> soruluyorsa bu tarif uygulanır!</p>
  <ol>
    <li><strong>Adım 1 — Önce Sistemin Transfer Fonksiyonunu \(H(f) = \mathcal{F}\{h(t)\}\) Bul:</strong>
      <ul>
        <li>Çift yönlü üstel \(e^{-a|t|} = e^{-at}\varepsilon(t) + e^{at}\varepsilon(-t) \fcorr \frac{1}{a+j2\pi f} + \frac{1}{a-j2\pi f} = \frac{2a}{a^2 + (2\pi f)^2}\).</li>
        <li>Kaydırılmış dikdörtgen \(\varepsilon(t)-\varepsilon(t-T_0) = \operatorname{rect}\bigl(\frac{t - T_0/2}{T_0}\bigr) \fcorr T_0\operatorname{si}(\pi T_0 f) e^{-j\pi T_0 f}\).</li>
      </ul>
    </li>
    <li><strong>Adım 2 — Girişin Spektrumunu \(S(f)\) Dirac Çizgileriyle Yaz:</strong> Periyodik girişte \(S(f) = \sum_{k} S_p(k)\delta(f - kF)\). Çıkış konvolüsyonunun FT’si doğrudan çarpımdır:
      \[ g(t) = s(t) * h(t) \quad \fcorr \quad G(f) = S(f)\cdot H(f) \]
      Dirac’ın <strong>eleme özelliği</strong> (<span class="de-term" data-tr="Eleme özelliği: Bir fonksiyon f₁ noktasındaki Dirac dürtüsüyle çarpıldığında yalnız f₁ noktasındaki değeri kalır.">Ausblendeigenschaft</span>) sayesinde her çizgi yalnızca kendi frekansındaki filtre kazancıyla çarpılır:
      \[ G(f) = \sum_{k=-\infty}^{\infty} \underbrace{S_p(k)\cdot H(kF)}_{= G_p(k)}\,\delta(f - kF) \implies \boxed{G_p(k) = S_p(k)\cdot H(kF)} \]
    </li>
    <li><strong>Adım 3 — Periyodiklik Testi (Ortak Frekans Oranı &amp; Sıfır Geçiş İptali!):</strong> Bir sinyalin spektrumu \(\sum c_i\delta(f-f_i)\) biçimindeyse sinyal ancak ve ancak tüm \(f_i\) frekansları ortak bir \(f_0\)’ın tam sayı katıysa (\(f_i / f_j \in \mathbb{Q}\)) periyodiktir! Eğer \(H(f)\) filtresinin bir <strong>sıfır geçişi</strong> (\(\operatorname{si}(m\pi) = 0\)) oransız çizgiyi tam olarak silerse, aperiyodik iki sinyalin konvolüsyonu <strong>periyodik</strong> çıkabilir!</li>
  </ol>
</div>

<!-- ==================== AUFGABE 3.6 ==================== -->
<article class="aufgabe-card" id="k3-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.6 — \(h(t) = e^{-4|t|}\) LTI Sistemine 3 Farklı Periyodik Girişin Çıkış Katsayıları \(G_p(k)\) (a, b, c)</div>
    <span class="page-ref">Kitap S. 8 (PDF s. 14) • Çözüm S. 35 (PDF s. 41)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Bir <strong>LTI</strong> (<em>Linear Time-Invariant</em>) sistemin dürtü yanıtı \(h(t) = e^{-4|t|}\) olarak veriliyor. Aşağıdaki üç periyodik giriş sinyali için çıkış sinyalinin Fourier serisi katsayılarını \(G_p(k)\) hesaplayınız:</p>
    <ul>
      <li><strong>a)</strong> \(s_p(t) = \sum_{n=-\infty}^{\infty} \delta(t - n)\)</li>
      <li><strong>b)</strong> \(s_p(t) = \sum_{n=-\infty}^{\infty} (-1)^n \delta(t - n)\)</li>
      <li><strong>c)</strong> \(s_p(t) = \operatorname{rect}(2t) * \sum_{n=-\infty}^{\infty} \delta(t - n)\)</li>
    </ul>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 4</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 (Ortak Hazırlık): h(t) = e^(−4|t|) İçin Transfer Fonksiyonu H(f)">
      <p>Mutlak değerli üstel fonksiyonu pozitif (\(t \ge 0\)) ve negatif (\(t &lt; 0\)) iki parçaya ayıralım:</p>
      \[ h(t) = e^{-4|t|} = e^{-4t}\varepsilon(t) + e^{+4t}\varepsilon(-t) \]
      <p>Her iki parçanın FT’sini doğrudan integral ile sıfırdan hesaplayalım:</p>
      <ul>
        <li>Sağ parça: \(\int_{0}^{\infty} e^{-4t} e^{-j2\pi f t}\,dt = \int_{0}^{\infty} e^{-(4+j2\pi f)t}\,dt = \left[\frac{e^{-(4+j2\pi f)t}}{-(4+j2\pi f)}\right]_{0}^{\infty} = 0 - \frac{1}{-(4+j2\pi f)} = \frac{1}{4 + j2\pi f}\).</li>
        <li>Sol parça: \(\int_{-\infty}^{0} e^{+4t} e^{-j2\pi f t}\,dt = \int_{-\infty}^{0} e^{(4-j2\pi f)t}\,dt = \left[\frac{e^{(4-j2\pi f)t}}{4-j2\pi f}\right]_{-\infty}^{0} = \frac{1}{4 - j2\pi f} - 0 = \frac{1}{4 - j2\pi f}\).</li>
      </ul>
      <p>İki kesri ortak paydada birleştirirsek (\((4+j2\pi f)(4-j2\pi f) = 16 + (2\pi f)^2 = 16 + 4\pi^2 f^2\)):</p>
      \[ H(f) = \frac{1}{4 + j2\pi f} + \frac{1}{4 - j2\pi f} = \frac{(4 - j2\pi f) + (4 + j2\pi f)}{16 + 4\pi^2 f^2} = \frac{8}{16 + 4\pi^2 f^2} = \boxed{\frac{2}{4 + \pi^2 f^2}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(h(t) = e^{-4|t|}\) gerçel ve çift olduğu için \(H(f)\) saf gerçel ve çift (alçak geçiren karakterli!) çıktı; ayrıca \(H(0) = \frac{2}{4} = \frac{1}{2} = \int_{-\infty}^{\infty} e^{-4|t|}dt\) alanı birebir tuttu!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (a): Birim Aralıkla Dirac Tarağı s_p(t) = Σ δ(t − n)">
      <p>Girişin periyodu \(T = 1 \implies f_0 = F = 1\). Dirac tarağı dönüşüm çiftiyle (\(T=1\)):</p>
      \[ s_p(t) = \sum_{n=-\infty}^{\infty}\delta(t - n) \quad \fcorr \quad S(f) = \frac{1}{1}\sum_{k=-\infty}^{\infty}\delta(f - k) \]
      <p>Çıkış spektrumu \(G(f) = H(f)\cdot S(f)\) olup Dirac eleme özelliğiyle her \(k\) teriminde \(f = k\) yerine konur:</p>
      \[ G(f) = \left[\frac{1}{4 + j2\pi f} + \frac{1}{4 - j2\pi f}\right]\cdot\sum_{k=-\infty}^{\infty}\delta(f - k) = \sum_{k=-\infty}^{\infty}\underbrace{\left[\frac{1}{4 + j2\pi k} + \frac{1}{4 - j2\pi k}\right]}_{= G_p(k)}\delta(f - k) \]
      <p>Ortak paydaya alırsak (\(f=k\) koyduğumuz \(\frac{2}{4+\pi^2 f^2}\)):</p>
      \[ \boxed{G_p(k) = \frac{1}{4 + j2\pi k} + \frac{1}{4 - j2\pi k} = \frac{2}{4 + \pi^2 k^2}} \qquad \left(f_0 = 1\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Zamanda \(h(t) * \sum\delta(t-n)\) yapmak \(e^{-4|t|}\) eğrisini her tam sayıda üst üste bindirerek sonsuz toplamlı periyodik bir dalga oluşturur; frekans alanında ise sadece \(H(f)\)’yi \(f=k\) tam sayılarında örneklemek yetti!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (b): İşaret Değiştiren Dirac Tarağı Σ (−1)^n δ(t − n)">
      <p>Çift \(n\)’lerde \(+1\), tek \(n\)’lerde \(-1\) olduğu için bu sinyalin temel periyodu \(T = 2\)’dir (\(F = \frac{1}{2}\))! Bunu \(T=2\) periyotlu temel tarağın konvolüsyonu olarak yazalım:</p>
      \[ s_p(t) = \sum_{n=-\infty}^{\infty}(-1)^n\delta(t - n) = \bigl[\delta(t) - \delta(t - 1)\bigr] * \sum_{n=-\infty}^{\infty}\delta(t - 2n) \]
      <p>Her iki parçanın FT’sini çarpıp \(H(f)\) ile birleştirelim (\(\sum_n \delta(t-2n) \fcorr \frac{1}{2}\sum_k \delta(f - \frac{k}{2})\)):</p>
      \[ G(f) = H(f)\cdot\bigl(1 - e^{-j2\pi f}\bigr)\cdot\frac{1}{2}\sum_{k=-\infty}^{\infty}\delta\!\left(f - \frac{k}{2}\right) \]
      <p>Dirac eleme özelliğiyle her terimde \(f = \frac{k}{2}\) yazalım (\(2\pi f = \pi k\)):</p>
      \[ G_p(k) = \frac{1}{2}\left[\frac{1}{4 + j\pi k} + \frac{1}{4 - j\pi k}\right]\bigl(1 - e^{-j\pi k}\bigr) = \frac{1}{2}\cdot\frac{8}{16 + \pi^2 k^2}\cdot\bigl(1 - (-1)^k\bigr) \]
      <p>\(k\) çift ise \(1 - (+1) = 0\); \(k\) tek ise \(1 - (-1) = 2\) ve \(\frac{1}{2}\cdot 2 = 1\) olur:</p>
      \[ \boxed{G_p(k) = \begin{cases} 0, & k \text{ çift} \\ \dfrac{1}{4 + j\pi k} + \dfrac{1}{4 - j\pi k} = \dfrac{8}{16 + \pi^2 k^2}, & k \text{ tek} \end{cases}} \qquad \left(F = \frac{1}{2}\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sinyal yarım periyot simetrik (\(s_p(t + 1) = -s_p(t)\)) olduğundan tüm çift harmonikler (ve DC bileşeni \(k=0\)) otomatik olarak \(0\) çıktı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık (c): Dar Dikdörtgen Darbe Dizisi rect(2t) * Σ δ(t − n)">
      <p>Ölçekleme özelliği: \(\operatorname{rect}(at) \fcorr \frac{1}{|a|}\operatorname{si}\bigl(\frac{\pi f}{a}\bigr)\). Burada \(a = 2\) (darbe genişliği \(\frac{1}{2}\), yani \([-\frac{1}{4}, +\frac{1}{4}]\)):</p>
      \[ \operatorname{rect}(2t) \quad \fcorr \quad \frac{1}{2}\operatorname{si}\!\left(\frac{\pi f}{2}\right) \]
      <p>Üçlü konvolüsyon \(g(t) = \operatorname{rect}(2t) * \sum_{n=-\infty}^{\infty}\delta(t - n) * e^{-4|t|}\) frekans alanında üçlü çarpıma dönüşür (\(T=1 \implies F=1\)):</p>
      \[ G(f) = \underbrace{\frac{2}{4 + \pi^2 f^2}}_{H(f)}\cdot\frac{1}{2}\operatorname{si}\!\left(\frac{\pi f}{2}\right)\cdot\sum_{k=-\infty}^{\infty}\delta(f - k) \]
      <p>\(2\cdot\frac{1}{2} = 1\) sadeleşir ve \(f = k\) noktasında elendiğinde:</p>
      \[ \boxed{G_p(k) = \frac{1}{4 + \pi^2 k^2}\cdot\operatorname{si}\!\left(\frac{\pi k}{2}\right)} \qquad \left(F = 1\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikkat: \(\operatorname{si}(\frac{\pi k}{2})\) tüm sıfır dışı çift \(k\)’larda (\(k = \pm 2, \pm 4, \ldots\)) sıfırdır çünkü girişteki %50 doluluk oranlı kare dalganın DC dışındaki tüm çift harmonikleri sıfırdır!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (DC Kazanç Kontrolü: \(G_p(0) = S_p(0)\cdot H(0)\))</div>
    <p>\(H(0) = \frac{1}{2}\). <strong>a)</strong> \(S_p(0) = 1 \implies G_p(0) = 1\cdot\frac{1}{2} = \frac{1}{2}\); formül: \(\frac{2}{4+0} = \frac{1}{2}\) ✓. <strong>b)</strong> \(S_p(0) = 0 \implies G_p(0) = 0\) ✓. <strong>c)</strong> \(S_p(0) = \frac{1}{2}\) (yarı dolu kare dalga) \(\implies G_p(0) = \frac{1}{2}\cdot\frac{1}{2} = \frac{1}{4}\); formül: \(\frac{1}{4+0}\cdot\operatorname{si}(0) = \frac{1}{4}\) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.12 ==================== -->
<article class="aufgabe-card" id="k3-12">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.12 — İki Aperiyodik Sinyalin Konvolüsyonu Periyodik Olabilir mi? (\(S(f)=\delta(f-\sqrt{3})+\delta(f-5)\))</div>
    <span class="page-ref">Kitap S. 9 (PDF s. 15) • Çözüm S. 37 (PDF s. 43)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Kompleks değerli bir \(s(t)\) sinyalinin Fourier dönüşümü \(S(f) = \delta(f - \sqrt{3}) + \delta(f - 5)\) olarak veriliyor. Ayrıca dürtü yanıtı \(h(t) = \varepsilon(t) - \varepsilon(t - 2)\) olan bir LTI sistemi veriliyor.</p>
    <ul>
      <li><strong>a)</strong> \(s(t)\) periyodik midir?</li>
      <li><strong>b)</strong> \(s(t) * h(t)\) periyodik midir?</li>
      <li><strong>c)</strong> İki aperiyodik sinyalin konvolüsyonu periyodik bir sonuç verebilir mi?</li>
    </ul>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki Uyumsuz Saatten Birini Susturan Filtre!</div>
    <p>\(s(t) = e^{j2\pi\sqrt{3}t} + e^{j2\pi\cdot 5t}\), saniyede \(\sqrt{3} \approx 1{,}732\) tur dönen bir akrep ile saniyede \(5\) tur dönen ikinci bir akrebin toplamıdır. \(\sqrt{3}\) irrasyonel olduğu için bu iki akrep \(t=0\)’dan sonra <strong>asla</strong> aynı anda başlangıç konumuna dönemez — yani \(s(t)\) periyodik değildir! Ancak \(2\) saniye genişliğindeki dikdörtgen filtre \(h(t)\) öyle bir “çentik” oluşturur ki \(f = 5\,\text{Hz}\) bileşenini tam olarak sıfırlar (susturur)! Geriye tek başına dönen \(\sqrt{3}\,\text{Hz}\)’lik akrep kalır — o ise tek başına her \(T = \frac{1}{\sqrt{3}}\) saniyede bir mükemmel şekilde tekrarlanır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 3</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): s(t) Periyodik midir? (İrrasyonellik İspatı)">
      <p>Eğer \(s(t)\) temel frekansı \(f_0 &gt; 0\) olan periyodik bir sinyal olsaydı, Fourier dönüşümü yalnızca \(f_0\)’ın tam sayı katlarında bulunan Dirac çizgilerinden oluşmak zorundaydı:</p>
      \[ S(f) = \sum_{k=-\infty}^{\infty} c_k\,\delta(f - k f_0) \stackrel{!}{=} \delta(f - \sqrt{3}) + \delta(f - 5) \]
      <p>Bunun sağlanması için \(k_1, k_2 \in \mathbb{Z}\setminus\{0\}\) tam sayıları ile şu iki denklem eşzamanlı sağlanmalıdır:</p>
      \[ k_1\cdot f_0 = \sqrt{3} \qquad \text{ve} \qquad k_2\cdot f_0 = 5 \]
      <p>Birinci denklemi ikinciye bölelim (\(f_0\) sadeleşir):</p>
      \[ \frac{k_1}{k_2} = \frac{\sqrt{3}}{5} \implies \sqrt{3} = \frac{5k_1}{k_2} \in \mathbb{Q} \]
      <p><strong>Çelişki!</strong> \(\sqrt{3}\) irrasyonel bir sayıdır (\(\sqrt{3} \notin \mathbb{Q}\)), iki tam sayının oranı olarak yazılamaz. Dolayısıyla ortak bir \(f_0\) yoktur ve:</p>
      \[ \boxed{\text{HAYIR — } s(t) = e^{j2\pi\sqrt{3}t} + e^{j2\pi\cdot 5t} \text{ periyodik değildir (aperiyodiktir)!}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki frekansın oranı \(\sqrt{3}/5\) irrasyonel olduğundan hiçbir ortak periyot \(T = k_1 T_1 = k_2 T_2\) bulunamaz.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): H(f) Hesabı ve δ(f − 5) Çizgisinin Sıfır Geçişiyle Silinmesi!">
      <p>Önce dürtü yanıtını \(h(t) = \varepsilon(t) - \varepsilon(t - 2)\) bir dikdörtgen darbesi olarak yazalım: \(t \in [0, 2]\) aralığında \(1\), dışarıda \(0\). Merkezi \(t_0 = 1\), genişliği \(T_0 = 2\) olduğundan:</p>
      \[ h(t) = \operatorname{rect}\!\left(\frac{t - 1}{2}\right) \]
      <p>Ölçekleme (\(\operatorname{rect}(t/2) \fcorr 2\operatorname{si}(2\pi f)\)) ve zaman kaydırma (\(t \to t-1\) için \(\cdot e^{-j2\pi f}\)) özellikleriyle:</p>
      \[ H(f) = 2\operatorname{si}(2\pi f)\,e^{-j2\pi f} \]
      <p>Şimdi çıkış spektrumunu \(G(f) = S(f)\cdot H(f)\) hesaplayalım ve Dirac eleme özelliğini iki terime ayrı ayrı uygulayalım:</p>
      \[ \begin{aligned}
      G(f) &= \bigl[\delta(f - \sqrt{3}) + \delta(f - 5)\bigr]\cdot 2\operatorname{si}(2\pi f)\,e^{-j2\pi f} \\
      &= 2\operatorname{si}(2\pi\sqrt{3})\,e^{-j2\pi\sqrt{3}}\,\delta(f - \sqrt{3}) + 2\operatorname{si}(2\pi\cdot 5)\,e^{-j2\pi\cdot 5}\,\delta(f - 5)
      \end{aligned} \]
      <p>İkinci terimdeki \(\operatorname{si}(10\pi)\) değerine bakalım:</p>
      \[ \operatorname{si}(10\pi) = \frac{\sin(10\pi)}{10\pi} = \frac{0}{10\pi} = \mathbf{0} \quad (\text{tam iptal!}) \]
      <p>Birinci terimde ise \(2\sqrt{3} \approx 3{,}464 \notin \mathbb{Z}\) olduğundan \(\sin(2\pi\sqrt{3}) \neq 0\) ve sabit \(c = 2\operatorname{si}(2\pi\sqrt{3})\,e^{-j2\pi\sqrt{3}} \neq 0\) (sayısal olarak \(|c| \approx 0{,}1804\)) olur! Dolayısıyla çıkış spektrumu ve ters FT’si:</p>
      \[ G(f) = \underbrace{2\operatorname{si}(2\pi\sqrt{3})\,e^{-j2\pi\sqrt{3}}}_{= c}\,\delta(f - \sqrt{3}) \quad \rcorr \quad g(t) = c\,e^{j2\pi\sqrt{3}t} \]
      <p>Periyodiklik kontrolü: \(g(t + T) \stackrel{!}{=} g(t) \iff e^{j2\pi\sqrt{3}T} = 1 \iff 2\pi\sqrt{3}T = 2\pi \implies\):</p>
      \[ \boxed{\text{EVET — } g(t) = s(t) * h(t) = c\,e^{j2\pi\sqrt{3}t} \text{ periyodiktir! Temel periyot } T = \frac{1}{\sqrt{3}}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{si}(2\pi f)\) fonksiyonu her \(f = \frac{m}{2}\) (\(m \in \mathbb{Z}\setminus\{0\}\)) noktasında sıfırdan geçer; \(f = 5 = \frac{10}{2}\) tam bir sıfır geçişi olduğu için \(5\,\text{Hz}\) bileşeni yok oldu, tek harmonik kaldı ve çıkış periyodikleşti!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): İki Aperiyodik Sinyalin Konvolüsyonu Periyodik Olabilir mi?">
      <p>Şık (a) ve (b) bize bunun somut bir <strong>karşı-örnekle kanıtını</strong> verdi:</p>
      <ul>
        <li>\(s(t)\) aperiyodiktir (Şık a).</li>
        <li>\(h(t) = \varepsilon(t) - \varepsilon(t-2)\) sonlu destekli \([0,2]\) tek bir darbedir, dolayısıyla kesinlikle aperiyodiktir.</li>
        <li>Buna rağmen konvolüsyonları \(g(t) = s(t) * h(t) = c\,e^{j2\pi\sqrt{3}t}\) periyodu \(T = \frac{1}{\sqrt{3}}\) olan <strong>periyodik</strong> bir sinyaldir!</li>
      </ul>
      \[ \boxed{\text{EVET! İki aperiyodik sinyalin konvolüsyonu periyodik olabilir (b şıkkı somut örnektir).}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sezgiye aykırı gibi görünen bu RWTH klasik sorusunu (Klausur favorisi!) tek cümlede kanıtladık: zaman alanındaki konvolüsyon, frekans alanında uyumsuz çizgileri çentikleyip periyodik bir alt küme bırakabilir!</div>
    </div>
  </div>

  <!-- SVG 3: AUFGABE 3.12 -->
  <div class="diagram-box" id="k3-svg-312">
    <svg viewBox="0 0 800 285" width="800" height="285" aria-label="Aufgabe 3.12: |H(f)| = |2 si(2πf)| sıfır geçişinin f=5 dürtüsünü iptal edip f=√3 dürtüsünü geçirmesi">
      <defs>
        <marker id="k3-arr-312" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="k3-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-green)" />
        </marker>
        <marker id="k3-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- TOP PANEL: |H(f)| and input lines S(f) -->
      <rect x="10" y="8" width="780" height="162" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="400" y="27" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Giriş S(f) = δ(f − √3) + δ(f − 5) ile Filtre Genliği |H(f)| = |2·si(2πf)| Çarpımı</text>
      <!-- Axes: f from -0.5 to 5.8 => x = 80 + 115*f, y0 = 144 -->
      <line x1="36" y1="144" x2="770" y2="144" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k3-arr-312)" />
      <line x1="80" y1="158" x2="80" y2="38" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k3-arr-312)" />
      <text x="766" y="160" text-anchor="end" font-size="10.5" fill="var(--text-muted)">f [Hz]</text>
      <text x="88" y="46" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">|H(f)|</text>
      <text x="74" y="54" text-anchor="end" font-size="9.5" fill="var(--text-muted)">2</text>

      <!-- |2 si(2πf)| lobes: zeros at f = 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5 -->
      <!-- x(f) = 80 + 115*f; f=0->80 (y=50), f=0.5->137.5, f=1->195, f=1.5->252.5, f=2->310, f=2.5->367.5, f=3->425, f=3.5->482.5, f=4->540, f=4.5->597.5, f=5->655, f=5.5->712.5 -->
      <path d="M 48 80 Q 65 50 80 50 Q 108 50 137.5 144 Q 166 102 195 144 Q 223.7 116 252.5 144 Q 281.2 124 310 144 Q 338.7 129 367.5 144 Q 396.2 132 425 144 Q 453.7 134 482.5 144 Q 511.2 136 540 144 Q 568.7 137 597.5 144 Q 626.2 138 655 144 Q 683.7 139 712.5 144 Q 735 140 755 144" fill="none" stroke="var(--rwth-blue)" stroke-width="2.1" />

      <!-- Zero ticks -->
      <circle cx="137.5" cy="144" r="2.6" fill="var(--rwth-blue)" />
      <circle cx="195" cy="144" r="2.6" fill="var(--rwth-blue)" />
      <circle cx="252.5" cy="144" r="2.6" fill="var(--rwth-blue)" />
      <circle cx="310" cy="144" r="2.6" fill="var(--rwth-blue)" />
      <circle cx="425" cy="144" r="2.6" fill="var(--rwth-blue)" />
      <circle cx="540" cy="144" r="2.6" fill="var(--rwth-blue)" />
      <circle cx="655" cy="144" r="4.5" fill="var(--accent-red)" />

      <text x="137.5" y="158" text-anchor="middle" font-size="9" fill="var(--text-muted)">0,5</text>
      <text x="195" y="158" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="252.5" y="158" text-anchor="middle" font-size="9" fill="var(--text-muted)">1,5</text>
      <text x="310" y="158" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="425" y="158" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="540" y="158" text-anchor="middle" font-size="9" fill="var(--text-muted)">4</text>
      <text x="655" y="158" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">5</text>

      <!-- Input impulse at f = sqrt(3) ≈ 1.732 -> x = 80 + 115*1.732 = 279.2 -->
      <line x1="279.2" y1="144" x2="279.2" y2="62" stroke="var(--accent-green)" stroke-width="2.6" marker-end="url(#k3-arr-green)" />
      <text x="279.2" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">δ(f − √3)</text>
      <text x="279.2" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">√3 ≈ 1,732 → GEÇER (|H|≈0,18)</text>

      <!-- Input impulse at f = 5 -> x = 655 (CANCELLED!) -->
      <line x1="655" y1="144" x2="655" y2="62" stroke="var(--accent-red)" stroke-width="2.4" stroke-dasharray="5,3" marker-end="url(#k3-arr-red)" />
      <line x1="645" y1="74" x2="665" y2="94" stroke="var(--accent-red)" stroke-width="2.5" />
      <line x1="665" y1="74" x2="645" y2="94" stroke="var(--accent-red)" stroke-width="2.5" />
      <text x="655" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">δ(f − 5) → İPTAL!</text>
      <text x="655" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-red)">si(10π) = 0</text>

      <!-- BOTTOM PANEL: Output G(f) -->
      <rect x="10" y="180" width="780" height="96" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="400" y="198" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">Çıkış Spektrumu G(f) = c · δ(f − √3) → Tek Çizgi = Periyodik Çıkış g(t) = c·e^(j2π√3·t) (T = 1/√3)</text>
      <line x1="36" y1="256" x2="770" y2="256" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k3-arr-312)" />
      <line x1="80" y1="268" x2="80" y2="208" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k3-arr-312)" />
      <line x1="279.2" y1="256" x2="279.2" y2="216" stroke="var(--accent-green)" stroke-width="2.8" marker-end="url(#k3-arr-green)" />
      <text x="290" y="226" font-size="10.5" font-weight="800" fill="var(--accent-green)">c·δ(f − √3)  (|c| ≈ 0,1804)</text>
      <text x="279.2" y="269" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">√3</text>
      <text x="655" y="246" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">0 (f = 5 tamamen silindi!)</text>
      <text x="655" y="269" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>
    </svg>
    <div class="diagram-caption">Şekil K3.3: Aufgabe 3.12 — h(t) = ε(t)−ε(t−2) filtresinin |H(f)| = |2·si(2πf)| sıfır geçişinin f = 5 dürtüsünü tam olarak yok edip geriye yalnızca f = √3 periyodik çizgisini bırakması.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Zaman Alanında Doğrudan İntegral Kontrolü)</div>
    <p>Zaman alanında da doğrulayalım: \(e^{j2\pi\cdot 5t} * h(t) = \int_0^2 e^{j10\pi(t-\tau)}\,d\tau = e^{j10\pi t}\int_0^2 e^{-j10\pi\tau}\,d\tau\). Üstel fonksiyon \([0,2]\) aralığında tam \(10\) tam periyot salındığı için integrali tam <strong>\(0\)</strong> çıkar! Buna karşılık \(e^{j2\pi\sqrt{3}t} * h(t)\) tam periyot sayısına denk gelmediğinden sıfır dışı bir sabit çarpanla \(c\,e^{j2\pi\sqrt{3}t}\) olarak çıkar ✓!</p>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK KARTI KT-11 ==================== -->
<div class="practice-card" id="pk3-11">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-11 (Soru Tipi KT-11 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p><strong>Bölüm A:</strong> Dürtü yanıtı \(h(t) = e^{-2|t|}\) olan bir LTI sisteme \(s_p(t) = \sum_{n=-\infty}^{\infty}\delta(t - 2n)\) periyodik Dirac tarağı uygulanıyor. Çıkış sinyalinin Fourier serisi katsayılarını \(G_p(k)\) ve temel frekansını \(F\) bulunuz.<br />
  <strong>Bölüm B:</strong> Fourier dönüşümü \(S(f) = \delta(f - \sqrt{2}) + \delta(f - 3)\) olan aperiyodik \(s(t)\) sinyali, dürtü yanıtı \(h(t) = \varepsilon(t) - \varepsilon(t - 1)\) olan LTI filtreden geçiriliyor. Çıkış \(g(t) = s(t) * h(t)\) periyodik midir? Periyodikse temel periyodunu \(T\) ve kapalı \(g(t)\) ifadesini yazınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Bölüm A’da önce \(h(t)=e^{-2|t|}\)’nin FT’sini ve \(T=2\) periyotlu tarağın FT’sini ayrı ayrı yaz. Bölüm B’de \(h(t)=\operatorname{rect}(t - \frac{1}{2})\) olduğunu gör ve sıfır geçişlerinin \(f = \pm 1, \pm 2, \pm 3, \ldots\) tam sayılarında oluştuğuna dikkat et!</div>
  <div class="hint-panel" data-hint-panel="2">Bölüm A: \(e^{-a|t|} \fcorr \frac{2a}{a^2+(2\pi f)^2}\) ve \(\sum\delta(t-2n)\fcorr \frac{1}{2}\sum\delta(f-\frac{k}{2})\). Bölüm B: \(H(f) = \operatorname{si}(\pi f)e^{-j\pi f}\) yazıp \(f=3\) ve \(f=\sqrt{2}\) noktalarında ayrı ayrı değerlendir.</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: Bölüm A’da \(G_p(0) = \frac{1}{2}\) ve genel olarak \(G_p(k) = \frac{2}{4 + \pi^2 k^2}\) çıkmalıdır! Bölüm B’de \(\operatorname{si}(3\pi) = 0\) olduğundan \(f=3\) iptal olur, çıkış periyodu \(T = \frac{1}{\sqrt{2}}\) çıkar.</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <p>1) \(h(t) = e^{-2t}\varepsilon(t) + e^{2t}\varepsilon(-t) \fcorr H(f) = \frac{1}{2+j2\pi f} + \frac{1}{2-j2\pi f} = \frac{4}{4 + 4\pi^2 f^2} = \frac{1}{1 + \pi^2 f^2}\).</p>
      <p>2) \(s_p(t) = \sum_{n=-\infty}^{\infty}\delta(t-2n) \fcorr S(f) = \frac{1}{2}\sum_{k=-\infty}^{\infty}\delta\bigl(f - \frac{k}{2}\bigr)\) (\(F = \frac{1}{2}\)).</p>
      <p>3) \(G(f) = H(f)S(f)\) içinde \(f = \frac{k}{2}\) yerleştirirsek (\(\pi^2 f^2 = \frac{\pi^2 k^2}{4}\)):</p>
      \[ G_p(k) = \frac{1}{2}\cdot\frac{1}{1 + \frac{\pi^2 k^2}{4}} = \frac{1}{2}\cdot\frac{4}{4 + \pi^2 k^2} = \mathbf{\frac{2}{4 + \pi^2 k^2}} \qquad \left(F = \frac{1}{2}\right) \]
      <p><strong>Bölüm B Çözümü:</strong></p>
      <p>1) \(h(t) = \varepsilon(t) - \varepsilon(t - 1) = \operatorname{rect}\bigl(t - \frac{1}{2}\bigr) \fcorr H(f) = \operatorname{si}(\pi f)\,e^{-j\pi f}\).</p>
      <p>2) \(G(f) = S(f)H(f) = \operatorname{si}(\pi\sqrt{2})e^{-j\pi\sqrt{2}}\delta(f - \sqrt{2}) + \underbrace{\operatorname{si}(3\pi)}_{= 0}e^{-j3\pi}\delta(f - 3)\).</p>
      <p>3) \(\delta(f-3)\) tamamen iptal oldu! \(c = \operatorname{si}(\pi\sqrt{2})e^{-j\pi\sqrt{2}} \neq 0\) olmak üzere:</p>
      \[ \mathbf{g(t) = \operatorname{si}(\pi\sqrt{2})\,e^{-j\pi\sqrt{2}}\,e^{j2\pi\sqrt{2}t}, \qquad \text{EVET periyodiktir ve } T = \frac{1}{\sqrt{2}}} \]
    </div>
  </details>
</div>

<!-- ==========================================================================
     SORU TİPİ KT-12: FOURIER DÖNÜŞÜMÜ (FT) — İNTEGRAL, TÜREV, KAUSAL & 10 KLASİK FT
     Aufgabe 3.9, 3.10, 3.11, 3.13, 3.14 (a–j)
     ========================================================================== -->
<div class="rezept-box" id="kt-12">
  <div class="rezept-title">🧪 SORU TİPİ KT-12 (Aufgabe 3.9, 3.10, 3.11, 3.13, 3.14) — Fourier Dönüşümü (FT): Türev/İntegral Teoremi, Kausal Gerçel Kısım &amp; 10 Klasik FT Tarifi (Rezept)</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> Aperiyodik veya parçalı tanımlı bir \(s(t)\) sinyalinin \(S(f)\) spektrumu (doğrudan integral, türev/integral özelliği veya dönüşüm tablosuyla) isteniyorsa; ya da gerçel + kausal bir sinyalin yalnızca \(\Re\{S(f)\}\) bilgisi verilip \(s(t)\) soruluyorsa bu 4 adımlı tarif uygulanır!</p>
  <ol>
    <li><strong>Araç 1 — Doğrudan İntegral &amp; Dirac Eleme:</strong> \(\delta(t - t_0) \fcorr e^{-j2\pi f t_0}\). Basamak türevi alırken işarete dikkat: \(\frac{d}{dt}\varepsilon(t - a) = +\delta(t - a)\), ancak \(\frac{d}{dt}\varepsilon(-a - t) = \mathbf{-\delta(t + a)}\) (zincir kuralındaki \(-1\) çarpanı!).</li>
    <li><strong>Araç 2 — Türev Teoremi (Parçalı Doğrusal Şekillerin Süper Silahı!):</strong>
      \[ \frac{d}{dt}s(t) \quad \fcorr \quad j2\pi f\cdot S(f) \]
      Grafiği soldan sağa tarayarak her sıçrama noktasına \(\Delta s\cdot\delta(t - t_i)\) ve her eğimli düz parçaya \(\text{eğim}\cdot\operatorname{rect}(\dots)\) yaz! <strong>KRİTİK TUZAK (Aufgabe 3.10!):</strong> Eğer \(s(t)\) sonsuzda sıfıra gitmiyorsa (DC sabiti içeriyorsa, örn. basamak/rampa), türev o sabiti öldürür — bölmeden önce mutlaka \(s(t) = s_g(t) + s_u(t)\) ayır veya <strong>İntegral Teoremini</strong> kullan:
      \[ \int_{-\infty}^{t} x(\tau)\,d\tau \quad \fcorr \quad \frac{1}{j2\pi f}X(f) + \frac{1}{2}X(0)\,\delta(f) \]
    </li>
    <li><strong>Araç 3 — Çarpım ↔ Konvolüsyon &amp; Modülasyon:</strong> Zamanda \(x(t)\cdot\cos(2\pi f_0 t)\) çarpmak frekansta \(\frac{1}{2}[X(f-f_0) + X(f+f_0)]\) kopyası üretir; \(x(t)\cdot\sin(2\pi f_0 t)\) ise \(\frac{1}{2j}[X(f-f_0) - X(f+f_0)]\) üretir! İki \(\operatorname{si}\) çarpımında ise zamanda çarpmak = frekansta iki \(\operatorname{rect}\)’i konvolüsyon yapmaktır (3.14f)!</li>
    <li><strong>Araç 4 — Gerçel + Kausal Sinyali Yalnız \(\Re\{S(f)\}\)’den Kurtarma (Aufgabe 3.13!):</strong>
      \(s(t)\) gerçel \(\implies \mathcal{F}^{-1}\{\Re\{S(f)\}\} = s_g(t)\). \(s(t)\) kausal (\(t &lt; 0\) için \(0\)) \(\implies t &gt; 0\) için \(s_g(t) = \frac{1}{2}[s(t) + 0] = \frac{1}{2}s(t)\), dolayısıyla:
      \[ \boxed{s(t) = 2\,s_g(t)\cdot\varepsilon(t)} \]
    </li>
  </ol>
</div>

<!-- ==================== AUFGABE 3.9 ==================== -->
<article class="aufgabe-card" id="k3-9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.9 — Fourier İntegrali (3.39) ile Doğrudan FT Hesabı (a, b)</div>
    <span class="page-ref">Kitap S. 9 (PDF s. 15) • Çözüm S. 36 (PDF s. 42)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Ders kitabındaki Fourier integrali (3.39), yani \(S(f) = \int_{-\infty}^{\infty} s(t)\,e^{-j2\pi f t}\,dt\) tanımını kullanarak aşağıdaki iki sinyalin Fourier dönüşümünü bulunuz:</p>
    <ul>
      <li><strong>a)</strong> \(s(t) = \delta(t + 1) + \delta(t - 1)\)</li>
      <li><strong>b)</strong> \(s(t) = \frac{d}{dt}\bigl[\varepsilon(-2 - t) + \varepsilon(t - 2)\bigr]\)</li>
    </ul>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 2</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): s(t) = δ(t + 1) + δ(t − 1)">
      <p>Tanım integraline yerleştirip Dirac eleme özelliğini (\(\int_{-\infty}^{\infty} \delta(t - t_0)\varphi(t)\,dt = \varphi(t_0)\)) her iki terime tek tek uygulayalım:</p>
      <ul>
        <li>\(\delta(t + 1) = \delta(t - (-1))\) için \(t_0 = -1 \implies e^{-j2\pi f(-1)} = e^{+j2\pi f}\).</li>
        <li>\(\delta(t - 1)\) için \(t_0 = +1 \implies e^{-j2\pi f(+1)} = e^{-j2\pi f}\).</li>
      </ul>
      \[ S(f) = \int_{-\infty}^{\infty} \bigl[\delta(t + 1) + \delta(t - 1)\bigr]\,e^{-j2\pi f t}\,dt = e^{+j2\pi f} + e^{-j2\pi f} = \boxed{2\cos(2\pi f)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(s(t)\) gerçel ve çift olduğu için spektrumu da gerçel ve çift çıktı (\(2\cos(2\pi f)\))!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): s(t) = d/dt [ε(−2 − t) + ε(t − 2)] (ZİNCİR KURALI İŞARETİ!)">
      <p>Önce parantez içindeki iki basamak fonksiyonunun türevini ayrı ayrı, <strong>zincir kuralıyla</strong> (<em>Kettenregel</em>) dikkatlice alalım:</p>
      <ul>
        <li>\(\varepsilon(t - 2)\): \(t = +2\)’de \(0\)’dan \(+1\)’e yukarı sıçrar; türevi \(\frac{d}{dt}\varepsilon(t - 2) = +\delta(t - 2)\).</li>
        <li>\(\varepsilon(-2 - t)\): \(-2 - t &gt; 0 \iff t &lt; -2\) için \(1\), \(t &gt; -2\) için \(0\)’dır! Yani \(t = -2\)’de \(+1\)’den \(0\)’a <strong>aşağı</strong> sıçrar! Zincir kuralıyla da:
          \[ \frac{d}{dt}\varepsilon(-2 - t) = \delta(-2 - t)\cdot\frac{d}{dt}(-2 - t) = \delta\bigl(-(t + 2)\bigr)\cdot(-1) = \mathbf{-\delta(t + 2)} \]
          (Çünkü Dirac çift fonksiyondur: \(\delta(-u) = \delta(u)\).)</li>
      </ul>
      <p>Dolayısıyla \(s(t) = -\delta(t + 2) + \delta(t - 2)\). Şimdi Fourier integralini (3.39) alalım:</p>
      \[ \begin{aligned}
      S(f) &= \int_{-\infty}^{\infty}\bigl[-\delta(t + 2) + \delta(t - 2)\bigr]\,e^{-j2\pi f t}\,dt \\
      &= -e^{+j4\pi f} + e^{-j4\pi f} = -\bigl(e^{j4\pi f} - e^{-j4\pi f}\bigr) = -\bigl(2j\sin(4\pi f)\bigr) = \boxed{-2j\sin(4\pi f)}
      \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(s(t) = -\delta(t+2)+\delta(t-2)\) gerçel ve <strong>tek</strong> bir sinyaldir (\(s(-t) = -\delta(-t+2)+\delta(-t-2) = -\delta(t-2)+\delta(t+2) = -s(t)\)); bu yüzden spektrumu saf sanal ve tek (\(-2j\sin(4\pi f)\)) çıktı!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (\(f = 0\) Net Alan Testi)</div>
    <p>\(S(0) = \int_{-\infty}^{\infty} s(t)\,dt\) olmalıdır. <strong>a)</strong> İki \(+1\) dürtüsünün toplam alanı \(1 + 1 = 2\); formül: \(2\cos(0) = 2\) ✓. <strong>b)</strong> \(-1\) ve \(+1\) dürtülerinin toplam alanı \(-1 + 1 = 0\); formül: \(-2j\sin(0) = 0\) ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.10 ==================== -->
<article class="aufgabe-card" id="k3-10">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.10 — Rampa Sinyalinin FT’si: Konvolüsyon, İntegral Teoremi, Çift/Tek + Türev (4 Aşamalı Derin Analiz, a–d)</div>
    <span class="page-ref">Kitap S. 9 (PDF s. 15) • Çözüm S. 36 (PDF s. 42)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aşağıdaki rampa sinyalini (<span class="de-term" data-tr="Rampa sinyali: 0'dan 1'e sonlu bir aralıkta doğrusal olarak yükselen yumuşatılmış basamak fonksiyonu.">Rampensignal</span>) ele alınız:</p>
    \[ s(t) = \begin{cases} 0, & t &lt; -\dfrac{1}{2} \\ t + \dfrac{1}{2}, & -\dfrac{1}{2} \le t \le \dfrac{1}{2} \\ 1, & t &gt; \dfrac{1}{2} \end{cases} \]
    <ul>
      <li><strong>a)</strong> Sinyali bir dikdörtgen darbesinin uygun ikinci bir fonksiyonla konvolüsyonu olarak ifade ediniz.</li>
      <li><strong>b)</strong> FT’nin integral özelliğini (<em>Integrationseigenschaft</em>) kullanarak \(S(f)\) için kapalı bir ifade bulunuz.</li>
      <li><strong>c)</strong> Sinyali çift ve tek bileşenlerine ayırıp (türev özelliğini — <em>Differentiationseigenschaft</em> — kullanarak) her ikisinin FT’sini ayrı ayrı bulunuz ve (b)’deki sonuçla karşılaştırınız.</li>
      <li><strong>d)</strong> \(g(t) = s(t) - \frac{1}{2}\) sinyalinin Fourier dönüşümü nedir?</li>
    </ul>
  </div>

  <!-- SVG 4: AUFGABE 3.10 -->
  <div class="diagram-box" id="k3-svg-310">
    <svg viewBox="0 0 820 195" width="820" height="195" aria-label="Aufgabe 3.10: Rampa sinyali s(t), çift bileşen sg(t)=1/2, tek bileşen su(t) ve türev rect(t)">
      <defs>
        <marker id="k3-arr-310" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Panel 1: s(t) -->
      <rect x="8" y="8" width="192" height="178" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="104" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">1) s(t) = ε(t) * rect(t)</text>
      <line x1="22" y1="136" x2="188" y2="136" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-310)" />
      <line x1="104" y1="156" x2="104" y2="42" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-310)" />
      <polyline points="28,136 74,136 134,76 180,76" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="98" y="79" text-anchor="end" font-size="9" fill="var(--text-muted)">1</text>
      <text x="74" y="149" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−½</text>
      <text x="134" y="149" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">+½</text>
      <text x="104" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--rwth-blue)">S(f) = si(πf)/(j2πf) + ½δ(f)</text>

      <!-- Panel 2: sg(t) = 1/2 -->
      <rect x="212" y="8" width="192" height="178" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="308" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">2) Çift: s_g(t) = ½ (sabit!)</text>
      <line x1="226" y1="136" x2="392" y2="136" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-310)" />
      <line x1="308" y1="156" x2="308" y2="42" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-310)" />
      <line x1="232" y1="106" x2="384" y2="106" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="302" y="102" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-green)">½</text>
      <text x="308" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">Re{S(f)} = ½·δ(f)</text>

      <!-- Panel 3: su(t) = s(t) - 1/2 -->
      <rect x="416" y="8" width="192" height="178" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="512" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">3) Tek: s_u(t) = s(t) − ½</text>
      <line x1="430" y1="106" x2="596" y2="106" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-310)" />
      <line x1="512" y1="156" x2="512" y2="42" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-310)" />
      <polyline points="436,136 482,136 542,76 588,76" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" />
      <text x="506" y="79" text-anchor="end" font-size="9" fill="var(--accent-amber)">+½</text>
      <text x="506" y="140" text-anchor="end" font-size="9" fill="var(--accent-amber)">−½</text>
      <text x="482" y="100" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−½</text>
      <text x="542" y="119" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">+½</text>
      <text x="512" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-amber)">j·Im{S(f)} = si(πf)/(j2πf)</text>

      <!-- Panel 4: d/dt su(t) = rect(t) -->
      <rect x="620" y="8" width="192" height="178" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="716" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-purple)">4) Türev: d/dt s_u(t) = rect(t)</text>
      <line x1="634" y1="136" x2="800" y2="136" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-310)" />
      <line x1="716" y1="156" x2="716" y2="42" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-310)" />
      <polyline points="640,136 686,136 686,76 746,76 746,136 792,136" fill="none" stroke="var(--accent-purple)" stroke-width="2.4" />
      <text x="710" y="79" text-anchor="end" font-size="9" fill="var(--text-muted)">1</text>
      <text x="686" y="149" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−½</text>
      <text x="746" y="149" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">+½</text>
      <text x="716" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-purple)">j2πf·S_u(f) = si(πf)</text>
    </svg>
    <div class="diagram-caption">Şekil K3.4: Aufgabe 3.10 — Rampa sinyalinin çift (sabit ½) ve tek bileşenlere ayrıştırılması ve neden tek bileşenin türevinde ½δ(f) kaybolmadığı.</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 4</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Dikdörtgen Darbesiyle Konvolüsyon Gösterimi">
      <p>Herhangi bir \(x(t)\) fonksiyonunun birim basamak \(\varepsilon(t)\) ile konvolüsyonu, o fonksiyonun \(-\infty\)’dan \(t\)’ye kadar olan birikimli integralidir: \((x * \varepsilon)(t) = \int_{-\infty}^{\infty} x(\tau)\varepsilon(t - \tau)\,d\tau = \int_{-\infty}^{t} x(\tau)\,d\tau\) (çünkü \(\varepsilon(t-\tau) = 1 \iff \tau \le t\)).</p>
      <p>Şimdi \(x(t) = \operatorname{rect}(t)\) alalım ve üç bölgede \(\int_{-\infty}^{t}\operatorname{rect}(\tau)\,d\tau\) integralini doğrulayalım:</p>
      <ul>
        <li>\(t &lt; -\frac{1}{2}\): \(\operatorname{rect}(\tau) = 0 \implies \int_{-\infty}^{t} 0\,d\tau = \mathbf{0}\).</li>
        <li>\(-\frac{1}{2} \le t \le \frac{1}{2}\): \(\int_{-1/2}^{t} 1\,d\tau = \bigl[\tau\bigr]_{-1/2}^{t} = \mathbf{t + \frac{1}{2}}\).</li>
        <li>\(t &gt; \frac{1}{2}\): \(\int_{-1/2}^{1/2} 1\,d\tau = \frac{1}{2} - \left(-\frac{1}{2}\right) = \mathbf{1}\).</li>
      </ul>
      \[ \boxed{s(t) = \varepsilon(t) * \operatorname{rect}(t) = \int_{-\infty}^{t} \operatorname{rect}(\tau)\,d\tau} \]
      <p><em>(Bonus Kontrol — Konvolüsyon Teoremiyle FT):</em> \(S(f) = \mathcal{F}\{\varepsilon(t)\}\cdot\mathcal{F}\{\operatorname{rect}(t)\} = \left(\frac{1}{j2\pi f} + \frac{1}{2}\delta(f)\right)\cdot\operatorname{si}(\pi f) = \frac{\operatorname{si}(\pi f)}{j2\pi f} + \frac{1}{2}\underbrace{\operatorname{si}(0)}_{=1}\delta(f)\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Rampa sinyalinin, birim dikdörtgen darbesinin birikimli alanı (\(\varepsilon * \operatorname{rect}\)) olduğunu sıfırdan integralle kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): FT’nin İntegral Özelliği (Integrationseigenschaft)">
      <p>FT’nin integral kuralı şudur: \(x(t) \fcorr X(f)\) olmak üzere,</p>
      \[ \int_{-\infty}^{t} x(\tau)\,d\tau \quad \fcorr \quad \frac{1}{j2\pi f}X(f) + \frac{1}{2}X(0)\,\delta(f) \]
      <p>Burada \(x(t) = \operatorname{rect}(t) \fcorr X(f) = \operatorname{si}(\pi f)\) ve \(X(0) = \operatorname{si}(0) = 1\) (dikdörtgenin alanı \(= 1\)) olduğundan:</p>
      \[ \boxed{S(f) = \frac{1}{j2\pi f}\cdot\operatorname{si}(\pi f) + \frac{1}{2}\delta(f)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegral kuralındaki \(\frac{1}{2}X(0)\delta(f)\) terimi, \(s(t)\)’nin \(t \to -\infty\)’da \(0\) iken \(t \to +\infty\)’da \(1\)’e çıkmasından kaynaklanan \(\frac{1}{2}\) ortalama DC seviyesini yakalar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): Çift/Tek Ayrıştırma + Türev Özelliği ile Karşılaştırma">
      <p>Önce \(s(t) = s_g(t) + s_u(t)\) bileşenlerini üç bölgede açıkça hesaplayalım (\(s(-t)\) için: \(t &lt; -\frac{1}{2}\Rightarrow 1\), \(|t|\le\frac{1}{2}\Rightarrow -t+\frac{1}{2}\), \(t &gt; \frac{1}{2}\Rightarrow 0\)):</p>
      <ul>
        <li><strong>Çift bileşen \(s_g(t) = \frac{s(t)+s(-t)}{2}\):</strong>
          \(t &lt; -\frac{1}{2}\): \(\frac{0+1}{2} = \frac{1}{2}\); \(|t|\le\frac{1}{2}\): \(\frac{(t+\frac{1}{2})+(-t+\frac{1}{2})}{2} = \frac{1}{2}\); \(t &gt; \frac{1}{2}\): \(\frac{1+0}{2} = \frac{1}{2}\)!
          Yani tüm \(t \in \mathbb{R}\) için \(s_g(t) = \mathbf{\frac{1}{2}}\) sabitidir! FT’si:
          \[ s_g(t) = \frac{1}{2} \quad \fcorr \quad \Re\{S(f)\} = \mathbf{\frac{1}{2}\delta(f)} \]
        </li>
        <li><strong>Tek bileşen \(s_u(t) = s(t) - s_g(t) = s(t) - \frac{1}{2}\):</strong>
          \(t &lt; -\frac{1}{2}\Rightarrow -\frac{1}{2}\), \(|t|\le\frac{1}{2}\Rightarrow t\), \(t &gt; \frac{1}{2}\Rightarrow +\frac{1}{2}\).
          Şimdi \(s_u(t)\)’nin türevini alalım: sıçrama yoktur, eğim yalnızca \(|t| &lt; \frac{1}{2}\)’de \(1\)’dir:
          \[ \frac{d}{dt}s_u(t) = \operatorname{rect}(t) \quad \fcorr \quad j2\pi f\cdot S_u(f) = \operatorname{si}(\pi f) \]
          \(s_u(t)\) <strong>tek</strong> bir fonksiyon olduğundan DC bileşeni (ve dolayısıyla \(\delta(f)\) terimi) kesinlikle sıfırdır! Bu yüzden güvenle \(j2\pi f\)’ye bölebiliriz:
          \[ S_u(f) = j\Im\{S(f)\} = \mathbf{\frac{1}{j2\pi f}\operatorname{si}(\pi f)} \]
        </li>
      </ul>
      <p>İkisini topladığımızda \(S(f) = \Re\{S(f)\} + j\Im\{S(f)\} = \frac{1}{2}\delta(f) + \frac{1}{j2\pi f}\operatorname{si}(\pi f)\) çıkar — <strong>(b) şıkkıyla %100 özdeştir!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> <em>Klausur-Tipp:</em> Eğer doğrudan \(\frac{d}{dt}s(t)=\operatorname{rect}(t)\) alıp \(j2\pi f\)’ye bölseydin \(\frac{1}{2}\delta(f)\) terimini kaybederdin! Çift/tek ayrımı, türevle kaybolan sabit DC parçasını (\(s_g = \frac{1}{2}\)) ayrı tutarak hatayı sıfırlar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık (d): g(t) = s(t) − 1/2 Sinyalinin FT’si">
      <p>Adım 3’te bulduğumuz gibi \(g(t) = s(t) - \frac{1}{2} = s_u(t)\) tam olarak rampa sinyalinin tek bileşenidir! Doğrusallıkla (\(\frac{1}{2} \fcorr \frac{1}{2}\delta(f)\) çıkarılır):</p>
      \[ G(f) = S(f) - \frac{1}{2}\delta(f) = \boxed{\frac{1}{j2\pi f}\cdot\operatorname{si}(\pi f) = -j\frac{\operatorname{si}(\pi f)}{2\pi f}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Gerçel ve tek olan \(g(t)\)’nin spektrumu saf sanal ve tek (\(-j\frac{\operatorname{si}(\pi f)}{2\pi f}\)) olarak elde edildi.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (4 Farklı Yöntemin Örtüşmesi &amp; Birim Basamak Limiti)</div>
    <p>Rampa genişliği \(T_0 \to 0\) limitinde \(\operatorname{si}(\pi T_0 f) \to 1\) olur ve \(S(f) \to \frac{1}{j2\pi f} + \frac{1}{2}\delta(f) = \mathcal{F}\{\varepsilon(t)\}\), \(G(f) \to \frac{1}{j2\pi f} = \mathcal{F}\{\frac{1}{2}\operatorname{sgn}(t)\}\) birim basamak ve işaret fonksiyonu dönüşümlerine kusursuzca indirgenir ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.11 ==================== -->
<article class="aufgabe-card" id="k3-11">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.11 — Kesik Rampa \(s(t) = \frac{t+1}{2}\) (\(|t|\le\frac{1}{2}\)) FT’si ve Çift Bileşen Sağlaması (a, b)</div>
    <span class="page-ref">Kitap S. 9 (PDF s. 15) • Çözüm S. 37 (PDF s. 43)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aşağıdaki sonlu destekli sinyali ele alınız:</p>
    \[ s(t) = \begin{cases} \dfrac{t + 1}{2}, & |t| \le \dfrac{1}{2} \\ 0, & |t| &gt; \dfrac{1}{2} \end{cases} \]
    <ul>
      <li><strong>a)</strong> Fourier dönüşüm tablolarını (ve türev özelliğini) kullanarak \(S(f)\) spektrumu için kapalı bir ifade bulunuz.</li>
      <li><strong>b)</strong> (a)’daki sonucun gerçel kısmının \(\Re\{S(f)\}\), \(s(t)\)’nin çift bileşeninin \(s_g(t)\) Fourier dönüşümüne eşit olup olmadığını kontrol ediniz.</li>
    </ul>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 3</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Sınır Sıçramaları ve Eğim ile d/dt s(t) Türevi">
      <p>Sinyali soldan sağa tarayıp iki uçtaki sıçramaları ve aralıktaki eğimi tek tek okuyalım:</p>
      <ul>
        <li>Sol sınır \(t = -\frac{1}{2}\): Değer \(0\)’dan \(\frac{-1/2 + 1}{2} = \frac{1/2}{2} = \mathbf{+\frac{1}{4}}\)’e yukarı sıçrar \(\implies +\frac{1}{4}\delta\bigl(t + \frac{1}{2}\bigr)\).</li>
        <li>İç bölge \(-\frac{1}{2} &lt; t &lt; +\frac{1}{2}\): Eğim \(\frac{d}{dt}\left(\frac{t+1}{2}\right) = \mathbf{+\frac{1}{2}}\) sabittir \(\implies +\frac{1}{2}\operatorname{rect}(t)\).</li>
        <li>Sağ sınır \(t = +\frac{1}{2}\): Değer \(\frac{+1/2 + 1}{2} = \frac{3/2}{2} = \mathbf{+\frac{3}{4}}\)’ten \(0\)’a aşağı sıçrar \(\implies -\frac{3}{4}\delta\bigl(t - \frac{1}{2}\bigr)\).</li>
      </ul>
      <p>Toplam türev ve onun FT’si (\(s(t)\) sonlu destekli olduğundan \(\delta(f)\) sabiti yoktur!):</p>
      \[ \frac{d}{dt}s(t) = \frac{1}{4}\delta\!\left(t + \frac{1}{2}\right) - \frac{3}{4}\delta\!\left(t - \frac{1}{2}\right) + \frac{1}{2}\operatorname{rect}(t) \quad \fcorr \quad j2\pi f\,S(f) = \frac{1}{4}e^{j\pi f} - \frac{3}{4}e^{-j\pi f} + \frac{1}{2}\operatorname{si}(\pi f) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kısmi integrasyona hiç girmeden, sadece iki uç nokta sıçraması (\(\frac{1}{4}\) ve \(-\frac{3}{4}\)) ile \(\frac{1}{2}\operatorname{rect}(t)\) eğimini yazıp tablo dönüşümlerini uyguladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (a) Devamı: Euler Açılımı ve j2πf’ye Bölme (Sıfır Atlanan Cebir!)">
      <p>Sağ taraftaki iki üsteli \(e^{\pm j\pi f} = \cos(\pi f) \pm j\sin(\pi f)\) ile açıp gerçel ve sanal kısımları toplayalım:</p>
      \[ \begin{aligned}
      \frac{1}{4}e^{j\pi f} - \frac{3}{4}e^{-j\pi f} &= \frac{1}{4}\bigl(\cos(\pi f) + j\sin(\pi f)\bigr) - \frac{3}{4}\bigl(\cos(\pi f) - j\sin(\pi f)\bigr) \\
      &= \left(\frac{1}{4} - \frac{3}{4}\right)\cos(\pi f) + j\left(\frac{1}{4} + \frac{3}{4}\right)\sin(\pi f) \\
      &= -\frac{1}{2}\cos(\pi f) + j\sin(\pi f)
      \end{aligned} \]
      <p>Bunu \(j2\pi f\,S(f)\) denklemine geri koyalım:</p>
      \[ j2\pi f\,S(f) = j\sin(\pi f) - \frac{1}{2}\cos(\pi f) + \frac{1}{2}\operatorname{si}(\pi f) \]
      <p>Her iki tarafı \(j2\pi f\) ile bölelim (ikinci parçada \(\frac{1}{j} = -j\) işareti ters çevirir: \(-j(-\cos + \operatorname{si}) = +j(\cos - \operatorname{si})\)!):</p>
      \[ \begin{aligned}
      S(f) &= \frac{j\sin(\pi f)}{j2\pi f} + \frac{1}{j2\pi f}\cdot\frac{1}{2}\bigl[\operatorname{si}(\pi f) - \cos(\pi f)\bigr] \\
      &= \frac{1}{2}\underbrace{\frac{\sin(\pi f)}{\pi f}}_{=\operatorname{si}(\pi f)} - \frac{j}{4\pi f}\bigl[\operatorname{si}(\pi f) - \cos(\pi f)\bigr] \\
      &= \boxed{\frac{1}{2}\operatorname{si}(\pi f) + \frac{j}{4\pi f}\bigl[\cos(\pi f) - \operatorname{si}(\pi f)\bigr]}
      \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonuç otomatik olarak \(\Re\{S(f)\} + j\Im\{S(f)\}\) biçiminde ayrıldı! Gerçel kısım \(\frac{1}{2}\operatorname{si}(\pi f)\) çift, sanal kısım \(\frac{\cos(\pi f)-\operatorname{si}(\pi f)}{4\pi f}\) ise tek fonksiyondur!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (b): Re{S(f)} ile Çift Bileşen s_g(t)’nin FT’sini Karşılaştırma">
      <p>\(s(t)\) sinyalinin çift bileşeni \(s_g(t) = \frac{1}{2}[s(t) + s(-t)]\):</p>
      <ul>
        <li>\(|t| \le \frac{1}{2}\) için: \(s_g(t) = \frac{1}{2}\left[\frac{t + 1}{2} + \frac{-t + 1}{2}\right] = \frac{1}{2}\cdot\frac{2}{2} = \mathbf{\frac{1}{2}}\).</li>
        <li>\(|t| &gt; \frac{1}{2}\) için: \(s_g(t) = \frac{0 + 0}{2} = 0\).</li>
      </ul>
      <p>Yani \(s_g(t) = \frac{1}{2}\operatorname{rect}(t)\)! Bunun Fourier dönüşümü:</p>
      \[ \mathcal{F}\bigl\{s_g(t)\bigr\} = \mathcal{F}\!\left\{\frac{1}{2}\operatorname{rect}(t)\right\} = \frac{1}{2}\operatorname{si}(\pi f) \]
      <p>Adım 2’deki ifadenin gerçel kısmına bakalım: \(\Re\{S(f)\} = \frac{1}{2}\operatorname{si}(\pi f)\). <strong>Evet, birebir eşittir!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Gerçel sinyallerin temel simetri kuralını (\(s_g(t) \fcorr \Re\{S(f)\}\)) somut örnekle doğruladık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (\(f \to 0\) Alan ve Limit Kontrolü)</div>
    <p>\(s(t)\) bir dik yamuktur: taban genişliği \(1\), kenar yükseklikleri \(\frac{1}{4}\) ve \(\frac{3}{4}\), dolayısıyla alanı \(S(0) = \frac{1/4 + 3/4}{2}\cdot 1 = \frac{1}{2}\). Formülümüzde \(f \to 0\) iken \(\frac{1}{2}\operatorname{si}(0) = \frac{1}{2}\); sanal kısımda ise Taylor açılımıyla \(\cos(x) - \frac{\sin x}{x} \approx (1 - \frac{x^2}{2}) - (1 - \frac{x^2}{6}) = -\frac{x^2}{3}\) olduğundan \(\frac{-x^2/3}{4x} = -\frac{x}{12} \to 0\)! Yani \(S(0) = \frac{1}{2} + j0\) tam tuttu ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.13 ==================== -->
<article class="aufgabe-card" id="k3-13">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.13 — Gerçel ve Kausal Bir Sinyali Yalnızca \(\Re\{S(f)\}\) Bilgisinden Bulma</div>
    <span class="page-ref">Kitap S. 9–10 (PDF s. 15–16) • Çözüm S. 37 (PDF s. 43)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Fourier spektrumu \(S(f)\) olan bir \(s(t)\) sinyali hakkında şu üç bilgi biliniyor:</p>
    <ul>
      <li><strong>a)</strong> \(s(t)\) gerçel değerlidir.</li>
      <li><strong>b)</strong> \(s(t)\) kausaldır (<span class="de-term" data-tr="Kausal (nedensel) sinyal: Negatif zamanlarda (t < 0) tamamen sıfır olan, t = 0'da başlayan fiziksel sinyal.">kausal</span>), yani tüm \(t &lt; 0\) için \(s(t) = 0\).</li>
      <li><strong>c)</strong> \(\int_{-\infty}^{\infty} \Re\{S(f)\}\,e^{j2\pi f t}\,df = |t|\,e^{-|t|}\).</li>
    </ul>
    <p>\(s(t)\) sinyalini bulunuz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Kausal Sinyalde Çift Bileşen Neden Sinyalin Tamamını Ele Verir?</div>
    <p>Normalde bir sinyalin yalnızca çift bileşenini \(s_g(t) = \frac{s(t)+s(-t)}{2}\) bilmek \(s(t)\)’yi tek başına belirlemeye yetmez (tek bileşen bilinmiyordur). <strong>AMA</strong> sinyal kausalsa (\(t &lt; 0\) için \(s(t) = 0\)), herhangi bir pozitif \(t &gt; 0\) anında \(-t &lt; 0\) olduğundan \(s(-t) = 0\)’dır! Yani pozitif zamanda \(s_g(t) = \frac{s(t)+0}{2} = \frac{1}{2}s(t)\) olur — çift bileşeni \(2\) ile çarpıp negatif zamanı \(\varepsilon(t)\) ile kırptığında orijinal \(s(t)\)’nin tamamı ortaya çıkar!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 3</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: Koşul (a) — Gerçel Sinyalde Re{S(f)}’nin Ters FT’si s_g(t)’dir">
      <p>Gerçel bir sinyal \(s(t) = s_g(t) + s_u(t)\) olarak ayrıldığında FT’nin simetri özellikleri şunları verir:</p>
      \[ s_g(t) \;\fcorr\; \Re\{S(f)\} \quad (\text{gerçel ve çift}), \qquad s_u(t) \;\fcorr\; j\Im\{S(f)\} \quad (\text{saf sanal ve tek}) \]
      <p>Koşul (c)’deki integral, tanım gereği \(\Re\{S(f)\}\)’nin ters Fourier dönüşümüdür (\(\mathcal{F}^{-1}\{\Re\{S(f)\}\}\)). Dolayısıyla:</p>
      \[ s_g(t) = \int_{-\infty}^{\infty} \Re\{S(f)\}\,e^{j2\pi f t}\,df = |t|\,e^{-|t|} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Koşul (c)’deki integrali hiç çözmeden doğrudan ters FT tanımıyla \(s_g(t) = |t|e^{-|t|}\) olarak okuduk!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Koşul (b) — Kausalite ile s(t) ve s_g(t) Arasındaki Köprü">
      <p>Kausalite gereği \(s(t) = s(t)\cdot\varepsilon(t)\) (tüm \(t &lt; 0\) için \(s(t) = 0\)). Çift bileşenin tanımını inceleyelim:</p>
      \[ s_g(t) = \frac{1}{2}\bigl[s(t) + s(-t)\bigr] \]
      <ul>
        <li>Eğer \(t &gt; 0\) ise \(-t &lt; 0\) olduğundan \(s(-t) = 0\). Bu nedenle \(s_g(t) = \frac{1}{2}s(t) \implies s(t) = 2s_g(t)\).</li>
        <li>Eğer \(t &lt; 0\) ise kausaliteden \(s(t) = 0\).</li>
        <li>\(t = 0\) noktasında \(|0|e^{-0} = 0\) olduğundan sıçrama/Dirac belirsizliği yoktur (\(s(0)=0\)).</li>
      </ul>
      <p>İki durumu birim basamak \(\varepsilon(t)\) ile tek satırda birleştirelim: \(s(t) = 2 s_g(t)\cdot\varepsilon(t)\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kausal bir sinyalde pozitif eksende \(s(-t)\) katkısı sıfır olduğu için \(s(t)\)’yi \(s_g(t)\)’den tekil olarak kurtarabildik (bu aynı zamanda Hilbert/Kramers-Kronig bağıntısının zaman alanındaki özüdür!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: s_g(t) = |t|e^(−|t|) Yerine Koyma ve Sadeleştirme">
      <p>\(\varepsilon(t)\) yalnızca \(t &gt; 0\) için sıfırdan farklıdır ve \(t &gt; 0\) iken \(|t| = t\) olur:</p>
      \[ s(t) = 2\,s_g(t)\cdot\varepsilon(t) = 2|t|\,e^{-|t|}\,\varepsilon(t) = \boxed{2t\,e^{-t}\,\varepsilon(t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\varepsilon(t)\) çarpanı zaten negatif zamanları sıfırladığı için mutlak değer işaretini kaldırıp en sade kapalı biçimi yazdık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Geriye Doğru Çift Bileşen ve Spektrum Kontrolü)</div>
    <p>\(s(t) = 2te^{-t}\varepsilon(t)\) için çift bileşen: \(t &gt; 0\)’da \(\frac{2te^{-t}+0}{2} = te^{-t}\); \(t &lt; 0\)’da \(\frac{0 + 2(-t)e^{-(-t)}}{2} = (-t)e^{t} = |t|e^{-|t|}\). Tüm \(t\) için \(s_g(t) = |t|e^{-|t|}\)! Ayrıca \(S(f) = \frac{2}{(1+j2\pi f)^2} = \frac{2[(1-4\pi^2 f^2) - j4\pi f]}{(1+4\pi^2 f^2)^2}\) olup gerçel kısmı \(\frac{2(1-4\pi^2 f^2)}{(1+4\pi^2 f^2)^2}\) gerçekten \(|t|e^{-|t|}\)’nin FT’sidir ✓!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.14 ==================== -->
<article class="aufgabe-card" id="k3-14">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.14 — 10 Klasik Fourier Dönüşümü (FT) Master Koleksiyonu (a, b, c, d, e, f, g, h, i, j)</div>
    <span class="page-ref">Kitap S. 10 (PDF s. 16) • Çözüm S. 38–39 (PDF s. 44–45)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aşağıdaki <strong>10 sinyalin tamamı</strong> için Fourier dönüşümünü \(S(f)\) adım adım hesaplayınız (g ve h şıklarına ait <strong>Abbildung 3.1a &amp; 3.1b</strong> şekilleri aşağıda Şekil K3.5’te PDF’e birebir sadık olarak çizilmiştir):</p>
    <ul>
      <li><strong>a)</strong> \(s(t) = \bigl[e^{-at}\cos(2\pi f_0 t)\bigr]\varepsilon(t),\; a &gt; 0\) gerçel</li>
      <li><strong>b)</strong> \(s(t) = e^{-3|t|}\sin(2t)\)</li>
      <li><strong>c)</strong> \(s(t) = 1 + \cos(\pi t)\) (\(|t| \le 1\)), \(0\) (\(|t| &gt; 1\))</li>
      <li><strong>d)</strong> \(s(t) = \sum_{k=0}^{\infty} b^k \delta(t - kT),\; T &gt; 0,\; |b| &lt; 1\) gerçel</li>
      <li><strong>e)</strong> \(s(t) = \bigl[t\,e^{-2t}\sin(4t)\bigr]\varepsilon(t)\)</li>
      <li><strong>f)</strong> \(s(t) = \operatorname{si}(\pi t)\cdot\dfrac{\sin\bigl[2\pi(t - 1)\bigr]}{\pi(t - 1)}\)</li>
      <li><strong>g)</strong> \(s(t)\), <strong>Abb. 3.1a</strong>’daki tek merdiven-rampa sinyali</li>
      <li><strong>h)</strong> \(s(t)\), <strong>Abb. 3.1b</strong>’deki iki ağırlıklı periyodik Dirac dizisi</li>
      <li><strong>i)</strong> \(s(t) = 1 - t^2\) (\(0 &lt; t &lt; 1\)), diğer yerlerde \(0\)</li>
      <li><strong>j)</strong> \(s(t) = \sum_{n=-\infty}^{\infty} e^{-|t - 2n|}\)</li>
    </ul>
  </div>

  <!-- SVG 5: ABBILDUNG 3.1a & 3.1b (+ TÜREV 3.1a) -->
  <div class="diagram-box" id="k3-svg-314">
    <svg viewBox="0 0 820 230" width="820" height="230" aria-label="Aufgabe 3.14g ve 3.14h için Abbildung 3.1a, 3.1a türevi ve Abbildung 3.1b">
      <defs>
        <marker id="k3-arr-314" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="k3-imp-314" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k3-imp-314r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- PANEL 1: Abb. 3.1a -->
      <rect x="8" y="8" width="248" height="214" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="132" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">g) Abbildung 3.1a: s(t)</text>
      <line x1="24" y1="124" x2="244" y2="124" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314)" />
      <line x1="132" y1="194" x2="132" y2="42" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314)" />
      <!-- scaleX=36px per unit, scaleY=46px per unit -->
      <polyline points="38,124 60,124 60,170 96,170 168,78 204,78 204,124 232,124" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="126" y="81" text-anchor="end" font-size="9.5" fill="var(--text-muted)">+1</text>
      <text x="126" y="174" text-anchor="end" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="60" y="117" text-anchor="middle" font-size="9" fill="var(--text-muted)">−2</text>
      <text x="96" y="117" text-anchor="middle" font-size="9" fill="var(--text-muted)">−1</text>
      <text x="168" y="137" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="204" y="137" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="132" y="210" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--accent-cyan)">[−2,−1]: −1 • [−1,1]: t • [1,2]: +1</text>

      <!-- PANEL 2: Derivative of Abb. 3.1a -->
      <rect x="266" y="8" width="234" height="214" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="383" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">g) Türev: d/dt s(t)</text>
      <line x1="280" y1="124" x2="488" y2="124" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314)" />
      <line x1="383" y1="194" x2="383" y2="42" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314)" />
      <!-- rect(t/2) on [-1,1] (347..419) height +1 (y=78) -->
      <polyline points="292,124 347,124 347,78 419,78 419,124 474,124" fill="none" stroke="var(--accent-purple)" stroke-width="2.3" />
      <!-- -delta(t+2) at x=311 and -delta(t-2) at x=455 -->
      <line x1="311" y1="124" x2="311" y2="174" stroke="var(--accent-red)" stroke-width="2.4" marker-end="url(#k3-imp-314r)" />
      <line x1="455" y1="124" x2="455" y2="174" stroke="var(--accent-red)" stroke-width="2.4" marker-end="url(#k3-imp-314r)" />
      <text x="311" y="188" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-red)">−δ(t+2)</text>
      <text x="455" y="188" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-red)">−δ(t−2)</text>
      <text x="383" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">+rect(t/2)</text>
      <text x="347" y="137" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−1</text>
      <text x="419" y="137" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">1</text>
      <text x="383" y="210" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-purple)">2 sıçrama (−1) + eğim (+1)</text>

      <!-- PANEL 3: Abb. 3.1b -->
      <rect x="510" y="8" width="302" height="214" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="661" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">h) Abbildung 3.1b: Periyodik Dirac Dizisi (T = 2)</text>
      <line x1="524" y1="162" x2="800" y2="162" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314)" />
      <line x1="661" y1="184" x2="661" y2="44" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314)" />
      <!-- scaleX=20px per unit: t=-6..6 => x=541..781. Even: height 84px (weight 2), Odd: height 42px (weight 1) -->
      <line x1="541" y1="162" x2="541" y2="78" stroke="var(--rwth-blue)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="561" y1="162" x2="561" y2="120" stroke="var(--accent-cyan)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="581" y1="162" x2="581" y2="78" stroke="var(--rwth-blue)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="601" y1="162" x2="601" y2="120" stroke="var(--accent-cyan)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="621" y1="162" x2="621" y2="78" stroke="var(--rwth-blue)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="641" y1="162" x2="641" y2="120" stroke="var(--accent-cyan)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="661" y1="162" x2="661" y2="78" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k3-imp-314)" />
      <line x1="681" y1="162" x2="681" y2="120" stroke="var(--accent-cyan)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="701" y1="162" x2="701" y2="78" stroke="var(--rwth-blue)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="721" y1="162" x2="721" y2="120" stroke="var(--accent-cyan)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="741" y1="162" x2="741" y2="78" stroke="var(--rwth-blue)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="761" y1="162" x2="761" y2="120" stroke="var(--accent-cyan)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <line x1="781" y1="162" x2="781" y2="78" stroke="var(--rwth-blue)" stroke-width="2.1" marker-end="url(#k3-imp-314)" />
      <text x="653" y="74" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">(2)</text>
      <text x="681" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">(1)</text>
      <text x="581" y="175" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−4</text>
      <text x="621" y="175" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−2</text>
      <text x="681" y="175" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">1</text>
      <text x="701" y="175" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">2</text>
      <text x="741" y="175" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">4</text>
      <text x="781" y="175" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">6</text>
      <text x="661" y="210" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--accent-cyan)">Çift tam sayılarda (2), tek tam sayılarda (1)</text>
    </svg>
    <div class="diagram-caption">Şekil K3.5: Aufgabe 3.14(g) ve (h) için kitap S. 10 Abbildung 3.1a &amp; 3.1b şekilleri ve 3.1a’nın türev diyagramı.</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 10</span>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): s(t) = [e^(−at) cos(2πf₀t)] ε(t), a > 0">
      <p>Sinyali iki bilinen fonksiyonun çarpımı olarak yazalım: \(s_1(t) = e^{-at}\varepsilon(t)\) ve \(s_2(t) = \cos(2\pi f_0 t)\). Tablo dönüşümleri:</p>
      \[ e^{-at}\varepsilon(t) \;\fcorr\; \frac{1}{a + j2\pi f}, \qquad \cos(2\pi f_0 t) \;\fcorr\; \frac{1}{2}\delta(f - f_0) + \frac{1}{2}\delta(f + f_0) \]
      <p>Zaman alanında çarpma \(\fcorr\) frekans alanında konvolüsyon (<span class="de-term" data-tr="Modülasyon teoremi: Zaman sinyalini kosinüsle çarpmak spektrumunu ±f₀ frekanslarına yarı genlikle kopyalar.">Modulationssatz</span>)! Dirac ile konvolüsyon fonksiyonu doğrudan kaydırır:</p>
      \[ S(f) = \frac{1}{a + j2\pi f} * \left[\frac{1}{2}\delta(f - f_0) + \frac{1}{2}\delta(f + f_0)\right] = \boxed{\frac{1}{2}\left[\frac{1}{a + j2\pi(f - f_0)} + \frac{1}{a + j2\pi(f + f_0)}\right]} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kosinüsle modülasyon, temel bant \(1/(a+j2\pi f)\) spektrumunu yarı genlikle \(+f_0\) ve \(-f_0\) merkezlerine taşıdı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): s(t) = e^(−3|t|) sin(2t)">
      <p>İki faktörü ayrı ayrı dönüştürelim:</p>
      <ul>
        <li>Çift yönlü üstel \(e^{-3|t|} = e^{-3t}\varepsilon(t) + e^{3t}\varepsilon(-t)\):
          \[ e^{-3|t|} \;\fcorr\; \frac{1}{3 + j2\pi f} + \frac{1}{3 - j2\pi f} = \frac{(3-j2\pi f)+(3+j2\pi f)}{9 + (2\pi f)^2} = \frac{6}{9 + (2\pi f)^2} \]
        </li>
        <li>Sinüs teriminde \(2t = 2\pi\cdot\frac{1}{\pi}t\) olduğundan taşıyıcı frekans \(f_0 = \frac{1}{\pi}\):
          \[ \sin(2t) = \frac{e^{j2t} - e^{-j2t}}{2j} \;\fcorr\; \frac{1}{2j}\delta\!\left(f - \frac{1}{\pi}\right) - \frac{1}{2j}\delta\!\left(f + \frac{1}{\pi}\right) \]
        </li>
      </ul>
      <p>Frekans konvolüsyonu yapalım (\(2\pi\bigl(f \mp \frac{1}{\pi}\bigr) = 2\pi f \mp 2\) ve \(\frac{6}{2j} = \frac{3}{j} = -3j\)!):</p>
      \[ \begin{aligned}
      S(f) &= \frac{6}{9 + (2\pi f)^2} * \left[\frac{1}{2j}\delta\!\left(f - \frac{1}{\pi}\right) - \frac{1}{2j}\delta\!\left(f + \frac{1}{\pi}\right)\right] \\
      &= \frac{6}{2j}\left[\frac{1}{9 + (2\pi f - 2)^2} - \frac{1}{9 + (2\pi f + 2)^2}\right] \\
      &= -3j\left[\frac{1}{9 + (2\pi f - 2)^2} - \frac{1}{9 + (2\pi f + 2)^2}\right] = \boxed{\frac{3j}{9 + (2\pi f + 2)^2} - \frac{3j}{9 + (2\pi f - 2)^2}}
      \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{j} = -j\) yüzünden iki kesrin sırası ters döndü! Sağlama: \(s(t)\) gerçel ve tek olduğundan \(S(f)\) saf sanal ve \(S(-f) = -S(f)\) tek çıktı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): Hann (Yükseltilmiş Kosinüs) Penceresi s(t) = [1 + cos(πt)] rect(t/2)">
      <p>\(|t| \le 1\) bölgesi, genişliği \(2\) olan dikdörtgen penceredir: \(\operatorname{rect}\bigl(\frac{t}{2}\bigr)\). Ayrıca \(\cos(\pi t) = \cos\bigl(2\pi\cdot\frac{1}{2}t\bigr)\) olduğundan \(f_0 = \frac{1}{2}\):</p>
      \[ s(t) = \bigl[1 + \cos(\pi t)\bigr]\cdot\operatorname{rect}\!\left(\frac{t}{2}\right) \]
      <p>İki faktörün FT’si:</p>
      \[ 1 + \cos(\pi t) \;\fcorr\; \delta(f) + \frac{1}{2}\delta\!\left(f - \frac{1}{2}\right) + \frac{1}{2}\delta\!\left(f + \frac{1}{2}\right), \qquad \operatorname{rect}\!\left(\frac{t}{2}\right) \;\fcorr\; 2\operatorname{si}(2\pi f) \]
      <p>Frekans alanında konvolüsyon (her Dirac, \(2\operatorname{si}(2\pi f)\) fonksiyonunu kendi merkezine kaydırır ve \(\frac{1}{2}\cdot 2 = 1\) sadeleşir!):</p>
      \[ S(f) = \left[\delta(f) + \frac{1}{2}\delta\!\left(f - \frac{1}{2}\right) + \frac{1}{2}\delta\!\left(f + \frac{1}{2}\right)\right] * \bigl[2\operatorname{si}(2\pi f)\bigr] = \boxed{\operatorname{si}\!\left(2\pi\!\left[f - \frac{1}{2}\right]\right) + 2\operatorname{si}(2\pi f) + \operatorname{si}\!\left(2\pi\!\left[f + \frac{1}{2}\right]\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sinyal işlemede ünlü <strong>Hann penceresi</strong>nin spektrumunu elde ettik: yan kulaklar birbirini büyük ölçüde sönümlediği için \(\operatorname{rect}\)’e göre çok daha hızlı (\(1/f^3\)) söner!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık (d): Geometrik Dirac Dizisi Σ_{k=0}^∞ b^k δ(t − kT), |b| < 1">
      <p>Doğrusallıkla her terimin FT’sini (\(\delta(t - kT) \fcorr e^{-j2\pi k f T}\)) tek tek alıp toplayalım:</p>
      \[ S(f) = \sum_{k=0}^{\infty} b^k\,e^{-j2\pi k f T} = \sum_{k=0}^{\infty} \bigl(b\,e^{-j2\pi f T}\bigr)^k \]
      <p>Bu bir <strong>geometrik seridir</strong> (\(\sum_{k=0}^{\infty} q^k = \frac{1}{1 - q}\), yakınsama şartı \(|q| &lt; 1\)). Ortak çarpan \(q = b\,e^{-j2\pi f T}\) için mutlak değeri kontrol edelim:</p>
      \[ |q| = \bigl|b\,e^{-j2\pi f T}\bigr| = |b|\cdot\underbrace{\bigl|e^{-j2\pi f T}\bigr|}_{= 1} = |b| &lt; 1 \quad (\text{yakınsama garantili!}) \]
      <p>Dolayısıyla kapalı toplam:</p>
      \[ \boxed{S(f) = \frac{1}{1 - b\,e^{-j2\pi f T}}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu ifade aynı zamanda 1. mertebe ayrık IIR yankı filtresinin frekans yanıtıdır (Kapitel 4 ve 5’te karşımıza sık sık çıkacak)!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Şık (e): s(t) = [t · e^(−2t) sin(4t)] ε(t)">
      <p>Önce \(x(t) = t\,e^{-2t}\varepsilon(t)\) kısmının FT’sini sıfırdan türetelim! Bildiğimiz çift \(e^{-2t}\varepsilon(t) \fcorr \frac{1}{2+j2\pi f}\) için <strong>frekans türevi özelliğini</strong> (\(t\cdot y(t) \fcorr \frac{j}{2\pi}\frac{d}{df}Y(f)\)) uygulayalım:</p>
      \[ \mathcal{F}\bigl\{t\,e^{-2t}\varepsilon(t)\bigr\} = \frac{j}{2\pi}\frac{d}{df}\bigl(2 + j2\pi f\bigr)^{-1} = \frac{j}{2\pi}\cdot(-1)\bigl(2 + j2\pi f\bigr)^{-2}\cdot(j2\pi) = \frac{-j^2}{(2 + j2\pi f)^2} = \frac{1}{(2 + j2\pi f)^2} \]
      <p>Şimdi \(\sin(4t) = \sin\bigl(2\pi\cdot\frac{2}{\pi}t\bigr) \fcorr \frac{1}{2j}\bigl[\delta\bigl(f - \frac{2}{\pi}\bigr) - \delta\bigl(f + \frac{2}{\pi}\bigr)\bigr]\) ile frekans konvolüsyonu yapalım (\(2\pi\bigl(f\mp\frac{2}{\pi}\bigr) = 2\pi f \mp 4\) ve \(\frac{1}{2j} = -\frac{j}{2}\)):</p>
      \[ \begin{aligned}
      S(f) &= \frac{1}{(2 + j2\pi f)^2} * \left[\frac{1}{2j}\delta\!\left(f - \frac{2}{\pi}\right) - \frac{1}{2j}\delta\!\left(f + \frac{2}{\pi}\right)\right] \\
      &= -\frac{j}{2}\left[\frac{1}{\bigl(2 + j(2\pi f - 4)\bigr)^2} - \frac{1}{\bigl(2 + j(2\pi f + 4)\bigr)^2}\right] = \boxed{\frac{j}{2\bigl[2 + j(2\pi f + 4)\bigr]^2} - \frac{j}{2\bigl[2 + j(2\pi f - 4)\bigr]^2}}
      \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce \(t\,e^{-2t}\varepsilon(t)\)’nin çift kutuplu spektrumunu çıkardık, sonra \(\sin(4t)\) ile modüle ederek frekansı \(\pm\frac{2}{\pi}\) kaydırıp işareti \(\frac{1}{2j} = -\frac{j}{2}\) ile düzenledik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 — Şık (f): s(t) = si(πt) · sin[2π(t−1)] / [π(t−1)] (Frekans Konvolüsyonu!)">
      <p>Önce ikinci kesri \(\operatorname{si}(x) = \frac{\sin x}{x}\) biçimine çevirmek için payı ve paydayı \(2\) ile genişletelim:</p>
      \[ \frac{\sin\bigl[2\pi(t - 1)\bigr]}{\pi(t - 1)} = 2\cdot\frac{\sin\bigl[2\pi(t - 1)\bigr]}{2\pi(t - 1)} = 2\operatorname{si}\bigl[2\pi(t - 1)\bigr] \]
      <p>Dolayısıyla \(s(t) = \operatorname{si}(\pi t)\cdot 2\operatorname{si}\bigl[2\pi(t - 1)\bigr]\). Her iki faktörün FT’sini dualite (\(\operatorname{rect}(f) \rcorr \operatorname{si}(\pi t)\)) ve ölçekleme/kaydırma ile yazalım:</p>
      <ul>
        <li>\(\operatorname{si}(\pi t) \;\fcorr\; X_1(f) = \operatorname{rect}(f)\) (destek \(\bigl[-\frac{1}{2}, +\frac{1}{2}\bigr]\)).</li>
        <li>\(2\operatorname{si}(2\pi t) \;\fcorr\; 2\cdot\frac{1}{2}\operatorname{rect}\bigl(\frac{f}{2}\bigr) = \operatorname{rect}\bigl(\frac{f}{2}\bigr)\) (destek \([-1, +1]\)); \(t \to t - 1\) kaydırmasıyla:
          \(2\operatorname{si}\bigl[2\pi(t - 1)\bigr] \;\fcorr\; X_2(f) = \operatorname{rect}\bigl(\frac{f}{2}\bigr)\,e^{-j2\pi f}\).</li>
      </ul>
      <p>Zaman çarpımı \(\fcorr\) frekans konvolüsyonu \(S(f) = \int_{-\infty}^{\infty} \operatorname{rect}(f - \nu)\operatorname{rect}\bigl(\frac{\nu}{2}\bigr) e^{-j2\pi\nu}\,d\nu\):</p>
      <p>İntegrandın sıfır olmadığı bölge: \(\nu \in [-1, +1]\) <strong>VE</strong> \(\nu \in \bigl[f - \frac{1}{2}, f + \frac{1}{2}\bigr]\) kesişimidir! 4 durumu eksiksiz çözelim:</p>
      <ol>
        <li><strong>\(|f| &gt; \frac{3}{2}\):</strong> Aralıklar hiç kesişmez \(\implies S(f) = \mathbf{0}\).</li>
        <li><strong>\(-\frac{1}{2} &lt; f &lt; +\frac{1}{2}\) (Tam Örtüşme — ŞAŞIRTICI SIFIR!):</strong> Kesişim \(\bigl[f - \frac{1}{2}, f + \frac{1}{2}\bigr]\) (tam uzunluk \(1\)!):
          \[ S(f) = \int_{f-1/2}^{f+1/2} e^{-j2\pi\nu}\,d\nu = \left[\frac{e^{-j2\pi\nu}}{-j2\pi}\right]_{f-1/2}^{f+1/2} = \frac{e^{-j2\pi f}}{-j2\pi}\Bigl(\underbrace{e^{-j\pi}}_{=-1} - \underbrace{e^{+j\pi}}_{=-1}\Bigr) = \mathbf{0}! \]
        </li>
        <li><strong>\(-\frac{3}{2} &lt; f &lt; -\frac{1}{2}\) (Sol Kısmi Örtüşme \(\bigl[-1, f + \frac{1}{2}\bigr]\)):</strong>
          \[ S(f) = \int_{-1}^{f+1/2} e^{-j2\pi\nu}\,d\nu = \frac{e^{-j2\pi(f+1/2)} - e^{+j2\pi}}{-j2\pi} = \frac{j}{2\pi}\Bigl(\underbrace{e^{-j\pi}}_{=-1}e^{-j2\pi f} - 1\Bigr) = \mathbf{-\frac{j}{2\pi}\bigl(1 + e^{-j2\pi f}\bigr)} \]
        </li>
        <li><strong>\(+\frac{1}{2} &lt; f &lt; +\frac{3}{2}\) (Sağ Kısmi Örtüşme \(\bigl[f - \frac{1}{2}, +1\bigr]\)):</strong>
          \[ S(f) = \int_{f-1/2}^{1} e^{-j2\pi\nu}\,d\nu = \frac{e^{-j2\pi} - e^{-j2\pi(f-1/2)}}{-j2\pi} = \frac{j}{2\pi}\Bigl(1 - \underbrace{e^{+j\pi}}_{=-1}e^{-j2\pi f}\Bigr) = \mathbf{+\frac{j}{2\pi}\bigl(1 + e^{-j2\pi f}\bigr)} \]
        </li>
      </ol>
      \[ \boxed{S(f) = \begin{cases} 0, & |f| &gt; \dfrac{3}{2} \;\text{ ve }\; -\dfrac{1}{2} &lt; f &lt; \dfrac{1}{2} \\ -\dfrac{j}{2\pi}\bigl(1 + e^{-j2\pi f}\bigr), & -\dfrac{3}{2} &lt; f &lt; -\dfrac{1}{2} \\ +\dfrac{j}{2\pi}\bigl(1 + e^{-j2\pi f}\bigr), & \dfrac{1}{2} &lt; f &lt; \dfrac{3}{2} \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(-\frac{1}{2} &lt; f &lt; \frac{1}{2}\) bölgesinde \(e^{-j2\pi\nu}\) fonksiyonu tam \(1\) tam periyot üzerinden entegre edildiği için tüm orta bant tamamen sıfırlandı! (Aşağıdaki Şekil K3.6’da bu 3 bölge görselleştirilmiştir.)</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 — Şık (g): Abb. 3.1a Sinyalinin Türev Teoremiyle FT’si">
      <p>Şekil K3.5’teki <strong>Abb. 3.1a</strong> grafiğini soldan sağa tarayarak türevini alalım:</p>
      <ul>
        <li>\(t = -2\): \(0\)’dan \(-1\)’e aşağı sıçrama \(\implies -\delta(t + 2)\).</li>
        <li>\((-2, -1)\): sabit \(-1 \implies\) türev \(0\).</li>
        <li>\((-1, +1)\): eğim \(+1\) (doğru \(s(t)=t\)) \(\implies +\operatorname{rect}\bigl(\frac{t}{2}\bigr)\).</li>
        <li>\((+1, +2)\): sabit \(+1 \implies\) türev \(0\).</li>
        <li>\(t = +2\): \(+1\)’den \(0\)’a aşağı sıçrama \(\implies -\delta(t - 2)\).</li>
      </ul>
      <p>Türevin FT’sini alalım (\(s(t)\) sonlu destekli olduğundan \(\delta(f)\) sabiti yoktur!):</p>
      \[ \frac{d}{dt}s(t) = -\delta(t + 2) - \delta(t - 2) + \operatorname{rect}\!\left(\frac{t}{2}\right) \;\fcorr\; j2\pi f\,S(f) = -\bigl(e^{j4\pi f} + e^{-j4\pi f}\bigr) + 2\operatorname{si}(2\pi f) \]
      <p>\(e^{j4\pi f} + e^{-j4\pi f} = 2\cos(4\pi f)\) yazıp her iki tarafı \(j2\pi f\) ile bölelim (\(\frac{2}{j2\pi f} = \frac{1}{j\pi f} = -\frac{j}{\pi f}\)):</p>
      \[ S(f) = \frac{-2\cos(4\pi f) + 2\operatorname{si}(2\pi f)}{j2\pi f} = -\frac{j}{\pi f}\bigl[\operatorname{si}(2\pi f) - \cos(4\pi f)\bigr] = \boxed{\frac{j}{\pi f}\bigl[\cos(4\pi f) - \operatorname{si}(2\pi f)\bigr]} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Abb. 3.1a gerçel ve <strong>tek</strong> bir sinyaldir; dolayısıyla \(S(f)\) saf sanal ve tek çıktı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 8 — Şık (h): Abb. 3.1b İki Ağırlıklı Periyodik Dirac Dizisi">
      <p>Şekil K3.5’teki <strong>Abb. 3.1b</strong> grafiğinde çift tam sayılarda \((2)\) ağırlıklı, tek tam sayılarda \((1)\) ağırlıklı sonsuz dürtü dizisi vardır. Temel periyot \(T = 2\) olup:</p>
      \[ s(t) = \bigl[2\delta(t) + \delta(t - 1)\bigr] * \sum_{n=-\infty}^{\infty}\delta(t - 2n) \]
      <p>Zaman konvolüsyonu \(\fcorr\) frekans çarpımı (\(\sum_n \delta(t - 2n) \fcorr \frac{1}{2}\sum_k \delta\bigl(f - \frac{k}{2}\bigr)\)):</p>
      \[ S(f) = \bigl(2 + e^{-j2\pi f}\bigr)\cdot\frac{1}{2}\sum_{k=-\infty}^{\infty}\delta\!\left(f - \frac{k}{2}\right) \]
      <p>Dirac eleme özelliğiyle \(f = \frac{k}{2}\) yerleştirirsek \(e^{-j2\pi(k/2)} = e^{-j\pi k} = (-1)^k\) olur:</p>
      \[ \boxed{S(f) = \frac{1}{2}\sum_{k=-\infty}^{\infty}\bigl(2 + (-1)^k\bigr)\,\delta\!\left(f - \frac{k}{2}\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çift \(k\)’larda dürtü ağırlığı \(\frac{3}{2}\), tek \(k\)’larda \(\frac{1}{2}\) olur; \(k=0\) DC ağırlığı \(\frac{3}{2} = \frac{2+1}{2}\) (bir periyottaki toplam dürtü ağırlığı bölü \(T=2\)) ile birebir tutar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 9 — Şık (i): Parabolik Darbe s(t) = 1 − t² (0 < t < 1)">
      <p>Doğrudan Fourier integralini \(a = -j2\pi f\) kısaltmasıyla sıfırdan, hiçbir adım atlamadan hesaplayalım:</p>
      \[ S(f) = \int_{0}^{1} (1 - t^2)\,e^{at}\,dt = \int_{0}^{1} e^{at}\,dt - \int_{0}^{1} t^2 e^{at}\,dt \]
      <p>1) Birinci integral: \(\int_{0}^{1} e^{at}\,dt = \left[\frac{e^{at}}{a}\right]_{0}^{1} = \frac{e^{a} - 1}{a}\).</p>
      <p>2) İkinci integral için <strong>iki kez kısmi integrasyon</strong>:</p>
      \[ \begin{aligned}
      \int_{0}^{1} t^2 e^{at}\,dt &= \left[\frac{t^2 e^{at}}{a}\right]_{0}^{1} - \frac{2}{a}\int_{0}^{1} t\,e^{at}\,dt = \frac{e^a}{a} - \frac{2}{a}\left(\left[\frac{t\,e^{at}}{a}\right]_{0}^{1} - \frac{1}{a}\int_{0}^{1} e^{at}\,dt\right) \\
      &= \frac{e^a}{a} - \frac{2}{a}\left(\frac{e^a}{a} - \frac{e^a - 1}{a^2}\right) = \frac{e^a}{a} - \frac{2e^a}{a^2} + \frac{2e^a - 2}{a^3}
      \end{aligned} \]
      <p>3) Birinciden ikinciyi çıkaralım (\(\frac{e^a}{a} - \frac{e^a}{a} = 0\) sadeleşir çünkü \(1-t^2\) fonksiyonu \(t=1\)’de \(0\)’a sürekli iner!):</p>
      \[ S(f) = \frac{e^a - 1}{a} - \left(\frac{e^a}{a} - \frac{2e^a}{a^2} + \frac{2e^a - 2}{a^3}\right) = -\frac{1}{a} + \frac{2e^a}{a^2} - \frac{2e^a - 2}{a^3} \]
      <p>4) Şimdi \(a = -j2\pi f\) yerine koyalım: \(-\frac{1}{a} = +\frac{1}{j2\pi f}\), \(a^2 = -(2\pi f)^2\), \(a^3 = (-j)^3(2\pi f)^3 = +j(2\pi f)^3\):</p>
      \[ \boxed{S(f) = \frac{1}{j2\pi f} - \frac{2e^{-j2\pi f}}{(2\pi f)^2} - \frac{2e^{-j2\pi f} - 2}{j(2\pi f)^3}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki kez kısmi integrasyonun tüm ara terimlerini gösterdik ve \(a = -j2\pi f\) kuvvetlerindeki \((-j)^2 = -1\), \((-j)^3 = +j\) işaretlerini satır satır doğruladık!</div>
    </div>

    <div class="step-item" data-step-title="Adım 10 — Şık (j): Periyodikleştirilmiş Çift Üstel Σ_{n=−∞}^∞ e^(−|t − 2n|)">
      <p>Sonsuz kaydırılmış kopyaların toplamı, ana fonksiyon ile bir Dirac tarağının konvolüsyonudur (<span class="de-term" data-tr="Periyodikleştirme: Bir temel sinyali T aralıklı Dirac tarağıyla konvolüsyon yaparak T-periyotlu sinyal üretme.">Periodisierung</span>):</p>
      \[ s(t) = \sum_{n=-\infty}^{\infty} e^{-|t - 2n|} = e^{-|t|} * \sum_{n=-\infty}^{\infty}\delta(t - 2n) \]
      <p>İki bileşenin FT’si:</p>
      <ul>
        <li>\(e^{-|t|} = e^{-t}\varepsilon(t) + e^{t}\varepsilon(-t) \;\fcorr\; \frac{1}{1 + j2\pi f} + \frac{1}{1 - j2\pi f} = \frac{2}{1 + (2\pi f)^2}\).</li>
        <li>\(\sum_{n=-\infty}^{\infty}\delta(t - 2n) \;\fcorr\; \frac{1}{2}\sum_{k=-\infty}^{\infty}\delta\!\left(f - \frac{k}{2}\right)\).</li>
      </ul>
      <p>Frekans çarpımı ve \(f = \frac{k}{2}\) elemesi (\(2\cdot\frac{1}{2} = 1\) ve \(2\pi f = \pi k\)):</p>
      \[ S(f) = \frac{2}{1 + (2\pi f)^2}\cdot\frac{1}{2}\sum_{k=-\infty}^{\infty}\delta\!\left(f - \frac{k}{2}\right) = \boxed{\sum_{k=-\infty}^{\infty}\frac{1}{1 + \pi^2 k^2}\,\delta\!\left(f - \frac{k}{2}\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Poisson toplama formülünün bir uygulaması olarak, zamanda periyodikleştirme frekansta örneklemeye dönüştü!</div>
    </div>
  </div>

  <!-- SVG 6: AUFGABE 3.14f SLIDING RECT OVERLAP DIAGRAM -->
  <div class="diagram-box" id="k3-svg-314f">
    <svg viewBox="0 0 800 185" width="800" height="185" aria-label="Aufgabe 3.14f: rect(f) ile rect(f/2)·e^(-j2πf) frekans konvolüsyonunun 3 örtüşme bölgesi">
      <defs>
        <marker id="k3-arr-314f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Case 1: -1.5 < f < -0.5 -->
      <rect x="8" y="8" width="252" height="168" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="134" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">1) Sol Kısmi: −3/2 &lt; f &lt; −1/2</text>
      <line x1="22" y1="126" x2="246" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314f)" />
      <!-- rect(nu/2) fixed on [-1,1]: center 134, 1 unit = 44px -> [90, 178] -->
      <rect x="90" y="68" width="88" height="58" fill="rgba(0,84,159,0.12)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <!-- rect(f-nu) on [f-0.5, f+0.5], e.g. f=-1 -> [-1.5, -0.5] -> [68, 112] -->
      <rect x="68" y="76" width="44" height="50" fill="rgba(217,119,6,0.22)" stroke="var(--accent-amber)" stroke-width="2" />
      <rect x="90" y="76" width="22" height="50" fill="rgba(217,119,6,0.42)" />
      <text x="90" y="140" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−1</text>
      <text x="178" y="140" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">+1</text>
      <text x="112" y="140" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-amber)">f+½</text>
      <text x="134" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">Kesişim [−1, f+½] → −j/(2π)·(1+e^(−j2πf))</text>

      <!-- Case 2: -0.5 < f < 0.5 -->
      <rect x="274" y="8" width="252" height="168" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="400" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">2) Orta Tam Örtüşme: −1/2 &lt; f &lt; +1/2</text>
      <line x1="288" y1="126" x2="512" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314f)" />
      <rect x="356" y="68" width="88" height="58" fill="rgba(0,84,159,0.12)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <!-- f=0.1 -> [-0.4, +0.6] -> [382, 426] -->
      <rect x="382" y="76" width="44" height="50" fill="rgba(220,38,38,0.22)" stroke="var(--accent-red)" stroke-width="2" />
      <text x="356" y="140" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−1</text>
      <text x="444" y="140" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">+1</text>
      <text x="404" y="104" text-anchor="middle" font-size="9" font-weight="800" fill="var(--accent-red)">Genişlik = 1</text>
      <text x="400" y="164" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">1 tam periyot e^(−j2πν) → S(f) = 0!</text>

      <!-- Case 3: 0.5 < f < 1.5 -->
      <rect x="540" y="8" width="252" height="168" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="666" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">3) Sağ Kısmi: +1/2 &lt; f &lt; +3/2</text>
      <line x1="554" y1="126" x2="778" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#k3-arr-314f)" />
      <rect x="622" y="68" width="88" height="58" fill="rgba(0,84,159,0.12)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <!-- f=1 -> [0.5, 1.5] -> [688, 732] -->
      <rect x="688" y="76" width="44" height="50" fill="rgba(21,128,61,0.22)" stroke="var(--accent-green)" stroke-width="2" />
      <rect x="688" y="76" width="22" height="50" fill="rgba(21,128,61,0.42)" />
      <text x="622" y="140" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">−1</text>
      <text x="710" y="140" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">+1</text>
      <text x="688" y="140" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-green)">f−½</text>
      <text x="666" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">Kesişim [f−½, +1] → +j/(2π)·(1+e^(−j2πf))</text>
    </svg>
    <div class="diagram-caption">Şekil K3.6: Aufgabe 3.14(f) — Frekans konvolüsyonunda orta bölgedeki (−½ &lt; f &lt; +½) tam periyot iptalinin görsel açıklaması.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (10 Dönüşümde Hızlı Değer &amp; Simetri Doğrulaması)</div>
    <p><strong>a)</strong> \(f_0 = 0 \implies S(f) = \frac{1}{a+j2\pi f}\) ✓. <strong>b)</strong> Tek &amp; gerçel \(\to\) saf sanal ve tek, \(S(0)=0\) ✓. <strong>c)</strong> \(S(0) = \operatorname{si}(-\pi) + 2\operatorname{si}(0) + \operatorname{si}(\pi) = 0 + 2 + 0 = 2 = \int_{-1}^{1}(1+\cos\pi t)\,dt\) ✓. <strong>d)</strong> \(f=0 \implies S(0) = \frac{1}{1-b} = \sum_{k=0}^\infty b^k\) ✓. <strong>f)</strong> \(f=\pm 1 \implies 1 + e^{\mp j2\pi} = 2\), \(|S(\pm 1)| = \frac{1}{\pi}\); \(f=\pm\frac{1}{2}\) ve \(f=\pm\frac{3}{2}\) sınırlarında \(1 + e^{\mp j\pi} = 0\) (sürekli!) ✓. <strong>i)</strong> \(f\to 0\) limitinde \(\int_0^1 (1-t^2)\,dt = \frac{2}{3}\) ✓. <strong>j)</strong> \(k=0\) ağırlığı \(1 = \frac{1}{2}\int_{-\infty}^\infty e^{-|t|}dt\) ✓!</p>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK KARTI KT-12 ==================== -->
<div class="practice-card" id="pk3-12">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-12 (Soru Tipi KT-12 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p><strong>Bölüm A (Türev Teoremiyle FT):</strong> Aşağıdaki kausal üçgen rampa darbesinin Fourier dönüşümünü \(S(f)\) türev özelliğini kullanarak bulunuz ve \(f \to 0\) limitiyle alan sağlamasını yapınız:
  \[ s(t) = \begin{cases} t, & 0 \le t \le 2 \\ 0, & \text{diğer tüm } t \end{cases} \]
  <strong>Bölüm B (Gerçel &amp; Kausal Sinyal Kurtarma):</strong> Gerçel değerli ve kausal (\(t &lt; 0\) için \(0\)) bir \(x(t)\) sinyali için \(\int_{-\infty}^{\infty} \Re\{X(f)\}\,e^{j2\pi f t}\,df = 3\,e^{-2|t|}\) olduğu biliniyor. \(x(t)\) sinyalini tüm \(t \in \mathbb{R}\) için yazınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Bölüm A’da grafiği soldan sağa tara: \(t=0\)’da sıçrama <strong>yok</strong> (\(0\to 0\)), \((0,2)\)’de eğim \(+1\), \(t=2\)’de ise \(+2\)’den \(0\)’a ani düşüş (\(-2\delta(t-2)\)) var! Bölüm B’de verilen integralin doğrudan \(x_g(t)\) çift bileşeni olduğunu gör.</div>
  <div class="hint-panel" data-hint-panel="2">Bölüm A’da \(\frac{d}{dt}s(t) = \operatorname{rect}\bigl(\frac{t-1}{2}\bigr) - 2\delta(t-2)\) yaz, FT al (\(j2\pi f\,S(f)\)) ve sonlu destekli olduğu için \(\delta(f)\) olmadan \(j2\pi f\)’ye böl! Bölüm B’de kausal &amp; gerçel sinyal için \(x(t) = 2x_g(t)\varepsilon(t)\) kuralını uygula.</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: Bölüm A’da \(S(f) = \frac{\operatorname{si}(2\pi f)e^{-j2\pi f} - e^{-j4\pi f}}{j\pi f}\) ve üçgen alanı \(S(0) = \frac{1}{2}\cdot 2\cdot 2 = 2\) çıkmalıdır! Bölüm B’de \(x(t) = 6e^{-2t}\varepsilon(t)\) bulunur.</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <p>1) \(s(t)\)’nin türevi: \((0,2)\) aralığında eğim \(+1\) (merkez \(t=1\), genişlik \(2\)) ve \(t=2\)’de \(-2\) sıçraması:</p>
      \[ \frac{d}{dt}s(t) = \operatorname{rect}\!\left(\frac{t - 1}{2}\right) - 2\delta(t - 2) \]
      <p>2) Türev teoremiyle FT alalım (\(\operatorname{rect}\bigl(\frac{t-1}{2}\bigr) \fcorr 2\operatorname{si}(2\pi f)e^{-j2\pi f}\)):</p>
      \[ j2\pi f\,S(f) = 2\operatorname{si}(2\pi f)\,e^{-j2\pi f} - 2e^{-j4\pi f} \]
      <p>3) \(s(t)\) sonlu destekli olduğundan \(\delta(f)\) terimi yoktur; \(j2\pi f\)’ye bölüp \(2\)’leri sadeleştirelim:</p>
      \[ S(f) = \mathbf{\frac{\operatorname{si}(2\pi f)\,e^{-j2\pi f} - e^{-j4\pi f}}{j\pi f}} \]
      <p>4) <em>Alan / Limit Kontrolü (\(f \to 0\)):</em> \(\operatorname{si}(2\pi f) \approx 1\), \(e^{-j2\pi f} \approx 1 - j2\pi f\), \(e^{-j4\pi f} \approx 1 - j4\pi f \implies\) pay \(\approx (1 - j2\pi f) - (1 - j4\pi f) = +j2\pi f\), payda \(j\pi f \implies S(0) = \frac{j2\pi f}{j\pi f} = \mathbf{2} = \frac{2\cdot 2}{2}\) (üçgen alanı!) ✓.</p>
      <p><strong>Bölüm B Çözümü:</strong></p>
      <p>\(x(t)\) gerçel olduğundan \(x_g(t) = \mathcal{F}^{-1}\{\Re\{X(f)\}\} = 3e^{-2|t|}\). \(x(t)\) kausal olduğundan \(t &gt; 0\) için \(x(-t)=0 \implies x_g(t)=\frac{1}{2}x(t)\), yani:</p>
      \[ x(t) = 2x_g(t)\,\varepsilon(t) = 2\cdot 3e^{-2|t|}\varepsilon(t) = \mathbf{6e^{-2t}\varepsilon(t)} \]
      <p><em>Sağlama:</em> \(x_g(t) = \frac{1}{2}[6e^{-2t}\varepsilon(t) + 6e^{2t}\varepsilon(-t)] = 3e^{-2|t|}\) ✓!</p>
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end"><button type="button" class="done-toggle" data-done="sec-k-kap3">✓ Kapitel 3 KGÜ (3.1–3.14) Tamamlandı</button></div>
`;
