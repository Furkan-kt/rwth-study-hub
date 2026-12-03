window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   HÖMA 3 KAPITEL 1.1: VEKTORFELDER UND DEREN ABLEITUNG (Skript S. 1 - 3)
   Def. 1.1, Totale Diff., Satz 1.2, Bsp. 1.3-1.4, Def. 1.5-1.6, Bem. 1.7,
   Bsp. 1.8 (Coulomb), Def. 1.9, Satz 1.10
   ============================================================================ */
window.SECTIONS['sec-hm3-k1-grad'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 1.1 • Skript S. 1–3</span>
    <span class="hero-tag">Jacobimatrix &amp; Gradient</span>
    <span class="hero-tag">Coulomb-Potential &amp; Zentralfelder</span>
    <span class="hero-tag">2 Soru Tipi • 2 Özgün Pratik</span>
  </div>
  <h1>Kap 1.1 — Vektör Alanları, Jacobi Matrisi, Gradient ve Radyal Alanlar</h1>
  <p>RWTH Aachen <span class="de-term" data-tr="Höhere Mathematik III — Yüksek Matematik III (Prof. Dr. Christof Melcher, WS 2026/27).">HM3</span> ders notunun ilk üç sayfası eksiksiz ve sıfır ön bilgi varsayımıyla: kısmi türevden Jacobi matrisine (\(Df\)), Gradient (\(\nabla f\)) ile toplam türevlenebilirlik farkına, çok boyutlu zincir kuralından (<span class="de-term" data-tr="Çok değişkenli fonksiyonların bileşkesinin türev kuralı: D(f ∘ g)(x) = Df(g(x)) Dg(x).">Kettenregel</span>) Coulomb potansiyeline ve radyal simetrik alanlara kadar adım adım.</p>
</div>

<div class="sub-jump" aria-label="Kapitel 1.1 hızlı atlama çubuğu">
  <a href="#k1-abbr">Kısaltmalar</a>
  <a href="#k1-def11">Def. 1.1 &amp; Totale Diff.</a>
  <a href="#k1-satz12">Satz 1.2 (Zincir Kuralı) &amp; Bsp. 1.3–1.4 (\(\nabla r\))</a>
  <a href="#k1-coulomb">Def. 1.5–1.8 Coulomb</a>
  <a href="#k1-satz110">Def. 1.9 &amp; Satz 1.10 (Radyal Potansiyel)</a>
  <a href="#k1-st1">Soru Tipi 1–2</a>
  <a href="#k1-mq1">Mini Quiz</a>
</div>

<!-- KISALTMALAR VE TEMEL SÖZLÜK -->
<div class="card" id="k1-abbr">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Sembol Sözlüğü (Sıfırdan Başlangıç)</div>
    </div>
    <span class="badge cyan">Tüm Kısaltmalar Açık</span>
  </div>
  <p>Bu bölümde karşılaşacağın her kısaltmanın tam orijinal açılımı ve Türkçe anlamı aşağıdadır. Metin içinde altı kesikli çizgili Almanca terimlerin üzerine gelerek veya tıklayarak da açıklamalarını anında açabilirsin.</p>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>HM3 / HÖMA 3</strong> — <em>Höhere Mathematik III</em> (Yüksek Matematik III)</div>
    <div class="abbr-chip"><strong>RWTH</strong> — <em>Rheinisch-Westfälische Technische Hochschule Aachen</em> (RWTH Aachen Üniversitesi)</div>
    <div class="abbr-chip"><strong>Def. / Satz / Bsp. / Bem.</strong> — <em>Definition / Satz / Beispiel / Bemerkung</em> (Tanım / Teorem / Örnek / Açıklama Notu)</div>
    <div class="abbr-chip"><strong>\(Df\)</strong> — <em>Jacobimatrix</em> (Jacobi Matrisi: tüm 1. mertebe kısmi türevlerin matris tablosu)</div>
    <div class="abbr-chip"><strong>\(\operatorname{grad} f = \nabla f\)</strong> — <em>Gradient</em> (Gradyan: skaler fonksiyonun en dik artış yönü ve eğim vektörü)</div>
    <div class="abbr-chip"><strong>\(\nabla\)</strong> — <em>Nabla-Symbol</em> (Nabla operatörü: kısmi türev operatörlerini sütun vektörü olarak paketler)</div>
    <div class="abbr-chip"><strong>\(C^1 / C^k\)</strong> — <em>Stetig / k-mal stetig differenzierbar</em> (Sürekli / k kez sürekli türevlenebilir)</div>
    <div class="abbr-chip"><strong>\(\mathbb{R}^n,\; \mathbb{R}^{m\times n}\)</strong> — <em>n-dimensionaler Euklidischer Raum</em> / <em>m×n-Matrizenraum</em> (n-boyutlu uzay / m satır × n sütun matrisler)</div>
    <div class="abbr-chip"><strong>\(\hat{\mathbf{e}}_r\)</strong> — <em>Radialer Einheitsvektor</em> (Orijinden dışa bakan, uzunluğu 1 olan radyal birim vektör)</div>
    <div class="abbr-chip"><strong>\(\operatorname{const.}\)</strong> — <em>Konstante</em> (Konumdan bağımsız sabit gerçel sayı)</div>
  </div>
</div>

<!-- 1. DEF 1.1: JACOBIMATRIX, GRADIENT, NABLA, TOTALE DIFFERENZIERBARKEIT (S. 1) -->
<div class="card" id="k1-def11">
  <div class="card-header">
    <div>
      <div class="card-title">1. Jacobi Matrisi \(Df\), Gradient \(\nabla f\) ve Toplam Türevlenebilirlik</div>
    </div>
    <span class="slide-badge">Kap. 1.1 • Skript S. 1 • Def. 1.1</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bir dağın yamacında durduğunu ve elinde yükseklik haritası \(f(x_1, x_2)\) olduğunu düşün. Sadece doğuya doğru bir adım attığında yüksekliğin ne kadar arttığını ölçen sayı <span class="de-term" data-tr="Kısmi türev: diğer tüm değişkenler sabit tutulurken tek bir değişkene göre alınan türev.">partielle Ableitung</span> \(\frac{\partial f}{\partial x_1}\)'dir; sadece kuzeye adım attığındaki artış ise \(\frac{\partial f}{\partial x_2}\)'dir. Bu iki sayıyı tek bir ok hâlinde birleştirirsen eline sihirli bir pusula geçer: <span class="de-term" data-tr="Gradyan: bir skaler fonksiyonun tüm kısmi türevlerinden oluşan ve en dik artış yönünü gösteren sütun vektörü.">Gradient</span> \(\nabla f\) her zaman <strong>en dik tırmanış yönünü</strong> (<span class="de-term" data-tr="En dik artış: fonksiyon değerinin birim adımda en hızlı büyüdüğü yön.">steilster Anstieg</span>) gösterir ve okun uzunluğu da o yöndeki dikliği verir!</p>
  </div>

  <h3>Sıfırdan Ön Bilgi: Kısmi Türev (\(\partial\)) Nasıl Alınır?</h3>
  <p>Tek değişkenli bir fonksiyonun türevini \(\frac{df}{dx}\) ile yazarız. Birden fazla değişken (\(x_1, x_2, \dots, x_n\)) işin içine girdiğinde kıvrık \(\partial\) sembolünü kullanırız. Kural son derece nettir: \(\frac{\partial f}{\partial x_k}\) hesaplarken <strong>\(x_k\) dışındaki tüm değişkenleri sıradan sabit bir sayı gibi (örneğin 5 gibi) kabul edip</strong> sadece \(x_k\)'ye göre bildiğimiz türev kurallarını uygularız.</p>
  <p><strong>Mini Isınma Örneği:</strong> \(f(x_1, x_2) = x_1^2 x_2 + 3x_2\) olsun. Her bir değişkene göre kısmi türevi adım adım açalım:</p>
  \[ \begin{aligned} \frac{\partial f}{\partial x_1} &= \frac{\partial}{\partial x_1}\bigl(x_1^2 x_2\bigr) + \frac{\partial}{\partial x_1}\bigl(3x_2\bigr) = x_2 \cdot \frac{\partial}{\partial x_1}\bigl(x_1^2\bigr) + 0 = x_2 \cdot (2x_1) = 2x_1 x_2 \qquad (x_2\text{ sabit}) \\ \frac{\partial f}{\partial x_2} &= \frac{\partial}{\partial x_2}\bigl(x_1^2 x_2\bigr) + \frac{\partial}{\partial x_2}\bigl(3x_2\bigr) = x_1^2 \cdot \frac{\partial}{\partial x_2}(x_2) + 3 \cdot \frac{\partial}{\partial x_2}(x_2) = x_1^2 \cdot 1 + 3 \cdot 1 = x_1^2 + 3 \qquad (x_1\text{ sabit}) \end{aligned} \]

  <div class="formula-card">
    <h4>Definition 1.1 — Jacobimatrix, Gradient ve Nabla-Symbol <span class="badge">Skript S. 1</span></h4>
    <p>Açık bir küme (<span class="de-term" data-tr="Açık küme: içindeki her noktanın etrafında tamamen kümenin içinde kalan küçük bir küre/daire çizilebilen küme.">offene Menge</span>) \(U \subset \mathbb{R}^n\) üzerinde kısmi türevlenebilir bir \(\mathbf{f} = (f_1, \dots, f_m) : U \to \mathbb{R}^m\) dönüşümü için \(\mathbf{x} = (x_1, \dots, x_n)\) noktasındaki <span class="de-term" data-tr="Jacobi matrisi: m bileşenli bir dönüşümün n değişkene göre tüm 1. mertebe kısmi türevlerini içeren m×n matrisi.">Jacobimatrix</span>:</p>
    \[ D\mathbf{f} = \left(\frac{\partial f_j}{\partial x_k}\right)_{jk} = \begin{pmatrix} \frac{\partial f_1}{\partial x_1} & \cdots & \frac{\partial f_1}{\partial x_n} \\ \vdots & \ddots & \vdots \\ \frac{\partial f_m}{\partial x_1} & \cdots & \frac{\partial f_m}{\partial x_n} \end{pmatrix} \in \mathbb{R}^{m \times n} \]
    <p>Eğer \(f\) bir <span class="de-term" data-tr="Skaler fonksiyon: uzaydaki her noktaya tek bir gerçel sayı (ör. sıcaklık, yükseklik, potansiyel) atayan fonksiyon (m = 1).">skalare Funktion</span> ise (yani \(m = 1\), tek çıktı), <span class="de-term" data-tr="Gradyan vektörü: skaler fonksiyonun kısmi türevlerinden oluşan n×1 sütun vektörü.">Gradient</span> şöyle tanımlanır:</p>
    \[ \nabla f := \operatorname{grad} f = \begin{pmatrix} \frac{\partial f}{\partial x_1} \\ \vdots \\ \frac{\partial f}{\partial x_n} \end{pmatrix} \in \mathbb{R}^n \]
    <p>Buradaki \(\nabla\) sembolüne <span class="de-term" data-tr="Nabla sembolü: kısmi türev işlemlerini sütun vektörü biçiminde toplayan biçimsel operatör.">Nabla-Symbol</span> denir ve biçimsel olarak bir sütun vektörü (<span class="de-term" data-tr="Sütun vektörü: elemanları alt alta yazılan n×1 boyutlu vektör.">Spaltenvektor</span>) şeklindedir:</p>
    \[ \nabla = \left(\frac{\partial}{\partial x_1}, \dots, \frac{\partial}{\partial x_n}\right)^T \]
  </div>

  <p><strong>Kritik Yapısal İlişki (\(Df\) ile \(\nabla f\) Farkı):</strong> Gradient ve Jacobi matrisi kesinlikle birbirinden ayrılmalıdır! Bir skaler fonksiyon \(f : U \subset \mathbb{R}^n \to \mathbb{R}\) için \(Df \in \mathbb{R}^{1 \times n}\) bir <strong>satır vektörü</strong> (<span class="de-term" data-tr="Satır vektörü: elemanları yan yana yazılan 1×n matris.">Zeilenvektor</span>), buna karşılık \(\nabla f \in \mathbb{R}^n\) bir <strong>sütun vektörüdür</strong>. Aralarındaki bağ transpoze (devrik, \(T\)) işlemidir:</p>
  <div class="formula-card">
    \[ \nabla f = (Df)^T \qquad \text{ve genel } \mathbf{f} = (f_1,\dots,f_m)\text{ için: } D\mathbf{f} = \begin{pmatrix} (\nabla f_1)^T \\ \vdots \\ (\nabla f_m)^T \end{pmatrix} \]
  </div>
  <p>Yani \(D\mathbf{f}\) matrisinin \(j\)-inci satırı, \(f_j\) bileşen fonksiyonunun transpoze gradientidir! Gradient yalnızca 1. mertebe kısmi türevleri içerdiği için ona 1. mertebe bir <span class="de-term" data-tr="Diferansiyel operatör: bir fonksiyona türev işlemleri uygulayarak yeni bir fonksiyon veya vektör alanı üreten makine.">Differentialoperator erster Ordnung</span> denir.</p>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Boyut / Tür</th></tr>
      </thead>
      <tbody>
        <tr><td>\(U \subset \mathbb{R}^n\)</td><td>Offene Teilmenge</td><td>Tanım kümesi olan açık alt küme</td><td>\(\mathbb{R}^n\) alt kümesi</td></tr>
        <tr><td>\(D\mathbf{f}\)</td><td>Jacobimatrix</td><td>Tüm 1. mertebe kısmi türev matrisi (satır: çıktı \(j\), sütun: girdi \(k\))</td><td>\(m \times n\) matris (\(\mathbb{R}^{m\times n}\))</td></tr>
        <tr><td>\(\nabla f,\; \operatorname{grad} f\)</td><td>Gradient von \(f\)</td><td>Skaler \(f\)'nin en dik artış vektörü</td><td>\(n \times 1\) sütun vektörü (\(\mathbb{R}^n\))</td></tr>
        <tr><td>\(\nabla\)</td><td>Nabla-Symbol</td><td>Biçimsel türev operatör vektörü \((\partial/\partial x_1, \dots, \partial/\partial x_n)^T\)</td><td>Operatör vektörü</td></tr>
        <tr><td>\((\cdot)^T\)</td><td>Transponierte</td><td>Satır ile sütunu yer değiştiren devrik işlemi</td><td>\(1\times n \leftrightarrow n\times 1\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 230" width="700" height="230" role="img" aria-label="Gradient en dik tırmanış yönü ve Jacobi matrisi farkı diyagramı">
      <defs>
        <marker id="k1-arr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k1-arr-c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-cyan)" />
        </marker>
      </defs>
      <!-- Left: Contour lines & steepest ascent -->
      <text x="175" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Eşyükselti Eğrileri (Höhenlinien) &amp; ∇f</text>
      <line x1="35" y1="200" x2="315" y2="200" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="55" y1="210" x2="55" y2="35" stroke="var(--text-muted)" stroke-width="1.3" />
      <text x="315" y="194" font-size="11.5" font-weight="700" fill="var(--text-muted)">x₁</text>
      <text x="62" y="42" font-size="11.5" font-weight="700" fill="var(--text-muted)">x₂</text>
      <!-- Concentric ellipses (hill peak at 195,115) -->
      <ellipse cx="195" cy="115" rx="115" ry="70" fill="none" stroke="var(--border)" stroke-width="1.8" stroke-dasharray="5,3" />
      <ellipse cx="195" cy="115" rx="78" ry="48" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" opacity="0.7" />
      <ellipse cx="195" cy="115" rx="40" ry="25" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="195" cy="115" r="4" fill="var(--rwth-blue)" />
      <text x="195" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">Zirve (f = 3)</text>
      <text x="275" y="156" font-size="10" font-weight="700" fill="var(--accent-cyan)">f = 2</text>
      <text x="296" y="177" font-size="10" fill="var(--text-muted)">f = 1</text>
      <!-- Gradient arrows perpendicular to ellipses pointing inward to peak -->
      <line x1="118" y1="115" x2="150" y2="115" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-arr-b)" />
      <line x1="195" y1="163" x2="195" y2="141" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-arr-b)" />
      <line x1="250" y1="81" x2="226" y2="96" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-arr-b)" />
      <line x1="138" y1="81" x2="164" y2="96" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-arr-b)" />
      <text x="115" y="75" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">∇f ⊥ eşyükselti</text>
      <text x="175" y="220" text-anchor="middle" font-size="11" fill="var(--text-muted)">∇f her noktada f = c eğrisine diktir ve yüksek artışa bakar</text>

      <!-- Divider -->
      <line x1="355" y1="18" x2="355" y2="215" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Right: Df vs grad f box comparison -->
      <text x="528" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">Skaler f için Df ile ∇f Farkı</text>
      <rect x="380" y="38" width="296" height="58" rx="10" fill="var(--surface-alt)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="528" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Jacobimatrix Df ∈ ℝ¹ˣⁿ (Satır Vektörü)</text>
      <text x="528" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">Df = ( ∂f/∂x₁ , ∂f/∂x₂ , ... , ∂f/∂xₙ )</text>

      <!-- Transpose arrow -->
      <line x1="528" y1="98" x2="528" y2="124" stroke="var(--rwth-blue)" stroke-width="2.2" marker-end="url(#k1-arr-b)" />
      <text x="542" y="116" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Transpoze (·)ᵀ</text>

      <rect x="425" y="128" width="206" height="82" rx="10" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="528" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Gradient ∇f = (Df)ᵀ ∈ ℝⁿ</text>
      <text x="528" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Sütun vektörü:</text>
      <text x="528" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">(∂f/∂x₁, ..., ∂f/∂xₙ)ᵀ</text>
      <text x="528" y="203" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Doğrudan uzayda yön oku çizer!</text>
    </svg>
    <div class="diagram-caption">Solda: 2D yükseklik fonksiyonunun eşyükselti eğrileri ve onlara dik olan en dik artış vektörü \(\nabla f\). Sağda: Satır vektörü \(Df\) ile sütun vektörü \(\nabla f = (Df)^T\) ayrımı (Skript S. 1).</div>
  </div>

  <h3>Totale Differenzierbarkeit vs. Partielle vs. Stetige Differenzierbarkeit (Skript S. 1)</h3>
  <p>Tek değişkenli analizde bir fonksiyonun bir noktada türevlenebilir olması, o noktada grafiğine güzel bir <strong>teğet doğrusu</strong> çizilebilmesi demektir. Çok boyutta bunun karşılığı <strong>teğet düzlemi</strong> (doğrusal yaklaştırma) varlığıdır! Bir \(\mathbf{f} : U \subset \mathbb{R}^n \to \mathbb{R}^m\) dönüşümünün \(\mathbf{x}_0\) noktasında <span class="de-term" data-tr="Toplam türevlenebilirlik (kısaca türevlenebilirlik): fonksiyonun x₀ yakınında bir doğrusal matris dönüşümü A ile hatası |x−x₀|'dan daha hızlı sıfıra gidecek şekilde yaklaştırılabilmesi.">totale Differenzierbarkeit</span> (veya kısaca <em>Differenzierbarkeit</em>) özelliğine sahip olması şu anlama gelir: öyle bir \(A \in \mathbb{R}^{m \times n}\) matrisi vardır ki,</p>
  <div class="formula-card">
    \[ \lim_{\mathbf{x} \to \mathbf{x}_0} \frac{|\mathbf{f}(\mathbf{x}) - \mathbf{f}(\mathbf{x}_0) - A(\mathbf{x} - \mathbf{x}_0)|}{|\mathbf{x} - \mathbf{x}_0|} = 0 \]
  </div>
  <p>Eğer böyle bir \(A\) matrisi varsa bu matris <strong>tektir</strong> ve tam olarak Jacobi matrisi \(A = D\mathbf{f}(\mathbf{x}_0)\)'dır! Bu durumda özellikle tüm kısmi türevler vardır ve \(\mathbf{f}\), \(\mathbf{x}_0\)'da süreklidir.</p>
  <p><strong>Peki tersi doğru mu?</strong> Yani tüm kısmi türevler mevcutsa \(\mathbf{f}\) otomatik olarak total türevlenebilir olur mu? <strong>HAYIR!</strong> Sezgisel olarak: yalnızca \(x\)-ekseni ve \(y\)-ekseni üzerinde düz yürüyebilmek, ara yönlerde (örneğin \(y = x\) köşegeninde) yüzeyin kopmadığını veya sivrilmediğini garanti etmez.</p>
  <p><strong>Somut Karşı-Örnek:</strong> \(g(x,y) = \frac{xy}{x^2+y^2}\) (\((x,y)\neq(0,0)\)) ve \(g(0,0) = 0\) fonksiyonuna bakalım. Önce eksenler üzerindeki değerleri yazıp kısmi türevleri doğrudan fark oranı tanımıyla hesaplayalım:</p>
  \[ \begin{aligned} x\text{-ekseni } (y = 0,\; x \neq 0): &\quad g(x, 0) = \frac{x \cdot 0}{x^2 + 0^2} = 0 \implies \frac{\partial g}{\partial x}(0,0) = \lim_{h \to 0} \frac{g(h,0) - g(0,0)}{h} = \lim_{h \to 0} \frac{0 - 0}{h} = 0 \\ y\text{-ekseni } (x = 0,\; y \neq 0): &\quad g(0, y) = \frac{0 \cdot y}{0^2 + y^2} = 0 \implies \frac{\partial g}{\partial y}(0,0) = \lim_{h \to 0} \frac{g(0,h) - g(0,0)}{h} = \lim_{h \to 0} \frac{0 - 0}{h} = 0 \end{aligned} \]
  <p>Yani her iki kısmi türev de \((0,0)\)'da mevcuttur ve \(0\)'dır. Ancak \(y = x\) köşegen doğrusu boyunca orijine yaklaşırken (\(x \neq 0\)):</p>
  \[ \lim_{x \to 0} g(x, x) = \lim_{x \to 0} \frac{x \cdot x}{x^2 + x^2} = \lim_{x \to 0} \frac{x^2}{2x^2} = \lim_{x \to 0} \frac{1}{2} = \frac{1}{2} \neq 0 = g(0,0) \]
  <p>Dolayısıyla fonksiyon \((0,0)\)'da <strong>sürekli bile değildir</strong> ve bu nedenle total türevlenebilir olamaz!</p>
  <p><strong>Altın Yeterli Koşul (<span class="de-term" data-tr="Yeterli koşul: sağlandığında sonucu kesin olarak garantileyen şart.">hinreichende Bedingung</span>):</strong> Eğer \(\mathbf{f}\)'nin <strong>tüm kısmi türevleri var ve aynı zamanda sürekli</strong> ise, \(\mathbf{f}\) <span class="de-term" data-tr="Sürekli türevlenebilir (C¹): tüm birinci mertebe kısmi türevleri var ve sürekli olan fonksiyon.">stetig differenzierbar</span> (\(C^1\)) olarak adlandırılır ve bu koşul <strong>toplam türevlenebilirliği kesin olarak garanti eder!</strong></p>

  <div class="table-wrap">
    <table>
      <thead>
        <tr><th>Düzgünlük Düzeyi</th><th>Anlamı</th><th>Garanti Ettiği Özellikler</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>1. Stetig differenzierbar (\(C^1\))</strong></td><td>Tüm \(\frac{\partial f_j}{\partial x_k}\) var <strong>ve sürekli</strong></td><td>\(\implies\) Total differenzierbar, sürekli, tüm kısmi türevler var (en güvenli sınav aracı!)</td></tr>
        <tr><td><strong>2. Total differenzierbar</strong></td><td>\(A = D\mathbf{f}(\mathbf{x}_0)\) ile doğrusal yaklaştırma hatası \(o(|\mathbf{x}-\mathbf{x}_0|)\)</td><td>\(\implies\) Sürekli ve tüm kısmi türevler var (tersi \(C^1\) olmak zorunda değil)</td></tr>
        <tr><td><strong>3. Partiell differenzierbar</strong></td><td>Sadece koordinat eksenleri yönünde türevler var</td><td>Tek başına sürekliliği veya toplam türevlenebilirliği <strong>garantilemez!</strong></td></tr>
      </tbody>
    </table>
  </div>

  <div class="trap-box">
    <div class="trap-title">Klausur Tuzağı: \(Df\) vs. \(\nabla f\) ve Kısmi Türev Yanılgısı</div>
    <ul>
      <li><strong>Boyut tuzağı:</strong> Sınavda skaler bir \(f(x,y,z)\) için <em>"Bestimmen Sie die Jacobimatrix \(Df\)"</em> denirse <strong>\(1 \times 3\) satır vektörü</strong> yaz; <em>"Bestimmen Sie den Gradienten \(\nabla f\)"</em> denirse <strong>\(3 \times 1\) sütun vektörü</strong> yaz!</li>
      <li><strong>Mantık tuzağı:</strong> Çoktan seçmeli sorularda <em>"Tüm kısmi türevler \(x_0\)'da mevcutsa \(f\), \(x_0\)'da süreklidir / türevlenebilirdir"</em> ifadesi <strong>YANLIŞTIR</strong>. Kısmi türevlerin <strong>sürekli</strong> olması (\(C^1\)) şarttır!</li>
    </ul>
  </div>
</div>

<!-- 2. SATZ 1.2 (KETTENREGEL), BSP 1.3 & BSP 1.4 (S. 2) -->
<div class="card" id="k1-satz12">
  <div class="card-header">
    <div>
      <div class="card-title">2. Çok Boyutlu Zincir Kuralı (Kettenregel) &amp; Temel Örnekler</div>
    </div>
    <span class="slide-badge">Kap. 1.1 • Skript S. 2 • Satz 1.2, Bsp. 1.3–1.4</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>İki fonksiyonu arka arkaya bağladığımızı düşün: önce \(\mathbf{g}\) makinesi \(\mathbf{x}\) noktasını \(\mathbf{y} = \mathbf{g}(\mathbf{x})\) noktasına taşır, sonra \(\mathbf{f}\) makinesi bu \(\mathbf{y}\)'yi işler. Girişteki minik bir değişimin çıkışa etkisi, önce \(\mathbf{g}\)'nin yerel doğrusal büyütmesi \(D\mathbf{g}(\mathbf{x})\), ardından \(\mathbf{f}\)'nin \(\mathbf{g}(\mathbf{x})\) noktasındaki büyütmesi \(D\mathbf{f}(\mathbf{g}(\mathbf{x}))\) ile ardışık çarpılmasıdır. Yani tek boyuttaki \((f(g(x)))' = f'(g(x))g'(x)\) kuralı, çok boyutta doğrudan <strong>matris çarpımına</strong> dönüşür!</p>
  </div>

  <div class="formula-card">
    <h4>Satz 1.2 — Kettenregel (Zincir Kuralı) <span class="badge">Skript S. 2</span></h4>
    <p>\(f = f(y_1, \dots, y_m)\) türevlenebilir bir skaler fonksiyon ve \(\mathbf{g} = (g_1, \dots, g_m)\) da \(\mathbf{x} = (x_1, \dots, x_n)\) noktasında türevlenebilir bir dönüşüm olsun. Bileşke (<span class="de-term" data-tr="Fonksiyon bileşkesi: (f ∘ g)(x) = f(g(x)), önce g sonra f uygulanır.">Verkettung</span>) \((f \circ \mathbf{g})(\mathbf{x}) = f(\mathbf{g}(\mathbf{x}))\) (tanımlı olduğu yerde) \(\mathbf{x}\)'te türevlenebilirdir ve:</p>
    \[ \frac{\partial (f \circ \mathbf{g})}{\partial x_k}(\mathbf{x}) = \sum_{j=1}^m \frac{\partial f}{\partial y_j}\bigl(\mathbf{g}(\mathbf{x})\bigr)\,\frac{\partial g_j}{\partial x_k}(\mathbf{x}) \]
    <p>Genel olarak vektör değerli \(\mathbf{f} = (f_1, \dots, f_N)\) dönüşümü için her \((i, k)\) bileşeni:</p>
    \[ \frac{\partial (\mathbf{f} \circ \mathbf{g})_i}{\partial x_k}(\mathbf{x}) = \sum_{j=1}^m \frac{\partial f_i}{\partial y_j}\bigl(\mathbf{g}(\mathbf{x})\bigr)\,\frac{\partial g_j}{\partial x_k}(\mathbf{x}) \quad \Longleftrightarrow \quad \boxed{D(\mathbf{f} \circ \mathbf{g})(\mathbf{x}) = D\mathbf{f}\bigl(\mathbf{g}(\mathbf{x})\bigr)\,D\mathbf{g}(\mathbf{x})} \]
  </div>

  <h3>Beispiel 1.3 — Bir Eğri Boyunca Skaler Fonksiyonun Değişim Hızı (Skript S. 2)</h3>
  <p>Türevlenebilir bir skaler fonksiyon \(h : U \subset \mathbb{R}^n \to \mathbb{R}\) (örneğin bir odadaki sıcaklık dağılımı) ve bu uzayda hareket eden bir parçacığın türevlenebilir yörüngesi (<span class="de-term" data-tr="Eğri: [a, b] zaman aralığındaki her t'ye uzayda bir γ(t) konumu atayan fonksiyon.">Kurve</span>) \(\gamma : [a, b] \to U\) verilsin. Parçacığın \(t\) anında hissettiği sıcaklığın zamana göre değişim hızı \(\frac{d}{dt}h(\gamma(t))\) nedir?</p>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Türetim — Beispiel 1.3</span>
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: Boyutları ve Jacobi Matrislerini Yaz">
      <p>İç fonksiyon \(\gamma : [a,b] \to \mathbb{R}^n\) (\(1\) girdili, \(n\) çıktılı) olduğundan Jacobi matrisi \(n \times 1\) sütun vektörü olan hız vektörüdür:</p>
      \[ D\gamma(t) = \dot{\gamma}(t) = \begin{pmatrix} \dot{\gamma}_1(t) \\ \vdots \\ \dot{\gamma}_n(t) \end{pmatrix} \in \mathbb{R}^{n \times 1} \]
      <p>Dış fonksiyon \(h : U \subset \mathbb{R}^n \to \mathbb{R}\) (\(n\) girdili, \(1\) çıktılı) olduğundan Jacobi matrisi \(1 \times n\) satır vektörüdür: \(Dh(\mathbf{y}) = (\nabla h(\mathbf{y}))^T = \left(\frac{\partial h}{\partial y_1}, \dots, \frac{\partial h}{\partial y_n}\right)\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Satz 1.2'deki (çok değişkenli zincir kuralı: \(D(f \circ \mathbf{g})(\mathbf{x}) = Df(\mathbf{g}(\mathbf{x}))\,D\mathbf{g}(\mathbf{x})\)) matris çarpımı \(Dh(\gamma(t))\,D\gamma(t)\)'nin uyumlu olduğunu (\(1\times n\) ile \(n\times 1\) çarpılınca \(1\times 1\) tek bir sayı çıkar!) görmek için her iki matrisin boyutunu açıkça yazdık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Matris Çarpımını İç Çarpım Olarak Aç">
      <p>Satz 1.2'yi (çok değişkenli zincir kuralı: \(D(f \circ \mathbf{g})(\mathbf{x}) = Df(\mathbf{g}(\mathbf{x}))\,D\mathbf{g}(\mathbf{x})\)) uygulayıp \(1 \times n\) satır vektörü ile \(n \times 1\) sütun vektörünü bileşen bileşen çarpalım:</p>
      \[ \begin{aligned} \frac{d}{dt}h(\gamma(t)) &= Dh(\gamma(t))\,D\gamma(t) \\ &= \begin{pmatrix} \frac{\partial h}{\partial y_1}(\gamma(t)) & \frac{\partial h}{\partial y_2}(\gamma(t)) & \cdots & \frac{\partial h}{\partial y_n}(\gamma(t)) \end{pmatrix} \begin{pmatrix} \dot{\gamma}_1(t) \\ \dot{\gamma}_2(t) \\ \vdots \\ \dot{\gamma}_n(t) \end{pmatrix} \\ &= \frac{\partial h}{\partial y_1}(\gamma(t))\,\dot{\gamma}_1(t) + \frac{\partial h}{\partial y_2}(\gamma(t))\,\dot{\gamma}_2(t) + \dots + \frac{\partial h}{\partial y_n}(\gamma(t))\,\dot{\gamma}_n(t) \\ &= \sum_{j=1}^n \frac{\partial h}{\partial y_j}(\gamma(t))\,\dot{\gamma}_j(t) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki vektörün aynı sıradaki bileşenlerini çarpıp toplamak, Öklid uzayındaki standart iç çarpımın (<span class="de-term" data-tr="İç çarpım (nokta çarpım): a · b = a₁b₁ + ... + aₙbₙ şeklinde tanımlanan skaler çarpım.">Skalarprodukt</span>) tam tanımıdır.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Kapalı Vektör Formülünü Paketle">
      \[ \boxed{\frac{d}{dt}h(\gamma(t)) = \nabla h(\gamma(t)) \cdot \dot{\gamma}(t)} \qquad (\text{Skalarprodukt}) \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu formül tüm Vektör Analizi boyunca (Bem. 1.7'de — fiziksel potansiyel işaret konvansiyonu: \(\mathbf{E} = -\nabla\phi\) — potansiyel enerjinin azalışı, Satz 2.11'de — eğri integralleri için 1. Temel Teorem: \(\mathbf{F}\text{ konservatif} \iff \mathbf{F} = \nabla h\) ve \(\int_\gamma \nabla h\cdot d\mathbf{x} = h(\gamma(b)) - h(\gamma(a))\) — 1. Temel Teorem ispatı!) en sık kullanacağımız temel köprüdür.</div>
    </div>
  </div>

  <h3>Beispiel 1.4 — Öklid Normunun Gradienti \(\nabla r = \hat{\mathbf{e}}_r\) (Skript S. 2)</h3>
  <p>\(\mathbf{x} = (x_1, \dots, x_n)^T \in \mathbb{R}^n \setminus \{\mathbf{0}\}\) noktasının orijine olan Öklid uzaklığı \(r := |\mathbf{x}| = \sqrt{x_1^2 + \dots + x_n^2}\) olsun. Şimdi \(\nabla r\)'yi hiçbir adımı atlamadan hesaplayalım:</p>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Türetim — Beispiel 1.4</span>
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: Karekök Fonksiyonu İçin Tek Değişkenli Zincir Kuralı">
      <p>Karekök fonksiyonunu üslü biçimde \(w(u) = \sqrt{u} = u^{1/2}\) yazalım; üs kuralından dış türev \(w'(u) = \frac{1}{2}u^{\frac{1}{2}-1} = \frac{1}{2}u^{-1/2} = \frac{1}{2\sqrt{u}}\) olur. İç fonksiyon \(u(\mathbf{x}) = x_1^2 + \dots + x_j^2 + \dots + x_n^2 = r^2\)'dir. Sabit bir \(j \in \{1, \dots, n\}\) için \(x_j\)'ye göre kısmi türev alırken diğer tüm \(x_i^2\) (\(i \neq j\)) terimleri sabit olduğundan türevleri \(0\), yalnızca \(x_j^2\)'nin türevi \(2x_j\) olur:</p>
      \[ \begin{aligned} \frac{\partial u}{\partial x_j} &= \frac{\partial}{\partial x_j}\bigl(x_1^2 + \dots + x_j^2 + \dots + x_n^2\bigr) = 0 + \dots + 2x_j + \dots + 0 = 2x_j \\ \frac{\partial r}{\partial x_j} &= w'(u)\cdot\frac{\partial u}{\partial x_j} = \frac{1}{2\sqrt{x_1^2 + \dots + x_n^2}} \cdot 2x_j = \frac{2x_j}{2\sqrt{x_1^2 + \dots + x_n^2}} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pay ve paydadaki \(2\) çarpanlarını görünür kıldık; bir sonraki adımda bunları sadeleştirip \(\sqrt{x_1^2 + \dots + x_n^2}\) yerine kısaca \(r\) yazacağız.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: 2'leri Sadeleştir ve Tüm Bileşenleri Vektörde Topla">
      <p>Pay ve paydadaki \(2\)'ler birbirini götürür ve \(\mathbf{x} \neq \mathbf{0}\) olduğu için \(r = \sqrt{x_1^2 + \dots + x_n^2} > 0\) (sıfıra bölme yok!). Her \(j = 1, \dots, n\) için elde ettiğimiz kısmi türevleri sütun vektöründe toplayıp ortak \(\frac{1}{r}\) skalerini dışarı çekelim:</p>
      \[ \begin{aligned} \frac{\partial r}{\partial x_j} &= \frac{\cancel{2}\,x_j}{\cancel{2}\,\sqrt{x_1^2 + \dots + x_n^2}} = \frac{x_j}{r} \qquad (j = 1, \dots, n) \\ \nabla r &= \begin{pmatrix} \partial r / \partial x_1 \\ \vdots \\ \partial r / \partial x_n \end{pmatrix} = \begin{pmatrix} x_1 / r \\ \vdots \\ x_n / r \end{pmatrix} = \frac{1}{r}\begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix} = \frac{\mathbf{x}}{r} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tüm bileşenlerde ortak olan \(1/r\) skalerini vektör parantezinin dışına çektik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Radyal Birim Vektörü Tanımla ve Uzunluğunu Doğrula">
      \[ \boxed{\nabla r = \hat{\mathbf{e}}_r \qquad \text{burada } \hat{\mathbf{e}}_r := \frac{\mathbf{x}}{r} = \frac{\mathbf{x}}{|\mathbf{x}|}} \]
      <p><strong>Sağlama:</strong> \(\hat{\mathbf{e}}_r\)'nin uzunluğu gerçekten \(1\) mi? \(|\hat{\mathbf{e}}_r| = \left|\frac{\mathbf{x}}{r}\right| = \frac{|\mathbf{x}|}{r} = \frac{r}{r} = 1\). Evet! Ve yönü orijinden \(\mathbf{x}\)'e doğru dışarı bakar. Ayrıca uzaklık \(r\)'nin en hızlı artacağı yön de doğal olarak merkezden doğrudan uzaklaşma yönüdür — geometrik sezgiyle birebir örtüşür!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\nabla r = \hat{\mathbf{e}}_r\) formülü, bundan sonra radyal fonksiyonların \(g(r)\) gradientini alırken \(\nabla(g(r)) = g'(r)\,\nabla r = g'(r)\,\hat{\mathbf{e}}_r\) şeklinde tek satırda çalışmamızı sağlayacak!</div>
    </div>
  </div>
</div>

<!-- 3. DEF 1.5, DEF 1.6, BEM 1.7, BSP 1.8 (VEKTORFELD, GRADIENTENFELD, COULOMB) (S. 2-3) -->
<div class="card" id="k1-coulomb">
  <div class="card-header">
    <div>
      <div class="card-title">3. Vektör Alanı, Gradient Alanı, Fiziksel İşaret &amp; Coulomb Potansiyeli</div>
    </div>
    <span class="slide-badge">Kap. 1.1 • Skript S. 2–3 • Def. 1.5–1.6, Bem. 1.7, Bsp. 1.8</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Hava durumu haritasında her şehrin üzerine bir rüzgâr oku çizildiğini düşün: işte uzaydaki her \(\mathbf{x}\) noktasına bir \(\mathbf{E}(\mathbf{x})\) oku atayan bu kurala <span class="de-term" data-tr="Vektör alanı: açık bir U ⊂ ℝⁿ kümesindeki her noktaya bir ℝⁿ vektörü atayan dönüşüm.">Vektorfeld</span> (vektör alanı) denir. Eğer bu okların tamamı görünmez bir yükseklik/potansiyel haritası \(\varphi(\mathbf{x})\)'nin gradientinden doğuyorsa (\(\mathbf{E} = \nabla\varphi\)), bu özel alana <span class="de-term" data-tr="Gradyan alanı: bir skaler potansiyel φ'nin gradyanı (E = ∇φ) olarak yazılabilen vektör alanı.">Gradientenfeld</span> denir.</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 1.5 — Vektorfeld <span class="badge">Skript S. 2</span></h4>
      <p>\(U \subset \mathbb{R}^n\) açık bir alt küme olsun. Aşağıdaki dönüşüme \(U\) üzerinde bir <strong>Vektorfeld</strong> denir:</p>
      \[ \mathbf{E} = (E_1, \dots, E_n)^T : U \to \mathbb{R}^n \]
      <p>\(\mathbf{E}\), tüm bileşen fonksiyonları \(E_j\) (\(1 \le j \le n\)) \(U\) üzerinde \(k\)-kez (sürekli) türevlenebilir ise <strong>\(k\)-mal (stetig) differenzierbar</strong> (\(C^k\)) olarak adlandırılır.</p>
    </div>
    <div class="formula-card">
      <h4>Definition 1.6 — Gradientenfeld &amp; Skalarpotential <span class="badge">Skript S. 3</span></h4>
      <p>\(U \subset \mathbb{R}^n\) açık ve \(\mathbf{E} : U \to \mathbb{R}^n\) bir vektör alanı olsun. Eğer türevlenebilir bir \(\varphi : U \to \mathbb{R}\) fonksiyonu için</p>
      \[ \mathbf{E} = \nabla \varphi \]
      <p>eşitliği sağlanıyorsa, \(\mathbf{E}\)'ye \(U\) üzerinde bir <strong>Gradientenfeld</strong> ve \(\varphi\)'ye \(\mathbf{E}\)'nin bir <span class="de-term" data-tr="Skaler potansiyel: gradyanı verilen vektör alanını üreten skaler fonksiyon φ.">Skalarpotential</span>'i (skaler potansiyeli) denir.</p>
    </div>
  </div>

  <div class="callout">
    <div class="callout-title">Bemerkung 1.7 (Skript S. 3) — Fiziksel Potansiyellerde Eksi İşareti Konvansiyonu</div>
    <p>Fizikte elektrostatik veya kütleçekim potansiyeli \(\phi\) ile çalışırken geleneksel olarak işaret ters seçilir: \(\mathbf{E} = -\nabla \phi\) (<span class="de-term" data-tr="Potansiyel alanı: fiziksel gelenekte E = −∇ϕ olarak tanımlanan kuvvet/alan vektörü.">Potentialfeld</span>), yani \(\nabla\phi = -\mathbf{E}\). <strong>Neden?</strong> Alan çizgileri (<span class="de-term" data-tr="Alan çizgileri: her noktada vektör alanına teğet olan eğriler.">Feldlinien</span>) boyunca hareket eden bir parçacığın hız vektörü \(\dot{\gamma}(t)\), alan vektörü \(\mathbf{E}(\gamma(t))\) ile aynı yönlüdür (yani \(\mathbf{E}(\gamma(t))\cdot\dot{\gamma}(t) > 0\)). Beispiel 1.3'teki (eğri boyunca türev: \(\frac{d}{dt}h(\gamma(t)) = \nabla h(\gamma(t)) \cdot \dot{\gamma}(t)\)) zincir kuralını \(\phi\)'ye uygulayıp \(\nabla\phi = -\mathbf{E}\) yerine koyarsak:</p>
    \[ \frac{d}{dt}\phi(\gamma(t)) = \nabla\phi(\gamma(t)) \cdot \dot{\gamma}(t) = \bigl(-\mathbf{E}(\gamma(t))\bigr) \cdot \dot{\gamma}(t) = -\bigl(\underbrace{\mathbf{E}(\gamma(t)) \cdot \dot{\gamma}(t)}_{>\,0}\bigr) < 0 \]
    <p>Bu negatif türev, alan yönünde serbest bırakılan bir parçacığın <strong>potansiyel enerjisinin daima azaldığını</strong> (yokuş aşağı aktığını) gösterir! Matematikte bir alanın Gradientenfeld olup olmadığını incelerken işaret önemsizdir; çünkü \(\mathbf{E} = -\nabla\phi = \nabla(-\phi)\) olduğundan \(\varphi := -\phi\) yine bir skaler potansiyeldir.</p>
  </div>

  <h3>Beispiel 1.8 — Coulomb-Potential (Skript S. 3)</h3>
  <p>\(Q \in \mathbb{R}\) sabit bir elektrik yükü ve \(\mathbf{x} \in \mathbb{R}^3 \setminus \{\mathbf{0}\}\), \(r = |\mathbf{x}|\) olmak üzere <span class="de-term" data-tr="Coulomb potansiyeli: orijindeki Q nokta yükünün 3D uzayda oluşturduğu u(x) = Q/(4πr) elektrostatik potansiyeli.">Coulomb-Potential</span> şöyle tanımlanır:</p>
  <div class="formula-card">
    \[ u(\mathbf{x}) = \frac{Q}{4\pi r} \qquad \text{für } r = |\mathbf{x}| \text{ und } \mathbf{x} \in \mathbb{R}^3 \setminus \{\mathbf{0}\} \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Türetim — Beispiel 1.8 (Coulomb Alanı)</span>
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: Bileşke Yapıyı Tanı ve r'ye Göre Türev Al">
      <p>\(u(\mathbf{x}) = g(r(\mathbf{x}))\) bileşkesidir; burada sabit katsayı \(\frac{Q}{4\pi}\) dışarı alınırsa \(g(r) = \frac{Q}{4\pi} \cdot r^{-1}\). Tek değişkenli üs türev kuralı \((r^p)' = p\,r^{p-1}\)'i \(p = -1\) için uygulayalım:</p>
      \[ \begin{aligned} g'(r) = \frac{d}{dr}\left(\frac{Q}{4\pi r}\right) &= \frac{Q}{4\pi}\cdot\frac{d}{dr}\bigl(r^{-1}\bigr) \\ &= \frac{Q}{4\pi}\cdot\bigl(-1 \cdot r^{-1-1}\bigr) = \frac{Q}{4\pi}\cdot\bigl(-r^{-2}\bigr) = -\frac{Q}{4\pi r^2} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her bileşene tek tek \(\sqrt{x_1^2+x_2^2+x_3^2}\) üzerinden uzun bölüm türevi almak yerine, \(u\)'yu \(r\)'nin fonksiyonu olarak yazdık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Satz 1.2 (Zincir Kuralı) ve Bsp. 1.4'ü (Öklid normu gradienti: ∇r = x/r = êᵣ) Birleştir">
      <p>Her \(j \in \{1, 2, 3\}\) için Satz 1.2 (zincir kuralı) ve Beispiel 1.4 (\(\frac{\partial r}{\partial x_j} = \frac{x_j}{r}\)) birlikte uygulandığında:</p>
      \[ \begin{aligned} \frac{\partial u}{\partial x_j}(\mathbf{x}) &= g'(r)\,\frac{\partial r}{\partial x_j} = \left(-\frac{Q}{4\pi r^2}\right)\cdot\frac{x_j}{r} \\ \implies \nabla u(\mathbf{x}) &= g'(r)\,\nabla r = -\frac{Q}{4\pi r^2}\,\hat{\mathbf{e}}_r \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(Q > 0\) iken orijine yaklaştıkça potansiyel \(u = \frac{Q}{4\pi r}\) büyür; bu yüzden en dik artış yönü olan \(\nabla u\) eksi işaretiyle <strong>orijine doğru</strong> (\(-\hat{\mathbf{e}}_r\)) bakar!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Fiziksel Elektrik Alanı E = −∇u">
      <p>Bemerkung 1.7'deki (fiziksel potansiyel işaret konvansiyonu: \(\mathbf{E} = -\nabla\phi\)) fiziksel işaret konvansiyonuyla \(\mathbf{E}(\mathbf{x}) = -\nabla u(\mathbf{x})\) tanımlayalım ve \(\hat{\mathbf{e}}_r = \frac{\mathbf{x}}{r}\) tanımını yerine koyalım:</p>
      \[ \begin{aligned} \mathbf{E}(\mathbf{x}) = -\nabla u(\mathbf{x}) &= -\left(-\frac{Q}{4\pi r^2}\,\hat{\mathbf{e}}_r\right) = +\frac{Q}{4\pi r^2}\,\hat{\mathbf{e}}_r \\ &= \frac{Q}{4\pi r^2} \cdot \frac{\mathbf{x}}{r} = \boxed{\frac{Q}{4\pi r^3}\,\mathbf{x}} \end{aligned} \]
      <p>Bu ifade (uygun birimlerde, \(\varepsilon_0 = 1\)) orijindeki bir \(Q\) nokta yükünün (<span class="de-term" data-tr="Nokta yük: uzayda tek bir noktada (burada orijinde) yoğunlaşmış ideal elektrik yükü.">Punktladung</span>) oluşturduğu <strong>elektrik alanıdır</strong>: \(Q > 0\) için oklar merkezden dışarı iter, şiddeti uzaklığın karesiyle ters orantılı (\(1/r^2\)) azalır.</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\hat{\mathbf{e}}_r = \mathbf{x}/r\) yerine konduğunda paydadaki kuvvetin \(r^2 \cdot r = r^3\)'e çıktığına özellikle dikkat et — bu sınavların klasik ayrıntısıdır!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 240" width="640" height="240" role="img" aria-label="Coulomb potansiyeli eşpotansiyel daireleri ve radyal 1/r^2 elektrik alanı diyagramı">
      <defs>
        <marker id="k1-coul-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k1-coul-in" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <text x="200" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Coulomb Alanı E(x) = (Q / 4πr²) êᵣ (Q &gt; 0)</text>
      <!-- Equipotential circles -->
      <circle cx="200" cy="130" r="36" fill="none" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="4,3" />
      <circle cx="200" cy="130" r="68" fill="none" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="4,3" />
      <circle cx="200" cy="130" r="98" fill="none" stroke="var(--border)" stroke-width="1.3" stroke-dasharray="4,3" />
      <!-- Inner ring strong arrows (length ~28) -->
      <line x1="236" y1="130" x2="266" y2="130" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-coul-arr)" />
      <line x1="164" y1="130" x2="134" y2="130" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-coul-arr)" />
      <line x1="200" y1="94" x2="200" y2="64" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-coul-arr)" />
      <line x1="200" y1="166" x2="200" y2="196" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-coul-arr)" />
      <line x1="225" y1="105" x2="246" y2="84" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-coul-arr)" />
      <line x1="175" y1="105" x2="154" y2="84" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-coul-arr)" />
      <line x1="225" y1="155" x2="246" y2="176" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-coul-arr)" />
      <line x1="175" y1="155" x2="154" y2="176" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#k1-coul-arr)" />
      <!-- Outer ring shorter arrows (1/r^2 decay, length ~15) -->
      <line x1="278" y1="130" x2="294" y2="130" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.75" marker-end="url(#k1-coul-arr)" />
      <line x1="122" y1="130" x2="106" y2="130" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.75" marker-end="url(#k1-coul-arr)" />
      <line x1="200" y1="52" x2="200" y2="36" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.75" marker-end="url(#k1-coul-arr)" />
      <line x1="200" y1="208" x2="200" y2="224" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.75" marker-end="url(#k1-coul-arr)" />
      <line x1="255" y1="75" x2="266" y2="64" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.75" marker-end="url(#k1-coul-arr)" />
      <line x1="145" y1="75" x2="134" y2="64" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.75" marker-end="url(#k1-coul-arr)" />
      <line x1="255" y1="185" x2="266" y2="196" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.75" marker-end="url(#k1-coul-arr)" />
      <line x1="145" y1="185" x2="134" y2="196" stroke="var(--rwth-blue)" stroke-width="2" opacity="0.75" marker-end="url(#k1-coul-arr)" />
      <!-- Origin charge +Q -->
      <circle cx="200" cy="130" r="14" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.2" />
      <text x="200" y="135" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-red)">+Q</text>
      <!-- Sample inward ∇u arrow -->
      <line x1="296" y1="100" x2="274" y2="108" stroke="var(--accent-red)" stroke-width="2.2" marker-end="url(#k1-coul-in)" />
      <text x="300" y="96" font-size="11" font-weight="800" fill="var(--accent-red)">∇u (içe)</text>

      <!-- Legend / Key properties on right -->
      <rect x="370" y="34" width="250" height="186" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5" />
      <text x="386" y="58" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Önemli Özellikler (S. 3):</text>
      <text x="386" y="82" font-size="11.5" fill="var(--text)">• Tanım kümesi: ℝ³ \ {0}</text>
      <text x="386" y="100" font-size="11.5" fill="var(--text)"> (r = 0 orijini tekilliktir!)</text>
      <text x="386" y="124" font-size="11.5" fill="var(--accent-cyan)" font-weight="700">• Kesikli çemberler: u = const.</text>
      <text x="386" y="142" font-size="11.5" fill="var(--text)"> (Eşpotansiyel yüzeyler)</text>
      <text x="386" y="166" font-size="11.5" fill="var(--rwth-blue)" font-weight="700">• Mavi oklar: E = −∇u (dışa)</text>
      <text x="386" y="184" font-size="11.5" fill="var(--text)"> Şiddet ~ 1/r² hızla azalır</text>
      <text x="386" y="206" font-size="11.5" fill="var(--accent-red)" font-weight="700">• Kırmızı ok: ∇u = −E (içe)</text>
    </svg>
    <div class="diagram-caption">Orijindeki \(+Q\) nokta yükünün kesit görünümü: Eşpotansiyel çemberlere dik, \(1/r^2\) ile zayıflayan radyal elektrik alanı \(\mathbf{E} = -\nabla u\) (Bsp. 1.8: Coulomb potansiyeli \(u(\mathbf{x}) = \frac{Q}{4\pi r}\) ve alanı \(\mathbf{E} = -\nabla u = \frac{Q}{4\pi r^2}\hat{\mathbf{e}}_r\)).</div>
  </div>
</div>

<!-- 4. DEF 1.9 & SATZ 1.10 (ZENTRALFELD VS RADIALSYMMETRISCH) (S. 3) -->
<div class="card" id="k1-satz110">
  <div class="card-header">
    <div>
      <div class="card-title">4. Merkezi Alanlar (Zentralfelder) vs. Radyal Simetrik Alanlar</div>
    </div>
    <span class="slide-badge">Kap. 1.1 • Skript S. 3 • Def. 1.9 &amp; Satz 1.10</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Her iki alanda da uzaydaki tüm oklar bir bisiklet tekerleğinin telleri gibi ya tam merkezden dışarıya ya da merkeze doğru bakar (yön hep \(\pm\hat{\mathbf{e}}_r\)). Fark okların <strong>uzunluğundadır</strong>: Bir <span class="de-term" data-tr="Merkezi alan: her x noktasında radyal birim vektör ê_r'nin bir f(x) skaler katı olan vektör alanı.">Zentralfeld</span>'de aynı çember üzerinde doğudaki ok uzun, kuzeydeki ok kısa olabilir (\(f(\mathbf{x})\) açıya bağlıdır). Buna karşılık <span class="de-term" data-tr="Radyal simetrik vektör alanı: F(x) = f(r) ê_r biçiminde, büyüklüğü yalnızca orijine uzaklık r = |x|'e bağlı olan merkezi alan.">radialsymmetrisch</span> bir alanda merkeze aynı uzaklıktaki her noktada ok boyu birebir aynıdır (\(f(r)\)) — ve işte bu simetri, skaler potansiyeli tek bir 1D integralle bulmamızı sağlar!</p>
  </div>

  <div class="formula-card">
    <h4>Definition 1.9 — Zentralfeld &amp; Radialsymmetrisches Vektorfeld <span class="badge">Skript S. 3</span></h4>
    <ul>
      <li>Bir skaler fonksiyon \(f(\mathbf{x})\) için \(\mathbf{F}(\mathbf{x}) = f(\mathbf{x})\,\hat{\mathbf{e}}_r\) biçimindeki vektör alanına <strong>Zentralfeld</strong> denir.</li>
      <li>Eğer skaler katsayı yalnızca \(r = |\mathbf{x}|\) uzaklığına bağlıysa, yani \(\mathbf{F}(\mathbf{x}) = f(r)\,\hat{\mathbf{e}}_r\) biçimindeyse \(\mathbf{F}\)'ye <strong>radialsymmetrisch</strong> denir.</li>
    </ul>
  </div>

  <div class="formula-card">
    <h4>Satz 1.10 — Radyal Simetrik Alanların Skaler Potansiyeli <span class="badge">Skript S. 3</span></h4>
    <p>\((0, \infty)\) aralığında sürekli bir \(f = f(r)\) fonksiyonu için her radyal simetrik vektör alanı \(\mathbf{F}(\mathbf{x}) = f(r)\,\hat{\mathbf{e}}_r\), \(\mathbb{R}^n \setminus \{\mathbf{0}\}\) üzerinde bir <strong>Gradientenfeld</strong>'dir (\(\mathbf{F} = \nabla \varphi\)). Skaler potansiyel:</p>
    \[ \varphi(\mathbf{x}) = \phi(r) \qquad \text{burada } \phi(r) = \int f(r)\,dr + \operatorname{const.} \]
    <p>yani \(\phi\), \(f\)'nin herhangi bir <span class="de-term" data-tr="Belirsiz integral / ilkel fonksiyon: türevi f(r) olan ϕ(r) fonksiyonu (ϕ'(r) = f(r)).">Stammfunktion</span>'udur (ilkel fonksiyonu).</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım İspat — Satz 1.10</span>
      <span class="step-counter">Adım 1 / 2</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: İlkel Fonksiyonun Varlığı ve Kısmi Türevi">
      <p>\(f\), \((0, \infty)\) üzerinde sürekli olduğu için Analiz'in Temel Teoremi gereği türevi \(\phi'(r) = f(r)\) olan türevlenebilir bir \(\phi(r) = \int f(r)\,dr + \operatorname{const.}\) ilkel fonksiyonu daima vardır. Şimdi \(\varphi(\mathbf{x}) := \phi(r(\mathbf{x}))\) bileşke fonksiyonunun \(j\)-inci kısmi türevini Satz 1.2 (zincir kuralı) ve Beispiel 1.4 (\(\frac{\partial r}{\partial x_j} = \frac{x_j}{r}\)) ile adım adım hesaplayalım:</p>
      \[ \begin{aligned} \frac{\partial \varphi}{\partial x_j}(\mathbf{x}) &= \frac{\partial}{\partial x_j}\bigl(\phi(r(\mathbf{x}))\bigr) \\ &= \phi'(r(\mathbf{x})) \cdot \frac{\partial r}{\partial x_j}(\mathbf{x}) \qquad (\text{zincir kuralı}) \\ &= f(r) \cdot \frac{x_j}{r} \qquad \bigl(\phi'(r) = f(r)\text{ ve }\partial_{x_j} r = x_j/r\bigr) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Beispiel 1.4'te (Öklid normu gradienti: \(\nabla r = \frac{\mathbf{x}}{r} = \hat{\mathbf{e}}_r\)) kanıtladığımız \(\frac{\partial r}{\partial x_j} = \frac{x_j}{r}\) sonucunu yerine koyarak \(j\)-inci bileşeni açıkça yazdık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Gradient Vektörünü Toparla">
      <p>Tüm \(j = 1, \dots, n\) bileşenlerini sütun vektörü olarak birleştirip ortak skaler \(\frac{f(r)}{r}\)'yi parantez dışına alalım:</p>
      \[ \begin{aligned} \nabla \varphi(\mathbf{x}) &= \begin{pmatrix} f(r)\,\frac{x_1}{r} \\ \vdots \\ f(r)\,\frac{x_n}{r} \end{pmatrix} = f(r)\cdot\frac{1}{r}\begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix} \\ &= f(r)\,\frac{\mathbf{x}}{r} = f(r)\,\hat{\mathbf{e}}_r = \mathbf{F}(\mathbf{x}) \qquad \forall \mathbf{x} \in \mathbb{R}^n \setminus \{\mathbf{0}\} \end{aligned} \]
      <p><strong>Skript S. 3 Önemli İleriye Dönük Not:</strong> Daha sonra göreceğimiz gibi bunun tersi de geçerlidir: Bir <em>Zentralfeld</em>, <strong>ancak ve ancak</strong> <em>radialsymmetrisch</em> ise bir Gradientenfeld'dir! (Örneğin 2D'de \(\mathbf{F}(x,y) = x\,\hat{\mathbf{e}}_r = \frac{x}{\sqrt{x^2+y^2}}(x,y)^T\) bir Zentralfeld'dir ama radyal simetrik değildir; bu yüzden Gradientenfeld olamaz.)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Radyal bir alan görür görmez integrabilite testiyle zaman kaybetmek yerine tek bir 1D integral ile potansiyeli kurabilme yeteneğini kanıtladık.</div>
    </div>
  </div>

  <div class="trap-box">
    <div class="trap-title">Klausur Tuzağı: \(\mathbf{F}(\mathbf{x}) = g(r)\mathbf{x}\) ile \(f(r)\hat{\mathbf{e}}_r\) Farkı!</div>
    <p>Sınavda alan genellikle \(\mathbf{F}(\mathbf{x}) = \frac{1}{r^3}\mathbf{x}\) biçiminde (\(\hat{\mathbf{e}}_r\) yerine \(\mathbf{x}\) ile) verilir! Hemen \(1/r^3\)'ün integralini alırsan <strong>YANLIŞ</strong> yaparsın! Önce \(\mathbf{x} = r\hat{\mathbf{e}}_r\) dönüşümünü yapmalısın:</p>
    \[ g(r)\,\mathbf{x} = g(r)\,(r\hat{\mathbf{e}}_r) = \underbrace{\bigl(r\,g(r)\bigr)}_{f(r)}\,\hat{\mathbf{e}}_r \implies \phi(r) = \int r\,g(r)\,dr + \operatorname{const.} \]
    <p>Örneğin \(\mathbf{F}(\mathbf{x}) = \frac{1}{r^3}\mathbf{x}\) için adım adım:</p>
    \[ \begin{aligned} \mathbf{F}(\mathbf{x}) &= \frac{1}{r^3}\cdot(r\hat{\mathbf{e}}_r) = \frac{r}{r^3}\,\hat{\mathbf{e}}_r = \frac{1}{r^2}\,\hat{\mathbf{e}}_r = r^{-2}\,\hat{\mathbf{e}}_r \implies f(r) = r^{-2} \\ \phi(r) &= \int r^{-2}\,dr + C = \frac{r^{-2+1}}{-2+1} + C = \frac{r^{-1}}{-1} + C = -\frac{1}{r} + C \end{aligned} \]
  </div>
</div>

<!-- SORU TİPLERİ VE 1'E 1 ÖZGÜN PRATİKLER -->
<div class="rezept-box" id="k1-st1">
  <div class="rezept-title">Soru Tipi 1: Jacobi Matrisi \(Df\), Gradient \(\nabla f\) ve Eğri Boyunca Zincir Kuralı — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Sana çok değişkenli bir \(h(x,y,z)\) fonksiyonu ve bir \(\gamma(t)\) eğrisi verilip \(Dh\), \(\nabla h\) veya \(\frac{d}{dt}h(\gamma(t))\) sorulur.</p>
  <ol>
    <li><strong>Kısmi türevleri tek tek hesapla:</strong> \(\frac{\partial h}{\partial x}\), \(\frac{\partial h}{\partial y}\), \(\frac{\partial h}{\partial z}\) (diğer değişkenleri sabit tut).</li>
    <li><strong>Biçime dikkat et:</strong> \(Dh\) istenirse satır vektörü \((h_x, h_y, h_z)\), \(\nabla h\) istenirse sütun vektörü \((h_x, h_y, h_z)^T\) yaz.</li>
    <li><strong>Hız vektörünü bul:</strong> \(\dot{\gamma}(t) = (\dot{\gamma}_1(t), \dot{\gamma}_2(t), \dot{\gamma}_3(t))^T\).</li>
    <li><strong>Beispiel 1.3'ü (eğri boyunca türev: \(\frac{d}{dt}h(\gamma(t)) = \nabla h(\gamma(t)) \cdot \dot{\gamma}(t)\)) uygula:</strong> \(\nabla h\)'de \((x,y,z)\) yerine \(\gamma(t)\) koordinatlarını yaz ve \(\dot{\gamma}(t)\) ile iç çarpım (nokta çarpım) al: \(\frac{d}{dt}h(\gamma(t)) = \nabla h(\gamma(t))\cdot \dot{\gamma}(t)\).</li>
    <li><strong>Elle sağlama (Plausibilitätsprüfung):</strong> Küçük fonksiyonlarda \(\gamma(t)\)'yi doğrudan \(h\) içine koyup tek değişkenli türev alarak aynı sayıyı bulduğunu doğrula!</li>
  </ol>
</div>

<div class="practice-card" id="k1-p1">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma 1 (Soru Tipi 1 — Gradient &amp; Kettenregel)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(h(x,y,z) = x^2 y + \sin(yz)\) skaler fonksiyonu ve \(\gamma(t) = \bigl(t,\; t^2,\; \pi t\bigr)^T\) eğrisi veriliyor.</p>
  <ol>
    <li>\(h\)'nin Jacobi matrisi \(Dh(x,y,z)\)'yi ve gradienti \(\nabla h(x,y,z)\)'yi hesaplayınız.</li>
    <li>Satz 1.2 (çok değişkenli zincir kuralı: \(D(f \circ \mathbf{g})(\mathbf{x}) = Df(\mathbf{g}(\mathbf{x}))\,D\mathbf{g}(\mathbf{x})\)) / Beispiel 1.3'ü (eğri boyunca türev: \(\frac{d}{dt}h(\gamma(t)) = \nabla h(\gamma(t)) \cdot \dot{\gamma}(t)\)) kullanarak \(t = 1\) anındaki \(\left.\frac{d}{dt}h(\gamma(t))\right|_{t=1}\) değişim hızını bulunuz.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Önce \(x, y, z\) değişkenlerine göre 3 kısmi türevi ayrı ayrı al. \(\sin(yz)\) teriminin \(y\)'ye göre türevinde zincir kuralından \(z\cos(yz)\), \(z\)'ye göre türevinde ise \(y\cos(yz)\) çıkar!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>Beispiel 1.3 (Eğri Boyunca Türev) formülü: \(\left.\frac{d}{dt}h(\gamma(t))\right|_{t=1} = \nabla h(\gamma(1)) \cdot \dot{\gamma}(1)\). Önce \(\gamma(1)\) noktasını ve \(\dot{\gamma}(1)\) hız vektörünü sayısal olarak hesapla — fonksiyonu genel \(t\)'de açmak zorunda değilsin!</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(\gamma(1) = (1, 1, \pi)^T\), \(\dot{\gamma}(1) = (1, 2, \pi)^T\) ve \(\cos(\pi) = -1\) olduğundan \(\nabla h(1,1,\pi) = (2,\; 1-\pi,\; -1)^T\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Kısmi Türevler, \(Dh\) ve \(\nabla h\):</strong></p>
      <p>Her bir kısmi türevde diğer iki değişkeni sabit kabul edip \(\sin(yz)\) teriminde zincir kuralını (\(\frac{d}{du}\sin u = \cos u\)) açıkça uygulayalım:</p>
      \[ \begin{aligned} \frac{\partial h}{\partial x} &= \frac{\partial}{\partial x}\bigl(x^2 y\bigr) + \frac{\partial}{\partial x}\bigl(\sin(yz)\bigr) = y\cdot (2x) + 0 = 2xy && (y, z\text{ sabit}) \\ \frac{\partial h}{\partial y} &= \frac{\partial}{\partial y}\bigl(x^2 y\bigr) + \frac{\partial}{\partial y}\bigl(\sin(yz)\bigr) = x^2\cdot 1 + \cos(yz)\cdot\frac{\partial}{\partial y}(yz) = x^2 + z\cos(yz) && (x, z\text{ sabit}) \\ \frac{\partial h}{\partial z} &= \frac{\partial}{\partial z}\bigl(x^2 y\bigr) + \frac{\partial}{\partial z}\bigl(\sin(yz)\bigr) = 0 + \cos(yz)\cdot\frac{\partial}{\partial z}(yz) = y\cos(yz) && (x, y\text{ sabit}) \end{aligned} \]
      \[ Dh(x,y,z) = \bigl(2xy,\;\; x^2 + z\cos(yz),\;\; y\cos(yz)\bigr) \in \mathbb{R}^{1\times 3} \]
      \[ \nabla h(x,y,z) = (Dh)^T = \begin{pmatrix} 2xy \\ x^2 + z\cos(yz) \\ y\cos(yz) \end{pmatrix} \in \mathbb{R}^3 \]
      <p><strong>2. \(t=1\) Anında Değişim Hızı:</strong></p>
      <ul>
        <li>Konum: \(\gamma(1) = (1,\; 1^2,\; \pi\cdot 1)^T = (1,\; 1,\; \pi)^T\).</li>
        <li>Hız vektörü (her bileşenin \(t\)'ye göre türevi: \((t)' = 1,\; (t^2)' = 2t,\; (\pi t)' = \pi\)):
          \[ \dot{\gamma}(t) = \begin{pmatrix} 1 \\ 2t \\ \pi \end{pmatrix} \implies \dot{\gamma}(1) = \begin{pmatrix} 1 \\ 2\cdot 1 \\ \pi \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ \pi \end{pmatrix} \]
        </li>
        <li>\(\gamma(1) = (1, 1, \pi)\) noktasında gradient (\(yz = 1\cdot\pi = \pi\) ve \(\cos(\pi) = -1\)):
          \[ \nabla h(1, 1, \pi) = \begin{pmatrix} 2\cdot 1\cdot 1 \\ 1^2 + \pi\cos(\pi) \\ 1\cdot\cos(\pi) \end{pmatrix} = \begin{pmatrix} 2 \\ 1 + \pi(-1) \\ 1\cdot(-1) \end{pmatrix} = \begin{pmatrix} 2 \\ 1 - \pi \\ -1 \end{pmatrix} \]
        </li>
        <li>İç çarpım (Bsp. 1.3 — eğri boyunca türev: \(\frac{d}{dt}h(\gamma(t)) = \nabla h(\gamma(t)) \cdot \dot{\gamma}(t)\)):
          \[ \begin{aligned} \left.\frac{d}{dt}h(\gamma(t))\right|_{t=1} &= \nabla h(\gamma(1)) \cdot \dot{\gamma}(1) = \begin{pmatrix} 2 \\ 1-\pi \\ -1 \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 2 \\ \pi \end{pmatrix} \\ &= 2\cdot 1 + (1-\pi)\cdot 2 + (-1)\cdot\pi \\ &= 2 + (2 - 2\pi) - \pi = (2 + 2) + (-2\pi - \pi) = \boxed{4 - 3\pi} \end{aligned} \]
        </li>
      </ul>
      <div class="plaus-box">
        <div class="plaus-title">✓ Elle Sağlama (Plausibilitätsprüfung)</div>
        <p>Doğrudan \((x,y,z) = (t, t^2, \pi t)\) yerine koyup tek değişkenli türevle doğrulayalım:</p>
        \[ \begin{aligned} h(\gamma(t)) &= (t)^2\cdot(t^2) + \sin(t^2\cdot\pi t) = t^4 + \sin(\pi t^3) \\ \frac{d}{dt}h(\gamma(t)) &= 4t^3 + \cos(\pi t^3)\cdot\frac{d}{dt}(\pi t^3) = 4t^3 + 3\pi t^2\cos(\pi t^3) \\ \left.\frac{d}{dt}h(\gamma(t))\right|_{t=1} &= 4(1)^3 + 3\pi(1)^2\cos(\pi) = 4 + 3\pi(-1) = 4 - 3\pi \end{aligned} \]
        <p>Birebir aynı sonuç!</p>
      </div>
    </div>
  </details>
</div>

<div class="rezept-box" id="k1-st2">
  <div class="rezept-title">Soru Tipi 2: Radyal Simetrik Alanın Skaler Potansiyelini Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) ile Bulma — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> \(\mathbf{F}(\mathbf{x}) = g(r)\,\mathbf{x}\) veya \(\mathbf{F}(\mathbf{x}) = f(r)\,\hat{\mathbf{e}}_r\) (burada \(r = |\mathbf{x}|\), \(\mathbf{x} \in \mathbb{R}^n \setminus \{\mathbf{0}\}\)) verilip skaler potansiyel \(\varphi(\mathbf{x})\) istenir.</p>
  <ol>
    <li><strong>Standart forma çevir:</strong> Eğer formülde \(\mathbf{x}\) varsa mutlaka \(\mathbf{x} = r\,\hat{\mathbf{e}}_r\) yazarak \(\mathbf{F}(\mathbf{x}) = f(r)\,\hat{\mathbf{e}}_r\) biçimine getir (bu adım \(r\) çarpanını unutma tuzağını %100 engeller!).</li>
    <li><strong>Sürekliliği not et:</strong> \(f(r)\) fonksiyonu \((0, \infty)\) üzerinde sürekli olduğundan Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) uygulanabilir.</li>
    <li><strong>1D integral al:</strong> \(\phi(r) = \int f(r)\,dr + C\) hesapla ve \(\varphi(\mathbf{x}) = \phi(|\mathbf{x}|)\) yaz.</li>
    <li><strong>Fiziksel işaret kontrolü:</strong> Soruda \(\mathbf{F} = +\nabla\varphi\) mi yoksa fiziksel \(\mathbf{E} = -\nabla u\) mi istendiğini kontrol et!</li>
    <li><strong>Sağlama:</strong> \(\nabla \varphi(\mathbf{x}) = \phi'(r)\hat{\mathbf{e}}_r\) hesabını yapıp başlangıçtaki \(\mathbf{F}(\mathbf{x})\)'i geri aldığını doğrula.</li>
  </ol>
</div>

<div class="practice-card" id="k1-p2">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma 2 (Soru Tipi 2 — Satz 1.10 — radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\) &amp; r-Çarpanı Tuzağı)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(\mathbb{R}^3 \setminus \{\mathbf{0}\}\) uzayında \(r = |\mathbf{x}|\) olmak üzere \(\mathbf{F}(\mathbf{x}) = \frac{3}{r^4}\,\mathbf{x}\) vektör alanı veriliyor.</p>
  <ol>
    <li>Bu alanın radyal simetrik olduğunu gösterip \(f(r)\hat{\mathbf{e}}_r\) biçiminde yazınız.</li>
    <li>Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) yardımıyla \(\mathbf{F} = \nabla \varphi\) sağlayan tüm skaler potansiyelleri \(\varphi(\mathbf{x})\) bulunuz ve \(\nabla\varphi = \mathbf{F}\) sağlamasını yapınız.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Dikkat: Verilen ifadede \(\hat{\mathbf{e}}_r\) değil \(\mathbf{x}\) var! Önce \(\mathbf{x} = r\hat{\mathbf{e}}_r\) yazarak paydadaki \(r^4\) ile sadeleştir.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(f(r) = 3r^{-3}\) elde ettikten sonra Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) gereği \(\phi(r) = \int 3r^{-3}\,dr + C\) integralini üs kuralı \(\int r^p\,dr = \frac{r^{p+1}}{p+1}\) (\(p \neq -1\)) ile hesapla.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(p = -3\) için \(p + 1 = -2\) olur; yani katsayı \(-\frac{3}{2}\) ve paydada \(r^2 = |\mathbf{x}|^2 = x_1^2 + x_2^2 + x_3^2\) kalmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Standart Radyal Simetrik Form:</strong></p>
      <p>\(\hat{\mathbf{e}}_r = \frac{\mathbf{x}}{r}\) tanımının iki yanını \(r\) ile çarparak \(\mathbf{x} = r\hat{\mathbf{e}}_r\) elde ederiz. Bunu \(\mathbf{F}(\mathbf{x})\)'te yerine koyup \(r/r^4 = 1/r^3\) sadeleştirmesini yapalım:</p>
      \[ \mathbf{F}(\mathbf{x}) = \frac{3}{r^4}\cdot(r\hat{\mathbf{e}}_r) = \frac{3r}{r^4}\,\hat{\mathbf{e}}_r = \frac{3}{r^3}\,\hat{\mathbf{e}}_r = \underbrace{3r^{-3}}_{f(r)}\,\hat{\mathbf{e}}_r \]
      <p>Katsayı \(f(r) = 3r^{-3}\) yalnızca \(r\)'ye bağlı ve \((0, \infty)\) üzerinde sürekli olduğu için \(\mathbf{F}\) radyal simetriktir.</p>
      <p><strong>2. Skaler Potansiyel Hesabı (Satz 1.10 — radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)):</strong></p>
      <p>Üs integral kuralını (\(\int r^p\,dr = \frac{r^{p+1}}{p+1}\), \(p = -3 \neq -1\)) adım adım uygulayalım:</p>
      \[ \begin{aligned} \phi(r) &= \int 3r^{-3}\,dr + C = 3\int r^{-3}\,dr + C \\ &= 3 \cdot \frac{r^{-3+1}}{-3+1} + C = 3 \cdot \frac{r^{-2}}{-2} + C = -\frac{3}{2}r^{-2} + C = -\frac{3}{2r^2} + C \end{aligned} \]
      <p>Dolayısıyla \(\mathbf{x} = (x_1, x_2, x_3)^T \in \mathbb{R}^3 \setminus \{\mathbf{0}\}\) için tüm skaler potansiyeller (\(r^2 = |\mathbf{x}|^2 = x_1^2 + x_2^2 + x_3^2\)):</p>
      \[ \boxed{\varphi(\mathbf{x}) = -\frac{3}{2|\mathbf{x}|^2} + C = -\frac{3}{2(x_1^2 + x_2^2 + x_3^2)} + C, \qquad C \in \mathbb{R}} \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Elle Sağlama (\(\nabla\varphi \stackrel{?}{=} \mathbf{F}\))</div>
        \[ \begin{aligned} \phi'(r) &= \frac{d}{dr}\left(-\frac{3}{2}r^{-2} + C\right) = -\frac{3}{2}\cdot\bigl(-2r^{-2-1}\bigr) + 0 = +3r^{-3} = \frac{3}{r^3} \\ \nabla\varphi(\mathbf{x}) &= \phi'(r)\,\nabla r = \frac{3}{r^3}\,\hat{\mathbf{e}}_r = \frac{3}{r^3}\cdot\frac{\mathbf{x}}{r} = \frac{3}{r^4}\,\mathbf{x} = \mathbf{F}(\mathbf{x}) \end{aligned} \]
        <p>Tam doğrulandı!</p>
      </div>
    </div>
  </details>
</div>

<!-- MINI QUIZ -->
<div class="card" id="k1-mq1">
  <div class="card-header">
    <div>
      <div class="card-title">✓ Anlama Kontrolü — Kap 1.1 Mini Quiz</div>
    </div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="2">
    <div class="mq-q"><strong>Soru 1:</strong> Bir \(f : \mathbb{R}^2 \to \mathbb{R}\) fonksiyonunun \((0,0)\) noktasında hem \(\frac{\partial f}{\partial x}(0,0)\) hem \(\frac{\partial f}{\partial y}(0,0)\) kısmi türevleri mevcuttur. Buna göre hangisi <em>kesinlikle</em> doğrudur?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(f\), \((0,0)\) noktasında kesinlikle süreklidir.</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(f\), \((0,0)\) noktasında kesinlikle total türevlenebilirdir.</button>
    <button type="button" class="mq-opt" data-idx="2">C) Yalnızca bu bilgiyle süreklilik veya toplam türevlenebilirlik garanti edilemez; kısmi türevlerin sürekli olması (\(C^1\)) yeterlidir.</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(Df(0,0)\) bir \(2 \times 1\) sütun vektörüdür.</button>
    <div class="mq-fb" data-fb-correct="✓ Doğru! Kısmi türevlerin tek başına varlığı sürekliliği bile garantilemez (ör. xy/(x²+y²)); toplam türevlenebilirlik için kısmi türevlerin sürekli olması (C¹) yeterli koşuldur." data-fb-wrong="✗ Dikkat! Kısmi türevlerin sadece eksenler boyunca var olması, fonksiyonun ara yönlerde kopmadığını veya teğet düzlemi olduğunu garanti etmez; ayrıca skaler f için Df bir 1×2 satır vektörüdür (sütun vektörü ∇f'dir)."></div>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q"><strong>Soru 2:</strong> \(\mathbb{R}^3 \setminus \{\mathbf{0}\}\) üzerinde \(\mathbf{F}(\mathbf{x}) = \frac{1}{r}\mathbf{x}\) (\(r = |\mathbf{x}|\)) vektör alanı için Satz 1.10'a (Radyal Potansiyel) göre skaler potansiyel \(\varphi(\mathbf{x})\) aşağıdakilerden hangisidir?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(\varphi(\mathbf{x}) = \ln(r) + C\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\varphi(\mathbf{x}) = r + C = |\mathbf{x}| + C\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\varphi(\mathbf{x}) = -\frac{1}{r} + C\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(\varphi(\mathbf{x}) = \frac{1}{2}r^2 + C\)</button>
    <div class="mq-fb" data-fb-correct="✓ Harika! F(x) = (1/r)x = x/r = 1 · êᵣ olduğundan f(r) = 1'dir! Dolayısıyla ϕ(r) = ∫ 1 dr = r + C bulunur (zaten Bsp. 1.4'ten — Öklid normu gradienti: ∇r = x/r = êᵣ — ∇r = êᵣ!)." data-fb-wrong="✗ r-çarpanı tuzağına dikkat! Verilen ifadede êᵣ değil x var: (1/r)x = x/r = 1 · êᵣ olur. Yani f(r) = 1/r değil, f(r) = 1'dir ve ∫ 1 dr = r + C çıkar!"></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-hm3-k1-grad" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;

/* ============================================================================
   HÖMA 3 KAPITEL 1.2 - 1.3: DIVERGENZ, LAPLACE, ROTATION & IDENTITÄTEN
   (Skript S. 4 - 10)
   Def. 1.11-1.12, Bsp. 1.13-1.14, Def. 1.15, Bem. 1.16, Def. 1.17, Lemma 1.18,
   Bem. 1.19, Lemma 1.20, Spatprodukt, Graßmann, Lemma 1.21-1.23, Def. 1.24
   ============================================================================ */
window.SECTIONS['sec-hm3-k1-divrot'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 1.2–1.3 • Skript S. 4–10</span>
    <span class="hero-tag">Divergenz &amp; Laplace Δ</span>
    <span class="hero-tag">Rotation, Levi-Civita &amp; Graßmann</span>
    <span class="hero-tag">Lab 1: Vektör Alanı Keşif</span>
  </div>
  <h1>Kap 1.2–1.3 — Divergenz, Laplace Operatörü, Rotation ve Özdeşlikler</h1>
  <p>Nabla operatörünün tüm gücü (Skript S. 4–10): yerel kaynak yoğunluğu (<span class="de-term" data-tr="Iraksama (Diverjans): bir vektör alanının birim hacimdeki net dışa akışını/kaynak yoğunluğunu ölçen skaler operatör.">Divergenz</span>), Laplace operatörü \(\Delta\), Coulomb potansiyelinin harmonikliği, 3D/2D/\(n\)D <span class="de-term" data-tr="Rotasyonel: vektör alanının yerel dönme/girdap yoğunluğunu ölçen operatör.">Rotation</span>, Levi-Civita sembolü \(\varepsilon_{ijk}\), Graßmann özdeşliği, \(\operatorname{rot}\nabla = \mathbf{0}\), \(\operatorname{div}\operatorname{rot} = 0\) ve vektör potansiyelinde ayar serbestliği (<span class="de-term" data-tr="Ayar serbestliği: vektör potansiyeline bir gradyan alanı eklendiğinde rotasyonelinin (dolayısıyla B alanının) değişmemesi.">Eichfreiheit</span>).</p>
</div>

<div class="sub-jump" aria-label="Kapitel 1.2-1.3 hızlı atlama çubuğu">
  <a href="#k1d-abbr">Kısaltmalar</a>
  <a href="#k1d-div">Def. 1.11–1.14 Div &amp; Δ</a>
  <a href="#k1d-rot">Def. 1.15–1.19 Rot (3D/2D/nD)</a>
  <a href="#k1d-id">Lemma 1.20–1.24 &amp; Eichung</a>
  <a href="#k1d-lab">Lab 1</a>
  <a href="#k1d-st3">Soru Tipi 3–4</a>
  <a href="#k1d-mq2">Mini Quiz</a>
</div>

<!-- KISALTMALAR -->
<div class="card" id="k1d-abbr">
  <div class="card-header">
    <div>
      <div class="card-title">Kısaltmalar &amp; Operatör Sözlüğü (Kap. 1.2–1.3)</div>
    </div>
    <span class="badge cyan">Tüm Kısaltmalar Açık</span>
  </div>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>\(\operatorname{div}\mathbf{E}\)</strong> — <em>Divergenz</em> (Iraksama: yerel kaynak yoğunluğu, vektör \(\to\) skaler)</div>
    <div class="abbr-chip"><strong>\(\Delta,\; \nabla^2\)</strong> — <em>Laplace-Operator</em> (Laplace operatörü: ikinci kısmi türevlerin toplamı)</div>
    <div class="abbr-chip"><strong>\(\operatorname{rot}\mathbf{E}\) / \(\operatorname{curl}\mathbf{E}\)</strong> — <em>Rotation</em> (Rotasyonel: yerel girdap yoğunluğu)</div>
    <div class="abbr-chip"><strong>\(\operatorname{Rot}\mathbf{F}\)</strong> — <em>n-dimensionale Rotationsmatrix</em> (\(n\) boyutta ters simetrik Jacobi parçası)</div>
    <div class="abbr-chip"><strong>\(\varepsilon_{ijk}\)</strong> — <em>Levi-Civita-Symbol</em> (3D permütasyon işareti: \(+1, -1\) veya \(0\))</div>
    <div class="abbr-chip"><strong>\(\delta_{ij}\)</strong> — <em>Kronecker-Delta</em> (\(i = j\) ise \(1\), \(i \neq j\) ise \(0\) veren birim matris bileşeni)</div>
    <div class="abbr-chip"><strong>\(\mathbf{F}^\perp\)</strong> — <em>Um \(\pi/2\) gedrehtes 2D-Feld</em> (2D'de saat yönünün tersine \(90^\circ\) döndürülmüş alan)</div>
    <div class="abbr-chip"><strong>PDGL</strong> — <em>Partielle Differentialgleichung</em> (Kısmi Diferansiyel Denklem, ör. \(\Delta\varphi = \operatorname{div}\mathbf{A}\))</div>
  </div>
</div>

<!-- 1. DEF 1.11, DEF 1.12, PRODUKTREGEL, BSP 1.13, BSP 1.14 (S. 4-5) -->
<div class="card" id="k1d-div">
  <div class="card-header">
    <div>
      <div class="card-title">1. Divergenz, Laplace Operatörü &amp; Coulomb Potansiyelinin Harmonikliği</div>
    </div>
    <span class="slide-badge">Kap. 1.2 • Skript S. 4–5 • Def. 1.11–1.12, Bsp. 1.13–1.14</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Akan bir suyun içinde hayali, küçücük bir küre düşünelim. Bu kürenin içinden dışarıya doğru net su çıkıyorsa (\(\operatorname{div}\mathbf{E} > 0\)) orada gizli bir musluk (<span class="de-term" data-tr="Kaynak: vektör alanı akışının dışarı doğru fışkırdığı pozitif diverjanslı bölge.">Quelle</span>) vardır; içeriye net su giriyorsa (\(\operatorname{div}\mathbf{E} < 0\)) bir gider (<span class="de-term" data-tr="Kuyu / Yutak: vektör alanı akışının içeri doğru toplandığı negatif diverjanslı bölge.">Senke</span>) vardır; giren su çıkan suya tam eşitse (\(\operatorname{div}\mathbf{E} = 0\)) alan <span class="de-term" data-tr="Kaynaksız / diverjanssız: div E = 0 koşulunu sağlayan vektör alanı.">quellenfrei / divergenzfrei</span> olur!</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 1.11 — Divergenz <span class="badge">Skript S. 4</span></h4>
      <p>\(U \subset \mathbb{R}^n\) açık ve \(\mathbf{E} = (E_1, \dots, E_n)^T\) türevlenebilir bir vektör alanı olsun:</p>
      \[ \operatorname{div}\mathbf{E} := \nabla \cdot \mathbf{E} = \sum_{j=1}^n \frac{\partial E_j}{\partial x_j} \]
      <p>Vektör alanından bir <strong>skaler fonksiyon</strong> üretir ve yerel kaynak yoğunluğunun (<span class="de-term" data-tr="Yerel kaynak yoğunluğu: Gauß teoremiyle akının hacme oranının limiti olarak yorumlanır.">lokale Quellendichte</span>) ölçüsüdür. Özel olarak \(\mathbf{E} = \nabla\varphi\) bir gradient alanı ise:</p>
      \[ \operatorname{div}\mathbf{E} = \operatorname{div}(\nabla\varphi) = \sum_{j=1}^n \frac{\partial^2 \varphi}{\partial x_j^2} \]
    </div>
    <div class="formula-card">
      <h4>Definition 1.12 — Laplace-Operator \(\Delta\) <span class="badge">Skript S. 4</span></h4>
      <p>\(\varphi : U \to \mathbb{R}\) iki kez türevlenebilir skaler fonksiyon olsun:</p>
      \[ \Delta \varphi := \sum_{j=1}^n \frac{\partial^2 \varphi}{\partial x_j^2} = \operatorname{div}(\nabla\varphi) \]
      <p>Biçimsel olarak \(\Delta = \nabla \cdot \nabla\) (fen ve mühendislikte sıkça \(\nabla^2\) ile gösterilir). Vektör alanlarına <strong>bileşen bazında</strong> genellenir:</p>
      \[ \Delta\mathbf{F} := (\Delta F_1, \dots, \Delta F_n)^T \]
      <p>2. mertebe diferansiyel operatördür (<span class="de-term" data-tr="İkinci mertebe diferansiyel operatör: ikinci türevleri içerir.">Differentialoperator zweiter Ordnung</span>).</p>
    </div>
  </div>

  <div class="formula-card">
    <h4>Divergenz İçin Çarpım Kuralı (Produktregel — Skript S. 4)</h4>
    \[ \boxed{\operatorname{div}(\varphi\,\mathbf{F}) = \nabla\varphi \cdot \mathbf{F} + \varphi\,\operatorname{div}\mathbf{F}} \]
    <p><strong>Adım Adım Açık Kanıt:</strong> Tek değişkenli çarpım türevi \((u v)' = u' v + u v'\)'yi her \(j\)-inci bileşene uygulayıp toplamı ikiye bölelim (\(\varphi\) toplam indisi \(j\)'ye bağlı olmadığından ikinci toplamın dışına çekilebilir):</p>
    \[ \begin{aligned} \operatorname{div}(\varphi\mathbf{F}) &= \sum_{j=1}^n \frac{\partial(\varphi F_j)}{\partial x_j} = \sum_{j=1}^n \left(\frac{\partial\varphi}{\partial x_j}\,F_j + \varphi\,\frac{\partial F_j}{\partial x_j}\right) \\ &= \sum_{j=1}^n \frac{\partial\varphi}{\partial x_j}\,F_j + \varphi\sum_{j=1}^n \frac{\partial F_j}{\partial x_j} = \nabla\varphi\cdot\mathbf{F} + \varphi\,\operatorname{div}\mathbf{F} \end{aligned} \]
  </div>

  <h3>Beispiel 1.13 — Radyal Simetrik Alanların Diverjansı (Skript S. 4–5)</h3>
  <p>\(\mathbf{x} \in \mathbb{R}^n \setminus \{\mathbf{0}\}\), \(r = |\mathbf{x}|\) ve pürüzsüz \(f : (0, \infty) \to \mathbb{R}\) için \(\mathbf{E}(\mathbf{x}) = f(r)\,\hat{\mathbf{e}}_r\) alanının diverjansını hiçbir adımı atlamadan türetelim:</p>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Türetim — Beispiel 1.13</span>
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1: Alanı (Skaler Fonksiyon) × (Konum Vektörü) Olarak Ayır">
      <p>\(\hat{\mathbf{e}}_r = \frac{\mathbf{x}}{r}\) tanımını yerine koyarak \(\mathbf{E}\)'yi Produktregel'e hazır hâle getirelim:</p>
      \[ \mathbf{E}(\mathbf{x}) = f(r)\,\frac{\mathbf{x}}{r} = \underbrace{\frac{f(r)}{r}}_{\varphi(\mathbf{x})} \cdot \underbrace{\mathbf{x}}_{\mathbf{F}(\mathbf{x})} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\mathbf{F}(\mathbf{x}) = \mathbf{x}\) vektörünün diverjansı çok temiz bir sabit sayı çıkar; böylece karmaşık kısmi türevleri \(\varphi(\mathbf{x}) = f(r)/r\) skaler fonksiyonunda topladık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: div(x) ve ∇(f(r)/r) Parçalarını Ayrı Ayrı Hesapla">
      <p>Önce \(\mathbf{F}(\mathbf{x}) = (x_1, \dots, x_n)^T\) için diverjansı hesaplayalım (her bileşende \(\frac{\partial x_j}{\partial x_j} = 1\)):</p>
      \[ \operatorname{div}\mathbf{F} = \operatorname{div}\mathbf{x} = \sum_{j=1}^n \frac{\partial x_j}{\partial x_j} = \underbrace{1 + 1 + \dots + 1}_{n\text{ terim}} = n \]
      <p>Şimdi \(\varphi(\mathbf{x}) = g(r(\mathbf{x})) = \frac{f(r)}{r}\) için önce Satz 1.2 (zincir kuralı: \(\nabla(g(r)) = g'(r)\,\nabla r = g'(r)\,\hat{\mathbf{e}}_r\)), sonra \(u(r)=f(r),\; v(r)=r\) (\(u'=f'(r),\; v'=1\)) ile bölüm türevi (<span class="de-term" data-tr="Bölüm türevi kuralı: (u/v)' = (u'v − uv')/v².">Quotientenregel</span>) uygulayalım:</p>
      \[ \begin{aligned} \frac{d}{dr}\left(\frac{f(r)}{r}\right) &= \frac{u'(r)\,v(r) - u(r)\,v'(r)}{(v(r))^2} = \frac{f'(r)\cdot r - f(r)\cdot 1}{r^2} = \frac{f'(r)\,r - f(r)}{r^2} \\ \implies \nabla\varphi(\mathbf{x}) &= \frac{d}{dr}\left(\frac{f(r)}{r}\right)\nabla r = \frac{f'(r)\,r - f(r)}{r^2}\,\hat{\mathbf{e}}_r \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\operatorname{div}\mathbf{x} = n\) sonucunun boyuta (\(n\)) bağlı olduğunu görmek hayati önemdedir: 2D'de \(2\), 3D'de \(3\), \(n\)D'de \(n\) çıkar!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Produktregel'de Yerine Koy ve êᵣ · x = r Sadeleştirmesini Yap">
      <p>Önce \(\hat{\mathbf{e}}_r \cdot \mathbf{x}\) iç çarpımını açıkça hesaplayalım (\(x_1^2 + \dots + x_n^2 = |\mathbf{x}|^2 = r^2\)):</p>
      \[ \hat{\mathbf{e}}_r \cdot \mathbf{x} = \frac{\mathbf{x}}{r} \cdot \mathbf{x} = \frac{1}{r}\bigl(x_1^2 + \dots + x_n^2\bigr) = \frac{r^2}{r} = r \]
      <p>Şimdi \(\operatorname{div}(\varphi\mathbf{F}) = \nabla\varphi\cdot\mathbf{F} + \varphi\operatorname{div}\mathbf{F}\) formülünde her iki parçayı yerine yerleştirelim ve paydaki \(r\) ile paydadaki \(r^2\)'yi sadeleştirelim:</p>
      \[ \begin{aligned} \operatorname{div}\mathbf{E} &= \nabla\varphi \cdot \mathbf{x} + \varphi\,\operatorname{div}\mathbf{x} \\ &= \left(\frac{f'(r)\,r - f(r)}{r^2}\,\hat{\mathbf{e}}_r\right) \cdot \mathbf{x} + \frac{f(r)}{r}\cdot n \\ &= \frac{f'(r)\,r - f(r)}{r^2}\cdot(\underbrace{\hat{\mathbf{e}}_r \cdot \mathbf{x}}_{=\,r}) + \frac{n\,f(r)}{r} \\ &= \frac{f'(r)\,r - f(r)}{r} + \frac{n\,f(r)}{r} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydaki \(r\) ile paydadaki \(r^2\)'nin birer kuvveti sadeleşti (\(r/r^2 = 1/r\)), böylece her iki kesir de ortak payda \(r\)'ye kavuştu.</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: Payları Birleştir ve Altın Formüle Ulaş">
      <p>İlk kesri iki parçaya ayırıp paydadaki \(r\)'leri sadeleştirelim, ardından \(\frac{f(r)}{r}\) terimlerini tek parantezde toplayalım:</p>
      \[ \begin{aligned} \operatorname{div}\mathbf{E} &= \frac{f'(r)\,r}{r} - \frac{f(r)}{r} + \frac{n\,f(r)}{r} \\ &= f'(r) + \frac{(-1 + n)\,f(r)}{r} = \boxed{f'(r) + \frac{n - 1}{r}\,f(r)} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınavda herhangi bir radyal alanın diverjansını 3 satırda hatasız bulabileceğimiz bu muhteşem formülü kanıtladık!</div>
    </div>
  </div>

  <h3>Beispiel 1.14 — Coulomb Potansiyelinin Harmonikliği (Skript S. 5)</h3>
  <p>\(\mathbf{x} \in \mathbb{R}^3 \setminus \{\mathbf{0}\}\) (\(n = 3\)) uzayında \(u(\mathbf{x}) = \frac{Q}{4\pi r}\) için Beispiel 1.8'de (Coulomb potansiyeli \(u(\mathbf{x}) = \frac{Q}{4\pi r}\) ve alanı \(\mathbf{E} = -\nabla u = \frac{Q}{4\pi r^2}\hat{\mathbf{e}}_r\)) radyal katsayının \(f(r) = \frac{Q}{4\pi}r^{-2}\) olduğunu bulmuştuk. Önce \(f'(r)\) türevini üs kuralıyla alıp sonra Beispiel 1.13'te (radyal simetrik alan diverjansı: \(\operatorname{div}\!\bigl(f(r)\hat{\mathbf{e}}_r\bigr) = f'(r) + \frac{n-1}{r}f(r)\)) \(n = 3\) yerine koyalım:</p>
  <div class="formula-card">
    \[ \begin{aligned} f(r) &= \frac{Q}{4\pi}\,r^{-2} \implies f'(r) = \frac{Q}{4\pi}\cdot\bigl(-2r^{-2-1}\bigr) = -\frac{2Q}{4\pi r^3} \\ -\Delta u &= -\operatorname{div}(\nabla u) = \operatorname{div}(-\nabla u) = \operatorname{div}\mathbf{E} \\ &= f'(r) + \frac{3 - 1}{r}\,f(r) \\ &= -\frac{2Q}{4\pi r^3} + \frac{2}{r}\cdot\frac{Q}{4\pi r^2} \\ &= -\frac{2Q}{4\pi r^3} + \frac{2Q}{4\pi r^3} = \mathbf{0} \implies \boxed{\Delta u = 0 \quad \text{in } \mathbb{R}^3 \setminus \{\mathbf{0}\}} \end{aligned} \]
    <p>(Özel olarak \(Q = 4\pi\) alınırsa doğrudan \(\Delta\!\left(\frac{1}{r}\right) = 0\) elde edilir!)</p>
  </div>
  <p>Yani \(\Delta u = 0\) denklemini sağlayan Coulomb potansiyeli orijin hariç her yerde <span class="de-term" data-tr="Harmonik fonksiyon: Laplace denklemini (Δu = 0) sağlayan fonksiyon.">harmonisch</span>'tir! (Fiziksel anlamı: orijin dışındaki boş uzayda başka elektrik yükü yoktur; tüm kaynak tek bir nokta olan orijinde yoğunlaşmıştır!)</p>
</div>

<!-- 2. DEF 1.15, BEM 1.16, DEF 1.17, LEMMA 1.18, BEM 1.19 (ROTATION 3D/2D/nD) (S. 5-7) -->
<div class="card" id="k1d-rot">
  <div class="card-header">
    <div>
      <div class="card-title">2. Rotation (3D, 2D ve nD), Levi-Civita Sembolü &amp; İntegrabilite Koşulları</div>
    </div>
    <span class="slide-badge">Kap. 1.2 • Skript S. 5–7 • Def. 1.15–1.17, Bem. 1.16 &amp; 1.19, Lemma 1.18</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Akan bir nehrin içine ekseni etrafında serbestçe dönebilen minicik bir su değirmeni (çark) yerleştirdiğini hayal et. Eğer akış çarkı döndürüyorsa o noktada yerel bir girdap vardır ve <span class="de-term" data-tr="Rotasyonel (3D): vektör alanından yine bir vektör alanı üreten ve yerel girdap yoğunluğunu ölçen operatör.">Rotation</span> \(\operatorname{rot}\mathbf{E} \neq \mathbf{0}\) çıkar (okun yönü sağ el kuralıyla dönme eksenini, uzunluğu ise dönme hızını gösterir). Çark hiç dönmüyorsa alan <span class="de-term" data-tr="Rotasyonsuz / girdapsız: rot E = 0 koşulunu sağlayan vektör alanı.">rotationsfrei</span>'dir!</p>
  </div>

  <div class="formula-card">
    <h4>Definition 1.15 — Rotation in 3D &amp; Levi-Civita Sembolü <span class="badge">Skript S. 5</span></h4>
    <p>\(U \subset \mathbb{R}^3\) açık ve \(\mathbf{E} = (E_1, E_2, E_3)^T\) türevlenebilir olsun. 3D rotasyonel (İngilizce: \(\operatorname{curl}\mathbf{E}\)):</p>
    \[ \operatorname{rot}\mathbf{E} := \nabla \times \mathbf{E} = \begin{pmatrix} \frac{\partial E_3}{\partial x_2} - \frac{\partial E_2}{\partial x_3} \\ \frac{\partial E_1}{\partial x_3} - \frac{\partial E_3}{\partial x_1} \\ \frac{\partial E_2}{\partial x_1} - \frac{\partial E_1}{\partial x_2} \end{pmatrix} \]
    <p>Kanonik birim vektörler \(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3\) için <span class="de-term" data-tr="Levi-Civita sembolü: (1,2,3)'ün döngüsel permütasyonlarında +1, ters döngüselde −1, tekrar eden indiste 0 alan sembol.">Levi-Civita-Symbol</span> \(\varepsilon_{ijk} = \hat{\mathbf{e}}_i \cdot (\hat{\mathbf{e}}_j \times \hat{\mathbf{e}}_k) \in \{-1, 0, 1\}\) tanımlanır:</p>
    \[ \varepsilon_{ijk} = \begin{cases} +1, & (i,j,k) \in \{(1,2,3),\; (2,3,1),\; (3,1,2)\} \quad (\text{döngüsel}) \\ -1, & (i,j,k) \in \{(1,3,2),\; (3,2,1),\; (2,1,3)\} \quad (\text{ters döngüsel}) \\ 0, & \text{herhangi iki indis eşitse} \end{cases} \]
    <p>Bu sembolle \(\mathbf{F} = (F_1, F_2, F_3)^T\)'nin rotasyonelinin \(i\)-inci bileşeni son derece kompakt yazılır:</p>
    \[ (\operatorname{rot}\mathbf{F})_i = \sum_{j,k=1}^3 \varepsilon_{ijk}\,\frac{\partial F_k}{\partial x_j} \]
  </div>

  <div class="formula-card">
    <h4>Bemerkung 1.16 — Determinant Kuralı (Determinantenschreibweise) <span class="badge">Skript S. 6</span></h4>
    <p>Sınavda 3D rotasyonelin işaretlerini şaşırmamak için biçimsel determinant yazıp <strong>1. sütuna göre</strong> (işaret şablonu \(+, -, +\)) açarız:</p>
    \[ \operatorname{rot}\mathbf{F} = \det \begin{pmatrix} \hat{\mathbf{e}}_1 & \frac{\partial}{\partial x_1} & F_1 \\ \hat{\mathbf{e}}_2 & \frac{\partial}{\partial x_2} & F_2 \\ \hat{\mathbf{e}}_3 & \frac{\partial}{\partial x_3} & F_3 \end{pmatrix} = \hat{\mathbf{e}}_1\left(\frac{\partial F_3}{\partial x_2} - \frac{\partial F_2}{\partial x_3}\right) - \hat{\mathbf{e}}_2\left(\frac{\partial F_3}{\partial x_1} - \frac{\partial F_1}{\partial x_3}\right) + \hat{\mathbf{e}}_3\left(\frac{\partial F_2}{\partial x_1} - \frac{\partial F_1}{\partial x_2}\right) \]
    <p>Ortadaki \(-\hat{\mathbf{e}}_2\) önündeki eksiyi parantezin içine dağıtınca \(-\left(\frac{\partial F_3}{\partial x_1} - \frac{\partial F_1}{\partial x_3}\right) = \frac{\partial F_1}{\partial x_3} - \frac{\partial F_3}{\partial x_1}\) elde edilir! 3D'de \(\operatorname{rot}\), bir vektör alanından yine bir <strong>vektör alanı</strong> üretir ve bileşenleri ilgili koordinat ekseni etrafındaki <span class="de-term" data-tr="Yerel girdap yoğunluğu: Stokes teoremiyle birim alandaki dolaşım (sirkülasyon) olarak yorumlanır.">lokale Wirbeldichte</span> ölçüsüdür.</p>
  </div>

  <h3>2D Durumu: Definition 1.17 &amp; Lemma 1.18 (Skript S. 6)</h3>
  <p>Eğer bir 3D vektör alanı \(\mathbf{E} = (E_1(x_1, x_2),\; E_2(x_1, x_2),\; 0)^T\) biçimindeyse (\(E_3 = 0\) ve \(x_3\)'ten bağımsız), 3D formülde \(x_3\) türevleri ile \(E_3\) türevlerinin tamamı \(0\) olur ve yalnızca 3. bileşen sağ kalır: \(\operatorname{rot}\mathbf{E} = \left(0,\; 0,\; \frac{\partial E_2}{\partial x_1} - \frac{\partial E_1}{\partial x_2}\right)^T\). Bu gözlem 2D'de <strong>skaler rotasyon</strong> tanımını doğurur:</p>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 1.17 — Rotation in 2D <span class="badge">Skript S. 6</span></h4>
      <p>\(U \subset \mathbb{R}^2\) açık ve \(\mathbf{E} = (E_1, E_2)^T\) türevlenebilir olsun:</p>
      \[ \operatorname{rot}\mathbf{E} := \frac{\partial E_2}{\partial x_1} - \frac{\partial E_1}{\partial x_2} \]
      <p>Dikkat: 2D'de hem \(\operatorname{div}\mathbf{E}\) hem \(\operatorname{rot}\mathbf{E}\) birer <strong>skaler fonksiyondur</strong>!</p>
    </div>
    <div class="formula-card">
      <h4>Lemma 1.18 — 90° Döndürme Köprüsü \(\mathbf{F}^\perp\) <span class="badge">Skript S. 6</span></h4>
      <p>\(\mathbf{F} = (F_1, F_2)^T\) için saat yönünün tersine \(\frac{\pi}{2}\) döndürülmüş alan \(\mathbf{F}^\perp := (-F_2, F_1)^T\) olsun. O hâlde:</p>
      \[ \operatorname{div}\mathbf{F} = \operatorname{rot}\mathbf{F}^\perp, \qquad \operatorname{div}\mathbf{F}^\perp = -\operatorname{rot}\mathbf{F} \]
      <p><strong>Açık Doğrulama</strong> (\(\mathbf{F}^\perp\) bileşenleri \(G_1 = -F_2,\; G_2 = F_1\)):</p>
      \[ \begin{aligned} \operatorname{rot}\mathbf{F}^\perp &= \frac{\partial G_2}{\partial x_1} - \frac{\partial G_1}{\partial x_2} = \frac{\partial F_1}{\partial x_1} - \frac{\partial(-F_2)}{\partial x_2} = \frac{\partial F_1}{\partial x_1} + \frac{\partial F_2}{\partial x_2} = \operatorname{div}\mathbf{F} \\ \operatorname{div}\mathbf{F}^\perp &= \frac{\partial G_1}{\partial x_1} + \frac{\partial G_2}{\partial x_2} = \frac{\partial(-F_2)}{\partial x_1} + \frac{\partial F_1}{\partial x_2} = -\left(\frac{\partial F_2}{\partial x_1} - \frac{\partial F_1}{\partial x_2}\right) = -\operatorname{rot}\mathbf{F} \end{aligned} \]
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 700 215" width="700" height="215" role="img" aria-label="2D Kaynak alanı, Girdap alanı ve 90 derece döndürme F perp diyagramı">
      <defs>
        <marker id="k1d-arr-b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k1d-arr-c" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--accent-cyan)" />
        </marker>
        <marker id="k1d-arr-a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--accent-amber)" />
        </marker>
      </defs>
      <!-- Panel 1: Source F = (x, y) -->
      <text x="115" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">F(x,y) = (x, y)ᵀ — Kaynak</text>
      <circle cx="115" cy="110" r="64" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.3" />
      <line x1="115" y1="110" x2="155" y2="110" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k1d-arr-b)" />
      <line x1="115" y1="110" x2="75" y2="110" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k1d-arr-b)" />
      <line x1="115" y1="110" x2="115" y2="70" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k1d-arr-b)" />
      <line x1="115" y1="110" x2="115" y2="150" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k1d-arr-b)" />
      <line x1="115" y1="110" x2="143" y2="82" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k1d-arr-b)" />
      <line x1="115" y1="110" x2="87" y2="82" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k1d-arr-b)" />
      <line x1="115" y1="110" x2="143" y2="138" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k1d-arr-b)" />
      <line x1="115" y1="110" x2="87" y2="138" stroke="var(--rwth-blue)" stroke-width="2.3" marker-end="url(#k1d-arr-b)" />
      <circle cx="115" cy="110" r="4" fill="var(--accent-red)" />
      <text x="115" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">div F = 2 &gt; 0, rot F = 0</text>

      <!-- Middle arrow: +90 deg CCW -->
      <line x1="196" y1="110" x2="258" y2="110" stroke="var(--accent-amber)" stroke-width="2.4" marker-end="url(#k1d-arr-a)" />
      <text x="227" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">+π/2 (90°)</text>
      <text x="227" y="128" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">F ↦ F⊥</text>

      <!-- Panel 2: Vortex F^perp = (-y, x) -->
      <text x="345" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">F⊥(x,y) = (−y, x)ᵀ — Girdap</text>
      <circle cx="345" cy="110" r="64" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.3" />
      <!-- CCW tangential arrows on radius 40 -->
      <line x1="385" y1="110" x2="385" y2="78" stroke="var(--accent-cyan)" stroke-width="2.3" marker-end="url(#k1d-arr-c)" />
      <line x1="345" y1="70" x2="313" y2="70" stroke="var(--accent-cyan)" stroke-width="2.3" marker-end="url(#k1d-arr-c)" />
      <line x1="305" y1="110" x2="305" y2="142" stroke="var(--accent-cyan)" stroke-width="2.3" marker-end="url(#k1d-arr-c)" />
      <line x1="345" y1="150" x2="377" y2="150" stroke="var(--accent-cyan)" stroke-width="2.3" marker-end="url(#k1d-arr-c)" />
      <line x1="373" y1="82" x2="351" y2="60" stroke="var(--accent-cyan)" stroke-width="2" opacity="0.8" marker-end="url(#k1d-arr-c)" />
      <line x1="317" y1="82" x2="295" y2="104" stroke="var(--accent-cyan)" stroke-width="2" opacity="0.8" marker-end="url(#k1d-arr-c)" />
      <line x1="317" y1="138" x2="339" y2="160" stroke="var(--accent-cyan)" stroke-width="2" opacity="0.8" marker-end="url(#k1d-arr-c)" />
      <line x1="373" y1="138" x2="395" y2="116" stroke="var(--accent-cyan)" stroke-width="2" opacity="0.8" marker-end="url(#k1d-arr-c)" />
      <circle cx="345" cy="110" r="4" fill="var(--accent-cyan)" />
      <text x="345" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-cyan)">div F⊥ = 0, rot F⊥ = 2 = div F</text>

      <!-- Divider -->
      <line x1="440" y1="18" x2="440" y2="200" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Panel 3: Lemma 1.18 Summary Box -->
      <rect x="458" y="34" width="226" height="154" rx="12" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="571" y="58" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Lemma 1.18 Özeti</text>
      <text x="474" y="84" font-size="11.5" fill="var(--text)">Her 2D vektör okunu +90°</text>
      <text x="474" y="100" font-size="11.5" fill="var(--text)">döndürdüğünde (F ↦ F⊥):</text>
      <text x="474" y="126" font-size="12" font-weight="800" fill="var(--accent-cyan)">• Kaynak → Girdap olur!</text>
      <text x="474" y="144" font-size="11.5" fill="var(--text)"> div F = rot F⊥</text>
      <text x="474" y="168" font-size="12" font-weight="800" fill="var(--rwth-blue)">• Girdap → Kuyu olur!</text>
      <text x="474" y="182" font-size="11.5" fill="var(--text)"> div F⊥ = −rot F</text>
    </svg>
    <div class="diagram-caption">Lemma 1.18'in (2B 90° döndürme köprüsü: \(\mathbf{F}^\perp = (-F_2, F_1)^T\) için \(\operatorname{div}\mathbf{F} = \operatorname{rot}\mathbf{F}^\perp\) ve \(\operatorname{div}\mathbf{F}^\perp = -\operatorname{rot}\mathbf{F}\)) geometrik anlamı: 2D kaynak alanı \(\mathbf{F}=(x,y)^T\)'yi saat yönünün tersine \(90^\circ\) döndürünce saf girdap alanı \(\mathbf{F}^\perp=(-y,x)^T\) oluşur!</div>
  </div>

  <h3>Bemerkung 1.19 — Her Boyutta (\(n \ge 2\)) Matris Rotasyonu &amp; Integrabilitätsbedingungen (Skript S. 6–7)</h3>
  <p>Çapraz çarpım (\(\times\)) sadece 3 boyutta vardır; peki \(n = 4, 5, \dots\) boyutlu uzaylarda "rotasyon" nasıl tanımlanır? Jacobi matrisinin <strong>ters simetrik</strong> (<span class="de-term" data-tr="Ters simetrik (çarpık simetrik) matris: Mᵀ = −M koşulunu sağlayan matris; köşegen elemanları daima 0'dır.">schiefsymmetrisch</span>) kısmını alarak!</p>
  <div class="formula-card">
    \[ (\operatorname{Rot}\mathbf{F})_{jk} := \frac{1}{2}\left(\frac{\partial F_k}{\partial x_j} - \frac{\partial F_j}{\partial x_k}\right) \qquad \Longleftrightarrow \qquad \operatorname{Rot}\mathbf{F} = \frac{1}{2}\bigl(D\mathbf{F}^T - D\mathbf{F}\bigr) \in \mathbb{R}^{n \times n} \]
    <ul>
      <li>\(n = 3\) durumunda: \((\operatorname{rot}\mathbf{F})_i = \sum_{j,k=1}^3 \varepsilon_{ijk}\,(\operatorname{Rot}\mathbf{F})_{jk}\). Örneğin \(i = 1\) için \(\varepsilon_{1jk} \neq 0\) olan yalnızca iki çift \((j,k) = (2,3)\) (\(\varepsilon_{123}=+1\)) ve \((j,k) = (3,2)\) (\(\varepsilon_{132}=-1\)) vardır:
        \[ \begin{aligned} (\operatorname{rot}\mathbf{F})_1 &= (+1)\cdot(\operatorname{Rot}\mathbf{F})_{23} + (-1)\cdot(\operatorname{Rot}\mathbf{F})_{32} \\ &= \frac{1}{2}\left(\frac{\partial F_3}{\partial x_2} - \frac{\partial F_2}{\partial x_3}\right) - \frac{1}{2}\left(\frac{\partial F_2}{\partial x_3} - \frac{\partial F_3}{\partial x_2}\right) \\ &= \frac{1}{2}\frac{\partial F_3}{\partial x_2} - \frac{1}{2}\frac{\partial F_2}{\partial x_3} - \frac{1}{2}\frac{\partial F_2}{\partial x_3} + \frac{1}{2}\frac{\partial F_3}{\partial x_2} = \frac{\partial F_3}{\partial x_2} - \frac{\partial F_2}{\partial x_3} \end{aligned} \]
      </li>
      <li>\(n = 2\) durumunda: \(\operatorname{rot}\mathbf{F} = \sum_{j,k=1}^2 \varepsilon_{jk}\,(\operatorname{Rot}\mathbf{F})_{jk}\), burada \(\varepsilon_{jk} = \det(\hat{\mathbf{e}}_j \mid \hat{\mathbf{e}}_k)\) (yani \(\varepsilon_{12}=+1,\; \varepsilon_{21}=-1,\; \varepsilon_{11}=\varepsilon_{22}=0\)):
        \[ \operatorname{rot}\mathbf{F} = \frac{1}{2}\left(\frac{\partial F_2}{\partial x_1} - \frac{\partial F_1}{\partial x_2}\right) - \frac{1}{2}\left(\frac{\partial F_1}{\partial x_2} - \frac{\partial F_2}{\partial x_1}\right) = \frac{\partial F_2}{\partial x_1} - \frac{\partial F_1}{\partial x_2} \]
      </li>
    </ul>
    <p><strong>Altın Eşdeğerlik — <span class="de-term" data-tr="İntegrabilite (tümlevlenebilirlik) koşulları: Jacobi matrisinin simetrik olması, yani ∂F_k/∂x_j = ∂F_j/∂x_k.">Integrabilitätsbedingungen</span>:</strong></p>
    \[ \boxed{\operatorname{rot}\mathbf{F} = \mathbf{0} \;\;(\text{veya } \operatorname{Rot}\mathbf{F} = 0) \iff D\mathbf{F} = D\mathbf{F}^T \iff \frac{\partial F_k}{\partial x_j} = \frac{\partial F_j}{\partial x_k} \quad \forall j, k \in \{1, \dots, n\}} \]
  </div>
</div>

<!-- 3. KAP. 1.3: RECHENREGELN & IDENTITÄTEN (S. 7-10) -->
<div class="card" id="k1d-id">
  <div class="card-header">
    <div>
      <div class="card-title">3. Vektör Kalkülüsü Kuralları, Özdeşlikler &amp; Vektör Potansiyeli</div>
    </div>
    <span class="slide-badge">Kap. 1.3 • Skript S. 7–10 • Lemma 1.20–1.23, Def. 1.24</span>
  </div>

  <p>Nabla (\(\nabla\)) sembolü hem bir vektör gibi davranır hem de sağındaki fonksiyonların türevini alan bir diferansiyel operatördür! Bu yüzden cebirsel kuralları uygularken <strong>hangi çarpana türev uygulandığına</strong> azami dikkat etmek gerekir.</p>

  <div class="formula-card">
    <h4>Lemma 1.20 — Skaler Çarpan İçin Ürün Kuralları <span class="badge">Skript S. 7</span></h4>
    <p>\(\varphi\) türevlenebilir skaler fonksiyon ve \(\mathbf{E}\) türevlenebilir vektör alanı olsun:</p>
    \[ \operatorname{div}(\varphi\mathbf{E}) = \nabla\varphi \cdot \mathbf{E} + \varphi\,\operatorname{div}\mathbf{E} \qquad (\text{her boyutta } n \ge 1) \]
    \[ \operatorname{rot}(\varphi\mathbf{E}) = \nabla\varphi \times \mathbf{E} + \varphi\,\operatorname{rot}\mathbf{E} \qquad (n = 3) \]
    <p><strong>2D Durumu (\(n = 2\), <span class="de-term" data-tr="2D dış çarpım: iki 2D vektörün determinantı a₁b₂ − a₂b₁.">äußeres Produkt</span> ile):</strong> \(\mathbf{E} = (E_1, E_2)^T\) için:</p>
    \[ \operatorname{rot}(\varphi\mathbf{E}) = \left(\frac{\partial\varphi}{\partial x_1}E_2 - \frac{\partial\varphi}{\partial x_2}E_1\right) + \varphi\,\operatorname{rot}\mathbf{E} \]
    <p><strong>Adım Adım Kanıt (\(\operatorname{rot}(\varphi\mathbf{E})\), 3D ve 2D):</strong> 3D'de \(i\)-inci bileşende çarpım kuralı \(\frac{\partial(\varphi E_k)}{\partial x_j} = \frac{\partial\varphi}{\partial x_j}E_k + \varphi\frac{\partial E_k}{\partial x_j}\) uygulanır ve \(\varphi\) toplam dışına çekilir:</p>
    \[ \begin{aligned} \bigl(\operatorname{rot}(\varphi\mathbf{E})\bigr)_i &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,\frac{\partial(\varphi E_k)}{\partial x_j} = \sum_{j,k=1}^3 \varepsilon_{ijk}\left(\frac{\partial\varphi}{\partial x_j}\,E_k + \varphi\,\frac{\partial E_k}{\partial x_j}\right) \\ &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,\frac{\partial\varphi}{\partial x_j}\,E_k + \varphi\sum_{j,k=1}^3 \varepsilon_{ijk}\,\frac{\partial E_k}{\partial x_j} = (\nabla\varphi \times \mathbf{E})_i + \varphi\,(\operatorname{rot}\mathbf{E})_i \end{aligned} \]
    <p>2D'de ise doğrudan \(\operatorname{rot}\)-tanımında çarpım kuralı açılıp \(\varphi\) ortak parantezine alınır:</p>
    \[ \begin{aligned} \operatorname{rot}(\varphi\mathbf{E}) &= \frac{\partial(\varphi E_2)}{\partial x_1} - \frac{\partial(\varphi E_1)}{\partial x_2} = \left(\frac{\partial\varphi}{\partial x_1}E_2 + \varphi\frac{\partial E_2}{\partial x_1}\right) - \left(\frac{\partial\varphi}{\partial x_2}E_1 + \varphi\frac{\partial E_1}{\partial x_2}\right) \\ &= \left(\frac{\partial\varphi}{\partial x_1}E_2 - \frac{\partial\varphi}{\partial x_2}E_1\right) + \varphi\left(\frac{\partial E_2}{\partial x_1} - \frac{\partial E_1}{\partial x_2}\right) = \left(\frac{\partial\varphi}{\partial x_1}E_2 - \frac{\partial\varphi}{\partial x_2}E_1\right) + \varphi\,\operatorname{rot}\mathbf{E} \end{aligned} \]
  </div>

  <h3>3D'de İki Temel Vektör Özdeşliği: Spatprodukt &amp; Graßmann-Identität (Skript S. 8)</h3>
  <p>İki vektör alanının çapraz çarpımı (\(\mathbf{E} \times \mathbf{B}\)) için türev kurallarına geçmeden önce, herhangi \(\mathbf{a}, \mathbf{b}, \mathbf{c} \in \mathbb{R}^3\) sabit vektörleri için geçerli iki temel özdeşliği netleştirelim:</p>
  <div class="grid-2">
    <div class="formula-card">
      <h4>1. Spatprodukt (Karma Çarpım) <span class="badge">Skript S. 8</span></h4>
      \[ \mathbf{a} \cdot (\mathbf{b} \times \mathbf{c}) = \det(\mathbf{a} \mid \mathbf{b} \mid \mathbf{c}) \]
      <p>Döngüsel kaydırmada değer değişmez: \(\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = \mathbf{b}\cdot(\mathbf{c}\times\mathbf{a}) = \mathbf{c}\cdot(\mathbf{a}\times\mathbf{b})\). İki vektör yer değiştirirse işaret eksi olur.</p>
    </div>
    <div class="formula-card">
      <h4>2. Graßmann-Identität (Çift Çapraz Çarpım) <span class="badge">Skript S. 8</span></h4>
      \[ \mathbf{a} \times (\mathbf{b} \times \mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\,\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\,\mathbf{c} \]
      <p><strong>Akılda tutma:</strong> "BAC − CAB" kuralı! Doğrusallık nedeniyle kanonik taban vektörleri için doğrulamak yeterlidir. <strong>İndis (Levi-Civita) biçimi:</strong></p>
      \[ \sum_{k=1}^3 \varepsilon_{ijk}\,\varepsilon_{klm} = \delta_{il}\delta_{jm} - \delta_{im}\delta_{jl} \]
    </div>
  </div>

  <div class="formula-card">
    <h4>Lemma 1.21 — Çapraz Çarpım \(\mathbf{E} \times \mathbf{B}\) İçin Divergenz &amp; Rotation <span class="badge">Skript S. 8</span></h4>
    <p>\(U \subset \mathbb{R}^3\) açık, \(\mathbf{E}, \mathbf{B}\) türevlenebilir 3D vektör alanları olsun:</p>
    \[ \operatorname{div}(\mathbf{E} \times \mathbf{B}) = \mathbf{B} \cdot \operatorname{rot}\mathbf{E} - \mathbf{E} \cdot \operatorname{rot}\mathbf{B} \]
    \[ \operatorname{rot}(\mathbf{E} \times \mathbf{B}) = \mathbf{E}\,\operatorname{div}\mathbf{B} - \mathbf{B}\,\operatorname{div}\mathbf{E} + (\mathbf{B} \cdot \nabla)\mathbf{E} - (\mathbf{E} \cdot \nabla)\mathbf{B} \]
    <p>Burada \((\mathbf{E}\cdot\nabla)\mathbf{B}\) gösteriminin açık anlamı şudur:</p>
    \[ (\mathbf{E}\cdot\nabla)\mathbf{B} := \sum_{j=1}^3 E_j\,\frac{\partial\mathbf{B}}{\partial x_j}, \qquad \frac{\partial\mathbf{B}}{\partial x_j} = \left(\frac{\partial B_1}{\partial x_j},\; \frac{\partial B_2}{\partial x_j},\; \frac{\partial B_3}{\partial x_j}\right)^T \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım Tam İspat — Lemma 1.21 (div(E × B) ve rot(E × B))</span>
      <span class="step-counter">Adım 1 / 6</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 (div(E × B)): Çapraz Çarpımı Levi-Civita İle Yaz ve Türev Al">
      <p>\((\mathbf{E}\times\mathbf{B})_i = \sum_{j,k=1}^3 \varepsilon_{ijk} E_j B_k\) olduğundan diverjans tanımını ve çarpım türevini \((E_j B_k)' = E_j' B_k + E_j B_k'\) uygulayalım:</p>
      \[ \begin{aligned} \operatorname{div}(\mathbf{E}\times\mathbf{B}) &= \sum_{i=1}^3 \frac{\partial}{\partial x_i}\left(\sum_{j,k=1}^3 \varepsilon_{ijk} E_j B_k\right) \\ &= \sum_{i,j,k=1}^3 \varepsilon_{ijk}\left(\frac{\partial E_j}{\partial x_i}B_k + E_j\frac{\partial B_k}{\partial x_i}\right) \\ &= \sum_{i,j,k=1}^3 \varepsilon_{ijk}\,\frac{\partial E_j}{\partial x_i}\,B_k + \sum_{i,j,k=1}^3 \varepsilon_{ijk}\,E_j\,\frac{\partial B_k}{\partial x_i} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\varepsilon_{ijk}\) sabit sayılar (\(-1,0,+1\)) olduğu için kısmi türev doğrudan \(E_j B_k\) çarpımının içine girer ve toplamı iki ayrı parçaya böleriz.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 (div(E × B)): Levi-Civita İndis Permütasyonlarını Uygula">
      <p>1. toplamda \(k\)'yı başa getirmek için iki kez komşu yer değiştirme (döngüsel kaydırma) yaparız: \(\varepsilon_{ijk} = -\varepsilon_{ikj} = +\varepsilon_{kij}\) (işaret değişmez!). 2. toplamda \(j\)'yi başa getirmek için yalnızca ilk iki indisi değiştiririz: \(\varepsilon_{ijk} = -\varepsilon_{jik}\) (işaret eksi olur!). Türevi alınmayan \(B_k\) ve \(E_j\) çarpanlarını dış toplama alalım:</p>
      \[ \begin{aligned} \operatorname{div}(\mathbf{E}\times\mathbf{B}) &= \sum_{k=1}^3 B_k \underbrace{\left(\sum_{i,j=1}^3 \varepsilon_{kij}\frac{\partial E_j}{\partial x_i}\right)}_{(\operatorname{rot}\mathbf{E})_k} + \sum_{j=1}^3 E_j \left(\sum_{i,k=1}^3 (-\varepsilon_{jik})\frac{\partial B_k}{\partial x_i}\right) \\ &= \sum_{k=1}^3 B_k\,(\operatorname{rot}\mathbf{E})_k - \sum_{j=1}^3 E_j \underbrace{\left(\sum_{i,k=1}^3 \varepsilon_{jik}\frac{\partial B_k}{\partial x_i}\right)}_{(\operatorname{rot}\mathbf{B})_j} \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Amacımız parantez içlerini tam olarak \((\operatorname{rot}\mathbf{F})_a = \sum_{b,c}\varepsilon_{abc}\frac{\partial F_c}{\partial x_b}\) şablonuna benzetmekti; 2. terimdeki eksi işareti tam olarak \(\varepsilon_{ijk} = -\varepsilon_{jik}\) tek takasından doğar!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 (div(E × B)): İç Çarpım Olarak Paketle">
      \[ \boxed{\operatorname{div}(\mathbf{E}\times\mathbf{B}) = \mathbf{B}\cdot\operatorname{rot}\mathbf{E} - \mathbf{E}\cdot\operatorname{rot}\mathbf{B}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu özdeşlik elektrodinamikte Poynting enerji akışı teoreminin temel taşıdır; şimdi 2. formül olan \(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\)'yi de hiçbir adım atlamadan indislerle türetelim!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4 (rot(E × B)): Levi-Civita ve Graßmann İndis Özdeşliğini Uygula">
      <p>\(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\)'nin \(i\)-inci bileşeninde önce rotasyon tanımını, sonra \((\mathbf{E}\times\mathbf{B})_k = \sum_{l,m=1}^3 \varepsilon_{klm}\,E_l B_m\) tanımını yerine koyalım ve sabit \(\varepsilon_{klm}\)'yi türevin dışına çıkaralım:</p>
      \[ \begin{aligned} \bigl(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\bigr)_i &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,\frac{\partial}{\partial x_j}(\mathbf{E}\times\mathbf{B})_k \\ &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,\frac{\partial}{\partial x_j}\left(\sum_{l,m=1}^3 \varepsilon_{klm}\,E_l B_m\right) \\ &= \sum_{j,l,m=1}^3 \underbrace{\left(\sum_{k=1}^3 \varepsilon_{ijk}\,\varepsilon_{klm}\right)}_{\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl}}\,\frac{\partial}{\partial x_j}(E_l B_m) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ortak \(k\) indisi üzerindeki toplamı Graßmann özdeşliği \(\sum_{k=1}^3 \varepsilon_{ijk}\varepsilon_{klm} = \delta_{il}\delta_{jm} - \delta_{im}\delta_{jl}\) ile iki Kronecker-delta çarpımının farkına indirdik!</div>
    </div>
    <div class="step-item" data-step-title="Adım 5 (rot(E × B)): Kronecker Deltalarını Çökert">
      <p>Parantezi iki toplama ayıralım. 1. toplamda \(\delta_{il}\delta_{jm}\) yalnızca \(l = i\) ve \(m = j\) olduğunda \(1\) (diğer tüm \((l,m)\) için \(0\)) olur. 2. toplamda \(\delta_{im}\delta_{jl}\) yalnızca \(m = i\) ve \(l = j\) olduğunda \(1\) olur:</p>
      \[ \begin{aligned} \bigl(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\bigr)_i &= \sum_{j,l,m=1}^3 \delta_{il}\delta_{jm}\,\frac{\partial}{\partial x_j}(E_l B_m) - \sum_{j,l,m=1}^3 \delta_{im}\delta_{jl}\,\frac{\partial}{\partial x_j}(E_l B_m) \\ &= \sum_{j=1}^3 \frac{\partial}{\partial x_j}(E_i B_j) - \sum_{j=1}^3 \frac{\partial}{\partial x_j}(E_j B_i) \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üçlü toplamlar (\(j,l,m\)) Kronecker deltalarının sadece eşleşen indisleri seçmesiyle tekil \(j\) toplamlarına çöktü!</div>
    </div>
    <div class="step-item" data-step-title="Adım 6 (rot(E × B)): Çarpım Kuralını Aç, Terimleri Grupla ve Vektöre Paketle">
      <p>Her iki toplamda çarpım türevini açıp ikinci toplamın önündeki eksi işaretini her iki terime de dağıtalım, sonra türevi alınmayan \(E_i\) ve \(B_i\) çarpanlarını \(j\)-toplamlarının dışına alalım:</p>
      \[ \begin{aligned} \bigl(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\bigr)_i &= \sum_{j=1}^3 \left(\frac{\partial E_i}{\partial x_j}\,B_j + E_i\,\frac{\partial B_j}{\partial x_j}\right) - \sum_{j=1}^3 \left(\frac{\partial E_j}{\partial x_j}\,B_i + E_j\,\frac{\partial B_i}{\partial x_j}\right) \\ &= E_i\underbrace{\left(\sum_{j=1}^3 \frac{\partial B_j}{\partial x_j}\right)}_{\operatorname{div}\mathbf{B}} - B_i\underbrace{\left(\sum_{j=1}^3 \frac{\partial E_j}{\partial x_j}\right)}_{\operatorname{div}\mathbf{E}} + \underbrace{\sum_{j=1}^3 B_j\,\frac{\partial E_i}{\partial x_j}}_{\bigl((\mathbf{B}\cdot\nabla)\mathbf{E}\bigr)_i} - \underbrace{\sum_{j=1}^3 E_j\,\frac{\partial B_i}{\partial x_j}}_{\bigl((\mathbf{E}\cdot\nabla)\mathbf{B}\bigr)_i} \end{aligned} \]
      <p>Her \(i \in \{1,2,3\}\) için geçerli olduğundan vektör biçiminde:</p>
      \[ \boxed{\operatorname{rot}(\mathbf{E}\times\mathbf{B}) = \mathbf{E}\,\operatorname{div}\mathbf{B} - \mathbf{B}\,\operatorname{div}\mathbf{E} + (\mathbf{B}\cdot\nabla)\mathbf{E} - (\mathbf{E}\cdot\nabla)\mathbf{B}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kap. 2.3'teki vektör potansiyeli ispatında (Lemma 2.13 — açık kürede Poincaré potansiyel formülleri: \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\) ve \(\mathbf{A}(\mathbf{x}) = \int_0^1 t\,\mathbf{F}(t\mathbf{x})\times\mathbf{x}\,dt\)) tam olarak bu 4 terimli formülü doğrudan kullanacağız!</div>
    </div>
  </div>

  <h3>İki Büyük Sıfır Özdeşliği: Lemma 1.22 &amp; Lemma 1.23 (Skript S. 8–9)</h3>
  <div class="grid-2">
    <div class="formula-card">
      <h4>Lemma 1.22 — \(\operatorname{rot}\nabla\varphi = \mathbf{0}\) <span class="badge">Skript S. 8–9</span></h4>
      <p>\(U \subset \mathbb{R}^n\) açık (\(n = 2\) veya \(3\)) ve \(\varphi \in C^2(U)\) (iki kez sürekli türevlenebilir) olsun:</p>
      \[ \boxed{\operatorname{rot}(\nabla\varphi) = \mathbf{0}} \]
      <p><strong>Sözlü anlamı:</strong> Her \(C^1\) gradient alanı <strong>rotasyonsuzdur</strong> (<em>rotationsfrei</em>). Biçimsel sezgi: \(\nabla \times \nabla = \mathbf{0}\) (bir vektörün kendisiyle çapraz çarpımı sıfırdır).</p>
    </div>
    <div class="formula-card">
      <h4>Lemma 1.23 — \(\operatorname{div}\operatorname{rot}\mathbf{E} = 0\) &amp; \(\operatorname{rot}\operatorname{rot}\mathbf{E}\) <span class="badge">Skript S. 9</span></h4>
      <p>\(U \subset \mathbb{R}^3\) açık ve \(\mathbf{E} \in C^2(U; \mathbb{R}^3)\) olsun:</p>
      \[ \boxed{\operatorname{div}(\operatorname{rot}\mathbf{E}) = 0} \]
      \[ \boxed{\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}} \]
      <p><strong>Sözlü anlamı:</strong> Her \(C^1\) rotasyon alanı <strong>kaynaksızdır</strong> (<em>divergenzfrei</em>).</p>
    </div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="badge">Adım Adım İspatlar — Lemma 1.22 &amp; Lemma 1.23 (Skript S. 9)</span>
      <span class="step-counter">Adım 1 / 3</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>
    <div class="step-item" data-step-title="Adım 1 (Lemma 1.22 İspatı): Schwarz Teoremi ile rot(∇φ) = 0">
      <p>\(\varphi\) iki kez sürekli türevlenebilir (\(C^2\)) olduğundan <span class="de-term" data-tr="Schwarz Teoremi: C² fonksiyonlarda karışık ikinci kısmi türevlerin sırası değiştirilebilir (∂²φ/∂x_j∂x_k = ∂²φ/∂x_k∂x_j).">Satz von Schwarz</span> gereği tüm karışık 2. kısmi türevlerin sırası değişebilir:</p>
      \[ \frac{\partial}{\partial x_j}\left(\frac{\partial\varphi}{\partial x_k}\right) = \frac{\partial^2\varphi}{\partial x_j\partial x_k} = \frac{\partial^2\varphi}{\partial x_k\partial x_j} = \frac{\partial}{\partial x_k}\left(\frac{\partial\varphi}{\partial x_j}\right) \qquad \forall j, k \]
      <p>\(\mathbf{F} := \nabla\varphi\) dersek \(F_k = \frac{\partial\varphi}{\partial x_k}\) ve \(F_j = \frac{\partial\varphi}{\partial x_j}\) olur; böylece her \((j, k)\) çifti için \(\frac{\partial F_k}{\partial x_j} - \frac{\partial F_j}{\partial x_k} = 0\) (Integrabilitätsbedingungen, Bem. 1.19 — her boyutta (\(n\ge 2\)) integrabilite koşulu: \((\operatorname{Rot}\mathbf{F})_{jk} = \partial_k F_j - \partial_j F_k = 0\)) sağlanır. Örneğin 3D'de tüm bileşenleri açıkça yazarsak:</p>
      \[ \operatorname{rot}(\nabla\varphi) = \begin{pmatrix} \frac{\partial^2\varphi}{\partial x_2\partial x_3} - \frac{\partial^2\varphi}{\partial x_3\partial x_2} \\ \frac{\partial^2\varphi}{\partial x_3\partial x_1} - \frac{\partial^2\varphi}{\partial x_1\partial x_3} \\ \frac{\partial^2\varphi}{\partial x_1\partial x_2} - \frac{\partial^2\varphi}{\partial x_2\partial x_1} \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \mathbf{0} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Biçimsel \(\nabla \times \nabla = \mathbf{0}\) yazısı sadece bir hatırlatmadır; matematiksel gerçek ispat \(\varphi \in C^2\) varsayımı ve Schwarz teoremine dayanır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2 (Lemma 1.23a İspatı): İndis Değişimiyle div(rot E) = 0">
      <p>Levi-Civita gösterimini kullanıp toplamı \(i < j\) ve \(i > j\) diye ikiye bölelim (\(i = j\) terimleri \(\varepsilon_{iik} = 0\) olduğu için zaten sıfırdır):</p>
      \[ \operatorname{div}(\operatorname{rot}\mathbf{E}) = \sum_{i=1}^3 \frac{\partial}{\partial x_i}\left(\sum_{j,k=1}^3 \varepsilon_{ijk}\,\frac{\partial E_k}{\partial x_j}\right) = \sum_{k=1}^3 \left(\sum_{i < j} \varepsilon_{ijk}\,\frac{\partial^2 E_k}{\partial x_i \partial x_j} + \sum_{i > j} \varepsilon_{ijk}\,\frac{\partial^2 E_k}{\partial x_i \partial x_j}\right) \]
      <p>Şimdi ikinci iç toplamda kukla indisler olan \(i\) ile \(j\) harflerinin isimlerini takas edelim (\(i \leftrightarrow j\)): koşul \(i > j \mapsto j > i\) (yani \(i < j\)) olur, \(\varepsilon_{ijk} \mapsto \varepsilon_{jik} = -\varepsilon_{ijk}\) eksi işaret alır ve \(E_k \in C^2\) olduğundan Schwarz teoremiyle \(\frac{\partial^2 E_k}{\partial x_j \partial x_i} = \frac{\partial^2 E_k}{\partial x_i \partial x_j}\) değişmez:</p>
      \[ \begin{aligned} \sum_{i > j} \varepsilon_{ijk}\,\frac{\partial^2 E_k}{\partial x_i \partial x_j} &\stackrel{i \leftrightarrow j}{=} \sum_{j > i} \varepsilon_{jik}\,\frac{\partial^2 E_k}{\partial x_j \partial x_i} \\ &= \sum_{i < j} (-\varepsilon_{ijk})\,\frac{\partial^2 E_k}{\partial x_i \partial x_j} = -\sum_{i < j} \varepsilon_{ijk}\,\frac{\partial^2 E_k}{\partial x_i \partial x_j} \end{aligned} \]
      <p>İkisini toplayınca her \(k \in \{1, 2, 3\}\) için parantez içi tam olarak \(0\) çıkar:</p>
      \[ \operatorname{div}(\operatorname{rot}\mathbf{E}) = \sum_{k=1}^3 \left(\sum_{i < j} \varepsilon_{ijk}\,\frac{\partial^2 E_k}{\partial x_i \partial x_j} - \sum_{i < j} \varepsilon_{ijk}\,\frac{\partial^2 E_k}{\partial x_i \partial x_j}\right) = \sum_{k=1}^3 0 = 0 \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ters simetrik bir nesne (\(\varepsilon_{ijk}\)) ile simetrik bir nesnenin (\(\partial_i \partial_j E_k\)) tüm \((i, j)\) çiftleri üzerinden çarpım toplamı daima sıfırdır!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3 (Lemma 1.23b İspatı): Graßmann, Kronecker Çökmesi ve Schwarz ile rot(rot E)">
      <p>Graßmann-Identität \(\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c}\) kuralında \(\mathbf{a} = \nabla,\; \mathbf{b} = \nabla,\; \mathbf{c} = \mathbf{E}\) yazarken <strong>vektör alanı \(\mathbf{E}\)'yi türev operatörlerinin daima en sağında</strong> tutarız: \(\nabla \times (\nabla \times \mathbf{E}) = \nabla(\nabla \cdot \mathbf{E}) - (\nabla \cdot \nabla)\mathbf{E} = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\). Şimdi bunu hiçbir adımı atlamadan \(i\)-inci bileşende (\(\partial_j := \frac{\partial}{\partial x_j}\)) kanıtlayalım:</p>
      \[ \begin{aligned} \bigl(\operatorname{rot}(\operatorname{rot}\mathbf{E})\bigr)_i &= \sum_{j,k=1}^3 \varepsilon_{ijk}\,\partial_j(\operatorname{rot}\mathbf{E})_k = \sum_{j,k=1}^3 \varepsilon_{ijk}\,\partial_j\left(\sum_{l,m=1}^3 \varepsilon_{klm}\,\partial_l E_m\right) \\ &= \sum_{j,l,m=1}^3 \underbrace{\left(\sum_{k=1}^3 \varepsilon_{ijk}\,\varepsilon_{klm}\right)}_{\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl}}\,\partial_j\partial_l E_m \qquad (\text{Graßmann indis özdeşliği}) \\ &= \sum_{j,l,m=1}^3 \delta_{il}\delta_{jm}\,\partial_j\partial_l E_m - \sum_{j,l,m=1}^3 \delta_{im}\delta_{jl}\,\partial_j\partial_l E_m \end{aligned} \]
      <p>Şimdi Kronecker deltalarını çökerteceğiz: 1. toplamda \(\delta_{il}\delta_{jm}\) yalnızca \(l = i\) ve \(m = j\) olduğunda \(1\) verir; 2. toplamda \(\delta_{im}\delta_{jl}\) yalnızca \(m = i\) ve \(l = j\) olduğunda \(1\) verir. Ardından 1. toplamda \(\mathbf{E} \in C^2\) sayesinde Schwarz takası (\(\partial_j\partial_i E_j = \partial_i\partial_j E_j\)) yapıp \(\partial_i\)'yi \(j\)-toplamının dışına çekeriz:</p>
      \[ \begin{aligned} \bigl(\operatorname{rot}(\operatorname{rot}\mathbf{E})\bigr)_i &= \sum_{j=1}^3 \partial_j\partial_i E_j - \sum_{j=1}^3 \partial_j\partial_j E_i && (\text{Kronecker çökmesi}) \\ &= \sum_{j=1}^3 \partial_i\partial_j E_j - \sum_{j=1}^3 \frac{\partial^2 E_i}{\partial x_j^2} && (\text{Schwarz: }\partial_j\partial_i = \partial_i\partial_j) \\ &= \partial_i\!\left(\sum_{j=1}^3 \partial_j E_j\right) - \Delta E_i && (\partial_i\text{ toplam dışına alındı}) \\ &= \frac{\partial}{\partial x_i}(\operatorname{div}\mathbf{E}) - \Delta E_i = \bigl(\nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\bigr)_i \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Eğer \(\mathbf{E}\)'yi \(\nabla\)'nın soluna yazsaydın \((\nabla\cdot\mathbf{E})\nabla\) gibi anlamsız bir operatör çıkardı! Vektör alanını hep en sağda bırakmak kuraldır (Skript S. 9: <em>"Man beachte, dass das Vektorfeld immer an letzter Stelle steht."</em>) ve yukarıdaki bileşen kanıtı bu sıralamayı %100 doğrular.</div>
    </div>
  </div>

  <h3>Definition 1.24 — Vektorpotential, Eichfreiheit &amp; Coulomb-Eichung (Skript S. 9–10)</h3>
  <div class="formula-card">
    <h4>Definition 1.24 — Rotationsfeld / Wirbelfeld &amp; Vektorpotential <span class="badge">Skript S. 9–10</span></h4>
    <p>\(\mathbf{B} : U \subset \mathbb{R}^3 \to \mathbb{R}^3\) bir vektör alanı olsun. Eğer \(U\) üzerinde türevlenebilir bir \(\mathbf{A}\) vektör alanı için</p>
    \[ \mathbf{B} = \operatorname{rot}\mathbf{A} = \nabla \times \mathbf{A} \]
    <p>yazılabiliyorsa, \(\mathbf{B}\)'ye <span class="de-term" data-tr="Rotasyon / girdap alanı: bir vektör potansiyelinin rotasyoneli olarak yazılabilen 3D vektör alanı.">Rotations- oder Wirbelfeld</span>, \(\mathbf{A}\)'ya ise \(\mathbf{B}\)'nin <span class="de-term" data-tr="Vektör potansiyeli: rotasyoneli verilen B alanını üreten A vektör alanı (ör. manyetik vektör potansiyeli).">Vektorpotential</span>'i denir.</p>
  </div>

  <p><strong>Zorunlu vs. Yeterli Koşul Uyarısı (Skript S. 9–10):</strong></p>
  <ul>
    <li>Lemma 1.22 (her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\)) gereği \(\operatorname{rot}\mathbf{F} = \mathbf{0}\), \(\mathbf{F}\)'nin Gradientenfeld olması için <strong>zorunlu</strong> (<span class="de-term" data-tr="Zorunlu koşul: sağlanmazsa özellik kesinlikle yoktur, ama sağlanması tek başına yetmeyebilir.">notwendig</span>) bir koşuldur; ancak genel bölgede <strong>yeterli değildir</strong>!</li>
    <li>Benzer biçimde Lemma 1.23 (\(\operatorname{div}(\operatorname{rot}\mathbf{E}) = 0\) ve \(\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\)) gereği \(\operatorname{div}\mathbf{B} = 0\), \(\mathbf{B}\)'nin \(C^2\) vektör potansiyeline sahip olması için <strong>zorunlu</strong> koşuldur; ancak genel bölgede <strong>yeterli değildir</strong>! (Hangi bölgelerde yeterli olduğunu Kap. 2.3 Poincaré Lemması ile göreceğiz!)</li>
  </ul>

  <p><strong>Teklik Eksikliği ve <span class="de-term" data-tr="Ayar serbestliği: potansiyelin tek olmaması; skaler potansiyele sabit, vektör potansiyeline ise gradyan alanı eklenebilir.">Eichfreiheit</span> (Skript S. 10):</strong> Ne skaler potansiyeller ne de vektör potansiyelleri tektir!</p>
  <ul>
    <li><strong>Skaler potansiyel:</strong> \(\varphi\) bir potansiyelse, herhangi bir sabit \(c \in \mathbb{R}\) için \(\varphi + c\) de aynı gradienti verir (\(\nabla(\varphi + c) = \nabla\varphi\)).</li>
    <li><strong>Vektör potansiyeli:</strong> \(\mathbf{A}\) bir vektör potansiyeliyse, herhangi bir \(C^2\) fonksiyon \(\varphi\) için \(\mathbf{A}' = \mathbf{A} - \nabla\varphi\) (veya \(\mathbf{A} + \nabla\varphi\)) de aynı \(\mathbf{B}\) alanını verir:
      \[ \operatorname{rot}\mathbf{A}' = \operatorname{rot}(\mathbf{A} - \nabla\varphi) = \operatorname{rot}\mathbf{A} - \underbrace{\operatorname{rot}(\nabla\varphi)}_{=\mathbf{0}\text{ (Lemma 1.22)}} = \mathbf{B} \]
    </li>
    <li><strong><span class="de-term" data-tr="Coulomb ayarı: vektör potansiyeline ek olarak div A = 0 koşulunun dayatılması.">Coulomb-Eichung</span> (\(\operatorname{div}\mathbf{A}' = 0\)):</strong> Elimizde \(\operatorname{div}\mathbf{A} \neq 0\) olan bir vektör potansiyeli varsa, \(\Delta\varphi = \operatorname{div}\mathbf{A}\) kısmi diferansiyel denklemini (Poisson denklemi) çözen bir \(\varphi\) seçeriz. O hâlde \(\mathbf{A}' = \mathbf{A} - \nabla\varphi\) için:
      \[ \operatorname{div}\mathbf{A}' = \operatorname{div}\mathbf{A} - \operatorname{div}(\nabla\varphi) = \operatorname{div}\mathbf{A} - \Delta\varphi = 0 \]
      Böylece \(\mathbf{A}'\) artık Coulomb ayarında bir vektör potansiyeli olur!</li>
  </ul>

  <div class="trap-box">
    <div class="trap-title">Nazik Ders Notu Düzeltmesi (Skript S. 10 Son Satır)</div>
    <p>Ders notunun 10. sayfasının son cümlesinde Coulomb-Eichung (\(\operatorname{div}\mathbf{A}' = 0\)) altında \(\operatorname{rot}\mathbf{B} = \Delta\mathbf{A}'\) yazılmıştır. Oysa Lemma 1.23'ü (\(\operatorname{rot}\operatorname{rot}\mathbf{E} = \nabla\operatorname{div}\mathbf{E} - \Delta\mathbf{E}\)) \(\mathbf{B} = \operatorname{rot}\mathbf{A}'\) için adım adım uygularsak:</p>
    \[ \operatorname{rot}\mathbf{B} = \operatorname{rot}(\operatorname{rot}\mathbf{A}') = \nabla(\underbrace{\operatorname{div}\mathbf{A}'}_{= 0}) - \Delta\mathbf{A}' = \mathbf{-\Delta\mathbf{A}'} \]
    <p>Buradaki küçük eksi işareti eksikliği ders notunda bir dizgi hatasıdır (<em>Druckfehler</em>). Sınavda veya Maxwell denklemlerinde her zaman Lemma 1.23'ten (\(\operatorname{div}(\operatorname{rot}\mathbf{E}) = 0\) ve \(\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\)) doğrulayarak <strong>\(\operatorname{rot}\mathbf{B} = -\Delta\mathbf{A}'\)</strong> yaz!</p>
  </div>
</div>

<!-- LIVE INTERACTIVE LAB 1 -->
<div class="card" id="k1d-lab">
  <div class="card-header">
    <div>
      <div class="card-title">İnteraktif Laboratuvar 1 — 2D Vektör Alanları, \(\operatorname{div}\) &amp; \(\operatorname{rot}\) Keşif Aracı</div>
    </div>
    <span class="badge purple">Canlı SVG Simülasyonu</span>
  </div>
  <p>Aşağıdaki canlı simülasyonda 4 klasik vektör alanını (Kaynak, Girdap, Radyal Coulomb ve Kap. 2'deki meşhur Bsp. 2.12 — delikli düzlemde girdap alanı: \(\mathbf{F}(x,y) = \frac{1}{x^2+y^2}(-y, x)^T\) üzerinde \(\operatorname{rot}\mathbf{F} = 0\) ama \(\oint_{K_R}\mathbf{F}\cdot d\mathbf{x} = 2\pi \neq 0\) — alanı) değiştir, \((x_0, y_0)\) noktasını kaydır ve o noktadaki yerel \(\operatorname{div}\), \(\operatorname{rot}\) değerleri ile konservatiflik durumunu anlık gözlemle!</p>
  <div id="lab-hm3-vecfield" class="lab-mount"></div>
</div>

<!-- SORU TİPLERİ 3 & 4 + 1'E 1 ÖZGÜN PRATİKLER -->
<div class="rezept-box" id="k1d-st3">
  <div class="rezept-title">Soru Tipi 3: 3D Vektör Alanında \(\operatorname{div}\mathbf{F}\), \(\operatorname{rot}\mathbf{F}\) ve \(\Delta\mathbf{F}\) Hesabı — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Bileşenleri açıkça verilmiş bir \(\mathbf{F}(x,y,z) = (F_1, F_2, F_3)^T\) için diverjans, rotasyonel, Laplace operatörü veya rotasyonsuzluk/kaynaksızlık kontrolü istenir.</p>
  <ol>
    <li><strong>Divergenz:</strong> Sadece köşegen türevleri topla: \(\operatorname{div}\mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}\) (sonuç tek bir skaler fonksiyon!).</li>
    <li><strong>Rotation:</strong> Bemerkung 1.16 (3B rotasyonun determinant kuralı: \(\operatorname{rot}\mathbf{F} = \det(\hat{\mathbf{e}}_i,\; \partial_{x_i},\; F_i)\)) determinantını yaz veya döngüsel sırayı kullan: 1. bileşen \(\partial_y F_3 - \partial_z F_2\), 2. bileşen \(\partial_z F_1 - \partial_x F_3\), 3. bileşen \(\partial_x F_2 - \partial_y F_1\) (sonuç 3 bileşenli vektör!).</li>
    <li><strong>Laplace \(\Delta\mathbf{F}\):</strong> Her bir \(F_i\) bileşenine ayrı ayrı \(\frac{\partial^2 F_i}{\partial x^2} + \frac{\partial^2 F_i}{\partial y^2} + \frac{\partial^2 F_i}{\partial z^2}\) uygula.</li>
    <li><strong>Elle sağlama:</strong> Hesapladığın \(\operatorname{rot}\mathbf{F}\)'nin diverjansını zihinden al — mutlaka \(0\) çıkmalıdır (Lemma 1.23: \(\operatorname{div}(\operatorname{rot}\mathbf{E}) = 0\) ve \(\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\))! Sıfır çıkmıyorsa bir işaret hatası yapmışsındır!</li>
  </ol>
</div>

<div class="practice-card" id="k1d-p3">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma 3 (Soru Tipi 3 — 3D div, rot &amp; Δ Hesabı)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(\mathbb{R}^3\) üzerinde tanımlı \(\mathbf{F}(x,y,z) = \bigl(yz + x^2,\;\; xz - 2y,\;\; xy + z^2\bigr)^T\) vektör alanı veriliyor.</p>
  <ol>
    <li>\(\operatorname{div}\mathbf{F}\) ve \(\operatorname{rot}\mathbf{F}\) ifadelerini hesaplayınız.</li>
    <li>\(\Delta\mathbf{F}\) vektörünü bulunuz ve Lemma 1.23'ün \(\operatorname{rot}(\operatorname{rot}\mathbf{F}) = \nabla(\operatorname{div}\mathbf{F}) - \Delta\mathbf{F}\) özdeşliğini bu alan için doğrulayınız.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(F_1 = yz + x^2\), \(F_2 = xz - 2y\), \(F_3 = xy + z^2\). İlk olarak üç köşegen kısmi türevi (\(\partial_x F_1, \partial_y F_2, \partial_z F_3\)) topla.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(\operatorname{rot}\mathbf{F}\) için çapraz kısmi türevleri al: \(\partial_y F_3 = x\), \(\partial_z F_2 = x\) vb. İkinci kısım için \(\nabla(\operatorname{div}\mathbf{F})\) ile \(\Delta\mathbf{F}\)'nin farkına bak!</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(\operatorname{div}\mathbf{F} = 2x - 2 + 2z\) ve \(\operatorname{rot}\mathbf{F} = (0, 0, 0)^T\) (tamamen rotasyonsuz!) çıkmalıdır; ayrıca \(\Delta\mathbf{F} = (2, 0, 2)^T\) elde edeceksin!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. \(\operatorname{div}\mathbf{F}\) Hesabı</strong> (\(F_1 = yz + x^2,\; F_2 = xz - 2y,\; F_3 = xy + z^2\)):</p>
      \[ \begin{aligned} \frac{\partial F_1}{\partial x} &= \frac{\partial}{\partial x}(yz + x^2) = 0 + 2x = 2x \\ \frac{\partial F_2}{\partial y} &= \frac{\partial}{\partial y}(xz - 2y) = 0 - 2 = -2 \\ \frac{\partial F_3}{\partial z} &= \frac{\partial}{\partial z}(xy + z^2) = 0 + 2z = 2z \\ \implies \operatorname{div}\mathbf{F} &= \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z} = 2x + (-2) + 2z = \boxed{2x - 2 + 2z} \end{aligned} \]
      <p><strong>\(\operatorname{rot}\mathbf{F}\) Hesabı (Def. 1.15 — 3B rotasyon tanımı: \(\operatorname{rot}\mathbf{E} = \nabla \times \mathbf{E} = (\partial_2 E_3 - \partial_3 E_2,\; \partial_3 E_1 - \partial_1 E_3,\; \partial_1 E_2 - \partial_2 E_1)^T\)):</strong></p>
      \[ \begin{aligned} (\operatorname{rot}\mathbf{F})_1 &= \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z} = \frac{\partial}{\partial y}(xy + z^2) - \frac{\partial}{\partial z}(xz - 2y) = x - x = 0 \\ (\operatorname{rot}\mathbf{F})_2 &= \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x} = \frac{\partial}{\partial z}(yz + x^2) - \frac{\partial}{\partial x}(xy + z^2) = y - y = 0 \\ (\operatorname{rot}\mathbf{F})_3 &= \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial}{\partial x}(xz - 2y) - \frac{\partial}{\partial y}(yz + x^2) = z - z = 0 \end{aligned} \]
      \[ \operatorname{rot}\mathbf{F} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \mathbf{0} \qquad (\text{Alan rotasyonsuzdur!}) \]
      <p><strong>2. \(\Delta\mathbf{F}\) ve Lemma 1.23 (\(\operatorname{div}(\operatorname{rot}\mathbf{E}) = 0\) ve \(\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\)) Doğrulaması:</strong></p>
      <p>Her bileşenin 1. ve 2. saf kısmi türevlerini açıkça yazalım (\(\partial_x(yz+x^2)=2x \implies \partial_{xx}=2\); \(\partial_y(yz+x^2)=z \implies \partial_{yy}=0\); \(\partial_z(yz+x^2)=y \implies \partial_{zz}=0\) vb.):</p>
      \[ \begin{aligned} \Delta F_1 &= \frac{\partial^2}{\partial x^2}(yz+x^2) + \frac{\partial^2}{\partial y^2}(yz+x^2) + \frac{\partial^2}{\partial z^2}(yz+x^2) = 2 + 0 + 0 = 2 \\ \Delta F_2 &= \frac{\partial^2}{\partial x^2}(xz-2y) + \frac{\partial^2}{\partial y^2}(xz-2y) + \frac{\partial^2}{\partial z^2}(xz-2y) = 0 + 0 + 0 = 0 \\ \Delta F_3 &= \frac{\partial^2}{\partial x^2}(xy+z^2) + \frac{\partial^2}{\partial y^2}(xy+z^2) + \frac{\partial^2}{\partial z^2}(xy+z^2) = 0 + 0 + 2 = 2 \end{aligned} \]
      \[ \Delta\mathbf{F} = \begin{pmatrix} 2 \\ 0 \\ 2 \end{pmatrix} \]
      <p>Şimdi Lemma 1.23'ün (\(\operatorname{div}(\operatorname{rot}\mathbf{E}) = 0\) ve \(\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\)) iki tarafını kıyaslayalım:</p>
      \[ \begin{aligned} \text{Sol taraf:} &\quad \operatorname{rot}(\operatorname{rot}\mathbf{F}) = \operatorname{rot}(\mathbf{0}) = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \mathbf{0} \\ \text{Sağ taraf:} &\quad \nabla(\operatorname{div}\mathbf{F}) = \nabla(2x - 2 + 2z) = \begin{pmatrix} \partial_x(2x-2+2z) \\ \partial_y(2x-2+2z) \\ \partial_z(2x-2+2z) \end{pmatrix} = \begin{pmatrix} 2 \\ 0 \\ 2 \end{pmatrix} \\ &\implies \nabla(\operatorname{div}\mathbf{F}) - \Delta\mathbf{F} = \begin{pmatrix} 2 \\ 0 \\ 2 \end{pmatrix} - \begin{pmatrix} 2 \\ 0 \\ 2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} = \mathbf{0} \end{aligned} \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Bonus İçgörü</div>
        <p>Bu alan aslında \(\varphi(x,y,z) = xyz + \frac{1}{3}x^3 - y^2 + \frac{1}{3}z^3\) skaler potansiyelinin gradientidir (\(\partial_x\varphi = yz + x^2 = F_1\), \(\partial_y\varphi = xz - 2y = F_2\), \(\partial_z\varphi = xy + z^2 = F_3\)); bu yüzden Lemma 1.22 (her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\)) gereği \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) çıkması şaşırtıcı değil!</p>
      </div>
    </div>
  </details>
</div>

<div class="rezept-box" id="k1d-st4">
  <div class="rezept-title">Soru Tipi 4: Radyal Alanlarda Divergenz &amp; Kaynaksızlık Parametresi (Bsp. 1.13–1.14 — Radyal Diverjans & Harmonik 1/r — Tipi) — Çözüm Tarifi</div>
  <p><strong>Sınavda nereden tanırsın?</strong> \(\mathbb{R}^n \setminus \{\mathbf{0}\}\) uzayında \(\mathbf{E}(\mathbf{x}) = r^\alpha \mathbf{x}\) veya \(f(r)\hat{\mathbf{e}}_r\) verilip \(\operatorname{div}\mathbf{E}\) veya \(\operatorname{div}\mathbf{E} = 0\) yapan \(\alpha\) üssü sorulur.</p>
  <ol>
    <li><strong>Birim vektör formuna çevir:</strong> \(\mathbf{x} = r\hat{\mathbf{e}}_r\) yazarak \(\mathbf{E}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r\) biçiminde \(f(r)\)'yi belirle (ör. \(r^\alpha \mathbf{x} = r^{\alpha+1}\hat{\mathbf{e}}_r \implies f(r) = r^{\alpha+1}\)).</li>
    <li><strong>Beispiel 1.13 (Radyal Diverjans) formülünü uygula:</strong> \(\operatorname{div}\mathbf{E} = f'(r) + \frac{n-1}{r}f(r)\) (uzayın boyutu \(n\)'yi sorudan mutlaka oku!).</li>
    <li><strong>\(r\)'li ortak paranteze al:</strong> Üsleri eşitleyip katsayıyı sıfıra eşitle.</li>
    <li><strong>Hızlı kontrol (Produktregel alternatifi):</strong> \(\operatorname{div}(r^\alpha\mathbf{x}) = \nabla(r^\alpha)\cdot\mathbf{x} + r^\alpha\operatorname{div}\mathbf{x} = \alpha r^{\alpha-1}(\hat{\mathbf{e}}_r\cdot\mathbf{x}) + n r^\alpha = (\alpha + n)r^\alpha\)!</li>
  </ol>
</div>

<div class="practice-card" id="k1d-p4">
  <div class="practice-head">
    <div class="practice-title">Sana Özel Özgün Alıştırma 4 (Soru Tipi 4 — 4 Boyutta Kaynaksız Radyal Alan)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(\mathbb{R}^4 \setminus \{\mathbf{0}\}\) uzayında \(r = |\mathbf{x}| = \sqrt{x_1^2 + x_2^2 + x_3^2 + x_4^2}\) olmak üzere \(\mathbf{E}(\mathbf{x}) = r^\alpha\,\mathbf{x}\) vektör alanı veriliyor.</p>
  <ol>
    <li>Beispiel 1.13 (radyal simetrik alan diverjansı: \(\operatorname{div}\!\bigl(f(r)\hat{\mathbf{e}}_r\bigr) = f'(r) + \frac{n-1}{r}f(r)\)) formülünü kullanarak \(\operatorname{div}\mathbf{E}\) ifadesini \(\alpha\) ve \(r\) cinsinden hesaplayınız.</li>
    <li>Hangi \(\alpha \in \mathbb{R}\) değeri için \(\mathbf{E}\) alanı \(\mathbb{R}^4 \setminus \{\mathbf{0}\}\) üzerinde kaynaksız (\(\operatorname{div}\mathbf{E} = 0\)) olur? Bu \(\alpha\) için karşılık gelen harmonik skaler potansiyel \(u(\mathbf{x})\)'i (\(\mathbf{E} = -\nabla u\)) bulunuz.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Önce \(\mathbf{E}(\mathbf{x}) = r^\alpha (r\hat{\mathbf{e}}_r) = r^{\alpha+1}\hat{\mathbf{e}}_r\) yazarak \(f(r) = r^{\alpha+1}\) olduğunu belirle. Uzayın boyutu burada \(n = 4\)!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>Beispiel 1.13: \(\operatorname{div}\mathbf{E} = f'(r) + \frac{4 - 1}{r}f(r) = (\alpha + 1)r^\alpha + \frac{3}{r}r^{\alpha+1}\). İkinci adım için Satz 1.10'da (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) \(u(r) = -\int f(r)\,dr\) kullan.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(\operatorname{div}\mathbf{E} = (\alpha + 4)r^\alpha\) çıkar! Dolayısıyla \(\alpha = -4\) ve \(f(r) = r^{-3}\), buradan \(u(\mathbf{x}) = \frac{1}{2r^2} + C\) elde edilir.</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. \(\operatorname{div}\mathbf{E}\) Hesabı (Bsp. 1.13 — radyal simetrik alan diverjansı: \(\operatorname{div}\!\bigl(f(r)\hat{\mathbf{e}}_r\bigr) = f'(r) + \frac{n-1}{r}f(r)\), \(n = 4\)):</strong></p>
      <p>Önce \(\mathbf{x} = r\hat{\mathbf{e}}_r\) yerine koyarak \(f(r)\)'yi ve üs kuralıyla \(f'(r)\)'yi bulalım:</p>
      \[ \begin{aligned} \mathbf{E}(\mathbf{x}) &= r^\alpha\cdot(r\hat{\mathbf{e}}_r) = r^{\alpha+1}\,\hat{\mathbf{e}}_r \implies f(r) = r^{\alpha+1} \\ f'(r) &= \frac{d}{dr}\bigl(r^{\alpha+1}\bigr) = (\alpha + 1)\,r^{(\alpha+1)-1} = (\alpha + 1)\,r^\alpha \end{aligned} \]
      <p>Şimdi \(n = 4\) için Beispiel 1.13'ü (radyal simetrik alan diverjansı: \(\operatorname{div}\!\bigl(f(r)\hat{\mathbf{e}}_r\bigr) = f'(r) + \frac{n-1}{r}f(r)\)) uygulayıp \(r^\alpha\) ortak parantezine alalım (\(\frac{r^{\alpha+1}}{r} = r^{\alpha+1-1} = r^\alpha\)):</p>
      \[ \begin{aligned} \operatorname{div}\mathbf{E} &= f'(r) + \frac{4 - 1}{r}\,f(r) \\ &= (\alpha + 1)r^\alpha + \frac{3}{r}\cdot r^{\alpha+1} \\ &= (\alpha + 1)r^\alpha + 3r^\alpha = (\alpha + 1 + 3)r^\alpha = \boxed{(\alpha + 4)\,r^\alpha} \end{aligned} \]
      <p><strong>2. Kaynaksızlık Koşulu ve Harmonik Potansiyel:</strong></p>
      <p>Her \(r > 0\) için \(r^\alpha > 0\) olduğundan \(\operatorname{div}\mathbf{E} = 0 \iff \alpha + 4 = 0 \iff \boxed{\alpha = -4}\).</p>
      <p>\(\alpha = -4\) iken \(\mathbf{E}(\mathbf{x}) = r^{-4}\mathbf{x} = r^{-4}(r\hat{\mathbf{e}}_r) = r^{-3}\hat{\mathbf{e}}_r\) olur. Fiziksel işaret kuralıyla \(\mathbf{E} = -\nabla u \iff \nabla u = -\mathbf{E} = -r^{-3}\hat{\mathbf{e}}_r\) olduğundan Satz 1.10'u (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) uygularsak:</p>
      \[ \begin{aligned} u(\mathbf{x}) &= \int (-r^{-3})\,dr + C = -\int r^{-3}\,dr + C \\ &= -\frac{r^{-3+1}}{-3+1} + C = -\frac{r^{-2}}{-2} + C = +\frac{1}{2}r^{-2} + C = \boxed{\frac{1}{2r^2} + C = \frac{1}{2|\mathbf{x}|^2} + C} \end{aligned} \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Elle Sağlama &amp; Boyut Genellemesi</div>
        <p>\(-\nabla u(\mathbf{x}) = -\frac{d}{dr}\!\left(\frac{1}{2}r^{-2} + C\right)\hat{\mathbf{e}}_r = -\left(\frac{1}{2}\cdot(-2)r^{-3}\right)\hat{\mathbf{e}}_r = +r^{-3}\hat{\mathbf{e}}_r = r^{-4}\mathbf{x} = \mathbf{E}(\mathbf{x})\) ✓</p>
        <p>\(n = 3\)'te Coulomb alanı \(r^{-3}\mathbf{x}\) (\(\alpha = -3\)) ve harmonik potansiyel \(1/r\) idi; \(n = 4\)'te kaynaksız alan \(r^{-4}\mathbf{x}\) (\(\alpha = -4\)) ve harmonik potansiyel \(1/r^2\) çıktı! Genel olarak \(\mathbb{R}^n \setminus \{\mathbf{0}\}\) uzayında \(\alpha = -n\) daima kaynaksız radyal alanı verir.</p>
      </div>
    </div>
  </details>
</div>

<!-- MINI QUIZ -->
<div class="card" id="k1d-mq2">
  <div class="card-header">
    <div>
      <div class="card-title">✓ Anlama Kontrolü — Kap 1.2–1.3 Mini Quiz</div>
    </div>
    <span class="badge success">Anında Geri Bildirim</span>
  </div>

  <div class="mini-quiz" data-ans="3">
    <div class="mq-q"><strong>Soru 1:</strong> \(\mathbf{A}' \in C^2(\mathbb{R}^3; \mathbb{R}^3)\) Coulomb ayarında (\(\operatorname{div}\mathbf{A}' = 0\)) bir vektör potansiyeli ve \(\mathbf{B} = \operatorname{rot}\mathbf{A}'\) olsun. Lemma 1.23'e (div(rot)=0 & rot(rot)) göre \(\operatorname{rot}\mathbf{B}\) aşağıdakilerden hangisine eşittir?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(\mathbf{0}\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(+\Delta\mathbf{A}'\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\nabla(\operatorname{div}\mathbf{B})\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(-\Delta\mathbf{A}'\)</button>
    <div class="mq-fb" data-fb-correct="✓ Tam isabet! Lemma 1.23: rot(rot A') = ∇(div A') − ΔA'. Coulomb ayarında div A' = 0 olduğu için geriye −ΔA' kalır (Skript S. 10'daki eksi işareti dizgi hatasına düşmedin!)." data-fb-wrong="✗ Dikkat! Lemma 1.23 formülü rot(rot E) = ∇(div E) − ΔE şeklindedir. div A' = 0 koyduğumuzda önünde EKSİ işaretiyle −ΔA' kalır!"></div>
  </div>

  <div class="mini-quiz" data-ans="0">
    <div class="mq-q"><strong>Soru 2:</strong> 2D'de \(\mathbf{F}(x,y) = (F_1, F_2)^T\) için \(\mathbf{F}^\perp = (-F_2, F_1)^T\) tanımlanıyor (Lemma 1.18: F⊥ İkiliği). Eğer \(\operatorname{div}\mathbf{F} = 5\) ve \(\operatorname{rot}\mathbf{F} = 3\) ise, \(\operatorname{div}\mathbf{F}^\perp\) ve \(\operatorname{rot}\mathbf{F}^\perp\) değerleri sırasıyla kaçtır?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(\operatorname{div}\mathbf{F}^\perp = -3\) ve \(\operatorname{rot}\mathbf{F}^\perp = 5\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\operatorname{div}\mathbf{F}^\perp = 3\) ve \(\operatorname{rot}\mathbf{F}^\perp = -5\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\operatorname{div}\mathbf{F}^\perp = 5\) ve \(\operatorname{rot}\mathbf{F}^\perp = 3\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(\operatorname{div}\mathbf{F}^\perp = -5\) ve \(\operatorname{rot}\mathbf{F}^\perp = -3\)</button>
    <div class="mq-fb" data-fb-correct="✓ Doğru! Lemma 1.18 (2B 90° döndürme köprüsü: F⊥ = (−F₂, F₁)ᵀ için div F = rot F⊥ ve div F⊥ = −rot F) gereği rot(F⊥) = div F = 5 ve div(F⊥) = −rot F = −3 olur." data-fb-wrong="✗ İşaretlere dikkat! Lemma 1.18: div F = rot(F⊥) = 5, ama div(F⊥) = −rot F = −3'tür."></div>
  </div>

  <div style="text-align:right;margin-top:16px">
    <button class="done-toggle" data-done="sec-hm3-k1-divrot" type="button">☐ Tamamlandı İşaretle</button>
  </div>
</div>
`;
