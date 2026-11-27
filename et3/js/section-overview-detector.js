window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION 1: ET3 YOL HARİTASI, IENT NOTASYONU & KRİTİK SINAV TUZAKLARI (V01–V08)
============================================================================ */
window.SECTIONS['sec-et3-overview'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">📅 LSK: Perşembe 14.01.2027 (Dynexite • Kap. 1–4 = %100 Kapsam)</span>
    <span class="hero-tag">🎓 Hauptklausur (Asıl Sınav): 17 Mart</span>
    <span class="hero-tag">🏛️ RWTH Aachen • IENT (Prof. Dr.-Ing. Alexander Raake)</span>
    <span class="hero-tag">🧮 Casio fx-991ES Plus 2nd Ed. (10 Senaryo)</span>
    <span class="hero-tag">📚 22 Modül • 11 Canlı Lab • V01–V12</span>
  </div>
  <h1>Sıfırdan Zirveye ET3 Yol Haritası — Signale und Systeme (V01–V12)</h1>
  <p>Matematik, diferansiyel denklemler veya kompleks sayılar temelin zayıf olsa bile hiç endişelenme! Bu platform, RWTH Aachen <span class="de-term" data-tr="İletişim Tekniği Enstitüsü (ET3 kürsüsü)">IENT</span> derslerinin <strong>14.01.2027 LSK</strong> (Bölüm 1–4) müfredatını (<strong>V01 Folie 13 – V12 Folie 43</strong>) sıfırdan sezgi vererek, tek bir cebir adımını atlamadan, her Almanca terimin Türkçe karşılığını yanına koyarak, <strong>11 canlı etkileşimli laboratuvar</strong> ve <strong>görsel Casio simülatörüyle</strong> öğretmek için tasarlandı.</p>
</div>

<div class="callout">
  <div class="callout-title">🎓 Resmi ET3 LSK Bilgisi (V10 F.2 — Dynexite Präsenz • 14.01.2027)</div>
  LSK (<span class="de-term" data-tr="Alıştırma / Bonus Sınavı">Übungsklausur</span>), <strong>Perşembe 14.01.2027</strong> tarihinde yüz yüze <strong>Dynexite</strong> üzerinde yapılır ve <strong>Bölüm 1–4</strong> (<span class="de-term" data-tr="1–12. Ders Sunumları">V01–V12</span>) konularını %100 kapsar. Başarılı olunan yazılı Hauptklausur üzerinde puana göre <strong>3 Notenschritte'ye kadar</strong> bonus sağlar! (Not: LSK tek başına Hauptklausur'u geçirmeye yetmez — ana sınavı geçince notunu sıçratır.)
</div>

<div class="intuition-box">
  <strong>🧠 10 Saniyede ET3 Büyük Resmi (V01–V12 • Kap. 1–4):</strong> ET3 sana dört büyük dünyayı öğretir: (1) <strong>Zaman Alanı</strong> — sinyali dürtülere bölüp <span class="de-term" data-tr="Evrişim / Konvolüsyon">Faltung</span> ile çıkışı bulmak (V01–V03); (2) <strong>Laplace \(p\)-Düzlemi</strong> — DGL, sönüm (<span class="de-term" data-tr="Aşırı/Kritik/Salınımlı Sönüm">Kriech-/Grenz-/Schwingfall</span>), <span class="de-term" data-tr="Basit Kesirlere Ayırma">PBZ</span>, OpAmp ve <span class="de-term" data-tr="Butterworth Filtresi">Butterworth-Filter</span> (V03–V06); (3) <strong>Sürekli Fourier, Hilbert &amp; STFT</strong> — periyodik/aperiodik tayf, nedensellik-Hilbert bağı, analitik sinyal ve pencereleme (V06–V09); (4) <strong>Örnekleme &amp; Zaman Ayrık DSP</strong> — PN-Bode, <span class="de-term" data-tr="Örnekleme Teoremi">Abtasttheorem</span>, Aliasing, periyodiklik \(F/R\in\mathbb{Q}\), FIR/IIR, DTFT, DFT ve Radix-2 FFT (V10–V12)!
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧮 Görsel Casio fx-991ES Plus 2nd Ed. Eğitmeni &amp; IENT Notasyonu</div>
      <div style="font-size:13px;color:var(--text-muted)">LSK (14 Ocak) ve Asıl Sınavda (17 Mart) serbest olan hesap makineni gözü kapalı kullan!</div>
    </div>
    <span class="slide-badge">V01 F.13 – V08 F.39</span>
  </div>

  <div class="callout warn">
    <div class="callout-title">⚠️ Kapsam Notu: Neden V01 Folie 13'ten Başlıyor ve V12'ye Kadar Gidiyor?</div>
    1. ders (<span class="de-term" data-tr="1. Ders Sunumu">V01</span>) slaytlarının ilk 12 sayfası (<strong>Folie 1–12</strong>) ders saatleri, Moodle, KGÜ kayıtları ve kaynak kitap tanıtımıdır. Gerçek sınav içeriği <strong>V01 Folie 13 (<code>Was ist ein Signal?</code>)</strong> ile başlar ve 14.01.2027 LSK kapsamı olan Bölüm 1–4'ün son sayfası <strong>V12 Folie 43</strong>'e kadar eksiksiz kapsanmıştır.
  </div>

  <div class="grid-3">
    <div class="formula-card formula-box">
      <h4>1. Laplace Değişkeni \(p\) (ASLA \(s\) Değil!)</h4>
      \[ p = \sigma + j2\pi f = \sigma + j\omega \]
      <p style="font-size:13.5px;margin-bottom:0">Amerikan kitapları Laplace değişkenine <code>s</code> der; RWTH IENT'de <code>s(t)</code> <strong>giriş sinyali</strong> olduğu için Laplace değişkeni daima <strong>\(p\)</strong> olarak yazılır! Fourier'e geçiş ise sadece \(\sigma = 0 \in \text{KB}\) iken \(p = j2\pi f\) konarak yapılır.</p>
    </div>
    <div class="formula-card formula-box">
      <h4>2. Giriş/Çıkış &amp; Fourier Eşleme Sembolü</h4>
      \[ s(t) \;\longrightarrow\; \boxed{\;\operatorname{Tr}\{\cdot\}\;} \;\longrightarrow\; g(t) \qquad s(t) \fcorr S(f) \]
      <p style="font-size:13.5px;margin-bottom:0">Giriş <span class="de-term" data-tr="Giriş Sinyali">Eingangssignal</span> \(s(t)\), çıkış <span class="de-term" data-tr="Çıkış Sinyali">Ausgangssignal</span> \(g(t)\) (devrelerde \(u_1 \to u_2\)). Fourier dönüşümü için RWTH/Ohm-Lüke sembolü \(\fcorr\) (\(s(t) \fcorr S(f)\)) ve tersi \(\rcorr\) kullanılır!</p>
    </div>
    <div class="formula-card formula-box">
      <h4>3. Kutsal Temel &amp; Tekil Fonksiyonlar</h4>
      <div style="font-size:13.6px;line-height:1.7">
        • <span class="de-term" data-tr="Birim Basamak Fonksiyonu">Sprungfunktion</span>: \(\varepsilon(t) = \begin{cases}0, & t<0 \\ 1, & t\ge 0\end{cases}\)<br>
        • <span class="de-term" data-tr="Dikdörtgen / Üçgen">rect / Dreieck</span>: \(\operatorname{rect}(t)\), \(\Lambda(t) = 1-|t|\)<br>
        • <span class="de-term" data-tr="Kardinal Sinüs / Scha Tarak">si / Scha-Funktion</span>: \(\operatorname{si}(x)=\frac{\sin x}{x}\), \(\Sha(t)=\sum_n \delta(t-n)\)
      </div>
    </div>
  </div>

  <div class="casio-tip callout casio">
    <div class="callout-title">🧮 Yeni: İnteraktif Görsel Casio fx-991ES Plus 2nd Ed. Tuş Simülatörü!</div>
    Sınavda hangi tuşa basacağını ezberleme — simülatör gerçek hesap makinesi üzerinde tuşları yakıp LCD ekranı canlı gösterir! <code>CMPLX</code>, <code>Pol(Re,Im)</code>, <code>MODE 5→3</code> (RLC/Butterworth kökleri), <code>CALC</code> (Zuhaltemethode) ve <code>∫dx</code> (Fourier/Parseval kontrolü) tek tıkla elinin altında.
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn primary" type="button" onclick="goSec('sec-et3-casio')">🧮 Görsel Casio Eğitmenini Aç →</button>
      <button class="btn-mini" type="button" onclick="openCasioScenario(0)">▶ Senaryo 0: H(f) &amp; CMPLX</button>
      <button class="btn-mini" type="button" onclick="openCasioScenario(2)">▶ Senaryo 2: EQN Kök Bulma</button>
    </div>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🗺️ Tıklanabilir ET3 Çalışma Yol Haritası (22 Modül • 11 Canlı Lab • V01–V12)</div>
      <div style="font-size:13px;color:var(--text-muted)">İstediğin modüle tıkla ve doğrudan çalışmaya başla</div>
    </div>
    <span class="slide-badge">22 MODÜL • %100 LSK</span>
  </div>

  <div class="grid-3">
    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Strateji &amp; Refleks</div>
      <h4 style="margin-top:0">🎯 28 Soru Tipi Dedektörü</h4>
      <p style="font-size:12.8px">V01–V12 arasındaki 28 klasik sınav kalıbını görür görmez tanıma ve tuzaktan kaçma rehberi.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-detector')">Dedektörü Aç →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Hesap Makinesi</div>
      <h4 style="margin-top:0">🧮 Görsel Casio Eğitmeni</h4>
      <p style="font-size:12.8px">Gerçekçi Casio fx-991ES Plus 2nd Ed. tuş animasyonu ve LCD ekranla 10 ET3 senaryosu.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-casio')">Simülatörü Aç →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Kavram &amp; Dil</div>
      <h4 style="margin-top:0">📖 165+ Sözlük &amp; 24 Matris</h4>
      <p style="font-size:12.8px">165+ Almanca–Türkçe terim, 3D çevirmeli Flashcard ve 24 zıt kavram karar matrisi.</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn primary" type="button" onclick="goSec('sec-et3-glossary')">Sözlük →</button>
        <button class="btn" type="button" onclick="goSec('sec-et3-compare')">24 Matris →</button>
      </div>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V01 F.13–22 • Lab 1</div>
      <h4 style="margin-top:0">📡 V01A: Sinyaller &amp; Dönüşümler</h4>
      <p style="font-size:12.8px">Euler, 5 temel sinyal, \(s_2(1-t)\) tuzağı ve <strong>Lab 1: \(s(at+b)\)</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v01-signals')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V01 F.23–38 • Lab 2</div>
      <h4 style="margin-top:0">🎛️ V01B: Frekans Yanıtı, RC &amp; LTI</h4>
      <p style="font-size:12.8px">\(H(F)\), 4-bölge faz, RC-Tiefpass, F.37 LTI testleri ve <strong>Lab 2: RC Explorer</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v01-rc-lti')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V01 F.39–49 + V02 • Lab 3</div>
      <h4 style="margin-top:0">🌊 V02A: Faltung &amp; Cebir</h4>
      <p style="font-size:12.8px">Konvolüsyon integrali, <code>rect*rect</code>, <code>rect*h_RC</code> ve <strong>Lab 3: Canlı Faltung</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v02-faltung')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V02 F.21–27 + V03 F.1–18</div>
      <h4 style="margin-top:0">⚡ V02B–V03A: Dirac, Kausalität, BIBO</h4>
      <p style="font-size:12.8px">\(\delta(bt)=\frac{1}{|b|}\delta(t)\), Siebeigenschaft, \(h_\varepsilon\leftrightarrow h\), \(\delta'(t)\), nedensellik &amp; BIBO.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v02v03-dirac')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V03 F.19–42 + V04 • Lab 4</div>
      <h4 style="margin-top:0">🔁 V03B–V04A: Laplace &amp; Pol-Sıfır</h4>
      <p style="font-size:12.8px">Özfonksiyon \(e^{pt}\), \(\mathcal{L}_1/\mathcal{L}_2\), KB kuralları, Örnek 4 ve <strong>Lab 4: \(p\)-Düzlemi</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v03v04-laplace')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V04 F.19–24</div>
      <h4 style="margin-top:0">🔀 V04B: Eindeutigkeit &amp; Operatörler</h4>
      <p style="font-size:12.8px">4 KB durumu (R/R, L/L, L/R, R/L), ters dönüşüm, türev &amp; integral teoremleri.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v04-eindeutig')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V04 F.25–44 • Lab 5</div>
      <h4 style="margin-top:0">🧲 V04C: RLC &amp; PBZ + Lab 5</h4>
      <p style="font-size:12.8px">RLC 3 durum, Polkreis, Zuhaltemethode PBZ ve <strong>Lab 5: RLC Simülatörü</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v04-rlc')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V05 F.25–39</div>
      <h4 style="margin-top:0">📐 V05: İleri PBZ, Çift Kutup &amp; Stabilite</h4>
      <p style="font-size:12.8px">\(Q=P\), \(k\)-katlı kutup türev formülü, katsayı karşılaştırma, eşlenik kutuplar, \(p\)-stabilitesi (\(\xi\le 0\)).</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v05-laplace-stab')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V05 F.40–45 + V06 F.9–32 • Lab 6</div>
      <h4 style="margin-top:0">🎛️ V06A: Sentez, OpAmp &amp; Butterworth</h4>
      <p style="font-size:12.8px">Geri besleme, Direkt/Kaskat/Paralel form, OpAmp devreleri, Butterworth \(P=1,2,3\) ve <strong>Lab 6</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v06-synth-opamp')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V06 Teil 2 + V07 F.2–26 • Lab 7</div>
      <h4 style="margin-top:0">〰️ V06B–V07A: Fourier-Reihen &amp; Gibbs</h4>
      <p style="font-size:12.8px">Ortogonallik, \(S_p(k)\), Parseval gücü, Gibbs aşımı (~%8.95) ve <strong>Lab 7: Gibbs Sentezleyici</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v06v07-fourier-series')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V07 F.27–51 + V08 • Lab 8</div>
      <h4 style="margin-top:0">🌈 V07B–V08: Fourier-Transf., si &amp; Ш(t)</h4>
      <p style="font-size:12.8px">Simetriler, tüm teoremler, \(\operatorname{rect}\fcorr\operatorname{si}\), \(\Sha(t)\), \(\varepsilon(t)\) ve <strong>Lab 8: rect ↔ si</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v07v08-fourier-trans')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V09 F.16–45 • Lab 9</div>
      <h4 style="margin-top:0">🔬 V09: Hilbert, Analitik Sinyal &amp; STFT</h4>
      <p style="font-size:12.8px">\(\varepsilon(t)\), İntegrasyon, \(\operatorname{sgn}\), Hilbert \(s_+(t)\), Allpass, Tab. 3.4, STFT/Gabor ve <strong>Lab 9</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v09-hilbert-stft')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V10 F.2–54 • Lab 10</div>
      <h4 style="margin-top:0">📈 V10: PN-Bode, Örnekleme &amp; Aliasing</h4>
      <p style="font-size:12.8px">PN-Bode &amp; Allpass, \(R\ge 2f_g\), Aliasing, \(F_1=R/2\), diskret faltung ve <strong>Lab 10</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v10-pn-sampling')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V11 F.31–48 + V12 F.17–19</div>
      <h4 style="margin-top:0">💻 V11: Zaman Ayrık, LSI &amp; FIR/IIR</h4>
      <p style="font-size:12.8px">Kronecker \(\delta(n)\), \(F/R\in\mathbb{Q}\), fark denklemi, donanım/C döngüleri &amp; IIR faltung.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v11-lsi-firiir')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">V12 F.20–43 • Lab 11</div>
      <h4 style="margin-top:0">⚡ V12: DTFT (TP/HP), DFT &amp; FFT</h4>
      <p style="font-size:12.8px">IIR 1. Ord. \(|H_a(f)|\), DFT dikgenlik, periyodik rect, Radix-2 FFT \(M\operatorname{lb}M\) ve <strong>Lab 11</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-et3-v12-dtft-dft-fft')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Pratik &amp; Sınav</div>
      <h4 style="margin-top:0">🏆 14 Çözüm • 11 Üreteç • 35 Soru</h4>
      <p style="font-size:12.8px">14 tam çözümlü klasik soru, 11 rastgele sayı üreteci ve 35 soruluk zamanlı LSK denemesi.</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn primary" type="button" onclick="goSec('sec-et3-practice')">Pratik →</button>
        <button class="btn" type="button" onclick="goSec('sec-et3-quiz')">35 Soru →</button>
      </div>
    </div>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🚨 ET3 Sınavında En Çok Puan Kaybettiren 25 Ölümcül Tuzak (V01–V12)</div>
      <div style="font-size:13px;color:var(--text-muted)">1–12: V01–V04 • 13–19: V05–V08 • 20–25: V09–V12 (Hilbert, STFT, Örnekleme, LSI, DTFT, DFT/FFT)</div>
    </div>
    <span class="slide-badge">25 KRİTİK TUZAK</span>
  </div>

  <div class="grid-2">
    <div class="trap-box callout danger">
      <div class="callout-title">1. <code>s(1−t)</code> / <code>s(−t+1)</code> Ters İşlem Sırası Tuzağı (V01 F.21)</div>
      Asla ezbere kaydırma yapma — içine \(\tau = a t + b\) yaz ve eski sınırları \(t\) için çöz! \(s_2(1-t)\)'de \(\tau \in [0,1] \Rightarrow t \in [0,1]\) düz; \(\tau \in [1,2] \Rightarrow t \in [-1,0]\) artan rampa \((1+t)\)!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">2. 4-Bölge Faz Tuzağı \(\varphi(F)\) (V01 F.23–24, V07 F.5)</div>
      \(\arctan(\operatorname{Im}/\operatorname{Re})\) sadece \((-\pi/2, +\pi/2)\) görür! \(\operatorname{Re}\{H\} < 0\) ise <code>k(F)=1</code>: Q2'de <strong>\(+\pi\)</strong>, Q3'te <strong>\(-\pi\)</strong> ekle! (Casio <code>Pol(Re, Im)</code> hatasızdır.)
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">3. <code>s(t) + 5</code> ve <code>s(2t)</code> LTI Sınıflandırma Tuzağı (V01 F.37)</div>
      \(g(t) = s(t) + 5\) <strong>nicht-linear</strong>'dır (\(0 \mapsto 5 \neq 0\))! Tersine \(s(2t)\), \(s(-t)\), \(t\cdot s(t)\) ve \(s(t)\cos(2\pi Ft)\) <strong>lineer</strong> ama <strong>zeitvariant</strong>'tır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">4. Dirac Ölçekleme \(\delta(bt)\) Mutlak Değer Tuzağı (V02 F.23)</div>
      \(\delta(bt) = \frac{1}{|b|}\,\delta(t)\) (\(b \neq 0\)), \(\delta(-t) = +\delta(t)\). Negatif \(b\) sınırları ters çevirip eksiyi yok ettiği için başına asla eksi koyma!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">5. Dirac Çarpma (Siebeigenschaft) vs Faltung (V02 F.24–26)</div>
      Çarpmada \(s(t)\cdot\delta(t-T) = s(T)\cdot\delta(t-T)\) (Dirac kalır!); faltungda \(s(t)*\delta(t-T) = s(t-T)\) (sinyal kayar, Dirac gider!).
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">6. \(h(t) = \frac{d}{dt}h_\varepsilon(t)\) Çarpım Türevi İptali (V03 F.12)</div>
      \((1-e^{-t/(RC)})\varepsilon(t)\) türevinde \((1-e^{-t/(RC)})\delta(t) = (1-1)\delta(t) = 0\) sadeleşir; ama \(t=0\)'da sıçraması olan sistemlerde \(\delta(t)\) kalır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">7. Differentiator BIBO-Kararlılığı Tuzağı (V03 F.18)</div>
      Türev alıcı <strong>BIBO-instabildir!</strong> Sınırlı \(\varepsilon(t)\)'ye \(\delta(t)\) ve sınırlı \(\sin(\omega t)\)'ye \(\omega\cos(\omega t)\) (\(\omega\to\infty\)) verir!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">8. Laplace'da <code>p</code> vs <code>s</code> ve \(\mathcal{L}_1\) vs \(\mathcal{L}_2\) (V03 F.22)</div>
      RWTH'da değişken \(p = \sigma + j2\pi f\)'dir. \(\mathcal{L}_2\)'de <span class="de-term" data-tr="Yakınsama Bölgesi">Konvergenzbereich (KB)</span> yazılmazsa çözüm eksik sayılır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">9. Antikausal İşaret &amp; Yön Tuzağı (V04 F.6)</div>
      \(e^{-bt}\varepsilon(-t) \stackrel{\mathcal{L}_2}{\longleftrightarrow} \mathbf{-}\frac{1}{p+b}\) (\(\operatorname{Re}\{p\} \mathbf{<} -\operatorname{Re}\{b\}\)) — başındaki eksi işaretini ve ters eşitsizliği unutma!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">10. Eindeutigkeit: R/L Kesişimi Boştur (\(\emptyset\))! (V04 F.19–22)</div>
      \(\sigma > -1 \cap \sigma < -2 = \emptyset\) — dördüncü durumda kesişim boştur, böyle bir zaman sinyali yoktur!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">11. KB &amp; BIBO Kriteri (V04 F.17, V05 F.34–39)</div>
      BIBO-stabil \(\iff\) KB sanal ekseni (\(\sigma=0\)) İÇERİR! Kausal ise tüm kutuplar LHP'de (\(\sigma_P < 0\)) olmalı.
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">12. RLC Kriech/Grenz/Schwingfall &amp; \(i(t)=C\dot{u}_2(t)\) (V04 F.25–44)</div>
      \(\xi>1\) (<code>sinh</code>), \(\xi=1\) (\(t e^{-at}\)), \(\xi<1\) (<code>sin/cos</code>) ve daima \(i(t)=C\frac{du_2}{dt}=C\cdot B\cdot h(t)\)!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">13. Realize Edilebilirlik \(Q > P\) &amp; \(A_0 \to \infty\) Tuzağı (V05 F.25, V06 F.19)</div>
      Pay derecesi paydadan büyükse (\(Q > P\)), \(A_0 = \lim_{p\to\infty} H(p) \to \infty\) olur! Direkt formda <strong>türev alıcılar elenemez</strong>; nedensel fiziksel sistemler genelde \(Q \le P\) şartını sağlar (\(Q=P\) ise sabit \(A_0\delta(t)\) terimi doğar!).
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">14. Kayıpsız Osilatör (\(R = 0\)) Kararsızdır! (V05 F.36)</div>
      \(R = 0\) RLC devresi sınırlı görünse de kutuplar tam \(j2\pi f\)-ekseni üzerindedir (\(\sigma = 0\), KB içine dahil değildir)! Doğal frekansı \(\omega_0\) ile uyarılırsa genlik sonsuza büyür — bu yüzden <strong>BIBO-instabildir!</strong>
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">15. Fourier-Reihe \(b_k = -2\operatorname{Im}\{S_p(k)\}\) Eksi İşareti! (V06 F.42)</div>
      Reel sinyalde \(s_p(t) = S_p(0) + 2\sum_{k=1}^\infty [\operatorname{Re}\{S_p(k)\}\cos(2\pi kFt) \mathbf{-} \operatorname{Im}\{S_p(k)\}\sin(2\pi kFt)]\). Yani \(\sin\) katsayısı \(b_k = \mathbf{-2}\operatorname{Im}\{S_p(k)\}\)'dir! Artı yazan işareti kaybeder!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">16. Gibbs Fenomeni (\(N\to\infty\) İle Aşım Yok Olmaz!) (V06 F.52–55)</div>
      \(N\to\infty\) iken hata gücü \(L_{e_{p,N}} \to 0\) sıfıra gider; fakat sıçrama kenarlarındaki <strong>aşım genliği (~%8.95) ASLA sıfıra düşmez</strong>, sadece süreksizliğe doğru sıkışır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">17. İdeal Alçak Geçiren Filtre \(H(f)=\operatorname{rect}(f)\) Nedensel Değildir! (V08 F.26)</div>
      \(H(f) = \operatorname{rect}(f) \rcorr h(t) = \operatorname{si}(\pi t)\). \(\operatorname{si}(\pi t)\) fonksiyonu \(t < 0\) için sıfır değildir; dolayısıyla ideal tuğla duvar filtre fiziksel olarak <strong>kausal değildir (gerçeklenemez)!</strong>
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">18. \(\sin(2\pi Ft)\) Spektrumunda \(\pm j/2\) İşaret Tuzağı! (V08 F.28–31)</div>
      \(\cos(2\pi Ft) \fcorr \frac{1}{2}[\delta(f+F)+\delta(f-F)]\) iken, \(\sin(2\pi Ft) \fcorr \mathbf{\frac{j}{2}}[\delta(f+F) - \delta(f-F)]\)! Dikkat: \(f = -F\)'de <strong>\(+j/2\)</strong>, \(f = +F\)'de <strong>\(-j/2\)</strong> vardır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">19. Basamak \(\varepsilon(t)\)'nin Fourier Dönüşümünde DC Terimi! (V08 F.39)</div>
      \(\frac{d}{dt}\varepsilon(t) = \delta(t) \implies j2\pi f \cdot S_\varepsilon(f) = 1\) yazıp sadece \(\frac{1}{j2\pi f}\) bırakmak YANLIŞTIR! Türev alma DC bileşeni (<span class="de-term" data-tr="Doğru Akım / Ortalama Bileşen">Gleichanteil</span>) siler; doğru sonuç: \(S_\varepsilon(f) = \frac{1}{j2\pi f} + c\cdot\delta(f)\) (standart \(c = 1/2\))!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">20. İntegrasyon Teoreminde \(f = 0\) Dirac Yasağı! (V09 F.21)</div>
      \(\int_{-\infty}^t s(\tau)\,d\tau \fcorr \frac{S(f)}{j2\pi f} + \frac{1}{2}S(0)\delta(f)\) kuralı yalnızca \(S(f)\) içinde <strong>\(f=0\) noktasında Dirac darbesi YOKSA</strong> geçerlidir! Varsa \(\delta(f)\cdot\delta(f)\) çarpımı tanımsızdır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">21. STFT Gauß Penceresi Tam Yeniden Çatılamaz! (V09 F.42–45)</div>
      Gauß penceresinin (Gabor dönüşümü) yan lobu ve sıfırı yoktur ama sonlu genişlikli <code>Hann/Raised-Cosine</code> gibi \(\sum_n w(\tau-nT) = c\) şartını tam sağlayamadığı için ayrık STFT kesitlerinden mükemmel geri çatma mümkün değildir!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">22. İdeal Örnekleme Tek Başına Zeitvariant + \(F_1 = R/2\) Tuzağı! (V10 F.40–43)</div>
      \(s(t)\cdot\sum\delta(t-nT)\) işlemi tek başına <strong>lineerdir ama zamanla değişendir</strong> (LTI olması için önüne ve arkasına ideal Alçak Geçiren gerekir)! Ayrıca tam Nyquist sınırında \(F_1 = R/2\) iken \(\cos(\pi t/T + \varphi)\) örneklendiğinde genlik \(\cos\varphi\) ile bozulur ve faz bilgisi tamamen kaybolur!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">23. Zaman Ayrık Periyodiklik: \(\cos(n)\) Periyodik DEĞİLDİR! (V11 F.34–36)</div>
      Sürekli zamanda her sinüzoid periyodiktir; fakat ayrık zamanda \(\cos(2\pi \frac{F}{R} n)\) yalnızca \(\mathbf{F/R \in \mathbb{Q}}\) (rasyonel) ise periyodiktir! Örneğin \(\cos(n)\)'de \(\frac{F}{R} = \frac{1}{2\pi} \notin \mathbb{Q}\) olduğundan değerler asla kendini tekrar etmez!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">24. Ayrık IIR Katsayısı \(b\) vs Sürekli \(b\) &amp; TP↔HP İşareti! (V12 F.17, 25–27)</div>
      \(g(n) = s(n) + b\,g(n-1)\) (\(|b| < 1\)) sisteminde \(0 < b < 1\) <strong>Tiefpass</strong> iken, \(-1 < b < 0\) \(((-1)^n b^n\varepsilon(n))\) tayfı \(f = 1/2\) kadar kaydırıp <strong>Hochpass</strong> yapar! Ayrıca fark denklemi katsayıları \((a_q, b_p)\) sürekli DGL katsayılarına eşit DEĞİLDİR!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">25. DFT Periyodik Örtüşme &amp; Radix-2 FFT \(M = 2^L\) Koşulu! (V12 F.33–43)</div>
      Sonlu \(L\) uzunluklu sinyale DFT uygularken \(M \ge L\) seçilmezse zaman alanında örtüşme (<span class="de-term" data-tr="Zaman Alanı Örtüşmesi">Zeit-Aliasing</span>) oluşur! FFT hızlanması \(M^2 \to M\operatorname{lb}M\) sadece \(M = 2^L\) blok uzunluklarında her adımda 2'ye bölerek tam verimle çalışır.
    </div>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-et3-overview" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 2: SORU TİPİ DEDEKTÖRÜ (28 KALIP — V01–V12)
============================================================================ */
window.SECTIONS['sec-et3-detector'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">🎯 28 Klasik ET3 Sınav Kalıbı (V01–V12)</span>
    <span class="hero-tag">⚡ Gör → Anında Tanı → Doğru Modüle Atla</span>
    <span class="hero-tag">🧮 Casio Kısayolları Dahil</span>
  </div>
  <h1>Soru Tipi Dedektörü: Sınavda Soruyu Görür Görmez Ne Yapacaksın?</h1>
  <p>ET3 sınavında sorular değişir ama <strong>28 temel kalıp</strong> hiç değişmez! V01 zaman dönüşümlerinden V06 OpAmp/Butterworth tasarımına, V09 Hilbert/STFT ve V10 PN-Bode/Aliasing'den V11–V12 ayrık periyodiklik, FIR/IIR, DTFT, DFT ve FFT'ye kadar sorunun içinde gördüğün ipucuna göre filtrele, refleks reçetesini gör ve ilgili modüle atla.</p>
</div>

<div class="intuition-box">
  <strong>🧠 Neden Dedektör Hayat Kurtarır?</strong> Sınav süresinin yarısı "Acaba buradan Hilbert mi, Aliasing \(|kR-F_1|\) mi, IIR DTFT mi, DFT mi uygulayacaktım?" tereddüdüyle erir. Aşağıdaki <strong>28 soru tipinin</strong> her birinde sana önce <em>soru işaretini</em>, sonra <em>3 adımlık refleks reçetesini</em>, <em>tuzak uyarısını</em> ve tek tıkla konuya atlama düğmesini veriyoruz.
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🔍 İnteraktif ET3 Soru Tipi Dedektörü (28 Kalıp)</div>
      <div style="font-size:13px;color:var(--text-muted)">Kategori seç veya soruda gördüğün kelimeyi/sembolü ara (ör. PBZ, Hilbert, STFT, Aliasing, IIR, DFT, FFT)</div>
    </div>
    <span class="slide-badge">V01–V12 REFLEKS</span>
  </div>
  <div id="detector-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-et3-detector" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
