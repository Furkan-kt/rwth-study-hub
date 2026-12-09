window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION 1: HÖMA 3 YOL HARİTASI, SKRİPT HARİTASI & 24 ÖLÜMCÜL KLAUSUR TUZAĞI
============================================================================ */
window.SECTIONS['sec-hm3-overview'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">Hauptklausur: 22 Şubat 2027</span>
    <span class="hero-tag">Prof. Dr. Christof Melcher (WS 2026/27)</span>
    <span class="hero-tag">Hesap Makinesiz (Ohne Taschenrechner)</span>
    <span class="hero-tag">19 Modül • 8 Canlı SVG Lab</span>
  </div>
  <h1>Sıfırdan Zirveye HÖMA 3 Master Yol Haritası — Höhere Mathematik III</h1>
  <p>Çok değişkenli analiz, vektör alanları, Fourier serileri veya olasılık kuramını ilk kez görüyorsan hiç endişelenme! Bu çalışma platformu, RWTH Aachen Üniversitesi <span class="de-term" data-tr="Yüksek Matematik III (Mühendislik Analizi ve Stokastik)">Höhere Mathematik III (HÖMA 3)</span> dersinin <strong>Prof. Dr. Christof Melcher (WS 2026/27)</strong> müfredatını (<strong>Kap. 1–4 ve Kap. 7–9</strong>) sıfırdan sezgi vererek, tek bir cebirsel adımı bile atlamadan, her Almanca terimin Türkçe anlamını yanına ekleyerek, <strong>8 canlı interaktif SVG laboratuvarı</strong> ve <strong>hesap makinesiz el ile sağlama</strong> yöntemleriyle öğretmek için tasarlandı.</p>
</div>

<div class="callout">
  <div class="callout-title">Skript Bölüm Numaralandırma Haritası (Yeni WS 2026/27 vs Eski Numaralar) &amp; Kapsam</div>
  <strong>HM3_Skript_neu.pdf</strong> ders notundaki güncel bölüm numaraları ile eski ders/alıştırma föylerindeki numaralar arasında kayma vardır — sınav kaynaklarını eşleştirirken şu haritayı rehber al:
  <ul style="margin:8px 0 8px 18px;line-height:1.7">
    <li><strong>Kap. 1–4</strong> = Skript <strong>S. 1–34</strong> (<span class="de-term" data-tr="Vektör Analizi">Vektoranalysis</span>, <span class="de-term" data-tr="Eğri İntegralleri">Kurvenintegrale</span>, <span class="de-term" data-tr="Parametre ve Çok Katlı İntegraller">Parameter- &amp; Mehrfachintegrale</span>, <span class="de-term" data-tr="Düzlemde İntegral Teoremleri">Integralsätze in der Ebene</span>) — yeni ve eski numaralandırma birebir aynıdır.</li>
    <li><strong>Kap. 7.1–7.4 (+ 7.5 \(L^2\) Köprüsü)</strong> = eski <strong>alte 6.1–6.4</strong> (Skript <strong>S. 53–60</strong> — <span class="de-term" data-tr="Fonksiyon Dizileri ve Serileri">Funktionenfolgen &amp; Funktionenreihen</span>).</li>
    <li><strong>Kap. 8.1, 8.2, 8.5 (+ 8.3 Bessel/Parseval Köprüsü)</strong> = eski <strong>alte 7.1, 7.2, 7.5</strong> (Skript <strong>S. 61–75</strong> — <span class="de-term" data-tr="Fourier Serileri">Fourierreihen</span>).</li>
    <li><strong>Kap. 9.1–9.5</strong> = eski <strong>alte 8.1–8.5</strong> (Skript <strong>S. 80–100</strong> — <span class="de-term" data-tr="Stokastik / Olasılık Kuramı">Stochastik</span>).</li>
  </ul>
  <p style="margin:0;font-size:13.5px"><strong>Übung + KGÜ Portalı Aktif:</strong> Birleşik <a href="uebung-kgu/index.html" style="font-weight:700">Übung + KGÜ portalında</a> (<span class="de-term" data-tr="Büyük Alıştırma ve Küçük Grup Alıştırması">Großübung &amp; Kleingruppenübung</span>) <strong>Blatt 1–9 + Fragenkatalog Teil 1</strong> (<strong>65 tam çözümlü görev</strong>, <strong>5 canlı SVG Lab</strong> ve <strong>36 soruluk quiz</strong>) kullanıma hazırdır; <strong>Kap. 5–6</strong> (<span class="de-term" data-tr="Uzayda Yüzey İntegralleri ve 3B Stokes–Gauß Teoremleri">Räumliche Integralsätze</span>) ve Blatt 10+ içerikleri dersler ilerledikçe eklenecektir.</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Temel Ders Kısaltmaları &amp; Sınav Formatı Sözlüğü</div>
      <div style="font-size:13px;color:var(--text-muted)">Platformda ve sınav kağıdında karşına çıkacak tüm kısaltmaların tam açılımı</div>
    </div>
    <span class="slide-badge">SIFIR ÖN BİLGİ</span>
  </div>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>HÖMA 3 / HM3</strong><br>Höhere Mathematik III — Yüksek Matematik III</div>
    <div class="abbr-chip"><strong>WS 2026/27</strong><br>Wintersemester 2026/27 — 2026/27 Kış Dönemi</div>
    <div class="abbr-chip"><strong>Übung / KGÜ</strong><br>Großübung / Kleingruppenübung — Büyük &amp; Küçük Grup Alıştırması</div>
    <div class="abbr-chip"><strong>CCW / CW</strong><br>Counter-Clockwise (Saat Yönü Tersi, pozitif) / Clockwise (Saat Yönü)</div>
    <div class="abbr-chip"><strong>ONS</strong><br>Orthonormalsystem — Birimdik (Ortogonal + Birim Boylu) Fonksiyon Sistemi</div>
    <div class="abbr-chip"><strong>ZV</strong><br>Zufallsvariable — Rastgele Değişken (\(X : \Omega \to \mathbb{R}\))</div>
    <div class="abbr-chip"><strong>MWS</strong><br>Mittelwertsatz — Ortalama Değer Teoremi</div>
    <div class="abbr-chip"><strong>DGL</strong><br>Differentialgleichung — Diferansiyel Denklem</div>
  </div>
</div>

<div class="intuition-box">
  <strong>10 Saniyede HÖMA 3 Büyük Resmi (7 Bölüm Tek Bir Hikâyede):</strong>
  HÖMA 3 sana birbirine bağlanan dört büyük düşünce dünyası kurar:
  (1) <strong>Kap. 1 &amp; Kap. 2 (Vektör Alanları &amp; Eğri İntegralleri):</strong> Uzaydaki bir kuvvet veya elektrik alanının en dik çıkışını (\(\nabla f\)), kaynak yoğunluğunu (\(\operatorname{div}\mathbf{F}\)) ve yerel girdabını (\(\operatorname{rot}\mathbf{F}\)) ölçeriz; sonra bir parçacığı bir eğri boyunca sürüklerken yapılan işi (\(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\)) bulur ve <span class="de-term" data-tr="Poincaré Lemması">Poincaré-Lemma</span> ile ne zaman yolun hiç önemi olmadığını keşfederiz.
  (2) <strong>Kap. 3 &amp; Kap. 4 (Parametre/Çok Katlı İntegraller &amp; 2B Teoremler):</strong> Parametreye bağlı integrallerin türevini (<span class="de-term" data-tr="Leibniz Kuralı">Leibnizregel</span> &amp; <span class="de-term" data-tr="Üst Sınır Kriteri">Majorantenkriterium</span>) ve 2B/3B bölgelerdeki hacimleri (<span class="de-term" data-tr="Fubini Teoremi">Fubini</span>, <span class="de-term" data-tr="Normal Bölge">Normalbereich</span>) hesaplar, ardından <strong>2B Stokes (Green) &amp; 2B Gauß</strong> ile içerideki tüm mikro girdapların toplamını tek bir dış sınır integraline bağlarız!
  (3) <strong>Kap. 7 &amp; Kap. 8 (Fonksiyon Dizileri &amp; Fourier Serileri):</strong> Sonsuz fonksiyon toplamlarında limit ile süreklilik/integral/türevin ne zaman yer değiştireceğini (<span class="de-term" data-tr="Düzgün Yakınsaklık">gleichmäßige Konvergenz</span>, M-Test) öğrenir; bunu periyodik sinyalleri saf dalgalara (\(\cos kx, \sin kx, e^{ikx}\)) ayıran <strong>Fourier serileri</strong> ve <strong>Dirichlet çekirdeği</strong> ile zirveye taşırız.
  (4) <strong>Kap. 9 (Stokastik):</strong> Belirsizliği \(\sigma\)-cebirleri, 4 <span class="de-term" data-tr="Kavanoz / Çekiliş Modeli">Urnenmodell</span>, <strong>Bayes</strong>, ayrık/sürekli dağılımlar (Binomial, Poisson, Normal), beklenti/varyans, <span class="de-term" data-tr="Chebyshev Eşitsizliği">Tschebyschew-Ungleichung</span> ve korelasyon ile bağımsızlık arasındaki ince çizgi üzerinden kesin matematiğe dönüştürürüz!
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Tıklanabilir HÖMA 3 Çalışma Yol Haritası (19 Modül • 8 Canlı SVG Lab)</div>
      <div style="font-size:13px;color:var(--text-muted)">Bu sayfa Modül 1'dir — aşağıdaki 18 modülden dilediğine tıkla ve doğrudan çalışmaya başla</div>
    </div>
    <span class="slide-badge">19 MODÜL • 8 LAB</span>
  </div>

  <div class="grid-3">
    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 2 • Refleks</div>
      <h4 style="margin-top:0">29 Soru Tipi Dedektörü</h4>
      <p style="font-size:12.8px">Kap. 1–4, 7–9 ve Blatt 1–9 arasındaki 29 klasik sınav kalıbını ipucundan anında tanıma, 3 adımlık reçete ve el ile sağlama.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-detector')">Dedektörü Aç →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 3 • Dil &amp; Kavram</div>
      <h4 style="margin-top:0">140+ Sözlük &amp; 3D Kartlar</h4>
      <p style="font-size:12.8px">Skript'te geçen 140+ Almanca–Türkçe terim, 7 bölüm filtresi ve 3D çevirmeli etkileşimli Flashcard eğitmeni.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-glossary')">Sözlüğü Aç →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 4 • Karar Tablosu</div>
      <h4 style="margin-top:0">20 Zıt Kavram Matrisi</h4>
      <p style="font-size:12.8px">Gradient vs \(Df\), Sterngebiet vs Basit Bağlantılı, Punktweise vs Gleichmäßig, Unkorreliert vs Unabhängig net sınırları.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-compare')">20 Matrisi Aç →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 5 • Kap. 1.1–1.2 (S. 1–3)</div>
      <h4 style="margin-top:0">K1A: Jacobimatrix, Gradient &amp; Radyal</h4>
      <p style="font-size:12.8px">\(Df\), \(\nabla f=(Df)^\top\), zincir kuralı, \(\nabla r = \hat{\mathbf{e}}_r\), Coulomb potansiyeli ve Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) radyal alanlar.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k1-grad')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 6 • Kap. 1.3–1.4 (S. 4–10) • Lab 1</div>
      <h4 style="margin-top:0">K1B: Divergenz, Rotation &amp; Eichfreiheit</h4>
      <p style="font-size:12.8px">\(\operatorname{div}, \operatorname{rot}, \Delta\), \(\varepsilon_{ijk}\), Graßmann, \(\mathbf{F}^\perp\), vektör potansiyel ve <strong>Lab 1: Vektör Alanı</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k1-divrot')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 7 • Kap. 2.1–2.2 (S. 11–16) • Lab 2</div>
      <h4 style="margin-top:0">K2A: Eğri İntegralleri &amp; Hauptsatz</h4>
      <p style="font-size:12.8px">Reguläre Kurve, \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\), yeniden parametrizasyon, \(\varphi(\gamma(b))-\varphi(\gamma(a))\) ve <strong>Lab 2</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k2-kurve')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 8 • Kap. 2.3 (S. 17–20)</div>
      <h4 style="margin-top:0">K2B: Poincaré, Sterngebiet &amp; Homotopi</h4>
      <p style="font-size:12.8px">İntegrabilite koşulları, Bsp 2.12 delikli alan (\(\oint = 2\pi\)), yıldız bölge ve 2B/3B homotopi ayrımı.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k2-poincare')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 9 • Kap. 3.1–3.2 (S. 21–24)</div>
      <h4 style="margin-top:0">K3A: Parameterintegrale &amp; Leibniz</h4>
      <p style="font-size:12.8px">Sonlu/sonsuz parametre integralleri, Leibniz kuralı, Majorantenkriterium, Gamma \(\Gamma(x)\) ve Laplace.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k3-param')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 10 • Kap. 3.3–3.5 (S. 24–30) • Lab 3</div>
      <h4 style="margin-top:0">K3B: Fubini, Cavalieri &amp; Normalbereich</h4>
      <p style="font-size:12.8px">Sıra değiştirme, Cavalieri koni hacmi, 2B/3B Normalbereich, Bsp 3.22 (\(22/45\)) ve <strong>Lab 3: Dilimleyici</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k3-mehrfach')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 11 • Kap. 4 (S. 31–34) • Lab 4</div>
      <h4 style="margin-top:0">K4: Stokes 2B, Gauß 2B &amp; Planimeter</h4>
      <p style="font-size:12.8px">Pozitif sınır yönelimi (sol el kuralı), Greensche Formel, halka bölge, Planimeter alanı ve <strong>Lab 4</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k4-stokes')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 12 • Kap. 7.1–7.2 (alte 6.1–6.2) • Lab 5</div>
      <h4 style="margin-top:0">K7A: Noktasal vs Düzgün Yakınsaklık</h4>
      <p style="font-size:12.8px">\(\varepsilon\)-tüpü, Cauchy kriteri, limit–süreklilik/integral/türev değişimi ve <strong>Lab 5: \(\varepsilon\)-Tüpü Simülatörü</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k7-konv')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 13 • Kap. 7.3–7.4 (+7.5) (S. 56–60)</div>
      <h4 style="margin-top:0">K7B: M-Test, Potenzreihen &amp; \(L^2\)</h4>
      <p style="font-size:12.8px">Weierstraß M-Test, Cauchy-Hadamard yarıçapı \(R\), Banach uzayı \((C^0,\|\cdot\|_{\sup})\) ve \(L^2\) köprüsü.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k7-reihen')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 14 • Kap. 8.1–8.2 (alte 7.1–7.2)</div>
      <h4 style="margin-top:0">K8A: Fourier Polinomları &amp; Sägezahn</h4>
      <p style="font-size:12.8px">ONS \(e^{ikx}\), kompleks \(c_k\) ↔ reel \(a_k, b_k\), 5 simetri/işlem kuralı, testere dişi ve parabol örnekleri.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k8-poly')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 15 • Kap. 8.5 (+8.3) • Lab 6</div>
      <h4 style="margin-top:0">K8B: Dirichlet-Kern, Yakınsama &amp; Parseval</h4>
      <p style="font-size:12.8px">Bessel/Parseval (\(\pi^2/6\)), \(D_N(x)\), sıçrama ortalaması, Satz 8.25 (düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar) düzgün yakınsama ve <strong>Lab 6: Fourier</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k8-konv')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 16 • Kap. 9.1–9.3 (alte 8.1–8.3) • Lab 7</div>
      <h4 style="margin-top:0">K9A: \(\sigma\)-Cebir, Urnen, Bayes &amp; ZV</h4>
      <p style="font-size:12.8px">4 Urnenmodell, toplam olasılık &amp; Bayes, Binomial/Poisson/Hypergeometrisch/Normal ve <strong>Lab 7</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k9-grund')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 17 • Kap. 9.4–9.5 (alte 8.4–8.5) • Lab 8</div>
      <h4 style="margin-top:0">K9B: \(\mathbb{E}, \operatorname{Var}\), Tschebyschew &amp; 2B Normal</h4>
      <p style="font-size:12.8px">Verschiebungssatz, \(\operatorname{Cov}\), Tschebyschew, kenar yoğunlukları, korelasyon vs bağımsızlık ve <strong>Lab 8</strong>.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-k9-momente')">Modüle Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 18 • Pratik Kampı</div>
      <h4 style="margin-top:0">14 Tam Çözüm &amp; 10 Kalıp Üreteç</h4>
      <p style="font-size:12.8px">El ile sağlama kısayol kartı, 7 bölümden 14 adım adım Klausur çözümü ve sınırsız rastgele sayı üreteci.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-practice')">Pratik Kampına Git →</button>
    </div>

    <div class="card" style="margin:0;padding:14px">
      <div class="badge" style="margin-bottom:6px">Modül 19 • Sınav Simülasyonu</div>
      <h4 style="margin-top:0">35 Soruluk Klausur Denemesi</h4>
      <p style="font-size:12.8px">60 dakikalık canlı sayaç, her bölümden 5 soru (7×5=35), yanlışları filtreleme ve anında tuzak analizi.</p>
      <button class="btn primary" type="button" onclick="goSec('sec-hm3-quiz')">Denemeyi Başlat →</button>
    </div>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">HÖMA 3 Hauptklausur'da En Çok Puan Kaybettiren 24 Ölümcül Tuzak</div>
      <div style="font-size:13px;color:var(--text-muted)">1–4: Kap. 1 • 5–6: Kap. 2 • 7–10: Kap. 3 • 11–12: Kap. 4 • 13–16: Kap. 7 • 17–19: Kap. 8 • 20–24: Kap. 9</div>
    </div>
    <span class="slide-badge">24 KRİTİK TUZAK</span>
  </div>

  <div class="grid-2">
    <div class="trap-box callout danger">
      <div class="callout-title">1. \(\nabla f\) vs \(Df\) Transpoze &amp; Fiziksel Eksi İşareti (Kap. 1.1–1.2, S. 1–3)</div>
      <span class="de-term" data-tr="Jacobi Matrisi (Türev Satır Vektörü)">Jacobimatrix</span> \(Df(\mathbf{x})\) bir <strong>\(1\times n\) satır vektörüdür</strong>; <span class="de-term" data-tr="Gradyan (Sütun Vektörü)">Gradient</span> ise onun transpozesidir: \(\nabla f(\mathbf{x}) = (Df(\mathbf{x}))^\top\) (\(n\times 1\) sütun)! Matris çarpımında zincir kuralı \(D(f\circ g) = Df\cdot Dg\) satır-sütun boyutuna uyar. Ayrıca fizikte \(\mathbf{E} = -\nabla \varphi\) yazılırken matematikte \(\mathbf{F} = +\nabla \varphi\) alınır — sorudaki işareti ilk satırda kontrol et!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">2. Zentralfeld vs Radialsymmetrisch Karışıklığı (Kap. 1.2, S. 3)</div>
      \(\mathbf{F}(\mathbf{x}) = g(\mathbf{x})\mathbf{x}\) sadece <span class="de-term" data-tr="Merkezi Alan">Zentralfeld</span>'dir; katsayı \(g(\mathbf{x})\) açıya/yöne bağlıysa potansiyel alan olmak zorunda değildir! Yalnızca büyüklüğü tek başına yarıçap \(r = \|\mathbf{x}\|\)'e bağlı olan <strong>sürekli <span class="de-term" data-tr="Radyal Simetrik Alan">radialsymmetrisch</span></strong> alanlar \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r\) (Satz 1.10 — radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) kesinlikle \(\varphi(\mathbf{x}) = \int f(r)\,dr + c\) potansiyeline sahiptir.
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">3. \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) on \(\mathbb{R}^2 \setminus \{\mathbf{0}\}\) Yetmez! (Kap. 1.4 &amp; 2.3, S. 10, 18)</div>
      Klasik girdap alanı \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^\top\) için tanım kümesindeki her noktada \(\operatorname{rot}\mathbf{F} = 0\) çıkar; buna rağmen birim çember integrali \(\oint \mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\)'dır! Çünkü \(\mathbb{R}^2\setminus\{\mathbf{0}\}\) deliklidir (<span class="de-term" data-tr="Yıldız Bölge">Sterngebiet</span> veya basit bağlantılı değildir). \(\operatorname{rot}\mathbf{F}=\mathbf{0}\) sadece <strong>gerekli</strong> koşuldur, topoloji kontrolü yapmadan potansiyel ilan etme!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">4. 2B Dik Vektör \(\mathbf{F}^\perp = (-F_2, F_1)^\top\) İşaret Tuzağı (Kap. 1.4, S. 6)</div>
      \(\mathbf{F} = (F_1, F_2)^\top\) alanını saat yönünün tersine \(90^\circ\) döndüren \(\mathbf{F}^\perp = (-F_2, F_1)^\top\) için \(\operatorname{div}\mathbf{F} = \operatorname{rot}\mathbf{F}^\perp\) artı ile çıkar; fakat tersinde <strong>\(\operatorname{div}\mathbf{F}^\perp = -\operatorname{rot}\mathbf{F}\)</strong> eksi gelir! Bileşenlerin yerini veya eksi işaretini karıştıran 2B Stokes ↔ 2B Gauß geçişinde işareti kaybeder.
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">5. Eğri İntegralinde Yön Değişimi (\(\gamma^{-1}\)) &amp; \(d\mathbf{x}\) vs \(ds\) (Kap. 2.1–2.2, S. 12–13)</div>
      Vektör eğri integrali \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} = \int_a^b \mathbf{F}(\gamma(t))\cdot \dot{\gamma}(t)\,dt\) eğri ters yönde gezilirse <strong>işaret değiştirir</strong> (\(\int_{\gamma^{-1}} = -\int_\gamma\)). Skaler yay uzunluğu integrali \(\int_\gamma f\,ds = \int_a^b f(\gamma(t))\|\dot{\gamma}(t)\|\,dt\) ise hız normu pozitif olduğundan yönden bağımsızdır — ikisini birbirine karıştırma!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">6. 2B vs 3B Topoloji Tuzağı: \(\mathbb{R}^3\setminus\{\mathbf{0}\}\) Basit Bağlantılıdır! (Kap. 2.3, S. 19–20)</div>
      2B düzlemde tek bir nokta (\(\mathbf{0}\)) çıkarılınca kapalı ilmek o noktaya takılır ve bölge basit bağlantılı olmaz. 3B uzayda ise tek bir nokta çıkarıldığında (\(\mathbb{R}^3\setminus\{\mathbf{0}\}\)) her kapalı ip noktanın etrafından sıyrılıp tek noktaya büzülebilir (<strong>basit bağlantılıdır!</strong>). Buna karşılık 3B'den bir doğru (ör. \(z\)-ekseni) çıkarılırsa basit bağlantılılık bozulur!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">7. Leibniz Kuralında Alt Sınır \(\alpha'(y)\) Eksi İşareti! (Kap. 3.1, S. 22)</div>
      \(F(y) = \int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx\) türevinde tam formül: \(F'(y) = \int_{\alpha(y)}^{\beta(y)} \frac{\partial f}{\partial y}(x,y)\,dx + f(\beta(y),y)\beta'(y) \mathbf{-} f(\alpha(y),y)\alpha'(y)\). Alt sınır teriminin başındaki <strong>eksi işaretini</strong> veya zincir kuralındaki \(\alpha'(y), \beta'(y)\) çarpanlarını unutmak en sık puan kaybıdır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">8. Uneigentliches Parameterintegral — Majorante Olmadan Türev Yasağı (Kap. 3.2, S. 22–24)</div>
      \(F(x) = \int_0^\infty \frac{\sin(tx)}{t}\,dt\) örneğinde (Bsp 3.4) integrand her \((x,t)\)'de sürekli olduğu hâlde \(F(x) = \frac{\pi}{2}\operatorname{sgn}(x)\) sonucu \(x=0\)'da <strong>sıçrama yapar</strong>! Sonsuz aralıkta süreklilik veya türevi integral içine almak için \(x_0\) komşuluğunda \(x\)'ten bağımsız integrallenebilir bir <span class="de-term" data-tr="Üst Sınır Fonksiyonu">Majorante</span> \(g(t)\) (\(\int g(t)\,dt < \infty\)) göstermek zorunludur (Satz 3.5).
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">9. Fubini'de Değişken Sınırların İntegral Sırası Tuzağı (Kap. 3.3–3.5, S. 25–28)</div>
      Çok katlı integralin sonucu bir <strong>sayı</strong> olmalıdır; bu yüzden en dıştaki integralin sınırları asla değişkene bağlı olamaz — <strong>dış sınırlar her zaman SABİT sayılardır</strong>! \(\int_0^1 \int_y^1 f(x,y)\,dx\,dy\) integralinde \(dx\) ile \(dy\)'nin yerini sadece sınırları kopyalayarak değiştirmek kesinlikle yanlıştır; bölgeyi çizip yeni sınırları okuman şarttır.
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">10. Normalbereich Typ I vs Typ II &amp; Alt/Üst Sınır Sırası (Kap. 3.5, S. 27–29)</div>
      <strong>Typ I</strong> yatay dilimdir (\(y \in [c,d]\) sabit, \(\varphi_1(y) \le x \le \varphi_2(y) \Rightarrow dx\,dy\)); <strong>Typ II</strong> dikey dilimdir (\(x \in [a,b]\) sabit, \(\alpha(x) \le y \le \beta(x) \Rightarrow dy\,dx\)). Daire sınırında alt sınır her zaman <strong>\(-\sqrt{R^2-x^2}\)</strong>, üst sınır <strong>\(+\sqrt{R^2-x^2}\)</strong> olmalıdır; yerleri karışırsa integral işareti eksi döner!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">11. 2B Stokes Yönelimi: Sol El Kuralı &amp; Halka İç Sınırı (Kap. 4.1, S. 31–32)</div>
      Satz 4.3'teki (düzlemde Stokes teoremi: \(\iint_D \operatorname{rot}\mathbf{F}\,dx\,dy = \oint_{\partial D} \mathbf{F}\cdot d\mathbf{x}\)) pozitif yönelimde \(\partial D\) üzerinde yürürken bölge \(D\) daima <strong>SOL tarafında</strong> kalır! Tek parçalı bir bölgede bu saat yönünün tersidir (CCW); ancak ortası delik bir <span class="de-term" data-tr="Halka Bölge">Ringgebiet</span> için dış çember <strong>CCW</strong>, iç çember ise <strong>CW (saat yönünde)</strong> dönmek zorundadır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">12. Planimeter Alan Formülünde \(\frac{1}{2}\) Çarpanı Tuzağı (Kap. 4.2, S. 33–34)</div>
      \(\mathbf{F}(x,y) = (-y, x)^\top\) seçildiğinde \(\operatorname{rot}\mathbf{F} = \frac{\partial x}{\partial x} - \frac{\partial (-y)}{\partial y} = 1 - (-1) = \mathbf{2}\) çıkar! Bu yüzden alan formülü \(|D| = \mathbf{\frac{1}{2}}\oint_{\partial D} (x\,dy - y\,dx)\)'tir. \(\frac{1}{2}\) faktörünü unutan elips veya kapalı eğri alanını tam 2 kat fazla hesaplar!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">13. Punktweise vs Gleichmäßig: \(f_n(x) = x^n\) Üzerinde \([0,1]\) Tuzağı (Kap. 7.1, S. 53–54)</div>
      \(x \in [0,1]\) aralığında \(f_n(x) = x^n\) her tekil noktada yakınsar (\(x \in [0,1)\)'de \(0\), \(x=1\)'de \(1\)); ancak limit fonksiyonu \(x=1\)'de süreksizdir ve \(\sup_{x\in[0,1]}|f_n(x)-f(x)| = 1 \not\to 0\) olduğundan <strong>düzgün yakınsak değildir</strong>! Yalnızca \(r < 1\) için \([0,r]\) üzerinde düzgün yakınsar (\(\|f_n\|_{\sup} = r^n \to 0\)).
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">14. Limit–Türev Değişimi İçin \(f_n'\)'in Düzgün Yakınsaklığı Şarttır! (Kap. 7.2, S. 55)</div>
      \(f_n(x) = \frac{\sin(nx)}{n}\) dizisi \(f \equiv 0\) fonksiyonuna düzgün yakınsar (\(\|f_n\|_{\sup} = \frac{1}{n} \to 0\)), fakat \(f_n'(x) = \cos(nx)\) limiti bile yoktur! Satz 7.8 (limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\)) uyarınca \((\lim f_n)' = \lim f_n'\) yazabilmek için <strong>türev dizisi \(f_n'\)'in düzgün yakınsaması</strong> ve en az bir \(x_0\) noktasında \(f_n(x_0)\)'ın yakınsaması gerekir!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">15. Kuvvet Serisi Sınırı \(|z - z_0| = R\) Belirsizliği (Kap. 7.3, S. 56–57)</div>
      Cauchy-Hadamard formülü \(R = \frac{1}{\limsup |a_k|^{1/k}}\) yalnızca \(|z-z_0| < R\) içini ve \(|z-z_0| > R\) dışını belirler; tam <strong>\(|z-z_0| = R\) çemberi (veya reelde \(x_0 \pm R\) uçları) hakkında hiçbir karar vermez</strong>! Her iki uç noktayı sayısal seri testleriyle (Leibniz, \(p\)-serisi vb.) ayrı ayrı incelemek zorundasın!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">16. \(L^2\)-Normu Sıfır \(\not\Rightarrow\) Noktasal Sıfır (Halbnorm Tuzağı) (Kap. 7.5, S. 58–59)</div>
      \(\|f\|_2 = \sqrt{\frac{1}{b-a}\int_a^b |f(x)|^2\,dx} = 0\) olması, fonksiyonun her noktada \(0\) olduğu anlamına gelmez: sonlu sayıda noktada değeri \(5\) olan bir fonksiyonun da \(L^2\)-normu \(0\)'dır! Bu yüzden \(\|\cdot\|_2\) genel fonksiyonlarda kesin pozitifliği sağlamayan bir <span class="de-term" data-tr="Yarı Norm">Halbnorm</span>'dur; gerçek norm ancak \(C^0\) veya denklik sınıfları \(L^2\) üzerinde elde edilir.
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">17. Fourier Reel Formunda \(\frac{a_0}{2}\) vs Kompleks \(c_0\) Tuzağı (Kap. 8.1, S. 62)</div>
      Skript tanımında tüm \(k \ge 0\) için tek tip katsayı \(a_k = \frac{1}{\pi}\int_0^{2\pi} f(x)\cos(kx)\,dx\) kullanılır; \(k=0\)'da \(\cos 0 = 1\) olduğundan ortalama değerin <strong>2 katı</strong> çıkar! Bu yüzden Fourier serisi daima <strong>\(\frac{a_0}{2}\)</strong> ile başlar (\(c_0 = \frac{a_0}{2}\)). Bölü \(2\)'yi unutan sabit terimi iki kat büyük yazar!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">18. Kompleks ↔ Reel Fourier Geçişinde \(b_k = -2\operatorname{Im}(c_k)\) Eksi İşareti! (Kap. 8.1, S. 62)</div>
      \(c_k = \frac{1}{2}(a_k - ib_k)\) (\(k \ge 1\)) ve \(c_{-k} = \frac{1}{2}(a_k + ib_k)\) olduğundan reel bir fonksiyon için \(a_k = c_k + c_{-k} = 2\operatorname{Re}(c_k)\) iken <strong>\(b_k = i(c_k - c_{-k}) = -2\operatorname{Im}(c_k)\)</strong> olur! Eksi işaretini kaçıran tüm \(\sin(kx)\) bileşenlerini ters yazar.
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">19. Fourier Noktasal Limit \(\frac{1}{2}(f(x^+)+f(x^-))\) &amp; \(f(0)=f(2\pi)\) Periyodiklik Şartı (Kap. 8.5, S. 73–75)</div>
      Parçalı \(C^1\) fonksiyonun Fourier serisi sıçrama noktalarında sol ve sağ limitin aritmetik ortalaması \(\frac{1}{2}(f(x^+)+f(x^-))\)'e yakınsar (Satz 8.21 — noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)). Düzgün yakınsama için (Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar) sadece \([0,2\pi]\) içinde sürekli olmak yetmez: periyodik uzantıda uç noktada basamak doğmaması için <strong>\(f(0) = f(2\pi)\)</strong> (veya \([-\pi,\pi]\)'de \(f(-\pi)=f(\pi)\)) şarttır!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">20. Urnenmodell (iii) vs (iv): Geri Koymalı Sırasız Çekim Tuzağı (Kap. 9.1, S. 82–83)</div>
      \(n\) nesneden \(k\) çekimde sıra önemsiz + geri koymasız (iii) \(\binom{n}{k}\)'dır. Sıra önemsiz + <strong>geri koymalı (iv)</strong> durumda ise \(n^k/k!\) yazmak büyük hatadır (tekrarlı dizilişler \(k!\) kez sayılmaz!). Doğru sayı yıldız-çubuk bijeksiyonu ile <strong>\(\binom{n+k-1}{k}\)</strong> olur (ör. \(k\). mertebe kısmi türev sayısı, Bsp 9.7).
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">21. İkili Bağımsızlık (\(\text{paarweise}\)) \(\neq\) Toplu Bağımsızlık! (Kap. 9.2, S. 86)</div>
      Üç veya daha fazla olayın (<span class="de-term" data-tr="Karşılıklı / Toplu Bağımsızlık">Unabhängigkeit vieler Ereignisse</span>) bağımsız olması için her ikilinin \(\mathbb{P}(A_i\cap A_j)=\mathbb{P}(A_i)\mathbb{P}(A_j)\) sağlaması YETMEZ; üçlü ve tüm alt küme kesişimleri için de \(\mathbb{P}\!\left(\bigcap_{i\in I} A_i\right) = \prod_{i\in I}\mathbb{P}(A_i)\) sağlanmalıdır (Def. 9.13 — çoklu olay bağımsızlığı: her sonlu alt küme için \(\mathbb{P}(\bigcap A_{i_r}) = \prod \mathbb{P}(A_{i_r})\))!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">22. Bayes Paydasında Toplam Olasılık &amp; \(\mathbb{P}(A\mid B)\) vs \(\mathbb{P}(B\mid A)\) (Kap. 9.2, S. 86–87)</div>
      "Hasta iken test pozitif" \(\mathbb{P}(T^+\mid H)\) ile "test pozitif iken hasta" \(\mathbb{P}(H\mid T^+)\) tamamen farklıdır! Bayes kuralında \(\mathbb{P}(B_k\mid A) = \frac{\mathbb{P}(A\mid B_k)\mathbb{P}(B_k)}{\sum_j \mathbb{P}(A\mid B_j)\mathbb{P}(B_j)}\) paydasına olay uzayını parçalayan <strong>tüm</strong> ayrık \(B_j\) dallarını (<span class="de-term" data-tr="Toplam Olasılık Yasası">Gesetz der totalen Wahrscheinlichkeit</span>) eksiksiz koy!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">23. Sürekli ZV'de \(\mathbb{P}(X=x)=0\) &amp; \(\operatorname{Var}(X+Y)\)'de \(2\operatorname{Cov}(X,Y)\) (Kap. 9.3–9.4, S. 90, 95)</div>
      Mutlak sürekli bir ZV'de her tekil nokta için \(\mathbb{P}(X=x) = \int_x^x f_X(t)\,dt = \mathbf{0}\)'dır; bu yüzden \(<\) ile \(\le\) fark etmez ve yoğunluk \(f_X(x)\) bir olasılık olmayıp \(1\)'den büyük çıkabilir. Ayrıca genel toplam varyansı \(\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + \mathbf{2\operatorname{Cov}(X,Y)}\)'dir — \(2\operatorname{Cov}\) terimi sadece korelasyonsuz/bağımsız durumda düşer!
    </div>

    <div class="trap-box callout danger">
      <div class="callout-title">24. Tschebyschew (\(\lambda \le \sigma\) Aşikarlığı) &amp; Unkorreliert \(\neq\) Unabhängig! (Kap. 9.4–9.5, S. 95–98)</div>
      Tschebyschew sınırında \(\mathbb{P}(|X-\mu|\ge \lambda) \le \frac{\sigma^2}{\lambda^2}\): eğer \(\lambda \le \sigma\) ise \(\frac{\sigma^2}{\lambda^2} \ge 1\) olur ve bilgi vermez (her olasılık zaten \(\le 1\)'dir!). Ayrıca \(\operatorname{Cov}(X,Y)=0\) (<span class="de-term" data-tr="Korelasyonsuz">unkorreliert</span>) yalnızca doğrusal ilişki olmadığını gösterir — <strong>bağımsızlık anlamına GELMEZ</strong> (Bsp 9.42 veya \(Y=X^2\) karşı örneği; bağımsız \(\implies\) korelasyonsuz yönü ise daima geçerlidir!).
    </div>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-hm3-overview" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 2: SORU TİPİ DEDEKTÖRÜ (29 KLASİK HÖMA 3 KALIBI — KAP. 1–4, 7–9 + BLATT 1–9)
============================================================================ */
window.SECTIONS['sec-hm3-detector'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">29 Klasik HÖMA 3 Sınav Kalıbı (Kap. 1–4, 7–9 + Blatt 1–9)</span>
    <span class="hero-tag">Gör → Anında Tanı → Doğru Modüle Atla</span>
    <span class="hero-tag">Hesap Makinesiz El İle Sağlama İpuçları</span>
  </div>
  <h1>Soru Tipi Dedektörü: Klausur'da Soruyu Görür Görmez Ne Yapacaksın?</h1>
  <p>HÖMA 3 sınavında sayılar ve fonksiyonlar değişir ama <strong>29 temel soru kalıbı</strong> her dönem aynı mantıkla gelir! Kap. 1'deki radyal alanlar ve \(\operatorname{div}/\operatorname{rot}\) kimliklerinden Kap. 2 Poincaré testine, Kap. 3 Leibniz–Majorante–Fubini–Schwerpunkt'tan Kap. 4 Stokes/Planimeter'e, Kap. 7–8 düzgün yakınsaklık/Fourier/Faltung/Gibbs'ten Kap. 9 Urnen–Bayes–Borel–Cantelli–Pólya–Ziegenproblem'e kadar soruda gördüğün ipucunu seç, 3 adımlık refleks reçetesini gör ve ilgili modüle atla.</p>
</div>

<div class="intuition-box">
  <strong>Neden Dedektör Hesap Makinesiz Sınavda Hayat Kurtarır?</strong>
  90–120 dakikalık hesap makinesiz bir RWTH <span class="de-term" data-tr="Dönem Sonu Yazılı Sınavı">Hauptklausur</span>'da puan kaybının yarısı "Acaba burada doğrudan eğri integrali mi, yoksa 2B Stokes mu, yoksa potansiyel mi kuracaktım?" tereddüdüyle zamanın erimesinden kaynaklanır. Aşağıdaki <strong>29 soru kalıbının</strong> her birinde önce <em>soru işaretini (ipucunu)</em>, sonra <em>adım adım reçeteyi</em>, <em>sınav tuzağını</em>, <em>el ile sağlama testini</em> ve tek tıkla konuya atlama düğmesini bulacaksın.
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">İnteraktif HÖMA 3 Soru Tipi Dedektörü (29 Kalıp)</div>
      <div style="font-size:13px;color:var(--text-muted)">Bölüm kategorisi seç veya soruda gördüğün kelimeyi/teoremi ara (ör. Poincaré, Leibniz, Fubini, Schwerpunkt, Planimeter, M-Test, Faltung, Gibbs, Borel–Cantelli, Pólya, Ziegenproblem)</div>
    </div>
    <span class="slide-badge">29 KLAUSUR KALIBI</span>
  </div>
  <div id="detector-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-hm3-detector" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
