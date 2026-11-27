window.SECTIONS = window.SECTIONS || {};

window.SECTIONS['sec-overview'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📅 Sınav: 25.11.2026 LSK</span>
    <span class="hero-tag">🏛️ RWTH Aachen • GET1 (Prof. Dirk Uwe Sauer / ISEA)</span>
    <span class="hero-tag">🧮 Casio fx-991ES Plus 2nd Edition</span>
  </div>
  <h1>Grundgebiete der Elektrotechnik 1 — LSK Master Çalışma Platformu</h1>
  <p>Bu etkileşimli rehber yarınki <strong>Lernstandskontrolle (LSK)</strong> sınavı için ihtiyacın olan her şeyi tek yerde toplar: Hesap makinesinin tek tek tuş animasyonları, Matematik PDF'lerindeki <strong>tek bir slayt ve cebirsel ifade atlanmadan</strong> tüm konu anlatımları, Elektroteknik Bölüm 02–05 (Aufgaben 1–18) konu özetleri + sıfır atlamalı çözümler, SVG devre/grafik analizleri ve pekiştirme sınavı.</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📋 25.11.2026 LSK Müfredat Haritası & Kaynak Kapsamı</div>
    </div>
    <button class="done-toggle" data-done="sec-overview">☐ İncelendi</button>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Alan</th>
          <th>LSK Sınav Konusu</th>
          <th>PDF Kaynağı & Tam Kapsam</th>
          <th>Hızlı Geçiş</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Sözlük & Karşılaştırma</strong></td>
          <td>Almanca Açılımlar & Zıt Kavramlar</td>
          <td>70+ Almanca terimin tam açılımı + Türkçe karşılığı + Flashcards + 12 Zıt Kavram Karşılaştırma Tablosu + Karar Rehberi</td>
          <td><button class="btn primary" onclick="goSec('sec-glossary')">Sözlük →</button> <button class="btn" onclick="goSec('sec-compare')">Karşılaştır →</button></td>
        </tr>
        <tr>
          <td><strong>Hesap Makinesi</strong></td>
          <td>Casio fx-991ES Plus 2nd Ed.</td>
          <td><code>COMP</code>, <code>CMPLX</code>, <code>EQN</code>, <code>MATRIX</code>, <code>VECTOR</code>, <code>ENG</code>, bellek & kritik limitler</td>
          <td><button class="btn primary" onclick="goSec('sec-casio')">Eğitmene Git →</button></td>
        </tr>
        <tr>
          <td><strong>Matematik 1</strong></td>
          <td>Komplexe Zahlen</td>
          <td><code>G1 M1 V1.0</code> — <strong>Folie 1–28</strong> (tüm slaytlar, Euler, 4 bölge, 3 örnek, grafikler, Kochrezepte)</td>
          <td><button class="btn primary" onclick="goSec('sec-complex')">Aç →</button></td>
        </tr>
        <tr>
          <td><strong>Matematik 2</strong></td>
          <td>Grundlagen der linearen Algebra</td>
          <td><code>G1 M2 V1.1</code> (<strong>Folie 1–48</strong>) + <code>G1 Z1 V4</code> (<strong>Folie 1–20</strong>: 4×4 Gauß-Jordan 16 adım + 3×3 tersleme + Falk)</td>
          <td><button class="btn primary" onclick="goSec('sec-linalg-vec')">Aç →</button></td>
        </tr>
        <tr>
          <td><strong>ET1 — Temel & Gerilim</strong></td>
          <td>Spannungen, Potential, SI-Einheiten</td>
          <td><code>Übung GET1</code> Kap. 02 & 03 — <strong>Aufgaben 1–7</strong> (Sayfa 2–12 eksiksiz)</td>
          <td><button class="btn primary" onclick="goSec('sec-et-kap2')">Aç →</button></td>
        </tr>
        <tr>
          <td><strong>ET1 — Kondansatör</strong></td>
          <td>Kondensatoren (Feld, Kapazität, RC)</td>
          <td><code>Übung GET1</code> Kap. 04 — <strong>Aufgaben 8–9</strong> (Sayfa 13–16 eksiksiz)</td>
          <td><button class="btn primary" onclick="goSec('sec-et-kap4')">Aç →</button></td>
        </tr>
        <tr>
          <td><strong>ET1 — Akım, Direnç, Bölücü</strong></td>
          <td>Ströme, Widerstände, Spannungsteiler</td>
          <td><code>Übung GET1</code> Kap. 05 — <strong>Aufgaben 10–18</strong> (Sayfa 17–29 eksiksiz)</td>
          <td><button class="btn primary" onclick="goSec('sec-et-kap5a')">Aç →</button></td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="callout warn">
    <div class="callout-title">ℹ️ Übung PDF'indeki Sayfa 30–61 (Aufgaben 19–46) Hakkında Önemli Not</div>
    Yüklediğin 61 sayfalık <code>Übung GET1 WS 2026/2027</code> tüm dönemin soru kitabıdır. Yarınki <strong>25.11.2026 LSK</strong> konuları (<em>Kondensatoren, Spannungen, Ströme, Widerstände, Spannungsteiler</em>) birebir <strong>Kapitel 02–05 (Aufgaben 1–18, Sayfa 1–29)</strong> kapsamındadır. Sayfa 30'dan sonraki bölümler (Kap. 07 Süperpozisyon/Stern-Dreieck/Ersatzquellen/Leistungsanpassung, Kap. 09 KPA, Kap. 10 Diyotlar, Kap. 11 BJT, Kap. 12 Op-Amp) sonraki LSK'lara aittir; yarınki sınava odaklanıp zaman kaybetmemen için burada 1–18 eksiksiz işlendi.
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">🚨 RWTH Aachen GET1 LSK'da En Çok Puan Kaybettiren 15 Ölümcül Tuzak</div>
    <span class="slide-badge">SON GECE KONTROL LİSTESİ</span>
  </div>
  <div class="grid-2">
    <div class="callout danger">
      <div class="callout-title">1. Casio DEG / RAD Faciası</div>
      Ekranda üstte mutlaka <strong><code>D</code></strong> (Derece) veya soru radyan istiyorsa <strong><code>R</code></strong> olduğunu kontrol et! Kompleks sayılarda \(\tan^{-1}(y/x)\) ve polar formda \(r\angle\theta\) için RWTH soruları genelde derece (\(^\circ\)) kullanır. Ayar: <span class="key shift">SHIFT</span> <span class="key mode">MODE</span> <span class="key">3</span> (Deg).
    </div>
    <div class="callout danger">
      <div class="callout-title">2. Kompleks Sayı 2. ve 3. Bölge (Quadrant) Tuzağı</div>
      \(\tan^{-1}(y/x)\) sadece \((-90^\circ, +90^\circ)\) aralığı verir! <strong>\(x < 0\) ise mutlaka düzeltme yap:</strong><br>
      • 2. Bölge (\(x<0, y>0\)): \(\alpha = \tan^{-1}(y/x) + 180^\circ\)<br>
      • 3. Bölge (\(x<0, y<0\)): \(\alpha = \tan^{-1}(y/x) - 180^\circ\)<br>
      <em>(İpucu: Casio'da <span class="key shift">SHIFT</span> <span class="key">2</span> <span class="key">3</span> <code>▶r∠θ</code> bunu otomatik doğru bölgeyle hesaplar!)</em>
    </div>
    <div class="callout danger">
      <div class="callout-title">3. Casio 4×4 Denklem & Matris Limiti</div>
      <code>Casio fx-991ES Plus 2nd Ed.</code> yalnızca <strong>en fazla 3×3</strong> matris ve <strong>en fazla 3 bilinmeyenli</strong> denklem sistemi (<code>EQN</code>) çözer! 4×4 gelirse (G1 Z1'deki gibi) önce elle 1 değişkeni yok edip 3×3'e indir veya Gauß-Jordan uygula.
    </div>
    <div class="callout danger">
      <div class="callout-title">4. "Stromabfall" ve "Spannungsfluss" Yasaktır!</div>
      <strong>Akım bir elemanın İÇİNDEN akar</strong> (<em>Strom fließt <u>durch</u></em>). <strong>Gerilim bir elemanın ÜZERİNDE düşer</strong> (<em>Spannung fällt <u>über</u> ab</em>). "Stromspannung" asla kullanılmaz! (Aufgabe 3)
    </div>
    <div class="callout danger">
      <div class="callout-title">5. Gerilim Oku Yönü (RWTH / DIN 40110)</div>
      Gerilim oku \(U_{AB}\) <strong>yüksek potansiyelden (+) düşük potansiyele (−)</strong> doğrudur:
      \[ U_{AB} = \Phi_A - \Phi_B \quad (\text{Ok ucu } B\text{'ye bakar!}) \]
      Okun ucuna giderken potansiyel <strong>azalır</strong> (\(-U\)), kuyruğuna giderken <strong>artar</strong> (\(+U\)). (Aufgabe 5 & 7)
    </div>
    <div class="callout danger">
      <div class="callout-title">6. VZS vs EZS Karışıklığı</div>
      • <strong>VZS (Tüketici / Direnç):</strong> Akım ve gerilim oku <strong>AYNI</strong> yönde \(\Rightarrow U = +R\cdot I\), \(P = U\cdot I > 0\) güç <em>harcar</em>.<br>
      • <strong>EZS (Üreteç / Kaynak):</strong> Akım ve gerilim oku <strong>ZIT</strong> yönde \(\Rightarrow P = U\cdot I > 0\) güç <em>üretir</em>. (Aufgabe 11)
    </div>
    <div class="callout danger">
      <div class="callout-title">7. Kondansatör Seri/Paralel Direncin TAM TERSİDİR!</div>
      • Paralel Kondansatör: \(C_{\text{par}} = C_1 + C_2\)<br>
      • Seri Kondansatör: \(\frac{1}{C_{\text{ser}}} = \frac{1}{C_1} + \frac{1}{C_2} \Rightarrow C_{\text{ser}} = \frac{C_1 C_2}{C_1 + C_2}\)<br>
      Seride en küçük \(C\), paralelde en büyük \(C\) baskındır! (Aufgabe 9.4)
    </div>
    <div class="callout danger">
      <div class="callout-title">8. Boyutsuz Oran ve Toplanamayan Birimler</div>
      • \(\frac{1\text{ kV}}{5\text{ nV}} = 2\cdot 10^{11}\) — Voltlar sadeleşir, birim kalmaz! <code>200 G</code> YAZILMAZ!<br>
      • \(1\text{ N}\cdot 1\text{ C} + 1\text{ Wb}\cdot 3\text{ s}\) — Birimler farklı olduğu için <strong>TOPLANAMAZ</strong>!<br>
      • \(1\text{ Mg} = 10^6\text{ g} = 10^3\text{ kg}\) (kg zaten \(10^3\) g içerir!) (Aufgabe 2)
    </div>
    <div class="callout danger">
      <div class="callout-title">9. \(\text{m}^{-3} \leftrightarrow \text{cm}^{-3}\) Dönüşüm Tuzağı</div>
      \(1\text{ m} = 10^2\text{ cm} \Rightarrow 1\text{ m}^3 = 10^6\text{ cm}^3 \Rightarrow 1\text{ m}^{-3} = \mathbf{10^{-6}\text{ cm}^{-3}}\)!<br>
      Yani \(10^{22}\text{ m}^{-3} = 10^{16}\text{ cm}^{-3}\) (çarp değil, \(10^6\)'ya BÖL!). (Aufgabe 2.9)
    </div>
    <div class="callout danger">
      <div class="callout-title">10. Kısa Devre Edilmiş Direnç & İdeal Kaynağa Paralel Yük</div>
      • Bir direncin iki ucu düz tel ile birleşiyorsa (Aufgabe 13.5'te \(7\text{ k}\Omega\), Aufgabe 17.3'te \(R_1\)) o dirençten akım geçmez, devreden sil!<br>
      • İdeal gerilim kaynağının uçlarına paralel direnç bağlamak (Aufgabe 6.4) diğer kollardaki gerilimleri <strong>DEĞİŞTİRMEZ</strong>!
    </div>
    <div class="callout danger">
      <div class="callout-title">11. Gerilim Kaynağı Varsa Akım Bölücü Bozulur!</div>
      Paralel kollardan birinde gerilim kaynağı varsa (Aufgabe 15.2) klasik \(I_1 = I_0\frac{R_2}{R_1+R_2}\) formülü <strong>GEÇERSİZDİR</strong>! Düğüm potansiyeli veya KCL+KVL kur.
    </div>
    <div class="callout danger">
      <div class="callout-title">12. Elektron Kuvvetinin Yönü ve Akımın Hızı</div>
      • Elektron negatif yüklüdür (\(q_e = -e\)), bu yüzden kuvvet \(\vec{F} = -e\vec{E}\) alanla <strong>ZIT</strong> yöndedir (+ plakaya doğru!). (Aufgabe 8.5)<br>
      • Anahtar kapatılınca elektronlar aküye sürüklenme hızıyla değil <strong>ANINDA</strong> akmaya başlar (tel zaten elektronla doludur!). (Aufgabe 10.4)
    </div>
    <div class="callout danger">
      <div class="callout-title">13. Matris Çarpımı Değişmeli Değildir & Boyut Kuralı</div>
      \(A\cdot B \neq B\cdot A\)! \((m\times n)\cdot(n\times p) = (m\times p)\) iç boyutlar eşit olmalı. Sütun vektör matrisin <strong>sağından</strong> (\(A\vec{x}\)), satır vektör <strong>solundan</strong> (\(\vec{x}^T A\)) çarpılır.
    </div>
    <div class="callout danger">
      <div class="callout-title">14. Kondansatör DC Davranışı (\(t=0^+\) vs \(t\to\infty\))</div>
      • \(t=0^+\) (boş kondansatör): <strong>Kısa devre</strong> gibi davranır (\(U_C=0\), maksimum akım!).<br>
      • \(t\to\infty\) (dolu, DC kararlı hal): <strong>Açık devre</strong> gibi davranır (\(I_C=0\))!<br>
      • Sabit akım kaynağı ile gerilim eksponansiyel değil <strong>doğrusal</strong> artar: \(u_C(t) = \frac{I}{C}t\). (Aufgabe 9.5–9.6)
    </div>
    <div class="callout danger">
      <div class="callout-title">15. LED Ön Direnci E12 Seçimi & Güç Kaybı</div>
      Hesaplanan ön direnç \(R_v\) E12'de yoksa LED'i yakmamak için bir <strong>ÜST</strong> değeri seç! Ayrıca yüksek akımda (\(3\text{ A}\)) dirençte harcanan gücü \(P = U_R\cdot I\) kontrol et (\(26{,}1\text{ W}\) normal direnci anında yakar!). (Aufgabe 12.5–12.6)
    </div>
    <div class="callout success">
      <div class="callout-title">💡 Altın Sınav Taktiği: Her Zaman "Probe" (Sağlama) Yap!</div>
      • Gauß-Jordan çözdükten sonra sonucu orijinal denkleme koy.<br>
      • Matris tersi \(A^{-1}\) bulduktan sonra \(A\cdot A^{-1} = E\) kontrol et.<br>
      • Devrede KCL (\(\sum I = 0\)) ve KVL (\(\sum U = 0\)) kontrol et — RWTH sorularında genelde tertemiz tam/kesirli sayılar çıkar!
    </div>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">⚡ Tek Bakışta LSK Süper Formül Kartı</div>
    <span class="slide-badge">CHEATSHEET</span>
  </div>
  <div class="grid-3">
    <div class="formula-box">
      <h4>Komplexe Zahlen</h4>
      \(j^2 = -1,\; \underline{z} = x + jy = r e^{j\alpha}\)<br>
      \(r = |\underline{z}| = \sqrt{x^2+y^2}\)<br>
      \(x = r\cos\alpha,\; y = r\sin\alpha\)<br>
      \(\underline{z}^* = x - jy = r e^{-j\alpha}\)<br>
      \(\underline{z}\cdot\underline{z}^* = x^2+y^2 = |\underline{z}|^2\)<br>
      \(\frac{\underline{z}_1}{\underline{z}_2} = \frac{\underline{z}_1\cdot\underline{z}_2^*}{|\underline{z}_2|^2} = \frac{r_1}{r_2}e^{j(\alpha_1-\alpha_2)}\)
    </div>
    <div class="formula-box">
      <h4>Lineare Algebra</h4>
      \(|\vec{v}| = \sqrt{\sum v_i^2},\; \vec{e}_v = \frac{\vec{v}}{|\vec{v}|}\)<br>
      \(\vec{a}\cdot\vec{b} = \sum a_i b_i = |\vec{a}||\vec{b}|\cos\varphi\)<br>
      \(\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc\)<br>
      \(A^{-1}_{2\times 2} = \frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\)<br>
      \(A\vec{x}=\vec{b} \Rightarrow \vec{x}=A^{-1}\vec{b}\; (\det A \neq 0)\)
    </div>
    <div class="formula-box">
      <h4>Elektrotechnik 1</h4>
      \(U = R\cdot I,\; G=\frac{1}{R},\; P = U\cdot I = I^2 R = \frac{U^2}{R}\)<br>
      \(Q = I\cdot t = C\cdot U,\; C = \varepsilon_0\varepsilon_r\frac{A}{d}\)<br>
      \(W_C = \frac{1}{2}CU^2,\; E = \frac{U}{d},\; F = Q\cdot E\)<br>
      \(R = \rho\frac{L}{A},\; J = \frac{I}{A},\; v_D = \mu_n E\)<br>
      \(U_1 = U_0\frac{R_1}{R_1+R_2},\; I_1 = I_0\frac{R_2}{R_1+R_2}\)<br>
      \(\tau = R_{\text{ers}}\cdot C,\; i_C = C\frac{du_C}{dt}\)
    </div>
  </div>
</div>
`;
