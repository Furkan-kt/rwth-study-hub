window.KGU_SECTIONS = window.KGU_SECTIONS || {};

window.KGU_SECTIONS['sec-k-kap4'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">📡 Kapitel 4 • Aufgabe 4.1 – 4.19 (19 Tam Çözüm)</span>
    <span class="hero-tag">📄 Kitap S. 11–15 (PDF S. 17–21)</span>
    <span class="hero-tag">✅ Çözüm Kitap S. 40–51 (PDF S. 46–57)</span>
    <span class="hero-tag">🎯 5 Soru Tipi (KT-13 … KT-17) • Sıfır Ön Bilgi</span>
  </div>
  <h1>Kapitel 4 — Abtastung (Örnekleme), Ayrık Zaman Sistemleri, DFT, \(z\)-Dönüşümü &amp; Allpass</h1>
  <p>Bu bölümde sürekli analog sinyalleri sayısal dünyaya taşıyan <strong>Abtastung</strong> (örnekleme) teoreminden başlayıp bant geçiren örneklemeye, üçgen <strong>Aliasing</strong> (spektral örtüşme) eğrisine, çarpım/konvolüsyon bant genişliklerine, ayrık zaman periyodikliğine (özellikle \(\cos(\frac{\pi}{8}n^2) \to M=8\) tuzağına!), ayrık konvolüsyon ve dekonvolüsyona, <strong>DFT</strong> (<em>Diskrete Fourier-Transformation</em>), <strong>\(z\)-Transformation</strong> ve <strong>Allpass</strong> filtrelerine kadar tüm 19 görevi sıfır ön bilgiyle ve tek bir cebirsel adım atlamadan çözüyoruz.</p>
</div>

<div class="sub-jump" aria-label="Kapitel 4 Aufgabe hızlı erişim">
  <a href="#k4-1">4.1</a>
  <a href="#k4-2">4.2 (a–d)</a>
  <a href="#k4-3">4.3</a>
  <a href="#k4-4">4.4</a>
  <a href="#k4-5">4.5</a>
  <a href="#kt13-pratik">★ Pratik 13</a>
  <a href="#k4-6">4.6</a>
  <a href="#k4-7">4.7 (a–b)</a>
  <a href="#k4-8">4.8 (a–e)</a>
  <a href="#k4-9">4.9 (a–c)</a>
  <a href="#k4-10">4.10 (a–b)</a>
  <a href="#kt14-pratik">★ Pratik 14</a>
  <a href="#k4-11">4.11 (a–b)</a>
  <a href="#k4-12">4.12</a>
  <a href="#k4-13">4.13</a>
  <a href="#k4-14">4.14</a>
  <a href="#k4-15">4.15</a>
  <a href="#k4-16">4.16</a>
  <a href="#k4-17">4.17</a>
  <a href="#k4-18">4.18</a>
  <a href="#k4-19">4.19</a>
</div>

<!-- ====================================================================== -->
<!-- SIFIR ÖN BİLGİ TEMELİ, KISALTMALAR, SEMBOL TABLOSU & ZİHİN HARİTASI    -->
<!-- ====================================================================== -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧭 Başlamadan Önce: Sıfır Ön Bilgi Temeli, Kısaltmalar, Semboller &amp; Zihin Haritası</div>
      <div style="font-size:13px;color:var(--text-muted)">Aufgabe 4.1–4.11 boyunca kullanacağımız her kavramı, kısaltmayı ve matematik kuralını ilk kez görüyormuşsun gibi en temelden kuruyoruz.</div>
    </div>
    <span class="page-ref">Hazırlık • Sıfır Ön Bilgi</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🎬 Gündelik Benzetme: Kesintisiz Bir Ses Dalgasını Fotoğraf Karelerine Bölüp Bilgisayara Vermek</div>
    <p>Mikrofondan gelen gerçek bir ses dalgası \(s(t)\), zaman ekseninin her kesirli anında (\(t = 0{,}001\,\mathrm{s}\), \(0{,}0010001\,\mathrm{s}\), …) bir gerilim değeri taşır — yani <strong>sonsuz</strong> sayıda veri noktası vardır. Bir bilgisayar sonsuz veri saklayamayacağı için her \(T\) saniyede bir anlık ölçüm alır: \(s(0),\, s(T),\, s(2T), \dots\). Bu işleme <span class="de-term" data-tr="Örnekleme — sürekli zamanlı bir sinyalin eşit zaman aralıklarıyla anlık değerlerinin ölçülmesi">Abtastung</span> denir. Yeterince hızlı fotoğraf çekersen (saniyede \(r = 1/T\) adet), aradaki tüm anları matematiksel olarak <strong>tek bir damla bilgi kaybetmeden</strong> geri oluşturabilirsin. Çok yavaş çekersen, sinemada hızla dönen bir araba tekerleğinin geriye dönüyormuş gibi görünmesine benzeyen <span class="de-term" data-tr="Spektral örtüşme / takma ad etkisi — yetersiz örnekleme nedeniyle yüksek frekansların sahte düşük frekanslara dönüşmesi">Aliasing</span> olayı gerçekleşir!</p>
  </div>

  <h3>1) Bu Bölümde Geçen Tüm Kısaltmaların Açılımı</h3>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>KGÜ</strong><span><em>Kleingruppenübung</em> — RWTH Aachen küçük grup alıştırma dersi</span></div>
    <div class="abbr-chip"><strong>ET3</strong><span><em>Grundgebiete der Elektrotechnik 3</em> — Elektrik Mühendisliğinin Temel Alanları 3 (Sinyaller ve Sistemler)</span></div>
    <div class="abbr-chip"><strong>IENT</strong><span><em>Institut für Nachrichtentechnik</em> — RWTH İletişim Tekniği Enstitüsü</span></div>
    <div class="abbr-chip"><strong>LSK</strong><span><em>Lernstandskontrolle</em> — Dönem içi öğrenme düzeyi ara kontrol sınavı</span></div>
    <div class="abbr-chip"><strong>LTI</strong><span><em>Linear Time-Invariant / Linear und zeitinvariant</em> — Sürekli zamanda doğrusal ve zamanla değişmez sistem</span></div>
    <div class="abbr-chip"><strong>LSI</strong><span><em>Linear Shift-Invariant / Linear und schiebeinvariant</em> — Ayrık zamanda doğrusal ve kaymayla değişmez sistem</span></div>
    <div class="abbr-chip"><strong>FT</strong><span><em>Fourier-Transformation</em> — Sürekli zaman sinyalini sürekli frekans spektrumuna (\(S(f)\)) çeviren dönüşüm</span></div>
    <div class="abbr-chip"><strong>DTFT</strong><span><em>Discrete-Time Fourier Transform</em> — Ayrık zaman dizisinin periyodik sürekli frekans spektrumu</span></div>
    <div class="abbr-chip"><strong>DFT</strong><span><em>Diskrete Fourier-Transformation</em> — Sonlu \(M\) noktalı ayrık dizinin \(M\) noktalı ayrık frekans spektrumu</span></div>
    <div class="abbr-chip"><strong>TP</strong><span><em>Tiefpass</em> — Alçak geçiren filtre (yalnızca düşük frekansları geçirir)</span></div>
    <div class="abbr-chip"><strong>BP</strong><span><em>Bandpass</em> — Bant geçiren filtre (yalnızca belirli iki frekans arasındaki bandı geçirir)</span></div>
    <div class="abbr-chip"><strong>DC</strong><span><em>Direct Current / Gleichanteil</em> — Sıfır frekanslı (\(f=0\)) sabit doğru akım bileşeni</span></div>
    <div class="abbr-chip"><strong>KB / ROC</strong><span><em>Konvergenzbereich / Region of Convergence</em> — Bir serinin veya dönüşümün yakınsadığı bölge</span></div>
    <div class="abbr-chip"><strong>PN</strong><span><em>Pol-Nullstellen-Diagramm</em> — Kutup–sıfır diyagramı</span></div>
    <div class="abbr-chip"><strong>kgV / EKOK</strong><span><em>kleinstes gemeinsames Vielfaches</em> — En küçük ortak kat (ayrık periyot birleştirme aracı)</span></div>
    <div class="abbr-chip"><strong>SI</strong><span><em>Système International d'Unités</em> — Uluslararası Birim Sistemi (saniye \(\mathrm{s}\), Hertz \(\mathrm{Hz} = 1/\mathrm{s}\))</span></div>
  </div>

  <h3>2) Kullanacağımız 4 Temel Matematik Aracı (Sıfırdan)</h3>
  <div class="grid-2">
    <div class="formula-card">
      <h4>Araç A: Dikdörtgen \(\operatorname{rect}\), Üçgen \(\Lambda\) ve RWTH \(\operatorname{si}(x)\)</h4>
      \[ \operatorname{rect}(x) = \begin{cases} 1, & |x| < \frac{1}{2} \\ 0, & |x| > \frac{1}{2} \end{cases}, \quad \Lambda(x) = \begin{cases} 1 - |x|, & |x| \le 1 \\ 0, & |x| > 1 \end{cases}, \quad \operatorname{si}(x) := \frac{\sin(x)}{x} \]
      <p><strong>Kritik RWTH Notasyonu:</strong> RWTH ET3 dersinde \(\operatorname{si}(x)\) içinde <strong>\(\pi\) gizli değildir</strong>! \(\operatorname{si}(0)=1\) ve ilk sıfırları \(x = \pm\pi\) noktasındadır. Temel Fourier çifti: \(\operatorname{si}(\pi t) \fcorr \operatorname{rect}(f)\) ve iki dikdörtgenin konvolüsyonu \(\operatorname{rect}(f) * \operatorname{rect}(f) = \Lambda(f)\)'dir.</p>
    </div>
    <div class="formula-card">
      <h4>Araç B: İdeal Örnekleme &amp; Frekansta Kopyalama Kuralı</h4>
      \[ s_{\mathrm{a}}(t) = s(t)\cdot \sum_{n=-\infty}^{\infty}\delta(t - nT) \;\fcorr\; S_{\mathrm{a}}(f) = r \sum_{k=-\infty}^{\infty} S(f - kr), \quad r = \frac{1}{T} \]
      <p>Zaman alanında \(T\) aralıklı Dirac tarağıyla (<span class="de-term" data-tr="Dirac darbe dizisi / tarak fonksiyonu">Dirac-Impulsfolge / Impulskamm</span>) çarpmak, frekans alanında orijinal spektrum \(S(f)\)'nin her \(r = \frac{1}{T}\) frekans adımında <strong>sonsuz kez kopyalanıp \(r\) ile çarpılması</strong> demektir.</p>
    </div>
    <div class="formula-card">
      <h4>Araç C: Ayrık Birim Darbe \(\delta(n)\) ve Birim Basamak \(\varepsilon(n)\)</h4>
      \[ \delta(n) = \begin{cases} 1, & n = 0 \\ 0, & n \neq 0 \end{cases}, \qquad \varepsilon(n) = \begin{cases} 1, & n \ge 0 \\ 0, & n < 0 \end{cases} \qquad (n \in \mathbb{Z}) \]
      <p>Sürekli \(\delta(t)\) sonsuz yüksekliğe sahip bir dağılımdır; ayrık \(\delta(n)\) ise sadece \(n=0\)'da \(1\), diğer tam sayılarda \(0\) olan sıradan bir sayı dizisidir! Kaydırılmış iki darbenin ayrık konvolüsyonu çok pratiktir: \(\delta(n - n_1) * \delta(n - n_2) = \delta\big(n - (n_1 + n_2)\big)\) (gecikmeler toplanır!).</p>
    </div>
    <div class="formula-card">
      <h4>Araç D: Euler Formülü ve Kosinüs Çarpım Özdeşliği</h4>
      \[ \cos(\varphi) = \frac{e^{j\varphi} + e^{-j\varphi}}{2}, \qquad \cos(\alpha)\cos(\beta) = \frac{1}{2}\Big[\cos(\alpha - \beta) + \cos(\alpha + \beta)\Big] \]
      <p>Burada \(j\) sanal birimdir (\(j^2 = -1\)). Euler formülü sayesinde \(\cos(2\pi F t)\) sinyalinin Fourier dönüşümünün \(\frac{1}{2}[\delta(f - F) + \delta(f + F)]\) olduğunu doğrudan görürüz; çarpım-toplam özdeşliği ise 4.8(d) periyodiklik sorusunu saniyeler içinde çözer.</p>
    </div>
  </div>

  <h3>3) Bölüm Sembol Tablosu</h3>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca / İngilizce)</th><th>Türkçe Anlamı</th><th>Birimi (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td>\(s(t),\, g(t),\, w(t)\)</td><td>Eingangs-, Ausgangs-, Produktsignal</td><td>Sürekli zamanlı giriş, çıkış ve çarpım sinyali</td><td>\(\mathrm{V}\) veya boyutsuz</td></tr>
        <tr><td>\(T\)</td><td>Abtastabstand / Abtastperiode</td><td>İki ardışık örnek arasındaki zaman aralığı</td><td>\(\mathrm{s}\)</td></tr>
        <tr><td>\(r = 1/T\)</td><td>Abtastrate / Abtastfrequenz</td><td>Saniyedeki örnek sayısı (örnekleme hızı)</td><td>\(\mathrm{Hz} = \mathrm{s}^{-1}\)</td></tr>
        <tr><td>\(f,\, F,\, f_{\mathrm{g}},\, f_A\)</td><td>Frequenz, Signalfrequenz, Grenzfrequenz, Aliasfrequenz</td><td>Frekans değişkeni, giriş kosinüs frekansı, kesim frekansı, çıkış alias frekansı</td><td>\(\mathrm{Hz}\) (normalize edilmişse boyutsuz)</td></tr>
        <tr><td>\(s_{\mathrm{a}}(t),\, S_{\mathrm{a}}(f)\)</td><td>Abgetastetes Signal / Spektrum</td><td>Dirac tarağıyla örneklenmiş sinyal ve periyodik spektrumu</td><td>\(s_{\mathrm{a}}\): \(\mathrm{V}/\mathrm{s}\), \(S_{\mathrm{a}}\): \(\mathrm{V}\)</td></tr>
        <tr><td>\(H(f)\)</td><td>Übertragungsfunktion</td><td>Yeniden oluşturma filtresinin frekans cevabı (TP veya BP)</td><td>\(\mathrm{s}\) (kazancı \(T = 1/r\)) veya boyutsuz</td></tr>
        <tr><td>\(n,\, k,\, m \in \mathbb{Z}\)</td><td>Diskreter Zeit-/Frequenzindex</td><td>Tam sayı ayrık zaman veya ayrık frekans indisi</td><td>boyutsuz (tam sayı)</td></tr>
        <tr><td>\(s(n),\, h(n),\, g(n)\)</td><td>Abtastwertfolge / Impulsantwort / Ausgangsfolge</td><td>Ayrık giriş dizisi, dürtü yanıtı ve çıkış dizisi</td><td>boyutsuz / örnek birimi</td></tr>
        <tr><td>\(M \in \mathbb{N}\)</td><td>Periodenlänge / DFT-Länge</td><td>Ayrık sinyalin en küçük tam sayı periyodu veya DFT uzunluğu</td><td>boyutsuz (örnek sayısı)</td></tr>
        <tr><td>\(s_d(n),\, S_d(k)\)</td><td>Diskrete Folge &amp; DFT-Spektrum</td><td>\(M\) uzunluklu ayrık dizi ve onun ayrık Fourier dönüşümü</td><td>boyutsuz / örnek birimi</td></tr>
        <tr><td>\(\fcorr \;/\; \rcorr\)</td><td>Fourier-Korrespondenz</td><td>Zaman \(\to\) Frekans (\(\fcorr\)) ve Frekans \(\to\) Zaman (\(\rcorr\)) dönüşüm işareti</td><td>operatör</td></tr>
      </tbody>
    </table>
  </div>

  <h3>4) Kapitel 4 Görsel Zihin Haritası (KT-13 … KT-17 Bağlantısı)</h3>
  <div class="diagram-box">
    <svg id="k4a-svg-mindmap" viewBox="0 0 860 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kapitel 4 Görsel Zihin Haritası">
      <rect x="6" y="6" width="848" height="208" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Connector arrows -->
      <line x1="176" y1="110" x2="196" y2="110" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <polygon points="200,110 192,105 192,115" fill="var(--rwth-blue)" />
      <line x1="364" y1="110" x2="384" y2="110" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <polygon points="388,110 380,105 380,115" fill="var(--accent-cyan)" />
      <line x1="552" y1="110" x2="572" y2="110" stroke="var(--accent-purple)" stroke-width="2.2" />
      <polygon points="576,110 568,105 568,115" fill="var(--accent-purple)" />
      <line x1="712" y1="110" x2="728" y2="110" stroke="var(--accent-amber)" stroke-width="2.2" />
      <polygon points="732,110 724,105 724,115" fill="var(--accent-amber)" />

      <!-- KT-13 -->
      <rect x="18" y="24" width="158" height="172" rx="10" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <rect x="18" y="24" width="158" height="30" rx="9" fill="var(--rwth-blue)" />
      <text x="97" y="43" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">KT-13 • 4.1–4.5</text>
      <text x="97" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Abtastung &amp; Aliasing</text>
      <text x="26" y="94" font-size="10" fill="var(--text-muted)">• 4.1: Bandpass r=2f₀</text>
      <text x="26" y="112" font-size="10" fill="var(--text-muted)">• 4.2: si²(πt) ↔ Λ(f)</text>
      <text x="26" y="130" font-size="10" fill="var(--text-muted)">• 4.3: Üçgen f_A(F)</text>
      <text x="26" y="148" font-size="10" fill="var(--text-muted)">• 4.4: Çarpım → f₁+f₂</text>
      <text x="26" y="166" font-size="10" fill="var(--text-muted)">• 4.5: Faltung → min</text>
      <text x="97" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">★ Bu Sayfa (4A)</text>

      <!-- KT-14 -->
      <rect x="202" y="24" width="162" height="172" rx="10" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2" />
      <rect x="202" y="24" width="162" height="30" rx="9" fill="var(--accent-cyan)" />
      <text x="283" y="43" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">KT-14 • 4.6–4.10</text>
      <text x="283" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Ayrık Sinyal &amp; LSI</text>
      <text x="210" y="94" font-size="10" fill="var(--text-muted)">• 4.6: ε(3−n) dönüşümü</text>
      <text x="210" y="112" font-size="10" fill="var(--text-muted)">• 4.7: Kaskad L₁*L₂</text>
      <text x="210" y="130" font-size="10" fill="var(--text-muted)">• 4.8: Periyot (c: M=8!)</text>
      <text x="210" y="148" font-size="10" fill="var(--text-muted)">• 4.9: Ayrık Faltung</text>
      <text x="210" y="166" font-size="10" fill="var(--text-muted)">• 4.10: Dekonvolüsyon</text>
      <text x="283" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">★ Bu Sayfa (4A)</text>

      <!-- KT-15 -->
      <rect x="390" y="24" width="162" height="172" rx="10" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="2" />
      <rect x="390" y="24" width="162" height="30" rx="9" fill="var(--accent-purple)" />
      <text x="471" y="43" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">KT-15 • 4.11–4.12</text>
      <text x="471" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">DFT &amp; z-Dönüşümü</text>
      <text x="398" y="94" font-size="10" fill="var(--text-muted)">• 4.11: DFT δ(n) &amp; fark</text>
      <text x="398" y="112" font-size="10" fill="var(--text-muted)">• 4.12: 8 klasik z-Tr.</text>
      <text x="398" y="130" font-size="10" fill="var(--text-muted)">• Kutup-Sıfır (PN)</text>
      <text x="398" y="148" font-size="10" fill="var(--text-muted)">• Dairesel KB (ROC)</text>
      <text x="471" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">4.11 (4A) → 4.12 (4B)</text>

      <!-- KT-16 -->
      <rect x="578" y="24" width="134" height="172" rx="10" fill="var(--surface)" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="4,2" />
      <rect x="578" y="24" width="134" height="30" rx="9" fill="var(--accent-amber)" />
      <text x="645" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">KT-16 • 4.13–4.15</text>
      <text x="645" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Ters z-Tr. &amp; Faltung</text>
      <text x="586" y="96" font-size="9.8" fill="var(--text-muted)">• 4.13: Kausal/Anti</text>
      <text x="586" y="114" font-size="9.8" fill="var(--text-muted)">• 4.14: z ile Faltung</text>
      <text x="586" y="132" font-size="9.8" fill="var(--text-muted)">• 4.15: Çift kutup</text>
      <text x="645" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">Devam (4B)</text>

      <!-- KT-17 -->
      <rect x="734" y="24" width="110" height="172" rx="10" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="1.8" stroke-dasharray="4,2" />
      <rect x="734" y="24" width="110" height="30" rx="9" fill="var(--accent-green)" />
      <text x="789" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">KT-17 • 4.16–4.19</text>
      <text x="789" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">IIR &amp; Allpass</text>
      <text x="740" y="96" font-size="9.6" fill="var(--text-muted)">• 4.16: IIR kaskad</text>
      <text x="740" y="114" font-size="9.6" fill="var(--text-muted)">• 4.17: Ayna kök</text>
      <text x="740" y="132" font-size="9.6" fill="var(--text-muted)">• 4.18: Derece</text>
      <text x="740" y="150" font-size="9.6" fill="var(--text-muted)">• 4.19: Allpass</text>
      <text x="789" y="186" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-green)">Devam (4B)</text>
    </svg>
    <div class="diagram-caption">Şekil 0: Kapitel 4 (Aufgabe 4.1–4.19) büyük resmi — Önce sürekli dünyadan ayrık dünyaya geçiş (KT-13), sonra ayrık zaman araçları (KT-14), ardından DFT ve \(z\)-dönüşümü dünyası (KT-15 … KT-17).</div>
  </div>
</div>

<!-- ====================================================================== -->
<!-- SORU TİPİ KT-13: AUFGABE 4.1 – 4.5                                     -->
<!-- ====================================================================== -->
<div class="rezept-box" id="kt13-rezept">
  <div class="rezept-title">🧪 SORU TİPİ KT-13 (Aufgabe 4.1 – 4.5) — Çözüm Tarifi (Rezept): Bandpass &amp; Temel Bant Örnekleme, Aliasing Eğrisi \(f_A(F)\), Çarpım/Konvolüsyon Bandı</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda <em>abgetastet</em> (örneklenmiş), <em>Abtastrate</em> \(r\), <em>Abtastabstand</em> \(T = 1/r\), <em>Bandpasssignal</em>, <em>Aliasing</em>, <em>fehlerfreie Rekonstruktion</em> (hatasız yeniden oluşturma) veya iki bant-sınırlı sinyalin çarpımı / konvolüsyonu geçiyorsa bu 5 adımlı tarifi uygula:</p>
  <ol>
    <li><strong>Temel Spektrumu ve Destek Aralığını Bul:</strong> Örneklenmeden önce elindeki sinyalin Fourier dönüşümü \(S(f)\) hangi frekans aralığında sıfırdan farklı? (Temel bant için \(|f| < f_{\mathrm{g}}\); bant geçiren için \(f_1 < |f| < f_2\).)</li>
    <li><strong>Bileşik Sinyal Varsa Önce Zaman–Frekans Kuralını Uygula:</strong>
      <ul>
        <li>Zamanda <strong>çarpma</strong> \(s_1(t)\cdot s_2(t)\) \(\implies\) frekansta <strong>konvolüsyon</strong> \(S_1(f)*S_2(f)\) \(\implies\) kesim frekansları <strong>TOPLANIR</strong>: \(f_{\mathrm{g}} = f_1 + f_2\).</li>
        <li>Zamanda <strong>konvolüsyon</strong> \(s_1(t)*s_2(t)\) \(\implies\) frekansta <strong>çarpma</strong> \(S_1(f)\cdot S_2(f)\) \(\implies\) kesim frekanslarının <strong>MİNİMUMU</strong> alınır: \(f_{\mathrm{g}} = \min(f_1, f_2)\).</li>
      </ul>
    </li>
    <li><strong>Spektral Kopyaları Yaz ve Çiz:</strong> İdeal örnekleme \(S_{\mathrm{a}}(f) = r\sum_{k=-\infty}^{\infty} S(f - kr)\) formülüyle \(S(f)\)'yi sağa-sola \(kr\) kadar kaydırıp yüksekliği \(r = 1/T\) ile çarpar. \(k = 0, \pm 1, \pm 2\) kopyalarının kenarlarını tek tek yaz!</li>
    <li><strong>Örtüşme (Aliasing) Testi &amp; Filtre Seçimi:</strong>
      <ul>
        <li>Temel bant sinyali için Nyquist koşulu: \(r = \frac{1}{T} \ge 2f_{\mathrm{g}} \iff T \le \frac{1}{2f_{\mathrm{g}}}\). Yeniden oluşturma filtresi ideal alçak geçiren (TP): \(H(f) = T\operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right)\).</li>
        <li>Bant geçiren sinyalde kopyalar boşluklara oturabilir (<em>Unterabtastung</em>); geri kazanmak için orijinal bandı kesen ve kazancı \(T\) olan ideal bant geçiren filtre (BP) seç!</li>
      </ul>
    </li>
    <li><strong>Kosinüs Aliasing Eğrisi \(f_A(F)\):</strong> \(|f| < r/2\) penceresinin içine düşen \(\pm(k r - F)\) darbe çiftini bul; \(f_A(F)\) daima \([0, r/2]\) arasında salınan \(r\)-periyodik bir <strong>üçgen eğri</strong> çıkar!</li>
  </ol>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.1                                                            -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-1">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.1 — Bandpass-Abtastung (Bant Geçiren Sinyalin \(r = 2f_0\) ile Hatasız Örneklenmesi)</div>
    <span class="page-ref">Kitap S. 11 (PDF S. 17) • Çözüm S. 40 (PDF S. 46)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Spektrumu yalnızca \(f_0 < |f| < 2f_0\) bölgesinde sıfırdan farklı olan bir sinyal, \(r = 2f_0\) hızıyla örneklenmektedir. Bu <span class="de-term" data-tr="Bant geçiren sinyal — spektrumu sıfır frekansından uzak, belirli bir bant aralığında yer alan sinyal">Bandpasssignal</span> (bant geçiren sinyal) örnek değerlerinden hatasız (<span class="de-term" data-tr="Hatasız / kayıpsız">fehlerfrei</span>) olarak nasıl geri kazanılabilir?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Boş Koltuklara Kopya Yerleştirmek (Yapboz Mantığı!)</div>
    <p>En yüksek frekansı \(2f_0\) olan bir sinyal görünce refleksle “Nyquist hızı \(2 \cdot 2f_0 = 4f_0\) olmalı, \(r = 2f_0\) yetmez!” demek çok doğaldır. Ama burada bir sürpriz var: sinyalin spektrumu \(-f_0\) ile \(+f_0\) arasında <strong>tamamen boş</strong>! Yani frekans ekseninde koca bir boş koridor duruyor. Sinyali \(r = 2f_0\) hızıyla örneklediğimizde ortaya çıkan spektral kopyalar, orijinal bantların üstüne binmek yerine tam bu boş koridorlara <strong>yapboz parçaları gibi sıfır boşluk ve sıfır örtüşmeyle</strong> oturur!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Örnekleme aralığı T ve ideal örneklenmiş sinyal s_a(t)">
      <p>Verilen örnekleme hızı (<span class="de-term" data-tr="Örnekleme hızı">Abtastrate</span>) \(r = 2f_0\)'dır. İki örnek arasındaki zaman aralığı (<span class="de-term" data-tr="Örnekleme periyodu / aralığı">Abtastabstand</span>):</p>
      \[ T = \frac{1}{r} = \frac{1}{2f_0} \]
      <p>İdeal örnekleme, zaman sinyali \(s(t)\)'nin \(T = \frac{1}{2f_0}\) aralıklı Dirac darbe dizisi ile çarpılmasıdır:</p>
      \[ s_{\mathrm{a}}(t) = s(t) \cdot \sum_{n=-\infty}^{\infty} \delta(t - nT) = s(t) \cdot \sum_{n=-\infty}^{\infty} \delta\!\left(t - \frac{1}{2f_0}n\right) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Zaman alanında hangi aralıklarda örnek alındığını netleştirmeden frekans alanındaki kopya mesafesini yazamayız. \(T = \frac{1}{2f_0}\) olduğu için frekans kopyaları tam \(\frac{1}{T} = 2f_0\) aralıklarla dizilecektir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Frekans alanına geçiş — S_a(f) spektral kopya formülü">
      <p>Dirac darbe dizisinin Fourier dönüşümü yine bir Dirac darbe dizisidir: \(\sum_{n=-\infty}^{\infty}\delta(t - nT) \fcorr \frac{1}{T}\sum_{k=-\infty}^{\infty}\delta\!\left(f - \frac{k}{T}\right)\). Zaman alanında çarpma frekans alanında konvolüsyona (\(*\)) dönüştüğünden:</p>
      \[
      \begin{aligned}
      S_{\mathrm{a}}(f) &= S(f) * \left[2f_0 \sum_{k=-\infty}^{\infty} \delta(f - 2kf_0)\right] \\
                        &= 2f_0 \sum_{k=-\infty}^{\infty} \big[S(f) * \delta(f - 2kf_0)\big] \\
                        &= 2f_0 \sum_{k=-\infty}^{\infty} S(f - 2kf_0)
      \end{aligned}
      \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\delta(f - 2kf_0)\) ile konvolüsyon, \(S(f)\) spektrumunun aynen kopyalanıp \(+2kf_0\) kadar sağa (negatif \(k\) için sola) taşınması demektir. Ayrıca her kopyanın genliği \(r = 2f_0 = \frac{1}{T}\) katına çıkar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: k = 0, ±1, ±2 kopyalarının hangi aralıklara oturduğunu tek tek kontrol et">
      <p>Orijinal spektrum \(S(f)\) iki ayrı kanattan oluşur: <strong>Sol kanat</strong> \(I_- = (-2f_0,\, -f_0)\) ve <strong>Sağ kanat</strong> \(I_+ = (+f_0,\, +2f_0)\). Her \(k\) kopyası her iki kanadı da \(+2kf_0\) kadar kaydırır:</p>
      <ul>
        <li><strong>\(k = 0\) (Orijinal):</strong> Sol kanat \((-2f_0,\, -f_0)\) ve Sağ kanat \((+f_0,\, +2f_0)\).</li>
        <li><strong>\(k = +1\) (\(+2f_0\) kaydır):</strong>
          <ul>
            <li>Sol kanat: \((-2f_0 + 2f_0,\; -f_0 + 2f_0) = (0,\; +f_0)\) \(\implies\) orta boşluğun sağ yarısına tam oturdu!</li>
            <li>Sağ kanat: \((+f_0 + 2f_0,\; +2f_0 + 2f_0) = (+3f_0,\; +4f_0)\).</li>
          </ul>
        </li>
        <li><strong>\(k = -1\) (\(-2f_0\) kaydır):</strong>
          <ul>
            <li>Sol kanat: \((-2f_0 - 2f_0,\; -f_0 - 2f_0) = (-4f_0,\; -3f_0)\).</li>
            <li>Sağ kanat: \((+f_0 - 2f_0,\; +2f_0 - 2f_0) = (-f_0,\; 0)\) \(\implies\) orta boşluğun sol yarısına tam oturdu!</li>
          </ul>
        </li>
        <li><strong>\(k = +2\) (\(+4f_0\) kaydır):</strong> Sol kanat \((+2f_0,\, +3f_0)\) ve Sağ kanat \((+5f_0,\, +6f_0)\).</li>
        <li><strong>\(k = -2\) (\(-4f_0\) kaydır):</strong> Sol kanat \((-6f_0,\, -5f_0)\) ve Sağ kanat \((-3f_0,\, -2f_0)\).</li>
      </ul>
      <p><strong>Sonuç:</strong> Hiçbir iki aralık birbiriyle kesişmiyor! Yani \(r = 2f_0\) ile <strong>sıfır aliasing (örtüşme yok)</strong> gerçekleşir ve orijinal \(k=0\) spektrumu \(f_0 < |f| < 2f_0\) bölgesinde tertemiz korunur.</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Bant geçiren örneklemede göz kararı güvenmek tehlikelidir; \(k = 0, \pm 1, \pm 2\) aralıklarını aritmetik toplama ile tek tek yazmak, orijinal bantlara komşu kopyaların sadece uç noktalarda (\(f = \pm f_0\) ve \(f = \pm 2f_0\)) değip içeri girmediğini kesinleştirir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Geri kazanma (Rekonstrüksiyon) filtresini — ideal Bandpass H(f) — tasarla">
      <p>Amacımız \(S_{\mathrm{a}}(f)\) içinden yalnızca \(k=0\) kopyasını (\(f_0 < |f| < 2f_0\)) kesip almak ve örneklemenin getirdiği \(2f_0 = \frac{1}{T}\) genlik çarpanını \(T = \frac{1}{2f_0}\) ile çarparak geri sadeleştirmektir.</p>
      <p><strong>Sağ geçirme penceresi \((+f_0,\, +2f_0)\):</strong></p>
      <ul>
        <li>Merkez frekansı: \(f_{\mathrm{m}} = \frac{f_0 + 2f_0}{2} = \frac{3}{2}f_0\).</li>
        <li>Pencere genişliği: \(B = 2f_0 - f_0 = f_0\).</li>
        <li>Standart \(\operatorname{rect}\) yazımı (\(\operatorname{rect}\!\left(\frac{f - f_{\mathrm{m}}}{B}\right)\)):
          \[ \operatorname{rect}\!\left(\frac{f - \frac{3}{2}f_0}{f_0}\right) = \operatorname{rect}\!\left(\frac{f}{f_0} - \frac{3}{2}\right) \]
        </li>
      </ul>
      <p><strong>Sol geçirme penceresi \((-2f_0,\, -f_0)\):</strong></p>
      <ul>
        <li>Merkez frekansı: \(-\frac{3}{2}f_0\), genişlik: \(f_0 \implies \operatorname{rect}\!\left(\frac{f + \frac{3}{2}f_0}{f_0}\right) = \operatorname{rect}\!\left(\frac{f}{f_0} + \frac{3}{2}\right)\).</li>
      </ul>
      <p>İki pencereyi toplayıp kazanç \(T = \frac{1}{2f_0}\) ile çarparsak aranan ideal <span class="de-term" data-tr="Bant geçiren filtre">Bandpass</span> filtresi:</p>
      \[ \boxed{H(f) = T\operatorname{rect}\!\left(\frac{f}{f_0} + \frac{3}{2}\right) + T\operatorname{rect}\!\left(\frac{f}{f_0} - \frac{3}{2}\right), \qquad T = \frac{1}{2f_0}} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\operatorname{rect}(x)\) yalnızca \(|x| < \frac{1}{2}\) iken \(1\) olur. Kontrol edelim: \(\left|\frac{f}{f_0} - \frac{3}{2}\right| < \frac{1}{2} \iff -\frac{1}{2} < \frac{f}{f_0} - \frac{3}{2} < \frac{1}{2} \iff 1 < \frac{f}{f_0} < 2 \iff f_0 < f < 2f_0\). Birebir tutuyor!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5: Çıkış spektrumunu çarpıp hatasız geri kazanımı doğrula">
      <p>Örneklenmiş sinyal bu ideal bant geçiren filtreden geçirildiğinde çıkış spektrumu \(G(f) = S_{\mathrm{a}}(f)\cdot H(f)\) olur:</p>
      \[
      \begin{aligned}
      G(f) &= \left[2f_0 \sum_{k=-\infty}^{\infty} S(f - 2kf_0)\right] \cdot T\left[\operatorname{rect}\!\left(\frac{f}{f_0} + \frac{3}{2}\right) + \operatorname{rect}\!\left(\frac{f}{f_0} - \frac{3}{2}\right)\right] \\
           &= 2f_0 \cdot \underbrace{T}_{1/(2f_0)} \cdot S(f) \qquad (\text{çünkü } f_0 < |f| < 2f_0 \text{ içinde yalnızca } k = 0 \text{ kopyası vardır}) \\
           &= 1 \cdot S(f) = S(f) \;\rcorr\; g(t) = s(t)
      \end{aligned}
      \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Filtrenin hem frekans aralığının hem de genlik ölçeğinin (\(2f_0 \cdot T = 1\)) orijinal sinyali eksiksiz geri verdiğini matematiksel olarak kanıtladık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="k4a-svg-4-1" viewBox="0 0 820 285" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.1 Bandpass Spektrum Kopyaları ve Geri Kazanım Filtresi">
      <rect x="6" y="6" width="808" height="273" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Top panel: Original S(f) -->
      <text x="26" y="28" font-size="12" font-weight="800" fill="var(--rwth-blue)">1) Orijinal Bandpass Spektrumu S(f): yalnızca f₀ &lt; |f| &lt; 2f₀ bölgesinde dolu</text>
      <line x1="40" y1="110" x2="785" y2="110" stroke="var(--text-muted)" stroke-width="1.5" />
      <polygon points="790,110 781,106 781,114" fill="var(--text-muted)" />
      <line x1="410" y1="38" x2="410" y2="118" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="794" y="114" font-size="11.5" font-weight="700" fill="var(--text-muted)">f</text>
      <!-- scale: 1 unit of f0 = 80 px, center 410 -->
      <!-- Left wing (-2f0 to -f0): 250 to 330 (tall on inner edge -f0 to show orientation) -->
      <polygon points="250,110 250,82 330,52 330,110" fill="var(--rwth-blue)" fill-opacity="0.28" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <!-- Right wing (+f0 to +2f0): 490 to 570 -->
      <polygon points="490,110 490,52 570,82 570,110" fill="var(--rwth-blue)" fill-opacity="0.28" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="290" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">k=0 (Sol)</text>
      <text x="530" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">k=0 (Sağ)</text>
      <text x="410" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">BOŞ KORİDOR (−f₀ … +f₀)</text>
      <!-- Ticks top -->
      <text x="250" y="125" text-anchor="middle" font-size="10" fill="var(--text-muted)">−2f₀</text>
      <text x="330" y="125" text-anchor="middle" font-size="10" fill="var(--text-muted)">−f₀</text>
      <text x="410" y="125" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="490" y="125" text-anchor="middle" font-size="10" fill="var(--text-muted)">+f₀</text>
      <text x="570" y="125" text-anchor="middle" font-size="10" fill="var(--text-muted)">+2f₀</text>

      <!-- Bottom panel: Sampled S_a(f) with BP filter H(f) -->
      <text x="26" y="155" font-size="12" font-weight="800" fill="var(--accent-cyan)">2) Örneklenmiş Spektrum S_a(f) (r = 2f₀) ve Geri Kazanım Filtresi H(f) (yeşil kesikli BP)</text>
      <line x1="40" y1="244" x2="785" y2="244" stroke="var(--text-muted)" stroke-width="1.5" />
      <polygon points="790,244 781,240 781,248" fill="var(--text-muted)" />
      <line x1="410" y1="168" x2="410" y2="252" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="794" y="248" font-size="11.5" font-weight="700" fill="var(--text-muted)">f</text>

      <!-- k = -2 right wing: (-3f0, -2f0) => 170..250 -->
      <polygon points="170,244 170,188 250,216 250,244" fill="var(--accent-amber)" fill-opacity="0.22" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="210" y="236" text-anchor="middle" font-size="9.2" fill="var(--accent-amber)">k=−2</text>
      <!-- k = -1 left wing: (-4f0, -3f0) => 90..170 -->
      <polygon points="90,244 90,216 170,188 170,244" fill="var(--accent-purple)" fill-opacity="0.22" stroke="var(--accent-purple)" stroke-width="1.6" />
      <text x="130" y="236" text-anchor="middle" font-size="9.2" fill="var(--accent-purple)">k=−1</text>
      <!-- k = 0 left wing: (-2f0, -f0) => 250..330 -->
      <polygon points="250,244 250,216 330,188 330,244" fill="var(--rwth-blue)" fill-opacity="0.32" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="290" y="236" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">k=0</text>
      <!-- k = -1 right wing: (-f0, 0) => 330..410 -->
      <polygon points="330,244 330,188 410,216 410,244" fill="var(--accent-purple)" fill-opacity="0.22" stroke="var(--accent-purple)" stroke-width="1.6" />
      <text x="370" y="236" text-anchor="middle" font-size="9.2" fill="var(--accent-purple)">k=−1</text>
      <!-- k = +1 left wing: (0, +f0) => 410..490 -->
      <polygon points="410,244 410,216 490,188 490,244" fill="var(--accent-cyan)" fill-opacity="0.25" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="450" y="236" text-anchor="middle" font-size="9.2" fill="var(--accent-cyan)">k=+1</text>
      <!-- k = 0 right wing: (+f0, +2f0) => 490..570 -->
      <polygon points="490,244 490,188 570,216 570,244" fill="var(--rwth-blue)" fill-opacity="0.32" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="530" y="236" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--rwth-blue)">k=0</text>
      <!-- k = +2 left wing: (+2f0, +3f0) => 570..650 -->
      <polygon points="570,244 570,216 650,188 650,244" fill="var(--accent-amber)" fill-opacity="0.22" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="610" y="236" text-anchor="middle" font-size="9.2" fill="var(--accent-amber)">k=+2</text>
      <!-- k = +1 right wing: (+3f0, +4f0) => 650..730 -->
      <polygon points="650,244 650,188 730,216 730,244" fill="var(--accent-cyan)" fill-opacity="0.25" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="690" y="236" text-anchor="middle" font-size="9.2" fill="var(--accent-cyan)">k=+1</text>

      <!-- Ideal Bandpass H(f) windows (dashed green) -->
      <rect x="250" y="176" width="80" height="68" fill="none" stroke="var(--accent-green)" stroke-width="2.6" stroke-dasharray="6,3" />
      <rect x="490" y="176" width="80" height="68" fill="none" stroke="var(--accent-green)" stroke-width="2.6" stroke-dasharray="6,3" />
      <text x="290" y="171" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">H(f) = T</text>
      <text x="530" y="171" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">H(f) = T</text>

      <!-- Axis labels bottom -->
      <text x="90" y="261" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">−4f₀</text>
      <text x="170" y="261" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">−3f₀</text>
      <text x="250" y="261" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">−2f₀</text>
      <text x="330" y="261" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">−f₀</text>
      <text x="410" y="261" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">0</text>
      <text x="490" y="261" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">+f₀</text>
      <text x="570" y="261" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--rwth-blue)">+2f₀</text>
      <text x="650" y="261" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">+3f₀</text>
      <text x="730" y="261" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">+4f₀</text>
    </svg>
    <div class="diagram-caption">Şekil 1 (Aufgabe 4.1): Asimetrik eğimli spektrumla çizdiğimiz için \((0,+f_0)\) aralığına oturan \(k=+1\) parçasının aslında orijinalin <strong>sol kanadı</strong> (ters çevrilmiş / <em>Kehrlage</em>) olduğu hemen görülüyor! Orijinal \(k=0\) kanatları ise yeşil kesikli ideal Bandpass \(H(f)\) ile hatasız seçilir.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Sinyalin pozitif tek yanlı bant genişliği \(B = 2f_0 - f_0 = f_0\)'dır. Bant geçiren örneklemede teorik alt sınır (toplam dolu spektrum genişliği kadar) \(r_{\min} = 2B = 2f_0\)'dır. Üstelik burada üst sınır \(2f_0\), bant genişliği \(B = f_0\)'ın tam sayı katıdır (\(2f_0 / f_0 = 2 \in \mathbb{N}\)), bu yüzden kopyalar tüm ekseni boşluksuz ve örtüşmesiz döşer. Birim kontrolü: \(S_{\mathrm{a}}(f)\) içinde \(2f_0\) (\(\mathrm{Hz}\)) çarpanı, \(H(f)\) içinde \(T = \frac{1}{2f_0}\) (\(\mathrm{s}\)) çarpanı var; \(\mathrm{Hz}\cdot\mathrm{s} = 1\) (boyutsuz ✓).</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Sakın Alçak Geçiren Filtre (TP) Yazma!</div>
    <p>Eğer \(( -f_0, +f_0 )\) aralığını kesen bir alçak geçiren filtre (TP) seçersen, çıkışta orijinal yüksek frekanslı \(s(t)\) sinyali değil, \(k = \pm 1\) kopyalarının ters dönmüş (<em>Kehrlage</em>) taban bant kopyasını alırsın! Orijinal bandpass sinyali geri kazanmak için mutlaka \(f_0 < |f| < 2f_0\) penceresini seçen <strong>ideal Bandpass</strong> filtre yazılmalı ve \(\operatorname{rect}\) içindeki kaydırmanın \(\pm \frac{3}{2}\) (merkez \(1{,}5 f_0\), genişlik \(f_0\)) olduğu kontrol edilmelidir.</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.2 (a–d)                                                      -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-2">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.2 (a–d) — \(s(t) = \operatorname{si}^2(\pi t)\) Sinyalinin \(r = 2\) ile İdeal Örneklenmesi &amp; Rekonstrüksiyonu</div>
    <span class="page-ref">Kitap S. 11 (PDF S. 17) • Çözüm S. 40–41 (PDF S. 46–47)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> \(s(t) = \operatorname{si}^2(\pi t)\) sinyali ideal olarak örneklenecektir.</p>
    <p><strong>a)</strong> \(s(t)\) ve \(S(f)\) grafiklerini çiziniz. Ayrıca sinyalin kesim frekansı (<span class="de-term" data-tr="Kesim / bant sınır frekansı">Grenzfrequenz</span>) \(f_{\mathrm{g}}\)'yi belirleyiniz.<br />
    <em>\(s(t)\), \(r = 2\) hızıyla ideal olarak örneklenmektedir.</em><br />
    <strong>b)</strong> \(s_{\mathrm{a}}(t)\) ve \(S_{\mathrm{a}}(f)\) grafiklerini çiziniz.<br />
    <strong>c)</strong> \(s_{\mathrm{a}}(t)\)'den karşılık gelen zaman-ayrık sinyali (<span class="de-term" data-tr="Zaman-ayrık sinyal">diskretes Signal</span>) \(s(n)\) belirleyiniz.<br />
    <strong>d)</strong> Şimdi \(S_{\mathrm{a}}(f)\)'den \(S(f)\) yeniden oluşturulacaktır. Bunun için \(H(f) = \frac{1}{r}\operatorname{rect}\!\left(\frac{f}{2}\right)\) alçak geçiren filtresi (<span class="de-term" data-tr="Alçak geçiren filtre">Tiefpass</span>) kullanılacaktır. Hatasız yeniden oluşturma mümkün müdür?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Neden \(\operatorname{si}^2(\pi t)\) Hiç Negatif Olmaz ve Spektrumu Üçgendir?</div>
    <p>Bir sayının karesi her zaman \(0\) veya pozitiftir — bu yüzden \(\operatorname{si}^2(\pi t)\) zaman ekseninin <strong>asla altına inmez</strong>, sıfırlara teğet olarak zıplayan küçük tepeler çizer. Frekans tarafında ise zamanda iki \(\operatorname{si}(\pi t)\)'yi çarpmak, frekansta iki dikdörtgen \(\operatorname{rect}(f)\)'yi konvolüsyona sokmak demektir; eşit genişlikteki iki dikdörtgenin konvolüsyonu daima bir <strong>üçgen \(\Lambda(f)\)</strong> verir! Üçgenin ucu \(f = \pm 1\)'de tam sıfıra indiği için tam Nyquist sınırında (\(r = 2\)) bile komşu üçgenler sorun çıkarmadan uç uca oturur.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a — Zaman sinyali): s(t) = si²(πt) sıfırları, tepeleri ve kritik değerleri">
      <p>RWTH tanımıyla \(\operatorname{si}(x) = \frac{\sin(x)}{x}\) olduğundan:</p>
      \[ s(t) = \operatorname{si}^2(\pi t) = \left(\frac{\sin(\pi t)}{\pi t}\right)^2 \ge 0 \]
      <ul>
        <li><strong>Tepe değeri (\(t = 0\)):</strong> \(\lim_{x \to 0}\frac{\sin x}{x} = 1 \implies s(0) = 1^2 = 1\).</li>
        <li><strong>Sıfır noktaları:</strong> \(\sin(\pi t) = 0\) (\(t \neq 0\)) \(\iff \pi t = k\pi \iff t = \pm 1,\, \pm 2,\, \pm 3,\, \dots\) (tüm sıfır dışı tam sayılarda \(s(t) = 0\)).</li>
        <li><strong>Çift simetri:</strong> \(s(-t) = s(t)\) (y-eksenine göre tam simetrik).</li>
        <li><strong>Yarım tam sayı değerleri (b ve c şıkları için!):</strong>
          \[
          \begin{aligned}
          s\!\left(\pm\frac{1}{2}\right) &= \left(\frac{\sin(\pi/2)}{\pi/2}\right)^2 = \left(\frac{2}{\pi}\right)^2 = \frac{4}{\pi^2} \approx 0{,}4053 \\
          s\!\left(\pm\frac{3}{2}\right) &= \left(\frac{\sin(3\pi/2)}{3\pi/2}\right)^2 = \left(\frac{-2}{3\pi}\right)^2 = \frac{4}{9\pi^2} \approx 0{,}0450 \\
          s\!\left(\pm\frac{5}{2}\right) &= \left(\frac{\sin(5\pi/2)}{5\pi/2}\right)^2 = \frac{4}{25\pi^2} \approx 0{,}0162
          \end{aligned}
          \]
        </li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Hem \(s(t)\)'yi doğru oranlarda çizmek hem de bir sonraki adımda \(T = 1/2\) aralıkla örnek alacağımız \(t = \pm \frac{1}{2}, \pm \frac{3}{2}, \dots\) noktalarının yüksekliğini şimdiden hesaplamak için!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a — Spektrum ve f_g): S(f) = Λ(f) türetimi ve Grenzfrequenz f_g = 1">
      <p>Temel Fourier dönüşüm çiftini sıfırdan hatırlayalım: genişliği \(1\) olan \(\operatorname{rect}(f)\) dikdörtgeninin ters Fourier dönüşümü:</p>
      \[ \int_{-1/2}^{1/2} 1 \cdot e^{j2\pi f t}\,df = \left[\frac{e^{j2\pi f t}}{j2\pi t}\right]_{-1/2}^{1/2} = \frac{e^{j\pi t} - e^{-j\pi t}}{2j \cdot \pi t} = \frac{\sin(\pi t)}{\pi t} = \operatorname{si}(\pi t) \implies \operatorname{si}(\pi t) \;\fcorr\; \operatorname{rect}(f) \]
      <p>Şimdi \(s(t) = \operatorname{si}(\pi t) \cdot \operatorname{si}(\pi t)\) zaman alanında iki sinyalin çarpımıdır. Zaman alanında çarpma, frekans alanında konvolüsyona (\(*\)) dönüşür:</p>
      \[ S(f) = \operatorname{rect}(f) * \operatorname{rect}(f) = \Lambda(f) = \begin{cases} 1 - |f|, & |f| \le 1 \\ 0, & |f| > 1 \end{cases} \]
      <p>\(S(f)\), \(f = 0\) noktasında yüksekliği \(1\), \(f = -1\) ile \(f = +1\) arasında uzanan simetrik bir üçgendir. \(|f| \ge 1\) için \(S(f) = 0\) olduğundan kesim frekansı (<span class="de-term" data-tr="Kesim frekansı">Grenzfrequenz</span>):</p>
      \[ \boxed{f_{\mathrm{g}} = 1} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(\operatorname{rect}(f)\) genişliği \([-\frac{1}{2}, +\frac{1}{2}]\) olduğundan iki özdeş dikdörtgenin konvolüsyon desteği \([-\frac{1}{2}-\frac{1}{2},\; +\frac{1}{2}+\frac{1}{2}] = [-1, +1]\) olur; böylece kesim frekansının tam \(1\) (dikkat: \(\frac{1}{2}\) değil!) olduğu kesinleşir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): r = 2 için s_a(t) ve S_a(f) ifadeleri">
      <p>Örnekleme hızı \(r = 2\) olduğuna göre örnekleme aralığı \(T = \frac{1}{r} = \frac{1}{2}\)'dir (bu tam olarak Nyquist hızı \(r_{\mathrm{N}} = 2f_{\mathrm{g}} = 2 \cdot 1 = 2\)'dir!).</p>
      <p><strong>Zaman alanında örneklenmiş sinyal \(s_{\mathrm{a}}(t)\):</strong></p>
      \[
      \begin{aligned}
      s_{\mathrm{a}}(t) &= \sum_{n=-\infty}^{\infty} s(nT)\,\delta(t - nT) = \sum_{n=-\infty}^{\infty} s\!\left(\frac{n}{2}\right)\,\delta\!\left(t - \frac{n}{2}\right) \\
                        &= \sum_{n=-\infty}^{\infty} \operatorname{si}^2\!\left(\frac{\pi n}{2}\right)\,\delta\!\left(t - \frac{n}{2}\right)
      \end{aligned}
      \]
      <p>Buradaki çok şık özellik: \(n = \pm 2, \pm 4, \pm 6, \dots\) (sıfırdan farklı tüm çift tam sayılar) için \(\frac{\pi n}{2}\) tam \(\pi\) katı olur ve \(\sin(\pi k) = 0\) olduğundan bu noktalardaki Dirac darbelerinin ağırlığı <strong>SIFIR</strong> çıkar! Sadece \(n=0\) (\(t=0\), ağırlık \(1\)) ve tek \(n = \pm 1, \pm 3, \pm 5, \dots\) (\(t = \pm\frac{1}{2}, \pm\frac{3}{2}, \dots\)) noktalarında sıfırdan farklı darbeler kalır.</p>
      <p><strong>Frekans alanında örneklenmiş spektrum \(S_{\mathrm{a}}(f)\):</strong></p>
      \[ S_{\mathrm{a}}(f) = r \sum_{k=-\infty}^{\infty} S(f - kr) = 2 \sum_{k=-\infty}^{\infty} \Lambda(f - 2k) \]
      <p>Her üçgenin tepe yüksekliği \(1\)'den \(r = 2\)'ye çıkar; merkezleri \(f = 0,\, \pm 2,\, \pm 4,\, \dots\) noktalarında, taban uçları ise \(f = \pm 1,\, \pm 3,\, \pm 5,\, \dots\) noktalarında tam uç uca dokunur — <strong>örtüşme (Aliasing) YOK!</strong></p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(S_{\mathrm{a}}(f)\) içindeki \(r = 2\) çarpanını unutmak en yaygın sınav hatalarındandır; üçgenlerin tepe yüksekliğinin \(1\) değil \(2\) olduğunu açıkça gösterdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): s_a(t) içinden ayrık zaman dizisi s(n)'yi çıkar">
      <p>Zaman-ayrık sinyal \(s(n)\), örneklenmiş sürekli sinyal \(s_{\mathrm{a}}(t) = \sum_{n=-\infty}^{\infty} s(nT)\,\delta(t - nT)\) içindeki Dirac darbelerinin <strong>ağırlıkları</strong> olarak tanımlanır:</p>
      \[ \boxed{s(n) = s(nT) = \operatorname{si}^2\!\left(\frac{\pi n}{2}\right)} = \begin{cases} 1, & n = 0 \\ 0, & n \text{ çift ve } n \neq 0 \\ \frac{4}{\pi^2 n^2}, & n \text{ tek} \end{cases} \]
      <p>Örneğin ilk birkaç değer: \(s(0)=1\), \(s(\pm 1) = \frac{4}{\pi^2} \approx 0{,}41\), \(s(\pm 2) = 0\), \(s(\pm 3) = \frac{4}{9\pi^2} \approx 0{,}045\), \(s(\pm 4) = 0\), \(s(\pm 5) = \frac{4}{25\pi^2} \approx 0{,}016\).</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Resmi çözümün kenar notu çok kritik: ayrık dizi \(s(n)\) çizilirken yatay eksen birim aralıklı tam sayı \(n\) (\(\dots, -2, -1, 0, 1, 2, \dots\)) olarak normalize edilir (\(T = 1\) kabul edilir). Fakat \(s(n)\)'den tekrar gerçek sürekli \(s_{\mathrm{a}}(t)\)'yi oluştururken örnekleme hızı \(r = 1/T = 2\) bilgisi mutlaka ayrıca bilinmelidir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (d): H(f) = (1/r) rect(f/2) ile hatasız yeniden oluşturma kontrolü">
      <p>Verilen alçak geçiren filtrenin geçirme aralığını ve kazancını inceleyelim:</p>
      \[ H(f) = \frac{1}{r}\operatorname{rect}\!\left(\frac{f}{2}\right) = \frac{1}{2}\operatorname{rect}\!\left(\frac{f}{2}\right) = \begin{cases} \frac{1}{2}, & |f| < 1 \\ 0, & |f| > 1 \end{cases} \]
      <p>Çünkü \(\left|\frac{f}{2}\right| < \frac{1}{2}\) her iki tarafı \(2\) ile çarpınca \(|f| < 1\) verir! Şimdi \(S_{\mathrm{a}}(f)\) ile \(H(f)\)'yi çarpalım:</p>
      <ul>
        <li>\(|f| < 1\) içinde \(S_{\mathrm{a}}(f)\)'nin yalnızca \(k = 0\) kopyası \(2\Lambda(f)\) sıfırdan farklıdır (\(k = \pm 1\) kopyaları \(|f| \ge 1\) dışında kalır).</li>
        <li>\(|f| = 1\) sınırında hem \(k=0\) hem \(k=\pm 1\) üçgenleri zaten \(0\) değerindedir (hiç sıçrama veya Dirac darbesi yok!).</li>
      </ul>
      \[ G(f) = S_{\mathrm{a}}(f)\cdot H(f) = \left[2\sum_{k=-\infty}^{\infty}\Lambda(f - 2k)\right]\cdot \frac{1}{2}\operatorname{rect}\!\left(\frac{f}{2}\right) = 2 \cdot \frac{1}{2} \cdot \Lambda(f) = \Lambda(f) = S(f) \]
      <p><strong>Cevap:</strong> \(\boxed{\text{EVET, hatasız yeniden oluşturma mümkündür!}}\) (\(S_{\mathrm{a}}(f)\cdot H(f) = S(f)\)).</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Hem filtrenin kesim frekansının tam \(f_{\mathrm{g}} = 1\) olduğunu hem de \(\frac{1}{r} = \frac{1}{2}\) kazancının \(S_{\mathrm{a}}(f)\)'deki \(r = 2\) yüksekliğini birebir \(1\)'e indirdiğini doğruladık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="k4a-svg-4-2" viewBox="0 0 820 300" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.2 Zaman ve Frekans Grafikleri">
      <rect x="6" y="6" width="808" height="288" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Left: Time domain s(t) & s_a(t) -->
      <text x="205" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Zaman Alanı: s(t) = si²(πt) &amp; s_a(t) (r = 2, T = 0,5)</text>
      <line x1="25" y1="220" x2="385" y2="220" stroke="var(--text-muted)" stroke-width="1.5" />
      <polygon points="390,220 381,216 381,224" fill="var(--text-muted)" />
      <line x1="205" y1="48" x2="205" y2="232" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="394" y="224" font-size="11" fill="var(--text-muted)">t</text>
      <!-- scale: 1 unit t = 55 px; 1 unit amp = 145 px (y=220-145=75) -->
      <!-- Continuous si^2(pi t) dashed curve -->
      <path d="M 40,220 Q 67,216 95,220 Q 122,208 150,220 C 165,220 177,161 177.5,161 C 190,120 198,75 205,75 C 212,75 220,120 232.5,161 C 233,161 245,220 260,220 Q 288,208 315,220 Q 343,216 370,220" fill="none" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="5,3" />
      <!-- Dirac arrows at t = 0, +-0.5, +-1.5, +-2.5; dots at +-1, +-2, +-3 -->
      <!-- t=0 (h=1 => y=75) -->
      <line x1="205" y1="220" x2="205" y2="80" stroke="var(--accent-red)" stroke-width="2.6" />
      <polygon points="205,73 200,83 210,83" fill="var(--accent-red)" />
      <text x="213" y="79" font-size="10" font-weight="800" fill="var(--accent-red)">(1)</text>
      <!-- t=+-0.5 (x=205+-27.5=177.5, 232.5; h=0.405 => 59px => y=161) -->
      <line x1="177.5" y1="220" x2="177.5" y2="165" stroke="var(--accent-red)" stroke-width="2.4" />
      <polygon points="177.5,159 173.5,167 181.5,167" fill="var(--accent-red)" />
      <line x1="232.5" y1="220" x2="232.5" y2="165" stroke="var(--accent-red)" stroke-width="2.4" />
      <polygon points="232.5,159 228.5,167 236.5,167" fill="var(--accent-red)" />
      <text x="242" y="160" font-size="9.5" font-weight="700" fill="var(--accent-red)">4/π²≈0,41</text>
      <!-- t=+-1.5 (x=122.5, 287.5; h=0.045 => 10px visible) -->
      <line x1="122.5" y1="220" x2="122.5" y2="208" stroke="var(--accent-red)" stroke-width="2" />
      <polygon points="122.5,203 119.5,209 125.5,209" fill="var(--accent-red)" />
      <line x1="287.5" y1="220" x2="287.5" y2="208" stroke="var(--accent-red)" stroke-width="2" />
      <polygon points="287.5,203 284.5,209 290.5,209" fill="var(--accent-red)" />
      <!-- Zeros at t=+-1, +-2, +-3 -->
      <circle cx="150" cy="220" r="3.5" fill="var(--accent-red)" />
      <circle cx="260" cy="220" r="3.5" fill="var(--accent-red)" />
      <circle cx="95" cy="220" r="3.5" fill="var(--accent-red)" />
      <circle cx="315" cy="220" r="3.5" fill="var(--accent-red)" />
      <!-- Ticks left -->
      <text x="95" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">−2</text>
      <text x="150" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1</text>
      <text x="205" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="260" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="315" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="205" y="266" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">t = ±1, ±2, … (çift n≠0) sıfır; sadece n=0 ve tek n dolu!</text>

      <!-- Divider -->
      <line x1="410" y1="20" x2="410" y2="278" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Right: Frequency domain S(f), S_a(f), H(f) -->
      <text x="615" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-cyan)">Frekans Alanı: S_a(f) = 2∑Λ(f−2k) &amp; TP H(f) = ½ rect(f/2)</text>
      <line x1="435" y1="220" x2="795" y2="220" stroke="var(--text-muted)" stroke-width="1.5" />
      <polygon points="800,220 791,216 791,224" fill="var(--text-muted)" />
      <line x1="615" y1="48" x2="615" y2="232" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="804" y="224" font-size="11" fill="var(--text-muted)">f</text>
      <!-- scale: 1 unit f = 45 px, center 615; height 1 = 68 px, height 2 = 136 px (y=84), height 0.5 = 34 px (y=186) -->
      <!-- k=-1 triangle: center 525 (-2), base 480 (-3) to 570 (-1), peak y=84 -->
      <polygon points="480,220 525,84 570,220" fill="var(--accent-cyan)" fill-opacity="0.18" stroke="var(--accent-cyan)" stroke-width="2" />
      <!-- k=0 triangle S_a: center 615 (0), base 570 (-1) to 660 (+1), peak y=84 -->
      <polygon points="570,220 615,84 660,220" fill="var(--accent-cyan)" fill-opacity="0.28" stroke="var(--accent-cyan)" stroke-width="2.4" />
      <!-- k=+1 triangle: center 705 (+2), base 660 (+1) to 750 (+3), peak y=84 -->
      <polygon points="660,220 705,84 750,220" fill="var(--accent-cyan)" fill-opacity="0.18" stroke="var(--accent-cyan)" stroke-width="2" />
      <!-- Original S(f) = Lambda(f) (height 1 => y=152) -->
      <polygon points="570,220 615,152 660,220" fill="var(--rwth-blue)" fill-opacity="0.28" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="4,2" />
      <!-- TP filter H(f) = 0.5 rect(f/2) => x=570..660, y=186..220 -->
      <rect x="570" y="186" width="90" height="34" fill="var(--accent-green)" fill-opacity="0.20" stroke="var(--accent-green)" stroke-width="2.4" stroke-dasharray="6,3" />

      <!-- Labels right -->
      <text x="615" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">S_a(0) = 2</text>
      <text x="615" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="var(--rwth-blue)">S(0) = 1</text>
      <text x="666" y="198" font-size="10" font-weight="800" fill="var(--accent-green)">H(f) = 1/2</text>
      <text x="480" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">−3</text>
      <text x="525" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">−2</text>
      <text x="570" y="236" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">−1</text>
      <text x="615" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="660" y="236" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">+1</text>
      <text x="705" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">+2</text>
      <text x="750" y="236" text-anchor="middle" font-size="10" fill="var(--text-muted)">+3</text>
      <text x="615" y="266" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">Komşu üçgenler f = ±1'de tam sıfıra iner → Aliasing YOK, S_a·H = S ✓</text>
    </svg>
    <div class="diagram-caption">Şekil 2 (Aufgabe 4.2): Sol tarafta sürekli \(\operatorname{si}^2(\pi t)\) eğrisi ve \(T=0{,}5\) aralıklı Dirac darbeleri; sağ tarafta \(S_{\mathrm{a}}(f)=2\sum\Lambda(f-2k)\) kopyaları, orijinal \(\Lambda(f)\) ve yeşil kesikli alçak geçiren filtre \(H(f) = \frac{1}{2}\operatorname{rect}(f/2)\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Zaman sinyali alanıyla spektrum sıfır noktasını kontrol edelim: \(\int_{-\infty}^{\infty} s(t)\,dt = S(0) = \Lambda(0) = 1\). Ayrıca Parseval teoremiyle \(\int_{-\infty}^{\infty} \operatorname{si}^2(\pi t)\,dt = \int_{-\infty}^{\infty} |\operatorname{rect}(f)|^2\,df = 1\) ✓! Ayrık dizide toplam kontrolü: \(\sum_{n=-\infty}^{\infty} s(n) = 1 + 2\sum_{m=0}^{\infty}\frac{4}{\pi^2(2m+1)^2} = 1 + \frac{8}{\pi^2}\cdot\frac{\pi^2}{8} = 2 = S_{\mathrm{a}}(0)\) ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(\operatorname{rect}(f/2)\) Genişliği 2'dir, Kesim Frekansı 1'dir!</div>
    <p>Öğrenciler \(\operatorname{rect}\!\left(\frac{f}{2}\right)\) görünce sıkça “\(f_{\mathrm{g}} = 2\)” sanır — <strong>YANLIŞ!</strong> \(\operatorname{rect}(x)\) \([-1/2, +1/2]\) aralığında tanımlı olduğundan, \(\operatorname{rect}\!\left(\frac{f}{B}\right)\) toplam genişliği \(B\), tek yanlı kesim frekansı ise \(f_{\mathrm{g}} = \frac{B}{2}\) olan penceredir! Burada \(B = 2 \implies f_{\mathrm{g}} = 1\).</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.3                                                            -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-3">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.3 — Kosinüs Örnekleme ve Üçgen Aliasing Eğrisi \(f_A(F)\)</div>
    <span class="page-ref">Kitap S. 11 (PDF S. 17) • Çözüm S. 41 (PDF S. 47)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> \(s(t) = \cos(2\pi F t)\) sinyali \(r = 1\) örnekleme hızıyla (<span class="de-term" data-tr="Örnekleme hızı">Abtastrate</span>) örneklenmekte ve kesim frekansı \(f_{\mathrm{g}} = \frac{1}{2}\) olan ideal bir alçak geçiren filtre (<span class="de-term" data-tr="İdeal alçak geçiren filtre">idealer Tiefpass</span>) ile interpole edilmektedir. Çıkışta tekrar kosinüs biçimli bir sinyal göründüğünü gösteriniz ve bu sinyalin frekansı \(f_A\)'yı \(F\)'nin bir fonksiyonu olarak çiziniz (<span class="de-term" data-tr="Spektral örtüşme / sahte frekans katlanması">Aliasing</span>).</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Akordeon Gibi Katlanan Frekans Ekseninde Dönüşen Tekerlek</div>
    <p>Saniyede yalnızca \(r = 1\) fotoğraf çekiyorsun (\(T = 1\,\mathrm{s}\)). Bir çark saniyede \(F = 0{,}2\) tur atıyorsa onu doğru görürsün (\(f_A = 0{,}2\)). Saniyede tam \(F = 1\) tur atıyorsa her fotoğraf çektiğinde tekerlek <strong>aynı noktada duruyormuş gibi</strong> görünür (\(f_A = 0\), DC sabit!). Saniyede \(F = 0{,}8\) tur atıyorsa her fotoğrafta \(0{,}2\) tur geriye gitmiş gibi görünür — kosinüs çift fonksiyon (\(\cos(-\alpha) = \cos(\alpha)\)) olduğundan gözümüz onu \(f_A = 0{,}2\) frekanslı kosinüs olarak okur! Frekans yükseldikçe çıkış frekansı \(0\) ile \(0{,}5\) arasında zikzak (üçgen) çizer.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 5</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Sistem denklemini hem zaman hem frekans alanında yaz">
      <p>Örnekleme hızı \(r = 1 \implies\) örnekleme aralığı \(T = \frac{1}{r} = 1\). Kesim frekansı \(f_{\mathrm{g}} = \frac{1}{2}\) ve geçirme kazancı \(T = 1\) olan ideal alçak geçiren filtre:</p>
      \[ H(f) = T\operatorname{rect}\!\left(\frac{f}{2f_{\mathrm{g}}}\right) = 1 \cdot \operatorname{rect}\!\left(\frac{f}{2 \cdot \frac{1}{2}}\right) = \operatorname{rect}(f) = \begin{cases} 1, & |f| < \frac{1}{2} \\ 0, & |f| > \frac{1}{2} \end{cases} \]
      <p>Zaman alanında çıkış sinyali \(g(t)\), örneklenmiş sinyalin filtrenin dürtü yanıtı \(h(t)\) ile konvolüsyonudur:</p>
      \[ g(t) = \left\{\cos(2\pi F t)\cdot \sum_{n=-\infty}^{\infty} \delta(t - n)\right\} * h(t) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Önce örnekleme (zaman çarpma), sonra alçak geçiren interpolasyon (zaman konvolüsyon) zincirini tek satırda kurduk; böylece Fourier dönüşümünde her işlem kolayca çevrilecek.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Frekans spektrumu S_a(f) ve filtre çıkışı G(f)">
      <p>Euler formülüyle \(\cos(2\pi F t) = \frac{1}{2}e^{j2\pi F t} + \frac{1}{2}e^{-j2\pi F t}\) yazılır; her üstel fonksiyon frekansta tek bir Dirac darbesi verir:</p>
      \[ S(f) = \frac{1}{2}\big[\delta(f + F) + \delta(f - F)\big] \]
      <p>\(r = 1\) hızıyla örnekleme, \(S(f)\)'yi \(\sum_{k=-\infty}^{\infty}\delta(f - k)\) ile konvolüsyona sokar ve ardından \(\operatorname{rect}(f)\) ile çarparız:</p>
      \[
      \begin{aligned}
      S_{\mathrm{a}}(f) &= \frac{1}{2}\big[\delta(f + F) + \delta(f - F)\big] * \sum_{k=-\infty}^{\infty}\delta(f - k) \\
                        &= \frac{1}{2}\sum_{k=-\infty}^{\infty}\Big[\delta(f - k + F) + \delta(f - k - F)\Big] \\
      G(f)              &= S_{\mathrm{a}}(f) \cdot \operatorname{rect}(f)
      \end{aligned}
      \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(S_{\mathrm{a}}(f)\) iki sonsuz Dirac tarak ailesinden oluşur: biri \(f = k - F\) konumlarında, diğeri \(f = k + F\) konumlarında (\(k \in \mathbb{Z}\)). Şimdi bunlardan hangilerinin \(\left(-\frac{1}{2},\, +\frac{1}{2}\right)\) penceresine girdiğine bakacağız!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Pencere içine düşen simetrik çifti bul → çıkış daima kosinüstür!">
      <p>Herhangi bir \(F \ge 0\) için, \(F\) sayısına en yakın tam sayıyı \(k_0 \in \{0, 1, 2, \dots\}\) seçelim. Bu durumda \(F\) ile \(k_0\) arasındaki uzaklık en fazla \(\frac{1}{2}\)'dir: \(|k_0 - F| < \frac{1}{2}\) (sınır noktaları olan yarı-tam sayılar hariç).</p>
      <ul>
        <li>\(k = +k_0\) için birinci ailedeki darbe: \(f_1 = k_0 - F\). Uzaklığı \(|f_1| = |k_0 - F| < \frac{1}{2} \implies\) <strong>PENCERE İÇİNDE!</strong></li>
        <li>\(k = -k_0\) için ikinci ailedeki darbe: \(f_2 = -k_0 + F = -(k_0 - F)\). Uzaklığı \(|f_2| = |k_0 - F| < \frac{1}{2} \implies\) <strong>PENCERE İÇİNDE!</strong></li>
        <li>Diğer tüm \(k \neq \pm k_0\) değerleri için en az \(1 - \frac{1}{2} = \frac{1}{2}\) uzaklık aşıldığından pencerenin <strong>DIŞINDA</strong> kalır.</li>
      </ul>
      <p>Böylece çıkış spektrumu her zaman ağırlıkları \(\frac{1}{2}\) olan <strong>simetrik bir Dirac çifti</strong> olur:</p>
      \[ G(f) = \frac{1}{2}\Big[\delta\big(f - |k_0 - F|\big) + \delta\big(f + |k_0 - F|\big)\Big] \]
      <p>Ters Fourier dönüşümü (\(\frac{1}{2}[\delta(f-f_A)+\delta(f+f_A)] \rcorr \cos(2\pi f_A t)\)) ile:</p>
      \[ \boxed{g(t) = \cos\big(2\pi |k_0 - F|\,t\big) = \cos(2\pi f_A t), \qquad f_A(F) = |k_0 - F|} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(f_1\) ve \(f_2 = -f_1\) darbelerinin her zaman tam simetrik ve eşit ağırlıklı (\(\frac{1}{2}\)) olması, çıkışın sinüs veya faz kaymalı bir sinyal değil <strong>daima sıfır fazlı bir kosinüs</strong> olacağını tek darbede ispatlar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: Bölgelere göre f_A(F) fonksiyonunu tek tek aç (F ≥ 0)">
      <ul>
        <li><strong>Bölge 1 (\(0 \le F < \frac{1}{2}\), \(k_0 = 0\)):</strong> \(g(t) = \cos(2\pi F t) \implies f_A(F) = F\) (doğrusal yükselir: \(0 \to \frac{1}{2}\), Aliasing YOK!).</li>
        <li><strong>Bölge 2 (\(\frac{1}{2} \le F < \frac{3}{2}\), \(k_0 = 1\)):</strong> \(g(t) = \cos(2\pi |1 - F| t) \implies f_A(F) = |1 - F|\):
          <ul>
            <li>\(\frac{1}{2} \le F \le 1\): \(f_A(F) = 1 - F\) (\(\frac{1}{2}\)'den \(0\)'a iner; \(F = 1\)'de \(f_A = 0\) yani sabit DC \(g(t) = 1\)!).</li>
            <li>\(1 \le F < \frac{3}{2}\): \(f_A(F) = F - 1\) (\(0\)'dan tekrar \(\frac{1}{2}\)'ye çıkar).</li>
          </ul>
        </li>
        <li><strong>Bölge 3 (\(\frac{3}{2} \le F < \frac{5}{2}\), \(k_0 = 2\)):</strong> \(g(t) = \cos(2\pi |2 - F| t) \implies f_A(F) = |2 - F|\).</li>
        <li><strong>Genel Bölge (\(k_0 - \frac{1}{2} \le F < k_0 + \frac{1}{2}\)):</strong> \(f_A(F) = |k_0 - F|\), yani \(1\)-periyodik, yüksekliği \(\frac{1}{2}\) olan bir <strong>üçgen (testere) dalga</strong>!</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Resmi çözümün S. 41'de verdiği aralık parçalarını tek tek açarak, \(F = 1, 2, 3, \dots\) noktalarında neden \(f_A = 0\) olduğunu ve \(F = \frac{1}{2}, \frac{3}{2}, \frac{5}{2}, \dots\) noktalarında neden tepe \(\frac{1}{2}\)'ye ulaşıldığını somutlaştırdık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5: Özel sınır noktalarını kontrol et (F = 1 ve F = 0,7)">
      <ul>
        <li><strong>\(F = 1\) (Tam sayı frekans):</strong> Örnek değerleri \(s(n) = \cos(2\pi \cdot 1 \cdot n) = 1\) her \(n\) için! Filtre çıkışı \(g(t) = 1 = \cos(2\pi \cdot 0 \cdot t) \implies f_A(1) = 0\). Spektrumda \(k=+1\) ve \(k=-1\) darbeleri tam \(f=0\)'da birleşip \(\frac{1}{2}\delta(f)+\frac{1}{2}\delta(f) = \delta(f)\) verir!</li>
        <li><strong>\(F = 0{,}7\) (Katlanma örneği):</strong> \(k_0 = 1 \implies f_A(0{,}7) = |1 - 0{,}7| = 0{,}3\). Gerçekten \(\cos(2\pi \cdot 0{,}7\, n) = \cos(2\pi n - 2\pi \cdot 0{,}3\, n) = \cos(-2\pi \cdot 0{,}3\, n) = \cos(2\pi \cdot 0{,}3\, n)\) — örnek değerleri birebir aynıdır!</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Frekans alanından bulduğumuz üçgen eğriyi doğrudan zaman örnekleri \(s(n) = \cos(2\pi F n)\) ile teyit ettik; iki dünya birbiriyle %100 örtüşüyor.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="k4a-svg-4-3" viewBox="0 0 820 310" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.3 Örneklenmiş Kosinüs Spektrumu ve Üçgen Aliasing Eğrisi">
      <rect x="6" y="6" width="808" height="298" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Top panel: S_a(f) with rect(f) for example F=0.3 -->
      <text x="26" y="28" font-size="12" font-weight="800" fill="var(--rwth-blue)">1) Örneklenmiş Kosinüs Spektrumu S_a(f) (r = 1) ve Alçak Geçiren Pencere H(f) = rect(f)</text>
      <line x1="40" y1="114" x2="785" y2="114" stroke="var(--text-muted)" stroke-width="1.5" />
      <polygon points="790,114 781,110 781,118" fill="var(--text-muted)" />
      <line x1="410" y1="40" x2="410" y2="122" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="794" y="118" font-size="11" fill="var(--text-muted)">f</text>
      <!-- scale top: 1 unit = 160 px, center 410 -->
      <!-- rect(f) window: -0.5 to +0.5 => 330..490 -->
      <rect x="330" y="54" width="160" height="60" fill="var(--accent-green)" fill-opacity="0.14" stroke="var(--accent-green)" stroke-width="2.2" stroke-dasharray="6,3" />
      <text x="410" y="49" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--accent-green)">H(f) = rect(f)  [−½, +½]</text>
      <!-- Example F = 0.28 => 45 px from integer centers: k=-1 (250), k=0 (410), k=+1 (570), k=+2 (730), k=-2 (90) -->
      <!-- k=0: +-F => 365, 455 -->
      <line x1="365" y1="114" x2="365" y2="66" stroke="var(--accent-red)" stroke-width="2.5" /><polygon points="365,60 361,68 369,68" fill="var(--accent-red)" />
      <line x1="455" y1="114" x2="455" y2="66" stroke="var(--accent-red)" stroke-width="2.5" /><polygon points="455,60 451,68 459,68" fill="var(--accent-red)" />
      <!-- k=+1: 1-F (525), 1+F (615) -->
      <line x1="525" y1="114" x2="525" y2="66" stroke="var(--rwth-blue)" stroke-width="2.2" /><polygon points="525,60 521,68 529,68" fill="var(--rwth-blue)" />
      <line x1="615" y1="114" x2="615" y2="66" stroke="var(--rwth-blue)" stroke-width="2.2" /><polygon points="615,60 611,68 619,68" fill="var(--rwth-blue)" />
      <!-- k=-1: -1-F (205), -1+F (295) -->
      <line x1="205" y1="114" x2="205" y2="66" stroke="var(--rwth-blue)" stroke-width="2.2" /><polygon points="205,60 201,68 209,68" fill="var(--rwth-blue)" />
      <line x1="295" y1="114" x2="295" y2="66" stroke="var(--rwth-blue)" stroke-width="2.2" /><polygon points="295,60 291,68 299,68" fill="var(--rwth-blue)" />
      <!-- k=+2: 2-F (685) -->
      <line x1="685" y1="114" x2="685" y2="66" stroke="var(--accent-cyan)" stroke-width="2" /><polygon points="685,60 681,68 689,68" fill="var(--accent-cyan)" />
      <!-- k=-2: -2+F (135) -->
      <line x1="135" y1="114" x2="135" y2="66" stroke="var(--accent-cyan)" stroke-width="2" /><polygon points="135,60 131,68 139,68" fill="var(--accent-cyan)" />
      <!-- Labels top -->
      <text x="250" y="130" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">−1</text>
      <text x="330" y="130" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--accent-green)">−½</text>
      <text x="365" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">−F</text>
      <text x="410" y="130" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">0</text>
      <text x="455" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">+F</text>
      <text x="490" y="130" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--accent-green)">+½</text>
      <text x="525" y="130" text-anchor="middle" font-size="9.5" fill="var(--rwth-blue)">1−F</text>
      <text x="570" y="130" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">1</text>
      <text x="615" y="130" text-anchor="middle" font-size="9.5" fill="var(--rwth-blue)">1+F</text>
      <text x="730" y="130" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">2</text>

      <!-- Bottom panel: Triangular Aliasing Curve f_A(F) -->
      <text x="26" y="160" font-size="12" font-weight="800" fill="var(--accent-purple)">2) Çıkış Frekansı f_A(F) — 1-Periyodik Üçgen Aliasing Eğrisi (r = 1, f_g = ½)</text>
      <line x1="65" y1="264" x2="775" y2="264" stroke="var(--text-muted)" stroke-width="1.6" />
      <polygon points="780,264 771,260 771,268" fill="var(--text-muted)" />
      <line x1="75" y1="172" x2="75" y2="272" stroke="var(--text-muted)" stroke-width="1.6" />
      <text x="786" y="268" font-size="11.5" font-weight="700" fill="var(--text-muted)">F</text>
      <text x="48" y="178" font-size="11" font-weight="700" fill="var(--accent-purple)">f_A(F)</text>
      <!-- dashed ceiling at f_A = 0.5 (y=194) -->
      <line x1="70" y1="194" x2="760" y2="194" stroke="var(--border)" stroke-dasharray="5,4" />
      <text x="64" y="198" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-purple)">½</text>
      <text x="64" y="268" text-anchor="end" font-size="10.5" fill="var(--text-muted)">0</text>
      <!-- scale F: 0 at 75, 0.5 step = 105 px => 0.5:180, 1:285, 1.5:390, 2:495, 2.5:600, 3:705 -->
      <!-- Aliasing-free shaded zone 0..0.5 -->
      <rect x="75" y="194" width="105" height="70" fill="var(--accent-green)" fill-opacity="0.10" />
      <text x="127" y="256" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--accent-green)">Aliasing YOK</text>
      <!-- Triangular polyline -->
      <polyline points="75,264 180,194 285,264 390,194 495,264 600,194 705,264 745,237" fill="none" stroke="var(--accent-purple)" stroke-width="3" />
      <!-- Example point F=0.7 => x=75 + 0.7*210 = 222, f_A=0.3 => y=264 - 0.6*70 = 222 -->
      <line x1="222" y1="264" x2="222" y2="222" stroke="var(--accent-red)" stroke-dasharray="3,3" stroke-width="1.6" />
      <circle cx="222" cy="222" r="5" fill="var(--accent-red)" />
      <text x="230" y="216" font-size="9.8" font-weight="800" fill="var(--accent-red)">F=0,7 → f_A=0,3</text>
      <!-- DC markers at F=1, 2, 3 -->
      <circle cx="285" cy="264" r="4" fill="var(--rwth-blue)" />
      <circle cx="495" cy="264" r="4" fill="var(--rwth-blue)" />
      <circle cx="705" cy="264" r="4" fill="var(--rwth-blue)" />
      <text x="285" y="294" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--rwth-blue)">DC!</text>
      <text x="495" y="294" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--rwth-blue)">DC!</text>
      <!-- F ticks -->
      <text x="75" y="280" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">0</text>
      <text x="180" y="280" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--accent-green)">½</text>
      <text x="285" y="280" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">1</text>
      <text x="390" y="280" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">3/2</text>
      <text x="495" y="280" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">2</text>
      <text x="600" y="280" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">5/2</text>
      <text x="705" y="280" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">3</text>
    </svg>
    <div class="diagram-caption">Şekil 3 (Aufgabe 4.3): \(F\) değeri \(0{,}5\)'i aştığı anda \(k = \pm 1\) kopyaları pencereye girer ve çıkış frekansı \(f_A(F)\) geri dönerek \(0\) ile \(\frac{1}{2}\) arasında periyodik üçgen dalga çizer.</div>
  </div>

  <p style="margin:10px 0"><button type="button" class="step-btn primary" onclick="goKguSec('sec-k-labs-quiz','klab-aliasing-curve');return false">🧪 Bu Eğriyi Canlı Lab K2’de Sürgüyle Dene ▶</button></p>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Çıkış filtresi \(|f| < \frac{1}{2}\) aralığını geçirdiği için çıkış frekansı \(f_A(F)\) hiçbir koşulda \(\frac{1}{2}\)'yi aşamaz ve fiziksel bir frekans olarak \(0\)'ın altına inemez: \(0 \le f_A(F) \le \frac{1}{2}\) ✓! Ayrıca \(F\)'yi \(1\) artırmak örneklerde \(\cos(2\pi(F+1)n) = \cos(2\pi Fn + 2\pi n) = \cos(2\pi Fn)\) yaptığından \(f_A(F+1) = f_A(F)\) periyodikliği zorunludur ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Testere Dişi (Sawtooth) Değil, Üçgen (Dreieck)!</div>
    <p>Eğer kompleks üstel \(e^{j2\pi Ft}\) örnekleseydik, frekans \(+\frac{1}{2}\)'den \(-\frac{1}{2}\)'ye sıçrardı (testere dişi). Ama gerçel \(\cos(2\pi F t)\) <strong>çift fonksiyon</strong> olduğu için negatif frekans \(f = -(1-F)\) ile pozitif frekans \(f = +(1-F)\) aynı kosinüsü üretir; dolayısıyla eğri \(F = \frac{1}{2}\)'den sonra aşağı doğru <strong>simetrik olarak iner</strong> (üçgen şekli)!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.4                                                            -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-4">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.4 — İki Bant-Sınırlı Sinyalin Çarpımının Örneklenmesi (\(f_{\mathrm{g}} = f_1 + f_2\))</div>
    <span class="page-ref">Kitap S. 11 (PDF S. 17, Abb. 4.1) • Çözüm S. 42 (PDF S. 48)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Abb. 4.1'deki sistemde iki sinyal \(s_1(t)\) ve \(s_2(t)\) çarpılmaktadır. Çarpım sinyali (<span class="de-term" data-tr="Çarpım sinyali">Produktsignal</span>) \(w(t) = s_1(t)\cdot s_2(t)\), örnekleme aralığı \(T\) olan bir Dirac darbe dizisi \(p(t) = \sum_{n=-\infty}^{\infty}\delta(t - nT)\) ile ideal olarak örneklenmektedir. Sinyaller sırasıyla \(f_1\) ve \(f_2\) frekanslarına bant-sınırlıdır (<span class="de-term" data-tr="Bant-sınırlı — belirli bir frekansın üstünde spektrumu sıfır olan">bandbegrenzt</span>). \(w(t)\) sinyalinin \(w_{\mathrm{a}}(t)\)'den ideal alçak geçiren filtreleme ile hâlâ geri kazanılabileceği <strong>en büyük</strong> örnekleme aralığı \(T\)'yi bulunuz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki Dalgayı Çarpmak Daha Hızlı Titreşim Doğurur!</div>
    <p>İki kosinüsü çarpınca ne olur? Trigonometride \(\cos(2\pi f_1 t)\cdot \cos(2\pi f_2 t) = \frac{1}{2}\cos(2\pi(f_1+f_2)t) + \frac{1}{2}\cos(2\pi(f_1-f_2)t)\) çıkar! Gördüğün gibi girişlerin biri en fazla \(f_1\), diğeri en fazla \(f_2\) hızında titreşirken, çarpımları <strong>\(f_1 + f_2\)</strong> frekansına kadar yeni, daha hızlı titreşimler üretir! Daha hızlı titreşen bir sinyali yakalamak için de fotoğraf çekme aralığını (\(T\)) küçültmek, yani daha sık örnek almak zorundayız.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Çarpım sinyali w(t)'nin Fourier dönüşümünü konvolüsyon olarak yaz">
      <p>Sistemin ilk bloğu iki sinyali zaman alanında çarpar:</p>
      \[ w(t) = s_1(t) \cdot s_2(t) \]
      <p>Fourier dönüşümünün çarpma teoremi (<span class="de-term" data-tr="Çarpma teoremi — zaman alanında çarpma, frekans alanında konvolüsyona eşdeğerdir">Multiplikationssatz</span>) gereğince:</p>
      \[ w(t) = s_1(t)\cdot s_2(t) \;\fcorr\; W(f) = S_1(f) * S_2(f) = \int_{-\infty}^{\infty} S_1(\nu)\, S_2(f - \nu)\,d\nu \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Örnekleme bloğunun girişine giren sinyal \(s_1\) veya \(s_2\) değil, çarpım sinyali \(w(t)\)'dir. Dolayısıyla Nyquist koşulunu \(W(f)\)'nin bant genişliğine göre kurmalıyız.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Konvolüsyonun destek aralığı kuralı ile W(f)'nin yeni kesim frekansı f_g'yi bul">
      <p>Verilen bant sınırlamaları:</p>
      <ul>
        <li>\(S_1(\nu) \neq 0\) yalnızca \(-f_1 \le \nu \le +f_1\) aralığında,</li>
        <li>\(S_2(f - \nu) \neq 0\) yalnızca \(-f_2 \le f - \nu \le +f_2\) aralığında.</li>
      </ul>
      <p>İntegralin sıfırdan farklı olabilmesi için her iki şartı aynı anda sağlayan en az bir \(\nu\) bulunmalıdır. İki eşitsizliği taraf tarafa toplarsak \(\nu\) sadeleşir:</p>
      \[ (-f_1) + (-f_2) \;\le\; \nu + (f - \nu) \;\le\; (+f_1) + (+f_2) \implies -(f_1 + f_2) \le f \le +(f_1 + f_2) \]
      <p>Yani \(|f| > f_1 + f_2\) için kesinlikle \(W(f) = 0\)'dır. Çarpım sinyalinin yeni kesim frekansı:</p>
      \[ \boxed{f_{\mathrm{g}} = f_1 + f_2} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Konvolüsyon destek aralığı kuralını (\([a,b] * [c,d] \subseteq [a+c,\, b+d]\)) iki eşitsizliği toplayarak sıfırdan ispatladık; artık “neden toplandı?” sorusu kalmadı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Nyquist örnekleme teoremini uygula ve T_max değerini çek">
      <p>\(w(t)\)'nin ideal örnekleme sonrası \(W_{\mathrm{a}}(f) = \frac{1}{T}\sum_{k=-\infty}^{\infty} W(f - k/T)\) spektrumunda kopyaların örtüşmemesi için örnekleme hızı \(r = \frac{1}{T}\) en az Nyquist hızı \(2f_{\mathrm{g}}\) kadar olmalıdır:</p>
      \[ r = \frac{1}{T} \ge 2f_{\mathrm{g}} = 2(f_1 + f_2) = 2f_1 + 2f_2 \]
      <p>Her iki taraf pozitif olduğundan çarpmaya göre tersini alırken eşitsizlik yön değiştirir:</p>
      \[ T \le \frac{1}{2f_{\mathrm{g}}} = \frac{1}{2f_1 + 2f_2} \]
      <p>Dolayısıyla hatasız geri kazanım sağlayan <strong>en büyük</strong> örnekleme aralığı:</p>
      \[ \boxed{T_{\max} = \frac{1}{2(f_1 + f_2)} = \frac{1}{2f_1 + 2f_2}} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(r\) ne kadar büyükse \(T = 1/r\) o kadar küçüktür; bu yüzden “en küçük hız \(r_{\min}\)” sorusu “en büyük zaman aralığı \(T_{\max}\)” sorusuyla birebir eşdeğerdir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: İdeal alçak geçiren geri kazanım filtresiyle doğrulama">
      <p>\(T \le \frac{1}{2(f_1+f_2)}\) seçildiğinde \(k=0\) kopyası \([-(f_1+f_2),\, +(f_1+f_2)]\) içinde, \(k = +1\) kopyası ise en yakın \([\frac{1}{T}-(f_1+f_2),\, \dots] \ge +(f_1+f_2)\) konumunda kalır. Kesim frekansı \(f_{\mathrm{g}} = f_1 + f_2\) ve kazancı \(T\) olan ideal alçak geçiren filtre \(H(f) = T\operatorname{rect}\!\left(\frac{f}{2(f_1+f_2)}\right)\) uygulandığında \(W_{\mathrm{a}}(f)\cdot H(f) = W(f) \rcorr w(t)\) hatasız elde edilir.</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Resmi çözümün parantez içinde belirttiği “spektrum \(W_{\mathrm{a}}(f)\)'de örtüşme yok” şartının \(H(f)\) ile doğrudan geri kazanıma bağlandığını teyit ettik.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="k4a-svg-4-4" viewBox="0 0 820 230" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.4 Abb 4.1 Blok Diyagramı ve Spektrum Genişlemesi">
      <rect x="6" y="6" width="808" height="218" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Left: Abb. 4.1 Block diagram -->
      <text x="200" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Abb. 4.1: Çarpım ve Örnekleme Sistemi</text>
      <!-- s1 input -->
      <text x="28" y="99" font-size="11.5" font-weight="700" fill="var(--text)">s₁(t)</text>
      <line x1="60" y1="95" x2="112" y2="95" stroke="var(--rwth-blue)" stroke-width="2" />
      <polygon points="116,95 108,91 108,99" fill="var(--rwth-blue)" />
      <!-- s2 input -->
      <text x="132" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-cyan)">s₂(t)</text>
      <line x1="132" y1="54" x2="132" y2="75" stroke="var(--accent-cyan)" stroke-width="2" />
      <polygon points="132,79 128,71 136,71" fill="var(--accent-cyan)" />
      <!-- Multiplier 1 -->
      <circle cx="132" cy="95" r="16" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="132" y="100" text-anchor="middle" font-size="16" font-weight="800" fill="var(--rwth-blue)">×</text>
      <!-- w(t) arrow -->
      <line x1="148" y1="95" x2="238" y2="95" stroke="var(--accent-purple)" stroke-width="2.2" />
      <polygon points="242,95 234,91 234,99" fill="var(--accent-purple)" />
      <text x="195" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">w(t)</text>
      <!-- p(t) Dirac comb input -->
      <line x1="258" y1="158" x2="258" y2="115" stroke="var(--accent-amber)" stroke-width="2" />
      <polygon points="258,111 254,119 262,119" fill="var(--accent-amber)" />
      <text x="258" y="175" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">p(t) = ∑ δ(t − nT)</text>
      <!-- Multiplier 2 (sampler) -->
      <circle cx="258" cy="95" r="16" fill="var(--surface)" stroke="var(--accent-amber)" stroke-width="2.2" />
      <text x="258" y="100" text-anchor="middle" font-size="16" font-weight="800" fill="var(--accent-amber)">×</text>
      <!-- w_a(t) output -->
      <line x1="274" y1="95" x2="342" y2="95" stroke="var(--accent-green)" stroke-width="2.2" />
      <polygon points="346,95 338,91 338,99" fill="var(--accent-green)" />
      <text x="366" y="99" font-size="11.5" font-weight="800" fill="var(--accent-green)">w_a(t)</text>
      <text x="200" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">w(t) = s₁(t)·s₂(t) → W(f) = S₁(f) * S₂(f)</text>

      <!-- Divider -->
      <line x1="412" y1="20" x2="412" y2="212" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Right: Spectra S1, S2 and broadened W(f) -->
      <text x="615" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">Frekans Alanı: Konvolüsyon Bandı Genişletir!</text>
      <!-- S1 mini -->
      <line x1="435" y1="92" x2="575" y2="92" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="505" y1="50" x2="505" y2="96" stroke="var(--text-muted)" stroke-width="1.2" />
      <path d="M 472,92 Q 505,46 538,92 Z" fill="var(--rwth-blue)" fill-opacity="0.25" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="505" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">S₁(f)</text>
      <text x="472" y="105" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−f₁</text>
      <text x="538" y="105" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+f₁</text>

      <!-- asterisk -->
      <text x="605" y="82" text-anchor="middle" font-size="22" font-weight="900" fill="var(--accent-purple)">*</text>

      <!-- S2 mini -->
      <line x1="635" y1="92" x2="795" y2="92" stroke="var(--text-muted)" stroke-width="1.3" />
      <line x1="715" y1="50" x2="715" y2="96" stroke="var(--text-muted)" stroke-width="1.2" />
      <path d="M 665,92 Q 715,50 765,92 Z" fill="var(--accent-cyan)" fill-opacity="0.25" stroke="var(--accent-cyan)" stroke-width="2" />
      <text x="715" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">S₂(f)</text>
      <text x="665" y="105" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−f₂</text>
      <text x="765" y="105" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+f₂</text>

      <!-- W(f) broadened -->
      <line x1="460" y1="186" x2="770" y2="186" stroke="var(--text-muted)" stroke-width="1.4" />
      <line x1="615" y1="126" x2="615" y2="192" stroke="var(--text-muted)" stroke-width="1.3" />
      <path d="M 522,186 Q 615,112 708,186 Z" fill="var(--accent-purple)" fill-opacity="0.25" stroke="var(--accent-purple)" stroke-width="2.4" />
      <text x="615" y="123" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">W(f) = S₁(f) * S₂(f)</text>
      <text x="522" y="201" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">−(f₁ + f₂)</text>
      <text x="708" y="201" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">+(f₁ + f₂)</text>
      <text x="615" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-green)">r ≥ 2(f₁ + f₂)  ⇒  T_max = 1 / (2f₁ + 2f₂)</text>
    </svg>
    <div class="diagram-caption">Şekil 4 (Aufgabe 4.4): Abb. 4.1 sistemi ve frekansta konvolüsyonun destek aralığını \([-(f_1+f_2),\, +(f_1+f_2)]\) genişliğine çıkarması.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Özel bir durum deneyelim: \(s_1(t) = s_2(t) = \operatorname{si}(\pi t)\) (\(f_1 = f_2 = \frac{1}{2}\)). O hâlde çarpım \(w(t) = \operatorname{si}^2(\pi t)\) olur — yani tam Aufgabe 4.2'deki sinyal! Formülümüz \(f_{\mathrm{g}} = \frac{1}{2} + \frac{1}{2} = 1\) ve \(T_{\max} = \frac{1}{2 \cdot 1} = \frac{1}{2}\) (\(r = 2\)) veriyor; Aufgabe 4.2 ile birebir örtüşüyor ✓! Birim kontrolü: \(f_1, f_2\) \(\mathrm{Hz} = \mathrm{s}^{-1}\) ise \(T_{\max} = \frac{1}{2f_1+2f_2}\) birimi \(\mathrm{s}\) ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(s^2(t)\) Karesini Alınca Bant Genişliği 2 Katına Çıkar!</div>
    <p>Sınavda bazen tek bir sinyal \(s(t)\) (kesim frekansı \(f_1\)) verilip \(w(t) = s^2(t)\) veya \(s^3(t)\) sorulur. Aynı formülle: \(s^2(t) \implies f_{\mathrm{g}} = 2f_1\), \(s^3(t) \implies f_{\mathrm{g}} = 3f_1\), yani \(n\)-inci kuvvet bant genişliğini \(n\) katına çıkarır!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.5                                                            -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-5">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.5 — İki Bant-Sınırlı Sinyalin Konvolüsyonunun Örneklenmesi (\(f_{\mathrm{g}} = \min(f_{\mathrm{g}1}, f_{\mathrm{g}2})\))</div>
    <span class="page-ref">Kitap S. 11 (PDF S. 17) • Çözüm S. 42 (PDF S. 48)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> \(g(t)\) sinyali, iki bant-sınırlı sinyal \(s_1(t)\) ve \(s_2(t)\)'nin konvolüsyon çarpımıdır (<span class="de-term" data-tr="Konvolüsyon sonucu / ürünü">Faltungsprodukt</span>): \(g(t) = s_1(t) * s_2(t)\). \(|f| \ge 500\) için \(S_1(f) = 0\) ve \(|f| \ge 1000\) için \(S_2(f) = 0\) geçerlidir. \(g(t)\), örnekleme aralığı \(T\) olan bir Dirac darbe dizisi ile ideal olarak örneklenmektedir. \(g(t)\)'nin \(g_{\mathrm{a}}(t)\)'den ideal alçak geçiren filtreleme ile hâlâ geri kazanılabileceği örnekleme aralıkları \(T\)'yi belirleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki Süzgeçten Geçen Su — Daha Dar Olan Belirler!</div>
    <p>Zaman alanında konvolüsyon \(s_1(t) * s_2(t)\), bir sinyali diğerini dürtü yanıtı kabul eden bir filtreden geçirmek gibidir! Frekans alanında bu işlem <strong>noktasal çarpma</strong> \(S_1(f)\cdot S_2(f)\) olur. Bir çarpım işleminde çarpanlardan biri \(0\) olduğu anda sonuç \(0\)'dır: \(500\) frekansının üstünde \(S_1(f) = 0\) olduğu için, \(S_2(f)\) \(1000\)'e kadar dolu olsa bile \(500\) ile \(1000\) arası \(0\) ile çarpılıp tamamen silinir! Yani konvolüsyon bandı <strong>daraltır</strong> (minimumunu alır).</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: Konvolüsyon teoremi ile G(f) spektrumunu yaz">
      <p>Fourier dönüşümünün konvolüsyon teoremi (<span class="de-term" data-tr="Konvolüsyon teoremi — zaman alanında konvolüsyon, frekans alanında noktasal çarpmadır">Faltungssatz</span>) gereği:</p>
      \[ g(t) = s_1(t) * s_2(t) \;\fcorr\; G(f) = S_1(f) \cdot S_2(f) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Aufgabe 4.4'ün tam tersi buradadır! Zamanda konvolüsyon olunca frekans ortamında işlem en sade işlem olan noktasal çarpmaya döner.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: G(f)'nin sıfır olduğu bölgeyi ve f_g kesim frekansını belirle">
      <p>Verilen kesim frekansları \(f_{\mathrm{g}1} = 500\) ve \(f_{\mathrm{g}2} = 1000\)'dir:</p>
      <ul>
        <li>\(|f| < 500\): Hem \(S_1(f)\) hem \(S_2(f)\) sıfırdan farklı olabilir \(\implies G(f) = S_1(f)\cdot S_2(f)\) sıfırdan farklı olabilir.</li>
        <li>\(500 \le |f| < 1000\): \(S_1(f) = 0\) olduğundan \(G(f) = 0 \cdot S_2(f) = 0\)!</li>
        <li>\(|f| \ge 1000\): Her ikisi de \(0 \implies G(f) = 0\).</li>
      </ul>
      <p>Dolayısıyla \(G(f) = 0\) her \(|f| \ge 500\) için geçerlidir:</p>
      \[ f_{\mathrm{g}} = \min(f_{\mathrm{g}1},\, f_{\mathrm{g}2}) = \min(500,\, 1000) = \boxed{500} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Çarpmada “dar olan bant belirler” kuralını 3 frekans bölgesini açıkça kontrol ederek ispatladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: Nyquist koşulundan geçerli örnekleme aralıkları T'yi bul">
      <p>İdeal alçak geçiren filtreyle hatasız geri kazanım için örnekleme hızı \(r = \frac{1}{T}\) en az \(2f_{\mathrm{g}}\) olmalıdır:</p>
      \[ r = \frac{1}{T} \ge 2f_{\mathrm{g}} = 2 \cdot 500 = 1000 \]
      <p>Her iki taraf pozitif olduğundan ters çevirirken eşitsizlik yön değiştirir:</p>
      \[ \boxed{0 < T \le \frac{1}{2f_{\mathrm{g}}} = \frac{1}{1000} = 10^{-3}} \]
      <p>(Frekanslar \(\mathrm{Hz}\) cinsindense \(T \le 10^{-3}\,\mathrm{s} = 1\,\mathrm{ms}\)'dir.)</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Soru “hangi \(T\) aralıklarında” diye sorduğu için sadece sınır değeri \(10^{-3}\) değil, \(0 < T \le 10^{-3}\) aralığının tamamını belirttik (örnekleme aralığı fiziksel olarak pozitiftir!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: 4.4 vs 4.5 Sınav Özeti — 3 Temel İşlemin Bant Genişliği Kuralı">
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>Zaman Alanı İşlemi</th><th>Frekans Alanı İşlemi</th><th>Yeni Kesim Frekansı \(f_{\mathrm{g}}\)</th><th>\(T_{\max} = \frac{1}{2f_{\mathrm{g}}}\)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Çarpma:</strong> \(s_1(t)\cdot s_2(t)\) (4.4)</td><td>Konvolüsyon: \(S_1(f) * S_2(f)\)</td><td><strong>\(f_1 + f_2\)</strong> (Bant genişler!)</td><td>\(\frac{1}{2(f_1 + f_2)}\)</td></tr>
            <tr><td><strong>Konvolüsyon:</strong> \(s_1(t) * s_2(t)\) (4.5)</td><td>Çarpma: \(S_1(f)\cdot S_2(f)\)</td><td><strong>\(\min(f_1, f_2)\)</strong> (Bant daralır!)</td><td>\(\frac{1}{2\min(f_1, f_2)}\)</td></tr>
            <tr><td><strong>Toplama:</strong> \(s_1(t) + s_2(t)\)</td><td>Toplama: \(S_1(f) + S_2(f)\)</td><td><strong>\(\max(f_1, f_2)\)</strong> (Büyük olan kalır!)</td><td>\(\frac{1}{2\max(f_1, f_2)}\)</td></tr>
          </tbody>
        </table>
      </div>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Bu üç satırlık tablo RWTH ET3 sınavında çoktan seçmeli ve kısa cevaplı soruların en sevilen karşılaştırmasıdır — tek bakışta ezbersiz ayırt etmeni sağlar.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>\(s_1(t)\)'yi kesim frekansı \(500\,\mathrm{Hz}\) olan bir alçak geçiren filtrenin dürtü yanıtı gibi düşün: \(1000\,\mathrm{Hz}\)'lik \(s_2(t)\) sinyalini \(500\,\mathrm{Hz}\)'lik filtreden geçirirsen çıkış elbette en fazla \(500\,\mathrm{Hz}\) olabilir! \(2 \cdot 500 = 1000\,\mathrm{Hz}\) hızıyla saniyede 1000 örnek, yani her \(1\,\mathrm{ms}\)'de (\(10^{-3}\,\mathrm{s}\)) bir örnek yeterlidir ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): 500 + 1000 = 1500 veya max = 1000 Yazma!</div>
    <p>Aufgabe 4.4 ve 4.5 kitapçıkta bilerek arka arkaya koyulmuş bir tuzak çiftidir: 4.4'te \(f_1 + f_2\) bulduktan sonra el alışkanlığıyla 4.5'te de \(500 + 1000 = 1500\) yazan öğrenciler tüm puanı kaybeder. Her soruda ilk saniyede şu soruyu sor: <strong>“Zamanda işlem çarpma mı (\(\cdot\)), yoksa konvolüsyon mu (\(*\))?”</strong></p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- ÖZGÜN PRATİK SORUSU 13 (KT-13)                                         -->
<!-- ====================================================================== -->
<div class="practice-card" id="kt13-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 13 (Soru Tipi KT-13 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">Bandpass Örnekleme • Aliasing f_A(F) • Çarpım vs Konvolüsyon</span>
  </div>
  <p><strong>a)</strong> Spektrumu yalnızca \(2f_0 < |f| < 3f_0\) aralığında sıfırdan farklı olan bir bant geçiren sinyal, \(r = 2f_0\) örnekleme hızıyla ideal olarak örneklenmektedir. Kopyaların örtüşüp örtüşmediğini \(k = 0, \pm 1, \pm 2\) için kontrol ederek gösteriniz ve sinyali hatasız geri kazanacak ideal bant geçiren filtre \(H(f)\)'yi kapalı biçimde yazınız.<br />
  <strong>b)</strong> \(s(t) = \cos(2\pi F t)\) sinyali \(r = 4\,\mathrm{kHz}\) hızıyla örneklenip kesim frekansı \(f_{\mathrm{g}} = 2\,\mathrm{kHz}\) olan ideal alçak geçiren filtreden geçiriliyor. Giriş frekansı (i) \(F = 3{,}2\,\mathrm{kHz}\) ve (ii) \(F = 6{,}5\,\mathrm{kHz}\) iken çıkışta görünen kosinüsün frekansı \(f_A\) kaç \(\mathrm{kHz}\) olur?<br />
  <strong>c)</strong> Kesim frekansları \(f_{\mathrm{g}1} = 300\,\mathrm{Hz}\) ve \(f_{\mathrm{g}2} = 700\,\mathrm{Hz}\) olan iki sinyalin hem <strong>çarpımı</strong> \(w(t) = s_1(t)\cdot s_2(t)\) hem de <strong>konvolüsyonu</strong> \(g(t) = s_1(t)*s_2(t)\) ayrı ayrı ideal olarak örnekleniyor. Her iki durum için hatasız geri kazanımı sağlayan en büyük örnekleme aralığı \(T_{\max}\) değerlerini (\(\mathrm{ms}\) cinsinden) bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Sol kanat \((-3f_0, -2f_0)\) ve sağ kanat \((2f_0, 3f_0)\) aralıklarına sırasıyla \(0,\, \pm 2f_0,\, \pm 4f_0\) ekleyip kesişim olup olmadığına bak. (b) \(F\)'ye en yakın \(r = 4\,\mathrm{kHz}\) tam katını (\(0, 4, 8, \dots\)) bulup mutlak farkını al. (c) Çarpımda bant genişler, konvolüsyonda daralır!</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(S_{\mathrm{a}}(f) = 2f_0 \sum S(f - 2kf_0)\) ve \(H(f) = T\big[\operatorname{rect}(\frac{f - f_{\mathrm{m}}}{B}) + \operatorname{rect}(\frac{f + f_{\mathrm{m}}}{B})\big]\), burada \(f_{\mathrm{m}} = \frac{5}{2}f_0\), \(B = f_0\), \(T = \frac{1}{2f_0}\). (b) \(f_A(F) = |k_0 r - F|\) (\(\le r/2 = 2\,\mathrm{kHz}\)). (c) Çarpım: \(f_{\mathrm{g}} = f_{\mathrm{g}1} + f_{\mathrm{g}2}\); Konvolüsyon: \(f_{\mathrm{g}} = \min(f_{\mathrm{g}1}, f_{\mathrm{g}2})\); \(T_{\max} = \frac{1}{2f_{\mathrm{g}}}\).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) Örtüşme YOK! Merkezler \(\pm \frac{5}{2}f_0\). (b) (i) \(0{,}8\,\mathrm{kHz}\), (ii) \(1{,}5\,\mathrm{kHz}\). (c) Çarpım: \(T_{\max} = 0{,}5\,\mathrm{ms}\); Konvolüsyon: \(T_{\max} = \frac{1}{600}\,\mathrm{s} \approx 1{,}667\,\mathrm{ms}\).</div>

  <details class="sol-box">
    <summary>✅ Adım Adım Tam Çözümü Göster (Pratik 13)</summary>
    <div class="sol-body">
      <p><strong>a) Bandpass Örnekleme (\(2f_0 < |f| < 3f_0\), \(r = 2f_0\)):</strong></p>
      <p>\(T = \frac{1}{2f_0}\) ve \(S_{\mathrm{a}}(f) = 2f_0 \sum_{k=-\infty}^{\infty} S(f - 2kf_0)\). Orijinal kanatlar \(I_- = (-3f_0,-2f_0)\) ve \(I_+ = (+2f_0,+3f_0)\):</p>
      <ul>
        <li>\(k = 0\): \((-3f_0,-2f_0)\) ve \((+2f_0,+3f_0)\).</li>
        <li>\(k = +1\) (\(+2f_0\)): \((-f_0, 0)\) ve \((+4f_0,+5f_0)\).</li>
        <li>\(k = -1\) (\(-2f_0\)): \((-5f_0,-4f_0)\) ve \((0, +f_0)\).</li>
        <li>\(k = +2\) (\(+4f_0\)): \((+f_0,+2f_0)\) ve \((+6f_0,+7f_0)\).</li>
        <li>\(k = -2\) (\(-4f_0\)): \((-7f_0,-6f_0)\) ve \((-2f_0,-f_0)\).</li>
      </ul>
      <p>Tüm aralıklar birbirinden ayrık (uç uca değiyor ama hiç kesişmiyor!) \(\implies\) <strong>Aliasing YOK</strong>! Merkezleri \(\pm \frac{5}{2}f_0\), genişliği \(B = f_0\) ve kazancı \(T = \frac{1}{2f_0}\) olan ideal Bandpass filtre:</p>
      \[ H(f) = \frac{1}{2f_0}\left[\operatorname{rect}\!\left(\frac{f}{f_0} + \frac{5}{2}\right) + \operatorname{rect}\!\left(\frac{f}{f_0} - \frac{5}{2}\right)\right] \]
      <p><strong>b) Kosinüs Aliasing (\(r = 4\,\mathrm{kHz}\), \(f_{\mathrm{g}} = 2\,\mathrm{kHz}\)):</strong></p>
      <ul>
        <li>(i) \(F = 3{,}2\,\mathrm{kHz}\): \(4\,\mathrm{kHz}\)'in en yakın katı \(1 \cdot 4 = 4\,\mathrm{kHz}\) (\(k_0 = 1\)) \(\implies f_A = |4 - 3{,}2| = \mathbf{0{,}8\,\mathrm{kHz}}\).</li>
        <li>(ii) \(F = 6{,}5\,\mathrm{kHz}\): \(4\,\mathrm{kHz}\)'in katları \(4\) (uzaklık \(2{,}5\)) ve \(8\) (uzaklık \(1{,}5 < 2\)), dolayısıyla \(k_0 = 2 \implies f_A = |8 - 6{,}5| = \mathbf{1{,}5\,\mathrm{kHz}}\).</li>
      </ul>
      <p><strong>c) Çarpım vs Konvolüsyon (\(f_{\mathrm{g}1}=300\,\mathrm{Hz}\), \(f_{\mathrm{g}2}=700\,\mathrm{Hz}\)):</strong></p>
      <ul>
        <li><strong>Çarpım \(w(t) = s_1(t)\cdot s_2(t)\):</strong> \(W(f) = S_1(f)*S_2(f) \implies f_{\mathrm{g},w} = 300 + 700 = 1000\,\mathrm{Hz}\).
          \[ T_{\max,w} = \frac{1}{2 \cdot 1000\,\mathrm{Hz}} = \frac{1}{2000}\,\mathrm{s} = 0{,}5\,\mathrm{ms} \]
        </li>
        <li><strong>Konvolüsyon \(g(t) = s_1(t)*s_2(t)\):</strong> \(G(f) = S_1(f)\cdot S_2(f) \implies f_{\mathrm{g},g} = \min(300, 700) = 300\,\mathrm{Hz}\).
          \[ T_{\max,g} = \frac{1}{2 \cdot 300\,\mathrm{Hz}} = \frac{1}{600}\,\mathrm{s} \approx 1{,}667\,\mathrm{ms} \]
        </li>
      </ul>
      <p><strong>Mantık Kontrolü:</strong> Konvolüsyon bandı daralttığı için \(T_{\max,g} \approx 1{,}667\,\mathrm{ms} > T_{\max,w} = 0{,}5\,\mathrm{ms}\) (daha seyrek örnekleme yetiyor ✓!).</p>
    </div>
  </details>
</div>

<!-- ====================================================================== -->
<!-- SORU TİPİ KT-14: AUFGABE 4.6 – 4.10                                    -->
<!-- ====================================================================== -->
<div class="rezept-box" id="kt14-rezept">
  <div class="rezept-title">🧪 SORU TİPİ KT-14 (Aufgabe 4.6 – 4.10) — Çözüm Tarifi (Rezept): Ayrık Zaman Sinyalleri, Periyodiklik, Kaskad LSI, Ayrık Faltung &amp; Dekonvolüsyon</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda zaman indisi tam sayı \(n \in \mathbb{Z}\), ayrık birim darbe \(\delta(n)\), birim basamak \(\varepsilon(n)\), <em>Periodenlänge</em> \(M\), seri bağlı (<em>Reihenschaltung</em>) LSI blokları, ayrık konvolüsyon \(s(n)*h(n)\) veya toplam dürtü yanıtından bilinmeyen alt bloğu bulma (<em>Dekonvolution / Entfaltung</em>) varsa bu 5 adımlı tarifi izle:</p>
  <ol>
    <li><strong>Ayrık Dizi / Basamak Dönüşümü (4.6):</strong> Sonsuz \(\sum \delta(n - \dots)\) toplamının hangi \(n\) indekslerinde \(1\) verdiğini tek tek listele; ardından \(\varepsilon(u) = 1 \iff u \ge 0\) eşitsizliğiyle \(Mn - n_0 \ge 0\) biçimine eşitle (eksi işaretine dikkat!).</li>
    <li><strong>Kaskad LSI Sistem (4.7):</strong> Seri bağlantıda birinci bloğun çıkışı ikinci bloğun girişidir (\(s_2(n) = g_1(n)\)). Doğrudan yerine koy veya \(h(n) = h_1(n) * h_2(n)\) yap; LSI kaskadında sıra değişse de \(h(n)\) <strong>asla değişmez</strong> (değişme özelliği)!</li>
    <li><strong>Ayrık Periyodiklik Testi (4.8):</strong>
      <ul>
        <li>Koşul: <strong>Her</strong> \(n \in \mathbb{Z}\) için \(s(n + M) = s(n)\) (veya \(s(n - M) = s(n)\)) sağlayan en küçük pozitif <strong>tam sayı</strong> \(M \in \mathbb{N}\) ara.</li>
        <li>Doğrusal açıda \(\frac{\Omega_0}{2\pi}\) rasyonel (kesirli) olmalıdır: \(\pi\) çarpanı yoksa \(\implies\) <strong>asla periyodik değildir!</strong></li>
        <li>\(n^2\) gibi doğrusal olmayan açıda acele etme! \((n-M)^2 - n^2\) farkını \(2\pi k\) ile eşitleyip \(k(n)\)'nin her \(n \in \mathbb{Z}\) için tam sayı olduğu en küçük \(M\)'yi bul!</li>
        <li>Çarpım varsa önce \(\cos\alpha\cos\beta = \frac{1}{2}[\cos(\alpha-\beta)+\cos(\alpha+\beta)]\) ile toplama çevir; toplamda her bileşenin ayrı periyodunu bulup <strong>EKOK (\(\operatorname{kgV}\))</strong> al!</li>
      </ul>
    </li>
    <li><strong>Ayrık Konvolüsyon (4.9):</strong> \(\delta(n - n_1) * \delta(n - n_2) = \delta(n - (n_1 + n_2))\) kuralıyla tüm ikili terimleri çarpıp aynı gecikmelileri topla. Giriş veya dürtü yanıtından biri \(n_0\) kaydırılırsa çıkış da birebir \(n_0\) kayar!</li>
    <li><strong>Dekonvolüsyon (4.10):</strong> Önce bilinen blokları konvolüsyonla birleştir (\(h_{22} = h_2 * h_2\)), kausalite ile \(h_1(n) = 0\) (\(n < 0\)) olduğunu göster ve \(n = 0, 1, 2, \dots\) için tek tek ileri doğru çöz (sonunda \(\sum h_1 \cdot \sum h_{22} = \sum h\) toplam kontrolü yap!).</li>
  </ol>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.6                                                            -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-6">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.6 — Ayrık Birim Darbe Toplamını \(\varepsilon(Mn - n_0)\) Biçimine Çevirme</div>
    <span class="page-ref">Kitap S. 12 (PDF S. 18) • Çözüm S. 42 (PDF S. 48)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki zaman-ayrık sinyal (<span class="de-term" data-tr="Zaman-ayrık sinyal">zeitdiskretes Signal</span>) verilmektedir:</p>
    \[ s(n) = 1 - \sum_{k=3}^{\infty} \delta(n - 1 - k) \]
    <p>\(s(n)\) sinyalinin \(s(n) = \varepsilon(Mn - n_0)\) biçiminde ifade edilebilmesi için \(M\) ve \(n_0\) değerlerini belirleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Sonsuz Bir Çit Dizisinden \(n = 4\)'ten İtibaren Tüm Direkleri Sökmek</div>
    <p>Başlangıçta her tam sayı \(n\)'de yüksekliği \(1\) olan sonsuz bir dizi var (\(1\)). Sonra \(\sum_{k=3}^{\infty}\delta(n-1-k)\) toplamı bize “\(n = 4, 5, 6, \dots\) noktalarının her birinden \(1\) çıkar!” diyor. Geriye ne kalır? \(n \le 3\) için tüm değerler \(1\), \(n \ge 4\) için tüm değerler \(0\)! Yani sola doğru sonsuz uzanan, \(n = 3\)'te biten bir <strong>ters dönmüş birim basamak</strong> \(\varepsilon(3 - n)\)!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: δ(n − 1 − k) darbesinin hangi n değerinde 1 olduğunu bul">
      <p>Ayrık birim darbe (Kronecker delta) tanımı gereği, içindeki ifade tam \(0\) olduğunda \(1\), diğer tüm tam sayılarda \(0\) değerini alır:</p>
      \[ \delta(n - 1 - k) = \begin{cases} 1, & n - 1 - k = 0 \iff n = k + 1 \\ 0, & \text{diğer tüm } n \text{ için} \end{cases} \]
      <p>Toplam indisi \(k = 3, 4, 5, \dots\) değerlerini tek tek alırken darbenin \(1\) olduğu \(n\) noktaları sırasıyla:</p>
      <ul>
        <li>\(k = 3 \implies n = 3 + 1 = 4\),</li>
        <li>\(k = 4 \implies n = 4 + 1 = 5\),</li>
        <li>\(k = 5 \implies n = 5 + 1 = 6\), \(\dots\)</li>
      </ul>
      <p>Yani bu sonsuz toplam tam olarak \(n = 4\)'te başlayan bir birim basamaktır:</p>
      \[ \sum_{k=3}^{\infty} \delta(n - 1 - k) = \begin{cases} 0, & n \le 3 \\ 1, & n \ge 4 \end{cases} = \varepsilon(n - 4) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(k = 3\) sınırını doğrudan \(n \ge 3\) sanmak çok sık yapılan bir acele hatasıdır! \(n - 1 - k = 0 \implies n = k + 1\) eşitliğini açıkça çözerek başlangıcın \(n = 4\) olduğunu kesinleştirdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: 1'den çıkararak s(n)'nin parçalı tanımını yaz">
      <p>Şimdi her \(n \in \mathbb{Z}\) için \(s(n) = 1 - \varepsilon(n - 4)\) değerini hesaplıyoruz:</p>
      \[ s(n) = 1 - \begin{cases} 0, & n \le 3 \\ 1, & n \ge 4 \end{cases} = \begin{cases} 1 - 0 = 1, & n \le 3 \\ 1 - 1 = 0, & n \ge 4 \end{cases} \]
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>\(n\)</th><th>\(\dots\)</th><th>\(1\)</th><th>\(2\)</th><th>\(3\)</th><th>\(4\)</th><th>\(5\)</th><th>\(6\)</th><th>\(\dots\)</th></tr>
          </thead>
          <tbody>
            <tr><td>\(\sum_{k=3}^{\infty}\delta(n-1-k)\)</td><td>\(0\)</td><td>\(0\)</td><td>\(0\)</td><td>\(0\)</td><td>\(1\)</td><td>\(1\)</td><td>\(1\)</td><td>\(1\)</td></tr>
            <tr><td><strong>\(s(n) = 1 - \sum\)</strong></td><td><strong>\(1\)</strong></td><td><strong>\(1\)</strong></td><td><strong>\(1\)</strong></td><td><strong>\(1\)</strong></td><td><strong>\(0\)</strong></td><td><strong>\(0\)</strong></td><td><strong>\(0\)</strong></td><td><strong>\(0\)</strong></td></tr>
          </tbody>
        </table>
      </div>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Küçük bir değer tablosu kurmak, \(n = 3\) noktasında sinyalin hâlâ \(1\) olduğunu ve \(n = 4\)'te \(0\)'a düştüğünü gözle şüpheye yer bırakmadan gösterir.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: s(n) sinyalini birim basamak ε(…) biçiminde ifade et">
      <p>Ayrık birim basamak fonksiyonu \(\varepsilon(u)\) tam olarak \(u \ge 0\) olduğunda \(1\), \(u < 0\) olduğunda \(0\)'dır. Bizim \(s(n)\) dizimiz \(n \le 3\) iken \(1\) oluyor. Eşitsizliği “\(\ge 0\)” biçimine çevirelim (her iki taraftan \(n\) çıkarıyoruz):</p>
      \[ n \le 3 \iff 0 \le 3 - n \iff 3 - n \ge 0 \]
      <p>Dolayısıyla:</p>
      \[ s(n) = \varepsilon(3 - n) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(n \le 3\) ile \(3 - n \ge 0\) eşitsizlikleri tam sayılarda birebir aynı kümeyi (\(\{\dots, 1, 2, 3\}\)) verir; \(n = 4\) koyunca \(3 - 4 = -1 < 0 \implies \varepsilon(-1) = 0\) çıkar.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4: ε(Mn − n₀) ile katsayı karşılaştırması yap (işaret tuzağına dikkat!)">
      <p>Sorunun istediği hedef biçim \(\varepsilon(Mn - n_0)\)'dır. Bulduğumuz \(3 - n\) ifadesini terim sırasını bozmadan \((\text{katsayı})\cdot n - (\text{sabit})\) formatında yazalım:</p>
      \[ 3 - n = -n + 3 = (-1)\cdot n - (-3) \]
      <p>Şimdi \(Mn - n_0\) ile birebir karşılaştır:</p>
      \[ \boxed{M = -1, \qquad n_0 = -3} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Hedef kalıpta \(n_0\)'ın önünde <strong>eksi (\(-\))</strong> işareti vardır! \(+3 = -(-3)\) dönüşümünü satır satır yazmak, \(n_0 = +3\) işaret hatasını %100 engeller.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Bulduğumuz \(M = -1\) ve \(n_0 = -3\) değerlerini tekrar \(\varepsilon(Mn - n_0)\) içine koyup sınır noktalarını test edelim:
    \(n = 3 \implies \varepsilon((-1)\cdot 3 - (-3)) = \varepsilon(-3 + 3) = \varepsilon(0) = 1\) ✓!
    \(n = 4 \implies \varepsilon((-1)\cdot 4 - (-3)) = \varepsilon(-4 + 3) = \varepsilon(-1) = 0\) ✓!
    <em>Not:</em> Aslında herhangi bir pozitif sabit \(c > 0\) için \(c(3-n) \ge 0 \iff 3-n \ge 0\) olduğundan \(M=-c,\, n_0=-3c\) de aynı basamağı üretir; ancak standart en sade gösterim \(|M| = 1\), yani \(M = -1,\, n_0 = -3\)'tür (resmi çözüm S. 42).</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(n_0 = +3\) Yazma ve Sürekli/Ayrık Farkını Karıştırma!</div>
    <p>Ayrık zamanda \(1 - \varepsilon(n - 4) = \varepsilon(3 - n)\)'dir — dikkat et, <strong>\(\varepsilon(4 - n)\) DEĞİLDİR!</strong> Çünkü \(n = 4\) noktasında \(\varepsilon(4 - 4) = \varepsilon(0) = 1\) olurdu, oysa \(1 - \varepsilon(0) = 0\) olmalı! Ayrık zamanda basamağı \(1\)'den çıkarınca sınır indeksi tam \(1\) birim kayar: \(1 - \varepsilon(n - N) = \varepsilon(N - 1 - n)\)!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.7 (a–b)                                                      -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-7">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.7 (a–b) — İki Ayrık LSI Sistemin Seri (Kaskad) Bağlanması &amp; Değişme Özelliği</div>
    <span class="page-ref">Kitap S. 12 (PDF S. 18) • Çözüm S. 42 (PDF S. 48)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Girişi \(s(n)\) ve çıkışı \(g(n)\) olan zaman-ayrık bir <span class="de-term" data-tr="Doğrusal ve kaymayla değişmez ayrık sistem (Linear Shift-Invariant)">LSI-System</span> \(\mathcal{L}\) ele alınsın. Bu sistem, \(\mathcal{L}_1\) ve \(\mathcal{L}_2\) sistemlerinin seri bağlanmasıyla (<span class="de-term" data-tr="Seri / kaskad bağlantı">Reihenschaltung</span>) gerçekleştirilmektedir. İki sistemin giriş/çıkış bağıntıları şöyledir:</p>
    \[ \mathcal{L}_1: \; g_1(n) = 2s_1(n) + 4s_1(n - 1), \qquad \mathcal{L}_2: \; g_2(n) = s_2(n - 2) + \frac{1}{2}s_2(n - 3) \]
    <p><strong>a)</strong> Toplam sistem \(\mathcal{L}\)'nin giriş/çıkış bağıntısını belirleyiniz ve dürtü yanıtı (<span class="de-term" data-tr="Dürtü yanıtı — girişe δ(n) verildiğinde elde edilen çıkış">Impulsantwort</span>) \(h(n)\)'yi yazınız.<br />
    <strong>b)</strong> Sistemlerin sırası değiştirilirse (\(\mathcal{L}_2\) önce, \(\mathcal{L}_1\) sonra) \(h(n)\) değişir mi?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: İki Gecikme-Toplama Makinesini Art Arda Takmak</div>
    <p>Birinci makine (\(\mathcal{L}_1\)), eline gelen sayının \(2\) katıyla \(1\) adım önceki sayının \(4\) katını topluyor. İkinci makine (\(\mathcal{L}_2\)) ise kendine gelen diziyi önce \(2\) adım, sonra \(3\) adım geciktirip ağırlıklı topluyor. Her iki makine de doğrusal ve zaman kaydırmasına duyarsız (LSI) olduğu için, önce 1'den sonra 2'den geçirmekle önce 2'den sonra 1'den geçirmek matematiksel olarak <strong>polinom çarpmasında \(P_1\cdot P_2 = P_2\cdot P_1\)</strong> yapmakla birebir aynıdır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a — Bağlantı ilişkisi): Seri bağlantıda ara sinyalleri eşitle">
      <p>Kaskad bağlantıda (\(\mathcal{L}_1 \to \mathcal{L}_2\)) toplam giriş birinci bloğa gider, birinci bloğun çıkışı ikinci bloğun girişi olur ve ikinci bloğun çıkışı toplam çıkışı verir:</p>
      \[ s_1(n) = s(n), \qquad s_2(n) = g_1(n), \qquad g(n) = g_2(n) \]
      <p>\(s_2(n) = g_1(n)\) eşitliğini \(\mathcal{L}_2\) denkleminde her \(n\) için yerine koyalım:</p>
      \[ g(n) = g_2(n) = g_1(n - 2) + \frac{1}{2}g_1(n - 3) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(g_1(n - 2)\) demek, \(g_1(n)\) formülündeki <em>her</em> \(n\)'nin yerine \((n - 2)\) yazmak demektir. Şimdi bunu tek tek, parantez atlamadan açacağız.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a — Yerine koyma): g₁(n − 2) ve g₁(n − 3) ifadelerini açıp topla">
      <p>\(g_1(n) = 2s(n) + 4s(n - 1)\) denkleminde önce \(n \to n - 2\), sonra \(n \to n - 3\) koyuyoruz:</p>
      <ul>
        <li>\(g_1(n - 2) = 2s(n - 2) + 4s\big((n - 2) - 1\big) = 2s(n - 2) + 4s(n - 3)\)</li>
        <li>\(g_1(n - 3) = 2s(n - 3) + 4s\big((n - 3) - 1\big) = 2s(n - 3) + 4s(n - 4)\)</li>
      </ul>
      <p>Şimdi \(g(n) = g_1(n - 2) + \frac{1}{2}g_1(n - 3)\) içine yerleştirip parantezleri açıyoruz:</p>
      \[
      \begin{aligned}
      g(n) &= \big[2s(n - 2) + 4s(n - 3)\big] + \frac{1}{2}\big[2s(n - 3) + 4s(n - 4)\big] \\
           &= 2s(n - 2) + 4s(n - 3) + \underbrace{\frac{1}{2}\cdot 2}_{=1}\,s(n - 3) + \underbrace{\frac{1}{2}\cdot 4}_{=2}\,s(n - 4) \\
           &= 2s(n - 2) + (4 + 1)s(n - 3) + 2s(n - 4) \\
           &= \boxed{2s(n - 2) + 5s(n - 3) + 2s(n - 4)}
      \end{aligned}
      \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> İki ayrı yerden gelen \(s(n - 3)\) terimlerini (\(4\) ve \(1\)) tek çatı altında \(5s(n-3)\) olarak birleştirdik. Bu, toplam sistem \(\mathcal{L}\)'nin kapalı giriş/çıkış denklemidir!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (a — Dürtü yanıtı h(n)): Girişe s(n) = δ(n) koy (ve konvolüsyonla doğrula)">
      <p>Bir LSI sistemin dürtü yanıtı \(h(n)\), girişe birim darbe \(s(n) = \delta(n)\) verildiğinde çıkan yanıttır. Bulduğumuz \(g(n)\) denkleminde \(s \to \delta\) yazıyoruz:</p>
      \[ \boxed{h(n) = 2\delta(n - 2) + 5\delta(n - 3) + 2\delta(n - 4)} \]
      <p>Böylece \(g(n) = s(n) * h(n) = s(n) * [2\delta(n-2) + 5\delta(n-3) + 2\delta(n-4)]\) yazılabilir.</p>
      <p><strong>Alternatif Yol (Parça dürtü yanıtlarının konvolüsyonu):</strong> \(h_1(n) = 2\delta(n) + 4\delta(n - 1)\) ve \(h_2(n) = \delta(n - 2) + \frac{1}{2}\delta(n - 3)\):</p>
      \[
      \begin{aligned}
      h(n) = h_1(n) * h_2(n) &= \big[2\delta(n) + 4\delta(n - 1)\big] * \left[\delta(n - 2) + \frac{1}{2}\delta(n - 3)\right] \\
                             &= 2\delta(n - 2) + 1\cdot\delta(n - 3) + 4\delta(n - 3) + 2\delta(n - 4) \\
                             &= 2\delta(n - 2) + 5\delta(n - 3) + 2\delta(n - 4) \;\checkmark
      \end{aligned}
      \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> İki farklı yöntemin (doğrudan yerine koyma ve dürtü yanıtı konvolüsyonu) birebir aynı sonucu verdiğini görerek hem cevabı doğruladık hem de b) şıkkının ispatını hazır hâle getirdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (b): Sistemlerin sırası değiştirilirse h(n) değişir mi?">
      <p><strong>Cevap:</strong> \(\boxed{\text{HAYIR, } h(n) \text{ değişmez!}}\)</p>
      <p>Çünkü hem \(\mathcal{L}_1\) hem \(\mathcal{L}_2\) birer <strong>LSI</strong> (doğrusal ve kaymayla değişmez) sistemdir. İki LSI sistemin seri bağlantısının toplam dürtü yanıtı konvolüsyonla verilir ve ayrık konvolüsyon <strong>değişme özelliğine</strong> (<span class="de-term" data-tr="Değişme özelliği (A * B = B * A)">Kommutativität</span>) sahiptir:</p>
      \[ h_{\text{yeni}}(n) = h_2(n) * h_1(n) = h_1(n) * h_2(n) = h(n) \]
      <p><strong>Doğrudan yerine koyarak sağlaması (\(\mathcal{L}_2\) önce, \(\mathcal{L}_1\) sonra):</strong></p>
      \[
      \begin{aligned}
      g_{\text{yeni}}(n) &= 2\tilde{g}_2(n) + 4\tilde{g}_2(n - 1) \\
                         &= 2\left[s(n - 2) + \frac{1}{2}s(n - 3)\right] + 4\left[s(n - 3) + \frac{1}{2}s(n - 4)\right] \\
                         &= 2s(n - 2) + s(n - 3) + 4s(n - 3) + 2s(n - 4) \\
                         &= 2s(n - 2) + 5s(n - 3) + 2s(n - 4) \;\checkmark
      \end{aligned}
      \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Sadece “değişme özelliği vardır” deyip geçmek yerine ters sırayı açıkça yerine koyup \(1 + 4 = 5\) ve \(4 + 1 = 5\) özdeşliğini kendi gözümüzle doğruladık.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="k4a-svg-4-7" viewBox="0 0 820 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.7 Kaskad LSI Blokları ve Dürtü Yanıtı h(n)">
      <rect x="6" y="6" width="808" height="208" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Left: Cascade diagrams -->
      <text x="215" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Kaskad LSI Değişme Özelliği: L₁ → L₂ ≡ L₂ → L₁</text>
      <!-- Row 1: L1 -> L2 -->
      <text x="24" y="79" font-size="11.5" font-weight="700" fill="var(--text)">s(n)</text>
      <line x1="54" y1="75" x2="90" y2="75" stroke="var(--rwth-blue)" stroke-width="2" />
      <polygon points="94,75 86,71 86,79" fill="var(--rwth-blue)" />
      <rect x="96" y="53" width="104" height="44" rx="8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="148" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">L₁ : h₁(n)</text>
      <text x="148" y="88" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2δ(n)+4δ(n−1)</text>
      <line x1="200" y1="75" x2="244" y2="75" stroke="var(--rwth-blue)" stroke-width="2" />
      <polygon points="248,75 240,71 240,79" fill="var(--rwth-blue)" />
      <text x="223" y="66" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">g₁=s₂</text>
      <rect x="250" y="53" width="114" height="44" rx="8" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <text x="307" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">L₂ : h₂(n)</text>
      <text x="307" y="88" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">δ(n−2)+½δ(n−3)</text>
      <line x1="364" y1="75" x2="394" y2="75" stroke="var(--accent-green)" stroke-width="2" />
      <polygon points="398,75 390,71 390,79" fill="var(--accent-green)" />
      <text x="415" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">g(n)</text>

      <!-- Equal symbol -->
      <text x="225" y="122" text-anchor="middle" font-size="13" font-weight="900" fill="var(--accent-purple)">≡  h₁(n) * h₂(n) = h₂(n) * h₁(n)  ≡</text>

      <!-- Row 2: L2 -> L1 -->
      <text x="24" y="164" font-size="11.5" font-weight="700" fill="var(--text)">s(n)</text>
      <line x1="54" y1="160" x2="90" y2="160" stroke="var(--accent-cyan)" stroke-width="2" />
      <polygon points="94,160 86,156 86,164" fill="var(--accent-cyan)" />
      <rect x="96" y="138" width="114" height="44" rx="8" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <text x="153" y="157" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">L₂ : h₂(n)</text>
      <text x="153" y="173" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">δ(n−2)+½δ(n−3)</text>
      <line x1="210" y1="160" x2="254" y2="160" stroke="var(--accent-cyan)" stroke-width="2" />
      <polygon points="258,160 250,156 250,164" fill="var(--accent-cyan)" />
      <rect x="260" y="138" width="104" height="44" rx="8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="312" y="157" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">L₁ : h₁(n)</text>
      <text x="312" y="173" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">2δ(n)+4δ(n−1)</text>
      <line x1="364" y1="160" x2="394" y2="160" stroke="var(--accent-green)" stroke-width="2" />
      <polygon points="398,160 390,156 390,164" fill="var(--accent-green)" />
      <text x="415" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">g(n)</text>

      <!-- Divider -->
      <line x1="448" y1="20" x2="448" y2="202" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Right: Stem plot of h(n) -->
      <text x="630" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">Toplam Dürtü Yanıtı h(n)</text>
      <line x1="472" y1="172" x2="788" y2="172" stroke="var(--text-muted)" stroke-width="1.5" />
      <polygon points="793,172 784,168 784,176" fill="var(--text-muted)" />
      <line x1="510" y1="45" x2="510" y2="180" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="798" y="176" font-size="11" fill="var(--text-muted)">n</text>
      <!-- scale: n=0 at 510, step 46 px; 1 amp = 22 px => 2:44px (y=128), 5:110px (y=62) -->
      <!-- n=0, 1, 5 => 0 -->
      <circle cx="510" cy="172" r="3.5" fill="var(--text-muted)" />
      <circle cx="556" cy="172" r="3.5" fill="var(--text-muted)" />
      <circle cx="740" cy="172" r="3.5" fill="var(--text-muted)" />
      <!-- n=2: 2 -->
      <line x1="602" y1="172" x2="602" y2="128" stroke="var(--accent-green)" stroke-width="3" />
      <circle cx="602" cy="128" r="5" fill="var(--accent-green)" />
      <text x="602" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">2</text>
      <!-- n=3: 5 -->
      <line x1="648" y1="172" x2="648" y2="62" stroke="var(--accent-green)" stroke-width="3" />
      <circle cx="648" cy="62" r="5" fill="var(--accent-green)" />
      <text x="648" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">5</text>
      <!-- n=4: 2 -->
      <line x1="694" y1="172" x2="694" y2="128" stroke="var(--accent-green)" stroke-width="3" />
      <circle cx="694" cy="128" r="5" fill="var(--accent-green)" />
      <text x="694" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">2</text>
      <!-- n ticks -->
      <text x="510" y="190" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="556" y="190" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="602" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">2</text>
      <text x="648" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">3</text>
      <text x="694" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">4</text>
      <text x="740" y="190" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">5</text>
    </svg>
    <div class="diagram-caption">Şekil 5 (Aufgabe 4.7): İki ayrık LSI bloğun kaskad bağlantısı (sol) ve her iki sırada da değişmeyen simetrik dürtü yanıtı \(h(n) = 2\delta(n-2) + 5\delta(n-3) + 2\delta(n-4)\) (sağ).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>DC (sabit giriş \(s(n) \equiv 1\)) kazanç kontrolü yapalım! \(\mathcal{L}_1\)'in katsayı toplamı \(2 + 4 = 6\). \(\mathcal{L}_2\)'nin katsayı toplamı \(1 + \frac{1}{2} = \frac{3}{2}\). Seri bağlantının toplam DC kazancı \(6 \times \frac{3}{2} = 9\) olmalıdır. Bulduğumuz \(h(n)\)'nin katsayı toplamı: \(2 + 5 + 2 = 9\) ✓! Destek aralığı kontrolü: \([0,1] + [2,3] = [2,4]\) ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Sistemler LSI Değilse Sıra Değiştirilemez!</div>
    <p>Aufgabe 4.7(b) cevabının “değişmez” olmasının tek nedeni soruda açıkça <strong>LSI</strong> sistem verilmiş olmasıdır! Eğer bloklardan biri doğrusal olmayan (örneğin \(g = s^2\)) veya kaymayla değişen (örneğin \(g(n) = n\cdot s(n)\)) bir sistem olsaydı, sırayı değiştirmek çıkışı tamamen değiştirirdi!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.8 (a–e)                                                      -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-8">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.8 (a–e) — Ayrık Zaman Sinyallerinde Periyodiklik Testi (★ 4.8c \(\cos(\frac{\pi}{8}n^2) \to M = 8\)!)</div>
    <span class="page-ref">Kitap S. 12 (PDF S. 18) • Çözüm S. 42–43 (PDF S. 48–49)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki zaman-ayrık sinyalleri periyodiklik (<span class="de-term" data-tr="Periyodiklik — belirli bir tam sayı M adımı sonrası değerlerin birebir tekrarlanması">Periodizität</span>) açısından inceleyiniz. Bir sinyal periyodik ise en küçük periyot uzunluğunu (<span class="de-term" data-tr="Periyot uzunluğu — en küçük pozitif tam sayı M">Periodenlänge</span>) \(M\) belirtiniz:</p>
    <p><strong>a)</strong> \(s(n) = \sin\!\left(\frac{6\pi}{7}n + 1\right)\) &emsp;&emsp;
    <strong>b)</strong> \(s(n) = \cos\!\left(\frac{n}{8} - \pi\right)\)<br />
    <strong>c)</strong> \(s(n) = \cos\!\left(\frac{\pi}{8}n^2\right)\) &emsp;&emsp;
    <strong>d)</strong> \(s(n) = \cos\!\left(\frac{\pi}{2}n\right)\cos\!\left(\frac{\pi}{4}n\right)\)<br />
    <strong>e)</strong> \(s(n) = 2\cos\!\left(\frac{\pi}{4}n\right) + \sin\!\left(\frac{\pi}{8}n\right) - 2\cos\!\left(\frac{\pi}{2}n + \frac{\pi}{6}\right)\)</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Sürekli Kosinüs Hep Periyodiktir Ama Ayrık Kosinüs DEĞİLDİR!</div>
    <p>Sürekli zamanda \(t\) herhangi bir kesirli sayı olabildiği için \(\cos(t/8)\) her \(T = 16\pi\) saniyede bir tam tura tamamlanır. Ama ayrık zamanda \(n\) <strong>sadece tam sayılara basabilir</strong>! Bir dairenin çevresinde her adımda \(1/8\) radyan yürüyorsan, \(2\pi\) irrasyonel olduğu için tam başlangıç noktasına bir daha <strong>asla</strong> ayak basamazsın (4.8b)! Öte yandan 4.8(c)'deki \(n^2\) terimi sürekli zamanda periyodik olmadığı hâlde, ayrık tam sayılarda \(M=8\) adım sonra tam sayı katı \(2\pi\)'ye denk gelip mucizevi biçimde periyodik olur!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 6</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (Temel Tanım &amp; Şık a): s(n) = sin((6π/7)n + 1) → M = 7">
      <p><strong>Altın Periyodiklik Tanımı:</strong> Periyot uzunluğu \(M\), <strong>her</strong> \(n \in \mathbb{Z}\) için \(s(n) = s(n - M)\) (eşdeğeri \(s(n + M) = s(n)\)) eşitliğini sağlayan <strong>en küçük pozitif tam sayıdır</strong> (\(M \in \mathbb{N} = \{1, 2, 3, \dots\}\)).</p>
      <p><strong>Şık (a):</strong> \(s(n) = \sin\!\left(\frac{6\pi}{7}n + 1\right)\):</p>
      \[ \sin\!\left(\frac{6\pi}{7}n + 1\right) \stackrel{!}{=} \sin\!\left(\frac{6\pi}{7}(n - M) + 1\right) = \sin\!\left(\frac{6\pi}{7}n + 1 - \frac{6\pi}{7}M\right) \]
      <p>Sinüs fonksiyonu \(2\pi\)-periyodik olduğundan açıdaki kayma \(\frac{6\pi}{7}M\), \(2\pi\)'nin bir pozitif tam sayı katı \(k \cdot 2\pi\) (\(k \in \mathbb{N}\)) olmalıdır:</p>
      \[ \frac{6\pi}{7}M = k \cdot 2\pi \]
      <p>Her iki tarafı \(2\pi\)'ye böl ve \(M\)'yi yalnız bırak:</p>
      \[ \frac{3}{7}M = k \implies M = \frac{7}{3}k \]
      <p>\(M\)'nin tam sayı olabilmesi için \(k\), paydadaki \(3\)'e tam bölünmelidir. En küçük pozitif seçim \(k = 3\):</p>
      \[ \boxed{M = \frac{7}{3}\cdot 3 = 7 \implies \text{PERİYODİK (periodisch)}} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Açı içindeki sabit \(+1\) radyanlık faz kayması \(n\)'den bağımsızdır; \(s(n)\) ve \(s(n-M)\)'de aynı kaldığı için periyodu hiç etkilemez!</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (Şık b): s(n) = cos(n/8 − π) → PERİYODİK DEĞİL!">
      <p>Aynı periyodiklik koşulunu uygulayalım:</p>
      \[ \cos\!\left(\frac{n}{8} - \pi\right) \stackrel{!}{=} \cos\!\left(\frac{n - M}{8} - \pi\right) = \cos\!\left(\frac{n}{8} - \pi - \frac{M}{8}\right) \]
      <p>Faz farkı \(2\pi\)'nin tam katı olmalıdır (\(k \in \mathbb{Z}\setminus\{0\}\)):</p>
      \[ \frac{M}{8} = k \cdot 2\pi \implies M = 16\pi \cdot k \]
      <p>\(\pi \approx 3{,}14159265\dots\) irrasyonel bir sayı olduğu için sıfırdan farklı hiçbir tam sayı \(k\) ile çarpılarak tam sayı yapılamaz (\(16\pi k \notin \mathbb{N}\)).</p>
      <p><strong>Sonuç (b):</strong> \(\boxed{\text{PERİYODİK DEĞİL (nicht periodisch)!}}\)</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Sınavda 3 saniyede tanıma kuralı: \(n\)'nin katsayısında \(\pi\) çarpanı yoksa (\(1/8\) gibi rasyonel bir sayıysa), \(2\pi\) ile sadeleşemeyeceğinden ayrık sinüs/kosinüs asla periyodik olamaz!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (★ Şık c — RWTH KLAUSUR YILDIZI): s(n) = cos((π/8) n²) → M = 8!">
      <p>Burada açı \(n\)'nin karesiyle (\(\frac{\pi}{8}n^2\)) büyüyor! Sakın “doğrusal değil, periyodik olamaz” deme — doğrudan temel tanımdan test et:</p>
      \[ \cos\!\left(\frac{\pi}{8}n^2\right) \stackrel{!}{=} \cos\!\left(\frac{\pi}{8}(n - M)^2\right) \]
      <p>Önce \((n - M)^2\) tam karesini adım adım açalım: \((n - M)^2 = n^2 - 2nM + M^2\). Açıların farkı her tam sayı \(n \in \mathbb{Z}\) için \(2\pi\)'nin bir tam sayı katı \(k \cdot 2\pi\) (\(k \in \mathbb{Z}\), \(k\)'nın \(n\)'ye bağlı olmasına izin vardır!) olmalıdır:</p>
      \[
      \begin{aligned}
      \frac{\pi}{8}(n - M)^2 &= \frac{\pi}{8}n^2 + k \cdot 2\pi \\
      \frac{\pi}{8}n^2 - \frac{2\pi M}{8}n + \frac{\pi M^2}{8} &= \frac{\pi}{8}n^2 + 2\pi k
      \end{aligned}
      \]
      <p>Her iki taraftan \(\frac{\pi}{8}n^2\) terimini çıkarıyoruz (sadeleşiyor!) ve tüm denklemi \(2\pi\)'ye bölüyoruz:</p>
      \[
      \begin{aligned}
      \frac{\pi M^2}{8} - \frac{2\pi n M}{8} &= 2\pi k \\
      k &= \frac{M^2}{16} - \frac{nM}{8} \stackrel{!}{\in} \mathbb{Z} \qquad \text{HER } n \in \mathbb{Z} \text{ için!}
      \end{aligned}
      \]
      <p>Şimdi \(k\)'nın <strong>her \(n \in \mathbb{Z}\)</strong> için tam sayı olması şartını adım adım çözelim:</p>
      <ol>
        <li><strong>\(n = 0\) koy:</strong> \(k(0) = \frac{M^2}{16} \in \mathbb{Z} \implies M^2\), \(16\)'nın katı olmalı \(\implies M\), \(4\)'ün katı olmalı (\(M \in \{4, 8, 12, \dots\}\)).</li>
        <li><strong>\(M = 4\) dene (\(n = 1\) için):</strong> \(k(1) = \frac{4^2}{16} - \frac{1 \cdot 4}{8} = 1 - \frac{1}{2} = \frac{1}{2} \notin \mathbb{Z}\)! Yani \(M = 4\) <strong>ÇALIŞMAZ!</strong></li>
        <li><strong>\(M = 8\) dene (her \(n \in \mathbb{Z}\) için):</strong>
          \[ k(n) = \frac{8^2}{16} - \frac{n \cdot 8}{8} = \frac{64}{16} - n = 4 - n \in \mathbb{Z} \qquad \forall n \in \mathbb{Z} \;\checkmark! \]
        </li>
      </ol>
      <p><em>Ek titizlik (Kosinüsün çiftliği kontrolü):</em> \(\cos(\alpha) = \cos(-\alpha)\) yüzünden \(\frac{\pi}{8}(n-M)^2 = -\frac{\pi}{8}n^2 + 2\pi k\) olabilir mi? Bu \(\frac{2n^2 - 2nM + M^2}{16} \in \mathbb{Z}\) ister ki \(n\) değişirken \(n^2/8\) terimi tam sayı kalmaz! Demek ki \(8\)'den küçük hiçbir \(M\) çalışmaz.</p>
      <p><strong>Sonuç (c):</strong> \(\boxed{M = 8 \implies \text{PERİYODİK (periodisch)!}}\)</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(k\)'nın sabit bir tam sayı olması gerekmez; \(n\)'ye bağlı bir tam sayı (\(4 - n\)) olması yeterlidir! Çünkü her \(n\) noktasında açıya \(2\pi \cdot (4-n)\) gibi bir tam tur eklemek kosinüsün değerini zerre kadar değiştirmez!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (Şık c — Gözle İspat): n = 0…9 Değer Tablosu ile M = 4 Tuzağını Gör!">
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>\(n\)</th><th>\(0\)</th><th>\(1\)</th><th>\(2\)</th><th>\(3\)</th><th>\(4\)</th><th>\(5\)</th><th>\(6\)</th><th>\(7\)</th><th>\(8\)</th><th>\(9\)</th></tr>
          </thead>
          <tbody>
            <tr><td>Açı \(\frac{\pi}{8}n^2\)</td><td>\(0\)</td><td>\(\frac{\pi}{8}\)</td><td>\(\frac{\pi}{2}\)</td><td>\(\frac{9\pi}{8}\)</td><td>\(2\pi\)</td><td>\(\frac{25\pi}{8}\)</td><td>\(\frac{9\pi}{2}\)</td><td>\(\frac{49\pi}{8}\)</td><td>\(8\pi\)</td><td>\(\frac{81\pi}{8}\)</td></tr>
            <tr><td>\(s(n)\)</td><td>\(+1\)</td><td>\(+\cos\frac{\pi}{8}\)</td><td>\(0\)</td><td>\(-\cos\frac{\pi}{8}\)</td><td>\(+1\)</td><td>\(-\cos\frac{\pi}{8}\)</td><td>\(0\)</td><td>\(+\cos\frac{\pi}{8}\)</td><td><strong>\(+1\)</strong></td><td><strong>\(+\cos\frac{\pi}{8}\)</strong></td></tr>
          </tbody>
        </table>
      </div>
      <p>Tabloya bak: \(s(4) = s(0) = +1\) olduğu için sadece \(n=0\) ve \(n=4\)'e bakanlar \(M=4\) tuzağına düşüyor! Oysa \(n=1\)'de \(+\cos(\frac{\pi}{8}) \approx +0{,}924\) iken \(n = 1 + 4 = 5\)'te \(-\cos(\frac{\pi}{8}) \approx -0{,}924\) (işaret ters!). Bütün dizi ilk kez <strong>\(M = 8\)</strong> adım sonra (\(n = 8, 9, \dots\)) birebir başa sarıyor!</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(M=4\)'ün neden bozulduğunu ve \(M=8\)'in nasıl eksiksiz tekrar ettiğini somut sayılarla görselleştirdik; bu tabloyu bir kez gören öğrenci 4.8(c)'yi ömür boyu unutmaz.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (Şık d): s(n) = cos((π/2)n) · cos((π/4)n) → M = 8">
      <p>İki kosinüsün çarpımını önce trigonometrik çarpım-toplam özdeşliği \(\cos(\alpha)\cos(\beta) = \frac{1}{2}[\cos(\alpha-\beta) + \cos(\alpha+\beta)]\) ile iki kosinüsün toplamına çevirelim (\(\alpha = \frac{\pi}{2}n\), \(\beta = \frac{\pi}{4}n\)):</p>
      \[
      \begin{aligned}
      s(n) &= \frac{1}{2}\left[\cos\!\left(\frac{\pi}{2}n - \frac{\pi}{4}n\right) + \cos\!\left(\frac{\pi}{2}n + \frac{\pi}{4}n\right)\right] \\
           &= \frac{1}{2}\left[\cos\!\left(\frac{\pi}{4}n\right) + \cos\!\left(\frac{3\pi}{4}n\right)\right] \\
           &= \frac{1}{2}\left[\cos\!\left(\frac{2\pi}{8}n\right) + \cos\!\left(3 \cdot \frac{2\pi}{8}n\right)\right]
      \end{aligned}
      \]
      <p>Her iki terimin kendi periyodunu bulalım:</p>
      <ul>
        <li>1. terim: \(\frac{2\pi}{8}M_1 = 2\pi k_1 \implies M_1 = 8k_1 \implies M_1 = 8\).</li>
        <li>2. terim: \(\frac{6\pi}{8}M_2 = 2\pi k_2 \implies \frac{3}{4}M_2 = k_2 \implies M_2 = \frac{4}{3}k_2 \implies M_2 = 8\) (dikkat: \(\frac{3\pi}{4}M_2 = 2\pi k_2 \implies M_2 = \frac{8}{3}k_2\), en küçük tam sayı \(k_2 = 3 \implies M_2 = 8\)!).</li>
      </ul>
      <p>Ortak en küçük periyot: \(\operatorname{kgV}(8, 8) = 8\). (\(M=4\)'te neden olmaz? \(s(0) = \cos(0)\cos(0) = 1\), ama \(s(4) = \cos(2\pi)\cos(\pi) = 1\cdot(-1) = -1 \neq 1\)!)</p>
      <p><strong>Sonuç (d):</strong> \(\boxed{M = 8 \implies \text{PERİYODİK (periodisch)}}\)!</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Çarpım hâlindeki iki periyodik sinyalin en küçük periyodu bazen bileşenlerin EKOK'undan daha küçük çıkabilir (çünkü eksi işaretler birbirini götürebilir!). Bu yüzden çarpımı toplama açıp (\(s(0)\) ile \(s(4)\)'ü kıyaslayarak) en küçük periyodun gerçekten \(8\) olduğunu kesinleştirdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 (Şık e): 3 Bileşenli Toplam → EKOK (kgV) ile M = 16">
      <p>Verilen sinyal: \(s(n) = 2\cos\!\left(\frac{\pi}{4}n\right) + \sin\!\left(\frac{\pi}{8}n\right) - 2\cos\!\left(\frac{\pi}{2}n + \frac{\pi}{6}\right)\). Her terimi standart \(\frac{2\pi}{M_i}n\) biçimine yazalım:</p>
      <ol>
        <li>\(2\cos\!\left(\frac{\pi}{4}n\right) = 2\cos\!\left(\frac{2\pi}{8}n\right) \implies M_1 = 8\).</li>
        <li>\(\sin\!\left(\frac{\pi}{8}n\right) = \sin\!\left(\frac{2\pi}{16}n\right) \implies M_2 = 16\).</li>
        <li>\(-2\cos\!\left(\frac{\pi}{2}n + \frac{\pi}{6}\right) = -2\cos\!\left(\frac{2\pi}{4}n + \frac{\pi}{6}\right) \implies M_3 = 4\) (sabit \(+\frac{\pi}{6}\) fazı periyodu değiştirmez).</li>
      </ol>
      <p>Üç farklı frekanslı bileşenin toplamının ortak en küçük periyodu, bireysel periyotların <strong>en küçük ortak katıdır</strong> (<span class="de-term" data-tr="En küçük ortak kat (EKOK)">kleinstes gemeinsames Vielfaches, kgV</span>):</p>
      \[ M = \operatorname{kgV}(M_1,\, M_2,\, M_3) = \operatorname{kgV}(8,\, 16,\, 4) = \boxed{16 \implies \text{PERİYODİK (periodisch)}} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> 16 sayısı hem 8'e (\(16 = 2 \cdot 8\)), hem 16'ya (\(16 = 1 \cdot 16\)), hem de 4'e (\(16 = 4 \cdot 4\)) tam bölündüğü için 16 adım sonra üç terimin hepsi aynı anda kendi başlangıç fazına döner!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>4.8(a)'da \(M = 7\) adım sonra faz artışı \(\frac{6\pi}{7}\cdot 7 = 6\pi = 3 \cdot 2\pi\) (tam 3 tur ✓). 4.8(c)'de \(n=0 \to 8\) için \(s(8)=\cos(8\pi)=1=s(0)\) ve \(n=1 \to 9\) için \(s(9)=\cos(\frac{81\pi}{8}) = \cos(10\pi + \frac{\pi}{8}) = \cos(\frac{\pi}{8}) = s(1)\) ✓! 4.8(e)'de üç bileşen de \(M=16\) sonunda tam tur atar (\(4\pi,\, 2\pi,\, 8\pi\)) ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(\cos(\frac{\pi}{8}n^2)\) İçin \(M = 4\) veya “Periyodik Değil” Yazma!</div>
    <p>Aufgabe 4.8(c) RWTH ET3 sınavlarında en çok puan eleyen sorulardan biridir. Aklında şu iki kuralı tut: (1) Sürekli \(\cos(\frac{\pi}{8}t^2)\) (chirp sinyali) periyodik <strong>değildir</strong>, fakat ayrık \(\cos(\frac{\pi}{8}n^2)\) tam sayılarda \(M=8\) ile <strong>PERİYODİKTİR</strong>! (2) Sadece \(n=0\) için \(\frac{M^2}{16} \in \mathbb{Z}\) bakıp \(M=4\) dersen \(-\frac{nM}{8}\) teriminin yarım kalacağını kaçırırsın — mutlaka <strong>her iki terimin de</strong> tam sayı olduğunu kontrol et!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.9 (a–c)                                                      -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-9">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.9 (a–c) — Ayrık Zaman Konvolüsyonu (Diskrete Faltung) ve Kaydırma Özelliği</div>
    <span class="page-ref">Kitap S. 12 (PDF S. 18) • Çözüm S. 43 (PDF S. 49)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Aşağıdaki iki ayrık dizi verilmektedir:</p>
    \[ s(n) = \delta(n) + 2\delta(n - 1) - \delta(n - 3), \qquad h(n) = 2\delta(n + 1) + 2\delta(n - 1) \]
    <p>Aşağıdaki konvolüsyonları (<span class="de-term" data-tr="Konvolüsyon">Faltung</span>) hesaplayınız ve tüm karakteristik değerleri belirterek çiziniz:</p>
    <p><strong>a)</strong> \(g_1(n) = s(n) * h(n)\) &emsp;&emsp;
    <strong>b)</strong> \(g_2(n) = s(n + 2) * h(n)\) &emsp;&emsp;
    <strong>c)</strong> \(g_3(n) = s(n) * h(n + 2)\)</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Ayrık Konvolüsyon = Polinom Çarpması Gibi Dağıtma!</div>
    <p>Sonlu uzunluklu iki ayrık diziyi \(\delta(n - k)\) cinsinden yazdıysan, konvolüsyon gözünde hiç büyümesin! Tek kural şu: <strong>katsayıları çarp, gecikmeleri topla!</strong> Yani \(a\,\delta(n - n_1) * b\,\delta(n - n_2) = (ab)\,\delta\big(n - (n_1 + n_2)\big)\). Örneğin \(h(n)\) içinde \(+1\) (yani \(n_2 = -1\), 1 birim sola) ve \(-1\) (\(n_2 = +1\), 1 birim sağa) olduğuna göre, \(g_1(n)\) basitçe \(s(n)\)'nin \(2\) katının 1 birim sola kaymış hâli ile 1 birim sağa kaymış hâlinin toplamıdır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a — Dağıtma): s(n) * h(n) çarpımını tüm 3 × 2 = 6 terime aç">
      <p>Konvolüsyonun toplama üzerine dağılma özelliğiyle \(s(n)\)'deki 3 terimin her birini \(h(n)\)'deki 2 terimle tek tek konvolüsyona sokuyoruz (\(\delta(n-a)*\delta(n-b) = \delta(n-a-b)\)):</p>
      \[
      \begin{aligned}
      g_1(n) &= \big[\delta(n) + 2\delta(n - 1) - \delta(n - 3)\big] * \big[2\delta(n + 1) + 2\delta(n - 1)\big] \\
             &= \delta(n)*2\delta(n + 1) + \delta(n)*2\delta(n - 1) \\
             &\quad + 2\delta(n - 1)*2\delta(n + 1) + 2\delta(n - 1)*2\delta(n - 1) \\
             &\quad - \delta(n - 3)*2\delta(n + 1) - \delta(n - 3)*2\delta(n - 1)
      \end{aligned}
      \]
      <p>Her bir ikili terimin katsayısını çarpıp içindeki kaydırmaları topluyoruz:</p>
      <ul>
        <li>\(1 \cdot 2\,\delta(n + 0 + 1) = +2\delta(n + 1)\) &emsp;(\(n = -1\))</li>
        <li>\(1 \cdot 2\,\delta(n + 0 - 1) = +2\delta(n - 1)\) &emsp;(\(n = +1\))</li>
        <li>\(2 \cdot 2\,\delta(n - 1 + 1) = +4\delta(n)\) &emsp;(\(n = 0\))</li>
        <li>\(2 \cdot 2\,\delta(n - 1 - 1) = +4\delta(n - 2)\) &emsp;(\(n = +2\))</li>
        <li>\((-1)\cdot 2\,\delta(n - 3 + 1) = -2\delta(n - 2)\) &emsp;(\(n = +2\))</li>
        <li>\((-1)\cdot 2\,\delta(n - 3 - 1) = -2\delta(n - 4)\) &emsp;(\(n = +4\))</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(3 \times 2 = 6\) terimin hepsini tek tek yazmak, özellikle \(\delta(n - 1) * \delta(n + 1) = \delta(n)\) ve \(\delta(n - 3) * \delta(n + 1) = \delta(n - 2)\) işaretlerini şaşırmamızı tamamen önler.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a — Benzer terimleri topla): g₁(n) son formülü ve değer tablosu">
      <p>Aynı indise düşen terimleri (burada yalnızca \(n = 2\): \(+4 - 2 = +2\)) birleştirip artan \(n\) sırasıyla yazıyoruz:</p>
      \[ \boxed{g_1(n) = 2\delta(n + 1) + 4\delta(n) + 2\delta(n - 1) + 2\delta(n - 2) - 2\delta(n - 4)} \]
      <div class="table-wrap">
        <table class="sym-table">
          <thead>
            <tr><th>\(n\)</th><th>\(-2\)</th><th>\(-1\)</th><th>\(0\)</th><th>\(1\)</th><th>\(2\)</th><th>\(3\)</th><th>\(4\)</th><th>\(5\)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>\(g_1(n)\)</strong></td><td>\(0\)</td><td><strong>\(2\)</strong></td><td><strong>\(4\)</strong></td><td><strong>\(2\)</strong></td><td><strong>\(2\)</strong></td><td><strong>\(0\)</strong></td><td><strong>\(-2\)</strong></td><td>\(0\)</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Dikkat:</strong> \(n = 3\) noktasında terim çıkmadığı için \(g_1(3) = 0\)'dır!</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Grafikte \(n = 3\)'te sıfır boşluğu olduğunu açıkça vurguladık; çizimde \(n = 4\) yerine yanlışlıkla \(n = 3\)'e \(-2\) çizme hatasını önledik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): g₂(n) = s(n + 2) * h(n) — Kaydırma özelliğini kullan">
      <p>Herhangi bir diziyi \(2\) birim sola kaydırmak, o diziyi \(\delta(n + 2)\) ile konvolüsyona sokmak demektir: \(s(n + 2) = s(n) * \delta(n + 2)\). Konvolüsyonun birleşme (<span class="de-term" data-tr="Birleşme özelliği">Assoziativität</span>) ve değişme özellikleriyle:</p>
      \[
      \begin{aligned}
      g_2(n) &= s(n + 2) * h(n) \\
             &= \big[s(n) * \delta(n + 2)\big] * h(n) \\
             &= \big[s(n) * h(n)\big] * \delta(n + 2) \\
             &= g_1(n) * \delta(n + 2) = \boxed{g_1(n + 2)}
      \end{aligned}
      \]
      <p>Açık hâli (\(g_1\) içindeki her \(n\)'nin yerine \(n + 2\) yaz \(\implies\) tüm çubuklar <strong>2 birim SOLA</strong> kayar):</p>
      \[ g_2(n) = 2\delta(n + 3) + 4\delta(n + 2) + 2\delta(n + 1) + 2\delta(n) - 2\delta(n - 2) \]
      <p>Değerler: \(g_2(-3)=2,\; g_2(-2)=4,\; g_2(-1)=2,\; g_2(0)=2,\; g_2(1)=0,\; g_2(2)=-2\).</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(s(n+2)\) ile \(h(n)\)'yi baştan 6 terim çarpmaya gerek yok! LSI sistemin kaymayla değişmezlik (<em>Schiebeinvarianz</em>) özü tam olarak budur: giriş 2 birim sola kayarsa çıkış da aynen 2 birim sola kayar!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c): g₃(n) = s(n) * h(n + 2) — Aynı sonuç!">
      <p>Bu kez \(h(n + 2) = h(n) * \delta(n + 2)\) yazıyoruz:</p>
      \[
      \begin{aligned}
      g_3(n) &= s(n) * h(n + 2) \\
             &= s(n) * \big[h(n) * \delta(n + 2)\big] \\
             &= \big[s(n) * h(n)\big] * \delta(n + 2) \\
             &= \boxed{g_1(n + 2) = g_2(n)}
      \end{aligned}
      \]
      <p><strong>Sonuç:</strong> \(g_3(n)\), \(g_2(n)\) ile birebir aynıdır; yani \(g_1(n)\) grafiğinin 2 birim sola kaydırılmış hâlidir!</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Kaydırmanın iki faktörden hangisinde olduğu sonucu değiştirmez — genel kural: \(s(n - n_1) * h(n - n_2) = g_1\big(n - (n_1 + n_2)\big)\).</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="k4a-svg-4-9" viewBox="0 0 820 235" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.9 Ayrık Konvolüsyon Stem Grafikleri g1 ve g2=g3">
      <rect x="6" y="6" width="808" height="223" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Left: g1(n) -->
      <text x="205" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">a) g₁(n) = s(n) * h(n)</text>
      <line x1="28" y1="150" x2="384" y2="150" stroke="var(--text-muted)" stroke-width="1.5" />
      <polygon points="389,150 380,146 380,154" fill="var(--text-muted)" />
      <line x1="128" y1="44" x2="128" y2="205" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="394" y="154" font-size="11" fill="var(--text-muted)">n</text>
      <!-- scale left: n=0 at 128, step 46 px; 1 amp = 22 px -->
      <!-- n=-1 (82): +2 => y=106 -->
      <line x1="82" y1="150" x2="82" y2="106" stroke="var(--rwth-blue)" stroke-width="2.8" /><circle cx="82" cy="106" r="4.8" fill="var(--rwth-blue)" /><text x="82" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">2</text>
      <!-- n=0 (128): +4 => y=62 -->
      <line x1="128" y1="150" x2="128" y2="62" stroke="var(--rwth-blue)" stroke-width="2.8" /><circle cx="128" cy="62" r="4.8" fill="var(--rwth-blue)" /><text x="128" y="53" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">4</text>
      <!-- n=1 (174): +2 => y=106 -->
      <line x1="174" y1="150" x2="174" y2="106" stroke="var(--rwth-blue)" stroke-width="2.8" /><circle cx="174" cy="106" r="4.8" fill="var(--rwth-blue)" /><text x="174" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">2</text>
      <!-- n=2 (220): +2 => y=106 -->
      <line x1="220" y1="150" x2="220" y2="106" stroke="var(--rwth-blue)" stroke-width="2.8" /><circle cx="220" cy="106" r="4.8" fill="var(--rwth-blue)" /><text x="220" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">2</text>
      <!-- n=3 (266): 0 -->
      <circle cx="266" cy="150" r="3.8" fill="var(--text-muted)" />
      <!-- n=4 (312): -2 => y=194 -->
      <line x1="312" y1="150" x2="312" y2="194" stroke="var(--accent-red)" stroke-width="2.8" /><circle cx="312" cy="194" r="4.8" fill="var(--accent-red)" /><text x="312" y="211" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">−2</text>
      <!-- ticks left -->
      <text x="82" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1</text>
      <text x="128" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="174" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="220" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="266" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="312" y="142" text-anchor="middle" font-size="10" fill="var(--text-muted)">4</text>

      <!-- Divider -->
      <line x1="410" y1="20" x2="410" y2="215" stroke="var(--border)" stroke-dasharray="4,4" />

      <!-- Right: g2(n) = g3(n) = g1(n+2) -->
      <text x="615" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">b) &amp; c) g₂(n) = g₃(n) = g₁(n + 2)  (2 birim SOLA kaymış!)</text>
      <line x1="432" y1="150" x2="788" y2="150" stroke="var(--text-muted)" stroke-width="1.5" />
      <polygon points="793,150 784,146 784,154" fill="var(--text-muted)" />
      <line x1="624" y1="44" x2="624" y2="205" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="798" y="154" font-size="11" fill="var(--text-muted)">n</text>
      <!-- scale right: n=0 at 624, step 46 px => n=-3:486, -2:532, -1:578, 0:624, 1:670, 2:716 -->
      <line x1="486" y1="150" x2="486" y2="106" stroke="var(--accent-purple)" stroke-width="2.8" /><circle cx="486" cy="106" r="4.8" fill="var(--accent-purple)" /><text x="486" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">2</text>
      <line x1="532" y1="150" x2="532" y2="62" stroke="var(--accent-purple)" stroke-width="2.8" /><circle cx="532" cy="62" r="4.8" fill="var(--accent-purple)" /><text x="532" y="53" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">4</text>
      <line x1="578" y1="150" x2="578" y2="106" stroke="var(--accent-purple)" stroke-width="2.8" /><circle cx="578" cy="106" r="4.8" fill="var(--accent-purple)" /><text x="578" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">2</text>
      <line x1="624" y1="150" x2="624" y2="106" stroke="var(--accent-purple)" stroke-width="2.8" /><circle cx="624" cy="106" r="4.8" fill="var(--accent-purple)" /><text x="624" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">2</text>
      <circle cx="670" cy="150" r="3.8" fill="var(--text-muted)" />
      <line x1="716" y1="150" x2="716" y2="194" stroke="var(--accent-red)" stroke-width="2.8" /><circle cx="716" cy="194" r="4.8" fill="var(--accent-red)" /><text x="716" y="211" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">−2</text>
      <!-- ticks right -->
      <text x="486" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">−3</text>
      <text x="532" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">−2</text>
      <text x="578" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1</text>
      <text x="624" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="670" y="166" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="716" y="142" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
    </svg>
    <div class="diagram-caption">Şekil 6 (Aufgabe 4.9): Sol tarafta \(g_1(n)\) stem grafiği; sağ tarafta \(+2\) kaydırmasıyla birebir 2 birim sola ötelenen \(g_2(n) = g_3(n) = g_1(n+2)\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p><strong>1) Toplam Kontrolü:</strong> \(\sum s(n) = 1 + 2 - 1 = 2\), \(\sum h(n) = 2 + 2 = 4\). Konvolüsyon elemanlarının toplamı daima iki dizinin toplamlarının çarpımına eşittir: \(2 \times 4 = 8\). Kontrol: \(g_1\) toplamı \(= 2 + 4 + 2 + 2 + 0 + (-2) = 8\) ✓!<br />
    <strong>2) Destek Aralığı Kontrolü:</strong> \(s\) desteği \([0, 3]\), \(h\) desteği \([-1, +1] \implies g_1\) desteği \([0+(-1),\; 3+1] = [-1, +4]\) ✓! \(g_2, g_3\) desteği 2 sola kayıp \([-3, +2]\) ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(g_1(n + 2)\) Sola Kayar, Sağa Değil!</div>
    <p>İçerideki \(+2\) işaretini görüp grafiği sağa kaydırmak en sık yapılan işaretsel hatadır! Hızlı kontrol: \(g_1\)'in en büyük değeri olan \(4\), \(n = 0\) indeksindeydi. \(g_1(n + 2)\) içinde \(n + 2 = 0 \iff n = -2\)! Demek ki tepe noktası \(n = 0\)'dan \(n = -2\)'ye (yani <strong>2 birim SOLA</strong>) taşınmıştır!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.10 (a–b)                                                     -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-10">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.10 (a–b) — 3'lü LSI Kaskad Dekonvolüsyonu (\(h_1 = [1, 3, 3, 2, 1]\)) &amp; Fark Yanıtı</div>
    <span class="page-ref">Kitap S. 12–13 (PDF S. 18–19, Abb. 4.2) • Çözüm S. 43 (PDF S. 49)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> Abb. 4.2(i)'de gösterildiği gibi üç LSI sistem art arda (seri) bağlanmıştır: \(s(n) \to [h_1(n)] \to [h_2(n)] \to [h_2(n)] \to g(n)\). Parça dürtü yanıtlarından biri \(h_2(n) = \varepsilon(n) - \varepsilon(n - 2)\) olarak verilmiştir. Çıkışta Abb. 4.2(ii)'deki toplam dürtü yanıtı \(h(n)\) gözlenmektedir: \(h(0)=1,\, h(1)=5,\, h(2)=10,\, h(3)=11,\, h(4)=8,\, h(5)=4,\, h(6)=1\) (diğer tüm \(n\)'lerde \(0\)).</p>
    <p><strong>a)</strong> Bilinmeyen dürtü yanıtı \(h_1(n)\)'yi belirleyiniz.<br />
    <strong>b)</strong> Toplam sistemin \(s(n) = \delta(n) - \delta(n - 1)\) girişine vereceği yanıtı \(g(n)\) belirleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Domino Taşları Gibi Baştan Sona Çözen Ters Konvolüsyon (Dekonvolüsyon)</div>
    <p>Elinde 3'lü bir zincir var ve toplam çıkış \(h(n)\) ile son iki bloğun aynı \(h_2(n)\) olduğu biliniyor; ilk blok \(h_1(n)\) gizli! Önce iki özdeş \(h_2\)'yi tek bir blokta birleştiriyoruz: \(h_2 * h_2 = [1, 2, 1]\). Bu bize her \(n\) için \(h(n) = h_1(n) + 2h_1(n-1) + h_1(n-2)\) denklemini veriyor. Kausalite sayesinde \(n < 0\)'da her şey sıfır olduğu için, \(n = 0\)'dan başlayarak her adımda <strong>sadece 1 tane bilinmeyen</strong> kalıyor — domino taşları gibi teker teker dökülüyor!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 6</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): h₂(n)'yi açık yaz ve h₂(n) * h₂(n) ara bloğunu hesapla">
      <p>Verilen \(h_2(n) = \varepsilon(n) - \varepsilon(n - 2)\) iki birim basamağın farkıdır: \(\varepsilon(n)\) \(n \ge 0\)'da \(1\), \(\varepsilon(n - 2)\) \(n \ge 2\)'de \(1\) olduğu için çıkarınca yalnızca \(n = 0\) ve \(n = 1\) kalır:</p>
      \[ h_2(n) = \delta(n) + \delta(n - 1) \]
      <p>İki özdeş \(h_2\) bloğunun seri bağlantısı \(h_{22}(n) := h_2(n) * h_2(n)\):</p>
      \[
      \begin{aligned}
      h_{22}(n) &= \big[\delta(n) + \delta(n - 1)\big] * \big[\delta(n) + \delta(n - 1)\big] \\
                &= \delta(n) + \delta(n - 1) + \delta(n - 1) + \delta(n - 2) \\
                &= \delta(n) + 2\delta(n - 1) + \delta(n - 2)
      \end{aligned}
      \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Üçlü kaskad \(h = h_1 * h_2 * h_2\)'yi önce bilinen iki bloğu birleştirerek ikili kaskada \(h = h_1 * h_{22}\) indirgedik; böylece tek bir dekonvolüsyon geçişiyle doğrudan \(h_1(n)\)'ye ulaşacağız.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a): h(n) ile h₁(n) arasındaki özyineleme denklemini ve kausaliteyi kur">
      <p>Toplam dürtü yanıtı \(h(n) = h_1(n) * h_{22}(n)\)'dir. \(h_{22}(n) = \delta(n) + 2\delta(n - 1) + \delta(n - 2)\) ile konvolüsyon yapıyoruz:</p>
      \[ h(n) = h_1(n) * \big[\delta(n) + 2\delta(n - 1) + \delta(n - 2)\big] = h_1(n) + 2h_1(n - 1) + h_1(n - 2) \]
      <p><strong>Kausalite (Nedensellik) İspatı:</strong> Abb. 4.2(ii)'de toplam dürtü yanıtı \(h(n) = 0\) her \(n < 0\) için (yani kausal) ve \(h_2(n)\) de kausal (desteği \([0,1]\), \(h_{22}\) desteği \([0,2]\)). Eğer \(h_1(n)\) negatif bir \(n_a < 0\) indeksinde başlasaydı, konvolüsyonun en sol sıfır dışı noktası \(n_a + 0 = n_a < 0\) olur ve \(h(n_a) = h_1(n_a) \neq 0\) çıkardı — çelişki! Dolayısıyla <strong>\(h_1(n) = 0\) her \(n < 0\) için</strong> (kausal) olmak zorundadır!</p>
      <p>Denklemden \(h_1(n)\)'yi yalnız bırakalım:</p>
      \[ h_1(n) = h(n) - 2h_1(n - 1) - h_1(n - 2) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Önce \(n < 0\) için \(h_1(n) = 0\) olduğunu kanıtlamak zorunluydu; bu başlangıç koşulu olmadan \(n = 0\) denkleminde 3 bilinmeyen kalırdı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (a): n = 0, 1, 2, 3, 4 için h₁(n) değerlerini adım adım çöz">
      <p>\(h(n) = [1,\, 5,\, 10,\, 11,\, 8,\, 4,\, 1]\) (\(n = 0\dots 6\)) değerlerini \(h_1(n) = h(n) - 2h_1(n-1) - h_1(n-2)\) formülüne sırayla yerleştiriyoruz:</p>
      <ul>
        <li><strong>\(n = 0\):</strong> \(h_1(0) = h(0) - 2\underbrace{h_1(-1)}_{0} - \underbrace{h_1(-2)}_{0} = 1 - 0 - 0 = \mathbf{1}\).</li>
        <li><strong>\(n = 1\):</strong> \(h_1(1) = h(1) - 2h_1(0) - \underbrace{h_1(-1)}_{0} = 5 - 2(1) - 0 = 5 - 2 = \mathbf{3}\).</li>
        <li><strong>\(n = 2\):</strong> \(h_1(2) = h(2) - 2h_1(1) - h_1(0) = 10 - 2(3) - 1 = 10 - 6 - 1 = \mathbf{3}\).</li>
        <li><strong>\(n = 3\):</strong> \(h_1(3) = h(3) - 2h_1(2) - h_1(1) = 11 - 2(3) - 3 = 11 - 6 - 3 = \mathbf{2}\).</li>
        <li><strong>\(n = 4\):</strong> \(h_1(4) = h(4) - 2h_1(3) - h_1(2) = 8 - 2(2) - 3 = 8 - 4 - 3 = \mathbf{1}\).</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Her satırda sadece bir önceki iki satırda bulduğumuz kesin sayıları yerine koyduk; sıfır tahmin, %100 cebirsel akış!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (a — Bitiş kontrolü): n = 5, 6, 7 için sıfırlanmayı doğrula ve h₁(n)'yi yaz">
      <p>Sakın \(n = 4\)'te bırakma — \(n = 5\) ve \(n = 6\)'da gerçekten sıfır çıktığını doğrulamak hem cevabın sonluluğunu kanıtlar hem de yukarıda işlem hatası yapmadığımızın <strong>otomatik sağlamasıdır</strong>!</p>
      <ul>
        <li><strong>\(n = 5\):</strong> \(h_1(5) = h(5) - 2h_1(4) - h_1(3) = 4 - 2(1) - 2 = 4 - 4 = \mathbf{0}\) ✓!</li>
        <li><strong>\(n = 6\):</strong> \(h_1(6) = h(6) - 2h_1(5) - h_1(4) = 1 - 2(0) - 1 = 1 - 1 = \mathbf{0}\) ✓!</li>
        <li><strong>\(n \ge 7\):</strong> \(h(n) = 0\), \(h_1(n-1) = 0\), \(h_1(n-2) = 0 \implies h_1(n) = \mathbf{0}\) her \(n \ge 5\) için!</li>
      </ul>
      <p><strong>Sonuç (a):</strong></p>
      \[ \boxed{h_1(n) = \delta(n) + 3\delta(n - 1) + 3\delta(n - 2) + 2\delta(n - 3) + \delta(n - 4)} \qquad \big(h_1 = [1, 3, 3, 2, 1]\big) \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(h\) desteği \([0, 6]\) ve \(h_{22}\) desteği \([0, 2]\) olduğundan \(h_1\) desteği en fazla \([0, 6 - 2] = [0, 4]\) olabilirdi; \(n=5\) ve \(n=6\)'da tam \(0\) çıkması önceki 5 değerin hepsinin %100 doğru olduğunu kanıtladı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (b): s(n) = δ(n) − δ(n − 1) için toplam sistem çıkışı g(n)">
      <p>Toplam LSI sistemin dürtü yanıtı \(h(n)\) zaten Abb. 4.2(ii)'de veriliyor! Çıkış sinyali \(g(n) = s(n) * h(n)\)'dir:</p>
      \[ g(n) = \big[\delta(n) - \delta(n - 1)\big] * h(n) = h(n) - h(n - 1) \]
      <p>Yani her \(n\) indeksinde \(h(n)\)'nin mevcut değerinden hemen <strong>bir önceki</strong> değerini \(h(n - 1)\) çıkarıyoruz (ayrık birinci fark!):</p>
      <ul>
        <li>\(n < 0\): \(0 - 0 = 0\)</li>
        <li>\(n = 0\): \(h(0) - h(-1) = 1 - 0 = \mathbf{+1}\)</li>
        <li>\(n = 1\): \(h(1) - h(0) = 5 - 1 = \mathbf{+4}\)</li>
        <li>\(n = 2\): \(h(2) - h(1) = 10 - 5 = \mathbf{+5}\)</li>
        <li>\(n = 3\): \(h(3) - h(2) = 11 - 10 = \mathbf{+1}\)</li>
        <li>\(n = 4\): \(h(4) - h(3) = 8 - 11 = \mathbf{-3}\)</li>
        <li>\(n = 5\): \(h(5) - h(4) = 4 - 8 = \mathbf{-4}\)</li>
        <li>\(n = 6\): \(h(6) - h(5) = 1 - 4 = \mathbf{-3}\)</li>
        <li>\(n = 7\): \(h(7) - h(6) = 0 - 1 = \mathbf{-1}\) &emsp;<em>(← UNUTULAN SON DEĞER!)</em></li>
        <li>\(n \ge 8\): \(0 - 0 = 0\)</li>
      </ul>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(h(n)\) \(n = 6\)'da bitse bile \(h(n - 1)\) \(n = 7\)'de hâlâ \(h(6) = 1\) değerine sahiptir! Bu yüzden \(g(7) = 0 - 1 = -1\) terimini kesinlikle unutmamalıyız.</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 (b — Kapalı yazım): g(n) son sonucu">
      \[ \boxed{g(n) = \delta(n) + 4\delta(n - 1) + 5\delta(n - 2) + \delta(n - 3) - 3\delta(n - 4) - 4\delta(n - 5) - 3\delta(n - 6) - \delta(n - 7)} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> Çıkışı hem değer listesi \([1, 4, 5, 1, -3, -4, -3, -1]\) hem de \(\delta\) toplamı biçiminde özetledik.</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg id="k4a-svg-4-10" viewBox="0 0 820 355" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.10 Kaskad Sistemi ve Ayrık Stem Grafikleri">
      <rect x="6" y="6" width="808" height="343" rx="12" fill="var(--surface-alt)" stroke="var(--border)" />
      <!-- Top banner: 3-block cascade Abb. 4.2(i) -->
      <text x="410" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Abb. 4.2(i): 3'lü LSI Kaskad Zinciri  (h = h₁ * h₂ * h₂)</text>
      <text x="86" y="62" font-size="11.5" font-weight="700" fill="var(--text)">s(n)</text>
      <line x1="114" y1="58" x2="162" y2="58" stroke="var(--rwth-blue)" stroke-width="2" /><polygon points="166,58 158,54 158,62" fill="var(--rwth-blue)" />
      <rect x="168" y="39" width="118" height="38" rx="8" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2.2" />
      <text x="227" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-green)">h₁(n) = ?</text>
      <line x1="286" y1="58" x2="334" y2="58" stroke="var(--rwth-blue)" stroke-width="2" /><polygon points="338,58 330,54 330,62" fill="var(--rwth-blue)" />
      <rect x="340" y="39" width="118" height="38" rx="8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="399" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">h₂(n)</text>
      <line x1="458" y1="58" x2="506" y2="58" stroke="var(--rwth-blue)" stroke-width="2" /><polygon points="510,58 502,54 502,62" fill="var(--rwth-blue)" />
      <rect x="512" y="39" width="118" height="38" rx="8" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <text x="571" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">h₂(n)</text>
      <line x1="630" y1="58" x2="682" y2="58" stroke="var(--accent-purple)" stroke-width="2" /><polygon points="686,58 678,54 678,62" fill="var(--accent-purple)" />
      <text x="712" y="62" font-size="11.5" font-weight="800" fill="var(--accent-purple)">g(n)</text>

      <!-- Horizontal divider -->
      <line x1="22" y1="90" x2="798" y2="90" stroke="var(--border)" />

      <!-- Mid-left: h2*h2 = [1, 2, 1] -->
      <text x="205" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Ara Blok: h₂(n) * h₂(n) = [1, 2, 1]</text>
      <line x1="55" y1="184" x2="355" y2="184" stroke="var(--text-muted)" stroke-width="1.4" /><polygon points="360,184 352,180 352,188" fill="var(--text-muted)" />
      <line x1="130" y1="120" x2="130" y2="192" stroke="var(--text-muted)" stroke-width="1.3" />
      <!-- n=0 (130): 1 => 26px (y=158); n=1 (190): 2 => 52px (y=132); n=2 (250): 1 => y=158 -->
      <line x1="130" y1="184" x2="130" y2="158" stroke="var(--rwth-blue)" stroke-width="2.8" /><circle cx="130" cy="158" r="4.5" fill="var(--rwth-blue)" /><text x="130" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">1</text>
      <line x1="190" y1="184" x2="190" y2="132" stroke="var(--rwth-blue)" stroke-width="2.8" /><circle cx="190" cy="132" r="4.5" fill="var(--rwth-blue)" /><text x="190" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">2</text>
      <line x1="250" y1="184" x2="250" y2="158" stroke="var(--rwth-blue)" stroke-width="2.8" /><circle cx="250" cy="158" r="4.5" fill="var(--rwth-blue)" /><text x="250" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">1</text>
      <circle cx="310" cy="184" r="3.5" fill="var(--text-muted)" />
      <text x="130" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="190" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="250" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="310" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>

      <!-- Mid-right: Found h1(n) = [1, 3, 3, 2, 1] -->
      <text x="610" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">a) Bulunan h₁(n) = [1, 3, 3, 2, 1]</text>
      <line x1="440" y1="184" x2="778" y2="184" stroke="var(--text-muted)" stroke-width="1.4" /><polygon points="783,184 775,180 775,188" fill="var(--text-muted)" />
      <line x1="485" y1="120" x2="485" y2="192" stroke="var(--text-muted)" stroke-width="1.3" />
      <!-- step 48 px, 1 amp = 18 px -->
      <line x1="485" y1="184" x2="485" y2="166" stroke="var(--accent-green)" stroke-width="2.8" /><circle cx="485" cy="166" r="4.5" fill="var(--accent-green)" /><text x="485" y="158" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">1</text>
      <line x1="533" y1="184" x2="533" y2="130" stroke="var(--accent-green)" stroke-width="2.8" /><circle cx="533" cy="130" r="4.5" fill="var(--accent-green)" /><text x="533" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">3</text>
      <line x1="581" y1="184" x2="581" y2="130" stroke="var(--accent-green)" stroke-width="2.8" /><circle cx="581" cy="130" r="4.5" fill="var(--accent-green)" /><text x="581" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">3</text>
      <line x1="629" y1="184" x2="629" y2="148" stroke="var(--accent-green)" stroke-width="2.8" /><circle cx="629" cy="148" r="4.5" fill="var(--accent-green)" /><text x="629" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">2</text>
      <line x1="677" y1="184" x2="677" y2="166" stroke="var(--accent-green)" stroke-width="2.8" /><circle cx="677" cy="166" r="4.5" fill="var(--accent-green)" /><text x="677" y="158" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-green)">1</text>
      <circle cx="725" cy="184" r="3.5" fill="var(--text-muted)" />
      <text x="485" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="533" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="581" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="629" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="677" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">4</text>
      <text x="725" y="199" text-anchor="middle" font-size="10" fill="var(--text-muted)">5</text>

      <!-- Divider vertical mid -->
      <line x1="410" y1="96" x2="410" y2="205" stroke="var(--border)" stroke-dasharray="4,4" />
      <!-- Horizontal divider bottom -->
      <line x1="22" y1="210" x2="798" y2="210" stroke="var(--border)" />

      <!-- Bottom full width: b) g(n) = h(n) - h(n-1) = [1, 4, 5, 1, -3, -4, -3, -1] -->
      <text x="410" y="229" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-purple)">b) Fark Çıkışı g(n) = h(n) − h(n − 1) = [1, 4, 5, 1, −3, −4, −3, −1]</text>
      <line x1="70" y1="286" x2="755" y2="286" stroke="var(--text-muted)" stroke-width="1.5" /><polygon points="760,286 751,282 751,290" fill="var(--text-muted)" />
      <line x1="150" y1="234" x2="150" y2="338" stroke="var(--text-muted)" stroke-width="1.4" />
      <text x="768" y="290" font-size="11" fill="var(--text-muted)">n</text>
      <!-- scale: n=0 at 150, step 70 px; 1 amp = 9 px -->
      <!-- n=0 (150): +1 => y=277 -->
      <line x1="150" y1="286" x2="150" y2="277" stroke="var(--accent-purple)" stroke-width="3" /><circle cx="150" cy="277" r="4.5" fill="var(--accent-purple)" /><text x="150" y="269" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">+1</text>
      <!-- n=1 (220): +4 => y=250 -->
      <line x1="220" y1="286" x2="220" y2="250" stroke="var(--accent-purple)" stroke-width="3" /><circle cx="220" cy="250" r="4.5" fill="var(--accent-purple)" /><text x="220" y="242" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">+4</text>
      <!-- n=2 (290): +5 => y=241 -->
      <line x1="290" y1="286" x2="290" y2="241" stroke="var(--accent-purple)" stroke-width="3" /><circle cx="290" cy="241" r="4.5" fill="var(--accent-purple)" /><text x="290" y="233" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">+5</text>
      <!-- n=3 (360): +1 => y=277 -->
      <line x1="360" y1="286" x2="360" y2="277" stroke="var(--accent-purple)" stroke-width="3" /><circle cx="360" cy="277" r="4.5" fill="var(--accent-purple)" /><text x="360" y="269" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">+1</text>
      <!-- n=4 (430): -3 => y=313 -->
      <line x1="430" y1="286" x2="430" y2="313" stroke="var(--accent-red)" stroke-width="3" /><circle cx="430" cy="313" r="4.5" fill="var(--accent-red)" /><text x="430" y="330" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">−3</text>
      <!-- n=5 (500): -4 => y=322 -->
      <line x1="500" y1="286" x2="500" y2="322" stroke="var(--accent-red)" stroke-width="3" /><circle cx="500" cy="322" r="4.5" fill="var(--accent-red)" /><text x="500" y="339" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">−4</text>
      <!-- n=6 (570): -3 => y=313 -->
      <line x1="570" y1="286" x2="570" y2="313" stroke="var(--accent-red)" stroke-width="3" /><circle cx="570" cy="313" r="4.5" fill="var(--accent-red)" /><text x="570" y="330" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">−3</text>
      <!-- n=7 (640): -1 => y=295 -->
      <line x1="640" y1="286" x2="640" y2="295" stroke="var(--accent-red)" stroke-width="3" /><circle cx="640" cy="295" r="4.5" fill="var(--accent-red)" /><text x="640" y="312" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">−1</text>
      <!-- n=8 (710): 0 -->
      <circle cx="710" cy="286" r="3.5" fill="var(--text-muted)" />
      <!-- n ticks bottom -->
      <text x="150" y="302" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="220" y="302" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="290" y="302" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="360" y="302" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="430" y="278" text-anchor="middle" font-size="10" fill="var(--text-muted)">4</text>
      <text x="500" y="278" text-anchor="middle" font-size="10" fill="var(--text-muted)">5</text>
      <text x="570" y="278" text-anchor="middle" font-size="10" fill="var(--text-muted)">6</text>
      <text x="640" y="278" text-anchor="middle" font-size="10" fill="var(--text-muted)">7</text>
      <text x="710" y="302" text-anchor="middle" font-size="10" fill="var(--text-muted)">8</text>
    </svg>
    <div class="diagram-caption">Şekil 7 (Aufgabe 4.10): Üstte Abb. 4.2(i) 3'lü kaskad şeması; ortada \(h_2*h_2\) ve dekonvolüsyonla bulunan \(h_1(n) = [1, 3, 3, 2, 1]\); altta \(g(n) = h(n) - h(n-1)\) fark çıkışı.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p><strong>a) Şıkkı Toplam Kontrolü:</strong> \(\sum h_2 = 1 + 1 = 2 \implies \sum (h_2*h_2) = 2 \cdot 2 = 4\). Gözlenen \(\sum h = 1 + 5 + 10 + 11 + 8 + 4 + 1 = 40\). Bulduğumuz \(\sum h_1 = 1 + 3 + 3 + 2 + 1 = 10\). Kontrol: \(10 \times 4 = 40\) ✓!<br />
    <strong>b) Şıkkı Toplam Kontrolü:</strong> \(\sum s(n) = 1 - 1 = 0 \implies \sum g(n) = 0 \cdot 40 = 0\) olmalıdır. Kontrol: \((1 + 4 + 5 + 1) + (-3 - 4 - 3 - 1) = +11 - 11 = 0\) ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(h_2\) Bloğundan İKİ Tane Var ve \(g(7) = -1\)'i Unutma!</div>
    <p>1) Abb. 4.2(i)'ye hızlı bakıp \(h_2\)'yi tek kez konvolüsyona sokanlar tamamen yanlış \(h_1\) bulur — kaskadta <strong>iki adet \(h_2\)</strong> (\(h_2 * h_2 = [1, 2, 1]\)) var!<br />
    2) b) şıkkında \(h(n)\) \(n = 6\)'da bittiği için \(n = 6\)'da duran öğrenciler son değer \(g(7) = 0 - h(6) = -1\)'i unutur — oysa \(\sum g(n) = 0\) kontrolü hemen \(11 - 10 = +1 \neq 0\) diyerek eksik \(-1\)'i yakalar!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- ÖZGÜN PRATİK SORUSU 14 (KT-14)                                         -->
<!-- ====================================================================== -->
<div class="practice-card" id="kt14-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu 14 (Soru Tipi KT-14 — 1'e 1 Sınav Provası)</div>
    <span class="badge purple">ε(Mn − n₀) • n² Periyodiklik • Dekonvolüsyon</span>
  </div>
  <p><strong>a)</strong> \(s(n) = 1 - \sum_{k=4}^{\infty} \delta(n + 2 - k)\) ayrık sinyalini \(s(n) = \varepsilon(Mn - n_0)\) biçiminde yazarak \(M\) ve \(n_0\) değerlerini bulunuz.<br />
  <strong>b)</strong> Aşağıdaki iki ayrık sinyali periyodiklik açısından inceleyiniz ve periyodik iseler en küçük periyot uzunluğu \(M\)'yi bulunuz:<br />
  &emsp;(i) \(s_1(n) = \cos\!\left(\frac{\pi}{12}n^2\right)\) &emsp;&emsp; (ii) \(s_2(n) = \sin\!\left(\frac{4\pi}{9}n\right) + 3\cos\!\left(\frac{\pi}{3}n\right)\)<br />
  <strong>c)</strong> Seri bağlı iki kausal LSI sistemden \(h_2(n) = \delta(n) + 2\delta(n - 1)\) ve toplam dürtü yanıtı \(h(n) = 2\delta(n) + 5\delta(n - 1) + 5\delta(n - 2) + 6\delta(n - 3)\) olarak veriliyor. Bilinmeyen \(h_1(n)\) dürtü yanıtını dekonvolüsyonla bulunuz ve toplam kontrolünü yapınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) \(\delta(n + 2 - k) = 1 \iff n = k - 2\); \(k = 4, 5, \dots\) için \(n\) hangi değerden başlıyor? (b)(i) \(\frac{\pi}{12}(n-M)^2 = \frac{\pi}{12}n^2 + 2\pi k\) denklemini açıp \(k(n)\)'yi çek! (c) \(h(n) = h_1(n) + 2h_1(n-1)\) bağıntısından \(n = 0, 1, 2, 3\) için sırayla çöz.</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(1 - \varepsilon(n - N) = \varepsilon(N - 1 - n)\). (b)(i) \(k = \frac{M^2}{24} - \frac{nM}{12} \in \mathbb{Z}\) her \(n \in \mathbb{Z}\) için! (b)(ii) \(M_1\) ve \(M_2\)'yi ayrı bulup \(\operatorname{kgV}(M_1, M_2)\) al. (c) \(h_1(n) = h(n) - 2h_1(n - 1)\) ve kausalite \(h_1(n)=0\) (\(n < 0\)).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(s(n) = \varepsilon(1 - n) \implies M = -1,\, n_0 = -1\). (b) (i) \(M = 12\) (\(M=6\) çalışmaz!), (ii) \(M = \operatorname{kgV}(9, 6) = 18\). (c) \(h_1 = [2, 1, 3]\) (\(\sum h_1 = 6\), \(6 \times 3 = 18 = \sum h\)).</div>

  <details class="sol-box">
    <summary>✅ Adım Adım Tam Çözümü Göster (Pratik 14)</summary>
    <div class="sol-body">
      <p><strong>a) Ayrık Basamak Dönüşümü:</strong></p>
      <p>\(\delta(n + 2 - k) = 1 \iff n + 2 - k = 0 \iff n = k - 2\). Toplam \(k = 4, 5, 6, \dots\) üzerinden gittiğinden \(n = 2, 3, 4, \dots\) indekslerinde \(1\) verir; yani \(\sum_{k=4}^{\infty}\delta(n+2-k) = \varepsilon(n - 2)\). \(1\)'den çıkarırsak \(s(n) = 1\) (\(n \le 1\)), \(s(n) = 0\) (\(n \ge 2\)) olur:</p>
      \[ n \le 1 \iff 1 - n \ge 0 \implies s(n) = \varepsilon(1 - n) = \varepsilon\big((-1)\cdot n - (-1)\big) \implies \mathbf{M = -1,\quad n_0 = -1} \]
      <p><strong>b) Periyodiklik Testleri:</strong></p>
      <ul>
        <li><strong>(i) \(s_1(n) = \cos(\frac{\pi}{12}n^2)\):</strong>
          \[ \frac{\pi}{12}(n - M)^2 = \frac{\pi}{12}n^2 + 2\pi k \implies \frac{\pi M^2}{12} - \frac{2\pi n M}{12} = 2\pi k \implies k = \frac{M^2}{24} - \frac{nM}{12} \]
          \(n = 0\) için \(24 \mid M^2 \implies 6 \mid M\) (\(M = 6, 12, \dots\)). \(M = 6\) denersek \(k = \frac{36}{24} - \frac{6n}{12} = \frac{3}{2} - \frac{n}{2}\) (\(n=0\)'da \(\frac{3}{2} \notin \mathbb{Z}\) — çalışmaz!). \(M = 12\) denersek \(k = \frac{144}{24} - \frac{12n}{12} = 6 - n \in \mathbb{Z}\) her \(n \in \mathbb{Z}\) için! Dolayısıyla <strong>periyodik, \(M = 12\)</strong>.
        </li>
        <li><strong>(ii) \(s_2(n) = \sin(\frac{4\pi}{9}n) + 3\cos(\frac{\pi}{3}n)\):</strong>
          1. terim: \(\frac{4\pi}{9}M_1 = 2\pi k_1 \implies M_1 = \frac{9}{2}k_1 \implies M_1 = 9\) (\(k_1 = 2\)).<br />
          2. terim: \(\frac{\pi}{3}M_2 = 2\pi k_2 \implies M_2 = 6k_2 \implies M_2 = 6\) (\(k_2 = 1\)).<br />
          Ortak periyot: \(M = \operatorname{kgV}(9, 6) = \mathbf{18}\) (periyodik!).
        </li>
      </ul>
      <p><strong>c) Dekonvolüsyon:</strong></p>
      <p>\(h(n) = h_1(n) * [\delta(n) + 2\delta(n-1)] = h_1(n) + 2h_1(n-1) \implies h_1(n) = h(n) - 2h_1(n-1)\). Kausalite ile \(h_1(n) = 0\) (\(n < 0\)):</p>
      <ul>
        <li>\(n = 0\): \(h_1(0) = h(0) = \mathbf{2}\)</li>
        <li>\(n = 1\): \(h_1(1) = h(1) - 2h_1(0) = 5 - 2(2) = \mathbf{1}\)</li>
        <li>\(n = 2\): \(h_1(2) = h(2) - 2h_1(1) = 5 - 2(1) = \mathbf{3}\)</li>
        <li>\(n = 3\): \(h_1(3) = h(3) - 2h_1(2) = 6 - 2(3) = \mathbf{0}\) ✓ (ve \(n \ge 4\) için \(0\)!)</li>
      </ul>
      <p>Sonuç: \(h_1(n) = 2\delta(n) + \delta(n - 1) + 3\delta(n - 2)\). <strong>Toplam Kontrolü:</strong> \(\sum h_1 = 2+1+3 = 6\), \(\sum h_2 = 1+2 = 3\), \(6 \times 3 = 18 = 2+5+5+6 = \sum h\) ✓!</p>
    </div>
  </details>
</div>

<!-- ====================================================================== -->
<!-- SORU TİPİ KT-15 REZEPT + AUFGABE 4.11 (4B'DE 4.12 + PRATİK 15 İLE DEVAM)-->
<!-- ====================================================================== -->
<div class="rezept-box" id="kt15-rezept">
  <div class="rezept-title">🧪 SORU TİPİ KT-15 (Aufgabe 4.11 – 4.12) — Çözüm Tarifi (Rezept): Ayrık Fourier Dönüşümü (DFT) &amp; 8 Klasik \(z\)-Dönüşümü (PN + Dairesel KB/ROC)</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda \(0 \le n < M\) için <em>diskrete Fourier-Transformierte (DFT)</em> \(S_d(k)\) hesaplanması (4.11) veya bir ayrık dizinin kapalı biçimde <em>\(z\)-Transformierte</em> \(S(z)\), <em>Pol-/Nullstellendiagramm</em> (PN) ve dairesel <em>Konvergenzbereich</em> (KB/ROC) çizimi (4.12 — hemen aşağıda!) isteniyorsa bu tarifi uygula:</p>
  <ol>
    <li><strong>DFT Hesabı (Aufgabe 4.11):</strong>
      <ul>
        <li>\(M\)-noktalı DFT tanımını yaz: \(S_d(k) = \sum_{n=0}^{M-1} s_d(n)\, e^{-j\frac{2\pi}{M}kn}\) (\(k = 0, 1, \dots, M-1\)).</li>
        <li>Doğrusallığı kullanarak toplamı parçalara ayır ve ayrık \(\delta(n - m)\) eleme (süzme) özelliğini uygula: \(\sum_{n=0}^{M-1}\delta(n-m)f(n) = f(m)\).</li>
        <li>Negatif kayma (\(-M < m < 0\)) durumunda DFT'nin \(M\)-periyodik döngüsel yapısını hatırlat: \(m + M \equiv m \;\text{(mod }M\text{)}\) ve \(e^{-j\frac{2\pi}{M}k(m+M)} = e^{-j\frac{2\pi}{M}km}\) olduğu için formül bozulmaz!</li>
      </ul>
    </li>
    <li><strong>\(z\)-Dönüşümü, PN ve Dairesel KB/ROC (Aufgabe 4.12 — devamda!):</strong>
      <ul>
        <li>İki yanlı \(z\)-dönüşümü tanımını yaz: \(S(z) = \sum_{n=-\infty}^{\infty} s(n)\,z^{-n}\).</li>
        <li>\(\varepsilon(\cdot)\) sınırlarını belirleyip sonsuz geometrik seri \(\sum_{n=0}^{\infty} q^n = \frac{1}{1-q}\) (\(|q| < 1\)) formülüne indirge (negatif indeksler için \(n \to -n\) değişimi yap!).</li>
        <li>\(|q| < 1\) eşitsizliğinden yakınsama bölgesini (sağ yanlı \(\to |z| > R_+\) dış bölge; sol yanlı \(\to |z| < R_-\) iç disk; iki yanlı \(\to R_+ < |z| < R_-\) halka!) çıkar ve sıfırları (\(\circ\)) ile kutupları (\(\times\)) \(z\)-düzlemine çiz.</li>
      </ul>
    </li>
  </ol>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.11 (a–b)                                                     -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-11">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.11 (a–b) — Diskrete Fourier-Transformation (DFT): \(\delta(n)\) ve \(\delta(n) - a\,\delta(n - m)\)</div>
    <span class="page-ref">Kitap S. 13 (PDF S. 19) • Çözüm S. 44 (PDF S. 50)</span>
  </div>
  <div class="aufgabe-prompt">
    <p><strong>Soru Metni:</strong> \(0 \le n < M\) aralığında verilen aşağıdaki zaman-ayrık sinyallerin <span class="de-term" data-tr="Ayrık Fourier Dönüşümü — M uzunluklu sonlu bir diziyi M adet ayrık frekans katsayısına çeviren dönüşüm">diskrete Fourier-Transformierte (DFT)</span> ifadelerini hesaplayınız:</p>
    <p><strong>a)</strong> \(s_d(n) = \delta(n)\) &emsp;&emsp;
    <strong>b)</strong> \(s_d(n) = \delta(n) - a\,\delta(n - m)\), \(\quad |m| < M\) için.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: DFT Neden Bilgisayarların Kullandığı Gerçek Fourier Dönüşümüdür?</div>
    <p>Sürekli FT ve DTFT'nin frekans ekseni \(f\) sürekli (sonsuz noktalı) olduğu için bir bilgisayar belleğinde doğrudan saklanamaz. <span class="de-term" data-tr="Ayrık Fourier Dönüşümü">DFT (Diskrete Fourier-Transformation)</span> ise hem zamanda \(M\) tane örnek (\(n = 0, 1, \dots, M-1\)) hem de frekansta \(M\) tane ayrık frekans kutusu (\(k = 0, 1, \dots, M-1\)) kullanır! Her frekans kutusu \(k\), birim çember üzerinde \(\frac{2\pi}{M}k\) açısına oturan bir dönen fazör \(e^{-j\frac{2\pi}{M}kn}\) ile sinyali çarpıp toplar. Tek bir başlangıç darbesi \(\delta(n)\) tüm frekans kutularını \(1\) genliğinde eşit uyarır; \(m\) adım gecikmiş ikinci darbe ise frekansta faz döndüren bir tarak girişimi (\(1 - a e^{-j\frac{2\pi}{M}km}\)) yaratır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <span class="step-counter">Adım 1 / 4</span>
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
    </div>

    <div class="step-item" data-step-title="Adım 1: M-noktalı DFT tanım formülünü ve indeks aralığını yaz">
      <p>RWTH ET3 standart notasyonuyla \(M\) uzunluklu ayrık dizi \(s_d(n)\) (\(n = 0, 1, \dots, M-1\)) için DFT tanımı:</p>
      \[ S_d(k) = \sum_{n=0}^{M-1} s_d(n)\, e^{-j\frac{2\pi}{M}kn}, \qquad k = 0, 1, \dots, M - 1 \]
      <p><strong>Sembol kontrolü:</strong> \(M \in \mathbb{N}\) pencere (periyot) uzunluğu, \(n\) ayrık zaman indisi, \(k\) ayrık frekans indisi, \(j\) sanal birimdir (\(j^2 = -1\)).</p>
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> DFT'de toplamın sınırlarının \(-\infty\)'dan \(+\infty\)'a değil, mutlaka \(n = 0\)'dan \(M - 1\)'e kadar olduğunu ve sonucun \(k = 0, \dots, M-1\) için tanımlandığını açıkça sabitledik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a): s_d(n) = δ(n) için DFT hesabı">
      <p>\(s_d(n) = \delta(n)\) ifadesini DFT toplamına yerleştiriyoruz:</p>
      \[ S_d(k) = \sum_{n=0}^{M-1} \delta(n)\, e^{-j\frac{2\pi}{M}kn} \]
      <p>Ayrık birim darbe \(\delta(n)\), toplam aralığı \(n \in \{0, 1, \dots, M-1\}\) içinde yalnızca \(n = 0\) indeksinde \(1\), diğer tüm \(n = 1, 2, \dots, M-1\) indekslerinde \(0\) olduğundan toplamdan tek bir terim (\(n = 0\)) hayatta kalır (<span class="de-term" data-tr="Süzme / eleme özelliği — δ yalnızca tek bir noktadaki değeri seçer">Siebeigenschaft</span>):</p>
      \[ S_d(k) = 1 \cdot e^{-j\frac{2\pi}{M}k \cdot 0} = e^{0} = \boxed{1}, \qquad k = 0, 1, \dots, M - 1 \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(e^{0} = 1\) adımını açıkça gösterdik: \(k\) kaç olursa olsun \(k \cdot 0 = 0\) olduğundan tüm \(M\) frekans kutusunda spektrum sabit \(1\) çıkar (beyaz, düz spektrum!).</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b — 0 ≤ m < M): s_d(n) = δ(n) − a·δ(n − m) için DFT hesabı">
      <p>Toplamın doğrusallığıyla iki terimi ayrı ayrı topluyoruz:</p>
      \[
      \begin{aligned}
      S_d(k) &= \sum_{n=0}^{M-1} \big[\delta(n) - a\,\delta(n - m)\big]\, e^{-j\frac{2\pi}{M}kn} \\
             &= \underbrace{\sum_{n=0}^{M-1} \delta(n)\, e^{-j\frac{2\pi}{M}kn}}_{= 1 \text{ (a şıkkından)}} \;-\; a \sum_{n=0}^{M-1} \delta(n - m)\, e^{-j\frac{2\pi}{M}kn}
      \end{aligned}
      \]
      <p>\(0 \le m < M\) için \(\delta(n - m)\) yalnızca \(n = m\) indeksinde \(1\) olduğundan ikinci toplamdan sadece \(n = m\) terimi kalır:</p>
      \[ \boxed{S_d(k) = 1 - a\, e^{-j\frac{2\pi}{M}km}}, \qquad k = 0, 1, \dots, M - 1 \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> a) şıkkındaki sonucu doğrudan ilk terime taşıdık; ikinci terimdeki sabit katsayı \(a\) toplam dışına çıktı ve \(n = m\) süzme özelliğiyle fazör \(e^{-j\frac{2\pi}{M}km}\) elde edildi.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (b — Kritik İnceleme): Soru neden 0 ≤ m < M yerine |m| < M dedi? (Döngüsel Periyodiklik!)">
      <p>Çok dikkatli bir göz hemen şu soruyu sorar: “Eğer \(-M < m < 0\) (negatif \(m\)) olursa \(\delta(n - m)\) sıfırdan küçük bir indekse düşmez mi?” İşte DFT'nin gizli kalbi burada!</p>
      <p>DFT tanımı gereği giriş dizisi \(s_d(n)\), \(M\)-periyodik bir döngüsel dizi kabul edilir (\(s_d(n + M) = s_d(n)\)). Dolayısıyla negatif bir \(-M < m < 0\) kaydırması, \(0 \le n < M\) penceresinin içine <strong>döngüsel olarak</strong> \(n = m + M \in \{1, 2, \dots, M-1\}\) konumunda sarılır! Şimdi \(n = m + M\) değerini fazöre koyalım:</p>
      \[ e^{-j\frac{2\pi}{M}k(m + M)} = e^{-j\frac{2\pi}{M}km} \cdot \underbrace{e^{-j\frac{2\pi}{M}kM}}_{e^{-j2\pi k} = 1} = e^{-j\frac{2\pi}{M}km} \]
      <p>\(k \in \mathbb{Z}\) tam sayı olduğundan \(e^{-j2\pi k} = \cos(2\pi k) - j\sin(2\pi k) = 1 - 0 = 1\)'dir! Yani <strong>hem \(0 \le m < M\) hem de \(-M < m < 0\) için (tüm \(|m| < M\))</strong> kapalı formül değişmeden geçerlidir:</p>
      \[ \boxed{S_d(k) = 1 - a\, e^{-j\frac{2\pi}{M}km}, \qquad k = 0, 1, \dots, M - 1} \]
      <div class="why-note"><strong>Neden bu adımı yaptık?</strong> \(|m| < M\) koşulunun neden izinli olduğunu \(e^{-j2\pi k} = 1\) özdeşliğiyle sıfırdan kanıtladık; böylece döngüsel kaydırma (<span class="de-term" data-tr="Döngüsel / periyodik kaydırma">zyklische Verschiebung</span>) kavramı zihninde kristalleşti.</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Üç hızlı sınır testi yapalım:<br />
    1) \(a = 0\) koy: \(s_d(n) = \delta(n)\) olur; formül \(S_d(k) = 1 - 0 = 1\) (a şıkkıyla tutarlı ✓!).<br />
    2) \(m = 0\) koy: \(s_d(n) = (1 - a)\delta(n)\); formül \(S_d(k) = 1 - a e^0 = 1 - a\) ✓!<br />
    3) \(k = 0\) (DC kutusu = dizideki tüm elemanların toplamı): \(\sum_{n=0}^{M-1} s_d(n) = 1 - a\); formül \(S_d(0) = 1 - a e^0 = 1 - a\) ✓!</p>
  </div>
  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Üstteki İşaret Eksidir (\(e^{-j\frac{2\pi}{M}km}\)) ve \(k = 0, \dots, M-1\) Aralığını Yaz!</div>
    <p>İleri DFT'de üstelde <strong>eksi</strong> (\(e^{-j\frac{2\pi}{M}kn}\)), ters DFT'de ise <strong>artı ve \(\frac{1}{M}\)</strong> (\(\frac{1}{M}\sum_{k=0}^{M-1} S_d(k) e^{+j\frac{2\pi}{M}kn}\)) vardır. Ayrıca sınavda sadece formülü yazıp \(k = 0, \dots, M-1\) tanım aralığını unutmak yarım puan kaybettirebilir!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.12 (KT-15 DEVAMI: 8 KLASİK z-DÖNÜŞÜMÜ, PN & DAİRESEL KB)     -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-12">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.12 — 8 Klasik Zaman-Ayrık Dizinin z-Dönüşümü (a–h), Kutup–Sıfır Diyagramları (PN) &amp; Dairesel Yakınsama Bölgeleri (KB)</div>
    <span class="page-ref">Kitap S. 13 (PDF s. 19) • Çözüm Kitap S. 44–46 (PDF s. 50–52)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni (Orijinal KGÜ 4.12):</strong> Aşağıdaki 8 <span class="de-term" data-tr="Örnekleme değer dizisi: Tam sayı n adımlarında tanımlı ayrık zaman sinyali s(n)">Abtastwertfolge</span> (ayrık örnek dizisi) için <strong>z-Dönüşümü</strong> (<span class="de-term" data-tr="z-Dönüşümü: Ayrık zaman dizisini kompleks z-düzlemine aktaran iki yanlı güç serisi dönüşümü">z-Transformation</span>) \(S(z)\) ifadelerini kapalı biçimde (<span class="de-term" data-tr="Kapalı form: Sonsuz toplam sembolü içermeyen tek rasyonel kesir biçimi">geschlossene Form</span>) bulunuz. Tüm karakteristik değerleri belirterek kompleks \(z\)-düzleminde <strong>PN</strong> (<em>Pol-Nullstellen-Diagramm</em> — Kutup–Sıfır Diyagramı) ve <strong>KB</strong> (<em>Konvergenzbereich</em> — Yakınsama Bölgesi / <strong>ROC</strong> — <em>Region of Convergence</em>) çizimlerini yapınız:</p>
    <div class="grid-2" style="gap:8px 18px;margin-top:8px">
      <div>
        <strong>a)</strong> \(s(n) = \delta(n + 5)\)<br />
        <strong>b)</strong> \(s(n) = \delta(n - 5)\)<br />
        <strong>c)</strong> \(s(n) = (-1)^n\,\varepsilon(n)\)<br />
        <strong>d)</strong> \(s(n) = \left(\dfrac{1}{2}\right)^{n+1}\varepsilon(n + 3)\)
      </div>
      <div>
        <strong>e)</strong> \(s(n) = \left(-\dfrac{1}{3}\right)^n \varepsilon(-n - 2)\)<br />
        <strong>f)</strong> \(s(n) = \left(\dfrac{1}{4}\right)^n \varepsilon(3 - n)\)<br />
        <strong>g)</strong> \(s(n) = 2^n\,\varepsilon(-n) + \left(\dfrac{1}{4}\right)^n \varepsilon(n - 1)\)<br />
        <strong>h)</strong> \(s(n) = \left(\dfrac{1}{3}\right)^{n-2}\varepsilon(n - 2)\)
      </div>
    </div>
  </div>

  <div class="card" style="margin:12px 0">
    <div class="card-header">
      <div>
        <div class="card-title">📋 Aufgabe 4.12 Sembol ve Kısaltma Tablosu (Sıfırdan Tanımlar)</div>
        <div style="font-size:13px;color:var(--text-muted)">Bu görevdeki her formül ve diyagramda geçen semboller, Almanca adları, Türkçe anlamları ve SI (Système International d’Unités — Uluslararası Birim Sistemi) birimleri</div>
      </div>
      <span class="page-ref">Sıfır Ön Bilgi • z-Tablosu</span>
    </div>
    <div class="table-wrap">
      <table class="sym-table">
        <thead>
          <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
        </thead>
        <tbody>
          <tr><td>\(n \in \mathbb{Z}\)</td><td><em>Diskreter Zeitindex</em></td><td>Ayrık zaman adımı (tam sayı örnek numarası)</td><td>boyutsuz (1)</td></tr>
          <tr><td>\(\delta(n - k)\)</td><td><em>Zeitdiskreter Einheitsimpuls</em></td><td>Yalnızca \(n = k\) anında \(1\), diğer tüm tam sayılarda \(0\) olan birim darbe</td><td>boyutsuz (1)</td></tr>
          <tr><td>\(\varepsilon(n)\)</td><td><em>Zeitdiskreter Einheitssprung</em></td><td>\(n \ge 0\) için \(1\), \(n < 0\) için \(0\) değerini alan ayrık birim basamak</td><td>boyutsuz (1)</td></tr>
          <tr><td>\(z = r e^{j2\pi f}\)</td><td><em>Komplexe z-Variable</em></td><td>Kompleks \(z\)-düzlemi değişkeni (yarıçap \(r = |z|\), açı \(2\pi f\))</td><td>boyutsuz (1)</td></tr>
          <tr><td>\(S(z)\)</td><td><em>Zweiseitige z-Transformierte</em></td><td>\(\sum_{n=-\infty}^{\infty} s(n)\,z^{-n}\) ile tanımlanan iki yanlı \(z\)-dönüşümü</td><td>sinyal birimi</td></tr>
          <tr><td>\(S_0\)</td><td><em>Verstärkungsfaktor / Vorfaktor</em></td><td>\(S(z) = S_0 \frac{\prod (z - z_{\text{N},i})}{\prod (z - z_{\text{P},k})}\) standart çarpım formunun ön katsayısı</td><td>sinyal birimi</td></tr>
          <tr><td>\(z_{\text{P}}\;(\times),\; z_{\text{N}}\;(\circ)\)</td><td><em>Polstelle / Nullstelle</em></td><td>Paydayı sıfırlayan kutup (\(\times\)) ve payı sıfırlayan sıfır (\(\circ\))</td><td>boyutsuz (1)</td></tr>
          <tr><td><strong>KB / ROC</strong></td><td><em>Konvergenzbereich / Region of Convergence</em></td><td>Sonsuz serinin sonlu bir sayıya yakınsadığı dairesel \(|z|\) bölgesi</td><td>bölge (\(\subset \mathbb{C}\))</td></tr>
          <tr><td><strong>DTFT</strong></td><td><em>Discrete-Time Fourier Transform</em></td><td>Ayrık zamanlı Fourier dönüşümü; yalnızca birim çember \(|z| = 1 \in \text{KB}\) ise vardır</td><td>sinyal birimi</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: 8 Şıkkın Hepsini Çözen Tek Motor — Sonsuz Geometrik Seri!</div>
    <p>Bu 8 şık gözünü hiç korkutmasın; hepsi tek bir temel matematik kuralının farklı kılıklarıdır! Herhangi bir kompleks sayı \(q \in \mathbb{C}\) için sonsuz toplam \(\sum_{k=0}^{\infty} q^k = 1 + q + q^2 + q^3 + \dots\) yalnızca \(|q| < 1\) koşulu sağlandığında sonlu bir sayıya yaklaşır ve tam değeri \(\frac{1}{1 - q}\) olur. Her şıkta yapacağımız üç hamle hep aynıdır:</p>
    <ol>
      <li><strong>Basamak sınırını oku:</strong> \(\varepsilon(\text{ifade}) = 1 \iff \text{ifade} \ge 0\). Böylece sonsuz toplamın başlangıç ve bitiş indeksini buluruz.</li>
      <li><strong>İndeksi \(k = 0\)’dan başlat ve \(q\) oranını bul:</strong> Sağ yanlı dizilerde \(q = a z^{-1}\) olur ve \(|q| < 1 \iff |z| > |a|\) çıkar (çemberin <strong>dışı</strong>). Sol yanlı dizilerde \(m = -n\) dönüşümüyle \(q = a^{-1} z\) olur ve \(|q| < 1 \iff |z| < |a|\) çıkar (çemberin <strong>içi</strong>).</li>
      <li><strong>Pozitif \(z\) kuvvetlerine çevir:</strong> \(S(z) = S_0 \frac{\prod (z - z_{\text{N}})}{\prod (z - z_{\text{P}})}\) biçimine getir ki \(z = 0\) orijinindeki gizli kutup ve sıfırların katlılığını eksiksiz okuyabilelim!</li>
    </ol>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter"></span>
    </div>

    <div class="step-item" data-step-title="Adım 1 — 4.12(a): s(n) = δ(n + 5) (Gelecekten Tek Darbe → Pozitif z⁵)">
      <p>Önce ayrık birim darbenin tanımını yazalım: \(\delta(n + 5)\) yalnızca parantez içi sıfır olduğunda (\(n + 5 = 0 \iff n = -5\)) \(1\) değerini alır, diğer tüm tam sayılarda \(0\)’dır:</p>
      \[
      s(n) = \delta(n + 5) = \begin{cases} 1, & n = -5 \\ 0, & n \neq -5 \end{cases}
      \]
      <p>İki yanlı <strong>z-Dönüşümü</strong> tanımında yerine koyup <span class="de-term" data-tr="Eleme özelliği: Birim darbe δ(n - k) ile çarpılan toplam yalnızca n = k terimini seçip çıkarır">Siebeigenschaft</span> (eleme özelliği) uygulayalım:</p>
      \[
      S(z) = \sum_{n=-\infty}^{\infty} \delta(n + 5)\,z^{-n} = 1 \cdot z^{-(-5)} = \boxed{z^5}
      \]
      <p><strong>Standart çarpım formu, PN ve KB:</strong> \(S(z) = 1 \cdot (z - 0)^5 \implies S_0 = 1\).</p>
      <ul>
        <li><strong>Sıfırlar (<span class="de-term" data-tr="Sıfır noktaları: Payı sıfırlayan kökler (○)">Nullstellen</span>):</strong> \(z_{\text{N}} = 0\) noktasında <strong>5-katlı sıfır</strong> — PN diyagramında orijinde \(\circ\;(5)\) yazılır.</li>
        <li><strong>Kutuplar (<span class="de-term" data-tr="Kutup noktaları: Paydayı sıfırlayan kökler (×)">Polstellen</span>):</strong> Sonlu \(z\)-düzleminde kutup <strong>yoktur</strong> (yalnızca \(z \to \infty\) iken \(z^5 \to \infty\) olduğundan sonsuzda 5-katlı kutup vardır).</li>
        <li><strong>Yakınsama Bölgesi (KB / ROC):</strong> \(z^5\) ifadesi tüm sonlu kompleks sayılar için sonludur, yalnızca \(z = \infty\)’da patlar \(\implies \boxed{|z| < \infty}\) (sonlu tüm \(z\)-düzlemi; \(z = 0\) dâhil, \(z = \infty\) hariç!). Birim çember \(|z| = 1\) KB’nin içindedir \(\implies\) <strong>DTFT vardır</strong>.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\delta(n + 5)\) için \(n = -5\) değerini \(z^{-n}\) üssüne yerleştirince iki eksi işaret çarpılarak \(z^{+5}\) verdi. Bu pozitif üs, \(n = -5 < 0\) (antikausal) darbesinin \(z = \infty\)’da sonsuza gitmesine ve orijinde 5-katlı sıfır üretmesine yol açtı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — 4.12(b): s(n) = δ(n − 5) (5 Adım Gecikmeli Darbe → 1 / z⁵)">
      <p>Burada \(\delta(n - 5)\) yalnızca \(n - 5 = 0 \iff n = +5\) anında \(1\), diğer tüm \(n\)’lerde \(0\)’dır:</p>
      \[
      S(z) = \sum_{n=-\infty}^{\infty} \delta(n - 5)\,z^{-n} = 1 \cdot z^{-5} = \boxed{\frac{1}{z^5}}
      \]
      <p><strong>Standart çarpım formu, PN ve KB:</strong> \(S(z) = 1 \cdot \dfrac{1}{(z - 0)^5} \implies S_0 = 1\).</p>
      <ul>
        <li><strong>Sıfırlar:</strong> Sonlu \(z\)-düzleminde sıfır <strong>yoktur</strong> (\(z \to \infty\) iken \(1/z^5 \to 0\) olduğundan sonsuzda 5-katlı sıfır vardır).</li>
        <li><strong>Kutuplar:</strong> Payda \(z^5 = 0 \implies z_{\text{P}} = 0\) noktasında <strong>5-katlı kutup</strong> — PN diyagramında orijinde \(\times\;(5)\) yazılır.</li>
        <li><strong>Yakınsama Bölgesi (KB / ROC):</strong> Payda \(z = 0\)’da sıfırlanır, geri kalan her noktada (ve kausal olduğu için \(z = \infty\)’da bile \(1/\infty^5 = 0\) olarak!) sonludur \(\implies \boxed{|z| > 0}\) (\(z = 0\) hariç tüm \(z\)-düzlemi). Birim çember \(|z| = 1\) KB içindedir \(\implies\) <strong>DTFT vardır</strong>.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> (a) ve (b) şıklarını peş peşe görmek çok öğreticidir: \(\delta(n + 5) \leftrightarrow z^{+5}\) orijinde 5-katlı <em>sıfır</em> ve \(z=\infty\)’da kutup üretirken, \(\delta(n - 5) \leftrightarrow z^{-5}\) orijinde 5-katlı <em>kutup</em> üretip \(z = 0\)’ı KB’den çıkarır.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — 4.12(c): s(n) = (−1)ⁿ ε(n) (Alternatif İşaretli Sağ Yanlı Dizi)">
      <p>Önce birim basamağın sınırını açalım: \(\varepsilon(n) = 1 \iff n \ge 0\). Dolayısıyla toplam \(n = 0\)’dan \(\infty\)’a gider:</p>
      \[
      S(z) = \sum_{n=-\infty}^{\infty} (-1)^n\,\varepsilon(n)\,z^{-n} = \sum_{n=0}^{\infty} (-1)^n\,z^{-n} = \sum_{n=0}^{\infty} \underbrace{\left(-z^{-1}\right)^n}_{q^n}
      \]
      <p>Burada geometrik serinin ortak çarpanı \(q = -z^{-1} = -\dfrac{1}{z}\) olur. Serinin yakınsama şartı \(|q| < 1\) koşuludur:</p>
      \[
      |q| = \left|-z^{-1}\right| = \frac{1}{|z|} < 1 \iff 1 < |z| \iff \boxed{|z| > 1}
      \]
      <p>Bu şart altında \(\sum_{n=0}^{\infty} q^n = \dfrac{1}{1 - q}\) formülünü uygulayalım (işarete dikkat: \(1 - (-z^{-1}) = 1 + z^{-1}\)!):</p>
      \[
      S(z) = \frac{1}{1 - (-z^{-1})} = \frac{1}{1 + z^{-1}}
      \]
      <p>Pozitif \(z\) kuvvetine çevirmek için payı ve paydayı \(z\) ile çarpalım:</p>
      \[
      S(z) = \frac{1 \cdot z}{(1 + z^{-1}) \cdot z} = \boxed{\frac{z}{z + 1}}, \qquad S_0 = 1, \qquad \text{KB: } |z| > 1
      \]
      <ul>
        <li><strong>Sıfır:</strong> Pay \(z = 0 \implies z_{\text{N}} = 0\) (1-katlı).</li>
        <li><strong>Kutup:</strong> Payda \(z + 1 = 0 \implies z_{\text{P}} = -1\) (1-katlı, tam birim çember üzerinde!).</li>
        <li><strong>KB &amp; DTFT:</strong> KB \(|z| > 1\) (birim çemberin kesin dışı; kausal olduğu için \(z = \infty\) dâhil). Kutup \(z_{\text{P}} = -1\) birim çemberin tam üzerinde oturduğu ve KB asla kutup içeremediği için \(|z| = 1 \notin \text{KB}\) olur (mutlak toplanabilir klasik DTFT mevcut değildir).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \((-1)^n z^{-n}\) çarpımını üslerin ortak özelliği \(a^n b^n = (ab)^n\) ile \((-z^{-1})^n\) biçiminde tek parantezde birleştirdik; böylece doğrudan geometrik seri formülünü uygulayıp hem kapalı kesri hem KB’yi aynı anda türettik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — 4.12(d): s(n) = (1/2)ⁿ⁺¹ ε(n + 3) (Sola Kaymış Sağ Yanlı Dizi)">
      <p>Önce basamak koşulunu çözelim: \(\varepsilon(n + 3) = 1 \iff n + 3 \ge 0 \iff n \ge -3\). Ayrıca üssü parçalayalım: \(\left(\frac{1}{2}\right)^{n+1} = \frac{1}{2}\cdot\left(\frac{1}{2}\right)^n\). Toplam \(n = -3\)’ten \(\infty\)’a gider:</p>
      \[
      S(z) = \sum_{n=-3}^{\infty} \frac{1}{2}\left(\frac{1}{2}\right)^n z^{-n} = \frac{1}{2}\sum_{n=-3}^{\infty} \left(\frac{1}{2}z^{-1}\right)^n
      \]
      <p>Geometrik seri formülü \(\sum_{k=0}^{\infty} q^k = \frac{1}{1-q}\) toplamı <strong>\(0\)’dan başlamak</strong> zorunda olduğu için yeni bir indeks tanımlayalım: \(k := n + 3 \iff n = k - 3\). Eski alt sınır \(n = -3\) yeni indekste \(k = -3 + 3 = 0\) olur:</p>
      \[
      \begin{aligned}
      S(z) &= \frac{1}{2}\sum_{k=0}^{\infty} \left(\frac{1}{2}z^{-1}\right)^{k - 3} \\
      &= \frac{1}{2}\left(\frac{1}{2}z^{-1}\right)^{-3} \sum_{k=0}^{\infty} \left(\frac{1}{2}z^{-1}\right)^k
      \end{aligned}
      \]
      <p>Öndeki negatif üssü adım adım hesaplayalım: \(\left(\frac{1}{2}\right)^{-3} = 2^3 = 8\) ve \((z^{-1})^{-3} = z^{+3}\). Çarpınca \(\frac{1}{2} \cdot 8 z^3 = 4z^3\) elde edilir! İçerideki geometrik seride oran \(q = \frac{1}{2}z^{-1}\) olduğundan yakınsama şartı:</p>
      \[
      \left|\frac{1}{2}z^{-1}\right| < 1 \iff \frac{1}{2|z|} < 1 \iff |z| > \frac{1}{2}
      \]
      <p>Toplamı kapalı forma sokup pay ve paydayı \(z\) ile genişletelim:</p>
      \[
      S(z) = 4z^3 \cdot \frac{1}{1 - \frac{1}{2}z^{-1}} = \frac{4z^3 \cdot z}{\left(1 - \frac{1}{2}z^{-1}\right)\cdot z} = \boxed{4\,\frac{z^4}{z - \frac{1}{2}}}, \qquad S_0 = 4
      \]
      <ul>
        <li><strong>Sıfırlar:</strong> Pay \(z^4 = 0 \implies z_{\text{N}} = 0\) noktasında <strong>4-katlı sıfır</strong> \(\circ\;(4)\).</li>
        <li><strong>Kutuplar:</strong> Payda \(z - \frac{1}{2} = 0 \implies z_{\text{P}} = +\frac{1}{2}\) (1-katlı). Ayrıca \(n = -3, -2, -1\) terimleri pozitif \(z^3, z^2, z^1\) kuvvetleri taşıdığından \(z = \infty\)’da 3-katlı kutup vardır!</li>
        <li><strong>KB &amp; DTFT:</strong> Resmi kısa yazım <strong>\(|z| > \frac{1}{2}\)</strong> (tam teknik hâli: \(\frac{1}{2} < |z| < \infty\), çünkü dizi sağ yanlıdır ama kausal değildir; \(z = \infty\) hariçtir). Birim çember \(|z| = 1\) KB içindedir \(\implies\) <strong>DTFT vardır</strong>.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Toplam \(-3\)’ten başladığı için \(k = n + 3\) indeks kaydırması yapıp \(\left(\frac{1}{2}z^{-1}\right)^{-3} = 8z^3\) çarpanını dışarı çektik; aksi hâlde \(k=0\)’dan başlamayan bir seriye \(\frac{1}{1-q}\) formülü doğrudan uygulanamazdı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — 4.12(e): s(n) = (−1/3)ⁿ ε(−n − 2) (Saf Sol Yanlı Dizi → Disk KB)">
      <p>Önce basamak koşulunu çözelim: \(\varepsilon(-n - 2) = 1 \iff -n - 2 \ge 0 \iff -2 \ge n \iff n \le -2\). Yani toplam \(-\infty\)’dan \(-2\)’ye kadar gider:</p>
      \[
      S(z) = \sum_{n=-\infty}^{-2} \left(-\frac{1}{3}\right)^n z^{-n} = \sum_{n=-\infty}^{-2} \left(-\frac{1}{3}z^{-1}\right)^n
      \]
      <p>Sol yanlı toplamı pozitif indekse çevirmek için \(m := -n\) (yani \(n = -m\)) ikamesi yapalım. \(n = -2\) iken \(m = +2\), \(n \to -\infty\) iken \(m \to +\infty\) olur. Üs kuralı \(\left(-\frac{1}{3}z^{-1}\right)^{-m} = \left[\left(-\frac{1}{3}z^{-1}\right)^{-1}\right]^m = (-3z)^m\) olduğundan:</p>
      \[
      S(z) = \sum_{m=2}^{\infty} (-3z)^m
      \]
      <p>Alt sınırı \(0\)’a çekmek için \(k := m - 2 \iff m = k + 2\) yazıp \((-3z)^2 = 9z^2\) çarpanını dışarı alalım:</p>
      \[
      S(z) = \sum_{k=0}^{\infty} (-3z)^{k+2} = (-3z)^2 \sum_{k=0}^{\infty} (-3z)^k = 9z^2 \sum_{k=0}^{\infty} (-3z)^k
      \]
      <p>Geometrik seri oranı \(q = -3z\). Yakınsama şartı \(|q| < 1\):</p>
      \[
      |-3z| < 1 \iff 3|z| < 1 \iff \boxed{|z| < \frac{1}{3}}
      \]
      <p>Şimdi toplamı kapatıp paydada \(z\)’nin katsayısını \(1\) yapmak için pay ve paydayı \(3\)’e bölelim:</p>
      \[
      S(z) = \frac{9z^2}{1 - (-3z)} = \frac{9z^2}{1 + 3z} = \frac{9z^2 / 3}{(3z + 1)/3} = \boxed{3\,\frac{z^2}{z + \frac{1}{3}}}, \qquad S_0 = 3, \qquad \text{KB: } |z| < \frac{1}{3}
      \]
      <ul>
        <li><strong>Sıfırlar:</strong> Pay \(z^2 = 0 \implies z_{\text{N}} = 0\) noktasında <strong>2-katlı sıfır</strong> \(\circ\;(2)\).</li>
        <li><strong>Kutup:</strong> Payda \(z + \frac{1}{3} = 0 \implies z_{\text{P}} = -\frac{1}{3}\) (1-katlı).</li>
        <li><strong>KB &amp; DTFT:</strong> KB \(|z| < \frac{1}{3}\) (kutup çemberinin <strong>içi</strong>; \(z = 0\) dâhil!). Birim çember \(|z| = 1\) bu diskin dışındadır (\(\frac{1}{3} < 1\)) \(\implies\) <strong>DTFT yoktur</strong>.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sol yanlı toplamı \(m = -n\) ile ters çevirdiğimizde \(z^{-1}\) üssü pozitif \(z\)’ye döndü; böylece yakınsama koşulu \(|3z| < 1\), yani kutup çemberinin <em>içi</em> (\(|z| < 1/3\)) olarak kendiliğinden ortaya çıktı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 — 4.12(f): s(n) = (1/4)ⁿ ε(3 − n) (Sağa Taşan Sol Yanlı Dizi → Orijinde 3-Katlı Kutup!)">
      <p>Basamak koşulu: \(\varepsilon(3 - n) = 1 \iff 3 - n \ge 0 \iff n \le 3\). Toplam \(-\infty\)’dan \(+3\)’e gider:</p>
      \[
      S(z) = \sum_{n=-\infty}^{3} \left(\frac{1}{4}\right)^n z^{-n} = \sum_{n=-\infty}^{3} \left(\frac{1}{4}z^{-1}\right)^n
      \]
      <p>Yine \(m := -n\) (yani \(n = -m\)) dönüşümü yapalım. \(n = 3 \implies m = -3\), \(n \to -\infty \implies m \to +\infty\) olur ve \(\left(\frac{1}{4}z^{-1}\right)^{-m} = (4z)^m\) çıkar:</p>
      \[
      S(z) = \sum_{m=-3}^{\infty} (4z)^m
      \]
      <p>Alt sınırı \(0\) yapmak için \(k := m + 3 \iff m = k - 3\) seçelim ve \((4z)^{-3} = \left(\frac{1}{4}\right)^3 z^{-3}\) çarpanını dışarı alalım:</p>
      \[
      S(z) = (4z)^{-3}\sum_{k=0}^{\infty} (4z)^k = \left(\frac{1}{4}\right)^3 z^{-3} \cdot \frac{1}{1 - 4z}
      \]
      <p>Yakınsama şartı \(|4z| < 1 \iff |z| < \frac{1}{4}\). Şimdi paydayı standart \((z - z_{\text{P}})\) biçimine getirmek için \(1 - 4z = -4\left(z - \frac{1}{4}\right)\) yazalım ve \(z^{-3} = \frac{1}{z^3}\)’ü paydaya indirelim:</p>
      \[
      S(z) = \frac{\left(\frac{1}{4}\right)^3}{z^3 \cdot (-4)\left(z - \frac{1}{4}\right)} = \boxed{-\left(\frac{1}{4}\right)^4 \frac{1}{z^3\left(z - \frac{1}{4}\right)}} = -\frac{1}{256}\,\frac{1}{z^3\left(z - \frac{1}{4}\right)}, \qquad S_0 = -\left(\frac{1}{4}\right)^4
      \]
      <ul>
        <li><strong>Sıfırlar:</strong> Sonlu \(z\)-düzleminde sıfır <strong>yoktur</strong> (pay sabit).</li>
        <li><strong>Kutuplar:</strong> \(z_{\text{P1}} = 0\) noktasında <strong>3-katlı kutup</strong> \(\times\;(3)\) ve \(z_{\text{P2}} = +\frac{1}{4}\) noktasında <strong>1-katlı kutup</strong>.</li>
        <li><strong>KB &amp; DTFT:</strong> \(|4z| < 1 \implies |z| < \frac{1}{4}\), ancak \(n = 1, 2, 3\) pozitif zaman terimleri \(z^{-3}\) ürettiği için \(z = 0\) kutbu hariçtir: tam hâli \(\boxed{0 < |z| < \frac{1}{4}}\) (resmi kısa notasyon: \(|z| < \frac{1}{4}\), \(z \neq 0\)). Birim çember \(|z| = 1\) KB dışındadır \(\implies\) <strong>DTFT yoktur</strong>.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydadaki \(1 - 4z\) ifadesinden \(-4\) çarpanını parantez dışına aldık; böylece hem standart \((z - \frac{1}{4})\) kutup çarpanı netleşti hem de \(\left(\frac{1}{4}\right)^3 / (-4) = -\left(\frac{1}{4}\right)^4\) ön sabiti \(S_0\) doğrudan çıktı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 — 4.12(g): s(n) = 2ⁿ ε(−n) + (1/4)ⁿ ε(n − 1) (Çift Yanlı Dizi → Halka KB 1/4 &lt; |z| &lt; 2!)">
      <p>Bu dizi bir sol yanlı parça \(s_1(n) = 2^n\varepsilon(-n)\) ile bir sağ yanlı parça \(s_2(n) = \left(\frac{1}{4}\right)^n \varepsilon(n - 1)\) toplamıdır! Doğrusallık gereği \(S(z) = S_1(z) + S_2(z)\) olur ve toplam KB, iki KB’nin <strong>kesişimi</strong> (\(\text{KB}_1 \cap \text{KB}_2\)) olacaktır.</p>
      <p><strong>1. Parça \(s_1(n) = 2^n\varepsilon(-n)\):</strong> \(\varepsilon(-n) = 1 \iff n \le 0\). İndeksi \(m = -n\) (\(m = 0, 1, 2, \dots\)) seçelim:</p>
      \[
      S_1(z) = \sum_{n=-\infty}^{0} 2^n z^{-n} = \sum_{m=0}^{\infty} \left(2^{-1} z\right)^m = \sum_{m=0}^{\infty} \left(\frac{1}{2}z\right)^m
      \]
      <p>Yakınsama şartı \(\left|\frac{1}{2}z\right| < 1 \iff \boxed{|z| < 2}\) (sol yanlı). Kapalı form (paydadan \(-\frac{1}{2}\) çekerek):</p>
      \[
      S_1(z) = \frac{1}{1 - \frac{1}{2}z} = \frac{1}{-\frac{1}{2}(z - 2)} = \frac{-2}{z - 2}, \qquad \text{KB}_1: |z| < 2
      \]
      <p><strong>2. Parça \(s_2(n) = \left(\frac{1}{4}\right)^n \varepsilon(n - 1)\):</strong> \(\varepsilon(n - 1) = 1 \iff n \ge 1\). Bunu kaydırma teoremiyle de yazabiliriz: \(\left(\frac{1}{4}\right)^n \varepsilon(n-1) = \frac{1}{4}\left(\frac{1}{4}\right)^{n-1}\varepsilon(n-1) = \frac{1}{4}\left[\left(\frac{1}{4}\right)^n\varepsilon(n)\right]*\delta(n-1)\). Dolayısıyla:</p>
      \[
      S_2(z) = \frac{1}{4}\cdot\frac{1}{1 - \frac{1}{4}z^{-1}}\cdot z^{-1} = \frac{\frac{1}{4}}{z\left(1 - \frac{1}{4}z^{-1}\right)} = \frac{\frac{1}{4}}{z - \frac{1}{4}}, \qquad \text{KB}_2: |z| > \frac{1}{4}
      \]
      <p><strong>İki parçayı ortak paydada toplayalım (her cebirsel adım açık!):</strong></p>
      \[
      \begin{aligned}
      S(z) &= S_1(z) + S_2(z) = \frac{-2}{z - 2} + \frac{\frac{1}{4}}{z - \frac{1}{4}} \\
      &= \frac{-2\left(z - \frac{1}{4}\right) + \frac{1}{4}(z - 2)}{\left(z - \frac{1}{4}\right)(z - 2)} \\
      &= \frac{-2z + \frac{2}{4} + \frac{1}{4}z - \frac{2}{4}}{\left(z - \frac{1}{4}\right)(z - 2)} \\
      &= \frac{\left(-2 + \frac{1}{4}\right)z + \left(\frac{1}{2} - \frac{1}{2}\right)}{\left(z - \frac{1}{4}\right)(z - 2)} = \boxed{-\frac{7}{4}\,\frac{z}{\left(z - \frac{1}{4}\right)(z - 2)}}
      \end{aligned}
      \]
      <p>Sabit terimler \(+\frac{1}{2} - \frac{1}{2} = 0\) diyerek birbirini tam yok etti! Böylece \(S_0 = -\frac{7}{4}\) elde edildi.</p>
      <ul>
        <li><strong>Sıfır:</strong> Payda yalnız \(z\) kaldığı için \(z_{\text{N}} = 0\) (1-katlı).</li>
        <li><strong>Kutuplar:</strong> \(z_{\text{P1}} = \frac{1}{4}\) ve \(z_{\text{P2}} = 2\) (ikisi de 1-katlı).</li>
        <li><strong>KB (Kesişim Halkası) &amp; DTFT:</strong> \(\text{KB} = \text{KB}_1 \cap \text{KB}_2 = \{|z| < 2\} \cap \left\{|z| > \frac{1}{4}\right\} = \boxed{\frac{1}{4} < |z| < 2}\). Birim çember \(|z| = 1\) bu halkanın kesin içinde (\(\frac{1}{4} < 1 < 2\)) yer aldığından <strong>DTFT vardır</strong>!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çift yanlı dizide sol parça bir disk (\(|z| < 2\)), sağ parça bir dış bölge (\(|z| > 1/4\)) üretti; ikisinin aynı anda yakınsadığı tek bölge iki kutup çemberi arasındaki <strong>halka (Kreisring)</strong> oldu. Ayrıca ortak paydada sabit terimlerin sadeleşmesi orijinde sıfır (\(z_{\text{N}} = 0\)) yarattı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 8 — 4.12(h): s(n) = (1/3)ⁿ⁻² ε(n − 2) (2 Adım Gecikmiş Kausal Üstel)">
      <p>Bu dizide hem üs hem basamak tam <strong>2 adım sağa kaymış</strong> durumdadır! Önce temel dizi \(s_0(n) = \left(\frac{1}{3}\right)^n \varepsilon(n)\) tanımlayalım; o zaman:</p>
      \[
      s(n) = s_0(n - 2) = \left[\left(\frac{1}{3}\right)^n \varepsilon(n)\right] * \delta(n - 2)
      \]
      <p><strong>Kaydırma teoremi (<span class="de-term" data-tr="Kaydırma teoremi: Zaman dizisini n₀ adım sağa kaydırmak z-dönüşümünü z⁻ⁿ⁰ ile çarpar">Verschiebungssatz</span>):</strong> \(s_0(n) \overset{\mathcal{Z}}{\longleftrightarrow} \dfrac{1}{1 - \frac{1}{3}z^{-1}}\) (\(|z| > \frac{1}{3}\)) ifadesini \(z^{-2}\) ile çarpalım:</p>
      \[
      S(z) = \frac{1}{1 - \frac{1}{3}z^{-1}}\cdot z^{-2} = \frac{1}{z^2\left(1 - \frac{1}{3}z^{-1}\right)} = \frac{1}{z^2 - \frac{1}{3}z} = \boxed{\frac{1}{z\left(z - \frac{1}{3}\right)}}, \qquad S_0 = 1
      \]
      <ul>
        <li><strong>Sıfırlar:</strong> Sonlu \(z\)-düzleminde sıfır <strong>yoktur</strong> (pay \(1\)).</li>
        <li><strong>Kutuplar:</strong> \(z_{\text{P1}} = 0\) (1-katlı) ve \(z_{\text{P2}} = \frac{1}{3}\) (1-katlı).</li>
        <li><strong>KB &amp; DTFT:</strong> En dıştaki kutup \(\frac{1}{3}\) olduğundan \(\boxed{|z| > \frac{1}{3}}\) (kausal olduğu için \(z = \infty\) dâhil). Birim çember \(|z| = 1\) KB içindedir \(\implies\) <strong>DTFT vardır</strong>.</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> 2 adım gecikme (\(\cdot z^{-2}\)), temel üstelin \(z/(z - 1/3)\) ifadesindeki \(z\) sıfırını sadeleştirmekle kalmayıp paydada fazladan bir \(z\) kutbu (\(z_{\text{P1}} = 0\)) bıraktı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 9 — Aufgabe 4.12 (a–h) Toplu PN & KB Karşılaştırma Tablosu">
      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr><th>Şık</th><th>\(S(z)\) Kapalı Form</th><th>\(S_0\)</th><th>Sıfırlar (\(\circ\))</th><th>Kutuplar (\(\times\))</th><th>KB (ROC)</th><th>DTFT?</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>a)</strong></td><td>\(z^5\)</td><td>\(1\)</td><td>\(0\;(5)\)</td><td>yok (sonlu)</td><td>\(|z| < \infty\)</td><td>Evet ✓</td></tr>
            <tr><td><strong>b)</strong></td><td>\(1/z^5\)</td><td>\(1\)</td><td>yok (sonlu)</td><td>\(0\;(5)\)</td><td>\(|z| > 0\)</td><td>Evet ✓</td></tr>
            <tr><td><strong>c)</strong></td><td>\(\frac{z}{z+1}\)</td><td>\(1\)</td><td>\(0\)</td><td>\(-1\)</td><td>\(|z| > 1\)</td><td>Hayır ✗</td></tr>
            <tr><td><strong>d)</strong></td><td>\(4\frac{z^4}{z - 1/2}\)</td><td>\(4\)</td><td>\(0\;(4)\)</td><td>\(1/2\)</td><td>\(\frac{1}{2} < |z| < \infty\)</td><td>Evet ✓</td></tr>
            <tr><td><strong>e)</strong></td><td>\(3\frac{z^2}{z + 1/3}\)</td><td>\(3\)</td><td>\(0\;(2)\)</td><td>\(-1/3\)</td><td>\(|z| < 1/3\)</td><td>Hayır ✗</td></tr>
            <tr><td><strong>f)</strong></td><td>\(-\left(\frac{1}{4}\right)^4\frac{1}{z^3(z-1/4)}\)</td><td>\(-1/256\)</td><td>yok (sonlu)</td><td>\(0\;(3),\; 1/4\)</td><td>\(0 < |z| < 1/4\)</td><td>Hayır ✗</td></tr>
            <tr><td><strong>g)</strong></td><td>\(-\frac{7}{4}\frac{z}{(z-1/4)(z-2)}\)</td><td>\(-7/4\)</td><td>\(0\)</td><td>\(1/4,\; 2\)</td><td>\(\frac{1}{4} < |z| < 2\)</td><td>Evet ✓</td></tr>
            <tr><td><strong>h)</strong></td><td>\(\frac{1}{z(z - 1/3)}\)</td><td>\(1\)</td><td>yok (sonlu)</td><td>\(0,\; 1/3\)</td><td>\(|z| > 1/3\)</td><td>Evet ✓</td></tr>
          </tbody>
        </table>
      </div>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tüm 8 şıkkı tek bir tabloda yan yana getirerek sağ yanlı (dış), sol yanlı (iç), çift yanlı (halka) ve sonlu süreli (tüm düzlem) KB geometrilerini bir bakışta görmeni sağladık.</div>
    </div>
  </div>

  <!-- SVG #1: 4.12(g) Ring ROC 1/4 &lt; |z| &lt; 2 + Mini comparison of 4.12(d,e,f,h) -->
  <div class="diagram-box">
    <svg id="k4b-svg-412g" viewBox="0 0 840 310" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.12g halka yakınsama bölgesi 1/4 &lt; |z| &lt; 2 ve PN diyagramı">
      <defs>
        <marker id="k4b-arr-m12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <pattern id="k4b-hatch-ring" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--accent-cyan)" stroke-width="1.6" opacity="0.45"/>
        </pattern>
      </defs>

      <!-- Left Main Panel: 4.12(g) Ring ROC 1/4 &lt; |z| &lt; 2 -->
      <rect x="8" y="8" width="466" height="294" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="241" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 4.12(g) — Çift Yanlı Halka KB: 1/4 &lt; |z| &lt; 2 (S₀ = −7/4)</text>

      <!-- Center (235, 162): scale 1 unit = 54 px => r=1/4 is 13.5px (draw 18px for visual clarity), r=1 is 56px, r=2 is 106px -->
      <!-- Annulus path: outer circle r=106, inner hole r=18 (evenodd) -->
      <path d="M 341 162 A 106 106 0 1 0 129 162 A 106 106 0 1 0 341 162 Z M 253 162 A 18 18 0 1 0 217 162 A 18 18 0 1 0 253 162 Z" fill="var(--accent-cyan)" opacity="0.16" fill-rule="evenodd"/>
      <path d="M 341 162 A 106 106 0 1 0 129 162 A 106 106 0 1 0 341 162 Z M 253 162 A 18 18 0 1 0 217 162 A 18 18 0 1 0 253 162 Z" fill="url(#k4b-hatch-ring)" fill-rule="evenodd"/>

      <!-- Outer pole circle |z|=2 (dashed) -->
      <circle cx="235" cy="162" r="106" fill="none" stroke="var(--accent-red)" stroke-width="1.8" stroke-dasharray="6,4"/>
      <!-- Unit circle |z|=1 (solid blue, inside ROC!) -->
      <circle cx="235" cy="162" r="56" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <!-- Inner pole circle |z|=1/4 (dashed) -->
      <circle cx="235" cy="162" r="18" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.8" stroke-dasharray="4,3"/>

      <!-- Axes -->
      <line x1="88" y1="162" x2="395" y2="162" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k4b-arr-m12)"/>
      <line x1="235" y1="285" x2="235" y2="42" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k4b-arr-m12)"/>
      <text x="400" y="166" font-size="11.5" font-weight="800" fill="var(--text-muted)">Re{z}</text>
      <text x="243" y="52" font-size="11.5" font-weight="800" fill="var(--text-muted)">Im{z}</text>

      <!-- Zero at origin z_N = 0 -->
      <circle cx="235" cy="162" r="5.5" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2.5"/>
      <!-- Pole at z_P1 = 1/4 (x = 235+18 = 253) -->
      <line x1="248" y1="157" x2="258" y2="167" stroke="var(--accent-red)" stroke-width="2.6"/>
      <line x1="258" y1="157" x2="248" y2="167" stroke="var(--accent-red)" stroke-width="2.6"/>
      <!-- Pole at z_P2 = 2 (x = 235+106 = 341) -->
      <line x1="336" y1="157" x2="346" y2="167" stroke="var(--accent-red)" stroke-width="2.6"/>
      <line x1="346" y1="157" x2="336" y2="167" stroke="var(--accent-red)" stroke-width="2.6"/>

      <!-- Labels -->
      <text x="218" y="180" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-green)">z_N = 0</text>
      <text x="257" y="150" font-size="10.5" font-weight="800" fill="var(--accent-red)">1/4</text>
      <text x="295" y="152" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1</text>
      <text x="347" y="151" font-size="11" font-weight="800" fill="var(--accent-red)">2</text>
      <text x="155" y="92" font-size="11" font-weight="800" fill="var(--accent-cyan)">KB: 1/4 &lt; |z| &lt; 2</text>
      <text x="296" y="108" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">|z|=1 ∈ KB</text>
      <text x="296" y="122" font-size="10" font-weight="700" fill="var(--accent-green)">⇒ DTFT var ✓</text>
      <text x="241" y="294" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Sol parça (|z|&lt;2) ∩ Sağ parça (|z|&gt;1/4) = Halka KB; sınırlar (1/4 ve 2) dâhil değil</text>

      <!-- Right Panel: 2x2 Mini PN Cards for 4.12(c), (d), (e), (f) -->
      <rect x="486" y="8" width="346" height="294" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="659" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">Diğer Kritik 4.12 PN/KB Örnekleri</text>

      <!-- Mini 1: 4.12(d) |z|>1/2, 4-fold zero at 0 -->
      <rect x="498" y="40" width="156" height="120" rx="8" fill="var(--surface)" stroke="var(--border)"/>
      <text x="576" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">d) |z| &gt; 1/2 (S₀ = 4)</text>
      <path d="M 510 62 H 642 V 144 H 510 Z M 594 103 A 18 18 0 1 0 558 103 A 18 18 0 1 0 594 103 Z" fill="var(--accent-green)" opacity="0.14" fill-rule="evenodd"/>
      <circle cx="576" cy="103" r="32" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="576" cy="103" r="18" fill="none" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="518" y1="103" x2="634" y2="103" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="576" y1="140" x2="576" y2="66" stroke="var(--text-muted)" stroke-width="1"/>
      <circle cx="576" cy="103" r="4.5" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="562" y="96" font-size="9.5" font-weight="800" fill="var(--accent-green)">(4)</text>
      <line x1="590" y1="99" x2="598" y2="107" stroke="var(--accent-red)" stroke-width="2"/>
      <line x1="598" y1="99" x2="590" y2="107" stroke="var(--accent-red)" stroke-width="2"/>
      <text x="598" y="96" font-size="9" font-weight="800" fill="var(--accent-red)">1/2</text>
      <text x="576" y="155" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">z=∞ hariç • DTFT ✓</text>

      <!-- Mini 2: 4.12(e) |z|<1/3, 2-fold zero at 0, pole -1/3 -->
      <rect x="664" y="40" width="156" height="120" rx="8" fill="var(--surface)" stroke="var(--border)"/>
      <text x="742" y="55" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">e) |z| &lt; 1/3 (S₀ = 3)</text>
      <circle cx="742" cy="103" r="16" fill="var(--accent-amber)" opacity="0.25" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="3,2"/>
      <circle cx="742" cy="103" r="34" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <line x1="684" y1="103" x2="800" y2="103" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="742" y1="140" x2="742" y2="66" stroke="var(--text-muted)" stroke-width="1"/>
      <circle cx="742" cy="103" r="4.5" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2"/>
      <text x="749" y="95" font-size="9.5" font-weight="800" fill="var(--accent-green)">(2)</text>
      <line x1="722" y1="99" x2="730" y2="107" stroke="var(--accent-red)" stroke-width="2"/>
      <line x1="730" y1="99" x2="722" y2="107" stroke="var(--accent-red)" stroke-width="2"/>
      <text x="719" y="96" text-anchor="end" font-size="9" font-weight="800" fill="var(--accent-red)">−1/3</text>
      <text x="742" y="155" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Sol yanlı disk • DTFT ✗</text>

      <!-- Mini 3: 4.12(f) 0<|z|<1/4, 3-fold pole at 0, pole +1/4 -->
      <rect x="498" y="170" width="156" height="122" rx="8" fill="var(--surface)" stroke="var(--border)"/>
      <text x="576" y="185" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">f) 0 &lt; |z| &lt; 1/4</text>
      <circle cx="576" cy="234" r="18" fill="var(--accent-amber)" opacity="0.25" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="3,2"/>
      <circle cx="576" cy="234" r="34" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <line x1="518" y1="234" x2="634" y2="234" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="576" y1="270" x2="576" y2="196" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="572" y1="230" x2="580" y2="238" stroke="var(--accent-red)" stroke-width="2.1"/>
      <line x1="580" y1="230" x2="572" y2="238" stroke="var(--accent-red)" stroke-width="2.1"/>
      <text x="562" y="226" font-size="9.5" font-weight="800" fill="var(--accent-red)">(3)</text>
      <line x1="590" y1="230" x2="598" y2="238" stroke="var(--accent-red)" stroke-width="2"/>
      <line x1="598" y1="230" x2="590" y2="238" stroke="var(--accent-red)" stroke-width="2"/>
      <text x="598" y="227" font-size="9" font-weight="800" fill="var(--accent-red)">1/4</text>
      <text x="576" y="286" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">z=0 kutbu hariç • DTFT ✗</text>

      <!-- Mini 4: 4.12(h) |z|>1/3, poles 0 & 1/3 -->
      <rect x="664" y="170" width="156" height="122" rx="8" fill="var(--surface)" stroke="var(--border)"/>
      <text x="742" y="185" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">h) |z| &gt; 1/3 (S₀ = 1)</text>
      <path d="M 676 192 H 808 V 274 H 676 Z M 759 234 A 17 17 0 1 0 725 234 A 17 17 0 1 0 759 234 Z" fill="var(--accent-green)" opacity="0.14" fill-rule="evenodd"/>
      <circle cx="742" cy="234" r="34" fill="none" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <circle cx="742" cy="234" r="17" fill="none" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="684" y1="234" x2="800" y2="234" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="742" y1="270" x2="742" y2="196" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="738" y1="230" x2="746" y2="238" stroke="var(--accent-red)" stroke-width="2"/>
      <line x1="746" y1="230" x2="738" y2="238" stroke="var(--accent-red)" stroke-width="2"/>
      <line x1="755" y1="230" x2="763" y2="238" stroke="var(--accent-red)" stroke-width="2"/>
      <line x1="763" y1="230" x2="755" y2="238" stroke="var(--accent-red)" stroke-width="2"/>
      <text x="765" y="227" font-size="9" font-weight="800" fill="var(--accent-red)">1/3</text>
      <text x="742" y="286" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Kausal • z=∞ dâhil • DTFT ✓</text>
    </svg>
    <div class="diagram-caption">Şekil 4.12: Solda 4.12(g) için çift yanlı halka yakınsama bölgesi \(\frac{1}{4} < |z| < 2\) (birim çember \(|z| = 1\) kesin içeride!), sağda ise (d), (e), (f) ve (h) şıklarının orijin katlılıkları ve KB tipleri.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık ve Sayısal Kontrol (Plausibilitätsprüfung)</div>
    <p><strong>4.12(g) için \(z = 1\) testi:</strong> Birim çember \(|z| = 1\) halkanın içinde olduğundan \(S(1) = \sum_{n=-\infty}^{\infty} s(n)\) olmalıdır! Kapalı formülümüzden: \(S(1) = -\frac{7}{4}\cdot\frac{1}{(1 - 1/4)(1 - 2)} = -\frac{7}{4}\cdot\frac{1}{(3/4)(-1)} = +\frac{7}{3}\). Doğrudan seri toplamından: \(\sum_{n=-\infty}^{0} 2^n + \sum_{n=1}^{\infty}\left(\frac{1}{4}\right)^n = \frac{1}{1 - 1/2} + \frac{1/4}{1 - 1/4} = 2 + \frac{1}{3} = \frac{7}{3}\) ✓! Birebir örtüştü!<br />
    <strong>4.12(h) için \(z = 1\) testi:</strong> Kapalı form: \(S(1) = \frac{1}{1 \cdot (1 - 1/3)} = \frac{3}{2}\). Doğrudan toplam: \(\sum_{n=2}^{\infty} \left(\frac{1}{3}\right)^{n-2} = \sum_{k=0}^{\infty}\left(\frac{1}{3}\right)^k = \frac{1}{2/3} = \frac{3}{2}\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(z^{-1}\) Biçiminde Bırakıp \(z = 0\) Kutup/Sıfırlarını Unutma!</div>
    <p>4.12(d)’de \(\dfrac{4z^3}{1 - \frac{1}{2}z^{-1}}\) ifadesine bakıp "orijinde 3-katlı sıfır var" demek çok sık yapılan bir hatadır — <strong>YANLIŞ!</strong> Pay ve paydayı \(z\) ile çarpınca \(\dfrac{4z^4}{z - \frac{1}{2}}\) olur; yani orijinde <strong>4-katlı sıfır</strong> vardır! Kutup ve sıfır okumadan önce daima tüm negatif \(z^{-k}\) kuvvetlerini temizleyip pozitif \(z\) polinom oranına geç!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- KT-15 ÖZGÜN PRATİK KARTI (DFT + z-TRANSFORMATION & HALKA KB)           -->
<!-- ====================================================================== -->
<div class="practice-card" id="kt15-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-15 (Aufgabe 4.11–4.12 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">DFT (M = 6) • Çift Yanlı z-Dönüşümü • PN &amp; Halka KB</span>
  </div>
  <p>KT-15’in iki ayağını (<strong>DFT</strong> — <em>Diskrete Fourier-Transformation</em> ve <strong>z-Dönüşümü</strong>) birlikte test et:<br />
  <strong>a)</strong> Periyot uzunluğu \(M = 6\) olan \(s_d(n) = 2\,\delta(n) + 3\,\delta(n - 2)\) (\(0 \le n < 6\)) ayrık dizisinin <strong>DFT</strong> katsayılarını \(S_d(k)\) (\(k = 0, 1, \dots, 5\)) genel formül olarak hesaplayınız; ardından \(S_d(0)\), \(S_d(1)\) ve \(S_d(3)\) değerlerini açıkça bulunuz.<br />
  <strong>b)</strong> Çift yanlı \(s(n) = 3^n\,\varepsilon(-n) + \left(\dfrac{1}{2}\right)^n \varepsilon(n - 1)\) dizisinin kapalı form \(S(z)\) dönüşümünü, \(S_0\) ön çarpanını, tüm kutup/sıfırlarını, yakınsama bölgesini (KB) ve <strong>DTFT</strong>’sinin varlığını belirleyiniz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) DFT toplamında \(S_d(k) = \sum_{n=0}^{5} s_d(n)\,e^{-j\frac{2\pi}{6}kn}\) yaz; \(\delta(n)\) yalnızca \(n = 0\)’ı, \(\delta(n - 2)\) yalnızca \(n = 2\)’yi seçer! (b) Diziyi sol yanlı \(s_1(n) = 3^n\varepsilon(-n)\) ve sağ yanlı \(s_2(n) = (1/2)^n\varepsilon(n-1)\) diye ikiye böl; her ikisinin ayrı KB’sini bulup kesiştir!</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(e^{-j2\pi k \cdot 2 / 6} = e^{-j2\pi k / 3}\) ve Euler: \(e^{-j2\pi/3} = \cos(2\pi/3) - j\sin(2\pi/3) = -\frac{1}{2} - j\frac{\sqrt{3}}{2}\). (b) Sol yanlıda \(m = -n\) ile \(\sum_{m=0}^{\infty} \left(\frac{1}{3}z\right)^m = \frac{1}{1 - \frac{1}{3}z} = \frac{-3}{z - 3}\) (\(|z| < 3\)); sağ yanlıda \(\frac{1/2}{z - 1/2}\) (\(|z| > 1/2\)).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) \(S_d(0) = 5\), \(S_d(3) = 5\), \(S_d(1) = \frac{1}{2} - j\frac{3\sqrt{3}}{2}\). (b) \(S(z) = -\frac{5}{2}\frac{z}{(z - 1/2)(z - 3)}\), KB: \(\frac{1}{2} < |z| < 3\), \(S(1) = \frac{5}{2}\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-15)</summary>
    <div class="sol-body">
      <p><strong>a) DFT Hesabı (\(M = 6\)):</strong> Tanımı doğrudan yazıp darbe eleme özelliğini kullanalım:</p>
      \[
      \begin{aligned}
      S_d(k) &= \sum_{n=0}^{5} \big[2\,\delta(n) + 3\,\delta(n - 2)\big]\,e^{-j\frac{2\pi}{6}kn} \\
      &= 2\,e^{-j\frac{2\pi}{6}k \cdot 0} + 3\,e^{-j\frac{2\pi}{6}k \cdot 2} = \boxed{2 + 3\,e^{-j\frac{2\pi}{3}k}}, \qquad k = 0, 1, 2, 3, 4, 5
      \end{aligned}
      \]
      <ul>
        <li>\(k = 0\): \(S_d(0) = 2 + 3\,e^{0} = 2 + 3 = \mathbf{5}\).</li>
        <li>\(k = 1\): \(S_d(1) = 2 + 3\,e^{-j\frac{2\pi}{3}} = 2 + 3\left(-\frac{1}{2} - j\frac{\sqrt{3}}{2}\right) = \left(2 - \frac{3}{2}\right) - j\frac{3\sqrt{3}}{2} = \mathbf{\dfrac{1}{2} - j\dfrac{3\sqrt{3}}{2}}\).</li>
        <li>\(k = 3\): \(S_d(3) = 2 + 3\,e^{-j\frac{2\pi}{3}\cdot 3} = 2 + 3\,e^{-j2\pi} = 2 + 3\cdot 1 = \mathbf{5}\).</li>
      </ul>

      <p><strong>b) Çift Yanlı z-Dönüşümü, PN ve Halka KB:</strong></p>
      <p>1. Parça \(s_1(n) = 3^n\varepsilon(-n)\) (\(n \le 0\), \(m = -n \ge 0\)):</p>
      \[
      S_1(z) = \sum_{n=-\infty}^{0} 3^n z^{-n} = \sum_{m=0}^{\infty} \left(\frac{1}{3}z\right)^m = \frac{1}{1 - \frac{1}{3}z} = \frac{-3}{z - 3}, \qquad \left|\frac{1}{3}z\right| < 1 \iff \text{KB}_1:\; |z| < 3
      \]
      <p>2. Parça \(s_2(n) = \left(\frac{1}{2}\right)^n \varepsilon(n - 1)\) (\(n \ge 1\)):</p>
      \[
      S_2(z) = \sum_{n=1}^{\infty} \left(\frac{1}{2}z^{-1}\right)^n = \frac{\frac{1}{2}z^{-1}}{1 - \frac{1}{2}z^{-1}} = \frac{\frac{1}{2}}{z - \frac{1}{2}}, \qquad \left|\frac{1}{2}z^{-1}\right| < 1 \iff \text{KB}_2:\; |z| > \frac{1}{2}
      \]
      <p>Ortak payda ile toplama:</p>
      \[
      \begin{aligned}
      S(z) &= \frac{-3}{z - 3} + \frac{\frac{1}{2}}{z - \frac{1}{2}} = \frac{-3\left(z - \frac{1}{2}\right) + \frac{1}{2}(z - 3)}{\left(z - \frac{1}{2}\right)(z - 3)} \\
      &= \frac{-3z + \frac{3}{2} + \frac{1}{2}z - \frac{3}{2}}{\left(z - \frac{1}{2}\right)(z - 3)} = \boxed{-\frac{5}{2}\,\frac{z}{\left(z - \frac{1}{2}\right)(z - 3)}}
      \end{aligned}
      \]
      <p><strong>Sonuç:</strong> \(S_0 = -\frac{5}{2}\); sıfır \(z_{\text{N}} = 0\); kutuplar \(z_{\text{P1}} = \frac{1}{2},\; z_{\text{P2}} = 3\); \(\text{KB} = \text{KB}_1 \cap \text{KB}_2 = \boxed{\frac{1}{2} < |z| < 3}\). Birim çember \(|z| = 1\) halkanın içinde (\(\frac{1}{2} < 1 < 3\)) olduğundan <strong>DTFT vardır</strong>!<br />
      <em>Kontrol (\(z = 1\)):</em> \(S(1) = -\frac{5}{2}\cdot\frac{1}{(1/2)(-2)} = \frac{5}{2}\); seri toplamı \(\frac{1}{1 - 1/3} + \frac{1/2}{1 - 1/2} = \frac{3}{2} + 1 = \frac{5}{2}\) ✓!</p>
    </div>
  </details>
</div>

<!-- ======================================================================
     KT-16 REZEPT: TERS z-DÖNÜŞÜMÜ (KAUSAL / ANTİKAUSAL / ÇİFT KUTUP),
     z-ALANINDA KONVOLÜSYON & PN DİYAGRAMINDAN S(z) SENTEZİ
     Aufgabe 4.13, 4.14, 4.15 + Özgün Pratik Kartı KT-16
     ====================================================================== -->
<div class="rezept-box" id="kt-16">
  <div class="rezept-title">🧪 SORU TİPİ KT-16 (Aufgabe 4.13, 4.14, 4.15) — Çözüm Tarifi (Rezept): Ters z-Dönüşümü (PBZ &amp; Çift Kutup), z-Alanında Konvolüsyon &amp; PN’den S(z) Sentezi</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Soruda kapalı formda bir \(S(z)\) ve yanında bir <strong>KB</strong> (<em>Konvergenzbereich</em> — Yakınsama Bölgesi) verilip zaman dizisi \(s(n)\) isteniyorsa (<strong>4.13</strong>), iki sonsuz dizinin konvolüsyonu (<span class="de-term" data-tr="Konvolüsyon / Katlama: İki ayrık dizinin toplam çarpımı g(n) = ∑ s(m)h(n−m)">Faltung</span>) hem zaman hem \(z\)-alanında isteniyorsa (<strong>4.14</strong>), ya da kutup–sıfır ve tek bir değer \(S(1)\) verilip \(S(z)\)’nin kendisi sentezleniyorsa (<strong>4.15</strong>) şu 5 adımlı reçeteyi izle:</p>
  <ol>
    <li><strong>Pay ve Payda Derecesini Kontrol Et (Önce Polinom Bölmesi Gerekebilir!):</strong> \(w = z^{-1}\) cinsinden payın derecesi paydanın derecesine eşit veya büyükse (örneğin 4.13c–d: \(\frac{z^{-1} - 1/2}{1 - \frac{1}{2}z^{-1}}\)), ya önce <strong>polinom bölmesi</strong> ile sabit \(A_0\) terimini ayır (zaman alanında \(A_0\,\delta(n)\) olur!) ya da payı parçalayıp kaydırma teoremi (\(z^{-1} \leftrightarrow \delta(n-1)\) ile konvolüsyon) uygula.</li>
    <li><strong>Basit Kutuplarda PBZ (<em>Partialbruchzerlegung</em> — Basit Kesirlere Ayırma) Uygula:</strong> Paydayı \(\prod (1 - z_{\text{P},k}z^{-1})\) biçiminde çarpanlara ayırıp \(\sum \frac{A_k}{1 - z_{\text{P},k}z^{-1}}\) toplamına parçala. Kapama kuralıyla (<span class="de-term" data-tr="Kapama kuralı: Basit kutup katsayısını bulmak için ilgili çarpanı kapatıp kutup değerini yerine koyma yöntemi">Zuhaltemethode</span>) her \(A_k\)’yı tek satırda bul!</li>
    <li><strong>Çift Kutuplarda Türev Tablo Çiftini Kullan (4.13e–f!):</strong> Paydada \((1 - a z^{-1})^2\) görüyorsan standart çifti hatırla:
      \[
      \frac{a z^{-1}}{(1 - a z^{-1})^2} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; \begin{cases} +n\,a^n\,\varepsilon(n), & |z| > |a| \text{ (sağ yanlı)} \\ -n\,a^n\,\varepsilon(-n - 1), & |z| < |a| \text{ (sol yanlı)} \end{cases}
      \]
      Paydaki sabit veya \(z^{-1}\) terimlerini mutlaka \(a z^{-1}\) çarpanının katı veya \(z \cdot (a z^{-1})\) (yani 1 adım sola kaydırma \(*\delta(n + 1)\)) biçiminde yaz!</li>
    <li><strong>Her Parçada KB Yönüne Bak:</strong> Verilen KB, ilgili kutbun <strong>dışındaysa</strong> (\(|z| > |a|\)) sağ yanlı (\(+a^n\varepsilon(n)\)); <strong>içindeyse</strong> (\(|z| < |a|\)) sol yanlı (\(-a^n\varepsilon(-n - 1)\) — <strong>eksi işaretini ve \(-n - 1\) kaymasını asla unutma!</strong>) ters dönüşüm al!</li>
    <li><strong>z-Alanında Konvolüsyon &amp; PN Sentezi Kuralları:</strong>
      <ul>
        <li><em>Konvolüsyon teoremi (<span class="de-term" data-tr="Konvolüsyon teoremi: Zaman alanındaki konvolüsyon z-alanında basit çarpıma dönüşür">Faltungssatz</span>):</em> \(g(n) = s(n) * h(n) \iff G(z) = S(z)\cdot H(z)\) ve \(\text{KB}_G \supseteq \text{KB}_S \cap \text{KB}_H\).</li>
        <li><em>Reel dizi PN sentezi:</em> \(s(n) \in \mathbb{R}\) ise tüm kompleks kutup ve sıfırlar mutlaka <strong>kompleks eşlenik çiftler</strong> (\(z_{\text{P}}\) ve \(z_{\text{P}}^*\)) hâlinde bulunur; bilinmeyen ön sabit \(A\) ise verilen \(S(z_0)\) değerinden çekilir!</li>
      </ul>
    </li>
  </ol>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📋 Soru Tipi KT-16 Sembol ve Kısaltma Tablosu (Aufgabe 4.13, 4.14, 4.15)</div>
      <div style="font-size:13px;color:var(--text-muted)">Ters z-dönüşümü, çift kutup, z-alanında konvolüsyon ve PN sentezindeki tüm sembollerin sıfırdan tanımları</div>
    </div>
    <span class="page-ref">Sıfır Ön Bilgi • KT-16</span>
  </div>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>PBZ</strong></td><td><em>Partialbruchzerlegung</em></td><td>Rasyonel fonksiyonu tek/çift kutuplu basit kesirlerin toplamına ayırma</td><td>yöntem</td></tr>
        <tr><td>\(A_0, A_1, A_2\)</td><td><em>Partialbruchkoeffizienten</em></td><td>PBZ açılımındaki sabit terim (\(A_0\)) ve kutup ağırlık katsayıları</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(\varepsilon(-n - 1)\)</td><td><em>Linksseitiger Einheitssprung</em></td><td>Yalnızca \(n \le -1\) için \(1\), \(n \ge 0\) için \(0\) olan sol yanlı basamak</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(g(n) = s(n) * h(n)\)</td><td><em>Diskrete Faltung</em></td><td>\(\sum_{m=-\infty}^{\infty} s(m)\,h(n - m)\) ayrık zaman konvolüsyonu</td><td>sinyal birimi</td></tr>
        <tr><td>\(g_1(n) = \sum_{m=-\infty}^{n} s(m)\)</td><td><em>Laufende Akkumulation</em></td><td>\(s(n) * \varepsilon(n)\) yürüyen toplam (ayrık zaman integratörü)</td><td>sinyal birimi</td></tr>
        <tr><td>\(z_{\text{P}}^*\)</td><td><em>Konjugiert komplexe Polstelle</em></td><td>\(z_{\text{P}} = r e^{j\varphi}\) kutbunun reel eksene göre aynası \(r e^{-j\varphi}\)</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(S(1)\)</td><td><em>Gleichanteil / DC-Summe</em></td><td>\(z = 1\)’deki değer: \(S(1) = \sum_{n=-\infty}^{\infty} s(n)\) (dizinin tüm terimlerinin toplamı)</td><td>sinyal birimi</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.13 (6 TERS z-DÖNÜŞÜMÜ + PDF BASKI HATASI #1!)                -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-13">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.13 — 6 Ters z-Dönüşümü (a–f): Basit Kutup, Polinom Bölmesi, Çift Kutup &amp; Sağ/Sol KB Çiftleri</div>
    <span class="page-ref">Kitap S. 13 (PDF s. 19) • Çözüm Kitap S. 46–47 (PDF s. 52–53)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni (Orijinal KGÜ 4.13):</strong> Aşağıdaki <strong>z-Dönüşümleri</strong> için zaman alanındaki <span class="de-term" data-tr="Örnekleme değer dizisi">Abtastwertfolgen</span> (ayrık diziler) \(s(n)\) ifadelerini belirleyiniz:</p>
    <div class="grid-2" style="gap:10px 18px;margin-top:8px">
      <div>
        <strong>a)</strong> \(S(z) = \dfrac{1 - z^{-1}}{1 - \frac{1}{4}z^{-2}},\quad |z| > \dfrac{1}{2}\)<br /><br />
        <strong>c)</strong> \(S(z) = \dfrac{z^{-1} - \frac{1}{2}}{1 - \frac{1}{2}z^{-1}},\quad |z| > \dfrac{1}{2}\)<br /><br />
        <strong>e)</strong> \(S(z) = \dfrac{z^{-1} - \frac{1}{2}}{\left(1 - \frac{1}{2}z^{-1}\right)^2},\quad |z| > \dfrac{1}{2}\)
      </div>
      <div>
        <strong>b)</strong> \(S(z) = \dfrac{1 - z^{-1}}{1 - \frac{1}{4}z^{-2}},\quad |z| < \dfrac{1}{2}\)<br /><br />
        <strong>d)</strong> \(S(z) = \dfrac{z^{-1} - \frac{1}{2}}{1 - \frac{1}{2}z^{-1}},\quad |z| < \dfrac{1}{2}\)<br /><br />
        <strong>f)</strong> \(S(z) = \dfrac{z^{-1} - \frac{1}{2}}{\left(1 - \frac{1}{2}z^{-1}\right)^2},\quad |z| < \dfrac{1}{2}\)
      </div>
    </div>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: 3 İkiz Çift (a–b, c–d, e–f) ve Çift Kutbun Türev Sırrı!</div>
    <p>Dikkat et: Bu 6 şık aslında yalnızca <strong>3 farklı kesirden</strong> oluşuyor; her kesir bir kez <strong>dış bölge \(|z| > \frac{1}{2}\)</strong> (sağ yanlı), bir kez de <strong>iç bölge \(|z| < \frac{1}{2}\)</strong> (sol yanlı) için soruluyor! Yani cebirsel ayrıştırmayı yalnızca 3 kez yapıp 6 cevabı çıkaracağız. Üstelik (e) ve (f) şıklarındaki çift kutup \(\left(1 - \frac{1}{2}z^{-1}\right)^2\) hiç korkutucu değil: temel seri \(\sum a^n z^{-n} = \frac{1}{1 - a z^{-1}}\) ifadesinin \(z\)’ye göre türevini aldığında paydaya kendiliğinden karesi gelir ve içeriye bir \(n\) çarpanı düşer! Hemen Adım 1’de bunu sıfırdan kanıtlayalım.</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter"></span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (Sıfırdan Ön Bilgi): Çift Kutup Tablo Çiftinin −z d/dz ile İspatı">
      <p>Tek kutup için bildiğimiz iki temel eşleşmeden başlayalım (\(a \neq 0\)):</p>
      \[
      \frac{1}{1 - a z^{-1}} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; \begin{cases} a^n\,\varepsilon(n), & |z| > |a| \\ -a^n\,\varepsilon(-n - 1), & |z| < |a| \end{cases}
      \]
      <p>Şimdi \(z\)-dönüşümü tanımı \(S(z) = \sum_{n=-\infty}^{\infty} s(n)\,z^{-n}\) ifadesinin her iki yanının \(z\)’ye göre türevini alalım (\(\frac{\mathrm{d}}{\mathrm{d}z}(z^{-n}) = -n\,z^{-n-1}\)):</p>
      \[
      \frac{\mathrm{d}S(z)}{\mathrm{d}z} = \sum_{n=-\infty}^{\infty} (-n)\,s(n)\,z^{-n-1} \implies -z\,\frac{\mathrm{d}S(z)}{\mathrm{d}z} = \sum_{n=-\infty}^{\infty} \big[n\,s(n)\big]\,z^{-n} = \mathcal{Z}\{n\,s(n)\}
      \]
      <p>Bu genel kuralı \(S(z) = (1 - a z^{-1})^{-1}\) için zincir kuralıyla uygulayalım (\(\frac{\mathrm{d}}{\mathrm{d}z}(1 - a z^{-1}) = -a(-z^{-2}) = +a z^{-2}\)):</p>
      \[
      -z\,\frac{\mathrm{d}}{\mathrm{d}z}\!\left[(1 - a z^{-1})^{-1}\right] = -z \cdot (-1)(1 - a z^{-1})^{-2} \cdot (a z^{-2}) = \frac{a z^{-1}}{(1 - a z^{-1})^2}
      \]
      <p>Böylece (e) ve (f) şıklarının altın anahtarını sıfırdan kanıtladık:</p>
      \[
      \boxed{\frac{a z^{-1}}{(1 - a z^{-1})^2} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; \begin{cases} n\,a^n\,\varepsilon(n), & |z| > |a| \\ -n\,a^n\,\varepsilon(-n - 1), & |z| < |a| \end{cases}}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ezber yapmak yerine \(-z\,\frac{\mathrm{d}}{\mathrm{d}z}\) türev özelliğini tek satırda ispatladık; böylece çift kutup gördüğünde payda neden \(a z^{-1}\) aramamız gerektiğini kalıcı olarak kavramış oldun.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — 4.13(a): S(z) = (1 − z⁻¹)/(1 − 1/4 z⁻²), |z| > 1/2 (PBZ + Alternatif Bölme)">
      <p>Paydada iki kare farkı \(x^2 - y^2 = (x - y)(x + y)\) uygulayalım (\(x = 1\), \(y = \frac{1}{2}z^{-1}\)):</p>
      \[
      1 - \frac{1}{4}z^{-2} = \left(1 - \frac{1}{2}z^{-1}\right)\left(1 + \frac{1}{2}z^{-1}\right)
      \]
      <p>İşlemleri sade tutmak için \(w := z^{-1}\) yazalım. Payın derecesi \(1\), paydanın derecesi \(2\) olduğundan (\(1 < 2\)) doğrudan <strong>PBZ</strong> (<em>Partialbruchzerlegung</em> — Basit Kesirlere Ayırma) kurabiliriz:</p>
      \[
      \frac{1 - w}{\left(1 - \frac{1}{2}w\right)\left(1 + \frac{1}{2}w\right)} = \frac{A}{1 - \frac{1}{2}w} + \frac{B}{1 + \frac{1}{2}w}
      \]
      <p>Her iki tarafı ortak payda ile çarpalım:</p>
      \[
      1 - w = A\left(1 + \frac{1}{2}w\right) + B\left(1 - \frac{1}{2}w\right)
      \]
      <ul>
        <li><strong>\(A\)’yı bulmak için</strong> \(1 - \frac{1}{2}w = 0 \implies w = 2\) koyalım:
          \[ 1 - 2 = A\left(1 + \frac{1}{2}\cdot 2\right) + B\cdot 0 \implies -1 = 2A \implies \boxed{A = -\frac{1}{2}} \]
        </li>
        <li><strong>\(B\)’yi bulmak için</strong> \(1 + \frac{1}{2}w = 0 \implies w = -2\) koyalım:
          \[ 1 - (-2) = A\cdot 0 + B\left(1 - \frac{1}{2}\cdot(-2)\right) \implies 3 = 2B \implies \boxed{B = \frac{3}{2}} \]
        </li>
      </ul>
      <p><em>Kontrol:</em> \(A + B = -\frac{1}{2} + \frac{3}{2} = 1\) ✓; \(\frac{1}{2}A - \frac{1}{2}B = -\frac{1}{4} - \frac{3}{4} = -1\) ✓! Şimdi \(w = z^{-1}\)’i geri yazalım:</p>
      \[
      S(z) = \frac{-\frac{1}{2}}{1 - \frac{1}{2}z^{-1}} + \frac{\frac{3}{2}}{1 + \frac{1}{2}z^{-1}} = -\frac{1}{2}\,\frac{1}{1 - \frac{1}{2}z^{-1}} + \frac{3}{2}\,\frac{1}{1 - \left(-\frac{1}{2}\right)z^{-1}}
      \]
      <p>Verilen KB: \(|z| > \frac{1}{2}\). İki kutup da (\(z_{\text{P1}} = +\frac{1}{2}\) ve \(z_{\text{P2}} = -\frac{1}{2}\)) aynı \(r = \frac{1}{2}\) çemberi üzerindedir ve KB bu çemberin <strong>dışındadır</strong> \(\implies\) her iki terim de <strong>sağ yanlı</strong> olarak ters dönüştürülür:</p>
      \[
      \boxed{s(n) = -\frac{1}{2}\left(\frac{1}{2}\right)^n \varepsilon(n) + \frac{3}{2}\left(-\frac{1}{2}\right)^n \varepsilon(n)}
      \]
      <p><strong>Alternatif Yöntem (Resmi Çözümdeki Polinom Bölmesi / Seri Açılımı):</strong> \((1 - z^{-1})\cdot \frac{1}{1 - \frac{1}{4}z^{-2}} = (1 - z^{-1})\left(1 + \frac{1}{4}z^{-2} + \frac{1}{16}z^{-4} + \dots\right) = 1 - z^{-1} + \frac{1}{4}z^{-2} - \frac{1}{4}z^{-3} + \frac{1}{16}z^{-4} - \frac{1}{16}z^{-5} + \dots\). Formülümüzle kıyaslayalım: \(n=0: -\frac{1}{2} + \frac{3}{2} = 1\) ✓; \(n=1: -\frac{1}{4} - \frac{3}{4} = -1\) ✓; \(n=2: -\frac{1}{8} + \frac{3}{8} = \frac{1}{4}\) ✓; \(n=3: -\frac{1}{16} - \frac{3}{16} = -\frac{1}{4}\) ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki kare farkıyla kutupları \(\pm \frac{1}{2}\) olarak ayırdık, PBZ ile ağırlıkları \(-\frac{1}{2}\) ve \(+\frac{3}{2}\) bulduk, sonra da güç serisi katsayılarıyla ilk 4 örneği doğruladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — 4.13(b): S(z) = (1 − z⁻¹)/(1 − 1/4 z⁻²), |z| < 1/2 (Aynı PBZ, Sol Yanlı!)">
      <p>Fonksiyon 4.13(a) ile birebir aynı olduğundan PBZ sonucu değişmez:</p>
      \[
      S(z) = -\frac{1}{2}\,\frac{1}{1 - \frac{1}{2}z^{-1}} + \frac{3}{2}\,\frac{1}{1 - \left(-\frac{1}{2}\right)z^{-1}}, \qquad |z| < \frac{1}{2}
      \]
      <p>Tek fark KB’dir: \(|z| < \frac{1}{2}\) bölgesi her iki kutbun da (\(|\pm \frac{1}{2}| = \frac{1}{2}\)) <strong>içinde</strong> yer alır \(\implies\) her iki kesir de sol yanlı kural \(\frac{1}{1 - a z^{-1}} \leftrightarrow -a^n\,\varepsilon(-n - 1)\) ile ters dönüştürülür (her birinin önüne ekstra bir <strong>eksi</strong> işaret gelir!):</p>
      \[
      \begin{aligned}
      s(n) &= \left(-\frac{1}{2}\right)\cdot\left[-\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)\right] + \left(\frac{3}{2}\right)\cdot\left[-\left(-\frac{1}{2}\right)^n \varepsilon(-n - 1)\right] \\
      &= \boxed{\frac{1}{2}\left(\frac{1}{2}\right)^n \varepsilon(-n - 1) - \frac{3}{2}\left(-\frac{1}{2}\right)^n \varepsilon(-n - 1)}
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sol yanlı ters dönüşümdeki eksi işareti ilk terimdeki \(-\frac{1}{2}\) ile çarpılıp \(+\frac{1}{2}\) oldu, ikinci terimdeki \(+\frac{3}{2}\) ile çarpılıp \(-\frac{3}{2}\) oldu.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — 4.13(c): S(z) = (z⁻¹ − 1/2)/(1 − 1/2 z⁻¹), |z| > 1/2 (2 Yöntem + PDF Baskı Hatası!)">
      <p><strong>Yöntem 1 (Payı İki Terime Ayırıp Kaydırma Uygulamak):</strong></p>
      \[
      S(z) = \frac{z^{-1} - \frac{1}{2}}{1 - \frac{1}{2}z^{-1}} = z^{-1}\cdot\frac{1}{1 - \frac{1}{2}z^{-1}} - \frac{1}{2}\cdot\frac{1}{1 - \frac{1}{2}z^{-1}}, \qquad |z| > \frac{1}{2}
      \]
      <p>Her iki terimin de kutbu <strong>\(z_{\text{P}} = +\frac{1}{2}\)</strong>’dir (dikkat: taban <strong>pozitif \(+\frac{1}{2}\)</strong>!) ve \(|z| > \frac{1}{2}\) olduğundan her iki parça sağ yanlıdır:</p>
      <ul>
        <li>1. Terim: \(z^{-1}\cdot\frac{1}{1 - \frac{1}{2}z^{-1}} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; \delta(n - 1) * \left[\left(\frac{1}{2}\right)^n\varepsilon(n)\right] = \left(\frac{1}{2}\right)^{n-1}\varepsilon(n - 1)\).</li>
        <li>2. Terim: \(-\frac{1}{2}\cdot\frac{1}{1 - \frac{1}{2}z^{-1}} \;\overset{\mathcal{Z}}{\longleftrightarrow}\; -\frac{1}{2}\cdot\left(\frac{1}{2}\right)^n \varepsilon(n) = -\left(\frac{1}{2}\right)^1\cdot\left(\frac{1}{2}\right)^n\varepsilon(n) = -\left(\frac{1}{2}\right)^{n+1}\varepsilon(n)\) (taban hâlâ <strong>\(+\frac{1}{2}\)</strong>!).</li>
      </ul>
      \[
      \boxed{s(n) = \left(\frac{1}{2}\right)^{n-1}\varepsilon(n - 1) - \left(\frac{1}{2}\right)^{n+1}\varepsilon(n)}
      \]
      <p><strong>Yöntem 2 (Polinom Bölmesi — Çok Temiz Alternatif!):</strong> Pay \(z^{-1} - \frac{1}{2}\) ile payda \(-\frac{1}{2}z^{-1} + 1\) aynı dereceden (\(1\)) olduğundan payı paydaya bölelim: \(z^{-1} / (-\frac{1}{2}z^{-1}) = -2\). Bölüm \(-2\), kalanı bulmak için çarpıp çıkaralım:</p>
      \[
      \left(z^{-1} - \frac{1}{2}\right) - (-2)\left(1 - \frac{1}{2}z^{-1}\right) = z^{-1} - \frac{1}{2} + 2 - z^{-1} = \frac{3}{2}
      \]
      <p>Dolayısıyla özdeşlik tam olarak:</p>
      \[
      S(z) = -2 + \frac{\frac{3}{2}}{1 - \frac{1}{2}z^{-1}}, \qquad |z| > \frac{1}{2}
      \]
      <p>Terim terim ters \(z\)-dönüşümü (\(-2 \leftrightarrow -2\,\delta(n)\)):</p>
      \[
      \boxed{s(n) = -2\,\delta(n) + \frac{3}{2}\left(\frac{1}{2}\right)^n \varepsilon(n)}
      \]
      <p><strong>İki yöntemin 100% eşdeğerliğini ispatlayalım:</strong></p>
      <ul>
        <li>\(n = 0\) için: Yöntem 1 \(\implies 0 - \left(\frac{1}{2}\right)^1 = -\frac{1}{2}\); Yöntem 2 \(\implies -2 + \frac{3}{2}(1) = -\frac{1}{2}\) ✓!</li>
        <li>\(n \ge 1\) için: Yöntem 1 \(\implies \left(\frac{1}{2}\right)^{n-1} - \left(\frac{1}{2}\right)^{n+1} = \left(2 - \frac{1}{2}\right)\left(\frac{1}{2}\right)^n = \frac{3}{2}\left(\frac{1}{2}\right)^n =\) Yöntem 2 ✓!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem kaydırma hem polinom bölmesiyle iki eşdeğer formu çıkarıp tüm \(n\)’lerde aynı olduklarını kanıtladık — böylece aşağıda açıklayacağımız resmi PDF baskı hatasını matematiksel olarak çürütmüş olduk!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — 4.13(d): S(z) = (z⁻¹ − 1/2)/(1 − 1/2 z⁻¹), |z| < 1/2 (Sol Yanlı İki Eşdeğer Form)">
      <p>Adım 4’teki polinom bölmesi sonucunu doğrudan \(|z| < \frac{1}{2}\) (sol yanlı) için ters dönüştürelim (sabit \(-2\) daima \(-2\,\delta(n)\) verir, KB’ye göre işareti değişmez!):</p>
      \[
      S(z) = -2 + \frac{\frac{3}{2}}{1 - \frac{1}{2}z^{-1}}, \qquad |z| < \frac{1}{2} \quad \implies \quad \boxed{s(n) = -2\,\delta(n) - \frac{3}{2}\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)}
      \]
      <p><strong>Kaydırma yöntemiyle eşdeğer yazılım:</strong> \(S(z) = z^{-1}\cdot\frac{1}{1 - \frac{1}{2}z^{-1}} - \frac{1}{2}\cdot\frac{1}{1 - \frac{1}{2}z^{-1}}\) ifadesinde her kutbu sol yanlı \(-\left(\frac{1}{2}\right)^n\varepsilon(-n - 1)\) olarak alalım:</p>
      \[
      \begin{aligned}
      s(n) &= \delta(n - 1) * \left[-\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)\right] - \frac{1}{2}\left[-\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)\right] \\
      &= -\left(\frac{1}{2}\right)^{n-1}\varepsilon(-(n - 1) - 1) + \left(\frac{1}{2}\right)^{n+1}\varepsilon(-n - 1) \\
      &= \boxed{-\left(\frac{1}{2}\right)^{n-1}\varepsilon(-n) + \left(\frac{1}{2}\right)^{n+1}\varepsilon(-n - 1)}
      \end{aligned}
      \]
      <p><em>Eşdeğerlik kontrolü:</em> \(n = 0\)’da \(-\left(\frac{1}{2}\right)^{-1}\cdot 1 + 0 = -2\) ✓! \(n \le -1\)’de \(\left(-2 + \frac{1}{2}\right)\left(\frac{1}{2}\right)^n = -\frac{3}{2}\left(\frac{1}{2}\right)^n\) ✓!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\delta(n - 1)\) ile konvolüsyonda \(n\) yerine \(n - 1\) yazdığımızda \(-(n - 1) - 1 = -n\) oldu; böylece \(n = 0\) anında yalnızca ilk terim hayatta kalıp tam olarak \(-2\,\delta(n)\) değerini üretti!</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 — 4.13(e): S(z) = (z⁻¹ − 1/2)/(1 − 1/2 z⁻¹)², |z| > 1/2 (Çift Kutup, Sağ Yanlı!)">
      <p>Paydada \(a = \frac{1}{2}\) için çift kutup \(\left(1 - \frac{1}{2}z^{-1}\right)^2\) görüyoruz! Adım 1’de ispatladığımız standart kalıp \(\dfrac{\frac{1}{2}z^{-1}}{\left(1 - \frac{1}{2}z^{-1}\right)^2}\) biçimindedir. Verilen paydaki her iki terimi (\(z^{-1}\) ve \(-\frac{1}{2}\)) tam bu kalıba benzetelim:</p>
      <ul>
        <li>\(z^{-1} = 2 \cdot \left(\frac{1}{2}z^{-1}\right)\) (sadece \(2\) ile çarpılmış!).</li>
        <li>\(-\frac{1}{2} = -\left(\frac{1}{2}z^{-1}\right) \cdot z\) (çünkü \(z^{-1} \cdot z = 1\); buradaki \(\cdot z = \cdot z^{-(-1)}\) çarpanı zaman alanında <strong>1 adım sola kaydırma</strong>, yani \(*\delta(n + 1)\) demektir!).</li>
      </ul>
      <p>Bunu kesre yerleştirelim:</p>
      \[
      S(z) = 2 \cdot \frac{\frac{1}{2}z^{-1}}{\left(1 - \frac{1}{2}z^{-1}\right)^2} - \frac{\frac{1}{2}z^{-1}}{\left(1 - \frac{1}{2}z^{-1}\right)^2}\cdot z, \qquad |z| > \frac{1}{2}
      \]
      <p>Şimdi \(|z| > \frac{1}{2}\) (sağ yanlı) için Adım 1’deki \(\frac{\frac{1}{2}z^{-1}}{(1 - \frac{1}{2}z^{-1})^2} \leftrightarrow n\left(\frac{1}{2}\right)^n \varepsilon(n)\) çiftini her iki terime uygulayalım:</p>
      \[
      \begin{aligned}
      s(n) &= 2n\left(\frac{1}{2}\right)^n \varepsilon(n) - \left[n\left(\frac{1}{2}\right)^n \varepsilon(n)\right] * \delta(n + 1) \\
      &= \boxed{2n\left(\frac{1}{2}\right)^n \varepsilon(n) - (n + 1)\left(\frac{1}{2}\right)^{n+1}\varepsilon(n + 1)}
      \end{aligned}
      \]
      <p><strong>Ekstra Sadeleştirme (Altın Kontrol!):</strong> İkinci terimdeki \(\varepsilon(n + 1)\) sanki \(n = -1\)’de değer üretiyormuş gibi görünür, ama \(n = -1\) koyduğumuzda önündeki \((n + 1)\) çarpanı \((-1 + 1) = 0\) olur! Yani \(s(-1) = 0\)’dır ve dizi tamamen kausaldır (\(n \ge 0\)):</p>
      \[
      n \ge 0 \implies s(n) = \left[2n - \frac{n + 1}{2}\right]\left(\frac{1}{2}\right)^n = \frac{3n - 1}{2}\left(\frac{1}{2}\right)^n \varepsilon(n)
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydaki \(-\frac{1}{2}\) sabitini \(-(\frac{1}{2}z^{-1})\cdot z\) olarak yeniden yazıp standart çift kutup formülüne oturttuk; \(n = -1\)’de çarpanın sıfırlandığını görerek dizinin aslında \(n \ge 0\) için kausal olduğunu kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 — 4.13(f): S(z) = (z⁻¹ − 1/2)/(1 − 1/2 z⁻¹)², |z| < 1/2 (Çift Kutup, Sol Yanlı!)">
      <p>Adım 6’daki aynı ayrıştırmayı şimdi <strong>sol yanlı KB (\(|z| < \frac{1}{2}\))</strong> için ters dönüştürüyoruz. Adım 1’deki sol yanlı çift kutup kuralı \(\frac{\frac{1}{2}z^{-1}}{(1 - \frac{1}{2}z^{-1})^2} \leftrightarrow -n\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)\) olduğundan:</p>
      \[
      \begin{aligned}
      s(n) &= 2\cdot\left[-n\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)\right] - \left[-n\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)\right] * \delta(n + 1) \\
      &= -2n\left(\frac{1}{2}\right)^n \varepsilon(-n - 1) + \left[n\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)\right] * \delta(n + 1)
      \end{aligned}
      \]
      <p>\(\delta(n + 1)\) ile konvolüsyonda her \(n\) yerine \(n + 1\) yazıyoruz; basamak içi \(-(n + 1) - 1 = -n - 2\) olur:</p>
      \[
      \boxed{s(n) = -2n\left(\frac{1}{2}\right)^n \varepsilon(-n - 1) + (n + 1)\left(\frac{1}{2}\right)^{n+1}\varepsilon(-n - 2)}
      \]
      <p><em>Ekstra Sadeleştirme:</em> Yine \(n = -1\) anında \((n + 1) = 0\) olduğundan \(\varepsilon(-n - 2)\) yerine \(\varepsilon(-n - 1)\) yazsak bile değer değişmez! Dolayısıyla tüm \(n \le -1\) için kompakt biçimi:</p>
      \[
      s(n) = -\frac{3n - 1}{2}\left(\frac{1}{2}\right)^n \varepsilon(-n - 1)
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sol yanlı ters dönüşümdeki eksi işareti ikinci terimin önündeki eksiyle birleşip \(+\) yaptı; \(\varepsilon(-(n+1)-1) = \varepsilon(-n-2)\) kaymasını tek tek açarak hata yapmadan sonuca ulaştık.</div>
    </div>
  </div>

  <!-- CRITICAL PDF TYPO BOX #1: KGÜ 4.13(c) -->
  <div class="trap-box">
    <div class="trap-title">🚨 KRİTİK RESMİ PDF BASKI HATASI #1 — KGÜ 4.13(c) (Çözüm Kitap S. 47 / PDF s. 53)!</div>
    <p>Resmi KGÜ 2025 çözüm kitapçığında (PDF s. 53, <em>Lösung 4.13c</em>) ilk satırda <strong>doğru</strong> olarak \(-\frac{1}{2}\left(\frac{1}{2}\right)^n \varepsilon(n)\) yazılmış, ancak hemen bir alt satırda \(\frac{1}{2}\) çarpanı üssün içine alınırken <strong>eksi işareti yanlışlıkla parantezin içine kaçmış</strong> ve şöyle basılmıştır:</p>
    \[
    \text{Resmi PDF’deki HATALI satır:} \quad s_{\text{PDF}}(n) = \left(\frac{1}{2}\right)^{n-1}\varepsilon(n - 1) - \left(\mathbf{-\frac{1}{2}}\right)^{n+1}\varepsilon(n) \quad \text{✗ YANLIŞ!}
    \]
    <p><strong>Neden kesinlikle yanlıştır? (3 Bağımsız İspat):</strong></p>
    <ol>
      <li><strong>Cebirsel kural:</strong> \(-\frac{1}{2}\cdot\left(+\frac{1}{2}\right)^n = -\left(+\frac{1}{2}\right)^{n+1}\) olur; dıştaki eksi işareti asla tabanın içine alınamaz!</li>
      <li><strong>Kutup çelişkisi:</strong> \(\left(-\frac{1}{2}\right)^{n+1}\varepsilon(n)\) dizisinin kutbu \(z_{\text{P}} = -\frac{1}{2}\)’dir! Oysa verilen \(S(z) = \dfrac{z^{-1} - \frac{1}{2}}{1 - \frac{1}{2}z^{-1}}\) fonksiyonunun tek kutbu <strong>\(z_{\text{P}} = +\frac{1}{2}\)</strong>’dir!</li>
      <li><strong>Sayısal değer testi (\(n = 0\) ve \(n = 2\)):</strong> Başlangıç değeri teoremi gereği \(s(0) = \lim_{z \to \infty} S(z) = \frac{0 - 1/2}{1 - 0} = \mathbf{-\frac{1}{2}}\) olmalıdır!
        <ul>
          <li><strong>Doğru formülümüz:</strong> \(s(0) = 0 - \left(+\frac{1}{2}\right)^1 = \mathbf{-\frac{1}{2}}\) ✓ ve \(s(2) = \frac{1}{2} - \frac{1}{8} = \mathbf{+\frac{3}{8}}\) ✓ (aynı sayfanın altındaki resmi <em>Alternativ</em> çözüm \(-2\delta(n) + \frac{3}{2}(\frac{1}{2})^n\varepsilon(n)\) ile %100 aynı!).</li>
          <li><strong>PDF’deki baskı hatası:</strong> \(s_{\text{PDF}}(0) = 0 - \left(-\frac{1}{2}\right)^1 = \mathbf{+\frac{1}{2}} \neq -\frac{1}{2}\) ✗ ve \(s_{\text{PDF}}(2) = \frac{1}{2} - \left(-\frac{1}{8}\right) = \mathbf{+\frac{5}{8}} \neq \frac{3}{8}\) ✗!</li>
        </ul>
      </li>
    </ol>
    <p><strong>Doğru sonuç:</strong> \(\boxed{s(n) = \left(\frac{1}{2}\right)^{n-1}\varepsilon(n - 1) - \left(\frac{1}{2}\right)^{n+1}\varepsilon(n) = -2\,\delta(n) + \frac{3}{2}\left(\frac{1}{2}\right)^n \varepsilon(n)}\).</p>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık ve Sayısal Kontrol (Plausibilitätsprüfung)</div>
    <p><strong>4.13(e) için \(z = 1\) testi:</strong> \(|z| = 1 > \frac{1}{2}\) KB içindedir! Kapalı kesirde \(z = 1\) koyalım: \(S(1) = \frac{1 - 1/2}{(1 - 1/2)^2} = \frac{1/2}{1/4} = 2\). Bulduğumuz dizi \(s(n) = \frac{3n - 1}{2}\left(\frac{1}{2}\right)^n\varepsilon(n)\) için ilk terimler: \(s(0) = -0.5,\; s(1) = +0.5,\; s(2) = +0.625,\; s(3) = +0.5,\; s(4) = +0.34375,\dots\) ve sonsuz toplamı \(\frac{3}{2}\sum_{n=0}^{\infty} n(1/2)^n - \frac{1}{2}\sum_{n=0}^{\infty}(1/2)^n = \frac{3}{2}\cdot 2 - \frac{1}{2}\cdot 2 = 3 - 1 = 2\) ✓! Birebir doğrulandı!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.14 (DİREKT & z-ALANI KONVOLÜSYON + ÇİZİM)                    -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-14">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.14 — Çift Yanlı Konvolüsyon g(n) = s(n) ∗ h(n): Doğrudan Zaman Toplamı, z-Alanı (Halka KB + PBZ) &amp; Grafik</div>
    <span class="page-ref">Kitap S. 13 (PDF s. 19) • Çözüm Kitap S. 47–48 (PDF s. 53–54)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni (Orijinal KGÜ 4.14):</strong> \(s(n) = \left(\dfrac{1}{3}\right)^{-n}\varepsilon(-n - 1)\) ve \(h(n) = \varepsilon(n - 1)\) ayrık dizilerini göz önüne alınız.<br />
    <strong>a)</strong> \(g(n) = s(n) * h(n)\) konvolüsyonunun (<span class="de-term" data-tr="Konvolüsyon: İki dizinin kaydırılarak çarpılıp toplanması">Faltung</span>) sonucunu doğrudan zaman alanında hesaplayınız.<br />
    <strong>b)</strong> Şimdi \(g(n) = s(n) * h(n)\) sonucunu <strong>z-Dönüşümü tablolarını</strong> kullanarak bulunuz. Bu sırada \(G(z)\)’nin yakınsama bölgesine (<strong>KB</strong>) özellikle dikkat ediniz.<br />
    <strong>c)</strong> Tüm karakteristik değerleri belirterek \(g(n)\) dizisini çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Sol Yanlı Bir Kuyruğu Adım Adım Biriktirmek (Yürüyen Toplam)!</div>
    <p>Önce \(s(n)\)’yi sadeleştirelim: \(\left(\frac{1}{3}\right)^{-n} = (3^{-1})^{-n} = 3^{+n}\)! Yani \(s(n) = 3^n\,\varepsilon(-n - 1)\) dizisi yalnızca <strong>negatif indekslerde</strong> (\(n = -1, -2, -3, \dots\)) sıfırdan farklıdır: \(s(-1) = \frac{1}{3},\; s(-2) = \frac{1}{9},\; s(-3) = \frac{1}{27},\dots\) — sol tarafa doğru hızla sönümlenen bir kuyruk! Diğer sinyal \(h(n) = \varepsilon(n - 1)\) ise 1 adım gecikmiş birim basamaktır. Bir sinyali \(\varepsilon(n)\) ile konvolüsyon yapmak onun <strong>yürüyen toplamını</strong> (<span class="de-term" data-tr="Yürüyen toplama / akümülatör: −∞’dan o anki n’ye kadar tüm örnekleri biriktirme işlemi">laufende Akkumulation</span>) almak demektir! \(n\) ilerledikçe kuyruğun daha fazlasını toplarız; \(n = -1\)’e gelince tüm kuyruk bitmiş olur ve toplam sonsuza kadar sabit \(\frac{1}{2}\) değerinde kalır! Sonra \(h(n) = \varepsilon(n - 1)\) yüzünden bu grafiği sadece 1 adım sağa kaydırırız!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter"></span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Yürüyen toplam g₁(n) = s(n) ∗ ε(n) ve 1 adım kaydırma fikri">
      <p>Önce \(h(n) = \varepsilon(n - 1) = \varepsilon(n) * \delta(n - 1)\) yazalım. Konvolüsyonun birleşme özelliği sayesinde önce kaydırılmamış basamakla konvolüsyonu \(g_1(n) := s(n) * \varepsilon(n)\) hesaplayıp en sonda 1 adım sağa kaydıracağız (\(g(n) = g_1(n - 1)\)):</p>
      \[
      g_1(n) = \sum_{m=-\infty}^{\infty} s(m)\,\varepsilon(n - m)
      \]
      <p>Burada \(\varepsilon(n - m) = 1 \iff n - m \ge 0 \iff m \le n\). Dolayısıyla toplam üstten \(m = n\)’de kesilir:</p>
      \[
      g_1(n) = \sum_{m=-\infty}^{n} s(m) = \sum_{m=-\infty}^{n} \left(\frac{1}{3}\right)^{-m}\varepsilon(-m - 1)
      \]
      <p>\(s(m)\) yalnızca \(m \le -1\) için sıfırdan farklı olduğundan toplamın üst sınırı \(\min(n, -1)\) olur! Bu yüzden iki bölgeyi ayırıyoruz:</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Gecikmeyi (\(\delta(n - 1)\)) son adıma erteleyerek konvolüsyonu saf bir yürüyen toplama (\(\sum_{m=-\infty}^{n} s(m)\)) indirgedik; indeks karışıklığı riskini sıfıra indirdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (a devam): n ≥ −1 ve n < −1 bölgeleri için geometrik seri hesabı + 1 adım kaydırma">
      <p><strong>Bölge 1 (\(n \ge -1\)):</strong> \(m \le -1\) koşulu zaten \(m \le n\)’den daha dar olduğundan toplamın tamamı \(m = -\infty\)’dan \(-1\)’e gider. \(k := -m\) (\(k = 1, 2, 3, \dots\)) yazalım:</p>
      \[
      \begin{aligned}
      g_1(n) &= \sum_{m=-\infty}^{-1} \left(\frac{1}{3}\right)^{-m} = \sum_{k=1}^{\infty} \left(\frac{1}{3}\right)^k \\
      &= \underbrace{\sum_{k=0}^{\infty}\left(\frac{1}{3}\right)^k}_{\frac{1}{1 - 1/3}} - \underbrace{\left(\frac{1}{3}\right)^0}_{1} = \frac{1}{\frac{2}{3}} - 1 = \frac{3}{2} - 1 = \frac{1}{2}
      \end{aligned}
      \]
      <p><strong>Bölge 2 (\(n < -1\), yani \(n \le -2\)):</strong> Üst sınır \(n\)’dir. Yine \(k := -m\) yazarsak \(m = n \implies k = -n\) (pozitif tam sayı \(\ge 2\)) ve \(m \to -\infty \implies k \to +\infty\):</p>
      \[
      \begin{aligned}
      g_1(n) &= \sum_{m=-\infty}^{n} \left(\frac{1}{3}\right)^{-m} = \sum_{k=-n}^{\infty} \left(\frac{1}{3}\right)^k \\
      &= \sum_{k=0}^{\infty} \left(\frac{1}{3}\right)^k - \sum_{k=0}^{-n-1}\left(\frac{1}{3}\right)^k \\
      &= \frac{1}{1 - \frac{1}{3}} - \frac{1 - \left(\frac{1}{3}\right)^{(-n - 1) + 1}}{1 - \frac{1}{3}} \\
      &= \frac{1 - 1 + \left(\frac{1}{3}\right)^{-n}}{\frac{2}{3}} = \frac{3^n}{\frac{2}{3}} = \frac{3 \cdot 3^n}{2} = \frac{3^{n+1}}{2}
      \end{aligned}
      \]
      <p>Dolayısıyla \(g_1(n) = \frac{1}{2}\,\varepsilon(n + 1) + \frac{3^{n+1}}{2}\,\varepsilon(-n - 2)\). Şimdi \(g(n) = g_1(n - 1)\) (her \(n\) yerine \(n - 1\) koy!) uygulayalım:</p>
      <ul>
        <li>\(\varepsilon((n - 1) + 1) = \varepsilon(n)\) (artık \(n \ge 0\) için \(\frac{1}{2}\)!)</li>
        <li>\(\frac{3^{(n-1)+1}}{2}\,\varepsilon(-(n - 1) - 2) = \frac{3^n}{2}\,\varepsilon(-n - 1)\) (artık \(n \le -1\) için \(\frac{3^n}{2}\)!)</li>
      </ul>
      \[
      \boxed{g(n) = \frac{1}{2}\,\varepsilon(n) + \frac{3^n}{2}\,\varepsilon(-n - 1)}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sonlu geometrik seri \(\sum_{k=0}^{N} q^k = \frac{1 - q^{N+1}}{1 - q}\) formülünü \(N = -n - 1\) için açıkça uygulayıp tüm üs ve paydaları adım adım sadeleştirdik; ardından 1 adım sağa kaydırarak kesin \(g(n)\)’i bulduk.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (b): z-Alanında S(z), H(z), G(z) = S(z)·H(z) ve Halka KB 1 < |z| < 3">
      <p>Şimdi aynı sonucu <strong>z-Dönüşümü tablolarıyla</strong> bulalım ve hızına hayran kalalım!</p>
      <ul>
        <li><strong>\(S(z)\):</strong> \(s(n) = \left(\frac{1}{3}\right)^{-n}\varepsilon(-n - 1) = 3^n\,\varepsilon(-n - 1)\). Sol yanlı tablo çifti \(-a^n\,\varepsilon(-n - 1) \leftrightarrow \frac{1}{1 - a z^{-1}}\) (\(|z| < |a|\)) gereği \(a = 3\) için başındaki eksi işaretini karşı tarafa geçiririz:
          \[ S(z) = \frac{-1}{1 - 3z^{-1}}, \qquad \text{KB}_S:\; |z| < 3 \]
        </li>
        <li><strong>\(H(z)\):</strong> \(h(n) = \varepsilon(n - 1) = \varepsilon(n) * \delta(n - 1)\). Sağ yanlı birim basamak \(\frac{1}{1 - z^{-1}}\) (\(|z| > 1\)) ve 1 adım gecikme \(z^{-1}\) çarpılır:
          \[ H(z) = \frac{z^{-1}}{1 - z^{-1}}, \qquad \text{KB}_H:\; |z| > 1 \]
        </li>
      </ul>
      <p><strong>Konvolüsyon teoremi (<span class="de-term" data-tr="Konvolüsyon teoremi">Faltungssatz</span>):</strong> \(G(z) = S(z)\cdot H(z)\) ve yakınsama bölgesi iki KB’nin kesişimidir:</p>
      \[
      G(z) = \frac{-z^{-1}}{(1 - 3z^{-1})(1 - z^{-1})}, \qquad \text{KB}_G = \{|z| < 3\} \cap \{|z| > 1\} = \boxed{1 < |z| < 3}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sol yanlı \(s(n)\)’nin diski (\(|z| < 3\)) ile sağ yanlı \(h(n)\)’nin dış bölgesi (\(|z| > 1\)) boş olmayan bir halkada (\(1 < |z| < 3\)) kesiştiği için konvolüsyon her \(n\)’de sonludur ve \(G(z)\) tam bu halkada tanımlıdır!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (b devam): G(z) için PBZ (A₀, A₁, A₂) ve Halka KB’ye Göre Ters Dönüşüm">
      <p>Kesri basit kesirlere ayıralım (\(w = z^{-1}\) cinsinden pay derece \(1 <\) payda derece \(2 \implies A_0 = \lim_{w\to\infty} G = 0\)):</p>
      \[
      G(z) = \frac{-w}{(1 - 3w)(1 - w)} \overset{!}{=} A_0 + \frac{A_1}{1 - 3w} + \frac{A_2}{1 - w}
      \]
      <p>Ortak payda ile çarpalım: \(-w = A_1(1 - w) + A_2(1 - 3w)\).</p>
      <ul>
        <li>\(w = \frac{1}{3}\) koyalım: \(-\frac{1}{3} = A_1\left(1 - \frac{1}{3}\right) + 0 \implies -\frac{1}{3} = \frac{2}{3}A_1 \implies \boxed{A_1 = -\frac{1}{2}}\).</li>
        <li>\(w = 1\) koyalım: \(-1 = 0 + A_2(1 - 3) \implies -1 = -2A_2 \implies \boxed{A_2 = +\frac{1}{2}}\).</li>
      </ul>
      <p>Böylece:</p>
      \[
      G(z) = \underbrace{-\frac{1}{2}\,\frac{1}{1 - 3z^{-1}}}_{\text{kutup } 3:\; |z| < 3 \text{ (sol yanlı!)}} + \underbrace{\frac{1}{2}\,\frac{1}{1 - z^{-1}}}_{\text{kutup } 1:\; |z| > 1 \text{ (sağ yanlı!)}}
      \]
      <p>Halka KB (\(1 < |z| < 3\)) içinde \(|z| < 3\) olduğundan ilk terim <strong>sol yanlı</strong> (ekstra eksi gelir: \(-\frac{1}{2}\cdot(-3^n\varepsilon(-n - 1)) = +\frac{3^n}{2}\varepsilon(-n - 1)\)), \(|z| > 1\) olduğundan ikinci terim <strong>sağ yanlı</strong> (\(+\frac{1}{2}\cdot 1^n\varepsilon(n) = +\frac{1}{2}\varepsilon(n)\)) olur:</p>
      \[
      \boxed{g(n) = \frac{3^n}{2}\,\varepsilon(-n - 1) + \frac{1}{2}\,\varepsilon(n)}
      \]
      <p>(a) şıkkıyla <strong>birebir aynı sonuç</strong> çıktı! ✓</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Halka KB (\(1 < |z| < 3\)) tam iki kutup arasına oturduğu için büyük kutup (\(3\)) sola, küçük kutup (\(1\)) sağa açılarak çift yanlı \(g(n)\)’i tek hamlede geri verdi!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 (c): Grafik için Tüm Karakteristik Değerler Tablosu">
      <p>Çizimde eksiksiz göstermemiz gereken örnek değerler:</p>
      <ul>
        <li>\(n = -4\): \(g(-4) = \frac{3^{-4}}{2} = \frac{1}{2 \cdot 3^4} = \frac{1}{162} \approx 0.0062\)</li>
        <li>\(n = -3\): \(g(-3) = \frac{3^{-3}}{2} = \frac{1}{2 \cdot 3^3} = \frac{1}{54} \approx 0.0185\)</li>
        <li>\(n = -2\): \(g(-2) = \frac{3^{-2}}{2} = \frac{1}{2 \cdot 3^2} = \frac{1}{18} \approx 0.0556\)</li>
        <li>\(n = -1\): \(g(-1) = \frac{3^{-1}}{2} = \frac{1}{2 \cdot 3} = \frac{1}{6} \approx 0.1667\)</li>
        <li>\(n = 0, 1, 2, 3, \dots\): \(g(n) = \mathbf{\dfrac{1}{2}} = 0.5\) (tüm \(n \ge 0\) için sabit!)</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Sınavda "tüm karakteristik değerleriyle çiziniz" dendiğinde \(n = -1, -2, -3\) değerlerinin \(\frac{1}{2\cdot 3}, \frac{1}{2\cdot 3^2}, \frac{1}{2\cdot 3^3}\) şeklinde tam kesir hâllerini ve \(n \ge 0\) platosunun \(\frac{1}{2}\) yüksekliğini mutlaka eksen üzerine yazmak gerekir.</div>
    </div>
  </div>

  <!-- SVG #2: 4.14(c) s(m) and g(n) stem plots -->
  <div class="diagram-box">
    <svg id="k4b-svg-414c" viewBox="0 0 840 265" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.14c s(m) giriş dizisi ve g(n) konvolüsyon çıkışı stem grafiği">
      <defs>
        <marker id="k4b-arr-m14" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
      </defs>

      <!-- Left Panel: s(m) = (1/3)^{-m} eps(-m-1) -->
      <rect x="8" y="8" width="346" height="248" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="181" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">Giriş: s(m) = 3ᵐ ε(−m − 1) (Sol Yanlı)</text>
      <!-- Axes: baseline y=206, m=0 at x=260, dx=44px, scale 1 unit = 320px (so 1/3 = 107px) -->
      <line x1="28" y1="206" x2="336" y2="206" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k4b-arr-m14)"/>
      <line x1="260" y1="226" x2="260" y2="46" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k4b-arr-m14)"/>
      <text x="332" y="223" text-anchor="end" font-size="11" font-weight="800" fill="var(--text-muted)">m</text>
      <text x="268" y="56" font-size="11" font-weight="800" fill="var(--accent-purple)">s(m)</text>
      <!-- Stems: m=-4 (x=84, h=4), m=-3 (x=128, h=12), m=-2 (x=172, h=36), m=-1 (x=216, h=107), m=0 (x=260, 0), m=1 (x=304, 0) -->
      <line x1="84" y1="206" x2="84" y2="201" stroke="var(--accent-purple)" stroke-width="2.4"/><circle cx="84" cy="201" r="4" fill="var(--accent-purple)"/>
      <line x1="128" y1="206" x2="128" y2="193" stroke="var(--accent-purple)" stroke-width="2.4"/><circle cx="128" cy="193" r="4" fill="var(--accent-purple)"/>
      <line x1="172" y1="206" x2="172" y2="169" stroke="var(--accent-purple)" stroke-width="2.4"/><circle cx="172" cy="169" r="4" fill="var(--accent-purple)"/>
      <line x1="216" y1="206" x2="216" y2="99" stroke="var(--accent-purple)" stroke-width="2.6"/><circle cx="216" cy="99" r="4.5" fill="var(--accent-purple)"/>
      <circle cx="260" cy="206" r="3.5" fill="var(--surface)" stroke="var(--text-muted)" stroke-width="1.8"/>
      <circle cx="304" cy="206" r="3.5" fill="var(--surface)" stroke="var(--text-muted)" stroke-width="1.8"/>
      <!-- Value labels -->
      <text x="84" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">1/3⁴</text>
      <text x="128" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-purple)">1/3³</text>
      <text x="172" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-purple)">1/3²</text>
      <text x="216" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-purple)">1/3</text>
      <!-- X ticks -->
      <text x="84" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">−4</text>
      <text x="128" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">−3</text>
      <text x="172" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">−2</text>
      <text x="216" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1</text>
      <text x="304" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="52" y="196" font-size="12" font-weight="800" fill="var(--text-muted)">⋯</text>
      <text x="181" y="244" text-anchor="middle" font-size="10" fill="var(--text-muted)">Tüm örneklerin toplamı = 1/3 + 1/9 + 1/27 + ⋯ = 1/2</text>

      <!-- Right Panel: g(n) = (1/2)eps(n) + (3^n / 2)eps(-n-1) -->
      <rect x="366" y="8" width="466" height="248" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="599" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">c) Konvolüsyon Çıkışı: g(n) = (1/2)ε(n) + (3ⁿ/2)ε(−n − 1)</text>
      <!-- Axes: baseline y=206, n=0 at x=596, dx=44px, scale 1/2 = 126px (y=80) -->
      <line x1="386" y1="206" x2="818" y2="206" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k4b-arr-m14)"/>
      <line x1="596" y1="226" x2="596" y2="46" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k4b-arr-m14)"/>
      <text x="814" y="223" text-anchor="end" font-size="11" font-weight="800" fill="var(--text-muted)">n</text>
      <text x="605" y="56" font-size="11" font-weight="800" fill="var(--rwth-blue)">g(n)</text>
      <!-- Reference dashed line at g = 1/2 (y=80) -->
      <line x1="406" y1="80" x2="796" y2="80" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="588" y="74" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">1/2</text>

      <!-- Negative stems: n=-4 (h=1.6->3), n=-3 (h=4.7->6), n=-2 (h=14), n=-1 (h=42) -->
      <line x1="420" y1="206" x2="420" y2="202" stroke="var(--accent-cyan)" stroke-width="2.4"/><circle cx="420" cy="202" r="3.8" fill="var(--accent-cyan)"/>
      <line x1="464" y1="206" x2="464" y2="199" stroke="var(--accent-cyan)" stroke-width="2.4"/><circle cx="464" cy="199" r="3.8" fill="var(--accent-cyan)"/>
      <line x1="508" y1="206" x2="508" y2="190" stroke="var(--accent-cyan)" stroke-width="2.4"/><circle cx="508" cy="190" r="4" fill="var(--accent-cyan)"/>
      <line x1="552" y1="206" x2="552" y2="164" stroke="var(--accent-cyan)" stroke-width="2.6"/><circle cx="552" cy="164" r="4.5" fill="var(--accent-cyan)"/>

      <!-- Non-negative plateau stems: n=0,1,2,3,4 all at y=80 (1/2) -->
      <line x1="596" y1="206" x2="596" y2="80" stroke="var(--rwth-blue)" stroke-width="2.6"/><circle cx="596" cy="80" r="4.5" fill="var(--rwth-blue)"/>
      <line x1="640" y1="206" x2="640" y2="80" stroke="var(--rwth-blue)" stroke-width="2.6"/><circle cx="640" cy="80" r="4.5" fill="var(--rwth-blue)"/>
      <line x1="684" y1="206" x2="684" y2="80" stroke="var(--rwth-blue)" stroke-width="2.6"/><circle cx="684" cy="80" r="4.5" fill="var(--rwth-blue)"/>
      <line x1="728" y1="206" x2="728" y2="80" stroke="var(--rwth-blue)" stroke-width="2.6"/><circle cx="728" cy="80" r="4.5" fill="var(--rwth-blue)"/>
      <line x1="772" y1="206" x2="772" y2="80" stroke="var(--rwth-blue)" stroke-width="2.6"/><circle cx="772" cy="80" r="4.5" fill="var(--rwth-blue)"/>

      <!-- Labels for negative values -->
      <text x="420" y="191" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-cyan)">1/(2·3⁴)</text>
      <text x="464" y="185" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-cyan)">1/(2·3³)</text>
      <text x="508" y="177" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">1/(2·3²)</text>
      <text x="552" y="152" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">1/6</text>
      <text x="794" y="84" font-size="13" font-weight="800" fill="var(--rwth-blue)">⋯</text>
      <text x="394" y="198" font-size="12" font-weight="800" fill="var(--text-muted)">⋯</text>

      <!-- X ticks -->
      <text x="420" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">−4</text>
      <text x="464" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">−3</text>
      <text x="508" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">−2</text>
      <text x="552" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1</text>
      <text x="596" y="222" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">0</text>
      <text x="640" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
      <text x="684" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">2</text>
      <text x="728" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">3</text>
      <text x="772" y="222" text-anchor="middle" font-size="10" fill="var(--text-muted)">4</text>
      <text x="599" y="244" text-anchor="middle" font-size="10" fill="var(--text-muted)">n ≤ −1: her adımda 3 kat artan kuyruk • n ≥ 0: sabit 1/2 platosu</text>
    </svg>
    <div class="diagram-caption">Şekil 4.14: Solda \(s(m) = 3^m\varepsilon(-m - 1)\) giriş dizisi, sağda ise 1 adım gecikmiş akümülatör çıkış dizisi \(g(n) = \frac{1}{2}\varepsilon(n) + \frac{3^n}{2}\varepsilon(-n - 1)\).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>\(g(0)\) değerini doğrudan konvolüsyon tanımından doğrulayalım: \(g(0) = \sum_{m=-\infty}^{\infty} s(m)\,h(0 - m) = \sum_{m=-\infty}^{\infty} s(m)\,\varepsilon(-m - 1) = \sum_{m=-\infty}^{-1} 3^m = \frac{1}{3} + \frac{1}{9} + \frac{1}{27} + \dots = \frac{1/3}{1 - 1/3} = \frac{1}{2}\) ✓! Peki \(g(-1)\)? \(h(-1 - m) = \varepsilon(-m - 2)\) yalnızca \(m \le -2\) için \(1\) olduğundan \(g(-1) = \frac{1}{9} + \frac{1}{27} + \dots = \frac{1/9}{2/3} = \frac{1}{6} = \frac{3^{-1}}{2}\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(G(z)\)’nin Halka KB’sini Belirtmeden PBZ’den Ters Dönüşüm Alma!</div>
    <p>4.14(b)’de \(G(z) = \frac{-z^{-1}}{(1 - 3z^{-1})(1 - z^{-1})}\) kesrini gören bir öğrenci refleksle "her ikisi de sağ yanlı olsun" derse \(|z| > 3\) bölgesini seçmiş olur ve <strong>bambaşka bir dizi</strong> bulur! Oysa \(S(z)\)’nin KB’si \(|z| < 3\), \(H(z)\)’nin KB’si \(|z| > 1\) olduğundan \(G(z)\)’nin KB’si zorunlu olarak <strong>\(1 < |z| < 3\) halkasıdır</strong>; dolayısıyla \(z_{\text{P1}} = 3\) mutlaka sol yanlı, \(z_{\text{P2}} = 1\) mutlaka sağ yanlı açılmalıdır!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.15 (PN DİYAGRAMINDAN S(z) SENTEZİ + SVG)                     -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-15">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.15 — Verilen Özellikler ve Kutup–Sıfır Bilgilerinden S(z) ve KB Sentezi</div>
    <span class="page-ref">Kitap S. 14 (PDF s. 20) • Çözüm Kitap S. 48 (PDF s. 54)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni (Orijinal KGÜ 4.15):</strong> Zaman-ayrık bir \(s(n)\) sinyali hakkında aşağıdaki 5 özellik bilinmektedir:<br />
    <strong>a)</strong> \(s(n)\) <strong>reel değerli</strong> (<span class="de-term" data-tr="Reel değerli: Sinyalin tüm örnekleri gerçel sayılardır, s(n) ∈ ℝ">reellwertig</span>) ve <strong>sağ yanlıdır</strong> (<span class="de-term" data-tr="Sağ yanlı: Belirli bir n₀ indeksinin solunda tüm örnekleri sıfır olan dizi">rechtsseitig</span>).<br />
    <strong>b)</strong> \(z\)-Dönüşümü \(S(z)\) toplam <strong>2 kutup noktasına</strong> (<span class="de-term" data-tr="Kutup noktası">Polstellen</span>) sahiptir.<br />
    <strong>c)</strong> \(z\)-Düzleminin orijininde (\(z = 0\)) <strong>2 sıfır noktası</strong> (<span class="de-term" data-tr="Sıfır noktası">Nullstellen</span>) bulunmaktadır.<br />
    <strong>d)</strong> Kutuplardan biri \(z_{\text{P1}} = \dfrac{1}{2}\,e^{j\frac{\pi}{3}}\) noktasındadır.<br />
    <strong>e)</strong> \(S(1) = \dfrac{8}{3}\).<br />
    \(S(z)\) fonksiyonunu ve buna ait yakınsama bölgesini (<strong>KB</strong>) belirleyiniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: 5 İpucunu Birleştiren Bir Dedektif Bulmacası!</div>
    <p>Rasyonel bir \(z\)-dönüşümü yalnızca <strong>kutupları</strong>, <strong>sıfırları</strong> ve tek bir <strong>ön ölçek katsayısı \(A\)</strong> tarafından tamamen belirlenir! Soruda bize neredeyse tüm parçalar verilmiş, sadece iki gizli kuralı fark etmemiz isteniyor: (1) Sinyal reel olduğu için reel eksenin üstündeki bir kutbun mutlaka ayna görüntüsü olan <strong>kompleks eşleniği</strong> aşağıda bulunmalıdır; (2) Sinyal sağ yanlı olduğu için yakınsama bölgesi en dıştaki kutbun <strong>dışında</strong> uzanmalıdır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter"></span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a, b, d): Reel değerli sinyal → İkinci kutup mutlaka kompleks eşlenik z_P2!">
      <p><strong>Özellik (a):</strong> \(s(n) \in \mathbb{R}\) (reel değerli) olduğundan \(S(z) = \sum s(n)z^{-n}\) ifadesinin polinom katsayıları tamamen gerçeldir. Gerçel katsayılı bir polinomun her kompleks kökü, mutlaka <strong>kompleks eşleniği</strong> (<span class="de-term" data-tr="Kompleks eşlenik: Sanal kısmın işaretini ters çevirmek (e^{+jφ} → e^{−jφ})">konjugiert komplex</span>) ile birlikte çift hâlinde bulunur!</p>
      <p><strong>Özellik (b) ve (d):</strong> Toplam 2 kutup var ve biri \(z_{\text{P1}} = \frac{1}{2}\,e^{j\frac{\pi}{3}}\) (reel eksen üzerinde değil, açısı \(+\frac{\pi}{3} = +60^\circ\)). Dolayısıyla 2. kutup kesinlikle bunun eşleniği olmak zorundadır:</p>
      \[
      z_{\text{P1}} = \frac{1}{2}\,e^{j\frac{\pi}{3}} = \frac{1}{4} + j\frac{\sqrt{3}}{4}, \qquad \boxed{z_{\text{P2}} = z_{\text{P1}}^* = \frac{1}{2}\,e^{-j\frac{\pi}{3}} = \frac{1}{4} - j\frac{\sqrt{3}}{4}}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Reel sinyal şartını kullanarak eldeki tek kutuptan ikinci kutbu sıfır belirsizlikle türettik; iki kutbun da orijine uzaklığı aynı \(|z_{\text{P1}}| = |z_{\text{P2}}| = \frac{1}{2}\) çıktı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (c): Orijindeki 2-katlı sıfır ile S(z) çarpım kalıbını kur ve paydayı aç">
      <p><strong>Özellik (c):</strong> Orijinde (\(z = 0\)) 2 sıfır noktası olması payda \((z - 0)^2 = z^2\) çarpanı bulunduğu anlamına gelir. Ön ölçek sabitine \(A\) diyelim:</p>
      \[
      S(z) = A \cdot \frac{z^2}{\left(z - z_{\text{P1}}\right)\left(z - z_{\text{P2}}\right)} = A \cdot \frac{z^2}{\left(z - \frac{1}{2}e^{j\frac{\pi}{3}}\right)\left(z - \frac{1}{2}e^{-j\frac{\pi}{3}}\right)}
      \]
      <p>Şimdi paydayı adım adım çarpıp reel katsayılı polinoma dönüştürelim (Euler: \(e^{j\frac{\pi}{3}} + e^{-j\frac{\pi}{3}} = 2\cos\left(\frac{\pi}{3}\right) = 2 \cdot \frac{1}{2} = 1\) ve \(e^{j\frac{\pi}{3}} \cdot e^{-j\frac{\pi}{3}} = e^0 = 1\)):</p>
      \[
      \begin{aligned}
      \left(z - \frac{1}{2}e^{j\frac{\pi}{3}}\right)\left(z - \frac{1}{2}e^{-j\frac{\pi}{3}}\right) &= z^2 - \frac{1}{2}\left(e^{j\frac{\pi}{3}} + e^{-j\frac{\pi}{3}}\right)z + \frac{1}{4}\,e^{j\frac{\pi}{3}}e^{-j\frac{\pi}{3}} \\
      &= z^2 - \frac{1}{2}(1)\,z + \frac{1}{4}(1) \\
      &= z^2 - \frac{1}{2}z + \frac{1}{4}
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kompleks eşlenik iki çarpanı açınca tüm sanal \(j\) terimleri yok oldu ve reel katsayılı \(z^2 - \frac{1}{2}z + \frac{1}{4}\) polinomu çıktı — bu hem reel sinyal özelliğini doğruladı hem de bir sonraki adımda \(S(1)\) hesabını çok kolaylaştırdı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (e): S(1) = 8/3 koşulundan ön kazanç A = 2 değerini çek">
      <p>Payda polinomunda \(z = 1\) yazalım:</p>
      \[
      1^2 - \frac{1}{2}\cdot 1 + \frac{1}{4} = \frac{4}{4} - \frac{2}{4} + \frac{1}{4} = \frac{3}{4}
      \]
      <p>Şimdi \(S(1) = \frac{8}{3}\) denklemini satır satır çözelim:</p>
      \[
      \begin{aligned}
      S(1) = \frac{A \cdot 1^2}{\frac{3}{4}} = \frac{4A}{3} &\overset{!}{=} \frac{8}{3} \\
      \text{Her iki tarafı } 3 \text{ ile çarp:} \qquad 4A &= 8 \\
      \text{Her iki tarafı } 4 \text{ ile böl:} \qquad \boxed{A = 2}
      \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek bilinmeyenli \(A\) ölçek çarpanını verilen \(S(1) = \frac{8}{3}\) sınır koşulundan tam sayı olarak \(A = 2\) bulduk.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (a + sonuç): Kesin S(z) ifadesi ve Sağ Yanlı Yakınsama Bölgesi (KB)">
      <p><strong>Özellik (a):</strong> \(s(n)\) <strong>sağ yanlı</strong> (<span class="de-term" data-tr="Sağ yanlı">rechtsseitig</span>) olduğu için yakınsama bölgesi en dıştaki kutbun çemberinin <strong>dışındadır</strong>. Her iki kutbun da yarıçapı \(|z_{\text{P1}}| = |z_{\text{P2}}| = \frac{1}{2}\) olduğundan:</p>
      \[
      \boxed{S(z) = \frac{2z^2}{\left(z - \frac{1}{2}e^{j\frac{\pi}{3}}\right)\left(z - \frac{1}{2}e^{-j\frac{\pi}{3}}\right)} = \frac{2z^2}{z^2 - \frac{1}{2}z + \frac{1}{4}} = \frac{2}{1 - \frac{1}{2}z^{-1} + \frac{1}{4}z^{-2}}, \qquad \text{KB: } |z| > \frac{1}{2}}
      \]
      <p><em>Ek gözlem:</em> \(S(z)\)’nin pay ve payda dereceleri eşit (\(2 = 2\)) olduğu için \(z \to \infty\) iken \(S(\infty) = 2\) sonludur; yani dizi yalnızca sağ yanlı değil aynı zamanda <strong>kausaldır</strong> (\(s(0) = 2\), \(n < 0\) için \(s(n) = 0\)) ve \(|z| = 1 \in \text{KB}\) olduğundan <strong>BIBO kararlıdır</strong>!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Hem kutup–sıfır çarpım formunu (resmi PDF çözümü), hem reel polinom formunu hem de \(z^{-1}\) formunu verip KB’nin \(|z| > \frac{1}{2}\) olduğunu gerekçelendirdik.</div>
    </div>
  </div>

  <!-- SVG #3: 4.15 z-plane PN diagram -->
  <div class="diagram-box">
    <svg id="k4b-svg-415" viewBox="0 0 760 295" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.15 z-düzlemi kutup-sıfır diyagramı ve KB |z| > 1/2">
      <defs>
        <marker id="k4b-arr-m15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <pattern id="k4b-hatch-15" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="var(--accent-green)" stroke-width="1.5" opacity="0.35"/>
        </pattern>
      </defs>

      <!-- Left: z-plane PN diagram (center at 220, 152; unit radius = 92px => r=1/2 is 46px) -->
      <rect x="8" y="8" width="430" height="279" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="223" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 4.15 — Kompleks z-Düzlemi PN Diyagramı &amp; KB: |z| &gt; 1/2</text>

      <!-- Shaded ROC outside |z| = 1/2 (r = 46px) -->
      <path d="M 28 42 H 418 V 264 H 28 Z M 266 152 A 46 46 0 1 0 174 152 A 46 46 0 1 0 266 152 Z" fill="var(--accent-green)" opacity="0.11" fill-rule="evenodd"/>
      <path d="M 28 42 H 418 V 264 H 28 Z M 266 152 A 46 46 0 1 0 174 152 A 46 46 0 1 0 266 152 Z" fill="url(#k4b-hatch-15)" fill-rule="evenodd"/>

      <!-- Unit circle |z| = 1 (r = 92px) -->
      <circle cx="220" cy="152" r="92" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4"/>
      <!-- Pole circle |z| = 1/2 (r = 46px) -->
      <circle cx="220" cy="152" r="46" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.8" stroke-dasharray="5,3"/>

      <!-- Axes -->
      <line x1="42" y1="152" x2="404" y2="152" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k4b-arr-m15)"/>
      <line x1="220" y1="262" x2="220" y2="46" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k4b-arr-m15)"/>
      <text x="410" y="156" font-size="11" font-weight="800" fill="var(--text-muted)">Re{z}</text>
      <text x="228" y="55" font-size="11" font-weight="800" fill="var(--text-muted)">Im{z}</text>

      <!-- Radius lines to poles at +-60 deg: cos(60)=0.5 => dx=+23, sin(60)=0.866 => dy=+-39.8 -->
      <line x1="220" y1="152" x2="243" y2="112" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="220" y1="152" x2="243" y2="192" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="3,2"/>
      <!-- Vertical mirror line between conjugate poles -->
      <line x1="243" y1="112" x2="243" y2="192" stroke="var(--accent-amber)" stroke-width="1.2" stroke-dasharray="2,3"/>

      <!-- Angle arcs +60 and -60 -->
      <path d="M 239 152 A 19 19 0 0 0 229.5 135.5" fill="none" stroke="var(--accent-purple)" stroke-width="1.8"/>
      <path d="M 239 152 A 19 19 0 0 1 229.5 168.5" fill="none" stroke="var(--accent-purple)" stroke-width="1.8"/>
      <text x="249" y="142" font-size="9.5" font-weight="800" fill="var(--accent-purple)">+π/3</text>
      <text x="249" y="168" font-size="9.5" font-weight="800" fill="var(--accent-purple)">−π/3</text>

      <!-- 2-fold zero at origin -->
      <circle cx="220" cy="152" r="5.5" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2.5"/>
      <text x="208" y="144" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-green)">(2)</text>

      <!-- Pole 1: (243, 112) -->
      <line x1="238" y1="107" x2="248" y2="117" stroke="var(--accent-red)" stroke-width="2.6"/>
      <line x1="248" y1="107" x2="238" y2="117" stroke="var(--accent-red)" stroke-width="2.6"/>
      <text x="255" y="106" font-size="10.5" font-weight="800" fill="var(--accent-red)">z_P1 = (1/2)e^(+jπ/3)</text>

      <!-- Pole 2: (243, 192) -->
      <line x1="238" y1="187" x2="248" y2="197" stroke="var(--accent-red)" stroke-width="2.6"/>
      <line x1="248" y1="187" x2="238" y2="197" stroke="var(--accent-red)" stroke-width="2.6"/>
      <text x="255" y="204" font-size="10.5" font-weight="800" fill="var(--accent-red)">z_P2 = (1/2)e^(−jπ/3)</text>

      <!-- Test point z = 1 on unit circle (312, 152) -->
      <circle cx="312" cy="152" r="4.5" fill="var(--rwth-blue)"/>
      <text x="320" y="143" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">z = 1</text>
      <text x="320" y="166" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">S(1) = 8/3</text>

      <text x="92" y="74" font-size="11" font-weight="800" fill="var(--accent-green)">KB: |z| &gt; 1/2</text>
      <text x="92" y="89" font-size="10" font-weight="700" fill="var(--rwth-blue)">|z|=1 ∈ KB ✓</text>

      <!-- Right: 5 Clues -> Formula Summary Card -->
      <rect x="450" y="8" width="302" height="279" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="601" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">5 Özellik → Kesin S(z) Eşlemesi</text>
      <rect x="466" y="46" width="270" height="36" rx="8" fill="var(--surface)" stroke="var(--border)"/>
      <text x="478" y="68" font-size="11" font-weight="700" fill="var(--text)">a) Reel &amp; Sağ yanlı → Eşlenik + |z| &gt; r_max</text>
      <rect x="466" y="90" width="270" height="36" rx="8" fill="var(--surface)" stroke="var(--border)"/>
      <text x="478" y="112" font-size="11" font-weight="700" fill="var(--text)">b,d) 2 kutup → z_P1,2 = (1/2)e^(±jπ/3)</text>
      <rect x="466" y="134" width="270" height="36" rx="8" fill="var(--surface)" stroke="var(--border)"/>
      <text x="478" y="156" font-size="11" font-weight="700" fill="var(--text)">c) Orijinde 2 sıfır → Payda A·z²</text>
      <rect x="466" y="178" width="270" height="36" rx="8" fill="var(--surface)" stroke="var(--border)"/>
      <text x="478" y="200" font-size="11" font-weight="700" fill="var(--text)">e) S(1) = A / (3/4) = 8/3 ⇒ A = 2</text>
      <rect x="466" y="224" width="270" height="48" rx="8" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.6"/>
      <text x="601" y="244" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">S(z) = 2z² / (z² − ½z + ¼)</text>
      <text x="601" y="262" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">KB: |z| &gt; 1/2 (Kausal &amp; Stabil)</text>
    </svg>
    <div class="diagram-caption">Şekil 4.15: Orijinde 2-katlı sıfır \(\circ\;(2)\), reel eksene göre eşlenik iki kutup \(z_{\text{P1,2}} = \frac{1}{2}e^{\pm j\pi/3}\), sağ yanlı yakınsama bölgesi \(|z| > \frac{1}{2}\) ve \(z = 1\) test noktası.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Bulduğumuz \(S(z) = \dfrac{2z^2}{z^2 - \frac{1}{2}z + \frac{1}{4}}\) fonksiyonunu 5 koşulun tamamında test edelim:<br />
    (a) Tüm katsayılar reel (\(2, 1, -1/2, 1/4\)) ve KB \(|z| > \frac{1}{2}\) sağ yanlı ✓; (b) Payda 2. derece \(\implies\) 2 kutup ✓; (c) Pay \(2z^2 \implies\) orijinde 2-katlı sıfır ✓; (d) \(z = \frac{1}{2}e^{j\pi/3} \implies z^2 = \frac{1}{4}e^{j2\pi/3} = -\frac{1}{8} + j\frac{\sqrt{3}}{8}\), \(-\frac{1}{2}z = -\frac{1}{8} - j\frac{\sqrt{3}}{8}\), toplam \(-\frac{1}{4} + \frac{1}{4} = 0\) ✓; (e) \(S(1) = \frac{2}{1 - 1/2 + 1/4} = \frac{2}{3/4} = \frac{8}{3}\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(S(z)\)’nin Önündeki \(A\) Kazancını \(1\) Varsayma!</div>
    <p>Kutup ve sıfırlar bir rasyonel fonksiyonu yalnızca <strong>sabit bir çarpan \(A\) farkına kadar</strong> belirler! (e) şıkkındaki \(S(1) = \frac{8}{3}\) verilmesinin tek nedeni bu \(A\) sabitini sabitlemektir. Ayrıca kompleks kutbu \(z_{\text{P1}}\) verip ikinci kutbu gizlemek RWTH sınavlarının klasik testidir: "<em>reellwertig</em>" kelimesini gördüğün anda otomatik olarak \(z_{\text{P2}} = z_{\text{P1}}^*\) ekle!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- KT-16 ÖZGÜN PRATİK KARTI (ÇİFT KUTUP TERS z + PN SENTEZİ)              -->
<!-- ====================================================================== -->
<div class="practice-card" id="kt16-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-16 (Aufgabe 4.13–4.15 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">Çift Kutup Ters z (2 KB) • Reel PN’den X(z) Sentezi</span>
  </div>
  <p>Aufgabe 4.13 ve 4.15’in tüm becerilerini tek bir sınav provasında dene:<br />
  <strong>a)</strong> Çift kutuplu \(S(z) = \dfrac{1 + 2z^{-1}}{\left(1 - \frac{1}{3}z^{-1}\right)^2}\) fonksiyonunun zaman alanındaki \(s(n)\) dizisini iki farklı yakınsama bölgesi için ayrı ayrı bulunuz:<br />
  &emsp; (i) Sağ yanlı KB: \(|z| > \dfrac{1}{3}\) &emsp;&emsp; (ii) Sol yanlı KB: \(|z| < \dfrac{1}{3}\).<br />
  <strong>b)</strong> Reel değerli ve sağ yanlı bir \(x(n)\) dizisinin \(z\)-dönüşümü \(X(z)\) toplam 2 kutba ve orijinde 2-katlı sıfıra sahiptir. Kutuplardan biri \(z_{\text{P1}} = j\dfrac{1}{3} = \dfrac{1}{3}e^{j\frac{\pi}{2}}\) noktasında olup \(X(1) = \dfrac{9}{5}\)’tir. \(X(z)\) ifadesini ve KB’sini bulunuz.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) Paydaki \(1 + 2z^{-1}\) terimlerini standart çift kutup kalıbı \(\frac{\frac{1}{3}z^{-1}}{(1 - \frac{1}{3}z^{-1})^2}\) cinsinden yaz: \(1 = 3z\cdot(\frac{1}{3}z^{-1})\) ve \(2z^{-1} = 6\cdot(\frac{1}{3}z^{-1})\)! (b) Reel dizi olduğu için \(z_{\text{P1}} = +j\frac{1}{3}\) kutbunun eşleniği \(z_{\text{P2}} = -j\frac{1}{3}\) olmak zorundadır.</div>
  <div class="hint-panel" data-hint-panel="2">(a) \(\frac{a z^{-1}}{(1 - a z^{-1})^2} \leftrightarrow n a^n\varepsilon(n)\) (\(|z| > |a|\)) ve \(-n a^n\varepsilon(-n - 1)\) (\(|z| < |a|\)); \(\cdot z\) çarpanı zaman ekseninde \(*\delta(n + 1)\) (1 adım sola kaydırma) demektir. (b) \((z - j\frac{1}{3})(z + j\frac{1}{3}) = z^2 + \frac{1}{9}\).</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a)(i) \(s(n) = (7n + 1)\left(\frac{1}{3}\right)^n \varepsilon(n)\) (kontrol: \(s(0) = 1,\; s(1) = \frac{8}{3}\)); (a)(ii) \(s(n) = -(7n + 1)\left(\frac{1}{3}\right)^n \varepsilon(-n - 1)\) (kontrol: \(s(-1) = 18\)); (b) \(A = 2\), \(X(z) = \frac{2z^2}{z^2 + 1/9}\), KB: \(|z| > \frac{1}{3}\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-16)</summary>
    <div class="sol-body">
      <p><strong>a) Çift Kutuplu Ters z-Dönüşümü (\(a = \frac{1}{3}\)):</strong> Önce \(S(z)\)’yi standart \(\dfrac{\frac{1}{3}z^{-1}}{\left(1 - \frac{1}{3}z^{-1}\right)^2}\) kalıbına dönüştürelim:</p>
      \[
      S(z) = \frac{1}{\left(1 - \frac{1}{3}z^{-1}\right)^2} + \frac{2z^{-1}}{\left(1 - \frac{1}{3}z^{-1}\right)^2} = 3z\cdot\frac{\frac{1}{3}z^{-1}}{\left(1 - \frac{1}{3}z^{-1}\right)^2} + 6\cdot\frac{\frac{1}{3}z^{-1}}{\left(1 - \frac{1}{3}z^{-1}\right)^2}
      \]
      <p><strong>(i) Sağ yanlı KB (\(|z| > \frac{1}{3}\)):</strong> \(\frac{\frac{1}{3}z^{-1}}{(1 - \frac{1}{3}z^{-1})^2} \leftrightarrow n\left(\frac{1}{3}\right)^n \varepsilon(n)\) ve \(\cdot z \leftrightarrow *\delta(n + 1)\) uygula:</p>
      \[
      \begin{aligned}
      s(n) &= 3(n + 1)\left(\frac{1}{3}\right)^{n+1}\varepsilon(n + 1) + 6n\left(\frac{1}{3}\right)^n \varepsilon(n) \\
      &= (n + 1)\left(\frac{1}{3}\right)^n \varepsilon(n + 1) + 6n\left(\frac{1}{3}\right)^n \varepsilon(n)
      \end{aligned}
      \]
      <p>\(n = -1\) için \((n + 1) = 0\) olduğundan \(\varepsilon(n + 1)\) terimi \(n \ge 0\) ile özdeştir; toplayalım:</p>
      \[
      \boxed{s(n) = (7n + 1)\left(\frac{1}{3}\right)^n \varepsilon(n)}
      \]
      <p><em>Kontrol (\(z = 1\)):</em> \(S(1) = \frac{1 + 2}{(2/3)^2} = \frac{3}{4/9} = \frac{27}{4}\). Seri: \(7\sum_{n=0}^{\infty} n(1/3)^n + \sum_{n=0}^{\infty}(1/3)^n = 7\cdot\frac{1/3}{(2/3)^2} + \frac{1}{2/3} = \frac{21}{4} + \frac{6}{4} = \frac{27}{4}\) ✓!</p>

      <p><strong>(ii) Sol yanlı KB (\(|z| < \frac{1}{3}\)):</strong> \(\frac{\frac{1}{3}z^{-1}}{(1 - \frac{1}{3}z^{-1})^2} \leftrightarrow -n\left(\frac{1}{3}\right)^n \varepsilon(-n - 1)\) uygula:</p>
      \[
      \begin{aligned}
      s(n) &= -3(n + 1)\left(\frac{1}{3}\right)^{n+1}\varepsilon(-n - 2) - 6n\left(\frac{1}{3}\right)^n \varepsilon(-n - 1) \\
      &= -(n + 1)\left(\frac{1}{3}\right)^n \varepsilon(-n - 2) - 6n\left(\frac{1}{3}\right)^n \varepsilon(-n - 1)
      \end{aligned}
      \]
      <p>Yine \(n = -1\)’de \((n + 1) = 0\) olduğundan iki terim \(n \le -1\) üzerinde birleşir:</p>
      \[
      \boxed{s(n) = -(7n + 1)\left(\frac{1}{3}\right)^n \varepsilon(-n - 1)}
      \]

      <p><strong>b) Reel PN’den \(X(z)\) Sentezi:</strong> Reel dizi olduğu için \(z_{\text{P1}} = +j\frac{1}{3} \implies z_{\text{P2}} = -j\frac{1}{3}\). Orijinde 2-katlı sıfır \(\implies\) pay \(A z^2\):</p>
      \[
      X(z) = \frac{A z^2}{\left(z - j\frac{1}{3}\right)\left(z + j\frac{1}{3}\right)} = \frac{A z^2}{z^2 - \left(j\frac{1}{3}\right)^2} = \frac{A z^2}{z^2 + \frac{1}{9}}
      \]
      <p>\(X(1) = \frac{9}{5}\) koşulu: \(\frac{A \cdot 1}{1 + 1/9} = \frac{A}{10/9} = \frac{9A}{10} = \frac{9}{5} \implies A = \frac{9}{5}\cdot\frac{10}{9} = \mathbf{2}\). Sağ yanlı KB: \(|z| > \left|\pm j\frac{1}{3}\right| = \frac{1}{3}\):</p>
      \[
      \boxed{X(z) = \frac{2z^2}{z^2 + \frac{1}{9}} = \frac{2}{1 + \frac{1}{9}z^{-2}}, \qquad \text{KB: } |z| > \frac{1}{3}}
      \]
    </div>
  </details>
</div>

<!-- ======================================================================
     KT-17 REZEPT: IIR KASKAD AYRIŞTIRMA, ÇİFT DİZİ AYNA KÖKLERİ,
     KAUSALİTE DERECE TESTİ & AYRIK ALLPASS İSPATI
     Aufgabe 4.16, 4.17, 4.18, 4.19 + Özgün Pratik Kartı KT-17
     ====================================================================== -->
<div class="rezept-box" id="kt-17">
  <div class="rezept-title">🧪 SORU TİPİ KT-17 (Aufgabe 4.16, 4.17, 4.18, 4.19) — Çözüm Tarifi (Rezept): IIR Kaskad Gerçekleme, Çift Dizi Ayna Kökleri, Kausalite Derece Testi &amp; Ayrık Allpass</div>
  <p><strong>Sınavda nasıl tanırsın?</strong> Yüksek dereceli bir <strong>IIR</strong> (<em>Infinite Impulse Response</em> — Sonsuz Dürtü Yanıtlı Filtre) transfer fonksiyonundan fark denklemi ve kaskad blok diyagramı çıkarılması (<strong>4.16</strong>), çift simetrik bir dizinin (\(s(-n) = s(n)\)) kutup/sıfır simetrisinin kanıtlanması (<strong>4.17</strong>), dört rasyonel sistemin <strong>kausal LSI</strong> (<em>Linear Shift-Invariant</em> — Doğrusal ve Kaydırmayla Değişmeyen Sistem) olarak gerçeklenebilirlik testi (<strong>4.18</strong>) veya kutup–sıfır diyagramından <strong>Allpass</strong> (<span class="de-term" data-tr="Tüm geçiren filtre: Tüm frekanslarda genliği |H(f)| sabit olup yalnızca fazı değiştiren sistem">Allpass-System</span>) ispatı (<strong>4.19</strong>) isteniyorsa şu 4 anahtar ilkeyi uygula:</p>
  <ol>
    <li><strong>IIR Fark Denklemi &amp; Kaskad Kuralı (4.16):</strong> RWTH IENT standart notasyonu
      \[ H(z) = \frac{G(z)}{S(z)} = \frac{\sum_{q=0}^{Q} a_q z^{-q}}{1 - \sum_{p=1}^{P} b_p z^{-p}} \;\Longleftrightarrow\; g(n) - \sum_{p=1}^{P} b_p\,g(n - p) = \sum_{q=0}^{Q} a_q\,s(n - q) \]
      Çarpım hâlindeki \(H(z) = H_1(z)\cdot H_2(z)\) zaman alanında <strong>arka arkaya bağlama</strong> (<span class="de-term" data-tr="Arka arkaya / seri / kaskad bağlama: İlk bloğun çıkışı ikinci bloğun girişine bağlanır">Hintereinanderschaltung</span>) demektir! Reel katsayılı \(P = 1\) IIR bloklara bölünebilmesi için paydadaki tüm kutupların <strong>gerçel (reel)</strong> olması şarttır (diskriminant \(\Delta \ge 0\)). Kompleks eşlenik kutuplar yalnızca \(P = 2\) reel bloklar hâlinde gerçeklenebilir!</li>
    <li><strong>Çift Dizi Ayna Kök Kuralı (4.17):</strong> \(s(-n) = s(n) \implies S(z) = S(z^{-1})\). Dolayısıyla her kutup \(z_{\text{P}}\) ile birlikte tersi \(1/z_{\text{P}}\) de kutup, her sıfır \(z_{\text{N}}\) ile birlikte tersi \(1/z_{\text{N}}\) de sıfır olur (\(0\) ile \(\infty\) birbirinin tersidir!).</li>
    <li><strong>Kausalite Derece Testi (4.18):</strong> Bir LSI sistemin kausal (\(h(n) = 0\) her \(n < 0\) için) olması demek, \(H(z) = \sum_{n=0}^{\infty} h(n)\,z^{-n}\) açılımında <strong>hiçbir pozitif \(z^{+k}\) (\(k > 0\)) kuvveti kalmaması</strong> demektir! Pozitif \(z\) polinomları cinsinden \(H(z) = \frac{N(z)}{D(z)}\) yazıldığında bu koşul tek satırda kontrol edilir:
      \[ \text{Kausal Gerçeklenebilir} \;\Longleftrightarrow\; \deg_z(N) \le \deg_z(D) \]
      Eğer payın \(z\) derecesi paydadan büyükse (\(\deg_z(N) > \deg_z(D)\)), polinom bölmesinde \(z^{+1}, z^{+2}, \dots\) çıkar \(\implies\) gelecekten örnek gerekir \(\implies\) <strong>kausal DEĞİL!</strong></li>
    <li><strong>Ayrık Allpass Ayna Kuralı (4.19):</strong> Sürekli Laplace’taki \(-p_{\text{P}}^*\) (imajiner eksene göre ayna) kuralının ayrık \(z\)-düzlemindeki karşılığı <strong>birim çembere göre ters ayna</strong> \(z_{\text{N}} = \dfrac{1}{z_{\text{P}}^*}\) kuralıdır! Reel kutup \(z_{\text{P}} = a\) ve sıfır \(z_{\text{N}} = 1/a\) için \(H(z) = A\,\frac{z^{-1} - a}{1 - a z^{-1}}\) olur ve birim çember \(z = e^{j2\pi f}\) üzerinde \(|H(f)|^2 = H(f)H^*(f) = |A|^2 = \text{sabit}\) çıkar!</li>
  </ol>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📋 Soru Tipi KT-17 Sembol ve Kısaltma Tablosu (Aufgabe 4.16, 4.17, 4.18, 4.19)</div>
      <div style="font-size:13px;color:var(--text-muted)">IIR/FIR filtre yapıları, fark denklemleri, kausalite testi ve Allpass sistemlerinde geçen tüm semboller</div>
    </div>
    <span class="page-ref">Sıfır Ön Bilgi • KT-17</span>
  </div>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol / Kısaltma</th><th>Orijinal Adı (DE / EN)</th><th>Türkçe Anlamı</th><th>Birim (SI)</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>IIR</strong></td><td><em>Infinite Impulse Response</em></td><td>Geri beslemeli (özyinelemeli), sonsuz uzunluklu dürtü yanıtlı ayrık filtre</td><td>filtre tipi</td></tr>
        <tr><td><strong>FIR</strong></td><td><em>Finite Impulse Response</em></td><td>Geri beslemesiz, sonlu uzunluklu dürtü yanıtlı ayrık filtre (\(b_p = 0\))</td><td>filtre tipi</td></tr>
        <tr><td><strong>LSI</strong></td><td><em>Linear Shift-Invariant</em></td><td>Doğrusal ve zaman kaydırmasıyla değişmeyen ayrık zaman sistemi</td><td>sistem sınıfı</td></tr>
        <tr><td>\(a_q,\; b_p\)</td><td><em>Filterkoeffizienten</em></td><td>İleri besleme (FIR, \(q = 0\dots Q\)) ve geri besleme (IIR, \(p = 1\dots P\)) katsayıları</td><td>boyutsuz (1)</td></tr>
        <tr><td>\(P,\; Q\)</td><td><em>Nenner- / Zählerordnung</em></td><td>Payda (geri besleme) derecesi \(P\) ve pay (ileri besleme) derecesi \(Q\)</td><td>tam sayı (\(\mathbb{N}_0\))</td></tr>
        <tr><td>\(z^{-1}\) bloğu</td><td><em>Verzögerungsglied (1 Takt)</em></td><td>Girişini 1 ayrık zaman adımı geciktiren bellek hücresi</td><td>operatör</td></tr>
        <tr><td>\(H_a(f),\; H^*(f)\)</td><td><em>Frequenzgang / Konjugiert</em></td><td>Birim çemberde \(H(z = e^{j2\pi f})\) frekans yanıtı ve kompleks eşleniği</td><td>boyutsuz (1)</td></tr>
        <tr><td><strong>Allpass (AP)</strong></td><td><em>Allpass-System</em></td><td>Tüm frekanslarda genliği sabit (\(|H_a(f)| = \text{sabit}\)) faz şekillendirici filtre</td><td>filtre tipi</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ====================================================================== -->
<!-- AUFGABE 4.16 (2 ADET 4. DERECE IIR KASKAD AYRIŞTIRMA + SVG)            -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-16">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.16 — İki Adet 4. Derece IIR Sistemin Fark Denklemleri, P = 2 Kaskadları &amp; Reel P = 1 Ayrıştırılabilirlik Testi</div>
    <span class="page-ref">Kitap S. 14 (PDF s. 20) • Çözüm Kitap S. 48–50 (PDF s. 54–56)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni (Orijinal KGÜ 4.16):</strong> Zaman-ayrık iki sistemin <strong>z-Transfer fonksiyonları</strong> (<span class="de-term" data-tr="z-Transfer fonksiyonu: Çıkışın z-dönüşümünün girişin z-dönüşümüne oranı H(z) = G(z)/S(z)">z-Übertragungsfunktionen</span>) verilmektedir:</p>
    \[
    H_1(z) = \frac{1}{\left(1 - z^{-1} + \frac{1}{4}z^{-2}\right)\left(1 - \frac{2}{3}z^{-1} + \frac{1}{9}z^{-2}\right)} \quad ; \qquad
    H_2(z) = \frac{1}{\left(1 - z^{-1} + \frac{1}{2}z^{-2}\right)\left(1 - \frac{1}{2}z^{-1} + z^{-2}\right)}
    \]
    <p><strong>a)</strong> Her iki sistemin <span class="de-term" data-tr="Fark denklemi: Çıkış g(n) ile giriş s(n) ve gecikmeli örnekler arasındaki zaman alanı denklemi">Differenzengleichungen</span> (fark denklemleri) ifadelerini yazınız.<br />
    <strong>b)</strong> Her biri \(P = 2\) dereceli iki <strong>IIR</strong> filtrenin arka arkaya bağlanması (<span class="de-term" data-tr="Arka arkaya / kaskad bağlama">Hintereinanderschaltung</span>) ile gerçeklenmesi için blok diyagramını çiziniz ve \(b_p\) filtre katsayılarını belirtiniz.<br />
    <strong>c)</strong> Bu sistemler, her biri \(P = 1\) dereceli ve <strong>reel değerli filtre katsayılarına</strong> sahip dört IIR filtrenin kaskadı olarak da gerçeklenebilir mi? Eğer evet ise \(P = 1\) blokların \(b_p\) katsayılarını verip ilgili blok şemasını çiziniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Büyük Bir 4. Derece Makineyi Küçük Modüler Dişlilere Parçalamak!</div>
    <p>Gerçek sayısal işlemcilerde (DSP) 4. derece tek bir devasa geri besleme döngüsü kurmak yuvarlama hatalarına çok duyarlıdır. Bunun yerine mühendisler \(H(z) = H_A(z)\cdot H_B(z)\) çarpımını <strong>iki küçük 2. derece (\(P = 2\)) bloğu seri bağlayarak</strong> (biquad kaskadı!) veya mümkünse dört tane minik 1. derece (\(P = 1\)) bloğu seri bağlayarak kurar. Ancak \(P = 1\) bloğu \(1 / (1 - b_1 z^{-1})\) yalnızca <strong>reel katsayı \(b_1 \in \mathbb{R}\)</strong> ile çalışacaksa, ilgili kutbun mutlaka gerçel eksende oturması gerekir! Bir kutup kompleks ise tek başına gerçek bir donanım çarpıcısıyla (\(b_1 \in \mathbb{C}\)!) kurulamaz; kompleks eşleniğiyle el ele verip reel bir \(P = 2\) bloğunda yaşamak zorundadır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter"></span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (Genel Temel): RWTH IENT IIR Transfer Fonksiyonu ve b_p İşaret Konvansiyonu">
      <p>RWTH IENT ders notlarında genel IIR/FIR transfer fonksiyonu ve fark denklemi şu standart işaretle tanımlanır (paydadaki <strong>eksi</strong> işaretine çok dikkat et!):</p>
      \[
      H(z) = \frac{G(z)}{S(z)} = \frac{A(z)}{1 - B(z)} = \frac{\sum_{q=0}^{Q} a_q\,z^{-q}}{1 - \sum_{p=1}^{P} b_p\,z^{-p}}
      \]
      <p>İçler dışlar çarpımı yapalım: \(G(z)\left[1 - \sum_{p=1}^{P} b_p z^{-p}\right] = S(z)\sum_{q=0}^{Q} a_q z^{-q}\). Kaydırma teoremi (\(z^{-k}G(z) \leftrightarrow g(n - k)\) ve \(z^{-q}S(z) \leftrightarrow s(n - q)\)) ile zaman alanına geçelim:</p>
      \[
      g(n) - \sum_{p=1}^{P} b_p\,g(n - p) = \sum_{q=0}^{Q} a_q\,s(n - q) \quad \Longleftrightarrow \quad g(n) = \sum_{q=0}^{Q} a_q\,s(n - q) + \sum_{p=1}^{P} b_p\,g(n - p)
      \]
      <p><strong>Altın İşaret Kuralı:</strong> Paydadaki bir terim \(+c\,z^{-p}\) ise, \(1 - b_p z^{-p}\) kalıbına göre <strong>\(b_p = -c\)</strong> olur! Paydada \(-c\,z^{-p}\) varsa <strong>\(b_p = +c\)</strong> olur! Yani paydadaki \(z^{-p}\) katsayısının <strong>ters işaretlisi</strong> \(b_p\)’dir (böylece geri besleme toplayıcısında her ok \(+\) ile toplanır)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Geri besleme katsayıları \(b_p\)’nin neden paydadaki terimlerin ters işaretlisi olduğunu baştan sabitledik; böylece hem System 1 hem System 2’de tek bir işaret hatası bile yapmayacağız.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — System 1 (a): H₁(z) paydasını terim terim çarp ve fark denklemini yaz">
      <p>Verilen: \(H_1(z) = \dfrac{1}{\left(1 - z^{-1} + \frac{1}{4}z^{-2}\right)\left(1 - \frac{2}{3}z^{-1} + \frac{1}{9}z^{-2}\right)}\). Paydadaki iki üç terimliyi \(w := z^{-1}\) ile satır satır çarpalım:</p>
      \[
      \begin{aligned}
      \left(1 - w + \frac{1}{4}w^2\right)\left(1 - \frac{2}{3}w + \frac{1}{9}w^2\right)
      &= 1\cdot\left(1 - \frac{2}{3}w + \frac{1}{9}w^2\right) \\
      &\quad - w\cdot\left(1 - \frac{2}{3}w + \frac{1}{9}w^2\right) \\
      &\quad + \frac{1}{4}w^2\cdot\left(1 - \frac{2}{3}w + \frac{1}{9}w^2\right)
      \end{aligned}
      \]
      <p>Şimdi aynı \(w^k\) derecelerini ortak paydada tek tek toplayalım:</p>
      <ul>
        <li><strong>\(w^0\) (sabit):</strong> \(1\)</li>
        <li><strong>\(w^1\):</strong> \(-\frac{2}{3} - 1 = -\frac{2}{3} - \frac{3}{3} = \mathbf{-\frac{5}{3}}\)</li>
        <li><strong>\(w^2\):</strong> \(\frac{1}{9} + \frac{2}{3} + \frac{1}{4} = \frac{4}{36} + \frac{24}{36} + \frac{9}{36} = \mathbf{+\frac{37}{36}}\)</li>
        <li><strong>\(w^3\):</strong> \(-\frac{1}{9} - \frac{2}{12} = -\frac{1}{9} - \frac{1}{6} = -\frac{2}{18} - \frac{3}{18} = \mathbf{-\frac{5}{18}}\)</li>
        <li><strong>\(w^4\):</strong> \(\frac{1}{4}\cdot\frac{1}{9} = \mathbf{+\frac{1}{36}}\)</li>
      </ul>
      <p>Böylece \(H_1(z) = \dfrac{G_1(z)}{S_1(z)} = \dfrac{1}{1 - \frac{5}{3}z^{-1} + \frac{37}{36}z^{-2} - \frac{5}{18}z^{-3} + \frac{1}{36}z^{-4}}\) bulunur. Katsayılar (\(1 - \sum b_p z^{-p}\) ile eşleştir!): \(a_0 = 1\) (\(a_q = 0\) diğer tüm \(q \neq 0\)),</p>
      \[
      b_1 = \frac{5}{3}, \qquad b_2 = -\frac{37}{36}, \qquad b_3 = \frac{5}{18}, \qquad b_4 = -\frac{1}{36}
      \]
      <p>İçler dışlar çarpımıyla \(S_1(z) = G_1(z)\left(1 - \frac{5}{3}z^{-1} + \frac{37}{36}z^{-2} - \frac{5}{18}z^{-3} + \frac{1}{36}z^{-4}\right)\) ve ters \(z\)-dönüşümüyle <strong>System 1 fark denklemi:</strong></p>
      \[
      \boxed{g_1(n) - \frac{5}{3}g_1(n - 1) + \frac{37}{36}g_1(n - 2) - \frac{5}{18}g_1(n - 3) + \frac{1}{36}g_1(n - 4) = s_1(n)}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kesir toplama adımlarının hiçbirini zihinden yapmadan paydaları \(36\) ve \(18\)’de eşitleyerek 4. derece polinomun 5 katsayısını hatasız çıkardık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — System 1 (b): İki adet P = 2 IIR kaskadı H₁(z) = H₁₁(z) · H₁₂(z)">
      <p>\(H_1(z)\) zaten iki adet 2. derece kesrin çarpımı olarak verilmiş durumda:</p>
      \[
      H_1(z) = \underbrace{\frac{1}{1 - z^{-1} + \frac{1}{4}z^{-2}}}_{H_{11}(z),\; P = 2} \cdot \underbrace{\frac{1}{1 - \frac{2}{3}z^{-1} + \frac{1}{9}z^{-2}}}_{H_{12}(z),\; P = 2}
      \]
      <p>Her bir bloğun \(1 - b_{1i}z^{-1} - b_{2i}z^{-2}\) biçiminden filtre katsayılarını okuyalım:</p>
      <ul>
        <li><strong>1. Blok \(H_{11}(z)\) (\(P = 2\)):</strong> \(a_0 = 1\), \(\;\boxed{b_{11} = +1,\; b_{21} = -\frac{1}{4}}\) (çünkü \(1 - (+1)z^{-1} - (-\frac{1}{4})z^{-2} = 1 - z^{-1} + \frac{1}{4}z^{-2}\)).</li>
        <li><strong>2. Blok \(H_{12}(z)\) (\(P = 2\)):</strong> \(a_0 = 1\), \(\;\boxed{b_{12} = +\frac{2}{3},\; b_{22} = -\frac{1}{9}}\) (çünkü \(1 - (\frac{2}{3})z^{-1} - (-\frac{1}{9})z^{-2} = 1 - \frac{2}{3}z^{-1} + \frac{1}{9}z^{-2}\)).</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Transfer fonksiyonlarının çarpımı seri (kaskad) bağlantı anlamına geldiği için \(S_1(z) \to H_{11}(z) \to H_{12}(z) \to G_1(z)\) zincirinin her iki \(P = 2\) bloğunun tam geri besleme katsayılarını çıkardık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — System 1 (c): İki Tam Kare → 4 Adet REEL P = 1 IIR Kaskadı MÜMKÜN!">
      <p>Şimdi \(H_{11}(z)\) ve \(H_{12}(z)\) paydalarının köklerini araştıralım! Tam kare özdeşliği \((1 - c w)^2 = 1 - 2c w + c^2 w^2\) her ikisinde de tam oturuyor:</p>
      <ul>
        <li>\(1 - z^{-1} + \frac{1}{4}z^{-2} = 1 - 2\left(\frac{1}{2}\right)z^{-1} + \left(\frac{1}{2}\right)^2 z^{-2} = \left(1 - \frac{1}{2}z^{-1}\right)^2\) (çift reel kutup \(z_{\text{P}} = +\frac{1}{2}\)!)</li>
        <li>\(1 - \frac{2}{3}z^{-1} + \frac{1}{9}z^{-2} = 1 - 2\left(\frac{1}{3}\right)z^{-1} + \left(\frac{1}{3}\right)^2 z^{-2} = \left(1 - \frac{1}{3}z^{-1}\right)^2\) (çift reel kutup \(z_{\text{P}} = +\frac{1}{3}\)!)</li>
      </ul>
      <p>Dolayısıyla \(H_1(z)\) tam <strong>4 adet reel katsayılı \(P = 1\) IIR bloğun</strong> çarpımına ayrılır:</p>
      \[
      H_1(z) = \underbrace{\frac{1}{1 - \frac{1}{2}z^{-1}}}_{H_{13}(z)} \cdot \underbrace{\frac{1}{1 - \frac{1}{2}z^{-1}}}_{H_{13}(z)} \cdot \underbrace{\frac{1}{1 - \frac{1}{3}z^{-1}}}_{H_{14}(z)} \cdot \underbrace{\frac{1}{1 - \frac{1}{3}z^{-1}}}_{H_{14}(z)} = H_{13}^2(z)\cdot H_{14}^2(z)
      \]
      <p><strong>Sonuç (System 1c):</strong> <strong>EVET, MÜMKÜNDÜR!</strong> Dört adet \(P = 1\) bloğun reel katsayıları (\(a_0 = 1\)):</p>
      \[
      \boxed{b_1 = \frac{1}{2}, \qquad b_2 = \frac{1}{2}, \qquad b_3 = \frac{1}{3}, \qquad b_4 = \frac{1}{3}}
      \]
      <p>(Her iki blok şeması hemen aşağıdaki Şekil 4.16’da çizilmiştir.)</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Her iki 2. derece polinomun diskriminantı \(\Delta = 0\) (reel çift kök) çıktığı için 4 kutbun tamamı gerçel oldu ve 4 adet 1. derece reel IIR bloğuyla sorunsuz gerçeklenebildi.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — System 2 (a): H₂(z) paydasını terim terim çarp ve fark denklemini yaz">
      <p>Şimdi ikinci sistem: \(H_2(z) = \dfrac{1}{\left(1 - z^{-1} + \frac{1}{2}z^{-2}\right)\left(1 - \frac{1}{2}z^{-1} + z^{-2}\right)}\). Yine \(w := z^{-1}\) ile satır satır çarpalım:</p>
      \[
      \begin{aligned}
      \left(1 - w + \frac{1}{2}w^2\right)\left(1 - \frac{1}{2}w + w^2\right)
      &= 1\cdot\left(1 - \frac{1}{2}w + w^2\right) \\
      &\quad - w\cdot\left(1 - \frac{1}{2}w + w^2\right) \\
      &\quad + \frac{1}{2}w^2\cdot\left(1 - \frac{1}{2}w + w^2\right)
      \end{aligned}
      \]
      <p>Aynı \(w^k\) kuvvetlerini toplayalım:</p>
      <ul>
        <li><strong>\(w^0\):</strong> \(1\)</li>
        <li><strong>\(w^1\):</strong> \(-\frac{1}{2} - 1 = \mathbf{-\frac{3}{2}}\)</li>
        <li><strong>\(w^2\):</strong> \(1 + \frac{1}{2} + \frac{1}{2} = \mathbf{+2}\)</li>
        <li><strong>\(w^3\):</strong> \(-1 - \frac{1}{4} = \mathbf{-\frac{5}{4}}\)</li>
        <li><strong>\(w^4\):</strong> \(\frac{1}{2}\cdot 1 = \mathbf{+\frac{1}{2}}\)</li>
      </ul>
      <p>Dolayısıyla \(H_2(z) = \dfrac{1}{1 - \frac{3}{2}z^{-1} + 2z^{-2} - \frac{5}{4}z^{-3} + \frac{1}{2}z^{-4}}\) olup katsayılar \(a_0 = 1\), \(b_1 = \frac{3}{2},\; b_2 = -2,\; b_3 = \frac{5}{4},\; b_4 = -\frac{1}{2}\). <strong>System 2 fark denklemi:</strong></p>
      \[
      \boxed{g_2(n) - \frac{3}{2}g_2(n - 1) + 2g_2(n - 2) - \frac{5}{4}g_2(n - 3) + \frac{1}{2}g_2(n - 4) = s_2(n)}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tüm 9 çarpım terimini açıkça gruplayıp 4. derece fark denklemini elde ettik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 6 — System 2 (b): İki adet P = 2 IIR kaskadı H₂(z) = H₂₁(z) · H₂₂(z)">
      <p>\(H_2(z)\) de doğrudan iki adet reel \(P = 2\) bloğunun çarpımıdır:</p>
      \[
      H_2(z) = \underbrace{\frac{1}{1 - z^{-1} + \frac{1}{2}z^{-2}}}_{H_{21}(z),\; P = 2} \cdot \underbrace{\frac{1}{1 - \frac{1}{2}z^{-1} + z^{-2}}}_{H_{22}(z),\; P = 2}
      \]
      <ul>
        <li><strong>1. Blok \(H_{21}(z)\):</strong> \(a_0 = 1\), \(\;\boxed{b_{11} = +1,\; b_{21} = -\frac{1}{2}}\).</li>
        <li><strong>2. Blok \(H_{22}(z)\):</strong> \(a_0 = 1\), \(\;\boxed{b_{12} = +\frac{1}{2},\; b_{22} = -1}\).</li>
      </ul>
      <p>Blok şeması topolojisi Şekil 4.16’daki \(P = 2\) kaskadıyla birebir aynıdır; yalnızca kutulardaki \(b_{11}, b_{21}, b_{12}, b_{22}\) sayıları yukarıdaki değerlerle değiştirilir!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İkinci dereceden iki çarpanın tüm katsayıları gerçel olduğu için iki adet \(P = 2\) reel IIR kaskadı her zaman mümkündür!</div>
    </div>

    <div class="step-item" data-step-title="Adım 7 — System 2 (c): Diskriminant Testi → 4 Kutup da KOMPLEKS ⇒ Reel P = 1 İMKÂNSIZ!">
      <p>Şimdi \(H_{21}(z)\) ve \(H_{22}(z)\)’nin 1. derece çarpanlara \((1 - r_k z^{-1})\) ayrılıp ayrılamayacağını bulmak için \(z^2\) ile çarpıp kutup denklemlerini (kuadratik formül \(z_{1,2} = \frac{-B \pm \sqrt{B^2 - 4AC}}{2A}\)) çözelim:</p>
      <p><strong>1. Çarpan:</strong> \(1 - z^{-1} + \frac{1}{2}z^{-2} = 0 \;\xrightarrow{\cdot z^2}\; z^2 - z + \frac{1}{2} = 0\). Diskriminant \(\Delta_1 = (-1)^2 - 4(1)\left(\frac{1}{2}\right) = 1 - 2 = -1 < 0\)!</p>
      \[
      z_{\text{P1,2}} = \frac{1 \pm \sqrt{-1}}{2} = \frac{1 \pm j}{2} \quad \implies \quad 1 - z^{-1} + \frac{1}{2}z^{-2} = \left(1 - \frac{1 - j}{2}z^{-1}\right)\left(1 - \frac{1 + j}{2}z^{-1}\right)
      \]
      <p><strong>2. Çarpan:</strong> \(1 - \frac{1}{2}z^{-1} + z^{-2} = 0 \;\xrightarrow{\cdot z^2}\; z^2 - \frac{1}{2}z + 1 = 0\). Diskriminant \(\Delta_2 = \left(-\frac{1}{2}\right)^2 - 4(1)(1) = \frac{1}{4} - 4 = -\frac{15}{4} < 0\)!</p>
      \[
      z_{\text{P3,4}} = \frac{\frac{1}{2} \pm \sqrt{-\frac{15}{4}}}{2} = \frac{1 \pm j\sqrt{15}}{4} \quad \implies \quad 1 - \frac{1}{2}z^{-1} + z^{-2} = \left(1 - \frac{1 + j\sqrt{15}}{4}z^{-1}\right)\left(1 - \frac{1 - j\sqrt{15}}{4}z^{-1}\right)
      \]
      <p>Yani tam çarpanlara ayrılmış biçim:</p>
      \[
      H_2(z) = \frac{1}{1 - \frac{1 - j}{2}z^{-1}}\cdot\frac{1}{1 - \frac{1 + j}{2}z^{-1}}\cdot\frac{1}{1 - \frac{1 + j\sqrt{15}}{4}z^{-1}}\cdot\frac{1}{1 - \frac{1 - j\sqrt{15}}{4}z^{-1}}
      \]
      <p><strong>Kesin Cevap (System 2c):</strong> <strong>HAYIR, MÜMKÜN DEĞİLDİR!</strong> Çünkü dört \(P = 1\) bloğunun filtre katsayılarının tamamı <strong>kompleks</strong> (\(b_p \notin \mathbb{R}\)) çıkmaktadır. Reel değerli katsayılarla \(H_2(z)\) en küçük parça olarak ancak iki adet \(P = 2\) bloğuyla gerçeklenebilir! <em>(Not: Ayrıca \(|z_{\text{P3,4}}| = \sqrt{\frac{1 + 15}{16}} = 1\) olduğundan ikinci blok kutupları tam birim çember üstündedir.)</em></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Yalnızca "olmaz" demekle kalmayıp her iki diskriminantın negatif çıktığını ve dört kutbun kesin kompleks değerlerini tek tek hesaplayarak resmi çözümle %100 uyumlu biçimde kanıtladık.</div>
    </div>
  </div>

  <!-- SVG #4: 4.16 Cascade Block Diagrams (Top: 2 x P=2, Bottom: 4 x P=1) -->
  <div class="diagram-box">
    <svg id="k4b-svg-416" viewBox="0 0 860 405" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.16 System 1 için P=2 ve P=1 IIR kaskad blok diyagramları">
      <defs>
        <marker id="k4b-arr-b16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rwth-blue)"/>
        </marker>
        <marker id="k4b-arr-c16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cyan)"/>
        </marker>
        <marker id="k4b-arr-p16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-purple)"/>
        </marker>
      </defs>

      <!-- TOP PANEL: b) Two P=2 IIR blocks in cascade (H11 -> H12) -->
      <rect x="8" y="8" width="844" height="212" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="430" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">b) System 1: İki Adet P = 2 IIR Filtrenin Kaskadı — H₁(z) = H₁₁(z) · H₁₂(z)</text>

      <!-- Dashed frames for H11 and H12 -->
      <rect x="78" y="39" width="332" height="170" rx="10" fill="var(--rwth-blue-light)" opacity="0.45" stroke="var(--rwth-blue)" stroke-width="1.4" stroke-dasharray="5,4"/>
      <text x="244" y="201" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">H₁₁(z): b₁₁ = 1, b₂₁ = −1/4 (Sys.2: b₁₁=1, b₂₁=−1/2)</text>

      <rect x="442" y="39" width="332" height="170" rx="10" fill="var(--accent-cyan-bg)" opacity="0.55" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="5,4"/>
      <text x="608" y="201" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">H₁₂(z): b₁₂ = 2/3, b₂₂ = −1/9 (Sys.2: b₁₂=1/2, b₂₂=−1)</text>

      <!-- Input S1(z) -->
      <text x="20" y="70" font-size="12" font-weight="800" fill="var(--text)">S₁(z)</text>
      <line x1="56" y1="66" x2="108" y2="66" stroke="var(--rwth-blue)" stroke-width="2.1" marker-end="url(#k4b-arr-b16)"/>

      <!-- H11 Summing node 1 at (124, 66) -->
      <circle cx="124" cy="66" r="13" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>
      <text x="124" y="71" text-anchor="middle" font-size="15" font-weight="800" fill="var(--rwth-blue)">+</text>
      <!-- Forward line from H11 to H12 -->
      <line x1="137" y1="66" x2="472" y2="66" stroke="var(--rwth-blue)" stroke-width="2.1" marker-end="url(#k4b-arr-b16)"/>
      <!-- Tap in H11 at x=340 -->
      <circle cx="340" cy="66" r="3.5" fill="var(--rwth-blue)"/>
      <line x1="340" y1="66" x2="340" y2="90" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k4b-arr-b16)"/>
      <!-- z^-1 box 1 -->
      <rect x="316" y="92" width="48" height="26" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="340" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">z⁻¹</text>
      <!-- Branch left to b11 -->
      <circle cx="340" cy="130" r="3" fill="var(--rwth-blue)"/>
      <line x1="340" y1="118" x2="340" y2="142" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k4b-arr-b16)"/>
      <line x1="340" y1="130" x2="256" y2="130" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k4b-arr-b16)"/>
      <!-- b11 gain box -->
      <rect x="196" y="117" width="56" height="25" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="224" y="133" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">b₁₁ = 1</text>
      <!-- z^-1 box 2 -->
      <rect x="316" y="144" width="48" height="26" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="340" y="161" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">z⁻¹</text>
      <!-- Branch from bottom z^-1 left to b21 -->
      <polyline points="340,170 340,180 256,180" fill="none" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k4b-arr-b16)"/>
      <rect x="190" y="167" width="62" height="24" rx="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.8"/>
      <text x="221" y="183" text-anchor="middle" font-size="10" font-weight="800" fill="var(--rwth-blue)">b₂₁ = −1/4</text>
      <!-- Inner feedback sum node at (124, 130) -->
      <circle cx="124" cy="130" r="11" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="124" y="134" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">+</text>
      <line x1="196" y1="130" x2="138" y2="130" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k4b-arr-b16)"/>
      <polyline points="190,180 124,180 124,144" fill="none" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k4b-arr-b16)"/>
      <line x1="124" y1="119" x2="124" y2="82" stroke="var(--rwth-blue)" stroke-width="1.9" marker-end="url(#k4b-arr-b16)"/>

      <!-- H12 Summing node at (488, 66) -->
      <circle cx="488" cy="66" r="13" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2.2"/>
      <text x="488" y="71" text-anchor="middle" font-size="15" font-weight="800" fill="var(--accent-cyan)">+</text>
      <!-- Output G1(z) -->
      <line x1="501" y1="66" x2="796" y2="66" stroke="var(--accent-cyan)" stroke-width="2.1" marker-end="url(#k4b-arr-c16)"/>
      <text x="804" y="70" font-size="12" font-weight="800" fill="var(--text)">G₁(z)</text>
      <!-- Tap in H12 at x=704 -->
      <circle cx="704" cy="66" r="3.5" fill="var(--accent-cyan)"/>
      <line x1="704" y1="66" x2="704" y2="90" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#k4b-arr-c16)"/>
      <rect x="680" y="92" width="48" height="26" rx="5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="704" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">z⁻¹</text>
      <circle cx="704" cy="130" r="3" fill="var(--accent-cyan)"/>
      <line x1="704" y1="118" x2="704" y2="142" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#k4b-arr-c16)"/>
      <line x1="704" y1="130" x2="620" y2="130" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#k4b-arr-c16)"/>
      <rect x="556" y="117" width="60" height="25" rx="5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="586" y="133" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--accent-cyan)">b₁₂ = 2/3</text>
      <rect x="680" y="144" width="48" height="26" rx="5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="704" y="161" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-cyan)">z⁻¹</text>
      <polyline points="704,170 704,180 620,180" fill="none" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#k4b-arr-c16)"/>
      <rect x="552" y="167" width="64" height="24" rx="5" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <text x="584" y="183" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">b₂₂ = −1/9</text>
      <circle cx="488" cy="130" r="11" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="488" y="134" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">+</text>
      <line x1="556" y1="130" x2="502" y2="130" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#k4b-arr-c16)"/>
      <polyline points="552,180 488,180 488,144" fill="none" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#k4b-arr-c16)"/>
      <line x1="488" y1="119" x2="488" y2="82" stroke="var(--accent-cyan)" stroke-width="1.9" marker-end="url(#k4b-arr-c16)"/>

      <!-- BOTTOM PANEL: c) Four P=1 real IIR blocks in cascade (H13 -> H13 -> H14 -> H14) -->
      <rect x="8" y="232" width="844" height="165" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="430" y="253" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">c) System 1: Dört Adet Reel P = 1 IIR Filtre Kaskadı — H₁(z) = H₁₃(z)·H₁₃(z)·H₁₄(z)·H₁₄(z)</text>

      <!-- Input S1(z) -->
      <text x="18" y="289" font-size="11.5" font-weight="800" fill="var(--text)">S₁(z)</text>
      <line x1="52" y1="285" x2="78" y2="285" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#k4b-arr-p16)"/>

      <!-- Stage 1 (x0 = 92): b1 = 1/2 -->
      <rect x="74" y="264" width="166" height="122" rx="8" fill="var(--accent-purple-bg)" opacity="0.45" stroke="var(--accent-purple)" stroke-dasharray="4,3"/>
      <circle cx="94" cy="285" r="11" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="2"/>
      <text x="94" y="289" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">+</text>
      <line x1="105" y1="285" x2="262" y2="285" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#k4b-arr-p16)"/>
      <circle cx="212" cy="285" r="3" fill="var(--accent-purple)"/>
      <polyline points="212,285 212,318 190,318" fill="none" stroke="var(--accent-purple)" stroke-width="1.8" marker-end="url(#k4b-arr-p16)"/>
      <rect x="148" y="306" width="38" height="23" rx="4" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="1.6"/>
      <text x="167" y="321" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">z⁻¹</text>
      <polyline points="148,318 148,348 134,348" fill="none" stroke="var(--accent-purple)" stroke-width="1.8"/>
      <rect x="114" y="337" width="54" height="22" rx="4" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="1.6"/>
      <text x="141" y="352" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-purple)">b₁ = 1/2</text>
      <polyline points="114,348 94,348 94,299" fill="none" stroke="var(--accent-purple)" stroke-width="1.8" marker-end="url(#k4b-arr-p16)"/>
      <text x="157" y="378" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">H₁₃(z)</text>

      <!-- Stage 2 (x0 = 276): b2 = 1/2 -->
      <rect x="256" y="264" width="166" height="122" rx="8" fill="var(--accent-purple-bg)" opacity="0.45" stroke="var(--accent-purple)" stroke-dasharray="4,3"/>
      <circle cx="276" cy="285" r="11" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="2"/>
      <text x="276" y="289" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-purple)">+</text>
      <line x1="287" y1="285" x2="444" y2="285" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#k4b-arr-p16)"/>
      <circle cx="394" cy="285" r="3" fill="var(--accent-purple)"/>
      <polyline points="394,285 394,318 372,318" fill="none" stroke="var(--accent-purple)" stroke-width="1.8" marker-end="url(#k4b-arr-p16)"/>
      <rect x="330" y="306" width="38" height="23" rx="4" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="1.6"/>
      <text x="349" y="321" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">z⁻¹</text>
      <polyline points="330,318 330,348 316,348" fill="none" stroke="var(--accent-purple)" stroke-width="1.8"/>
      <rect x="296" y="337" width="54" height="22" rx="4" fill="var(--surface)" stroke="var(--accent-purple)" stroke-width="1.6"/>
      <text x="323" y="352" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-purple)">b₂ = 1/2</text>
      <polyline points="296,348 276,348 276,299" fill="none" stroke="var(--accent-purple)" stroke-width="1.8" marker-end="url(#k4b-arr-p16)"/>
      <text x="339" y="378" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-purple)">H₁₃(z)</text>

      <!-- Stage 3 (x0 = 458): b3 = 1/3 -->
      <rect x="438" y="264" width="166" height="122" rx="8" fill="var(--accent-cyan-bg)" opacity="0.45" stroke="var(--accent-cyan)" stroke-dasharray="4,3"/>
      <circle cx="458" cy="285" r="11" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="458" y="289" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">+</text>
      <line x1="469" y1="285" x2="626" y2="285" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#k4b-arr-c16)"/>
      <circle cx="576" cy="285" r="3" fill="var(--accent-cyan)"/>
      <polyline points="576,285 576,318 554,318" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#k4b-arr-c16)"/>
      <rect x="512" y="306" width="38" height="23" rx="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="531" y="321" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">z⁻¹</text>
      <polyline points="512,318 512,348 498,348" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <rect x="478" y="337" width="54" height="22" rx="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="505" y="352" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">b₃ = 1/3</text>
      <polyline points="478,348 458,348 458,299" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#k4b-arr-c16)"/>
      <text x="521" y="378" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">H₁₄(z)</text>

      <!-- Stage 4 (x0 = 640): b4 = 1/3 -->
      <rect x="620" y="264" width="166" height="122" rx="8" fill="var(--accent-cyan-bg)" opacity="0.45" stroke="var(--accent-cyan)" stroke-dasharray="4,3"/>
      <circle cx="640" cy="285" r="11" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="2"/>
      <text x="640" y="289" text-anchor="middle" font-size="13" font-weight="800" fill="var(--accent-cyan)">+</text>
      <line x1="651" y1="285" x2="806" y2="285" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#k4b-arr-c16)"/>
      <text x="812" y="289" font-size="11.5" font-weight="800" fill="var(--text)">G₁(z)</text>
      <circle cx="758" cy="285" r="3" fill="var(--accent-cyan)"/>
      <polyline points="758,285 758,318 736,318" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#k4b-arr-c16)"/>
      <rect x="694" y="306" width="38" height="23" rx="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="713" y="321" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">z⁻¹</text>
      <polyline points="694,318 694,348 680,348" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8"/>
      <rect x="660" y="337" width="54" height="22" rx="4" fill="var(--surface)" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <text x="687" y="352" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-cyan)">b₄ = 1/3</text>
      <polyline points="660,348 640,348 640,299" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" marker-end="url(#k4b-arr-c16)"/>
      <text x="703" y="378" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">H₁₄(z)</text>
    </svg>
    <div class="diagram-caption">Şekil 4.16: Üstte 4. derece IIR filtrenin iki adet \(P = 2\) bloğuna ayrılması (\(H_{11}\cdot H_{12}\); System 2 de aynı topolojiyi kullanır), altta ise yalnızca System 1 için mümkün olan 4 adet reel \(P = 1\) IIR kaskadı (\(b_1=b_2=1/2,\; b_3=b_4=1/3\)).</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>Polinom çarpmamızı \(z = 1\) (\(z^{-1} = 1\)) koyarak saniyeler içinde doğrulayalım!<br />
    <strong>System 1:</strong> Çarpım formu: \(\left(1 - 1 + \frac{1}{4}\right)\left(1 - \frac{2}{3} + \frac{1}{9}\right) = \frac{1}{4}\cdot\frac{4}{9} = \frac{1}{9}\). Açık polinomumuz: \(1 - \frac{5}{3} + \frac{37}{36} - \frac{5}{18} + \frac{1}{36} = \frac{36 - 60 + 37 - 10 + 1}{36} = \frac{4}{36} = \frac{1}{9}\) ✓!<br />
    <strong>System 2:</strong> Çarpım formu: \(\left(1 - 1 + \frac{1}{2}\right)\left(1 - \frac{1}{2} + 1\right) = \frac{1}{2}\cdot\frac{3}{2} = \frac{3}{4}\). Açık polinomumuz: \(1 - \frac{3}{2} + 2 - \frac{5}{4} + \frac{1}{2} = \frac{4 - 6 + 8 - 5 + 2}{4} = \frac{3}{4}\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): \(b_p\) Katsayılarının İşaretini Ters Yazma!</div>
    <p>Paydada \(1 - z^{-1} + \frac{1}{4}z^{-2}\) görünce \(b_{11} = -1,\; b_{21} = +\frac{1}{4}\) yazmak en sık puan kaybettiren hatadır! Standart IIR formülü \(1 - \sum_{p=1}^{P} b_p z^{-p}\) olduğundan daima <strong>paydadaki \(z^{-p}\) katsayısının eksilisini</strong> al: \(b_{11} = +1,\; b_{21} = -\frac{1}{4}\). Hızlı kontrol: Fark denkleminde \(g(n)\)’i yalnız bıraktığında \(g(n) = s(n) + b_1 g(n - 1) + b_2 g(n - 2)\) sağ tarafındaki katsayılar doğrudan \(b_p\)’dir!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.17 (ÇİFT DİZİ AYNA KÖKLERİ + PDF BASKI HATASI #2!)           -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-17">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.17 — Çift Dizilerde S(z) = S(z⁻¹) Özelliği, Ters Ayna Kutup–Sıfır Çiftleri &amp; s₁(n), s₂(n) Örnekleri</div>
    <span class="page-ref">Kitap S. 14 (PDF s. 20) • Çözüm Kitap S. 50 (PDF s. 56)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni (Orijinal KGÜ 4.17):</strong> Çift (<span class="de-term" data-tr="Çift dizi: Zaman ekseninde y eksenine göre simetrik olan, yani s(−n) = s(n) koşulunu sağlayan dizi">gerade Abtastwertfolge</span>) bir dizi, yani \(s(-n) = s(n)\) göz önüne alınsın.<br />
    <strong>a)</strong> Çift diziler için genel olarak \(S(z) = S(z^{-1})\) eşitliğinin geçerli olduğunu gösteriniz.<br />
    <strong>b)</strong> (a) şıkkındaki sonucu kullanarak, kutupların daima \(z_{\text{P}}\) ve \(\dfrac{1}{z_{\text{P}}}\) konumlarında çiftler hâlinde, sıfırların da daima \(z_{\text{N}}\) ve \(\dfrac{1}{z_{\text{N}}}\) konumlarında çiftler hâlinde bulunması gerektiğini gerekçelendiriniz.<br />
    <strong>c)</strong> Aşağıdaki iki çift dizi için tüm kutup ve sıfır konumlarını belirleyiniz ve (b) şıkkındaki özelliğin geçerliliğini doğrulayınız:</p>
    \[
    \text{i)}\;\; s_1(n) = \delta(n + 1) + \delta(n - 1) \qquad ; \qquad
    \text{ii)}\;\; s_2(n) = \delta(n + 1) - \frac{5}{2}\delta(n) + \delta(n - 1)
    \]
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Zamanı Tersine Çevirmek, z-Düzleminde Birim Çemberden İç-Dış Aynalamak Demektir!</div>
    <p>\(z\)-Dönüşümünde \(s(-n)\) (zamanı aynalama) işlemini yapmak, formülde \(z\) yerine \(z^{-1} = \frac{1}{z}\) koymaya eşdeğerdir. Eğer bir dizi zaman ekseninde <strong>sağdan ve soldan tamamen aynıysa</strong> (\(s(-n) = s(n)\)), o zaman \(z\) ile \(\frac{1}{z}\) arasında hiçbir fark kalmaz: \(S(z) = S(1/z)\)! Bunun geometrik sonucu muhteşemdir: Birim çemberin içindeki \(r = \frac{1}{2}\) noktasında bir sıfır varsa, dışındaki \(1/r = 2\) noktasında da ikizi olmak zorundadır! Aynı kural orijin (\(0\)) ile sonsuz (\(\infty\)) arasında da işler (\(1/0 = \infty\))!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter"></span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (a): Çift dizi s(−n) = s(n) ⇒ S(z) = S(z⁻¹) İspatı">
      <p>İki yanlı \(z\)-dönüşümü tanımından başlayıp verilen \(s(n) = s(-n)\) eşitliğini yerine yazalım:</p>
      \[
      S(z) = \sum_{n=-\infty}^{\infty} s(n)\,z^{-n} = \sum_{n=-\infty}^{\infty} s(-n)\,z^{-n}
      \]
      <p>Şimdi toplama indeksini ters çevirelim: \(m := -n\) (yani \(n = -m\)). \(n\) tüm tam sayıları (\(-\infty \dots +\infty\)) tararken \(m = -n\) de birebir tüm tam sayıları (\(+\infty \dots -\infty\)) tarar; toplamanın sırası değişse de sonuç aynıdır:</p>
      \[
      S(z) = \sum_{m=-\infty}^{\infty} s(m)\,z^{-(-m)} = \sum_{m=-\infty}^{\infty} s(m)\,z^{m} = \sum_{m=-\infty}^{\infty} s(m)\,\left(z^{-1}\right)^{-m} = \boxed{S\!\left(z^{-1}\right) = S\!\left(\frac{1}{z}\right)}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(z^{+m} = (z^{-1})^{-m}\) özdeşliğini yazarak elde edilen toplamın, \(S(z)\) tanımında \(z\) yerine \(z^{-1}\) konulmuş hâliyle birebir özdeş olduğunu kanıtladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 (b): S(z) = S(1/z) ⇒ Kutup (z_P, 1/z_P) ve Sıfır (z_N, 1/z_N) Çiftleri İspatı">
      <p><strong>1) Sıfır noktaları (<span class="de-term" data-tr="Sıfır noktası">Nullstellen</span>):</strong> \(z_{\text{N}}\) bir sıfır noktasıysa tanım gereği \(S(z_{\text{N}}) = 0\)’dır. (a) şıkkındaki \(S(z) = S(1/z)\) özdeşliğini \(z = z_{\text{N}}\) için uygularsak:</p>
      \[
      S\!\left(\frac{1}{z_{\text{N}}}\right) = S(z_{\text{N}}) = 0 \implies z_{\text{N2}} = \frac{1}{z_{\text{N1}}} \text{ de mutlaka bir sıfırdır!}
      \]
      <p><strong>2) Kutup noktaları (<span class="de-term" data-tr="Kutup noktası">Polstellen</span>):</strong> \(z_{\text{P}}\) bir kutup noktasıysa \(S(z_{\text{P}}) \to \infty\), yani tersinin değeri sıfırdır: \(\dfrac{1}{S(z_{\text{P}})} = 0\). Yine (a) şıkkı gereği \(S(z_{\text{P}}) = S(1/z_{\text{P}})\) olduğundan:</p>
      \[
      \frac{1}{S\!\left(\frac{1}{z_{\text{P}}}\right)} = \frac{1}{S(z_{\text{P}})} = 0 \implies z_{\text{P2}} = \frac{1}{z_{\text{P1}}} \text{ de mutlaka bir kutuptur!}
      \]
      <p><em>Not:</em> Eğer kök \(z = +1\) veya \(z = -1\) ise kendi tersine eşittir (\(1/1 = 1,\; 1/(-1) = -1\)); kök \(z = 0\) ise tersi \(z = \infty\) noktasıdır!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kutbu sonsuz yerine \(\frac{1}{S(z_{\text{P}})} = 0\) biçiminde yazarak hem sıfırlar hem kutuplar için tamamen titiz, boşluksuz bir matematiksel kanıt kurduk.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 (c)(i): s₁(n) = δ(n + 1) + δ(n − 1) — Sıfırlar ±j ve Kutuplar 0, ∞">
      <p>\(s_1(-n) = \delta(-n + 1) + \delta(-n - 1) = \delta(n - 1) + \delta(n + 1) = s_1(n)\) olduğundan dizi çifttir. \(z\)-dönüşümünü alıp ortak paydada toplayalım:</p>
      \[
      S_1(z) = 1\cdot z^{-(-1)} + 1\cdot z^{-(1)} = z + z^{-1} = \frac{z^2 + 1}{z}, \qquad \text{KB: } 0 < |z| < \infty
      \]
      <ul>
        <li><strong>Sıfırlar:</strong> Pay \(z^2 + 1 = 0 \implies z^2 = -1 \implies \boxed{z_{\text{N1}} = +j,\quad z_{\text{N2}} = -j}\).
          <br /><em>Ayna kontrolü:</em> \(\dfrac{1}{z_{\text{N1}}} = \dfrac{1}{j} = \dfrac{1 \cdot (-j)}{j \cdot (-j)} = \dfrac{-j}{+1} = -j = z_{\text{N2}}\) ✓!</li>
        <li><strong>Kutuplar:</strong> Payda \(z = 0 \implies z_{\text{P1}} = 0\) (1-katlı); ayrıca \(z \to \infty\) iken \(S_1(z) \sim z \to \infty \implies z_{\text{P2}} = \infty\) (1-katlı).
          <br /><em>Ayna kontrolü:</em> \(\dfrac{1}{z_{\text{P1}}} = \dfrac{1}{0} = \infty = z_{\text{P2}}\) ✓!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\frac{1}{j} = -j\) özdeşliği sayesinde iki sıfırın (\(+j\) ve \(-j\)) hem kompleks eşlenik hem de birbirinin çarpmaya göre tersi olduğunu, \(0\) ve \(\infty\) kutuplarının da ayna çifti oluşturduğunu doğruladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (c)(ii): s₂(n) = δ(n + 1) − (5/2)δ(n) + δ(n − 1) — Doğru Sıfırlar +1/2 ve +2!">
      <p>Yine \(s_2(-n) = s_2(n)\) çift dizidir. \(z\)-dönüşümünü yazıp ortak payda \(z\)’de birleştirelim:</p>
      \[
      S_2(z) = z - \frac{5}{2} + z^{-1} = \frac{z^2 - \frac{5}{2}z + 1}{z}, \qquad \text{KB: } 0 < |z| < \infty
      \]
      <p><strong>Sıfır noktaları (Payı \(0\)’a eşitle ve kuadratik formülü adım adım uygula!):</strong></p>
      \[
      z^2 - \frac{5}{2}z + 1 = 0 \qquad \left(a = 1,\;\; b = -\frac{5}{2},\;\; c = 1\right)
      \]
      <p>Formül \(z_{1,2} = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}\)’da <strong>\(-b = -\left(-\frac{5}{2}\right) = +\frac{5}{2}\)</strong> işaretine aşırı dikkat ederek yerine koyalım:</p>
      \[
      \begin{aligned}
      z_{\text{N1,2}} &= \frac{+\frac{5}{2} \pm \sqrt{\left(-\frac{5}{2}\right)^2 - 4\cdot 1\cdot 1}}{2\cdot 1} \\
      &= \frac{\frac{5}{2} \pm \sqrt{\frac{25}{4} - \frac{16}{4}}}{2} = \frac{\frac{5}{2} \pm \sqrt{\frac{9}{4}}}{2} = \frac{\frac{5}{2} \pm \frac{3}{2}}{2}
      \end{aligned}
      \]
      <p>İki kökü tek tek hesaplayalım:</p>
      \[
      z_{\text{N1}} = \frac{\frac{5}{2} - \frac{3}{2}}{2} = \frac{1}{2} = \boxed{+\frac{1}{2}}, \qquad
      z_{\text{N2}} = \frac{\frac{5}{2} + \frac{3}{2}}{2} = \frac{4}{2} = \boxed{+2}
      \]
      <p>Çarpanlara ayrılmış sağlamasını da yazalım:</p>
      \[
      S_2(z) = \frac{\left(z - \frac{1}{2}\right)(z - 2)}{z} = \frac{z^2 - 2z - \frac{1}{2}z + 1}{z} = \frac{z^2 - \frac{5}{2}z + 1}{z} \quad \checkmark
      \]
      <ul>
        <li><strong>Sıfırlar ayna kontrolü:</strong> \(\dfrac{1}{z_{\text{N1}}} = \dfrac{1}{1/2} = +2 = z_{\text{N2}}\) ✓!</li>
        <li><strong>Kutuplar ayna kontrolü:</strong> \(z_{\text{P1}} = 0\) ve \(z_{\text{P2}} = \infty \implies \dfrac{1}{z_{\text{P1}}} = z_{\text{P2}}\) ✓!</li>
      </ul>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Diskriminantı satır satır açarak \(-b = +\frac{5}{2}\) işareti sayesinde köklerin kesinlikle <strong>pozitif \(+\frac{1}{2}\) ve \(+2\)</strong> olduğunu ispatladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 5: Vieta Kuralı ile Anında Çapraz Kontrol">
      <p>\(z^2 - \frac{5}{2}z + 1 = 0\) denkleminde Vieta formülleri: köklerin toplamı \(z_{\text{N1}} + z_{\text{N2}} = -(-5/2) = +\frac{5}{2}\) (pozitif!), köklerin çarpımı \(z_{\text{N1}} \cdot z_{\text{N2}} = +1\) (her çift dizide \(z_{\text{N}} \cdot (1/z_{\text{N}}) = 1\) olduğu için!). İki pozitif sayının toplamı \(\frac{1}{2} + 2 = +\frac{5}{2}\) ✓! Negatif sayılar olsaydı toplamları \(-\frac{5}{2}\) çıkardı!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İkinci dereceden bir denklemde Vieta toplam kuralı, sınav stresinde \(p\)–\(q\) işaret hatasını 2 saniyede yakalatan en hızlı koruma kalkanıdır.</div>
    </div>
  </div>

  <!-- CRITICAL PDF TYPO BOX #2: KGÜ 4.17(c)(ii) -->
  <div class="trap-box">
    <div class="trap-title">🚨 KRİTİK RESMİ PDF BASKI HATASI #2 — KGÜ 4.17(c)(ii) (Çözüm Kitap S. 50 / PDF s. 56)!</div>
    <p>Resmi KGÜ 2025 çözüm kitapçığında (PDF s. 56, <em>Lösung 4.17c ii</em>) \(S_2(z) = z - \frac{5}{2} + z^{-1} = \dfrac{1 - \frac{5}{2}z + z^2}{z}\) doğru yazıldığı hâlde hemen bir alt satırda <strong>sıfırların işaretleri yanlışlıkla eksi basılmıştır</strong>:</p>
    \[
    \text{Resmi PDF’deki HATALI satır:} \quad z_{\text{N1}} = -\frac{1}{2},\;\; z_{\text{N2}} = -2 \quad \text{✗ YANLIŞ!}
    \]
    <p><strong>Yerine koyma testiyle kesin çürütme:</strong></p>
    <ul>
      <li>PDF’deki hatalı değerleri \(S_2(z) = z - \frac{5}{2} + \frac{1}{z}\) içine koyalım:
        \[ S_2\!\left(-\frac{1}{2}\right) = -\frac{1}{2} - \frac{5}{2} + (-2) = \mathbf{-5 \neq 0}\;\; \text{✗} \qquad ; \qquad S_2(-2) = -2 - \frac{5}{2} - \frac{1}{2} = \mathbf{-5 \neq 0}\;\; \text{✗} \]
        (\(-\frac{1}{2}\) ve \(-2\), ortadaki terimi \(+\frac{5}{2}\delta(n)\) olan \(z^2 + \frac{5}{2}z + 1 = 0\) denkleminin kökleridir!)</li>
      <li><strong>Gerçek doğru köklerimizi</strong> (\(+\frac{1}{2}\) ve \(+2\)) yerine koyalım:
        \[ S_2\!\left(+\frac{1}{2}\right) = \frac{1}{2} - \frac{5}{2} + 2 = \mathbf{0}\;\; \checkmark \qquad ; \qquad S_2(+2) = 2 - \frac{5}{2} + \frac{1}{2} = \mathbf{0}\;\; \checkmark \]
      </li>
    </ul>
    <p><strong>Kesin Doğru Sonuç:</strong> \(\boxed{z_{\text{N1}} = +\frac{1}{2},\quad z_{\text{N2}} = +2}\) (ve hâlâ \(\frac{1}{z_{\text{N1}}} = z_{\text{N2}}\) ayna özelliği sağlanır ✓)!</p>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung)</div>
    <p>\(z = 1\)’de kontrol: \(S_2(1) = 1 - \frac{5}{2} + 1 = -\frac{1}{2}\). Çarpanlara ayrılmış formumuzda \(z = 1\): \(\frac{(1 - 1/2)(1 - 2)}{1} = \frac{(+1/2)(-1)}{1} = -\frac{1}{2}\) ✓! (Hatalı PDF kökleriyle \((1 + 1/2)(1 + 2)/1 = +\frac{9}{2}\) çıkardı — kesin uyumsuzluk!)</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.18 (4 SİSTEM KAUSALİTE TESTİ & DERECE KURALI)                -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-18">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.18 — 4 Ayrık Sistemin Kausal Gerçeklenebilirlik Testi (FIR/IIR) &amp; Pay–Payda Derece Kuralı</div>
    <span class="page-ref">Kitap S. 14 (PDF s. 20) • Çözüm Kitap S. 50–51 (PDF s. 56–57)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni (Orijinal KGÜ 4.18):</strong> Aşağıdaki dört <strong>z-Transfer fonksiyonu</strong> verilmektedir:</p>
    \[
    H_1(z) = \frac{\left(1 - z^{-1}\right)^2}{1 - \frac{1}{2}z^{-1}} \;;\quad
    H_2(z) = \frac{(z - 1)^2}{z - \frac{1}{2}} \;;\quad
    H_3(z) = \frac{\left(z - \frac{1}{4}\right)^5}{\left(z - \frac{1}{2}\right)^6} \;;\quad
    H_4(z) = \frac{\left(z - \frac{1}{4}\right)^6}{\left(z - \frac{1}{2}\right)^5}
    \]
    <p>Bu \(z\)-dönüşümlerinden hangilerinin <strong>FIR</strong> ve <strong>IIR</strong> filtre yapıları kullanılarak <strong>kausal</strong> (<span class="de-term" data-tr="Kausal / Nedensel: Çıkış yalnızca şimdiki ve geçmiş girişlere bağlıdır, dürtü yanıtı n < 0 için 0’dır">kausal</span> — ancak <em>kararlı olması şart değil!</em>) <strong>LSI</strong> sistemler olarak gerçeklenebileceğini gerekçesiyle belirtiniz. Pay ve payda polinomlarının derecelerini analiz ederek bir sistemin kausal gerçeklenebilir olup olmadığı <strong>anında</strong> anlaşılabilir mi?</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Geleceği Görebilen Bir Devre Kurabilir misin? (z⁺¹ = 1 Adım Gelecek!)</div>
    <p>Ayrık bir sistemin dürtü yanıtı \(h(n)\)’nin \(z\)-dönüşümü \(H(z) = \sum_{n=-\infty}^{\infty} h(n)\,z^{-n}\) biçimindedir. Sistemin <strong>kausal</strong> (nedensel) olması, henüz giriş uygulanmadan tepki vermemesi yani her \(n < 0\) için \(h(n) = 0\) olması demektir:</p>
    \[
    \text{Kausal} \iff H(z) = \sum_{n=0}^{\infty} h(n)\,z^{-n} = h(0) + h(1)\,z^{-1} + h(2)\,z^{-2} + h(3)\,z^{-3} + \dots
    \]
    <p>Bu açılıma bak: <strong>Hiç pozitif \(z^{+1}, z^{+2}, \dots\) üssü yok!</strong> Çünkü \(z^{+1} = z^{-(-1)}\) demek \(h(-1) \neq 0\), yani sistemin çıkışı \(g(n)\)’i hesaplamak için henüz gelmemiş olan \(s(n + 1)\) örneğini (geleceği!) bilmek gerekir! Gerçek zamanlı bir filtre gecikme hücresi (\(z^{-1}\)) yapabilir ama "zaman makinesi" (\(z^{+1}\)) yapamaz!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter"></span>
    </div>

    <div class="step-item" data-step-title="Adım 1 (Genel Kriter): Polinom Bölmesi ve z→∞ Sınır Testi">
      <p>Kausal bir FIR/IIR filtrenin genel polinom gösterimi şöyledir:</p>
      \[
      H(z) = \frac{\sum_{q=0}^{Q} a_q\,z^{-q}}{1 - \sum_{p=1}^{P} b_p\,z^{-p}}
      \]
      <p>Pay polinomunu payda polinomuna böldüğümüzde (azalan \(z\) kuvvetlerine göre uzun bölme), bölümde <strong>\(z^0 = 1\)’den daha büyük hiçbir pozitif \(z\) kuvveti (\(z^{+1}, z^{+2}, \dots\)) ortaya çıkmıyorsa</strong> (eşdeğer olarak: \(\lim_{z \to \infty} H(z)\) sonlu bir sayıysa!), \(h(n) = 0\;\forall n < 0\) sağlanır ve sistem <strong>kausal gerçeklenebilir</strong>!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kausalite koşulunu iki eşdeğer pratik teste bağladık: (1) \(z^{-1}\) cinsinden en yüksek \(z\) üssü \(\le 0\) olmalı, (2) pozitif \(z\) polinomları cinsinden pay derecesi \(\le\) payda derecesi olmalı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2 — H₁(z) = (1 − z⁻¹)² / (1 − 1/2 z⁻¹): KAUSAL ✓">
      <p>Payı açalım: \((1 - z^{-1})^2 = 1 - 2z^{-1} + z^{-2}\). Şimdi \(w := z^{-1}\) cinsinden payı paydaya (\(1 - \frac{1}{2}w\)) adım adım bölelim (sabit terimden başlayarak):</p>
      \[
      \begin{aligned}
      1 - 2w + w^2 &= 1\cdot\left(1 - \frac{1}{2}w\right) - \frac{3}{2}w + w^2 \\
      &= 1\cdot\left(1 - \frac{1}{2}w\right) - \frac{3}{2}w\left(1 - \frac{1}{2}w\right) + \frac{1}{4}w^2
      \end{aligned}
      \]
      <p>Her iki tarafı \(1 - \frac{1}{2}w\)’ye bölelim (\(w = z^{-1}\) geri yaz ve son terimin pay-paydasını \(z^2\) ile çarp):</p>
      \[
      H_1(z) = 1 - \frac{3}{2}z^{-1} + \frac{\frac{1}{4}z^{-2}}{1 - \frac{1}{2}z^{-1}} = 1 - \frac{3}{2}z^{-1} + \frac{\frac{1}{4}}{z^2 - \frac{1}{2}z}
      \]
      <p>Son kesir \(|z| > \frac{1}{2}\) için \(\frac{1}{4}z^{-2} + \frac{1}{8}z^{-3} + \dots\) şeklinde yalnızca negatif \(z\) üslerine açılır! <strong>Hiç pozitif \(z\) kuvveti yok</strong> (\(z \to \infty\) iken \(H_1(\infty) = 1\) sonlu). Pozitif \(z\) formunda da bakalım: \(H_1(z) = \dfrac{(z - 1)^2}{z\left(z - \frac{1}{2}\right)}\) \(\implies\) pay derecesi \(2 \le\) payda derecesi \(2\)!</p>
      \[
      \boxed{H_1(z) \text{ kausal LSI olarak GERÇEKLENEBİLİR ✓}}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Resmi PDF çözümündeki \(1 - \frac{3}{2}z^{-1} + \frac{1/4}{z^2 - \frac{1}{2}z}\) bölmesini satır satır türetip hiçbir pozitif \(z\) kuvveti olmadığını gösterdik.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3 — H₂(z) = (z − 1)² / (z − 1/2): KAUSAL DEĞİL ✗">
      <p>Payda ve payın en büyük \(z\) kuvvetlerini parantez dışına çekerek \(z^{-1}\) formuna çevirelim: \((z - 1)^2 = \left[z(1 - z^{-1})\right]^2 = z^2(1 - z^{-1})^2\) ve \(z - \frac{1}{2} = z\left(1 - \frac{1}{2}z^{-1}\right)\):</p>
      \[
      H_2(z) = \frac{z^2\left(1 - z^{-1}\right)^2}{z\left(1 - \frac{1}{2}z^{-1}\right)} = z^1 \cdot \frac{\left(1 - z^{-1}\right)^2}{1 - \frac{1}{2}z^{-1}} = z \cdot H_1(z)
      \]
      <p>Kaydırma teoremi gereği \(z^{+1}\) ile çarpmak dürtü yanıtını 1 adım <strong>sola</strong> (negatif zamana!) kaydırır:</p>
      \[
      h_2(n) = h_1(n + 1) \implies h_2(-1) = h_1(0) = 1 \neq 0!
      \]
      <p>Açılımda \(z^{+1}\) terimi çıktığı (ve pay derecesi \(2 >\) payda derecesi \(1\) olduğu) için çıkış \(g_2(n)\), gelecekteki giriş örneği \(s(n + 1)\)’e ihtiyaç duyar!</p>
      \[
      \boxed{H_2(z) \text{ kausal GERÇEKLENEMEZ (nicht kausal) ✗}}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(H_2(z) = z\cdot H_1(z)\) bağlantısını kurarak \(h_1(0) = 1\) değerinin \(h_2(-1) = 1\) olarak negatif zamana taştığını somut biçimde kanıtladık!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 — H₃(z) = (z − 1/4)⁵ / (z − 1/2)⁶: KAUSAL ✓">
      <p>Paydan \(z^5\), paydadan \(z^6\) parantez dışına çekelim:</p>
      \[
      H_3(z) = \frac{\left[z\left(1 - \frac{1}{4}z^{-1}\right)\right]^5}{\left[z\left(1 - \frac{1}{2}z^{-1}\right)\right]^6} = \frac{z^5\left(1 - \frac{1}{4}z^{-1}\right)^5}{z^6\left(1 - \frac{1}{2}z^{-1}\right)^6} = z^{-1} \cdot \frac{\left(1 - \frac{1}{4}z^{-1}\right)^5}{\left(1 - \frac{1}{2}z^{-1}\right)^6}
      \]
      <p>Bölme yapıldığında en büyük \(z\) kuvveti <strong>\(z^{-1}\)</strong>’dir (derece \(-1 \le 0\); yani \(h_3(0) = 0\) olup dürtü yanıtı ancak \(n = 1\)’de başlar: \(h_3(1) = 1\)). Pozitif \(z\) dereceleri: pay \(5 \le\) payda \(6\)!</p>
      \[
      \boxed{H_3(z) \text{ kausal LSI olarak GERÇEKLENEBİLİR ✓}}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(z^5 / z^6 = z^{-1}\) kaldığından sistemin 1 adım saf gecikme içeren kausal bir IIR filtre olduğunu 5. ve 6. kuvvetleri hiç açmadan tek hamlede kanıtladık!</div>
    </div>

    <div class="step-item" data-step-title="Adım 5 — H₄(z) = (z − 1/4)⁶ / (z − 1/2)⁵: KAUSAL DEĞİL ✗ + Genel Derece Kuralı">
      <p>Yine paydan \(z^6\), paydadan \(z^5\) çekelim:</p>
      \[
      H_4(z) = \frac{z^6\left(1 - \frac{1}{4}z^{-1}\right)^6}{z^5\left(1 - \frac{1}{2}z^{-1}\right)^5} = z^{+1} \cdot \frac{\left(1 - \frac{1}{4}z^{-1}\right)^6}{\left(1 - \frac{1}{2}z^{-1}\right)^5}
      \]
      <p>Bölme sonucunda en büyük kuvvet <strong>\(z^{+1}\)</strong> (pozitif üs!) olur; yani \(h_4(-1) = 1 \neq 0\) çıkar! Pay derecesi \(6 >\) payda derecesi \(5\):</p>
      \[
      \boxed{H_4(z) \text{ kausal GERÇEKLENEMEZ (nicht kausal) ✗}}
      \]
      <p><strong>Sorunun son kısmına kesin yanıt ("Derecelere bakıp anında anlaşılabilir mi?"):</strong> <strong>EVET!</strong> Kesir <strong>pozitif \(z\) kuvvetleri</strong> cinsinden \(H(z) = \frac{N(z)}{D(z)}\) (sadeleştirilmiş polinom oranı) olarak yazıldığında:</p>
      \[
      \boxed{\text{Kausal gerçeklenebilir} \;\Longleftrightarrow\; \deg_z\!\big(N(z)\big) \le \deg_z\!\big(D(z)\big)}
      \]
      <p><em>(Dikkat: Kesir \(z^{-1}\) cinsinden verilmişse — tıpkı \(H_1(z)\)’de pay \(z^{-2}\), payda \(z^{-1}\) gibi! — doğrudan \(z^{-1}\) derecesini karşılaştırma; önce pozitif \(z\) formuna çevir veya \(z^{-1}\) paydasının sabit teriminin \(1 \neq 0\) olduğundan emin ol!)</em></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(H_1(z)\)’deki çok kritik inceliğe dikkat çektik: \(z^{-1}\) formunda payın derecesi \(2 > 1\) görünse de pozitif \(z\) formunda \(H_1(z) = \frac{(z-1)^2}{z(z-1/2)}\) olup \(2 \le 2\)’dir — bu yüzden kuralı mutlaka <strong>pozitif \(z\) dereceleri</strong> için uygula!</div>
    </div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık Kontrolü (Plausibilitätsprüfung): \(\lim_{z\to\infty} H(z)\) Hızlı Testi!</div>
    <p>Başlangıç değeri teoremine göre kausal bir sistemde \(\lim_{z\to\infty} H(z) = h(0)\) mutlaka <strong>sonlu</strong> olmalıdır:<br />
    • \(\lim_{z\to\infty} H_1(z) = \frac{(1-0)^2}{1-0} = 1\) (sonlu ✓ \(\to\) kausal)<br />
    • \(\lim_{z\to\infty} H_2(z) = \lim \frac{z^2}{z} = \infty\) (sonsuz ✗ \(\to\) kausal değil!)<br />
    • \(\lim_{z\to\infty} H_3(z) = \lim \frac{z^5}{z^6} = 0\) (sonlu ✓ \(\to\) kausal)<br />
    • \(\lim_{z\to\infty} H_4(z) = \lim \frac{z^6}{z^5} = \infty\) (sonsuz ✗ \(\to\) kausal değil!)</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Kausalite ile Kararlılığı (BIBO) Karıştırma!</div>
    <p>Soru metninde parantez içinde özellikle <em>"(jedoch nicht notwendigerweise stabile)"</em> — "ancak kararlı olması zorunlu değil" denmiştir! <strong>Kausalite</strong> yalnızca pay–payda derecelerine (\(\deg_z(N) \le \deg_z(D)\)) ve KB’nin dış bölge seçilmesine bağlıdır; kutupların birim çemberin içinde mi dışında mı olduğuna bağlı <strong>değildir</strong>! Örneğin \(H(z) = \frac{1}{1 - 2z^{-1}}\) (\(|z| > 2\)) kararsızdır ama tamamen kausaldır (\(h(n) = 2^n\varepsilon(n)\))!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- AUFGABE 4.19 (AYRIK ALLPASS İSPATI + SVG)                              -->
<!-- ====================================================================== -->
<article class="aufgabe-card" id="k4-19">
  <div class="aufgabe-head">
    <div class="aufgabe-title">Aufgabe 4.19 — Kutup–Sıfır Diyagramından (Abb. 4.3) Ayrık Zamanlı Allpass Sisteminin (|Hₐ(f)| = const.) İspatı</div>
    <span class="page-ref">Kitap S. 15 (PDF s. 21) • Çözüm Kitap S. 51 (PDF s. 57)</span>
  </div>

  <div class="aufgabe-prompt">
    <p><strong>Soru Metni (Orijinal KGÜ 4.19):</strong> Şekil 4.3’te (<em>Abb. 4.3</em>) verilen kutup–sıfır diyagramına (<strong>PN</strong>: birim çemberin içinde \(z_{\text{P}} = a\) noktasında bir kutup \(\times\) ve birim çemberin dışında \(z_{\text{N}} = \dfrac{1}{a}\) noktasında bir sıfır \(\circ\), burada \(0 < a < 1\) gerçel) sahip zaman-ayrık sistemin bir <strong>Allpass sistemi</strong> (\(|H_a(f)| = \operatorname{const.}\)) olduğunu gösteriniz.</p>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">🧠 Sıfırdan Sezgi: Genliğe Hiç Dokunmadan Yalnızca Fazı Büken "Şeffaf Mercek"!</div>
    <p>Bir alçak geçiren filtre yüksek frekansları kısar, bir yüksek geçiren filtre alçak frekansları kısar. Peki <strong>Allpass</strong> (<em>Tüm Geçiren</em>) filtre ne yapar? <strong>Hiçbir frekansın ses yüksekliğini (genliğini) değiştirmez</strong> — her frekansı aynı sabit kazançla \(|H_a(f)| = |A|\) geçirir, ama farklı frekansları farklı sürelerde geciktirerek (faz kaydırarak) sinyalin faz bozulmasını düzeltir! Bunu yapabilmesi için kutup (\(a\)) birim çemberin ne kadar içindeyse, sıfır (\(1/a\)) birim çemberin tam o oranda dışında (çarpmaya göre tersi!) oturmalıdır; böylece birim çemberin neresinde dolaşırsan dolaş, sıfıra olan mesafenin kutba olan mesafeye oranı şaşırtıcı biçimde <strong>hep sabit</strong> kalır!</p>
  </div>

  <div class="stepper">
    <div class="step-controls">
      <button type="button" class="step-btn" data-step-action="prev">◀ Önceki Adım</button>
      <button type="button" class="step-btn primary" data-step-action="next">Sonraki Adım ▶</button>
      <button type="button" class="step-btn" data-step-action="all">Tüm Adımları Göster</button>
      <span class="step-counter"></span>
    </div>

    <div class="step-item" data-step-title="Adım 1: Abb. 4.3’ten H(z)’yi yaz ve adım adım A·(z⁻¹ − a)/(1 − a z⁻¹) biçimine dönüştür">
      <p>Şekil 4.3’ten (<em>Abb. 4.3</em>) okuduğumuz iki kök (\(a \in \mathbb{R},\; 0 < a < 1\)):</p>
      <ul>
        <li><strong>Kutup (<span class="de-term" data-tr="Kutup noktası">Polstelle</span>):</strong> \(z_{\text{P}} = a\) (birim çemberin içinde).</li>
        <li><strong>Sıfır (<span class="de-term" data-tr="Sıfır noktası">Nullstelle</span>):</strong> \(z_{\text{N}} = \dfrac{1}{a}\) (birim çemberin dışında).</li>
      </ul>
      <p>Keyfi bir kompleks/reel ön sabit \(C \neq 0\) ile transfer fonksiyonunu standart kutup–sıfır çarpımı olarak yazalım:</p>
      \[
      H(z) = C \cdot \frac{z - z_{\text{N}}}{z - z_{\text{P}}} = C \cdot \frac{z - \frac{1}{a}}{z - a}
      \]
      <p>Şimdi bunu ders kitabındaki zarif \(z^{-1}\) formuna hiçbir adımı atlamadan çevirelim! Payda ve payı \(z\) parantezine alıp paydan \(-\frac{1}{a}\) çekelim:</p>
      \[
      \begin{aligned}
      H(z) &= C \cdot \frac{-\frac{1}{a}\left(1 - a z\right)}{z\left(1 - a z^{-1}\right)} \\
      &= \left(-\frac{C}{a}\right) \cdot \frac{z\left(z^{-1} - a\right)}{z\left(1 - a z^{-1}\right)} \\
      &= \underbrace{\left(-\frac{C}{a}\right)}_{=: \, A} \cdot \frac{z^{-1} - a}{1 - a z^{-1}} = \boxed{A \cdot \frac{z^{-1} - a}{1 - a z^{-1}}}
      \end{aligned}
      \]
      <p>Burada \(A = -\frac{C}{a}\) keyfi bir sabittir (ve gerçek kutup–sıfır kontrolü: pay \(z^{-1} - a = 0 \iff z = \frac{1}{a} = z_{\text{N}}\) ✓, payda \(1 - a z^{-1} = 0 \iff z = a = z_{\text{P}}\) ✓)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Resmi PDF çözümünün doğrudan yazdığı \(A\,\frac{z^{-1} - a}{1 - a z^{-1}}\) formunun \(C\,\frac{z - 1/a}{z - a}\) çarpımından nasıl çıktığını 3 satırda gösterdik; \(z\) çarpanı sadeleşip \(-\frac{C}{a}\) sabiti \(A\) adını aldı.</div>
    </div>

    <div class="step-item" data-step-title="Adım 2: Yakınsama Bölgesi |z| > a ve Birim Çember (DTFT) Geçişi z = e^{j2πf}">
      <p>Kausal ve kararlı sistem için tek kutup \(z_{\text{P}} = a\) (\(0 < a < 1\)) olduğundan yakınsama bölgesi:</p>
      \[
      \text{KB: } |z| > a
      \]
      <p>\(a < 1\) olduğu için <strong>birim çember \(|z| = 1\)</strong> (\(\sigma = 0 \implies z = e^{j2\pi f}\)) yakınsama bölgesinin <strong>kesin içindedir</strong>! Dolayısıyla sistemin frekans yanıtı \(H_a(f)\) vardır ve \(z = e^{j2\pi f}\) yerine konularak elde edilir (\(z^{-1} = e^{-j2\pi f}\)):</p>
      \[
      H_a(f) = \left.H(z)\right|_{z = e^{j2\pi f}} = A \cdot \frac{e^{-j2\pi f} - a}{1 - a\,e^{-j2\pi f}}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(z = e^{j2\pi f}\) koyabilmek için önce birim çemberin KB içinde kaldığını (\(a < 1 \implies |z| = 1 \in \text{KB}\)) doğruladık.</div>
    </div>

    <div class="step-item" data-step-title="Adım 3: |Hₐ(f)|² = Hₐ(f)·Hₐ*(f) Hesabı ile Kesin Allpass İspatı">
      <p>Herhangi bir kompleks sayı \(w \in \mathbb{C}\) için genliğin karesi \(|w|^2 = w \cdot w^*\) eşitliğini kullanalım. Kompleks eşlenik alırken her \(j\) harfi \(-j\) olur (\(a \in \mathbb{R}\) olduğu için \(a^* = a\), \((e^{-j2\pi f})^* = e^{+j2\pi f}\) ve \(A \cdot A^* = |A|^2\)):</p>
      \[
      H_a^*(f) = A^* \cdot \frac{e^{+j2\pi f} - a}{1 - a\,e^{+j2\pi f}}
      \]
      <p>Şimdi \(H_a(f)\) ile \(H_a^*(f)\)’yi çarpıp payı ve paydayı tek tek dağıtalım (\(e^{-j2\pi f}\cdot e^{+j2\pi f} = e^0 = 1\)!):</p>
      \[
      \begin{aligned}
      \left|H_a(f)\right|^2 &= H_a(f)\cdot H_a^*(f) \\
      &= |A|^2 \cdot \left[\frac{e^{-j2\pi f} - a}{1 - a\,e^{-j2\pi f}}\right] \cdot \left[\frac{e^{+j2\pi f} - a}{1 - a\,e^{+j2\pi f}}\right] \\
      &= |A|^2 \cdot \frac{e^{-j2\pi f}e^{+j2\pi f} - a\,e^{-j2\pi f} - a\,e^{+j2\pi f} + a^2}{1 - a\,e^{+j2\pi f} - a\,e^{-j2\pi f} + a^2\,e^{-j2\pi f}e^{+j2\pi f}} \\
      &= |A|^2 \cdot \frac{\cancel{1 - a\,e^{-j2\pi f} - a\,e^{+j2\pi f} + a^2}}{\cancel{1 - a\,e^{-j2\pi f} - a\,e^{+j2\pi f} + a^2}} \\
      &= |A|^2
      \end{aligned}
      \]
      <p>Her iki tarafın pozitif karekökünü alalım:</p>
      \[
      \boxed{\left|H_a(f)\right| = |A| = \operatorname{const.} \quad \forall\, f \in \mathbb{R} \quad \implies \quad \text{Allpass-System! ✓}}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Pay ve paydadaki tüm dört terim (\(1\), \(-a e^{-j2\pi f}\), \(-a e^{+j2\pi f}\) ve \(+a^2\)) birebir aynı çıkarak birbirini eksiksiz sadeleştirdi; geriye frekanstan (\(f\)) tamamen bağımsız sabit \(|A|\) kaldı!</div>
    </div>

    <div class="step-item" data-step-title="Adım 4 (Ekstra Sezgi): Geometrik Uzaklık Oranı ile 2. Kanıt (Apollonius Çemberi!)">
      <p>Aynı gerçeği Şekil 4.19’da gözünle de görebilirsin! \(H(z) = C\cdot\frac{z - 1/a}{z - a}\) ifadesinde birim çember üzerindeki herhangi bir \(z = e^{j2\pi f}\) noktası için \(|z| = 1\) olduğundan \(1 = z\cdot z^*\). Payın uzunluğunu hesaplayalım:</p>
      \[
      \left|z - \frac{1}{a}\right| = \left|z - \frac{z z^*}{a}\right| = \frac{|z|}{a}\left|a - z^*\right| = \frac{1}{a}\left|(a - z)^*\right| = \frac{1}{a}\left|z - a\right|
      \]
      <p>Yani birim çemberdeki <strong>hangi \(z = e^{j2\pi f}\) noktasını seçersen seç</strong>, sıfıra uzaklığın kutba uzaklığa oranı \(\frac{|z - 1/a|}{|z - a|} = \frac{1}{a}\) daima sabittir! Dolayısıyla \(|H_a(f)| = \frac{|C|}{a} = |A| = \text{sabit}\) olur!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Cebirsel ispatı görsel bir geometrik sezgiyle pekiştirdik: birim çember, \(a\) ve \(1/a\) odaklarına uzaklık oranı sabit \(1/a\) olan Apollonius çemberidir!</div>
    </div>
  </div>

  <!-- SVG #5: 4.19 Discrete Allpass Unit-Circle Mirror Pole-Zero Diagram -->
  <div class="diagram-box">
    <svg id="k4b-svg-419" viewBox="0 0 820 295" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aufgabe 4.19 Ayrık Allpass birim çember ayna kutup-sıfır diyagramı">
      <defs>
        <marker id="k4b-arr-m19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
        </marker>
        <marker id="k4b-arr-p19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-purple)"/>
        </marker>
        <pattern id="k4b-hatch-19" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="var(--accent-green)" stroke-width="1.4" opacity="0.32"/>
        </pattern>
      </defs>

      <!-- Left Panel: z-plane Allpass diagram (center at 215, 152; r_unit = 88px; a = 0.55 => 48px; 1/a = 1.82 => 160px) -->
      <rect x="8" y="8" width="490" height="279" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="253" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">Aufgabe 4.19 (Abb. 4.3) — Ayrık Allpass: Birim Çember Ayna Çifti (a ↔ 1/a)</text>

      <!-- Shaded ROC |z| > a (outer area minus circle r=48) -->
      <path d="M 28 42 H 480 V 264 H 28 Z M 263 152 A 48 48 0 1 0 167 152 A 48 48 0 1 0 263 152 Z" fill="var(--accent-green)" opacity="0.10" fill-rule="evenodd"/>
      <path d="M 28 42 H 480 V 264 H 28 Z M 263 152 A 48 48 0 1 0 167 152 A 48 48 0 1 0 263 152 Z" fill="url(#k4b-hatch-19)" fill-rule="evenodd"/>

      <!-- Pole circle |z| = a (dashed, r=48) -->
      <circle cx="215" cy="152" r="48" fill="var(--surface-alt)" stroke="var(--accent-red)" stroke-width="1.6" stroke-dasharray="4,3"/>
      <!-- Unit circle |z| = 1 (solid blue, r=88) -->
      <circle cx="215" cy="152" r="88" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6"/>

      <!-- Axes -->
      <line x1="88" y1="152" x2="462" y2="152" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k4b-arr-m19)"/>
      <line x1="215" y1="262" x2="215" y2="45" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#k4b-arr-m19)"/>
      <text x="466" y="156" font-size="11" font-weight="800" fill="var(--text-muted)">Re{z}</text>
      <text x="223" y="54" font-size="11" font-weight="800" fill="var(--text-muted)">Im{z}</text>

      <!-- Test point on unit circle at angle 50 deg: x = 215 + 88*0.643 = 272, y = 152 - 88*0.766 = 85 -->
      <!-- Distance vectors from pole (263,152) and zero (375,152) to z = (272, 85) -->
      <line x1="263" y1="152" x2="272" y2="85" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="4,2"/>
      <line x1="375" y1="152" x2="272" y2="85" stroke="var(--accent-green)" stroke-width="2" stroke-dasharray="4,2"/>
      <circle cx="272" cy="85" r="5" fill="var(--accent-purple)"/>
      <text x="280" y="77" font-size="11" font-weight="800" fill="var(--accent-purple)">z = e^(j2πf)</text>
      <text x="252" y="114" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-red)">d_P = |z−a|</text>
      <text x="332" y="109" font-size="10" font-weight="800" fill="var(--accent-green)">d_N = |z−1/a|</text>

      <!-- Mirror inversion arc between a (263) and 1/a (375) -->
      <path d="M 263 170 Q 319 206 375 170" fill="none" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="4,3"/>
      <text x="319" y="203" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-amber)">Birim çember aynası: z_N = 1/z_P</text>

      <!-- Pole z_P = a at (263, 152) -->
      <line x1="258" y1="147" x2="268" y2="157" stroke="var(--accent-red)" stroke-width="2.8"/>
      <line x1="268" y1="147" x2="258" y2="157" stroke="var(--accent-red)" stroke-width="2.8"/>
      <text x="263" y="170" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">a</text>

      <!-- Unit tick 1 at (303, 152) -->
      <line x1="303" y1="147" x2="303" y2="157" stroke="var(--rwth-blue)" stroke-width="2"/>
      <text x="307" y="170" font-size="11" font-weight="800" fill="var(--rwth-blue)">1</text>

      <!-- Zero z_N = 1/a at (375, 152) -->
      <circle cx="375" cy="152" r="6" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2.8"/>
      <text x="375" y="172" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">1/a</text>

      <text x="116" y="76" font-size="11" font-weight="800" fill="var(--accent-green)">KB: |z| &gt; a</text>
      <text x="116" y="92" font-size="10" font-weight="700" fill="var(--rwth-blue)">Einheitskreis |z|=1</text>
      <text x="253" y="278" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Birim çember üzerindeki her z için d_N / d_P = 1/a = sabit!</text>

      <!-- Right Panel: Flat magnitude |H_a(f)| = |A| + Comparison box -->
      <rect x="510" y="8" width="302" height="279" rx="12" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.5"/>
      <text x="661" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">Allpass Genlik Yanıtı |Hₐ(f)|</text>

      <!-- Mini flat magnitude plot -->
      <line x1="538" y1="138" x2="788" y2="138" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k4b-arr-m19)"/>
      <line x1="660" y1="150" x2="660" y2="48" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#k4b-arr-m19)"/>
      <line x1="546" y1="84" x2="778" y2="84" stroke="var(--accent-green)" stroke-width="3.2"/>
      <text x="652" y="78" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-green)">|A|</text>
      <text x="784" y="153" text-anchor="end" font-size="11" font-weight="800" fill="var(--text-muted)">f</text>
      <text x="556" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">−1/2</text>
      <text x="660" y="160" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
      <text x="764" y="153" text-anchor="middle" font-size="10" fill="var(--text-muted)">+1/2</text>
      <text x="720" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">|Hₐ(f)| = |A| = const.</text>

      <!-- Comparison card: Laplace vs z-plane Allpass -->
      <rect x="526" y="172" width="270" height="102" rx="9" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="1.4"/>
      <text x="661" y="191" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">Sürekli (Laplace) ↔ Ayrık (z) Allpass</text>
      <text x="538" y="212" font-size="10.5" fill="var(--text)">• Laplace p-düzlemi: z_P → p_P, ayna p_N = −p_P*</text>
      <text x="538" y="230" font-size="10.5" fill="var(--text)">• Ayrık z-düzlemi: p_P → z_P, ayna z_N = 1/z_P*</text>
      <text x="538" y="248" font-size="10.5" font-weight="700" fill="var(--accent-green)">• 1. Derece Form: H(z) = A·(z⁻¹ − a)/(1 − a·z⁻¹)</text>
      <text x="538" y="264" font-size="10" fill="var(--text-muted)">• Genlik sabit, faz φ(f) = arg{Hₐ(f)} değişir!</text>
    </svg>
    <div class="diagram-caption">Şekil 4.19: Solda Abb. 4.3 ayrık Allpass kutup–sıfır diyagramı (\(z_{\text{P}} = a\) ve ayna sıfır \(z_{\text{N}} = 1/a\), KB \(|z| > a\)), sağda tüm frekanslarda düz sabit genlik yanıtı \(|H_a(f)| = |A|\) ve Laplace–\(z\) Allpass karşılaştırması.</div>
  </div>

  <div class="plaus-box">
    <div class="plaus-title">✅ Mantık ve Uç Frekans Kontrolü (Plausibilitätsprüfung)</div>
    <p>\(H_a(f) = A\,\dfrac{e^{-j2\pi f} - a}{1 - a\,e^{-j2\pi f}}\) ifadesini üç kritik frekansta deneyelim (örneğin \(a = 0.5\)):<br />
    • <strong>DC (\(f = 0 \implies e^{-j0} = +1\)):</strong> \(H_a(0) = A\,\frac{1 - a}{1 - a} = +A \implies |H_a(0)| = |A|\) ✓ (faz \(0^\circ\))!<br />
    • <strong>Nyquist (\(f = \frac{1}{2} \implies e^{-j\pi} = -1\)):</strong> \(H_a(\frac{1}{2}) = A\,\frac{-1 - a}{1 + a} = -A \implies |H_a(\frac{1}{2})| = |A|\) ✓ (faz \(-180^\circ\))!<br />
    • <strong>Çeyrek frekans (\(f = \frac{1}{4} \implies e^{-j\pi/2} = -j\)):</strong> \(H_a(\frac{1}{4}) = A\,\frac{-j - a}{1 + ja} \implies \left|\frac{-a - j}{1 + ja}\right| = \frac{\sqrt{a^2 + 1}}{\sqrt{1 + a^2}} = 1 \implies |H_a(\frac{1}{4})| = |A|\) ✓!</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">⚠️ Sınav Tuzağı (Klausur-Tipp): Kompleks Allpass Kutbunda Ayna \(1/z_{\text{P}}\) Değil \(1/z_{\text{P}}^*\)’dir!</div>
    <p>Aufgabe 4.19’da kutup \(a\) <strong>reel</strong> olduğu için \(a^* = a\) oldu ve ayna sıfır \(1/a\) çıktı. Eğer bir sınav sorusunda kutup <strong>kompleks</strong> \(z_{\text{P}} = r\,e^{j\varphi}\) verilirse, aynı açıdaki ayna sıfır <strong>\(z_{\text{N}} = \dfrac{1}{z_{\text{P}}^*} = \dfrac{1}{r}\,e^{+j\varphi}\)</strong> noktasındadır (aynı yarıçap ışını üzerinde, birim çemberin dışına yansıtılmış!). Ayrıca dikkat: \(z_{\text{P}} = e^{p_{\text{P}} T}\) dönüşümünde Laplace’taki \(-p_{\text{P}}^*\) noktası tam olarak \(e^{-p_{\text{P}}^* T} = 1 / z_{\text{P}}^*\) noktasına eşlenir!</p>
  </div>
</article>

<!-- ====================================================================== -->
<!-- KT-17 ÖZGÜN PRATİK KARTI (IIR KASKAD + KAUSALİTE + ALLPASS)            -->
<!-- ====================================================================== -->
<div class="practice-card" id="kt17-pratik">
  <div class="practice-head">
    <div class="practice-title">✍️ Özgün Pratik Sorusu KT-17 (Aufgabe 4.16–4.19 — 1’e 1 Sınav Provası)</div>
    <span class="badge purple">IIR Reel P=1 Testi • Kausalite Derece Kuralı • Ayrık Allpass Tasarımı</span>
  </div>
  <p>Aufgabe 4.16, 4.17, 4.18 ve 4.19’un sınav çekirdeğini tek seferde pekiştir:<br />
  <strong>a)</strong> \(H(z) = \dfrac{1}{\left(1 - \frac{5}{6}z^{-1} + \frac{1}{6}z^{-2}\right)\left(1 + \frac{1}{4}z^{-2}\right)}\) transfer fonksiyonlu 4. derece IIR sistem, reel katsayılı 4 adet \(P = 1\) IIR filtrenin kaskadı olarak gerçeklenebilir mi? İlk çarpanın reel \(P = 1\) katsayılarını (\(b_1, b_2\)) bulunuz ve ikinci çarpanın neden reel \(P = 1\) olarak ayrılamayacağını kutuplarını hesaplayarak gösteriniz.<br />
  <strong>b)</strong> \(H_A(z) = \dfrac{(z + 1)^4}{\left(z - \frac{1}{3}\right)^3}\) ve \(H_B(z) = \dfrac{(z + 1)^3}{\left(z - \frac{1}{3}\right)^4}\) sistemlerinden hangisi kausal LSI olarak gerçeklenebilir? \(z^{-1}\) formuna dönüştürerek kanıtlayınız.<br />
  <strong>c)</strong> Kausal bir 1. derece ayrık <strong>Allpass</strong> filtrenin kutbu \(z_{\text{P}} = -\dfrac{3}{4}\) noktasındadır ve genlik yanıtı \(|H_a(f)| = 1\) olarak normalize edilmiştir. Sıfır noktasını \(z_{\text{N}}\), transfer fonksiyonu \(H(z)\)’yi, yakınsama bölgesini (KB) ve fark denklemini yazınız; \(f = 0\) ile \(f = \frac{1}{2}\) frekanslarında \(|H_a(f)| = 1\) olduğunu doğrulayınız.</p>

  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">💡 İpucu 1: Nereden Başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">📐 İpucu 2: Hangi Formül / Yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">🔎 İpucu 3: Ara Kontrol Değerleri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">(a) 1. çarpanı toplamı \(\frac{5}{6}\), çarpımı \(\frac{1}{6}\) olan iki sayı ile ayır (\(\frac{1}{2}\) ve \(\frac{1}{3}\)!); 2. çarpanda \(z^2 + \frac{1}{4} = 0\) köklerine bak. (b) Pay ve paydadaki en yüksek \(z\) kuvvetlerini parantez dışına çek! (c) Allpass’ta \(z_{\text{N}} = 1/z_{\text{P}}\) ve \(H(z) = \frac{z^{-1} - a}{1 - a z^{-1}}\) formülünde \(a = -\frac{3}{4}\) koy!</div>
  <div class="hint-panel" data-hint-panel="2">(a) Reel \(P = 1\) kaskad ancak 4 kutbun tamamı reel ise mümkündür. (b) Kausalite şartı: \(\deg_z(\text{Pay}) \le \deg_z(\text{Payda})\), yani bölmede pozitif \(z^{+k}\) kalmamalıdır. (c) \(a = -\frac{3}{4}\) için \(H(z) = \frac{z^{-1} + \frac{3}{4}}{1 + \frac{3}{4}z^{-1}}\); içler dışlar çarpımıyla fark denklemini çıkar.</div>
  <div class="hint-panel" data-hint-panel="3">Kontrol değerleri: (a) 1. çarpan \(b_1 = \frac{1}{2},\; b_2 = \frac{1}{3}\) (reel); 2. çarpan kutupları \(\pm j\frac{1}{2}\) (kompleks \(\implies\) 4×reel \(P=1\) mümkün değil!). (b) \(H_A\): kausal değil (\(z^{+1}\) çıkar); \(H_B\): kausal (\(z^{-1}\) çıkar). (c) \(z_{\text{N}} = -\frac{4}{3}\), KB: \(|z| > \frac{3}{4}\), \(H_a(0) = +1\), \(H_a(\frac{1}{2}) = -1\).</div>

  <details class="sol-box">
    <summary>👁️ Adım Adım Tam Çözümü Göster (Pratik KT-17)</summary>
    <div class="sol-body">
      <p><strong>a) IIR Reel \(P = 1\) Ayrıştırılabilirlik Testi:</strong></p>
      <ul>
        <li><strong>1. Çarpan:</strong> \(1 - \frac{5}{6}z^{-1} + \frac{1}{6}z^{-2} = \left(1 - \frac{1}{2}z^{-1}\right)\left(1 - \frac{1}{3}z^{-1}\right)\) (kontrol: \(-\frac{1}{2} - \frac{1}{3} = -\frac{5}{6}\) ve \((-\frac{1}{2})(-\frac{1}{3}) = +\frac{1}{6}\) ✓). Dolayısıyla ilk çarpan iki reel \(P = 1\) bloğa ayrılır: \(\boxed{b_1 = \frac{1}{2},\; b_2 = \frac{1}{3}}\).</li>
        <li><strong>2. Çarpan:</strong> \(1 + \frac{1}{4}z^{-2} = 0 \;\xrightarrow{\cdot z^2}\; z^2 + \frac{1}{4} = 0 \implies z^2 = -\frac{1}{4} \implies z_{\text{P3,4}} = \pm j\frac{1}{2}\). Çarpanlara ayrımı \(\left(1 - j\frac{1}{2}z^{-1}\right)\left(1 + j\frac{1}{2}z^{-1}\right)\) kompleks katsayılıdır!</li>
      </ul>
      <p><strong>Sonuç:</strong> 2. çarpanın kutupları kompleks olduğu için sistemin tamamı 4 adet <strong>reel</strong> \(P = 1\) IIR bloğuyla <strong>gerçeklenemez</strong> (en iyi reel ayrıştırma: iki \(P = 1\) + bir \(P = 2\) bloğu kaskadıdır).</p>

      <p><strong>b) Kausalite Derece Testi:</strong></p>
      <ul>
        <li>\(H_A(z) = \dfrac{z^4(1 + z^{-1})^4}{z^3\left(1 - \frac{1}{3}z^{-1}\right)^3} = z^{+1}\dfrac{(1 + z^{-1})^4}{\left(1 - \frac{1}{3}z^{-1}\right)^3}\). Pozitif \(z^{+1}\) üssü ortaya çıktığı (\(\deg_z(N) = 4 > 3 = \deg_z(D)\)) için <strong>\(H_A(z)\) kausal DEĞİLDİR ✗</strong>!</li>
        <li>\(H_B(z) = \dfrac{z^3(1 + z^{-1})^3}{z^4\left(1 - \frac{1}{3}z^{-1}\right)^4} = z^{-1}\dfrac{(1 + z^{-1})^3}{\left(1 - \frac{1}{3}z^{-1}\right)^4}\). En yüksek \(z\) üssü \(z^{-1}\) (\(\deg_z(N) = 3 \le 4 = \deg_z(D)\)) olduğundan <strong>\(H_B(z)\) kausal GERÇEKLENEBİLİR ✓</strong>!</li>
      </ul>

      <p><strong>c) Ayrık Allpass Tasarımı (\(z_{\text{P}} = a = -\frac{3}{4}\), \(|A| = 1\)):</strong></p>
      <ul>
        <li><strong>Ayna Sıfır:</strong> \(z_{\text{N}} = \dfrac{1}{z_{\text{P}}} = \dfrac{1}{-3/4} = \boxed{-\frac{4}{3}}\).</li>
        <li><strong>Transfer Fonksiyonu &amp; KB:</strong> \(A = 1\) ve \(a = -\frac{3}{4}\) için:
          \[ H(z) = \frac{z^{-1} - \left(-\frac{3}{4}\right)}{1 - \left(-\frac{3}{4}\right)z^{-1}} = \boxed{\frac{\frac{3}{4} + z^{-1}}{1 + \frac{3}{4}z^{-1}} = \frac{3}{4}\,\frac{z + \frac{4}{3}}{z + \frac{3}{4}}}, \qquad \text{KB: } \boxed{|z| > \frac{3}{4}} \]
        </li>
        <li><strong>Fark Denklemi:</strong> \(G(z)\left(1 + \frac{3}{4}z^{-1}\right) = S(z)\left(\frac{3}{4} + z^{-1}\right) \implies \boxed{g(n) + \frac{3}{4}g(n - 1) = \frac{3}{4}s(n) + s(n - 1)}\).</li>
        <li><strong>Frekans Testi:</strong>
          \(f = 0\) (\(z = +1\)): \(H_a(0) = \dfrac{\frac{3}{4} + 1}{1 + \frac{3}{4}} = +1 \implies |H_a(0)| = 1\) ✓!<br />
          \(f = \frac{1}{2}\) (\(z = -1\)): \(H_a(\frac{1}{2}) = \dfrac{\frac{3}{4} - 1}{1 - \frac{3}{4}} = \dfrac{-\frac{1}{4}}{+\frac{1}{4}} = -1 \implies |H_a(\frac{1}{2})| = 1\) ✓!</li>
      </ul>
    </div>
  </details>
</div>

<div style="margin-top:22px;display:flex;justify-content:flex-end"><button type="button" class="done-toggle" data-done="sec-k-kap4">✓ Kapitel 4 KGÜ (4.1–4.19) Tamamlandı</button></div>
`;
