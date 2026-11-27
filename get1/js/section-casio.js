window.SECTIONS = window.SECTIONS || {};

window.SECTIONS['sec-casio'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🧮 Casio fx-991ES Plus 2nd Edition</span>
    <span class="hero-tag">✨ İnteraktif Tuş Simülatörü</span>
    <span class="hero-tag">⚡ Sınav Hızlandırma Rehberi</span>
  </div>
  <h1>Casio fx-991ES Plus 2nd Edition — Eksiksiz Sınav Kullanım Eğitmeni</h1>
  <p>Yarınki LSK'da hesap makinesini gözü kapalı kullanmak sana <strong>15–20 dakika</strong> kazandırır ve işaret/bölge hatalarını sıfırlar. Aşağıdaki interaktif simülatörde bir sınav senaryosu seç, <strong>Sonraki Adım</strong> veya <strong>Otomatik Oynat</strong> tuşuna bas; hangi tuşa basman gerektiği makine üzerinde parlasın ve LCD ekranı anlık izle!</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🎮 İnteraktif Casio fx-991ES Plus 2nd Ed. Tuş Eğitmeni</div>
      <div style="font-size:13px;color:var(--text-muted)">Bir sınav görevi seç ve tuş sırasını canlı olarak öğren (Gerçek makinenin birebir tuş konumları!)</div>
    </div>
    <button class="done-toggle" data-done="sec-casio">☐ Öğrendim</button>
  </div>

  <div class="scenario-list" id="casioScenarios"></div>

  <div class="casio-layout">
    <!-- Realistic Casio fx-991ES Plus 2nd Ed. Body -->
    <div class="casio-body" id="casioBody">
      <div class="casio-brand">
        <strong>CASIO</strong>
        <span>fx-991ES PLUS 2nd edition</span>
      </div>
      <div class="casio-lcd">
        <div class="lcd-indicators">
          <span class="lcd-ind" id="ind-S">S</span>
          <span class="lcd-ind" id="ind-A">A</span>
          <span class="lcd-ind on" id="ind-D">D</span>
          <span class="lcd-ind" id="ind-R">R</span>
          <span class="lcd-ind" id="ind-CMPLX">CMPLX</span>
          <span class="lcd-ind" id="ind-MAT">MAT</span>
          <span class="lcd-ind" id="ind-VCT">VCT</span>
          <span class="lcd-ind on" id="ind-MATH">Math</span>
        </div>
        <div class="lcd-expr" id="lcdExpr">MODE → 2:CMPLX</div>
        <div class="lcd-res" id="lcdRes">Hazır</div>
      </div>

      <!-- Top control row -->
      <div class="casio-row-top">
        <button class="ckey shift-k" data-k="SHIFT">SHIFT</button>
        <button class="ckey alpha-k" data-k="ALPHA">ALPHA</button>
        <button class="ckey" data-k="UP">▲</button>
        <button class="ckey" data-k="DOWN">▼</button>
        <button class="ckey mode-k" data-k="MODE"><small class="s-lbl">SETUP</small>MODE</button>
        <button class="ckey" data-k="ON">ON</button>
      </div>

      <!-- Scientific Row 1 -->
      <div class="casio-row-sci">
        <button class="ckey" data-k="CALC"><small class="s-lbl">SOLVE</small>CALC</button>
        <button class="ckey" data-k="INT"><small class="s-lbl">d/dx</small>∫dx</button>
        <button class="ckey" data-k="LEFT">◀</button>
        <button class="ckey" data-k="RIGHT">▶</button>
        <button class="ckey" data-k="INV"><small class="s-lbl">x!</small>x⁻¹</button>
        <button class="ckey" data-k="LOGB"><small class="s-lbl">Σ</small>log□</button>
      </div>

      <!-- Scientific Row 2 -->
      <div class="casio-row-sci">
        <button class="ckey" data-k="FRAC"><small class="s-lbl">a b/c</small>□/□</button>
        <button class="ckey" data-k="SQRT"><small class="s-lbl">∛</small>√□</button>
        <button class="ckey" data-k="SQ"><small class="s-lbl">x³</small>x²</button>
        <button class="ckey" data-k="POW"><small class="s-lbl">ˣ√</small>x^□</button>
        <button class="ckey" data-k="LOG"><small class="s-lbl">10ˣ</small>log</button>
        <button class="ckey" data-k="LN"><small class="s-lbl">eˣ</small>ln</button>
      </div>

      <!-- Scientific Row 3 -->
      <div class="casio-row-sci">
        <button class="ckey" data-k="NEG"><small class="s-lbl">∠ <span class="a-lbl">A</span></small>(-)</button>
        <button class="ckey" data-k="DMS"><small class="s-lbl">← <span class="a-lbl">B</span></small>° ' "</button>
        <button class="ckey" data-k="HYP"><small class="s-lbl">Abs <span class="a-lbl">C</span></small>hyp</button>
        <button class="ckey" data-k="SIN"><small class="s-lbl">sin⁻¹ <span class="a-lbl">D</span></small>sin</button>
        <button class="ckey" data-k="COS"><small class="s-lbl">cos⁻¹ <span class="a-lbl">E</span></small>cos</button>
        <button class="ckey" data-k="TAN"><small class="s-lbl">tan⁻¹ <span class="a-lbl">F</span></small>tan</button>
      </div>

      <!-- Scientific Row 4 -->
      <div class="casio-row-sci">
        <button class="ckey" data-k="RCL"><small class="s-lbl">STO</small>RCL</button>
        <button class="ckey" data-k="ENG"><small class="s-lbl">← <span class="a-lbl">i</span></small>ENG</button>
        <button class="ckey" data-k="LP"><small class="s-lbl">%</small>(</button>
        <button class="ckey" data-k="RP"><small class="s-lbl">, <span class="a-lbl">X</span></small>)</button>
        <button class="ckey" data-k="SD"><small class="s-lbl">a b/c</small>S⇔D</button>
        <button class="ckey" data-k="MP"><small class="s-lbl">M- <span class="a-lbl">M</span></small>M+</button>
      </div>

      <!-- Number Pad Rows -->
      <div class="casio-row-num">
        <button class="ckey num" data-k="7"><small class="s-lbl">CONST</small>7</button>
        <button class="ckey num" data-k="8"><small class="s-lbl">CONV</small>8</button>
        <button class="ckey num" data-k="9"><small class="s-lbl">CLR</small>9</button>
        <button class="ckey ac-k" data-k="DEL"><small class="s-lbl">INS</small>DEL</button>
        <button class="ckey ac-k" data-k="AC"><small class="s-lbl">OFF</small>AC</button>
      </div>
      <div class="casio-row-num">
        <button class="ckey num" data-k="4"><small class="s-lbl">MATRIX</small>4</button>
        <button class="ckey num" data-k="5"><small class="s-lbl">VECTOR</small>5</button>
        <button class="ckey num" data-k="6">6</button>
        <button class="ckey num" data-k="MUL">×</button>
        <button class="ckey num" data-k="DIV">÷</button>
      </div>
      <div class="casio-row-num">
        <button class="ckey num" data-k="1"><small class="s-lbl">STAT</small>1</button>
        <button class="ckey num" data-k="2"><small class="s-lbl">CMPLX</small>2</button>
        <button class="ckey num" data-k="3"><small class="s-lbl">BASE</small>3</button>
        <button class="ckey num" data-k="ADD"><small class="s-lbl">Pol</small>+</button>
        <button class="ckey num" data-k="SUB"><small class="s-lbl">Rec</small>−</button>
      </div>
      <div class="casio-row-num">
        <button class="ckey num" data-k="0"><small class="s-lbl">Rnd</small>0</button>
        <button class="ckey num" data-k="DOT"><small class="s-lbl">Ran#</small>.</button>
        <button class="ckey num" data-k="EXP"><small class="s-lbl">π e</small>×10ˣ</button>
        <button class="ckey num" data-k="ANS"><small class="s-lbl">DRG▶</small>Ans</button>
        <button class="ckey num" data-k="EQ"><small class="s-lbl">≈</small>=</button>
      </div>
    </div>

    <!-- Step Explanation Panel -->
    <div>
      <div class="step-card" id="casioStepCard">
        <h3 id="casioTitle" style="margin-top:0">Senaryo Yükleniyor...</h3>
        <p id="casioDesc" style="color:var(--text-muted);font-size:13.8px"></p>
        <div class="step-pills" id="casioPills"></div>
        <div class="callout casio" id="casioExplainBox">
          <div class="callout-title" id="casioStepTitle">Adım Açıklaması</div>
          <div id="casioStepText"></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button class="btn" id="casioPrev">◀ Önceki</button>
          <button class="btn primary" id="casioNext">Sonraki Adım ▶</button>
          <button class="btn" id="casioPlay">▶ Otomatik Oynat</button>
          <button class="btn" id="casioReset">↺ Başa Al</button>
        </div>
      </div>

      <div class="callout warn" style="margin-top:14px">
        <div class="callout-title">⚠️ Casio fx-991ES Plus 2nd Edition Hakkında 5 Hayati Bilgi</div>
        <ol style="margin-bottom:0">
          <li><strong><code>i</code> tuşu = <code>ENG</code>!</strong> <code>CMPLX</code> modundayken <code>SHIFT</code> basmadan doğrudan <span class="key">ENG</span> tuşuna basarsan ekrana <code>i</code> (Elektroteknikte \(j\)) yazılır.</li>
          <li><strong><code>∠</code> (Açı) tuşu = <span class="key shift">SHIFT</span> + <span class="key">(-)</span>!</strong> Polar sayı girmek için mesela <code>4 ∠ 45</code> yazılır.</li>
          <li><strong><code>Abs</code> (Betrag / Vektör uzunluğu) = <span class="key shift">SHIFT</span> + <span class="key">hyp</span>!</strong> Hem \(|\underline{z}|\) hem de \(|\vec{v}|\) için kullanılır.</li>
          <li><strong><code>×10ˣ</code> tuşunu kullan, <code>× 10 ^</code> YAZMA!</strong> Mesela \(\frac{1\text{ kV}}{5\text{ nV}}\) için <code>1 [×10ˣ] 3 ÷ 5 [×10ˣ] (-) 9</code> yazarsan parantez gerekmez; ama <code>÷ 5 × 10 ^ -9</code> yazarsan <strong>YANLIŞ</strong> sonuç (bölüp çarpar!) çıkar!</li>
          <li><strong>4×4 LİMİTİ:</strong> <code>EQN</code> ve <code>MATRIX</code> en fazla <strong>3×3</strong> destekler! 4×4 denklem sisteminde önce bir değişkeni elle yerine koyup 3×3'e indir veya Gauß-Jordan yap.</li>
        </ol>
      </div>
    </div>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div class="card-title">📖 Tüm Sınav Modları & Menü Haritası (Hızlı Başvuru Tablosu)</div>
    <span class="slide-badge">MODE MENÜSÜ</span>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>İşlem / Sınav Konusu</th>
          <th>Mod</th>
          <th>Tam Tuş Sırası</th>
          <th>Dikkat Edilecek Nokta</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Derece / Radyan Ayarı</strong></td>
          <td>Hepsi</td>
          <td><span class="key shift">SHIFT</span> <span class="key mode">MODE</span> → <span class="key">3</span> (Deg: <code>D</code>) veya <span class="key">4</span> (Rad: <code>R</code>)</td>
          <td>Ekranda <code>G</code> (Grad) varsa derhal <code>D</code> yap!</td>
        </tr>
        <tr>
          <td><strong>Kompleks Mod + Çıktı Formatı</strong></td>
          <td><code>CMPLX</code></td>
          <td><span class="key mode">MODE</span> <span class="key">2</span> • Varsayılan çıktı: <span class="key shift">SHIFT</span> <span class="key mode">MODE</span> <span class="key">▼</span> <span class="key">3</span> (<span class="key">1</span>: <code>a+bi</code>, <span class="key">2</span>: <code>r∠θ</code>)</td>
          <td><code>CMPLX</code> modunda kesir tuşu <span class="key">□/□</span> ile bölme tek adımda sadeleşir!</td>
        </tr>
        <tr>
          <td><strong>Kartezyen → Polar (\(x+jy \to re^{j\alpha}\))</strong></td>
          <td><code>CMPLX</code></td>
          <td><code>-3 - 4</code> <span class="key">ENG</span> <span class="key shift">SHIFT</span> <span class="key">2</span> <span class="key">3</span> (<code>▶r∠θ</code>) <span class="key eq">=</span></td>
          <td><strong>4 bölgeyi (Quadrant) otomatik doğru hesaplar!</strong> (\(-3-4j \to 5\angle -126{,}87^\circ\))</td>
        </tr>
        <tr>
          <td><strong>Polar → Kartezyen (\(re^{j\alpha} \to x+jy\))</strong></td>
          <td><code>CMPLX</code></td>
          <td><code>4</code> <span class="key shift">SHIFT</span> <span class="key">(-)</span> <code>45</code> <span class="key shift">SHIFT</span> <span class="key">2</span> <span class="key">4</span> (<code>▶a+bi</code>) <span class="key eq">=</span></td>
          <td>Sonuç <code>2√2 + 2√2i</code> çıkar; ondalık için <span class="key">S⇔D</span> bas!</td>
        </tr>
        <tr>
          <td><strong>Eşlenik (\(\underline{z}^*\)), Faz (\(\arg\)), Betrag (\(|\underline{z}|\))</strong></td>
          <td><code>CMPLX</code></td>
          <td><span class="key shift">SHIFT</span> <span class="key">2</span> → <span class="key">1</span>:<code>arg(</code>, <span class="key">2</span>:<code>Conjg(</code> • Betrag: <span class="key shift">SHIFT</span> <span class="key">hyp</span> (<code>Abs(</code>)</td>
          <td><code>arg(-1+i)</code> doğrudan \(+135^\circ\) verir (2. bölge hatasını önler).</td>
        </tr>
        <tr>
          <td><strong>2×2 ve 3×3 Lineer Denklem Sistemi</strong></td>
          <td><code>EQN</code></td>
          <td><span class="key mode">MODE</span> <span class="key">5</span> → <span class="key">1</span> (2 bilinmeyen) veya <span class="key">2</span> (3 bilinmeyen)</td>
          <td>Denklemi mutlaka \(a_n X + b_n Y = c_n\) (sabit sağda!) sırasına getir!</td>
        </tr>
        <tr>
          <td><strong>Matris Tanımlama & Çarpma</strong></td>
          <td><code>MATRIX</code></td>
          <td><span class="key mode">MODE</span> <span class="key">6</span> → <span class="key">1</span>:MatA → boyut seç → gir → <span class="key ac">AC</span>.<br>Yeni matris: <span class="key shift">SHIFT</span> <span class="key">4</span> <span class="key">1</span>:Dim → MatB.<br>Çarpım: <span class="key shift">SHIFT</span> <span class="key">4</span> <span class="key">3</span> <span class="key">×</span> <span class="key shift">SHIFT</span> <span class="key">4</span> <span class="key">4</span> <span class="key eq">=</span></td>
          <td>Matrisi girdikten sonra mutlaka <span class="key ac">AC</span> basıp hesap ekranına dön! (<span class="key">ON</span> değil!)</td>
        </tr>
        <tr>
          <td><strong>Determinant, Transpoz, Ters (\(A^{-1}\))</strong></td>
          <td><code>MATRIX</code></td>
          <td>• \(\det(A)\): <span class="key shift">SHIFT</span> <span class="key">4</span> <span class="key">7</span> (<code>det(</code>) <code>MatA</code> <span class="key">)</span> <span class="key eq">=</span><br>• \(A^T\): <span class="key shift">SHIFT</span> <span class="key">4</span> <span class="key">8</span> (<code>Trn(</code>) <code>MatA</code> <span class="key">)</span> <span class="key eq">=</span><br>• \(A^{-1}\): <code>MatA</code> <span class="key">x⁻¹</span> <span class="key eq">=</span></td>
          <td><strong>Ters alırken <span class="key">x^□</span> <code>-1</code> KULLANMA</strong> (hata verir)! Mutlaka <span class="key">x⁻¹</span> tuşuna bas!</td>
        </tr>
        <tr>
          <td><strong>Vektör: Skaler & Vektörel Çarpım</strong></td>
          <td><code>VECTOR</code></td>
          <td><span class="key mode">MODE</span> <span class="key">8</span> → VctA, VctB tanımla → <span class="key ac">AC</span>.<br>• Skaler (\(\vec{a}\cdot\vec{b}\)): <code>VctA</code> <span class="key shift">SHIFT</span> <span class="key">5</span> <span class="key">7</span>(<code>Dot</code>) <code>VctB</code> <span class="key eq">=</span><br>• Vektörel (\(\vec{a}\times\vec{b}\)): <code>VctA</code> <span class="key">×</span> <code>VctB</code> <span class="key eq">=</span><br>• Uzunluk (\(|\vec{a}|\)): <span class="key shift">SHIFT</span> <span class="key">hyp</span>(<code>Abs</code>) <code>VctA</code> <span class="key eq">=</span></td>
          <td>Vektörel çarpım normal <span class="key">×</span> tuşudur! 3D vektör için boyut seçerken <span class="key">1</span> (<code>3</code>) seç.</td>
        </tr>
        <tr>
          <td><strong>Paralel Direnç / Seri Kondansatör Hilesi</strong></td>
          <td><code>COMP</code></td>
          <td><span class="key">(</span> <code>120</code> <span class="key">x⁻¹</span> <span class="key">+</span> <code>240</code> <span class="key">x⁻¹</span> <span class="key">+</span> <code>400</code> <span class="key">x⁻¹</span> <span class="key">)</span> <span class="key">x⁻¹</span> <span class="key eq">=</span></td>
          <td>Aufgabe 13.1'de 3 saniyede \(\frac{200}{3}\,\Omega = 66{,}67\,\Omega\) verir!</td>
        </tr>
        <tr>
          <td><strong>SI Önek Okuma (m, µ, n, p, k, M, G)</strong></td>
          <td><code>COMP</code></td>
          <td>Sonuç çıktıktan sonra <span class="key">ENG</span> (sağa: üs küçülür) veya <span class="key shift">SHIFT</span> <span class="key">ENG</span> (sola: üs büyür)</td>
          <td>Üssü \(10^{-3}\)(m), \(10^{-6}\)(µ), \(10^{-9}\)(n), \(10^3\)(k), \(10^6\)(M) yapıp doğrudan oku!</td>
        </tr>
        <tr>
          <td><strong>Değişken Kaydetme (STO / RCL)</strong></td>
          <td><code>COMP</code></td>
          <td>Kaydet: sonuç → <span class="key shift">SHIFT</span> <span class="key">RCL</span>(<code>STO</code>) → <span class="key">(-)</span>(<code>A</code>).<br>Çağır: <span class="key alpha">ALPHA</span> <span class="key">(-)</span>(<code>A</code>)</td>
          <td>Aufgabe 2.9'daki \(U_D = 0{,}805905\text{ V}\) değerini yuvarlamadan <code>A</code>'ya sakla!</td>
        </tr>
        <tr>
          <td><strong>Sınav Öncesi Temiz Sıfırlama</strong></td>
          <td>Hepsi</td>
          <td><span class="key shift">SHIFT</span> <span class="key">9</span> (<code>CLR</code>) → <span class="key">3</span> (<code>All</code>) → <span class="key eq">=</span> → <span class="key ac">AC</span></td>
          <td>Önceki garip <code>FIX/SCI/RAD</code> ayarlarını temizler, <code>D</code> ve <code>Math</code> geri gelir.</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
`;

window.CASIO_SCENARIOS = [
  {
    id: 'cmplx_polar',
    label: '1. Kartezyen → Polar (2./3. Bölge!)',
    title: 'Kompleks Sayıyı Polar Forma Çevirme: z = -3 - 4j',
    desc: '3. Bölgedeki (x<0, y<0) bir sayıyı hata yapmadan doğrudan r∠θ formuna çevir. Elle tan⁻¹(4/3) = +53,13° çıkarıp -180° çıkarmayı unutmak en büyük sınav hatasıdır — Casio bunu kusursuz yapar!',
    steps: [
      { k:'MODE', inds:['D','MATH'], expr:'1:COMP 2:CMPLX 3:STAT...', res:'', title:'Mod Menüsünü Aç', text:'Hesap makinesini Kompleks Sayılar moduna almak için MODE tuşuna bas.' },
      { k:'2', inds:['D','CMPLX','MATH'], expr:'', res:'0', title:'2: CMPLX Seç', text:'Ekranda üstte küçük CMPLX yazısının belirdiğini gör! (D yani Derece açık olsun.)' },
      { k:'NEG', inds:['D','CMPLX','MATH'], expr:'-', res:'', title:'Eksi İşareti (-)', text:'Negatif reel kısım için (-) tuşuna bas.' },
      { k:'3', inds:['D','CMPLX','MATH'], expr:'-3', res:'', title:'Reel Kısım: 3', text:'Reel kısım -3 girildi.' },
      { k:'SUB', inds:['D','CMPLX','MATH'], expr:'-3-', res:'', title:'Çıkarma Operatörü −', text:'Sanal kısmın eksi işareti için çıkarma tuşu (−) bas.' },
      { k:'4', inds:['D','CMPLX','MATH'], expr:'-3-4', res:'', title:'Sanal Kısım: 4', text:'Sanal katsayı 4 girildi.' },
      { k:'ENG', inds:['D','CMPLX','MATH'], expr:'-3-4i', res:'', title:'Sanal Birim i (ENG tuşu!)', text:'DİKKAT: CMPLX modundayken SHIFT basmadan doğrudan ENG tuşuna basarak i (yani elektroteknikte j) yazılır!' },
      { k:'SHIFT', inds:['S','D','CMPLX','MATH'], expr:'-3-4i', res:'', title:'SHIFT Bas', text:'2 tuşunun üstündeki sarı CMPLX menüsünü açmak için SHIFT bas.' },
      { k:'2', inds:['D','CMPLX','MATH'], expr:'1:arg 2:Conjg 3:▶r∠θ 4:▶a+bi', res:'', title:'CMPLX Alt Menüsü (SHIFT+2)', text:'Karşına 4 seçenek çıkar: 1:arg (açı), 2:Conjg (eşlenik), 3:▶r∠θ (polara çevir), 4:▶a+bi (kartezyene çevir).' },
      { k:'3', inds:['D','CMPLX','MATH'], expr:'-3-4i▶r∠θ', res:'', title:'3: ▶r∠θ Seç', text:'Sonucu doğrudan Polar forma dönüştürme komutunu ekle.' },
      { k:'EQ', inds:['D','CMPLX','MATH'], expr:'-3-4i▶r∠θ', res:'5∠-126.8698976', title:'Sonuç: 5·e^(-j126,87°)', text:'MÜKEMMEL! Casio 3. bölgeyi otomatik tanıyıp r = 5 ve α = -126,87° verdi! (+53,13° tuzağından kurtuldun!)' }
    ]
  },
  {
    id: 'cmplx_rect',
    label: '2. Polar → Kartezyen (4e^j45°)',
    title: 'Polar Formu Kartezyen Forma Çevirme: z = 4·e^(j45°)',
    desc: 'G1 M1 Folie 20–21 (Rechenbeispiel 2) örneğini Casio ile 5 saniyede hem tam köklü hem ondalıklı hesapla!',
    steps: [
      { k:'MODE', inds:['D','MATH'], expr:'1:COMP 2:CMPLX ...', res:'', title:'MODE Aç', text:'CMPLX modunda değilsen MODE bas.' },
      { k:'2', inds:['D','CMPLX','MATH'], expr:'', res:'0', title:'2: CMPLX', text:'CMPLX modu aktif, ekranda D (Deg) görünüyor.' },
      { k:'4', inds:['D','CMPLX','MATH'], expr:'4', res:'', title:'Genlik (Betrag) r = 4', text:'Önce genlik değerini (4) yaz.' },
      { k:'SHIFT', inds:['S','D','CMPLX','MATH'], expr:'4', res:'', title:'SHIFT Bas', text:'Açı sembolü ∠ için (-) tuşunun üstündeki sarı ∠ sembolünü kullanacağız.' },
      { k:'NEG', inds:['D','CMPLX','MATH'], expr:'4∠', res:'', title:'Açı Sembolü ∠ (SHIFT + (-))', text:'Ekranda 4∠ yazısını gör!' },
      { k:'4', inds:['D','CMPLX','MATH'], expr:'4∠4', res:'', title:'Açı: 45° (4)', text:'Faz açısı 45° giriyoruz (D modunda olduğumuz için derece sembolü gerekmez).' },
      { k:'5', inds:['D','CMPLX','MATH'], expr:'4∠45', res:'', title:'Açı: 45° (5)', text:'4∠45 hazır.' },
      { k:'EQ', inds:['D','CMPLX','MATH'], expr:'4∠45', res:'2√2+2√2i', title:'Eşittir (=) → Tam Sonuç!', text:'Varsayılan çıktı a+bi olduğu için Casio doğrudan 2√2 + 2√2i verir! (Çıktın polar gelirse SHIFT 2 4 ▶a+bi ekle.)' },
      { k:'SD', inds:['D','CMPLX','MATH'], expr:'4∠45', res:'2.8284+2.8284i', title:'S⇔D → Ondalık Gösterim', text:'S⇔D tuşuna basarak 2,828 + j2,828 değerini anında gör!' }
    ]
  },
  {
    id: 'cmplx_div',
    label: '3. Kompleks Bölme & Çarpma',
    title: 'Kompleks Bölme: (2 + j) / (3 - 2j)',
    desc: 'Eşlenikle payda genişletme işlemini sınavda saniyeler içinde doğrulamak için kesir tuşunu (□/□) CMPLX modunda kullan!',
    steps: [
      { k:'FRAC', inds:['D','CMPLX','MATH'], expr:'[□]/[□]', res:'', title:'Kesir Şablonu Aç (□/□)', text:'CMPLX modundayken □/□ basarak kesir şablonu aç — parantez hatası sıfıra iner!' },
      { k:'2', inds:['D','CMPLX','MATH'], expr:'[2]/[□]', res:'', title:'Pay: 2+i yaz', text:'2 + [ENG] yazarak paya 2+i gir.' },
      { k:'ADD', inds:['D','CMPLX','MATH'], expr:'[2+]/[□]', res:'', title:'+ tuşu', text:'Toplama işareti.' },
      { k:'ENG', inds:['D','CMPLX','MATH'], expr:'[2+i]/[□]', res:'', title:'i ekle (ENG)', text:'Pay 2+i tamamlandı.' },
      { k:'DOWN', inds:['D','CMPLX','MATH'], expr:'[2+i]/[■]', res:'', title:'Aşağı Ok (▼) ile Paydaya İn', text:'D-Pad aşağı ok tuşuyla paydaya geç.' },
      { k:'3', inds:['D','CMPLX','MATH'], expr:'[2+i]/[3]', res:'', title:'Payda: 3-2i', text:'3 - 2 [ENG] yazarak paydaya 3-2i gir.' },
      { k:'SUB', inds:['D','CMPLX','MATH'], expr:'[2+i]/[3-]', res:'', title:'− tuşu', text:'Çıkarma.' },
      { k:'2', inds:['D','CMPLX','MATH'], expr:'[2+i]/[3-2]', res:'', title:'2 yaz', text:'Katsayı 2.' },
      { k:'ENG', inds:['D','CMPLX','MATH'], expr:'[2+i]/[3-2i]', res:'', title:'i ekle (ENG)', text:'İfade hazır: (2+i)/(3-2i).' },
      { k:'EQ', inds:['D','CMPLX','MATH'], expr:'(2+i)/(3-2i)', res:'4/13 + 7/13 i', title:'Tam Kesirli Sonuç!', text:'Payda 3²+2²=13, pay (2+j)(3+2j)=4+7j ⇒ 4/13 + (7/13)j! S⇔D ile 0,308+0,538j.' }
    ]
  },
  {
    id: 'eqn_3x3',
    label: '4. 3×3 Denklem Sistemi (EQN)',
    title: '3×3 Lineer Denklem Sistemi (G1 M2 Folie 3 Devresi)',
    desc: 'G1 M2 Folie 3’teki 3 bilinmeyenli devre matrisini (0·I₀ + 2·I₁ + 0·I₂ = 10, -6·I₀ + 6·I₁ + 10·I₂ = 0, 0·I₀ + 2·I₁ - 4·I₂ = 0) 10 saniyede çöz!',
    steps: [
      { k:'MODE', inds:['D','MATH'], expr:'1:COMP ... 5:EQN ...', res:'', title:'MODE Menüsünü Aç', text:'Denklem çözücüye geçmek için MODE bas.' },
      { k:'5', inds:['D','MATH'], expr:'1:anX+bnY=cn  2:anX+bnY+cnZ=dn', res:'', title:'5: EQN Seç', text:'1 → 2×2 sistem, 2 → 3×3 sistem, 3 → 2. derece denklem, 4 → 3. derece denklem.' },
      { k:'2', inds:['D','MATH'], expr:'a  b  c  d  [Matris Tablosu]', res:'0', title:'2: 3 Bilinmeyenli Sistem', text:'Ekranda 3 satır × 4 sütun (a, b, c, d) katsayı tablosu açılır. DİKKAT: Sabit d EŞİTTİRİN SAĞINDA olmalıdır!' },
      { k:'0', inds:['D','MATH'], expr:'Satır1: 0, 2, 0, 10', res:'Satır 1 OK', title:'1. Satırı Gir (her sayıdan sonra =)', text:'0 [=] 2 [=] 0 [=] 10 [=] girerek 0·I₀ + 2·I₁ + 0·I₂ = 10 satırını tamamla.' },
      { k:'6', inds:['D','MATH'], expr:'Satır2: -6, 6, 10, 0', res:'Satır 2 OK', title:'2. Satırı Gir (-6, 6, 10, 0)', text:'(-) 6 [=] 6 [=] 10 [=] 0 [=] gir.' },
      { k:'2', inds:['D','MATH'], expr:'Satır3: 0, 2, -4, 0', res:'Satır 3 OK', title:'3. Satırı Gir (0, 2, -4, 0)', text:'0 [=] 2 [=] (-) 4 [=] 0 [=] gir.' },
      { k:'EQ', inds:['D','MATH'], expr:'X = (I₀)', res:'55/6 (9.1667)', title:'= Bas → X (I₀ = 9,1667 A)', text:'İlk = tuşu X = 55/6 ≈ 9,1667 A verir! S⇔D ile ondalığa çevir.' },
      { k:'DOWN', inds:['D','MATH'], expr:'Y = (I₁) / Z = (I₂)', res:'Y=5, Z=2.5', title:'▼ veya = ile Y ve Z Oku', text:'Y = 5 A (I₁), bir kez daha basınca Z = 5/2 = 2,5 A (I₂)! Tüm devre 10 saniyede çözüldü!' }
    ]
  },
  {
    id: 'mat_inv',
    label: '5. Matris Tersi A⁻¹ & det(A)',
    title: '3×3 Matris Tersi ve Determinantı (G1 Z1 Folie 16)',
    desc: 'A = [[2,-1,0],[1,2,-2],[0,-1,1]] matrisinin determinantını ve tersini (A⁻¹) Casio ile hesaplayıp elle yaptığın Gauß-Jordan sonucunu doğrula!',
    steps: [
      { k:'MODE', inds:['D','MATH'], expr:'1:COMP ... 6:MATRIX ...', res:'', title:'MODE Aç', text:'Matris moduna geçiyoruz.' },
      { k:'6', inds:['D','MAT','MATH'], expr:'Dim? 1:MatA 2:MatB 3:MatC', res:'', title:'6: MATRIX Seç', text:'Üstte MAT göstergesi yanar ve hemen hangi matrisi tanımlayacağını sorar.' },
      { k:'1', inds:['D','MAT','MATH'], expr:'MatA(m×n) 1:3×3 2:3×2...', res:'', title:'1: MatA Seç', text:'MatA seçiyoruz.' },
      { k:'1', inds:['D','MAT','MATH'], expr:'MatA [3×3 Tablo]', res:'2, -1, 0 ...', title:'1: 3×3 Boyutunu Seç & Gir', text:'Satır satır gir (her elemandan sonra =): 2, -1, 0, 1, 2, -2, 0, -1, 1.' },
      { k:'AC', inds:['D','MAT','MATH'], expr:'', res:'0', title:'AC Bas (ÇOK ÖNEMLİ!)', text:'Eleman girişini bitirip işlem ekranına geçmek için AC tuşuna bas. (Veriler silinmez, MatA hafızada kalır!)' },
      { k:'SHIFT', inds:['S','D','MAT','MATH'], expr:'', res:'', title:'SHIFT + 4 (MATRIX Menüsü)', text:'4 tuşunun üstündeki sarı MATRIX menüsünü aç.' },
      { k:'4', inds:['D','MAT','MATH'], expr:'1:Dim 2:Data 3:MatA 7:det(', res:'', title:'4 (MATRIX)', text:'Determinant için 7:det( seçebilir, ters için doğrudan 3:MatA çağırabiliriz.' },
      { k:'3', inds:['D','MAT','MATH'], expr:'MatA', res:'', title:'3: MatA Çağır', text:'Ekranda MatA yazdı.' },
      { k:'INV', inds:['D','MAT','MATH'], expr:'MatA⁻¹', res:'', title:'x⁻¹ Tuşuna Bas! (x^□ -1 DEĞİL!)', text:'ALTIN KURAL: Matris tersi için mutlaka sol üstteki x⁻¹ tuşuna bas! Üs tuşu x^□ ile -1 yazarsan Syntax Error verir!' },
      { k:'EQ', inds:['D','MAT','MATH'], expr:'MatA⁻¹', res:'[[0,1,2],[-1,2,4],[-1,2,5]]', title:'= Bas → A⁻¹ Hazır!', text:'Sonuç G1 Z1 Folie 17 ile BİREBİR AYNI: [[0,1,2],[-1,2,4],[-1,2,5]]! Ok tuşlarıyla hücreleri gez (altta kesirli tam değer yazar!).' }
    ]
  },
  {
    id: 'vec_ops',
    label: '6. Vektör: Dot, Cross & |v|',
    title: '3D Vektör Skaler & Vektörel Çarpım (G1 M2 Folie 15–17)',
    desc: 'a=(1,2,2)ᵀ ve b=(2,1,0)ᵀ için a×b vektörel çarpımını, a·b skaler çarpımını ve |a| uzunluğunu bul.',
    steps: [
      { k:'MODE', inds:['D','MATH'], expr:'... 8:VECTOR', res:'', title:'MODE Aç', text:'Vektör moduna giriyoruz.' },
      { k:'8', inds:['D','VCT','MATH'], expr:'Vector? 1:VctA 2:VctB 3:VctC', res:'', title:'8: VECTOR Seç', text:'Ekranda VCT yanar.' },
      { k:'1', inds:['D','VCT','MATH'], expr:'VctA(m) 1:3  2:2', res:'', title:'1: VctA → 1: 3 Boyutlu', text:'1 (3D) seçip 1 [=] 2 [=] 2 [=] gir, sonra AC bas!' },
      { k:'SHIFT', inds:['S','D','VCT','MATH'], expr:'', res:'', title:'VctB Tanımla: SHIFT + 5 → 1:Dim', text:'SHIFT 5 (VECTOR menüsü) → 1:Dim → 2:VctB → 1:3D → 2 [=] 1 [=] 0 [=] → AC bas.' },
      { k:'5', inds:['D','VCT','MATH'], expr:'1:Dim 2:Data 3:VctA 4:VctB 7:Dot', res:'', title:'5 (VECTOR Menüsü)', text:'VctA ve VctB hazır! Şimdi çarpım yapalım.' },
      { k:'3', inds:['D','VCT','MATH'], expr:'VctA', res:'', title:'3: VctA Çağır', text:'Ekranda VctA.' },
      { k:'MUL', inds:['D','VCT','MATH'], expr:'VctA×', res:'', title:'Vektörel Çarpım için normal × tuşu!', text:'DİKKAT: Cross product (a×b) için normal çarpma tuşu × kullanılır! (Skaler çarpım a·b içinse SHIFT 5 → 7:Dot kullanılır!)' },
      { k:'4', inds:['D','VCT','MATH'], expr:'VctA×VctB', res:'', title:'SHIFT 5 → 4: VctB Çağır', text:'İfade: VctA×VctB.' },
      { k:'EQ', inds:['D','VCT','MATH'], expr:'VctA×VctB', res:'[-2, 4, -3]', title:'Sonuç: (-2, 4, -3)ᵀ!', text:'G1 M2 Folie 17 Rechenbeispiel 2 ile %100 aynı! Uzunluk |a| için: SHIFT hyp (Abs) → VctA → =.' }
    ]
  },
  {
    id: 'eng_par',
    label: '7. Paralel Direnç & ENG Önekleri',
    title: 'Hızlı Paralel Direnç (120‖240‖400 Ω) + ENG Dönüşümü',
    desc: 'Aufgabe 13.1’deki 3 paralel direnci tek satırda x⁻¹ hilesiyle hesapla ve ENG tuşuyla SI öneklerini oku!',
    steps: [
      { k:'MODE', inds:['D','MATH'], expr:'1:COMP', res:'', title:'Normal Hesap Modu (MODE 1)', text:'Sıradan devre/SI hesapları için mutlaka MODE 1 (COMP) moduna dön!' },
      { k:'LP', inds:['D','MATH'], expr:'(', res:'', title:'Parantez Aç (', text:'Paralel formül: (R₁⁻¹ + R₂⁻¹ + R₃⁻¹)⁻¹.' },
      { k:'1', inds:['D','MATH'], expr:'(120', res:'', title:'120 Yaz', text:'120 gir.' },
      { k:'INV', inds:['D','MATH'], expr:'(120⁻¹', res:'', title:'x⁻¹ Bas', text:'1/120 yerine doğrudan 120⁻¹ yazmak 3 kat hızlıdır!' },
      { k:'ADD', inds:['D','MATH'], expr:'(120⁻¹+240⁻¹+400⁻¹', res:'', title:'Diğerlerini Ekle', text:'+ 240 [x⁻¹] + 400 [x⁻¹] yaz.' },
      { k:'RP', inds:['D','MATH'], expr:'(120⁻¹+240⁻¹+400⁻¹)', res:'', title:'Parantez Kapat )', text:'Parantezi kapat.' },
      { k:'INV', inds:['D','MATH'], expr:'(120⁻¹+240⁻¹+400⁻¹)⁻¹', res:'', title:'Dışa x⁻¹ Ekle!', text:'En kritik adım: parantezin dışına tekrar x⁻¹ koymayı UNUTMA!' },
      { k:'EQ', inds:['D','MATH'], expr:'(120⁻¹+240⁻¹+400⁻¹)⁻¹', res:'200/3', title:'Kesirli Sonuç: 200/3 Ω', text:'Kesirli tam sonuç 200/3 Ω.' },
      { k:'SD', inds:['D','MATH'], expr:'200/3', res:'66.66666667', title:'S⇔D → 66,67 Ω', text:'Ondalığa çevir! Küçük/büyük sayılarda (örn. 0.000705 s) ENG tuşuna basarsan doğrudan 705×10⁻⁶ = 705 µs okursun!' }
    ]
  },
  {
    id: 'sci_sto',
    label: '8. ×10ˣ Tuşu & STO/RCL Bellek (A.2.9)',
    title: 'Bilimsel Gösterim (×10ˣ) ve Değişken Saklama (STO A)',
    desc: 'Aufgabe 2.9’da UD = 0,805905 V değerini A belleğine saklayıp ln formülünde sıfır yuvarlama hatasıyla kullan!',
    steps: [
      { k:'2', inds:['D','MATH'], expr:'25×10⁻³×ln(10¹⁸×10¹⁶÷10²⁰)', res:'', title:'×10ˣ ile UD Hesapla', text:'25 [×10ˣ] (-) 3 × ln( 1 [×10ˣ] 18 × 1 [×10ˣ] 16 ÷ (1 [×10ˣ] 10)² ) yaz.' },
      { k:'EQ', inds:['D','MATH'], expr:'UD =', res:'0.8059047825', title:'UD = 0,805905 V', text:'Şimdi bu 10 basamaklı kesin sayıyı A hafızasına kaydedeceğiz.' },
      { k:'SHIFT', inds:['S','D','MATH'], expr:'Ans→', res:'', title:'SHIFT + RCL (STO)', text:'RCL tuşunun üstündeki sarı STO (Store) işlevini seç.' },
      { k:'RCL', inds:['S','D','MATH'], expr:'STO ?', res:'', title:'STO Aktif', text:'Şimdi pembe harf taşıyan tuşlardan birine bas (A, B, C, D, E, F, X, Y, M).' },
      { k:'NEG', inds:['D','MATH'], expr:'Ans→A', res:'0.8059047825', title:'(-) Tuşu = A Belleği!', text:'SHIFT basmadan doğrudan (-) tuşuna bas! Ekranda Ans→A yazar ve UD artık A içinde güvende!' },
      { k:'ALPHA', inds:['A','D','MATH'], expr:'...×A', res:'', title:'Sonraki Formülde ALPHA + (-) = A', text:'ln hesabında A kullanmak için ALPHA ardından (-) bas; makine tam 10 basamaklı UD değerini koyar!' }
    ]
  }
];
