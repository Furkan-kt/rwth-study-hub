window.UEBUNG_SECTIONS = window.UEBUNG_SECTIONS || {};

/* ============================================================================
   ET3 ÜBUNG — KAPITEL 3: FOURIER-REIHEN, FOURIER-TRANSFORMATION & HILBERT
   Aufgabe 3.1 – 3.15 (PDF S. 15–20 • Lösungen PDF S. 54–60)
   Soru Tipleri ST 12 – ST 16 + 5 Özgün 1'e 1 Pratik Sorusu
   ============================================================================ */
window.UEBUNG_SECTIONS['sec-u-kap3'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 Kapitel 3 • Aufgabe 3.1 – 3.15</span>
    <span class="hero-tag">📄 Kitap S. 9–14 (PDF s. 15–20) • Çözüm S. 48–54 (PDF s. 54–60)</span>
    <span class="hero-tag">🎯 Soru Tipleri ST 12 – ST 16</span>
    <span class="hero-tag">✍️ 5 Özgün 1’e 1 Pratik Sorusu</span>
  </div>
  <h1>Kapitel 3 — Fourier Serisi (FR), Fourier Dönüşümü (FT) &amp; Hilbert-Transformation (HT)</h1>
  <p>Bu bölümde önce çok frekanslı periyodik bir sinyalin bir <strong>RL</strong> <em>(Resistor-Inductor / Direnç-Bobin)</em> yüksek geçiren filtreden nasıl geçtiğini ve kompleks sinyallerin eşlenik simetriyle nasıl ayrıştırıldığını (<strong>3.1–3.2</strong>) sıfırdan öğreniyoruz. Ardından periyodik sinyallerin <span class="de-term" data-tr="Fourier Serisi: T periyotlu bir sinyali temel frekans F=1/T ve tam sayı katları kF cinsinden ayrık harmoniklerin toplamı olarak yazan açılım.">Fourier-Reihe</span> simetri ispatları, zaman kaydırması, Parseval güç teoremi (<strong>3.3–3.9</strong>), aperiyodik sinyallerin <span class="de-term" data-tr="Fourier Dönüşümü: Aperiyodik zaman sinyalini sürekli frekans spektrumuna S(f) eşleyen integral dönüşümü.">Fourier-Transformation</span> hesapları, ortogonalite (<strong>3.10–3.14</strong>) ve son olarak <span class="de-term" data-tr="Hilbert Dönüşümü: Tüm pozitif frekanslara -90° ve negatif frekanslara +90° faz kaydıran, zamanda 1/(πt) ile konvolüsyon işlemi.">Hilbert-Transformation</span> (<strong>3.15</strong>) çözümlerini hiçbir cebirsel adım atlamadan tamamlıyoruz.</p>
</div>

<!-- HIZLI ATLAMA ÇUBUĞU -->
<div class="sub-jump" aria-label="Kapitel 3 hızlı gezinme">
  <a href="#st-12">ST 12 (3.1–3.2)</a>
  <a href="#a3-1">3.1</a>
  <a href="#a3-2">3.2</a>
  <a href="#st-13">ST 13 (3.3–3.7)</a>
  <a href="#a3-3">3.3</a>
  <a href="#a3-4">3.4</a>
  <a href="#a3-5">3.5</a>
  <a href="#a3-6">3.6</a>
  <a href="#a3-7">3.7</a>
  <a href="#st-14">ST 14 (3.8–3.9)</a>
  <a href="#a3-8">3.8</a>
  <a href="#a3-9">3.9</a>
  <a href="#st-15">ST 15 (3.10–3.14)</a>
  <a href="#a3-10">3.10</a>
  <a href="#a3-11">3.11</a>
  <a href="#a3-12">3.12</a>
  <a href="#a3-13">3.13</a>
  <a href="#a3-14">3.14</a>
  <a href="#st-16">ST 16 (3.15)</a>
  <a href="#a3-15">3.15</a>
</div>

<!-- SIFIRDAN ÖN BİLGİ, KISALTMALAR VE SEMBOL TABLOSU -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧱 Başlamadan Önce: Kapitel 3 Temel Kısaltmaları, Sembolleri ve IENT Notasyonu</div>
      <div style="font-size:13px;color:var(--text-muted)">Sıfır ön bilgi kuralı: Bu bölümde karşılaşacağın her harf, her kısaltma ve RWTH ET3’e özgü tüm işaret kuralları</div>
    </div>
    <span class="slide-badge">SIFIR ÖN BİLGİ</span>
  </div>

  <div class="abbr-grid">
    <div class="abbr-chip"><strong>LTI</strong> — <em>Linear Time-Invariant (Linear zeitinvariant)</em>: Doğrusal (toplama/ölçekleme korunur) ve zamanla değişmeyen (giriş kayarsa çıkış aynı miktarda kayar) sistem.</div>
    <div class="abbr-chip"><strong>FR</strong> — <em>Fourier-Reihe (Fourier Serisi)</em>: \(T\) periyotlu sinyalleri \(kF\) ayrık frekanslı harmoniklerin toplamı olarak yazma yöntemi.</div>
    <div class="abbr-chip"><strong>FT / IFT</strong> — <em>Fourier-Transformation / Inverse FT</em>: Periyodik olmayan sinyallerin sürekli frekans spektrumu \(S(f)\) ve zamana geri dönüşü.</div>
    <div class="abbr-chip"><strong>HT</strong> — <em>Hilbert-Transformation</em>: Zamanda \(\frac{1}{\pi t}\) ile konvolüsyon, frekansta \(-j\operatorname{sgn}(f)\) ile çarpma (\(-90^\circ\) faz kaydırıcı).</div>
    <div class="abbr-chip"><strong>DC / AC</strong> — <em>Direct / Alternating Current (Gleichanteil / Wechselanteil)</em>: Sinyalin sabit ortalaması (\(f=0\)) ile salınan değişken kısmı (\(f \neq 0\)).</div>
    <div class="abbr-chip"><strong>RMS</strong> — <em>Root Mean Square (Effektivwert)</em>: Sinyalin ortalama karesinin karekökü (\(\sqrt{L_s}\)); fiziksel güç hesabının etkin genliği.</div>
    <div class="abbr-chip"><strong>RL</strong> — <em>Resistor-Inductor (Widerstand-Induktivität)</em>: Direnç \(R\) ve bobin \(L\)’den oluşan 1. mertebe elektrik devresi.</div>
    <div class="abbr-chip"><strong>PV / CH</strong> — <em>Cauchy Principal Value (Cauchyscher Hauptwert)</em>: Tekillik noktasının iki yanından eşit \(\varepsilon\) aralığı çıkarılarak alınan simetrik limit integrali.</div>
    <div class="abbr-chip"><strong>SI</strong> — <em>Système International d'Unités</em>: Uluslararası Birim Sistemi (\(\text{s}, \text{Hz}, \Omega, \text{H}, \text{V}, \text{rad}\)).</div>
    <div class="abbr-chip"><strong>IENT</strong> — <em>Institut für Nachrichtentechnik</em>: RWTH Aachen ET3 dersini veren İletişim Tekniği Enstitüsü.</div>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr>
          <th>Sembol</th>
          <th>Orijinal Adı (DE / EN)</th>
          <th>Türkçe Anlamı &amp; Tanımı</th>
          <th>SI Birimi</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>\(s_p(t)\)</td><td>Periodisches Zeitsignal</td><td>\(s_p(t+T)=s_p(t)\) sağlayan \(T\) periyotlu zaman sinyali</td><td>\(\text{V}\) veya boyutsuz</td></tr>
        <tr><td>\(T,\; F = \frac{1}{T}\)</td><td>Periode &amp; Grundfrequenz</td><td>Periyot süresi \(T\) ve temel tekrar frekansı \(F\)</td><td>\(\text{s},\; \text{Hz}=\text{s}^{-1}\)</td></tr>
        <tr><td>\(S_p(k) = a_k + j b_k\)</td><td>Komplexe Fourier-Reihenkoeffizienten</td><td>\(k\)-ıncı harmonik katsayısı: \(S_p(k)=\frac{1}{T}\int_{-T/2}^{T/2}s_p(t)e^{-j2\pi kFt}\,dt\)</td><td>\(s_p\) ile aynı</td></tr>
        <tr><td>\(a_k,\; b_k\)</td><td>Real- &amp; Imaginärteil von \(S_p(k)\)</td><td><strong>RWTH IENT kuralı:</strong> \(a_k=\Re\{S_p(k)\}\), \(b_k=\Im\{S_p(k)\}\)</td><td>\(s_p\) ile aynı</td></tr>
        <tr><td>\(S(f)\)</td><td>Fourier-Transformierte (Spektrum)</td><td>\(S(f)=\int_{-\infty}^{\infty}s(t)e^{-j2\pi ft}\,dt\)</td><td>\([s]\cdot\text{s}\)</td></tr>
        <tr><td>\(H(f) = |H(f)|e^{j\varphi(f)}\)</td><td>Übertragungsfunktion</td><td>LTI sistemin frekans yanıtı: genlik çarpanı \(|H|\) ve faz kayması \(\varphi\)</td><td>boyutsuz, \(\text{rad}\)</td></tr>
        <tr><td>\(\operatorname{rect}(x)\)</td><td>Rechteckfunktion</td><td>\(|x|\le \frac{1}{2}\) için \(1\), \(|x|>\frac{1}{2}\) için \(0\) (birim genişlik \(1\))</td><td>boyutsuz</td></tr>
        <tr><td>\(\operatorname{si}(x)\)</td><td>Spaltfunktion (RWTH notasyonu!)</td><td>\(\operatorname{si}(x)=\frac{\sin(x)}{x}\) (\(x=0\)’da limit değeri \(1\))</td><td>boyutsuz</td></tr>
        <tr><td>\(\operatorname{sgn}(x)\)</td><td>Signumfunktion (Vorzeichenfunktion)</td><td>\(x>0\) için \(+1\), \(x=0\) için \(0\), \(x<0\) için \(-1\)</td><td>boyutsuz</td></tr>
        <tr><td>\(L_s,\; S_{\mathrm{eff}},\; E_s\)</td><td>Signalleistung, Effektivwert, Energie</td><td>Periyodik güç \(L_s=\frac{1}{T}\int_T|s_p|^2dt\), \(S_{\mathrm{eff}}=\sqrt{L_s}\), enerji \(E_s=\int_{-\infty}^{\infty}|s|^2dt\)</td><td>\(\text{V}^2,\; \text{V},\; \text{V}^2\text{s}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ RWTH ET3’e Özgü 2 Kritik Notasyon Uyarısı (Sınavda Karıştırma!)</div>
    <ul>
      <li><strong>1) Reel Fourier Serisinde Eksi İşareti ve \(2\) Çarpanı:</strong> ET3 ders kitabında \(a_k = \Re\{S_p(k)\}\) ve \(b_k = \Im\{S_p(k)\}\) tanımlandığı için reel seri açılımı
        \[ s_p(t) = S_p(0) + 2\sum_{k=1}^{\infty}\bigl[a_k\cos(2\pi kFt) - b_k\sin(2\pi kFt)\bigr] \]
        biçimindedir! Sinüs teriminin önündeki <strong>eksi (\(-\))</strong> işareti, \(j\cdot(e^{j\theta}-e^{-j\theta}) = j\cdot(2j\sin\theta) = -2\sin\theta\) eşitliğinden gelir.</li>
      <li><strong>2) \(\operatorname{si}(x)\) vs \(\operatorname{sinc}(x)\):</strong> RWTH IENT’te daima \(\operatorname{si}(x) = \frac{\sin(x)}{x}\) kullanılır; bu yüzden \(\operatorname{rect}(t) \fcorr \operatorname{si}(\pi f) = \frac{\sin(\pi f)}{\pi f}\) yazılır (\(\pi\) argümanın içindedir!).</li>
    </ul>
  </div>
</div>

<!-- ==========================================================================
     SORU TİPİ 12 (ST 12): ÇOK FREKANSLI LTI YANITI & ÇİFT/TEK (KOMPLEKS) AYRIM
     Aufgabe 3.1 ve Aufgabe 3.2
     ========================================================================== -->
<div class="rezept-box" id="st-12">
  <div class="rezept-title">🧪 SORU TİPİ 12 (Aufgabe 3.1, 3.2) — Çok Frekanslı LTI Yanıtı &amp; Çift/Tek (Kompleks Dahil) Sinyal Ayrıştırma Tarifi (Rezept)</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> (i) Girişte birden fazla frekanslı kosinüs/DC toplamı (\(u_1(t) = U_0 + \hat{u}_1\cos(2\pi Ft) + \cdots\)) ve bir \(RL/RC\) devresi verilip çıkış \(u_2(t)\) ve sınır durumu (\(F \gg 1/T\)) soruluyorsa; veya (ii) bir \(s(t)\) sinyali (gerçel ya da \(j\)’li kompleks!) verilip \(s_g(t)\) ile \(s_u(t)\) bileşenlerinin çizimi isteniyorsa bu soru tipindesin!</p>
  <ol>
    <li><strong>Çok Frekanslı LTI Yanıtı İçin:</strong> Önce devrenin <span class="de-term" data-tr="Transfer fonksiyonu: Kompleks harmonik girişin çıkışa oranını veren H(f) fonksiyonu.">Übertragungsfunktion</span> \(H(f)\) ifadesini ve zaman sabitini (\(T=L/R\) veya \(T=RC\)) yaz.</li>
    <li>Girişteki her bileşenin frekansını ayrı ayrı tespit et (\(f=0\) DC, \(f=F\), \(f=3F\), …).</li>
    <li>Her frekans için \(|H(f_i)|\) genlik çarpanını ve \(\varphi(f_i)\) faz kaymasını (4-kadran kuralıyla!) hesapla.</li>
    <li>Doğrusallık (süperpozisyon) gereği her kosinüsü bağımsız olarak \(|H(f_i)|\) ile çarp, fazına \(+\varphi(f_i)\) ekle; zaman kaymasını bulurken \(\varphi\)’yi <strong>radyana</strong> çevirip \(t_i = -\frac{\varphi(f_i)}{2\pi f_i}\) kullan!</li>
    <li><strong>Çift/Tek Ayrıştırma İçin:</strong> Sinyal kompleks olabileceğinden daima genel <span class="de-term" data-tr="Eşlenik simetrik (Hermityen) ayrıştırma: Kompleks sinyallerde zaman aynalamasına ek olarak kompleks eşlenik (*) alınır.">konjugiert-symmetrische Zerlegung</span> formüllerini kullan:
      \[ s_g(t) = \frac{1}{2}\bigl[s(t) + s^*(-t)\bigr], \qquad s_u(t) = \frac{1}{2}\bigl[s(t) - s^*(-t)\bigr] \]
      Gerçel sinyalde \(s^*(t) = s(t)\) olduğundan eşlenik düşer; sanal \(j\) çarpanında ise \(j^* = -j\) işaret değiştirir!</li>
  </ol>
</div>

<!-- ==================== AUFGABE 3.1 ==================== -->
<article class="aufgabe-card" id="a3-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.1 — Çok Frekanslı Sinyalin RL Yüksek Geçiren (Hochpass) Yanıtı</div>
    <span class="page-ref">Kitap S. 9 (PDF s. 15) • Çözüm S. 48 (PDF s. 54)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aufgabe 1.1’deki seri \(R\) – paralel \(L\) devresi (<strong>RL-Hochpass</strong> — RL yüksek geçiren filtre) ele alınsın: \(R = 1\,\text{k}\Omega\), \(L = 1\,\text{mH}\), \(T = \frac{L}{R} = 1\,\mu\text{s}\). Girişe aşağıdaki gerilim uygulanıyor (\(F = 100\,\text{kHz}\)):</p>
    \[ u_1(t) = 1\,\text{V} + 1\,\text{V}\cos(2\pi F t) - 0{,}3\,\text{V}\cos(6\pi F t) \]
    <p><strong>a)</strong> \(F\) ve \(3F\) frekanslarında transfer fonksiyonunun genliğini \(|H|\) ve fazını \(\varphi\) belirleyiniz.<br />
    <strong>b)</strong> Çıkış gerilimi \(u_2(t)\)’yi hesaplayınız.<br />
    <strong>c)</strong> \(u_1(t)\) ve \(u_2(t)\)’yi çiziniz. \(F \gg \frac{1}{T}\) sınır durumunu nitel olarak inceleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Bobin (Induktivität) Frekansa Nasıl Tepki Verir?</div>
    <p>Bir bobinin alternatif akıma karşı gösterdiği direnç (empedans) \(Z_L = j 2\pi f L\)’dir. Frekans \(f = 0\) (doğru akım, <strong>DC</strong>) olduğunda \(Z_L = 0\,\Omega\) olur; yani bobin düz bir tel (kısa devre) gibi davranır ve çıkış gerilimi \(u_2\) sıfıra çöker! Frekans yükseldikçe \(|Z_L| = 2\pi f L\) büyür, gerilimin neredeyse tamamı bobin üzerinde kalır (\(|H|\to 1\)). Bu yüzden seri \(R\) – çıkışta \(L\) devresi bir <span class="de-term" data-tr="Yüksek geçiren filtre: Düşük frekansları (ve DC'yi) zayıflatıp yüksek frekansları geçiren sistem.">Hochpass</span> (yüksek geçiren filtre) işlevi görür!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 (Ön Hazırlık): H(f), |H(f)|, φ(f) ve Boyutsuz F·T Çarpımı">
      <p>Gerilim bölücü kuralını (<em>Spannungsteilerregel</em>) direnç \(Z_R = R\) ve bobin \(Z_L = j2\pi fL\) için kuralım ve pay ile paydayı \(R\)’ye bölelim (\(T = L/R\)):</p>
      \[ H(f) = \frac{Z_L}{Z_R + Z_L} = \frac{j2\pi fL}{R + j2\pi fL} = \frac{j2\pi f \frac{L}{R}}{1 + j2\pi f \frac{L}{R}} = \frac{j2\pi fT}{1 + j2\pi fT} \]
      <p>Karmaşık bir bölümün genliği, payın genliği bölü paydanın genliğidir (\(|a+jb|=\sqrt{a^2+b^2}\)):</p>
      \[ |H(f)| = \frac{|j2\pi fT|}{|1 + j2\pi fT|} = \frac{|2\pi fT|}{\sqrt{1^2 + (2\pi fT)^2}} = \frac{2\pi fT}{\sqrt{1 + (2\pi fT)^2}} \quad (f > 0) \]
      <p>Faz açısını \(\varphi(f)\) iki eşdeğer yoldan sıfırdan bulalım. 1. Yol (paydayı eşlenik \(1 - j2\pi fT\) ile genişletme):</p>
      \[ H(f) = \frac{j2\pi fT\,(1 - j2\pi fT)}{(1 + j2\pi fT)(1 - j2\pi fT)} = \frac{j2\pi fT - j^2(2\pi fT)^2}{1 + (2\pi fT)^2} = \frac{(2\pi fT)^2 + j(2\pi fT)}{1 + (2\pi fT)^2} \]
      <p>Burada \(j^2 = -1\) olduğundan \(\Re\{H(f)\} = \frac{(2\pi fT)^2}{1+(2\pi fT)^2} > 0\) (I. kadran! Yani \(\pm\pi\) kadran düzeltmesine gerek yoktur). Bu durumda:</p>
      \[ \varphi(f) = \arctan\!\left(\frac{\Im\{H(f)\}}{\Re\{H(f)\}}\right) = \arctan\!\left(\frac{2\pi fT}{(2\pi fT)^2}\right) = \arctan\!\left(\frac{1}{2\pi fT}\right) \]
      <p>(2. Yol kontrolü: Bölümün açısı = payın açısı \(-\) paydanın açısı = \(90^\circ - \arctan(2\pi fT) = \arctan\bigl(\frac{1}{2\pi fT}\bigr)\) — özdeş!)</p>
      <p>Şimdi verilen SI değerleriyle boyutsuz \(F\cdot T\) çarpımını hesaplayalım:</p>
      \[ T = \frac{L}{R} = \frac{1\,\text{mH}}{1\,\text{k}\Omega} = \frac{10^{-3}\,\text{H}}{10^{3}\,\Omega} = 10^{-6}\,\text{s} = 1\,\mu\text{s} \]
      \[ F \cdot T = (100\,\text{kHz}) \cdot (1\,\mu\text{s}) = (100 \cdot 10^{3}\,\text{s}^{-1}) \cdot (10^{-6}\,\text{s}) = 10^{5} \cdot 10^{-6} = 0{,}1 \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce \(H(f)\)’yi standart boyutsuz \(2\pi fT\) biçimine getirdik ve \(F\cdot T = 0{,}1\) değerini çıkardık; böylece hem SI birim hatası riskini sıfırladık hem de \(F\) ve \(3F\) yerine koymayı tek satırlık aritmetiğe indirdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (a): f = F ve f = 3F İçin |H| ve φ Hesabı">
      <p><strong>1) Temel frekans \(f = F = 100\,\text{kHz}\) için:</strong></p>
      \[ 2\pi F T = 2\pi \cdot 0{,}1 = 0{,}2\pi \approx 0{,}62832 \]
      \[ (2\pi F T)^2 = (0{,}62832)^2 \approx 0{,}39478 \implies \sqrt{1 + 0{,}39478} = \sqrt{1{,}39478} \approx 1{,}18101 \]
      \[ |H(F)| = \frac{0{,}62832}{1{,}18101} \approx \mathbf{0{,}532} \]
      \[ \varphi(F) = \arctan\!\left(\frac{1}{0{,}62832}\right) = \arctan(1{,}59155) \approx 1{,}0097\,\text{rad} \approx \mathbf{57{,}85^\circ} \]
      <p><em>Dereceye çevirme adımı:</em> \(1{,}0097\,\text{rad} \cdot \frac{180^\circ}{\pi} \approx 57{,}85^\circ\).</p>
      <p><strong>2) Üçüncü harmonik \(f = 3F = 300\,\text{kHz}\) için</strong> (girişteki \(\cos(6\pi Ft) = \cos(2\pi \cdot (3F) \cdot t)\) teriminin frekansı \(3F\)’dir!):</p>
      \[ 2\pi (3F) T = 6\pi F T = 0{,}6\pi \approx 1{,}88496 \]
      \[ (6\pi F T)^2 = (1{,}88496)^2 \approx 3{,}55306 \implies \sqrt{1 + 3{,}55306} = \sqrt{4{,}55306} \approx 2{,}13379 \]
      \[ |H(3F)| = \frac{1{,}88496}{2{,}13379} \approx \mathbf{0{,}883} \]
      \[ \varphi(3F) = \arctan\!\left(\frac{1}{1{,}88496}\right) = \arctan(0{,}53052) \approx 0{,}4878\,\text{rad} \approx \mathbf{27{,}95^\circ} \]
      <p><strong>3) DC bileşeni (\(f = 0\,\text{Hz}\)) kontrolü:</strong> \(|H(0)| = \frac{0}{\sqrt{1+0}} = \mathbf{0}\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yüksek geçiren karakteri rakamlarla doğruladık: frekans \(F\)’den \(3F\)’ye çıkınca geçirgenlik \(0{,}532\)’den \(0{,}883\)’e yükseldi, faz öne geçmesi ise \(57{,}85^\circ\)’den \(27{,}95^\circ\)’ye düştü.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (b): Çıkış Gerilimi u₂(t) ve Zaman Kaymaları t₀, t₁">
      <p>LTI sistemlerde <span class="de-term" data-tr="Süperpozisyon ilkesi: Giriş sinyallerinin toplamına verilen çıkış, her bileşene tek tek verilen çıkışların toplamıdır.">Überlagerungsprinzip</span> (süperpozisyon) ve kosinüs yanıt kuralı (\(\hat{u}\cos(2\pi ft) \to \hat{u}|H(f)|\cos(2\pi ft + \varphi(f))\)) gereği 3 bileşeni ayrı ayrı geçirip topluyoruz:</p>
      \[ \begin{aligned} u_2(t) &= \underbrace{|H(0)|}_{=0}\cdot 1\,\text{V} + |H(F)|\cdot 1\,\text{V}\cdot\cos\bigl(2\pi F t + \varphi(F)\bigr) - |H(3F)|\cdot 0{,}3\,\text{V}\cdot\cos\bigl(6\pi F t + \varphi(3F)\bigr) \\ &= \underbrace{0{,}532\,\text{V}\cdot\cos\bigl(2\pi F t + 57{,}85^\circ\bigr)}_{= u_{21}(t)} - \underbrace{0{,}265\,\text{V}\cdot\cos\bigl(6\pi F t + 27{,}95^\circ\bigr)}_{= u_{22}(t)} \end{aligned} \]
      <p><em>Ara çarpım kontrolü:</em> \(0{,}883 \cdot 0{,}3\,\text{V} = 0{,}2649\,\text{V} \approx 0{,}265\,\text{V}\).</p>
      <p>Çizimi kolaylaştırmak için faz kaymasını zaman kaymasına çevirelim: \(2\pi f t + \varphi(f) = 2\pi f\bigl(t + \frac{\varphi(f)}{2\pi f}\bigr) = 2\pi f(t - t_i)\). Burada <strong>\(\varphi\) kesinlikle radyan cinsinden</strong> yazılmalıdır!</p>
      \[ t_0 = -\frac{\varphi(F)}{2\pi F} = -\frac{1{,}0097\,\text{rad}}{2\pi \cdot 10^5\,\text{s}^{-1}} \approx \mathbf{-1{,}61 \cdot 10^{-6}\,\text{s}} = -1{,}61\,\mu\text{s} \]
      \[ t_1 = -\frac{\varphi(3F)}{3 \cdot 2\pi F} = -\frac{0{,}4878\,\text{rad}}{6\pi \cdot 10^5\,\text{s}^{-1}} \approx \mathbf{-0{,}259 \cdot 10^{-6}\,\text{s}} = -0{,}259\,\mu\text{s} \]
      \[ \implies u_2(t) = |H(F)|\cdot 1\,\text{V}\cdot\cos\bigl(2\pi F(t - t_0)\bigr) - |H(3F)|\cdot 0{,}3\,\text{V}\cdot\cos\bigl(6\pi F(t - t_1)\bigr) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Negatif \(t_0 = -1{,}61\,\mu\text{s}\) değeri, \(u_{21}(t)\) kosinüsünün tepesinin \(t=0\)’dan \(1{,}61\,\mu\text{s}\) sola (erkene) kaydığını gösterir. Dikkat: \(t_0 \neq t_1\) olduğu için iki bileşen zamanda farklı miktarda kayar ve çıkış dalgasının <strong>şekli bozulur</strong> (<span class="de-term" data-tr="Faz bozulması: Farklı frekansların farklı faz gecikmesi/ilerlemesi yaşaması sonucu dalga şeklinin değişmesi.">Phasenverzerrung</span>)!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık (c): Çizim &amp; Yüksek Frekans Sınır Durumu (F ≫ 1/T)">
      <p>Giriş frekansı kesim frekansından çok büyük olursa (\(F \gg \frac{1}{T} = 1\,\text{MHz}\), yani \(2\pi F T \gg 1\)):</p>
      \[ |H(f)| = \frac{1}{\sqrt{1 + \frac{1}{(2\pi fT)^2}}} \xrightarrow{f \gg 1/T} \mathbf{1} \quad (\text{sabit!}), \qquad \varphi(f) = \arctan\!\left(\frac{1}{2\pi fT}\right) \xrightarrow{f \gg 1/T} \mathbf{0} \]
      <p>Ancak DC bileşeni hâlâ \(f=0\)’dadır, yani \(H(0) = 0\) değişmez! Dolayısıyla \(F \gg \frac{1}{T}\) durumunda (örneğin \(F = 1\,\text{MHz}\) veya daha üstü):</p>
      \[ u_2(t) \approx 1\,\text{V}\cos(2\pi Ft) - 0{,}3\,\text{V}\cos(6\pi Ft) = u_1(t) - 1\,\text{V} \]
      <p>Yani AC dalga şekli neredeyse hiç bozulmadan ve zayıflamadan geçer; filtre yalnızca \(1\,\text{V}\)’luk doğru akım (DC) kaymasını kesip sinyali sıfır eksenine ortalar!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bir yüksek geçiren filtrenin pratik görevini (AC kuplaj / DC bloklama) matematiksel sınır geçişiyle kanıtladık.</div>
    </div>
  </div>

  <!-- SVG: AUFGABE 3.1 -->
  <div class="diagram-box">
    <svg viewBox="0 0 760 275" width="760" height="275" aria-label="Aufgabe 3.1 RL-Hochpass giriş u1(t) ve çıkış u2(t) karşılaştırması F=100kHz ve F=1MHz">
      <defs>
        <marker id="u3-arr-a31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Sol Panel: F = 100 kHz -->
      <rect x="8" y="8" width="364" height="258" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="190" y="28" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">F = 100 kHz (F·T = 0,1 → Güçlü Zayıflama + Faz Bozulması)</text>
      <!-- u1(t) üst grafik -->
      <line x1="36" y1="120" x2="352" y2="120" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a31)" />
      <line x1="190" y1="130" x2="190" y2="42" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a31)" />
      <line x1="36" y1="86" x2="345" y2="86" stroke="var(--border)" stroke-dasharray="4,4" />
      <text x="184" y="89" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1 V (DC)</text>
      <text x="198" y="48" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">u₁(t) [V]</text>
      <text x="348" y="133" text-anchor="end" font-size="9.5" fill="var(--text-muted)">t/µs</text>
      <!-- u1(t) = 1 + cos(2πt/10) - 0.3 cos(6πt/10), t in [-10, 10], x = 190 + 14*t, y = 120 - 34*u -->
      <path d="M 50 96 C 64 58, 72 62, 85 92 C 98 118, 106 108, 120 110 C 134 112, 142 118, 155 92 C 168 62, 176 58, 190 96 C 204 58, 212 62, 225 92 C 238 118, 246 108, 260 110 C 274 112, 282 118, 295 92 C 308 62, 316 58, 330 96" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="50" y="133" text-anchor="middle" font-size="9" fill="var(--text-muted)">-10</text>
      <text x="120" y="133" text-anchor="middle" font-size="9" fill="var(--text-muted)">-5</text>
      <text x="260" y="133" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>
      <text x="330" y="133" text-anchor="middle" font-size="9" fill="var(--text-muted)">10</text>

      <!-- u2(t) alt grafik -->
      <line x1="36" y1="212" x2="352" y2="212" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a31)" />
      <line x1="190" y1="252" x2="190" y2="152" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a31)" />
      <text x="198" y="160" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">u₂(t) [V] (DC = 0!)</text>
      <text x="184" y="182" text-anchor="end" font-size="9" fill="var(--text-muted)">+0,7</text>
      <text x="184" y="246" text-anchor="end" font-size="9" fill="var(--text-muted)">-0,7</text>
      <!-- Shifted left (phase lead) & asymmetric due to t0 != t1 -->
      <path d="M 50 210 C 66 244, 78 250, 92 222 C 106 196, 118 202, 134 190 C 150 174, 162 164, 174 186 C 184 202, 190 210, 206 244 C 222 250, 232 222, 246 196 C 260 202, 274 190, 290 174 C 304 164, 316 186, 330 210" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <line x1="167" y1="168" x2="167" y2="212" stroke="var(--accent-amber)" stroke-dasharray="3,3" stroke-width="1.2" />
      <text x="164" y="224" text-anchor="end" font-size="9" font-weight="700" fill="var(--accent-amber)">t₀≈-1,6µs</text>

      <!-- Sağ Panel: F = 1 MHz (Sınır Durumu F >> 1/T) -->
      <rect x="388" y="8" width="364" height="258" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="570" y="28" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">F = 1 MHz (F ≫ 1/T → |H|→1, φ→0, Yalnız DC Kesilir)</text>
      <!-- u1(t) üst -->
      <line x1="416" y1="120" x2="732" y2="120" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a31)" />
      <line x1="570" y1="130" x2="570" y2="42" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a31)" />
      <line x1="416" y1="86" x2="725" y2="86" stroke="var(--border)" stroke-dasharray="4,4" />
      <text x="564" y="89" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1 V</text>
      <text x="578" y="48" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">u₁(t) [V]</text>
      <text x="728" y="133" text-anchor="end" font-size="9.5" fill="var(--text-muted)">t/µs</text>
      <path d="M 430 96 C 444 58, 452 62, 465 92 C 478 118, 486 108, 500 110 C 514 112, 522 118, 535 92 C 548 62, 556 58, 570 96 C 584 58, 592 62, 605 92 C 618 118, 626 108, 640 110 C 654 112, 662 118, 675 92 C 688 62, 696 58, 710 96" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="430" y="133" text-anchor="middle" font-size="9" fill="var(--text-muted)">-1</text>
      <text x="500" y="133" text-anchor="middle" font-size="9" fill="var(--text-muted)">-0,5</text>
      <text x="640" y="133" text-anchor="middle" font-size="9" fill="var(--text-muted)">0,5</text>
      <text x="710" y="133" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>

      <!-- u2(t) alt: same shape shifted down by 1V -->
      <line x1="416" y1="212" x2="732" y2="212" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a31)" />
      <line x1="570" y1="252" x2="570" y2="152" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a31)" />
      <text x="578" y="160" font-size="10.5" font-weight="700" fill="var(--accent-green)">u₂(t) ≈ u₁(t) − 1 V</text>
      <text x="564" y="182" text-anchor="end" font-size="9" fill="var(--text-muted)">+1</text>
      <text x="564" y="246" text-anchor="end" font-size="9" fill="var(--text-muted)">-1</text>
      <path d="M 430 188 C 444 156, 452 162, 465 194 C 478 238, 486 228, 500 232 C 514 236, 522 238, 535 194 C 548 162, 556 156, 570 188 C 584 156, 592 162, 605 194 C 618 238, 626 228, 640 232 C 654 236, 662 238, 675 194 C 688 162, 696 156, 710 188" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
    </svg>
    <div class="diagram-caption">Şekil 3.1: Düşük frekansta (F=100 kHz) genlikler farklı zayıflar ve t₀≠t₁ yüzünden dalga biçimi kayar; F≫1/T sınırında (sağda) yalnızca 1 V DC bileşeni elenir.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Birim Kontrolü (Plausibilitätsprüfung)</div>
    <p>1) \(|H(F)| = 0{,}532 &lt; |H(3F)| = 0{,}883 &lt; 1\): Pasif yüksek geçiren filtrede genlik asla \(1\)’i geçemez ve frekans arttıkça \(1\)’e yaklaşır. ✓<br />
    2) \(2\pi F T\) boyutsuzdur (\(\text{s}^{-1}\cdot\text{s} = 1\)); \(t_0 = -\varphi/(2\pi F)\) birimi \(\text{rad}/\text{s}^{-1} = \text{s}\) çıkar. ✓</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Klausur-Tipp: Derece–Radyan Tuzağı!</div>
    <p>\(t_0 = -\frac{\varphi(F)}{2\pi F}\) hesabında \(\varphi(F)\) yerine \(57{,}85^\circ\) yazarsan sonuç \(57{,}3\) kat yanlış çıkar! Zaman kayması hesabında faz daima <strong>radyan</strong> (\(\text{rad}\)) olarak girilmelidir (\(57{,}85^\circ = 1{,}0097\,\text{rad}\)).</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.2 ==================== -->
<article class="aufgabe-card" id="a3-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.2 — Gerçel &amp; Kompleks Sinyallerin Çift (s_g) ve Tek (s_u) Ayrıştırması</div>
    <span class="page-ref">Kitap S. 9 (PDF s. 15) • Çözüm S. 49 (PDF s. 55)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Ders notu (3.47)–(3.49) tanımına göre aşağıdaki sinyallerin çift bileşeni \(s_g(t)\) ve tek bileşeni \(s_u(t)\)’yi çiziniz:</p>
    <p><strong>a)</strong> \(s_1(t) = \operatorname{rect}\!\left(\dfrac{t}{T} - \dfrac{1}{2}\right)\), &emsp;
    <strong>b)</strong> \(s_2(t) = \operatorname{rect}\!\left(\dfrac{t}{T} - \dfrac{1}{4}\right)\), &emsp;
    <strong>c)</strong> \(s_3(t) = j \cdot \operatorname{rect}\!\left(\dfrac{t}{T} - \dfrac{1}{2}\right)\).</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Kompleks Sinyallerde Neden Eşlenik (\(s^*(-t)\)) Alınır?</div>
    <p>Gerçel bir sinyali ayna simetrik (çift, \(s_g(-t)=s_g(t)\)) ve orijin simetrik (tek, \(s_u(-t)=-s_u(t)\)) iki parçaya bölmek için \(s(t)\) ile onun zaman aynası \(s(-t)\)’yi toplar/çıkarırız. Ancak sinyal <strong>kompleks</strong> (\(s(t) \in \mathbb{C}\)) olduğunda, Fourier dönüşümünün \(\Re\{S(f)\}\) (gerçel kısım) ile \(j\Im\{S(f)\}\) (sanal kısım) eşleşmesinin bozulmaması için zaman aynalamasının yanına bir de <strong>kompleks eşlenik</strong> (\(*\), yani \(j \to -j\)) eklenir! Buna <span class="de-term" data-tr="Eşlenik çift (Hermityen) bileşen: s_g(-t) = s_g*(t) özelliğini sağlayan parça; gerçel kısmı çift, sanal kısmı geometrik olarak tek görünür!">konjugiert gerade</span> (\(s_g\)) ve <span class="de-term" data-tr="Eşlenik tek (Antihermityen) bileşen: s_u(-t) = -s_u*(t) özelliğini sağlayan parça; gerçel kısmı tek, sanal kısmı geometrik olarak çift görünür!">konjugiert ungerade</span> (\(s_u\)) denir:</p>
    \[ s_g(t) = \frac{1}{2}\bigl[s(t) + s^*(-t)\bigr], \qquad s_u(t) = \frac{1}{2}\bigl[s(t) - s^*(-t)\bigr] \]
    <p>Kontrol et: \(s_g(t) + s_u(t) = \frac{1}{2}s(t) + \frac{1}{2}s^*(-t) + \frac{1}{2}s(t) - \frac{1}{2}s^*(-t) = s(t)\) daima tutar!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): s₁(t) = rect(t/T − 1/2) (Gerçel, [0, T] Aralığında)">
      <p>Önce \(\operatorname{rect}(u) = 1 \iff -\frac{1}{2} \le u \le \frac{1}{2}\) eşitsizliğini \(u = \frac{t}{T} - \frac{1}{2}\) için çözelim:</p>
      \[ -\frac{1}{2} \le \frac{t}{T} - \frac{1}{2} \le \frac{1}{2} \xrightarrow{+\frac{1}{2}} 0 \le \frac{t}{T} \le 1 \xrightarrow{\cdot T} 0 \le t \le T \]
      <p>Sinyal gerçel olduğu için \(s_1^*(-t) = s_1(-t)\). Zaman aynası \(s_1(-t)\), \(0 \le -t \le T \iff -T \le t \le 0\) aralığında \(1\) değerini alır. İki aralık çakışmaz! Dolayısıyla:</p>
      \[ s_{1,g}(t) = \frac{1}{2}\bigl[s_1(t) + s_1(-t)\bigr] = \begin{cases} \frac{1}{2}, & -T \le t \le T \\ 0, & \text{diğer} \end{cases} = \frac{1}{2}\operatorname{rect}\!\left(\frac{t}{2T}\right) \]
      \[ s_{1,u}(t) = \frac{1}{2}\bigl[s_1(t) - s_1(-t)\bigr] = \begin{cases} -\frac{1}{2}, & -T \le t < 0 \\ +\frac{1}{2}, & 0 < t \le T \\ 0, & \text{diğer} \end{cases} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pozitif taraftaki \([0,T]\) darbesi ile negatif taraftaki aynası \([-T,0]\) sıfırda birleşir; toplamları \([-T,T]\) boyunca \(\frac{1}{2}\) yüksekliğinde tek parça dikdörtgen verir, farkları ise sol tarafta \(-\frac{1}{2}\), sağ tarafta \(+\frac{1}{2}\) olur.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): s₂(t) = rect(t/T − 1/4) (Çakışan Aralıklar!)">
      <p>Destek aralığını sıfırdan çözelim:</p>
      \[ -\frac{1}{2} \le \frac{t}{T} - \frac{1}{4} \le \frac{1}{2} \xrightarrow{+\frac{1}{4}} -\frac{1}{4} \le \frac{t}{T} \le \frac{3}{4} \implies -\frac{T}{4} \le t \le \frac{3T}{4} \]
      <p>Zaman aynası \(s_2(-t)\) ise \(-\frac{T}{4} \le -t \le \frac{3T}{4} \implies -\frac{3T}{4} \le t \le \frac{T}{4}\) aralığında \(1\)’dir! Dikkat: \(s_2(t)\) ile \(s_2(-t)\), <strong>\(\bigl[-\frac{T}{4}, +\frac{T}{4}\bigr]\)</strong> aralığında <strong>üst üste biner</strong>! 5 bölgeyi tek tek hesaplayalım:</p>
      <ul>
        <li>\(t &lt; -\frac{3T}{4}\) veya \(t &gt; \frac{3T}{4}\): \(s_2=0,\; s_2(-t)=0 \implies s_{2,g}=0,\; s_{2,u}=0\).</li>
        <li>\(-\frac{3T}{4} \le t &lt; -\frac{T}{4}\): \(s_2=0,\; s_2(-t)=1 \implies s_{2,g} = \frac{0+1}{2} = \mathbf{\frac{1}{2}},\quad s_{2,u} = \frac{0-1}{2} = \mathbf{-\frac{1}{2}}\).</li>
        <li>\(-\frac{T}{4} \le t \le \frac{T}{4}\) (çakışma bölgesi!): \(s_2=1,\; s_2(-t)=1 \implies s_{2,g} = \frac{1+1}{2} = \mathbf{1},\quad s_{2,u} = \frac{1-1}{2} = \mathbf{0}\)!</li>
        <li>\(\frac{T}{4} &lt; t \le \frac{3T}{4}\): \(s_2=1,\; s_2(-t)=0 \implies s_{2,g} = \frac{1+0}{2} = \mathbf{\frac{1}{2}},\quad s_{2,u} = \frac{1-0}{2} = \mathbf{+\frac{1}{2}}\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çakışma bölgesinde iki \(1\)’in ortalaması \(1\) (basamaklı piramit tepe!) verirken farkları \(1-1=0\) çıkar; bu yüzden \(s_{2,u}(t)\) ortada \(\bigl[-\frac{T}{4}, \frac{T}{4}\bigr]\) boşluğuna sahiptir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): Kompleks Sinyal s₃(t) = j·rect(t/T − 1/2) (EŞLENİK KRİTİK!)">
      <p>Burada \(s_3(t)\) saf sanal bir sinyaldir: \(0 \le t \le T\) için değeri \(+j\), diğer yerlerde \(0\)’dır.</p>
      <p><strong>1. Alt Adım — Önce zaman aynası \(s_3(-t)\), sonra kompleks eşlenik \(s_3^*(-t)\):</strong></p>
      \[ s_3(-t) = +j \cdot \operatorname{rect}\!\left(\frac{-t}{T} - \frac{1}{2}\right) = \begin{cases} +j, & -T \le t \le 0 \\ 0, & \text{diğer} \end{cases} \]
      <p>Şimdi eşlenik alıyoruz: \((+j)^* = -j\)! O hâlde:</p>
      \[ s_3^*(-t) = -j \cdot \operatorname{rect}\!\left(\frac{-t}{T} - \frac{1}{2}\right) = \begin{cases} -j, & -T \le t \le 0 \\ 0, & \text{diğer} \end{cases} \]
      <p><strong>2. Alt Adım — Genel formüllerde yerine koyma:</strong></p>
      \[ s_{3,g}(t) = \frac{1}{2}\bigl[s_3(t) + s_3^*(-t)\bigr] = \begin{cases} \frac{1}{2}(0 + (-j)) = \mathbf{-\frac{j}{2}}, & -T \le t < 0 \\ \frac{1}{2}(j + 0) = \mathbf{+\frac{j}{2}}, & 0 < t \le T \\ 0, & \text{diğer} \end{cases} \]
      \[ s_{3,u}(t) = \frac{1}{2}\bigl[s_3(t) - s_3^*(-t)\bigr] = \begin{cases} \frac{1}{2}(0 - (-j)) = \mathbf{+\frac{j}{2}}, & -T \le t < 0 \\ \frac{1}{2}(j - 0) = \mathbf{+\frac{j}{2}}, & 0 < t \le T \\ 0, & \text{diğer} \end{cases} \]
      <p><strong>3. Alt Adım — Neden \(s_{3,g}\) geometrik olarak tek görünüyor? Doğrulama:</strong></p>
      <p>\(s_{3,g}^*(-t)\) ifadesini test edelim: zamanı aynalayınca sol \(+j/2\), sağ \(-j/2\) olur; eşlenik alınca \(j \to -j\) döner ve sol tekrar \(-j/2\), sağ \(+j/2\) olur — yani \(s_{3,g}^*(-t) = s_{3,g}(t)\) sağlanır! Aynı şekilde \(-s_{3,u}^*(-t) = -(-j/2) = +j/2 = s_{3,u}(t)\) sağlanır! Ve toplamları: \([-T,0)\)’da \(-\frac{j}{2}+\frac{j}{2}=0\), \((0,T]\)’de \(+\frac{j}{2}+\frac{j}{2}=+j = s_3(t)\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Eşlenik (\(*\)) işareti saf sanal sinyalde \(s_g\) ile \(s_u\)’nun geometrik rollerini tam tersine çevirdi! Eğer eşleniği unutup sadece \(s_3(-t)\) kullansaydın, \(s_{3,g}\) ile \(s_{3,u}\) yer değiştirirdi ve sınavda tüm puanı kaybederdin.</div>
    </div>
  </div>

  <!-- SVG: AUFGABE 3.2 (a, b, c) -->
  <div class="diagram-box">
    <svg viewBox="0 0 780 390" width="780" height="390" aria-label="Aufgabe 3.2 a, b, c için s(t), sg(t) ve su(t) çizimleri">
      <defs>
        <marker id="u3-arr-a32" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- ROW A -->
      <text x="12" y="22" font-size="12" font-weight="800" fill="var(--rwth-blue)">a) s₁(t) = rect(t/T − ½)</text>
      <!-- a1: s1 -->
      <line x1="25" y1="88" x2="235" y2="88" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="125" y1="108" x2="125" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="45,88 125,88 125,44 185,44 185,88 225,88" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="132" y="38" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">s₁(t)</text>
      <text x="119" y="48" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="185" y="101" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">T</text>
      <!-- a2: s1,g -->
      <line x1="275" y1="88" x2="495" y2="88" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="385" y1="108" x2="385" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="295,88 325,88 325,66 445,66 445,88 485,88" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="392" y="38" font-size="10.5" font-weight="700" fill="var(--accent-green)">s₁,g(t)</text>
      <text x="379" y="64" text-anchor="end" font-size="9.5" fill="var(--text-muted)">½</text>
      <text x="325" y="101" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−T</text>
      <text x="445" y="101" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">T</text>
      <!-- a3: s1,u -->
      <line x1="535" y1="88" x2="755" y2="88" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="645" y1="118" x2="645" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="555,88 585,88 585,110 645,110 645,66 705,66 705,88 745,88" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" />
      <text x="652" y="38" font-size="10.5" font-weight="700" fill="var(--accent-amber)">s₁,u(t)</text>
      <text x="639" y="66" text-anchor="end" font-size="9.5" fill="var(--text-muted)">+½</text>
      <text x="639" y="114" text-anchor="end" font-size="9.5" fill="var(--text-muted)">−½</text>
      <text x="585" y="82" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−T</text>
      <text x="705" y="101" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">T</text>

      <line x1="12" y1="128" x2="768" y2="128" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- ROW B -->
      <text x="12" y="148" font-size="12" font-weight="800" fill="var(--rwth-blue)">b) s₂(t) = rect(t/T − ¼) (Çakışma: [−T/4, +T/4])</text>
      <!-- b1: s2 (-T/4..3T/4) with T=60px => 15px left, 45px right -->
      <line x1="25" y1="214" x2="235" y2="214" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="125" y1="234" x2="125" y2="156" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="45,214 110,214 110,170 170,170 170,214 225,214" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="132" y="164" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">s₂(t)</text>
      <text x="106" y="174" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="102" y="227" text-anchor="middle" font-size="9" fill="var(--text-muted)">−¼T</text>
      <text x="172" y="227" text-anchor="middle" font-size="9" fill="var(--text-muted)">¾T</text>
      <!-- b2: s2,g stepped pyramid: -3T/4 (-45px) to -T/4 (-15px) at 1/2, -15..+15 at 1, +15..+45 at 1/2 -->
      <line x1="275" y1="214" x2="495" y2="214" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="385" y1="234" x2="385" y2="156" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="295,214 340,214 340,192 370,192 370,170 400,170 400,192 430,192 430,214 485,214" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="404" y="164" font-size="10.5" font-weight="700" fill="var(--accent-green)">s₂,g(t)</text>
      <text x="366" y="174" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="336" y="195" text-anchor="end" font-size="9.5" fill="var(--text-muted)">½</text>
      <text x="338" y="227" text-anchor="middle" font-size="9" fill="var(--text-muted)">−¾T</text>
      <text x="432" y="227" text-anchor="middle" font-size="9" fill="var(--text-muted)">¾T</text>
      <!-- b3: s2,u: -45..-15 at -1/2, -15..+15 at 0, +15..+45 at +1/2 -->
      <line x1="535" y1="214" x2="755" y2="214" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="645" y1="244" x2="645" y2="156" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="555,214 600,214 600,236 630,236 630,214 660,214 660,192 690,192 690,214 745,214" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" />
      <text x="652" y="164" font-size="10.5" font-weight="700" fill="var(--accent-amber)">s₂,u(t)</text>
      <text x="655" y="190" text-anchor="end" font-size="9.5" fill="var(--text-muted)">+½</text>
      <text x="636" y="241" font-size="9.5" fill="var(--text-muted)">−½</text>
      <text x="598" y="207" text-anchor="middle" font-size="9" fill="var(--text-muted)">−¾T</text>
      <text x="692" y="227" text-anchor="middle" font-size="9" fill="var(--text-muted)">¾T</text>

      <line x1="12" y1="254" x2="768" y2="254" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- ROW C: COMPLEX! -->
      <text x="12" y="274" font-size="12" font-weight="800" fill="var(--accent-purple)">c) s₃(t) = j·rect(t/T − ½) — Eşlenik s₃*(−t) = −j (Roller Tersine Döner!)</text>
      <!-- c1: s3 -->
      <line x1="25" y1="342" x2="235" y2="342" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="125" y1="368" x2="125" y2="284" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="45,342 125,342 125,298 185,298 185,342 225,342" fill="none" stroke="var(--accent-purple)" stroke-width="2.5" />
      <text x="132" y="292" font-size="10.5" font-weight="700" fill="var(--accent-purple)">s₃(t) [Im]</text>
      <text x="118" y="302" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-purple)">+j</text>
      <text x="185" y="355" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">T</text>
      <!-- c2: s3,g = -j/2 on [-T,0], +j/2 on [0,T] -->
      <line x1="275" y1="342" x2="495" y2="342" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="385" y1="376" x2="385" y2="284" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="295,342 325,342 325,364 385,364 385,320 445,320 445,342 485,342" fill="none" stroke="var(--accent-cyan)" stroke-width="2.5" />
      <text x="392" y="292" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">s₃,g(t) (Hermityen Çift!)</text>
      <text x="379" y="320" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-cyan)">+j/2</text>
      <text x="392" y="370" font-size="10" font-weight="700" fill="var(--accent-cyan)">−j/2</text>
      <text x="325" y="335" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−T</text>
      <text x="445" y="355" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">T</text>
      <!-- c3: s3,u = +j/2 on [-T,T] -->
      <line x1="535" y1="342" x2="755" y2="342" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <line x1="645" y1="368" x2="645" y2="284" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a32)" />
      <polyline points="555,342 585,342 585,320 705,320 705,342 745,342" fill="none" stroke="var(--accent-red)" stroke-width="2.5" />
      <text x="652" y="292" font-size="10.5" font-weight="700" fill="var(--accent-red)">s₃,u(t) (Hermityen Tek!)</text>
      <text x="639" y="317" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-red)">+j/2</text>
      <text x="585" y="355" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−T</text>
      <text x="705" y="355" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">T</text>
    </svg>
    <div class="diagram-caption">Şekil 3.2: (a) çakışmasız gerçel darbe, (b) [−T/4, +T/4]’te çakışan gerçel darbe, (c) saf sanal darbede eşlenik s₃*(−t) nedeniyle s₃,g’nin şeklen tek, s₃,u’nun şeklen çift çıkması!</div>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK SORUSU 12 ==================== -->
<div class="practice-card" id="p3-12">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 12 (Soru Tipi 12 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p><strong>Bölüm A:</strong> Bir <strong>RC-Tiefpass</strong> (alçak geçiren filtre: seri \(R = 1\,\text{k}\Omega\), çıkışta paralel \(C = 1\,\mu\text{F}\), dolayısıyla \(T = RC = 1\,\text{ms}\) ve \(H(f) = \frac{1}{1+j2\pi fT}\)) girişine \(F = \frac{1}{2\pi T} \approx 159{,}15\,\text{Hz}\) temel frekanslı
  \[ u_1(t) = 2\,\text{V} + 4\,\text{V}\cos(2\pi F t) + 1\,\text{V}\cos(4\pi F t) \]
  gerilimi uygulanıyor. Çıkış gerilimi \(u_2(t)\)’yi (genlik ve fazlarla) bulunuz.<br />
  <strong>Bölüm B:</strong> Kompleks \(s(t) = (1 + j)\cdot\operatorname{rect}\!\left(\frac{t}{T} - \frac{1}{2}\right)\) sinyalini eşlenik genel tanıma göre \(s_g(t)\) ve \(s_u(t)\) bileşenlerine ayırınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Bölüm A’da 3 frekansı ayır: \(f_0 = 0\) (DC), \(f_1 = F\) ve \(f_2 = 2F\) (çünkü \(4\pi Ft = 2\pi(2F)t\)). Dikkat: Alçak geçiren filtre DC’yi <strong>geçirir</strong> (\(H(0)=1\))! Bölüm B’de önce \(s(-t)\)’yi yaz, sonra \((1+j)^* = 1 - j\) eşleniğini al.</div>
  <div class="hint-panel" data-hint-panel="2">RC alçak geçirende \(|H(f)| = \frac{1}{\sqrt{1+(2\pi fT)^2}}\) ve \(\varphi(f) = -\arctan(2\pi fT)\) (negatif faz = gecikme!). Verilen \(F = \frac{1}{2\pi T}\) sayesinde \(2\pi F T = 1\) ve \(2\pi(2F)T = 2\) sadeleşir. Bölüm B’de \(s_g(t)=\frac{1}{2}[s(t)+s^*(-t)]\) ve \(s_u(t)=\frac{1}{2}[s(t)-s^*(-t)]\).</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: \(|H(F)| = \frac{1}{\sqrt{2}} \approx 0{,}707\), \(\varphi(F) = -45^\circ\); \(|H(2F)| = \frac{1}{\sqrt{5}} \approx 0{,}447\), \(\varphi(2F) \approx -63{,}43^\circ\). Bölüm B’de \([-T,0)\) aralığında \(s_g(t) = \frac{1-j}{2}\) çıkmalıdır!</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <p>1) \(2\pi F T = 2\pi \cdot \frac{1}{2\pi T}\cdot T = 1\) ve \(2\pi(2F)T = 2\).</p>
      <p>2) Üç frekans için \(H(f) = \frac{1}{1+j2\pi fT}\):</p>
      <ul>
        <li>\(f = 0\) (DC): \(H(0) = \frac{1}{1+0} = 1 \implies |H(0)| = 1,\; \varphi(0) = 0^\circ\).</li>
        <li>\(f = F\): \(|H(F)| = \frac{1}{\sqrt{1+1^2}} = \frac{1}{\sqrt{2}}\), \(\varphi(F) = -\arctan(1) = -45^\circ = -\frac{\pi}{4}\).</li>
        <li>\(f = 2F\): \(|H(2F)| = \frac{1}{\sqrt{1+2^2}} = \frac{1}{\sqrt{5}}\), \(\varphi(2F) = -\arctan(2) \approx -63{,}43^\circ \approx -1{,}107\,\text{rad}\).</li>
      </ul>
      <p>3) Süperpozisyon ile çıkış gerilimi:</p>
      \[ u_2(t) = 2\,\text{V} + \frac{4}{\sqrt{2}}\,\text{V}\cos(2\pi Ft - 45^\circ) + \frac{1}{\sqrt{5}}\,\text{V}\cos(4\pi Ft - 63{,}43^\circ) \approx 2\,\text{V} + 2{,}828\,\text{V}\cos(2\pi Ft - 45^\circ) + 0{,}447\,\text{V}\cos(4\pi Ft - 63{,}43^\circ) \]
      <p><strong>Bölüm B Çözümü:</strong></p>
      <p>\(s(t) = 1 + j\) yalnızca \(0 \le t \le T\)’de sıfırdan farklıdır. Eşlenik ayna \(s^*(-t) = (1+j)^* = 1 - j\) yalnızca \(-T \le t \le 0\)’da sıfırdan farklıdır:</p>
      \[ s_g(t) = \frac{1}{2}\bigl[s(t) + s^*(-t)\bigr] = \begin{cases} \frac{1-j}{2}, & -T \le t < 0 \\ \frac{1+j}{2}, & 0 < t \le T \\ 0, & \text{diğer} \end{cases} \qquad s_u(t) = \frac{1}{2}\bigl[s(t) - s^*(-t)\bigr] = \begin{cases} \frac{-1+j}{2}, & -T \le t < 0 \\ \frac{1+j}{2}, & 0 < t \le T \\ 0, & \text{diğer} \end{cases} \]
      <p><em>Sağlama:</em> \(s_g\)’nin gerçel kısmı \(\frac{1}{2}\) (çift!), sanal kısmı \(\mp \frac{j}{2}\) (tek!). Toplamları \([-T,0)\)’da \(0\), \((0,T]\)’de \(1+j = s(t)\). ✓</p>
    </div>
  </details>
</div>

<!-- ==========================================================================
     SORU TİPİ 13 (ST 13): FOURIER SERİSİ (FR), SİMETRİ İSPATLARI & KAYDIRMA
     Aufgabe 3.3, 3.4, 3.5, 3.6, 3.7
     ========================================================================== -->
<div class="rezept-box" id="st-13">
  <div class="rezept-title">🧪 SORU TİPİ 13 (Aufgabe 3.3–3.7) — Fourier Serisi (FR), Simetri İspatları &amp; Zaman Kaydırması Tarifi (Rezept)</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> Periyodik bir dalga şekli (dikdörtgen, testere dişi, üçgen) verilip <em>“reelle Fourier-Reihe”</em>, <em>“Beweisen Sie, dass Imaginärteile / Realteile / gerade Koeffizienten verschwinden”</em> veya <em>“um \(T/2\) bzw. \(T/4\) verschobene Funktion + Verschiebesatz”</em> isteniyorsa!</p>
  <ol>
    <li><strong>Önce Simetri Taraması Yap (Bedava Kontrol!):</strong>
      <ul>
        <li><span class="de-term" data-tr="Çift gerçel fonksiyon: s_p(-t) = s_p(t) (y eksenine göre ayna simetrik).">Gerade reelle Funktion</span> \(s_p(-t) = s_p(t) \implies \Im\{S_p(k)\} = b_k = 0\) (katsayılar saf <strong>gerçel</strong>).</li>
        <li><span class="de-term" data-tr="Tek gerçel fonksiyon: s_p(-t) = -s_p(t) (orijine göre nokta simetrik).">Ungerade reelle Funktion</span> \(s_p(-t) = -s_p(t) \implies \Re\{S_p(k)\} = a_k = 0\) (katsayılar saf <strong>sanal</strong>, \(S_p(0)=0\)).</li>
        <li><span class="de-term" data-tr="Tam (yarım dalga) simetrik fonksiyon: Yarım periyot kaydırıldığında işaret değiştiren sinyal, s_p(t + T/2) = -s_p(t).">Vollständig symmetrische Funktion</span> \(s_p(t + \frac{T}{2}) = -s_p(t) \implies S_p(2n) = 0\) (tüm <strong>çift</strong> harmonikler ve \(S_p(0)\) sıfır!).</li>
        <li><strong>Gizli Simetri İpucu (Aufgabe 3.6!):</strong> \(s_p(t)\) tek başına tam simetrik görünmese bile DC bileşenini çıkarıp \(f_p(t) = s_p(t) - S_p(0)\) bak! Eğer \(f_p(t + T/2) = -f_p(t)\) ise \(k \neq 0\) için tüm çift harmonikler \(S_p(2n) = 0\) olur!</li>
      </ul>
    </li>
    <li><strong>Önce \(S_p(0)\) (DC) Hesapla:</strong> \(S_p(0) = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t)\,dt\) (periyot boyunca net alan bölü \(T\)).</li>
    <li><strong>Sonra \(k \neq 0\) İçin \(S_p(k)\) İntegralini Al:</strong> \(S_p(k) = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t)e^{-j2\pi kFt}\,dt\) (doğrusal rampalarda kısmi integrasyon \(\int u v' = [uv] - \int u'v\) uygula ve \(F\cdot T = 1 \implies e^{\pm j\pi k} = (-1)^k = \cos(\pi k)\) özdeşliğini kullan!).</li>
    <li><strong>Zaman Kaydırmasında (<span class="de-term" data-tr="Zaman kaydırma teoremi: Sinyali t₀ kadar sağa kaydırmak spektrumu e^(-j2πkFt₀) faz çarpanıyla çarpar; genlik |S_p(k)| değişmez.">Verschiebesatz</span>) İntegral Alma:</strong>
      \[ s_p(t - t_0) \quad \longleftrightarrow \quad S_p(k)\cdot e^{-j2\pi k F t_0} \]
      Genlik \(|S_p(k)|\) <strong>değişmez</strong>; yalnız faz \(\varphi(k)\) değişir!</li>
  </ol>
</div>

<!-- ==================== AUFGABE 3.3 ==================== -->
<article class="aufgabe-card" id="a3-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.3 — Periyodik Dikdörtgen Darbe Dizisi &amp; Çift Fonksiyon Simetri İspatı</div>
    <span class="page-ref">Kitap S. 9 (PDF s. 15) • Çözüm S. 49 (PDF s. 55)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(T\) periyotlu, her periyotta \(-\frac{T_b}{2} \le t \le \frac{T_b}{2}\) aralığında \(1\) değerini alan (diğer yerlerde \(0\)) simetrik dikdörtgen darbe dizisi \(s_p(t)\), reel Fourier serisi
    \[ s_p(t) = S_p(0) + 2\sum_{k=1}^{\infty}\bigl[\Re\{S_p(k)\}\cos(2\pi kFt) - \Im\{S_p(k)\}\sin(2\pi kFt)\bigr] \]
    ile tanımlansın. 1) \(S_p(k)\), \(a_k\), \(b_k\) katsayılarını bulunuz. 2) Gerçel çift fonksiyonlarda (\(s_p(-t) = s_p(t)\)) Fourier serisinin sanal kısımlarının (\(\Im\{S_p(k)\} = b_k\)) genel olarak sıfır olduğunu ispatlayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: DC Bileşeni S_p(0) (Gleichanteil)">
      <p>Temel frekans \(F = \frac{1}{T}\) olsun. \(k = 0\) için \(e^{-j2\pi \cdot 0 \cdot Ft} = e^0 = 1\) olduğundan:</p>
      \[ S_p(0) = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t)\,dt = \frac{1}{T}\int_{-T_b/2}^{T_b/2} 1\,dt = \frac{1}{T}\Bigl[t\Bigr]_{-T_b/2}^{T_b/2} = \frac{1}{T}\left(\frac{T_b}{2} - \left(-\frac{T_b}{2}\right)\right) = \mathbf{\frac{T_b}{T}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bir periyotluk dikdörtgenin alanı taban \(\times\) yükseklik \(= T_b \cdot 1 = T_b\)’dir. Periyoda bölünce <span class="de-term" data-tr="Görev oranı (Duty Cycle): Darbe süresinin T_b toplam periyot T'ye oranı.">Tastverhältnis</span> \(\frac{T_b}{T}\) doğrudan ortalama değeri verir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: k ≠ 0 İçin S_p(k) İntegrali ve si(·) Biçimine Dönüşüm">
      <p>Analiz integralinde \(s_p(t) = 1\) yalnızca \(\bigl[-\frac{T_b}{2}, \frac{T_b}{2}\bigr]\) üzerinde sıfırdan farklıdır:</p>
      \[ \begin{aligned} S_p(k) &= \frac{1}{T}\int_{-T_b/2}^{T_b/2} 1 \cdot e^{-j2\pi kFt}\,dt = \frac{1}{T}\left[\frac{e^{-j2\pi kFt}}{-j2\pi kF}\right]_{-T_b/2}^{T_b/2} \\ &= \frac{1}{-j2\pi kFT}\Bigl(e^{-j2\pi kF\frac{T_b}{2}} - e^{+j2\pi kF\frac{T_b}{2}}\Bigr) \end{aligned} \]
      <p>Pay ve paydayı \((-1)\) ile çarpıp çıkarma sırasını çevirelim (amaç Euler sinüs formülü \(e^{jx}-e^{-jx}=2j\sin(x)\) elde etmek) ve \(F \cdot T = 1\) kullanalım:</p>
      \[ S_p(k) = \frac{1}{j2\pi kFT}\Bigl(e^{+j\pi kF T_b} - e^{-j\pi kF T_b}\Bigr) = \frac{2j\sin\bigl(2\pi kF\frac{T_b}{2}\bigr)}{j2\pi kFT} = \frac{\sin\bigl(\pi k\frac{T_b}{T}\bigr)}{\pi k} \]
      <p>Şimdi pay ve paydayı \(\frac{T_b}{T}\) ile çarpıp \(\operatorname{si}(x)=\frac{\sin x}{x}\) standart kalıbına sokuyoruz:</p>
      \[ S_p(k) = \frac{T_b}{T}\cdot\frac{\sin\bigl(\pi k\frac{T_b}{T}\bigr)}{\pi k\frac{T_b}{T}} = \mathbf{\frac{T_b}{T}\operatorname{si}\!\left(\pi k\frac{T_b}{T}\right)} \]
      <p>Sonuç tüm \(k \in \mathbb{Z}\) için saf <strong>gerçeldir</strong>! Dolayısıyla \(a_k = \Re\{S_p(k)\} = \frac{T_b}{T}\operatorname{si}\bigl(\pi k\frac{T_b}{T}\bigr)\) ve \(b_k = \Im\{S_p(k)\} = \mathbf{0}\). Reel Fourier serisi:</p>
      \[ s_p(t) = \frac{T_b}{T} + 2\sum_{k=1}^{\infty}\frac{T_b}{T}\operatorname{si}\!\left(\pi k\frac{T_b}{T}\right)\cos(2\pi kFt) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{e^{jx}-e^{-jx}}{2j}=\sin(x)\) özdeşliği karmaşık \(j\)’yi tamamen yok etti; böylece sinyalin çift simetrisi kendini \(b_k=0\) olarak gösterdi.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (Genel İspat): Her Gerçel Çift s_p(-t) = s_p(t) İçin Im{S_p(k)} = b_k = 0">
      <p>Euler formülü \(e^{-j2\pi kFt} = \cos(2\pi kFt) - j\sin(2\pi kFt)\) ile \(S_p(k)\)’yı gerçel ve sanal kısma ayıralım (\(s_p(t) \in \mathbb{R}\) olduğu için ayırma geçerlidir!):</p>
      \[ S_p(k) = \underbrace{\frac{1}{T}\int_{-T/2}^{T/2} s_p(t)\cos(2\pi kFt)\,dt}_{= a_k = \Re\{S_p(k)\}} + j\underbrace{\left(-\frac{1}{T}\int_{-T/2}^{T/2} s_p(t)\sin(2\pi kFt)\,dt\right)}_{= b_k = \Im\{S_p(k)\}} \]
      <p>Şimdi \(b_k\) integralini \([-T/2, 0]\) ve \([0, T/2]\) olarak ikiye bölelim:</p>
      \[ \int_{-T/2}^{T/2} s_p(t)\sin(2\pi kFt)\,dt = \int_{-T/2}^{0} s_p(t)\sin(2\pi kFt)\,dt + \int_{0}^{T/2} s_p(t)\sin(2\pi kFt)\,dt \]
      <p>Birinci integralde <strong>\(u = -t\)</strong> değişken değiştirmesi yapalım (\(\implies t = -u,\; dt = -du\); alt sınır \(t=-T/2 \to u=+T/2\), üst sınır \(t=0 \to u=0\)):</p>
      \[ \int_{-T/2}^{0} s_p(t)\sin(2\pi kFt)\,dt = \int_{T/2}^{0} s_p(-u)\sin(-2\pi kFu)\,(-du) \]
      <p>İntegral sınırlarını ters çevirmek bir eksi işareti çıkarır (\(\int_{T/2}^{0}(\cdots)(-du) = +\int_{0}^{T/2}(\cdots)\,du\)). Şimdi iki bilgiyi kullanıyoruz: (1) varsayım gereği \(s_p(-u) = s_p(u)\) (çift), (2) sinüs tek fonksiyondur, yani \(\sin(-2\pi kFu) = -\sin(2\pi kFu)\):</p>
      \[ = \int_{0}^{T/2} s_p(u)\cdot\bigl(-\sin(2\pi kFu)\bigr)\,du = -\int_{0}^{T/2} s_p(u)\sin(2\pi kFu)\,du \]
      <p>Bu sonucu ikinci integrale eklediğimizde (kuklalar \(u\) ve \(t\) aynı integraldir) iki terim birebir birbirini götürür:</p>
      \[ b_k = -\frac{1}{T}\left(-\int_{0}^{T/2} s_p(t)\sin(2\pi kFt)\,dt + \int_{0}^{T/2} s_p(t)\sin(2\pi kFt)\,dt\right) = \mathbf{0} \quad \forall k \in \mathbb{Z} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece “çift çarpı tek = tek” deyip geçmek yerine \(u=-t\) ikamesiyle tam ve kusursuz bir sınav ispatı kurduk; RWTH sınavlarında bu 3 satırlık ikame tam puanı garanti eder!</div>
    </div>
  </div>

  <!-- SVG: AUFGABE 3.3 -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 165" width="740" height="165" aria-label="Aufgabe 3.3 periyodik dikdörtgen darbe dizisi ve gerçel si spektrumu">
      <defs>
        <marker id="u3-arr-a33" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Sol: Zaman s_p(t) -->
      <text x="180" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Zaman Alanı: Çift Periyodik s_p(t)</text>
      <line x1="20" y1="126" x2="345" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a33)" />
      <line x1="180" y1="142" x2="180" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a33)" />
      <!-- pulses at -T (-110px), 0, +T (+110px), width Tb=44px -->
      <polyline points="35,126 48,126 48,66 92,66 92,126 158,126 158,66 202,66 202,126 268,126 268,66 312,66 312,126 330,126" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="70" y="142" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−T</text>
      <text x="155" y="142" text-anchor="middle" font-size="9" fill="var(--text-muted)">−T_b/2</text>
      <text x="206" y="142" text-anchor="middle" font-size="9" fill="var(--text-muted)">+T_b/2</text>
      <text x="290" y="142" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+T</text>
      <text x="174" y="62" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="342" y="139" text-anchor="end" font-size="10" fill="var(--text-muted)">t</text>

      <!-- Sağ: Ayrık Spektrum S_p(k) -->
      <text x="555" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">Spektrum: S_p(k) = (T_b/T)·si(πk T_b/T) ∈ ℝ</text>
      <line x1="395" y1="126" x2="725" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a33)" />
      <line x1="555" y1="146" x2="555" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a33)" />
      <!-- si envelope (dashed) for Tb/T = 1/3 -->
      <path d="M 415 126 Q 435 138, 455 134 Q 475 126, 495 90 Q 525 46, 555 46 Q 585 46, 615 90 Q 635 126, 655 134 Q 675 138, 695 126" fill="none" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="4,3" />
      <!-- discrete stems at k = -4..4 (step 30px) -->
      <line x1="555" y1="126" x2="555" y2="46" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="555" cy="46" r="3.2" fill="var(--accent-green)" />
      <line x1="525" y1="126" x2="525" y2="60" stroke="var(--accent-green)" stroke-width="2.2" /><circle cx="525" cy="60" r="3" fill="var(--accent-green)" />
      <line x1="585" y1="126" x2="585" y2="60" stroke="var(--accent-green)" stroke-width="2.2" /><circle cx="585" cy="60" r="3" fill="var(--accent-green)" />
      <line x1="495" y1="126" x2="495" y2="93" stroke="var(--accent-green)" stroke-width="2.2" /><circle cx="495" cy="93" r="3" fill="var(--accent-green)" />
      <line x1="615" y1="126" x2="615" y2="93" stroke="var(--accent-green)" stroke-width="2.2" /><circle cx="615" cy="93" r="3" fill="var(--accent-green)" />
      <circle cx="465" cy="126" r="2.8" fill="var(--accent-green)" />
      <circle cx="645" cy="126" r="2.8" fill="var(--accent-green)" />
      <line x1="435" y1="126" x2="435" y2="136" stroke="var(--accent-green)" stroke-width="2" /><circle cx="435" cy="136" r="2.8" fill="var(--accent-green)" />
      <line x1="675" y1="126" x2="675" y2="136" stroke="var(--accent-green)" stroke-width="2" /><circle cx="675" cy="136" r="2.8" fill="var(--accent-green)" />
      <text x="562" y="45" font-size="9.5" font-weight="700" fill="var(--accent-green)">T_b/T</text>
      <text x="585" y="141" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="615" y="141" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="645" y="141" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="720" y="139" text-anchor="end" font-size="10" fill="var(--text-muted)">k</text>
    </svg>
    <div class="diagram-caption">Şekil 3.3: Simetrik dikdörtgen darbe dizisi çift olduğundan S_p(k) gerçel ve çifttir (Im = 0).</div>
  </div>
</article>

<!-- ==================== AUFGABE 3.4 ==================== -->
<article class="aufgabe-card" id="a3-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.4 — Periyodik Testere Dişi (Sägezahn) &amp; Tek Fonksiyon Simetri İspatı</div>
    <span class="page-ref">Kitap S. 10 (PDF s. 16) • Çözüm S. 49 (PDF s. 55)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(T\) periyotlu, \(t=0\)’da \(0\)’dan geçip \(t=\frac{T}{2}\)’de \(+1\)’e yükselen, ardından \(-1\)’e sıçrayıp \(t=T\)’de tekrar \(0\)’a çıkan <span class="de-term" data-tr="Testere dişi fonksiyonu: Doğrusal rampalar ve ani düşey sıçramalardan oluşan periyodik sinyal.">Sägezahnfunktion</span> \(s_p(t)\)’yi reel Fourier serisiyle ifade ediniz. Ardından her gerçel tek fonksiyonda (\(s_p(-t) = -s_p(t)\)) Fourier serisinin gerçel kısımlarının (\(\Re\{S_p(k)\} = a_k\)) genel olarak sıfır olduğunu ispatlayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: Temel Periyot Denklemi ve DC Bileşeni S_p(0)">
      <p>Periyodiklik gereği \(\bigl(\frac{T}{2}, T\bigr)\) parçasını \(T\) kadar sola kaydırırsak \(\bigl(-\frac{T}{2}, 0\bigr)\) aralığında \(-1\)’den \(0\)’a aynı eğimle çıkar! Böylece simetrik temel periyot \(-\frac{T}{2} &lt; t &lt; \frac{T}{2}\) üzerinde <strong>tek bir doğru denklemi</strong> elde ederiz:</p>
      \[ s_p(t) = \frac{t}{T/2} = \frac{2}{T}\,t \qquad \left(-\frac{T}{2} < t < \frac{T}{2}\right) \]
      <p>Kontrol: \(t = -\frac{T}{2} \implies -1\); \(t = 0 \implies 0\); \(t = +\frac{T}{2} \implies +1\). ✓</p>
      <p>DC bileşeni (\(k=0\)):</p>
      \[ S_p(0) = \frac{1}{T}\int_{-T/2}^{T/2} \frac{2}{T}\,t\,dt = \frac{2}{T^2}\left[\frac{t^2}{2}\right]_{-T/2}^{T/2} = \frac{1}{T^2}\left(\frac{T^2}{4} - \frac{T^2}{4}\right) = \mathbf{0} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegral aralığını \([0,T]\) yerine simetrik \([-T/2, T/2]\) seçerek iki parçalı integrali tek parçaya indirdik! Periyodik sinyalde herhangi bir \(T\) uzunluklu aralık aynı \(S_p(k)\)’yı verir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: k ≠ 0 İçin Kısmi İntegrasyonla (Partielle Integration) S_p(k)">
      <p>İntegrali yazalım (\(\alpha = j2\pi kF = \frac{j2\pi k}{T}\) kısaltmasını kullanalım; böylece \(\alpha \frac{T}{2} = j\pi k\) ve \(e^{\pm j\pi k} = \cos(\pi k) = (-1)^k\) olur):</p>
      \[ S_p(k) = \frac{1}{T}\int_{-T/2}^{T/2} \frac{t}{T/2}\,e^{-\alpha t}\,dt = \frac{2}{T^2}\int_{-T/2}^{T/2} \underbrace{t}_{u(t)}\cdot\underbrace{e^{-\alpha t}}_{v'(t)}\,dt \]
      <p>Kısmi integrasyon kuralı \(\int u\,v'\,dt = [u\,v] - \int u'\,v\,dt\) için parçaları seçelim:</p>
      \[ u(t) = t \implies u'(t) = 1, \qquad v'(t) = e^{-\alpha t} \implies v(t) = \frac{e^{-\alpha t}}{-\alpha} \]
      <p>Yerine koyup sınırları adım adım açalım:</p>
      \[ \begin{aligned} \int_{-T/2}^{T/2} t\,e^{-\alpha t}\,dt &= \left[-\frac{t}{\alpha}e^{-\alpha t}\right]_{-T/2}^{T/2} - \int_{-T/2}^{T/2} 1 \cdot \left(-\frac{e^{-\alpha t}}{\alpha}\right)\,dt \\ &= -\frac{1}{\alpha}\left(\frac{T}{2}e^{-j\pi k} - \left(-\frac{T}{2}\right)e^{+j\pi k}\right) + \frac{1}{\alpha}\left[\frac{e^{-\alpha t}}{-\alpha}\right]_{-T/2}^{T/2} \end{aligned} \]
      <p>Şimdi \(e^{-j\pi k} = e^{+j\pi k} = (-1)^k = \cos(\pi k)\) değerlerini yerleştirelim:</p>
      <ul>
        <li>1. Terim (sınır terimi): \(-\frac{1}{\alpha}\bigl(\frac{T}{2}\cos(\pi k) + \frac{T}{2}\cos(\pi k)\bigr) = -\frac{T\cos(\pi k)}{\alpha}\).</li>
        <li>2. Terim (kalan integral): \(-\frac{1}{\alpha^2}\bigl(e^{-j\pi k} - e^{+j\pi k}\bigr) = -\frac{1}{\alpha^2}\bigl((-1)^k - (-1)^k\bigr) = \mathbf{0}\)!</li>
      </ul>
      <p>Şimdi dıştaki \(\frac{2}{T^2}\) çarpanını geri ekleyip \(\alpha = \frac{j2\pi k}{T}\) yerine koyalım ve \(-\frac{1}{j} = +j\) (pay ve paydayı \(j\) ile çarp: \(\frac{-j}{j^2} = \frac{-j}{-1} = +j\)) kuralını uygulayalım:</p>
      \[ S_p(k) = \frac{2}{T^2}\cdot\left(-\frac{T\cos(\pi k)}{j2\pi k / T}\right) = \frac{2}{T^2}\cdot\left(-\frac{T^2\cos(\pi k)}{j2\pi k}\right) = -\frac{\cos(\pi k)}{j\pi k} = \mathbf{j\frac{\cos(\pi k)}{\pi k} = j\frac{(-1)^k}{\pi k} = j b_k} \]
      <p>Buradan \(a_k = \Re\{S_p(k)\} = \mathbf{0}\) ve \(b_k = \Im\{S_p(k)\} = \mathbf{\frac{(-1)^k}{\pi k}}\). Reel Fourier serisinde sinüsün önündeki <strong>eksi işareti</strong> \(-b_k = -\frac{(-1)^k}{\pi k} = \frac{(-1)^{k+1}}{\pi k}\) yapar:</p>
      \[ s_p(t) = 2\sum_{k=1}^{\infty}\bigl[-b_k\sin(2\pi kFt)\bigr] = \frac{2}{\pi}\sum_{k=1}^{\infty}\frac{(-1)^{k+1}}{k}\sin(2\pi kFt) = \frac{2}{\pi}\left(\sin(2\pi Ft) - \frac{\sin(4\pi Ft)}{2} + \frac{\sin(6\pi Ft)}{3} - \cdots\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her işareti özellikle \(-\frac{1}{j} = +j\) ve \(-b_k\) geçişini satır satır açtık. Sağlama: \(t = \frac{T}{4}\) noktasında \(s_p(\frac{T}{4}) = \frac{1}{2}\); seri ise \(\frac{2}{\pi}(1 - 0 - \frac{1}{3} + 0 + \frac{1}{5} - \cdots) = \frac{2}{\pi}\cdot\frac{\pi}{4} = \frac{1}{2}\) verir! ✓</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (Genel İspat): Her Gerçel Tek s_p(-t) = -s_p(t) İçin Re{S_p(k)} = a_k = 0">
      <p>Gerçel sinyalin \(a_k = \Re\{S_p(k)\}\) integralini \([-T/2, 0]\) ve \([0, T/2]\) olarak ikiye ayıralım:</p>
      \[ a_k = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t)\cos(2\pi kFt)\,dt = \frac{1}{T}\int_{-T/2}^{0} s_p(t)\cos(2\pi kFt)\,dt + \frac{1}{T}\int_{0}^{T/2} s_p(t)\cos(2\pi kFt)\,dt \]
      <p>Birinci integralde <strong>\(u = -t\)</strong> ikamesi (\(t=-u,\; dt=-du\)) yapıp sınırları çevirelim ve (1) \(s_p(-u) = -s_p(u)\) (tek), (2) \(\cos(-2\pi kFu) = +\cos(2\pi kFu)\) (çift) özelliklerini uygulayalım:</p>
      \[ \int_{-T/2}^{0} s_p(t)\cos(2\pi kFt)\,dt = \int_{T/2}^{0} s_p(-u)\cos(-2\pi kFu)\,(-du) = \int_{0}^{T/2} \bigl(-s_p(u)\bigr)\cos(2\pi kFu)\,du = -\int_{0}^{T/2} s_p(u)\cos(2\pi kFu)\,du \]
      <p>İkinci integralle toplandığında iki yarı birbirini tam sıfırlar:</p>
      \[ a_k = \frac{1}{T}\left(-\int_{0}^{T/2} s_p(t)\cos(2\pi kFt)\,dt + \int_{0}^{T/2} s_p(t)\cos(2\pi kFt)\,dt\right) = \mathbf{0} \quad \forall k \in \mathbb{Z} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek \(\times\) çift \(=\) tek olduğu için \(a_k\) (ve \(k=0\)’da \(S_p(0)\)) daima sıfır çıkar; yani gerçel tek bir periyodik sinyal <strong>yalnız sinüslerden</strong> oluşur!</div>
    </div>
  </div>
</article>

<!-- ==================== AUFGABE 3.5 ==================== -->
<article class="aufgabe-card" id="a3-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.5 — Tam Simetrik (Vollständig Symmetrisch) Sinyal &amp; Çift Harmoniklerin Sıfırlanması İspatı</div>
    <span class="page-ref">Kitap S. 10 (PDF s. 16) • Çözüm S. 50 (PDF s. 56)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aşağıda gösterilen \(T\) periyotlu \(s_p(t)\) sinyalini reel Fourier serisiyle tanımlayınız (şekilde \([0, \frac{T}{2})\) üzerinde \(1\)’den \(0\)’a inen, \((\frac{T}{2}, T)\) üzerinde \(-1\)’den \(0\)’a çıkan doğrusal parçalar vardır). Ardından her gerçel <span class="de-term" data-tr="Tam simetrik / yarım dalga antisimetrik: s_p(t + T/2) = -s_p(t) koşulunu sağlayan periyodik sinyal.">vollständig symmetrisch</span> fonksiyonda (\(s_p(t + \frac{T}{2}) = -s_p(t)\)) Fourier serisinin tüm <strong>çift</strong> indisli katsayılarının (\(k=2n\)) sıfır olduğunu ispatlayınız.</p>
  </div>

  <!-- SVG: AUFGABE 3.5 -->
  <div class="diagram-box">
    <svg viewBox="0 0 680 155" width="680" height="155" aria-label="Aufgabe 3.5 tam simetrik sinyal s_p(t) ve yarım periyot kaydırma ilişkisi">
      <defs>
        <marker id="u3-arr-a35" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <line x1="55" y1="84" x2="630" y2="84" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a35)" />
      <line x1="250" y1="145" x2="250" y2="20" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a35)" />
      <!-- [-T/2, 0]: (-1 to 0), x=130 to 250, y=132 to 84 -->
      <line x1="130" y1="132" x2="250" y2="84" stroke="var(--rwth-blue)" stroke-width="2.5" />
      <line x1="130" y1="84" x2="130" y2="132" stroke="var(--rwth-blue)" stroke-width="1.4" stroke-dasharray="3,3" />
      <!-- [0, T/2]: (+1 to 0), x=250 to 370, y=36 to 84 -->
      <line x1="250" y1="36" x2="370" y2="84" stroke="var(--rwth-blue)" stroke-width="2.5" />
      <line x1="250" y1="84" x2="250" y2="36" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <!-- [T/2, T]: (-1 to 0), x=370 to 490, y=132 to 84 -->
      <line x1="370" y1="132" x2="490" y2="84" stroke="var(--rwth-blue)" stroke-width="2.5" />
      <line x1="370" y1="84" x2="370" y2="132" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <!-- [T, 3T/2]: (+1 to 0) dashed continuation -->
      <line x1="490" y1="36" x2="575" y2="70" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="5,4" />
      <line x1="490" y1="84" x2="490" y2="36" stroke="var(--rwth-blue)" stroke-width="1.4" stroke-dasharray="3,3" />
      <!-- Labels -->
      <text x="258" y="26" font-size="11" font-weight="800" fill="var(--rwth-blue)">s_p(t)</text>
      <text x="242" y="40" text-anchor="end" font-size="10" fill="var(--text-muted)">+1</text>
      <text x="242" y="136" text-anchor="end" font-size="10" fill="var(--text-muted)">−1</text>
      <text x="130" y="75" text-anchor="middle" font-size="10" fill="var(--text-muted)">−T/2</text>
      <text x="370" y="75" text-anchor="middle" font-size="10" fill="var(--text-muted)">T/2</text>
      <text x="490" y="99" text-anchor="middle" font-size="10" fill="var(--text-muted)">T</text>
      <text x="625" y="99" text-anchor="end" font-size="10" fill="var(--text-muted)">t</text>
      <!-- Formula annotations -->
      <text x="190" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">t / (T/2)</text>
      <text x="315" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">1 − t / (T/2)</text>
      <text x="540" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">s_p(t + T/2) = −s_p(t)!</text>
    </svg>
    <div class="diagram-caption">Şekil 3.5: [−T/2, 0] parçası t/(T/2), [0, T/2] parçası 1 − t/(T/2). Ne çift ne tek, ama tam simetrik (yarım periyot kaydırınca eksilisi çıkıyor)!</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: Parçalı Denklem, Tam Simetri Kontrolü ve S_p(0)">
      <p>Temel periyot \([-\frac{T}{2}, \frac{T}{2}]\) üzerinde (sağdaki \([\frac{T}{2}, T]\) parçasını \(T\) sola kaydırarak):</p>
      \[ s_p(t) = \begin{cases} \dfrac{t}{T/2} = \dfrac{2t}{T}, & -\dfrac{T}{2} < t < 0 \\ 1 - \dfrac{t}{T/2} = 1 - \dfrac{2t}{T}, & 0 < t < \dfrac{T}{2} \end{cases} \]
      <p><em>Tam simetri doğrulaması:</em> Herhangi bir \(t \in (-\frac{T}{2}, 0)\) için \(t + \frac{T}{2} \in (0, \frac{T}{2})\) olur ve \(s_p(t + \frac{T}{2}) = 1 - \frac{t + T/2}{T/2} = 1 - \frac{t}{T/2} - 1 = -\frac{t}{T/2} = -s_p(t)\). ✓</p>
      <p>DC bileşeni (\(k = 0\)):</p>
      \[ S_p(0) = \frac{1}{T}\int_{-T/2}^{0}\frac{2t}{T}\,dt + \frac{1}{T}\int_{0}^{T/2}\left(1 - \frac{2t}{T}\right)dt = \frac{1}{T^2}\Bigl[t^2\Bigr]_{-T/2}^{0} + \frac{1}{T}\left[t - \frac{t^2}{T}\right]_{0}^{T/2} = \left(0 - \frac{1}{4}\right) + \left(\frac{1}{2} - \frac{1}{4}\right) = \mathbf{0} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstteki üçgen alan \(+\frac{1}{2}\cdot\frac{T}{2}\cdot 1 = +\frac{T}{4}\) ile alttaki üçgen alan \(-\frac{T}{4}\) birbirini götürür; bu yüzden \(S_p(0) = 0\).</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: k ≠ 0 İçin İki Parçalı İntegral (Hiç Adım Atlamadan!)">
      <p>Kısaltma olarak \(\alpha = j2\pi kF = \frac{j2\pi k}{T}\) diyelim (\(\alpha T = j2\pi k\), \(\alpha^2 T^2 = -4\pi^2 k^2\), \(e^{\pm \alpha T/2} = e^{\pm j\pi k} = \cos(\pi k)\)). İki standart belirsiz integrali kısmi integrasyondan yazalım:</p>
      \[ \int e^{-\alpha t}\,dt = -\frac{e^{-\alpha t}}{\alpha}, \qquad \int t\,e^{-\alpha t}\,dt = e^{-\alpha t}\left(-\frac{t}{\alpha} - \frac{1}{\alpha^2}\right) \]
      <p>Şimdi \(S_p(k) = I_1 + I_{2a} + I_{2b}\) olarak üç parçayı tek tek hesaplayalım:</p>
      <p><strong>Parça \(I_1 = \frac{2}{T^2}\int_{-T/2}^{0} t\,e^{-\alpha t}\,dt\):</strong></p>
      \[ \begin{aligned} I_1 &= \frac{2}{T^2}\left[e^{-\alpha t}\left(-\frac{t}{\alpha} - \frac{1}{\alpha^2}\right)\right]_{-T/2}^{0} \\ &= \frac{2}{T^2}\left[\left(0 - \frac{1}{\alpha^2}\right) - e^{+\alpha T/2}\left(\frac{T}{2\alpha} - \frac{1}{\alpha^2}\right)\right] = \frac{2}{T^2}\left[\frac{\cos(\pi k) - 1}{\alpha^2} - \frac{T\cos(\pi k)}{2\alpha}\right] \end{aligned} \]
      <p><strong>Parça \(I_{2a} = \frac{1}{T}\int_{0}^{T/2} 1\cdot e^{-\alpha t}\,dt\):</strong></p>
      \[ I_{2a} = \frac{1}{T}\left[-\frac{e^{-\alpha t}}{\alpha}\right]_{0}^{T/2} = \frac{1}{T}\left(-\frac{\cos(\pi k)}{\alpha} + \frac{1}{\alpha}\right) = \frac{1 - \cos(\pi k)}{\alpha T} \]
      <p><strong>Parça \(I_{2b} = -\frac{2}{T^2}\int_{0}^{T/2} t\,e^{-\alpha t}\,dt\):</strong></p>
      \[ \begin{aligned} I_{2b} &= -\frac{2}{T^2}\left[e^{-\alpha t}\left(-\frac{t}{\alpha} - \frac{1}{\alpha^2}\right)\right]_{0}^{T/2} \\ &= -\frac{2}{T^2}\left[\cos(\pi k)\left(-\frac{T}{2\alpha} - \frac{1}{\alpha^2}\right) - \left(-\frac{1}{\alpha^2}\right)\right] = \frac{2}{T^2}\left[+\frac{T\cos(\pi k)}{2\alpha} + \frac{\cos(\pi k) - 1}{\alpha^2}\right] \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç integrali ayrı ayrı açtık; şimdi topladığımızda \(I_1\)’deki \(-\frac{T\cos(\pi k)}{2\alpha}\) ile \(I_{2b}\)’deki \(+\frac{T\cos(\pi k)}{2\alpha}\) terimleri mucizevi biçimde birbirini yok edecek!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Toplama, α = j2πk/T Yerine Koyma ve Sonuç">
      <p>\(S_p(k) = I_1 + I_{2a} + I_{2b}\) toplamında zıt işaretli \(\frac{T\cos(\pi k)}{2\alpha}\) terimleri sadeleşir ve \(\frac{\cos(\pi k)-1}{\alpha^2}\) terimi iki katına çıkar:</p>
      \[ S_p(k) = \frac{4}{T^2}\cdot\frac{\cos(\pi k) - 1}{\alpha^2} + \frac{1 - \cos(\pi k)}{\alpha T} \]
      <p>Şimdi \(\alpha T = j2\pi k\) ve \(\alpha^2 T^2 = (j2\pi k)^2 = -4\pi^2 k^2\) değerlerini yazalım (ayrıca \(\frac{1}{j} = -j\)):</p>
      \[ S_p(k) = \frac{4\bigl(\cos(\pi k) - 1\bigr)}{-4\pi^2 k^2} + \frac{1 - \cos(\pi k)}{j2\pi k} = \mathbf{\frac{1 - \cos(\pi k)}{\pi^2 k^2} - j\frac{1 - \cos(\pi k)}{2\pi k}} = a_k + j b_k \]
      <p>Çift ve tek \(k\) durumlarını inceleyelim:</p>
      <ul>
        <li><strong>Çift \(k = 2n\):</strong> \(\cos(2\pi n) = +1 \implies 1 - \cos(2\pi n) = 0 \implies \mathbf{S_p(2n) = 0}\) (tüm çift harmonikler yok oldu!).</li>
        <li><strong>Tek \(k = 2n-1\):</strong> \(\cos((2n-1)\pi) = -1 \implies 1 - (-1) = 2 \implies S_p(k) = \frac{2}{\pi^2 k^2} - j\frac{1}{\pi k}\).</li>
      </ul>
      <p>Reel Fourier serisi (\(a_k = \frac{2}{\pi^2 k^2}\), \(b_k = -\frac{1}{\pi k} \implies -b_k = +\frac{1}{\pi k}\) tek \(k\)’lar için):</p>
      \[ s_p(t) = 2\sum_{{k=1,\;k\text{ tek}}}^{\infty}\left[\frac{2}{\pi^2 k^2}\cos(2\pi kFt) + \frac{1}{\pi k}\sin(2\pi kFt)\right] \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sinyal ne çift ne de tek olduğu için hem \(a_k \neq 0\) hem \(b_k \neq 0\) çıktı; ancak tam simetrik olduğu için tüm çift \(k\)’larda ortak \(1-\cos(\pi k)\) çarpanı sıfırlandı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (Genel İspat): s_p(t + T/2) = −s_p(t) ⟹ S_p(2n) = 0">
      <p>Genel Fourier katsayı integralini \([-T/2, 0]\) ve \([0, T/2]\) olarak ikiye bölelim:</p>
      \[ S_p(k) = \frac{1}{T}\int_{-T/2}^{0} s_p(t)e^{-j2\pi kFt}\,dt + \frac{1}{T}\int_{0}^{T/2} s_p(t)e^{-j2\pi kFt}\,dt \]
      <p>Birinci integralde <strong>\(u = t + \frac{T}{2}\)</strong> değişken değiştirmesi yapalım (\(\implies t = u - \frac{T}{2},\; dt = du\); sınırlar \(t=-T/2 \to u=0\) ve \(t=0 \to u=T/2\)):</p>
      <ul>
        <li>Sinyal değeri: Periyodiklik (\(T\)) ve tam simetri ile \(s_p(u - \frac{T}{2}) = s_p(u - \frac{T}{2} + T) = s_p(u + \frac{T}{2}) = -s_p(u)\).</li>
        <li>Üstel çarpan: \(e^{-j2\pi kF(u - T/2)} = e^{-j2\pi kFu}\cdot e^{+j2\pi kF\frac{T}{2}} = e^{-j2\pi kFu}\cdot e^{j\pi k} = (-1)^k e^{-j2\pi kFu}\).</li>
      </ul>
      <p>İki integrali ortak \([0, T/2]\) aralığında birleştirelim:</p>
      \[ S_p(k) = \frac{1}{T}\int_{0}^{T/2} \Bigl[-(-1)^k s_p(u) + s_p(u)\Bigr]e^{-j2\pi kFu}\,du = \frac{1 - (-1)^k}{T}\int_{0}^{T/2} s_p(u)e^{-j2\pi kFu}\,du \]
      <p>Öndeki \(1 - (-1)^k\) çarpanına bakalım: \(k = 2n\) (çift, \(n \in \mathbb{Z}\), \(0\) dâhil!) için \((-1)^{2n} = +1\) olduğundan \(1 - 1 = \mathbf{0} \implies \mathbf{S_p(2n) = 0}\)! İspat tamamlandı!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çift harmonikler yarım periyotta tam sayı kez salındığı için ikinci yarıda aynı işarette kalır; oysa tam simetrik sinyal ikinci yarıda işaret değiştirir — çarpımları tam iptal olur!</div>
    </div>
  </div>
</article>

<!-- ==================== AUFGABE 3.6 ==================== -->
<article class="aufgabe-card" id="a3-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.6 — Periyodik Üçgen Fonksiyon (Dreiecksfunktion) &amp; DC Çıkarınca Ortaya Çıkan Tam Simetri</div>
    <span class="page-ref">Kitap S. 10 (PDF s. 16) • Çözüm S. 50 (PDF s. 56)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(T\) periyotlu, \(t=0, \pm T, \ldots\) noktalarında \(1\) tepesine ulaşan ve \(t=\pm \frac{T}{2}\) noktalarında \(0\) olan üçgen fonksiyonu \(s_p(t)\) verilsin.<br />
    <strong>a)</strong> \(s_p(t)\)’nin DC bileşeni \(S_p(0)\)’ı bulunuz.<br />
    <strong>b)</strong> \(s_p(t)\) ve \(f_p(t) = s_p(t) - S_p(0)\) fonksiyonlarının simetrilerini belirleyip karşılaştırınız.<br />
    <strong>c)</strong> \(s_p(t)\)’nin Fourier serisi katsayılarını hesaplayıp (b)’deki simetri beklentileriyle karşılaştırınız.</p>
  </div>

  <!-- SVG: AUFGABE 3.6 -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 160" width="740" height="160" aria-label="Aufgabe 3.6 üçgen dalga s_p(t) ve DC çıkarılmış tam simetrik f_p(t)">
      <defs>
        <marker id="u3-arr-a36" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Sol: s_p(t) -->
      <text x="175" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">s_p(t): Yalnızca Çift (S_p(0) = ½ yüzünden tam simetrik değil)</text>
      <line x1="25" y1="126" x2="335" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a36)" />
      <line x1="175" y1="142" x2="175" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a36)" />
      <line x1="35" y1="88" x2="320" y2="88" stroke="var(--accent-amber)" stroke-dasharray="4,4" stroke-width="1.3" />
      <text x="322" y="85" font-size="9.5" font-weight="700" fill="var(--accent-amber)">DC=½</text>
      <polyline points="45,107 65,126 175,50 285,126 305,107" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />
      <text x="169" y="52" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="65" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−T/2</text>
      <text x="285" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+T/2</text>

      <!-- Sağ: f_p(t) = s_p(t) - 1/2 -->
      <text x="555" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">f_p(t) = s_p(t) − ½: Çift + Tam Simetrik!</text>
      <line x1="405" y1="88" x2="715" y2="88" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a36)" />
      <line x1="555" y1="142" x2="555" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a36)" />
      <polyline points="425,107 445,126 555,50 665,126 685,107" fill="none" stroke="var(--accent-green)" stroke-width="2.5" />
      <text x="549" y="52" text-anchor="end" font-size="9.5" fill="var(--text-muted)">+½</text>
      <text x="549" y="131" text-anchor="end" font-size="9.5" fill="var(--text-muted)">−½</text>
      <text x="445" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−T/2</text>
      <text x="665" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+T/2</text>
    </svg>
    <div class="diagram-caption">Şekil 3.6: DC=½ çıkarıldığında f_p(t) sıfır eksenine oturur; hem y-eksenine göre çift hem de T/2 kaydırmada tam simetrik olur!</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Parçalı Denklem ve DC Bileşeni S_p(0)">
      <p>Temel periyot \([-\frac{T}{2}, \frac{T}{2}]\) üzerinde üçgenin iki kenarı:</p>
      \[ s_p(t) = \begin{cases} \dfrac{t + T/2}{T/2} = 1 + \dfrac{2t}{T}, & -\dfrac{T}{2} \le t \le 0 \\ \dfrac{-t + T/2}{T/2} = 1 - \dfrac{2t}{T}, & 0 \le t \le \dfrac{T}{2} \end{cases} \]
      <p>Ortalama (DC) değer \(S_p(0)\):</p>
      \[ S_p(0) = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t)\,dt = \frac{1}{T}\left(\int_{-T/2}^{0}\left(1+\frac{2t}{T}\right)dt + \int_{0}^{T/2}\left(1-\frac{2t}{T}\right)dt\right) = \frac{1}{T}\left(\frac{T}{4} + \frac{T}{4}\right) = \mathbf{\frac{1}{2}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tabanı \(T\), yüksekliği \(1\) olan üçgenin alanı \(\frac{1}{2}\cdot T \cdot 1 = \frac{T}{2}\)’dir; \(T\)’ye bölünce \(S_p(0)=\frac{1}{2}\) anında doğrulanır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): s_p(t) ve f_p(t) = s_p(t) − S_p(0) Simetri Analizi">
      <ul>
        <li><strong>\(s_p(t)\) için:</strong> \(s_p(-t) = s_p(t)\) (<strong>çift</strong> gerçel fonksiyon) \(\implies\) Aufgabe 3.3 ispatı gereği \(\mathbf{\Im\{S_p(k)\} = b_k = 0}\) (katsayılar saf gerçel!). Ancak \(s_p(0 + \frac{T}{2}) = 0 \neq -s_p(0) = -1\) olduğundan \(s_p(t)\)’nin kendisi tam simetrik değildir.</li>
        <li><strong>\(f_p(t) = s_p(t) - \frac{1}{2}\) için:</strong> Hâlâ çifttir (\(f_p(-t)=f_p(t)\)) ve ayrıca herhangi bir \(t \in [0, \frac{T}{2}]\) için:
          \[ f_p(t) = \frac{1}{2} - \frac{2t}{T}, \qquad f_p\!\left(t + \frac{T}{2}\right) = f_p\!\left(t - \frac{T}{2}\right) = \frac{1}{2} + \frac{2(t - T/2)}{T} = -\frac{1}{2} + \frac{2t}{T} = -f_p(t) \]
          Yani \(f_p(t)\) <strong>tam simetriktir</strong> (Aufgabe 3.5)!</li>
        <li><strong>Sonuç:</strong> \(s_p(t) = \frac{1}{2} + f_p(t)\) sabit eklenmesi yalnızca \(k=0\) terimini etkilediği için tüm \(k \neq 0\) harmoniklerde \(S_p(k) = F_p(k)\) olur. Dolayısıyla <strong>\(k = 2n \neq 0\)</strong> için tüm çift harmonikler <strong>\(S_p(2n) = F_p(2n) = 0\)</strong> çıkmak zorundadır!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bir sinyalde DC kayması varsa tam simetriyi “gizler”; DC’yi düşüp \(f_p(t)\)’ye bakarak \(k=2,4,6,\ldots\) katsayılarının sıfır olacağını integral almadan öngördük!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): S_p(k) İntegral Hesabı ve Doğrulama">
      <p>\(k \neq 0\) ve \(\alpha = j2\pi kF = \frac{j2\pi k}{T}\) ile:</p>
      \[ \begin{aligned} S_p(k) &= \frac{1}{T}\int_{-T/2}^{0}\left(1 + \frac{2t}{T}\right)e^{-\alpha t}\,dt + \frac{1}{T}\int_{0}^{T/2}\left(1 - \frac{2t}{T}\right)e^{-\alpha t}\,dt \\ &= \underbrace{\frac{1}{T}\int_{-T/2}^{T/2} 1 \cdot e^{-\alpha t}\,dt}_{= 0\text{ (tam periyot }k\neq 0)} + \underbrace{\frac{2}{T^2}\int_{-T/2}^{0} t\,e^{-\alpha t}\,dt}_{I_1\text{ (Aufg. 3.5)}} - \underbrace{\frac{2}{T^2}\int_{0}^{T/2} t\,e^{-\alpha t}\,dt}_{+I_{2b}\text{ (Aufg. 3.5)}} \end{aligned} \]
      <p>Sabit \(1\) teriminin \([-T/2, T/2]\) integrali \(k \neq 0\) için sıfırdır (\(\frac{1}{-\alpha T}(e^{-j\pi k}-e^{j\pi k}) = 0\)). Kalan \(I_1 + I_{2b}\) toplamını Aufgabe 3.5 Adım 2–3’ten birebir toplayalım:</p>
      \[ S_p(k) = \frac{2}{T^2}\left[\frac{\cos(\pi k)-1}{\alpha^2} - \frac{T\cos(\pi k)}{2\alpha}\right] + \frac{2}{T^2}\left[+\frac{T\cos(\pi k)}{2\alpha} + \frac{\cos(\pi k)-1}{\alpha^2}\right] = \frac{4\bigl(\cos(\pi k) - 1\bigr)}{\alpha^2 T^2} \]
      <p>\(\alpha^2 T^2 = -4\pi^2 k^2\) ve \(\cos(\pi k) = (-1)^k\) yerine konulduğunda:</p>
      \[ S_p(k) = \frac{4\bigl(\cos(\pi k) - 1\bigr)}{-4\pi^2 k^2} = \mathbf{\frac{1 - \cos(\pi k)}{\pi^2 k^2} = \frac{1 - (-1)^k}{\pi^2 k^2}} \qquad (k \neq 0) \]
      <p><strong>Beklentilerle Karşılaştırma:</strong> (1) \(j\) yok → saf gerçel (\(\Im\{S_p(k)\}=0\)) ✓. (2) \(k=2n \neq 0\) için \(1 - (-1)^{2n} = 0 \implies S_p(2n)=0\) ✓. (3) Tek \(k\)’lar için \(S_p(k) = \frac{2}{\pi^2 k^2}\) ve reel seri:</p>
      \[ s_p(t) = \frac{1}{2} + \frac{4}{\pi^2}\left(\frac{\cos(2\pi Ft)}{1^2} + \frac{\cos(6\pi Ft)}{3^2} + \frac{\cos(10\pi Ft)}{5^2} + \cdots\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sağlama: \(t=0\)’da \(\cos(0)=1\) ve \(\sum_{n=0}^{\infty}\frac{1}{(2n+1)^2} = \frac{\pi^2}{8}\) olduğundan \(s_p(0) = \frac{1}{2} + \frac{4}{\pi^2}\cdot\frac{\pi^2}{8} = \frac{1}{2} + \frac{1}{2} = 1\) tam tutar!</div>
    </div>
  </div>
</article>

<!-- ==================== AUFGABE 3.7 ==================== -->
<article class="aufgabe-card" id="a3-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.7 — Kompleks FR Spektrumu &amp; T/2 ve T/4 Zaman Kaydırması (k=1..5 Tablosu)</div>
    <span class="page-ref">Kitap S. 11 (PDF s. 17) • Çözüm S. 50–51 (PDF s. 56–57)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aufgabe 3.4’teki \(T\) periyotlu testere dişi \(s_p(t)\) için:<br />
    <strong>a)</strong> \(S_p(k)\) katsayılarını integralden belirleyip 3.4 ile doğrulayınız; \(|S_p(k)|\), \(\varphi_p(k)\), \(\Re\{S_p(k)\}\) ve \(\Im\{S_p(k)\}\) çiziniz.<br />
    <strong>b)</strong> \(\frac{T}{2}\) sağa kaydırılmış \(s_{p1}(t) = s_p\bigl(t - \frac{T}{2}\bigr)\) sinyalini çiziniz, Verschiebesatz ile \(S_{p1}(k)\)’yı bulup genlik/faz ve gerçel/sanal olarak çiziniz.<br />
    <strong>c)</strong> Aynı işlemleri \(\frac{T}{4}\) sağa kaydırılmış \(s_{p2}(t) = s_p\bigl(t - \frac{T}{4}\bigr)\) için yapınız (\(k = 1, 2, 3, 4, 5\) tam tablosuyla!).</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Orijinal Testere Dişinin Genlik, Faz, Re ve Im Spektrumu">
      <p>Aufgabe 3.4’te integralden bulduğumuz sonuç:</p>
      \[ S_p(k) = j\frac{\cos(k\pi)}{k\pi} = j\frac{(-1)^k}{k\pi} = j b_k \quad (k \neq 0), \qquad S_p(0) = 0, \qquad a_k = \Re\{S_p(k)\} = 0 \]
      <p><strong>Genlik spektrumu:</strong></p>
      \[ |S_p(k)| = \left|j\frac{(-1)^k}{k\pi}\right| = \frac{1}{|k|\pi} \quad (k \neq 0), \qquad |S_p(0)| = 0 \]
      <p><strong>Faz spektrumu \(\varphi_p(k)\):</strong> \(S_p(k)\) saf sanal eksendedir (\(a_k = 0\)), yani faz ya \(+\frac{\pi}{2}\) (\(b_k > 0\)) ya da \(-\frac{\pi}{2}\) (\(b_k < 0\)) olur! Pozitif harmonikler \(k &gt; 0\) için:</p>
      \[ \varphi_p(k) = \begin{cases} -\dfrac{\pi}{2}, & k > 0\text{ tek }\;(b_k = -\frac{1}{k\pi} < 0) \\ +\dfrac{\pi}{2}, & k > 0\text{ çift }\;(b_k = +\frac{1}{k\pi} > 0) \end{cases} \]
      <p><em>Negatif \(k &lt; 0\) notu:</em> Gerçel sinyallerde faz tek simetriktir (\(\varphi_p(-k) = -\varphi_p(k)\)), dolayısıyla \(k = -1, -3, \ldots\) için \(+\frac{\pi}{2}\) ve \(k = -2, -4, \ldots\) için \(-\frac{\pi}{2}\) olur.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Saf sanal bir sayının \(a_k = 0\) olduğu için \(\arctan(b_k/0)\) ifadesini işaretine göre doğrudan \(\pm\frac{\pi}{2}\) olarak belirledik (PDF S. 50’de pozitif \(k\)’lar için \(\varphi_p(k) = \mp \pi/2\) verilir).</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): T/2 Kaydırması s_p1(t) = s_p(t − T/2)">
      <p>Sinyali \(\frac{T}{2}\) sağa kaydırdığımızda \(+1 \to -1\) sıçraması artık tam \(t = 0\)’a gelir ve \(s_{p1}(t)\) \([0, T]\) boyunca \(-1\)’den \(+1\)’e çıkar (\(t = T/2\)’de sıfırdan geçer). Dikkat: \(s_{p1}(-t) = -s_{p1}(t)\), yani sinyal <strong>hâlâ tek</strong> (\(a_{1k} = 0\))!</p>
      <p><strong>Verschiebesatz türetimi (sıfırdan!):</strong></p>
      \[ s_{p1}(t) = s_p\!\left(t - \frac{T}{2}\right) = \sum_{k=-\infty}^{\infty} S_p(k)\,e^{j2\pi kF\left(t - \frac{T}{2}\right)} = \sum_{k=-\infty}^{\infty} \underbrace{S_p(k)\,e^{-j2\pi kF\frac{T}{2}}}_{= S_{p1}(k)} e^{j2\pi kFt} \]
      <p>\(F \cdot T = 1\) olduğundan üstel çarpan \(e^{-j\pi k} = (-1)^k\) olur. Şimdi \(S_p(k) = j\frac{(-1)^k}{k\pi}\) ile çarpalım:</p>
      \[ S_{p1}(k) = (-1)^k \cdot S_p(k) = (-1)^k \cdot j\frac{(-1)^k}{k\pi} = j\frac{\overbrace{(-1)^{2k}}^{= +1}}{k\pi} = \mathbf{\frac{j}{k\pi}} = j b_{1k} \qquad (a_{1k} = 0) \]
      <ul>
        <li><strong>Genlik:</strong> \(|S_{p1}(k)| = |(-1)^k|\cdot |S_p(k)| = 1 \cdot |S_p(k)| = \frac{1}{|k|\pi}\) (zaman kaydırması genliği <strong>asla</strong> değiştirmez!).</li>
        <li><strong>Faz (\(k &gt; 0\)):</strong> \(b_{1k} = +\frac{1}{k\pi} &gt; 0\) tüm pozitif \(k\)’lar için pozitiftir \(\implies \mathbf{\varphi_{p1}(k) = +\frac{\pi}{2}}\) (tüm \(k &gt; 0\) için sabit; \(k &lt; 0\) için \(-\frac{\pi}{2}\))!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((-1)^k \cdot (-1)^k = +1\) sayesinde işaret değişimi ortadan kalktı ve faz tüm pozitif harmoniklerde sabit \(+\frac{\pi}{2}\) oldu!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): T/4 Kaydırması s_p2(t) = s_p(t − T/4) ve k = 1..5 Tam Tablosu">
      <p>Sinyali \(\frac{T}{4}\) sağa kaydırdığımızda \(s_{p2}(0) = -\frac{1}{2}\) olur; artık sinyal ne çift ne de tektir, dolayısıyla hem gerçel (\(a_{2k}\)) hem sanal (\(b_{2k}\)) katsayılar çıkacaktır! Verschiebesatz ile:</p>
      \[ S_{p2}(k) = S_p(k)\,e^{-j2\pi kF\frac{T}{4}} = S_p(k)\,e^{-j\pi\frac{k}{2}} \]
      <p>\(S_p(k) = j b_k\) (burada \(b_k = \frac{(-1)^k}{k\pi}\)) ve Euler \(e^{-j\pi\frac{k}{2}} = \cos\bigl(\pi\frac{k}{2}\bigr) - j\sin\bigl(\pi\frac{k}{2}\bigr)\) yazıp dağıtalım (dikkat: \(j \cdot (-j) = -j^2 = +1\)!):</p>
      \[ \begin{aligned} S_{p2}(k) &= j b_k \cdot \left[\cos\!\left(\pi\frac{k}{2}\right) - j\sin\!\left(\pi\frac{k}{2}\right)\right] \\ &= \underbrace{b_k\sin\!\left(\pi\frac{k}{2}\right)}_{= a_{2k}} + j\underbrace{b_k\cos\!\left(\pi\frac{k}{2}\right)}_{= b_{2k}} \end{aligned} \]
      <p>Şimdi \(k = 1, 2, 3, 4, 5\) için her bir değeri satır satır hesaplayalım:</p>
      <ul>
        <li><strong>\(k = 1\):</strong> \(b_1 = \frac{(-1)^1}{\pi} = -\frac{1}{\pi}\); \(\sin(\frac{\pi}{2})=1,\; \cos(\frac{\pi}{2})=0 \implies S_{p2}(1) = \mathbf{-\frac{1}{\pi}}\) (negatif gerçel eksen \(\implies \varphi_{p2}(1) = \mathbf{\pi}\)).</li>
        <li><strong>\(k = 2\):</strong> \(b_2 = \frac{(-1)^2}{2\pi} = +\frac{1}{2\pi}\); \(\sin(\pi)=0,\; \cos(\pi)=-1 \implies S_{p2}(2) = \mathbf{-j\frac{1}{2\pi}}\) (negatif sanal eksen \(\implies \varphi_{p2}(2) = \mathbf{-\frac{\pi}{2}}\)).</li>
        <li><strong>\(k = 3\):</strong> \(b_3 = \frac{(-1)^3}{3\pi} = -\frac{1}{3\pi}\); \(\sin(\frac{3\pi}{2})=-1,\; \cos(\frac{3\pi}{2})=0 \implies S_{p2}(3) = \bigl(-\frac{1}{3\pi}\bigr)(-1) = \mathbf{+\frac{1}{3\pi}}\) (pozitif gerçel eksen \(\implies \varphi_{p2}(3) = \mathbf{0}\)).</li>
        <li><strong>\(k = 4\):</strong> \(b_4 = \frac{(-1)^4}{4\pi} = +\frac{1}{4\pi}\); \(\sin(2\pi)=0,\; \cos(2\pi)=+1 \implies S_{p2}(4) = \mathbf{+j\frac{1}{4\pi}}\) (pozitif sanal eksen \(\implies \varphi_{p2}(4) = \mathbf{+\frac{\pi}{2}}\)).</li>
        <li><strong>\(k = 5\):</strong> \(b_5 = -\frac{1}{5\pi}\); \(\sin(\frac{5\pi}{2})=+1,\; \cos(\frac{5\pi}{2})=0 \implies S_{p2}(5) = \mathbf{-\frac{1}{5\pi}}\) (\(\varphi_{p2}(5) = \mathbf{\pi}\)).</li>
      </ul>
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>\(k\)</th><th>\(1\)</th><th>\(2\)</th><th>\(3\)</th><th>\(4\)</th><th>\(5\)</th><th>Örüntü</th></tr>
          </thead>
          <tbody>
            <tr><td>\(b_k = \frac{(-1)^k}{k\pi}\)</td><td>\(-\frac{1}{\pi}\)</td><td>\(+\frac{1}{2\pi}\)</td><td>\(-\frac{1}{3\pi}\)</td><td>\(+\frac{1}{4\pi}\)</td><td>\(-\frac{1}{5\pi}\)</td><td>alternatif</td></tr>
            <tr><td><strong>\(S_{p2}(k)\)</strong></td><td>\(-\dfrac{1}{\pi}\)</td><td>\(-j\dfrac{1}{2\pi}\)</td><td>\(+\dfrac{1}{3\pi}\)</td><td>\(+j\dfrac{1}{4\pi}\)</td><td>\(-\dfrac{1}{5\pi}\)</td><td>tek \(k\) reel, çift \(k\) sanal</td></tr>
            <tr><td><strong>\(\varphi_{p2}(k)\)</strong></td><td>\(\pi\)</td><td>\(-\dfrac{\pi}{2}\)</td><td>\(0\)</td><td>\(+\dfrac{\pi}{2}\)</td><td>\(\pi\)</td><td>4-periyotlu: \(\varphi_{p2}(k)=\varphi_{p2}(k-4)\)</td></tr>
            <tr><td>\(|S_{p2}(k)|\)</td><td>\(\frac{1}{\pi}\)</td><td>\(\frac{1}{2\pi}\)</td><td>\(\frac{1}{3\pi}\)</td><td>\(\frac{1}{4\pi}\)</td><td>\(\frac{1}{5\pi}\)</td><td>değişmez: \(\frac{1}{|k|\pi}\)</td></tr>
          </tbody>
        </table>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her adımda faz \(+\frac{\pi}{2}\) artıyor (\(\pi \equiv -\pi \xrightarrow{+\pi/2} -\frac{\pi}{2} \xrightarrow{+\pi/2} 0 \xrightarrow{+\pi/2} +\frac{\pi}{2} \xrightarrow{+\pi/2} \pi\)) — çünkü \((-1)^k \cdot e^{-j\pi k/2} = e^{j\pi k - j\pi k/2} = e^{+j\pi k/2}\) her \(k\) artışında karmaşık düzlemde \(+90^\circ\) döner!</div>
    </div>
  </div>

  <!-- SVG: AUFGABE 3.7 -->
  <div class="diagram-box">
    <svg viewBox="0 0 780 285" width="780" height="285" aria-label="Aufgabe 3.7 a, b, c kaydırılmış testere dişi sinyalleri ve faz spektrumları">
      <defs>
        <marker id="u3-arr-a37" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Üst Sıra: 3 Zaman Sinyali (s_p, s_p1, s_p2) -->
      <!-- 1) s_p(t) -->
      <text x="130" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">a) Orijinal s_p(t) (Tek)</text>
      <line x1="20" y1="78" x2="240" y2="78" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <line x1="130" y1="122" x2="130" y2="28" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <polyline points="50,78 90,42 90,114 170,42 170,114 210,78" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="170" y="92" text-anchor="middle" font-size="9" fill="var(--text-muted)">T/2</text>
      <text x="210" y="92" text-anchor="middle" font-size="9" fill="var(--text-muted)">T</text>

      <!-- 2) s_p1(t) = s_p(t - T/2) -->
      <text x="390" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">b) s_p1(t) = s_p(t − T/2) (Hâlâ Tek)</text>
      <line x1="280" y1="78" x2="500" y2="78" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <line x1="390" y1="122" x2="390" y2="28" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <polyline points="310,114 390,42 390,114 470,42 470,114" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <text x="430" y="92" text-anchor="middle" font-size="9" fill="var(--text-muted)">T/2</text>
      <text x="470" y="92" text-anchor="middle" font-size="9" fill="var(--text-muted)">T</text>

      <!-- 3) s_p2(t) = s_p(t - T/4) -->
      <text x="650" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-purple)">c) s_p2(t) = s_p(t − T/4) (Karma)</text>
      <line x1="540" y1="78" x2="760" y2="78" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <line x1="650" y1="122" x2="650" y2="28" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <polyline points="550,114 630,42 630,114 710,42 710,114 740,87" fill="none" stroke="var(--accent-purple)" stroke-width="2.2" />
      <text x="670" y="92" text-anchor="middle" font-size="9" fill="var(--text-muted)">T/4</text>
      <text x="710" y="92" text-anchor="middle" font-size="9" fill="var(--text-muted)">3T/4</text>

      <line x1="15" y1="138" x2="765" y2="138" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Alt Sıra: Faz Spektrumları φ(k) (k = 1..5) -->
      <!-- φ_p(k): -π/2, +π/2, -π/2, +π/2, -π/2 -->
      <text x="130" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">φ_p(k) (k=1..5): ∓π/2</text>
      <line x1="25" y1="220" x2="235" y2="220" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <line x1="55" y1="272" x2="55" y2="168" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <text x="48" y="198" text-anchor="end" font-size="9" fill="var(--text-muted)">+π/2</text>
      <text x="48" y="246" text-anchor="end" font-size="9" fill="var(--text-muted)">−π/2</text>
      <line x1="85" y1="220" x2="85" y2="244" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="85" cy="244" r="3" fill="var(--rwth-blue)" />
      <line x1="115" y1="220" x2="115" y2="196" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="115" cy="196" r="3" fill="var(--rwth-blue)" />
      <line x1="145" y1="220" x2="145" y2="244" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="145" cy="244" r="3" fill="var(--rwth-blue)" />
      <line x1="175" y1="220" x2="175" y2="196" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="175" cy="196" r="3" fill="var(--rwth-blue)" />
      <line x1="205" y1="220" x2="205" y2="244" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="205" cy="244" r="3" fill="var(--rwth-blue)" />
      <text x="85" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="115" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="145" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="175" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">4</text>
      <text x="205" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>

      <!-- φ_p1(k): +π/2 sabit -->
      <text x="390" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">φ_p1(k) (k=1..5): Sabit +π/2</text>
      <line x1="285" y1="220" x2="495" y2="220" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <line x1="315" y1="272" x2="315" y2="168" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <text x="308" y="198" text-anchor="end" font-size="9" fill="var(--text-muted)">+π/2</text>
      <line x1="345" y1="220" x2="345" y2="196" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="345" cy="196" r="3" fill="var(--accent-cyan)" />
      <line x1="375" y1="220" x2="375" y2="196" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="375" cy="196" r="3" fill="var(--accent-cyan)" />
      <line x1="405" y1="220" x2="405" y2="196" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="405" cy="196" r="3" fill="var(--accent-cyan)" />
      <line x1="435" y1="220" x2="435" y2="196" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="435" cy="196" r="3" fill="var(--accent-cyan)" />
      <line x1="465" y1="220" x2="465" y2="196" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="465" cy="196" r="3" fill="var(--accent-cyan)" />
      <text x="345" y="236" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="375" y="236" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="405" y="236" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="435" y="236" text-anchor="middle" font-size="9" fill="var(--text-muted)">4</text>
      <text x="465" y="236" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>

      <!-- φ_p2(k): π, -π/2, 0, +π/2, π -->
      <text x="650" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-purple)">φ_p2(k) (k=1..5): π, −π/2, 0, π/2, π</text>
      <line x1="545" y1="220" x2="755" y2="220" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <line x1="575" y1="272" x2="575" y2="168" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3-arr-a37)" />
      <text x="568" y="176" text-anchor="end" font-size="9" fill="var(--text-muted)">+π</text>
      <text x="568" y="198" text-anchor="end" font-size="9" fill="var(--text-muted)">+π/2</text>
      <text x="568" y="246" text-anchor="end" font-size="9" fill="var(--text-muted)">−π/2</text>
      <line x1="605" y1="220" x2="605" y2="174" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="605" cy="174" r="3" fill="var(--accent-purple)" />
      <line x1="635" y1="220" x2="635" y2="244" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="635" cy="244" r="3" fill="var(--accent-purple)" />
      <circle cx="665" cy="220" r="3.4" fill="var(--accent-purple)" />
      <line x1="695" y1="220" x2="695" y2="196" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="695" cy="196" r="3" fill="var(--accent-purple)" />
      <line x1="725" y1="220" x2="725" y2="174" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="725" cy="174" r="3" fill="var(--accent-purple)" />
      <text x="605" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="635" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="665" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="695" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">4</text>
      <text x="725" y="264" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>
    </svg>
    <div class="diagram-caption">Şekil 3.7: Her üç sinyalin genlik spektrumu özdeş (|S(k)| = 1/(|k|π)) iken, T/2 ve T/4 zaman kaydırmaları faz spektrumunu tamamen dönüştürür.</div>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK SORUSU 13 ==================== -->
<div class="practice-card" id="p3-13">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 13 (Soru Tipi 13 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p>\(T\) periyotlu simetrik kare dalga \(x_p(t)\), \(0 &lt; t &lt; \frac{T}{2}\) aralığında \(+2\) ve \(-\frac{T}{2} &lt; t &lt; 0\) aralığında \(-2\) değerini alıyor.<br />
  <strong>a)</strong> Yalnızca simetri incelemesiyle hangi Fourier katsayılarının (\(X_p(0)\), \(a_k\), \(b_k\), çift \(k\)) kesin sıfır olacağını öngörünüz.<br />
  <strong>b)</strong> İntegral tanımından \(X_p(k)\) katsayılarını eksiksiz hesaplayınız.<br />
  <strong>c)</strong> Verschiebesatz kullanarak \(\frac{T}{4}\) <strong>sola</strong> kaydırılmış \(x_{p1}(t) = x_p\bigl(t + \frac{T}{4}\bigr)\) sinyalinin \(X_{p1}(k)\) katsayılarını bulunuz ve simetriyle doğrulayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">İki simetriyi aynı anda kontrol et: (1) \(x_p(-t) \stackrel{?}{=} -x_p(t)\), (2) \(x_p(t + T/2) \stackrel{?}{=} -x_p(t)\). İkisi birden sağlanıyorsa hem tüm \(a_k\)’lar hem de tüm çift \(k\)’lar elenir!</div>
  <div class="hint-panel" data-hint-panel="2">\(X_p(k) = \frac{1}{T}\int_{-T/2}^{0}(-2)e^{-j2\pi kFt}dt + \frac{1}{T}\int_{0}^{T/2}(+2)e^{-j2\pi kFt}dt\). Sola kaydırma \(x_p(t + t_0) = x_p(t - (-t_0))\) için Verschiebesatz çarpanı <strong>artı</strong> üslü \(e^{+j2\pi kF(T/4)} = e^{+j\pi k/2}\) olur!</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: Tek \(k\)’lar için \(X_p(k) = -j\frac{4}{\pi k}\), çift \(k\)’lar için \(0\). Kaydırma sonrası \(X_{p1}(1) = +\frac{4}{\pi}\) ve \(X_{p1}(3) = -\frac{4}{3\pi}\) (saf gerçel, çünkü \(x_{p1}\) artık çift kare dalga!).</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>a) Simetri öngörüsü:</strong> \(x_p(-t) = -x_p(t)\) (tek gerçel \(\implies a_k = 0,\; X_p(0)=0\)) ve \(x_p(t + \frac{T}{2}) = -x_p(t)\) (tam simetrik \(\implies X_p(2n)=0\)). Yani yalnızca <strong>tek \(k\)’larda saf sanal \(j b_k\)</strong> kalmalıdır!</p>
      <p><strong>b) İntegral hesabı (\(k \neq 0\), \(F=1/T\)):</strong></p>
      \[ \begin{aligned} X_p(k) &= \frac{-2}{T}\left[\frac{e^{-j2\pi kFt}}{-j2\pi kF}\right]_{-T/2}^{0} + \frac{2}{T}\left[\frac{e^{-j2\pi kFt}}{-j2\pi kF}\right]_{0}^{T/2} \\ &= \frac{2}{j2\pi k}\bigl(1 - e^{j\pi k}\bigr) - \frac{2}{j2\pi k}\bigl(e^{-j\pi k} - 1\bigr) \\ &= \frac{1}{j\pi k}\bigl(1 - (-1)^k - (-1)^k + 1\bigr) = \frac{2\bigl(1 - (-1)^k\bigr)}{j\pi k} = -j\frac{2\bigl(1 - (-1)^k\bigr)}{\pi k} \end{aligned} \]
      <p>Çift \(k=2n\) için \(1 - 1 = 0 \implies X_p(2n)=0\); tek \(k\) için \(1 - (-1) = 2 \implies \mathbf{X_p(k) = -j\frac{4}{\pi k}}\). (Sağlama: reel seri \(x_p(t) = \frac{8}{\pi}\sum_{k\text{ tek}}\frac{\sin(2\pi kFt)}{k}\); \(t=\frac{T}{4}\)’te \(\frac{8}{\pi}\cdot\frac{\pi}{4} = 2\) ✓!)</p>
      <p><strong>c) Sola \(\frac{T}{4}\) kaydırması:</strong> \(x_{p1}(t) = x_p\bigl(t + \frac{T}{4}\bigr)\) artık \([-\frac{T}{4}, \frac{T}{4}]\) aralığında \(+2\) olan <strong>çift</strong> kare dalgadır! Verschiebesatz ile:</p>
      \[ X_{p1}(k) = X_p(k)\cdot e^{+j2\pi kF\frac{T}{4}} = X_p(k)\cdot e^{+j\frac{\pi k}{2}} = \left(-j\frac{4}{\pi k}\right)\left(\cos\frac{\pi k}{2} + j\sin\frac{\pi k}{2}\right) \quad (k\text{ tek}) \]
      <p>Tek \(k\) için \(\cos(\frac{\pi k}{2}) = 0\) ve \((-j)(+j) = +1\) olduğundan:</p>
      \[ X_{p1}(k) = \mathbf{\frac{4}{\pi k}\sin\!\left(\frac{\pi k}{2}\right)} \quad (k\text{ tek}), \qquad X_{p1}(2n) = 0 \]
      <p>Örneğin \(X_{p1}(1) = +\frac{4}{\pi}\), \(X_{p1}(3) = -\frac{4}{3\pi}\), \(X_{p1}(5) = +\frac{4}{5\pi}\): Tamamen gerçel — çift simetriyle %100 uyumlu! ✓</p>
    </div>
  </details>
</div>

<!-- ==========================================================================
     SORU TİPİ 14 (ST 14): PARABOL İKAMESİ, PARSEVAL & RL YÜKSEK GEÇİRENDE FR
     Aufgabe 3.8 ve Aufgabe 3.9
     ========================================================================== -->
<div class="rezept-box" id="st-14">
  <div class="rezept-title">🧪 SORU TİPİ 14 (Aufgabe 3.8, 3.9) — Bilinen Seriden İkame, Parseval Güç/RMS &amp; Periyodik LTI Yanıtı Tarifi (Rezept)</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> (i) Standart bir \(f(t)\) serisi ve \(\sum_{n=1}^{\infty}\frac{1}{n^4}=\frac{\pi^4}{90}\) benzeri bir toplam ipucu verilip ölçeklenmiş \(s_p(t)\)’nin \(S_p(k)\) ve <span class="de-term" data-tr="Etkin değer (RMS): Periyodik sinyalin ortalama gücünün karekökü S_eff = √L_s.">Effektivwert</span> \(S_{\mathrm{eff}}\) değeri soruluyorsa; veya (ii) periyodik darbe dizisi bir \(RL/RC\) filtresinden geçirilip \(g_p(t)\) isteniyorsa!</p>
  <ol>
    <li><strong>İkame Yöntemi (Substitution):</strong> Hedef \(s_p(t)\)’yi bilinen \(f(u)\) cinsinden \(s_p(t) = c\cdot f(\lambda t)\) yaz (\(u = \pm\pi \iff t = \pm\frac{T}{2}\) eşleşmesinden \(\lambda = \frac{2\pi}{T} = 2\pi F\) çıkar!).</li>
    <li><strong>ET3’ün \(2\) Çarpanını Unutma:</strong> Kosinüs serisinde \(\sum c_k \cos(2\pi kFt)\) bulduktan sonra ET3’te \(s_p(t) = S_p(0) + \mathbf{2}\sum_{k=1}^{\infty} a_k\cos(2\pi kFt)\) olduğu için \(S_p(k) = a_k = \frac{c_k}{2}\) al!</li>
    <li><strong>Parseval Teoremi (<span class="de-term" data-tr="Parseval Güç Teoremi: Zaman alanındaki ortalama güç, frekans katsayılarının mutlak karelerinin toplamına eşittir.">Parsevalsches Theorem</span>):</strong>
      \[ L_s = \frac{1}{T}\int_{-T/2}^{T/2} |s_p(t)|^2\,dt = \sum_{k=-\infty}^{\infty} |S_p(k)|^2 = S_p(0)^2 + 2\sum_{k=1}^{\infty} |S_p(k)|^2 \]
      <strong>Kritik ayrım:</strong> Toplam RMS \(S_{\mathrm{eff,ges}} = \sqrt{L_s}\) içine \(S_p(0)^2\) dâhildir; yalnızca AC (Wechselanteil) RMS sorulursa \(S_p(0)^2\) çıkarılır!</li>
    <li><strong>Periyodik LTI Yanıtı:</strong> Konvolüsyon yerine frekansta çarp: \(G_p(k) = S_p(k)\cdot H(kF)\). Genlik-faz biçiminde \(S_p(k) &lt; 0\) olduğunda faza \(\pm\pi\) eklemeyi unutma!</li>
  </ol>
</div>

<!-- ==================== AUFGABE 3.8 ==================== -->
<article class="aufgabe-card" id="a3-8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.8 — Periyodik Parabol İkamesi, S_p(k) &amp; Parseval ile Effektivwert (Toplam vs. Wechselanteil!)</div>
    <span class="page-ref">Kitap S. 11 (PDF s. 17) • Çözüm S. 51 (PDF s. 57)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(-\pi \le t \le \pi\) aralığında \(f(t) = t^2\) olan \(2\pi\)-periyotlu parabolik fonksiyonun seri açılımı biliniyor (\(A\), \(f(t)\)’nin DC bileşenidir):
    \[ f(t) = A - 4\left(\frac{\cos t}{1^2} - \frac{\cos 2t}{2^2} + \frac{\cos 3t}{3^2} - \cdots\right) \]
    Şimdi \(-\frac{T}{2} \le t \le \frac{T}{2}\) aralığında \(0\)’da dip yapıp \(t = \pm\frac{T}{2}\)’de \(1\) değerine ulaşan \(T\) periyotlu \(s_p(t)\) gerilim sinyali için:<br />
    <strong>a)</strong> \(-\frac{T}{2} \le t \le \frac{T}{2}\) aralığında \(s_p(t)\) hangi parabolle tanımlanır?<br />
    <strong>b)</strong> DC bileşeni \(\bar{s}_p = S_p(0)\) kaçtır?<br />
    <strong>c)</strong> \(f(t)\) açılımından uygun ikameyle \(s_p(t)\)’nin Fourier katsayıları \(S_p(k)\)’yı bulunuz.<br />
    <strong>d)</strong> \(S_p(k)\)’dan \(s_p(t)\)’nin <em>“(Wechselanteil-)Effektivwert”</em> \(S_{\mathrm{eff}} = \sqrt{L_s}\) değerini hesaplayınız (İpucu: \(\sum_{n=1}^{\infty}\frac{1}{n^4} = \frac{\pi^4}{90}\)).</p>
  </div>

  <!-- SVG: AUFGABE 3.8 -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 155" width="740" height="155" aria-label="Aufgabe 3.8 periyodik parabol f(t)=t^2 ile ölçeklenmiş s_p(t)=(2t/T)^2 karşılaştırması">
      <defs>
        <marker id="u3-arr-a38" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Sol: f(t) = t^2 -->
      <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Bilinen f(t) = t² (Periyot 2π, Tepe π²)</text>
      <line x1="25" y1="126" x2="310" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a38)" />
      <line x1="165" y1="140" x2="165" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a38)" />
      <!-- central parabola (-pi..pi) x=95..235, y=46..126 -->
      <path d="M 35 126 Q 65 126, 95 46 Q 130 126, 165 126 Q 200 126, 235 46 Q 265 126, 295 126" fill="none" stroke="var(--rwth-blue)" stroke-width="2.3" />
      <text x="95" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−π</text>
      <text x="235" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+π</text>
      <text x="159" y="50" text-anchor="end" font-size="9.5" fill="var(--text-muted)">π²</text>

      <!-- Orta ok: Ölçekleme -->
      <line x1="322" y1="84" x2="412" y2="84" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#u3-arr-a38)" />
      <text x="367" y="72" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">u = 2πt / T</text>
      <text x="367" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">÷ π²</text>

      <!-- Sağ: s_p(t) -->
      <text x="575" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">Hedef s_p(t) = (2t/T)² (Periyot T, Tepe 1, DC=⅓)</text>
      <line x1="435" y1="126" x2="720" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a38)" />
      <line x1="575" y1="140" x2="575" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a38)" />
      <line x1="445" y1="99" x2="710" y2="99" stroke="var(--accent-amber)" stroke-dasharray="4,4" stroke-width="1.3" />
      <text x="712" y="96" font-size="9" font-weight="700" fill="var(--accent-amber)">DC=⅓</text>
      <path d="M 445 126 Q 475 126, 505 46 Q 540 126, 575 126 Q 610 126, 645 46 Q 675 126, 705 126" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="505" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−T/2</text>
      <text x="645" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+T/2</text>
      <text x="569" y="50" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
    </svg>
    <div class="diagram-caption">Şekil 3.8: f(t) = t² parabolünün yatay ekseni 2π/T oranında sıkıştırılıp dikey ekseni π²’ye bölününce doğrudan s_p(t) elde edilir.</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a) ve (b): Parabol Denklemi ve DC Bileşeni S_p(0)">
      <p><strong>a)</strong> Orijinden geçen simetrik parabol genel olarak \(s_p(t) = c\cdot t^2\) biçimindedir. Sınır koşulu \(s_p\bigl(\pm\frac{T}{2}\bigr) = 1\):</p>
      \[ c\cdot\left(\frac{T}{2}\right)^2 = 1 \implies c = \frac{1}{(T/2)^2} = \frac{4}{T^2} \implies \mathbf{s_p(t) = \left(\frac{t}{T/2}\right)^2 = \frac{4t^2}{T^2}} \quad \left(-\frac{T}{2} \le t \le \frac{T}{2}\right) \]
      <p><strong>b)</strong> DC bileşeni (Gleichanteil) \(S_p(0)\):</p>
      \[ \begin{aligned} S_p(0) &= \frac{1}{T}\int_{-T/2}^{T/2} \frac{4t^2}{T^2}\,dt = \frac{4}{T^3}\left[\frac{t^3}{3}\right]_{-T/2}^{T/2} \\ &= \frac{4}{3T^3}\left(\left(\frac{T}{2}\right)^3 - \left(-\frac{T}{2}\right)^3\right) = \frac{4}{3T^3}\left(\frac{T^3}{8} + \frac{T^3}{8}\right) = \frac{4}{3T^3}\cdot\frac{T^3}{4} = \mathbf{\frac{1}{3}} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((-\frac{T}{2})^3 = -\frac{T^3}{8}\) olduğu için çıkarma işleminde eksi ile eksi artı yaptı ve iki yarı toplandı. Sonuç \(\frac{1}{3}\), \(0\) ile \(1\) arasındadır ve parabol çukur olduğundan \(\frac{1}{2}\)’den küçüktür! ✓</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (c): İkame (Substitution) ile S_p(k) Bulunması">
      <p>\(f(u) = u^2\) (\(|u| \le \pi\)) ile \(s_p(t) = \bigl(\frac{2t}{T}\bigr)^2\) (\(|t| \le \frac{T}{2}\)) ifadelerini eşleştirelim. \(t = \pm\frac{T}{2}\) iken \(u = \pm\pi\) olması için \(u = t\cdot\frac{2\pi}{T} = 2\pi F t\) (\(F = \frac{1}{T}\)) seçeriz:</p>
      \[ f\!\left(t\cdot\frac{2\pi}{T}\right) = \left(\frac{2\pi t}{T}\right)^2 = \pi^2\cdot\left(\frac{2t}{T}\right)^2 = \pi^2\cdot s_p(t) \implies \mathbf{s_p(t) = \frac{1}{\pi^2}f(2\pi F t)} \]
      <p>Verilen \(f(u)\) serisinde \(u \to 2\pi Ft\) yazıp tüm eşitliği \(\pi^2\)’ye bölelim (not: \(\frac{A}{\pi^2} = S_p(0) = \frac{1}{3}\)):</p>
      \[ \begin{aligned} s_p(t) &= \frac{1}{3} - \frac{4}{\pi^2}\left(\frac{\cos(2\pi Ft)}{1^2} - \frac{\cos(4\pi Ft)}{2^2} + \frac{\cos(6\pi Ft)}{3^2} - \cdots\right) \\ &= \frac{1}{3} + \sum_{k=1}^{\infty} \frac{4}{\pi^2}\cdot\frac{(-1)^k}{k^2}\cos(2\pi kFt) \end{aligned} \]
      <p>Şimdi ET3 reel Fourier serisi \(s_p(t) = S_p(0) + \mathbf{2}\sum_{k=1}^{\infty}\bigl[a_k\cos(2\pi kFt) - b_k\sin(2\pi kFt)\bigr]\) ile katsayıları birebir eşleştirelim (kosinüsün önündeki <strong>\(2\) çarpanına böl!</strong>):</p>
      \[ 2 a_k = \frac{4}{\pi^2}\cdot\frac{(-1)^k}{k^2} \implies a_k = \frac{2}{\pi^2}\cdot\frac{(-1)^k}{k^2}, \qquad b_k = 0 \]
      \[ \implies \mathbf{S_p(k) = \frac{2}{\pi^2}\cdot\frac{(-1)^k}{k^2}} \quad (k \neq 0,\text{ saf gerçel!}), \qquad S_p(0) = \frac{1}{3} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İkame sayesinde \(t^2 e^{-j2\pi kFt}\) için iki kez kısmi integrasyon yapmaktan kurtulduk! İşaret kontrolü: \(k=1\)’de \((-1)^1 = -1\) ve \(2 a_1 = -\frac{4}{\pi^2}\) (serideki \(-\frac{4}{\pi^2}\cos(2\pi Ft)\) ile birebir uyumlu ✓).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (d): Parseval Güç Hesabı &amp; Effektivwert (Toplam vs. Sadece AC!)">
      <p>Gerçel sinyalde \(|S_p(-k)| = |S_p(k)|\) olduğundan Parseval güç teoremini ikiye ayırarak yazalım:</p>
      \[ L_s = \sum_{k=-\infty}^{\infty} |S_p(k)|^2 = \underbrace{S_p(0)^2}_{\text{DC gücü}} + \underbrace{2\sum_{k=1}^{\infty} |S_p(k)|^2}_{\text{AC (Wechselanteil) gücü}} \]
      <p><strong>1) Önce AC (Wechselanteil) gücünü hesaplayalım:</strong></p>
      \[ |S_p(k)|^2 = \left(\frac{2}{\pi^2}\cdot\frac{(-1)^k}{k^2}\right)^2 = \frac{4}{\pi^4}\cdot\frac{1}{k^4} \]
      \[ L_{s,\sim} = 2\sum_{k=1}^{\infty} |S_p(k)|^2 = 2\cdot\frac{4}{\pi^4}\sum_{k=1}^{\infty}\frac{1}{k^4} = \frac{8}{\pi^4}\cdot\underbrace{\frac{\pi^4}{90}}_{\text{verilen ipucu}} = \frac{8}{90} = \mathbf{\frac{4}{45}} \]
      <p><strong>2) Şimdi DC gücü \(S_p(0)^2 = \bigl(\frac{1}{3}\bigr)^2 = \frac{1}{9} = \frac{5}{45}\) ekleyelim (Resmi PDF S. 51 / s. 57 çözümü!):</strong></p>
      \[ L_s = S_p(0)^2 + L_{s,\sim} = \frac{1}{9} + \frac{4}{45} = \frac{5}{45} + \frac{4}{45} = \frac{9}{45} = \mathbf{\frac{1}{5}} \]
      \[ \implies \mathbf{S_{\mathrm{eff}} = \sqrt{L_s} = \frac{1}{\sqrt{5}} \approx 0{,}4472} \]
      <p><strong>3) Zaman Alanında Doğrudan Sağlama (Plausibilitätsprüfung!):</strong></p>
      \[ L_s = \frac{1}{T}\int_{-T/2}^{T/2} s_p^2(t)\,dt = \frac{1}{T}\int_{-T/2}^{T/2}\frac{16t^4}{T^4}\,dt = \frac{16}{T^5}\left[\frac{t^5}{5}\right]_{-T/2}^{T/2} = \frac{16}{5T^5}\left(\frac{T^5}{32} + \frac{T^5}{32}\right) = \frac{16}{5}\cdot\frac{1}{16} = \frac{1}{5} \implies S_{\mathrm{eff}} = \frac{1}{\sqrt{5}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Parseval ile frekansta bulduğumuz \(\frac{1}{5}\) sonucu, zaman alanındaki \(\frac{1}{T}\int s_p^2(t)\,dt\) integraliyle birebir örtüştü!</div>
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ ÇOK ÖNEMLİ DİKKAT (PDF s. 17 vs. s. 57): Toplam Effektivwert mi, Yalnız Wechselanteil-Effektivwert mi?</div>
    <p>Aufgabe 3.8(d) soru metni (PDF s. 17) parantez içinde <em>“(Wechselanteil-)Effektivwert \(S_{\mathrm{eff}} = \sqrt{L_s}\)”</em> yazsa da, resmi IENT çözümü (PDF s. 57) \(S_p(0)^2 = \frac{1}{9}\) DC terimini de katarak <strong>toplam</strong> efektif değeri hesaplamıştır:</p>
    <ul>
      <li><strong>Toplam Effektivwert (Resmi PDF s. 57 sonucu, DC dâhil):</strong> \(L_{s,\mathrm{ges}} = \frac{1}{9} + \frac{4}{45} = \frac{9}{45} = \frac{1}{5} \implies \mathbf{S_{\mathrm{eff,ges}} = \frac{1}{\sqrt{5}} \approx 0{,}4472}\).</li>
      <li><strong>Yalnız Wechselanteil-Effektivwert (DC \(k=0\) hariç tutulursa!):</strong> \(L_{s,\sim} = 2\sum_{k=1}^{\infty}|S_p(k)|^2 = \frac{4}{45} \implies \mathbf{S_{\mathrm{eff},\sim} = \sqrt{\frac{4}{45}} = \frac{2}{3\sqrt{5}} \approx 0{,}2981}\).</li>
    </ul>
    <p><em>Klausur tavsiyesi:</em> Sınavda özellikle <em>“reiner Wechselanteil-Effektivwert”</em> (sadece AC) denirse \(S_p(0)^2\)’yi çıkarma kuralını, genel <em>“Effektivwert \(S_{\mathrm{eff}}=\sqrt{L_s}\)”</em> denirse toplam formülü uygula ve belirsizlik görürsen iki satırda her ikisini de net etiketle yaz!</p>
  </div>
</article>

<!-- ==================== AUFGABE 3.9 ==================== -->
<article class="aufgabe-card" id="a3-9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.9 — Periyodik Dikdörtgen Darbe Dizisinin RL Yüksek Geçiren Filtreden Geçişi</div>
    <span class="page-ref">Kitap S. 12 (PDF s. 18) • Çözüm S. 51–52 (PDF s. 57–58)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aufgabe 3.3’teki \(T\) periyotlu dikdörtgen darbe dizisi \(s_p(t)\) (darbe genişliği \(T_b\), temel frekans \(F = \frac{1}{T}\)), zaman sabiti \(T = \frac{L}{R} = \frac{1}{F}\) olan bir RL yüksek geçiren filtreden (seri \(R\), çıkışta \(L\)) geçiriliyor. Çıkış sinyali \(g_p(t)\)’yi Fourier serisi açılımıyla hesaplayınız.</p>
  </div>

  <!-- SVG: AUFGABE 3.9 -->
  <div class="diagram-box">
    <svg viewBox="0 0 720 120" width="720" height="120" aria-label="Aufgabe 3.9 periyodik dikdörtgen dizisinin RL yüksek geçirenden geçmesi S_p(k) · H(kF) = G_p(k)">
      <defs>
        <marker id="u3-arr-a39" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
      </defs>
      <!-- Giriş -->
      <rect x="14" y="24" width="186" height="72" rx="10" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="107" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Giriş S_p(k) (Aufg. 3.3)</text>
      <text x="107" y="68" text-anchor="middle" font-size="10.5" fill="var(--text)">(T_b/T)·si(πk T_b/T)</text>
      <text x="107" y="84" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">S_p(0) = T_b/T (DC var)</text>

      <line x1="200" y1="60" x2="242" y2="60" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u3-arr-a39)" />

      <!-- RL Hochpass -->
      <rect x="246" y="18" width="214" height="84" rx="10" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="353" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">RL-Hochpass (T = L/R = 1/F)</text>
      <text x="353" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">H(kF) = j2πk / (1 + j2πk)</text>
      <text x="353" y="86" text-anchor="middle" font-size="9.5" fill="var(--accent-red)" font-weight="700">H(0) = 0 → DC bloke edilir!</text>

      <line x1="460" y1="60" x2="502" y2="60" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u3-arr-a39)" />

      <!-- Çıkış -->
      <rect x="506" y="24" width="200" height="72" rx="10" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.8" />
      <text x="606" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">Çıkış G_p(k) = S_p(k)·H(kF)</text>
      <text x="606" y="68" text-anchor="middle" font-size="10.5" fill="var(--text)">G_p(0) = 0, a_k + jb_k</text>
      <text x="606" y="84" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">k ≥ 1 toplamı (sıfır ortalamalı)</text>
    </svg>
    <div class="diagram-caption">Şekil 3.9: LTI sistemde konvolüsyon s_p(t)*h(t), Fourier katsayılarında noktasal çarpım G_p(k) = S_p(k)·H(kF) olur.</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: H(f)’yi Harmonik Frekanslarda (f = kF) Değerlendirme">
      <p>Aufgabe 1.1 ve 3.1’den RL yüksek geçirenin transfer fonksiyonu:</p>
      \[ H(f) = \frac{j2\pi fT}{1 + j2\pi fT} \quad \text{mit } T = \frac{L}{R} = \frac{1}{F} \]
      <p><em>Not:</em> Resmi çözüm (PDF s. 57), sinyal periyodu \(T\) ile filtre zaman sabiti \(L/R\)’nin eşit (\(T = L/R = 1/F \implies F\cdot T = 1\)) alındığı durumu işler. Böylece \(f = kF\) yazıldığında \(2\pi kFT = 2\pi k\) sadeleşir:</p>
      \[ H(kF) = \frac{j2\pi kFT}{1 + j2\pi kFT} = \frac{j2\pi k}{1 + j2\pi k}, \qquad H(0) = 0 \]
      <p>LTI sistemlerde (ders notu (3.35)) çıkışın Fourier katsayıları doğrudan giriş katsayısı \(\times\) transfer fonksiyonudur:</p>
      \[ g_p(t) = s_p(t) \ast h(t) = \sum_{k=-\infty}^{\infty} \underbrace{S_p(k)\,H(kF)}_{= G_p(k)} e^{j2\pi kFt} \]
      <p>Aufgabe 3.3’teki \(S_p(k) = \frac{T_b}{T}\operatorname{si}\bigl(\pi k\frac{T_b}{T}\bigr) = \frac{T_b}{T}\operatorname{si}\bigl(2\pi kF\frac{T_b}{2}\bigr)\) yerine koyunca:</p>
      \[ G_p(k) = \frac{T_b}{T}\operatorname{si}\!\left(2\pi kF\frac{T_b}{2}\right)\cdot\frac{j2\pi kFT}{1 + j2\pi kFT} = S_p(k)\cdot\frac{j2\pi k}{1 + j2\pi k}, \qquad \mathbf{G_p(0) = S_p(0)\cdot H(0) = 0} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonsuz darbe dizisini zaman alanında \(h(t)\) ile konvolüsyona sokmak yerine, her harmonik için basit cebirsel çarpma \(G_p(k)=S_p(k)H(kF)\) uyguladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Paydayı Gerçelleştirme → a_k, b_k ve 1. Reel Gösterim (cos/sin)">
      <p>\(\frac{j2\pi k}{1 + j2\pi k}\) kesrinin pay ve paydasını eşlenik \((1 - j2\pi k)\) ile çarpalım:</p>
      \[ \frac{j2\pi k\,(1 - j2\pi k)}{(1 + j2\pi k)(1 - j2\pi k)} = \frac{j2\pi k - j^2(2\pi k)^2}{1^2 + (2\pi k)^2} = \frac{4\pi^2 k^2 + j2\pi k}{1 + 4\pi^2 k^2} \]
      <p>\(S_p(k)\) <strong>saf gerçel</strong> olduğundan \(G_p(k) = a_k + j b_k\) biçiminde gerçel ve sanal kısımlar doğrudan ayrılır:</p>
      \[ a_k = \Re\{G_p(k)\} = S_p(k)\,\frac{4\pi^2 k^2}{1 + 4\pi^2 k^2}, \qquad b_k = \Im\{G_p(k)\} = S_p(k)\,\frac{2\pi k}{1 + 4\pi^2 k^2} \]
      <p><strong>1. Eşdeğer Yazım (cos/sin serisi, \(G_p(0) = 0\)):</strong></p>
      \[ \mathbf{g_p(t) = 2\sum_{k=1}^{\infty}\bigl[a_k\cos(2\pi kFt) - b_k\sin(2\pi kFt)\bigr]} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydadaki \(j\)’yi temizleyerek \(a_k\) ve \(b_k\)’yı açık formda çıkardık; \(b_k\)’nın önünde ET3 kuralı gereği eksi işareti yer alır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: 2. Eşdeğer Yazım (Genlik |G_p(k)| ve Faz φ_p(k) — İşaret Sıçraması!)">
      <p>Ders notu (3.13) genlik-faz biçimiyle yazarsak:</p>
      \[ g_p(t) = \underbrace{G_p(0)}_{=0} + 2\sum_{k=1}^{\infty} |S_p(k)|\cdot |H(kF)|\cdot\cos\bigl(2\pi kFt + \varphi_p(k)\bigr) \]
      <p>Burada \(|H(kF)| = \frac{2\pi k}{\sqrt{1 + 4\pi^2 k^2}}\) ve filtrenin kendi fazı \(\varphi_H(kF) = \arctan\bigl(\frac{1}{2\pi k}\bigr)\)’dir. <strong>DİKKAT:</strong> Giriş katsayısı \(S_p(k) = \frac{T_b}{T}\operatorname{si}(\pi k \frac{T_b}{T})\), \(\operatorname{si}\) fonksiyonunun negatif loblarında <strong>negatif</strong> (\(\Re\{S_p(k)\} &lt; 0\)) olabilir! Negatif gerçel bir çarpan \(-1 = e^{\pm j\pi}\) fazı \(\pm\pi\) kaydırır! Dolayısıyla toplam faz:</p>
      \[ \mathbf{\varphi_p(k) = \arctan\!\left(\frac{1}{2\pi k}\right) + \begin{cases} \pm\pi, & \Re\{S_p(k)\} < 0 \\ 0, & \text{diğer } (\Re\{S_p(k)\} \ge 0) \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(|S_p(k)|\) mutlak değer alındığında \(S_p(k)\)’nın eksi işareti kaybolmamalıdır; o eksi işareti tam olarak faza eklenen \(\pm\pi\) teriminde korunur!</div>
    </div>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK SORUSU 14 ==================== -->
<div class="practice-card" id="p3-14">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 14 (Soru Tipi 14 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p><strong>Bölüm A:</strong> \(T\) periyotlu gerçel bir \(x_p(t)\) sinyalinin Fourier katsayıları \(X_p(0) = \frac{1}{2}\) ve \(k \neq 0\) için \(X_p(k) = \frac{3}{\pi^2 k^2}\) olarak veriliyor. Parseval teoremi ve \(\sum_{k=1}^{\infty}\frac{1}{k^4} = \frac{\pi^4}{90}\) ipucunu kullanarak <strong>hem</strong> yalnız Wechselanteil (AC) efektif değerini \(X_{\mathrm{eff},\sim}\) <strong>hem de</strong> toplam efektif değeri \(X_{\mathrm{eff,ges}}\) hesaplayınız.<br />
  <strong>Bölüm B:</strong> Görev oranı \(\frac{T_b}{T} = \frac{1}{2}\) olan Aufgabe 3.3 dikdörtgen darbe dizisi (\(S_p(k) = \frac{1}{2}\operatorname{si}(\frac{\pi k}{2})\)), zaman sabiti \(RC = T = \frac{1}{F}\) olan bir <strong>RC-Tiefpass</strong> (\(H(f) = \frac{1}{1+j2\pi fT}\)) filtresinden geçiriliyor. Çıkış katsayıları \(G_p(0)\), \(a_k = \Re\{G_p(k)\}\), \(b_k = \Im\{G_p(k)\}\) ifadelerini bulunuz ve \(G_p(2)\)’nin neden sıfır olduğunu açıklayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Bölüm A’da önce AC gücü \(L_{\sim} = 2\sum_{k=1}^{\infty}|X_p(k)|^2\) hesapla (negatif \(k\)’lar için \(2\) çarpanını unutma!), sonra toplam güç için \(X_p(0)^2 = \frac{1}{4}\) ekle. Bölüm B’de \(H(kF) = \frac{1}{1+j2\pi k}\) kesrini \((1 - j2\pi k)\) ile genişlet.</div>
  <div class="hint-panel" data-hint-panel="2">Bölüm A: \(|X_p(k)|^2 = \frac{9}{\pi^4 k^4}\). Bölüm B: \(G_p(k) = S_p(k)\cdot\frac{1 - j2\pi k}{1 + 4\pi^2 k^2}\), alçak geçirende \(H(0) = 1\) (DC geçer!).</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: \(L_{\sim} = \frac{1}{5} \implies X_{\mathrm{eff},\sim} = \frac{1}{\sqrt{5}} \approx 0{,}4472\); \(L_{\mathrm{ges}} = \frac{9}{20} \implies X_{\mathrm{eff,ges}} = \frac{3}{2\sqrt{5}} \approx 0{,}6708\). Bölüm B’de \(G_p(0) = \frac{1}{2}\) ve \(S_p(2) = \frac{1}{2}\operatorname{si}(\pi) = 0\).</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      \[ L_{\sim} = 2\sum_{k=1}^{\infty} |X_p(k)|^2 = 2\sum_{k=1}^{\infty}\frac{9}{\pi^4 k^4} = \frac{18}{\pi^4}\cdot\frac{\pi^4}{90} = \frac{18}{90} = \frac{1}{5} \implies \mathbf{X_{\mathrm{eff},\sim} = \frac{1}{\sqrt{5}} \approx 0{,}4472} \]
      \[ L_{\mathrm{ges}} = X_p(0)^2 + L_{\sim} = \left(\frac{1}{2}\right)^2 + \frac{1}{5} = \frac{1}{4} + \frac{1}{5} = \frac{5 + 4}{20} = \frac{9}{20} \implies \mathbf{X_{\mathrm{eff,ges}} = \sqrt{\frac{9}{20}} = \frac{3}{2\sqrt{5}} \approx 0{,}6708} \]
      <p><strong>Bölüm B Çözümü:</strong></p>
      <p>\(f = kF\) ve \(F\cdot T = 1\) ile \(H(kF) = \frac{1}{1 + j2\pi k} = \frac{1 - j2\pi k}{1 + 4\pi^2 k^2}\).</p>
      <ul>
        <li>DC (\(k = 0\)): \(H(0) = 1 \implies \mathbf{G_p(0) = S_p(0)\cdot 1 = \frac{1}{2}}\) (alçak geçiren filtre DC ortalamayı aynen korur!).</li>
        <li>\(k \neq 0\): \(S_p(k)\) gerçel olduğundan
          \[ a_k = \Re\{G_p(k)\} = S_p(k)\,\frac{1}{1 + 4\pi^2 k^2}, \qquad b_k = \Im\{G_p(k)\} = -S_p(k)\,\frac{2\pi k}{1 + 4\pi^2 k^2} \]</li>
        <li>\(k = 2\) için: \(S_p(2) = \frac{1}{2}\operatorname{si}(\pi) = \frac{1}{2}\cdot\frac{\sin(\pi)}{\pi} = 0 \implies \mathbf{G_p(2) = 0 \cdot H(2F) = 0}\) (LTI sistem girişte bulunmayan bir frekansı üretemez!).</li>
      </ul>
    </div>
  </details>
</div>

<!-- ==========================================================================
     SORU TİPİ 15 (ST 15): FOURIER DÖNÜŞÜMÜ (FT), FT→FR, ÇİFT/TEK FT, ENERJİ & ORTOGONALİTE
     Aufgabe 3.10, 3.11, 3.12, 3.13, 3.14
     ========================================================================== -->
<div class="rezept-box" id="st-15">
  <div class="rezept-title">🧪 SORU TİPİ 15 (Aufgabe 3.10–3.14) — Fourier Dönüşümü (FT), FT→FR Geçişi, Alan/Enerji &amp; Ortogonalite Tarifi (Rezept)</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> Aperiyodik darbe (\(\Lambda(t)\), \(\operatorname{rect}(t)\), rampa) için \(S(f)\) soruluyorsa, darbe \(T\) ile periyodikleştirilip \(S_p(k) = \frac{1}{T}S(kF)\) isteniyorsa, \(S(f)\)’den \(s(t)\)/alan/enerji soruluyorsa veya fonksiyon sistemlerinin ortogonalite / ortonormallik ve Parseval ispatı isteniyorsa!</p>
  <ol>
    <li><strong>FT ve IFT İntegralleri:</strong> \(S(f) = \int_{-\infty}^{\infty} s(t)e^{-j2\pi ft}\,dt\) (eksi üs!) ve \(s(t) = \int_{-\infty}^{\infty} S(f)e^{+j2\pi ft}\,df\) (artı üs!).</li>
    <li><strong>FT → FR Köprüsü (Periyodikleştirme):</strong> Destek uzunluğu \(\le T\) olan \(s(t)\) darbesi \(T\) periyoduyla tekrarlanırsa (\(s_p(t) = s(t)\ast\sum_n\delta(t-nT)\)), Fourier serisi katsayıları yeni integral almadan doğrudan
      \[ S_p(k) = \frac{1}{T}\,S(kF) \qquad \left(F = \frac{1}{T}\right) \]
      olarak bulunur!</li>
    <li><strong>Gerçel Sinyal Çift/Tek FT Kuralı:</strong> \(s(t) = s_g(t) + s_u(t) \implies s_g(t) \fcorr \Re\{S(f)\}\) (çift &amp; gerçel) ve \(s_u(t) \fcorr j\Im\{S(f)\}\) (tek &amp; saf sanal).</li>
    <li><strong>Alan ve Enerji Kısayolları (İntegral Almadan!):</strong>
      \[ \int_{-\infty}^{\infty} s(t)\,dt = S(0), \qquad E_s = \int_{-\infty}^{\infty} |s(t)|^2\,dt = \int_{-\infty}^{\infty} |S(f)|^2\,df \]</li>
    <li><strong>Ortogonalite vs. Ortonormallik:</strong> \(\int_T \varphi_m(t)\varphi_n^*(t)\,dt = 0\) (\(m \neq n\)) ise <em>orthogonal</em>; ek olarak \(m = n\)’de sonuç tam \(1\) ise <em>orthonormal</em>! (Kompleks eşlenik \(*\) asla unutulmaz!)</li>
  </ol>
</div>

<!-- ==================== AUFGABE 3.10 ==================== -->
<article class="aufgabe-card" id="a3-10">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.10 — Üçgen Darbenin FT’si (Λ(t) ∘─● si²(πf)) ve FT → FR Geçişi (T = 2)</div>
    <span class="page-ref">Kitap S. 12 (PDF s. 18) • Çözüm S. 52 (PDF s. 58)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>a)</strong> \([-1, 1]\) aralığında tepe değeri \(1\) olan simetrik üçgen darbe \(s(t) = \Lambda(t)\)’nin Fourier dönüşümü \(S(f)\)’yi belirleyiniz.<br />
    <strong>b)</strong> Bu \(s(t)\) darbesi \(T = 2\) periyoduyla tekrarlanarak \(s_p(t)\) elde ediliyor. \(S(f)\) içinde \(f \to kF\) (kitapta \(nF\), \(F = \frac{1}{T}\)) geçişini yaparak \(s_p(t)\)’nin Fourier serisi katsayıları \(S_p(k)\)’yı bulunuz.</p>
  </div>

  <!-- SVG: AUFGABE 3.10 -->
  <div class="diagram-box">
    <svg viewBox="0 0 740 160" width="740" height="160" aria-label="Aufgabe 3.10 üçgen darbe Λ(t) ve spektrumu si^2(πf) ile T=2 periyodik örnekleme">
      <defs>
        <marker id="u3-arr-a310" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Sol: Λ(t) -->
      <text x="155" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) Üçgen Darbe s(t) = Λ(t)</text>
      <line x1="25" y1="126" x2="290" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a310)" />
      <line x1="155" y1="140" x2="155" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a310)" />
      <polyline points="45,126 95,126 155,48 215,126 265,126" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />
      <text x="95" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="215" y="140" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+1</text>
      <text x="148" y="52" text-anchor="end" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="285" y="139" text-anchor="end" font-size="10" fill="var(--text-muted)">t</text>

      <!-- Sağ: S(f) = si^2(πf) + örneklenen S_p(k) = (1/2)S(k/2) -->
      <text x="530" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">S(f) = si²(πf) ≥ 0 &amp; b) S_p(k) = ½ S(k/2) (k çift: 0!)</text>
      <line x1="340" y1="126" x2="720" y2="126" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a310)" />
      <line x1="530" y1="140" x2="530" y2="30" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a310)" />
      <!-- si^2 curve (always >= 0, zeros at f = +-1, +-2 => step 60px per 1 Hz) -->
      <path d="M 380 126 Q 395 123, 410 126 Q 440 116, 470 126 Q 495 122, 510 72 Q 520 46, 530 46 Q 540 46, 550 72 Q 565 122, 590 126 Q 620 116, 650 126 Q 665 123, 680 126" fill="none" stroke="var(--accent-green)" stroke-width="2.2" />
      <!-- Sampled lines at f = k/2 (step 30px): k=0 (1), k=+-1 (0.405), k=+-2 (0), k=+-3 (0.045) -->
      <line x1="530" y1="126" x2="530" y2="46" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="3,2" /><circle cx="530" cy="46" r="3.2" fill="var(--accent-amber)" />
      <line x1="500" y1="126" x2="500" y2="94" stroke="var(--accent-amber)" stroke-width="2" /><circle cx="500" cy="94" r="3" fill="var(--accent-amber)" />
      <line x1="560" y1="126" x2="560" y2="94" stroke="var(--accent-amber)" stroke-width="2" /><circle cx="560" cy="94" r="3" fill="var(--accent-amber)" />
      <circle cx="470" cy="126" r="3" fill="var(--accent-red)" />
      <circle cx="590" cy="126" r="3" fill="var(--accent-red)" />
      <line x1="440" y1="126" x2="440" y2="122" stroke="var(--accent-amber)" stroke-width="2" /><circle cx="440" cy="122" r="2.8" fill="var(--accent-amber)" />
      <line x1="620" y1="126" x2="620" y2="122" stroke="var(--accent-amber)" stroke-width="2" /><circle cx="620" cy="122" r="2.8" fill="var(--accent-amber)" />
      <text x="560" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">½</text>
      <text x="590" y="140" text-anchor="middle" font-size="9" fill="var(--accent-red)">1 (k=2)</text>
      <text x="650" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="715" y="139" text-anchor="end" font-size="10" fill="var(--text-muted)">f</text>
    </svg>
    <div class="diagram-caption">Şekil 3.10: si²(πf) daima negatif olmayandır; T=2 periyodikleştirme S(f)’yi f = k/2 noktalarında örnekler (k=±2,±4’te sıfır!).</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Parçalı FT İntegrali ve Kısmi İntegrasyon">
      <p>Üçgen darbenin parçalı tanımı: \(-1 \le t \le 0\) için \(s(t) = t + 1\), \(0 \le t \le 1\) için \(s(t) = 1 - t\), dışarıda \(0\). Kısaltma olarak \(\alpha = j2\pi f\) (\(f \neq 0\)) kullanalım:</p>
      \[ S(f) = \int_{-\infty}^{\infty} s(t)e^{-j2\pi ft}\,dt = \underbrace{\int_{-1}^{0} (t + 1)e^{-\alpha t}\,dt}_{J_1} + \underbrace{\int_{0}^{1} (1 - t)e^{-\alpha t}\,dt}_{J_2} \]
      <p><strong>\(J_1\) hesabı</strong> (\(u = t+1 \implies u' = 1\); \(v' = e^{-\alpha t} \implies v = -\frac{e^{-\alpha t}}{\alpha}\)):</p>
      \[ \begin{aligned} J_1 &= \left[-(t+1)\frac{e^{-\alpha t}}{\alpha}\right]_{-1}^{0} + \frac{1}{\alpha}\int_{-1}^{0} e^{-\alpha t}\,dt \\ &= \left(-\frac{1}{\alpha} - 0\right) + \frac{1}{\alpha}\left[-\frac{e^{-\alpha t}}{\alpha}\right]_{-1}^{0} = -\frac{1}{\alpha} - \frac{1}{\alpha^2} + \frac{e^{\alpha}}{\alpha^2} \end{aligned} \]
      <p><strong>\(J_2\) hesabı</strong> (\(u = 1-t \implies u' = -1\); \(v' = e^{-\alpha t} \implies v = -\frac{e^{-\alpha t}}{\alpha}\)):</p>
      \[ \begin{aligned} J_2 &= \left[-(1-t)\frac{e^{-\alpha t}}{\alpha}\right]_{0}^{1} - \frac{1}{\alpha}\int_{0}^{1} e^{-\alpha t}\,dt \\ &= \left(0 - \left(-\frac{1}{\alpha}\right)\right) - \frac{1}{\alpha}\left[-\frac{e^{-\alpha t}}{\alpha}\right]_{0}^{1} = +\frac{1}{\alpha} + \frac{e^{-\alpha}}{\alpha^2} - \frac{1}{\alpha^2} \end{aligned} \]
      <p>Şimdi \(J_1 + J_2\) topluyoruz: \(-\frac{1}{\alpha}\) ile \(+\frac{1}{\alpha}\) birbirini götürür!</p>
      \[ S(f) = \frac{e^{\alpha} + e^{-\alpha} - 2}{\alpha^2} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki integralde zıt işaretli \(\mp\frac{1}{\alpha}\) terimleri sıfırlandı ve geriye saf çift bir ifade olan \(e^{\alpha} + e^{-\alpha} - 2\) kaldı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (a) Devam: Yarım Açı Özdeşliği ile si²(πf) Sonucu">
      <p>\(\alpha = j2\pi f\) (\(\implies \alpha^2 = -(2\pi f)^2\)) ve Euler \(e^{j2\pi f} + e^{-j2\pi f} = 2\cos(2\pi f)\) yerine koyalım:</p>
      \[ S(f) = \frac{2\cos(2\pi f) - 2}{-(2\pi f)^2} = \frac{2}{(2\pi f)^2}\bigl[1 - \cos(2\pi f)\bigr] \]
      <p>Şimdi trigonometrik yarım açı özdeşliğini (sıfırdan: \(\cos(2\theta) = 1 - 2\sin^2\theta \implies 1 - \cos(2\theta) = 2\sin^2\theta\), burada \(\theta = \pi f = \frac{2\pi f}{2}\)) uyguluyoruz:</p>
      \[ S(f) = \frac{2}{(2\pi f)^2}\cdot 2\sin^2\!\left(\frac{2\pi f}{2}\right) = \frac{4\sin^2(\pi f)}{4\pi^2 f^2} = \frac{\sin^2(\pi f)}{(\pi f)^2} = \mathbf{\operatorname{si}^2(\pi f)} \]
      <p>\(f = 0\) kontrolü: \(S(0) = \int_{-1}^{1}\Lambda(t)\,dt = \frac{1}{2}\cdot 2\cdot 1 = 1 = \operatorname{si}^2(0)\). ✓</p>
      <p><em>Faltungssatz (Konvolüsyon Teoremi) ile 2 saniyelik çapraz kontrol:</em> \(\Lambda(t) = \operatorname{rect}(t)\ast\operatorname{rect}(t) \fcorr \operatorname{si}(\pi f)\cdot\operatorname{si}(\pi f) = \operatorname{si}^2(\pi f)\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Resmi PDF S. 52’deki tam cebirsel yolu (\(\frac{2}{(2\pi f)^2}[1-\cos(2\pi f)] \to \operatorname{si}^2(\pi f)\)) hiç adım atlamadan açtık ve konvolüsyon teoremiyle doğruladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (b): T = 2 Periyodikleştirme ile S_p(k) (Aufgabe 3.6 ile Aynı!)">
      <p>\(s(t)\) darbesi \([-1, 1]\) dışında sıfır olduğu için \(T = 2\) ile tekrarlandığında (\(s_p(t) = s(t)\ast\sum_{n=-\infty}^{\infty}\delta(t - nT)\)) komşu darbeler birbirine taşmaz ve \([-\frac{T}{2}, \frac{T}{2}] = [-1, 1]\) üzerinde \(s_p(t) = s(t)\) olur!</p>
      \[ S_p(k) = \frac{1}{T}\int_{-T/2}^{T/2} s_p(t)e^{-j2\pi kFt}\,dt = \frac{1}{T}\int_{-\infty}^{\infty} s(t)e^{-j2\pi kFt}\,dt = \mathbf{\frac{1}{T}\,S(kF)} \qquad \left(F = \frac{1}{T} = \frac{1}{2}\right) \]
      <p>\(k \neq 0\) için \(2\pi kF = 2\pi k\cdot\frac{1}{2} = \pi k\) ve \(\cos(\pi k) = (-1)^k\) yerine yazalım:</p>
      \[ S_p(k) = \frac{1}{2}\cdot\frac{2}{(\pi k)^2}\bigl(1 - \cos(\pi k)\bigr) = \mathbf{\frac{1 - (-1)^k}{(\pi k)^2}} = \frac{1}{2}\operatorname{si}^2\!\left(\frac{\pi k}{2}\right) \qquad (k \neq 0) \]
      <p>\(k = 0\) için: \(S_p(0) = \frac{1}{2}S(0) = \mathbf{\frac{1}{2}}\). (Aufgabe 3.6(c) ile birebir aynı sonuç!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> FT → FR kuralı \(S_p(k) = \frac{1}{T}S(kF)\) sayesinde Aufgabe 3.6’da sayfalarca yaptığımız integrali tek satırda yeniden ürettik!</div>
    </div>
  </div>
</article>

<!-- ==================== AUFGABE 3.11 ==================== -->
<article class="aufgabe-card" id="a3-11">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.11 — Temel Dikdörtgen Darbenin FT’si (rect(t) ∘─● si(πf))</div>
    <span class="page-ref">Kitap S. 12 (PDF s. 18) • Çözüm S. 52 (PDF s. 58)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(-\frac{1}{2} \le t \le \frac{1}{2}\) aralığında \(1\) değerini alan \(s(t) = \operatorname{rect}(t)\) dikdörtgen darbesinin Fourier dönüşümü \(S(f)\)’yi hesaplayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1: FT İntegralinin Kurulması ve f = 0 Durumu">
      <p>\(\operatorname{rect}(t)\) yalnızca \([-\frac{1}{2}, \frac{1}{2}]\) üzerinde \(1\), dışında \(0\)’dır:</p>
      \[ S(f) = \int_{-\infty}^{\infty} \operatorname{rect}(t)\,e^{-j2\pi ft}\,dt = \int_{-1/2}^{1/2} 1 \cdot e^{-j2\pi ft}\,dt \]
      <p>\(f = 0\) durumunda integrant \(e^0 = 1\) olduğundan bölme yapmadan doğrudan:</p>
      \[ S(0) = \int_{-1/2}^{1/2} 1\,dt = \frac{1}{2} - \left(-\frac{1}{2}\right) = \mathbf{1} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(f=0\) noktasında payda \(-j2\pi f = 0\) olacağından bu özel noktayı baştan ayrı hesapladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: f ≠ 0 İntegrali ve Euler Sinüs Dönüşümü">
      <p>\(\int e^{ct}\,dt = \frac{e^{ct}}{c}\) kuralını \(c = -j2\pi f\) ile uygulayalım:</p>
      \[ \begin{aligned} S(f) &= \left[\frac{e^{-j2\pi ft}}{-j2\pi f}\right]_{-1/2}^{1/2} = \frac{1}{-j2\pi f}\Bigl(e^{-j\pi f} - e^{+j\pi f}\Bigr) \\ &= \frac{1}{j2\pi f}\Bigl(e^{+j\pi f} - e^{-j\pi f}\Bigr) = \frac{2j\sin(\pi f)}{j2\pi f} = \frac{\sin(\pi f)}{\pi f} = \mathbf{\operatorname{si}(\pi f)} \end{aligned} \]
      <p><em>Özet temel çift:</em> \(\boxed{\operatorname{rect}(t) \fcorr \operatorname{si}(\pi f)}\) (ve zaman ölçeklemesiyle \(\operatorname{rect}\bigl(\frac{t}{T}\bigr) \fcorr |T|\operatorname{si}(\pi f T)\)).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> ET3’ün en çok kullanılan dönüşüm çiftini sıfırdan kanıtladık; ilk sıfır geçişlerinin \(f = \pm 1, \pm 2, \ldots\) tam sayılarında olduğuna dikkat et!</div>
    </div>
  </div>
</article>

<!-- ==================== AUFGABE 3.12 ==================== -->
<article class="aufgabe-card" id="a3-12">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.12 — Rampa Darbesi, Çift/Tek Ayrıştırma ile FT &amp; Genel Gerçel/Sanal İlişkisi</div>
    <span class="page-ref">Kitap S. 12–13 (PDF s. 18–19) • Çözüm S. 52–53 (PDF s. 58–59)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>a)</strong> \(-1 \le t \le 1\) aralığında \(s_0(t) = t\) (dışında \(0\)) olan tek rampa fonksiyonunun Fourier dönüşümü \(S_0(f)\)’yi hesaplayınız.<br />
    <strong>b)</strong> \(-1 \le t \le 1\) aralığında \((-1, 0)\)’dan \((0, \frac{1}{2})\)’den geçip \((+1, 1)\)’e çıkan \(s(t)\) fonksiyonunu \(s_g(t) = \frac{1}{2}[s(t)+s(-t)]\) ve \(s_u(t) = \frac{1}{2}[s(t)-s(-t)]\) olarak ayırınız.<br />
    <strong>c)</strong> \(s_g(t)\), \(s_u(t)\) ve bunların Fourier dönüşümleri \(S_g(f)\), \(S_u(f)\)’yi belirleyip süperpozisyonla \(S(f)\)’yi bulunuz.<br />
    <strong>d)</strong> Genel olarak gerçel \(s(t)\)’nin çift/tek parçaları ile \(S(f)\)’nin gerçel/sanal kısımları arasında hangi ilişki vardır?</p>
  </div>

  <!-- SVG: AUFGABE 3.12 -->
  <div class="diagram-box">
    <svg viewBox="0 0 760 155" width="760" height="155" aria-label="Aufgabe 3.12 rampa sinyali s(t) = sg(t) + su(t) ayrıştırması">
      <defs>
        <marker id="u3-arr-a312" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- s(t) -->
      <text x="115" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">s(t) = ½(1+t)·rect(t/2)</text>
      <line x1="20" y1="108" x2="215" y2="108" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a312)" />
      <line x1="115" y1="138" x2="115" y2="28" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a312)" />
      <polyline points="35,108 65,108 165,48 165,108 200,108" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="65" y="122" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="165" y="122" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+1</text>
      <text x="109" y="81" text-anchor="end" font-size="9" fill="var(--text-muted)">½</text>
      <text x="109" y="52" text-anchor="end" font-size="9" fill="var(--text-muted)">1</text>

      <text x="242" y="90" text-anchor="middle" font-size="18" font-weight="800" fill="var(--text-muted)">=</text>

      <!-- s_g(t) -->
      <text x="380" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">s_g(t) = ½ rect(t/2) ∘─● si(2πf)</text>
      <line x1="275" y1="108" x2="485" y2="108" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a312)" />
      <line x1="380" y1="138" x2="380" y2="28" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a312)" />
      <polyline points="295,108 330,108 330,78 430,78 430,108 465,108" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
      <text x="330" y="122" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="430" y="122" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+1</text>
      <text x="374" y="75" text-anchor="end" font-size="9.5" fill="var(--accent-green)">½</text>

      <text x="510" y="90" text-anchor="middle" font-size="18" font-weight="800" fill="var(--text-muted)">+</text>

      <!-- s_u(t) -->
      <text x="645" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">s_u(t) = ½ s₀(t) ∘─● ½ S₀(f)</text>
      <line x1="540" y1="108" x2="745" y2="108" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a312)" />
      <line x1="645" y1="145" x2="645" y2="28" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3-arr-a312)" />
      <polyline points="560,108 595,108 595,138 695,78 695,108 730,108" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" />
      <text x="595" y="100" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="695" y="122" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+1</text>
      <text x="639" y="80" text-anchor="end" font-size="9" fill="var(--accent-amber)">+½</text>
      <text x="652" y="142" font-size="9" fill="var(--accent-amber)">−½</text>
    </svg>
    <div class="diagram-caption">Şekil 3.12: Rampa darbesi s(t), çift bir dikdörtgen s_g(t) ile tek bir s₀(t)/2 rampasının toplamına ayrılır!</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Tek Rampa s₀(t) = t·rect(t/2) İçin S₀(f) Hesabı">
      <p>Önce \(f = 0\) değeri: \(S_0(0) = \int_{-1}^{1} t\,dt = \bigl[\frac{t^2}{2}\bigr]_{-1}^{1} = \frac{1}{2} - \frac{1}{2} = \mathbf{0}\) (tek fonksiyonun alanı sıfırdır!).</p>
      <p>Şimdi \(f \neq 0\) için \(\alpha = j2\pi f\) kısaltmasıyla kısmi integrasyon (\(u=t \implies u'=1\), \(v'=e^{-\alpha t} \implies v=-\frac{e^{-\alpha t}}{\alpha}\)) uygulayalım:</p>
      \[ \begin{aligned} S_0(f) &= \int_{-1}^{1} t\,e^{-\alpha t}\,dt = \left[-t\frac{e^{-\alpha t}}{\alpha}\right]_{-1}^{1} + \frac{1}{\alpha}\int_{-1}^{1} e^{-\alpha t}\,dt \\ &= \left(-\frac{1\cdot e^{-\alpha}}{\alpha} - \left(-\frac{(-1)\cdot e^{+\alpha}}{\alpha}\right)\right) + \frac{1}{\alpha}\left[-\frac{e^{-\alpha t}}{\alpha}\right]_{-1}^{1} \\ &= -\frac{e^{-\alpha} + e^{+\alpha}}{\alpha} + \frac{e^{+\alpha} - e^{-\alpha}}{\alpha^2} \end{aligned} \]
      <p><em>İşaretlere dikkat!</em> Alt sınırda \(-(-1) = +1\), çıkarma yapınca \(-( +e^{\alpha}/\alpha) = -e^{\alpha}/\alpha\) çıktı! Şimdi \(\alpha = j2\pi f\) (\(\frac{-1}{j} = +j\), \(\alpha^2 = -(2\pi f)^2\)), \(e^{j2\pi f}+e^{-j2\pi f}=2\cos(2\pi f)\) ve \(e^{j2\pi f}-e^{-j2\pi f}=2j\sin(2\pi f)\) koyalım:</p>
      \[ S_0(f) = -\frac{2\cos(2\pi f)}{j2\pi f} + \frac{2j\sin(2\pi f)}{-(2\pi f)^2} = \mathbf{j\left[\frac{2\cos(2\pi f)}{2\pi f} - \frac{2\sin(2\pi f)}{(2\pi f)^2}\right]}, \qquad S_0(0) = 0 \]
      <p><em>Kontrol:</em> \(S_0(f)\) tamamen <strong>sanal</strong> ve <strong>tek</strong> bir fonksiyondur (\(S_0(-f) = -S_0(f)\))! ✓</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Alt sınırdaki üçlü eksi işaretini tek tek açtık. İkinci kontrol: frekansta türev kuralı \(t\cdot\operatorname{rect}(t/2) \fcorr \frac{j}{2\pi}\frac{d}{df}[2\operatorname{si}(2\pi f)]\) da birebir aynı formülü verir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b) ve (c): s(t)’nin Ayrıştırılması ve Süperpozisyonla S(f)">
      <p>\(-1 \le t \le 1\) aralığında \((-1,0)\) ve \((1,1)\) noktalarından geçen doğru: \(s(t) = \frac{1}{2}(1 + t)\operatorname{rect}\bigl(\frac{t}{2}\bigr)\). Zaman aynası: \(s(-t) = \frac{1}{2}(1 - t)\operatorname{rect}\bigl(\frac{t}{2}\bigr)\) (çünkü \(\operatorname{rect}\) çifttir!).</p>
      <p>Çift ve tek parçalar:</p>
      \[ s_g(t) = \frac{1}{2}\bigl[s(t) + s(-t)\bigr] = \frac{1}{2}\left[\frac{1+t}{2} + \frac{1-t}{2}\right]\operatorname{rect}\!\left(\frac{t}{2}\right) = \mathbf{\frac{1}{2}\operatorname{rect}\!\left(\frac{t}{2}\right)} \]
      \[ s_u(t) = \frac{1}{2}\bigl[s(t) - s(-t)\bigr] = \frac{1}{2}\left[\frac{1+t}{2} - \frac{1-t}{2}\right]\operatorname{rect}\!\left(\frac{t}{2}\right) = \mathbf{\frac{1}{2}\,t\cdot\operatorname{rect}\!\left(\frac{t}{2}\right) = \frac{1}{2}\,s_0(t)} \]
      <p>Şimdi her iki parçanın Fourier dönüşümünü (Aufgabe 3.11 ölçeklemesi \(\operatorname{rect}(t/a) \fcorr |a|\operatorname{si}(\pi a f)\) ile \(a=2\), ve şık (a) sonucuyla) yazıp toplayalım:</p>
      \[ s_g(t) = \frac{1}{2}\operatorname{rect}\!\left(\frac{t}{2}\right) \fcorr S_g(f) = \frac{1}{2}\cdot 2\operatorname{si}(2\pi f) = \mathbf{\operatorname{si}(2\pi f)} \]
      \[ s_u(t) = \frac{1}{2}s_0(t) \fcorr S_u(f) = \mathbf{\frac{1}{2}S_0(f)} = j\left[\frac{\cos(2\pi f)}{2\pi f} - \frac{\sin(2\pi f)}{(2\pi f)^2}\right] \]
      \[ \implies \mathbf{S(f) = S_g(f) + S_u(f) = \operatorname{si}(2\pi f) + j\left[\frac{\cos(2\pi f)}{2\pi f} - \frac{\sin(2\pi f)}{(2\pi f)^2}\right]} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> FT doğrusal bir dönüşüm olduğu için \(s(t) = s_g + s_u\) toplamının dönüşümünü parçaların dönüşümlerinin toplamı olarak doğrudan yazdık; yeni bir integral almaya gerek kalmadı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (d): Gerçel Sinyallerde Genel Çift/Tek ↔ Re/Im İlişkisi">
      <p>Herhangi bir gerçel \(s(t) = s_g(t) + s_u(t)\) için \(e^{-j2\pi ft} = \cos(2\pi ft) - j\sin(2\pi ft)\) açılınca tek integrantların \((-\infty, \infty)\) integrali sıfır olur:</p>
      \[ S(f) = \int_{-\infty}^{\infty} \bigl[s_g(t) + s_u(t)\bigr]\bigl[\cos(2\pi ft) - j\sin(2\pi ft)\bigr]\,dt = \underbrace{\int_{-\infty}^{\infty} s_g(t)\cos(2\pi ft)\,dt}_{=\,S_g(f)\,=\,\Re\{S(f)\}} + j\underbrace{\left(-\int_{-\infty}^{\infty} s_u(t)\sin(2\pi ft)\,dt\right)}_{=\,S_u(f)/j\,=\,\Im\{S(f)\}} \]
      <ul>
        <li><strong>\(\mathbf{s_g(t) \fcorr \Re\{S(f)\}}\):</strong> Çift zaman kısmı, spektrumun <strong>gerçel ve çift</strong> kısmını üretir (\(\Re\{S(-f)\} = \Re\{S(f)\}\)).</li>
        <li><strong>\(\mathbf{s_u(t) \fcorr j\Im\{S(f)\}}\):</strong> Tek zaman kısmı, spektrumun <strong>saf sanal ve tek</strong> kısmını üretir (\(\Im\{S(-f)\} = -\Im\{S(f)\}\)).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Şık (c)’de bulduğumuz \(S_g(f) = \operatorname{si}(2\pi f)\) (çift reel) ve \(S_u(f) = \frac{1}{2}S_0(f)\) (tek saf sanal) sonucu, bu genel teoremin birebir somut örneğidir!</div>
    </div>
  </div>
</article>

<!-- ==================== AUFGABE 3.13 ==================== -->
<article class="aufgabe-card" id="a3-13">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.13 — Ters Fourier Dönüşümü (IFT), Sinyal Alanı S(0) ve Parseval Enerjisi E_s</div>
    <span class="page-ref">Kitap S. 13 (PDF s. 19) • Çözüm S. 53 (PDF s. 59)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>\(-1 \le f \le 1\) aralığında yüksekliği \(\frac{1}{2}\) olan (dışında \(0\)) dikdörtgen spektrum \(S(f) = \frac{1}{2}\operatorname{rect}\bigl(\frac{f}{2}\bigr)\) veriliyor.<br />
    <strong>a)</strong> Ters Fourier dönüşümüyle \(s(t)\) zaman fonksiyonunu bulunuz.<br />
    <strong>b)</strong> \(s(t)\) zaman fonksiyonunun altındaki alan \(\int_{-\infty}^{\infty} s(t)\,dt\) kaçtır?<br />
    <strong>c)</strong> \(s(t)\) zaman fonksiyonunun enerjisi \(E_s = \int_{-\infty}^{\infty}|s(t)|^2\,dt\) kaçtır?</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a): Ters Fourier Dönüşümü (IFT) ile s(t)">
      <p>Ters Fourier dönüşümünde üstelde <strong>artı (\(+\))</strong> işareti vardır! \(S(f) = \frac{1}{2}\) yalnızca \([-1, 1]\)’dedir:</p>
      \[ s(t) = \int_{-\infty}^{\infty} S(f)\,e^{+j2\pi ft}\,df = \int_{-1}^{1} \frac{1}{2}\,e^{j2\pi ft}\,df \]
      <p>\(t = 0\) için: \(s(0) = \frac{1}{2}\cdot(1 - (-1)) = 1\). \(t \neq 0\) için:</p>
      \[ s(t) = \frac{1}{2}\left[\frac{e^{j2\pi ft}}{j2\pi t}\right]_{-1}^{1} = \frac{1}{4j\pi t}\Bigl(e^{j2\pi t} - e^{-j2\pi t}\Bigr) = \frac{2j\sin(2\pi t)}{4j\pi t} = \mathbf{\frac{\sin(2\pi t)}{2\pi t} = \operatorname{si}(2\pi t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikkat et: \(S(f) = \frac{1}{2}\operatorname{rect}(\frac{f}{2})\) spektrumunun genişliği \(2\), yüksekliği \(\frac{1}{2}\); ikisinin çarpımı \(1\) olduğu için \(s(0) = 1\) çıktı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (b): İntegral Almadan Alan Hesabı (S(0) Kuralı!)">
      <p>\(\int_{-\infty}^{\infty}\frac{\sin(2\pi t)}{2\pi t}\,dt\) integralini doğrudan çözmek çok zordur; oysa FT tanımında \(f = 0\) koyduğumuz anda:</p>
      \[ S(f) = \int_{-\infty}^{\infty} s(t)\,e^{-j2\pi ft}\,dt \xrightarrow{f = 0} \int_{-\infty}^{\infty} s(t)\,dt = S(0) = \frac{1}{2}\operatorname{rect}(0) = \mathbf{\frac{1}{2}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> FT’nin \(f=0\) değeri her zaman zaman sinyalinin toplam alanına eşittir! Tek satırda kesin sonuç!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (c): Sinyal Enerjisi E_s (İki Eşdeğer Yol: Parseval &amp; Faltung!)">
      <p><strong>1. Yol (En Hızlı — Parseval Enerji Teoremi):</strong></p>
      \[ E_s = \int_{-\infty}^{\infty} |s(t)|^2\,dt = \int_{-\infty}^{\infty} |S(f)|^2\,df = \int_{-1}^{1}\left(\frac{1}{2}\right)^2 df = \int_{-1}^{1}\frac{1}{4}\,df = \frac{1}{4}\cdot\bigl(1 - (-1)\bigr) = \mathbf{\frac{1}{2}} \]
      <p><strong>2. Yol (Resmi PDF S. 53 Çözümü — \(t=0\)’da Faltung):</strong></p>
      <p>\(s(t) = \operatorname{si}(2\pi t)\) <strong>çift</strong> (\(s(-\tau) = s(\tau)\)) olduğu için \(E_s = \int_{-\infty}^{\infty} s(\tau)s(0-\tau)\,d\tau = \bigl[s(t) \ast s(t)\bigr]_{t=0}\) yazılabilir. Frekansta konvolüsyon çarpıma dönüşür ve \(\operatorname{rect}^2 = \operatorname{rect}\) olduğundan:</p>
      \[ s(t) \ast s(t) \fcorr S(f)\cdot S(f) = \frac{1}{4}\operatorname{rect}^2\!\left(\frac{f}{2}\right) = \frac{1}{4}\operatorname{rect}\!\left(\frac{f}{2}\right) = \frac{1}{2}S(f) \rcorr \frac{1}{2}s(t) = \frac{1}{2}\operatorname{si}(2\pi t) \]
      <p>\(t = 0\) yerine koyunca: \(E_s = \left.\frac{1}{2}\operatorname{si}(2\pi t)\right|_{t=0} = \frac{1}{2}\cdot 1 = \mathbf{\frac{1}{2}}\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem sınavda 10 saniyede çözdüren Parseval yöntemini hem de resmi çözüm föyündeki akıllıca konvolüsyon numarasını gösterdik — iki yol da \(\frac{1}{2}\) veriyor!</div>
    </div>
  </div>
</article>

<!-- ==================== AUFGABE 3.14 ==================== -->
<article class="aufgabe-card" id="a3-14">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.14 — Ortogonalite, Ortonormallik &amp; Genelleştirilmiş Parseval İspatı</div>
    <span class="page-ref">Kitap S. 13–14 (PDF s. 19–20) • Çözüm S. 53 (PDF s. 59)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>a)</strong> \(T = \frac{1}{F}\) uzunluklu bir aralık üzerinden ve \(m, n \in \mathbb{N}\) için hesaplayınız:<br />
    (i) \(\displaystyle\int_T \sin(2\pi mFt)\sin(2\pi nFt)\,dt\) &qquad (ii) \(\displaystyle\int_T e^{j2\pi mFt}e^{-j2\pi nFt}\,dt\)<br />
    <strong>b)</strong> (i) (a)’daki örnekleri \(\{\varphi_k(t)\}\) fonksiyon sistemleri olarak tanımlayıp \([T]\) üzerinde <em>orthogonal</em> ve <em>orthonormal</em> olup olmadıklarını belirleyiniz.<br />
    (ii) Ortonormal \(\varphi_k(t)\) ve kompleks \(c_k\) ile \(s(t) = \sum_k c_k\varphi_k(t)\) için genel \(\displaystyle\int_T |s(t)|^2\,dt = \sum_k |c_k|^2\) eşitliğini ispatlayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item revealed" data-step-title="Adım 1 — Şık (a)(i): sin(2πmFt)·sin(2πnFt) İntegrali">
      <p>Önce sıfırdan çarpımdan toplama trigonometrik özdeşliğini kuralım: \(\cos(A-B) = \cos A\cos B + \sin A\sin B\) ve \(\cos(A+B) = \cos A\cos B - \sin A\sin B\) eşitliklerini çıkarıp \(2\)’ye bölersek:</p>
      \[ \sin A\sin B = \frac{1}{2}\bigl[\cos(A - B) - \cos(A + B)\bigr] \]
      <p>\(A = 2\pi mFt\) ve \(B = 2\pi nFt\) ile integral (örneğin \([0, T]\) üzerinden):</p>
      \[ I_{\sin} = \frac{1}{2}\int_0^T \Bigl[\cos\bigl(2\pi(m-n)Ft\bigr) - \cos\bigl(2\pi(m+n)Ft\bigr)\Bigr]\,dt \]
      <p>Herhangi bir sıfır olmayan \(r \in \mathbb{Z}\setminus\{0\}\) tam sayısı için \(\int_0^T \cos(2\pi rFt)\,dt = \bigl[\frac{\sin(2\pi rFt)}{2\pi rF}\bigr]_0^T = \frac{\sin(2\pi r) - \sin(0)}{2\pi rF} = 0\) (tam periyotlarda kosinüsün alanı sıfırdır!). Şimdi tüm \(m, n \in \mathbb{N}\) durumlarını ayıralım:</p>
      <ul>
        <li><strong>\(m \neq n\):</strong> Hem \(m-n \neq 0\) hem \(m+n &gt; 0\) olduğundan iki kosinüs integrali de \(0 \implies I_{\sin} = \mathbf{0}\).</li>
        <li><strong>\(m = n = 0\):</strong> \(\sin(0) = 0 \implies I_{\sin} = \mathbf{0}\).</li>
        <li><strong>\(m = n \neq 0\):</strong> Birinci terimde \(\cos(0) = 1\), ikinci terimde \(m+n = 2m \neq 0\) olduğundan integral \(0\). Kalan:
          \[ I_{\sin} = \frac{1}{2}\int_0^T 1\,dt = \mathbf{\frac{T}{2}} \]</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Toplama-çıkarma özdeşliği çarpımı iki basit kosinüse böldü; \(m=n\neq 0\) durumunda ilk kosinüs \(1\) sabit fonksiyonuna dönüştü!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık (a)(ii): Kompleks Üstel İntegral e^(j2πmFt)·e^(-j2πnFt)">
      <p>Üstleri toplayıp \([-T/2, T/2]\) üzerinden integre edelim (\(F = 1/T\)):</p>
      \[ I_{\exp} = \int_{-T/2}^{T/2} e^{j2\pi mFt}\,e^{-j2\pi nFt}\,dt = \int_{-T/2}^{T/2} e^{j2\pi(m-n)Ft}\,dt \]
      <ul>
        <li><strong>\(m = n\):</strong> \(e^0 = 1 \implies I_{\exp} = \int_{-T/2}^{T/2} 1\,dt = \mathbf{T}\).</li>
        <li><strong>\(m \neq n\):</strong>
          \[ \begin{aligned} I_{\exp} &= \left[\frac{e^{j2\pi(m-n)Ft}}{j2\pi(m-n)F}\right]_{-T/2}^{T/2} = \frac{1}{j2\pi(m-n)F}\Bigl(e^{j\pi(m-n)} - e^{-j\pi(m-n)}\Bigr) \\ &= \frac{2j\sin\bigl(\pi(m-n)\bigr)}{j2\pi(m-n)\cdot\frac{1}{T}} = T\cdot\frac{\sin\bigl(\pi(m-n)\bigr)}{\pi(m-n)} = T\operatorname{si}\bigl(\pi(m-n)\bigr) = \mathbf{0} \end{aligned} \]
          (\(m - n \in \mathbb{Z}\setminus\{0\}\) olduğu için \(\sin(\pi(m-n)) = 0\)!)</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu sonuç tam olarak Fourier serisinin temel analiz formülünü mümkün kılan ortogonalite ilişkisidir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık (b)(i) ve (b)(ii): Ortogonal/Ortonormal Kararı &amp; Parseval İspatı">
      <p><strong>(b)(i) Sistem tanımları ve kontrol:</strong></p>
      <ul>
        <li>\(\varphi_k(t) = \sin(2\pi kFt)\) (\(k \in \mathbb{N}\setminus\{0\}\), gerçel olduğundan \(\varphi_n^* = \varphi_n\)): \(m \neq n\) için \(0\), \(m = n\) için \(\frac{T}{2} \neq 1\) (genel \(T\) için) \(\implies\) <strong>orthogonal, fakat orthonormal DEĞİL!</strong> (Ortonormal yapmak için \(\sqrt{\frac{2}{T}}\sin(2\pi kFt)\) şeklinde normlanır.)</li>
        <li>\(\varphi_k(t) = e^{j2\pi kFt}\) (\(\varphi_n^*(t) = e^{-j2\pi nFt}\)): \(m \neq n\) için \(0\), \(m = n\) için \(T \neq 1\) \(\implies\) <strong>orthogonal, fakat orthonormal DEĞİL!</strong> (Ortonormal yapmak için \(\frac{1}{\sqrt{T}}e^{j2\pi kFt}\) şeklinde normlanır.)</li>
      </ul>
      <p><strong>(b)(ii) Genelleştirilmiş Parseval İspatı (kompleks \(c_k\) ve ortonormal \(\varphi_k\)):</strong></p>
      <p>Kompleks bir fonksiyonun mutlak karesi \(|s(t)|^2 = s(t)\cdot s^*(t)\)’dir. İki toplamı çarparken indislerin karışmaması için farklı kukla indisler (\(i\) ve \(k\)) seçeriz:</p>
      \[ s(t) = \sum_i c_i\varphi_i(t), \qquad s^*(t) = \sum_k c_k^*\varphi_k^*(t) \]
      <p>İntegralin içine yerleştirip sonlu/yakınsak toplamlarda integral ile toplamın yerini değiştirelim:</p>
      \[ \begin{aligned} \int_T |s(t)|^2\,dt &= \int_T \left(\sum_i c_i\varphi_i(t)\right)\left(\sum_k c_k^*\varphi_k^*(t)\right)dt \\ &= \sum_i \sum_k c_i c_k^* \underbrace{\int_T \varphi_i(t)\varphi_k^*(t)\,dt}_{=\,\delta_{ik}\,=\,\begin{cases} 1, & i = k \\ 0, & i \neq k \end{cases}} \end{aligned} \]
      <p>Ortonormallik koşulu gereği \(i \neq k\) olan tüm çapraz terimler sıfırlanır; iç toplamda yalnızca \(k = i\) terimi kalır ve \(c_i c_i^* = |c_i|^2\) olur:</p>
      \[ \int_T |s(t)|^2\,dt = \sum_i c_i c_i^* \cdot 1 = \mathbf{\sum_i |c_i|^2 = \sum_k |c_k|^2} \qquad \text{(İspat tamamlandı!)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı \(k\) indisini iki toplamda birden yazsaydın çapraz terimleri kaybedip hatalı ispat yapardın; \(i\) ve \(k\) ayırarak Kronecker deltası \(\delta_{ik}\)’nın çapraz terimleri nasıl sildiğini kanıtladık! (Not: PDF s. 59 satır başında \(|s(t)|^2\) yerine küçük baskı hatasıyla \(s^2(t)\) yazmış; doğrusu soru metnindeki gibi \(|s(t)|^2\)’dir.)</div>
    </div>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK SORUSU 15 ==================== -->
<div class="practice-card" id="p3-15">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 15 (Soru Tipi 15 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p><strong>Bölüm A:</strong> Bir sinyalin Fourier spektrumu \(S(f) = 2\operatorname{rect}\!\left(\frac{f}{4}\right)\) (\(-2 \le f \le 2\) aralığında yüksekliği \(2\)) olarak veriliyor.<br />
  (i) Ters Fourier dönüşümüyle \(s(t)\)’yi bulunuz.<br />
  (ii) Hiç integral almadan \(\int_{-\infty}^{\infty} s(t)\,dt\) alanını ve Parseval ile \(E_s = \int_{-\infty}^{\infty}|s(t)|^2\,dt\) enerjisini hesaplayınız.<br />
  <strong>Bölüm B:</strong> \(w(t) = \operatorname{rect}\!\left(\frac{t}{2}\right)\) darbesi \(T = 4\) periyoduyla tekrarlanarak \(w_p(t)\) elde ediliyor. Önce \(W(f)\)’yi, sonra FT → FR kuralıyla \(W_p(k)\) katsayılarını bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Bölüm A’da IFT integrali \(\int_{-2}^{2} 2\,e^{+j2\pi ft}\,df\) olarak kurulur; alan \(S(0)\) ve enerji \(\int_{-2}^{2}|S(f)|^2\,df\) ile anında gelir!</div>
  <div class="hint-panel" data-hint-panel="2">Bölüm B’de zaman ölçeklemesi \(\operatorname{rect}(t/a) \fcorr |a|\operatorname{si}(\pi a f)\) (\(a=2\)) ve periyodikleştirme \(W_p(k) = \frac{1}{T}W(kF)\) (\(T=4,\; F=\frac{1}{4}\)) kullanılır.</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: \(s(t) = 8\operatorname{si}(4\pi t)\), Alan \(= 2\), Enerji \(E_s = 16\). Bölüm B’de \(W_p(k) = \frac{1}{2}\operatorname{si}(\frac{\pi k}{2})\) (yani \(W_p(0) = \frac{1}{2}\), \(W_p(\pm 2) = 0\)).</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A:</strong></p>
      <p>(i) \(t \neq 0\) için:</p>
      \[ s(t) = \int_{-2}^{2} 2\,e^{j2\pi ft}\,df = 2\left[\frac{e^{j2\pi ft}}{j2\pi t}\right]_{-2}^{2} = \frac{2\bigl(e^{j4\pi t} - e^{-j4\pi t}\bigr)}{j2\pi t} = \frac{2\cdot 2j\sin(4\pi t)}{j2\pi t} = \frac{2\sin(4\pi t)}{\pi t} = \mathbf{8\frac{\sin(4\pi t)}{4\pi t} = 8\operatorname{si}(4\pi t)} \]
      <p>(\(t=0\) kontrolü: \(\int_{-2}^{2} 2\,df = 2\cdot 4 = 8 = 8\operatorname{si}(0)\). ✓)</p>
      <p>(ii) Alan: \(\int_{-\infty}^{\infty} s(t)\,dt = S(0) = \mathbf{2}\). Enerji (Parseval): \(E_s = \int_{-2}^{2} 2^2\,df = 4\cdot\bigl(2 - (-2)\bigr) = \mathbf{16}\).</p>
      <p><strong>Bölüm B:</strong></p>
      <p>\(w(t) = \operatorname{rect}(\frac{t}{2})\) (\([-1, 1]\) üzerinde \(1\)) için \(W(f) = 2\operatorname{si}(2\pi f)\). \(T = 4\) (çakışma yok, çünkü destek uzunluğu \(2 \le 4\)) ve \(F = \frac{1}{4}\) ile:</p>
      \[ W_p(k) = \frac{1}{T}W(kF) = \frac{1}{4}\cdot 2\operatorname{si}\!\left(2\pi\cdot\frac{k}{4}\right) = \mathbf{\frac{1}{2}\operatorname{si}\!\left(\frac{\pi k}{2}\right)} \]
      <p>Sağlama: Aufgabe 3.3’te \(T_b = 2,\; T = 4\) yazılınca \(\frac{T_b}{T}\operatorname{si}(\pi k\frac{T_b}{T}) = \frac{1}{2}\operatorname{si}(\frac{\pi k}{2})\) — birebir aynı! ✓</p>
    </div>
  </details>
</div>

<!-- ==========================================================================
     SORU TİPİ 16 (ST 16): HİLBERT-TRANSFORMATION (HT)
     Aufgabe 3.15 (a–d) + Özgün Pratik Sorusu 16
     ========================================================================== -->
<div class="rezept-box" id="st-16">
  <div class="rezept-title">🧪 SORU TİPİ 16 (Aufgabe 3.15 a–d) — Hilbert-Transformation (HT) Tarifi (Rezept) &amp; Zaman / Frekans Seçim Matrisi</div>
  <p><strong>Sınavda Nasıl Tanırsın?</strong> Bir zaman sinyali \(s(t)\) verilip bunun <span class="de-term" data-tr="Hilbert Dönüşümü: Bir sinyalin tüm pozitif frekans bileşenlerini −90°, negatif frekans bileşenlerini +90° faz kaydıran ve DC (f=0) bileşenini sıfırlayan doğrusal dönüşüm.">Hilbert-Transformierte</span> (Hilbert dönüşümü — \(\hat{s}(t) = s(t) \ast \frac{1}{\pi t}\)) veya buna bağlı <span class="de-term" data-tr="Analitik Sinyal: Negatif frekansları sıfırlanmış, s_+(t) = ½ s(t) + (j/2)·[s(t) * 1/(πt)] biçimindeki karmaşık sinyal.">Analytisches Signal</span> soruluyorsa bu soru tipindesin!</p>

  <p><strong>Başlamadan Önce Kısaltmaların Açılımı:</strong> <strong>HT</strong> <em>(Hilbert-Transformation — Hilbert Dönüşümü)</em>, <strong>FT</strong> <em>(Fourier-Transformation — Fourier Dönüşümü)</em>, <strong>IFT</strong> <em>(Inverse Fourier-Transformation — Ters Fourier Dönüşümü)</em>, <strong>PV</strong> <em>(Cauchy Principal Value / Cauchyscher Hauptwert — Cauchy Esas Değeri)</em>, <strong>LTI</strong> <em>(Linear Time-Invariant / Linear zeitinvariant — Doğrusal ve Zamanla Değişmeyen)</em>, <strong>DC</strong> <em>(Direct Current / Gleichanteil — Doğru Akım / Sabit Ortalama Bileşen)</em>, <strong>SSB</strong> <em>(Single Sideband / Einseitenband — Tek Yan Bant modülasyonu)</em>, <strong>SI</strong> <em>(Système International d'Unités — Uluslararası Birim Sistemi)</em>, <strong>IENT</strong> <em>(Institut für Nachrichtentechnik — RWTH Aachen İletişim Tekniği Enstitüsü)</em>.</p>

  <ol>
    <li><strong>İki Eşdeğer Tanımı Yan Yana Koy:</strong> Hilbert dönüştürücüsü, dürtü yanıtı \(h_{\mathrm{H}}(t) = \frac{1}{\pi t}\) ve transfer fonksiyonu <span class="de-term" data-tr="Hilbert Tüm Geçiren Filtresi: Tüm sıfırdan farklı frekansların genliğini 1 ile koruyup yalnızca fazını −(π/2)·sgn(f) kadar kaydıran ideal sistem.">Hilbert-Allpass</span> \(H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f)\) olan bir <strong>LTI</strong> sistemdir. <span class="de-term" data-tr="Konvolüsyon Teoremi: Zaman alanındaki konvolüsyon (*), frekans alanında sıradan çarpıma (·) dönüşür.">Faltungssatz</span> gereği iki eşdeğer hesap yolu vardır:
      \[ \underbrace{\hat{s}(t) = s(t) \ast \frac{1}{\pi t} = \operatorname{PV}\!\int_{-\infty}^{\infty} s(\tau)\,\frac{1}{\pi(t - \tau)}\,d\tau}_{\text{1. Yol: Zaman Alanı (Konvolüsyon)}} \qquad \fcorr \qquad \underbrace{\hat{S}(f) = S(f)\cdot\bigl[-j\operatorname{sgn}(f)\bigr]}_{\text{2. Yol: Frekans Alanı (Çarpma + IFT)}} \]</li>
    <li><strong>Hangi Yolu Ne Zaman Seçmelisin? (Altın Karar Matrisi):</strong>
      <ul>
        <li><strong>Zaman Alanını (\(s(t) \ast \frac{1}{\pi t}\)) Seç:</strong> Sinyal zaman alanında <strong>sonlu bir aralıkta</strong> parçalı sabit/basit tanımlıysa (örneğin \(\operatorname{rect}(t)\) yalnızca \([-\frac{1}{2}, \frac{1}{2}]\) üzerinde \(1\)), buna karşılık frekans spektrumu sonsuz uzayıp integrali zorlaştırıyorsa (örneğin \(\operatorname{si}(\pi f)\cdot\operatorname{sgn}(f)\)). <em>Kritik kural:</em> İntegral aralığının içinde \(\tau = t\) (payda \(= 0\)) tekilliği düşerse iki bölge ayır (\(t\) dışarıda normal integral, \(t\) içeride <strong>Cauchy Esas Değeri — PV</strong> ile simetrik \(\lim_{\varepsilon \to 0^+}\))!</li>
        <li><strong>Frekans Alanını (\(S(f)\cdot[-j\operatorname{sgn}(f)] \rcorr \hat{s}(t)\)) Seç:</strong> Sinyalin Fourier dönüşümü \(S(f)\) <strong>sonlu bantlı</strong> bir dikdörtgense (örneğin \(\operatorname{si}(\pi t) \fcorr \operatorname{rect}(f)\)) veya <strong>ayrık Dirac dürtülerinden</strong> oluşuyorsa (örneğin \(\cos(2\pi F t)\), \(\sin(2\pi F t)\), \(e^{j2\pi F t}\))! Dirac dürtüsünde <span class="de-term" data-tr="Dirac Süzme Özelliği: g(f)·δ(f−f₀) = g(f₀)·δ(f−f₀); çarpılan fonksiyon yalnızca dürtü noktasındaki değerini alır.">Ausblendeigenschaft</span> sayesinde hiç integral almadan anında sonuca gidersin.</li>
      </ul>
    </li>
    <li><strong>3 Hızlı Sağlama Kuralı (Sonucunu 5 Saniyede Test Et):</strong>
      <ul>
        <li><em>Parite (Çift/Tek) Kuralı:</em> \(h_{\mathrm{H}}(t) = \frac{1}{\pi t}\) gerçel ve <strong>tek</strong> bir fonksiyon olduğundan, gerçel <strong>çift</strong> bir \(s(t)\)’nin Hilbert dönüşümü mutlaka <strong>tek</strong> (\(\hat{s}(-t) = -\hat{s}(t)\)), gerçel <strong>tek</strong> bir \(s(t)\)’nin Hilbert dönüşümü mutlaka <strong>çift</strong> (\(\hat{s}(-t) = +\hat{s}(t)\)) çıkar!</li>
        <li><em>DC (Sabit Değer) Kuralı:</em> \(\operatorname{sgn}(0) = 0 \implies H_{\mathrm{H}}(0) = 0\) olduğundan her sabit terimin Hilbert dönüşümü sıfırdır (\(\mathcal{H}\{c\} = 0\)).</li>
        <li><em>Çift Uygulama &amp; Enerji Korunumu:</em> DC içermeyen sinyallerde \([-j\operatorname{sgn}(f)]^2 = -1\) olduğundan \(\mathcal{H}\{\mathcal{H}\{s(t)\}\} = -s(t)\) ve \(|H_{\mathrm{H}}(f)| = 1\) (\(f \neq 0\)) olduğundan sinyal enerjisi değişmez (\(E_{\hat{s}} = E_s\)).</li>
      </ul>
    </li>
  </ol>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr>
          <th>Sembol</th>
          <th>Orijinal Adı (DE / EN)</th>
          <th>Türkçe Anlamı &amp; Tanımı</th>
          <th>SI Birimi</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>\(\hat{s}(t) = \mathcal{H}\{s(t)\}\)</td><td>Hilbert-Transformierte</td><td>\(s(t)\)’nin Hilbert dönüşümü: \(s(t) \ast \frac{1}{\pi t}\)</td><td>\(s(t)\) ile aynı (\(\text{V}\) vb.)</td></tr>
        <tr><td>\(h_{\mathrm{H}}(t) = \frac{1}{\pi t}\)</td><td>Impulsantwort des Hilbert-Transformators</td><td>Hilbert sisteminin zaman alanındaki dürtü yanıtı (tek fonksiyon)</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f)\)</td><td>Übertragungsfunktion (Hilbert-Allpass)</td><td>Frekans yanıtı: \(f > 0\) için \(-j\), \(f = 0\) için \(0\), \(f < 0\) için \(+j\)</td><td>boyutsuz</td></tr>
        <tr><td>\(\varphi_{\mathrm{H}}(f) = -\frac{\pi}{2}\operatorname{sgn}(f)\)</td><td>Phasengang des Hilbert-Allpasses</td><td>Faz karakteristiği: pozitif frekanslara \(-90^\circ\), negatiflere \(+90^\circ\)</td><td>\(\text{rad}\) (veya derece)</td></tr>
        <tr><td>\(\operatorname{sgn}(x)\)</td><td>Signumfunktion (Vorzeichenfunktion)</td><td>İşaret fonksiyonu: \(x > 0 \Rightarrow +1\), \(x = 0 \Rightarrow 0\), \(x < 0 \Rightarrow -1\)</td><td>boyutsuz</td></tr>
        <tr><td>\(\operatorname{PV}\)</td><td>Cauchyscher Hauptwert (Principal Value)</td><td>Tekillik \(\tau = t\) etrafından simetrik \((t-\varepsilon, t+\varepsilon)\) çıkarılarak alınan limit</td><td>operatör</td></tr>
        <tr><td>\(\varepsilon > 0\)</td><td>Symmetrischer Ausschnittsradius</td><td>Tekilliğin sol ve sağından kesilen eşit küçük yarı genişlik (\(\varepsilon \to 0^+\))</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(\operatorname{rect}(x)\)</td><td>Rechteckfunktion</td><td>Dikdörtgen fonksiyonu: \(|x| \le \frac{1}{2}\) için \(1\), \(|x| > \frac{1}{2}\) için \(0\)</td><td>boyutsuz</td></tr>
        <tr><td>\(\operatorname{si}(x)\)</td><td>Spaltfunktion (RWTH IENT notasyonu)</td><td>\(\operatorname{si}(x) = \frac{\sin(x)}{x}\) (\(x = 0\)’da limit değeri \(1\))</td><td>boyutsuz</td></tr>
        <tr><td>\(\delta(f - F)\)</td><td>Dirac-Impuls im Frequenzbereich</td><td>\(f = F\) noktasında yoğunlaşmış birim alanlı frekans dürtüsü</td><td>\(\text{Hz}^{-1} = \text{s}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 3.15 ==================== -->
<article class="aufgabe-card" id="a3-15">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 3.15 — Hilbert-Transformation: rect(t), si(πt), cos(2πFt) ve exp(j2πFt)</div>
    <span class="page-ref">Kitap S. 14 (PDF s. 20) • Çözüm S. 54 (PDF s. 60)</span>
  </div>

  <div class="aufgabe-prompt">
    <p>Aşağıdaki dört sinyalin <span class="de-term" data-tr="Hilbert Dönüşümü: s(t) * 1/(πt) işlemi (frekans alanında S(f)·[−j·sgn(f)] çarpımı).">Hilbert-Transformierte</span> (Hilbert dönüşümü) ifadelerini adım adım belirleyiniz:<br />
    <strong>a)</strong> \(s(t) = \operatorname{rect}(t)\) &emsp;
    <strong>b)</strong> \(s(t) = \operatorname{si}(\pi t)\) &emsp;
    <strong>c)</strong> \(s(t) = \cos(2\pi F t)\) &emsp;
    <strong>d)</strong> \(s(t) = \exp(j2\pi F t)\)</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Hilbert Dönüşümü Bir Sinyale Fiziksel Olarak Ne Yapar?</div>
    <p>Bir müzik parçasındaki her notayı (her frekansı) ses şiddetini <strong>hiç değiştirmeden</strong> yalnızca tam <strong>çeyrek periyot (\(90^\circ\)) geciktiren</strong> ideal bir ses kutusu hayal et; üstelik sabit düz bir voltaj (<strong>DC</strong>, \(f = 0\)) gelirse onu tamamen susturuyor. İşte <strong>Hilbert dönüştürücüsü</strong> tam olarak budur! Bu yüzden yumuşak bir kosinüs dalgası \(\cos(2\pi Ft)\) çeyrek periyot kayınca doğrudan \(\sin(2\pi Ft)\) olur. Peki ya \(\operatorname{rect}(t)\) gibi \(t = \pm\frac{1}{2}\) anlarında bıçak gibi aniden sıçrayan bir kare darbe gelirse? O keskin sıçramalar sonsuz yüksek frekanslar içerdiği için hepsi \(90^\circ\) döndürüldüğünde kenarlarda üst üste yığılır ve Hilbert dönüşümü \(t = \pm\frac{1}{2}\) noktalarında logaritmik olarak \(\pm\infty\)’a fırlar! Haberleşmede <strong>SSB</strong> <em>(Single Sideband — Tek Yan Bant)</em> modülasyonu ve anlık genlik/zarf çıkarımı tam bu dönüşüm üzerine kuruludur.</p>
  </div>

  <!-- SVG 1: AUFGABE 3.15(a) rect(t) ve 3.15(b) si(πt) + Hilbert Dönüşümleri -->
  <div class="diagram-box">
    <svg viewBox="0 0 760 225" width="760" height="225" xmlns="http://www.w3.org/2000/svg" aria-label="Aufgabe 3.15a rect(t) ile logaritmik Hilbert dönüşümü ve 3.15b si(πt) ile (1−cos(πt))/(πt) grafikleri">
      <defs>
        <marker id="u3f-arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <!-- Sol Panel: 3.15(a) rect(t) & (1/π)ln|(t+1/2)/(t-1/2)| -->
      <rect x="8" y="6" width="364" height="213" rx="8" fill="none" stroke="var(--border)" stroke-width="1.2" />
      <text x="190" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) s(t) = rect(t) ve ŝ(t) = (1/π)·ln|(t+½)/(t−½)|</text>
      <!-- Eksenler -->
      <line x1="26" y1="122" x2="356" y2="122" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3f-arr-axis)" />
      <line x1="190" y1="208" x2="190" y2="34" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3f-arr-axis)" />
      <text x="352" y="136" text-anchor="end" font-size="10" fill="var(--text-muted)">t</text>
      <!-- Düşey asimptotlar t = -1/2 (x=159) ve t = +1/2 (x=221) -->
      <line x1="159" y1="36" x2="159" y2="206" stroke="var(--accent-amber)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="221" y1="36" x2="221" y2="206" stroke="var(--accent-amber)" stroke-width="1.2" stroke-dasharray="4,3" />
      <!-- rect(t): y=1 -> y=74 -->
      <polyline points="40,122 159,122 159,74 221,74 221,122 340,122" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <!-- Hilbert(rect): 3 matematiksel dal -->
      <polyline points="41.2,128.5 46.2,128.7 51.1,128.9 56.1,129.2 61.0,129.5 66.0,129.8 71.0,130.1 75.9,130.5 80.9,130.9 85.8,131.4 90.8,131.9 95.8,132.4 100.7,133.1 105.7,133.8 110.6,134.6 115.6,135.6 120.6,136.7 125.5,138.0 130.5,139.6 135.4,141.7 140.4,144.4 145.4,148.2 150.3,154.0 154.0,161.8 156.5,171.8 157.8,182.1 158.4,192.5 158.7,203.0" fill="none" stroke="var(--accent-red)" stroke-width="2.2" />
      <polyline points="159.3,202.9 159.6,192.2 160.2,181.5 161.5,170.6 164.0,159.3 167.7,149.7 171.4,143.2 175.1,138.0 178.8,133.5 182.6,129.5 186.3,125.7 190.0,122.0 193.7,118.3 197.4,114.5 201.2,110.5 204.9,106.0 208.6,100.8 212.3,94.3 216.0,84.7 218.5,73.4 219.8,62.5 220.4,51.8 220.7,41.1" fill="none" stroke="var(--accent-red)" stroke-width="2.2" />
      <polyline points="221.3,41.0 221.6,51.5 222.2,61.9 223.5,72.2 226.0,82.2 229.7,90.0 234.6,95.8 239.6,99.6 244.6,102.3 249.5,104.4 254.5,106.0 259.4,107.3 264.4,108.4 269.4,109.4 274.3,110.2 279.3,110.9 284.2,111.6 289.2,112.1 294.2,112.6 299.1,113.1 304.1,113.5 309.0,113.9 314.0,114.2 319.0,114.5 323.9,114.8 328.9,115.1 333.8,115.3 338.8,115.5" fill="none" stroke="var(--accent-red)" stroke-width="2.2" />
      <!-- Etiketler -->
      <circle cx="190" cy="122" r="3" fill="var(--accent-red)" />
      <text x="152" y="114" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-amber)">−½</text>
      <text x="228" y="135" text-anchor="start" font-size="9.5" font-weight="700" fill="var(--accent-amber)">+½</text>
      <text x="184" y="71" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">1</text>
      <text x="242" y="48" font-size="9.5" font-weight="700" fill="var(--accent-red)">→ +∞</text>
      <text x="116" y="203" font-size="9.5" font-weight="700" fill="var(--accent-red)">→ −∞</text>
      <text x="302" y="96" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">≈ 1/(πt)</text>
      <text x="72" y="52" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">— rect(t) (çift)</text>
      <text x="72" y="66" font-size="9.5" font-weight="700" fill="var(--accent-red)">— ŝ(t) (tek)</text>

      <!-- Sağ Panel: 3.15(b) si(πt) & (1−cos(πt))/(πt) -->
      <rect x="388" y="6" width="364" height="213" rx="8" fill="none" stroke="var(--border)" stroke-width="1.2" />
      <text x="570" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">b) s(t) = si(πt) ve ŝ(t) = [1 − cos(πt)]/(πt)</text>
      <!-- Eksenler -->
      <line x1="402" y1="132" x2="740" y2="132" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3f-arr-axis)" />
      <line x1="570" y1="208" x2="570" y2="34" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3f-arr-axis)" />
      <text x="736" y="146" text-anchor="end" font-size="10" fill="var(--text-muted)">t</text>
      <!-- si(πt) mavi eğri -->
      <polyline points="408.0,132.0 413.4,129.6 418.8,127.2 424.2,125.1 429.6,123.6 435.0,122.8 440.4,122.9 445.8,123.9 451.2,125.9 456.6,128.6 462.0,132.0 467.4,135.7 472.8,139.5 478.2,142.9 483.6,145.6 489.0,147.3 494.4,147.6 499.8,146.3 505.2,143.2 510.6,138.4 516.0,132.0 521.4,124.1 526.8,115.2 532.2,105.5 537.6,95.7 543.0,86.2 548.4,77.5 553.8,70.2 559.2,64.6 564.6,61.2 570.0,60.0 575.4,61.2 580.8,64.6 586.2,70.2 591.6,77.5 597.0,86.2 602.4,95.7 607.8,105.5 613.2,115.2 618.6,124.1 624.0,132.0 629.4,138.4 634.8,143.2 640.2,146.3 645.6,147.6 651.0,147.3 656.4,145.6 661.8,142.9 667.2,139.5 672.6,135.7 678.0,132.0 683.4,128.6 688.8,125.9 694.2,123.9 699.6,122.9 705.0,122.8 710.4,123.6 715.8,125.1 721.2,127.2 726.6,129.6 732.0,132.0" fill="none" stroke="var(--rwth-blue)" stroke-width="2.1" stroke-dasharray="5,3" />
      <!-- (1 - cos(πt))/(πt) yeşil eğri -->
      <polyline points="408.0,147.3 413.4,147.4 418.8,146.8 424.2,145.5 429.6,143.5 435.0,141.2 440.4,138.6 445.8,136.1 451.2,134.0 456.6,132.5 462.0,132.0 467.4,132.6 472.8,134.4 478.2,137.6 483.6,141.9 489.0,147.3 494.4,153.4 499.8,160.0 505.2,166.5 510.6,172.6 516.0,177.8 521.4,181.7 526.8,183.8 532.2,184.0 537.6,182.0 543.0,177.8 548.4,171.6 553.8,163.5 559.2,153.9 564.6,143.2 570.0,132.0 575.4,120.8 580.8,110.1 586.2,100.5 591.6,92.4 597.0,86.2 602.4,82.0 607.8,80.0 613.2,80.2 618.6,82.3 624.0,86.2 629.4,91.4 634.8,97.5 640.2,104.0 645.6,110.6 651.0,116.7 656.4,122.1 661.8,126.4 667.2,129.6 672.6,131.4 678.0,132.0 683.4,131.5 688.8,130.0 694.2,127.9 699.6,125.4 705.0,122.8 710.4,120.5 715.8,118.5 721.2,117.2 726.6,116.6 732.0,116.7" fill="none" stroke="var(--accent-green)" stroke-width="2.4" />
      <!-- Kritik noktalar -->
      <circle cx="570" cy="60" r="3" fill="var(--rwth-blue)" />
      <circle cx="570" cy="132" r="3" fill="var(--accent-green)" />
      <circle cx="678" cy="132" r="3" fill="var(--accent-green)" />
      <circle cx="462" cy="132" r="3" fill="var(--accent-green)" />
      <circle cx="610.1" cy="79.8" r="3" fill="var(--accent-amber)" />
      <!-- Etiketler -->
      <text x="563" y="57" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">1</text>
      <text x="624" y="146" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="678" y="146" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">2 (ŝ=0)</text>
      <text x="516" y="146" text-anchor="middle" font-size="9" fill="var(--text-muted)">−1</text>
      <text x="462" y="146" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">−2</text>
      <text x="615" y="73" font-size="9" font-weight="700" fill="var(--accent-amber)">tepe ≈ 0,725</text>
      <text x="404" y="50" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">-- si(πt) (çift)</text>
      <text x="404" y="64" font-size="9.5" font-weight="700" fill="var(--accent-green)">— ŝ(t) (tek, sonlu!)</text>
    </svg>
    <div class="diagram-caption">Şekil 3.15a: Solda kesikli kenarlı rect(t)’nin Hilbert dönüşümü t = ±½’de logaritmik olarak ±∞’a ıraksar; sağda pürüzsüz si(πt)’nin Hilbert dönüşümü her yerde sonlu ve sürekli kalır, t = 0, ±2, ±4, … noktalarında sıfır olur!</div>
  </div>

  <!-- SVG 2: Hilbert-Allpass H_H(f) = -j sgn(f) & 3.15(c)-(d) Dirac Süzmesi -->
  <div class="diagram-box">
    <svg viewBox="0 0 760 220" width="760" height="220" xmlns="http://www.w3.org/2000/svg" aria-label="Hilbert-Allpass genlik ve faz karakteristiği ile 3.15c ve 3.15d spektral Dirac çarpımları">
      <defs>
        <marker id="u3f-arr-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="u3f-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="u3f-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-green)" />
        </marker>
        <marker id="u3f-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- Sol Panel: Hilbert-Allpass |H_H(f)| ve φ_H(f) -->
      <rect x="8" y="6" width="364" height="208" rx="8" fill="none" stroke="var(--border)" stroke-width="1.2" />
      <text x="190" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">Hilbert-Allpass: H_H(f) = −j·sgn(f)</text>

      <!-- Üst alt grafik: |H_H(f)| -->
      <line x1="34" y1="90" x2="350" y2="90" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3f-arr-m2)" />
      <line x1="190" y1="100" x2="190" y2="34" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3f-arr-m2)" />
      <line x1="46" y1="56" x2="186" y2="56" stroke="var(--accent-cyan)" stroke-width="2.5" />
      <line x1="194" y1="56" x2="334" y2="56" stroke="var(--accent-cyan)" stroke-width="2.5" />
      <circle cx="190" cy="56" r="3.5" fill="none" stroke="var(--accent-cyan)" stroke-width="2" />
      <circle cx="190" cy="90" r="3.5" fill="var(--accent-red)" />
      <text x="42" y="47" font-size="10" font-weight="800" fill="var(--accent-cyan)">|H_H(f)| = 1 (f ≠ 0)</text>
      <text x="199" y="84" font-size="9.5" font-weight="700" fill="var(--accent-red)">f=0 → 0 (DC yok!)</text>
      <text x="346" y="102" text-anchor="end" font-size="9.5" fill="var(--text-muted)">f</text>

      <!-- Alt alt grafik: φ_H(f) = -(π/2)sgn(f) -->
      <line x1="34" y1="162" x2="350" y2="162" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3f-arr-m2)" />
      <line x1="190" y1="204" x2="190" y2="116" stroke="var(--text-muted)" stroke-width="1.1" marker-end="url(#u3f-arr-m2)" />
      <line x1="46" y1="136" x2="186" y2="136" stroke="var(--accent-amber)" stroke-width="2.5" />
      <line x1="194" y1="188" x2="334" y2="188" stroke="var(--accent-amber)" stroke-width="2.5" />
      <circle cx="190" cy="136" r="3.2" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
      <circle cx="190" cy="188" r="3.2" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
      <circle cx="190" cy="162" r="3.2" fill="var(--accent-amber)" />
      <text x="46" y="128" font-size="10" font-weight="800" fill="var(--accent-amber)">φ_H(f) = +π/2 (+90°)</text>
      <text x="200" y="140" font-size="9.5" font-weight="700" fill="var(--accent-green)">f &lt; 0: ×(+j)</text>
      <text x="202" y="202" font-size="10" font-weight="800" fill="var(--accent-amber)">φ_H(f) = −π/2 (−90°)</text>
      <text x="346" y="174" text-anchor="end" font-size="9.5" fill="var(--text-muted)">f</text>

      <!-- Sağ Panel: 3.15(c) & (d) Spektral Dirac Çarpımı -->
      <rect x="388" y="6" width="364" height="208" rx="8" fill="none" stroke="var(--border)" stroke-width="1.2" />
      <text x="570" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">c) &amp; d) Frekans Alanında Dirac Süzmesi (F &gt; 0 ve F &lt; 0)</text>
      <line x1="406" y1="118" x2="736" y2="118" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3f-arr-m2)" />
      <line x1="570" y1="184" x2="570" y2="38" stroke="var(--text-muted)" stroke-width="1.2" marker-end="url(#u3f-arr-m2)" />
      <text x="732" y="132" text-anchor="end" font-size="10" fill="var(--text-muted)">f</text>

      <!-- Orijinal cos(2πFt) Dirac'ları (kesikli mavi) -->
      <line x1="484" y1="118" x2="484" y2="70" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#u3f-arr-blue)" />
      <line x1="656" y1="118" x2="656" y2="70" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#u3f-arr-blue)" />
      <text x="484" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">Re: ½δ(f+F)</text>
      <text x="656" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">Re: ½δ(f−F)</text>

      <!-- Hilbert sonrası sin(2πFt) sanal Dirac'ları -->
      <line x1="504" y1="118" x2="504" y2="54" stroke="var(--accent-green)" stroke-width="2.6" marker-end="url(#u3f-arr-green)" />
      <line x1="636" y1="118" x2="636" y2="176" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#u3f-arr-red)" />
      <text x="514" y="49" font-size="9.5" font-weight="800" fill="var(--accent-green)">Im: +½ (+j/2)</text>
      <text x="646" y="177" font-size="9.5" font-weight="800" fill="var(--accent-red)">Im: −½ (−j/2)</text>
      <text x="494" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">−F</text>
      <text x="646" y="111" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">+F</text>

      <!-- Alt 3 bölge bandı: Aufgabe 3.15(d) -->
      <rect x="404" y="189" width="144" height="19" rx="4" fill="none" stroke="var(--accent-green)" stroke-width="1.2" />
      <text x="476" y="202" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">d) F &lt; 0 → +j·e^(j2πFt)</text>
      <rect x="553" y="189" width="34" height="19" rx="4" fill="none" stroke="var(--accent-amber)" stroke-width="1.2" />
      <text x="570" y="202" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-amber)">0</text>
      <rect x="592" y="189" width="144" height="19" rx="4" fill="none" stroke="var(--accent-red)" stroke-width="1.2" />
      <text x="664" y="202" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">d) F &gt; 0 → −j·e^(j2πFt)</text>
    </svg>
    <div class="diagram-caption">Şekil 3.15b: Solda Hilbert-Allpass’ın birim genliği (f=0 hariç!) ve ±90° faz basamağı; sağda cos(2πFt)’nin gerçel Dirac’larının −j·sgn(f) ile çarpılarak sin(2πFt)’nin saf sanal ±(j/2) Dirac’larına dönüşümü ve 3.15(d)’nin 3 bölgeli işareti!</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <!-- ADIM 1: SIFIRDAN ÖN BİLGİ VE YÖNTEM SEÇİMİ -->
    <div class="step-item revealed" data-step-title="Adım 1 — Sıfırdan Ön Bilgi: 1/(t−τ) İntegrali, Signum Fonksiyonu &amp; Yöntem Seçimi">
      <p>Hiçbir şıkkı çözmeden önce elimizin altında olacak <strong>3 temel yapı taşını</strong> sıfırdan ispatlayalım:</p>
      <ol>
        <li><strong>\(\displaystyle\int \frac{1}{t - \tau}\,d\tau\) Temel İntegrali:</strong> Burada integrasyon değişkeni \(\tau\)’dur; \(t\) bir sabit sayı gibi davranır! Değişken değiştirme yapalım: \(u = t - \tau\). Her iki tarafın \(\tau\)’ya göre diferansiyelini alırsak \(\frac{du}{d\tau} = 0 - 1 = -1 \implies d\tau = -du\) olur. Yerine yazalım:
          \[ \int \frac{1}{t - \tau}\,d\tau = \int \frac{-du}{u} = -\int \frac{1}{u}\,du = -\ln|u| + C = \mathbf{-\ln|t - \tau| + C} \]
          <em>Türevle hemen doğrula:</em> \(\frac{d}{d\tau}\bigl(-\ln|t - \tau|\bigr) = -\frac{1}{t - \tau}\cdot\underbrace{\frac{d}{d\tau}(t - \tau)}_{=\,-1} = +\frac{1}{t - \tau}\). ✓ (Başındaki <strong>eksi</strong> işareti kritik!)</li>
        <li><strong>İşaret Fonksiyonu (<span class="de-term" data-tr="Signum (İşaret) Fonksiyonu: Pozitif sayılarda +1, sıfırda 0, negatif sayılarda −1 değerini veren basamaklı fonksiyon.">Signumfunktion</span>) ve Hilbert Transfer Fonksiyonu:</strong>
          \[ \operatorname{sgn}(f) = \begin{cases} +1, & f > 0 \\ 0, & f = 0 \\ -1, & f < 0 \end{cases} \qquad \Longrightarrow \qquad H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f) = \begin{cases} -j, & f > 0 \\ 0, & f = 0 \\ +j, & f < 0 \end{cases} \]</li>
        <li><strong>Şıklara Göre Akıllı Yol Seçimi:</strong>
          <ul>
            <li><strong>(a) \(\operatorname{rect}(t)\):</strong> Zaman alanında sonlu \([-\frac{1}{2}, \frac{1}{2}]\) aralığında sabit \(1\) \(\implies\) <strong>Zaman Alanı</strong> (\(s(t) \ast \frac{1}{\pi t}\)) çok daha kısa!</li>
            <li><strong>(b) \(\operatorname{si}(\pi t)\), (c) \(\cos(2\pi Ft)\), (d) \(e^{j2\pi Ft}\):</strong> Spektrumları sırasıyla sonlu \(\operatorname{rect}(f)\) ve ayrık Dirac dürtüleri \(\delta(f \mp F)\) \(\implies\) <strong>Frekans Alanı</strong> (\(S(f)\cdot[-j\operatorname{sgn}(f)]\)) en doğrudan yol!</li>
          </ul>
        </li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Konvolüsyondaki \(\frac{1}{t-\tau}\) paydasının integralinden gelen eksi işaretini sıfırdan türettik ve her şık için integral yükünü en aza indiren çalışma alanını (zaman vs. frekans) baştan belirledik.</div>
    </div>

    <!-- ADIM 2: 3.15(a) BÖLGE 1 (|t| > 1/2) -->
    <div class="step-item" data-step-title="Adım 2 — Şık (a) Bölge 1: s(t) = rect(t) İçin |t| &gt; ½ (Tekilliksiz Normal İntegral)">
      <p>Konvolüsyon tanımı \((x \ast y)(t) = \int_{-\infty}^{\infty} x(\tau)\,y(t - \tau)\,d\tau\) içine \(x(\tau) = \operatorname{rect}(\tau)\) ve \(y(t - \tau) = \frac{1}{\pi(t - \tau)}\) yerleştiriyoruz. \(\operatorname{rect}(\tau)\) yalnızca \(-\frac{1}{2} \le \tau \le \frac{1}{2}\) aralığında \(1\), dışında \(0\) olduğu için integral sınırları \([-\frac{1}{2}, \frac{1}{2}]\)’ye daralır ve sabit \(\frac{1}{\pi}\) dışarı çıkar:</p>
      \[ \hat{s}(t) = \operatorname{rect}(t) \ast \frac{1}{\pi t} = \frac{1}{\pi}\int_{-\infty}^{\infty} \operatorname{rect}(\tau)\cdot\frac{1}{t - \tau}\,d\tau = \frac{1}{\pi}\int_{-1/2}^{1/2} \frac{1}{t - \tau}\,d\tau \]
      <p><strong>Durum 1: \(|t| > \frac{1}{2}\)</strong> (yani \(t > \frac{1}{2}\) veya \(t < -\frac{1}{2}\)). Bu durumda \(t\) noktası integrasyon aralığı \([-\frac{1}{2}, \frac{1}{2}]\)’nin tamamen <strong>dışındadır</strong>; dolayısıyla aralıktaki hiçbir \(\tau\) değeri için payda \(t - \tau = 0\) olmaz! Sıradan belirli integral kuralını Adım 1’deki \(-\ln|t - \tau|\) ilkel fonksiyonuyla satır satır uygulayalım:</p>
      \[ \begin{aligned} \hat{s}(t) &= \frac{1}{\pi}\int_{-1/2}^{1/2} \frac{1}{t - \tau}\,d\tau = \left[-\frac{1}{\pi}\ln|t - \tau|\right]_{\tau = -1/2}^{\tau = 1/2} \\ &= -\frac{1}{\pi}\left(\ln\left|t - \frac{1}{2}\right| - \ln\left|t - \left(-\frac{1}{2}\right)\right|\right) \\ &= -\frac{1}{\pi}\left(\ln\left|t - \frac{1}{2}\right| - \ln\left|t + \frac{1}{2}\right|\right) \\ &= \frac{1}{\pi}\left(\ln\left|t + \frac{1}{2}\right| - \ln\left|t - \frac{1}{2}\right|\right) \end{aligned} \]
      <p>Şimdi logaritma bölüm kuralını (\(\ln A - \ln B = \ln\bigl(\frac{A}{B}\bigr)\), \(A > 0, B > 0\) ve \(\frac{|a|}{|b|} = \left|\frac{a}{b}\right|\)) uyguluyoruz:</p>
      \[ \hat{s}(t) = \mathbf{\frac{1}{\pi}\ln\left|\frac{t + \frac{1}{2}}{t - \frac{1}{2}}\right|} \qquad \left(|t| > \frac{1}{2}\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce paydanın sıfır olma tehlikesinin bulunmadığı \(|t| > \frac{1}{2}\) bölgesini çözdük; dışarıdaki eksi işaretini parantez içine dağıtarak \(+\ln|t+\frac{1}{2}| - \ln|t-\frac{1}{2}|\) sırasını elde ettik ve tek logaritmada birleştirdik.</div>
    </div>

    <!-- ADIM 3: 3.15(a) BÖLGE 2 (-1/2 <= t <= 1/2) CAUCHY PV -->
    <div class="step-item" data-step-title="Adım 3 — Şık (a) Bölge 2: −½ ≤ t ≤ ½ İçin Cauchy Esas Değeri (PV) ve ln|ε| İptali">
      <p><strong>Durum 2: \(-\frac{1}{2} \le t \le \frac{1}{2}\).</strong> Şimdi \(t\) noktası doğrudan integral aralığının <strong>içindedir</strong>! \(\tau = t\) anında \(\frac{1}{t - \tau} = \frac{1}{0}\) tekilliği (sonsuza patlama) oluştuğundan klasik Riemann integrali tek başına tanımlanamaz. (Not: tam sıçrama kenarları \(t = \pm\frac{1}{2}\) noktalarında fonksiyon logaritmik olarak \(\pm\infty\)’a ıraksar; iç noktalarda \(-\frac{1}{2} < t < \frac{1}{2}\) ise sonlu bir değer vardır!)</p>
      <p>Bunu matematiksel olarak kesin hesaplamak için <span class="de-term" data-tr="Cauchy Esas Değeri (Principal Value — PV): Tekillik noktasının sol ve sağından tam eşit ε mesafesi kesilerek iki parçanın toplamının ε → 0⁺ limitini alma yöntemi.">Cauchyscher Hauptwert</span> (<strong>PV</strong>) tanımını uygularız: \(\tau = t\) etrafından tam simetrik \((t - \varepsilon,\; t + \varepsilon)\) aralığını kesip atar, kalan \([-\frac{1}{2},\; t-\varepsilon]\) ve \([t+\varepsilon,\; \frac{1}{2}]\) parçalarını toplar ve <strong>en son</strong> \(\varepsilon \to 0^+\) limitini alırız:</p>
      \[ \begin{aligned} \frac{1}{\pi}\int_{-1/2}^{1/2} \frac{1}{t - \tau}\,d\tau &= \lim_{\varepsilon \to 0^+} \left\{\frac{1}{\pi}\int_{-1/2}^{t-\varepsilon} \frac{1}{t - \tau}\,d\tau + \frac{1}{\pi}\int_{t+\varepsilon}^{1/2} \frac{1}{t - \tau}\,d\tau\right\} \\ &= \lim_{\varepsilon \to 0^+} \left\{\left[-\frac{1}{\pi}\ln|t - \tau|\right]_{\tau = -1/2}^{\tau = t-\varepsilon} + \left[-\frac{1}{\pi}\ln|t - \tau|\right]_{\tau = t+\varepsilon}^{\tau = 1/2}\right\} \end{aligned} \]
      <p>Her bir sınırı adım adım \(|t - \tau|\) içine yerleştirelim (hiçbir işareti zihinden geçmeden!):</p>
      <ul>
        <li><em>Birinci köşeli parantez:</em> Üst sınır \(\tau = t - \varepsilon \implies |t - (t - \varepsilon)| = |+\varepsilon| = |\varepsilon|\). Alt sınır \(\tau = -\frac{1}{2} \implies |t - (-\frac{1}{2})| = \bigl|t + \frac{1}{2}\bigr|\).</li>
        <li><em>İkinci köşeli parantez:</em> Üst sınır \(\tau = \frac{1}{2} \implies \bigl|t - \frac{1}{2}\bigr|\). Alt sınır \(\tau = t + \varepsilon \implies |t - (t + \varepsilon)| = |-\varepsilon| = |\varepsilon|\) (mutlak değer eksi işaretini yutar!).</li>
      </ul>
      <p>Her iki terimde ortak olan \(-\frac{1}{\pi}\) çarpanını dışarı alarak parantezleri birleştirelim:</p>
      \[ \begin{aligned} \hat{s}(t) &= \lim_{\varepsilon \to 0^+} \left\{-\frac{1}{\pi}\left[\left(\ln|\varepsilon| - \ln\left|t + \frac{1}{2}\right|\right) + \left(\ln\left|t - \frac{1}{2}\right| - \ln|\varepsilon|\right)\right]\right\} \\ &= \lim_{\varepsilon \to 0^+} \left\{-\frac{1}{\pi}\left(\cancel{\ln|\varepsilon|} - \ln\left|t + \frac{1}{2}\right| + \ln\left|t - \frac{1}{2}\right| - \cancel{\ln|\varepsilon|}\right)\right\} \\ &= -\frac{1}{\pi}\left(\ln\left|t - \frac{1}{2}\right| - \ln\left|t + \frac{1}{2}\right|\right) = \frac{1}{\pi}\left(\ln\left|t + \frac{1}{2}\right| - \ln\left|t - \frac{1}{2}\right|\right) \\ &= \mathbf{\frac{1}{\pi}\ln\left|\frac{t + \frac{1}{2}}{t - \frac{1}{2}}\right|} \end{aligned} \]
      <p><strong>Birleştirilmiş Sonuç (Şık a):</strong> Her iki bölge de aynı kapalı formülü verir! (Kenarlarda \(t \to +\frac{1}{2}\) iken payda \(0\)’a gittiğinden \(\hat{s}(t) \to +\infty\); \(t \to -\frac{1}{2}\) iken pay \(0\)’a gittiğinden \(\hat{s}(t) \to -\infty\) olur.)</p>
      \[ \boxed{\operatorname{rect}(t) \ast \frac{1}{\pi t} = \frac{1}{\pi}\ln\left|\frac{t + \frac{1}{2}}{t - \frac{1}{2}}\right|} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tekilliğin iki yanını simetrik \(\varepsilon\) ile kestiğimiz için \(+\ln|\varepsilon|\) ve \(-\ln|\varepsilon|\) terimleri limit almadan önce birbirini <strong>sıfırladı</strong>! Bu yüzden her iki bölgede de aynı logaritmik formül çıktı; fakat sınavda iki bölgeyi ayrı göstermezsen Cauchy PV puanını kaybedersin!</div>
    </div>

    <!-- ADIM 4: 3.15(b) s(t) = si(πt) -->
    <div class="step-item" data-step-title="Adım 4 — Şık (b): s(t) = si(πt) — Frekans Alanı Çarpımı ve İki Parçalı Ters FT">
      <p>Önce \(s(t) = \operatorname{si}(\pi t) = \frac{\sin(\pi t)}{\pi t}\) sinyalinin Fourier dönüşümü \(S(f)\)’yi sıfırdan kuralım. Aufgabe 3.11’de \(\operatorname{rect}(t) \fcorr \operatorname{si}(\pi f)\) olduğunu ispatlamıştık. Fourier dönüşümünün <span class="de-term" data-tr="Simetri (İkilik) Teoremi: x(t) ∘─● X(f) ise zaman ve frekans rolleri değiştiğinde X(t) ∘─● x(−f) olur.">Symmetrietheorem</span> (İkilik Teoremi) gereği \(x(t) \fcorr X(f) \implies X(t) \fcorr x(-f)\) olur. \(\operatorname{rect}(-f) = \operatorname{rect}(f)\) (çift fonksiyon) olduğundan:</p>
      \[ s(t) = \operatorname{si}(\pi t) \;\fcorr\; S(f) = \operatorname{rect}(f) \]
      <p><em>Hızlı IFT doğrulaması:</em> \(\int_{-1/2}^{1/2} 1\cdot e^{j2\pi ft}\,df = \left[\frac{e^{j2\pi ft}}{j2\pi t}\right]_{-1/2}^{1/2} = \frac{e^{j\pi t} - e^{-j\pi t}}{j2\pi t} = \frac{2j\sin(\pi t)}{j2\pi t} = \operatorname{si}(\pi t)\). ✓</p>
      <p>Şimdi frekans alanında Hilbert transfer fonksiyonu \(H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f)\) ile çarpalım:</p>
      \[ \hat{S}(f) = \mathcal{F}\!\left\{\operatorname{si}(\pi t) \ast \frac{1}{\pi t}\right\} = \operatorname{rect}(f)\cdot\bigl[-j\operatorname{sgn}(f)\bigr] \]
      <p>Ters Fourier dönüşümü (<strong>IFT</strong>, üstelde <strong>artı</strong> \(+j2\pi ft\) vardır!) ile zamana geri dönelim. \(\operatorname{rect}(f)\) yalnızca \([-\frac{1}{2}, \frac{1}{2}]\) üzerinde \(1\)’dir; bu aralığı \(\operatorname{sgn}(f)\)’nin işaret değiştirdiği \(f = 0\) noktasında iki parçaya ayırırız (\(-\frac{1}{2} \le f < 0\) için \(\operatorname{sgn}(f) = -1\); \(0 < f \le \frac{1}{2}\) için \(\operatorname{sgn}(f) = +1\)) ve <strong>\(-j\) sabitini integralin başına açıkça yazarız</strong>:</p>
      \[ \begin{aligned} \hat{s}(t) &= \int_{-\infty}^{\infty} \operatorname{rect}(f)\cdot\bigl[-j\operatorname{sgn}(f)\bigr]\,e^{j2\pi ft}\,df \\ &= (-j)\left[\int_{-1/2}^{0} (-1)\,e^{j2\pi ft}\,df + \int_{0}^{1/2} (+1)\,e^{j2\pi ft}\,df\right] \end{aligned} \]
      <p><strong>Özel durum \(t = 0\):</strong> \(e^{0} = 1\) olduğundan bölme yapmadan doğrudan \(\hat{s}(0) = (-j)\bigl[(-1)\cdot\frac{1}{2} + (+1)\cdot\frac{1}{2}\bigr] = (-j)\cdot 0 = \mathbf{0}\).</p>
      <p><strong>Genel durum \(t \neq 0\):</strong> \(\int e^{j2\pi tf}\,df = \frac{1}{j2\pi t}e^{j2\pi ft}\) kuralını her iki parçaya ayrı ayrı uygulayıp sınırları tek tek yerine yazalım:</p>
      \[ \begin{aligned} \hat{s}(t) &= (-j)\left\{\left[-\frac{1}{j2\pi t}\,e^{j2\pi ft}\right]_{f = -1/2}^{f = 0} + \left[+\frac{1}{j2\pi t}\,e^{j2\pi ft}\right]_{f = 0}^{f = 1/2}\right\} \\ &= (-j)\left\{\left(-\frac{1}{j2\pi t}\,e^{0} - \left(-\frac{1}{j2\pi t}\,e^{-j\pi t}\right)\right) + \left(\frac{1}{j2\pi t}\,e^{j\pi t} - \frac{1}{j2\pi t}\,e^{0}\right)\right\} \\ &= (-j)\left\{-\frac{1}{j2\pi t} + \frac{1}{j2\pi t}\,e^{-j\pi t} + \frac{1}{j2\pi t}\,e^{j\pi t} - \frac{1}{j2\pi t}\right\} \end{aligned} \]
      <p>Şimdi benzer terimleri toplayalım: \(-\frac{1}{j2\pi t} - \frac{1}{j2\pi t} = -\frac{2}{j2\pi t} = -\frac{1}{j\pi t}\). Üstel terimleri ise Euler’in kosinüs özdeşliği \(\frac{e^{j\pi t} + e^{-j\pi t}}{2} = \cos(\pi t)\) biçiminde gruplayalım:</p>
      \[ \begin{aligned} \hat{s}(t) &= (-j)\left\{-\frac{1}{j\pi t} + \frac{1}{j\pi t}\left(\frac{e^{j\pi t} + e^{-j\pi t}}{2}\right)\right\} \\ &= (-j)\left\{-\frac{1}{j\pi t} + \frac{1}{j\pi t}\cos(\pi t)\right\} \\ &= (-j)\cdot\frac{1}{j\pi t}\bigl(\cos(\pi t) - 1\bigr) \end{aligned} \]
      <p>Son olarak baştaki \((-j)\) ile paydadaki \(j\)’yi sadeleştirelim: \(\frac{-j}{j} = -1\). Bu eksi işaretini parantez içine dağıtınca \(-(\cos(\pi t) - 1) = 1 - \cos(\pi t)\) elde edilir!</p>
      \[ \boxed{\operatorname{si}(\pi t) \ast \frac{1}{\pi t} = \frac{1}{\pi t}\bigl(1 - \cos(\pi t)\bigr)} \qquad \left(\text{ve } \hat{s}(0) = 0\right) \]
      <p><em>Ek doğrulama (yarım açı özdeşliği):</em> \(1 - \cos(\pi t) = 2\sin^2\bigl(\frac{\pi t}{2}\bigr)\) yazarsak \(\hat{s}(t) = \frac{2\sin^2(\pi t/2)}{\pi t} = \frac{\pi t}{2}\operatorname{si}^2\bigl(\frac{\pi t}{2}\bigr)\) olur; buradan \(t \to 0\) limitinin gerçekten \(0\) olduğu ve tüm \(t = \pm 2, \pm 4, \ldots\) çift tam sayılarında \(\hat{s}(t) = 0\) olduğu anında görülür! ✓</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{rect}(f)\cdot[-j\operatorname{sgn}(f)]\) integrali iki sonlu üstel parçaya bölündü, baştaki \(-j\) çarpanı hiçbir satırda kaybedilmeden taşındı ve \(\frac{-j}{j} = -1\) iptaliyle tamamen gerçel, tek simetrik nihai sonuca ulaşıldı!</div>
    </div>

    <!-- ADIM 5: 3.15(c) s(t) = cos(2πFt) -->
    <div class="step-item" data-step-title="Adım 5 — Şık (c): s(t) = cos(2πFt) — Dirac Süzmesi &amp; 90° Faz Kayması">
      <p>Önce standart pozitif frekans \(F > 0\) için kosinüsü Euler özdeşliğiyle kompleks üstellere ayırıp Fourier dönüşümü \(S(f)\)’yi yazalım (\(e^{j2\pi f_0 t} \fcorr \delta(f - f_0)\)):</p>
      \[ \cos(2\pi F t) = \frac{1}{2}\bigl(e^{-j2\pi F t} + e^{+j2\pi F t}\bigr) \;\fcorr\; S(f) = \frac{1}{2}\bigl[\delta(f + F) + \delta(f - F)\bigr] \]
      <p>Şimdi frekans alanında \(H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f)\) ile çarpalım:</p>
      \[ \hat{S}(f) = \frac{1}{2}\bigl[\delta(f + F) + \delta(f - F)\bigr]\cdot\bigl[-j\operatorname{sgn}(f)\bigr] = \frac{1}{2}\delta(f + F)\bigl[-j\operatorname{sgn}(f)\bigr] + \frac{1}{2}\delta(f - F)\bigl[-j\operatorname{sgn}(f)\bigr] \]
      <p>Her iki terime ayrı ayrı Dirac süzme özelliğini (\(g(f)\cdot\delta(f - f_0) = g(f_0)\cdot\delta(f - f_0)\)) uyguluyoruz (\(F > 0\) olduğundan \(-F < 0\) ve \(+F > 0\)’dır):</p>
      <ul>
        <li><strong>\(f = -F < 0\) noktasında:</strong> \(\operatorname{sgn}(-F) = -1 \implies -j\operatorname{sgn}(-F) = -j\cdot(-1) = \mathbf{+j}\).</li>
        <li><strong>\(f = +F > 0\) noktasında:</strong> \(\operatorname{sgn}(+F) = +1 \implies -j\operatorname{sgn}(+F) = -j\cdot(+1) = \mathbf{-j}\).</li>
      </ul>
      <p>Bu iki katsayıyı yerine yazıp \(\frac{j}{2}\) ortak parantezine alalım:</p>
      \[ \hat{S}(f) = \frac{1}{2}\bigl[+j\,\delta(f + F) - j\,\delta(f - F)\bigr] = \frac{j}{2}\bigl[\delta(f + F) - \delta(f - F)\bigr] \]
      <p>Şimdi Ters Fourier Dönüşümü (<strong>IFT</strong>) ile zamana geçelim (\(\int_{-\infty}^{\infty} \delta(f - f_0)e^{j2\pi ft}\,df = e^{j2\pi f_0 t}\) ve \(j = \frac{-1}{j}\)):</p>
      \[ \hat{s}(t) = \frac{j}{2}\bigl(e^{-j2\pi F t} - e^{+j2\pi F t}\bigr) = \frac{-1}{2j}\bigl(e^{-j2\pi F t} - e^{+j2\pi F t}\bigr) = \frac{e^{+j2\pi F t} - e^{-j2\pi F t}}{2j} = \mathbf{\sin(2\pi F t)} \]
      <p><em>Faz yorumu:</em> \(\sin(2\pi F t) = \cos\bigl(2\pi F t - \frac{\pi}{2}\bigr)\); yani \(F > 0\) için kosinüs tam \(-90^\circ\) (\(-\frac{\pi}{2}\,\text{rad}\)) faz kaymıştır! (Not: Eğer \(F = 0\) ise \(\cos(0) = 1\) saf DC’dir ve \(\mathcal{H}\{1\} = 0 = \sin(0)\) sağlanır; genel \(F \in \mathbb{R}\) için işaret koruyarak \(\operatorname{sgn}(F)\sin(2\pi F t) = \sin(2\pi |F| t)\) yazılır.)</p>
      \[ \boxed{\cos(2\pi F t) \ast \frac{1}{\pi t} = \sin(2\pi F t)} \qquad (F > 0) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kosinüsün iki Dirac dürtüsünden negatif frekanstaki (\(-F\)) \(+j\) ile, pozitif frekanstaki (\(+F\)) \(-j\) ile çarpıldı; oluşan \(\frac{j}{2}[\delta(f+F)-\delta(f-F)]\) spektrumu tam olarak \(\sin(2\pi Ft)\)’nin standart Fourier dönüşümüdür!</div>
    </div>

    <!-- ADIM 6: 3.15(d) s(t) = exp(j2πFt) -->
    <div class="step-item" data-step-title="Adım 6 — Şık (d): s(t) = exp(j2πFt) — 3 Bölgeli Parça Fonksiyon (F &lt; 0, F = 0, F &gt; 0)">
      <p>Kompleks üstel sinyal \(s(t) = \exp(j2\pi F t) = e^{j2\pi F t}\) frekans alanında yalnızca <strong>tek bir</strong> Dirac dürtüsüne sahiptir:</p>
      \[ S(f) = \mathcal{F}\!\left\{e^{j2\pi F t}\right\} = \delta(f - F) \]
      <p>Hilbert transfer fonksiyonu \(H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f)\) ile çarpıp Dirac süzme özelliğini (\(f = F\) noktasında değerlendirme) uygulayalım:</p>
      \[ \hat{S}(f) = \mathcal{F}\!\left\{\exp(j2\pi F t) \ast \frac{1}{\pi t}\right\} = \delta(f - F)\cdot\bigl[-j\operatorname{sgn}(f)\bigr] = \bigl[-j\operatorname{sgn}(F)\bigr]\,\delta(f - F) \]
      <p>Burada \(F\) parametresinin işareti soruda kısıtlanmadığı için <strong>üç olasılığı</strong> eksiksiz biçimde parça fonksiyon olarak ayırmalıyız:</p>
      \[ \hat{S}(f) = \begin{cases} +j\,\delta(f - F), & F < 0 \quad \bigl(\operatorname{sgn}(F) = -1 \implies -j(-1) = +j\bigr) \\ 0, & F = 0 \quad \bigl(\operatorname{sgn}(0) = 0 \implies \text{DC bastırılır!}\bigr) \\ -j\,\delta(f - F), & F > 0 \quad \bigl(\operatorname{sgn}(F) = +1 \implies -j(+1) = -j\bigr) \end{cases} \]
      <p>Ters Fourier dönüşümünde (<strong>IFT</strong>) \(-j\operatorname{sgn}(F)\) sayısı frekans değişkeni \(f\)’ye değil sabit \(F\)’ye bağlı olduğundan integralin dışına çıkar ve \(\delta(f - F) \rcorr \exp(j2\pi F t)\) olur:</p>
      \[ \hat{s}(t) = \int_{-\infty}^{\infty} \bigl[-j\operatorname{sgn}(F)\bigr]\,\delta(f - F)\,e^{j2\pi ft}\,df = \bigl[-j\operatorname{sgn}(F)\bigr]\,\exp(j2\pi F t) \]
      \[ \boxed{\exp(j2\pi F t) \ast \frac{1}{\pi t} = -j\operatorname{sgn}(F)\,\exp(j2\pi F t) = \begin{cases} +j\,\exp(j2\pi F t), & F < 0 \\ 0, & F = 0 \\ -j\,\exp(j2\pi F t), & F > 0 \end{cases}} \]
      <p><strong>Şık (c) ve Sinüs İçin Süperpozisyon Sağlaması:</strong> \(F > 0\) için \(\cos(2\pi Ft) = \frac{1}{2}e^{j2\pi Ft} + \frac{1}{2}e^{j2\pi(-F)t}\) yazıp (d) sonucunu her iki terime uygularsak \(\frac{1}{2}(-j e^{j2\pi Ft}) + \frac{1}{2}(+j e^{-j2\pi Ft}) = \sin(2\pi Ft)\) birebir geri çıkar! Aynı yöntemle \(\sin(2\pi Ft) = \frac{1}{2j}(e^{j2\pi Ft} - e^{-j2\pi Ft})\) için \(\mathcal{H}\{\sin(2\pi Ft)\} = \frac{1}{2j}(-j e^{j2\pi Ft} - j e^{-j2\pi Ft}) = -\cos(2\pi Ft)\) elde edilir! ✓</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek bir frekans çizgisinden oluşan kompleks üstele \(H_{\mathrm{H}}(f)\) uygulandığında sonuç, çizginin hangi bölgede olduğuna göre (\(+j\), \(0\) veya \(-j\)) değişir; tüm üç durumu kompakt biçimde \(-j\operatorname{sgn}(F)\exp(j2\pi F t)\) olarak tek formülde birleştirdik.</div>
    </div>
  </div>

  <!-- KLAUSUR-TIPP / SINAV TUZAKLARI -->
  <div class="trap-box">
    <div class="trap-title">⚠️ Klausur-Tipp &amp; Resmi Çözüm PDF s. 60 (Kitap S. 54) Kritik Uyarıları!</div>
    <ul>
      <li><strong>1) Resmi Çözüm PDF s. 60’taki Baskı Hatası (Aufgabe 3.15b!):</strong> Resmi çözüm föyünde (Kitap S. 54 / PDF s. 60) ilk satırda \(\mathcal{F}\{\operatorname{si}(\pi t)\ast\frac{1}{\pi t}\} = \operatorname{rect}(f)\cdot(-j\operatorname{sgn}(f))\) doğru yazıldığı hâlde, <strong>ikinci satırdaki IFT integraline geçerken \(-j\) katsayısı baskı hatasıyla düşmüştür!</strong> Bu yüzden ara satırda \(\frac{1}{j\pi t}(\cos(\pi t) - 1)\) görünür ve en son satırda gizlice \(-j\) ile çarpılıp doğru cevap olan \(\frac{1}{\pi t}(1 - \cos(\pi t))\) yazılır. Sen sınavda baştaki \(-j\) çarpanını her satırda koru:
        \[ (-j)\cdot\frac{1}{j\pi t}\bigl(\cos(\pi t) - 1\bigr) = (-1)\cdot\frac{1}{\pi t}\bigl(\cos(\pi t) - 1\bigr) = \frac{1}{\pi t}\bigl(1 - \cos(\pi t)\bigr) \]
        Böylece hiçbir satırda cebirsel tutarsızlık yaşamazsın!</li>
      <li><strong>2) Cauchy Esas Değeri (PV) Simetri Tuzağı (Aufgabe 3.15a!):</strong> \(-\frac{1}{2} < t < \frac{1}{2}\) bölgesinde tekilliğin solundan \(\varepsilon_1\), sağından farklı bir \(\varepsilon_2\) kesersen \(\ln|\varepsilon_1| - \ln|\varepsilon_2| = \ln\bigl|\frac{\varepsilon_1}{\varepsilon_2}\bigr| \neq 0\) kalır ve yanlış sonuca gidersin! Her iki taraftan <strong>tam eşit \(\varepsilon\)</strong> kesip \(\ln|\varepsilon| - \ln|\varepsilon| = 0\) iptalini mutlaka açıkça göster!</li>
      <li><strong>3) \(F < 0,\; F = 0,\; F > 0\) Durumlarını Atlamamak (Aufgabe 3.15d!):</strong> Sınavda \(\delta(f - F)\cdot[-j\operatorname{sgn}(f)]\) ifadesini doğrudan \(-j\delta(f-F)\) yazarsan yalnızca \(F > 0\) durumunu çözmüş olur ve puan kaybedersin! Daima \(-j\operatorname{sgn}(F)\) koru ve 3 durumu ayrı belirt (özellikle \(F = 0 \implies \text{DC} \implies 0\)!).</li>
      <li><strong>4) RWTH IENT \(\operatorname{si}(\pi t)\) Notasyonu:</strong> \(\operatorname{si}(\pi t) = \frac{\sin(\pi t)}{\pi t}\) fonksiyonunun Fourier dönüşümü \([-\frac{1}{2}, \frac{1}{2}]\) aralığında yüksekliği \(1\) olan \(\operatorname{rect}(f)\)’dir; sınırları yanlışlıkla \([-\pi, \pi]\) veya \([-1, 1]\) alma!</li>
    </ul>
  </div>

  <!-- MANTIK & BİRİM KONTROLÜ (PLAUSIBILITÄTSPRÜFUNG) -->
  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Birim Kontrolü (Plausibilitätsprüfung — Aufgabe 3.15 a–d)</div>
    <ul>
      <li><strong>SI Birim Kontrolü:</strong> \(\hat{s}(t) = \int s(\tau)\,\frac{1}{\pi(t-\tau)}\,d\tau\) ifadesinde \(\left[\frac{1}{t-\tau}\right] = \text{s}^{-1}\) ve \([d\tau] = \text{s}\) çarpımı boyutsuz (\(1\)) olduğundan \([\hat{s}(t)] = [s(t)]\) — Hilbert dönüşümü sinyalin fiziksel birimini değiştirmez! ✓</li>
      <li><strong>Çift/Tek Parite Kontrolü:</strong> (a) \(\operatorname{rect}(t)\), (b) \(\operatorname{si}(\pi t)\) ve (c) \(\cos(2\pi Ft)\) üçü de gerçel <strong>çift</strong> sinyallerdir. Bulduğumuz üç dönüşüm de <strong>tek</strong> çıktı:
        \(\hat{s}_a(-t) = \frac{1}{\pi}\ln\left|\frac{-t+1/2}{-t-1/2}\right| = \frac{1}{\pi}\ln\left|\frac{t-1/2}{t+1/2}\right| = -\hat{s}_a(t)\);
        \(\hat{s}_b(-t) = \frac{1-\cos(-\pi t)}{-\pi t} = -\hat{s}_b(t)\);
        \(\sin(-2\pi Ft) = -\sin(2\pi Ft)\). ✓</li>
      <li><strong>Uzak Alan (Asimptotik) Kontrolü (3.15a):</strong> \(|t| \gg \frac{1}{2}\) iken \(\operatorname{rect}(t)\) (toplam alanı \(1\)) uzaktan bir \(\delta(t)\) dürtüsü gibi görünür; dolayısıyla \(\hat{s}_a(t) \approx \frac{1}{\pi t}\) olmalıdır. Gerçekten \(\ln(1+x) \approx x\) ile \(\frac{1}{\pi}\ln\left|\frac{1 + 1/(2t)}{1 - 1/(2t)}\right| \approx \frac{1}{\pi}\bigl(\frac{1}{2t} - (-\frac{1}{2t})\bigr) = \frac{1}{\pi t}\)! ✓</li>
      <li><strong>Sıfır Noktası &amp; Sürerlilik Kontrolü (3.15b):</strong> \(t \to 0\) iken \(\cos(\pi t) \approx 1 - \frac{(\pi t)^2}{2} \implies \hat{s}_b(t) \approx \frac{1}{\pi t}\cdot\frac{\pi^2 t^2}{2} = \frac{\pi t}{2} \to 0\). Pürüzsüz \(\operatorname{si}(\pi t)\)’nin sıçraması olmadığı için Hilbert dönüşümünde de hiçbir sonsuz tekillik oluşmaz! ✓</li>
      <li><strong>Çift Uygulama Kontrolü (3.15c &amp; d):</strong> \(\mathcal{H}\{\mathcal{H}\{e^{j2\pi Ft}\}\} = [-j\operatorname{sgn}(F)]^2 e^{j2\pi Ft} = -\operatorname{sgn}^2(F)\,e^{j2\pi Ft}\), yani \(F \neq 0\) için \(-e^{j2\pi Ft}\) (ve \(F = 0\) için \(0\)). Aynı biçimde \(\cos(2\pi Ft) \xrightarrow{\mathcal{H}} \sin(2\pi Ft) \xrightarrow{\mathcal{H}} -\cos(2\pi Ft)\)! ✓</li>
    </ul>
  </div>
</article>

<!-- ==================== ÖZGÜN PRATİK SORUSU 16 ==================== -->
<div class="practice-card" id="p3-16">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 16 (Soru Tipi 16 — 1’e 1 Pratik)</div>
    <span class="badge purple">Kendi Başına Dene • 3 Kademeli İpucu</span>
  </div>
  <p>Aşağıdaki üç özgün sinyalin Hilbert dönüşümlerini (\(\hat{s}_i(t) = s_i(t) \ast \frac{1}{\pi t}\)) uygun alanı (zaman veya frekans) seçerek hiçbir cebirsel adım atlamadan hesaplayınız:<br />
  <strong>Bölüm A:</strong> \(s_1(t) = 2\operatorname{rect}\!\left(\frac{t}{4}\right)\) (hem \(|t| > 2\) hem de \(-2 \le t \le 2\) bölgesinde <strong>Cauchy PV</strong> adımlarını açıkça göstererek!).<br />
  <strong>Bölüm B:</strong> \(s_2(t) = 3\operatorname{si}(2\pi t)\) (frekans alanında \(\hat{S}_2(f)\)’yi kurup iki parçalı ters FT ile!).<br />
  <strong>Bölüm C:</strong> \(s_3(t) = 5 + 4\sin(2\pi F_0 t)\) (\(F_0 > 0\), frekans alanında Dirac süzmesiyle; sabit \(5\) terimine dikkat!).</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🔧 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <strong>Bölüm A</strong>’da \(\operatorname{rect}\bigl(\frac{t}{4}\bigr) = 1 \iff \left|\frac{t}{4}\right| \le \frac{1}{2} \iff -2 \le t \le 2\); sınırlar \([-2, 2]\) olduğu için zaman alanı integrali \(\frac{2}{\pi}\int_{-2}^{2}\frac{d\tau}{t-\tau}\) kurulur.<br />
    <strong>Bölüm B</strong>’de önce \(s_2(t)\)’nin Fourier spektrumu \(S_2(f)\) bulunur (Aufgabe 3.13’ten \(\operatorname{si}(2\pi t) \fcorr \frac{1}{2}\operatorname{rect}\bigl(\frac{f}{2}\bigr)\)), ardından \(-j\operatorname{sgn}(f)\) ile çarpılıp \([-1, 0]\) ve \([0, 1]\) aralıklarında IFT alınır.<br />
    <strong>Bölüm C</strong>’de doğrusallık kullan: \(S_3(f) = 5\delta(f) + 4\cdot\frac{j}{2}[\delta(f+F_0) - \delta(f-F_0)]\) yaz ve her Dirac’ı ayrı ayrı \(-j\operatorname{sgn}(f)\) ile çarp!
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <strong>Bölüm A:</strong> \(\int \frac{d\tau}{t-\tau} = -\ln|t-\tau|\); \(-2 < t < 2\) bölgesinde \([-2, t-\varepsilon]\) ve \([t+\varepsilon, 2]\) parçalarını toplayıp \(\ln|\varepsilon| - \ln|\varepsilon| = 0\) iptalini yap.<br />
    <strong>Bölüm B:</strong> \(\hat{S}_2(f) = \frac{3}{2}\operatorname{rect}\bigl(\frac{f}{2}\bigr)\cdot[-j\operatorname{sgn}(f)]\). IFT’de baştaki \(-\frac{3j}{2}\) çarpanını sakın düşürme! \(\frac{-3j}{2}\cdot\frac{1}{j2\pi t} = -\frac{3}{4\pi t}\).<br />
    <strong>Bölüm C:</strong> \(f = 0\)’da \(\operatorname{sgn}(0) = 0\) (DC sıfırlanır!). \(f = -F_0\)’da \((+2j)(+j) = -2\); \(f = +F_0\)’da \((-2j)(-j) = -2\)!
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <strong>Ara Kontrol Değerleri:</strong><br />
    • Bölüm A: \(\hat{s}_1(t) = \frac{2}{\pi}\ln\left|\frac{t+2}{t-2}\right|\) (sayısal kontrol: \(t = 4\)’te \(\hat{s}_1(4) = \frac{2}{\pi}\ln(3) \approx 0{,}6994\); \(t = 0\)’da \(0\)).<br />
    • Bölüm B: \(\hat{s}_2(t) = \frac{3}{2\pi t}\bigl(1 - \cos(2\pi t)\bigr)\) (sayısal kontrol: \(t = \frac{1}{2}\)’de \(\frac{6}{\pi} \approx 1{,}9099\); \(t = 1\)’de \(0\)).<br />
    • Bölüm C: \(\hat{s}_3(t) = -4\cos(2\pi F_0 t)\) (sabit \(5\) tamamen yok oldu!).
  </div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü — \(s_1(t) = 2\operatorname{rect}\bigl(\frac{t}{4}\bigr)\) (Zaman Alanı + Cauchy PV):</strong></p>
      <p>1) Destek aralığını bulalım: \(\left|\frac{\tau}{4}\right| \le \frac{1}{2} \iff |\tau| \le 2 \iff -2 \le \tau \le 2\). Bu aralıkta \(s_1(\tau) = 2\), dışında \(0\)’dır:</p>
      \[ \hat{s}_1(t) = \int_{-\infty}^{\infty} 2\operatorname{rect}\!\left(\frac{\tau}{4}\right)\frac{1}{\pi(t - \tau)}\,d\tau = \frac{2}{\pi}\int_{-2}^{2} \frac{1}{t - \tau}\,d\tau \]
      <p>2) <strong>Bölge 1 (\(|t| > 2\), tekillik yok):</strong> \(\int \frac{d\tau}{t-\tau} = -\ln|t-\tau|\) ile:</p>
      \[ \begin{aligned} \hat{s}_1(t) &= \left[-\frac{2}{\pi}\ln|t - \tau|\right]_{\tau = -2}^{\tau = 2} = -\frac{2}{\pi}\Bigl(\ln|t - 2| - \ln\bigl|t - (-2)\bigr|\Bigr) \\ &= -\frac{2}{\pi}\bigl(\ln|t - 2| - \ln|t + 2|\bigr) = \frac{2}{\pi}\bigl(\ln|t + 2| - \ln|t - 2|\bigr) = \mathbf{\frac{2}{\pi}\ln\left|\frac{t + 2}{t - 2}\right|} \end{aligned} \]
      <p>3) <strong>Bölge 2 (\(-2 < t < 2\), \(\tau = t\) tekilliği için Cauchy Esas Değeri — PV):</strong> Simetrik \((t-\varepsilon,\; t+\varepsilon)\) aralığını çıkaralım:</p>
      \[ \begin{aligned} \hat{s}_1(t) &= \lim_{\varepsilon \to 0^+} \frac{2}{\pi}\left\{\int_{-2}^{t-\varepsilon}\frac{d\tau}{t - \tau} + \int_{t+\varepsilon}^{2}\frac{d\tau}{t - \tau}\right\} \\ &= \lim_{\varepsilon \to 0^+} \left(-\frac{2}{\pi}\right)\left[\bigl(\ln|\varepsilon| - \ln|t + 2|\bigr) + \bigl(\ln|t - 2| - \ln|-\varepsilon|\bigr)\right] \\ &= \lim_{\varepsilon \to 0^+} \left(-\frac{2}{\pi}\right)\Bigl(\cancel{\ln|\varepsilon|} - \ln|t + 2| + \ln|t - 2| - \cancel{\ln|\varepsilon|}\Bigr) = \mathbf{\frac{2}{\pi}\ln\left|\frac{t + 2}{t - 2}\right|} \end{aligned} \]
      <p>(\(t = \pm 2\) sıçrama kenarlarında logaritmik olarak \(\pm\infty\)’a ıraksar.)</p>

      <p><strong>Bölüm B Çözümü — \(s_2(t) = 3\operatorname{si}(2\pi t)\) (Frekans Alanı + İki Parçalı IFT):</strong></p>
      <p>1) Önce \(S_2(f)\)’yi kuralım: Aufgabe 3.13(a)’da \(\frac{1}{2}\operatorname{rect}\bigl(\frac{f}{2}\bigr) \rcorr \operatorname{si}(2\pi t)\) olduğunu göstermiştik (çünkü \(\int_{-1}^{1}\frac{1}{2}e^{j2\pi ft}\,df = \frac{\sin(2\pi t)}{2\pi t} = \operatorname{si}(2\pi t)\)). Doğrusallıkla \(3\) ile çarparsak:</p>
      \[ S_2(f) = \frac{3}{2}\operatorname{rect}\!\left(\frac{f}{2}\right) \qquad \left(-1 \le f \le 1 \text{ aralığında } \frac{3}{2},\text{ dışında } 0\right) \]
      <p>2) Hilbert transfer fonksiyonu \(H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f)\) ile çarpalım:</p>
      \[ \hat{S}_2(f) = \frac{3}{2}\operatorname{rect}\!\left(\frac{f}{2}\right)\cdot\bigl[-j\operatorname{sgn}(f)\bigr] \]
      <p>3) İki parçalı Ters Fourier Dönüşümü (<strong>IFT</strong>): \(t = 0\) için \(\hat{s}_2(0) = -\frac{3j}{2}\bigl[(-1)\cdot 1 + (+1)\cdot 1\bigr] = 0\). Şimdi \(t \neq 0\) için baştaki \(-\frac{3j}{2}\) sabitini her satırda koruyarak hesaplayalım:</p>
      \[ \begin{aligned} \hat{s}_2(t) &= \left(-\frac{3j}{2}\right)\left[\int_{-1}^{0}(-1)\,e^{j2\pi ft}\,df + \int_{0}^{1}(+1)\,e^{j2\pi ft}\,df\right] \\ &= \left(-\frac{3j}{2}\right)\left\{\left[-\frac{e^{j2\pi ft}}{j2\pi t}\right]_{-1}^{0} + \left[+\frac{e^{j2\pi ft}}{j2\pi t}\right]_{0}^{1}\right\} \\ &= \left(-\frac{3j}{2}\right)\cdot\frac{1}{j2\pi t}\Bigl[\bigl(-e^{0} + e^{-j2\pi t}\bigr) + \bigl(e^{+j2\pi t} - e^{0}\bigr)\Bigr] \\ &= -\frac{3\cancel{j}}{4\cancel{j}\pi t}\Bigl(\underbrace{e^{j2\pi t} + e^{-j2\pi t}}_{=\,2\cos(2\pi t)} - 2\Bigr) = -\frac{3}{4\pi t}\cdot 2\bigl(\cos(2\pi t) - 1\bigr) \\ &= \mathbf{\frac{3}{2\pi t}\bigl(1 - \cos(2\pi t)\bigr)} \qquad \left(\text{ve } \hat{s}_2(0) = 0\right) \end{aligned} \]

      <p><strong>Bölüm C Çözümü — \(s_3(t) = 5 + 4\sin(2\pi F_0 t)\) (\(F_0 > 0\), Frekans Alanı Dirac Süzmesi):</strong></p>
      <p>1) Fourier spektrumu (\(1 \fcorr \delta(f)\) ve \(\sin(2\pi F_0 t) \fcorr \frac{j}{2}[\delta(f+F_0) - \delta(f-F_0)]\)):</p>
      \[ S_3(f) = 5\delta(f) + 4\cdot\frac{j}{2}\bigl[\delta(f + F_0) - \delta(f - F_0)\bigr] = 5\delta(f) + 2j\,\delta(f + F_0) - 2j\,\delta(f - F_0) \]
      <p>2) \(H_{\mathrm{H}}(f) = -j\operatorname{sgn}(f)\) ile çarpıp her Dirac dürtüsünü kendi konumunda değerlendirelim (\(F_0 > 0\)):</p>
      <ul>
        <li>\(f = 0\): \(5\delta(f)\cdot\bigl[-j\operatorname{sgn}(0)\bigr] = 5\delta(f)\cdot 0 = \mathbf{0}\) (DC bileşeni tamamen bastırıldı!).</li>
        <li>\(f = -F_0 < 0\): \(2j\,\delta(f + F_0)\cdot\bigl[-j\cdot(-1)\bigr] = 2j\cdot(+j)\,\delta(f + F_0) = 2j^2\,\delta(f + F_0) = \mathbf{-2\,\delta(f + F_0)}\) (çünkü \(j^2 = -1\)).</li>
        <li>\(f = +F_0 > 0\): \(-2j\,\delta(f - F_0)\cdot\bigl[-j\cdot(+1)\bigr] = (+2j^2)\,\delta(f - F_0) = \mathbf{-2\,\delta(f - F_0)}\).</li>
      </ul>
      <p>3) Toplayıp Ters FT (<strong>IFT</strong>) ile zamana dönelim:</p>
      \[ \hat{S}_3(f) = -2\bigl[\delta(f + F_0) + \delta(f - F_0)\bigr] = -4\cdot\underbrace{\frac{1}{2}\bigl[\delta(f + F_0) + \delta(f - F_0)\bigr]}_{\rcorr\,\cos(2\pi F_0 t)} \;\rcorr\; \mathbf{\hat{s}_3(t) = -4\cos(2\pi F_0 t)} \]

      <div class="plaus-box">
        <div class="plaus-title">✅ Mantık &amp; Çapraz Kontrol (Plausibilitätsprüfung — Pratik Sorusu 16)</div>
        <ul>
          <li><strong>Ölçekleme Kuralı Çapraz Kontrolü (\(\mathcal{H}\{x(at)\} = \operatorname{sgn}(a)\hat{x}(at)\)):</strong>
            <br />• Bölüm A’da \(a = \frac{1}{4} > 0\): \(2\cdot\hat{s}_{\text{3.15a}}\bigl(\frac{t}{4}\bigr) = \frac{2}{\pi}\ln\left|\frac{t/4 + 1/2}{t/4 - 1/2}\right| = \frac{2}{\pi}\ln\left|\frac{t + 2}{t - 2}\right|\). Birebir aynı! ✓
            <br />• Bölüm B’de \(a = 2 > 0\): \(3\cdot\hat{s}_{\text{3.15b}}(2t) = 3\cdot\frac{1}{\pi(2t)}\bigl(1 - \cos(\pi\cdot 2t)\bigr) = \frac{3}{2\pi t}\bigl(1 - \cos(2\pi t)\bigr)\). Birebir aynı! ✓</li>
          <li><strong>Uzak Alan &amp; Parite Kontrolü:</strong> \(s_1(t)\)’nin toplam alanı \(2\cdot 4 = 8\) olduğundan \(|t| \gg 2\) için \(\hat{s}_1(t) \approx \frac{8}{\pi t}\) olmalı; gerçekten \(\frac{2}{\pi}\ln\left|\frac{1+2/t}{1-2/t}\right| \approx \frac{2}{\pi}\cdot\frac{4}{t} = \frac{8}{\pi t}\)! Hem \(\hat{s}_1(t)\) hem \(\hat{s}_2(t)\) çift girişlerden <strong>tek</strong> çıkış verdi. ✓</li>
          <li><strong>Faz Kayması &amp; DC Kontrolü (Bölüm C):</strong> \(4\sin\bigl(2\pi F_0 t - \frac{\pi}{2}\bigr) = -4\cos(2\pi F_0 t)\) (tek giriş \(\to\) çift çıkış!) ve sabit \(5\) terimi \(H_{\mathrm{H}}(0) = 0\) nedeniyle sıfırlandı! ✓</li>
        </ul>
      </div>
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end">
  <button type="button" class="done-toggle" data-done="sec-u-kap3">✓ Kapitel 3 Übung Tamamlandı</button>
</div>
`;
