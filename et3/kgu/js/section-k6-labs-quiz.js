window.KGU_SECTIONS = window.KGU_SECTIONS || {};

window.KGU_SECTIONS['sec-k-labs-quiz'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🧪 4 Canlı KGÜ SVG Laboratuvarı</span>
    <span class="hero-tag">🎯 20 Soruluk Anlama Kontrolü (Kap. 1–7)</span>
    <span class="hero-tag">💡 Her Yanlışta “Neden Yanlış?” Geri Bildirimi</span>
  </div>
  <h1>ET3 KGÜ Canlı Laboratuvarları &amp; 20 Soruluk Anlama Kontrolü (Kapitel 1–7)</h1>
  <p>KGÜ kitapçığının en görsel 4 problem ailesini — <strong>KGÜ 1.8 &amp; 1.10</strong> yamuk/impulskamm konvolüsyonu, <strong>KGÜ 4.3 &amp; 4.19</strong> aliasing üçgen eğrisi ve ayrık Allpass ayna kökleri, <strong>KGÜ 5.1 &amp; 5.6</strong> yankı sistemi ve ideal bandpass, <strong>KGÜ 6.4–6.7</strong> üçgen/yamuk olasılık yoğunluğu ve Gauss AKF yankısı — canlı sürgülerle keşfedip ardından 20 soruluk mini-quiz ile kendini sına!</p>
</div>

<!-- LAB K1 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab K1 — KGÜ 1.8 &amp; 1.10: Yamuk Konvolüsyonu \(\operatorname{rect}(t)*\operatorname{rect}(t/\alpha)\) &amp; Periyodik \(\Lambda(t)\) Örtüşmesi</div>
      <div style="font-size:13px;color:var(--text-muted)">\(\alpha\) genişliğini değiştirerek yamuğun üçgene dönüşümünü, \(T\) periyodunu değiştirerek \(T=1\Rightarrow g=1\) ve \(T=1/2\Rightarrow g=2\) sabit hatlarını canlı izle</div>
    </div>
    <span class="slide-badge">KAPİTEL 1 • KGÜ 1.8 &amp; 1.10</span>
  </div>
  <div id="klab-rect-trap" class="lab-mount"></div>
</div>

<!-- LAB K2 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab K2 — KGÜ 4.3 &amp; 4.19: Üçgen Aliasing Eğrisi \(f_A(F)\) &amp; Ayrık Allpass Kutup–Sıfır Ayna Çifti</div>
      <div style="font-size:13px;color:var(--text-muted)">Giriş frekansı \(F\)’yi kaydırarak \(r=1\) örneklemede çıkan \(f_A(F)\) frekansını ve Allpass’ta \(z_P=a, z_N=1/a\) iken sabit kalan \(|H(f)|\) genliğini canlı gör</div>
    </div>
    <span class="slide-badge">KAPİTEL 4 • KGÜ 4.3 &amp; 4.19</span>
  </div>
  <div id="klab-aliasing-curve" class="lab-mount"></div>
</div>

<!-- LAB K3 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab K3 — KGÜ 5.1 &amp; 5.6: Yankı (Echo) Kararlılığı &amp; İdeal Bandpass → Eşdeğer Alçak Geçiren</div>
      <div style="font-size:13px;color:var(--text-muted)">Yankı katsayısı \(\alpha\)’yı \(|\alpha|&lt;1\) ve \(|\alpha|\ge 1\) arasında sürükle; ardından 5.6(b)’deki \(5&lt;F&lt;7\) penceresinde 6 Hz darbesinin geçişini dene</div>
    </div>
    <span class="slide-badge">KAPİTEL 5 • KGÜ 5.1 &amp; 5.6</span>
  </div>
  <div id="klab-echo-bp" class="lab-mount"></div>
</div>

<!-- LAB K4 -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧪 Lab K4 — KGÜ 6.4, 6.5 &amp; 6.7: Üçgen PDF/CDF Alanı, Yamuk Gürültü Konvolüsyonu &amp; Gauss AKF Yankısı</div>
      <div style="font-size:13px;color:var(--text-muted)">\(p_s(x)=2\Lambda(2x)\) olasılık alanını \(x\) sürgüsüyle hesapla, iki düzgün PDF’nin yamuk konvolüsyonunu ve 6.7(d) yankı AKF’sini incele</div>
    </div>
    <span class="slide-badge">KAPİTEL 6–7 • KGÜ 6.4–6.7</span>
  </div>
  <div id="klab-pdf-akf" class="lab-mount"></div>
</div>

<!-- 20-QUESTION MINI QUIZ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🏆 20 Soruluk ET3 KGÜ Anlama Kontrolü (Kapitel 1–7 + PDF Hata Tuzakları)</div>
      <div style="font-size:13px;color:var(--text-muted)">Tüm 68 KGÜ sorusunun en kritik tuzaklarını ölçer — yanlış şıkta anında “Neden yanlış?” açıklaması açılır</div>
    </div>
    <span class="slide-badge">20 SORU • ANINDA GERİ BİLDİRİM</span>
  </div>
  <div id="kquiz-mount"></div>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end">
  <button type="button" class="done-toggle" data-done="sec-k-labs-quiz">✓ KGÜ Laboratuvarları &amp; Mini-Quiz Tamamlandı</button>
</div>
`;
