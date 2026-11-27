window.KGU_SECTIONS = window.KGU_SECTIONS || {};

window.KGU_SECTIONS['sec-k-kap5'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🎛️ Kapitel 5 • Aufgabe 5.1–5.6 (6 Tam Çözüm)</span>
    <span class="hero-tag">🚀 Sıfırdan İdeal Filtreler, Bandpass &amp; ÄTP Köprüsü</span>
    <span class="hero-tag">🎯 3 Soru Tipi (KT-18 … KT-20) • 3 Özgün Pratik (9 İpucu)</span>
    <span class="hero-tag">📄 Kitap S. 16–17 &amp; Çözüm S. 52–53 (PDF s. 22–23 &amp; 58–59)</span>
  </div>
  <h1>Kapitel 5 — Yankı &amp; Ters Sistemler, İdeal Alçak Geçiren Filtreler ve Bandpass / Eşdeğer Alçak Geçiren (\(h_{\text{T}}\))</h1>
  <p><strong>ET3</strong> (<em>Grundgebiete der Elektrotechnik 3 — Elektrik Mühendisliğinin Temelleri 3</em>) <strong>KGÜ</strong> (<em>Kleingruppenübung</em> — Küçük Grup Alıştırması) kitapçığının (<strong>IENT</strong> — <em>Institut für Nachrichtentechnik / İletişim Tekniği Enstitüsü</em>, Ausgabe 2025) <strong>Kapitel 5</strong> bölümündeki tüm 6 görevi (<strong>Aufgabe 5.1 – 5.6</strong>, Kitap S. 16–17; resmi doğrulama S. 52–53) sıfır ön bilgiyle, hiçbir cebirsel adımı atlamadan çözüyoruz. <strong>Vorlesung</strong> (ders anlatımı) V01–V12’de henüz yalnızca Kapitel 1–4 işlendiği için, sorulara geçmeden hemen önce <strong>İdeal Filtreler</strong>, <strong>Yankı / Ters Sistemler</strong> (<span class="de-term" data-tr="Ters sistem: Bir LTI sistemin bozduğu sinyali tam olarak eski hâline geri döndüren kaskad sistem">Inverses System</span>), <strong>Bant Geçiren Sistemler</strong> (<strong>BP</strong> — <em>Bandpass</em>) ve <strong>Eşdeğer Alçak Geçiren Sistem</strong> (<strong>ÄTP</strong> — <em>Äquivalentes Tiefpasssystem</em>, \(h_{\text{T}}(t)\)) kavramlarını sıfırdan inşa ederek <strong>LSK</strong> (<em>Lernstandskontrolle</em> — Ara Öğrenme Düzeyi Kontrolü) ve <strong>Klausur</strong> (dönem sonu sınavı) için kaya gibi sağlam bir temel kuracağız.</p>
</div>

<!-- QUICK SUB-JUMP BAR -->
<nav class="sub-jump" aria-label="Kapitel 5 Hızlı Atlama">
  <a href="#k5-bridge">🚀 Sıfırdan Köprü</a>
  <a href="#kt-18">KT-18 Tarif</a>
  <a href="#k5-1">5.1 (a–c) Echo</a>
  <a href="#kt18-pratik">✍️ Pratik 18</a>
  <a href="#kt-19">KT-19 Tarif</a>
  <a href="#k5-2">5.2 İdeal TP</a>
  <a href="#k5-3">5.3 si²·cos</a>
  <a href="#k5-4">5.4 Giriş Bulma</a>
  <a href="#k5-5">5.5 (a–d) 4 Giriş</a>
  <a href="#kt19-pratik">✍️ Pratik 19</a>
  <a href="#kt-20">KT-20 Tarif</a>
  <a href="#k5-6">5.6 (a–c) Bandpass</a>
  <a href="#kt20-pratik">✍️ Pratik 20</a>
  <a href="#klab-echo-bp" onclick="goKguSec('sec-k-labs-quiz','klab-echo-bp');return false">🧪 Canlı Lab K3</a>
</nav>

<!-- ======================================================================
     BÖLÜM 0: SIFIRDAN HIZLI BAŞLANGIÇ KÖPRÜSÜ (KAPİTEL 5 ÖN BİLGİ KÖPRÜSÜ)
     ====================================================================== -->
<div id="k5-bridge" class="zbridge-hero">
  <div class="tag-row">
    <span class="hero-tag">🧩 Vorlesung V01–V12 → Kapitel 5 Köprüsü</span>
    <span class="hero-tag">🎛️ İdeal TP • Yankı &amp; Ters Sistem</span>
    <span class="hero-tag">📡 Hilbert / Analitik H₊(f) → ÄTP H_T(f)</span>
  </div>
  <h2>🚀 Sıfırdan Hızlı Başlangıç Köprüsü: İdeal Filtreler, Bandpass &amp; Eşdeğer Alçak Geçiren (Äquivalentes Tiefpasssystem)</h2>
  <p>Ders videolarında V01–V12 boyunca <strong>LTI</strong> (<em>Linear Time-Invariant</em> — Doğrusal ve Zamanla Değişmez) sistemleri, <strong>FT</strong> (<em>Fourier-Transformation</em> — Sürekli Fourier Dönüşümü) ve <strong>FR</strong> (<em>Fourier-Reihe</em> — Fourier Serisi) araçlarını gördün; ancak <strong>Kapitel 5</strong> (<em>Systeme und Filter / Bandpasssysteme</em> — Sistemler, Filtreler ve Bant Geçiren Sistemler) derste henüz anlatılmadı. Hiç merak etme: Kapitel 5’teki tüm 6 görev, aslında sadece <strong>3 sade fiziksel fikrin</strong> (1. Yankıyı iptal eden ters sistem, 2. İdeal alçak geçiren filtrenin dikdörtgen penceresi, 3. Bant geçiren sinyali taban banda indiren eşdeğer alçak geçiren model) adım adım uygulanmasından ibarettir. Şimdi bu 3 fikri en temel tuğlasından sıfırdan kuralım!</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">0.1 Yankı (Echo) ve Ters Sistem (Inverses System / Entzerrung) Mantığı</div>
      <div style="font-size:13px;color:var(--text-muted)">Sonsuz geri beslemeli bir yankıyı tek bir gecikme ve çıkarmayla nasıl susturursun?</div>
    </div>
    <span class="slide-badge">Yapı Taşı 1 • Aufgabe 5.1 &amp; 5.4</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Günlük Hayattan Sezgi: Boş Bir Salonda Alkış ve Yankıyı Temizlemek</div>
    <p>Büyük ve boş bir spor salonunda tek bir kez alkışladığını düşün (giriş sinyali \(s(t) = \delta(t)\)). Kulağına önce doğrudan alkışın kendisi gelir (\(t = 0\)). Ardından ses duvara çarpıp \(T\) saniye sonra biraz zayıflayarak (\(\alpha\) katı kadar, örneğin \(\alpha = 0{,}6\)) geri döner. Bu ilk yankı da tekrar karşı duvara çarpıp \(2T\) saniye sonra \(\alpha^2 = 0{,}36\) katı olarak döner; sonra \(3T\)’de \(\alpha^3\), \(4T\)’de \(\alpha^4\)… Yani <strong>geri besleme</strong> (<span class="de-term" data-tr="Geri besleme: Sistem çıkışının bir kısmının geciktirilerek yeniden girişe eklenmesi">Rückkopplung</span>) yüzünden tek bir alkıştan <strong>sonsuz tane yankı kopyası</strong> doğar!</p>
    <p>Peki mikrofonun kaydettiği bu yankılı ses \(g(t)\)’den temiz alkış \(s(t)\)’yi nasıl geri kurtarırız? Sistemin denklemi \(g(t) = s(t) + \alpha\,g(t - T)\) idi. Tek yapmamız gereken \(s(t)\)’yi eşitliğin bir tarafında yalnız bırakmaktır: \(\;s(t) = g(t) - \alpha\,g(t - T)\)! İnanılmaz olan şudur: Yankı <em>sonsuz</em> uzunlukta (<strong>IIR</strong> — <em>Infinite Impulse Response</em> / Sonsuz Dürtü Yanıtlı benzeri) olduğu hâlde, onu %100 silen <span class="de-term" data-tr="Ters sistem: Bozulmuş çıkışı yeniden orijinal girişe döndüren sistem">inverses System</span> (ters sistem) <strong>geri beslemesiz</strong>, sadece iki terimli (<strong>FIR</strong> — <em>Finite Impulse Response</em> / Sonlu Dürtü Yanıtlı benzeri) bir sistemdir!</p>
  </div>

  <div class="formula-box">
    \[ \text{Ters Sistem Koşulu (Zaman ve Frekans Alanında):} \qquad g(t) * h^{\text{I}}(t) = s(t) \;\Longleftrightarrow\; h(t) * h^{\text{I}}(t) = \delta(t) \;\Longleftrightarrow\; H(f) \cdot H^{\text{I}}(f) = 1 \]
    \[ \text{BIBO Kararlılık Testi (LTI):} \qquad \int_{-\infty}^{\infty} |h(t)|\,\mathrm{d}t < \infty \quad \Longleftrightarrow \quad \text{Sistem BIBO kararlıdır} \]
  </div>

  <div class="why-note"><strong>Neden \(H(f) \cdot H^{\text{I}}(f) = 1\)?</strong> Bir LTI sistemin girişi \(s(t)\) ile dürtü yanıtı \(h(t)\) konvolüsyona (<span class="de-term" data-tr="Konvolüsyon / Katlama işlemi: Zaman alanında s(t) * h(t) integrali">Faltung</span>) girer; bu da frekans alanında düz çarpmadır: \(G(f) = S(f)\cdot H(f)\). Çıkışı bir ikinci sistem \(H^{\text{I}}(f)\)’den geçirdiğimizde toplam etki \(S(f)\cdot H(f)\cdot H^{\text{I}}(f)\) olur. Girişi aynen geri alabilmek için çarpımın her frekansta \(1\)’e eşit olması gerekir; yani \(H^{\text{I}}(f) = \frac{1}{H(f)}\) (ve ters FT’si \(\delta(t)\)) olmalıdır!</div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">0.2 İdeal Alçak Geçiren Filtre (Idealer Tiefpass — TP) &amp; Bozulmasız Aktarım</div>
      <div style="font-size:13px;color:var(--text-muted)">Dikdörtgen frekans penceresi, doğrusal faz = saf zaman gecikmesi ve RWTH rect/si konvansiyonu</div>
    </div>
    <span class="slide-badge">Yapı Taşı 2 • Aufgabe 5.2, 5.3 &amp; 5.5</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Günlük Hayattan Sezgi: Kusursuz Frekans Gümrük Kapısı</div>
    <p>Bir <span class="de-term" data-tr="İdeal alçak geçiren filtre: Belirli bir kesim frekansı f_g’ye kadar tüm frekansları sabit kazançla geçirip ötesini tamamen sıfırlayan filtre">ideales Tiefpass-Filter (TP)</span>, frekans ekseninde bir “gümrük kapısı” gibi çalışır: Mutlak frekansı <span class="de-term" data-tr="Kesim frekansı: Filtrenin geçiş bandı ile durdurma bandı arasındaki sınır frekansı">Grenzfrequenz</span> \(f_{\text{g}}\)’den küçük veya eşit olan (\(|f| \le f_{\text{g}}\)) tüm sinüs/kosinüs bileşenlerini tek bir sabit \(A\) kazancıyla geçirir; \(|f| > f_{\text{g}}\) olan her bileşeni ise tam \(0\) ile çarpıp tamamen yok eder. Eğer transfer fonksiyonunda faz terimi olarak \(e^{-j2\pi f t_0}\) varsa, bu da zaman alanında sinyal şeklini hiç bozmadan tüm sinyali tam \(t_0\) saniye sağa kaydırmak (geciktirmek) demektir!</p>
  </div>

  <div class="formula-box">
    \[ \text{RWTH Dikdörtgen Tanımı:} \qquad \operatorname{rect}\!\left(\frac{u}{B}\right) = \begin{cases} 1, & |u| < \dfrac{B}{2} \\ \dfrac{1}{2}, & |u| = \dfrac{B}{2} \\ 0, & |u| > \dfrac{B}{2} \end{cases} \qquad (\text{Toplam genişlik } = B,\;\text{sınırlar } \pm \tfrac{B}{2}) \]
    \[ \text{İdeal TP Çifti:} \qquad H_{\text{TP}}(f) = A\,\operatorname{rect}\!\left(\frac{f}{2 f_{\text{g}}}\right)e^{-j2\pi f t_0} \quad \bullet\text{—}\circ \quad h_{\text{TP}}(t) = 2 A f_{\text{g}}\,\operatorname{si}\!\big[2\pi f_{\text{g}}(t - t_0)\big] \]
  </div>

  <div class="callout success">
    <div class="callout-title">💎 Altın Kısayol (Bozulmasız Aktarım — Verzerrungsfreie Übertragung)</div>
    <p>Bir giriş sinyali \(s(t)\)’nin tüm spektrumu \(S(f)\) (veya tüm periyodik harmonikleri \(k f_0\)) ideal TP filtrenin geçiş bandı \([-f_{\text{g}},\, +f_{\text{g}}]\) içinde kalıyorsa, çarpımda \(\operatorname{rect}\!\left(\frac{f}{2f_{\text{g}}}\right)\) her yerde \(1\) gibi davranır! Dolayısıyla:</p>
    \[ G(f) = S(f)\cdot A\,e^{-j2\pi f t_0} \quad \bullet\text{—}\circ \quad \boxed{g(t) = A\cdot s(t - t_0)} \]
    <p>Hiç uzun konvolüsyon integrali hesaplamadan sinyali sadece \(A\) ile çarpıp \(t_0\) saniye geciktirirsin! <em>Aufgabe 5.2</em> ve <em>Aufgabe 5.5 (c–d)</em> tam olarak bu altın kuralı test eder.</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ RWTH Notasyon Uyarısı: \(\operatorname{si}(x)\) ile \(\operatorname{sinc}(x)\) Farkı!</div>
    <p>RWTH Aachen ET3’te her zaman <strong>\(\operatorname{si}(x) := \dfrac{\sin(x)}{x}\)</strong> (içinde \(\pi\) <em>olmayan</em> tanım; \(\operatorname{si}(0) = 1\)) kullanılır! Bazı yabancı kitaplarda \(\operatorname{sinc}(x) = \frac{\sin(\pi x)}{\pi x}\) yazılır — sınavda bunları asla karıştırma. Daima ilk adımda \(\frac{\sin(\text{arg})}{\text{arg}}\) pay-payda eşleştirmesini açıkça yap!</p>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">0.3 Bandpass (BP) Sistemler &amp; Eşdeğer Alçak Geçiren Sistem (Äquivalentes Tiefpasssystem — \(h_{\text{T}}(t)\))</div>
      <div style="font-size:13px;color:var(--text-muted)">Hilbert / Analitik spektrum H₊(f) = 2H(f)ε(f) → Frekans kaydırma H_T(f) = H₊(f + f₀) → Geri dönüş h(t) = Re{h_T(t)e^(j2πf₀t)}</div>
    </div>
    <span class="slide-badge">Yapı Taşı 3 • Aufgabe 5.6 (KRİTİK!)</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Günlük Hayattan Sezgi: Yüksek Frekanslı Radyo Taşıyıcısını Söküp Sadece Zarfı İncelemek</div>
    <p>Bir radyo istasyonu \(f_0 = 100\text{ MHz}\) frekansında yayın yaptığında, havadaki sinyal saniyede \(100\) milyon kez salınan bir kosinüs/sinüs taşıyıcısının içine gizlenmiş yavaş değişen bir müzik bilgisidir. Bu <span class="de-term" data-tr="Bant geçiren sistem: Yalnızca belirli bir merkez frekansı ±f₀ etrafındaki dar bir frekans bandını geçiren sistem">Bandpasssystem (BP)</span>’in frekans cevabı \(H(f)\), \(f = 0\) etrafında değil, biri pozitif tarafta (\(+f_0\) civarında), diğeri negatif tarafta (\(-f_0\) civarında) olmak üzere <strong>iki ayrı adacık</strong> hâlindedir. Reel bir sistemin dürtü yanıtı \(h(t) \in \mathbb{R}\) olduğu için negatif adacık, pozitif adacığın tam kompleks eşlenik aynasıdır (\(H(-f) = H^*(f)\)); yani negatif bant hiçbir <em>yeni</em> bilgi taşımaz!</p>
    <p>O hâlde mühendisler dâhiyane bir kısayol bulmuştur: <em>“Negatif adacığı atalım (bilgi kaybı yok!), pozitif adacığı \(2\) ile çarpıp \(f_0\) kadar sola çekerek \(f = 0\) civarına oturtalım!”</em> Böylece yüksek frekanslı taşıyıcıdan tamamen kurtulup tüm analizi yavaş değişen bir alçak geçiren model olan <span class="de-term" data-tr="Eşdeğer alçak geçiren sistem: Bir Bandpass sistemin pozitif bandını 2 katına çıkarıp f₀ kadar sola kaydırarak elde edilen kompleks taban bant modeli">äquivalentes Tiefpasssystem (ÄTP)</span> \(H_{\text{T}}(f) \;\bullet\text{—}\circ\; h_{\text{T}}(t)\) ile yaparız!</p>
  </div>

  <div class="formula-box">
    \[
    \begin{aligned}
    \text{1. Adım — Analitik Spektrum (Hilbert Bağlantısı):} &\qquad H_+(f) := 2\,H(f)\,\varepsilon(f) \quad \Big(\bullet\text{—}\circ\quad h_+(t) = h(t) + j\,\mathcal{H}\{h(t)\}\Big) \\
    \text{2. Adım — Frekansı Sola } f_0 \text{ Kaydır (ÄTP):} &\qquad H_{\text{T}}(f) := H_+(f + f_0) = 2\,H(f + f_0)\,\varepsilon(f + f_0) \quad \Big(\bullet\text{—}\circ\quad h_{\text{T}}(t) = h_+(t)\,e^{-j2\pi f_0 t}\Big) \\
    \text{3. Adım — Gerçek BP Sisteme Geri Dönüş:} &\qquad h(t) = \operatorname{Re}\!\left\{h_{\text{T}}(t)\,e^{j2\pi f_0 t}\right\}
    \end{aligned}
    \]
  </div>

  <div class="callout success">
    <div class="callout-title">🔬 Sıfırdan Cebirsel Kanıt: Neden \(H_+(f)\)’de \(2\) ile Çarpıp Sonda \(\operatorname{Re}\{\cdot\}\) Alıyoruz?</div>
    <p>Herhangi bir kompleks sayı \(z\) için reel kısım özdeşliği \(\operatorname{Re}\{z\} = \frac{z + z^*}{2}\)’dir. Bunu \(z = h_{\text{T}}(t)\,e^{j2\pi f_0 t}\) ifadesine uygulayalım:</p>
    \[ \operatorname{Re}\!\left\{h_{\text{T}}(t)\,e^{j2\pi f_0 t}\right\} = \frac{1}{2}\,h_{\text{T}}(t)\,e^{j2\pi f_0 t} + \frac{1}{2}\,h_{\text{T}}^*(t)\,e^{-j2\pi f_0 t} \]
    <p>Şimdi her iki terimin Fourier dönüşümünü alalım (Modülasyon teoremi \(x(t)e^{j2\pi f_0 t} \leftrightarrow X(f - f_0)\) ve eşlenik teoremi \(x^*(t) \leftrightarrow X^*(-f)\)):</p>
    <ul>
      <li><strong>İlk terim:</strong> \(\;\dfrac{1}{2}H_{\text{T}}(f - f_0) = \dfrac{1}{2}H_+\big((f - f_0) + f_0\big) = \dfrac{1}{2}H_+(f) = \dfrac{1}{2}\cdot 2 H(f)\varepsilon(f) = H(f)\varepsilon(f)\) \(\longrightarrow\) <strong>Pozitif bant tam geri geldi!</strong> (İşte \(2\) ile \(\frac{1}{2}\) birbirini tam götürdü!)</li>
      <li><strong>İkinci terim:</strong> \(\;\dfrac{1}{2}H_{\text{T}}^*(-f - f_0) = \dfrac{1}{2}H_+^*(-f) = H^*(-f)\varepsilon(-f)\). Reel sistemin Hermit simetrisi \(H^*(-f) = H(f)\) olduğundan bu terim tam olarak \(H(f)\varepsilon(-f)\) \(\longrightarrow\) <strong>Negatif bant da otomatik geri geldi!</strong></li>
      <li><strong>Toplam:</strong> \(\;H(f)\varepsilon(f) + H(f)\varepsilon(-f) = H(f)\big[\varepsilon(f) + \varepsilon(-f)\big] = H(f)\cdot 1 = H(f)\;\checkmark\)!</li>
    </ul>
  </div>

  <!-- SVG 1: General Bandpass -> Analytic H_+ -> Equivalent Lowpass H_T Bridge -->
  <div class="diagram-box">
    <svg id="k5-br-svg" viewBox="0 0 860 270" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bandpass sistemden analitik spektrum ve eşdeğer alçak geçiren sisteme 3 adımlı dönüşüm">
      <defs>
        <marker id="k5-br-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <marker id="k5-br-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cyan)"/>
        </marker>
        <marker id="k5-br-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-purple)"/>
        </marker>
      </defs>

      <!-- Panel 1: H(f) -->
      <rect x="8" y="10" width="256" height="205" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="136" y="31" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">1) Gerçek Bandpass: H(f)</text>
      <line x1="22" y1="162" x2="250" y2="162" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-br-arr-m)"/>
      <line x1="136" y1="186" x2="136" y2="52" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-br-arr-m)"/>
      <!-- Negative band (mirrored trapezoid/bump) -->
      <polygon points="48,162 60,114 96,126 106,162" fill="var(--accent-red)" opacity="0.24" stroke="var(--accent-red)" stroke-width="2"/>
      <!-- Positive band -->
      <polygon points="166,162 176,126 212,114 224,162" fill="var(--rwth-blue)" opacity="0.28" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <!-- Center markers -f0 and +f0 -->
      <line x1="77" y1="158" x2="77" y2="167" stroke="var(--accent-red)" stroke-width="1.8"/>
      <line x1="195" y1="158" x2="195" y2="167" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="77" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">−f₀</text>
      <text x="195" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">+f₀</text>
      <text x="136" y="181" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="246" y="177" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">f</text>
      <text x="144" y="62" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">|H(f)|</text>
      <text x="77" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">Ayna kopya</text>
      <text x="195" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">Pozitif bant</text>
      <text x="136" y="203" text-anchor="middle" font-size="10" fill="var(--text-muted)">h(t) ∈ ℝ ⇒ H(−f) = H*(f)</text>

      <!-- Arrow 1 -> 2 -->
      <line x1="266" y1="112" x2="298" y2="112" stroke="var(--accent-cyan)" stroke-width="2.6" marker-end="url(#k5-br-arr-c)"/>
      <text x="282" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">× 2ε(f)</text>

      <!-- Panel 2: H_+(f) -->
      <rect x="302" y="10" width="256" height="205" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="430" y="31" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">2) Analitik: H₊(f) = 2H(f)ε(f)</text>
      <line x1="316" y1="162" x2="544" y2="162" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-br-arr-m)"/>
      <line x1="430" y1="186" x2="430" y2="52" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-br-arr-m)"/>
      <!-- Deleted negative band ghost -->
      <polygon points="342,162 354,114 390,126 400,162" fill="none" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="4,3" opacity="0.5"/>
      <text x="371" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">SİLİNDİ (0)</text>
      <!-- Doubled positive band -->
      <polygon points="460,162 470,92 506,68 518,162" fill="var(--accent-cyan)" opacity="0.28" stroke="var(--accent-cyan)" stroke-width="2.4"/>
      <line x1="489" y1="158" x2="489" y2="167" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="489" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">+f₀</text>
      <text x="430" y="181" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="540" y="177" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">f</text>
      <text x="438" y="62" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">|H₊(f)| (2×)</text>
      <!-- Shift arrow preview -->
      <path d="M 486 58 Q 458 46 436 58" fill="none" stroke="var(--accent-purple)" stroke-width="1.8" stroke-dasharray="3,2" marker-end="url(#k5-br-arr-p)"/>
      <text x="430" y="203" text-anchor="middle" font-size="10" fill="var(--text-muted)">Yalnızca f &gt; 0 kalır; genlik 2 kat!</text>

      <!-- Arrow 2 -> 3 -->
      <line x1="560" y1="112" x2="592" y2="112" stroke="var(--accent-purple)" stroke-width="2.6" marker-end="url(#k5-br-arr-p)"/>
      <text x="576" y="96" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-purple)">f → f+f₀</text>
      <text x="576" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-purple)">(sola f₀)</text>

      <!-- Panel 3: H_T(f) -->
      <rect x="596" y="10" width="256" height="205" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="724" y="31" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">3) Eşdeğer TP: H_T(f) = H₊(f+f₀)</text>
      <line x1="610" y1="162" x2="838" y2="162" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-br-arr-m)"/>
      <line x1="724" y1="186" x2="724" y2="52" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-br-arr-m)"/>
      <!-- Baseband shifted bump around f = 0 (note asymmetric -> complex h_T(t)!) -->
      <polygon points="695,162 705,92 741,68 753,162" fill="var(--accent-purple)" opacity="0.28" stroke="var(--accent-purple)" stroke-width="2.4"/>
      <text x="724" y="181" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">0 (eski f₀)</text>
      <text x="834" y="177" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">f</text>
      <text x="732" y="62" font-size="10.5" font-weight="800" fill="var(--accent-purple)">|H_T(f)|</text>
      <text x="724" y="203" text-anchor="middle" font-size="10" fill="var(--accent-purple)">Asimetrik olabilir ⇒ h_T(t) ∈ ℂ!</text>

      <!-- Bottom Return Path Box -->
      <rect x="130" y="226" width="600" height="34" rx="9" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.6"/>
      <text x="430" y="248" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">↩ Geri Dönüş (Altın Kontrol):  h(t) = Re{ h_T(t) · e^(j2πf₀t) }  ve  g(t) = Re{ g_T(t) · e^(j2πf₀t) }</text>
    </svg>
    <div class="diagram-caption">Şekil 0.1: Herhangi bir reel Bandpass sistem \(H(f)\)’den 3 adımda Eşdeğer Alçak Geçiren Sistem (ÄTP) \(H_{\text{T}}(f)\)’ye geçiş. Dikkat: \(H_{\text{T}}(f)\) sıfır etrafında simetrik olmak zorunda değildir; bu nedenle zaman alanındaki \(h_{\text{T}}(t)\) genellikle <strong>kompleks değerli</strong> (\(\in \mathbb{C}\)) çıkar!</div>
  </div>

  <h3>0.4 Kapitel 5 Sembol ve Kısaltma Tablosu (Sıfırdan Tanımlar)</h3>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td>\(s(t),\, g(t)\)</td><td><em>Eingangs- / Ausgangssignal</em></td><td>Sürekli zamanlı giriş ve çıkış sinyalleri (RWTH IENT notasyonu)</td><td>sinyal birimi</td></tr>
        <tr><td>\(h(t),\, H(f)\)</td><td><em>Impulsantwort / Fourier-Übertragungsfunktion</em></td><td>LTI sistemin dürtü yanıtı ve Fourier transfer fonksiyonu (\(H = \mathcal{F}\{h\}\))</td><td>\(\text{s}^{-1}\) / boyutsuz</td></tr>
        <tr><td>\(h^{\text{I}}(t),\, H^{\text{I}}(f)\)</td><td><em>Inverses System</em></td><td>\(h * h^{\text{I}} = \delta(t)\) ve \(H\cdot H^{\text{I}} = 1\) sağlayan ters (yankı iptal) sistem</td><td>\(\text{s}^{-1}\) / boyutsuz</td></tr>
        <tr><td>\(\alpha,\, T\)</td><td><em>Dämpfungsfaktor / Verzögerungszeit</em></td><td>Yankı sönümleme çarpanı (boyutsuz) / Gecikme veya periyot süresi</td><td>\(1\) / \(\text{s}\)</td></tr>
        <tr><td><strong>TP / \(f_{\text{g}}\)</strong></td><td><em>Tiefpass / Grenzfrequenz</em></td><td>Alçak geçiren filtre / Geçiş bandı kesim frekansı</td><td>\(\text{Hz} = 1/\text{s}\)</td></tr>
        <tr><td><strong>BP / \(F,\, f_0\)</strong></td><td><em>Bandpass / Mitten- bzw. Bezugsfrequenz</em></td><td>Bant geçiren filtre / Taşıyıcı veya referans orta frekansı</td><td>\(\text{Hz} = 1/\text{s}\)</td></tr>
        <tr><td><strong>ÄTP / \(H_{\text{T}}(f),\, h_{\text{T}}(t)\)</strong></td><td><em>Äquivalentes Tiefpasssystem</em></td><td>\(f_0\) referanslı eşdeğer kompleks alçak geçiren sistem (\(H_{\text{T}}(f)=H_+(f+f_0)\))</td><td>boyutsuz / \(\text{s}^{-1}\)</td></tr>
        <tr><td>\(H_+(f),\, h_+(t)\)</td><td><em>Analytisches System / Spektrum</em></td><td>\(H_+(f) = 2H(f)\varepsilon(f)\): yalnızca pozitif frekanslı iki katlı spektrum</td><td>boyutsuz / \(\text{s}^{-1}\)</td></tr>
        <tr><td>\(\operatorname{si}(x)\)</td><td><em>Spaltfunktion</em> (\(\sin(x)/x\))</td><td>RWTH standart si-fonksiyonu (\(\operatorname{si}(0)=1\); içinde \(\pi\) YOKTUR!)</td><td>boyutsuz (\(1\))</td></tr>
        <tr><td>\(\operatorname{rect}(u),\, \Lambda(u)\)</td><td><em>Rechteck- / Dreieckfunktion</em></td><td>Dikdörtgen (\(|u| \le \frac{1}{2}\)’de \(1\)) / Üçgen (\((1-|u|)\operatorname{rect}(u/2)\))</td><td>boyutsuz (\(1\))</td></tr>
        <tr><td>\(S_{\text{p}}(k),\, G_{\text{p}}(k)\)</td><td><em>Fourier-Reihenkoeffizienten</em></td><td>Periyodik sinyalin \(k\). harmonik kompleks Fourier serisi katsayıları</td><td>sinyal birimi</td></tr>
        <tr><td><strong>BIBO / FIR / IIR</strong></td><td><em>Bounded-Input Bounded-Output / Finite- / Infinite Impulse Response</em></td><td>Sınırlı girişe sınırlı çıkış kararlılığı / Sonlu dürtü yanıtlı / Sonsuz dürtü yanıtlı</td><td>sistem özelliği</td></tr>
        <tr><td>\(\circ\text{—}\bullet\)</td><td><em>Fourier-Korrespondenz</em></td><td>Zaman alanı (sol, \(\circ\)) \(\leftrightarrow\) Frekans alanı (sağ, \(\bullet\)) eşlemesi</td><td>operatör</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ======================================================================
     SORU TİPİ KT-18: YANKI (ECHO) SİSTEMİ, BIBO KARARLILIK & FIR TERS SİSTEM
     Aufgabe 5.1 (a–c) + Özgün Pratik Kartı KT-18
     ====================================================================== -->
<div class="rezept-box" id="kt-18">
  <div class="rezept-title">🧪 SORU TİPİ KT-18 (Aufgabe 5.1) — Çözüm Tarifi (Rezept): Yankı (Echo) Sistemi, BIBO Kararlılık Sınırı (\(|\alpha| &lt; 1\)) &amp; FIR Ters Sistem</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Çıkış \(g(t)\)’nin kendisinin gecikmiş hâlini geri besleme olarak içerdiği bir zaman denklemi (ör. \(g(t) = s(t) \pm \alpha g(t - T)\)) verilip: (a) dürtü yanıtı \(h(t)\), (b) kararlılık aralığı / kararsızlık kanıtı ve (c) yankıyı temizleyen <span class="de-term" data-tr="Ters sistem: Bozulmayı geri alan kaskad sistem">inverses System</span> istendiğinde şu 4 adımlı tarifi izle:</p>
  <ol>
    <li><strong>Dürtü Yanıtı \(h(t)\) (İki Yoldan Biriyle):</strong> Denklemde \(s(t) = \delta(t)\) ve \(g(t) = h(t)\) yaz; \(h(t - T)\) ifadesini denklemde art arda yerine koyarak (\(\text{özyineleme}\)) sonsuz dürtü trenini \(h(t) = \sum_{k=0}^{\infty} (\pm\alpha)^k\delta(t - kT)\) çıkar. <em>Kontrol için</em> Fourier dönüşümüyle \(H(f) = \frac{1}{1 \mp \alpha e^{-j2\pi f T}}\) yaz ve geometrik seri aç!</li>
    <li><strong>BIBO Kararlılık Testi:</strong> Kausal sistemde \(\int_{-\infty}^{\infty} |h(t)|\,\mathrm{d}t = \sum_{k=0}^{\infty} |\alpha|^k\) toplamını kur. Geometrik seri yalnızca <strong>\(|\alpha| < 1\)</strong> iken \(\frac{1}{1 - |\alpha|} < \infty\) değerine yakınsar; \(|\alpha| \ge 1\) için seri \(\infty\) olur \(\implies\) <strong>BIBO kararsız (instabil)</strong>!</li>
    <li><strong>Ters Sistem \(h^{\text{I}}(t)\) (Yankı İptali):</strong> Orijinal denklemde \(s(t)\)’yi doğrudan yalnız bırak (\(s(t) = g(t) \mp \alpha g(t - T)\)) veya \(H^{\text{I}}(f) = \frac{1}{H(f)} = 1 \mp \alpha e^{-j2\pi f T}\) yaz. Ters FT hemen <strong>sonlu (2 terimli, FIR benzeri)</strong> dürtü yanıtını verir: \(h^{\text{I}}(t) = \delta(t) \mp \alpha\delta(t - T)\)!</li>
    <li><strong>Teleskopik Sağlama:</strong> \(h(t) * h^{\text{I}}(t)\) çarpımını aç ve \(k \ge 1\) terimlerinin tamamının birbirini götürüp yalnızca \(\delta(t)\) bıraktığını kontrol et!</li>
  </ol>
</div>

<!-- AUFGABE 5.1 -->
<article class="aufgabe-card" id="k5-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 5.1 (a–c) — Yankı (Echo) Modeli, Kararlılık Analizi &amp; FIR Yankı İptali</div>
    <span class="page-ref">Kitap S. 16 (PDF s. 22) • Çözüm S. 52 (PDF s. 58)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru:</strong> Yankı (<span class="de-term" data-tr="Yankı: Sesin gecikmeli ve zayıflamış yansımaları">Echo</span>) üretimi için bir model şu sistem denklemiyle verilmektedir:</p>
    \[ g(t) = s(t) + \alpha \cdot g(t - T) \]
    <p>Buna göre her yeni yansıma, çıkış \(g(t)\)’nin \(T\) saniye geciktirilmiş ve \(\alpha\) çarpanıyla zayıflatılmış (tipik olarak \(0 < \alpha < 1\)) bir geri beslemeli kopyasıdır.<br />
    <strong>a)</strong> Sistemin dürtü yanıtı (<span class="de-term" data-tr="Dürtü yanıtı: Girişe Dirac darbesi δ(t) verildiğinde elde edilen çıkış">Impulsantwort</span>) \(h(t)\)’yi bulunuz (sistem başlangıçta dinginlik hâlindedir / <span class="de-term" data-tr="Başlangıçta dinginlik hâli: t < 0 için s(t) = 0 iken g(t) = 0 olması">Ruhezustand</span>: \(t < 0\) için \(s(t) = 0\) ise \(g(t) = 0\)).<br />
    <strong>b)</strong> Sistemin \(\alpha \ge 1\) için kararsız (<span class="de-term" data-tr="Kararsız: Sınırlı girişe rağmen çıkışın sınırsız büyümesi">instabil</span>) olacağını gösteriniz.<br />
    <strong>c)</strong> Yankı iptali (<span class="de-term" data-tr="Yankı iptali / giderimi: Bozulmuş g(t)’den temiz s(t)’yi geri elde etme">Echokompensation</span>), yani \(g(t)\)’den \(s(t)\)’nin tam geri kazanımı için bir ters sistem (<span class="de-term" data-tr="Ters sistem: h * h^I = δ(t) koşulunu sağlayan sistem">inverses System</span>) belirtiniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 5</span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Girişe δ(t) uygula ve özyinelemeli yerine koyma ile h(t)’yi bul">
      <p>Dürtü yanıtı tanımı gereği girişe birim Dirac darbesi \(s(t) = \delta(t)\) uyguladığımızda çıkış \(g(t) = h(t)\) olur. Ayrıca başlangıçta dinginlik hâli (\(s(t)=0,\; t<0 \implies h(t)=0,\; t<0\)) geçerlidir. Denkleme yerleştirelim:</p>
      \[ h(t) = \delta(t) + \alpha \cdot h(t - T) \]
      <p>Sağ taraftaki \(h(t - T)\) terimini yok etmek için, bu denklemin tamamında \(t\) yerine \(t - T\) yazalım:</p>
      \[ h(t - T) = \delta(t - T) + \alpha \cdot h(t - 2T) \]
      <p>Şimdi bunu ilk denkleme yerine koyup parantezi dağıtalım:</p>
      \[
      \begin{aligned}
      h(t) &= \delta(t) + \alpha\big[\delta(t - T) + \alpha \cdot h(t - 2T)\big] \\
      &= \delta(t) + \alpha\,\delta(t - T) + \alpha^2 \cdot h(t - 2T)
      \end{aligned}
      \]
      <p>Aynı işlemi bir adım daha tekrarlayalım: \(h(t - 2T) = \delta(t - 2T) + \alpha \cdot h(t - 3T)\) yazıp yerine koyuyoruz:</p>
      \[
      \begin{aligned}
      h(t) &= \delta(t) + \alpha\,\delta(t - T) + \alpha^2\big[\delta(t - 2T) + \alpha \cdot h(t - 3T)\big] \\
      &= \delta(t) + \alpha\,\delta(t - T) + \alpha^2\,\delta(t - 2T) + \alpha^3 \cdot h(t - 3T)
      \end{aligned}
      \]
      <p>Bu örüntüyü sonsuza kadar sürdürdüğümüzde (ve herhangi bir sabit \(t \ge 0\) için \(kT > t\) olduğunda \(h(t - kT) = 0\) kausalite şartından düştüğü için) kapalı toplam biçimini elde ederiz:</p>
      \[ \boxed{h(t) = \sum_{k=0}^{\infty} \alpha^k\,\delta(t - kT)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Denklemin sağ tarafında hâlâ bilinmeyen \(h(t - T)\) olduğu için denklemi kendi içine adım adım (özyinelemeli) yerleştirdik; kausalite (\(t < 0\) için \(h(t) = 0\)) sayesinde her sonlu \(t\) anında yalnızca \(kT \le t\) olan sonlu sayıda yankı darbesi katkıda bulunur ve böylece tam dürtü yanıtı ortaya çıkar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a çapraz kontrol): Frekans alanında H(f) ve geometrik seri doğrulaması">
      <p>Aynı sonucu <strong>FT</strong> (<em>Fourier-Transformation</em>) ile de doğrulayalım. Zaman kaydırma teoremi gereği \(g(t - T) \;\circ\text{—}\bullet\; G(f)\,e^{-j2\pi f T}\) olduğundan sistem denkleminin iki yanının FT’sini alıyoruz:</p>
      \[
      \begin{aligned}
      G(f) &= S(f) + \alpha\,e^{-j2\pi f T}\,G(f) \\
      G(f) - \alpha\,e^{-j2\pi f T}\,G(f) &= S(f) \qquad (\text{Amaç } G(f)\text{’yi sola toplamak}) \\
      G(f)\left(1 - \alpha\,e^{-j2\pi f T}\right) &= S(f) \qquad (\text{Ortak çarpan } G(f)\text{ parantezine al}) \\
      H(f) = \frac{G(f)}{S(f)} &= \frac{1}{1 - \alpha\,e^{-j2\pi f T}}
      \end{aligned}
      \]
      <p>Sonsuz geometrik seri formülü \(\sum_{k=0}^{\infty} q^k = \frac{1}{1 - q}\) (\(|q| < 1\)) burada \(q = \alpha\,e^{-j2\pi f T}\) için uygulanır. Çünkü \(|e^{-j2\pi f T}| = 1\) olduğundan \(|q| = |\alpha| < 1\) şartı sağlanır:</p>
      \[ H(f) = \sum_{k=0}^{\infty} \left(\alpha\,e^{-j2\pi f T}\right)^k = \sum_{k=0}^{\infty} \alpha^k\,e^{-j2\pi f k T} \quad \bullet\text{—}\circ \quad h(t) = \sum_{k=0}^{\infty} \alpha^k\,\delta(t - kT) \quad \checkmark \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Frekans alanından transfer fonksiyonu \(H(f) = \frac{1}{1 - \alpha e^{-j2\pi f T}}\)’yi bulduk; bu ifade hem (a) şıkkındaki \(h(t)\) sonucunu bağımsız olarak doğruladı hem de (c) şıkkında ters sistemi \(H^{\text{I}}(f) = 1/H(f)\) ile tek satırda bulmamızı hazırladı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): BIBO kararlılık integrali ile α ≥ 1 için kararsızlık kanıtı">
      <p>Bir LTI sistemin <strong>BIBO</strong> (<em>Bounded-Input, Bounded-Output</em> — Sınırlı Girişe Sınırlı Çıkış) kararlı olmasının gerek ve yeter şartı, dürtü yanıtının mutlak integrallenebilir olmasıdır: \(\int_{-\infty}^{\infty} |h(t)|\,\mathrm{d}t < \infty\). Kausal sistemde \(t < 0\) için \(h(t) = 0\) olduğundan integrali \(0^-\)’dan (yani \(t = 0\)’daki \(\delta(t)\) darbesini kapsayarak) \(\infty\)’a kadar hesaplayalım:</p>
      \[
      \begin{aligned}
      \int_{-\infty}^{\infty} |h(t)|\,\mathrm{d}t &= \int_{0^-}^{\infty} \left|\sum_{k=0}^{\infty} \alpha^k\,\delta(t - kT)\right|\mathrm{d}t \\
      &= \sum_{k=0}^{\infty} |\alpha|^k \underbrace{\int_{0^-}^{\infty} \delta(t - kT)\,\mathrm{d}t}_{=\,1 \text{ (her } k \ge 0 \text{ için!)}} \\
      &= \sum_{k=0}^{\infty} |\alpha|^k
      \end{aligned}
      \]
      <p>Burada her \(k \ge 0\) darbesi birbirinden ayrı \(t = kT\) noktalarında oturduğu ve \(\delta(t - kT) \ge 0\) olduğu için mutlak değer toplamın içine tam olarak dağıtılabilir! Elde ettiğimiz seri, oranı \(q = |\alpha|\) olan bir geometrik seridir:</p>
      \[
      \int_{0^-}^{\infty} |h(t)|\,\mathrm{d}t = \sum_{k=0}^{\infty} |\alpha|^k = \begin{cases} \dfrac{1}{1 - |\alpha|} < \infty, & |\alpha| < 1 \quad (\text{BIBO kararlı}) \\[0pt] \infty, & |\alpha| \ge 1 \quad (\text{BIBO kararsız / instabil!}) \end{cases}
      \]
      <p>Özellikle sorunun sorduğu \(\alpha \ge 1\) bölgesinde (\(\alpha > 0\) iken \(|\alpha| = \alpha\) ve kararlı bölgede \(\frac{1}{1-\alpha}\)):</p>
      <ul>
        <li><strong>\(\alpha = 1\) ise:</strong> \(\sum_{k=0}^{\infty} 1^k = 1 + 1 + 1 + \dots = \infty\) (ıraksar!).</li>
        <li><strong>\(\alpha > 1\) ise:</strong> terimler \(\alpha^k \to \infty\) şeklinde üstel büyüdüğü için toplam \(\infty\) olur (ıraksar!).</li>
      </ul>
      <p>Dolayısıyla \(\boxed{\alpha \ge 1 \text{ için } \int_{-\infty}^{\infty}|h(t)|\,\mathrm{d}t = \infty \implies \text{Sistem BIBO kararsızdır (instabil)}!}\)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dirac darbelerinin ayrı zaman noktalarında oturması sayesinde mutlak değer integralini geometrik seriye indirgedik; \(\alpha = 1\) sınırının dahi neden kararsız olduğunu (\(1 + 1 + 1 + \dots = \infty\)) hiçbir boşluk bırakmadan ispatladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): Yankı iptali için ters sistem h^I(t) ve H^I(f) (İki Yoldan)">
      <p><strong>1. Yol (Doğrudan Zaman Denklemi — En Hızlı Sezgi):</strong> Verilen yankı denkleminde \(s(t)\)’yi yalnız bırakmak için her iki taraftan \(\alpha\,g(t - T)\) çıkaralım:</p>
      \[ g(t) = s(t) + \alpha\,g(t - T) \implies s(t) = g(t) - \alpha\,g(t - T) \]
      <p>Ters sistemin girişi \(g(t)\), çıkışı ise geri kazanılan \(s(t)\)’dir. Bu denklemi konvolüsyon biçiminde yazalım (\(g(t) = g(t)*\delta(t)\) ve \(g(t-T) = g(t)*\delta(t-T)\)):</p>
      \[ s(t) = g(t) * \Big[\delta(t) - \alpha\,\delta(t - T)\Big] \implies \boxed{h^{\text{I}}(t) = \delta(t) - \alpha\,\delta(t - T)} \]
      <p><strong>2. Yol (Konvolüsyon ve Frekans Alanı — Resmi Çözüm Yolu):</strong> Kaskat bağlantıda çıkışın yeniden \(s(t)\) olması için:</p>
      \[ g(t) * h^{\text{I}}(t) = s(t) * h(t) * h^{\text{I}}(t) \stackrel{!}{=} s(t) \implies h(t) * h^{\text{I}}(t) = \delta(t) \]
      <p>Fourier alanında \(H(f) \cdot H^{\text{I}}(f) = 1\) olduğundan Adım 2’de bulduğumuz \(H(f) = \frac{1}{1 - \alpha e^{-j2\pi f T}}\) ifadesinin çarpmaya göre tersini alırız:</p>
      \[ \boxed{H^{\text{I}}(f) = \frac{1}{H(f)} = 1 - \alpha\,e^{-j2\pi f T}} \quad \bullet\text{—}\circ \quad \boxed{h^{\text{I}}(t) = \delta(t) - \alpha\,\delta(t - T)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Geri beslemeli sonsuz yankı sisteminin tersinin, yalnızca tek bir gecikme bloğu ve bir çıkarma işleminden oluşan <strong>geri beslemesiz (FIR benzeri)</strong> sistem olduğunu hem zaman denkleminden hem de \(1/H(f)\)’den iki bağımsız yolla türettik!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (c sağlaması): h(t) * h^I(t) = δ(t) teleskopik konvolüsyon kanıtı">
      <p>Bulduğumuz \(h^{\text{I}}(t) = \delta(t) - \alpha\,\delta(t - T)\) sisteminin gerçekten tüm sonsuz yankı kuyruğunu sıfırladığını açık konvolüsyonla görelim (\(\delta(t - a) * \delta(t - b) = \delta(t - a - b)\) kuralı):</p>
      \[
      \begin{aligned}
      h(t) * h^{\text{I}}(t) &= \left(\sum_{k=0}^{\infty} \alpha^k\,\delta(t - kT)\right) * \Big[\delta(t) - \alpha\,\delta(t - T)\Big] \\
      &= \sum_{k=0}^{\infty} \alpha^k\,\delta(t - kT) - \sum_{k=0}^{\infty} \alpha^{k+1}\,\delta\big(t - (k+1)T\big)
      \end{aligned}
      \]
      <p>İlk toplamdan \(k = 0\) terimini (\(\alpha^0\delta(t) = \delta(t)\)) dışarı çıkaralım ve ikinci toplamda indeks kaydırması \(m = k + 1\) (\(k=0 \implies m=1\)) yapalım:</p>
      \[
      \begin{aligned}
      h(t) * h^{\text{I}}(t) &= \delta(t) + \sum_{k=1}^{\infty} \alpha^k\,\delta(t - kT) - \sum_{m=1}^{\infty} \alpha^m\,\delta(t - mT) \\
      &= \delta(t) + 0 = \delta(t) \quad \checkmark
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki sonsuz toplamın \(k \ge 1\) kuyruğunun birebir eşleşip sıfırlandığını (teleskopik iptal) kanıtlayarak yankı iptalinin kusursuz çalıştığını matematiksel olarak mühürledik.</div>
    </div>
  </div>

  <!-- SVG 2: Echo Feedback Block Diagram + FIR Inverse Cancellation + Impulse Train -->
  <div class="diagram-box">
    <svg id="k5-51-svg" viewBox="0 0 860 300" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 5.1 yankı geri besleme bloğu, FIR ters sistem blok şeması ve dürtü yanıtı">
      <defs>
        <marker id="k5-51-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="k5-51-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-green)"/>
        </marker>
        <marker id="k5-51-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)"/>
        </marker>
        <marker id="k5-51-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>

      <!-- Top Left: Echo Feedback System -->
      <rect x="8" y="8" width="414" height="142" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="215" y="28" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">a) Yankı Sistemi h(t) — Geri Beslemeli (IIR Benzeri)</text>
      <!-- Input s(t) to Summer -->
      <circle cx="40" cy="64" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="34" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">s(t)</text>
      <line x1="44" y1="64" x2="108" y2="64" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k5-51-arr-b)"/>
      <!-- Summer -->
      <circle cx="124" cy="64" r="15" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="124" y="69" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">Σ</text>
      <text x="102" y="57" font-size="11" font-weight="800" fill="var(--rwth-blue)">+</text>
      <text x="132" y="92" font-size="11" font-weight="800" fill="var(--rwth-blue)">+</text>
      <!-- Output line -->
      <line x1="139" y1="64" x2="378" y2="64" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k5-51-arr-b)"/>
      <circle cx="386" cy="64" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="394" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">g(t)</text>
      <!-- Feedback tap -->
      <circle cx="332" cy="64" r="3.5" fill="var(--rwth-blue)"/>
      <polyline points="332,64 332,116 296,116" fill="none" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k5-51-arr-b)"/>
      <!-- Delay block delta(t-T) -->
      <rect x="218" y="100" width="76" height="32" rx="6" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="256" y="121" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">δ(t − T)</text>
      <!-- Arrow from delay to alpha -->
      <line x1="218" y1="116" x2="188" y2="116" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k5-51-arr-b)"/>
      <!-- Gain alpha circle -->
      <circle cx="171" cy="116" r="14" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2"/>
      <text x="171" y="121" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-amber)">α</text>
      <!-- Return to summer -->
      <polyline points="157,116 124,116 124,81" fill="none" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#k5-51-arr-b)"/>
      <text x="215" y="145" text-anchor="middle" font-size="10" fill="var(--text-muted)">g(t) = s(t) + α·g(t − T)  ⇒  H(f) = 1 / (1 − α e^(−j2πfT))</text>

      <!-- Top Right: FIR Inverse System -->
      <rect x="438" y="8" width="414" height="142" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="645" y="28" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">c) Ters Sistem h^I(t) — Geri Beslemesiz (FIR Yankı İptali!)</text>
      <!-- Input g(t) -->
      <circle cx="472" cy="64" r="3.5" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="466" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">g(t)</text>
      <circle cx="516" cy="64" r="3.5" fill="var(--accent-green)"/>
      <line x1="476" y1="64" x2="516" y2="64" stroke="var(--accent-green)" stroke-width="2"/>
      <!-- Upper branch: gain alpha + delay delta(t-T) -> minus at Summer -->
      <line x1="516" y1="64" x2="554" y2="64" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#k5-51-arr-g)"/>
      <circle cx="570" cy="64" r="14" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2"/>
      <text x="570" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-amber)">α</text>
      <line x1="584" y1="64" x2="614" y2="64" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#k5-51-arr-g)"/>
      <rect x="616" y="48" width="76" height="32" rx="6" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="654" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">δ(t − T)</text>
      <polyline points="692,64 744,64 744,96" fill="none" stroke="var(--accent-red)" stroke-width="2" marker-end="url(#k5-51-arr-r)"/>
      <text x="756" y="92" font-size="14" font-weight="900" fill="var(--accent-red)">−</text>
      <!-- Lower direct branch -> plus at Summer -->
      <polyline points="516,64 516,114 726,114" fill="none" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#k5-51-arr-g)"/>
      <text x="719" y="106" font-size="12" font-weight="800" fill="var(--accent-green)">+</text>
      <!-- Summer -->
      <circle cx="744" cy="114" r="15" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="744" y="119" text-anchor="middle" font-size="14" font-weight="800" fill="var(--accent-green)">Σ</text>
      <!-- Output s(t) -->
      <line x1="759" y1="114" x2="812" y2="114" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#k5-51-arr-g)"/>
      <circle cx="820" cy="114" r="3.5" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="822" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">s(t)</text>
      <text x="645" y="145" text-anchor="middle" font-size="10" fill="var(--text-muted)">h^I(t) = δ(t) − α·δ(t − T)  (Her sonlu α ∈ ℝ için kararlı!)</text>

      <!-- Bottom Full Panel: Impulse response comparison (stable alpha=0.6 vs unstable alpha=1.2) -->
      <rect x="8" y="162" width="844" height="130" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="218" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">b) Kararlı (|α| &lt; 1, ör. α = 0,6): Toplam = 1/(1−α) = 2,5</text>
      <text x="642" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">b) Kararsız (α ≥ 1, ör. α = 1,2): Terimler Patlar ⇒ ∞</text>
      <line x1="430" y1="170" x2="430" y2="284" stroke="var(--border)" stroke-width="1.3" stroke-dasharray="4,3"/>

      <!-- Left axis (stable) -->
      <line x1="34" y1="264" x2="404" y2="264" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-51-arr-m)"/>
      <line x1="68" y1="274" x2="68" y2="196" stroke="var(--text-muted)" stroke-width="1.2"/>
      <!-- Impulses k=0..5 for alpha=0.6: heights 56, 33.6, 20.2, 12.1, 7.3 -->
      <line x1="68" y1="264" x2="68" y2="208" stroke="var(--accent-green)" stroke-width="2.6" marker-end="url(#k5-51-arr-g)"/>
      <line x1="128" y1="264" x2="128" y2="230" stroke="var(--accent-green)" stroke-width="2.4" marker-end="url(#k5-51-arr-g)"/>
      <line x1="188" y1="264" x2="188" y2="244" stroke="var(--accent-green)" stroke-width="2.2" marker-end="url(#k5-51-arr-g)"/>
      <line x1="248" y1="264" x2="248" y2="252" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#k5-51-arr-g)"/>
      <line x1="308" y1="264" x2="308" y2="257" stroke="var(--accent-green)" stroke-width="1.8" marker-end="url(#k5-51-arr-g)"/>
      <text x="68" y="202" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">1</text>
      <text x="128" y="224" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">α</text>
      <text x="188" y="238" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">α²</text>
      <text x="248" y="246" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">α³</text>
      <text x="352" y="254" font-size="13" font-weight="800" fill="var(--accent-green)">…</text>
      <text x="68" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="128" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">T</text>
      <text x="188" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">2T</text>
      <text x="248" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">3T</text>
      <text x="308" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">4T</text>
      <text x="402" y="279" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--text)">t</text>

      <!-- Right axis (unstable) -->
      <line x1="454" y1="264" x2="826" y2="264" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-51-arr-m)"/>
      <line x1="488" y1="274" x2="488" y2="196" stroke="var(--text-muted)" stroke-width="1.2"/>
      <!-- Impulses k=0..4 growing: heights 30, 36, 43, 52, 62 -->
      <line x1="488" y1="264" x2="488" y2="234" stroke="var(--accent-red)" stroke-width="2.4" marker-end="url(#k5-51-arr-r)"/>
      <line x1="548" y1="264" x2="548" y2="228" stroke="var(--accent-red)" stroke-width="2.4" marker-end="url(#k5-51-arr-r)"/>
      <line x1="608" y1="264" x2="608" y2="221" stroke="var(--accent-red)" stroke-width="2.5" marker-end="url(#k5-51-arr-r)"/>
      <line x1="668" y1="264" x2="668" y2="212" stroke="var(--accent-red)" stroke-width="2.6" marker-end="url(#k5-51-arr-r)"/>
      <line x1="728" y1="264" x2="728" y2="202" stroke="var(--accent-red)" stroke-width="2.8" marker-end="url(#k5-51-arr-r)"/>
      <text x="488" y="228" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">1</text>
      <text x="548" y="222" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">α</text>
      <text x="608" y="215" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">α²</text>
      <text x="668" y="206" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">α³</text>
      <text x="728" y="196" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">α⁴ ↗ ∞</text>
      <text x="488" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="548" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">T</text>
      <text x="608" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">2T</text>
      <text x="668" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">3T</text>
      <text x="728" y="279" text-anchor="middle" font-size="10" fill="var(--text-muted)">4T</text>
      <text x="824" y="279" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--text)">t</text>
    </svg>
    <div class="diagram-caption">Şekil 5.1 (Aufgabe 5.1): Sol üstte geri beslemeli yankı sistemi \(h(t)\); sağ üstte sonsuz yankıyı tek adımda iptal eden geri beslemesiz ters sistem \(h^{\text{I}}(t) = \delta(t) - \alpha\delta(t-T)\); altta \(|\alpha| < 1\) (sönümleyen, kararlı) ile \(\alpha \ge 1\) (büyüyen, kararsız) dürtü yanıtları. <a href="#klab-echo-bp" onclick="goKguSec('sec-k-labs-quiz','klab-echo-bp');return false"><strong>🧪 Lab K3’te \(\alpha\) sürgüsüyle canlı dene →</strong></a></div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>1) \(\alpha = 0\) koyalım (hiç yankı yok!): \(h(t) = \delta(t)\), \(H(f) = 1\), \(\int |h(t)|\,\mathrm{d}t = \frac{1}{1-0} = 1 < \infty\) ve ters sistem \(h^{\text{I}}(t) = \delta(t)\). Mükemmel tutarlılık ✓!<br />
    2) Ters sistemin kendisi kararlı mı? \(\int_{-\infty}^{\infty} |h^{\text{I}}(t)|\,\mathrm{d}t = 1 + |\alpha| < \infty\) — her sonlu \(\alpha \in \mathbb{R}\) için (hatta orijinal sistemin kararsız olduğu \(\alpha = 2\) durumunda bile!) ters sistem daima <strong>BIBO kararlıdır</strong> ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(\alpha = 1\) Sınırı Kararlı Değildir!</div>
    <p>Öğrenciler bazen “\(\alpha = 1\) iken darbeler büyümüyor, hep \(1\) kalıyor, o hâlde kararlıdır” yanılgısına düşer! Oysa BIBO kararlılık için dürtü yanıtının <strong>mutlak alanı (toplamı)</strong> sonlu olmalıdır: \(\sum_{k=0}^{\infty} 1 = \infty\). Nitekim girişe sınırlı bir basamak \(s(t) = \varepsilon(t)\) verirsen, çıkış her \(T\) saniyede \(+1\) artarak \(g(t) \to \infty\) şeklinde patlar! Yani \(\alpha = 1\) kesinlikle <strong>kararsızdır</strong>!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU KT-18 -->
<div class="practice-card" id="kt18-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-18 (Aufgabe 5.1 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">Ters Fazlı Yankı • BIBO Kararlılık • FIR Ters Sistem</span>
  </div>
  <p>Bir stüdyo akustik yansıma kanalı, her yansımada işaret tersleyen (faz çeviren) şu geri beslemeli denklemle modellensin (başlangıçta dinginlik hâli: \(t < 0\) için \(s(t) = 0 \implies g(t) = 0\)):</p>
  \[ g(t) = s(t) - \beta \cdot g(t - T_0), \qquad T_0 = 0{,}2\text{ s}, \quad \beta \in \mathbb{R} \]
  <p><strong>a)</strong> Sistemin dürtü yanıtı \(h(t)\)’yi ve (var olduğu bölgede) Fourier transfer fonksiyonu \(H(f)\)’yi belirleyiniz.<br />
  <strong>b)</strong> Sistemin hangi reel \(\beta\) değerleri için <strong>BIBO</strong> kararlı olduğunu integral testiyle kanıtlayınız; \(\beta = 0{,}6\) için hem \(\int_{-\infty}^{\infty} |h(t)|\,\mathrm{d}t\) değerini hem de <strong>DC</strong> (<em>Direct Current</em> — sıfır frekans, \(f = 0\)) kazancı \(H(0)\)’ı hesaplayınız.<br />
  <strong>c)</strong> Yankıyı tamamen gideren ters sistemin \(h^{\text{I}}(t)\) ve \(H^{\text{I}}(f)\) ifadelerini bulunuz; \(h(t) * h^{\text{I}}(t) = \delta(t)\) olduğunu açık konvolüsyonla doğrulayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Denklemde \(s(t) = \delta(t)\) koy ve \(h(t) = \delta(t) - \beta h(t - T_0)\) ifadesini 2–3 kez kendi içine yerleştir; her adımda \((-\beta)\) çarpanı geldiğine dikkat et! (b) Mutlak değer alırken \(|-\beta|^k = |\beta|^k\) olur, işaret kaybolur; ama \(H(0) = \int h(t)\,\mathrm{d}t\) hesabında işaretler kalır!</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(\sum_{k=0}^{\infty} q^k = \frac{1}{1 - q}\) formülünde \(q = -\beta e^{-j2\pi f T_0}\) koyduğunda paydada \(1 - (-\beta e^{-j2\pi f T_0}) = 1 + \beta e^{-j2\pi f T_0}\) oluşur. (c) \(s(t) = g(t) + \beta g(t - T_0)\) eşitliğinden doğrudan \(h^{\text{I}}(t)\)’yi oku!</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(h(t) = \sum_{k=0}^{\infty} (-\beta)^k \delta(t - k T_0)\), \(H(f) = \frac{1}{1 + \beta e^{-j2\pi f T_0}}\). (b) Kararlılık şartı \(|\beta| < 1\); \(\beta = 0{,}6\) için \(\int |h(t)|\,\mathrm{d}t = 2{,}5\), ancak \(H(0) = \frac{5}{8} = 0{,}625\). (c) \(h^{\text{I}}(t) = \delta(t) + \beta\delta(t - T_0)\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-18)</summary>
    <div class="sol-body">
      <p><strong>a) Dürtü Yanıtı \(h(t)\) ve \(H(f)\):</strong> Girişe \(s(t) = \delta(t)\) verelim: \(h(t) = \delta(t) - \beta h(t - T_0)\). Özyinelemeli olarak yerine koyalım:</p>
      \[
      \begin{aligned}
      h(t) &= \delta(t) - \beta\big[\delta(t - T_0) - \beta h(t - 2T_0)\big] \\
      &= \delta(t) - \beta\,\delta(t - T_0) + \beta^2\,\delta(t - 2T_0) - \beta^3\,\delta(t - 3T_0) + \dots \\
      &= \boxed{\sum_{k=0}^{\infty} (-\beta)^k\,\delta(t - k T_0)}
      \end{aligned}
      \]
      <p>Frekans alanında \(G(f) = S(f) - \beta e^{-j2\pi f T_0} G(f) \implies G(f)(1 + \beta e^{-j2\pi f T_0}) = S(f)\):</p>
      \[ \boxed{H(f) = \frac{1}{1 + \beta\,e^{-j2\pi f T_0}}} \qquad (|\beta| < 1 \text{ için}) \]

      <p><strong>b) BIBO Kararlılık ve \(\beta = 0{,}6\) Kontrolü:</strong></p>
      \[ \int_{-\infty}^{\infty} |h(t)|\,\mathrm{d}t = \sum_{k=0}^{\infty} \big|(-\beta)^k\big| \int_{-\infty}^{\infty} \delta(t - k T_0)\,\mathrm{d}t = \sum_{k=0}^{\infty} |\beta|^k = \begin{cases} \dfrac{1}{1 - |\beta|} < \infty, & |\beta| < 1 \\ \infty, & |\beta| \ge 1 \end{cases} \]
      <p>Dolayısıyla sistem ancak ve ancak <strong>\(\boxed{-1 < \beta < 1}\)</strong> için BIBO kararlıdır.<br />
      \(\beta = 0{,}6\) için mutlak integral ve DC kazancı (dikkat: ikisi farklı çıkar!):</p>
      \[ \int_{-\infty}^{\infty} |h(t)|\,\mathrm{d}t = \frac{1}{1 - 0{,}6} = \frac{1}{0{,}4} = \boxed{2{,}5}, \qquad H(0) = \frac{1}{1 + 0{,}6\cdot e^{0}} = \frac{1}{1{,}6} = \boxed{\frac{5}{8} = 0{,}625} \]

      <p><strong>c) Ters Sistem ve Konvolüsyon Sağlaması:</strong> Orijinal denklemde \(s(t)\)’yi çekelim: \(s(t) = g(t) + \beta g(t - T_0)\). Buradan:</p>
      \[ \boxed{h^{\text{I}}(t) = \delta(t) + \beta\,\delta(t - T_0)}, \qquad \boxed{H^{\text{I}}(f) = 1 + \beta\,e^{-j2\pi f T_0}} \]
      <p>Konvolüsyon sağlaması (\(m = k + 1\) kaydırmasıyla):</p>
      \[
      \begin{aligned}
      h(t) * h^{\text{I}}(t) &= \sum_{k=0}^{\infty} (-\beta)^k\,\delta(t - k T_0) + \beta\sum_{k=0}^{\infty} (-\beta)^k\,\delta\big(t - (k+1)T_0\big) \\
      &= \delta(t) + \sum_{m=1}^{\infty} \Big[(-\beta)^m + \beta(-\beta)^{m-1}\Big]\delta(t - m T_0) = \delta(t) + 0 = \delta(t) \quad \checkmark
      \end{aligned}
      \]
      <p>Çünkü \((-\beta)^m = (-\beta)\cdot(-\beta)^{m-1} = -\beta(-\beta)^{m-1}\) olduğundan köşeli parantez her \(m \ge 1\) için tam sıfırdır ✓!</p>
    </div>
  </details>
</div>

<!-- ======================================================================
     SORU TİPİ KT-19: İDEAL ALÇAK GEÇİREN (TP), si²·cos SENTEZİ & GİRİŞ GERİ BULMA
     Aufgabe 5.2, 5.3, 5.4, 5.5 (a–d) + Özgün Pratik Kartı KT-19
     ====================================================================== -->
<div class="rezept-box" id="kt-19">
  <div class="rezept-title">🧪 SORU TİPİ KT-19 (Aufgabe 5.2, 5.3, 5.4, 5.5) — Çözüm Tarifi (Rezept): İdeal Alçak Geçiren (TP) Filtreleme, \(\operatorname{si}^2\cos\) Sentezi &amp; Giriş Geri Bulma</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> İdeal bir alçak geçiren (<strong>TP</strong> — <em>Tiefpass</em>) filtreden periyodik veya sürekli bir sinyal geçirildiğinde (5.2, 5.5), \(\frac{\sin^2(\cdot)\cos(\cdot)}{(\cdot)^2}\) gibi bir \(H(f)\)’nin ters FT’si istendiğinde (5.3) ya da bilinen \(H(f)\) ve çıkış \(g(t)\)’den giriş \(s(t)\) geri bulunduğunda (5.4) şu 4 altın adımı uygula:</p>
  <ol>
    <li><strong>Her Zaman Önce Frekans Alanına Geç (\(H(f)\) Çıkar!):</strong> Dürtü yanıtı \(h(t) = A\operatorname{si}[B(t - t_0)]\) verildiyse hemen \(2\pi f_{\text{g}} = B \implies f_{\text{g}} = \frac{B}{2\pi}\) kesim frekansını, kazanç katsayısını ve \(e^{-j2\pi f t_0}\) doğrusal faz (saf gecikme) çarpanını açıkça yaz!</li>
    <li><strong>Giriş Spektrumunu Geçiş Bandıyla Kıyasla:</strong>
      <ul>
        <li><em>Periyodik giriş (\(T\) periyotlu):</em> Temel frekans \(f_0 = \frac{1}{T}\). Her \(k\). harmonik \(|k| f_0 \le f_{\text{g}}\) ise geçer, \(|k| f_0 > f_{\text{g}}\) ise sıfırlanır!</li>
        <li><em>Aperiodik giriş (\(S(f)\)):</em> Eğer \(S(f)\)’nin tüm destek aralığı \([-f_{\text{g}}, +f_{\text{g}}]\) içinde kalıyorsa sinyal <strong>bozulmadan</strong> geçer: \(g(t) = \text{Kazanç}\cdot s(t - t_0)\)!</li>
      </ul>
    </li>
    <li><strong>\(\operatorname{si}^2 \cdot \cos\) Çarpımını Konvolüsyonla Çöz (5.3):</strong> Paydayı sinüsün içiyle eşleştir (katsayı karesini unutma!), \(\operatorname{si}^2(\pi f T) \leftrightarrow \frac{1}{T}\Lambda(t/T)\) ve \(\cos(2\pi f t_0) \leftrightarrow \frac{1}{2}[\delta(t+t_0) + \delta(t-t_0)]\) çiftlerini zaman alanında konvolüsyona sok!</li>
    <li><strong>Giriş Geri Bulma (Dekonvolüsyon — 5.4):</strong> \(G(f) = S(f)H(f)\) ilişkisinde önce \(G(f)\)’yi <em>tek ortak kesir</em> hâline getir, sonra \(S(f) = \frac{G(f)}{H(f)}\) bölmesinde ortak çarpanı sadeleştirip ters FT al!</li>
  </ol>
</div>

<!-- AUFGABE 5.2 -->
<article class="aufgabe-card" id="k5-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 5.2 — İdeal Alçak Geçiren Filtreden Bozulmadan Geçen Periyodik Sinyal</div>
    <span class="page-ref">Kitap S. 16 (PDF s. 22) • Çözüm S. 52 (PDF s. 58)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru:</strong> İdeal bir alçak geçiren filtrenin (<span class="de-term" data-tr="İdeal alçak geçiren filtre: |f| ≤ f_g için 1, |f| > f_g için 0 olan filtre">ideales Tiefpass-Filter</span>) kesim frekansı \(f_{\text{g}} = 50\)’dir. Periyodu \(T = \dfrac{1}{6}\) olan periyodik bir \(s(t)\) sinyali bu sisteme uygulanmaktadır. Çıkışta \(g(t) = s(t)\) sinyali gözlenmektedir. Giriş sinyalinin hangi <strong>Fourier serisi katsayıları</strong> (<span class="de-term" data-tr="Fourier serisi katsayıları: Periyodik sinyalin k. harmoniğinin kompleks genliği S_p(k)">Fourier-Reihenkoeffizienten</span>) \(S_{\text{p}}(k)\) <strong>kesinlikle \(= 0\)</strong>’dır?</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 3</span>
    </div>

    <div class="step-item" data-step-title="Adım 1: Temel frekans f₀’ı hesapla ve s(t)’nin Fourier serisini yaz">
      <p>Periyodu \(T = \frac{1}{6}\) olan bir periyodik sinyalin temel frekansı (<span class="de-term" data-tr="Temel frekans: Periyodun çarpmaya göre tersi, f₀ = 1/T">Grundfrequenz</span>):</p>
      \[ f_0 = \frac{1}{T} = \frac{1}{1/6} = 6 \]
      <p>Bu periyodik sinyalin kompleks <strong>FR</strong> (<em>Fourier-Reihe</em> — Fourier Serisi) açılımı, frekansları \(f_k = k f_0 = 6k\) (\(k \in \mathbb{Z}\)) olan harmoniklerin toplamıdır:</p>
      \[ s(t) = \sum_{k=-\infty}^{\infty} S_{\text{p}}(k)\,e^{j 2\pi k f_0 t} = \sum_{k=-\infty}^{\infty} S_{\text{p}}(k)\,e^{j 2\pi (6k) t} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Periyodik bir sinyalin spektrumu yalnızca temel frekans \(f_0\)’ın tam sayı katlarında (\(k f_0\)) çizgilerden oluşur; hangi çizgilerin filtreden geçip hangilerinin kesileceğini bulmak için önce \(f_0 = 6\) değerini hesapladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: İdeal TP çıkışını kur ve g(t) = s(t) eşitliğini katsayılara uygula">
      <p>İdeal alçak geçiren filtrenin transfer fonksiyonu (gecikmesiz, kazancı \(1\)):</p>
      \[ H(f) = \operatorname{rect}\!\left(\frac{f}{2 f_{\text{g}}}\right) = \begin{cases} 1, & |f| \le f_{\text{g}} = 50 \\ 0, & |f| > f_{\text{g}} = 50 \end{cases} \]
      <p>Bir LTI sistem, \(e^{j 2\pi k f_0 t}\) kompleks üstelini yalnızca \(H(k f_0)\) sayısıyla çarpar; dolayısıyla çıkış sinyalinin Fourier serisi katsayıları \(G_{\text{p}}(k) = S_{\text{p}}(k)\cdot H(k f_0)\) olur:</p>
      \[ g(t) = \sum_{k=-\infty}^{\infty} \underbrace{S_{\text{p}}(k) \cdot H(k f_0)}_{=\,G_{\text{p}}(k)}\,e^{j 2\pi k f_0 t} \]
      <p>Çıkışta tam olarak \(g(t) = s(t)\) gözlendiğine göre, Fourier serisinin tekliği gereği <em>her</em> \(k \in \mathbb{Z}\) için \(G_{\text{p}}(k) = S_{\text{p}}(k)\) olmalıdır:</p>
      \[ S_{\text{p}}(k) \cdot H(k f_0) = S_{\text{p}}(k) \qquad \forall\, k \in \mathbb{Z} \]
      <ul>
        <li>\(|k f_0| \le f_{\text{g}}\) iken \(H(k f_0) = 1 \implies S_{\text{p}}(k) \cdot 1 = S_{\text{p}}(k)\) her değerde sağlanır (bu katsayılar sıfır <em>olmak zorunda değildir</em>!).</li>
        <li>\(|k f_0| > f_{\text{g}}\) iken \(H(k f_0) = 0 \implies S_{\text{p}}(k) \cdot 0 = 0 = S_{\text{p}}(k)\) <strong>zorunlu olur!</strong></li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Filtre, durdurma bandındaki (\(|k f_0| > 50\)) herhangi bir harmoniği sıfırlardı; buna rağmen çıkışta sinyal eksiksiz aynen çıktığına göre girişte o frekanslarda baştan beri hiçbir bileşen yokmuş (\(S_{\text{p}}(k) = 0\))!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: |k|·f₀ > f_g eşitsizliğini tam sayılar için çöz">
      <p>Durdurma bandı koşuluna \(f_0 = 6\) ve \(f_{\text{g}} = 50\) değerlerini yerleştirip \(|k|\)’yı yalnız bırakalım (iki tarafı pozitif \(6\) sayısına bölüyoruz, eşitsizlik yön değiştirmez):</p>
      \[
      \begin{aligned}
      |k| \cdot f_0 &> f_{\text{g}} \\
      |k| \cdot 6 &> 50 \\
      |k| &> \frac{50}{6} = \frac{25}{3} = 8{,}\overline{3}
      \end{aligned}
      \]
      <p>\(k\) bir tam sayı (\(k \in \mathbb{Z}\)) olduğundan sınır değerlerini tek tek kontrol edelim:</p>
      <ul>
        <li>\(|k| = 8 \implies |k|\cdot f_0 = 8 \cdot 6 = 48 \le 50\) (geçiş bandında \(\implies S_{\text{p}}(\pm 8)\) sıfır <em>olmak zorunda değil</em>!).</li>
        <li>\(|k| = 9 \implies |k|\cdot f_0 = 9 \cdot 6 = 54 > 50\) (durdurma bandında \(\implies S_{\text{p}}(\pm 9)\) <strong>kesinlikle sıfır</strong>!).</li>
      </ul>
      <p>Kesin sonuç:</p>
      \[ \boxed{S_{\text{p}}(k) = 0 \quad \text{für } |k| > 8 \qquad (\text{eşdeğeri: } |k| \ge 9)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(50/6 = 8{,}33\dots\) rasyonel sınırından büyük ilk tam sayının \(9\) olduğunu gösterdik ve negatif frekans harmoniklerini de kapsamak için sonucu mutlaka mutlak değerle \(|k| > 8\) şeklinde yazdık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Eğer girişte \(k = 9\) harmoniği (ör. \(\cos(2\pi \cdot 54 t)\)) bulunsaydı, \(54\text{ Hz} > 50\text{ Hz}\) olduğundan filtre bu bileşeni silecekti ve \(g(t) \neq s(t)\) olacaktı. Buna karşın \(k = 8\) (\(48\text{ Hz} \le 50\text{ Hz}\)) harmoniği geçiş bandında olduğundan \(s(t) = \cos(2\pi \cdot 48 t)\) seçilse bile \(g(t) = s(t)\) sağlanır; yani \(S_{\text{p}}(\pm 8) = 0\) olmak zorunda değildir ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): “\(k > 8\)” Yazma — Mutlak Değeri (\(|k| > 8\)) Unutma!</div>
    <p>Kompleks Fourier serisi \(k = -\infty\)’dan \(+\infty\)’a gider! Yalnızca \(k > 8\) yazarsan \(k = -9, -10, \dots\) negatif harmoniklerini atlamış olursun ve RWTH sınavında puan kırılır. Doğru yazım daima <strong>\(|k| > 8\)</strong> (veya \(|k| \ge 9\)) şeklindedir.</p>
  </div>
</article>

<!-- AUFGABE 5.3 -->
<article class="aufgabe-card" id="k5-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 5.3 — \(H(f) = \dfrac{\sin^2(6\pi f)\cdot\cos(2\pi f)}{(2\pi f)^2}\) Transfer Fonksiyonundan Dürtü Yanıtı \(h(t)\)</div>
    <span class="page-ref">Kitap S. 16 (PDF s. 22) • Çözüm S. 52 (PDF s. 58)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru:</strong> Aşağıdaki Fourier transfer fonksiyonuna (<span class="de-term" data-tr="Fourier transfer fonksiyonu: Sistemin frekans cevabı H(f) = F{h(t)}">Fourier-Übertragungsfunktion</span>) sahip LTI sistemin dürtü yanıtı \(h(t)\)’yi belirleyiniz:</p>
    \[ H(f) = \frac{\sin^2(6\pi f) \cdot \cos(2\pi f)}{(2\pi f)^2} \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 5</span>
    </div>

    <div class="step-item" data-step-title="Adım 1: Paydayı (6πf)² yapıp H(f)’yi 9·si²(6πf)·cos(2πf) biçimine getir">
      <p>RWTH \(\operatorname{si}(x) = \frac{\sin(x)}{x}\) tanımını kullanabilmek için sinüsün içindeki \(6\pi f\) ifadesinin aynısının paydada da karesi olarak \((6\pi f)^2\) bulunması gerekir. Şu an paydada \((2\pi f)^2\) var. Aradaki oranı karesiyle birlikte dikkatle hesaplayalım:</p>
      \[ 6\pi f = 3 \cdot (2\pi f) \implies (6\pi f)^2 = 3^2 \cdot (2\pi f)^2 = 9 \cdot (2\pi f)^2 \]
      <p>Eşitliğin değerini bozmamak için kesrin hem payını hem paydasını <strong>\(9\)</strong> ile çarpalım:</p>
      \[
      \begin{aligned}
      H(f) &= \frac{9 \cdot \sin^2(6\pi f)}{9 \cdot (2\pi f)^2} \cdot \cos(2\pi f) \\
      &= 9 \cdot \frac{\sin^2(6\pi f)}{(6\pi f)^2} \cdot \cos(2\pi f) \\
      &= 9 \cdot \left(\frac{\sin(6\pi f)}{6\pi f}\right)^2 \cdot \cos(2\pi f) \\
      &= \boxed{9\,\operatorname{si}^2(6\pi f) \cdot \cos(2\pi f)}
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\sin^2(6\pi f)/(2\pi f)^2\) kesrini standart Fourier tablosundaki \(\operatorname{si}^2(\pi f T)\) biçimine çevirmek için paydayı \(3^2 = 9\) ile genişlettik; katsayıyı \(3\) değil \(9\) olarak çıkardık çünkü parantez <em>karesi</em> alınıyor!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Tek si(6πf) çarpanının ters Fourier dönüşümünü sıfırdan belirle">
      <p>Temel dikdörtgen–si Fourier çiftini yazalım (genişliği \(T\) olan dikdörtgen):</p>
      \[ \operatorname{rect}\!\left(\frac{t}{T}\right) \quad \circ\text{—}\bullet \quad T\,\operatorname{si}(\pi f T) \]
      <p>İki tarafı \(T > 0\) ile bölersek \(\operatorname{si}(\pi f T)\) yalnız kalır:</p>
      \[ \frac{1}{T}\operatorname{rect}\!\left(\frac{t}{T}\right) \quad \circ\text{—}\bullet \quad \operatorname{si}(\pi f T) \]
      <p>Bizim ifademizde \(\operatorname{si}(6\pi f) = \operatorname{si}(\pi f \cdot 6)\) olduğundan <strong>\(T = 6\)</strong>’dır! Yerine koyalım:</p>
      \[ \frac{1}{6}\operatorname{rect}\!\left(\frac{t}{6}\right) \quad \circ\text{—}\bullet \quad \operatorname{si}(6\pi f) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{si}^2(6\pi f) = \operatorname{si}(6\pi f)\cdot\operatorname{si}(6\pi f)\) çarpımını zaman alanında konvolüsyona çevirebilmek için önce tek bir \(\operatorname{si}(6\pi f)\) çarpanının zaman karşılığını bulduk.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Çarpım → Konvolüsyon Teoremiyle si²(6πf)’nin ters FT’sini (üçgen Λ) hesapla">
      <p>Frekans alanındaki çarpma, zaman alanında konvolüsyon (<span class="de-term" data-tr="Konvolüsyon teoremi: Frekans çarpımı zaman konvolüsyonudur">Faltungssatz</span>) demektir:</p>
      \[ \operatorname{si}^2(6\pi f) = \operatorname{si}(6\pi f) \cdot \operatorname{si}(6\pi f) \quad \bullet\text{—}\circ \quad \frac{1}{6}\operatorname{rect}\!\left(\frac{t}{6}\right) * \frac{1}{6}\operatorname{rect}\!\left(\frac{t}{6}\right) \]
      <p>Sabit katsayıları konvolüsyonun dışına alalım (\(\frac{1}{6} \cdot \frac{1}{6} = \frac{1}{36}\)):</p>
      \[ \frac{1}{36}\left[\operatorname{rect}\!\left(\frac{t}{6}\right) * \operatorname{rect}\!\left(\frac{t}{6}\right)\right] \]
      <p>Şimdi genişliği \(6\) (\([-3, +3]\)), yüksekliği \(1\) olan iki özdeş dikdörtgenin konvolüsyonunu sıfırdan kuralım: İki darbe \(t = -6\)’da birbirine değmeye başlar, \(t = 0\)’da tamamen üst üste biner (örtüşme alanı \(\int_{-3}^{3} 1\cdot 1\,\mathrm{d}\tau = 6\) = üçgenin tepe değeri!), ve \(t = +6\)’da tamamen ayrılır. Bu tam olarak yüksekliği \(6\), tabanı \([-6, +6]\) olan RWTH üçgen fonksiyonudur (\(\Lambda(u) = (1-|u|)\operatorname{rect}(u/2)\)):</p>
      \[ \operatorname{rect}\!\left(\frac{t}{6}\right) * \operatorname{rect}\!\left(\frac{t}{6}\right) = 6\,\Lambda\!\left(\frac{t}{6}\right) \]
      <p>Baştaki \(\frac{1}{36}\) ile çarpıp sadeleştirelim ve ardından Adım 1’deki \(9\) katsayısını ekleyelim:</p>
      \[
      \begin{aligned}
      \mathcal{F}^{-1}\!\left\{\operatorname{si}^2(6\pi f)\right\} &= \frac{1}{36} \cdot 6\,\Lambda\!\left(\frac{t}{6}\right) = \frac{1}{6}\,\Lambda\!\left(\frac{t}{6}\right) \\
      \mathcal{F}^{-1}\!\left\{9\,\operatorname{si}^2(6\pi f)\right\} &= 9 \cdot \frac{1}{6}\,\Lambda\!\left(\frac{t}{6}\right) = \frac{9}{6}\,\Lambda\!\left(\frac{t}{6}\right) = \frac{3}{2}\,\Lambda\!\left(\frac{t}{6}\right)
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki özdeş dikdörtgenin konvolüsyonunun üçgen (\(\Lambda\)) verdiğini sıfırdan türeterek \(9\,\operatorname{si}^2(6\pi f) \;\bullet\text{—}\circ\; \frac{3}{2}\Lambda(t/6)\) ara sonucuna ulaştık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: cos(2πf) çarpanını Euler formülüyle iki Dirac darbesine çevir">
      <p>Kalan ikinci çarpan olan \(\cos(2\pi f)\) ifadesini <strong>Euler özdeşliği</strong> (\(\cos\varphi = \frac{e^{j\varphi} + e^{-j\varphi}}{2}\)) ile kompleks üstellere ayıralım:</p>
      \[ \cos(2\pi f) = \frac{1}{2}\,e^{+j2\pi f \cdot 1} + \frac{1}{2}\,e^{-j2\pi f \cdot 1} \]
      <p>Zaman kaydırma çifti \(\delta(t - t_0) \;\circ\text{—}\bullet\; e^{-j2\pi f t_0}\) gereği \(e^{+j2\pi f \cdot 1} \;\bullet\text{—}\circ\; \delta(t + 1)\) ve \(e^{-j2\pi f \cdot 1} \;\bullet\text{—}\circ\; \delta(t - 1)\) olur:</p>
      \[ \cos(2\pi f) \quad \bullet\text{—}\circ \quad \frac{1}{2}\,\delta(t + 1) + \frac{1}{2}\,\delta(t - 1) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Frekans alanındaki \(\cos(2\pi f)\) çarpanı zaman alanında iki adet Dirac darbesine dönüştü; böylece son konvolüsyon sadece üçgeni \(\pm 1\) saniye sağa ve sola kaydırmaktan ibaret kalacak!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5: İki parçayı konvolüsyonla birleştir ve h(t)’yi bul">
      <p>Şimdi \(H(f) = \big[9\,\operatorname{si}^2(6\pi f)\big] \cdot \big[\cos(2\pi f)\big]\) çarpımını zaman alanında konvolüsyon olarak yazıyoruz:</p>
      \[
      \begin{aligned}
      h(t) &= \left[\frac{3}{2}\,\Lambda\!\left(\frac{t}{6}\right)\right] * \left[\frac{1}{2}\,\delta(t + 1) + \frac{1}{2}\,\delta(t - 1)\right]
      \end{aligned}
      \]
      <p>Konvolüsyonun doğrusallığını ve Dirac kaydırma özelliğini (\(x(t) * \delta(t \pm 1) = x(t \pm 1)\)) uygulayalım; katsayılar \(\frac{3}{2} \cdot \frac{1}{2} = \frac{3}{4}\) olur:</p>
      \[ \boxed{h(t) = \frac{3}{4}\left[\Lambda\!\left(\frac{t + 1}{6}\right) + \Lambda\!\left(\frac{t - 1}{6}\right)\right]} \]
      <p><strong>Grafik için anahtar noktalar (toplamın ilginç düz tepesi!):</strong><br />
      • Sol üçgen \(\frac{3}{4}\Lambda\!\left(\frac{t+1}{6}\right)\): taban \([-7, +5]\), tepe \(t = -1\)’de \(\frac{3}{4} = 0{,}75\).<br />
      • Sağ üçgen \(\frac{3}{4}\Lambda\!\left(\frac{t-1}{6}\right)\): taban \([-5, +7]\), tepe \(t = +1\)’de \(\frac{3}{4} = 0{,}75\).<br />
      • Toplam \(h(t)\): \(t = \pm 7\)’de \(0\); \(t = \pm 5\)’te \(\frac{1}{4} = 0{,}25\); \(t \in [-1, +1]\) boyunca <strong>tam düz plato</strong> \(\frac{3}{4} + \frac{1}{2} = \frac{5}{4} = 1{,}25\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dirac darbeleriyle konvolüsyonun sadece kopyala-kaydır işlemi olduğunu kullanarak sonucu tek satırda kapattık ve iki üçgenin \([-1, +1]\) aralığında zıt eğimlerinin birbirini dengeleyerek \(1{,}25\) yüksekliğinde düz bir tepe oluşturduğunu gördük!</div>
    </div>
  </div>

  <!-- SVG 3: Two Shifted Triangles and Their Sum h(t) for Aufgabe 5.3 -->
  <div class="diagram-box">
    <svg id="k5-53-svg" viewBox="0 0 840 275" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 5.3 iki kaydırılmış üçgen ve toplam dürtü yanıtı h(t) grafiği">
      <defs>
        <marker id="k5-53-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="259" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="420" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 5.3: İki Kaydırılmış Üçgen ve Toplam Dürtü Yanıtı h(t) = ¾ [ Λ((t+1)/6) + Λ((t−1)/6) ]</text>

      <!-- Coordinate mapping: t=0 -> x=420, 1 unit in t = 48px (-7 -> 84, -5 -> 180, -1 -> 372, +1 -> 468, +5 -> 660, +7 -> 756) -->
      <!-- y=0 -> y=224, 1 unit in h = 116px (0.25 -> 195, 0.75 -> 137, 1.25 -> 79) -->
      <!-- Grid dashed lines -->
      <line x1="66" y1="79" x2="778" y2="79" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,3"/>
      <line x1="66" y1="137" x2="778" y2="137" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,3"/>
      <line x1="66" y1="195" x2="778" y2="195" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,3"/>

      <!-- Axes -->
      <line x1="48" y1="224" x2="798" y2="224" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#k5-53-arr-m)"/>
      <line x1="420" y1="242" x2="420" y2="48" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#k5-53-arr-m)"/>

      <!-- Shaded area under total h(t) -->
      <polygon points="84,224 180,195 372,79 468,79 660,195 756,224" fill="var(--accent-purple)" opacity="0.13"/>

      <!-- Triangle 1: 0.75 * Lambda((t+1)/6), support [-7, +5], peak at t=-1 (372, 137) -->
      <polyline points="84,224 372,137 660,224" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" stroke-dasharray="6,4"/>

      <!-- Triangle 2: 0.75 * Lambda((t-1)/6), support [-5, +7], peak at t=+1 (468, 137) -->
      <polyline points="180,224 468,137 756,224" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2" stroke-dasharray="6,4"/>

      <!-- Total h(t): (-7,0) -> (-5,0.25) -> (-1,1.25) -> (+1,1.25) -> (+5,0.25) -> (+7,0) -->
      <polyline points="84,224 180,195 372,79 468,79 660,195 756,224" fill="none" stroke="var(--accent-purple)" stroke-width="3.4"/>

      <!-- Key points dots -->
      <circle cx="84" cy="224" r="4" fill="var(--accent-purple)"/>
      <circle cx="180" cy="195" r="4.5" fill="var(--accent-purple)"/>
      <circle cx="372" cy="79" r="4.5" fill="var(--accent-purple)"/>
      <circle cx="468" cy="79" r="4.5" fill="var(--accent-purple)"/>
      <circle cx="660" cy="195" r="4.5" fill="var(--accent-purple)"/>
      <circle cx="756" cy="224" r="4" fill="var(--accent-purple)"/>

      <!-- Vertical guide lines at t=-1 and t=+1 -->
      <line x1="372" y1="79" x2="372" y2="224" stroke="var(--rwth-blue)" stroke-width="1" stroke-dasharray="3,3" opacity="0.6"/>
      <line x1="468" y1="79" x2="468" y2="224" stroke="var(--accent-cyan)" stroke-width="1" stroke-dasharray="3,3" opacity="0.6"/>

      <!-- Ticks & labels on t-axis -->
      <text x="84" y="241" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">−7</text>
      <text x="180" y="241" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">−5</text>
      <text x="372" y="241" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−1</text>
      <text x="420" y="241" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="468" y="241" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">+1</text>
      <text x="660" y="241" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">+5</text>
      <text x="756" y="241" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">+7</text>
      <text x="796" y="241" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--text)">t</text>

      <!-- Y-axis value labels -->
      <text x="412" y="83" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-purple)">5/4 = 1,25</text>
      <text x="412" y="133" text-anchor="end" font-size="10" font-weight="700" fill="var(--rwth-blue)">3/4 = 0,75</text>
      <text x="412" y="191" text-anchor="end" font-size="10" font-weight="700" fill="var(--text-muted)">1/4 = 0,25</text>
      <text x="430" y="56" font-size="11.5" font-weight="800" fill="var(--accent-purple)">h(t)</text>

      <!-- Legend & Plateau Callout -->
      <text x="420" y="69" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">Düz plato: h(t) = 1,25</text>
      <rect x="44" y="52" width="218" height="62" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
      <line x1="56" y1="68" x2="82" y2="68" stroke="var(--rwth-blue)" stroke-width="2.2" stroke-dasharray="5,3"/>
      <text x="89" y="72" font-size="10" font-weight="700" fill="var(--rwth-blue)">¾ Λ((t+1)/6)  [−7, +5]</text>
      <line x1="56" y1="86" x2="82" y2="86" stroke="var(--accent-cyan)" stroke-width="2.2" stroke-dasharray="5,3"/>
      <text x="89" y="90" font-size="10" font-weight="700" fill="var(--accent-cyan)">¾ Λ((t−1)/6)  [−5, +7]</text>
      <line x1="56" y1="104" x2="82" y2="104" stroke="var(--accent-purple)" stroke-width="3.2"/>
      <text x="89" y="108" font-size="10" font-weight="800" fill="var(--accent-purple)">Toplam h(t) (Alan = 9 = H(0))</text>

      <text x="420" y="259" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Çift simetrik h(−t) = h(t) ⇒ Spektrumu H(f) tamamen reel ve çift!</text>
    </svg>
    <div class="diagram-caption">Şekil 5.3 (Aufgabe 5.3): İki kaydırılmış üçgenin (mavi ve camgöbeği kesikli) toplamı olan \(h(t)\) (mor eğri). \([-1, +1]\) aralığında iki üçgenin eğimleri \(+\frac{1}{8}\) ve \(-\frac{1}{8}\) birbirini tam sıfırladığı için düz bir tepe (\(1{,}25\)) oluşur!</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung — DC Alan Sağlaması!)</div>
    <p>Fourier tanımı gereği \(\int_{-\infty}^{\infty} h(t)\,\mathrm{d}t = H(0)\) olmalıdır.<br />
    • <strong>Frekans tarafından:</strong> \(H(0) = \lim_{f \to 0} 9\,\operatorname{si}^2(6\pi f)\cos(2\pi f) = 9 \cdot 1^2 \cdot 1 = 9\).<br />
    • <strong>Zaman alanından:</strong> Her bir \(\Lambda\!\left(\frac{t \pm 1}{6}\right)\) üçgeninin tabanı \(12\) (\(-6\)’dan \(+6\)’ya) ve yüksekliği \(1\) olduğundan alanı \(\frac{12 \cdot 1}{2} = 6\)’dır. Toplam alan: \(\frac{3}{4}\cdot(6 + 6) = \frac{3}{4}\cdot 12 = 9 = H(0)\;\checkmark\)! (Ayrıca mor şeklin parça parça alanı: \(2\times\frac{2\cdot 0{,}25}{2} + 2\times\frac{0{,}25 + 1{,}25}{2}\cdot 4 + 2\cdot 1{,}25 = 0{,}5 + 6 + 2{,}5 = 9\;\checkmark\)!)</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Kare Katsayısını \(3\) Değil \(3^2 = 9\) Al!</div>
    <p>\(\frac{\sin^2(6\pi f)}{(2\pi f)^2}\) dönüşümünde en sık yapılan hata öne \(3\) yazmaktır; oysa \(6\pi f = 3(2\pi f)\) ifadesinin <strong>karesi</strong> alındığından katsayı <strong>\(3^2 = 9\)</strong> olur! Ayrıca \(\Lambda\!\left(\frac{t}{6}\right)\)’yı \(\pm 1\) kaydırırken yalnızca \(t\)’yi \(t \pm 1\) yap (\(\frac{t\pm 1}{6}\)) — sakın \(\frac{t}{6} \pm 1\) yazma!</p>
  </div>
</article>

<!-- AUFGABE 5.4 -->
<article class="aufgabe-card" id="k5-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 5.4 — Bilinen \(H(f)\) ve Çıkış \(g(t)\)’den Giriş Sinyali \(s(t)\)’yi Geri Bulma</div>
    <span class="page-ref">Kitap S. 16 (PDF s. 22) • Çözüm S. 52 (PDF s. 58)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru:</strong> Fourier transfer fonksiyonu \(H(f) = \dfrac{1}{j2\pi f + 3}\) olan kausal bir LTI sistem ele alınsın. Belirli bir giriş sinyali \(s(t)\) için çıkışta \(g(t) = e^{-3t}\varepsilon(t) - e^{-4t}\varepsilon(t)\) sinyali gözlenmektedir. Giriş sinyali \(s(t)\)’yi belirleyiniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 4</span>
    </div>

    <div class="step-item" data-step-title="Adım 1: Temel üstel Fourier çiftini sıfırdan doğrula ve G(f)’yi yaz">
      <p>Kausal üstel sönümleme \(x(t) = e^{-at}\varepsilon(t)\) (\(a > 0\)) için Fourier dönüşümünü sıfırdan integral alarak doğrulayalım (\(\varepsilon(t) = 0\) için \(t < 0\) olduğundan alt sınır \(0\) olur):</p>
      \[
      \begin{aligned}
      \mathcal{F}\!\left\{e^{-at}\varepsilon(t)\right\} &= \int_{0}^{\infty} e^{-at}\,e^{-j2\pi f t}\,\mathrm{d}t = \int_{0}^{\infty} e^{-(a + j2\pi f)t}\,\mathrm{d}t \\
      &= \left[\frac{e^{-(a + j2\pi f)t}}{-(a + j2\pi f)}\right]_{0}^{\infty} = 0 - \frac{1}{-(a + j2\pi f)} = \frac{1}{a + j2\pi f}
      \end{aligned}
      \]
      <p>(Üst sınırda \(a > 0\) olduğu için \(|e^{-(a + j2\pi f)t}| = e^{-at} \to 0\) olur!) Bu çifti \(a = 3\) ve \(a = 4\) için \(g(t) = e^{-3t}\varepsilon(t) - e^{-4t}\varepsilon(t)\) çıkışına doğrusal olarak uygulayalım:</p>
      \[ G(f) = \frac{1}{3 + j2\pi f} - \frac{1}{4 + j2\pi f} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Zaman alanında \(g(t) = s(t) * h(t)\) konvolüsyonunu tersine çevirmek zordur; oysa frekans alanında \(G(f) = S(f)\cdot H(f)\) düz çarpma olduğu için önce \(G(f)\)’yi çıkardık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: G(f)’yi ortak paydada birleştir">
      <p>İki kesri ortak payda \((3 + j2\pi f)(4 + j2\pi f)\) altında toplayalım (ilk kesri \(4 + j2\pi f\) ile, ikinci kesri \(3 + j2\pi f\) ile genişletiyoruz):</p>
      \[
      \begin{aligned}
      G(f) &= \frac{(4 + j2\pi f) - (3 + j2\pi f)}{(3 + j2\pi f)(4 + j2\pi f)} \\
      &= \frac{4 + j2\pi f - 3 - j2\pi f}{(3 + j2\pi f)(4 + j2\pi f)} \\
      &= \frac{1}{(3 + j2\pi f)(4 + j2\pi f)}
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydaki \(+j2\pi f\) ve \(-j2\pi f\) terimleri birbirini tamamen götürdü ve pay yalnızca \(1\) kaldı; bu da \(G(f)\)’nin içinde \(H(f) = \frac{1}{3 + j2\pi f}\) çarpanını kristal gibi görünür kıldı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: S(f) = G(f)/H(f) bölmesini yap ve ters FT ile s(t)’yi bul">
      <p>\(G(f) = S(f) \cdot H(f)\) eşitliğinin her iki tarafını \(H(f) \neq 0\) ile bölelim (bir kesre bölmek, onun tersiyle çarpmaktır):</p>
      \[
      \begin{aligned}
      S(f) = \frac{G(f)}{H(f)} &= \frac{\dfrac{1}{(3 + j2\pi f)(4 + j2\pi f)}}{\dfrac{1}{3 + j2\pi f}} \\
      &= \frac{1}{(3 + j2\pi f)(4 + j2\pi f)} \cdot (3 + j2\pi f) \\
      &= \frac{1}{4 + j2\pi f}
      \end{aligned}
      \]
      <p>Adım 1’deki temel çifti (\(a = 4 > 0\)) ters yönde uyguladığımızda giriş sinyalini doğrudan elde ederiz:</p>
      \[ S(f) = \frac{1}{4 + j2\pi f} \quad \bullet\text{—}\circ \quad \boxed{s(t) = e^{-4t}\,\varepsilon(t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((3 + j2\pi f)\) çarpanı sadeleşince geriye tek bir birinci dereceden üstel terim kaldı ve tablo çiftinden hemen \(s(t) = e^{-4t}\varepsilon(t)\) çıktı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (Bağımsız Sağlama): DGL (Diferansiyel Denklem) ile zaman alanında kontrol">
      <p>Transfer fonksiyonunu çapraz çarpalım: \(H(f) = \frac{G(f)}{S(f)} = \frac{1}{j2\pi f + 3} \implies (j2\pi f)\,G(f) + 3\,G(f) = S(f)\). Türev teoremi (\(j2\pi f\,G(f) \leftrightarrow \dot{g}(t)\)) gereği bu sistemin <strong>DGL</strong> (<em>Differentialgleichung</em> — Diferansiyel Denklem) karşılığı:</p>
      \[ \dot{g}(t) + 3\,g(t) = s(t) \]
      <p>Verilen \(g(t) = \big(e^{-3t} - e^{-4t}\big)\varepsilon(t)\) fonksiyonunun \(t = 0\)’daki sağ limiti \(g(0^+) = e^0 - e^0 = 1 - 1 = 0 = g(0^-)\) olduğundan \(t = 0\)’da sıçrama (Dirac darbesi) yoktur! Türevini alıp \(3 g(t)\) ile toplayalım:</p>
      \[
      \begin{aligned}
      \dot{g}(t) &= \big(-3e^{-3t} + 4e^{-4t}\big)\varepsilon(t) \\
      \dot{g}(t) + 3\,g(t) &= \big(-3e^{-3t} + 4e^{-4t} + 3e^{-3t} - 3e^{-4t}\big)\varepsilon(t) = e^{-4t}\,\varepsilon(t) = s(t) \quad \checkmark
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Frekans alanından bulduğumuz girişi, sistemin diferansiyel denklemine zaman alanında yerleştirerek sonucun %100 doğru olduğunu bağımsız biçimde doğruladık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>DC (\(f = 0\)) alan kontrolü: \(\int_0^\infty s(t)\,\mathrm{d}t = \frac{1}{4} = S(0)\), \(H(0) = \frac{1}{3}\) ve \(\int_0^\infty g(t)\,\mathrm{d}t = \frac{1}{3} - \frac{1}{4} = \frac{1}{12} = G(0)\). Gerçekten \(S(0)\cdot H(0) = \frac{1}{4}\cdot\frac{1}{3} = \frac{1}{12} = G(0)\;\checkmark\)!</p>
  </div>
</article>

<!-- AUFGABE 5.5 -->
<article class="aufgabe-card" id="k5-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 5.5 (a–d) — \(h(t) = \dfrac{\sin[4(t - 1)]}{t - 1}\) İdeal TP Sisteminin 4 Farklı Girişe Yanıtı</div>
    <span class="page-ref">Kitap S. 16 (PDF s. 22) • Çözüm S. 53 (PDF s. 59)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru:</strong> Dürtü yanıtı \(h(t) = \dfrac{\sin\big[4(t - 1)\big]}{t - 1}\) olan bir LTI sistem ele alınsın. Aşağıdaki 4 farklı giriş sinyali için çıkış sinyallerini belirleyiniz:<br />
    <strong>a)</strong> \(s_1(t) = \cos\!\left(6t + \dfrac{\pi}{2}\right)\) &qquad
    <strong>b)</strong> \(s_2(t) = \displaystyle\sum_{k=0}^{\infty} \left(\dfrac{1}{2}\right)^k \sin(3kt)\)<br />
    <strong>c)</strong> \(s_3(t) = \dfrac{\sin\big[4(t + 1)\big]}{t + 1}\) &qquad
    <strong>d)</strong> \(s_4(t) = \left(\dfrac{\sin(2t)}{\pi t}\right)^2\)</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 6</span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (Ortak Temel): h(t)’den H(f) = π·rect(πf/4)·e^(−j2πf) çıkar ve filtreyi tanı">
      <p>Önce \(h(t)\)’yi RWTH \(\operatorname{si}(x) = \frac{\sin x}{x}\) biçimine getirelim (pay ve paydayı \(4\) ile çarpıyoruz):</p>
      \[ h(t) = 4 \cdot \frac{\sin\big[4(t - 1)\big]}{4(t - 1)} = 4\,\operatorname{si}\!\big[4(t - 1)\big] \]
      <p>Şimdi kaydırılmamış hâli \(h_0(t) = 4\,\operatorname{si}(4t)\)’nin Fourier dönüşümünü standart ideal TP çiftinden (\(2 f_{\text{g}}\,\operatorname{si}(2\pi f_{\text{g}} t) \;\circ\text{—}\bullet\; \operatorname{rect}\!\left(\frac{f}{2 f_{\text{g}}}\right)\)) sıfırdan eşleştirelim:</p>
      \[ 2\pi f_{\text{g}} = 4 \implies \boxed{f_{\text{g}} = \frac{4}{2\pi} = \frac{2}{\pi}}, \qquad 2 f_{\text{g}} = \frac{4}{\pi} \]
      <p>Bu \(f_{\text{g}}\) değerini standart çifte yazalım ve ardından iki tarafı \(\pi\) ile çarparak ön katsayıyı \(\frac{4}{\pi}\)’den \(4\)’e getirelim:</p>
      \[ \frac{4}{\pi}\,\operatorname{si}(4t) \;\circ\text{—}\bullet\; \operatorname{rect}\!\left(\frac{f}{4/\pi}\right) = \operatorname{rect}\!\left(\frac{\pi f}{4}\right) \;\xrightarrow{\times\,\pi}\; 4\,\operatorname{si}(4t) \;\circ\text{—}\bullet\; \pi\,\operatorname{rect}\!\left(\frac{\pi f}{4}\right) \]
      <p>Son olarak \(t \to t - 1\) zaman kaydırması (\(t_0 = 1\)) frekans alanında \(e^{-j2\pi f \cdot 1}\) çarpanı ekler:</p>
      \[ \boxed{H(f) = \pi\,\operatorname{rect}\!\left(\frac{\pi f}{4}\right)\,e^{-j2\pi f}} \]
      <p><strong>Bu filtrenin kimlik kartı:</strong><br />
      • <strong>Geçiş bandı:</strong> \(\left|\frac{\pi f}{4}\right| \le \frac{1}{2} \iff |f| \le f_{\text{g}} = \frac{2}{\pi}\) (açısal frekansla <strong>\(|\omega| = |2\pi f| \le 4\text{ rad/s}\)</strong>!).<br />
      • <strong>Geçen her bileşene etkisi:</strong> Genliğini <strong>\(\pi\) ile çarpar</strong> ve zamanını <strong>\(1\) saniye geciktirir</strong> (\(t \to t - 1\))!<br />
      • <strong>Durdurma bandı:</strong> \(|f| > \frac{2}{\pi}\) (yani \(|\omega| > 4\)) olan her bileşeni tam <strong>\(0\)</strong> yapar!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(h(t)\)’nin kılığını açıp onun aslında kazancı \(\pi\), kesim frekansı \(f_{\text{g}} = 2/\pi\) (\(\omega_{\text{g}} = 4\)) ve gecikmesi \(1\) s olan bir ideal alçak geçiren filtre olduğunu gördük; şimdi 4 alt şıkkın hepsi çok şeffaf hâle geldi!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a): s₁(t) = cos(6t + π/2) frekansını f_g ile kıyasla">
      <p>Verilen \(s_1(t) = \cos\!\left(6t + \frac{\pi}{2}\right)\) saf bir kosinüs (faz kaymış sinüs) sinyalidir. Açısal frekansı \(\omega_1 = 6\), dolayısıyla normal frekansı:</p>
      \[ f_1 = \frac{\omega_1}{2\pi} = \frac{6}{2\pi} = \frac{3}{\pi} \]
      <p>Filtrenin kesim frekansı \(f_{\text{g}} = \frac{2}{\pi}\) ile karşılaştıralım:</p>
      \[ f_1 = \frac{3}{\pi} > f_{\text{g}} = \frac{2}{\pi} \qquad (\text{eşdeğeri: } \omega_1 = 6 > \omega_{\text{g}} = 4) \]
      <p>Sinyalin spektrum çizgileri \(f = \pm \frac{3}{\pi}\) tamamen durdurma bandında kaldığı için \(H\!\left(\pm\frac{3}{\pi}\right) = 0\) olur:</p>
      \[ \boxed{g_1(t) = 0} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Saf bir harmonik girişin frekansı ideal TP kesim frekansının üzerinde olduğu için çıkış doğrudan sıfırdır; başlangıç fazı \(+\frac{\pi}{2}\) sonucu değiştirmez.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): s₂(t) = Σ (1/2)^k sin(3kt) — FR katsayıları ve geçen tek harmonik (k = ±1)">
      <p>Önce \(k = 0\) terimine bakalım: \(\sin(3\cdot 0 \cdot t) = \sin(0) = 0\). Dolayısıyla toplam fiilen \(k = 1\)’den başlar ve temel açısal frekansı \(\omega_0 = 3\), yani temel frekansı <strong>\(f_0 = \frac{3}{2\pi}\)</strong> olan periyodik bir sinyaldir!</p>
      <p><strong>Resmi Çözüm (Fourier Serisi Katsayıları Yöntemi):</strong> Her reel periyodik sinyal şöyle yazılabilir:</p>
      \[ s_2(t) = S_{2,\text{p}}(0) + 2\sum_{k=1}^{\infty} \Big[\operatorname{Re}\big\{S_{2,\text{p}}(k)\big\}\cos(2\pi k f_0 t) - \operatorname{Im}\big\{S_{2,\text{p}}(k)\big\}\sin(2\pi k f_0 t)\Big] \]
      <p>Verilen \(s_2(t) = \sum_{k=1}^{\infty} \left(\frac{1}{2}\right)^k \sin(3kt)\) ile terim terim eşleştirelim (\(2\pi f_0 = 3\)):</p>
      \[ S_{2,\text{p}}(0) = 0, \qquad \operatorname{Re}\big\{S_{2,\text{p}}(k)\big\} = 0, \qquad -2\operatorname{Im}\big\{S_{2,\text{p}}(k)\big\} = \left(\frac{1}{2}\right)^k \;\;(k \ge 1) \]
      <p>Hermit simetrisi \(S_{2,\text{p}}(-k) = S^*_{2,\text{p}}(k)\) gereği tüm \(k \in \mathbb{Z}\) için (\(\operatorname{sgn}(k) = +1\) için \(k>0\), \(-1\) için \(k<0\), \(0\) için \(k=0\)):</p>
      \[ S_{2,\text{p}}(k) = -j\,\operatorname{sgn}(k)\,\frac{1}{2}\left(\frac{1}{2}\right)^{|k|} \]
      <p>Şimdi hangi harmoniklerin \(|k f_0| \le f_{\text{g}} = \frac{2}{\pi}\) geçiş bandına düştüğünü test edelim:</p>
      \[ |k|\cdot\frac{3}{2\pi} \le \frac{2}{\pi} \;\xrightarrow{\times\,2\pi}\; 3|k| \le 4 \iff |k| \le \frac{4}{3} = 1{,}\overline{3} \]
      <ul>
        <li>\(|k| = 0\): \(S_{2,\text{p}}(0) = 0 \implies G_{2,\text{p}}(0) = 0\).</li>
        <li>\(|k| = 1\): \(f_1 = \frac{3}{2\pi} \le \frac{2}{\pi}\) \(\implies\) <strong>GEÇER!</strong> \(H(\pm f_0) = \pi\,e^{\mp j2\pi \frac{3}{2\pi}} = \pi\,e^{\mp j3}\).</li>
        <li>\(|k| \ge 2\): \(|k f_0| \ge \frac{3}{\pi} > \frac{2}{\pi}\) \(\implies\) <strong>DURDURULUR!</strong> \(G_{2,\text{p}}(k) = 0\) für \(|k| > 1\).</li>
      </ul>
      <p>Yalnızca \(k = +1\) ve \(k = -1\) katsayıları hayatta kalır:</p>
      \[
      \begin{aligned}
      G_{2,\text{p}}(+1) &= S_{2,\text{p}}(1)\cdot H(f_0) = \left(-\frac{j}{2}\cdot\frac{1}{2}\right)\cdot \pi e^{-j3} = -j\frac{\pi}{4}\,e^{-j3} \\
      G_{2,\text{p}}(-1) &= G^*_{2,\text{p}}(+1) = +j\frac{\pi}{4}\,e^{+j3}
      \end{aligned}
      \]
      <p>Zaman sinyaline geri toplayalım (Euler: \(\sin\varphi = \frac{e^{j\varphi} - e^{-j\varphi}}{2j}\)):</p>
      \[
      \begin{aligned}
      g_2(t) &= G_{2,\text{p}}(1)\,e^{j3t} + G_{2,\text{p}}(-1)\,e^{-j3t} = -j\frac{\pi}{4}\,e^{j3(t-1)} + j\frac{\pi}{4}\,e^{-j3(t-1)} \\
      &= \frac{\pi}{2}\cdot\frac{e^{j3(t-1)} - e^{-j3(t-1)}}{2j} = \boxed{\frac{\pi}{2}\,\sin\!\big[3(t - 1)\big]}
      \end{aligned}
      \]
      <p><em>1 Satırlık Süperpozisyon Kontrolü:</em> Giriş toplamındaki tek geçen terim \(k = 1\) olan \(\frac{1}{2}\sin(3t)\)’dir; filtre bunu \(\pi\) ile çarpıp \(1\) s geciktirdiğinde doğrudan \(\pi\cdot\frac{1}{2}\sin[3(t-1)] = \frac{\pi}{2}\sin[3(t-1)]\) elde edilir ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem resmi çözümdeki kompleks Fourier katsayısı yöntemini adım atlamadan kurduk hem de süperpozisyonla 1 satırda doğruladık; \(3k \le 4\) koşulu yalnızca \(k = 1\) harmoniğini bıraktı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): s₃(t) = sin[4(t+1)]/(t+1) — Faz iptali ve bozulmasız geçiş">
      <p>\(s_3(t)\) ifadesi, dürtü yanıtı \(h(t) = 4\operatorname{si}[4(t-1)]\)’in \(t - 1\) yerine \(t + 1 = t - (-1)\) yazılmış ikizidir:</p>
      \[ s_3(t) = 4\,\operatorname{si}\!\big[4(t + 1)\big] \]
      <p>Adım 1’deki çifti \(t_0 = -1\) kaydırmasıyla uygulayalım (\(e^{-j2\pi f(-1)} = e^{+j2\pi f}\)):</p>
      \[ S_3(f) = \pi\,\operatorname{rect}\!\left(\frac{\pi f}{4}\right)\,e^{+j2\pi f} \]
      <p>Çıkış spektrumu \(G_3(f) = S_3(f)\cdot H(f)\) çarpımını satır satır yapalım (\(\operatorname{rect}^2(u) = \operatorname{rect}(u)\) çünkü \(1^2 = 1,\, 0^2 = 0\); ayrıca \(e^{+j2\pi f}\cdot e^{-j2\pi f} = e^{0} = 1\)!):</p>
      \[
      \begin{aligned}
      G_3(f) &= \left[\pi\,\operatorname{rect}\!\left(\frac{\pi f}{4}\right)e^{+j2\pi f}\right] \cdot \left[\pi\,\operatorname{rect}\!\left(\frac{\pi f}{4}\right)e^{-j2\pi f}\right] \\
      &= \pi^2\,\operatorname{rect}\!\left(\frac{\pi f}{4}\right)
      \end{aligned}
      \]
      <p>Adım 1’de \(\pi\,\operatorname{rect}\!\left(\frac{\pi f}{4}\right) \;\bullet\text{—}\circ\; 4\,\operatorname{si}(4t)\) bulmuştuk; burada fazladan bir \(\pi\) çarpanı olduğu için:</p>
      \[ \boxed{g_3(t) = \pi \cdot 4\,\operatorname{si}(4t) = 4\pi\,\operatorname{si}(4t) = \pi\,\frac{\sin(4t)}{t}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(s_3(t)\)’nin bandı filtrenin geçiş bandıyla birebir aynı olduğu için şekli hiç bozulmadı; üstelik girişin \(-1\) saniyelik erken gelişi (\(t + 1\)), filtrenin \(+1\) saniyelik gecikmesiyle (\(t - 1\)) tam sıfırlandı ve sinyal \(t = 0\)’a oturdu!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (d): s₄(t) = [sin(2t)/(πt)]² — Spektrum S₄(f)’nin üçgen olduğunu bul">
      <p>Önce parantez içindeki ifadeyi RWTH \(\operatorname{si}(2t) = \frac{\sin(2t)}{2t}\) biçimine çevirelim (payı \(2\), paydayı \(2\) ile çarpıyoruz):</p>
      \[ \frac{\sin(2t)}{\pi t} = \frac{2}{\pi} \cdot \frac{\sin(2t)}{2t} = \frac{2}{\pi}\,\operatorname{si}(2t) \]
      <p>Karesini aldığımızda:</p>
      \[ s_4(t) = \left(\frac{2}{\pi}\,\operatorname{si}(2t)\right)^2 = \frac{4}{\pi^2}\,\operatorname{si}^2(2t) \]
      <p>Şimdi tek çarpan \(a(t) := \frac{2}{\pi}\,\operatorname{si}(2t)\)’nin Fourier dönüşümünü \(2 f_1\,\operatorname{si}(2\pi f_1 t) \;\circ\text{—}\bullet\; \operatorname{rect}\!\left(\frac{f}{2 f_1}\right)\) çiftiyle bulalım:<br />
      \(2\pi f_1 = 2 \implies f_1 = \frac{1}{\pi} \implies 2 f_1 = \frac{2}{\pi}\)! Ön katsayı tam tuttu:</p>
      \[ a(t) = \frac{2}{\pi}\,\operatorname{si}(2t) \quad \circ\text{—}\bullet \quad A(f) = \operatorname{rect}\!\left(\frac{f}{2/\pi}\right) = \operatorname{rect}\!\left(\frac{\pi}{2}f\right) \]
      <p>Zaman alanında çarpma \(s_4(t) = a(t)\cdot a(t)\), frekans alanında konvolüsyon \(S_4(f) = A(f) * A(f)\) demektir! Genişliği \(W = \frac{2}{\pi}\) (aralığı \([-\frac{1}{\pi}, +\frac{1}{\pi}]\)) olan iki özdeş birim dikdörtgenin konvolüsyonu, tepe yüksekliği \(W = \frac{2}{\pi}\) ve taban yarı genişliği \(W = \frac{2}{\pi}\) (aralığı \([-\frac{2}{\pi}, +\frac{2}{\pi}]\)) olan bir üçgendir:</p>
      \[ S_4(f) = \operatorname{rect}\!\left(\frac{\pi}{2}f\right) * \operatorname{rect}\!\left(\frac{\pi}{2}f\right) = \frac{2}{\pi}\,\Lambda\!\left(\frac{f}{2/\pi}\right) = \boxed{\frac{2}{\pi}\,\Lambda\!\left(\frac{\pi}{2}f\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(s_4(t)\)’nin spektrumu olan \(S_4(f)\)’nin destek aralığını tam olarak hesapladık: \(\left|\frac{\pi}{2}f\right| \le 1 \iff |f| \le \frac{2}{\pi}\) — yani tam olarak filtremizin geçiş bandına sığıyor!</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 (d devam): S₄(f) geçiş bandına tam sığar ⇒ g₄(t) = π·s₄(t − 1)">
      <p>Üçgen spektrum \(S_4(f) = \frac{2}{\pi}\Lambda\!\left(\frac{\pi}{2}f\right)\) yalnızca \(|f| \le \frac{2}{\pi}\) aralığında sıfırdan farklıdır. Filtrenin \(\operatorname{rect}\!\left(\frac{\pi}{4}f\right)\) penceresi de tam \(|f| \le \frac{2}{\pi}\) aralığında \(1\) değerini aldığı için, ikisinin çarpımında dikdörtgen hiçbir yeri kırpmaz:</p>
      \[ \operatorname{rect}\!\left(\frac{\pi}{4}f\right) \cdot \Lambda\!\left(\frac{\pi}{2}f\right) = \Lambda\!\left(\frac{\pi}{2}f\right) \]
      <p>Dolayısıyla çıkış spektrumu \(G_4(f) = H(f)\cdot S_4(f)\):</p>
      \[
      \begin{aligned}
      G_4(f) &= \left[\pi\,\operatorname{rect}\!\left(\frac{\pi}{4}f\right)\,e^{-j2\pi f}\right] \cdot \left[\frac{2}{\pi}\,\Lambda\!\left(\frac{\pi}{2}f\right)\right] \\
      &= 2\,\Lambda\!\left(\frac{\pi}{2}f\right)\,e^{-j2\pi f} = \pi \cdot \underbrace{\left[\frac{2}{\pi}\,\Lambda\!\left(\frac{\pi}{2}f\right)\right]}_{=\,S_4(f)} \cdot e^{-j2\pi f}
      \end{aligned}
      \]
      <p>Zaman kaydırma teoremiyle (\(S_4(f)e^{-j2\pi f \cdot 1} \;\bullet\text{—}\circ\; s_4(t - 1)\)) doğrudan çıkışa geçeriz:</p>
      \[ \boxed{g_4(t) = \pi \cdot s_4(t - 1) = \pi\left(\frac{\sin\big[2(t - 1)\big]}{\pi(t - 1)}\right)^2 = \frac{4}{\pi}\,\operatorname{si}^2\!\big[2(t - 1)\big]} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üçgen spektrumun sınırının tam \(\pm \frac{2}{\pi} = \pm f_{\text{g}}\) olduğunu fark ederek (0.2’deki Bozulmasız Aktarım Altın Kuralı!) uzun bir ters integral almadan sonucu doğrudan \(\pi\cdot s_4(t-1)\) olarak yazdık.</div>
    </div>
  </div>

  <!-- SVG 4: Ideal TP Spectrum & All 4 Inputs Overlay (Aufgabe 5.5) -->
  <div class="diagram-box">
    <svg id="k5-55-svg" viewBox="0 0 860 272" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 5.5 ideal alçak geçiren filtre spektrumu ve 4 farklı girişin spektrum karşılaştırması">
      <defs>
        <marker id="k5-55-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <marker id="k5-55-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-green)"/>
        </marker>
        <marker id="k5-55-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-red)"/>
        </marker>
      </defs>

      <!-- Left Panel: (a) s1 and (b) s2 discrete spectral lines vs TP passband -->
      <rect x="8" y="8" width="414" height="256" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="215" y="29" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--rwth-blue)">a &amp; b) İdeal TP |H(f)| vs. Ayrık Çizgiler s₁ (kırmızı) &amp; s₂</text>
      <!-- Axes: center f=0 at x=215, y=0 at y=205; 1/(pi) = 42px -> 2/pi = 84px (x=131..299), 3/(2pi)=63px, 3/pi=126px, 9/(2pi)=189px -->
      <!-- Passband shaded rect: x=131 to 299, height 120 (y=85 to 205) -->
      <rect x="131" y="85" width="168" height="120" fill="var(--rwth-blue)" opacity="0.14" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="215" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">Geçiş Bandı: |f| ≤ f_g = 2/π  (|H| = π)</text>
      <!-- Axes -->
      <line x1="22" y1="205" x2="406" y2="205" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-55-arr-m)"/>
      <line x1="215" y1="224" x2="215" y2="48" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-55-arr-m)"/>

      <!-- s2 k=±1 lines at ±3/(2pi) = 215 ± 63 = 152, 278 (PASS - GREEN!) -->
      <line x1="152" y1="205" x2="152" y2="122" stroke="var(--accent-green)" stroke-width="3" marker-end="url(#k5-55-arr-g)"/>
      <line x1="278" y1="205" x2="278" y2="122" stroke="var(--accent-green)" stroke-width="3" marker-end="url(#k5-55-arr-g)"/>
      <text x="278" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">s₂ (k=1) ✓</text>
      <text x="152" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">s₂ (k=−1) ✓</text>

      <!-- s1 (and s2 k=±2) lines at ±3/pi = 215 ± 126 = 89, 341 (BLOCKED - RED!) -->
      <line x1="89" y1="205" x2="89" y2="128" stroke="var(--accent-red)" stroke-width="2.6" stroke-dasharray="4,2" marker-end="url(#k5-55-arr-r)"/>
      <line x1="341" y1="205" x2="341" y2="128" stroke="var(--accent-red)" stroke-width="2.6" stroke-dasharray="4,2" marker-end="url(#k5-55-arr-r)"/>
      <text x="341" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">s₁ &amp; s₂(k=2) ✗</text>
      <text x="89" y="120" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">s₁ &amp; s₂(−2) ✗</text>

      <!-- s2 k=±3 at ±9/(2pi) -> near edge 42, 388 -->
      <line x1="42" y1="205" x2="42" y2="164" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#k5-55-arr-r)"/>
      <line x1="388" y1="205" x2="388" y2="164" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#k5-55-arr-r)"/>
      <text x="388" y="156" text-anchor="middle" font-size="8.8" font-weight="700" fill="var(--accent-red)">k=3 ✗</text>

      <!-- Axis labels -->
      <text x="89" y="220" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">−3/π</text>
      <text x="131" y="232" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">−2/π</text>
      <text x="158" y="220" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">−3/2π</text>
      <text x="215" y="232" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="272" y="220" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">+3/2π</text>
      <text x="299" y="232" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">+2/π</text>
      <text x="341" y="220" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">+3/π</text>
      <text x="406" y="220" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">f</text>
      <text x="215" y="253" text-anchor="middle" font-size="10" fill="var(--text-muted)">s₁ tamamen kesilir (0); s₂’den yalnızca k = ±1 geçer!</text>

      <!-- Right Panel: (c) |S3(f)| and (d) S4(f) triangle inside exact same passband -->
      <rect x="438" y="8" width="414" height="256" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="645" y="29" text-anchor="middle" font-size="12.2" font-weight="800" fill="var(--accent-purple)">c &amp; d) |S₃(f)| Dikdörtgeni &amp; S₄(f) Üçgeni Bandın İçine Tam Sığar!</text>
      <!-- Center f=0 at x=645, y=0 at y=205; 2/pi = 110px (x=535..755) -->
      <!-- Passband rect |H(f)| = pi (height 120, y=85..205) -->
      <rect x="535" y="85" width="220" height="120" fill="var(--rwth-blue)" opacity="0.12" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <!-- |S3(f)| = pi rect(pi f/4) dashed overlay right on top of H(f) -->
      <rect x="537" y="87" width="216" height="118" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" stroke-dasharray="6,4"/>
      <!-- S4(f) = (2/pi) Lambda(pi f/2): base [-2/pi, +2/pi] (535..755), peak scaled clearly at y=130 -->
      <polygon points="535,205 645,126 755,205" fill="var(--accent-purple)" opacity="0.24" stroke="var(--accent-purple)" stroke-width="2.8"/>

      <!-- Axes -->
      <line x1="464" y1="205" x2="836" y2="205" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-55-arr-m)"/>
      <line x1="645" y1="224" x2="645" y2="48" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-55-arr-m)"/>

      <!-- Labels -->
      <text x="645" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">|H(f)| = |S₃(f)| = π·rect(πf/4)</text>
      <text x="645" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">S₄(f) = (2/π) Λ(πf/2)</text>
      <text x="645" y="180" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">%100 Bozulmasız Geçer ✓</text>

      <text x="535" y="222" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−2/π</text>
      <text x="590" y="222" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1/π</text>
      <text x="645" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="700" y="222" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+1/π</text>
      <text x="755" y="222" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">+2/π</text>
      <text x="834" y="222" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">f</text>
      <text x="645" y="253" text-anchor="middle" font-size="10" fill="var(--text-muted)">İki spektrum da |f| ≤ 2/π içinde ⇒ Çıkış = π · giriş(t − 1)!</text>
    </svg>
    <div class="diagram-caption">Şekil 5.5 (Aufgabe 5.5): Solda (a) ve (b) şıklarının ayrık harmonik çizgileri (yeşil = geçer, kırmızı = kesilir); sağda (c) \(S_3(f)\) dikdörtgeni ile (d) \(S_4(f)\) üçgeninin \([-2/\pi, +2/\pi]\) geçiş bandına milimetrik biçimde tam oturması.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>(d) şıkkında \(t = 1\) tepe değerini iki ayrı yoldan doğrulayalım:<br />
    • <strong>Zaman formülünden:</strong> \(s_4(0) = \left(\frac{2}{\pi}\right)^2 = \frac{4}{\pi^2} \implies g_4(1) = \pi\cdot\frac{4}{\pi^2} = \frac{4}{\pi}\).<br />
    • <strong>Spektrum alanından (\(g_4(1) = \int G_4(f)e^{j2\pi f\cdot 1}\mathrm{d}f\)):</strong> \(e^{-j2\pi f}\cdot e^{+j2\pi f} = 1\) olduğundan \(\int_{-2/\pi}^{2/\pi} 2\Lambda\!\left(\frac{\pi}{2}f\right)\mathrm{d}f = \frac{1}{2}\cdot(\text{taban }\tfrac{4}{\pi})\cdot(\text{yükseklik }2) = \frac{4}{\pi}\;\checkmark\)! İki yol tam eşleşti!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Açısal Frekans \(\omega\) ile Normal Frekans \(f\)’yi Asla Karıştırma!</div>
    <p>\(\sin[4(t-1)]\) ifadesindeki \(4\) sayısı <em>frekans \(f_{\text{g}}\) değil</em>, <strong>açısal kesim frekansı \(\omega_{\text{g}} = 2\pi f_{\text{g}} = 4\)</strong>’tür! Dolayısıyla \(f_{\text{g}} = \frac{2}{\pi}\) olur. (a) şıkkındaki \(\cos(6t + \pi/2)\)’de de \(\omega_1 = 6 \implies f_1 = \frac{3}{\pi}\)’dir. İkisini aynı birimde (\(\omega\) ile \(\omega\) ya da \(f\) ile \(f\)) kıyasla ki \(\pi\) çarpanı yüzünden hata çıkmasın!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU KT-19 -->
<div class="practice-card" id="kt19-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-19 (Aufgabe 5.2–5.5 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">İdeal TP • si²·cos Sentezi • Çoklu Giriş Filtreleme</span>
  </div>
  <p>Aufgabe 5.2, 5.3, 5.4 ve 5.5 becerilerinin tamamını tek bir mini sınavda sına:<br />
  <strong>a)</strong> Kesim frekansı \(f_{\text{g}} = 35\text{ Hz}\) olan ideal alçak geçiren bir filtreye periyodu \(T = \dfrac{1}{8}\text{ s}\) olan periyodik \(s(t)\) sinyali uygulanıyor ve çıkışta \(g(t) = s(t)\) gözleniyor. Hangi \(S_{\text{p}}(k)\) katsayıları kesinlikle \(0\)’dır?<br />
  <strong>b)</strong> Transfer fonksiyonu \(H(f) = \dfrac{\sin^2(4\pi f)\cdot\cos(6\pi f)}{(\pi f)^2}\) olan LTI sistemin dürtü yanıtı \(h(t)\)’yi bulunuz ve \(H(0) = \int_{-\infty}^{\infty} h(t)\,\mathrm{d}t\) alan kontrolünü yapınız.<br />
  <strong>c)</strong> Dürtü yanıtı \(h(t) = \dfrac{\sin\big[6(t - 2)\big]}{t - 2}\) olan LTI sistemin transfer fonksiyonu \(H(f)\)’yi çıkarınız ve girişe \(s(t) = 2\cos(4t) + 5\sin(8t)\) uygulandığında çıkış \(g(t)\)’yi bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Önce \(f_0 = 1/T = 8\text{ Hz}\) bul, sonra \(|k|\cdot 8 > 35\) eşitsizliğini çöz (mutlak değeri unutma!). (b) Paydada \((\pi f)^2\) var; sinüsün içi \(4\pi f = 4(\pi f)\) olduğundan pay ve paydayı \(4^2 = 16\) ile çarp! (c) \(h(t) = 6\operatorname{si}[6(t-2)]\) yazarak \(\omega_{\text{g}} = 6\), kazanç \(\pi\) ve gecikme \(t_0 = 2\text{ s}\) değerlerini oku!</div>
  <div class="hint-panel" data-hint-panel="2">(b) \(\operatorname{si}^2(4\pi f) \leftrightarrow \frac{1}{4}\Lambda\!\left(\frac{t}{4}\right)\) ve \(\cos(6\pi f) = \cos(2\pi f \cdot 3) \leftrightarrow \frac{1}{2}[\delta(t + 3) + \delta(t - 3)]\). (c) \(H(f) = \pi\operatorname{rect}\!\left(\frac{\pi f}{6}\right)e^{-j4\pi f}\); \(\omega \le 6\) olan terim \(\pi\) ile çarpılıp \(2\text{ s}\) gecikir, \(\omega > 6\) olan sıfırlanır!</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(S_{\text{p}}(k) = 0\) für \(|k| > 4\). (b) \(h(t) = 2\left[\Lambda\!\left(\frac{t+3}{4}\right) + \Lambda\!\left(\frac{t-3}{4}\right)\right]\), alan \(= 2(4 + 4) = 16 = H(0)\). (c) \(g(t) = 2\pi\cos\big[4(t - 2)\big]\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-19)</summary>
    <div class="sol-body">
      <p><strong>a)</strong> \(T = \frac{1}{8}\text{ s} \implies f_0 = \frac{1}{T} = 8\text{ Hz}\). Durdurma bandı koşulu:</p>
      \[ |k|\cdot f_0 > f_{\text{g}} \iff 8|k| > 35 \iff |k| > \frac{35}{8} = 4{,}375 \]
      <p>\(k \in \mathbb{Z}\) olduğundan \(|k| = 4\) (\(32 \le 35\)) geçer, \(|k| \ge 5\) (\(40 > 35\)) kesilir \(\implies \boxed{S_{\text{p}}(k) = 0 \text{ für } |k| > 4}\).</p>

      <p><strong>b)</strong> \((4\pi f)^2 = 16(\pi f)^2\) olduğundan pay ve paydayı \(16\) ile çarpalım:</p>
      \[ H(f) = 16\,\frac{\sin^2(4\pi f)}{(4\pi f)^2}\cdot\cos(6\pi f) = 16\,\operatorname{si}^2(4\pi f)\cdot\cos(2\pi f \cdot 3) \]
      <p>Ters FT çiftleri: \(\operatorname{si}(4\pi f) \leftrightarrow \frac{1}{4}\operatorname{rect}(t/4) \implies \operatorname{si}^2(4\pi f) \leftrightarrow \frac{1}{16}\cdot 4\Lambda(t/4) = \frac{1}{4}\Lambda(t/4)\). Baştaki \(16\) ile çarpınca \(4\Lambda(t/4)\). Ayrıca \(\cos(2\pi f\cdot 3) \leftrightarrow \frac{1}{2}[\delta(t+3) + \delta(t-3)]\). Konvolüsyon:</p>
      \[ h(t) = \left[4\,\Lambda\!\left(\frac{t}{4}\right)\right] * \left[\frac{1}{2}\delta(t+3) + \frac{1}{2}\delta(t-3)\right] = \boxed{2\left[\Lambda\!\left(\frac{t + 3}{4}\right) + \Lambda\!\left(\frac{t - 3}{4}\right)\right]} \]
      <p><em>Alan Kontrolü:</em> \(H(0) = 16\cdot 1^2\cdot 1 = 16\). Her \(\Lambda(t/4)\) üçgeninin tabanı \(8\), yüksekliği \(1\), alanı \(4\); toplam alan \(2\cdot(4 + 4) = 16 = H(0)\;\checkmark\)!</p>

      <p><strong>c)</strong> \(h(t) = 6\,\operatorname{si}[6(t - 2)]\). \(2\pi f_{\text{g}} = 6 \implies f_{\text{g}} = \frac{3}{\pi}\) (yani \(\omega_{\text{g}} = 6\)) ve gecikme \(t_0 = 2\text{ s}\):</p>
      \[ \boxed{H(f) = \pi\,\operatorname{rect}\!\left(\frac{\pi f}{6}\right)\,e^{-j4\pi f}} \]
      <p>Giriş \(s(t) = 2\cos(4t) + 5\sin(8t)\) için her terimi \(\omega_{\text{g}} = 6\) ile kıyaslayalım:</p>
      <ul>
        <li>\(2\cos(4t)\): \(\omega_1 = 4 \le 6\) \(\implies\) <strong>GEÇER!</strong> \(\pi\) ile çarpılır ve \(2\text{ s}\) gecikir: \(2\pi\cos[4(t - 2)]\).</li>
        <li>\(5\sin(8t)\): \(\omega_2 = 8 > 6\) \(\implies\) <strong>DURDURULUR!</strong> (\(0\)).</li>
      </ul>
      \[ \boxed{g(t) = 2\pi\cos\!\big[4(t - 2)\big]} \quad \checkmark \]
    </div>
  </details>
</div>

<!-- ======================================================================
     SORU TİPİ KT-20: İDEAL BANDPASS SİSTEM & EŞDEĞER ALÇAK GEÇİREN (h_T)
     Aufgabe 5.6 (a–c) + Özgün Pratik Kartı KT-20
     ====================================================================== -->
<div class="rezept-box" id="kt-20">
  <div class="rezept-title">🧪 SORU TİPİ KT-20 (Aufgabe 5.6) — Çözüm Tarifi (Rezept): İdeal Bandpass Sistem &amp; Eşdeğer Alçak Geçiren (Äquivalentes Tiefpasssystem \(h_{\text{T}}(t)\))</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Bir alçak geçiren dürtü yanıtı \(h_1(t)\)’nin \(\sin(2\pi F t)\) veya \(\cos(2\pi F t)\) ile çarpılarak bant geçiren (<span class="de-term" data-tr="Bant geçiren filtre: Yalnızca belirli bir frekans aralığını geçiren filtre">Bandpass</span>) oluşturulduğu, Dirac tarağından tek bir sinüs/kosinüs ayıklama aralığı istendiği ve belirli bir referans orta frekansı \(f_0\) (<span class="de-term" data-tr="Orta / referans frekans: Eşdeğer alçak geçiren sistemin aşağı çekilirken referans aldığı frekans">Mittenfrequenz</span>) etrafında <strong>\(H_{\text{T}}(f)\) / \(h_{\text{T}}(t)\)</strong> sorulduğu her yerde bu 4 adımı izle:</p>
  <ol>
    <li><strong>Modülasyon ile \(H(f)\) Çıkar:</strong>
      <ul>
        <li>\(\cos(2\pi F t) \leftrightarrow \frac{1}{2}[\delta(f - F) + \delta(f + F)] \implies H(f) = \frac{1}{2}[H_1(f - F) + H_1(f + F)]\) (reel, çift).</li>
        <li>\(\sin(2\pi F t) \leftrightarrow \frac{1}{2j}[\delta(f - F) - \delta(f + F)] \implies H(f) = \frac{1}{2j}[H_1(f - F) - H_1(f + F)]\) (<strong>\(\frac{1}{j} = -j\)</strong>: sağ bant \(-j\), sol bant \(+j\)!).</li>
      </ul>
    </li>
    <li><strong>Dirac Tarağı Penceresi:</strong> \(T\) periyotlu tarak \(\sum \delta(t - nT) \leftrightarrow \frac{1}{T}\sum\delta(f - \frac{k}{T})\). İstenen \(F_1\) çizgisinin pozitif geçiş bandı \((F - B/2,\; F + B/2)\) içine düşme şartını yaz ve komşu çizgilerin dışarıda kaldığını kontrol et!</li>
    <li><strong>3 Adımda ÄTP (\(H_{\text{T}}(f) \to h_{\text{T}}(t)\)):</strong>
      <ul>
        <li><em>Adım 3a:</em> \(H_+(f) = 2\,H(f)\,\varepsilon(f)\) (negatif bandı sil, pozitif bandı \(2\) ile çarp!).</li>
        <li><em>Adım 3b:</em> Soruda verilen referans \(f_0\)’ı dikkatle oku (her zaman \(F\) olmayabilir — 5.6c’de \(f_0 = F - 1\)!) ve \(H_{\text{T}}(f) = H_+(f + f_0)\) yaz!</li>
        <li><em>Adım 3c:</em> Ters FT al; eğer \(H_{\text{T}}(f)\) merkezi \(f_{\text{s}} \neq 0\)’da ise zaman alanında mutlaka \(e^{+j2\pi f_{\text{s}} t}\) faz çarpanı gelir!</li>
      </ul>
    </li>
    <li><strong>Altın Geri Dönüş Testi:</strong> \(\operatorname{Re}\!\left\{h_{\text{T}}(t)\,e^{j2\pi f_0 t}\right\}\) hesabını 2 satırda yap; tam olarak başlangıçtaki \(h(t)\) geri dönüyorsa çözümün %100 garantilidir!</li>
  </ol>
</div>

<!-- AUFGABE 5.6 -->
<article class="aufgabe-card" id="k5-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 5.6 (a–c) — İdeal Bandpass, Dirac Tarağından \(F_1 = 6\) Ayıklama &amp; \(f_0 = F - 1\) Referanslı ÄTP (\(h_{\text{T}}(t)\))</div>
    <span class="page-ref">Kitap S. 17 (PDF s. 23) • Çözüm S. 53 (PDF s. 59)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru:</strong> Aşağıdaki dürtü yanıtıyla verilen ideal bir bant geçiren sistem (<span class="de-term" data-tr="İdeal bant geçiren filtre: Yalnızca pozitif ve negatif ±F etrafındaki dikdörtgen bantları geçiren filtre">idealer Bandpass</span>) ele alınsın:</p>
    \[ h(t) = h_1(t) \cdot \sin(2\pi F t) \quad \text{mit } F > 1 \]
    <p>Burada \(h_1(t)\), transfer fonksiyonu \(H_1(f) = 2 \cdot \operatorname{rect}\!\left(\dfrac{f}{2}\right)\) olan ideal bir alçak geçiren filtrenin dürtü yanıtıdır.<br />
    <strong>a)</strong> \(H(f)\)’yi belirleyiniz ve çiziniz.<br />
    <strong>b)</strong> Bandpass sisteminin girişine periyodu \(T = \dfrac{1}{3}\) olan bir Dirac dürtü tarağı (<span class="de-term" data-tr="Dirac dürtü tarağı / dizisi: Eşit T aralıklarla tekrarlanan sonsuz birim darbeler">Dirac-Impulsfolge</span>) uygulanmaktadır. Hangi \(F\) değerleri için çıkışta \(F_1 = 6\) frekanslı bir sinüs sinyali elde edilir?<br />
    <strong>c)</strong> \(h(t)\) sisteminin, orta/referans frekansı (<span class="de-term" data-tr="Orta / referans frekans: Eşdeğer alçak geçirenin tanımlandığı taşıyıcı referans frekansı">Mittenfrequenz</span>) \(f_0 = F - 1\)’e göre <strong>eşdeğer alçak geçiren sistemini</strong> (<span class="de-term" data-tr="Eşdeğer alçak geçiren sistem: H_T(f) = H_+(f + f₀) ↔ h_T(t)">äquivalentes Tiefpasssystem</span>) \(h_{\text{T}}(t)\) olarak belirleyiniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter">Adım 1 / 5</span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Modülasyon konvolüsyonu ile H(f) = j·rect((f+F)/2) − j·rect((f−F)/2) türet">
      <p>Önce \(\sin(2\pi F t)\) fonksiyonunu Euler formülüyle yazıp Fourier dönüşümünü alalım:</p>
      \[ \sin(2\pi F t) = \frac{e^{j2\pi F t} - e^{-j2\pi F t}}{2j} \quad \circ\text{—}\bullet \quad \frac{1}{2j}\Big[\delta(f - F) - \delta(f + F)\Big] \]
      <p>Zaman alanında çarpma \(h(t) = h_1(t)\cdot\sin(2\pi F t)\), frekans alanında konvolüsyondur:</p>
      \[
      \begin{aligned}
      H(f) &= H_1(f) * \frac{1}{2j}\Big[\delta(f - F) - \delta(f + F)\Big] \\
      &= \frac{1}{2j}\Big[H_1(f - F) - H_1(f + F)\Big]
      \end{aligned}
      \]
      <p>Şimdi verilen \(H_1(f) = 2\,\operatorname{rect}\!\left(\frac{f}{2}\right)\) ifadesini yerleştirip \(\frac{2}{2j} = \frac{1}{j}\) sadeleştirmesini yapalım. Kompleks bölme kuralı gereği \(\dfrac{1}{j} = \dfrac{1 \cdot (-j)}{j \cdot (-j)} = \dfrac{-j}{-j^2} = \dfrac{-j}{1} = -j\) olduğundan:</p>
      \[
      \begin{aligned}
      H(f) &= \frac{2}{2j}\left[\operatorname{rect}\!\left(\frac{f - F}{2}\right) - \operatorname{rect}\!\left(\frac{f + F}{2}\right)\right] \\
      &= (-j)\,\operatorname{rect}\!\left(\frac{f - F}{2}\right) - (-j)\,\operatorname{rect}\!\left(\frac{f + F}{2}\right) \\
      &= \boxed{j\,\operatorname{rect}\!\left(\frac{f + F}{2}\right) - j\,\operatorname{rect}\!\left(\frac{f - F}{2}\right)}
      \end{aligned}
      \]
      <p><strong>Çizim sınırları ve simetri kontrolü:</strong><br />
      • Sol bant: \(\left|\frac{f + F}{2}\right| \le \frac{1}{2} \iff -1 \le f + F \le 1 \iff f \in [-F - 1,\; -F + 1]\), değeri <strong>\(+j\)</strong>.<br />
      • Sağ bant: \(\left|\frac{f - F}{2}\right| \le \frac{1}{2} \iff -1 \le f - F \le 1 \iff f \in [F - 1,\; F + 1]\), değeri <strong>\(-j\)</strong>.<br />
      • Sorudaki \(F > 1\) koşulu sayesinde \(-F + 1 < 0 < F - 1\), yani iki dikdörtgen birbirine değmez ve \(f = 0\) etrafında temiz bir boşluk kalır! Ayrıca \(H(f)\) tamamen imajiner ve tek simetriktir (\(H(-f) = -H(f) = H^*(f)\)) çünkü \(h(t) = 4\operatorname{si}(2\pi t)\sin(2\pi F t)\) reel ve tektir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{j} = -j\) işaret dönüşümünü satır satır yaparak sağ bandın \(-j\), sol bandın \(+j\) aldığını kesinleştirdik — bu işaret (c) şıkkındaki \(h_{\text{T}}(t)\)’nin başındaki \(-4j\) katsayısının doğrudan kaynağıdır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): T = 1/3 Dirac tarağının spektrumu ve F₁ = 6 için 5 < F < 7 şartı">
      <p>Girişteki Dirac dürtü tarağı \(s(t) = \sum_{n=-\infty}^{\infty} \delta(t - nT)\) için Fourier dönüşümü (tarak çifti):</p>
      \[ \sum_{n=-\infty}^{\infty} \delta(t - nT) \quad \circ\text{—}\bullet \quad \frac{1}{T}\sum_{k=-\infty}^{\infty} \delta\!\left(f - \frac{k}{T}\right) \]
      <p>\(T = \frac{1}{3}\) koyduğumuzda \(\frac{1}{T} = 3\) olur:</p>
      \[ S(f) = 3 \sum_{k=-\infty}^{\infty} \delta(f - 3k) \]
      <p>Yani giriş spektrumu \(3\) birim aralıklarla dizilmiş sonsuz Dirac çizgilerinden oluşur: \(f \in \{\dots, -9, -6, -3, 0, +3, +6, +9, \dots\}\).</p>
      <p>Çıkışta <strong>yalnızca</strong> \(F_1 = 6\) frekanslı saf bir sinüs elde edebilmek için, filtrenin pozitif geçiş bandı \((F - 1,\; F + 1)\) içine <strong>sadece \(f = 6\) çizgisi düşmeli</strong>, komşu çizgiler olan \(f = 3\) ve \(f = 9\) dışarıda kalmalıdır:</p>
      <ul>
        <li>Önce genişlik kontrolü: Geçiş bandının toplam genişliği \((F + 1) - (F - 1) = 2\)’dir. Komşu Dirac çizgileri arasındaki mesafe ise \(3\)’tür (\(2 < 3\)). Dolayısıyla \(f = 6\) bandın içine girdiğinde \(f = 3\) (\(6 - 3 = 3 > 2\)) ve \(f = 9\) (\(9 - 6 = 3 > 2\)) <em>otomatik olarak</em> dışarıda kalır!</li>
        <li>Tek gereken koşul, \(f = 6\)’nın açık geçiş bandı \((F - 1,\; F + 1)\) içinde yer almasıdır (sınır noktaları \(F \pm 1\) belirsiz geçiş kenarı olduğundan kesin eşitsizlik yazılır):</li>
      </ul>
      \[
      \begin{aligned}
      F - 1 < 6 < F + 1 &\iff (F - 1 < 6) \;\text{ ve }\; (6 < F + 1) \\
      &\iff (F < 7) \;\text{ ve }\; (5 < F) \\
      &\iff \boxed{5 < F < 7}
      \end{aligned}
      \]
      <p><em>Harika bonus kontrol (Çıkış gerçekten kosinüs değil SİNÜS mü?):</em> \(5 < F < 7\) iken yalnızca \(f = \pm 6\) çizgileri geçer: \(G(f) = 3\delta(f - 6)\cdot(-j) + 3\delta(f + 6)\cdot(+j) = 6 \cdot \frac{\delta(f - 6) - \delta(f + 6)}{2j}\) (çünkü \(\frac{6}{2j} = \frac{3}{j} = -3j\)) \(\;\bullet\text{—}\circ\; g(t) = 6\sin(2\pi \cdot 6t)\)! Sadece frekansı değil, fazı da tam sinüs çıkar ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce \(T = 1/3\) tarağının \(3\) aralıklı çizgilerini çıkardık, bant genişliğinin \(2 < 3\) olması sayesinde komşu çizgilerin zaten giremeyeceğini doğruladık ve \(F - 1 < 6 < F + 1\) eşitsizliğini iki yandan çözerek \(5 < F < 7\) aralığını bulduk.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c — 1. Alt Adım): Analitik spektrum H₊(f) = 2·H(f)·ε(f) oluştur">
      <p>Köprü 0.3’te kurduğumuz 3 adımlı ÄTP tarifinin ilk adımını uyguluyoruz: Negatif frekansları sil (\(\varepsilon(f) = 0\) için \(f < 0\)), pozitif frekansları \(2\) ile çarp (\(\varepsilon(f) = 1\) için \(f > 0\)):</p>
      \[ H_+(f) = 2\,H(f)\,\varepsilon(f) \]
      <p>\(F > 1\) olduğu için:</p>
      <ul>
        <li>Sol bant \(j\operatorname{rect}\!\left(\frac{f+F}{2}\right)\) tamamen \(f \le -F + 1 < 0\) bölgesindedir \(\implies \varepsilon(f) = 0\) ile <strong>tamamen silinir!</strong></li>
        <li>Sağ bant \(-j\operatorname{rect}\!\left(\frac{f-F}{2}\right)\) tamamen \(f \ge F - 1 > 0\) bölgesindedir \(\implies \varepsilon(f) = 1\) kalır ve \(2\) ile çarpılır!</li>
      </ul>
      \[ H_+(f) = 2 \cdot \left[-j\,\operatorname{rect}\!\left(\frac{f - F}{2}\right)\right] = -2j\,\operatorname{rect}\!\left(\frac{f - F}{2}\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(H(f)\)’nin negatif frekans ayna kopyasını attık ve gerçek sinyale dönerken \(\operatorname{Re}\{\cdot\}\) işleminin getireceği \(\frac{1}{2}\) faktörünü şimdiden telafi etmek için pozitif bandı \(2\) ile çarptık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c — 2. Alt Adım): Referans frekansı f₀ = F − 1 ile sola kaydır ⇒ H_T(f)">
      <p><strong>DİKKAT (Sorunun Kalbi!):</strong> Soru, referans/orta frekans olarak bandın merkezi olan \(F\)’yi <em>değil</em>, <strong>\(f_0 = F - 1\)</strong> değerini seçmemizi istiyor! ÄTP tanımı gereği \(H_{\text{T}}(f) = H_+(f + f_0)\) formülünde \(f\) yerine \(f + (F - 1)\) yazalım:</p>
      \[
      \begin{aligned}
      H_{\text{T}}(f) &= H_+\big(f + (F - 1)\big) \\
      &= -2j\,\operatorname{rect}\!\left(\frac{\big[f + (F - 1)\big] - F}{2}\right) \\
      &= -2j\,\operatorname{rect}\!\left(\frac{f + F - 1 - F}{2}\right) \\
      &= \boxed{-2j\,\operatorname{rect}\!\left(\frac{f - 1}{2}\right)}
      \end{aligned}
      \]
      <p><strong>Geometrik kontrol:</strong> \(H_+(f)\) dikdörtgeni \([F - 1,\; F + 1]\) aralığında duruyordu. Bunu sola \(f_0 = F - 1\) kadar kaydırdığımızda yeni sol kenar \((F - 1) - (F - 1) = 0\), yeni sağ kenar ise \((F + 1) - (F - 1) = 2\) olur! Gerçekten \(\operatorname{rect}\!\left(\frac{f - 1}{2}\right)\) merkezi \(f = +1\) ve yarı genişliği \(1\) olan, yani tam \([0,\; 2]\) aralığında oturan dikdörtgendir ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(f_0 = F - 1\) seçimi yüzünden \(H_{\text{T}}(f)\) orijine tam ortalanmadı, \([0, 2]\) aralığında (merkezi \(+1\)’de) kaldı; bir sonraki adımda bu \(+1\)’lik kayma zaman alanına doğrudan \(e^{+j2\pi t}\) kompleks fazı olarak yansıyacak!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (c — 3. Alt Adım): Ters FT ile h_T(t) = −4j·si(2πt)·e^(j2πt) bul ve Altın Sağlama yap">
      <p>Önce orijine ortalanmış dikdörtgenin ters Fourier dönüşümünü yazalım (genişlik \(B = 2 \implies 2 f_{\text{g}} = 2 \implies f_{\text{g}} = 1\)):</p>
      \[ \operatorname{rect}\!\left(\frac{f}{2}\right) \quad \bullet\text{—}\circ \quad 2\,\operatorname{si}(2\pi t) \]
      <p>Şimdi frekans kaydırma (modülasyon) teoremini uygulayalım: Frekans ekseninde sağa \(f_{\text{s}}\) kayma (\(X(f - f_{\text{s}})\)), zaman alanında <strong>\(e^{+j2\pi f_{\text{s}} t}\)</strong> ile çarpmadır! Burada \(f_{\text{s}} = +1\) olduğundan:</p>
      \[ \operatorname{rect}\!\left(\frac{f - 1}{2}\right) \quad \bullet\text{—}\circ \quad 2\,\operatorname{si}(2\pi t)\,e^{j2\pi t} \]
      <p>Başındaki \(-2j\) sabit katsayısını da eklediğimizde (\(-2j \cdot 2 = -4j\)):</p>
      \[ \boxed{h_{\text{T}}(t) = -4j\,\operatorname{si}(2\pi t)\,e^{j2\pi t}} \]
      <p><strong>Altın Geri Dönüş Sağlaması (\(h(t) = \operatorname{Re}\{h_{\text{T}}(t)\,e^{j2\pi f_0 t}\}\), \(f_0 = F - 1\)):</strong></p>
      \[
      \begin{aligned}
      h_{\text{T}}(t)\,e^{j2\pi (F - 1) t} &= -4j\,\operatorname{si}(2\pi t)\,e^{j2\pi t}\,e^{j2\pi (F - 1) t} \\
      &= -4j\,\operatorname{si}(2\pi t)\,e^{j2\pi F t} \\
      &= -4j\,\operatorname{si}(2\pi t)\Big[\cos(2\pi F t) + j\sin(2\pi F t)\Big] \\
      &= \underbrace{-4j\,\operatorname{si}(2\pi t)\cos(2\pi F t)}_{\text{saf imajiner}} \underbrace{- 4 j^2\,\operatorname{si}(2\pi t)\sin(2\pi F t)}_{=\,+4\,\operatorname{si}(2\pi t)\sin(2\pi F t)\text{ (reel!)}}
      \end{aligned}
      \]
      <p>Reel kısmı aldığımızda (\(j^2 = -1 \implies -4j^2 = +4\) ve \(H_1(f) = 2\operatorname{rect}(f/2) \leftrightarrow h_1(t) = 4\operatorname{si}(2\pi t)\)):</p>
      \[ \operatorname{Re}\!\left\{h_{\text{T}}(t)\,e^{j2\pi (F - 1) t}\right\} = 4\,\operatorname{si}(2\pi t)\,\sin(2\pi F t) = h_1(t)\,\sin(2\pi F t) = h(t) \quad \checkmark\checkmark\checkmark \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Frekans kaydırma teoremiyle \(h_{\text{T}}(t)\)’yi elde ettik ve en sonunda \(h(t) = \operatorname{Re}\{h_{\text{T}}(t)e^{j2\pi(F-1)t}\}\) sağlamasını yaparak \(-4j\) katsayısının, \(2\pi t\) argümanının ve \(e^{+j2\pi t}\) üssünün her birinin %100 doğru olduğunu kanıtladık!</div>
    </div>
  </div>

  <!-- SVG 5: Aufgabe 5.6 Bandpass H(f) -> Analytic H_+(f) -> Equivalent TP H_T(f) Visual Transformation -->
  <div class="diagram-box">
    <svg id="k5-56-svg" viewBox="0 0 860 365" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 5.6 ideal bandpass H(f), Dirac tarağı 5 &lt; F &lt; 7 penceresi, H_+(f) ve H_T(f) dönüşüm diyagramı">
      <defs>
        <marker id="k5-56-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <marker id="k5-56-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-green)"/>
        </marker>
        <marker id="k5-56-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-purple)"/>
        </marker>
        <marker id="k5-56-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cyan)"/>
        </marker>
      </defs>

      <!-- TOP WIDE PANEL: (a) H(f) + (b) Dirac Comb Window -->
      <rect x="8" y="8" width="844" height="162" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="430" y="28" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">a &amp; b) Bandpass H(f) = j·rect((f+F)/2) − j·rect((f−F)/2)  ve  Dirac Tarağı (T = 1/3 ⇒ Δf = 3,  5 &lt; F &lt; 7)</text>
      <!-- Axes: origin f=0 at x=430, y=0 at y=98 -->
      <line x1="36" y1="98" x2="824" y2="98" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k5-56-arr-m)"/>
      <line x1="430" y1="156" x2="430" y2="42" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k5-56-arr-m)"/>

      <!-- Left rect [-F-1, -F+1] with height +j (y=58..98), centered at x=210 (F=5.8 -> ~220px), width=90px (165..255) -->
      <rect x="165" y="58" width="90" height="40" fill="var(--rwth-blue)" opacity="0.22" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <line x1="255" y1="58" x2="430" y2="58" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,3"/>

      <!-- Right rect [F-1, F+1] with height -j (y=98..138), centered at x=650 (605..695) -->
      <rect x="605" y="98" width="90" height="40" fill="var(--rwth-blue)" opacity="0.22" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <line x1="430" y1="138" x2="605" y2="138" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,3"/>

      <!-- Dirac comb spikes at f = 3 (x=540), f = 6 (x=662 inside [605,695]!), f = 9 (x=780) and symmetric -3,-6,-9 -->
      <line x1="540" y1="98" x2="540" y2="68" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="3,2"/>
      <circle cx="540" cy="68" r="2.8" fill="var(--accent-amber)"/>
      <text x="540" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">f=3 (dış)</text>

      <line x1="662" y1="98" x2="662" y2="54" stroke="var(--accent-green)" stroke-width="2.8" marker-end="url(#k5-56-arr-g)"/>
      <text x="662" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">f = 6 ✓ GEÇER!</text>

      <line x1="780" y1="98" x2="780" y2="68" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="3,2"/>
      <circle cx="780" cy="68" r="2.8" fill="var(--accent-amber)"/>
      <text x="780" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">f=9 (dış)</text>

      <!-- Symmetric -6 spike passing left band -->
      <line x1="198" y1="98" x2="198" y2="54" stroke="var(--accent-green)" stroke-width="2.5" marker-end="url(#k5-56-arr-g)"/>
      <text x="198" y="48" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">f = −6 ✓</text>

      <!-- Labels on axes -->
      <text x="438" y="54" font-size="11" font-weight="800" fill="var(--rwth-blue)">H(f) [saf imajiner]</text>
      <text x="422" y="62" text-anchor="end" font-size="11" font-weight="800" fill="var(--rwth-blue)">+j</text>
      <text x="422" y="142" text-anchor="end" font-size="11" font-weight="800" fill="var(--rwth-blue)">−j</text>
      <text x="822" y="114" text-anchor="end" font-size="11" font-weight="800" fill="var(--text)">f</text>

      <text x="165" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−F−1</text>
      <text x="210" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">−F</text>
      <text x="255" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">−F+1</text>

      <text x="605" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">F−1</text>
      <text x="650" y="153" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">F</text>
      <text x="695" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">F+1</text>
      <text x="430" y="166" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">F &gt; 1 ⇒ iki bant asla çakışmaz; 5 &lt; F &lt; 7 ⇒ sadece ±6 Hz geçer → g(t) = 6 sin(12πt)</text>

      <!-- Down-left transition arrow to Bottom Left -->
      <line x1="215" y1="170" x2="215" y2="196" stroke="var(--accent-cyan)" stroke-width="2.4" marker-end="url(#k5-56-arr-c)"/>
      <text x="225" y="188" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">c-1) H₊(f) = 2·H(f)·ε(f)</text>

      <!-- BOTTOM LEFT PANEL: H_+(f) -->
      <rect x="8" y="198" width="400" height="158" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="208" y="218" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">c-1) Analitik Spektrum: H₊(f) = −2j·rect((f − F)/2)</text>
      <!-- Axes: origin f=0 at x=165, y=0 at y=256 -->
      <line x1="24" y1="256" x2="394" y2="256" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-56-arr-m)"/>
      <line x1="165" y1="342" x2="165" y2="230" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-56-arr-m)"/>
      <!-- Deleted negative band ghost -->
      <rect x="46" y="232" width="70" height="24" fill="none" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="4,3" opacity="0.5"/>
      <text x="81" y="248" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">SİLİNDİ</text>
      <!-- Doubled positive band at [F-1, F+1] -> x=265..345, height -2j (y=256..316) -->
      <rect x="265" y="256" width="80" height="60" fill="var(--accent-cyan)" opacity="0.26" stroke="var(--accent-cyan)" stroke-width="2.4"/>
      <line x1="165" y1="316" x2="265" y2="316" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,3"/>
      <text x="158" y="320" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-cyan)">−2j</text>
      <text x="265" y="247" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">F−1</text>
      <text x="305" y="247" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">F</text>
      <text x="345" y="247" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">F+1</text>
      <text x="172" y="242" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">H₊(f)</text>
      <text x="392" y="270" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--text)">f</text>
      <!-- Shift arrow indicating shift left by F-1 -->
      <path d="M 265 330 L 172 330" fill="none" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#k5-56-arr-p)"/>
      <text x="218" y="346" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-purple)">Sola f₀ = F − 1 kaydır!</text>

      <!-- Horizontal arrow between Bottom Left and Bottom Right -->
      <line x1="410" y1="278" x2="446" y2="278" stroke="var(--accent-purple)" stroke-width="2.6" marker-end="url(#k5-56-arr-p)"/>
      <text x="428" y="268" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-purple)">f+F−1</text>

      <!-- BOTTOM RIGHT PANEL: H_T(f) -->
      <rect x="452" y="198" width="400" height="158" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="652" y="218" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">c-2) Eşdeğer TP: H_T(f) = −2j·rect((f − 1)/2)  [0, 2]</text>
      <!-- Axes: origin f=0 at x=600, y=0 at y=256 -->
      <line x1="472" y1="256" x2="836" y2="256" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-56-arr-m)"/>
      <line x1="600" y1="342" x2="600" y2="230" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k5-56-arr-m)"/>
      <!-- Shifted rect [0, 2]: x=600..696, height -2j (y=256..316) -->
      <rect x="600" y="256" width="96" height="60" fill="var(--accent-purple)" opacity="0.28" stroke="var(--accent-purple)" stroke-width="2.6"/>
      <line x1="648" y1="256" x2="648" y2="316" stroke="var(--accent-purple)" stroke-width="1.3" stroke-dasharray="3,2"/>
      <text x="592" y="320" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-purple)">−2j</text>
      <text x="600" y="247" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">0</text>
      <text x="648" y="247" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">+1</text>
      <text x="696" y="247" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">+2</text>
      <text x="608" y="240" font-size="10.5" font-weight="800" fill="var(--accent-purple)">H_T(f)</text>
      <text x="834" y="270" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--text)">f</text>
      <!-- Key callout box -->
      <rect x="708" y="274" width="132" height="58" rx="8" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="1.3"/>
      <text x="774" y="292" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">Merkez f_s = +1!</text>
      <text x="774" y="307" text-anchor="middle" font-size="9.5" fill="var(--text)">⇒ zaman alanında</text>
      <text x="774" y="322" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">e^(+j2πt) gelir!</text>
      <text x="652" y="348" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">h_T(t) = −4j · si(2πt) · e^(j2πt)</text>
    </svg>
    <div class="diagram-caption">Şekil 5.6 (Aufgabe 5.6): Üstte saf imajiner Bandpass \(H(f)\) ve \(5 < F < 7\) penceresinden yalnızca \(f = \pm 6\) çizgilerinin geçmesi; sol altta \(H_+(f) = 2H(f)\varepsilon(f)\); sağ altta \(f_0 = F - 1\) kadar sola kaydırılmış \([0, 2]\) tabanlı \(H_{\text{T}}(f)\). <a href="#klab-echo-bp" onclick="goKguSec('sec-k-labs-quiz','klab-echo-bp');return false"><strong>🧪 Lab K3’te \(F\) sürgüsüyle \(5 < F < 7\) penceresini canlı test et →</strong></a></div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung — Referans Frekansı \(F\) Seçilseydi Ne Olurdu?)</div>
    <p>Karşılaştırma için referans frekansını \(f_0 = F - 1\) değil de bandın tam ortası \(f_0 = F\) seçseydik: \(H_{\text{T}}(f) = -2j\operatorname{rect}(f/2)\) ve \(h_{\text{T}}(t) = -4j\operatorname{si}(2\pi t)\) çıkacaktı. Referansı \(1\text{ Hz}\) aşağı (\(F - 1\)) çektiğimizde \(H_{\text{T}}(f)\) bandı \(+1\text{ Hz}\) sağa kaydı ve zaman alanında tam olarak \(e^{+j2\pi \cdot 1\cdot t}\) çarpanı ortaya çıktı — ki geri dönüşte \(e^{j2\pi(F-1)t}\) ile çarpılınca \(e^{j2\pi t}\cdot e^{j2\pi(F-1)t} = e^{j2\pi F t}\) tekrar tam \(F\) taşıyıcısını verdi ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Aufgabe 5.6’daki 3 Büyük Puan Kaybı Tuzağı!</div>
    <p>1) <strong>\(\frac{1}{j} = -j\) İşaret Tuzağı:</strong> \(\sin(2\pi F t) \leftrightarrow \frac{1}{2j}[\delta(f-F)-\delta(f+F)]\) formülünde pozitif bant \(-j\), negatif bant \(+j\) alır! İşaretleri ters yazarsan \(h_{\text{T}}(t)\)’de \(+4j\) çıkar ve geri dönüşte \(-h(t)\) elde edersin!<br />
    2) <strong>\(H_+(f)\)’de \(2\) Çarpanını Unutmak:</strong> \(H_+(f) = 2 H(f)\varepsilon(f)\) formülündeki \(2\) çarpanı unutulursa \(h_{\text{T}}(t)\) yarı değerde (\(-2j\) yerine \(-4j\)) çıkar!<br />
    3) <strong>\(f_0 = F\) Ezberine Düşmek:</strong> Soruyu dikkatle oku — burada \(f_0 = F - 1\) verilmiş! Sola \(F - 1\) kaydırınca \(\operatorname{rect}\!\left(\frac{f - 1}{2}\right)\) kalır ve \(e^{+j2\pi t}\) çarpanı zorunludur!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU KT-20 -->
<div class="practice-card" id="kt20-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-20 (Aufgabe 5.6 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">Kosinüs Modülasyonlu Bandpass • Dirac Penceresi • Kayık Referanslı ÄTP</span>
  </div>
  <p>Aşağıdaki dürtü yanıtıyla verilen ideal bir bant geçiren sistem ele alınsın:</p>
  \[ h(t) = h_1(t) \cdot \cos(2\pi F t) \quad \text{mit } F > 2 \]
  <p>Burada \(h_1(t)\), transfer fonksiyonu \(H_1(f) = 3 \cdot \operatorname{rect}\!\left(\dfrac{f}{4}\right)\) olan ideal alçak geçiren filtrenin dürtü yanıtıdır.<br />
  <strong>a)</strong> \(H(f)\)’yi hesaplayınız; geçiş bantlarının sınırlarını ve genlik değerlerini belirtiniz.<br />
  <strong>b)</strong> Girişe periyodu \(T = \dfrac{1}{10}\text{ s}\) olan bir Dirac dürtü tarağı uygulandığında çıkışta yalnızca \(F_1 = 20\text{ Hz}\) frekanslı saf bir kosinüs sinyali elde edilmesi için \(F\) hangi açık aralıkta olmalıdır?<br />
  <strong>c)</strong> \(h(t)\) sisteminin, referans (orta) frekansı \(f_0 = F + 1\)’e göre eşdeğer alçak geçiren sistemini hem \(H_{\text{T}}(f)\) hem de \(h_{\text{T}}(t)\) olarak belirleyiniz ve \(h(t) = \operatorname{Re}\{h_{\text{T}}(t)\,e^{j2\pi f_0 t}\}\) geri dönüş kontrolünü yapınız!</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(\cos(2\pi F t) \leftrightarrow \frac{1}{2}[\delta(f-F) + \delta(f+F)]\) kullan; bu kez \(j\) yoktur, iki bant da reel ve pozitif (\(\frac{3}{2}\)) olur! (b) \(T = 1/10 \implies \Delta f = 10\text{ Hz}\); bant genişliği \(4 < 10\) olduğundan sadece \(F - 2 < 20 < F + 2\) yazman yeterlidir!</div>
  <div class="hint-panel" data-hint-panel="2">(c) Önce \(H_+(f) = 2H(f)\varepsilon(f) = 3\operatorname{rect}\!\left(\frac{f - F}{4}\right)\) bul. Ardından \(f_0 = F + 1\) koyarak \(H_{\text{T}}(f) = H_+(f + F + 1)\) hesapla! Dikdörtgen sola \(1\) kaydığı için (\(\operatorname{rect}\!\left(\frac{f + 1}{4}\right)\)), zaman alanında \(e^{-j2\pi t}\) (eksi üslü!) çarpanı gelecek!</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(H(f) = \frac{3}{2}\operatorname{rect}\!\left(\frac{f-F}{4}\right) + \frac{3}{2}\operatorname{rect}\!\left(\frac{f+F}{4}\right)\), bantlar \([-F-2,-F+2]\) ve \([F-2,F+2]\). (b) \(18 < F < 22\). (c) \(H_{\text{T}}(f) = 3\operatorname{rect}\!\left(\frac{f+1}{4}\right)\) ve \(h_{\text{T}}(t) = 12\,\operatorname{si}(4\pi t)\,e^{-j2\pi t}\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-20)</summary>
    <div class="sol-body">
      <p><strong>a)</strong> \(\cos(2\pi F t) \;\circ\text{—}\bullet\; \frac{1}{2}[\delta(f - F) + \delta(f + F)]\) olduğundan frekans alanında konvolüsyon:</p>
      \[ H(f) = H_1(f) * \frac{1}{2}\Big[\delta(f - F) + \delta(f + F)\Big] = \boxed{\frac{3}{2}\,\operatorname{rect}\!\left(\frac{f - F}{4}\right) + \frac{3}{2}\,\operatorname{rect}\!\left(\frac{f + F}{4}\right)} \]
      <p><strong>Sınırlar ve genlik:</strong> \(\left|\frac{f \mp F}{4}\right| \le \frac{1}{2} \iff |f \mp F| \le 2\) olduğundan iki bant \([-F - 2,\; -F + 2]\) ve \([F - 2,\; F + 2]\) aralıklarındadır (her ikisinde genlik \(+\frac{3}{2}\), tamamen reel ve çift!). \(F > 2\) olduğundan bantlar örtüşmez.</p>

      <p><strong>b)</strong> Dirac tarağı \(T = \frac{1}{10}\text{ s} \implies S(f) = 10\sum_{k=-\infty}^{\infty}\delta(f - 10k)\) (çizgiler \(0, \pm 10, \pm 20, \pm 30, \dots\)). Geçiş bandı genişliği \(4 < 10\) olduğu için \(f = 20\) içerideyken \(10\) ve \(30\) zaten dışarıdadır:</p>
      \[ F - 2 < 20 < F + 2 \iff \boxed{18 < F < 22} \]
      <p>(Çıkış doğrulaması: \(G(f) = 10\cdot\frac{3}{2}[\delta(f - 20) + \delta(f + 20)] \;\bullet\text{—}\circ\; g(t) = 30\cos(2\pi\cdot 20t)\) — saf kosinüs ✓!)</p>

      <p><strong>c)</strong> 1) Analitik spektrum (\(F > 2\) olduğundan sol bant tamamen \(f < 0\)’da silinir):</p>
      \[ H_+(f) = 2\,H(f)\,\varepsilon(f) = 2\cdot\frac{3}{2}\,\operatorname{rect}\!\left(\frac{f - F}{4}\right) = 3\,\operatorname{rect}\!\left(\frac{f - F}{4}\right) \]
      <p>2) \(f_0 = F + 1\) kadar sola kaydır (\(H_{\text{T}}(f) = H_+(f + f_0)\)):</p>
      \[ H_{\text{T}}(f) = 3\,\operatorname{rect}\!\left(\frac{\big[f + (F + 1)\big] - F}{4}\right) = \boxed{3\,\operatorname{rect}\!\left(\frac{f + 1}{4}\right)} \qquad (\text{aralık } [-3,\; +1]) \]
      <p>3) Ters FT: \(\operatorname{rect}(f/4) \;\bullet\text{—}\circ\; 4\,\operatorname{si}(4\pi t)\). Frekansta \(f + 1 = f - (-1)\) yani \(f_{\text{s}} = -1\) kayması zaman alanında \(e^{-j2\pi t}\) getirir:</p>
      \[ \boxed{h_{\text{T}}(t) = 3 \cdot 4\,\operatorname{si}(4\pi t)\,e^{-j2\pi t} = 12\,\operatorname{si}(4\pi t)\,e^{-j2\pi t}} \]
      <p>4) <em>Altın Geri Dönüş Kontrolü (\(f_0 = F + 1\)):</em></p>
      \[ \operatorname{Re}\!\left\{h_{\text{T}}(t)\,e^{j2\pi(F+1)t}\right\} = \operatorname{Re}\!\left\{12\,\operatorname{si}(4\pi t)\,e^{-j2\pi t}\,e^{j2\pi(F+1)t}\right\} = \operatorname{Re}\!\left\{12\,\operatorname{si}(4\pi t)\,e^{j2\pi F t}\right\} = \underbrace{12\,\operatorname{si}(4\pi t)}_{=\,h_1(t)}\,\cos(2\pi F t) = h(t) \quad \checkmark \]
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end"><button type="button" class="done-toggle" data-done="sec-k-kap5">✓ Kapitel 5 KGÜ (5.1–5.6) Tamamlandı</button></div>
`;
