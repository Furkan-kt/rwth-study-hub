window.UEBUNG_SECTIONS = window.UEBUNG_SECTIONS || {};

window.UEBUNG_SECTIONS['sec-u-kap4a'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📘 Kapitel 4A • Aufgabe 4.1 – 4.13</span>
    <span class="hero-tag">📄 PDF S. 21–23 (Kitap S. 15–17)</span>
    <span class="hero-tag">✅ Çözüm PDF S. 61–65 (Kitap S. 55–59)</span>
    <span class="hero-tag">🎯 Soru Tipi 17 – 20 (4 Özgün Pratik)</span>
  </div>
  <h1>Kapitel 4A — Abtastung (Örnekleme), Zaman-Ayrık Sinyaller, FIR/IIR &amp; DTFT</h1>
  <p>Sürekli analog dünyadan bilgisayarın anladığı ayrık sayılar dünyasına geçişi sıfır ön bilgiyle kuruyoruz: ideal örneklemenin neden zamanla değişen olduğu, <em>Aliasing</em> (spektral örtüşme) ve sonlu eğimli filtre tasarımı, <em>Treppenkurve</em> (basamak eğrisi) denkleştirmesi, 10 şıklı ayrık rampa dönüşümleri, ayrık konvolüsyon, fark denklemleriyle FIR/IIR blokları ve 9 şıklı <em>Zeitdiskrete Fourier-Transformation</em> (DTFT) ispatları.</p>
</div>

<div class="sub-jump" aria-label="Aufgabe hızlı erişim">
  <a href="#a4-1">4.1</a>
  <a href="#a4-2">4.2</a>
  <a href="#a4-3">4.3</a>
  <a href="#a4-4">4.4</a>
  <a href="#a4-5">4.5</a>
  <a href="#st17-pratik">★ Pratik 17</a>
  <a href="#a4-6">4.6 (a–j)</a>
  <a href="#a4-7">4.7</a>
  <a href="#a4-9">4.9</a>
  <a href="#st18-pratik">★ Pratik 18</a>
  <a href="#a4-8">4.8</a>
  <a href="#a4-10">4.10</a>
  <a href="#a4-11">4.11</a>
  <a href="#a4-12">4.12</a>
  <a href="#st19-pratik">★ Pratik 19</a>
  <a href="#a4-13">4.13 (a–i)</a>
  <a href="#st20-pratik">★ Pratik 20</a>
</div>

<!-- SIFIR ÖN BİLGİ TEMELİ, KISALTMALAR, SEMBOL TABLOSU & ZİHİN HARİTASI -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧭 Başlamadan Önce: Sıfır Ön Bilgi Temeli, Kısaltmalar &amp; Semboller</div>
      <div style="font-size:13px;color:var(--text-muted)">Kapitel 4A boyunca karşılaşacağın her terim, kısaltma ve matematik kuralı ilk kez görüyormuşsun gibi burada tanımlanır.</div>
    </div>
    <span class="page-ref">Hazırlık • Sıfır Ön Bilgi</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🎬 Gündelik Benzetme: Sürekli Video Yerine Fotoğraf Kareleri Çekmek</div>
    <p>Gerçek hayattaki bir ses dalgası veya elektrik gerilimi \(s(t)\), zamanın her kesirli anında bir değere sahiptir (sonsuz veri). Bir bilgisayar sonsuz veriyi saklayamadığı için her \(T\) saniyede bir "fotoğraf" çeker: \(s(0), s(T), s(2T), \dots\). Bu işleme <span class="de-term" data-tr="Örnekleme — sürekli sinyalin eşit zaman aralıklarıyla anlık değerlerinin alınması">Abtastung</span> denir. Yeterince sık fotoğraf çekersek (Nyquist hızından hızlı), arada kalan tüm anları matematiksel olarak <strong>sıfır kayıpla</strong> geri oluşturabiliriz; çok yavaş çekersek dönen bir araba tekerleğinin filmde geri dönüyormuş gibi görünmesine benzeyen <span class="de-term" data-tr="Spektral örtüşme — yetersiz örnekleme nedeniyle yüksek frekansların sahte düşük frekanslara bürünmesi">Aliasing</span> oluşur!</p>
  </div>

  <h3>1) Bu Bölümde Geçen Tüm Kısaltmaların Açılımı</h3>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>ET3</strong> — <em>Grundgebiete der Elektrotechnik 3</em> (Elektrik Mühendisliğinin Temel Alanları 3: Sinyaller ve Sistemler)</div>
    <div class="abbr-chip"><strong>IENT</strong> — <em>Institut für Nachrichtentechnik</em> (RWTH Aachen İletişim Mühendisliği Enstitüsü)</div>
    <div class="abbr-chip"><strong>LTI</strong> — <em>Linear Time-Invariant / Linear und zeitinvariant</em> (Sürekli zamanda doğrusal ve zamanla değişmez sistem)</div>
    <div class="abbr-chip"><strong>LSI</strong> — <em>Linear Shift-Invariant / Linear und schiebeinvariant</em> (Ayrık zamanda doğrusal ve kaymaya değişmez sistem)</div>
    <div class="abbr-chip"><strong>TP</strong> — <em>Tiefpass</em> (Alçak geçiren filtre — yalnızca düşük frekansları geçirir)</div>
    <div class="abbr-chip"><strong>ZOH</strong> — <em>Zero-Order Hold / Halteglied nullter Ordnung</em> (Sıfırıncı derece tutucu; her örneği \(T\) boyunca sabit tutarak basamak eğrisi üretir)</div>
    <div class="abbr-chip"><strong>FIR</strong> — <em>Finite Impulse Response</em> (Sonlu darbe cevaplı ayrık filtre — geri beslemesi yoktur)</div>
    <div class="abbr-chip"><strong>IIR</strong> — <em>Infinite Impulse Response</em> (Sonsuz darbe cevaplı ayrık filtre — çıkıştan girişe geri beslemesi vardır)</div>
    <div class="abbr-chip"><strong>DTFT</strong> — <em>Discrete-Time Fourier Transform / Zeitdiskrete Fourier-Transformation</em> (Zaman-ayrık dizilerin 1-periyodik sürekli frekans spektrumu)</div>
    <div class="abbr-chip"><strong>FT</strong> — <em>Fourier-Transformation</em> (Sürekli zamanlı sinyalin frekans spektrumuna dönüşümü)</div>
    <div class="abbr-chip"><strong>BIBO</strong> — <em>Bounded-Input Bounded-Output / Amplitudenstabilität</em> (Her sınırlı girişe sınırlı çıkış veren sistem kararlılığı)</div>
    <div class="abbr-chip"><strong>SI</strong> — <em>Système International d'Unités</em> (Uluslararası Birim Sistemi: saniye \(\mathrm{s}\), Hertz \(\mathrm{Hz}=1/\mathrm{s}\))</div>
  </div>

  <h3>2) Kullanacağımız 4 Temel Matematik Aracı (Sıfırdan)</h3>
  <div class="grid-2">
    <div class="formula-card">
      <h4>Araç A: \(\operatorname{rect}(x)\) ve RWTH \(\operatorname{si}(x)\) Tanımları</h4>
      \[ \operatorname{rect}(x) = \begin{cases} 1, & |x| &lt; \frac{1}{2} \\ 0, & |x| &gt; \frac{1}{2} \end{cases}, \qquad \operatorname{si}(x) := \frac{\sin(x)}{x} \]
      <p><strong>Kritik RWTH Notasyonu:</strong> RWTH ET3 dersinde \(\operatorname{si}(x)\) fonksiyonunda <strong>\(\pi\) gizli değildir</strong>! \(\operatorname{si}(0)=1\) ve ilk sıfırları \(x = \pm\pi\) noktasındadır. Dikdörtgen-si Fourier çifti: \(\operatorname{rect}\!\left(\frac{t}{T}\right) \fcorr T\operatorname{si}(\pi f T)\) ve \(2f_{\mathrm{g}}\operatorname{si}(2\pi f_{\mathrm{g}} t) \fcorr \operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right)\).</p>
    </div>
    <div class="formula-card">
      <h4>Araç B: Sürekli \(\delta(t)\) ile Ayrık \(\delta(n)\) Farkı</h4>
      \[ \delta(n) = \begin{cases} 1, & n = 0 \\ 0, & n \neq 0 \end{cases}, \qquad \varepsilon(n) = \begin{cases} 1, & n \ge 0 \\ 0, & n &lt; 0 \end{cases} \]
      <p>Sürekli \(\delta(t)\) sonsuz yüksekliğe ve \(1/\mathrm{s}\) birimine sahip bir dağılımdır; integral içinde değer çeker. Ayrık \(\delta(n)\) ise sadece \(n=0\) indeksinde \(1\), diğer tam sayılarda \(0\) olan sıradan bir dizidir! Ayrıca her \(n \in \mathbb{Z}\) için \(\varepsilon(n) = \delta(n) + \varepsilon(n-1)\) bağıntısı altın değerindedir.</p>
    </div>
    <div class="formula-card">
      <h4>Araç C: Euler Özdeşlikleri (Kosinüs &amp; Sinüs)</h4>
      \[ \cos(\varphi) = \frac{e^{j\varphi} + e^{-j\varphi}}{2}, \qquad \sin(\varphi) = \frac{e^{j\varphi} - e^{-j\varphi}}{2j} \]
      <p>Burada \(j\) sanal birimdir (\(j^2 = -1\)). Ters çevirirsek: \(e^{j\varphi} + e^{-j\varphi} = 2\cos(\varphi)\) ve \(e^{j\varphi} - e^{-j\varphi} = 2j\sin(\varphi)\). Ayrıca \(|e^{\pm j\varphi}| = 1\) (birim çember üzerinde uzunluk daima 1) ve \(\frac{1}{-j} = \frac{j}{-j^2} = +j\) olur.</p>
    </div>
    <div class="formula-card">
      <h4>Araç D: Sonsuz Geometrik Seri (DTFT &amp; BIBO Temeli)</h4>
      \[ \sum_{k=0}^{\infty} q^k = 1 + q + q^2 + q^3 + \dots = \frac{1}{1 - q} \qquad \text{yalnızca } |q| &lt; 1 \text{ için!} \]
      <p>Toplam \(k=1\)'den başlarsa \(k=0\) terimi (\(q^0=1\)) eksiktir: \(\sum_{k=1}^{\infty} q^k = \frac{1}{1-q} - 1 = \frac{q}{1-q}\). Eğer \(|q| \ge 1\) ise terimler küçülmediği için toplam sonsuza ıraksar (yakınsamaz).</p>
    </div>
  </div>

  <h3>3) Bölüm Sembol Tablosu</h3>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca / İngilizce)</th><th>Türkçe Anlamı</th><th>Birimi (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td>\(s(t),\, g(t)\)</td><td>Eingangs- / Ausgangssignal</td><td>Sürekli zamanlı giriş / çıkış sinyali</td><td>\(\mathrm{V}\) veya boyutsuz</td></tr>
        <tr><td>\(T\)</td><td>Abtastperiode / Abtastintervall</td><td>İki ardışık örnek arasındaki zaman aralığı</td><td>\(\mathrm{s}\)</td></tr>
        <tr><td>\(r = 1/T\)</td><td>Abtastrate / Abtastfrequenz</td><td>Saniyede alınan örnek sayısı (örnekleme hızı)</td><td>\(\mathrm{Hz} = \mathrm{s}^{-1}\)</td></tr>
        <tr><td>\(r_{\mathrm{N}} = 2f_{\mathrm{g}}\)</td><td>Nyquist-Rate</td><td>Örtüşmesiz örnekleme için alt sınır Nyquist hızı</td><td>\(\mathrm{Hz}\)</td></tr>
        <tr><td>\(f,\, F,\, f_{\mathrm{g}}\)</td><td>Frequenz, Signalfrequenz, Grenzfrequenz</td><td>Sürekli frekans, kosinüs frekansı, kesim (bant) frekansı</td><td>\(\mathrm{Hz}\) (DTFT'de boyutsuz)</td></tr>
        <tr><td>\(s_{\mathrm{a}}(t),\, S_{\mathrm{a}}(f)\)</td><td>Abgetastetes Signal / Spektrum</td><td>Örneklenmiş sinyal ve onun periyodik frekans spektrumu</td><td>\(s_{\mathrm{a}}\): \(\mathrm{V}/\mathrm{s}\), \(S_{\mathrm{a}}\): \(\mathrm{V}\)</td></tr>
        <tr><td>\(s_{\mathrm{Tre}}(t),\, H_{\mathrm{R}}(f)\)</td><td>Treppenkurve / Rückkopplungsfilter</td><td>ZOH basamak eğrisi ve geri besleme denkleştirme bloğu</td><td>boyutsuz / sinyal birimi</td></tr>
        <tr><td>\(n,\, m,\, k \in \mathbb{Z}\)</td><td>Diskreter Zeitindex / Laufindex</td><td>Ayrık zaman tam sayı adım indisi</td><td>boyutsuz (tam sayı)</td></tr>
        <tr><td>\(s(n),\, h(n),\, g(n)\)</td><td>Eingangs-, Impulsantwort-, Ausgangsfolge</td><td>Ayrık giriş dizisi, birim darbe cevabı, çıkış dizisi</td><td>boyutsuz / örnek birimi</td></tr>
        <tr><td>\(\fcorr \;/\; \rcorr\)</td><td>Fourier-Korrespondenz</td><td>Zaman \(\to\) Frekans (\(\fcorr\)) ve Frekans \(\to\) Zaman (\(\rcorr\)) dönüşüm oku</td><td>operatör</td></tr>
      </tbody>
    </table>
  </div>

  <h3>4) Kapitel 4A Görsel Zihin Haritası (4 Soru Tipi Bağlantısı)</h3>
  <div class="diagram-box">
    <svg id="u4a-svg-mindmap" viewBox="0 0 820 215" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kapitel 4A Zihin Haritası">
      <rect x="6" y="6" width="808" height="203" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Arrows between boxes -->
      <line x1="196" y1="106" x2="218" y2="106" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <polygon points="222,106 214,101 214,111" fill="var(--rwth-blue)" />
      <line x1="398" y1="106" x2="420" y2="106" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <polygon points="424,106 416,101 416,111" fill="var(--accent-cyan)" />
      <line x1="600" y1="106" x2="622" y2="106" stroke="var(--accent-purple)" stroke-width="2.2" />
      <polygon points="626,106 618,101 618,111" fill="var(--accent-purple)" />

      <!-- Box 1: ST 17 -->
      <rect x="18" y="24" width="178" height="164" rx="10" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <rect x="18" y="24" width="178" height="30" rx="9" fill="var(--rwth-blue)" />
      <text x="107" y="43" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">ST 17 • Aufgabe 4.1–4.5</text>
      <text x="107" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">İdeal Örnekleme &amp; ZOH</text>
      <text x="28" y="94" font-size="10.5" fill="var(--text-muted)">• 4.1: Lineer ama LTI değil</text>
      <text x="28" y="112" font-size="10.5" fill="var(--text-muted)">• 4.2: r₁, r₂, r₃ &amp; r &gt; 2.2F</text>
      <text x="28" y="130" font-size="10.5" fill="var(--text-muted)">• 4.3: Sonlu eğim r=f₂+f_g</text>
      <text x="28" y="148" font-size="10.5" fill="var(--text-muted)">• 4.4: si(2πf_g t) r_N vs 2r_N</text>
      <text x="28" y="166" font-size="10.5" fill="var(--text-muted)">• 4.5: ZOH &amp; H_R = 1−si</text>

      <!-- Box 2: ST 18 -->
      <rect x="222" y="24" width="176" height="164" rx="10" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2" />
      <rect x="222" y="24" width="176" height="30" rx="9" fill="var(--accent-cyan)" />
      <text x="310" y="43" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">ST 18 • 4.6, 4.7, 4.9</text>
      <text x="310" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">Ayrık Sinyal &amp; Faltung</text>
      <text x="232" y="94" font-size="10.5" fill="var(--text-muted)">• 4.6 (a–j): 10 dönüşüm</text>
      <text x="232" y="112" font-size="10.5" fill="var(--text-muted)">  s(1−n), s(2n), s(n/2)</text>
      <text x="232" y="130" font-size="10.5" fill="var(--text-muted)">• 4.7: 2 dikdörtgen → yamuk</text>
      <text x="232" y="148" font-size="10.5" fill="var(--text-muted)">  M₁=2, M₂=5 (tepe 5)</text>
      <text x="232" y="166" font-size="10.5" fill="var(--text-muted)">• 4.9: Kaydırma g₁ = g₂</text>

      <!-- Box 3: ST 19 -->
      <rect x="424" y="24" width="176" height="164" rx="10" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="2" />
      <rect x="424" y="24" width="176" height="30" rx="9" fill="var(--accent-purple)" />
      <text x="512" y="43" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">ST 19 • 4.8, 4.10–4.12</text>
      <text x="512" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">FIR/IIR &amp; Ters Filtre</text>
      <text x="434" y="94" font-size="10.5" fill="var(--text-muted)">• 4.8: Gecikmeli akümülatör</text>
      <text x="434" y="112" font-size="10.5" fill="var(--text-muted)">• 4.10: IIR tersi = FIR!</text>
      <text x="434" y="130" font-size="10.5" fill="var(--text-muted)">• 4.11: 1. derece (1/4)^n ε(n)</text>
      <text x="434" y="148" font-size="10.5" fill="var(--text-muted)">• 4.12: FIR+IIR kaskad</text>
      <text x="434" y="166" font-size="10.5" fill="var(--text-muted)">  h(n) = 2^n[ε(n)+½ε(n−2)]</text>

      <!-- Box 4: ST 20 -->
      <rect x="626" y="24" width="176" height="164" rx="10" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2" />
      <rect x="626" y="24" width="176" height="30" rx="9" fill="var(--accent-green)" />
      <text x="714" y="43" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">ST 20 • Aufgabe 4.13</text>
      <text x="714" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">DTFT &amp; 9 Temel Kural</text>
      <text x="636" y="94" font-size="10.5" fill="var(--text-muted)">• 4.13 (a–d): δ, cos, sin</text>
      <text x="636" y="112" font-size="10.5" fill="var(--text-muted)">• 4.13 (e): Çift taraflı a^|n|</text>
      <text x="636" y="130" font-size="10.5" fill="var(--text-muted)">• 4.13 (f–g): 1 ± e^(−j2πf)</text>
      <text x="636" y="148" font-size="10.5" fill="var(--text-muted)">• 4.13 (h): n·s(n) ↔ (j/2π)S'</text>
      <text x="636" y="166" font-size="10.5" fill="var(--text-muted)">• 4.13 (i): Kaydırılmış üstel</text>
    </svg>
    <div class="diagram-caption">Şekil 0: Kapitel 4A yol haritası — Analog sinyali örneklemekle başlayıp ayrık filtreler ve DTFT spektrumuna ulaşıyoruz.</div>
  </div>
</div>

<!-- ====================================================================== -->
<!-- SORU TİPİ 17: AUFGABE 4.1 – 4.5 -->
<!-- ====================================================================== -->
<div class="rezept-box">
  <div class="rezept-title">🧪 SORU TİPİ 17 (Aufgabe 4.1 – 4.5) — Çözüm Tarifi (Rezept): İdeal Örnekleme, Aliasing, Sonlu Eğimli Filtre &amp; ZOH</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda \(s_{\mathrm{a}}(t) = s(t)\cdot \sum \delta(t-nT)\), örnekleme hızı \(r = 1/T\), Nyquist hızı \(r_{\mathrm{N}} = 2f_{\mathrm{g}}\), yeniden oluşturma filtresi \(H_{\mathrm{Rek}}(f)\) veya basamak eğrisi (<span class="de-term" data-tr="Basamak eğrisi — Sıfırıncı Derece Tutucu (ZOH) çıkışı">Treppenkurve</span>) \(s_{\mathrm{Tre}}(t)\) geçiyorsa bu tarif uygulanır:</p>
  <ol>
    <li><strong>Temel Spektrumu Bul:</strong> Önce örneklenmemiş sinyalin \(S(f)\) spektrumunu ve en yüksek frekansı \(f_{\mathrm{g}}\)'yi yaz.</li>
    <li><strong>Kopyalama Formülünü Uygula:</strong> İdeal örnekleme frekansta kopyalama demektir: \(S_{\mathrm{a}}(f) = \frac{1}{T}\sum_{n=-\infty}^{\infty} S(f - nr) = r\sum_{n=-\infty}^{\infty} S(f - nr)\).</li>
    <li><strong>Örtüşme &amp; Filtre Penceresi Kontrolü:</strong> \(n=\pm 1\) kopyalarının sol/sağ kenarlarını (\(r - f_{\mathrm{g}}\) veya \(r - F\)) yeniden oluşturma filtresinin kesim/durdurma kenarıyla karşılaştır! (İdeal TP için \(r - F &gt; f_{\mathrm{g}}\), sonlu eğimli TP için \(f_1 \ge f_{\mathrm{g}}\) ve \(r - f_{\mathrm{g}} \ge f_2\).)</li>
    <li><strong>ZOH Basamak Eğrisi Varsayılırsa:</strong> \(s_{\mathrm{a}}(t)\)'yi \(\operatorname{rect}(t/T)\) ile konvolüsyona sok \(\implies\) frekansta \(T\operatorname{si}(\pi f T)\) ile çarp; \(\frac{1}{T}\) ile \(T\) sadeleşir ve taban bantta \(\operatorname{si}(\pi f T)\) düşüşü kalır.</li>
    <li><strong>Geri Beslemeli Denkleştirici (4.5c):</strong> Pozitif geri besleme döngüsünde \(\frac{S(f)}{X(f)} = \frac{1}{1 - H_{\mathrm{R}}(f)}\) formülünü istenen \(\frac{1}{\operatorname{si}(\pi f T)}\) ile eşitleyip \(H_{\mathrm{R}}(f)\) ve \(h_{\mathrm{R}}(t)\)'yi çek!</li>
  </ol>
</div>

<!-- AUFGABE 4.1 -->
<article class="aufgabe-card" id="a4-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.1 — İdeal Örnekleme Sistemi: Lineer mi? Zamanla Değişmez mi?</div>
    <span class="page-ref">PDF S. 21 (Kitap S. 15) • Çözüm PDF S. 61 (Kitap S. 55)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Bir ideal örnekleme sistemi (<span class="de-term" data-tr="İdeal örnekleme sistemi">ideales Abtastsystem</span>) aşağıdaki giriş-çıkış bağıntısıyla tanımlanmaktadır:</p>
    \[ g(t) = s(t) \cdot \sum_{n=-\infty}^{\infty} \delta(t - nT) \]
    <p>Bu sistem <span class="de-term" data-tr="Doğrusal">linear</span> midir? <span class="de-term" data-tr="Zamanla değişmez">zeitinvariant</span> midir?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Sabit Saatle Çalışan Fotoğraf Makinesi</div>
    <p>Sistemin girişi \(s(t)\), saniye başı tam \(t = 0, T, 2T, \dots\) anlarında açılan bir kamera deklanşörüyle çarpılıyor. İki sinyali toplayıp fotoğrafını çekersen, toplamın fotoğrafı ayrı fotoğrafların toplamıdır (doğrusallık). Ama bir sinyali yarım periyot (\(T/2\)) kaydırırsan, kamera <strong>hâlâ eski saatte</strong> (\(t=nT\)) fotoğraf çeker; yani sinyalin bambaşka noktalarını yakalar! Çıkış sadece kaymamış, içerik olarak değişmiştir.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Dirac tarağını sabit bir zaman fonksiyonu m(t) olarak adlandır">
      \[ m(t) := \sum_{n=-\infty}^{\infty} \delta(t - nT) \implies g(t) = \operatorname{Tr}\{s(t)\} = s(t) \cdot m(t) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(m(t)\) giriş sinyali \(s(t)\)'ye hiç bağlı olmayan, yalnızca zamana (\(t\)) açıkça bağlı bir çarpandır. Bu kısaltma hem doğrusallık hem zamanla değişmezlik testini tek bakışta görmemizi sağlar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Doğrusallık (Linearität) Testi — Süperpozisyon İlkesi">
      <p>Bir sistemin doğrusal olması için herhangi iki giriş \(s_1(t), s_2(t)\) ve herhangi iki sabit katsayı \(a_1, a_2 \in \mathbb{C}\) için \(\operatorname{Tr}\{a_1 s_1(t) + a_2 s_2(t)\} = a_1 g_1(t) + a_2 g_2(t)\) koşulu sağlanmalıdır. Burada \(g_1(t) = s_1(t)\cdot m(t)\) ve \(g_2(t) = s_2(t)\cdot m(t)\)'dir:</p>
      \[
      \begin{aligned}
      \operatorname{Tr}\big\{a_1 s_1(t) + a_2 s_2(t)\big\} &= \big[a_1 s_1(t) + a_2 s_2(t)\big] \cdot m(t) \\
      &= a_1\, s_1(t)\cdot m(t) + a_2\, s_2(t)\cdot m(t) \\
      &= a_1\, g_1(t) + a_2\, g_2(t)
      \end{aligned}
      \]
      <p><strong>Sonuç 1:</strong> Parantez çarpma üzerinden birebir dağıldığı için sistem <strong>DOĞRUSALDIR (linear)</strong>! (Özel hal \(a_1=a_2=1\): \([s_1(t)+s_2(t)]\cdot m(t) = g_1(t)+g_2(t)\).)</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Çarpma işleminin toplama üzerine dağılma özelliği ve sabitlerin dışarı çıkması, sistemin hem toplamsallık (Additivität) hem ölçeklenebilirlik (Homogenität) şartlarını eksiksiz sağladığını kanıtlar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Zamanla Değişmezlik (Zeitinvarianz) Testi — İki Yolu Karşılaştır">
      <p>Zamanla değişmezlik, <strong>"önce girişi \(t_0\) kadar kaydırıp sisteme ver"</strong> ile <strong>"önce sisteme verip sonra çıkışı \(t_0\) kadar kaydır"</strong> işlemlerinin her \(t_0 \in \mathbb{R}\) için aynı sonucu vermesini şart koşar.</p>
      <p><strong>Yol 1 (Girişi \(t_0\) kaydır, sonra örnekle):</strong> Yeni giriş \(\tilde{s}(t) = s(t - t_0)\).</p>
      \[ \tilde{g}(t) = \operatorname{Tr}\big\{s(t - t_0)\big\} = s(t - t_0)\cdot m(t) = s(t - t_0)\cdot \sum_{n=-\infty}^{\infty} \delta(t - nT) = \sum_{n=-\infty}^{\infty} s(nT - t_0)\,\delta(t - nT) \]
      <p>Dikkat: Dirac darbeleri hâlâ \(t = nT\) noktalarında duruyor!</p>
      <p><strong>Yol 2 (Önce örnekle, sonra çıkışı \(t_0\) kaydır):</strong> \(g(t)\) içindeki <em>tüm</em> \(t\)'lerin yerine \(t - t_0\) yaz:</p>
      \[ g(t - t_0) = s(t - t_0)\cdot m(t - t_0) = s(t - t_0)\cdot \sum_{n=-\infty}^{\infty} \delta(t - t_0 - nT) = \sum_{n=-\infty}^{\infty} s(nT)\,\delta(t - nT - t_0) \]
      <p>Dikkat: Burada Dirac darbeleri \(t = nT + t_0\) noktalarına taşındı!</p>
      <p><strong>Karşılaştırma:</strong> Genel bir \(t_0 \neq kT\) (\(k \in \mathbb{Z}\)) için \(m(t) \neq m(t - t_0)\) olduğundan:</p>
      \[ \boxed{s(t - t_0)\cdot m(t) \;\neq\; g(t - t_0) = s(t - t_0)\cdot m(t - t_0) \implies \text{nicht zeitinvariant!}} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(g(t - t_0)\) yazılırken yalnızca \(s(t)\) değil, sistemin kendi zaman bağımlı çarpanı \(m(t)\) de \(m(t - t_0)\) hâline gelir. İki ifade yalnızca \(t_0\) tam sayı katı \(kT\) olduğunda çakışır; tüm reel \(t_0\) için eşit olmadığından sistem <strong>zamanla değişendir (nicht zeitinvariant)</strong>.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Somut Sayısal Karşı-Örnek (Şüpheye Yer Bırakma!)">
      <p>\(T = 1\,\mathrm{s}\), \(s(t) = \cos(\pi t)\) ve kaydırma \(t_0 = 0.5\,\mathrm{s}\) seçelim:</p>
      <ul>
        <li><strong>Yol 1 (Kaydır sonra örnekle):</strong> \(s(t - 0.5)\cdot m(t) = \sum_{n=-\infty}^{\infty}\cos\!\big(\pi(n - 0.5)\big)\,\delta(t - n) = \sum_{n=-\infty}^{\infty} 0 \cdot \delta(t - n) \equiv 0\) (çıkış tamamen SIFIR!).</li>
        <li><strong>Yol 2 (Örnekle sonra kaydır):</strong> Önce \(g(t) = \sum_{n=-\infty}^{\infty}\cos(\pi n)\,\delta(t - n) = \sum_{n=-\infty}^{\infty}(-1)^n\,\delta(t - n)\). Sonra \(0.5\,\mathrm{s}\) kaydır: \(g(t - 0.5) = \sum_{n=-\infty}^{\infty}(-1)^n\,\delta(t - n - 0.5) \neq 0\) (sıfır değil!).</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Tek bir somut karşı-örnek, \(0 \neq (-1)^n \delta(t-n-0.5)\) diyerek zamanla değişmezliğin bozulduğunu tartışmasız biçimde göz önüne serer.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-1" viewBox="0 0 760 190" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.1 Zamanla Değişkenlik İspatı">
      <rect x="6" y="6" width="364" height="178" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="188" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-red)">Yol 1: s(t − 0.5)·m(t) — Tamamen SIFIR!</text>
      <line x1="26" y1="112" x2="352" y2="112" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="356,112 348,108 348,116" fill="var(--text-muted)" />
      <!-- shifted cosine = sin(pi t) -->
      <path d="M 48,112 Q 83,42 118,112 T 188,112 T 258,112 T 328,112" fill="none" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="5,3" />
      <!-- sampling ticks at t=0,1,2,3,4 -->
      <circle cx="48" cy="112" r="4.5" fill="var(--accent-red)" />
      <circle cx="118" cy="112" r="4.5" fill="var(--accent-red)" />
      <circle cx="188" cy="112" r="4.5" fill="var(--accent-red)" />
      <circle cx="258" cy="112" r="4.5" fill="var(--accent-red)" />
      <circle cx="328" cy="112" r="4.5" fill="var(--accent-red)" />
      <text x="48" y="130" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="118" y="130" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="188" y="130" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="258" y="130" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="328" y="130" text-anchor="middle" font-size="10" fill="var(--text-muted)">4</text>
      <text x="188" y="168" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Örnekler t = n anlarında hep sıfır geçişine denk gelir</text>

      <rect x="390" y="6" width="364" height="178" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="572" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">Yol 2: g(t − 0.5) = s(t − 0.5)·m(t − 0.5) ≠ 0</text>
      <line x1="410" y1="112" x2="736" y2="112" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="740,112 732,108 732,116" fill="var(--text-muted)" />
      <path d="M 432,112 Q 467,42 502,112 T 572,112 T 642,112 T 712,112" fill="none" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="5,3" />
      <!-- impulses at 0.5 (+1), 1.5 (-1), 2.5 (+1), 3.5 (-1) -->
      <line x1="467" y1="112" x2="467" y2="62" stroke="var(--accent-green)" stroke-width="2.6" /><polygon points="467,56 463,64 471,64" fill="var(--accent-green)" />
      <line x1="537" y1="112" x2="537" y2="160" stroke="var(--accent-green)" stroke-width="2.6" /><polygon points="537,166 533,158 541,158" fill="var(--accent-green)" />
      <line x1="607" y1="112" x2="607" y2="62" stroke="var(--accent-green)" stroke-width="2.6" /><polygon points="607,56 603,64 611,64" fill="var(--accent-green)" />
      <line x1="677" y1="112" x2="677" y2="160" stroke="var(--accent-green)" stroke-width="2.6" /><polygon points="677,166 673,158 681,158" fill="var(--accent-green)" />
      <text x="467" y="128" text-anchor="middle" font-size="9.5" fill="var(--accent-green)">0.5</text>
      <text x="537" y="103" text-anchor="middle" font-size="9.5" fill="var(--accent-green)">1.5</text>
      <text x="607" y="128" text-anchor="middle" font-size="9.5" fill="var(--accent-green)">2.5</text>
      <text x="677" y="103" text-anchor="middle" font-size="9.5" fill="var(--accent-green)">3.5</text>
      <text x="572" y="176" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Darbeler tepelere oturur → Yol 1 ≠ Yol 2</text>
    </svg>
    <div class="diagram-caption">Şekil 1 (Aufgabe 4.1): \(s(t)=\cos(\pi t)\), \(T=1\), \(t_0=0.5\) için iki yolun taban tabana zıt çıkması sistemin zamanla değişen olduğunu kanıtlar.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Zamanla değişmez olmayan bir sistemin tek bir transfer fonksiyonu \(H(f)\) olamaz; girişteki tek bir frekans \(f_0\), çıkışta yeni frekanslar (\(f_0 \pm nr\)) üretebilir! Gerçekten de örnekleme yeni spektral kopyalar oluşturur — bu da LTI olmamasının doğal sonucudur.</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): "Periyodik Zamanla Değişmez" Tuzağı!</div>
    <p>Sınavda bazı öğrenciler \(t_0 = T\) için \(m(t - T) = m(t)\) olduğunu görüp "zamanla değişmez" yazar — <strong>YANLIŞ!</strong> Zamanla değişmezlik, <em>her</em> reel \(t_0 \in \mathbb{R}\) için geçerli olmalıdır. Yalnızca \(t_0 = kT\) için tutması yetmez.</p>
  </div>
</article>

<!-- AUFGABE 4.2 -->
<article class="aufgabe-card" id="a4-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.2 — Kosinüsün 3 Farklı Hızda Örneklenmesi, Aliasing &amp; Minimum Hız \(r &gt; 2.2F\)</div>
    <span class="page-ref">PDF S. 21 (Kitap S. 15) • Çözüm PDF S. 61 (Kitap S. 55)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> \(s(t) = \cos(2\pi F t)\) sinyali şu üç örnekleme hızından (<span class="de-term" data-tr="Örnekleme hızı">Abtastrate</span>) biriyle ideal olarak örneklenmektedir:</p>
    \[ r_1 = \frac{3}{4}F, \qquad r_2 = \frac{5}{4}F, \qquad r_3 = \frac{9}{4}F \]
    <p><strong>a)</strong> Üç durum için örneklenmiş sinyallerin Fourier dönüşümü \(S_{\mathrm{a}}(f)\)'yi bulunuz ve çiziniz.<br />
    <strong>b)</strong> Örneklenmiş sinyallerin her biri kesim frekansı \(f_{\mathrm{g}} = 1.2\cdot F\) olan (geçirme bandı kazancı \(1\)) ideal bir alçak geçiren filtre \(H(f)\) ile bant-sınırlandırılıyor. Üç durumun çıkış sinyali \(g(t)\)'yi belirleyiniz.<br />
    <strong>c)</strong> b) şıkkındaki alçak geçiren filtre ile \(s(t)\)'nin hatasız yeniden oluşturulması (<span class="de-term" data-tr="Hatasız yeniden oluşturma">fehlerfreie Rekonstruktion</span>) için gereken en küçük örnekleme hızı \(r = \frac{1}{T}\) nedir?</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Önce s(t) = cos(2πFt) spektrumunu ve genel S_a(f) formülünü türet">
      <p>Euler formülüyle \(\cos(2\pi F t) = \frac{1}{2}e^{j2\pi F t} + \frac{1}{2}e^{-j2\pi F t}\) yazarız. Her \(e^{\pm j2\pi F t}\) terimi frekansta \(\delta(f \mp F)\) verir:</p>
      \[ S(f) = \frac{1}{2}\big[\delta(f - F) + \delta(f + F)\big] \]
      <p>Zaman ortamında Dirac tarağıyla çarpma (\(s_{\mathrm{a}}(t) = s(t)\sum_{n=-\infty}^{\infty}\delta(t-nT)\)), frekans ortamında \(\frac{1}{T}\sum_{n=-\infty}^{\infty}\delta(f - nr)\) (\(r = \frac{1}{T}\)) ile konvolüsyona dönüşür:</p>
      \[
      \begin{aligned}
      S_{\mathrm{a}}(f) &= S(f) * \frac{1}{T}\sum_{n=-\infty}^{\infty} \delta(f - nr) = \frac{1}{T}\sum_{n=-\infty}^{\infty} S(f - nr) \\
      &= \frac{1}{2T}\sum_{n=-\infty}^{\infty} \Big[\delta\big(f - (nr - F)\big) + \delta\big(f - (nr + F)\big)\Big]
      \end{aligned}
      \]
      <p>Her bir Dirac darbesinin ağırlığı (alanı) \(\frac{1}{2T} = \frac{r}{2}\)'dir:</p>
      <ul>
        <li>\(r_1 = \frac{3}{4}F \implies\) darbe ağırlığı \(\frac{r_1}{2} = \frac{3}{8}F\),</li>
        <li>\(r_2 = \frac{5}{4}F \implies\) darbe ağırlığı \(\frac{r_2}{2} = \frac{5}{8}F\),</li>
        <li>\(r_3 = \frac{9}{4}F \implies\) darbe ağırlığı \(\frac{r_3}{2} = \frac{9}{8}F\).</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(S(f)\) spektrumundaki \(\pm F\) ikilisi her \(n \in \mathbb{Z}\) için \(nr\) merkezine taşınır; böylece \(nr - F\) ve \(nr + F\) konumlarında iki darbe doğar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b — Durum 1): r₁ = 3/4 F için TP penceresi |f| ≤ 1.2F içindeki tüm darbeleri bul">
      <p>\(r_1 = 0.75F\) değerini \(nr_1 \pm F\) konumlarına sırayla yerleştirip \(|f| \le 1.2F\) içine düşenleri tek tek süzüyoruz:</p>
      <ul>
        <li>\(n = 0\) (mavi, merkez \(0\)): \(f = -F = -1.00F\) ve \(f = +F = +1.00F\) \(\implies\) <strong>İKİSİ DE İÇERİDE!</strong></li>
        <li>\(n = +1\) (yeşil, merkez \(+0.75F\)): \(r_1 - F = -0.25F = -\frac{F}{4}\) (<strong>İÇERİDE!</strong>), \(r_1 + F = +1.75F\) (dışarıda).</li>
        <li>\(n = -1\) (kırmızı, merkez \(-0.75F\)): \(-r_1 + F = +0.25F = +\frac{F}{4}\) (<strong>İÇERİDE!</strong>), \(-r_1 - F = -1.75F\) (dışarıda).</li>
        <li>\(n = +2\) (mor, merkez \(+1.50F\)): \(2r_1 - F = +0.50F = +\frac{F}{2}\) (<strong>İÇERİDE!</strong>), \(2r_1 + F = +2.50F\) (dışarıda).</li>
        <li>\(n = -2\) (kahverengi/turuncu, merkez \(-1.50F\)): \(-2r_1 + F = -0.50F = -\frac{F}{2}\) (<strong>İÇERİDE!</strong>), \(-2r_1 - F = -2.50F\) (dışarıda).</li>
        <li>\(n = \pm 3\) (merkez \(\pm 2.25F\)): \(\pm(3r_1 - F) = \pm 1.25F \implies 1.25F &gt; 1.2F\) (<strong>kıl payı DIŞARIDA!</strong>).</li>
      </ul>
      <p>Filtre çıkış spektrumu üç simetrik darbe çifti içerir: \(\pm\frac{F}{4}\), \(\pm\frac{F}{2}\) ve \(\pm F\) (her birinin ağırlığı \(\frac{1}{2T}\)). Ters Fourier dönüşümüyle her \(\frac{1}{2T}[\delta(f-f_0)+\delta(f+f_0)]\) çifti \(\frac{1}{T}\cos(2\pi f_0 t)\) verir:</p>
      \[ g_1(t) = \frac{1}{T}\left[\cos\!\left(2\pi \frac{F}{4} t\right) + \cos\!\left(2\pi \frac{F}{2} t\right) + \cos(2\pi F t)\right] \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(r_1 = 0.75F\), Nyquist hızı \(2F\)'den çok küçük olduğu için hem \(n=\pm 1\) hem de \(n=\pm 2\) kopyaları alçak geçiren filtrenin içine sızarak iki sahte (alias) kosinüs bileşeni oluşturdu.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b — Durum 2 &amp; Durum 3): r₂ = 5/4 F ve r₃ = 9/4 F çıkışları">
      <p><strong>Durum 2: \(r_2 = \frac{5}{4}F = 1.25F\):</strong></p>
      <ul>
        <li>\(n = 0\): \(\pm F = \pm 1.00F\) \(\implies\) <strong>İÇERİDE!</strong></li>
        <li>\(n = +1\): \(r_2 - F = +0.25F = +\frac{F}{4}\) (<strong>İÇERİDE!</strong>), \(r_2 + F = +2.25F\) (dışarıda).</li>
        <li>\(n = -1\): \(-r_2 + F = -0.25F = -\frac{F}{4}\) (<strong>İÇERİDE!</strong>), \(-r_2 - F = -2.25F\) (dışarıda).</li>
        <li>\(n = \pm 2\): \(\pm(2r_2 - F) = \pm 1.50F &gt; 1.2F\) (dışarıda).</li>
      </ul>
      \[ g_2(t) = \frac{1}{T}\left[\cos\!\left(2\pi \frac{F}{4} t\right) + \cos(2\pi F t)\right] \]
      <p><strong>Durum 3: \(r_3 = \frac{9}{4}F = 2.25F\):</strong></p>
      <ul>
        <li>\(n = 0\): \(\pm F = \pm 1.00F\) \(\implies\) <strong>İÇERİDE!</strong></li>
        <li>\(n = \pm 1\): \(\pm(r_3 - F) = \pm(2.25F - F) = \pm 1.25F &gt; 1.2F\) \(\implies\) <strong>DIŞARIDA!</strong></li>
      </ul>
      \[ g_3(t) = \frac{1}{T}\cos(2\pi F t) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(r_3 = 2.25F\) hızında en yakın sahte darbe \(1.25F\) konumuna itildiği için \(f_{\mathrm{g}} = 1.2F\) penceresinin dışında kalır ve çıkışta yalnızca özgün kosinüs (ölçek \(1/T\) ile) elde edilir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): Hatasız yeniden oluşturma için minimum r sınırını bul">
      <p>Özgün darbe çifti \(\pm F\) zaten \(|F| &lt; 1.2F\) olduğu için geçirme bandının içindedir. İçeri sızabilecek <strong>en yakın</strong> sahte (alias) Dirac darbeleri \(n = \pm 1\) kopyalarının \(\pm(r - F)\) konumlarındaki darbeleridir. Bu darbelerin kesin olarak filtre dışında kalması için:</p>
      \[ r - F &gt; f_{\mathrm{g}} = 1.2F \implies r &gt; 1.2F + F \implies \boxed{r &gt; 2.2F} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Eğer filtre tam \(f_{\mathrm{g}} = F\) noktasından kesseydi \(r &gt; 2F\) yeterdi; ancak filtre \(1.2F\)'ye kadar açık olduğu için \(F\) ile \(1.2F\) arasındaki boşluğa alias darbesi girmemesi adına örnekleme hızını \(0.2F\) daha artırmak zorundayız.</div>
    </div>
  </div>

  <!-- 3 COLOR-CODED SPECTRUM SVGs FOR AUFGABE 4.2 -->
  <div class="diagram-box">
    <svg id="u4a-svg-4-2" viewBox="0 0 780 450" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.2 Üç Örnekleme Hızı Spektrumları">
      <!-- Legend -->
      <rect x="8" y="6" width="764" height="30" rx="7" fill="var(--surface-alt)" stroke="var(--border)" />
      <circle cx="28" cy="21" r="5" fill="var(--rwth-blue)" /><text x="38" y="25" font-size="11" font-weight="700" fill="var(--rwth-blue)">n = 0 (özgün ±F)</text>
      <circle cx="160" cy="21" r="5" fill="var(--accent-green)" /><text x="170" y="25" font-size="11" font-weight="700" fill="var(--accent-green)">n = +1 (+r)</text>
      <circle cx="265" cy="21" r="5" fill="var(--accent-red)" /><text x="275" y="25" font-size="11" font-weight="700" fill="var(--accent-red)">n = −1 (−r)</text>
      <circle cx="370" cy="21" r="5" fill="var(--accent-purple)" /><text x="380" y="25" font-size="11" font-weight="700" fill="var(--accent-purple)">n = +2 (+2r)</text>
      <circle cx="485" cy="21" r="5" fill="var(--accent-amber)" /><text x="495" y="25" font-size="11" font-weight="700" fill="var(--accent-amber)">n = −2 (−2r)</text>
      <rect x="598" y="14" width="18" height="14" fill="none" stroke="var(--accent-green)" stroke-width="1.8" stroke-dasharray="3,2" />
      <text x="622" y="25" font-size="11" font-weight="700" fill="var(--text)">TP Penceresi |f| ≤ 1.2F</text>

      <!-- PANEL 1: r1 = 3/4 F (center x=390, scale: 1F = 150px => 0.25F = 37.5px, 1.2F = 180px, 1.5F = 225px) -->
      <rect x="8" y="44" width="764" height="128" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="22" y="64" font-size="12" font-weight="800" fill="var(--text)">1) r₁ = (3/4)F = 0.75F   |   Ağırlık = (3/8)F   |   3 Çift İçeride: ±F/4, ±F/2, ±F</text>
      <!-- Lowpass box [-1.2F, +1.2F] = [210, 570] -->
      <rect x="210" y="74" width="360" height="68" fill="var(--accent-green-bg)" fill-opacity="0.55" stroke="var(--accent-green)" stroke-width="1.8" stroke-dasharray="5,3" />
      <line x1="70" y1="142" x2="710" y2="142" stroke="var(--text-muted)" stroke-width="1.4" />
      <polygon points="714,142 706,138 706,146" fill="var(--text-muted)" />
      <line x1="390" y1="70" x2="390" y2="148" stroke="var(--text-muted)" stroke-width="1.2" />
      <text x="720" y="146" font-size="11" font-weight="700" fill="var(--text)">f</text>
      <!-- n=0 blue at -F (240) and +F (540) -->
      <line x1="240" y1="142" x2="240" y2="86" stroke="var(--rwth-blue)" stroke-width="2.6" /><polygon points="240,80 236,88 244,88" fill="var(--rwth-blue)" />
      <line x1="540" y1="142" x2="540" y2="86" stroke="var(--rwth-blue)" stroke-width="2.6" /><polygon points="540,80 536,88 544,88" fill="var(--rwth-blue)" />
      <!-- n=+1 green at -0.25F (352.5) and +1.75F (652.5) -->
      <line x1="352.5" y1="142" x2="352.5" y2="86" stroke="var(--accent-green)" stroke-width="2.6" /><polygon points="352.5,80 348.5,88 356.5,88" fill="var(--accent-green)" />
      <line x1="652.5" y1="142" x2="652.5" y2="86" stroke="var(--accent-green)" stroke-width="2.2" /><polygon points="652.5,80 648.5,88 656.5,88" fill="var(--accent-green)" />
      <!-- n=-1 red at +0.25F (427.5) and -1.75F (127.5) -->
      <line x1="427.5" y1="142" x2="427.5" y2="86" stroke="var(--accent-red)" stroke-width="2.6" /><polygon points="427.5,80 423.5,88 431.5,88" fill="var(--accent-red)" />
      <line x1="127.5" y1="142" x2="127.5" y2="86" stroke="var(--accent-red)" stroke-width="2.2" /><polygon points="127.5,80 123.5,88 131.5,88" fill="var(--accent-red)" />
      <!-- n=+2 purple at +0.5F (465) -->
      <line x1="465" y1="142" x2="465" y2="86" stroke="var(--accent-purple)" stroke-width="2.6" /><polygon points="465,80 461,88 469,88" fill="var(--accent-purple)" />
      <!-- n=-2 amber at -0.5F (315) -->
      <line x1="315" y1="142" x2="315" y2="86" stroke="var(--accent-amber)" stroke-width="2.6" /><polygon points="315,80 311,88 319,88" fill="var(--accent-amber)" />
      <!-- n=+-3 outside at +-1.25F (202.5, 577.5) -->
      <line x1="202.5" y1="142" x2="202.5" y2="86" stroke="var(--text-muted)" stroke-width="2" /><polygon points="202.5,80 198.5,88 206.5,88" fill="var(--text-muted)" />
      <line x1="577.5" y1="142" x2="577.5" y2="86" stroke="var(--text-muted)" stroke-width="2" /><polygon points="577.5,80 573.5,88 581.5,88" fill="var(--text-muted)" />
      <text x="240" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">−F</text>
      <text x="315" y="158" text-anchor="middle" font-size="10" fill="var(--accent-amber)">−F/2</text>
      <text x="352.5" y="158" text-anchor="middle" font-size="10" fill="var(--accent-green)">−F/4</text>
      <text x="427.5" y="158" text-anchor="middle" font-size="10" fill="var(--accent-red)">+F/4</text>
      <text x="465" y="158" text-anchor="middle" font-size="10" fill="var(--accent-purple)">+F/2</text>
      <text x="540" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">+F</text>
      <text x="580" y="166" text-anchor="middle" font-size="9" fill="var(--text-muted)">1.25F</text>
      <text x="200" y="166" text-anchor="middle" font-size="9" fill="var(--text-muted)">−1.25F</text>

      <!-- PANEL 2: r2 = 5/4 F -->
      <rect x="8" y="180" width="764" height="128" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="22" y="200" font-size="12" font-weight="800" fill="var(--text)">2) r₂ = (5/4)F = 1.25F   |   Ağırlık = (5/8)F   |   2 Çift İçeride: ±F/4, ±F</text>
      <rect x="210" y="210" width="360" height="68" fill="var(--accent-green-bg)" fill-opacity="0.55" stroke="var(--accent-green)" stroke-width="1.8" stroke-dasharray="5,3" />
      <line x1="70" y1="278" x2="710" y2="278" stroke="var(--text-muted)" stroke-width="1.4" />
      <polygon points="714,278 706,274 706,282" fill="var(--text-muted)" />
      <line x1="390" y1="206" x2="390" y2="284" stroke="var(--text-muted)" stroke-width="1.2" />
      <text x="720" y="282" font-size="11" font-weight="700" fill="var(--text)">f</text>
      <!-- n=0 blue at +-F (240, 540) -->
      <line x1="240" y1="278" x2="240" y2="222" stroke="var(--rwth-blue)" stroke-width="2.6" /><polygon points="240,216 236,224 244,224" fill="var(--rwth-blue)" />
      <line x1="540" y1="278" x2="540" y2="222" stroke="var(--rwth-blue)" stroke-width="2.6" /><polygon points="540,216 536,224 544,224" fill="var(--rwth-blue)" />
      <!-- n=+1 green at +0.25F (427.5) -->
      <line x1="427.5" y1="278" x2="427.5" y2="222" stroke="var(--accent-green)" stroke-width="2.6" /><polygon points="427.5,216 423.5,224 431.5,224" fill="var(--accent-green)" />
      <!-- n=-1 red at -0.25F (352.5) -->
      <line x1="352.5" y1="278" x2="352.5" y2="222" stroke="var(--accent-red)" stroke-width="2.6" /><polygon points="352.5,216 348.5,224 356.5,224" fill="var(--accent-red)" />
      <!-- n=+-2 outside at +-1.5F (165, 615) -->
      <line x1="165" y1="278" x2="165" y2="222" stroke="var(--accent-amber)" stroke-width="2.2" /><polygon points="165,216 161,224 169,224" fill="var(--accent-amber)" />
      <line x1="615" y1="278" x2="615" y2="222" stroke="var(--accent-purple)" stroke-width="2.2" /><polygon points="615,216 611,224 619,224" fill="var(--accent-purple)" />
      <text x="165" y="294" text-anchor="middle" font-size="10" fill="var(--accent-amber)">−3F/2</text>
      <text x="240" y="294" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">−F</text>
      <text x="352.5" y="294" text-anchor="middle" font-size="10" fill="var(--accent-red)">−F/4</text>
      <text x="427.5" y="294" text-anchor="middle" font-size="10" fill="var(--accent-green)">+F/4</text>
      <text x="540" y="294" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">+F</text>
      <text x="615" y="294" text-anchor="middle" font-size="10" fill="var(--accent-purple)">+3F/2</text>

      <!-- PANEL 3: r3 = 9/4 F -->
      <rect x="8" y="316" width="764" height="128" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="22" y="336" font-size="12" font-weight="800" fill="var(--accent-green)">3) r₃ = (9/4)F = 2.25F   |   Ağırlık = (9/8)F   |   Yalnızca ±F İçeride → HATASIZ REKONSTRÜKSİYON!</text>
      <rect x="210" y="346" width="360" height="68" fill="var(--accent-green-bg)" fill-opacity="0.55" stroke="var(--accent-green)" stroke-width="1.8" stroke-dasharray="5,3" />
      <line x1="70" y1="414" x2="710" y2="414" stroke="var(--text-muted)" stroke-width="1.4" />
      <polygon points="714,414 706,410 706,418" fill="var(--text-muted)" />
      <line x1="390" y1="342" x2="390" y2="420" stroke="var(--text-muted)" stroke-width="1.2" />
      <text x="720" y="418" font-size="11" font-weight="700" fill="var(--text)">f</text>
      <!-- n=0 blue at +-F (240, 540) -->
      <line x1="240" y1="414" x2="240" y2="358" stroke="var(--rwth-blue)" stroke-width="2.6" /><polygon points="240,352 236,360 244,360" fill="var(--rwth-blue)" />
      <line x1="540" y1="414" x2="540" y2="358" stroke="var(--rwth-blue)" stroke-width="2.6" /><polygon points="540,352 536,360 544,360" fill="var(--rwth-blue)" />
      <!-- n=+1 green at +1.25F (577.5) JUST OUTSIDE 1.2F (570)! -->
      <line x1="577.5" y1="414" x2="577.5" y2="358" stroke="var(--accent-green)" stroke-width="2.6" /><polygon points="577.5,352 573.5,360 581.5,360" fill="var(--accent-green)" />
      <!-- n=-1 red at -1.25F (202.5) JUST OUTSIDE -1.2F (210)! -->
      <line x1="202.5" y1="414" x2="202.5" y2="358" stroke="var(--accent-red)" stroke-width="2.6" /><polygon points="202.5,352 198.5,360 206.5,360" fill="var(--accent-red)" />
      <text x="202.5" y="432" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">−1.25F (dış!)</text>
      <text x="240" y="432" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">−F</text>
      <text x="540" y="432" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">+F</text>
      <text x="577.5" y="432" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">+1.25F (dış!)</text>
      <text x="564" y="357" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-green)">1.2F</text>
    </svg>
    <div class="diagram-caption">Şekil 2 (Aufgabe 4.2): Üç örnekleme hızının renk kodlu \(S_{\mathrm{a}}(f)\) spektrumları ve kesikli yeşil alçak geçiren filtre penceresi \(|f| \le 1.2F\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>\(r_1 &lt; r_2 &lt; r_3\) hızı arttıkça kopyalar birbirinden uzaklaşır: önce 2 alias çifti (\(\pm F/4, \pm F/2\)), sonra 1 alias çifti (\(\pm F/4\)), sonunda \(r_3 = 2.25F &gt; 2.2F\) ile 0 alias kalır! Ayrıca \(r_3 = 2.25F\) değerinin c) şıkkında bulduğumuz \(r &gt; 2.2F\) sınırını kıl payı aşması iki şıkkın kendi kendini doğruladığını gösterir.</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(r &gt; 2F\) Yazıp Geçme!</div>
    <p>Nyquist teoremi \(r &gt; 2F\) der ama bu yalnızca <strong>kesim frekansı tam \(f_{\mathrm{g}} = F\)</strong> seçilen ideal filtre için geçerlidir! Filtre \(f_{\mathrm{g}} = 1.2F\) olarak sabit verildiyse mutlaka \(r - F &gt; f_{\mathrm{g}} \implies r &gt; 2.2F\) eşitsizliğini kur!</p>
  </div>
</article>

<!-- AUFGABE 4.3 -->
<article class="aufgabe-card" id="a4-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.3 — Üçgen Spektrum &amp; Sonlu Eğimli Yeniden Oluşturma Filtresi (\(f_1 = f_{\mathrm{g}}\), \(r = f_2 + f_{\mathrm{g}}\))</div>
    <span class="page-ref">PDF S. 21 (Kitap S. 15) • Çözüm PDF S. 62 (Kitap S. 56)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Spektrumu</p>
    \[ S(f) = \begin{cases} 1 - \left|\dfrac{f}{f_{\mathrm{g}}}\right|, & |f| \le f_{\mathrm{g}} \\ 0, & \text{sonst (diğer yerlerde)} \end{cases} \]
    <p>olan sinyalin kesim frekansı \(f_{\mathrm{g}} = 4\,\mathrm{kHz}\)'dir.<br />
    <strong>a)</strong> İdeal örneklemede Nyquist hızı \(r_{\mathrm{N}}\) kaçtır? Örneklenmiş sinyalin \(S_{\mathrm{a}}(f)\) spektrumunu çiziniz.<br />
    <strong>b)</strong> Yeniden oluşturma için sonlu kenar eğimine (<span class="de-term" data-tr="Sonlu kenar eğimi — ideal dik duvar yerine eğimli geçiş bandına sahip gerçekçi filtre">endliche Flankensteilheit</span>) sahip, \(|f| \le f_1\)'de \(1\), \(f_1 \le |f| \le f_2\) arasında doğrusal düşen ve \(|f| \ge f_2\)'de \(0\) olan bir \(H_{\mathrm{Rek}}(f)\) filtresi kullanılacaktır. Hatasız interpolasyon için \(r = 1/T\) ve \(f_1\) <strong>en az</strong> ne seçilmelidir?<br />
    <strong>c)</strong> b) şıkkına göre örneklenmiş sinyalin \(S_{\mathrm{a}}(f)\) spektrumunu çiziniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Nyquist hızı r_N ve örneklenmiş spektrum yüksekliği">
      <p>Üçgen spektrum \(|f| \le f_{\mathrm{g}} = 4\,\mathrm{kHz}\) bandıyla sınırlıdır. Örnekleme teoremine göre Nyquist hızı en yüksek frekansın tam 2 katıdır:</p>
      \[ r_{\mathrm{N}} = 2 f_{\mathrm{g}} = 2 \cdot 4\,\mathrm{kHz} = 8\,\mathrm{kHz}, \qquad T = \frac{1}{r_{\mathrm{N}}} = \frac{1}{8\,\mathrm{kHz}} = 0.125\,\mathrm{ms} = 125\,\mu\mathrm{s} \]
      <p>Örneklenmiş spektrum \(S_{\mathrm{a}}(f) = \frac{1}{T}\sum_{n=-\infty}^{\infty} S(f - n r_{\mathrm{N}})\), her \(n r_{\mathrm{N}} = 2n f_{\mathrm{g}}\) merkezinde tepe yüksekliği \(\frac{1}{T} = r_{\mathrm{N}} = 8\,\mathrm{kHz}\) ve taban genişliği \(2f_{\mathrm{g}} = 8\,\mathrm{kHz}\) olan üçgenler dizisidir. Komşu üçgenler tam \(\pm f_{\mathrm{g}}, \pm 3f_{\mathrm{g}}, \dots\) noktalarında birbirine teğet dokunur ama örtüşmez!</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(r_{\mathrm{N}} = 2f_{\mathrm{g}}\) sınırında üçgenlerin tabanları uç uca eklenir; aralarında hiç güvenlik boşluğu (Schutzband) kalmadığından yalnızca ideal dik duvarlı bir filtre ayırma yapabilir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): Sonlu eğimli filtre H_Rek(f) için f₁ ve r alt sınırlarını kur">
      <p>Hatasız yeniden oluşturma için aynı anda <strong>iki geometrik şart</strong> sağlanmalıdır:</p>
      <ol>
        <li><strong>Taban bandı bozmama şartı:</strong> Özgün üçgen \([-f_{\mathrm{g}}, +f_{\mathrm{g}}]\) aralığının tamamında sabit kazanç (\(1\)) görmelidir; filtrenin düz geçirme bandı \([-f_1, +f_1]\) en az bu genişlikte olmalıdır:
          \[ f_1 \ge f_{\mathrm{g}} \implies \boxed{f_{1,\min} = f_{\mathrm{g}} = 4\,\mathrm{kHz}} \]
        </li>
        <li><strong>İlk spektral kopyayı tamamen bastırma şartı:</strong> \(n = +1\) kopyası \(f = +r\) merkezlidir ve sol eteği \(r - f_{\mathrm{g}}\) noktasında başlar. Filtrenin durdurma bandı kenarı \(f_2\) bu eteğe ulaşmadan (veya en geç o noktada) sıfıra inmiş olmalıdır:
          \[ f_2 \le r - f_{\mathrm{g}} \implies r \ge f_2 + f_{\mathrm{g}} \implies \boxed{r_{\min} = f_2 + f_{\mathrm{g}}} \]
        </li>
      </ol>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Gerçek analog filtreler aniden dikey inemediğinden (\(f_2 &gt; f_1\)), \(f_{\mathrm{g}}\) ile \(r - f_{\mathrm{g}}\) arasında en az \(f_2 - f_1\) genişliğinde bir geçiş koridoru açmak için aşırı örnekleme (<span class="de-term" data-tr="Aşırı örnekleme — Nyquist hızından daha yüksek hızda örnekleme">Überabtastung</span>) yaparız.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-3" viewBox="0 0 780 265" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.3 Üçgen Spektrum ve Sonlu Eğimli Filtre">
      <!-- Top Panel (a): Nyquist r_N = 2f_g -->
      <rect x="8" y="8" width="764" height="118" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="22" y="26" font-size="12" font-weight="800" fill="var(--rwth-blue)">a) Nyquist Hızında Örnekleme: r_N = 2f_g = 8 kHz (Üçgenler uç uca değer, boşluk = 0)</text>
      <line x1="60" y1="102" x2="720" y2="102" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="724,102 716,98 716,106" fill="var(--text-muted)" />
      <line x1="390" y1="36" x2="390" y2="108" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Triangles width 2*60=120px, spacing 120px -->
      <polyline points="90,102 150,48 210,102 270,48 330,102 390,48 450,102 510,48 570,102 630,48 690,102" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <polygon points="330,102 390,48 450,102" fill="var(--rwth-blue)" fill-opacity="0.16" />
      <text x="396" y="45" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">1/T = 8 kHz</text>
      <text x="150" y="117" text-anchor="middle" font-size="10" fill="var(--text-muted)">−2r_N</text>
      <text x="270" y="117" text-anchor="middle" font-size="10" fill="var(--text-muted)">−r_N</text>
      <text x="330" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">−f_g</text>
      <text x="450" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">+f_g</text>
      <text x="510" y="117" text-anchor="middle" font-size="10" fill="var(--text-muted)">+r_N</text>
      <text x="630" y="117" text-anchor="middle" font-size="10" fill="var(--text-muted)">+2r_N</text>
      <text x="732" y="106" font-size="11" font-weight="700" fill="var(--text)">f</text>

      <!-- Bottom Panel (b, c): Oversampled r = f2 + fg with Trapezoid H_Rek(f) -->
      <rect x="8" y="136" width="764" height="122" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="22" y="154" font-size="12" font-weight="800" fill="var(--accent-green)">b–c) Sonlu Eğimli H_Rek(f) ile: f₁ = f_g ve r = f₂ + f_g (Geçiş koridoru [f₁, f₂] temiz!)</text>
      <line x1="60" y1="232" x2="720" y2="232" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="724,232 716,228 716,236" fill="var(--text-muted)" />
      <line x1="390" y1="164" x2="390" y2="238" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Baseband triangle [-60, +60] => [330, 450]; f2 at +-110 => [280, 500]; r = 110+60 = 170 => centers 220 & 560 -->
      <polygon points="330,232 390,178 450,232" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <polygon points="160,232 220,178 280,232" fill="var(--rwth-blue)" fill-opacity="0.08" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <polygon points="500,232 560,178 620,232" fill="var(--rwth-blue)" fill-opacity="0.08" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <!-- Trapezoid H_Rek(f) dashed green -->
      <polyline points="280,232 330,172 450,172 500,232" fill="var(--accent-green-bg)" fill-opacity="0.35" stroke="var(--accent-green)" stroke-width="2.4" stroke-dasharray="6,3" />
      <text x="418" y="168" font-size="10.5" font-weight="800" fill="var(--accent-green)">H_Rek(f)</text>
      <text x="220" y="248" text-anchor="middle" font-size="10" fill="var(--text-muted)">−r</text>
      <text x="280" y="248" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">−f₂</text>
      <text x="330" y="248" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">−f₁=−f_g</text>
      <text x="450" y="248" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">f₁=f_g</text>
      <text x="500" y="248" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">f₂</text>
      <text x="560" y="248" text-anchor="middle" font-size="10" fill="var(--text-muted)">r = f₂ + f_g</text>
      <text x="732" y="236" font-size="11" font-weight="700" fill="var(--text)">f</text>
    </svg>
    <div class="diagram-caption">Şekil 3 (Aufgabe 4.3): (a) Nyquist hızında üçgen kopyalar bitişiktir; (b–c) \(r = f_2 + f_{\mathrm{g}}\) seçimiyle sonlu eğimli \(H_{\mathrm{Rek}}(f)\) yalnızca merkez üçgeni hatasız geçirir.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Filtre ideal olmaya yaklaşırsa (\(f_2 \to f_1 = f_{\mathrm{g}}\)), bulduğumuz \(r_{\min} = f_2 + f_{\mathrm{g}}\) formülü \(r_{\min} \to 2f_{\mathrm{g}} = r_{\mathrm{N}}\) limitine iner! Gerçek ses CD'lerinin \(f_{\mathrm{g}} = 20\,\mathrm{kHz}\) için \(40\,\mathrm{kHz}\) yerine \(r = 44.1\,\mathrm{kHz}\) kullanması tam da bu \(f_2 = 24.1\,\mathrm{kHz}\) geçiş bandını yaratmak içindir.</p>
  </div>
</article>

<!-- AUFGABE 4.4 -->
<article class="aufgabe-card" id="a4-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.4 — \(s(t) = 2f_{\mathrm{g}}\operatorname{si}(2\pi f_{\mathrm{g}} t)\): Nyquist Hızı \(r_{\mathrm{N}}\) vs. Çift Nyquist Hızı \(2r_{\mathrm{N}}\)</div>
    <span class="page-ref">PDF S. 21 (Kitap S. 15) • Çözüm PDF S. 62 (Kitap S. 56)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> \(s(t) = 2f_{\mathrm{g}}\operatorname{si}(2\pi f_{\mathrm{g}} t)\) sinyali:<br />
    <strong>a)</strong> Nyquist hızı \(r_{\mathrm{N}} = 2f_{\mathrm{g}}\) ile,<br />
    <strong>b)</strong> Çift Nyquist hızı \(2r_{\mathrm{N}} = 4f_{\mathrm{g}}\) ile örneklenmektedir.<br />
    Örneklenmiş sinyalin spektrumunu ve yeniden oluşturma (<span class="de-term" data-tr="İnterpolasyon — örnek değerlerinden sürekli sinyalin geri kurulması">Interpolationsvorgang</span>) sürecini niteliksel olarak çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Tam Sıfır Noktalarına Denk Gelen Örnekler!</div>
    <p>\(\operatorname{si}(2\pi f_{\mathrm{g}} t)\) fonksiyonunun sıfırları \(t = \pm\frac{1}{2f_{\mathrm{g}}}, \pm\frac{2}{2f_{\mathrm{g}}}, \dots\) anlarındadır. Eğer tam \(T_1 = \frac{1}{2f_{\mathrm{g}}}\) aralıkla örneklersen, \(n=0\) dışındaki <strong>tüm</strong> örnekler sıfır geçişlerine basar — yani örneklenmiş sinyal tek bir Dirac darbesine indirgenir! Hızı iki katına çıkarırsan (\(T_2 = \frac{1}{4f_{\mathrm{g}}}\)) aradaki tepelerden de örnek toplarsın ve artık tek değil sonsuz \(\operatorname{si}\)-eğrisinin toplamı orijinal eğriyi örer.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Özgün sinyalin Fourier dönüşümünü yaz">
      <p>Temel Fourier çifti \(2f_{\mathrm{g}}\operatorname{si}(2\pi f_{\mathrm{g}} t) \fcorr \operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right)\) gereği:</p>
      \[ S(f) = \operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right) = \begin{cases} 1, & |f| &lt; f_{\mathrm{g}} \\ 0, & |f| &gt; f_{\mathrm{g}} \end{cases} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Spektrum \([-f_{\mathrm{g}}, +f_{\mathrm{g}}]\) aralığında genişliği \(2f_{\mathrm{g}}\) ve yüksekliği \(1\) olan saf bir dikdörtgendir; kesim frekansı tam \(f_{\mathrm{g}}\)'dir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a): Nyquist Hızı r_N = 2f_g (T₁ = 1/(2f_g))">
      <p><strong>Frekans bölgesi:</strong> \(S_{\mathrm{a}}(f)\) dikdörtgenleri \(r_{\mathrm{N}} = 2f_{\mathrm{g}}\) aralıkla yan yana dizer:</p>
      \[ S_{\mathrm{a}}(f) = r_{\mathrm{N}}\sum_{n=-\infty}^{\infty}\operatorname{rect}\!\left(\frac{f - n r_{\mathrm{N}}}{2f_{\mathrm{g}}}\right) = 2f_{\mathrm{g}}\sum_{n=-\infty}^{\infty}\operatorname{rect}\!\left(\frac{f - 2n f_{\mathrm{g}}}{2f_{\mathrm{g}}}\right) = 2f_{\mathrm{g}} \quad (\forall f \in \mathbb{R}) \]
      <p><strong>Zaman bölgesi:</strong> Sabit bir spektrumun (\(2f_{\mathrm{g}}\)) ters Fourier dönüşümü \(t=0\)'daki tek bir Dirac darbesidir! Bunu örnekleri yerine koyarak da doğrulayalım (\(t = nT_1 = \frac{n}{2f_{\mathrm{g}}}\)):</p>
      \[ s_{\mathrm{a}}(t) = \sum_{n=-\infty}^{\infty} 2f_{\mathrm{g}}\operatorname{si}\!\left(2\pi f_{\mathrm{g}}\cdot \frac{n}{2f_{\mathrm{g}}}\right)\delta(t - nT_1) = 2f_{\mathrm{g}}\sum_{n=-\infty}^{\infty} \underbrace{\operatorname{si}(\pi n)}_{=1\text{ (n=0), }0\text{ (n}\neq 0\text{)}}\delta(t - nT_1) = 2f_{\mathrm{g}}\cdot \delta(t) \]
      <p><strong>Yeniden oluşturma (Rekonstruktion):</strong> İdeal alçak geçiren filtre \(H_{\mathrm{Rek}}(f) = \frac{1}{r_{\mathrm{N}}}\operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right) \rcorr \frac{2f_{\mathrm{g}}}{r_{\mathrm{N}}}\operatorname{si}(2\pi f_{\mathrm{g}} t)\):</p>
      \[ s(t) = s_{\mathrm{a}}(t) * \underbrace{\frac{2f_{\mathrm{g}}}{r_{\mathrm{N}}}}_{= 1}\operatorname{si}(2\pi f_{\mathrm{g}} t) = 2f_{\mathrm{g}}\,\delta(t) * \operatorname{si}(2\pi f_{\mathrm{g}} t) = 2f_{\mathrm{g}}\operatorname{si}(2\pi f_{\mathrm{g}} t) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Dikdörtgen kopyaları boşluksuz birleşip sabit \(2f_{\mathrm{g}}\) çizgisini oluşturduğu için zaman ortamında tüm yan darbeler sıfırlanır ve tek bir \(\operatorname{si}\)-eğrisi sinyali aynen kurar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): Çift Nyquist Hızı 2r_N = 4f_g (T₂ = 1/(4f_g))">
      <p><strong>Frekans bölgesi:</strong> Kopyalar artık \(4f_{\mathrm{g}}\) aralıkla dizilir; aralarında \(2f_{\mathrm{g}}\) genişliğinde sıfır boşluklar açılır ve yükseklik \(4f_{\mathrm{g}}\) olur:</p>
      \[ S_{\mathrm{a}}(f) = 4f_{\mathrm{g}}\sum_{n=-\infty}^{\infty}\operatorname{rect}\!\left(\frac{f - n\cdot 4f_{\mathrm{g}}}{2f_{\mathrm{g}}}\right) \]
      <p><strong>Zaman bölgesi:</strong> \(t = nT_2 = \frac{n}{4f_{\mathrm{g}}}\) değerlerini \(s(t)\)'ye koyalım:</p>
      \[ s_{\mathrm{a}}(t) = 2f_{\mathrm{g}}\sum_{n=-\infty}^{\infty}\operatorname{si}\!\left(2\pi f_{\mathrm{g}}\cdot \frac{n}{4f_{\mathrm{g}}}\right)\delta(t - nT_2) = 2f_{\mathrm{g}}\sum_{n=-\infty}^{\infty}\operatorname{si}\!\left(\frac{\pi n}{2}\right)\delta(t - nT_2) \]
      <p>Tek ve çift \(n\) değerlerini kontrol edelim: \(n=0 \to 2f_{\mathrm{g}}\); \(n=\pm 1 \to 2f_{\mathrm{g}}\cdot\frac{2}{\pi} \approx 1.273 f_{\mathrm{g}}\); \(n=\pm 2 \to 0\); \(n=\pm 3 \to -2f_{\mathrm{g}}\cdot\frac{2}{3\pi} \approx -0.424 f_{\mathrm{g}}\).</p>
      <p><strong>Yeniden oluşturma:</strong> Filtre kazancı artık \(T_2 = \frac{1}{4f_{\mathrm{g}}}\), yani \(h_{\mathrm{Rek}}(t) = \frac{2f_{\mathrm{g}}}{2r_{\mathrm{N}}}\operatorname{si}(2\pi f_{\mathrm{g}} t) = \frac{1}{2}\operatorname{si}(2\pi f_{\mathrm{g}} t)\):</p>
      \[ s(t) = s_{\mathrm{a}}(t) * \underbrace{\frac{2f_{\mathrm{g}}}{2r_{\mathrm{N}}}}_{=\frac{1}{2}}\operatorname{si}(2\pi f_{\mathrm{g}} t) = \sum_{n=-\infty}^{\infty} f_{\mathrm{g}}\operatorname{si}\!\left(\frac{\pi n}{2}\right)\operatorname{si}\!\big(2\pi f_{\mathrm{g}}(t - nT_2)\big) = 2f_{\mathrm{g}}\operatorname{si}(2\pi f_{\mathrm{g}} t) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(n=0\) bileşeni tek başına yalnızca yarı tepe yüksekliğini (\(f_{\mathrm{g}}\)) verir; diğer yarısı ise \(n=\pm 1, \pm 3, \dots\) noktalarındaki kaydırılmış \(\operatorname{si}\)-eğrilerinin yapıcı toplamından gelir!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-4" viewBox="0 0 780 280" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.4 Çift Nyquist Örneklemesi Spektrum ve Zaman İnterpolasyonu">
      <!-- Top Panel: Frequency Domain for 2r_N = 4f_g -->
      <rect x="8" y="8" width="764" height="122" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="22" y="26" font-size="12" font-weight="800" fill="var(--rwth-blue)">b) Frekans Bölgesi (2r_N = 4f_g): Dikdörtgenler arası 2f_g boşluk ve H_Rek(f) = 1/(4f_g)</text>
      <line x1="60" y1="106" x2="720" y2="106" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="724,106 716,102 716,110" fill="var(--text-muted)" />
      <line x1="390" y1="36" x2="390" y2="112" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- 1 f_g = 45px => rect width 2f_g = 90px, centers at 390, 390+-180 (210, 570) -->
      <rect x="165" y="48" width="90" height="58" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2" />
      <rect x="345" y="48" width="90" height="58" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.2" />
      <rect x="525" y="48" width="90" height="58" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2" />
      <!-- H_Rek(f) dashed green (height 1/(4fg)) -->
      <polyline points="345,106 345,86 435,86 435,106" fill="var(--accent-green-bg)" fill-opacity="0.55" stroke="var(--accent-green)" stroke-width="2.3" stroke-dasharray="5,3" />
      <text x="396" y="44" font-size="10.5" font-weight="700" fill="var(--accent-red)">4f_g</text>
      <text x="442" y="88" font-size="10" font-weight="800" fill="var(--accent-green)">H_Rek(f) = 1/(4f_g)</text>
      <text x="210" y="121" text-anchor="middle" font-size="10" fill="var(--text-muted)">−4f_g</text>
      <text x="345" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">−f_g</text>
      <text x="435" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">+f_g</text>
      <text x="570" y="121" text-anchor="middle" font-size="10" fill="var(--text-muted)">+4f_g</text>
      <text x="732" y="110" font-size="11" font-weight="700" fill="var(--text)">f</text>

      <!-- Bottom Panel: Time Domain Interpolation for 2r_N = 4f_g -->
      <rect x="8" y="138" width="764" height="134" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="22" y="156" font-size="12" font-weight="800" fill="var(--accent-cyan)">b) Zaman Bölgesi İnterpolasyonu: s(t) = 2f_g si(2πf_g t) (mavi) ve örnekler s_a(t) (kırmızı)</text>
      <line x1="60" y1="242" x2="720" y2="242" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="724,242 716,238 716,246" fill="var(--text-muted)" />
      <line x1="390" y1="164" x2="390" y2="262" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Main si curve: T2 = 1/(4fg) = 45px, zeros at +-90px, +-180px, +-270px -->
      <path d="M 120,242 Q 142,250 165,248 Q 188,246 210,242 Q 232,232 255,230 Q 278,230 300,242 Q 322,258 345,204 Q 368,174 390,174 Q 412,174 435,204 Q 458,258 480,242 Q 502,230 525,230 Q 548,232 570,242 Q 592,246 615,248 Q 638,250 660,242" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- Central half-height si component dashed cyan -->
      <path d="M 210,242 Q 255,236 300,242 Q 345,223 390,208 Q 435,223 480,242 Q 525,236 570,242" fill="none" stroke="var(--accent-cyan)" stroke-width="1.7" stroke-dasharray="4,3" />
      <!-- Red sample impulses at n=0 (390), n=+-1 (345, 435), n=+-2 (300, 480 -> 0), n=+-3 (255, 525 -> neg) -->
      <line x1="390" y1="242" x2="390" y2="178" stroke="var(--accent-red)" stroke-width="2.4" /><polygon points="390,172 386,180 394,180" fill="var(--accent-red)" />
      <line x1="345" y1="242" x2="345" y2="206" stroke="var(--accent-red)" stroke-width="2.2" /><polygon points="345,200 341,208 349,208" fill="var(--accent-red)" />
      <line x1="435" y1="242" x2="435" y2="206" stroke="var(--accent-red)" stroke-width="2.2" /><polygon points="435,200 431,208 439,208" fill="var(--accent-red)" />
      <circle cx="300" cy="242" r="3.5" fill="var(--accent-red)" />
      <circle cx="480" cy="242" r="3.5" fill="var(--accent-red)" />
      <line x1="255" y1="242" x2="255" y2="254" stroke="var(--accent-red)" stroke-width="2" /><polygon points="255,259 251,252 259,252" fill="var(--accent-red)" />
      <line x1="525" y1="242" x2="525" y2="254" stroke="var(--accent-red)" stroke-width="2" /><polygon points="525,259 521,252 529,252" fill="var(--accent-red)" />
      <text x="398" y="175" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">2f_g</text>
      <text x="345" y="260" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">−1/(4f_g)</text>
      <text x="435" y="260" text-anchor="middle" font-size="9.5" fill="var(--accent-red)">+1/(4f_g)</text>
      <text x="732" y="246" font-size="11" font-weight="700" fill="var(--text)">t</text>
    </svg>
    <div class="diagram-caption">Şekil 4 (Aufgabe 4.4b): Çift Nyquist hızında (\(4f_{\mathrm{g}}\)) spektrumda geniş boşluk oluşur; zaman ortamında çift indeksli örnekler (\(n=\pm 2,\pm 4,\dots\)) sıfır, tek indeksli örnekler ise kesikli \(\operatorname{si}\)-eğrilerini üst üste ekler.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Her iki durumda da çıkışta <strong>birebir aynı</strong> \(s(t) = 2f_{\mathrm{g}}\operatorname{si}(2\pi f_{\mathrm{g}} t)\) elde edilir! Çünkü her iki hızda da (\(2f_{\mathrm{g}}\) ve \(4f_{\mathrm{g}}\)) örnekleme teoremi sağlanır; \(4f_{\mathrm{g}}\)'deki yüksek genlik (\(4f_{\mathrm{g}}\)), yeniden oluşturma filtresinin \(\frac{1}{4f_{\mathrm{g}}}\) kazancıyla çarpılıp tam \(1\)'e dengelenir.</p>
  </div>
</article>

<!-- AUFGABE 4.5 -->
<article class="aufgabe-card" id="a4-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.5 — Basamak Eğrisi (Treppenkurve / ZOH), \(1/\operatorname{si}\) Denkleştiricisi &amp; Geri Besleme Döngüsü \(H_{\mathrm{R}}(f)\)</div>
    <span class="page-ref">PDF S. 22 (Kitap S. 16) • Çözüm PDF S. 62 (Kitap S. 56)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Kesim frekansı \(f_{\mathrm{g}}\) olan bir alçak geçiren sinyal Nyquist hızı \(r_{\mathrm{N}} = 2f_{\mathrm{g}}\) ile ideal olarak örneklenmekte ve bir <span class="de-term" data-tr="Basamak eğrisi — her örneği T boyunca sabit tutan ZOH yaklaşımı">Treppenkurve</span> \(s_{\mathrm{Tre}}(t)\) ile yaklaşıklanmaktadır.<br />
    <strong>a)</strong> \(s_{\mathrm{Tre}}(t)\) basamak eğrisini zaman ve frekans bölgesinde belirleyiniz.<br />
    <strong>b)</strong> \(s_{\mathrm{Tre}}(t)\)'den \(s(t)\)'yi hatasız yeniden oluşturan bir filtrenin transfer fonksiyonu \(H(f)\)'yi yazınız. (Zaman gecikmeleri dikkate alınmayacaktır!)<br />
    <strong>c)</strong> Böyle bir filtrenin, girişte ideal alçak geçiren (\(f_{\mathrm{g}}\)) ve ardından \(H_{\mathrm{R}}(f)\) ile pozitif geri besleme döngüsü içeren devreyle gerçekleştirilebileceğini gösteriniz ve \(H_{\mathrm{R}}(f)\) (ve \(h_{\mathrm{R}}(t)\)) ifadelerini bulunuz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Sayısal-Analog Çeviricinin (DAC) "Merdiven" Kusurunu Nasıl Düzeltiriz?</div>
    <p>Gerçek bir DAC (Sayısal-Analog Çevirici) sonsuz dar Dirac darbeleri üretemez; bunun yerine her yeni örnek gelene kadar voltajı \(T\) boyunca sabit tutarak merdiven biçimli bir <strong>ZOH (Zero-Order Hold)</strong> basamak eğrisi çıkarır. Bu basamaklama, yüksek frekansları \(\operatorname{si}(\pi f T)\) eğrisiyle biraz bastırır (kenarda \(2/\pi \approx 0.637\)'ye düşer). Bunu düzeltmek için taban bantta \(\frac{1}{\operatorname{si}(\pi f T)}\) kazancıyla telafi eden bir <span class="de-term" data-tr="Denkleştirici filtre — frekans çökmesini tersine çevirip düzleştiren filtre">Entzerrungsfilter</span> gerekir — ve c) şıkkında bu karmaşık eğriyi basit bir geri besleme döngüsüyle kurmanın dahiyane yolunu ispatlıyoruz!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Basamak eğrisini zaman bölgesinde konvolüsyon olarak yaz">
      <p>Her bir \(s(nT)\delta(t-nT)\) darbesini genişliği \(T\) ve yüksekliği \(1\) olan bir dikdörtgen basamağa dönüştürmek için örneklenmiş sinyali \(\operatorname{rect}\!\left(\frac{t}{T}\right)\) ile konvolüsyona sokarız (soruda zaman gecikmeleri ihmal edildiği için nedensel \(\operatorname{rect}\!\left(\frac{t-T/2}{T}\right)\) yerine simetrik \(\operatorname{rect}\!\left(\frac{t}{T}\right)\) kullanılır):</p>
      \[ s_{\mathrm{Tre}}(t) = \left[s(t)\cdot \sum_{n=-\infty}^{\infty}\delta(t - nT)\right] * \operatorname{rect}\!\left(\frac{t}{T}\right) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\delta(t-nT) * \operatorname{rect}(t/T) = \operatorname{rect}((t-nT)/T)\) olduğu için bu konvolüsyon her \(nT\) merkezli \(T\)-genişlikli aralığı \(s(nT)\) sabit değeriyle doldurarak tam bir basamak eğrisi üretir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a): Fourier dönüşümü ile S_Tre(f) spektrumunu çıkar">
      <p>Zaman bölgesindeki konvolüsyon, frekans bölgesinde çarpmaya dönüşür. Ayrıca \(\operatorname{rect}\!\left(\frac{t}{T}\right) \fcorr T\operatorname{si}(\pi f T)\) ve Dirac tarağının FT'si \(\frac{1}{T}\sum_{n=-\infty}^{\infty}\delta\!\left(f - \frac{n}{T}\right)\) olduğundan:</p>
      \[
      \begin{aligned}
      S_{\mathrm{Tre}}(f) &= \left[S(f) * \frac{1}{T}\sum_{n=-\infty}^{\infty}\delta\!\left(f - \frac{n}{T}\right)\right] \cdot T\operatorname{si}(\pi f T) \\
      &= \left[\frac{1}{T}\sum_{n=-\infty}^{\infty} S\!\left(f - \frac{n}{T}\right)\right] \cdot T\operatorname{si}(\pi f T) \\
      &= \left[\sum_{n=-\infty}^{\infty} S\!\left(f - \frac{n}{T}\right)\right] \cdot \operatorname{si}(\pi f T)
      \end{aligned}
      \]
      <p>Burada \(\frac{1}{T}\) ile \(T\) çarpılıp tam \(1\) olur! Taban bantta (\(|f| \le f_{\mathrm{g}} = \frac{1}{2T}\)) yalnızca \(n=0\) kopyası bulunduğu için:</p>
      \[ S_{\mathrm{Tre}}(f) = S(f)\cdot \operatorname{si}(\pi f T) \qquad (|f| \le f_{\mathrm{g}}) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(S_{\mathrm{Tre}}(f)\)'nin iki kusurunu açıkça gördük: (1) \(|f| &gt; f_{\mathrm{g}}\) bölgesinde tamamen sönmemiş yüksek frekanslı yan kopyalar kalır, (2) \(|f| \le f_{\mathrm{g}}\) içinde özgün \(S(f)\) spektrumu \(\operatorname{si}(\pi f T)\) çarpanıyla bükülür.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): Hatasız yeniden oluşturma ve denkleştirme filtresi H(f)">
      <p>Önce \(|f| &gt; f_{\mathrm{g}}\) bölgesindeki tüm yan kopyaları ideal alçak geçiren \(\operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right)\) ile keselim, ardından taban banttaki \(\operatorname{si}(\pi f T)\) bükülmesini tersine çevirmek için \(H(f)\) ile çarpalım:</p>
      \[ S_{\mathrm{Tre}}(f)\cdot H(f) \stackrel{!}{=} S(f) \]
      <p>Taban bantta \(S_{\mathrm{Tre}}(f) = S(f)\operatorname{si}(\pi f T)\) olduğuna göre her iki tarafı \(\operatorname{si}(\pi f T)\) ile bölüp yalnızca \(|f| \le f_{\mathrm{g}}\) aralığını geçiririz:</p>
      \[ \boxed{H(f) = \frac{1}{\operatorname{si}(\pi f T)} \cdot \operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right)} \]
      <p><strong>Sıfıra bölme kontrolü:</strong> Nyquist hızında \(T = \frac{1}{2f_{\mathrm{g}}}\) olduğundan \(|f| \le f_{\mathrm{g}} \implies |\pi f T| \le \frac{\pi}{2}\). \(\operatorname{si}(x)\) fonksiyonunun ilk sıfırı \(|x|=\pi\)'de olduğu için bu aralıkta \(\operatorname{si}(\pi f T) \in \left[\frac{2}{\pi},\, 1\right]\) değerlerini alır — yani payda <strong>asla sıfır olmaz</strong>!</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right)\) olmadan \(\frac{1}{\operatorname{si}(\pi f T)}\) fonksiyonu \(f = \pm 1/T\) noktalarında \(\frac{1}{0} = \infty\) olarak patlardı. Pencereleme hem yan kopyaları keser hem de sıfıra bölmeyi önler!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): Pozitif geri besleme döngüsüyle H_R(f) ve h_R(t) türetimi">
      <p>Devredeki sinyalleri soldan sağa takip edelim:</p>
      <ol>
        <li>Giriş \(S_{\mathrm{Tre}}(f)\) önce kesim frekansı \(f_{\mathrm{g}}\) olan ideal alçak geçirenden geçer ve ara sinyal \(X(f)\) oluşur:
          \[ X(f) = S_{\mathrm{Tre}}(f)\cdot \operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right) \]
        </li>
        <li>Pozitif toplayıcı (<code>+</code>) düğümünde çıkış \(S(f)\), \(X(f)\) ile geri besleme kolu \(H_{\mathrm{R}}(f)\cdot S(f)\)'nin toplamına eşittir:
          \[ S(f) = X(f) + H_{\mathrm{R}}(f)\cdot S(f) \]
        </li>
        <li>\(S(f)\) içeren terimi sola alalım ve \(S(f)\) ortak parantezine alalım:
          \[ S(f) - H_{\mathrm{R}}(f)\,S(f) = X(f) \implies S(f)\,\big[1 - H_{\mathrm{R}}(f)\big] = X(f) \implies \frac{S(f)}{X(f)} = \frac{1}{1 - H_{\mathrm{R}}(f)} \]
        </li>
        <li>Toplam transfer fonksiyonu \(H_{\mathrm{ges}}(f) = \operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right)\cdot \frac{1}{1 - H_{\mathrm{R}}(f)}\) ifadesini b) şıkkındaki \(H(f)\) ile eşitleyelim:
          \[ \frac{1}{1 - H_{\mathrm{R}}(f)} \stackrel{!}{=} \frac{1}{\operatorname{si}(\pi f T)} \implies 1 - H_{\mathrm{R}}(f) = \operatorname{si}(\pi f T) \implies \boxed{H_{\mathrm{R}}(f) = 1 - \operatorname{si}(\pi f T)} \]
        </li>
        <li>Şimdi \(H_{\mathrm{R}}(f)\)'nin ters Fourier dönüşümünü alıp dürtü cevabı \(h_{\mathrm{R}}(t)\)'yi bulalım! \(1 \rcorr \delta(t)\) ve \(T\operatorname{si}(\pi f T) \rcorr \operatorname{rect}\!\left(\frac{t}{T}\right)\) olduğundan her iki tarafı \(T\)'ye bölerek \(\operatorname{si}(\pi f T) \rcorr \frac{1}{T}\operatorname{rect}\!\left(\frac{t}{T}\right)\) yazarız:
          \[ \boxed{H_{\mathrm{R}}(f) = 1 - \operatorname{si}(\pi f T) \quad \rcorr \quad h_{\mathrm{R}}(t) = \delta(t) - \frac{1}{T}\operatorname{rect}\!\left(\frac{t}{T}\right)} \]
        </li>
      </ol>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\frac{1}{\operatorname{si}(\pi f T)}\) gibi bir bölme filtresini doğrudan tasarlamak zordur; ancak \(\delta(t) - \frac{1}{T}\operatorname{rect}(t/T)\) (sinyalin kendisinden \(T\)-ortalamasını çıkaran basit bir blok!) kolayca kurulur ve pozitif geri beslemeye konduğunda \(\frac{1}{1 - H_{\mathrm{R}}(f)}\) kuralıyla tam ters fonksiyonu otomatik üretir!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-5" viewBox="0 0 780 225" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.5 ZOH si Düşüşü ve Geri Besleme Denkleştirici Devresi">
      <!-- Left panel: si(pi f T) vs 1/si(pi f T) -->
      <rect x="8" y="8" width="350" height="208" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="183" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">ZOH Düşüşü si(πfT) &amp; Denkleştirici 1/si(πfT)</text>
      <line x1="36" y1="184" x2="336" y2="184" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="340,184 332,180 332,188" fill="var(--text-muted)" />
      <line x1="183" y1="42" x2="183" y2="192" stroke="var(--text-muted)" stroke-width="1.2" />
      <!-- Horizontal line y=1 at y=114 (height 70px = 1.0, so 1.57 = 110px => y=74, 0.637 = 44.6px => y=139.4) -->
      <line x1="63" y1="114" x2="303" y2="114" stroke="var(--border)" stroke-dasharray="3,3" />
      <!-- Passband limits at +-fg => x=103 and x=263 -->
      <line x1="103" y1="54" x2="103" y2="184" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="4,3" />
      <line x1="263" y1="54" x2="263" y2="184" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="4,3" />
      <!-- si(pi f T) curve (red): peaks at (183,114), drops to (103,139) and (263,139), zero at (23,184) and (343,184) -->
      <path d="M 48,184 Q 78,158 103,139 Q 143,114 183,114 Q 223,114 263,139 Q 288,158 318,184" fill="none" stroke="var(--accent-red)" stroke-width="2.3" />
      <!-- 1/si(pi f T) inside [-fg, +fg] (blue): (103,74) -> (183,114) -> (263,74) -->
      <path d="M 103,74 Q 143,114 183,114 Q 223,114 263,74" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <text x="190" y="108" font-size="10" font-weight="700" fill="var(--text)">1</text>
      <text x="268" y="75" font-size="10" font-weight="700" fill="var(--rwth-blue)">π/2 ≈ 1.57</text>
      <text x="268" y="143" font-size="10" font-weight="700" fill="var(--accent-red)">2/π ≈ 0.64</text>
      <text x="103" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">−f_g</text>
      <text x="263" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">+f_g</text>
      <text x="183" y="200" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>

      <!-- Right panel: Feedback Equalizer Block Diagram (matching PDF p. 16) -->
      <rect x="370" y="8" width="402" height="208" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="571" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">c) Pozitif Geri Beslemeli Denkleştirici Devresi</text>
      <!-- Input s_Tre(t) -->
      <text x="382" y="96" font-size="12" font-weight="700" fill="var(--text)">s_Tre(t)</text>
      <circle cx="432" cy="92" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6" />
      <line x1="435" y1="92" x2="462" y2="92" stroke="var(--text)" stroke-width="2" />
      <polygon points="467,92 459,88 459,96" fill="var(--text)" />
      <!-- Ideal TP box -->
      <rect x="467" y="64" width="96" height="56" rx="7" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="515" y="87" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">idealer</text>
      <text x="515" y="103" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">Tiefpass</text>
      <text x="515" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="var(--rwth-blue)">f_g</text>
      <!-- Arrow TP to Summer -->
      <line x1="563" y1="92" x2="594" y2="92" stroke="var(--text)" stroke-width="2" />
      <polygon points="599,92 591,88 591,96" fill="var(--text)" />
      <!-- Summer + -->
      <circle cx="614" cy="92" r="15" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2.2" />
      <text x="614" y="97" text-anchor="middle" font-size="17" font-weight="800" fill="var(--accent-green)">+</text>
      <!-- Output arrow -->
      <line x1="629" y1="92" x2="725" y2="92" stroke="var(--text)" stroke-width="2" />
      <circle cx="728" cy="92" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6" />
      <text x="736" y="96" font-size="12" font-weight="800" fill="var(--accent-green)">s(t)</text>
      <!-- Feedback tap at x=700 -->
      <circle cx="700" cy="92" r="3.5" fill="var(--text)" />
      <polyline points="700,92 700,162 688,162" fill="none" stroke="var(--text)" stroke-width="2" />
      <polygon points="682,162 690,158 690,166" fill="var(--text)" />
      <!-- Feedback block H_R(f) -->
      <rect x="626" y="144" width="56" height="36" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="654" y="166" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">H_R(f)</text>
      <!-- Return wire to summer bottom -->
      <polyline points="626,162 614,162 614,113" fill="none" stroke="var(--text)" stroke-width="2" />
      <polygon points="614,107 610,115 618,115" fill="var(--text)" />
      <text x="571" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">H_R(f) = 1 − si(πfT)   ●─∘   h_R(t) = δ(t) − (1/T) rect(t/T)</text>
    </svg>
    <div class="diagram-caption">Şekil 5 (Aufgabe 4.5): Sol grafikte \(\operatorname{si}(\pi f T)\) düşüşü ve \(1/\operatorname{si}(\pi f T)\) telafisi; sağda ise bu denkleştirmeyi gerçekleştiren pozitif geri besleme döngüsü.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>DC'de (\(f=0\)) \(\operatorname{si}(0)=1 \implies H_{\mathrm{R}}(0)=0\) (geri besleme yok, kazanç \(1\)). Geçirme bandı kenarı \(f=f_{\mathrm{g}}=\frac{1}{2T}\)'de \(H_{\mathrm{R}}(f_{\mathrm{g}}) = 1 - \frac{2}{\pi} \approx 0.363 &lt; 1\) olduğundan döngü kazancı daima \(1\)'den küçüktür ve pozitif geri besleme <strong>kararlı</strong> kalır: \(\frac{1}{1 - 0.363} \approx 1.571 = \frac{\pi}{2}\)!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Geri Besleme İşaretine Dikkat!</div>
    <p>Kontrol mühendisliğinde alışkanlıkla \(\frac{1}{1 + H_{\mathrm{R}}(f)}\) yazma! Şekildeki toplayıcıda <strong>eksi işareti yok</strong>, pozitif geri besleme (<code>+</code>) var; bu yüzden formül \(\frac{1}{1 - H_{\mathrm{R}}(f)}\) olur! Ayrıca \(\operatorname{si}(\pi f T)\)'nin ters FT'sinde \(\frac{1}{T}\) çarpanını unutma.</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 17 -->
<div class="practice-card" id="st17-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 17 (Soru Tipi 17 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">Örnekleme • Sonlu Eğimli TP • ZOH</span>
  </div>
  <p><strong>a)</strong> \(s(t) = \cos(2\pi F t)\) (\(F = 10\,\mathrm{kHz}\)) sinyali \(r = \frac{7}{4}F = 17.5\,\mathrm{kHz}\) hızıyla ideal olarak örneklenip kesim frekansı \(f_{\mathrm{g}} = 1.1 F = 11\,\mathrm{kHz}\) (kazanç \(1\)) olan ideal bir alçak geçiren filtreden geçiriliyor. Çıkış sinyali \(g(t)\)'yi ve hatasız yeniden oluşturma için gereken minimum \(r_{\min}\) hızını bulunuz.<br />
  <strong>b)</strong> Bant genişliği \(f_{\mathrm{g}} = 6\,\mathrm{kHz}\) olan bir sinyal, geçirme bandı \(f_1 = 6\,\mathrm{kHz}\) ve durdurma bandı \(f_2 = 9\,\mathrm{kHz}\) olan sonlu eğimli bir filtreyle hatasız yeniden oluşturulacaktır. Minimum örnekleme hızı \(r_{\min}\) kaç \(\mathrm{kHz}\) olmalıdır?<br />
  <strong>c)</strong> ZOH basamak eğrisi uygulandığında \(f = \frac{1}{4T}\) frekansında \(\operatorname{si}(\pi f T)\) sönümlemesini ve Aufgabe 4.5(c)'deki geri besleme filtresi \(H_{\mathrm{R}}\!\left(\frac{1}{4T}\right)\) değerini hesaplayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(n=0, \pm 1, \pm 2\) için \(nr \pm F\) konumlarını hesapla ve hangilerinin \([-1.1F, +1.1F]\) içine düştüğünü işaretle. (b) İlk spektral kopyanın sol kenarı \(r - f_{\mathrm{g}}\) en az \(f_2\) olmalıdır.</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(S_{\mathrm{a}}(f) = \frac{1}{2T}\sum [\delta(f-(nr-F))+\delta(f-(nr+F))]\) ve alias sınır koşulu \(r - F &gt; f_{\mathrm{g}}\). (b) \(r_{\min} = f_2 + f_{\mathrm{g}}\). (c) \(\operatorname{si}(x) = \frac{\sin x}{x}\) ve \(H_{\mathrm{R}}(f) = 1 - \operatorname{si}(\pi f T)\).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(r_1 - F = +0.75F\) içeride, \(r_{\min} &gt; 21\,\mathrm{kHz}\). (b) \(r_{\min} = 15\,\mathrm{kHz}\). (c) \(\operatorname{si}(\pi/4) = \frac{2\sqrt{2}}{\pi} \approx 0.9003\).</div>

  <details class="sol-box">
    <summary>✅ Adım Adım Tam Çözümü Göster (Pratik 17)</summary>
    <div class="sol-body">
      <p><strong>a)</strong> \(r = 1.75F\) için darbe konumları (\(nr \pm F\)):</p>
      <ul>
        <li>\(n=0\): \(\pm F = \pm 1.00F\) (\(|f| \le 1.1F\) içinde ✓)</li>
        <li>\(n=+1\): \(r - F = +0.75F = +\frac{3}{4}F\) (içinde ✓), \(r + F = +2.75F\) (dışında)</li>
        <li>\(n=-1\): \(-r + F = -0.75F = -\frac{3}{4}F\) (içinde ✓), \(-r - F = -2.75F\) (dışında)</li>
        <li>\(n=\pm 2\): \(\pm(2r - F) = \pm 2.50F &gt; 1.1F\) (dışında)</li>
      </ul>
      \[ g(t) = \frac{1}{T}\left[\cos\!\left(2\pi\cdot\frac{3}{4}F t\right) + \cos(2\pi F t)\right] \quad \big(7.5\,\mathrm{kHz} \text{ alias} + 10\,\mathrm{kHz} \text{ özgün}\big) \]
      <p>Hatasız yeniden oluşturma sınırı: \(r - F &gt; f_{\mathrm{g}} = 1.1F \implies r &gt; 2.1F = 21\,\mathrm{kHz}\).</p>
      <p><strong>b)</strong> \(f_1 = f_{\mathrm{g}} = 6\,\mathrm{kHz}\) şartı sağlanıyor. Durdurma kenarı şartı:</p>
      \[ r_{\min} = f_2 + f_{\mathrm{g}} = 9\,\mathrm{kHz} + 6\,\mathrm{kHz} = 15\,\mathrm{kHz} \quad (&gt; r_{\mathrm{N}} = 12\,\mathrm{kHz}) \]
      <p><strong>c)</strong> \(f = \frac{1}{4T} \implies \pi f T = \frac{\pi}{4}\):</p>
      \[ \operatorname{si}\!\left(\frac{\pi}{4}\right) = \frac{\sin(\pi/4)}{\pi/4} = \frac{\sqrt{2}/2}{\pi/4} = \frac{2\sqrt{2}}{\pi} \approx 0.9003 \]
      \[ H_{\mathrm{R}}\!\left(\frac{1}{4T}\right) = 1 - \operatorname{si}\!\left(\frac{\pi}{4}\right) = 1 - \frac{2\sqrt{2}}{\pi} \approx 0.0997 \]
      <p><strong>Kontrol:</strong> Denkleştirici kazancı \(\frac{1}{1 - 0.0997} = \frac{1}{0.9003} \approx 1.1107 = \frac{\pi}{2\sqrt{2}}\) — sönümlemeyi tam \(1.000\)'e telafi eder ✓.</p>
    </div>
  </details>
</div>

<!-- ====================================================================== -->
<!-- SORU TİPİ 18: AUFGABE 4.6 (a-j), 4.7, 4.9 -->
<!-- ====================================================================== -->
<div class="rezept-box">
  <div class="rezept-title">🧪 SORU TİPİ 18 (Aufgabe 4.6 a–j, 4.7, 4.9) — Çözüm Tarifi (Rezept): Zaman-Ayrık Sinyal Dönüşümleri &amp; Ayrık Konvolüsyon</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Ayrık diziler \(s(n)\), \(\varepsilon(n)\), \(\delta(n)\) üzerinde kaydırma/yansıtma/dezimation/genişletme/fark/akümülasyon çizimi veya \(g(n) = s_1(n) * s_2(n)\) ayrık konvolüsyonu isteniyorsa şu tarifi uygula:</p>
  <ol>
    <li><strong>Değer Tablosu Çıkar (Asla Ezbere Çizme!):</strong> Önce özgün dizinin sıfırdan farklı olduğu indeksleri tablo hâlinde yaz: örneğin \(s(1)=1, s(2)=2, s(3)=3, s(4)=4\).</li>
    <li><strong>İç Argüman Yerine Koyma Yöntemi:</strong> \(s(a n + b)\) çizmek için her tam sayı \(n\)'yi tek tek yerine koy ve \(a n + b\) değerinin tabloda nereye düştüğüne bak! Bu yöntem \(s(1-n)\) gibi yansıtma+kaydırma tuzaklarında %100 hatasızdır.</li>
    <li><strong>Ayrık Konvolüsyonda İki Altın Yol:</strong>
      <ul>
        <li><em>Uzun dikdörtgenlerde (4.7):</em> \(g(n) = \sum_m s_1(m)s_2(n-m)\) örtüşme genişliğini say; çıkış uzunluğu \(L_g = L_1 + L_2 - 1\).</li>
        <li><em>Kısa \(\delta\)-toplamlarında (4.9):</em> Polinom çarpar gibi dağıt ve \(\delta(n-a)*\delta(n-b) = \delta(n-a-b)\) kuralını kullan!</li>
      </ul>
    </li>
    <li><strong>Toplam Kuralı (Summensatz) Doğrulaması:</strong> Konvolüsyon bitince mutlaka \(\sum g(n) \stackrel{?}{=} \left(\sum s(n)\right)\cdot\left(\sum h(n)\right)\) kontrolünü yap!</li>
  </ol>
</div>

<!-- AUFGABE 4.6 -->
<article class="aufgabe-card" id="a4-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.6 — Zaman-Ayrık Rampa Sinyalinin TÜM 10 Dönüşümü (a–j)</div>
    <span class="page-ref">PDF S. 22 (Kitap S. 16) • Çözüm PDF S. 63 (Kitap S. 57)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Verilen zaman-ayrık rampa darbesi (<span class="de-term" data-tr="Zaman-ayrık rampa darbesi">zeitdiskreter Rampenimpuls</span>):</p>
    \[ s(n) = n\,\big[\varepsilon(n) - \varepsilon(n - 5)\big] \]
    <p>Bu sinyal yardımıyla şu 10 diziyi çiziniz:<br />
    <strong>a)</strong> \(s(n)\) &emsp;
    <strong>b)</strong> \(s(n+2)\) &emsp;
    <strong>c)</strong> \(s(-n)\) &emsp;
    <strong>d)</strong> \(s(1-n)\) &emsp;
    <strong>e)</strong> \(2s(n)\cdot\varepsilon(n-2)\)<br />
    <strong>f)</strong> \(s(2n)\) &emsp;
    <strong>g)</strong> \(s(n)\cdot\delta(n-2)\) &emsp;
    <strong>h)</strong> \(g(n)=\sum_{m=-\infty}^{n} s(m)\) &emsp;
    <strong>i)</strong> \(s(n)-s(n-1)\) &emsp;
    <strong>j)</strong> \(g(n)=\begin{cases} s(n/2), & n \text{ çift (gerade)} \\ 0, & n \text{ tek (ungerade)} \end{cases}\)</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Önce s(n) = n[ε(n) − ε(n−5)] penceresini ve temel değerleri kur">
      <p>Pencere farkı \(w(n) = \varepsilon(n) - \varepsilon(n - 5)\): \(\varepsilon(n)\) fonksiyonu \(n \ge 0\)'da \(1\)'dir; \(\varepsilon(n-5)\) fonksiyonu \(n \ge 5\)'te \(1\)'dir. Dolayısıyla fark yalnızca \(n \in \{0, 1, 2, 3, 4\}\) için \(1\), diğer her tam sayıda \(0\)'dır!</p>
      <p>\(n\) ile çarptığımızda (\(n=0\) için \(0 \cdot 1 = 0\) olduğuna dikkat!):</p>
      \[ s(0)=0,\quad s(1)=1,\quad s(2)=2,\quad s(3)=3,\quad s(4)=4, \quad \text{diğer tüm } n \text{ için } s(n)=0 \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(n=5\) noktasında \(\varepsilon(5)-\varepsilon(0) = 1 - 1 = 0\) olur; yani rampa \(n=5\)'te değil, tam <strong>\(n=4\)</strong> noktasında biter!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b, c, d): Kaydırma s(n+2), Yansıtma s(−n) ve Yansıtma+Kaydırma s(1−n)">
      <ul>
        <li><strong>b) \(s(n + 2)\) (<span class="de-term" data-tr="Sola kaydırma">Linksverschiebung</span>):</strong> İç argüman \(n+2 \in \{1,2,3,4\} \iff n \in \{-1, 0, 1, 2\}\).
          \(n=-1 \to s(1)=1\); \(n=0 \to s(2)=2\); \(n=1 \to s(3)=3\); \(n=2 \to s(4)=4\).</li>
        <li><strong>c) \(s(-n)\) (<span class="de-term" data-tr="n=0 eksenine göre yansıtma">Spiegelung</span>):</strong> \(-n \in \{1,2,3,4\} \iff n \in \{-4,-3,-2,-1\}\).
          \(n=-4 \to 4\); \(n=-3 \to 3\); \(n=-2 \to 2\); \(n=-1 \to 1\).</li>
        <li><strong>d) \(s(1 - n)\) (<span class="de-term" data-tr="Yansıtma ve 1 birim sağa kaydırma">Spiegelung &amp; Rechtsverschiebung</span>):</strong> \(s(1-n) = s(-(n-1))\)! Yerine koyarak kontrol edelim: \(1 - n \in \{1,2,3,4\} \iff n \in \{0,-1,-2,-3\}\).
          \(n=-3 \to s(4)=4\); \(n=-2 \to s(3)=3\); \(n=-1 \to s(2)=2\); \(n=0 \to s(1)=1\).</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(s(1-n)\) ifadesinde <code>+1</code> işareti öğrencileri sola kaydırmaya iter; ancak <code>-n</code> önündeki eksi yüzünden \(s(-n)\) grafiği <strong>1 birim sağa</strong> kayar! Yerine koyma yöntemi bu hatayı sıfırlar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (e, f, g): Pencereleme 2s(n)ε(n−2), Dezimation s(2n) ve Süzme s(n)δ(n−2)">
      <ul>
        <li><strong>e) \(2s(n)\cdot\varepsilon(n-2)\) (<span class="de-term" data-tr="Yükseltme ve zaman sınırlama">Verstärkung &amp; Zeitbegrenzung</span>):</strong> \(\varepsilon(n-2)\) yalnızca \(n \ge 2\) için \(1\)'dir; \(n=1\) sıfırlanır, kalanlar 2 ile çarpılır:
          \(n=2 \to 2\cdot 2 = 4\); \(n=3 \to 2\cdot 3 = 6\); \(n=4 \to 2\cdot 4 = 8\).</li>
        <li><strong>f) \(s(2n)\) (<span class="de-term" data-tr="Seyreltme / yalnızca her 2. örneği alma">Dezimation</span>):</strong> Her tam sayı \(n\) için \(2n\) değerini \(s\)'ye veririz:
          \(n=0 \to s(0)=0\); \(n=1 \to s(2)=2\); \(n=2 \to s(4)=4\); \(n=3 \to s(6)=0\). (Tek indeksli \(s(1)=1\) ve \(s(3)=3\) değerleri <strong>kalıcı olarak atılır</strong>!)</li>
        <li><strong>g) \(s(n)\cdot\delta(n-2)\) (<span class="de-term" data-tr="Tek bir örneği süzüp alma">Abtastung / Ausblenden</span>):</strong> \(\delta(n-2)\) yalnızca \(n=2\)'de \(1\)'dir. Dolayısıyla sadece \(n=2\)'de \(s(2)\cdot 1 = 2\) kalır, diğer her yer \(0\)'dır!</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Ayrık zaman ölçeklemesi \(s(2n)\), sürekli zamandaki gibi sinyali sadece "daraltmakla" kalmaz; tam sayı ızgarası yüzünden aradaki tek örnekleri siler (bilgi kaybı!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (h, i, j): Yürüyen Toplam, Ayrık Fark ve 0-Eklemeli Genişletme (Dehnung)">
      <ul>
        <li><strong>h) \(g(n) = \sum_{m=-\infty}^{n} s(m)\) (<span class="de-term" data-tr="Yürüyen biriktirme / ayrık integral">laufende Akkumulation</span>):</strong> Sol baştan başlayarak \(n\)'ye kadar tüm değerleri toplarız:
          \(n \le 0 \to 0\); \(n=1 \to 1\); \(n=2 \to 1+2=3\); \(n=3 \to 3+3=6\); \(n=4 \to 6+4=10\); \(n \ge 5 \to 10 + 0 = 10\) (sonsuza dek 10'da sabit kalır!).</li>
        <li><strong>i) \(s(n) - s(n - 1)\) (<span class="de-term" data-tr="Ayrık türev / 1. geriye fark">diskrete Differentiation</span>):</strong> Her adımda şimdiki değerden bir öncekini çıkarırız:
          \(n \le 0 \to 0\); \(n=1 \to 1-0=+1\); \(n=2 \to 2-1=+1\); \(n=3 \to 3-2=+1\); \(n=4 \to 4-3=+1\); <strong>\(n=5 \to s(5)-s(4) = 0 - 4 = -4\)</strong>; \(n \ge 6 \to 0-0=0\).</li>
        <li><strong>j) \(g(n) = s(n/2)\) (\(n\) çift), \(0\) (\(n\) tek) (<span class="de-term" data-tr="Sıfır eklemeli genişletme / upsampling">Dehnung</span>):</strong> Çift indekslere eski değerler yerleşir, tek indekslere \(0\) doldurulur:
          \(n=2 \to s(1)=1\); \(n=4 \to s(2)=2\); \(n=6 \to s(3)=3\); \(n=8 \to s(4)=4\); tek sayılar (\(1,3,5,7\)) ve \(n \ge 9\) hep \(0\)!</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> i) şıkkındaki \(n=5\)'teki \(-4\) düşüşü rampa sonundaki ani sıfırlanmanın ayrık türevidir. j) şıkkında ise \(n/2\) tek sayılarda tam sayı olmadığından \(s(n/2)\) tanımsız kalırdı; bu yüzden tek indekslere açıkça \(0\) atanır!</div>
    </div>
  </div>

  <!-- COMPLETE VALUE TABLE FOR ALL 10 SUBPARTS -->
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Şık / İfade</th>
          <th>−4</th><th>−3</th><th>−2</th><th>−1</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>a)</strong> \(s(n)\)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td><td><strong>2</strong></td><td><strong>3</strong></td><td><strong>4</strong></td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td><strong>b)</strong> \(s(n+2)\)</td><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td><td><strong>2</strong></td><td><strong>3</strong></td><td><strong>4</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td><strong>c)</strong> \(s(-n)\)</td><td><strong>4</strong></td><td><strong>3</strong></td><td><strong>2</strong></td><td><strong>1</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td><strong>d)</strong> \(s(1-n)\)</td><td>0</td><td><strong>4</strong></td><td><strong>3</strong></td><td><strong>2</strong></td><td><strong>1</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td><strong>e)</strong> \(2s(n)\varepsilon(n-2)\)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>4</strong></td><td><strong>6</strong></td><td><strong>8</strong></td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td><strong>f)</strong> \(s(2n)\)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>2</strong></td><td><strong>4</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td><strong>g)</strong> \(s(n)\delta(n-2)\)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>2</strong></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td><strong>h)</strong> \(\sum_{m=-\infty}^n s(m)\)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td><td><strong>3</strong></td><td><strong>6</strong></td><td><strong>10</strong></td><td><strong>10</strong></td><td><strong>10</strong></td><td><strong>10</strong></td><td><strong>10</strong></td></tr>
        <tr><td><strong>i)</strong> \(s(n)-s(n-1)\)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>−4</strong></td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td><strong>j)</strong> \(s(n/2)\) çift / \(0\) tek</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td><td>0</td><td><strong>2</strong></td><td>0</td><td><strong>3</strong></td><td>0</td><td><strong>4</strong></td></tr>
      </tbody>
    </table>
  </div>

  <!-- STEM PLOT SVG 1: Window + (a) through (e) -->
  <div class="diagram-box">
    <svg id="u4a-svg-4-6-top" viewBox="0 0 780 315" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.6 Şıklar a–e Stem Grafikleri">
      <!-- Row 1: Panel 0 (window), Panel a, Panel b -->
      <!-- Panel 0: ε(n) & -ε(n-5) -->
      <rect x="8" y="8" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="132" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">Pencere: ε(n) (yeşil) &amp; −ε(n−5) (kırmızı)</text>
      <line x1="22" y1="88" x2="242" y2="88" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="72" y1="36" x2="72" y2="140" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=-1..6 step 22px, n=0 at 72 -->
      <circle cx="50" cy="88" r="2.8" fill="var(--text-muted)" />
      <line x1="72" y1="88" x2="72" y2="56" stroke="var(--accent-green)" stroke-width="2" /><circle cx="72" cy="56" r="3.4" fill="var(--accent-green)" />
      <line x1="94" y1="88" x2="94" y2="56" stroke="var(--accent-green)" stroke-width="2" /><circle cx="94" cy="56" r="3.4" fill="var(--accent-green)" />
      <line x1="116" y1="88" x2="116" y2="56" stroke="var(--accent-green)" stroke-width="2" /><circle cx="116" cy="56" r="3.4" fill="var(--accent-green)" />
      <line x1="138" y1="88" x2="138" y2="56" stroke="var(--accent-green)" stroke-width="2" /><circle cx="138" cy="56" r="3.4" fill="var(--accent-green)" />
      <line x1="160" y1="88" x2="160" y2="56" stroke="var(--accent-green)" stroke-width="2" /><circle cx="160" cy="56" r="3.4" fill="var(--accent-green)" />
      <line x1="182" y1="88" x2="182" y2="56" stroke="var(--accent-green)" stroke-width="2" /><circle cx="182" cy="56" r="3.4" fill="var(--accent-green)" />
      <line x1="204" y1="88" x2="204" y2="56" stroke="var(--accent-green)" stroke-width="2" /><circle cx="204" cy="56" r="3.4" fill="var(--accent-green)" />
      <!-- -eps(n-5) at n=5 (182), n=6 (204) -->
      <line x1="182" y1="88" x2="182" y2="120" stroke="var(--accent-red)" stroke-width="2" /><circle cx="182" cy="120" r="3.4" fill="var(--accent-red)" />
      <line x1="204" y1="88" x2="204" y2="120" stroke="var(--accent-red)" stroke-width="2" /><circle cx="204" cy="120" r="3.4" fill="var(--accent-red)" />
      <text x="72" y="102" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="160" y="102" text-anchor="middle" font-size="9" fill="var(--accent-green)">4</text>
      <text x="182" y="135" text-anchor="middle" font-size="9" fill="var(--accent-red)">5 (iptal)</text>

      <!-- Panel a: s(n) -->
      <rect x="266" y="8" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="390" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) s(n) = n[ε(n)−ε(n−5)]</text>
      <line x1="280" y1="126" x2="500" y2="126" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="334" y1="36" x2="334" y2="132" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 334, step 26px, unit y=18px -->
      <circle cx="308" cy="126" r="2.8" fill="var(--text-muted)" />
      <circle cx="334" cy="126" r="3" fill="var(--rwth-blue)" />
      <line x1="360" y1="126" x2="360" y2="108" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="360" cy="108" r="3.8" fill="var(--rwth-blue)" /><text x="360" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">1</text>
      <line x1="386" y1="126" x2="386" y2="90" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="386" cy="90" r="3.8" fill="var(--rwth-blue)" /><text x="386" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">2</text>
      <line x1="412" y1="126" x2="412" y2="72" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="412" cy="72" r="3.8" fill="var(--rwth-blue)" /><text x="412" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">3</text>
      <line x1="438" y1="126" x2="438" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="438" cy="54" r="3.8" fill="var(--rwth-blue)" /><text x="438" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">4</text>
      <circle cx="464" cy="126" r="2.8" fill="var(--text-muted)" />
      <text x="334" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="360" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="386" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="412" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="438" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">4</text>
      <text x="464" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>

      <!-- Panel b: s(n+2) -->
      <rect x="524" y="8" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="648" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">b) s(n + 2) — Sola Kaydırma</text>
      <line x1="538" y1="126" x2="758" y2="126" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="628" y1="36" x2="628" y2="132" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 628, step 26px -->
      <circle cx="576" cy="126" r="2.8" fill="var(--text-muted)" />
      <line x1="602" y1="126" x2="602" y2="108" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="602" cy="108" r="3.8" fill="var(--accent-cyan)" /><text x="602" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">1</text>
      <line x1="628" y1="126" x2="628" y2="90" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="628" cy="90" r="3.8" fill="var(--accent-cyan)" /><text x="628" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">2</text>
      <line x1="654" y1="126" x2="654" y2="72" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="654" cy="72" r="3.8" fill="var(--accent-cyan)" /><text x="654" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">3</text>
      <line x1="680" y1="126" x2="680" y2="54" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="680" cy="54" r="3.8" fill="var(--accent-cyan)" /><text x="680" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">4</text>
      <circle cx="706" cy="126" r="2.8" fill="var(--text-muted)" />
      <text x="602" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">−1</text>
      <text x="628" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="654" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="680" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>

      <!-- Row 2: Panel c, Panel d, Panel e -->
      <!-- Panel c: s(-n) -->
      <rect x="8" y="162" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="132" y="179" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">c) s(−n) — Yansıtma</text>
      <line x1="22" y1="280" x2="242" y2="280" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="186" y1="190" x2="186" y2="286" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 186, step 26px -->
      <line x1="82" y1="280" x2="82" y2="208" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="82" cy="208" r="3.8" fill="var(--accent-purple)" /><text x="82" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">4</text>
      <line x1="108" y1="280" x2="108" y2="226" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="108" cy="226" r="3.8" fill="var(--accent-purple)" /><text x="108" y="220" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">3</text>
      <line x1="134" y1="280" x2="134" y2="244" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="134" cy="244" r="3.8" fill="var(--accent-purple)" /><text x="134" y="238" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">2</text>
      <line x1="160" y1="280" x2="160" y2="262" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="160" cy="262" r="3.8" fill="var(--accent-purple)" /><text x="160" y="256" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">1</text>
      <circle cx="186" cy="280" r="3" fill="var(--accent-purple)" />
      <circle cx="212" cy="280" r="2.8" fill="var(--text-muted)" />
      <text x="82" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">−4</text>
      <text x="108" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">−3</text>
      <text x="134" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">−2</text>
      <text x="160" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">−1</text>
      <text x="186" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>

      <!-- Panel d: s(1-n) -->
      <rect x="266" y="162" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="390" y="179" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">d) s(1 − n) — Yansıtma + Sağa 1</text>
      <line x1="280" y1="280" x2="500" y2="280" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="438" y1="190" x2="438" y2="286" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 438, step 26px -->
      <line x1="360" y1="280" x2="360" y2="208" stroke="var(--accent-red)" stroke-width="2.4" /><circle cx="360" cy="208" r="3.8" fill="var(--accent-red)" /><text x="360" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">4</text>
      <line x1="386" y1="280" x2="386" y2="226" stroke="var(--accent-red)" stroke-width="2.4" /><circle cx="386" cy="226" r="3.8" fill="var(--accent-red)" /><text x="386" y="220" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">3</text>
      <line x1="412" y1="280" x2="412" y2="244" stroke="var(--accent-red)" stroke-width="2.4" /><circle cx="412" cy="244" r="3.8" fill="var(--accent-red)" /><text x="412" y="238" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">2</text>
      <line x1="438" y1="280" x2="438" y2="262" stroke="var(--accent-red)" stroke-width="2.4" /><circle cx="438" cy="262" r="3.8" fill="var(--accent-red)" /><text x="438" y="256" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">1</text>
      <circle cx="464" cy="280" r="2.8" fill="var(--text-muted)" />
      <text x="360" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">−3</text>
      <text x="386" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">−2</text>
      <text x="412" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">−1</text>
      <text x="438" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="464" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>

      <!-- Panel e: 2s(n)ε(n-2) -->
      <rect x="524" y="162" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="648" y="179" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">e) 2·s(n)·ε(n − 2) (Yükseltme &amp; Kesme)</text>
      <line x1="538" y1="280" x2="758" y2="280" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="590" y1="190" x2="590" y2="286" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 590, step 26px, unit y=9px -->
      <circle cx="590" cy="280" r="2.8" fill="var(--text-muted)" />
      <circle cx="616" cy="280" r="2.8" fill="var(--text-muted)" />
      <line x1="642" y1="280" x2="642" y2="244" stroke="var(--accent-amber)" stroke-width="2.4" /><circle cx="642" cy="244" r="3.8" fill="var(--accent-amber)" /><text x="642" y="238" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">4</text>
      <line x1="668" y1="280" x2="668" y2="226" stroke="var(--accent-amber)" stroke-width="2.4" /><circle cx="668" cy="226" r="3.8" fill="var(--accent-amber)" /><text x="668" y="220" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">6</text>
      <line x1="694" y1="280" x2="694" y2="208" stroke="var(--accent-amber)" stroke-width="2.4" /><circle cx="694" cy="208" r="3.8" fill="var(--accent-amber)" /><text x="694" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">8</text>
      <circle cx="720" cy="280" r="2.8" fill="var(--text-muted)" />
      <text x="590" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="642" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="668" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="694" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">4</text>
      <text x="720" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>
    </svg>
    <div class="diagram-caption">Şekil 6A (Aufgabe 4.6 a–e): Pencere oluşumu ile ilk 5 dönüşümün stem grafikleri.</div>
  </div>

  <!-- STEM PLOT SVG 2: (f) through (j) -->
  <div class="diagram-box">
    <svg id="u4a-svg-4-6-bot" viewBox="0 0 780 315" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.6 Şıklar f–j Stem Grafikleri">
      <!-- Row 1: f, g, h -->
      <!-- Panel f: s(2n) -->
      <rect x="8" y="8" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="132" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">f) s(2n) — Dezimation (Her 2. örnek)</text>
      <line x1="22" y1="126" x2="242" y2="126" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="74" y1="36" x2="74" y2="132" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <circle cx="74" cy="126" r="2.8" fill="var(--text-muted)" />
      <line x1="106" y1="126" x2="106" y2="90" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="106" cy="90" r="3.8" fill="var(--rwth-blue)" /><text x="106" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">2</text>
      <line x1="138" y1="126" x2="138" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="138" cy="54" r="3.8" fill="var(--rwth-blue)" /><text x="138" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">4</text>
      <circle cx="170" cy="126" r="2.8" fill="var(--text-muted)" />
      <circle cx="202" cy="126" r="2.8" fill="var(--text-muted)" />
      <text x="74" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="106" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="138" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="170" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>

      <!-- Panel g: s(n)δ(n-2) -->
      <rect x="266" y="8" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="390" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">g) s(n)·δ(n − 2) — Tek Örnek Süzme</text>
      <line x1="280" y1="126" x2="500" y2="126" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="332" y1="36" x2="332" y2="132" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <circle cx="332" cy="126" r="2.8" fill="var(--text-muted)" />
      <circle cx="364" cy="126" r="2.8" fill="var(--text-muted)" />
      <line x1="396" y1="126" x2="396" y2="76" stroke="var(--accent-cyan)" stroke-width="2.6" /><circle cx="396" cy="76" r="4.2" fill="var(--accent-cyan)" /><text x="396" y="69" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">2</text>
      <circle cx="428" cy="126" r="2.8" fill="var(--text-muted)" />
      <circle cx="460" cy="126" r="2.8" fill="var(--text-muted)" />
      <text x="332" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="364" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="396" y="140" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-cyan)">2</text>
      <text x="428" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>

      <!-- Panel h: Accumulation -->
      <rect x="524" y="8" width="248" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="648" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">h) Σ s(m) — Yürüyen Akümülasyon</text>
      <line x1="538" y1="126" x2="758" y2="126" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="566" y1="36" x2="566" y2="132" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 566, step 27px, unit y=7.2px (10 -> 72px => y=54) -->
      <circle cx="566" cy="126" r="2.8" fill="var(--text-muted)" />
      <line x1="593" y1="126" x2="593" y2="118.8" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="593" cy="118.8" r="3.4" fill="var(--accent-green)" /><text x="593" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">1</text>
      <line x1="620" y1="126" x2="620" y2="104.4" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="620" cy="104.4" r="3.4" fill="var(--accent-green)" /><text x="620" y="98" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">3</text>
      <line x1="647" y1="126" x2="647" y2="82.8" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="647" cy="82.8" r="3.4" fill="var(--accent-green)" /><text x="647" y="76" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">6</text>
      <line x1="674" y1="126" x2="674" y2="54" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="674" cy="54" r="3.4" fill="var(--accent-green)" /><text x="674" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">10</text>
      <line x1="701" y1="126" x2="701" y2="54" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="701" cy="54" r="3.4" fill="var(--accent-green)" /><text x="701" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">10</text>
      <line x1="728" y1="126" x2="728" y2="54" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="728" cy="54" r="3.4" fill="var(--accent-green)" /><text x="728" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-green)">10</text>
      <text x="748" y="57" font-size="11" font-weight="700" fill="var(--accent-green)">…</text>
      <text x="566" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="593" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="620" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="647" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="674" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">4</text>
      <text x="701" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>
      <text x="728" y="140" text-anchor="middle" font-size="9" fill="var(--text-muted)">6</text>

      <!-- Row 2: i (left 370px) and j (right 384px) -->
      <!-- Panel i: s(n) - s(n-1) -->
      <rect x="8" y="162" width="370" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="193" y="179" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">i) s(n) − s(n − 1) — Ayrık Fark (n=5'te −4 Düşüşüne Dikkat!)</text>
      <line x1="28" y1="226" x2="360" y2="226" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="86" y1="188" x2="86" y2="296" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 86, step 36px, unit y=15px -->
      <circle cx="86" cy="226" r="2.8" fill="var(--text-muted)" />
      <line x1="122" y1="226" x2="122" y2="211" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="122" cy="211" r="3.6" fill="var(--rwth-blue)" /><text x="122" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">+1</text>
      <line x1="158" y1="226" x2="158" y2="211" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="158" cy="211" r="3.6" fill="var(--rwth-blue)" /><text x="158" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">+1</text>
      <line x1="194" y1="226" x2="194" y2="211" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="194" cy="211" r="3.6" fill="var(--rwth-blue)" /><text x="194" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">+1</text>
      <line x1="230" y1="226" x2="230" y2="211" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="230" cy="211" r="3.6" fill="var(--rwth-blue)" /><text x="230" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">+1</text>
      <line x1="266" y1="226" x2="266" y2="286" stroke="var(--accent-red)" stroke-width="2.8" /><circle cx="266" cy="286" r="4.2" fill="var(--accent-red)" /><text x="282" y="290" font-size="10.5" font-weight="800" fill="var(--accent-red)">−4</text>
      <circle cx="302" cy="226" r="2.8" fill="var(--text-muted)" />
      <text x="86" y="241" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="122" y="241" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="158" y="241" text-anchor="middle" font-size="9" fill="var(--text-muted)">2</text>
      <text x="194" y="241" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="230" y="241" text-anchor="middle" font-size="9" fill="var(--text-muted)">4</text>
      <text x="266" y="218" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">5</text>
      <text x="302" y="241" text-anchor="middle" font-size="9" fill="var(--text-muted)">6</text>

      <!-- Panel j: Dehnung s(n/2) -->
      <rect x="388" y="162" width="384" height="144" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="580" y="179" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">j) Dehnung: s(n/2) (n çift) ve 0 (n tek) — 0-Eklemeli Genişletme</text>
      <line x1="406" y1="280" x2="758" y2="280" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="436" y1="188" x2="436" y2="286" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 436, step 32px => n=8 at 692, unit y=18px -->
      <circle cx="436" cy="280" r="2.8" fill="var(--text-muted)" />
      <circle cx="468" cy="280" r="2.8" fill="var(--text-muted)" />
      <line x1="500" y1="280" x2="500" y2="262" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="500" cy="262" r="3.6" fill="var(--accent-purple)" /><text x="500" y="255" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">1</text>
      <circle cx="532" cy="280" r="2.8" fill="var(--text-muted)" />
      <line x1="564" y1="280" x2="564" y2="244" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="564" cy="244" r="3.6" fill="var(--accent-purple)" /><text x="564" y="237" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">2</text>
      <circle cx="596" cy="280" r="2.8" fill="var(--text-muted)" />
      <line x1="628" y1="280" x2="628" y2="226" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="628" cy="226" r="3.6" fill="var(--accent-purple)" /><text x="628" y="219" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">3</text>
      <circle cx="660" cy="280" r="2.8" fill="var(--text-muted)" />
      <line x1="692" y1="280" x2="692" y2="208" stroke="var(--accent-purple)" stroke-width="2.4" /><circle cx="692" cy="208" r="3.6" fill="var(--accent-purple)" /><text x="692" y="201" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">4</text>
      <circle cx="724" cy="280" r="2.8" fill="var(--text-muted)" />
      <text x="436" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="468" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">1</text>
      <text x="500" y="294" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-purple)">2</text>
      <text x="532" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">3</text>
      <text x="564" y="294" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-purple)">4</text>
      <text x="596" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">5</text>
      <text x="628" y="294" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-purple)">6</text>
      <text x="660" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">7</text>
      <text x="692" y="294" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-purple)">8</text>
      <text x="724" y="294" text-anchor="middle" font-size="9" fill="var(--text-muted)">9</text>
    </svg>
    <div class="diagram-caption">Şekil 6B (Aufgabe 4.6 f–j): Dezimation, süzme, yürüyen akümülasyon, ayrık fark ve 0-eklemeli genişletme stem grafikleri.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>i) şıkkının tüm değerlerini toplarsak \(1 + 1 + 1 + 1 + (-4) = 0\) çıkar! Çünkü sonlu bir sinyalin geriye farklarının toplamı (teleskop toplamı) daima başlangıç ve bitiş sıfır olduğu için \(0\) olmalıdır.</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): En Sık Puan Kaybedilen 3 Şık</div>
    <p>1) <strong>d) \(s(1-n)\):</strong> Sola değil <em>sağa</em> 1 birim kaydır! 2) <strong>h) Akümülasyon:</strong> \(n \ge 5\)'te sıfıra düşmez, 10 değerinde sonsuza dek kalır! 3) <strong>i) Ayrık Fark:</strong> \(n=5\)'teki \(0 - 4 = -4\) düşüş darbesini asla unutma!</p>
  </div>
</article>

<!-- AUFGABE 4.7 -->
<article class="aufgabe-card" id="a4-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.7 — İki Ayrık Dikdörtgenin Konvolüsyonu (\(M_1=2, M_2=5 \implies\) Yamuk)</div>
    <span class="page-ref">PDF S. 22 (Kitap S. 16) • Çözüm PDF S. 63 (Kitap S. 57)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> İki zaman-ayrık dikdörtgen fonksiyonu:</p>
    \[ s_{1|2}(n) = \varepsilon(n + M_{1|2}) - \varepsilon\big(n - (M_{1|2} + 1)\big) \qquad (M_1 = 2,\; M_2 = 5) \]
    <p>birbiriyle konvolüsyona (<span class="de-term" data-tr="Ayrık evrişim / konvolüsyon">Faltung</span>) sokulmaktadır. \(g(n) = s_1(n) * s_2(n)\) dizisini çiziniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: s₁(n) ve s₂(n) destek aralıklarını ve uzunluklarını kesinleştir">
      <ul>
        <li>\(M_1 = 2\): \(s_1(n) = \varepsilon(n + 2) - \varepsilon(n - 3)\). Bu ifade \(-2 \le n \le +2\) için \(1\), diğer her yerde \(0\)'dır. Örnek sayısı: \(L_1 = 2M_1 + 1 = 5\).</li>
        <li>\(M_2 = 5\): \(s_2(n) = \varepsilon(n + 5) - \varepsilon(n - 6)\). Bu ifade \(-5 \le n \le +5\) için \(1\), diğer her yerde \(0\)'dır. Örnek sayısı: \(L_2 = 2M_2 + 1 = 11\).</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\varepsilon(n - (M+1))\) tam \(n = M+1\)'de \(1\) olduğu için \(n = M\) hâlâ dikdörtgenin içindedir! Simetrik dikdörtgenin uzunluğu \(2M\) değil, \(0\) indeksini de saydığımız için <strong>\(2M + 1\)</strong>'dir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Örtüşme toplamı ile yamuğun 4 bölgesini çıkar">
      <p>Konvolüsyon tanımı: \(g(n) = \sum_{m=-\infty}^{\infty} s_1(m)\,s_2(n - m)\). Her iki dizi kendi aralığında \(1\) olduğuna göre \(g(n)\), hem \(-2 \le m \le 2\) hem de \(-5 \le n - m \le 5 \iff n - 5 \le m \le n + 5\) şartlarını birlikte sağlayan tam sayı \(m\)'lerin adedidir!</p>
      <ol>
        <li><strong>Sıfır bölgesi (\(|n| &gt; M_1 + M_2 = 7\)):</strong> İki aralık hiç kesişmez \(\implies g(n) = 0\).</li>
        <li><strong>Yükselen kenar (\(-7 \le n \le -3\)):</strong> \(n=-7\)'de yalnızca \(m=-2\) çakışır (\(g(-7)=1\)); \(n\) her \(1\) arttığında \(1\) yeni örnek eklenir:
          \[ g(-7)=1,\quad g(-6)=2,\quad g(-5)=3,\quad g(-4)=4,\quad g(-3)=5 \]
        </li>
        <li><strong>Düz tepe / Plato (\(-(M_2-M_1) \le n \le +(M_2-M_1)\), yani \(-3 \le n \le +3\)):</strong> Kısa dikdörtgen (\(5\) örnek) uzun dikdörtgenin (\(11\) örnek) tamamen içinde kayar! Tüm \(5\) örnek örtüşür:
          \[ g(n) = 2M_1 + 1 = 5 \qquad (n \in \{-3,-2,-1,0,1,2,3\}) \]
          Plato uçları arasındaki mesafe \(2(M_2 - M_1) = 6\) adım (toplam \(7\) tam sayı nokta).</li>
        <li><strong>Alçalan kenar (\(+3 \le n \le +7\)):</strong> Simetri gereği \(1\)'er azalır:
          \[ g(3)=5,\quad g(4)=4,\quad g(5)=3,\quad g(6)=2,\quad g(7)=1 \]
        </li>
      </ol>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Kısa blok uzun bloğun içinden kayarken örtüşme alanı sabit kalır; bu yüzden iki farklı genişlikteki dikdörtgenin konvolüsyonu daima simetrik bir <strong>yamuk (Trapez)</strong> verir!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-7" viewBox="0 0 780 285" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.7 İki Ayrık Dikdörtgenin Konvolüsyonu Yamuk">
      <!-- Top Left: s1(m) M1=2 -->
      <rect x="8" y="8" width="290" height="106" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="153" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">s₁(m) — M₁ = 2 (5 örnek: −2..+2)</text>
      <line x1="28" y1="88" x2="278" y2="88" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="153" y1="36" x2="153" y2="94" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <circle cx="75" cy="88" r="2.6" fill="var(--text-muted)" />
      <line x1="101" y1="88" x2="101" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="101" cy="54" r="3.6" fill="var(--rwth-blue)" />
      <line x1="127" y1="88" x2="127" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="127" cy="54" r="3.6" fill="var(--rwth-blue)" />
      <line x1="153" y1="88" x2="153" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="153" cy="54" r="3.6" fill="var(--rwth-blue)" />
      <line x1="179" y1="88" x2="179" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="179" cy="54" r="3.6" fill="var(--rwth-blue)" />
      <line x1="205" y1="88" x2="205" y2="54" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="205" cy="54" r="3.6" fill="var(--rwth-blue)" />
      <circle cx="231" cy="88" r="2.6" fill="var(--text-muted)" />
      <text x="101" y="102" text-anchor="middle" font-size="9" fill="var(--text-muted)">−2</text>
      <text x="153" y="102" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="205" y="102" text-anchor="middle" font-size="9" fill="var(--text-muted)">+2</text>
      <text x="163" y="47" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">1</text>

      <!-- Top Right: s2(m) M2=5 -->
      <rect x="308" y="8" width="464" height="106" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="540" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">s₂(m) — M₂ = 5 (11 örnek: −5..+5)</text>
      <line x1="328" y1="88" x2="752" y2="88" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="540" y1="36" x2="540" y2="94" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- step 30px from -5 (390) to +5 (690) -->
      <circle cx="360" cy="88" r="2.6" fill="var(--text-muted)" />
      <line x1="390" y1="88" x2="390" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="390" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="420" y1="88" x2="420" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="420" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="450" y1="88" x2="450" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="450" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="480" y1="88" x2="480" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="480" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="510" y1="88" x2="510" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="510" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="540" y1="88" x2="540" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="540" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="570" y1="88" x2="570" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="570" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="600" y1="88" x2="600" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="600" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="630" y1="88" x2="630" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="630" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="660" y1="88" x2="660" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="660" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <line x1="690" y1="88" x2="690" y2="54" stroke="var(--accent-cyan)" stroke-width="2.2" /><circle cx="690" cy="54" r="3.4" fill="var(--accent-cyan)" />
      <circle cx="720" cy="88" r="2.6" fill="var(--text-muted)" />
      <text x="390" y="102" text-anchor="middle" font-size="9" fill="var(--text-muted)">−5</text>
      <text x="540" y="102" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="690" y="102" text-anchor="middle" font-size="9" fill="var(--text-muted)">+5</text>

      <!-- Bottom: g(n) = s1 * s2 Trapezoid -->
      <rect x="8" y="124" width="764" height="154" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="390" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">g(n) = s₁(n) * s₂(n) — Yamuk: Tepe = 2M₁ + 1 = 5, Taban = −7..+7 (15 örnek)</text>
      <line x1="40" y1="234" x2="740" y2="234" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="744,234 736,230 736,238" fill="var(--text-muted)" />
      <line x1="390" y1="150" x2="390" y2="240" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="2,2" />
      <!-- n=0 at 390, step 36px => n=-7 at 138, n=+7 at 642; unit y=14px (5 -> 70px => y=164) -->
      <circle cx="102" cy="234" r="2.8" fill="var(--text-muted)" />
      <line x1="138" y1="234" x2="138" y2="220" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="138" cy="220" r="3.6" fill="var(--accent-green)" />
      <line x1="174" y1="234" x2="174" y2="206" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="174" cy="206" r="3.6" fill="var(--accent-green)" />
      <line x1="210" y1="234" x2="210" y2="192" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="210" cy="192" r="3.6" fill="var(--accent-green)" />
      <line x1="246" y1="234" x2="246" y2="178" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="246" cy="178" r="3.6" fill="var(--accent-green)" />
      <!-- Plateau -3..+3 (282 to 498) at y=164 -->
      <line x1="282" y1="234" x2="282" y2="164" stroke="var(--rwth-blue)" stroke-width="2.5" /><circle cx="282" cy="164" r="3.8" fill="var(--rwth-blue)" />
      <line x1="318" y1="234" x2="318" y2="164" stroke="var(--rwth-blue)" stroke-width="2.5" /><circle cx="318" cy="164" r="3.8" fill="var(--rwth-blue)" />
      <line x1="354" y1="234" x2="354" y2="164" stroke="var(--rwth-blue)" stroke-width="2.5" /><circle cx="354" cy="164" r="3.8" fill="var(--rwth-blue)" />
      <line x1="390" y1="234" x2="390" y2="164" stroke="var(--rwth-blue)" stroke-width="2.5" /><circle cx="390" cy="164" r="3.8" fill="var(--rwth-blue)" />
      <line x1="426" y1="234" x2="426" y2="164" stroke="var(--rwth-blue)" stroke-width="2.5" /><circle cx="426" cy="164" r="3.8" fill="var(--rwth-blue)" />
      <line x1="462" y1="234" x2="462" y2="164" stroke="var(--rwth-blue)" stroke-width="2.5" /><circle cx="462" cy="164" r="3.8" fill="var(--rwth-blue)" />
      <line x1="498" y1="234" x2="498" y2="164" stroke="var(--rwth-blue)" stroke-width="2.5" /><circle cx="498" cy="164" r="3.8" fill="var(--rwth-blue)" />
      <!-- Falling 4..7 -->
      <line x1="534" y1="234" x2="534" y2="178" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="534" cy="178" r="3.6" fill="var(--accent-green)" />
      <line x1="570" y1="234" x2="570" y2="192" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="570" cy="192" r="3.6" fill="var(--accent-green)" />
      <line x1="606" y1="234" x2="606" y2="206" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="606" cy="206" r="3.6" fill="var(--accent-green)" />
      <line x1="642" y1="234" x2="642" y2="220" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="642" cy="220" r="3.6" fill="var(--accent-green)" />
      <circle cx="678" cy="234" r="2.8" fill="var(--text-muted)" />
      <!-- Labels -->
      <text x="138" y="248" text-anchor="middle" font-size="9" fill="var(--text-muted)">−7</text>
      <text x="282" y="248" text-anchor="middle" font-size="9" font-weight="700" fill="var(--rwth-blue)">−3</text>
      <text x="390" y="248" text-anchor="middle" font-size="9" fill="var(--text-muted)">0</text>
      <text x="498" y="248" text-anchor="middle" font-size="9" font-weight="700" fill="var(--rwth-blue)">+3</text>
      <text x="642" y="248" text-anchor="middle" font-size="9" fill="var(--text-muted)">+7</text>
      <text x="530" y="162" font-size="10" font-weight="800" fill="var(--rwth-blue)">Tepe = 2M₁+1 = 5</text>
      <!-- Dimension bars -->
      <line x1="282" y1="258" x2="498" y2="258" stroke="var(--rwth-blue)" stroke-width="1.4" />
      <text x="390" y="269" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">Plato: 2(M₂ − M₁) = 6</text>
      <line x1="138" y1="273" x2="642" y2="273" stroke="var(--accent-green)" stroke-width="1.3" stroke-dasharray="3,2" />
    </svg>
    <div class="diagram-caption">Şekil 7 (Aufgabe 4.7): \(M_1=2\) ve \(M_2=5\) ayrık dikdörtgenlerinin konvolüsyonu; plato yüksekliği \(5\), düz tepe \([-3, 3]\), taban \([-7, 7]\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>1) <strong>Uzunluk kontrolü:</strong> \(L_g = L_1 + L_2 - 1 = 5 + 11 - 1 = 15\) örnek (\(-7\)'den \(+7\)'ye tam 15 tam sayı ✓).<br />
    2) <strong>Toplam kuralı (Summensatz):</strong> \(\left(\sum s_1\right)\cdot\left(\sum s_2\right) = 5 \cdot 11 = 55\). Yamuğun tüm değerlerinin toplamı: \(2\cdot(1+2+3+4) + 7\cdot 5 = 20 + 35 = 55\) ✓!</p>
  </div>
</article>

<!-- AUFGABE 4.9 -->
<article class="aufgabe-card" id="a4-9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.9 — Kaydırmalı Ayrık Konvolüsyon: \(g_1(n) = s(n)*h(n+2)\) ile \(g_2(n) = s(n+2)*h(n)\)</div>
    <span class="page-ref">PDF S. 23 (Kitap S. 17) • Çözüm PDF S. 64 (Kitap S. 58)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Verilen diziler:</p>
    \[ s(n) = \delta(n) + 2\delta(n - 1) - \delta(n - 3), \qquad h(n) = 2\delta(n + 1) + 2\delta(n - 1) \]
    <p>\(g_1(n) = s(n) * h(n + 2)\) ve \(g_2(n) = s(n + 2) * h(n)\) dizilerini bulunuz ve çiziniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Önce h(n + 2) dizisini doğru kaydır">
      <p>\(h(n)\) içindeki <strong>her</strong> \(n\) yerine \(n + 2\) yazıyoruz:</p>
      \[ h(n + 2) = 2\delta\big((n + 2) + 1\big) + 2\delta\big((n + 2) - 1\big) = 2\delta(n + 3) + 2\delta(n + 1) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(n+2\) kaydırması darbeleri 2 birim sola taşır: \(n=-1 \to n=-3\) ve \(n=+1 \to n=-1\).</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Dağılma ve δ(n−a) * δ(n−b) = δ(n−a−b) kuralıyla g₁(n)'yi aç">
      \[
      \begin{aligned}
      g_1(n) &= \big[\delta(n) + 2\delta(n - 1) - \delta(n - 3)\big] * \big[2\delta(n + 3) + 2\delta(n + 1)\big] \\
      &= \delta(n)*2\delta(n+3) + \delta(n)*2\delta(n+1) \\
      &\quad + 2\delta(n-1)*2\delta(n+3) + 2\delta(n-1)*2\delta(n+1) \\
      &\quad - \delta(n-3)*2\delta(n+3) - \delta(n-3)*2\delta(n+1) \\
      &= 2\delta(n + 3) + 2\delta(n + 1) + 4\delta(n + 2) + 4\delta(n) - 2\delta(n) - 2\delta(n - 2)
      \end{aligned}
      \]
      <p>Aynı indeksli terimleri (\(n=0\) noktasında \(+4 - 2 = +2\)) birleştirelim:</p>
      \[ \boxed{g_1(n) = 2\delta(n + 3) + 4\delta(n + 2) + 2\delta(n + 1) + 2\delta(n) - 2\delta(n - 2)} \]
      <p>Sıfırdan farklı değerler: \(g_1(-3)=2,\; g_1(-2)=4,\; g_1(-1)=2,\; g_1(0)=2,\; g_1(1)=0,\; g_1(2)=-2\).</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\delta(n - 1) * \delta(n + 3) = \delta(n - 1 + 3) = \delta(n + 2)\) ve \(\delta(n - 3) * \delta(n + 3) = \delta(n)\)! Bu çarpım kuralı, kaydırıp çevirerek uzun toplama yapmaktan çok daha hızlı ve hatasızdır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: g₂(n) = s(n + 2) * h(n) için kaydırma özelliğini ispatla">
      <p>Herhangi bir diziyi sola 2 kaydırmak, onu \(\delta(n + 2)\) ile konvolüsyona sokmakla eşdeğerdir (\(x(n+2) = x(n)*\delta(n+2)\)). Konvolüsyonun birleşme (Assoziativität) ve değişme (Kommutativität) özelliklerinden:</p>
      \[ g_2(n) = s(n + 2) * h(n) = \big[s(n) * \delta(n + 2)\big] * h(n) = s(n) * \big[\delta(n + 2) * h(n)\big] = s(n) * h(n + 2) = g_1(n) \]
      <p>Yani <strong>\(g_2(n) = g_1(n)\)</strong> birebir aynı dizidir! (Hangi çarpanı 2 birim kaydırdığımız sonucu değiştirmez — kaydırma doğrudan çıkışa aktarılır.)</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Bu ispat LSI sistemlerinin <span class="de-term" data-tr="Kaymaya değişmezlik">Schiebeinvarianz</span> ilkesinin ta kendisidir: girişi kaydırmakla impuls cevabını aynı miktarda kaydırmak çıkışta özdeş sonuç üretir!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-9" viewBox="0 0 740 190" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.9 g1(n) = g2(n) Stem Grafiği">
      <rect x="8" y="8" width="724" height="174" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="370" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">g₁(n) = g₂(n) = 2δ(n+3) + 4δ(n+2) + 2δ(n+1) + 2δ(n) − 2δ(n−2)</text>
      <line x1="70" y1="126" x2="670" y2="126" stroke="var(--text-muted)" stroke-width="1.4" />
      <polygon points="674,126 666,122 666,130" fill="var(--text-muted)" />
      <line x1="390" y1="40" x2="390" y2="170" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3,2" />
      <!-- n=0 at 390, step 62px, unit y=18px -->
      <circle cx="142" cy="126" r="3" fill="var(--text-muted)" />
      <line x1="204" y1="126" x2="204" y2="90" stroke="var(--rwth-blue)" stroke-width="2.6" /><circle cx="204" cy="90" r="4.2" fill="var(--rwth-blue)" /><text x="204" y="82" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">2</text>
      <line x1="266" y1="126" x2="266" y2="54" stroke="var(--rwth-blue)" stroke-width="2.6" /><circle cx="266" cy="54" r="4.2" fill="var(--rwth-blue)" /><text x="266" y="46" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">4</text>
      <line x1="328" y1="126" x2="328" y2="90" stroke="var(--rwth-blue)" stroke-width="2.6" /><circle cx="328" cy="90" r="4.2" fill="var(--rwth-blue)" /><text x="328" y="82" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">2</text>
      <line x1="390" y1="126" x2="390" y2="90" stroke="var(--rwth-blue)" stroke-width="2.6" /><circle cx="390" cy="90" r="4.2" fill="var(--rwth-blue)" /><text x="404" y="88" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">2</text>
      <circle cx="452" cy="126" r="3.4" fill="var(--text-muted)" />
      <line x1="514" y1="126" x2="514" y2="162" stroke="var(--accent-red)" stroke-width="2.6" /><circle cx="514" cy="162" r="4.2" fill="var(--accent-red)" /><text x="532" y="166" font-size="10.5" font-weight="800" fill="var(--accent-red)">−2</text>
      <circle cx="576" cy="126" r="3" fill="var(--text-muted)" />
      <circle cx="638" cy="126" r="3" fill="var(--text-muted)" />
      <text x="142" y="142" text-anchor="middle" font-size="10" fill="var(--text-muted)">−4</text>
      <text x="204" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">−3</text>
      <text x="266" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">−2</text>
      <text x="328" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">−1</text>
      <text x="390" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">0</text>
      <text x="452" y="142" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="514" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">2</text>
      <text x="576" y="142" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="638" y="142" text-anchor="middle" font-size="10" fill="var(--text-muted)">4</text>
      <text x="684" y="130" font-size="11" font-weight="700" fill="var(--text)">n</text>
    </svg>
    <div class="diagram-caption">Şekil 8 (Aufgabe 4.9): \(g_1(n) = g_2(n)\) dizisinin stem grafiği (\(n=1\) sıfırdır, \(n=2\)'de \(-2\) bulunur).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Toplam kuralı: \(\sum s(n) = 1 + 2 - 1 = 2\), \(\sum h(n+2) = 2 + 2 = 4 \implies\) beklenen toplam \(2 \cdot 4 = 8\). Bulduğumuz \(g_1(n)\) toplamı: \(2 + 4 + 2 + 2 + 0 + (-2) = 8\) ✓! En sol indeks: \(0 + (-3) = -3\); en sağ indeks: \(3 + (-1) = +2\) ✓!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 18 -->
<div class="practice-card" id="st18-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 18 (Soru Tipi 18 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">Ayrık Dönüşümler • Ayrık Konvolüsyon</span>
  </div>
  <p><strong>a)</strong> \(x(n) = (4 - n)\,[\varepsilon(n) - \varepsilon(n - 4)]\) dizisi için şu dört dizinin sıfırdan farklı tüm değerlerini bulunuz:<br />
  (i) \(x(n)\), &emsp; (ii) \(x(2 - n)\), &emsp; (iii) \(x(2n)\), &emsp; (iv) \(d(n) = x(n) - x(n - 1)\).<br />
  <strong>b)</strong> \(s(n) = 2\delta(n) - \delta(n - 1) + \delta(n - 2)\) ve \(h(n) = \delta(n + 1) + 3\delta(n)\) için \(g(n) = s(n - 1) * h(n)\) dizisini hesaplayıp toplam kuralıyla doğrulayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Önce \(\varepsilon(n) - \varepsilon(n - 4)\) penceresinin \(n \in \{0, 1, 2, 3\}\) üzerinde \(1\) olduğunu belirle. (b) Önce \(s(n - 1)\) ifadesindeki tüm indeksleri 1 sağa kaydır: \(2\delta(n-1) - \delta(n-2) + \delta(n-3)\).</div>
  <div class="hint-panel" data-hint-panel="2">(a)(ii) \(2 - n \in \{0,1,2,3\}\) şartını çözen \(n\) tam sayılarını bul. (a)(iv) \(n = 0\) (yükselen kenar) ve \(n = 4\) (düşen kenar) değerlerini unutma! (b) \(\delta(n-a)*\delta(n-b) = \delta(n-a-b)\) dağılma kuralını uygula.</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontroller: (a)(iii) \(x(2n)\) yalnızca \(n=0, 1\)'de sıfırdan farklıdır. (a)(iv) \(\sum d(n) = 0\) çıkmalıdır! (b) \(\sum g(n) = (2-1+1)\cdot(1+3) = 8\).</div>

  <details class="sol-box">
    <summary>✅ Adım Adım Tam Çözümü Göster (Pratik 18)</summary>
    <div class="sol-body">
      <p><strong>a)(i) \(x(n)\):</strong> Pencere \(n \in \{0,1,2,3\}\) için \(1\): \(x(0)=4,\; x(1)=3,\; x(2)=2,\; x(3)=1\) (diğer tüm \(n\)'lerde \(0\)).</p>
      <p><strong>a)(ii) \(x(2 - n)\):</strong> \(2 - n \in \{0,1,2,3\} \iff n \in \{2, 1, 0, -1\}\):</p>
      <ul>
        <li>\(n=-1 \to x(3)=1\), &emsp; \(n=0 \to x(2)=2\), &emsp; \(n=1 \to x(1)=3\), &emsp; \(n=2 \to x(0)=4\).</li>
      </ul>
      <p><strong>a)(iii) \(x(2n)\) (Dezimation):</strong> \(n=0 \to x(0)=4\); \(n=1 \to x(2)=2\); \(n=2 \to x(4)=0\). Yani yalnızca \(n=0\)'da \(4\) ve \(n=1\)'de \(2\).</p>
      <p><strong>a)(iv) \(d(n) = x(n) - x(n - 1)\):</strong></p>
      <ul>
        <li>\(n=0\): \(x(0)-x(-1) = 4 - 0 = +4\)</li>
        <li>\(n=1\): \(3 - 4 = -1\)</li>
        <li>\(n=2\): \(2 - 3 = -1\)</li>
        <li>\(n=3\): \(1 - 2 = -1\)</li>
        <li>\(n=4\): \(x(4)-x(3) = 0 - 1 = -1\)</li>
      </ul>
      <p>Teleskop kontrolü: \(+4 - 1 - 1 - 1 - 1 = 0\) ✓!</p>
      <p><strong>b) \(g(n) = s(n - 1) * h(n)\):</strong> Önce \(s(n - 1) = 2\delta(n - 1) - \delta(n - 2) + \delta(n - 3)\). Dağıtalım:</p>
      \[
      \begin{aligned}
      g(n) &= \big[2\delta(n - 1) - \delta(n - 2) + \delta(n - 3)\big] * \big[\delta(n + 1) + 3\delta(n)\big] \\
      &= 2\delta(n) + 6\delta(n - 1) - \delta(n - 1) - 3\delta(n - 2) + \delta(n - 2) + 3\delta(n - 3) \\
      &= 2\delta(n) + 5\delta(n - 1) - 2\delta(n - 2) + 3\delta(n - 3)
      \end{aligned}
      \]
      <p>Toplam kontrolü: \(2 + 5 - 2 + 3 = 8 = (2-1+1)\cdot(1+3)\) ✓!</p>
    </div>
  </details>
</div>

<!-- ====================================================================== -->
<!-- SORU TİPİ 19: AUFGABE 4.8, 4.10, 4.11, 4.12 -->
<!-- ====================================================================== -->
<div class="rezept-box">
  <div class="rezept-title">🧪 SORU TİPİ 19 (Aufgabe 4.8, 4.10, 4.11, 4.12) — Çözüm Tarifi (Rezept): Fark Denklemleri, FIR/IIR Blok Şemaları &amp; Ters Filtre</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Blok şemada \(\delta(n-1)\) gecikme kutuları, fark denklemi (<span class="de-term" data-tr="Fark denklemi">Differenzengleichung</span>), \(h(n)*h_1(n)=\delta(n)\) ters filtre (<span class="de-term" data-tr="Evrişim tersi sistem">faltungsinverses System</span>) veya <span class="de-term" data-tr="Genlik kararlılığı (BIBO)">Amplitudenstabilität</span> soruluyorsa şu 5 adımı izle:</p>
  <ol>
    <li><strong>Blok Şemadan Fark Denklemini Oku:</strong> Çıkış \(g(n)\)'yi yalnız bırak. \(\delta(n-1)\) kutusundan geçen her sinyal \(1\) adım gecikir (\(x(n) \to x(n-1)\)).</li>
    <li><strong>FIR ve IIR Parçalarını Ayır:</strong> \(g(n) = \underbrace{\sum a_q s(n-q)}_{\text{FIR (ileri besleme)}} + \underbrace{\sum b_p g(n-p)}_{\text{IIR (geri besleme)}}\).</li>
    <li><strong>İmpuls Cevabını Bul (\(s(n)=\delta(n)\), nedensel: \(n&lt;0\) için \(h(n)=0\)):</strong>
      <ul>
        <li>1. derece saf IIR \(g(n) = b\,g(n-1) + s(n) \implies h(n) = b^n \varepsilon(n)\).</li>
        <li>Karma FIR + IIR (4.12): Kaskad olarak ayır \(\implies h(n) = h_{\text{FIR}}(n) * h_{\text{IIR}}(n)\). İlk birkaç \(n=0,1,2,3\) değerini doğrudan fark denkleminden yerine koyarak sağlamasını yap!</li>
      </ul>
    </li>
    <li><strong>Ters Filtre Numarası (4.10):</strong> \(\varepsilon(n) = \delta(n) + \varepsilon(n-1)\) ayrışımıyla \(h(n) - b h(n-1) = \delta(n) \implies h_1(n) = \delta(n) - b\delta(n-1)\).</li>
    <li><strong>Nedensellik &amp; BIBO Kararlılık:</strong> \(h(n)=0\;(\forall n&lt;0) \iff\) nedensel (kausal). \(\sum_{n=-\infty}^{\infty}|h(n)| &lt; \infty \iff\) BIBO-kararlı (amplitudenstabil); 1. derece IIR'de bu tam olarak \(|b| &lt; 1\) demektir!</li>
  </ol>
</div>

<!-- AUFGABE 4.8 -->
<article class="aufgabe-card" id="a4-8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.8 — Gecikmeli Geri Besleme Akümülatörü (\(g(n) = s(n-1) + g(n-1)\))</div>
    <span class="page-ref">PDF S. 22 (Kitap S. 16) • Çözüm PDF S. 64 (Kitap S. 58)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Giriş \(s(n)\) ile çıkış \(g(n)\) bir <code>+</code> toplayıcısında toplanıp ardından \(\delta(n-1)\) gecikme bloğundan geçerek \(g(n)\)'yi oluşturmaktadır.<br />
    <strong>a)</strong> \(s(n) = \delta(n)\) için \(g(n)\)'yi (impuls cevabı \(h(n)\)) çiziniz.<br />
    <strong>b)</strong> \(s(n) = \varepsilon(n)\) için \(g(n)\)'yi (basamak cevabı) çiziniz.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Blok şemadan fark denklemini doğru oku">
      <p>Toplayıcının çıkışı \(v(n) = s(n) + g(n)\)'dir. Bu toplam \(\delta(n-1)\) gecikme bloğuna girdiği için çıkış \(g(n) = v(n) * \delta(n-1) = v(n-1)\) olur:</p>
      \[ \boxed{g(n) = s(n - 1) + g(n - 1)} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Gecikme bloğu geri besleme kolunda değil, <strong>toplayıcıdan hemen sonra ileri kolda</strong> yer aldığı için yalnızca \(g(n)\) değil, giriş \(s(n)\) de 1 örnek gecikir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a): s(n) = δ(n) için impuls cevabını adım adım hesapla">
      <p>Sistem nedensel ve başlangıçta durgun (\(g(n)=0,\; n&lt;0\)) kabul edilir:</p>
      <ul>
        <li>\(n = 0\): \(g(0) = \delta(0 - 1) + g(-1) = \delta(-1) + 0 = 0 + 0 = 0\) <strong>(Sıfır olduğuna dikkat!)</strong></li>
        <li>\(n = 1\): \(g(1) = \delta(1 - 1) + g(0) = \delta(0) + 0 = 1 + 0 = 1\)</li>
        <li>\(n = 2\): \(g(2) = \delta(1) + g(1) = 0 + 1 = 1\)</li>
        <li>\(n \ge 1\): \(g(n) = 1\)</li>
      </ul>
      \[ \boxed{s(n) = \delta(n) \implies g(n) = h(n) = \varepsilon(n - 1)} \qquad (\text{Impulsantwort}) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(n=0\) anında giriş darbesi henüz \(\delta(n-1)\) gecikme bloğundan geçemediği için çıkış 1 adım gecikmeli başlar: \(\varepsilon(n)\) değil, \(\varepsilon(n-1)\)!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): s(n) = ε(n) için basamak cevabını (Sprungantwort) hesapla">
      <p>Şimdi \(s(n) = \varepsilon(n)\) koyup tek tek ilerleyelim:</p>
      <ul>
        <li>\(n &lt; 0\): \(g(n) = 0\)</li>
        <li>\(n = 0\): \(g(0) = \varepsilon(-1) + g(-1) = 0 + 0 = 0\)</li>
        <li>\(n = 1\): \(g(1) = \varepsilon(0) + g(0) = 1 + 0 = 1\)</li>
        <li>\(n = 2\): \(g(2) = \varepsilon(1) + g(1) = 1 + 1 = 2\)</li>
        <li>\(n = 3\): \(g(3) = \varepsilon(2) + g(2) = 1 + 2 = 3\)</li>
        <li>Genel olarak tüm \(n \ge 0\) için \(g(n) = n\), \(n &lt; 0\) için \(0\):</li>
      </ul>
      \[ \boxed{s(n) = \varepsilon(n) \implies g(n) = n\cdot \varepsilon(n)} \qquad (\text{Sprungantwort}) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Konvolüsyonla da doğrulanır: \(g(n) = \varepsilon(n)*\varepsilon(n-1) = \sum_{k=0}^{n-1} 1 = n\) (\(n\ge 1\)) ve \(n=0\)'da \(0\), yani tam \(n\,\varepsilon(n)\) (çünkü \(n=0\)'da \(0\cdot 1 = 0\))!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-8" viewBox="0 0 780 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.8 Gecikmeli Akümülatör Blok Şeması ve Cevapları">
      <!-- Panel 1: Block diagram -->
      <rect x="8" y="8" width="256" height="164" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="136" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Blok Şema: g(n) = s(n−1) + g(n−1)</text>
      <text x="20" y="79" font-size="11.5" font-weight="700" fill="var(--text)">s(n)</text>
      <circle cx="48" cy="75" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5" />
      <line x1="51" y1="75" x2="72" y2="75" stroke="var(--text)" stroke-width="2" /><polygon points="77,75 69,71 69,79" fill="var(--text)" />
      <!-- Triangle/circle summer -->
      <circle cx="91" cy="75" r="14" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="91" y="80" text-anchor="middle" font-size="16" font-weight="800" fill="var(--rwth-blue)">+</text>
      <line x1="105" y1="75" x2="127" y2="75" stroke="var(--text)" stroke-width="2" /><polygon points="132,75 124,71 124,79" fill="var(--text)" />
      <!-- Delay box δ(n-1) -->
      <rect x="132" y="57" width="66" height="36" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="165" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">δ(n − 1)</text>
      <line x1="198" y1="75" x2="232" y2="75" stroke="var(--text)" stroke-width="2" />
      <circle cx="235" cy="75" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5" />
      <text x="242" y="79" font-size="11.5" font-weight="800" fill="var(--accent-green)">g(n)</text>
      <!-- Feedback wire -->
      <circle cx="216" cy="75" r="3.4" fill="var(--text)" />
      <polyline points="216,75 216,136 91,136 91,95" fill="none" stroke="var(--text)" stroke-width="2" />
      <polygon points="91,89 87,97 95,97" fill="var(--text)" />
      <text x="153" y="154" text-anchor="middle" font-size="10" fill="var(--text-muted)">Geri besleme kazancı = 1 (BIBO kararsız)</text>

      <!-- Panel 2: a) h(n) = ε(n-1) -->
      <rect x="274" y="8" width="244" height="164" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="396" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">a) s(n) = δ(n) ⇒ h(n) = ε(n − 1)</text>
      <line x1="290" y1="138" x2="504" y2="138" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="342" y1="42" x2="342" y2="144" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0 at 342, step 28px -->
      <circle cx="314" cy="138" r="2.8" fill="var(--text-muted)" />
      <circle cx="342" cy="138" r="3.5" fill="var(--accent-red)" />
      <line x1="370" y1="138" x2="370" y2="74" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="370" cy="74" r="3.8" fill="var(--accent-cyan)" />
      <line x1="398" y1="138" x2="398" y2="74" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="398" cy="74" r="3.8" fill="var(--accent-cyan)" />
      <line x1="426" y1="138" x2="426" y2="74" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="426" cy="74" r="3.8" fill="var(--accent-cyan)" />
      <line x1="454" y1="138" x2="454" y2="74" stroke="var(--accent-cyan)" stroke-width="2.4" /><circle cx="454" cy="74" r="3.8" fill="var(--accent-cyan)" />
      <text x="480" y="78" font-size="13" font-weight="700" fill="var(--accent-cyan)">…</text>
      <text x="342" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">0 (h=0!)</text>
      <text x="370" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="398" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <text x="426" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">3</text>
      <text x="454" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">4</text>
      <text x="370" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">1</text>

      <!-- Panel 3: b) g(n) = n ε(n) -->
      <rect x="528" y="8" width="244" height="164" rx="8" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="650" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">b) s(n) = ε(n) ⇒ g(n) = n·ε(n)</text>
      <line x1="544" y1="138" x2="758" y2="138" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="596" y1="42" x2="596" y2="144" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <circle cx="568" cy="138" r="2.8" fill="var(--text-muted)" />
      <circle cx="596" cy="138" r="3.4" fill="var(--accent-green)" />
      <line x1="624" y1="138" x2="624" y2="118" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="624" cy="118" r="3.6" fill="var(--accent-green)" /><text x="624" y="111" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">1</text>
      <line x1="652" y1="138" x2="652" y2="98" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="652" cy="98" r="3.6" fill="var(--accent-green)" /><text x="652" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">2</text>
      <line x1="680" y1="138" x2="680" y2="78" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="680" cy="78" r="3.6" fill="var(--accent-green)" /><text x="680" y="71" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">3</text>
      <line x1="708" y1="138" x2="708" y2="58" stroke="var(--accent-green)" stroke-width="2.4" /><circle cx="708" cy="58" r="3.6" fill="var(--accent-green)" /><text x="708" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">4</text>
      <text x="734" y="56" font-size="13" font-weight="700" fill="var(--accent-green)">…</text>
      <text x="596" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">0</text>
      <text x="624" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="652" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <text x="680" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">3</text>
      <text x="708" y="154" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">4</text>
    </svg>
    <div class="diagram-caption">Şekil 9 (Aufgabe 4.8): Gecikmeli akümülatör blok şeması ile impuls cevabı \(\varepsilon(n-1)\) ve basamak cevabı \(n\varepsilon(n)\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Sınırlı bir giriş olan birim basamak \(\varepsilon(n)\) (her yerde \(\le 1\)) verildiğinde çıkış \(g(n) = n\varepsilon(n) \to \infty\) olarak sınırsız büyüyor! Bu da \(\sum |h(n)| = \sum_{n=1}^{\infty} 1 = \infty\) olduğundan sistemin BIBO-kararsız oluşuyla birebir örtüşür.</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(\varepsilon(n)\) vs. \(\varepsilon(n-1)\) Farkı!</div>
    <p>Standart akümülatörde gecikme yalnızca geri besleme kolundadır (\(g(n) = s(n) + g(n-1) \implies h(n) = \varepsilon(n)\)). Aufgabe 4.8'de ise gecikme ileri koldadır — \(h(0) = 0\) çıktığı için impuls cevabı <strong>\(\varepsilon(n-1)\)</strong> olur!</p>
  </div>
</article>

<!-- AUFGABE 4.10 -->
<article class="aufgabe-card" id="a4-10">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.10 — Ters Filtre \(h_1(n) = \delta(n) - \frac{1}{5}\delta(n-1)\), IIR Blok Şeması &amp; BIBO Kararlılığı</div>
    <span class="page-ref">PDF S. 23 (Kitap S. 17) • Çözüm PDF S. 64 (Kitap S. 58)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Bir LSI sisteminin impuls cevabı \(h(n) = \left(\frac{1}{5}\right)^n \varepsilon(n)\)'dir.<br />
    <strong>a)</strong> \(h(n) + a\,h(n - 1) = \delta(n)\) eşitliğinin sağlanması için \(a\) nasıl seçilmelidir?<br />
    <strong>b)</strong> Evrişim tersi sistemin (<span class="de-term" data-tr="Evrişim tersi sistem — seri bağlandığında özgün sinyali geri veren ters filtre">faltungsinverses System</span>), yani \(h(n) * h_1(n) = \delta(n)\) koşulunu sağlayan sistemin impuls cevabı \(h_1(n)\) nedir?<br />
    <strong>c)</strong> İmpuls cevabı \(h(n)\) olan bir IIR filtresinin blok şemasını çiziniz (ve nedensellik + BIBO kararlılığını belirtiniz).</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): ε(n) = δ(n) + ε(n − 1) ayrışımıyla a sabitini bul">
      <p>Kısa yazım için \(b := \frac{1}{5}\) diyelim, yani \(h(n) = b^n \varepsilon(n)\). Şimdi birim basamağın temel ayrışımı \(\varepsilon(n) = \delta(n) + \varepsilon(n - 1)\)'i yerine yazalım:</p>
      \[
      \begin{aligned}
      h(n) &= b^n \big[\delta(n) + \varepsilon(n - 1)\big] = b^0 \delta(n) + b^n \varepsilon(n - 1) = \delta(n) + b^n \varepsilon(n - 1)
      \end{aligned}
      \]
      <p>Şimdi bunu \(h(n) + a\,h(n - 1) \stackrel{!}{=} \delta(n)\) denklemine koyalım:</p>
      \[
      \begin{aligned}
      h(n) + a\,h(n - 1) &= \delta(n) + \underbrace{b^n \varepsilon(n - 1) + a\,b^{n - 1}\varepsilon(n - 1)}_{\text{her } n \ge 1 \text{ için } 0 \text{ olmalı!}} \\
      &= \delta(n) + b^{n - 1}(b + a)\,\varepsilon(n - 1) \stackrel{!}{=} \delta(n)
      \end{aligned}
      \]
      <p>Parantezin sıfır olması için:</p>
      \[ b + a = 0 \implies \boxed{a = -b = -\frac{1}{5}} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(h(n)\)'nin \(n=0\)'daki tek darbesini (\(\delta(n)\)) ayırıp kalan kuyruğunu (\(n\ge 1\)) bir adım gecikmiş kendi kopyasıyla (\(a\,h(n-1)\)) birebir sildik!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): h(n) − (1/5)h(n−1) ifadesini konvolüsyon çarpımına dönüştür">
      <p>Herhangi bir dizi için \(h(n) = h(n) * \delta(n)\) ve \(h(n - 1) = h(n) * \delta(n - 1)\) geçerlidir. Dağılma özelliğiyle \(h(n)\)'yi sol paranteze alalım:</p>
      \[ h(n) - \frac{1}{5}h(n - 1) = h(n) * \underbrace{\left[\delta(n) - \frac{1}{5}\delta(n - 1)\right]}_{h_1(n)} \stackrel{!}{=} \delta(n) \]
      <p>Dolayısıyla evrişim tersi sistemin impuls cevabı:</p>
      \[ \boxed{h_1(n) = \delta(n) - \frac{1}{5}\delta(n - 1)} \qquad (\text{2 elemanlı sonlu FIR filtre!}) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Sonsuz uzunluktaki bir IIR filtrenin (\(h(n) = (1/5)^n\varepsilon(n)\)) yarattığı tüm sonsuz yankıyı, yalnızca <strong>1 gecikmeli bir FIR filtre</strong> (\(h_1\)) tek hamlede sıfır hatayla geri alabilir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c): IIR fark denklemi, blok şema, nedensellik ve BIBO kararlılığı">
      <p>a) şıkkındaki \(h(n) = \delta(n) + \frac{1}{5}h(n - 1)\) özdeşliğinde \(\delta(n)\) yerine genel giriş \(s(n)\), \(h(n)\) yerine çıkış \(g(n)\) yazdığımızda 1. derece IIR fark denklemi çıkar (Kitap Gl. 4.33):</p>
      \[ g(n) = s(n) + \frac{1}{5}\,g(n - 1) \iff h(n) = \sum_{k=0}^{\infty}\left(\frac{1}{5}\right)^k \delta(n - k) \]
      <ul>
        <li><strong>Nedensellik (Kausalität):</strong> Tüm \(n &lt; 0\) için \(h(n) = 0 \implies\) <strong>kausal (nedensel)</strong>.</li>
        <li><strong>BIBO Kararlılığı (Amplitudenstabilität):</strong> Geometrik seriyle mutlak toplamı hesaplayalım:
          \[ \sum_{n=-\infty}^{\infty} |h(n)| = \sum_{n=0}^{\infty} \left(\frac{1}{5}\right)^n = \frac{1}{1 - \frac{1}{5}} = \frac{1}{\frac{4}{5}} = \frac{5}{4} = 1.25 &lt; \infty \implies \textbf{amplitudenstabil!} \]
        </li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Geri besleme katsayısı \(\left|\frac{1}{5}\right| &lt; 1\) olduğu için her döngüde yankı 5 kat küçülür ve toplam enerji sonlu kalır.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-10" viewBox="0 0 780 185" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.10 Ters FIR Filtresi ve IIR Filtresi Blok Şemaları">
      <!-- Left: b) FIR inverse filter h1(n) -->
      <rect x="8" y="8" width="374" height="168" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="195" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">b) Ters Filtre h₁(n) = δ(n) − (1/5)δ(n − 1) (FIR)</text>
      <text x="20" y="71" font-size="11.5" font-weight="700" fill="var(--text)">δ(n)</text>
      <circle cx="48" cy="67" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5" />
      <line x1="51" y1="67" x2="262" y2="67" stroke="var(--text)" stroke-width="2" /><polygon points="267,67 259,63 259,71" fill="var(--text)" />
      <!-- Branch down to delay -->
      <circle cx="78" cy="67" r="3.4" fill="var(--text)" />
      <polyline points="78,67 78,128 100,128" fill="none" stroke="var(--text)" stroke-width="2" /><polygon points="105,128 97,124 97,132" fill="var(--text)" />
      <rect x="105" y="110" width="66" height="36" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="138" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">δ(n − 1)</text>
      <line x1="171" y1="128" x2="195" y2="128" stroke="var(--text)" stroke-width="2" /><polygon points="200,128 192,124 192,132" fill="var(--text)" />
      <!-- Gain -1/5 -->
      <circle cx="218" cy="128" r="17" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2" />
      <text x="218" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">−1/5</text>
      <polyline points="235,128 282,128 282,88" fill="none" stroke="var(--text)" stroke-width="2" /><polygon points="282,82 278,90 286,90" fill="var(--text)" />
      <!-- Summer + -->
      <circle cx="282" cy="67" r="14" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="282" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="var(--accent-cyan)">+</text>
      <line x1="296" y1="67" x2="328" y2="67" stroke="var(--text)" stroke-width="2" />
      <circle cx="331" cy="67" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5" />
      <text x="339" y="71" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">h₁(n)</text>

      <!-- Right: c) IIR filter h(n) -->
      <rect x="398" y="8" width="374" height="168" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="585" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">c) IIR Filtresi: g(n) = s(n) + (1/5)g(n − 1) (Kausal &amp; BIBO ✓)</text>
      <text x="414" y="71" font-size="11.5" font-weight="700" fill="var(--text)">s(n)</text>
      <circle cx="442" cy="67" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5" />
      <line x1="445" y1="67" x2="486" y2="67" stroke="var(--text)" stroke-width="2" /><polygon points="491,67 483,63 483,71" fill="var(--text)" />
      <!-- Summer + -->
      <circle cx="506" cy="67" r="14" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="506" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="var(--rwth-blue)">+</text>
      <!-- Output -->
      <line x1="520" y1="67" x2="716" y2="67" stroke="var(--text)" stroke-width="2" />
      <circle cx="719" cy="67" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5" />
      <text x="727" y="71" font-size="11.5" font-weight="800" fill="var(--accent-green)">g(n)</text>
      <!-- Feedback tap -->
      <circle cx="672" cy="67" r="3.4" fill="var(--text)" />
      <polyline points="672,67 672,130 656,130" fill="none" stroke="var(--text)" stroke-width="2" /><polygon points="651,130 659,126 659,134" fill="var(--text)" />
      <!-- Delay box -->
      <rect x="585" y="112" width="66" height="36" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="2" />
      <text x="618" y="134" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-amber)">δ(n − 1)</text>
      <line x1="585" y1="130" x2="554" y2="130" stroke="var(--text)" stroke-width="2" /><polygon points="549,130 557,126 557,134" fill="var(--text)" />
      <!-- Gain +1/5 -->
      <circle cx="532" cy="130" r="16" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="2" />
      <text x="532" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">1/5</text>
      <polyline points="516,130 506,130 506,87" fill="none" stroke="var(--text)" stroke-width="2" /><polygon points="506,81 502,89 510,89" fill="var(--text)" />
    </svg>
    <div class="diagram-caption">Şekil 10 (Aufgabe 4.10): Solda 2-elemanlı FIR ters filtre \(h_1(n)\); sağda 1. derece IIR filtresi \(h(n) = (1/5)^n\varepsilon(n)\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>DC kazancı kontrolü: IIR filtresinin DC kazancı \(\sum h(n) = \frac{5}{4}\); ters FIR filtresinin DC kazancı \(\sum h_1(n) = 1 - \frac{1}{5} = \frac{4}{5}\). Çarpımları \(\frac{5}{4} \cdot \frac{4}{5} = 1 = \sum \delta(n)\) — kusursuz terslik!</p>
  </div>
</article>

<!-- AUFGABE 4.11 -->
<article class="aufgabe-card" id="a4-11">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.11 — 1. Derece Nedensel IIR Fark Denklemi: \(g(n) = \frac{1}{4}g(n-1) + s(n)\)</div>
    <span class="page-ref">PDF S. 23 (Kitap S. 17) • Çözüm PDF S. 64 (Kitap S. 58)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Nedensel (<span class="de-term" data-tr="Nedensel — yalnızca şimdiki ve geçmiş değerlere bağlı">kausal</span>) bir LSI sistemi \(g(n) = \frac{1}{4}g(n - 1) + s(n)\) fark denklemiyle tanımlanmaktadır. İmpuls cevabı \(h(n)\) nedir?</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Girişe s(n) = δ(n) ver ve nedensellik şartını uygula">
      <p>İmpuls cevabı \(h(n)\), girişe \(s(n) = \delta(n)\) verildiğindeki çıkıştır. Sistem nedensel olduğundan \(n &lt; 0\) için \(h(n) = 0\)'dır:</p>
      \[ h(n) = \frac{1}{4}\,h(n - 1) + \delta(n) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(h(-1) = 0\) başlangıç koşulunu bilmeden özyinelemeyi başlatamayız; "kausal" kelimesi tam olarak tüm \(n &lt; 0\) için \(h(n) = 0\) olduğunu garanti eder.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Özyinelemeyi n = 0, 1, 2, 3 için tek tek aç ve kapalı formu kur">
      <ul>
        <li>\(n = 0\): \(h(0) = \frac{1}{4}h(-1) + \delta(0) = 0 + 1 = 1 = \left(\frac{1}{4}\right)^0\)</li>
        <li>\(n = 1\): \(h(1) = \frac{1}{4}h(0) + \delta(1) = \frac{1}{4}\cdot 1 + 0 = \frac{1}{4} = \left(\frac{1}{4}\right)^1\)</li>
        <li>\(n = 2\): \(h(2) = \frac{1}{4}h(1) + \delta(2) = \frac{1}{4}\cdot\frac{1}{4} + 0 = \left(\frac{1}{4}\right)^2 = \frac{1}{16}\)</li>
        <li>\(n = 3\): \(h(3) = \frac{1}{4}h(2) + 0 = \left(\frac{1}{4}\right)^3 = \frac{1}{64}\)</li>
      </ul>
      <p>Genel kapalı ifade (her \(n \in \mathbb{Z}\) için \(\varepsilon(n)\) ile tek satırda):</p>
      \[ \boxed{h(n) = \sum_{k=0}^{\infty}\left(\frac{1}{4}\right)^k \delta(n - k) = \left(\frac{1}{4}\right)^n \varepsilon(n)} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\varepsilon(n)\) çarpanı \(n &lt; 0\) değerlerini otomatik sıfırlarken \(n \ge 0\) için tam \(\left(\frac{1}{4}\right)^n\) geometrik sönümünü verir.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Denklemde yerine koyalım: \(h(n) - \frac{1}{4}h(n-1) = \left(\frac{1}{4}\right)^n[\delta(n)+\varepsilon(n-1)] - \frac{1}{4}\left(\frac{1}{4}\right)^{n-1}\varepsilon(n-1) = \delta(n)\) ✓! Ayrıca \(\sum_{n=0}^{\infty}|h(n)| = \frac{1}{1 - 1/4} = \frac{4}{3} &lt; \infty \implies\) BIBO-kararlı.</p>
  </div>
</article>

<!-- AUFGABE 4.12 -->
<article class="aufgabe-card" id="a4-12">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.12 — Karma FIR + IIR Sistemi: \(g(n) - 2g(n-1) = s(n) + 2s(n-2)\) (Kararsız!)</div>
    <span class="page-ref">PDF S. 23 (Kitap S. 17) • Çözüm PDF S. 65 (Kitap S. 59)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Bir LSI sistemi aşağıdaki fark denklemiyle tanımlanmaktadır:</p>
    \[ g(n) - 2g(n - 1) = s(n) + 2s(n - 2) \]
    <p><strong>a)</strong> Ayrık filtrenin yapısını (blok şemasını) çiziniz.<br />
    <strong>b)</strong> İmpuls cevabı \(h(n)\)'yi belirleyiniz (ve kararlılığını yorumlayınız).</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Çıkış g(n)'yi yalnız bırakıp FIR ve IIR alt bloklarına ayır">
      <p>\(-2g(n-1)\) terimini eşitliğin sağ tarafına <code>+</code> işaretiyle taşıyoruz:</p>
      \[ g(n) = \underbrace{s(n) + 2s(n - 2)}_{\text{FIR-Teil (ileri besleme)}} + \underbrace{2g(n - 1)}_{\text{IIR-Teil (geri besleme)}} \]
      <p>Ara sinyal \(v(n) := s(n) + 2s(n - 2)\) tanımlanırsa sistem iki alt bloğun seri (kaskad) bağlantısıdır:</p>
      <ul>
        <li><strong>Blok 1 (FIR):</strong> \(v(n) = s(n) + 2s(n - 2)\) (iki gecikme kutusu \(\delta(n-1) \to \delta(n-1)\), katsayılar \(1\) ve \(2\)).</li>
        <li><strong>Blok 2 (IIR):</strong> \(g(n) = v(n) + 2g(n - 1)\) (bir geri besleme gecikme kutusu \(\delta(n-1)\) ve kazanç \(2\)).</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Fark denklemini iki seri LSI bloğu olarak görmek (Direkt Form I), toplam impuls cevabını iki basit parçanın konvolüsyonu \(h(n) = h_1(n) * h_2(n)\) olarak hesaplamamızı sağlar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): Her iki parçanın impuls cevabını yaz ve konvolüsyonla birleştir">
      <ul>
        <li><strong>FIR parçası:</strong> \(h_1(n) = \delta(n) + 2\delta(n - 2)\).</li>
        <li><strong>IIR parçası (nedensel):</strong> Aufgabe 4.11'deki kalıpla (\(b = 2\)): \(h_2(n) = 2^n \varepsilon(n)\).</li>
      </ul>
      <p>Toplam impuls cevabı \(h(n) = h_1(n) * h_2(n)\) satır satır açılır:</p>
      \[
      \begin{aligned}
      h(n) &= \big[\delta(n) + 2\delta(n - 2)\big] * \big[2^n \varepsilon(n)\big] \\
      &= 2^n \varepsilon(n) + 2\cdot 2^{n - 2}\varepsilon(n - 2) \\
      &= 2^n \varepsilon(n) + 2^{n - 1}\varepsilon(n - 2) \\
      &= 2^n \varepsilon(n) + \frac{1}{2}\cdot 2^n \varepsilon(n - 2) \\
      &= \boxed{2^n \left[\varepsilon(n) + \frac{1}{2}\varepsilon(n - 2)\right]}
      \end{aligned}
      \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(2 \cdot 2^{n-2} = 2^{1 + n - 2} = 2^{n-1} = \frac{1}{2}\cdot 2^n\) üs kuralıyla \(2^n\) ortak parantezine aldık! Böylece PDF çözümündeki (S. 59) tam ifadeye sıfır adım atlayarak ulaştık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Doğrudan özyineleme kontrolü ve kararlılık (Stabilität) sonucu">
      <p>İlk 5 değeri doğrudan \(h(n) = \delta(n) + 2\delta(n-2) + 2h(n-1)\) denkleminden kontrol edelim:</p>
      <ul>
        <li>\(n=0\): \(h(0) = 1 + 0 + 0 = 1\) &emsp; (Formül: \(2^0(1+0) = 1\) ✓)</li>
        <li>\(n=1\): \(h(1) = 0 + 0 + 2(1) = 2\) &emsp; (Formül: \(2^1(1+0) = 2\) ✓)</li>
        <li>\(n=2\): \(h(2) = 0 + 2(1) + 2(2) = 6\) &emsp; (Formül: \(2^2(1+\frac{1}{2}) = 4\cdot\frac{3}{2} = 6\) ✓)</li>
        <li>\(n=3\): \(h(3) = 0 + 0 + 2(6) = 12\) &emsp; (Formül: \(2^3\cdot\frac{3}{2} = 12\) ✓)</li>
        <li>\(n=4\): \(h(4) = 0 + 0 + 2(12) = 24\) &emsp; (Formül: \(2^4\cdot\frac{3}{2} = 24\) ✓)</li>
      </ul>
      <p><strong>Kararlılık:</strong> \(n \ge 2\) için \(h(n) = \frac{3}{2}\cdot 2^n \to \infty\) olduğu için \(\sum_{n=0}^{\infty}|h(n)| = \infty \implies\) <strong>nicht amplitudenstabil (BIBO-KARARSIZ!)</strong></p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Geri besleme çarpanı \(|b| = 2 &gt; 1\) olduğu için çıkış her adımda ikiye katlanarak patlar; tek bir \(\delta(n)\) darbesi bile sistemi sonsuza götürür!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="u4a-svg-4-12" viewBox="0 0 780 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.12 FIR+IIR Blok Şeması ve Kararsız İmpuls Cevabı">
      <!-- Left: FIR + IIR Cascade Block Diagram (matching PDF S. 59) -->
      <rect x="8" y="8" width="510" height="204" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="263" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">a) Ayrık Filtre Yapısı: FIR Kısım (sol) + IIR Kısım (sağ)</text>
      <!-- Dashed group boxes -->
      <rect x="52" y="38" width="252" height="156" rx="7" fill="none" stroke="var(--accent-cyan)" stroke-width="1.3" stroke-dasharray="4,3" />
      <text x="178" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">FIR-Teil: h₁(n) = δ(n) + 2δ(n−2)</text>
      <rect x="316" y="38" width="176" height="156" rx="7" fill="none" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="4,3" />
      <text x="404" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-red)">IIR-Teil: h₂(n) = 2ⁿε(n)</text>

      <!-- Input s(n) -->
      <text x="16" y="72" font-size="11.5" font-weight="700" fill="var(--text)">s(n)</text>
      <circle cx="44" cy="68" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5" />
      <line x1="47" y1="68" x2="104" y2="68" stroke="var(--text)" stroke-width="2" /><polygon points="109,68 101,64 101,72" fill="var(--text)" />
      <!-- Tap 1 down to gain 1 -->
      <circle cx="80" cy="68" r="3.4" fill="var(--text)" />
      <line x1="80" y1="68" x2="80" y2="96" stroke="var(--text)" stroke-width="1.8" /><polygon points="80,101 76,93 84,93" fill="var(--text)" />
      <circle cx="80" cy="115" r="13" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8" />
      <text x="80" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">1</text>
      <polyline points="80,128 80,152 162,152" fill="none" stroke="var(--text)" stroke-width="1.8" /><polygon points="167,152 159,148 159,156" fill="var(--text)" />

      <!-- Delay 1 -->
      <rect x="109" y="52" width="60" height="32" rx="5" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.8" />
      <text x="139" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">δ(n−1)</text>
      <line x1="169" y1="68" x2="195" y2="68" stroke="var(--text)" stroke-width="2" /><polygon points="200,68 192,64 192,72" fill="var(--text)" />
      <!-- Delay 2 -->
      <rect x="200" y="52" width="60" height="32" rx="5" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.8" />
      <text x="230" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">δ(n−1)</text>
      <!-- Down to gain 2 -->
      <polyline points="260,68 282,68 282,96" fill="none" stroke="var(--text)" stroke-width="1.8" /><polygon points="282,101 278,93 286,93" fill="var(--text)" />
      <circle cx="282" cy="115" r="13" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8" />
      <text x="282" y="119" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">2</text>
      <polyline points="282,128 282,152 201,152" fill="none" stroke="var(--text)" stroke-width="1.8" /><polygon points="196,152 204,148 204,156" fill="var(--text)" />

      <!-- FIR Summer Σ -->
      <circle cx="182" cy="152" r="14" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="182" y="157" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">Σ</text>
      <!-- Wire from FIR Σ to IIR Σ -->
      <polyline points="182,166 182,174 300,174 300,68 331,68" fill="none" stroke="var(--text)" stroke-width="2" /><polygon points="336,68 328,64 328,72" fill="var(--text)" />

      <!-- IIR Summer Σ -->
      <circle cx="350" cy="68" r="14" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2" />
      <text x="350" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-red)">Σ</text>
      <!-- Output g(n) -->
      <line x1="364" y1="68" x2="482" y2="68" stroke="var(--text)" stroke-width="2" />
      <circle cx="485" cy="68" r="3" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5" />
      <text x="492" y="72" font-size="11.5" font-weight="800" fill="var(--accent-green)">g(n)</text>
      <!-- IIR feedback -->
      <circle cx="464" cy="68" r="3.4" fill="var(--text)" />
      <polyline points="464,68 464,136 452,136" fill="none" stroke="var(--text)" stroke-width="1.8" /><polygon points="447,136 455,132 455,140" fill="var(--text)" />
      <rect x="387" y="120" width="60" height="32" rx="5" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.8" />
      <text x="417" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">δ(n−1)</text>
      <line x1="387" y1="136" x2="369" y2="136" stroke="var(--text)" stroke-width="1.8" /><polygon points="364,136 372,132 372,140" fill="var(--text)" />
      <circle cx="350" cy="136" r="13" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2" />
      <text x="350" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">2</text>
      <line x1="350" y1="123" x2="350" y2="87" stroke="var(--text)" stroke-width="1.8" /><polygon points="350,82 346,90 354,90" fill="var(--text)" />

      <!-- Right: Diverging h(n) stem plot -->
      <rect x="528" y="8" width="244" height="204" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="650" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">b) Patlayan h(n) — Kararsız!</text>
      <line x1="544" y1="176" x2="756" y2="176" stroke="var(--text-muted)" stroke-width="1.2" />
      <line x1="576" y1="42" x2="576" y2="182" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2" />
      <!-- n=0..4 step 36px, max 24 -> 120px => 5px per unit -->
      <line x1="576" y1="176" x2="576" y2="171" stroke="var(--accent-red)" stroke-width="2.5" /><circle cx="576" cy="171" r="3.4" fill="var(--accent-red)" /><text x="576" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">1</text>
      <line x1="612" y1="176" x2="612" y2="166" stroke="var(--accent-red)" stroke-width="2.5" /><circle cx="612" cy="166" r="3.4" fill="var(--accent-red)" /><text x="612" y="159" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">2</text>
      <line x1="648" y1="176" x2="648" y2="146" stroke="var(--accent-red)" stroke-width="2.5" /><circle cx="648" cy="146" r="3.4" fill="var(--accent-red)" /><text x="648" y="139" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">6</text>
      <line x1="684" y1="176" x2="684" y2="116" stroke="var(--accent-red)" stroke-width="2.5" /><circle cx="684" cy="116" r="3.4" fill="var(--accent-red)" /><text x="684" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">12</text>
      <line x1="720" y1="176" x2="720" y2="56" stroke="var(--accent-red)" stroke-width="2.5" /><circle cx="720" cy="56" r="3.8" fill="var(--accent-red)" /><text x="720" y="49" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">24</text>
      <text x="742" y="54" font-size="12" font-weight="800" fill="var(--accent-red)">↗∞</text>
      <text x="576" y="192" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">0</text>
      <text x="612" y="192" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="648" y="192" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>
      <text x="684" y="192" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">3</text>
      <text x="720" y="192" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">4</text>
    </svg>
    <div class="diagram-caption">Şekil 11 (Aufgabe 4.12): Solda FIR+IIR kaskad blok şeması; sağda üstel olarak sonsuza büyüyen (kararsız) \(h(n)\) impuls cevabı.</div>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(2 \cdot 2^{n-2}\) Sadeleştirmesini Yanlış Yapma!</div>
    <p>\(\delta(n-2) * 2^n\varepsilon(n) = 2^{n-2}\varepsilon(n-2)\) ifadesi, önündeki \(2\) katsayısıyla çarpılınca \(2^{n-1}\varepsilon(n-2) = \frac{1}{2}\cdot 2^n\varepsilon(n-2)\) olur! Üstteki \(-2\) kaymasını unutarak \(2^n[\varepsilon(n)+2\varepsilon(n-2)]\) yazmak en yaygın sınav hatasıdır — her zaman \(h(2)=6\) özyineleme kontrolüyle yakala!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 19 -->
<div class="practice-card" id="st19-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 19 (Soru Tipi 19 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">FIR+IIR Fark Denklemi • BIBO • Ters Filtre</span>
  </div>
  <p>Nedensel bir LSI sistemi şu fark denklemiyle tanımlanmaktadır:</p>
  \[ g(n) + \frac{1}{3}g(n - 1) = s(n) - 3s(n - 1) \]
  <p><strong>a)</strong> Sistemi FIR ve IIR alt bloklarına ayırarak impuls cevabı \(h(n)\)'yi kapalı biçimde bulunuz (ve ilk 3 terimi özyinelemeyle doğrulayınız).<br />
  <strong>b)</strong> \(\sum_{n=-\infty}^{\infty} |h(n)|\) toplamını tam hesaplayarak sistemin BIBO-kararlı olup olmadığını kanıtlayınız.<br />
  <strong>c)</strong> Yalnızca IIR parçasının (\(h_{\mathrm{IIR}}(n) = \left(-\frac{1}{3}\right)^n \varepsilon(n)\)) evrişim tersi sistemi \(h_{\mathrm{inv}}(n)\) nedir?</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">Önce \(g(n)\)'yi yalnız bırak: \(g(n) = s(n) - 3s(n-1) - \frac{1}{3}g(n-1)\). Geri besleme katsayısının <strong>negatif</strong> (\(b = -\frac{1}{3}\)) olduğuna dikkat et!</div>
  <div class="hint-panel" data-hint-panel="2">\(h_1(n) = \delta(n) - 3\delta(n-1)\) ve \(h_2(n) = \left(-\frac{1}{3}\right)^n \varepsilon(n)\) yazıp \(h = h_1 * h_2\) al. \(\left(-\frac{1}{3}\right)^{n-1} = -3\left(-\frac{1}{3}\right)^n\) özdeşliğini kullan!</div>
  <div class="hint-panel" data-hint-panel="3">Ara kontrol: \(h(0) = 1\), \(h(1) = -\frac{10}{3}\), \(h(2) = +\frac{10}{9}\). Mutlak değer toplamı \(\sum_{n=0}^{\infty}|h(n)| = 6 &lt; \infty\)!</div>

  <details class="sol-box">
    <summary>✅ Adım Adım Tam Çözümü Göster (Pratik 19)</summary>
    <div class="sol-body">
      <p><strong>a)</strong> \(g(n) = \underbrace{s(n) - 3s(n-1)}_{\text{FIR}} \underbrace{- \frac{1}{3}g(n-1)}_{\text{IIR}}\). Dolayısıyla \(h_1(n) = \delta(n) - 3\delta(n-1)\) ve \(h_2(n) = \left(-\frac{1}{3}\right)^n \varepsilon(n)\).</p>
      \[
      \begin{aligned}
      h(n) &= h_1(n) * h_2(n) = \left(-\frac{1}{3}\right)^n \varepsilon(n) - 3\left(-\frac{1}{3}\right)^{n-1}\varepsilon(n - 1) \\
      &= \left(-\frac{1}{3}\right)^n \varepsilon(n) - 3\cdot(-3)\left(-\frac{1}{3}\right)^n \varepsilon(n - 1) \\
      &= \left(-\frac{1}{3}\right)^n \big[\varepsilon(n) + 9\,\varepsilon(n - 1)\big] = \delta(n) + 10\left(-\frac{1}{3}\right)^n \varepsilon(n - 1)
      \end{aligned}
      \]
      <p>Özyineleme kontrolü: \(h(0)=1\); \(h(1) = -3 - \frac{1}{3}(1) = -\frac{10}{3}\); \(h(2) = -\frac{1}{3}\left(-\frac{10}{3}\right) = +\frac{10}{9}\) — kapalı formülle tam uyumlu ✓!</p>
      <p><strong>b) BIBO Kararlılığı:</strong></p>
      \[ \sum_{n=0}^{\infty} |h(n)| = |h(0)| + \sum_{n=1}^{\infty} 10\left(\frac{1}{3}\right)^n = 1 + 10\cdot\frac{\frac{1}{3}}{1 - \frac{1}{3}} = 1 + 10\cdot\frac{1}{2} = 6 &lt; \infty \implies \textbf{BIBO-kararlı!} \]
      <p><strong>c) IIR Ters Filtre:</strong> \(b = -\frac{1}{3}\) olduğundan \(h_{\mathrm{IIR}}(n) - b h_{\mathrm{IIR}}(n-1) = h_{\mathrm{IIR}}(n) + \frac{1}{3}h_{\mathrm{IIR}}(n-1) = \delta(n) \implies h_{\mathrm{inv}}(n) = \delta(n) + \frac{1}{3}\delta(n - 1)\).</p>
    </div>
  </details>
</div>

<!-- ====================================================================== -->
<!-- SORU TİPİ 20: AUFGABE 4.13 (a-i) -->
<!-- ====================================================================== -->
<div class="rezept-box">
  <div class="rezept-title">🧪 SORU TİPİ 20 (Aufgabe 4.13 a–i) — Çözüm Tarifi (Rezept): Zeitdiskrete Fourier-Transformation (DTFT) &amp; Özellikleri</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Zaman-ayrık bir dizinin \(S_{\mathrm{a}}(f)\) spektrumu (\(T=1\) normalize frekansla, periyot \(1\)) istendiğinde şu 4 adımı izle:</p>
  <ol>
    <li><strong>Tanım Denklemini Yaz (Gl. 4.38):</strong> \(S_{\mathrm{a}}(f) = \sum_{n=-\infty}^{\infty} s(n)\,e^{-j2\pi f n}\).</li>
    <li><strong>Sonlu \(\delta\) Toplamlarında Doğrudan Yerine Koy:</strong> \(\delta(n - n_0) \fcorr e^{-j2\pi f n_0}\) kuralını her terime uygula; simetrik çiftleri Euler ile \(2\cos(\cdot)\) veya \(2j\sin(\cdot)\)'e topla!</li>
    <li><strong>Üstel Dizilerde Geometrik Seri Kur:</strong> Tek taraflı \(a^n\varepsilon(n)\) için \(q = a e^{-j2\pi f}\) (\(|q|=|a|&lt;1\)) ile \(\frac{1}{1 - a e^{-j2\pi f}}\). Çift taraflı \(a^{|n|}\) için toplamı mutlaka \(n \ge 0\) ve \(n \le -1\) diye ikiye böl!</li>
    <li><strong>Özelliklerle Kısalt:</strong> Kaydırma \(s(n-n_0) \fcorr S_{\mathrm{a}}(f)e^{-j2\pi f n_0}\); zamanla çarpma \(n\cdot s(n) \fcorr \frac{j}{2\pi}\frac{\mathrm{d}}{\mathrm{d}f}S_{\mathrm{a}}(f)\). Sonucu mutlaka \(f=0\) noktasında \(S_{\mathrm{a}}(0) = \sum_{n=-\infty}^{\infty} s(n)\) ile doğrula!</li>
  </ol>
</div>

<!-- AUFGABE 4.13 -->
<article class="aufgabe-card" id="a4-13">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.13 — Zaman-Ayrık Fourier Dönüşümü (DTFT): TÜM 9 Şık (a–i) Eksiksiz İspatlar</div>
    <span class="page-ref">PDF S. 23 (Kitap S. 17) • Çözüm PDF S. 65 (Kitap S. 59)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki 9 zaman-ayrık sinyalin <span class="de-term" data-tr="Zaman-ayrık Fourier dönüşümü (DTFT)">Zeitdiskrete Fourier-Transformation</span> \(S_{\mathrm{a}}(f) = \sum_{n=-\infty}^{\infty} s(n)\,e^{-j2\pi f n}\) (Gl. 4.38) ifadelerini belirleyiniz:<br />
    <strong>a)</strong> \(\delta(n - n_0)\) &emsp;
    <strong>b)</strong> \(s(n - n_0)\) &emsp;
    <strong>c)</strong> \(\delta(n - 1) + \delta(n + 1)\) &emsp;
    <strong>d)</strong> \(\delta(n + 2) - \delta(n - 2)\)<br />
    <strong>e)</strong> \(s(n) = a^{|n|}\) (\(|a| &lt; 1\)) &emsp;
    <strong>f)</strong> \(s(n) - s(n - 1)\) &emsp;
    <strong>g)</strong> \(s(n) + s(n - 1)\) &emsp;
    <strong>h)</strong> \(n\cdot s(n)\) &emsp;
    <strong>i)</strong> \(s(n) = \left(\frac{1}{2}\right)^{n-1}\varepsilon(n - 1)\)</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a &amp; b): Kaydırılmış Birim Darbe δ(n − n₀) ve Genel Zaman Kaydırma Özelliği">
      <p><strong>a) \(s(n) = \delta(n - n_0)\):</strong></p>
      \[ S_{\mathrm{a}}(f) = \sum_{n=-\infty}^{\infty} \underbrace{\delta(n - n_0)}_{\begin{cases} 1, & n = n_0 \\ 0, & \text{sonst} \end{cases}} e^{-j2\pi f n} = 1\cdot e^{-j2\pi f n_0} = \boxed{e^{-j2\pi f n_0}} \]
      <p><strong>b) \(s(n - n_0)\) (<span class="de-term" data-tr="Zaman kaydırma teoremi">Verschiebungssatz</span>):</strong></p>
      <p>İndis dönüşümü \(m := n - n_0 \implies n = m + n_0\) (burada \(n\) tüm \(\mathbb{Z}\) üzerinden geçerken \(m\) de tüm \(\mathbb{Z}\) üzerinden geçer):</p>
      \[
      \begin{aligned}
      \sum_{n=-\infty}^{\infty} s(n - n_0)\,e^{-j2\pi f n} &= \sum_{m=-\infty}^{\infty} s(m)\,e^{-j2\pi f(m + n_0)} \\
      &= \sum_{m=-\infty}^{\infty} s(m)\,e^{-j2\pi f m}\cdot e^{-j2\pi f n_0} \\
      &= e^{-j2\pi f n_0}\sum_{m=-\infty}^{\infty} s(m)\,e^{-j2\pi f m} = \boxed{S_{\mathrm{a}}(f)\cdot e^{-j2\pi f n_0}}
      \end{aligned}
      \]
      <p>(Alternatif yol — PDF S. 59: \(s(n - n_0) = s(n) * \delta(n - n_0) \fcorr S_{\mathrm{a}}(f)\cdot e^{-j2\pi f n_0}\).)</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(e^{-j2\pi f n_0}\) çarpanı \(m\)'ye bağlı olmadığı için toplam dışına alınır; zamanda geciktirme spektrum genliğini değiştirmez, yalnızca doğrusal faz kayması ekler.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (c &amp; d): Simetrik Darbe Çiftleri ve Euler Özdeşlikleri">
      <p><strong>c) \(\delta(n - 1) + \delta(n + 1)\):</strong> a) şıkkını \(n_0 = +1\) ve \(n_0 = -1\) için uygulayıp topluyoruz:</p>
      \[ \delta(n - 1) + \delta(n + 1) \;\fcorr\; e^{-j2\pi f(+1)} + e^{-j2\pi f(-1)} = e^{-j2\pi f} + e^{+j2\pi f} = \boxed{2\cos(2\pi f)} \]
      <p><strong>d) \(\delta(n + 2) - \delta(n - 2)\):</strong> a) şıkkını \(n_0 = -2\) ve \(n_0 = +2\) için uygulayıp çıkarıyoruz:</p>
      \[ \delta(n + 2) - \delta(n - 2) \;\fcorr\; e^{-j2\pi f(-2)} - e^{-j2\pi f(+2)} = e^{+j4\pi f} - e^{-j4\pi f} = \boxed{2j\sin(4\pi f)} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> c)'de dizi reel ve <strong>çift</strong> olduğu için spektrumu reel ve çift (\(2\cos(2\pi f)\)) çıktı; d)'de dizi reel ve <strong>tek</strong> olduğu için spektrumu saf sanal ve tek (\(2j\sin(4\pi f)\)) çıktı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (e — BÖLÜM 1): Çift Taraflı Üstel Dizi a^|n| (|a| &lt; 1) Toplamını İkiye Böl">
      <p>\(|n|\) mutlak değeri \(n \ge 0\) için \(+n\), \(n \le -1\) için \(-n\) olduğuna göre sonsuz toplamı iki parçaya ayırıyoruz:</p>
      \[
      \begin{aligned}
      S_{\mathrm{a}}(f) &= \sum_{n=-\infty}^{\infty} a^{|n|} e^{-j2\pi f n} \\
      &= \underbrace{\sum_{n=0}^{\infty} a^{n} e^{-j2\pi f n}}_{\text{Sağ yarı } (n \ge 0)} \;+\; \underbrace{\sum_{n=-\infty}^{-1} a^{-n} e^{-j2\pi f n}}_{\text{Sol yarı } (n \le -1)}
      \end{aligned}
      \]
      <p><strong>Sağ yarı:</strong> \(q_1 := a e^{-j2\pi f}\). Yakınsama kontrolü: \(|q_1| = |a|\cdot |e^{-j2\pi f}| = |a|\cdot 1 = |a| &lt; 1\) ✓! Geometrik seri \(\sum_{n=0}^{\infty} q_1^n = \frac{1}{1 - q_1}\):</p>
      \[ \sum_{n=0}^{\infty} \left(a e^{-j2\pi f}\right)^n = \frac{1}{1 - a e^{-j2\pi f}} \]
      <p><strong>Sol yarı:</strong> Yeni indis \(k := -n\) tanımlayalım. \(n = -1 \to k = 1\) ve \(n = -\infty \to k = +\infty\) olur; ayrıca \(-j2\pi f n = +j2\pi f k\) elde edilir:</p>
      \[ \sum_{n=-\infty}^{-1} \left(a e^{+j2\pi f}\right)^{-n} = \sum_{k=1}^{\infty} \left(a e^{+j2\pi f}\right)^k \]
      <p>Burada \(q_2 := a e^{+j2\pi f}\) (\(|q_2| = |a| &lt; 1\) ✓). <strong>Kritik dikkat:</strong> Toplam \(k = 0\)'dan değil \(k = 1\)'den başlıyor! Dolayısıyla \(k=0\) terimini (\(q_2^0 = 1\)) çıkarırız (veya ilk terim \(q_2\)'yi dışarı alırız):</p>
      \[ \sum_{k=1}^{\infty} q_2^k = \frac{1}{1 - q_2} - 1 = \frac{1 - (1 - q_2)}{1 - q_2} = \frac{q_2}{1 - q_2} = \frac{a e^{+j2\pi f}}{1 - a e^{+j2\pi f}} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(n=0\) terimini hem sağ hem sol yarıya saymak en tehlikeli hatadır! Sağ yarıyı \(n \ge 0\), sol yarıyı \(n \le -1\) (\(\iff k \ge 1\)) ayırarak \(n=0\) terimini tam 1 kez saymış olduk.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (e — BÖLÜM 2): Ortak Payda Eşitle ve (1 − a²) / (1 + a² − 2a cos(2πf)) İspatını Bitir">
      <p>İki kesri ortak paydada toplayalım (tek bir cebir adımı bile atlamadan!):</p>
      \[
      \begin{aligned}
      S_{\mathrm{a}}(f) &= \frac{1}{1 - a e^{-j2\pi f}} + \frac{a e^{+j2\pi f}}{1 - a e^{+j2\pi f}} \\
      &= \frac{1\cdot\left(1 - a e^{+j2\pi f}\right) + a e^{+j2\pi f}\cdot\left(1 - a e^{-j2\pi f}\right)}{\left(1 - a e^{-j2\pi f}\right)\left(1 - a e^{+j2\pi f}\right)}
      \end{aligned}
      \]
      <p><strong>Payı (üst kısmı) açalım:</strong></p>
      \[ 1 - a e^{+j2\pi f} + a e^{+j2\pi f} - a^2 \underbrace{e^{+j2\pi f} e^{-j2\pi f}}_{= e^0 = 1} = 1 - a^2 \]
      <p><strong>Paydayı (alt kısmı) tek tek dağıtalım:</strong></p>
      \[
      \begin{aligned}
      \left(1 - a e^{-j2\pi f}\right)\left(1 - a e^{+j2\pi f}\right) &= 1 - a e^{+j2\pi f} - a e^{-j2\pi f} + a^2 \underbrace{e^{-j2\pi f} e^{+j2\pi f}}_{= e^0 = 1} \\
      &= 1 + a^2 - a\underbrace{\left(e^{+j2\pi f} + e^{-j2\pi f}\right)}_{= 2\cos(2\pi f)} \\
      &= 1 + a^2 - 2a\cos(2\pi f)
      \end{aligned}
      \]
      <p>Pay ve paydayı birleştirince meşhur kapalı formül çıkar:</p>
      \[ \boxed{S_{\mathrm{a}}(f) = \frac{1 - a^2}{1 + a^2 - 2a\cos(2\pi f)}} \qquad (|a| &lt; 1) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Paydadaki \(-a e^{j2\pi f} - a e^{-j2\pi f}\) çifti Euler formülüyle tamamen reel \(-2a\cos(2\pi f)\)'ye dönüştü; böylece tüm karmaşık üstel terimler sadeleşti!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (f &amp; g): Ayrık Fark s(n) − s(n − 1) ve İki Noktalı Toplam s(n) + s(n − 1)">
      <p>Doğrusallık ve b) şıkkındaki zaman kaydırma teoremini (\(n_0 = 1\)) uyguluyoruz:</p>
      <ul>
        <li><strong>f) \(s(n) - s(n - 1)\):</strong>
          \[ s(n) - s(n - 1) \;\fcorr\; S_{\mathrm{a}}(f) - S_{\mathrm{a}}(f)\,e^{-j2\pi f} = \boxed{S_{\mathrm{a}}(f)\,\big[1 - e^{-j2\pi f}\big]} \]
          <em>Fiziksel anlam:</em> \(f=0\)'da \(1 - 1 = 0\) (DC'yi keser) ve \(f=0.5\)'te \(1 - (-1) = 2\) (yüksek frekansları güçlendirir \(\implies\) yüksek geçiren / fark alıcı!).
        </li>
        <li><strong>g) \(s(n) + s(n - 1)\):</strong>
          \[ s(n) + s(n - 1) \;\fcorr\; S_{\mathrm{a}}(f) + S_{\mathrm{a}}(f)\,e^{-j2\pi f} = \boxed{S_{\mathrm{a}}(f)\,\big[1 + e^{-j2\pi f}\big]} \]
          <em>Fiziksel anlam:</em> \(f=0\)'da \(1 + 1 = 2\) (DC'yi geçirir) ve \(f=0.5\)'te \(1 + (-1) = 0\) (yüksek frekansları bastırır \(\implies\) alçak geçiren / hareketli ortalama!).
        </li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Sadece bir işaret farkı (<code>-</code> yerine <code>+</code>), filtrenin karakterini yüksek geçirenden alçak geçirene çevirir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 (h): Zamanla Çarpma n · s(n) — Frekansta Türev İspatı">
      <p>DTFT tanımının her iki tarafının frekans \(f\)'ye göre türevini alalım (toplam ve türev doğrusallık gereği yer değiştirir; \(s(n)\) değişkeni \(f\)'ye bağlı değildir):</p>
      \[
      \begin{aligned}
      \frac{\mathrm{d}}{\mathrm{d}f} S_{\mathrm{a}}(f) &= \frac{\mathrm{d}}{\mathrm{d}f}\sum_{n=-\infty}^{\infty} s(n)\,e^{-j2\pi f n} \\
      &= \sum_{n=-\infty}^{\infty} s(n)\,\frac{\mathrm{d}}{\mathrm{d}f}\!\left(e^{-j2\pi f n}\right) \\
      &= \sum_{n=-\infty}^{\infty} s(n)\cdot (-j2\pi n)\,e^{-j2\pi f n} \\
      &= (-j2\pi)\sum_{n=-\infty}^{\infty} \big[n\cdot s(n)\big]\,e^{-j2\pi f n} = (-j2\pi)\cdot \operatorname{DTFT}\big\{n\cdot s(n)\big\}
      \end{aligned}
      \]
      <p>Amacımız \(\operatorname{DTFT}\{n\cdot s(n)\}\)'yi yalnız bırakmak olduğu için eşitliğin her iki tarafını \(-j2\pi\)'ye böleriz. Karmaşık kesir sadeleştirmesini açıkça yapalım: \(\frac{1}{-j} = \frac{1\cdot j}{-j\cdot j} = \frac{j}{-(-1)} = +j\):</p>
      \[ \operatorname{DTFT}\big\{n\cdot s(n)\big\} = \frac{1}{-j2\pi}\,\frac{\mathrm{d}}{\mathrm{d}f} S_{\mathrm{a}}(f) = \boxed{\frac{j}{2\pi}\,\frac{\mathrm{d}}{\mathrm{d}f} S_{\mathrm{a}}(f)} \]
      \[ \implies \quad n\cdot s(n) \;\fcorr\; \frac{j}{2\pi}\,\frac{\mathrm{d}}{\mathrm{d}f} S_{\mathrm{a}}(f) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Üstel fonksiyonun türevi \(\frac{\mathrm{d}}{\mathrm{d}f}e^{-j2\pi f n} = (-j2\pi n)e^{-j2\pi f n}\) çarpan olarak \(n\)'yi aşağı indirir! \(\frac{1}{-j} = +j\) işaretini dikkatle koruduğumuzda artı \(\frac{j}{2\pi}\) katsayısını hatasız elde ederiz.</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 (i): Kaydırılmış Üstel Dizi s(n) = (1/2)^(n−1) ε(n − 1)">
      <p>Bu diziyi önce kaydırılmamış \(x(n) := \left(\frac{1}{2}\right)^n \varepsilon(n)\) dizisinin \(n_0 = 1\) kadar sağa kaydırılmış hâli olarak yazalım:</p>
      \[ s(n) = x(n - 1) = \left[\left(\frac{1}{2}\right)^n \varepsilon(n)\right] * \delta(n - 1) \]
      <p><strong>1. Parça: \(x(n)\)'nin DTFT'si</strong> (geometrik seri, \(q = \frac{1}{2}e^{-j2\pi f}\), \(|q| = \frac{1}{2} &lt; 1\)):</p>
      \[ X_{\mathrm{a}}(f) = \sum_{n=0}^{\infty} \left(\frac{1}{2}\right)^n e^{-j2\pi f n} = \sum_{n=0}^{\infty} \left(\frac{1}{2}e^{-j2\pi f}\right)^n = \frac{1}{1 - \frac{1}{2}e^{-j2\pi f}} \]
      <p><strong>2. Parça: Zaman kaydırma teoremi (b) ile \(n_0 = 1\):</strong></p>
      \[ \boxed{S_{\mathrm{a}}(f) = X_{\mathrm{a}}(f)\cdot e^{-j2\pi f} = \frac{1}{1 - \frac{1}{2}e^{-j2\pi f}}\cdot e^{-j2\pi f}} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(n=1\)'den başlayan toplamı sıfırdan kurmak yerine, bildiğimiz temel çifti kaydırma kuralıyla çarpmak hem çok hızlıdır hem de sınavda işaret hatasını önler!</div>
    </div>
  </div>

  <!-- SVG FOR 4.13(e): a^|n| and its periodic DTFT -->
  <div class="diagram-box">
    <svg id="u4a-svg-4-13e" viewBox="0 0 780 205" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.13e Çift Taraflı Üstel Dizi ve Periyodik DTFT Spektrumu">
      <!-- Left: s(n) = (0.5)^|n| -->
      <rect x="8" y="8" width="350" height="188" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="183" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">4.13(e) Zaman Bölgesi: s(n) = (0.5)^|n| (Çift &amp; Reel)</text>
      <line x1="28" y1="162" x2="338" y2="162" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="342,162 334,158 334,166" fill="var(--text-muted)" />
      <line x1="183" y1="40" x2="183" y2="168" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="2,2" />
      <!-- n=-4..4 step 32px, height 100px for 1.0 -->
      <line x1="55" y1="162" x2="55" y2="155.7" stroke="var(--rwth-blue)" stroke-width="2.2" /><circle cx="55" cy="155.7" r="3" fill="var(--rwth-blue)" />
      <line x1="87" y1="162" x2="87" y2="149.5" stroke="var(--rwth-blue)" stroke-width="2.2" /><circle cx="87" cy="149.5" r="3.2" fill="var(--rwth-blue)" />
      <line x1="119" y1="162" x2="119" y2="137" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="119" cy="137" r="3.5" fill="var(--rwth-blue)" />
      <line x1="151" y1="162" x2="151" y2="112" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="151" cy="112" r="3.8" fill="var(--rwth-blue)" />
      <line x1="183" y1="162" x2="183" y2="62" stroke="var(--rwth-blue)" stroke-width="2.8" /><circle cx="183" cy="62" r="4.2" fill="var(--rwth-blue)" />
      <line x1="215" y1="162" x2="215" y2="112" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="215" cy="112" r="3.8" fill="var(--rwth-blue)" />
      <line x1="247" y1="162" x2="247" y2="137" stroke="var(--rwth-blue)" stroke-width="2.4" /><circle cx="247" cy="137" r="3.5" fill="var(--rwth-blue)" />
      <line x1="279" y1="162" x2="279" y2="149.5" stroke="var(--rwth-blue)" stroke-width="2.2" /><circle cx="279" cy="149.5" r="3.2" fill="var(--rwth-blue)" />
      <line x1="311" y1="162" x2="311" y2="155.7" stroke="var(--rwth-blue)" stroke-width="2.2" /><circle cx="311" cy="155.7" r="3" fill="var(--rwth-blue)" />
      <text x="193" y="64" font-size="10" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="223" y="110" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">0.5</text>
      <text x="119" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−2</text>
      <text x="151" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="183" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">0</text>
      <text x="215" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">1</text>
      <text x="247" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2</text>

      <!-- Right: Periodic DTFT S_a(f) = 0.75 / (1.25 - cos(2pi f)) for a=0.5 (max=3 at f=0,+-1; min=1/3 at f=+-0.5) -->
      <rect x="370" y="8" width="402" height="188" rx="9" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="571" y="27" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">4.13(e) DTFT (1-Periyodik): S_a(f) = (1−a²)/(1+a²−2a cos 2πf)</text>
      <line x1="396" y1="162" x2="746" y2="162" stroke="var(--text-muted)" stroke-width="1.3" />
      <polygon points="750,162 742,158 742,166" fill="var(--text-muted)" />
      <line x1="571" y1="40" x2="571" y2="168" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="2,2" />
      <!-- Scale: f=0 at 571, f=+-0.5 at 496/646, f=+-1 at 421/721 (150px per 1.0); y=162 is 0, 3.0 is 105px => y=57, 1/3 is 11.7px => y=150 -->
      <path d="M 421,57 C 446,57 464,148 496,150 C 528,148 546,57 571,57 C 596,57 614,148 646,150 C 678,148 696,57 721,57" fill="none" stroke="var(--accent-green)" stroke-width="2.6" />
      <circle cx="571" cy="57" r="3.8" fill="var(--accent-green)" />
      <circle cx="496" cy="150" r="3.4" fill="var(--accent-amber)" />
      <circle cx="646" cy="150" r="3.4" fill="var(--accent-amber)" />
      <text x="580" y="54" font-size="9.5" font-weight="800" fill="var(--accent-green)">(1+a)/(1−a) = 3</text>
      <text x="646" y="142" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-amber)">(1−a)/(1+a) = 1/3</text>
      <text x="421" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−1</text>
      <text x="496" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−0.5</text>
      <text x="571" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">0</text>
      <text x="646" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+0.5</text>
      <text x="721" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+1</text>
      <text x="756" y="166" font-size="11" font-weight="700" fill="var(--text)">f</text>
    </svg>
    <div class="diagram-caption">Şekil 12 (Aufgabe 4.13e): \(a = 0.5\) için çift taraflı üstel dizi \(a^{|n|}\) ve daima pozitif, reel, 1-periyodik DTFT spektrumu \(S_{\mathrm{a}}(f)\).</div>
  </div>

  <!-- SUMMARY TABLE OF ALL 9 DTFT PAIRS -->
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr><th>Şık</th><th>Zaman Dizisi \(s(n)\)</th><th>DTFT \(S_{\mathrm{a}}(f)\)</th><th>\(f=0\) Kontrolü \(\sum s(n)\)</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>a)</strong></td><td>\(\delta(n - n_0)\)</td><td>\(e^{-j2\pi f n_0}\)</td><td>\(e^0 = 1\) ✓</td></tr>
        <tr><td><strong>b)</strong></td><td>\(s(n - n_0)\)</td><td>\(S_{\mathrm{a}}(f)\,e^{-j2\pi f n_0}\)</td><td>\(S_{\mathrm{a}}(0)\cdot 1\) ✓</td></tr>
        <tr><td><strong>c)</strong></td><td>\(\delta(n - 1) + \delta(n + 1)\)</td><td>\(2\cos(2\pi f)\)</td><td>\(2\cos(0) = 2\) ✓</td></tr>
        <tr><td><strong>d)</strong></td><td>\(\delta(n + 2) - \delta(n - 2)\)</td><td>\(2j\sin(4\pi f)\)</td><td>\(2j\sin(0) = 0\) ✓</td></tr>
        <tr><td><strong>e)</strong></td><td>\(a^{|n|}\) (\(|a| &lt; 1\))</td><td>\(\dfrac{1 - a^2}{1 + a^2 - 2a\cos(2\pi f)}\)</td><td>\(\dfrac{1-a^2}{(1-a)^2} = \dfrac{1+a}{1-a}\) ✓</td></tr>
        <tr><td><strong>f)</strong></td><td>\(s(n) - s(n - 1)\)</td><td>\(S_{\mathrm{a}}(f)\,\big[1 - e^{-j2\pi f}\big]\)</td><td>\(0\) ✓</td></tr>
        <tr><td><strong>g)</strong></td><td>\(s(n) + s(n - 1)\)</td><td>\(S_{\mathrm{a}}(f)\,\big[1 + e^{-j2\pi f}\big]\)</td><td>\(2 S_{\mathrm{a}}(0)\) ✓</td></tr>
        <tr><td><strong>h)</strong></td><td>\(n\cdot s(n)\)</td><td>\(\dfrac{j}{2\pi}\,\dfrac{\mathrm{d}}{\mathrm{d}f} S_{\mathrm{a}}(f)\)</td><td>türev kuralı ✓</td></tr>
        <tr><td><strong>i)</strong></td><td>\(\left(\frac{1}{2}\right)^{n-1}\varepsilon(n - 1)\)</td><td>\(\dfrac{e^{-j2\pi f}}{1 - \frac{1}{2}e^{-j2\pi f}}\)</td><td>\(\dfrac{1}{1 - 1/2} = 2\) ✓</td></tr>
      </tbody>
    </table>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>1) Tüm 9 DTFT sonucu daima <strong>1-periyodiktir</strong> (\(S_{\mathrm{a}}(f + 1) = S_{\mathrm{a}}(f)\)), çünkü \(e^{-j2\pi(f+1)n} = e^{-j2\pi f n}\cdot e^{-j2\pi n} = e^{-j2\pi f n}\)!<br />
    2) 4.13(e)'de \(a = 0\) koyarsak \(s(n) = \delta(n)\) ve formül \(\frac{1-0}{1+0-0} = 1\) verir ✓! \(f=0.5\)'te \(\cos(\pi)=-1 \implies \frac{1-a^2}{(1+a)^2} = \frac{1-a}{1+a}\), ki bu da \(1 + 2\sum_{k=1}^\infty (-a)^k\) almaşık serisine birebir eşittir ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): İki Klasik DTFT Hatası!</div>
    <p>1) <strong>4.13(e)'de \(n=0\)'ı iki kez sayma!</strong> \(\frac{1}{1-a e^{-j2\pi f}} + \frac{1}{1-a e^{j2\pi f}}\) yazarsan \(n=0\) terimi 2 kez eklenir ve pay \(2 - 2a\cos(2\pi f)\) çıkar — mutlaka \(1\) çıkar (yani ikinci toplamı \(k=1\)'den başlat)!<br />
    2) <strong>4.13(h)'de eksi-artı tuzağı:</strong> \(\frac{1}{-j2\pi} = \mathbf{+}\frac{j}{2\pi}\) olur, eksi değil!</p>
  </div>
</article>

<!-- ÖZGÜN PRATİK SORUSU 20 -->
<div class="practice-card" id="st20-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 20 (Soru Tipi 20 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">DTFT • Çift Taraflı Üstel • Frekansta Türev</span>
  </div>
  <p>Aşağıdaki üç zaman-ayrık dizinin DTFT'sini \(S_{\mathrm{a}}(f) = \sum_{n=-\infty}^{\infty} s(n)\,e^{-j2\pi f n}\) adım adım hesaplayınız ve her sonucu \(f=0\) noktasında kontrol ediniz:<br />
  <strong>a)</strong> \(s_1(n) = 3\delta(n + 1) - 2\delta(n) + 3\delta(n - 1)\)<br />
  <strong>b)</strong> \(s_2(n) = \left(\frac{1}{3}\right)^{|n|}\)<br />
  <strong>c)</strong> \(s_3(n) = n\cdot \left(\frac{1}{2}\right)^n \varepsilon(n)\) (4.13(h) frekansta türev özelliğini kullanarak!)</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Her \(\delta(n-n_0)\) terimini \(e^{-j2\pi f n_0}\) yap ve \(e^{+j2\pi f}+e^{-j2\pi f}=2\cos(2\pi f)\) ile topla. (b) 4.13(e) sonucuna \(a = \frac{1}{3}\) koy ve pay-paydayı \(9\) ile genişlet. (c) Önce \(x(n)=(1/2)^n\varepsilon(n)\) için \(X_{\mathrm{a}}(f)\)'yi yaz, sonra \(f\)'ye göre zincir kuralıyla türevini al!</div>
  <div class="hint-panel" data-hint-panel="2">(c) İçin \(X_{\mathrm{a}}(f) = \left(1 - \frac{1}{2}e^{-j2\pi f}\right)^{-1}\) yazıp \(\frac{\mathrm{d}}{\mathrm{d}f}\big(u^{-1}\big) = -u^{-2}\cdot u'\) uygula; ardından sonucu \(\frac{j}{2\pi}\) ile çarp (\(j\cdot(-j) = +1\))!</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri (\(f=0\)): (a) \(S_{1,\mathrm{a}}(0) = 4\), (b) \(S_{2,\mathrm{a}}(0) = 2\), (c) \(S_{3,\mathrm{a}}(0) = 2\) (ve \(f=0.5\)'te \(S_{3,\mathrm{a}}(0.5) = -\frac{2}{9}\)).</div>

  <details class="sol-box">
    <summary>✅ Adım Adım Tam Çözümü Göster (Pratik 20)</summary>
    <div class="sol-body">
      <p><strong>a)</strong> \(S_{1,\mathrm{a}}(f) = 3e^{+j2\pi f} - 2e^{0} + 3e^{-j2\pi f} = 3(e^{+j2\pi f}+e^{-j2\pi f}) - 2 = 6\cos(2\pi f) - 2\).<br />
      <em>Kontrol (\(f=0\)):</em> \(6(1) - 2 = 4 = 3 - 2 + 3\) ✓!</p>
      <p><strong>b)</strong> 4.13(e)'de \(a = \frac{1}{3}\) yerleştiriyoruz:</p>
      \[ S_{2,\mathrm{a}}(f) = \frac{1 - \left(\frac{1}{3}\right)^2}{1 + \left(\frac{1}{3}\right)^2 - 2\left(\frac{1}{3}\right)\cos(2\pi f)} = \frac{\frac{8}{9}}{\frac{10}{9} - \frac{6}{9}\cos(2\pi f)} = \frac{8}{10 - 6\cos(2\pi f)} = \frac{4}{5 - 3\cos(2\pi f)} \]
      <p><em>Kontrol (\(f=0\)):</em> \(\frac{4}{5-3} = 2\); doğrudan seri \(1 + 2\sum_{k=1}^{\infty}(1/3)^k = 1 + 2\cdot\frac{1/3}{2/3} = 2\) ✓!</p>
      <p><strong>c)</strong> Önce \(x(n) = \left(\frac{1}{2}\right)^n \varepsilon(n) \fcorr X_{\mathrm{a}}(f) = \left(1 - \frac{1}{2}e^{-j2\pi f}\right)^{-1}\). Zincir kuralıyla \(f\)'ye göre türev alalım:</p>
      \[
      \begin{aligned}
      \frac{\mathrm{d}}{\mathrm{d}f} X_{\mathrm{a}}(f) &= -1\cdot\left(1 - \frac{1}{2}e^{-j2\pi f}\right)^{-2}\cdot\left(-\frac{1}{2}\cdot(-j2\pi)\,e^{-j2\pi f}\right) \\
      &= \frac{-j\pi\,e^{-j2\pi f}}{\left(1 - \frac{1}{2}e^{-j2\pi f}\right)^2}
      \end{aligned}
      \]
      <p>Şimdi 4.13(h) kuralı gereği \(\frac{j}{2\pi}\) ile çarpalım (\(j\cdot(-j) = -j^2 = +1\) ve \(\pi\)'ler sadeleşir):</p>
      \[ S_{3,\mathrm{a}}(f) = \frac{j}{2\pi}\cdot\frac{-j\pi\,e^{-j2\pi f}}{\left(1 - \frac{1}{2}e^{-j2\pi f}\right)^2} = \frac{\frac{1}{2}e^{-j2\pi f}}{\left(1 - \frac{1}{2}e^{-j2\pi f}\right)^2} \]
      <p><em>Kontrol (\(f=0\)):</em> \(\frac{1/2}{(1 - 1/2)^2} = \frac{1/2}{1/4} = 2\); \(f=0.5\)'te (\(e^{-j\pi}=-1\)): \(\frac{-1/2}{(3/2)^2} = -\frac{2}{9}\) ✓!</p>
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end"><button type="button" class="done-toggle" data-done="sec-u-kap4a">✓ Kapitel 4A Übung Tamamlandı</button></div>
`;
