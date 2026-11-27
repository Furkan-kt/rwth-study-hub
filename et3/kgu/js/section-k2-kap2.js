window.KGU_SECTIONS = window.KGU_SECTIONS || {};

/* ============================================================================
   ET3 KLEINGRUPPENÜBUNGEN (KGÜ) — KAPITEL 2: AUFGABE 2.1 – 2.8
   Kaynak: Ohm, Raake, Rohlfing (RWTH Aachen, IENT, Ausgabe 2025)
   Aufgaben: Kitap S. 5–6 (PDF s. 11–12) | Lösungen: Kitap S. 28–31 (PDF s. 34–37)
   ============================================================================ */
window.KGU_SECTIONS['sec-k-kap2'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">🔁 Kapitel 2 KGÜ • Aufgabe 2.1 – 2.8 (8 Görev)</span>
    <span class="hero-tag">📄 Kitap S. 5–6 (PDF s. 11–12) &amp; Çözüm S. 28–31 (PDF s. 34–37)</span>
    <span class="hero-tag">🎯 4 Soru Tipi (KT-5 … KT-8) + 4 Özgün Pratik (12 İpucu)</span>
    <span class="hero-tag">🧠 Sıfır Ön Bilgi • Sıfır Atlanan Adım</span>
  </div>
  <h1>Kapitel 2 KGÜ: Laplace-Transformation, Konvergenzbereich (KB/ROC), Pol-Nullstellen &amp; DGL</h1>
  <p>Bu bölümde <strong>RWTH Aachen IENT</strong> (<em>Institut für Nachrichtentechnik</em> — İletişim Tekniği Enstitüsü) KGÜ kitapçığının <strong>Sayfa 5–6</strong> arasındaki <strong>tüm 8 görevini (Aufgabe 2.1–2.8)</strong> sıfır ön bilgiyle, her bir cebirsel adımı ve her işaret kararını tek tek gerekçelendirerek çözüyoruz. <span class="de-term" data-tr="İki yanlı Laplace dönüşümü: Zaman sinyalini kompleks frekans p = σ + j2πf alanına taşıyan integral dönüşümü">Laplace-Transformation</span>, 4 şeritli <span class="de-term" data-tr="Yakınsama bölgesi (Region of Convergence): Laplace integralinin sonlu bir sayıya yakınsadığı kompleks p şeridi">Konvergenzbereich (KB)</span>, <span class="de-term" data-tr="Kısmi kesirlere ayırma: Rasyonel fonksiyonu ters dönüşümü doğrudan bilinen basit kesirlerin toplamına ayırma yöntemi">Partialbruchzerlegung (PBZ)</span>, paralel <strong>RC-Tiefpass</strong> (RC alçak geçiren) gerçeklemesi, 4 kutuplu simetrik sentez, integratör geri beslemeli blok diyagramdan <span class="de-term" data-tr="Diferansiyel denklem: Sinyal ve türevlerini birbirine bağlayan zaman alanı denklemi">Differentialgleichung (DGL)</span> çıkarma, <strong>2.7’nin 10 klasik sinyali (a–j)</strong> ve <strong>2.8’de tek DGL’den 3 ayrı dürtü yanıtı</strong> eksiksiz olarak aşağıdadır.</p>
</div>

<!-- HIZLI GEZİNME ÇUBUĞU -->
<div class="sub-jump">
  <a href="#kap2-temel">🧭 Temel &amp; Sözlük</a>
  <a href="#k2-1">2.1 (β Sınırı)</a>
  <a href="#k2-2">2.2 (4 Şerit ROC)</a>
  <a href="#pk2-5">🧩 Pratik KT-5</a>
  <a href="#k2-3">2.3 (PBZ &amp; RC)</a>
  <a href="#k2-4">2.4 (α, β Simetri)</a>
  <a href="#k2-5">2.5 (4 Kutup PN)</a>
  <a href="#pk2-7">🧩 Pratik KT-7</a>
  <a href="#k2-6">2.6 (Blok → DGL)</a>
  <a href="#pk2-6">🧩 Pratik KT-6</a>
  <a href="#k2-7">2.7 (a–j • 10 LT)</a>
  <a href="#k2-8">2.8 (3 Ayrı h(t))</a>
  <a href="#pk2-8">🧩 Pratik KT-8</a>
</div>

<!-- =========================================================================
     SIFIR ÖN BİLGİ BAŞLANGIÇ PAKETİ + KISALTMA & SEMBOL TABLOSU + ZİHİN HARİTASI
     ========================================================================= -->
<div class="card" id="kap2-temel">
  <div class="card-header">
    <div>
      <div class="card-title">🧭 Sıfır Ön Bilgi Başlangıç Paketi: Laplace Dönüşümü, 4 KB Kuralı &amp; Sembol Sözlüğü</div>
      <div style="font-size:13px;color:var(--text-muted)">Aufgabe 2.1–2.8’i ilk kez görüyormuş gibi çözmek için gereken tüm temel yapı taşları</div>
    </div>
    <span class="slide-badge">KAPİTEL 2 HAZIRLIK • S. 5–6</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Gündelik Benzetmeyle Laplace Dönüşümü Neden Var?</div>
    <p>Bir müziği veya elektrik sinyalini parçalara ayırmak istediğimizde yalnızca sabit genlikli saf salınımlar (\(e^{j2\pi f t}\)) kullanırsak, zamanla büyüyen (örneğin \(e^{2t}\varepsilon(t)\)) ya da hiç sönmeyen (örneğin birim basamak \(\varepsilon(t)\)) sinyallerin integrali sonsuza fırlar. <strong>Laplace dönüşümü</strong> buna ayarlanabilir bir <em>fren pedalı</em> ekler: sinyali \(e^{-pt} = e^{-\sigma t}\cdot e^{-j2\pi f t}\) ile çarparız. Burada gerçel kısım \(\sigma = \operatorname{Re}\{p\}\) sinyali bastıran (veya sol tarafta büyümesini dengeleyen) fren kuvvetidir. Salınım kısmının mutlak büyüklüğü her zaman \(|e^{-j2\pi f t}| = 1\) olduğundan, integralin sonlu bir sayıya ulaşıp ulaşmaması <strong>sadece gerçel kısım \(\sigma = \operatorname{Re}\{p\}\)</strong> değerine bağlıdır! İntegralin sonlu kaldığı tüm \(p\) değerlerinin oluşturduğu düşey şeride <strong>Konvergenzbereich (KB / ROC)</strong> denir.</p>
  </div>

  <div class="formula-card">
    <h4>İki Yanlı Laplace Dönüşümü &amp; 4 Temel Çift (Sıfırdan Referans)</h4>
    \[ S(p) = \mathcal{L}\{s(t)\} = \int_{-\infty}^{\infty} s(t)\,e^{-pt}\,\mathrm{d}t, \qquad p = \sigma + j2\pi f = \sigma + j\omega \]
    \[ \begin{aligned}
      e^{at}\varepsilon(t) &\;\stackrel{\mathcal{L}}{\longleftrightarrow}\; \frac{1}{p - a}, & \operatorname{Re}\{p\} &> \operatorname{Re}\{a\} \quad \text{(Sağ yanlı / kausal: kutbun SAĞI)} \\
      -e^{at}\varepsilon(-t) &\;\stackrel{\mathcal{L}}{\longleftrightarrow}\; \frac{1}{p - a}, & \operatorname{Re}\{p\} &< \operatorname{Re}\{a\} \quad \text{(Sol yanlı / antikausal: kutbun SOLU, EKSİ işaret!)} \\
      t\,e^{at}\varepsilon(t) &\;\stackrel{\mathcal{L}}{\longleftrightarrow}\; \frac{1}{(p - a)^2}, & \operatorname{Re}\{p\} &> \operatorname{Re}\{a\} \quad \text{(Frekans türevi: } t\,x(t) \leftrightarrow -\frac{\mathrm{d}X(p)}{\mathrm{d}p}\text{)} \\
      \frac{\mathrm{d}^n g(t)}{\mathrm{d}t^n} &\;\stackrel{\mathcal{L}}{\longleftrightarrow}\; p^n G(p) & & \text{(Türev teoremi — sıfır başlangıç koşullu LTI sistem)}
    \end{aligned} \]
    <p style="margin-top:8px"><strong>Kritik Kavram — Neden KB olmadan \(S(p)\) tek başına eksik kalır?</strong> Yukarıdaki ilk iki satıra dikkat et: hem \(e^{at}\varepsilon(t)\) hem de \(-e^{at}\varepsilon(-t)\) <em>birebir aynı</em> \(\frac{1}{p-a}\) kesrine sahiptir! Onları birbirinden ayıran tek şey yakınsama bölgesidir (\(\operatorname{Re}\{p\} > \operatorname{Re}\{a\}\) mı, yoksa \(\operatorname{Re}\{p\} < \operatorname{Re}\{a\}\) mı?).</p>
  </div>

  <div class="trap-box">
    <strong>🚨 RWTH Aachen IENT Altın Notasyon Kuralı (Klausur-Tipp):</strong>
    Yabancı kaynaklarda Laplace değişkeni sıkça \(s\) yazılır; ancak <strong>RWTH Aachen IENT</strong> derslerinde \(s(t)\) giriş sinyalini (<span class="de-term" data-tr="Giriş/gönderilen sinyal">Sendesignal</span>), \(g(t)\) çıkış sinyalini (<span class="de-term" data-tr="Çıkış sinyali">Ausgangssignal</span>) ve \(\varepsilon(t)\) birim basamak fonksiyonunu (<span class="de-term" data-tr="Birim basamak: t ≥ 0 için 1, t < 0 için 0">Sprungfunktion</span>) gösterir. Bu nedenle <strong>Laplace değişkeni DAİMA \(p = \sigma + j2\pi f\)</strong> yazılır! (Hatta Aufgabe 2.3’ün resmi çözümünde bununla ilgili bir basım hatası bile yakaladık — aşağıda özellikle göreceğiz!)
  </div>

  <h3>Kapitel 2 Kısaltma Sözlüğü (Zorunlu Tam Açılımlar)</h3>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>KGÜ</strong> — <em>Kleingruppenübung</em> (Küçük Grup Alıştırması)</div>
    <div class="abbr-chip"><strong>IENT</strong> — <em>Institut für Nachrichtentechnik</em> (RWTH İletişim Tekniği Enstitüsü)</div>
    <div class="abbr-chip"><strong>LT / ILT</strong> — <em>(Inverse) Laplace-Transformation</em> (Laplace / Ters Laplace Dönüşümü)</div>
    <div class="abbr-chip"><strong>KB / ROC</strong> — <em>Konvergenzbereich / Region of Convergence</em> (Yakınsama Bölgesi)</div>
    <div class="abbr-chip"><strong>PN / PND</strong> — <em>Pol-Nullstellen-Diagramm</em> (Kutup–Sıfır Diyagramı)</div>
    <div class="abbr-chip"><strong>PBZ</strong> — <em>Partialbruchzerlegung</em> (Kısmi Kesirlere Ayırma)</div>
    <div class="abbr-chip"><strong>DGL</strong> — <em>Differentialgleichung</em> (Diferansiyel Denklem)</div>
    <div class="abbr-chip"><strong>LTI</strong> — <em>Linear Time-Invariant / Lineares zeitinvariantes System</em> (Doğrusal Zamanla Değişmez Sistem)</div>
    <div class="abbr-chip"><strong>BIBO</strong> — <em>Bounded-Input Bounded-Output</em> (Sınırlı Girişe Sınırlı Çıkış Kararlılığı)</div>
    <div class="abbr-chip"><strong>RC / TP</strong> — <em>Widerstand–Kondensator / Tiefpass</em> (Direnç–Kondansatör Alçak Geçiren Filtre)</div>
    <div class="abbr-chip"><strong>DC</strong> — <em>Direct Current / Gleichanteil</em> (Doğru Akım / \(p=0\) Sıfır Frekans Bileşeni)</div>
    <div class="abbr-chip"><strong>SI</strong> — <em>Système International d'Unités</em> (Uluslararası Birim Sistemi)</div>
    <div class="abbr-chip"><strong>LSK</strong> — <em>Lernstandskontrolle</em> (RWTH Ara Öğrenme Düzeyi Sınavı)</div>
    <div class="abbr-chip"><strong>\(\stackrel{\mathcal{L}}{\longleftrightarrow}\)</strong> — <em>Laplace-Korrespondenz</em> (Zaman–Laplace Eşleşmesi)</div>
  </div>

  <h3>Kapitel 2 Sembol Tablosu</h3>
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
        <tr><td>\(\sigma = \operatorname{Re}\{p\}\)</td><td>Realteil / Abklingkonstante</td><td>Gerçel kısım (sönüm / büyüme hızı)</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(\omega = 2\pi f = \operatorname{Im}\{p\}\)</td><td>Imaginärteil / Kreisfrequenz</td><td>Sanal kısım (açısal frekans)</td><td>\(\text{rad/s}\)</td></tr>
        <tr><td>\(s(t),\, S(p)\)</td><td>Eingangssignal / Bildfunktion</td><td>Zaman sinyali ve Laplace dönüşümü</td><td>Sinyale bağlı (ör. \(\text{V},\, \text{V}\cdot\text{s}\))</td></tr>
        <tr><td>\(g(t),\, G(p)\)</td><td>Ausgangssignal / Laplace-Bild</td><td>Sistem çıkış sinyali ve Laplace görüntüsü</td><td>Sinyale bağlı (ör. \(\text{V},\, \text{V}\cdot\text{s}\))</td></tr>
        <tr><td>\(h(t),\, H(p)\)</td><td>Impulsantwort / Übertragungsfunktion</td><td>Dürtü yanıtı ve Laplace transfer fonksiyonu</td><td>\(\text{s}^{-1}\) / boyutsuz (oran)</td></tr>
        <tr><td>\(p_{\text{P},k},\, p_{\text{N},k}\)</td><td>Polstellen / Nullstellen</td><td>Paydayı sıfırlayan kutuplar / Payı sıfırlayan sıfırlar</td><td>\(\text{s}^{-1}\)</td></tr>
        <tr><td>\(S_0,\, H_0\)</td><td>Konstanter Vorfaktor</td><td>Çarpanlara ayrılmış biçimdeki baş katsayı</td><td>Derece farkına bağlı</td></tr>
        <tr><td>\(\varepsilon(t),\, \delta(t)\)</td><td>Sprungfunktion / Dirac-Impuls</td><td>Birim basamak (\(t\ge 0\) için \(1\)) / Birim dürtü</td><td>boyutsuz / \(\text{s}^{-1}\)</td></tr>
        <tr><td>\(\operatorname{rect}(t)\)</td><td>Rechteckfunktion</td><td>\(|t| < \frac{1}{2}\) aralığında \(1\), dışında \(0\) olan dikdörtgen darbe</td><td>boyutsuz</td></tr>
        <tr><td>\(R,\, C\)</td><td>Widerstand / Kapazität</td><td>Elektrik direnci / Kondansatör sığası</td><td>\(\Omega\) / \(\text{F}\)</td></tr>
      </tbody>
    </table>
  </div>

  <!-- SVG 1: KAPITEL 2 ZİHİN HARİTASI -->
  <div class="diagram-box">
    <svg viewBox="0 0 840 245" width="820" height="239" xmlns="http://www.w3.org/2000/svg" aria-label="Kapitel 2 KGÜ Görsel Zihin Haritası">
      <defs>
        <marker id="k2-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k2-arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--accent-cyan)" />
        </marker>
      </defs>
      <rect x="8" y="8" width="824" height="229" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="420" y="30" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--rwth-blue)">Kapitel 2 KGÜ Zihin Haritası — 8 Görev (2.1–2.8) ve 4 Soru Tipi (KT-5 … KT-8)</text>

      <!-- Center hub -->
      <rect x="315" y="92" width="210" height="62" rx="11" fill="var(--rwth-blue)" stroke="var(--rwth-blue)" />
      <text x="420" y="117" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">Laplace-Alanı: S(p), H(p)</text>
      <text x="420" y="137" text-anchor="middle" font-size="11" fill="#e6f7f8">p = σ + j2πf • KB (ROC) + PN</text>

      <!-- KT-5 -->
      <rect x="24" y="48" width="225" height="72" rx="9" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8" />
      <text x="136" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">KT-5 • Aufgabe 2.1 &amp; 2.2</text>
      <text x="136" y="88" text-anchor="middle" font-size="10.8" fill="var(--text)">Kutup Sınırları &amp; 4 Şeritli KB</text>
      <text x="136" y="106" text-anchor="middle" font-size="10" fill="var(--text-muted)">M farklı Re{p_P} → M+1 sinyal</text>
      <line x1="249" y1="88" x2="312" y2="112" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#k2-arr-cyan)" />

      <!-- KT-6 -->
      <rect x="24" y="140" width="225" height="74" rx="9" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="136" y="161" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">KT-6 • Aufgabe 2.3 &amp; 2.6</text>
      <text x="136" y="180" text-anchor="middle" font-size="10.8" fill="var(--text)">PBZ, Paralel RC &amp; Blok → DGL</text>
      <text x="136" y="198" text-anchor="middle" font-size="10" fill="var(--text-muted)">H(p)=H₁/(1+H₁H₂) • PDF 7s→7p</text>
      <line x1="249" y1="168" x2="312" y2="136" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-blue)" />

      <!-- KT-7 -->
      <rect x="591" y="48" width="225" height="72" rx="9" fill="var(--surface)" stroke="var(--accent-amber)" stroke-width="1.8" />
      <text x="703" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-amber)">KT-7 • Aufgabe 2.4 &amp; 2.5</text>
      <text x="703" y="88" text-anchor="middle" font-size="10.8" fill="var(--text)">Çift Yanlı Simetri &amp; PN Sentezi</text>
      <text x="703" y="106" text-anchor="middle" font-size="10" fill="var(--text-muted)">s(−t)↔S(−p) • Reell+Gerade 4 Kutup</text>
      <line x1="528" y1="112" x2="588" y2="88" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-blue)" />

      <!-- KT-8 -->
      <rect x="591" y="140" width="225" height="74" rx="9" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.8" />
      <text x="703" y="161" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">KT-8 • Aufgabe 2.7 &amp; 2.8</text>
      <text x="703" y="180" text-anchor="middle" font-size="10.8" fill="var(--text)">10 Klasik LT (a–j) &amp; 3 Ayrı h(t)</text>
      <text x="703" y="198" text-anchor="middle" font-size="10" fill="var(--text-muted)">Stabil / Kausal / Hiçbiri (3 KB)</text>
      <line x1="528" y1="136" x2="588" y2="168" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#k2-arr-cyan)" />
    </svg>
    <div class="diagram-caption">Kapitel 2 boyunca tüm sorular aynı 3 ayaklı omurga üzerinde durur: <strong>(1)</strong> Kutupların gerçel kısımları KB şeritlerini çizer, <strong>(2)</strong> PBZ ve blok cebiri sistemi parçalara böler, <strong>(3)</strong> KB seçimi sinyalin nedensel/kararlı/çift yanlı karakterini belirler.</div>
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ KT-5: KB / ROC ŞERİTLERİ & KUTUP SINIRLARI (AUFGABE 2.1 & 2.2)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi KT-5 — Çözüm Tarifi (Rezept): Laplace Yakınsama Bölgesi (KB/ROC) Şeritleri &amp; Kutup Sınırları (Aufgabe 2.1, 2.2)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Verilen bir KB’den bilinmeyen bir kompleks parametre (\(\beta\)) bulman isteniyorsa veya <em>"Wie viele verschiedene Signale können \(S(p)\) besitzen?"</em> (Bu \(S(p)\)’ye kaç farklı zaman sinyali karşılık gelebilir?) soruluyorsa bu <strong>KT-5</strong>’tir.</p>
  <ol>
    <li><strong>Tüm kutupları (\(p_{\text{P},k}\)) ve sıfırları (\(p_{\text{N},i}\)) çıkar:</strong> Paydayı çarpanlara ayır; 2. derece terimlerde tam kareye tamamlama veya diskriminant formülünü kullan. Pay ve payda arasında sadeleşen (iptal olan) ortak çarpan var mı kontrol et!</li>
    <li><strong>Sadece kutupların <em>gerçel kısımlarını</em> (\(\operatorname{Re}\{p_{\text{P},k}\}\)) küçükten büyüğe sırala:</strong> Sanal kısım \(\operatorname{Im}\{p_{\text{P},k}\}\) KB sınırını <em>asla</em> değiştirmez! Eşlenik karmaşık çift (\(a \pm jb\)) aynı düşey doğru (\(\sigma = a\)) üzerinde yer aldığı için <strong>tek</strong> bir sınır doğrusu sayılır!</li>
    <li><strong>Şerit sayısını say:</strong> Birbirinden farklı \(M\) adet gerçel kutup değeri varsa, bunlar kompleks \(p\)-düzlemini tam <strong>\(M + 1\)</strong> adet kutupsuz düşey bölgeye (KB şeridine) ayırır. Sıfırlar (\(\circ\)) <em>asla</em> KB sınırı oluşturmaz!</li>
    <li><strong>Her şeridin sinyal tipini yaz:</strong>
      <ul>
        <li>En sağdaki kutbun sağı (\(\operatorname{Re}\{p\} > \sigma_{\max}\)) \(\implies\) <strong>sağ yanlı (nedensel / kausal)</strong>.</li>
        <li>İki kutup doğrusu arası (\(\sigma_i < \operatorname{Re}\{p\} < \sigma_{i+1}\)) \(\implies\) <strong>çift yanlı (zweiseitig)</strong>.</li>
        <li>En soldaki kutbun solu (\(\operatorname{Re}\{p\} < \sigma_{\min}\)) \(\implies\) <strong>sol yanlı (antinedensel / antikausal)</strong>.</li>
      </ul>
    </li>
    <li><strong>Bilinmeyen parametre sorularında (Aufgabe 2.1):</strong> İki sağ yanlı terimin kesişimi \(\operatorname{Re}\{p\} > \max(\sigma_1, \sigma_2)\) verir. Soruda verilen tam KB sınırı, bilinen kutuptan daha sağdaysa o sınırı mutlaka bilinmeyen kutbun gerçel kısmı belirler; sanal kısım ise serbesttir (\(\in \mathbb{R}\)).</li>
  </ol>
</div>

<!-- =========================================================================
     AUFGABE 2.1 (KITAP S. 5 / PDF s. 11 | LÖSUNG S. 28 / PDF s. 34)
     ========================================================================= -->
<div class="aufgabe-card" id="k2-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.1 — Verilen Konvergenzbereich’tan Kompleks β Parametresinin Değer Aralığını Bulma</div>
    <span class="page-ref">Aufgaben: Kitap S. 5 (PDF s. 11) • Lösung: Kitap S. 28 (PDF s. 34)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni (Orijinal Almanca + Türkçe):</strong><br />
    Bir sinyal şu şekilde tanımlanmıştır:
    \[ s(t) = e^{-5t}\varepsilon(t) + e^{-\beta t}\varepsilon(t) \]
    Laplace dönüşümü \(S(p)\)’nin <strong>yalnızca</strong> (<em>nur im Gebiet</em>) \(\operatorname{Re}\{p\} > -3\) bölgesinde yakınsadığı biliniyorsa, \(\beta\) parametresinin gerçel ve sanal kısımlarının (\(\operatorname{Re}\{\beta\}\) ve \(\operatorname{Im}\{\beta\}\)) alabileceği olası değer aralıklarını belirtiniz.
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Sıfır Ön Bilgi: Kompleks Sayı β’yı Parçalama ve İlk Terimin Laplace Dönüşümü">
      <p>Soruda \(\beta\)’nın gerçel ve sanal kısımlarından söz edildiği için \(\beta \in \mathbb{C}\) bir kompleks sayıdır; onu açıkça \(\beta = \beta_{\text{r}} + j\beta_{\text{i}}\) (yani \(\beta_{\text{r}} = \operatorname{Re}\{\beta\}\) ve \(\beta_{\text{i}} = \operatorname{Im}\{\beta\}\)) olarak yazalım.</p>
      <p>Sinyal iki terimin toplamıdır: \(s(t) = s_1(t) + s_2(t)\). Önce birinci terim \(s_1(t) = e^{-5t}\varepsilon(t)\)’nin Laplace integralini sıfırdan hesaplayalım. \(\varepsilon(t)\) fonksiyonu \(t < 0\) için \(0\), \(t \ge 0\) için \(1\) olduğundan integral \(0\)’dan \(+\infty\)’a alınır:</p>
      \[ \begin{aligned}
        S_1(p) &= \int_{-\infty}^{\infty} e^{-5t}\varepsilon(t)\,e^{-pt}\,\mathrm{d}t = \int_{0}^{\infty} e^{-(p+5)t}\,\mathrm{d}t \\
        &= \left[ \frac{e^{-(p+5)t}}{-(p+5)} \right]_{t=0}^{t\to\infty}
      \end{aligned} \]
      <p>Üst sınırda (\(t \to +\infty\)) üssel ifadenin sıfıra gitmesi için büyüklüğüne bakarız. \(p = \sigma + j\omega\) yazarsak:</p>
      \[ \left|e^{-(p+5)t}\right| = \left|e^{-(\sigma+5)t}\cdot e^{-j\omega t}\right| = e^{-(\sigma+5)t}\cdot \underbrace{\left|e^{-j\omega t}\right|}_{= 1} \xrightarrow{t\to+\infty} 0 \iff \sigma + 5 > 0 \iff \operatorname{Re}\{p\} > -5 \]
      <p>Bu koşul altında üst sınır \(0\), alt sınır (\(t=0\)) ise \(-\frac{1}{p+5}\) verir (üst sınır eksi alt sınır):</p>
      \[ S_1(p) = 0 - \left(-\frac{1}{p+5}\right) = \frac{1}{p + 5}, \qquad \mathcal{R}_1:\; \operatorname{Re}\{p\} > -5, \qquad p_{\text{P1}} = -5 \]
      <div class="why-note"><strong>Neden \(|e^{-j\omega t}| = 1\) oldu?</strong> Euler formülüne göre \(e^{-j\omega t} = \cos(\omega t) - j\sin(\omega t)\)’dir. Bu kompleks sayının mutlak değeri \(\sqrt{\cos^2(\omega t) + \sin^2(\omega t)} = \sqrt{1} = 1\) çıkar. Yani saf sanal üsler büyüklüğü hiç değiştirmez, yalnızca yönü döndürür!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — İkinci Terim s₂(t) = e^(−βt)·ε(t)’nin Laplace Dönüşümü ve Yakınsama Koşulu">
      <p>Şimdi ikinci terim \(s_2(t) = e^{-\beta t}\varepsilon(t)\) için aynı integral hesabını yapalım:</p>
      \[ S_2(p) = \int_{0}^{\infty} e^{-\beta t}\,e^{-pt}\,\mathrm{d}t = \int_{0}^{\infty} e^{-(p + \beta)t}\,\mathrm{d}t = \left[ \frac{e^{-(p+\beta)t}}{-(p+\beta)} \right]_{t=0}^{t\to\infty} \]
      <p>Üst sınırda (\(t \to +\infty\)) yakınsama koşulunu bulmak için \(p + \beta\) toplamının gerçel ve sanal kısımlarını ayıralım: \(p + \beta = (\sigma + \beta_{\text{r}}) + j(\omega + \beta_{\text{i}})\). Mutlak değer alalım:</p>
      \[ \left|e^{-(p+\beta)t}\right| = e^{-(\sigma + \beta_{\text{r}})t}\cdot \underbrace{\left|e^{-j(\omega + \beta_{\text{i}})t}\right|}_{= 1} \xrightarrow{t\to+\infty} 0 \iff \sigma + \beta_{\text{r}} > 0 \iff \operatorname{Re}\{p\} > -\operatorname{Re}\{\beta\} \]
      <p>Bu yakınsama bölgesinde alt sınır \(t = 0\) konularak:</p>
      \[ S_2(p) = \frac{1}{p + \beta}, \qquad \mathcal{R}_2:\; \operatorname{Re}\{p\} > -\operatorname{Re}\{\beta\}, \qquad p_{\text{P2}} = -\beta \]
      <div class="why-note"><strong>Kritik Gözlem:</strong> Yakınsama eşitsizliği \(\operatorname{Re}\{p\} > -\operatorname{Re}\{\beta\}\) içinde \(\beta_{\text{i}} = \operatorname{Im}\{\beta\}\) <em>hiç görünmüyor</em>! Çünkü \(\beta\)’nın sanal kısmı yalnızca \(e^{-j\beta_{\text{i}} t}\) biçiminde birim genlikli bir salınım yaratır ve integralin yakınsamasını etkilemez.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Toplam Dönüşüm S(p) ve Kesişim KB’sinin İncelenmesi">
      <p>Laplace dönüşümünün doğrusallığı (<span class="de-term" data-tr="Doğrusallık: Toplamın dönüşümü, dönüşümlerin toplamına eşittir">Linearität</span>) ile toplam dönüşüm:</p>
      \[ S(p) = S_1(p) + S_2(p) = \frac{1}{p + 5} + \frac{1}{p + \beta} \]
      <p><strong>Kutup iptali olabilir mi?</strong> İki kesrin de payı \(+1\) (aynı işaretli!) olduğundan, \(\beta = 5\) seçilse bile kesirler birbirini yok etmez, aksine toplanıp \(\frac{2}{p+5}\) olur. Dolayısıyla hiçbir kutup iptal olmaz ve toplamın yakınsama bölgesi iki yarı düzlemin <strong>kesişimine</strong> eşittir:</p>
      \[ \mathcal{R} = \mathcal{R}_1 \cap \mathcal{R}_2 = \{\operatorname{Re}\{p\} > -5\} \cap \{\operatorname{Re}\{p\} > -\operatorname{Re}\{\beta\}\} = \left\{\operatorname{Re}\{p\} > \max\big(-5,\; -\operatorname{Re}\{\beta\}\big)\right\} \]
      <div class="why-note"><strong>Neden kesişimde \(\max\) (daha büyük olan) alınır?</strong> İki koşulun <em>aynı anda</em> sağlanması gerekir. Örneğin bir sayı hem \(-5\)’ten hem de \(-3\)’ten büyük olacaksa, otomatik olarak \(-3\)’ten büyük olmak zorundadır (\(-3 > -5\)). Sayı doğrusunda daha sağda olan sınır her zaman kazanır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Verilen KB ile Eşleştirme ve Kesin Sonuç">
      <p>Soruda toplam dönüşümün <strong>yalnızca</strong> \(\operatorname{Re}\{p\} > -3\) bölgesinde yakınsadığı verilmiştir. Demek ki iki sınırın maksimumu tam olarak \(-3\)’e eşit olmalıdır:</p>
      \[ \max\big(-5,\; -\operatorname{Re}\{\beta\}\big) = -3 \]
      <p>\(-5 \neq -3\) ve \(-3 > -5\) olduğuna göre, bu maksimum değer \(-5\)’ten gelemez; mecburen ikinci sayı olan \(-\operatorname{Re}\{\beta\}\) tam olarak \(-3\)’e eşit olmalıdır:</p>
      \[ -\operatorname{Re}\{\beta\} = -3 \quad \xrightarrow{\;\cdot(-1)\;} \quad \boxed{\operatorname{Re}\{\beta\} = 3} \]
      <p>Sanal kısım \(\operatorname{Im}\{\beta\}\) ise kutbu yalnızca \(\operatorname{Re}\{p\} = -3\) düşey doğrusu boyunca yukarı veya aşağı kaydırır; KB sınırı olan \(\operatorname{Re}\{p\} > -3\) koşulunu hiçbir şekilde bozmaz:</p>
      \[ \boxed{\operatorname{Im}\{\beta\} \in \mathbb{R} \quad (\text{beliebig — herhangi bir gerçel sayı})} \]
      <div class="why-note"><strong>Neden \(\operatorname{Re}\{\beta\} \le 3\) değil de KESİN EŞİTLİK \(\operatorname{Re}\{\beta\} = 3\)?</strong> Eğer \(\operatorname{Re}\{\beta\} = 1\) (yani \(< 3\)) alsaydık, kutup \(-1\)’de olur ve KB \(\operatorname{Re}\{p\} > -1\)’e daralırdı (artık \(-2\) noktasında yakınsamazdı!). Eğer \(\operatorname{Re}\{\beta\} = 4\) (yani \(> 3\)) alsaydık, kutup \(-4\)’te olur ve KB \(\operatorname{Re}\{p\} > -4\)’e genişlerdi (sorudaki <em>"nur im Gebiet \(\operatorname{Re}\{p\} > -3\)"</em> şartı bozulurdu!). Bu yüzden tek doğru değer \(\operatorname{Re}\{\beta\} = 3\)’tür!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Sayısal Kontrol (Plausibilitätsprüfung)</div>
    <p>Örnek test: \(\beta = 3 + j7\) seçelim (\(\operatorname{Re}\{\beta\}=3\), \(\operatorname{Im}\{\beta\}=7\)). Sinyal \(s(t) = e^{-5t}\varepsilon(t) + e^{-3t}e^{-j7t}\varepsilon(t)\) olur. Kutuplar \(p_{\text{P1}} = -5\) ve \(p_{\text{P2}} = -3 - j7\). İki kutbun gerçel kısımları \(-5\) ve \(-3\)’tür; en sağdaki kutup doğrusu \(\sigma = -3\) olduğu için tam KB \(\operatorname{Re}\{p\} > -3\) çıkar ✓! Ayrıca \(\beta = 3\) (\(\operatorname{Im}\{\beta\}=0\)) için de kutup \(-3\) olup yine tam KB \(\operatorname{Re}\{p\} > -3\) elde edilir ✓.</p>
  </div>
</div>

<!-- =========================================================================
     AUFGABE 2.2 (KITAP S. 5 / PDF s. 11 | LÖSUNG S. 28 / PDF s. 34)
     ========================================================================= -->
<div class="aufgabe-card" id="k2-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.2 — Bir Laplace Dönüşümüne Karşılık Gelen 4 Farklı Sinyal ve 4 Şeritli KB/ROC</div>
    <span class="page-ref">Aufgaben: Kitap S. 5 (PDF s. 11) • Lösung: Kitap S. 28 (PDF s. 34)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Aşağıdaki Laplace dönüşümüne sahip kaç farklı zaman sinyali olabilir? Her biri için ilgili <span class="de-term" data-tr="Yakınsama bölgesi (ROC)">Konvergenzbereich</span>’ı belirtiniz:
    \[ S(p) = \frac{p - 1}{(p + 2)(p + 3)(p^2 + p + 1)} \]
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Sıfır Noktasını (Nullstelle) ve Gerçel Kutupları Bulma">
      <p>Önce payı sıfır yapan <span class="de-term" data-tr="Sıfır noktası: Kesrin payını sıfırlayan kompleks p değeri (PN diyagramında daire ○ ile gösterilir)">Nullstelle</span> değerini bulalım:</p>
      \[ p - 1 = 0 \quad \Longrightarrow \quad \boxed{p_{\text{N}} = 1} \]
      <p><strong>Sadeleşme kontrolü:</strong> \(p = 1\) değerini paydada yerine koyalım: \((1+2)(1+3)(1^2 + 1 + 1) = 3\cdot 4\cdot 3 = 36 \neq 0\). Demek ki pay ile payda arasında hiçbir kutup–sıfır iptali yoktur!</p>
      <p>Şimdi paydanın ilk iki doğrusal çarpanını sıfıra eşitleyerek ilk iki kutbu (<span class="de-term" data-tr="Kutup noktası: Paydayı sıfırlayan ve fonksiyonu sonsuza götüren p değeri (× ile gösterilir)">Polstelle</span>) bulalım:</p>
      \[ p + 2 = 0 \implies \boxed{p_{\text{P1}} = -2}, \qquad p + 3 = 0 \implies \boxed{p_{\text{P2}} = -3} \]
      <div class="why-note"><strong>Neden önce sadeleşme kontrolü yaptık?</strong> Eğer paydaki bir çarpan paydadaki bir kutbu sadeleştirseydi, o kutup gerçekte var olmaz ve KB şerit sayısı 1 azalırdı. Sınavda bu 3 saniyelik kontrol hayat kurtarır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — İkinci Derece Çarpan p² + p + 1 = 0’ın Kompleks Kutuplarını Sıfırdan Çözme">
      <p>Üçüncü çarpan olan \(p^2 + p + 1 = 0\) denklemini hiç ezber kullanmadan <strong>tam kareye tamamlama</strong> (<span class="de-term" data-tr="Tam kareye tamamlama yöntemi">quadratische Ergänzung</span>) ile çözelim. Orta terimin katsayısı \(1\)’dir; yarısı \(\frac{1}{2}\) ve karesi \(\left(\frac{1}{2}\right)^2 = \frac{1}{4}\) olur. Denkleme \(\frac{1}{4}\) ekleyip çıkaralım:</p>
      \[ \begin{aligned}
        p^2 + p + 1 &= 0 \\
        \underbrace{p^2 + 2\cdot\frac{1}{2}\cdot p + \frac{1}{4}}_{\left(p + \frac{1}{2}\right)^2} - \frac{1}{4} + 1 &= 0 \\
        \left(p + \frac{1}{2}\right)^2 + \frac{3}{4} &= 0
      \end{aligned} \]
      <p>Sabit terim \(\frac{3}{4}\)’ü karşıya eksi olarak geçirip \(j^2 = -1\) tanımını kullanalım:</p>
      \[ \left(p + \frac{1}{2}\right)^2 = -\frac{3}{4} = j^2\cdot\frac{3}{4} \quad \Longrightarrow \quad p + \frac{1}{2} = \pm j\frac{\sqrt{3}}{2} \]
      <p>Son olarak \(\frac{1}{2}\)’yi karşıya eksi olarak geçirelim:</p>
      \[ \boxed{p_{\text{P3,4}} = -\frac{1}{2} \pm j\frac{\sqrt{3}}{2}} \qquad \left(\text{sayısal olarak: } -0{,}5 \pm j0{,}866\right) \]
      <div class="why-note"><strong>Neden eşlenik (konjugiert komplex) çift çıktı?</strong> \(p^2 + p + 1\) polinomunun tüm katsayıları gerçel (\(1, 1, 1\)) olduğundan, negatif diskriminantlı kökler her zaman birbirinin eşleniği (\(a + jb\) ve \(a - jb\)) olarak çıkar. İkisinin de gerçel kısmı birebir aynıdır: \(\operatorname{Re}\{p_{\text{P3}}\} = \operatorname{Re}\{p_{\text{P4}}\} = -\frac{1}{2}\)!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Farklı Düşey Kutup Doğrularını Sayma (Sınav Tuzağına Dikkat!)">
      <p>Şimdi 4 kutbun gerçel kısımlarını küçükten büyüğe dizelim:</p>
      <ul>
        <li>\(\operatorname{Re}\{p_{\text{P2}}\} = -3\)</li>
        <li>\(\operatorname{Re}\{p_{\text{P1}}\} = -2\)</li>
        <li>\(\operatorname{Re}\{p_{\text{P3}}\} = \operatorname{Re}\{p_{\text{P4}}\} = -\frac{1}{2} = -0{,}5\) &nbsp;<em>(İKİ kutup TEK düşey doğru üzerinde!)</em></li>
      </ul>
      <p>Toplam <strong>4 kutup</strong> olmasına rağmen, birbirinden farklı yalnızca <strong>\(M = 3\) düşey kutup doğrusu</strong> vardır (\(\sigma = -3\), \(\sigma = -2\), \(\sigma = -\frac{1}{2}\)). Bir düzlemi \(M = 3\) paralel dikey çizgiyle böldüğümüzde tam:</p>
      \[ M + 1 = 3 + 1 = \boxed{4 \text{ farklı yakınsama bölgesi (KB) } \Longrightarrow 4 \text{ farklı zaman sinyali!}} \]
      <div class="why-note"><strong>Sıfır noktası \(p_{\text{N}} = +1\) neden 5. bir bölge yaratmadı?</strong> Laplace integrali bir kutupta (\(\times\)) sonsuza kaçar, dolayısıyla KB asla bir kutbu içeremez ve kutup doğrularında durmak zorundadır. Oysa bir sıfırda (\(\circ\)) \(S(p) = 0\) sonlu ve pürüzsüz bir değerdir! Bu yüzden \(p_{\text{N}} = +1\) hiçbir sınırı kesmez; en sağdaki bölgenin içinde rahatça oturur.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — 4 Farklı Konvergenzbereich’ın ve Sinyal Tiplerinin Tam Listesi">
      <p>Sağdan sola doğru 4 geçerli yakınsama bölgesi ve karşılık gelen sinyal türleri:</p>
      <ol>
        <li>\(\boxed{\operatorname{Re}\{p\} > -\frac{1}{2}} \;\Longrightarrow\;\) <strong>sağ yanlı / nedensel sinyal</strong> (<em>rechtsseitiges, kausales Signal</em>). Ek bilgi: Sanal eksen \(\operatorname{Re}\{p\}=0\) bu bölgenin içindedir, yani bu sinyal mutlak integrallenebilirdir (Fourier dönüşümü vardır!).</li>
        <li>\(\boxed{-2 < \operatorname{Re}\{p\} < -\frac{1}{2}} \;\Longrightarrow\;\) <strong>çift yanlı sinyal</strong> (<em>zweiseitiges Signal</em> — \(-3\) ve \(-2\) kutupları sağ yanlı, \(-\frac{1}{2}\pm j\frac{\sqrt{3}}{2}\) kutupları sol yanlı bileşen üretir).</li>
        <li>\(\boxed{-3 < \operatorname{Re}\{p\} < -2} \;\Longrightarrow\;\) <strong>çift yanlı sinyal</strong> (<em>zweiseitiges Signal</em> — yalnız \(-3\) kutbu sağ yanlı, diğer üç kutup sol yanlı bileşen üretir).</li>
        <li>\(\boxed{\operatorname{Re}\{p\} < -3} \;\Longrightarrow\;\) <strong>sol yanlı / antinedensel sinyal</strong> (<em>linksseitiges, antikausales Signal</em> — tüm kutuplar KB’nin sağında kaldığı için tüm bileşenler \(t \le 0\) için aktiftir).</li>
      </ol>
      <div class="why-note"><strong>Neden her şerit tamamen farklı bir zaman sinyali üretir?</strong> Kısmi kesirlerde her bir kutbun sol yanlı mı (\(\varepsilon(-t)\)) yoksa sağ yanlı mı (\(\varepsilon(t)\)) açılacağını o kutbun seçilen KB şeridinin solunda mı sağında mı kalması belirler. 4 farklı şerit, 4 farklı sağ/sol kombinasyonu demektir!</div>
    </div>
  </div>

  <!-- SVG 2: AUFGABE 2.2 — 4 ŞERİTLİ PN + KB DİYAGRAMI -->
  <div class="diagram-box">
    <svg viewBox="0 0 820 310" width="800" height="302" xmlns="http://www.w3.org/2000/svg" aria-label="Aufgabe 2.2 Dört Şeritli Pol-Nullstellen ve Konvergenzbereich Diyagramı">
      <defs>
        <marker id="k2-ax-22" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--text)" />
        </marker>
        <pattern id="k2-h-r4" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--accent-red)" stroke-width="1.5" stroke-opacity="0.32" />
        </pattern>
        <pattern id="k2-h-r3" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--accent-amber)" stroke-width="1.5" stroke-opacity="0.35" />
        </pattern>
        <pattern id="k2-h-r2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--accent-purple)" stroke-width="1.5" stroke-opacity="0.32" />
        </pattern>
        <pattern id="k2-h-r1" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--accent-green)" stroke-width="1.6" stroke-opacity="0.32" />
        </pattern>
      </defs>

      <rect x="6" y="6" width="808" height="298" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="410" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 2.2: 3 Farklı Düşey Kutup Doğrusu → 4 Ayrı Konvergenzbereich (KB 1 – KB 4)</text>

      <!-- Coordinate mapping: Re=0 -> x=560, 1 unit = 120 px.
           Re=-3 -> x=200; Re=-2 -> x=320; Re=-1 -> x=440; Re=-0.5 -> x=500; Re=0 -> x=560; Re=+1 -> x=680.
           Im=0 -> y=165; Im=+sqrt(3)/2 (+0.866) -> y=165 - 78 = 87; Im=-sqrt(3)/2 -> y=165 + 78 = 243. -->

      <!-- 4 ROC Strips (y=44..274) -->
      <rect x="34" y="44" width="166" height="230" fill="url(#k2-h-r4)" />
      <rect x="200" y="44" width="120" height="230" fill="url(#k2-h-r3)" />
      <rect x="320" y="44" width="180" height="230" fill="url(#k2-h-r2)" />
      <rect x="500" y="44" width="286" height="230" fill="url(#k2-h-r1)" />

      <!-- Strip badges at top -->
      <rect x="44" y="49" width="146" height="36" rx="6" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="1.3" />
      <text x="117" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">4) Re{p} &lt; −3</text>
      <text x="117" y="79" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Sol yanlı (antikausal)</text>

      <rect x="206" y="49" width="108" height="36" rx="6" fill="var(--surface)" stroke="var(--accent-amber)" stroke-width="1.3" />
      <text x="260" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">3) −3 &lt; Re &lt; −2</text>
      <text x="260" y="79" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Çift yanlı</text>

      <rect x="328" y="49" width="164" height="36" rx="6" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="1.3" />
      <text x="410" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">2) −2 &lt; Re{p} &lt; −½</text>
      <text x="410" y="79" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Çift yanlı</text>

      <rect x="580" y="49" width="196" height="36" rx="6" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.4" />
      <text x="678" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">1) Re{p} &gt; −½</text>
      <text x="678" y="79" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Sağ yanlı (kausal + stabil)</text>

      <!-- Vertical pole boundary lines -->
      <line x1="200" y1="44" x2="200" y2="274" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-dasharray="5,4" />
      <line x1="320" y1="44" x2="320" y2="274" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-dasharray="5,4" />
      <line x1="500" y1="44" x2="500" y2="274" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-dasharray="5,4" />

      <!-- Axes -->
      <line x1="32" y1="165" x2="788" y2="165" stroke="var(--text)" stroke-width="1.7" marker-end="url(#k2-ax-22)" />
      <line x1="560" y1="276" x2="560" y2="42" stroke="var(--text)" stroke-width="1.7" marker-end="url(#k2-ax-22)" />
      <text x="774" y="185" font-size="11.5" font-weight="700" fill="var(--text)">Re{p}</text>
      <text x="568" y="55" font-size="11.5" font-weight="700" fill="var(--text)">Im{p}</text>

      <!-- Axis ticks -->
      <line x1="440" y1="160" x2="440" y2="170" stroke="var(--text)" stroke-width="1.4" />
      <text x="440" y="185" text-anchor="middle" font-size="11" fill="var(--text)">−1</text>
      <text x="200" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">−3</text>
      <text x="320" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">−2</text>
      <text x="515" y="185" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−½</text>
      <text x="680" y="186" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">+1 (N)</text>

      <!-- Im ticks for +/- sqrt(3)/2 -->
      <line x1="555" y1="95" x2="565" y2="95" stroke="var(--text)" stroke-width="1.3" />
      <text x="572" y="99" font-size="10.8" font-weight="700" fill="var(--text)">+√3 / 2</text>
      <line x1="555" y1="235" x2="565" y2="235" stroke="var(--text)" stroke-width="1.3" />
      <text x="572" y="239" font-size="10.8" font-weight="700" fill="var(--text)">−√3 / 2</text>

      <!-- Horizontal guides to complex poles -->
      <line x1="500" y1="95" x2="560" y2="95" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3" />
      <line x1="500" y1="235" x2="560" y2="235" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3" />

      <!-- Poles (X) -->
      <!-- p_P2 = -3 -->
      <path d="M194,159 L206,171 M206,159 L194,171" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- p_P1 = -2 -->
      <path d="M314,159 L326,171 M326,159 L314,171" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- p_P3 = -0.5 + j sqrt(3)/2 -->
      <path d="M494,89 L506,101 M506,89 L494,101" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- p_P4 = -0.5 - j sqrt(3)/2 -->
      <path d="M494,229 L506,241 M506,229 L494,241" stroke="var(--rwth-blue)" stroke-width="2.6" />

      <!-- Zero (O) at p_N = +1 -->
      <circle cx="680" cy="165" r="6" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.5" />
      <text x="680" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-cyan)">Sınır DEĞİL!</text>

      <!-- Footer note inside SVG -->
      <text x="410" y="295" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">× = Polstelle (Kutup: −3, −2, −½ ± j√3/2) &#160;|&#160; ○ = Nullstelle (Sıfır: +1 — KB 1’in içinde serbestçe durur)</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.2: \(p_{\text{P3,4}} = -\frac{1}{2} \pm j\frac{\sqrt{3}}{2}\) kutupları aynı düşey doğru (\(\sigma = -\frac{1}{2}\)) üzerinde olduğundan 4 kutup yalnızca 3 sınır doğrusu ve dolayısıyla <strong>4 farklı KB şeridi</strong> oluşturur.</div>
  </div>

  <div class="trap-box">
    <strong>⚠️ Klausur-Tipp (En Sık Yapılan 2 Puan Kaybı):</strong>
    (1) 4 kutup görüp doğrudan \(4 + 1 = 5\) sinyal yazmak — eşlenik çiftin <em>aynı gerçel kısmı</em> paylaştığını unutma!
    (2) Sıfır noktası \(p_{\text{N}} = +1\)’i sınır çizgisi sanıp \(\operatorname{Re}\{p\} > 1\) ve \(-\frac{1}{2} < \operatorname{Re}\{p\} < 1\) diye bölmek — <strong>sıfırlar asla KB sınırı oluşturmaz!</strong>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU KT-5 -->
<div class="practice-card" id="pk2-5">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu KT-5 (Soru Tipi KT-5 — KB Sınırları &amp; Şerit Sayısı)</div>
    <span class="badge purple">1’e 1 Sınav Pratiği • Model: KGÜ 2.1 &amp; 2.2</span>
  </div>
  <p><strong>Bölüm A:</strong> Bir sinyal \(s(t) = e^{-6t}\varepsilon(t) + e^{-\gamma t}\varepsilon(t)\) olarak tanımlanmıştır. \(S(p)\)’nin <strong>yalnızca</strong> \(\operatorname{Re}\{p\} > -2\) bölgesinde yakınsadığı biliniyorsa, \(\operatorname{Re}\{\gamma\}\) ve \(\operatorname{Im}\{\gamma\}\)’nın alabileceği tüm değerleri belirleyiniz.</p>
  <p><strong>Bölüm B:</strong> \(X(p) = \frac{p + 4}{(p + 1)(p - 3)(p^2 + 4p + 13)}\) Laplace dönüşümüne karşılık gelebilecek kaç farklı zaman sinyali vardır? Tüm kutup ve sıfırları bulunuz; her sinyalin KB’sini, yanlılığını (sağ/çift/sol) ve hangisinin <strong>BIBO kararlı</strong> olduğunu yazınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> Bölüm A’da her iki sağ yanlı terimin kutbunu yaz: \(p_{\text{P1}} = -6\) ve \(p_{\text{P2}} = -\gamma\). Bölüm B’de önce \(p = -4\)’ün paydayı sıfırlamadığını doğrula, sonra \(p^2 + 4p + 13\) ifadesini tam kareye tamamla!</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> \(p^2 + 4p + 13 = (p + 2)^2 + 9 = 0 \implies (p + 2)^2 = -9 = j^2\cdot 9\). Kutupların gerçel kısımlarını sırala ve kaç <em>farklı</em> gerçel kısım (\(M\)) olduğunu say; yanıt \(M+1\)’dir. BIBO kararlılık için sanal eksen \(\operatorname{Re}\{p\} = 0\)’ı içeren şeridi bul!</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: Bölüm A’da \(\operatorname{Re}\{\gamma\} = 2\). Bölüm B’de eşlenik kutuplar \(-2 \pm j3\) çıkar; toplam 3 farklı düşey doğru (\(-2, -1, +3\)) ve dolayısıyla <strong>4 farklı sinyal</strong> elde edilir.</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <ol>
        <li>İlk terim: \(e^{-6t}\varepsilon(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \frac{1}{p+6}\), KB: \(\operatorname{Re}\{p\} > -6\) (\(p_{\text{P1}} = -6\)).</li>
        <li>İkinci terim: \(e^{-\gamma t}\varepsilon(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \frac{1}{p+\gamma}\), KB: \(\operatorname{Re}\{p\} > -\operatorname{Re}\{\gamma\}\) (\(p_{\text{P2}} = -\gamma\)).</li>
        <li>İki terimin payları da \(+1\) olduğu için kutup iptali olmaz; kesişim KB: \(\operatorname{Re}\{p\} > \max(-6,\; -\operatorname{Re}\{\gamma\})\).</li>
        <li>Verilen tam KB \(\operatorname{Re}\{p\} > -2\) olduğundan ve \(-2 > -6\) sağlandığından \(-\operatorname{Re}\{\gamma\} = -2 \implies \boxed{\operatorname{Re}\{\gamma\} = 2}\) ve \(\boxed{\operatorname{Im}\{\gamma\} \in \mathbb{R}\;(\text{herhangi bir gerçel sayı})}\).</li>
      </ol>
      <p><strong>Bölüm B Çözümü:</strong></p>
      <ol>
        <li><strong>Sıfır noktası:</strong> \(p + 4 = 0 \implies p_{\text{N}} = -4\). Paydada kontrol: \((-4+1)(-4-3)(16-16+13) = (-3)(-7)(13) = 273 \neq 0\) (iptal yok!).</li>
        <li><strong>Kutuplar:</strong> \(p_{\text{P1}} = -1\), \(p_{\text{P2}} = +3\). İkinci derece çarpan: \(p^2 + 4p + 13 = (p+2)^2 - 4 + 13 = (p+2)^2 + 9 = 0 \implies (p+2)^2 = -9 = j^2\cdot 9 \implies \boxed{p_{\text{P3,4}} = -2 \pm j3}\).</li>
        <li><strong>Farklı gerçel kısımlar:</strong> \(\{-2,\; -1,\; +3\} \implies M = 3\) farklı düşey doğru \(\implies M + 1 = \boxed{4 \text{ farklı zaman sinyali}}\).</li>
        <li><strong>4 KB şeridi:</strong>
          <ul>
            <li>(1) \(\operatorname{Re}\{p\} > 3\): sağ yanlı (kausal), kararsız (\(\operatorname{Re}\{p\}=0\) dışarıda).</li>
            <li>(2) \(-1 < \operatorname{Re}\{p\} < 3\): çift yanlı, <strong>BIBO kararlı</strong> (sanal eksen \(\operatorname{Re}\{p\} = 0\) bu şeridin <em>içinde</em>!).</li>
            <li>(3) \(-2 < \operatorname{Re}\{p\} < -1\): çift yanlı, kararsız.</li>
            <li>(4) \(\operatorname{Re}\{p\} < -2\): sol yanlı (antikausal), kararsız (sıfır \(p_{\text{N}}=-4\) bu bölgenin içindedir, sınır değildir!).</li>
          </ul>
        </li>
      </ol>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ KT-6: PBZ + PARALEL RC GERÇEKLEME & BLOK DİYAGRAM → DGL (2.3 & 2.6)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi KT-6 — Çözüm Tarifi (Rezept): H(p) → Kısmi Kesir (PBZ), Paralel RC Gerçekleme &amp; İntegratör Blok → DGL (Aufgabe 2.3 &amp; 2.6)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Ya bir rasyonel \(H(p)\) + KB verilip dürtü yanıtı \(h(t)\) ve <em>"RC-Tiefpässe + Verstärkerelemente ile gerçekleştirilebilir mi?"</em> soruluyorsa (<strong>Aufgabe 2.3</strong>), ya da integratör blokları (\(\frac{1}{p}\)) ve geri besleme okları içeren bir blok diyagramdan giriş–çıkış DGL’si çıkarman isteniyorsa (<strong>Aufgabe 2.6</strong>) bu <strong>KT-6</strong>’dır.</p>
  <ol>
    <li><strong>İleri yön (Aufgabe 2.3 — \(H(p) \to h(t) + \text{Paralel RC}\)):</strong>
      <ul>
        <li>Paydayı gerçel kutuplara ayır (\(p^2 + ap + c = (p+b_1)(p+b_2)\)).</li>
        <li>Kapatma yöntemi (<span class="de-term" data-tr="Kapatma yöntemi: İlgili kutup çarpanını parmakla kapatıp o kutup değerini kesrin kalanında yerine yazma">Zuhaltemethode</span>) ile basit kesirlere ayır: \(H(p) = \frac{A}{p+b_1} + \frac{B}{p+b_2}\).</li>
        <li>KB’ye göre her terimi zaman alanına çevir (tüm kutuplar KB’nin solundaysa hepsi kausal \(e^{-b_i t}\varepsilon(t)\)).</li>
        <li>Tüm kutuplar gerçel ve negatif (\(-b_i < 0\), yani \(b_i > 0\)) ise her bir \(\frac{1}{p+b_i}\) terimi bir <strong>nedensel birinci derece alçak geçiren (RC-Tiefpass)</strong> olarak paralel bağlanıp kazanç elemanları (\(A, B\)) ile toplanabilir!</li>
      </ul>
    </li>
    <li><strong>Ters yön (Aufgabe 2.6 — Blok Diyagram \(\to H(p) \to \text{DGL}\)):</strong>
      <ul>
        <li>Her kapalı geri besleme döngüsünü önce kendi içinde tek bir bloğa indirge: negatif geri beslemede \(H_{\text{döngü}}(p) = \frac{H_1(p)}{1 + H_1(p)H_2(p)}\) (<strong>işaret tuzağına dikkat:</strong> düğümde <code>+</code> ve geri besleme bloğunda <code>-k</code> varsa bu <em>negatif geri beslemedir</em>, payda \(1 + kH_1\) olur!).</li>
        <li>Paralel dalları topla (\(H = H_{\text{üst}} + H_{\text{alt}}\)), seri blokları çarp ve ortak paydada tek rasyonel kesir \(H(p) = \frac{G(p)}{S(p)} = \frac{B(p)}{A(p)}\) hâline getir.</li>
        <li>İçler–dışlar çarpımı yap: \(A(p)\,G(p) = B(p)\,S(p)\). Son olarak her \(p^n G(p)\)’yi \(\frac{\mathrm{d}^n g(t)}{\mathrm{d}t^n}\), her \(p^m S(p)\)’yi \(\frac{\mathrm{d}^m s(t)}{\mathrm{d}t^m}\) ile değiştirerek DGL’yi yaz!</li>
      </ul>
    </li>
  </ol>
</div>

<!-- =========================================================================
     AUFGABE 2.3 (KITAP S. 5 / PDF s. 11 | LÖSUNG S. 28–29 / PDF s. 34–35)
     ========================================================================= -->
<div class="aufgabe-card" id="k2-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.3 — PBZ ile Dürtü Yanıtı h(t) ve Paralel RC-Tiefpass + Kazanç Gerçeklemesi</div>
    <span class="page-ref">Aufgaben: Kitap S. 5 (PDF s. 11) • Lösung: Kitap S. 28–29 (PDF s. 34–35)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Aşağıdaki Laplace transfer fonksiyonuna (<span class="de-term" data-tr="Laplace transfer fonksiyonu: Çıkışın girişe Laplace oranıdır, H(p) = G(p)/S(p)">Laplace-Übertragungsfunktion</span>) sahip sistemin dürtü yanıtı (<span class="de-term" data-tr="Dürtü yanıtı: Girişe δ(t) verildiğinde sistemin verdiği çıkış, h(t) = L⁻¹{H(p)}">Impulsantwort</span>) \(h(t)\)’yi bulunuz:
    \[ H(p) = \frac{2(p + 2)}{p^2 + 7p + 12}, \qquad \operatorname{Re}\{p\} > -3 \]
    Sistem, uygun bir şekilde birbirine bağlanmış <strong>RC alçak geçiren filtreler</strong> (<em>RC-Tiefpässe</em>) ve <strong>yükselteç/kazanç elemanları</strong> (<em>Verstärkerelemente</em>) ile gerçekleştirilebilir mi?
  </div>

  <!-- RESMİ PDF BASKI HATASI UYARISI (ZORUNLU) -->
  <div class="trap-box">
    <strong>🔍 Resmi KGÜ Çözüm PDF’sinde Yakalanan Baskı Hatası (Kitap S. 28 / PDF s. 34):</strong>
    Resmi çözüm kitapçığının <strong>S. 28 (PDF sayfa 34)</strong> üzerindeki ilk satırında transfer fonksiyonunun paydası yanlışlıkla <code>p² + 7s + 12</code> olarak basılmıştır! Buradaki <code>7s</code> bir baskı hatasıdır; soru metninde (Kitap S. 5 / PDF s. 11) doğru verildiği ve RWTH ET3 standart notasyonu gerektirdiği üzere doğru payda <strong>\(p^2 + 7p + 12\)</strong> olmalıdır! (Unutma: RWTH IENT’de \(s\) daima giriş sinyalidir, Laplace değişkeni her zaman \(p\)’dir.)
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Paydayı Çarpanlara Ayırma, Derece &amp; İptal Kontrolü">
      <p>Önce paydadaki ikinci derece polinom \(p^2 + 7p + 12\)’yi çarpanlara ayıralım. Toplamları \(+7\), çarpımları \(+12\) olan iki sayı \(+3\) ve \(+4\)’tür (\(3 + 4 = 7\), \(3\cdot 4 = 12\)):</p>
      \[ p^2 + 7p + 12 = (p + 3)(p + 4) = 0 \quad \Longrightarrow \quad \boxed{p_{\text{P1}} = -3,\qquad p_{\text{P2}} = -4} \]
      <p>Payı sıfırlayan sıfır noktası \(2(p+2) = 0 \implies p_{\text{N}} = -2\)’dir. \(-2\) değeri \(-3\) ve \(-4\)’ten farklı olduğu için kutup–sıfır iptali yoktur. Payın derecesi \(1\), paydanın derecesi \(2\) (\(1 < 2\), yani <span class="de-term" data-tr="Kesin uygun rasyonel fonksiyon: Payın derecesi paydanın derecesinden kesin küçük">echt gebrochen rational</span>) olduğu için polinom bölmesine gerek olmadan doğrudan PBZ yapabiliriz.</p>
      <div class="why-note"><strong>Neden derece kontrolü yaptık?</strong> Eğer payın derecesi paydaya eşit veya büyük olsaydı (ör. \(p^2/p^2\)), PBZ öncesi mutlaka polinom bölmesi yapmamız gerekirdi; aksi hâlde \(\delta(t)\) terimini kaçırırdık!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Kısmi Kesirlere Ayırma (PBZ / Zuhaltemethode) — Sıfır Adım Atlamadan">
      <p>İki farklı basit (1. kat) kutup olduğu için PBZ şablonunu yazalım:</p>
      \[ H(p) = \frac{2(p + 2)}{(p + 4)(p + 3)} = \frac{A}{p + 4} + \frac{B}{p + 3} \]
      <p><strong>Sıfır ön bilgi (Kapatma Yöntemi neden çalışır?):</strong> Eşitliğin her iki tarafını \((p + 4)\) ile çarparsak \(\frac{2(p+2)}{p+3} = A + B\frac{p+4}{p+3}\) olur. Şimdi \(p = -4\) koyduğumuzda \(B\)’nin yanındaki \((p+4)\) sıfırlanır ve geriye sadece \(A\) kalır! Aynı mantıkla \((p+3)\) ile çarpıp \(p = -3\) koyarsak \(B\)’yi buluruz:</p>
      \[ A = \left.\frac{2(p + 2)}{p + 3}\right|_{p = -4} = \frac{2\cdot(-4 + 2)}{-4 + 3} = \frac{2\cdot(-2)}{-1} = \frac{-4}{-1} = \boxed{+4} \]
      \[ B = \left.\frac{2(p + 2)}{p + 4}\right|_{p = -3} = \frac{2\cdot(-3 + 2)}{-3 + 4} = \frac{2\cdot(-1)}{+1} = \frac{-2}{1} = \boxed{-2} \]
      <p><strong>Sağlama (ortak payda ile geri toplama):</strong></p>
      \[ \frac{4}{p + 4} - \frac{2}{p + 3} = \frac{4(p + 3) - 2(p + 4)}{(p + 4)(p + 3)} = \frac{4p + 12 - 2p - 8}{p^2 + 7p + 12} = \frac{2p + 4}{p^2 + 7p + 12} = \frac{2(p + 2)}{p^2 + 7p + 12} \quad \checkmark \]
      <p>Dolayısıyla:</p>
      \[ H(p) = \frac{4}{p + 4} - \frac{2}{p + 3} = 4\,H_1(p) - 2\,H_2(p), \qquad H_1(p) = \frac{1}{p + 4},\quad H_2(p) = \frac{1}{p + 3} \]
      <div class="why-note"><strong>Neden her PBZ’den sonra 10 saniye geri toplama sağlaması yapmalıyız?</strong> Tek bir eksi işareti hatası tüm \(h(t)\) cevabını bozar; geri toplamak hatayı %100 oranında anında yakalar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Konvergenzbereich (Re{p} > −3) ile Ters Laplace Dönüşümü h(t)">
      <p>Soruda verilen yakınsama bölgesi \(\operatorname{Re}\{p\} > -3\)’tür. Kutupların konumunu KB’ye göre kontrol edelim:</p>
      <ul>
        <li>\(p_{\text{P1}} = -3\): KB (\(\sigma > -3\)) bu kutbun <strong>sağındadır</strong> \(\implies\) sağ yanlı (nedensel) terim!</li>
        <li>\(p_{\text{P2}} = -4\): \(-4 < -3\) olduğundan KB (\(\sigma > -3\)) bu kutbun da <strong>sağındadır</strong> \(\implies\) sağ yanlı (nedensel) terim!</li>
      </ul>
      <p>Temel sağ yanlı Laplace çifti \(\frac{1}{p + b} \stackrel{\mathcal{L}}{\longleftrightarrow} e^{-bt}\varepsilon(t)\) (\(\operatorname{Re}\{p\} > -b\)) kuralını her iki terime uygulayalım:</p>
      \[ \frac{4}{p + 4} \stackrel{\mathcal{L}}{\longleftrightarrow} 4e^{-4t}\varepsilon(t), \qquad -\frac{2}{p + 3} \stackrel{\mathcal{L}}{\longleftrightarrow} -2e^{-3t}\varepsilon(t) \]
      <p>İki terimi topladığımızda sistemin dürtü yanıtı:</p>
      \[ \boxed{h(t) = 4e^{-4t}\varepsilon(t) - 2e^{-3t}\varepsilon(t) = \left(4e^{-4t} - 2e^{-3t}\right)\varepsilon(t)} \]
      <div class="why-note"><strong>Sistem aynı zamanda BIBO kararlı mı?</strong> Sanal eksen \(\operatorname{Re}\{p\} = 0\), verilen \(\operatorname{Re}\{p\} > -3\) bölgesinin içinde (\(0 > -3\)) olduğu için sistem hem <strong>nedensel (kausal)</strong> hem de <strong>BIBO kararlıdır (stabil)</strong>! Gerçek fiziksel devrelerin çalışabilmesi için tam da bu iki şart gerekir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Sıfır Ön Bilgi: Bir RC-Tiefpass’ın Transfer Fonksiyonu Nereden Gelir?">
      <p>Fiziksel bir direnç \(R\) ve kondansatör \(C\)’den oluşan seri RC gerilim bölücüsünü düşünelim (çıkış gerilimi kondansatör uçlarından alınır). Laplace alanında kondansatörün empedansı \(Z_C(p) = \frac{1}{pC}\), direncin empedansı \(Z_R(p) = R\)’dir. Gerilim bölücü kuralını yazalım:</p>
      \[ H_{\text{RC}}(p) = \frac{U_{\text{çıkış}}(p)}{U_{\text{giriş}}(p)} = \frac{Z_C(p)}{R + Z_C(p)} = \frac{\frac{1}{pC}}{R + \frac{1}{pC}} \]
      <p>Payı ve paydayı \(pC\) ile çarpıp, sonra hem payı hem paydayı \(RC\)’ye bölelim (\(b = \frac{1}{RC} > 0\) tanımıyla):</p>
      \[ H_{\text{RC}}(p) = \frac{1}{pRC + 1} = \frac{\frac{1}{RC}}{p + \frac{1}{RC}} = \frac{b}{p + b} \qquad \left(b = \frac{1}{RC} > 0\right) \]
      <p><strong>Resmi ders notu (Vorlesung 2.2 &amp; KGÜ S. 28) normalleştirilmiş biçimi:</strong> İntegratör (\(\frac{1}{p}\)) ve negatif geri besleme kazancı \(b\) ile kurulan birinci derece alçak geçiren bloğun transfer fonksiyonu \(H_i(p) = \frac{1}{p + b}\)’dir. Fiziksel RC devresi ise bunun yalnızca \(b\) katıdır (\(H_{\text{RC},i}(p) = b\cdot H_i(p)\)), yani aralarında sadece sabit bir yükselteç katsayısı vardır!</p>
      <div class="why-note"><strong>Ne zaman RC-Tiefpass ile GERÇEKLEŞTİRİLEMEZDİ?</strong> Eğer kutup pozitif gerçel kısımlı olsaydı (ör. \(p_{\text{P}} = +3 \implies \frac{1}{p-3}\)), \(b = \frac{1}{RC} = -3 < 0\) gerekirdi; oysa pasif direnç \(R > 0\) ve kondansatör \(C > 0\) asla negatif olamaz! Ayrıca kutuplar karmaşık eşlenik olsaydı yalnızca RC alçak geçirenlerin paralel toplamıyla (geri besleme olmadan) üretilemezdi.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Paralel Gerçekleme Kararı: EVET (Ja!) ve Devre Mimarisi">
      <p>Her iki kutup da negatif gerçel (\(p_{\text{P1}} = -3 < 0\), \(p_{\text{P2}} = -4 < 0\), yani \(b_1 = 4 > 0\) ve \(b_2 = 3 > 0\)) ve sistem nedensel olduğu için cevap kesinlikle <strong>EVET — gerçekleştirilebilir!</strong></p>
      <ul>
        <li><strong>Resmi KGÜ S. 28–29 (normalleştirilmiş bloklar \(H_i(p) = \frac{1}{p+b_i}\)):</strong>
          \[ H(p) = 4\cdot\underbrace{\frac{1}{p+4}}_{H_1(p)} \;-\; 2\cdot\underbrace{\frac{1}{p+3}}_{H_2(p)} \]
          Giriş iki paralel kola ayrılır: üst kolda \(H_1(p)\) ve ardından kazanç \(4\) (toplayıcıya <code>(+)</code>), alt kolda \(H_2(p)\) ve ardından kazanç \(2\) (toplayıcıya <code>(-)</code>).</li>
        <li><strong>Birebir fiziksel RC gerilim bölücü katsayılarıyla (\(H_{\text{RC},i}(p) = \frac{b_i}{p+b_i}\)):</strong>
          \[ H(p) = 1\cdot\underbrace{\frac{4}{p+4}}_{\text{RC}_1:\; R_1C_1 = \frac{1}{4}\,\text{s}} \;-\; \frac{2}{3}\cdot\underbrace{\frac{3}{p+3}}_{\text{RC}_2:\; R_2C_2 = \frac{1}{3}\,\text{s}} \]
          (İki pasif RC katının birbirini elektriksel olarak yüklememesi için kazanç/tampon yükselteçleri üzerinden toplayıcıya bağlanır.)</li>
      </ul>
      <div class="why-note"><strong>Her iki gösterim de neden birebir aynıdır?</strong> \(1\cdot\frac{4}{p+4} = 4\cdot\frac{1}{p+4}\) ve \(-\frac{2}{3}\cdot\frac{3}{p+3} = -2\cdot\frac{1}{p+3}\)! Sınavda resmi PDF’deki \(4H_1(p) - 2H_2(p)\) şemasını çizip yanına \(b_i = \frac{1}{R_iC_i} > 0\) notunu eklemek tam puan getirir.</div>
    </div>
  </div>

  <!-- SVG 3: AUFGABE 2.3 — RC-TIEFPASS / INTEGRATOR + PARALEL GERÇEKLEME -->
  <div class="diagram-box">
    <svg viewBox="0 0 840 275" width="820" height="268" xmlns="http://www.w3.org/2000/svg" aria-label="Aufgabe 2.3 RC Alçak Geçiren Devre ve Paralel Gerçekleme Blok Diyagramı">
      <defs>
        <marker id="k2-arr-23" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)" />
        </marker>
      </defs>

      <rect x="6" y="6" width="828" height="263" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="420" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 2.3: Tekil RC-Tiefpass (Sol) &amp; Paralel RC + Kazanç Gerçeklemesi H(p) = 4H₁(p) − 2H₂(p) (Sağ)</text>

      <!-- LEFT PANEL: Physical RC Circuit + Integrator Feedback Model -->
      <rect x="18" y="40" width="360" height="216" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <text x="198" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">1. Derece Kausal Alçak Geçiren (b = 1/RC &gt; 0)</text>

      <!-- Top half of left panel: Passive RC circuit -->
      <text x="32" y="83" font-size="10.5" font-weight="700" fill="var(--text-muted)">Fiziksel RC Devresi:</text>
      <circle cx="52" cy="100" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6" />
      <line x1="56" y1="100" x2="90" y2="100" stroke="var(--text)" stroke-width="1.8" />
      <!-- Resistor box R -->
      <rect x="90" y="91" width="44" height="18" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="112" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">R</text>
      <line x1="134" y1="100" x2="210" y2="100" stroke="var(--text)" stroke-width="1.8" />
      <circle cx="214" cy="100" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6" />
      <!-- Capacitor branch -->
      <circle cx="174" cy="100" r="2.8" fill="var(--text)" />
      <line x1="174" y1="100" x2="174" y2="117" stroke="var(--text)" stroke-width="1.8" />
      <line x1="160" y1="117" x2="188" y2="117" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <line x1="160" y1="125" x2="188" y2="125" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <line x1="174" y1="125" x2="174" y2="142" stroke="var(--text)" stroke-width="1.8" />
      <text x="195" y="125" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">C</text>
      <!-- Ground line -->
      <line x1="56" y1="142" x2="210" y2="142" stroke="var(--text)" stroke-width="1.8" />
      <circle cx="52" cy="142" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6" />
      <circle cx="214" cy="142" r="3.5" fill="var(--surface)" stroke="var(--text)" stroke-width="1.6" />
      <text x="36" y="124" font-size="10" font-weight="700" fill="var(--text)">U_e</text>
      <text x="223" y="124" font-size="10" font-weight="700" fill="var(--text)">U_a</text>
      <text x="250" y="114" font-size="10.8" font-weight="800" fill="var(--rwth-blue)">H_RC = b/(p+b)</text>
      <text x="250" y="131" font-size="9.8" fill="var(--text-muted)">(b = 1/(RC))</text>

      <!-- Divider -->
      <line x1="30" y1="156" x2="366" y2="156" stroke="var(--border)" stroke-dasharray="4,3" />

      <!-- Bottom half of left panel: PDF S. 28 Integrator model H(p)=1/(p+b) -->
      <text x="32" y="174" font-size="10.5" font-weight="700" fill="var(--text-muted)">PDF S. 28 İntegratör Modeli: H_i(p) = 1/(p + b)</text>
      <circle cx="48" cy="198" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <line x1="52" y1="198" x2="96" y2="198" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <!-- Sigma node -->
      <circle cx="110" cy="198" r="13" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="110" y="203" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Σ</text>
      <text x="90" y="191" font-size="11" font-weight="800" fill="var(--accent-green)">+</text>
      <text x="117" y="220" font-size="13" font-weight="800" fill="var(--accent-red)">−</text>
      <!-- Integrator 1/p -->
      <line x1="123" y1="198" x2="170" y2="198" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <rect x="172" y="182" width="56" height="32" rx="6" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="200" y="202" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">1 / p</text>
      <line x1="228" y1="198" x2="318" y2="198" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <circle cx="324" cy="198" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <!-- Feedback b -->
      <circle cx="272" cy="198" r="3" fill="var(--rwth-blue)" />
      <polyline points="272,198 272,238 220,238" fill="none" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-23)" />
      <rect x="182" y="226" width="36" height="24" rx="5" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="200" y="242" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">b</text>
      <polyline points="182,238 110,238 110,213" fill="none" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-23)" />

      <!-- RIGHT PANEL: Parallel Realization of H(p) = 4 H1(p) - 2 H2(p) -->
      <rect x="392" y="40" width="430" height="216" rx="10" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.5" />
      <text x="607" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Paralel Gerçekleme (PDF S. 29): H(p) = 4·H₁(p) − 2·H₂(p)</text>

      <!-- Input node S(p) -->
      <text x="414" y="142" font-size="11.5" font-weight="800" fill="var(--text)">S(p)</text>
      <circle cx="448" cy="148" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <line x1="452" y1="148" x2="482" y2="148" stroke="var(--rwth-blue)" stroke-width="1.9" />
      <circle cx="482" cy="148" r="3.2" fill="var(--rwth-blue)" />

      <!-- Top branch: H1(p) = 1/(p+4) -> gain 4 -> (+) -->
      <polyline points="482,148 482,98 516,98" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <rect x="518" y="80" width="102" height="36" rx="7" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.8" />
      <text x="569" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">H₁(p) = 1/(p+4)</text>
      <text x="569" y="110" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">RC-TP₁ (b₁ = 4)</text>

      <line x1="620" y1="98" x2="652" y2="98" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <!-- Gain 4 circle -->
      <circle cx="672" cy="98" r="17" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.9" />
      <text x="672" y="103" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-green)">4</text>
      <polyline points="689,98 738,98 738,131" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <text x="747" y="128" font-size="13" font-weight="800" fill="var(--accent-green)">+</text>

      <!-- Bottom branch: H2(p) = 1/(p+3) -> gain 2 -> (-) -->
      <polyline points="482,148 482,198 516,198" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <rect x="518" y="180" width="102" height="36" rx="7" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.8" />
      <text x="569" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">H₂(p) = 1/(p+3)</text>
      <text x="569" y="210" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">RC-TP₂ (b₂ = 3)</text>

      <line x1="620" y1="198" x2="652" y2="198" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <!-- Gain 2 circle -->
      <circle cx="672" cy="198" r="17" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.9" />
      <text x="672" y="203" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-amber)">2</text>
      <polyline points="689,198 738,198 738,165" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" marker-end="url(#k2-arr-23)" />
      <text x="747" y="177" font-size="14" font-weight="800" fill="var(--accent-red)">−</text>

      <!-- Summing junction Sigma -->
      <circle cx="738" cy="148" r="15" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="738" y="153" text-anchor="middle" font-size="14" font-weight="800" fill="var(--rwth-blue)">Σ</text>

      <!-- Output G(p) -->
      <line x1="753" y1="148" x2="790" y2="148" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k2-arr-23)" />
      <circle cx="796" cy="148" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="795" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">G(p)</text>

      <!-- Bottom caption note -->
      <text x="607" y="242" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Pasif RC ile eşdeğeri: 1·H_RC1(p) − (2/3)·H_RC2(p) • Her iki kutup negatif gerçel ⇒ EVET, gerçekleştirilebilir!</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.3: Sol panel birinci derece kausal alçak geçiren devreyi ve integratör geri beslemeli eşdeğerini; sağ panel ise \(H(p) = 4H_1(p) - 2H_2(p)\) paralel mimarisini gösterir.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Sayısal Kontrol (Plausibilitätsprüfung)</div>
    <p><strong>1) DC Kazanç (\(p = 0\)) Kontrolü:</strong> Transfer fonksiyonundan \(H(0) = \frac{2(0+2)}{0+0+12} = \frac{4}{12} = \frac{1}{3}\). Dürtü yanıtının alanından \(\int_{0}^{\infty} h(t)\,\mathrm{d}t = \int_{0}^{\infty}(4e^{-4t} - 2e^{-3t})\,\mathrm{d}t = \frac{4}{4} - \frac{2}{3} = 1 - \frac{2}{3} = \frac{1}{3}\) ✓!<br />
    <strong>2) Başlangıç Değeri (\(t = 0^+\)) Kontrolü:</strong> İlk değer teoremiyle \(h(0^+) = \lim_{p\to\infty} pH(p) = \lim_{p\to\infty}\frac{2p^2 + 4p}{p^2 + 7p + 12} = 2\). Bulduğumuz formülden \(h(0^+) = 4e^0 - 2e^0 = 4 - 2 = 2\) ✓!</p>
  </div>
</div>

<!-- =========================================================================
     SORU TİPİ KT-7: ÇİFT YANLI SİMETRİ & PN’DEN S(p) SENTEZİ (AUFGABE 2.4 & 2.5)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi KT-7 — Çözüm Tarifi (Rezept): Çift Yanlı Simetri &amp; Pol-Nullstellen Diyagramından S(p) Sentezi (Aufgabe 2.4 &amp; 2.5)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Ya \(s(t) + \alpha s(-t)\) gibi zaman aynalamalı (<span class="de-term" data-tr="Zaman tersine çevirme / aynalama: t yerine -t koyma">Zeitumkehr</span>) bir bileşimden bilinmeyen katsayılar isteniyorsa (<strong>Aufgabe 2.4</strong>), ya da sadece simetri kuralları (<em>reell, gerade</em>), tek bir kutup konumu ve toplam alan \(\int_{-\infty}^{\infty} s(t)\,\mathrm{d}t\) verilip tüm \(S(p)\) ve KB’yi kurman isteniyorsa (<strong>Aufgabe 2.5</strong>) bu <strong>KT-7</strong>’dir.</p>
  <ol>
    <li><strong>Zaman aynalama kuralı:</strong> \(s(t) \stackrel{\mathcal{L}}{\longleftrightarrow} S(p)\) (KB: \(\mathcal{R}\)) ise, \(s(-t) \stackrel{\mathcal{L}}{\longleftrightarrow} S(-p)\) (KB: \(-\mathcal{R}\), yani gerçel eksen üzerinde \(0\)’a göre aynalanmış bölge!).</li>
    <li><strong>İki büyük simetri kanunu:</strong>
      <ul>
        <li><strong>Gerçel değerli sinyal (\(s(t) \in \mathbb{R}\)):</strong> \(S^*(p) = S(p^*) \implies\) her kutup \(p_{\text{P}}\)’nin eşleniği \(p_{\text{P}}^*\) de mutlaka kutuptur (gerçel eksene göre simetri!).</li>
        <li><strong>Çift sinyal (\(s(-t) = s(t)\)):</strong> \(S(-p) = S(p) \implies\) her kutup \(p_{\text{P}}\)’nin eksilisi \(-p_{\text{P}}\) de mutlaka kutuptur (orijine göre simetri; gerçellikle birleşince sanal eksene göre de simetri!).</li>
        <li><strong>Tek sinyal (\(s(-t) = -s(t)\)):</strong> \(S(-p) = -S(p)\) (Aufgabe 2.4’te \(\alpha = -1\) çıkmasının derin sebebi!).</li>
      </ul>
    </li>
    <li><strong>Alan = \(S(0)\) anahtarı:</strong> \(\int_{-\infty}^{\infty} s(t)\,\mathrm{d}t = \int_{-\infty}^{\infty} s(t)e^{-0\cdot t}\,\mathrm{d}t = S(0)\) <strong>ancak ve ancak</strong> \(p = 0\) noktası KB’nin <em>içindeyse</em> geçerlidir! Dolayısıyla sonlu bir toplam alan verildiyse KB otomatik olarak <strong>\(p = 0\)’ı içeren orta şerit</strong> olmak zorundadır ve \(S(0)\) değeri bilinmeyen baş katsayı \(A\)’yı verir!</li>
  </ol>
</div>

<!-- =========================================================================
     AUFGABE 2.4 (KITAP S. 5 / PDF s. 11 | LÖSUNG S. 29 / PDF s. 35)
     ========================================================================= -->
<div class="aufgabe-card" id="k2-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.4 — Zaman Aynalama Simetrisiyle Çift Yanlı Sinyalden α ve β’yı Belirleme</div>
    <span class="page-ref">Aufgaben: Kitap S. 5 (PDF s. 11) • Lösung: Kitap S. 29 (PDF s. 35)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> \(\alpha, \beta \in \mathbb{R}\) gerçel sayılar olmak üzere \(g(t) = s(t) + \alpha s(-t)\) ve \(s(t) = \beta e^{-t}\varepsilon(t)\) tanımlanmıştır. \(g(t)\)’nin Laplace dönüşümü:
    \[ G(p) = \frac{p}{p^2 - 1}, \qquad -1 < \operatorname{Re}\{p\} < 1 \]
    olarak verildiğine göre \(\alpha\) ve \(\beta\) değerlerini bulunuz.
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Sıfır Ön Bilgi: Zaman Aynalama Kuralının (s(−t) ↔ S(−p)) 3 Satırlık İspatı">
      <p>Önce \(s(-t)\)’nin Laplace dönüşümünü ezberlemeden integral tanımından çıkaralım. Değişken değişimi \(\tau = -t\) (yani \(t = -\tau\), \(\mathrm{d}t = -\mathrm{d}\tau\)) yapalım; \(t = -\infty \implies \tau = +\infty\) ve \(t = +\infty \implies \tau = -\infty\) olur:</p>
      \[ \begin{aligned}
        \mathcal{L}\{s(-t)\} &= \int_{-\infty}^{+\infty} s(-t)\,e^{-pt}\,\mathrm{d}t = \int_{+\infty}^{-\infty} s(\tau)\,e^{-p(-\tau)}\,(-\mathrm{d}\tau) \\
        &= \int_{-\infty}^{+\infty} s(\tau)\,e^{-(-p)\tau}\,\mathrm{d}\tau = S(-p)
      \end{aligned} \]
      <p>Sınırları ters çevirdiğimizdeki eksi işareti \((-\mathrm{d}\tau)\)’daki eksi ile çarpılıp artı oldu! Eğer \(S(p)\)’nin yakınsama bölgesi \(\operatorname{Re}\{p\} > -a\) ise, \(S(-p)\)’nin yakınsaması için \(-p\) o bölgede olmalıdır: \(\operatorname{Re}\{-p\} > -a \iff -\operatorname{Re}\{p\} > -a \iff \operatorname{Re}\{p\} < a\) (eşitsizliği \(-1\) ile çarpınca yönü döner!).</p>
      <div class="why-note"><strong>Neden bu 3 satırı gördük?</strong> Sınavda \(S(-p)\)’nin önünde eksi var mıydı yoksa sadece \(p\) mi eksi oluyordu diye tereddüt etmemen için! İspat bize net söylüyor: dışarıda eksi <em>yoktur</em>, yalnızca \(p\) yerine \(-p\) yazılır ve KB \(0\)’a göre aynalanır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — S(p) ve S(−p)’yi ve Kesişen KB’yi Hesaplama">
      <p>Önce sağ yanlı sinyal \(s(t) = \beta e^{-t}\varepsilon(t)\)’nin Laplace dönüşümünü yazalım:</p>
      \[ s(t) = \beta e^{-t}\varepsilon(t) \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; S(p) = \frac{\beta}{p + 1}, \qquad \mathcal{R}_1:\; \operatorname{Re}\{p\} > -1 \]
      <p>Şimdi \(p\) yerine \(-p\) yazarak \(S(-p)\)’yi elde edelim. Paydadaki \(-p + 1\) ifadesini \((p - 1)\) biçimine getirmek için pay ve paydayı \(-1\) ile çarpalım:</p>
      \[ S(-p) = \frac{\beta}{-p + 1} = \frac{-\beta}{p - 1} = -\frac{\beta}{p - 1}, \qquad \mathcal{R}_2:\; \operatorname{Re}\{-p\} > -1 \iff \operatorname{Re}\{p\} < 1 \]
      <p>İki yakınsama bölgesinin kesişimi:</p>
      \[ \mathcal{R} = \{\operatorname{Re}\{p\} > -1\} \cap \{\operatorname{Re}\{p\} < 1\} = \{-1 < \operatorname{Re}\{p\} < 1\} \]
      <p>Bu şerit soruda verilen \(-1 < \operatorname{Re}\{p\} < 1\) bölgesiyle birebir örtüşüyor!</p>
      <div class="why-note"><strong>Neden \(\frac{\beta}{-p+1}\) ifadesini \(-\frac{\beta}{p-1}\) olarak düzenledik?</strong> Çünkü \((p + 1)(p - 1) = p^2 - 1\) iki kare farkı olarak doğrudan sorudaki payda \(p^2 - 1\)’i verir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — G(p) = S(p) + αS(−p) Toplamını Ortak Paydada Birleştirme">
      <p>Doğrusallık kuralıyla \(G(p)\)’yi yazalım ve ortak payda \((p+1)(p-1) = p^2 - 1\) üzerinde toplayalım:</p>
      \[ \begin{aligned}
        G(p) &= S(p) + \alpha S(-p) = \frac{\beta}{p + 1} + \alpha\left(-\frac{\beta}{p - 1}\right) \\
        &= \beta\left(\frac{1}{p + 1} - \frac{\alpha}{p - 1}\right) \\
        &= \beta\cdot\frac{1\cdot(p - 1) - \alpha\cdot(p + 1)}{(p + 1)(p - 1)}
      \end{aligned} \]
      <p>Paydaki parantezleri satır satır açıp \(p\)’li terimleri ve sabit terimleri ayrı gruplarda toplayalım:</p>
      \[ \begin{aligned}
        (p - 1) - \alpha(p + 1) &= p - 1 - \alpha p - \alpha \\
        &= (1 - \alpha)\,p + (-1 - \alpha) = p(1 - \alpha) - 1 - \alpha
      \end{aligned} \]
      <p>Dolayısıyla:</p>
      \[ G(p) = \beta\cdot\frac{p(1 - \alpha) - (1 + \alpha)}{p^2 - 1} \;\stackrel{!}{=}\; \frac{1\cdot p + 0}{p^2 - 1} \]
      <div class="why-note"><strong>Neden payı \((\dots)p + (\dots)\) şeklinde grupladık?</strong> Amaç <span class="de-term" data-tr="Katsayı karşılaştırması: İki polinom her p için eşitse aynı dereceli terimlerin katsayıları birebir eşit olmalıdır">Koeffizientenvergleich</span> (katsayı karşılaştırması) yapmaktır. Sağ tarafta \(p\)’nin katsayısı \(1\), sabit terim ise \(0\)’dır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Katsayı Karşılaştırması ile α ve β’yı Çözme">
      <p>Her iki tarafın paydası \(p^2 - 1\) aynı olduğu için pay polinomları özdeş olmak zorundadır:</p>
      <ol>
        <li><strong>Sabit terim (\(p^0\)) eşitliği:</strong>
          \[ -\beta(1 + \alpha) = 0 \]
          Eğer \(\beta = 0\) olsaydı \(G(p) \equiv 0\) olurdu ve \(\frac{p}{p^2 - 1}\)’e eşit olamazdı. Dolayısıyla \(\beta \neq 0\)’dır ve diğer çarpan sıfır olmalıdır:
          \[ 1 + \alpha = 0 \quad \Longrightarrow \quad \boxed{\alpha = -1} \]
        </li>
        <li><strong>Birinci derece terim (\(p^1\)) eşitliği:</strong>
          \[ \beta(1 - \alpha) = 1 \]
          Bulduğumuz \(\alpha = -1\) değerini yerine yazalım (iki eksinin artı olmasına dikkat!):
          \[ \beta\big(1 - (-1)\big) = 1 \implies \beta(1 + 1) = 1 \implies 2\beta = 1 \quad \Longrightarrow \quad \boxed{\beta = \frac{1}{2}} \]
        </li>
      </ol>
      <div class="why-note"><strong>Fiziksel yorum:</strong> \(\alpha = -1\) ve \(\beta = \frac{1}{2}\) ile \(g(t) = \frac{1}{2}e^{-t}\varepsilon(t) - \frac{1}{2}e^{t}\varepsilon(-t) = \frac{1}{2}\operatorname{sgn}(t)e^{-|t|}\) çıkar; yani \(g(t)\) tamamen <strong>tek (ungerade)</strong> bir sinyaldir!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Simetri Kontrolü (Plausibilitätsprüfung)</div>
    <p>Tek bir fonksiyonun (\(\alpha = -1\)) toplam alanı \(0\) olmak zorundadır çünkü pozitif yarıdaki alan ile negatif yarıdaki alan birbirini götürür. Gerçekten de \(p = 0\) noktası \(-1 < \operatorname{Re}\{p\} < 1\) içindedir ve \(G(0) = \frac{0}{0 - 1} = 0\) ✓! Ayrıca \(p = \frac{1}{2}\) için kontrol: \(\frac{1/2}{1/2 + 1} - \frac{1/2}{1/2 - 1} = \frac{1/2}{3/2} - \frac{1/2}{-1/2} = \frac{1}{3} + 1 = \frac{4}{3}\)? Hemen dikkat: \(S(-p) = -\frac{\beta}{p-1}\) ve \(\alpha = -1\) olduğundan \(\alpha S(-p) = (-1)\left(-\frac{1/2}{p-1}\right) = +\frac{1/2}{p-1}\)! Şimdi \(p = \frac{1}{2}\) koyalım: \(\frac{1/2}{3/2} + \frac{1/2}{-1/2} = \frac{1}{3} - 1 = -\frac{2}{3}\). Hedef formülde \(G(1/2) = \frac{1/2}{1/4 - 1} = \frac{1/2}{-3/4} = -\frac{2}{3}\) ✓! Tam isabet!</p>
  </div>
</div>

<!-- =========================================================================
     AUFGABE 2.5 (KITAP S. 5 / PDF s. 11 | LÖSUNG S. 29 / PDF s. 35)
     ========================================================================= -->
<div class="aufgabe-card" id="k2-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.5 — Gerçel + Çift Sinyal Simetrisinden 4 Kutuplu S(p) ve KB Sentezi</div>
    <span class="page-ref">Aufgaben: Kitap S. 5 (PDF s. 11) • Lösung: Kitap S. 29 (PDF s. 35)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Bir \(s(t)\) sinyali hakkında şu 4 bilgi verilmiştir:
    <ul>
      <li>Sinyal <strong>gerçel değerli</strong> (<em>reellwertig</em>) ve <strong>çifttir</strong> (<em>gerade</em>: \(s(-t) = s(t)\)).</li>
      <li>\(S(p)\) fonksiyonu <strong>4 kutup noktasına</strong> sahiptir ve tüm sıfır noktaları sonsuzdadır (<em>alle Nullstellen liegen im Unendlichen</em>).</li>
      <li>Kutuplardan biri \(p_{\text{P1}} = \frac{1}{2}e^{j\frac{\pi}{4}}\) noktasındadır.</li>
      <li>\(\displaystyle\int_{-\infty}^{\infty} s(t)\,\mathrm{d}t = 4\).</li>
    </ul>
    \(S(p)\) fonksiyonunu ve ilgili <span class="de-term" data-tr="Yakınsama bölgesi (ROC)">Konvergenzbereich</span>’ı belirleyiniz.
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Verilen Kutbu p_P1 = (1/2)·e^(jπ/4) Kartezyen Biçime Çevirme">
      <p>Önce kutupsal (<span class="de-term" data-tr="Kutupsal gösterim: r·e^(jφ) = r(cos φ + j sin φ)">Polardarstellung</span>) biçimde verilen \(p_{\text{P1}}\) kutbunu Euler formülüyle \(a + jb\) Kartezyen biçimine çevirelim. Açı \(\varphi = \frac{\pi}{4} = 45^\circ\) olduğundan \(\cos\left(\frac{\pi}{4}\right) = \sin\left(\frac{\pi}{4}\right) = \frac{\sqrt{2}}{2} = \frac{1}{\sqrt{2}}\):</p>
      \[ p_{\text{P1}} = \frac{1}{2}e^{j\frac{\pi}{4}} = \frac{1}{2}\left(\cos\frac{\pi}{4} + j\sin\frac{\pi}{4}\right) = \frac{1}{2}\left(\frac{1}{\sqrt{2}} + j\frac{1}{\sqrt{2}}\right) = \frac{1}{2\sqrt{2}} + j\frac{1}{2\sqrt{2}} \]
      <p>Resmi çözüm diyagramındaki \(\frac{1}{\sqrt{8}}\) gösteriminin nereden geldiğini açıkça görelim: \(2 = \sqrt{4}\) olduğu için \(2\sqrt{2} = \sqrt{4}\cdot\sqrt{2} = \sqrt{8}\)’dir! Dolayısıyla:</p>
      \[ p_{\text{P1}} = \frac{1}{\sqrt{8}} + j\frac{1}{\sqrt{8}} \qquad \left(\text{yaklaşık } 0{,}354 + j0{,}354\right) \]
      <div class="why-note"><strong>Neden Kartezyen biçim işimizi çok kolaylaştırır?</strong> Çünkü yakınsama bölgesi sınırları yalnızca <em>gerçel kısım</em> \(\operatorname{Re}\{p_{\text{P}}\} = \pm\frac{1}{\sqrt{8}}\) ile belirlenir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — İki Simetri Kuralıyla Diğer 3 Kutbu Sıfırdan Türetme">
      <p>Elimizde 1 kutup var ve toplam 4 kutup olduğunu biliyoruz. Kalan 3 kutbu iki simetri yasasından kesin olarak çıkarırız:</p>
      <ol>
        <li><strong>Sinyal gerçel değerli (\(s(t) \in \mathbb{R}\)):</strong> Gerçel bir sinyalin eşleniği kendisidir (\(s^*(t) = s(t)\)). Laplace integralinin kompleks eşleniğini alalım:
          \[ S^*(p) = \left(\int_{-\infty}^{\infty} s(t)\,e^{-pt}\,\mathrm{d}t\right)^* = \int_{-\infty}^{\infty} s^*(t)\,e^{-p^* t}\,\mathrm{d}t = \int_{-\infty}^{\infty} s(t)\,e^{-p^* t}\,\mathrm{d}t = S(p^*) \]
          \(p_{\text{P1}}\) bir kutup olduğuna göre \(p_{\text{P1}}\)’in gerçel eksene göre aynası olan kompleks eşleniği de mutlaka kutuptur:
          \[ \boxed{p_{\text{P2}} = p_{\text{P1}}^* = \frac{1}{2}e^{-j\frac{\pi}{4}} = \frac{1}{\sqrt{8}} - j\frac{1}{\sqrt{8}}} \]
        </li>
        <li><strong>Sinyal çift (\(s(-t) = s(t)\)):</strong> Aufgabe 2.4’te ispatladığımız zaman aynalama kuralıyla \(\mathcal{L}\{s(-t)\} = S(-p)\). \(s(-t) = s(t)\) olduğundan \(S(-p) = S(p)\) olmak zorundadır (yani \(S(p)\) de <strong>çift</strong> fonksiyondur!). O hâlde herhangi bir \(p_{\text{P}}\) kutupsa, \(-p_{\text{P}}\) de mutlaka kutuptur:
          \[ \boxed{p_{\text{P3}} = -p_{\text{P1}} = -\frac{1}{2}e^{j\frac{\pi}{4}} = -\frac{1}{\sqrt{8}} - j\frac{1}{\sqrt{8}}} \]
          \[ \boxed{p_{\text{P4}} = p_{\text{P3}}^* = -p_{\text{P2}} = -\frac{1}{2}e^{-j\frac{\pi}{4}} = -\frac{1}{\sqrt{8}} + j\frac{1}{\sqrt{8}}} \]
        </li>
      </ol>
      <div class="why-note"><strong>Geometrik güzellik:</strong> 4 kutup da orijin merkezli \(r = \frac{1}{2}\) yarıçaplı çember üzerinde, \(45^\circ, 135^\circ, 225^\circ, 315^\circ\) açılarında tam bir kare oluşturur!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Payda Polinomunu Satır Satır Çarparak Kurma">
      <p>"Tüm sıfır noktaları sonsuzdadır" cümlesi, sonlu \(p\) değerlerinde payı sıfır yapan hiçbir \((p - p_{\text{N}})\) çarpanı olmadığı, yani <strong>payın sadece sabit bir \(A\) sayısı olduğu</strong> anlamına gelir:</p>
      \[ S(p) = \frac{A}{(p - p_{\text{P1}})(p - p_{\text{P2}})(p - p_{\text{P3}})(p - p_{\text{P4}})} \]
      <p>Eşlenik çiftleri ayrı ayrı çarpalım! Genel özdeşliği sıfırdan açalım:
      \(\big(p - (a + jb)\big)\big(p - (a - jb)\big) = \big((p - a) - jb\big)\big((p - a) + jb\big) = (p - a)^2 - (jb)^2 = (p - a)^2 + b^2 = p^2 - 2ap + (a^2 + b^2)\).</p>
      <ul>
        <li><strong>Sağ eşlenik çift (\(p_{\text{P1}}, p_{\text{P2}}\)):</strong> \(a = +\frac{1}{\sqrt{8}}\), \(b = \frac{1}{\sqrt{8}}\).
          <ul>
            <li>\(2a = \frac{2}{\sqrt{8}} = \frac{2}{2\sqrt{2}} = \frac{1}{\sqrt{2}}\)</li>
            <li>\(a^2 + b^2 = \left(\frac{1}{\sqrt{8}}\right)^2 + \left(\frac{1}{\sqrt{8}}\right)^2 = \frac{1}{8} + \frac{1}{8} = \frac{2}{8} = \frac{1}{4}\) &nbsp;(aynı zamanda \(r^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}\)!)</li>
          </ul>
          \[ (p - p_{\text{P1}})(p - p_{\text{P2}}) = p^2 - \frac{p}{\sqrt{2}} + \frac{1}{4} \]
        </li>
        <li><strong>Sol eşlenik çift (\(p_{\text{P3}}, p_{\text{P4}}\)):</strong> \(a = -\frac{1}{\sqrt{8}}\), \(b = \frac{1}{\sqrt{8}}\) \(\implies -2a = +\frac{1}{\sqrt{2}}\) ve \(a^2 + b^2 = \frac{1}{4}\):
          \[ (p - p_{\text{P3}})(p - p_{\text{P4}}) = p^2 + \frac{p}{\sqrt{2}} + \frac{1}{4} \]
        </li>
      </ul>
      <p><strong>Bonus cebirsel sadeleştirme (iki kare farkı!):</strong> İki parantezi birbiriyle çarparsak tek dereceli tüm terimler yok olur:</p>
      \[ \left(p^2 + \frac{1}{4} - \frac{p}{\sqrt{2}}\right)\left(p^2 + \frac{1}{4} + \frac{p}{\sqrt{2}}\right) = \left(p^2 + \frac{1}{4}\right)^2 - \left(\frac{p}{\sqrt{2}}\right)^2 = p^4 + \frac{1}{2}p^2 + \frac{1}{16} - \frac{1}{2}p^2 = p^4 + \frac{1}{16} \]
      <div class="why-note"><strong>Neden payda sadece \(p^4 + \frac{1}{16}\) (çift üslü!) çıktı?</strong> Çünkü \(S(-p) = S(p)\) olmak zorunda! \(p^4 + \frac{1}{16}\) ifadesinde \(p\) yerine \(-p\) koyduğumuzda \((-p)^4 + \frac{1}{16} = p^4 + \frac{1}{16}\) değişmez! Resmi çözüm her iki ikinci derece çarpanı açık bıraktığı için her iki eşdeğer biçimi de yazacağız.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Konvergenzbereich (KB) Seçimi">
      <p>4 kutbun gerçel kısımları yalnızca iki düşey doğru üzerindedir: \(\sigma = -\frac{1}{\sqrt{8}}\) ve \(\sigma = +\frac{1}{\sqrt{8}}\). Bunlar düzlemi 3 bölgeye ayırır: sol yarı düzlem, orta şerit, sağ yarı düzlem. Hangisi doğru KB’dir?</p>
      <ul>
        <li><strong>Kanıt 1 (Çift sinyal kuralı):</strong> \(s(t) = s(-t)\) çift bir sinyal (ve sıfır olmadığı için hem \(t > 0\) hem \(t < 0\)’da var!) olduğundan <strong>çift yanlıdır</strong> (<em>zweiseitiges Signal</em>) ve KB’si sanal eksene göre simetrik olmalıdır (\(-\mathcal{R} = \mathcal{R}\)).</li>
        <li><strong>Kanıt 2 (Toplam alan sonlu!):</strong> Soruda \(\int_{-\infty}^{\infty} s(t)\,\mathrm{d}t = 4\) (sonlu!) verilmiştir. Laplace tanımında \(p = 0\) koyarsak \(S(0) = \int_{-\infty}^{\infty} s(t)\,e^{0}\,\mathrm{d}t = \int_{-\infty}^{\infty} s(t)\,\mathrm{d}t = 4\) olur; demek ki <strong>\(p = 0\) noktası mutlaka KB’nin içinde</strong> olmalıdır!</li>
      </ul>
      <p>İki kanıt da tek bir bölgeyi gösterir:</p>
      \[ \boxed{-\frac{1}{\sqrt{8}} < \operatorname{Re}\{p\} < \frac{1}{\sqrt{8}}} \]
      <div class="why-note"><strong>Ek çıkarım:</strong> Sanal eksen \(\operatorname{Re}\{p\} = 0\) bu orta şeridin tam ortasından geçtiği için sinyalin Fourier dönüşümü \(S(j2\pi f)\) de mevcuttur!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — S(0) = 4 Koşulundan Baş Katsayı A’yı Bulma ve Nihai Sonuç">
      <p>\(p = 0\) noktası KB içinde olduğu için \(S(p)\) formülünde doğrudan \(p = 0\) koyup \(4\)’e eşitleyebiliriz:</p>
      \[ S(0) = \frac{A}{\left(0^2 - 0 + \frac{1}{4}\right)\left(0^2 + 0 + \frac{1}{4}\right)} = \frac{A}{\frac{1}{4}\cdot\frac{1}{4}} = \frac{A}{\frac{1}{16}} = 16A \;\stackrel{!}{=}\; 4 \]
      <p>Her iki tarafı \(16\)’ya bölelim:</p>
      \[ A = \frac{4}{16} = \boxed{\frac{1}{4}} \]
      <p>Nihai cevap (resmi çözüm S. 29 biçimi + sadeleşmiş biçim):</p>
      \[ \boxed{S(p) = \frac{\frac{1}{4}}{\left(p^2 - \frac{p}{\sqrt{2}} + \frac{1}{4}\right)\left(p^2 + \frac{p}{\sqrt{2}} + \frac{1}{4}\right)} = \frac{\frac{1}{4}}{p^4 + \frac{1}{16}} = \frac{4}{16p^4 + 1}}, \qquad \boxed{-\frac{1}{\sqrt{8}} < \operatorname{Re}\{p\} < \frac{1}{\sqrt{8}}} \]
      <div class="why-note"><strong>Kesir içi kesir kontrolü:</strong> \(\frac{1/4}{p^4 + 1/16}\) kesrinin pay ve paydasını \(16\) ile çarparsak \(\frac{16/4}{16p^4 + 1} = \frac{4}{16p^4 + 1}\) olur; \(p = 0\) koyunca \(\frac{4}{0+1} = 4\) anında doğrulanır!</div>
    </div>
  </div>

  <!-- SVG 4: AUFGABE 2.5 — 4 KUTUP SİMETRİ PN + ORTA ŞERİT KB -->
  <div class="diagram-box">
    <svg viewBox="0 0 780 300" width="760" height="292" xmlns="http://www.w3.org/2000/svg" aria-label="Aufgabe 2.5 Dört Kutuplu Kare Simetri PN ve Konvergenzbereich Diyagramı">
      <defs>
        <marker id="k2-ax-25" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--text)" />
        </marker>
        <marker id="k2-arr-25" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--accent-amber)" />
        </marker>
        <pattern id="k2-h-25" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-opacity="0.32" />
        </pattern>
      </defs>

      <rect x="6" y="6" width="768" height="288" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="390" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 2.5: Gerçel (p*) + Çift (−p) Simetri ile 4 Kutup ve Orta Şerit KB</text>

      <!-- Center (280, 160), scale: 1/sqrt(8) = 78 px -> r = 1/2 = 110.3 px -->
      <!-- Hatched central ROC strip: x = 202..358, y = 48..272 -->
      <rect x="202" y="48" width="156" height="224" fill="url(#k2-h-25)" />
      <line x1="202" y1="48" x2="202" y2="272" stroke="var(--rwth-blue)" stroke-width="1.8" stroke-dasharray="5,4" />
      <line x1="358" y1="48" x2="358" y2="272" stroke="var(--rwth-blue)" stroke-width="1.8" stroke-dasharray="5,4" />

      <!-- Dashed circle of radius r = 1/2 -->
      <circle cx="280" cy="160" r="110" fill="none" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4,4" />

      <!-- Axes -->
      <line x1="90" y1="160" x2="465" y2="160" stroke="var(--text)" stroke-width="1.7" marker-end="url(#k2-ax-25)" />
      <line x1="280" y1="274" x2="280" y2="44" stroke="var(--text)" stroke-width="1.7" marker-end="url(#k2-ax-25)" />
      <text x="454" y="179" font-size="11.5" font-weight="700" fill="var(--text)">Re{p}</text>
      <text x="288" y="55" font-size="11.5" font-weight="700" fill="var(--text)">Im{p}</text>

      <!-- Radius line & angle pi/4 -->
      <line x1="280" y1="160" x2="358" y2="82" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <path d="M 312 160 A 32 32 0 0 0 303 137" fill="none" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="322" y="149" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">π/4</text>
      <text x="331" y="122" font-size="10" font-weight="700" fill="var(--accent-cyan)">r = ½</text>

      <!-- Coordinate tick labels -->
      <text x="202" y="177" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−1/√8</text>
      <text x="358" y="177" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">+1/√8</text>
      <line x1="275" y1="82" x2="285" y2="82" stroke="var(--text)" stroke-width="1.4" />
      <text x="266" y="86" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">+1/√8</text>
      <line x1="275" y1="238" x2="285" y2="238" stroke="var(--text)" stroke-width="1.4" />
      <text x="266" y="242" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">−1/√8</text>

      <!-- 4 Symmetric Poles -->
      <!-- p_P1 = (+, +) at (358, 82) -->
      <path d="M352,76 L364,88 M364,76 L352,88" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <text x="372" y="80" font-size="10.8" font-weight="800" fill="var(--rwth-blue)">p_P1 (verilen)</text>
      <!-- p_P2 = (+, -) at (358, 238) -->
      <path d="M352,232 L364,244 M364,232 L352,244" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <text x="372" y="242" font-size="10.8" font-weight="800" fill="var(--rwth-blue)">p_P2 = p_P1*</text>
      <!-- p_P3 = (-, -) at (202, 238) -->
      <path d="M196,232 L208,244 M208,232 L196,244" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <text x="190" y="242" text-anchor="end" font-size="10.8" font-weight="800" fill="var(--rwth-blue)">p_P3 = −p_P1</text>
      <!-- p_P4 = (-, +) at (202, 82) -->
      <path d="M196,76 L208,88 M208,76 L196,88" stroke="var(--rwth-blue)" stroke-width="2.8" />
      <text x="190" y="80" text-anchor="end" font-size="10.8" font-weight="800" fill="var(--rwth-blue)">p_P4 = −p_P2</text>

      <!-- Origin highlight p=0 in ROC -->
      <circle cx="280" cy="160" r="4" fill="var(--accent-green)" />

      <!-- Symmetry Legend Box on Right -->
      <rect x="498" y="54" width="256" height="212" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <text x="626" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">4 Bilginin Kutup &amp; KB’ye Etkisi</text>
      <text x="512" y="102" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">1. Gerçel sinyal (reell):</text>
      <text x="512" y="118" font-size="10.2" fill="var(--text)">p_P1 → eşleniği p_P2 = p_P1*</text>
      <text x="512" y="142" font-size="10.5" font-weight="700" fill="var(--accent-amber)">2. Çift sinyal (gerade):</text>
      <text x="512" y="158" font-size="10.2" fill="var(--text)">p_P3 = −p_P1 ve p_P4 = −p_P2</text>
      <text x="512" y="182" font-size="10.5" font-weight="700" fill="var(--accent-green)">3. Sonlu alan (∫ s dt = 4):</text>
      <text x="512" y="198" font-size="10.2" fill="var(--text)">p = 0 ∈ KB ⇒ −1/√8 &lt; Re{p} &lt; +1/√8</text>
      <text x="512" y="214" font-size="10.2" fill="var(--text)">S(0) = 16·A = 4 ⇒ A = 1/4</text>
      <text x="512" y="242" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">S(p) = (1/4) / (p⁴ + 1/16)</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.5: Gerçellik (yatay eksende ayna) ve çiftlik (orijinde ayna) 1 kutbu 4 simetrik kutba çıkarır; \(p = 0\)’ın KB içinde olması orta şeridi ve \(A = \frac{1}{4}\) katsayısını tek olarak sabitler.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Kök Kontrolü (Plausibilitätsprüfung)</div>
    <p>Bulduğumuz \(p^4 + \frac{1}{16} = 0\) denkleminde verilen kutup \(p_{\text{P1}} = \frac{1}{2}e^{j\frac{\pi}{4}}\)’ü doğrudan yerine koyalım:
    \(p_{\text{P1}}^4 = \left(\frac{1}{2}\right)^4 e^{j4\cdot\frac{\pi}{4}} = \frac{1}{16}e^{j\pi} = -\frac{1}{16}\). Dolayısıyla \(p_{\text{P1}}^4 + \frac{1}{16} = -\frac{1}{16} + \frac{1}{16} = 0\) ✓! Paydada \(p\) yerine \(-p\) yazılınca ifade değişmiyor (\(S(-p)=S(p)\), çift!) ve tüm katsayılar gerçel (\(s(t)\in\mathbb{R}\)!) ✓.</p>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU KT-7 -->
<div class="practice-card" id="pk2-7">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu KT-7 (Soru Tipi KT-7 — Çift Yanlı Simetri &amp; PN Sentezi)</div>
    <span class="badge purple">1’e 1 Sınav Pratiği • Model: KGÜ 2.4 &amp; 2.5</span>
  </div>
  <p><strong>Bölüm A:</strong> \(\alpha, \beta \in \mathbb{R}\) için \(g(t) = s(t) + \alpha s(-t)\) ve \(s(t) = \beta e^{-2t}\varepsilon(t)\) veriliyor. \(G(p) = \frac{4}{p^2 - 4}\), \(-2 < \operatorname{Re}\{p\} < 2\) ise \(\alpha\) ve \(\beta\) değerlerini bulunuz.</p>
  <p><strong>Bölüm B:</strong> Gerçel değerli ve çift (\(s(-t) = s(t)\)) bir \(s(t)\) sinyali için \(S(p)\)’nin 4 kutbu vardır, tüm sıfırları sonsuzdadır, kutuplardan biri \(p_{\text{P1}} = \sqrt{2}\,e^{j\frac{\pi}{4}}\) noktasındadır ve \(\int_{-\infty}^{\infty} s(t)\,\mathrm{d}t = 2\)’dir. \(S(p)\)’yi ve KB’sini bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> Bölüm A’da \(S(p) = \frac{\beta}{p+2}\) ve \(S(-p) = -\frac{\beta}{p-2}\) yazıp ortak payda \(p^2 - 4\)’te birleştir. Bölüm B’de önce \(p_{\text{P1}} = \sqrt{2}\left(\frac{1}{\sqrt{2}} + j\frac{1}{\sqrt{2}}\right)\) çarpımını sadeleştir!</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> Bölüm A’da paydaki \(p\) terimi \(0\) olmalı, sabit terim \(+4\) olmalı (dikkat: \(\beta\) negatif çıkabilir!). Bölüm B’de 4 kutup \(\pm 1 \pm j1\) olur; eşlenik çiftleri çarp: \((p-1)^2+1\) ve \((p+1)^2+1\).</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: Bölüm A’da \(\alpha = +1\) (çift sinyal!). Bölüm B’de payda \(p^4 + 4\) çıkar; \(S(0) = \frac{A}{4} = 2\) denkleminden \(A\)’yı bul!</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <ol>
        <li>\(S(p) = \frac{\beta}{p+2}\) (\(\operatorname{Re}\{p\} > -2\)) ve \(S(-p) = \frac{\beta}{-p+2} = -\frac{\beta}{p-2}\) (\(\operatorname{Re}\{p\} < 2\)).</li>
        <li>\(G(p) = \beta\left(\frac{1}{p+2} - \frac{\alpha}{p-2}\right) = \beta\frac{(p-2) - \alpha(p+2)}{p^2 - 4} = \frac{\beta(1-\alpha)p - 2\beta(1+\alpha)}{p^2 - 4} \stackrel{!}{=} \frac{0\cdot p + 4}{p^2 - 4}\).</li>
        <li>\(p^1\) katsayısı: \(\beta(1-\alpha) = 0\). \(\beta \neq 0\) olduğundan \(\boxed{\alpha = +1}\).</li>
        <li>Sabit terim: \(-2\beta(1 + 1) = -4\beta = 4 \implies \boxed{\beta = -1}\).</li>
        <li><em>Kontrol:</em> \(g(t) = -e^{-2|t|}\), alan \(\int_{-\infty}^{\infty}(-e^{-2|t|})\,\mathrm{d}t = -2\cdot\frac{1}{2} = -1 = G(0) = \frac{4}{-4}\) ✓!</li>
      </ol>
      <p><strong>Bölüm B Çözümü:</strong></p>
      <ol>
        <li>\(p_{\text{P1}} = \sqrt{2}\left(\frac{1}{\sqrt{2}} + j\frac{1}{\sqrt{2}}\right) = 1 + j1\).</li>
        <li>Gerçel (\(*\)) ve çift (\(-\)) simetri ile 4 kutup: \(p_{\text{P1}} = 1+j\), \(p_{\text{P2}} = 1-j\), \(p_{\text{P3}} = -1-j\), \(p_{\text{P4}} = -1+j\).</li>
        <li>Sağ çift: \((p-1)^2 + 1 = p^2 - 2p + 2\). Sol çift: \((p+1)^2 + 1 = p^2 + 2p + 2\). Çarpım: \((p^2+2)^2 - (2p)^2 = p^4 + 4\).</li>
        <li>\(p = 0 \in \text{KB}\) olduğundan \(\boxed{-1 < \operatorname{Re}\{p\} < 1}\) ve \(S(0) = \frac{A}{0+4} = 2 \implies A = 8\).</li>
        <li>Sonuç: \(\boxed{S(p) = \frac{8}{(p^2 - 2p + 2)(p^2 + 2p + 2)} = \frac{8}{p^4 + 4}}\), \(\boxed{-1 < \operatorname{Re}\{p\} < 1}\).</li>
      </ol>
    </div>
  </details>
</div>

<!-- =========================================================================
     AUFGABE 2.6 (KITAP S. 6 / PDF s. 12 | LÖSUNG S. 29 / PDF s. 35)
     ========================================================================= -->
<div class="aufgabe-card" id="k2-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.6 — Paralel İntegratör Geri Besleme Blok Diyagramından H(p) ve DGL Çıkarma</div>
    <span class="page-ref">Aufgaben: Kitap S. 6 (PDF s. 12) • Lösung: Kitap S. 29 (PDF s. 35) • KT-6 #2</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Aşağıda bir LTI sisteminin blok diyagram gösterimi verilmiştir (üst dalda ileri blok \(2/p\) ve geri besleme \(-4\); alt dalda ileri blok \(1/p\) ve geri besleme \(-2\); tüm toplayıcı düğümler <code>+</code> işaretlidir). Sistemin giriş–çıkış davranışını tanımlayan bir <span class="de-term" data-tr="Diferansiyel denklem">Differentialgleichung (DGL)</span> belirtiniz.
  </div>

  <!-- SVG 5: AUFGABE 2.6 — İNTEGRATÖR GERİ BESLEME BLOK DİYAGRAMI -->
  <div class="diagram-box">
    <svg viewBox="0 0 840 270" width="820" height="264" xmlns="http://www.w3.org/2000/svg" aria-label="Aufgabe 2.6 Paralel İntegratör Geri Beslemeli LTI Sistem Blok Diyagramı">
      <defs>
        <marker id="k2-arr-26" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--rwth-blue)" />
        </marker>
      </defs>

      <rect x="6" y="6" width="828" height="258" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="420" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 2.6: Paralel İki İntegratör Döngüsü (Sol) &amp; Genel Negatif Geri Besleme Kuralı (Sağ)</text>

      <!-- LEFT PANEL: Exact Aufgabe 2.6 Block Diagram -->
      <rect x="18" y="40" width="526" height="212" rx="10" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.5" />

      <!-- Input S(p) -->
      <text x="34" y="88" font-size="12" font-weight="800" fill="var(--text)">S(p)</text>
      <circle cx="70" cy="84" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <line x1="74" y1="84" x2="148" y2="84" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k2-arr-26)" />
      <!-- Split dot to bottom loop -->
      <circle cx="106" cy="84" r="3.2" fill="var(--rwth-blue)" />
      <polyline points="106,84 106,184 148,184" fill="none" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k2-arr-26)" />

      <!-- TOP LOOP: (+) -> [2/p] -> tap Y1 -> (-4) feedback -->
      <circle cx="164" cy="84" r="14" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.9" />
      <text x="164" y="89" text-anchor="middle" font-size="15" font-weight="800" fill="var(--rwth-blue)">+</text>
      <line x1="178" y1="84" x2="218" y2="84" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k2-arr-26)" />

      <rect x="220" y="66" width="66" height="36" rx="7" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.9" />
      <text x="253" y="89" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">2 / p</text>

      <line x1="286" y1="84" x2="394" y2="84" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k2-arr-26)" />
      <text x="352" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">Y₁(p)</text>

      <!-- Top feedback (-4) -->
      <circle cx="322" cy="84" r="3" fill="var(--rwth-blue)" />
      <polyline points="322,84 322,129 275,129" fill="none" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-26)" />
      <circle cx="253" cy="129" r="18" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="1.8" />
      <text x="253" y="134" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-red)">−4</text>
      <polyline points="235,129 164,129 164,100" fill="none" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-26)" />

      <!-- BOTTOM LOOP: (+) -> [1/p] -> tap Y2 -> (-2) feedback -->
      <circle cx="164" cy="184" r="14" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.9" />
      <text x="164" y="189" text-anchor="middle" font-size="15" font-weight="800" fill="var(--rwth-blue)">+</text>
      <line x1="178" y1="184" x2="218" y2="184" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k2-arr-26)" />

      <rect x="220" y="166" width="66" height="36" rx="7" fill="var(--accent-cyan-bg)" stroke="var(--accent-cyan)" stroke-width="1.9" />
      <text x="253" y="189" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">1 / p</text>

      <!-- Bottom output up to output adder -->
      <polyline points="286,184 410,184 410,101" fill="none" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k2-arr-26)" />
      <text x="366" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Y₂(p)</text>

      <!-- Bottom feedback (-2) -->
      <circle cx="322" cy="184" r="3" fill="var(--rwth-blue)" />
      <polyline points="322,184 322,228 275,228" fill="none" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-26)" />
      <circle cx="253" cy="228" r="18" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="1.8" />
      <text x="253" y="233" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-red)">−2</text>
      <polyline points="235,228 164,228 164,200" fill="none" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-26)" />

      <!-- Output summing node (+) and G(p) -->
      <circle cx="410" cy="84" r="14" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.9" />
      <text x="410" y="89" text-anchor="middle" font-size="15" font-weight="800" fill="var(--rwth-blue)">+</text>
      <line x1="424" y1="84" x2="480" y2="84" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k2-arr-26)" />
      <circle cx="486" cy="84" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="509" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">G(p)</text>

      <!-- RIGHT PANEL: Standard Negative Feedback Template (PDF S. 29) -->
      <rect x="558" y="40" width="264" height="212" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <text x="690" y="61" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">Standart Negatif Geri Besleme</text>

      <text x="572" y="109" font-size="10.5" font-weight="700" fill="var(--text)">F(p)</text>
      <line x1="596" y1="105" x2="616" y2="105" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-26)" />
      <circle cx="630" cy="105" r="12" fill="var(--surface-alt)" stroke="var(--rwth-blue)" stroke-width="1.7" />
      <text x="630" y="110" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Σ</text>
      <text x="613" y="98" font-size="10.5" font-weight="800" fill="var(--accent-green)">+</text>
      <text x="637" y="126" font-size="12.5" font-weight="800" fill="var(--accent-red)">−</text>
      <line x1="642" y1="105" x2="668" y2="105" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-26)" />
      <rect x="670" y="90" width="60" height="30" rx="6" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.7" />
      <text x="700" y="109" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">H₁(p)</text>
      <line x1="730" y1="105" x2="778" y2="105" stroke="var(--rwth-blue)" stroke-width="1.7" marker-end="url(#k2-arr-26)" />
      <text x="797" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">G(p)</text>

      <circle cx="754" cy="105" r="2.8" fill="var(--rwth-blue)" />
      <polyline points="754,105 754,154 732,154" fill="none" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#k2-arr-26)" />
      <rect x="670" y="139" width="60" height="30" rx="6" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="700" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">H₂(p)</text>
      <polyline points="670,154 630,154 630,119" fill="none" stroke="var(--rwth-blue)" stroke-width="1.6" marker-end="url(#k2-arr-26)" />

      <!-- Formula box inside right panel -->
      <rect x="574" y="184" width="232" height="54" rx="8" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.3" />
      <text x="690" y="205" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">H_döngü = H₁ / (1 + H₁·H₂)</text>
      <text x="690" y="226" text-anchor="middle" font-size="9.8" fill="var(--text)">Düğüm (+) + blok (−k) ≡ negatif geri besleme!</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.6: Üst dalda \(\frac{2}{p}\) bloğuna \(-4\), alt dalda \(\frac{1}{p}\) bloğuna \(-2\) geri beslemesi uygulanıyor ve iki dal çıkışta toplanıyor (\(G(p) = Y_1(p) + Y_2(p)\)).</div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Sıfır Ön Bilgi: Geri Besleme Formülünü İşaret Hatası Yapmadan Türetme">
      <p>Geri besleme (<span class="de-term" data-tr="Geri besleme: Çıkış sinyalinin bir kısmının girişe geri döndürülmesi">Rückkopplung</span>) formülünü ezberlemek yerine 2 satırda doğrudan düğüm denkleminden çıkaralım. Sağ paneldeki standart negatif geri beslemede toplayıcının çıkışı \(F(p) - H_2(p)G(p)\)’dir; bu sinyal \(H_1(p)\)’den geçip \(G(p)\)’yi üretir:</p>
      \[ G(p) = H_1(p)\cdot\big[F(p) - H_2(p)G(p)\big] = H_1(p)F(p) - H_1(p)H_2(p)G(p) \]
      <p>Tüm \(G(p)\) terimlerini sol tarafa alıp \(G(p)\) parantezine alalım:</p>
      \[ G(p)\cdot\big[1 + H_1(p)H_2(p)\big] = H_1(p)F(p) \quad \Longrightarrow \quad \boxed{H_{\text{döngü}}(p) = \frac{G(p)}{F(p)} = \frac{H_1(p)}{1 + H_1(p)\cdot H_2(p)}} \]
      <div class="why-note"><strong>Büyük İşaret Tuzağı!</strong> Aufgabe 2.6’nın diyagramında toplayıcı düğümde <code>+</code> işareti, geri besleme bloğunun içinde ise <code>-4</code> (ve <code>-2</code>) yazıyor! Yani toplayıcının çıkışı \(S(p) + (-4)Y_1(p) = S(p) - 4Y_1(p)\)’dir. Bu <strong>negatif geri besleme</strong> demektir! Bu yüzden formülde \(H_2 = +4\) (payda \(1 + 4\cdot\frac{2}{p}\)) olur; yanlışlıkla \(1 - 4\cdot\frac{2}{p}\) yazarsan sistem kararsız çıkar ve DGL tamamen bozulur!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — Üst Dal Y₁(p)/S(p) ve Alt Dal Y₂(p)/S(p) Transfer Fonksiyonları">
      <p><strong>Üst dal (\(H_1 = \frac{2}{p}\), negatif geri besleme kazancı \(4\)):</strong></p>
      \[ H_{\text{üst}}(p) = \frac{Y_1(p)}{S(p)} = \frac{\frac{2}{p}}{1 + 4\cdot\frac{2}{p}} = \frac{\frac{2}{p}}{1 + \frac{8}{p}} \]
      <p>Bileşik kesirden kurtulmak için payı ve paydayı \(p\) ile çarpalım:</p>
      \[ H_{\text{üst}}(p) = \frac{p\cdot\frac{2}{p}}{p\cdot\left(1 + \frac{8}{p}\right)} = \boxed{\frac{2}{p + 8}} \]
      <p><strong>Alt dal (\(H_1 = \frac{1}{p}\), negatif geri besleme kazancı \(2\)):</strong></p>
      \[ H_{\text{alt}}(p) = \frac{Y_2(p)}{S(p)} = \frac{\frac{1}{p}}{1 + 2\cdot\frac{1}{p}} = \frac{p\cdot\frac{1}{p}}{p\cdot\left(1 + \frac{2}{p}\right)} = \boxed{\frac{1}{p + 2}} \]
      <div class="why-note"><strong>Doğrudan düğüm sağlaması (üst dal):</strong> \(Y_1 = \frac{2}{p}(S - 4Y_1) \implies pY_1 = 2S - 8Y_1 \implies (p+8)Y_1 = 2S \implies \frac{Y_1}{S} = \frac{2}{p+8}\) ✓! Formüle bile ihtiyaç duymadan 1 saniyede doğrulanıyor!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Paralel Dalları Toplayıp Tek Rasyonel Kesir H(p)’yi Elde Etme">
      <p>Çıkıştaki <code>+</code> düğümünde iki paralel dal toplanır (\(G(p) = Y_1(p) + Y_2(p)\)), dolayısıyla toplam transfer fonksiyonu iki dalın toplamıdır:</p>
      \[ H(p) = \frac{G(p)}{S(p)} = H_{\text{üst}}(p) + H_{\text{alt}}(p) = \frac{2}{p + 8} + \frac{1}{p + 2} \]
      <p>Ortak payda \((p + 8)(p + 2)\) üzerinde birleştirelim ve hem payı hem paydayı tek tek açalım:</p>
      \[ \begin{aligned}
        H(p) &= \frac{2(p + 2) + 1(p + 8)}{(p + 8)(p + 2)} \\
        &= \frac{2p + 4 + p + 8}{p^2 + 2p + 8p + 16} \\
        &= \boxed{\frac{3p + 12}{p^2 + 10p + 16}}
      \end{aligned} \]
      <div class="why-note"><strong>Neden açık polinom biçimine getirdik?</strong> Çünkü bir sonraki adımda her \(p^n\) kuvvetini zaman alanındaki \(n\). türeve (\(\frac{\mathrm{d}^n}{\mathrm{d}t^n}\)) dönüştürebilmek için parantezlerin tamamen açılmış olması gerekir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — İçler–Dışlar Çarpımı (G(p) ve S(p)’yi Ayırma)">
      <p>\(\frac{G(p)}{S(p)} = \frac{3p + 12}{p^2 + 10p + 16}\) eşitliğinde içler–dışlar çarpımı yapalım:</p>
      \[ G(p)\cdot\big[p^2 + 10p + 16\big] = S(p)\cdot\big[3p + 12\big] \]
      <p>Parantezleri dağıtalım:</p>
      \[ p^2 G(p) + 10p G(p) + 16 G(p) = 3p S(p) + 12 S(p) \]
      <div class="why-note"><strong>Neden \(G(p)\) sol tarafta, \(S(p)\) sağ tarafta toplanır?</strong> DGL’lerde standart mühendislik yazımı çıkış \(g(t)\) ve türevlerini sol tarafa, giriş (uyarım) \(s(t)\) ve türevlerini sağ tarafa koymaktır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Laplace Türev Teoremi ile Zaman Alanı DGL’sine Geçiş">
      <p>İki yanlı Laplace dönüşümünde (veya sıfır başlangıç koşullu LTI sistemde) türev kuralı (<span class="de-term" data-tr="Türev teoremi: Zaman alanında türev almak Laplace alanında p ile çarpmaya eşittir">Differentiationssatz</span>):
      \(\frac{\mathrm{d}x(t)}{\mathrm{d}t} \stackrel{\mathcal{L}}{\longleftrightarrow} p X(p)\) ve \(\frac{\mathrm{d}^2 x(t)}{\mathrm{d}t^2} \stackrel{\mathcal{L}}{\longleftrightarrow} p^2 X(p)\). Her terimi birebir zaman alanına çevirelim:</p>
      \[ \boxed{\frac{\mathrm{d}^2 g(t)}{\mathrm{d}t^2} + 10\frac{\mathrm{d}g(t)}{\mathrm{d}t} + 16 g(t) = 3\frac{\mathrm{d}s(t)}{\mathrm{d}t} + 12 s(t)} \]
      <div class="why-note"><strong>Sistem kaçıncı derecedendir?</strong> Devrede 2 adet bağımsız integratör (\(\frac{2}{p}\) ve \(\frac{1}{p}\)) olduğu için sistem 2. dereceden bir DGL’ye sahiptir (en yüksek türev \(\frac{\mathrm{d}^2 g}{\mathrm{d}t^2}\)). İntegratör sayısı = DGL derecesi!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; Sabit Giriş (DC) Kontrolü (Plausibilitätsprüfung)</div>
    <p>Sisteme sabit (DC) giriş \(s(t) = 1\) verelim; kararlı durumda (<em>stationärer Zustand</em>) tüm türevler \(0\) olur. Bulduğumuz DGL’den \(0 + 0 + 16 g_{\infty} = 0 + 12\cdot 1 \implies g_{\infty} = \frac{12}{16} = \frac{3}{4}\). Blok diyagramından kontrol: DC’de (\(p = 0\)) integratör girişleri sıfırlanır, yani \(S - 4Y_1 = 0 \implies Y_1 = \frac{1}{4}\) ve \(S - 2Y_2 = 0 \implies Y_2 = \frac{1}{2}\); toplam \(g_{\infty} = Y_1 + Y_2 = \frac{1}{4} + \frac{1}{2} = \frac{3}{4}\) ✓! Birebir örtüşüyor!</p>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU KT-6 -->
<div class="practice-card" id="pk2-6">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu KT-6 (Soru Tipi KT-6 — PBZ + Paralel RC &amp; Blok → DGL)</div>
    <span class="badge purple">1’e 1 Sınav Pratiği • Model: KGÜ 2.3 &amp; 2.6</span>
  </div>
  <p><strong>Bölüm A:</strong> \(H(p) = \frac{4(p + 1)}{p^2 + 8p + 12}\), \(\operatorname{Re}\{p\} > -2\) transfer fonksiyonuna sahip LTI sistemin dürtü yanıtı \(h(t)\)’yi bulunuz ve sistemin RC alçak geçiren filtreler + kazanç elemanlarıyla paralel gerçekleştirilip gerçekleştirilemeyeceğini gerekçesiyle açıklayınız.</p>
  <p><strong>Bölüm B:</strong> İki paralel negatif geri beslemeli integratör kolundan oluşan bir LTI sisteminde üst kolun ileri bloğu \(\frac{3}{p}\) ve geri besleme bloğu \(-2\), alt kolun ileri bloğu \(\frac{1}{p}\) ve geri besleme bloğu \(-3\)’tür (tüm toplayıcı düğümler <code>+</code> işaretlidir). Toplam \(H(p) = \frac{G(p)}{S(p)}\) fonksiyonunu ve giriş–çıkış DGL’sini türetiniz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> Bölüm A’da \(p^2 + 8p + 12 = (p+2)(p+6)\) çarpanlarına ayırıp kapatma yöntemiyle \(H(p) = \frac{A}{p+6} + \frac{B}{p+2}\) yaz. Bölüm B’de her kol için \(H_{\text{döngü}} = \frac{H_1}{1 + H_1 H_2}\) formülünü kullan (düğüm <code>+</code> ve blok <code>-k</code> ⇒ negatif geri besleme!).</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> Bölüm B’de üst kol \(\frac{3/p}{1 + 2\cdot(3/p)} = \frac{3}{p+6}\), alt kol \(\frac{1/p}{1 + 3\cdot(1/p)} = \frac{1}{p+3}\) çıkar. İkisini ortak payda \((p+6)(p+3)\) üzerinde topla!</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: Bölüm A’da DC kazanç \(H(0) = \frac{4}{12} = \frac{1}{3}\) ve \(h(0^+) = 4\) çıkmalı (\(A = 5\), \(B = -1\)). Bölüm B’de DC kazanç \(H(0) = \frac{15}{18} = \frac{5}{6}\) çıkmalıdır!</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <ol>
        <li>Payda: \(p^2 + 8p + 12 = (p + 6)(p + 2) \implies p_{\text{P1}} = -6,\; p_{\text{P2}} = -2\). Sıfır: \(p_{\text{N}} = -1\) (iptal yok).</li>
        <li>PBZ: \(A = \left.\frac{4(p+1)}{p+2}\right|_{p=-6} = \frac{4(-5)}{-4} = +5\); \(B = \left.\frac{4(p+1)}{p+6}\right|_{p=-2} = \frac{4(-1)}{4} = -1\).</li>
        <li>\(H(p) = \frac{5}{p+6} - \frac{1}{p+2}\). Sağlama: \(\frac{5(p+2) - (p+6)}{(p+6)(p+2)} = \frac{4p+4}{p^2+8p+12} = \frac{4(p+1)}{p^2+8p+12}\) ✓.</li>
        <li>KB \(\operatorname{Re}\{p\} > -2\) her iki kutbun da sağında olduğundan ikisi de kausaldır:
          \[ \boxed{h(t) = 5e^{-6t}\varepsilon(t) - e^{-2t}\varepsilon(t)} \]</li>
        <li><strong>RC Gerçekleme:</strong> Her iki kutup negatif gerçel (\(b_1 = 6 > 0\), \(b_2 = 2 > 0\)) olduğu için <strong>EVET</strong>, iki kausal RC-Tiefpass (\(H_1(p)=\frac{1}{p+6}\) kazanç \(5\), \(H_2(p)=\frac{1}{p+2}\) kazanç \(-1\)) paralel bağlanarak gerçekleştirilebilir!</li>
      </ol>
      <p><strong>Bölüm B Çözümü:</strong></p>
      <ol>
        <li>Üst kol: \(H_{\text{üst}}(p) = \frac{3/p}{1 + 2\cdot(3/p)} = \frac{3}{p + 6}\). Alt kol: \(H_{\text{alt}}(p) = \frac{1/p}{1 + 3\cdot(1/p)} = \frac{1}{p + 3}\).</li>
        <li>Paralel toplam: \(H(p) = \frac{3}{p+6} + \frac{1}{p+3} = \frac{3(p+3) + (p+6)}{(p+6)(p+3)} = \boxed{\frac{4p + 15}{p^2 + 9p + 18}}\).</li>
        <li>İçler–dışlar çarpımı: \(G(p)(p^2 + 9p + 18) = S(p)(4p + 15)\).</li>
        <li>DGL: \(\boxed{\frac{\mathrm{d}^2 g(t)}{\mathrm{d}t^2} + 9\frac{\mathrm{d}g(t)}{\mathrm{d}t} + 18 g(t) = 4\frac{\mathrm{d}s(t)}{\mathrm{d}t} + 15 s(t)}\).</li>
      </ol>
    </div>
  </details>
</div>

<!-- =========================================================================
     SORU TİPİ KT-8: 10 KLASİK LAPLACE DÖNÜŞÜMÜ & DGL → 3 AYRI h(t) (2.7 & 2.8)
     ========================================================================= -->
<div class="rezept-box">
  <div class="rezept-title">🧪 Soru Tipi KT-8 — Çözüm Tarifi (Rezept): Klasik Tek/Çift Yanlı Laplace Dönüşümleri &amp; DGL’den 3 Ayrı h(t) (Aufgabe 2.7 &amp; 2.8)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Karışık zaman sinyalleri (\(\varepsilon(-t)\), \(|t|\), \(\operatorname{rect}\), üçgen, \(\delta(at)+\varepsilon(at)\)) verilip \(S(p)\), KB ve PN diyagramı soruluyorsa (<strong>Aufgabe 2.7</strong>) veya tek bir DGL verilip <em>(i) stabil, (ii) kausal, (iii) weder stabil noch kausal</em> durumları için 3 ayrı \(h(t)\) isteniyorsa (<strong>Aufgabe 2.8</strong>) bu <strong>KT-8</strong>’dir.</p>
  <ol>
    <li><strong>Mutlak değer \(|t|\) parçalama kuralı:</strong> Mutlak değeri asla doğrudan dönüştürme! Daima \(t < 0\) (\(\varepsilon(-t)\), \(|t| = -t\)) ve \(t \ge 0\) (\(\varepsilon(t)\), \(|t| = +t\)) olarak iki parçaya böl, her parçayı ayrı dönüştür ve KB’lerinin <strong>kesişimini</strong> al!</li>
    <li><strong>Zamanla sınırlı (<span class="de-term" data-tr="Zamanla sınırlı sinyal: Yalnızca sonlu bir [a, b] aralığında sıfırdan farklı olan sinyal">zeitbegrenzt</span>) sinyallerin altın kuralı:</strong> Sinyal sadece sonlu bir aralıkta (\(\operatorname{rect}\), üçgen vb.) sıfırdan farklıysa, KB daima <strong>tüm \(p\)-düzlemidir (\(\mathbb{C}\))</strong>; paydada çıkan \(p = 0\) kutbu mutlaka paydaki sıfırla iptal olur!</li>
    <li><strong>Dirac &amp; Basamak ölçekleme tuzağı (\(a > 0\)):</strong> \(\delta(at) = \frac{1}{|a|}\delta(t)\) (alan korunur!), AMA \(\varepsilon(at) = \varepsilon(t)\) (katsayı gelmez!).</li>
    <li><strong>Aynı \(H(p)\)’den 3 ayrı \(h(t)\) çıkarma (Aufgabe 2.8):</strong>
      <ul>
        <li>Önce PBZ yap: \(H(p) = \sum \frac{c_k}{p - p_k}\).</li>
        <li><strong>Stabil (BIBO):</strong> Sanal eksen \(\operatorname{Re}\{p\} = 0\)’ı içeren şeridi seç!</li>
        <li><strong>Kausal:</strong> En sağdaki kutbun sağını seç (\(\operatorname{Re}\{p\} > \sigma_{\max}\))!</li>
        <li><strong>Ne stabil ne kausal:</strong> Kalan (en soldaki veya sanal ekseni içermeyen diğer) şeridi seç!</li>
        <li><strong>Her terimin yön ve işaret kuralı:</strong> Kutup KB’nin <em>solundaysa</em> \(\to +c_k e^{p_k t}\varepsilon(t)\); kutup KB’nin <em>sağındaysa</em> \(\to -c_k e^{p_k t}\varepsilon(-t)\) (<strong>işaret döner!</strong>).</li>
      </ul>
    </li>
  </ol>
</div>

<!-- =========================================================================
     AUFGABE 2.7 (a–j — TÜM 10 ŞIK!) (KITAP S. 6 / PDF s. 12 | LÖSUNG S. 30–31 / PDF s. 36–37)
     ========================================================================= -->
<div class="aufgabe-card" id="k2-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.7 (a–j) — 10 Klasik Zaman Sinyalinin Laplace Dönüşümü, KB ve PN Analizi</div>
    <span class="page-ref">Aufgaben: Kitap S. 6 (PDF s. 12) • Lösung: Kitap S. 30–31 (PDF s. 36–37)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Aşağıdaki 10 zaman fonksiyonunun Laplace dönüşümlerini \(S(p)\), yakınsama bölgelerini (KB) ve kutup–sıfır (<span class="de-term" data-tr="Kutup-sıfır diyagramı">Pol-/Nullstellen-Diagramme</span>) konumlarını (ve baş katsayı \(S_0\)’ı) belirleyiniz:
    <div class="grid-2" style="margin-top:8px;gap:6px">
      <div><strong>a)</strong> \(s(t) = e^{-2t}\varepsilon(t) + e^{-3t}\varepsilon(t)\)</div>
      <div><strong>f)</strong> \(s(t) = |t|\,e^{2t}\varepsilon(-t)\)</div>
      <div><strong>b)</strong> \(s(t) = e^{-4t}\varepsilon(t) + e^{-5t}\sin(5t)\varepsilon(t)\)</div>
      <div><strong>g)</strong> \(s(t) = \operatorname{rect}\left(t - \frac{1}{2}\right)\)</div>
      <div><strong>c)</strong> \(s(t) = e^{2t}\varepsilon(-t) + e^{3t}\varepsilon(-t)\)</div>
      <div><strong>h)</strong> \(s(t) = \begin{cases} t & 0 \le t \le 1 \\ 2 - t & 1 < t \le 2 \\ 0 & \text{sonst} \end{cases}\)</div>
      <div><strong>d)</strong> \(s(t) = t\,e^{-2|t|}\)</div>
      <div><strong>i)</strong> \(s(t) = \delta(t) + \varepsilon(t)\)</div>
      <div><strong>e)</strong> \(s(t) = |t|\,e^{-2|t|}\)</div>
      <div><strong>j)</strong> \(s(t) = \delta(3t) + \varepsilon(3t)\)</div>
    </div>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 10</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <!-- 2.7 a -->
    <div class="step-item" data-step-title="Şık a) — s(t) = e^(−2t)·ε(t) + e^(−3t)·ε(t) (Sağ Yanlı / Kausal)">
      <p>Her iki terim de \(\varepsilon(t)\) içerdiği için sağ yanlıdır. \(e^{-at}\varepsilon(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \frac{1}{p+a}\) (\(\operatorname{Re}\{p\} > -a\)) kuralını uygulayıp ortak paydada birleştirelim:</p>
      \[ \begin{aligned}
        S(p) &= \frac{1}{p + 2} + \frac{1}{p + 3} = \frac{(p + 3) + (p + 2)}{(p + 2)(p + 3)} \\
        &= \frac{2p + 5}{(p + 2)(p + 3)} = \boxed{2\cdot\frac{p + \frac{5}{2}}{(p + 2)(p + 3)}}
      \end{aligned} \]
      <ul>
        <li><strong>Kutuplar:</strong> \(p_{\text{P1}} = -2\), \(p_{\text{P2}} = -3\) &nbsp;|&nbsp; <strong>Sıfır:</strong> \(p_{\text{N}} = -\frac{5}{2} = -2{,}5\) &nbsp;|&nbsp; <strong>Baş katsayı:</strong> \(S_0 = 2\).</li>
        <li><strong>KB:</strong> \(\{\operatorname{Re}\{p\} > -2\} \cap \{\operatorname{Re}\{p\} > -3\} \implies \boxed{\operatorname{Re}\{p\} > -2}\) (en sağdaki kutbun sağı).</li>
      </ul>
      <div class="why-note"><strong>Neden \(2p + 5\) ifadesini \(2\left(p + \frac{5}{2}\right)\) yaptık?</strong> RWTH PN gösteriminde tüm \((p - p_{\text{N}})\) ve \((p - p_{\text{P}})\) çarpanları <em>monik</em> (baş katsayısı \(1\)) yazılır ki baş katsayı \(S_0\) ve sıfır noktası \(p_{\text{N}} = -\frac{5}{2}\) tek bakışta okunsun!</div>
    </div>

    <!-- 2.7 b -->
    <div class="step-item" data-step-title="Şık b) — s(t) = e^(−4t)·ε(t) + e^(−5t)·sin(5t)·ε(t) (Sönümlü Sinüs + Kausal)">
      <p>İlk terim doğrudan \(\frac{1}{p+4}\) (\(\operatorname{Re}\{p\} > -4\)) verir.</p>
      <p><strong>İkinci terim için sıfır ön bilgi (Frekans Kaydırma / Dämpfungssatz):</strong> \(\sin(\omega_0 t)\varepsilon(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \frac{\omega_0}{p^2 + \omega_0^2}\) (\(\operatorname{Re}\{p\} > 0\)). Bir sinyali \(e^{-at}\) ile çarpmak, integralde \(e^{-at}e^{-pt} = e^{-(p+a)t}\) yarattığı için \(p\) yerine \(p + a\) yazmakla özdeştir! Burada \(a = 5\) ve \(\omega_0 = 5\):</p>
      \[ e^{-5t}\sin(5t)\varepsilon(t) \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; \frac{5}{(p + 5)^2 + 5^2} = \frac{5}{p^2 + 10p + 25 + 25} = \frac{5}{p^2 + 10p + 50}, \qquad \operatorname{Re}\{p\} > -5 \]
      <p>İki kesri ortak payda \((p + 4)(p^2 + 10p + 50)\) üzerinde toplayalım:</p>
      \[ \begin{aligned}
        S(p) &= \frac{1}{p + 4} + \frac{5}{p^2 + 10p + 50} = \frac{(p^2 + 10p + 50) + 5(p + 4)}{(p + 4)(p^2 + 10p + 50)} \\
        &= \frac{p^2 + 10p + 50 + 5p + 20}{(p + 4)(p^2 + 10p + 50)} = \boxed{\frac{p^2 + 15p + 70}{(p + 4)(p^2 + 10p + 50)}}
      \end{aligned} \]
      <ul>
        <li><strong>Kutuplar:</strong> \(p_{\text{P1}} = -4\), ve \((p+5)^2 + 25 = 0 \implies (p+5)^2 = -25 = j^2\cdot 25 \implies \boxed{p_{\text{P2,3}} = -5 \pm j5}\).</li>
        <li><strong>Sıfırlar:</strong> \(p^2 + 15p + 70 = 0\) denklemini tam kareye tamamlayalım (\(15/2 = 7{,}5\) ve \((15/2)^2 = \frac{225}{4}\)):
          \[ \left(p + \frac{15}{2}\right)^2 = \frac{225}{4} - 70 = \frac{225 - 280}{4} = -\frac{55}{4} \implies \boxed{p_{\text{N1,2}} = -7{,}5 \pm j\sqrt{\frac{55}{4}}} \]
        </li>
        <li><strong>Baş katsayı &amp; KB:</strong> \(S_0 = 1\); kesişim \(\{\operatorname{Re}\{p\} > -4\} \cap \{\operatorname{Re}\{p\} > -5\} \implies \boxed{\operatorname{Re}\{p\} > -4}\).</li>
      </ul>
      <div class="why-note"><strong>\(\sqrt{\frac{55}{4}} = \frac{\sqrt{55}}{2} \approx 3{,}708\):</strong> Paydadaki \((p+5)^2 + 25\) ifadesini açmadan önce kutupları \(-5 \pm j5\) olarak okumak çok hızlıdır; paydaki sıfırları bulurken kesirli tam kareye tamamlama hatasız sonuç verir.</div>
    </div>

    <!-- 2.7 c -->
    <div class="step-item" data-step-title="Şık c) — s(t) = e^(2t)·ε(−t) + e^(3t)·ε(−t) (Sol Yanlı / Antikausal)">
      <p>Her iki terimde de \(\varepsilon(-t)\) olduğu için sinyal \(t \le 0\)’da yaşar (<strong>sol yanlı / antikausal</strong>). Temel sol yanlı çifti integralden kontrol edelim: \(\int_{-\infty}^{0} e^{at}e^{-pt}\,\mathrm{d}t = \left[\frac{e^{(a-p)t}}{a-p}\right]_{-\infty}^{0} = \frac{1}{a-p} = -\frac{1}{p-a}\) (\(\operatorname{Re}\{p\} < a\)). İki terime uygulayalım:</p>
      \[ \begin{aligned}
        S(p) &= -\frac{1}{p - 2} - \frac{1}{p - 3} = \frac{-(p - 3) - (p - 2)}{(p - 2)(p - 3)} \\
        &= \frac{-p + 3 - p + 2}{p^2 - 3p - 2p + 6} = \frac{5 - 2p}{p^2 - 5p + 6} = \boxed{-2\cdot\frac{p - \frac{5}{2}}{(p - 2)(p - 3)}}
      \end{aligned} \]
      <ul>
        <li><strong>Kutuplar:</strong> \(p_{\text{P1}} = 2\), \(p_{\text{P2}} = 3\) &nbsp;|&nbsp; <strong>Sıfır:</strong> \(p_{\text{N}} = \frac{5}{2} = 2{,}5\) &nbsp;|&nbsp; <strong>Baş katsayı:</strong> \(S_0 = -2\).</li>
        <li><strong>KB:</strong> \(\{\operatorname{Re}\{p\} < 2\} \cap \{\operatorname{Re}\{p\} < 3\} \implies \boxed{\operatorname{Re}\{p\} < 2}\) (en soldaki kutbun solu!).</li>
      </ul>
      <div class="why-note"><strong>İşaret sağlaması:</strong> \(s(t) > 0\) (her \(t \le 0\) için pozitif!) olduğundan KB içindeki \(p = 0\) değerinde \(S(0) > 0\) çıkmalıdır: \(S(0) = \frac{5 - 0}{6} = +\frac{5}{6} > 0\) ✓! Direkt integral: \(\int_{-\infty}^0(e^{2t}+e^{3t})\,\mathrm{d}t = \frac{1}{2} + \frac{1}{3} = \frac{5}{6}\) ✓!</div>
    </div>

    <!-- 2.7 d -->
    <div class="step-item" data-step-title="Şık d) — s(t) = t·e^(−2|t|) (Çift Yanlı Tek Sinyal + Frekans Türevi)">
      <p>Mutlak değer \(|t|\)’yi işarete göre parçalayalım: \(t < 0\) iken \(|t| = -t \implies -2|t| = +2t\); \(t \ge 0\) iken \(|t| = +t \implies -2|t| = -2t\):</p>
      \[ s(t) = t\,e^{2t}\varepsilon(-t) + t\,e^{-2t}\varepsilon(t) \]
      <p><strong>Sıfır ön bilgi (Frekans Türevi Kuralı):</strong> \(X(p) = \int_{-\infty}^{\infty} x(t)e^{-pt}\,\mathrm{d}t\) ifadesinin \(p\)’ye göre türevini alırsak \(\frac{\mathrm{d}X(p)}{\mathrm{d}p} = \int_{-\infty}^{\infty} (-t)x(t)e^{-pt}\,\mathrm{d}t\), dolayısıyla \(t\,x(t) \stackrel{\mathcal{L}}{\longleftrightarrow} -\frac{\mathrm{d}X(p)}{\mathrm{d}p}\) (KB değişmez!). İki parçaya uygulayalım:</p>
      <ul>
        <li><strong>Sol parça:</strong> \(e^{2t}\varepsilon(-t) \leftrightarrow -\frac{1}{p - 2} = -(p - 2)^{-1}\) (\(\operatorname{Re}\{p\} < 2\)). Türev alıp eksiyle çarpalım:
          \[ t\,e^{2t}\varepsilon(-t) \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; -\frac{\mathrm{d}}{\mathrm{d}p}\Big(-(p - 2)^{-1}\Big) = +\frac{\mathrm{d}}{\mathrm{d}p}(p - 2)^{-1} = \frac{-1}{(p - 2)^2}, \qquad \operatorname{Re}\{p\} < 2 \]
        </li>
        <li><strong>Sağ parça:</strong> \(e^{-2t}\varepsilon(t) \leftrightarrow \frac{1}{p + 2} = (p + 2)^{-1}\) (\(\operatorname{Re}\{p\} > -2\)):
          \[ t\,e^{-2t}\varepsilon(t) \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; -\frac{\mathrm{d}}{\mathrm{d}p}(p + 2)^{-1} = -(-1)(p + 2)^{-2} = \frac{+1}{(p + 2)^2}, \qquad \operatorname{Re}\{p\} > -2 \]
        </li>
      </ul>
      <p>İkisini ortak paydada toplayıp kareleri satır satır açalım:</p>
      \[ \begin{aligned}
        S(p) &= \frac{-1}{(p - 2)^2} + \frac{1}{(p + 2)^2} = \frac{-(p + 2)^2 + (p - 2)^2}{(p - 2)^2(p + 2)^2} \\
        &= \frac{-(p^2 + 4p + 4) + (p^2 - 4p + 4)}{(p - 2)^2(p + 2)^2} = \frac{-p^2 - 4p - 4 + p^2 - 4p + 4}{(p - 2)^2(p + 2)^2} = \boxed{\frac{-8p}{(p - 2)^2(p + 2)^2}}
      \end{aligned} \]
      <ul>
        <li><strong>Çift kutuplar (2. kat):</strong> \(p_{\text{P1,2}} = +2\), \(p_{\text{P3,4}} = -2\) &nbsp;|&nbsp; <strong>Sıfır:</strong> \(p_{\text{N}} = 0\) &nbsp;|&nbsp; <strong>Baş katsayı:</strong> \(S_0 = -8\).</li>
        <li><strong>KB:</strong> \(\{\operatorname{Re}\{p\} < 2\} \cap \{\operatorname{Re}\{p\} > -2\} \implies \boxed{-2 < \operatorname{Re}\{p\} < 2}\).</li>
      </ul>
      <div class="why-note"><strong>Simetri kontrolü:</strong> \(s(t) = t e^{-2|t|}\) tek (ungerade) fonksiyon olduğu için \(S(0) = 0\) (gerçekten \(p_{\text{N}} = 0\)!) ve \(S(-p) = -S(p)\) sağlanıyor ✓!</div>
    </div>

    <!-- 2.7 e -->
    <div class="step-item" data-step-title="Şık e) — s(t) = |t|·e^(−2|t|) (Çift Yanlı Çift Sinyal)">
      <p>Bu kez dışarıda da \(|t|\) var! \(t < 0\) iken \(|t| = -t\), \(t \ge 0\) iken \(|t| = +t\) olduğundan:</p>
      \[ s(t) = -t\,e^{2t}\varepsilon(-t) + t\,e^{-2t}\varepsilon(t) \]
      <p>Sol parça, Şık d)’deki sol parçanın <strong>tam eksilisidir</strong>! Dolayısıyla sol parçanın dönüşümü \(-\left(\frac{-1}{(p-2)^2}\right) = +\frac{1}{(p-2)^2}\) (\(\operatorname{Re}\{p\} < 2\)) olur. Sağ parça ise değişmez: \(+\frac{1}{(p+2)^2}\) (\(\operatorname{Re}\{p\} > -2\)). Ortak paydada toplayalım:</p>
      \[ \begin{aligned}
        S(p) &= \frac{1}{(p - 2)^2} + \frac{1}{(p + 2)^2} = \frac{(p + 2)^2 + (p - 2)^2}{(p - 2)^2(p + 2)^2} \\
        &= \frac{(p^2 + 4p + 4) + (p^2 - 4p + 4)}{(p - 2)^2(p + 2)^2} = \frac{2p^2 + 8}{(p - 2)^2(p + 2)^2} = \boxed{\frac{2(p^2 + 4)}{(p - 2)^2(p + 2)^2}}
      \end{aligned} \]
      <ul>
        <li><strong>Çift kutuplar (2. kat):</strong> \(p_{\text{P1,2}} = +2\), \(p_{\text{P3,4}} = -2\) &nbsp;|&nbsp; <strong>Sıfırlar:</strong> \(p^2 + 4 = 0 \implies p_{\text{N1,2}} = \pm j2\) &nbsp;|&nbsp; <strong>Baş katsayı:</strong> \(S_0 = 2\).</li>
        <li><strong>KB:</strong> \(\boxed{-2 < \operatorname{Re}\{p\} < 2}\).</li>
      </ul>
      <div class="why-note"><strong>d) ve e) arasındaki o tek işaret farkının gücü:</strong> Sadece sol yarıdaki \(t\)’yi \(|t| = -t\) yapınca pay \(-8p\)’den \(2(p^2 + 4)\)’e dönüştü: sıfır orijinden (\(0\)) çıkıp sanal eksendeki \(\pm j2\) noktalarına sıçradı, \(S(0) = \frac{8}{16} = \frac{1}{2} > 0\) oldu!</div>
    </div>

    <!-- 2.7 f -->
    <div class="step-item" data-step-title="Şık f) — s(t) = |t|·e^(2t)·ε(−t) (Sol Yanlı Mutlak Değer Tuzağı!)">
      <p><strong>Sınav Tuzağı:</strong> \(\varepsilon(-t)\) çarpanı sinyali yalnızca \(t \le 0\) bölgesinde açık tutar; \(t > 0\) için sinyal sıfırdır. \(t \le 0\) bölgesinde ise her zaman \(|t| = -t\)’dir! Dolayısıyla mutlak değer tamamen kalkar:</p>
      \[ s(t) = |t|\,e^{2t}\varepsilon(-t) = -t\,e^{2t}\varepsilon(-t) \]
      <p>Bu ifade, Şık e)’nin yalnızca sol parçasıdır! Doğrudan Şık e)’den okuyalım (ve işareti kontrol edelim: \(t \le 0\)’da \(|t|e^{2t} \ge 0\) olduğu için \(S(0)\) pozitif olmalı!):</p>
      \[ \boxed{S(p) = \frac{1}{(p - 2)^2}}, \qquad \boxed{\operatorname{Re}\{p\} < 2} \]
      <ul>
        <li><strong>Çift kutup (2. kat):</strong> \(p_{\text{P1,2}} = +2\) &nbsp;|&nbsp; <strong>Sıfır:</strong> Sonlu düzlemde sıfır yok (\(p_{\text{N}} = \infty\)) &nbsp;|&nbsp; <strong>Baş katsayı:</strong> \(S_0 = 1\).</li>
      </ul>
      <div class="why-note"><strong>İşaret testi:</strong> \(p = 0\) (KB içinde: \(0 < 2\)) için \(S(0) = \frac{1}{(-2)^2} = +\frac{1}{4} > 0\) ✓! Eğer \(|t|\) yerine yanlışlıkla \(+t\) alsaydık \(-\frac{1}{(p-2)^2}\) çıkıp negatif olurdu — sınavda pozitif sinyalin \(S(0)\) testi bu hatayı anında yakalar!</div>
    </div>

    <!-- 2.7 g -->
    <div class="step-item" data-step-title="Şık g) — s(t) = rect(t − 1/2) (Zamanla Sınırlı Darbe &amp; p = 0 İptali!)">
      <p><strong>Sıfır ön bilgi (\(\operatorname{rect}\) tanımı):</strong> \(\operatorname{rect}(u) = 1\) ancak ve ancak \(-\frac{1}{2} < u < \frac{1}{2}\) iken (dışında \(0\)). Burada \(u = t - \frac{1}{2}\) olduğundan \(-\frac{1}{2} < t - \frac{1}{2} < \frac{1}{2} \iff 0 < t < 1\). Yani \(s(t)\), \([0, 1]\) aralığında \(1\) olan kausal, <strong>zamanla sınırlı</strong> (<em>zeitbegrenzt</em>) bir dikdörtgen darbedir ve iki basamağın farkı olarak yazılabilir: \(s(t) = \varepsilon(t) - \varepsilon(t - 1)\).</p>
      <p>Doğrudan integral tanımıyla (veya zaman kaydırma \(\varepsilon(t-1) \leftrightarrow \frac{e^{-p}}{p}\) ile) hesaplayalım:</p>
      \[ S(p) = \int_{0}^{1} 1\cdot e^{-pt}\,\mathrm{d}t = \left[\frac{e^{-pt}}{-p}\right]_{t=0}^{t=1} = \frac{e^{-p} - e^{0}}{-p} = \boxed{\frac{1 - e^{-p}}{p}} \]
      <p><strong>Kutuplar, sonsuz sıfır dizisi ve \(p = 0\) iptali:</strong></p>
      <ul>
        <li>Payda \(p = 0 \implies\) aday kutup \(p_{\text{P}} = 0\).</li>
        <li>Pay \(1 - e^{-p} = 0 \iff e^{-p} = 1 = e^{j2\pi k}\) (\(k \in \mathbb{Z}\)) \(\iff -p = j2\pi k \iff p_{\text{N},k} = k\cdot j2\pi\) (\(k \in \mathbb{Z}\)).</li>
        <li><strong>Kritik İptal (\(k = 0\)):</strong> \(p_{\text{P}} = 0\) ile \(p_{\text{N},0} = 0\) <strong>birbirini götürür</strong> (<em>heben sich gegenseitig auf</em>)! L’Hôpital kuralıyla doğrulayalım:
          \[ \lim_{p\to 0}\frac{1 - e^{-p}}{p} = \lim_{p\to 0}\frac{e^{-p}}{1} = 1 \quad (\text{sonlu — gerçek bir kutup DEĞİL!}) \]
          (Bu aynı zamanda dikdörtgen darbenin alanıdır: \(1\cdot 1 = 1\)!)</li>
        <li>Kalan gerçek sıfırlar: sanal eksen boyunca \(p_{\text{N},k} = k\cdot j2\pi\) (\(k = \pm 1, \pm 2, \pm 3, \dots\)); sonlu düzlemde <strong>hiç kutup yoktur</strong>!</li>
        <li><strong>KB:</strong> Sinyal sınırlı ve \([0, 1]\) aralığında <strong>zamanla sınırlı (zeitbegrenzt)</strong> olduğu için \(\int_0^1 e^{-pt}\,\mathrm{d}t\) her \(p \in \mathbb{C}\) için sonludur \(\implies \boxed{\text{ganze } p\text{-Ebene } (\mathbb{C})}\)!</li>
      </ul>
      <div class="why-note"><strong>Büyük Sınav Tuzağı:</strong> \(\varepsilon(t) - \varepsilon(t-1)\) yazıp iki terimin KB kesişimini \(\operatorname{Re}\{p\} > 0\) sanmak çok yaygındır! Oysa iki terim \(p = 0\) kutbunu birbirini götürecek şekilde iptal eder ve KB <strong>tüm kompleks düzleme (\(\mathbb{C}\))</strong> genişler!</div>
    </div>

    <!-- 2.7 h -->
    <div class="step-item" data-step-title="Şık h) — Üçgen Darbe (0 ≤ t ≤ 2): İki Dikdörtgenin Konvolüsyonu (Faltung)!">
      <p>Verilen parçalı fonksiyon \(t=0\)’dan \(t=1\)’e kadar \(0\)’dan \(1\)’e doğrusal çıkar, \(t=1\)’den \(t=2\)’ye kadar \(1\)’den \(0\)’a doğrusal iner. Kapitel 1’deki temel konvolüsyon (<span class="de-term" data-tr="Konvolüsyon / katlama işlemi">Faltung</span>) bilgisinden iki özdeş \([0, 1]\) dikdörtgen darbesinin konvolüsyonu tam olarak bu \([0, 2]\) üçgenini verir:</p>
      \[ s(t) = \operatorname{rect}\left(t - \frac{1}{2}\right) * \operatorname{rect}\left(t - \frac{1}{2}\right) \]
      <p><strong>Laplace Konvolüsyon Teoremi (<span class="de-term" data-tr="Konvolüsyon teoremi: Zaman alanında konvolüsyon, Laplace alanında çarpıma dönüşür">Faltungssatz</span>):</strong> \(s_1(t) * s_2(t) \stackrel{\mathcal{L}}{\longleftrightarrow} S_1(p)\cdot S_2(p)\). Şık g)’de bulduğumuz dönüşümün doğrudan karesini alırız:</p>
      \[ S(p) = \left(\frac{1 - e^{-p}}{p}\right)^2 = \boxed{\frac{(1 - e^{-p})^2}{p^2} = \frac{1 - 2e^{-p} + e^{-2p}}{p^2}} \]
      <p><em>(Alternatif doğrulama: İki kez türev alırsak \(s''(t) = \delta(t) - 2\delta(t-1) + \delta(t-2) \implies p^2 S(p) = 1 - 2e^{-p} + e^{-2p}\) — tek satırda birebir aynı sonuç!)</em></p>
      <ul>
        <li><strong>Çift sıfırlar:</strong> \(1 - e^{-p} = 0\) köklerinin her biri kare nedeniyle <strong>2. kat (doppelte) sıfırdır</strong>: \(p_{\text{N},k} = k\cdot j2\pi\).</li>
        <li><strong>Çift kutup–sıfır iptali:</strong> \(p = 0\) noktasında 2. kat sıfır \(p_{\text{N1,2}} = 0\) ile 2. kat kutup \(p_{\text{P1,2}} = 0\) <strong>birbirini tamamen götürür</strong> (\(\lim_{p\to 0} S(p) = 1^2 = 1\) = üçgenin alanı \(\frac{2\cdot 1}{2} = 1\) ✓). Kalan gerçek çift sıfırlar \(k\cdot j2\pi\) (\(k \in \mathbb{Z}\setminus\{0\}\)); sonlu kutup yok!</li>
        <li><strong>KB:</strong> Sinyal \([0, 2]\) aralığında zamanla sınırlı olduğundan \(\implies \boxed{\text{ganze } p\text{-Ebene } (\mathbb{C})}\)!</li>
      </ul>
      <div class="why-note"><strong>Neden integral yerine Faltungssatz kullandık?</strong> Doğrudan \(\int_0^1 t e^{-pt}\,\mathrm{d}t + \int_1^2 (2-t)e^{-pt}\,\mathrm{d}t\) iki kez kısmi integrasyon gerektirir ve 10 satır sürer; oysa Faltungssatz ile Şık g)’nin karesini almak 2 satırda sıfır hatayla çözer!</div>
    </div>

    <!-- 2.7 i -->
    <div class="step-item" data-step-title="Şık i) — s(t) = δ(t) + ε(t) (Dirac Dürtüsü + Birim Basamak)">
      <p>İki temel çiftin doğrudan toplamı:</p>
      <ul>
        <li>Dirac dürtüsü: \(\delta(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \int_{-\infty}^{\infty}\delta(t)e^{-pt}\,\mathrm{d}t = e^{0} = 1\) (KB: tüm \(p\)-düzlemi \(\mathbb{C}\)).</li>
        <li>Birim basamak: \(\varepsilon(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \int_{0}^{\infty}e^{-pt}\,\mathrm{d}t = \frac{1}{p}\) (KB: \(\operatorname{Re}\{p\} > 0\)).</li>
      </ul>
      <p>Ortak paydada birleştirelim:</p>
      \[ S(p) = 1 + \frac{1}{p} = \boxed{\frac{p + 1}{p}} \]
      <ul>
        <li><strong>Sıfır:</strong> \(p_{\text{N}} = -1\) &nbsp;|&nbsp; <strong>Kutup:</strong> \(p_{\text{P}} = 0\) &nbsp;|&nbsp; <strong>Baş katsayı:</strong> \(S_0 = 1\).</li>
        <li><strong>KB:</strong> \(\mathbb{C} \cap \{\operatorname{Re}\{p\} > 0\} = \boxed{\operatorname{Re}\{p\} > 0}\).</li>
      </ul>
      <div class="why-note"><strong>Derece gözlemi:</strong> Pay ve paydanın derecesi eşit (\(1 = 1\))! Ne zaman pay derecesi payda derecesine eşitse, zaman alanında mutlaka bir \(\delta(t)\) dürtü terimi vardır (burada \(1 \leftrightarrow \delta(t)\)).</div>
    </div>

    <!-- 2.7 j -->
    <div class="step-item" data-step-title="Şık j) — s(t) = δ(3t) + ε(3t) (KLASİK RWTH DİRAC ÖLÇEKLEME TUZAĞI!)">
      <p><strong>Sıfır ön bilgi (Ölçekleme farkı — KGÜ 1.9 bağlantısı):</strong></p>
      <ul>
        <li><strong>Dirac dürtüsü ölçeklemesi:</strong> \(\delta(3t)\)’nin alanını bulmak için \(u = 3t \implies \mathrm{d}t = \frac{\mathrm{d}u}{3}\) koyarız: \(\int_{-\infty}^{\infty}\delta(3t)\,\mathrm{d}t = \frac{1}{3}\int_{-\infty}^{\infty}\delta(u)\,\mathrm{d}u = \frac{1}{3}\). Yani genel kural \(\delta(at) = \frac{1}{|a|}\delta(t)\) olduğundan \(\delta(3t) = \mathbf{\frac{1}{3}\delta(t)}\)!</li>
        <li><strong>Birim basamak ölçeklemesi:</strong> \(3t \ge 0 \iff t \ge 0\) (pozitif \(3\) sayısına bölmek işareti değiştirmez!). Dolayısıyla \(\varepsilon(3t)\)’nin yüksekliği hâlâ \(1\)’dir: \(\varepsilon(3t) = \mathbf{\varepsilon(t)}\) (kesinlikle \(\frac{1}{3}\varepsilon(t)\) DEĞİLDİR!).</li>
      </ul>
      <p>Sinyali sadeleştirip Laplace dönüşümünü alalım:</p>
      \[ s(t) = \delta(3t) + \varepsilon(3t) = \frac{1}{3}\delta(t) + \varepsilon(t) \]
      \[ S(p) = \frac{1}{3} + \frac{1}{p} = \frac{p + 3}{3p} = \boxed{\frac{1}{3}\cdot\frac{p + 3}{p}} \]
      <ul>
        <li><strong>Sıfır:</strong> \(p_{\text{N}} = -3\) &nbsp;|&nbsp; <strong>Kutup:</strong> \(p_{\text{P}} = 0\) &nbsp;|&nbsp; <strong>Baş katsayı:</strong> \(S_0 = \frac{1}{3}\) &nbsp;|&nbsp; <strong>KB:</strong> \(\boxed{\operatorname{Re}\{p\} > 0}\).</li>
      </ul>
      <div class="why-note"><strong>İkinci Bağımsız Kanıt (Laplace Ölçekleme Teoremi!):</strong> \(s_{\text{j}}(t) = s_{\text{i}}(3t)\) olduğu için Laplace ölçekleme kuralı \(x(at) \leftrightarrow \frac{1}{|a|}X\left(\frac{p}{a}\right)\) (\(a = 3\)) uygulanabilir:
      \(S_{\text{j}}(p) = \frac{1}{3}S_{\text{i}}\left(\frac{p}{3}\right) = \frac{1}{3}\left(1 + \frac{1}{p/3}\right) = \frac{1}{3}\left(1 + \frac{3}{p}\right) = \frac{1}{3} + \frac{1}{p}\) ✓! İki tamamen farklı yol birebir aynı sonucu verdi!</div>
    </div>
  </div>

  <!-- SVG 6: AUFGABE 2.7(g-h) ÜÇGEN SİNYAL + SONSUZ SIFIR DİZİSİ & p=0 İPTALİ -->
  <div class="diagram-box">
    <svg viewBox="0 0 820 235" width="800" height="229" xmlns="http://www.w3.org/2000/svg" aria-label="Aufgabe 2.7h Üçgen Darbe ve 2.7g-h Sonsuz Sıfır Dizisi PN Diyagramı">
      <defs>
        <marker id="k2-ax-27" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--text)" />
        </marker>
      </defs>

      <rect x="6" y="6" width="808" height="223" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="410" y="26" text-anchor="middle" font-size="12.8" font-weight="800" fill="var(--rwth-blue)">Aufgabe 2.7(g–h): Zamanla Sınırlı Üçgen s(t) = rect(t−½) * rect(t−½) ve Tüm p-Düzlemi KB + p = 0 İptali</text>

      <!-- LEFT PANEL: 2.7h Triangle signal -->
      <rect x="18" y="38" width="376" height="178" rx="9" fill="var(--surface)" stroke="var(--border)" />
      <text x="206" y="57" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--accent-cyan)">2.7(h) Zaman Alanı: Üçgen Darbe [0, 2]</text>
      <!-- Axes -->
      <line x1="56" y1="176" x2="358" y2="176" stroke="var(--text)" stroke-width="1.6" marker-end="url(#k2-ax-27)" />
      <line x1="96" y1="194" x2="96" y2="68" stroke="var(--text)" stroke-width="1.6" marker-end="url(#k2-ax-27)" />
      <text x="352" y="193" font-size="11" font-weight="700" fill="var(--text)">t</text>
      <text x="104" y="79" font-size="11" font-weight="700" fill="var(--text)">s(t)</text>
      <!-- Triangle: (96,176) -> (186,96) -> (276,176) -->
      <polygon points="96,176 186,96 276,176" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.5" />
      <line x1="91" y1="96" x2="101" y2="96" stroke="var(--text)" stroke-width="1.4" />
      <text x="84" y="100" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">1</text>
      <line x1="186" y1="171" x2="186" y2="181" stroke="var(--text)" stroke-width="1.4" />
      <text x="186" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">1</text>
      <line x1="276" y1="171" x2="276" y2="181" stroke="var(--text)" stroke-width="1.4" />
      <text x="276" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">2</text>
      <text x="128" y="132" font-size="10.2" font-weight="700" fill="var(--rwth-blue)">s = t</text>
      <text x="234" y="132" font-size="10.2" font-weight="700" fill="var(--rwth-blue)">s = 2−t</text>
      <text x="206" y="210" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">Alan = (2·1)/2 = 1 = S(0) • Zamanla sınırlı ⇒ KB = ℂ</text>

      <!-- RIGHT PANEL: PN diagram of 2.7g/h showing imaginary axis zeros k*j2pi and p=0 cancellation -->
      <rect x="410" y="38" width="392" height="178" rx="9" fill="var(--accent-green-bg)" stroke="var(--accent-green)" stroke-width="1.4" />
      <text x="606" y="57" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--accent-green)">2.7(g–h) PN-Diyagramı: KB = Tüm p-Düzlemi (ℂ)</text>
      <!-- Axes -->
      <line x1="450" y1="134" x2="770" y2="134" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k2-ax-27)" />
      <line x1="590" y1="202" x2="590" y2="66" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k2-ax-27)" />
      <text x="760" y="150" font-size="10.8" font-weight="700" fill="var(--text)">Re{p}</text>
      <text x="598" y="76" font-size="10.8" font-weight="700" fill="var(--text)">Im{p}</text>

      <!-- Cancelled pole-zero at p = 0 -->
      <circle cx="590" cy="134" r="8" fill="none" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="2.5,2" />
      <path d="M586,130 L594,138 M594,130 L586,138" stroke="var(--accent-amber)" stroke-width="1.7" />
      <text x="606" y="129" font-size="9.8" font-weight="800" fill="var(--accent-amber)">p = 0: Kutup &amp; Sıfır İPTAL!</text>

      <!-- Zeros at +/- j2pi, +/- j4pi -->
      <circle cx="590" cy="108" r="4.8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="578" y="112" text-anchor="end" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">+j2π</text>
      <circle cx="590" cy="84" r="4.8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="578" y="88" text-anchor="end" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">+j4π</text>
      <circle cx="590" cy="160" r="4.8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="578" y="164" text-anchor="end" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">−j2π</text>
      <circle cx="590" cy="184" r="4.8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="578" y="188" text-anchor="end" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">−j4π</text>

      <text x="690" y="102" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--text)">g): 1. kat sıfırlar (k·j2π)</text>
      <text x="690" y="118" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--text)">h): 2. kat sıfırlar (k·j2π)</text>
      <text x="690" y="175" text-anchor="middle" font-size="9.6" fill="var(--accent-green)">Sonlu kutup YOK ⇒</text>
      <text x="690" y="190" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--accent-green)">Her p ∈ ℂ için yakınsar!</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.7(g–h): Zamanla sınırlı sinyallerde paydadaki \(p = 0\) (veya \(p^2 = 0\)) kutbu payın sıfırıyla tam olarak iptal olur; geriye yalnızca sanal eksende periyodik sıfırlar (\(k\cdot j2\pi,\; k\neq 0\)) kalır ve KB tüm \(\mathbb{C}\) düzlemidir.</div>
  </div>

  <!-- 2.7 ÖZET TABLOSU -->
  <div class="table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Şık</th>
          <th>\(S(p)\)</th>
          <th>Kutuplar (\(p_{\text{P}}\))</th>
          <th>Sıfırlar (\(p_{\text{N}}\))</th>
          <th>\(S_0\)</th>
          <th>KB (ROC)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>a)</strong></td><td>\(2\frac{p+5/2}{(p+2)(p+3)}\)</td><td>\(-2,\; -3\)</td><td>\(-\frac{5}{2}\)</td><td>\(2\)</td><td>\(\operatorname{Re}\{p\} > -2\)</td></tr>
        <tr><td><strong>b)</strong></td><td>\(\frac{p^2+15p+70}{(p+4)(p^2+10p+50)}\)</td><td>\(-4,\; -5\pm j5\)</td><td>\(-7{,}5\pm j\sqrt{\frac{55}{4}}\)</td><td>\(1\)</td><td>\(\operatorname{Re}\{p\} > -4\)</td></tr>
        <tr><td><strong>c)</strong></td><td>\(-2\frac{p-5/2}{(p-2)(p-3)}\)</td><td>\(2,\; 3\)</td><td>\(\frac{5}{2}\)</td><td>\(-2\)</td><td>\(\operatorname{Re}\{p\} < 2\)</td></tr>
        <tr><td><strong>d)</strong></td><td>\(\frac{-8p}{(p-2)^2(p+2)^2}\)</td><td>\(+2\;(2\times),\; -2\;(2\times)\)</td><td>\(0\)</td><td>\(-8\)</td><td>\(-2 < \operatorname{Re}\{p\} < 2\)</td></tr>
        <tr><td><strong>e)</strong></td><td>\(\frac{2(p^2+4)}{(p-2)^2(p+2)^2}\)</td><td>\(+2\;(2\times),\; -2\;(2\times)\)</td><td>\(\pm j2\)</td><td>\(2\)</td><td>\(-2 < \operatorname{Re}\{p\} < 2\)</td></tr>
        <tr><td><strong>f)</strong></td><td>\(\frac{1}{(p-2)^2}\)</td><td>\(+2\;(2\times)\)</td><td>\(\infty\)</td><td>\(1\)</td><td>\(\operatorname{Re}\{p\} < 2\)</td></tr>
        <tr><td><strong>g)</strong></td><td>\(\frac{1-e^{-p}}{p}\)</td><td>yok (\(p=0\) iptal!)</td><td>\(k\cdot j2\pi\;(k\neq 0)\)</td><td>—</td><td>Tüm \(p\)-düzlemi (\(\mathbb{C}\))</td></tr>
        <tr><td><strong>h)</strong></td><td>\(\frac{(1-e^{-p})^2}{p^2}\)</td><td>yok (\(p=0\) \(2\times\) iptal!)</td><td>\(k\cdot j2\pi\;(2\times, k\neq 0)\)</td><td>—</td><td>Tüm \(p\)-düzlemi (\(\mathbb{C}\))</td></tr>
        <tr><td><strong>i)</strong></td><td>\(\frac{p+1}{p}\)</td><td>\(0\)</td><td>\(-1\)</td><td>\(1\)</td><td>\(\operatorname{Re}\{p\} > 0\)</td></tr>
        <tr><td><strong>j)</strong></td><td>\(\frac{1}{3}\frac{p+3}{p}\)</td><td>\(0\)</td><td>\(-3\)</td><td>\(\frac{1}{3}\)</td><td>\(\operatorname{Re}\{p\} > 0\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- =========================================================================
     AUFGABE 2.8 (a–b — 3 AYRI h(t)!) (KITAP S. 6 / PDF s. 12 | LÖSUNG S. 31 / PDF s. 37)
     ========================================================================= -->
<div class="aufgabe-card" id="k2-8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 2.8 (a–b) — Tek DGL’den H(p), PN Diyagramı ve 3 Ayrı h(t) (Stabil / Kausal / Hiçbiri)</div>
    <span class="page-ref">Aufgaben: Kitap S. 6 (PDF s. 12) • Lösung: Kitap S. 31 (PDF s. 37)</span>
  </div>
  <div class="aufgabe-prompt">
    <strong>Soru Metni:</strong> Giriş–çıkış davranışı aşağıdaki diferansiyel denklemle belirlenen bir LTI sistemi ele alınmaktadır:
    \[ \frac{\mathrm{d}^2 g(t)}{\mathrm{d}t^2} - \frac{\mathrm{d}g(t)}{\mathrm{d}t} - 2g(t) = s(t) \]
    <strong>a)</strong> \(H(p)\)’yi polinom biçiminde belirtiniz. Tüm karakteristik değerleri yazarak \(p\)-düzlemindeki kutup ve sıfır konumlarını çiziniz.<br />
    <strong>b)</strong> Aşağıdaki 3 durum için ayrı ayrı dürtü yanıtı \(h(t)\)’yi belirleyiniz:<br />
    &nbsp;&nbsp;&nbsp;<strong>(i)</strong> Sistem <strong>kararlı</strong> (<em>stabil</em>) olsun,<br />
    &nbsp;&nbsp;&nbsp;<strong>(ii)</strong> Sistem <strong>nedensel</strong> (<em>kausal</em>) olsun,<br />
    &nbsp;&nbsp;&nbsp;<strong>(iii)</strong> Sistem <strong>ne kararlı ne de nedensel</strong> (<em>weder stabil noch kausal</em>) olsun.
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="step-btn" data-step-action="prev">← Önceki Adım</button>
        <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
        <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      </div>
    </div>

    <div class="step-item" data-step-title="Adım 1 — Şık a): DGL’den H(p) Polinom Biçimi ve Kutup–Sıfır Konumları">
      <p>DGL’nin her iki tarafına iki yanlı Laplace dönüşümü uygulayalım (\(\frac{\mathrm{d}^n g}{\mathrm{d}t^n} \leftrightarrow p^n G(p)\)):</p>
      \[ p^2 G(p) - p G(p) - 2 G(p) = S(p) \]
      <p>Sol tarafı \(G(p)\) ortak parantezine alalım ve transfer fonksiyonu \(H(p) = \frac{G(p)}{S(p)}\)’yi çekelim:</p>
      \[ G(p)\cdot\left(p^2 - p - 2\right) = S(p) \quad \Longrightarrow \quad \boxed{H(p) = \frac{G(p)}{S(p)} = \frac{1}{p^2 - p - 2}} \]
      <p><strong>Kutuplar ve sıfırlar:</strong> Paydada çarpımları \(-2\), toplamları \(-1\) olan iki sayı \(-2\) ve \(+1\)’dir:</p>
      \[ p^2 - p - 2 = (p - 2)(p + 1) = 0 \quad \Longrightarrow \quad \boxed{p_{\text{P1}} = +2,\qquad p_{\text{P2}} = -1} \]
      <p>Payda yalnızca sabit \(1\) bulunduğundan sonlu sıfır noktası yoktur (\(p_{\text{N}} = \infty\)) ve baş katsayı \(H_0 = 1\)’dir.</p>
      <div class="why-note"><strong>Büyük Farkındalık:</strong> Bir kutup sol yarı düzlemde (\(-1 < 0\)), diğer kutup sağ yarı düzlemde (\(+2 > 0\))! İki kutup sanal eksenin iki farklı tarafında olduğu için bu sistemin <strong>aynı anda hem kausal hem de stabil olması İMKÂNSIZDIR</strong>! Ya stabil (çift yanlı) olacak, ya kausal (kararsız), ya da antikausal (ikisi de değil)!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — 3 Durumun Ortak Altyapısı: Kısmi Kesirlere Ayırma (PBZ)">
      <p>Her üç durum da aynı \(H(p)\) kesrinden türeyeceği için PBZ’yi bir kez yapıp tüm durumlarda kullanacağız:</p>
      \[ H(p) = \frac{1}{(p - 2)(p + 1)} = \frac{A}{p - 2} + \frac{B}{p + 1} \]
      <p>Kapatma yöntemiyle (<em>Zuhaltemethode</em>) \(A\) ve \(B\) katsayılarını hesaplayalım:</p>
      \[ A = \left.\frac{1}{p + 1}\right|_{p = 2} = \frac{1}{2 + 1} = +\frac{1}{3}, \qquad B = \left.\frac{1}{p - 2}\right|_{p = -1} = \frac{1}{-1 - 2} = -\frac{1}{3} \]
      \[ \Longrightarrow \boxed{H(p) = \frac{\frac{1}{3}}{p - 2} - \frac{\frac{1}{3}}{p + 1}} \]
      <p><strong>Sağlama:</strong> \(\frac{1}{3}\cdot\frac{(p + 1) - (p - 2)}{(p - 2)(p + 1)} = \frac{1}{3}\cdot\frac{p + 1 - p + 2}{p^2 - p - 2} = \frac{1}{3}\cdot\frac{3}{p^2 - p - 2} = \frac{1}{p^2 - p - 2}\) ✓!</p>
      <div class="why-note"><strong>Altın Ters Dönüşüm Anahtarı:</strong> Bir terim \(\frac{c}{p - p_k}\) için:
      • Kutup \(p_k\), KB şeridinin <strong>solunda</strong> kalıyorsa \(\to +c\,e^{p_k t}\varepsilon(t)\) (sağ yanlı, işaret korunur).
      • Kutup \(p_k\), KB şeridinin <strong>sağında</strong> kalıyorsa \(\to -c\,e^{p_k t}\varepsilon(-t)\) (sol yanlı, <strong>İŞARET DÖNER!</strong>).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — Şık b)(i): Sistem STABİL (BIBO Kararlı) Olsun">
      <p><strong>Kararlılık koşulu:</strong> Bir LTI sistemin BIBO kararlı (\(\int_{-\infty}^{\infty} |h(t)|\,\mathrm{d}t < \infty\)) olabilmesi için sanal eksen \(\operatorname{Re}\{p\} = 0\) <strong>mutlaka KB’nin içinde</strong> yer almalıdır! İki kutup \(-1\) ve \(+2\) arasında \(0\)’ı içeren tek şerit:</p>
      \[ \boxed{\text{KB}_{\text{i}}:\; -1 < \operatorname{Re}\{p\} < 2} \]
      <p>Her bir kutbu bu şeride göre değerlendirelim:</p>
      <ul>
        <li><strong>\(p_{\text{P1}} = +2\) kutbu:</strong> KB (\(\operatorname{Re}\{p\} < 2\)) kutbun <em>solundadır</em> (yani kutup KB’nin sağındadır!) \(\implies\) <strong>sol yanlı ve işaret döner!</strong>
          \[ +\frac{\frac{1}{3}}{p - 2} \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; -\frac{1}{3}e^{2t}\varepsilon(-t) \]
        </li>
        <li><strong>\(p_{\text{P2}} = -1\) kutbu:</strong> KB (\(\operatorname{Re}\{p\} > -1\)) kutbun <em>sağındadır</em> (kutup KB’nin solundadır) \(\implies\) <strong>sağ yanlı ve işaret korunur!</strong>
          \[ -\frac{\frac{1}{3}}{p + 1} \;\stackrel{\mathcal{L}}{\longleftrightarrow}\; -\frac{1}{3}e^{-t}\varepsilon(t) \]
        </li>
      </ul>
      <p>İkisini birleştirirsek (çift yanlı, \(t \to \pm\infty\)’da her iki yönde sıfıra sönen kararlı dürtü yanıtı!):</p>
      \[ \boxed{h_{\text{i}}(t) = -\frac{1}{3}e^{2t}\varepsilon(-t) - \frac{1}{3}e^{-t}\varepsilon(t)} \]
      <div class="why-note"><strong>Neden gerçekten kararlı?</strong> \(t \to -\infty\) giderken \(e^{2t} \to 0\); \(t \to +\infty\) giderken \(e^{-t} \to 0\)! Her iki sonsuzda da hızla sıfıra söndüğü için alan sonludur: \(\int_{-\infty}^{\infty} |h_{\text{i}}(t)|\,\mathrm{d}t = \frac{1}{3}\cdot\frac{1}{2} + \frac{1}{3}\cdot 1 = \frac{1}{2} < \infty\)!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — Şık b)(ii): Sistem KAUSAL (Nedensel) Olsun">
      <p><strong>Nedensellik koşulu:</strong> Sistemin nedensel olması (\(h(t) = 0\) for \(t < 0\), yani sağ yanlı) için KB <strong>en sağdaki kutbun sağında</strong> olmalıdır (\(\max(-1, 2) = 2\)):</p>
      \[ \boxed{\text{KB}_{\text{ii}}:\; \operatorname{Re}\{p\} > 2} \]
      <p>Hem \(p_{\text{P1}} = +2\) hem de \(p_{\text{P2}} = -1\) bu bölgenin <em>solunda</em> kaldığından <strong>iki terim de sağ yanlı (\(\varepsilon(t)\))</strong> ve işaretleri korunur:</p>
      \[ \boxed{h_{\text{ii}}(t) = \frac{1}{3}e^{2t}\varepsilon(t) - \frac{1}{3}e^{-t}\varepsilon(t)} \]
      <div class="why-note"><strong>Neden bu sistem KARARSIZ?</strong> Sanal eksen \(\operatorname{Re}\{p\} = 0\), \(\operatorname{Re}\{p\} > 2\) bölgesinin dışındadır; zaman alanında da \(t \to +\infty\) iken \(\frac{1}{3}e^{2t} \to +\infty\) olarak patlar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — Şık b)(iii): Sistem NE STABİL NE DE KAUSAL Olsun">
      <p>İki kutbun yarattığı 3. ve son şerit, en soldaki kutbun soludur:</p>
      \[ \boxed{\text{KB}_{\text{iii}}:\; \operatorname{Re}\{p\} < -1} \]
      <p>Kontrol edelim: Sanal eksen \(\operatorname{Re}\{p\} = 0\) bu bölgenin dışında (<strong>stabil değil!</strong>) ve bölge sol yarı düzlemde (sol yanlı / antikausal, yani <strong>kausal değil!</strong>).</p>
      <p>Hem \(p_{\text{P1}} = +2\) hem de \(p_{\text{P2}} = -1\) bu bölgenin <em>sağında</em> kaldığından <strong>iki terim de sol yanlı (\(\varepsilon(-t)\)) olur ve İKİSİNİN DE İŞARETİ DÖNER!</strong></p>
      <ul>
        <li>\(+\frac{1/3}{p - 2} \;\longleftrightarrow\; -\frac{1}{3}e^{2t}\varepsilon(-t)\)</li>
        <li>\(-\frac{1/3}{p + 1} \;\longleftrightarrow\; -\left(-\frac{1}{3}\right)e^{-t}\varepsilon(-t) = +\frac{1}{3}e^{-t}\varepsilon(-t)\)</li>
      </ul>
      <p>Nihai sonuç:</p>
      \[ \boxed{h_{\text{iii}}(t) = -\frac{1}{3}e^{2t}\varepsilon(-t) + \frac{1}{3}e^{-t}\varepsilon(-t)} \]
      <div class="why-note"><strong>Neden kararsız?</strong> \(t \to -\infty\) giderken \(-t \to +\infty\) olduğundan \(+\frac{1}{3}e^{-t} \to +\infty\) şeklinde sonsuza patlar!</div>
    </div>
  </div>

  <!-- SVG 7: AUFGABE 2.8 — 3 AYRI KB ŞERİDİ (STABİL / KAUSAL / HİÇBİRİ) -->
  <div class="diagram-box">
    <svg viewBox="0 0 840 270" width="820" height="264" xmlns="http://www.w3.org/2000/svg" aria-label="Aufgabe 2.8 Üç Farklı Konvergenzbereich Şeridi ve Dürtü Yanıtı Davranışları">
      <defs>
        <marker id="k2-ax-28" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--text)" />
        </marker>
        <pattern id="k2-h-28g" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--accent-green)" stroke-width="1.6" stroke-opacity="0.38" />
        </pattern>
        <pattern id="k2-h-28b" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-opacity="0.35" />
        </pattern>
        <pattern id="k2-h-28r" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--accent-red)" stroke-width="1.6" stroke-opacity="0.35" />
        </pattern>
      </defs>

      <rect x="6" y="6" width="828" height="258" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="420" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 2.8: Aynı H(p) = 1 / ((p−2)(p+1)) İçin 3 Ayrı KB Şeridi ve 3 Farklı Sistem Karakteri</text>

      <!-- PANEL (i): STABIL (-1 < Re{p} < 2) -->
      <rect x="16" y="40" width="260" height="214" rx="10" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.8" />
      <text x="146" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">(i) STABİL: −1 &lt; Re{p} &lt; 2</text>
      <!-- Local coords: x=0 at 130; 1 unit = 32px -> -1 at 98, +2 at 194 -->
      <rect x="98" y="70" width="96" height="122" fill="url(#k2-h-28g)" />
      <line x1="98" y1="70" x2="98" y2="192" stroke="var(--accent-green)" stroke-width="1.5" stroke-dasharray="4,3" />
      <line x1="194" y1="70" x2="194" y2="192" stroke="var(--accent-green)" stroke-width="1.5" stroke-dasharray="4,3" />
      <!-- Axes -->
      <line x1="34" y1="132" x2="256" y2="132" stroke="var(--text)" stroke-width="1.4" marker-end="url(#k2-ax-28)" />
      <line x1="130" y1="194" x2="130" y2="68" stroke="var(--accent-green)" stroke-width="2.1" marker-end="url(#k2-ax-28)" />
      <text x="247" y="147" font-size="9.5" fill="var(--text)">Re</text>
      <text x="136" y="80" font-size="9.5" font-weight="800" fill="var(--accent-green)">Im ∈ KB ✓</text>
      <!-- Poles -1 and +2 -->
      <path d="M93,127 L103,137 M103,127 L93,137" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <path d="M189,127 L199,137 M199,127 L189,137" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="98" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−1</text>
      <text x="194" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">+2</text>
      <text x="146" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Çift yanlı • t → ±∞’da söner</text>
      <text x="146" y="229" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--accent-green)">−⅓e²ᵗε(−t) − ⅓e⁻ᵗε(t)</text>
      <text x="146" y="245" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">(Kausal DEĞİL, ama BIBO Stabil!)</text>

      <!-- PANEL (ii): KAUSAL (Re{p} > 2) -->
      <rect x="290" y="40" width="260" height="214" rx="10" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="420" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(ii) KAUSAL: Re{p} &gt; 2</text>
      <!-- Local coords: x=0 at 404; -1 at 372, +2 at 468 -->
      <rect x="468" y="70" width="66" height="122" fill="url(#k2-h-28b)" />
      <line x1="468" y1="70" x2="468" y2="192" stroke="var(--rwth-blue)" stroke-width="1.5" stroke-dasharray="4,3" />
      <!-- Axes -->
      <line x1="308" y1="132" x2="532" y2="132" stroke="var(--text)" stroke-width="1.4" marker-end="url(#k2-ax-28)" />
      <line x1="404" y1="194" x2="404" y2="68" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k2-ax-28)" />
      <text x="523" y="147" font-size="9.5" fill="var(--text)">Re</text>
      <text x="410" y="80" font-size="9.5" font-weight="700" fill="var(--accent-red)">Im ∉ KB ✗</text>
      <!-- Poles -1 and +2 -->
      <path d="M367,127 L377,137 M377,127 L367,137" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <path d="M463,127 L473,137 M473,127 L463,137" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="372" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−1</text>
      <text x="468" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">+2</text>
      <text x="420" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Sağ yanlı • t → +∞’da patlar</text>
      <text x="420" y="229" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--rwth-blue)">+⅓e²ᵗε(t) − ⅓e⁻ᵗε(t)</text>
      <text x="420" y="245" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">(Kausal ✓, ama Stabil DEĞİL!)</text>

      <!-- PANEL (iii): WEDER STABIL NOCH KAUSAL (Re{p} < -1) -->
      <rect x="564" y="40" width="260" height="214" rx="10" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="1.8" />
      <text x="694" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">(iii) HİÇBİRİ: Re{p} &lt; −1</text>
      <!-- Local coords: x=0 at 678; -1 at 646, +2 at 742 -->
      <rect x="580" y="70" width="66" height="122" fill="url(#k2-h-28r)" />
      <line x1="646" y1="70" x2="646" y2="192" stroke="var(--accent-red)" stroke-width="1.5" stroke-dasharray="4,3" />
      <!-- Axes -->
      <line x1="580" y1="132" x2="806" y2="132" stroke="var(--text)" stroke-width="1.4" marker-end="url(#k2-ax-28)" />
      <line x1="678" y1="194" x2="678" y2="68" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k2-ax-28)" />
      <text x="797" y="147" font-size="9.5" fill="var(--text)">Re</text>
      <text x="684" y="80" font-size="9.5" font-weight="700" fill="var(--accent-red)">Im ∉ KB ✗</text>
      <!-- Poles -1 and +2 -->
      <path d="M641,127 L651,137 M651,127 L641,137" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <path d="M737,127 L747,137 M747,127 L737,137" stroke="var(--rwth-blue)" stroke-width="2.4" />
      <text x="646" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">−1</text>
      <text x="742" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">+2</text>
      <text x="694" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">Sol yanlı (antikausal) • t → −∞ patlar</text>
      <text x="694" y="229" text-anchor="middle" font-size="9.8" font-weight="800" fill="var(--accent-red)">−⅓e²ᵗε(−t) + ⅓e⁻ᵗε(−t)</text>
      <text x="694" y="245" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">(Ne Stabil ✗ ne Kausal ✗!)</text>
    </svg>
    <div class="diagram-caption">Aufgabe 2.8: Kutuplar \(-1\) ve \(+2\) sabit kalırken, yalnızca 3 KB şeridinden hangisini seçtiğimize göre 3 tamamen farklı dürtü yanıtı \(h(t)\) ortaya çıkar!</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık &amp; DC Alan Kontrolü (Plausibilitätsprüfung)</div>
    <p>Sadece <strong>(i) stabil</strong> durumda \(p = 0\) noktası KB’nin (\(-1 < \operatorname{Re}\{p\} < 2\)) içindedir; dolayısıyla \(\int_{-\infty}^{\infty} h_{\text{i}}(t)\,\mathrm{d}t = H(0)\) tutmalıdır! Hesaplayalım:
    \(H(0) = \frac{1}{0 - 0 - 2} = -\frac{1}{2}\).
    \(h_{\text{i}}(t)\)’nin integrali: \(\int_{-\infty}^{0}\left(-\frac{1}{3}e^{2t}\right)\mathrm{d}t + \int_{0}^{\infty}\left(-\frac{1}{3}e^{-t}\right)\mathrm{d}t = -\frac{1}{3}\cdot\frac{1}{2} - \frac{1}{3}\cdot 1 = -\frac{1}{6} - \frac{2}{6} = -\frac{3}{6} = -\frac{1}{2}\) ✓! Ayrıca tüm 3 çözümde de \(t = 0\) anında \(h(t)\) süreklidir ve türev sıçraması \(h'(0^+) - h'(0^-) = 1\) (DGL’deki \(1\cdot\delta(t)\)) verir: örneğin \(h_{\text{ii}}(0^+) = \frac{1}{3} - \frac{1}{3} = 0\) ve \(h'_{\text{ii}}(0^+) = \frac{2}{3} + \frac{1}{3} = 1\) ✓!</p>
  </div>
</div>

<!-- ÖZGÜN PRATİK SORUSU KT-8 -->
<div class="practice-card" id="pk2-8">
  <div class="practice-head">
    <div class="practice-title">🧩 Özgün Pratik Sorusu KT-8 (Soru Tipi KT-8 — Klasik Laplace &amp; Tek DGL’den 3 Ayrı h(t))</div>
    <span class="badge purple">1’e 1 Sınav Pratiği • Model: KGÜ 2.7 &amp; 2.8</span>
  </div>
  <p><strong>Bölüm A:</strong> Aşağıdaki iki zaman sinyalinin Laplace dönüşümünü \(S(p)\), kutuplarını, sıfırlarını ve KB’sini bulunuz:<br />
  (i) \(s_1(t) = |t|\,e^{-3|t|}\) &qquad (ii) \(s_2(t) = \delta(4t) + 2\varepsilon(4t)\)</p>
  <p><strong>Bölüm B:</strong> Giriş–çıkış ilişkisi \(\frac{\mathrm{d}^2 g(t)}{\mathrm{d}t^2} - 2\frac{\mathrm{d}g(t)}{\mathrm{d}t} - 3g(t) = 4s(t)\) olan bir LTI sistem için \(H(p)\)’yi bulunuz ve (i) <strong>stabil</strong>, (ii) <strong>kausal</strong>, (iii) <strong>weder stabil noch kausal</strong> durumlarına karşılık gelen 3 ayrı dürtü yanıtını KB’leriyle birlikte hesaplayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">🛠️ İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔍 İpucu 3: Ara Kontrol Değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1"><strong>İpucu 1:</strong> Bölüm A (i)’de \(s_1(t) = -t e^{3t}\varepsilon(-t) + t e^{-3t}\varepsilon(t)\) diye ayır. (ii)’de \(\delta(4t) = \frac{1}{4}\delta(t)\), ama \(\varepsilon(4t) = \varepsilon(t)\) olduğunu unutma! Bölüm B’de DGL’den \((p^2 - 2p - 3)G(p) = 4S(p)\) yazıp paydayı \((p-3)(p+1)\) diye çarpanlara ayır.</div>
  <div class="hint-panel" data-hint-panel="2"><strong>İpucu 2:</strong> Bölüm B’de kapatma yöntemiyle \(H(p) = \frac{1}{p-3} - \frac{1}{p+1}\) çıkacaktır! Stabil şerit \(-1 < \operatorname{Re}\{p\} < 3\), kausal şerit \(\operatorname{Re}\{p\} > 3\), üçüncü şerit \(\operatorname{Re}\{p\} < -1\)’dir. Her sol yanlı terimde (\(\varepsilon(-t)\)) işareti ters çevirmeyi unutma!</div>
  <div class="hint-panel" data-hint-panel="3"><strong>İpucu 3:</strong> Ara kontrol: Bölüm A (i)’de \(S_1(0) = \frac{2}{9}\) ve sıfırlar \(\pm j3\) çıkar. Bölüm B’de stabil çözüm \(h_{\text{i}}(t)\)’nin toplam integrali \(H(0) = -\frac{4}{3}\) olmalıdır!</div>

  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>Bölüm A Çözümü:</strong></p>
      <ol>
        <li><strong>(i) \(s_1(t) = |t|e^{-3|t|} = -te^{3t}\varepsilon(-t) + te^{-3t}\varepsilon(t)\):</strong>
          \[ S_1(p) = \frac{1}{(p - 3)^2} + \frac{1}{(p + 3)^2} = \frac{(p+3)^2 + (p-3)^2}{(p-3)^2(p+3)^2} = \boxed{\frac{2(p^2 + 9)}{(p - 3)^2(p + 3)^2}} \]
          Çift kutuplar: \(p_{\text{P1,2}} = +3\), \(p_{\text{P3,4}} = -3\); Sıfırlar: \(p_{\text{N1,2}} = \pm j3\); \(S_0 = 2\); KB: \(\boxed{-3 < \operatorname{Re}\{p\} < 3}\).
        </li>
        <li><strong>(ii) \(s_2(t) = \delta(4t) + 2\varepsilon(4t) = \frac{1}{4}\delta(t) + 2\varepsilon(t)\):</strong>
          \[ S_2(p) = \frac{1}{4} + \frac{2}{p} = \frac{p + 8}{4p} = \boxed{\frac{1}{4}\cdot\frac{p + 8}{p}} \]
          Kutup: \(p_{\text{P}} = 0\); Sıfır: \(p_{\text{N}} = -8\); \(S_0 = \frac{1}{4}\); KB: \(\boxed{\operatorname{Re}\{p\} > 0}\).
        </li>
      </ol>
      <p><strong>Bölüm B Çözümü:</strong></p>
      <ol>
        <li><strong>\(H(p)\) ve PBZ:</strong> \((p^2 - 2p - 3)G(p) = 4S(p) \implies H(p) = \frac{4}{p^2 - 2p - 3} = \frac{4}{(p - 3)(p + 1)}\). Kutuplar: \(p_{\text{P1}} = +3\), \(p_{\text{P2}} = -1\).
          \[ A = \left.\frac{4}{p + 1}\right|_{p=3} = \frac{4}{4} = +1, \qquad B = \left.\frac{4}{p - 3}\right|_{p=-1} = \frac{4}{-4} = -1 \implies H(p) = \frac{1}{p - 3} - \frac{1}{p + 1} \]
        </li>
        <li><strong>(i) Stabil (\(-1 < \operatorname{Re}\{p\} < 3\)):</strong> \(+3\) sağda (sol yanlı, işaret döner), \(-1\) solda (sağ yanlı):
          \[ \boxed{h_{\text{i}}(t) = -e^{3t}\varepsilon(-t) - e^{-t}\varepsilon(t)} \qquad \left(\text{Kontrol: } \int_{-\infty}^{\infty}h_{\text{i}}(t)\,\mathrm{d}t = -\frac{1}{3} - 1 = -\frac{4}{3} = H(0)\;\checkmark\right) \]
        </li>
        <li><strong>(ii) Kausal (\(\operatorname{Re}\{p\} > 3\)):</strong> İki kutup da solda (ikisi de sağ yanlı):
          \[ \boxed{h_{\text{ii}}(t) = e^{3t}\varepsilon(t) - e^{-t}\varepsilon(t)} \]
        </li>
        <li><strong>(iii) Weder stabil noch kausal (\(\operatorname{Re}\{p\} < -1\)):</strong> İki kutup da sağda (ikisi de sol yanlı, ikisinin de işareti döner!):
          \[ \boxed{h_{\text{iii}}(t) = -e^{3t}\varepsilon(-t) + e^{-t}\varepsilon(-t)} \]
        </li>
      </ol>
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end"><button type="button" class="done-toggle" data-done="sec-k-kap2">✓ Kapitel 2 KGÜ (2.1–2.8) Tamamlandı</button></div>
`;
