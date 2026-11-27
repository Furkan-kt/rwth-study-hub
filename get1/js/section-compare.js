window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION: ZIT & İLİŞKİLİ KAVRAMLAR KARŞILAŞTIRMA MATRİSİ + KARAR REHBERİ
============================================================================ */
window.SECTIONS['sec-compare'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">⚖️ Gegenüberstellung (Karşılaştırma)</span>
    <span class="hero-tag">🧠 Zıt & Karıştırılan Kavramlar</span>
    <span class="hero-tag">🧭 Sınav Anı Karar Ağacı & Son 15 Dk Kontrolü</span>
  </div>
  <h1>Zıt & İlişkili Kavramlar Karşılaştırma Tabloları + Sınav Karar Rehberi</h1>
  <p>İnsan beyni kavramları tek tek ezberlemek yerine <strong>zıddıyla yan yana</strong> görünce 3 kat daha kalıcı öğrenir! İşte RWTH GET1 LSK'da birbirine en çok karıştırılan <strong>12 kavram çiftinin</strong> eksiksiz karşılaştırma matrisi ve sınav anında soruyu görür görmez ne yapacağını söyleyen karar rehberi.</p>
</div>

<!-- 1. VZS vs EZS & STROM vs SPANNUNG -->
<div class="card">
  <div class="card-header">
    <div><div class="card-title">1. VZS ↔ EZS ve Akım ↔ Gerilim ↔ Potansiyel</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">ET1 Temelleri</span>
      <button class="done-toggle" data-done="sec-compare">☐ Tamamlandı</button>
    </div>
  </div>

  <h3>A) VZS (Verbraucherzählpfeilsystem) ↔ EZS (Erzeugerzählpfeilsystem)</h3>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Özellik</th><th>VZS — Verbraucherzählpfeilsystem (Tüketici)</th><th>EZS — Erzeugerzählpfeilsystem (Üreteç)</th></tr></thead>
      <tbody>
        <tr><td><strong>Ok Yönleri (\(U\) ve \(I\))</strong></td><td><strong>AYNI</strong> yönde (ikisi de aşağı veya ikisi de yukarı)</td><td><strong>ZIT</strong> yönde (biri aşağıysa diğeri yukarı!)</td></tr>
        <tr><td><strong>Hangi Elemanlarda?</strong></td><td>Pasif yükler: Direnç (\(R\)), Kondansatör (\(C\)), Bobin (\(L\))</td><td>Aktif kaynaklar: Gerilim kaynağı (\(U_0\)), Akım kaynağı (\(I_0\))</td></tr>
        <tr><td><strong>Ohm Yasası</strong></td><td>\(U = \mathbf{+}\,R\cdot I\)</td><td><em>(Dirence EZS konursa \(U = -R\cdot I\) olur — tavsiye edilmez!)</em></td></tr>
        <tr><td><strong>Güç \(P = U\cdot I > 0\) ise</strong></td><td>Eleman güç <strong>HARCAR</strong> (Verbraucher, örn. ısıya dönüşür)</td><td>Eleman güç <strong>ÜRETİR</strong> (Erzeuger, devreye enerji verir)</td></tr>
        <tr><td><strong>Güç \(P = U\cdot I < 0\) ise</strong></td><td>Eleman aslında güç <strong>ÜRETİYORDUR</strong> (Aufgabe 14.9 \(I_1<0\) şarj cihazı!)</td><td>Kaynak aslında güç <strong>HARCIYORDUR</strong> (örn. şarj olan akü!)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>B) Strom (Akım) ↔ Spannung (Gerilim) ↔ Potential (Potansiyel)</h3>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Özellik</th><th>Elektrischer Strom (\(I\))</th><th>Elektrische Spannung (\(U\))</th><th>Elektrisches Potential (\(\Phi\))</th></tr></thead>
      <tbody>
        <tr><td><strong>Türkçe & Birim</strong></td><td>Akım — Ampere (\(\text{A} = \text{C/s}\))</td><td>Gerilim (Potansiyel Farkı) — Volt (\(\text{V}\))</td><td>Potansiyel — Volt (\(\text{V} = \text{J/C}\))</td></tr>
        <tr><td><strong>Doğru Almanca Fiil!</strong></td><td><strong>fließt <u>durch</u></strong> ein Bauteil (İçinden AKAR)</td><td><strong>fällt <u>über</u></strong> ein Bauteil <strong>ab</strong> / liegt an (Üzerinde DÜŞER)</td><td><strong>herrscht <u>an</u></strong> einem Punkt (Bir noktada BULUNUR)</td></tr>
        <tr><td><strong>Kaç Nokta Gerekir?</strong></td><td>Tek bir tel kesiti</td><td><strong>İki nokta arası fark:</strong> \(U_{AB} = \Phi_A - \Phi_B\)</td><td><strong>Tek nokta</strong> (seçilen Masse \(\Phi_0=0\)'a göre)</td></tr>
        <tr><td><strong>Ölçü Aleti Bağlantısı</strong></td><td>Amperemeter — <strong>SERİ</strong> (\(R_A \to 0\))</td><td>Voltmeter — <strong>PARALEL</strong> (\(R_V \to \infty\))</td><td>Voltmeter: nokta ile Masse (\(\Phi_0\)) arasına</td></tr>
        <tr><td><strong>Su Borusu Analojisi</strong></td><td>Borudan geçen su debisi (L/s)</td><td>İki nokta arasındaki basınç farkı (\(\Delta p\))</td><td>Tek bir noktanın deniz seviyesine göre yüksekliği</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 2. WIDERSTAND vs LEITWERT vs KONDENSATOR -->
<div class="card">
  <div class="card-header">
    <div class="card-title">2. Direnç (\(R\)) ↔ İletkenlik (\(G\)) ↔ Kondansatör (\(C\)) — TAM TERS KURALLAR!</div>
    <span class="slide-badge">A. 9, 12, 13</span>
  </div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Özellik</th><th>Widerstand (\(R\), Direnç)</th><th>Leitwert (\(G = 1/R\), İletkenlik)</th><th>Kondensator (\(C\), Sığa)</th></tr></thead>
      <tbody>
        <tr><td><strong>SI Birimi</strong></td><td>Ohm (\(\Omega = \text{V/A}\))</td><td>Siemens (\(\text{S} = 1/\Omega = \text{A/V}\), eski: Mho \(\mho\))</td><td>Farad (\(\text{F} = \text{C/V} = \text{As/V}\))</td></tr>
        <tr><td><strong>Seri Bağlantı (Reihe)</strong></td><td>\(R_{\text{ges}} = R_1 + R_2\) (<strong>Toplanır!</strong>)</td><td>\(\dfrac{1}{G_{\text{ges}}} = \dfrac{1}{G_1} + \dfrac{1}{G_2}\) (Ters toplam)</td><td>\(\dfrac{1}{C_{\text{ges}}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} \Rightarrow \dfrac{C_1 C_2}{C_1+C_2}\) (<strong>Ters!</strong>)</td></tr>
        <tr><td><strong>Paralel Bağlantı</strong></td><td>\(\dfrac{1}{R_{\text{ges}}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} \Rightarrow \dfrac{R_1 R_2}{R_1+R_2}\)</td><td>\(G_{\text{ges}} = G_1 + G_2\) (<strong>Toplanır!</strong>)</td><td>\(C_{\text{ges}} = C_1 + C_2\) (<strong>Toplanır!</strong>)</td></tr>
        <tr><td><strong>\(n\) Eşit Eleman</strong></td><td>Seri: \(nR\) &nbsp;|&nbsp; Paralel: \(R/n\)</td><td>Seri: \(G/n\) &nbsp;|&nbsp; Paralel: \(nG\)</td><td>Seri: \(C/n\) &nbsp;|&nbsp; Paralel: \(nC\)</td></tr>
        <tr><td><strong>Tahminde Baskın Değer</strong></td><td>Seride <strong>EN BÜYÜK</strong>, paralelde <strong>EN KÜÇÜK</strong></td><td>Seride <strong>EN KÜÇÜK</strong>, paralelde <strong>EN BÜYÜK</strong></td><td>Seride <strong>EN KÜÇÜK</strong>, paralelde <strong>EN BÜYÜK</strong> (A.9.4!)</td></tr>
        <tr><td><strong>Enerji Davranışı</strong></td><td>Enerjiyi <strong>ISIYA</strong> çevirir (\(P=I^2 R\))</td><td>\(P = G\cdot U^2\) (ısıya çevirir)</td><td>Enerjiyi <strong>E-ALANDA DEPOLAR</strong> (\(W=\frac{1}{2}CU^2\))</td></tr>
      </tbody>
    </table>
  </div>

  <h3>Kondansatör Dinamiği: İki Kritik Karşılaştırma (Aufgabe 9.5 vs. 9.6)</h3>
  <div class="grid-2">
    <div class="table-wrap" style="margin:0">
      <table>
        <thead><tr><th>DC Durumu</th><th>\(t = 0^+\) (Boş, Anahtar Yeni Kapandı)</th><th>\(t \to \infty\) (Stationärer Endzustand)</th></tr></thead>
        <tbody>
          <tr><td><strong>Eşdeğer Devre</strong></td><td><strong>Kurzschluss</strong> (Kısa Devre!)</td><td><strong>Leerlauf</strong> (Açık Devre!)</td></tr>
          <tr><td><strong>Gerilim \(U_C\)</strong></td><td>\(0\,\text{V}\) (sıçrayamaz!)</td><td>Maksimum (\(U_{\text{end}}\))</td></tr>
          <tr><td><strong>Akım \(I_C\)</strong></td><td>Maksimum (\(U_i/R_i\))</td><td>\(\mathbf{0\,\text{A}}\)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="table-wrap" style="margin:0">
      <table>
        <thead><tr><th>Şarj Kaynağı</th><th>Gerilim Kaynağı + \(R\) (A.9.5)</th><th>İdeal Sabit Akım \(I\) (A.9.6)</th></tr></thead>
        <tbody>
          <tr><td><strong>\(u_C(t)\) Eğrisi</strong></td><td><strong>Eksponansiyel:</strong> \(U_{\text{end}}(1-e^{-t/\tau})\)</td><td><strong>Doğrusal (Rampa):</strong> \(\dfrac{I}{C}\cdot t\)</td></tr>
          <tr><td><strong>\(i_C(t)\) Eğrisi</strong></td><td>Eksponansiyel azalır: \(I_0 e^{-t/\tau}\)</td><td><strong>Sabit:</strong> \(I = \text{const.}\)</td></tr>
          <tr><td><strong>Zaman Sabiti</strong></td><td>\(\tau = R_{\text{ers}}\cdot C\) (\(5\tau \approx\) dolu)</td><td>\(\tau\) yok — sonsuza dek doğrusal artar!</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- 3. KAYNAKLAR, ÖLÇÜ ALETLERİ & BÖLÜCÜLER -->
<div class="card">
  <div class="card-header">
    <div class="card-title">3. İdeal Kaynaklar, Ölçü Aletleri & Bölücüler Karşılaştırması</div>
    <span class="slide-badge">A. 6, 15, 16, 17</span>
  </div>

  <div class="grid-2">
    <div class="table-wrap" style="margin:0">
      <table>
        <thead><tr><th>Özellik</th><th>Ideale Spannungsquelle (\(U_0\))</th><th>Ideale Stromquelle (\(I_0\))</th></tr></thead>
        <tbody>
          <tr><td><strong>DIN Sembolü</strong></td><td>Çizgi tele <strong>PARALEL</strong> (içinden geçer)</td><td>Çizgi tele <strong>DİK</strong> (kesen çubuk)</td></tr>
          <tr><td><strong>Sabit Tuttuğu</strong></td><td>Gerilim \(U = U_0\) (akımdan bağımsız)</td><td>Akım \(I = I_0\) (gerilimden bağımsız)</td></tr>
          <tr><td><strong>İç Direnci \(R_i\)</strong></td><td>\(R_i = \mathbf{0\,\Omega}\)</td><td>\(R_i \to \mathbf{\infty}\)</td></tr>
          <tr><td><strong>YASAK Durum!</strong></td><td><strong>Kurzschluss</strong> (Kısa devre: \(I\to\infty\))</td><td><strong>Leerlauf</strong> (Açık devre: \(U\to\infty\))</td></tr>
          <tr><td><strong>Sıfırlanırsa (0)</strong></td><td>\(U_0 = 0\,\text{V} \equiv\) <strong>Kurzschluss</strong> (Düz tel!)</td><td>\(I_0 = 0\,\text{A} \equiv\) <strong>Leerlauf</strong> (Kopuk tel!)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="table-wrap" style="margin:0">
      <table>
        <thead><tr><th>Özellik</th><th>Amperemeter (Akımölçer)</th><th>Voltmeter (Gerilimölçer)</th></tr></thead>
        <tbody>
          <tr><td><strong>Bağlantı Şekli</strong></td><td><strong>Reihenschaltung (SERİ)</strong></td><td><strong>Parallelschaltung (PARALEL)</strong></td></tr>
          <tr><td><strong>İdeal İç Direnç</strong></td><td>\(R_A = \mathbf{0\,\Omega}\) (gerilim düşürmemeli)</td><td>\(R_V \to \mathbf{\infty}\) (akım çekmemeli)</td></tr>
          <tr><td><strong>Yanlış Bağlanırsa</strong></td><td>Paralel bağlanırsa <strong>KISA DEVRE</strong> (sigorta atar!)</td><td>Seri bağlanırsa <strong>DEVREYİ KESER</strong> (\(I\approx 0\))</td></tr>
          <tr><td><strong>İdeal Kaynakta</strong></td><td>\(I_0\) ile doğrudan seri konur</td><td>\(U_0\) ile doğrudan paralel konur</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <h3>Spannungsteiler (Gerilim Bölücü) ↔ Stromteiler (Akım Bölücü)</h3>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Özellik</th><th>Unbelasteter Spannungsteiler (Yüksüz)</th><th>Belasteter Spannungsteiler (Yüklü)</th><th>Stromteiler (Akım Bölücü)</th></tr></thead>
      <tbody>
        <tr><td><strong>Bağlantı</strong></td><td>\(R_1, R_2\) seri, çıkış boş (\(I_{\text{out}}=0\))</td><td>\(R_2\)'ye paralel yük \(R_L\) bağlı!</td><td>\(R_1 \parallel R_2\) paralel kollar</td></tr>
        <tr><td><strong>Formül</strong></td><td>\(U_2 = U_0\cdot\dfrac{\mathbf{R_2}}{R_1+R_2}\) (Doğru orantı)</td><td>Önce \(R_{2L}=R_2\parallel R_L\), sonra \(U_2=U_0\dfrac{R_{2L}}{R_1+R_{2L}}\)</td><td>\(I_1 = I_0\cdot\dfrac{\mathbf{R_2}}{R_1+R_2}\) (<strong>TERS orantı!</strong>)</td></tr>
        <tr><td><strong>Kritik Tuzak!</strong></td><td>Yük bağlanırsa bu formül BOZULUR!</td><td>Yük bağlanınca \(U_2\) daima <strong>AZALIR</strong> (A.6.5)</td><td>Kolda gerilim kaynağı varsa <strong>GEÇERSİZ</strong> (A.15.2)!</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 4. MATEMATİK ZIT & İLİŞKİLİ KAVRAMLAR -->
<div class="card">
  <div class="card-header">
    <div class="card-title">4. Matematik: Kompleks Formlar, Vektör Çarpımları, Matris & Topoloji</div>
    <span class="slide-badge">G1 M1, M2, Z1</span>
  </div>

  <h3>A) Komplexe Zahlen: Kartesische Form ↔ Polarform & DEG ↔ RAD</h3>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Özellik</th><th>Kartesische Form (\(\underline{z} = x + jy\))</th><th>Polarform (\(\underline{z} = r\cdot e^{j\alpha}\))</th></tr></thead>
      <tbody>
        <tr><td><strong>En Kolay İşlemler</strong></td><td><strong>Toplama (+) ve Çıkarma (−)</strong></td><td><strong>Çarpma (\(\cdot\)), Bölme (\(/\)), Üs Alma (\(z^n\))</strong></td></tr>
        <tr><td><strong>Eşlenik (\(\underline{z}^*\))</strong></td><td>\(x - jy\) (sanal kısmın işareti değişir)</td><td>\(r\cdot e^{-j\alpha}\) (açının işareti değişir)</td></tr>
        <tr><td><strong>Dönüşüm</strong></td><td>Polar'dan: \(x=r\cos\alpha,\; y=r\sin\alpha\)</td><td>Kart.'dan: \(r=\sqrt{x^2+y^2},\; \alpha=\tan^{-1}(y/x)\) <strong>(+Q2/Q3 düzelt!)</strong></td></tr>
        <tr><td><strong>Casio Dönüştürme</strong></td><td><span class="key shift">SHIFT</span> <span class="key">2</span> <span class="key">4</span> (<code>▶a+bi</code>)</td><td><span class="key shift">SHIFT</span> <span class="key">2</span> <span class="key">3</span> (<code>▶r∠θ</code> — 4 bölgeyi otomatik bulur!)</td></tr>
      </tbody>
    </table>
  </div>

  <h3>B) Skalarprodukt (\(\vec{a}\cdot\vec{b}\)) ↔ Kreuzprodukt (\(\vec{a}\times\vec{b}\))</h3>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Özellik</th><th>Skalarprodukt (\(\vec{a}\cdot\vec{b}\))</th><th>Kreuzprodukt (\(\vec{a}\times\vec{b}\))</th></tr></thead>
      <tbody>
        <tr><td><strong>Tanımlı Boyut</strong></td><td>Her boyut (\(\mathbb{R}^2, \mathbb{R}^3, \dots, \mathbb{R}^n\))</td><td><strong>YALNIZCA \(\mathbb{R}^3\)</strong> (3 Boyut!)</td></tr>
        <tr><td><strong>Sonuç Türü</strong></td><td><strong>Tek bir SAYI (Skalar)</strong></td><td><strong>Yeni bir 3D VEKTÖR</strong> (hem \(\vec{a}\) hem \(\vec{b}\)'ye DİK!)</td></tr>
        <tr><td><strong>Sıra (Kommutativität)</strong></td><td><strong>Değişmeli:</strong> \(\vec{a}\cdot\vec{b} = \vec{b}\cdot\vec{a}\)</td><td><strong>Antisimetrik:</strong> \(\vec{a}\times\vec{b} = -(\vec{b}\times\vec{a})\)</td></tr>
        <tr><td><strong>Ne Zaman 0 Olur?</strong></td><td>Vektörler <strong>DİK (Orthogonal, \(90^\circ\))</strong> ise!</td><td>Vektörler <strong>PARALEL (\(0^\circ\) veya \(180^\circ\))</strong> ise!</td></tr>
        <tr><td><strong>Casio (<code>MODE 8</code>)</strong></td><td><code>VctA</code> <span class="key shift">SHIFT</span> <span class="key">5</span> <span class="key">7</span>(<code>Dot</code>) <code>VctB</code></td><td><code>VctA</code> <span class="key">×</span> <code>VctB</code></td></tr>
      </tbody>
    </table>
  </div>

  <h3>C) Matris & Determinant Kuralları + Ağ Topolojisi + Akım Hızı Tuzağı</h3>
  <div class="grid-2">
    <div class="table-wrap" style="margin:0">
      <table>
        <thead><tr><th>Matris Kavramı</th><th>Durum A</th><th>Zıddı / Durum B</th></tr></thead>
        <tbody>
          <tr><td><strong>Terslenebilirlik</strong></td><td>\(\mathbf{\det(A) \neq 0}\): \(A^{-1}\) <strong>VAR</strong>, tek çözüm!</td><td>\(\mathbf{\det(A) = 0}\): \(A^{-1}\) <strong>YOK</strong> (singüler!)</td></tr>
          <tr><td><strong>Determinant Yöntemi</strong></td><td><strong>Sarrus:</strong> SADECE \(3\times 3\)!</td><td><strong>Laplace:</strong> Her \(n\times n\) (özellikle \(4\times 4\)!)</td></tr>
          <tr><td><strong>Vektör Çarpım Sırası</strong></td><td>\(A\vec{x}\): Sütun vektör <strong>SAĞDAN</strong></td><td>\(\vec{x}^T A\): Satır vektör <strong>SOLDAN</strong></td></tr>
          <tr><td><strong>Açı Birimi</strong></td><td><strong>Gradmaß (DEG):</strong> \(180^\circ\), Casio <code>D</code></td><td><strong>Bogenmaß (RAD):</strong> \(\pi\), Casio <code>R</code></td></tr>
        </tbody>
      </table>
    </div>
    <div class="table-wrap" style="margin:0">
      <table>
        <thead><tr><th>ET1 Kavramı</th><th>Durum A</th><th>Zıddı / İlişkili Durum B</th></tr></thead>
        <tbody>
          <tr><td><strong>Ağ Topolojisi (A.14)</strong></td><td><strong>Baum (Ağaç):</strong> \(k-1\) dal, döngüsüz</td><td><strong>Sehnen (Kirişler):</strong> \(z-(k-1)\) dal → KVL verir!</td></tr>
          <tr><td><strong>Denklem Kaynağı</strong></td><td><strong>KCL (Knoten):</strong> \(k-1\) bağımsız</td><td><strong>KVL (Maschen):</strong> \(z-k+1\) bağımsız (+ \(z\) Ohm)</td></tr>
          <tr><td><strong>Elektron vs. Alan (A.10)</strong></td><td><strong>Driftgeschwindigkeit \(v_D\):</strong> Çok yavaş (\(\sim\text{cm/s}\))</td><td><strong>E-Alan Yayılımı:</strong> Işık hızına yakın (\(\sim c \Rightarrow\) akım ANINDA!)</td></tr>
          <tr><td><strong>Birim Hatası (A.2)</strong></td><td>\(1\,\text{kV}/5\,\text{nV} = 2\cdot 10^{11}\) (<strong>Boyutsuz!</strong>)</td><td>\(1\,\text{N}\cdot\text{C} + 3\,\text{Wb}\cdot\text{s}\) (<strong>Toplanamaz!</strong>)</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- 5. SINAV ANI KARAR REHBERİ & SON 15 DK KONTROL LİSTESİ -->
<div class="card">
  <div class="card-header">
    <div class="card-title">🧭 Sınav Anı Karar Rehberi ("Bunu Görürsen → Hemen Şunu Yap!")</div>
    <span class="slide-badge">REFLEKS HARİTASI</span>
  </div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Sınav Kağıdında Gördüğün Şey</th><th>Anında Yapacağın Hamle (Refleks)</th></tr></thead>
      <tbody>
        <tr><td>Kompleks sayıda \(x < 0\) (negatif reel kısım)</td><td>\(\tan^{-1}(y/x)\) yetmez! <strong>Q2 ise \(+180^\circ\), Q3 ise \(-180^\circ\)</strong> ekle + Casio <code>▶r∠θ</code> ile doğrula!</td></tr>
        <tr><td>Paydada kompleks sayı (\(\frac{\underline{z}_1}{\underline{z}_2}\))</td><td>Paydanın eşleniği \(\underline{z}_2^*\) ile genişlet (payda \(x_2^2+y_2^2\) reel olur!) + Casio <code>□/□</code> ile doğrula!</td></tr>
        <tr><td>\(4\times 4\) Denklem Sistemi</td><td>Casio <code>EQN</code> sadece \(3\times 3\)! Önce en kolay denklemden 1 bilinmeyeni elle çekip \(3\times 3\)'e indir, sonra Casio <code>EQN</code> ile çöz + sağlamasını yap!</td></tr>
        <tr><td>\(4\times 4\) Determinant</td><td>Sakın Sarrus yapma! <strong>En çok 0 içeren satır/sütunu</strong> bulup Laplace açılımı yap (satranç işaretleri: \(+ - + -\))!</td></tr>
        <tr><td>Birim sorusunda <code>Mg</code> veya <code>m⁻³</code> vs <code>cm⁻³</code></td><td>\(1\,\text{Mg} = 10^3\,\text{kg}\)! &nbsp; \(1\,\text{m}^{-3} = 10^{-6}\,\text{cm}^{-3}\)! &nbsp; Toplama varsa önce birimlerin AYNI olduğunu kontrol et!</td></tr>
        <tr><td>Direnç ağında karmaşık teller (A.13.5 gibi)</td><td>Önce <strong>düğüm boyama</strong> yap: iki ucu aynı renge (aynı düğüme) değen direnç <strong>KISA DEVREDİR</strong>, hemen çizip sil!</td></tr>
        <tr><td>Devrede 2 veya daha fazla toprak (\(\nabla\)) sembolü</td><td>Hepsi <strong>AYNI DÜĞÜMDÜR</strong>! Gerekirse kesit (Hüllfläche) alıp giren = çıkan akım eşitliğini yaz (A.18)!</td></tr>
        <tr><td>İdeal gerilim kaynağının uçlarına paralel direnç eklendi</td><td>Diğer kollardaki gerilimler ve potansiyeller <strong>HİÇ DEĞİŞMEZ</strong> (A.6.4)!</td></tr>
        <tr><td>Paralel kollardan birinde gerilim kaynağı var</td><td>Sakın Stromteiler yazma! Düğüm potansiyeli \(\Phi_K\) + KCL ile çöz (A.15.2)!</td></tr>
        <tr><td>LED ön direnci + E12 serisi sorusu</td><td>\(R_v = (U_{\text{ges}}-U_F)/I_F\) bul → E12'den <strong>bir ÜST değeri</strong> seç → yüksek akımda \(P=U_{R_v}\cdot I_F\) gücünü mutlaka kontrol et!</td></tr>
        <tr><td>Kondansatör + "nach sehr langer Zeit" (DC)</td><td>\(I_C = 0\,\text{A}\) (açık devre)! Şarjda \(t=0^+\) anı sorulursa boş \(C\) = kısa devre (\(U_C=0\))!</td></tr>
      </tbody>
    </table>
  </div>

  <div class="callout success" style="margin-bottom:0">
    <div class="callout-title">⏱️ Yarın Sabah Sınavdan 15 Dakika Önce 5 Maddelik Son Kontrol</div>
    <ol style="margin-bottom:0">
      <li><strong>Casio Reset & Ayar:</strong> <span class="key shift">SHIFT</span> <span class="key">9</span> <span class="key">3</span> <span class="key eq">=</span> <span class="key ac">AC</span> → Üst ekranda mutlaka <strong><code>D</code></strong> ve <strong><code>Math</code></strong> yansın!</li>
      <li><strong>Mod Hızlı Test:</strong> <span class="key mode">MODE</span> <span class="key">2</span> (<code>CMPLX</code>) → <code>ENG</code> = <code>i</code>, <code>SHIFT (-)</code> = <code>∠</code>, <code>SHIFT 2</code> = <code>arg/Conjg/▶r∠θ/▶a+bi</code>.</li>
      <li><strong>VZS/EZS & Gerilim Oku:</strong> Gerilim oku daima \(+ \to -\) (\(U_{AB}=\Phi_A-\Phi_B\)). Direnç VZS (aynı yön), Kaynak EZS (zıt yön).</li>
      <li><strong>Kondansatör Ters Kural:</strong> Paralel toplanır, seri çarpım/toplam!</li>
      <li><strong>Her Sonuçta Birim + Probe:</strong> Birimsiz sayı bırakma (boyutsuz oran hariç!), zamanın yettiğince denkleme geri koyup sağlamasını yap!</li>
    </ol>
  </div>
</div>
`;
