window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION: CASIO FX-991ES PLUS 2ND EDITION — ET3 GÖRSEL TUŞ EĞİTMENİ
============================================================================ */
window.SECTIONS['sec-et3-casio'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">🧮 Casio fx-991ES Plus 2nd Edition</span>
    <span class="hero-tag">✨ ET3 İnteraktif Tuş Simülatörü (10 Senaryo)</span>
    <span class="hero-tag">✅ LSK (14.01.2027) &amp; Asıl Sınavda (17.03) Serbest</span>
  </div>
  <h1>Casio fx-991ES Plus 2nd Edition — ET3 Görsel Sınav Eğitmeni</h1>
  <p>ET3 sınavlarında (<span class="de-term" data-tr="Öğrenme Düzeyi Kontrolü">LSK</span> &amp; <span class="de-term" data-tr="Ana Sınav">Hauptklausur</span>) <strong>Casio fx-991ES Plus 2nd Ed.</strong> kullanmak serbesttir! Aşağıdan V01–V12 müfredatını kapsayan <strong>10 ET3 sınav görevinden</strong> birini seç ve <strong>Sonraki Adım</strong> veya <strong>Otomatik Oynat</strong> düğmesine bas: gerçek makine üzerindeki doğru tuş parlasın, LCD ekran anlık güncellensin.</p>
</div>

<div class="intuition-box">
  <strong>🧠 ET3'te Casio Neden Süper Güçtür?</strong> Elle uğraşırsan 5 dakika süren ve işaret hatası riski taşıyan <strong>4 bölgeli faz</strong> \(\varphi(F)\), <strong>Bode dB &amp; PN vektör açıları</strong>, <strong>RLC/Butterworth 2. derece kompleks kökleri</strong>, <strong>Zuhaltemethode (PBZ kalıntısı)</strong>, <strong>IIR DTFT <code>|H_a(f)|</code> &amp; DFT <code>W_M</code></strong> ve <strong>Parseval / Fourier integrali sağlamasını</strong> Casio ile 15 saniyede %100 hatasız doğrularsın!
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🎮 İnteraktif ET3 Casio fx-991ES Plus 2nd Ed. Tuş Simülatörü (10 Senaryo)</div>
      <div style="font-size:13px;color:var(--text-muted)">Bir senaryo seç, parlayan tuşlara veya adım düğmelerine tıkla</div>
    </div>
    <span class="slide-badge">CANLI SİMÜLATÖR • 10 SENARYO</span>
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
          <span class="lcd-ind" id="ind-D">D</span>
          <span class="lcd-ind on" id="ind-R">R</span>
          <span class="lcd-ind" id="ind-CMPLX">CMPLX</span>
          <span class="lcd-ind" id="ind-EQN">EQN</span>
          <span class="lcd-ind" id="ind-MAT">MAT</span>
          <span class="lcd-ind" id="ind-VCT">VCT</span>
          <span class="lcd-ind on" id="ind-MATH">Math</span>
        </div>
        <div class="lcd-expr" id="lcdExpr">MODE → 2:CMPLX</div>
        <div class="lcd-res" id="lcdRes">Hazır</div>
      </div>

      <!-- Top control row -->
      <div class="casio-row-top">
        <button type="button" class="ckey shift-k" data-k="SHIFT">SHIFT</button>
        <button type="button" class="ckey alpha-k" data-k="ALPHA">ALPHA</button>
        <button type="button" class="ckey" data-k="UP">▲</button>
        <button type="button" class="ckey" data-k="DOWN">▼</button>
        <button type="button" class="ckey mode-k" data-k="MODE"><small class="s-lbl">SETUP</small>MODE</button>
        <button type="button" class="ckey" data-k="ON">ON</button>
      </div>

      <!-- Scientific Row 1 -->
      <div class="casio-row-sci">
        <button type="button" class="ckey" data-k="CALC"><small class="s-lbl">SOLVE</small>CALC</button>
        <button type="button" class="ckey" data-k="INT"><small class="s-lbl">d/dx</small>∫dx</button>
        <button type="button" class="ckey" data-k="LEFT">◀</button>
        <button type="button" class="ckey" data-k="RIGHT">▶</button>
        <button type="button" class="ckey" data-k="INV"><small class="s-lbl">x!</small>x⁻¹</button>
        <button type="button" class="ckey" data-k="LOGB"><small class="s-lbl">Σ</small>log□</button>
      </div>

      <!-- Scientific Row 2 -->
      <div class="casio-row-sci">
        <button type="button" class="ckey" data-k="FRAC"><small class="s-lbl">a b/c</small>□/□</button>
        <button type="button" class="ckey" data-k="SQRT"><small class="s-lbl">∛</small>√□</button>
        <button type="button" class="ckey" data-k="SQ"><small class="s-lbl">x³</small>x²</button>
        <button type="button" class="ckey" data-k="POW"><small class="s-lbl">ˣ√</small>x^□</button>
        <button type="button" class="ckey" data-k="LOG"><small class="s-lbl">10ˣ</small>log</button>
        <button type="button" class="ckey" data-k="LN"><small class="s-lbl">eˣ</small>ln</button>
      </div>

      <!-- Scientific Row 3 -->
      <div class="casio-row-sci">
        <button type="button" class="ckey" data-k="NEG"><small class="s-lbl">∠ <span class="a-lbl">A</span></small>(-)</button>
        <button type="button" class="ckey" data-k="DMS"><small class="s-lbl">← <span class="a-lbl">B</span></small>° ' "</button>
        <button type="button" class="ckey" data-k="HYP"><small class="s-lbl">Abs <span class="a-lbl">C</span></small>hyp</button>
        <button type="button" class="ckey" data-k="SIN"><small class="s-lbl">sin⁻¹ <span class="a-lbl">D</span></small>sin</button>
        <button type="button" class="ckey" data-k="COS"><small class="s-lbl">cos⁻¹ <span class="a-lbl">E</span></small>cos</button>
        <button type="button" class="ckey" data-k="TAN"><small class="s-lbl">tan⁻¹ <span class="a-lbl">F</span></small>tan</button>
      </div>

      <!-- Scientific Row 4 -->
      <div class="casio-row-sci">
        <button type="button" class="ckey" data-k="RCL"><small class="s-lbl">STO</small>RCL</button>
        <button type="button" class="ckey" data-k="ENG"><small class="s-lbl">← <span class="a-lbl">i</span></small>ENG</button>
        <button type="button" class="ckey" data-k="LP"><small class="s-lbl">%</small>(</button>
        <button type="button" class="ckey" data-k="RP"><small class="s-lbl">, <span class="a-lbl">X</span></small>)</button>
        <button type="button" class="ckey" data-k="SD"><small class="s-lbl">a b/c</small>S⇔D</button>
        <button type="button" class="ckey" data-k="MP"><small class="s-lbl">M- <span class="a-lbl">M</span></small>M+</button>
      </div>

      <!-- Number Pad Rows -->
      <div class="casio-row-num">
        <button type="button" class="ckey num" data-k="7"><small class="s-lbl">CONST</small>7</button>
        <button type="button" class="ckey num" data-k="8"><small class="s-lbl">CONV</small>8</button>
        <button type="button" class="ckey num" data-k="9"><small class="s-lbl">CLR</small>9</button>
        <button type="button" class="ckey ac-k" data-k="DEL"><small class="s-lbl">INS</small>DEL</button>
        <button type="button" class="ckey ac-k" data-k="AC"><small class="s-lbl">OFF</small>AC</button>
      </div>
      <div class="casio-row-num">
        <button type="button" class="ckey num" data-k="4"><small class="s-lbl">MATRIX</small>4</button>
        <button type="button" class="ckey num" data-k="5"><small class="s-lbl">VECTOR</small>5</button>
        <button type="button" class="ckey num" data-k="6">6</button>
        <button type="button" class="ckey num" data-k="MUL">×</button>
        <button type="button" class="ckey num" data-k="DIV">÷</button>
      </div>
      <div class="casio-row-num">
        <button type="button" class="ckey num" data-k="1"><small class="s-lbl">STAT</small>1</button>
        <button type="button" class="ckey num" data-k="2"><small class="s-lbl">CMPLX</small>2</button>
        <button type="button" class="ckey num" data-k="3"><small class="s-lbl">BASE</small>3</button>
        <button type="button" class="ckey num" data-k="ADD"><small class="s-lbl">Pol</small>+</button>
        <button type="button" class="ckey num" data-k="SUB"><small class="s-lbl">Rec</small>−</button>
      </div>
      <div class="casio-row-num">
        <button type="button" class="ckey num" data-k="0"><small class="s-lbl">Rnd</small>0</button>
        <button type="button" class="ckey num" data-k="DOT"><small class="s-lbl">Ran#</small>.</button>
        <button type="button" class="ckey num" data-k="EXP"><small class="s-lbl">π e</small>×10ˣ</button>
        <button type="button" class="ckey num" data-k="ANS"><small class="s-lbl">DRG▶</small>Ans</button>
        <button type="button" class="ckey eq-k" data-k="EQ" style="font-size:13px;padding:9px 2px"><small class="s-lbl">≈</small>=</button>
      </div>
    </div>

    <!-- Step Explanation Panel -->
    <div class="casio-panel">
      <div class="step-card" id="casioStepCard">
        <h3 id="casioTitle" style="margin-top:0">Senaryo Yükleniyor...</h3>
        <p id="casioDesc" style="color:var(--text-muted);font-size:13.8px"></p>
        <div class="step-pills" id="casioPills"></div>
        <div class="callout casio" id="casioExplainBox">
          <div class="callout-title" id="casioStepTitle">Adım Açıklaması</div>
          <div id="casioStepText"></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="btn" id="casioPrev">◀ Önceki</button>
          <button type="button" class="btn primary" id="casioNext">Sonraki Adım ▶</button>
          <button type="button" class="btn" id="casioPlay">▶ Otomatik Oynat</button>
          <button type="button" class="btn" id="casioReset">↺ Başa Al</button>
        </div>
      </div>

      <div class="trap-box" style="margin-top:14px">
        <strong>⚠️ ET3'te 5 Kritik Casio Tuzağı (LSK'dan Önce Kesin Kontrol Et!)</strong>
        <ol style="margin-bottom:0;margin-top:6px">
          <li><strong><code>R</code> (Radyan) vs <code>D</code> (Derece) Tuzağı:</strong> ET3'te faz grafiği \(\varphi(f) \in (-\pi, \pi]\) radyan ve \(\cos(2\pi F t)\), \(\operatorname{si}(\pi T f)\) hep <strong>Radyan</strong> ister! Ayar: <span class="key shift">SHIFT</span> <span class="key mode">MODE</span> <span class="key">4</span> (<code>R</code> yanar!). Sadece açı \(^\circ\) isteniyorsa <code>3:Deg</code> yap!</li>
          <li><strong><code>i</code> (Sanal Birim) = <span class="key">ENG</span>!</strong> <code>MODE 2 (CMPLX)</code> açıkken doğrudan <span class="key">ENG</span> tuşuna basınca ekrana <code>i</code> (yani \(j\)) gelir!</li>
          <li><strong><code>∫dx</code> İntegral İçin Mutlaka <code>COMP (MODE 1)</code> Moduna Dön!</strong> <code>CMPLX</code> modundayken <code>∫dx</code> tuşu çalışmaz — Fourier/Parseval integrali kontrolü için önce <span class="key mode">MODE</span> <span class="key">1</span> bas!</li>
          <li><strong><code>CALC</code> Zuhaltemethode İçin <code>X</code> = <span class="key alpha">ALPHA</span> + <span class="key">)</span>:</strong> Kapatma yönteminde payda çarpanını çıkarıp kalan ifadeyi <code>X</code> ile yaz, <span class="key">CALC</span> bas ve kutup \(p_{P,i}\)'yi gir! (Reel kutuplar için <code>MODE 1</code>, kompleks kutuplar için <code>MODE 2</code> de kullanılabilir.)</li>
          <li><strong><code>Pol(Re, Im)</code> İçin Virgül = <span class="key shift">SHIFT</span> + <span class="key">)</span>!</strong> <code>Pol(</code> açıldıktan sonra Reel ve Sanal kısmı ayırmak için virgül (<span class="key shift">SHIFT</span> <span class="key">)</span>) koy; 4 bölgeyi (\(\pm\pi\)) sıfır hatayla verir!</li>
        </ol>
      </div>
    </div>
  </div>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📖 ET3 Casio Modları &amp; Hızlı Tuş Referans Tablosu</div>
      <div style="font-size:13px;color:var(--text-muted)">Her işlem için tek tıkla yukarıdaki simülatörde canlı izle</div>
    </div>
    <span class="slide-badge">ET3 MOD HARİTASI</span>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>ET3 İşlemi</th>
          <th>Mod</th>
          <th>Tam Tuş Sırası</th>
          <th>Canlı Dene</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Kompleks \(H(f) = \frac{1}{1+j2\pi fRC}\)</strong></td>
          <td><code>CMPLX</code> (<code>MODE 2</code>)</td>
          <td><span class="key">□/□</span> <code>1</code> <span class="key">▼</span> <code>1 + 2</code> <span class="key">ENG</span> <span class="key shift">SHIFT</span> <span class="key">2</span> <span class="key">3</span> <span class="key eq">=</span></td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(0)">▶ Senaryo 0</button></td>
        </tr>
        <tr>
          <td><strong>4-Bölgeli Faz \(\varphi(f)\) (\(+\pi / -\pi\) dahil)</strong></td>
          <td><code>COMP</code> (<code>R</code>)</td>
          <td><span class="key shift">SHIFT</span> <span class="key">+</span> (<code>Pol(</code>) <code>Re</code> <span class="key shift">SHIFT</span> <span class="key">)</span> <code>Im</code> <span class="key">)</span> <span class="key eq">=</span></td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(1)">▶ Senaryo 1</button></td>
        </tr>
        <tr>
          <td><strong>RLC / Ex 4 / Butterworth Kökleri</strong></td>
          <td><code>EQN</code> (<code>MODE 5→3</code>)</td>
          <td><span class="key mode">MODE</span> <span class="key">5</span> <span class="key">3</span> → \(a\) <span class="key eq">=</span> \(b\) <span class="key eq">=</span> \(c\) <span class="key eq">=</span></td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(2)">▶ Senaryo 2</button></td>
        </tr>
        <tr>
          <td><strong>PBZ Zuhaltemethode (\(A_i\) Doğrulama)</strong></td>
          <td><code>COMP/CMPLX</code></td>
          <td>İfadeyi <code>ALPHA )</code> (<code>X</code>) ile yaz → <span class="key">CALC</span> → \(p_{P,i}\) <span class="key eq">=</span></td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(3)">▶ Senaryo 3</button></td>
        </tr>
        <tr>
          <td><strong>Katsayı Karşılaştırma / OpAmp 2×2</strong></td>
          <td><code>EQN</code> (<code>MODE 5→1</code>)</td>
          <td><span class="key mode">MODE</span> <span class="key">5</span> <span class="key">1</span> → \(a_n X + b_n Y = c_n\) katsayıları</td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(4)">▶ Senaryo 4</button></td>
        </tr>
        <tr>
          <td><strong>Fourier \(S_p(k)\) &amp; Parseval Sayısal Kontrol</strong></td>
          <td><code>COMP</code> (<code>R</code>)</td>
          <td><span class="key">∫dx</span> → alt sınır → <span class="key">▲</span> üst sınır → ifade(<code>X</code>) <span class="key eq">=</span></td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(5)">▶ Senaryo 5</button></td>
        </tr>
        <tr>
          <td><strong>RAD ↔ DEG Geçişi</strong></td>
          <td>Hepsi</td>
          <td><span class="key shift">SHIFT</span> <span class="key mode">MODE</span> → <span class="key">4</span> (<code>Rad</code>) veya <span class="key">3</span> (<code>Deg</code>)</td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(6)">▶ Senaryo 6</button></td>
        </tr>
        <tr>
          <td><strong>Polar ↔ Kartezyen &amp; Eşlenik</strong></td>
          <td><code>CMPLX</code></td>
          <td><span class="key shift">SHIFT</span> <span class="key">2</span> → <code>1:arg 2:Conjg 3:▶r∠θ 4:▶a+bi</code></td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(7)">▶ Senaryo 7</button></td>
        </tr>
        <tr>
          <td><strong>Bode dB &amp; PN Faz Açısı (V10)</strong></td>
          <td><code>COMP</code> (<code>R</code>)</td>
          <td><code>2 0</code> <span class="key">log</span> → <code>|H|</code> veya <span class="key shift">SHIFT</span> <span class="key">+</span> <code>Pol(ΔRe, ΔIm)</code></td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(8)">▶ Senaryo 8</button></td>
        </tr>
        <tr>
          <td><strong>IIR \(|H_a(f)|\) &amp; DFT \(W_M^{nk}\) (V12)</strong></td>
          <td><code>CMPLX</code> (<code>R</code>)</td>
          <td><code>1 − b·e^(-j2πf)</code> ve <span class="key shift">SHIFT</span> <span class="key">(-)</span> açılı \(W_M\) vektörü</td>
          <td><button type="button" class="btn-mini" onclick="openCasioScenario(9)">▶ Senaryo 9</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-et3-casio" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
