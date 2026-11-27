window.UEBUNG_SECTIONS = window.UEBUNG_SECTIONS || {};

/* ============================================================================
   ET3 ÜBUNG — KAPITEL 2: AUFGABE 2.1 – 2.11 (LAPLACE, PN-ROC, PBZ, RLC, OPAMP)
   Kaynak: Raake & Ohm (IENT, Ausgabe 2025) — Aufgaben S. 4–8, Lösungen S. 41–47
   ============================================================================ */
window.UEBUNG_SECTIONS['sec-u-kap2'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 Kapitel 2 • Aufgabe 2.1 – 2.11</span>
    <span class="hero-tag">📄 PDF s. 10–14 &amp; 47–53 (Kitap S. 4–8 &amp; 41–47)</span>
    <span class="hero-tag">🎯 6 Soru Tipi (ST 6 – ST 11) + 6 Özgün Pratik</span>
    <span class="hero-tag">🧠 Sıfır Ön Bilgi • Sıfır Atlanan Adım</span>
  </div>
  <h1>Kapitel 2 Übung: Laplace-Transformation, Pol-Nullstellen, PBZ &amp; Aktif OpAmp Filtreleri</h1>
  <p>Bu bölümde <span class="de-term" data-tr="İki yanlı Laplace dönüşümü: Zaman alanındaki s(t) sinyalini kompleks frekans p = σ + j2πf alanına taşıyan integral dönüşümü">Laplace-Transformation</span> tanımından başlayarak <span class="de-term" data-tr="Yakınsama Bölgesi (Region of Convergence): Laplace integralinin sonlu değere yakınsadığı kompleks p bölgesi">Konvergenzbereich (KB)</span> kurallarını, <strong>Aufgabe 2.4’ün tüm 16 şıkkını (a–p)</strong>, çoklu kutuplu <span class="de-term" data-tr="Basit kesirlere ayırma: Rasyonel bir fonksiyonu ters dönüşümü tablodan okunabilen temel kesirlerin toplamına ayırma tekniği">Partialbruchzerlegung (PBZ)</span> yöntemini, anahtarlanmış RL/RLC devrelerini, blok diyagram cebirini ve <strong>Aufgabe 2.10 (a–f) + 2.11</strong> aktif işlemsel yükselteç filtrelerini tek bir cebirsel adım dahi atlamadan çözüyoruz.</p>
</div>

<!-- HIZLI GEZİNME ÇUBUĞU -->
<div class="sub-jump">
  <a href="#kap2-temel">🧭 Temel &amp; Sözlük</a>
  <a href="#a2-1">2.1 (a–e)</a>
  <a href="#a2-2">2.2</a>
  <a href="#a2-3">2.3 (a–c)</a>
  <a href="#p2-6">🧩 Pratik 6</a>
  <a href="#a2-4">2.4 (a–p • 16 şık)</a>
  <a href="#p2-7">🧩 Pratik 7</a>
  <a href="#a2-5">2.5</a>
  <a href="#a2-6">2.6</a>
  <a href="#p2-8">🧩 Pratik 8</a>
  <a href="#a2-7">2.7 (a–d)</a>
  <a href="#a2-8">2.8 (a–b)</a>
  <a href="#p2-9">🧩 Pratik 9</a>
  <a href="#a2-9">2.9 (a–c)</a>
  <a href="#p2-10">🧩 Pratik 10</a>
  <a href="#a2-10">2.10 (a–f • 6 filtre)</a>
  <a href="#a2-11">2.11 (MFB 11 denklem)</a>
  <a href="#p2-11">🧩 Pratik 11</a>
</div>

<!-- =========================================================================
     SIFIR ÖN BİLGİ TEMEL PAKETİ + KISALTMA & SEMBOL TABLOSU + ZİHİN HARİTASI
     ========================================================================= -->
<div class="card" id="kap2-temel">
  <div class="card-header">
    <div>
      <div class="card-title">🧭 Sıfır Ön Bilgi Başlangıç Paketi: Laplace Neden Var, Semboller &amp; Zihin Haritası</div>
    </div>
    <span class="slide-badge">Kapitel 2 Hazırlık • Skript (2.6)</span>
  </div>

  <div class="intuition-box">
    <strong>🧠 Gündelik Benzetmeyle Laplace Dönüşümü:</strong>
    Bir sinyali analiz ederken <span class="de-term" data-tr="Fourier dönüşümü: Bir sinyali saf sinüs ve kosinüs (sönümsüz salınım) bileşenlerine ayıran dönüşüm">Fourier-Transformation</span> sadece hiç sönmeyen saf salınımları (\(e^{j2\pi f t}\)) kullanır; bu yüzden zamanla büyüyen (ör. \(e^{2t}\varepsilon(t)\)) veya hiç sönmeyen (ör. \(\sin(t)\varepsilon(t)\)) sinyallerin integrali sonsuza kaçar. <strong>Laplace dönüşümü</strong> bunu bir <em>fren mekanizması</em> ekleyerek çözer: sinyali \(e^{-pt} = e^{-\sigma t}\cdot e^{-j2\pi f t}\) ile çarparız. Burada gerçel kısım \(\sigma = \operatorname{Re}\{p\}\) sinyalin büyümesini bastıran ayarlanabilir bir sönüm frenidir! Bu frenin integrali sonlu tutmayı başardığı tüm \(p\) değerlerinin kümesine <strong>Konvergenzbereich (KB / ROC)</strong> denir. Üstelik kompleks üstel sayının salınım kısmının mutlak değeri daima \(|e^{-j2\pi f t}| = 1\) olduğundan yakınsama <strong>sadece \(\sigma = \operatorname{Re}\{p\}\) değerine bağlıdır</strong> — sanal kısım \(\operatorname{Im}\{p\}\) yakınsamayı hiç etkilemez!
  </div>

  <div class="formula-card">
    <h4>İki Yanlı Laplace Dönüşümü — Skript Denklem (2.6)</h4>
    \[ S(p) = \mathcal{L}\{s(t)\} = \int_{-\infty}^{\infty} s(t)\,e^{-pt}\,\mathrm{d}t, \qquad p = \sigma + j2\pi f = \sigma + j\omega \qquad (2.6) \]
    <p>Ters dönüşüm yazışması (<span class="de-term" data-tr="Dönüşüm eşleşmesi: Zaman fonksiyonu ile Laplace görüntüsü arasındaki birebir eşleşme (KB ile birlikte!)">Korrespondenz</span>): \(s(t) \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; S(p)\) ve mutlaka <strong>KB (\(\mathcal{R}\))</strong> belirtilmelidir; çünkü aynı \(S(p)\) kesri farklı KB’lerde tamamen farklı zaman sinyallerine karşılık gelir!</p>
  </div>

  <div class="trap-box">
    <strong>🚨 RWTH Aachen IENT Altın Notasyon Kuralı (Klausur-Tipp):</strong>
    Ders kitaplarının çoğunda Laplace değişkeni olarak \(s\) harfi kullanılır; ancak <strong>RWTH IENT</strong> (Prof. Raake / Prof. Ohm) derslerinde \(s(t)\) her zaman giriş sinyalini (<span class="de-term" data-tr="Gönderilen/giriş sinyali">Sendesignal</span>), \(g(t)\) çıkış sinyalini (<span class="de-term" data-tr="Sistem çıkış sinyali">Ausgangssignal</span>), \(\varepsilon(t)\) ise birim basamak fonksiyonunu (<span class="de-term" data-tr="Birim basamak fonksiyonu: t ≥ 0 için 1, t < 0 için 0">Sprungfunktion</span>) gösterir. Bu yüzden <strong>Laplace değişkeni DAİMA \(p = \sigma + j2\pi f\)</strong> yazılır! Sınavda \(p\) yerine \(s\) yazmak ciddi karışıklığa yol açar.
  </div>

  <h3>Bu Bölümde Geçen Tüm Kısaltmalar (Zorunlu Açılım Listesi)</h3>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>LT</strong> — <em>Laplace-Transformation</em> (Laplace Dönüşümü)</div>
    <div class="abbr-chip"><strong>ILT</strong> — <em>Inverse Laplace-Transformation</em> (Ters Laplace Dönüşümü)</div>
    <div class="abbr-chip"><strong>KB / ROC</strong> — <em>Konvergenzbereich / Region of Convergence</em> (Yakınsama Bölgesi)</div>
    <div class="abbr-chip"><strong>PN / PND</strong> — <em>Pol-Nullstellen-Diagramm</em> (Kutup-Sıfır Diyagramı)</div>
    <div class="abbr-chip"><strong>PBZ</strong> — <em>Partialbruchzerlegung</em> (Basit Kesirlere Ayırma)</div>
    <div class="abbr-chip"><strong>LTI</strong> — <em>Linear Time-Invariant / Lineares zeitinvariantes System</em> (Doğrusal Zamanla Değişmeyen Sistem)</div>
    <div class="abbr-chip"><strong>BIBO</strong> — <em>Bounded-Input Bounded-Output / Amplitudenstabilität</em> (Sınırlı Girişe Sınırlı Çıkış Kararlılığı)</div>
    <div class="abbr-chip"><strong>OpAmp / OPV</strong> — <em>Operationsverstärker</em> (İşlemsel Yükselteç)</div>
    <div class="abbr-chip"><strong>TP / HP</strong> — <em>Tiefpass / Hochpass</em> (Alçak Geçiren / Yüksek Geçiren Filtre)</div>
    <div class="abbr-chip"><strong>KVL / KCL</strong> — <em>Kirchhoffsche Maschenregel / Knotenregel</em> (Kirchhoff Gerilim / Akım Yasası)</div>
    <div class="abbr-chip"><strong>MFB</strong> — <em>Multiple Feedback</em> (Çoklu Geri Beslemeli Aktif Filtre)</div>
    <div class="abbr-chip"><strong>DC / AC</strong> — <em>Direct Current / Alternating Current</em> (Doğru Akım / Alternatif Akım)</div>
    <div class="abbr-chip"><strong>SI</strong> — <em>Système International d'Unités</em> (Uluslararası Birim Sistemi)</div>
    <div class="abbr-chip"><strong>IENT</strong> — <em>Institut für Nachrichtentechnik</em> (RWTH İletişim Tekniği Enstitüsü)</div>
  </div>

  <h3>Temel Semboller Tablosu</h3>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr>
          <th>Sembol</th>
          <th>Orijinal Almanca Adı</th>
          <th>Türkçe Anlamı</th>
          <th>SI Birimi</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>\(p = \sigma + j2\pi f\)</td><td>Komplexe Frequenzvariable</td><td>Kompleks Laplace frekans değişkeni</td><td>\(\text{s}^{-1}\) (\(\text{rad/s}\))</td></tr>
        <tr><td>\(\sigma = \operatorname{Re}\{p\}\)</td><td>Abklingkonstante / Realteil</td><td>Sönüm/büyüme katsayısı (gerçel kısım)</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(\omega = 2\pi f = \operatorname{Im}\{p\}\)</td><td>Kreisfrequenz / Imaginärteil</td><td>Açısal frekans (sanal kısım)</td><td>\(\text{rad/s}\)</td></tr>
        <tr><td>\(\mathcal{R}\) (KB)</td><td>Konvergenzbereich</td><td>Laplace integralinin yakınsadığı \(p\) bölgesi</td><td>\(\mathbb{C}\) altkümesi</td></tr>
        <tr><td>\(s(t),\, S(p)\)</td><td>Zeitsignal / Bildfunktion</td><td>Zaman sinyali ve Laplace dönüşümü</td><td>Sinyale bağlı (ör. \(\text{V}\), \(\text{V}\cdot\text{s}\))</td></tr>
        <tr><td>\(h(t),\, H(p)\)</td><td>Impulsantwort / Übertragungsfunktion</td><td>Dürtü yanıtı ve Laplace transfer fonksiyonu</td><td>\(\text{s}^{-1}\) / boyutsuz (gerilim oranı)</td></tr>
        <tr><td>\(p_{\text{P},k},\, p_{\text{N},k}\)</td><td>Polstellen / Nullstellen</td><td>Paydayı sıfırlayan kutuplar / Payı sıfırlayan sıfırlar</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(H_0\)</td><td>Konstanter Vorfaktor</td><td>Monik kutup-sıfır biçimindeki baş katsayı</td><td>Derece farkına bağlı</td></tr>
        <tr><td>\(\varepsilon(t),\, \delta(t)\)</td><td>Sprungfunktion / Dirac-Impuls</td><td>Birim basamak (\(1\) için \(t\ge 0\)) / Birim dürtü</td><td>boyutsuz / \(\text{s}^{-1}\)</td></tr>
        <tr><td>\(R,\, L,\, C\)</td><td>Widerstand / Induktivität / Kapazität</td><td>Direnç / Bobin (Endüktans) / Kondansatör (Kapasitans)</td><td>\(\Omega\), \(\text{H}\), \(\text{F}\)</td></tr>
        <tr><td>\(T = L/R\) veya \(RC\)</td><td>Zeitkonstante</td><td>Devrenin karakteristik zaman sabiti</td><td>\(\text{s}\)</td></tr>
        <tr><td>\(f_{\text{g}},\, \omega_{\text{g}} = 2\pi f_{\text{g}}\)</td><td>Grenzfrequenz / Grenzkreisfrequenz</td><td>\(-3\,\text{dB}\) kesim frekansı / kesim açısal frekansı</td><td>\(\text{Hz}\) / \(\text{rad/s}\)</td></tr>
        <tr><td>\(v_0,\, R_{\text{i}},\, R_{\text{a}}\)</td><td>Leerlaufverstärkung / Ein- &amp; Ausgangswiderstand</td><td>OpAmp açık çevrim kazancı / Giriş ve çıkış direnci</td><td>boyutsuz / \(\Omega\)</td></tr>
      </tbody>
    </table>
  </div>

  <!-- ZİHİN HARİTASI SVG -->
  <div class="diagram-box">
    <svg viewBox="0 0 820 250" width="800" height="244" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="u2-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="u2-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--accent-cyan)"/>
        </marker>
      </defs>
      <rect x="8" y="8" width="804" height="234" rx="12" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="410" y="30" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--rwth-blue)">Kapitel 2 Zihin Haritası — 6 Soru Tipi (ST 6 – ST 11) ve Bağlantıları</text>

      <!-- Center hub -->
      <rect x="310" y="95" width="200" height="58" rx="10" fill="var(--rwth-blue)" stroke="var(--rwth-blue)"/>
      <text x="410" y="120" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">Laplace-Bereich: H(p), S(p)</text>
      <text x="410" y="139" text-anchor="middle" font-size="11" fill="#e6f7f8">p = σ + j2πf • KB (ROC)</text>

      <!-- ST 6 -->
      <rect x="24" y="48" width="215" height="52" rx="8" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="131" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">ST 6 • Aufgabe 2.1 – 2.3</text>
      <text x="131" y="86" text-anchor="middle" font-size="10.5" fill="var(--text)">İntegralden LT, KB &amp; Kutup İptali</text>
      <line x1="239" y1="82" x2="308" y2="112" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#u2-arr-cyan)"/>

      <!-- ST 7 -->
      <rect x="24" y="114" width="215" height="52" rx="8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="131" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">ST 7 • Aufgabe 2.4 (a–p)</text>
      <text x="131" y="152" text-anchor="middle" font-size="10.5" fill="var(--text)">PN-Diyagram, 4 KB Kuralı &amp; BIBO</text>
      <line x1="239" y1="138" x2="308" y2="128" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr-blue)"/>

      <!-- ST 8 -->
      <rect x="24" y="180" width="215" height="50" rx="8" fill="var(--surface)" stroke="var(--accent-amber)" stroke-width="1.8"/>
      <text x="131" y="199" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">ST 8 • Aufgabe 2.5 – 2.6</text>
      <text x="131" y="217" text-anchor="middle" font-size="10.5" fill="var(--text)">Basit &amp; 3. Derece Çoklu Kutup PBZ</text>
      <line x1="239" y1="196" x2="308" y2="144" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr-blue)"/>

      <!-- ST 9 -->
      <rect x="580" y="48" width="216" height="52" rx="8" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.8"/>
      <text x="688" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">ST 9 • Aufgabe 2.7 – 2.8</text>
      <text x="688" y="86" text-anchor="middle" font-size="10.5" fill="var(--text)">Anahtarlı RL + RLC Butterworth</text>
      <line x1="512" y1="112" x2="578" y2="82" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr-blue)"/>

      <!-- ST 10 -->
      <rect x="580" y="114" width="216" height="52" rx="8" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="1.8"/>
      <text x="688" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">ST 10 • Aufgabe 2.9 (a–c)</text>
      <text x="688" y="152" text-anchor="middle" font-size="10.5" fill="var(--text)">Blok Diyagram &amp; + Geri Besleme</text>
      <line x1="512" y1="128" x2="578" y2="138" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr-blue)"/>

      <!-- ST 11 -->
      <rect x="580" y="180" width="216" height="50" rx="8" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="688" y="199" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">ST 11 • Aufgabe 2.10 – 2.11</text>
      <text x="688" y="217" text-anchor="middle" font-size="10.5" fill="var(--text)">İdeal OpAmp Aktif Filtre (1. &amp; 2. M.)</text>
      <line x1="512" y1="144" x2="578" y2="196" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#u2-arr-cyan)"/>
    </svg>
    <div class="diagram-caption">Kapitel 2 boyunca tüm sorular ortak bir omurgada birleşir: Sinyal veya devreyi \(p\)-düzlemine taşı, kutup/sıfır + KB’yi belirle, gerekirse PBZ ile zaman alanına geri dön!</div>
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ 6: İNTEGRALDEN LAPLACE & KB + KUTUP İPTALİ (AUFGABE 2.1 – 2.3)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi 6 — Çözüm Tarifi (Rezept): İntegralden Laplace, KB/ROC &amp; Kutup İptali (Aufgabe 2.1, 2.2, 2.3)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Sana \(s(t)\) zaman fonksiyonu verip <em>"Berechnen Sie \(S(p)\) und ermitteln Sie den Konvergenzbereich"</em> deniyorsa veya iki sinyalin toplamının KB’si (\(\mathcal{R}_1 \cap \mathcal{R}_2\) vs. genişleyen KB) soruluyorsa bu ST 6’dır.</p>
  <ol>
    <li><strong>Sınırları belirle:</strong> \(\varepsilon(t-T)\) varsa integral \(T\)’den \(+\infty\)’a; \(\varepsilon(-t)\) varsa \(-\infty\)’dan \(0\)’a; hiçbir basamak yoksa \((-\infty, 0]\) ve \([0, +\infty)\) olarak ikiye bölünür.</li>
    <li><strong>Trigonometrik / hiperbolik ifadeyi üstele çevir:</strong> \(\sin(at) = \frac{e^{jat}-e^{-jat}}{2j}\), \(\cos(at) = \frac{e^{jat}+e^{-jat}}{2}\), \(\sinh(at) = \frac{e^{at}-e^{-at}}{2}\), \(\cosh(at) = \frac{e^{at}+e^{-at}}{2}\).</li>
    <li><strong>Üsleri tek tabanda topla ve integrali al:</strong> \(\int e^{\alpha t}\,\mathrm{d}t = \frac{1}{\alpha} e^{\alpha t}\). Çarpımda \(t\) varsa <span class="de-term" data-tr="Kısmi integrasyon: ∫u·v' dt = [u·v] - ∫u'·v dt">partielle Integration</span> uygula.</li>
    <li><strong>Yakınsama koşulunu (\(\operatorname{Re}\{p\}\)) her terim için yaz:</strong>
      <ul>
        <li>Üst sınır \(t \to +\infty\): \(|e^{\alpha t}| = e^{\operatorname{Re}\{\alpha\}t} \to 0 \iff \operatorname{Re}\{\alpha\} < 0\).</li>
        <li>Alt sınır \(t \to -\infty\): \(|e^{\alpha t}| = e^{\operatorname{Re}\{\alpha\}t} \to 0 \iff \operatorname{Re}\{\alpha\} > 0\).</li>
      </ul>
      Tüm terimlerin <strong>kesişimini</strong> al; kesişim boşsa Laplace dönüşümü <em>yoktur</em>!</li>
    <li><strong>Toplamlarda kutup iptalini kontrol et:</strong> \(S_1(p) + S_2(p)\) alınırken aynı kutup zıt işaretli kalıntılarla birbirini götürürse (<span class="de-term" data-tr="Tekillik/kutup iptali: Toplama sırasında en dıştaki kutbun katsayısının sıfırlanmasıyla yakınsama bölgesinin genişlemesi">Auslöschung von Singularitäten</span>) KB genişler: \(\mathcal{R} \supseteq \mathcal{R}_1 \cap \mathcal{R}_2\).</li>
  </ol>
</div>

<!-- AUFGABE 2.1 -->
<div class="aufgabe-card" id="a2-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.1 — İntegral Tanımından (2.6) Laplace Dönüşümü ve Konvergenzbereich (a–e)</div>
    <span class="page-ref">Aufgaben: PDF s. 10 (S. 4) • Lösung: PDF s. 47 (S. 41)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Aşağıdaki sinyallerin Laplace dönüşümleri \(S(p)\)’yi (eğer varlarsa) hesaplayınız. Denklem (2.6)’nın yakınsaması için \(p\) üzerindeki koşulu belirleyerek <span class="de-term" data-tr="Yakınsama Bölgesi (ROC)">Konvergenzbereich</span>’ı bulunuz:
    <div class="grid-2" style="margin-top:8px">
      <div><strong>a)</strong> \(s(t) = \sin(t)\cdot\varepsilon(t)\)</div>
      <div><strong>b)</strong> \(s(t) = \sin(t)\)</div>
      <div><strong>c)</strong> \(s(t) = e^{2t}\cdot\varepsilon(t - T)\)</div>
      <div><strong>d)</strong> \(s(t) = t\cdot e^{2t}\cdot\varepsilon(t)\)</div>
      <div><strong>e)</strong> \(s(t) = \sinh(2t)\cdot\varepsilon(-t)\)</div>
    </div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 5</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): s(t) = sin(t)·ε(t) (Sağ Yanlı / Nedensel)">
      <p>Önce <span class="de-term" data-tr="Birim basamak fonksiyonu: t ≥ 0 için 1, t < 0 için 0">Sprungfunktion</span> \(\varepsilon(t)\) sayesinde integralin alt sınırını \(-\infty\)’dan \(0\)’a çekeriz:</p>
      \[ S(p) = \int_{-\infty}^{\infty} \sin(t)\,\varepsilon(t)\,e^{-pt}\,\mathrm{d}t = \int_{0}^{\infty} \sin(t)\,e^{-pt}\,\mathrm{d}t \]
      <p><strong>Ön bilgi (Euler Formülü):</strong> \(e^{jt} = \cos(t) + j\sin(t)\) ve \(e^{-jt} = \cos(t) - j\sin(t)\) eşitliklerini birbirinden çıkarırsak \(e^{jt} - e^{-jt} = 2j\sin(t)\), yani \(\sin(t) = \frac{e^{jt} - e^{-jt}}{2j}\) elde edilir. Bunu integrale yazalım:</p>
      \[ \begin{aligned} S(p) &= \frac{1}{2j}\int_{0}^{\infty} \left(e^{jt} - e^{-jt}\right) e^{-pt}\,\mathrm{d}t \\ &= \frac{1}{2j}\int_{0}^{\infty} \left(e^{-(p-j)t} - e^{-(p+j)t}\right)\mathrm{d}t \\ &= \frac{1}{2j}\left[ \frac{e^{-(p-j)t}}{-(p-j)} - \frac{e^{-(p+j)t}}{-(p+j)} \right]_{t=0}^{t\to\infty} \end{aligned} \]
      <p><strong>Üst sınırda (\(t \to +\infty\)) yakınsama testi:</strong> \(p = \sigma + j\omega\) yazarsak \(-(p \mp j)t = -\sigma t - j(\omega \mp 1)t\) olur. Mutlak değer aldığımızda salınım çarpanı \(|e^{-j(\omega \mp 1)t}| = 1\) olduğundan:</p>
      \[ \left|e^{-(p-j)t}\right| = \left|e^{-(p+j)t}\right| = e^{-\sigma t} \xrightarrow{t\to+\infty} 0 \quad \Longleftrightarrow \quad \sigma = \operatorname{Re}\{p\} > 0 \]
      <p>\(\operatorname{Re}\{p\} > 0\) koşulu altında üst sınır \(0\) verir; alt sınırda \(t=0\) koyduğumuzda \(e^0 = 1\) olur (üst sınır eksi alt sınır!):</p>
      \[ \begin{aligned} S(p) &= \frac{1}{2j}\left[ (0 - 0) - \left(-\frac{1}{p-j} + \frac{1}{p+j}\right) \right] = \frac{1}{2j}\left(\frac{1}{p-j} - \frac{1}{p+j}\right) \\ &= \frac{1}{2j}\cdot\frac{(p+j) - (p-j)}{(p-j)(p+j)} = \frac{1}{2j}\cdot\frac{p + j - p + j}{p^2 - j^2} = \frac{1}{2j}\cdot\frac{2j}{p^2 + 1} = \boxed{\frac{1}{p^2 + 1}}, \qquad \boxed{\operatorname{Re}\{p\} > 0} \end{aligned} \]
      <div class="why-note"><strong>Neden Euler formülü kullandık ve \(j^2 = -1\) yazdık?</strong> \(\sin(t)e^{-pt}\) integralini iki kez kısmi integrasyonla almak yerine \(\sin(t)\)’yi üstel toplamına ayırmak integrali tek adımda standart \(\int e^{\alpha t}\,\mathrm{d}t\) biçimine indirger. Paydada iki kare farkı \((p-j)(p+j) = p^2 - j^2\) açılır; sanal birim \(j^2 = -1\) olduğundan \(-j^2 = +1\) ve sonuç \(p^2+1\) olur. Sinyal \(t<0\) için sıfır olduğundan <strong>sağ yanlı ve nedenseldir</strong> (<em>rechtsseitig, kausal</em>).</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık b): s(t) = sin(t) (Çift Yanlı Sönümsüz Sinüs → Yakınsamaz!)">
      <p>Bu sinyalde \(\varepsilon(t)\) çarpanı <strong>yoktur</strong>; yani sinyal \(t = -\infty\)’dan \(t = +\infty\)’a kadar sonsuza dek sürer. İntegrali \(t = 0\) noktasından iki parçaya ayırırız:</p>
      \[ S(p) = \int_{-\infty}^{\infty} \sin(t)\,e^{-pt}\,\mathrm{d}t = \underbrace{\int_{-\infty}^{0} \sin(t)\,e^{-pt}\,\mathrm{d}t}_{I_{-}(p)} + \underbrace{\int_{0}^{\infty} \sin(t)\,e^{-pt}\,\mathrm{d}t}_{I_{+}(p)} \]
      <ul>
        <li><strong>Sağ parça \(I_{+}(p)\) (\(t \ge 0\)):</strong> Adım 1’de bulduğumuz gibi yalnızca \(\operatorname{Re}\{p\} > 0\) için yakınsar.</li>
        <li><strong>Sol parça \(I_{-}(p)\) (\(t \le 0\)):</strong> \(t \to -\infty\) iken \(|e^{-pt}| = e^{-\sigma t}\) ifadesinin sıfıra gitmesi için üssün \(-\infty\)’a gitmesi gerekir. \(t\) zaten negatif olduğundan \(-\sigma t < 0\) olması için \(\sigma < 0\) şarttır; yani \(I_{-}(p)\) yalnızca \(\operatorname{Re}\{p\} < 0\) için yakınsar.</li>
      </ul>
      <p>İki parçanın <em>aynı anda</em> yakınsaması için iki koşulun kesişimi alınır:</p>
      \[ \mathcal{R} = \{\operatorname{Re}\{p\} > 0\} \cap \{\operatorname{Re}\{p\} < 0\} = \emptyset \quad \Longrightarrow \quad \boxed{\text{Konvergiert nicht! (Laplace dönüşümü mevcut değildir)}} \]
      <div class="why-note"><strong>Neden \(\sigma = 0\) bile kurtarmaz?</strong> \(\sigma = 0\) seçildiğinde \(|e^{-j\omega t}| = 1\) kalır, yani \(\sin(t)e^{-j\omega t}\) sonsuza dek sabit genlikte salınır ve klasik Riemann/improper integral (2.6) sonlu bir sayıya yakınsamaz (ancak Fourier teorisinde Dirac dağılımı \(\delta(f \pm f_0)\) cinsinden genelleştirilmiş anlamda yazılır).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık c): s(t) = e^(2t)·ε(t − T) (Zaman Kaydırmalı Üstel Sinyal)">
      <p>Birim basamağın içi \(t - T \ge 0 \iff t \ge T\) iken \(1\), \(t < T\) iken \(0\)’dır. Bu nedenle integral \(t = T\)’den başlar:</p>
      \[ S(p) = \int_{-\infty}^{\infty} e^{2t}\,\varepsilon(t-T)\,e^{-pt}\,\mathrm{d}t = \int_{T}^{\infty} e^{2t}\cdot e^{-pt}\,\mathrm{d}t \]
      <p>Aynı tabanlı üstel ifadelerin çarpımında üsler toplanır: \(e^{2t}\cdot e^{-pt} = e^{(2-p)t}\):</p>
      \[ S(p) = \int_{T}^{\infty} e^{(2-p)t}\,\mathrm{d}t = \left[\frac{e^{(2-p)t}}{2 - p}\right]_{t=T}^{t\to\infty} \]
      <p><strong>Üst sınırda (\(t \to +\infty\)) yakınsama koşulu:</strong></p>
      \[ \left|e^{(2-p)t}\right| = e^{(2 - \operatorname{Re}\{p\})t} \xrightarrow{t\to+\infty} 0 \quad \Longleftrightarrow \quad 2 - \operatorname{Re}\{p\} < 0 \quad \Longleftrightarrow \quad \boxed{\operatorname{Re}\{p\} > 2} \]
      <p>Bu koşul altında üst sınır \(0\) verir; alt sınırda \(t = T\) yazar ve paydadaki eksi işareti ters çeviririz (\(-\frac{1}{2-p} = \frac{1}{p-2}\)):</p>
      \[ S(p) = 0 - \frac{e^{(2-p)T}}{2 - p} = \boxed{\frac{e^{(2-p)T}}{p - 2}}, \qquad \boxed{\operatorname{Re}\{p\} > 2} \]
      <div class="why-note"><strong>Neden paydada \((p-2)\) oldu?</strong> İntegralde alt sınır çıkarıldığı için başında eksi işareti vardır: \(-\frac{1}{2-p} = \frac{1}{-(2-p)} = \frac{1}{p-2}\). Ayrıca bu sinyal \(T>0\) ise sağa kaydırılmış ve nedenseldir; \(T<0\) ise hâlâ sağ yanlıdır ama nedensel değildir — her iki durumda da KB aynı (\(\operatorname{Re}\{p\}>2\)) kalır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık d): s(t) = t·e^(2t)·ε(t) (Kısmi İntegrasyon / Partielle Integration)">
      <p>\(\varepsilon(t)\) alt sınırı \(0\) yapar; üsleri toplarız:</p>
      \[ S(p) = \int_{0}^{\infty} t\,e^{2t}\,e^{-pt}\,\mathrm{d}t = \int_{0}^{\infty} \underbrace{t}_{u(t)}\cdot\underbrace{e^{(2-p)t}}_{v'(t)}\,\mathrm{d}t \]
      <p><strong>Ön bilgi (Kısmi İntegrasyon Kuralı):</strong> \(\int u\,v'\,\mathrm{d}t = \big[u\,v\big] - \int u'\,v\,\mathrm{d}t\). Çarpım içindeki \(t\)’yi türevle yok etmek için \(u(t) = t \implies u'(t) = 1\) ve \(v'(t) = e^{(2-p)t} \implies v(t) = \frac{e^{(2-p)t}}{2-p}\) seçeriz:</p>
      \[ S(p) = \left[ t\cdot\frac{e^{(2-p)t}}{2 - p} \right]_{t=0}^{t\to\infty} - \int_{0}^{\infty} 1\cdot\frac{e^{(2-p)t}}{2 - p}\,\mathrm{d}t \]
      <p><strong>Yakınsama ve köşeli parantez:</strong> \(t \to +\infty\) iken üstel sönüm, doğrusal büyüme \(t\)’yi her zaman yener (L’Hôpital kuralı: \(\lim_{t\to\infty} \frac{t}{e^{(\sigma-2)t}} = \lim_{t\to\infty} \frac{1}{(\sigma-2)e^{(\sigma-2)t}} = 0\)) <strong>ancak ve ancak</strong> \(\sigma - 2 > 0 \iff \operatorname{Re}\{p\} > 2\) ise! Alt sınırda \(t=0\) olduğundan \(0\cdot e^0 = 0\). Dolayısıyla ilk köşeli parantez tamamen \(0\) olur:</p>
      \[ \begin{aligned} S(p) &= 0 - \frac{1}{2-p}\int_{0}^{\infty} e^{(2-p)t}\,\mathrm{d}t = -\frac{1}{2-p}\left[\frac{e^{(2-p)t}}{2-p}\right]_{t=0}^{t\to\infty} \\ &= -\frac{1}{2-p}\left(0 - \frac{1}{2-p}\right) = \boxed{\frac{1}{(2-p)^2}} = \frac{1}{(p-2)^2}, \qquad \boxed{\operatorname{Re}\{p\} > 2} \end{aligned} \]
      <div class="why-note"><strong>Neden \((2-p)^2 = (p-2)^2\)?</strong> Bir sayının eksilisinin karesi kendisine eşittir: \((2-p)^2 = [-(p-2)]^2 = (-1)^2(p-2)^2 = (p-2)^2\). Resmi PDF çözümünde \(\frac{1}{(2-p)^2}\) biçiminde bırakılmıştır; iki ifade cebirsel olarak özdeştir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Şık e): s(t) = sinh(2t)·ε(−t) (Sol Yanlı Hiperbolik Sinyal)">
      <p><strong>Ön bilgi 1:</strong> Hiperbolik sinüsün tanımı \(\sinh(x) = \frac{e^{x} - e^{-x}}{2}\)’dir; dolayısıyla \(\sinh(2t) = \frac{e^{2t} - e^{-2t}}{2}\).</p>
      <p><strong>Ön bilgi 2:</strong> \(\varepsilon(-t)\) fonksiyonu \(-t \ge 0 \iff t \le 0\) iken \(1\), \(t > 0\) iken \(0\)’dır. Yani bu bir <strong>sol yanlı sinyaldir</strong> (<em>linksseitiges Signal</em>) ve integral \(-\infty\)’dan \(0\)’a alınır:</p>
      \[ \begin{aligned} S(p) &= \int_{-\infty}^{0} \frac{e^{2t} - e^{-2t}}{2}\,e^{-pt}\,\mathrm{d}t = \frac{1}{2}\int_{-\infty}^{0} \left(e^{(2-p)t} - e^{-(2+p)t}\right)\mathrm{d}t \\ &= \frac{1}{2}\left[ \frac{e^{(2-p)t}}{2-p} - \frac{e^{-(2+p)t}}{-(2+p)} \right]_{t\to-\infty}^{t=0} = \frac{1}{2}\left[ \frac{e^{(2-p)t}}{2-p} + \frac{e^{-(2+p)t}}{2+p} \right]_{t\to-\infty}^{t=0} \end{aligned} \]
      <p><strong>Alt sınırda (\(t \to -\infty\)) her iki terimin yakınsama koşulu:</strong> (Anlamayı kolaylaştırmak için \(t = -\tau\) yazıp \(\tau \to +\infty\) düşünelim!)</p>
      <ul>
        <li>1. terim: \(\left|e^{(2-p)t}\right| = e^{(2-\sigma)(-\tau)} = e^{-(2-\sigma)\tau} \to 0 \iff 2 - \sigma > 0 \iff \operatorname{Re}\{p\} < 2\).</li>
        <li>2. terim: \(\left|e^{-(2+p)t}\right| = e^{-(2+\sigma)(-\tau)} = e^{(2+\sigma)\tau} \to 0 \iff 2 + \sigma < 0 \iff \operatorname{Re}\{p\} < -2\).</li>
      </ul>
      <p>Her iki terimin <em>aynı anda</em> yakınsaması için daha dar olan kesişim alınır: \(\{\operatorname{Re}\{p\} < 2\} \cap \{\operatorname{Re}\{p\} < -2\} \implies \boxed{\operatorname{Re}\{p\} < -2}\)!</p>
      <p>Bu bölgede alt sınır (\(t\to-\infty\)) sıfır verir; üst sınırda \(t=0\) koyarız (\(e^0=1\)) ve ortak payda \((2-p)(2+p) = 4 - p^2\) eşitlemesi yaparız:</p>
      \[ S(p) = \frac{1}{2}\left[\left(\frac{1}{2-p} + \frac{1}{2+p}\right) - 0\right] = \frac{1}{2}\cdot\frac{(2+p) + (2-p)}{(2-p)(2+p)} = \frac{1}{2}\cdot\frac{4}{4 - p^2} = \boxed{\frac{2}{4 - p^2}}, \qquad \boxed{\operatorname{Re}\{p\} < -2} \]
      <div class="why-note"><strong>Neden sol yanlı sinyalde payda \(4 - p^2\) (eksi işaretli)?</strong> Sağ yanlı \(\sinh(2t)\varepsilon(t)\) olsaydı sonuç \(+\frac{2}{p^2-4}\) (\(\operatorname{Re}\{p\}>2\)) çıkardı. Sol yanlı integralde \(t=0\) artık <em>üst sınır</em> olduğu için işaret ters döner: \(-\frac{2}{p^2-4} = \frac{2}{4-p^2}\)!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Sayısal Kontrol (Plausibilitätsprüfung)</div>
    <p><strong>Şık e) işaret testi:</strong> \(t < 0\) bölgesinde \(\sinh(2t) < 0\) (negatif!) ve \(e^{-pt} > 0\) (gerçel \(p\) için) olduğundan integral <strong>kesinlikle negatif</strong> çıkmalıdır. KB içinden \(p = -3\) (\(< -2\)) seçip formülde yerine koyalım: \(S(-3) = \frac{2}{4 - (-3)^2} = \frac{2}{4 - 9} = -\frac{2}{5} < 0\)! İşaret tam tutuyor! • <strong>Şık c) sınır testi:</strong> \(T = 0\) alırsak \(s(t)=e^{2t}\varepsilon(t)\) olur ve formülümüz \(\frac{e^0}{p-2} = \frac{1}{p-2}\) (\(\operatorname{Re}\{p\}>2\)) standart tablo sonucunu verir.</p>
  </div>
</div>

<!-- AUFGABE 2.2 -->
<div class="aufgabe-card" id="a2-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.2 — Laplace Dönüşümünün Doğrusallık (Linearität) İspatı ve KB Kuralı</div>
    <span class="page-ref">Aufgaben: PDF s. 10 (S. 4) • Lösung: PDF s. 47 (S. 41)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Laplace dönüşümünün doğrusallığını ispatlayınız:
    \[ s(t) = a_1 s_1(t) + a_2 s_2(t) \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; S(p) = a_1 S_1(p) + a_2 S_2(p) \]
    \(S_1(p)\) ve \(S_2(p)\)’nin yakınsama bölgeleri sırasıyla \(\mathcal{R}_1\) ve \(\mathcal{R}_2\) ise \(S(p)\)’nin yakınsama bölgesi \(\mathcal{R}\)’yi belirtiniz.
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 2</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — İntegral Tanımından (2.6) Doğrusallık İspatı">
      <p>Toplam sinyal \(s(t) = a_1 s_1(t) + a_2 s_2(t)\)’yi doğrudan Laplace integraline (2.6) yerleştirelim (burada \(a_1, a_2 \in \mathbb{C}\) zamandan bağımsız sabitlerdir):</p>
      \[ \begin{aligned} S(p) &= \mathcal{L}\{a_1 s_1(t) + a_2 s_2(t)\} = \int_{-\infty}^{\infty} \big[a_1 s_1(t) + a_2 s_2(t)\big]\,e^{-pt}\,\mathrm{d}t \\ &= \int_{-\infty}^{\infty} a_1 s_1(t)\,e^{-pt}\,\mathrm{d}t + \int_{-\infty}^{\infty} a_2 s_2(t)\,e^{-pt}\,\mathrm{d}t \\ &= a_1 \underbrace{\int_{-\infty}^{\infty} s_1(t)\,e^{-pt}\,\mathrm{d}t}_{S_1(p)\;(\text{KB: }\mathcal{R}_1)} + a_2 \underbrace{\int_{-\infty}^{\infty} s_2(t)\,e^{-pt}\,\mathrm{d}t}_{S_2(p)\;(\text{KB: }\mathcal{R}_2)} = \boxed{a_1 S_1(p) + a_2 S_2(p)} \end{aligned} \]
      <div class="why-note"><strong>Neden integrali iki parçaya ayırabildik?</strong> Hem \(p \in \mathcal{R}_1\) hem de \(p \in \mathcal{R}_2\) (yani \(p \in \mathcal{R}_1 \cap \mathcal{R}_2\)) sağlandığında iki integral de tek başına sonlu değere yakınsar; bu durumda integral operatörünün doğrusallığı (toplama dağılma ve sabit katsayıyı dışarı alma) geçerlidir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Yakınsama Bölgesi (KB) İçin Kritik Kural: Kesişim Değil, Üst Küme!">
      <p>İlk bakışta \(\mathcal{R} = \mathcal{R}_1 \cap \mathcal{R}_2\) gibi görünür; ancak bu <strong>her zaman eşitlik değildir</strong>! Toplama işlemi sırasında iki terimin sınır kutupları birbirini yok edebilir (<span class="de-term" data-tr="Tekilliklerin/kutupların birbirini götürmesi">Auslöschung von Singularitäten</span>). Bu durumda toplam sinyal \(s(t)\)’nin dönüşümü, ayrı ayrı yakınsamayan noktalarda bile yakınsayabilir. Genel ve kesin kural:</p>
      \[ \boxed{\mathcal{R} \supseteq \mathcal{R}_1 \cap \mathcal{R}_2} \qquad \text{(Kesişimin üst kümesi — Obermenge der Schnittmenge!)} \]
      <div class="why-note"><strong>Örnek sezgi:</strong> \(s_1(t) = e^{5t}\varepsilon(t) + e^{-t}\varepsilon(t)\) için \(\mathcal{R}_1: \operatorname{Re}\{p\}>5\), \(s_2(t) = -e^{5t}\varepsilon(t)\) için \(\mathcal{R}_2: \operatorname{Re}\{p\}>5\). Kesişim \(\operatorname{Re}\{p\}>5\) iken, toplam \(s_1(t)+s_2(t) = e^{-t}\varepsilon(t)\) sinyalinde patlayan \(e^{5t}\) yok olur ve yeni KB \(\operatorname{Re}\{p\}>-1\)’e genişler! Aufgabe 2.3 bunun tam sınav örneğidir.</div>
    </div>
  </div>
</div>

<!-- AUFGABE 2.3 -->
<div class="aufgabe-card" id="a2-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.3 — İki Sağ Yanlı Sinyalin Toplamında Kutup İptali ve Genişleyen KB (a–c)</div>
    <span class="page-ref">Aufgaben: PDF s. 10 (S. 4) • Lösung: PDF s. 47 (S. 41)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> İki sağ yanlı (<span class="de-term" data-tr="Sağ yanlı sinyal: Belirli bir t₀ anından küçük tüm zamanlarda sıfır olan sinyal; KB her zaman en sağdaki kutbun sağındadır">rechtsseitig</span>) sinyalin Laplace dönüşümleri verilmiştir:
    \[ S_1(p) = \frac{2p + 3}{p^2 + 3p + 2} \qquad \text{ve} \qquad S_2(p) = \frac{3p + 1}{p^2 + 4p + 3} \]
    <strong>a)</strong> \(S_1(p)\)’nin kutuplarını ve KB’sini bulunuz. &nbsp; <strong>b)</strong> \(S_2(p)\)’nin kutuplarını ve KB’sini bulunuz. &nbsp; <strong>c)</strong> \(S_1(p) + S_2(p)\)’nin kutuplarını, sıfırlarını (<em>Nullstellen</em>) ve KB’sini bulunuz.
    <br /><small style="color:var(--text-muted)">(Not: Resmi PDF çözüm sayfası S. 41’de \(S_1(p)\) yerine \(S(p)\), \(S_2(p)\) yerine \(G(p)\) harfleri kullanılmıştır; ifadeler birebir aynıdır.)</small>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 4</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): S₁(p)’nin Kutupları, Basit Kesirleri ve KB’si">
      <p>Paydayı çarpanlarına ayıralım: toplamları \(3\), çarpımları \(2\) olan iki sayı \(1\) ve \(2\)’dir:</p>
      \[ p^2 + 3p + 2 = (p + 1)(p + 2) = 0 \quad \Longrightarrow \quad \boxed{p_{\text{P1}} = -1,\quad p_{\text{P2}} = -2} \]
      <p>Payda \(p=-1\) veya \(p=-2\) iken sıfır olur; pay \(2p+3\) bu noktalarda sıfır olmadığından (\(2(-1)+3 = 1 \neq 0\), \(2(-2)+3 = -1 \neq 0\)) ikisi de gerçek kutuptur. İlerideki toplamı şeffaf görmek için PBZ (<span class="de-term" data-tr="Kapatma yöntemi: Kutup çarpanını kapatıp kutup değerini kalan ifadede yerine koyma">Zuhaltemethode</span>) yapalım:</p>
      \[ S_1(p) = \frac{2p+3}{(p+1)(p+2)} = \frac{A}{p+1} + \frac{B}{p+2} \]
      \[ A = \left.\frac{2p+3}{p+2}\right|_{p=-1} = \frac{-2+3}{-1+2} = \frac{1}{1} = 1, \qquad B = \left.\frac{2p+3}{p+1}\right|_{p=-2} = \frac{-4+3}{-2+1} = \frac{-1}{-1} = 1 \]
      \[ \Longrightarrow S_1(p) = \frac{1}{p+1} + \frac{1}{p+2} \]
      <p>Sinyal <strong>sağ yanlı</strong> olduğu için KB, en sağdaki kutbun (\(\max\{-1, -2\} = -1\)) sağındadır:</p>
      \[ \boxed{\mathcal{R}_1:\; \operatorname{Re}\{p\} > -1} \]
      <div class="why-note"><strong>Neden \(-1 > -2\)?</strong> Sayı doğrusunda \(-1\), \(-2\)’nin sağındadır! Sağ yanlı bir sinyalde tüm kutuplar KB’nin solunda kalmak zorundadır, bu yüzden sınırı en sağdaki kutup (\(-1\)) belirler.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık b): S₂(p)’nin Kutupları, Basit Kesirleri ve KB’si">
      <p>Paydayı çarpanlarına ayıralım: toplamları \(4\), çarpımları \(3\) olan iki sayı \(1\) ve \(3\)’tür:</p>
      \[ p^2 + 4p + 3 = (p + 1)(p + 3) = 0 \quad \Longrightarrow \quad \boxed{p_{\text{P1}} = -3,\quad p_{\text{P2}} = -1} \]
      <p>PBZ katsayılarını kapatma yöntemiyle hesaplayalım:</p>
      \[ S_2(p) = \frac{3p+1}{(p+1)(p+3)} = \frac{C}{p+1} + \frac{D}{p+3} \]
      \[ C = \left.\frac{3p+1}{p+3}\right|_{p=-1} = \frac{-3+1}{-1+3} = \frac{-2}{2} = -1, \qquad D = \left.\frac{3p+1}{p+1}\right|_{p=-3} = \frac{-9+1}{-3+1} = \frac{-8}{-2} = 4 \]
      \[ \Longrightarrow S_2(p) = \frac{4}{p+3} - \frac{1}{p+1} \]
      <p>Yine sağ yanlı sinyal olduğundan en sağdaki kutup \(\max\{-3, -1\} = -1\) sınırı çizer:</p>
      \[ \boxed{\mathcal{R}_2:\; \operatorname{Re}\{p\} > -1} \]
      <div class="why-note"><strong>Dikkat!</strong> \(S_1(p)\)’de \(+\frac{1}{p+1}\) varken \(S_2(p)\)’de \(-\frac{1}{p+1}\) çıktığını hemen fark ettik — bir sonraki adımda mucize burada gerçekleşecek!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık c): S₁(p) + S₂(p) Toplamı, Kutup İptali ve Sıfır Noktası">
      <p>İki basit kesir toplamını alt alta toplayalım:</p>
      \[ S(p) = S_1(p) + S_2(p) = \left(\cancel{\frac{1}{p+1}} + \frac{1}{p+2}\right) + \left(\frac{4}{p+3} - \cancel{\frac{1}{p+1}}\right) = \frac{1}{p+2} + \frac{4}{p+3} \]
      <p>Sıfır noktasını (<span class="de-term" data-tr="Sıfır noktası: Payı sıfır yapan p değeri">Nullstelle</span>) görebilmek için ortak payda \((p+2)(p+3)\) üzerinde birleştirelim:</p>
      \[ S(p) = \frac{1\cdot(p+3) + 4\cdot(p+2)}{(p+2)(p+3)} = \frac{p + 3 + 4p + 8}{(p+2)(p+3)} = \boxed{\frac{5p + 11}{(p+2)(p+3)}} \]
      <ul>
        <li><strong>Kutuplar (<em>Pole</em>):</strong> Paydayı sıfırlayanlar \(\implies \boxed{p_{\text{P1}} = -2,\quad p_{\text{P2}} = -3}\).</li>
        <li><strong>Sıfır (<em>Nullstelle</em>):</strong> Payı sıfırlayan \(5p + 11 = 0 \implies \boxed{p_{\text{N1}} = -\frac{11}{5} = -2{,}2}\).</li>
      </ul>
      <div class="why-note"><strong>Alternatif kontrol (PBZ yapmadan toplasaydık):</strong> Ortak payda \((p+1)(p+2)(p+3)\) ile pay \((2p+3)(p+3)+(3p+1)(p+2) = (2p^2+9p+9)+(3p^2+7p+2) = 5p^2+16p+11 = (p+1)(5p+11)\) çıkar ve \((p+1)\) çarpanı pay ile paydadan sadeleşir! Aynı sonuç!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Genişleyen Konvergenzbereich (Erweiterter KB)">
      <p>İki sağ yanlı sinyalin toplamı hâlâ <strong>sağ yanlıdır</strong>. \(p = -1\)’deki kutup birbirini götürdüğü için artık kalan en sağdaki kutup \(p_{\text{P1}} = -2\)’dir:</p>
      \[ \boxed{\mathcal{R}:\; \operatorname{Re}\{p\} > -2} \quad \supset \quad \mathcal{R}_1 \cap \mathcal{R}_2 = \{\operatorname{Re}\{p\} > -1\} \]
      <div class="why-note"><strong>Zaman alanında fiziksel anlamı:</strong> \(s_1(t) = (e^{-t} + e^{-2t})\varepsilon(t)\) ve \(s_2(t) = (4e^{-3t} - e^{-t})\varepsilon(t)\) toplanınca en yavaş sönen \(e^{-t}\) bileşeni tam olarak iptal olur: \(s_1(t)+s_2(t) = (e^{-2t}+4e^{-3t})\varepsilon(t)\). Sinyal artık en az \(e^{-2t}\) hızıyla söndüğü için Laplace integrali \(\sigma = -1{,}5\) gibi \(-2\)’den büyük tüm değerlerde de yakınsar!</div>
    </div>
  </div>

  <!-- SVG: AUFGABE 2.3 KUTUP İPTALİ İLE GENİŞLEYEN KB -->
  <div class="diagram-box">
    <svg viewBox="0 0 780 215" width="760" height="210" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="u2-hatch-a23" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-opacity="0.32"/>
        </pattern>
        <pattern id="u2-hatch-a23g" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--accent-green)" stroke-width="1.8" stroke-opacity="0.38"/>
        </pattern>
      </defs>
      <!-- Panel 1: S1 -->
      <rect x="8" y="8" width="242" height="198" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="129" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">S₁(p): Re{p} &gt; −1</text>
      <rect x="155" y="42" width="85" height="145" fill="url(#u2-hatch-a23)"/>
      <line x1="25" y1="115" x2="238" y2="115" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="190" y1="40" x2="190" y2="192" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="155" y1="42" x2="155" y2="188" stroke="var(--rwth-blue)" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="234" y="130" font-size="10.5" fill="var(--text-muted)">Re</text>
      <text x="195" y="51" font-size="10.5" fill="var(--text-muted)">Im</text>
      <!-- Poles at -1 (155), -2 (120) -->
      <path d="M150,110 L160,120 M160,110 L150,120" stroke="var(--accent-red)" stroke-width="2.2"/>
      <path d="M115,110 L125,120 M125,110 L115,120" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="155" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">−1</text>
      <text x="120" y="136" text-anchor="middle" font-size="10.5" fill="var(--text)">−2</text>
      <text x="155" y="102" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">+1/(p+1)</text>

      <!-- Panel 2: S2 -->
      <rect x="266" y="8" width="242" height="198" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="387" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">S₂(p): Re{p} &gt; −1</text>
      <rect x="413" y="42" width="85" height="145" fill="url(#u2-hatch-a23)"/>
      <line x1="283" y1="115" x2="496" y2="115" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="448" y1="40" x2="448" y2="192" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="413" y1="42" x2="413" y2="188" stroke="var(--rwth-blue)" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="492" y="130" font-size="10.5" fill="var(--text-muted)">Re</text>
      <text x="453" y="51" font-size="10.5" fill="var(--text-muted)">Im</text>
      <!-- Poles at -1 (413), -3 (343) -->
      <path d="M408,110 L418,120 M418,110 L408,120" stroke="var(--accent-red)" stroke-width="2.2"/>
      <path d="M338,110 L348,120 M348,110 L338,120" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="413" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">−1</text>
      <text x="343" y="136" text-anchor="middle" font-size="10.5" fill="var(--text)">−3</text>
      <text x="413" y="102" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">−1/(p+1)</text>

      <!-- Panel 3: S1+S2 -->
      <rect x="524" y="8" width="248" height="198" rx="9" fill="var(--surface-alt)" stroke="var(--accent-green)" stroke-width="1.6"/>
      <text x="648" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">S₁+S₂: Re{p} &gt; −2 (Genişledi!)</text>
      <rect x="640" y="42" width="122" height="145" fill="url(#u2-hatch-a23g)"/>
      <line x1="540" y1="115" x2="762" y2="115" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="710" y1="40" x2="710" y2="192" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="640" y1="42" x2="640" y2="188" stroke="var(--accent-green)" stroke-width="1.6" stroke-dasharray="4,3"/>
      <text x="756" y="130" font-size="10.5" fill="var(--text-muted)">Re</text>
      <text x="715" y="51" font-size="10.5" fill="var(--text-muted)">Im</text>
      <!-- Cancelled pole at -1 (675) -->
      <circle cx="675" cy="115" r="7" fill="none" stroke="var(--accent-amber)" stroke-width="1.4" stroke-dasharray="2,2"/>
      <text x="675" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">−1 iptal!</text>
      <!-- Remaining poles at -2 (640), -3 (605) and zero at -2.2 (633) -->
      <path d="M635,110 L645,120 M645,110 L635,120" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <path d="M600,110 L610,120 M610,110 L600,120" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <circle cx="631" cy="115" r="4.5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="643" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">−2</text>
      <text x="605" y="136" text-anchor="middle" font-size="10.5" fill="var(--text)">−3</text>
      <text x="625" y="99" text-anchor="middle" font-size="9.5" fill="var(--accent-cyan)">N: −2,2</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.3: \(p = -1\) kutbu zıt katsayılarla (\(+1\) ve \(-1\)) iptal olduğu için toplamın yakınsama bölgesi \(\operatorname{Re}\{p\} > -1\)’den \(\operatorname{Re}\{p\} > -2\)’ye genişler!</div>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU 6 -->
<div class="practice-card" id="p2-6">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu 6 (Soru Tipi 6 — İntegralden LT/KB &amp; Kutup İptali)</div>
    <span class="badge purple">1'e 1 Sınav Pratiği</span>
  </div>
  <p><strong>Bölüm A:</strong> İntegral tanımı (2.6) üzerinden aşağıdaki iki sinyalin Laplace dönüşümünü ve KB’sini hesaplayınız:</p>
  <p>(i) \(s_a(t) = e^{-3t}\cdot\varepsilon(t - 2)\) &qquad (ii) \(s_b(t) = \cosh(3t)\cdot\varepsilon(-t)\)</p>
  <p><strong>Bölüm B:</strong> İki sağ yanlı sinyalin Laplace dönüşümleri \(X_1(p) = \frac{3p + 10}{(p+2)(p+4)}\) ve \(X_2(p) = \frac{p - 4}{(p+2)(p+5)}\) olarak verilmiştir. \(X_1(p)\), \(X_2(p)\) ve \(X_1(p) + X_2(p)\)’nin kutuplarını, toplamın sıfır noktasını ve genişleyen KB’sini belirleyiniz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> (i)’de \(\varepsilon(t-2)\) integrali \(t=2\)’den \(+\infty\)’a başlatır. (ii)’de \(\cosh(3t) = \frac{e^{3t}+e^{-3t}}{2}\) yaz ve \(\varepsilon(-t)\) nedeniyle integrali \(-\infty\)’dan \(0\)’a al. Bölüm B’de önce \(X_1(p)\) ve \(X_2(p)\)’ye ayrı ayrı kapatma yöntemiyle PBZ uygula.</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> (ii)’de iki terimin yakınsama koşulları \(\operatorname{Re}\{p\} < 3\) ve \(\operatorname{Re}\{p\} < -3\) çıkar; kesişimlerini al! Bölüm B’de \(p = -2\) kutbunun \(X_1\)’deki ve \(X_2\)’deki kalıntılarını karşılaştır.</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: (ii)’de KB içindeki \(p = -4\) için \(S_b(-4) = +\frac{4}{7} > 0\) çıkmalıdır (çünkü \(\cosh(3t) > 0\)). Bölüm B’de \(X_1(p)\)’nin \(p=-2\) kalıntısı \(+2\), \(X_2(p)\)’nin \(p=-2\) kalıntısı \(-2\) çıkar!</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A (i):</strong></p>
      \[ S_a(p) = \int_{2}^{\infty} e^{-3t}\,e^{-pt}\,\mathrm{d}t = \int_{2}^{\infty} e^{-(p+3)t}\,\mathrm{d}t = \left[\frac{e^{-(p+3)t}}{-(p+3)}\right]_{2}^{\infty} \]
      <p>Üst sınırda yakınsama: \(\operatorname{Re}\{-(p+3)\} < 0 \iff \operatorname{Re}\{p\} > -3\). Bu durumda üst sınır \(0\), alt sınır \(t=2\):</p>
      \[ S_a(p) = 0 - \left(-\frac{e^{-2(p+3)}}{p+3}\right) = \boxed{\frac{e^{-2(p+3)}}{p+3}}, \qquad \boxed{\operatorname{Re}\{p\} > -3} \]

      <p><strong>Bölüm A (ii):</strong> \(\cosh(3t) = \frac{e^{3t} + e^{-3t}}{2}\), sol yanlı integral \((-\infty, 0]\):</p>
      \[ S_b(p) = \frac{1}{2}\int_{-\infty}^{0} \left(e^{(3-p)t} + e^{-(3+p)t}\right)\mathrm{d}t = \frac{1}{2}\left[\frac{e^{(3-p)t}}{3-p} - \frac{e^{-(3+p)t}}{3+p}\right]_{-\infty}^{0} \]
      <p>Alt sınır \(t \to -\infty\) yakınsaması: \(3 - \operatorname{Re}\{p\} > 0 \iff \operatorname{Re}\{p\} < 3\) VE \(-(3+\operatorname{Re}\{p\}) > 0 \iff \operatorname{Re}\{p\} < -3\). Kesişim: \(\boxed{\operatorname{Re}\{p\} < -3}\).</p>
      \[ S_b(p) = \frac{1}{2}\left(\frac{1}{3-p} - \frac{1}{3+p}\right) = \frac{1}{2}\cdot\frac{(3+p)-(3-p)}{9-p^2} = \frac{1}{2}\cdot\frac{2p}{9-p^2} = \boxed{\frac{p}{9 - p^2}}, \qquad \boxed{\operatorname{Re}\{p\} < -3} \]
      <p><em>Mantık kontrolü:</em> \(\cosh(3t) > 0\) olduğundan gerçel \(p=-4\) için \(S_b(-4) = \frac{-4}{9-16} = +\frac{4}{7} > 0\) ✓.</p>

      <p><strong>Bölüm B:</strong></p>
      <ul>
        <li>\(X_1(p) = \frac{A}{p+2} + \frac{B}{p+4}\): \(A = \frac{3(-2)+10}{-2+4} = \frac{4}{2} = 2\), \(B = \frac{3(-4)+10}{-4+2} = \frac{-2}{-2} = 1 \implies X_1(p) = \frac{2}{p+2} + \frac{1}{p+4}\). Kutuplar: \(-2, -4\); KB: \(\operatorname{Re}\{p\} > -2\).</li>
        <li>\(X_2(p) = \frac{C}{p+2} + \frac{D}{p+5}\): \(C = \frac{-2-4}{-2+5} = \frac{-6}{3} = -2\), \(D = \frac{-5-4}{-5+2} = \frac{-9}{-3} = 3 \implies X_2(p) = -\frac{2}{p+2} + \frac{3}{p+5}\). Kutuplar: \(-2, -5\); KB: \(\operatorname{Re}\{p\} > -2\).</li>
        <li>Toplam: \(X_1(p) + X_2(p) = \frac{1}{p+4} + \frac{3}{p+5} = \frac{(p+5) + 3(p+4)}{(p+4)(p+5)} = \boxed{\frac{4p + 17}{(p+4)(p+5)}}\).</li>
        <li>Kalan kutuplar: \(\boxed{p_{\text{P1}} = -4,\; p_{\text{P2}} = -5}\); Sıfır: \(\boxed{p_{\text{N1}} = -\frac{17}{4} = -4{,}25}\); Genişleyen KB: \(\boxed{\operatorname{Re}\{p\} > -4}\).</li>
      </ul>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 7: PN-DİYAGRAM + 4 KB KURALI + STABİLİTE + h(t) (AUFGABE 2.4 a–p)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi 7 — Çözüm Tarifi (Rezept): Pol-Nullstellen-Diagramm, KB Geçerliliği, BIBO &amp; h(t) (Aufgabe 2.4 a–p)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Kompleks \(p\)-düzleminde çarpılar (\(\times\) = kutup), daireler (\(\circ\) = sıfır) ve taranmış bir KB verilip <em>"Richtig oder falsch? Stabil? Geben Sie \(H(p)\) und \(h(t)\) an"</em> soruluyorsa bu ST 7’dir.</p>
  <ol>
    <li><strong>4 Altın Geçerlilik Testi (gerçel \(h(t)\) için):</strong>
      <ul>
        <li><strong>Kural 1 (Kutup yasağı):</strong> KB’nin <em>içinde</em> hiçbir kutup (\(\times\)) bulunamaz!</li>
        <li><strong>Kural 2 (Tek parça şerit):</strong> KB daima deliksiz, tek parça düşey bir şerit veya yarı düzlemdir (<span class="de-term" data-tr="Basit bağlantılı: Arada kopukluk veya delik olmadan tek parça hâlinde">einfach zusammenhängend</span>).</li>
        <li><strong>Kural 3 (Sınır kuralı):</strong> KB sınırları <strong>yalnızca kutuplardan veya \(\pm\infty\)’dan</strong> geçer; asla bir sıfır (\(\circ\)) tarafından sınırlanamaz! (Sıfırlar KB’nin <em>içinde</em> rahatlıkla bulunabilir!)</li>
        <li><strong>Kural 4 (Eşlenik simetri):</strong> Gerçel değerli \(h(t)\) için gerçel eksen dışındaki her kutup/sıfır, eşlenik çiftiyle (\(a \pm jb\)) birlikte görünmek zorundadır!</li>
      </ul>
    </li>
    <li><strong>Kararlılık Testi (<span class="de-term" data-tr="Sınırlı girişe sınırlı çıkış kararlılığı">BIBO-Stabilität</span>):</strong> Geçerli bir sistem <strong>ancak ve ancak</strong> sanal eksen \(\operatorname{Re}\{p\} = 0\) KB’nin <em>tam içinde</em> yer alıyorsa kararlıdır! (Sanal eksende kutup varsa \(\operatorname{Re}\{p\}=0\) sınırdadır, içinde değildir \(\implies\) <em>nicht stabil</em>.)</li>
    <li><strong>\(H(p)\)’yi Kurma:</strong> \(H(p) = H_0 \frac{\prod (p - p_{\text{N},i})}{\prod (p - p_{\text{P},k})}\) (çoklu kutup/sıfır derecesini üs olarak yaz; eşlenik çift \((p-(a+jb))(p-(a-jb)) = (p-a)^2 + b^2\)).</li>
    <li><strong>PBZ + Yön Kuralı ile \(h(t)\):</strong>
      <ul>
        <li>Kutbu KB’nin <strong>solunda</strong> kalan terimler (\(\operatorname{Re}\{p_{\text{P}}\} < \sigma_{\text{KB}}\)) \(\implies\) <strong>sağ yanlı</strong> (\(+\varepsilon(t)\)).</li>
        <li>Kutbu KB’nin <strong>sağında</strong> kalan terimler (\(\operatorname{Re}\{p_{\text{P}}\} > \sigma_{\text{KB}}\)) \(\implies\) <strong>sol yanlı</strong> (\(-\varepsilon(-t)\))!</li>
      </ul>
    </li>
  </ol>
</div>

<!-- AUFGABE 2.4 (TÜM 16 ŞIK a–p) -->
<div class="aufgabe-card" id="a2-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.4 — Tüm 16 PN-Diyagramının Eksiksiz Analizi (a’dan p’ye: Geçerlilik, Stabilite, H(p) ve h(t))</div>
    <span class="page-ref">Aufgaben: PDF s. 10–12 (S. 4–6) • Lösung: PDF s. 47–49 (S. 41–43)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Aşağıdaki 16 <span class="de-term" data-tr="Kutup-Sıfır Diyagramı: Kompleks p-düzleminde kutupları (×) ve sıfırları (○) gösteren grafik">Pol-Nullstellen-Diagramm</span>’dan (<strong>a’dan p’ye tamamı</strong>, her birinde \(H_0 = 1\)) hangilerinin çizilen yakınsama bölgesiyle (taralı alan) <em>doğru (richtig)</em> veya <em>yanlış (falsch)</em> olduğuna karar verip gerekçelendiriniz. Sistemlerden hangileri kararlı (<em>stabil</em>), hangileri kararsız (<em>nicht stabil</em>) veya tanımsızdır? Mümkün olan her şıkta \(H(p)\) görüntü fonksiyonunu ve \(h(t)\) zaman fonksiyonunu bulunuz.
  </div>

  <!-- 16 ŞIK ÖZET KARŞILAŞTIRMA TABLOSU -->
  <h3>16 Şıkkın (a–p) Tek Bakışta Tam Karar Tablosu</h3>
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Şık</th>
          <th>Kutuplar (\(\times\)) &amp; Sıfırlar (\(\circ\))</th>
          <th>Çizilen Taralı KB</th>
          <th>Geçerli mi?</th>
          <th>Kararlı (BIBO)?</th>
          <th>Zaman Karakteri / Hata Nedeni</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>a)</strong></td><td>P: \(0, -2, -3\) • N: \(+2\)</td><td>\(\operatorname{Re}\{p\} > 0\)</td><td>✅ Doğru</td><td>❌ Kararsız</td><td>Sağ yanlı (nedensel); \(p=0\) kutbu sınırda</td></tr>
        <tr><td><strong>b)</strong></td><td>P: \(0, -2, -3\) • N: \(+2\)</td><td>\(\operatorname{Re}\{p\} < -3\)</td><td>✅ Doğru</td><td>❌ Kararsız</td><td>Sol yanlı (anti-nedensel); \(\operatorname{Re}=0 \notin \text{KB}\)</td></tr>
        <tr><td><strong>c)</strong></td><td>P: \(0, -2, -3\) • N: \(+2\)</td><td>\(-3 < \operatorname{Re}\{p\} < -2\)</td><td>✅ Doğru</td><td>❌ Kararsız</td><td>Çift yanlı; \(\operatorname{Re}=0 \notin \text{KB}\)</td></tr>
        <tr><td><strong>d)</strong></td><td>P: \(0, -2, -3\) • N: \(+2\)</td><td>\(-2 < \operatorname{Re}\{p\} < 0\)</td><td>✅ Doğru</td><td>❌ Kararsız</td><td>Çift yanlı; \(p=0\) sınırda (\(\operatorname{Re}=0 \notin \text{KB}\))</td></tr>
        <tr><td><strong>e)</strong></td><td>P: \(0, -2, -3\) • N: \(+2\)</td><td>\(0 < \operatorname{Re}\{p\} < 2\)</td><td>🚫 Yanlış</td><td>— Tanımsız</td><td>Sıfır (\(p=+2\)) KB’yi sınırlayamaz! (Kural 3)</td></tr>
        <tr><td><strong>f)</strong></td><td>P: \(0, -2, -3\) • N: \(+2\)</td><td>\(-3 < \operatorname{Re}\{p\} < 0\)</td><td>🚫 Yanlış</td><td>— Tanımsız</td><td>\(p=-2\) kutbu KB’nin <em>içinde</em>! (Kural 1)</td></tr>
        <tr><td><strong>g)</strong></td><td>P: \(0, -2, -3\) • N: \(+2\)</td><td>\(\operatorname{Re}<-3 \cup (-2<\operatorname{Re}<0)\)</td><td>🚫 Yanlış</td><td>— Tanımsız</td><td>KB iki kopuk parça (delikli)! (Kural 2)</td></tr>
        <tr><td><strong>h)</strong></td><td>P: \(0, -2, -3\) • N: \(+2\)</td><td>\(\operatorname{Re}\{p\} > -2\)</td><td>🚫 Yanlış</td><td>— Tanımsız</td><td>\(p=0\) kutbu KB’nin <em>içinde</em>! (Kural 1)</td></tr>
        <tr><td><strong>i)</strong></td><td>P: \(-1, \pm j2\) • N: \(+2\)</td><td>\(-1 < \operatorname{Re}\{p\} < 0\)</td><td>✅ Doğru</td><td>❌ Kararsız</td><td>Çift yanlı; \(\pm j2\) kutupları sanal eksende</td></tr>
        <tr><td><strong>j)</strong></td><td>P: \(+1, -2\pm j\) • N: \(0\)</td><td>\(\operatorname{Re}\{p\} > 1\)</td><td>✅ Doğru</td><td>❌ Kararsız</td><td>Sağ yanlı (nedensel); \(\operatorname{Re}=0 \notin \text{KB}\)</td></tr>
        <tr><td><strong>k)</strong></td><td>P: \(-2\pm j, \mathbf{+2+j}\) • N: \(-1\)</td><td>\(\operatorname{Re}\{p\} < -2\)</td><td>🚫 Yanlış</td><td>— Tanımsız</td><td>\(+2+j\) eşleniği (\(+2-j\)) eksik! (Kural 4)</td></tr>
        <tr><td><strong>l)</strong></td><td>P: \(0, \pm j2\) • N: \(-2\)</td><td>\(-2 < \operatorname{Re}\{p\} < 0\)</td><td>🚫 Yanlış</td><td>— Tanımsız</td><td>Sıfır (\(p=-2\)) KB’yi sınırlayamaz! (Kural 3)</td></tr>
        <tr><td><strong>m)</strong></td><td>P: \(0\) (3-katlı) • N: \(2, -2\pm j2\)</td><td>\(\operatorname{Re}\{p\} > 0\)</td><td>✅ Doğru</td><td>❌ Kararsız</td><td>Sağ yanlı; \(0\)’da 3-katlı kutup (\(\delta, \varepsilon, t^2\))</td></tr>
        <tr><td><strong>n)</strong></td><td>P: \(-2, +2\) • N: yok</td><td>\(\operatorname{Re}<-2 \cup \operatorname{Re}>2\)</td><td>🚫 Yanlış</td><td>— Tanımsız</td><td>KB iki kopuk yarı düzlem! (Kural 2)</td></tr>
        <tr><td><strong>o)</strong></td><td>P: \(2\pm j2, -2\pm j\) • N: \(0\) (2-katlı)</td><td>\(-2 < \operatorname{Re}\{p\} < 2\)</td><td>✅ Doğru</td><td>✅ <strong>KARARLI!</strong></td><td>Çift yanlı; <strong>2.4’teki TEK kararlı sistem!</strong></td></tr>
        <tr><td><strong>p)</strong></td><td>P: \(0\) (4-katlı) • N: \(\pm 2\pm j2\)</td><td>\(-2 < \operatorname{Re}\{p\} < 2\)</td><td>🚫 Yanlış</td><td>— Tanımsız</td><td>Hem 4-katlı kutup içeride (K1) hem sıfır sınırı (K3)!</td></tr>
      </tbody>
    </table>
  </div>

  <!-- SVG GRİD 1: a, b, c, d -->
  <div class="diagram-box">
    <svg viewBox="0 0 800 184" width="780" height="180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="u2-h-ok" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-opacity="0.34"/>
        </pattern>
        <pattern id="u2-h-err" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--accent-red)" stroke-width="1.6" stroke-opacity="0.32"/>
        </pattern>
        <pattern id="u2-h-stab" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--accent-green)" stroke-width="1.7" stroke-opacity="0.38"/>
        </pattern>
      </defs>
      <!-- a) Re > 0 -->
      <rect x="6" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="101" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">a) Re{p} &gt; 0 • Geçerli (Kararsız)</text>
      <rect x="126" y="34" width="64" height="132" fill="url(#u2-h-ok)"/>
      <line x1="18" y1="104" x2="188" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="126" y1="32" x2="126" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M44,100 L52,108 M52,100 L44,108 M70,100 L78,108 M78,100 L70,108 M122,100 L130,108 M130,100 L122,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="178" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="48" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−3</text>
      <text x="74" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="178" y="122" text-anchor="middle" font-size="9.5" fill="var(--accent-cyan)">2</text>

      <!-- b) Re < -3 -->
      <rect x="204" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="299" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">b) Re{p} &lt; −3 • Geçerli (Kararsız)</text>
      <rect x="216" y="34" width="30" height="132" fill="url(#u2-h-ok)"/>
      <line x1="216" y1="104" x2="386" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="324" y1="32" x2="324" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M242,100 L250,108 M250,100 L242,108 M268,100 L276,108 M276,100 L268,108 M320,100 L328,108 M328,100 L320,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="376" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="246" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−3</text>
      <text x="272" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="376" y="122" text-anchor="middle" font-size="9.5" fill="var(--accent-cyan)">2</text>

      <!-- c) -3 < Re < -2 -->
      <rect x="402" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="497" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">c) −3 &lt; Re &lt; −2 • Geçerli (Kararsız)</text>
      <rect x="444" y="34" width="26" height="132" fill="url(#u2-h-ok)"/>
      <line x1="414" y1="104" x2="584" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="522" y1="32" x2="522" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M440,100 L448,108 M448,100 L440,108 M466,100 L474,108 M474,100 L466,108 M518,100 L526,108 M526,100 L518,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="574" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="444" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−3</text>
      <text x="470" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="574" y="122" text-anchor="middle" font-size="9.5" fill="var(--accent-cyan)">2</text>

      <!-- d) -2 < Re < 0 -->
      <rect x="600" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="695" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">d) −2 &lt; Re &lt; 0 • Geçerli (Kararsız)</text>
      <rect x="668" y="34" width="52" height="132" fill="url(#u2-h-ok)"/>
      <line x1="612" y1="104" x2="782" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="720" y1="32" x2="720" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M638,100 L646,108 M646,100 L638,108 M664,100 L672,108 M672,100 L664,108 M716,100 L724,108 M724,100 L716,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="772" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="642" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−3</text>
      <text x="668" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="772" y="122" text-anchor="middle" font-size="9.5" fill="var(--accent-cyan)">2</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.4 (a–d): Hepsi aynı \(H(p) = \frac{p-2}{p(p+2)(p+3)}\) kesrine ait 4 geçerli KB seçeneği — ama hiçbiri sanal ekseni kapsamadığı için 4’ü de kararsız!</div>
  </div>

  <!-- SVG GRİD 2: e, f, g, h -->
  <div class="diagram-box">
    <svg viewBox="0 0 800 184" width="780" height="180" xmlns="http://www.w3.org/2000/svg">
      <!-- e) 0 < Re < 2 (invalid: zero bound) -->
      <rect x="6" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.4"/>
      <text x="101" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">e) 🚫 YANLIŞ (Sıfır sınırı!)</text>
      <rect x="126" y="34" width="52" height="132" fill="url(#u2-h-err)"/>
      <line x1="18" y1="104" x2="188" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="126" y1="32" x2="126" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M44,100 L52,108 M52,100 L44,108 M70,100 L78,108 M78,100 L70,108 M122,100 L130,108 M130,100 L122,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="178" cy="104" r="4.5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.2"/>
      <text x="178" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">2 (○!)</text>

      <!-- f) -3 < Re < 0 (invalid: pole -2 inside) -->
      <rect x="204" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.4"/>
      <text x="299" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">f) 🚫 YANLIŞ (Kutup içeride!)</text>
      <rect x="246" y="34" width="78" height="132" fill="url(#u2-h-err)"/>
      <line x1="216" y1="104" x2="386" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="324" y1="32" x2="324" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M242,100 L250,108 M250,100 L242,108 M320,100 L328,108 M328,100 L320,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <path d="M268,100 L276,108 M276,100 L268,108" stroke="var(--accent-red)" stroke-width="2.6"/>
      <circle cx="376" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="272" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">−2 (×!)</text>

      <!-- g) disconnected -->
      <rect x="402" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.4"/>
      <text x="497" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">g) 🚫 YANLIŞ (Kopuk/Delikli!)</text>
      <rect x="414" y="34" width="30" height="132" fill="url(#u2-h-err)"/>
      <rect x="470" y="34" width="52" height="132" fill="url(#u2-h-err)"/>
      <line x1="414" y1="104" x2="584" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="522" y1="32" x2="522" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M440,100 L448,108 M448,100 L440,108 M466,100 L474,108 M474,100 L466,108 M518,100 L526,108 M526,100 L518,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="574" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="457" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-red)">Delik!</text>

      <!-- h) Re > -2 (invalid: pole 0 inside) -->
      <rect x="600" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.4"/>
      <text x="695" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">h) 🚫 YANLIŞ (0 kutbu içeride!)</text>
      <rect x="668" y="34" width="114" height="132" fill="url(#u2-h-err)"/>
      <line x1="612" y1="104" x2="782" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="720" y1="32" x2="720" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M638,100 L646,108 M646,100 L638,108 M664,100 L672,108 M672,100 L664,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <path d="M716,100 L724,108 M724,100 L716,108" stroke="var(--accent-red)" stroke-width="2.6"/>
      <circle cx="772" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="720" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">0 (×!)</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.4 (e–h): 4 geçersiz KB örneği — her biri farklı bir temel KB yasasını (sıfır sınırı, içeride kutup, kopuk şerit) ihlal ediyor!</div>
  </div>

  <!-- SVG GRİD 3: i, j, k, l -->
  <div class="diagram-box">
    <svg viewBox="0 0 800 184" width="780" height="180" xmlns="http://www.w3.org/2000/svg">
      <!-- i) -1 < Re < 0 -->
      <rect x="6" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="101" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">i) −1 &lt; Re &lt; 0 • Geçerli (Kararsız)</text>
      <rect x="73" y="34" width="28" height="132" fill="url(#u2-h-ok)"/>
      <line x1="18" y1="104" x2="184" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="101" y1="32" x2="101" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M69,100 L77,108 M77,100 L69,108 M97,50 L105,58 M105,50 L97,58 M97,150 L105,158 M105,150 L97,158" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="157" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="73" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−1</text>
      <text x="157" y="122" text-anchor="middle" font-size="9.5" fill="var(--accent-cyan)">2</text>
      <text x="115" y="57" font-size="9.5" fill="var(--text)">+j2</text>
      <text x="115" y="158" font-size="9.5" fill="var(--text)">−j2</text>

      <!-- j) Re > 1 -->
      <rect x="204" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="299" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">j) Re{p} &gt; 1 • Geçerli (Kararsız)</text>
      <rect x="327" y="34" width="56" height="132" fill="url(#u2-h-ok)"/>
      <line x1="216" y1="104" x2="384" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="299" y1="32" x2="299" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M323,100 L331,108 M331,100 L323,108 M239,75 L247,83 M247,75 L239,83 M239,125 L247,133 M247,125 L239,133" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="299" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="243" y="68" text-anchor="middle" font-size="9" fill="var(--text)">−2+j</text>
      <text x="243" y="146" text-anchor="middle" font-size="9" fill="var(--text)">−2−j</text>
      <text x="327" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">1</text>

      <!-- k) asymmetric pole +2+j -->
      <rect x="402" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.4"/>
      <text x="497" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">k) 🚫 YANLIŞ (Eşlenik eksik!)</text>
      <rect x="414" y="34" width="27" height="132" fill="url(#u2-h-err)"/>
      <line x1="414" y1="104" x2="582" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="497" y1="32" x2="497" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M437,75 L445,83 M445,75 L437,83 M437,125 L445,133 M445,125 L437,133" stroke="var(--rwth-blue)" stroke-width="2"/>
      <path d="M549,75 L557,83 M557,75 L549,83" stroke="var(--accent-red)" stroke-width="2.6"/>
      <circle cx="469" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="553" y="68" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-red)">+2+j (tek!)</text>
      <text x="553" y="135" text-anchor="middle" font-size="9" fill="var(--accent-red)">+2−j yok!</text>

      <!-- l) -2 < Re < 0 bounded by zero -2 -->
      <rect x="600" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.4"/>
      <text x="695" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">l) 🚫 YANLIŞ (Sıfır sınırı!)</text>
      <rect x="639" y="34" width="56" height="132" fill="url(#u2-h-err)"/>
      <line x1="612" y1="104" x2="780" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="695" y1="32" x2="695" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M691,100 L699,108 M699,100 L691,108 M691,50 L699,58 M699,50 L691,58 M691,150 L699,158 M699,150 L691,158" stroke="var(--rwth-blue)" stroke-width="2"/>
      <circle cx="639" cy="104" r="4.5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2.2"/>
      <text x="639" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">−2 (○!)</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.4 (i–l): i) ve j) geçerli ama kararsız; k) gerçel sistem simetrisini bozar (+2+j tek başına); l) −2 sıfırıyla sınırlanmış (geçersiz).</div>
  </div>

  <!-- SVG GRİD 4: m, n, o (TEK STABİL!), p -->
  <div class="diagram-box">
    <svg viewBox="0 0 800 184" width="780" height="180" xmlns="http://www.w3.org/2000/svg">
      <!-- m) Re > 0, triple pole at 0 -->
      <rect x="6" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.3"/>
      <text x="101" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">m) Re &gt; 0 • Geçerli (Kararsız)</text>
      <rect x="101" y="34" width="84" height="132" fill="url(#u2-h-ok)"/>
      <line x1="18" y1="104" x2="184" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="101" y1="32" x2="101" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M97,100 L105,108 M105,100 L97,108" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <text x="89" y="96" font-size="10" font-weight="800" fill="var(--rwth-blue)">(3)</text>
      <circle cx="157" cy="104" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <circle cx="45" cy="54" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <circle cx="45" cy="154" r="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="45" y="45" text-anchor="middle" font-size="8.8" fill="var(--accent-cyan)">−2+j2</text>
      <text x="157" y="122" text-anchor="middle" font-size="9.5" fill="var(--accent-cyan)">2</text>

      <!-- n) Re < -2 U Re > 2 (disconnected) -->
      <rect x="204" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.4"/>
      <text x="299" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">n) 🚫 YANLIŞ (Kopuk KB!)</text>
      <rect x="216" y="34" width="35" height="132" fill="url(#u2-h-err)"/>
      <rect x="347" y="34" width="38" height="132" fill="url(#u2-h-err)"/>
      <line x1="216" y1="104" x2="384" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="299" y1="32" x2="299" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M247,100 L255,108 M255,100 L247,108 M343,100 L351,108 M351,100 L343,108" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="251" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">−2</text>
      <text x="347" y="122" text-anchor="middle" font-size="9.5" fill="var(--text)">+2</text>

      <!-- o) -2 < Re < 2 (ONLY STABLE!) -->
      <rect x="402" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="497" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">o) −2 &lt; Re &lt; 2 • ✅ KARARLI!</text>
      <rect x="441" y="34" width="112" height="132" fill="url(#u2-h-stab)"/>
      <line x1="414" y1="104" x2="582" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="497" y1="32" x2="497" y2="168" stroke="var(--accent-green)" stroke-width="1.8"/>
      <circle cx="497" cy="104" r="4.5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="511" y="96" font-size="10" font-weight="800" fill="var(--accent-cyan)">(2)</text>
      <path d="M437,75 L445,83 M445,75 L437,83 M437,125 L445,133 M445,125 L437,133" stroke="var(--rwth-blue)" stroke-width="2"/>
      <path d="M549,50 L557,58 M557,50 L549,58 M549,150 L557,158 M557,150 L549,158" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="441" y="68" text-anchor="middle" font-size="8.6" fill="var(--text)">−2+j</text>
      <text x="553" y="45" text-anchor="middle" font-size="8.6" fill="var(--text)">2+j2</text>

      <!-- p) -2 < Re < 2 invalid (both pole inside & zero bound) -->
      <rect x="600" y="6" width="190" height="172" rx="8" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.4"/>
      <text x="695" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">p) 🚫 YANLIŞ (Kutup + Sıfır!)</text>
      <rect x="639" y="34" width="112" height="132" fill="url(#u2-h-err)"/>
      <line x1="612" y1="104" x2="780" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="695" y1="32" x2="695" y2="168" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M691,100 L699,108 M699,100 L691,108" stroke="var(--accent-red)" stroke-width="2.6"/>
      <text x="709" y="96" font-size="10" font-weight="800" fill="var(--accent-red)">(4)</text>
      <circle cx="639" cy="54" r="4" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2"/>
      <circle cx="639" cy="154" r="4" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2"/>
      <circle cx="751" cy="54" r="4" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2"/>
      <circle cx="751" cy="154" r="4" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2"/>
    </svg>
    <div class="diagram-caption">Aufgabe 2.4 (m–p): <strong>Şık o)</strong> sanal ekseni (\(\operatorname{Re}\{p\}=0\)) yeşil KB şeridi içinde barındıran <strong>tek BIBO-kararlı sistemdir</strong>!</div>
  </div>

  <!-- 9 ADIMLIK TAM ÇÖZÜM STEPPER'I (a'dan p'ye EKSİKSİZ) -->
  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 9</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Şık a)–h) Ortak Altyapısı: H(p)’nin Kurulması ve Tam PBZ’si">
      <p><strong>a’dan h’ye kadar tüm 8 diyagramda</strong> kutup ve sıfır yerleşimi özdeştir: Sıfır \(p_{\text{N1}} = +2\), kutuplar \(p_{\text{P1}} = 0,\; p_{\text{P2}} = -2,\; p_{\text{P3}} = -3\) ve \(H_0 = 1\). Bu nedenle geçerli olan tüm şıklarda \(H(p)\) aynıdır:</p>
      \[ H(p) = H_0\frac{p - p_{\text{N1}}}{(p - p_{\text{P1}})(p - p_{\text{P2}})(p - p_{\text{P3}})} = \frac{p - 2}{p(p + 2)(p + 3)} = \frac{A}{p} + \frac{B}{p + 2} + \frac{C}{p + 3} \]
      <p>Kapatma yöntemiyle (<em>Zuhaltemethode</em>) her bir katsayıyı tek tek hesaplayalım:</p>
      \[ \begin{aligned} A &= \left.\frac{p - 2}{(p + 2)(p + 3)}\right|_{p=0} = \frac{0 - 2}{(2)(3)} = -\frac{2}{6} = -\frac{1}{3} \\ B &= \left.\frac{p - 2}{p(p + 3)}\right|_{p=-2} = \frac{-2 - 2}{(-2)(-2 + 3)} = \frac{-4}{-2} = +2 \\ C &= \left.\frac{p - 2}{p(p + 2)}\right|_{p=-3} = \frac{-3 - 2}{(-3)(-3 + 2)} = \frac{-5}{(-3)(-1)} = -\frac{5}{3} \end{aligned} \]
      \[ \Longrightarrow \boxed{H(p) = -\frac{1}{3}\cdot\frac{1}{p} + 2\cdot\frac{1}{p + 2} - \frac{5}{3}\cdot\frac{1}{p + 3}} \]
      <div class="why-note"><strong>Neden önce tek seferde PBZ yaptık?</strong> Çünkü a, b, c ve d şıklarında \(H(p)\) aynı kalır; değişen tek şey KB’nin konumu, dolayısıyla hangi kesrin \(+\varepsilon(t)\) (sağ yanlı), hangi kesrin \(-\varepsilon(-t)\) (sol yanlı) olacağıdır! Sağlama: \(-\frac{1}{3}(p^2+5p+6) + 2(p^2+3p) - \frac{5}{3}(p^2+2p) = (-\frac{1}{3}+2-\frac{5}{3})p^2 + (-\frac{5}{3}+6-\frac{10}{3})p - 2 = p - 2\) ✓.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık a) ve Şık b) Tam Çözümleri">
      <p><strong>Şık a) — KB: \(\operatorname{Re}\{p\} > 0\):</strong></p>
      <ul>
        <li><strong>Geçerlilik:</strong> En sağdaki kutup \(0\)’ın sağından \(+\infty\)’a kadar, içeride kutup yok (\(p=+2\) bir sıfırdır, KB içinde olabilir!). \(\implies\) <strong>GEÇERLİ (richtig)</strong>.</li>
        <li><strong>Kararlılık:</strong> Sanal eksen \(\operatorname{Re}\{p\}=0\) açık bölgenin içinde değil, sınırındadır (\(p=0\) kutbu sanal eksen üzerinde!). \(\implies\) <strong>KARARSIZ (nicht stabil)</strong>.</li>
        <li><strong>Ters LT:</strong> Tüm kutuplar (\(0, -2, -3\)) KB’nin solunda \(\implies\) <strong>sağ yanlı, nedensel</strong> (her terim \(+\varepsilon(t)\)):
          \[ \boxed{h_a(t) = \varepsilon(t)\left[-\frac{1}{3} + 2e^{-2t} - \frac{5}{3}e^{-3t}\right]} \]</li>
      </ul>
      <p><strong>Şık b) — KB: \(\operatorname{Re}\{p\} < -3\):</strong></p>
      <ul>
        <li><strong>Geçerlilik:</strong> En soldaki kutup \(-3\)’ün solundan \(-\infty\)’a kadar, kutup içermez. \(\implies\) <strong>GEÇERLİ (richtig)</strong>.</li>
        <li><strong>Kararlılık:</strong> \(\operatorname{Re}\{p\}=0\) noktası \(\operatorname{Re}\{p\}<-3\) bölgesinde değildir. \(\implies\) <strong>KARARSIZ (nicht stabil)</strong>.</li>
        <li><strong>Ters LT:</strong> Tüm kutuplar (\(0, -2, -3\)) KB’nin sağında \(\implies\) <strong>sol yanlı</strong>! Her \(\frac{1}{p-p_k} \leftrightarrow -e^{p_k t}\varepsilon(-t)\) olduğundan tüm işaretler ters döner:
          \[ \boxed{h_b(t) = \varepsilon(-t)\left[+\frac{1}{3} - 2e^{-2t} + \frac{5}{3}e^{-3t}\right]} \]</li>
      </ul>
      <div class="why-note"><strong>Neden b)’de tüm işaretler ters döndü?</strong> Sol yanlı temel dönüşüm çifti \(-e^{at}\varepsilon(-t) \leftrightarrow \frac{1}{p-a}\) (\(\operatorname{Re}\{p\}<a\)) kuralındaki eksi işareti yüzünden her katsayı \(-1\) ile çarpılır ve \(\varepsilon(t)\) yerine \(\varepsilon(-t)\) yazılır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık c) ve Şık d) Tam Çözümleri (Çift Yanlı Şeritler)">
      <p><strong>Şık c) — KB: \(-3 < \operatorname{Re}\{p\} < -2\):</strong></p>
      <ul>
        <li><strong>Geçerlilik:</strong> İki komşu kutup (\(-3\) ve \(-2\)) arasındaki tek parça şerit. \(\implies\) <strong>GEÇERLİ (richtig)</strong>.</li>
        <li><strong>Kararlılık:</strong> \(\operatorname{Re}\{p\}=0 \notin (-3, -2)\) \(\implies\) <strong>KARARSIZ (nicht stabil)</strong>.</li>
        <li><strong>Ayırma ve Ters LT (Çift yanlı / <em>zweiseitig</em>):</strong>
          \[ H(p) = \underbrace{\left(-\frac{1}{3}\cdot\frac{1}{p} + \frac{2}{p+2}\right)}_{H_1(p):\;\text{kutuplar }0,-2\text{ sağda}\;\Rightarrow\;\operatorname{Re}\{p\}<-2\;\text{(sol yanlı)}} + \underbrace{\left(-\frac{5}{3}\cdot\frac{1}{p+3}\right)}_{H_2(p):\;\text{kutup }-3\text{ solda}\;\Rightarrow\;\operatorname{Re}\{p\}>-3\;\text{(sağ yanlı)}} \]
          \[ \Longrightarrow \boxed{h_c(t) = \varepsilon(-t)\left[\frac{1}{3} - 2e^{-2t}\right] - \varepsilon(t)\frac{5}{3}e^{-3t}} \]</li>
      </ul>
      <p><strong>Şık d) — KB: \(-2 < \operatorname{Re}\{p\} < 0\):</strong></p>
      <ul>
        <li><strong>Geçerlilik:</strong> \(-2\) ve \(0\) kutupları arasındaki tek parça şerit. \(\implies\) <strong>GEÇERLİ (richtig)</strong>.</li>
        <li><strong>Kararlılık:</strong> \(\operatorname{Re}\{p\}=0\) açık şeridin <em>içinde</em> değil, sağ sınırında (\(p=0\) kutbu!) \(\implies\) <strong>KARARSIZ (nicht stabil)</strong>.</li>
        <li><strong>Ayırma ve Ters LT (Çift yanlı):</strong>
          \[ H(p) = \underbrace{\left(-\frac{1}{3}\cdot\frac{1}{p}\right)}_{H_1(p):\;\text{kutup }0\text{ sağda}\;\Rightarrow\;\operatorname{Re}\{p\}<0\;\text{(sol yanlı)}} + \underbrace{\left(\frac{2}{p+2} - \frac{5}{3}\cdot\frac{1}{p+3}\right)}_{H_2(p):\;\text{kutuplar }-2,-3\text{ solda}\;\Rightarrow\;\operatorname{Re}\{p\}>-2\;\text{(sağ yanlı)}} \]
          \[ \Longrightarrow \boxed{h_d(t) = \frac{1}{3}\varepsilon(-t) + \varepsilon(t)\left[2e^{-2t} - \frac{5}{3}e^{-3t}\right]} \]</li>
      </ul>
      <div class="why-note"><strong>Mantık kontrolü:</strong> \(h_d(t)\)’de \(t\to-\infty\) iken sabit \(\frac{1}{3}\) kalır (sıfıra gitmez!), bu yüzden \(\int_{-\infty}^{\infty}|h_d(t)|\,\mathrm{d}t = \infty\), yani gerçekten kararsızdır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık e), f), g), h): 4 Geçersiz Diyagramın Kesin Gerekçeleri">
      <ul>
        <li><strong>Şık e) — Taralı alan \(0 < \operatorname{Re}\{p\} < 2\):</strong> <strong>YANLIŞ / TANIMSIZ (nicht definiert)!</strong> Sağ sınır \(p = +2\)’deki <strong>sıfırdan</strong> geçiyor. KB asla bir sıfır tarafından sınırlanamaz; yalnızca kutuplar veya \(\pm\infty\) tarafından sınırlanır.</li>
        <li><strong>Şık f) — Taralı alan \(-3 < \operatorname{Re}\{p\} < 0\):</strong> <strong>YANLIŞ / TANIMSIZ!</strong> \(p_{\text{P2}} = -2\) kutbu taranan KB’nin <strong>tam içinde</strong> kalıyor. Kutupta \(|H(p)| \to \infty\) olduğundan KB hiçbir kutbu içeremez!</li>
        <li><strong>Şık g) — Taralı alan \(\operatorname{Re}\{p\} < -3\) ve \(-2 < \operatorname{Re}\{p\} < 0\):</strong> <strong>YANLIŞ / TANIMSIZ!</strong> İki kopuk bölgeden oluşuyor (arada \(-3\) ile \(-2\) arası boşluk/delik var). KB her zaman tek parça ve basit bağlantılıdır (<em>einfach zusammenhängend, ohne Löcher</em>).</li>
        <li><strong>Şık h) — Taralı alan \(\operatorname{Re}\{p\} > -2\):</strong> <strong>YANLIŞ / TANIMSIZ!</strong> Şık f) ile aynı hata: \(p_{\text{P1}} = 0\) kutbu KB’nin içinde yer alıyor!</li>
      </ul>
      <div class="why-note"><strong>Sınav notu:</strong> Geçersiz (<em>nicht definiert</em>) bir diyagramda \(h(t)\) ve kararlılık <em>tanımlı değildir</em>; sınavda mutlaka ihlal edilen kuralı 1 net cümleyle yazmalısın.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Şık i): Kompleks Eşlenik Sanal Kutuplar ±j2 ile Çift Yanlı Sistem">
      <p><strong>Diyagramdan okunanlar:</strong> \(H_0 = 1\), sıfır \(p_{\text{N1}} = 2\), kutuplar \(p_{\text{P1}} = -1\) ve \(p_{\text{P2,3}} = \pm j2\), KB: \(-1 < \operatorname{Re}\{p\} < 0\).</p>
      <ul>
        <li><strong>Geçerlilik:</strong> Kutuplar eşlenik çiftli (\(\pm j2\)), KB iki kutup dikeyi (\(-1\) ve \(0\)) arasında, içeride kutup yok \(\implies\) <strong>GEÇERLİ</strong>.</li>
        <li><strong>Kararlılık:</strong> Sanal eksen \(\operatorname{Re}\{p\}=0\) üzerinde \(\pm j2\) kutupları var; yani sanal eksen KB’nin içinde değil \(\implies\) <strong>KARARSIZ</strong>.</li>
      </ul>
      <p><strong>\(H(p)\) ve adım adım PBZ:</strong> \((p - j2)(p + j2) = p^2 - (j2)^2 = p^2 + 4\):</p>
      \[ H(p) = \frac{p - 2}{(p + 1)(p^2 + 4)} = \frac{Ap + B}{p^2 + 4} + \frac{C}{p + 1} \]
      <p>Önce \(C\)’yi kapatma yöntemiyle bulalım: \(C = \left.\frac{p-2}{p^2+4}\right|_{p=-1} = \frac{-1-2}{1+4} = -\frac{3}{5}\). Şimdi her iki tarafı \((p+1)(p^2+4)\) ile çarpıp katsayı karşılaştıralım:</p>
      \[ \begin{aligned} p - 2 &= (Ap + B)(p + 1) - \frac{3}{5}(p^2 + 4) \\ &= \left(A - \frac{3}{5}\right)p^2 + (A + B)p + \left(B - \frac{12}{5}\right) \end{aligned} \]
      <ul>
        <li>\(p^2\) katsayısı: \(A - \frac{3}{5} = 0 \implies A = \frac{3}{5}\).</li>
        <li>\(p^0\) katsayısı: \(B - \frac{12}{5} = -2 = -\frac{10}{5} \implies B = \frac{2}{5}\).</li>
        <li>Sağlama (\(p^1\) katsayısı): \(A + B = \frac{3}{5} + \frac{2}{5} = 1\) (soldaki \(1\cdot p\) ile birebir aynı!) ✓.</li>
      </ul>
      \[ H(p) = \underbrace{\frac{1}{5}\cdot\frac{3p + 2}{p^2 + 4}}_{H_1(p):\;\operatorname{Re}\{p\}<0\;\text{(sol yanlı)}} \underbrace{- \frac{1}{5}\cdot\frac{3}{p + 1}}_{H_2(p):\;\operatorname{Re}\{p\}>-1\;\text{(sağ yanlı)}} = \frac{1}{5}\left[3\frac{p}{p^2+2^2} + \frac{2}{p^2+2^2}\right] - \frac{3}{5}\frac{1}{p+1} \]
      <p><strong>Ters LT:</strong> \(\frac{p}{p^2+2^2}\) ve \(\frac{2}{p^2+2^2}\) kutupları KB’nin sağında olduğundan <strong>sol yanlı</strong> (\(-\cos(2t)\varepsilon(-t)\) ve \(-\sin(2t)\varepsilon(-t)\)), \(\frac{1}{p+1}\) ise <strong>sağ yanlı</strong> (\(e^{-t}\varepsilon(t)\)) olur:</p>
      \[ \boxed{h_i(t) = \frac{1}{5}\Big[-\varepsilon(-t)\big(3\cos(2t) + \sin(2t)\big) - \varepsilon(t)\cdot 3e^{-t}\Big]} \]
      <div class="why-note"><strong>Neden \(\frac{2}{p^2+4}\) doğrudan \(\sin(2t)\) verdi?</strong> Çünkü \(\sin(\omega_0 t)\varepsilon(t) \leftrightarrow \frac{\omega_0}{p^2+\omega_0^2}\) formülünde \(\omega_0 = 2\) için pay zaten \(2\)’dir! Sol yanlı olduğu için başına eksi gelerek \(-\sin(2t)\varepsilon(-t)\) oldu.</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 — Şık j): Kompleks Kutuplar (−2 ± j) + Sağ Yarı Düzlem Kutbu (+1)">
      <p><strong>Diyagramdan okunanlar:</strong> \(H_0 = 1\), sıfır \(p_{\text{N1}} = 0\), kutuplar \(p_{\text{P1}} = 1\) ve \(p_{\text{P2,3}} = -2 \pm j\), KB: \(\operatorname{Re}\{p\} > 1\).</p>
      <ul>
        <li><strong>Geçerlilik:</strong> En sağdaki kutup \(+1\)’in sağında, eşlenik simetri tamam \(\implies\) <strong>GEÇERLİ</strong>.</li>
        <li><strong>Kararlılık:</strong> \(\operatorname{Re}\{p\}=0 \notin (\operatorname{Re}\{p\}>1)\) \(\implies\) <strong>KARARSIZ</strong>.</li>
      </ul>
      <p><strong>\(H(p)\) ve tam PBZ:</strong> Eşlenik çifti açalım: \((p - (-2+j))(p - (-2-j)) = ((p+2)-j)((p+2)+j) = (p+2)^2 + 1 = p^2 + 4p + 5\):</p>
      \[ H(p) = \frac{p}{(p - 1)\big((p + 2)^2 + 1\big)} = \frac{C}{p - 1} + \frac{A(p + 2) + B}{(p + 2)^2 + 1} \]
      <p>Kapatma yöntemiyle \(C\): \(C = \left.\frac{p}{(p+2)^2+1}\right|_{p=1} = \frac{1}{3^2 + 1} = \frac{1}{10}\). Paydadan kurtulup katsayıları eşitleyelim:</p>
      \[ \begin{aligned} p &= \frac{1}{10}(p^2 + 4p + 5) + \big[Ap + (2A + B)\big](p - 1) \\ &= \left(\frac{1}{10} + A\right)p^2 + \left(\frac{4}{10} - A + 2A + B\right)p + \left(\frac{5}{10} - 2A - B\right) \end{aligned} \]
      <ul>
        <li>\(p^2\): \(\frac{1}{10} + A = 0 \implies A = -\frac{1}{10}\).</li>
        <li>\(p^0\): \(\frac{5}{10} - 2\left(-\frac{1}{10}\right) - B = 0 \implies \frac{5}{10} + \frac{2}{10} - B = 0 \implies B = +\frac{7}{10}\).</li>
        <li>Sağlama (\(p^1\)): \(\frac{4}{10} + A + B = \frac{4}{10} - \frac{1}{10} + \frac{7}{10} = \frac{10}{10} = 1\) ✓!</li>
      </ul>
      \[ H(p) = \frac{1}{10}\left[\frac{1}{p - 1} - \frac{p + 2}{(p + 2)^2 + 1} + 7\cdot\frac{1}{(p + 2)^2 + 1}\right], \qquad \operatorname{Re}\{p\} > 1 \]
      <p><strong>Ters LT (Sağ yanlı, tüm kutuplar KB’nin solunda):</strong> Frekans kaydırma kuralı (\(e^{-at}\cos(\omega_0 t)\varepsilon(t) \leftrightarrow \frac{p+a}{(p+a)^2+\omega_0^2}\) ve \(e^{-at}\sin(\omega_0 t)\varepsilon(t) \leftrightarrow \frac{\omega_0}{(p+a)^2+\omega_0^2}\), burada \(a=2, \omega_0=1\)) ile:</p>
      \[ \boxed{h_j(t) = \frac{1}{10}\Big[-e^{-2t}\big(\cos(t) - 7\sin(t)\big)\varepsilon(t) + e^{t}\cdot\varepsilon(t)\Big]} \]
      <div class="why-note"><strong>Neden payı \(A(p+2) + B\) şeklinde yazdık?</strong> Çünkü payda \((p+2)^2 + 1^2\) biçiminde tam kare olduğunda, payı doğrudan \((p+2)\) ve sabit \(1\) cinsinden ayırmak bizi ek bir tam kare düzenlemesinden kurtarır ve \(\cos(t)\) ile \(\sin(t)\) terimlerini anında verir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 — Şık k) ve Şık l): Geçersiz Diyagramlar">
      <ul>
        <li><strong>Şık k):</strong> <strong>YANLIŞ / TANIMSIZ (nicht definiert)!</strong> Kutuplar \(-2\pm j\) eşlenik çift oluşturuyor ama sağ üstteki <strong>\(p = +2 + j\) kutbunun eşleniği (\(+2 - j\)) çizilmemiş!</strong> Gerçel değerli bir dürtü yanıtı \(h(t) \in \mathbb{R}\) için tüm karmaşık kutup ve sıfırlar <em>çiftler hâlinde kompleks eşlenik</em> olmak zorundadır (Kural 4 ihlali).</li>
        <li><strong>Şık l):</strong> <strong>YANLIŞ / TANIMSIZ (nicht definiert)!</strong> KB’nin sol sınırı \(p = -2\) noktasındaki <strong>sıfırdan</strong> geçiyor. KB asla bir sıfır ile sınırlanamaz (Kural 3 ihlali).</li>
      </ul>
      <div class="why-note"><strong>Klausur-Tipp:</strong> Şık k)’deki gibi tek başına duran eşleniksiz kutbu gözden kaçırmak sınavda çok yaygındır! Her zaman önce <em>gerçel eksene göre ayna simetrisi var mı?</em> diye hızlıca tarama yap!</div>
    </div>

    <div class="step-item" data-step-title="Adım 8 — Şık m) (Orijinde 3 Katlı Kutup) ve Şık n) (Kopuk KB)">
      <p><strong>Şık m):</strong> \(H_0 = 1\), sıfırlar \(p_{\text{N1}} = 2\) ve \(p_{\text{N2,3}} = -2 \pm j2 = -2(1\pm j)\), kutup \(p_{\text{P1,2,3}} = 0\) (<strong>3-katlı!</strong>), KB: \(\operatorname{Re}\{p\} > 0\).</p>
      <ul>
        <li><strong>Geçerlilik:</strong> Eşlenik simetri tamam, kutup \(0\)’ın sağında tek parça, \(+2\) sıfırı içeride olabilir \(\implies\) <strong>GEÇERLİ</strong>.</li>
        <li><strong>Kararlılık:</strong> Orijinde 3-katlı kutup var (\(\operatorname{Re}\{p\}=0 \notin \text{KB}\)) \(\implies\) <strong>KARARSIZ</strong>.</li>
      </ul>
      <p><strong>\(H(p)\) açılımı ve ters LT:</strong></p>
      \[ \begin{aligned} H(p) &= \frac{\big((p+2)^2 + 2^2\big)(p - 2)}{p^3} = \frac{(p^2 + 4p + 8)(p - 2)}{p^3} \\ &= \frac{p^3 - 2p^2 + 4p^2 - 8p + 8p - 16}{p^3} = \frac{p^3 + 2p^2 - 16}{p^3} \\ &= \boxed{1 + \frac{2}{p} - \frac{16}{p^3}}, \qquad \operatorname{Re}\{p\} > 0 \end{aligned} \]
      <p><strong>Ters LT (sağ yanlı, faktöriyele dikkat!):</strong> \(1 \leftrightarrow \delta(t)\), \(\frac{1}{p} \leftrightarrow \varepsilon(t)\) ve \(\frac{n!}{p^{n+1}} \leftrightarrow t^n\varepsilon(t)\) kuralından \(n=2\) için \(\frac{2!}{p^3} = \frac{2}{p^3} \leftrightarrow t^2\varepsilon(t)\). O hâlde \(-\frac{16}{p^3} = -8\cdot\frac{2}{p^3} \leftrightarrow -8t^2\varepsilon(t)\):</p>
      \[ \boxed{h_m(t) = \delta(t) + 2\varepsilon(t) - 8t^2\varepsilon(t)} \]
      <p><strong>Şık n):</strong> <strong>YANLIŞ / TANIMSIZ!</strong> Taralı alan \(\operatorname{Re}\{p\} < -2\) ve \(\operatorname{Re}\{p\} > +2\) olmak üzere iki kopuk yarı düzlemden oluşuyor (şık g ile aynı ihlal — KB daima tek parça bağlantılıdır!).</p>
      <div class="why-note"><strong>Faktöriyel tuzağı (Şık m):</strong> \(\frac{16}{p^3}\) terimini \(16 t^2\varepsilon(t)\) yazmak en klasik puan kaybıdır! \(\mathcal{L}\{t^2\varepsilon(t)\} = \frac{2!}{p^3} = \frac{2}{p^3}\) olduğu için mutlaka \(2! = 2\)’ye bölünür: \(16/2 = 8\)!</div>
    </div>

    <div class="step-item" data-step-title="Adım 9 — Şık o) (2.4’teki TEK KARARLI SİSTEM — 1/425 Tam PBZ!) ve Şık p)">
      <p><strong>Şık o):</strong> \(H_0 = 1\), 2-katlı sıfır \(p_{\text{N1,2}} = 0\), kutuplar \(p_{\text{P1,2}} = 2 \pm j2\) ve \(p_{\text{P3,4}} = -2 \pm j\), KB: \(-2 < \operatorname{Re}\{p\} < 2\).</p>
      <ul>
        <li><strong>Geçerlilik:</strong> Kutuplar eşlenik çiftli, KB \(-2\) ile \(+2\) dikeyleri arasında tek parça, içeride kutup yok (\(0\)’daki çift sıfır içeride olabilir!) \(\implies\) <strong>GEÇERLİ</strong>.</li>
        <li><strong>Kararlılık:</strong> Sanal eksen \(\operatorname{Re}\{p\} = 0\), \(-2 < \operatorname{Re}\{p\} < 2\) şeridinin <strong>TAM ORTASINDADIR</strong> \(\implies\) ✅ <strong>KARARLI (STABIL)!</strong> (Aufgabe 2.4’teki 16 şık arasındaki <em>tek</em> kararlı sistem!)</li>
      </ul>
      <p><strong>\(H(p)\) ve 1/425’li Tam PBZ (Tek Adım Atlamadan!):</strong></p>
      \[ H(p) = \frac{p^2}{\big[(p - 2)^2 + 4\big]\big[(p + 2)^2 + 1\big]} = \frac{A(p - 2) + B\cdot 2}{(p - 2)^2 + 4} + \frac{C(p + 2) + D\cdot 1}{(p + 2)^2 + 1} \]
      <p>Her iki tarafı paydayla çarpıp kompleks kutup değerlerini yerine koyarak \(A, B, C, D\)’yi doğrudan (4×4 denklem sistemine girmeden!) bulalım:</p>
      <ol>
        <li><strong>\(p = 2 + j2\) koy</strong> (bu değer \((p-2)^2 + 4 = (j2)^2 + 4 = 0\) yapar, ikinci kesir sıfırlanır!):
          <ul>
            <li>Sol taraf pay: \(p^2 = (2 + j2)^2 = 4 + 8j + 4j^2 = 8j\).</li>
            <li>Diğer çarpan: \((p + 2)^2 + 1 = (4 + j2)^2 + 1 = 16 + 16j - 4 + 1 = 13 + 16j\).</li>
            <li>Sağ taraf pay: \(A(2+j2-2) + 2B = 2B + j2A = 2(B + jA)\).</li>
            <li>Bölme ve eşlenikle genişletme (\(13^2 + 16^2 = 169 + 256 = \mathbf{425}\)!):
              \[ 2(B + jA) = \frac{8j}{13 + 16j} \implies B + jA = \frac{4j(13 - 16j)}{13^2 + 16^2} = \frac{52j - 64j^2}{425} = \frac{64}{425} + j\frac{52}{425} \]
              Gerçel ve sanal kısımları eşitle: \(\boxed{A = \frac{52}{425},\quad B = \frac{64}{425}}\)!</li>
          </ul>
        </li>
        <li><strong>\(p = -2 + j\) koy</strong> (bu değer \((p+2)^2 + 1 = j^2 + 1 = 0\) yapar, ilk kesir sıfırlanır!):
          <ul>
            <li>Sol taraf pay: \(p^2 = (-2 + j)^2 = 4 - 4j - 1 = 3 - 4j\).</li>
            <li>Diğer çarpan: \((p - 2)^2 + 4 = (-4 + j)^2 + 4 = 16 - 8j - 1 + 4 = 19 - 8j\).</li>
            <li>Sağ taraf pay: \(C(-2+j+2) + D = D + jC\).</li>
            <li>Bölme ve eşlenikle genişletme (\(19^2 + 8^2 = 361 + 64 = \mathbf{425}\)!):
              \[ D + jC = \frac{(3 - 4j)(19 + 8j)}{19^2 + 8^2} = \frac{57 + 24j - 76j - 32j^2}{425} = \frac{89 - 52j}{425} \]
              Gerçel ve sanal kısımları eşitle: \(\boxed{C = -\frac{52}{425},\quad D = \frac{89}{425}}\)!</li>
          </ul>
        </li>
      </ol>
      <p>Bulunan katsayıları yerleştirip KB’ye (\(-2 < \operatorname{Re}\{p\} < 2\)) göre sağ ve sol yanlı parçalara ayıralım:</p>
      \[ H(p) = \frac{1}{425}\left[\underbrace{52\frac{p - 2}{(p - 2)^2 + 4} + 64\frac{2}{(p - 2)^2 + 4}}_{H_1(p):\;\operatorname{Re}\{p\} < 2\;\text{(sol yanlı!)}} + \underbrace{\left(-52\frac{p + 2}{(p + 2)^2 + 1} + 89\frac{1}{(p + 2)^2 + 1}\right)}_{H_2(p):\;\operatorname{Re}\{p\} > -2\;\text{(sağ yanlı!)}}\right] \]
      <p><strong>Ters LT:</strong> \(H_1(p)\) sol yanlı olduğundan \(-\varepsilon(-t)e^{+2t}\) ile, \(H_2(p)\) sağ yanlı olduğundan \(+\varepsilon(t)e^{-2t}\) ile ters dönüşür:</p>
      \[ \boxed{h_o(t) = \frac{1}{425}\Big[-\varepsilon(-t)e^{2t}\big(52\cos(2t) + 64\sin(2t)\big) + \varepsilon(t)e^{-2t}\big(-52\cos(t) + 89\sin(t)\big)\Big]} \]
      <p><strong>Şık p):</strong> <strong>YANLIŞ / TANIMSIZ!</strong> İki kuralı birden ihlal eder: hem 4-katlı kutup \(p=0\) KB’nin <em>içindedir</em> (Kural 1, şık f gibi), hem de KB’nin sınırları \(\pm 2 \pm j2\) <em>sıfırlarından</em> geçmektedir (Kural 3, şık l gibi)!</p>
      <div class="why-note"><strong>Şık o) neden sağ yarı düzlemde kutbu (+2 ± j2) olmasına rağmen KARARLI?</strong> Çünkü sistem <em>nedensel değil, çift yanlıdır</em>! Sağ yarı düzlemdeki \(+2\pm j2\) kutupları \(t < 0\) için \(e^{+2t}\varepsilon(-t)\) verir — \(t \to -\infty\) giderken \(e^{+2t} \to 0\) söner! Sol yarı düzlemdeki \(-2\pm j\) kutupları da \(t > 0\) için \(e^{-2t}\varepsilon(t) \to 0\) söner! İki yönde de sönüm olduğu için \(\int_{-\infty}^{\infty}|h_o(t)|\,\mathrm{d}t < \infty\) (BIBO kararlı!).</div>
    </div>
  </div>

  <div class="trap-box">
    <strong>🚨 Klausur-Tipp (Sınavda En Sık Yapılan Kararlılık Hatası):</strong>
    <em>"Sağ yarı düzlemde kutup varsa sistem kesin kararsızdır"</em> cümlesi <strong>YALNIZCA nedensel (sağ yanlı)</strong> sistemler için doğrudur! İki yanlı sistemlerde (Aufgabe 2.4o gibi) kararlılığın tek ve evrensel ölçütü şudur: <strong>Sanal eksen \(\operatorname{Re}\{p\} = 0\), yakınsama bölgesi KB’nin STRICT (açık) içinde mi?</strong>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU 7 -->
<div class="practice-card" id="p2-7">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu 7 (Soru Tipi 7 — PN-Diyagram, 3 Aday KB, Stabilite &amp; Çift Yanlı h(t))</div>
    <span class="badge purple">1'e 1 Sınav Pratiği</span>
  </div>
  <p>Aşağıdaki PN-diyagramında \(H_0 = 1\), kutuplar \(p_{\text{P1}} = +1\) ve \(p_{\text{P2,3}} = -1 \pm j2\), sıfır \(p_{\text{N1}} = +3\) olarak verilmiştir. Üç aday yakınsama bölgesini inceleyiniz:</p>
  <ul>
    <li><strong>(i)</strong> \(-1 < \operatorname{Re}\{p\} < 1\) &qquad <strong>(ii)</strong> \(\operatorname{Re}\{p\} > 1\) &qquad <strong>(iii)</strong> \(1 < \operatorname{Re}\{p\} < 3\)</li>
  </ul>
  <p>Her bir aday için: Geçerli mi? Kararlı mı? Mümkün olanlar için \(H(p)\) ve tam PBZ ile \(h(t)\)’yi bulunuz!</p>

  <div class="diagram-box">
    <svg viewBox="0 0 420 185" width="400" height="176" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="404" height="169" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="210" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Özgün Pratik 7 — PN-Diyagramı (H₀ = 1)</text>
      <rect x="130" y="36" width="100" height="128" fill="url(#u2-h-stab)"/>
      <line x1="36" y1="100" x2="386" y2="100" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="180" y1="34" x2="180" y2="168" stroke="var(--accent-green)" stroke-width="1.6"/>
      <text x="382" y="116" font-size="10.5" fill="var(--text-muted)">Re</text>
      <text x="186" y="45" font-size="10.5" fill="var(--text-muted)">Im</text>
      <!-- Poles: -1 ± j2 (130, 52 & 148), +1 (230, 100); Zero: +3 (330, 100) -->
      <path d="M125,47 L135,57 M135,47 L125,57 M125,143 L135,153 M135,143 L125,153 M225,95 L235,105 M235,95 L225,105" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <circle cx="330" cy="100" r="5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="115" y="46" text-anchor="end" font-size="10" fill="var(--text)">−1+j2</text>
      <text x="115" y="156" text-anchor="end" font-size="10" fill="var(--text)">−1−j2</text>
      <text x="230" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">+1</text>
      <text x="330" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">+3 (○)</text>
      <text x="180" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">(i) şeridi: −1 &lt; Re{p} &lt; 1</text>
    </svg>
  </div>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> (iii)’ün sağ sınırı \(p=+3\)’teki sıfırdan geçtiği için hemen elenir! (i) ve (ii) için ortak \(H(p) = \frac{p-3}{(p-1)((p+1)^2+4)}\) kesrini kur.</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> PBZ şablonunu \(H(p) = \frac{C}{p-1} + \frac{A(p+1) + B\cdot 2}{(p+1)^2 + 4}\) olarak yaz. Önce kapatma ile \(C\)’yi bul, sonra \(p = -1 + j2\) yerine koyarak \(A\) ve \(B\)’yi bul.</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: Tüm katsayılar çok temiz \(\frac{1}{4}\) katları çıkar: \(C = -\frac{1}{4}\), \(A = +\frac{1}{4}\), \(B = +\frac{3}{4}\)!</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Geçerlilik ve Kararlılık:</strong></p>
      <ul>
        <li><strong>(i) \(-1 < \operatorname{Re}\{p\} < 1\):</strong> ✅ <strong>Geçerli ve BIBO-KARARLI</strong> (sanal eksen \(\operatorname{Re}\{p\}=0\) şeridin içinde!). Çift yanlı.</li>
        <li><strong>(ii) \(\operatorname{Re}\{p\} > 1\):</strong> ✅ <strong>Geçerli ama KARARSIZ</strong> (\(\operatorname{Re}\{p\}=0\) dışarıda). Sağ yanlı (nedensel).</li>
        <li><strong>(iii) \(1 < \operatorname{Re}\{p\} < 3\):</strong> 🚫 <strong>YANLIŞ / TANIMSIZ</strong> (sağ sınır \(p=+3\) sıfırından geçiyor!).</li>
      </ul>
      <p><strong>2. \(H(p)\) ve PBZ:</strong></p>
      \[ H(p) = \frac{p - 3}{(p - 1)\big((p + 1)^2 + 4\big)} = \frac{C}{p - 1} + \frac{A(p + 1) + B\cdot 2}{(p + 1)^2 + 4} \]
      <ul>
        <li>\(C = \left.\frac{p-3}{(p+1)^2+4}\right|_{p=1} = \frac{1-3}{4+4} = -\frac{2}{8} = -\frac{1}{4}\).</li>
        <li>\(p = -1 + j2\) koy: \(A(j2) + 2B = 2(B+jA) = \frac{(-1+j2)-3}{(-1+j2)-1} = \frac{-4+j2}{-2+j2} = \frac{-2+j}{-1+j} = \frac{(-2+j)(-1-j)}{1+1} = \frac{2+2j-j+1}{2} = \frac{3+j}{2}\).</li>
        <li>Her iki tarafı \(2\)’ye böl: \(B + jA = \frac{3}{4} + j\frac{1}{4} \implies A = \frac{1}{4},\; B = \frac{3}{4}\).</li>
      </ul>
      \[ H(p) = -\frac{1}{4}\cdot\frac{1}{p - 1} + \frac{1}{4}\cdot\frac{p + 1}{(p + 1)^2 + 4} + \frac{3}{4}\cdot\frac{2}{(p + 1)^2 + 4} \]
      <p><strong>3. Zaman Fonksiyonları:</strong></p>
      <ul>
        <li><strong>(i) \(-1 < \operatorname{Re}\{p\} < 1\) (çift yanlı, kararlı):</strong> \(p=+1\) sağda (sol yanlı: \(+\frac{1}{4}e^{t}\varepsilon(-t)\)), \(-1\pm j2\) solda (sağ yanlı):
          \[ \boxed{h_{\text{(i)}}(t) = \frac{1}{4}e^{t}\varepsilon(-t) + \frac{1}{4}e^{-t}\big[\cos(2t) + 3\sin(2t)\big]\varepsilon(t)} \]</li>
        <li><strong>(ii) \(\operatorname{Re}\{p\} > 1\) (sağ yanlı, kararsız):</strong> tüm kutuplar solda:
          \[ \boxed{h_{\text{(ii)}}(t) = \frac{1}{4}\Big[-e^{t} + e^{-t}\big(\cos(2t) + 3\sin(2t)\big)\Big]\varepsilon(t)} \]</li>
      </ul>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 8: BASİT & 3. DERECE ÇOKLU KUTUP PBZ (AUFGABE 2.5 & 2.6)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi 8 — Çözüm Tarifi (Rezept): Basit &amp; Çoklu Kutup PBZ — Partialbruchzerlegung (Aufgabe 2.5, 2.6)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Rasyonel bir \(S(p)\) ile bir KB verilip <em>"Berechnen Sie die inverse Laplace-Transformierte \(s(t)\) mit Hilfe der Partialbruchzerlegung"</em> soruluyorsa ve paydada \((p-p_k)\) veya \((p-p_k)^m\) çarpanları varsa bu ST 8’dir.</p>
  <ol>
    <li><strong>Derece kontrolü:</strong> Payın derecesi paydadan küçük mü (\(\deg(Z) < \deg(N)\))? Değilse önce polinom bölmesi (<span class="de-term" data-tr="Polinom bölmesi: Pay derecesi payda derecesinden büyük veya eşitse tam kısmı (Dirac dürtüsü ve türevleri) ayırma işlemi">Polynomdivision</span>) yap!</li>
    <li><strong>Basit kutup \(p_k\) (Skript (2.30)ff.):</strong> Terim \(\frac{A_k}{p-p_k}\), katsayı kapatma formülüyle:
      \[ A_k = \lim_{p\to p_k} (p - p_k) S(p) \]</li>
    <li><strong>\(m\)-katlı kutup \(p_1\) (Skript (2.46)):</strong> \(1\)’den \(m\)’e kadar <strong>tüm kuvvetleri</strong> yaz:
      \[ \frac{a_{1,1}}{p-p_1} + \frac{a_{1,2}}{(p-p_1)^2} + \dots + \frac{a_{1,m}}{(p-p_1)^m} \]
      \(f(p) = (p-p_1)^m S(p)\) tanımla ve türev formülünü uygula:
      \[ a_{1,m-r} = \frac{1}{r!}\left.\frac{\mathrm{d}^r}{\mathrm{d}p^r} f(p)\right|_{p=p_1} \qquad (r = 0, 1, \dots, m-1) \]</li>
    <li><strong>Ters Laplace ve faktöriyel kontrolü:</strong> KB’ye göre sağ yanlı terimlerde:
      \[ \frac{1}{(p - p_1)^k} \;\stackrel{\mathcal{L}^{-1}}{\longleftrightarrow}\; \frac{t^{k-1}}{(k-1)!}\,e^{p_1 t}\,\varepsilon(t) \qquad \big(k=1 \to 1,\;\; k=2 \to t,\;\; k=3 \to \tfrac{1}{2}t^2\big) \]</li>
  </ol>
</div>

<!-- AUFGABE 2.5 -->
<div class="aufgabe-card" id="a2-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.5 — Üç Basit Gerçel Kutuplu PBZ ve Ters Laplace Dönüşümü</div>
    <span class="page-ref">Aufgaben: PDF s. 12 (S. 6) • Lösung: PDF s. 50 (S. 44)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Skript (2.30)ff.’teki <span class="de-term" data-tr="Basit kesirlere ayırma">Partialbruchzerlegung</span> yardımıyla aşağıdaki fonksiyonun ters Laplace dönüşümü \(s(t)\)’yi hesaplayınız:
    \[ S(p) = \frac{2 - 2p}{(p + 1)(p + 2)(p + 5)}, \qquad \operatorname{Re}\{p\} > -1 \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 3</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Derece Kontrolü ve PBZ Şablonu">
      <p>Pay derecesi \(1\), payda derecesi \(3\)’tür (\(1 < 3\)); yani kesir zaten <strong>basit rasyoneldir</strong> (polinom bölmesi gerekmez). Paydadaki üç kutup (\(p_1=-1,\; p_2=-2,\; p_3=-5\)) birbirinden farklı ve tek katlıdır:</p>
      \[ S(p) = \frac{2 - 2p}{(p + 1)(p + 2)(p + 5)} = \frac{A_1}{p + 1} + \frac{A_2}{p + 2} + \frac{A_3}{p + 5} \]
      <div class="why-note"><strong>Neden her kutup için yalnızca 1. dereceden payda yazdık?</strong> Her çarpanın üssü \(1\) olduğu için (basit kutup / <em>einfache Polstelle</em>) her biri yalnızca tek bir sabit katsayı \(A_k\) gerektirir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Kapatma Yöntemiyle (Zuhaltemethode) A₁, A₂, A₃ Hesabı">
      <p>Her bir \(A_k\) için kendi çarpanını paydadan kapatıp \(p = p_k\) değerini kalan ifadede yerine yazıyoruz:</p>
      \[ \begin{aligned} A_1 &= \left.\frac{2 - 2p}{(p + 2)(p + 5)}\right|_{p=-1} = \frac{2 - 2(-1)}{(-1 + 2)(-1 + 5)} = \frac{2 + 2}{(1)(4)} = \frac{4}{4} = +1 \\ A_2 &= \left.\frac{2 - 2p}{(p + 1)(p + 5)}\right|_{p=-2} = \frac{2 - 2(-2)}{(-2 + 1)(-2 + 5)} = \frac{2 + 4}{(-1)(3)} = \frac{6}{-3} = -2 \\ A_3 &= \left.\frac{2 - 2p}{(p + 1)(p + 2)}\right|_{p=-5} = \frac{2 - 2(-5)}{(-5 + 1)(-5 + 2)} = \frac{2 + 10}{(-4)(-3)} = \frac{12}{12} = +1 \end{aligned} \]
      \[ \Longrightarrow \boxed{S(p) = \frac{1}{p + 1} - \frac{2}{p + 2} + \frac{1}{p + 5}} \]
      <div class="why-note"><strong>Neden eksi işaretlere ekstra dikkat ettik?</strong> Payda \(2 - 2p\) olduğu için negatif \(p\) koyduğumuzda \(-2(-1) = +2\), \(-2(-2) = +4\), \(-2(-5) = +10\) olur. Ayrıca \(A_3\)’te payda \((-4)(-3) = +12\) (iki eksinin çarpımı artı!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — KB’ye Göre Ters Laplace Dönüşümü">
      <p>Verilen KB \(\operatorname{Re}\{p\} > -1\), her üç kutbun da (\(-1, -2, -5\)) <strong>sağında</strong> kalmaktadır. Dolayısıyla her üç terim de <strong>sağ yanlı (nedensel)</strong> olarak ters dönüşür (\(\frac{1}{p+a} \leftrightarrow e^{-at}\varepsilon(t)\)):</p>
      \[ \boxed{s(t) = \varepsilon(t)\left[e^{-t} - 2e^{-2t} + e^{-5t}\right]} \]
      <div class="why-note"><strong>Tek satırda doğrulama:</strong> Parantez dışına ortak \(\varepsilon(t)\) alabiliriz çünkü tüm kutuplar aynı taraftadır (KB’nin solunda).</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Başlangıç Değeri Kontrolü (Anfangswertsatz &amp; p=0 Testi)</div>
    <p><strong>1) \(p=0\) kontrolü:</strong> Orijinal \(S(0) = \frac{2}{1\cdot 2\cdot 5} = \frac{1}{5} = 0{,}2\). PBZ’miz: \(\frac{1}{1} - \frac{2}{2} + \frac{1}{5} = 1 - 1 + 0{,}2 = 0{,}2\) ✓. • <strong>2) Başlangıç değeri (\(t=0^+\)):</strong> \(s(0^+) = \lim_{p\to\infty} pS(p) = \lim_{p\to\infty}\frac{-2p^2}{p^3} = 0\). Zaman ifademiz: \(e^0 - 2e^0 + e^0 = 1 - 2 + 1 = 0\) ✓!</p>
  </div>
</div>

<!-- AUFGABE 2.6 -->
<div class="aufgabe-card" id="a2-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.6 — 3. Dereceden Çoklu Kutup (Polstelle des Grades 3) PBZ ve Ters Laplace</div>
    <span class="page-ref">Aufgaben: PDF s. 12 (S. 6) • Lösung: PDF s. 50 (S. 44)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Skript (2.46) (3. dereceden kutup noktası için PBZ) yardımıyla aşağıdaki fonksiyonun ters Laplace dönüşümü \(s(t)\)’yi bulunuz:
    \[ S(p) = \frac{2p - 1}{(p + 1)^3(p + 4)}, \qquad \operatorname{Re}\{p\} > -1 \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 4</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — PBZ Şablonu ve Basit Kutup Katsayısı b">
      <p>Pay derecesi \(1 <\) payda derecesi \(4\). \(p_1 = -1\) kutbu <strong>3-katlı</strong> (\(m=3\)), \(p_2 = -4\) kutbu <strong>basit</strong> (\(m=1\)) olduğu için PBZ açılımında \((p+1)\)’in \(1, 2, 3\). kuvvetlerinin tamamı yer alır:</p>
      \[ S(p) = \frac{a_{1,1}}{p + 1} + \frac{a_{1,2}}{(p + 1)^2} + \frac{a_{1,3}}{(p + 1)^3} + \frac{b}{p + 4} \]
      <p>Önce basit kutup \(p_2 = -4\) için kapatma yöntemiyle \(b\)’yi hemen bulalım:</p>
      \[ b = \left.(p + 4)S(p)\right|_{p=-4} = \left.\frac{2p - 1}{(p + 1)^3}\right|_{p=-4} = \frac{2(-4) - 1}{(-4 + 1)^3} = \frac{-8 - 1}{(-3)^3} = \frac{-9}{-27} = \boxed{+\frac{1}{3}} \]
      <div class="why-note"><strong>Dikkat:</strong> \((-3)^3 = (-3)\cdot(-3)\cdot(-3) = -27\) (negatif sayının tek kuvveti negatiftir!), dolayısıyla \(\frac{-9}{-27} = +\frac{1}{3}\) çıkar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — 3-Katlı Kutup İçin Yardımcı Fonksiyon f(p) ve a₁,₃ (r = 0)">
      <p>Skript (2.46) uyarınca \((p + 1)^3\) çarpanını sadeleştirerek yardımcı fonksiyon \(f(p)\)’yi tanımlarız:</p>
      \[ f(p) = (p + 1)^3 S(p) = \frac{2p - 1}{p + 4} \]
      <p>En yüksek üssün katsayısı \(a_{1,3}\) (\(r=0\), türev almadan doğrudan \(p=-1\) koyarak):</p>
      \[ a_{1,3} = \frac{1}{0!} f(-1) = \frac{2(-1) - 1}{-1 + 4} = \frac{-3}{3} = \boxed{-1} \]
      <div class="why-note"><strong>Neden \(f(p)\)’yi tanımladık?</strong> \(S(p)\)’yi \((p+1)^3\) ile çarpınca \(f(p) = a_{1,3} + a_{1,2}(p+1) + a_{1,1}(p+1)^2 + b\frac{(p+1)^3}{p+4}\) olur. Yani \(a_{1,3}, a_{1,2}, a_{1,1}\) tam olarak \(f(p)\)’nin \(p=-1\) etrafındaki <strong>Taylor serisi katsayılarıdır</strong>!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — 1. Türev ile a₁,₂ (r = 1) ve 2. Türev ile a₁,₁ (r = 2)">
      <p><strong>1. Türev — Bölüm Kuralı (<em>Quotientenregel</em>: \(\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}\)):</strong> \(u = 2p-1 \implies u' = 2\) ve \(v = p+4 \implies v' = 1\):</p>
      \[ f'(p) = \frac{2\cdot(p + 4) - (2p - 1)\cdot 1}{(p + 4)^2} = \frac{2p + 8 - 2p + 1}{(p + 4)^2} = \frac{9}{(p + 4)^2} = 9(p + 4)^{-2} \]
      <p>\(p = -1\) yerine koyarak \(a_{1,2}\)’yi buluruz (\(r=1 \implies \frac{1}{1!}=1\)):</p>
      \[ a_{1,2} = \frac{1}{1!} f'(-1) = \frac{9}{(-1 + 4)^2} = \frac{9}{3^2} = \frac{9}{9} = \boxed{+1} \]
      <p><strong>2. Türev — Kuvvet/Zincir Kuralı (<em>Potenzregel</em>: \((x^n)' = n x^{n-1}\)):</strong></p>
      \[ f''(p) = \frac{\mathrm{d}}{\mathrm{d}p}\Big[9(p + 4)^{-2}\Big] = 9\cdot(-2)(p + 4)^{-3}\cdot 1 = -\frac{18}{(p + 4)^3} \]
      <p>\(p = -1\) koyarken <strong>\(\frac{1}{2!} = \frac{1}{2}\)</strong> çarpanını KESİNLİKLE unutmuyoruz:</p>
      \[ a_{1,1} = \frac{1}{2!} f''(-1) = \frac{1}{2}\cdot\frac{-18}{(-1 + 4)^3} = \frac{-9}{27} = \boxed{-\frac{1}{3}} \]
      \[ \Longrightarrow \boxed{S(p) = -\frac{1}{3}\cdot\frac{1}{p + 1} + \frac{1}{(p + 1)^2} - \frac{1}{(p + 1)^3} + \frac{1}{3}\cdot\frac{1}{p + 4}} \]
      <div class="why-note"><strong>Neden \(a_{1,1} = -b\) çıktı?</strong> Orijinal fonksiyonda \(\deg(N) - \deg(Z) = 4 - 1 = 3 \ge 2\) olduğundan \(\lim_{p\to\infty} p S(p) = 0\) olmak zorundadır; oysa PBZ’den \(\lim_{p\to\infty} p S(p) = a_{1,1} + b\) çıkar! Dolayısıyla \(a_{1,1} + b = 0 \implies a_{1,1} = -\frac{1}{3}\) anında kendini doğruladı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Ters Laplace Dönüşümü (KB: Re{p} &gt; −1 → Sağ Yanlı)">
      <p>Her iki kutup (\(-1\) ve \(-4\)) KB’nin solundadır \(\implies\) tüm terimler sağ yanlıdır. \(\frac{1}{(p+a)^k} \leftrightarrow \frac{t^{k-1}}{(k-1)!}e^{-at}\varepsilon(t)\) tablo kuralını tek tek uygularız:</p>
      <ul>
        <li>\(-\frac{1}{3}\cdot\frac{1}{p+1} \;\longleftrightarrow\; -\frac{1}{3}e^{-t}\varepsilon(t)\)</li>
        <li>\(+\frac{1}{(p+1)^2} \;\longleftrightarrow\; +\frac{t^1}{1!}e^{-t}\varepsilon(t) = +t\,e^{-t}\varepsilon(t)\)</li>
        <li>\(-\frac{1}{(p+1)^3} \;\longleftrightarrow\; -\frac{t^2}{2!}e^{-t}\varepsilon(t) = -\frac{1}{2}t^2 e^{-t}\varepsilon(t)\)</li>
        <li>\(+\frac{1}{3}\cdot\frac{1}{p+4} \;\longleftrightarrow\; +\frac{1}{3}e^{-4t}\varepsilon(t)\)</li>
      </ul>
      \[ \boxed{s(t) = \varepsilon(t)\left[-\frac{1}{3}e^{-t} + t\,e^{-t} - \frac{1}{2}t^2 e^{-t} + \frac{1}{3}e^{-4t}\right]} \]
      <div class="why-note"><strong>İki ayrı yerde \(2!\) var — sakın karıştırma!</strong> Birinci \(\frac{1}{2!}\), PBZ katsayısı \(a_{1,1} = \frac{1}{2!}f''(-1)\) hesabında gelir; ikinci \(\frac{1}{2!}\), ters dönüşümde \(\frac{1}{(p+1)^3} \leftrightarrow \frac{1}{2!}t^2 e^{-t}\varepsilon(t)\) adımında gelir!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Sayısal Sağlama (p = 0 ve t = 0⁺ Testi)</div>
    <p><strong>\(p=0\) kontrolü:</strong> Orijinal \(S(0) = \frac{-1}{1^3\cdot 4} = -\frac{1}{4}\). PBZ toplamı: \(-\frac{1}{3} + 1 - 1 + \frac{1}{12} = -\frac{4}{12} + \frac{1}{12} = -\frac{3}{12} = -\frac{1}{4}\) ✓! • <strong>\(t=0^+\) kontrolü:</strong> \(s(0^+) = -\frac{1}{3} + 0 - 0 + \frac{1}{3} = 0\) ✓.</p>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU 8 -->
<div class="practice-card" id="p2-8">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu 8 (Soru Tipi 8 — 3. Derece Çoklu Kutup PBZ)</div>
    <span class="badge purple">1'e 1 Sınav Pratiği</span>
  </div>
  <p>Aşağıdaki Laplace görüntüsünün 3. dereceden kutup PBZ formülü (2.46) yardımıyla ters Laplace dönüşümü \(s(t)\)’yi adım adım bulunuz ve \(p=0\) kontrolünü yapınız:</p>
  \[ S(p) = \frac{p - 4}{(p + 2)^3(p + 5)}, \qquad \operatorname{Re}\{p\} > -2 \]

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> Şablon: \(S(p) = \frac{a_{1,1}}{p+2} + \frac{a_{1,2}}{(p+2)^2} + \frac{a_{1,3}}{(p+2)^3} + \frac{b}{p+5}\). Önce basit kutup \(p=-5\) için kapatma ile \(b\)’yi bul.</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> \(f(p) = \frac{p-4}{p+5}\) tanımla; bölüm kuralıyla \(f'(p) = \frac{1(p+5)-(p-4)}{(p+5)^2} = \frac{9}{(p+5)^2}\) çıkar! Sonra \(a_{1,1} = \frac{1}{2!}f''(-2)\) uygula.</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: \(b = +\frac{1}{3}\), \(a_{1,3} = -2\), \(a_{1,2} = +1\), \(a_{1,1} = -\frac{1}{3}\). (\(a_{1,1}+b = 0\) tutuyor!)</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <ol>
        <li><strong>Basit kutup \(p=-5\):</strong> \(b = \left.\frac{p-4}{(p+2)^3}\right|_{p=-5} = \frac{-9}{(-3)^3} = \frac{-9}{-27} = +\frac{1}{3}\).</li>
        <li><strong>\(f(p) = \frac{p-4}{p+5}\):</strong> \(a_{1,3} = f(-2) = \frac{-2-4}{-2+5} = \frac{-6}{3} = -2\).</li>
        <li><strong>1. türev:</strong> \(f'(p) = \frac{1\cdot(p+5) - (p-4)\cdot 1}{(p+5)^2} = \frac{9}{(p+5)^2} \implies a_{1,2} = f'(-2) = \frac{9}{3^2} = +1\).</li>
        <li><strong>2. türev:</strong> \(f''(p) = -\frac{18}{(p+5)^3} \implies a_{1,1} = \frac{1}{2!}f''(-2) = \frac{1}{2}\cdot\frac{-18}{27} = -\frac{1}{3}\).</li>
        <li><strong>PBZ ve Ters LT (\(\operatorname{Re}\{p\}>-2 \implies\) sağ yanlı):</strong>
          \[ S(p) = -\frac{1}{3}\cdot\frac{1}{p+2} + \frac{1}{(p+2)^2} - \frac{2}{(p+2)^3} + \frac{1}{3}\cdot\frac{1}{p+5} \]
          \(-2\cdot\frac{t^2}{2!} = -t^2\) olduğundan:
          \[ \boxed{s(t) = \varepsilon(t)\left[-\frac{1}{3}e^{-2t} + t\,e^{-2t} - t^2 e^{-2t} + \frac{1}{3}e^{-5t}\right]} \]</li>
        <li><strong>\(p=0\) sağlaması:</strong> Orijinal \(S(0) = \frac{-4}{8\cdot 5} = -\frac{1}{10}\). PBZ: \(-\frac{1}{6} + \frac{1}{4} - \frac{2}{8} + \frac{1}{15} = -\frac{1}{6} + \frac{1}{15} = \frac{-5+2}{30} = -\frac{1}{10}\) ✓!</li>
      </ol>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 9: ANAHTARLI RL YÜKSEK GEÇİREN + RLC BUTTERWORTH (AUFGABE 2.7 & 2.8)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi 9 — Çözüm Tarifi (Rezept): Anahtarlanmış Devre Yanıtı &amp; RLC Butterworth Tasarımı (Aufgabe 2.7, 2.8)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Bir sinyalin \(t=0\) anında bir \(R/L\) veya \(R/C\) devresine anahtarlanması (<em>zum Zeitpunkt \(t=0\) geschaltet</em>) ya da bir \(RLC\) devresinin kararlılık ispatı ve <span class="de-term" data-tr="Butterworth alçak geçiren filtresi: Geçirme bandında maksimum düzlük (dalgalanmasız) sağlayan ve kutupları sol yarı çember üzerinde eşit açıyla dizilen filtre">Butterworth-Tiefpassfilter</span> tasarımı isteniyorsa bu ST 9’dur.</p>
  <ol>
    <li><strong>Laplace empedansları:</strong> \(Z_R = R\), \(Z_L = pL\), \(Z_C = \frac{1}{pC}\) ile gerilim bölücüden \(H(p) = \frac{U_2(p)}{U_1(p)}\) yaz.</li>
    <li><strong>Anahtarlama = \(\varepsilon(t)\) çarpımı:</strong> \(t=0\)’da açılan kaynak \(u_1(t) = A\sin(\omega_0 t)\cdot\varepsilon(t)\)’dir \(\implies U_1(p)\) tablodan okunur.</li>
    <li><strong>Çıkış:</strong> \(U_2(p) = U_1(p)\cdot H(p)\) yaz, PBZ ile geçici rejim (<em>Einschwingvorgang</em>, \(e^{-t/T}\)) + kalıcı rejim (<em>eingeschwungener Zustand</em>, \(\cos/\sin\)) parçalarına ayır!</li>
    <li><strong>2. mertebe Butterworth kıyaslaması:</strong> Standart Butterworth paydası <strong>\(p^2 + \sqrt{2}\omega_{\text{g}}p + \omega_{\text{g}}^2\)</strong> (kutuplar \(-\frac{\omega_{\text{g}}}{\sqrt{2}}(1\pm j)\), yarıçap \(\omega_{\text{g}}\) çemberi) ile devre paydası \(p^2 + \frac{R}{L}p + \frac{1}{LC}\)’yi katsayı katsayı eşitle!</li>
  </ol>
</div>

<!-- AUFGABE 2.7 -->
<div class="aufgabe-card" id="a2-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.7 — t = 0 Anında Sinüsle Anahtarlanan R/L-Hochpass (Geçici + Kalıcı Rejim)</div>
    <span class="page-ref">Aufgaben: PDF s. 12 (S. 6) • Lösung: PDF s. 50 (S. 44)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Sinüzoidal bir alternatif gerilim kaynağı \(u_1(t) = A\sin(2\pi f_0 t)\), \(t = 0\) anında zaman sabiti \(\frac{L}{R} = T\) olan bir \(R/L\)-yüksek geçiren filtreye (<span class="de-term" data-tr="Yüksek geçiren filtre: Düşük frekansları zayıflatıp yüksek frekansları geçiren devre">R/L-Hochpass</span>) bağlanmaktadır (anahtarlanmaktadır).
    <br /><strong>a)</strong> Sistemin Laplace transfer fonksiyonu \(H(p)\)’yi yazınız. &nbsp; <strong>b)</strong> \(t > 0\) için uyarım \(u_1(t)\)’nin Laplace dönüşümü \(U_1(p)\)’yi bulunuz. &nbsp; <strong>c)</strong> Çıkış geriliminin Laplace dönüşümü \(U_2(p)\)’yi belirleyiniz. &nbsp; <strong>d)</strong> Çıkış gerilimi \(u_2(t)\)’yi zaman alanında hesaplayınız.
  </div>

  <!-- SVG: AUFGABE 2.7 RL HIGHPASS + TRANSIENT RESPONSE -->
  <div class="diagram-box">
    <svg viewBox="0 0 780 205" width="760" height="200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="u2-arr27" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)"/>
        </marker>
      </defs>
      <!-- Left: Circuit -->
      <rect x="8" y="8" width="356" height="189" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="186" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Anahtarlanmış R/L-Hochpass (T = L/R)</text>
      <!-- Source -->
      <circle cx="56" cy="112" r="18" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <path d="M47,112 Q51.5,103 56,112 T65,112" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <line x1="56" y1="58" x2="56" y2="94" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="56" y1="130" x2="56" y2="168" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Switch at t=0 -->
      <line x1="56" y1="58" x2="94" y2="58" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="94" cy="58" r="3" fill="var(--accent-amber)"/>
      <line x1="94" y1="58" x2="124" y2="44" stroke="var(--accent-amber)" stroke-width="2"/>
      <text x="110" y="39" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-amber)">t = 0</text>
      <circle cx="128" cy="58" r="3" fill="var(--accent-amber)"/>
      <line x1="128" y1="58" x2="152" y2="58" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Resistor R -->
      <rect x="152" y="48" width="56" height="20" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="180" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="208" y1="58" x2="310" y2="58" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Inductor L (IEC filled rectangle) -->
      <line x1="258" y1="58" x2="258" y2="82" stroke="var(--text)" stroke-width="1.8"/>
      <rect x="249" y="82" width="18" height="54" fill="var(--rwth-blue)" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <line x1="258" y1="136" x2="258" y2="168" stroke="var(--text)" stroke-width="1.8"/>
      <text x="236" y="114" text-anchor="end" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">pL</text>
      <!-- Bottom wire + output terminals -->
      <line x1="56" y1="168" x2="310" y2="168" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="310" cy="58" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="310" cy="168" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Voltage arrows -->
      <line x1="88" y1="74" x2="88" y2="154" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#u2-arr27)"/>
      <text x="95" y="120" font-size="11" font-weight="700" fill="var(--rwth-blue)">u₁(t)</text>
      <line x1="310" y1="74" x2="310" y2="154" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#u2-arr27)"/>
      <text x="320" y="118" font-size="11" font-weight="700" fill="var(--accent-cyan)">u₂(t)</text>

      <!-- Right: Transient + Steady-State Sketch -->
      <rect x="378" y="8" width="394" height="189" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="575" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Çıkış u₂(t) = Kalıcı Sinüs + Sönen Geçici Terim (a₃ e^(−t/T))</text>
      <line x1="400" y1="115" x2="758" y2="115" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="430" y1="42" x2="430" y2="185" stroke="var(--text-muted)" stroke-width="1.2"/>
      <text x="754" y="130" font-size="10.5" fill="var(--text-muted)">t</text>
      <text x="436" y="51" font-size="10.5" fill="var(--text-muted)">u₂(t)</text>
      <!-- Transient decay a3 e^(-t/T) (negative starting from -a1) -->
      <path d="M430,152 Q475,127 540,118 T745,115" fill="none" stroke="var(--accent-amber)" stroke-width="1.7" stroke-dasharray="5,3"/>
      <text x="470" y="166" font-size="9.5" font-weight="700" fill="var(--accent-amber)">Geçici: −a₁ e^(−t/T)</text>
      <!-- Steady-state sinusoid (starts at +a1 at t=0) -->
      <path d="M430,78 C450,58 470,58 492,115 C514,172 536,172 558,115 C580,58 602,58 624,115 C646,172 668,172 690,115 C712,58 730,58 748,115" fill="none" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="3,3"/>
      <text x="642" y="52" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">Kalıcı sinüs</text>
      <!-- Sum u2(t) starting at 0! -->
      <path d="M430,115 C450,74 470,68 492,120 C514,175 536,173 558,116 C580,58 602,58 624,115 C646,172 668,172 690,115 C712,58 730,58 748,115" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <circle cx="430" cy="115" r="3.8" fill="var(--accent-green)"/>
      <text x="415" y="108" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--accent-green)">u₂(0⁺)=0</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.7: \(t=0^+\) anında kalıcı kosinüs bileşeni (\(+a_1\)) ile geçici üstel terim (\(-a_1 e^{-t/T}\)) birbirini tam sıfırlar: \(u_2(0^+) = 0\)!</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 4</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): R/L-Hochpass Laplace Transfer Fonksiyonu H(p)">
      <p>Laplace alanında direnç empedansı \(Z_R = R\), bobin empedansı \(Z_L = pL\)’dir. Çıkış bobin uçlarından alındığından gerilim bölücü (<span class="de-term" data-tr="Gerilim bölücü kuralı">Spannungsteiler</span>) uygularız ve pay ile paydayı \(R\)’ye böleriz (\(T = \frac{L}{R}\)):</p>
      \[ H(p) = \frac{U_2(p)}{U_1(p)} = \frac{pL}{R + pL} = \frac{p\frac{L}{R}}{1 + p\frac{L}{R}} = \boxed{\frac{pT}{1 + pT}} = \frac{p}{p + \frac{1}{T}}, \qquad \text{KB: }\operatorname{Re}\{p\} > -\frac{1}{T} \]
      <div class="why-note"><strong>Aufgabe 1.1 bağlantısı:</strong> Bölüm 1’de bulduğumuz \(H(f) = \frac{j2\pi f T}{1 + j2\pi f T}\) ifadesinde \(j2\pi f \to p\) koyduğumuzda doğrudan \(H(p) = \frac{pT}{1+pT}\) elde edilir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık b) &amp; c): U₁(p) ve Çıkış Görüntüsü U₂(p)">
      <p><strong>Şık b):</strong> Kaynak \(t = 0\) anında anahtarlandığı için sisteme giren sinyal \(u_1(t) = A\sin(\omega_0 t)\cdot\varepsilon(t)\)’dir (burada \(\omega_0 = 2\pi f_0\)). Aufgabe 2.1a sonucunu \(\omega_0\) açısal frekansına ve \(A\) genliğine ölçekleriz:</p>
      \[ u_1(t) = A\sin(\omega_0 t)\cdot\varepsilon(t) \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; \boxed{U_1(p) = \frac{A\omega_0}{p^2 + \omega_0^2}}, \qquad \operatorname{Re}\{p\} > 0 \]
      <p><strong>Şık c):</strong> LTI sistemde zaman alanındaki konvolüsyon Laplace alanında çarpıma dönüşür (\(U_2(p) = U_1(p)\cdot H(p)\)). Paydadaki \(1 + pT = T\left(p + \frac{1}{T}\right)\) çarpanından \(T\)’yi sadeleştirelim:</p>
      \[ U_2(p) = \frac{A\omega_0}{p^2 + \omega_0^2}\cdot\frac{p\cancel{T}}{\cancel{T}\left(p + \frac{1}{T}\right)} = \boxed{\frac{A\omega_0 p}{(p^2 + \omega_0^2)\left(p + \frac{1}{T}\right)}}, \qquad \text{KB: }\operatorname{Re}\{p\} > 0 \]
      <div class="why-note"><strong>KB neden \(\operatorname{Re}\{p\} > 0\)?</strong> \(U_1(p)\)’nin KB’si \(\operatorname{Re}\{p\}>0\), \(H(p)\)’nin KB’si \(\operatorname{Re}\{p\}>-\frac{1}{T}\) (\(T>0\)). Kesişimleri daha dar olan \(\operatorname{Re}\{p\} > 0\) olur.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık d) İlk Bölüm: U₂(p) İçin Adım Adım Tam PBZ">
      <p>Paydada ikinci dereceden \((p^2 + \omega_0^2)\) ve basit \(\left(p + \frac{1}{T}\right)\) çarpanları olduğundan PBZ şablonu:</p>
      \[ U_2(p) = a_1\frac{p}{p^2 + \omega_0^2} + a_2\frac{1}{p^2 + \omega_0^2} + a_3\frac{1}{p + \frac{1}{T}} \]
      <p><strong>1) Kapatma yöntemiyle \(a_3\) (\(p = -\frac{1}{T}\) koyarak):</strong></p>
      \[ a_3 = \left.\frac{A\omega_0 p}{p^2 + \omega_0^2}\right|_{p = -\frac{1}{T}} = \frac{-\frac{A\omega_0}{T}}{\frac{1}{T^2} + \omega_0^2} = \frac{-\frac{A\omega_0}{T}\cdot T^2}{\left(\frac{1}{T^2} + \omega_0^2\right)T^2} = \boxed{-\frac{A\omega_0 T}{1 + \omega_0^2 T^2}} \]
      <p><strong>2) Katsayı karşılaştırmasıyla \(a_1\) ve \(a_2\):</strong> Eşitliğin iki yanını \((p^2 + \omega_0^2)\left(p + \frac{1}{T}\right)\) ile çarpalım:</p>
      \[ \begin{aligned} A\omega_0 p &= (a_1 p + a_2)\left(p + \frac{1}{T}\right) + a_3(p^2 + \omega_0^2) \\ &= a_1 p^2 + \frac{a_1}{T}p + a_2 p + \frac{a_2}{T} + a_3 p^2 + a_3\omega_0^2 \\ &= (a_1 + a_3)p^2 + \left(\frac{a_1}{T} + a_2\right)p + \left(\frac{a_2}{T} + a_3\omega_0^2\right) \end{aligned} \]
      <ul>
        <li>\(p^2\) katsayısı: \(a_1 + a_3 = 0 \implies \boxed{a_1 = -a_3 = \frac{A\omega_0 T}{1 + \omega_0^2 T^2}}\).</li>
        <li>\(p^0\) katsayısı: \(\frac{a_2}{T} + a_3\omega_0^2 = 0 \implies a_2 = -a_3\omega_0^2 T = \boxed{a_1\cdot\omega_0^2 T} = \frac{A\omega_0^3 T^2}{1 + \omega_0^2 T^2}\).</li>
        <li><strong>Sağlama (\(p^1\) katsayısı):</strong> \(\frac{a_1}{T} + a_2 = a_1\left(\frac{1}{T} + \omega_0^2 T\right) = \frac{A\omega_0 T}{1+\omega_0^2 T^2}\cdot\frac{1+\omega_0^2 T^2}{T} = A\omega_0\) ✓!</li>
      </ul>
      <div class="why-note"><strong>Neden payı ve paydayı \(T^2\) ile genişlettik?</strong> Kesir içinde kesir (\(\frac{1}{T^2}\)) bırakmamak için \(T^2\) ile genişlettik; böylece hem boyutsuz olan \(\omega_0 T\) çarpımı ortaya çıktı hem de ifade tertemiz oldu!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık d) Sonuç: Zaman Alanı Çıkış Gerilimi u₂(t)">
      <p>KB \(\operatorname{Re}\{p\} > 0\) tüm kutupların (\(\pm j\omega_0\) ve \(-\frac{1}{T}\)) sağında olduğundan sinyal <strong>sağ yanlıdır</strong>. Her terimi ters dönüştürürüz (ikinci terimde \(\frac{1}{p^2+\omega_0^2} = \frac{1}{\omega_0}\cdot\frac{\omega_0}{p^2+\omega_0^2} \leftrightarrow \frac{1}{\omega_0}\sin(\omega_0 t)\varepsilon(t)\) olduğuna dikkat!):</p>
      \[ \boxed{u_2(t) = \left[a_1\cos(\omega_0 t) + \frac{a_2}{\omega_0}\sin(\omega_0 t) + a_3 e^{-\frac{t}{T}}\right]\varepsilon(t)} \]
      <p>Açık hâliyle (\(a_1 = \frac{A\omega_0 T}{1+\omega_0^2 T^2}\), \(\frac{a_2}{\omega_0} = a_1\omega_0 T\), \(a_3 = -a_1\)):</p>
      \[ u_2(t) = \frac{A\omega_0 T}{1 + \omega_0^2 T^2}\Big[\underbrace{\cos(\omega_0 t) + \omega_0 T\sin(\omega_0 t)}_{\text{Kalıcı rejim (eingeschwungen)}} \underbrace{-\; e^{-\frac{t}{T}}}_{\text{Geçici rejim (Einschwingvorgang)}}\Big]\varepsilon(t) \]
      <div class="why-note"><strong>Fiziksel yorum:</strong> Zaman geçtikçe (\(t \gg T\)) \(e^{-t/T} \to 0\) söner ve geriye yalnızca genliği \(A|H(f_0)| = \frac{A\omega_0 T}{\sqrt{1+\omega_0^2 T^2}}\), fazı \(+\arctan\!\left(\frac{1}{\omega_0 T}\right)\) kaymış kalıcı sinüs kalır — tam olarak Aufgabe 1.1 &amp; 1.2 sonucu!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Fiziksel &amp; Birim Kontrolü (Plausibilitätsprüfung)</div>
    <p><strong>1) \(t = 0^+\) anı:</strong> \(u_2(0^+) = a_1\cos(0) + 0 + (-a_1)e^0 = a_1 - a_1 = 0\,\text{V}\). Doğru, çünkü \(u_1(0)=A\sin(0)=0\,\text{V}\) ve bobin akımı sıfırdan başladığından dirençte düşüm yoktur: \(u_2(0^+) = u_1(0^+) = 0\,\text{V}\) ✓. • <strong>2) Birim kontrolü:</strong> \(T = L/R\) birimi \(\text{s}\), \(\omega_0\) birimi \(\text{s}^{-1}\) \(\implies \omega_0 T\) boyutsuz! Dolayısıyla \(a_1\)’in birimi \(A\) ile aynı (\(\text{V}\)), \(\frac{a_2}{\omega_0} = a_1\omega_0 T\) de \(\text{V}\) ✓!</p>
  </div>
</div>

<!-- AUFGABE 2.8 -->
<div class="aufgabe-card" id="a2-8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.8 — Pasif RLC-Schwingkreis Kararlılık İspatı ve 2. Mertebe Butterworth-Tiefpass Tasarımı</div>
    <span class="page-ref">Aufgaben: PDF s. 13 (S. 7) • Lösung: PDF s. 50–51 (S. 44–45)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Ders notlarındaki Şekil 2.5’teki \(RLC\)-titreşim devresi (seri \(R\)–\(L\)–\(C\), çıkış kondansatör \(C\) üzerinden alınır) ve Şekil 2.6’daki PN-diyagramı göz önüne alınmaktadır.
    <br /><strong>a)</strong> Sistemin tüm pozitif \(R, L, C > 0\) değerleri için <em>her zaman kararlı</em> olduğunu gösteriniz.
    <br /><strong>b)</strong> Kesim frekansı \(f_{\text{g}}\) olan bir <span class="de-term" data-tr="Butterworth alçak geçiren filtresi: Geçirme bandında maksimum düzlükte |H(f)| = 1/√(1+(f/fg)^(2n)) karakteristiğine sahip filtre">Butterworth-Tiefpassfilter</span> elde edilmesi için \(R, L\) ve \(C\) arasındaki bağıntıları veriniz.
  </div>

  <!-- SVG: AUFGABE 2.8 SERIES RLC + BUTTERWORTH POLE CIRCLE -->
  <div class="diagram-box">
    <svg viewBox="0 0 780 210" width="760" height="205" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: Series RLC -->
      <rect x="8" y="8" width="356" height="194" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="186" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Seri RLC Alçak Geçiren Devre (Skript Abb. 2.5)</text>
      <!-- Terminals left -->
      <circle cx="48" cy="64" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="48" cy="172" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="48" y1="78" x2="48" y2="156" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#u2-arr27)"/>
      <text x="38" y="122" text-anchor="end" font-size="11" font-weight="700" fill="var(--rwth-blue)">u₁(t)</text>
      <!-- R -->
      <line x1="52" y1="64" x2="86" y2="64" stroke="var(--text)" stroke-width="1.8"/>
      <rect x="86" y="54" width="52" height="20" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="112" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">R</text>
      <!-- L -->
      <line x1="138" y1="64" x2="168" y2="64" stroke="var(--text)" stroke-width="1.8"/>
      <rect x="168" y="55" width="52" height="18" fill="var(--rwth-blue)" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="194" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">pL</text>
      <line x1="220" y1="64" x2="314" y2="64" stroke="var(--text)" stroke-width="1.8"/>
      <!-- C vertical -->
      <line x1="264" y1="64" x2="264" y2="108" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="246" y1="108" x2="282" y2="108" stroke="var(--accent-cyan)" stroke-width="2.6"/>
      <line x1="246" y1="120" x2="282" y2="120" stroke="var(--accent-cyan)" stroke-width="2.6"/>
      <line x1="264" y1="120" x2="264" y2="172" stroke="var(--text)" stroke-width="1.8"/>
      <text x="240" y="118" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-cyan)">1/(pC)</text>
      <!-- Bottom wire + output -->
      <line x1="52" y1="172" x2="314" y2="172" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="314" cy="64" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="314" cy="172" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="314" y1="78" x2="314" y2="156" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#u2-arr27)"/>
      <text x="324" y="122" font-size="11" font-weight="700" fill="var(--accent-cyan)">u₂(t)</text>

      <!-- Right: Butterworth Pole Circle -->
      <rect x="378" y="8" width="394" height="194" rx="9" fill="var(--surface-alt)" stroke="var(--accent-green)" stroke-width="1.4"/>
      <text x="575" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">2. Mertebe Butterworth Kutup Çemberi (|p| = ω_g)</text>
      <!-- ROC hatch Re > -wg/sqrt(2) -->
      <rect x="539" y="36" width="218" height="156" fill="url(#u2-h-stab)"/>
      <!-- Axes (origin at 585, 114; radius wg = 65px => wg/sqrt(2) = 46px) -->
      <line x1="418" y1="114" x2="758" y2="114" stroke="var(--text-muted)" stroke-width="1.3"/>
      <line x1="585" y1="36" x2="585" y2="194" stroke="var(--accent-green)" stroke-width="1.7"/>
      <line x1="539" y1="36" x2="539" y2="192" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="752" y="129" font-size="10.5" fill="var(--text-muted)">Re</text>
      <text x="591" y="47" font-size="10.5" fill="var(--text-muted)">Im</text>
      <!-- Circle of radius 65 around (585, 114) -->
      <circle cx="585" cy="114" r="65" fill="none" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-dasharray="5,4"/>
      <!-- Radii to poles at (539, 68) and (539, 160) -->
      <line x1="585" y1="114" x2="539" y2="68" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="585" y1="114" x2="539" y2="160" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="3,2"/>
      <!-- Poles -->
      <path d="M534,63 L544,73 M544,63 L534,73 M534,155 L544,165 M544,155 L534,165" stroke="var(--rwth-blue)" stroke-width="2.5"/>
      <text x="528" y="64" text-anchor="end" font-size="10" font-weight="800" fill="var(--rwth-blue)">−ω_g/√2 + jω_g/√2</text>
      <text x="528" y="170" text-anchor="end" font-size="10" font-weight="800" fill="var(--rwth-blue)">−ω_g/√2 − jω_g/√2</text>
      <text x="556" y="104" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">45°</text>
      <text x="668" y="75" font-size="10" font-weight="800" fill="var(--accent-green)">KB: Re{p} &gt; −ω_g/√2</text>
      <text x="668" y="91" font-size="9.5" fill="var(--accent-green)">(Sanal eksen içeride!)</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.8: Butterworth 2. mertebe filtresinin kutupları sol yarı düzlemde \(|p| = \omega_{\text{g}}\) yarıçaplı çember üzerinde \(\pm 45^\circ\) açıyla yerleşir.</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 3</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): H(p)’nin Çıkarılışı ve Kutup Formülü">
      <p>Seri \(R\)–\(L\)–\(C\) devresinde kondansatör üzerindeki gerilim bölücüden \(H(p)\)’yi yazıp pay/paydayı \(pC\) ile çarpalım, sonra \(p^2\)’nin katsayısını \(1\) yapmak için \(LC\)’ye bölelim:</p>
      \[ H(p) = \frac{U_2(p)}{U_1(p)} = \frac{\frac{1}{pC}}{R + pL + \frac{1}{pC}} = \frac{1}{p^2 LC + pRC + 1} = \frac{\frac{1}{LC}}{p^2 + \frac{R}{L}p + \frac{1}{LC}} = \frac{\omega_0^2}{p^2 + \frac{1}{T}p + \omega_0^2} \]
      <p>Burada \(T = \frac{L}{R} > 0\) ve \(\omega_0^2 = \frac{1}{LC} > 0\) tanımlanmıştır. Paydanın köklerini \(pq\)-formülüyle (\(x^2 + px + q = 0 \implies x_{1,2} = -\frac{p}{2} \pm \sqrt{\frac{p^2}{4} - q}\)) bulalım:</p>
      \[ p_{\text{P1,2}} = -\underbrace{\frac{1}{2T}}_{a} \pm \underbrace{\sqrt{\frac{1}{4T^2} - \omega_0^2}}_{b} \]
      <div class="why-note"><strong>İşaret kontrolü:</strong> \(R > 0\) ve \(L > 0\) olduğundan \(a = \frac{1}{2T} = \frac{R}{2L} > 0\) (kesin pozitif!) ve \(\omega_0^2 = \frac{1}{LC} > 0\) (kesin pozitif!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık a) İspat: İki Durumda da Sanal Eksen KB’nin İçindedir!">
      <p>Fiziksel devre <strong>nedensel (sağ yanlı)</strong> olduğu için KB daima en sağdaki kutbun sağındadır. Kök içi işaretine göre iki olası durum vardır:</p>
      <ul>
        <li><strong>Durum I — Gerçel kutuplar (\(\frac{1}{4T^2} > \omega_0^2 \implies b > 0\) gerçel, aşırı sönümlü):</strong>
          Kutuplar \(p_{\text{P1,2}} = -a \pm b\), en sağdaki kutup \(-a + b\), dolayısıyla KB: \(\operatorname{Re}\{p\} > -a + b\).
          Kararlılık için \(-a + b \stackrel{!}{<} 0 \iff b < a\) gerekir. Kontrol edelim:
          \[ b = \sqrt{a^2 - \omega_0^2} < \sqrt{a^2} = a \quad (\text{çünkü } \omega_0^2 = \tfrac{1}{LC} > 0!) \implies -a + b < 0 \;\checkmark \]</li>
        <li><strong>Durum II — Kompleks eşlenik veya çift kutup (\(\frac{1}{4T^2} \le \omega_0^2 \implies b = j\beta\) sanal veya \(0\), salınımlı/kritik):</strong>
          Kutuplar \(p_{\text{P1,2}} = -a \pm j\beta\), ikisinin de gerçel kısmı \(-a\), dolayısıyla KB: \(\operatorname{Re}\{p\} > -a\).
          Kararlılık için \(-a \stackrel{!}{<} 0 \iff a = \frac{R}{2L} > 0\) gerekir; \(R, L > 0\) olduğundan bu da her zaman sağlanır \(\checkmark\)!</li>
      </ul>
      <p><strong>Sonuç:</strong> \(T = \frac{L}{R} > 0\) ve \(LC > 0\) sağlayan her pasif \(RLC\) devresinde \(\operatorname{Re}\{p\} = 0\) her zaman KB’nin içindedir \(\implies\) <strong>Pasif \(RLC\) sistemi daima BIBO-kararlıdır!</strong></p>
      <div class="why-note"><strong>Fiziksel sezgi:</strong> \(R > 0\) direnci devredeki enerjiyi sürekli ısı olarak tüketir; dışarıdan besleme kesildiğinde kendi kendine sonsuza büyüyen bir akım/gerilim oluşması enerjinin korunumuna aykırıdır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık b): 2. Mertebe Butterworth-Tiefpass Tasarım Bağıntıları">
      <p>2. mertebe Butterworth alçak geçiren filtresinin (<span class="de-term" data-tr="Genlik tepkisi: |H(f)| = 1/√(1 + (f/fg)⁴)">Butterworth-Tiefpass, \(n=2\)</span>) genlik karesi \(|H(f)|^2 = \frac{1}{1+(f/f_{\text{g}})^4}\)’tür. Devremizin \(p = j\omega\) noktasındaki genlik karesini açalım:</p>
      \[ |H(j\omega)|^2 = \left|\frac{\omega_0^2}{(\omega_0^2 - \omega^2) + j\frac{\omega}{T}}\right|^2 = \frac{\omega_0^4}{(\omega_0^2 - \omega^2)^2 + \frac{\omega^2}{T^2}} = \frac{\omega_0^4}{\omega^4 + \left(\frac{1}{T^2} - 2\omega_0^2\right)\omega^2 + \omega_0^4} \]
      <p>Bu ifadenin \(\frac{\omega_{\text{g}}^4}{\omega^4 + \omega_{\text{g}}^4}\) olabilmesi için \(\omega^2\) teriminin katsayısı sıfırlanmalı ve \(\omega_0 = \omega_{\text{g}} = 2\pi f_{\text{g}}\) olmalıdır — bu da doğrudan Skript (3.77) standart Butterworth paydası ile eşleşir:</p>
      \[ H(p) = \frac{\omega_0^2}{p^2 + \frac{1}{T}p + \omega_0^2} \;\stackrel{!}{=}\; \frac{\omega_{\text{g}}^2}{p^2 + \sqrt{2}\omega_{\text{g}}p + \omega_{\text{g}}^2} \]
      <p>Katsayıları eşitleyerek \(R, L, C\) arasındaki iki tasarım bağıntısını elde ederiz:</p>
      \[ \boxed{\omega_0^2 = \frac{1}{LC} = \omega_{\text{g}}^2 = (2\pi f_{\text{g}})^2} \qquad \text{ve} \qquad \boxed{\frac{1}{T} = \frac{R}{L} = \sqrt{2}\,\omega_{\text{g}} = 2\sqrt{2}\,\pi f_{\text{g}}} \]
      <p>*(Eşdeğer empedans ilişkisi: \(R = \sqrt{2}\omega_{\text{g}}L = \sqrt{\frac{2L}{C}}\).)* Kutup konumları ve KB:</p>
      \[ p_{\text{P1,2}} = -\frac{\sqrt{2}\omega_{\text{g}}}{2} \pm \sqrt{\frac{2\omega_{\text{g}}^2}{4} - \omega_{\text{g}}^2} = -\frac{\omega_{\text{g}}}{\sqrt{2}} \pm j\frac{\omega_{\text{g}}}{\sqrt{2}} = \boxed{-\frac{\omega_{\text{g}}}{\sqrt{2}}(1 \pm j)}, \qquad \boxed{\text{KB: }\operatorname{Re}\{p\} > -\frac{\omega_{\text{g}}}{\sqrt{2}}} \]
      <div class="why-note"><strong>Çember kontrolü:</strong> \(|p_{\text{P1,2}}| = \sqrt{\left(-\frac{\omega_{\text{g}}}{\sqrt{2}}\right)^2 + \left(\pm\frac{\omega_{\text{g}}}{\sqrt{2}}\right)^2} = \sqrt{\frac{\omega_{\text{g}}^2}{2} + \frac{\omega_{\text{g}}^2}{2}} = \omega_{\text{g}}\)! Yani her iki kutup orijin merkezli \(\omega_{\text{g}}\) yarıçaplı çemberin sol yarısında tam \(\pm 45^\circ\) konumundadır! (Not: PDF s. 51 son satırda baskı hatasıyla \(\omega_{\text{g}}\) yerine \(w_{\text{g}}\) yazılmıştır; doğrusu \(\omega_{\text{g}}\)’dir.)</div>
    </div>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU 9 -->
<div class="practice-card" id="p2-9">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu 9 (Soru Tipi 9 — Anahtarlanmış RC-TP &amp; Sayısal Butterworth RLC Tasarımı)</div>
    <span class="badge purple">1'e 1 Sınav Pratiği</span>
  </div>
  <p><strong>Bölüm A:</strong> \(u_1(t) = U_0\cos(\omega_0 t)\) gerilimi \(t = 0\) anında zaman sabiti \(T = RC\) olan bir \(RC\)-alçak geçiren filtreye (\(H(p) = \frac{1}{1+pT}\)) anahtarlanmaktadır. \(U_2(p)\)’yi ve PBZ ile \(u_2(t)\)’yi bulunuz, \(u_2(0^+)\) değerini fiziksel olarak doğrulayınız.</p>
  <p><strong>Bölüm B:</strong> Seri bir \(RLC\) devresinde \(C = 100\,\text{nF}\) sabittir. Kesim frekansı \(f_{\text{g}} = 1\,\text{kHz}\) olan 2. mertebe bir Butterworth-Tiefpass elde etmek için \(L\) (mH cinsinden) ve \(R\) (\(\Omega\) cinsinden) değerlerini hesaplayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> Bölüm A’da \(U_1(p) = \frac{U_0 p}{p^2+\omega_0^2}\) ve \(H(p) = \frac{1/T}{p+1/T}\) çarpımını yaz. Paydada Aufgabe 2.7c ile <em>birebir aynı</em> çarpan yapısı çıkacak!</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> Bölüm B’de \(\omega_{\text{g}} = 2\pi f_{\text{g}} \approx 6283{,}2\,\text{rad/s}\) hesapla; önce \(L = \frac{1}{\omega_{\text{g}}^2 C}\), ardından \(R = \sqrt{2}\omega_{\text{g}}L\) formülünü kullan.</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: Bölüm A’da \(a_3 = -\frac{U_0}{1+\omega_0^2 T^2}\) ve \(u_2(0^+) = 0\,\text{V}\) (kondansatör gerilimi sıçrayamaz!). Bölüm B’de \(L \approx 253{,}3\,\text{mH}\) ve \(R \approx 2{,}25\,\text{k}\Omega\) çıkar.</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A:</strong></p>
      \[ U_2(p) = U_1(p)H(p) = \frac{U_0 p}{p^2 + \omega_0^2}\cdot\frac{\frac{1}{T}}{p + \frac{1}{T}} = \frac{\frac{U_0}{T}\,p}{(p^2 + \omega_0^2)\left(p + \frac{1}{T}\right)}, \qquad \operatorname{Re}\{p\} > 0 \]
      <p>PBZ: \(U_2(p) = a_1\frac{p}{p^2+\omega_0^2} + a_2\frac{1}{p^2+\omega_0^2} + a_3\frac{1}{p+\frac{1}{T}}\):</p>
      <ul>
        <li>\(a_3 = \left.\frac{(U_0/T)p}{p^2+\omega_0^2}\right|_{p=-1/T} = \frac{-U_0/T^2}{1/T^2 + \omega_0^2} = -\frac{U_0}{1 + \omega_0^2 T^2}\).</li>
        <li>\(p^2\) katsayısı \(a_1 + a_3 = 0 \implies a_1 = +\frac{U_0}{1+\omega_0^2 T^2}\).</li>
        <li>\(p^0\) katsayısı \(\frac{a_2}{T} + a_3\omega_0^2 = 0 \implies a_2 = a_1\omega_0^2 T = \frac{U_0\omega_0^2 T}{1+\omega_0^2 T^2}\).</li>
      </ul>
      \[ \boxed{u_2(t) = \frac{U_0}{1 + \omega_0^2 T^2}\left[\cos(\omega_0 t) + \omega_0 T\sin(\omega_0 t) - e^{-\frac{t}{T}}\right]\varepsilon(t)} \]
      <p><em>Fiziksel kontrol:</em> \(u_2(0^+) = \frac{U_0}{1+\omega_0^2 T^2}[1 + 0 - 1] = 0\,\text{V}\). Yüksüz kondansatörün gerilimi \(t=0\)’da sıçrayamaz; sonuç tamamen tutarlı ✓!</p>

      <p><strong>Bölüm B:</strong> \(f_{\text{g}} = 10^3\,\text{Hz} \implies \omega_{\text{g}} = 2\pi\cdot 10^3\,\text{rad/s} \approx 6283{,}19\,\text{rad/s}\), \(C = 100\,\text{nF} = 10^{-7}\,\text{F}\):</p>
      \[ L = \frac{1}{\omega_{\text{g}}^2 C} = \frac{1}{(2\pi\cdot 10^3)^2\cdot 10^{-7}} = \frac{10}{4\pi^2}\,\text{H} \approx \boxed{0{,}2533\,\text{H} = 253{,}3\,\text{mH}} \]
      \[ R = \sqrt{2}\,\omega_{\text{g}} L = \frac{\sqrt{2}}{\omega_{\text{g}} C} = \frac{\sqrt{2}}{2\pi\cdot 10^{-4}}\,\Omega \approx \boxed{2250{,}8\,\Omega \approx 2{,}25\,\text{k}\Omega} \]
      <p><em>Kontrol:</em> \(f_{\text{g}} = \frac{1}{2\pi\sqrt{0{,}2533\cdot 10^{-7}}} = 1000\,\text{Hz}\) ✓ ve \(\frac{R}{L} = \frac{2250{,}8}{0{,}2533} = 8886\,\text{s}^{-1} = \sqrt{2}\cdot 6283\,\text{s}^{-1}\) ✓!</p>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 10: BLOK DİYAGRAM CEBİRİ — PARALEL, SERİ, + GERİ BESLEME (AUFGABE 2.9)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi 10 — Çözüm Tarifi (Rezept): Blok Diyagram Cebiri &amp; Geri Besleme İşaret Tuzağı (Aufgabe 2.9)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> \(H_1(p), H_2(p)\) kutuları, dallanma düğümleri ve toplama işaretçileri (<code>+</code> / <code>−</code>) içeren bir <span class="de-term" data-tr="Blok şeması: Alt sistemlerin birbirine nasıl bağlandığını gösteren akış diyagramı">Blockschaltbild</span> verilip toplam \(H(p)\) isteniyorsa bu ST 10’dur.</p>
  <ol>
    <li><strong>Girişe \(S(p)\), çıkışa \(G(p)\)</strong> ve toplama noktasının hemen sonrasına geçici bir \(E(p)\) ismi ver.</li>
    <li><strong>Üç temel bağlantı kuralı:</strong>
      <ul>
        <li><strong>Paralel (<em>Parallelschaltung</em>):</strong> \(H(p) = H_1(p) + H_2(p)\) (çıkarma varsa \(H_1 - H_2\)).</li>
        <li><strong>Seri / Kaskad (<em>Kettenschaltung</em>):</strong> \(H(p) = H_1(p)\cdot H_2(p)\).</li>
        <li><strong>Geri besleme (<em>Rückkopplung</em>):</strong> Toplayıcıdaki <strong>geri besleme işaretini iki kez kontrol et!</strong>
          \[ \text{Pozitif (Mitkopplung, }\mathbf{+}\text{): } H(p) = \frac{H_1(p)}{1 \mathbf{-} H_1(p)H_2(p)}, \qquad \text{Negatif (Gegenkopplung, }\mathbf{-}\text{): } H(p) = \frac{H_1(p)}{1 \mathbf{+} H_1(p)H_2(p)} \]</li>
      </ul>
    </li>
    <li><strong>Ezberlemek yerine 2 satırda türet:</strong> \(E(p) = S(p) \pm H_2(p)G(p)\) ve \(G(p) = H_1(p)E(p)\) yazıp \(G(p)\)’yi sola topla — işaret hatası riski sıfıra iner!</li>
  </ol>
</div>

<!-- AUFGABE 2.9 -->
<div class="aufgabe-card" id="a2-9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.9 — Paralel, Seri ve Pozitif Geri Beslemeli Blok Diyagramların Transfer Fonksiyonları (a–c)</div>
    <span class="page-ref">Aufgaben: PDF s. 13 (S. 7) • Lösung: PDF s. 51 (S. 45)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Aşağıdaki üç sistemin toplam transfer fonksiyonu \(H(p)\)’yi \(H_1(p)\) ve \(H_2(p)\) cinsinden belirleyiniz.
  </div>

  <!-- SVG: AUFGABE 2.9 BLOCK DIAGRAMS a, b, c -->
  <div class="diagram-box">
    <svg viewBox="0 0 790 190" width="770" height="185" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="u2-arr29" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="u2-arr29r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--accent-red)"/>
        </marker>
      </defs>
      <!-- a) Parallel -->
      <rect x="6" y="8" width="250" height="174" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="131" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) Parallelschaltung</text>
      <circle cx="24" cy="105" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="24" y="94" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">S(p)</text>
      <line x1="27" y1="105" x2="54" y2="105" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <circle cx="54" cy="105" r="2.8" fill="var(--rwth-blue)"/>
      <polyline points="54,105 54,70 84,70" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <polyline points="54,105 54,140 84,140" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <rect x="86" y="54" width="64" height="32" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="118" y="75" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">H₁(p)</text>
      <rect x="86" y="124" width="64" height="32" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="118" y="145" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">H₂(p)</text>
      <polyline points="150,70 184,70 184,88" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <polyline points="150,140 184,140 184,122" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <!-- Triangle summer matching PDF -->
      <polygon points="172,82 172,128 214,105" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="182" y="99" font-size="11" font-weight="800" fill="var(--rwth-blue)">+</text>
      <text x="182" y="119" font-size="11" font-weight="800" fill="var(--rwth-blue)">+</text>
      <line x1="214" y1="105" x2="238" y2="105" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <circle cx="241" cy="105" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="236" y="94" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">G(p)</text>

      <!-- b) Cascade -->
      <rect x="268" y="8" width="246" height="174" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="391" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">b) Kettenschaltung (Seri)</text>
      <circle cx="286" cy="105" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="288" y="92" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">S(p)</text>
      <line x1="289" y1="105" x2="314" y2="105" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <rect x="316" y="88" width="60" height="34" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="346" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">H₁(p)</text>
      <line x1="376" y1="105" x2="404" y2="105" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <text x="391" y="94" text-anchor="middle" font-size="9" fill="var(--accent-cyan)">Z(p)</text>
      <rect x="406" y="88" width="60" height="34" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="436" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">H₂(p)</text>
      <line x1="466" y1="105" x2="493" y2="105" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <circle cx="496" cy="105" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="492" y="92" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">G(p)</text>

      <!-- c) Positive Feedback -->
      <rect x="526" y="8" width="258" height="174" rx="9" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.5"/>
      <text x="655" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">c) Pozitif Geri Besleme (+ / + TUZAĞI!)</text>
      <circle cx="542" cy="70" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="546" y="59" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">S(p)</text>
      <line x1="545" y1="70" x2="574" y2="70" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <!-- Summer triangle with + and + -->
      <polygon points="576,56 576,102 618,79" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2"/>
      <text x="585" y="73" font-size="11.5" font-weight="900" fill="var(--accent-red)">+</text>
      <text x="585" y="94" font-size="11.5" font-weight="900" fill="var(--accent-red)">+</text>
      <line x1="618" y1="79" x2="648" y2="79" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <text x="633" y="69" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">E(p)</text>
      <rect x="650" y="62" width="60" height="34" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="680" y="83" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--rwth-blue)">H₁(p)</text>
      <line x1="710" y1="79" x2="762" y2="79" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <circle cx="765" cy="79" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <text x="760" y="68" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">G(p)</text>
      <!-- Feedback loop -->
      <circle cx="736" cy="79" r="2.8" fill="var(--accent-red)"/>
      <polyline points="736,79 736,144 712,144" fill="none" stroke="var(--accent-red)" stroke-width="1.8" marker-end="url(#u2-arr29r)"/>
      <rect x="650" y="127" width="60" height="34" rx="5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="1.8"/>
      <text x="680" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-red)">H₂(p)</text>
      <polyline points="650,144 558,144 558,88 574,88" fill="none" stroke="var(--accent-red)" stroke-width="1.8" marker-end="url(#u2-arr29r)"/>
    </svg>
    <div class="diagram-caption">Aufgabe 2.9: c) şıkkındaki üçgen toplayıcının her iki girişinde de <strong>+</strong> işareti olduğuna dikkat et (pozitif geri besleme / <em>Mitkopplung</em>)!</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 3</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Şık a) Paralel Bağlantı (Parallelschaltung)">
      <p>Giriş sinyali \(S(p)\) iki kola da aynen gider; üst kol çıkışı \(H_1(p)S(p)\), alt kol çıkışı \(H_2(p)S(p)\) olur ve toplayıcı bunları toplar:</p>
      \[ G(p) = H_1(p)S(p) + H_2(p)S(p) = \big[H_1(p) + H_2(p)\big]S(p) \implies \boxed{H(p) = \frac{G(p)}{S(p)} = H_1(p) + H_2(p)} \]
      <div class="why-note"><strong>Neden doğrudan toplandı?</strong> Laplace alanında LTI sistemlerin toplamı doğrusaldır; paralel bağlanan iki kolun dürtü yanıtları toplanır (\(h = h_1 + h_2 \leftrightarrow H_1 + H_2\)).</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Şık b) Seri / Kaskad Bağlantı (Kettenschaltung)">
      <p>İlk bloğun çıkışı \(Z(p) = H_1(p)S(p)\), doğrudan ikinci bloğun girişine verilir:</p>
      \[ G(p) = H_2(p)Z(p) = H_2(p)\cdot H_1(p)S(p) \implies \boxed{H(p) = \frac{G(p)}{S(p)} = H_1(p)\cdot H_2(p)} \]
      <div class="why-note"><strong>Önemli varsayım:</strong> Bloklar arası bağlantı <em>yük etkisiz</em> (<em>rückwirkungsfrei</em>) kabul edilir; yani \(H_2\) bağlandığında \(H_1\)’in transfer fonksiyonunu değiştirmez.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık c) Pozitif Geri Besleme (Mitkopplung: Paydada 1 − H₁H₂!)">
      <p>Toplayıcı çıkışı \(E(p)\) olsun. Toplayıcıdaki <strong>her iki işaretin de <code>+</code></strong> olduğuna dikkat ederek iki temel denklemi yazalım:</p>
      \[ (1)\quad E(p) = S(p) + H_2(p)G(p), \qquad\qquad (2)\quad G(p) = H_1(p)E(p) \]
      <p>(1)’i (2)’ye yerleştirip parantezi açalım:</p>
      \[ G(p) = H_1(p)\big[S(p) + H_2(p)G(p)\big] = H_1(p)S(p) + H_1(p)H_2(p)G(p) \]
      <p>\(G(p)\) terimlerini eşitliğin sol tarafında toplayıp \(G(p)\) ortak parantezine alalım:</p>
      \[ G(p) - H_1(p)H_2(p)G(p) = H_1(p)S(p) \implies G(p)\big[1 - H_1(p)H_2(p)\big] = H_1(p)S(p) \]
      <p>Son olarak iki tarafı \(S(p)\) ve \(\big[1 - H_1(p)H_2(p)\big]\) ile bölelim:</p>
      \[ \boxed{H(p) = \frac{G(p)}{S(p)} = \frac{H_1(p)}{1 - H_1(p)\cdot H_2(p)}} \]
      <div class="why-note"><strong>Neden paydada EKSİ çıktı?</strong> Toplayıcıda \(+H_2(p)G(p)\) terimi eşitliğin <em>sağ</em> tarafındaydı; \(G(p)\)’yi yalnız bırakmak için bu terimi <em>sol</em> tarafa geçirdiğimizde işareti ters dönerek \(-H_1(p)H_2(p)G(p)\) oldu!</div>
    </div>
  </div>

  <div class="trap-box">
    <strong>🚨 Klausur-Tipp (Aufgabe 2.9c İşaret Tuzağı):</strong>
    Kontrol teorisinden (<em>Regelungstechnik</em>) alışkanlıkla hemen \(\frac{H_1}{1 + H_1 H_2}\) yazmak RWTH ET3 sınavında çok pahalı bir hatadır! Önce mutlaka toplayıcıya bak: <strong><code>+</code> geri besleme \(\to 1 - H_1 H_2\)</strong>, <strong><code>−</code> geri besleme \(\to 1 + H_1 H_2\)</strong>!
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU 10 -->
<div class="practice-card" id="p2-10">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu 10 (Soru Tipi 10 — Birleşik Blok Diyagram + Kararlılık Farkı)</div>
    <span class="badge purple">1'e 1 Sınav Pratiği</span>
  </div>
  <p>Aşağıdaki sistemde \(H_1(p) = \frac{1}{p+1}\) ve \(H_2(p) = \frac{1}{p+2}\) paralel bağlıdır; çıkışları ise ileri kolunda \(H_3(p) = \frac{2}{p}\) ve <strong>negatif (<code>−</code>) geri besleme</strong> kolunda \(H_4(p) = 3\) bulunan bloğa seri bağlanmıştır.</p>
  <p><strong>a)</strong> Toplam transfer fonksiyonu \(H(p) = \frac{G(p)}{S(p)}\)’yi sade rasyonel biçimde bulunuz ve nedensel sistemin BIBO-kararlı olup olmadığını gösteriniz.<br /><strong>b)</strong> Eğer geri besleme toplayıcısındaki <code>−</code> işareti yanlışlıkla <code>+</code> olsaydı kutup nereye taşınırdı ve kararlılık nasıl değişirdi?</p>

  <div class="diagram-box">
    <svg viewBox="0 0 640 165" width="620" height="160" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="628" height="153" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <!-- Parallel left -->
      <circle cx="24" cy="70" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="27" y1="70" x2="52" y2="70" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <circle cx="52" cy="70" r="2.6" fill="var(--rwth-blue)"/>
      <polyline points="52,70 52,42 82,42" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <polyline points="52,70 52,98 82,98" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <rect x="84" y="26" width="64" height="32" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="116" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="var(--rwth-blue)">H₁(p)</text>
      <rect x="84" y="82" width="64" height="32" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="116" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="var(--rwth-blue)">H₂(p)</text>
      <polyline points="148,42 184,42 184,56" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <polyline points="148,98 184,98 184,84" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <circle cx="184" cy="70" r="14" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="184" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">+</text>
      <!-- Connect to feedback loop -->
      <line x1="198" y1="70" x2="310" y2="70" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <circle cx="326" cy="70" r="14" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="326" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Σ</text>
      <text x="307" y="61" font-size="11" font-weight="800" fill="var(--rwth-blue)">+</text>
      <text x="313" y="96" font-size="13" font-weight="900" fill="var(--accent-red)">−</text>
      <line x1="340" y1="70" x2="392" y2="70" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <rect x="394" y="53" width="84" height="34" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="436" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="var(--rwth-blue)">H₃ = 2/p</text>
      <line x1="478" y1="70" x2="594" y2="70" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <text x="612" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">G(p)</text>
      <!-- Feedback H4 -->
      <circle cx="536" cy="70" r="2.8" fill="var(--accent-cyan)"/>
      <polyline points="536,70 536,128 478,128" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
      <rect x="394" y="112" width="84" height="32" rx="5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="436" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-cyan)">H₄ = 3</text>
      <polyline points="394,128 326,128 326,86" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#u2-arr29)"/>
    </svg>
  </div>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> Sistemi iki ardışık blok gibi böl: Sol taraf \(H_{\text{par}}(p) = H_1(p) + H_2(p)\), sağ taraf negatif geri beslemeli \(H_{\text{fb}}(p)\), sonra bunları çarp!</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> Negatif geri beslemede \(H_{\text{fb}}(p) = \frac{H_3(p)}{1 + H_3(p)H_4(p)}\) kullanılır. Pay ve paydayı \(p\) ile çarparak bileşik kesirden kurtul.</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: \(H_{\text{par}}(p) = \frac{2p+3}{(p+1)(p+2)}\), \(H_{\text{fb}}(p) = \frac{2}{p+6}\). Kutuplar \(-1, -2, -6\) çıkar!</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>a)</strong> İki aşamayı ayrı ayrı hesaplayıp çarparız:</p>
      <ol>
        <li><strong>Paralel kısım:</strong> \(H_{\text{par}}(p) = \frac{1}{p+1} + \frac{1}{p+2} = \frac{(p+2)+(p+1)}{(p+1)(p+2)} = \frac{2p + 3}{(p+1)(p+2)}\).</li>
        <li><strong>Negatif geri besleme kısmı:</strong>
          \[ H_{\text{fb}}(p) = \frac{H_3(p)}{1 + H_3(p)H_4(p)} = \frac{\frac{2}{p}}{1 + \frac{2}{p}\cdot 3} = \frac{\frac{2}{p}}{1 + \frac{6}{p}} = \frac{2}{p + 6} \]</li>
        <li><strong>Seri çarpım:</strong>
          \[ \boxed{H(p) = H_{\text{par}}(p)\cdot H_{\text{fb}}(p) = \frac{2(2p + 3)}{(p+1)(p+2)(p+6)}} \]</li>
        <li><strong>Kararlılık:</strong> Kutuplar \(p_{\text{P}} \in \{-1, -2, -6\}\) tamamen sol yarı düzlemde olduğundan nedensel KB \(\operatorname{Re}\{p\} > -1\) sanal ekseni kapsar \(\implies\) <strong>BIBO-kararlı!</strong></li>
      </ol>
      <p><strong>b)</strong> Eğer geri besleme <code>+</code> (pozitif) olsaydı payda \(1 - H_3 H_4\) olurdu: \(H_{\text{fb,+}}(p) = \frac{2}{p - 6}\). Bu durumda kutup \(-6\)’dan <strong>\(+6\)</strong>’ya (sağ yarı düzleme!) sıçrar, nedensel KB \(\operatorname{Re}\{p\} > +6\) sanal ekseni dışarıda bırakır ve sistem <strong>KARARSIZ (patlayan \(e^{+6t}\))</strong> olurdu!</p>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ 11: İDEAL OPAMP AKTİF FİLTRELERİ (AUFGABE 2.10 a–f & 2.11)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi 11 — Çözüm Tarifi (Rezept): İdeal OpAmp Aktif Filtreleri — 1. &amp; 2. Mertebe (Aufgabe 2.10, 2.11)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Üçgen sembollü <span class="de-term" data-tr="İşlemsel yükselteç (Operational Amplifier): Çok yüksek kazançlı gerilim yükselteci">Operationsverstärker (OpAmp / OPV)</span> etrafında \(R\) ve \(C\) elemanları verilip <em>"Berechnen Sie \(H(p) = \frac{U_2(p)}{U_1(p)}\) und skizzieren Sie das PN-Diagramm mit KB"</em> isteniyorsa bu ST 11’dir.</p>
  <ol>
    <li><strong>İdeal OpAmp’ın 3 altın özelliği:</strong> (i) \(R_{\text{i}} \to \infty \implies\) OpAmp girişlerine <strong>hiç akım girmez (\(I_{-} = I_{+} = 0\))</strong>; (ii) \(R_{\text{a}} \to 0 \implies\) çıkış gerilimi yükten bağımsızdır; (iii) \(v_0 \to \infty\) (negatif geri beslemede) \(\implies\) giriş gerilimi farkı sıfırdır (\(U_1 = 0\), <span class="de-term" data-tr="Sanal toprak: Toprağa doğrudan bağlı olmadığı hâlde potansiyeli 0 V olan düğüm">virtuelle Masse</span>!).</li>
    <li><strong>1. mertebe tersleyen (<em>invertierend</em>) devreler (Aufgabe 2.10):</strong> Giriş kolu empedansı \(Z_1(p)\) ve geri besleme kolu empedansı \(Z_2(p)\) olmak üzere:
      \[ H(p) = -\frac{Z_2(p)}{Z_1(p)} \]
      Seri bağlantıda empedansları topla (\(Z = Z_a + Z_b\)), paralel bağlantıda admitansları topla (\(\frac{1}{Z} = \frac{1}{Z_a} + \frac{1}{Z_b}\)).</li>
    <li><strong>Monik kutup-sıfır biçimine getir:</strong> Pay ve paydada en yüksek \(p\) kuvvetinin katsayısını \(1\) yaparak \(H(p) = H_0 \frac{\prod(p-p_{\text{N}})}{\prod(p-p_{\text{P}})}\) biçimini yaz — böylece \(H_0\), kutup, sıfır ve nedensel KB (\(\operatorname{Re}\{p\} > \max\operatorname{Re}\{p_{\text{P}}\}\)) hatasız okunur!</li>
    <li><strong>Çoklu geri beslemeli 2. mertebe devreler (Aufgabe 2.11):</strong> Tüm elemanları Laplace empedansı (\(R\), \(\frac{1}{pC}\)) olarak yaz, KVL (<em>Maschenumlauf</em>) ve KCL (<em>Knotenregel</em>) denklemlerini kur, ideal OpAmp koşulu \(U_1(p) = 0\)’ı uygula!</li>
  </ol>
</div>

<!-- AUFGABE 2.10 (GENEL İSPAT + TÜM 6 FİLTRE a–f) -->
<div class="aufgabe-card" id="a2-10">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.10 — Invertierender OpAmp Genel İspatı ve Tüm 6 Aktif 1. Mertebe Filtre (a–f)</div>
    <span class="page-ref">Aufgaben: PDF s. 13 (S. 7) • Lösung: PDF s. 51–52 (S. 45–46)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Gösterilen işlemsel yükselteç devreleri (<em>aktive Filter 1. Ordnung</em>) ideal kabul edilmektedir (\(R_{\text{i}} \to \infty\), \(R_{\text{a}} \to 0\), \(v_0 \to \infty\)). Her bir devre (<strong>a’dan f’ye tüm 6 devre</strong>) için \(H(p) = \frac{U_2(p)}{U_1(p)}\) transfer fonksiyonunu hesaplayınız, PN-diyagramını çiziniz ve yakınsama bölgesini tarayınız.
  </div>

  <!-- SVG: GENEL INVERTIERENDER OPAMP (PDF s. 51) -->
  <div class="diagram-box">
    <svg viewBox="0 0 560 195" width="540" height="188" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="u2-arr210" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="u2-arr210c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--accent-cyan)"/>
        </marker>
      </defs>
      <rect x="6" y="6" width="548" height="183" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="280" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Genel Tersleyen OpAmp Devresi (PDF s. 51 — İspat Şeması)</text>
      <!-- Voltage source u0(t) -->
      <circle cx="58" cy="118" r="16" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="58" y1="102" x2="58" y2="134" stroke="var(--text)" stroke-width="1.3"/>
      <line x1="58" y1="84" x2="58" y2="102" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="58" y1="134" x2="58" y2="168" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="84" y1="100" x2="84" y2="140" stroke="var(--rwth-blue)" stroke-width="1.5" marker-end="url(#u2-arr210)"/>
      <text x="90" y="124" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">U₀(p)</text>
      <!-- Z1 -->
      <line x1="58" y1="84" x2="112" y2="84" stroke="var(--text)" stroke-width="1.8"/>
      <rect x="112" y="74" width="60" height="20" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="142" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">Z₁</text>
      <line x1="172" y1="84" x2="294" y2="84" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Current i1 arrow -->
      <circle cx="222" cy="84" r="3" fill="var(--text)"/>
      <polyline points="222,84 222,42 296,42" fill="none" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="234" y1="42" x2="274" y2="42" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#u2-arr210c)"/>
      <text x="255" y="57" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">I₁(p)</text>
      <!-- Z2 -->
      <rect x="296" y="32" width="66" height="20" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="329" y="27" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">Z₂</text>
      <polyline points="362,42 436,42 436,102" fill="none" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="436" cy="102" r="3" fill="var(--text)"/>
      <!-- OpAmp triangle -->
      <polygon points="294,68 294,136 376,102" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="306" y="90" font-size="14" font-weight="900" fill="var(--rwth-blue)">−</text>
      <text x="305" y="125" font-size="13" font-weight="900" fill="var(--rwth-blue)">+</text>
      <!-- + terminal to ground -->
      <polyline points="294,120 222,120 222,168" fill="none" stroke="var(--text)" stroke-width="1.8"/>
      <!-- U1(p) arrow across OpAmp inputs -->
      <line x1="252" y1="88" x2="252" y2="115" stroke="var(--accent-amber)" stroke-width="1.6" marker-end="url(#u2-arr210)"/>
      <text x="258" y="106" font-size="10.5" font-weight="800" fill="var(--accent-amber)">U₁(p)</text>
      <!-- Output -->
      <line x1="376" y1="102" x2="486" y2="102" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="486" cy="102" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Ground rail -->
      <line x1="58" y1="168" x2="486" y2="168" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="486" cy="168" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Ground symbol -->
      <line x1="392" y1="168" x2="392" y2="178" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="382" y1="178" x2="402" y2="178" stroke="var(--text)" stroke-width="2"/>
      <line x1="386" y1="183" x2="398" y2="183" stroke="var(--text)" stroke-width="1.6"/>
      <!-- U2 arrow -->
      <line x1="486" y1="112" x2="486" y2="158" stroke="var(--accent-cyan)" stroke-width="1.6" marker-end="url(#u2-arr210c)"/>
      <text x="496" y="139" font-size="11" font-weight="800" fill="var(--accent-cyan)">U₂(p)</text>
    </svg>
    <div class="diagram-caption">PDF s. 51: Giriş direnci \(R_{\text{i}} \to \infty\) olduğu için \(Z_1\)’den gelen \(I_1(p)\) akımının <em>tamamı</em> OpAmp’a girmeden üstteki \(Z_2\) kolundan akar!</div>
  </div>

  <!-- STEPPER 1: GENEL İSPAT -->
  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 3 (Genel İspat)</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Genel İspat Adım 1 — Çevre Denklemleri (1), (2) ve Kazanç Denklemi (3)">
      <p>Giriş direnci \(R_{\text{i}} \to \infty\) olduğundan OpAmp’ın <code>−</code> girişine akım akmaz; yani \(Z_1\) ve \(Z_2\) üzerinden aynı \(I_1(p)\) akımı geçer. Saat yönünde iki Kirchhoff gerilim çevresi (<span class="de-term" data-tr="Kirchhoff gerilim çevre yasası">Maschenumlauf</span>) yazalım:</p>
      \[ \begin{aligned} (1)\quad &\text{Giriş çevresi: } & -U_0(p) + I_1(p)Z_1 + U_1(p) &= 0 \\ (2)\quad &\text{OpAmp çevresi: } & -U_1(p) + I_1(p)Z_2 + U_2(p) &= 0 \\ (3)\quad &\text{Açık çevrim kazancı: } & \frac{U_2(p)}{U_1(p)} &= v_0 \to \infty \end{aligned} \]
      <div class="why-note"><strong>Neden her iki çevrede aynı \(I_1(p)\) var?</strong> Çünkü düğümde KCL yazıldığında \(I_{Z1} = I_{Z2} + I_{-}\) olur; ideal OpAmp’ta \(I_{-} = 0\) olduğundan \(I_{Z1} = I_{Z2} = I_1(p)\)!</div>
    </div>

    <div class="step-item" data-step-title="Genel İspat Adım 2 — I₁(p)’yi Yok Etme ve v₀ → ∞ Limiti">
      <p>Denklem (2)’den \(I_1(p)\)’yi çekip (1)’de yerine koyalım:</p>
      \[ I_1(p) = \frac{1}{Z_2}\big(U_1(p) - U_2(p)\big) \]
      \[ \Longrightarrow -U_0(p) + \frac{Z_1}{Z_2}\big(U_1(p) - U_2(p)\big) + U_1(p) = 0 \implies U_1(p)\left(1 + \frac{Z_1}{Z_2}\right) - U_2(p)\frac{Z_1}{Z_2} = U_0(p) \]
      <p>Denklem (3)’ten \(U_1(p) = \frac{1}{v_0}U_2(p)\) yazıp \(U_2(p)\)’yi ortak paranteze alalım:</p>
      \[ U_2(p)\left(\frac{1}{v_0} + \frac{1}{v_0}\frac{Z_1}{Z_2} - \frac{Z_1}{Z_2}\right) = U_0(p) \implies U_2(p) = \frac{U_0(p)}{\frac{1}{v_0} + \frac{1}{v_0}\frac{Z_1}{Z_2} - \frac{Z_1}{Z_2}} \]
      <p>\(v_0 \to \infty\) limitini alınca \(\frac{1}{v_0} \to 0\) olur ve <strong>altın tersleyen OpAmp formülü</strong> çıkar:</p>
      \[ \boxed{H(p) = \frac{U_2(p)}{U_0(p)} = \frac{1}{-\frac{Z_1}{Z_2}} = -\frac{Z_2(p)}{Z_1(p)}} \]
      <div class="why-note"><strong>Notasyon uyumu:</strong> Genel ispatta (PDF s. 51) kaynak \(U_0(p)\), OpAmp giriş farkı \(U_1(p)\) olarak adlandırılmıştır; gerçek negatif geri beslemede \(U_2 = -v_0 U_1\) olsa da \(\frac{1}{v_0}\to 0\) limitinde işaret tamamen yok olup yine birebir aynı \(-\frac{Z_2}{Z_1}\) sonucunu verir! Aşağıdaki a–f devrelerinde kaynak gerilimi artık doğrudan \(u_1(t) \leftrightarrow U_1(p)\) ile gösterilir.</div>
    </div>

    <div class="step-item" data-step-title="Genel İspat Adım 3 — 2 Satırlık Sanal Toprak (Virtuelle Masse) Kısayolu">
      <p>\(v_0 \to \infty\) demek \(U_{\text{diff}} = U_{-} - U_{+} \to 0\) demektir. <code>+</code> ucu toprakta (\(0\,\text{V}\)) olduğundan <code>−</code> ucu da \(0\,\text{V}\) potansiyeldedir (<em>sanal toprak</em>). Dolayısıyla:</p>
      \[ I_1(p) = \frac{U_{\text{giriş}}(p) - 0}{Z_1} = \frac{0 - U_2(p)}{Z_2} \implies \frac{U_2(p)}{U_{\text{giriş}}(p)} = -\frac{Z_2(p)}{Z_1(p)} \]
      <div class="why-note"><strong>Sınavda hız kazandırır:</strong> İspat istendiğinde Adım 1–2’yi tam yaz; doğrudan devre çözümü istendiğinde \(H(p) = -Z_2/Z_1\) formülünü kullan!</div>
    </div>
  </div>

  <!-- SVG'LER: TÜM 6 DEVRE VE 6 PN-ROC DİYAGRAMI (a–b, c–d, e–f) -->
  <h3>Tüm 6 Aktif Filtrenin (a–f) Devre Şemaları ve PN + KB Diyagramları</h3>

  <!-- SVG 2.10 a & b -->
  <div class="diagram-box">
    <svg viewBox="0 0 790 195" width="770" height="190" xmlns="http://www.w3.org/2000/svg">
      <!-- a) Integrator -->
      <rect x="6" y="6" width="384" height="183" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="198" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) Aktif İntegratör: Z₁ = R, Z₂ = 1/(pC) → H(p) = −1/(pRC)</text>
      <!-- Mini Circuit a -->
      <circle cx="24" cy="112" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="27" y1="112" x2="46" y2="112" stroke="var(--text)" stroke-width="1.6"/>
      <rect x="46" y="104" width="38" height="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="65" y="98" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="84" y1="112" x2="122" y2="112" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="102" cy="112" r="2.5" fill="var(--text)"/>
      <polyline points="102,112 102,64 134,64" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="134" y1="53" x2="134" y2="75" stroke="var(--accent-cyan)" stroke-width="2.4"/>
      <line x1="143" y1="53" x2="143" y2="75" stroke="var(--accent-cyan)" stroke-width="2.4"/>
      <text x="139" y="47" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">C</text>
      <polyline points="143,64 186,64 186,122" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <polygon points="122,98 122,146 172,122" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="128" y="116" font-size="11" font-weight="800" fill="var(--rwth-blue)">−</text>
      <text x="128" y="138" font-size="10" font-weight="800" fill="var(--rwth-blue)">+</text>
      <polyline points="122,134 102,134 102,164" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="172" y1="122" x2="204" y2="122" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="24" y1="164" x2="204" y2="164" stroke="var(--text)" stroke-width="1.6"/>
      <text x="34" y="148" font-size="9.5" fill="var(--text-muted)">u₁</text>
      <text x="198" y="148" font-size="9.5" fill="var(--text-muted)">u₂</text>
      <!-- PN a -->
      <rect x="296" y="40" width="80" height="134" fill="url(#u2-h-ok)"/>
      <line x1="224" y1="108" x2="380" y2="108" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="296" y1="38" x2="296" y2="176" stroke="var(--text-muted)" stroke-width="1.2"/>
      <path d="M291,103 L301,113 M301,103 L291,113" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <text x="230" y="54" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">H₀ = −1/(RC)</text>
      <text x="336" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">Re{p} &gt; 0</text>
      <text x="372" y="122" font-size="9.5" fill="var(--text-muted)">Re</text>

      <!-- b) Differentiator -->
      <rect x="400" y="6" width="384" height="183" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="592" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">b) Aktif Diferansiyator: Z₁ = 1/(pC), Z₂ = R → H(p) = −pRC</text>
      <!-- Mini Circuit b -->
      <circle cx="418" cy="112" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="421" y1="112" x2="452" y2="112" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="452" y1="101" x2="452" y2="123" stroke="var(--accent-cyan)" stroke-width="2.4"/>
      <line x1="461" y1="101" x2="461" y2="123" stroke="var(--accent-cyan)" stroke-width="2.4"/>
      <text x="456" y="95" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">C</text>
      <line x1="461" y1="112" x2="516" y2="112" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="496" cy="112" r="2.5" fill="var(--text)"/>
      <polyline points="496,112 496,64 518,64" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <rect x="518" y="56" width="38" height="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="537" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">R</text>
      <polyline points="556,64 580,64 580,122" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <polygon points="516,98 516,146 566,122" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="522" y="116" font-size="11" font-weight="800" fill="var(--rwth-blue)">−</text>
      <text x="522" y="138" font-size="10" font-weight="800" fill="var(--rwth-blue)">+</text>
      <polyline points="516,134 496,134 496,164" fill="none" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="566" y1="122" x2="598" y2="122" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="418" y1="164" x2="598" y2="164" stroke="var(--text)" stroke-width="1.6"/>
      <!-- PN b: Entire p-plane! -->
      <rect x="618" y="40" width="154" height="134" fill="url(#u2-h-stab)"/>
      <line x1="618" y1="108" x2="774" y2="108" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="696" y1="38" x2="696" y2="176" stroke="var(--accent-green)" stroke-width="1.4"/>
      <circle cx="696" cy="108" r="4.5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="624" y="54" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">H₀ = −RC</text>
      <text x="696" y="164" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-green)">Tüm p-düzlemi (ℂ)</text>
    </svg>
  </div>

  <!-- SVG 2.10 c & d -->
  <div class="diagram-box">
    <svg viewBox="0 0 790 195" width="770" height="190" xmlns="http://www.w3.org/2000/svg">
      <!-- c) Active LP (R1 input, R2 || C feedback) -->
      <rect x="6" y="6" width="384" height="183" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="198" y="24" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--rwth-blue)">c) Aktif TP: Z₁ = R₁, Z₂ = R₂ ∥ C → Kutup −1/(R₂C)</text>
      <circle cx="22" cy="118" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="25" y1="118" x2="42" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <rect x="42" y="110" width="36" height="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="60" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">R₁</text>
      <line x1="78" y1="118" x2="118" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="96" cy="118" r="2.5" fill="var(--text)"/>
      <!-- Parallel R2 (top y=48) and C (mid y=76) -->
      <polyline points="96,118 96,48 122,48" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <rect x="122" y="41" width="34" height="14" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="139" y="37" text-anchor="middle" font-size="9" font-weight="800" fill="var(--rwth-blue)">R₂</text>
      <polyline points="156,48 184,48 184,126" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="96" y1="76" x2="134" y2="76" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="134" y1="67" x2="134" y2="85" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <line x1="142" y1="67" x2="142" y2="85" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="138" y="63" text-anchor="middle" font-size="9" font-weight="800" fill="var(--accent-cyan)">C</text>
      <line x1="142" y1="76" x2="184" y2="76" stroke="var(--text)" stroke-width="1.5"/>
      <polygon points="118,104 118,148 166,126" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="123" y="121" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−</text>
      <text x="123" y="141" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">+</text>
      <polyline points="118,136 96,136 96,166" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="166" y1="126" x2="202" y2="126" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="22" y1="166" x2="202" y2="166" stroke="var(--text)" stroke-width="1.6"/>
      <!-- PN c -->
      <rect x="268" y="40" width="110" height="134" fill="url(#u2-h-stab)"/>
      <line x1="220" y1="108" x2="380" y2="108" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="318" y1="38" x2="318" y2="176" stroke="var(--accent-green)" stroke-width="1.5"/>
      <path d="M263,103 L273,113 M273,103 L263,113" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <text x="268" y="128" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--rwth-blue)">−1/(R₂C)</text>
      <text x="224" y="54" font-size="9.2" font-weight="800" fill="var(--rwth-blue)">H₀=−1/(R₁C)</text>
      <text x="348" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">Kararlı ✓</text>

      <!-- d) Active HP (R1 + 1/(pC) input, R2 feedback) -->
      <rect x="400" y="6" width="384" height="183" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="592" y="24" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--rwth-blue)">d) Aktif HP: Z₁ = R₁ + 1/(pC), Z₂ = R₂ → Sıfır 0, Kutup −1/(R₁C)</text>
      <circle cx="416" cy="118" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="419" y1="118" x2="430" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <rect x="430" y="110" width="30" height="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="445" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">R₁</text>
      <line x1="460" y1="118" x2="474" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="474" y1="107" x2="474" y2="129" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <line x1="482" y1="107" x2="482" y2="129" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="478" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">C</text>
      <line x1="482" y1="118" x2="516" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="498" cy="118" r="2.5" fill="var(--text)"/>
      <polyline points="498,118 498,64 520,64" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <rect x="520" y="56" width="36" height="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="538" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">R₂</text>
      <polyline points="556,64 580,64 580,126" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <polygon points="516,104 516,148 566,126" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="522" y="121" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−</text>
      <text x="522" y="141" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">+</text>
      <polyline points="516,136 498,136 498,166" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="566" y1="126" x2="598" y2="126" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="416" y1="166" x2="598" y2="166" stroke="var(--text)" stroke-width="1.6"/>
      <!-- PN d -->
      <rect x="662" y="40" width="110" height="134" fill="url(#u2-h-stab)"/>
      <line x1="614" y1="108" x2="774" y2="108" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="712" y1="38" x2="712" y2="176" stroke="var(--accent-green)" stroke-width="1.5"/>
      <path d="M657,103 L667,113 M667,103 L657,113" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <circle cx="712" cy="108" r="4.5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="662" y="128" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--rwth-blue)">−1/(R₁C)</text>
      <text x="618" y="54" font-size="9.2" font-weight="800" fill="var(--rwth-blue)">H₀=−R₂/R₁</text>
      <text x="744" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">Kararlı ✓</text>
    </svg>
  </div>

  <!-- SVG 2.10 e & f -->
  <div class="diagram-box">
    <svg viewBox="0 0 790 195" width="770" height="190" xmlns="http://www.w3.org/2000/svg">
      <!-- e) Active HP (C1 input, C2 || R feedback) -->
      <rect x="6" y="6" width="384" height="183" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="198" y="24" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--rwth-blue)">e) Aktif HP: Z₁ = 1/(pC₁), Z₂ = C₂ ∥ R → Sıfır 0, Kutup −1/(RC₂)</text>
      <circle cx="22" cy="118" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="25" y1="118" x2="54" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="54" y1="107" x2="54" y2="129" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <line x1="62" y1="107" x2="62" y2="129" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="58" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">C₁</text>
      <line x1="62" y1="118" x2="118" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="96" cy="118" r="2.5" fill="var(--text)"/>
      <!-- Parallel C2 (top y=48) and R (mid y=76) -->
      <polyline points="96,118 96,48 134,48" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="134" y1="39" x2="134" y2="57" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <line x1="142" y1="39" x2="142" y2="57" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="138" y="35" text-anchor="middle" font-size="9" font-weight="800" fill="var(--accent-cyan)">C₂</text>
      <polyline points="142,48 184,48 184,126" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="96" y1="76" x2="122" y2="76" stroke="var(--text)" stroke-width="1.5"/>
      <rect x="122" y="69" width="34" height="14" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="139" y="66" text-anchor="middle" font-size="9" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="156" y1="76" x2="184" y2="76" stroke="var(--text)" stroke-width="1.5"/>
      <polygon points="118,104 118,148 166,126" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="123" y="121" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−</text>
      <text x="123" y="141" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">+</text>
      <polyline points="118,136 96,136 96,166" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="166" y1="126" x2="202" y2="126" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="22" y1="166" x2="202" y2="166" stroke="var(--text)" stroke-width="1.6"/>
      <!-- PN e -->
      <rect x="268" y="40" width="110" height="134" fill="url(#u2-h-stab)"/>
      <line x1="220" y1="108" x2="380" y2="108" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="318" y1="38" x2="318" y2="176" stroke="var(--accent-green)" stroke-width="1.5"/>
      <path d="M263,103 L273,113 M273,103 L263,113" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <circle cx="318" cy="108" r="4.5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="268" y="128" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--rwth-blue)">−1/(RC₂)</text>
      <text x="224" y="54" font-size="9.2" font-weight="800" fill="var(--rwth-blue)">H₀=−C₁/C₂</text>
      <text x="348" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">Kararlı ✓</text>

      <!-- f) Active LP (R + 1/(pC1) input, 1/(pC2) feedback) -->
      <rect x="400" y="6" width="384" height="183" rx="9" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="592" y="24" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--rwth-blue)">f) Aktif TP: Z₁ = R + 1/(pC₁), Z₂ = 1/(pC₂) → Kutup −1/(RC₁)</text>
      <circle cx="416" cy="118" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="419" y1="118" x2="430" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <rect x="430" y="110" width="30" height="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.7"/>
      <text x="445" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="460" y1="118" x2="474" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="474" y1="107" x2="474" y2="129" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <line x1="482" y1="107" x2="482" y2="129" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="478" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">C₁</text>
      <line x1="482" y1="118" x2="516" y2="118" stroke="var(--text)" stroke-width="1.6"/>
      <circle cx="498" cy="118" r="2.5" fill="var(--text)"/>
      <polyline points="498,118 498,64 532,64" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="532" y1="53" x2="532" y2="75" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <line x1="540" y1="53" x2="540" y2="75" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="536" y="47" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">C₂</text>
      <polyline points="540,64 580,64 580,126" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <polygon points="516,104 516,148 566,126" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="522" y="121" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−</text>
      <text x="522" y="141" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">+</text>
      <polyline points="516,136 498,136 498,166" fill="none" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="566" y1="126" x2="598" y2="126" stroke="var(--text)" stroke-width="1.6"/>
      <line x1="416" y1="166" x2="598" y2="166" stroke="var(--text)" stroke-width="1.6"/>
      <!-- PN f -->
      <rect x="662" y="40" width="110" height="134" fill="url(#u2-h-stab)"/>
      <line x1="614" y1="108" x2="774" y2="108" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="712" y1="38" x2="712" y2="176" stroke="var(--accent-green)" stroke-width="1.5"/>
      <path d="M657,103 L667,113 M667,103 L657,113" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <text x="662" y="128" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--rwth-blue)">−1/(RC₁)</text>
      <text x="618" y="54" font-size="9.2" font-weight="800" fill="var(--rwth-blue)">H₀=−1/(RC₂)</text>
      <text x="744" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">Kararlı ✓</text>
    </svg>
  </div>

  <!-- STEPPER 2: TÜM 6 AKTİF FİLTRE (a–f) ADIM ADIM -->
  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 6 (Filtreler a–f)</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Filtre a) — Aktif İntegratör (Invertierender Integrator)">
      <p>Giriş kolu \(Z_1 = R\), geri besleme kolu \(Z_2 = \frac{1}{pC}\):</p>
      \[ H(p) = -\frac{Z_2}{Z_1} = -\frac{\frac{1}{pC}}{R} = \boxed{-\frac{1}{pRC}} = \underbrace{\left(-\frac{1}{RC}\right)}_{H_0}\cdot\frac{1}{p} \]
      <ul>
        <li><strong>Kutup:</strong> \(p_{\text{P1}} = 0\) • <strong>Sıfır:</strong> yok (sonlu düzlemde) • <strong>\(H_0 = -\frac{1}{RC}\)</strong>.</li>
        <li><strong>Nedensel KB:</strong> \(\boxed{\operatorname{Re}\{p\} > 0}\) (sanal eksen sınırda \(\implies\) BIBO-kararsız; sabit DC giriş çıkışta rampa olarak sonsuza gider!).</li>
      </ul>
      <div class="why-note"><strong>Zaman alanı anlamı:</strong> \(\frac{1}{p}\) Laplace alanında integral alma operatörüdür: \(u_2(t) = -\frac{1}{RC}\int u_1(\tau)\,\mathrm{d}\tau\).</div>
    </div>

    <div class="step-item" data-step-title="Filtre b) — Aktif Diferansiyator (Invertierender Differentiator)">
      <p>Giriş kolu \(Z_1 = \frac{1}{pC}\), geri besleme kolu \(Z_2 = R\):</p>
      \[ H(p) = -\frac{Z_2}{Z_1} = -\frac{R}{\frac{1}{pC}} = \boxed{-pRC} = \underbrace{(-RC)}_{H_0}\cdot p \]
      <ul>
        <li><strong>Kutup:</strong> yok (sonlu düzlemde) • <strong>Sıfır:</strong> \(p_{\text{N1}} = 0\) • <strong>\(H_0 = -RC\)</strong>.</li>
        <li><strong>KB:</strong> Hiçbir sonlu kutup olmadığı için \(\boxed{\text{tüm } p\text{-düzlemi }(\mathbb{C})}\)!</li>
      </ul>
      <div class="why-note"><strong>Zaman alanı anlamı:</strong> \(p\) çarpımı zaman alanında türev alma operatörüdür: \(u_2(t) = -RC\frac{\mathrm{d}u_1(t)}{\mathrm{d}t}\).</div>
    </div>

    <div class="step-item" data-step-title="Filtre c) — Aktif 1. Mertebe Alçak Geçiren (Z₁ = R₁, Z₂ = R₂ ∥ C)">
      <p>Geri beslemede \(R_2\) ve \(C\) paraleldir. Paralel empedans için önce admitansları toplarız:</p>
      \[ \frac{1}{Z_2} = \frac{1}{R_2} + pC \implies Z_2 = \frac{1}{\frac{1}{R_2} + pC} \]
      <p>Şimdi \(H(p) = -\frac{Z_2}{Z_1}\) yazıp paydadaki \(p\)’nin katsayısını \(1\) yapmak için pay ve paydayı \(C\)’ye bölelim:</p>
      \[ H(p) = -\frac{\frac{1}{R_1}}{\frac{1}{R_2} + pC} = \boxed{-\frac{1}{R_1 C}\cdot\frac{1}{p + \frac{1}{R_2 C}}} = -\frac{R_2}{R_1}\cdot\frac{1}{1 + pR_2 C} \]
      <ul>
        <li><strong>Kutup:</strong> \(p_{\text{P1}} = -\frac{1}{R_2 C}\) • <strong>Sıfır:</strong> yok • <strong>\(H_0 = -\frac{1}{R_1 C}\)</strong> (DC kazancı \(H(0) = -\frac{R_2}{R_1}\), \(H(\infty) = 0 \implies\) <strong>Alçak Geçiren / TP</strong>!).</li>
        <li><strong>Nedensel KB:</strong> \(\boxed{\operatorname{Re}\{p\} > -\frac{1}{R_2 C}}\) (sanal eksen içeride \(\implies\) BIBO-kararlı ✓!).</li>
      </ul>
      <div class="why-note"><strong>Şık a) ile bağlantısı:</strong> \(R_2 \to \infty\) (açık devre) yaparsak kutup \(-\frac{1}{R_2 C} \to 0\)’a kayar ve devre tam olarak şık a) integratörüne dönüşür! \(R_2\) direnci DC kaymasını (drift) sınırlayarak devreyi kararlı hâle getirir.</div>
    </div>

    <div class="step-item" data-step-title="Filtre d) — Aktif 1. Mertebe Yüksek Geçiren (Z₁ = R₁ + 1/(pC), Z₂ = R₂)">
      <p>Giriş kolunda \(R_1\) ve \(C\) seridir; ortak payda \(pC\)’de birleştirelim:</p>
      \[ Z_1 = R_1 + \frac{1}{pC} = \frac{pCR_1 + 1}{pC}, \qquad Z_2 = R_2 \]
      <p>Bölelim ve paydadaki \(p\)’nin katsayısını \(1\) yapmak için pay/paydayı \(CR_1\) ile bölelim:</p>
      \[ H(p) = -\frac{R_2}{\frac{1 + pCR_1}{pC}} = \boxed{-\frac{pCR_2}{1 + pCR_1}} = \underbrace{\left(-\frac{R_2}{R_1}\right)}_{H_0}\cdot\frac{p}{p + \frac{1}{R_1 C}} \]
      <ul>
        <li><strong>Kutup:</strong> \(p_{\text{P1}} = -\frac{1}{R_1 C}\) • <strong>Sıfır:</strong> \(p_{\text{N1}} = 0\) • <strong>\(H_0 = -\frac{R_2}{R_1}\)</strong> (\(H(0)=0\), \(H(\infty)=-\frac{R_2}{R_1} \implies\) <strong>Yüksek Geçiren / HP</strong>!).</li>
        <li><strong>Nedensel KB:</strong> \(\boxed{\operatorname{Re}\{p\} > -\frac{1}{R_1 C}}\) (BIBO-kararlı ✓!).</li>
      </ul>
      <div class="why-note"><strong>Şık b) ile bağlantısı:</strong> \(R_1 \to 0\) (kısa devre) yaparsak kutup \(-\infty\)’a gider ve devre tam olarak şık b) diferansiyatoruna dönüşür! \(R_1\) yüksek frekans gürültü kazancını \(R_2/R_1\) ile sınırlar.</div>
    </div>

    <div class="step-item" data-step-title="Filtre e) — Aktif 1. Mertebe Yüksek Geçiren (Z₁ = 1/(pC₁), Z₂ = C₂ ∥ R)">
      <p>Giriş kolu \(Z_1 = \frac{1}{pC_1}\), geri besleme kolu \(Z_2 = C_2 \parallel R = \frac{1}{\frac{1}{R} + pC_2}\):</p>
      \[ H(p) = -\frac{Z_2}{Z_1} = -\frac{\frac{1}{\frac{1}{R} + pC_2}}{\frac{1}{pC_1}} = -\frac{pC_1}{\frac{1}{R} + pC_2} \]
      <p>Paydadaki \(p\)’nin katsayısını \(1\) yapmak için pay ve paydayı \(C_2\)’ye bölelim:</p>
      \[ H(p) = \boxed{-\frac{p\frac{C_1}{C_2}}{\frac{1}{RC_2} + p}} = \underbrace{\left(-\frac{C_1}{C_2}\right)}_{H_0}\cdot\frac{p}{p + \frac{1}{RC_2}} \]
      <ul>
        <li><strong>Kutup:</strong> \(p_{\text{P1}} = -\frac{1}{RC_2}\) • <strong>Sıfır:</strong> \(p_{\text{N1}} = 0\) • <strong>\(H_0 = -\frac{C_1}{C_2}\)</strong> (\(H(0)=0\), \(H(\infty)=-\frac{C_1}{C_2} \implies\) <strong>Yüksek Geçiren / HP</strong>!).</li>
        <li><strong>Nedensel KB:</strong> \(\boxed{\operatorname{Re}\{p\} > -\frac{1}{RC_2}}\) (BIBO-kararlı ✓!).</li>
      </ul>
      <div class="why-note"><strong>Fiziksel kontrol:</strong> Çok yüksek frekanslarda (\(p \to \infty\)) \(R\) akımı ihmal edilir, devre iki kondansatörlü kapasitif yükselteç gibi davranır: \(-\frac{1/(pC_2)}{1/(pC_1)} = -\frac{C_1}{C_2}\) ✓!</div>
    </div>

    <div class="step-item" data-step-title="Filtre f) — Aktif 1. Mertebe Alçak Geçiren (Z₁ = R + 1/(pC₁), Z₂ = 1/(pC₂))">
      <p>Giriş kolu \(Z_1 = R + \frac{1}{pC_1} = \frac{pRC_1 + 1}{pC_1}\), geri besleme kolu \(Z_2 = \frac{1}{pC_2}\):</p>
      \[ H(p) = -\frac{\frac{1}{pC_2}}{\frac{pRC_1 + 1}{pC_1}} = -\frac{\cancel{p}C_1}{\cancel{p}C_2(pRC_1 + 1)} = -\frac{C_1}{C_2\cdot RC_1\left(p + \frac{1}{RC_1}\right)} = \boxed{-\frac{\frac{1}{RC_2}}{p + \frac{1}{RC_1}}} \]
      <ul>
        <li><strong>Kutup:</strong> \(p_{\text{P1}} = -\frac{1}{RC_1}\) • <strong>Sıfır:</strong> yok (pay ve paydadaki \(p\) sadeleşti!) • <strong>\(H_0 = -\frac{1}{RC_2}\)</strong> (DC kazancı \(H(0) = -\frac{C_1}{C_2}\), \(H(\infty) = 0 \implies\) <strong>Alçak Geçiren / TP</strong>!).</li>
        <li><strong>Nedensel KB:</strong> \(\boxed{\operatorname{Re}\{p\} > -\frac{1}{RC_1}}\) (BIBO-kararlı ✓!).</li>
      </ul>
      <div class="why-note"><strong>Neden \(p\) sadeleşti?</strong> Hem girişte \(C_1\) hem geri beslemede \(C_2\) bulunduğu için \(p \to 0\) limitinde iki kolun da empedansı \(\frac{1}{pC}\) hızıyla sonsuza gider ve oranları sonlu \(-\frac{C_1}{C_2}\) değerine yaklaşır!</div>
    </div>
  </div>

  <!-- 6 FİLTRENİN ÖZET TABLOSU -->
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr><th>Şık</th><th>\(Z_1\) / \(Z_2\)</th><th>\(H(p)\)</th><th>\(H_0\) (Monik)</th><th>Kutup / Sıfır</th><th>KB (Nedensel)</th><th>Filtre Türü</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>a)</strong></td><td>\(R\) / \(\frac{1}{pC}\)</td><td>\(-\frac{1}{pRC}\)</td><td>\(-\frac{1}{RC}\)</td><td>P: \(0\) / N: —</td><td>\(\operatorname{Re}\{p\} > 0\)</td><td>İntegratör (Kararsız)</td></tr>
        <tr><td><strong>b)</strong></td><td>\(\frac{1}{pC}\) / \(R\)</td><td>\(-pRC\)</td><td>\(-RC\)</td><td>P: — / N: \(0\)</td><td>Tüm \(\mathbb{C}\)</td><td>Diferansiyator</td></tr>
        <tr><td><strong>c)</strong></td><td>\(R_1\) / \(R_2\parallel C\)</td><td>\(-\frac{1/(R_1C)}{p + 1/(R_2C)}\)</td><td>\(-\frac{1}{R_1 C}\)</td><td>P: \(-\frac{1}{R_2 C}\) / N: —</td><td>\(\operatorname{Re}\{p\} > -\frac{1}{R_2 C}\)</td><td>Aktif TP (Kararlı)</td></tr>
        <tr><td><strong>d)</strong></td><td>\(R_1+\frac{1}{pC}\) / \(R_2\)</td><td>\(-\frac{R_2}{R_1}\frac{p}{p+1/(R_1C)}\)</td><td>\(-\frac{R_2}{R_1}\)</td><td>P: \(-\frac{1}{R_1 C}\) / N: \(0\)</td><td>\(\operatorname{Re}\{p\} > -\frac{1}{R_1 C}\)</td><td>Aktif HP (Kararlı)</td></tr>
        <tr><td><strong>e)</strong></td><td>\(\frac{1}{pC_1}\) / \(C_2\parallel R\)</td><td>\(-\frac{C_1}{C_2}\frac{p}{p+1/(RC_2)}\)</td><td>\(-\frac{C_1}{C_2}\)</td><td>P: \(-\frac{1}{RC_2}\) / N: \(0\)</td><td>\(\operatorname{Re}\{p\} > -\frac{1}{RC_2}\)</td><td>Aktif HP (Kararlı)</td></tr>
        <tr><td><strong>f)</strong></td><td>\(R+\frac{1}{pC_1}\) / \(\frac{1}{pC_2}\)</td><td>\(-\frac{1/(RC_2)}{p+1/(RC_1)}\)</td><td>\(-\frac{1}{RC_2}\)</td><td>P: \(-\frac{1}{RC_1}\) / N: —</td><td>\(\operatorname{Re}\{p\} > -\frac{1}{RC_1}\)</td><td>Aktif TP (Kararlı)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="trap-box">
    <strong>🚨 Klausur-Tipp (\(H_0\) vs. DC Kazancı \(H(0)\) Farkı!):</strong>
    PN-diyagramındaki <strong>\(H_0\)</strong> katsayısı her zaman <em>monik</em> biçimde (yani \(p\)’nin baş katsayısı \(1\) iken) okunan katsayıdır: \(H(p) = H_0 \frac{\prod(p-p_{\text{N}})}{\prod(p-p_{\text{P}})}\). Bu yüzden şık c)’de DC kazancı \(H(0) = -\frac{R_2}{R_1}\) iken, PN diyagramına yazılan \(H_0 = -\frac{1}{R_1 C}\)’dir! İkisini karıştırma!
  </div>
</div>

<!-- AUFGABE 2.11 (2. MERTEBE MFB AKTİF FİLTRE — 11 DENKLEMLİ TAM ANALİZ + PDF ERRATA) -->
<div class="aufgabe-card" id="a2-11">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.11 — 2. Mertebe MFB Aktif Alçak Geçiren Filtre (11 Denklemli Tam Analiz &amp; PDF Düzeltme Notu)</div>
    <span class="page-ref">Aufgaben: PDF s. 14 (S. 8) • Lösung: PDF s. 52–53 (S. 46–47)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Gösterilen 2. mertebe aktif filtrenin (<span class="de-term" data-tr="Çoklu geri beslemeli filtre (Multiple Feedback): İki ayrı geri besleme yolu (R ve C₂) kullanarak bobinsiz 2. mertebe filtre üreten topoloji">Multiple-Feedback / MFB-Filter 2. Ordnung</span>) Laplace transfer fonksiyonu \(H(p) = \frac{U_2(p)}{U_0(p)}\)’yi belirleyiniz. İşlemsel yükselteç ideal kabul edilmektedir (\(R_{\text{i}} \to \infty\), \(R_{\text{a}} \to 0\), \(v_0 \to \infty\)).
  </div>

  <!-- SVG: AUFGABE 2.11 MFB CIRCUIT (PDF s. 52) -->
  <div class="diagram-box">
    <svg viewBox="0 0 680 250" width="660" height="242" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="u2-arr211" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="u2-arr211c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--accent-cyan)"/>
        </marker>
        <marker id="u2-arr211a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--accent-amber)"/>
        </marker>
      </defs>
      <rect x="6" y="6" width="668" height="238" rx="10" fill="var(--surface-alt)" stroke="var(--border)"/>
      <text x="340" y="25" text-anchor="middle" font-size="11.8" font-weight="800" fill="var(--rwth-blue)">Aufgabe 2.11 — 2. Mertebe MFB Aktif Filtre (Akım &amp; Gerilim Yönleri PDF s. 52 ile Birebir)</text>

      <!-- Source U0(p) -->
      <circle cx="54" cy="175" r="16" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="54" y1="159" x2="54" y2="191" stroke="var(--text)" stroke-width="1.3"/>
      <line x1="54" y1="138" x2="54" y2="159" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="54" y1="191" x2="54" y2="218" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="80" y1="156" x2="80" y2="194" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#u2-arr211)"/>
      <text x="86" y="179" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">U₀(p)</text>

      <!-- Left horizontal R and I1(p) -->
      <line x1="54" y1="138" x2="96" y2="138" stroke="var(--text)" stroke-width="1.8"/>
      <rect x="96" y="129" width="52" height="18" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="122" y="123" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="148" y1="138" x2="220" y2="138" stroke="var(--text)" stroke-width="1.8"/>
      <!-- I1 arrow -->
      <line x1="156" y1="138" x2="188" y2="138" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#u2-arr211c)"/>
      <text x="174" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">I₁(p)</text>

      <!-- Central Node K (x=220, y=138) -->
      <circle cx="220" cy="138" r="4" fill="var(--accent-amber)"/>
      <text x="206" y="153" text-anchor="end" font-size="9.5" font-weight="800" fill="var(--accent-amber)">Düğüm K</text>

      <!-- Branch DOWN: C1 and I4(p) -->
      <line x1="220" y1="138" x2="220" y2="174" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="220" y1="147" x2="220" y2="167" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#u2-arr211c)"/>
      <text x="230" y="162" font-size="10" font-weight="800" fill="var(--accent-cyan)">I₄(p)</text>
      <line x1="203" y1="174" x2="237" y2="174" stroke="var(--accent-cyan)" stroke-width="2.6"/>
      <line x1="203" y1="184" x2="237" y2="184" stroke="var(--accent-cyan)" stroke-width="2.6"/>
      <text x="242" y="184" font-size="11" font-weight="800" fill="var(--accent-cyan)">C₁</text>
      <line x1="220" y1="184" x2="220" y2="218" stroke="var(--text)" stroke-width="1.8"/>

      <!-- Branch UP: Feedback R and I2(p) to output -->
      <line x1="220" y1="138" x2="220" y2="108" stroke="var(--text)" stroke-width="1.8"/>
      <rect x="211" y="64" width="18" height="44" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="203" y="90" text-anchor="end" font-size="11" font-weight="800" fill="var(--rwth-blue)">R</text>
      <polyline points="220,64 220,44 550,44 550,154" fill="none" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="252" y1="44" x2="296" y2="44" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#u2-arr211c)"/>
      <text x="275" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">I₂(p)</text>

      <!-- Branch RIGHT: Second horizontal R and I3(p) -->
      <line x1="220" y1="138" x2="286" y2="138" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="236" y1="138" x2="268" y2="138" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#u2-arr211c)"/>
      <text x="253" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">I₃(p)</text>
      <rect x="286" y="129" width="52" height="18" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="312" y="123" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="338" y1="138" x2="438" y2="138" stroke="var(--text)" stroke-width="1.8"/>

      <!-- Branch UP from OpAmp minus node (x=384, y=138): C2 (carries I3 since Ri -> inf!) -->
      <circle cx="384" cy="138" r="3" fill="var(--text)"/>
      <line x1="384" y1="138" x2="384" y2="100" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="367" y1="100" x2="401" y2="100" stroke="var(--accent-cyan)" stroke-width="2.6"/>
      <line x1="367" y1="90" x2="401" y2="90" stroke="var(--accent-cyan)" stroke-width="2.6"/>
      <text x="360" y="99" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-cyan)">C₂</text>
      <polyline points="384,90 384,44" fill="none" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="384" cy="44" r="3" fill="var(--text)"/>
      <text x="412" y="76" font-size="9.2" font-weight="700" fill="var(--text-muted)">(I₃ buradan akar)</text>

      <!-- OpAmp triangle -->
      <polygon points="438,122 438,186 516,154" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="448" y="143" font-size="14" font-weight="900" fill="var(--rwth-blue)">−</text>
      <text x="447" y="176" font-size="13" font-weight="900" fill="var(--rwth-blue)">+</text>
      <!-- + terminal grounded -->
      <polyline points="438,170 384,170 384,218" fill="none" stroke="var(--text)" stroke-width="1.8"/>
      <!-- U1(p) arrow -->
      <line x1="384" y1="143" x2="384" y2="165" stroke="var(--accent-amber)" stroke-width="1.8" marker-end="url(#u2-arr211a)"/>
      <text x="394" y="158" font-size="10.2" font-weight="800" fill="var(--accent-amber)">U₁(p)→0</text>

      <!-- Output node & U2(p) -->
      <circle cx="550" cy="154" r="3.2" fill="var(--text)"/>
      <line x1="516" y1="154" x2="594" y2="154" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="594" cy="154" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Ground rail -->
      <line x1="54" y1="218" x2="594" y2="218" stroke="var(--text)" stroke-width="1.8"/>
      <circle cx="594" cy="218" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.8"/>
      <!-- Ground symbol -->
      <line x1="480" y1="218" x2="480" y2="229" stroke="var(--text)" stroke-width="1.8"/>
      <line x1="470" y1="229" x2="490" y2="229" stroke="var(--text)" stroke-width="2"/>
      <line x1="474" y1="234" x2="486" y2="234" stroke="var(--text)" stroke-width="1.6"/>
      <!-- U2 arrow -->
      <line x1="594" y1="164" x2="594" y2="208" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#u2-arr211)"/>
      <text x="604" y="191" font-size="11" font-weight="800" fill="var(--rwth-blue)">U₂(p)</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.11 (PDF s. 52): OpAmp girişine akım girmediği için \(I_3(p)\) akımının tamamı \(C_2\) üzerinden çıkış düğümüne gider; orta düğüm K’da \(I_1 = I_2 + I_3 + I_4\) geçerlidir.</div>
  </div>

  <!-- 11 DENKLEMLİ ADIM ADIM ÇÖZÜM STEPPER'I (PDF s. 53 İLE BİREBİR) -->
  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter" style="font-size:13px;font-weight:700;color:var(--rwth-blue)">Adım 1 / 5</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım →</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Kirchhoff Çevre ve Düğüm Denklemleri (1) – (6) (PDF s. 53)">
      <p>Devredeki tüm elemanları Laplace empedanslarıyla (\(R\), \(\frac{1}{pC_1}\), \(\frac{1}{pC_2}\)) yazarak 6 temel Kirchhoff denklemini kuralım:</p>
      \[ \begin{aligned} (1)\quad &\text{Giriş çevresi (}U_0 \to R \to C_1\text{):} & U_0(p) &= R I_1(p) + \frac{1}{pC_1}I_4(p) \\ (2)\quad &\text{OpAmp geri besleme çevresi (}U_1 \to C_2 \to U_2\text{):} & U_1(p) &= \frac{1}{pC_2}I_3(p) + U_2(p) \\ (3)\quad &\text{OpAmp giriş çevresi (}C_1 \to R \to U_1\text{):} & \frac{1}{pC_1}I_4(p) &= R I_3(p) + U_1(p) \\ (4)\quad &\text{Orta düğüm K (KCL):} & I_1(p) &= I_2(p) + I_3(p) + I_4(p) \\ (5)\quad &\text{Dış çevre (}U_0 \to R \to R_{\text{üst}} \to U_2\text{):} & U_0(p) &= R I_1(p) + R I_2(p) + U_2(p) \\ (6)\quad &\text{Giriş–OpAmp çevresi (}U_0 \to R \to R \to U_1\text{):} & U_0(p) &= R I_1(p) + R I_3(p) + U_1(p) \end{aligned} \]
      <div class="why-note"><strong>Neden (2)’de \(C_2\) üzerinden \(I_3(p)\) geçiyor?</strong> İdeal OpAmp’ın giriş direnci \(R_{\text{i}} \to \infty\) olduğundan <code>−</code> ucuna hiç akım girmez; dolayısıyla ikinci \(R\) direncinden gelen \(I_3(p)\) akımının %100’ü yukarı dönüp \(C_2\) üzerinden çıkışa akar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Denklemler (7) – (10): Tüm Akımları [U₁(p) − U₂(p)] Cinsinden Yazma">
      <p><strong>Denklem (7):</strong> (5) ve (6) denklemlerinin sol tarafları aynı \(U_0(p)\) olduğundan sağ taraflarını eşitleyip her iki yandan \(R I_1(p)\)’yi düşelim:</p>
      \[ R I_2(p) + U_2(p) = R I_3(p) + U_1(p) \qquad (7) \]
      <p><strong>Denklem (8):</strong> (2)’den \(I_3(p)\)’yi yalnız bırakalım (iki tarafı \(pC_2\) ile çarparak):</p>
      \[ \frac{1}{pC_2}I_3(p) = U_1(p) - U_2(p) \implies I_3(p) = pC_2\big[U_1(p) - U_2(p)\big] \qquad (8) \]
      <p><strong>Denklem (9):</strong> (3)’te iki tarafı \(pC_1\) ile çarpıp (8)’deki \(I_3(p)\)’yi yerine koyalım:</p>
      \[ I_4(p) = pC_1 R I_3(p) + pC_1 U_1(p) = p^2 C_1 C_2 R\big[U_1(p) - U_2(p)\big] + pC_1 U_1(p) \qquad (9) \]
      <p><strong>Denklem (10):</strong> (7)’den \(I_2(p)\)’yi çekip (8)’i yerine koyalım:</p>
      \[ \begin{aligned} R I_2(p) &= R I_3(p) + \big[U_1(p) - U_2(p)\big] \\ \implies I_2(p) &= I_3(p) + \frac{1}{R}\big[U_1(p) - U_2(p)\big] = pC_2\big[U_1(p) - U_2(p)\big] + \frac{1}{R}\big[U_1(p) - U_2(p)\big] \\ &= \left(pC_2 + \frac{1}{R}\right)\big[U_1(p) - U_2(p)\big] \qquad (10) \end{aligned} \]
      <div class="why-note"><strong>Stratejiyi gördün mü?</strong> Artık \(I_2, I_3, I_4\) akımlarının üçü de tamamen gerilimler (\(U_1, U_2\)) cinsinden yazıldı; bir sonraki adımda bunları düğüm denklemi (4)’e koyunca \(I_1\) de çıkacak!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Denklem (11): (8), (9), (10)’u Düğüm Denklemi (4)’e Yerleştirme">
      <p>KCL denklemi \(I_1(p) = I_2(p) + I_3(p) + I_4(p)\) içine (10), (8) ve (9)’u yazıp \([U_1(p) - U_2(p)]\) ortak parantezine alalım:</p>
      \[ \begin{aligned} I_1(p) &= \underbrace{\left(pC_2 + \frac{1}{R}\right)\big[U_1 - U_2\big]}_{I_2} + \underbrace{pC_2\big[U_1 - U_2\big]}_{I_3} + \underbrace{p^2 C_1 C_2 R\big[U_1 - U_2\big] + pC_1 U_1}_{I_4} \\ &= \left(pC_2 + pC_2 + \frac{1}{R} + p^2 C_1 C_2 R\right)\big[U_1(p) - U_2(p)\big] + pC_1 U_1(p) \\ &= \left(2pC_2 + \frac{1}{R} + p^2 C_1 C_2 R\right)\big[U_1(p) - U_2(p)\big] + pC_1 U_1(p) \qquad (11) \end{aligned} \]
      <div class="why-note"><strong>Kontrol:</strong> Parantez içinde iki adet \(pC_2\) terimi toplandığı için \(2pC_2\) elde edildi; diğer terimler \(\frac{1}{R}\) ve \(p^2 C_1 C_2 R\) aynen kaldı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — (9) ve (11)’i Giriş Çevresi (1)’e Yerleştirme ve İdeal OpAmp (U₁ = 0)">
      <p>Giriş çevresi (1): \(U_0(p) = R I_1(p) + \frac{1}{pC_1}I_4(p)\). İki terimi ayrı ayrı çarpıp yazalım:</p>
      <ul>
        <li>\(R I_1(p) = \left(2pC_2 R + 1 + p^2 C_1 C_2 R^2\right)\big[U_1(p) - U_2(p)\big] + pRC_1 U_1(p)\)</li>
        <li>\(\frac{1}{pC_1}I_4(p) = \frac{1}{\cancel{pC_1}}\Big[\cancel{pC_1}\,pC_2 R\big[U_1(p) - U_2(p)\big] + \cancel{pC_1}\,U_1(p)\Big] = pC_2 R\big[U_1(p) - U_2(p)\big] + U_1(p)\)</li>
      </ul>
      <p>İkisini toplayarak \(U_0(p)\)’yi elde ederiz:</p>
      \[ U_0(p) = \left(2pC_2 R + 1 + p^2 C_1 C_2 R^2\right)\big[U_1(p) - U_2(p)\big] + pRC_1 U_1(p) + pC_2 R\big[U_1(p) - U_2(p)\big] + U_1(p) \]
      <p>Şimdi <strong>ideal OpAmp koşulunu</strong> (\(v_0 \to \infty \implies U_1(p) = 0\)) uygularız! \(U_1(p)\) içeren bağımsız terimler sıfırlanır ve \([U_1(p) - U_2(p)] = -U_2(p)\) olur:</p>
      \[ \begin{aligned} U_0(p) &= -\left(2pC_2 R + 1 + p^2 C_1 C_2 R^2\right)U_2(p) - pC_2 R\,U_2(p) \\ &= -\left(p^2 C_1 C_2 R^2 + 3pC_2 R + 1\right)U_2(p) \end{aligned} \]
      <p>\(2pC_2 R + pC_2 R = 3pC_2 R\) birleşti! Buradan \(\frac{U_0(p)}{U_2(p)} = \frac{1}{H(p)}\) yazılır:</p>
      \[ \frac{U_0(p)}{U_2(p)} = \frac{1}{H(p)} = -\big(p^2 C_1 C_2 R^2 + 3pC_2 R + 1\big) \]
      <div class="why-note"><strong>Neden \(U_1(p) = 0\) koydular?</strong> İdeal OpAmp’ta çıkış gerilimi sonlu ve açık çevrim kazancı \(v_0 \to \infty\) olduğundan \(U_1(p) = \frac{U_2(p)}{v_0} \to 0\) olur.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Monik Standart 2. Mertebe Biçimine Getirme (Nihai Sonuç)">
      <p>Paydadaki \(p^2\)’nin katsayısını \(1\) yapmak için pay ve paydayı \(C_1 C_2 R^2\)’ye böleriz:</p>
      \[ H(p) = \frac{U_2(p)}{U_0(p)} = -\frac{1}{p^2 C_1 C_2 R^2 + 3pC_2 R + 1} = \boxed{-\frac{1}{C_1 C_2 R^2}\cdot\frac{1}{p^2 + \frac{3}{C_1 R}p + \frac{1}{C_1 C_2 R^2}}} \]
      <p>Paydadaki sadeleştirme kontrolü: \(\frac{3pC_2 R}{C_1 C_2 R^2} = \frac{3\cancel{C_2}\cancel{R}}{C_1\cancel{C_2} R^{\cancel{2}}}p = \frac{3}{C_1 R}p\) ✓!</p>
      <div class="why-note"><strong>Bobinsiz 2. mertebe alçak geçiren!</strong> Payda yapısı Aufgabe 2.8’deki \(RLC\) filtresi \(p^2 + \frac{1}{T}p + \omega_0^2\) ile birebir aynıdır (\(\omega_0^2 = \frac{1}{C_1 C_2 R^2}\) ve \(\frac{1}{T} = \frac{3}{C_1 R}\)) — üstelik ağır ve pahalı bir bobin \(L\) kullanmadan sadece \(R, C_1, C_2\) ve bir OpAmp ile gerçeklenmiştir!</div>
    </div>
  </div>

  <!-- PDF s. 53 BASKI HATALARI KLAUSUR-TİPP KUTUSU -->
  <div class="trap-box">
    <strong>🚨 Önemli Klausur-Tipp — Resmi Çözüm PDF’indeki (s. 53 / Kitap S. 47) İki Küçük Baskı Hatası:</strong>
    Resmi IENT çözüm föyü S. 47’yi (PDF s. 53) çalışırken kafan karışmasın diye iki küçük dizgi hatasını nazikçe not edelim (nihai sonuç tamamen doğrudur!):
    <ol>
      <li><strong>Denklem (8):</strong> PDF’te \(I_3(p) = pC_2(p)[U_1(p)-U_2(p)]\) şeklinde fazladan bir <code>(p)</code> basılmıştır; \(C_2\) sabit bir kapasitans olduğundan doğrusu <strong>\(I_3(p) = pC_2[U_1(p)-U_2(p)]\)</strong>’dir.</li>
      <li><strong><code>mit (9),(11) in (1):</code> satırı:</strong> PDF’te eşitliğin sol tarafına sehven <code>U₁(p) = ...</code> yazılmıştır; hâlbuki (1) numaralı denklemin sol tarafı <strong>\(U_0(p)\)</strong>’dir! Zaten hemen bir alt satırda doğru biçimde \(\frac{U_0(p)}{U_2(p)}\) alınarak hatasız nihai sonuca ulaşılmıştır.</li>
    </ol>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Klausur-Turbo (3 Satırlık Düğüm Potansiyeli Sağlaması) &amp; Fiziksel Kontrol</div>
    <p><strong>1) 3 Satırda Düğüm Analizi (Sınavda zaman kazanma yöntemi):</strong> En baştan sanal toprak \(U_1(p) = 0\) koy ve orta düğüm K’nın potansiyeline \(U_{\text{K}}\) de:
      <br />• <code>−</code> düğümünde KCL: \(\frac{U_{\text{K}} - 0}{R} + pC_2(0 - U_2) = 0\) değil, giren = çıkan: \(\frac{U_{\text{K}}}{R} = -pC_2 U_2 \implies U_{\text{K}} = -pRC_2 U_2\).
      <br />• K düğümünde KCL: \(\frac{U_0 - U_{\text{K}}}{R} = \frac{U_{\text{K}} - U_2}{R} + \frac{U_{\text{K}}}{R} + pC_1 U_{\text{K}} \implies U_0 = (3 + pRC_1)U_{\text{K}} - U_2\).
      <br />• \(U_{\text{K}}\)’yi yerleştir: \(U_0 = \big[-(3 + pRC_1)pRC_2 - 1\big]U_2 = -\big(p^2 C_1 C_2 R^2 + 3pC_2 R + 1\big)U_2\) ✓ — 11 denklemle birebir aynı sonuç!</p>
    <p><strong>2) Sınır frekansları ve kararlılık:</strong> DC’de (\(p=0\)) kondansatörler açık devredir, \(U_{\text{K}} = 0\) olur ve devre \(Z_1=R, Z_2=R\) tersleyen yükseltece döner \(\implies H(0) = -1\) (formülümüz de \(-\frac{1}{1} = -1\) veriyor ✓). Yüksek frekansta (\(p\to\infty\)) kondansatörler kısa devre yapar \(\implies H(\infty) = 0\) ✓. Paydadaki tüm katsayılar \((1,\, \frac{3}{C_1 R},\, \frac{1}{C_1 C_2 R^2}) > 0\) olduğundan tüm kutuplar sol yarı düzlemdedir \(\implies\) daima BIBO-kararlı ✓!</p>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU 11 -->
<div class="practice-card" id="p2-11">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu 11 (Soru Tipi 11 — Aktif Bant Geçiren + MFB Butterworth Boyutlandırması)</div>
    <span class="badge purple">1'e 1 Sınav Pratiği</span>
  </div>
  <p><strong>Bölüm A (Aktif Bant Geçiren):</strong> Tersleyen bir ideal OpAmp devresinde giriş empedansı seri \(R_1\) ve \(C_1\) (\(Z_1 = R_1 + \frac{1}{pC_1}\)), geri besleme empedansı paralel \(R_2\) ve \(C_2\) (\(Z_2 = R_2 \parallel C_2\)) olarak bağlanmıştır. \(H(p) = \frac{U_2(p)}{U_1(p)}\)’yi monik biçimde bulunuz; kutuplarını, sıfırını, \(H_0\)’ını, nedensel KB’sini ve filtre türünü belirleyiniz.</p>
  <p><strong>Bölüm B (Aufgabe 2.11 + 2.8b Birleşik Sınav Sorusu):</strong> Aufgabe 2.11’deki 2. mertebe MFB filtresinin kesim frekansı \(f_{\text{g}}\) olan bir <strong>2. mertebe Butterworth alçak geçiren filtresi</strong> olması için \(\frac{C_1}{C_2}\) oranı kaç olmalıdır? \(R = 10\,\text{k}\Omega\) ve \(f_{\text{g}} = 1\,\text{kHz}\) için \(C_1\) ve \(C_2\) değerlerini nF cinsinden hesaplayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> Bölüm A’da \(Z_1 = \frac{1+pR_1 C_1}{pC_1}\) ve \(Z_2 = \frac{R_2}{1+pR_2 C_2}\) yazıp \(H(p) = -Z_2/Z_1\) uygula. Bölüm B’de 2.11 paydası \(p^2 + \frac{3}{C_1 R}p + \frac{1}{C_1 C_2 R^2}\) ile Butterworth paydası \(p^2 + \sqrt{2}\omega_{\text{g}}p + \omega_{\text{g}}^2\)’yi eşitle!</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> Bölüm B’de \(\omega_{\text{g}} = \frac{1}{R\sqrt{C_1 C_2}}\) bağıntısını \(\frac{3}{C_1 R} = \sqrt{2}\omega_{\text{g}}\) eşitliğine yerleştir ve iki tarafın karesini al — \(R\) tamamen sadeleşecek!</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: Bölüm A’da \(H_0 = -\frac{1}{R_1 C_2}\), sıfır \(p=0\), kutuplar \(-\frac{1}{R_1 C_1}\) ve \(-\frac{1}{R_2 C_2}\) (Aktif Bandpass!). Bölüm B’de \(\frac{C_1}{C_2} = \frac{9}{2} = 4{,}5\), \(C_1 \approx 33{,}76\,\text{nF}\) ve \(C_2 \approx 7{,}50\,\text{nF}\) çıkar!</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A:</strong></p>
      \[ Z_1 = \frac{1 + pR_1 C_1}{pC_1}, \qquad Z_2 = \frac{1}{\frac{1}{R_2} + pC_2} = \frac{R_2}{1 + pR_2 C_2} \]
      \[ H(p) = -\frac{Z_2}{Z_1} = -\frac{pR_2 C_1}{(1 + pR_1 C_1)(1 + pR_2 C_2)} = -\frac{pR_2 C_1}{R_1 C_1 R_2 C_2\left(p + \frac{1}{R_1 C_1}\right)\left(p + \frac{1}{R_2 C_2}\right)} = \boxed{-\frac{1}{R_1 C_2}\cdot\frac{p}{\left(p + \frac{1}{R_1 C_1}\right)\left(p + \frac{1}{R_2 C_2}\right)}} \]
      <ul>
        <li><strong>Sıfır:</strong> \(p_{\text{N1}} = 0\) • <strong>Kutuplar:</strong> \(p_{\text{P1}} = -\frac{1}{R_1 C_1},\; p_{\text{P2}} = -\frac{1}{R_2 C_2}\) • <strong>\(H_0 = -\frac{1}{R_1 C_2}\)</strong>.</li>
        <li><strong>Nedensel KB:</strong> \(\operatorname{Re}\{p\} > \max\!\left(-\frac{1}{R_1 C_1},\, -\frac{1}{R_2 C_2}\right)\) (BIBO-kararlı ✓).</li>
        <li><strong>Filtre türü:</strong> \(H(0) = 0\) ve \(H(\infty) = 0\) olduğundan <strong>Aktif Bant Geçiren Filtre (<em>Aktiver Bandpass</em>)</strong>!</li>
      </ul>

      <p><strong>Bölüm B:</strong> Aufgabe 2.11 paydası ile 2. mertebe Butterworth paydasını eşitleyelim:</p>
      \[ (1)\quad \omega_{\text{g}}^2 = \frac{1}{C_1 C_2 R^2} \implies \omega_{\text{g}} R = \frac{1}{\sqrt{C_1 C_2}}, \qquad\qquad (2)\quad \frac{3}{C_1 R} = \sqrt{2}\omega_{\text{g}} \implies \frac{3}{C_1} = \sqrt{2}\omega_{\text{g}} R \]
      <p>(1)’i (2)’ye yerleştirip karesini alalım:</p>
      \[ \frac{3}{C_1} = \frac{\sqrt{2}}{\sqrt{C_1 C_2}} \implies \frac{9}{C_1^2} = \frac{2}{C_1 C_2} \implies \boxed{\frac{C_1}{C_2} = \frac{9}{2} = 4{,}5} \]
      <p>Sayısal değerler (\(R = 10^4\,\Omega\), \(\omega_{\text{g}} = 2\pi\cdot 10^3\,\text{rad/s} \approx 6283{,}19\,\text{rad/s}\)):</p>
      \[ C_1 = \frac{3}{\sqrt{2}\,\omega_{\text{g}} R} = \frac{3}{\sqrt{2}\cdot 2\pi\cdot 10^3\cdot 10^4}\,\text{F} \approx \boxed{33{,}76\,\text{nF}}, \qquad C_2 = \frac{C_1}{4{,}5} = \frac{2}{9}C_1 \approx \boxed{7{,}50\,\text{nF}} \]
      <p><em>Kontrol:</em> \(f_{\text{g}} = \frac{1}{2\pi R\sqrt{C_1 C_2}} = \frac{1}{2\pi\cdot 10^4\cdot \sqrt{33{,}76\cdot 7{,}50}\cdot 10^{-9}} \approx 1000\,\text{Hz}\) ✓!</p>
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end"><button type="button" class="done-toggle" data-done="sec-u-kap2">✓ Kapitel 2 Übung Tamamlandı</button></div>
`;
