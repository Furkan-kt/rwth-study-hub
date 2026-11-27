window.SECTIONS = window.SECTIONS || {};

window.SECTIONS['sec-complex'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📐 G1 M1 V1.0 • Prof. Dirk Uwe Sauer</span>
    <span class="hero-tag">📄 Folie 1–28 Eksiksiz Kapsam</span>
    <span class="hero-tag">🧭 İnteraktif Gauss Düzlemi & Zeiger Animasyonu</span>
  </div>
  <h1>Mathematik I — Komplexe Zahlen (Karmaşık Sayılar)</h1>
  <p><code>G1 M1 V1.0</code> PDF'indeki <strong>Folie 1'den Folie 28'e kadar hiçbir sayfa, grafik veya cebirsel ifade atlanmadan</strong> eksiksiz anlatım, tüm ara adımlar, 4-Bölge (Quadrant) tuzakları ve interaktif görselleştirmeler.</p>
</div>

<!-- FOLIE 1-7: GİRİŞ & SAYI KÜMELERİ -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">1. Elektroteknikte Matematik ve Sanal Birim \(j\) Neden Gereklidir?</div>
    </div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">Folie 1–7</span>
      <button class="done-toggle" data-done="sec-complex">☐ Tamamlandı</button>
    </div>
  </div>

  <h3>Elektroteknikte 5 Temel Matematik Aracı (Folie 2)</h3>
  <p>Elektroteknik sistemler birbiriyle etkileşen ve zamanla değişen büyüklüklerden oluşur (<em>Akım ne kadar büyük? Gerilim ne kadar hızlı değişiyor? Ne kadar enerji aktarıldı?</em>). Bunun için 5 araç gerekir:</p>
  <ol>
    <li><strong>Komplexe Zahlen:</strong> Alternatif akım (Wechselstrom, AC) ve fazlar (Phasen) için. (Doğru akım DC \(\to\) reel sayılar \(\mathbb{R}\); AC \(\to\) kompleks sayılar \(\mathbb{C}\)!)</li>
    <li><strong>Lineare Algebra:</strong> Birbirine bağlı devre ağları (gekoppelte Systeme) için.</li>
    <li><strong>Ableitungen & Integrale:</strong> Değişim hızları (\(i = C\frac{du}{dt}\)) ve toplanan büyüklükler (\(Q = \int i\,dt\)) için.</li>
    <li><strong>Differentialgleichungen:</strong> Zamanla değişen dinamik sistemler için.</li>
    <li><strong>Numerische Verfahren:</strong> Elle çözülemeyen karmaşık sistemler için.</li>
  </ol>

  <h3>Sanal Birim \(j\) Tanımı ve Sayı Kümeleri (Folie 3, 6, 7)</h3>
  <p>Reel sayılar kümesinde (\(\mathbb{R}\): örn. \(-1;\; 0;\; 1;\; 0{,}\overline{3};\; \pi\)) \(x^2 = 4\) denklemi \(x = +2\) veya \(x = -2\) şeklinde çözülür. Ancak şu denklemin \(\mathbb{R}\)'de çözümü yoktur:</p>
  <div class="formula-box">
    \[ \underline{z}^2 + 1 = 0 \;\Longleftrightarrow\; \underline{z}^2 = -1 \]
    Bu yüzden sayı uzayını genişletip <strong>sanal birim \(j\)</strong> (imaginäre Einheit) tanımlanır:
    \[ j = \sqrt{-1} \quad\Longrightarrow\quad j \cdot j = j^2 = -1 \quad\Longrightarrow\quad \underline{z}^2 = -1 \;\Longleftrightarrow\; \underline{z} = \pm j \]
    Örnek (Folie 3): \(\sqrt{-4} = \sqrt{-1 \cdot 4} = \sqrt{-1} \cdot \sqrt{4} = j \cdot 2\).<br>
    <strong>Genel Kompleks Sayı Tanımı (Folie 7):</strong>
    \[ \underline{z} = x + jy \quad \text{mit } x, y \in \mathbb{R} \]
  </div>

  <div class="callout warn">
    <div class="callout-title">⚠️ RWTH Elektroteknik Notasyon Kuralı!</div>
    Matematikte \(i\) kullanılır, ancak elektroteknikte \(i(t)\) <strong>akım</strong> demek olduğu için her zaman <strong>\(j\)</strong> kullanılır! Ayrıca kompleks büyüklüklerin altı çizilir: \(\underline{z}, \underline{U}, \underline{I}, \underline{Z}\). (Casio fx-991ES Plus ekranda <code>i</code> gösterir — sınav kağıdına aktarırken mutlaka <strong>\(j\)</strong> yaz!)
  </div>

  <!-- Folie 6 SVG Diagram -->
  <div class="diagram-box">
    <svg viewBox="0 0 700 280" width="660" height="264" xmlns="http://www.w3.org/2000/svg">
      <!-- 1D Number Line -->
      <line x1="40" y1="32" x2="310" y2="32" stroke="#00549f" stroke-width="2" marker-end="url(#arrB)" marker-start="url(#arrBL)"/>
      <defs>
        <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#00549f"/></marker>
        <marker id="arrBL" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 10 1 L 0 5 L 10 9 z" fill="#00549f"/></marker>
      </defs>
      <line x1="175" y1="24" x2="175" y2="40" stroke="#00549f" stroke-width="2"/>
      <text x="175" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#152238">0</text>
      <text x="95" y="56" text-anchor="middle" font-size="12" fill="#4b5d78">1D Zahlenstrahl</text>
      <text x="255" y="56" text-anchor="middle" font-size="12" fill="#4b5d78">reelle Zahlen ℝ</text>

      <!-- Explanation box left -->
      <rect x="28" y="88" width="290" height="165" rx="10" fill="#f4f8fc" stroke="#b9d2ea"/>
      <text x="44" y="114" font-size="13" font-weight="700" fill="#00549f">Sayı Kümeleri Hiyerarşisi (Folie 6)</text>
      <text x="44" y="138" font-size="12.5" fill="#152238">ℤ ⊂ ℝ ⊂ ℂ (Her tam sayı reeldir,</text>
      <text x="44" y="156" font-size="12.5" fill="#152238">her reel sayı y=0 olan komplekstir!)</text>
      <text x="44" y="184" font-size="12.5" fill="#00549f" font-weight="700">• 5 + √(-9) = 5 + 3j ∈ ℂ</text>
      <text x="44" y="206" font-size="12.5" fill="#152238">• DC (Gleichstrom) → ℝ (1D doğru)</text>
      <text x="44" y="228" font-size="12.5" fill="#152238">• AC (Wechselstrom) → ℂ (2D düzlem)</text>

      <!-- Concentric Circles -->
      <circle cx="510" cy="142" r="126" fill="#e8f1fa" stroke="#00549f" stroke-width="2.2"/>
      <text x="510" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="#00549f">ℂ: Komplexe Zahlen</text>
      <text x="510" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#152238">4 + 2j</text>
      <text x="418" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#152238">−π − j</text>
      <text x="596" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#152238">5 + √−9</text>

      <circle cx="510" cy="176" r="84" fill="#d2e6f9" stroke="#00549f" stroke-width="2"/>
      <text x="510" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#003a70">ℝ: Reelle Zahlen</text>
      <text x="454" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#152238">π</text>
      <text x="568" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="#152238">√15</text>

      <circle cx="510" cy="204" r="46" fill="#ffffff" stroke="#00549f" stroke-width="2"/>
      <text x="510" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#003a70">ℤ: Ganze</text>
      <text x="510" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#003a70">Zahlen</text>
      <text x="488" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#152238">1</text>
      <text x="530" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#152238">0</text>
      <text x="510" y="236" text-anchor="middle" font-size="13" font-weight="700" fill="#152238">−2</text>
    </svg>
    <div class="diagram-caption">Folie 6 Analizi: Reel sayı eksenine dik bir sanal eksen (j·Im{z}) eklenerek 1 boyutlu sayı doğrusu 2 boyutlu Gauss Düzlemine genişletilir.</div>
  </div>
</div>

<!-- FOLIE 8-13: GAUSS DÜZLEMİ, EŞLENİK, POLAR & EULER -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">2. Gauss Düzlemi, Eşlenik (\(\underline{z}^*\)), Polar Form ve Euler Formülü</div>
    </div>
    <span class="slide-badge">Folie 8–13</span>
  </div>

  <h3>Gaußsche Zahlenebene ve Komplex Konjugierte (Folie 8–9)</h3>
  <p>Bir kompleks sayı \(\underline{z} = x + jy\), yatay ekseni reel (\(\operatorname{Re}\{\underline{z}\}\)) ve dikey ekseni sanal (\(j\cdot\operatorname{Im}\{\underline{z}\}\)) olan 2 boyutlu düzlemde bir vektör (ok) gibi gösterilir. Örneğin \(\underline{z} = 2 + 3j\) için \(\operatorname{Re}\{\underline{z}\} = 2\) ve \(\operatorname{Im}\{\underline{z}\} = 3\) (DİKKAT: \(\operatorname{Im}\{\underline{z}\}\) <strong>reel bir sayıdır</strong>, yanında \(j\) yoktur; eksen üzerinde \(j\cdot\operatorname{Im}\{\underline{z}\} = 3j\) olur!).</p>

  <div class="formula-box">
    <strong>Kompleks Eşlenik (Komplex konjugierte Zahl, Folie 9):</strong> Sanal kısmın işareti ters çevrilir (reel eksene göre ayna yansıması!):
    \[ \underline{z} = 2 + 3j \quad\Longleftrightarrow\quad \underline{z}^* = 2 - 3j \]
    <strong>Betrag (Genlik / Vektör Uzunluğu) — Folie 9 Eksiksiz Türetme:</strong>
    \[ |\underline{z}| = \sqrt{\underline{z}\cdot \underline{z}^*} = \sqrt{(2+3j)\cdot(2-3j)} = \sqrt{2^2 - 6j + 6j - 3^2 j^2} = \sqrt{2^2 - 3^2\cdot(-1)} = \sqrt{4 + 9} = \sqrt{13} \approx 3{,}61 \]
    \[ \underline{z}^* = 2 - 3j \;\Longrightarrow\; |\underline{z}^*| = \sqrt{2^2 + (-3)^2} = \sqrt{13} \approx 3{,}61 \]
    Genel kural:
    \[ |\underline{z}| = |\underline{z}^*| = r = \sqrt{x^2 + y^2} \]
    <em>(Folie 9 Grafiği: \(\underline{z}=2+3j\) açısı \(\varphi = +56{,}3^\circ\), eşleniği \(\underline{z}^*=2-3j\) açısı \(\varphi = -56{,}3^\circ\) ve her ikisinin uzunluğu \(r = 3{,}61\)'dir!)</em>
  </div>

  <h3>Kartesische & Polare Darstellung + Eulersche Formel (Folie 10–13)</h3>
  <div class="formula-box">
    <strong>Euler Formülü (Folie 12 — Sınavda Ezbere Bil!):</strong>
    \[ e^{j\alpha} = \cos(\alpha) + j\sin(\alpha) \]
    Her kompleks sayının iki eşdeğer yazılışı:
    \[ \underline{z} = \underbrace{x + jy}_{\text{Kartesische Form}} = \underbrace{r\cdot(\cos(\alpha) + j\sin(\alpha))}_{\text{Trigonometrische Form}} = \underbrace{r\cdot e^{j\alpha}}_{\text{Polarform / Exponentialform}} \]
    <strong>Eşlenik Polar Formda:</strong> \(\underline{z}^* = r\cdot(\cos(\alpha) - j\sin(\alpha)) = r\cdot e^{-j\alpha}\).<br><br>
    <strong>Folie 12 Sağ Üst Köşe Altın Değerleri & Euler Özdeşlikleri:</strong>
    \[ e^{j\cdot 0^\circ} = 1, \qquad e^{j\cdot 90^\circ} = j, \qquad e^{j\cdot 180^\circ} = e^{j\pi} = \underbrace{\cos(\pi)}_{-1} + j\underbrace{\sin(\pi)}_{0} = -1, \qquad e^{-j\cdot 90^\circ} = -j \]
    \[ \cos(\alpha) = \operatorname{Re}\{e^{j\alpha}\} = \frac{e^{j\alpha} + e^{-j\alpha}}{2}, \qquad \sin(\alpha) = \operatorname{Im}\{e^{j\alpha}\} = \frac{e^{j\alpha} - e^{-j\alpha}}{2j} \]
    <em>(Hızlı kontrol: \(e^{j\alpha}+e^{-j\alpha} = (\cos\alpha+j\sin\alpha)+(\cos\alpha-j\sin\alpha) = 2\cos\alpha\); farkı ise \(2j\sin\alpha\) verir!)</em>
  </div>

  <div class="formula-box">
    <strong>Koordinat Dönüşümleri ve Derece ↔ Radyan (Bogenmaß) (Folie 13):</strong>
    \[ x = \operatorname{Re}\{\underline{z}\} = r\cdot\cos(\alpha), \qquad y = \operatorname{Im}\{\underline{z}\} = r\cdot\sin(\alpha) \]
    \[ \tan(\alpha) = \frac{\text{Gegenkathete}}{\text{Ankathete}} = \frac{y}{x} = \frac{\operatorname{Im}\{\underline{z}\}}{\operatorname{Re}\{\underline{z}\}} \;\Longrightarrow\; \alpha = \tan^{-1}\!\left(\frac{y}{x}\right) \quad (\text{Bölge kontrolü şart!}) \]
    <strong>Radyan (\(w\)) → Derece (\(\alpha\)):</strong>
    \[ \alpha = \frac{w}{\pi}\cdot 180^\circ \quad\Longrightarrow\quad w=0 \to 0^\circ,\;\; w=\frac{\pi}{4} \to 45^\circ,\;\; w=\frac{\pi}{2} \to 90^\circ,\;\; w=\pi \to 180^\circ \]
  </div>

  <!-- INTERACTIVE GAUSS PLANE PLAYGROUND -->
  <div class="interactive-panel">
    <h3 style="margin-top:0;color:var(--rwth-blue)">🧪 İnteraktif Gauss Düzlemi & 4-Bölge (Quadrant) Laboratuvarı</h3>
    <p style="font-size:13.5px;color:var(--text-muted)">Reel (\(x\)) ve Sanal (\(y\)) sürgülerini kaydır; \(\underline{z}\) (mavi), eşleniği \(\underline{z}^*\) (gri), genlik \(r\), açı \(\alpha\) ve hangi Quadrant düzeltmesinin (\(+180^\circ / -180^\circ\)) gerektiğini canlı gör!</p>
    <div class="controls-row">
      <div class="control-item">
        <label>Reel Kısım \(x = \operatorname{Re}\{\underline{z}\}\): <strong id="cxVal">2.0</strong></label>
        <input type="range" id="cxSlider" min="-5" max="5" step="0.5" value="2">
      </div>
      <div class="control-item">
        <label>Sanal Kısım \(y = \operatorname{Im}\{\underline{z}\}\): <strong id="cyVal">3.0</strong></label>
        <input type="range" id="cySlider" min="-5" max="5" step="0.5" value="3">
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn" onclick="setComplex(2,3)">F.8: 2+3j</button>
        <button class="btn" onclick="setComplex(-3,-4)">F.8: −3−4j (Q3!)</button>
        <button class="btn" onclick="setComplex(-2,3)">Q2: −2+3j</button>
        <button class="btn" onclick="setComplex(3,4)">Ex.1: 3+4j</button>
        <button class="btn" onclick="setComplex(0,-3)">Eksen: −3j</button>
      </div>
    </div>
    <div class="grid-2" style="align-items:center">
      <div class="diagram-box" style="margin:0">
        <canvas id="gaussCanvas" width="360" height="360" style="max-width:100%"></canvas>
      </div>
      <div id="gaussInfo" class="step-card"></div>
    </div>
  </div>
</div>

<!-- FOLIE 14-17: DÖRT İŞLEM -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">3. Kompleks Sayılarla Dört İşlem (Kartezyen & Polar)</div>
    </div>
    <span class="slide-badge">Folie 14–17</span>
  </div>

  <div class="callout success">
    <div class="callout-title">🎯 Altın Strateji: Hangi İşlemde Hangi Form?</div>
    • <strong>Toplama / Çıkarma (\(+, -\)):</strong> Mutlaka <strong>Kartezyen</strong> formda (\(x+jy\)) yapılır!<br>
    • <strong>Çarpma / Bölme (\(\cdot, /\)) ve Üs Alma:</strong> <strong>Polar</strong> formda (\(re^{j\alpha}\)) çok daha hızlıdır; ama kartezyen formda da bilmek zorundasın!
  </div>

  <div class="formula-box">
    <h4>Toplama ve Çıkarma (Folie 15)</h4>
    \[ \underline{z}_3 = \underline{z}_1 + \underline{z}_2 = (x_1 + jy_1) + (x_2 + jy_2) = (x_1 + x_2) + j(y_1 + y_2) \]
    \[ \underline{z}_3 = \underline{z}_1 - \underline{z}_2 = (x_1 + jy_1) - (x_2 + jy_2) = (x_1 - x_2) + j(y_1 - y_2) \]
    <strong>Eşlenik ile Toplama & Çıkarma (Folie 15 — Sık Çıkar!):</strong>
    \[ \underline{z} + \underline{z}^* = (x + jy) + (x - jy) = 2x = 2\operatorname{Re}\{\underline{z}\} \quad (\text{Tamamen REEL!}) \]
    \[ \underline{z} - \underline{z}^* = (x + jy) - (x - jy) = j2y = j2\operatorname{Im}\{\underline{z}\} \quad (\text{Tamamen SANAL!}) \]
  </div>

  <div class="formula-box">
    <h4>Çarpma — Multiplikation (Folie 16)</h4>
    Dağılma özelliği (Distributivgesetz) ve \(j^2 = -1\) kullanılır:
    \[ \underline{z}_3 = \underline{z}_1 \cdot \underline{z}_2 = (x_1 + jy_1)\cdot(x_2 + jy_2) = x_1 x_2 + \underbrace{j^2}_{-1} y_1 y_2 + jx_1 y_2 + jx_2 y_1 = (x_1 x_2 - y_1 y_2) + j(x_1 y_2 + x_2 y_1) \]
    \[ x_3 = \operatorname{Re}\{\underline{z}_3\} = x_1 x_2 - y_1 y_2, \qquad y_3 = \operatorname{Im}\{\underline{z}_3\} = x_1 y_2 + x_2 y_1, \qquad \underline{z}_3 = \operatorname{Re}\{\underline{z}_3\} + j\operatorname{Im}\{\underline{z}_3\} \]
    <strong>Eşlenik ile Çarpma (Folie 16 — Çok Önemli!):</strong>
    \[ \underline{z}\cdot\underline{z}^* = (x + jy)\cdot(x - jy) = x^2 - jxy + jxy - j^2 y^2 = x^2 + y^2 = |\underline{z}|^2 \]
    <em>Sonuç genliğin karesidir; her zaman REEL ve NEGATİF OLMAYAN (\(\ge 0\)) bir sayıdır!</em><br>
    <strong>Polar Formda Çarpma (Folie 22):</strong> Genlikler çarpılır, fazlar toplanır:
    \[ \underline{z}_1 \cdot \underline{z}_2 = (r_1 e^{j\alpha_1}) \cdot (r_2 e^{j\alpha_2}) = (r_1 \cdot r_2)\, e^{j(\alpha_1 + \alpha_2)} \]
  </div>

  <div class="formula-box">
    <h4>Bölme — Division (Folie 17)</h4>
    Paydayı reel yapmak için kesir <strong>paydanın kompleks eşleniği (\(\underline{z}_2^*\)) ile genişletilir</strong> (bu kesri \(1 = \frac{\underline{z}_2^*}{\underline{z}_2^*}\) ile çarpmaktır!):
    \[ \underline{z}_3 = \frac{\underline{z}_1}{\underline{z}_2} = \frac{\underline{z}_1}{\underline{z}_2}\cdot\underbrace{\frac{\underline{z}_2^*}{\underline{z}_2^*}}_{=1} = \frac{\underline{z}_1 \cdot \underline{z}_2^*}{|\underline{z}_2|^2} \]
    Açık Kartezyen Formül (Folie 17):
    \[ \underline{z}_3 = \frac{(x_1 + jy_1)\cdot(x_2 - jy_2)}{(x_2 + jy_2)\cdot(x_2 - jy_2)} = \frac{x_1 x_2 + y_1 y_2}{x_2^2 + y_2^2} + j\,\frac{x_2 y_1 - x_1 y_2}{x_2^2 + y_2^2} = x_3 + jy_3 \]
    <strong>Polar Formda Bölme:</strong> Genlikler bölünür, fazlar çıkarılır:
    \[ \frac{\underline{z}_1}{\underline{z}_2} = \frac{r_1 e^{j\alpha_1}}{r_2 e^{j\alpha_2}} = \frac{r_1}{r_2}\, e^{j(\alpha_1 - \alpha_2)} \]
  </div>
</div>

<!-- FOLIE 18-25: RECHENBEISPIELE, SİNÜS/KOSİNÜS GRAFİKLERİ & KOCHREZEPTE -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">4. Slayttaki Tüm Örnekler (Rechenbeispiel 1–3), Dalga Grafikleri & Kochrezepte</div>
    </div>
    <span class="slide-badge">Folie 18–25</span>
  </div>

  <div class="step-card" style="margin-bottom:14px">
    <h4 style="margin-top:0">Rechenbeispiel 1 (Folie 19): \(\underline{z} = 3 + 4j\) sayısını Polar forma çevir</h4>
    <ol>
      <li>Reel ve sanal kısmı oku: \(x = \operatorname{Re}\{\underline{z}\} = 3\), \(y = \operatorname{Im}\{\underline{z}\} = 4\).</li>
      <li>Betrag \(r\): \(r = \sqrt{x^2 + y^2} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5\).</li>
      <li>Faz \(\alpha\) ve Bölge kontrolü: \(x > 0, y > 0 \Rightarrow\) <strong>1. Bölge (Quadrant 1)</strong>, ek açı yok!
        \[ \alpha = \tan^{-1}\!\left(\frac{y}{x}\right) = \tan^{-1}\!\left(\frac{4}{3}\right) \approx 53{,}13^\circ \]
      </li>
      <li>Polar form: \(\underline{z} = r e^{j\alpha} = 5 e^{j53{,}13^\circ}\).</li>
    </ol>
  </div>

  <div class="step-card" style="margin-bottom:14px">
    <h4 style="margin-top:0">Rechenbeispiel 2 (Folie 20–21): \(\underline{z} = 4e^{j45^\circ}\) sayısını Kartezyen forma çevir & Dalga Grafiği Analizi</h4>
    <ol>
      <li>Betrag ve Fazı oku: \(\underline{z} = r e^{j\alpha} \Rightarrow r = 4\) ve \(\alpha = 45^\circ = \frac{\pi}{4}\).</li>
      <li>Reel kısım (Folie 20 Cosinuswelle):
        \[ \operatorname{Re}\{\underline{z}\} = x = r\cdot\cos(\alpha) = 4\cdot\cos(45^\circ) = 4\cdot\frac{\sqrt{2}}{2} = 2\sqrt{2} \approx 2{,}828 \]
      </li>
      <li>Sanal kısım (Folie 21 Sinuswelle):
        \[ \operatorname{Im}\{\underline{z}\} = y = r\cdot\sin(\alpha) = 4\cdot\sin(45^\circ) = 4\cdot\frac{\sqrt{2}}{2} = 2\sqrt{2} \approx 2{,}828 \]
      </li>
      <li>Kartezyen form: \(\underline{z} = x + jy = 2{,}828 + j2{,}828\).</li>
    </ol>

    <!-- Folie 20 & 21 Wave Analysis SVG -->
    <div class="diagram-box">
      <svg viewBox="0 0 700 220" width="660" height="208" xmlns="http://www.w3.org/2000/svg">
        <!-- Axes -->
        <line x1="55" y1="100" x2="670" y2="100" stroke="#94a3b8" stroke-width="1.3"/>
        <line x1="55" y1="20" x2="55" y2="180" stroke="#334155" stroke-width="1.5"/>
        <!-- Grid lines at every 45 deg (75px per 45deg) -->
        <g stroke="#e2e8f0" stroke-dasharray="3,3">
          <line x1="130" y1="25" x2="130" y2="175"/><line x1="205" y1="25" x2="205" y2="175"/>
          <line x1="280" y1="25" x2="280" y2="175"/><line x1="355" y1="25" x2="355" y2="175"/>
          <line x1="430" y1="25" x2="430" y2="175"/><line x1="505" y1="25" x2="505" y2="175"/>
          <line x1="580" y1="25" x2="580" y2="175"/><line x1="655" y1="25" x2="655" y2="175"/>
          <line x1="55" y1="30" x2="655" y2="30"/><line x1="55" y1="170" x2="655" y2="170"/>
        </g>
        <!-- Y labels -->
        <text x="48" y="34" text-anchor="end" font-size="11" fill="#334155">+1.0</text>
        <text x="48" y="104" text-anchor="end" font-size="11" fill="#334155">0.0</text>
        <text x="48" y="174" text-anchor="end" font-size="11" fill="#334155">−1.0</text>

        <!-- Cosine wave (Blue - Folie 20) -->
        <path d="M55,30 C95,30 155,60 205,100 C255,140 315,170 355,170 C395,170 455,140 505,100 C555,60 615,30 655,30" fill="none" stroke="#00549f" stroke-width="2.6"/>
        <!-- Sine wave (Teal - Folie 21) -->
        <path d="M55,100 C105,60 165,30 205,30 C245,30 305,60 355,100 C405,140 465,170 505,170 C545,170 605,140 655,100" fill="none" stroke="#0098a1" stroke-width="2.6"/>

        <!-- 45 deg intersection highlight -->
        <circle cx="130" cy="50.5" r="6" fill="#d97706" stroke="#fff" stroke-width="2"/>
        <text x="140" y="45" font-size="11.5" font-weight="800" fill="#b45309">45° (π/4): cos = sin = √2/2 ≈ 0,707</text>

        <!-- Key points -->
        <circle cx="55" cy="30" r="3.5" fill="#00549f"/><circle cx="205" cy="100" r="3.5" fill="#00549f"/>
        <circle cx="355" cy="170" r="3.5" fill="#00549f"/><circle cx="505" cy="100" r="3.5" fill="#00549f"/>
        <circle cx="655" cy="30" r="3.5" fill="#00549f"/>
        <circle cx="55" cy="100" r="3.5" fill="#0098a1"/><circle cx="205" cy="30" r="3.5" fill="#0098a1"/>
        <circle cx="355" cy="100" r="3.5" fill="#0098a1"/><circle cx="505" cy="170" r="3.5" fill="#0098a1"/>

        <!-- X labels (Grad + Bogenmaß) -->
        <g font-size="10.5" text-anchor="middle" fill="#152238">
          <text x="55" y="195">0°</text><text x="55" y="210" fill="#64748b">0</text>
          <text x="130" y="195" font-weight="700" fill="#b45309">45°</text><text x="130" y="210" fill="#b45309">π/4</text>
          <text x="205" y="195">90°</text><text x="205" y="210" fill="#64748b">π/2</text>
          <text x="280" y="195">135°</text><text x="280" y="210" fill="#64748b">3π/4</text>
          <text x="355" y="195">180°</text><text x="355" y="210" fill="#64748b">π</text>
          <text x="430" y="195">225°</text><text x="430" y="210" fill="#64748b">5π/4</text>
          <text x="505" y="195">270°</text><text x="505" y="210" fill="#64748b">3π/2</text>
          <text x="580" y="195">315°</text><text x="580" y="210" fill="#64748b">7π/4</text>
          <text x="655" y="195">360°</text><text x="655" y="210" fill="#64748b">2π</text>
        </g>
        <!-- Legend -->
        <rect x="470" y="6" width="215" height="22" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
        <line x1="480" y1="17" x2="500" y2="17" stroke="#00549f" stroke-width="2.5"/>
        <text x="505" y="21" font-size="11" font-weight="700" fill="#00549f">cos(α) (F.20)</text>
        <line x1="585" y1="17" x2="605" y2="17" stroke="#0098a1" stroke-width="2.5"/>
        <text x="610" y="21" font-size="11" font-weight="700" fill="#0098a1">sin(α) (F.21)</text>
      </svg>
      <div class="diagram-caption">Folie 20 & 21 Grafik Analizi: Kosinüs dalgası sinüsten 90° (π/2) öndedir (cos(0°)=1, sin(0°)=0). 45°'de her ikisi de √2/2 ≈ 0,707 değerinde kesişir; 135°'de cos=−0,707 iken sin=+0,707'dir (2. bölge işareti!).</div>
    </div>
  </div>

  <div class="step-card" style="margin-bottom:14px">
    <h4 style="margin-top:0">Rechenbeispiel 3 (Folie 22): \(\underline{z} = (2+j)\cdot(3-2j)\) — İki Yöntemin Karşılaştırması</h4>
    <p><strong>Yöntem A (Kartezyen — Doğrudan Dağıtma):</strong></p>
    \[ \underline{z} = (2+j)\cdot(3-2j) = 2\cdot 3 + 2\cdot(-2j) + j\cdot 3 + j\cdot(-2j) = 6 - 4j + 3j - 2\underbrace{j^2}_{-1} = 6 - j + 2 = \mathbf{8 - j} \]
    <p><strong>Yöntem B (Polar — Önce Polara Çevir, Sonra Çarp):</strong></p>
    <ul>
      <li>\(\underline{z}_1 = 2+j\): \(r_1 = \sqrt{2^2 + 1^2} = \sqrt{5} \approx 2{,}236\), \(\alpha_1 = \tan^{-1}\!\left(\frac{1}{2}\right) \approx 26{,}565^\circ\) (1. Bölge).</li>
      <li>\(\underline{z}_2 = 3-2j\): \(r_2 = \sqrt{3^2 + (-2)^2} = \sqrt{13} \approx 3{,}606\), \(\alpha_2 = \tan^{-1}\!\left(\frac{-2}{3}\right) \approx -33{,}69^\circ\) (4. Bölge).</li>
      <li>Genlikleri çarp, fazları topla:
        \[ \underline{z} = 2{,}236 e^{j26{,}565^\circ}\cdot 3{,}606 e^{-j33{,}69^\circ} = 8{,}063\, e^{j(26{,}565^\circ - 33{,}69^\circ)} = \mathbf{8{,}063\, e^{-j7{,}12^\circ}} \]
      </li>
      <li><em>Sağlama:</em> \(8-j \implies r = \sqrt{8^2+(-1)^2} = \sqrt{65} \approx 8{,}0623\), \(\alpha = \tan^{-1}(-1/8) \approx -7{,}125^\circ\). (Ara basamakları yuvarlamadan hesap makinesinde tutarsan tam 8,0623 çıkar!)</li>
    </ul>
  </div>

  <h3>Kochrezepte — Sınav Yemek Tarifleri (Folie 23–25)</h3>
  <div class="grid-2">
    <div class="formula-box">
      <h4>Tarif 1: Kartezyen → Polar (Folie 24)</h4>
      <ol>
        <li>\(x = \operatorname{Re}\{\underline{z}\}\), \(y = \operatorname{Im}\{\underline{z}\}\) oku.</li>
        <li>\(r = \sqrt{x^2 + y^2}\) hesapla.</li>
        <li><strong>Bölgeye (Quadrant) göre \(\alpha\):</strong><br>
          • <strong>Q1 (\(x>0, y>0\)):</strong> \(\alpha = \tan^{-1}(y/x)\)<br>
          • <strong>Q2 (\(x<0, y>0\)):</strong> \(\alpha = \tan^{-1}(y/x) + 180^\circ\)<br>
          • <strong>Q3 (\(x<0, y<0\)):</strong> \(\alpha = \tan^{-1}(y/x) - 180^\circ\)<br>
          • <strong>Q4 (\(x>0, y<0\)):</strong> \(\alpha = \tan^{-1}(y/x)\)<br>
          <em>Ek Özel Durum (\(x=0\)):</em> \(y>0 \Rightarrow +90^\circ\); \(y<0 \Rightarrow -90^\circ\); \(y=0, x<0 \Rightarrow 180^\circ\).
        </li>
        <li>\(\underline{z} = r e^{j\alpha}\) yaz.</li>
      </ol>
    </div>
    <div class="formula-box">
      <h4>Tarif 2: Polar → Kartezyen (Folie 25)</h4>
      <ol>
        <li>\(\underline{z} = r e^{j\alpha}\) ifadesinden \(r\) ve \(\alpha\) oku (derece mi radyan mı kontrol et!).</li>
        <li>Reel kısım: \(x = \operatorname{Re}\{\underline{z}\} = r\cdot\cos(\alpha)\).</li>
        <li>Sanal kısım: \(y = \operatorname{Im}\{\underline{z}\} = r\cdot\sin(\alpha)\).</li>
        <li>Kartezyen form: \(\underline{z} = x + jy\) yaz.</li>
      </ol>
    </div>
  </div>
</div>

<!-- FOLIE 26-28: ALLES IST SCHWINGUNG & ZEIGER ANIMASYONU -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">5. Elektroteknikte Neden Önemli? "Alles ist Schwingung" (Dönen Vektör & 3-Faz)</div>
    </div>
    <span class="slide-badge">Folie 26–28</span>
  </div>
  <p>Folie 27 üç temel uygulama gösterir: <strong>(1) Alternatif Akım & Faz Kayması</strong> (genlik \(r\) ve faz \(\alpha\), empedanslar), <strong>(2) Dönen Zeiger (Phasor) & Harmonik Dalgalar</strong> (dönen okun sanal eksene izdüşümü sinüs dalgası üretir!), <strong>(3) Enerji Sistemleri / Drehstrom</strong> (\(120^\circ\) faz farklı üç fazlı şebeke: \(\hat{U}_{L1}, \hat{U}_{L2}, \hat{U}_{L3}\)).</p>

  <div class="interactive-panel">
    <div class="controls-row">
      <button class="btn primary" id="phasorToggle">⏸ Durdur / Başlat</button>
      <div class="control-item">
        <label>Başlangıç Fazı \(\varphi_0\): <strong id="phasorPhiVal">30°</strong></label>
        <input type="range" id="phasorPhi" min="-180" max="180" step="15" value="30">
      </div>
      <label style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;cursor:pointer">
        <input type="checkbox" id="phasor3Phase"> 3-Faz (Drehstrom 120°) Göster
      </label>
    </div>
    <div class="diagram-box" style="margin:0">
      <canvas id="phasorCanvas" width="660" height="230" style="max-width:100%"></canvas>
    </div>
    <div class="diagram-caption">Folie 27 Canlı Analiz: Sol tarafta ω açısal hızıyla dönen kompleks vektörün (Zeiger) dikey izdüşümü sağda tam bir sinüs dalgası çizer. 3-Faz seçeneğiyle 120° aralıklı L1, L2, L3 sistemini (ve toplamlarının her an 0 olduğunu!) görebilirsin.</div>
  </div>
</div>
`;
