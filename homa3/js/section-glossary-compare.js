window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION 3: ALMANCA–TÜRKÇE HÖMA 3 SÖZLÜK (140+ TERİM) & 3D FLASHCARDLAR
============================================================================ */
window.SECTIONS['sec-hm3-glossary'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">140+ Almanca ↔ Türkçe HÖMA 3 Terimi (Kap. 1–4, 7–9)</span>
    <span class="hero-tag">🃏 3D Çevirmeli Flashcard (Bildim / Tekrar Et)</span>
    <span class="hero-tag">7 Bölüm Kategorisi &amp; Canlı Arama</span>
  </div>
  <h1>Almanca–Türkçe HÖMA 3 Sözlük &amp; İnteraktif Ezber Kartları</h1>
  <p>Almanca matematik sorusundaki tek bir sıfatı doğru anlamak, tüm teorem koşulunu yakalamak demektir! Prof. Dr. Christof Melcher'in <strong>HM3 Skript (Kap. 1–4 ve Kap. 7–9)</strong> notlarında geçen tüm temel terimler — <span class="de-term" data-tr="Yıldız Bölge">Sterngebiet</span>, <span class="de-term" data-tr="Normal Bölge">Normalbereich</span>, <span class="de-term" data-tr="Düzgün Yakınsaklık">gleichmäßige Konvergenz</span>, <span class="de-term" data-tr="Üst Sınır Kriteri">Majorantenkriterium</span>, <span class="de-term" data-tr="Dirichlet Çekirdeği">Dirichlet-Kern</span>, <span class="de-term" data-tr="Olasılık Yoğunluğu">Wahrscheinlichkeitsdichte</span> ve <span class="de-term" data-tr="Korelasyonsuz">unkorreliert</span> dahil — sıfırdan Türkçe açıklamalarıyla burada.</p>
</div>

<div class="intuition-box">
  <strong>Çalışma İpucu:</strong> Sınav metinlerinde özellikle <span class="de-term" data-tr="Parçalı Sürekli Türevlenebilir">stückweise \(C^1\)</span>, <span class="de-term" data-tr="Basit Bağlantılı">einfach zusammenhängend</span>, <span class="de-term" data-tr="Çift Noktasız (Kendini Kesmeyen)">doppelpunktfrei</span>, <span class="de-term" data-tr="Geniş Anlamda / Has Olmayan İntegral">uneigentliches Integral</span>, <span class="de-term" data-tr="Kompakt Destek">kompakter Träger</span>, <span class="de-term" data-tr="Sıra Gözetilerek / Geri Koyarak">mit Berücksichtigung der Reihenfolge / mit Zurücklegen</span> ve <span class="de-term" data-tr="Kenar Yoğunluğu">Randdichte</span> ifadeleri doğrudan hangi teoremi kullanacağını söyler. Günde 10 dakikalık Flashcard turu bu terimleri refleks hâline getirir!
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🃏 İnteraktif 3D Flashcard Eğitmeni</div>
      <div style="font-size:13px;color:var(--text-muted)">Karta tıkla (veya Space / Enter tuşuna bas), 3D olarak çevir! Bildiklerini işaretle, zorlandıklarını tekrar et.</div>
    </div>
    <span class="slide-badge">3D FLASHCARD</span>
  </div>
  <div id="flashcard-mount"></div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">Eksiksiz HÖMA 3 Terimler &amp; Kısaltmalar Sözlüğü (140+ Terim)</div>
      <div style="font-size:13px;color:var(--text-muted)">Bölüm sekmeleriyle veya Almanca/Türkçe kelime yazarak anında filtrele (Kap. 1–4, 7–9 Tam Kapsam)</div>
    </div>
    <span class="slide-badge">140+ TERİM</span>
  </div>
  <div id="glossary-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-hm3-glossary" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 4: 20 ZIT KAVRAM & KARAR MATRİSİ (KAP. 1–4, 7–9)
============================================================================ */
window.SECTIONS['sec-hm3-compare'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">20 Kritik Karşılaştırma &amp; Karar Matrisi</span>
    <span class="hero-tag">Zıtlarıyla Öğren, Sınavda Asla Karıştırma</span>
    <span class="hero-tag">Kap. 1–4 &amp; Kap. 7–9 (S. 1–100) Tam Kapsam</span>
  </div>
  <h1>Zıt Kavramlar &amp; 20 HÖMA 3 Karar Matrisi</h1>
  <p>HÖMA 3'te puan kaybının en büyük nedeni iki yakın kavramın koşullarını birbirine karıştırmaktır (örneğin \(\operatorname{rot}\mathbf{F}=\mathbf{0}\) ile <span class="de-term" data-tr="Gradyan Alanı">Gradientenfeld</span>, <span class="de-term" data-tr="Noktasal Yakınsaklık">punktweise</span> ile <span class="de-term" data-tr="Düzgün Yakınsaklık">gleichmäßige Konvergenz</span>, <strong>Typ I</strong> ile <strong>Typ II</strong> <span class="de-term" data-tr="Normal Bölge">Normalbereich</span> veya <span class="de-term" data-tr="Korelasyonsuz">unkorreliert</span> ile <span class="de-term" data-tr="Bağımsız">unabhängig</span>). Aşağıdaki <strong>20 karar matrisi</strong> tüm sınırları tek bakışta kristal netliğine kavuşturur.</p>
</div>

<!-- MATRİS 1 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">1. <span class="de-term" data-tr="Gradyan (Sütun Vektörü)">Gradient</span> \(\nabla f\) vs <span class="de-term" data-tr="Jacobi Matrisi">Jacobimatrix</span> \(Df\)</div>
    <span class="slide-badge">Kap. 1.1 • S. 1–2</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>Gradient \(\nabla f(\mathbf{x}) = \operatorname{grad} f(\mathbf{x})\)</th>
          <th>Jacobimatrix \(Df(\mathbf{x})\)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Uygulandığı Fonksiyon</strong></td>
          <td>Skaler fonksiyon \(f : U \subset \mathbb{R}^n \to \mathbb{R}\)</td>
          <td>Genel vektör fonksiyon \(\mathbf{f} : U \subset \mathbb{R}^n \to \mathbb{R}^m\) (özel hâl \(m=1\))</td>
        </tr>
        <tr>
          <td><strong>Boyut &amp; Biçim</strong></td>
          <td><strong>\(n \times 1\) sütun vektörü:</strong> \(\begin{pmatrix} \partial_1 f \\ \vdots \\ \partial_n f \end{pmatrix}\)</td>
          <td><strong>\(m \times n\) matris:</strong> \((Df)_{ij} = \frac{\partial f_i}{\partial x_j}\); \(m=1\) iken <strong>\(1 \times n\) satır vektörü</strong>!</td>
        </tr>
        <tr>
          <td><strong>Aralarındaki Bağ</strong></td>
          <td colspan="2">Skaler \(f\) için <strong>\(\nabla f(\mathbf{x}) = (Df(\mathbf{x}))^\top\)</strong> ve yönlü/eğri türevi: \(Df(\mathbf{x})\mathbf{v} = \nabla f(\mathbf{x}) \cdot \mathbf{v}\).</td>
        </tr>
        <tr>
          <td><strong>Geometrik Anlam &amp; Tuzak</strong></td>
          <td>En dik artış yönü ve büyüklüğü; seviye yüzeyine diktir.</td>
          <td>Doğrusal yaklaşım matrisi; zincir kuralında \(D(\mathbf{f}\circ\mathbf{g}) = D\mathbf{f}(\mathbf{g}(\mathbf{x}))\,D\mathbf{g}(\mathbf{x})\) sırası değişmez!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 2 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">2. <span class="de-term" data-tr="Merkezi Alan">Zentralfeld</span> vs <span class="de-term" data-tr="Radyal Simetrik Alan">Radialsymmetrisches Feld</span></div>
    <span class="slide-badge">Kap. 1.2 • S. 3</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kriter</th>
          <th>Zentralfeld (Merkezi Alan)</th>
          <th>Radialsymmetrisches Feld (Radyal Simetrik)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tanım (Def. 1.9: merkezi alan \(\mathbf{F}(\mathbf{x}) = f(\mathbf{x})\hat{\mathbf{e}}_r\) ve radyal simetrik alan \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r\))</strong></td>
          <td>\(\mathbf{F}(\mathbf{x}) = g(\mathbf{x})\,\mathbf{x}\) (her noktada vektör orijinden geçen doğru üzerindedir)</td>
          <td>\(\mathbf{F}(\mathbf{x}) = f(r)\,\hat{\mathbf{e}}_r = \frac{f(r)}{r}\,\mathbf{x}\), burada \(r = \|\mathbf{x}\|\) ve \(\hat{\mathbf{e}}_r = \frac{\mathbf{x}}{r}\)</td>
        </tr>
        <tr>
          <td><strong>Büyüklük Bağımlılığı</strong></td>
          <td>Katsayı \(g(\mathbf{x})\) yöne/açıya bağlı olabilir (ör. \(g(x,y) = x\))</td>
          <td>Katsayı \(f(r)\) <strong>yalnızca merkeze uzaklık \(r\)'ye</strong> bağlıdır (dönme simetrisi!)</td>
        </tr>
        <tr>
          <td><strong>Potansiyel Garantisi</strong></td>
          <td><strong>GARANTİ YOK!</strong> (Ör. \(\mathbf{F}(x,y) = x\cdot(x,y)^\top = (x^2, xy)^\top \implies \operatorname{rot}\mathbf{F} = y \neq 0\))</td>
          <td><strong>DAİMA Gradientenfeld (Satz 1.10 — radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\))!</strong> Sürekli \(f\) için \(\varphi(\mathbf{x}) = \phi(r) = \int f(r)\,dr + c\) (\(\mathbb{R}^n\setminus\{\mathbf{0}\}\))</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 3 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">3. <span class="de-term" data-tr="Iraksama / Kaynak Yoğunluğu">Divergenz</span> vs <span class="de-term" data-tr="Rotasyonel / Girdap Yoğunluğu">Rotation</span> vs <span class="de-term" data-tr="Laplace Operatörü">Laplace-Operator</span></div>
    <span class="slide-badge">Kap. 1.3–1.4 • S. 4–10</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Operatör</th>
          <th>Giriş → Çıkış</th>
          <th>Formül</th>
          <th>Fiziksel Sezgi &amp; Temel Kimlik</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>\(\operatorname{div}\mathbf{E} = \nabla \cdot \mathbf{E}\)</strong></td>
          <td>Vektör → <strong>Skaler</strong></td>
          <td>\(\sum_{i=1}^n \frac{\partial E_i}{\partial x_i}\)</td>
          <td>Kaynak / batak yoğunluğu (<span class="de-term" data-tr="Kaynak Yoğunluğu">Quellendichte</span>). Kimlik: \(\operatorname{div}(\operatorname{rot}\mathbf{A}) = 0\).</td>
        </tr>
        <tr>
          <td><strong>\(\operatorname{rot}\mathbf{E} = \nabla \times \mathbf{E}\)</strong></td>
          <td>3B: Vektör → <strong>Vektör</strong><br>2B: Vektör → <strong>Skaler</strong></td>
          <td>3B: \((\partial_2 E_3 - \partial_3 E_2,\, \partial_3 E_1 - \partial_1 E_3,\, \partial_1 E_2 - \partial_2 E_1)^\top\)<br>2B: \(\partial_1 E_2 - \partial_2 E_1\)</td>
          <td>Yerel dönme / girdap (<span class="de-term" data-tr="Girdap Yoğunluğu">Wirbeldichte</span>). Kimlik: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\).</td>
        </tr>
        <tr>
          <td><strong>\(\Delta \varphi = \operatorname{div}(\nabla\varphi)\)</strong></td>
          <td>Skaler → Skaler<br>(veya bileşence Vektör → Vektör)</td>
          <td>\(\sum_{i=1}^n \frac{\partial^2 \varphi}{\partial x_i^2}\)</td>
          <td>Komşu ortalamadan sapma (eğrilik). Kimlik: \(\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\).</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 4 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">4. \(\operatorname{rot}\mathbf{F} = \mathbf{0}\) vs <span class="de-term" data-tr="Gradyan Alanı">Gradientenfeld</span> (<span class="de-term" data-tr="Gerekli Koşul">Notwendig</span> vs <span class="de-term" data-tr="Yeterli Koşul">Hinreichend</span>)</div>
    <span class="slide-badge">Kap. 1.4 &amp; 2.3 • S. 9–10, 17–20</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Yön / Durum</th>
          <th>Matematiksel İfade</th>
          <th>Geçerlilik &amp; Klausur Yorumu</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Gradientenfeld \(\Longrightarrow \operatorname{rot}\mathbf{F}=\mathbf{0}\)</strong></td>
          <td>\(\mathbf{F} = \nabla\varphi\) (\(\varphi \in C^2\)) \(\implies \partial_j F_k = \partial_k F_j\) (Schwarz Teoremi)</td>
          <td><strong>HER ZAMAN DOĞRU (Gerekli Koşul)!</strong> Eğer \(\operatorname{rot}\mathbf{F} \neq \mathbf{0}\) çıkarsa potansiyel KESİNLİKLE YOKTUR — aramayı hemen bırak!</td>
        </tr>
        <tr>
          <td><strong>\(\operatorname{rot}\mathbf{F}=\mathbf{0} \Longrightarrow\) Gradientenfeld?</strong></td>
          <td>Genel bölgede <strong>YANLIŞ!</strong> (Karşı örnek Bsp 2.12: \(\frac{(-y,x)^\top}{x^2+y^2}\) on \(\mathbb{R}^2\setminus\{\mathbf{0}\}\))</td>
          <td>Yalnızca tanım kümesi \(U\) bir <strong><span class="de-term" data-tr="Yıldız Bölge">Sterngebiet</span></strong> veya <strong><span class="de-term" data-tr="Basit Bağlantılı">einfach zusammenhängend</span></strong> ise yeterlidir (Poincaré)!</td>
        </tr>
        <tr>
          <td><strong>Eşdeğer Karakterizasyon (Kap. 2.2)</strong></td>
          <td>\(\mathbf{F} = \nabla\varphi \iff\) Yol bağımsızlığı \(\iff \oint_\gamma \mathbf{F}\cdot d\mathbf{x} = 0\) (her kapalı \(\gamma\))</td>
          <td>Delikli bölgede bile tüm kapalı çevrim integralleri sıfırsa (veya açıkça \(\varphi\) yazabiliyorsan) alan potansiyeldir!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 5 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">5. <span class="de-term" data-tr="Yıldız Bölge">Sterngebiet</span> vs <span class="de-term" data-tr="Basit Bağlantılı Bölge">Einfach zusammenhängend</span> (2B vs 3B)</div>
    <span class="slide-badge">Kap. 2.3 • S. 17–20</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>Sterngebiet (Yıldız Bölge)</th>
          <th>Einfach zusammenhängend (Basit Bağlantılı)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tanım</strong></td>
          <td>Öyle bir \(\mathbf{x}_0 \in U\) merkezi vardır ki her \(\mathbf{x} \in U\) için \([\mathbf{x}_0, \mathbf{x}]\) doğru parçası tamamen \(U\)'da kalır.</td>
          <td>Yol bağlantılıdır ve \(U\) içindeki her kapalı eğri, \(U\)'dan hiç çıkmadan sürekli biçimde tek bir noktaya büzülebilir (<span class="de-term" data-tr="Sıfır Homotop">nullhomotop</span>).</td>
        </tr>
        <tr>
          <td><strong>Kapsama İlişkisi</strong></td>
          <td colspan="2">Her konveks küme \(\implies\) <strong>Sterngebiet</strong> \(\implies\) <strong>Einfach zusammenhängend</strong> (ama tersi her zaman doğru değildir: ör. C-şekilli kıvrık şerit basit bağlantılıdır ama yıldız bölge değildir!).</td>
        </tr>
        <tr>
          <td><strong>2B Örnekler (\(\mathbb{R}^2\))</strong></td>
          <td>\(\mathbb{R}^2\), disk, yarı düzlem, yarı doğru çıkarılmış düzlem \(\mathbb{R}^2 \setminus (-\infty, 0]\times\{0\}\) ✓</td>
          <td>\(\mathbb{R}^2 \setminus \{\mathbf{0}\}\) ve halka bölge <strong>DEĞİLDİR ✗</strong> (delik kapalı döngüyü yakalar!).</td>
        </tr>
        <tr>
          <td><strong>3B Örnekler (\(\mathbb{R}^3\))</strong></td>
          <td>\(\mathbb{R}^3\), küre, konveks prizma ✓; \(\mathbb{R}^3\setminus\{\mathbf{0}\}\) yıldız bölge <strong>DEĞİLDİR ✗</strong></td>
          <td><strong>\(\mathbb{R}^3 \setminus \{\mathbf{0}\}\) BASİT BAĞLANTILIDIR ✓</strong> (ip noktanın etrafından kayar!); ama \(\mathbb{R}^3 \setminus \{z\text{-ekseni}\}\) <strong>DEĞİLDİR ✗</strong>!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 6 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">6. <span class="de-term" data-tr="Skaler Potansiyel">Skalarpotential</span> (\(\varphi\)) vs <span class="de-term" data-tr="Vektör Potansiyel">Vektorpotential</span> (\(\mathbf{A}\)) &amp; <span class="de-term" data-tr="Ayar Serbestliği">Eichfreiheit</span></div>
    <span class="slide-badge">Kap. 1.2 &amp; 1.4 • S. 2–3, 9–10</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kriter</th>
          <th>Skalarpotential \(\varphi : U \to \mathbb{R}\)</th>
          <th>Vektorpotential \(\mathbf{A} : U \subset \mathbb{R}^3 \to \mathbb{R}^3\)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tanımlayıcı Denklem</strong></td>
          <td>\(\mathbf{F} = \nabla\varphi\) (fizikte elektrostatik \(\mathbf{E} = -\nabla\varphi\))</td>
          <td>\(\mathbf{B} = \operatorname{rot}\mathbf{A}\) (manyetik akı yoğunluğu!)</td>
        </tr>
        <tr>
          <td><strong>Gerekli Koşul (Özdeşlik)</strong></td>
          <td>\(\operatorname{rot}\mathbf{F} = \mathbf{0}\) (çünkü \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\), Lemma 1.22 — her \(C^2\) gradient alanı rotasyonsuzdur: \(\operatorname{rot}(\nabla\varphi) = \mathbf{0}\))</td>
          <td>\(\operatorname{div}\mathbf{B} = 0\) (çünkü \(\operatorname{div}(\operatorname{rot}\mathbf{A}) = 0\), Lemma 1.23: \(\operatorname{div}(\operatorname{rot}\mathbf{E}) = 0\) ve \(\operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\))</td>
        </tr>
        <tr>
          <td><strong>Tekillik / Eichfreiheit</strong></td>
          <td>Bağlantılı bölgede yalnızca bir <strong>sabit</strong> farkına kadar tektir: \(\tilde{\varphi} = \varphi + c\) (\(c \in \mathbb{R}\))</td>
          <td>Herhangi bir gradyan eklenebilir: <strong>\(\mathbf{A}' = \mathbf{A} - \nabla\psi\)</strong> (\(\operatorname{rot}\mathbf{A}' = \operatorname{rot}\mathbf{A} = \mathbf{B}\))!</td>
        </tr>
        <tr>
          <td><strong>Standart Sabitleme (Eichung)</strong></td>
          <td>Başlangıç değeri seçimi: ör. \(\varphi(\mathbf{0})=0\) veya \(\lim_{r\to\infty}\varphi = 0\)</td>
          <td><strong>Coulomb-Eichung:</strong> \(\operatorname{div}\mathbf{A}' = 0\) olacak şekilde \(\Delta\psi = \operatorname{div}\mathbf{A}\) seçilir \(\implies \operatorname{rot}\mathbf{B} = -\Delta\mathbf{A}'\)!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 7 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">7. Eğri Türleri (Regulär / Geschlossen / Doppelpunktfrei) &amp; \(d\mathbf{x}\) vs \(ds\)</div>
    <span class="slide-badge">Kap. 2.1–2.2 • S. 11–16</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kavram</th>
          <th>Matematiksel Koşul</th>
          <th>Sınavdaki Rolü &amp; Dikkat Noktası</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong><span class="de-term" data-tr="Düzenli Eğri">Reguläre Kurve</span></strong></td>
          <td>\(\gamma \in C^1([a,b], \mathbb{R}^n)\) ve tüm \(t \in [a,b]\) için <strong>\(\dot{\gamma}(t) \neq \mathbf{0}\)</strong></td>
          <td>Teğet vektör her yerde tanımlıdır; hız sıfırlanmadığı için ani keskin dönüş (sivri uç) oluşmaz.</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Kapalı / Basit Eğri">Geschlossen / Doppelpunktfrei</span></strong></td>
          <td>Geschlossen: \(\gamma(a) = \gamma(b)\)<br>Doppelpunktfrei: \((a,b)\)'de birebir (kendini kesmez)</td>
          <td>Kapalı eğride başlangıç noktası kaydırılsa da integral değişmez; 2B Stokes için sınır basit kapalı (Jordan) olmalıdır!</td>
        </tr>
        <tr>
          <td><strong>Vektör İntegrali \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\)</strong></td>
          <td>\(\int_a^b \mathbf{F}(\gamma(t)) \cdot \dot{\gamma}(t)\,dt\) (iç çarpım!)</td>
          <td>Fiziksel iş; <strong>yöne duyarlıdır</strong> (\(\gamma^{-1}\) işareti eksi yapar), hız büyüklüğünden (parametrizasyondan) bağımsızdır.</td>
        </tr>
        <tr>
          <td><strong>Yay İntegrali \(\int_\gamma f\,ds\)</strong></td>
          <td>\(\int_a^b f(\gamma(t)) \, \|\dot{\gamma}(t)\|\,dt\) (norm çarpanı!)</td>
          <td>Tel kütlesi / yay uzunluğu (\(f\equiv 1 \Rightarrow L(\gamma)\)); <strong>yönden bağımsızdır</strong> (\(\int_{\gamma^{-1}} = +\int_\gamma\)).</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 8 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">8. Sonlu <span class="de-term" data-tr="Parametre İntegrali">Parameterintegral</span> vs <span class="de-term" data-tr="Has Olmayan Parametre İntegrali">Uneigentliches Parameterintegral</span></div>
    <span class="slide-badge">Kap. 3.1–3.2 • S. 21–24</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kriter</th>
          <th>Sonlu Aralık \([a, b]\) (Satz 3.1 — sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\) &amp; 3.3)</th>
          <th>Sonsuz / Tekil Aralık \([a, \infty)\) (Satz 3.5 — Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Süreklilik Şartı</strong></td>
          <td>\(f(x,t)\) sürekli ise \(F(x) = \int_a^b f(x,t)\,dt\) <strong>otomatik süreklidir</strong> (kompaktlık sayesinde düzgün süreklilik!).</td>
          <td>Yalnızca \(f\) sürekli olması <strong>YETMEZ</strong> (Bsp 3.4: \(\frac{\sin(tx)}{t}\))! \(|f(x,t)| \le g(t)\) ve \(\int_a^\infty g(t)\,dt < \infty\) (<span class="de-term" data-tr="Üst Sınır Fonksiyonu">Majorante</span>) gerekir!</td>
        </tr>
        <tr>
          <td><strong>İntegral Altında Türev</strong></td>
          <td>\(\partial_x f\) sürekli ise \(F'(x) = \int_a^b \partial_x f(x,t)\,dt\) (değişken sınırda Leibniz terimleri eklenir).</td>
          <td>\(x_0\)'ın bir \(V(x_0)\) komşuluğunda <strong>\(|\partial_x f(x,t)| \le h(t)\)</strong> sağlayan integrallenebilir \(h(t)\) (yerel Majorante!) şarttır.</td>
        </tr>
        <tr>
          <td><strong>Klasik Skript Örnekleri</strong></td>
          <td>Fubini ispatındaki \(h(\beta,\gamma)\), değişken sınırlı \(\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx\)</td>
          <td>Fourier \(\hat{f}(\xi)\), Gamma \(\Gamma(x) = \int_0^\infty t^{x-1}e^{-t}\,dt\), Laplace \(\mathcal{L}f(x)\) (\(V(x_0)=(\frac{x_0}{2},\infty)\))</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 9 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">9. <span class="de-term" data-tr="Normal Bölge">Normalbereich</span> Typ I vs Typ II (2B &amp; 3B Dilimleme)</div>
    <span class="slide-badge">Kap. 3.5 • S. 27–30</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>Normalbereich Typ I (Yatay Dilim)</th>
          <th>Normalbereich Typ II (Dikey Dilim)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tanım Kümesi (Def. 3.17 — 2B Normalbereich tanımı (Tip I: \(\alpha(y)\le x\le\beta(y)\), Tip II: \(\gamma(x)\le y\le\delta(x)\)))</strong></td>
          <td>\(D = \{(x,y) : c \le y \le d,\; \varphi_1(y) \le x \le \varphi_2(y)\}\)</td>
          <td>\(D = \{(x,y) : a \le x \le b,\; \alpha(x) \le y \le \beta(x)\}\)</td>
        </tr>
        <tr>
          <td><strong>İntegral Sırası</strong></td>
          <td>\(\displaystyle\int_c^d \left(\int_{\varphi_1(y)}^{\varphi_2(y)} f(x,y)\,dx\right)dy\) — <strong>önce \(x\), sonra \(y\)!</strong></td>
          <td>\(\displaystyle\int_a^b \left(\int_{\alpha(x)}^{\beta(x)} f(x,y)\,dy\right)dx\) — <strong>önce \(y\), sonra \(x\)!</strong></td>
        </tr>
        <tr>
          <td><strong>Ne Zaman Seçilir?</strong></td>
          <td>Bölge sol/sağ iki eğri \(x=\varphi_1(y), x=\varphi_2(y)\) arasındaysa veya \(f\) önce \(x\)'e göre kolay integralleniyorsa.</td>
          <td>Bölge alt/üst iki fonksiyon \(y=\alpha(x), y=\beta(x)\) arasındaysa veya \(e^{x^2}\) gibi \(x\)-integrali imkânsız terimler varsa!</td>
        </tr>
        <tr>
          <td><strong>3B Uzantı &amp; Regulärer Bereich</strong></td>
          <td colspan="2">Hem Typ I hem Typ II olan bölgeye <strong>regulärer Normalbereich</strong> denir. 3B'de önce 2B taban \(D\) belirlenir, sonra \(\alpha(x,y) \le z \le \beta(x,y)\) integrallenir (ör. Bsp 3.22 silindir kesişimi \(= \frac{22}{45}\)).</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 10 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">10. 2B Stokes (<span class="de-term" data-tr="Green Formülü">Greensche Formel</span>) vs 2B Gauß vs <span class="de-term" data-tr="Alan Ölçer">Planimeter</span></div>
    <span class="slide-badge">Kap. 4.1–4.2 • S. 31–34</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Teorem</th>
          <th>Temel Formül</th>
          <th>Sınır Bileşeni</th>
          <th>Kullanım Amacı</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Stokes 2B / Green (Satz 4.3 — düzlemde Stokes teoremi: \(\iint_D \operatorname{rot}\mathbf{F}\,dx\,dy = \oint_{\partial D} \mathbf{F}\cdot d\mathbf{x}\))</strong></td>
          <td>\(\displaystyle\iint_D \operatorname{rot}\mathbf{F}\,dx\,dy = \oint_{\partial D} \mathbf{F}\cdot d\mathbf{x}\)<br>(\(\partial_x Q - \partial_y P\) ve \(P\,dx + Q\,dy\))</td>
          <td><strong>Teğetsel</strong> dolaşım (<span class="de-term" data-tr="Sirkülasyon">Zirkulation</span>), \(\partial D\) pozitif yönlü (içerisi solda)</td>
          <td>Zor kapalı eğri integralini kolay alan integraline çevirmek veya \(\operatorname{rot}\mathbf{F}=0\) analiz etmek.</td>
        </tr>
        <tr>
          <td><strong>Gauß 2B (Satz 4.7 — düzlemde Gauß (diverjans) teoremi: \(\iint_D \operatorname{div}\mathbf{F}\,d\mathbf{x} = \oint_{\partial D} \mathbf{F}\cdot\mathbf{\nu}\,ds\))</strong></td>
          <td>\(\displaystyle\iint_D \operatorname{div}\mathbf{G}\,dx\,dy = \oint_{\partial D} \mathbf{G}\cdot\nu\,ds\)</td>
          <td><strong>Dış normal</strong> \(\nu\) boyunca toplam akı (<span class="de-term" data-tr="Akı">Fluss</span>)</td>
          <td>Bir bölgeden dışarı çıkan net akıyı \(\operatorname{div}\mathbf{G}\) alan integraliyle bulmak (\(\mathbf{F}=\mathbf{G}^\perp\) ikiliği!).</td>
        </tr>
        <tr>
          <td><strong>Planimeter (Kap. 4.2)</strong></td>
          <td>\(|D| = \frac{1}{2}\oint_{\partial D} (x\,dy - y\,dx) = \oint_{\partial D} x\,dy = -\oint_{\partial D} y\,dx\)</td>
          <td>\(\operatorname{rot}\mathbf{F} \equiv 1\) (veya \(\mathbf{F}=(-y,x)^\top \Rightarrow \operatorname{rot}=2\))</td>
          <td>Sadece sınır parametrizasyonunu bilerek karmaşık bölgenin (ör. elips \(\pi ab\)) alanını bulmak!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 11 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">11. <span class="de-term" data-tr="Noktasal">Punktweise</span> vs <span class="de-term" data-tr="Düzgün">Gleichmäßige</span> vs <span class="de-term" data-tr="Karesel Ortalama">\(L^2\)-Konvergenz</span></div>
    <span class="slide-badge">Kap. 7.1, 7.4, 7.5 • S. 53–60</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Yakınsaklık Türü</th>
          <th>Matematiksel Tanım</th>
          <th>Geometrik Anlam</th>
          <th>Güç Sıralaması (Sonlu \([a,b]\))</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Gleichmäßig (Düzgün)</strong></td>
          <td>\(\|f_n - f\|_{\sup} = \sup_{x\in I}|f_n(x)-f(x)| \to 0\)</td>
          <td>Tüm grafik aynı anda \(f \pm \varepsilon\) şeridinin içine girer!</td>
          <td><strong>EN GÜÇLÜ:</strong> Hem noktasal hem de \(L^2\) yakınsamayı gerektirir!</td>
        </tr>
        <tr>
          <td><strong>Punktweise (Noktasal)</strong></td>
          <td>Her sabit \(x \in I\) için \(\lim_{n\to\infty} f_n(x) = f(x)\) (\(N = N(\varepsilon, x)\))</td>
          <td>Her nokta kendi hızında yaklaşır (komşular geride kalabilir).</td>
          <td>Düzgün yakınsamayı ve sürekliliği <strong>GARANTİLEMEZ</strong> (\(x^n\)).</td>
        </tr>
        <tr>
          <td><strong>\(L^2\)-Konvergenz (Ortalama)</strong></td>
          <td>\(\|f_n - f\|_2 = \sqrt{\frac{1}{b-a}\int_a^b |f_n(x)-f(x)|^2\,dx} \to 0\)</td>
          <td>Hata karesinin toplam alanı/enerjisi sıfıra gider.</td>
          <td>İntegral değişimini korur (Lemma 7.16 — \(L^2\)-yakınsaklıkta integral değişimi: \(\|f_n - f\|_2 \to 0 \implies \int_a^b f_n\,dx \to \int_a^b f\,dx\)), ama tekil noktalarda sıçrama (Gibbs!) kalabilir.</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 12 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">12. Limit Yer Değiştirme (<span class="de-term" data-tr="Değişebilirlik">Vertauschbarkeit</span>): Stetigkeit vs Integral vs Ableitung</div>
    <span class="slide-badge">Kap. 7.2 • S. 54–55</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>İşlem</th>
          <th>Gerekli Şartlar (Skript Teoremi)</th>
          <th>Sonuç</th>
          <th>Şart Eksikse Klasik Karşı Örnek</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Stetigkeit (Süreklilik)</strong><br><em>Satz 7.4</em> (limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir)</td>
          <td>Her \(f_n\) sürekli VE <strong>\(f_n \to f\) düzgün</strong></td>
          <td>Limit \(f\) de süreklidir!</td>
          <td>\(f_n(x) = x^n\) on \([0,1]\): sadece noktasal \(\implies\) limit \(x=1\)'de süreksiz!</td>
        </tr>
        <tr>
          <td><strong>Integral</strong><br><em>Satz 7.6</em> (limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\))</td>
          <td>Her \(f_n \in C^0([a,b])\) VE <strong>\(f_n \to f\) düzgün</strong></td>
          <td>\(\lim_{n\to\infty}\int_a^b f_n = \int_a^b f\)</td>
          <td>Daralan yüksek tepe (ör. \(n x e^{-nx^2}\) veya üçgen tepe yüksekliği \(n\)): noktasal \(\to 0\) ama integral \(\not\to 0\)!</td>
        </tr>
        <tr>
          <td><strong>Ableitung (Türev)</strong><br><em>Satz 7.8</em> (limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\))</td>
          <td>Her \(f_n \in C^1([a,b])\), bir \(x_0\)'da \(f_n(x_0)\) yakınsak VE <strong>\(f_n' \to g\) DÜZGÜN!</strong></td>
          <td>\(f_n \to f\) düzgün, \(f \in C^1\) ve <strong>\(f' = g = \lim f_n'\)</strong></td>
          <td>\(f_n(x) = \frac{\sin(nx)}{n}\): \(f_n \to 0\) düzgün, ama \(f_n'(x)=\cos(nx)\) yakınsamaz bile!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 13 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">13. <span class="de-term" data-tr="Kuvvet Serisi">Potenzreihe</span> vs <span class="de-term" data-tr="Fourier Serisi">Fourierreihe</span></div>
    <span class="slide-badge">Kap. 7.3 &amp; 8.1 • S. 56–57, 61–64</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>Potenzreihe \(\sum_{k=0}^\infty a_k (z - z_0)^k\)</th>
          <th>Fourierreihe \(\sum_{k=-\infty}^\infty c_k e^{ikx}\)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Temel Fonksiyonlar</strong></td>
          <td>Polinom tabanı \((z-z_0)^k\) (yerel yaklaşım)</td>
          <td>Periyodik dalgalar \(e^{ikx}\) veya \(\cos(kx), \sin(kx)\) (global, \(2\pi\)-periyodik ONS!)</td>
        </tr>
        <tr>
          <td><strong>Yakınsama Bölgesi</strong></td>
          <td>Yakınsama diski \(|z - z_0| < R\) (Cauchy-Hadamard)</td>
          <td>Tüm \(\mathbb{R}\) üzerinde periyodik; düzgünlük fonksiyonun süreklilik &amp; sıçramasına bağlı</td>
        </tr>
        <tr>
          <td><strong>Türevlenebilirlik &amp; Sıçramalar</strong></td>
          <td>Disk içinde daima <strong>\(C^\infty\) (sonsuz türevli)</strong> — sıçramalı fonksiyonu temsil edemez!</td>
          <td>Sıçramalı/köşeli parçalı \(C^1\) fonksiyonları (kare dalga, testere dişi) bile mükemmel temsil eder!</td>
        </tr>
        <tr>
          <td><strong>Terim Terim Türev</strong></td>
          <td>\(|z - z_0| < R\) içinde daima serbest (yarıçap \(R\) değişmez).</td>
          <td>Ancak \(\sum |k|\,|c_k| < \infty\) (genelde \(f\) sürekli + \(f(0)=f(2\pi)\)) ise geçerlidir (Satz 8.26)!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 14 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">14. Kompleks \(c_k\) vs Reel \(a_k, b_k\) &amp; \(\frac{a_0}{2}\) Konvansiyonu</div>
    <span class="slide-badge">Kap. 8.1 • S. 61–63</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Gösterim</th>
          <th>Seri Formu (\(T_N f(x)\))</th>
          <th>Katsayı İntegralleri</th>
          <th>Dönüşüm Bağları (Reel \(f\) İçin)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Kompleks (Def. 8.2: karmaşık Fourier katsayıları \(c_k = \frac{1}{2\pi}\int_0^{2\pi} f(x)e^{-ikx}\,dx\) ve polinomu \(T_N f(x) = \sum_{|k|\le N} c_k e^{ikx}\))</strong></td>
          <td>\(\displaystyle\sum_{k=-N}^{N} c_k e^{ikx}\)</td>
          <td>\(c_k = \langle f, \hat{e}_k \rangle = \frac{1}{2\pi}\int_0^{2\pi} f(x)e^{-ikx}\,dx\)</td>
          <td>\(c_0 = \frac{a_0}{2}\), \(c_k = \frac{1}{2}(a_k - ib_k)\), \(c_{-k} = \overline{c_k} = \frac{1}{2}(a_k + ib_k)\)</td>
        </tr>
        <tr>
          <td><strong>Reel (Lemma 8.4 — gerçel–karmaşık Fourier dönüşümü: \(c_0 = \frac{a_0}{2}\), \(c_k = \frac{1}{2}(a_k - ib_k)\), \(c_{-k} = \frac{1}{2}(a_k + ib_k)\) (\(a_k = c_k+c_{-k}\), \(b_k = i(c_k-c_{-k})\)))</strong></td>
          <td>\(\displaystyle\frac{a_0}{2} + \sum_{k=1}^{N}\big(a_k\cos(kx) + b_k\sin(kx)\big)\)</td>
          <td>\(a_k = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(kx)\,dx\)<br>\(b_k = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(kx)\,dx\)</td>
          <td>\(a_0 = 2c_0\), \(a_k = 2\operatorname{Re}(c_k)\), <strong>\(b_k = -2\operatorname{Im}(c_k)\)</strong>!</td>
        </tr>
        <tr>
          <td><strong>Parseval Özdeşliği</strong></td>
          <td colspan="3">Kompleks: \(\frac{1}{2\pi}\int_{-\pi}^\pi |f(x)|^2\,dx = \sum_{k=-\infty}^\infty |c_k|^2\) &nbsp;\(\Longleftrightarrow\)&nbsp; Reel: \(\frac{1}{\pi}\int_{-\pi}^\pi |f(x)|^2\,dx = \frac{a_0^2}{2} + \sum_{k=1}^\infty (a_k^2 + b_k^2)\)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 15 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">15. <span class="de-term" data-tr="Çift Fonksiyon">Gerade</span> vs <span class="de-term" data-tr="Tek Fonksiyon">Ungerade</span> vs Genel Fourier Simetrisi (Lemma 8.6)</div>
    <span class="slide-badge">Kap. 8.1 • S. 62–63</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Simetri Sınıfı</th>
          <th>Tanım (\([-\pi,\pi]\))</th>
          <th>Sıfırlanan Katsayı</th>
          <th>Kalan Katsayı (Yarım Aralık Kısayolu)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Gerade (Çift)</strong><br><em>Ör. \(|x|, x^2, \cos x\)</em></td>
          <td>\(f(-x) = +f(x)\)</td>
          <td><strong>Tüm \(b_k = 0\)</strong> (kosinüs serisi); \(c_k = c_{-k} \in \mathbb{R}\)</td>
          <td>\(a_k = \frac{2}{\pi}\int_0^\pi f(x)\cos(kx)\,dx\) (\(k \ge 0\))</td>
        </tr>
        <tr>
          <td><strong>Ungerade (Tek)</strong><br><em>Ör. \(x, \operatorname{sgn}(x), \text{Sägezahn}\)</em></td>
          <td>\(f(-x) = -f(x)\)</td>
          <td><strong>Tüm \(a_k = 0\)</strong> (\(a_0=0\) dahil! sinüs serisi); \(c_{-k} = -c_k \in i\mathbb{R}\)</td>
          <td>\(b_k = \frac{2}{\pi}\int_0^\pi f(x)\sin(kx)\,dx\) (\(k \ge 1\))</td>
        </tr>
        <tr>
          <td><strong>Allgemein (Genel)</strong><br><em>Ör. \(e^x\) on \([-\pi,\pi]\)</em></td>
          <td>Ne çift ne tek</td>
          <td>Hiçbiri otomatik sıfırlanmaz</td>
          <td>Tüm \([-\pi,\pi]\) veya \([0,2\pi]\) üzerinde \(c_k\) (veya \(a_k, b_k\)) hesaplanır; kompleks \(c_k\) çoğu kez daha hızlıdır!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 16 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">16. Punktweise vs Gleichmäßige Fourier-Konvergenz &amp; <span class="de-term" data-tr="Dirichlet Çekirdeği">Dirichlet-Kern</span> \(D_N\)</div>
    <span class="slide-badge">Kap. 8.5 • S. 72–75</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Teorem / Kavram</th>
          <th>Koşul (\(2\pi\)-periyodik \(f\))</th>
          <th>Yakınsama Sonucu</th>
          <th>Kritik Uyarı</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Dirichlet-Kern \(D_N(x)\)</strong><br><em>Lemma 8.19</em> (Dirichlet çekirdeği \(D_N(x) = \sum_{|k|\le N} e^{ikx}\): çift, \(\frac{1}{2\pi}\int_0^{2\pi} D_N = 1\) ve \(T_N f(x) = \frac{1}{2\pi}\int_0^{2\pi} f(x-y)D_N(y)\,dy\))</td>
          <td>\(D_N(x) = \sum_{|k|\le N} e^{ikx} = \frac{\sin((N+\frac{1}{2})x)}{\sin(x/2)}\)</td>
          <td>\((T_N f)(x) = (D_N * f)(x)\); \(\frac{1}{2\pi}\int_{-\pi}^\pi D_N = 1\)</td>
          <td>\(\int_{-\pi}^\pi |D_N(x)|\,dx \to \infty\)! Bu yüzden sadece sürekli olmak noktasal yakınsamayı garantilemez (Du Bois-Reymond)!</td>
        </tr>
        <tr>
          <td><strong>Punktweise (Satz 8.21 — noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\))</strong></td>
          <td>\(f\) <strong>stückweise \(C^1\)</strong> (parçalı sürekli türevlenebilir)</td>
          <td>Her \(x\)'te \(\lim_{N\to\infty}(T_N f)(x) = \frac{1}{2}\big(f(x^+)+f(x^-)\big)\)</td>
          <td>Süreklilik noktalarında tam \(f(x)\), sıçrama noktalarında sol+sağ orta değer!</td>
        </tr>
        <tr>
          <td><strong>Gleichmäßig (Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar)</strong></td>
          <td>\(f\) <strong>sürekli (\(C^0(\mathbb{R})\)) VE stückweise \(C^1\)</strong></td>
          <td>\(T_N f \to f\) tüm \(\mathbb{R}\)'de <strong>düzgün yakınsar!</strong></td>
          <td>Uç nokta sürekliliği <strong>\(f(0)=f(2\pi)\)</strong> (veya \(f(-\pi)=f(\pi)\)) şart! Sağlanmazsa sıçrama ve Gibbs doğar!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 17 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">17. Die 4 <span class="de-term" data-tr="Kavanoz / Çekiliş Modelleri">Urnenmodelle</span> (\(n\) Nesneden \(k\) Çekim)</div>
    <span class="slide-badge">Kap. 9.1 • S. 82–83</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Model</th>
          <th>Sıra Önemli mi? (<span class="de-term" data-tr="Sıra">Reihenfolge</span>)</th>
          <th>Geri Koyma? (<span class="de-term" data-tr="Geri Koyma">Zurücklegen</span>)</th>
          <th>Formül \(|\Omega|\)</th>
          <th>Klasik Sınav Örneği</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Fall (i)</strong></td>
          <td><strong>Evet</strong> (mit)</td>
          <td><strong>Evet</strong> (mit)</td>
          <td>\(n^k\)</td>
          <td>4 haneli PIN kodu (\(10^4\)), \(k\) kez zar atışı (\(6^k\))</td>
        </tr>
        <tr>
          <td><strong>Fall (ii)</strong></td>
          <td><strong>Evet</strong> (mit)</td>
          <td><strong>Hayır</strong> (ohne)</td>
          <td>\(\dfrac{n!}{(n-k)!} = n(n-1)\cdots(n-k+1)\)</td>
          <td>Doğum günü problemi (pay), ilk 3 madalya sıralaması</td>
        </tr>
        <tr>
          <td><strong>Fall (iii)</strong></td>
          <td><strong>Hayır</strong> (ohne)</td>
          <td><strong>Hayır</strong> (ohne)</td>
          <td>\(\displaystyle\binom{n}{k} = \frac{n!}{k!(n-k)!}\)</td>
          <td>Zahlenlotto 6 aus 49 (\(\binom{49}{6}\)), komite seçimi</td>
        </tr>
        <tr>
          <td><strong>Fall (iv)</strong></td>
          <td><strong>Hayır</strong> (ohne)</td>
          <td><strong>Evet</strong> (mit)</td>
          <td>\(\displaystyle\binom{n + k - 1}{k}\)</td>
          <td>\(n\) değişkenli fonksiyonda \(k\). mertebe kısmi türev sayısı (Bsp 9.7), özdeş bilyeleri kutulara dağıtma</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 18 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">18. Bedingte Wahrscheinlichkeit vs Unabhängigkeit vs Totale Wahrscheinlichkeit vs Bayes</div>
    <span class="slide-badge">Kap. 9.2 • S. 85–88</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kavram</th>
          <th>Formül</th>
          <th>Ne Zaman Kullanılır?</th>
          <th>Kritik Şart / Tuzak</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong><span class="de-term" data-tr="Koşullu Olasılık">Bedingte Wahrscheinlichkeit</span></strong></td>
          <td>\(\mathbb{P}(A \mid B) = \dfrac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)}\)</td>
          <td>\(B\) gerçekleştiği bilindiğinde \(A\)'nın yeni olasılığı</td>
          <td>\(\mathbb{P}(B) > 0\) şarttır; \(\mathbb{P}(A\mid B) \neq \mathbb{P}(B\mid A)\)!</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Stokastik Bağımsızlık">Unabhängigkeit</span></strong></td>
          <td>\(\mathbb{P}(A \cap B) = \mathbb{P}(A)\cdot\mathbb{P}(B)\)</td>
          <td>\(B\)'nin bilgisi \(A\)'nın olasılığını değiştirmiyorsa</td>
          <td>Ayrık olaylar (\(A\cap B=\emptyset\)) pozitif olasılıklıysa ASLA bağımsız değildir!</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Toplam Olasılık Yasası">Totale Wahrscheinlichkeit</span></strong></td>
          <td>\(\mathbb{P}(A) = \displaystyle\sum_j \mathbb{P}(A \mid B_j)\,\mathbb{P}(B_j)\)</td>
          <td>Sonuç \(A\)'ya birden fazla ayrık senaryo \(B_j\)'den ulaşılıyorsa</td>
          <td>\(B_j\)'ler ayrık ve \(\bigcup_j B_j = \Omega\) (tam bölünme) olmalı!</td>
        </tr>
        <tr>
          <td><strong><span class="de-term" data-tr="Bayes Formülü">Formel von Bayes</span></strong></td>
          <td>\(\mathbb{P}(B_k \mid A) = \dfrac{\mathbb{P}(A \mid B_k)\,\mathbb{P}(B_k)}{\sum_j \mathbb{P}(A \mid B_j)\,\mathbb{P}(B_j)}\)</td>
          <td>Sonuç \(A\) gözlendiğinde <strong>neden \(B_k\)'ye geri dönme</strong> (ters koşullama)</td>
          <td>Paydadaki toplam olasılık terimlerinden tekini bile atlama!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 19 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">19. <span class="de-term" data-tr="Ayrık">Diskrete</span> vs <span class="de-term" data-tr="Mutlak Sürekli">Absolut-stetige</span> <span class="de-term" data-tr="Rastgele Değişkenler">Zufallsvariablen</span></div>
    <span class="slide-badge">Kap. 9.3–9.4 • S. 88–95</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Özellik</th>
          <th>Diskrete ZV (Ayrık)</th>
          <th>Absolut-stetige ZV (Mutlak Sürekli)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Temel Fonksiyon</strong></td>
          <td>Wahrscheinlichkeitsfunktion \(p_X(x_k) = \mathbb{P}(X=x_k) \in [0,1]\), \(\sum_k p_X(x_k) = 1\)</td>
          <td>Dichte \(f_X(x) \ge 0\) (olasılık DEĞİL, \(f_X(x) > 1\) olabilir!), \(\int_{-\infty}^\infty f_X(x)\,dx = 1\)</td>
        </tr>
        <tr>
          <td><strong>Tek Nokta &amp; Aralık</strong></td>
          <td>\(\mathbb{P}(X = x_k) > 0\) olabilir; \(<\) ile \(\le\) fark eder!</td>
          <td><strong>\(\mathbb{P}(X = x) = 0\)</strong> her \(x\) için; \(\mathbb{P}(a \le X \le b) = \int_a^b f_X(t)\,dt = F_X(b) - F_X(a)\)</td>
        </tr>
        <tr>
          <td><strong>Verteilungsfunktion \(F_X\)</strong></td>
          <td>Sağdan sürekli <strong>basamak fonksiyonu</strong> (Treppenfunktion)</td>
          <td>Sürekli fonksiyon; \(f_X\)'in sürekli olduğu her yerde \(F_X'(x) = f_X(x)\)</td>
        </tr>
        <tr>
          <td><strong>\(\mathbb{E}(X)\) &amp; \(\mathbb{E}(g(X))\)</strong></td>
          <td>\(\sum_k x_k\,p_X(x_k)\) ve \(\sum_k g(x_k)\,p_X(x_k)\)</td>
          <td>\(\int_{-\infty}^\infty x\,f_X(x)\,dx\) ve \(\int_{-\infty}^\infty g(x)\,f_X(x)\,dx\)</td>
        </tr>
        <tr>
          <td><strong>Skript Örnekleri</strong></td>
          <td>Binomial \(B(n,p)\), Poisson \(\mathcal{P}_\lambda\), Hypergeometrisch</td>
          <td>Gleichverteilung \(\mathcal{U}([a,b])\), Normalverteilung \(\mathcal{N}(\mu, \sigma^2)\)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- MATRİS 20 -->
<div class="card">
  <div class="card-header">
    <div class="card-title">20. <span class="de-term" data-tr="Korelasyonsuz">Unkorreliert</span> (\(\operatorname{Cov}=0\)) vs <span class="de-term" data-tr="Stokastik Bağımsız">Stochastisch Unabhängig</span></div>
    <span class="slide-badge">Kap. 9.5 • S. 96–100</span>
  </div>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Kriter</th>
          <th>Unkorreliert (\(\operatorname{Cov}(X,Y) = 0\))</th>
          <th>Stochastisch Unabhängig (Bağımsız)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tanım</strong></td>
          <td>\(\operatorname{Cov}(X,Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y) = 0\), yani \(\mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)\)</td>
          <td>Tüm \(x,y\in\mathbb{R}\) için \(F_{X,Y}(x,y) = F_X(x)F_Y(y)\) (ayrıkta \(p_{X,Y}=p_X p_Y\), süreklide \(f_{X,Y}=f_X f_Y\))</td>
        </tr>
        <tr>
          <td><strong>Gerektirme Yönü</strong></td>
          <td colspan="2"><strong>Unabhängig \(\Longrightarrow\) Unkorreliert</strong> (HER ZAMAN DOĞRU, Lemma 9.41: bağımsızlık \(\implies\) korelasyonsuzluk (\(\operatorname{Cov}(X,Y)=0\)), ancak tersi genel olarak geçerli değildir)!<br><strong>Unkorreliert \(\not\Longrightarrow\) Unabhängig</strong> (GENELDE YANLIŞ! Yalnızca ortak 2B Normal dağılımda \(\rho=0 \iff\) bağımsız, Bsp 9.48!).</td>
        </tr>
        <tr>
          <td><strong>Toplam Varyans</strong></td>
          <td>\(\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)\) zaten geçerlidir!</td>
          <td>Hem \(\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)\) hem de tüm \(\mathbb{E}(g(X)h(Y))=\mathbb{E}(g(X))\mathbb{E}(h(Y))\) geçerlidir.</td>
        </tr>
        <tr>
          <td><strong>Klasik Karşı Örnekler</strong></td>
          <td colspan="2">• <strong>Bsp 9.42:</strong> \(\Omega=\{1,2,3\}\) eşit olasılıklı, \(X=(1,0,-1)\), \(Y=(0,1,0)\) \(\implies XY\equiv 0, \mathbb{E}(X)=0 \implies \operatorname{Cov}=0\), ama \(X=0 \iff Y=1\) (tam bağımlı!).<br>• <strong>Sürekli:</strong> \(X\) simetrik (\(\mathbb{E}(X)=\mathbb{E}(X^3)=0\)) ve \(Y = X^2 \implies \operatorname{Cov}(X,Y)=0\), ama \(Y\) doğrudan \(X\)'in fonksiyonu!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-hm3-compare" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
