window.HM3_UK_SECTIONS = window.HM3_UK_SECTIONS || {};

/* ============================================================================
   SECTION 9: ÜBUNGSBLATT 6 (16.11.2026 — TEIL A: A21–A24 + TEIL B KGÜ: B13–B15)
   ============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b6'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">Übungsblatt 6 • WiSe 2026/27 (16.11.2026)</span>
    <span class="hero-tag">Teil A: A21–A24 (Globalübung)</span>
    <span class="hero-tag">Teil B: B13–B15 (KGÜ • 16.11–20.11.2026)</span>
    <span class="hero-tag">Hesap Makinesiz • 7 Tam Çözüm</span>
  </div>
  <h1>Übungsblatt 6 — Fubini Sınırları, Cavalieri, 2B Normalbereiche, 2B Stokes &amp; Schwerpunkt</h1>
  <p>Çok katlı integraller ve düzlemde integral teoremleri sahneye çıkıyor! <strong>Teil A</strong>'da Fubini teoreminin ne zaman <em>bozulduğunu</em> (<strong>A21</strong>), Cavalieri ilkesiyle keyfi tabanlı koni hacmini \(\frac{1}{3}\operatorname{Area}(A)h\) olarak kanıtlamayı (<strong>A22</strong>), bir 2B bölgeyi hem \(y\)-dış hem \(x\)-dış Normalbereich olarak kurmayı (<strong>A23</strong>) ve üçgen üzerinde doğrudan eğri integrali ile <strong>2B Stokes (Green)</strong> eşleşmesini (<strong>A24</strong>) adım adım çözeceğiz. <strong>Teil B (KGÜ)</strong>'de ise akıllı Fubini sıra değişimi (<strong>B13</strong>), parabol diliminin ağırlık merkezi (<strong>B14</strong>) ve kutupsal koordinatsız 4 parçalı halka integrali (<strong>B15</strong>) seni bekliyor!</p>
</div>

<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
  <div class="sub-jump" style="margin:0" aria-label="Übungsblatt 6 hızlı atlama çubuğu">
    <a href="#auf-a21">A 21</a>
    <a href="#auf-a22">A 22</a>
    <a href="#auf-a23">A 23</a>
    <a href="#auf-a24">A 24</a>
    <a href="#auf-b13">B 13</a>
    <a href="#auf-b14">B 14</a>
    <a href="#auf-b15">B 15</a>
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
    <a class="btn-mini" href="../index.html#sec-hm3-k3-mehrfach">Skript Kap. 3–4 →</a>
    <a class="btn-mini" href="../izlenecekler/index.html#k3">İlgili Videolar (K03–K04) →</a>
    <a class="btn-mini" href="../../strategies/index.html?course=homa3&amp;topic=hm3-k3">Reçeteler →</a>
    <button class="done-toggle" data-done="sec-huk-b6" type="button">☐ Blatt 6 Tamamlandı</button>
  </div>
</div>

<div class="blatt-divider">Teil A — Globalübung (Aufgabe A 21 – A 24)</div>

<!-- ==================== AUFGABE A 21 ==================== -->
<div class="aufgabe-card" id="auf-a21">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 21 — Grenzen des Satzes von Fubini</div>
    </div>
    <span class="page-ref">Blatt 6 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Sürekli fonksiyon \(f : [0,1] \times [0,\infty) \to \mathbb{R}\), \(f(x,y) = (2 - xy)\,x y\,e^{-xy}\) veriliyor.<br>
    <strong>(a)</strong> \(\displaystyle\int_0^1 \left(\int_0^\infty f(x,y)\,dy\right)dx\) değerini hesaplayınız.<br>
    <strong>(b)</strong> \(\displaystyle\int_0^\infty \left(\int_0^1 f(x,y)\,dx\right)dy\) değerini hesaplayınız ve iki sonucu karşılaştırınız.<br>
    <strong>(c)</strong> Bunun derste işlenen <span class="de-term" data-tr="Fubini Teoremi (İntegral sırasının değiştirilebilmesi)">Satz von Fubini</span> (Satz 3.9) ile neden bir çelişki oluşturmadığını açıklayınız.</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Rolü</th></tr></thead>
      <tbody>
        <tr><td>\(f(x,y)\)</td><td>Integrand auf \([0,1]\times[0,\infty)\)</td><td>Yarı sonsuz şerit üzerinde sürekli fonksiyon</td><td>Hem \(x\)'e hem \(y\)'ye göre açık ilkeli var</td></tr>
        <tr><td>\([0,1]\times[0,\infty)\)</td><td>Unbeschränkter Bereich</td><td>Sınırsız tanım bölgesi</td><td>Satz 3.9'un kompakt dikdörtgen şartını bozar</td></tr>
        <tr><td>\(\iint |f|\,d(x,y)\)</td><td>Absolute Integrierbarkeit</td><td>Mutlak integrallenebilirlik</td><td>\(+\infty\) çıkar (işaret değişimi iptali!)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): İç y-İntegralini Açık İlkel İle Hesapla">
      Önce \(f(x,y) = (2xy - x^2 y^2)e^{-xy}\) ifadesinin \(y\)'ye göre tam türev olduğunu fark edelim. Çarpım kuralıyla kontrol edelim:
      \[ \frac{\partial}{\partial y}\!\Big(x y^2 e^{-xy}\Big) = x\cdot 2y\,e^{-xy} + x y^2\cdot(-x)e^{-xy} = (2xy - x^2 y^2)e^{-xy} = (2 - xy)xy\,e^{-xy} = f(x,y)! \]
      Şimdi her sabit \(x \in [0,1]\) için iki durumu ayrı yazalım:
      <ul>
        <li><strong>\(x = 0\) için:</strong> Her \(y \ge 0\) için \(f(0,y) = 0 \implies \int_0^\infty f(0,y)\,dy = 0\).</li>
        <li><strong>\(x \in (0, 1]\) için:</strong> Has olmayan integrali üst sınır \(R \to \infty\) limiti olarak yazalım (\(x > 0\) olduğundan üstel \(e^{-xR}\) polinom \(R^2\)'yi ezer: \(\lim_{R\to\infty} R^2 e^{-xR} = 0\)):
          \[ \int_0^\infty f(x,y)\,dy = \lim_{R\to\infty}\Big[x y^2 e^{-xy}\Big]_{y=0}^{y=R} = \lim_{R\to\infty}\bigl(x R^2 e^{-xR}\bigr) - 0 = 0. \]
        </li>
      </ul>
      Dolayısıyla her \(x \in [0,1]\) için iç integral \(0\) olduğundan dış integral:
      \[ \int_0^1 \left(\int_0^\infty f(x,y)\,dy\right)dx = \int_0^1 0\,dx = \mathbf{0}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((x y^2 e^{-xy})_y = f(x,y)\) ilkelini görerek \(y\)'ye göre has olmayan integrali kısmi integrasyona bile girmeden tek hamlede sıfır bulduk (alternatif olarak \(u=xy \implies dy = du/x\) ile \(\frac{1}{x}\int_0^\infty (2u-u^2)e^{-u}du = \frac{1}{x}(2\cdot 1! - 2!) = 0\)).</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): İç x-İntegrali &amp; Dış y-İntegrali (Sonuç = 1!)">
      Bu kez \(f(x,y)\) ifadesinin \(x\)'e göre tam türevini görelim (simetrik yapı!):
      \[ \frac{\partial}{\partial x}\!\Big(x^2 y e^{-xy}\Big) = 2xy\,e^{-xy} + x^2 y\cdot(-y)e^{-xy} = (2xy - x^2 y^2)e^{-xy} = f(x,y)! \]
      Her sabit \(y \in [0,\infty)\) için \(x \in [0,1]\) aralığında iç integrali alalım:
      \[ \int_0^1 f(x,y)\,dx = \Big[x^2 y e^{-xy}\Big]_{x=0}^{x=1} = \bigl(1^2\cdot y e^{-1\cdot y}\bigr) - \bigl(0^2\cdot y e^{0}\bigr) = y e^{-y}. \]
      Şimdi dış \(y\)-integralini kısmi integrasyonla (\(u = y \implies u'=1\), \(v' = e^{-y} \implies v = -e^{-y}\)) hesaplayalım:
      \[ \begin{aligned} \int_0^\infty y e^{-y}\,dy &= \lim_{R\to\infty}\left(\Big[-y e^{-y}\Big]_0^R + \int_0^R e^{-y}\,dy\right) = \lim_{R\to\infty}\Big[-(y+1)e^{-y}\Big]_0^R \\ &= \lim_{R\to\infty}\Big(-(R+1)e^{-R}\Big) - \bigl(-(0+1)e^0\bigr) = 0 - (-1) = \mathbf{1}! \end{aligned} \]
      <strong>Karşılaştırma:</strong> (a) şıkkında <strong>\(0\)</strong>, (b) şıkkında <strong>\(1\)</strong> bulduk — yani \(\mathbf{0 \neq 1}\), iki tekrarlı integral birbirine <strong>EŞİT DEĞİLDİR!</strong>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı fonksiyonun \(x\) ve \(y\) simetrisinden faydalanıp ikinci ilkelin \(x^2 y e^{-xy}\) olduğunu gördük; \(x=1\) sınırından geriye \(y e^{-y}\) pozitif kütlesi kaldı ve toplamı \(1\) verdi!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (c): Neden Fubini (Satz 3.9) İle Çelişmez? (+ Mutlak İntegral = ∞ Kanıtı)">
      İki derin neden vardır — ikisini de sınav kağıdında netçe yazmalısın:
      <ol style="margin:6px 0 0 18px;line-height:1.7">
        <li><strong>Kompakt Dikdörtgen Şartı İhlali (Skript Satz 3.9):</strong> Derste işlenen Fubini Teoremi (Satz 3.9 — kompakt dikdörtgen \([a,b]\times[c,d]\) üzerinde sürekli \(f\) için \(\int_a^b(\int_c^d f\,dy)dx = \int_c^d(\int_a^b f\,dx)dy\)) yalnızca <strong>sınırlı ve kapalı</strong> dikdörtgenler \([a,b]\times[c,d]\) için geçerlidir! Buradaki \([0,1]\times[0,\infty)\) bölgesi \(y\) yönünde <strong>sınırsızdır</strong> (uneigentliches Integral).</li>
        <li><strong>Genelleştirilmiş Fubini Şartı da Bozulur (\(\iint |f| = \infty\)):</strong> Sınırsız bölgelerde sıra değişiminin geçerli olması için \(\iint |f(x,y)|\,d(x,y) < \infty\) (mutlak integrallenebilirlik) gerekir. \(x \in (0,1]\) için \(u = xy \implies dy = \frac{du}{x}\) koyarsak (\(u \in [0,2]\)'de \(2-u \ge 0\), \(u \in [2,\infty)\)'da \(2-u \le 0\)):
          \[ \begin{aligned} \int_0^\infty |f(x,y)|\,dy &= \frac{1}{x}\int_0^\infty |(2-u)u|\,e^{-u}\,du \\ &= \frac{1}{x}\left(\int_0^2 (2u-u^2)e^{-u}\,du + \int_2^\infty (u^2-2u)e^{-u}\,du\right) \\ &= \frac{1}{x}\left(\Big[u^2 e^{-u}\Big]_0^2 + \Big[-u^2 e^{-u}\Big]_2^\infty\right) = \frac{4e^{-2} + 4e^{-2}}{x} = \frac{8e^{-2}}{x}. \end{aligned} \]
          Bunu \(x \in (0,1]\) üzerinde integre edince:
          \[ \int_0^1 \left(\int_0^\infty |f(x,y)|\,dy\right)dx = 8e^{-2}\int_0^1 \frac{1}{x}\,dx = 8e^{-2}\lim_{\varepsilon\to 0^+}\Big[\ln x\Big]_\varepsilon^1 = \mathbf{+\infty}! \]
        </li>
      </ol>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((2-xy)\) ifadesi \(xy=2\) hiperbolünde işaret değiştirir: pozitif bölgenin hacmi \(+\infty\), negatif bölgenin hacmi \(-\infty\)'dur! Tıpkı şartlı yakınsak serilerde terim sırası değiştirilince toplamın değişmesi gibi, burada da \(\infty - \infty\) belirsizliği integral sırasına göre \(0\) veya \(1\) vermektedir.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(f(x,y)\) fonksiyonu \(0 < xy < 2\) bölgesinde pozitif, \(xy > 2\) bölgesinde negatiftir. Her sabit \(x>0\) dikey çizgisinde pozitif ve negatif alanlar tam olarak birbirini sıfırlar (\(\int_0^\infty f\,dy = 0\)); ancak \(x \to 0^+\) kenarında pozitif tepe \(y = (2-\sqrt{2})/x \to \infty\) sonsuza kaçar! Yatay kesitlerde önce \(x \in [0,1]\) toplandığında bu kaçan kütle yakalanır ve \(1\) kalır.
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Fubini Karşı-Örnek &amp; Önkoşul Soruları</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Her iki tekrarlı integrali ayrı ayrı hesapla (genellikle \(F_y = f\) veya \(G_x = f\) şeklinde temiz bir tam türev gizlidir!).</li>
      <li>Sonuçlar farklı çıkarsa iki gerekçeyi birden yaz: (i) Bölge <strong>kompakt/sınırlı değil</strong> (Satz 3.9 uygulanamaz), (ii) \(\iint |f| = \infty\) (mutlak integrallenebilir değil).</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 21 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(g(x,y) = (1 - xy)e^{-xy}\) fonksiyonu için \([0,1]\times[0,\infty)\) üzerinde (1) \(\int_0^1 (\int_0^\infty g\,dy)\,dx\) ve (2) \(\int_0^\infty (\int_0^1 g\,dx)\,dy\) integrallerini hesapla. Fubini burada bozulur mu?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: y-İlkeli</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: x-İlkeli</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Sınır Kontrolü</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\frac{\partial}{\partial y}(y e^{-xy}) = e^{-xy} - xy e^{-xy} = (1-xy)e^{-xy}\)!</div>
    <div class="hint-panel" data-hint-panel="2">\(\frac{\partial}{\partial x}(x e^{-xy}) = e^{-xy} - xy e^{-xy} = (1-xy)e^{-xy}\)!</div>
    <div class="hint-panel" data-hint-panel="3">\(x>0\) için \([y e^{-xy}]_0^\infty = 0\) çıkarken, diğer sırada \([x e^{-xy}]_0^1 = e^{-y}\) çıkar ve \(\int_0^\infty e^{-y}dy = 1\) olur!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      1) \(x=0\)'da \(g(0,y)=1\) (tek nokta \(x=0\) dış integralin değerini değiştirmez); her \(x\in(0,1]\) için:
      \[ \int_0^\infty (1-xy)e^{-xy}\,dy = \Big[y e^{-xy}\Big]_{y=0}^{y\to\infty} = 0 - 0 = 0 \implies \int_0^1 0\,dx = \mathbf{0}. \]
      2) Her \(y \ge 0\) için:
      \[ \int_0^1 (1-xy)e^{-xy}\,dx = \Big[x e^{-xy}\Big]_{x=0}^{x=1} = e^{-y} - 0 = e^{-y} \implies \int_0^\infty e^{-y}\,dy = \Big[-e^{-y}\Big]_0^\infty = \mathbf{1}. \]
      Sonuç \(0 \neq 1\)! Yine bölge sınırsız ve \(\int_0^1\int_0^\infty |g|\,dy\,dx = \int_0^1 \frac{2e^{-1}}{x}\,dx = \infty\) olduğundan Fubini şartları bozulur ✓!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 22 ==================== -->
<div class="aufgabe-card" id="auf-a22">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 22 — Cavalierisches Prinzip: Kegel mit beliebiger Grundfläche</div>
    </div>
    <span class="page-ref">Blatt 6 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(A \subset \mathbb{R}^2\), \(\operatorname{Area}(A) > 0\) alanlı düzenli bir bölge (<span class="de-term" data-tr="Düzenli 2B bölge (Normalbereich birleşimi)">regulärer Bereich</span>) ve \(h > 0\) olsun. Tabanı \(A \times \{0\}\) ve tepe noktası \((0,0,h)\) olan genel koni şu şekilde veriliyor:</p>
    \[ K(A,h) = \Big\{\big((1-t)a_1,\; (1-t)a_2,\; t h\big) : (a_1, a_2) \in A,\; t \in [0,1]\Big\}. \]
    <p><strong>(a)</strong> \(z_0 \in [0,h]\) için \(K(A,h) \cap \{(x,y,z_0)^\top : x,y\in\mathbb{R}\}\) kesitini ve alanını \(z_0\)'a bağlı olarak belirleyiniz.<br>
    <strong>(b)</strong> <span class="de-term" data-tr="Cavalieri İlkesi (Hacim = kesit alanlarının integrali)">Cavalierisches Prinzip</span> (Satz 3.15) ile \(\operatorname{vol}(K(A,h)) = \dfrac{1}{3}\operatorname{Area}(A)\,h\) formülünü kanıtlayınız.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 215" width="640" height="215" role="img" aria-label="Genel tabanlı koni K(A,h) ve z0 yüksekliğindeki küçültülmüş kesit S(z0)">
      <line x1="80" y1="185" x2="80" y2="20" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="68" y="26" font-size="11.5" font-weight="800" fill="var(--text)">z</text>
      <!-- Base A at z=0 -->
      <ellipse cx="220" cy="175" rx="95" ry="26" fill="var(--rwth-blue)" fill-opacity="0.16" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="220" y="180" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Taban A (z = 0, Alan = Area(A))</text>
      <!-- Apex -->
      <circle cx="220" cy="34" r="4.5" fill="var(--accent-red)" />
      <text x="232" y="38" font-size="11.5" font-weight="800" fill="var(--accent-red)">Tepe (0, 0, h)</text>
      <!-- Cone edges -->
      <line x1="125" y1="175" x2="220" y2="34" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <line x1="315" y1="175" x2="220" y2="34" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <!-- Slice at z0 -->
      <ellipse cx="220" cy="105" rx="48" ry="13" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2.4" />
      <line x1="74" y1="105" x2="172" y2="105" stroke="var(--accent-amber)" stroke-width="1.4" stroke-dasharray="4,3" />
      <text x="66" y="109" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--accent-amber)">z₀</text>
      <text x="66" y="38" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text-muted)">h</text>
      <text x="66" y="179" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text-muted)">0</text>
      <!-- Right info box -->
      <rect x="360" y="34" width="262" height="148" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="491" y="60" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-amber)">Ölçekleme Faktörü λ = 1 − z₀/h</text>
      <text x="491" y="86" text-anchor="middle" font-size="11.5" fill="var(--text)">Kesit: S(z₀) = (1 − z₀/h) · A</text>
      <text x="491" y="110" text-anchor="middle" font-size="11.5" fill="var(--text)">2B Alan: Area(λA) = λ² · Area(A)</text>
      <text x="491" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">A(z₀) = (1 − z₀/h)² · Area(A)</text>
      <text x="491" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">vol = ∫₀ʰ A(z₀) dz₀ = ⅓ Area(A)·h</text>
    </svg>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>Sembol</th><th>Orijinal Adı</th><th>Türkçe Anlamı</th><th>Değer</th></tr></thead>
      <tbody>
        <tr><td>\(t \in [0,1]\)</td><td>Höhenparameter</td><td>Yükseklik parametresi</td><td>\(z_0 = t h \iff t = z_0/h\)</td></tr>
        <tr><td>\(\lambda = 1 - \frac{z_0}{h}\)</td><td>Skalierungsfaktor</td><td>Benzerlik küçültme katsayısı</td><td>\(z_0=0 \Rightarrow 1,\; z_0=h \Rightarrow 0\)</td></tr>
        <tr><td>\(S(z_0)\)</td><td>Querschnitt auf Höhe \(z_0\)</td><td>\(z = z_0\) yatay düzlem kesiti</td><td>\(\lambda A \times \{z_0\}\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): z = z₀ Kesit Kümesini Bul">
      Bir \((x,y,z_0)^\top\) noktasının \(K(A,h)\) içinde olması için öyle bir \((a_1, a_2) \in A\) ve \(t \in [0,1]\) bulunmalıdır ki:
      \[ x = (1-t)a_1, \qquad y = (1-t)a_2, \qquad z_0 = t h. \]
      Üçüncü denklemden \(t\) tek türlü belirlenir: \(t = \dfrac{z_0}{h}\) (ve \(z_0 \in [0,h] \implies t \in [0,1]\) otomatik sağlanır!). Buradan ölçekleme katsayısı \(\lambda := 1 - t = 1 - \dfrac{z_0}{h} \in [0,1]\) elde edilir. Dolayısıyla yatay kesit:
      \[ K(A,h) \cap \{(x,y,z_0)^\top : x,y \in \mathbb{R}\} = \Big\{\big(\lambda a_1,\; \lambda a_2,\; z_0\big)^\top : (a_1, a_2) \in A\Big\} = \left(\left(1 - \frac{z_0}{h}\right) A\right) \times \{z_0\}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(z_0\) sabitlendiğinde parametre \(t = z_0/h\) kilitlenir; geriye kalan \((x,y)\) koordinatları, taban bölgesi \(A\)'nın tam olarak \(\lambda = 1 - z_0/h\) oranında küçültülmüş bir kopyasıdır!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): 2B Ölçeklemede Alan Neden λ² İle Çarpılır?">
      \(\lambda = 0\) (\(z_0 = h\), tepe noktası) iken kesit tek noktadır \(\{(0,0,h)\}\), alanı \(0 = 0^2\operatorname{Area}(A)\).<br>
      \(\lambda > 0\) iken \(A\)'nın parçası olan herhangi bir Normalbereich \(A_j = \{(u,v) : c \le u \le d,\; \alpha(u) \le v \le \beta(u)\}\) üzerinde \(\lambda A_j\) kümesi \(x = \lambda u \iff u = x/\lambda\) ve \(y = \lambda v\) ile şuna dönüşür:
      \[ \lambda A_j = \left\{(x,y) : \lambda c \le x \le \lambda d,\; \lambda\alpha\!\left(\frac{x}{\lambda}\right) \le y \le \lambda\beta\!\left(\frac{x}{\lambda}\right)\right\}. \]
      İç \(y\)-integralini alıp ardından \(u = \frac{x}{\lambda} \implies x = \lambda u,\; dx = \lambda\,du\) değişken değiştirmesini uygulayalım (sınırlar \(x = \lambda c \mapsto u = c\), \(x = \lambda d \mapsto u = d\)):
      \[ \begin{aligned} \operatorname{Area}(\lambda A_j) &= \int_{\lambda c}^{\lambda d}\left[\lambda\beta\!\left(\frac{x}{\lambda}\right) - \lambda\alpha\!\left(\frac{x}{\lambda}\right)\right]dx \\ &= \lambda\int_c^d \bigl(\beta(u) - \alpha(u)\bigr)\cdot(\lambda\,du) = \lambda^2 \int_c^d \bigl(\beta(u) - \alpha(u)\bigr)\,du = \lambda^2\operatorname{Area}(A_j). \end{aligned} \]
      \(A\) sonlu sayıda Normalbereich'in birleşimi olduğundan (Bem. 3.20) tüm parçalar toplanır ve her \(z_0 \in [0,h]\) için:
      \[ \operatorname{Area}\!\big(S(z_0)\big) = \left(1 - \frac{z_0}{h}\right)^2 \operatorname{Area}(A). \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 2 boyutta hem \(x\) hem \(y\) uzunluğu \(\lambda\) katına çıktığı için alan \(\lambda\cdot\lambda = \lambda^2\) katına çıkar — bunu 1D Normalbereich integrali ve tek değişkenli \(x=\lambda u\) dönüşümüyle tamamen temel analizden (Transformationssatz bile kullanmadan!) ispatladık.</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Cavalieri İlkesi İle Hacim Formülü (1/3)·Area(A)·h">
      Skript Satz 3.15 (Cavalieri İlkesi: \(z \in [a,b]\) kesit alanları \(A(z)\) biliniyorsa \(\operatorname{vol}(K) = \int_a^b A(z)\,dz\)) uygulayalım:
      \[ \operatorname{vol}(K(A,h)) = \int_0^h \operatorname{Area}\!\big(S(z_0)\big)\,dz_0 = \operatorname{Area}(A)\int_0^h \left(1 - \frac{z_0}{h}\right)^2 dz_0. \]
      Şimdi \(w = 1 - \dfrac{z_0}{h}\) koyalım: \(\dfrac{dw}{dz_0} = -\dfrac{1}{h} \implies dz_0 = -h\,dw\). Sınırlar: \(z_0 = 0 \mapsto w = 1\), \(z_0 = h \mapsto w = 0\):
      \[ \begin{aligned} \operatorname{vol}(K(A,h)) &= \operatorname{Area}(A)\int_1^0 w^2\,(-h\,dw) = h\,\operatorname{Area}(A)\int_0^1 w^2\,dw \\ &= h\,\operatorname{Area}(A)\left[\frac{w^3}{3}\right]_0^1 = h\,\operatorname{Area}(A)\left(\frac{1}{3} - 0\right) = \mathbf{\frac{1}{3}\operatorname{Area}(A)\,h} \;\checkmark! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Koninin taban şekli ne olursa olsun (daire, kare, üçgen, kalp, yıldız...) kesit alanı hep \((1-z_0/h)^2\operatorname{Area}(A)\) olduğu için \(\frac{1}{3}\) çarpanı evrenseldir!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Özel durumlar: (1) Daire taban \(A = B_r(0)\) için \(\operatorname{Area}(A) = \pi r^2 \implies \operatorname{vol} = \frac{1}{3}\pi r^2 h\) (klasik dairesel koni ✓); (2) Kare taban \([0,a]^2\) için \(\operatorname{vol} = \frac{1}{3}a^2 h\) (piramit ✓); (3) Birim kontrolü: \([\text{alan}]\cdot[\text{uzunluk}] = m^2\cdot m = m^3\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Cavalieri İle 3B Hacim Hesabı</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Cismi \(z = z_0\) (veya en simetrik eksen) boyunca yatay dilimle ve kesit kümesi \(S(z_0)\)'ı yaz.</li>
      <li>Kesit alanını \(A(z_0)\) olarak ifade et (benzer şekillerde \(\lambda^2\) ölçekleme yasasını kullan!).</li>
      <li>\(\operatorname{vol}(K) = \int_{z_{\min}}^{z_{\max}} A(z_0)\,dz_0\) tek değişkenli integralini al.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 22 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Aynı \(K(A,h)\) konisi \(z = \frac{h}{2}\) yüksekliğinden yatay olarak kesiliyor (kesik koni / <span class="de-term" data-tr="Kesik koni">Kegelstumpf</span>: \(0 \le z \le \frac{h}{2}\)). Cavalieri ile alt yarıdaki kesik koninin hacminin, tüm koninin hacminin yüzde kaçı (hangi kesri) olduğunu hesapla!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: İntegral Sınırları</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Üst Parça Kısayolu</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Kesir</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Alt parça \(z_0 \in [0, h/2]\) için \(\int_0^{h/2} (1 - z_0/h)^2 \operatorname{Area}(A)\,dz_0\) integralini al!</div>
    <div class="hint-panel" data-hint-panel="2">Üst parça \(z_0 \in [h/2, h]\) kendi başına yüksekliği \(h/2\) ve taban alanı \(\frac{1}{4}\operatorname{Area}(A)\) olan küçük bir konidir!</div>
    <div class="hint-panel" data-hint-panel="3">Üst parça toplam hacmin \((1/2)^3 = 1/8\)'idir; o hâlde alt parça \(1 - \frac{1}{8} = \frac{7}{8}\) (%87,5)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(w = 1 - \frac{z_0}{h} \implies dz_0 = -h\,dw\). Sınırlar: \(z_0=0 \mapsto w=1\), \(z_0 = \frac{h}{2} \mapsto w = \frac{1}{2}\):
      \[ \operatorname{vol}_{\text{alt}} = \operatorname{Area}(A)\cdot h\int_{1/2}^1 w^2\,dw = \operatorname{Area}(A)\,h\left[\frac{w^3}{3}\right]_{1/2}^1 = \frac{1}{3}\operatorname{Area}(A)\,h\left(1 - \frac{1}{8}\right) = \mathbf{\frac{7}{8}}\operatorname{vol}(K(A,h))! \]
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 23 ==================== -->
<div class="aufgabe-card" id="auf-a23">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 23 — Integration über Normalbereiche</div>
    </div>
    <span class="page-ref">Blatt 6 • S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(G = \{(x,y) \in \mathbb{R}^2 : 0 \le y \le 1,\; y \le x \le 1 + y^2\}\) bölgesi veriliyor.<br>
    <strong>(a)</strong> \(G\) bölgesini çiziniz ve \(G\)'yi \(x\) dış integrasyon değişkeni olacak şekilde Normalbereich'lerin birleşimi olarak ifade ediniz.<br>
    <strong>(b)</strong> \(\displaystyle\int_G x^2 y\,d(x,y)\) integralini hesaplayınız.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 230" width="640" height="230" role="img" aria-label="G bölgesi çizimi: 0 <= y <= 1, y <= x <= 1+y^2 ve x=1 dikey ayrımıyla G1 U G2">
      <!-- Coordinate axes (origin at 70, 190; scale 140px per unit) -->
      <line x1="45" y1="190" x2="395" y2="190" stroke="var(--text)" stroke-width="1.5" />
      <line x1="70" y1="208" x2="70" y2="20" stroke="var(--text)" stroke-width="1.5" />
      <text x="398" y="194" font-size="12" font-weight="800" fill="var(--text)">x</text>
      <text x="64" y="18" font-size="12" font-weight="800" fill="var(--text)">y</text>

      <!-- G1 triangle: (0,0)-(1,0)-(1,1) -> (70,190)-(210,190)-(210,50) -->
      <polygon points="70,190 210,190 210,50" fill="var(--rwth-blue)" fill-opacity="0.22" stroke="none" />
      <!-- G2 region: x in [1,2], sqrt(x-1) <= y <= 1 -->
      <!-- path from (1,0)=(210,190) along x=1+y^2 to (2,1)=(350,50) then left to (1,1)=(210,50) then down to (210,190) -->
      <path d="M 210 190 Q 210 120, 245 120 Q 280 120, 350 50 L 210 50 Z" fill="var(--accent-purple)" fill-opacity="0.20" stroke="none" />
      <!-- Exact curve x = 1 + y^2: y=0:(1,0)=(210,190), y=0.25:(1.0625,0.25)=(218.75,155), y=0.5:(1.25,0.5)=(245,120), y=0.75:(1.5625,0.75)=(288.75,85), y=1:(2,1)=(350,50) -->
      <polyline points="70,190 210,50 350,50" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <polyline points="210,190 218.8,155 245,120 288.8,85 350,50" fill="none" stroke="var(--accent-purple)" stroke-width="2.6" />
      <line x1="70" y1="190" x2="210" y2="190" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <!-- Vertical split line x = 1 -->
      <line x1="210" y1="36" x2="210" y2="196" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,3" />
      <text x="210" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">x = 1</text>
      <text x="350" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">2</text>
      <text x="58" y="54" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">1</text>
      <text x="155" y="155" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">G₁</text>
      <text x="242" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">G₂</text>
      <text x="115" y="112" font-size="11" font-weight="800" fill="var(--rwth-blue)">y = x</text>
      <text x="292" y="132" font-size="11" font-weight="800" fill="var(--accent-purple)">x = 1 + y²</text>
      <text x="292" y="146" font-size="10.5" font-weight="700" fill="var(--accent-purple)">(y = √(x−1))</text>

      <!-- Summary Panel -->
      <rect x="412" y="28" width="214" height="168" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="519" y="52" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">İki Gösterim Karşılaştırması</text>
      <text x="424" y="76" font-size="11" font-weight="800" fill="var(--accent-green)">y-dış (Tek parça ✓):</text>
      <text x="424" y="93" font-size="10.8" fill="var(--text)">0 ≤ y ≤ 1, y ≤ x ≤ 1 + y²</text>
      <text x="424" y="118" font-size="11" font-weight="800" fill="var(--accent-red)">x-dış (2 parça: G₁ ∪ G₂):</text>
      <text x="424" y="136" font-size="10.8" fill="var(--rwth-blue)">G₁: 0 ≤ x ≤ 1, 0 ≤ y ≤ x</text>
      <text x="424" y="154" font-size="10.8" fill="var(--accent-purple)">G₂: 1 ≤ x ≤ 2, √(x−1) ≤ y ≤ 1</text>
      <text x="519" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">İkisi de = 67 / 120 ✓</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Sınır Eğrilerini Çiz &amp; x = 1 Noktasında Böl">
      Verilen eşitsizlikler \(0 \le y \le 1\) ve \(y \le x \le 1 + y^2\):
      <ul>
        <li>Sol sınır doğrusu: \(x = y\) (yani \(y = x\)), \((0,0)\)'dan \((1,1)\)'e gider.</li>
        <li>Sağ sınır parabolü: \(x = 1 + y^2\) (yani \(y \ge 0\) için \(y = \sqrt{x-1}\)), \((1,0)\)'dan \((2,1)\)'e gider.</li>
        <li>Alt kenar \(y = 0\) üzerinde \(x \in [0, 1]\); üst kenar \(y = 1\) üzerinde \(x \in [1, 2]\).</li>
      </ul>
      Şimdi \(x\)'i dış değişken yapıp dikey çizgilerle tarayalım! Dikey çizginin tabanı ve tavanı <strong>\(x = 1\)</strong> hizasında kural değiştirir:
      <ul>
        <li><strong>\(0 \le x \le 1\) aralığında:</strong> Alt sınır \(y = 0\) (\(x\)-ekseni), üst sınır \(y = x\) doğrusu!</li>
        <li><strong>\(1 \le x \le 2\) aralığında:</strong> Alt sınır \(y = \sqrt{x-1}\) parabolü, üst sınır \(y = 1\) doğrusu!</li>
      </ul>
      Dolayısıyla \(G = G_1 \cup G_2\) (içleri ayrık iki Typ-II Normalbereich):
      \[ G_1 = \{(x,y)\in\mathbb{R}^2 : 0 \le x \le 1,\; 0 \le y \le x\}, \qquad G_2 = \{(x,y)\in\mathbb{R}^2 : 1 \le x \le 2,\; \sqrt{x-1} \le y \le 1\}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(x = 1\)'de hem tavan (doğrudan \(y=1\)'e) hem taban (\(y=0\)'dan \(y=\sqrt{x-1}\)'e) değiştiği için \(x\)-dış gösterimde bölge mecburen iki Normalbereich'e bölünür.</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): En Kısa Yol — y-Dış Tek İntegralle Hesap">
      Verilen \(y\)-dış gösterimi tek parça olduğu için (Satz 3.18 — Normalbereich integrali) en hızlı yoldur! Önce iç \(x\)-integralini alalım (\(y\) sabit):
      \[ \int_y^{1+y^2} x^2 y\,dx = y\left[\frac{x^3}{3}\right]_{x=y}^{x=1+y^2} = \frac{y}{3}\Bigl((1 + y^2)^3 - y^3\Bigr). \]
      Binom açılımıyla \((1 + y^2)^3 = 1 + 3y^2 + 3y^4 + y^6\) yazıp \(y\) ile çarpalım:
      \[ y\Bigl((1 + y^2)^3 - y^3\Bigr) = y\bigl(1 + 3y^2 - y^3 + 3y^4 + y^6\bigr) = y + 3y^3 - y^4 + 3y^5 + y^7. \]
      Şimdi \(y \in [0, 1]\) üzerinde terim terim integre edelim:
      \[ \begin{aligned} \int_G x^2 y\,d(x,y) &= \frac{1}{3}\int_0^1 \bigl(y + 3y^3 - y^4 + 3y^5 + y^7\bigr)\,dy \\ &= \frac{1}{3}\left[\frac{y^2}{2} + \frac{3y^4}{4} - \frac{y^5}{5} + \frac{3y^6}{6} + \frac{y^8}{8}\right]_0^1 \\ &= \frac{1}{3}\left(\frac{1}{2} + \frac{3}{4} - \frac{1}{5} + \frac{1}{2} + \frac{1}{8}\right). \end{aligned} \]
      Ortak payda \(40\)'ta toplayalım (\(\frac{1}{2}+\frac{1}{2}=1=\frac{40}{40}\), \(\frac{3}{4}=\frac{30}{40}\), \(-\frac{1}{5}=-\frac{8}{40}\), \(\frac{1}{8}=\frac{5}{40}\)):
      \[ \int_G x^2 y\,d(x,y) = \frac{1}{3}\cdot\frac{40 + 30 - 8 + 5}{40} = \frac{1}{3}\cdot\frac{67}{40} = \mathbf{\frac{67}{120}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{2}+\frac{1}{2}=1\) toplamını önce birleştirip ortak paydayı \(40\) yaparak hesap makinesiz kesir hatasını sıfırladık!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (Sağlama): G₁ ∪ G₂ (x-Dış) İle Çift Doğrulama">
      Sınırlarımızın %100 doğru olduğunu kanıtlamak için \(G_1\) ve \(G_2\) üzerinde de hesaplayalım:
      <ul>
        <li><strong>\(G_1\) üzerinde:</strong>
          \[ \int_0^1 x^2\left(\int_0^x y\,dy\right)dx = \int_0^1 x^2\cdot\frac{x^2}{2}\,dx = \frac{1}{2}\left[\frac{x^5}{5}\right]_0^1 = \frac{1}{10}. \]
        </li>
        <li><strong>\(G_2\) üzerinde</strong> (\(\left[\frac{y^2}{2}\right]_{\sqrt{x-1}}^1 = \frac{1 - (x-1)}{2} = \frac{2-x}{2}\)):
          \[ \begin{aligned} \int_1^2 x^2\cdot\frac{2-x}{2}\,dx &= \frac{1}{2}\int_1^2 (2x^2 - x^3)\,dx = \frac{1}{2}\left[\frac{2x^3}{3} - \frac{x^4}{4}\right]_1^2 \\ &= \frac{1}{2}\left[\left(\frac{16}{3} - 4\right) - \left(\frac{2}{3} - \frac{1}{4}\right)\right] = \frac{1}{2}\left(\frac{4}{3} - \frac{5}{12}\right) = \frac{1}{2}\cdot\frac{11}{12} = \frac{11}{24}. \end{aligned} \]
        </li>
      </ul>
      Toplam (ortak payda \(120\)): \(\dfrac{1}{10} + \dfrac{11}{24} = \dfrac{12}{120} + \dfrac{55}{120} = \mathbf{\dfrac{67}{120}}\) ✓! İki yöntem noktasına kadar eşleşti!
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı integrali iki farklı Normalbereich gösterimiyle hesaplayıp \(67/120 = 67/120\) bulmak hem (a) şıkkındaki sınırların hem (b) şıkkındaki cebirin mutlak sağlamasıdır.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(G\)'nin alanı \(\int_0^1 (1+y^2-y)\,dy = 1 + \frac{1}{3} - \frac{1}{2} = \frac{5}{6} \approx 0{,}833\). Bölge içinde \(0 \le x^2 y \le 4\) ve ortalama \(x\approx 1, y\approx 0{,}55\) civarı olduğundan integralin \(\approx 0{,}5\text{–}0{,}6\) çıkması beklenir; \(\frac{67}{120} \approx 0{,}558\) tam isabet!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Normalbereich Sıra Değiştirme</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Sınır eğrilerinin tüm köşe/kesişim noktalarını bulup 2B düzlemde çiz.</li>
      <li>Dış değişkeni sabit aralıklara böl: alt veya üst sınır eğrisi her formül değiştirdiğinde yeni bir parça \(G_k\) aç!</li>
      <li>Hesaplamada daima <strong>daha az parçalı</strong> (burada tek parçalı \(y\)-dış) gösterimi seç.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 23 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(H = \{(x,y)\in\mathbb{R}^2 : 0 \le y \le 1,\; y^2 \le x \le 1 + y\}\) bölgesini \(x\)-dış Normalbereich'lerin birleşimi olarak yaz ve \(\int_H y\,d(x,y)\) integralini hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Kırılma Noktası</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: x-Dış Parçalar</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: y-Dış İntegral</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Sol sınır \(x = y^2 \iff y = \sqrt{x}\) (\(x\in[0,1]\)), sağ sınır \(x = 1 + y \iff y = x - 1\) (\(x\in[1,2]\)). Yine \(x = 1\)'de kırılır!</div>
    <div class="hint-panel" data-hint-panel="2">\(H_1: 0\le x\le 1,\; 0\le y\le \sqrt{x}\) ve \(H_2: 1\le x\le 2,\; x-1\le y\le 1\).</div>
    <div class="hint-panel" data-hint-panel="3">\(y\)-dış tek integral: \(\int_0^1 y(1 + y - y^2)\,dy = [\frac{y^2}{2} + \frac{y^3}{3} - \frac{y^4}{4}]_0^1\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(H = H_1 \cup H_2\), burada \(H_1 = \{0 \le x \le 1,\; 0 \le y \le \sqrt{x}\}\) ve \(H_2 = \{1 \le x \le 2,\; x - 1 \le y \le 1\}\).<br>
      \(y\)-dış ile integral:
      \[ \int_H y\,d(x,y) = \int_0^1 y\bigl((1+y) - y^2\bigr)\,dy = \int_0^1 (y + y^2 - y^3)\,dy = \frac{1}{2} + \frac{1}{3} - \frac{1}{4} = \frac{6 + 4 - 3}{12} = \mathbf{\frac{7}{12}}. \]
      (Sağlama \(x\)-dış: \(\int_0^1 \frac{x}{2}\,dx + \int_1^2 \frac{1-(x-1)^2}{2}\,dx = \frac{1}{4} + \frac{1}{3} = \frac{7}{12}\) ✓!)
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 24 ==================== -->
<div class="aufgabe-card" id="auf-a24">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 24 — Satz von Stokes in der Ebene</div>
    </div>
    <span class="page-ref">Blatt 6 • S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(D \subset \mathbb{R}^2\), köşeleri \((0,0)\), \((2,0)\) ve \((0,1)\) olan üçgen; \(\gamma\) ise sınırının saat yönünün tersine (CCW) yönlendirilmiş bir parametrizasyonu olsun. Vektör alanı:</p>
    \[ \mathbf{F}(x,y) = \begin{pmatrix} -y^2 \\ x^2 \end{pmatrix}. \]
    <p><strong>(a)</strong> Üçgenin üç kenarını doğrudan parametrelendirerek \(\displaystyle\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) eğri integralini hesaplayınız.<br>
    <strong>(b)</strong> Sonucu düzlemde <span class="de-term" data-tr="Düzlemde Stokes / Green Teoremi (Satz 4.3)">Satz von Stokes in der Ebene</span> ile doğrulayınız.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 600 190" width="600" height="190" role="img" aria-label="Köşeleri (0,0), (2,0), (0,1) olan üçgen D ve CCW yönlü 3 kenar">
      <defs>
        <marker id="a24-arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="40" y1="155" x2="315" y2="155" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="65" y1="172" x2="65" y2="20" stroke="var(--text-muted)" stroke-width="1.3" />
      <!-- Triangle (0,0)=(65,155), (2,0)=(265,155), (0,1)=(65,55) -->
      <polygon points="65,155 265,155 65,55" fill="var(--rwth-blue)" fill-opacity="0.16" stroke="none" />
      <line x1="65" y1="155" x2="265" y2="155" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#a24-arr)" />
      <line x1="265" y1="155" x2="65" y2="55" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#a24-arr)" />
      <line x1="65" y1="55" x2="65" y2="155" stroke="var(--rwth-blue)" stroke-width="2.6" marker-end="url(#a24-arr)" />
      <text x="165" y="173" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">γ₁: (0,0) → (2,0) (∫ = 0)</text>
      <text x="195" y="92" font-size="11.5" font-weight="800" fill="var(--accent-purple)">γ₂: (2,0) → (0,1) (∫ = 2)</text>
      <text x="58" y="108" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">γ₃</text>
      <text x="115" y="128" font-size="13" font-weight="800" fill="var(--rwth-blue)">D (CCW)</text>
      <text x="270" y="150" font-size="11" font-weight="700" fill="var(--text)">(2,0)</text>
      <text x="72" y="48" font-size="11" font-weight="700" fill="var(--text)">(0,1)</text>
      <!-- Right box -->
      <rect x="342" y="26" width="242" height="136" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="463" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">2B Stokes (Satz 4.3) Özeti</text>
      <text x="463" y="75" text-anchor="middle" font-size="11.5" fill="var(--text)">F = (−y², x²)ᵀ ⇒ rot F = 2x + 2y</text>
      <text x="463" y="100" text-anchor="middle" font-size="11.5" fill="var(--text)">D: 0 ≤ x ≤ 2, 0 ≤ y ≤ 1 − x/2</text>
      <text x="463" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">∮_γ F·dx = ∬_D (2x+2y) dA = 2 ✓</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Üç Kenarın CCW Parametrizasyonu ve İntegraller">
      \(\partial D = \gamma_1 + \gamma_2 + \gamma_3\) (sol el kuralı: üçgen daima solda kalacak şekilde saat yönü tersi!):
      <ul>
        <li><strong>Kenar 1: \((0,0) \to (2,0)\):</strong> \(\gamma_1(t) = (t, 0)^\top\), \(t \in [0, 2]\), \(\dot{\gamma}_1(t) = (1, 0)^\top\).
          \[ \mathbf{F}(\gamma_1(t)) = \begin{pmatrix} 0 \\ t^2 \end{pmatrix} \implies \int_{\gamma_1}\mathbf{F}\cdot d\mathbf{x} = \int_0^2 (0\cdot 1 + t^2\cdot 0)\,dt = \mathbf{0}. \]
        </li>
        <li><strong>Kenar 2 (Hipotenüs): \((2,0) \to (0,1)\):</strong> \(\gamma_2(t) = (2 - 2t,\; t)^\top\), \(t \in [0, 1]\), \(\dot{\gamma}_2(t) = (-2,\; 1)^\top\).
          \[ \mathbf{F}(\gamma_2(t)) = \begin{pmatrix} -t^2 \\ (2 - 2t)^2 \end{pmatrix} = \begin{pmatrix} -t^2 \\ 4 - 8t + 4t^2 \end{pmatrix}. \]
          Skaler çarpım: \(\mathbf{F}(\gamma_2(t))\cdot\dot{\gamma}_2(t) = (-t^2)(-2) + (4 - 8t + 4t^2)(1) = 2t^2 + 4 - 8t + 4t^2 = 6t^2 - 8t + 4\).
          \[ \int_{\gamma_2}\mathbf{F}\cdot d\mathbf{x} = \int_0^1 (6t^2 - 8t + 4)\,dt = \Big[2t^3 - 4t^2 + 4t\Big]_0^1 = 2 - 4 + 4 = \mathbf{2}. \]
        </li>
        <li><strong>Kenar 3: \((0,1) \to (0,0)\):</strong> \(\gamma_3(t) = (0,\; 1 - t)^\top\), \(t \in [0, 1]\), \(\dot{\gamma}_3(t) = (0,\; -1)^\top\).
          \[ \mathbf{F}(\gamma_3(t)) = \begin{pmatrix} -(1-t)^2 \\ 0 \end{pmatrix} \implies \int_{\gamma_3}\mathbf{F}\cdot d\mathbf{x} = \int_0^1 \big(-(1-t)^2\cdot 0 + 0\cdot(-1)\big)\,dt = \mathbf{0}. \]
        </li>
      </ul>
      Toplam eğri integrali: \(\displaystyle\int_\gamma \mathbf{F}\cdot d\mathbf{x} = 0 + 2 + 0 = \mathbf{2}\).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her üç kenarı da başlangıçtan bitişe CCW yönde parametrelendirdik; eksenler üzerindeki \(\gamma_1\) ve \(\gamma_3\)'te \(\mathbf{F}\) tam dik geldiği için katkı sıfır oldu, bütün değer hipotenüsten (\(2\)) geldi!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): Düzlemde Stokes / Green Teoremi (Satz 4.3) İle Sağlama">
      \(\mathbf{F} = (F_1, F_2)^\top = (-y^2, x^2)^\top\) tüm \(\mathbb{R}^2\)'de \(C^\infty\) ve \(D\) sınırlı düzenli Normalbereich (hipotenüs denklemi \(y = 1 - \frac{x}{2}\)):
      \[ D = \left\{(x,y)\in\mathbb{R}^2 : 0 \le x \le 2,\; 0 \le y \le 1 - \frac{x}{2}\right\}. \]
      Önce 2B skaler rotasyonu hesaplayalım (işarete dikkat: \(\partial_x F_2 - \partial_y F_1\)!):
      \[ \operatorname{rot}\mathbf{F}(x,y) = \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} = \frac{\partial (x^2)}{\partial x} - \frac{\partial (-y^2)}{\partial y} = 2x - (-2y) = 2x + 2y. \]
      Satz 4.3 (düzlemde Stokes teoremi: \(\oint_{\partial D}\mathbf{F}\cdot d\mathbf{x} = \iint_D \operatorname{rot}\mathbf{F}\,d(x,y)\)) uyarınca:
      \[ \begin{aligned} \iint_D (2x + 2y)\,d(x,y) &= \int_0^2 \left(\int_0^{1-x/2} (2x + 2y)\,dy\right)dx = \int_0^2 \Big[2xy + y^2\Big]_{y=0}^{y=1-x/2}\,dx \\ &= \int_0^2 \left(2x\!\left(1 - \frac{x}{2}\right) + \left(1 - \frac{x}{2}\right)^2\right)dx \\ &= \int_0^2 \left(2x - x^2 + 1 - x + \frac{x^2}{4}\right)dx = \int_0^2 \left(1 + x - \frac{3}{4}x^2\right)dx \\ &= \left[x + \frac{x^2}{2} - \frac{x^3}{4}\right]_0^2 = 2 + \frac{4}{2} - \frac{8}{4} = 2 + 2 - 2 = \mathbf{2} \;\checkmark! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((2x - (-2y)) = 2x + 2y\) işaret kontrolüyle 2B Stokes integralinin de birebir \(2\) verdiğini kanıtladık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Üçgen \(D\)'nin alanı \(\operatorname{Area}(D) = \frac{2\cdot 1}{2} = 1\), ağırlık merkezi \(\bar{x} = \frac{0+2+0}{3} = \frac{2}{3}\) ve \(\bar{y} = \frac{0+0+1}{3} = \frac{1}{3}\). Doğrusal integrand \(2x+2y\)'nin üçgendeki integrali ağırlık merkezindeki değer \(\times\) alandır: \((2\cdot\frac{2}{3} + 2\cdot\frac{1}{3})\cdot 1 = \frac{6}{3} = \mathbf{2}\) — 5 saniyelik anında sağlama!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Doğrudan Eğri İntegrali + 2B Stokes Çift Kontrol</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Her kenarı CCW yönde \(\gamma_j(t) = (1-t)P + tQ\) (\(t\in[0,1]\)) ile parametrelendir; sıfır çıkan eksen kenarlarını hemen ele.</li>
      <li>Stokes'ta \(\operatorname{rot}\mathbf{F} = \partial_x F_2 - \partial_y F_1\) işaretini kontrol et (özellikle \(F_1 = -y^2\) gibi eksi terimlerde!).</li>
      <li>İntegrand lineer ise \(\text{ağırlık merkezi değeri} \times \text{alan}\) ile 5 saniyede sağlama yap.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 24 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Köşeleri \((0,0)\), \((1,0)\), \((0,3)\) olan üçgen \(D\)'nin CCW sınırı \(\gamma\) ve \(\mathbf{F}(x,y) = (y^2,\; 3x^2)^\top\) için \(\oint_\gamma \mathbf{F}\cdot d\mathbf{x}\) değerini hem 2B Stokes hem ağırlık merkezi sağlamasıyla hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: rot F</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Normalbereich</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ağırlık Merkezi</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Dikkat: \(F_1 = +y^2\) olduğu için \(\operatorname{rot}\mathbf{F} = \partial_x(3x^2) - \partial_y(y^2) = 6x - 2y\) (eksi!).</div>
    <div class="hint-panel" data-hint-panel="2">\(0 \le x \le 1,\; 0 \le y \le 3 - 3x\).</div>
    <div class="hint-panel" data-hint-panel="3">Üçgen alanı \(\frac{3}{2}\), ağırlık merkezi \((\frac{1}{3}, 1)\). Değer: \((6\cdot\frac{1}{3} - 2\cdot 1)\cdot\frac{3}{2} = 0\)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(\operatorname{rot}\mathbf{F} = 6x - 2y\). Satz 4.3 ile:
      \[ \begin{aligned} \iint_D (6x - 2y)\,d(x,y) &= \int_0^1 \Big[6xy - y^2\Big]_{y=0}^{y=3-3x}\,dx = \int_0^1 \bigl(18x - 18x^2 - (9 - 18x + 9x^2)\bigr)\,dx \\ &= \int_0^1 (-27x^2 + 36x - 9)\,dx = \Big[-9x^3 + 18x^2 - 9x\Big]_0^1 = -9 + 18 - 9 = \mathbf{0}! \end{aligned} \]
    </div>
  </div>
</div>

<div class="blatt-divider">Teil B — Kleingruppenübung / KGÜ (Aufgabe B 13 – B 15)</div>

<!-- ==================== AUFGABE B 13 ==================== -->
<div class="aufgabe-card" id="auf-b13">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 13 — Satz von Fubini (Geschickte Wahl der Integrationsreihenfolge)</div>
    </div>
    <span class="page-ref">Blatt 6 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> Aşağıdaki integralleri uygun integrasyon sırası seçerek (<span class="de-term" data-tr="Fubini Teoremi (Satz 3.9)">Satz von Fubini</span>) hesaplayınız:<br>
    <strong>(a)</strong> \(\displaystyle\int_0^1 \int_1^3 \ln(y)\,y^x\,dy\,dx\) &emsp;&emsp; <strong>(b)</strong> \(\displaystyle\int_0^1 \int_0^1 x e^{xy}\,dx\,dy\).</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead><tr><th>İntegral</th><th>Verilen Sırada Neden Zor?</th><th>Fubini İle Doğru Sıra</th><th>Sihirli Sadeleşme</th></tr></thead>
      <tbody>
        <tr><td>(a) \(\ln(y)\,y^x\)</td><td>\(y\)'ye göre \(\int \ln(y)y^x dy\) kısmi int. + kesirli güç</td><td>Önce \(dx\), sonra \(dy\)</td><td>\(\int_0^1 y^x dx = \frac{y-1}{\ln y} \implies \cancel{\ln y}\) gider!</td></tr>
        <tr><td>(b) \(x e^{xy}\)</td><td>\(x\)'e göre \(\int x e^{xy} dx\) kısmi int. \(\implies \frac{e^y-1}{y}\) (ilkel yok!)</td><td>Önce \(dy\), sonra \(dx\)</td><td>\(\int_0^1 x e^{xy} dy = \Big[e^{xy}\Big]_{y=0}^1 = e^x - 1\)!</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): [0,1]×[1,3] Üzerinde Fubini Sıra Değişimi">
      İntegrand \(f(x,y) = \ln(y)\,y^x = \ln(y)\,e^{x\ln y}\) kompakt dikdörtgen \([0,1]\times[1,3]\) üzerinde <strong>süreklidir</strong>! Dolayısıyla Satz 3.9 (Fubini Teoremi) sıra değişimini %100 garanti eder. Önce \(x\)'e göre integre edelim (\(y \in (1, 3]\) sabit, \(\ln y > 0\); \(y=1\) tek noktası integrali etkilemez, ayrıca \(\frac{\partial}{\partial x}(y^x) = \ln(y)\,y^x\)!):
      \[ \int_0^1 \ln(y)\,y^x\,dx = \Big[y^x\Big]_{x=0}^{x=1} = y^1 - y^0 = y - 1! \]
      <em>(Dikkat et: \(y=1\) noktasında bile \(\int_0^1 \ln(1)\cdot 1^x dx = 0 = 1-1\) formülü aynen tutar — paydaya \(\ln y\) bölmemize bile gerek kalmadı!)</em><br>
      Şimdi dış \(y\)-integralini alalım:
      \[ \int_1^3 (y - 1)\,dy = \left[\frac{y^2}{2} - y\right]_1^3 = \left(\frac{9}{2} - 3\right) - \left(\frac{1}{2} - 1\right) = \frac{3}{2} - \left(-\frac{1}{2}\right) = \mathbf{2}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((y^x)_x = \ln(y)\,y^x\) kuralı sayesinde \(\ln(y)\) çarpanı tam olarak zincir kuralının aradığı türev oldu ve \(x\)-integrali tek satırda \(y-1\) verdi!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): [0,1]×[0,1] Üzerinde Fubini İle dx ↔ dy Takası">
      İntegrand \(g(x,y) = x e^{xy}\) kompakt kare \([0,1]\times[0,1]\) üzerinde <strong>süreklidir</strong> (Satz 3.9 uygulanabilir!). Önce \(y\)'ye göre integre edelim (\(x\) sabit):
      \[ \frac{\partial}{\partial y}\!\big(e^{xy}\big) = x e^{xy} \implies \int_0^1 x e^{xy}\,dy = \Big[e^{xy}\Big]_{y=0}^{y=1} = e^x - e^0 = e^x - 1. \]
      <em>(Kontrol \(x=0\): \(\int_0^1 0\,dy = 0 = e^0 - 1\) — tüm \(x\in[0,1]\) için geçerli!)</em><br>
      Şimdi dış \(x\)-integralini alalım:
      \[ \int_0^1 (e^x - 1)\,dx = \Big[e^x - x\Big]_0^1 = (e^1 - 1) - (e^0 - 0) = (e - 1) - 1 = \mathbf{e - 2}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Verilen sırayla \(x\)'e göre başlasaydık kısmi integrasyondan \(\int_0^1 \frac{(y-1)e^y + 1}{y^2}dy\) gibi çok çirkin bir ifade çıkardı; Fubini ile önce \(y\)'ye geçince baştaki \(x\) çarpanı \(e^{xy}\)'nin iç türevini tamamladı! (Bu soru İzlenecekler K03 #23 MathePeter Klausur videosuyla birebir paraleldir!)</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    (a) \([0,1]\times[1,3]\) alanı \(2\); \(\ln(y)y^x\) değerleri \(0\) ile \(3\ln 3 \approx 3{,}3\) arasında, ortalama \(\approx 1 \implies\) integral \(\approx 2\) ✓! (b) \([0,1]^2\) üzerinde \(x \in [0,1]\), \(e^{xy} \in [1, e]\), yani \(0 \le x e^{xy} \le e\): \(\int_0^1 x\,dx = 0{,}5 < e - 2 \approx 0{,}718 < \int_0^1 x e^x dx = 1\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Dikdörtgende Akıllı Fubini Seçimi</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Önce kompakt dikdörtgen + süreklilikten Satz 3.9'un (Fubini) uygulandığını 1 cümleyle belirt.</li>
      <li>İntegrandın hangi değişkene göre "hazır zincir türevi" (\(x e^{xy} = \partial_y(e^{xy})\), \(\ln(y)y^x = \partial_x(y^x)\), \(x\cos(xy) = \partial_y(\sin(xy))\)) olduğuna bak ve o değişkeni <strong>İÇ İNTEGRAL</strong> yap!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 13 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Fubini teoremiyle \(\displaystyle\int_0^1 \int_0^{\pi/2} y\sin(xy)\,dy\,dx\) integralini hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Sıra Değiştir</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: İç İntegral</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Dış İntegral</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Kompakt \([0,1]\times[0,\pi/2]\) üzerinde sürekli → önce \(dx\) al, çünkü \(y\sin(xy) = \partial_x(-\cos(xy))\)!</div>
    <div class="hint-panel" data-hint-panel="2">\(\int_0^1 y\sin(xy)\,dx = [-\cos(xy)]_{x=0}^{x=1} = 1 - \cos(y)\).</div>
    <div class="hint-panel" data-hint-panel="3">\(\int_0^{\pi/2} (1 - \cos y)\,dy = [y - \sin y]_0^{\pi/2} = \frac{\pi}{2} - 1\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong>
      \[ \int_0^{\pi/2}\left(\int_0^1 y\sin(xy)\,dx\right)dy = \int_0^{\pi/2}\Big[-\cos(xy)\Big]_{x=0}^{x=1}\,dy = \int_0^{\pi/2}(1 - \cos y)\,dy = \Big[y - \sin y\Big]_0^{\pi/2} = \mathbf{\frac{\pi}{2} - 1}. \]
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 14 ==================== -->
<div class="aufgabe-card" id="auf-b14">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 14 — Schwerpunkte ebener Flächen</div>
    </div>
    <span class="page-ref">Blatt 6 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(\operatorname{Area}(D) > 0\) olan düzenli bir \(D \subset \mathbb{R}^2\) bölgesinin ağırlık merkezi (<span class="de-term" data-tr="Ağırlık Merkezi (Centroid)">Schwerpunkt</span>) \((x_S, y_S)\) noktası şu denklemle tanımlanır:</p>
    \[ \int_D (x - x_S)\,d(x,y) = 0, \qquad \int_D (y - y_S)\,d(x,y) = 0. \]
    <p>\(P = \{(x,y) \in \mathbb{R}^2 : x^2 \le y \le 2\}\) alanının ağırlık merkezini belirleyiniz.<br>
    <em>Hinweis:</em> Önce tanımı \(x_S\) ve \(y_S\) için çözünüz ve simetrileri kullanınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Tanımdan x_S ve y_S Formüllerini Çek">
      \(x_S\) ve \(y_S\) sabit sayılar olduğundan integralin doğrusallığıyla dışarı çıkar (\(\int_D 1\,d(x,y) = \operatorname{Area}(D) > 0\)):
      \[ \int_D x\,d(x,y) - x_S\int_D 1\,d(x,y) = 0 \implies \boxed{x_S = \frac{1}{\operatorname{Area}(P)}\int_P x\,d(x,y)}, \qquad \boxed{y_S = \frac{1}{\operatorname{Area}(P)}\int_P y\,d(x,y)}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ağırlık merkezi formülünü ezberden değil, verilen fiziksel denge (moment = 0) tanımından iki satırda çıkardık.</div>
    </div>

    <div class="step-item" data-step-title="2. Adım: Normalbereich Sınırları &amp; Simetriyle x_S = 0">
      \(x^2 \le y \le 2\) koşulunun boş olmaması için \(x^2 \le 2 \iff -\sqrt{2} \le x \le \sqrt{2}\). Dolayısıyla \(P\) tek bir Typ-II Normalbereich'tir:
      \[ P = \big\{(x,y)\in\mathbb{R}^2 : -\sqrt{2} \le x \le \sqrt{2},\; x^2 \le y \le 2\big\}. \]
      • <strong>\(x_S = 0\) (Simetri):</strong> \(P\) bölgesi \(y\)-eksenine göre simetriktir (\((x,y) \in P \iff (-x,y) \in P\)), çünkü \((-x)^2 = x^2\). İç integralin sonucu olan \(h(x) = \int_{x^2}^2 x\,dy = x(2 - x^2)\) ise <strong>tek fonksiyondur</strong> (\(h(-x) = -h(x)\)). Simetrik \([-\sqrt{2}, \sqrt{2}]\) aralığında tek fonksiyonun integrali sıfırdır:
      \[ \int_P x\,d(x,y) = \int_{-\sqrt{2}}^{\sqrt{2}} x(2 - x^2)\,dx = 0 \implies \mathbf{x_S = 0}! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Simetrik aralıkta tek fonksiyon kuralıyla \(x_S\)'yi sıfır hesapla anında bulduk.</div>
    </div>

    <div class="step-item" data-step-title="3. Adım: Area(P), y-Momenti ve y_S = 6/5">
      • <strong>Alan \(\operatorname{Area}(P)\)</strong> (\(2-x^2\) çift fonksiyon \(\implies 2\int_0^{\sqrt{2}}\)):
      \[ \begin{aligned} \operatorname{Area}(P) &= \int_{-\sqrt{2}}^{\sqrt{2}} (2 - x^2)\,dx = 2\int_0^{\sqrt{2}} (2 - x^2)\,dx = 2\left[2x - \frac{x^3}{3}\right]_0^{\sqrt{2}} \\ &= 2\left(2\sqrt{2} - \frac{2\sqrt{2}}{3}\right) = 2\cdot\frac{4\sqrt{2}}{3} = \frac{8\sqrt{2}}{3}. \end{aligned} \]
      • <strong>\(y\)-Momenti \(\int_P y\,d(x,y)\)</strong> (\(4 - x^4\) çift fonksiyon \(\implies 2\int_0^{\sqrt{2}}\), dışarıdaki \(\frac{1}{2}\cdot 2 = 1\) sadeleşir!):
      \[ \begin{aligned} \int_P y\,d(x,y) &= \int_{-\sqrt{2}}^{\sqrt{2}}\left(\int_{x^2}^2 y\,dy\right)dx = \int_{-\sqrt{2}}^{\sqrt{2}}\left[\frac{y^2}{2}\right]_{x^2}^2 dx = \frac{1}{2}\int_{-\sqrt{2}}^{\sqrt{2}} (4 - x^4)\,dx \\ &= \int_0^{\sqrt{2}} (4 - x^4)\,dx = \left[4x - \frac{x^5}{5}\right]_0^{\sqrt{2}} = 4\sqrt{2} - \frac{4\sqrt{2}}{5} = \frac{16\sqrt{2}}{5}. \end{aligned} \]
      <em>(Çünkü \((\sqrt{2})^5 = (\sqrt{2})^4\cdot\sqrt{2} = 4\sqrt{2}\)!)</em><br>
      • <strong>Sonuç \(y_S\):</strong>
      \[ y_S = \frac{\frac{16\sqrt{2}}{5}}{\frac{8\sqrt{2}}{3}} = \frac{16\cancel{\sqrt{2}}}{5}\cdot\frac{3}{8\cancel{\sqrt{2}}} = \frac{2\cdot 3}{5} = \mathbf{\frac{6}{5}} \implies \mathbf{(x_S, y_S) = \left(0,\; \frac{6}{5}\right)}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki integralde de \(\sqrt{2}\) çarpanı sadeleşerek tam rasyonel \(\frac{6}{5} = 1{,}2\) değerini verdi!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Parabol \(y=x^2\) altta dar, üstte \(y=2\) hizasında geniştir; dolayısıyla ağırlık merkezi dikey ortanın (\(y=1\)) biraz <strong>üstünde</strong> olmalıdır! \(y_S = \frac{6}{5} = 1{,}2 \in (1, 2)\) tam geometrik sezgiyle örtüşür (genel olarak \(x^2 \le y \le H\) parabol diliminde daima \(y_S = \frac{3}{5}H\) çıkar!).
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — 2B Ağırlık Merkezi (Schwerpunkt)</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Önce simetri ekseni ara: \(x \mapsto -x\) simetrisi varsa doğrudan \(x_S = 0\) yaz!</li>
      <li>Sırayla \(\operatorname{Area}(D) = \iint_D 1\,dA\) ve \(\iint_D y\,dA\) integrallerini çift fonksiyon kısayoluyla (\(2\int_0^a\)) hesapla.</li>
      <li>\(y_S = \frac{\iint_D y\,dA}{\operatorname{Area}(D)}\) oranını bul ve noktanın şeklin geniş tarafına daha yakın olduğunu doğrula.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 14 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(Q = \{(x,y)\in\mathbb{R}^2 : 0 \le y \le 1 - x^2\}\) parabol kemerinin ağırlık merkezi \((x_S, y_S)\)'yi hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Simetri &amp; Sınırlar</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Alan</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: y-Momenti</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(-1 \le x \le 1\), \(0 \le y \le 1-x^2\); simetriden \(x_S = 0\).</div>
    <div class="hint-panel" data-hint-panel="2">\(\operatorname{Area}(Q) = 2\int_0^1 (1-x^2)\,dx = \frac{4}{3}\).</div>
    <div class="hint-panel" data-hint-panel="3">\(\int_Q y\,dA = \frac{1}{2}\cdot 2\int_0^1 (1-x^2)^2\,dx = \int_0^1 (1-2x^2+x^4)\,dx = \frac{8}{15}\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(x_S = 0\). \(\operatorname{Area}(Q) = 2(1 - \frac{1}{3}) = \frac{4}{3}\).<br>
      \(\int_Q y\,dA = \int_0^1 (1 - 2x^2 + x^4)\,dx = 1 - \frac{2}{3} + \frac{1}{5} = \frac{8}{15}\).<br>
      \(y_S = \frac{8/15}{4/3} = \mathbf{\frac{2}{5}}\) (kemerin alt kısmı geniş olduğundan \(0{,}4 < 0{,}5\) ✓!).
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 15 ==================== -->
<div class="aufgabe-card" id="auf-b15">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 15 — Zerlegung eines Kreisrings in Normalbereiche (Ohne Polarkoordinaten!)</div>
    </div>
    <span class="page-ref">Blatt 6 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(R = \{(x,y) \in \mathbb{R}^2 : 1 \le x^2 + y^2 \le 4\}\) dairesel halkasını (<span class="de-term" data-tr="Dairesel Halka">Kreisring</span>) ele alınız.<br>
    <strong>(a)</strong> \(R\)'yi çiziniz ve içleri ikişer ikişer ayrık <strong>dört Normalbereich</strong>'e parçalayınız. İntegrasyon sınırlarını kartezyen koordinatlarda veriniz.<br>
    <strong>(b)</strong> <strong>Kutupsal koordinat kullanmadan</strong> \(\displaystyle\int_R x^2\,d(x,y)\) integralini hesaplayınız.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 640 230" width="640" height="230" role="img" aria-label="Kreisring R = {1 <= x^2+y^2 <= 4} dört kartezyen Normalbereich parçasına bölünmüş">
      <!-- Center at (185, 115), scale 46px/unit -> r=1 is 46, r=2 is 92 -->
      <circle cx="185" cy="115" r="92" fill="var(--rwth-blue)" fill-opacity="0.16" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <circle cx="185" cy="115" r="46" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.2" />
      <!-- Vertical cuts x = -1 (139) and x = +1 (231) -->
      <line x1="139" y1="35" x2="139" y2="195" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="5,3" />
      <line x1="231" y1="35" x2="231" y2="195" stroke="var(--accent-amber)" stroke-width="2" stroke-dasharray="5,3" />
      <!-- Axes -->
      <line x1="65" y1="115" x2="305" y2="115" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="185" y1="12" x2="185" y2="218" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Labels for R1, R2, R3, R4 -->
      <text x="114" y="119" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">R₁</text>
      <text x="256" y="119" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">R₂</text>
      <text x="185" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">R₃</text>
      <text x="185" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">R₄</text>
      <text x="90" y="109" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">−2</text>
      <text x="135" y="130" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-amber)">−1</text>
      <text x="235" y="130" font-size="10.5" font-weight="800" fill="var(--accent-amber)">+1</text>
      <text x="281" y="109" font-size="10.5" font-weight="700" fill="var(--text)">+2</text>

      <!-- Right legend -->
      <rect x="330" y="20" width="296" height="190" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="478" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">4 Ayrık Kartezyen Normalbereich</text>
      <text x="344" y="70" font-size="11" font-weight="700" fill="var(--rwth-blue)">R₁: −2 ≤ x ≤ −1, −√(4−x²) ≤ y ≤ √(4−x²)</text>
      <text x="344" y="94" font-size="11" font-weight="700" fill="var(--rwth-blue)">R₂: +1 ≤ x ≤ +2, −√(4−x²) ≤ y ≤ √(4−x²)</text>
      <text x="344" y="118" font-size="11" font-weight="700" fill="var(--accent-purple)">R₃: −1 ≤ x ≤ +1, +√(1−x²) ≤ y ≤ √(4−x²)</text>
      <text x="344" y="142" font-size="11" font-weight="700" fill="var(--accent-purple)">R₄: −1 ≤ x ≤ +1, −√(4−x²) ≤ y ≤ −√(1−x²)</text>
      <text x="478" y="172" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--accent-green)">Toplamda B₂ − B₁ farkına indirgenir!</text>
      <text x="478" y="194" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">∫_R x² d(x,y) = 4π − π/4 = 15π/4 ✓</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Dört Kartezyen Normalbereich Parçalaması">
      Halkanın dış çemberi \(y = \pm\sqrt{4 - x^2}\) (\(x \in [-2, 2]\)), iç çemberi \(y = \pm\sqrt{1 - x^2}\) (\(x \in [-1, 1]\)). Dikey \(x = -1\) ve \(x = 1\) çizgileriyle keserek 4 parçaya ayıralım (tüm parçaların içleri ikişer ikişer ayrıktır!):
      \[ \begin{aligned}
        R_1 &= \big\{(x,y) : -2 \le x \le -1,\;\; -\sqrt{4-x^2} \le y \le \sqrt{4-x^2}\big\}, \\
        R_2 &= \big\{(x,y) : 1 \le x \le 2,\;\; -\sqrt{4-x^2} \le y \le \sqrt{4-x^2}\big\}, \\
        R_3 &= \big\{(x,y) : -1 \le x \le 1,\;\; \sqrt{1-x^2} \le y \le \sqrt{4-x^2}\big\}, \\
        R_4 &= \big\{(x,y) : -1 \le x \le 1,\;\; -\sqrt{4-x^2} \le y \le -\sqrt{1-x^2}\big\}.
      \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Halka tek başına bir Normalbereich değildir (çünkü \(-1 < x < 1\) dikey kesitleri iki ayrı aralıktan oluşur); \(x=\pm 1\) kesimleriyle 4 tane kusursuz Typ-II Normalbereich elde ettik.</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): Dört Parçayı Toplayıp B₂ − B₁ Farkına İndirge">
      Her bir parçada önce iç \(y\)-integralini alalım (\(x^2\) sabit çıkar!):
      <ul>
        <li>\(R_1\): \(\int_{-2}^{-1} 2x^2\sqrt{4-x^2}\,dx\), &emsp; \(R_2\): \(\int_{1}^{2} 2x^2\sqrt{4-x^2}\,dx\).</li>
        <li>\(R_3\): \(\int_{-1}^{1} x^2\bigl(\sqrt{4-x^2} - \sqrt{1-x^2}\bigr)\,dx\), &emsp; \(R_4\): \(\int_{-1}^{1} x^2\bigl(\sqrt{4-x^2} - \sqrt{1-x^2}\bigr)\,dx\).</li>
      </ul>
      Dört parçayı topladığımızda \(R_1 + R_2 + (R_3 + R_4)\)'teki \(\sqrt{4-x^2}\) parçaları \([-2,-1] \cup [-1,1] \cup [1,2] = [-2,2]\) üzerinde birleşir!
      \[ \int_R x^2\,d(x,y) = \underbrace{\int_{-2}^{2} 2x^2\sqrt{4-x^2}\,dx}_{=: \, J(2)} - \underbrace{\int_{-1}^{1} 2x^2\sqrt{1-x^2}\,dx}_{=: \, J(1)}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki ayrı integral hesabı yerine genel \(J(a) = \int_{-a}^{a} 2x^2\sqrt{a^2-x^2}\,dx\) formülünü bir kez çıkarıp \(a=2\) ve \(a=1\) koymak hem çok daha hızlı hem hatasızdır!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): 1D Trigonometrik Değiştirme İle J(a) = (π/4)a⁴ ve Sonuç">
      Bu 2B kutupsal koordinat değil, standart 1D analiz değiştirmesidir! \(J(a)\) için \(x = a\sin t \implies dx = a\cos t\,dt\) koyalım (\(t \in [-\frac{\pi}{2}, \frac{\pi}{2}]\)'de \(\cos t \ge 0 \implies \sqrt{a^2 - a^2\sin^2 t} = a\cos t\)):
      \[ J(a) = \int_{-\pi/2}^{\pi/2} 2(a^2\sin^2 t)(a\cos t)(a\cos t)\,dt = 2a^4 \int_{-\pi/2}^{\pi/2} \sin^2 t \cos^2 t\,dt. \]
      Yarım açı özdeşliği \(\sin t\cos t = \frac{1}{2}\sin(2t) \implies \sin^2 t\cos^2 t = \frac{1}{4}\sin^2(2t)\) ve ardından \(\sin^2(2t) = \frac{1 - \cos(4t)}{2}\) kullanalım:
      \[ \begin{aligned} J(a) &= 2a^4\cdot\frac{1}{4}\int_{-\pi/2}^{\pi/2} \frac{1 - \cos(4t)}{2}\,dt = \frac{a^4}{4}\left[t - \frac{\sin(4t)}{4}\right]_{-\pi/2}^{\pi/2} \\ &= \frac{a^4}{4}\left(\left(\frac{\pi}{2} - 0\right) - \left(-\frac{\pi}{2} - 0\right)\right) = \frac{\pi}{4}\,a^4! \end{aligned} \]
      Şimdi \(a = 2\) ve \(a = 1\) değerlerini yerine yazalım:
      \[ \int_R x^2\,d(x,y) = J(2) - J(1) = \frac{\pi}{4}\cdot 2^4 - \frac{\pi}{4}\cdot 1^4 = \frac{16\pi - \pi}{4} = \mathbf{\frac{15\pi}{4}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\sin^2 t\cos^2 t = \frac{1-\cos(4t)}{8}\) çift katlı yarım açı sadeleşmesi sayesinde tek bir kısmi integrasyon yapmadan kesin sonucu \(15\pi/4\) bulduk!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Simetriden \(\int_R x^2 = \int_R y^2 = \frac{1}{2}\int_R (x^2+y^2)\,dA\). Halkanın alanı \(\operatorname{Area}(R) = 4\pi - \pi = 3\pi\), halka içinde \(1 \le x^2+y^2 \le 4 \implies \frac{3\pi}{2} \le \int_R x^2 \le 6\pi\); gerçekten \(\frac{15\pi}{4} = 3{,}75\pi \in [1{,}5\pi,\, 6\pi]\) tam ortada! (Ayrıca zihinden kutupsal kontrol: \(\int_0^{2\pi}\cos^2\varphi\,d\varphi \cdot \int_1^2 r^3\,dr = \pi\cdot\frac{16-1}{4} = \frac{15\pi}{4}\) ✓!)
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Kutupsal Yasaklı Halka / Daire İntegrali</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>İç çemberin uçlarına (\(x = \pm r_{\text{iç}}\)) dikey kesikler atarak 4 ayrık Normalbereich yaz.</li>
      <li>\(y\)-integralinden sonra \(R_1+R_2+R_3+R_4\)'ü \(J(R_{\text{dış}}) - J(R_{\text{iç}})\) farkında topla.</li>
      <li>1D integralde \(x = a\sin t\) ve \(\sin^2 t\cos^2 t = \frac{1-\cos 4t}{8}\) kullan!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 15 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Aynı \(R = \{1 \le x^2+y^2 \le 4\}\) halkasında B15 sonucunu ve simetriyi kullanarak \(\displaystyle\int_R (3x^2 + 5y^2 + 7xy)\,d(x,y)\) integralini 3 satırda hesapla!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: x ↔ y Simetrisi</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Tek Terim xy</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Birleştir</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Halka \(x \leftrightarrow y\) yer değişimi altında değişmez \(\implies \int_R y^2 = \int_R x^2 = \frac{15\pi}{4}\).</div>
    <div class="hint-panel" data-hint-panel="2">\((x,y) \mapsto (-x, y)\) simetrisinde \(xy\) işaret değiştirir \(\implies \int_R xy = 0\)!</div>
    <div class="hint-panel" data-hint-panel="3">\((3 + 5)\cdot \frac{15\pi}{4} + 0 = 8\cdot\frac{15\pi}{4} = 30\pi\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      Simetriden \(\int_R y^2 = \int_R x^2 = \frac{15\pi}{4}\) ve \(\int_R xy = 0\). Doğrusallıkla:
      \[ \int_R (3x^2 + 5y^2 + 7xy)\,d(x,y) = 3\cdot\frac{15\pi}{4} + 5\cdot\frac{15\pi}{4} + 0 = 8\cdot\frac{15\pi}{4} = \mathbf{30\pi}. \]
    </div>
  </div>
</div>

<div style="text-align:right;margin-top:18px">
  <button class="done-toggle" data-done="sec-huk-b6" type="button">☐ Übungsblatt 6 Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 10: ÜBUNGSBLATT 7 (25.11.2026 — TEIL A: A25–A28 + TEIL B KGÜ: B16–B18)
   ============================================================================ */
window.HM3_UK_SECTIONS['sec-huk-b7'] = String.raw`
<div class="section-header section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">Übungsblatt 7 • WiSe 2026/27 (25.11.2026)</span>
    <span class="hero-tag">Teil A: A25–A28 (Globalübung)</span>
    <span class="hero-tag">Teil B: B16–B18 (KGÜ • 23.11–27.11.2026)</span>
    <span class="hero-tag">Hesap Makinesiz • 7 Tam Çözüm</span>
  </div>
  <h1>Übungsblatt 7 — 3B Normalbereiche, İki Delikli Green, Fourier Katsayıları &amp; Dirichlet Çekirdeği</h1>
  <p>Bu hafta 3 boyutlu hacim integrallerini kapatıp <strong>Kapitel 8 Fourier Serileri</strong> dünyasına görkemli bir giriş yapıyoruz! <strong>Teil A</strong>'da yarım kesik koni &amp; oktahedron hacmi (<strong>A25</strong>), eğik kesilmiş silindir hacmi (<strong>A26</strong>), periyodik kaydırma + tek/çift Fourier simetrisi (<strong>A27</strong>) ve \(|\sin x|\) Fourier polinomunun \(L^2\) fark normu (<strong>A28</strong>) çözülecek. <strong>Teil B (KGÜ)</strong>'de çeyrek küre 3B integrali + Cavalieri (<strong>B16</strong>), iki delikli bölgede pozitif sınır yönelimi + Green sağlaması (<strong>B17</strong>) ve <strong>Dirichlet çekirdeği \(D_N(t)\)</strong> kapalı formülü (<strong>B18</strong>) yer alıyor!</p>
</div>

<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
  <div class="sub-jump" style="margin:0" aria-label="Übungsblatt 7 hızlı atlama çubuğu">
    <a href="#auf-a25">A 25</a>
    <a href="#auf-a26">A 26</a>
    <a href="#auf-a27">A 27</a>
    <a href="#auf-a28">A 28</a>
    <a href="#auf-b16">B 16</a>
    <a href="#auf-b17">B 17</a>
    <a href="#auf-b18">B 18</a>
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
    <a class="btn-mini" href="../index.html#sec-hm3-k8-poly">Skript Kap. 3, 4 &amp; 8 →</a>
    <a class="btn-mini" href="../izlenecekler/index.html#k8">İlgili Videolar (K03/K04/K08) →</a>
    <a class="btn-mini" href="../../strategies/index.html?course=homa3&amp;topic=hm3-k8">Reçeteler →</a>
    <button class="done-toggle" data-done="sec-huk-b7" type="button">☐ Blatt 7 Tamamlandı</button>
  </div>
</div>

<div class="blatt-divider">Teil A — Globalübung (Aufgabe A 25 – A 28)</div>

<!-- ==================== AUFGABE A 25 ==================== -->
<div class="aufgabe-card" id="auf-a25">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 25 — 3D Normalbereich (Halbkegelstumpf) &amp; Oktaeder-Volumen</div>
    </div>
    <span class="page-ref">Blatt 7 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong><br>
    <strong>(a)</strong> \(G := \{(x,y,z) \in \mathbb{R}^3 : 1 \le z \le 2,\; x^2 + y^2 \le z^2,\; x \ge 0\}\) kümesini üç boyutlu bir Normalbereich olarak ifade ediniz ve \(\displaystyle\int_G x z\,dx\,dy\,dz\) integralini hesaplayınız.<br>
    <strong>(b)</strong> \(M := \{(x,y,z) \in \mathbb{R}^3 : |x| + |y| + |z| \le 1\}\) kümesinin (<span class="de-term" data-tr="Düzgün Sekizyüzlü / L¹ Birim Küresi">Oktaeder</span>) hacmini belirleyiniz.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): G'yi 3B Normalbereich Olarak Kur">
      En dışta \(z \in [1, 2]\) sabit sınırlar içindedir! Her sabit \(z \in [1, 2]\) düzleminde yatay kesit, yarıçapı \(z\) olan dairenin sağ yarısıdır (\(x^2 + y^2 \le z^2,\; x \ge 0\)):
      <ul>
        <li>Orta değişken: \(0 \le x \le z\).</li>
        <li>İç değişken: \(y^2 \le z^2 - x^2 \iff -\sqrt{z^2 - x^2} \le y \le \sqrt{z^2 - x^2}\).</li>
      </ul>
      Dolayısıyla 3B Normalbereich gösterimi:
      \[ G = \Big\{(x,y,z)\in\mathbb{R}^3 : 1 \le z \le 2,\;\; 0 \le x \le z,\;\; -\sqrt{z^2-x^2} \le y \le \sqrt{z^2-x^2}\Big\}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(y\) integrasyon değişkenini en içe koyunca \(y\)'ye bağlı olmayan \(xz\) çarpımı dışarı çıkar ve \(\int_{-\sqrt{z^2-x^2}}^{\sqrt{z^2-x^2}} 1\,dy = 2\sqrt{z^2-x^2}\) tam da \(x\sqrt{z^2-x^2}\) şeklinde anında yerine koymalı (substitution) bir \(x\)-integrali doğurur!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): İçeriden Dışarıya 3 Katlı İntegral (Sonuç = 62/15)">
      1) <strong>İç \(y\)-integrali:</strong>
      \[ \int_{-\sqrt{z^2-x^2}}^{\sqrt{z^2-x^2}} xz\,dy = xz\cdot\Big(\sqrt{z^2-x^2} - \big(-\sqrt{z^2-x^2}\big)\Big) = 2xz\sqrt{z^2-x^2}. \]
      2) <strong>Orta \(x\)-integrali:</strong> \(u = z^2 - x^2\) koyalım (\(z\) sabit \(\implies du = -2x\,dx \implies 2x\,dx = -du\); sınırlar \(x=0 \mapsto u=z^2\), \(x=z \mapsto u=0\)):
      \[ \int_0^z 2xz\sqrt{z^2-x^2}\,dx = z\int_{z^2}^0 \sqrt{u}\,(-du) = z\int_0^{z^2} u^{1/2}\,du = z\left[\frac{2}{3}u^{3/2}\right]_0^{z^2} = z\cdot\frac{2}{3}(z^2)^{3/2} = \frac{2}{3}z^4. \]
      <em>(\(z \in [1,2] > 0\) olduğundan \((z^2)^{3/2} = z^3\) güvenle yazılır!)</em><br>
      3) <strong>Dış \(z\)-integrali:</strong>
      \[ \int_G xz\,dx\,dy\,dz = \int_1^2 \frac{2}{3}z^4\,dz = \frac{2}{3}\left[\frac{z^5}{5}\right]_1^2 = \frac{2}{15}(2^5 - 1^5) = \frac{2}{15}(32 - 1) = \mathbf{\frac{62}{15}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kök içindeki \(z^2-x^2\)'nin türevi \(-2x\) tam olarak dışarıda hazır beklediği için hiç trigonometrik dönüşüme girmeden tertemiz \(\frac{62}{15}\) çıktı!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Oktahedron M = {|x|+|y|+|z| ≤ 1} Hacmi (Cavalieri &amp; 8 Oktant)">
      <strong>Yöntem 1 (Cavalieri — En Hızlı!):</strong> Her sabit \(z \in [-1, 1]\) yüksekliğinde yatay kesit \(S(z) = \{(x,y) : |x| + |y| \le 1 - |z|\}\)'dir. Bu, köşeleri \((\pm r, 0)\) ve \((0, \pm r)\) (\(r := 1 - |z| \ge 0\)) olan \(45^\circ\) döndürülmüş bir karedir (köşegen uzunlukları \(2r\) ve \(2r\), kenar uzunluğu \(r\sqrt{2}\)):
      \[ \operatorname{Area}\!\big(S(z)\big) = \bigl(r\sqrt{2}\bigr)^2 = 2r^2 = 2(1 - |z|)^2. \]
      Çift fonksiyon simetrisiyle (\(z \in [-1,1] \mapsto 2\int_0^1\)) Cavalieri uygulayalım:
      \[ \operatorname{vol}(M) = \int_{-1}^1 2(1-|z|)^2\,dz = 4\int_0^1 (1-z)^2\,dz = 4\left[-\frac{(1-z)^3}{3}\right]_0^1 = 4\left(0 - \left(-\frac{1}{3}\right)\right) = \mathbf{\frac{4}{3}}. \]
      <strong>Yöntem 2 (8 Simetrik Oktant / 3B Normalbereich):</strong> 8 oktant eşittir, 1. oktantta (\(x,y,z \ge 0\)) \(M_+ = \{0 \le z \le 1,\; 0 \le x \le 1-z,\; 0 \le y \le 1-z-x\}\):
      \[ \begin{aligned} \operatorname{vol}(M) &= 8\int_0^1\int_0^{1-z}\int_0^{1-z-x} 1\,dy\,dx\,dz = 8\int_0^1\int_0^{1-z} (1-z-x)\,dx\,dz \\ &= 8\int_0^1 \frac{(1-z)^2}{2}\,dz = 4\cdot\frac{1}{3} = \mathbf{\frac{4}{3}} \;\checkmark! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ayrıca Aufgabe A22'ye harika bir bağlantı: \(M\) tabanı \(|x|+|y|\le 1\) (\(\operatorname{Area}=2\)) ve yüksekliği \(h=1\) olan iki özdeş piramidin taban tabana yapışmış halidir: \(2\cdot\frac{1}{3}\cdot 2\cdot 1 = \frac{4}{3}\)!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    (b) Oktahedron \(M\), birim küre \(B_1(0)\) içinde kalır ve \(M \subset [-1,1]^3\) (hacim \(8\)). Gerçekten \(\operatorname{vol}(M) = \frac{4}{3} \approx 1{,}333 < \operatorname{vol}(B_1) = \frac{4\pi}{3} \approx 4{,}189 < 8\) ✓! (a) Yarım kesik koni hacmi \(\frac{1}{2}\cdot\frac{\pi}{3}(2^3 - 1^3) = \frac{7\pi}{6} \approx 3{,}665\); integrand \(xz \in [0, 4]\), ortalama \(\approx 1{,}1 \implies \frac{62}{15} \approx 4{,}133\) tam uyumlu ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — 3B Normalbereich &amp; Mutlak Değerli Cisimler</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Dairesel kesitlerde (\(x^2+y^2\le R(z)^2\)) integranda bağlı olmayan değişkeni en içe koy ki \(\sqrt{R^2-x^2}\) türevle eşleşsin!</li>
      <li>\(|x|+|y|+|z|\le a\) gibi işaret-simetrik cisimlerde daima \(8\times(\text{1. oktant})\) veya Cavalieri kullan.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 25 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(M_a = \{(x,y,z)\in\mathbb{R}^3 : |x|/2 + |y|/3 + |z| \le 1\}\) cisminin hacmini 1. oktant Normalbereich veya Cavalieri ile hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Kesit</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Eşkenar Dörtgen Alanı</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Cavalieri</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Sabit \(z \in [-1,1]\) için \(\frac{|x|}{2} + \frac{|y|}{3} \le 1 - |z|\) bir baklava (Rhombus) kesitidir!</div>
    <div class="hint-panel" data-hint-panel="2">Yarı köşegenler \(2(1-|z|)\) ve \(3(1-|z|)\); baklava alanı \(2\cdot 2(1-|z|)\cdot 3(1-|z|) = 12(1-|z|)^2\).</div>
    <div class="hint-panel" data-hint-panel="3">\(\int_{-1}^1 12(1-|z|)^2\,dz = 24\cdot\frac{1}{3} = 8\)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(z=0\)'da taban baklavasının köşeleri \((\pm 2, 0)\) ve \((0, \pm 3)\) olup alanı \(\frac{4\cdot 6}{2} = 12\). Üst ve alt piramidin yüksekliği \(h=1\) (A22 ile \(2\cdot\frac{1}{3}\cdot 12\cdot 1 = \mathbf{8}\), veya Cavalieri: \(2\int_0^1 12(1-z)^2\,dz = 24\cdot\frac{1}{3} = \mathbf{8}\)). (Ölçekleme kontrolü: \(2\cdot 3\cdot 1 \cdot \frac{4}{3} = 8\) ✓!)
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 26 ==================== -->
<div class="aufgabe-card" id="auf-a26">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 26 — Volumen eines schräg abgeschnittenen Zylinders</div>
    </div>
    <span class="page-ref">Blatt 7 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(V := \{(x,y,z) \in \mathbb{R}^3 : -1 - x \le z \le 1 + x,\;\; x^2 + y^2 \le 1\} \subset \mathbb{R}^3\) kümesinin hacmini hesaplayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Alt/Üst Sınırların Sırasını Doğrula &amp; 3B Normalbereich Yaz">
      Önce her \((x,y) \in B_1(0) = \{x^2+y^2 \le 1\}\) için alt sınırın gerçekten üst sınırdan küçük veya eşit olduğunu kontrol edelim! \(x^2 + y^2 \le 1 \implies -1 \le x \le 1 \implies 1 + x \ge 0\). Dolayısıyla:
      \[ -1 - x = -(1 + x) \le 0 \le 1 + x \qquad \forall (x,y) \in B_1(0)! \]
      Bu yüzden \(V\) tek bir 3B Normalbereich'tir:
      \[ V = \Big\{(x,y,z)\in\mathbb{R}^3 : -1 \le x \le 1,\;\; -\sqrt{1-x^2} \le y \le \sqrt{1-x^2},\;\; -(1+x) \le z \le 1+x\Big\}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(-(1+x) \le 1+x\) kontrolü hayati önem taşır — eğer \(x < -1\) bölgesi olsaydı iki düzlem kesişip yer değiştirirdi! Birim diskte \(1+x \ge 0\) olduğundan düzlemler yalnızca \((-1,0,0)\) noktasında teğet değip hiç kesişmez.</div>
    </div>

    <div class="step-item" data-step-title="2. Adım: İç z-İntegrali &amp; Simetriyle 2π Sonucu">
      Önce en içteki \(z\)-integralini alalım:
      \[ \int_{-(1+x)}^{1+x} 1\,dz = (1 + x) - \bigl(-(1 + x)\bigr) = 2(1 + x) = 2 + 2x. \]
      Şimdi bunu birim disk \(B_1(0)\) üzerinde integre edelim:
      \[ \operatorname{vol}(V) = \iint_{B_1(0)} (2 + 2x)\,d(x,y) = 2\underbrace{\iint_{B_1(0)} 1\,d(x,y)}_{=\,\operatorname{Area}(B_1(0))\,=\,\pi} + 2\underbrace{\iint_{B_1(0)} x\,d(x,y)}_{=\,0}. \]
      İkinci integralin kesinlikle \(0\) olduğunu açıkça görelim:
      \[ \iint_{B_1(0)} x\,d(x,y) = \int_{-1}^{1} x\left(\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}} 1\,dy\right)dx = \int_{-1}^{1} \underbrace{2x\sqrt{1-x^2}}_{\text{tek fonksiyon!}}\,dx = 0. \]
      Sonuç:
      \[ \operatorname{vol}(V) = 2\pi + 0 = \mathbf{2\pi}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(2x\sqrt{1-x^2}\) fonksiyonu \([-1,1]\) simetrik aralığında tek olduğu için integrali \(0\) çıkar; geriye sadece yarıçapı \(1\), ortalama yüksekliği \(2\) olan silindirin hacmi \(\pi\cdot 1^2 \cdot 2 = 2\pi\) kalır!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Cisim, \(x=-1\)'de yüksekliği \(0\), \(x=0\)'da yüksekliği \(2\), \(x=+1\)'de yüksekliği \(4\) olan bir kamadır. Aynısından bir tane daha ters çevirip üstüne koyarsan yarıçapı \(1\), yüksekliği \(4\) olan tam silindir (hacim \(4\pi\)) oluşur! Yarısı tam \(\mathbf{2\pi}\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — İki Yüzey Arasındaki Hacim</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Önce taban projeksiyonu \(D\) üzerinde \(g_{\text{alt}}(x,y) \le g_{\text{üst}}(x,y)\) olduğunu doğrula!</li>
      <li>\(\operatorname{vol}(V) = \iint_D (g_{\text{üst}} - g_{\text{alt}})\,d(x,y)\) olarak 2B integrale indir.</li>
      <li>Simetrik tabanda tek terimleri (\(\iint_{B_R} x = 0\), \(\iint_{B_R} y = 0\)) hemen sıfırla!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 26 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(W = \{(x,y,z)\in\mathbb{R}^3 : 0 \le z \le 5 + 2x - 3y,\; x^2 + y^2 \le r^2\}\) cismi için önce hangi yarıçaplarda (\(r=2\) vs \(r=1\)) \(5+2x-3y \ge 0\) şartının tüm diskte korunduğunu kontrol et, ardından \(r=1\) için hacmi hesapla!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Pozitiflik Kontrolü</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Simetri</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Alan Çarpımı</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">Cauchy–Schwarz: \(|2x-3y| \le \sqrt{4+9}\sqrt{x^2+y^2} \le 2\sqrt{13}\) — DİKKAT! \(2\sqrt{13} \approx 7{,}21 > 5\)! Hahaha tuzak yakalandı mı?! Hayır, sınırda \(5+2x-3y\) negatif olabiliyor mu? Dur: \(z \ge 0\) şartı var! Bak \(x^2+y^2 \le 1\) olsaydı \(|2x-3y| \le \sqrt{13} \approx 3{,}6 < 5\) olurdu! Hemen kontrol et: \(5 + 2x - 3y \ge 0\) şartını sağlayan disk yarıçapı ne olmalı?</div>
    <div class="hint-panel" data-hint-panel="2">Düzeltilmiş alıştırma olarak \(x^2 + y^2 \le 1\) diskini alalım: Cauchy–Schwarz ile \(|2x-3y| \le \sqrt{13} < 4 < 5 \implies 5 + 2x - 3y > 0\) her yerde sağlanır!</div>
    <div class="hint-panel" data-hint-panel="3">Simetriden \(\iint_{B_1} x = 0\) ve \(\iint_{B_1} y = 0\), dolayısıyla \(\operatorname{vol} = 5\cdot\operatorname{Area}(B_1) = 5\pi\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm (ve altın sınav dersi!):</strong><br>
      1) Önce mutlaka \(5 + 2x - 3y \ge 0\) kontrolü yapılır! \(x^2+y^2 \le 4\) diskinde \((x,y)=(-\frac{4}{\sqrt{13}}, \frac{6}{\sqrt{13}})\) noktasında \(5 + 2x - 3y = 5 - 2\sqrt{13} < 0\) olduğu için \(0 \le z \le 5+2x-3y\) eşitsizliği diskin bir kısmında <strong>boş küme</strong> verir — yani doğrudan \(\iint_{B_2}(5+2x-3y)\) yazmak <strong>YANLIŞ</strong> olurdu!<br>
      2) \(x^2+y^2 \le 1\) üzerinde ise \(|2x-3y| \le \sqrt{2^2+(-3)^2}\cdot 1 = \sqrt{13} < 5\) olduğundan her noktada \(5+2x-3y > 0\) ve hacim \(\iint_{B_1}(5+2x-3y)\,dA = 5\pi + 0 - 0 = \mathbf{5\pi}\) çıkar! İşte 1. adımdaki sınır sırası kontrolünün neden zorunlu olduğu!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 27 ==================== -->
<div class="aufgabe-card" id="auf-a27">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 27 — Fourierkoeffizienten: Periodische Verschiebung &amp; Gerade/Ungerade Symmetrie</div>
    </div>
    <span class="page-ref">Blatt 7 • S. 1</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f : \mathbb{R} \to \mathbb{C}\) sürekli ve \(2\pi\)-periyodik olsun. \(k \in \mathbb{Z}\) için Fourier katsayıları:</p>
    \[ a_k = \frac{1}{\pi}\int_0^{2\pi}\cos(kx)f(x)\,dx, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi}\sin(kx)f(x)\,dx, \qquad c_k = \frac{1}{2\pi}\int_0^{2\pi} e^{-ikx}f(x)\,dx. \]
    <p>Her \(z \in \mathbb{R}\) için bu integrallerin \([0,2\pi]\) yerine \([z, z+2\pi]\) aralığında da aynı değeri verdiğini gösteriniz (Skript Bem. 8.3). Buradan \(f:\mathbb{R}\to\mathbb{R}\) için şunları çıkarınız:<br>
    <strong>(a)</strong> \(f\) ek olarak <strong>çift</strong> (<span class="de-term" data-tr="Çift fonksiyon: f(x) = f(−x)">gerade</span>) ise tüm \(k \in \mathbb{Z}\) için \(b_k = 0\).<br>
    <strong>(b)</strong> \(f\) ek olarak <strong>tek</strong> (<span class="de-term" data-tr="Tek fonksiyon: f(x) = −f(−x)">ungerade</span>) ise tüm \(k \in \mathbb{Z}\) için \(a_k = 0\).</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Her 2π-Periyodik g İçin ∫_z^{z+2π} g(x) dx = ∫_0^{2π} g(x) dx Kanıtı">
      \(g : \mathbb{R} \to \mathbb{C}\) sürekli ve \(2\pi\)-periyodik olsun (bizim durumumuzda \(g(x) = \cos(kx)f(x)\), \(\sin(kx)f(x)\) veya \(e^{-ikx}f(x)\) — iki \(2\pi\)-periyodik fonksiyonun çarpımı da \(2\pi\)-periyodiktir!).<br>
      \(F(z) := \displaystyle\int_z^{z+2\pi} g(x)\,dx\) tanımlayalım. \(g\) sürekli olduğundan Analizin Temel Teoremi (veya Satz 3.3 Leibniz kuralı) ile \(F\) türevlenebilirdir:
      \[ F'(z) = g(z + 2\pi)\cdot 1 - g(z)\cdot 1 = g(z) - g(z) = 0 \qquad \forall z \in \mathbb{R}. \]
      Türevi tüm \(\mathbb{R}\)'de sıfır olan fonksiyon sabittir; dolayısıyla her \(z \in \mathbb{R}\) için:
      \[ F(z) = F(0) \iff \int_z^{z+2\pi} g(x)\,dx = \int_0^{2\pi} g(x)\,dx! \]
      <em>(Not: Sadece R-integre edilebilir \(g\) için — türev kullanmadan — \(\int_z^{z+2\pi} = \int_z^0 + \int_0^{2\pi} + \int_{2\pi}^{z+2\pi}\) bölüp son integralde \(t = x - 2\pi\) koyarak \(\int_{2\pi}^{z+2\pi} g(x)\,dx = \int_0^z g(t+2\pi)\,dt = \int_0^z g(t)\,dt = -\int_z^0 g(t)\,dt\) iptaliyle aynı sonuç elde edilir!)</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bu iki satırlık kanıt (Skript Bem. 8.3), bundan sonraki tüm Fourier sorularında \([0,2\pi]\) yerine simetrik \([-\pi, \pi]\) aralığını seçmemize izin verir!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a) &amp; (b): z = −π Seçimi ve Tek Fonksiyon İptali">
      Önce genel yardımcı bilgi: Sürekli bir \(h : [-\pi, \pi] \to \mathbb{R}\) fonksiyonu <strong>tek</strong> ise (\(h(-x) = -h(x)\)), \(u = -x \implies du = -dx\) değiştirmesiyle:
      \[ \int_{-\pi}^0 h(x)\,dx = \int_{\pi}^0 h(-u)\,(-du) = \int_0^\pi \bigl(-h(u)\bigr)\,du = -\int_0^\pi h(u)\,du \implies \int_{-\pi}^\pi h(x)\,dx = 0! \]
      Şimdi 1. Adımda <strong>\(z = -\pi\)</strong> seçelim (aralık \([-\pi, -\pi+2\pi] = [-\pi, \pi]\)):
      <ul>
        <li><strong>(a) \(f\) çift ise (\(f(-x) = f(x)\)):</strong> \(\sin(-kx) = -\sin(kx)\) olduğundan \(h(x) := \sin(kx)f(x)\) için:
          \[ h(-x) = \sin(-kx)f(-x) = -\sin(kx)f(x) = -h(x) \quad (\text{tek!}) \implies b_k = \frac{1}{\pi}\int_{-\pi}^{\pi} \sin(kx)f(x)\,dx = \mathbf{0} \;\;\forall k\in\mathbb{Z}. \]
        </li>
        <li><strong>(b) \(f\) tek ise (\(f(-x) = -f(x)\)):</strong> \(\cos(-kx) = \cos(kx)\) olduğundan \(\tilde{h}(x) := \cos(kx)f(x)\) için:
          \[ \tilde{h}(-x) = \cos(-kx)f(-x) = -\cos(kx)f(x) = -\tilde{h}(x) \quad (\text{tek!}) \implies a_k = \frac{1}{\pi}\int_{-\pi}^{\pi} \cos(kx)f(x)\,dx = \mathbf{0} \;\;\forall k\in\mathbb{Z}. \]
        </li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript Lemma 8.6'daki altın simetri kurallarını (çift \(\Rightarrow b_k=0\), tek \(\Rightarrow a_k=0\)) sıfırdan ispatlamış olduk! Sınavda simetriyi görür görmez integrallerin yarısını sıfırlayabilirsin.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    Çift bir fonksiyon sadece çift taban fonksiyonlarıyla (\(\cos(kx)\)), tek bir fonksiyon sadece tek taban fonksiyonlarıyla (\(\sin(kx)\)) kurulabilir! Özellikle \(k=0\) için: tek fonksiyonda ortalama \(a_0 = 0\) çıkar ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Fourier Simetri Kontrolü (İlk 10 Saniye)</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Fonksiyon \([0,2\pi)\)'de verilse bile \(2\pi\)-periyodik uzantısını \([-\pi,\pi]\)'de çiz!</li>
      <li>\([-\pi,\pi]\)'de \(f(-x)=f(x)\) ise hemen \(b_k = 0\) ve \(a_k = \frac{2}{\pi}\int_0^\pi f(x)\cos(kx)\,dx\) yaz.</li>
      <li>\([-\pi,\pi]\)'de \(f(-x)=-f(x)\) ise hemen \(a_k = 0\) ve \(b_k = \frac{2}{\pi}\int_0^\pi f(x)\sin(kx)\,dx\) yaz.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 27 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(f(x) = (\pi - x)^2\) (\(x\in[0,2\pi]\), \(2\pi\)-periyodik uzatılmış) fonksiyonu tek mi, çift mi, yoksa hiçbiri mi? \(b_k\) katsayıları hakkında hesap yapmadan ne söylersin?</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Periyodik Uzantı</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: f(−x) Hesabı</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Sonuç</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(x \in (0, 2\pi)\) için \(2\pi - x \in (0, 2\pi)\) olur ve periyodiklikten \(f(-x) = f(2\pi - x)\)!</div>
    <div class="hint-panel" data-hint-panel="2">\(f(2\pi - x) = (\pi - (2\pi - x))^2 = (x - \pi)^2 = (\pi - x)^2 = f(x)\)!</div>
    <div class="hint-panel" data-hint-panel="3">\(f\) çift fonksiyondur \(\implies\) tüm \(k\in\mathbb{Z}\) için \(b_k = 0\)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      Her \(x \in (0,2\pi)\) için \(f(-x) = f(2\pi - x) = (\pi - (2\pi - x))^2 = (-\pi + x)^2 = (\pi - x)^2 = f(x)\). Ayrıca \(f(0) = \pi^2 = f(2\pi)\). Dolayısıyla \(f\) tüm \(\mathbb{R}\)'de <strong>çift</strong> fonksiyondur ve A27(a) gereği tüm \(k\in\mathbb{Z}\) için \(\mathbf{b_k = 0}\) çıkar!
    </div>
  </div>
</div>

<!-- ==================== AUFGABE A 28 ==================== -->
<div class="aufgabe-card" id="auf-a28">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-a">Teil A · Globalübung</span>
      <div class="aufgabe-title">Aufgabe A 28 — Fourierpolynome von \(|\sin(x)|\) &amp; \(L^2\)-Differenz \(\|T_N f - T_M f\|_2^2\)</div>
    </div>
    <span class="page-ref">Blatt 7 • S. 2</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f : [0, 2\pi] \to \mathbb{R}\), \(x \mapsto |\sin(x)|\) fonksiyonunu ele alıyoruz.<br>
    <strong>(a)</strong> \(k \in \mathbb{N}_0\) için \(a_k = \frac{1}{\pi}\int_0^{2\pi}\cos(kx)f(x)\,dx\) ve \(b_k = \frac{1}{\pi}\int_0^{2\pi}\sin(kx)f(x)\,dx\) Fourier katsayılarını belirleyiniz.<br>
    <em>Hinweis:</em> \(\displaystyle\int \sin(ax)\cos(bx)\,dx = -\left[\frac{\cos((a-b)x)}{2(a-b)} + \frac{\cos((a+b)x)}{2(a+b)}\right]\) (\(a \neq \pm b\)) özdeşliğini kanıtsız kullanabilirsiniz.<br>
    <strong>(b)</strong> \(N > M\) için Fourier polinomlarının farkının \(L^2\)-norm karesi \(\|T_N(f) - T_M(f)\|_2^2\) için bir ifade çıkarınız. <em>Hinweis:</em> İfadeyi iç çarpımlarla yazıp ilgili fonksiyonların soyut özelliklerini (ortogonallik) kullanınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Çift Simetri ⇒ bₖ = 0 ve k = 0, k = 1 Özel Durumları">
      \(|\sin(-x)| = |-\sin(x)| = |\sin(x)|\) olduğundan \(f\) <strong>çift</strong> ve \(2\pi\)-periyodiktir! Aufgabe A27(a) gereği:
      \[ \mathbf{b_k = 0 \qquad \forall k \in \mathbb{N}_0.} \]
      Ayrıca \(|\sin(x+\pi)| = |-\sin(x)| = |\sin(x)|\) (\(\pi\)-periyodik!) olduğundan \([0,2\pi]\) integralini \([0,\pi]\) ve \([\pi,2\pi]\) olarak ayırıp ikincide \(u = x - \pi\) koyalım (\(\cos(k(u+\pi)) = (-1)^k\cos(ku)\)):
      \[ a_k = \frac{1}{\pi}\int_0^\pi \sin(x)\cos(kx)\,dx + \frac{(-1)^k}{\pi}\int_0^\pi \sin(u)\cos(ku)\,du = \frac{1 + (-1)^k}{\pi}\int_0^\pi \sin(x)\cos(kx)\,dx. \]
      Hemen dev bir sonuç gelir: <strong>\(k\) tek ise \(1 + (-1)^k = 0 \implies \mathbf{a_k = 0}\)!</strong> (Özellikle \(a_1 = 0\) — böylece \(a=b=1\) bölme tehlikesi de kalmaz! İstersek doğrudan kontrol: \(\int_0^\pi \sin x\cos x\,dx = [\frac{1}{2}\sin^2 x]_0^\pi = 0\).)<br>
      • <strong>\(k = 0\) için:</strong>
      \[ a_0 = \frac{2}{\pi}\int_0^\pi \sin(x)\,dx = \frac{2}{\pi}\Big[-\cos x\Big]_0^\pi = \frac{2}{\pi}\bigl(1 - (-1)\bigr) = \mathbf{\frac{4}{\pi}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(|\sin x|\) aslında \(\pi\)-periyodik olduğu için tüm tek harmonikler (\(k=1,3,5,\dots\)) otomatik olarak yok olur!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): Çift k ≥ 2 İçin İpucu Formülüyle aₖ Hesabı">
      \(k \ge 2\) çift olsun (\(k = 2m,\; m \in \mathbb{N}\)). O zaman \(1 + (-1)^k = 2\) ve \(1-k\) ile \(1+k\) tek tam sayılardır, dolayısıyla \(\cos((1-k)\pi) = -1\) ve \(\cos((1+k)\pi) = -1\)! Verilen ipucunda \(a = 1,\; b = k\) koyalım:
      \[ \begin{aligned} a_k &= \frac{2}{\pi}\int_0^\pi \sin(x)\cos(kx)\,dx = -\frac{2}{\pi}\left[\frac{\cos((1-k)x)}{2(1-k)} + \frac{\cos((1+k)x)}{2(1+k)}\right]_{x=0}^{x=\pi} \\ &= -\frac{2}{\pi}\left[\frac{-1 - 1}{2(1-k)} + \frac{-1 - 1}{2(1+k)}\right] = -\frac{2}{\pi}\left[\frac{-1}{1-k} + \frac{-1}{1+k}\right] \\ &= \frac{2}{\pi}\left(\frac{1}{1-k} + \frac{1}{1+k}\right) = \frac{2}{\pi}\cdot\frac{(1+k) + (1-k)}{1 - k^2} = \frac{4}{\pi(1 - k^2)} = \mathbf{-\frac{4}{\pi(k^2 - 1)}}! \end{aligned} \]
      Özet (\(k \in \mathbb{N}_0\)):
      \[ \boxed{a_0 = \frac{4}{\pi}, \qquad a_k = \begin{cases} -\dfrac{4}{\pi(k^2 - 1)}, & k \ge 2 \text{ çift } (k = 2m), \\ 0, & k \text{ tek}, \end{cases} \qquad b_k = 0.} \]
      Yani \(T_{2M}(f)(x) = \dfrac{2}{\pi} - \dfrac{4}{\pi}\displaystyle\sum_{m=1}^{M}\dfrac{\cos(2mx)}{4m^2 - 1}\).
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üst ve alt sınırda \((-1) - 1 = -2\) paydaki \(2\) ile sadeleşti, ortak payda \(1-k^2\) ile \(k\) terimleri birbirini götürdü ve \(a_{2m} = -\frac{4}{\pi(4m^2-1)}\) elde edildi!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Ortogonallikle ‖T_N(f) − T_M(f)‖₂² İfadesi">
      \(N > M\) olsun. \(T_N(f)\) ile \(T_M(f)\)'nin farkında \(0 \le k \le M\) terimleri tamamen sadeleşir:
      \[ T_N(f)(x) - T_M(f)(x) = \sum_{k=M+1}^{N} a_k\cos(kx) \]
      (\(b_k = 0\) olduğu için sinüs terimi yoktur). Şimdi Skript Kap. 8.1 Lemma 8.1'deki standart \(L^2\) iç çarpımını kullanalım:
      \[ \langle g, h \rangle = \frac{1}{2\pi}\int_0^{2\pi} g(x)\,\overline{h(x)}\,dx, \qquad \|g\|_2^2 = \langle g, g \rangle. \]
      Kosinüs taban fonksiyonlarının ortogonallik bağıntısı (\(k, \ell \ge 1\)):
      \[ \langle \cos(kx), \cos(\ell x) \rangle = \frac{1}{2\pi}\int_0^{2\pi} \cos(kx)\cos(\ell x)\,dx = \begin{cases} \frac{1}{2}, & k = \ell, \\ 0, & k \neq \ell. \end{cases} \]
      İç çarpımın çift doğrusallığını (Bilinearität) açalım:
      \[ \begin{aligned} \|T_N(f) - T_M(f)\|_2^2 &= \left\langle \sum_{k=M+1}^N a_k\cos(kx),\; \sum_{\ell=M+1}^N a_\ell\cos(\ell x)\right\rangle \\ &= \sum_{k=M+1}^N \sum_{\ell=M+1}^N a_k a_\ell \underbrace{\langle \cos(kx), \cos(\ell x)\rangle}_{=\,\frac{1}{2}\delta_{k\ell}} = \frac{1}{2}\sum_{k=M+1}^N a_k^2. \end{aligned} \]
      \(a_k\) değerlerini yerine koyduğumuzda (\(a_k = 0\) tek \(k\)'lar için, \(a_{2m}^2 = \frac{16}{\pi^2(4m^2-1)^2}\)):
      \[ \boxed{\|T_N(f) - T_M(f)\|_2^2 = \frac{1}{2}\sum_{M < k \le N,\; k \text{ çift}} \frac{16}{\pi^2(k^2-1)^2} = \frac{8}{\pi^2}\sum_{M/2 < m \le N/2} \frac{1}{(4m^2 - 1)^2}.} \]
      <em>(Not: Eğer ders/alıştırma metninde \(1/(2\pi)\) normalizasyonu olmadan \(\|g\|_{L^2(0,2\pi)}^2 = \int_0^{2\pi}|g(x)|^2\,dx\) kullanılıyorsa \(\langle\cos kx,\cos\ell x\rangle = \pi\delta_{k\ell}\) olur ve sonuç yukarıdakinin \(2\pi\) katı, yani \(\pi\sum_{k=M+1}^N a_k^2 = \frac{16}{\pi}\sum_{M/2 < m \le N/2}\frac{1}{(4m^2-1)^2}\) çıkar. Her iki notasyonu da bilmek sınavda tam puanı garantiler!)</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(k\neq\ell\) çapraz terimlerinin ortogonallikten sıfırlanması (Pisagor Teoremi!) sayesinde \(\|T_N f - T_M f\|_2^2\) doğrudan bir yakınsak serinin kuyruğuna dönüştü — bu aynı zamanda \((T_N f)\)'nin \(L^2\)'de Cauchy dizisi olduğunu gösterir!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(x = 0\) koyalım (\(|\sin 0| = 0\)): \(\frac{2}{\pi} - \frac{4}{\pi}\sum_{m=1}^\infty \frac{1}{(2m-1)(2m+1)} = \frac{2}{\pi} - \frac{2}{\pi}\sum_{m=1}^\infty\left(\frac{1}{2m-1}-\frac{1}{2m+1}\right) = \frac{2}{\pi} - \frac{2}{\pi}\cdot 1 = \mathbf{0} = |\sin 0|\)! Teleskopik toplam nokta atışı tuttu!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Çift/Tek + Periyot Yarılanma &amp; \(L^2\)-Fark Normu</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Önce çift/tek simetriyi ve varsa \(\pi\)-periyodikliği (\(f(x+\pi)=f(x)\implies\) tek harmonikler \(0\)) yakala!</li>
      <li>\(\int\sin(ax)\cos(bx)\) formülünde \(a = \pm b\) durumunu daima ayrı hesapla.</li>
      <li>\(\|T_N f - T_M f\|_2^2\) için asla integral açma — doğrudan Pisagor/ortogonallik (\(\frac{1}{2}\sum_{M+1}^N (a_k^2+b_k^2)\) veya \(\sum_{M<|k|\le N}|c_k|^2\)) yaz!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (A 28 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(g(x) = |\cos(x)|\) fonksiyonunun Fourier katsayılarını <strong>yeni integral almadan</strong> A28 sonucundan ve \(g(x) = |\sin(x + \frac{\pi}{2})|\) kaydırmasından (Lemma 8.6) çıkar!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: Kaydırma</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: cos(2m(x+π/2))</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: İşaret Değişimi</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(|\cos x| = |\sin(x + \frac{\pi}{2})|\), yani \(f(x + \frac{\pi}{2})\)!</div>
    <div class="hint-panel" data-hint-panel="2">\(\cos\!\big(2m(x + \frac{\pi}{2})\big) = \cos(2mx + m\pi) = (-1)^m\cos(2mx)\)!</div>
    <div class="hint-panel" data-hint-panel="3">\(a_0 = \frac{4}{\pi}\), \(a_{2m} = \frac{4(-1)^{m+1}}{\pi(4m^2-1)}\), tek \(a_k = 0\), \(b_k = 0\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      A28'deki \(|\sin x| \sim \frac{2}{\pi} - \frac{4}{\pi}\sum_{m=1}^\infty \frac{\cos(2mx)}{4m^2-1}\) açılımında \(x \mapsto x + \frac{\pi}{2}\) yazalım (\(\cos(2mx + m\pi) = (-1)^m\cos(2mx)\)):
      \[ |\cos x| = \left|\sin\!\left(x+\frac{\pi}{2}\right)\right| \sim \frac{2}{\pi} - \frac{4}{\pi}\sum_{m=1}^\infty \frac{(-1)^m\cos(2mx)}{4m^2 - 1} = \frac{2}{\pi} + \frac{4}{\pi}\sum_{m=1}^\infty \frac{(-1)^{m-1}\cos(2mx)}{4m^2 - 1}. \]
      (Sağlama \(x=0\): \(\frac{2}{\pi} + \frac{4}{\pi}(\frac{1}{3} - \frac{1}{15} + \dots) \approx 0{,}637 + 0{,}340 \approx 1 = |\cos 0|\) ✓!)
    </div>
  </div>
</div>

<div class="blatt-divider">Teil B — Kleingruppenübung / KGÜ (Aufgabe B 16 – B 18)</div>

<!-- ==================== AUFGABE B 16 ==================== -->
<div class="aufgabe-card" id="auf-b16">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 16 — Viertelkugel: 3D Normalbereich &amp; Cavalierisches Prinzip</div>
    </div>
    <span class="page-ref">Blatt 7 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(G := \{(x,y,z) \in \mathbb{R}^3 : y, z \ge 0,\; x^2 + y^2 + z^2 \le 1\} \subset \mathbb{R}^3\) çeyrek küresini ele alıyoruz.<br>
    <strong>(a)</strong> \(G\)'yi üç boyutlu Normalbereich olarak ifade ediniz ve \(\displaystyle\int_G y z\,dx\,dy\,dz\) integralini hesaplayınız.<br>
    <strong>(b)</strong> \(G\)'nin hacmini <span class="de-term" data-tr="Cavalieri İlkesi">Cavalierisches Prinzip</span> ile hesaplayınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): 3B Normalbereich Kurulumu">
      \(x\) serbesttir (\(-1 \le x \le 1\)), \(y \ge 0\) ve \(z \ge 0\) olduğundan her sabit \(x\)'te \((y,z)\) birinci çeyrek daireyi (\(y^2+z^2 \le 1-x^2\)) tarar:
      \[ G = \Big\{(x,y,z)\in\mathbb{R}^3 : -1 \le x \le 1,\;\; 0 \le y \le \sqrt{1 - x^2},\;\; 0 \le z \le \sqrt{1 - x^2 - y^2}\Big\}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(z\) ve \(y\)'nin ikisi de birinci kuvvetle (\(y\cdot z\)) integranda girdiği için içten dışa aldığımızda köklerin hepsi kare alınarak anında yok olacak!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): İçeriden Dışarıya 3 Katlı İntegral (Sonuç = 2/15)">
      1) <strong>İç \(z\)-integrali:</strong>
      \[ \int_0^{\sqrt{1-x^2-y^2}} yz\,dz = y\left[\frac{z^2}{2}\right]_0^{\sqrt{1-x^2-y^2}} = \frac{1}{2}y(1 - x^2 - y^2). \]
      2) <strong>Orta \(y\)-integrali</strong> (\(r^2 := 1 - x^2\) kısaltmasıyla, \(y \in [0, r]\)):
      \[ \begin{aligned} \frac{1}{2}\int_0^r \bigl(r^2 y - y^3\bigr)\,dy &= \frac{1}{2}\left[\frac{r^2 y^2}{2} - \frac{y^4}{4}\right]_0^r = \frac{1}{2}\left(\frac{r^4}{2} - \frac{r^4}{4}\right) \\ &= \frac{1}{2}\cdot\frac{r^4}{4} = \frac{r^4}{8} = \frac{(1 - x^2)^2}{8}. \end{aligned} \]
      3) <strong>Dış \(x\)-integrali</strong> (\((1-x^2)^2 = 1 - 2x^2 + x^4\) çift fonksiyon \(\implies 2\int_0^1\)):
      \[ \begin{aligned} \int_G yz\,dx\,dy\,dz &= \frac{1}{8}\int_{-1}^{1} (1 - 2x^2 + x^4)\,dx = \frac{2}{8}\int_0^1 (1 - 2x^2 + x^4)\,dx \\ &= \frac{1}{4}\left[x - \frac{2}{3}x^3 + \frac{1}{5}x^5\right]_0^1 = \frac{1}{4}\left(1 - \frac{2}{3} + \frac{1}{5}\right) \\ &= \frac{1}{4}\cdot\frac{15 - 10 + 3}{15} = \frac{1}{4}\cdot\frac{8}{15} = \mathbf{\frac{2}{15}}. \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Dikkat et: \(x \in [-1, 1]\) iki taraflı olduğu için (1. oktantta \(\frac{1}{15}\) çıkan değer) çeyrek kürede \(2\times\frac{1}{15} = \frac{2}{15}\) olur! \(r^2 = 1-x^2\) kısaltması karekök karmaşasını tamamen temizledi.</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Cavalieri İlkesi İle Çeyrek Küre Hacmi = π/3">
      \(x \in [-1, 1]\) kesit düzlemi sabitlendiğinde \(S(x) = \{(y,z) : y \ge 0,\; z \ge 0,\; y^2 + z^2 \le 1 - x^2\}\) yarıçapı \(r(x) = \sqrt{1 - x^2}\) olan bir <strong>çeyrek dairedir</strong>! Alanı:
      \[ \operatorname{Area}\!\big(S(x)\big) = \frac{1}{4}\pi\,r(x)^2 = \frac{\pi}{4}(1 - x^2). \]
      Cavalieri İlkesi (Satz 3.15) ile hacim:
      \[ \operatorname{vol}(G) = \int_{-1}^{1} \frac{\pi}{4}(1 - x^2)\,dx = \frac{\pi}{4}\cdot 2\int_0^1 (1 - x^2)\,dx = \frac{\pi}{2}\left[x - \frac{x^3}{3}\right]_0^1 = \frac{\pi}{2}\cdot\frac{2}{3} = \mathbf{\frac{\pi}{3}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Birim kürenin hacmi \(\frac{4\pi}{3}\)'tür; \(y \ge 0,\; z \ge 0\) şartı küreyi tam dörde böler: \(\frac{1}{4}\cdot\frac{4\pi}{3} = \frac{\pi}{3}\) ✓!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(G\) içinde \(y^2 + z^2 \le 1\) olduğundan AM–GM ile \(0 \le yz \le \frac{y^2+z^2}{2} \le \frac{1}{2}\). Dolayısıyla \(0 < \int_G yz \le \frac{1}{2}\cdot\frac{\pi}{3} = \frac{\pi}{6} \approx 0{,}524\); gerçekten \(\frac{2}{15} \approx 0{,}133\) bu aralığın tam içinde!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Küre Parçalarında Kartesisch Normalbereich</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Tek kuvvetli değişkenleri (\(y, z\)) iç integrallere koy ki \(\int y\,dy = \frac{1}{2}y^2\) karekökleri anında temizlesin!</li>
      <li>\(r^2 := 1 - x^2\) kısaltmasını kullan, sonda çift fonksiyon \(2\int_0^1\) ile hesapla.</li>
      <li>Cavalieri'de daima yarıçapı \(r(x) = \sqrt{R^2-x^2}\) olan kesit dilimini (tam/yarım/çeyrek daire) tanı.</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 16 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>\(G_+ = \{(x,y,z)\in\mathbb{R}^3 : x,y,z \ge 0,\; x^2+y^2+z^2 \le 1\}\) (1. oktant sekizde bir küre) üzerinde \(\displaystyle\int_{G_+} x y z\,dx\,dy\,dz\) integralini hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: İç İki İntegral</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Dış x-İntegrali</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: u = 1 − x²</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">B16(a) Adım 2'den: iç \(z\) ve \(y\) integralleri \(\frac{(1-x^2)^2}{8}\) veriyordu!</div>
    <div class="hint-panel" data-hint-panel="2">Şimdi \(x \in [0,1]\) üzerinde \(\frac{1}{8}\int_0^1 x(1-x^2)^2\,dx\) al!</div>
    <div class="hint-panel" data-hint-panel="3">\(u = 1 - x^2 \implies x\,dx = -\frac{1}{2}du\): \(\frac{1}{16}\int_0^1 u^2\,du = \frac{1}{48}\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      B16(a)'daki iç iki integrali doğrudan kullanarak:
      \[ \int_{G_+} xyz\,dx\,dy\,dz = \int_0^1 x\cdot\frac{(1-x^2)^2}{8}\,dx \stackrel{u=1-x^2}{=} \frac{1}{16}\int_0^1 u^2\,du = \frac{1}{16}\cdot\frac{1}{3} = \mathbf{\frac{1}{48}}. \]
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 17 ==================== -->
<div class="aufgabe-card" id="auf-b17">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 17 — Randorientierung bei zwei Löchern &amp; Greensche Formel</div>
    </div>
    <span class="page-ref">Blatt 7 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(B := \{(x,y) \in \mathbb{R}^2 : x^2 + y^2 \le 9\}\), \(L_1 := \{(x,y) \in \mathbb{R}^2 : (x-1)^2 + y^2 < \frac{1}{4}\}\) ve \(L_2 := \{(x,y) \in \mathbb{R}^2 : (x+1)^2 + y^2 < \frac{1}{4}\}\) olsun. \(D := B \setminus (L_1 \cup L_2)\) bölgesi ve \(\mathbf{F}(x,y) = \dfrac{1}{2}(-y, x)^\top\) vektör alanını ele alıyoruz.<br>
    <strong>(a)</strong> \(D\)'nin pozitif yönlendirilmiş sınırını (<span class="de-term" data-tr="Pozitif Yönlü Sınır (Sol El Kuralı)">positiv orientierter Rand</span>) tanımlayınız ve tüm sınır bileşenlerini parametrelendirerek \(\displaystyle\int_{\partial D}\mathbf{F}\cdot d\mathbf{x}\) integralini hesaplayınız.<br>
    <strong>(b)</strong> Sonucu düzlemdeki Green formüllerinden (Satz 4.3 / Bem. 4.4) biriyle doğrulayınız.</p>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 620 220" width="620" height="220" role="img" aria-label="Yarıçapı 3 olan disk B içinde iki delik L1 ve L2: dış sınır CCW, iç delikler CW yönlü">
      <!-- Center (175, 110), scale 30px/unit -> R=3 is 90px, centers (+-1,0) at 205 & 145, r=0.5 is 15px -->
      <circle cx="175" cy="110" r="90" fill="var(--rwth-blue)" fill-opacity="0.16" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- Holes -->
      <circle cx="145" cy="110" r="16" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.4" />
      <circle cx="205" cy="110" r="16" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.4" />
      <!-- Orientation labels -->
      <text x="175" y="14" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Dış Sınır ∂B (r=3): CCW (↺) +9π</text>
      <text x="145" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">L₂</text>
      <text x="205" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">L₁</text>
      <text x="145" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">CW (↻)</text>
      <text x="205" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">CW (↻)</text>
      <text x="175" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-muted)">D = B \ (L₁ ∪ L₂)</text>
      <!-- Right info box -->
      <rect x="302" y="24" width="302" height="172" rx="11" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.4" />
      <text x="453" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">Sol El Kuralı &amp; Planimeter (½(-y, x))</text>
      <text x="316" y="74" font-size="11.2" font-weight="700" fill="var(--rwth-blue)">• γ₀ (∂B, CCW): ∫ = +9π</text>
      <text x="316" y="98" font-size="11.2" font-weight="700" fill="var(--accent-red)">• γ₁ (∂L₁, CW!): ∫ = −π/4 (merkez (1,0) düşer!)</text>
      <text x="316" y="122" font-size="11.2" font-weight="700" fill="var(--accent-red)">• γ₂ (∂L₂, CW!): ∫ = −π/4 (merkez (−1,0) düşer!)</text>
      <text x="453" y="152" text-anchor="middle" font-size="11.5" fill="var(--text)">Green: rot F = ½(1−(−1)) = 1 ⇒ ∬_D 1 = Area(D)</text>
      <text x="453" y="178" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">Toplam = 9π − π/4 − π/4 = 17π/2 ✓</text>
    </svg>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Pozitif Yönlü 3 Sınır Bileşenini Parametrelendir">
      Skript Def. 4.1 (Sol El Kuralı): Sınır üzerinde yürürken \(D\) bölgesi daima <strong>SOL</strong> tarafımızda kalmalıdır!
      <ul>
        <li><strong>Dış sınır \(\partial B\) (CCW — saat yönü tersi):</strong>
          \[ \gamma_0(t) = \begin{pmatrix} 3\cos t \\ 3\sin t \end{pmatrix}, \quad \dot{\gamma}_0(t) = \begin{pmatrix} -3\sin t \\ 3\cos t \end{pmatrix}, \quad t \in [0, 2\pi]. \]
        </li>
        <li><strong>İç delik 1 \(\partial L_1\) (merkez \((1,0)\), yarıçap \(\frac{1}{2}\), CW — SAAT YÖNÜNDE!):</strong>
          \[ \gamma_1(t) = \begin{pmatrix} 1 + \frac{1}{2}\cos t \\ -\frac{1}{2}\sin t \end{pmatrix}, \quad \dot{\gamma}_1(t) = \begin{pmatrix} -\frac{1}{2}\sin t \\ -\frac{1}{2}\cos t \end{pmatrix}, \quad t \in [0, 2\pi]. \]
        </li>
        <li><strong>İç delik 2 \(\partial L_2\) (merkez \((-1,0)\), yarıçap \(\frac{1}{2}\), CW — SAAT YÖNÜNDE!):</strong>
          \[ \gamma_2(t) = \begin{pmatrix} -1 + \frac{1}{2}\cos t \\ -\frac{1}{2}\sin t \end{pmatrix}, \quad \dot{\gamma}_2(t) = \begin{pmatrix} -\frac{1}{2}\sin t \\ -\frac{1}{2}\cos t \end{pmatrix}, \quad t \in [0, 2\pi]. \]
        </li>
      </ul>
      <em>(Not: \(L_1 \cup L_2 \subset \operatorname{int}(B)\) ve \(\overline{L_1} \cap \overline{L_2} = \emptyset\) çünkü merkezler arası uzaklık \(2 > \frac{1}{2}+\frac{1}{2} = 1\) ve \(1+\frac{1}{2} = 1{,}5 < 3\)!)</em>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Deliklerin çevresinde saat yönünde (\((x_0 + r\cos t,\; y_0 - r\sin t)^\top\)) döndüğümüzde \(D\) bölgesi solumuzda, delik ise sağımızda kalır!</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (a): Üç Çizgi İntegralini Ayrı Ayrı Hesapla">
      • <strong>Dış sınır \(\gamma_0\):</strong>
      \[ \mathbf{F}(\gamma_0(t))\cdot\dot{\gamma}_0(t) = \frac{1}{2}\begin{pmatrix}-3\sin t \\ 3\cos t\end{pmatrix}\cdot\begin{pmatrix}-3\sin t \\ 3\cos t\end{pmatrix} = \frac{9}{2}(\sin^2 t + \cos^2 t) = \frac{9}{2}. \]
      \[ \int_{\gamma_0}\mathbf{F}\cdot d\mathbf{x} = \int_0^{2\pi}\frac{9}{2}\,dt = \mathbf{9\pi}. \]
      • <strong>İç delik \(\gamma_1\):</strong> \(\mathbf{F}(\gamma_1(t)) = \frac{1}{2}\begin{pmatrix} \frac{1}{2}\sin t \\ 1 + \frac{1}{2}\cos t \end{pmatrix}\). Skaler çarpım:
      \[ \begin{aligned} \mathbf{F}(\gamma_1(t))\cdot\dot{\gamma}_1(t) &= \frac{1}{2}\left[\left(\frac{1}{2}\sin t\right)\left(-\frac{1}{2}\sin t\right) + \left(1 + \frac{1}{2}\cos t\right)\left(-\frac{1}{2}\cos t\right)\right] \\ &= \frac{1}{2}\left[-\frac{1}{4}\sin^2 t - \frac{1}{2}\cos t - \frac{1}{4}\cos^2 t\right] = -\frac{1}{8} - \frac{1}{4}\cos t. \end{aligned} \]
      \(\int_0^{2\pi}\cos t\,dt = 0\) olduğundan:
      \[ \int_{\gamma_1}\mathbf{F}\cdot d\mathbf{x} = \int_0^{2\pi}\left(-\frac{1}{8} - \frac{1}{4}\cos t\right)dt = -\frac{2\pi}{8} - 0 = \mathbf{-\frac{\pi}{4}}. \]
      • <strong>İç delik \(\gamma_2\):</strong> \(\mathbf{F}(\gamma_2(t))\cdot\dot{\gamma}_2(t) = -\frac{1}{8} + \frac{1}{4}\cos t \implies \displaystyle\int_{\gamma_2}\mathbf{F}\cdot d\mathbf{x} = \mathbf{-\frac{\pi}{4}}\).<br>
      • <strong>Toplam:</strong>
      \[ \int_{\partial D}\mathbf{F}\cdot d\mathbf{x} = 9\pi - \frac{\pi}{4} - \frac{\pi}{4} = 9\pi - \frac{\pi}{2} = \mathbf{\frac{17\pi}{2}}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Merkez kaydırması \((\pm 1, 0)\)'dan gelen \(\mp\frac{1}{4}\cos t\) terimi tam periyotta sıfırlandı — Planimeter alanı şeklin düzlemde nerede durduğundan bağımsızdır!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (b): Greensche Formel (2B Stokes — Satz 4.3 / Bem. 4.4) İle Sağlama">
      \(\mathbf{F}(x,y) = (-\frac{1}{2}y,\; \frac{1}{2}x)^\top\) tüm \(\mathbb{R}^2\)'de \(C^\infty\):
      \[ \operatorname{rot}\mathbf{F} = \frac{\partial}{\partial x}\!\left(\frac{1}{2}x\right) - \frac{\partial}{\partial y}\!\left(-\frac{1}{2}y\right) = \frac{1}{2} - \left(-\frac{1}{2}\right) = \mathbf{1}. \]
      Satz 4.3 / Bem. 4.4 (Greensche Formel) gereği:
      \[ \int_{\partial D}\mathbf{F}\cdot d\mathbf{x} = \iint_D \operatorname{rot}\mathbf{F}\,d(x,y) = \iint_D 1\,d(x,y) = \operatorname{Area}(D). \]
      Delikler ayrık ve \(B\)'nin tam içinde olduğundan:
      \[ \operatorname{Area}(D) = \operatorname{Area}(B) - \operatorname{Area}(L_1) - \operatorname{Area}(L_2) = \pi\cdot 3^2 - \pi\left(\frac{1}{2}\right)^2 - \pi\left(\frac{1}{2}\right)^2 = 9\pi - \frac{\pi}{4} - \frac{\pi}{4} = \mathbf{\frac{17\pi}{2}} \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Deliklerin yönünü yanlışlıkla CCW alsaydık \(9\pi + \frac{\pi}{2} = \frac{19\pi}{2}\) bulup Green ile çelişirdik — Green formülü iç deliklerin CW yönünü anında doğruladı!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    \(\mathbf{F} = \frac{1}{2}(-y,x)^\top\) tam olarak Skript Bsp. 4.8 Planimeter vektör alanıdır! Dolayısıyla pozitif yönlü sınır integrali her zaman bölgenin net alanı \(\operatorname{Area}(D) = \frac{17\pi}{2} < 9\pi\) olmak zorundadır ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Çok Delikli Bölgelerde Green / 2B Stokes</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>Dış sınırı daima <strong>CCW</strong>, içerideki her deliği daima <strong>CW</strong> (\((x_0 + r\cos t,\; y_0 - r\sin t)\)) parametrelendir!</li>
      <li>İç deliklerin birbiriyle ve dış sınırla kesişmediğini 1 cümlede doğrula.</li>
      <li>\(\operatorname{rot}\mathbf{F}\) sabitse Green sonucu doğrudan \((\operatorname{rot}\mathbf{F})\cdot(\text{Dış Alan} - \sum \text{Delik Alanları})\)'dır!</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 17 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>Yarıçapı \(R=4\) olan diskten, merkezleri \((\pm 2, 0)\) ve yarıçapları \(r=1\) olan iki ayrık daire çıkarılıyor (\(D'\)). \(\mathbf{G}(x,y) = (-3y + e^x,\; 2x + \cos y)^\top\) için \(\int_{\partial D'}\mathbf{G}\cdot d\mathbf{x}\) değerini hesapla.</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: rot G</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: Area(D')</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Çarpım</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(\operatorname{rot}\mathbf{G} = \partial_x(2x+\cos y) - \partial_y(-3y+e^x) = 2 - (-3) = 5\) (sabit!).</div>
    <div class="hint-panel" data-hint-panel="2">\(\operatorname{Area}(D') = \pi\cdot 4^2 - 2\cdot(\pi\cdot 1^2) = 16\pi - 2\pi = 14\pi\).</div>
    <div class="hint-panel" data-hint-panel="3">\(5 \cdot 14\pi = 70\pi\)!</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      \(e^x\) ve \(\cos y\) terimleri \(\operatorname{rot}\mathbf{G}\) alınırken sıfırlanır: \(\operatorname{rot}\mathbf{G} = 2 - (-3) = 5\). Delikler ayrık ve \(B_4\) içinde olduğundan Green ile:
      \[ \int_{\partial D'}\mathbf{G}\cdot d\mathbf{x} = \iint_{D'} 5\,dA = 5\cdot(16\pi - \pi - \pi) = \mathbf{70\pi}. \]
    </div>
  </div>
</div>

<!-- ==================== AUFGABE B 18 ==================== -->
<div class="aufgabe-card" id="auf-b18">
  <div class="aufgabe-head">
    <div>
      <span class="teil-badge teil-b">Teil B · KGÜ</span>
      <div class="aufgabe-title">Aufgabe B 18 — Alternative Darstellung des Dirichletkerns \(D_N(t)\)</div>
    </div>
    <span class="page-ref">Blatt 7 • S. 3</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>DE · Orijinal Soru:</strong> \(f : \mathbb{R} \to \mathbb{C}\) \(2\pi\)-periyodik ve \([0,2\pi]\) üzerinde R-integre edilebilir olsun. \(N \in \mathbb{N}\) için \(T_N f\), \(f\)'nin \(N\)-inci Fourier polinomu ve \(D_N(t) := \displaystyle\sum_{k=-N}^{N} e^{ikt}\) ise <span class="de-term" data-tr="Dirichlet Çekirdeği">Dirichlet-Kern</span> olsun.<br>
    <strong>(a)</strong> \(T_N f(x) = \dfrac{1}{2\pi}\displaystyle\int_0^{2\pi} D_N(x-y)f(y)\,dy\) olduğunu gösteriniz.<br>
    <strong>(b)</strong> Trigonometrik taban fonksiyonlarının ortogonallik bağıntısı yardımıyla \(T_N(T_N f) = T_N f\) (projeksiyon özelliği) olduğunu gösteriniz.<br>
    <strong>(c)</strong> \(\sin\!\left(\frac{t}{2}\right)\displaystyle\sum_{k=-N}^{N} e^{ikt} = \sin\!\left(\left(N+\frac{1}{2}\right)t\right)\) olduğunu gösteriniz ve buradan kapalı \(D_N(t)\) formülünü çıkarınız.</p>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım (a): Sonlu Toplam İle İntegrali Yer Değiştir (T_N f = D_N ∗ f)">
      Tanım gereği \(c_k = \frac{1}{2\pi}\int_0^{2\pi} f(y)e^{-iky}\,dy\). Bunu \(T_N f(x) = \sum_{k=-N}^{N} c_k e^{ikx}\) içine koyalım. Toplam <strong>sonlu</strong> olduğundan (integral doğrusallığı) \(\sum\) ile \(\int\) yer değiştirir ve \(y\)'den bağımsız \(e^{ikx}\) içeri girer:
      \[ \begin{aligned} T_N f(x) &= \sum_{k=-N}^{N} \left(\frac{1}{2\pi}\int_0^{2\pi} f(y)e^{-iky}\,dy\right)e^{ikx} = \frac{1}{2\pi}\int_0^{2\pi} \left(\sum_{k=-N}^{N} e^{ikx}e^{-iky}\right)f(y)\,dy \\ &= \frac{1}{2\pi}\int_0^{2\pi} \left(\sum_{k=-N}^{N} e^{ik(x-y)}\right)f(y)\,dy = \frac{1}{2\pi}\int_0^{2\pi} D_N(x-y)f(y)\,dy \;\checkmark! \end{aligned} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript Kap. 8.5'teki temel Faltung temsilini (\(T_N f = D_N \ast f\)) tek bir adımı bile atlamadan kurduk.</div>
    </div>

    <div class="step-item" data-step-title="2. Adım (b): Ortogonallik İle Projeksiyon Özelliği T_N(T_N f) = T_N f">
      \(g := T_N f = \sum_{m=-N}^{N} c_m(f)\,\hat{e}_m\) olsun (\(\hat{e}_m(x) = e^{imx}\)). Lemma 8.1 (ONS ortogonallik: \(\langle \hat{e}_m, \hat{e}_k \rangle = \delta_{mk}\)) ile \(g\)'nin \(k\)-inci Fourier katsayısını (\(|k| \le N\)) hesaplayalım:
      \[ c_k(T_N f) = \langle T_N f,\, \hat{e}_k \rangle = \left\langle \sum_{m=-N}^{N} c_m(f)\,\hat{e}_m,\; \hat{e}_k \right\rangle = \sum_{m=-N}^{N} c_m(f)\underbrace{\langle \hat{e}_m, \hat{e}_k \rangle}_{=\,\delta_{mk}} = c_k(f)! \]
      Her \(|k| \le N\) için \(c_k(T_N f) = c_k(f)\) olduğundan \(T_N(T_N f)\) toplamı birebir \(T_N f\)'yi verir:
      \[ T_N(T_N f)(x) = \sum_{k=-N}^{N} c_k(T_N f)\,e^{ikx} = \sum_{k=-N}^{N} c_k(f)\,e^{ikx} = T_N f(x) \;\checkmark! \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(T_N\) operatörü \(V_N\) alt uzayına yapılan bir <strong>dik izdüşüm (idempotent projeksiyon: \(T_N^2 = T_N\))</strong> olduğu için zaten \(V_N\)'de bulunan bir polinomu değiştirmez!</div>
    </div>

    <div class="step-item" data-step-title="3. Adım (c): Teleskopik Toplamla sin(t/2)·D_N(t) = sin((N+1/2)t)">
      Euler özdeşliği \(\sin\!\left(\frac{t}{2}\right) = \dfrac{e^{it/2} - e^{-it/2}}{2i}\) ifadesini \(D_N(t) = \sum_{k=-N}^{N} e^{ikt}\) ile çarpalım:
      \[ \begin{aligned} \sin\!\left(\frac{t}{2}\right)\sum_{k=-N}^{N} e^{ikt} &= \frac{1}{2i}\sum_{k=-N}^{N} \bigl(e^{it/2} - e^{-it/2}\bigr)e^{ikt} \\ &= \frac{1}{2i}\sum_{k=-N}^{N} \left(e^{i\left(k+\frac{1}{2}\right)t} - e^{i\left(k-\frac{1}{2}\right)t}\right). \end{aligned} \]
      Bu kusursuz bir <strong>teleskopik toplamdır</strong>! \(a_k := e^{i(k+\frac{1}{2})t}\) dersek genel terim \(a_k - a_{k-1}\)'dir; bütün ara terimler birbirini götürür, sadece en üst (\(k=N\)) ve en alt (\(k=-N\)) terim kalır:
      \[ \begin{aligned} \sin\!\left(\frac{t}{2}\right)D_N(t) &= \frac{1}{2i}\left(e^{i\left(N+\frac{1}{2}\right)t} - e^{i\left(-N-\frac{1}{2}\right)t}\right) \\ &= \frac{e^{i\left(N+\frac{1}{2}\right)t} - e^{-i\left(N+\frac{1}{2}\right)t}}{2i} = \mathbf{\sin\!\left(\left(N+\frac{1}{2}\right)t\right)} \;\checkmark! \end{aligned} \]
      Şimdi iki durumu ayıralım:
      <ul>
        <li><strong>\(\sin(t/2) \neq 0 \iff t \notin \{2\pi k : k \in \mathbb{Z}\}\):</strong> Her iki tarafı \(\sin(t/2)\)'ye böleriz: \(D_N(t) = \dfrac{\sin\!\left(\left(N+\frac{1}{2}\right)t\right)}{\sin(t/2)}\).</li>
        <li><strong>\(t = 2\pi m\) (\(m \in \mathbb{Z}\)):</strong> Her \(k\) için \(e^{ik\cdot 2\pi m} = 1\) olduğundan doğrudan tanımdan: \(D_N(2\pi m) = \sum_{k=-N}^{N} 1 = \mathbf{2N + 1}\)!</li>
      </ul>
      \[ \boxed{D_N(t) = \begin{cases} \dfrac{\sin\!\left(\left(N+\frac{1}{2}\right)t\right)}{\sin(t/2)}, & t \in \mathbb{R} \setminus \{2\pi k : k \in \mathbb{Z}\}, \\ 2N + 1, & \text{sonst.} \end{cases}} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Geometrik seri formülüne bile gerek kalmadan \(\sin(t/2) = (e^{it/2}-e^{-it/2})/(2i)\) teleskopik hilesiyle Skript Lemma 8.19'u 3 satırda ispatladık!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">El İle Sağlama (Plausibilitätsprüfung)</div>
    L'Hôpital testi (\(t \to 0\)): \(\lim_{t\to 0}\frac{\sin((N+1/2)t)}{\sin(t/2)} = \frac{N+1/2}{1/2} = \mathbf{2N+1} = D_N(0)\) (süreklilik tutuyor ✓!). Ayrıca \(N=1\) için: \(\frac{\sin(3t/2)}{\sin(t/2)} = 1 + 2\cos t = e^{-it} + 1 + e^{it}\) ✓!
  </div>

  <div class="rezept-box">
    <div class="rezept-title">Çözüm Tarifi (Rezept) — Dirichlet Çekirdeği &amp; Trigonometrik Toplamlar</div>
    <ol style="margin:6px 0 0 18px;line-height:1.65">
      <li>\(\sum_{k=-N}^N e^{ikt}\) veya \(\sum_{k=1}^N \cos(kt)\) kapalı formülü sorulduğunda her zaman \(\sin(t/2) = \frac{e^{it/2}-e^{-it/2}}{2i}\) ile çarpıp teleskopik aç!</li>
      <li>Paydanın sıfır olduğu \(t = 2\pi m\) noktalarını mutlaka ayrı durum olarak yaz (\(2N+1\)).</li>
    </ol>
  </div>

  <div class="practice-card">
    <div class="practice-head">
      <div class="practice-title">Sana Özel Özgün Alıştırma (B 18 Paraleli)</div>
      <span class="badge purple">1'e 1 Pratik</span>
    </div>
    <p>B18(c) sonucunu kullanarak \(\displaystyle\frac{1}{2\pi}\int_0^{2\pi} D_N(t)\,dt\) değerini ve \(\displaystyle\sum_{k=1}^{N} \cos(kt)\) toplamının kapalı formülünü (\(t \notin 2\pi\mathbb{Z}\)) bul!</p>
    <div class="hint-row">
      <button type="button" class="hint-btn" data-hint="1">İpucu 1: İntegral</button>
      <button type="button" class="hint-btn" data-hint="2">İpucu 2: D_N ve cos ilişkisi</button>
      <button type="button" class="hint-btn" data-hint="3">İpucu 3: Kapat</button>
      <button type="button" class="hint-btn" data-hint="sol">✓ Tam Çözümü Göster</button>
    </div>
    <div class="hint-panel" data-hint-panel="1">\(D_N(t) = 1 + \sum_{k\neq 0} e^{ikt}\) toplamını terim terim integre et: \(k\neq 0\) integralleri \(0\) çıkar!</div>
    <div class="hint-panel" data-hint-panel="2">\(e^{ikt} + e^{-ikt} = 2\cos(kt) \implies D_N(t) = 1 + 2\sum_{k=1}^N \cos(kt)\)!</div>
    <div class="hint-panel" data-hint-panel="3">\(\sum_{k=1}^N \cos(kt) = \frac{D_N(t) - 1}{2} = \frac{\sin((N+1/2)t)}{2\sin(t/2)} - \frac{1}{2}\).</div>
    <div class="hint-panel" data-hint-panel="sol">
      <strong>Adım adım çözüm:</strong><br>
      1) \(\frac{1}{2\pi}\int_0^{2\pi} D_N(t)\,dt = \sum_{k=-N}^N \frac{1}{2\pi}\int_0^{2\pi} e^{ikt}\,dt = 1 + 0 = \mathbf{1}\) (ağırlık çekirdeğinin toplam alanı her \(N\) için tam \(1\)'dir!).<br>
      2) \(D_N(t) = 1 + 2\sum_{k=1}^N \cos(kt) \implies \displaystyle\sum_{k=1}^N \cos(kt) = \mathbf{\frac{\sin\!\left(\left(N+\frac{1}{2}\right)t\right)}{2\sin(t/2)} - \frac{1}{2}}\) (\(t \notin 2\pi\mathbb{Z}\)).
    </div>
  </div>
</div>

<div style="text-align:right;margin-top:18px">
  <button class="done-toggle" data-done="sec-huk-b7" type="button">☐ Übungsblatt 7 Tamamlandı İşaretle</button>
</div>
`;
