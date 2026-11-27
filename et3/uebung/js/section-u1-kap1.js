window.UEBUNG_SECTIONS = window.UEBUNG_SECTIONS || {};
window.UEBUNG_SECTIONS['sec-u-kap1'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 Kapitel 1 • Aufgabe 1.1 – 1.13</span>
    <span class="hero-tag">📄 Aufgabe S. 1–3 (PDF s. 7–9)</span>
    <span class="hero-tag">✅ Lösung S. 35–40 (PDF s. 41–46)</span>
    <span class="hero-tag">🎯 5 Soru Tipi • 5 Özgün Pratik</span>
  </div>
  <h1>Kapitel 1 Übung — Temel Sinyaller, LTI Sistemler, Faltung (Konvolüsyon) &amp; RC/RL Devreleri</h1>
  <p>RWTH Aachen <span class="de-term" data-tr="Elektrotechnik 3 — Elektrik Mühendisliği 3: Sinyaller ve Sistemler dersi.">ET3</span> (<span class="de-term" data-tr="Institut für Nachrichtentechnik — RWTH Aachen İletişim Mühendisliği Enstitüsü.">IENT</span>, Prof. Dr.-Ing. A. Raake &amp; J.-R. Ohm, Ausgabe 2025) alıştırma kitabının 1. bölümündeki 13 sorunun tamamı, sıfır ön bilgi varsayımıyla, tek bir cebirsel adım dahi atlanmadan ve her soru tipine 1'e 1 özgün alıştırma ile.</p>
</div>

<div class="sub-jump" aria-label="Kapitel 1 hızlı atlama çubuğu">
  <a href="#st-1-1">ST 1</a>
  <a href="#a1-1">1.1</a>
  <a href="#a1-2">1.2</a>
  <a href="#st-1-2">ST 2</a>
  <a href="#a1-3">1.3</a>
  <a href="#st-1-3">ST 3</a>
  <a href="#a1-4">1.4</a>
  <a href="#a1-7">1.7</a>
  <a href="#st-1-4">ST 4</a>
  <a href="#a1-5">1.5</a>
  <a href="#a1-6">1.6</a>
  <a href="#a1-8">1.8</a>
  <a href="#a1-9">1.9</a>
  <a href="#a1-10">1.10</a>
  <a href="#st-1-5">ST 5</a>
  <a href="#a1-11">1.11</a>
  <a href="#a1-12">1.12</a>
  <a href="#a1-13">1.13</a>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">📖 Kapitel 1 Kısaltmalar &amp; Temel Sözlük (Sıfırdan Başlangıç)</div>
    <span class="badge cyan">Tüm Kısaltmalar Açık</span>
  </div>
  <p>Bu bölüm boyunca karşılaşacağın her kısaltmanın orijinal açılımı ve Türkçe anlamı aşağıdadır. Metin içindeki altı kesikli mavi Almanca terimlerin üzerine gelerek veya tıklayarak da açıklamalarını görebilirsin.</p>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>ET3</strong> — <em>Elektrotechnik 3</em> (Elektrik Mühendisliği 3: Sinyaller ve Sistemler)</div>
    <div class="abbr-chip"><strong>IENT</strong> — <em>Institut für Nachrichtentechnik</em> (İletişim Mühendisliği Enstitüsü, RWTH Aachen)</div>
    <div class="abbr-chip"><strong>LTI</strong> — <em>Linear Time-Invariant / Linear und Zeitinvariant</em> (Doğrusal ve Zamanla Değişmez)</div>
    <div class="abbr-chip"><strong>RL / RC</strong> — <em>Widerstand–Spule / Widerstand–Kondensator</em> (Direnç–Bobin / Direnç–Kondansatör devresi)</div>
    <div class="abbr-chip"><strong>KVL</strong> — <em>Kirchhoff's Voltage Law / Kirchhoffsche Maschenregel</em> (Kirchhoff Gerilim Yasası)</div>
    <div class="abbr-chip"><strong>DGL</strong> — <em>Differentialgleichung</em> (Diferansiyel Denklem)</div>
    <div class="abbr-chip"><strong>DC / AC</strong> — <em>Direct Current / Alternating Current</em> (Doğru Akım \(F=0\) / Alternatif Akım)</div>
    <div class="abbr-chip"><strong>BIBO</strong> — <em>Bounded-Input Bounded-Output</em> (Sınırlı Giriş – Sınırlı Çıkış Kararlılığı)</div>
    <div class="abbr-chip"><strong>SI</strong> — <em>Système International d'Unités</em> (Uluslararası Birim Sistemi: \(\text{V, A, }\Omega\text{, H, F, s, Hz}\))</div>
    <div class="abbr-chip"><strong>LSK</strong> — <em>Lernstandskontrolle</em> (Ara Öğrenme Düzeyi Kontrol Sınavı)</div>
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ 1: RL/RC TRANSFER FONKSİYONU H(F), |H|, φ & KOSİNÜS YANITI
     ========================================================================= -->
<div class="rezept-box" id="st-1-1">
  <div class="rezept-title">🧭 Soru Tipi 1 (Aufgabe 1.1 &amp; 1.2): RL/RC Devre Transfer Fonksiyonu \(H(F)\), Genlik \(|H|\), Faz \(\varphi\) &amp; Kosinüs Yanıtı — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana bir <span class="de-term" data-tr="Elektrik devresi / şebekesi (direnç, bobin, kondansatör bağlantısı).">Netzwerk</span> (elektrik devresi) şeması verilip <span class="de-term" data-tr="Transfer fonksiyonu — çıkış sinyalinin giriş sinyaline frekans alanındaki karmaşık oranı H(F).">Übertragungsfunktion</span> \(H(F)\), <span class="de-term" data-tr="Genlik / mutlak değer — karmaşık sayının büyüklüğü |H(F)|.">Betrag</span> \(|H(F)|\), <span class="de-term" data-tr="Faz açısı — karmaşık sayının açısal yönü φ(F) (radyan cinsinden).">Phase</span> \(\varphi(F)\) veya bir kosinüs girişine karşılık çıkış gerilimi \(u_2(t)\) sorulur.</p>
  <ol>
    <li><strong>Sıfırdan Ön Bilgi — Karmaşık Üstel Fonksiyon:</strong> Elektrik mühendisliğinde sanal birim \(j\) ile gösterilir (\(j^2 = -1\); akım \(i\) ile karışmaması için). Euler formülü: \(e^{j\alpha} = \cos(\alpha) + j\sin(\alpha)\). Bir \(z = a + jb\) karmaşık sayısının genliği \(|z| = \sqrt{a^2 + b^2}\) ve açısı \(\arg(z)\) (4-bölge düzeltmeli \(\arctan(b/a)\)) şeklindedir.</li>
    <li><strong>Devre Denklemi veya Empedans Bölücü:</strong> <span class="de-term" data-tr="Kirchhoff Gerilim Yasası: Kapalı bir çevredeki gerilimlerin cebirsel toplamı sıfırdır.">KVL</span> ile zaman alanı denklemini yaz; ardından <span class="de-term" data-tr="Özfonksiyon — bir LTI sisteme girince şekli değişmeden yalnızca bir karmaşık sabitle çarpılarak çıkan fonksiyon (e^{j2πFt}).">Eigenfunktion</span> \(u_1(t) = B e^{j2\pi Ft}\) koyarak \(u_2(t) = B H(F) e^{j2\pi Ft}\) elde et. (Hızlı kontrol için karmaşık empedanslar: \(Z_R = R\), \(Z_L = j2\pi FL\), \(Z_C = \frac{1}{j2\pi FC}\).)</li>
    <li><strong>Zaman Sabiti \(T\)'yi Tanımla:</strong> RL devresinde \(T = \frac{L}{R}\), RC devresinde \(T = R \cdot C\) tanımlayarak \(H(F)\)'yi sadeleştir.</li>
    <li><strong>Genlik &amp; Fazı Ayır:</strong> \(|H(F)| = \frac{|\text{Pay}|}{|\text{Payda}|}\) hesapla. Faz için paydayı eşleniğiyle çarpıp \(H(F) = \operatorname{Re}\{H\} + j\operatorname{Im}\{H\}\) biçimine getir ve \(\operatorname{Re}\{H\}\) işaretine göre bölge düzeltmesini (\(\kappa(F)\)) kontrol et!</li>
    <li><strong>Kosinüs Girişine Yanıt:</strong> \(u_1(t) = \hat{u}_1\cos(2\pi Ft + \varphi_1)\) verildiğinde çıkış doğrudan \(u_2(t) = \hat{u}_1 |H(F)| \cos(2\pi Ft + \varphi_1 + \varphi(F))\) olur.</li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(u_1(t), u_2(t)\)</td><td>Eingangs- / Ausgangsspannung</td><td>Giriş / çıkış gerilimi (zaman alanı)</td><td>\(\text{V}\) (Volt)</td></tr>
        <tr><td>\(\underline{U}_1, \underline{U}_2\)</td><td>Komplexe Spannungszeiger</td><td>Karmaşık gerilim fazörleri</td><td>\(\text{V}\)</td></tr>
        <tr><td>\(R, L, C\)</td><td>Widerstand, Induktivität, Kapazität</td><td>Direnç, endüktans (bobin), kapasitans (kondansatör)</td><td>\(\Omega,\; \text{H},\; \text{F}\)</td></tr>
        <tr><td>\(F\) (veya \(f\))</td><td>Frequenz</td><td>Frekans (saniyedeki tam salınım sayısı)</td><td>\(\text{Hz} = \text{s}^{-1}\)</td></tr>
        <tr><td>\(T\)</td><td>Zeitkonstante</td><td>Zaman sabiti (\(L/R\) veya \(RC\))</td><td>\(\text{s}\) (saniye)</td></tr>
        <tr><td>\(H(F)\)</td><td>Übertragungsfunktion</td><td>Karmaşık transfer (aktarım) fonksiyonu</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(|H(F)|,\; \varphi(F)\)</td><td>Betrag, Phase</td><td>Genlik yanıtı, faz yanıtı</td><td>\(1,\; \text{rad}\)</td></tr>
        <tr><td>\(\hat{u}_1,\; \varphi_1\)</td><td>Amplitude, Nullphasenwinkel</td><td>Giriş tepe genliği, başlangıç faz açısı</td><td>\(\text{V},\; \text{rad}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.1 ==================== -->
<div class="aufgabe-card" id="a1-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.1 — RL-Hochpass &amp; RC-Tiefpass Transfer Fonksiyonları, Genlik ve Faz Grafikleri</div>
    <span class="page-ref">Aufgabe S. 1 (PDF s. 7) • Lösung S. 35 (PDF s. 41)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Ermitteln Sie die Übertragungsfunktion \(H(F)\) der folgenden Netzwerke. Die Übertragungsfunktionen sind nach Betrag und Phase darzustellen. Diskutieren Sie die Ergebnisse.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Aşağıdaki iki devrenin transfer fonksiyonu \(H(F)\)'yi belirleyiniz. Transfer fonksiyonlarını genlik (\(|H(F)|\)) ve faz (\(\varphi(F)\)) cinsinden gösteriniz (grafiklerini çiziniz) ve sonuçları fiziksel olarak yorumlayınız.</p>
    <div class="diagram-box">
      <svg viewBox="0 0 700 185" width="700" height="185" role="img" aria-label="Aufgabe 1.1 RL ve RC devre şemaları">
        <defs>
          <marker id="u1-1c-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
          </marker>
        </defs>
        <!-- Left Circuit: RL-Hochpass -->
        <text x="170" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">a) RL Devresi (RL-Hochpass)</text>
        <circle cx="52" cy="95" r="18" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <path d="M42,95 Q47,85 52,95 T62,95" fill="none" stroke="var(--text)" stroke-width="2" />
        <line x1="52" y1="77" x2="52" y2="48" stroke="var(--text)" stroke-width="2" />
        <line x1="52" y1="113" x2="52" y2="148" stroke="var(--text)" stroke-width="2" />
        <line x1="52" y1="48" x2="128" y2="48" stroke="var(--text)" stroke-width="2" />
        <!-- Resistor R -->
        <rect x="128" y="39" width="54" height="18" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <text x="155" y="33" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">R</text>
        <line x1="182" y1="48" x2="275" y2="48" stroke="var(--text)" stroke-width="2" />
        <!-- Inductor L (DIN filled rectangle) -->
        <line x1="230" y1="48" x2="230" y2="72" stroke="var(--text)" stroke-width="2" />
        <rect x="221" y="72" width="18" height="50" fill="var(--text)" stroke="var(--text)" stroke-width="2" />
        <line x1="230" y1="122" x2="230" y2="148" stroke="var(--text)" stroke-width="2" />
        <text x="247" y="101" font-size="13" font-weight="700" fill="var(--text)">L</text>
        <!-- Bottom wire -->
        <line x1="52" y1="148" x2="275" y2="148" stroke="var(--text)" stroke-width="2" />
        <!-- Nodes & terminals -->
        <circle cx="88" cy="48" r="3" fill="var(--text)" />
        <circle cx="88" cy="148" r="3" fill="var(--text)" />
        <circle cx="230" cy="48" r="3" fill="var(--text)" />
        <circle cx="230" cy="148" r="3" fill="var(--text)" />
        <circle cx="275" cy="48" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <circle cx="275" cy="148" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <!-- Voltage arrows U1, U2 -->
        <line x1="88" y1="60" x2="88" y2="136" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u1-1c-arr)" />
        <text x="97" y="102" font-size="13" font-weight="800" fill="var(--rwth-blue)" text-decoration="underline">U₁</text>
        <line x1="275" y1="60" x2="275" y2="136" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u1-1c-arr)" />
        <text x="285" y="102" font-size="13" font-weight="800" fill="var(--rwth-blue)" text-decoration="underline">U₂</text>

        <!-- Divider -->
        <line x1="350" y1="15" x2="350" y2="170" stroke="var(--border)" stroke-dasharray="5,5" />

        <!-- Right Circuit: RC-Tiefpass -->
        <text x="525" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">b) RC Devresi (RC-Tiefpass)</text>
        <circle cx="397" cy="95" r="18" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <path d="M387,95 Q392,85 397,95 T407,95" fill="none" stroke="var(--text)" stroke-width="2" />
        <line x1="397" y1="77" x2="397" y2="48" stroke="var(--text)" stroke-width="2" />
        <line x1="397" y1="113" x2="397" y2="148" stroke="var(--text)" stroke-width="2" />
        <line x1="397" y1="48" x2="473" y2="48" stroke="var(--text)" stroke-width="2" />
        <!-- Resistor R -->
        <rect x="473" y="39" width="54" height="18" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <text x="500" y="33" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">R</text>
        <line x1="527" y1="48" x2="625" y2="48" stroke="var(--text)" stroke-width="2" />
        <!-- Capacitor C -->
        <line x1="578" y1="48" x2="578" y2="89" stroke="var(--text)" stroke-width="2" />
        <line x1="560" y1="89" x2="596" y2="89" stroke="var(--text)" stroke-width="2.6" />
        <line x1="560" y1="101" x2="596" y2="101" stroke="var(--text)" stroke-width="2.6" />
        <line x1="578" y1="101" x2="578" y2="148" stroke="var(--text)" stroke-width="2" />
        <text x="602" y="100" font-size="13" font-weight="700" fill="var(--text)">C</text>
        <!-- Bottom wire -->
        <line x1="397" y1="148" x2="625" y2="148" stroke="var(--text)" stroke-width="2" />
        <!-- Nodes & terminals -->
        <circle cx="433" cy="48" r="3" fill="var(--text)" />
        <circle cx="433" cy="148" r="3" fill="var(--text)" />
        <circle cx="578" cy="48" r="3" fill="var(--text)" />
        <circle cx="578" cy="148" r="3" fill="var(--text)" />
        <circle cx="625" cy="48" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <circle cx="625" cy="148" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <!-- Voltage arrows -->
        <line x1="433" y1="60" x2="433" y2="136" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u1-1c-arr)" />
        <text x="442" y="102" font-size="13" font-weight="800" fill="var(--rwth-blue)" text-decoration="underline">U₁</text>
        <line x1="625" y1="60" x2="625" y2="136" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u1-1c-arr)" />
        <text x="635" y="102" font-size="13" font-weight="800" fill="var(--rwth-blue)" text-decoration="underline">U₂</text>
      </svg>
      <div class="diagram-caption">Şekil 1.1: Solda RL yüksek geçiren (Hochpass), sağda RC alçak geçiren (Tiefpass) devreleri (DIN sembolüyle dolu dikdörtgen = bobin \(L\)).</div>
    </div>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — Bobin ve Kondansatör Frekansa Nasıl Tepki Verir?</div>
    <p>Matematiksel hesaba girmeden önce sonucu kafanda görebilirsin! <strong>Bobin (\(L\))</strong> ani akım değişimlerine direnir: yavaş/sabit (<span class="de-term" data-tr="Direct Current — Doğru Akım, frekansı F = 0 Hz olan sabit sinyal.">DC</span>, \(F=0\)) akımda düz tel (kısa devre, \(u_2 = 0\)) gibidir; çok hızlı (<span class="de-term" data-tr="Alternating Current — Alternatif Akım, zamanla yönü ve büyüklüğü değişen sinyal.">AC</span>, \(F \to \infty\)) salınımlarda akımı tamamen engeller (açık devre, \(u_2 = u_1\)). Bu yüzden çıkış bobin üzerinden alınınca <strong>yüksek frekanslar geçer</strong> (<span class="de-term" data-tr="Yüksek geçiren filtre — alçak frekansları zayıflatıp yüksek frekansları geçiren sistem.">RL-Hochpass</span>).<br />
    <strong>Kondansatör (\(C\))</strong> ise tam tersidir: sabit akımda (\(F=0\)) dolup açık devre gibi davranır (\(u_2 = u_1\)); çok yüksek frekanslarda sürekli dolup boşalarak kısa devreye döner (\(u_2 = 0\)). Bu yüzden çıkış kondansatör üzerinden alınınca <strong>alçak frekanslar geçer</strong> (<span class="de-term" data-tr="Alçak geçiren filtre — yüksek frekansları zayıflatıp alçak frekansları geçiren sistem.">RC-Tiefpass</span>).</p>
  </div>

  <h4>Bölüm a) RL Devresi (RL-Hochpass)</h4>
  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.1a</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1: KVL ve Bobin Yasası ile Zaman Alanı Denklemini Kur">
      <p>Çıkış uçları boşta (açık devre) olduğundan direnç \(R\) ve bobin \(L\) üzerinden aynı \(i(t)\) akımı geçer. <span class="de-term" data-tr="Kirchhoff's Voltage Law — Çevre gerilimleri yasası.">KVL</span> gereği giriş gerilimi, direnç gerilimi \(R \cdot i(t)\) ile bobin gerilimi \(u_2(t)\)'nin toplamına eşittir:</p>
      \[ u_1(t) = R \cdot i(t) + u_2(t) \]
      <p>Bobinin temel fiziksel yasası \(u_2(t) = L \cdot \frac{d i(t)}{dt}\) şeklindedir. Her iki tarafı \(L\) ile bölüp zamana göre integral alırsak akımı \(u_2(t)\) cinsinden yazarız:</p>
      \[ \frac{d i(t)}{dt} = \frac{1}{L}\,u_2(t) \implies i(t) = \frac{1}{L}\int u_2(t)\,dt \]
      <p>Bu \(i(t)\) ifadesini birinci denklemde yerine yazalım:</p>
      \[ u_1(t) = \frac{R}{L}\int u_2(t)\,dt + u_2(t) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Amacımız yalnızca giriş \(u_1(t)\) ve çıkış \(u_2(t)\)'yi içeren tek bir denklem elde etmekti; bu yüzden ara değişken olan \(i(t)\) akımını bobin yasasını kullanarak eledik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Özfonksiyon (Eigenfunktion) Yerine Koyma ve H(F) Hesabı">
      <p>Doğrusal ve zamanla değişmez (<span class="de-term" data-tr="Linear Time-Invariant — Doğrusal ve zamanla değişmez sistem.">LTI</span>) bir sisteme karmaşık üstel sinyal \(u_1(t) = B \cdot e^{j2\pi Ft}\) uygulandığında çıkış aynı frekansta, yalnızca \(H(F)\) ile çarpılmış olarak çıkar: \(u_2(t) = B \cdot H(F) \cdot e^{j2\pi Ft}\).</p>
      <p>Önce üstel fonksiyonun integralini alalım (\(\int e^{at}\,dt = \frac{1}{a}e^{at}\), burada \(a = j2\pi F\)):</p>
      \[ \int u_2(t)\,dt = B \cdot H(F) \cdot \int e^{j2\pi Ft}\,dt = B \cdot H(F) \cdot \frac{1}{j2\pi F}\,e^{j2\pi Ft} \]
      <p>Şimdi \(u_1(t)\) ve \(u_2(t)\)'yi Adım 1'deki denkleme yerleştirelim:</p>
      \[ B \cdot e^{j2\pi Ft} = \frac{R}{L} \cdot B \cdot H(F) \cdot \frac{1}{j2\pi F}\,e^{j2\pi Ft} + B \cdot H(F) \cdot e^{j2\pi Ft} \]
      <p>Eşitliğin her iki tarafındaki ortak \(B \cdot e^{j2\pi Ft} \neq 0\) çarpanını sadeleştirip sağ tarafı \(H(F)\) parantezine alalım:</p>
      \[ 1 = H(F) \cdot \left(1 + \frac{R}{j2\pi FL}\right) \implies H(F) = \frac{1}{1 + \frac{R}{j2\pi FL}} \]
      <p>Zaman sabitini \(T = \frac{L}{R}\) olarak tanımlayalım (o hâlde \(\frac{R}{L} = \frac{1}{T}\)). Hem payı hem paydayı \(j2\pi FT\) ile çarparak kesir içindeki kesri yok edelim:</p>
      \[ H(F) = \frac{1}{1 + \frac{1}{j2\pi FT}} \cdot \frac{j2\pi FT}{j2\pi FT} = \frac{j2\pi FT}{j2\pi FT + 1} = \frac{j2\pi FT}{1 + j2\pi FT}, \qquad T = \frac{L}{R} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstel özfonksiyon sayesinde integral işlemi basit bir \(1/(j2\pi F)\) bölmesine dönüştü. Pay ve paydayı \(j2\pi FT\) ile genişleterek rasyonel standart forma ulaştık. (Kontrol: Empedans bölücüyle de \(H(F) = \frac{Z_L}{R + Z_L} = \frac{j2\pi FL}{R + j2\pi FL} = \frac{j2\pi F(L/R)}{1 + j2\pi F(L/R)}\) birebir aynı çıkar!)</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Genlik |H(F)| Hesabı (Mutlak Değer Tuzağına Dikkat!)">
      <p>Bir bölümün mutlak değeri, payın mutlak değerinin paydanın mutlak değerine oranıdır: \(\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}\).</p>
      <ul>
        <li><strong>Pay:</strong> \(|j2\pi FT| = |j| \cdot |2\pi FT| = 1 \cdot |2\pi FT| = |2\pi FT|\). (Frekans \(F\) matematiksel spektrumda negatif de olabileceğinden mutlak değer çizgilerini mutlaka koruyoruz!)</li>
        <li><strong>Payda:</strong> \(a = 1\) (gerçel kısım) ve \(b = 2\pi FT\) (sanal kısım) olduğundan \(|1 + j2\pi FT| = \sqrt{1^2 + (2\pi FT)^2} = \sqrt{1 + (2\pi FT)^2}\).</li>
      </ul>
      \[ |H(F)| = \frac{|2\pi FT|}{\sqrt{1 + (2\pi FT)^2}} = \sqrt{H(F) \cdot H^*(F)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Genlik her zaman negatif olmayan bir gerçel sayı olmalıdır (\(|H(F)| \ge 0\)). \(F < 0\) değerlerinde payın negatif çıkmaması için \(|2\pi FT|\) yazdık. Ayrıca \(H(F)\cdot H^*(F) = \frac{j2\pi FT}{1+j2\pi FT}\cdot\frac{-j2\pi FT}{1-j2\pi FT} = \frac{(2\pi FT)^2}{1+(2\pi FT)^2}\) karekökü de aynı sonucu doğrular.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Faz φ(F) Hesabı — Paydayı Gerçel Yapma &amp; Bölge Kontrolü">
      <p>\(H(F)\)'nin gerçel ve sanal kısımlarını net görmek için payı ve paydayı paydanın karmaşık eşleniği \((1 - j2\pi FT)\) ile çarpalım (\(j^2 = -1\) kullanacağız):</p>
      \[ \begin{aligned} H(F) &= \frac{j2\pi FT \cdot (1 - j2\pi FT)}{(1 + j2\pi FT)(1 - j2\pi FT)} \\ &= \frac{j2\pi FT - j^2 (2\pi FT)^2}{1^2 - j^2 (2\pi FT)^2} = \frac{(2\pi FT)^2 + j2\pi FT}{1 + (2\pi FT)^2} \end{aligned} \]
      <p>Buradan gerçel ve sanal kısımları tek tek okuyalım:</p>
      \[ \operatorname{Re}\{H(F)\} = \frac{(2\pi FT)^2}{1 + (2\pi FT)^2} \ge 0, \qquad \operatorname{Im}\{H(F)\} = \frac{2\pi FT}{1 + (2\pi FT)^2} \]
      <p>Genel 4-bölge faz formülü şöyledir:</p>
      \[ \varphi(F) = \arctan\left(\frac{\operatorname{Im}\{H(F)\}}{\operatorname{Re}\{H(F)\}}\right) \pm \kappa(F)\cdot \pi \quad \text{ile} \quad \kappa(F) = \begin{cases} 0 & \text{eğer } \operatorname{Re}\{H(F)\} \ge 0 \\ 1 & \text{eğer } \operatorname{Re}\{H(F)\} < 0 \end{cases} \]
      <p>Her gerçel \(F\) için \((2\pi FT)^2 \ge 0\) olduğundan \(\operatorname{Re}\{H(F)\} \ge 0\) daima sağlanır, dolayısıyla \(\kappa(F) = 0\) olur! Şimdi \(F \neq 0\) için oranı sadeleştirelim (ortak payda \(1+(2\pi FT)^2\) birbirini götürür):</p>
      \[ \frac{\operatorname{Im}\{H(F)\}}{\operatorname{Re}\{H(F)\}} = \frac{2\pi FT}{(2\pi FT)^2} = \frac{1}{2\pi FT} \implies \varphi(F) = \arctan\left(\frac{1}{2\pi FT}\right) \]
      <p><strong>Önemli sınır ve köşe noktaları:</strong></p>
      <ul>
        <li>\(2\pi F = 0^+\) (sıfıra sağdan yaklaşırken): \(\frac{1}{2\pi FT} \to +\infty \implies \varphi(0^+) = +\frac{\pi}{2}\); \(|H(0)| = 0\).</li>
        <li>\(2\pi F = 0^-\) (sıfıra soldan yaklaşırken): \(\frac{1}{2\pi FT} \to -\infty \implies \varphi(0^-) = -\frac{\pi}{2}\). (\(F=0\)'da \(\pi\) kadar sıçrama!)</li>
        <li><span class="de-term" data-tr="Kesim frekansı — genliğin maksimumun 1/√2 ≈ 0,707 katına (-3 dB) düştüğü karakteristik frekans.">Grenzfrequenz</span> \(2\pi F = \pm \frac{1}{T} = \pm \frac{R}{L}\): \(|H| = \frac{1}{\sqrt{1+1}} = \frac{1}{\sqrt{2}} \approx 0{,}707\) ve \(\varphi = \arctan(\pm 1) = \pm \frac{\pi}{4}\).</li>
        <li>\(|2\pi F| \to \infty\): \(|H| \to 1\) ve \(\varphi \to \arctan(0) = 0\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sadece \(\arctan(\text{Im}/\text{Re})\) yazıp geçmedik; önce \(\operatorname{Re}\{H(F)\} \ge 0\) olduğunu kanıtlayarak 2. veya 3. bölgeye düşmediğimizi (\(\kappa = 0\)) matematiksel olarak güvenceye aldık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Aufgabe 1.1a RL-Hochpass genlik ve faz grafikleri">
      <defs>
        <marker id="u1-1a-ax" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text)" />
        </marker>
      </defs>
      <!-- Left plot: |H(F)| RL-Hochpass -->
      <text x="170" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">RL-Hochpass: Genlik |H(F)|</text>
      <!-- Axes -->
      <line x1="35" y1="175" x2="315" y2="175" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-1a-ax)" />
      <line x1="170" y1="195" x2="170" y2="30" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-1a-ax)" />
      <text x="310" y="195" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">2πF</text>
      <text x="180" y="42" font-size="12" font-weight="700" fill="var(--text)">|H(F)|</text>
      <!-- Asymptote 1 and 1/sqrt(2) guides -->
      <line x1="45" y1="55" x2="305" y2="55" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="5,4" />
      <text x="163" y="59" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">1</text>
      <!-- 1/sqrt(2) = 0.707 -> y = 175 - 0.707*120 = 90.1 -->
      <line x1="120" y1="90" x2="220" y2="90" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="120" y1="90" x2="120" y2="175" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="220" y1="90" x2="220" y2="175" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <text x="163" y="94" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">1/√2</text>
      <text x="120" y="193" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">−R/L</text>
      <text x="220" y="193" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">R/L</text>
      <!-- Curve |x|/sqrt(1+x^2), scale: 50px per unit x, height 120px -->
      <!-- x=-2.5(45): 0.928->63.6; x=-2(70): 0.894->67.7; x=-1.5(95): 0.832->75.2; x=-1(120): 0.707->90.1; x=-0.5(145): 0.447->121.3; x=-0.2(160): 0.196->151.5; x=0(170): 0->175 -->
      <polyline points="45,63.6 70,67.7 95,75.2 120,90.1 135,105.0 145,121.3 155,140.4 163,158.4 170,175 177,158.4 185,140.4 195,121.3 205,105.0 220,90.1 245,75.2 270,67.7 295,63.6" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <circle cx="120" cy="90.1" r="3.5" fill="var(--accent-amber)" />
      <circle cx="220" cy="90.1" r="3.5" fill="var(--accent-amber)" />

      <!-- Right plot: phi(F) RL-Hochpass -->
      <text x="530" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">RL-Hochpass: Faz φ(F)</text>
      <!-- Axes: center at x=530, y=115. Range y: +pi/2 at y=45 (-70px), -pi/2 at y=185 (+70px) -->
      <line x1="395" y1="115" x2="675" y2="115" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-1a-ax)" />
      <line x1="530" y1="205" x2="530" y2="28" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-1a-ax)" />
      <text x="670" y="133" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">2πF</text>
      <text x="540" y="40" font-size="12" font-weight="700" fill="var(--text)">φ(F)</text>
      <!-- Ticks -->
      <line x1="525" y1="45" x2="535" y2="45" stroke="var(--text)" stroke-width="1.2" />
      <text x="520" y="49" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">π/2</text>
      <line x1="525" y1="80" x2="535" y2="80" stroke="var(--text)" stroke-width="1.2" />
      <text x="520" y="84" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">π/4</text>
      <line x1="525" y1="150" x2="535" y2="150" stroke="var(--text)" stroke-width="1.2" />
      <text x="520" y="154" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">−π/4</text>
      <line x1="525" y1="185" x2="535" y2="185" stroke="var(--text)" stroke-width="1.2" />
      <text x="520" y="189" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">−π/2</text>
      <!-- Guides at ±R/L (x=480, 580) -->
      <line x1="480" y1="115" x2="480" y2="150" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="480" y1="150" x2="530" y2="150" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="580" y1="115" x2="580" y2="80" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="530" y1="80" x2="580" y2="80" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <text x="480" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">−R/L</text>
      <text x="580" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">R/L</text>
      <!-- Positive branch arctan(1/x): x=0+(530)->45; x=0.2(540)->53.8; x=0.5(555)->65.7; x=1(580)->80; x=1.5(605)->88.8; x=2(630)->94.3; x=2.5(655)->98.0 -->
      <polyline points="530,45 536,50.3 545,58.1 555,65.7 568,74.1 580,80.0 605,88.8 630,94.3 655,98.0" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <!-- Negative branch: symmetric odd -->
      <polyline points="405,132.0 430,135.7 455,141.2 480,150.0 492,155.9 505,164.3 515,171.9 524,179.7 530,185" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <circle cx="480" cy="150" r="3.5" fill="var(--accent-amber)" />
      <circle cx="580" cy="80" r="3.5" fill="var(--accent-amber)" />
    </svg>
    <div class="diagram-caption">Şekil 1.1a: RL-Hochpass çift yönlü genlik spektrumu \(|H(F)|\) (çift fonksiyon) ve faz spektrumu \(\varphi(F)\) (tek fonksiyon, \(F=0\)'da \(\pm\pi/2\) sıçraması).</div>
  </div>

  <h4>Bölüm b) RC Devresi (RC-Tiefpass)</h4>
  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.1b</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1: KVL ve Kondansatör Yasası ile Diferansiyel Denklemi Kur">
      <p>Yine çıkış boşta olduğundan \(R\) ve \(C\) üzerinden aynı \(i(t)\) akımı akar. <span class="de-term" data-tr="Kirchhoff Gerilim Yasası.">KVL</span> ve kondansatör akım yasası \(i(t) = C \cdot \frac{d u_2(t)}{dt}\) birlikte yazılır:</p>
      \[ u_1(t) = i(t) \cdot R + u_2(t) \quad \text{ile} \quad i(t) = C\,\frac{d u_2(t)}{dt} \]
      <p>\(i(t)\)'yi yerine koyunca 1. dereceden doğrusal <span class="de-term" data-tr="Differentialgleichung — Bilinmeyen fonksiyonu ve türevlerini içeren denklem.">DGL</span> elde edilir:</p>
      \[ u_1(t) = R \cdot C\,\frac{d u_2(t)}{dt} + u_2(t) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kondansatör akımının gerilim türevine orantılı olduğunu kullanarak devreyi yalnızca \(u_1(t)\) ve \(u_2(t)\) cinsinden ifade ettik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Özfonksiyon Yerine Koyma ve H(F) Bulma">
      <p>\(u_1(t) = B \cdot e^{j2\pi Ft}\) ve \(u_2(t) = B \cdot H(F) \cdot e^{j2\pi Ft}\) koyalım. Türev kuralı \(\frac{d}{dt} e^{j2\pi Ft} = j2\pi F \cdot e^{j2\pi Ft}\) olduğundan:</p>
      \[ B \cdot e^{j2\pi Ft} = R \cdot C \cdot B \cdot H(F) \cdot j2\pi F \cdot e^{j2\pi Ft} + B \cdot H(F) \cdot e^{j2\pi Ft} \]
      <p>Her iki tarafı \(B \cdot e^{j2\pi Ft} \neq 0\) ile bölelim ve sağ tarafı \(H(F)\) parantezine alalım:</p>
      \[ 1 = H(F) \cdot (1 + j2\pi FRC) \implies H(F) = \frac{1}{1 + j2\pi FRC} = \frac{1}{1 + j2\pi FT}, \qquad T = R \cdot C \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Türev işlemi özfonksiyon sayesinde \(j2\pi F\) çarpanına dönüştü; böylece diferansiyel denklem basit cebirsel bölme ile çözüldü.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Genlik |H(F)| ve Faz φ(F) Ayrışımı">
      <p><strong>Genlik:</strong> Pay \(|1| = 1\), payda \(\sqrt{1^2 + (2\pi FT)^2}\) olduğundan:</p>
      \[ |H(F)| = \frac{1}{\sqrt{1 + (2\pi FT)^2}} \]
      <p><strong>Faz:</strong> Pay ve paydayı paydanın eşleniği \((1 - j2\pi FT)\) ile çarpalım:</p>
      \[ H(F) = \frac{1 - j2\pi FT}{(1 + j2\pi FT)(1 - j2\pi FT)} = \frac{1}{1 + (2\pi FT)^2} + j\,\frac{-2\pi FT}{1 + (2\pi FT)^2} \]
      <p>Gerçel kısım \(\operatorname{Re}\{H(F)\} = \frac{1}{1+(2\pi FT)^2} > 0\) her zaman kesin pozitiftir! Dolayısıyla bölge düzeltmesi \(\kappa(F) = 0\) olur ve:</p>
      \[ \varphi(F) = \arctan\left(\frac{\operatorname{Im}\{H(F)\}}{\operatorname{Re}\{H(F)\}}\right) = \arctan(-2\pi FT) = -\arctan(2\pi FT) \]
      <ul>
        <li>\(2\pi F = 0\): \(|H(0)| = 1\), \(\varphi(0) = 0\) (doğru akım kayıpsız ve faz kaymasız geçer).</li>
        <li>\(2\pi F = \pm \frac{1}{RC}\): \(|H| = \frac{1}{\sqrt{2}}\), \(\varphi = \mp \frac{\pi}{4}\).</li>
        <li>\(2\pi F \to \pm \infty\): \(|H| \to 0\), \(\varphi \to \mp \frac{\pi}{2}\).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydayı eşlenikle çarparak gerçel kısmın daima pozitif olduğunu kanıtladık; böylece \(\arctan(-2\pi FT)\) formülünün tüm frekanslarda ek \(\pm \pi\) gerektirmeden doğru sonuç verdiğini garantiledik.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Aufgabe 1.1b RC-Tiefpass genlik ve faz grafikleri">
      <defs>
        <marker id="u1-1b-ax" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text)" />
        </marker>
      </defs>
      <!-- Left plot: |H(F)| RC-Tiefpass -->
      <text x="170" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">RC-Tiefpass: Genlik |H(F)|</text>
      <line x1="35" y1="175" x2="315" y2="175" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-1b-ax)" />
      <line x1="170" y1="195" x2="170" y2="30" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-1b-ax)" />
      <text x="310" y="195" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">2πF</text>
      <text x="180" y="42" font-size="12" font-weight="700" fill="var(--text)">|H(F)|</text>
      <text x="162" y="59" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">1</text>
      <!-- 1/sqrt(2) at y=90.1 -->
      <line x1="120" y1="90" x2="220" y2="90" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="120" y1="90" x2="120" y2="175" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="220" y1="90" x2="220" y2="175" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <text x="163" y="96" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">1/√2</text>
      <text x="120" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">−1/(RC)</text>
      <text x="220" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">1/(RC)</text>
      <!-- Curve 1/sqrt(1+x^2), scale 50px per unit x, height 120px -->
      <!-- x=0: 55; x=0.3(185): 0.958->60.1; x=0.6(200): 0.857->72.1; x=1(220): 0.707->90.1; x=1.5(245): 0.555->108.4; x=2(270): 0.447->121.3; x=2.5(295): 0.371->130.4 -->
      <polyline points="45,130.4 70,121.3 95,108.4 120,90.1 140,72.1 155,60.1 170,55 185,60.1 200,72.1 220,90.1 245,108.4 270,121.3 295,130.4" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
      <circle cx="120" cy="90.1" r="3.5" fill="var(--accent-amber)" />
      <circle cx="220" cy="90.1" r="3.5" fill="var(--accent-amber)" />

      <!-- Right plot: phi(F) RC-Tiefpass -->
      <text x="530" y="18" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">RC-Tiefpass: Faz φ(F)</text>
      <line x1="395" y1="115" x2="675" y2="115" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-1b-ax)" />
      <line x1="530" y1="205" x2="530" y2="28" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-1b-ax)" />
      <text x="670" y="133" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">2πF</text>
      <text x="540" y="40" font-size="12" font-weight="700" fill="var(--text)">φ(F)</text>
      <!-- Asymptotes ±pi/2 -->
      <line x1="405" y1="45" x2="530" y2="45" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="5,4" />
      <line x1="530" y1="185" x2="655" y2="185" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="5,4" />
      <text x="520" y="49" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">π/2</text>
      <text x="520" y="84" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">π/4</text>
      <text x="520" y="154" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">−π/4</text>
      <text x="520" y="189" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">−π/2</text>
      <!-- Guides at ±1/(RC) (x=480, 580) -->
      <line x1="480" y1="80" x2="480" y2="115" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="480" y1="80" x2="530" y2="80" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="580" y1="115" x2="580" y2="150" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <line x1="530" y1="150" x2="580" y2="150" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
      <text x="480" y="131" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">−1/(RC)</text>
      <text x="580" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">1/(RC)</text>
      <!-- Curve -arctan(x): scale 50px per unit x, pi/2 = 70px -->
      <!-- x=-2.5(405): +1.19rad->61.9; x=-2(430): 65.7; x=-1.5(455): 71.2; x=-1(480): 80; x=-0.5(505): 94.3; x=0(530): 115; x=0.5(555): 135.7; x=1(580): 150; x=1.5(605): 158.8; x=2(630): 164.3; x=2.5(655): 168.1 -->
      <polyline points="405,61.9 430,65.7 455,71.2 480,80.0 505,94.3 530,115.0 555,135.7 580,150.0 605,158.8 630,164.3 655,168.1" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
      <circle cx="480" cy="80" r="3.5" fill="var(--accent-amber)" />
      <circle cx="580" cy="150" r="3.5" fill="var(--accent-amber)" />
    </svg>
    <div class="diagram-caption">Şekil 1.1b: RC-Tiefpass çift yönlü genlik spektrumu \(|H(F)|\) ve faz spektrumu \(\varphi(F) = \arctan(-2\pi FT)\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Mantık &amp; Birim Kontrolü)</div>
    <ul>
      <li><strong>Birim Kontrolü:</strong> RL devresinde \([T] = \frac{[L]}{[R]} = \frac{\text{H}}{\Omega} = \frac{\text{V}\cdot\text{s}/\text{A}}{\text{V}/\text{A}} = \text{s}\); RC devresinde \([T] = [R]\cdot[C] = \Omega\cdot\text{F} = \frac{\text{V}}{\text{A}}\cdot\frac{\text{A}\cdot\text{s}}{\text{V}} = \text{s}\). Böylece \(2\pi F T\) çarpımı \(\text{s}^{-1}\cdot\text{s} = 1\) (boyutsuz) olur; \(1 + j2\pi FT\) toplamı birimsel olarak tutarlıdır!</li>
      <li><strong>Simetri Kontrolü:</strong> Her iki gerçek devrede de \(|H(-F)| = |H(F)|\) (çift fonksiyon) ve \(\varphi(-F) = -\varphi(F)\) (tek fonksiyon) sağlanıyor; yani \(H(-F) = H^*(F)\) geçerlidir!</li>
      <li><strong>Tamamlayıcılık Kontrolü:</strong> Aynı \(T\) için \(|H_{\text{HP}}(F)|^2 + |H_{\text{TP}}(F)|^2 = \frac{(2\pi FT)^2 + 1}{1 + (2\pi FT)^2} = 1\) çıkar!</li>
    </ul>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (Sınav Tuzağı):</strong> RL-Hochpass fazı \(\varphi(F) = \arctan\left(\frac{1}{2\pi FT}\right)\) ifadesini \(F > 0\) için \(\frac{\pi}{2} - \arctan(2\pi FT)\) yazan öğrenciler, \(F < 0\) tarafında da \(+\frac{\pi}{2}\) kullanıp <strong>fazın tek fonksiyon özelliğini bozma</strong> hatasına düşerler! Negatif frekansta \(F < 0\) iken \(\arg(j2\pi FT) = -\frac{\pi}{2}\) olduğu için tek formül olan \(\arctan\left(\frac{1}{2\pi FT}\right)\) her iki işarette de doğrudur!
  </div>
</div>

<!-- ==================== AUFGABE 1.2 ==================== -->
<div class="aufgabe-card" id="a1-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.2 — Kosinüs Giriş Sinyaline Karmaşık Transfer Fonksiyonlu Sistemin Yanıtı</div>
    <span class="page-ref">Aufgabe S. 1 (PDF s. 7) • Lösung S. 36 (PDF s. 42)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Auf den Eingang eines Netzwerkes mit der komplexen Übertragungsfunktion \(H(F) = |H(F)|\,e^{j\varphi(F)}\) wird eine kosinusförmige Eingangsspannung \(u_1(t) = \hat{u}_1\cos(2\pi Ft + \varphi_1)\) gegeben. Geben Sie die Spannung \(u_2(t)\) an den Ausgangsklemmen als Funktion von Betrag und Phase der Übertragungsfunktion an.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Karmaşık transfer fonksiyonu \(H(F) = |H(F)|\,e^{j\varphi(F)}\) olan bir devrenin girişine \(u_1(t) = \hat{u}_1\cos(2\pi Ft + \varphi_1)\) biçiminde kosinüs şeklinde bir giriş gerilimi uygulanıyor. Çıkış uçlarındaki \(u_2(t)\) gerilimini, transfer fonksiyonunun genliği ve fazı cinsinden yazınız.</p>
    <div class="diagram-box">
      <svg viewBox="0 0 480 105" width="480" height="105" role="img" aria-label="Aufgabe 1.2 Sistem blok şeması">
        <defs>
          <marker id="u1-2-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
          </marker>
        </defs>
        <!-- Top & bottom leads -->
        <line x1="125" y1="30" x2="185" y2="30" stroke="var(--text)" stroke-width="2" />
        <line x1="125" y1="78" x2="185" y2="78" stroke="var(--text)" stroke-width="2" />
        <line x1="295" y1="30" x2="355" y2="30" stroke="var(--text)" stroke-width="2" />
        <line x1="295" y1="78" x2="355" y2="78" stroke="var(--text)" stroke-width="2" />
        <!-- Terminals -->
        <circle cx="125" cy="30" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <circle cx="125" cy="78" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <circle cx="355" cy="30" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <circle cx="355" cy="78" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <!-- Box H(f) -->
        <rect x="185" y="18" width="110" height="72" rx="8" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.2" />
        <text x="240" y="59" text-anchor="middle" font-size="16" font-weight="800" fill="var(--rwth-blue)">H(f)</text>
        <!-- Input & output arrows -->
        <line x1="125" y1="38" x2="125" y2="70" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u1-2-arr)" />
        <text x="114" y="58" text-anchor="end" font-size="14" font-weight="800" fill="var(--text)">u₁(t)</text>
        <line x1="355" y1="38" x2="355" y2="70" stroke="var(--rwth-blue)" stroke-width="2" marker-end="url(#u1-2-arr)" />
        <text x="366" y="58" text-anchor="start" font-size="14" font-weight="800" fill="var(--text)">u₂(t)</text>
      </svg>
    </div>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi</div>
    <p>Bir kosinüs dalgasını LTI sistemden geçirdiğinde yeni frekanslar (harmonikler) ASLA oluşmaz! Sistem bu saf tona sadece iki şey yapabilir: (1) sesini kısabilir veya yükseltebilir — yani genliği \(|H(F)|\) ile çarpar; (2) dalgayı zamanda kaydırabilir — yani faz açısına \(\varphi(F)\) ekler.</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.2</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1: Kosinüsü Euler Formülü ile Gerçel Kısım Olarak Yaz">
      <p>Euler formülü \(e^{j\alpha} = \cos(\alpha) + j\sin(\alpha)\) gereği herhangi bir \(\alpha\) açısı için \(\cos(\alpha) = \operatorname{Re}\{e^{j\alpha}\}\) geçerlidir. Burada \(\alpha = 2\pi Ft + \varphi_1\) alıp gerçel \(\hat{u}_1\) genliğini içeri çekersek:</p>
      \[ u_1(t) = \hat{u}_1 \cos(2\pi Ft + \varphi_1) = \operatorname{Re}\left\{\hat{u}_1\,e^{j(2\pi Ft + \varphi_1)}\right\} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Transfer fonksiyonu \(H(F)\) doğrudan karmaşık üstel özfonksiyon \(e^{j2\pi Ft}\) için tanımlıdır; kosinüsü bu özfonksiyonun gerçel kısmı şeklinde paketleyerek LTI özelliğini tek hamlede kullanabileceğiz.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: LTI Özfonksiyon Çarpımını Uygula">
      <p>Gerçel elemanlardan (direnç, bobin, kondansatör) oluşan bir LTI sistemde, karmaşık bir girişin gerçel kısmının çıkışı, karmaşık çıkışın gerçel kısmına eşittir (\(\operatorname{Tr}\{\operatorname{Re}\{z(t)\}\} = \operatorname{Re}\{\operatorname{Tr}\{z(t)\}\}\)). Ayrıca \(e^{j(2\pi Ft + \varphi_1)} = e^{j\varphi_1}\cdot e^{j2\pi Ft}\) olduğu için karmaşık çıkış basitçe \(H(F)\) ile çarpılır:</p>
      \[ u_2(t) = \operatorname{Re}\left\{\hat{u}_1\,e^{j(2\pi Ft + \varphi_1)} \cdot H(F)\right\} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sabit çarpan \(\hat{u}_1 e^{j\varphi_1}\) doğrusallık nedeniyle aynen kalır; \(e^{j2\pi Ft}\) özfonksiyonu ise sistemden \(H(F) e^{j2\pi Ft}\) olarak çıkar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Polar Formu Yerine Koy ve Üsleri Topla">
      <p>Soruda verilen \(H(F) = |H(F)|\,e^{j\varphi(F)}\) (çözüm kitabında faz sembolü \(\phi(F)\) ile de yazılmıştır, aynı açıyı ifade eder) ifadesini yerine koyalım. Tabanları aynı üstel ifadeler çarpılırken üsler toplanır (\(e^A \cdot e^B = e^{A+B}\)):</p>
      \[ \begin{aligned} u_2(t) &= \operatorname{Re}\left\{\hat{u}_1\,e^{j(2\pi Ft + \varphi_1)} \cdot |H(F)|\,e^{j\varphi(F)}\right\} \\ &= \operatorname{Re}\left\{\hat{u}_1\,|H(F)|\,e^{j(2\pi Ft + \varphi_1 + \varphi(F))}\right\} \end{aligned} \]
      <p>Son olarak gerçel \(\hat{u}_1 |H(F)|\) katsayısını dışarı alıp \(\operatorname{Re}\{e^{j\beta}\} = \cos(\beta)\) kuralını uygulayalım:</p>
      \[ \boxed{u_2(t) = \hat{u}_1\,|H(F)|\,\cos\bigl(2\pi Ft + \varphi_1 + \varphi(F)\bigr)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Genlik çarpımı \(|H(F)|\) dışarıda yeni tepe değeri oluşturdu, faz açısı \(\varphi(F)\) ise üstel kuralı gereği kosinüsün argümanına toplama olarak eklendi.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Mantık &amp; Birim Kontrolü)</div>
    <ul>
      <li><strong>Özel Durum Kontrolü:</strong> Hiçbir etkisi olmayan ideal bir telde \(H(F) = 1 = 1\cdot e^{j\cdot 0}\), yani \(|H(F)| = 1\) ve \(\varphi(F) = 0\). Formülümüz \(u_2(t) = \hat{u}_1 \cos(2\pi Ft + \varphi_1) = u_1(t)\) verir — tam doğru!</li>
      <li><strong>Alternatif Doğrulama (Çift Taraflı Euler):</strong> \(\cos(\alpha) = \frac{1}{2}(e^{j\alpha} + e^{-j\alpha})\) yazılıp gerçel sistem simetrisi \(H(-F) = H^*(F) = |H(F)|e^{-j\varphi(F)}\) uygulandığında da \(\frac{\hat{u}_1 |H(F)|}{2}\bigl(e^{j(2\pi Ft+\varphi_1+\varphi(F))} + e^{-j(2\pi Ft+\varphi_1+\varphi(F))}\bigr) = \hat{u}_1|H(F)|\cos(2\pi Ft + \varphi_1 + \varphi(F))\) sonucu çıkar!</li>
      <li><strong>Birim Kontrolü:</strong> \([\hat{u}_1]\cdot[|H(F)|] = \text{V}\cdot 1 = \text{V}\); kosinüs içi \(2\pi Ft\) (\(\text{rad}\)), \(\varphi_1\) (\(\text{rad}\)) ve \(\varphi(F)\) (\(\text{rad}\)) hep radyan birimindedir!</li>
    </ul>
  </div>
</div>

<!-- ==================== PRATİK SORUSU 1 (ST 1) ==================== -->
<div class="practice-card" id="p1-1">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma (Soru Tipi 1 — RL-Tiefpass &amp; Kosinüs Yanıtı)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Bu kez Aufgabe 1.1a'daki elemanların <strong>yerini değiştirelim</strong>: Seri kolda bobin \(L = 10\,\text{mH}\), çıkış paralel kolunda direnç \(R = 20\,\Omega\) bulunan bir <strong>RL-Tiefpass</strong> devresi veriliyor (\(u_2(t)\) direnç uçlarından alınıyor).</p>
  <ol>
    <li>Devrenin transfer fonksiyonu \(H(F) = \frac{\underline{U}_2}{\underline{U}_1}\) ifadesini, genlik \(|H(F)|\)'yi ve faz \(\varphi(F)\)'yi bulunuz.</li>
    <li>Girişe \(u_1(t) = 10\cos\left(2000\,t + \frac{\pi}{3}\right)\,\text{V}\) gerilimi uygulandığında (yani \(2\pi F = 2000\,\text{rad/s}\)), kararlı durumdaki çıkış gerilimi \(u_2(t)\)'yi tam değerleriyle hesaplayınız.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">💡 İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Çıkış artık direnç \(R\) üzerinden alındığına göre gerilim bölücüde pay kısmında \(R\), payda kısmında ise \(R + j2\pi FL\) bulunur. Zaman sabitini \(T = \frac{L}{R}\) olarak saniye (SI) cinsinden hesaplamayı unutma (\(10\,\text{mH} = 10\times 10^{-3}\,\text{H}\)).</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>Önce \(H(F) = \frac{1}{1 + j2\pi FT}\) biçimine getir, sonra Aufgabe 1.2 formülünü kullan: \(u_2(t) = \hat{u}_1 |H(F)| \cos\bigl(2\pi Ft + \varphi_1 + \varphi(F)\bigr)\).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: Zaman sabiti \(T = 0{,}5\,\text{ms} = 5\times 10^{-4}\,\text{s}\) ve \(2\pi FT = 1\) çıkmalıdır! Bu noktada \(|H| = \frac{1}{\sqrt{2}}\) ve \(\varphi = -\frac{\pi}{4}\) elde edeceksin.</p>
  </div>
  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Transfer Fonksiyonu, Genlik ve Faz:</strong></p>
      <p>Devrede bobin akımı \(i(t) = \frac{u_2(t)}{R}\) olduğundan KVL: \(u_1(t) = L\frac{di(t)}{dt} + u_2(t) = \frac{L}{R}\frac{du_2(t)}{dt} + u_2(t)\). Özfonksiyon \(u_1(t) = B e^{j2\pi Ft}\), \(u_2(t) = B H(F) e^{j2\pi Ft}\) koyup \(B e^{j2\pi Ft}\) ile bölersek:</p>
      \[ 1 = \left(1 + j2\pi F\frac{L}{R}\right) H(F) \implies H(F) = \frac{1}{1 + j2\pi FT}, \qquad T = \frac{L}{R} \]
      <p>Paydayı \((1 - j2\pi FT)\) ile genişletirsek \(H(F) = \frac{1 - j2\pi FT}{1 + (2\pi FT)^2}\), \(\operatorname{Re}\{H(F)\} > 0\) olduğu için \(\kappa(F)=0\):</p>
      \[ |H(F)| = \frac{1}{\sqrt{1 + (2\pi FT)^2}}, \qquad \varphi(F) = \arctan(-2\pi FT) = -\arctan(2\pi FT) \]
      <p><strong>2. Sayısal Değerler ve \(u_2(t)\):</strong></p>
      <ul>
        <li>Birim dönüşümü: \(L = 10\,\text{mH} = 10 \times 10^{-3}\,\text{H} = 0{,}01\,\text{H}\), \(R = 20\,\Omega\).</li>
        <li>Zaman sabiti: \(T = \frac{L}{R} = \frac{0{,}01\,\text{H}}{20\,\Omega} = 0{,}0005\,\text{s} = 0{,}5\,\text{ms}\).</li>
        <li>Verilen açısal frekans: \(2\pi F = 2000\,\text{rad/s} \implies 2\pi F T = 2000 \cdot 0{,}0005 = 1\).</li>
        <li>Genlik ve faz: \(|H(F)| = \frac{1}{\sqrt{1 + 1^2}} = \frac{1}{\sqrt{2}}\), \(\varphi(F) = -\arctan(1) = -\frac{\pi}{4}\).</li>
        <li>Yeni genlik: \(\hat{u}_2 = \hat{u}_1 |H(F)| = 10 \cdot \frac{1}{\sqrt{2}} = \frac{10\sqrt{2}}{2} = 5\sqrt{2}\,\text{V} \approx 7{,}071\,\text{V}\).</li>
        <li>Yeni faz (ortak payda \(12\)): \(\varphi_1 + \varphi(F) = \frac{\pi}{3} - \frac{\pi}{4} = \frac{4\pi - 3\pi}{12} = +\frac{\pi}{12}\).</li>
      </ul>
      \[ \boxed{u_2(t) = 5\sqrt{2}\cos\left(2000\,t + \frac{\pi}{12}\right)\,\text{V}} \]
      <div class="plaus-box">
        <div class="plaus-title">✅ Plausibilitätsprüfung</div>
        <p>\(2\pi FT = 1\) tam olarak kesim frekansıdır! Kesim frekansında alçak geçiren bir filtrenin genliği girişin \(1/\sqrt{2} \approx 0{,}707\) katına düşer (\(10 \to 7{,}07\,\text{V}\)) ve fazı tam \(45^\circ = \pi/4\) gecikir (\(60^\circ - 45^\circ = +15^\circ = \pi/12\)). Her değer kusursuz uyumludur!</p>
      </div>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 2: TEMEL SİNYALLER (ε, rect, r) KAYDIRMA / AYNALAMA / ÖLÇEKLEME
     ========================================================================= -->
<div class="rezept-box" id="st-1-2">
  <div class="rezept-title">🧭 Soru Tipi 2 (Aufgabe 1.3): Temel Sinyaller (\(\varepsilon\), \(\operatorname{rect}\), \(r(t)\)) Kaydırma, Aynalama, Ölçekleme &amp; İntegral — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana \(\varepsilon(\cdot)\), \(\operatorname{rect}(\cdot)\) veya \(r(t)\) cinsinden argümanı değiştirilmiş sinyaller (örneğin \(\varepsilon(1-t)\), \(\operatorname{rect}(2t+1)\), \(\operatorname{rect}\left(\frac{t+b}{a}\right)\)) verilip çizmen (<span class="de-term" data-tr="Çizmek / taslak grafiğini çıkarmak.">Skizzieren</span>) istenir.</p>
  <ol>
    <li><strong>Altın Eşitsizlik Kuralı (Asla Ezber Yapma!):</strong> Grafiği kafadan "önce kaydır sonra aynala" diye tahmin etmeye çalışma — bu RWTH sınavlarının en büyük puan tuzağıdır! Bunun yerine her zaman <strong>tanım eşitsizliğini</strong> yaz ve \(t\)'yi cebirsel olarak yalnız bırak:
      <ul>
        <li>\(\varepsilon(\text{arg}) = 1 \iff \text{arg} \ge 0\)</li>
        <li>\(\operatorname{rect}(\text{arg}) = 1 \iff -\frac{1}{2} \le \text{arg} \le +\frac{1}{2}\) (yani \(|\text{arg}| \le \frac{1}{2}\))</li>
      </ul>
    </li>
    <li><strong>Negatif Sayıyla Bölme/Çarpma Kuralı:</strong> Bir eşitsizliğin her iki tarafını negatif bir sayıyla çarpar veya bölersen eşitsizlik işaretleri <strong>yön değiştirir</strong> (\(\le\) iken \(\ge\) olur)!</li>
    <li><strong>Standart Çarpan Biçimi (Hızlı Kontrol):</strong> \(\operatorname{rect}(a t + b) = \operatorname{rect}\left(a\left(t + \frac{b}{a}\right)\right)\) biçiminde yazarsan sinyalin merkezi daima \(t_0 = -\frac{b}{a}\), toplam genişliği \(\Delta t = \frac{1}{|a|}\) olur. \(a < 0\) ise sinyal ayrıca zaman ekseninde aynalanmıştır (<span class="de-term" data-tr="Aynalama — zaman eksenini ters çevirme (t → −t).">Spiegelung</span>); \(|a| > 1\) ise sıkıştırılmış (<span class="de-term" data-tr="Zaman sıkıştırması — sinyalin daha dar/hızlı hâle gelmesi.">Stauchung</span>), \(|a| < 1\) ise genişletilmiştir (<span class="de-term" data-tr="Zaman genişletmesi — sinyalin daha geniş/yavaş hâle gelmesi.">Dehnung</span>).</li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı &amp; Tanımı</th><th>Değer Aralığı</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\varepsilon(t)\)</td><td>Sprungfunktion (Heaviside-Funktion)</td><td>Birim basamak fonksiyonu: \(t \ge 0\) için \(1\), \(t < 0\) için \(0\)</td><td>\(\{0,\; 1\}\)</td></tr>
        <tr><td>\(\operatorname{rect}(t)\)</td><td>Rechteckfunktion</td><td>Birim dikdörtgen darbe: \(|t| \le \frac{1}{2}\) için \(1\), aksi hâlde \(0\)</td><td>\(\{0,\; 1\}\)</td></tr>
        <tr><td>\(r(t)\)</td><td>Rampenfunktion</td><td>Birim rampa fonksiyonu: \(r(t) = t \cdot \varepsilon(t)\)</td><td>\([0,\; \infty)\)</td></tr>
        <tr><td>\(\tau\)</td><td>Integrationsvariable</td><td>İntegral kukla (dummy) zaman değişkeni</td><td>\(\text{s}\) (veya boyutsuz)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.3 ==================== -->
<div class="aufgabe-card" id="a1-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.3 — Temel Sinyallerde Zaman Dönüşümleri, Pencereleme ve Basamak İntegrali (a – f)</div>
    <span class="page-ref">Aufgabe S. 1 (PDF s. 7) • Lösung S. 36–37 (PDF s. 42–43)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Skizzieren Sie folgende Signale:</em></p>
    <ul>
      <li><strong>a)</strong> (i) \(\varepsilon(-t)\) &emsp; (ii) \(\varepsilon(1 - t)\) &emsp; (iii) \(\varepsilon\left(\frac{t}{T}\right)\) &emsp; (iv) \(\varepsilon(1 - t^2)\)</li>
      <li><strong>b)</strong> (i) \(\operatorname{rect}(t - 1)\) &emsp; (ii) \(\operatorname{rect}(2 - t)\) &emsp; (iii) \(\operatorname{rect}(2t + 1)\)</li>
      <li><strong>c)</strong> (i) \(r(t) = t \cdot \varepsilon(t)\) und damit &emsp; (ii) \(r(t) - r(t - T)\) mit \(T > 0\)</li>
      <li><strong>d)</strong> \(\operatorname{rect}(t) \cdot \cos(2\pi Ft)\) für \(F \in \{0{,}5,\; 1,\; 10\}\)</li>
      <li><strong>e)</strong> \(\operatorname{rect}\left(\frac{t + b}{a}\right)\) für \(a = \pm 2\) und \(b = \pm 1\) oder \(b = \pm 0\)</li>
      <li><strong>f)</strong> \(g(t) = \int_{-\infty}^{t} \varepsilon(\tau)\,d\tau\)</li>
    </ul>
    <p><strong>🇹🇷 Türkçe:</strong> Yukarıdaki a–f şıklarında verilen tüm sinyalleri cebirsel olarak inceleyip grafiklerini eksiksiz çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — Bir Sinyali "Açma/Kapama Anahtarı" Gibi Düşün!</div>
    <p>\(\varepsilon(\text{arg})\), içine yazılan ifade sıfırdan büyük veya eşit olduğu sürece <strong>ışığı yakan</strong> (\(1\)), negatif olduğu her yerde <strong>ışığı kapatan</strong> (\(0\)) bir anahtardır! \(\operatorname{rect}(\text{arg})\) ise içine yazılan ifade \(-0{,}5\) ile \(+0{,}5\) arasında kaldığı sürece açık duran bir penceredir. Sinyal çarpımı \(\operatorname{rect}(t)\cdot\cos(2\pi Ft)\) ise sonsuz bir kosinüs dalgasının sadece \(t \in [-0{,}5,\; +0{,}5]\) aralığındaki pencereden görünen parçasını kesip alır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.3 (a – f)</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1 (Şık a): Basamak Fonksiyonu ε(·) Dönüşümleri — T > 0 ve T < 0 Ayrımı Dahil!">
      <p>Tanım: \(\varepsilon(u) = \begin{cases} 1 & \text{eğer } u \ge 0 \\ 0 & \text{aksi hâlde} \end{cases}\). Şimdi her alt şıkta \(u \ge 0\) eşitsizliğini çözelim:</p>
      <ul>
        <li><strong>(i) \(\varepsilon(-t)\):</strong> \(-t \ge 0\). Her iki tarafı \(-1\) ile çarpınca eşitsizlik yön değiştirir: \(t \le 0\). Yani \(t \le 0\) için \(1\), \(t > 0\) için \(0\) (aynalanmış basamak!).</li>
        <li><strong>(ii) \(\varepsilon(1 - t)\):</strong> \(1 - t \ge 0\). Her iki tarafa \(+t\) ekleyelim: \(1 \ge t\), yani \(t \le 1\). Sinyal \(t \le 1\) için \(1\), \(t > 1\) için \(0\) olur! (Dikkat: \(1 - t = -(t - 1)\) olduğu için sinyal <strong>sağa</strong> \(+1\)'e kaymış ve aynalanmıştır!)</li>
        <li><strong>(iii) \(\varepsilon\left(\frac{t}{T}\right)\) — İKİ DURUM AYRIMI (Lösung S. 36'da (iii) ve (iv) olarak gösterilir!):</strong>
          <ul>
            <li><strong>Durum 1 (\(T > 0\)):</strong> \(\frac{t}{T} \ge 0\). Pozitif \(T\) ile çarpınca yön değişmez: \(t \ge 0\). Yani bildiğimiz \(\varepsilon(t)\)'nin aynısıdır! (Basamağın sıfır noktası zaman ölçeklemesinden etkilenmez.)</li>
            <li><strong>Durum 2 (\(T < 0\)):</strong> \(\frac{t}{T} \ge 0\). Negatif \(T\) ile çarpınca yön değişir: \(t \le 0\)! Bu durumda \(\varepsilon\left(\frac{t}{T}\right) = \varepsilon\left(-\frac{t}{|T|}\right) = \varepsilon(-t)\) elde edilir!</li>
          </ul>
        </li>
        <li><strong>(iv) \(\varepsilon(1 - t^2)\) (Lösung S. 36'da (v) numarasıyla çizilmiştir):</strong> \(1 - t^2 \ge 0 \iff 1 \ge t^2 \iff |t| \le 1 \iff -1 \le t \le 1\). Yani yalnızca \([-1,\; 1]\) aralığında \(1\), dışında \(0\) olan genişliği \(2\) bir dikdörtgen darbedir (\(\operatorname{rect}(t/2)\))!</li>
      </ul>
      <div class="diagram-box">
        <svg viewBox="0 0 700 250" width="700" height="250" role="img" aria-label="Aufgabe 1.3a basamak dönüşümleri grafikleri">
          <defs>
            <marker id="u1-3a-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
              <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
            </marker>
          </defs>
          <!-- Row 1: (i) eps(-t), (ii) eps(1-t), (iii) eps(t/T) T>0 -->
          <!-- (i) -->
          <text x="110" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(i) ε(−t)</text>
          <line x1="25" y1="95" x2="195" y2="95" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <line x1="110" y1="108" x2="110" y2="28" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <polyline points="30,50 110,50 110,95 185,95" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
          <text x="103" y="47" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <line x1="145" y1="91" x2="145" y2="99" stroke="var(--text)" stroke-width="1.2" />
          <text x="145" y="110" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
          <text x="190" y="110" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- (ii) -->
          <text x="350" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(ii) ε(1 − t)</text>
          <line x1="265" y1="95" x2="435" y2="95" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <line x1="340" y1="108" x2="340" y2="28" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <polyline points="270,50 375,50 375,95 425,95" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
          <text x="333" y="47" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="375" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="430" y="110" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- (iii) T > 0 -->
          <text x="585" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(iii) ε(t/T), T &gt; 0</text>
          <line x1="500" y1="95" x2="670" y2="95" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <line x1="575" y1="108" x2="575" y2="28" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <polyline points="505,95 575,95 575,50 660,50" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
          <text x="568" y="47" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <line x1="615" y1="91" x2="615" y2="99" stroke="var(--text)" stroke-width="1.2" />
          <text x="615" y="110" text-anchor="middle" font-size="10.5" fill="var(--text)">T</text>
          <text x="665" y="110" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- Row 2: (iii-b) T < 0 and (iv) eps(1 - t^2) -->
          <!-- T < 0 -->
          <text x="210" y="142" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">(iii-b / Çözüm iv) ε(t/T) = ε(−t/|T|), T &lt; 0</text>
          <line x1="105" y1="220" x2="315" y2="220" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <line x1="210" y1="234" x2="210" y2="154" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <polyline points="115,175 210,175 210,220 300,220" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
          <text x="203" y="172" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <line x1="165" y1="216" x2="165" y2="224" stroke="var(--text)" stroke-width="1.2" />
          <text x="165" y="236" text-anchor="middle" font-size="10.5" fill="var(--text)">T (&lt;0)</text>
          <text x="310" y="236" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- (iv) eps(1 - t^2) -->
          <text x="495" y="142" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">(iv / Çözüm v) ε(1 − t²)</text>
          <line x1="390" y1="220" x2="600" y2="220" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <line x1="495" y1="234" x2="495" y2="154" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3a-ax)" />
          <polyline points="400,220 450,220 450,175 540,175 540,220 585,220" fill="none" stroke="var(--accent-green)" stroke-width="2.6" />
          <text x="488" y="171" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="450" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">−1</text>
          <text x="540" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="595" y="236" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>
        </svg>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\varepsilon\left(\frac{t}{T}\right)\) şıkkında \(T\)'nin işareti soruda belirtilmediği için her iki durumu (\(T > 0\) ve \(T < 0\)) mutlaka ayırdık; RWTH sınavlarında bu durum ayrımı ayrı puan taşır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (Şık b): Dikdörtgen Darbe rect(·) Kaydırma, Aynalama &amp; Sıkıştırma">
      <p>Tanım: \(\operatorname{rect}(u) = 1 \iff -\frac{1}{2} \le u \le \frac{1}{2}\) (genişlik \(1\), merkez \(0\)).</p>
      <ul>
        <li><strong>(i) \(\operatorname{rect}(t - 1)\):</strong> \(-\frac{1}{2} \le t - 1 \le \frac{1}{2}\). Tüm taraflara \(+1\) ekleyelim: \(\frac{1}{2} \le t \le \frac{3}{2}\). Merkez \(t_0 = 1\), genişlik \(1\).</li>
        <li><strong>(ii) \(\operatorname{rect}(2 - t) = \operatorname{rect}(-[t - 2])\):</strong> \(-\frac{1}{2} \le 2 - t \le \frac{1}{2}\). Tüm taraflardan \(2\) çıkaralım: \(-\frac{5}{2} \le -t \le -\frac{3}{2}\). Şimdi \(-1\) ile çarpınca eşitsizlikler yön değiştirir: \(\frac{3}{2} \le t \le \frac{5}{2}\)! Merkez \(t_0 = 2\), genişlik \(1\) ve sinyal içeride aynalanmıştır (<span class="de-term" data-tr="Aynalanmış (zaman ekseni ters çevrilmiş).">gespiegelt</span> — çözüm kitabında bunu görmek için dikdörtgen içine kesikli köşegen çizilir!).</li>
        <li><strong>(iii) \(\operatorname{rect}(2t + 1) = \operatorname{rect}\left(2\left[t + \frac{1}{2}\right]\right)\):</strong> \(-\frac{1}{2} \le 2t + 1 \le \frac{1}{2}\). Önce \(1\) çıkaralım: \(-\frac{3}{2} \le 2t \le -\frac{1}{2}\). Şimdi pozitif \(2\)'ye bölelim: \(-\frac{3}{4} \le t \le -\frac{1}{4}\)! Merkez \(t_0 = -\frac{1}{2}\), genişlik \(\frac{1}{2}\) (yarıya sıkıştırılmış — <span class="de-term" data-tr="Sıkıştırılmış (zaman ölçeği daraltılmış).">gestaucht</span>).</li>
      </ul>
      <div class="diagram-box">
        <svg viewBox="0 0 700 160" width="700" height="160" role="img" aria-label="Aufgabe 1.3b rect dönüşümleri">
          <defs>
            <marker id="u1-3b-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
              <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
            </marker>
          </defs>
          <!-- (i) rect(t-1): [0.5, 1.5], scale 50px per unit, x0=55 -->
          <text x="115" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(i) rect(t − 1)</text>
          <line x1="25" y1="120" x2="205" y2="120" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3b-ax)" />
          <line x1="55" y1="132" x2="55" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3b-ax)" />
          <polyline points="30,120 80,120 80,60 130,60 130,120 190,120" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />
          <line x1="80" y1="120" x2="130" y2="60" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
          <text x="48" y="64" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="80" y="136" text-anchor="middle" font-size="10" fill="var(--text)">1/2</text>
          <text x="105" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">1</text>
          <text x="130" y="136" text-anchor="middle" font-size="10" fill="var(--text)">3/2</text>
          <text x="200" y="136" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- (ii) rect(2-t): [1.5, 2.5], scale 45px per unit, x0=275 -->
          <text x="355" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">(ii) rect(2 − t) (gespiegelt)</text>
          <line x1="250" y1="120" x2="455" y2="120" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3b-ax)" />
          <line x1="275" y1="132" x2="275" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3b-ax)" />
          <polyline points="255,120 342.5,120 342.5,60 387.5,60 387.5,120 440,120" fill="none" stroke="var(--accent-cyan)" stroke-width="2.5" />
          <!-- Mirrored diagonal: top-left to bottom-right -->
          <line x1="342.5" y1="60" x2="387.5" y2="120" stroke="var(--accent-amber)" stroke-width="1.4" stroke-dasharray="4,3" />
          <text x="268" y="64" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="342" y="136" text-anchor="middle" font-size="10" fill="var(--text)">3/2</text>
          <text x="365" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">2</text>
          <text x="388" y="136" text-anchor="middle" font-size="10" fill="var(--text)">5/2</text>
          <text x="450" y="136" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- (iii) rect(2t+1): [-0.75, -0.25], scale 80px per unit, x0=610 -->
          <text x="585" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">(iii) rect(2t + 1) (gestaucht)</text>
          <line x1="490" y1="120" x2="675" y2="120" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3b-ax)" />
          <line x1="610" y1="132" x2="610" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3b-ax)" />
          <polyline points="495,120 550,120 550,60 590,60 590,120 660,120" fill="none" stroke="var(--accent-green)" stroke-width="2.5" />
          <line x1="550" y1="120" x2="590" y2="60" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,3" />
          <text x="617" y="64" text-anchor="start" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="546" y="136" text-anchor="middle" font-size="9.5" fill="var(--text)">−3/4</text>
          <text x="570" y="149" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">−1/2</text>
          <text x="593" y="136" text-anchor="middle" font-size="9.5" fill="var(--text)">−1/4</text>
          <text x="670" y="136" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>
        </svg>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{rect}(2t+1)\) ifadesinde \(2\) parantezine almadan sola \(1\) kaydırmak en sık yapılan hatadır! Eşitsizlik yöntemi bizi sıfır hatayla merkez \(-1/2\) ve aralık \([-3/4,\; -1/4]\) sonucuna götürdü.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (Şık c): Rampa Fonksiyonu r(t) ve Rampa Farkı r(t) − r(t − T)">
      <ul>
        <li><strong>(i) \(r(t) = t \cdot \varepsilon(t)\):</strong> \(t < 0\) için \(\varepsilon(t) = 0 \implies r(t) = 0\); \(t \ge 0\) için \(\varepsilon(t) = 1 \implies r(t) = t\) (eğimi \(+1\) olan doğru; \((T, T)\) noktasından geçer).</li>
        <li><strong>(ii) \(y(t) = r(t) - r(t - T)\) (\(T > 0\)):</strong> İki kritik kırılma noktası \(t = 0\) ve \(t = T\)'dir. Her bölgeyi tek tek hesaplayalım:
          <ul>
            <li><strong>\(t < 0\):</strong> İki rampa da sıfır \(\implies 0 - 0 = 0\).</li>
            <li><strong>\(0 \le t < T\):</strong> \(r(t) = t\), ama \(t - T < 0\) olduğundan \(r(t - T) = 0 \implies y(t) = t\).</li>
            <li><strong>\(t \ge T\):</strong> Her iki rampa da aktif! \(y(t) = t - (t - T) = t - t + T = T\) (sabit plato!).</li>
          </ul>
        </li>
      </ul>
      <div class="diagram-box">
        <svg viewBox="0 0 640 155" width="640" height="155" role="img" aria-label="Aufgabe 1.3c rampa fonksiyonu ve rampa farkı">
          <defs>
            <marker id="u1-3c-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
              <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
            </marker>
          </defs>
          <!-- Left: r(t) -->
          <text x="155" y="16" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">(i) r(t) = t · ε(t)</text>
          <line x1="45" y1="125" x2="270" y2="125" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-3c-ax)" />
          <line x1="100" y1="140" x2="100" y2="28" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-3c-ax)" />
          <polyline points="50,125 100,125 180,45" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
          <line x1="180" y1="45" x2="205" y2="20" stroke="var(--rwth-blue)" stroke-width="2.2" stroke-dasharray="4,4" />
          <line x1="100" y1="65" x2="160" y2="65" stroke="var(--border)" stroke-dasharray="4,3" />
          <line x1="160" y1="65" x2="160" y2="125" stroke="var(--border)" stroke-dasharray="4,3" />
          <text x="92" y="69" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">T</text>
          <text x="160" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">T</text>
          <text x="265" y="140" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>

          <!-- Right: r(t) - r(t-T) -->
          <text x="480" y="16" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">(ii) r(t) − r(t − T)</text>
          <line x1="365" y1="125" x2="595" y2="125" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-3c-ax)" />
          <line x1="420" y1="140" x2="420" y2="28" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-3c-ax)" />
          <polyline points="370,125 420,125 480,65 555,65" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
          <line x1="555" y1="65" x2="585" y2="65" stroke="var(--accent-cyan)" stroke-width="2.2" stroke-dasharray="4,4" />
          <line x1="420" y1="65" x2="480" y2="65" stroke="var(--border)" stroke-dasharray="4,3" />
          <line x1="480" y1="65" x2="480" y2="125" stroke="var(--border)" stroke-dasharray="4,3" />
          <text x="412" y="69" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">T</text>
          <text x="480" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">T</text>
          <text x="590" y="140" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>
        </svg>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(t \ge T\) bölgesinde ikinci rampa \(-(t-T)\) devreye girip birincinin \(+1\) eğimini tam \(-1\) eğimle söndürür; böylece eğim sıfırlanır ve sinyal sabit \(T\) yüksekliğinde düz devam eder!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (Şık d): Pencereleme — rect(t) · cos(2πFt) (F = 0,5; 1; 10)">
      <p>\(\operatorname{rect}(t)\) yalnızca \(t \in \left[-\frac{1}{2},\; +\frac{1}{2}\right]\) aralığında \(1\), dışında \(0\) olduğu için çarpım bu aralık dışında sıfırdır. Pencere süresi \(\Delta t = \frac{1}{2} - \left(-\frac{1}{2}\right) = 1\) saniyedir; dolayısıyla pencere içine sığan tam kosinüs periyodu sayısı doğrudan \(N = F \cdot \Delta t = F\)'ye eşittir!</p>
      <ul>
        <li><strong>\(F = 0{,}5 = \frac{1}{2}\):</strong> \(\cos(\pi t)\) — yarım periyot! Uç noktalarda \(\cos(\pm \frac{\pi}{2}) = 0\) (sürekli birleşir!), \(t = 0\)'da tepe \(+1\).</li>
        <li><strong>\(F = 1\):</strong> \(\cos(2\pi t)\) — 1 tam periyot! Uç noktalarda \(\cos(\pm \pi) = -1\) (uçlarda \(0\)'dan \(-1\)'e dikey sıçrama!), sıfır geçişleri \(t = \pm \frac{1}{4}\), \(t=0\)'da tepe \(+1\).</li>
        <li><strong>\(F = 10\):</strong> \(\cos(20\pi t)\) — pencere içinde <strong>10 tam salınım</strong>! Uç noktalarda \(\cos(\pm 10\pi) = +1\) (uçlarda \(0\)'dan \(+1\)'e dikey sıçrama!).</li>
      </ul>
      <div class="diagram-box">
        <svg viewBox="0 0 700 225" width="700" height="225" role="img" aria-label="Aufgabe 1.3d rect(t) cos(2piFt) grafikleri">
          <defs>
            <marker id="u1-3d-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
              <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
            </marker>
          </defs>
          <!-- (i) F = 1/2 -->
          <text x="115" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(i) F = 1/2 (Yarım Periyot)</text>
          <line x1="25" y1="125" x2="210" y2="125" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3d-ax)" />
          <line x1="115" y1="205" x2="115" y2="35" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3d-ax)" />
          <polyline points="30,125 55,125 67,104.9 79,86.8 91,72.4 103,63.2 115,60 127,63.2 139,72.4 151,86.8 163,104.9 175,125 198,125" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5" />
          <text x="108" y="58" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="55" y="142" text-anchor="middle" font-size="10" fill="var(--text)">−1/2</text>
          <text x="175" y="142" text-anchor="middle" font-size="10" fill="var(--text)">1/2</text>
          <text x="206" y="142" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- (ii) F = 1 -->
          <text x="350" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">(ii) F = 1 (1 Tam Periyot)</text>
          <line x1="260" y1="125" x2="445" y2="125" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3d-ax)" />
          <line x1="350" y1="205" x2="350" y2="35" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3d-ax)" />
          <polyline points="265,125 290,125 290,190 302,177.6 314,145.1 320,125 326,104.9 338,72.4 350,60 362,72.4 374,104.9 380,125 386,145.1 398,177.6 410,190 410,125 433,125" fill="none" stroke="var(--accent-cyan)" stroke-width="2.5" />
          <text x="343" y="58" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="343" y="194" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">−1</text>
          <text x="290" y="116" text-anchor="middle" font-size="10" fill="var(--text)">−1/2</text>
          <text x="410" y="116" text-anchor="middle" font-size="10" fill="var(--text)">1/2</text>
          <text x="441" y="142" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- (iii) F = 10 -->
          <text x="585" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">(iii) F = 10 (10 Tam Periyot)</text>
          <line x1="495" y1="125" x2="680" y2="125" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3d-ax)" />
          <line x1="585" y1="205" x2="585" y2="35" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3d-ax)" />
          <polyline points="500,125 525,125 525,60 531,190 537,60 543,190 549,60 555,190 561,60 567,190 573,60 579,190 585,60 591,190 597,60 603,190 609,60 615,190 621,60 627,190 633,60 639,190 645,60 645,125 668,125" fill="none" stroke="var(--accent-amber)" stroke-width="2" />
          <text x="578" y="54" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="520" y="142" text-anchor="middle" font-size="10" fill="var(--text)">−1/2</text>
          <text x="650" y="142" text-anchor="middle" font-size="10" fill="var(--text)">1/2</text>
          <text x="676" y="142" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>
        </svg>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pencere uç noktalarındaki kosinüs değerlerini (\(\cos(\pm \pi F)\)) tek tek hesaplayarak \(F=0{,}5\)'te sıfıra yumuşak iniş, \(F=1\)'de \(-1\)'de sıçrama ve \(F=10\)'da \(+1\)'de sıçrama olduğunu gösterdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (Şık e): Parametrik Dikdörtgen rect((t + b) / a) — Çift Simetri Özelliği">
      <p>Eşitsizliği çözelim: \(\left|\frac{t + b}{a}\right| \le \frac{1}{2}\). Her iki tarafı pozitif \(|a|\) ile çarpalım:</p>
      \[ |t + b| \le \frac{|a|}{2} \iff -\frac{|a|}{2} \le t + b \le +\frac{|a|}{2} \iff -b - \frac{|a|}{2} \le t \le -b + \frac{|a|}{2} \]
      <p>Burada \(a = \pm 2\) olduğundan \(|a| = 2\) ve \(\frac{|a|}{2} = 1\) olur! Yani aralık daima \([-b - 1,\; -b + 1]\) (genişlik \(2\), merkez \(-b\)) çıkar:</p>
      <ul>
        <li><strong>\(b = 0\), \(a = \pm 2\):</strong> \(t \in [-1,\; 1]\). (\(a = +2\): <em>Dehnung</em> — genişletme; \(a = -2\): <em>Dehnung und Spiegelung</em> — genişletme + aynalama; ancak \(\operatorname{rect}\) <strong>çift fonksiyon</strong> olduğu için dış çizgisi birebir aynı kalır!)</li>
        <li><strong>\(b = +1\), \(a = \pm 2\):</strong> \(t \in [-2,\; 0]\) (merkez \(-1\), sola kaymış!).</li>
        <li><strong>\(b = -1\), \(a = \pm 2\):</strong> \(t \in [0,\; 2]\) (merkez \(+1\), sağa kaymış!).</li>
      </ul>
      <div class="diagram-box">
        <svg viewBox="0 0 640 145" width="640" height="145" role="img" aria-label="Aufgabe 1.3e parametrik rect grafikleri">
          <defs>
            <marker id="u1-3e-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
              <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
            </marker>
          </defs>
          <!-- (i) b=0, a=+-2 -->
          <text x="155" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(i) b = 0, a = ±2 → [−1, 1]</text>
          <line x1="40" y1="115" x2="275" y2="115" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3e-ax)" />
          <line x1="155" y1="130" x2="155" y2="28" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3e-ax)" />
          <polyline points="50,115 105,115 105,55 205,55 205,115 260,115" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
          <text x="148" y="50" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="105" y="131" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">−1</text>
          <text x="205" y="131" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="270" y="131" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

          <!-- (ii) b=+1 (dashed) and b=-1 (solid) -->
          <text x="480" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">(ii) b = +1 (kesikli) &amp; b = −1 (düz), a = ±2</text>
          <line x1="355" y1="115" x2="605" y2="115" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3e-ax)" />
          <line x1="480" y1="130" x2="480" y2="28" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-3e-ax)" />
          <!-- b=+1 -> [-2, 0] -->
          <polyline points="390,115 390,55 480,55 480,115" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" stroke-dasharray="6,4" />
          <text x="435" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">b = +1</text>
          <!-- b=-1 -> [0, 2] -->
          <polyline points="480,115 480,55 570,55 570,115" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
          <text x="525" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">b = −1</text>
          <text x="473" y="50" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
          <text x="390" y="131" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">−2</text>
          <text x="435" y="131" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1</text>
          <text x="525" y="131" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
          <text x="570" y="131" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">2</text>
          <text x="600" y="131" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>
        </svg>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{rect}\left(\frac{t+b}{a}\right)\) ifadesinde \(a\)'nın işaretinin (\(+2\) veya \(-2\)) dikdörtgenin sınırlarını değiştirmediğini, çünkü \(\operatorname{rect}(-u)=\operatorname{rect}(u)\) olduğunu doğrudan mutlak değer eşitsizliğiyle kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 (Şık f): Birim Basamağın İntegrali → Rampa Fonksiyonu!">
      <p>Verilen integral \(g(t) = \int_{-\infty}^{t} \varepsilon(\tau)\,d\tau\) ifadesini üst sınır \(t\)'nin işaretine göre iki bölgede hesaplayalım:</p>
      <ul>
        <li><strong>Durum 1 (\(t < 0\)):</strong> İntegral aralığı \((-\infty,\; t]\) tamamen negatif tarafta kalır. Bu aralıkta \(\varepsilon(\tau) = 0\) olduğundan:
          \[ g(t) = \int_{-\infty}^{t} 0\,d\tau = 0 \]
        </li>
        <li><strong>Durum 2 (\(t \ge 0\)):</strong> İntegrali \(\tau = 0\) kırılma noktasından iki parçaya bölelim:
          \[ g(t) = \int_{-\infty}^{0} \underbrace{\varepsilon(\tau)}_{=0}\,d\tau + \int_{0}^{t} \underbrace{\varepsilon(\tau)}_{=1}\,d\tau = 0 + \bigl[\tau\bigr]_{0}^{t} = t - 0 = t \]
        </li>
      </ul>
      <p>İki durumu tek formülde birleştirirsek:</p>
      \[ \boxed{g(t) = \begin{cases} 0 & \text{eğer } t < 0 \\ t & \text{eğer } t \ge 0 \end{cases} = t \cdot \varepsilon(t) = r(t)} \]
      <div class="diagram-box">
        <svg viewBox="0 0 360 155" width="360" height="155" role="img" aria-label="Aufgabe 1.3f basamak integrali rampa grafiği">
          <defs>
            <marker id="u1-3f-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
              <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
            </marker>
          </defs>
          <line x1="40" y1="125" x2="310" y2="125" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-3f-ax)" />
          <line x1="110" y1="140" x2="110" y2="20" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-3f-ax)" />
          <!-- Dashed eps(t) reference -->
          <polyline points="50,125 110,125 110,85 270,85" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-dasharray="5,4" />
          <text x="245" y="77" font-size="11" font-weight="700" fill="var(--text-muted)">ε(t)</text>
          <!-- Solid ramp g(t) = t*eps(t) -->
          <polyline points="50,125 110,125 190,45" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
          <line x1="190" y1="45" x2="210" y2="25" stroke="var(--rwth-blue)" stroke-width="2.2" stroke-dasharray="4,4" />
          <text x="122" y="34" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">g(t) = t · ε(t)</text>
          <text x="102" y="89" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
          <text x="102" y="49" text-anchor="end" font-size="10.5" fill="var(--text)">2</text>
          <line x1="150" y1="121" x2="150" y2="129" stroke="var(--text)" stroke-width="1.2" />
          <line x1="190" y1="121" x2="190" y2="129" stroke="var(--text)" stroke-width="1.2" />
          <text x="150" y="140" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
          <text x="190" y="140" text-anchor="middle" font-size="10.5" fill="var(--text)">2</text>
          <text x="305" y="140" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>
        </svg>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegral geometrik olarak eğri altındaki alandır: \(\varepsilon(\tau)\) grafiğinin \(0\)'dan \(t\)'ye kadar olan dikdörtgen alanı \((\text{taban } t) \times (\text{yükseklik } 1) = t\) olduğundan rampa fonksiyonu \(r(t) = t\varepsilon(t)\) ortaya çıkar!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Mantık Kontrolü)</div>
    <p>Her dönüşümde tek bir test noktası koyarak grafiği 3 saniyede doğrula! Örneğin 1.3b(iii)'te \(t = -\frac{1}{2}\) koy: \(\operatorname{rect}(2\cdot(-\frac{1}{2}) + 1) = \operatorname{rect}(0) = 1\) (tam merkez ✓); \(t = 0\) koy: \(\operatorname{rect}(1) = 0\) (dışarıda ✓). 1.3f'nin türevini al: \(\frac{d}{dt}[t\varepsilon(t)] = \varepsilon(t)\) (orijinal integrandi geri verir ✓).</p>
  </div>
</div>

<!-- ==================== PRATİK SORUSU 2 (ST 2) ==================== -->
<div class="practice-card" id="p1-2">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma (Soru Tipi 2 — Sinyal Dönüşümleri &amp; Rampa Farkı)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Aşağıdaki üç sinyalin her biri için aktif olduğu zaman aralıklarını, kırılma noktalarını ve tam parçalı ifadesini belirleyiniz:</p>
  <ol>
    <li>\(s_a(t) = \operatorname{rect}(3 - 2t)\) — merkez noktası, toplam genişliği ve zaman dönüşüm türü nedir?</li>
    <li>\(s_b(t) = \varepsilon(4 - t^2)\) — bu sinyali ölçeklenmiş tek bir \(\operatorname{rect}(\cdot)\) fonksiyonu olarak yazınız.</li>
    <li>\(s_c(t) = 2\,r(t - 1) - 2\,r(t - 3)\) — \(t < 1\), \(1 \le t < 3\) ve \(t \ge 3\) aralıklarındaki değerleri ve plato yüksekliği nedir?</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">💡 İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>1. şıkta \(-\frac{1}{2} \le 3 - 2t \le \frac{1}{2}\), 2. şıkta \(4 - t^2 \ge 0\) eşitsizliklerini doğrudan çöz. Negatif sayıya (\(-2\)) bölerken eşitsizlik yönlerini çevirmeyi unutma!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>3. şıkta \(r(t - t_0) = (t - t_0)\,\varepsilon(t - t_0)\) tanımını yaz ve \(t = 1\) ile \(t = 3\) sınırlarında üç bölgeyi ayrı topla.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(s_a(t)\)'nin merkezi \(t_0 = 1{,}5\) ve genişliği \(0{,}5\); \(s_b(t)\)'nin aktif aralığı \([-2,\; 2]\); \(s_c(t)\)'nin \(t \ge 3\) plato yüksekliği \(4\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. \(s_a(t) = \operatorname{rect}(3 - 2t)\):</strong></p>
      \[ -\frac{1}{2} \le 3 - 2t \le \frac{1}{2} \;\xrightarrow{-3}\; -\frac{7}{2} \le -2t \le -\frac{5}{2} \;\xrightarrow{\div(-2)\text{ yön değişir!}}\; \frac{7}{4} \ge t \ge \frac{5}{4} \]
      <p>Yani aktif aralık \(t \in \left[\frac{5}{4},\; \frac{7}{4}\right] = [1{,}25,\; 1{,}75]\). Merkez \(t_0 = \frac{3}{2} = 1{,}5\), genişlik \(\Delta t = \frac{7}{4} - \frac{5}{4} = \frac{1}{2} = 0{,}5\). Biçim: \(\operatorname{rect}(-2[t - 1{,}5])\) → 2 kat sıkıştırılmış (gestaucht), aynalanmış (gespiegelt) ve \(+1{,}5\) sağa kaydırılmış!</p>
      <p><strong>2. \(s_b(t) = \varepsilon(4 - t^2)\):</strong></p>
      \[ 4 - t^2 \ge 0 \iff t^2 \le 4 \iff -2 \le t \le 2 \]
      <p>Genişliği \(4\), merkezi \(0\) olan dikdörtgen darbe \(\operatorname{rect}\left(\frac{t}{4}\right)\) ile birebir aynıdır (\(\left|\frac{t}{4}\right| \le \frac{1}{2} \iff |t| \le 2\))!</p>
      <p><strong>3. \(s_c(t) = 2\,r(t - 1) - 2\,r(t - 3)\):</strong></p>
      <ul>
        <li>\(t < 1\): Her iki rampa sıfır \(\implies s_c(t) = 0\).</li>
        <li>\(1 \le t < 3\): İlk rampa aktif, ikinci sıfır \(\implies s_c(t) = 2(t - 1) = 2t - 2\) (eğim \(+2\), \(t=1\)'de \(0\)'dan \(t=3\)'te \(4\)'e yükselir).</li>
        <li>\(t \ge 3\): İki rampa da aktif \(\implies s_c(t) = 2(t - 1) - 2(t - 3) = 2t - 2 - 2t + 6 = 4\) (sabit plato yüksekliği \(4\)).</li>
      </ul>
      <div class="plaus-box">
        <div class="plaus-title">✅ Plausibilitätsprüfung</div>
        <p>\(s_a(1{,}5) = \operatorname{rect}(3 - 3) = \operatorname{rect}(0) = 1\) ✓; \(s_b(2) = \varepsilon(0) = 1\), \(s_b(3) = \varepsilon(-5) = 0\) ✓; \(s_c(t)\)'nin \(t \in [1, 3]\) aralığındaki genişliği \(2\) ve eğimi \(2\) olduğuna göre ulaştığı yükseklik \(2 \times 2 = 4\) ✓!</p>
      </div>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 3: LTI (LINEARITÄT & ZEITINVARIANZ) TESTLERİ & SÜPERPOZİSYON
     ========================================================================= -->
<div class="rezept-box" id="st-1-3">
  <div class="rezept-title">🧭 Soru Tipi 3 (Aufgabe 1.4 &amp; 1.7): LTI (Doğrusallık &amp; Zamanla Değişmezlik) Testleri &amp; Süperpozisyon — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Ya bir \(g(t) = \operatorname{Tr}\{s(t)\}\) sistem kuralı verilip <span class="de-term" data-tr="Doğrusallık — süperpozisyon (toplama ve sabitle çarpma) ilkesinin sağlanması.">Linearität</span> ve <span class="de-term" data-tr="Zamanla değişmezlik — girişin ötelenmesinin çıkışı birebir aynı miktarda ötelemesi.">Zeitinvarianz</span> testi istenir (1.4), ya da bir LTI sistemin tek bir \(s(t) \to g(t)\) giriş-çıkış çifti verilip bileşik girişlerin çıkışı sorulur (1.7).</p>
  <ol>
    <li><strong>Doğrusallık (Linearität) Testi:</strong>
      \[ \operatorname{Tr}\left\{\sum_{i} a_i\,s_i(t)\right\} \stackrel{!}{=} \sum_{i} a_i\,\operatorname{Tr}\{s_i(t)\} = \sum_{i} a_i\,g_i(t) \]
      <em>Hızlı Sıfır-Giriş Kontrolü:</em> Doğrusal her sistemde \(s(t) \equiv 0 \implies g(t) \equiv 0\) olmalıdır! Sıfır girişe sıfırdan farklı çıkış veriyorsa (ör. \(1 + s(t)\)) anında <strong>doğrusal değildir</strong>! (Dikkat: \(0 \to 0\) olması tek başına yetmez, ör. \(s^2(t)\) için de \(0 \to 0\) çıkar ama doğrusal değildir.)</li>
    <li><strong>Zamanla Değişmezlik (Zeitinvarianz) Testi — ASLA KARIŞTIRMA!</strong> İki ayrı ifade hesaplayıp karşılaştır:
      <ul>
        <li><strong>Yol 1 (Önce Girişi Ötele, Sonra Sisteme Sok):</strong> \(s_1(t) = s(t - t_0)\) tanımla ve \(g_1(t) = \operatorname{Tr}\{s_1(t)\}\) hesapla. <em>Kural:</em> Sistem formülünde \(s(\text{iç})\) gördüğün her yerde argümandan \(t_0\) çıkar (\(\text{iç} \to \text{iç} - t_0\)); ancak formüldeki açık \(t\)'lere (ör. \(m(t)\)) DOKUNMA!</li>
        <li><strong>Yol 2 (Önce Sisteme Sok, Sonra Çıkışı Ötele):</strong> \(g_2(t) = g(t - t_0)\). <em>Kural:</em> Çıkış formülünde gördüğün <strong>TÜM</strong> \(t\) harflerini parantez içinde \((t - t_0)\) ile değiştir!</li>
        <li>Her \(t\) ve \(t_0\) için \(g_1(t) = g_2(t)\) ise sistem <strong>zeitinvariant</strong> (zamanla değişmez), değilse <strong>nicht zeitinvariant</strong>!</li>
      </ul>
    </li>
    <li><strong>LTI Süperpozisyon Kuralı (Aufgabe 1.7):</strong> Sistem LTI ise herhangi bir \(x(t) = \sum_k c_k\,s(t - t_k)\) girişine verdiği yanıt doğrudan \(y(t) = \sum_k c_k\,g(t - t_k)\) olur! <strong>DİKKAT:</strong> LTI sistemler genel olarak zaman ölçeklemesine (\(s(t/2)\)) karşı değişmez DEĞİLDİR!</li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Açıklama</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\operatorname{Tr}\{\cdot\}\)</td><td>Systemoperator / Transformation</td><td>Sistem dönüşüm operatörü</td><td>\(g(t) = \operatorname{Tr}\{s(t)\}\)</td></tr>
        <tr><td>\(a_i,\; s_i(t)\)</td><td>Gewichtungsfaktoren, Teilsignale</td><td>Sabit ağırlık katsayıları ve alt giriş sinyalleri</td><td>Süperpozisyon testi için</td></tr>
        <tr><td>\(t_0\)</td><td>Zeitverschiebung</td><td>Keyfi sabit zaman ötelemesi</td><td>\(t_0 \in \mathbb{R}\)</td></tr>
        <tr><td>\(m(t)\)</td><td>Modulationssignal</td><td>Girişten bağımsız, zamana bağlı harici çarpım sinyali</td><td>Modülatör örneği (1.4d)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.4 ==================== -->
<div class="aufgabe-card" id="a1-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.4 — 8 Farklı Sistemde Linearität (Doğrusallık) ve Zeitinvarianz (Zamanla Değişmezlik) Testi (a – h)</div>
    <span class="page-ref">Aufgabe S. 2 (PDF s. 8) • Lösung S. 37–38 (PDF s. 43–44)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Prüfen Sie die folgenden Transformationen \(g(t) = \operatorname{Tr}\{s(t)\}\) daraufhin, ob diese lineare und/oder zeitinvariante Systeme beschreiben.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Aşağıdaki 8 dönüşümün doğrusal (linear) ve/veya zamanla değişmez (zeitinvariant) bir sistem tanımlayıp tanımlamadığını adım adım kanıtlayınız:</p>
    <div class="grid-2">
      <ul>
        <li><strong>a)</strong> \(g(t) = \frac{d}{dt} s(t)\)</li>
        <li><strong>b)</strong> \(g(t) = s(-t)\)</li>
        <li><strong>c)</strong> \(g(t) = 1 + s(t)\)</li>
        <li><strong>d)</strong> \(g(t) = s(t) \cdot m(t)\) [\(m(t)\) keyfi ve \(s(t)\)'den bağımsız]</li>
      </ul>
      <ul>
        <li><strong>e)</strong> \(g(t) = s^2(t)\)</li>
        <li><strong>f)</strong> \(g(t) = s\left(\frac{t}{3}\right)\)</li>
        <li><strong>g)</strong> \(g(t) = s(t - 2) + s(t + 2)\)</li>
        <li><strong>h)</strong> \(g(t) = \int_{-\infty}^{t} s(\tau)\,d\tau\)</li>
      </ul>
    </div>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — "Zamanla Değişmezlik" Ne Demek?</div>
    <p>Bir müzik amfisini düşün: Bugün saat 14:00'te gitarı çalınca çıkan ses ile 1 saat sonra (15:00'te) aynı notayı çalınca çıkan ses <strong>aynı şekildedir, sadece 1 saat geç gelir</strong> — işte bu <span class="de-term" data-tr="Zamanla değişmezlik: Sistemin çalışma kuralı saate göre değişmez.">Zeitinvarianz</span>! Ama eğer bir cihaz sesini tersten çalıyorsa (\(s(-t)\)), sesin hızını 3 kat yavaşlatıyorsa (\(s(t/3)\)) ya da dışarıdan zamana bağlı bir düğme sesi açıp kısıyorsa (\(s(t)\cdot m(t)\)), girişi \(t_0\) kadar kaydırdığında çıkış tam \(t_0\) kadar kaymaz — yani sistem zamanla değişmez DEĞİLDİR!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Kanıtlar — 1.4 (a – h)</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): g(t) = d/dt s(t) (Diferansiyelleyici)">
      <p><strong>Doğrusallık:</strong> Türev doğrusal bir operatördür (toplamın türevi türevlerin toplamı, sabit dışarı çıkar):</p>
      \[ \operatorname{Tr}\left\{\sum_{i} a_i s_i(t)\right\} = \frac{d}{dt}\sum_{i} a_i s_i(t) = \sum_{i} a_i \frac{d}{dt} s_i(t) = \sum_{i} a_i g_i(t) \implies \textbf{linear} \]
      <p><strong>Zamanla Değişmezlik:</strong> Zincir kuralı ile \(\frac{d}{dt}(t - t_0) = 1\) olduğundan:</p>
      \[ \operatorname{Tr}\{s(t - t_0)\} = \frac{d}{dt} s(t - t_0) = s'(t - t_0) \cdot 1 = g(t - t_0) \implies \textbf{zeitinvariant} \]
      <p><strong>Sonuç a):</strong> <span class="badge success">LTI (Linear &amp; Zeitinvariant)</span></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ötelenmiş sinyalin türevini alırken zincir kuralından gelen iç türev \((t - t_0)' = 1\) olduğu için çıkış tam \(g(t - t_0)\) çıktı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık b): g(t) = s(−t) (Zaman Aynalayıcı / Spiegelung)">
      <p><strong>Doğrusallık:</strong> \(t\) yerine \(-t\) yazmak toplamı ve sabit çarpımı bozmaz:</p>
      \[ \operatorname{Tr}\left\{\sum_{i} a_i s_i(t)\right\} = \sum_{i} a_i s_i(-t) = \sum_{i} a_i g_i(t) \implies \textbf{linear} \]
      <p><strong>Zamanla Değişmezlik (DİKKAT — İşaret Farkı!):</strong> Önce ötelenmiş girişi \(s_1(t) = s(t - t_0)\) tanımlayalım.</p>
      <ul>
        <li><strong>Yol 1 (\(\operatorname{Tr}\{s_1(t)\}\)):</strong> Sistem \(s_1(t)\)'deki \(t\)'yi \(-t\) yapar: \(s_1(-t) = s((-t) - t_0) = s(-t - t_0)\).</li>
        <li><strong>Yol 2 (\(g(t - t_0)\)):</strong> \(g(t) = s(-t)\) formülünde \(t\) yerine \((t - t_0)\) koyarız: \(g(t - t_0) = s(-(t - t_0)) = s(-t + t_0)\).</li>
      </ul>
      \[ \operatorname{Tr}\{s(t - t_0)\} = s(-t - t_0) \neq s(-t + t_0) = g(t - t_0) \implies \textbf{nicht zeitinvariant} \]
      <p><strong>Sonuç b):</strong> <span class="badge warn">Linear, NICHT zeitinvariant</span></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> En sık hata yapılan yer burasıdır! Sistem daima mevcut argümanı \(t \mapsto -t\) yapar; bu yüzden önce kaydırılmış \(s_1(t) = s(t-t_0)\) içine \(-t\) koyunca \(-t - t_0\) çıkar, ancak \(g(t-t_0)\) içinde eksi işareti paranteze dağılır ve \(-t + t_0\) verir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık c): g(t) = 1 + s(t) (Sabit Ofset Ekleyici)">
      <p><strong>Doğrusallık:</strong></p>
      \[ \operatorname{Tr}\left\{\sum_{i} a_i s_i(t)\right\} = 1 + \sum_{i} a_i s_i(t) \]
      <p>Buna karşılık çıkışların ağırlıklı toplamı:</p>
      \[ \sum_{i} a_i g_i(t) = \sum_{i} a_i \bigl(1 + s_i(t)\bigr) = \left(\sum_{i} a_i\right) + \sum_{i} a_i s_i(t) \]
      <p>Genel \(a_i\) değerleri için \(1 \neq \sum_i a_i\) (ör. \(s(t) = 0 \implies g(t) = 1 \neq 0\)) olduğundan: <strong>nicht linear</strong>!</p>
      <p><strong>Zamanla Değişmezlik:</strong> \(1\) sabiti zamana bağlı değildir!</p>
      \[ \operatorname{Tr}\{s(t - t_0)\} = 1 + s(t - t_0) = g(t - t_0) \implies \textbf{zeitinvariant} \]
      <p><strong>Sonuç c):</strong> <span class="badge warn">NICHT linear, aber zeitinvariant</span></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Lise matematiğindeki "doğrusal fonksiyon \(y = mx + b\)" ile sistem teorisindeki "linear sistem" farklıdır! Sistem teorisinde \(b = 1 \neq 0\) ofseti (affin sistem) doğrusallığı bozar çünkü sıfır girişe sıfır çıkış vermez.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık d): g(t) = s(t) · m(t) (Modülatör / Zamanla Değişen Kazanç)">
      <p><strong>Doğrusallık:</strong> \(m(t)\), \(s(t)\)'den bağımsız olduğu için toplam üzerine dağılır:</p>
      \[ \operatorname{Tr}\left\{\sum_{i} a_i s_i(t)\right\} = \left(\sum_{i} a_i s_i(t)\right) \cdot m(t) = \sum_{i} a_i \bigl(s_i(t) m(t)\bigr) = \sum_{i} a_i g_i(t) \implies \textbf{linear} \]
      <p><strong>Zamanla Değişmezlik:</strong></p>
      <ul>
        <li><strong>Yol 1:</strong> Girişi ötele → sistem yine o anki \(m(t)\) ile çarpar: \(\operatorname{Tr}\{s(t - t_0)\} = s(t - t_0) \cdot m(t)\).</li>
        <li><strong>Yol 2:</strong> Çıkışı ötele → hem \(s\) hem \(m\) ötelenir: \(g(t - t_0) = s(t - t_0) \cdot m(t - t_0)\).</li>
      </ul>
      \[ s(t - t_0) \cdot m(t) \neq s(t - t_0) \cdot m(t - t_0) \quad (\text{sabit olmayan } m(t) \text{ için}) \implies \textbf{nicht zeitinvariant} \]
      <p><strong>Sonuç d):</strong> <span class="badge warn">Linear, NICHT zeitinvariant</span></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(m(t)\) sistemin kendi iç saatiyle çalışan bir sinyaldir (ör. taşıyıcı \(\cos(2\pi F_0 t)\)); biz girişi \(t_0\) geciktirsek bile sistemin iç modülatörü \(m(t)\) gecikmez!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Şık e): g(t) = s²(t) (Kare Alıcı)">
      <p><strong>Doğrusallık:</strong> İki terimle test edelim (\(s(t) = a_1 s_1(t) + a_2 s_2(t)\)):</p>
      \[ \operatorname{Tr}\{a_1 s_1(t) + a_2 s_2(t)\} = \bigl(a_1 s_1(t) + a_2 s_2(t)\bigr)^2 = a_1^2 s_1^2(t) + 2 a_1 a_2 s_1(t) s_2(t) + a_2^2 s_2^2(t) \]
      <p>Oysa doğrusal olsaydı \(a_1 g_1(t) + a_2 g_2(t) = a_1 s_1^2(t) + a_2 s_2^2(t)\) çıkmalıydı! Hem \(a_1^2 \neq a_1\) (homojenlik bozulur) hem de çapraz terim \(2 a_1 a_2 s_1 s_2\) oluşur (toplanabilirlik bozulur) \(\implies\) <strong>nicht linear</strong>!</p>
      <p><strong>Zamanla Değişmezlik:</strong></p>
      \[ \operatorname{Tr}\{s(t - t_0)\} = \bigl(s(t - t_0)\bigr)^2 = s^2(t - t_0) = g(t - t_0) \implies \textbf{zeitinvariant} \]
      <p><strong>Sonuç e):</strong> <span class="badge warn">NICHT linear, aber zeitinvariant</span></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çözüm kitabında (S. 38) yalnızca sonuç yazsa da, sınavda tam puan için parantez karesini açıp çapraz terimin ve \(a_i^2\)'nin doğrusallığı bozduğunu açıkça gösterdik!</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 — Şık f): g(t) = s(t/3) (Zaman Genişletici / Dehnung)">
      <p><strong>Doğrusallık:</strong></p>
      \[ \operatorname{Tr}\left\{\sum_{i} a_i s_i(t)\right\} = \sum_{i} a_i s_i\left(\frac{t}{3}\right) = \sum_{i} a_i g_i(t) \implies \textbf{linear} \]
      <p><strong>Zamanla Değişmezlik:</strong> Ötelenmiş giriş \(s_1(t) = s(t - t_0)\) olsun.</p>
      <ul>
        <li><strong>Yol 1:</strong> Sistem \(s_1\)'in argümanı olan \(t\)'yi \(\frac{t}{3}\) yapar: \(\operatorname{Tr}\{s_1(t)\} = s_1\left(\frac{t}{3}\right) = s\left(\frac{t}{3} - t_0\right)\).</li>
        <li><strong>Yol 2:</strong> \(g(t) = s\left(\frac{t}{3}\right)\) ifadesinde \(t \to (t - t_0)\) koyarız: \(g(t - t_0) = s\left(\frac{t - t_0}{3}\right) = s\left(\frac{t}{3} - \frac{t_0}{3}\right)\).</li>
      </ul>
      \[ s\left(\frac{t}{3} - t_0\right) \neq s\left(\frac{t}{3} - \frac{t_0}{3}\right) \quad (t_0 \neq 0 \text{ için}) \implies \textbf{nicht zeitinvariant} \]
      <p><strong>Sonuç f):</strong> <span class="badge warn">Linear, NICHT zeitinvariant</span></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Girişi \(t_0 = 1\,\text{s}\) geciktirip 3 kat yavaşlatan cihaza verirsen çıkış \(3\,\text{s}\) gecikerek başlar (çünkü \(\frac{t}{3} - 1 = 0 \implies t = 3\)), oysa \(g(t - 1)\) yalnızca \(1\,\text{s}\) gecikir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 — Şık g): g(t) = s(t − 2) + s(t + 2) (Simetrik Öteleme Toplamı)">
      <p><strong>Doğrusallık:</strong> İki sabit ötelemenin toplamı sabit katsayılarla ve toplama ile uyumludur:</p>
      \[ \begin{aligned} \operatorname{Tr}\left\{\sum_{i} a_i s_i(t)\right\} &= \sum_{i} a_i s_i(t - 2) + \sum_{i} a_i s_i(t + 2) \\ &= \sum_{i} a_i \bigl[s_i(t - 2) + s_i(t + 2)\bigr] = \sum_{i} a_i g_i(t) \implies \textbf{linear} \end{aligned} \]
      <p><strong>Zamanla Değişmezlik:</strong> \(s_1(t) = s(t - t_0)\) için:</p>
      <ul>
        <li><strong>Yol 1:</strong> \(\operatorname{Tr}\{s_1(t)\} = s_1(t - 2) + s_1(t + 2) = s((t - 2) - t_0) + s((t + 2) - t_0) = s(t - t_0 - 2) + s(t - t_0 + 2)\).</li>
        <li><strong>Yol 2:</strong> \(g(t - t_0) = s((t - t_0) - 2) + s((t - t_0) + 2) = s(t - t_0 - 2) + s(t - t_0 + 2)\).</li>
      </ul>
      <p>İkisi birebir aynıdır \(\implies\) <strong>zeitinvariant</strong>!</p>
      <p><strong>Sonuç g):</strong> <span class="badge success">LTI (Linear &amp; Zeitinvariant)</span> (Not: \(s(t+2)\) geleceğe baktığı için kausal değildir, ama LTI'dır!)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sabit zaman ötelemeleri (\(t \pm 2\)) zamanla değişmezliği ASLA bozmaz; yalnızca zamanı çarpan/ters çeviren (\(s(-t)\), \(s(t/3)\)) işlemler zamanla değişmezliği bozar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 8 — Şık h): g(t) = ∫_{-∞}^{t} s(τ) dτ (İntegralleyici)">
      <p><strong>Doğrusallık:</strong> İntegral doğrusal bir operatördür:</p>
      \[ \operatorname{Tr}\left\{\sum_{i} a_i s_i(t)\right\} = \int_{-\infty}^{t} \sum_{i} a_i s_i(\tau)\,d\tau = \sum_{i} a_i \int_{-\infty}^{t} s_i(\tau)\,d\tau = \sum_{i} a_i g_i(t) \implies \textbf{linear} \]
      <p><strong>Zamanla Değişmezlik (Değişken Değiştirme ile Kesin Kanıt!):</strong> Ötelenmiş giriş \(s(t - t_0)\) sisteme girince:</p>
      \[ \operatorname{Tr}\{s(t - t_0)\} = \int_{-\infty}^{t} s(\tau - t_0)\,d\tau \]
      <p>Şimdi \(u = \tau - t_0\) değişken değiştirmesi yapalım:</p>
      <ul>
        <li>Diferansiyel: \(\frac{du}{d\tau} = 1 \implies d\tau = du\).</li>
        <li>Alt sınır: \(\tau \to -\infty \implies u = \tau - t_0 \to -\infty\).</li>
        <li>Üst sınır: \(\tau = t \implies u = t - t_0\).</li>
      </ul>
      \[ \operatorname{Tr}\{s(t - t_0)\} = \int_{-\infty}^{t - t_0} s(u)\,du = g(t - t_0) \implies \textbf{zeitinvariant} \]
      <p><strong>Sonuç h):</strong> <span class="badge success">LTI (Linear &amp; Zeitinvariant)</span></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kukla değişken \(u = \tau - t_0\) dönüşümüyle üst sınırın tam \(t - t_0\) olduğunu gösterip \(g(t - t_0)\)'a eşitliğini eksiksiz kanıtladık.</div>
    </div>
  </div>

  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr><th>Şık</th><th>Sistem Kuralı \(g(t)\)</th><th>Linear (Doğrusal)?</th><th>Zeitinvariant (Zamanla Değişmez)?</th><th>LTI mi?</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>a)</strong></td><td>\(\frac{d}{dt}s(t)\)</td><td>✅ Evet</td><td>✅ Evet</td><td><strong>✅ LTI</strong></td></tr>
        <tr><td><strong>b)</strong></td><td>\(s(-t)\)</td><td>✅ Evet</td><td>❌ Hayır</td><td>❌ Hayır</td></tr>
        <tr><td><strong>c)</strong></td><td>\(1 + s(t)\)</td><td>❌ Hayır (ofset!)</td><td>✅ Evet</td><td>❌ Hayır</td></tr>
        <tr><td><strong>d)</strong></td><td>\(s(t)\cdot m(t)\)</td><td>✅ Evet</td><td>❌ Hayır</td><td>❌ Hayır</td></tr>
        <tr><td><strong>e)</strong></td><td>\(s^2(t)\)</td><td>❌ Hayır (kare!)</td><td>✅ Evet</td><td>❌ Hayır</td></tr>
        <tr><td><strong>f)</strong></td><td>\(s(t/3)\)</td><td>✅ Evet</td><td>❌ Hayır (ölçek!)</td><td>❌ Hayır</td></tr>
        <tr><td><strong>g)</strong></td><td>\(s(t-2)+s(t+2)\)</td><td>✅ Evet</td><td>✅ Evet</td><td><strong>✅ LTI</strong></td></tr>
        <tr><td><strong>h)</strong></td><td>\(\int_{-\infty}^{t} s(\tau)\,d\tau\)</td><td>✅ Evet</td><td>✅ Evet</td><td><strong>✅ LTI</strong></td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.7 ==================== -->
<div class="aufgabe-card" id="a1-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.7 — LTI Süperpozisyon ile Çıkış Çizimi &amp; \(s(t/2)\) Özel Sinyal Tuzağı (a – c)</div>
    <span class="page-ref">Aufgabe S. 2 (PDF s. 8) • Lösung S. 39 (PDF s. 45)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Ein LTI-System antwortet auf ein Signal \(s(t)\) mit \(g(t)\). Skizzieren Sie die Antwort des LTI-Systems auf folgende Eingangssignale:</em> a) \(s(t) - s(t - 2)\), b) \(s(t) + 2s(t + 1)\), c) \(s\left(\frac{t}{2}\right)\).</p>
    <p><strong>🇹🇷 Türkçe:</strong> Bir LTI sistem aşağıda verilen \(s(t)\) giriş sinyaline \(g(t)\) çıkış sinyali ile yanıt veriyor. Bu sistemin a) \(s(t) - s(t - 2)\), b) \(s(t) + 2s(t + 1)\) ve c) \(s\left(\frac{t}{2}\right)\) girişlerine vereceği çıkış sinyallerini çiziniz.</p>
    <div class="diagram-box">
      <svg viewBox="0 0 640 135" width="640" height="135" role="img" aria-label="Aufgabe 1.7 LTI giriş s(t) ve çıkış g(t)">
        <defs>
          <marker id="u1-7p-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
            <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
          </marker>
        </defs>
        <!-- s(t): rect on [0, 1] height 1 -->
        <line x1="30" y1="100" x2="210" y2="100" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-7p-ax)" />
        <line x1="70" y1="115" x2="70" y2="18" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-7p-ax)" />
        <polyline points="40,100 70,100 70,45 125,45 125,100 195,100" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
        <text x="82" y="30" font-size="13" font-weight="800" fill="var(--rwth-blue)">s(t)</text>
        <text x="62" y="49" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">1</text>
        <text x="125" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">1</text>
        <line x1="180" y1="96" x2="180" y2="104" stroke="var(--text)" stroke-width="1.2" />
        <text x="180" y="116" text-anchor="middle" font-size="11" fill="var(--text)">2</text>
        <text x="206" y="116" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">t</text>

        <!-- LTI Block -->
        <circle cx="242" cy="70" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8" />
        <line x1="246" y1="70" x2="280" y2="70" stroke="var(--text)" stroke-width="1.8" />
        <rect x="280" y="50" width="76" height="40" rx="7" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
        <text x="318" y="75" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">LTI</text>
        <line x1="356" y1="70" x2="390" y2="70" stroke="var(--text)" stroke-width="1.8" />
        <circle cx="394" cy="70" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8" />

        <!-- g(t): triangle on [0, 2] peak 1 at t=1 -->
        <line x1="420" y1="100" x2="610" y2="100" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-7p-ax)" />
        <line x1="460" y1="115" x2="460" y2="18" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-7p-ax)" />
        <polyline points="430,100 460,100 515,45 570,100 598,100" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
        <text x="472" y="30" font-size="13" font-weight="800" fill="var(--accent-cyan)">g(t)</text>
        <text x="452" y="49" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">1</text>
        <line x1="515" y1="96" x2="515" y2="104" stroke="var(--text)" stroke-width="1.2" />
        <text x="515" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">1</text>
        <text x="570" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">2</text>
        <text x="606" y="116" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">t</text>
      </svg>
    </div>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — Lego Parçaları Gibi Üst Üste Ekle!</div>
    <p>Sistemin içini (devresini veya \(h(t)\)'sini) bilmesen bile, bu sistemin \([0, 1]\) dikdörtgenini \([0, 2]\) üçgenine dönüştürdüğünü biliyorsun! Öyleyse yeni giriş sinyalini, elindeki \(s(t)\) dikdörtgenlerinin <strong>kaydırılmış ve ölçeklenmiş toplamı</strong> şeklinde yazabildiğin anda, çıkışı da \(g(t)\) üçgenlerinin aynı şekilde kaydırılmış ve ölçeklenmiş toplamı olarak anında bulursun!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.7 (a – c)</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1: Temel Çıkış g(t)'nin Parçalı Denklemini Yaz">
      <p>Grafikten \(g(t)\) üçgeninin her aralıktaki doğru denklemini açıkça çıkaralım (bölgeleri toplarken sıfır hata yapmamızı sağlar!):</p>
      \[ g(t) = \begin{cases} t & \text{eğer } 0 \le t \le 1 \\ 2 - t & \text{eğer } 1 < t \le 2 \\ 0 & \text{aksi hâlde} \end{cases} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Özellikle b) ve c) şıklarında üst üste binen üçgenlerin hangi aralıkta düz plato, hangi aralıkta tek kırılmamış doğru oluşturduğunu tam doğrulukla hesaplamak için \(g(t)\)'nin analitik ifadesini yazdık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık a): s(t) − s(t − 2) ⇒ g(t) − g(t − 2)">
      <p>Doğrusallık ve zamanla değişmezlik gereği:</p>
      \[ s(t) - s(t - 2) \implies y_a(t) = g(t) - g(t - 2) \]
      <ul>
        <li>\(g(t)\) yalnızca \([0,\; 2]\) aralığında pozitiftir (tepe \(t=1\)'de \(+1\)).</li>
        <li>\(-g(t - 2)\) ise \(2\) birim sağa kaydırılmış ve eksi ile çarpılmış olduğundan \([2,\; 4]\) aralığında negatiftir (çukur \(t=3\)'te \(-1\)).</li>
        <li>İki üçgen <strong>hiç üst üste binmez</strong> (sadece \(t=2\) noktasında \(0\)'da ucu ucuna temas ederler)!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Öteleme miktarı \(2\), \(g(t)\)'nin toplam taban genişliği olan \(2\)'ye eşit olduğundan üst üste binme olmaz; sonuç arka arkaya bir pozitif, bir negatif üçgendir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık b): s(t) + 2s(t + 1) ⇒ g(t) + 2g(t + 1) (Neden t=1'de Kırılma Yok?)">
      <p>LTI özelliği gereği çıkış \(y_b(t) = g(t) + 2 g(t + 1)\)'dir. İki terimi her aralıkta satır satır toplayalım! \(2 g(t + 1)\) sola \(1\) birim kaymıştır (\([-1,\; 1]\) üzerinde) ve yüksekliği \(2\)'dir:</p>
      \[ 2 g(t + 1) = \begin{cases} 2(t + 1) = 2t + 2 & \text{eğer } -1 \le t \le 0 \\ 2(2 - (t + 1)) = 2(1 - t) = 2 - 2t & \text{eğer } 0 < t \le 1 \\ 0 & \text{aksi hâlde} \end{cases} \]
      <p>Şimdi \(g(t)\) ile \(2 g(t + 1)\)'i bölge bölge toplayalım:</p>
      <ul>
        <li><strong>\(-1 \le t \le 0\):</strong> \(y_b(t) = 0 + (2t + 2) = 2t + 2\) (\(t=-1\)'de \(0\)'dan \(t=0\)'da \(+2\)'ye yükselir).</li>
        <li><strong>\(0 < t \le 1\):</strong> \(y_b(t) = t + (2 - 2t) = 2 - t\) (\(t=0\)'da \(+2\)'den \(t=1\)'de \(+1\)'e eğimi \(-1\) olarak iner!).</li>
        <li><strong>\(1 < t \le 2\):</strong> \(y_b(t) = (2 - t) + 0 = 2 - t\) (\(t=1\)'de \(+1\)'den \(t=2\)'de \(0\)'a <strong>AYNI \(-1\) eğimle</strong> iner!).</li>
      </ul>
      <p>MÜTHİŞ SONUÇ: \([0, 1]\) ve \([1, 2]\) aralıklarında denklem birebir aynı \(2 - t\) çıktığı için \(t = 1\)'de hiçbir kırılma oluşmaz! Çıkış, tabanı \([-1,\; 2]\) ve tepesi \((0,\; 2)\) olan asimetrik bir üçgendir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Grafikte \(t=1\) noktasının neden kırılmadan dümdüz geçtiğini (eğimin her iki yanda da \(-1\) çıkmasını) açık cebirsel toplamla gösterdik!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık c): s(t/2) → YALNIZCA BU ÖZEL SİNYAL İÇİN s(t/2) = s(t) + s(t − 1)!">
      <p><strong>Önce uyarı:</strong> \(s(t/2)\) bir zaman genişletmesidir. LTI sistemler zaman genişletmesine karşı değişmez OLMADIĞINDAN çıkış kesinlikle \(g(t/2)\) DEĞİLDİR!</p>
      <p>Ancak elimizdeki \(s(t)\) çok özel bir dikdörtgen darbedir (\([0, 1]\) üzerinde yükseklik \(1\)). \(s(t/2)\)'nin aktif olduğu aralığı bulalım:</p>
      \[ 0 \le \frac{t}{2} \le 1 \iff 0 \le t \le 2 \]
      <p>\([0, 2]\) aralığında yüksekliği \(1\) olan bu geniş dikdörtgen, <strong>yalnızca bu özel dikdörtgen sinyal için</strong> yan yana iki adet \(s(t)\) darbesinin toplamı olarak parçalanabilir:</p>
      \[ s\left(\frac{t}{2}\right) \stackrel{\text{özel sinyal!}}{=} s(t) + s(t - 1) \]
      <p>Artık LTI (doğrusallık + zamanla değişmezlik) kuralını güvenle uygulayabiliriz:</p>
      \[ y_c(t) = g(t) + g(t - 1) \]
      <p>Her aralıkta toplayalım (\(g(t-1)\) yalnızca \([1, 3]\) üzerinde aktiftir):</p>
      <ul>
        <li><strong>\(0 \le t \le 1\):</strong> \(y_c(t) = t + 0 = t\) (\(0\)'dan \(1\)'e yükselir).</li>
        <li><strong>\(1 < t \le 2\):</strong> \(y_c(t) = (2 - t) + (t - 1) = 1\) (<strong>düz plato!</strong> \(t\)'ler birbirini götürür!).</li>
        <li><strong>\(2 < t \le 3\):</strong> \(y_c(t) = 0 + \bigl(2 - (t - 1)\bigr) = 3 - t\) (\(1\)'den \(0\)'a iner).</li>
      </ul>
      <p>Sonuç: Tabanı \([0,\; 3]\), üst düz platosu \([1,\; 2]\) üzerinde yükseklik \(1\) olan bir <strong>yamuk (Trapez)</strong>!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ölçeklenmiş girişi önce yalnızca kaydırma ve toplama cinsinden parçalayarak LTI teoremini geçerli hâle getirdik; iki komşu üçgenin orta \([1, 2]\) bölgesinde birbirini tamamlayıp sabit \(1\) platosu oluşturduğunu gösterdik.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 185" width="700" height="185" role="img" aria-label="Aufgabe 1.7 a, b, c çıkış grafikleri">
      <defs>
        <marker id="u1-7s-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
          <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
        </marker>
      </defs>
      <!-- (a) g(t) - g(t-2): [0, 4], scale 36px per unit, x0=42, y0=105, amp=45 -->
      <text x="118" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) g(t) − g(t − 2)</text>
      <line x1="20" y1="105" x2="215" y2="105" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-7s-ax)" />
      <line x1="42" y1="168" x2="42" y2="32" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-7s-ax)" />
      <polyline points="25,105 42,105 78,60 114,105 150,150 186,105 205,105" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <text x="35" y="64" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
      <text x="35" y="154" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">−1</text>
      <text x="78" y="120" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="114" y="120" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="150" y="98" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="186" y="120" text-anchor="middle" font-size="10" fill="var(--text)">4</text>
      <text x="210" y="120" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

      <!-- (b) g(t) + 2g(t+1): [-1, 2], peak (0,2), scale 46px per unit, x0=310, y0=145, amp 1=45px -->
      <text x="348" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">b) g(t) + 2g(t + 1)</text>
      <line x1="240" y1="145" x2="445" y2="145" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-7s-ax)" />
      <line x1="310" y1="168" x2="310" y2="32" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-7s-ax)" />
      <polyline points="248,145 264,145 310,55 356,100 402,145 432,145" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
      <text x="303" y="59" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">2</text>
      <text x="264" y="160" text-anchor="middle" font-size="10" fill="var(--text)">−1</text>
      <text x="356" y="160" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="402" y="160" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="440" y="160" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

      <!-- (c) g(t) + g(t-1): [0, 3], trapezoid height 1, scale 48px per unit, x0=505, y0=145, amp 1=65px -->
      <text x="580" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">c) g(t) + g(t − 1) (Yamuk)</text>
      <line x1="472" y1="145" x2="682" y2="145" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-7s-ax)" />
      <line x1="505" y1="168" x2="505" y2="32" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-7s-ax)" />
      <!-- Dashed component triangles -->
      <polyline points="505,145 553,80 601,145" fill="none" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4,3" />
      <polyline points="553,145 601,80 649,145" fill="none" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4,3" />
      <!-- Solid trapezoid sum -->
      <polyline points="480,145 505,145 553,80 601,80 649,145 670,145" fill="none" stroke="var(--accent-green)" stroke-width="2.8" />
      <text x="498" y="84" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
      <text x="553" y="160" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="601" y="160" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="649" y="160" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="678" y="160" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>
    </svg>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (Aufgabe 1.7c Büyük Sınav Tuzağı!):</strong> Lösung S. 39'daki kırmızı ünlem uyarısını ASLA unutma: <em>"nur für dieses spezielle Signal!"</em> (<strong>Yalnızca bu özel sinyal için!</strong>) Genel bir \(s(t)\) sinyali (örneğin bir üçgen veya sinüs) için \(s(t/2) \neq s(t) + s(t-1)\) ve bir LTI sistemde \(s(t/2) \not\to g(t/2)\)! Eğer yanlışlıkla \(g(t/2)\) çizseydin \([0, 4]\) üzerinde bir üçgen elde ederdin — oysa doğru cevap \([0, 3]\) üzerinde düz tepeli bir yamuktur!
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Alan Kontrolü)</div>
    <p>Giriş \(s(t)\)'nin alanı \(A_s = 1\), çıkış \(g(t)\)'nin alanı \(A_g = \frac{1}{2}\cdot 2\cdot 1 = 1\) olduğuna göre sistemin darbe yanıtı alanı \(A_h = 1\)'dir. Her şıkta çıkış alanı giriş alanına eşit olmalı: a) \(A_{\text{giriş}} = 1 - 1 = 0\), \(A_{\text{çıkış}} = 1 - 1 = 0\) ✓; b) \(A_{\text{giriş}} = 1 + 2 = 3\), \(A_{\text{çıkış}} = \frac{1}{2}\cdot 3\cdot 2 = 3\) ✓; c) \(A_{\text{giriş}} = 2\), \(A_{\text{çıkış}} = \frac{3 + 1}{2}\cdot 1 = 2\) ✓!</p>
  </div>
</div>

<!-- ==================== PRATİK SORUSU 3 (ST 3) ==================== -->
<div class="practice-card" id="p1-3">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma (Soru Tipi 3 — LTI Testi &amp; Özel Ölçekleme Süperpozisyonu)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p><strong>Bölüm A:</strong> Aşağıdaki iki sistemin doğrusal (linear) ve zamanla değişmez (zeitinvariant) olup olmadığını kanıtlayınız:</p>
  <ul>
    <li>(i) \(g(t) = t \cdot s(t - 1)\)</li>
    <li>(ii) \(g(t) = 3 s(t) - 2 s(t + 4) + 5\)</li>
  </ul>
  <p><strong>Bölüm B:</strong> Aufgabe 1.7'deki aynı LTI sistemi (\(s(t) = \operatorname{rect}(t - \frac{1}{2}) \longrightarrow g(t) = \Lambda(t - 1)\)) için, girişe \(x(t) = 2\,s\left(\frac{t}{3}\right)\) verildiğinde çıkış \(y(t)\)'nin şeklini, aktif zaman aralığını ve tepe/plato yüksekliğini bulunuz!</p>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">💡 İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Bölüm A(i)'de baştaki \(t\) çarpanını \(m(t) = t\) gibi düşün! Bölüm A(ii)'de önce sıfır-giriş testini (\(s(t) = 0\)) dene.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>Bölüm B'de \(s(t/3)\) hangi aralıkta \(1\)'dir? Onu yan yana kaç adet \(s(t)\) dikdörtgeninin toplamı olarak yazabilirsin? Ardından LTI süperpozisyonu uygula!</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: A(i) linear ama zeitinvariant değil; A(ii) linear değil ama zeitinvariant; B şıkkında \(y(t)\), \([0,\; 4]\) üzerinde tabanı olan, \([1,\; 3]\) aralığında yüksekliği \(2\) sabit düz tepeli bir yamuktur!</p>
  </div>
  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A(i): \(g(t) = t \cdot s(t - 1)\)</strong></p>
      <ul>
        <li><strong>Doğrusallık:</strong> \(\operatorname{Tr}\{\sum_i a_i s_i(t)\} = t \sum_i a_i s_i(t - 1) = \sum_i a_i [t s_i(t - 1)] = \sum_i a_i g_i(t) \implies\) <strong>Linear!</strong></li>
        <li><strong>Zamanla Değişmezlik:</strong> \(\operatorname{Tr}\{s(t - t_0)\} = t \cdot s(t - t_0 - 1)\), buna karşılık \(g(t - t_0) = (t - t_0) \cdot s(t - t_0 - 1)\). Baştaki \(t \neq t - t_0\) olduğundan <strong>NICHT zeitinvariant!</strong></li>
      </ul>
      <p><strong>Bölüm A(ii): \(g(t) = 3 s(t) - 2 s(t + 4) + 5\)</strong></p>
      <ul>
        <li><strong>Doğrusallık:</strong> Sıfır giriş \(s(t) = 0\) verirsek \(g(t) = 0 - 0 + 5 = 5 \neq 0 \implies\) <strong>NICHT linear!</strong></li>
        <li><strong>Zamanla Değişmezlik:</strong> \(\operatorname{Tr}\{s(t - t_0)\} = 3 s(t - t_0) - 2 s(t - t_0 + 4) + 5 = g(t - t_0) \implies\) <strong>Zeitinvariant!</strong></li>
      </ul>
      <p><strong>Bölüm B: \(x(t) = 2\,s\left(\frac{t}{3}\right)\)</strong></p>
      <p>\(s(t/3)\) yalnızca \(0 \le \frac{t}{3} \le 1 \iff 0 \le t \le 3\) aralığında \(1\)'dir. Yalnızca bu özel dikdörtgen darbe için bunu üç komşu kopyaya ayırabiliriz:</p>
      \[ s\left(\frac{t}{3}\right) = s(t) + s(t - 1) + s(t - 2) \implies x(t) = 2\bigl[s(t) + s(t - 1) + s(t - 2)\bigr] \]
      <p>LTI özelliği ile çıkış:</p>
      \[ y(t) = 2\bigl[g(t) + g(t - 1) + g(t - 2)\bigr] \]
      <ul>
        <li>\(0 \le t \le 1\): \(y(t) = 2(t) = 2t\) (\(0\)'dan \(2\)'ye yükselir).</li>
        <li>\(1 < t \le 2\): \(y(t) = 2\bigl[(2 - t) + (t - 1) + 0\bigr] = 2(1) = 2\).</li>
        <li>\(2 < t \le 3\): \(y(t) = 2\bigl[0 + (3 - t) + (t - 2)\bigr] = 2(1) = 2\).</li>
        <li>\(3 < t \le 4\): \(y(t) = 2(4 - t)\) (\(2\)'den \(0\)'a iner).</li>
      </ul>
      <div class="plaus-box">
        <div class="plaus-title">✅ Plausibilitätsprüfung</div>
        <p>Giriş alanı \(A_x = 2 \cdot 3 = 6\); çıkış yamuğunun alanı \(A_y = \frac{\text{alt taban } 4 + \text{üst taban } 2}{2} \cdot \text{yükseklik } 2 = 6 = A_x \cdot A_h\) ✓! Süreklilik tüm kırılma noktalarında (\(t = 0, 1, 2, 3, 4\)) tam sağlanıyor ✓!</p>
      </div>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 4: FALTUNG (KONVOLÜSYON), ÇARPMA TUZAĞI, TÜREV/ALAN, DİF/İNT
     ========================================================================= -->
<div class="rezept-box" id="st-1-4">
  <div class="rezept-title">🧭 Soru Tipi 4 (Aufgabe 1.5, 1.6, 1.8, 1.9 &amp; 1.10): Faltung (Konvolüsyon) Hesabı, Faltung Cebiri, Alan Teoremi, Diferansiyelleyici &amp; İntegralleyici — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> İki sinyal arasında yıldız sembolü (\(\ast\)) yani <span class="de-term" data-tr="Konvolüsyon — iki sinyalin birini aynalayıp kaydırarak üst üste binen alanını hesaplayan LTI temel işlemi.">Faltung</span> sorulur, parantez değiştirme tuzağı test edilir (1.6), konvolüsyonun türev/alan özellikleri ispatlanır (1.8–1.9) veya bir sinyalin <span class="de-term" data-tr="Diferansiyelleyici — giriş sinyalinin zamana göre türevini alan sistem (h(t) = δ'(t)).">Differentiator</span> ve <span class="de-term" data-tr="İntegralleyici — giriş sinyalinin −∞'dan t'ye integralini alan sistem (h(t) = ε(t)).">Integrator</span> çıkışı çizdirilir (1.10).</p>
  <ol>
    <li><strong>Konvolüsyon İntegrali Tanımı (Sıfırdan):</strong>
      \[ g(t) = s_1(t) \ast s_2(t) = \int_{-\infty}^{\infty} s_1(\tau)\,s_2(t - \tau)\,d\tau = \int_{-\infty}^{\infty} s_1(t - \tau)\,s_2(\tau)\,d\tau \]
    </li>
    <li><strong>4 Adımda Sıfır Hata Konvolüsyon Tarifi:</strong>
      <ul>
        <li><em>Adım A (Değişkeni \(\tau\) yap):</em> Daha karmaşık olanı sabit tut (\(s_1(\tau)\)), daha kolay kaydırılanı seç (\(s_2(t - \tau)\)).</li>
        <li><em>Adım B (Aktif Aralıkları Kesiştir):</em> \(\varepsilon(\tau) = 1 \iff \tau \ge 0\); \(\varepsilon(t - \tau) = 1 \iff \tau \le t\); \(\operatorname{rect}(t - \tau) = 1 \iff t - \frac{1}{2} \le \tau \le t + \frac{1}{2}\). Bu aralıkların kesişimi integralin gerçek alt ve üst sınırlarını belirler!</li>
        <li><em>Adım C (Durum Ayrımı Yap):</em> Kesişimin boş olduğu, kısmen örtüştüğü ve tamamen örtüştüğü \(t\) aralıklarını ayrı ayrı integralle.</li>
        <li><em>Adım D (Süreklilik &amp; Alan Kontrolü):</em> Sınır noktalarında sol ve sağ limitler birbirine eşit mi? Sonucun alanı \(A_1 \cdot A_2\)'ye eşit mi? (Aufgabe 1.9!)</li>
      </ul>
    </li>
    <li><strong>Faltung Cebiri &amp; Temel Dirac Kuralları:</strong>
      <ul>
        <li><strong>Değişme (Kommutativgesetz):</strong> \(s \ast h = h \ast s\)</li>
        <li><strong>Birleşme (Assoziativgesetz):</strong> \((s_1 \ast s_2) \ast s_3 = s_1 \ast (s_2 \ast s_3)\)</li>
        <li><strong>Dağılma (Distributivgesetz):</strong> \(s \ast (h_1 + h_2) = s \ast h_1 + s \ast h_2\)</li>
        <li><strong>Etkisiz Eleman &amp; Kaydırma:</strong> \(s(t) \ast \delta(t) = s(t)\), \(s(t) \ast \delta(t - t_0) = s(t - t_0)\)</li>
        <li><strong>Türev &amp; İntegral Operatörü:</strong> \(s'(t) = s(t) \ast \delta'(t)\), \(\int_{-\infty}^{t} s(\tau)\,d\tau = s(t) \ast \varepsilon(t)\)</li>
        <li><strong>YASAK KURAL (Aufgabe 1.6!):</strong> Çarpma ile konvolüsyon arasında birleşme YOKTUR: \(s_1 \ast (s_2 \cdot s_3) \neq (s_1 \ast s_2) \cdot s_3\)!</li>
      </ul>
    </li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Özellik</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\ast\)</td><td>Faltungsoperator</td><td>Konvolüsyon operatörü</td><td>İki sinyali birleştirir</td></tr>
        <tr><td>\(\Lambda(t)\)</td><td>Dreieckfunktion</td><td>Birim üçgen fonksiyonu: \(|t| \le 1\) için \(1 - |t|\)</td><td>\(\operatorname{rect}(t) \ast \operatorname{rect}(t)\)</td></tr>
        <tr><td>\(\delta(t)\)</td><td>Dirac-Impuls (Deltafunktion)</td><td>Birim dürtü (Dirac darbesi): alanı \(1\), \(t=0\)'da yoğun</td><td>\(\int_{-\infty}^{\infty} \delta(t)\,dt = 1\)</td></tr>
        <tr><td>\(\delta'(t)\)</td><td>Dirac-Dublett (Ableitung von \(\delta\))</td><td>Dirac dürtüsünün türevi (diferansiyelleyici darbe yanıtı)</td><td>\(s(t) \ast \delta'(t) = \frac{d}{dt}s(t)\)</td></tr>
        <tr><td>\(A_s,\; A_g\)</td><td>Signalfläche</td><td>Sinyal eğrisi altında kalan toplam işaretli alan</td><td>\(A_s = \int_{-\infty}^{\infty} s(t)\,dt\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.5 ==================== -->
<div class="aufgabe-card" id="a1-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.5 — Üç Klasik Konvolüsyon Hesabı &amp; Grafikleri (a – c)</div>
    <span class="page-ref">Aufgabe S. 2 (PDF s. 8) • Lösung S. 38 (PDF s. 44)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Berechnen und skizzieren Sie:</em> a) \(g(t) = \varepsilon(t) \ast \operatorname{rect}(t)\), b) \(g(t) = \operatorname{rect}(t) \ast \operatorname{rect}(t)\), c) \(g(t) = \bigl[\varepsilon(t)\,e^{-t}\bigr] \ast \bigl[\varepsilon(t)\,e^{-t}\bigr]\).</p>
    <p><strong>🇹🇷 Türkçe:</strong> Aşağıdaki üç konvolüsyon çarpımını tüm \(t \in \mathbb{R}\) için analitik olarak hesaplayınız ve grafiklerini çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — Kaydırılan Pencerenin Altındaki Alan!</div>
    <p>Konvolüsyonun gizemli hiçbir tarafı yoktur: \(\tau\) ekseninde sabit duran birinci grafiğin üzerinden, aynalanmış ikinci grafiği \(t\) konumu boyunca soldan sağa sürükler ve <strong>her \(t\) anında çakışan kısmın çarpım alanını</strong> kaydedersin! İki dikdörtgeni birbirinin içinden geçirirsen örtüşen alan önce doğrusal artar, tam üst üste gelince maksimuma ulaşır, sonra doğrusal azalır — işte bu yüzden iki dikdörtgenin konvolüsyonu bir <strong>üçgen (\(\Lambda(t)\))</strong> oluşturur!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.5 (a – c)</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): g(t) = ε(t) ∗ rect(t)">
      <p>Konvolüsyon tanımını yazalım:</p>
      \[ g(t) = \varepsilon(t) \ast \operatorname{rect}(t) = \int_{-\infty}^{\infty} \varepsilon(\tau)\,\operatorname{rect}(t - \tau)\,d\tau \]
      <p>İki çarpanın \(1\) olduğu \(\tau\) aralıklarını bulalım:</p>
      <ul>
        <li>\(\varepsilon(\tau) = 1 \iff \tau \ge 0\), yani aralık \([0,\; \infty)\).</li>
        <li>\(\operatorname{rect}(t - \tau) = 1 \iff -\frac{1}{2} \le t - \tau \le \frac{1}{2}\). Önce \(t\) çıkaralım: \(-t - \frac{1}{2} \le -\tau \le -t + \frac{1}{2}\). Şimdi \(-1\) ile çarpınca eşitsizlik yön değiştirir: \(t - \frac{1}{2} \le \tau \le t + \frac{1}{2}\).</li>
      </ul>
      <p>Şimdi \([0,\; \infty)\) ile \(\left[t - \frac{1}{2},\; t + \frac{1}{2}\right]\) aralıklarının kesişimine göre 3 durumu inceleyelim:</p>
      <ul>
        <li><strong>Durum 1 (\(t + \frac{1}{2} < 0 \iff t < -\frac{1}{2}\)):</strong> Dikdörtgenin sağ ucu bile \(0\)'ın solunda kalır \(\implies\) kesişim boş \(\implies g(t) = 0\).</li>
        <li><strong>Durum 2 (\(-\frac{1}{2} \le t \le \frac{1}{2}\)):</strong> Sol uç \(t - \frac{1}{2} \le 0\), sağ uç \(t + \frac{1}{2} \ge 0\). Kesişim \(\left[0,\; t + \frac{1}{2}\right]\) olur:
          \[ g(t) = \int_{0}^{t + \frac{1}{2}} 1 \cdot 1\,d\tau = \bigl[\tau\bigr]_{0}^{t + \frac{1}{2}} = \left(t + \frac{1}{2}\right) - 0 = t + \frac{1}{2} \]
        </li>
        <li><strong>Durum 3 (\(t - \frac{1}{2} > 0 \iff t > \frac{1}{2}\)):</strong> Dikdörtgen tamamen \([0, \infty)\) içindedir. Kesişim \(\left[t - \frac{1}{2},\; t + \frac{1}{2}\right]\):
          \[ g(t) = \int_{t - \frac{1}{2}}^{t + \frac{1}{2}} 1\,d\tau = \left(t + \frac{1}{2}\right) - \left(t - \frac{1}{2}\right) = 1 \]
        </li>
      </ul>
      <p>Parçalı ve kapalı gösterim (Lösung S. 38):</p>
      \[ \boxed{g(t) = \begin{cases} 0 & \text{eğer } t < -\frac{1}{2} \\ t + \frac{1}{2} & \text{eğer } -\frac{1}{2} \le t \le \frac{1}{2} \\ 1 & \text{eğer } t > \frac{1}{2} \end{cases} = \left(t + \frac{1}{2}\right)\operatorname{rect}(t) + \varepsilon\left(t - \frac{1}{2}\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aslında \(\varepsilon(t) \ast \operatorname{rect}(t)\), \(\operatorname{rect}(t)\)'nin \(-\infty\)'dan \(t\)'ye integralidir! \(-1/2\)'den \(+1/2\)'ye doğru giderken biriken alan doğrusal artar, \(+1/2\)'den sonra artık yeni alan eklenmediği için \(1\)'de sabit kalır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık b): g(t) = rect(t) ∗ rect(t) = Λ(t)">
      <p>Konvolüsyon integralini yazalım:</p>
      \[ g(t) = \int_{-\infty}^{\infty} \operatorname{rect}(\tau)\,\operatorname{rect}(t - \tau)\,d\tau \]
      <p>Aktif aralıklar: sabit dikdörtgen \(\tau \in \left[-\frac{1}{2},\; \frac{1}{2}\right]\) ve kayan dikdörtgen \(\tau \in \left[t - \frac{1}{2},\; t + \frac{1}{2}\right]\). Şimdi tüm kesişim durumlarını yazalım:</p>
      <ul>
        <li><strong>Durum 1 (\(t + \frac{1}{2} < -\frac{1}{2} \iff t < -1\)):</strong> Kayan pencere solda kalır, örtüşme yok \(\implies g(t) = 0\).</li>
        <li><strong>Durum 2 (\(-1 \le t \le 0\)):</strong> Kayan pencere soldan girer; kesişim alt sınırı \(-\frac{1}{2}\), üst sınırı \(t + \frac{1}{2}\):
          \[ g(t) = \int_{-\frac{1}{2}}^{t + \frac{1}{2}} 1\,d\tau = \left(t + \frac{1}{2}\right) - \left(-\frac{1}{2}\right) = t + 1 \]
        </li>
        <li><strong>Durum 3 (\(0 < t \le 1\)):</strong> Kayan pencere sağdan çıkar; kesişim alt sınırı \(t - \frac{1}{2}\), üst sınırı \(+\frac{1}{2}\):
          \[ g(t) = \int_{t - \frac{1}{2}}^{\frac{1}{2}} 1\,d\tau = \frac{1}{2} - \left(t - \frac{1}{2}\right) = 1 - t \]
        </li>
        <li><strong>Durum 4 (\(t - \frac{1}{2} > \frac{1}{2} \iff t > 1\)):</strong> Kayan pencere tamamen sağa geçer, örtüşme yok \(\implies g(t) = 0\).</li>
      </ul>
      <p>\(-1 \le t \le 0\) iken \(|t| = -t \implies 1 - |t| = 1 + t\), ve \(0 \le t \le 1\) iken \(|t| = t \implies 1 - |t| = 1 - t\) olduğu için tek formülde birleşir:</p>
      \[ \boxed{g(t) = \begin{cases} 1 - |t| & \text{eğer } |t| \le 1 \\ 0 & \text{aksi hâlde} \end{cases} = \Lambda(t)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki birim dikdörtgenin konvolüsyonunun birim üçgen \(\Lambda(t)\) verdiğini sıfırdan kanıtladık; bu sonuç tüm ET3 dersi (ve Fourier dönüşümü) boyunca en temel yapı taşlarından biridir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık c): g(t) = [ε(t) e^{−t}] ∗ [ε(t) e^{−t}]">
      <p>Tanımı eksiksiz yazalım:</p>
      \[ g(t) = \int_{-\infty}^{\infty} \varepsilon(\tau)\,e^{-\tau} \cdot \varepsilon(t - \tau)\,e^{-(t - \tau)}\,d\tau \]
      <p>Önce iki basamağın aynı anda \(1\) olduğu bölgeyi bulalım:</p>
      <ul>
        <li>\(\varepsilon(\tau) = 1 \iff \tau \ge 0\).</li>
        <li>\(\varepsilon(t - \tau) = 1 \iff t - \tau \ge 0 \iff \tau \le t\).</li>
      </ul>
      <p>Bu iki koşulun aynı anda sağlanması için \(0 \le \tau \le t\) olmalıdır:</p>
      <ul>
        <li><strong>Durum 1 (\(t < 0\)):</strong> Hem \(\tau \ge 0\) hem \(\tau \le t < 0\) mümkün değildir! İntegrand her yerde \(0\) olduğundan \(g(t) = 0\).</li>
        <li><strong>Durum 2 (\(t \ge 0\)):</strong> Sınırlar \(0\)'dan \(t\)'ye kadar olur. Şimdi üstel çarpımı açalım (\(e^A \cdot e^B = e^{A+B}\)):
          \[ e^{-\tau} \cdot e^{-(t - \tau)} = e^{-\tau - t + \tau} = e^{-t} \]
          MÜTHİŞ SADELEŞME: \(\tau\) değişkeni üsten tamamen kayboldu! İntegral değişkeni \(\tau\) olduğu için \(e^{-t}\) integralin dışına sabit çarpan olarak çıkar:
          \[ g(t) = \int_{0}^{t} e^{-t}\,d\tau = e^{-t} \int_{0}^{t} 1\,d\tau = e^{-t} \cdot \bigl[\tau\bigr]_{0}^{t} = e^{-t} \cdot (t - 0) = t\,e^{-t} \]
        </li>
      </ul>
      <p>İki durumu \(\varepsilon(t)\) ile birleştirelim:</p>
      \[ \boxed{g(t) = t \cdot e^{-t} \cdot \varepsilon(t)} \]
      <p><strong>Tepe noktası (ekstremum) hesabı:</strong> \(t > 0\) için çarpım kuralıyla türev alıp sıfıra eşitleyelim:</p>
      \[ \frac{d}{dt}\bigl(t\,e^{-t}\bigr) = 1\cdot e^{-t} + t\cdot(-e^{-t}) = (1 - t)\,e^{-t} \stackrel{!}{=} 0 \implies t = 1 \implies g_{\max} = g(1) = 1 \cdot e^{-1} = \frac{1}{e} \approx 0{,}368 \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstlerdeki \(-\tau\) ve \(+\tau\)'nun birbirini götürerek \(e^{-t}\)'yi \(\tau\)'dan bağımsız sabit hâline getirmesi sayesinde integral yalnızca \(\int_0^t 1\,d\tau = t\) oldu. Tepe noktasını \((1,\; 1/e)\) türevle bularak grafiği kesinleştirdik!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 185" width="700" height="185" role="img" aria-label="Aufgabe 1.5 a, b, c konvolüsyon sonuç grafikleri">
      <defs>
        <marker id="u1-5-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
          <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
        </marker>
      </defs>
      <!-- (a) eps * rect: ramp from -0.5 to 0.5, plateau 1 -->
      <text x="115" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) ε(t) ∗ rect(t)</text>
      <line x1="25" y1="150" x2="210" y2="150" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-5-ax)" />
      <line x1="115" y1="168" x2="115" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-5-ax)" />
      <polyline points="32,150 75,150 155,66 198,66" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <line x1="155" y1="66" x2="155" y2="150" stroke="var(--border)" stroke-dasharray="4,3" />
      <line x1="115" y1="66" x2="155" y2="66" stroke="var(--border)" stroke-dasharray="4,3" />
      <text x="108" y="70" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
      <text x="75" y="166" text-anchor="middle" font-size="10" fill="var(--text)">−1/2</text>
      <text x="155" y="166" text-anchor="middle" font-size="10" fill="var(--text)">1/2</text>
      <text x="206" y="166" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

      <!-- (b) rect * rect = Lambda(t) -->
      <text x="350" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">b) rect(t) ∗ rect(t) = Λ(t)</text>
      <line x1="255" y1="150" x2="445" y2="150" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-5-ax)" />
      <line x1="350" y1="168" x2="350" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-5-ax)" />
      <polyline points="262,150 295,150 350,66 405,150 435,150" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
      <text x="342" y="66" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
      <text x="295" y="166" text-anchor="middle" font-size="10.5" fill="var(--text)">−1</text>
      <text x="405" y="166" text-anchor="middle" font-size="10.5" fill="var(--text)">1</text>
      <text x="441" y="166" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>

      <!-- (c) t e^-t eps(t), with e^-t and t reference lines -->
      <text x="580" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">c) g(t) = t · e⁻ᵗ · ε(t)</text>
      <line x1="485" y1="150" x2="680" y2="150" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-5-ax)" />
      <line x1="515" y1="168" x2="515" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-5-ax)" />
      <!-- Reference t (green dashed) & e^-t (amber dashed) -->
      <line x1="515" y1="150" x2="547" y2="55" stroke="var(--accent-green)" stroke-width="1.3" stroke-dasharray="4,3" />
      <polyline points="515,55 531,92.4 547,115.0 563,128.8 579,137.1 611,145.3 643,148.3" fill="none" stroke="var(--accent-amber)" stroke-width="1.4" stroke-dasharray="4,3" />
      <!-- Main curve t e^-t eps(t) -->
      <polyline points="490,150 515,150 523,131.5 531,121.2 539,116.4 547,115.0 563,118.2 579,124.3 595,130.5 611,135.8 643,143.0 662,145.8" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <circle cx="547" cy="115" r="3.5" fill="var(--accent-red)" />
      <line x1="515" y1="115" x2="547" y2="115" stroke="var(--border)" stroke-dasharray="3,3" />
      <line x1="547" y1="115" x2="547" y2="150" stroke="var(--border)" stroke-dasharray="3,3" />
      <text x="508" y="59" text-anchor="end" font-size="10.5" fill="var(--text)">1</text>
      <text x="508" y="119" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-red)">1/e</text>
      <text x="547" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">1</text>
      <text x="676" y="166" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t</text>
    </svg>
    <div class="diagram-caption">Şekil 1.5: (a) Basamak-dikdörtgen konvolüsyonu, (b) üçgen fonksiyonu \(\Lambda(t)\), (c) \(t e^{-t}\varepsilon(t)\) (kesikli yeşil: \(t\), kesikli sarı: \(e^{-t}\), kırmızı tepe: \((1,\; 1/e)\)).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Süreklilik &amp; Alan Kontrolü)</div>
    <p><strong>a)</strong> \(t = -1/2\)'de \(0 = -1/2 + 1/2\) ✓; \(t = +1/2\)'de \(1/2 + 1/2 = 1\) ✓. <strong>b)</strong> İki dikdörtgenin alanı \(1 \cdot 1 = 1\), üçgen \(\Lambda(t)\)'nin alanı \(\frac{1}{2}\cdot 2 \cdot 1 = 1\) ✓. <strong>c)</strong> \(\int_0^{\infty} e^{-t}\,dt = 1\) olduğundan sonucun alanı \(1 \cdot 1 = 1\) olmalıdır; kısmi integrasyonla \(\int_0^{\infty} t e^{-t}\,dt = 1\) ✓!</p>
  </div>
</div>

<!-- ==================== AUFGABE 1.6 ==================== -->
<div class="aufgabe-card" id="a1-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.6 — Çarpma ve Konvolüsyonun Yer Değiştiremezliği (Parantez Tuzağı!)</div>
    <span class="page-ref">Aufgabe S. 2 (PDF s. 8) • Lösung S. 39 (PDF s. 45)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Berechnen Sie \(\varepsilon(t) \ast \bigl[e^t \cdot \varepsilon(t)\bigr]\) und \(\bigl[\varepsilon(t) \ast e^t\bigr] \cdot \varepsilon(t)\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(\varepsilon(t) \ast \bigl[e^t \cdot \varepsilon(t)\bigr]\) ve \(\bigl[\varepsilon(t) \ast e^t\bigr] \cdot \varepsilon(t)\) ifadelerini ayrı ayrı hesaplayınız ve iki sonucu karşılaştırınız.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — "Önce Kes Sonra Topla" vs "Önce Topla Sonra Kes"!</div>
    <p>\(\varepsilon(t)\) ile konvolüsyon almak, \(-\infty\)'dan \(t\)'ye kadar <strong>alan biriktirmek</strong> demektir! Birinci ifadede \(e^t\)'yi <em>önce</em> \(t < 0\) tarafında sıfıra kesiyoruz (\(\cdot \varepsilon(t)\)), sonra alanını biriktiriyoruz — dolayısıyla sadece \([0, t]\) arası birikir! İkinci ifadede ise \(e^t\)'nin <em>tüm geçmişteki</em> \((-\infty,\; 0]\) alanını da (\(= 1\)) biriktirip en son \(t < 0\) tarafını kesiyoruz! Bu yüzden iki sonuç tam \(1\) kadar farklı çıkar!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.6</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1: Birinci İfade — ε(t) ∗ [eᵗ · ε(t)]">
      <p>Konvolüsyon tanımını yazalım (basamağı kaydıralım, \(e^{\tau}\varepsilon(\tau)\) sabit kalsın):</p>
      \[ g_1(t) = \varepsilon(t) \ast \bigl[e^t \cdot \varepsilon(t)\bigr] = \int_{-\infty}^{\infty} \varepsilon(t - \tau) \cdot e^{\tau} \cdot \varepsilon(\tau)\,d\tau \]
      <p>İki basamağın aynı anda \(1\) olması için \(\tau \ge 0\) VE \(t - \tau \ge 0 \iff \tau \le t\) gerekir.</p>
      <ul>
        <li><strong>\(t < 0\):</strong> \(0 \le \tau \le t\) aralığı boştur \(\implies g_1(t) = 0\).</li>
        <li><strong>\(t \ge 0\):</strong> Sınırlar \(0\)'dan \(t\)'ye olur:
          \[ g_1(t) = \int_{0}^{t} e^{\tau}\,d\tau = \bigl[e^{\tau}\bigr]_{0}^{t} = e^t - e^0 = e^t - 1 \]
        </li>
      </ul>
      <p>Birleştirirsek:</p>
      \[ \boxed{\varepsilon(t) \ast \bigl[e^t \cdot \varepsilon(t)\bigr] = \varepsilon(t) \cdot \bigl[e^t - 1\bigr]} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İçerideki \(\varepsilon(\tau)\) integrali \(\tau = 0\)'dan başlattığı için alt sınırdan \(-e^0 = -1\) terimi geldi!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: İkinci İfade — [ε(t) ∗ eᵗ] · ε(t)">
      <p>Önce parantez içindeki konvolüsyonu (\(\varepsilon(t) \ast e^t\)) tüm \(t \in \mathbb{R}\) için hesaplayalım! Burada yalnızca \(\varepsilon(t - \tau) = 1 \iff \tau \le t\) kısıtı vardır; alt sınır \(-\infty\)'da kalır!</p>
      \[ \varepsilon(t) \ast e^t = \int_{-\infty}^{\infty} \varepsilon(t - \tau)\,e^{\tau}\,d\tau = \int_{-\infty}^{t} e^{\tau}\,d\tau = \bigl[e^{\tau}\bigr]_{-\infty}^{t} = e^t - \lim_{\tau \to -\infty} e^{\tau} = e^t - 0 = e^t \]
      <p>Şimdi parantez dışındaki \(\cdot\,\varepsilon(t)\) çarpımını uygulayalım:</p>
      \[ \boxed{\bigl[\varepsilon(t) \ast e^t\bigr] \cdot \varepsilon(t) = \varepsilon(t) \cdot e^t} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\lim_{\tau \to -\infty} e^{\tau} = 0\) olduğu için alt sınırdan \(0\) geldi (yani \(-1\) yok!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Karşılaştırma &amp; Temel Kural">
      \[ \varepsilon(t)\cdot\bigl[e^t - 1\bigr] \;\neq\; \varepsilon(t)\cdot e^t \]
      <p><strong>Sonuç:</strong> <span class="de-term" data-tr="Çarpma ve konvolüsyon yer değiştirilemez / parantezleri kaydırılamaz.">Multiplikation und Faltung sind nicht vertauschbar!</span></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki ifade arasındaki fark \(t \ge 0\) için tam \(1\)'dir (\(e^t\) fonksiyonunun \((-\infty, 0]\) aralığındaki alanı \(\int_{-\infty}^0 e^\tau d\tau = 1\)).</div>
    </div>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (Sınav Tuzağı):</strong> Sınavda \(h(t) = e^{-at}\varepsilon(t)\) gibi kausal bir ifadeyi başka bir sinyalle konvolüsyona sokarken ASLA \(\varepsilon(t)\)'yi "dışarı atıp en son çarpayım" deme! \(\varepsilon(t)\)'yi dışarı çekersen integralin alt sınırı \(0\) yerine \(-\infty\) olur ve sonuç tamamen yanlış (hatta \(e^{-at}\) için \(\infty\)'a ıraksak!) çıkar!
  </div>
</div>

<!-- ==================== AUFGABE 1.8 ==================== -->
<div class="aufgabe-card" id="a1-8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.8 — Konvolüsyonun Türev Kuralı İspatı</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 39 (PDF s. 45)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Zeigen Sie, dass gilt: \(\left[\frac{d}{dt} s(t)\right] \ast h(t) = \left[\frac{d}{dt} h(t)\right] \ast s(t)\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> \(\left[\frac{d}{dt} s(t)\right] \ast h(t) = \left[\frac{d}{dt} h(t)\right] \ast s(t)\) eşitliğinin geçerli olduğunu kanıtlayınız.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — Türev İstediğin Çarpana Kaydırılabilir!</div>
    <p>Bir LTI sistemde türev alma işleminin kendisi de bir LTI sistemdir ve darbe yanıtı \(\delta'(t)\)'dir! Yani "önce \(s\)'nin türevini al, sonra \(h\)'den geçir" demek, seri bağlı iki LTI sistem (\(\delta'\) ve \(h\)) demektir. LTI sistemlerin sırası değiştirilebildiği için, türev bloğunu \(s\)'nin önünden alıp \(h\)'nin önüne koyabilirsin!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım İspat — 1.8</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1 (Yöntem 1 — Lösung S. 39: Faltungsalgebra &amp; δ'(t))">
      <p>Önce sıfırdan temel kural: Dirac darbesinin türevi \(\delta'(t)\) ile konvolüsyon, herhangi bir sinyalin türevini verir: \(\frac{d}{dt} s(t) = \delta'(t) \ast s(t)\). Şimdi konvolüsyon cebirinin <span class="de-term" data-tr="Değişme özelliği: a ∗ b = b ∗ a.">Kommutativgesetz</span> ve <span class="de-term" data-tr="Birleşme özelliği: (a ∗ b) ∗ c = a ∗ (b ∗ c).">Assoziativgesetz</span> kurallarını satır satır uygulayalım:</p>
      \[ \begin{aligned} \left[\frac{d}{dt} s(t)\right] \ast h(t) &= \bigl[\delta'(t) \ast s(t)\bigr] \ast h(t) && \text{(türev tanımı)} \\ &= \bigl[s(t) \ast \delta'(t)\bigr] \ast h(t) && \text{(Kommutativgesetz)} \\ &= s(t) \ast \bigl[\delta'(t) \ast h(t)\bigr] && \text{(Assoziativgesetz)} \\ &= s(t) \ast \left[\frac{d}{dt} h(t)\right] && \text{(türev tanımı)} \\ &= \left[\frac{d}{dt} h(t)\right] \ast s(t) && \text{(Kommutativgesetz)} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Türevi \(\delta'(t)\) ile bir konvolüsyon faktörü olarak yazınca, ispat sadece 3 satırlık değişme ve birleşme cebirine indirgendi! (Üstelik bu aynı zamanda \(\frac{d}{dt}[s(t) \ast h(t)]\) ifadesine de eşittir!)</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (Yöntem 2 — İntegral Üzerinden Sağlama)">
      <p>\(\delta'(t)\) soyut geldiyse doğrudan konvolüsyon integralinin \(t\)'ye göre türevini alarak da aynı sonucu görebiliriz! İntegral değişkeni \(\tau\) iken \(t\) yalnızca ikinci çarpanda geçer:</p>
      \[ \frac{d}{dt}\bigl(s(t) \ast h(t)\bigr) = \frac{d}{dt}\int_{-\infty}^{\infty} s(\tau)\,h(t - \tau)\,d\tau = \int_{-\infty}^{\infty} s(\tau)\,\frac{\partial}{\partial t} h(t - \tau)\,d\tau = \int_{-\infty}^{\infty} s(\tau)\,h'(t - \tau)\,d\tau = s(t) \ast h'(t) \]
      <p>Konvolüsyon değişmeli olduğundan (\(s \ast h = h \ast s\)), aynı işlemi \(h(\tau)\,s(t - \tau)\) biçiminde yaparsak:</p>
      \[ \frac{d}{dt}\bigl(h(t) \ast s(t)\bigr) = \int_{-\infty}^{\infty} h(\tau)\,s'(t - \tau)\,d\tau = h(t) \ast s'(t) = s'(t) \ast h(t) \]
      <p>Her iki sağ taraf da aynı \(\frac{d}{dt}(s \ast h)\) ifadesine eşit olduğuna göre \(s'(t) \ast h(t) = h'(t) \ast s(t)\) kesin olarak ispatlanmıştır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki farklı yoldan (cebirsel ve analitik) aynı eşitliği kanıtlayarak hem Aufgabe 1.8'in sınav çözümünü hem de arkasındaki integral mekanizmasını tam kavradık.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Aufgabe 1.5a ile Hızlı Test!)</div>
    <p>\(s(t) = \varepsilon(t)\) ve \(h(t) = \operatorname{rect}(t)\) alalım. Sol taraf: \(\varepsilon'(t) \ast \operatorname{rect}(t) = \delta(t) \ast \operatorname{rect}(t) = \operatorname{rect}(t)\). Sağ taraf: \(\operatorname{rect}'(t) \ast \varepsilon(t) = [\delta(t+\frac{1}{2}) - \delta(t-\frac{1}{2})] \ast \varepsilon(t) = \varepsilon(t+\frac{1}{2}) - \varepsilon(t-\frac{1}{2}) = \operatorname{rect}(t)\)! İki taraf birebir eşit ✓!</p>
  </div>
</div>

<!-- ==================== AUFGABE 1.9 ==================== -->
<div class="aufgabe-card" id="a1-9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.9 — Konvolüsyonun Alan Teoremi (Flächensatz: \(A_{s \ast g} = A_s \cdot A_g\))</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 39 (PDF s. 45)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Zwei beliebige Signale \(s(t)\) mit der Fläche \(A_s\) und \(g(t)\) mit der Fläche \(A_g\) werden gefaltet. Zeigen Sie, dass das Faltungsprodukt die Fläche \(A_s \cdot A_g\) hat.</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Alanı \(A_s\) olan keyfi bir \(s(t)\) sinyali ile alanı \(A_g\) olan keyfi bir \(g(t)\) sinyali konvolüsyona sokuluyor. Konvolüsyon çarpımının toplam alanının \(A_s \cdot A_g\) olduğunu kanıtlayınız.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — Sınavda En Güçlü Hata Yakalama Aracı!</div>
    <p>Bu teorem sana her konvolüsyon sorusunda 5 saniyelik bir "hata dedektörü" verir! İki sinyalin alanlarını çarp: eğer hesapladığın konvolüsyon sonucunun eğri altındaki alanı \(A_s \cdot A_g\) çıkmıyorsa, ara adımlarda mutlaka bir katsayı veya sınır hatası yapmışsın demektir!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel İspat — 1.9</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1: Konvolüsyon Çarpımının Alanını Çift İntegral Olarak Yaz">
      <p>Verilen alan tanımları: \(A_s = \int_{-\infty}^{\infty} s(\tau)\,d\tau\) ve \(A_g = \int_{-\infty}^{\infty} g(u)\,du\). Konvolüsyon sonucu \(y(t) = (s \ast g)(t) = \int_{-\infty}^{\infty} s(\tau)\,g(t - \tau)\,d\tau\) sinyalinin toplam alanı:</p>
      \[ A = \int_{-\infty}^{\infty} (s \ast g)(t)\,dt = \int_{-\infty}^{\infty} \left[\int_{-\infty}^{\infty} s(\tau)\,g(t - \tau)\,d\tau\right] dt \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Önce kanıtlamak istediğimiz \(A\) büyüklüğünü çift integral biçiminde açıkça yazdık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: İntegral Sırasını Değiştir (Fubini) ve s(τ)'yu Dışarı Al">
      <p>İntegrasyon sırasını (\(dt\) ile \(d\tau\)) değiştirelim. İç integral artık \(t\)'ye göre olduğundan \(s(\tau)\) iç integrale göre sabit bir çarpan gibi davranır ve iç integralin dışına çıkar:</p>
      \[ A = \int_{-\infty}^{\infty} s(\tau) \left[\int_{-\infty}^{\infty} g(t - \tau)\,dt\right] d\tau \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Amacımız \(t\)'ye bağlı olan \(g(t - \tau)\) parçasını tek başına entegre ederek \(\tau\)'dan bağımsız sabit bir sayıya dönüştürmektir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: İç İntegralde Değişken Değiştir (u = t − τ)">
      <p>İç integralde \(\tau\) sabitken \(u = t - \tau\) dönüşümü yapalım:</p>
      <ul>
        <li>Diferansiyel: \(\frac{du}{dt} = 1 \implies dt = du\).</li>
        <li>Sınırlar: \(t \to -\infty \implies u \to -\infty\) ve \(t \to +\infty \implies u \to +\infty\) (bir sinyali sağa/sola kaydırmak tüm eksendeki toplam alanını değiştirmez!).</li>
      </ul>
      \[ \int_{-\infty}^{\infty} g(t - \tau)\,dt = \int_{-\infty}^{\infty} g(u)\,du = A_g \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\tau\) değişkeni iç integralden tamamen yok oldu ve sabit \(A_g\) sayısı elde edildi.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Sabit A_g'yi Dışarı Çıkar ve İspatı Bitir">
      <p>Sabit \(A_g\)'yi dış integralin önüne alalım:</p>
      \[ A = \int_{-\infty}^{\infty} s(\tau) \cdot \underbrace{\left[\int_{-\infty}^{\infty} g(t - \tau)\,dt\right]}_{= A_g}\,d\tau = A_g \int_{-\infty}^{\infty} s(\tau)\,d\tau = A_g \cdot A_s = \boxed{A_s \cdot A_g} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kalan dış integral tam olarak \(s\)'nin alanı \(A_s\)'dir; böylece \(A = A_s \cdot A_g\) kanıtlanmış olur!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Birim Kontrolü)</div>
    <p>Eğer \([s] = \text{V}\), \([g] = \text{s}^{-1}\) (bir darbe yanıtı \(h(t)\) gibi) ve \([dt] = \text{s}\) ise: \([A_s] = \text{V}\cdot\text{s}\), \([A_g] = \text{s}^{-1}\cdot\text{s} = 1\). Çarpım birimi \([A_s \cdot A_g] = \text{V}\cdot\text{s}\), ki bu da çıkış voltajının zamana göre integralinin birimine tam eşittir ✓!</p>
  </div>
</div>

<!-- ==================== AUFGABE 1.10 ==================== -->
<div class="aufgabe-card" id="a1-10">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.10 — Dikdörtgen ve Üçgen Sinyallerin Diferansiyelleyici &amp; İntegralleyici Yanıtları (a – b)</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 39 (PDF s. 45)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Skizzieren Sie die Antwort eines Differentiators und eines Integrators auf die folgenden Signale:</em> a) Dikdörtgen \(s_1(t)\) (\(t \in [0, T]\) üzerinde yükseklik \(a\)), b) Üçgen \(s_2(t)\) (\(t \in [0, 2T]\) üzerinde, \(t=T\)'de tepe yüksekliği \(a\)).</p>
    <p><strong>🇹🇷 Türkçe:</strong> Aşağıda verilen \(s_1(t)\) ve \(s_2(t)\) sinyalleri bir diferansiyelleyiciden (\(s'(t)\)) ve bir integralleyiciden (\(s(t) \ast \varepsilon(t) = \int_{-\infty}^t s(\tau)\,d\tau\)) geçirildiğinde elde edilen çıkış sinyallerini hesaplayıp çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — Sıçrama = Dirac Dürtüsü, Sabit = Rampa, Rampa = Parabol!</div>
    <p>Bu üç altın basamak kuralını zihnine kazı:
      <strong>Türev alırken:</strong> Dikey sıçrama \(\Delta y\) varsa, o noktada ağırlığı \(\Delta y\) olan bir Dirac oku \(\Delta y \cdot \delta(t - t_0)\) doğar; eğimli bir doğru varsa türevi o doğrunun sabit eğimidir!<br />
      <strong>İntegral alırken:</strong> Sabit bir yükseklik entegre edilince düz bir rampa (doğru) olur; doğrusal artan/azalan bir üçgen entegre edilince <strong>parabol</strong> (ikinci dereceden eğri) olur ve sinyal bittiği anda integral o zamana dek biriken <strong>toplam alana</strong> sabitlenir!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.10 (a – b)</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1 — Şık a) s₁(t) için Diferansiyelleyici: s'₁(t)">
      <p>Önce \(s_1(t)\)'yi basamak fonksiyonları cinsinden yazalım: \(t = 0\)'da \(+a\) yukarı sıçrar, \(t = T\)'de \(-a\) aşağı sıçrar:</p>
      \[ s_1(t) = a\,\varepsilon(t) - a\,\varepsilon(t - T) \]
      <p>Temel kural: \(\frac{d}{dt}\varepsilon(t - t_0) = \delta(t - t_0)\). İki terimin de türevini alalım:</p>
      \[ \boxed{s'_1(t) = a\,\delta(t) - a\,\delta(t - T)} \]
      <ul>
        <li>\(t = 0\)'da yukarı doğru ağırlığı \((a)\) olan bir Dirac oku!</li>
        <li>\(t = T\)'de aşağı doğru ağırlığı \((-a)\) olan bir Dirac oku!</li>
        <li>Diğer tüm \(t\) anlarında fonksiyon sabit olduğu için eğimi \(0\)'dır.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikdörtgen sinyalde iki adet süreksiz sıçrama vardır; her sıçrama kendi yüksekliği ve işareti kadar bir Dirac darbesi üretir. (Ağırlık grafikte parantez içinde \((a)\) ve \((-a)\) olarak yazılır çünkü Dirac okunun boyu değil <strong>alanı/ağırlığı</strong> \(a\)'dır!)</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık a) s₁(t) için İntegralleyici: s₁(t) ∗ ε(t)">
      <p>İntegralleyici çıkışı \(y_1(t) = s_1(t) \ast \varepsilon(t) = \int_{-\infty}^{t} s_1(\tau)\,d\tau\) üç bölgede hesaplanır:</p>
      <ul>
        <li><strong>\(t < 0\):</strong> \(s_1(\tau) = 0 \implies y_1(t) = 0\).</li>
        <li><strong>\(0 \le t \le T\):</strong> \(\int_{0}^{t} a\,d\tau = a\cdot t\) (\(t=0\)'da \(0\)'dan \(t=T\)'de \(a\cdot T\)'ye doğrusal yükselir).</li>
        <li><strong>\(t > T\):</strong> \(T\)'den sonra \(s_1(\tau) = 0\) olduğu için yeni alan eklenmez: \(y_1(t) = \int_{0}^{T} a\,d\tau = a \cdot T\) (sabit plato!).</li>
      </ul>
      <div class="diagram-box">
        <svg viewBox="0 0 700 175" width="700" height="175" role="img" aria-label="Aufgabe 1.10a s1(t), diferansiyelleyici ve integralleyici grafikleri">
          <defs>
            <marker id="u1-10a-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
              <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
            </marker>
            <marker id="u1-10a-dir" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--rwth-blue)" />
            </marker>
          </defs>
          <!-- Panel 1: s1(t) -->
          <text x="110" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Giriş: s₁(t)</text>
          <line x1="25" y1="135" x2="205" y2="135" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10a-ax)" />
          <line x1="65" y1="152" x2="65" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10a-ax)" />
          <polyline points="32,135 65,135 65,65 145,65 145,135 190,135" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
          <text x="58" y="69" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">a</text>
          <text x="145" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">T</text>
          <text x="200" y="151" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>

          <!-- Panel 2: s'1(t) -->
          <text x="348" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Differentiator: s′₁(t)</text>
          <line x1="255" y1="100" x2="440" y2="100" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10a-ax)" />
          <line x1="295" y1="155" x2="295" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10a-ax)" />
          <!-- Dirac at t=0 up -->
          <line x1="295" y1="100" x2="295" y2="48" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#u1-10a-dir)" />
          <text x="285" y="62" text-anchor="end" font-size="11" font-weight="800" fill="var(--rwth-blue)">(a)</text>
          <!-- Dirac at t=T down -->
          <line x1="375" y1="100" x2="375" y2="152" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#u1-10a-dir)" />
          <text x="366" y="146" text-anchor="end" font-size="11" font-weight="800" fill="var(--rwth-blue)">(−a)</text>
          <text x="375" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">T</text>
          <text x="436" y="116" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>

          <!-- Panel 3: s1(t) * eps(t) -->
          <text x="582" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">Integrator: s₁(t) ∗ ε(t)</text>
          <line x1="485" y1="135" x2="675" y2="135" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10a-ax)" />
          <line x1="525" y1="152" x2="525" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10a-ax)" />
          <polyline points="492,135 525,135 605,65 660,65" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
          <line x1="525" y1="65" x2="605" y2="65" stroke="var(--border)" stroke-dasharray="4,3" />
          <line x1="605" y1="65" x2="605" y2="135" stroke="var(--border)" stroke-dasharray="4,3" />
          <text x="519" y="69" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">a·T</text>
          <text x="605" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">T</text>
          <text x="670" y="151" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>
        </svg>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikdörtgenin toplam alanı \(a \cdot T\) olduğundan integralleyici çıkışı tam \(a \cdot T\) seviyesinde sabitlenir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık b) s₂(t) için Diferansiyelleyici: s'₂(t)">
      <p>Üçgen sinyal \(s_2(t)\)'nin parçalı denklemini yazalım:</p>
      \[ s_2(t) = \begin{cases} \frac{a}{T}\,t & \text{eğer } 0 \le t \le T \\ a\left(2 - \frac{t}{T}\right) = 2a - \frac{a}{T}\,t & \text{eğer } T < t \le 2T \\ 0 & \text{aksi hâlde} \end{cases} \]
      <p>Her parçanın türevini alalım! Dikkat: \(s_2(t)\) tüm \(t \in \mathbb{R}\)'de <strong>sürekli</strong> (dikey kopma yok!) olduğu için <strong>hiçbir Dirac darbesi oluşmaz</strong>!</p>
      \[ \boxed{s'_2(t) = \begin{cases} +\frac{a}{T} & \text{eğer } 0 < t < T \\ -\frac{a}{T} & \text{eğer } T < t < 2T \\ 0 & \text{aksi hâlde} \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üçgenin sol kolunun sabit eğimi \(+\frac{a}{T}\), sağ kolunun sabit eğimi \(-\frac{a}{T}\) olduğundan diferansiyelleyici çıkışı biri pozitif diğeri negatif ardışık iki dikdörtgen darbe verir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık b) s₂(t) için İntegralleyici: s₂(t) ∗ ε(t) (İki Parabol Yay!)">
      <p>\(y_2(t) = \int_{-\infty}^{t} s_2(\tau)\,d\tau\) integralini 4 bölgede tek tek hesaplayalım:</p>
      <ul>
        <li><strong>\(t < 0\):</strong> \(y_2(t) = 0\).</li>
        <li><strong>\(0 \le t \le T\):</strong>
          \[ y_2(t) = \int_{0}^{t} \frac{a}{T}\,\tau\,d\tau = \frac{a}{T}\left[\frac{\tau^2}{2}\right]_{0}^{t} = \frac{a}{2T}\,t^2 \]
          (Yukarı bakan parabol! \(t = 0\)'da değer \(0\), eğim \(0\); \(t = T\)'de değer \(y_2(T) = \frac{a}{2T} T^2 = \frac{aT}{2}\), eğim \(+a\).)
        </li>
        <li><strong>\(T < t \le 2T\):</strong> Önce \([0, T]\) arasındaki birikmiş alan \(\frac{aT}{2}\)'yi alıp üzerine \([T, t]\) alanını ekleyelim:
          \[ \begin{aligned} y_2(t) &= \frac{aT}{2} + \int_{T}^{t} \left(2a - \frac{a}{T}\,\tau\right) d\tau \\ &= \frac{aT}{2} + \left[2a\tau - \frac{a}{2T}\,\tau^2\right]_{T}^{t} \\ &= \frac{aT}{2} + \left(2at - \frac{a}{2T}\,t^2\right) - \left(2aT - \frac{a}{2T}\,T^2\right) \\ &= \frac{aT}{2} + 2at - \frac{a}{2T}\,t^2 - \frac{3aT}{2} = 2at - \frac{a}{2T}\,t^2 - aT = aT - \frac{a}{2T}(2T - t)^2 \end{aligned} \]
          (Aşağı bakan parabol! \(t = T\)'de dönüm noktası \((T,\; \frac{aT}{2})\); \(t = 2T\)'de değer \(aT\), eğim \(0\)!)
        </li>
        <li><strong>\(t > 2T\):</strong> Üçgen bittiği için toplam alan sabit kalır: \(y_2(t) = aT\) (Üçgen alanı kontrolü: \(\frac{1}{2}\cdot \text{taban } (2T) \cdot \text{yükseklik } a = aT\) ✓!).</li>
      </ul>
      <div class="diagram-box">
        <svg viewBox="0 0 700 180" width="700" height="180" role="img" aria-label="Aufgabe 1.10b s2(t), diferansiyelleyici ve integralleyici grafikleri">
          <defs>
            <marker id="u1-10b-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
              <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
            </marker>
          </defs>
          <!-- Panel 1: s2(t) triangle [0, 2T], peak (T, a) -->
          <text x="110" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Giriş: s₂(t)</text>
          <line x1="25" y1="140" x2="205" y2="140" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10b-ax)" />
          <line x1="60" y1="158" x2="60" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10b-ax)" />
          <polyline points="32,140 60,140 110,60 160,140 192,140" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
          <line x1="60" y1="60" x2="110" y2="60" stroke="var(--border)" stroke-dasharray="4,3" />
          <text x="53" y="64" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">a</text>
          <text x="110" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">T</text>
          <text x="160" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">2T</text>
          <text x="200" y="156" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>

          <!-- Panel 2: s'2(t) bipolar rect -->
          <text x="348" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Differentiator: s′₂(t)</text>
          <line x1="255" y1="100" x2="440" y2="100" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10b-ax)" />
          <line x1="295" y1="162" x2="295" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10b-ax)" />
          <polyline points="265,100 295,100 295,58 345,58 345,142 395,142 395,100 426,100" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
          <text x="288" y="62" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">a/T</text>
          <text x="288" y="146" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">−a/T</text>
          <text x="353" y="92" text-anchor="start" font-size="10.5" font-weight="700" fill="var(--text)">T</text>
          <text x="395" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">2T</text>
          <text x="436" y="116" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>

          <!-- Panel 3: s2(t) * eps(t) S-curve -->
          <text x="582" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">Integrator: s₂(t) ∗ ε(t)</text>
          <line x1="485" y1="140" x2="680" y2="140" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10b-ax)" />
          <line x1="515" y1="158" x2="515" y2="30" stroke="var(--text)" stroke-width="1.4" marker-end="url(#u1-10b-ax)" />
          <polyline points="492,140 515,140 527.5,137.4 540,129.5 552.5,116.4 565,98.0 577.5,79.6 590,66.5 602.5,58.6 615,56.0 662,56.0" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
          <line x1="515" y1="98" x2="565" y2="98" stroke="var(--border)" stroke-dasharray="4,3" />
          <line x1="565" y1="98" x2="565" y2="140" stroke="var(--border)" stroke-dasharray="4,3" />
          <line x1="515" y1="56" x2="615" y2="56" stroke="var(--border)" stroke-dasharray="4,3" />
          <line x1="615" y1="56" x2="615" y2="140" stroke="var(--border)" stroke-dasharray="4,3" />
          <circle cx="565" cy="98" r="3" fill="var(--accent-amber)" />
          <text x="509" y="102" text-anchor="end" font-size="10" font-weight="700" fill="var(--text)">aT/2</text>
          <text x="509" y="60" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">aT</text>
          <text x="565" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">T</text>
          <text x="615" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">2T</text>
          <text x="676" y="156" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t</text>
        </svg>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> S-şekilli integral eğrisinin \(t=0\) ve \(t=2T\) noktalarında yatay teğetle (eğim \(= s_2 = 0\)), ortadaki \(t=T\) noktasında ise en dik eğimle (\(= a\)) geçtiğini açık parabol formülleriyle gösterdik!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung</div>
    <p>Her iki şıkta da integralleyici sonucunun türevini alınca giriş sinyaline dönmelisin: b)'de \(\frac{d}{dt}\left(\frac{a}{2T}t^2\right) = \frac{a}{T}t = s_2(t)\) (\(0 \le t \le T\)) ve \(\frac{d}{dt}\left(aT - \frac{a}{2T}(2T-t)^2\right) = \frac{a}{T}(2T-t) = s_2(t)\) (\(T \le t \le 2T\)) ✓!</p>
  </div>
</div>

<!-- ==================== PRATİK SORUSU 4 (ST 4) ==================== -->
<div class="practice-card" id="p1-4">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma (Soru Tipi 4 — Üstel × Dikdörtgen Konvolüsyonu &amp; Alan Teoremi Kontrolü)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Aşağıdaki iki sinyalin konvolüsyonunu tüm \(t \in \mathbb{R}\) için sıfır adım atlamadan hesaplayınız ve sonucunuzu <strong>Aufgabe 1.9 Alan Teoremi (Flächensatz)</strong> ile doğrulayınız:</p>
  \[ g(t) = \bigl[e^{-2t}\,\varepsilon(t)\bigr] \ast \operatorname{rect}\left(t - \frac{1}{2}\right) \]
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">💡 İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Konvolüsyonun değişme özelliğini kullan! \(\operatorname{rect}\left(\tau - \frac{1}{2}\right)\) yalnızca \(\tau \in [0,\; 1]\) aralığında \(1\)'dir — bunu sabit tut, üstel ifadeyi \(e^{-2(t-\tau)}\varepsilon(t-\tau)\) olarak kaydır!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>Aktif koşullar: \(0 \le \tau \le 1\) VE \(\tau \le t\). Buna göre üç bölge oluşur: (1) \(t < 0\), (2) \(0 \le t \le 1\) (sınırlar \(0 \to t\)), (3) \(t > 1\) (sınırlar \(0 \to 1\)).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(t = 1\) noktasında \(g(1) = \frac{1}{2}(1 - e^{-2})\) çıkmalı ve Alan Teoremi'ne göre \(A_g = A_1 \cdot A_2 = \frac{1}{2} \cdot 1 = \frac{1}{2}\) olmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Konvolüsyon İntegrali Kurulumu:</strong> \(\operatorname{rect}\left(\tau - \frac{1}{2}\right) = 1 \iff 0 \le \tau \le 1\). Değişme özelliğiyle:</p>
      \[ g(t) = \int_{-\infty}^{\infty} \operatorname{rect}\left(\tau - \frac{1}{2}\right) \cdot e^{-2(t - \tau)}\,\varepsilon(t - \tau)\,d\tau = \int_{0}^{1} e^{-2(t - \tau)}\,\varepsilon(t - \tau)\,d\tau \]
      <p>\(\varepsilon(t - \tau) = 1 \iff \tau \le t\) olduğundan 3 bölge:</p>
      <ul>
        <li><strong>Durum 1 (\(t < 0\)):</strong> \([0, 1]\) ile \((-\infty, t]\) kesişmez \(\implies g(t) = 0\).</li>
        <li><strong>Durum 2 (\(0 \le t \le 1\)):</strong> Kesişim \([0, t]\). \(e^{-2(t-\tau)} = e^{-2t}\cdot e^{2\tau}\) yazıp \(e^{-2t}\)'yi dışarı alalım:
          \[ g(t) = e^{-2t} \int_{0}^{t} e^{2\tau}\,d\tau = e^{-2t} \left[\frac{1}{2}\,e^{2\tau}\right]_{0}^{t} = \frac{1}{2}\,e^{-2t}\bigl(e^{2t} - 1\bigr) = \frac{1}{2}\bigl(1 - e^{-2t}\bigr) \]
        </li>
        <li><strong>Durum 3 (\(t > 1\)):</strong> Kesişim tüm \([0, 1]\) aralığıdır:
          \[ g(t) = e^{-2t} \int_{0}^{1} e^{2\tau}\,d\tau = e^{-2t} \left[\frac{1}{2}\,e^{2\tau}\right]_{0}^{1} = \frac{1}{2}\,e^{-2t}\bigl(e^{2} - 1\bigr) = \frac{1}{2}\bigl(1 - e^{-2}\bigr)\,e^{-2(t - 1)} \]
        </li>
      </ul>
      \[ \boxed{g(t) = \begin{cases} 0 & \text{eğer } t < 0 \\ \frac{1}{2}(1 - e^{-2t}) & \text{eğer } 0 \le t \le 1 \\ \frac{1}{2}(1 - e^{-2})\,e^{-2(t - 1)} & \text{eğer } t > 1 \end{cases}} \]
      <p><strong>2. Alan Teoremi (Aufgabe 1.9) Doğrulaması:</strong></p>
      <ul>
        <li>\(A_1 = \int_0^{\infty} e^{-2t}\,dt = \left[-\frac{1}{2}e^{-2t}\right]_0^{\infty} = \frac{1}{2}\), \(A_2 = \int_0^1 1\,dt = 1 \implies A_1 \cdot A_2 = \frac{1}{2}\).</li>
        <li>Bulduğumuz \(g(t)\)'nin alanı:
          \[ \int_{0}^{1} \frac{1}{2}(1 - e^{-2t})\,dt + \int_{1}^{\infty} \frac{1}{2}(1 - e^{-2})e^{-2(t-1)}\,dt = \frac{1}{2}\left[t + \frac{1}{2}e^{-2t}\right]_{0}^{1} + \frac{1}{2}(1 - e^{-2})\cdot\frac{1}{2} \]
          \[ = \left(\frac{1}{4} + \frac{1}{4}e^{-2}\right) + \left(\frac{1}{4} - \frac{1}{4}e^{-2}\right) = \frac{1}{2} = A_1 \cdot A_2 \quad \checkmark \]
        </li>
      </ul>
      <div class="plaus-box">
        <div class="plaus-title">✅ Plausibilitätsprüfung</div>
        <p>\(t=0\)'da süreklilik: \(0 = \frac{1}{2}(1-1)\) ✓; \(t=1\)'de süreklilik: \(\frac{1}{2}(1-e^{-2}) = \frac{1}{2}(1-e^{-2})\cdot e^0\) ✓; Alan Teoremi tam \(1/2 = 1/2\) ✓! (Ayrıca dikkat et: Bu sonuç tam olarak zaman sabiti \(T = 1/2\) olan bir RC-Tiefpass'ın 1 saniyelik darbe yanıtıdır — Aufgabe 1.13'e köprü!)</p>
      </div>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 5: TERS SİSTEM h(t), KAUSALITÄT & BIBO-STABILITÄT, RC YANITLARI
     ========================================================================= -->
<div class="rezept-box" id="st-1-5">
  <div class="rezept-title">🧭 Soru Tipi 5 (Aufgabe 1.11, 1.12 &amp; 1.13): Ters Sistem \(h(t)\), Kausalität &amp; BIBO-Stabilität, RC Basamak/Darbe Yanıtı — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Ya belirli bir \(s(t) \to g(t)\) çiftinden sistemin <span class="de-term" data-tr="Darbe yanıtı — sisteme t=0'da birim Dirac dürtüsü δ(t) verildiğinde çıkan yanıt h(t).">Impulsantwort</span> \(h(t)\)'sini bulman (1.11), ya verilen \(h(t)\)'nin <span class="de-term" data-tr="Nedensellik — sistemin gelecekteki girişlere önceden tepki vermemesi (h(t)=0, t<0).">Kausalität</span> ve <span class="de-term" data-tr="Genlik kararlılığı (BIBO) — her sınırlı girişe sınırlı çıkış üretme özelliği.">Amplitudenstabilität</span> (BIBO) özelliklerini kanıtlaman (1.12), ya da bir RC devresinin <span class="de-term" data-tr="Basamak yanıtı — sisteme birim basamak ε(t) verildiğinde çıkan yanıt h_ε(t).">Sprungantwort</span> \(h_\varepsilon(t)\)'si üzerinden darbe çıkışını çizmen (1.13) istenir.</p>
  <ol>
    <li><strong>Ters Sistem / \(h(t)\) Bulma (1.11):</strong> \(s(t) \ast h(t) = g(t)\) eşitliğinde önce \(s(t)\)'yi türevleyerek (\(\delta'(t)\)) dikdörtgen/basamak parçalarına indir; sonra kaydırma (\(\delta(t - t_k)\)) ve sonsuz teleskopik toplam (\(\sum_{n=0}^{\infty}\delta(t - n)\)) ile istenmeyen artıkları \(+\infty\)'a it!</li>
    <li><strong>Kausalität (Nedensellik) Kriteri (LTI):</strong>
      \[ \text{Sistem kausaldır} \iff h(t) = 0 \quad \forall\, t < 0 \]
    </li>
    <li><strong>Amplitudenstabilität / BIBO-Stabilität Kriteri (LTI):</strong> (<span class="de-term" data-tr="Bounded-Input Bounded-Output — Sınırlı giriş sinyaline karşı sınırlı çıkış sinyali üretme kararlılığı.">BIBO</span> = <em>Bounded-Input Bounded-Output</em>)
      \[ \text{Sistem BIBO-kararlıdır} \iff \int_{-\infty}^{\infty} |h(\tau)|\,d\tau < \infty \]
      (Dikkat: Mutlak değer çizgilerini ASLA unutma!)
    </li>
    <li><strong>RC Devresi Altın Zinciri (Aufgabe 1.13):</strong>
      \[ H(F) = \frac{1}{1 + j2\pi FT} \;\longleftrightarrow\; h(t) = \frac{1}{T}\varepsilon(t)e^{-\frac{t}{T}} \;\xrightarrow{\;\int_{-\infty}^t\;}\; h_\varepsilon(t) = \varepsilon(t)\left(1 - e^{-\frac{t}{T}}\right) \]
      Giriş dikdörtgen darbesini \(u_1(t) = U_0\varepsilon(t) - U_0\varepsilon(t - T)\) olarak parçala ve LTI süperpozisyonuyla \(u_2(t) = U_0[h_\varepsilon(t) - h_\varepsilon(t - T)]\) yaz!</li>
  </ol>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>SI Birimi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(h(t)\)</td><td>Impulsantwort</td><td>Birim darbe yanıtı (\(\operatorname{Tr}\{\delta(t)\}\))</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(h_\varepsilon(t)\)</td><td>Sprungantwort</td><td>Birim basamak yanıtı (\(\varepsilon(t) \ast h(t)\))</td><td>Boyutsuz (\(1\))</td></tr>
        <tr><td>\(T = R\cdot C\)</td><td>Zeitkonstante</td><td>RC devresinin zaman sabiti (şarj/deşarj hız ölçütü)</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(U_0\)</td><td>Impulshöhe / Gleichspannung</td><td>Giriş dikdörtgen darbesinin sabit gerilim genliği</td><td>\(\text{V}\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== AUFGABE 1.11 ==================== -->
<div class="aufgabe-card" id="a1-11">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.11 — Üçgenden Dikdörtgen Üreten LTI Sistemin Darbe Yanıtı \(h(t)\) (Teleskopik Toplam)</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 40 (PDF s. 46)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Ein LTI-System mit Impulsantwort \(h(t)\) antwortet auf das Eingangssignal \(s(t) = \Lambda(t)\) mit dem Ausgangssignal \(g(t) = \operatorname{rect}\left(t - \frac{1}{2}\right)\). Bestimmen Sie \(h(t)\).</em></p>
    <p><strong>🇹🇷 Türkçe:</strong> Darbe yanıtı \(h(t)\) olan bir LTI sistem, \(s(t) = \Lambda(t)\) üçgen giriş sinyaline \(g(t) = \operatorname{rect}\left(t - \frac{1}{2}\right)\) dikdörtgen çıkış sinyali ile yanıt veriyor. Sistemin darbe yanıtı \(h(t)\)'yi belirleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — "İstenmeyen Yankıyı Sonsuza Öteleme" Hilesi!</div>
    <p>Elimizde bir üçgen \(\Lambda(t)\) var, ama biz sadece \([0, 1]\) üzerinde tek bir pozitif dikdörtgen istiyoruz! Üçgenin türevini alınca <strong>bir pozitif ve bir negatif</strong> iki dikdörtgen çıkar. İstediğimiz pozitif dikdörtgeni doğru konuma kaydırırız; peki yanında kalan istenmeyen negatif dikdörtgenden nasıl kurtulacağız? Aynı çiftin 1 birim sağa kaydırılmış kopyasını ekleriz! Yeni kopyanın pozitif kısmı eski istenmeyen negatifi tam sıfırlar, negatif yankı 1 birim daha sağa kaçar. Bunu \(n = 0, 1, 2, \dots, \infty\) boyunca tekrarlarsak negatif yankı sonsuza kaçıp kaybolur, geriye sadece tertemiz \(\operatorname{rect}\left(t - \frac{1}{2}\right)\) kalır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.11</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1: Üçgenin Türevini Al (δ'(t) ile Konvolüsyon)">
      <p>Giriş \(s(t) = \Lambda(t)\), \([-1, 0]\) aralığında \(+1\) eğimle yükselir, \([0, 1]\) aralığında \(-1\) eğimle iner, dışında \(0\)'dır. Dolayısıyla türevi \(s'(t) = s(t) \ast \delta'(t)\), \([-1, 0]\)'da \(+1\) ve \([0, 1]\)'de \(-1\) değer alan iki bitişik dikdörtgendir:</p>
      <ul>
        <li>\([-1, 0]\) aralığı: merkezi \(-\frac{1}{2}\), genişliği \(1 \implies \operatorname{rect}\left(t + \frac{1}{2}\right)\).</li>
        <li>\([0, 1]\) aralığı: merkezi \(+\frac{1}{2}\), genişliği \(1 \implies \operatorname{rect}\left(t - \frac{1}{2}\right)\).</li>
      </ul>
      \[ s(t) \ast \delta'(t) = \operatorname{rect}\left(t + \frac{1}{2}\right) - \operatorname{rect}\left(t - \frac{1}{2}\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üçgen sinyali dikdörtgenlere dönüştürmenin en doğrudan yolu bir kez türev almaktır (\(\ast\,\delta'(t)\)).</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: 1 Birim Sağa Kaydır (δ(t − 1) ile Konvolüsyon)">
      <p>Bizim hedefimiz \(+\operatorname{rect}\left(t - \frac{1}{2}\right)\) elde etmektir! Adım 1'deki pozitif dikdörtgen \(\operatorname{rect}\left(t + \frac{1}{2}\right)\) şu an \(1\) birim solda duruyor. Onu \(1\) birim sağa kaydırmak için \(\delta(t - 1)\) ile konvolüsyona sokalım (\(t \to t - 1\)):</p>
      \[ s(t) \ast \bigl[\delta'(t) \ast \delta(t - 1)\bigr] = \operatorname{rect}\left(t - \frac{1}{2}\right) - \operatorname{rect}\left(t - \frac{3}{2}\right) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İlk terim tam istediğimiz hedef \(g(t) = \operatorname{rect}\left(t - \frac{1}{2}\right)\) oldu! Ama sağda fazladan \(-\operatorname{rect}\left(t - \frac{3}{2}\right)\) kaldı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: İstenmeyen Negatif Yankıyı Söndür — δ(t − 2) Ekle">
      <p>\(-\operatorname{rect}\left(t - \frac{3}{2}\right)\) parçasını yok etmek için Adım 2'deki sonucu \(1\) birim daha sağa kaydırıp ekleyelim (\(\delta(t - 1)\) yerine \(\delta(t - 1) + \delta(t - 2)\)):</p>
      \[ \begin{aligned} s(t) \ast \bigl[\delta'(t) \ast \bigl(\delta(t - 1) + \delta(t - 2)\bigr)\bigr] &= \left[\operatorname{rect}\left(t - \frac{1}{2}\right) - \cancel{\operatorname{rect}\left(t - \frac{3}{2}\right)}\right] \\ &\quad + \left[\cancel{\operatorname{rect}\left(t - \frac{3}{2}\right)} - \operatorname{rect}\left(t - \frac{5}{2}\right)\right] \\ &= \operatorname{rect}\left(t - \frac{1}{2}\right) - \operatorname{rect}\left(t - \frac{5}{2}\right) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ortadaki \(-\operatorname{rect}(t - \frac{3}{2})\) ile \(+\operatorname{rect}(t - \frac{3}{2})\) birbirini tam söndürdü! İstenmeyen eksi parça \(t = \frac{5}{2}\)'ye ötelendi.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Sonsuz Teleskopik Toplamla Yankıyı +∞'a Gönder!">
      <p>\(N\) adımda yankı \(-\operatorname{rect}\left(t - N - \frac{1}{2}\right)\) konumuna gider. \(N \to \infty\) için sonlu hiçbir \(t\) anında bu negatif dikdörtgen artık görünmez! Bu yüzden tüm kaydırmaları \(\delta(t - 1) \ast \sum_{n=0}^{\infty} \delta(t - n)\) şeklinde toplarız (Lösung S. 40):</p>
      \[ \boxed{h(t) = \delta'(t) \ast \delta(t - 1) \ast \sum_{n=0}^{\infty} \delta(t - n) = \sum_{n=1}^{\infty} \delta'(t - n)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her iki yazılış da özdeştir çünkü \(\delta'(t) \ast \delta(t - 1) \ast \delta(t - n) = \delta'(t - 1 - n)\) olur; \(k = n + 1\) dersek \(k = 1\)'den \(\infty\)'a \(\sum_{k=1}^{\infty} \delta'(t - k)\) elde edilir! (Çözüm kitabındaki açık konvolüsyon biçimi, oluşturma mantığını birebir yansıtır.)</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 165" width="700" height="165" role="img" aria-label="Aufgabe 1.11 teleskopik söndürme adımları">
      <defs>
        <marker id="u1-11-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
          <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
        </marker>
      </defs>
      <!-- Step 1: s*d' = rect(t+0.5) - rect(t-0.5) -->
      <text x="115" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">1) s(t) ∗ δ′(t)</text>
      <line x1="25" y1="90" x2="205" y2="90" stroke="var(--text)" stroke-width="1.3" marker-end="url(#u1-11-ax)" />
      <line x1="115" y1="145" x2="115" y2="30" stroke="var(--text)" stroke-width="1.3" marker-end="url(#u1-11-ax)" />
      <polyline points="35,90 70,90 70,48 115,48 115,132 160,132 160,90 192,90" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="70" y="105" text-anchor="middle" font-size="10" fill="var(--text)">−1</text>
      <text x="160" y="82" text-anchor="middle" font-size="10" fill="var(--text)">1</text>

      <!-- Step 2: shifted by 1 -> [0,1] +1, [1,2] -1 -->
      <text x="348" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">2) ∗ δ(t−1) → [0,1] ve [1,2]</text>
      <line x1="255" y1="90" x2="440" y2="90" stroke="var(--text)" stroke-width="1.3" marker-end="url(#u1-11-ax)" />
      <line x1="285" y1="145" x2="285" y2="30" stroke="var(--text)" stroke-width="1.3" marker-end="url(#u1-11-ax)" />
      <polyline points="262,90 285,90 285,48 330,48 330,132 375,132 375,90 426,90" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <text x="330" y="82" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="375" y="82" text-anchor="middle" font-size="10" fill="var(--text)">2</text>

      <!-- Step 3: + δ(t-2) cancels [1,2], echo moves to [2,3] -->
      <text x="580" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">3) + δ(t−2) → Yankı [2,3]'e kaçar!</text>
      <line x1="480" y1="90" x2="682" y2="90" stroke="var(--text)" stroke-width="1.3" marker-end="url(#u1-11-ax)" />
      <line x1="505" y1="145" x2="505" y2="30" stroke="var(--text)" stroke-width="1.3" marker-end="url(#u1-11-ax)" />
      <!-- Cancelled zone [1,2] dashed -->
      <rect x="545" y="48" width="40" height="84" fill="none" stroke="var(--accent-red)" stroke-width="1.2" stroke-dasharray="3,3" />
      <text x="565" y="75" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">0 oldu!</text>
      <polyline points="486,90 505,90 505,48 545,48 545,90 585,90 585,132 625,132 625,90 668,90" fill="none" stroke="var(--accent-green)" stroke-width="2.5" />
      <text x="545" y="105" text-anchor="middle" font-size="10" fill="var(--text)">1</text>
      <text x="585" y="82" text-anchor="middle" font-size="10" fill="var(--text)">2</text>
      <text x="625" y="82" text-anchor="middle" font-size="10" fill="var(--text)">3</text>
      <text x="652" y="128" font-size="10" font-weight="800" fill="var(--accent-amber)">→ +∞</text>
    </svg>
    <div class="diagram-caption">Şekil 1.11: Teleskopik sönümleme mekanizması — her eklenen \(\delta(t-n)\) terimi negatif dikdörtgeni 1 birim daha sağa iter.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Nedensellik &amp; Alternatif Çözüm Notu)</div>
    <p>Bulduğumuz \(h(t) = \sum_{n=1}^{\infty} \delta'(t - n)\) tüm \(t < 1\) (dolayısıyla tüm \(t < 0\)) için sıfırdır, yani <strong>kausal bir sistemdir</strong>! (Eğer yankıyı sola \(-\infty\)'a doğru iterek \(-\sum_{n=0}^{\infty}\delta'(t + n)\) kursaydık matematiksel olarak yine \(\operatorname{rect}(t-\frac{1}{2})\) çıkardı ama sistem kausal olmazdı; fiziksel sistemler için sağa doğru giden kausal çözüm tercih edilir!)</p>
  </div>
</div>

<!-- ==================== AUFGABE 1.12 ==================== -->
<div class="aufgabe-card" id="a1-12">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.12 — RC Sisteminde Kausalität (Nedensellik) ve Amplitudenstabilität (BIBO-Kararlılık)</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 40 (PDF s. 46)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Die Impulsantwort eines RC-Systems lautet \(h(t) = \frac{1}{T}\varepsilon(t)\,e^{-\frac{t}{T}}\). Überprüfen Sie folgende Aussagen:</em> a) Das System ist kausal. &emsp; b) Das System ist amplitudenstabil.</p>
    <p><strong>🇹🇷 Türkçe:</strong> Bir RC sisteminin darbe yanıtı \(h(t) = \frac{1}{T}\varepsilon(t)\,e^{-\frac{t}{T}}\) olarak veriliyor (\(T = R\cdot C > 0\)). Şu iki ifadeyi matematiksel olarak doğrulayınız: a) Sistem kausaldır. b) Sistem genlik kararlıdır (BIBO-stabil).</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — "Neden-Sonuç" ve "Patlamama" Testi!</div>
    <p><strong>Kausalität (Nedensellik):</strong> \(t = 0\)'da bir şimşek (Dirac dürtüsü) vurmadan önce (\(t < 0\)) devrede hiçbir tepki olmamalıdır — yani \(h(t) = 0\) (\(t < 0\)).<br />
    <strong>Amplitudenstabilität / BIBO:</strong> Girişe ne kadar süreyle olursa olsun sınırlı (ör. en fazla \(\pm 5\,\text{V}\)) bir sinyal verdiğinde çıkış gerilimi sonsuza fırlamamalıdır! Bunun tam matematiksel garantisi, darbe yanıtının mutlak değerinin tüm zaman boyunca altındaki alanın (\(\int_{-\infty}^{\infty} |h(\tau)|\,d\tau\)) sonlu bir sayı çıkmasıdır.</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.12 (a – b)</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): Kausalität (Nedensellik) Kontrolü">
      <p>LTI sistemler için nedensellik koşulu: \(h(t) = 0\) (her \(t < 0\) için).</p>
      <p>Verilen ifadede \(\varepsilon(t)\) çarpanı bulunmaktadır ve tanım gereği \(t < 0\) iken \(\varepsilon(t) = 0\)'dır:</p>
      \[ t < 0 \implies h(t) = \frac{1}{T} \cdot \underbrace{\varepsilon(t)}_{=0} \cdot e^{-\frac{t}{T}} = 0 \implies \boxed{\text{Sistem kausaldır! (Doğru)}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\varepsilon(t)\) çarpanı negatif zamanın tamamını sıfırladığı için sistem geleceğe tepki vermez.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık b): Amplitudenstabilität (BIBO-Kararlılık) İntegrali">
      <p>BIBO-kararlılık koşulu: \(\int_{-\infty}^{\infty} |h(\tau)|\,d\tau < \infty\). Fiziksel bir RC devresinde \(R > 0\), \(C > 0\) olduğundan \(T = R\cdot C > 0\)'dır. \(\tau < 0\) için \(h(\tau) = 0\), \(\tau \ge 0\) için \(\frac{1}{T} > 0\) ve \(e^{-\tau/T} > 0\) olduğundan mutlak değer aynen çıkar:</p>
      \[ \begin{aligned} \int_{-\infty}^{\infty} |h(\tau)|\,d\tau &= \int_{0}^{\infty} \left|\frac{1}{T}\,\varepsilon(\tau)\,e^{-\frac{\tau}{T}}\right|\,d\tau \\ &= \frac{1}{T} \int_{0}^{\infty} e^{-\frac{\tau}{T}}\,d\tau \end{aligned} \]
      <p>Şimdi üstel integral kuralını uygulayalım (\(\int e^{k\tau}\,d\tau = \frac{1}{k}e^{k\tau}\), burada \(k = -\frac{1}{T}\) olduğu için \(\frac{1}{k} = -T\)):</p>
      \[ \begin{aligned} \frac{1}{T}\int_{0}^{\infty} e^{-\frac{\tau}{T}}\,d\tau &= \frac{1}{T} \Bigl[-T\,e^{-\frac{\tau}{T}}\Bigr]_{0}^{\infty} \\ &= \Bigl[-e^{-\frac{\tau}{T}}\Bigr]_{0}^{\infty} \\ &= \left(-\lim_{\tau \to \infty} e^{-\frac{\tau}{T}}\right) - \left(-e^{0}\right) = 0 - (-1) = 1 < \infty \end{aligned} \]
      \[ \implies \boxed{\text{Sistem amplitudenstabildir (BIBO-kararlı)! (Doğru)}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(T > 0\) olduğu için \(\tau \to \infty\) iken \(e^{-\tau/T} \to 0\) oldu ve integral kesin sonlu \(1\) sayısına yakınsadı! (Not: Çözüm kitabında S. 40'ta integral içinde basım hatası olarak \(\tau\) yerine \(t\) yazılmıştır; burada doğru kukla değişken \(\tau\) ile hesapladık.)</div>
    </div>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (Sınav Tuzağı):</strong> Eğer bir soruda \(T > 0\) yerine negatif zaman sabiti (ör. \(h(t) = e^{+2t}\varepsilon(t)\)) verilirse sistem yine <strong>kausaldır</strong> (\(\varepsilon(t)\) yüzünden), ama \(\int_0^{\infty} e^{2\tau}d\tau = \infty\) olduğundan <strong>BIBO-kararsızdır</strong>! Kausal olmak kararlı olmayı, kararlı olmak da kausal olmayı GARANTİ ETMEZ — ikisini daima ayrı ayrı kanıtla!
  </div>
</div>

<!-- ==================== AUFGABE 1.13 ==================== -->
<div class="aufgabe-card" id="a1-13">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 1.13 — RC-Tiefpass: \(H(F)\), Basamak Yanıtı \(h_\varepsilon(t)\) ve Dikdörtgen Darbe Yanıtı \(u_2(t)\) (a – d)</div>
    <span class="page-ref">Aufgabe S. 3 (PDF s. 9) • Lösung S. 40 (PDF s. 46)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>🇩🇪 Orijinal Metin:</strong> <em>Gegeben sei folgendes Netzwerk (\(R \cdot C = T\)):</em></p>
    <ul>
      <li><strong>a)</strong> Geben Sie die Übertragungsfunktion \(H(F) = \frac{U_2(F)}{U_1(F)}\) des Netzwerkes an.</li>
      <li><strong>b)</strong> Berechnen Sie die Sprungantwort \(h_\varepsilon(t)\) des Netzwerkes durch Integration der Impulsantwort.</li>
      <li><strong>c)</strong> Bestimmen Sie unter Verwendung der Ergebnisse aus b) die Ausgangsspannung \(u_2(t)\) für den unten dargestellten zeitlichen Verlauf der Eingangsspannung \(u_1(t)\).</li>
      <li><strong>d)</strong> Skizzieren Sie die Ausgangsspannung \(u_2(t)\) unter Angabe von allen charakteristischen Größen.</li>
    </ul>
    <p><strong>🇹🇷 Türkçe:</strong> Aşağıdaki RC devresi (\(R\cdot C = T\)) için: a) \(H(F)\)'yi bulunuz, b) darbe yanıtını entegre ederek basamak yanıtı \(h_\varepsilon(t)\)'yi hesaplayınız, c) b şıkkını kullanarak verilen dikdörtgen giriş darbesi \(u_1(t)\) için çıkış gerilimi \(u_2(t)\)'yi belirleyiniz, d) \(u_2(t)\)'yi tüm karakteristik büyüklükleriyle (teğetler, tepe değeri, zaman sabitleri) çiziniz.</p>
    <div class="diagram-box">
      <svg viewBox="0 0 680 165" width="680" height="165" role="img" aria-label="Aufgabe 1.13 RC devresi ve giriş darbesi u1(t)">
        <defs>
          <marker id="u1-13p-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--rwth-blue)" />
          </marker>
          <marker id="u1-13p-ax" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
            <path d="M0,0.5 L5.5,3 L0,5.5 Z" fill="var(--text)" />
          </marker>
        </defs>
        <!-- Left: RC Circuit -->
        <text x="175" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">RC-Tiefpass (R · C = T)</text>
        <circle cx="52" cy="86" r="16" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <path d="M43,86 Q47.5,77 52,86 T61,86" fill="none" stroke="var(--text)" stroke-width="1.8" />
        <line x1="52" y1="70" x2="52" y2="42" stroke="var(--text)" stroke-width="2" />
        <line x1="52" y1="102" x2="52" y2="132" stroke="var(--text)" stroke-width="2" />
        <line x1="52" y1="42" x2="130" y2="42" stroke="var(--text)" stroke-width="2" />
        <rect x="130" y="34" width="52" height="16" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <text x="156" y="29" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">R</text>
        <line x1="182" y1="42" x2="275" y2="42" stroke="var(--text)" stroke-width="2" />
        <line x1="230" y1="42" x2="230" y2="80" stroke="var(--text)" stroke-width="2" />
        <line x1="214" y1="80" x2="246" y2="80" stroke="var(--text)" stroke-width="2.5" />
        <line x1="214" y1="92" x2="246" y2="92" stroke="var(--text)" stroke-width="2.5" />
        <line x1="230" y1="92" x2="230" y2="132" stroke="var(--text)" stroke-width="2" />
        <text x="252" y="90" font-size="12.5" font-weight="700" fill="var(--text)">C</text>
        <line x1="52" y1="132" x2="275" y2="132" stroke="var(--text)" stroke-width="2" />
        <circle cx="88" cy="42" r="2.8" fill="var(--text)" />
        <circle cx="88" cy="132" r="2.8" fill="var(--text)" />
        <circle cx="230" cy="42" r="2.8" fill="var(--text)" />
        <circle cx="230" cy="132" r="2.8" fill="var(--text)" />
        <circle cx="275" cy="42" r="3.2" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <circle cx="275" cy="132" r="3.2" fill="var(--surface)" stroke="var(--text)" stroke-width="2" />
        <line x1="88" y1="53" x2="88" y2="121" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u1-13p-arr)" />
        <text x="96" y="91" font-size="12" font-weight="800" fill="var(--rwth-blue)">u₁(t)</text>
        <line x1="275" y1="53" x2="275" y2="121" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u1-13p-arr)" />
        <text x="284" y="91" font-size="12" font-weight="800" fill="var(--rwth-blue)">u₂(t)</text>
        <text x="175" y="153" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)">R · C = T</text>

        <!-- Divider -->
        <line x1="345" y1="12" x2="345" y2="155" stroke="var(--border)" stroke-dasharray="5,5" />

        <!-- Right: Input pulse u1(t) -->
        <text x="515" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Giriş Darbesi: u₁(t)</text>
        <line x1="395" y1="132" x2="645" y2="132" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-13p-ax)" />
        <line x1="450" y1="148" x2="450" y2="30" stroke="var(--text)" stroke-width="1.5" marker-end="url(#u1-13p-ax)" />
        <polyline points="405,132 450,132 450,62 560,62 560,132 628,132" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
        <text x="462" y="42" font-size="12" font-weight="800" fill="var(--accent-cyan)">u₁(t)</text>
        <text x="442" y="66" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">U₀</text>
        <text x="560" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">T</text>
        <text x="640" y="149" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">t</text>
      </svg>
    </div>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi — Kondansatör 1 Zaman Sabiti Boyunca Şarj Olup Sonra Boşalıyor!</div>
    <p>\(t = 0\)'da kaynağa \(U_0\) gerilimi aniden açıldığında, boş kondansatör üstel olarak \(U_0\)'a doğru dolmaya başlar. Tam 1 zaman sabiti (\(t = T\)) dolduğunda kondansatör hedef gerilimin \(1 - e^{-1} \approx \%63{,}2\)'sine ulaşır! İşte tam o anda giriş gerilimi \(0\)'a düşer (kaynak kısa devre olur) ve kondansatör bu kez biriktirdiği \(U_0(1 - e^{-1})\) gerilimini direnç \(R\) üzerinden yine aynı \(T\) zaman sabitiyle üstel olarak sıfıra boşaltır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls"><span class="badge">Adım Adım Cebirsel Çözüm — 1.13 (a – d)</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button><button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button><button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button></div></div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): Transfer Fonksiyonu H(F)">
      <p>Karmaşık empedans gerilim bölücü (veya Aufgabe 1.1b'deki diferansiyel denklem) ile \(Z_R = R\), \(Z_C = \frac{1}{j2\pi FC}\):</p>
      \[ H(F) = \frac{U_2(F)}{U_1(F)} = \frac{Z_C}{R + Z_C} = \frac{\frac{1}{j2\pi FC}}{R + \frac{1}{j2\pi FC}} \cdot \frac{j2\pi FC}{j2\pi FC} = \frac{1}{1 + j2\pi FRC} \]
      <p>\(T = R \cdot C\) yerine koyunca:</p>
      \[ \boxed{H(F) = \frac{1}{1 + j2\pi FT}, \qquad T = R \cdot C} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pay ve paydayı \(j2\pi FC\) ile genişleterek kesir içindeki kesri yok ettik ve standart 1. derece alçak geçiren formunu yazdık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık b): Darbe Yanıtının İntegraliyle Basamak Yanıtı h_ε(t)">
      <p>Aufgabe 1.12'den bu RC-Tiefpass devresinin darbe yanıtı \(h(t) = \frac{1}{T}\varepsilon(t)\,e^{-\frac{t}{T}}\) olarak bilinmektedir. Basamak yanıtı, darbe yanıtının \(\varepsilon(t)\) ile konvolüsyonudur (yani \(-\infty\)'dan \(t\)'ye integralidir):</p>
      \[ h_\varepsilon(t) = \varepsilon(t) \ast h(t) = \int_{-\infty}^{t} h(\tau)\,d\tau = \int_{-\infty}^{t} \frac{1}{T}\varepsilon(\tau)\,e^{-\frac{\tau}{T}}\,d\tau \]
      <ul>
        <li><strong>\(t < 0\):</strong> \(\varepsilon(\tau) = 0 \implies h_\varepsilon(t) = 0\).</li>
        <li><strong>\(t \ge 0\):</strong> İntegral \(\tau = 0\)'dan \(t\)'ye başlar:
          \[ h_\varepsilon(t) = \frac{1}{T}\int_{0}^{t} e^{-\frac{\tau}{T}}\,d\tau = \frac{1}{T}\Bigl[-T\,e^{-\frac{\tau}{T}}\Bigr]_{0}^{t} = \Bigl[-e^{-\frac{\tau}{T}}\Bigr]_{0}^{t} = -e^{-\frac{t}{T}} - (-e^{0}) = 1 - e^{-\frac{t}{T}} \]
        </li>
      </ul>
      <p>İki bölgeyi tek satırda birleştirelim:</p>
      \[ \boxed{h_\varepsilon(t) = \varepsilon(t)\cdot\left(1 - e^{-\frac{t}{T}}\right)} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üst sınır \(t\) iken \(-e^{-t/T}\), alt sınır \(0\) iken \(-(-e^0) = +1\) geldi; böylece \(0\)'dan başlayıp asimptotik olarak \(1\)'e yükselen klasik RC şarj eğrisi elde edildi!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık c): Darbe Girişi u₁(t)'yi Parçala ve Çıkış u₂(t)'yi Bul">
      <p>Verilen dikdörtgen darbe \(u_1(t)\), \(t = 0\)'da \(+U_0\) yukarı, \(t = T\)'de \(-U_0\) aşağı basamak yaparak oluşur:</p>
      \[ u_1(t) = U_0\,\varepsilon(t) - U_0\,\varepsilon(t - T) \]
      <p>RC devresi bir LTI sistem olduğundan süperpozisyon (doğrusallık + zamanla değişmezlik) doğrudan uygulanır: \(\varepsilon(t) \to h_\varepsilon(t)\) ve \(\varepsilon(t - T) \to h_\varepsilon(t - T)\):</p>
      \[ \begin{aligned} u_2(t) &= u_1(t) \ast h(t) = U_0\,\bigl[h_\varepsilon(t) - h_\varepsilon(t - T)\bigr] \\ &= \boxed{U_0\left[\varepsilon(t)\left(1 - e^{-\frac{t}{T}}\right) - \varepsilon(t - T)\left(1 - e^{-\frac{t - T}{T}}\right)\right]} \end{aligned} \]
      <p><strong>Çizim ve fiziksel yorum için 3 aralığı açıkça sadeleştirelim:</strong></p>
      <ul>
        <li><strong>\(t < 0\):</strong> Her iki basamak sıfır \(\implies u_2(t) = 0\).</li>
        <li><strong>\(0 \le t < T\) (Şarj fazı):</strong> Sadece ilk terim aktif \(\implies u_2(t) = U_0\left(1 - e^{-\frac{t}{T}}\right)\). Tam \(t = T\) anında tepe değeri:
          \[ u_2(T) = U_0\bigl(1 - e^{-1}\bigr) \approx 0{,}632\,U_0 \]
        </li>
        <li><strong>\(t \ge T\) (Deşarj fazı):</strong> İki basamak da \(1\)'dir! Sabit \(1\)'ler birbirini götürür:
          \[ \begin{aligned} u_2(t) &= U_0\left[\left(1 - e^{-\frac{t}{T}}\right) - \left(1 - e^{-\frac{t - T}{T}}\right)\right] = U_0\left(e^{-\frac{t - T}{T}} - e^{-\frac{t}{T}}\right) \\ &= U_0\left(e^{-\frac{t - T}{T}} - e^{-\frac{t - T}{T}}\cdot e^{-1}\right) = U_0\bigl(1 - e^{-1}\bigr)\cdot e^{-\frac{t - T}{T}} \end{aligned} \]
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(e^{-\frac{t}{T}} = e^{-\frac{t-T+T}{T}} = e^{-\frac{t-T}{T}}\cdot e^{-1}\) özdeşliğini kullanarak \(t \ge T\) ifadesini, tam tepe değeri \(U_0(1-e^{-1})\)'den başlayan saf bir üstel azalma biçimine getirdik!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık d): Tüm Karakteristik Büyüklükler &amp; Teğet Eğimleriyle Grafik Çizimi">
      <p>RWTH sınavlarında "<em>unter Angabe von allen charakteristischen Größen</em>" (tüm karakteristik büyüklüklerle çiziniz) istendiğinde yalnızca eğri çizmek yetmez — şu <strong>4 kritik değer ve 2 teğet</strong> mutlaka işaretlenmelidir:</p>
      <ol>
        <li><strong>Başlangıç noktası ve ilk şarj teğeti (\(t = 0^+\)):</strong> \(u_2(0) = 0\) ve ilk eğim \(u'_2(0^+) = \left.\frac{U_0}{T}e^{-\frac{t}{T}}\right|_{t=0} = \frac{U_0}{T}\). Orijinden \(\frac{U_0}{T}\) eğimle çizilen kesikli teğet doğrusu tam <strong>\((T,\; U_0)\)</strong> noktasından geçer!</li>
        <li><strong>Tepe (kırılma) noktası (\(t = T\)):</strong> \(u_2(T) = U_0(1 - e^{-1}) \approx 0{,}632\,U_0\).</li>
        <li><strong>Deşarj başlangıç teğeti (\(t = T^+\)):</strong> \(u'_2(T^+) = -\frac{U_0(1 - e^{-1})}{T}\). Tepe noktası \(\bigl(T,\; U_0(1-e^{-1})\bigr)\)'den bu eğimle aşağı çizilen kesikli teğet doğrusu tam <strong>\(t = 2T\)</strong> noktasında yatay ekseni (\(u_2 = 0\)) keser!</li>
        <li><strong>Asimptot (\(t \to \infty\)):</strong> \(\lim_{t \to \infty} u_2(t) = 0\) (yatay eksene üstten yaklaşır).</li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstel eğrilerin "alt-teğet (Subtangente) = zaman sabiti \(T\)" geometrik kuralını kullanarak hem şarj teğetinin \(T\)'de \(U_0\)'a ulaştığını hem de deşarj teğetinin \(2T\)'de sıfıra indiğini (Lösung S. 40 çizimiyle birebir!) kanıtladık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 540 230" width="540" height="230" role="img" aria-label="Aufgabe 1.13d RC darbe çıkışı u2(t) ve karakteristik teğetleri">
      <defs>
        <marker id="u1-13s-ax" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text)" />
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="55" y1="185" x2="515" y2="185" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-13s-ax)" />
      <line x1="110" y1="210" x2="110" y2="20" stroke="var(--text)" stroke-width="1.6" marker-end="url(#u1-13s-ax)" />
      <text x="510" y="205" text-anchor="end" font-size="13" font-weight="800" fill="var(--text)">t</text>
      <text x="122" y="34" font-size="13" font-weight="800" fill="var(--rwth-blue)">u₂(t)</text>

      <!-- Reference dashed lines for U0 and U0(1 - e^-1) and T -->
      <line x1="110" y1="50" x2="220" y2="50" stroke="var(--border)" stroke-width="1.3" stroke-dasharray="5,4" />
      <line x1="220" y1="50" x2="220" y2="185" stroke="var(--border)" stroke-width="1.3" stroke-dasharray="5,4" />
      <line x1="110" y1="99.7" x2="220" y2="99.7" stroke="var(--border)" stroke-width="1.3" stroke-dasharray="5,4" />

      <!-- Characteristic tangents (matching Lösung S. 40!) -->
      <!-- Charging tangent: (0,0) -> (T, U0) -->
      <line x1="110" y1="185" x2="220" y2="50" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="6,4" />
      <!-- Discharging tangent: (T, U0(1-e^-1)) -> (2T, 0) -->
      <line x1="220" y1="99.7" x2="330" y2="185" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="6,4" />

      <!-- Main output curve u2(t) -->
      <polyline points="62,185 110,185 132,160.5 154,140.5 176,124.1 198,110.6 220,99.7 242,115.1 275,133.2 330,153.6 385,166.0 440,173.4 495,178.0" fill="none" stroke="var(--rwth-blue)" stroke-width="3" />

      <!-- Key points -->
      <circle cx="220" cy="99.7" r="4" fill="var(--accent-red)" />
      <circle cx="220" cy="50" r="3" fill="var(--accent-amber)" />
      <circle cx="330" cy="185" r="3" fill="var(--accent-amber)" />

      <!-- Labels -->
      <text x="102" y="54" text-anchor="end" font-size="12" font-weight="800" fill="var(--text)">U₀</text>
      <text x="102" y="104" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--accent-red)">U₀(1 − e⁻¹)</text>
      <text x="220" y="203" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">T</text>
      <text x="330" y="203" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">2T</text>
      <line x1="440" y1="181" x2="440" y2="189" stroke="var(--text)" stroke-width="1.2" />
      <text x="440" y="203" text-anchor="middle" font-size="11" fill="var(--text-muted)">3T</text>
      <text x="235" y="64" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Şarj teğeti → (T, U₀)</text>
      <text x="334" y="176" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Deşarj teğeti → (2T, 0)</text>
    </svg>
    <div class="diagram-caption">Şekil 1.13d: RC-Tiefpass dikdörtgen darbe yanıtı \(u_2(t)\), tepe değeri \(U_0(1-e^{-1}) \approx 0{,}632\,U_0\) ve her iki karakteristik zaman sabiti teğeti.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Plausibilitätsprüfung (Fiziksel Süreklilik &amp; Enerji/Alan Kontrolü)</div>
    <ul>
      <li><strong>Kondansatör Gerilimi Süreklidir:</strong> Kondansatör uçlarındaki gerilim sonsuz akım olmadan sıçrayamaz! Gerçekten \(u_2(0^-) = u_2(0^+) = 0\) ve \(u_2(T^-) = u_2(T^+) = U_0(1-e^{-1})\) — hiçbir yerde sıçrama yok ✓!</li>
      <li><strong>Alan Teoremi Kontrolü (1.9):</strong> \(A_{u_1} = U_0 \cdot T\), \(A_h = 1\) (Aufgabe 1.12'den!) \(\implies\) \(u_2(t)\)'nin toplam alanı tam \(U_0 \cdot T\) çıkmalıdır! Kontrol edelim: \(\int_0^T U_0(1 - e^{-t/T})\,dt + \int_T^{\infty} U_0(1-e^{-1})e^{-(t-T)/T}\,dt = U_0[T + Te^{-1} - T] + U_0(1-e^{-1})\cdot T = U_0 T e^{-1} + U_0 T - U_0 T e^{-1} = U_0 T\) ✓!</li>
    </ul>
  </div>
</div>

<!-- ==================== PRATİK SORUSU 5 (ST 5) ==================== -->
<div class="practice-card" id="p1-5">
  <div class="practice-head">
    <div class="practice-title">✍️ Sana Özel Özgün Alıştırma (Soru Tipi 5 — Gecikmeli Üstel Sistem: Kausalität, BIBO, \(h_\varepsilon\) &amp; Darbe Yanıtı)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Bir LTI sistemin darbe yanıtı (gecikmeli 1. derece sistem) aşağıda verilmiştir:</p>
  \[ h(t) = 3\,\varepsilon(t - 1)\,e^{-3(t - 1)} \]
  <ol>
    <li>Bu sistem <strong>kausal</strong> mıdır ve <strong>amplitudenstabil (BIBO-kararlı)</strong> mıdır? İkisini de eksiksiz kanıtlayınız.</li>
    <li>Darbe yanıtını entegre ederek basamak yanıtı \(h_\varepsilon(t)\)'yi bulunuz.</li>
    <li>Bulduğunuz \(h_\varepsilon(t)\) yardımıyla, giriş sinyali \(s(t) = 5\bigl[\varepsilon(t) - \varepsilon(t - 2)\bigr]\) için çıkış \(y(t)\)'yi yazınız ve çıkışın ulaştığı maksimum (tepe) değerini tam olarak hesaplayınız!</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">💡 İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">💡 İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(h(t)\) yalnızca \(t \ge 1\) için sıfırdan farklıdır — o hâlde \(t < 0\) bölgesinde otomatik olarak sıfır mı? (Evet! 1 saniyelik saf gecikme nedenselliği bozmaz, sadece tepkiyi geciktirir!)</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>BIBO ve \(h_\varepsilon(t)\) integrallerinde alt sınır \(\tau = 1\)'den başlar! \(u = \tau - 1\) değişken değiştirmesiyle integralini kolayca çöz ve \(y(t) = 5[h_\varepsilon(t) - h_\varepsilon(t - 2)]\) yaz!</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(\int_{-\infty}^{\infty}|h(\tau)|\,d\tau = 1\); \(h_\varepsilon(t) = \varepsilon(t - 1)\bigl(1 - e^{-3(t - 1)}\bigr)\); çıkış \(t < 1\) için \(0\) olup maksimum değerine \(t = 3\) anında \(y(3) = 5(1 - e^{-6}) \approx 4{,}988\) ile ulaşır!</p>
  </div>
  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Kausalität ve BIBO-Stabilität:</strong></p>
      <ul>
        <li><strong>Kausalität:</strong> \(\varepsilon(t - 1) = 0\) (her \(t < 1\) için), dolayısıyla özellikle her \(t < 0\) için \(h(t) = 0\) sağlanır \(\implies\) <strong>Sistem kausaldır!</strong></li>
        <li><strong>BIBO-Stabilität:</strong> \(\tau \ge 1\) için \(3 e^{-3(\tau - 1)} > 0\) olduğundan:
          \[ \int_{-\infty}^{\infty} |h(\tau)|\,d\tau = \int_{1}^{\infty} 3\,e^{-3(\tau - 1)}\,d\tau \]
          \(u = \tau - 1\) (\(du = d\tau\); \(\tau = 1 \implies u = 0\), \(\tau \to \infty \implies u \to \infty\)) koyalım:
          \[ \int_{0}^{\infty} 3\,e^{-3u}\,du = \Bigl[-e^{-3u}\Bigr]_{0}^{\infty} = 0 - (-1) = 1 < \infty \implies \textbf{Sistem BIBO-kararlıdır!} \]
        </li>
      </ul>
      <p><strong>2. Basamak Yanıtı \(h_\varepsilon(t)\):</strong></p>
      <ul>
        <li>\(t < 1\): İntegral aralığında \(h(\tau) = 0 \implies h_\varepsilon(t) = 0\).</li>
        <li>\(t \ge 1\):
          \[ h_\varepsilon(t) = \int_{1}^{t} 3\,e^{-3(\tau - 1)}\,d\tau = \Bigl[-e^{-3(\tau - 1)}\Bigr]_{1}^{t} = -e^{-3(t - 1)} - (-e^{0}) = 1 - e^{-3(t - 1)} \]
        </li>
      </ul>
      \[ \boxed{h_\varepsilon(t) = \varepsilon(t - 1)\cdot\bigl(1 - e^{-3(t - 1)}\bigr)} \]
      <p><strong>3. Darbe Yanıtı \(y(t)\) ve Tepe Değeri:</strong></p>
      \[ y(t) = 5\bigl[h_\varepsilon(t) - h_\varepsilon(t - 2)\bigr] = 5\Bigl[\varepsilon(t - 1)\bigl(1 - e^{-3(t - 1)}\bigr) - \varepsilon(t - 3)\bigl(1 - e^{-3(t - 3)}\bigr)\Bigr] \]
      <ul>
        <li><strong>\(t < 1\):</strong> \(y(t) = 0\) (1 saniyelik saf gecikme nedeniyle tepki henüz başlamadı!).</li>
        <li><strong>\(1 \le t < 3\):</strong> \(y(t) = 5\bigl(1 - e^{-3(t - 1)}\bigr)\) (artarak yükselir).</li>
        <li><strong>\(t \ge 3\):</strong> \(y(t) = 5\bigl(e^{-3(t - 3)} - e^{-3(t - 1)}\bigr) = 5\bigl(1 - e^{-6}\bigr)\,e^{-3(t - 3)}\) (üstel olarak azalır).</li>
      </ul>
      <p>Dolayısıyla maksimum değer tam \(t = 3\) anındadır:</p>
      \[ \boxed{y_{\max} = y(3) = 5\bigl(1 - e^{-6}\bigr) \approx 5\cdot(1 - 0{,}00248) \approx 4{,}988} \]
      <div class="plaus-box">
        <div class="plaus-title">✅ Plausibilitätsprüfung</div>
        <p>Giriş darbesi \([0, 2]\) aralığında ve sistemde 1 saniye gecikme olduğundan çıkışın \(t = 0 + 1 = 1\)'de başlayıp \(t = 2 + 1 = 3\)'te tepeye ulaşması fiziksel olarak kusursuzdur! Ayrıca zaman sabiti \(T = \frac{1}{3}\,\text{s}\) olduğundan 2 saniyelik darbe süresi tam \(6T\)'ye denk gelir; \(6T\)'de kondansatör neredeyse tam dolmuş (\(\%99{,}75\)) olur: \(4{,}988 \approx 5\) ✓!</p>
      </div>
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end">
  <button type="button" class="done-toggle" data-done="sec-u-kap1">✓ Kapitel 1 Übung Tamamlandı</button>
</div>
`;
