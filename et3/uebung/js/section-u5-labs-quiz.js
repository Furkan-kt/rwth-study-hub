window.UEBUNG_SECTIONS = window.UEBUNG_SECTIONS || {};

window.UEBUNG_SECTIONS['sec-u-labs-quiz'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🧪 4 Canlı Übung SVG Laboratuvarı</span>
    <span class="hero-tag">🎯 20 Soruluk Anlama Kontrolü</span>
    <span class="hero-tag">💡 Her Yanlışta “Neden Yanlış?” Geri Bildirimi</span>
  </div>
  <h1>ET3 Übung Canlı Laboratuvarları &amp; 20 Soruluk Anlama Kontrolü</h1>
  <p>Übung föyünün en kritik 4 görsel problemini (<strong>Aufgabe 2.4</strong> 16 PN-ROC durumu, <strong>Aufgabe 4.2 &amp; 4.26</strong> Aliasing ve Bant Geçiren Örnekleme, <strong>Aufgabe 4.14–4.21</strong> z-Düzlemi &amp; Birim Çember, <strong>Aufgabe 4.27</strong> DFT Kökler ve Spektrum) canlı sürgülerle deneyip hemen altında 20 soruluk anlama testiyle kendini sınayabilirsin!</p>
</div>

<!-- LAB U1: AUFGABE 2.4 PN-ROC EXPLORER -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab U1 — Aufgabe 2.4: 16 PN-Diyagramı, KB/ROC Geçerlilik &amp; Stabilite Denetçisi</div>
      <div style="font-size:13px;color:var(--text-muted)">Aufgabe 2.4 (a)–(p) şıklarından herhangi birini seç: neden geçerli/geçersiz, stabil mi, hangi taraf (sağ/sol/çift) anında gör!</div>
    </div>
    <span class="slide-badge">KAPİTEL 2 • AUFGABE 2.4</span>
  </div>
  <div id="ulab-pn-roc" class="lab-mount"></div>
</div>

<!-- LAB U2: AUFGABE 4.2 & 4.26 ALIASING + BANDPASS SAMPLING -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab U2 — Aufgabe 4.2 &amp; 4.26: Aliasing (3 Hız) &amp; Bandpass Örnekleme Simülatörü</div>
      <div style="font-size:13px;color:var(--text-muted)">r₁=¾F, r₂=5/4 F, r₃=9/4 F ile f_g=1,2F çıkışını ve Aufgabe 4.26’daki f₀&lt;|f|&lt;2f₀ bant geçiren örneklemesini canlı gözlemle</div>
    </div>
    <span class="slide-badge">KAPİTEL 4 • AUFGABE 4.2 &amp; 4.26</span>
  </div>
  <div id="ulab-aliasing-bp" class="lab-mount"></div>
</div>

<!-- LAB U3: Z-PLANE & UNIT CIRCLE EXPLORER -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab U3 — Aufgabe 4.14–4.21: z-Düzlemi, Dairesel KB/ROC &amp; Birim Çember |z|=1 Laboratuvarı</div>
      <div style="font-size:13px;color:var(--text-muted)">Kutup yarıçaplarını ve KB modunu (dış halka / iç disk / halka) değiştirerek kausalite, BIBO kararlılık ve DTFT varlığını anlık gör</div>
    </div>
    <span class="slide-badge">KAPİTEL 4B • Z-TRANSFORMATION</span>
  </div>
  <div id="ulab-zplane" class="lab-mount"></div>
</div>

<!-- LAB U4: AUFGABE 4.27 DFT SPECTRUM VISUALIZER -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab U4 — Aufgabe 4.27: 5 Periyodik Ayrık Sinyalin Canlı DFT Hesaplayıcısı</div>
      <div style="font-size:13px;color:var(--text-muted)">a(i) M=7, a(ii) M=6, b M=12, c M=4 ve d M=12 için zaman dizisi s(n) ile kompleks DFT genlik/faz tablosunu canlı incele</div>
    </div>
    <span class="slide-badge">KAPİTEL 4B • AUFGABE 4.27</span>
  </div>
  <div id="ulab-dft-427" class="lab-mount"></div>
</div>

<!-- 20-QUESTION MINI QUIZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🏆 20 Soruluk ET3 Übung Anlama Kontrolü (Kapitel 1–4)</div>
      <div style="font-size:13px;color:var(--text-muted)">Her şık için anında doğru/yanlış geri bildirimi ve yanlış seçildiğinde “Neden yanlış?” açıklaması</div>
    </div>
    <span class="slide-badge">20 SORU • ANINDA GERİ BİLDİRİM</span>
  </div>
  <div id="uquiz-mount"></div>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end">
  <button type="button" class="done-toggle" data-done="sec-u-labs-quiz">✓ Laboratuvarlar &amp; Mini-Quiz Tamamlandı</button>
</div>
`;
