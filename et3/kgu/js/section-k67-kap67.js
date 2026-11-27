window.KGU_SECTIONS = window.KGU_SECTIONS || {};
window.KGU_SECTIONS['sec-k-kap67'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🚀 Sıfırdan Korrelation &amp; Stochastik Köprüsü</span>
    <span class="hero-tag">📗 Kapitel 6 &amp; 7 • Aufgabe 6.1–6.7 (7 Tam Çözüm)</span>
    <span class="hero-tag">📄 Kitap S. 18–19 (PDF s. 24–25) • Çözüm S. 54–56 (PDF s. 60–62)</span>
    <span class="hero-tag">🎯 4 Soru Tipi (KT-21…KT-24) • 4 Özgün Pratik (12 İpucu)</span>
  </div>
  <h1>Kapitel 6 &amp; 7 — Korrelation (AKF/KKF/LDS), Wiener-Lee &amp; Stochastische Signale (PDF/CDF/Momentler)</h1>
  <p>Bu bölümde <strong>RWTH Aachen ET3</strong> (<em>Grundgebiete der Elektrotechnik 3 — Elektrik Mühendisliğinin Temelleri 3: Sinyaller ve Sistemler</em>, <strong>IENT</strong> — <em>Institut für Nachrichtentechnik / İletişim Tekniği Enstitüsü</em>, Prof. A. Raake, C. Rohlfing &amp; J.-R. Ohm, Ausgabe 2025) <strong>KGÜ</strong> (<em>Kleingruppenübungen</em> — Küçük Grup Alıştırmaları) kitapçığının <strong>Sayfa 18–19</strong>’undaki tüm <strong>7 görevi (Aufgabe 6.1–6.7)</strong> tek bir cebirsel adım dahi atlamadan çözüyoruz. <strong>Vorlesung</strong> (ders anlatımı) V01–V12’de henüz yalnızca Kapitel 1–4 işlendiği için, <strong>Kapitel 6 (Korrelation)</strong> ve <strong>Kapitel 7 (Stochastische Prozesse)</strong> konularını hiç görmemiş olduğunu varsayıyor ve önce hemen aşağıdaki <strong>Sıfırdan Hızlı Başlangıç Köprüsü</strong> ile tüm yapıyı en temel tuğlasından itibaren kuruyoruz!</p>
</div>

<!-- HIZLI ATLAMA ÇUBUĞU -->
<nav class="sub-jump" aria-label="Kapitel 6–7 Hızlı Atlama">
  <a href="#k67-bridge">🚀 Sıfırdan Köprü</a>
  <a href="#kt-21">KT-21</a>
  <a href="#k6-1">6.1 (a–b)</a>
  <a href="#k6-2">6.2</a>
  <a href="#kt21-pratik">Pratik 21</a>
  <a href="#kt-22">KT-22</a>
  <a href="#k6-3">6.3</a>
  <a href="#kt22-pratik">Pratik 22</a>
  <a href="#kt-23">KT-23</a>
  <a href="#k6-4">6.4 (a–d)</a>
  <a href="#k6-5">6.5 (a–c)</a>
  <a href="#k6-6">6.6 (a–d)</a>
  <a href="#kt23-pratik">Pratik 23</a>
  <a href="#kt-24">KT-24</a>
  <a href="#k6-7">6.7 (a–d)</a>
  <a href="#kt24-pratik">Pratik 24</a>
  <a href="#klab-pdf-akf" onclick="goKguSec('sec-k-labs-quiz','klab-pdf-akf');return false">🧪 Lab K4</a>
</nav>

<!-- =========================================================================
     SIFIRDAN HIZLI BAŞLANGIÇ KÖPRÜSÜ (VORLESUNG V01–V12 → KAPİTEL 6 & 7)
     ========================================================================= -->
<div class="zbridge-hero" id="k67-bridge">
  <div class="tag-row">
    <span class="hero-tag">🧩 Vorlesung V01–V12’de Henüz İşlenmedi — Sıfırdan Kurulum!</span>
    <span class="hero-tag">📡 AKF / KKF / ESD / LDS</span>
    <span class="hero-tag">⚙️ Wiener-Lee Teoremi</span>
    <span class="hero-tag">🎲 PDF / CDF / Momentler / Beyaz Gürültü</span>
  </div>
  <h2>🚀 Sıfırdan Hızlı Başlangıç Köprüsü: Korrelation (AKF/LDS), Wiener-Lee &amp; Stochastik (PDF/CDF/Momentler)</h2>
  <p>Şimdiye kadar ET3’te gördüğün tüm sinyaller (örneğin \(\cos(2\pi f_0 t)\) veya \(\operatorname{rect}(t)\)) <strong>deterministikti</strong> — yani her \(t\) anındaki değerini bir formülle kesin olarak önceden biliyorduk. Gerçek bir haberleşme kanalında ise müzik, konuşma, dijital bit akışı ve elektronik termal gürültü önceden tam bilinemez; bunlar <strong>rastgele (stokastik)</strong> sinyallerdir! Peki formülünü bilmediğimiz rastgele bir sinyali nasıl analiz eder ve bir <strong>LTI</strong> (<em>Linear Time-Invariant</em> — Doğrusal ve Zamanla Değişmez) filtreden nasıl geçiririz? Cevap, aşağıdaki <strong>5 temel fiziksel araçta</strong> gizlidir — şimdi her birini en baştan, günlük hayattan benzetmelerle öğrenelim.</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">0.1 Beş Temel Yapı Taşı: Korelasyon, Spektral Yoğunluk, Wiener-Lee ve Olasılık Dağılımları</div>
      <div style="font-size:13px;color:var(--text-muted)">Aufgabe 6.1–6.7’nin tamamını çözmek için gereken her formülün fiziksel sezgisi ve sıfırdan anlamı</div>
    </div>
    <span class="slide-badge">KAPİTEL 6 &amp; 7 ÇEKİRDEK REHBERİ</span>
  </div>

  <!-- 1) AKF & KKF -->
  <div class="intuition-box">
    <div class="intuition-title">1️⃣ Korelasyon (Korrelation): "İki Sinyal Birbirine Ne Kadar Benziyor?"</div>
    <p>Elinde iki sinyal \(s_1(t)\) ve \(s_2(t)\) olduğunu düşün. İkinci sinyali zaman ekseninde \(\tau\) (tau — kaydırma gecikmesi) kadar kaydırıp birinci sinyalin eşleniğiyle çarpar ve tüm zaman boyunca toplarsan, aralarındaki <strong>benzerlik derecesini</strong> ölçersin! Bu ölçüme <strong>KKF</strong> (<span class="de-term" data-tr="Çapraz korelasyon fonksiyonu — iki farklı sinyalin τ zaman kaydırmasına göre benzerliğini ölçen fonksiyon">Kreuzkorrelationsfunktion</span>) \(\varphi_{12}(\tau)\) denir. Eğer bir sinyali <strong>kendi kaydırılmış kopyasıyla</strong> karşılaştırırsan (yani \(s_1 = s_2 = s\)), buna <strong>AKF</strong> (<span class="de-term" data-tr="Öz-korelasyon fonksiyonu — bir sinyalin kendisinin τ kadar kaydırılmış kopyasıyla benzerliğini ölçen fonksiyon">Autokorrelationsfunktion</span>) \(\varphi_{ss}(\tau)\) denir.</p>
    <p><strong>Gündelik Benzetme:</strong> Bir radyo sinyali havada yavaşça dalgalanıyorsa \(t\) anındaki değeri ile \(t + 1\text{ ms}\) anındaki değeri neredeyse aynıdır (\(\varphi_{ss}(\tau)\) geniştir). Çok hızlı ve kaotik titreyen bir gürültüde ise bir mikro saniye sonraki değer tamamen farklıdır (\(\varphi_{ss}(\tau)\) yalnızca \(\tau = 0\)’da sivri bir iğnedir)!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Enerji Sinyalleri (\(E &lt; \infty\)) — AKF, KKF &amp; ESD</h4>
      <p>Sonlu enerjili sinyallerde (ör. darbeler, dürtü yanıtları \(h(t)\)):</p>
      \[
      \begin{aligned}
      \varphi^{E}_{12}(\tau) &= \int_{-\infty}^{\infty} s_1^*(t)\,s_2(t + \tau)\,\mathrm{d}t \\
      \varphi^{E}_{ss}(\tau) &= \int_{-\infty}^{\infty} s^*(t)\,s(t + \tau)\,\mathrm{d}t = s^*(-\tau) * s(\tau)
      \end{aligned}
      \]
      <p><strong>Wiener-Khintchine (Enerji):</strong> Enerji-AKF’nin <strong>FT</strong> (<em>Fourier-Transformation</em> — Fourier Dönüşümü) karşılığı <strong>ESD</strong> (<span class="de-term" data-tr="Enerji yoğunluk spektrumu — sinyalin enerjisinin frekans eksenine nasıl dağıldığını gösteren |S(f)|² fonksiyonu">Energiedichtespektrum</span>) olur:</p>
      \[ \varphi^{E}_{ss}(\tau) \;\fcorr\; \Phi^{E}_{ss}(f) = |S(f)|^2, \qquad E_s = \varphi^{E}_{ss}(0) = \int_{-\infty}^{\infty} |S(f)|^2\,\mathrm{d}f \]
    </div>
    <div class="formula-card">
      <h4>Güç Sinyalleri &amp; Durağan Rastgele Süreçler (\(L &lt; \infty\)) — AKF &amp; LDS</h4>
      <p>Sonsuz süreli periyodik veya rastgele sinyallerde zaman ortalaması (veya istatistiksel beklenen değer \(\mathcal{E}\{\cdot\}\)) alınır:</p>
      \[
      \begin{aligned}
      \varphi^{L}_{12}(\tau) &= \lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} s_1^*(t)\,s_2(t + \tau)\,\mathrm{d}t \\
      \varphi_{ss}(\tau) &= \mathcal{E}\big\{s^*(t)\,s(t + \tau)\big\}
      \end{aligned}
      \]
      <p><strong>Wiener-Khintchine (Güç):</strong> Güç-AKF’nin Fourier dönüşümü <strong>LDS</strong> (<span class="de-term" data-tr="Güç yoğunluk spektrumu — ortalama gücün frekans eksenindeki dağılımı; birimi W/Hz veya V²/Hz">Leistungsdichtespektrum</span>) \(\Phi_{ss}(f)\)’dir:</p>
      \[ \varphi_{ss}(\tau) \;\fcorr\; \Phi_{ss}(f), \qquad L_s = \varphi_{ss}(0) = \int_{-\infty}^{\infty} \Phi_{ss}(f)\,\mathrm{d}f \]
    </div>
  </div>

  <!-- 2) ALTIN AKF OKUMA KURALLARI -->
  <div class="callout success">
    <div class="callout-title">2️⃣ Altın AKF Okuma Kuralları: Tek Bir \(\varphi_{ss}(\tau)\) Formülünden 3 Büyüklüğü Anında Okuma!</div>
    <p>Durağan (<span class="de-term" data-tr="Durağan süreç — ortalama ve AKF gibi istatistiksel özellikleri zaman ekseninde kaydırmayla değişmeyen rastgele süreç">stationär</span>), gerçel ve periyodik bileşen içermeyen bir \(s(t)\) sürecinin AKF’si verildiğinde şu <strong>dört eşitlik</strong> sınavda her soruyu saniyeler içinde açar:</p>
    <div class="formula-box">
      \[
      \begin{aligned}
      \text{(i) Toplam Ortalama Güç (Leistung):} &\quad L_s = \mathcal{E}\{s^2(t)\} = \varphi_{ss}(0) = \int_{-\infty}^{\infty} \Phi_{ss}(f)\,\mathrm{d}f \\
      \text{(ii) Ortalama Değer Karesi (DC Gücü):} &\quad m_s^2 = \lim_{\tau\to\infty} \varphi_{ss}(\tau) \;\Longrightarrow\; \boxed{m_s = \pm\sqrt{\varphi_{ss}(\infty)}} \\
      \text{(iii) Oto-kovaryans (Autokovarianzfunktion):} &\quad \mu_{ss}(\tau) := \mathcal{E}\big\{(s(t) - m_s)(s(t+\tau) - m_s)\big\} = \varphi_{ss}(\tau) - m_s^2 \\
      \text{(iv) Varyans / Streuung (AC Dalgalanma Gücü):} &\quad \sigma_s^2 = \mu_{ss}(0) = L_s - m_s^2 \;\Longleftrightarrow\; \boxed{L_s = \sigma_s^2 + m_s^2}
      \end{aligned}
      \]
    </div>
    <p><strong>Fiziksel Sezgi (Elektrik Mühendisliği Benzetmesi):</strong> Bir sinyalin toplam gücü \(L_s\) iki parçadan oluşur: <strong>DC (doğru bileşen) gücü \(m_s^2\)</strong> (sinyalin sabit kayması) + <strong>AC (dalgalanma) gücü \(\sigma_s^2\)</strong> (ortalamanın etrafındaki titreşim enerjisi)! \(\tau = 0\) anında ikisi birlikte okunur (\(\varphi_{ss}(0) = m_s^2 + \sigma_s^2\)). \(\tau \to \infty\) olduğunda ise rastgele titreşimler birbirini tamamen unutur (\(\mu_{ss}(\infty) = 0\)), geriye yalnızca hiç kaybolmayan sabit DC tabanı \(m_s^2\) kalır! Frekans alanında bu sabit DC tabanı, \(f = 0\) noktasında \(m_s^2\,\delta(f)\) şeklinde bir Dirac iğnesi yaratır.</p>
  </div>

  <!-- 3) WIENER-LEE -->
  <div class="intuition-box">
    <div class="intuition-title">3️⃣ Wiener-Lee Teoremi: Rastgele Bir Süreç LTI Filtreden Geçince Çıkışın AKF ve LDS’si Ne Olur?</div>
    <p>Giriş sinyali \(s(t)\) rastgele olduğu için onun Fourier dönüşümü \(S(f)\) klasik anlamda mevcut değildir — yani deterministikteki \(G(f) = H(f)\cdot S(f)\) formülünü doğrudan yazamayız! Ancak <strong>AKF</strong> ve <strong>LDS</strong> tamamen deterministik fonksiyonlardır. Bir \(s(t)\) süreci, dürtü yanıtı \(h(t)\) ve transfer fonksiyonu \(H(f) = \mathcal{F}\{h(t)\}\) olan bir <strong>LTI</strong> sistemden geçip \(g(t) = s(t) * h(t)\) çıkışını ürettiğinde <strong>Wiener-Lee Teoremi</strong> devreye girer:</p>
  </div>

  <div class="formula-box">
    \[
    \begin{aligned}
    \text{Frekans Alanı (Çarpma!):} &\qquad \boxed{\Phi_{gg}(f) = |H(f)|^2 \cdot \Phi_{ss}(f)} \\
    \text{Zaman Alanı (Konvolüsyon!):} &\qquad \boxed{\varphi_{gg}(\tau) = \varphi_{ss}(\tau) * \varphi^{E}_{hh}(\tau)} \qquad \text{burada } \varphi^{E}_{hh}(\tau) = h^*(-\tau) * h(\tau) \\
    \text{Kovaryans ve Ortalama:} &\qquad \mu_{gg}(\tau) = \mu_{ss}(\tau) * \varphi^{E}_{hh}(\tau), \qquad m_g = m_s \cdot H(0) = m_s \int_{-\infty}^{\infty} h(t)\,\mathrm{d}t
    \end{aligned}
    \]
  </div>

  <!-- 4) STOKASTİK: PDF, CDF, MOMENTLER, BEYAZ GÜRÜLTÜ & BAĞIMSIZ TOPLAM -->
  <div class="intuition-box">
    <div class="intuition-title">4️⃣ Stokastik Genlik İstatistiği: PDF \(p_s(x)\), CDF \(P_s(x)\), Momentler, Beyaz Gürültü &amp; Bağımsız Toplam</div>
    <p>Korelasyon sinyalin <em>zaman ekseninde</em> ne kadar hızlı değiştiğini anlatırken, <strong>PDF</strong> (<span class="de-term" data-tr="Olasılık yoğunluk fonksiyonu — Almanca Wahrscheinlichkeitsdichtefunktion (WDF) veya Verteilungsdichtefunktion; eğri altındaki alan olasılığı verir">Wahrscheinlichkeitsdichtefunktion</span>) \(p_s(x)\) ve <strong>CDF</strong> (<span class="de-term" data-tr="Kümülatif dağılım fonksiyonu — Almanca Verteilungsfunktion; sinyalin x değerinin altında veya ona eşit olma olasılığı P(s ≤ x)">Verteilungsfunktion</span>) \(P_s(x)\) sinyalin <em>genlik ekseninde</em> hangi değerleri ne sıklıkla aldığını anlatır!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>PDF \(p_s(x)\), CDF \(P_s(x)\) ve Moment Formülleri</h4>
      <ul>
        <li><strong>Toplam Olasılık (Normalizasyon):</strong> \(\int_{-\infty}^{\infty} p_s(x)\,\mathrm{d}x = 1\) ve daima \(p_s(x) \ge 0\).</li>
        <li><strong>CDF ↔ PDF İlişkisi:</strong> \(P_s(x) = \operatorname{Prob}\{s \le x\} = \int_{-\infty}^{x} p_s(\xi)\,\mathrm{d}\xi\) ve \(p_s(x) = \frac{\mathrm{d}}{\mathrm{d}x}P_s(x)\).</li>
        <li><strong>Aralık Olasılığı:</strong> \(\operatorname{Prob}\{x_1 &lt; s \le x_2\} = \int_{x_1}^{x_2} p_s(x)\,\mathrm{d}x = P_s(x_2) - P_s(x_1)\).</li>
        <li><strong>Ortalama (1. Moment):</strong> \(m_s = \mathcal{E}\{s\} = \int_{-\infty}^{\infty} x\,p_s(x)\,\mathrm{d}x\).</li>
        <li><strong>Karesel Ortalama / Güç (2. Moment):</strong> \(L_s = \mathcal{E}\{s^2\} = \int_{-\infty}^{\infty} x^2\,p_s(x)\,\mathrm{d}x\).</li>
        <li><strong>Varyans (2. Merkezi Moment):</strong> \(\sigma_s^2 = \mathcal{E}\{(s - m_s)^2\} = L_s - m_s^2\).</li>
        <li><strong>Ayrık Değerler (Örn. İkili 0/1):</strong> \(P_s(x)\) basamaklıdır (\(\varepsilon\)), türevi \(p_s(x)\) ise ağırlıkları olasılık olan Dirac iğneleridir (\(\sum P_i\,\delta(x - x_i)\))!</li>
      </ul>
    </div>
    <div class="formula-card">
      <h4>Beyaz Gürültü, 2 Özel Dağılım &amp; Bağımsız Toplam</h4>
      <ul>
        <li><strong>Beyaz Gürültü (<span class="de-term" data-tr="Beyaz gürültü — tüm frekanslarda sabit güç yoğunluğuna sahip, farklı anlarda tamamen ilişkisiz ideal gürültü modeli">Weißes Rauschen</span>):</strong>
          \[ \Phi_{ss}(f) = N_0 = \text{sabit} &gt; 0 \;\Longleftrightarrow\; \varphi_{ss}(\tau) = N_0\,\delta(\tau) \]
          (Tıpkı beyaz ışığın tüm renkleri eşit taşıması gibi, beyaz gürültü de tüm frekansları eşit güç yoğunluğu \(N_0\) ile taşır!)</li>
        <li><strong>Düzgün Dağılım (<span class="de-term" data-tr="Düzgün dağılım — belirli bir [a, b] aralığındaki tüm değerlerin eşit olasılık yoğunluğuna sahip olması">Gleichverteilung</span>) \([x_1, x_2]\):</strong> Genişlik \(\Delta = x_2 - x_1\), merkez \(m_s = \frac{x_1+x_2}{2}\):
          \[ p_s(x) = \frac{1}{\Delta}\operatorname{rect}\!\left(\frac{x - m_s}{\Delta}\right), \qquad \sigma_s^2 = \frac{\Delta^2}{12}, \qquad L_s = \frac{\Delta^2}{12} + m_s^2 \]</li>
        <li><strong>Gauss Dağılımı (<span class="de-term" data-tr="Gauss / Normal dağılım — çan eğrisi biçimindeki en temel doğa dağılımı; yalnızca m_s ve σ_s² ile tamamen belirlenir">Gauß-Verteilung</span>):</strong>
          \[ p_s(x) = \frac{1}{\sqrt{2\pi\sigma_s^2}}\,e^{-\frac{(x - m_s)^2}{2\sigma_s^2}} \]</li>
        <li><strong>Bağımsız İki Sürecin Toplamı (\(f = s + n\)):</strong> \(s(t)\) ve \(n(t)\) <span class="de-term" data-tr="İstatistiksel bağımsız — bir sinyalin değerini bilmek diğerinin olasılık dağılımını hiç değiştirmez">statistisch unabhängig</span> ise:
          \[ \boxed{p_f(x) = (p_s * p_n)(x)}, \qquad m_f = m_s + m_n, \qquad \sigma_f^2 = \sigma_s^2 + \sigma_n^2 \]</li>
      </ul>
    </div>
  </div>

  <!-- ZİHİN HARİTASI SVG (BONUS SVG) -->
  <div class="diagram-box">
    <svg id="k67-svg-bridge" viewBox="0 0 860 278" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kapitel 6 ve 7 Korrelation, Wiener-Lee ve Stochastik Görsel Zihin Haritası">
      <defs>
        <marker id="k67-b-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k67-b-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cyan)" />
        </marker>
        <marker id="k67-b-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-purple)" />
        </marker>
      </defs>

      <!-- Box 1: Time Correlation -->
      <rect x="14" y="16" width="248" height="106" rx="12" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="138" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Zaman Alanı: AKF &amp; Kovaryans</text>
      <text x="138" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">φ_ss(τ) = μ_ss(τ) + m_s²</text>
      <text x="138" y="80" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">τ = 0 → L_s = φ_ss(0) = σ_s² + m_s²</text>
      <text x="138" y="98" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">τ → ∞ → m_s² = φ_ss(∞) ⇒ m_s = ±√c</text>
      <text x="138" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">(Aufgabe 6.1, 6.2, 6.5, 6.7)</text>

      <!-- Arrow 1 <-> 2: Wiener-Khintchine -->
      <line x1="264" y1="68" x2="346" y2="68" stroke="var(--rwth-blue)" stroke-width="2.4" marker-start="url(#k67-b-arr-blue)" marker-end="url(#k67-b-arr-blue)" />
      <text x="305" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">FT (∘─●)</text>
      <text x="305" y="84" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Wiener-Khintchine</text>

      <!-- Box 2: Frequency PSD / ESD -->
      <rect x="348" y="16" width="224" height="106" rx="12" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="460" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">Frekans Alanı: LDS / ESD</text>
      <text x="460" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Φ_ss(f) = ℱ{φ_ss(τ)} ≥ 0</text>
      <text x="460" y="80" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Toplam alan: ∫Φ_ss(f) df = L_s</text>
      <text x="460" y="98" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Beyaz gürültü: Φ(f)=N₀ ↔ N₀δ(τ)</text>
      <text x="460" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">(Aufgabe 6.2, 6.3, 6.5, 6.7)</text>

      <!-- Arrow 2 -> 3: Wiener-Lee -->
      <line x1="574" y1="68" x2="624" y2="68" stroke="var(--accent-purple)" stroke-width="2.4" marker-end="url(#k67-b-arr-purple)" />
      <text x="599" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">LTI</text>
      <text x="599" y="83" text-anchor="middle" font-size="9.5" fill="var(--accent-purple)">H(f)</text>

      <!-- Box 3: Wiener-Lee Output -->
      <rect x="626" y="16" width="220" height="106" rx="12" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="2" />
      <text x="736" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">Wiener-Lee Çıkışı g(t)</text>
      <text x="736" y="60" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--text)">Φ_gg(f) = |H(f)|² · Φ_ss(f)</text>
      <text x="736" y="79" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--text)">φ_gg(τ) = φ_ss(τ) * φ^E_hh(τ)</text>
      <text x="736" y="98" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">m_g = m_s · H(0),  μ_gg = μ_ss * φ^E_hh</text>
      <text x="736" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-purple)">(Aufgabe 6.3, 6.7d)</text>

      <!-- Vertical bridge between AKF and PDF -->
      <line x1="138" y1="124" x2="138" y2="158" stroke="var(--accent-cyan)" stroke-width="2.2" stroke-dasharray="4,3" marker-start="url(#k67-b-arr-cyan)" marker-end="url(#k67-b-arr-cyan)" />
      <text x="234" y="145" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--accent-cyan)">Ortak köprü: m_s, σ_s², L_s</text>

      <!-- Box 4: Amplitude Statistics PDF & CDF -->
      <rect x="14" y="160" width="420" height="104" rx="12" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2" />
      <text x="224" y="183" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">Genlik İstatistiği: PDF p_s(x) &amp; CDF P_s(x)</text>
      <text x="224" y="203" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--text)">P_s(x) = ∫_{-∞}^x p_s(ξ) dξ   ↔   p_s(x) = dP_s(x)/dx</text>
      <text x="224" y="223" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">∫p_s(x) dx = 1  •  P(x₁ &lt; s ≤ x₂) = P_s(x₂) − P_s(x₁)</text>
      <text x="224" y="241" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">m_s = ∫x p_s dx  •  L_s = ∫x² p_s dx  •  σ_s² = L_s − m_s²</text>
      <text x="224" y="257" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">(Aufgabe 6.4 Üçgen, 6.5 Düzgün, 6.6 Ayrık Dirac, 6.7 Gauss)</text>

      <!-- Box 5: Independent Sum -->
      <rect x="458" y="160" width="388" height="104" rx="12" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="652" y="183" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-amber)">Bağımsız İki Sürecin Toplamı: f(t) = s(t) + n(t)</text>
      <text x="652" y="205" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--text)">p_f(x) = p_s(x) * p_n(x)  (PDF Konvolüsyonu!)</text>
      <text x="652" y="225" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">m_f = m_s + m_n   •   σ_f² = σ_s² + σ_n²</text>
      <text x="652" y="243" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">Düzgün [−1,3] * Düzgün [−3,3] → Yamuk [−4,6], üst [0,2]</text>
      <text x="652" y="257" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-amber)">(Aufgabe 6.5c • Skript Kapitel 7.4)</text>
    </svg>
    <div class="diagram-caption">Şekil 0.1: Kapitel 6 ve 7’nin tam haritası — zaman korelasyonu (\(\varphi_{ss}\)), frekans spektrumu (\(\Phi_{ss}\)), Wiener-Lee LTI filtreleme ve genlik olasılık dağılımı (\(p_s, P_s\)) arasındaki bağlantılar.</div>
  </div>

  <!-- TERMİNOLOJİ VE NOTASYON UYARISI -->
  <div class="trap-box">
    <div class="trap-title">🚨 RWTH IENT Sınav Sözlüğü &amp; İki Kritik Notasyon Uyarısı!</div>
    <ul>
      <li><strong>“Streuung” = Varyans \(\sigma_s^2\) (RWTH ET3 Standardı!):</strong> Bazı genel matematik kitaplarında <em>Streuung</em> standart sapma (\(\sigma_s\)) anlamında kullanılsa da, RWTH Aachen IENT ET3 kitapçığında <strong>Streuung</strong> kelimesi <strong>Varyans \(\sigma_s^2\)</strong> için kullanılır (bkz. Çözüm 6.4c: \(\sigma^2 = \frac{1}{24}\) ve Çözüm 6.7b: \(\sigma_s^2 = a\))! Karekökü olan \(\sigma_s\) için ise daima <strong>Standardabweichung</strong> (standart sapma) denir (bkz. Çözüm 6.6c: \(\sigma_s = \frac{1}{2}\)).</li>
      <li><strong>\(\Phi_{ss}(f)\) vs. \(\phi_{ss}(f)\) ve \({}^k s(t)\) Notasyonu:</strong> KGÜ kitapçığı LDS için zaman zaman küçük italik \(\phi_{ss}(f)\) yazmaktadır; zaman alanındaki \(\varphi_{ss}(\tau)\) ile görsel karışıklığı tamamen önlemek için bu rehberde standart mühendislik gösterimi olan büyük <strong>\(\Phi_{ss}(f)\)</strong> sembolünü kullanıyoruz (ikisi birebir aynı büyüklüktür). Sol üst indisteki <strong>\({}^k s(t)\)</strong> ise tüm rastgele süreç \(s(t)\)’nin \(k\) numaralı tekil zaman kaydını (<span class="de-term" data-tr="Gerçekleşme / örnek dalga formu — rastgele bir deneyi bir kez çalıştırdığında osiloskopta gördüğün somut tek zaman sinyali">Realisierung / Musterfunktion</span>) gösterir!</li>
    </ul>
  </div>

  <h3>0.2 Kapitel 6 &amp; 7 Tam Sembol ve Kısaltma Tablosu (Sıfırdan Tanımlar)</h3>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>SI Birimi (sinyal \(\text{V}\) ise)</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>AKF</strong> / \(\varphi_{ss}(\tau)\)</td><td><em>Autokorrelationsfunktion</em></td><td>Öz-korelasyon fonksiyonu (enerji için \(\varphi^E_{ss}\), güç için \(\varphi^L_{ss}\))</td><td>\(\text{V}^2\cdot\text{s}\) (enerji) / \(\text{V}^2\) (güç)</td></tr>
        <tr><td><strong>KKF</strong> / \(\varphi_{12}(\tau)\)</td><td><em>Kreuzkorrelationsfunktion</em></td><td>İki farklı sinyalin çapraz korelasyon fonksiyonu</td><td>\(\text{V}^2\cdot\text{s}\) / \(\text{V}^2\)</td></tr>
        <tr><td><strong>AKoF</strong> / \(\mu_{ss}(\tau)\)</td><td><em>Autokovarianzfunktion</em></td><td>Ortalaması çıkarılmış AKF: \(\mu_{ss}(\tau) = \varphi_{ss}(\tau) - m_s^2\)</td><td>\(\text{V}^2\)</td></tr>
        <tr><td><strong>ESD</strong> / \(\Phi^E_{ss}(f)\)</td><td><em>Energiedichtespektrum</em></td><td>Enerji yoğunluk spektrumu: \(|S(f)|^2 = \mathcal{F}\{\varphi^E_{ss}(\tau)\}\)</td><td>\(\text{V}^2\cdot\text{s}^2 = \text{V}^2/\text{Hz}^2\)</td></tr>
        <tr><td><strong>LDS</strong> / \(\Phi_{ss}(f)\)</td><td><em>Leistungsdichtespektrum</em></td><td>Güç yoğunluk spektrumu: \(\mathcal{F}\{\varphi_{ss}(\tau)\}\) (kitapta \(\phi_{ss}(f)\))</td><td>\(\text{V}^2/\text{Hz} = \text{V}^2\cdot\text{s}\)</td></tr>
        <tr><td>\(N_0\)</td><td><em>Spektrale Rauschleistungsdichte</em></td><td>Beyaz gürültünün sabit çift-yanlı güç yoğunluğu</td><td>\(\text{V}^2/\text{Hz}\) (veya \(\text{W}/\text{Hz}\))</td></tr>
        <tr><td><strong>PDF</strong> / \(p_s(x)\)</td><td><em>Verteilungsdichte- / Wahrscheinlichkeitsdichtefunktion</em></td><td>Olasılık yoğunluk fonksiyonu (\(\int p_s(x)\,\mathrm{d}x = 1\))</td><td>\(\text{V}^{-1}\) (genlik birimi\(^{-1}\))</td></tr>
        <tr><td><strong>CDF</strong> / \(P_s(x)\)</td><td><em>Verteilungsfunktion</em></td><td>Kümülatif dağılım fonksiyonu: \(\operatorname{Prob}\{s(t) \le x\}\)</td><td>boyutsuz (\([0, 1]\))</td></tr>
        <tr><td>\(m_s = \mathcal{E}\{s\}\)</td><td><em>Mittelwert / Erwartungswert</em></td><td>Beklenen değer (ortalama / DC bileşen)</td><td>\(\text{V}\)</td></tr>
        <tr><td>\(L_s = \mathcal{E}\{s^2\}\)</td><td><em>Mittlere Leistung / Quadratischer Mittelwert</em></td><td>Ortalama toplam güç (kare ortalaması: \(\varphi_{ss}(0)\))</td><td>\(\text{V}^2\)</td></tr>
        <tr><td>\(\sigma_s^2,\; \sigma_s\)</td><td><em>Varianz (Streuung) / Standardabweichung</em></td><td>Varyans (\(L_s - m_s^2\)) / Standart sapma (\(\sqrt{\sigma_s^2}\))</td><td>\(\text{V}^2\) / \(\text{V}\)</td></tr>
        <tr><td>\({}^k s(t),\; {}^k g(t)\)</td><td><em>Musterfunktion / Realisierung</em></td><td>Stokastik sürecin \(k\)-ıncı somut zaman dalga formu</td><td>\(\text{V}\)</td></tr>
        <tr><td><strong>NRZ</strong></td><td><em>Non-Return-to-Zero</em></td><td>Sembol süresi \(T\) boyunca sıfıra dönmeyen ikili darbe kodlaması</td><td>—</td></tr>
        <tr><td>\(\Lambda(u),\; \operatorname{rect}(u),\; \operatorname{si}(u)\)</td><td><em>Dreieck-, Rechteck-, Spaltfunktion</em></td><td>Üçgen \(\max(0,1-|u|)\), dikdörtgen (\(|u|\le\frac{1}{2}\)), \(\frac{\sin u}{u}\)</td><td>boyutsuz (\(1\))</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ KT-21: TOPLAM ENERJİ/GÜÇ (KKF) & ÇİFT-DIRAC AKF / ESD
     Aufgabe 6.1, 6.2 + Özgün Pratik KT-21
     ========================================================================= -->
<div class="rezept-box" id="kt-21">
  <div class="rezept-title">🧭 SORU TİPİ KT-21 (Aufgabe 6.1 &amp; 6.2) — Çözüm Tarifi (Rezept): Toplam Sinyalin Enerjisi/Gücü (KKF) &amp; Çift-Dirac AKF/ESD</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana iki sinyalin toplamının enerjisi \(E\) veya gücü \(L\) soruluyorsa (ör. \(s = s_1 + s_2\)) ya da birkaç Dirac darbesinden oluşan bir sinyalin <strong>AKF</strong> (<span class="de-term" data-tr="Öz-korelasyon fonksiyonu">Autokorrelationsfunktion</span>) \(\varphi^E_{ss}(\tau)\) ve <strong>ESD</strong> (<span class="de-term" data-tr="Enerji yoğunluk spektrumu">Energiedichtespektrum</span>) \(|S(f)|^2\) ifadeleri isteniyorsa şu 4 adımlı tarifi uygula:</p>
  <ol>
    <li><strong>Kompleks Mutlak Kareyi Doğru Aç:</strong> Sinyaller karmaşık olabileceğinden \(|s_1 + s_2|^2\) ifadesini asla \((s_1 + s_2)^2\) diye yazma! Daima \(|z|^2 = z\cdot z^*\) tanımıyla \((s_1 + s_2)(s_1^* + s_2^*) = |s_1|^2 + |s_2|^2 + s_1^* s_2 + (s_1^* s_2)^*\) biçiminde aç.</li>
    <li><strong>Çapraz Terimleri \(2\operatorname{Re}\{\cdot\}\) Yap:</strong> Herhangi bir kompleks sayı \(z\) için \(z + z^* = 2\operatorname{Re}\{z\}\) özdeşliğini kullan; integralin içindeki \(s_1^*(t)s_2(t)\) çarpımını \(\tau = 0\) anındaki <strong>KKF</strong> (\(\varphi^E_{12}(0)\) veya \(\varphi^L_{12}(0)\)) olarak tanı!</li>
    <li><strong>Dirac AKF’sinde Konvolüsyon Özdeşliğini Kullan:</strong> \(\varphi^E_{ss}(\tau) = s^*(-\tau) * s(\tau)\) formülünü yaz. \(\delta(-\tau - a) = \delta(\tau + a)\) (Dirac’ın çift simetrisi!) ve \(\delta(\tau - a) * \delta(\tau - b) = \delta(\tau - (a + b))\) kuralıyla tüm çiftleri çarpıp topla.</li>
    <li><strong>ESD’yi İki Yoldan Çift Kontrol Et:</strong> Hem \(\Phi^E_{ss}(f) = \mathcal{F}\{\varphi^E_{ss}(\tau)\}\) (Wiener-Khintchine) hem de doğrudan \(|S(f)|^2 = S(f)\cdot S^*(f)\) hesabını yap — iki sonucun birebir aynı, gerçel ve her \(f\) için \(\ge 0\) çıktığını doğrula!</li>
  </ol>
</div>

<!-- ==================== AUFGABE 6.1 ==================== -->
<article class="aufgabe-card" id="k6-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 6.1 — İki Enerji Sinyalinin Toplam Enerjisi &amp; İki Güç Sinyalinin Toplam Gücü (KKF Bağıntısı)</div>
    <span class="page-ref">Kitap S. 18 (PDF s. 24) • Çözüm S. 54 (PDF s. 60)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong><br />
    <strong>a)</strong> <em>Berechnen Sie die Energie der Summe zweier Energiesignale.</em><br />
    <strong>b)</strong> <em>Berechnen Sie die Leistung der Summe zweier Leistungssignale.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong><br />
    <strong>a)</strong> İki enerji sinyalinin (<span class="de-term" data-tr="Enerji sinyali — toplam enerjisi sonlu (0 < E < ∞) olan, genelde zamanla sönümlenen sinyal">Energiesignal</span>) toplamının enerjisini hesaplayınız.<br />
    <strong>b)</strong> İki güç sinyalinin (<span class="de-term" data-tr="Güç sinyali — toplam enerjisi sonsuz fakat ortalama gücü sonlu (0 < L < ∞) olan sürekli/periyodik sinyal">Leistungssignal</span>) toplamının ortalama gücünü hesaplayınız.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki Dalganın Toplam Enerjisi Neden Her Zaman \(E_1 + E_2\) Değildir?</div>
    <p>Elinde her biri \(1\text{ J}\) enerjili iki özdeş ses dalgası olsun. İkisini tam aynı fazda üst üste bindirirsen (\(s_2 = s_1\)), genlik iki katına çıkar (\(2 s_1\)). Enerji genliğin <strong>karesiyle</strong> orantılı olduğu için toplam enerji \(1 + 1 = 2\text{ J}\) değil, \(2^2 = 4\text{ J}\) olur! Tam tersine ikinci dalgayı ters çevirip eklersen (\(s_2 = -s_1\), gürültü önleyici kulaklık mantığı!) dalgalar birbirini yok eder ve toplam enerji \(0\text{ J}\) olur! İşte \(E_1 + E_2\)’nin yanına gelen fazladan <strong>girişim (interferans) terimi</strong> tam olarak iki sinyalin \(\tau = 0\) anındaki çapraz korelasyonudur: \(2\operatorname{Re}\{\varphi_{12}(0)\}\)!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <span class="step-counter">Adım 1 / 5</span>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (Ön Bilgi): Kompleks sayılar için |z₁ + z₂|² açılımı ve z + z* = 2 Re{z}">
      <p>Sinyaller elektrik mühendisliğinde genel olarak <strong>kompleks değerli</strong> olabileceğinden (örneğin eşdeğer alçak geçiren sinyaller veya kompleks üstel dalgalar), herhangi iki kompleks sayı \(z_1 = a_1 + j b_1\) ve \(z_2 = a_2 + j b_2\) için (burada \(j^2 = -1\)) temel kuralları sıfırdan yazalım:</p>
      <ul>
        <li><strong>Kompleks eşlenik (*):</strong> \(z^* = (a + jb)^* = a - jb\). Toplamın eşleniği, eşleniklerin toplamıdır: \((z_1 + z_2)^* = z_1^* + z_2^*\).</li>
        <li><strong>Mutlak değer karesi:</strong> \(|z|^2 = z \cdot z^* = (a + jb)(a - jb) = a^2 + b^2 \ge 0\).</li>
        <li><strong>Eşlenikle toplam:</strong> \(z + z^* = (a + jb) + (a - jb) = 2a = 2\operatorname{Re}\{z\}\).</li>
      </ul>
      <p>Şimdi \(s(t) = s_1(t) + s_2(t)\) toplamının mutlak değer karesini terim terim parantez açarak hesaplayalım:</p>
      \[
      \begin{aligned}
      |s(t)|^2 &= |s_1(t) + s_2(t)|^2 = \big[s_1(t) + s_2(t)\big]\cdot\big[s_1(t) + s_2(t)\big]^* \\
      &= \big[s_1(t) + s_2(t)\big]\cdot\big[s_1^*(t) + s_2^*(t)\big] \\
      &= s_1(t)s_1^*(t) + s_1(t)s_2^*(t) + s_2(t)s_1^*(t) + s_2(t)s_2^*(t)
      \end{aligned}
      \]
      <p>Birinci terim \(|s_1(t)|^2\), dördüncü terim \(|s_2(t)|^2\)’dir. Ortadaki iki çapraz terime dikkatle bak: \(\big(s_1^*(t)s_2(t)\big)^* = (s_1^*(t))^* s_2^*(t) = s_1(t)s_2^*(t)\) (çift eşlenik kendine döner!). Yani ortadaki iki terim birbirinin kompleks eşleniğidir:</p>
      \[ |s_1(t) + s_2(t)|^2 = |s_1(t)|^2 + |s_2(t)|^2 + s_1^*(t)s_2(t) + \big(s_1^*(t)s_2(t)\big)^* \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sinyalleri baştan gerçel varsaysaydık \(\operatorname{Re}\{\cdot\}\) operatörünü kaybedip eksik bir formül elde ederdik. \(|z|^2 = z z^*\) tanımını açarak hem reel hem kompleks sinyaller için geçerli olan tam 4 terimli ifadeyi elde ettik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a): Enerji tanımını uygula ve integralin doğrusallığıyla 4 parçaya ayır">
      <p>Bir enerji sinyalinin toplam enerjisi, mutlak değer karesinin tüm zaman ekseni boyunca integralidir:</p>
      \[ E = \int_{-\infty}^{\infty} |s(t)|^2\,\mathrm{d}t = \int_{-\infty}^{\infty} |s_1(t) + s_2(t)|^2\,\mathrm{d}t \]
      <p>Adım 1’de bulduğumuz 4 terimi integralin içine yerleştirip toplamın integrali = integrallerin toplamı (doğrusallık) kuralıyla ayıralım:</p>
      \[ E = \underbrace{\int_{-\infty}^{\infty} |s_1(t)|^2\,\mathrm{d}t}_{E_1} + \underbrace{\int_{-\infty}^{\infty} |s_2(t)|^2\,\mathrm{d}t}_{E_2} + \int_{-\infty}^{\infty} s_1^*(t)s_2(t)\,\mathrm{d}t + \int_{-\infty}^{\infty} \big(s_1^*(t)s_2(t)\big)^*\,\mathrm{d}t \]
      <p>İntegral bir toplama işlemi olduğundan eşlenik işareti integralin dışına çıkabilir: \(\int_{-\infty}^{\infty} f^*(t)\,\mathrm{d}t = \left(\int_{-\infty}^{\infty} f(t)\,\mathrm{d}t\right)^*\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İlk iki integral doğrudan tekil sinyallerin enerjileri \(E_1\) ve \(E_2\) olarak çıktı; son iki integralin ise birbirinin eşleniği olan tek bir kompleks sayı ve onun eşleniği olduğunu gösterdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (a Sonuç): Enerji KKF’si φ^E_12(0)’ı tanımla ve z + z* = 2 Re{z} uygula">
      <p>İki enerji sinyali arasındaki <strong>KKF</strong> (<em>Kreuzkorrelationsfunktion</em> — Çapraz Korelasyon Fonksiyonu) tanımı:</p>
      \[ \varphi^{E}_{12}(\tau) := \int_{-\infty}^{\infty} s_1^*(t)\,s_2(t + \tau)\,\mathrm{d}t \]
      <p>Burada zaman kaydırmasını \(\tau = 0\) seçersek:</p>
      \[ \varphi^{E}_{12}(0) = \int_{-\infty}^{\infty} s_1^*(t)\,s_2(t)\,\mathrm{d}t \]
      <p>Bunu Adım 2’deki son iki integralde yerine koyup \(z + z^* = 2\operatorname{Re}\{z\}\) özdeşliğini kullanalım:</p>
      \[ E = E_1 + E_2 + \varphi^{E}_{12}(0) + \big(\varphi^{E}_{12}(0)\big)^* = \boxed{E_1 + E_2 + 2\operatorname{Re}\!\left\{\varphi^{E}_{12}(0)\right\}} \]
      <p><em>Not:</em> İndis sırasını değiştirip \(\varphi^E_{21}(0) = \int s_2^*(t)s_1(t)\,\mathrm{d}t = \big(\varphi^E_{12}(0)\big)^*\) alsan bile, bir kompleks sayının ve eşleniğinin reel kısımları eşit olduğundan (\(\operatorname{Re}\{z^*\} = \operatorname{Re}\{z\}\)) sonuç değişmez!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çapraz integralin tam olarak sıfır gecikmeli KKF \(\varphi^E_{12}(0)\) olduğunu tanıdık ve \(z + z^* = 2\operatorname{Re}\{z\}\) ile resmi çözüm S. 54’teki kesin sonuca ulaştık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (b): Güç sinyali tanımını uygula ve limit altında 4 parçaya ayır">
      <p>İki güç sinyali \(s_1(t)\) ve \(s_2(t)\) için toplam sinyal \(s(t) = s_1(t) + s_2(t)\)’nin ortalama gücü (<span class="de-term" data-tr="Ortalama sinyal gücü — tüm zaman boyunca anlık |s(t)|² değerinin ortalaması">mittlere Leistung</span>) şu limitle tanımlanır:</p>
      \[ L = \lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} |s(t)|^2\,\mathrm{d}t \]
      <p>Adım 1’deki \(|s_1(t) + s_2(t)|^2\) açılımını integralin içine yazıp limitin ve integralin doğrusallığını kullanalım (tüm limitler güç sinyalleri için sonlu ve mevcuttur):</p>
      \[
      \begin{aligned}
      L &= \underbrace{\lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} |s_1(t)|^2\,\mathrm{d}t}_{L_1}
         + \underbrace{\lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} |s_2(t)|^2\,\mathrm{d}t}_{L_2} \\
        &\quad + \lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} s_1^*(t)s_2(t)\,\mathrm{d}t
         + \left(\lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} s_1^*(t)s_2(t)\,\mathrm{d}t\right)^*
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Güç tanımındaki \(\lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T}\) operatörü de doğrusal bir ortalama alma işlemidir; bu sayede \(L_1\), \(L_2\) ve çapraz güç terimini tertemiz ayırdık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (b Sonuç): Güç KKF’si φ^L_12(0)’ı tanımla ve son ifadeyi yaz">
      <p>İki güç sinyali arasındaki <strong>Güç-KKF</strong> tanımı:</p>
      \[ \varphi^{L}_{12}(\tau) := \lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T} s_1^*(t)\,s_2(t + \tau)\,\mathrm{d}t \]
      <p>\(\tau = 0\) değerini yerine koyup tekrar \(z + z^* = 2\operatorname{Re}\{z\}\) özdeşliğini uygulayalım:</p>
      \[ L = L_1 + L_2 + \varphi^{L}_{12}(0) + \big(\varphi^{L}_{12}(0)\big)^* = \boxed{L_1 + L_2 + 2\operatorname{Re}\!\left\{\varphi^{L}_{12}(0)\right\}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Enerji ve güç sinyallerinin matematiksel yapısının tamamen paralel olduğunu kanıtladık; ikisinde de toplam büyüklük = bireysel toplam + \(2\operatorname{Re}\{\text{KKF}(0)\}\) şeklindedir.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık ve Özel Durum Kontrolü (Plausibilitätsprüfung)</div>
    <ul>
      <li><strong>Aynı Sinyal (\(s_2 = s_1\)):</strong> \(\varphi^E_{12}(0) = E_1\) (reel) \(\implies E = E_1 + E_1 + 2E_1 = 4E_1\). Gerçekten \(|2s_1|^2 = 4|s_1|^2\)! ✓</li>
      <li><strong>Zıt Sinyal (\(s_2 = -s_1\)):</strong> \(\varphi^E_{12}(0) = -E_1 \implies E = E_1 + E_1 - 2E_1 = 0\). Gerçekten \(s_1 - s_1 = 0\)! ✓</li>
      <li><strong>Dik (Ortogonal) Sinyaller (\(\varphi_{12}(0) = 0\)):</strong> Örneğin farklı frekanslı iki kosinüs (\(\cos(2\pi f_1 t)\) ve \(\cos(2\pi f_2 t)\), \(f_1 \neq f_2\)) veya \(s_2 = j s_1\) (\(\varphi^E_{12}(0) = j E_1 \implies \operatorname{Re}\{jE_1\} = 0\)) için çapraz terim sıfırlanır ve saf Pisagor toplamı \(E = E_1 + E_2\) (veya \(L = L_1 + L_2\)) geçerli olur! ✓</li>
    </ul>
  </div>
</article>

<!-- ==================== AUFGABE 6.2 ==================== -->
<article class="aufgabe-card" id="k6-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 6.2 — Çift Dirac Darbesinin \(s(t) = \delta(t) + \delta(t - T)\) AKF’si ve Enerji Yoğunluk Spektrumu (ESD)</div>
    <span class="page-ref">Kitap S. 18 (PDF s. 24) • Çözüm S. 54 (PDF s. 60)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Wie lauten Autokorrelationsfunktion und Energiedichtespektrum des doppelten Diracimpulses \(s(t) = \delta(t) + \delta(t - T)\)?</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(s(t) = \delta(t) + \delta(t - T)\) çift Dirac darbesinin (<span class="de-term" data-tr="Çift Dirac darbesi — t=0 ve t=T anlarında yer alan iki birim dürtünün toplamı">doppelter Diracimpuls</span>) öz-korelasyon fonksiyonu (AKF) \(\varphi^E_{ss}(\tau)\) ve enerji yoğunluk spektrumu (ESD) \(|S(f)|^2\) nedir?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki İğneyi Birbiri Üzerinden Kaydırırsan Kaç Kez Çarpışırlar?</div>
    <p>Masada iki çivi hayal et: biri \(0\) noktasında, diğeri \(T\) noktasında. Bu iki çivinin şeffaf bir kopyasını alıp üzerinden kaydırıyoruz (\(\tau\) kadar):</p>
    <ul>
      <li><strong>\(\tau = 0\) (hiç kaydırma yok):</strong> İki çivi de aynı anda üst üste biner \(\implies\) <strong>\(2\) çarpışma</strong> (\(2\delta(\tau)\))!</li>
      <li><strong>\(\tau = +T\) (sağa \(T\) kaydır):</strong> Kopyanın sol çivisi asılın sağ çivisine çarpar \(\implies\) <strong>\(1\) çarpışma</strong> (\(\delta(\tau - T)\))!</li>
      <li><strong>\(\tau = -T\) (sola \(T\) kaydır):</strong> Kopyanın sağ çivisi asılın sol çivisine çarpar \(\implies\) <strong>\(1\) çarpışma</strong> (\(\delta(\tau + T)\))!</li>
    </ul>
    <p>İşte gözle bile tahmin ettiğimiz \(\varphi^E_{ss}(\tau) = 2\delta(\tau) + \delta(\tau + T) + \delta(\tau - T)\) sonucunu şimdi sıfır adım atlayarak cebirsel olarak ispatlayalım! (Ayrıca dikkat: bu tam sonuç, <strong>Aufgabe 6.7(d)</strong>’de \(T = 2\) olarak aynen yeniden karşına çıkacak!)</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <span class="step-counter">Adım 1 / 5</span>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (Ön Bilgi): AKF = Konvolüsyon özdeşliğinin sıfırdan ispatı">
      <p>Enerji-AKF tanımı \(\varphi^E_{ss}(\tau) = \int_{-\infty}^{\infty} s^*(t)\,s(t + \tau)\,\mathrm{d}t\)’dir. Bu integrali standart konvolüsyon (<em>Faltung</em>) biçimine getirmek için değişken değiştirme yapalım: \(u := -t\) seçelim.</p>
      <ul>
        <li>\(t = -u \implies \mathrm{d}t = -\mathrm{d}u\).</li>
        <li>Sınırlar: \(t = -\infty \implies u = +\infty\); \(\;t = +\infty \implies u = -\infty\).</li>
        <li>Sınırları alttan üste doğru düzeltmek bir eksi işareti daha getirir ve \(\mathrm{d}t = -\mathrm{d}u\)’daki eksi ile birbirini götürür (\((-)(-)=+\)):</li>
      </ul>
      \[ \varphi^E_{ss}(\tau) = \int_{+\infty}^{-\infty} s^*(-u)\,s(\tau - u)\,(-\mathrm{d}u) = \int_{-\infty}^{\infty} s^*(-u)\,s(\tau - u)\,\mathrm{d}u = s^*(-\tau) * s(\tau) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> AKF’yi konvolüsyon olarak yazabilmek için \(u = -t\) dönüşümünü adım adım yaptık; çünkü Dirac darbelerinin konvolüsyonu (\(\delta(\tau - a) * \delta(\tau - b) = \delta(\tau - a - b)\)) integral açmaktan çok daha hızlı ve hatasızdır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: s*(−τ) ifadesini oluştur ve Dirac’ın çift simetrisini uygula">
      <p>Verilen sinyal \(s(t) = \delta(t) + \delta(t - T)\) tamamen gerçel olduğu için kompleks eşleniği kendisine eşittir: \(s^*(t) = s(t)\). Şimdi değişkeni \(-\tau\) ile değiştirelim:</p>
      \[ s^*(-\tau) = \delta(-\tau) + \delta(-\tau - T) \]
      <p>Dirac darbesi sıfır noktasına göre tam simetrik (<strong>çift fonksiyon</strong>) olduğu için her \(u \in \mathbb{R}\) için \(\delta(-u) = \delta(u)\) geçerlidir! Bunu iki terime ayrı ayrı uygulayalım:</p>
      <ul>
        <li>\(\delta(-\tau) = \delta(\tau)\).</li>
        <li>\(\delta(-\tau - T) = \delta\big(-(\tau + T)\big) = \delta(\tau + T)\).</li>
      </ul>
      <p>Dolayısıyla zaman-ters çevrilmiş sinyal:</p>
      \[ s^*(-\tau) = \delta(\tau) + \delta(\tau + T) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\delta(-\tau - T)\) ifadesinde parantez dışına eksi alarak \(\delta(\tau + T)\) biçimine getirdik. En sık yapılan sınav hatası \(\delta(-\tau - T)\)’yi yanlışlıkla \(\delta(\tau - T)\) diye bırakmaktır — eksi parantezini mutlaka açık yaz!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Konvolüsyonu dağılma özelliğiyle 4 terim hâlinde aç → φ^E_ss(τ)">
      <p>Şimdi \(\varphi^E_{ss}(\tau) = s^*(-\tau) * s(\tau)\) içine bulduğumuz ifadeleri yazıp konvolüsyonun toplama üzerine dağılma kuralını uygulayalım:</p>
      \[
      \begin{aligned}
      \varphi^E_{ss}(\tau) &= \big[\delta(\tau) + \delta(\tau + T)\big] * \big[\delta(\tau) + \delta(\tau - T)\big] \\
      &= \big[\delta(\tau) * \delta(\tau)\big] + \big[\delta(\tau) * \delta(\tau - T)\big] + \big[\delta(\tau + T) * \delta(\tau)\big] + \big[\delta(\tau + T) * \delta(\tau - T)\big]
      \end{aligned}
      \]
      <p>Her bir terimde Dirac konvolüsyon kaydırma kuralını (\(\delta(\tau - a) * \delta(\tau - b) = \delta(\tau - (a + b))\)) satır satır uygulayalım:</p>
      <ul>
        <li>1. terim (\(a = 0,\; b = 0\)): \(\delta(\tau) * \delta(\tau) = \delta(\tau)\).</li>
        <li>2. terim (\(a = 0,\; b = T\)): \(\delta(\tau) * \delta(\tau - T) = \delta(\tau - T)\).</li>
        <li>3. terim (\(a = -T,\; b = 0\)): \(\delta(\tau + T) * \delta(\tau) = \delta(\tau + T)\).</li>
        <li>4. terim (\(a = -T,\; b = +T\)): \(\delta(\tau + T) * \delta(\tau - T) = \delta(\tau + T - T) = \delta(\tau)\).</li>
      </ul>
      <p>1. ve 4. terim ikisi de \(\delta(\tau)\) olduğundan katsayıları toplanır (\(1 + 1 = 2\)):</p>
      \[ \boxed{\varphi^E_{ss}(\tau) = 2\delta(\tau) + \delta(\tau + T) + \delta(\tau - T)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 4 Dirac çiftinin tamamını tek tek kaydırma toplamıyla hesaplayarak \(\tau = 0\)’da ağırlık \(2\), \(\tau = \pm T\)’de ağırlık \(1\) olan simetrik AKF’yi elde ettik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (ESD — Yol 1): Wiener-Khintchine ile AKF’nin Fourier dönüşümünü al">
      <p>Wiener-Khintchine teoremine göre enerji yoğunluk spektrumu <strong>ESD</strong> \(\Phi^E_{ss}(f) = |S(f)|^2\), doğrudan enerji-AKF’sinin Fourier dönüşümüdür (\(\varphi^E_{ss}(\tau) \fcorr |S(f)|^2\)). Temel kaydırılmış Dirac Fourier çiftini (\(\delta(\tau - \tau_0) \fcorr e^{-j2\pi f \tau_0}\)) her terime uygulayalım:</p>
      <ul>
        <li>\(2\delta(\tau) \fcorr 2\cdot e^0 = 2\).</li>
        <li>\(\delta(\tau + T) = \delta(\tau - (-T)) \fcorr e^{-j2\pi f(-T)} = e^{+j2\pi f T}\).</li>
        <li>\(\delta(\tau - T) \fcorr e^{-j2\pi f T}\).</li>
      </ul>
      <p>Hepsini toplayıp Euler formülünü (\(e^{+j\alpha} + e^{-j\alpha} = 2\cos(\alpha)\)) \(\alpha = 2\pi f T\) ile uygulayalım:</p>
      \[ \Phi^E_{ss}(f) = |S(f)|^2 = 2 + e^{+j2\pi f T} + e^{-j2\pi f T} = \boxed{2 + 2\cos(2\pi f T)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Simetrik \(\delta(\tau + T) + \delta(\tau - T)\) çiftinin Fourier dönüşümünün tam reel \(2\cos(2\pi f T)\) ürettiğini gösterdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (ESD — Yol 2 Doğrulama): Doğrudan S(f) bulup |S(f)|² = S(f)·S*(f) hesapla">
      <p>Sonucumuzu ikinci, tamamen bağımsız bir yoldan doğrulayalım. Önce \(s(t) = \delta(t) + \delta(t - T)\) sinyalinin Fourier dönüşümünü yazalım:</p>
      \[ S(f) = \mathcal{F}\{\delta(t) + \delta(t - T)\} = 1 + e^{-j2\pi f T} \]
      <p>Şimdi mutlak değer karesini \(|S(f)|^2 = S(f)\cdot S^*(f)\) ile açalım (karmaşık üstelin eşleniği üssün işaretini çevirir: \((e^{-j\alpha})^* = e^{+j\alpha}\)):</p>
      \[
      \begin{aligned}
      |S(f)|^2 &= \big(1 + e^{-j2\pi f T}\big)\cdot\big(1 + e^{+j2\pi f T}\big) \\
      &= 1\cdot 1 + 1\cdot e^{+j2\pi f T} + e^{-j2\pi f T}\cdot 1 + e^{-j2\pi f T}\cdot e^{+j2\pi f T} \\
      &= 1 + e^{+j2\pi f T} + e^{-j2\pi f T} + e^{0} \\
      &= 2 + 2\cos(2\pi f T) = 4\cos^2(\pi f T)
      \end{aligned}
      \]
      <p>Son adımda yarım-açı özdeşliğini (\(1 + \cos(2\theta) = 2\cos^2(\theta)\)) kullandık; böylece \(|S(f)|^2 \ge 0\) olduğu gözle bile kesinleşti!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki tamamen farklı yöntem (AKF’nin FT’si vs. \(|S(f)|^2\)) birebir aynı \(2 + 2\cos(2\pi f T)\) sonucunu verdi — hem Wiener-Khintchine teoremini canlı kanıtladık hem cebir hatası olasılığını sıfırladık.</div>
    </div>
  </div>

  <!-- SVG 1: Aufgabe 6.2 AKF & ESD -->
  <div class="diagram-box">
    <svg id="k67-svg-6-2" viewBox="0 0 820 245" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 6.2 Çift Dirac darbesinin AKF ve ESD grafikleri">
      <defs>
        <marker id="k67-62-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="k67-62-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
      </defs>

      <!-- Left panel: AKF -->
      <rect x="10" y="10" width="390" height="225" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="205" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">AKF: φ^E_ss(τ) = 2δ(τ) + δ(τ+T) + δ(τ−T)</text>
      <!-- Axes -->
      <line x1="36" y1="190" x2="378" y2="190" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#k67-62-arr-muted)" />
      <line x1="205" y1="206" x2="205" y2="48" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-62-arr-muted)" />
      <text x="374" y="208" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text-muted)">τ</text>
      <text x="215" y="56" font-size="11.5" font-weight="700" fill="var(--text-muted)">φ^E_ss(τ)</text>
      <!-- Dirac arrows: -T (x=115, h=55), 0 (x=205, h=110), +T (x=295, h=55) -->
      <line x1="115" y1="190" x2="115" y2="132" stroke="var(--rwth-blue)" stroke-width="3" marker-end="url(#k67-62-arr-blue)" />
      <text x="115" y="120" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(1)</text>
      <text x="115" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">−T</text>

      <line x1="205" y1="190" x2="205" y2="76" stroke="var(--rwth-blue)" stroke-width="3.6" marker-end="url(#k67-62-arr-blue)" />
      <text x="224" y="84" font-size="12" font-weight="800" fill="var(--rwth-blue)">(2)</text>
      <text x="205" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">0</text>

      <line x1="295" y1="190" x2="295" y2="132" stroke="var(--rwth-blue)" stroke-width="3" marker-end="url(#k67-62-arr-blue)" />
      <text x="295" y="120" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(1)</text>
      <text x="295" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">+T</text>

      <!-- Right panel: ESD -->
      <rect x="420" y="10" width="390" height="225" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="615" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">ESD: |S(f)|² = 2 + 2 cos(2πfT) = 4 cos²(πfT)</text>
      <!-- Dashed peak line y=4 (y=54) -->
      <line x1="444" y1="54" x2="778" y2="54" stroke="var(--accent-cyan)" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.7" />
      <!-- Axes -->
      <line x1="438" y1="190" x2="794" y2="190" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#k67-62-arr-muted)" />
      <line x1="610" y1="206" x2="610" y2="42" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-62-arr-muted)" />
      <text x="790" y="208" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text-muted)">f</text>
      <text x="618" y="48" font-size="11" font-weight="800" fill="var(--accent-cyan)">4</text>
      <!-- Exact curve -->
      <path d="M 452.5,190.0 L 455.1,189.2 L 457.8,186.7 L 460.4,182.6 L 463.0,177.0 L 465.6,170.1 L 468.2,162.0 L 470.9,152.9 L 473.5,143.0 L 476.1,132.6 L 478.8,122.0 L 481.4,111.4 L 484.0,101.0 L 486.6,91.1 L 489.2,82.0 L 491.9,73.9 L 494.5,67.0 L 497.1,61.4 L 499.8,57.3 L 502.4,54.8 L 505.0,54.0 L 507.6,54.8 L 510.2,57.3 L 512.9,61.4 L 515.5,67.0 L 518.1,73.9 L 520.8,82.0 L 523.4,91.1 L 526.0,101.0 L 528.6,111.4 L 531.2,122.0 L 533.9,132.6 L 536.5,143.0 L 539.1,152.9 L 541.8,162.0 L 544.4,170.1 L 547.0,177.0 L 549.6,182.6 L 552.2,186.7 L 554.9,189.2 L 557.5,190.0 L 560.1,189.2 L 562.8,186.7 L 565.4,182.6 L 568.0,177.0 L 570.6,170.1 L 573.2,162.0 L 575.9,152.9 L 578.5,143.0 L 581.1,132.6 L 583.8,122.0 L 586.4,111.4 L 589.0,101.0 L 591.6,91.1 L 594.2,82.0 L 596.9,73.9 L 599.5,67.0 L 602.1,61.4 L 604.8,57.3 L 607.4,54.8 L 610.0,54.0 L 612.6,54.8 L 615.2,57.3 L 617.9,61.4 L 620.5,67.0 L 623.1,73.9 L 625.8,82.0 L 628.4,91.1 L 631.0,101.0 L 633.6,111.4 L 636.2,122.0 L 638.9,132.6 L 641.5,143.0 L 644.1,152.9 L 646.8,162.0 L 649.4,170.1 L 652.0,177.0 L 654.6,182.6 L 657.2,186.7 L 659.9,189.2 L 662.5,190.0 L 665.1,189.2 L 667.8,186.7 L 670.4,182.6 L 673.0,177.0 L 675.6,170.1 L 678.2,162.0 L 680.9,152.9 L 683.5,143.0 L 686.1,132.6 L 688.8,122.0 L 691.4,111.4 L 694.0,101.0 L 696.6,91.1 L 699.2,82.0 L 701.9,73.9 L 704.5,67.0 L 707.1,61.4 L 709.8,57.3 L 712.4,54.8 L 715.0,54.0 L 717.6,54.8 L 720.2,57.3 L 722.9,61.4 L 725.5,67.0 L 728.1,73.9 L 730.8,82.0 L 733.4,91.1 L 736.0,101.0 L 738.6,111.4 L 741.2,122.0 L 743.9,132.6 L 746.5,143.0 L 749.1,152.9 L 751.8,162.0 L 754.4,170.1 L 757.0,177.0 L 759.6,182.6 L 762.2,186.7 L 764.9,189.2 L 767.5,190.0" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
      <!-- Key frequency ticks: -1/T (505), -1/(2T) (557.5), 0 (610), +1/(2T) (662.5), +1/T (715) -->
      <line x1="505" y1="186" x2="505" y2="194" stroke="var(--text-muted)" />
      <text x="505" y="208" text-anchor="middle" font-size="10.5" fill="var(--text)">−1/T</text>
      <circle cx="557.5" cy="190" r="3.2" fill="var(--accent-red)" />
      <text x="557.5" y="208" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">−1/(2T)</text>
      <text x="610" y="208" text-anchor="middle" font-size="10.5" fill="var(--text)">0</text>
      <circle cx="662.5" cy="190" r="3.2" fill="var(--accent-red)" />
      <text x="662.5" y="208" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">+1/(2T)</text>
      <line x1="715" y1="186" x2="715" y2="194" stroke="var(--text-muted)" />
      <text x="715" y="208" text-anchor="middle" font-size="10.5" fill="var(--text)">+1/T</text>
      <text x="615" y="226" text-anchor="middle" font-size="10" fill="var(--text-muted)">Kırmızı noktalar: yıkıcı girişim sıfırları (f = ±1/(2T), ±3/(2T))</text>
    </svg>
    <div class="diagram-caption">Şekil 6.2: Çift Dirac darbesinin simetrik AKF’si \(\varphi^E_{ss}(\tau)\) (sol) ve daima negatif olmayan periyodik tarak biçimli ESD’si \(|S(f)|^2 = 2 + 2\cos(2\pi f T)\) (sağ).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>1) Gerçel sinyalin AKF’si daima çifttir: \(\varphi^E_{ss}(-\tau) = 2\delta(-\tau) + \delta(-\tau+T) + \delta(-\tau-T) = 2\delta(\tau) + \delta(\tau-T) + \delta(\tau+T) = \varphi^E_{ss}(\tau)\) ✓.<br />
    2) AKF’nin en büyük değeri daima \(\tau = 0\)’dadır (ağırlık \(2 &gt; 1\)) ✓.<br />
    3) ESD her frekansta gerçel, çift ve negatif değildir (\(0 \le 2 + 2\cos(2\pi f T) \le 4\)) ✓.</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK KT-21 -->
<div class="practice-card" id="kt21-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-21 (Soru Tipi KT-21 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">KKF ile Toplam Güç • Ağırlıklı Çift-Dirac AKF &amp; ESD</span>
  </div>
  <p><strong>a)</strong> Ağırlıklı çift Dirac darbesi \(s(t) = 3\delta(t) - \delta(t - 2T)\) için enerji öz-korelasyon fonksiyonu \(\varphi^E_{ss}(\tau)\) ve enerji yoğunluk spektrumu \(\Phi^E_{ss}(f) = |S(f)|^2\) ifadelerini hesaplayınız.<br />
  <strong>b)</strong> İki gerçel güç sinyali \(s_1(t) = 4\cos(2\pi f_0 t)\) ve \(s_2(t) = 6\cos\!\left(2\pi f_0 t + \frac{\pi}{3}\right)\) (\(f_0 &gt; 0\)) toplanarak \(s(t) = s_1(t) + s_2(t)\) elde ediliyor. Aufgabe 6.1(b) formülünü kullanarak \(L_1\), \(L_2\), \(\varphi^L_{12}(0)\) ve toplam ortalama güç \(L\)’yi hesaplayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Önce \(s^*(-\tau) = 3\delta(-\tau) - \delta(-\tau - 2T) = 3\delta(\tau) - \delta(\tau + 2T)\) yaz, ardından 4 terimli konvolüsyonu aç (eksi işaretlere dikkat!). (b) Bir kosinüsün gücü \(\frac{\hat{A}^2}{2}\)’dir; çapraz terim için \(\cos\alpha\cos\beta = \frac{1}{2}[\cos(\alpha - \beta) + \cos(\alpha + \beta)]\) çarpım-toplam özdeşliğini kullan!</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(\varphi^E_{ss}(\tau) = s^*(-\tau) * s(\tau)\) ve \(\delta(\tau - a) * \delta(\tau - b) = \delta(\tau - (a+b))\). ESD için \(\mathcal{F}\{\varphi^E_{ss}(\tau)\}\) al. (b) \(L = L_1 + L_2 + 2\operatorname{Re}\{\varphi^L_{12}(0)\}\), burada \(\varphi^L_{12}(0) = \frac{1}{T_0}\int_{0}^{T_0} s_1(t)s_2(t)\,\mathrm{d}t\).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) Merkez Dirac ağırlığı \(3^2 + (-1)^2 = 10\), yan Dirac ağırlıkları \(-3\)’tür; ESD’nin minimum değeri \(4\) ve maksimum değeri \(16\)’dır! (b) \(L_1 = 8\), \(L_2 = 18\), \(\varphi^L_{12}(0) = 6 \implies L = 38\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-21)</summary>
    <div class="sol-body">
      <p><strong>a) Ağırlıklı Çift-Dirac AKF &amp; ESD:</strong></p>
      <p>1. Adım: \(s(t) = 3\delta(t) - \delta(t - 2T)\) gerçeldir. \(t \to -\tau\) koyup \(\delta(-u) = \delta(u)\) uygularsak:</p>
      \[ s^*(-\tau) = 3\delta(-\tau) - \delta(-\tau - 2T) = 3\delta(\tau) - \delta(\tau + 2T) \]
      <p>2. Adım: Konvolüsyonu 4 terim olarak açalım:</p>
      \[
      \begin{aligned}
      \varphi^E_{ss}(\tau) &= \big[3\delta(\tau) - \delta(\tau + 2T)\big] * \big[3\delta(\tau) - \delta(\tau - 2T)\big] \\
      &= 9\delta(\tau) - 3\delta(\tau - 2T) - 3\delta(\tau + 2T) + (-1)(-1)\delta(\tau + 2T - 2T) \\
      &= 9\delta(\tau) - 3\delta(\tau - 2T) - 3\delta(\tau + 2T) + \delta(\tau) \\
      &= \boxed{10\delta(\tau) - 3\delta(\tau + 2T) - 3\delta(\tau - 2T)}
      \end{aligned}
      \]
      <p>3. Adım: Fourier dönüşümüyle ESD:</p>
      \[ \Phi^E_{ss}(f) = |S(f)|^2 = 10 - 3e^{+j4\pi f T} - 3e^{-j4\pi f T} = \boxed{10 - 6\cos(4\pi f T)} \]
      <p><em>Kontrol:</em> \(|S(f)|^2 = |3 - e^{-j4\pi f T}|^2 = (3 - \cos(4\pi f T))^2 + \sin^2(4\pi f T) = 9 - 6\cos(4\pi f T) + 1 = 10 - 6\cos(4\pi f T) \ge 4 &gt; 0\) ✓!</p>

      <p><strong>b) İki Kosinüsün Toplam Gücü (KKF ile):</strong></p>
      <p>1. Adım: Tekil güçler (\(\frac{1}{T_0}\int_0^{T_0} \cos^2(2\pi f_0 t + \phi)\,\mathrm{d}t = \frac{1}{2}\) olduğundan):</p>
      \[ L_1 = \frac{4^2}{2} = 8, \qquad L_2 = \frac{6^2}{2} = 18 \]
      <p>2. Adım: \(\tau = 0\) anında çapraz korelasyon \(\varphi^L_{12}(0)\) (çarpım-toplam formülüyle):</p>
      \[
      \begin{aligned}
      s_1(t)s_2(t) &= 4\cdot 6\cos(2\pi f_0 t)\cos\!\left(2\pi f_0 t + \frac{\pi}{3}\right) \\
      &= 24\cdot\frac{1}{2}\left[\cos\!\left(-\frac{\pi}{3}\right) + \cos\!\left(4\pi f_0 t + \frac{\pi}{3}\right)\right] \\
      &= 12\cos\!\left(\frac{\pi}{3}\right) + 12\cos\!\left(4\pi f_0 t + \frac{\pi}{3}\right)
      \end{aligned}
      \]
      <p>İkinci terim tam periyot üzerinden ortalandığında \(0\) verir; geriye yalnızca sabit terim kalır (\(\cos(\frac{\pi}{3}) = \frac{1}{2}\)):</p>
      \[ \varphi^L_{12}(0) = 12\cdot\frac{1}{2} = 6 \]
      <p>3. Adım: Aufgabe 6.1(b) formülü:</p>
      \[ L = L_1 + L_2 + 2\operatorname{Re}\{\varphi^L_{12}(0)\} = 8 + 18 + 2(6) = \boxed{38} \]
      <p><em>Fazör Kontrolü:</em> \(\underline{S} = 4 + 6 e^{j\pi/3} = (4 + 3) + j3\sqrt{3} = 7 + j3\sqrt{3} \implies L = \frac{|\underline{S}|^2}{2} = \frac{7^2 + 27}{2} = \frac{76}{2} = 38\) ✓!</p>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ KT-22: BEYAZ GÜRÜLTÜ + İDEAL İNTEGRATÖR & ÇIKIŞ GÜCÜ
     Aufgabe 6.3 + Özgün Pratik KT-22
     ========================================================================= -->
<div class="rezept-box" id="kt-22">
  <div class="rezept-title">🧭 SORU TİPİ KT-22 (Aufgabe 6.3) — Çözüm Tarifi (Rezept): Beyaz Gürültünün LTI Sistemden / İntegratörden Geçişi &amp; Çıkış Gücü \(\mathcal{E}\{g^2(T)\}\)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Girişte <strong>beyaz gürültü</strong> (<span class="de-term" data-tr="Beyaz gürültü — Φ_ss(f) = N₀ ve φ_ss(τ) = N₀δ(τ)">weißes Rauschen</span>, güç yoğunluğu \(N_0\)) verilir, sistem olarak \(t = 0\)’da açılan bir <strong>ideal integratör</strong> (veya bilinen bir \(h(t)\) dürtü yanıtlı LTI filtre) verilir ve çıkış anlık gücü / karesel ortalaması \(\mathcal{E}\{g^2(T)\}\) sorulur. Çözüm şablonu 4 adımdır:</p>
  <ol>
    <li><strong>Sonlu İntegrali Sabit An İçin LTI Konvolüsyonuna Çevir:</strong> \(g(T) = \int_0^T s(\tau)\,\mathrm{d}\tau\) işlemini, \(t = T\) anında değerlendirilen \(g(t) = [s(t) * h(t)]_{t=T}\) konvolüsyonu olarak yaz; burada pencere dürtü yanıtı \(h(t) = \operatorname{rect}\!\left(\frac{t}{T} - \frac{1}{2}\right)\) (\([0, T]\) üzerinde \(1\)) olur.</li>
    <li><strong>Beyaz Gürültünün AKF’sini Yaz:</strong> \(\Phi_{ss}(f) = N_0 \iff \varphi_{ss}(\tau) = N_0\,\delta(\tau)\).</li>
    <li><strong>Sistemin Enerji-AKF’sini \(\varphi^E_{hh}(\tau)\) Hesapla:</strong> \(\varphi^E_{hh}(\tau) = h^*(-\tau) * h(\tau)\). Dikkat: Beyaz gürültü girişinde \(\varphi_{gg}(\tau) = [N_0\delta(\tau)] * \varphi^E_{hh}(\tau) = N_0\,\varphi^E_{hh}(\tau)\) çıktığı için, \(\tau = 0\) anında ihtiyacın olan tek şey sistem dürtü yanıtının enerjisidir:
      \[ \mathcal{E}\{g^2(t)\} = \varphi_{gg}(0) = N_0\,\varphi^E_{hh}(0) = N_0 \int_{-\infty}^{\infty} |h(t)|^2\,\mathrm{d}t = N_0 \int_{-\infty}^{\infty} |H(f)|^2\,\mathrm{d}f \]</li>
    <li><strong>Birim ve Zaman Ölçeği Kontrolü Yap:</strong> İntegratör çıkışında güç \(T^2\) ile değil, <strong>\(T\) ile doğrusal</strong> (\(N_0 \cdot T\)) büyür!</li>
  </ol>
</div>

<!-- ==================== AUFGABE 6.3 ==================== -->
<article class="aufgabe-card" id="k6-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 6.3 — Beyaz Gürültünün İdeal İntegratörden Geçişi ve \(t = T\) Anındaki Anlık Güç \(\mathcal{E}\{g^2(T)\} = N_0 T\)</div>
    <span class="page-ref">Kitap S. 18 (PDF s. 24) • Çözüm S. 54 (PDF s. 60)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Zur Zeit \(t = 0\) wird weißes Rauschen \(s(t)\) der Leistungsdichte \(N_0\) auf den Eingang eines idealen Integrators geschaltet. Wie groß ist die Augenblicksleistung \(\mathcal{E}\{g^2(t)\}\) der Zufallsgröße am Ausgang zum Zeitpunkt \(T\)?</em><br />
    <em>Hinweis: Beschreiben Sie die Transformation von \(s(t)\) durch den idealen Integrator mit der Faltungsoperation \({}^k g(t) = \big[{}^k s(t) * h(t)\big]_{t=T}\) mit \(h(t) = \operatorname{rect}\!\left(\frac{t}{T} - \frac{1}{2}\right)\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(t = 0\) anında güç yoğunluğu \(N_0\) olan (sıfır ortalamalı) beyaz gürültü \(s(t)\), bir ideal integratörün girişine bağlanmaktadır. Çıkıştaki rastgele değişkenin \(t = T\) anındaki anlık ortalama gücü (<span class="de-term" data-tr="Anlık güç / karesel beklenen değer — belirli bir t anında E{g²(t)}">Augenblicksleistung</span>) \(\mathcal{E}\{g^2(T)\}\) kaçtır?<br />
    <em>İpucu:</em> İdeal integratörün \(s(t)\) üzerindeki dönüşümünü \(h(t) = \operatorname{rect}\!\left(\frac{t}{T} - \frac{1}{2}\right)\) ile \({}^k g(T) = \big[{}^k s(t) * h(t)\big]_{t=T}\) konvolüsyon işlemiyle tanımlayınız.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Sarhoş Yürüyüşü (Brownian Hareket) ve Neden \(N_0 T^2\) Değil de \(N_0 T\)?</div>
    <p>Bir ideal integratör, \(t = 0\)’dan \(t = T\)’ye kadar girişine gelen her değeri biriktirir (toplar): \({}^k g(T) = \int_0^T {}^k s(t)\,\mathrm{d}t\). Eğer girişte sabit \(+1\text{ V}\) olsaydı, biriken toplam \(T\) ile doğru orantılı olur, karesi de \(T^2\) ile büyürdü. Ama <strong>beyaz gürültü</strong> her an rastgele pozitif ve negatif sıçrar — tıpkı bir adım ileri, bir adım geri rastgele yürüyen biri gibi! Rastgele adımlar kısmen birbirini iptal ettiği için ortalama kare uzaklık \(T^2\) ile değil, yalnızca <strong>\(T\) ile doğrusal</strong> büyür: \(\mathcal{E}\{g^2(T)\} = N_0\cdot T\)! Fizikte buna <em>Wiener süreci / Brownian hareket</em> denir.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <span class="step-counter">Adım 1 / 5</span>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: İpucundaki h(t) = rect(t/T − 1/2) numarasının neden birebir integratörü verdiğini doğrula">
      <p>\(t = 0\) anında açılan ideal integratörün \(t = T\) anındaki çıkışı (tek bir \({}^k s(t)\) gerçekleşmesi için):</p>
      \[ {}^k g(T) = \int_{0}^{T} {}^k s(\xi)\,\mathrm{d}\xi \]
      <p>Şimdi ipucunda verilen dürtü yanıtı \(h(t) = \operatorname{rect}\!\left(\frac{t}{T} - \frac{1}{2}\right)\) fonksiyonunun nerede \(1\), nerede \(0\) olduğunu eşitsizlikle adım adım çözelim (\(\operatorname{rect}(u) = 1 \iff -\frac{1}{2} \le u \le +\frac{1}{2}\)):</p>
      \[ -\frac{1}{2} \le \frac{t}{T} - \frac{1}{2} \le \frac{1}{2} \;\xrightarrow{+\frac{1}{2}}\; 0 \le \frac{t}{T} \le 1 \;\xrightarrow{\cdot\, T\;(T&gt;0)}\; 0 \le t \le T \]
      <p>Yani \(h(t)\), tam \([0, T]\) aralığında yüksekliği \(1\) olan bir dikdörtgen penceredir! Şimdi konvolüsyon tanımını yazıp \(t = T\) koyalım:</p>
      \[ \big[{}^k s * h\big](T) = \int_{-\infty}^{\infty} {}^k s(\xi)\,h(T - \xi)\,\mathrm{d}\xi \]
      <p>\(h(T - \xi)\) ne zaman \(1\) olur? Argümanı \(0 \le T - \xi \le T\) olduğunda! Eşitsizliğin her yerinden \(T\) çıkarıp \(-1\) ile çarpalım (eşitsizlik yön değiştirir!):</p>
      \[ 0 \le T - \xi \le T \;\xrightarrow{-T}\; -T \le -\xi \le 0 \;\xrightarrow{\cdot(-1)}\; 0 \le \xi \le T \]
      <p>Dolayısıyla integral sınırları tam olarak \([0, T]\)’ye daralır ve \(\big[{}^k s * h\big](T) = \int_0^T {}^k s(\xi)\,\mathrm{d}\xi = {}^k g(T)\) elde edilir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(t = 0\)’da açılan bir integratör zamanla değişen (durağan olmayan) bir sistemdir, ama sabit bir \(t = T\) ölçüm anında çıkışı, \(h(t) = \operatorname{rect}(\frac{t}{T}-\frac{1}{2})\) dürtü yanıtlı <strong>durağan LTI</strong> kayan-pencere integratörünün çıkışıyla özdeştir! Bu dahiyane dönüşüm sayesinde Wiener-Lee teoremini güvenle kullanabiliriz.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Beyaz gürültünün AKF’sini yaz">
      <p>Giriş sinyali \(s(t)\), sabit çift-yanlı güç yoğunluğu \(\Phi_{ss}(f) = N_0\) olan sıfır ortalamalı (<span class="de-term" data-tr="Sıfır ortalamalı — DC bileşeni m_s = 0 olan sinyal">mittelwertfrei</span>) beyaz gürültüdür. Sabit fonksiyonun ters Fourier dönüşümü Dirac darbesidir (\(1 \rcorr \delta(\tau)\)):</p>
      \[ \Phi_{ss}(f) = N_0 \quad\Longleftrightarrow\quad \varphi_{ss}(\tau) = N_0\,\delta(\tau) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Zaman alanında Wiener-Lee teoremini (\(\varphi_{gg} = \varphi_{ss} * \varphi^E_{hh}\)) uygulayabilmek için girişin AKF’si \(\varphi_{ss}(\tau) = N_0\delta(\tau)\) ifadesini hazırladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Pencere dürtü yanıtı h(t)’nin enerji-AKF’si φ^E_hh(τ) = T Λ(τ/T) türetimi">
      <p>\(h(t)\) gerçel ve \([0, T]\) üzerinde \(1\) olan bir dikdörtgen darbedir. Enerji-AKF’sini \(\varphi^E_{hh}(\tau) = h^*(-\tau) * h(\tau) = h(-\tau) * h(\tau)\) ile hesaplayalım:</p>
      <ul>
        <li>\(h(\tau)\) fonksiyonunun desteği \([0, T]\) (genişlik \(T\), yükseklik \(1\)).</li>
        <li>\(h(-\tau)\) fonksiyonunun desteği \([-T, 0]\) (genişlik \(T\), yükseklik \(1\)).</li>
        <li>İki eşit genişlikli (\(T\)) ve eşit yükseklikli (\(1\)) dikdörtgenin konvolüsyonu, tabanı \([-T + 0,\; 0 + T] = [-T, +T]\) ve \(\tau = 0\) noktasındaki tepe yüksekliği \(1\cdot 1\cdot T = T\) olan ikizkenar bir <strong>üçgendir</strong>!</li>
      </ul>
      <p>Doğrudan integral kontrolü (\(\tau = 0\) anında):</p>
      \[ \varphi^E_{hh}(0) = \int_{-\infty}^{\infty} |h(t)|^2\,\mathrm{d}t = \int_{0}^{T} 1^2\,\mathrm{d}t = \Big[t\Big]_{0}^{T} = T \]
      <p>Standart birim üçgen fonksiyonu \(\Lambda(u) = \max(0, 1 - |u|)\) kullanarak tüm \(\tau\) ekseni için:</p>
      \[ \varphi^E_{hh}(\tau) = T\,\Lambda\!\left(\frac{\tau}{T}\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bir sinyali zaman ekseninde kaydırmak (burada \(\operatorname{rect}(t/T)\)’yi \(+T/2\) kaydırmak) onun AKF’sini hiç değiştirmez! Bu yüzden \(\operatorname{rect}(\frac{t}{T}-\frac{1}{2})\)’nin AKF’si de tam orijin merkezli \(T\Lambda(\tau/T)\) üçgenidir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Wiener-Lee teoremini uygula ve τ = 0’da anlık gücü oku">
      <p>Wiener-Lee teoremi gereği çıkışın AKF’si, girişin AKF’si ile sistemin enerji-AKF’sinin konvolüsyonudur:</p>
      \[ \varphi_{gg}(\tau) = \varphi_{ss}(\tau) * \varphi^E_{hh}(\tau) = \big[N_0\,\delta(\tau)\big] * \left[T\,\Lambda\!\left(\frac{\tau}{T}\right)\right] \]
      <p>Herhangi bir fonksiyonun \(\delta(\tau)\) ile konvolüsyonu o fonksiyonun kendisini verir (\(f(\tau) * \delta(\tau) = f(\tau)\)):</p>
      \[ \varphi_{gg}(\tau) = N_0 T\,\Lambda\!\left(\frac{\tau}{T}\right) \]
      <p>Şimdi çıkış rastgele değişkeninin \(t = T\) anındaki karesel ortalamasını (anlık ortalama gücünü) \(\tau = 0\) koyarak okuyalım (\(\Lambda(0) = 1\)):</p>
      \[ \mathcal{E}\big\{g^2(T)\big\} = \varphi_{gg}(0) = N_0 T\,\Lambda(0) = N_0 T \cdot 1 = \boxed{N_0 \cdot T} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\delta(\tau)\) konvolüsyonun birim elemanı olduğu için tek satırda \(\varphi_{gg}(\tau)\)’yu bulduk ve \(\tau = 0\) değerlendirmesiyle kesin sonuca ulaştık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (Çift Doğrulama): Frekans alanı Wiener-Lee ve doğrudan çift katlı integral kontrolü">
      <p><strong>Yöntem B — Frekans Alanı Wiener-Lee:</strong> \(h(t) = \operatorname{rect}\!\left(\frac{t - T/2}{T}\right) \fcorr H(f) = T\,\operatorname{si}(\pi f T)\,e^{-j\pi f T}\). Faz çarpanının mutlak değeri \(|e^{-j\pi f T}| = 1\) olduğundan:</p>
      \[ |H(f)|^2 = T^2\,\operatorname{si}^2(\pi f T) \;\Longrightarrow\; \Phi_{gg}(f) = |H(f)|^2\,\Phi_{ss}(f) = N_0 T^2\,\operatorname{si}^2(\pi f T) \]
      <p>Parseval / toplam güç integrali (\(\int_{-\infty}^{\infty} \operatorname{si}^2(\pi f T)\,\mathrm{d}f = \frac{1}{T}\)):</p>
      \[ \mathcal{E}\big\{g^2(T)\big\} = \int_{-\infty}^{\infty} \Phi_{gg}(f)\,\mathrm{d}f = N_0 T^2 \cdot \frac{1}{T} = N_0 \cdot T \quad \checkmark \]
      <p><strong>Yöntem C — Doğrudan Çift Katlı İntegral:</strong></p>
      \[ \mathcal{E}\big\{g^2(T)\big\} = \mathcal{E}\left\{\int_{0}^{T} s(t_1)\,\mathrm{d}t_1 \int_{0}^{T} s(t_2)\,\mathrm{d}t_2\right\} = \int_{0}^{T}\int_{0}^{T} \underbrace{\mathcal{E}\{s(t_1)s(t_2)\}}_{N_0\,\delta(t_1 - t_2)}\,\mathrm{d}t_1\,\mathrm{d}t_2 = \int_{0}^{T} N_0\,\mathrm{d}t_2 = N_0 \cdot T \quad \checkmark \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç farklı bakış açısıyla (zaman-alanı Wiener-Lee, frekans-alanı Wiener-Lee ve doğrudan çift integral) birebir aynı \(N_0 T\) sonucunu aldık — bu 3 yolun birbirine eşdeğer olduğunu görmek tüm Kapitel 6–7’yi kafanda perçinler!</div>
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">🚨 Klausur-Tipp (Birim &amp; Üs Tuzağı!): Neden \(N_0 T\) (ve \(N_0 T^2\) Değil)?</div>
    <p>Birim (<strong>SI</strong> — <em>Système International d’Unités</em>) kontrolü yapalım: \(s(t)\) birimi \(\text{V}\) olsun. O zaman \(\Phi_{ss}(f) = N_0\)’ın birimi \(\text{V}^2/\text{Hz} = \text{V}^2\cdot\text{s}\) olur. İntegratör çıkışı \(g(T) = \int_0^T s(t)\,\mathrm{d}t\)’nin birimi \(\text{V}\cdot\text{s}\), dolayısıyla karesi \(\mathcal{E}\{g^2(T)\}\)’nin birimi \(\text{V}^2\cdot\text{s}^2\) olmalıdır! Şimdi çarpalım: \([N_0 \cdot T] = (\text{V}^2\cdot\text{s})\cdot \text{s} = \text{V}^2\cdot\text{s}^2\) ✓! Eğer yanlışlıkla \(N_0 T^2\) bulsaydın birimi \(\text{V}^2\cdot\text{s}^3\) olur ve anında hata yaptığını yakalardın!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK KT-22 -->
<div class="practice-card" id="kt22-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-22 (Soru Tipi KT-22 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">Beyaz Gürültü + RC Alçak Geçiren &amp; Kazançlı İntegratör</span>
  </div>
  <p>Sıfır ortalamalı, güç yoğunluğu \(\Phi_{ss}(f) = N_0\) olan beyaz gürültü \(s(t)\) iki farklı sisteme ayrı ayrı uygulanmaktadır:<br />
  <strong>a)</strong> Dürtü yanıtı \(h_1(t) = A\,e^{-\alpha t}\varepsilon(t)\) (\(A &gt; 0,\; \alpha &gt; 0\)) olan kararlı birinci dereceden RC alçak geçiren filtrenin çıkışındaki ortalama güç \(\mathcal{E}\{g_1^2(t)\}\)’yi <strong>hem zaman alanında (\(\varphi^E_{h_1 h_1}(0)\)) hem frekans alanında (\(\int |H_1(f)|^2 N_0\,\mathrm{d}f\))</strong> hesaplayınız.<br />
  <strong>b)</strong> \(t = 0\) anında açılan kazançlı integratör \(g_2(T) = 3\int_{0}^{T} s(t)\,\mathrm{d}t\) için \(N_0 = 2\text{ V}^2/\text{Hz}\) ve \(T = 4\text{ s}\) değerlerinde \(\mathcal{E}\{g_2^2(T)\}\) değerini (SI birimiyle!) bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Beyaz gürültü girişinde \(\varphi_{g_1 g_1}(0) = N_0\,\varphi^E_{h_1 h_1}(0) = N_0 \int_{-\infty}^{\infty} |h_1(t)|^2\,\mathrm{d}t\)! (b) Kazanç katsayısı \(K = 3\), dürtü yanıtına \(h_2(t) = 3\operatorname{rect}(\frac{t}{T}-\frac{1}{2})\) olarak girer — karesini almayı asla unutma!</div>
  <div class="hint-panel" data-hint-panel="2">(a) Frekans kontrolünde \(H_1(f) = \frac{A}{\alpha + j2\pi f}\) ve \(\int_{-\infty}^{\infty} \frac{\mathrm{d}u}{1 + u^2} = \pi\) integralini kullan. (b) \(\varphi^E_{h_2 h_2}(\tau) = K^2 T\,\Lambda(\tau/T)\).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(\mathcal{E}\{g_1^2(t)\} = \frac{N_0 A^2}{2\alpha}\). (b) Kazanç karesi \(3^2 = 9\) gelir \(\implies \mathcal{E}\{g_2^2(4)\} = 72\text{ V}^2\cdot\text{s}^2\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-22)</summary>
    <div class="sol-body">
      <p><strong>a) RC Alçak Geçiren Çıkış Gücü (2 Bağımsız Yöntem):</strong></p>
      <p><em>Zaman Alanı:</em> \(\varphi_{ss}(\tau) = N_0\delta(\tau)\) olduğu için Wiener-Lee ile \(\varphi_{g_1 g_1}(\tau) = N_0\,\varphi^E_{h_1 h_1}(\tau)\) olur. \(\tau = 0\) koyalım:</p>
      \[
      \begin{aligned}
      \mathcal{E}\big\{g_1^2(t)\big\} &= N_0\,\varphi^E_{h_1 h_1}(0) = N_0\int_{-\infty}^{\infty} \big|A e^{-\alpha t}\varepsilon(t)\big|^2\,\mathrm{d}t = N_0 A^2 \int_{0}^{\infty} e^{-2\alpha t}\,\mathrm{d}t \\
      &= N_0 A^2 \left[\frac{e^{-2\alpha t}}{-2\alpha}\right]_{0}^{\infty} = N_0 A^2 \left(0 - \frac{1}{-2\alpha}\right) = \boxed{\frac{N_0 A^2}{2\alpha}}
      \end{aligned}
      \]
      <p><em>Frekans Alanı Doğrulaması:</em> \(H_1(f) = \frac{A}{\alpha + j2\pi f} \implies |H_1(f)|^2 = \frac{A^2}{\alpha^2 + (2\pi f)^2}\). Değişken değiştirme \(u = \frac{2\pi f}{\alpha} \implies \mathrm{d}f = \frac{\alpha}{2\pi}\,\mathrm{d}u\):</p>
      \[
      \mathcal{E}\big\{g_1^2(t)\big\} = \int_{-\infty}^{\infty} \frac{N_0 A^2}{\alpha^2(1 + u^2)}\cdot\frac{\alpha}{2\pi}\,\mathrm{d}u = \frac{N_0 A^2}{2\pi\alpha}\Big[\arctan(u)\Big]_{-\infty}^{\infty} = \frac{N_0 A^2}{2\pi\alpha}\left(\frac{\pi}{2} - \left(-\frac{\pi}{2}\right)\right) = \frac{N_0 A^2}{2\alpha} \quad \checkmark
      \]

      <p><strong>b) Kazançlı İntegratör (\(K = 3,\; N_0 = 2\text{ V}^2/\text{Hz},\; T = 4\text{ s}\)):</strong></p>
      <p>Eşdeğer pencere dürtü yanıtı \(h_2(t) = 3\operatorname{rect}\!\left(\frac{t}{T} - \frac{1}{2}\right)\). Enerji-AKF’si:</p>
      \[ \varphi^E_{h_2 h_2}(\tau) = 3^2\cdot T\,\Lambda\!\left(\frac{\tau}{T}\right) = 9T\,\Lambda\!\left(\frac{\tau}{T}\right) \]
      <p>Wiener-Lee ile \(\tau = 0\) anında:</p>
      \[ \mathcal{E}\big\{g_2^2(T)\big\} = N_0 \cdot 9T = 9 \cdot \left(2\text{ V}^2\cdot\text{s}\right) \cdot (4\text{ s}) = \boxed{72\text{ V}^2\cdot\text{s}^2} \]
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ KT-23: PDF, CDF, MOMENTLER, DÜZGÜN & AYRIK DAĞILIMLAR, PDF KONVOLÜSYONU
     Aufgabe 6.4, 6.5, 6.6 + Özgün Pratik KT-23
     ========================================================================= -->
<div class="rezept-box" id="kt-23">
  <div class="rezept-title">🧭 SORU TİPİ KT-23 (Aufgabe 6.4, 6.5 &amp; 6.6) — Çözüm Tarifi (Rezept): PDF \(p_s(x)\), CDF \(P_s(x)\), Momentler (\(m_s, L_s, \sigma_s^2\)) &amp; Bağımsız Toplam PDF Konvolüsyonu</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana bir <strong>PDF</strong> \(p_s(x)\) (üçgen, dikdörtgen veya Dirac iğneleri), bir dağılım aralığı (ör. düzgün \([x_1, x_2]\)), bir ikili/ayrık <strong>NRZ</strong> dizisi ya da bağımsız iki sürecin toplamı \(f(t) = s(t) + n(t)\) verilir; normalizasyon sabiti \(a\), <strong>CDF</strong> \(P_s(x)\), momentler \(m_s, L_s, \sigma_s^2\), aralık olasılığı veya toplam PDF \(p_f(x)\) sorulur. 5 adımlı şablon:</p>
  <ol>
    <li><strong>Bilinmeyen Sabiti Alan = 1 ile Bul:</strong> \(\int_{-\infty}^{\infty} p_s(x)\,\mathrm{d}x = 1\) (üçgen/dikdörtgende alan formülü + integral kontrolü; ayrık Dirac toplamında ağırlıklar toplamı \(= 1\)).</li>
    <li><strong>CDF’yi Parça Parça İntegralle Kur:</strong> \(P_s(x) = \int_{-\infty}^{x} p_s(\xi)\,\mathrm{d}\xi\). Her geçiş noktasında soldan ve sağdan değerlerin sürekli birleştiğini kontrol et (ayrık süreçlerde ise \(P_s(x)\) tam olasılık miktarı kadar yukarı basamak zıplar ve türevi \(p_s(x)\) Dirac iğneleri verir!).</li>
    <li><strong>Momentleri Sırayla Hesapla:</strong> \(m_s = \int x\,p_s(x)\,\mathrm{d}x\), \(L_s = \int x^2\,p_s(x)\,\mathrm{d}x\), ardından <strong>Steiner (Kaydırma) Teoremi</strong> ile \(\sigma_s^2 = L_s - m_s^2\) ve gerekirse standart sapma \(\sigma_s = \sqrt{\sigma_s^2}\). (Düzgün dağılım kısayolu: \(\sigma^2 = \frac{\Delta^2}{12}\)!)</li>
    <li><strong>Aralık Olasılığı = CDF Farkı:</strong> \(\operatorname{Prob}\{x_1 &lt; s \le x_2\} = P_s(x_2) - P_s(x_1)\).</li>
    <li><strong>Bağımsız İki Süreç Toplanıyorsa PDF’leri Konvolve Et:</strong> \(p_f(x) = (p_s * p_n)(x)\). İki dikdörtgenin \([a_1, b_1]\) ve \([a_2, b_2]\) konvolüsyonu bir <strong>yamuktur</strong>: alt destek \([a_1 + a_2,\; b_1 + b_2]\), üst düzlük ise kısa dikdörtgenin uzun dikdörtgenin tamamen içine sığdığı aralıktır!</li>
  </ol>
</div>

<!-- ==================== AUFGABE 6.4 ==================== -->
<article class="aufgabe-card" id="k6-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 6.4 — Üçgen Olasılık Yoğunluğu \(p_s(x) = a\Lambda(2x)\): Normalizasyon, Parçalı CDF, Momentler ve Aralık Olasılığı</div>
    <span class="page-ref">Kitap S. 18 (PDF s. 24) • Çözüm S. 54 (PDF s. 60)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Gegeben ist eine Verteilungsdichtefunktion \(p_s(x) = a\Lambda(2x)\).</em><br />
    <strong>a)</strong> <em>Wie groß ist \(a\)?</em><br />
    <strong>b)</strong> <em>Bestimmen Sie die zugehörige Verteilungsfunktion \(P_s(x)\).</em><br />
    <strong>c)</strong> <em>Wie groß sind Mittelwert, quadratischer Mittelwert und Streuung?</em><br />
    <strong>d)</strong> <em>Mit welcher Wahrscheinlichkeit liegt die Zufallsgröße \(s(t_1)\) im Bereich \(0 &lt; s(t_1) \le 0{,}3\)?</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(p_s(x) = a\Lambda(2x)\) olasılık yoğunluk fonksiyonu (PDF) verilmektedir.<br />
    <strong>a)</strong> \(a\) sabiti kaçtır?<br />
    <strong>b)</strong> Buna karşılık gelen kümülatif dağılım fonksiyonunu (CDF) \(P_s(x)\) belirleyiniz.<br />
    <strong>c)</strong> Ortalama değer (<span class="de-term" data-tr="Ortalama değer / beklenen değer m_s = E{s}">Mittelwert</span>), karesel ortalama (<span class="de-term" data-tr="Karesel ortalama / toplam güç L_s = E{s²}">quadratischer Mittelwert</span>) ve varyans (<span class="de-term" data-tr="RWTH ET3 standardında varyans σ_s²">Streuung</span>) kaçtır?<br />
    <strong>d)</strong> \(s(t_1)\) rastgele değişkeninin \(0 &lt; s(t_1) \le 0{,}3\) aralığında bulunma olasılığı nedir?</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <span class="step-counter">Adım 1 / 5</span>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (Ön Bilgi + a): Λ(2x) parçalı tanımını yaz ve alan = 1 şartıyla a = 2 bul">
      <p>Önce üçgen fonksiyonu (<span class="de-term" data-tr="Üçgen fonksiyonu — u=0’da 1, |u|≥1 için 0 olan simetrik üçgen">Dreieckfunktion</span>) \(\Lambda(u)\)’nun tanımını sıfırdan yazalım:</p>
      \[
      \Lambda(u) = \begin{cases} 1 - |u|, & |u| \le 1 \\ 0, & |u| &gt; 1 \end{cases}
      \]
      <p>Burada \(u = 2x\) yerleştirelim. \(|2x| \le 1 \iff -1 \le 2x \le 1 \iff -0{,}5 \le x \le +0{,}5\). Mutlak değeri iki yarıda açalım (\(x \le 0\) için \(|2x| = -2x\); \(\;x \ge 0\) için \(|2x| = +2x\)):</p>
      \[
      p_s(x) = a\Lambda(2x) = \begin{cases}
      0, & x \le -0{,}5 \\
      a(1 + 2x), & -0{,}5 &lt; x \le 0 \\
      a(1 - 2x), & 0 &lt; x \le 0{,}5 \\
      0, & x &gt; 0{,}5
      \end{cases}
      \]
      <p>Geçerli bir PDF için tüm gerçel eksendeki toplam alan tam \(1\) olmalıdır (\(\int_{-\infty}^{\infty} p_s(x)\,\mathrm{d}x = 1\)):</p>
      \[
      \begin{aligned}
      1 &= \int_{-0{,}5}^{0} a(1 + 2x)\,\mathrm{d}x + \int_{0}^{0{,}5} a(1 - 2x)\,\mathrm{d}x \\
      &= a\Big[x + x^2\Big]_{-0{,}5}^{0} + a\Big[x - x^2\Big]_{0}^{0{,}5} \\
      &= a\Big(0 - \big(-0{,}5 + (-0{,}5)^2\big)\Big) + a\Big(\big(0{,}5 - (0{,}5)^2\big) - 0\Big) \\
      &= a\big(0 - (-0{,}5 + 0{,}25)\big) + a\big(0{,}5 - 0{,}25\big) = a(0{,}25 + 0{,}25) = \frac{a}{2}
      \end{aligned}
      \]
      <p>Eşitliğin iki tarafını \(2\) ile çarpalım \(\implies \boxed{a = 2}\). (Geometrik kontrol: taban uzunluğu \(0{,}5 - (-0{,}5) = 1\), yükseklik \(a \implies \text{Üçgen Alanı} = \frac{1\cdot a}{2} = 1 \implies a = 2\) ✓!)</p>
      <p>Dolayısıyla \(p_s(x) = 2\Lambda(2x)\), yani sol kolda \(2 + 4x\), sağ kolda \(2 - 4x\) olur.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\Lambda(2x)\) argümanındaki \(2\) çarpanı üçgeni yatayda yarı yarıya sıkıştırdığı (taban \([-1,1]\)’den \([-0{,}5, 0{,}5]\)’e indiği) için, toplam alanın \(1\) kalması adına yüksekliğin iki katına (\(a = 2\)) çıkması gerektiğini hem integral hem üçgen alanıyla kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): Parçalı CDF P_s(x) = ∫_{-∞}^x p_s(ξ) dξ hesabını 4 bölgede yap">
      <p>Kümülatif dağılım fonksiyonu \(P_s(x) = \int_{-\infty}^{x} p_s(\xi)\,\mathrm{d}\xi\)’yi \(p_s\)’nin kırılma noktalarına göre 4 ayrı bölgede satır satır hesaplayalım (entegrasyon değişkenini üst sınır \(x\) ile karışmaması için \(\xi\) seçiyoruz):</p>
      <p><strong>Bölge 1 (\(-\infty &lt; x \le -0{,}5\)):</strong> Bu aralıkta \(p_s(\xi) = 0\) olduğundan \(P_s(x) = 0\).</p>
      <p><strong>Bölge 2 (\(-0{,}5 &lt; x \le 0\)):</strong></p>
      \[
      \begin{aligned}
      P_s(x) &= \int_{-0{,}5}^{x} (2 + 4\xi)\,\mathrm{d}\xi = \Big[2\xi + 2\xi^2\Big]_{-0{,}5}^{x} \\
      &= \big(2x + 2x^2\big) - \big(2(-0{,}5) + 2(-0{,}5)^2\big) \\
      &= 2x^2 + 2x - (-1 + 0{,}5) = 2x^2 + 2x + 0{,}5 \\
      &= 2\left(x^2 + x + \frac{1}{4}\right) = 2(x + 0{,}5)^2
      \end{aligned}
      \]
      <p>Sınır kontrolü: \(x = -0{,}5 \implies P_s(-0{,}5) = 0\) ✓; \(\;x = 0 \implies P_s(0) = 2(0{,}5)^2 = 0{,}5\) ✓!</p>
      <p><strong>Bölge 3 (\(0 &lt; x \le 0{,}5\)):</strong> İntegrali \(x = 0\)’da parçalayalım (çünkü \(-0{,}5\)’ten \(0\)’a kadar biriken alan \(P_s(0) = 0{,}5\)’tir):</p>
      \[
      \begin{aligned}
      P_s(x) &= P_s(0) + \int_{0}^{x} (2 - 4\xi)\,\mathrm{d}\xi = 0{,}5 + \Big[2\xi - 2\xi^2\Big]_{0}^{x} \\
      &= 0{,}5 + 2x - 2x^2
      \end{aligned}
      \]
      <p>Resmi çözümdeki kompakt tam-kare biçimiyle özdeşliğini kontrol edelim: \(1 - 2(x - 0{,}5)^2 = 1 - 2(x^2 - x + 0{,}25) = 1 - 2x^2 + 2x - 0{,}5 = 0{,}5 + 2x - 2x^2\) — birebir aynı! Sınır kontrolü: \(x = 0 \implies 0{,}5\) ✓; \(\;x = 0{,}5 \implies 1 - 0 = 1\) ✓!</p>
      <p><strong>Bölge 4 (\(0{,}5 &lt; x &lt; \infty\)):</strong> Tüm olasılık kütlesi geride kaldığı için \(P_s(x) = 1\).</p>
      \[
      \boxed{
      P_s(x) = \begin{cases}
      0, & -\infty &lt; x \le -0{,}5 \\
      2(x + 0{,}5)^2, & -0{,}5 &lt; x \le 0 \\
      1 - 2(x - 0{,}5)^2, & 0 &lt; x \le 0{,}5 \\
      1, & 0{,}5 &lt; x &lt; \infty
      \end{cases}}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her bölgede önceki bölgenin birikimli değerini ekleyerek (süreklilik!) iki parabol kolundan oluşan pürüzsüz bir S-eğrisi kurduk ve resmi çözümdeki \(1 - 2(x - 0{,}5)^2\) yazılımıyla cebirsel özdeşliğini satır satır kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c — Ortalama): m_s = E{s(t)} = 0 hem simetri hem açık integralle">
      <p>Ortalama değer tanımı \(m_s = \mathcal{E}\{s(t)\} = \int_{-\infty}^{\infty} x\,p_s(x)\,\mathrm{d}x\).</p>
      <ul>
        <li><strong>Simetri yolu:</strong> \(p_s(x) = 2\Lambda(2x)\) <strong>çift</strong> bir fonksiyondur (\(p_s(-x) = p_s(x)\)); \(x\) ise <strong>tek</strong> bir fonksiyondur. Çift \(\times\) Tek \(=\) Tek fonksiyon olduğundan, orijine göre simetrik \([-0{,}5,\; +0{,}5]\) aralığındaki integrali tam \(0\)’dır!</li>
        <li><strong>Açık integral kontrolü:</strong> Sağ yarı \(\int_0^{0{,}5} x(2 - 4x)\,\mathrm{d}x = \left[x^2 - \frac{4}{3}x^3\right]_0^{1/2} = \frac{1}{4} - \frac{4}{3}\cdot\frac{1}{8} = \frac{1}{4} - \frac{1}{6} = +\frac{1}{12}\). Sol yarı tam simetrik olduğundan \(-\frac{1}{12}\). Toplam: \(-\frac{1}{12} + \frac{1}{12} = \boxed{0}\)!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece "simetriden 0" deyip geçmek yerine her iki yarıyı da açıkça hesaplayarak negatif ve pozitif katkının tam birbirini götürdüğünü somutlaştırdık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c — Karesel Ortalama & Varyans): E{s²(t)} = σ_s² = 1/24">
      <p>Karesel ortalama (toplam güç) \(L_s = \mathcal{E}\{s^2(t)\} = \int_{-0{,}5}^{0{,}5} x^2\,p_s(x)\,\mathrm{d}x\). Burada \(x^2\) çift, \(p_s(x)\) çift olduğundan çarpım \(x^2 p_s(x)\) <strong>çift fonksiyondur</strong>! Dolayısıyla simetrik aralıktaki integral, \([0, 0{,}5]\) yarı-aralığındaki integralin tam \(2\) katına eşittir:</p>
      \[
      \begin{aligned}
      L_s = \mathcal{E}\big\{s^2(t)\big\} &= 2\int_{0}^{1/2} x^2(2 - 4x)\,\mathrm{d}x = 2\int_{0}^{1/2} \big(2x^2 - 4x^3\big)\,\mathrm{d}x \\
      &= 2\left[\frac{2}{3}x^3 - \frac{4}{4}x^4\right]_{0}^{1/2} = 2\left[\frac{2}{3}x^3 - x^4\right]_{0}^{1/2} \\
      &= 2\left(\frac{2}{3}\cdot\frac{1}{8} - \frac{1}{16}\right) = 2\left(\frac{1}{12} - \frac{1}{16}\right)
      \end{aligned}
      \]
      <p>Ortak payda \(48\) alalım (\(\frac{1}{12} = \frac{4}{48}\) ve \(\frac{1}{16} = \frac{3}{48}\)):</p>
      \[ L_s = 2\left(\frac{4 - 3}{48}\right) = 2\cdot\frac{1}{48} = \boxed{\frac{1}{24}} \approx 0{,}04167 \]
      <p>Şimdi <strong>Streuung (Varyans)</strong> formülünü uygulayalım (\(m_s = 0\) olduğu için \(L_s\) ile birebir aynıdır):</p>
      \[ \sigma_s^2 = L_s - m_s^2 = \frac{1}{24} - 0^2 = \boxed{\frac{1}{24}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çift fonksiyon özelliğini kullanarak integrali tek bir pozitif parçada çözdük, kesirleri ortak paydada (\(48\)) satır satır çıkardık ve \(m_s = 0\) nedeniyle \(\mathcal{E}\{s^2\} = \sigma_s^2 = \frac{1}{24}\) olduğunu gördük.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (d): Prob{0 < s(t₁) ≤ 0,3} = P_s(0,3) − P_s(0) = 0,42">
      <p>Aralık olasılığı formülü gereği \(\operatorname{Prob}\{x_1 &lt; s(t_1) \le x_2\} = P_s(x_2) - P_s(x_1)\). Burada \(x_1 = 0\) ve \(x_2 = 0{,}3\):</p>
      <ul>
        <li>\(x_2 = 0{,}3 \in (0,\; 0{,}5]\) (Bölge 3):
          \[ P_s(0{,}3) = 1 - 2(0{,}3 - 0{,}5)^2 = 1 - 2(-0{,}2)^2 = 1 - 2(0{,}04) = 1 - 0{,}08 = 0{,}92 \]</li>
        <li>\(x_1 = 0\) (Bölge 2/3 sınırı): \(P_s(0) = 0{,}50\).</li>
      </ul>
      <p>İkisini çıkaralım:</p>
      \[ \operatorname{Prob}\big\{0 &lt; s(t_1) \le 0{,}3\big\} = P_s(0{,}3) - P_s(0) = 0{,}92 - 0{,}50 = \boxed{0{,}42} \quad (42\%) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> (b) şıkkında hazır bulduğumuz \(P_s(x)\) fonksiyonunu doğrudan kullanarak yeni bir integral açmadan iki çıkarma işlemiyle kesin olasılığa ulaştık!</div>
    </div>
  </div>

  <!-- SVG 2: Aufgabe 6.4 PDF & CDF -->
  <div class="diagram-box">
    <svg id="k67-svg-6-4" viewBox="0 0 820 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 6.4 Üçgen PDF p_s(x) = 2Λ(2x) ve S-eğrisi CDF P_s(x)">
      <defs>
        <marker id="k67-64-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <!-- Left Panel: PDF 2Λ(2x), center x=205, scale 220px/unit => -0.5=95, 0=205, 0.3=271, +0.5=315; baseY=195, h=2 -> y=65 (65px/unit) -->
      <rect x="10" y="10" width="390" height="230" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="205" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">PDF: p_s(x) = 2 Λ(2x)  (Alan = 1)</text>
      <!-- Shaded probability area (0, 0.3]: (205,195) -> (205,65) -> (271,143) -> (271,195) -->
      <polygon points="205,195 205,65 271,143 271,195" fill="var(--accent-green)" fill-opacity="0.30" />
      <!-- Axes -->
      <line x1="36" y1="195" x2="380" y2="195" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-64-arr-muted)" />
      <line x1="205" y1="210" x2="205" y2="44" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-64-arr-muted)" />
      <!-- Triangle outline -->
      <polyline points="48,195 95,195 205,65 315,195 362,195" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <!-- Vertical line at x=0.3 -->
      <line x1="271" y1="195" x2="271" y2="143" stroke="var(--accent-green)" stroke-width="2.2" stroke-dasharray="4,2" />
      <circle cx="271" cy="143" r="3.5" fill="var(--accent-green)" />
      <!-- Labels -->
      <text x="195" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a = 2</text>
      <text x="280" y="139" font-size="10.5" font-weight="700" fill="var(--accent-green)">0,8</text>
      <text x="238" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">0,42</text>
      <text x="95" y="212" text-anchor="middle" font-size="11" fill="var(--text)">−0,5</text>
      <text x="205" y="212" text-anchor="middle" font-size="11" fill="var(--text)">0</text>
      <text x="271" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">0,3</text>
      <text x="315" y="212" text-anchor="middle" font-size="11" fill="var(--text)">+0,5</text>
      <text x="376" y="212" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">x</text>
      <text x="205" y="230" text-anchor="middle" font-size="10" fill="var(--text-muted)">Yeşil yamuk alanı = ½·(2 + 0,8)·0,3 = 0,42 (%42)</text>

      <!-- Right Panel: CDF P_s(x), center x=610, scale 220px/unit => -0.5=500, 0=610, 0.3=676, +0.5=720; baseY=195, y=1 -> 65, y=0.5 -> 130, y=0.92 -> 75.4 -->
      <rect x="420" y="10" width="390" height="230" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="615" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">CDF: P_s(x) = ∫ p_s(ξ) dξ (S-Eğrisi)</text>
      <!-- Guides y=1, y=0.92, y=0.5 -->
      <line x1="450" y1="65" x2="774" y2="65" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,4" />
      <line x1="610" y1="75.4" x2="676" y2="75.4" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="3,3" />
      <line x1="676" y1="195" x2="676" y2="75.4" stroke="var(--accent-green)" stroke-width="1.5" stroke-dasharray="3,3" />
      <!-- Axes -->
      <line x1="444" y1="195" x2="790" y2="195" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-64-arr-muted)" />
      <line x1="610" y1="210" x2="610" y2="44" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-64-arr-muted)" />
      <!-- Flat 0 and flat 1 -->
      <line x1="450" y1="195" x2="500" y2="195" stroke="var(--accent-purple)" stroke-width="2.8" />
      <line x1="720" y1="65" x2="774" y2="65" stroke="var(--accent-purple)" stroke-width="2.8" />
      <!-- Exact piecewise quadratic S-curve -->
      <path d="M 500.0,195.0 L 502.8,195.0 L 505.5,194.8 L 508.2,194.6 L 511.0,194.3 L 513.8,194.0 L 516.5,193.5 L 519.2,193.0 L 522.0,192.4 L 524.8,191.7 L 527.5,190.9 L 530.2,190.1 L 533.0,189.2 L 535.8,188.1 L 538.5,187.0 L 541.2,185.9 L 544.0,184.6 L 546.8,183.3 L 549.5,181.8 L 552.2,180.3 L 555.0,178.8 L 557.8,177.1 L 560.5,175.3 L 563.2,173.5 L 566.0,171.6 L 568.8,169.6 L 571.5,167.5 L 574.2,165.4 L 577.0,163.2 L 579.8,160.8 L 582.5,158.4 L 585.2,156.0 L 588.0,153.4 L 590.8,150.8 L 593.5,148.0 L 596.2,145.2 L 599.0,142.3 L 601.8,139.4 L 604.5,136.3 L 607.2,133.2 L 610.0,130.0 L 612.8,126.8 L 615.5,123.7 L 618.2,120.6 L 621.0,117.6 L 623.8,114.8 L 626.5,112.0 L 629.2,109.2 L 632.0,106.6 L 634.8,104.0 L 637.5,101.6 L 640.2,99.2 L 643.0,96.8 L 645.8,94.6 L 648.5,92.5 L 651.2,90.4 L 654.0,88.4 L 656.8,86.5 L 659.5,84.7 L 662.2,82.9 L 665.0,81.2 L 667.8,79.7 L 670.5,78.2 L 673.2,76.7 L 676.0,75.4 L 678.8,74.1 L 681.5,73.0 L 684.2,71.9 L 687.0,70.9 L 689.8,69.9 L 692.5,69.1 L 695.2,68.3 L 698.0,67.6 L 700.8,67.0 L 703.5,66.5 L 706.2,66.0 L 709.0,65.7 L 711.8,65.4 L 714.5,65.2 L 717.2,65.0 L 720.0,65.0" fill="none" stroke="var(--accent-purple)" stroke-width="2.8" />
      <!-- Highlighted points -->
      <circle cx="610" cy="130" r="4" fill="var(--accent-purple)" />
      <circle cx="676" cy="75.4" r="4.2" fill="var(--accent-green)" />
      <!-- Vertical difference bracket -->
      <line x1="600" y1="130" x2="600" y2="75.4" stroke="var(--accent-green)" stroke-width="2.2" />
      <text x="595" y="106" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-green)">Δ = 0,42</text>
      <!-- Labels -->
      <text x="603" y="61" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-purple)">1,00</text>
      <text x="603" y="79" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-green)">0,92</text>
      <text x="603" y="134" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-purple)">0,50</text>
      <text x="500" y="212" text-anchor="middle" font-size="11" fill="var(--text)">−0,5</text>
      <text x="610" y="212" text-anchor="middle" font-size="11" fill="var(--text)">0</text>
      <text x="676" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">0,3</text>
      <text x="720" y="212" text-anchor="middle" font-size="11" fill="var(--text)">+0,5</text>
      <text x="786" y="212" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">x</text>
      <text x="615" y="230" text-anchor="middle" font-size="10" fill="var(--text-muted)">P_s(0,3) − P_s(0) = 0,92 − 0,50 = 0,42</text>
    </svg>
    <div class="diagram-caption">Şekil 6.4: Üçgen olasılık yoğunluğu \(p_s(x) = 2\Lambda(2x)\) (sol) ve onun kümülatif integrali olan S-eğrisi \(P_s(x)\) (sağ).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ İki Bağımsız Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <ul>
      <li><strong>Varyans Kontrolü:</strong> \([-0{,}5, +0{,}5]\) üçgen dağılımı, aslında \([-0{,}25, +0{,}25]\) aralığındaki iki bağımsız düzgün dağılımın toplamıdır! Her birinin genişliği \(\Delta = 0{,}5\) ve varyansı \(\frac{0{,}5^2}{12} = \frac{1}{48}\) olduğundan, toplam varyans \(\frac{1}{48} + \frac{1}{48} = \frac{1}{24}\) çıkar! ✓</li>
      <li><strong>Olasılık Kontrolü:</strong> Şekil 6.4’teki yeşil yamuğun sol kenarı \(p_s(0) = 2\), sağ kenarı \(p_s(0{,}3) = 2 - 4(0{,}3) = 0{,}8\), genişliği \(0{,}3\). Yamuk alanı \(= \frac{2 + 0{,}8}{2}\cdot 0{,}3 = 1{,}4\cdot 0{,}3 = 0{,}42\) ✓!</li>
    </ul>
  </div>
</article>

<!-- ==================== AUFGABE 6.5 ==================== -->
<article class="aufgabe-card" id="k6-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 6.5 — Düzgün Dağılımlı Sinyal (\(-1 \le s \le 3\)), AKF/LDS &amp; Bağımsız Gürültü Toplamının Yamuk PDF’si</div>
    <span class="page-ref">Kitap S. 18 (PDF s. 24) • Çözüm S. 55 (PDF s. 61)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Ein Nutzprozess \(s(t)\) ist gleichverteilt mit \(-1 \le s(t) \le 3\) und \(\mu_{ss}(\tau) = b\cdot\operatorname{si}(2\pi\tau)\).</em><br />
    <strong>a)</strong> <em>Geben Sie \(p_s(x)\), \(m_s\) und \(L_s\) an und bestimmen Sie \(b\).</em><br />
    <strong>b)</strong> <em>Bestimmen Sie \(\Phi_{ss}(f)\).</em> (Kitapta \(\phi_{ss}(f)\))<br />
    <em>Der Nutzprozess \(s(t)\) wird nun additiv von einem gleichverteilten Rauschen \(n(t)\) mit \(\Phi_{nn}(f) = \frac{3}{4}\operatorname{rect}\!\left(\frac{f}{4}\right)\) überlagert. \(s(t)\) und \(n(t)\) sind statistisch unabhängig.</em><br />
    <strong>c)</strong> <em>Skizzieren Sie die Verteilungsdichtefunktion des Summenprozesses \(f(t) = s(t) + n(t)\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Bir yararlı süreç \(s(t)\), \(-1 \le s(t) \le 3\) aralığında düzgün dağılımlıdır ve oto-kovaryansı \(\mu_{ss}(\tau) = b\cdot\operatorname{si}(2\pi\tau)\)’dir.<br />
    <strong>a)</strong> \(p_s(x)\), \(m_s\) ve \(L_s\)’yi belirtiniz ve \(b\) katsayısını bulunuz.<br />
    <strong>b)</strong> Güç yoğunluk spektrumu (LDS) \(\Phi_{ss}(f)\)’yi hesaplayınız.<br />
    Yararlı sürece istatistiksel olarak bağımsız ve düzgün dağılımlı, \(\Phi_{nn}(f) = \frac{3}{4}\operatorname{rect}\!\left(\frac{f}{4}\right)\) güç spektrumlu bir \(n(t)\) gürültüsü eklenmektedir.<br />
    <strong>c)</strong> \(f(t) = s(t) + n(t)\) toplam sürecinin olasılık yoğunluk fonksiyonu \(p_f(x)\)’i çiziniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <span class="step-counter">Adım 1 / 6</span>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Düzgün PDF p_s(x), ortalama m_s = 1 ve güç L_s = 7/3">
      <p>Sinyal \([x_{\min}, x_{\max}] = [-1,\; 3]\) aralığında düzgün dağılımlıdır:</p>
      <ul>
        <li><strong>Aralık genişliği:</strong> \(\Delta_s = 3 - (-1) = 4\).</li>
        <li><strong>Orta nokta (merkez):</strong> \(x_0 = \frac{-1 + 3}{2} = 1\).</li>
        <li><strong>Sabit yükseklik (alan = 1 için):</strong> \(h_s = \frac{1}{\Delta_s} = \frac{1}{4}\).</li>
      </ul>
      <p>Dikdörtgen fonksiyonu \(\operatorname{rect}\!\left(\frac{x - x_0}{\Delta_s}\right)\) ile PDF:</p>
      \[ \boxed{p_s(x) = \frac{1}{4}\operatorname{rect}\!\left(\frac{x - 1}{4}\right)} \]
      <p>Şimdi \(m_s\) ve \(L_s\)’yi doğrudan integralle satır satır hesaplayalım:</p>
      \[
      \begin{aligned}
      m_s &= \int_{-1}^{3} x\cdot\frac{1}{4}\,\mathrm{d}x = \frac{1}{4}\left[\frac{x^2}{2}\right]_{-1}^{3} = \frac{1}{8}\big(3^2 - (-1)^2\big) = \frac{9 - 1}{8} = \boxed{1} \\
      L_s &= \int_{-1}^{3} x^2\cdot\frac{1}{4}\,\mathrm{d}x = \frac{1}{4}\left[\frac{x^3}{3}\right]_{-1}^{3} = \frac{1}{12}\big(3^3 - (-1)^3\big) = \frac{27 - (-1)}{12} = \frac{28}{12} = \boxed{\frac{7}{3}}
      \end{aligned}
      \]
      <p><em>Steiner Kısayol Kontrolü:</em> Genişliği \(\Delta_s = 4\) olan her düzgün dağılımın varyansı \(\sigma_s^2 = \frac{\Delta_s^2}{12} = \frac{16}{12} = \frac{4}{3}\)’tür. Dolayısıyla \(L_s = \sigma_s^2 + m_s^2 = \frac{4}{3} + 1^2 = \frac{7}{3}\) ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece hazır formül yazmak yerine \(m_s\) ve \(L_s\)’yi açık integralle türettik; \(\frac{4^2}{12} + 1^2 = \frac{7}{3}\) kısayolunun nereden geldiğini doğrudan kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a devam): μ_ss(0) = σ_s² eşitliğiyle b = 4/3 katsayısını bul">
      <p>Oto-kovaryans fonksiyonu \(\mu_{ss}(\tau) = \varphi_{ss}(\tau) - m_s^2\)’nin \(\tau = 0\) anındaki değeri tam olarak varyanstır (\(\mu_{ss}(0) = L_s - m_s^2 = \sigma_s^2\)). İki ifadeyi eşitleyelim:</p>
      <ul>
        <li>Momentlerden: \(\sigma_s^2 = L_s - m_s^2 = \frac{7}{3} - 1^2 = \frac{7 - 3}{3} = \frac{4}{3}\).</li>
        <li>Verilen kovaryanstan (\(\operatorname{si}(u) = \frac{\sin u}{u}\) için \(\operatorname{si}(0) = 1\)): \(\mu_{ss}(0) = b\cdot\operatorname{si}(2\pi\cdot 0) = b\cdot 1 = b\).</li>
      </ul>
      \[ b = \sigma_s^2 = \boxed{\frac{4}{3}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Soruda verilen \(\mu_{ss}(\tau)\)’nun <strong>AKF değil oto-kovaryans</strong> olduğuna dikkat ettik! Eğer yanlışlıkla \(\mu_{ss}(0) = L_s = \frac{7}{3}\) deseydik \(m_s^2 = 1\)’i çıkarmayı unutmuş ve hata yapmış olurduk!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): AKF φ_ss(τ)’yu kur ve Fourier dönüşümüyle LDS Φ_ss(f)’yi hesapla">
      <p>Önce oto-kovaryansa \(m_s^2 = 1\) ekleyerek tam AKF’yi oluşturalım:</p>
      \[ \varphi_{ss}(\tau) = \mu_{ss}(\tau) + m_s^2 = \frac{4}{3}\operatorname{si}(2\pi\tau) + 1 \]
      <p>Şimdi \(\Phi_{ss}(f) = \mathcal{F}\{\varphi_{ss}(\tau)\}\) dönüşümünü alalım. \(\operatorname{si}(2\pi\tau)\)’daki \(2\) çarpanında hata yapmamak için \(\operatorname{rect}\!\left(\frac{f}{2}\right)\)’nin (desteği \([-1, +1]\)) ters Fourier dönüşümünü sıfırdan hesaplayalım:</p>
      \[
      \mathcal{F}^{-1}\!\left\{\operatorname{rect}\!\left(\frac{f}{2}\right)\right\} = \int_{-1}^{1} 1\cdot e^{+j2\pi f\tau}\,\mathrm{d}f = \left[\frac{e^{j2\pi f\tau}}{j2\pi\tau}\right]_{-1}^{1} = \frac{e^{j2\pi\tau} - e^{-j2\pi\tau}}{j2\pi\tau} = \frac{2j\sin(2\pi\tau)}{j2\pi\tau} = 2\cdot\frac{\sin(2\pi\tau)}{2\pi\tau} = 2\operatorname{si}(2\pi\tau)
      \]
      <p>İki tarafı \(2\)’ye bölersek kesin Fourier çiftimiz:</p>
      \[ \operatorname{si}(2\pi\tau) \;\fcorr\; \frac{1}{2}\operatorname{rect}\!\left(\frac{f}{2}\right) \]
      <p>Şimdi \(\varphi_{ss}(\tau)\)’daki iki terimi dönüştürelim (sabit \(1 \fcorr \delta(f)\)):</p>
      \[ \Phi_{ss}(f) = \frac{4}{3}\cdot\frac{1}{2}\operatorname{rect}\!\left(\frac{f}{2}\right) + 1\cdot\delta(f) = \boxed{\frac{2}{3}\operatorname{rect}\!\left(\frac{f}{2}\right) + \delta(f)} \]
      <p><em>Anında Alan Kontrolü:</em> \(\int_{-\infty}^{\infty} \Phi_{ss}(f)\,\mathrm{d}f = \left(\frac{2}{3}\cdot 2\right) + 1 = \frac{4}{3} + 1 = \frac{7}{3} = L_s\) ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{si}(2\pi\tau)\) ile \(\operatorname{si}(\pi\tau)\) arasındaki kritik \(2\) faktörünü doğrudan integralle kanıtladık ve DC bileşeni \(m_s^2 = 1\)’in frekans alanında \(\delta(f)\) iğnesi ürettiğini doğruladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c — 1. Parça): Gürültü LDS’sinden n(t)’nin düzgün PDF’sini p_n(x) çıkar">
      <p>Gürültünün güç spektrumu \(\Phi_{nn}(f) = \frac{3}{4}\operatorname{rect}\!\left(\frac{f}{4}\right)\) verilmiş (\([-2, +2]\) aralığında yükseklik \(\frac{3}{4}\), genişlik \(4\)).</p>
      <ol>
        <li><strong>Ortalama \(m_n\):</strong> \(\Phi_{nn}(f)\) içinde \(f = 0\)’da herhangi bir \(m_n^2\,\delta(f)\) Dirac dürtüsü <strong>yoktur</strong> (fonksiyon her yerde sonludur) \(\implies m_n^2 = 0 \implies \boxed{m_n = 0}\)!</li>
        <li><strong>Toplam güç \(L_n\) (= varyans \(\sigma_n^2\)):</strong> LDS altındaki toplam alan:
          \[ L_n = \sigma_n^2 = \int_{-\infty}^{\infty} \Phi_{nn}(f)\,\mathrm{d}f = \int_{-2}^{2} \frac{3}{4}\,\mathrm{d}f = \frac{3}{4}\cdot 4 = \boxed{3} \]</li>
        <li><strong>Düzgün PDF’nin genişliği \(w_n\):</strong> \(n(t)\) sıfır ortalamalı düzgün dağılımlı olduğundan \(p_n(x) = \frac{1}{w_n}\operatorname{rect}\!\left(\frac{x}{w_n}\right)\) biçimindedir (resmi çözümde genişliğe tekrar \(b\) harfi verilmiş; (a)’daki \(b = \frac{4}{3}\) ile karışmaması için burada \(w_n\) diyoruz). Düzgün dağılım varyans formülü:
          \[ \sigma_n^2 = \frac{w_n^2}{12} = 3 \;\Longrightarrow\; w_n^2 = 36 \;\Longrightarrow\; w_n = 6 \quad (w_n &gt; 0) \]</li>
      </ol>
      <p>Dolayısıyla gürültünün PDF’si \([-3,\; +3]\) aralığında sabit \(\frac{1}{6}\) değerini alır:</p>
      \[ \boxed{p_n(x) = \frac{1}{6}\operatorname{rect}\!\left(\frac{x}{6}\right)} \quad (\text{destek } [-3,\; +3]) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Gürültü için sadece spektrum \(\Phi_{nn}(f)\) verilmişti; Dirac olmaması sayesinde \(m_n = 0\)’ı, integral alanı sayesinde \(L_n = \sigma_n^2 = 3\)’ü, varyans formülüyle de genişlik \(w_n = 6\)’yı adım adım ortaya çıkardık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (c — 2. Parça): Bağımsız toplam konvolüsyonu [−1, 3] * [−3, 3] için KESİN cebirsel örtüşme hesabı">
      <p>\(s(t)\) ve \(n(t)\) istatistiksel olarak bağımsız olduğundan, \(f(t) = s(t) + n(t)\) toplamının PDF’si iki PDF’nin konvolüsyonudur (Skript Kapitel 7.4):</p>
      \[ p_f(x) = (p_s * p_n)(x) = \int_{-\infty}^{\infty} p_s(\xi)\,p_n(x - \xi)\,\mathrm{d}\xi \]
      <p>İntegrandın sıfırdan farklı olması için şu iki eşitsizlik <strong>aynı anda</strong> sağlanmalıdır:</p>
      <ul>
        <li>\(p_s(\xi) = \frac{1}{4} \neq 0 \;\Longleftrightarrow\; -1 \le \xi \le 3\).</li>
        <li>\(p_n(x - \xi) = \frac{1}{6} \neq 0 \;\Longleftrightarrow\; -3 \le x - \xi \le 3 \;\Longleftrightarrow\; x - 3 \le \xi \le x + 3\).</li>
      </ul>
      <p>Örtüşme aralığı \(\big[\max(-1,\, x - 3),\; \min(3,\, x + 3)\big]\) olup, \(p_f(x) = \frac{1}{4}\cdot\frac{1}{6}\cdot(\text{örtüşme uzunluğu}) = \frac{1}{24}\cdot L(x)\)’tir! Şimdi 5 bölgeyi tek tek açalım:</p>
      <ol>
        <li><strong>Sol dış bölge (\(x + 3 \le -1 \iff x \le -4\)):</strong> Örtüşme yok \(\implies p_f(x) = 0\).</li>
        <li><strong>Yükselen sol yamaç (\(-4 \le x \le 0\)):</strong> Burada \(x - 3 \le -3 &lt; -1\) ve \(x + 3 \le 3\), dolayısıyla örtüşme \([-1,\; x + 3]\)’tür:
          \[ L(x) = (x + 3) - (-1) = x + 4 \;\Longrightarrow\; p_f(x) = \frac{x + 4}{24} \]
          Uç noktalar: \(p_f(-4) = 0\); \(\;p_f(0) = \frac{4}{24} = \frac{1}{6}\)!</li>
        <li><strong>Üst düzlük / plato (\(0 \le x \le 2\)):</strong> Kısa dikdörtgen \([-1, 3]\), uzun dikdörtgen \([x - 3,\; x + 3]\) içine tam sığar (\(-1 \ge x - 3 \iff x \le 2\) VE \(3 \le x + 3 \iff x \ge 0\)):
          \[ L(x) = 3 - (-1) = 4 \;\Longrightarrow\; p_f(x) = \frac{4}{24} = \boxed{\frac{1}{6}} \qquad \text{aralık: } \boxed{0 \le x \le 2} \]</li>
        <li><strong>İnen sağ yamaç (\(2 \le x \le 6\)):</strong> Burada \(x - 3 \ge -1\) ve \(x + 3 \ge 5 &gt; 3\), dolayısıyla örtüşme \([x - 3,\; 3]\)’tür:
          \[ L(x) = 3 - (x - 3) = 6 - x \;\Longrightarrow\; p_f(x) = \frac{6 - x}{24} \]
          Uç noktalar: \(p_f(2) = \frac{4}{24} = \frac{1}{6}\); \(\;p_f(6) = 0\)!</li>
        <li><strong>Sağ dış bölge (\(x - 3 \ge 3 \iff x \ge 6\)):</strong> Örtüşme yok \(\implies p_f(x) = 0\).</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yalnızca "yamuk olur" demekle yetinmeyip, \([-1, 3] * [-3, 3]\) konvolüsyonunun alt desteğinin <strong>\([-4,\; 6]\)</strong>, üst düzlüğünün kesinlikle <strong>\([0,\; 2]\)</strong> (genişlik \(2\), merkez \(x = 1\)) ve yüksekliğinin <strong>\(\frac{1}{6}\)</strong> olduğunu açık eşitsizliklerle ispatladık!</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 (c Sonuç + 3’lü Doğrulama): Yamuğun alan, ortalama ve varyans kontrolü">
      <p>Elde ettiğimiz parçalı yamuk PDF:</p>
      \[
      \boxed{
      p_f(x) = \begin{cases}
      0, & x &lt; -4 \\
      \dfrac{x + 4}{24}, & -4 \le x \le 0 \\
      \dfrac{1}{6}, & 0 \le x \le 2 \\
      \dfrac{6 - x}{24}, & 2 \le x \le 6 \\
      0, & x &gt; 6
      \end{cases}}
      \]
      <ul>
        <li><strong>Alan Kontrolü:</strong> Alt taban \(6 - (-4) = 10\), üst taban \(2 - 0 = 2\), yükseklik \(\frac{1}{6} \implies \text{Alan} = \frac{10 + 2}{2}\cdot\frac{1}{6} = 6\cdot\frac{1}{6} = 1\) ✓!</li>
        <li><strong>Simetri / Ortalama Kontrolü:</strong> \(m_f = m_s + m_n = 1 + 0 = 1\). Gerçekten hem \([-4, 6]\)’nın (\(\frac{-4+6}{2}=1\)) hem de üst düzlük \([0, 2]\)’nin (\(\frac{0+2}{2}=1\)) tam orta noktası \(x = 1\)’dir ✓!</li>
        <li><strong>Varyans Kontrolü:</strong> \(\sigma_f^2 = \sigma_s^2 + \sigma_n^2 = \frac{4}{3} + 3 = \frac{13}{3} \approx 4{,}333\) (parçalı integral \(\int_{-4}^{6}(x-1)^2 p_f(x)\,\mathrm{d}x = \frac{13}{3}\) ile sayısal doğrulandı ✓!).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yamuğun köşe koordinatlarını 3 bağımsız olasılık teoremiyle (toplam alan \(=1\), ortalama toplamı \(=1\), varyans toplamı \(=13/3\)) doğrulayarak çizim hatasını imkânsız hâle getirdik.</div>
    </div>
  </div>

  <!-- SVG 3: Aufgabe 6.5 Uniform * Uniform = Trapezoid -->
  <div class="diagram-box">
    <svg id="k67-svg-6-5" viewBox="0 0 820 338" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 6.5c İki düzgün PDF’nin konvolüsyonu ile oluşan yamuk p_f(x)">
      <defs>
        <marker id="k67-65-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <!-- TOP LEFT: p_s(x) on [-1, 3], height 1/4 -->
      <rect x="10" y="10" width="365" height="114" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="192" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">p_s(x) = ¼ rect((x−1)/4)  •  Destek [−1, 3]</text>
      <!-- origin x=145, scale 35px/u => -1=110, 0=145, 1=180, 3=250; baseY=98, h=1/4 -> y=52 -->
      <rect x="110" y="52" width="140" height="46" fill="var(--rwth-blue)" fill-opacity="0.20" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <line x1="36" y1="98" x2="355" y2="98" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-65-arr-muted)" />
      <line x1="145" y1="106" x2="145" y2="38" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k67-65-arr-muted)" />
      <text x="139" y="50" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1/4</text>
      <text x="110" y="114" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="145" y="114" text-anchor="middle" font-size="10.5" fill="var(--text)">0</text>
      <text x="180" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">1</text>
      <text x="250" y="114" text-anchor="middle" font-size="10.5" fill="var(--text)">3</text>

      <!-- CONVOLUTION SYMBOL -->
      <circle cx="410" cy="67" r="18" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="410" y="75" text-anchor="middle" font-size="22" font-weight="900" fill="var(--accent-amber)">*</text>

      <!-- TOP RIGHT: p_n(x) on [-3, 3], height 1/6 -->
      <rect x="445" y="10" width="365" height="114" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="627" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">p_n(x) = ⅙ rect(x/6)  •  Destek [−3, 3]</text>
      <!-- origin x=627, scale 35px/u => -3=522, 0=627, +3=732; baseY=98, h=1/6 -> y=67 -->
      <rect x="522" y="67" width="210" height="31" fill="var(--accent-cyan)" fill-opacity="0.22" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <line x1="468" y1="98" x2="792" y2="98" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-65-arr-muted)" />
      <line x1="627" y1="106" x2="627" y2="38" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k67-65-arr-muted)" />
      <text x="621" y="62" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">1/6</text>
      <text x="522" y="114" text-anchor="middle" font-size="10.5" fill="var(--text)">−3</text>
      <text x="627" y="114" text-anchor="middle" font-size="10.5" fill="var(--text)">0</text>
      <text x="732" y="114" text-anchor="middle" font-size="10.5" fill="var(--text)">+3</text>

      <!-- BOTTOM FULL PANEL: Trapezoid p_f(x) = p_s * p_n -->
      <!-- x scale: origin (x=0) at 340, 56px per unit => -4=116, 0=340, 1=396, 2=452, 6=676; baseY=292, height 1/6 -> y=184 -->
      <rect x="10" y="138" width="800" height="190" rx="12" fill="var(--surface-alt)" stroke="var(--accent-amber)" stroke-width="1.8" />
      <text x="410" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-amber)">Sonuç Yamuğu: p_f(x) = (p_s * p_n)(x)  •  Destek [−4, 6]  •  Üst Düzlük [0, 2]  •  Yükseklik 1/6</text>
      <!-- Plateau highlight band [0, 2] -->
      <rect x="340" y="184" width="112" height="108" fill="var(--accent-green)" fill-opacity="0.12" />
      <!-- Trapezoid polygon -->
      <polygon points="116,292 340,184 452,184 676,292" fill="var(--accent-amber)" fill-opacity="0.24" stroke="var(--accent-amber)" stroke-width="3" />
      <!-- Axes -->
      <line x1="48" y1="292" x2="774" y2="292" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#k67-65-arr-muted)" />
      <line x1="340" y1="306" x2="340" y2="168" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#k67-65-arr-muted)" />
      <!-- Symmetry axis x=1 -->
      <line x1="396" y1="176" x2="396" y2="296" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-dasharray="4,3" />
      <!-- Vertical dashed guide at x=2 -->
      <line x1="452" y1="184" x2="452" y2="296" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="3,3" />
      <!-- Corner dots -->
      <circle cx="116" cy="292" r="3.6" fill="var(--accent-amber)" />
      <circle cx="340" cy="184" r="4.2" fill="var(--accent-green)" />
      <circle cx="452" cy="184" r="4.2" fill="var(--accent-green)" />
      <circle cx="676" cy="292" r="3.6" fill="var(--accent-amber)" />
      <!-- Labels -->
      <text x="331" y="188" text-anchor="end" font-size="12" font-weight="800" fill="var(--accent-amber)">1/6</text>
      <text x="396" y="175" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">Üst Düzlük [0, 2]</text>
      <text x="220" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">(x + 4)/24</text>
      <text x="572" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">(6 − x)/24</text>
      <!-- X ticks -->
      <text x="116" y="310" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">−4</text>
      <text x="340" y="310" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">0</text>
      <text x="396" y="310" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">1 (m_f)</text>
      <text x="452" y="310" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">2</text>
      <text x="676" y="310" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">6</text>
      <text x="770" y="310" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text-muted)">x</text>
    </svg>
    <div class="diagram-caption">Şekil 6.5: \([-1, 3]\) ve \([-3, 3]\) üzerindeki iki düzgün PDF’nin konvolüsyonu olan yamuk \(p_f(x)\) — alt taban \([-4, 6]\), üst düzlük kesinlikle \([0, 2]\), simetri ekseni \(m_f = 1\), yükseklik \(\frac{1}{6}\).</div>
  </div>

  <div class="trap-box">
    <div class="trap-title">🔍 Resmi PDF (S. 55) Grafiğini Okuma Uyarısı — Üst Düzlük [1, 2] Değil, [0, 2]’dir!</div>
    <p>Resmi çözüm kitapçığındaki (S. 55) küçük çizimde dikey \(p_f(x)\) ekseni tam \(x = 0\)’dan geçer ve yamuğun sol üst köşesi <strong>tam dikey eksenin üzerinde (\(x = 0\))</strong> oturur; ancak orijine ayrıca <code>0</code> rakamı basılmayıp yalnızca <code>−4, 1, 2, 6</code> yazılmıştır! Buradaki <code>1</code> işareti üst düzlüğün başlangıcı değil, yamuğun <strong>simetri merkezi \(m_f = 1\)</strong>’dir. Yukarıdaki cebirsel örtüşme ispatı (\([-1,3] * [-3,3]\)) ve alan hesabı \(\frac{10 + 2}{2}\cdot\frac{1}{6} = 1\) (eğer üst düzlük \([1, 2]\) olsaydı alan \(\frac{10+1}{2}\cdot\frac{1}{6} = \frac{11}{12} \neq 1\) olurdu!) üst düzlüğün kesinlikle <strong>\([0, 2]\)</strong> olduğunu kanıtlar!</p>
  </div>
</article>

<!-- ==================== AUFGABE 6.6 ==================== -->
<article class="aufgabe-card" id="k6-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 6.6 — İkili NRZ Darbe Sinyali: Gerçekleşme, Basamaklı CDF, Dirac-İğneli PDF ve Yanlı (0,9 / 0,1) Durum</div>
    <span class="page-ref">Kitap S. 18–19 (PDF s. 24–25) • Çözüm S. 55 (PDF s. 61)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Eine binäre Folge \(a_n \in \{0, 1\}\) soll übertragen werden. Als Übertragungssignal wird \({}^k s(t) = \sum_{n=-\infty}^{\infty} a_n\,s_1(t - nT)\) mit \(s_1(t) = \operatorname{rect}\!\left(\frac{t - T/2}{T}\right)\) gewählt. Der Prozess \(s(t)\) ist ergodisch. Zunächst sei \(\operatorname{Prob}\{a_n = 0\} = \operatorname{Prob}\{a_n = 1\} = \frac{1}{2}\).</em><br />
    <strong>a)</strong> <em>Skizzieren Sie eine Realisierung \({}^k s(t)\).</em><br />
    <strong>b)</strong> <em>Bestimmen Sie die Verteilungsfunktion \(P_s(x)\) sowie die Verteilungsdichtefunktion \(p_s(x)\).</em><br />
    <strong>c)</strong> <em>Bestimmen Sie Mittelwert \(m_s\) und Varianz \(\sigma_s^2\).</em><br />
    <em>Nun tritt der Fall ein, dass \(\operatorname{Prob}\{a_n = 0\} = 0{,}9\) und \(\operatorname{Prob}\{a_n = 1\} = 0{,}1\).</em><br />
    <strong>d)</strong> <em>Skizzieren Sie \(p_s(x)\) für diesen Fall und geben Sie \(m_s\) und \(\sigma_s^2\) an.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> İkili bir \(a_n \in \{0, 1\}\) bit dizisi, \(s_1(t) = \operatorname{rect}\!\left(\frac{t - T/2}{T}\right)\) temel darbesiyle \({}^k s(t) = \sum_{n=-\infty}^{\infty} a_n s_1(t - nT)\) şeklinde iletilmektedir. Süreç <strong>ergodiktir</strong> (<span class="de-term" data-tr="Ergodik süreç — tek bir sonsuz uzunluktaki gerçekleşmenin zaman ortalaması, tüm topluluğun istatistiksel ortalamasına eşittir">ergodisch</span>). Başlangıçta bitler eşit olasılıklıdır: \(\operatorname{Prob}\{a_n = 0\} = \operatorname{Prob}\{a_n = 1\} = \frac{1}{2}\).<br />
    <strong>a)</strong> Örnek bir \({}^k s(t)\) gerçekleşmesini çiziniz.<br />
    <strong>b)</strong> \(P_s(x)\) (CDF) ve \(p_s(x)\) (PDF) fonksiyonlarını belirleyiniz.<br />
    <strong>c)</strong> Ortalama \(m_s\) ve varyans \(\sigma_s^2\) (ve standart sapma \(\sigma_s\)) değerlerini bulunuz.<br />
    <strong>d)</strong> \(\operatorname{Prob}\{a_n = 0\} = 0{,}9\) ve \(\operatorname{Prob}\{a_n = 1\} = 0{,}1\) olduğu durumda \(p_s(x)\)’i çizip \(m_s\) ve \(\sigma_s^2\)’yi hesaplayınız.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Ayrık Değerler Alan Bir Sinyalin PDF’si Neden Dirac İğnelerinden Oluşur?</div>
    <p>Şimdiye kadar 6.4 ve 6.5’te sinyal sürekli bir aralıktaki her gerçel değeri alabiliyordu. Burada ise <strong>NRZ</strong> (<em>Non-Return-to-Zero</em> — Sıfıra Dönmeyen İkili Kodlama) sinyali herhangi bir \(t\) anında <strong>yalnızca \(0\) veya \(1\)</strong> değerini alabilir — örneğin \(0{,}37\) değerini <em>asla</em> almaz! Dolayısıyla kümülatif olasılık \(P_s(x) = \operatorname{Prob}\{s \le x\}\), \(x = 0\)’da aniden \(0{,}5\) yukarı zıplar, \(0 \le x &lt; 1\) arasında tamamen yatay kalır ve \(x = 1\)’de aniden \(1\)’e zıplar! Birim basamağın (\(\varepsilon\)) türevi Dirac darbesi (\(\delta\)) olduğu için, bu basamaklı CDF’nin türevi olan \(p_s(x)\) tam \(x = 0\) ve \(x = 1\) noktalarına oturmuş iki <strong>Dirac iğnesi</strong> olur!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <span class="step-counter">Adım 1 / 4</span>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Temel darbe s₁(t) ve örnek NRZ gerçekleşmesi ᵏs(t)">
      <p>Temel darbe \(s_1(t) = \operatorname{rect}\!\left(\frac{t - T/2}{T}\right)\) yalnızca \(0 \le t \le T\) aralığında \(1\), diğer her yerde \(0\)’dır. Kaydırılmış darbe \(s_1(t - nT)\) ise tam \(n\)-inci bit yuvasında \([nT,\; (n+1)T]\) yüksekliği \(1\) olur. Dolayısıyla \(n\)-inci bit yuvasında sinyal:</p>
      <ul>
        <li>\(a_n = 1\) ise \(T\) süresi boyunca sabit \(1\) seviyesinde kalır,</li>
        <li>\(a_n = 0\) ise \(T\) süresi boyunca sabit \(0\) seviyesinde kalır.</li>
      </ul>
      <p>Örneğin resmi çözümdeki (S. 55) gibi bit dizisini \(\dots, a_{-4}=1, a_{-3}=0, a_{-2}=1, a_{-1}=0, a_0=1, a_1=0, a_2=1, a_3=1, \dots\) seçersek, aşağıda Şekil 6.6(a)’da gösterilen dikdörtgen bit dalga formunu elde ederiz.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her \(s_1(t - nT)\) darbesinin komşusuyla örtüşmeden tam \([nT, (n+1)T]\) penceresini doldurduğunu gösterdik; bu yüzden sinyal her an yalnızca \(\{0, 1\}\) kümesinden bir değer alır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): Eşit olasılıklar (0,5 / 0,5) için basamaklı CDF P_s(x) ve Dirac PDF p_s(x)">
      <p>Herhangi bir \(t\) anında \(\operatorname{Prob}\{s(t) = 0\} = \frac{1}{2}\) ve \(\operatorname{Prob}\{s(t) = 1\} = \frac{1}{2}\)’dir. Kümülatif dağılım fonksiyonu \(P_s(x) = \operatorname{Prob}\{s(t) \le x\}\)’i üç bölgede yazalım:</p>
      <ul>
        <li>\(x &lt; 0\): Ne \(0\) ne \(1\) bu değerin altındadır \(\implies P_s(x) = 0\).</li>
        <li>\(0 \le x &lt; 1\): Yalnızca \(s = 0\) olayı \(s \le x\) şartını sağlar \(\implies P_s(x) = \frac{1}{2}\).</li>
        <li>\(x \ge 1\): Hem \(s = 0\) hem \(s = 1\) olayı \(s \le x\) şartını sağlar \(\implies P_s(x) = \frac{1}{2} + \frac{1}{2} = 1\).</li>
      </ul>
      <p>Birim basamak \(\varepsilon(x)\) ile kapalı yazım ve türevini alarak PDF (\(\frac{\mathrm{d}}{\mathrm{d}x}\varepsilon(x - x_0) = \delta(x - x_0)\)):</p>
      \[
      \boxed{P_s(x) = \frac{1}{2}\varepsilon(x) + \frac{1}{2}\varepsilon(x - 1)} \qquad \xrightarrow{\;\frac{\mathrm{d}}{\mathrm{d}x}\;} \qquad \boxed{p_s(x) = \frac{1}{2}\delta(x) + \frac{1}{2}\delta(x - 1)}
      \]
      <p><em>Normalizasyon kontrolü:</em> \(\int_{-\infty}^{\infty} p_s(x)\,\mathrm{d}x = \frac{1}{2}\cdot 1 + \frac{1}{2}\cdot 1 = 1\) ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ayrık dağılımlarda her sıçrama noktası \(x_i\) için \(P_s(x)\)’e \(P_i\,\varepsilon(x - x_i)\) eklenir; türev alındığında her basamak tam ağırlığı \(P_i\) olan bir \(P_i\,\delta(x - x_i)\) Dirac darbesine dönüşür.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c): Dirac süzme özelliğiyle m_s = 1/2, L_s = 1/2, σ_s² = 1/4 ve σ_s = 1/2">
      <p>Dirac’ın süzme özelliğini (<span class="de-term" data-tr="Süzme özelliği — bir fonksiyonu δ(x−x₀) ile çarpıp integre etmek fonksiyonun x₀ noktasındaki değerini verir">Ausblendeigenschaft</span>: \(\int_{-\infty}^{\infty} g(x)\,\delta(x - x_0)\,\mathrm{d}x = g(x_0)\)) sırasıyla \(g(x) = x\) ve \(g(x) = x^2\) için uygulayalım:</p>
      \[
      \begin{aligned}
      m_s &= \mathcal{E}\{s(t)\} = \int_{-\infty}^{\infty} x\left[\frac{1}{2}\delta(x) + \frac{1}{2}\delta(x - 1)\right]\mathrm{d}x = 0\cdot\frac{1}{2} + 1\cdot\frac{1}{2} = \boxed{\frac{1}{2}} \\
      L_s &= \mathcal{E}\{s^2(t)\} = \int_{-\infty}^{\infty} x^2\left[\frac{1}{2}\delta(x) + \frac{1}{2}\delta(x - 1)\right]\mathrm{d}x = 0^2\cdot\frac{1}{2} + 1^2\cdot\frac{1}{2} = \boxed{\frac{1}{2}}
      \end{aligned}
      \]
      <p>Varyans (\(\sigma_s^2 = L_s - m_s^2\)) ve standart sapma (\(\sigma_s = \sqrt{\sigma_s^2}\)):</p>
      \[
      \sigma_s^2 = \frac{1}{2} - \left(\frac{1}{2}\right)^2 = \frac{1}{2} - \frac{1}{4} = \boxed{\frac{1}{4} = 0{,}25}, \qquad \sigma_s = \sqrt{\frac{1}{4}} = \boxed{\frac{1}{2} = 0{,}5}
      \]
      <p><em>Güzel Fiziksel Yorum:</em> Sinyalin alabildiği her iki değer de (\(0\) ve \(1\)) ortalama \(m_s = 0{,}5\)’ten tam \(0{,}5\) uzaklıktadır — bu yüzden ortalamadan ortalama uzaklık olan standart sapma da tam \(\sigma_s = 0{,}5\) çıkar!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İkili \(\{0, 1\}\) sinyallerinde \(0^2 = 0\) ve \(1^2 = 1\) olduğu için \(L_s = m_s\) eşitliği her zaman tutar; bu da varyansı \(\sigma_s^2 = m_s - m_s^2 = m_s(1 - m_s)\) (Bernoulli formülü!) yapar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (d): Yanlı olasılıklar (0,9 / 0,1) için PDF, m_s = 0,1, σ_s² = 0,09 ve σ_s = 0,3">
      <p>Şimdi \(\operatorname{Prob}\{a_n = 0\} = 0{,}9\) ve \(\operatorname{Prob}\{a_n = 1\} = 0{,}1\) koyalım. Dirac ağırlıkları doğrudan bu yeni olasılıklar olur:</p>
      \[ \boxed{p_s(x) = 0{,}9\,\delta(x) + 0{,}1\,\delta(x - 1)} \]
      <p>Momentleri aynı süzme özelliğiyle hesaplayalım:</p>
      \[
      \begin{aligned}
      m_s &= 0\cdot 0{,}9 + 1\cdot 0{,}1 = \boxed{0{,}1} \\
      L_s &= 0^2\cdot 0{,}9 + 1^2\cdot 0{,}1 = \boxed{0{,}1} \\
      \sigma_s^2 &= L_s - m_s^2 = 0{,}1 - (0{,}1)^2 = 0{,}1 - 0{,}01 = \boxed{0{,}09} \\
      \sigma_s &= \sqrt{0{,}09} = \boxed{0{,}3}
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Olasılıklar dengesizleşince (\(0{,}9\)’a \(0{,}1\)) sinyalin çoğu zaman \(0\)’da kaldığını, dolayısıyla rastgelelik/dalgalanma ölçüsü olan varyansın \(0{,}25\)’ten \(0{,}09\)’a keskin biçimde düştüğünü gösterdik!</div>
    </div>
  </div>

  <!-- SVG 4: Aufgabe 6.6 NRZ waveform, CDF, Equal PDF, Biased PDF -->
  <div class="diagram-box">
    <svg id="k67-svg-6-6" viewBox="0 0 820 356" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 6.6 NRZ gerçekleşme, basamaklı CDF, eşit ve yanlı Dirac PDF grafikleri">
      <defs>
        <marker id="k67-66-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="k67-66-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k67-66-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)" />
        </marker>
      </defs>

      <!-- TOP-LEFT: (a) NRZ Realization k_s(t) -->
      <rect x="10" y="10" width="390" height="162" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="205" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">a) Örnek NRZ Gerçekleşmesi ᵏs(t)</text>
      <!-- origin t/T=0 at x=205, 42px per T => -4=37,-3=79,-2=121,-1=163,0=205,1=247,2=289,3=331,4=373; baseY=136, y=1 -> 74 -->
      <line x1="28" y1="136" x2="386" y2="136" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-66-arr-muted)" />
      <line x1="205" y1="146" x2="205" y2="44" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-66-arr-muted)" />
      <!-- Waveform matching PDF p.55: [-4,-3]=1, [-3,-2]=0, [-2,-1]=1, [-1,0]=0, [0,1]=1, [1,2]=0, [2,4]=1 -->
      <polyline points="37,74 79,74 79,136 121,136 121,74 163,74 163,136 205,136 205,74 247,74 247,136 289,136 289,74 368,74 368,136" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <text x="197" y="78" text-anchor="end" font-size="11" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="79" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">−3</text>
      <text x="121" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">−2</text>
      <text x="163" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1</text>
      <text x="205" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="247" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="289" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="331" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="382" y="153" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text-muted)">t/T</text>

      <!-- TOP-RIGHT: (b1) Staircase CDF P_s(x) -->
      <rect x="420" y="10" width="390" height="162" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="615" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">b) Basamaklı CDF: P_s(x) = ½ε(x) + ½ε(x−1)</text>
      <!-- x=0 at 565, scale 85px/unit => -1=480, 0=565, 1=650, 2=735; baseY=136, y=0.5 -> 96, y=1 -> 56 -->
      <line x1="448" y1="136" x2="786" y2="136" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-66-arr-muted)" />
      <line x1="565" y1="146" x2="565" y2="42" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-66-arr-muted)" />
      <line x1="460" y1="56" x2="565" y2="56" stroke="var(--border)" stroke-dasharray="3,3" />
      <polyline points="462,136 565,136 565,96 650,96 650,56 765,56" fill="none" stroke="var(--accent-purple)" stroke-width="2.8" />
      <text x="556" y="60" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-purple)">1,0</text>
      <text x="556" y="100" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-purple)">0,5</text>
      <text x="480" y="153" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="565" y="153" text-anchor="middle" font-size="10.5" fill="var(--text)">0</text>
      <text x="650" y="153" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="735" y="153" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
      <text x="782" y="153" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text-muted)">x</text>

      <!-- BOTTOM-LEFT: (b2) Equal PDF 0.5δ(x) + 0.5δ(x-1) -->
      <rect x="10" y="186" width="390" height="160" rx="10" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="205" y="206" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">b) Eşit Olasılıklı PDF: p_s(x) = 0,5δ(x) + 0,5δ(x−1)</text>
      <!-- x=0 at 155, scale 85px/u => -1=70, 0=155, 1=240, 2=325; baseY=310, h=1 -> 226, h=0.5 -> 268 -->
      <line x1="38" y1="310" x2="376" y2="310" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-66-arr-muted)" />
      <line x1="155" y1="320" x2="155" y2="216" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-66-arr-muted)" />
      <line x1="155" y1="310" x2="155" y2="264" stroke="var(--rwth-blue)" stroke-width="3.2" marker-end="url(#k67-66-arr-blue)" />
      <line x1="240" y1="310" x2="240" y2="264" stroke="var(--rwth-blue)" stroke-width="3.2" marker-end="url(#k67-66-arr-blue)" />
      <text x="176" y="264" font-size="11" font-weight="800" fill="var(--rwth-blue)">(0,5)</text>
      <text x="240" y="253" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">(0,5)</text>
      <!-- Mean marker m_s=0.5 at x=197.5 -->
      <line x1="197.5" y1="296" x2="197.5" y2="316" stroke="var(--accent-green)" stroke-width="2" stroke-dasharray="3,2" />
      <text x="197.5" y="338" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">m_s = 0,5 • σ_s² = 0,25</text>
      <text x="70" y="325" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="155" y="325" text-anchor="middle" font-size="10.5" fill="var(--text)">0</text>
      <text x="240" y="325" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="325" y="325" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>

      <!-- BOTTOM-RIGHT: (d) Biased PDF 0.9δ(x) + 0.1δ(x-1) -->
      <rect x="420" y="186" width="390" height="160" rx="10" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.5" />
      <text x="615" y="206" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">d) Yanlı PDF: p_s(x) = 0,9δ(x) + 0,1δ(x−1)</text>
      <!-- x=0 at 565, scale 85px/u => -1=480, 0=565, 1=650, 2=735; baseY=310, 0.9 -> y=234, 0.1 -> y=296 -->
      <line x1="448" y1="310" x2="786" y2="310" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-66-arr-muted)" />
      <line x1="565" y1="320" x2="565" y2="216" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k67-66-arr-muted)" />
      <line x1="565" y1="310" x2="565" y2="236" stroke="var(--accent-red)" stroke-width="3.6" marker-end="url(#k67-66-arr-red)" />
      <line x1="650" y1="310" x2="650" y2="294" stroke="var(--accent-red)" stroke-width="3" marker-end="url(#k67-66-arr-red)" />
      <text x="586" y="242" font-size="11.5" font-weight="800" fill="var(--accent-red)">(0,9)</text>
      <text x="650" y="283" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">(0,1)</text>
      <!-- Mean marker m_s=0.1 at x=573.5 -->
      <line x1="573.5" y1="296" x2="573.5" y2="316" stroke="var(--accent-green)" stroke-width="2" stroke-dasharray="3,2" />
      <text x="635" y="338" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">m_s = 0,1 • σ_s² = 0,09 • σ_s = 0,3</text>
      <text x="480" y="325" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="565" y="325" text-anchor="middle" font-size="10.5" fill="var(--text)">0</text>
      <text x="650" y="325" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="735" y="325" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
    </svg>
    <div class="diagram-caption">Şekil 6.6: İkili NRZ gerçekleşmesi (sol üst), basamaklı CDF (sağ üst), eşit ağırlıklı Dirac PDF (sol alt) ve yanlı \(0{,}9 / 0{,}1\) Dirac PDF (sağ alt).</div>
  </div>
</article>

<!-- ÖZGÜN PRATİK KT-23 -->
<div class="practice-card" id="kt23-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-23 (Soru Tipi KT-23 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">Bağımsız Düzgün Toplam (Yamuk PDF) • 3-Seviyeli Ayrık Süreç</span>
  </div>
  <p><strong>a)</strong> İki istatistiksel bağımsız rastgele süreç: \(s(t)\) aralığı \([0,\; 2]\) üzerinde, \(n(t)\) ise \([-2,\; +2]\) üzerinde düzgün dağılımlıdır. \(f(t) = s(t) + n(t)\) toplam sürecinin yamuk olasılık yoğunluğu \(p_f(x) = (p_s * p_n)(x)\)’in alt desteğini, üst düzlük aralığını, tepe yüksekliğini ve \(\operatorname{Prob}\{0 &lt; f(t) \le 2\}\) olasılığını hesaplayınız.<br />
  <strong>b)</strong> Üç seviyeli ayrık bir süreç, \(x \in \{-1,\; 0,\; +2\}\) genliklerini sırasıyla \(0{,}2\), \(0{,}5\) ve \(0{,}3\) olasılıklarıyla almaktadır. \(p_s(x)\), \(P_s(x)\), \(m_s\), \(L_s\) ve \(\sigma_s^2\) değerlerini bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(p_s(x)\) genişlik \(2\), yükseklik \(\frac{1}{2}\); \(p_n(x)\) genişlik \(4\), yükseklik \(\frac{1}{4}\). Örtüşme aralığı \([\max(0, x-2),\; \min(2, x+2)]\)’yi incele! (b) Her ayrık değer \(x_i\) için PDF’de \(P_i\,\delta(x - x_i)\) terimi yaz.</div>
  <div class="hint-panel" data-hint-panel="2">(a) Üst düzlük, kısa aralık \([0, 2]\)’nin \([x-2, x+2]\) içine tam girdiği aralıktır (\(x - 2 \le 0\) ve \(x + 2 \ge 2\)). Tepe yüksekliği \(= h_s\cdot h_n\cdot\min(w_s, w_n)\). (b) \(m_s = \sum x_i P_i\), \(L_s = \sum x_i^2 P_i\), \(\sigma_s^2 = L_s - m_s^2\).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) Alt destek \([-2,\; 4]\), üst düzlük \([0,\; 2]\), tepe yüksekliği \(\frac{1}{4}\), \(\operatorname{Prob}\{0 &lt; f \le 2\} = 0{,}50\). (b) \(m_s = 0{,}4\), \(L_s = 1{,}4\), \(\sigma_s^2 = 1{,}24\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-23)</summary>
    <div class="sol-body">
      <p><strong>a) Bağımsız Düzgün Toplam \([0, 2] * [-2, 2]\):</strong></p>
      <ul>
        <li>\(p_s(x) = \frac{1}{2}\operatorname{rect}\!\left(\frac{x - 1}{2}\right)\) (destek \([0, 2]\), genişlik \(2\)); \(\;p_n(x) = \frac{1}{4}\operatorname{rect}\!\left(\frac{x}{4}\right)\) (destek \([-2, 2]\), genişlik \(4\)).</li>
        <li><strong>Alt destek:</strong> \([0 + (-2),\; 2 + 2] = \boxed{[-2,\; 4]}\) (uzunluk \(6\)).</li>
        <li><strong>Üst düzlük:</strong> \([0, 2] \subseteq [x - 2,\; x + 2] \iff x - 2 \le 0 \;\land\; x + 2 \ge 2 \iff \boxed{0 \le x \le 2}\) (genişlik \(2\), merkez \(m_f = 1 + 0 = 1\)).</li>
        <li><strong>Tepe yüksekliği:</strong> \(\frac{1}{2}\cdot\frac{1}{4}\cdot 2 = \boxed{\frac{1}{4}}\).</li>
        <li><strong>Alan kontrolü:</strong> \(\frac{6 + 2}{2}\cdot\frac{1}{4} = 4\cdot\frac{1}{4} = 1\) ✓!</li>
        <li><strong>Aralık olasılığı:</strong> \((0,\; 2]\) aralığı tam üst düzlük olduğu için \(p_f(x) = \frac{1}{4}\) sabittir:
          \[ \operatorname{Prob}\{0 &lt; f(t) \le 2\} = \int_{0}^{2} \frac{1}{4}\,\mathrm{d}x = 2\cdot\frac{1}{4} = \boxed{0{,}50} \quad (50\%) \]</li>
      </ul>
      <p><strong>b) 3-Seviyeli Ayrık Süreç:</strong></p>
      \[
      \begin{aligned}
      p_s(x) &= 0{,}2\,\delta(x + 1) + 0{,}5\,\delta(x) + 0{,}3\,\delta(x - 2) \\
      P_s(x) &= 0{,}2\,\varepsilon(x + 1) + 0{,}5\,\varepsilon(x) + 0{,}3\,\varepsilon(x - 2) \\
      m_s &= (-1)(0{,}2) + 0(0{,}5) + 2(0{,}3) = -0{,}2 + 0{,}6 = \boxed{0{,}4} \\
      L_s &= (-1)^2(0{,}2) + 0^2(0{,}5) + 2^2(0{,}3) = 0{,}2 + 1{,}2 = \boxed{1{,}4} \\
      \sigma_s^2 &= L_s - m_s^2 = 1{,}4 - (0{,}4)^2 = 1{,}4 - 0{,}16 = \boxed{1{,}24} \quad (\sigma_s \approx 1{,}114)
      \end{aligned}
      \]
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ KT-24: GAUSS SÜRECİ AKF / LDS, m_s = ±√c & WIENER-LEE YANKI ÇIKIŞI
     Aufgabe 6.7 + Özgün Pratik KT-24
     ========================================================================= -->
<div class="rezept-box" id="kt-24">
  <div class="rezept-title">🧭 SORU TİPİ KT-24 (Aufgabe 6.7) — Çözüm Tarifi (Rezept): Gauss Süreci AKF/LDS Analizi, \(m_s = \pm\sqrt{c}\) &amp; Wiener-Lee Yankı Çıkışı \(\mu_{gg}(\tau)\)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana durağan, gerçel bir <strong>Gauss sürecinin</strong> (<span class="de-term" data-tr="Gauss dağılımlı süreç — her t anındaki genliği normal (çan eğrisi) dağılıma uyan ve istatistiği yalnızca m_s ile φ_ss(τ) tarafından tamamen belirlenen süreç">Gauß-verteilter Prozess</span>) AKF’si (genellikle \(a e^{-\pi\tau^2} + b\delta(\tau) + c\) formunda) verilir; beyaz gürültü koşulu, \(L_s, \sigma_s^2, m_s\), LDS \(\Phi_{ss}(f)\), Gauss PDF \(p_s(x)\) ve bir LTI filtreden geçtikten sonraki çıkış oto-kovaryansı \(\mu_{gg}(\tau)\) sorulur. 4 adımlı şablon:</p>
  <ol>
    <li><strong>Beyaz Gürültü Testi:</strong> \(\varphi_{ss}(\tau) = N_0\delta(\tau)\) (\(N_0 &gt; 0\)) olmalı \(\implies\) Dirac dışındaki tüm terimler (\(a, c\)) sıfırlanır, Dirac katsayısı kesin pozitif (\(b &gt; 0\)) olmalıdır.</li>
    <li><strong>AKF’den 3 Büyüklüğü Oku (\(\pm\) İşaret Tuzağına Dikkat!):</strong> \(L_s = \varphi_{ss}(0)\), \(m_s^2 = \lim_{\tau\to\infty}\varphi_{ss}(\tau) \implies m_s = \pm\sqrt{c}\) (her iki işaret de zorunlu!), \(\sigma_s^2 = L_s - m_s^2\).</li>
    <li><strong>LDS ve Gauss PDF’yi Yaz:</strong> Öz-ikili Gauss çifti \(e^{-\pi\tau^2} \fcorr e^{-\pi f^2}\) (ve ölçekli hâli \(e^{-\pi(\tau/T)^2} \fcorr |T| e^{-\pi(fT)^2}\)) ile \(c \fcorr c\delta(f)\) kullan. PDF için \(m_s = \pm\sqrt{c}\) ve \(\sigma_s^2 = a\) değerlerini Gauss formülüne yerleştir (işaretin \((x \mp \sqrt{c})^2\) şeklinde ters çevrildiğine dikkat!).</li>
    <li><strong>Wiener-Lee ile Çıkış Kovaryansını \(\mu_{gg}(\tau)\) Bul:</strong> \(h(t)\)’nin enerji-AKF’si \(\varphi^E_{hh}(\tau) = h^*(-\tau) * h(\tau)\)’yu hesapla. \(\varphi_{gg} = \varphi_{ss} * \varphi^E_{hh}\) ve \(m_g = m_s H(0)\) yazıp \(\mu_{gg} = \varphi_{gg} - m_g^2\) al (kısayol kontrolü: doğrudan \(\mu_{gg} = \mu_{ss} * \varphi^E_{hh}\)!).</li>
  </ol>
</div>

<!-- ==================== AUFGABE 6.7 ==================== -->
<article class="aufgabe-card" id="k6-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 6.7 — Gauss Süreci AKF/LDS Analizi, \(m_s = \pm\sqrt{c}\) İşaret Belirsizliği &amp; Yankı Sistemi Çıkış Kovaryansı \(\mu_{gg}(\tau)\)</div>
    <span class="page-ref">Kitap S. 19 (PDF s. 25) • Çözüm S. 56 (PDF s. 62)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Die Autokorrelationsfunktion eines stationären, reellwertigen Gauß-verteilten Prozesses \(s(t)\) hat die Form \(\varphi_{ss}(\tau) = a\cdot e^{-\pi\tau^2} + b\cdot\delta(\tau) + c\) mit \(a, b, c \ge 0\).</em><br />
    <strong>a)</strong> <em>Was muss für die Parameter \(a, b, c\) gelten, damit es sich bei \(s(t)\) um weißes Rauschen handelt?</em><br />
    <em>Im Folgenden sei \(b = 0\).</em><br />
    <strong>b)</strong> <em>Bestimmen Sie die Leistung \(L_s\), die Streuung \(\sigma_s^2\) und den Mittelwert \(m_s\).</em><br />
    <strong>c)</strong> <em>Bestimmen Sie das Leistungsdichtespektrum \(\Phi_{ss}(f)\) und die Verteilungsdichtefunktion \(p_s(x)\) von \(s(t)\).</em><br />
    <strong>d)</strong> <em>Der Prozess \(s(t)\) werde nun über ein LTI-System mit \(h(t) = \delta(t) + \delta(t - 2)\) übertragen. Bestimmen Sie die Autokovarianzfunktion \(\mu_{gg}(\tau)\) des Ausgangssignals \(g(t)\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Durağan, gerçel değerli, Gauss dağılımlı bir \(s(t)\) sürecinin AKF’si \(\varphi_{ss}(\tau) = a e^{-\pi\tau^2} + b\delta(\tau) + c\) (\(a, b, c \ge 0\)) şeklindedir.<br />
    <strong>a)</strong> \(s(t)\)’nin beyaz gürültü olması için \(a, b, c\) parametreleri ne olmalıdır?<br />
    Bundan sonra \(b = 0\) alınsın.<br />
    <strong>b)</strong> Güç \(L_s\), varyans (<em>Streuung</em>) \(\sigma_s^2\) ve ortalama \(m_s\)’yi belirleyiniz.<br />
    <strong>c)</strong> Güç yoğunluk spektrumu \(\Phi_{ss}(f)\) ve olasılık yoğunluk fonksiyonu \(p_s(x)\)’i bulunuz.<br />
    <strong>d)</strong> \(s(t)\) süreci, dürtü yanıtı \(h(t) = \delta(t) + \delta(t - 2)\) olan bir LTI sisteminden geçiriliyor. Çıkış sinyali \(g(t)\)’nin oto-kovaryans fonksiyonu \(\mu_{gg}(\tau)\)’yu hesaplayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <span class="step-counter">Adım 1 / 5</span>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Beyaz gürültü şartı — a = c = 0 ve b > 0">
      <p>Beyaz gürültü, tüm frekans ekseninde sabit ve pozitif bir güç yoğunluk spektrumuna (\(\Phi_{ss}(f) = N_0 &gt; 0\)) sahip süreçtir. Bunun zaman alanındaki AKF karşılığı yalnızca orijinde tek bir Dirac dürtüsüdür: \(\varphi_{ss}(\tau) = N_0\,\delta(\tau)\) (\(N_0 &gt; 0\)).</p>
      <p>Verilen \(\varphi_{ss}(\tau) = a e^{-\pi\tau^2} + b\delta(\tau) + c\) ifadesinin Fourier dönüşümünü (LDS) göz önüne alalım:</p>
      \[ \Phi_{ss}(f) = a\,e^{-\pi f^2} + b + c\,\delta(f) \]
      <ul>
        <li>\(a e^{-\pi f^2}\) frekansa bağlı olarak sönümlenir (sabit değil!) \(\implies a = 0\) olmalı.</li>
        <li>\(c\delta(f)\) yalnızca \(f = 0\)’da sonsuz bir DC iğnesi oluşturur (sabit değil!) \(\implies c = 0\) olmalı.</li>
        <li>Geriye sabit \(b\) kalır; gürültünün sıfır sinyali olmaması için \(b &gt; 0\) kesin pozitif olmalıdır!</li>
      </ul>
      \[ \boxed{a = 0,\quad c = 0 \quad \land \quad b &gt; 0} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece \(b \ge 0\) değil, özellikle <strong>\(b &gt; 0\)</strong> (kesin büyüktür!) yazılması gerektiğini vurguladık — çünkü \(a = b = c = 0\) olursa sinyal tamamen \(0\) olur, beyaz gürültü olmaz!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): b = 0 iken L_s = a + c, m_s = ±√c ve σ_s² = a">
      <p>Artık \(b = 0\), yani \(\varphi_{ss}(\tau) = a\,e^{-\pi\tau^2} + c\). Altın AKF okuma kurallarını sırayla uygulayalım:</p>
      <ol>
        <li><strong>Toplam Ortalama Güç \(L_s\):</strong> \(\tau = 0\) koy (\(e^0 = 1\)):
          \[ L_s = \varphi_{ss}(0) = a\cdot e^{-\pi\cdot 0^2} + c = \boxed{a + c} \]</li>
        <li><strong>Ortalama Değer \(m_s\):</strong> \(\tau \to \infty\) limitini al (\(e^{-\pi\tau^2} \to 0\)):
          \[ m_s^2 = \lim_{\tau\to\infty} \varphi_{ss}(\tau) = \lim_{\tau\to\infty}\big(a\,e^{-\pi\tau^2} + c\big) = 0 + c = c \;\Longrightarrow\; \boxed{m_s = \pm\sqrt{c}} \]</li>
        <li><strong>Varyans / Streuung \(\sigma_s^2\):</strong> Steiner bağıntısıyla:
          \[ \sigma_s^2 = L_s - m_s^2 = (a + c) - c = \boxed{a} \]</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> <strong>Neden \(\pm\sqrt{c}\) (iki işaret birden)?</strong> Çünkü \(\varphi_{ss}(\tau) = \mathcal{E}\{s(t)s(t+\tau)\}\) ikinci dereceden (karesel) bir büyüklüktür! Eğer tüm sinyali \(-1\) ile çarparsan (\(\tilde{s}(t) = -s(t)\)), ortalama \(+ \sqrt{c}\)’den \(-\sqrt{c}\)’ye döner ama \((-s(t))(-s(t+\tau)) = +s(t)s(t+\tau)\) olduğu için AKF zerre kadar değişmez! Dolayısıyla tek başına AKF, ortalamanın işaretini belirleyemez — sınavda \(\pm\) yazmayı unutmak klasik puan kaybıdır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c): Öz-ikili Gauss FT ile LDS Φ_ss(f) ve Gauss PDF p_s(x)">
      <p><strong>1) Güç Yoğunluk Spektrumu \(\Phi_{ss}(f)\):</strong> Standart ET3 Fourier tablosunun en zarif çifti olan <strong>öz-ikili Gauss fonksiyonunu</strong> (\(e^{-\pi\tau^2} \fcorr e^{-\pi f^2}\)) ve sabit dönüşümünü (\(c \fcorr c\,\delta(f)\)) uygulayalım:</p>
      \[ \varphi_{ss}(\tau) = a\,e^{-\pi\tau^2} + c \quad\fcorr\quad \boxed{\Phi_{ss}(f) = a\,e^{-\pi f^2} + c\,\delta(f)} \]
      <p><em>Hızlı Doğrulama:</em> \(\int_{-\infty}^{\infty} e^{-\pi f^2}\,\mathrm{d}f = 1\) olduğundan \(\int_{-\infty}^{\infty} \Phi_{ss}(f)\,\mathrm{d}f = a\cdot 1 + c = a + c = L_s\) ✓!</p>
      <p><strong>2) Gauss PDF \(p_s(x)\):</strong> Genel Gauss (Normal) olasılık yoğunluğu formülü:</p>
      \[ p_s(x) = \frac{1}{\sqrt{2\pi\sigma_s^2}}\,e^{-\frac{(x - m_s)^2}{2\sigma_s^2}} \]
      <p>(b) şıkkında bulduğumuz \(\sigma_s^2 = a\) (burada dejenere olmayan dağılım için \(a &gt; 0\)) ve \(m_s = \pm\sqrt{c}\) değerlerini dikkatle yerleştirelim:</p>
      <ul>
        <li>\(m_s = +\sqrt{c}\) (üst işaret) ise \(x - m_s = x - \sqrt{c}\) (üst işaret: eksi!).</li>
        <li>\(m_s = -\sqrt{c}\) (alt işaret) ise \(x - m_s = x + \sqrt{c}\) (alt işaret: artı!).</li>
      </ul>
      <p>İkisini birlikte \(\mp\) (eksi-artı) sembolüyle yazıyoruz:</p>
      \[ \boxed{p_s(x) = \frac{1}{\sqrt{2\pi a}}\,e^{-\frac{(x \mp \sqrt{c})^2}{2a}}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Formüldeki \(-\) işareti yüzünden \(m_s = \pm\sqrt{c}\) ifadesinin üste \((x \mp \sqrt{c})^2\) olarak geçtiğini adım adım gösterdik (resmi çözüm S. 56 ile birebir uyumlu!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (d — 1. Parça): Yankı filtresi h(t) = δ(t) + δ(t−2) için H(f), m_g ve φ^E_hh(τ)">
      <p>Verilen LTI sistem dürtü yanıtı \(h(t) = \delta(t) + \delta(t - 2)\), sinyale kendi \(2\text{ s}\) gecikmiş kopyasını ekleyen bir <strong>yankı (echo) / tarak filtresidir</strong>.</p>
      <ol>
        <li><strong>Transfer fonksiyonu \(H(f)\):</strong>
          \[ H(f) = \mathcal{F}\{\delta(t) + \delta(t - 2)\} = 1 + e^{-j2\pi f\cdot 2} = 1 + e^{-j4\pi f} \]</li>
        <li><strong>Çıkış ortalaması \(m_g\):</strong> DC kazancı \(H(0) = 1 + e^0 = 2\) (reel ve pozitif):
          \[ m_g = m_s \cdot H(0) = (\pm\sqrt{c})\cdot 2 = \pm 2\sqrt{c} \;\Longrightarrow\; m_g^2 = 4c \]</li>
        <li><strong>Sistemin enerji-AKF’si \(\varphi^E_{hh}(\tau)\):</strong> Dikkat! Bu ifade <strong>Aufgabe 6.2’nin \(T = 2\) özel hâlidir</strong>! Yine de sıfırdan yazıp kontrol edelim:
          \[
          \begin{aligned}
          \varphi^E_{hh}(\tau) &= h^*(-\tau) * h(\tau) = \big[\delta(\tau) + \delta(\tau + 2)\big] * \big[\delta(\tau) + \delta(\tau - 2)\big] \\
          &= 2\delta(\tau) + \delta(\tau - 2) + \delta(\tau + 2)
          \end{aligned}
          \]</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aufgabe 6.2’de yaptığımız çalışmanın burada doğrudan nasıl meyve verdiğini gördük ve çıkışın DC ortalamasının \(2\) katına (\(m_g = \pm 2\sqrt{c}\), yani DC gücünün \(2^2 = 4\) katına \(m_g^2 = 4c\)) çıktığını hesapladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (d Sonuç): Wiener-Lee ile φ_gg(τ) ve çıkış oto-kovaryansı μ_gg(τ)">
      <p>Zaman alanı Wiener-Lee teoremini (\(\varphi_{gg}(\tau) = \varphi_{ss}(\tau) * \varphi^E_{hh}(\tau)\)) uygulayalım:</p>
      \[ \varphi_{gg}(\tau) = \Big[a\,e^{-\pi\tau^2} + c\Big] * \Big[2\delta(\tau) + \delta(\tau - 2) + \delta(\tau + 2)\Big] \]
      <p>Her iki parçayı 3 Dirac darbesiyle ayrı ayrı konvolve edelim (kaydırma özelliği \(f(\tau) * \delta(\tau - \tau_0) = f(\tau - \tau_0)\) ve sabit için \(c * \delta(\tau - \tau_0) = c\)):</p>
      <ul>
        <li><strong>Gauss terimi:</strong> \(a\,e^{-\pi\tau^2} * \big[2\delta(\tau) + \delta(\tau - 2) + \delta(\tau + 2)\big] = 2a\,e^{-\pi\tau^2} + a\,e^{-\pi(\tau - 2)^2} + a\,e^{-\pi(\tau + 2)^2}\).</li>
        <li><strong>Sabit \(c\) terimi:</strong> \(c * \big[2\delta(\tau) + \delta(\tau - 2) + \delta(\tau + 2)\big] = 2c + c + c = 4c\).</li>
      </ul>
      <p>Toplam çıkış AKF’si:</p>
      \[ \varphi_{gg}(\tau) = 4c + 2a\,e^{-\pi\tau^2} + a\,e^{-\pi(\tau - 2)^2} + a\,e^{-\pi(\tau + 2)^2} \]
      <p>Son olarak çıkış <strong>oto-kovaryans fonksiyonu</strong> \(\mu_{gg}(\tau) = \varphi_{gg}(\tau) - m_g^2\) için \(m_g^2 = 4c\) terimini çıkaralım (\(4c - 4c = 0\)!):</p>
      \[ \boxed{\mu_{gg}(\tau) = 2a\,e^{-\pi\tau^2} + a\,e^{-\pi(\tau - 2)^2} + a\,e^{-\pi(\tau + 2)^2}} \]
      <p><em>Kısayol Kontrolü:</em> \(\mu_{gg}(\tau) = \mu_{ss}(\tau) * \varphi^E_{hh}(\tau) = \big[a e^{-\pi\tau^2}\big] * \big[2\delta(\tau) + \delta(\tau - 2) + \delta(\tau + 2)\big]\) tek satırda birebir aynı 3-tepeli Gauss fonksiyonunu verir ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sabit \(c\)’nin konvolüsyon sonunda \(4c\)’ye çıktığını ve tam \(m_g^2 = 4c\) çıkarılınca yok olduğunu göstererek hem \(\varphi_{gg}(\tau)\)’yu hem \(\mu_{gg}(\tau)\)’yu eksiksiz doğruladık.</div>
    </div>
  </div>

  <!-- SVG 5: Aufgabe 6.7 Input AKF & Output 3-peak Gaussian Autocovariance -->
  <div class="diagram-box">
    <svg id="k67-svg-6-7" viewBox="0 0 820 252" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 6.7 Giriş Gauss AKF ve yankı çıkışı 3-tepeli Gauss oto-kovaryansı">
      <defs>
        <marker id="k67-67-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <!-- LEFT PANEL: Input phi_ss(tau) = a*exp(-pi*tau^2) + c -->
      <rect x="10" y="10" width="390" height="232" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="205" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Giriş AKF: φ_ss(τ) = a·e^(−πτ²) + c</text>
      <!-- Asymptote c at y=157, peak a+c at y=75, baseY=198 -->
      <line x1="42" y1="157" x2="370" y2="157" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="5,4" />
      <!-- Axes -->
      <line x1="36" y1="198" x2="380" y2="198" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-67-arr-muted)" />
      <line x1="205" y1="212" x2="205" y2="44" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-67-arr-muted)" />
      <!-- Exact Gaussian + c path -->
      <path d="M 46.6,157.0 L 50.1,157.0 L 53.6,157.0 L 57.2,157.0 L 60.7,157.0 L 64.2,157.0 L 67.7,157.0 L 71.2,157.0 L 74.8,157.0 L 78.3,157.0 L 81.8,157.0 L 85.3,157.0 L 88.8,157.0 L 92.4,157.0 L 95.9,156.9 L 99.4,156.9 L 102.9,156.9 L 106.4,156.8 L 110.0,156.7 L 113.5,156.5 L 117.0,156.2 L 120.5,155.9 L 124.0,155.5 L 127.6,154.8 L 131.1,154.0 L 134.6,152.9 L 138.1,151.5 L 141.6,149.8 L 145.2,147.6 L 148.7,145.0 L 152.2,141.9 L 155.7,138.2 L 159.2,133.9 L 162.8,129.2 L 166.3,123.9 L 169.8,118.3 L 173.3,112.4 L 176.8,106.3 L 180.4,100.2 L 183.9,94.4 L 187.4,89.0 L 190.9,84.3 L 194.4,80.4 L 198.0,77.4 L 201.5,75.6 L 205.0,75.0 L 208.5,75.6 L 212.0,77.4 L 215.6,80.4 L 219.1,84.3 L 222.6,89.0 L 226.1,94.4 L 229.6,100.2 L 233.2,106.3 L 236.7,112.4 L 240.2,118.3 L 243.7,123.9 L 247.2,129.2 L 250.8,133.9 L 254.3,138.2 L 257.8,141.9 L 261.3,145.0 L 264.8,147.6 L 268.4,149.8 L 271.9,151.5 L 275.4,152.9 L 278.9,154.0 L 282.4,154.8 L 286.0,155.5 L 289.5,155.9 L 293.0,156.2 L 296.5,156.5 L 300.0,156.7 L 303.6,156.8 L 307.1,156.9 L 310.6,156.9 L 314.1,156.9 L 317.6,157.0 L 321.2,157.0 L 324.7,157.0 L 328.2,157.0 L 331.7,157.0 L 335.2,157.0 L 338.8,157.0 L 342.3,157.0 L 345.8,157.0 L 349.3,157.0 L 352.8,157.0 L 356.4,157.0 L 359.9,157.0 L 363.4,157.0" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <!-- Annotations -->
      <circle cx="205" cy="75" r="3.6" fill="var(--rwth-blue)" />
      <text x="214" y="72" font-size="11" font-weight="800" fill="var(--rwth-blue)">L_s = a + c</text>
      <!-- Variance height bracket a (from 75 to 157) -->
      <line x1="194" y1="75" x2="194" y2="157" stroke="var(--accent-green)" stroke-width="2" />
      <text x="188" y="120" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-green)">σ_s² = a</text>
      <text x="366" y="149" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-amber)">c = m_s² (τ→∞)</text>
      <text x="133" y="214" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">−1</text>
      <text x="205" y="214" text-anchor="middle" font-size="10.5" fill="var(--text)">0</text>
      <text x="277" y="214" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">+1</text>
      <text x="376" y="214" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">τ</text>
      <text x="205" y="232" text-anchor="middle" font-size="10" fill="var(--text-muted)">m_s = ±√c (iki işaret de aynı AKF’yi üretir!)</text>

      <!-- RIGHT PANEL: Output 3-peak Gaussian Autocovariance mu_gg(tau) -->
      <!-- center cx=615, scale 48px/u => -2=519, 0=615, +2=711; baseY=198, a=136, 2a=74 -->
      <rect x="420" y="10" width="390" height="232" rx="12" fill="var(--surface-alt)" stroke="var(--accent-purple)" stroke-width="1.6" />
      <text x="615" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">Çıkış Kovaryansı: μ_gg(τ) (3 Gauss Tepesi!)</text>
      <!-- Dashed height lines a (y=136) and 2a (y=74) -->
      <line x1="450" y1="136" x2="774" y2="136" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,4" />
      <line x1="570" y1="74" x2="660" y2="74" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,4" />
      <!-- Axes -->
      <line x1="438" y1="198" x2="794" y2="198" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-67-arr-muted)" />
      <line x1="615" y1="212" x2="615" y2="44" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k67-67-arr-muted)" />
      <!-- Exact 3-peak Gaussian path -->
      <path d="M 447.0,197.9 L 449.4,197.9 L 451.8,197.9 L 454.2,197.8 L 456.6,197.7 L 459.0,197.5 L 461.4,197.3 L 463.8,197.0 L 466.2,196.6 L 468.6,196.1 L 471.0,195.3 L 473.4,194.4 L 475.8,193.1 L 478.2,191.6 L 480.6,189.7 L 483.0,187.4 L 485.4,184.7 L 487.8,181.6 L 490.2,178.0 L 492.6,174.0 L 495.0,169.7 L 497.4,165.2 L 499.8,160.5 L 502.2,155.8 L 504.6,151.3 L 507.0,147.1 L 509.4,143.3 L 511.8,140.2 L 514.2,137.9 L 516.6,136.5 L 519.0,136.0 L 521.4,136.5 L 523.8,137.9 L 526.2,140.2 L 528.6,143.3 L 531.0,147.0 L 533.4,151.3 L 535.8,155.8 L 538.2,160.5 L 540.6,165.1 L 543.0,169.6 L 545.4,173.9 L 547.8,177.7 L 550.2,181.2 L 552.6,184.1 L 555.0,186.5 L 557.4,188.4 L 559.8,189.6 L 562.2,190.4 L 564.6,190.5 L 567.0,190.0 L 569.4,188.8 L 571.8,186.9 L 574.2,184.2 L 576.6,180.7 L 579.0,176.4 L 581.4,171.1 L 583.8,164.9 L 586.2,157.9 L 588.6,150.0 L 591.0,141.4 L 593.4,132.3 L 595.8,123.0 L 598.2,113.6 L 600.6,104.5 L 603.0,96.1 L 605.4,88.6 L 607.8,82.5 L 610.2,77.8 L 612.6,75.0 L 615.0,74.0 L 617.4,75.0 L 619.8,77.8 L 622.2,82.5 L 624.6,88.6 L 627.0,96.1 L 629.4,104.5 L 631.8,113.6 L 634.2,123.0 L 636.6,132.3 L 639.0,141.4 L 641.4,150.0 L 643.8,157.9 L 646.2,164.9 L 648.6,171.1 L 651.0,176.4 L 653.4,180.7 L 655.8,184.2 L 658.2,186.9 L 660.6,188.8 L 663.0,190.0 L 665.4,190.5 L 667.8,190.4 L 670.2,189.6 L 672.6,188.4 L 675.0,186.5 L 677.4,184.1 L 679.8,181.2 L 682.2,177.7 L 684.6,173.9 L 687.0,169.6 L 689.4,165.1 L 691.8,160.5 L 694.2,155.8 L 696.6,151.3 L 699.0,147.0 L 701.4,143.3 L 703.8,140.2 L 706.2,137.9 L 708.6,136.5 L 711.0,136.0 L 713.4,136.5 L 715.8,137.9 L 718.2,140.2 L 720.6,143.3 L 723.0,147.1 L 725.4,151.3 L 727.8,155.8 L 730.2,160.5 L 732.6,165.2 L 735.0,169.7 L 737.4,174.0 L 739.8,178.0 L 742.2,181.6 L 744.6,184.7 L 747.0,187.4 L 749.4,189.7 L 751.8,191.6 L 754.2,193.1 L 756.6,194.4 L 759.0,195.3 L 761.4,196.1 L 763.8,196.6 L 766.2,197.0 L 768.6,197.3 L 771.0,197.5 L 773.4,197.7 L 775.8,197.8 L 778.2,197.9 L 780.6,197.9 L 783.0,197.9" fill="none" stroke="var(--accent-purple)" stroke-width="2.8" />
      <!-- Peak dots & labels -->
      <circle cx="519" cy="136" r="3.6" fill="var(--accent-purple)" />
      <circle cx="615" cy="74" r="4" fill="var(--accent-purple)" />
      <circle cx="711" cy="136" r="3.6" fill="var(--accent-purple)" />
      <text x="519" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-purple)">≈ a</text>
      <text x="626" y="68" font-size="11.5" font-weight="800" fill="var(--accent-purple)">≈ 2a</text>
      <text x="711" y="125" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-purple)">≈ a</text>
      <!-- Ticks -->
      <text x="519" y="214" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">−2</text>
      <text x="615" y="214" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">0</text>
      <text x="711" y="214" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">+2</text>
      <text x="790" y="214" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-muted)">τ</text>
      <text x="615" y="232" text-anchor="middle" font-size="10" fill="var(--text-muted)">μ_gg(τ) = 2a·e^(−πτ²) + a·e^(−π(τ−2)²) + a·e^(−π(τ+2)²)</text>
    </svg>
    <div class="diagram-caption">Şekil 6.7: Giriş Gauss AKF’sinden \(L_s, m_s^2, \sigma_s^2\) okunması (sol) ve \(h(t) = \delta(t) + \delta(t-2)\) yankı filtresi çıkışındaki 3-tepeli Gauss oto-kovaryansı \(\mu_{gg}(\tau)\) (sağ).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Fiziksel Yorum ve Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Çıkış sinyali \(g(t) = s(t) + s(t - 2)\), orijinal süreç ile onun \(2\text{ s}\) gecikmiş kopyasının toplamıdır. \(2\text{ s}\) gecikmede \(e^{-4\pi} \approx 3{,}5 \times 10^{-6}\) neredeyse sıfır olduğu için \(s(t)\) ile \(s(t - 2)\) neredeyse ilişkisizdir; dolayısıyla iki kopyanın toplam varyansı \(\sigma_g^2 = \mu_{gg}(0) = 2a + 2a e^{-4\pi} \approx 2a\) (yaklaşık \(2\) kat!), \(\tau = \pm 2\) gecikmesinde ise yankının orijinalle çakışmasından kaynaklanan yüksekliği \(a\) olan iki yan tepe oluşur! ✓</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK KT-24 -->
<div class="practice-card" id="kt24-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-24 (Soru Tipi KT-24 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">Ölçekli Gauss AKF/LDS • Fark Filtresi h(t) = δ(t) − δ(t − 3)</span>
  </div>
  <p>Durağan, gerçel, Gauss dağılımlı bir \(s(t)\) sürecinin AKF’si \(\varphi_{ss}(\tau) = 4\,e^{-\pi(\tau/2)^2} + 9\) olarak veriliyor.<br />
  <strong>a)</strong> Toplam güç \(L_s\), ortalama \(m_s\) (tüm olası işaretleriyle!), varyans \(\sigma_s^2\) ve Gauss PDF’si \(p_s(x)\)’i belirleyiniz.<br />
  <strong>b)</strong> Güç yoğunluk spektrumu \(\Phi_{ss}(f)\)’yi (ölçekleme teoremini kullanarak!) hesaplayınız ve \(\int \Phi_{ss}(f)\,\mathrm{d}f = L_s\) ile doğrulayınız.<br />
  <strong>c)</strong> Bu süreç, dürtü yanıtı \(h(t) = \delta(t) - \delta(t - 3)\) (fark filtresi!) olan bir LTI sisteminden geçiriliyor. Çıkış ortalaması \(m_g\), çıkış AKF’si \(\varphi_{gg}(\tau)\) ve çıkış oto-kovaryansı \(\mu_{gg}(\tau)\)’yu bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(\tau = 0\) ve \(\tau \to \infty\) koy; \(m_s = \pm\sqrt{9} = \pm 3\)! (b) Fourier ölçekleme kuralı: \(g(\tau/T) \fcorr |T|\,G(fT)\). Burada \(T = 2\)! (c) \(H(0) = 1 - 1 = 0\) olduğuna dikkat et — fark filtresi tüm DC bileşenini tamamen yok eder!</div>
  <div class="hint-panel" data-hint-panel="2">(b) \(e^{-\pi\tau^2} \fcorr e^{-\pi f^2} \implies e^{-\pi(\tau/2)^2} \fcorr 2\,e^{-\pi(2f)^2} = 2\,e^{-4\pi f^2}\). (c) \(\varphi^E_{hh}(\tau) = [\delta(\tau) - \delta(\tau+3)] * [\delta(\tau) - \delta(\tau-3)] = 2\delta(\tau) - \delta(\tau-3) - \delta(\tau+3)\).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(L_s = 13,\; m_s = \pm 3,\; \sigma_s^2 = 4\). (b) \(\Phi_{ss}(f) = 8 e^{-4\pi f^2} + 9\delta(f)\). (c) \(m_g = 0\), sabit \(9\) terimi \(9(2 - 1 - 1) = 0\) ile tamamen silinir \(\implies \varphi_{gg}(\tau) = \mu_{gg}(\tau)\)!</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-24)</summary>
    <div class="sol-body">
      <p><strong>a) Momentler &amp; Gauss PDF:</strong></p>
      <ul>
        <li>\(L_s = \varphi_{ss}(0) = 4 e^0 + 9 = \boxed{13}\).</li>
        <li>\(m_s^2 = \lim_{\tau\to\infty}\varphi_{ss}(\tau) = 0 + 9 = 9 \implies \boxed{m_s = \pm 3}\).</li>
        <li>\(\sigma_s^2 = L_s - m_s^2 = 13 - 9 = \boxed{4}\) (\(\sigma_s = 2\)).</li>
        <li>Gauss PDF: \(\boxed{p_s(x) = \frac{1}{\sqrt{2\pi\cdot 4}}\,e^{-\frac{(x \mp 3)^2}{2\cdot 4}} = \frac{1}{2\sqrt{2\pi}}\,e^{-\frac{(x \mp 3)^2}{8}}}\).</li>
      </ul>
      <p><strong>b) Güç Yoğunluk Spektrumu \(\Phi_{ss}(f)\):</strong></p>
      <p>Zaman ölçekleme kuralıyla (\(T = 2\)): \(e^{-\pi(\tau/2)^2} \fcorr 2\,e^{-\pi(2f)^2} = 2\,e^{-4\pi f^2}\). Sabit \(9 \fcorr 9\delta(f)\):</p>
      \[ \Phi_{ss}(f) = 4\cdot 2\,e^{-4\pi f^2} + 9\delta(f) = \boxed{8\,e^{-4\pi f^2} + 9\delta(f)} \]
      <p><em>Alan Kontrolü:</em> \(u = 2f \implies \mathrm{d}f = \frac{1}{2}\mathrm{d}u\) ile \(\int_{-\infty}^{\infty} 8 e^{-4\pi f^2}\,\mathrm{d}f = 8\cdot\frac{1}{2}\int_{-\infty}^{\infty} e^{-\pi u^2}\,\mathrm{d}u = 4\cdot 1 = 4\). Üzerine \(9\delta(f)\) ağırlığını ekle: \(4 + 9 = 13 = L_s\) ✓!</p>
      <p><strong>c) Fark Filtresi \(h(t) = \delta(t) - \delta(t - 3)\) Çıkışı:</strong></p>
      <ul>
        <li>Transfer fonksiyonu \(H(f) = 1 - e^{-j6\pi f} \implies H(0) = 1 - 1 = 0 \implies \boxed{m_g = m_s \cdot 0 = 0}\)!</li>
        <li>Sistemin enerji-AKF’si:
          \[ \varphi^E_{hh}(\tau) = \big[\delta(\tau) - \delta(\tau + 3)\big] * \big[\delta(\tau) - \delta(\tau - 3)\big] = 2\delta(\tau) - \delta(\tau - 3) - \delta(\tau + 3) \]</li>
        <li>Wiener-Lee: Sabit \(9\)’un konvolüsyonu \(9\cdot(2 - 1 - 1) = 0\)! Dolayısıyla \(\varphi_{gg}(\tau)\) ile \(\mu_{gg}(\tau)\) birbirine eşittir:
          \[ \boxed{\varphi_{gg}(\tau) = \mu_{gg}(\tau) = 8\,e^{-\pi(\tau/2)^2} - 4\,e^{-\pi((\tau - 3)/2)^2} - 4\,e^{-\pi((\tau + 3)/2)^2}} \]</li>
      </ul>
    </div>
  </details>
</div>

<div class="callout">
  <div class="callout-title">🧪 Canlı Etkileşimli Keşif: Lab K4 ile Grafikleri Kendin Oyna!</div>
  <p>Bu bölümdeki en görsel üç problemi — <strong>KGÜ 6.4</strong> üçgen PDF olasılık alanı sürgüsünü, <strong>KGÜ 6.5</strong> yamuk konvolüsyonunu ve <strong>KGÜ 6.7(d)</strong> 3-tepeli Gauss yankı kovaryansını — canlı olarak incelemek için <a href="#klab-pdf-akf" onclick="goKguSec('sec-k-labs-quiz','klab-pdf-akf');return false"><strong>Lab K4’e buradan geçebilirsin ▶</strong></a></p>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end"><button type="button" class="done-toggle" data-done="sec-k-kap67">✓ Kapitel 6–7 KGÜ (6.1–6.7) Tamamlandı</button></div>
`;
