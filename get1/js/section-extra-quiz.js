window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   EKSTRA MATEMATİK LSK PEKİŞTİRME SORULARI (ÇÖZÜMLÜ + CASIO)
============================================================================ */
window.SECTIONS['sec-extra-math'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🎯 Pekiştirme • RWTH LSK Tarzı</span>
    <span class="hero-tag">📐 Komplexe Zahlen + Lineare Algebra</span>
    <span class="hero-tag">🧮 Elle Çözüm + Casio Doğrulama</span>
  </div>
  <h1>Ekstra Matematik LSK Pekiştirme Soruları (Sıfır Atlamalı Çözümler)</h1>
  <p>Slaytlardaki konuları sınav formatında pekiştirmek için seçilmiş <strong>8 yüksek verimli RWTH LSK tarzı soru</strong>! Önce kendi kendine kalem-kağıt ve Casio ile çözmeye çalış, sonra <em>Çözümü Göster</em>'e tıkla!</p>
</div>

<div class="card">
  <div class="card-header">
    <div><div class="card-title">🔵 Komplexe Zahlen — Pekiştirme Soruları (1–4)</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <span class="slide-badge">4 Sınav Sorusu</span>
      <button class="done-toggle" data-done="sec-extra-math">☐ Tamamlandı</button>
    </div>
  </div>

  <p><strong>Soru M1 (2. ve 3. Bölge Dönüşüm Tuzağı):</strong> \(\underline{z}_1 = -\sqrt{3} + j\) ve \(\underline{z}_2 = -2 - 2j\) sayılarını Polar forma (\(re^{j\alpha}\)) çevir, ardından \(\underline{z}_3 = \dfrac{\underline{z}_1}{\underline{z}_2}\) bölümünü hem Polar hem Kartezyen formda bul.</p>
  <details class="solution">
    <summary>Adım Adım Çözümü Göster (M1)</summary>
    <div class="sol-body">
      <ol>
        <li><strong>\(\underline{z}_1 = -\sqrt{3} + j\):</strong> \(x_1 = -\sqrt{3} < 0,\; y_1 = +1 > 0 \Rightarrow\) <strong>2. Bölge (Q2: \(+180^\circ\) ekle!)</strong><br>
          \(r_1 = \sqrt{(-\sqrt{3})^2 + 1^2} = \sqrt{3+1} = 2\).<br>
          \(\alpha_1 = \tan^{-1}\!\left(\frac{1}{-\sqrt{3}}\right) + 180^\circ = -30^\circ + 180^\circ = \mathbf{+150^\circ} \implies \underline{z}_1 = 2e^{j150^\circ}\).</li>
        <li><strong>\(\underline{z}_2 = -2 - 2j\):</strong> \(x_2 = -2 < 0,\; y_2 = -2 < 0 \Rightarrow\) <strong>3. Bölge (Q3: \(-180^\circ\) çıkar!)</strong><br>
          \(r_2 = \sqrt{(-2)^2+(-2)^2} = \sqrt{8} = 2\sqrt{2}\).<br>
          \(\alpha_2 = \tan^{-1}\!\left(\frac{-2}{-2}\right) - 180^\circ = 45^\circ - 180^\circ = \mathbf{-135^\circ} \implies \underline{z}_2 = 2\sqrt{2}\,e^{-j135^\circ}\).</li>
        <li><strong>Polar Bölüm:</strong>
          \[ \underline{z}_3 = \frac{2e^{j150^\circ}}{2\sqrt{2}\,e^{-j135^\circ}} = \frac{1}{\sqrt{2}}\,e^{j(150^\circ - (-135^\circ))} = \frac{\sqrt{2}}{2}\,e^{j285^\circ} \equiv \mathbf{\frac{\sqrt{2}}{2}\,e^{-j75^\circ}} \quad (285^\circ - 360^\circ = -75^\circ!) \]
        </li>
        <li><strong>Kartezyen Bölüm (Paydanın eşleniği \(-2+2j\) ile genişlet!):</strong>
          \[ \underline{z}_3 = \frac{(-\sqrt{3}+j)(-2+2j)}{(-2-2j)(-2+2j)} = \frac{2\sqrt{3} - 2\sqrt{3}j - 2j + 2j^2}{4 + 4} = \frac{(2\sqrt{3}-2) + j(-2\sqrt{3}-2)}{8} = \mathbf{\frac{\sqrt{3}-1}{4} - j\frac{\sqrt{3}+1}{4}} \approx 0{,}183 - j0{,}683 \]
        </li>
        <li><strong>Casio Doğrulama:</strong> <code>MODE 2</code> → <code>(-√3+i)/(-2-2i) =</code> → <code>0.183-0.683i</code>, ardından <code>SHIFT 2 3 ▶r∠θ =</code> → <code>0.707∠-75°</code> ✓!</li>
      </ol>
    </div>
  </details>

  <p><strong>Soru M2 (Alternatif Akım Empedans Paralel Bağlantısı — Gerçek ET1/ET2 Uygulaması):</strong> \(\underline{Z}_1 = 3 + j4\,\Omega\) ve \(\underline{Z}_2 = 6 - j8\,\Omega\) empedansları paralel bağlanıyor. Eşdeğer empedansı \(\underline{Z}_{\text{ges}} = \dfrac{\underline{Z}_1\cdot\underline{Z}_2}{\underline{Z}_1+\underline{Z}_2}\) hem Kartezyen hem Polar formda bul!</p>
  <details class="solution">
    <summary>Adım Adım Çözümü Göster (M2)</summary>
    <div class="sol-body">
      <ol>
        <li><strong>Pay (\(\underline{Z}_1\cdot\underline{Z}_2\)):</strong> \((3+4j)(6-8j) = 18 - 24j + 24j - 32j^2 = 18 + 32 = \mathbf{50}\) (Sanal kısım tam sıfırlandı!).</li>
        <li><strong>Payda (\(\underline{Z}_1+\underline{Z}_2\)):</strong> \((3+6) + j(4-8) = \mathbf{9 - 4j}\).</li>
        <li><strong>Bölme (Eşlenik \(9+4j\) ile genişlet):</strong>
          \[ \underline{Z}_{\text{ges}} = \frac{50}{9-4j} = \frac{50(9+4j)}{9^2 + (-4)^2} = \frac{450 + 200j}{81+16} = \mathbf{\frac{450}{97} + j\frac{200}{97}\,\Omega \approx 4{,}639 + j2{,}062\,\Omega} \]
        </li>
        <li><strong>Polar Form:</strong> \(r = \frac{50}{\sqrt{97}} \approx 5{,}077\,\Omega\), \(\alpha = \tan^{-1}(200/450) = \tan^{-1}(4/9) \approx +23{,}96^\circ \implies \underline{Z}_{\text{ges}} \approx \mathbf{5{,}077\,e^{j23{,}96^\circ}\,\Omega}\).</li>
      </ol>
    </div>
  </details>

  <p><strong>Soru M3 (Euler & Kompleks Üs):</strong> \(\underline{z} = (1 - j)^6\) ifadesini Polar form yardımıyla 3 satırda hesapla!</p>
  <details class="solution">
    <summary>Adım Adım Çözümü Göster (M3)</summary>
    <div class="sol-body">
      <ol>
        <li>\(1-j\) (4. Bölge: \(x=1>0, y=-1<0\)): \(r = \sqrt{1^2+(-1)^2}=\sqrt{2}\), \(\alpha = -45^\circ \implies 1-j = \sqrt{2}\,e^{-j45^\circ}\).</li>
        <li>6. Kuvvet: \((1-j)^6 = (\sqrt{2})^6 \cdot e^{j(6\cdot(-45^\circ))} = 2^3 \cdot e^{-j270^\circ} = 8\cdot e^{+j90^\circ}\).</li>
        <li>Folie 12'den \(e^{j90^\circ} = j \implies \mathbf{(1-j)^6 = 8j}\)! (Kartezyen 6 kez çarpmak 5 dk sürerdi, Polar ile 15 saniye!)</li>
      </ol>
    </div>
  </details>

  <p><strong>Soru M4 (Eşlenik Özdeşlikleri — Folie 15–16):</strong> \(\underline{z} = 4 - 5j\) için \(\underline{z}+\underline{z}^*\), \(\underline{z}-\underline{z}^*\) ve \(\underline{z}\cdot\underline{z}^*\) değerlerini hesapla.</p>
  <details class="solution">
    <summary>Adım Adım Çözümü Göster (M4)</summary>
    <div class="sol-body">
      \(\underline{z}^* = 4 + 5j\):<br>
      • \(\underline{z}+\underline{z}^* = 2\operatorname{Re}\{\underline{z}\} = 2(4) = \mathbf{8}\)<br>
      • \(\underline{z}-\underline{z}^* = j2\operatorname{Im}\{\underline{z}\} = j2(-5) = \mathbf{-10j}\)<br>
      • \(\underline{z}\cdot\underline{z}^* = |\underline{z}|^2 = 4^2 + (-5)^2 = 16 + 25 = \mathbf{41}\)
    </div>
  </details>
</div>

<div class="card">
  <div class="card-header">
    <div><div class="card-title">🟢 Lineare Algebra — Pekiştirme Soruları (5–8)</div></div>
    <span class="slide-badge">4 Sınav Sorusu</span>
  </div>

  <p><strong>Soru L1 (Diklik Şartı & Birim Vektör):</strong> \(\vec{a} = \begin{pmatrix}2\\k\\-1\end{pmatrix}\) ve \(\vec{b} = \begin{pmatrix}3\\-2\\4\end{pmatrix}\) vektörlerinin birbirine <strong>dik (ortogonal)</strong> olması için \(k\) ne olmalıdır? Bu \(k\) için \(\vec{a}\)'nın birim vektörünü \(\vec{e}_a\) bul.</p>
  <details class="solution">
    <summary>Adım Adım Çözümü Göster (L1)</summary>
    <div class="sol-body">
      <ol>
        <li>Ortogonallik şartı: \(\vec{a}\cdot\vec{b} = 0\).</li>
        <li>\(2(3) + k(-2) + (-1)(4) = 0 \implies 6 - 2k - 4 = 0 \implies 2 - 2k = 0 \implies \mathbf{k = 1}\).</li>
        <li>\(\vec{a} = (2,1,-1)^T \implies |\vec{a}| = \sqrt{2^2+1^2+(-1)^2} = \sqrt{6} \implies \mathbf{\vec{e}_a = \dfrac{1}{\sqrt{6}}\begin{pmatrix}2\\1\\-1\end{pmatrix}}\).</li>
      </ol>
    </div>
  </details>

  <p><strong>Soru L2 (2×2 Tersle Devre Denklem Sistemi):</strong> \(3I_1 - 2I_2 = 11\), \(I_1 + 4I_2 = -1\) sistemini \(A^{-1}\) bularak çöz ve Probe yap.</p>
  <details class="solution">
    <summary>Adım Adım Çözümü Göster (L2)</summary>
    <div class="sol-body">
      <ol>
        <li>\(A = \begin{pmatrix}3&-2\\1&4\end{pmatrix},\; \vec{b}=\begin{pmatrix}11\\-1\end{pmatrix}\).</li>
        <li>\(\det(A) = 3(4) - (-2)(1) = 12 + 2 = 14 \neq 0\).</li>
        <li>\(A^{-1} = \dfrac{1}{14}\begin{pmatrix}4&2\\-1&3\end{pmatrix}\).</li>
        <li>\(\vec{I} = \dfrac{1}{14}\begin{pmatrix}4&2\\-1&3\end{pmatrix}\begin{pmatrix}11\\-1\end{pmatrix} = \dfrac{1}{14}\begin{pmatrix}44-2\\-11-3\end{pmatrix} = \dfrac{1}{14}\begin{pmatrix}42\\-14\end{pmatrix} = \mathbf{\begin{pmatrix}3\\-1\end{pmatrix}}\) (\(I_1=3\,\text{A},\; I_2=-1\,\text{A}\))!</li>
        <li>Probe: \(3(3)-2(-1)=11\) ✓; \(3+4(-1)=-1\) ✓!</li>
      </ol>
    </div>
  </details>

  <p><strong>Soru L3 (4×4 Laplace Determinantı — Sıfırlı Sütun Seçimi!):</strong>
    \(\det(A) = \det\begin{pmatrix}2&0&1&3\\0&4&0&0\\1&5&2&0\\3&-1&0&1\end{pmatrix}\) determinantını en kısa yoldan hesapla!</p>
  <details class="solution">
    <summary>Adım Adım Çözümü Göster (L3)</summary>
    <div class="sol-body">
      <ol>
        <li><strong>2. Satırda 3 tane SIFIR var!</strong> 2. satıra göre Laplace açılımı yapalım: sadece \(a_{2,2} = 4\) kalır (işaret \((-1)^{2+2} = +1\))!</li>
        <li>\(\det(A) = +4\cdot\det\begin{pmatrix}2&1&3\\1&2&0\\3&0&1\end{pmatrix}\).</li>
        <li>3×3 determinantı 3. satıra göre açalım (\(3, 0, 1\)):<br>
          \(+3\det\begin{pmatrix}1&3\\2&0\end{pmatrix} - 0 + 1\det\begin{pmatrix}2&1\\1&2\end{pmatrix} = 3(0-6) + 1(4-1) = -18 + 3 = -15\).</li>
        <li>Sonuç: \(\det(A) = 4\cdot(-15) = \mathbf{-60} \neq 0\) (Tersi vardır!).</li>
      </ol>
    </div>
  </details>

  <p><strong>Soru L4 (3×3 Matris Terslenebilirlik Şartı):</strong> \(A = \begin{pmatrix}1&2&3\\2&4&6\\0&1&5\end{pmatrix}\) matrisinin tersi var mıdır? Neden?</p>
  <details class="solution">
    <summary>Adım Adım Çözümü Göster (L4)</summary>
    <div class="sol-body">
      <strong>HAYIR! Tersi YOKTUR!</strong> Çünkü 2. satır, 1. satırın tam 2 katıdır (\(Z_2 = 2\cdot Z_1\), lineer bağımlı!). Hesaplarsan \(\det(A) = 0\) çıkar (Casio'da <code>MatA⁻¹</code> yapınca <code>Math ERROR</code> verir!).
    </div>
  </details>
</div>
`;

/* ============================================================================
   İNTERAKTİF 12 SORULUK KARMA LSK MİNİ SINAVI
============================================================================ */
window.SECTIONS['sec-quiz'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🏆 Son Gece Simülasyonu</span>
    <span class="hero-tag">⏱️ 12 Karma LSK Sorusu</span>
    <span class="hero-tag">✅ Anlık Puan & Açıklamalı Geri Bildirim</span>
  </div>
  <h1>İnteraktif LSK Mini Sınavı — Kendini Test Et!</h1>
  <p>Casio tuşları, Komplexe Zahlen, Lineare Algebra, SI-Einheiten, Potential, Kondensatoren, VZS/EZS, Widerstände ve Spannungsteiler konularından seçilmiş 12 tuzak dolu RWTH tarzı soru!</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📊 Sınav Puanın: <span id="quizScore">0 / 12</span></div>
    </div>
    <div style="display:flex;gap:8px;align-items:center">
      <button class="btn" id="quizResetBtn">↺ Sınavı Sıfırla</button>
      <button class="done-toggle" data-done="sec-quiz">☐ Tamamlandı</button>
    </div>
  </div>
  <div id="quizContainer"></div>
</div>
`;

window.QUIZ_DATA = [
  {
    q: '1. [Komplexe Zahlen] z = −1 − j sayısının Polar formu hangisidir? (DİKKAT: Quadrant!)',
    opts: ['√2 · e^(j45°)', '√2 · e^(j135°)', '√2 · e^(−j135°)', '2 · e^(−j45°)'],
    ans: 2,
    exp: 'x = −1 < 0 ve y = −1 < 0 ⇒ 3. Bölge (Quadrant 3)! r = √(1+1) = √2, α = tan⁻¹(1) − 180° = 45° − 180° = −135°!'
  },
  {
    q: '2. [Casio fx-991ES Plus 2nd Ed.] CMPLX modunda polar açı sembolü (∠) ve sanal birim (i) hangi tuşlarla yazılır?',
    opts: ['∠ = SHIFT + (-),  i = ENG', '∠ = ALPHA + (-),  i = SHIFT + ENG', '∠ = SHIFT + hyp,  i = MODE', '∠ = SHIFT + 2,  i = x⁻¹'],
    ans: 0,
    exp: 'CMPLX (MODE 2) modunda ∠ = SHIFT + (-), sanal birim i ise doğrudan ENG tuşudur! (SHIFT + hyp ise Abs yani Betrag verir.)'
  },
  {
    q: '3. [Lineare Algebra] A ∈ ℝ^(2×3) ve B ∈ ℝ^(3×4) matrisleri için hangisi DOĞRUDUR?',
    opts: ['B·A çarpımı tanımlıdır ve 4×2 olur', 'A·B çarpımı tanımlıdır ve 2×4 olur', 'A+B toplamı tanımlıdır', 'det(A) hesaplanabilir'],
    ans: 1,
    exp: 'İç boyutlar eşit (3=3) olduğundan A·B tanımlıdır ve dış boyutlardan 2×4 olur! B·A (4≠2) tanımsız, toplam aynı boyut ister, determinant sadece kare matriste vardır.'
  },
  {
    q: '4. [Lineare Algebra] 3×3 matrisin tersini Casio fx-991ES Plus ile alırken hangisi doğrudur?',
    opts: ['MatA ^ (-1) =', 'MatA [x⁻¹] =', 'SHIFT 4 → 7:det(MatA)', '4×4 matris de MATRIX modunda terslenir'],
    ans: 1,
    exp: 'Casio fx-991ES Plus’ta matris tersi MUTLAKA x⁻¹ tuşuyla alınır (x^□ -1 hata verir!). Ayrıca fx-991ES Plus en fazla 3×3 matris destekler.'
  },
  {
    q: '5. [ET1 — SI Birimleri] (250 mA)² · 16·10⁻³ Mg·m²·s⁻³·A⁻² işleminin sonucu nedir? (Aufgabe 2.8)',
    opts: ['1000 W', '1 mW', '1 W', 'Toplanamaz'],
    ans: 2,
    exp: '1 Mg = 10³ kg ⇒ 16·10⁻³ Mg = 16 kg! Birim kg·m²/(s³A²) = Ω ⇒ R = 16 Ω. (0,25 A)² · 16 Ω = (1/16)·16 = 1 W!'
  },
  {
    q: '6. [ET1 — Termini Technici] Aşağıdaki cümlelerden hangisi elektroteknik dili açısından TAMAMEN DOĞRUDUR?',
    opts: ['"Über dem Widerstand fällt ein Strom von 2 A ab."', '"Durch den Widerstand fließt eine Spannung von 5 V."', '"Die Stromspannung in Deutschland beträgt 230 V."', '"Durch den Widerstand fließt ein Strom von 2 A und über ihm fällt eine Spannung von 10 V ab."'],
    ans: 3,
    exp: 'Altın kural: Akım elemandan AKAR (fließt durch), gerilim eleman üzerinde DÜŞER (fällt über ab). "Stromspannung" asla kullanılmaz!'
  },
  {
    q: '7. [ET1 — Potential & Spannungsteiler] İdeal gerilim kaynağı U₀=36V uçlarına (A–C) paralel yeni bir R₃ direnci bağlanırsa, R₁–R₂ bölücüsündeki U₁ ve U₂ nasıl değişir? (Aufgabe 6.4)',
    opts: ['U₂ azalır, U₁ artar', 'Her ikisi de yarıya iner', 'Hiç değişmezler (U₁=9V, U₂=27V kalır)', 'U₁ = 0 V olur'],
    ans: 2,
    exp: 'İdeal gerilim kaynağı A–C arasındaki gerilimi her koşulda 36V sabit tutar; dolayısıyla R₁–R₂ kolu bundan hiç etkilenmez! (Sadece kaynak akımı I₀ artar.)'
  },
  {
    q: '8. [ET1 — Kondensatoren] 16 µF ile 38,5 nF kondansatörleri SERİ bağlanırsa toplam kapasitans yaklaşık kaçtır? (Aufgabe 9.4d)',
    opts: ['≈ 16 µF', '≈ 38,5 nF', '≈ 8 µF', '≈ 16,04 µF'],
    ans: 1,
    exp: 'Kondansatörlerde seri bağlama direncin TERSİDİR: C_ser = (C₁C₂)/(C₁+C₂). En küçük kapasitans baskındır ⇒ ≈ 38,5 nF!'
  },
  {
    q: '9. [ET1 — Kondensatoren] Boş bir C=100 µF kondansatör ideal I=1 mA sabit akım kaynağına bağlanırsa 1 saniye sonra gerilimi ne olur ve grafiği nasıldır? (Aufgabe 9.6)',
    opts: ['10 V — Doğrusal (lineer) artar', '10 V — Eksponansiyel (1−e⁻ᵗ/τ) artar', '1 V — Doğrusal artar', '0 V — Akım geçmez'],
    ans: 0,
    exp: 'Sabit akım kaynağında u_C(t) = (I/C)·t = (1mA / 100µF)·t = (10 V/s)·t → 1 s sonunda doğrusal olarak 10 V olur!'
  },
  {
    q: '10. [ET1 — VZS / EZS] Bir gerilim kaynağının U oku AŞAĞI bakıyorsa, kaynakta EZS ve üzerindeki seri dirençte VZS sağlamak için I ve U_R okları hangi yönde olmalıdır? (Aufgabe 11.1)',
    opts: ['I aşağı, U_R aşağı', 'I yukarı, U_R aşağı', 'I yukarı, U_R yukarı', 'I aşağı, U_R yukarı'],
    ans: 2,
    exp: 'Kaynakta EZS = akım gerilime ZIT ⇒ U aşağı ise I YUKARI! Akım dirençten YUKARI geçtiğine göre dirençte VZS (aynı yön!) için U_R de YUKARI olmalıdır!'
  },
  {
    q: '11. [ET1 — Widerstände & Kısa Devre] Aufgabe 13.5’te 4 kΩ, üç adet 33 kΩ paralel dal ve dikey tel ile köprülenmiş 7 kΩ bulunan devrenin eşdeğer direnci nedir?',
    opts: ['22 kΩ', '15 kΩ', '104 kΩ', '11 kΩ'],
    ans: 1,
    exp: '7 kΩ dikey tel tarafından kısa devre edildiği için devreden düşer! 33‖33‖33 = 11 kΩ, seri 4 kΩ ile toplam R_AB = 4 + 11 = 15 kΩ!'
  },
  {
    q: '12. [ET1 — Netzwerkanalyse] k=3 düğüm ve z=5 dal içeren bir ağda (Aufgabe 14) her ağaç (Baum) kaç dal içerir ve kaç bağımsız KCL, KVL, Ohm denklemi gerekir?',
    opts: ['3 ağaç dalı; 3 KCL + 2 KVL + 5 Ohm', '2 ağaç dalı; 2 KCL + 3 KVL + 5 Ohm', '2 ağaç dalı; 3 KCL + 3 KVL + 4 Ohm', '4 ağaç dalı; 1 KCL + 4 KVL + 5 Ohm'],
    ans: 1,
    exp: 'Ağaç dalı = k−1 = 2; bağımsız KCL = k−1 = 2; bağımsız KVL (Sehne sayısı) = z−(k−1) = 3; Ohm = z = 5; toplam 2z = 10 denklem!'
  }
];
