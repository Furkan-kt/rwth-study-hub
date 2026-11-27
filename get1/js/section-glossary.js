window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION: ALMANCA-TÜRKÇE TERİMLER, AÇILIMLAR & İNTERAKTİF FLASHCARD
============================================================================ */
window.SECTIONS['sec-glossary'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📖 Almanca ↔ Türkçe Tam Sözlük</span>
    <span class="hero-tag">🔤 Tüm Kısaltmalar & Açılımları</span>
    <span class="hero-tag">🃏 İnteraktif Ezber Kartları (Flashcards)</span>
  </div>
  <h1>Almanca Terimler, Kısaltma Açılımları & Türkçe Karşılıkları</h1>
  <p>RWTH Aachen GET1 ders slaytları ve Übung kitapçığında geçen <strong>her bir kısaltmanın (VZS, EZS, LGS, RLZ, LSK...) tam Almanca açılımı</strong>, birebir Türkçe anlamı ve sınavda ne işe yaradığı! İster aşağıdaki filtreli tablodan ara, ister hemen altındaki <strong>Ezber Kartları (Flashcards)</strong> ile 3 dakikada pekiştir.</p>
</div>

<!-- INTERACTIVE FLASHCARD TRAINER -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🃏 İnteraktif Terim Ezber Kartları (Tıkla → Çevir!)</div>
      <div style="font-size:13px;color:var(--text-muted)">Almanca terimi veya kısaltmayı gör, kafandan açılımını ve Türkçesini söyle, karta tıklayıp kontrol et!</div>
    </div>
    <button class="done-toggle" data-done="sec-glossary">☐ Tamamlandı</button>
  </div>

  <div class="controls-row" style="justify-content:space-between">
    <div style="display:flex;gap:6px;flex-wrap:wrap" id="fcCatBtns">
      <button class="scenario-btn active" data-fccat="all">Tümü</button>
      <button class="scenario-btn" data-fccat="abbr">Kısaltmalar (VZS, EZS...)</button>
      <button class="scenario-btn" data-fccat="math">Mathematik</button>
      <button class="scenario-btn" data-fccat="et">Elektrotechnik</button>
    </div>
    <div style="font-size:13px;font-weight:700;color:var(--rwth-blue)" id="fcCounter">1 / 1</div>
  </div>

  <div id="fcCard" class="fc-box" tabindex="0" title="Çevirmek için tıkla">
    <div class="fc-badge" id="fcBadge">Kısaltma</div>
    <div class="fc-front" id="fcFront">VZS</div>
    <div class="fc-hint" id="fcHint">👆 Açılımını, Türkçesini ve formülünü görmek için karta tıkla</div>
    <div class="fc-back" id="fcBack" style="display:none"></div>
  </div>

  <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px">
    <button class="btn" id="fcPrev">◀ Önceki Kart</button>
    <button class="btn primary" id="fcFlip">🔄 Kartı Çevir</button>
    <button class="btn" id="fcNext">Sonraki Kart ▶</button>
    <button class="btn" id="fcShuffle">🔀 Karıştır</button>
  </div>
</div>

<!-- FILTERABLE COMPLETE GLOSSARY TABLE -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📚 Eksiksiz Kısaltmalar & Fachbegriffe Tablosu (60+ Sınav Terimi)</div>
    </div>
    <span class="slide-badge">FİLTRELENEBİLİR</span>
  </div>

  <div class="controls-row">
    <input type="search" id="glossSearch" class="sidebar-search" style="margin:0;max-width:340px" placeholder="🔍 Terim, kısaltma veya Türkçe anlam ara (örn. VZS, Eşlenik, Baum)..." />
    <div style="display:flex;gap:6px;flex-wrap:wrap" id="glossFilterBtns">
      <button class="scenario-btn active" data-gcat="all">Hepsi</button>
      <button class="scenario-btn" data-gcat="abbr">Kısaltmalar</button>
      <button class="scenario-btn" data-gcat="math">Mathematik</button>
      <button class="scenario-btn" data-gcat="et-base">ET1: Birim & Alan</button>
      <button class="scenario-btn" data-gcat="et-net">ET1: Devre & Kaynak</button>
    </div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th style="width:15%">Kısaltma / Terim</th>
          <th style="width:27%">Tam Almanca Açılımı (Deutsch)</th>
          <th style="width:24%">Türkçe Karşılığı</th>
          <th style="width:34%">Sınavda Ne Demek / Formül & İpucu</th>
        </tr>
      </thead>
      <tbody id="glossTbody"></tbody>
    </table>
  </div>
</div>
`;

window.GLOSSARY_ITEMS = [
  /* --- KISALTMALAR (ABKÜRZUNGEN) --- */
  { cat:'abbr', term:'VZS', de:'Verbraucherzählpfeilsystem', tr:'Tüketici Referans Ok Sistemi', note:'Direnç ve kondansatörlerde kullanılır: Akım (I) ve Gerilim (U) okları AYNI yönde! Ohm: U = +R·I, P = U·I > 0 güç harcar.' },
  { cat:'abbr', term:'EZS', de:'Erzeugerzählpfeilsystem', tr:'Üreteç Referans Ok Sistemi', note:'Gerilim/akım kaynaklarında kullanılır: Akım (I) ve Gerilim (U) okları ZIT yönde! P = U·I > 0 güç üretir (devreye verir).' },
  { cat:'abbr', term:'LSK', de:'Lernstandskontrolle', tr:'Öğrenme Düzeyi Kontrolü (Ara Sınav)', note:'RWTH GET1 dönem içi zorunlu/puanlı ara sınavı (yarınki 25.11.2026 sınavı!).' },
  { cat:'abbr', term:'GET1 / ET1', de:'Grundgebiete der Elektrotechnik 1', tr:'Elektrik Mühendisliğinin Temelleri 1', note:'RWTH Aachen 1. dönem ana dersi (Prof. Dirk Uwe Sauer, ISEA kürsüsü).' },
  { cat:'abbr', term:'KGÜ / GÜ', de:'Kleingruppenübung / Globalübung', tr:'Küçük Grup / Genel Alıştırma', note:'KGÜ soruları gerçek sınav (Klausur) zorluk seviyesindedir.' },
  { cat:'abbr', term:'SI', de:'Système international d’unités (Internationales Einheitensystem)', tr:'Uluslararası Birimler Sistemi', note:'7 temel büyüklük (m, kg, s, A, K, mol, cd) üzerine kurulu standart metrik sistem.' },
  { cat:'abbr', term:'DC / AC', de:'Direct Current (Gleichstrom) / Alternating Current (Wechselstrom)', tr:'Doğru Akım / Alternatif Akım', note:'DC → reel sayılar ℝ; AC → genlik + faz içerdiği için kompleks sayılar ℂ!' },
  { cat:'abbr', term:'KCL (Knotenregel)', de:'Kirchhoff’sche Stromregel (1. Kirchhoff’sches Gesetz)', tr:'Kirchhoff Akım Yasası (Düğüm Kuralı)', note:'Bir düğüme giren akımların toplamı çıkanlara eşittir: Σ I = 0. k düğümde (k−1) bağımsız denklem!' },
  { cat:'abbr', term:'KVL (Maschenregel)', de:'Kirchhoff’sche Spannungsregel (2. Kirchhoff’sches Gesetz)', tr:'Kirchhoff Gerilim Yasası (Çevre Kuralı)', note:'Kapalı bir çevre boyunca gerilimlerin cebirsel toplamı sıfırdır: Σ U = 0.' },
  { cat:'abbr', term:'LGS', de:'Lineares Gleichungssystem', tr:'Lineer Denklem Sistemi', note:'Matris formunda A·x = b. Gauß-Jordan veya x = A⁻¹·b ile çözülür.' },
  { cat:'abbr', term:'RLZ', de:'Raumladungszone', tr:'Uzay Yükü Bölgesi (Tükenme Bölgesi)', note:'Aufgabe 2.9: pn-ekleminde serbest yüklerin boşaldığı bölge (uzunluğu l_n).' },
  { cat:'abbr', term:'LED', de:'Leuchtdiode (Light Emitting Diode)', tr:'Işık Yayan Diyot', note:'Aufgabe 12.5–12.6: Sabit Flussspannung (U_F) ile çalışır, akımı sınırlamak için Vorwiderstand R_v şarttır!' },
  { cat:'abbr', term:'E12 / E24', de:'Normwertreihe E12 (±10%) / E24 (±5%)', tr:'Standart Direnç Değer Serisi', note:'E12: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82. LED için daima bir ÜST standart değer seçilir!' },
  { cat:'abbr', term:'FR4', de:'Flame Retardant 4', tr:'Alev Geciktirici PCB Malzemesi', note:'Aufgabe 10.5: Standart baskı devre kartı (Platine); standart bakır kalınlığı 35 µm.' },
  { cat:'abbr', term:'MOSFET', de:'Metall-Oxid-Halbleiter-Feldeffekttransistor', tr:'Metal-Oksit-Yarıiletken Transistör', note:'Aufgabe 8.3: Gate ve Bulk arasında t_ox = 3,3 nm kalınlığında çok yüksek elektrik alanlı plaka kondansatör vardır.' },
  { cat:'abbr', term:'DEG / RAD / GRA', de:'Gradmaß (Degree) / Bogenmaß (Radian) / Neugrad (Gon)', tr:'Derece / Radyan / Grad', note:'Casio üst ekranında D (Derece) veya R (Radyan) olsun! G (Grad) ASLA kullanma!' },
  { cat:'abbr', term:'R_ges / R_ers', de:'Gesamtwiderstand / Ersatzwiderstand', tr:'Toplam Direnç / Eşdeğer Direnç', note:'İki uç (A–B) arasındaki tüm ağın tek dirence indirgenmiş hali.' },
  { cat:'abbr', term:'R_i / R_Last / R_v', de:'Innenwiderstand / Lastwiderstand / Vorwiderstand', tr:'İç Direnç / Yük Direnci / Ön (Sınırlama) Direnci', note:'R_i pilin/kaynağın iç direnci, R_Last tüketici, R_v ise LED önündeki koruma direncidir.' },
  { cat:'abbr', term:'U_F / U_D / U_T', de:'Flussspannung / Diffusionsspannung / Thermische Spannung', tr:'İletim Gerilimi / Difüzyon Gerilimi / Termal Gerilim', note:'LED iletim gerilimi U_F ≈ 2–3,3 V; oda sıcaklığında U_T ≈ 25 mV.' },
  { cat:'abbr', term:'Re{z} / Im{z}', de:'Realteil / Imaginärteil einer komplexen Zahl', tr:'Reel Kısım / Sanal Kısım', note:'z = x + jy için Re{z} = x ve Im{z} = y (DİKKAT: Im{z} içinde j yoktur, reel sayıdır!).' },

  /* --- MATEMATİK TERİMLERİ --- */
  { cat:'math', term:'Imaginäre Einheit (j)', de:'Imaginäre Einheit: j = √(−1), j² = −1', tr:'Sanal Birim (j)', note:'Matematikte i, Elektroteknikte akımla karışmaması için j kullanılır!' },
  { cat:'math', term:'Gaußsche Zahlenebene', de:'Komplexe Zahlenebene (Re-Achse & j·Im-Achse)', tr:'Gauss (Karmaşık) Sayı Düzlemi', note:'Yatay eksen Re{z}, dikey eksen j·Im{z}. 4 bölgeden (Quadrant 1–4) oluşur.' },
  { cat:'math', term:'Komplex konjugierte Zahl (z*)', de:'Komplex konjugierte Zahl: z* = x − jy = r·e^(−jα)', tr:'Kompleks Eşlenik', note:'Sadece sanal kısmın işareti değişir! Bölmede paydayı reel yapmak için kullanılır: z·z* = |z|² = x²+y².' },
  { cat:'math', term:'Betrag (|z| veya |v⃗|)', de:'Betrag / Länge / Norm', tr:'Genlik / Mutlak Değer / Vektör Uzunluğu', note:'Komplekste r = √(x²+y²); vektörde √(v₁²+...+v_n²). Casio: SHIFT + hyp (Abs).' },
  { cat:'math', term:'Phase / Argument (α, φ)', de:'Phasenwinkel / Argument einer komplexen Zahl', tr:'Faz Açısı / Argüman', note:'Pozitif reel eksenden saat yönünün tersine ölçülen açı. Q2 (+180°) ve Q3 (−180°) kuralını unutma!' },
  { cat:'math', term:'Kartesische Form', de:'Kartesische / Algebraische Darstellung (x + jy)', tr:'Kartezyen (Dik) Gösterim', note:'Toplama ve çıkarma için en uygun formdur.' },
  { cat:'math', term:'Polarform / Exponentialform', de:'Polare Darstellung: r·e^(jα) = r·(cos α + j·sin α)', tr:'Kutupsal (Üstel) Gösterim', note:'Çarpma, bölme ve üs alma için en hızlı formdur! Euler formülüyle kartezyene bağlanır.' },
  { cat:'math', term:'Eulersche Formel / Identität', de:'e^(jα) = cos(α) + j·sin(α)  |  e^(jπ) = −1', tr:'Euler Formülü / Özdeşliği', note:'Kosinüs ve sinüsü üstel fonksiyonlarla birleştirir; AC devrelerin temelidir.' },
  { cat:'math', term:'Quadrant (1–4)', de:'Quadrant der komplexen Ebene', tr:'Koordinat Bölgesi (1., 2., 3., 4. Bölge)', note:'x<0 ise tan⁻¹(y/x) tek başına YANLIŞ açı verir! Q2: +180°, Q3: −180° ekle!' },
  { cat:'math', term:'Erweitern (mit z₂*)', de:'Erweitern eines Bruchs mit dem konjugiert Komplexen des Nenners', tr:'Paydanın Eşleniği ile Kesri Genişletme', note:'z₁/z₂ = (z₁·z₂*)/(z₂·z₂*) = (z₁·z₂*)/|z₂|² → payda tamamen reel olur.' },
  { cat:'math', term:'Zeiger (Drehender Zeiger)', de:'Komplexer Zeiger (Phasor)', tr:'Dönen Fazör (Vektör)', note:'G1 M1 Folie 27: Sabit hızla dönen kompleks vektörün izdüşümü sinüs dalgası üretir.' },
  { cat:'math', term:'Drehstrom', de:'Dreiphasenwechselstrom (3×120° phasenverschoben)', tr:'Üç Fazlı Alternatif Akım (Trifaze)', note:'L1, L2, L3 gerilimleri aralarında 120° faz farkıyla döner, anlık toplamları sıfırdır.' },
  { cat:'math', term:'Spalten- / Zeilenvektor', de:'Spaltenvektor (n×1) / Zeilenvektor (1×n)', tr:'Sütun Vektörü / Satır Vektörü', note:'Matrisle çarparken sütun vektör SAĞDAN (A·x⃗), satır vektör SOLDAN (x⃗ᵀ·A) çarpılır!' },
  { cat:'math', term:'Einheitsvektor (e⃗_v)', de:'Normierter Vektor der Länge 1: e⃗_v = v⃗ / |v⃗|', tr:'Birim Vektör', note:'Uzunluğu tam 1’dir; yalnızca vektörün YÖNÜNÜ tarif eder (v⃗ ≠ 0⃗ için).' },
  { cat:'math', term:'Skalarprodukt (a⃗·b⃗)', de:'Inneres Produkt / Punktprodukt', tr:'Skaler Çarpım (İç Çarpım)', note:'Sonuç tek bir SAYIDIR: a₁b₁+...+a_nb_n = |a||b|cos φ. Dik (ortogonal) vektörlerde = 0!' },
  { cat:'math', term:'Kreuzprodukt (a⃗×b⃗)', de:'Vektorprodukt (nur in ℝ³ definiert!)', tr:'Vektörel Çarpım (Dış Çarpım)', note:'Sadece 3D’de vardır! Sonuç hem a⃗’ya hem b⃗’ye DİK bir vektördür. Folie 36 Merkregel!' },
  { cat:'math', term:'Linearkombination', de:'Gewichtete Summe skalierter Vektoren: αa⃗ + βb⃗', tr:'Lineer Birleşim (Ağırlıklı Toplam)', note:'Negatif skaler vektörün yönünü ters çevirir.' },
  { cat:'math', term:'Koeffizientenmatrix', de:'Matrix der Vorfaktoren in A·x⃗ = b⃗', tr:'Katsayılar Matrisi', note:'Satır = denklem, sütun = bilinmeyen. İlk indis satır, ikinci indis sütun (Zeile vor Spalte!).' },
  { cat:'math', term:'Einheitsmatrix (E / I)', de:'Neutrale quadratische Matrix (1 auf Hauptdiagonale, sonst 0)', tr:'Birim Matris', note:'A·I = I·A = A. Gauß-Jordan’da hedefimiz sol bloğu E’ye dönüştürmektir!' },
  { cat:'math', term:'Transponierte Matrix (Aᵀ)', de:'Zeilen und Spalten vertauscht', tr:'Transpoz (Devrik) Matris', note:'(m×n) matris (n×m) olur. Simetrik matriste B = Bᵀ!' },
  { cat:'math', term:'Determinante det(A)', de:'Kennzahl quadratischer Matrizen', tr:'Determinant', note:'det(A) ≠ 0 ⟺ A⁻¹ tersi vardır ve A·x⃗=b⃗ tek çözümlüdür! 3×3: Sarrus; 4×4+: Laplace.' },
  { cat:'math', term:'Inverse Matrix (A⁻¹)', de:'Umkehrmatrix mit A·A⁻¹ = A⁻¹·A = E', tr:'Ters Matris', note:'2×2: (1/(ad−bc))·[[d,−b],[−c,a]]. 3×3+: Gauß-Jordan [A|E] → [E|A⁻¹].' },
  { cat:'math', term:'Gauß-Jordan-Verfahren', de:'Elementare Zeilenumformungen bis zur Einheitsmatrix', tr:'Gauss-Jordan Eleme Yöntemi', note:'Satır değişimi, satırı sayıyla çarpma/bölme ve satır ekleme/çıkarma ile sol taraf E yapılır.' },
  { cat:'math', term:'Falk’sches Schema', de:'Übersichtliches Schema zur Matrizenmultiplikation', tr:'Falk Matris Çarpım Şeması', note:'A sola, B yukarı yazılır; kesişim hücresi (satır · sütun) skaler çarpımını verir (G1 M2 F.30, Z1 F.19).' },
  { cat:'math', term:'Regel von Sarrus / Laplace', de:'Sarrus (nur 3×3!) / Laplace-Entwicklungssatz (beliebige n×n)', tr:'Sarrus Kuralı / Laplace Açılımı', note:'4×4 matriste Sarrus YASAK! En çok sıfırlı satır/sütuna göre Laplace açılımı yap!' },
  { cat:'math', term:'Probe / Kontrollrechnung', de:'Einsetzen der Lösung zur Überprüfung', tr:'Sağlama / Kontrol Hesabı', note:'Çözümü orijinal denkleme koy veya A·A⁻¹ = E çarp — sınavda puan garantisi!' },

  /* --- ET1: BİRİM, ALAN, POTANSİYEL, KONDANSATÖR --- */
  { cat:'et-base', term:'Basisgröße / Basiseinheit', de:'7 fundamentale physikalische Größen & Einheiten im SI', tr:'Temel Büyüklük / Temel Birim', note:'m, kg, s, A, K, mol, cd. Diğer tüm birimler bunlardan türetilir.' },
  { cat:'et-base', term:'Einheitenvorsatz (Präfix)', de:'Zehnerpotenz-Vorsatz (f, p, n, µ, m, k, M, G, T)', tr:'Birim Öneki', note:'Önek birime yapışıktır! (125 kA)² alırken (10³)² = 10⁶ unutulmaz! Boyutsuz sayıda önek yazılmaz!' },
  { cat:'et-base', term:'Elektrisches Feld (E⃗)', de:'Elektrische Feldstärke: E⃗ = F⃗ / Q [V/m = N/C]', tr:'Elektrik Alan Şiddeti', note:'Homojen alanda E = U/d. Pozitif yükten negatif yüke (yüksek potansiyelden düşüğe) yönelir.' },
  { cat:'et-base', term:'Elektrisches Potential (Φ, φ)', de:'Potentielle Energie pro Ladung an einem Punkt: Φ = W_pot / Q [V]', tr:'Elektriksel Potansiyel', note:'Tek bir NOKTANIN referansa (Masse, Φ₀=0 V) göre elektrik yüksekliğidir.' },
  { cat:'et-base', term:'Spannung (U)', de:'Potentialdifferenz zwischen zwei Punkten: U_AB = Φ_A − Φ_B [V]', tr:'Gerilim (Potansiyel Farkı)', note:'İki nokta ARASINDAKİ farktır! Ok ucu düşük potansiyele (−) bakar. "fällt ab" (düşer).' },
  { cat:'et-base', term:'Äquipotentiallinie', de:'Linie gleichen elektrischen Potentials (Φ = const.)', tr:'Eşpotansiyel Çizgisi', note:'Alan çizgilerine (Feldlinien) daima DİK (90°) kesişir! Üzerinde yük taşımak 0 iş ister.' },
  { cat:'et-base', term:'Kapazität (C)', de:'Speicherfähigkeit für Ladung: C = Q / U [F = As/V]', tr:'Kapasitans / Sığa', note:'Plaka kondansatörde C = ε₀·ε_r·A/d. Depolanan enerji W_C = ½·C·U².' },
  { cat:'et-base', term:'Zeitkonstante (τ)', de:'Charakteristische Lade-/Entladezeit: τ = R_ers · C [s]', tr:'Zaman Sabiti (Tau)', note:'1τ’da %63,2 değişim, 5τ’da (%99,3) neredeyse tam şarj/deşarj!' },
  { cat:'et-base', term:'Stationärer Endzustand', de:'Eingeschwungener Gleichstrom-Zustand für t → ∞', tr:'Kararlı (Kalıcı) Son Durum', note:'DC devrede t→∞ olunca kondansatör dolmuştur, akım akmaz (I_C = 0, açık devre!).' },
  { cat:'et-base', term:'Stromdichte (J)', de:'Strom pro Querschnittsfläche: J = I / A [A/mm²]', tr:'Akım Yoğunluğu', note:'Aufgabe 10.2: Kablonun erimemesi için J ≤ J_max olmalıdır!' },
  { cat:'et-base', term:'Driftgeschwindigkeit (v_D)', de:'Mittlere gerichtete Geschwindigkeit der Elektronen: v_D = µ_n·E', tr:'Sürüklenme Hızı', note:'Çok yavaştır (cm/s mertebesinde), ama elektrik alanı ışık hızında yayıldığı için akım ANINDA başlar!' },
  { cat:'et-base', term:'Spezifischer Widerstand (ρ) & Leitfähigkeit (κ)', de:'Materialkonstante: R = ρ·L/A = L/(κ·A), ρ = 1/κ', tr:'Özgül Direnç (ρ) & Özgül İletkenlik (κ)', note:'Bakır için ρ_Cu ≈ 17,5 mΩ·mm²/m (κ_Cu ≈ 57 MS/m).' },
  { cat:'et-base', term:'Leitwert (G)', de:'Kehrwert des Widerstands: G = 1 / R [S = Siemens = 1/Ω]', tr:'İletkenlik (Kondüktans)', note:'Paralel kollarda iletkenlikler doğrudan toplanır: G_ges = G₁ + G₂ + ...! (Eski birimi: Mho ℧).' },

  /* --- ET1: DEVRE, TOPOLOJİ, KAYNAK & ÖLÇÜ ALETLERİ --- */
  { cat:'et-net', term:'Knoten (k)', de:'Verbindungspunkt von mindestens 3 Zweigen', tr:'Düğüm', note:'Aufgabe 14: Referans seçilen düğüme Bezugsknoten (Masse, Φ₀=0 V) denir.' },
  { cat:'et-net', term:'Zweig (z)', de:'Verbindung zwischen zwei Knoten (gleicher Strom I)', tr:'Dal (Kol)', note:'z dallı ağda 2z bilinmeyen vardır (z akım + z gerilim)!' },
  { cat:'et-net', term:'Masche', de:'Geschlossener Umlauf (Schleife) im Netzwerk', tr:'Çevre / Göz', note:'Her kiriş (Sehne) tek bir bağımsız Masche oluşturur: toplam z − (k−1) bağımsız Masche!' },
  { cat:'et-net', term:'Baum & Sehne', de:'Vollständiger Baum (k−1 Zweige, maschenfrei) & Sehnen (Rest)', tr:'Ağaç (Spanning Tree) & Kirişler', note:'Ağaç tüm düğümleri döngüsüz bağlar. Aufgabe 14.4’te k=3, z=5 için tam 8 olası ağaç vardır!' },
  { cat:'et-net', term:'Reihen- / Parallelschaltung', de:'Serienschaltung (gleicher Strom) / Parallelschaltung (gleiche Spannung)', tr:'Seri Bağlantı / Paralel Bağlantı', note:'Seride I ortak, U bölünür; paralelde U ortak, I bölünür!' },
  { cat:'et-net', term:'Spannungsteiler (unbelastet / belastet)', de:'Unbelasteter / belasteter Spannungsteiler', tr:'Yüksüz / Yüklü Gerilim Bölücü', note:'Yüksüz: U₂ = U₀·R₂/(R₁+R₂). Yüklü (R_L ∥ R₂): önce R₂∥R_L hesaplanır, çıkış gerilimi düşer!' },
  { cat:'et-net', term:'Stromteiler', de:'Stromteilerregel für parallele Widerstände', tr:'Akım Bölücü', note:'2 paralel dirençte KARŞI direnç paya: I₁ = I₀·R₂/(R₁+R₂). Kolda gerilim kaynağı varsa GEÇERSİZ!' },
  { cat:'et-net', term:'Kurzschluss / Leerlauf', de:'Kurzschluss (R = 0, U = 0) / Leerlauf (R → ∞, I = 0)', tr:'Kısa Devre / Açık Devre (Boşta Çalışma)', note:'U=0 V gerilim kaynağı = Kısa Devre! I=0 A akım kaynağı = Açık Devre!' },
  { cat:'et-net', term:'Masse / Bezugsknoten', de:'Referenzpotential Φ₀ = 0 V (Toprak Sembolü ▽)', tr:'Toprak / Referans Düğüm (Şase)', note:'Bir devrede birden fazla ▽ sembolü varsa HEPSİ AYNI DÜĞÜMDÜR (birbirine bağlıdır! Aufgabe 18).' },
  { cat:'et-net', term:'Zweipol', de:'Elektrisches Bauteil oder Netzwerk mit genau 2 Anschlüssen', tr:'İki Uçlu (Eleman / Alt Devre)', note:'Direnç, kondansatör, kaynak hepsi birer Zweipol’dür.' },
  { cat:'et-net', term:'Strom- / Spannungsrichtiges Messen', de:'Messschaltung zur Minimierung von Messfehlern realer Messgeräte', tr:'Akım-Doğru / Gerilim-Doğru Ölçüm', note:'Aufgabe 17.2: Gerçek R_A>0 ve R_V<∞ hatalarını en aza indirmek için doğru yerleşim seçilir.' },
  { cat:'et-net', term:'Potentialfrei (Floating)', de:'Schaltung ohne festen Massebezug (kein Φ₀ = 0 V)', tr:'Potansiyelden Bağımsız / Yüzer Devre', note:'Aufgabe 18.4: Toprak kaldırılıp A–B tel ile birleşirse akım/gerilim değişmez, sadece mutlak Φ₀ gider.' },
  { cat:'et-net', term:'Überschlägig rechnen', de:'Grobe Abschätzung im Kopf (ohne Taschenrechner)', tr:'Zihinden Yaklaşık Tahmin', note:'Aufgabe 9.4: Seride en küçük C, paralelde en büyük C baskındır!' },
  { cat:'et-net', term:'Hochlastwiderstand', de:'Widerstand für hohe Verlustleistung (z.B. > 25 W) mit Kühlkörper', tr:'Yüksek Güç Direnci (Soğutuculu)', note:'Aufgabe 12.6: 26,1 W harcayan LED ön direnci normal ¼ W direnci yakar!' }
];
